"""Standalone and importable concurrency & latency benchmark for SentinelKYC.

Measures throughput (req/s), p50/p95 latency (ms), and error rate across
concurrent calls to /api/health, /api/cases, /api/graph, and /api/sessions.

Usage:
    .venv\\Scripts\\python.exe tests/load_test.py
    .venv\\Scripts\\python.exe tests/load_test.py --url http://127.0.0.1:8000 --workers 8 --requests 20
"""

from __future__ import annotations

import argparse
import base64
import concurrent.futures
import json
import os
import socket
import statistics
import subprocess
import sys
import tempfile
import time
import urllib.error
import urllib.request
import uuid
from pathlib import Path
from typing import Any, Callable, Optional

import httpx

PROJECT_ROOT = Path(__file__).resolve().parents[1]
if str(PROJECT_ROOT) not in sys.path:
    sys.path.insert(0, str(PROJECT_ROOT))

DEMO_GENUINE_DIR = PROJECT_ROOT / "tests" / "fixtures" / "demos" / "demo_genuine"


def _find_free_port() -> int:
    with socket.socket(socket.AF_INET, socket.SOCK_STREAM) as sock:
        sock.bind(("127.0.0.1", 0))
        return int(sock.getsockname()[1])


def _wait_for_server_ready(base_url: str, timeout_sec: float = 60.0) -> None:
    deadline = time.monotonic() + timeout_sec
    last_err: Exception | None = None
    while time.monotonic() < deadline:
        try:
            with urllib.request.urlopen(f"{base_url}/api/health", timeout=2.0) as resp:
                if resp.status == 200:
                    payload = json.loads(resp.read().decode("utf-8"))
                    if payload.get("status") == "ok":
                        return
        except (urllib.error.URLError, TimeoutError, json.JSONDecodeError, OSError) as exc:
            last_err = exc
        time.sleep(0.35)
    raise RuntimeError(f"Server did not become ready at {base_url}: {last_err}")


def _percentile(sorted_vals: list[float], pct: float) -> float:
    if not sorted_vals:
        return 0.0
    if len(sorted_vals) == 1:
        return sorted_vals[0]
    rank = (pct / 100.0) * (len(sorted_vals) - 1)
    low = int(rank)
    high = min(len(sorted_vals) - 1, low + 1)
    frac = rank - low
    return sorted_vals[low] * (1.0 - frac) + sorted_vals[high] * frac


def _build_session_payload(idx: int) -> dict[str, Any]:
    meta = json.loads((DEMO_GENUINE_DIR / "payload.json").read_text(encoding="utf-8"))
    selfie_b64 = base64.b64encode((DEMO_GENUINE_DIR / "selfie.png").read_bytes()).decode("ascii")
    id_b64 = base64.b64encode((DEMO_GENUINE_DIR / "id_card.jpg").read_bytes()).decode("ascii")
    return {
        "session_id": f"load_{idx}_{uuid.uuid4().hex[:8]}",
        "product_type": "savings_account",
        "applicant_name": meta["applicant_name"],
        "dob": meta["dob"],
        "id_type": meta["id_type"],
        "id_number": meta["id_number"],
        "phone": f"+9198700{idx:05d}",
        "device_id": f"dev_load_{idx % 4}",
        "ip_address": f"10.240.10.{(idx % 20) + 1}",
        "lighting_segment": "normal",
        "device_class": "desktop",
        "region": "IN-MH",
        "challenge_id": "chal_det_001",
        "challenge_response": "DET-BLINK-4829",
        "deterministic_test_mode": True,
        "selfie_b64": selfie_b64,
        "video_frames_b64": [selfie_b64],
        "id_image_b64": id_b64,
    }


def _summarize_latencies(
    endpoint: str,
    latencies_ms: list[float],
    errors: list[str],
    wall_sec: float,
) -> dict[str, Any]:
    total = len(latencies_ms) + len(errors)
    ordered = sorted(latencies_ms)
    return {
        "endpoint": endpoint,
        "requests": total,
        "successes": len(latencies_ms),
        "errors": len(errors),
        "error_rate": round(len(errors) / max(1, total), 4),
        "throughput_rps": round(total / max(1e-6, wall_sec), 2),
        "p50_ms": round(_percentile(ordered, 50.0), 2),
        "p95_ms": round(_percentile(ordered, 95.0), 2),
        "mean_ms": round(statistics.fmean(ordered), 2) if ordered else 0.0,
        "max_ms": round(ordered[-1], 2) if ordered else 0.0,
        "sample_errors": errors[:5],
    }


