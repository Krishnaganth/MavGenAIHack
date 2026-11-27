import {
  AlertCircle,
  Clock,
  Download,
  FileWarning,
  Link2,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { useState } from 'react';
import { downloadReportJson } from '../api/client';
import type { SessionSubmitResponse, SignalResult } from '../types';
import { normalizeBase64Image } from '../utils/pii';
import { formatActionLabel, getActionBand, getRiskBand } from './RiskBadges';
import { ShapleyChart } from './ShapleyChart';

interface ScreeningResultCardProps {
  result: SessionSubmitResponse | null;
  loading: boolean;
  uploadedSelfieB64?: string | null;
  uploadedIdB64?: string | null;
}

function getDetectorExplanation(sig: SignalResult): string {
  const scorePct = `${(sig.score * 100).toFixed(1)}%`;
  const confPct = `${(sig.confidence * 100).toFixed(0)}%`;
  if (sig.reasons && sig.reasons.length > 0) {
    return `Anomaly/risk sub-score ${scorePct} (confidence ${confPct}): ${sig.reasons.join('; ')}.`;
  }
  return `Anomaly/risk sub-score ${scorePct} (confidence ${confPct}) computed in ${sig.detector_mode} mode.`;
}

export function ScreeningResultCard({
  result,
  loading,
  uploadedSelfieB64,
  uploadedIdB64,
}: ScreeningResultCardProps) {
  const [downloadError, setDownloadError] = useState<string | null>(null);
  const [downloading, setDownloading] = useState(false);

  if (loading) {
    return (
      <div className="card" data-testid="screening-result-loading">
        <div className="card-header">
          <h2 className="card-title">Live Screening Result</h2>
        </div>
        <div className="empty-state">
          <Clock size={28} className="spinner" />
          <strong>Running R1-R4 Identity &amp; Deepfake Pipeline...</strong>
          <span>Evaluating liveness, document forensics, graph velocity, and exact Shapley attributions.</span>
        </div>
      </div>
    );
  }

  if (!result) {
    return (
      <div className="card" data-testid="screening-result-empty">
        <div className="card-header">
          <h2 className="card-title">Live Screening Result</h2>
        </div>
        <div className="empty-state">
          <ShieldCheck size={32} />
          <strong>No session screened yet</strong>
          <span>
            Run one of the 3 Guided Demo scenarios above or submit the onboarding form to inspect live risk scores, Shapley explanations, and ELA forensics.
          </span>
        </div>
      </div>
    );
  }

  const { decision, signal_results, discrepancies, linked_case_ids, cluster_id, case_id } = result;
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
    setDownloading(true);
    try {
      await downloadReportJson(case_id);
    } catch (err) {
      setDownloadError(err instanceof Error ? err.message : 'Failed to download audit JSON');
    } finally {
      setDownloading(false);
    }
  };

  return (
    <div className="card" data-testid="screening-result-card">
      <div className="card-header">
        <div>
          <h2 className="card-title">
            Live Screening Result
            <span className="pill pill-version">{case_id}</span>
          </h2>
          <p className="card-subtitle">
            {result.synthetic_disclaimer} • Model {decision.model_version} • Policy {decision.policy_version}
          </p>
        </div>

        <button
          type="button"
          className="btn btn-secondary btn-sm"
          data-testid="download-report-json-btn"
          onClick={handleDownloadJson}
          disabled={downloading}
        >
          <Download size={14} />
          {downloading ? 'Exporting...' : 'Download Audit Report (JSON)'}
        </button>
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
            <div style={{ fontSize: 11, fontWeight: 700, textTransform: 'uppercase', opacity: 0.8 }}>
              Recommended Action
            </div>
            <div style={{ fontSize: 20, fontWeight: 800 }} data-testid="decision-action-label">
              {formatActionLabel(decision.action)}
            </div>
            <div style={{ fontSize: 12.5, marginTop: 3 }}>
              <strong>Next Best Step:</strong> {decision.next_best_step}
            </div>
          </div>

          <div style={{ textAlign: 'right' }}>
            <div className={`badge badge-${actionBand}`}>{decision.action}</div>
            <div style={{ fontSize: 12, marginTop: 6 }} className="mono">
              Latency: <strong>{decision.latency_ms.toFixed(1)} ms</strong>
            </div>
            <div style={{ fontSize: 11, marginTop: 2 }}>
              Case Status: <strong>{result.case_status}</strong>
            </div>
          </div>
        </div>

        {/* p(fraud) and uncertainty meters with explanations */}
        <div className="score-cards-grid">
          <div className="score-card">
            <div className="score-value-row">
              <span style={{ fontWeight: 700, fontSize: 13 }}>p(fraud) — Calibrated Risk</span>
              <span className="score-number" data-testid="p-fraud-value">
                {(decision.p_fraud * 100).toFixed(1)}%
              </span>
            </div>
            <div className="progress-track">
              <div
                className="progress-fill"
                style={{
                  width: `${Math.min(100, Math.max(2, decision.p_fraud * 100))}%`,
                  backgroundColor:
                    pFraudBand === 'high'
                      ? '#dc2626'
                      : pFraudBand === 'medium'
                        ? '#d97706'
                        : '#16a34a',
                }}
              />
            </div>
            <p className="score-explanation">
              Calibrated probability of identity fraud ({decision.p_fraud.toFixed(3)}) combining R1 liveness, R2 document/cross-checks, and R3 graph velocity.
            </p>
          </div>

          <div className="score-card">
            <div className="score-value-row">
              <span style={{ fontWeight: 700, fontSize: 13 }}>Uncertainty (Epistemic)</span>
              <span className="score-number" data-testid="uncertainty-value">
                {(decision.uncertainty * 100).toFixed(1)}%
              </span>
            </div>
            <div className="progress-track">
              <div
                className="progress-fill"
                style={{
                  width: `${Math.min(100, Math.max(2, decision.uncertainty * 100))}%`,
                  backgroundColor: decision.uncertainty >= 0.25 ? '#d97706' : '#2563eb',
                }}
              />
            </div>
            <p className="score-explanation">
              Bootstrap ensemble dispersion ({decision.uncertainty.toFixed(3)}). High uncertainty routes borderline cases to re-capture or human review instead of hard rejection.
            </p>
          </div>
        </div>

        {/* Guardrails & Rationale */}
        <div style={{ marginBottom: 14 }}>
          <div className="section-heading" style={{ marginTop: 0 }}>
            <AlertCircle size={15} />
            Guardrails Triggered &amp; Decision Rationale
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 8 }}>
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
              <span className="badge badge-high">
                <Link2 size={12} /> Cluster: {cluster_id} ({linked_case_ids.length} linked)
              </span>
            )}
          </div>
          <p style={{ margin: 0, fontSize: 12.5, color: 'var(--text-secondary)' }}>
            {decision.rationale}
          </p>
          {decision.llm_narrative && (
            <p
              style={{
                margin: '6px 0 0',
                padding: '8px 10px',
                background: '#f8fafc',
                borderLeft: '3px solid #3b82f6',
                fontSize: 12,
                color: 'var(--text-primary)',
              }}
            >
              <Sparkles size={13} style={{ verticalAlign: 'text-bottom', marginRight: 5 }} />
              {decision.llm_narrative}
            </p>
          )}
        </div>

        {/* Exact Coalition Shapley Attributions */}
        <div className="section-heading">
          Exact Coalition Shapley Signal Contributions
        </div>
        <ShapleyChart attributions={decision.attributions} />

        {/* Cross-Check Discrepancies */}
        <div className="section-heading">
          <FileWarning size={15} />
          Cross-Check Discrepancies ({discrepancies.length})
        </div>
        {discrepancies.length > 0 ? (
          <ul style={{ margin: '0 0 12px', paddingLeft: 18, color: '#b91c1c', fontSize: 12.5 }}>
            {discrepancies.map((d, i) => (
              <li key={i}>{d}</li>
            ))}
          </ul>
        ) : (
          <p style={{ margin: '0 0 12px', fontSize: 12.5, color: '#15803d' }}>
            No form-to-document or cross-check discrepancies detected.
          </p>
        )}

        {/* Visual Evidence & ELA Heatmap */}
        {(elaImg || selfieImg || idImg) && (
          <>
            <div className="section-heading">Forensic Visual Evidence &amp; ELA Heatmap</div>
            <div className="evidence-images-grid">
              <div className="evidence-img-card">
                <div style={{ fontSize: 11, fontWeight: 700, marginBottom: 4 }}>Selfie / Frame</div>
                {selfieImg ? (
                  <img src={selfieImg} alt="Uploaded Selfie" />
                ) : (
                  <div className="evidence-img-empty">Scenario / Server-side sample frame</div>
                )}
              </div>
              <div className="evidence-img-card">
                <div style={{ fontSize: 11, fontWeight: 700, marginBottom: 4 }}>ID Document</div>
                {idImg ? (
                  <img src={idImg} alt="Uploaded ID Document" />
                ) : (
                  <div className="evidence-img-empty">Scenario / Server-side sample ID</div>
                )}
              </div>
              <div className="evidence-img-card">
                <div style={{ fontSize: 11, fontWeight: 700, marginBottom: 4 }}>ELA Tamper Heatmap</div>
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
        <div className="section-heading">Detector Sub-Scores ({signal_results.length})</div>
        <div className="signal-list">
          {signal_results.map((sig, idx) => {
            const band = getRiskBand(sig.score);
            return (
              <div key={`${sig.detector_name}-${idx}`} className="signal-item">
                <div className="signal-header">
                  <div>
                    <strong style={{ fontSize: 13 }}>{sig.detector_name}</strong>{' '}
                    <span className="tag-chip">{sig.category}</span>{' '}
                    <span className="tag-chip">{sig.detector_mode}</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <span className="mono" style={{ fontSize: 11.5, color: 'var(--text-muted)' }}>
                      {sig.latency_ms.toFixed(1)} ms
                    </span>
                    <span className={`badge badge-${band}`}>
                      Score {(sig.score * 100).toFixed(0)}%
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
