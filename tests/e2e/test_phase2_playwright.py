"""Phase 2 headless Playwright Chromium E2E tests against live FastAPI + uvicorn."""

from __future__ import annotations

import json
import os
import socket
import subprocess
import sys
import time
import urllib.error
import urllib.request
from pathlib import Path

import pytest
from playwright.sync_api import Page, sync_playwright

from app.contracts.schemas import Report

PROJECT_ROOT = Path(__file__).resolve().parents[2]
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
        time.sleep(0.4)
    raise RuntimeError(f"Live uvicorn server did not become ready at {base_url}: {last_err}")


@pytest.fixture(scope="function")
def live_server_url(tmp_path: Path):
    """Launch uvicorn in a subprocess against an isolated temporary SQLite database."""
    db_path = tmp_path / "sentinel_e2e.db"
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
    try:
        _wait_for_server_ready(base_url, timeout_sec=60.0)
        yield base_url
    finally:
        proc.terminate()
        try:
            proc.wait(timeout=10.0)
        except subprocess.TimeoutExpired:
            proc.kill()
            proc.wait(timeout=5.0)


def _assert_no_horizontal_overflow(page: Page) -> None:
    dims = page.evaluate(
        """() => ({
            scrollWidth: document.documentElement.scrollWidth,
            clientWidth: document.documentElement.clientWidth
        })"""
    )
    assert dims["scrollWidth"] <= dims["clientWidth"] + 2, (
        f"Horizontal overflow detected: scrollWidth={dims['scrollWidth']} > "
        f"clientWidth={dims['clientWidth']}"
    )