def run_load_benchmark(
    *,
    url: Optional[str] = None,
    workers: int = 4,
    requests_per_endpoint: int = 12,
    in_process: bool = False,
) -> dict[str, Any]:
    """Execute concurrent benchmark across /api/health, /api/cases, /api/graph, and /api/sessions."""
    proc: subprocess.Popen[bytes] | None = None
    temp_dir: tempfile.TemporaryDirectory[str] | None = None
    client_cm: Any = None
    prev_db: Optional[str] = None
    restore_db_env = False

    try:
        if in_process:
            from fastapi.testclient import TestClient
            from app.api.main import create_app

            temp_dir = tempfile.TemporaryDirectory(prefix="sentinel_load_")
            prev_db = os.environ.get("SENTINEL_DB_PATH")
            restore_db_env = True
            os.environ["SENTINEL_DB_PATH"] = str(Path(temp_dir.name) / "load_inproc.db")
            app = create_app()
            client_cm = TestClient(app)
            shared_client = client_cm.__enter__()
            target_label = "in-process://TestClient"

            def _do_request(method: str, path: str, json_body: Optional[dict[str, Any]] = None) -> int:
                resp = shared_client.request(method, path, json=json_body)
                return resp.status_code
        else:
            if url:
                base_url = url.rstrip("/")
            else:
                temp_dir = tempfile.TemporaryDirectory(prefix="sentinel_load_")
                db_path = Path(temp_dir.name) / "load_uvicorn.db"
                port = _find_free_port()
                base_url = f"http://127.0.0.1:{port}"
                env = os.environ.copy()
                env["SENTINEL_DB_PATH"] = str(db_path)
                proc = subprocess.Popen(
                    [
                        sys.executable,
                        "-m",
                        "uvicorn",
                        "app.api.main:app",
                        "--host",
                        "127.0.0.1",
                        "--port",
                        str(port),
                        "--log-level",
                        "warning",
                    ],
                    cwd=str(PROJECT_ROOT),
                    env=env,
                    stdout=subprocess.PIPE,
                    stderr=subprocess.PIPE,
                )
                _wait_for_server_ready(base_url, timeout_sec=60.0)

            target_label = base_url

            def _do_request(method: str, path: str, json_body: Optional[dict[str, Any]] = None) -> int:
                with httpx.Client(base_url=base_url, timeout=120.0) as client:
                    resp = client.request(method, path, json=json_body)
                    return resp.status_code

        # Warm-up call so lazy caches are ready before measurement
        warm_status = _do_request("GET", "/api/health")
        if warm_status != 200:
            raise RuntimeError(f"Warm-up /api/health returned HTTP {warm_status}")

        sample_session_template = _build_session_payload(0)

        def _make_session_body(idx: int) -> dict[str, Any]:
            body = dict(sample_session_template)
            body["session_id"] = f"load_{idx}_{uuid.uuid4().hex[:8]}"
            body["phone"] = f"+9198700{idx:05d}"
            body["device_id"] = f"dev_load_{idx % 4}"
            body["ip_address"] = f"10.240.10.{(idx % 20) + 1}"
            return body

        endpoints: list[tuple[str, Callable[[int], tuple[str, str, Optional[dict[str, Any]]]]]] = [
            ("GET /api/health", lambda _i: ("GET", "/api/health", None)),
            ("GET /api/cases", lambda _i: ("GET", "/api/cases?limit=25", None)),
            ("GET /api/graph", lambda _i: ("GET", "/api/graph?limit_cases=60", None)),
            ("POST /api/sessions", lambda i: ("POST", "/api/sessions", _make_session_body(i))),
        ]

        endpoint_results: list[dict[str, Any]] = []
        all_latencies: list[float] = []
        all_errors: list[str] = []
        overall_t0 = time.perf_counter()

        for label, req_builder in endpoints:
            latencies_ms: list[float] = []
            errors: list[str] = []
            ep_t0 = time.perf_counter()

            def _task(idx: int) -> tuple[float, Optional[str]]:
                method, path, body = req_builder(idx)
                t0 = time.perf_counter()
                try:
                    code = _do_request(method, path, body)
                    elapsed_ms = (time.perf_counter() - t0) * 1000.0
                    if code >= 400:
                        return elapsed_ms, f"{label} -> HTTP {code}"
                    return elapsed_ms, None
                except Exception as exc:  # noqa: BLE001
                    elapsed_ms = (time.perf_counter() - t0) * 1000.0
                    return elapsed_ms, f"{label} -> {exc}"

            with concurrent.futures.ThreadPoolExecutor(max_workers=workers) as pool:
                futures = [pool.submit(_task, i) for i in range(requests_per_endpoint)]
                for fut in concurrent.futures.as_completed(futures):
                    ms, err = fut.result()
                    if err is None:
                        latencies_ms.append(ms)
                    else:
                        errors.append(err)

            ep_wall = time.perf_counter() - ep_t0
            endpoint_results.append(_summarize_latencies(label, latencies_ms, errors, ep_wall))
            all_latencies.extend(latencies_ms)
            all_errors.extend(errors)

        overall_wall = time.perf_counter() - overall_t0
        overall = _summarize_latencies("ALL_ENDPOINTS", all_latencies, all_errors, overall_wall)

        return {
            "target": target_label,
            "workers": workers,
            "requests_per_endpoint": requests_per_endpoint,
            "wall_time_sec": round(overall_wall, 3),
            "overall": overall,
            "endpoints": endpoint_results,
        }
    finally:
        if client_cm is not None:
            client_cm.__exit__(None, None, None)
        if restore_db_env:
            if prev_db is None:
                os.environ.pop("SENTINEL_DB_PATH", None)
            else:
                os.environ["SENTINEL_DB_PATH"] = prev_db
        if proc is not None:
            proc.terminate()
            try:
                proc.wait(timeout=10.0)
            except subprocess.TimeoutExpired:
                proc.kill()
                proc.wait(timeout=5.0)
        if temp_dir is not None:
            temp_dir.cleanup()


