"""One-time offline model downloader for SentinelKYC.

Downloads lightweight CPU-friendly ONNX models into ./models/ and writes
./models/manifest.json with SHA-256 checksums, source URLs, licenses, and status.
Runtime detectors never make network calls; if any model is missing, they fall
back cleanly to heuristic_only mode.
"""

from __future__ import annotations

import argparse
import hashlib
import json
import os
import subprocess
import sys
from datetime import datetime, timezone
from pathlib import Path
from typing import Any

import httpx

DEFAULT_MODELS_DIR = Path(__file__).resolve().parent / "models"


MODEL_SPECS: list[dict[str, Any]] = [
    {
        "key": "yunet",
        "name": "OpenCV YuNet Face Detector (2023mar)",
        "filename": "face_detection_yunet_2023mar.onnx",
        "license": "MIT / Apache-2.0 (OpenCV Zoo)",
        "urls": [
            "https://huggingface.co/opencv/face_detection_yunet/resolve/main/face_detection_yunet_2023mar.onnx",
            "https://github.com/opencv/opencv_zoo/raw/main/models/face_detection_yunet/face_detection_yunet_2023mar.onnx",
        ],
        "hf_repo": "opencv/face_detection_yunet",
        "hf_filename": "face_detection_yunet_2023mar.onnx",
        "min_bytes": 100_000,
    },
    {
        "key": "mobilefacenet",
        "name": "InsightFace MobileFaceNet (w600k_mbf)",
        "filename": "w600k_mbf.onnx",
        "license": "MIT (code) / Research-open InsightFace WebFace600K weights",
        "urls": [
            "https://huggingface.co/deepghs/insightface/resolve/main/buffalo_s/w600k_mbf.onnx",
            "https://huggingface.co/WePrompt/buffalo_sc/resolve/main/w600k_mbf.onnx",
        ],
        "hf_repo": "deepghs/insightface",
        "hf_filename": "buffalo_s/w600k_mbf.onnx",
        "min_bytes": 1_000_000,
    },
    {
        "key": "antispoof",
        "name": "MiniFASNetV2 Face Anti-Spoof Classifier",
        "filename": "minifasnet_v2.onnx",
        "license": "Apache-2.0 (Silent-Face-Anti-Spoofing lineage)",
        "urls": [
            "https://huggingface.co/garciafido/minifasnet-v2-anti-spoofing-onnx/resolve/main/2.7_80x80_MiniFASNetV2.onnx",
            "https://huggingface.co/garciafido/minifasnet-v2-anti-spoofing-onnx/resolve/main/MiniFASNetV2.onnx",
            "https://github.com/yakhyo/face-anti-spoofing/releases/download/v0.0.1/MiniFASNetV2.onnx",
        ],
        "hf_repo": "garciafido/minifasnet-v2-anti-spoofing-onnx",
        "hf_filename": None,  # Discovered dynamically if needed
        "min_bytes": 200_000,
    },
]


def _sha256_file(path: Path) -> str:
    h = hashlib.sha256()
    with path.open("rb") as f:
        for chunk in iter(lambda: f.read(65536), b""):
            h.update(chunk)
    return h.hexdigest()


def _probe_onnx_file(path: Path) -> tuple[bool, str]:
    """Validate that downloaded ONNX model loads in onnxruntime and/or cv2.dnn."""
    cv2_ok = False
    cv2_note = ""
    try:
        import cv2  # noqa: WPS433

        if path.name.startswith("face_detection_yunet"):
            det = cv2.FaceDetectorYN.create(str(path), "", (320, 320))
            cv2_ok = det is not None
            cv2_note = "cv2.FaceDetectorYN ok" if cv2_ok else "cv2.FaceDetectorYN returned None"
        else:
            net = cv2.dnn.readNetFromONNX(str(path))
            cv2_ok = not net.empty()
            cv2_note = "cv2.dnn ok" if cv2_ok else "cv2.dnn empty"
    except Exception as exc:  # noqa: BLE001
        cv2_note = f"cv2 err: {exc}"

    ort_ok = False
    ort_note = ""
    try:
        proc = subprocess.run(
            [
                sys.executable,
                "-c",
                "import onnxruntime as ort, sys; ort.InferenceSession(sys.argv[1], providers=['CPUExecutionProvider'])",
                str(path),
            ],
            capture_output=True,
            text=True,
            timeout=20,
        )
        ort_ok = proc.returncode == 0
        ort_note = "onnxruntime ok" if ort_ok else f"onnxruntime rc={proc.returncode}"
    except Exception as exc:  # noqa: BLE001
        ort_note = f"onnxruntime err: {exc}"

    return (cv2_ok or ort_ok), f"{ort_note}; {cv2_note}"


def _discover_hf_onnx_files(repo_id: str) -> list[str]:
    try:
        from huggingface_hub import HfApi  # noqa: WPS433

        files = HfApi().list_repo_files(repo_id=repo_id)
        return [f for f in files if f.lower().endswith(".onnx")]
    except Exception:  # noqa: BLE001
        return []