@pytest.mark.parametrize(
    "viewport",
    [
        {"width": 1440, "height": 900},
        {"width": 1920, "height": 1080},
    ],
    ids=["1440x900", "1920x1080"],
)
def test_phase2_full_browser_flows(
    live_server_url: str,
    viewport: dict[str, int],
    tmp_path: Path,
) -> None:
    console_errors: list[str] = []
    page_errors: list[str] = []
    server_5xx_failures: list[str] = []

    with sync_playwright() as pw:
        browser = pw.chromium.launch(headless=True)
        context = browser.new_context(
            viewport=viewport,
            accept_downloads=True,
        )
        page = context.new_page()

        page.on(
            "console",
            lambda msg: console_errors.append(msg.text) if msg.type == "error" else None,
        )
        page.on("pageerror", lambda err: page_errors.append(str(err)))
        page.on(
            "response",
            lambda resp: server_5xx_failures.append(f"{resp.status} {resp.url}")
            if resp.status >= 500
            else None,
        )

        # 1. Load SPA -> verify 3D Landing Page -> enter Command Console -> verify enterprise header & footer
        page.goto(live_server_url, wait_until="networkidle")
        page.get_by_test_id("landing-page").wait_for(state="visible", timeout=15000)
        _assert_no_horizontal_overflow(page)
        page.get_by_test_id("enter-console-btn").click()

        page.get_by_test_id("synthetic-badge").wait_for(state="visible", timeout=15000)
        assert "ENTERPRISE IDENTITY DEFENSE" in page.get_by_test_id("synthetic-badge").inner_text()
        assert page.get_by_text("Workspace Role").is_visible()
        assert page.get_by_text("SentinelKYC Enterprise Identity Intelligence").first.is_visible()
        _assert_no_horizontal_overflow(page)

        # 2. Guided Demos: demo_genuine, demo_forged_id, demo_mule_ring
        for scenario_id, expected_actions in [
            ("demo_genuine", ("Approve",)),
            ("demo_forged_id", ("Reject", "Human Review")),
            ("demo_mule_ring", ("Reject", "Human Review")),
        ]:
            btn = page.get_by_test_id(f"demo-scenario-btn-{scenario_id}")
            btn.wait_for(state="visible", timeout=15000)
            btn.click()

            card = page.get_by_test_id("screening-result-card")
            card.wait_for(state="visible", timeout=30000)
            p_fraud_text = page.get_by_test_id("p-fraud-value").inner_text()
            assert "%" in p_fraud_text

            action_label = page.get_by_test_id("decision-action-label").inner_text()
            assert action_label in expected_actions, (
                f"Scenario {scenario_id} returned unexpected action {action_label!r}"
            )

            shapley = page.get_by_test_id("shapley-chart")
            shapley.wait_for(state="visible", timeout=10000)
            assert shapley.locator(".shapley-row").count() >= 3
            assert shapley.locator(".shapley-expl").first.inner_text().strip() != ""
            assert card.locator(".score-explanation").first.inner_text().strip() != ""
            _assert_no_horizontal_overflow(page)

        # 3. Applicant Onboarding + Deterministic Challenge + Fixture File Upload + JSON Download
        page.get_by_test_id("input-product-type").select_option("savings_account")
        page.get_by_test_id("input-applicant-name").fill("Aarav Mehta")
        page.get_by_test_id("input-dob").fill("1994-06-18")
        page.get_by_test_id("input-id-type").select_option("pan")
        page.get_by_test_id("input-id-number").fill("JFZAL7988U")
        page.get_by_test_id("input-phone").fill("+919800099001")
        page.get_by_test_id("input-device-id").fill(f"dev_pw_{viewport['width']}_001")
        page.get_by_test_id("input-ip-address").fill("10.240.99.18")

        det_toggle = page.get_by_test_id("deterministic-mode-toggle")
        if not det_toggle.is_checked():
            det_toggle.check()

        # Wait for deterministic challenge prompt & token to populate
        page.wait_for_function(
            """() => {
                const el = document.querySelector('[data-testid="challenge-response-input"]');
                return el && el.value && el.value.includes('DET-BLINK-4829');
            }""",
            timeout=10000,
        )

        page.get_by_test_id("selfie-file-input").set_input_files(
            str(DEMO_GENUINE_DIR / "selfie.png")
        )
        page.get_by_test_id("id-file-input").set_input_files(
            str(DEMO_GENUINE_DIR / "id_card.jpg")
        )
        page.get_by_alt_text("Selfie preview").wait_for(state="visible", timeout=10000)
        page.get_by_alt_text("ID Document preview").wait_for(state="visible", timeout=10000)

        page.get_by_test_id("submit-session-btn").click()
        result_card = page.get_by_test_id("screening-result-card")
        result_card.wait_for(state="visible", timeout=30000)
        assert result_card.locator(".signal-item").count() >= 4
        assert page.get_by_test_id("decision-banner").is_visible()
        _assert_no_horizontal_overflow(page)

        # Download JSON Audit Report & validate against Report contract
        with page.expect_download(timeout=15000) as download_info:
            page.get_by_test_id("download-report-json-btn").click()
        download = download_info.value
        assert download.suggested_filename.endswith(".json")
        saved_path = tmp_path / f"{viewport['width']}_{download.suggested_filename}"
        download.save_as(str(saved_path))
        report_payload = json.loads(saved_path.read_text(encoding="utf-8"))
        validated_report = Report.model_validate(report_payload)
        assert validated_report.case_id.startswith("case_")
        assert "*" in str(validated_report.masked_inputs["applicant_masked"].get("name", ""))

        # 4. Switch role to KYC Analyst -> Analyst Queue -> PII masked/reveal -> Evidence -> Approve
        page.get_by_test_id("role-switcher").select_option("kyc_analyst")
        queue_table = page.get_by_test_id("analyst-queue-table")
        queue_table.wait_for(state="visible", timeout=15000)
        _assert_no_horizontal_overflow(page)

        # Filter to open cases so we can inspect & approve an open queue item cleanly
        page.get_by_test_id("filter-status").select_option("open")
        page.wait_for_timeout(400)
        first_row = queue_table.locator("tbody tr.queue-row").first
        first_row.wait_for(state="visible", timeout=10000)

        # Verify PII is masked by default
        masked_applicant_cell = first_row.locator("td").nth(1).inner_text()
        assert "*" in masked_applicant_cell

        # Click row and verify masked summary & side-by-side evidence sections
        first_row.click()
        evidence_panel = page.get_by_test_id("evidence-panel")
        evidence_panel.wait_for(state="visible", timeout=15000)
        pii_summary = page.get_by_test_id("evidence-pii-summary")
        assert "*" in pii_summary.inner_text()
        assert "PII Masked by Default" in evidence_panel.inner_text()

        # Toggle Reveal PII -> verify unmasks in both evidence panel and queue table
        reveal_btn = page.get_by_test_id("reveal-pii-toggle")
        reveal_btn.click()
        page.wait_for_function(
            """() => {
                const panel = document.querySelector('[data-testid="evidence-panel"]');
                const cell = document.querySelector('[data-testid="analyst-queue-table"] tbody tr.queue-row td:nth-child(2)');
                return (
                    panel &&
                    panel.innerText.includes('PII Revealed (Analyst View)') &&
                    cell &&
                    !cell.innerText.includes('*')
                );
            }""",
            timeout=15000,
        )
        revealed_row_name = queue_table.locator("tbody tr.queue-row").first.locator("td").nth(1).inner_text()
        assert "*" not in revealed_row_name
        revealed_summary_name = pii_summary.locator("strong").first.inner_text()
        assert "*" not in revealed_summary_name

        # Verify side-by-side evidence grid, discrepancies, and linked cases sections render
        evidence_grid = evidence_panel.locator(".evidence-images-grid")
        assert evidence_grid.is_visible()
        evidence_grid_text = evidence_grid.inner_text().lower()
        assert "selfie / frame" in evidence_grid_text
        assert "id card" in evidence_grid_text
        assert "ela tamper heatmap" in evidence_grid_text
        evidence_panel_text = evidence_panel.inner_text().lower()
        assert "cross-check discrepancies" in evidence_panel_text
        assert "linked applications & cluster membership" in evidence_panel_text
        _assert_no_horizontal_overflow(page)

        # Submit Approve feedback and verify status updates
        page.get_by_test_id("analyst-reason-input").fill(
            f"Playwright E2E analyst approval check at {viewport['width']}x{viewport['height']}"
        )
        page.get_by_test_id("analyst-approve-btn").click()

        feedback_banner = page.get_by_test_id("feedback-banner")
        feedback_banner.wait_for(state="visible", timeout=15000)
        assert "approved" in feedback_banner.inner_text().lower()
        assert "approved" in evidence_panel.locator(".card-header").inner_text().lower()
        _assert_no_horizontal_overflow(page)

        context.close()
        browser.close()

    assert console_errors == [], f"Browser console.error detected: {console_errors}"
    assert page_errors == [], f"Uncaught browser pageerror detected: {page_errors}"
    assert server_5xx_failures == [], f"HTTP >=500 failures detected: {server_5xx_failures}"
