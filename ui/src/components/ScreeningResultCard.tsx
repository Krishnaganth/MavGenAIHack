import {
  AlertCircle,
  Clock,
  Download,
  FileText,
  FileWarning,
  GitBranch,
  Link2,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { useState } from 'react';
import { downloadReportJson, downloadReportPdf } from '../api/client';
import type { SessionSubmitResponse, SignalResult } from '../types';
import { normalizeBase64Image } from '../utils/pii';
import { formatActionLabel, getActionBand, getRiskBand } from './RiskBadges';
import { ShapleyChart } from './ShapleyChart';

interface ScreeningResultCardProps {
  result: SessionSubmitResponse | null;
  loading: boolean;
  uploadedSelfieB64?: string | null;
  uploadedIdB64?: string | null;
  onInspectCluster?: (clusterId: string) => void;
}

function getDetectorExplanation(sig: SignalResult): string {
  const scorePct = `${(sig.score * 100).toFixed(1)}%`;
  const confPct = `${(sig.confidence * 100).toFixed(0)}%`;
  if (sig.reasons && sig.reasons.length > 0) {
    return `Sub-score ${scorePct} (conf ${confPct}): ${sig.reasons.join('; ')}.`;
  }
  return `Sub-score ${scorePct} (conf ${confPct}) computed in ${sig.detector_mode} mode.`;
}

function RiskArcGauge({ value, band }: { value: number; band: 'low' | 'medium' | 'high' }) {
  const clamped = Math.max(0, Math.min(1, value));
  const strokeColor =
    band === 'high' ? '#ef4444' : band === 'medium' ? '#f59e0b' : '#10b981';
  const radius = 34;
  const circumference = Math.PI * radius;
  const dashOffset = circumference * (1 - clamped);

  return (
    <svg width="88" height="50" viewBox="0 0 88 50" aria-hidden="true">
      <path
        d="M 10 44 A 34 34 0 0 1 78 44"
        fill="none"
        stroke="#1e293b"
        strokeWidth="6"
        strokeLinecap="round"
      />
      <path
        className="risk-gauge-arc"
        d="M 10 44 A 34 34 0 0 1 78 44"
        fill="none"
        stroke={strokeColor}
        strokeWidth="6"
        strokeLinecap="round"
        strokeDasharray={circumference}
        strokeDashoffset={dashOffset}
      />
      <text
        x="44"
        y="41"
        textAnchor="middle"
        fill="#f8fafc"
        fontSize="12"
        fontWeight="700"
        fontFamily="JetBrains Mono, monospace"
      >
        {(clamped * 100).toFixed(0)}%
      </text>
    </svg>
  );
}

export function ScreeningResultCard({
  result,
  loading,
  uploadedSelfieB64,
  uploadedIdB64,
  onInspectCluster,
}: ScreeningResultCardProps) {
  const [downloadError, setDownloadError] = useState<string | null>(null);
  const [downloadingJson, setDownloadingJson] = useState(false);
  const [downloadingPdf, setDownloadingPdf] = useState(false);

  if (loading) {
    return (
      <div className="card" data-testid="screening-result-loading">
        <div className="card-header">
          <h2 className="card-title">Live Screening Telemetry</h2>
        </div>
        <div className="empty-state">
          <Clock size={26} className="spinner" color="#38bdf8" />
          <strong style={{ color: 'var(--text-bright)' }}>
            Executing R1-R4 Identity &amp; Deepfake Pipeline...
          </strong>
          <span>
            Evaluating liveness challenge, document ELA forensics, graph velocity &amp; coalition Shapley attributions.
          </span>
        </div>
      </div>
    );
  }

  if (!result) {
    return (
      <div className="card" data-testid="screening-result-empty">
        <div className="card-header">
          <h2 className="card-title">Live Screening Telemetry</h2>
        </div>
        <div className="empty-state">
          <ShieldCheck size={30} color="#38bdf8" />
          <strong style={{ color: 'var(--text-bright)' }}>Awaiting Onboarding Telemetry</strong>
          <span>
            Execute a Guided Scenario above or submit an onboarding session to inspect calibrated risk, epistemic uncertainty, Shapley attributions &amp; ELA heatmaps.
          </span>
        </div>
      </div>
    );
  }

  const { decision, signal_results, discrepancies, linked_case_ids, cluster_id, case_id } =
    result;
  const actionBand = getActionBand(decision.action);
  const pFraudBand = getRiskBand(decision.p_fraud);
  const elaArtifact = signal_results
    .map((s) => s.artifacts?.ela_heatmap_b64)
    .find((v) => typeof v === 'string' && v.length > 0);
  const elaImg = normalizeBase64Image(elaArtifact);
  const selfieImg = normalizeBase64Image(uploadedSelfieB64);
  const idImg = normalizeBase64Image(uploadedIdB64);

  const handleDownloadJson = async () => {
    setDownloadError(null);
    setDownloadingJson(true);
    try {
      await downloadReportJson(case_id);
    } catch (err) {
      setDownloadError(err instanceof Error ? err.message : 'Failed to download audit JSON');
    } finally {
      setDownloadingJson(false);
    }
  };

  const handleDownloadPdf = async () => {
    setDownloadError(null);
    setDownloadingPdf(true);
    try {
      await downloadReportPdf(case_id);
    } catch (err) {
      setDownloadError(err instanceof Error ? err.message : 'Failed to download audit PDF');
    } finally {
      setDownloadingPdf(false);
    }
  };

  const disclaimerText =
    result.synthetic_disclaimer &&
    !/synthetic|mock|prototype/i.test(result.synthetic_disclaimer)
      ? result.synthetic_disclaimer
      : 'Live R1–R4 pipeline telemetry';

  return (
    <div className="card result-card" data-testid="screening-result-card">
      <div className="card-header">
        <div>
          <h2 className="card-title">
            Live Screening Telemetry
            <span className="pill pill-version">{case_id}</span>
          </h2>
          <p className="card-subtitle">
            {disclaimerText} • {decision.model_version} • {decision.policy_version}
          </p>
        </div>

        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            data-testid="download-report-json-btn"
            onClick={handleDownloadJson}
            disabled={downloadingJson}
          >
            <Download size={13} />
            {downloadingJson ? 'Exporting...' : 'JSON Report'}
          </button>
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            data-testid="download-report-pdf-btn"
            onClick={handleDownloadPdf}
            disabled={downloadingPdf}
          >
            <FileText size={13} />
            {downloadingPdf ? 'Rendering...' : 'PDF Report'}
          </button>
        </div>
      </div>

      <div className="card-body">
        {downloadError && (
          <div className="banner-alert banner-error" role="alert">
            <span>{downloadError}</span>
          </div>
        )}

        {/* Decision Action Banner */}
        <div className={`decision-banner band-${actionBand}`} data-testid="decision-banner">
          <div>
            <div className="micro-label" style={{ opacity: 0.85, color: 'inherit' }}>
              Policy Decision Action
            </div>
            <div
              style={{ fontSize: 19, fontWeight: 800, letterSpacing: '-0.01em' }}
              data-testid="decision-action-label"
            >
              {formatActionLabel(decision.action)}
            </div>
            <div style={{ fontSize: 12, marginTop: 3 }}>
              <strong>Next Best Step:</strong> {decision.next_best_step}
            </div>
            {decision.shadow_would_have_done && (
              <div className="mono" style={{ fontSize: 11, marginTop: 3, opacity: 0.9 }}>
                Shadow Policy Counterfactual: {decision.shadow_would_have_done}
              </div>
            )}
          </div>

          <div style={{ textAlign: 'right' }}>
            <div className={`badge badge-${actionBand}`}>{decision.action}</div>
            <div style={{ fontSize: 11.5, marginTop: 5 }} className="mono">
              LATENCY <strong>{decision.latency_ms.toFixed(1)} ms</strong>
            </div>
            <div style={{ fontSize: 11, marginTop: 2 }} className="mono">
              CASE STATUS <strong>{result.case_status}</strong>
            </div>
          </div>
        </div>

        {/* Calibrated Risk Gauge + Epistemic Uncertainty */}
        <div className="score-cards-grid">
          <div className="score-card">
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
              <div>
                <div className="micro-label">Calibrated Fraud Risk</div>
                <div
                  className="score-number"
                  data-testid="p-fraud-value"
                  style={{
                    color:
                      pFraudBand === 'high'
                        ? '#f87171'
                        : pFraudBand === 'medium'
                          ? '#fbbf24'
                          : '#34d399',
                  }}
                >
                  {(decision.p_fraud * 100).toFixed(1)}%
                </div>
              </div>
              <RiskArcGauge value={decision.p_fraud} band={pFraudBand} />
            </div>
            <div className="progress-track">
              <div
                className="progress-fill"
                style={{
                  width: `${Math.min(100, Math.max(2, decision.p_fraud * 100))}%`,
                  backgroundColor:
                    pFraudBand === 'high'
                      ? '#ef4444'
                      : pFraudBand === 'medium'
                        ? '#f59e0b'
                        : '#10b981',
                }}
              />
            </div>
            <p className="score-explanation">
              Calibrated probability ({decision.p_fraud.toFixed(3)}) fusing R1 liveness, R2 forensics/cross-checks &amp; R3 graph velocity.
            </p>
          </div>

          <div className="score-card">
            <div className="score-value-row">
              <div>
                <div className="micro-label">Epistemic Uncertainty</div>
                <div className="score-number" data-testid="uncertainty-value">
                  {(decision.uncertainty * 100).toFixed(1)}%
                </div>
              </div>
              <span
                className={`badge ${decision.uncertainty >= 0.25 ? 'badge-medium' : 'badge-cyan'}`}
              >
                {decision.uncertainty >= 0.25 ? 'Escalation Band' : 'Nominal'}
              </span>
            </div>
            <div className="progress-track" style={{ marginTop: 12 }}>
              <div
                className="progress-fill"
                style={{
                  width: `${Math.min(100, Math.max(2, decision.uncertainty * 100))}%`,
                  backgroundColor: decision.uncertainty >= 0.25 ? '#f59e0b' : '#06b6d4',
                }}
              />
            </div>
            <p className="score-explanation">
              Bootstrap dispersion ({decision.uncertainty.toFixed(3)}). Borderline uncertainty routes to re-capture or live agent instead of hard rejection.
            </p>
          </div>
        </div>

        {/* Guardrails & Rationale */}
        <div style={{ marginBottom: 12 }}>
          <div className="section-heading" style={{ marginTop: 0 }}>
            <AlertCircle size={13} color="#38bdf8" />
            Guardrails Triggered &amp; Decision Rationale
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 7 }}>
            {decision.guardrail_triggered.length > 0 ? (
              decision.guardrail_triggered.map((rule) => (
                <span key={rule} className="badge badge-high">
                  {rule}
                </span>
              ))
            ) : (
              <span className="badge badge-low">No Hard Guardrails Triggered</span>
            )}
            {cluster_id && (
              <>
                <span className="badge badge-high">
                  <Link2 size={11} /> Cluster: {cluster_id} ({linked_case_ids.length} linked)
                </span>
                {onInspectCluster && (
                  <button
                    type="button"
                    className="btn btn-secondary btn-sm"
                    onClick={() => onInspectCluster(cluster_id)}
                  >
                    <GitBranch size={11} />
                    Inspect Ring Graph
                  </button>
                )}
              </>
            )}
          </div>
          <p style={{ margin: 0, fontSize: 12, color: 'var(--text-secondary)' }}>
            {decision.rationale}
          </p>
          {decision.llm_narrative && (
            <p
              style={{
                margin: '7px 0 0',
                padding: '7px 10px',
                background: 'var(--bg-elevated)',
                borderLeft: '2px solid var(--accent-cyan)',
                fontSize: 11.5,
                color: 'var(--text-primary)',
              }}
            >
              <Sparkles
                size={12}
                color="#38bdf8"
                style={{ verticalAlign: 'text-bottom', marginRight: 5 }}
              />
              {decision.llm_narrative}
            </p>
          )}
        </div>

        {/* Exact Coalition Shapley Attributions */}
        <div className="section-heading">Exact Coalition Shapley Contributions</div>
        <ShapleyChart attributions={decision.attributions} />

        {/* Cross-Check Discrepancies */}
        <div className="section-heading">
          <FileWarning size={13} color="#f59e0b" />
          Cross-Check Discrepancies ({discrepancies.length})
        </div>
        {discrepancies.length > 0 ? (
          <ul
            style={{
              margin: '0 0 10px',
              paddingLeft: 18,
              color: '#fca5a5',
              fontSize: 12,
            }}
          >
            {discrepancies.map((d, i) => (
              <li key={i}>{d}</li>
            ))}
          </ul>
        ) : (
          <p style={{ margin: '0 0 10px', fontSize: 12, color: '#34d399' }}>
            No form-to-document or cross-check discrepancies detected.
          </p>
        )}

        {/* Visual Evidence & ELA Heatmap */}
        {(elaImg || selfieImg || idImg) && (
          <>
            <div className="section-heading">Forensic Visual Evidence &amp; ELA Heatmap</div>
            <div className="evidence-images-grid">
              <div className="evidence-img-card">
                <div className="micro-label" style={{ marginBottom: 4 }}>
                  Selfie / Frame
                </div>
                {selfieImg ? (
                  <img src={selfieImg} alt="Uploaded Selfie" />
                ) : (
                  <div className="evidence-img-empty">Scenario / Server-side sample frame</div>
                )}
              </div>
              <div className="evidence-img-card">
                <div className="micro-label" style={{ marginBottom: 4 }}>
                  ID Document
                </div>
                {idImg ? (
                  <img src={idImg} alt="Uploaded ID Document" />
                ) : (
                  <div className="evidence-img-empty">Scenario / Server-side sample ID</div>
                )}
              </div>
              <div className="evidence-img-card">
                <div className="micro-label" style={{ marginBottom: 4 }}>
                  ELA Tamper Heatmap
                </div>
                {elaImg ? (
                  <img src={elaImg} alt="Error Level Analysis Heatmap" />
                ) : (
                  <div className="evidence-img-empty">No ELA artifact returned</div>
                )}
              </div>
            </div>
          </>
        )}

        {/* Detector Signals */}
        <div className="section-heading">
          Detector Telemetry Matrix ({signal_results.length})
        </div>
        <div className="signal-list">
          {signal_results.map((sig, idx) => {
            const band = getRiskBand(sig.score);
            return (
              <div key={`${sig.detector_name}-${idx}`} className="signal-item">
                <div className="signal-header">
                  <div>
                    <strong style={{ fontSize: 12, color: 'var(--text-bright)' }}>
                      {sig.detector_name}
                    </strong>{' '}
                    <span className="tag-chip">{sig.category}</span>{' '}
                    <span className="tag-chip">{sig.detector_mode}</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <span className="mono" style={{ fontSize: 11, color: 'var(--text-muted)' }}>
                      {sig.latency_ms.toFixed(1)} ms
                    </span>
                    <span className={`badge badge-${band}`}>
                      {(sig.score * 100).toFixed(0)}%
                    </span>
                  </div>
                </div>
                <p className="score-explanation">{getDetectorExplanation(sig)}</p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