def _download_url(url: str, dest: Path, timeout: float = 60.0) -> tuple[bool, str]:
    tmp_dest = dest.with_suffix(".onnx.part")
    try:
        with httpx.Client(follow_redirects=True, timeout=timeout) as client:
            with client.stream("GET", url) as resp:
                if resp.status_code != 200:
                    return False, f"HTTP {resp.status_code} for {url}"
                with tmp_dest.open("wb") as f:
                    for chunk in resp.iter_bytes(chunk_size=65536):
                        if chunk:
                            f.write(chunk)
        os.replace(tmp_dest, dest)
        return True, url
    except Exception as exc:  # noqa: BLE001
        if tmp_dest.exists():
            tmp_dest.unlink(missing_ok=True)
        return False, f"{url}: {exc}"


def _download_via_hf(repo_id: str, filename: str, dest: Path) -> tuple[bool, str]:
    try:
        from huggingface_hub import hf_hub_download  # noqa: WPS433

        cached = hf_hub_download(repo_id=repo_id, filename=filename)
        data = Path(cached).read_bytes()
        dest.write_bytes(data)
        return True, f"https://huggingface.co/{repo_id}/resolve/main/{filename}"
    except Exception as exc:  # noqa: BLE001
        return False, f"hf_hub_download({repo_id}/{filename}): {exc}"


def download_models(models_dir: Path = DEFAULT_MODELS_DIR, force: bool = False) -> dict[str, Any]:
    """Download all configured ONNX models and write manifest.json."""
    models_dir.mkdir(parents=True, exist_ok=True)
    manifest_entries: dict[str, Any] = {}
    now_iso = datetime.now(timezone.utc).isoformat()

    for spec in MODEL_SPECS:
        key = spec["key"]
        dest = models_dir / spec["filename"]
        min_bytes = int(spec.get("min_bytes", 10_000))
        used_url = spec["urls"][0]
        errors: list[str] = []

        already_valid = dest.exists() and dest.stat().st_size >= min_bytes and not force
        if not already_valid:
            downloaded = False
            candidate_urls = list(spec["urls"])

            # Discover exact .onnx filename on HuggingFace if dynamic
            if spec.get("hf_repo") and spec.get("hf_filename") is None:
                discovered = _discover_hf_onnx_files(spec["hf_repo"])
                for fname in discovered:
                    hf_url = f"https://huggingface.co/{spec['hf_repo']}/resolve/main/{fname}"
                    if hf_url not in candidate_urls:
                        candidate_urls.insert(0, hf_url)

            for url in candidate_urls:
                ok, info = _download_url(url, dest)
                if ok and dest.exists() and dest.stat().st_size >= min_bytes:
                    downloaded = True
                    used_url = info
                    break
                errors.append(info)
                if dest.exists() and dest.stat().st_size < min_bytes:
                    dest.unlink(missing_ok=True)

            if not downloaded and spec.get("hf_repo"):
                hf_files = (
                    [spec["hf_filename"]]
                    if spec.get("hf_filename")
                    else _discover_hf_onnx_files(spec["hf_repo"])
                )
                for fname in hf_files:
                    if not fname:
                        continue
                    ok, info = _download_via_hf(spec["hf_repo"], fname, dest)
                    if ok and dest.exists() and dest.stat().st_size >= min_bytes:
                        downloaded = True
                        used_url = info
                        break
                    errors.append(info)

        if dest.exists() and dest.stat().st_size >= min_bytes:
            valid, validation_note = _probe_onnx_file(dest)
            status = "downloaded" if valid else "missing"
            manifest_entries[key] = {
                "name": spec["name"],
                "filename": spec["filename"],
                "sha256": _sha256_file(dest),
                "size_bytes": dest.stat().st_size,
                "source_url": used_url,
                "license": spec["license"],
                "status": status,
                "validation": validation_note,
                "updated_at": now_iso,
            }
        else:
            if dest.exists():
                dest.unlink(missing_ok=True)
            manifest_entries[key] = {
                "name": spec["name"],
                "filename": spec["filename"],
                "sha256": None,
                "size_bytes": 0,
                "source_url": used_url,
                "license": spec["license"],
                "status": "missing",
                "error": "; ".join(errors[-3:]) if errors else "Download failed",
                "updated_at": now_iso,
            }

    all_ready = all(entry["status"] == "downloaded" for entry in manifest_entries.values())
    manifest = {
        "schema_version": "1.0",
        "generated_at": now_iso,
        "models_dir": str(models_dir.name),
        "runtime_mode": "pretrained+heuristic" if all_ready else "heuristic_only",
        "models": manifest_entries,
    }
    manifest_path = models_dir / "manifest.json"
    manifest_path.write_text(json.dumps(manifest, indent=2), encoding="utf-8")
    return manifest


def main() -> int:
    parser = argparse.ArgumentParser(description="Download SentinelKYC ONNX models.")
    parser.add_argument(
        "--models-dir",
        type=Path,
        default=DEFAULT_MODELS_DIR,
        help="Target directory for downloaded models and manifest.json",
    )
    parser.add_argument(
        "--force",
        action="store_true",
        help="Re-download models even if already present",
    )
    args = parser.parse_args()
    manifest = download_models(models_dir=args.models_dir, force=args.force)
    print(json.dumps(manifest, indent=2))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
