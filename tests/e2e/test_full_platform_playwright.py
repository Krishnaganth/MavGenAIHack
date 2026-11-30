"""Phase 3 & 4 full-platform headless Playwright Chromium E2E tests."""

from __future__ import annotations

import json
import os
import re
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
from app.decision.fusion import LEARNED_DIR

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
    db_path = tmp_path / "sentinel_full_e2e.db"
    port = _find_free_port()
    base_url = f"http://127.0.0.1:{port}"
    before_artifacts = set(LEARNED_DIR.glob("fusion_v1.*.joblib"))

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
        for artifact in set(LEARNED_DIR.glob("fusion_v1.*.joblib")) - before_artifacts:
            artifact.unlink(missing_ok=True)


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
def test_full_platform_7_tabs_e2e(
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

        # ------------------------------------------------------------------
        # 1. Landing Page -> Tab 1: Onboarding & Guided Demo + JSON/PDF Download
        # ------------------------------------------------------------------
        page.goto(live_server_url, wait_until="networkidle")
        page.get_by_test_id("landing-page").wait_for(state="visible", timeout=15000)
        _assert_no_horizontal_overflow(page)
        page.get_by_test_id("enter-console-btn").click()

        page.get_by_test_id("synthetic-badge").wait_for(state="visible", timeout=15000)
        assert "ENTERPRISE IDENTITY DEFENSE" in page.get_by_test_id("synthetic-badge").inner_text()
        assert page.get_by_test_id("tab-onboarding").get_attribute("aria-selected") == "true"
        _assert_no_horizontal_overflow(page)

        mule_btn = page.get_by_test_id("demo-scenario-btn-demo_mule_ring")
        mule_btn.wait_for(state="visible", timeout=15000)
        mule_btn.click()

        card = page.get_by_test_id("screening-result-card")
        card.wait_for(state="visible", timeout=30000)
        assert page.get_by_test_id("decision-action-label").inner_text() in (
            "Reject",
            "Human Review",
        )
        assert "cluster:" in card.inner_text().lower()
        _assert_no_horizontal_overflow(page)

        # Deterministic challenge + live onboarding form submit
        page.get_by_test_id("input-product-type").select_option("savings_account")
        page.get_by_test_id("input-applicant-name").fill("Aarav Mehta")
        page.get_by_test_id("input-dob").fill("1994-06-18")
        page.get_by_test_id("input-id-type").select_option("pan")
        page.get_by_test_id("input-id-number").fill("JFZAL7988U")
        page.get_by_test_id("input-phone").fill("+919800099001")
        page.get_by_test_id("input-device-id").fill(f"dev_full_pw_{viewport['width']}")
        page.get_by_test_id("input-ip-address").fill("10.240.99.45")

        det_toggle = page.get_by_test_id("deterministic-mode-toggle")
        if not det_toggle.is_checked():
            det_toggle.check()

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
        card.wait_for(state="visible", timeout=30000)
        _assert_no_horizontal_overflow(page)

        with page.expect_download(timeout=15000) as json_dl_info:
            page.get_by_test_id("download-report-json-btn").click()
        json_dl = json_dl_info.value
        assert json_dl.suggested_filename.endswith(".json")
        json_path = tmp_path / f"{viewport['width']}_{json_dl.suggested_filename}"
        json_dl.save_as(str(json_path))
        Report.model_validate(json.loads(json_path.read_text(encoding="utf-8")))

        with page.expect_download(timeout=15000) as pdf_dl_info:
            page.get_by_test_id("download-report-pdf-btn").click()
        pdf_dl = pdf_dl_info.value
        assert pdf_dl.suggested_filename.endswith(".pdf")
        pdf_path = tmp_path / f"{viewport['width']}_{pdf_dl.suggested_filename}"
        pdf_dl.save_as(str(pdf_path))
        pdf_bytes = pdf_path.read_bytes()
        assert pdf_bytes.startswith(b"%PDF-") and len(pdf_bytes) > 1000

        # ------------------------------------------------------------------
        # 2. Tab 2: Analyst Queue (Role Switcher -> kyc_analyst)
        # ------------------------------------------------------------------
        page.get_by_test_id("role-switcher").select_option("kyc_analyst")
        assert page.get_by_test_id("tab-analyst-queue").get_attribute("aria-selected") == "true"
        queue_table = page.get_by_test_id("analyst-queue-table")
        queue_table.wait_for(state="visible", timeout=15000)
        _assert_no_horizontal_overflow(page)

        page.get_by_test_id("filter-status").select_option("open")
        page.wait_for_timeout(400)
        first_row = queue_table.locator("tbody tr.queue-row").first
        first_row.wait_for(state="visible", timeout=10000)
        assert "*" in first_row.locator("td").nth(1).inner_text()
        first_row.click()

        evidence_panel = page.get_by_test_id("evidence-panel")
        evidence_panel.wait_for(state="visible", timeout=15000)
        page.get_by_test_id("reveal-pii-toggle").click()
        page.wait_for_function(
            """() => {
                const panel = document.querySelector('[data-testid="evidence-panel"]');
                const cell = document.querySelector('[data-testid="analyst-queue-table"] tbody tr.queue-row td:nth-child(2)');
                return panel && panel.innerText.includes('PII Revealed (Analyst View)') && cell && !cell.innerText.includes('*');
            }""",
            timeout=15000,
        )

        with page.expect_download(timeout=15000) as analyst_pdf_info:
            page.get_by_test_id("analyst-export-pdf-btn").click()
        analyst_pdf = analyst_pdf_info.value
        analyst_pdf_path = tmp_path / f"{viewport['width']}_analyst_{analyst_pdf.suggested_filename}"
        analyst_pdf.save_as(str(analyst_pdf_path))
        assert analyst_pdf_path.read_bytes().startswith(b"%PDF-")

        page.get_by_test_id("analyst-reason-input").fill(
            f"Full platform E2E analyst approve check ({viewport['width']})"
        )
        page.get_by_test_id("analyst-approve-btn").click()
        feedback_banner = page.get_by_test_id("feedback-banner")
        feedback_banner.wait_for(state="visible", timeout=15000)
        assert "approved" in feedback_banner.inner_text().lower()
        _assert_no_horizontal_overflow(page)

        # ------------------------------------------------------------------
        # 3. Tab 3: Entity Link Graph
        # ------------------------------------------------------------------
        page.get_by_test_id("tab-graph").click()
        graph_root = page.get_by_test_id("graph-workspace-root")
        graph_root.wait_for(state="visible", timeout=15000)

        # Wait for the actual graph canvas SVG (not the loading spinner SVG) to render nodes & edges
        graph_svg = graph_root.locator('.graph-svg-container svg[viewBox="0 0 860 560"]')
        graph_svg.wait_for(state="visible", timeout=20000)
        assert graph_svg.locator("line").count() > 0
        assert graph_svg.locator("g > g").count() > 0

        # Isolate a suspicious cluster and click a node to open details
        isolate_btn = graph_root.get_by_role("button", name="Isolate").first
        if isolate_btn.is_visible():
            isolate_btn.click()
            page.wait_for_timeout(400)

        graph_svg.locator("g > g").first.click(force=True)
        inspector = page.get_by_test_id("graph-node-inspector")
        page.wait_for_function(
            """() => {
                const el = document.querySelector('[data-testid="graph-node-inspector"]');
                return el && el.innerText.toLowerCase().includes('connected neighbors');
            }""",
            timeout=15000,
        )
        assert "linked cases" in inspector.inner_text().lower()
        _assert_no_horizontal_overflow(page)

        # ------------------------------------------------------------------
        # 4. Tab 4: Red-Team Lab
        # ------------------------------------------------------------------
        page.get_by_test_id("tab-redteam").click()
        redteam_root = page.get_by_test_id("redteam-workspace")
        redteam_root.wait_for(state="visible", timeout=15000)
        _assert_no_horizontal_overflow(page)

        redteam_root.get_by_role("button", name=re.compile(r"Forged ID", re.I)).click()
        page.wait_for_timeout(300)
        page.get_by_test_id("redteam-execute-btn").click()

        redteam_card = redteam_root.get_by_test_id("screening-result-card")
        redteam_card.wait_for(state="visible", timeout=30000)
        assert "%" in redteam_card.get_by_test_id("p-fraud-value").inner_text()
        assert redteam_card.get_by_test_id("decision-action-label").inner_text().strip() != ""
        _assert_no_horizontal_overflow(page)

        # ------------------------------------------------------------------
        # 5. Tab 5: Policy Simulator (Role Switcher -> fraud_risk_manager)
        # ------------------------------------------------------------------
        page.get_by_test_id("role-switcher").select_option("fraud_risk_manager")
        assert page.get_by_test_id("tab-policy").get_attribute("aria-selected") == "true"
        policy_root = page.get_by_test_id("policy-workspace")
        policy_root.wait_for(state="visible", timeout=15000)

        # Wait for initial simulation metrics to populate (first call warms base dataset cache)
        page.wait_for_function(
            """() => {
                const el = document.querySelector('[data-testid="policy-workspace"]');
                return el && el.innerText.includes('eval samples');
            }""",
            timeout=180000,
        )

        # Adjust cost weight, simulate, and propose a pending policy version
        missed_fraud_input = policy_root.locator('input[type="number"]').first
        missed_fraud_input.fill("75000")
        page.get_by_test_id("simulate-policy-btn").click()
        page.wait_for_timeout(500)
        assert "₹" in policy_root.locator(".kpi-grid").inner_text()

        notes_input = policy_root.locator('input[placeholder*="Tighten loan"]')
        notes_input.fill(f"Playwright E2E tightened policy proposal ({viewport['width']})")
        page.get_by_test_id("propose-policy-btn").click()

        page.wait_for_function(
            """() => {
                const el = document.querySelector('[data-testid="policy-workspace"]');
                return el && el.innerText.toLowerCase().includes('pending_approval');
            }""",
            timeout=15000,
        )
        assert "proposed policy" in policy_root.inner_text().lower()
        _assert_no_horizontal_overflow(page)

        # ------------------------------------------------------------------
        # 6. Tab 6: Learning & Drift (Role Switcher -> model_risk)
        # ------------------------------------------------------------------
        page.get_by_test_id("role-switcher").select_option("model_risk")
        assert page.get_by_test_id("tab-learning").get_attribute("aria-selected") == "true"
        learning_root = page.get_by_test_id("learning-workspace")
        learning_root.wait_for(state="visible", timeout=15000)

        page.wait_for_function(
            """() => {
                const el = document.querySelector('[data-testid="learning-workspace"]');
                return el && el.innerText.includes('ROC-AUC') && el.innerText.includes('False Reject Rate');
            }""",
            timeout=15000,
        )
        assert "lighting" in learning_root.inner_text()
        assert "device_class" in learning_root.inner_text()
        assert "region" in learning_root.inner_text()

        page.get_by_test_id("retrain-btn").click()
        page.wait_for_function(
            """() => {
                const el = document.querySelector('[data-testid="learning-workspace"]');
                return el && (el.innerText.includes('Promoted ') || el.innerText.includes('Retained '));
            }""",
            timeout=180000,
        )
        _assert_no_horizontal_overflow(page)

        # ------------------------------------------------------------------
        # 7. Tab 7: Governance & ROI (Role Switcher -> compliance_auditor)
        # ------------------------------------------------------------------
        page.get_by_test_id("role-switcher").select_option("compliance_auditor")
        assert page.get_by_test_id("tab-governance").get_attribute("aria-selected") == "true"
        gov_root = page.get_by_test_id("governance-workspace")
        gov_root.wait_for(state="visible", timeout=15000)

        page.wait_for_function(
            """() => {
                const el = document.querySelector('[data-testid="governance-workspace"]');
                return el && el.innerText.includes('Baseline vs SentinelKYC Operational Comparison');
            }""",
            timeout=15000,
        )
        monthly_apps_input = gov_root.locator('input[type="number"]').first
        monthly_apps_input.fill("75000")
        gov_root.get_by_role("button", name="Recompute ROI").click()
        page.wait_for_function(
            """() => {
                const el = document.querySelector('[data-testid="governance-workspace"]');
                return el && el.innerText.includes('Business ROI assumptions recomputed.');
            }""",
            timeout=15000,
        )
        _assert_no_horizontal_overflow(page)

        # Sub-view: Model Card & Regulatory
        gov_root.get_by_role("button", name=re.compile(r"Model Card", re.I)).click()
        assert "rbi v-cip / dpdp" in gov_root.inner_text().lower()
        _assert_no_horizontal_overflow(page)

        # Sub-view: Hash-Chained Audit Log
        gov_root.get_by_role("button", name=re.compile(r"Hash-Chained Audit Log", re.I)).click()
        assert gov_root.locator("table.data-table tbody tr").count() > 0
        _assert_no_horizontal_overflow(page)

        # Sub-view: Webhooks & DPDP Retention
        gov_root.get_by_role("button", name=re.compile(r"Webhooks & DPDP Retention", re.I)).click()
        gov_root.get_by_role("button", name="Save Retention Config").click()
        page.wait_for_function(
            """() => {
                const el = document.querySelector('[data-testid="governance-workspace"]');
                return el && el.innerText.includes('Privacy retention policy updated.');
            }""",
            timeout=15000,
        )
        _assert_no_horizontal_overflow(page)

        # Verify switching back to applicant returns to onboarding tab
        page.get_by_test_id("role-switcher").select_option("applicant")
        assert page.get_by_test_id("tab-onboarding").get_attribute("aria-selected") == "true"
        _assert_no_horizontal_overflow(page)

        context.close()
        browser.close()

    assert console_errors == [], f"Browser console.error detected: {console_errors}"
    assert page_errors == [], f"Uncaught browser pageerror detected: {page_errors}"
    assert server_5xx_failures == [], f"HTTP >=500 failures detected: {server_5xx_failures}"