def _print_report(summary: dict[str, Any]) -> None:
    print(
        f"\n[SentinelKYC Load Benchmark] target={summary['target']} "
        f"| workers={summary['workers']} | req/endpoint={summary['requests_per_endpoint']} "
        f"| wall={summary['wall_time_sec']}s"
    )
    header = f"{'Endpoint':<22} {'Req':>5} {'Err':>5} {'RPS':>8} {'p50(ms)':>9} {'p95(ms)':>9} {'Mean(ms)':>9} {'Max(ms)':>9}"
    print(header)
    print("-" * len(header))
    for row in [*summary["endpoints"], summary["overall"]]:
        print(
            f"{row['endpoint']:<22} {row['requests']:>5} {row['errors']:>5} "
            f"{row['throughput_rps']:>8.2f} {row['p50_ms']:>9.2f} {row['p95_ms']:>9.2f} "
            f"{row['mean_ms']:>9.2f} {row['max_ms']:>9.2f}"
        )
    for row in summary["endpoints"]:
        if row.get("sample_errors"):
            print(f"  Errors for {row['endpoint']}: {row['sample_errors']}")


def main() -> int:
    parser = argparse.ArgumentParser(description="Run concurrency & latency load test against SentinelKYC.")
    parser.add_argument("--url", default=None, help="Existing server base URL (default: spawn isolated uvicorn)")
    parser.add_argument("--workers", type=int, default=4, help="Concurrent worker threads (default: 4)")
    parser.add_argument("--requests", type=int, default=12, help="Requests per endpoint (default: 12)")
    parser.add_argument("--in-process", action="store_true", help="Run against in-process FastAPI TestClient")
    parser.add_argument("--json-out", default=None, help="Optional path to write JSON benchmark report")
    args = parser.parse_args()

    summary = run_load_benchmark(
        url=args.url,
        workers=max(1, args.workers),
        requests_per_endpoint=max(1, args.requests),
        in_process=bool(args.in_process),
    )
    _print_report(summary)
    if args.json_out:
        Path(args.json_out).write_text(json.dumps(summary, indent=2), encoding="utf-8")

    return 0 if summary["overall"]["errors"] == 0 else 1


if __name__ == "__main__":
    raise SystemExit(main())
