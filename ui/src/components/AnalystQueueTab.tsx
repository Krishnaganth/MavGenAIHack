import {
  AlertTriangle,
  CheckCircle,
  Download,
  Eye,
  EyeOff,
  FileText,
  FileWarning,
  GitBranch,
  Link2,
  Loader2,
  RefreshCw,
  Search,
  ShieldAlert,
  XCircle,
} from 'lucide-react';
import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  downloadReportJson,
  downloadReportPdf,
  getCaseDetail,
  listCases,
  submitCaseFeedback,
  submitChecker,
} from '../api/client';
import type { CaseRecord, SignalResult, UserRole } from '../types';
import { normalizeBase64Image, resolveCasePii } from '../utils/pii';
import {
  formatActionLabel,
  formatProductLabel,
  formatSlaRemaining,
  getActionBand,
  getRiskBand,
  getStatusBand,
  priorityRank,
} from './RiskBadges';
import { ShapleyChart } from './ShapleyChart';

interface AnalystQueueTabProps {
  activeRole: UserRole;
  refreshSignal: number;
  initialCaseId?: string | null;
  onQueueMutated: () => void;
  onInspectCluster?: (clusterId: string) => void;
}

export function AnalystQueueTab({
  activeRole,
  refreshSignal,
  initialCaseId,
  onQueueMutated,
  onInspectCluster,
}: AnalystQueueTabProps) {
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [productFilter, setProductFilter] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [revealPii, setRevealPii] = useState<boolean>(false);

  const [cases, setCases] = useState<CaseRecord[]>([]);
  const [loadingList, setLoadingList] = useState<boolean>(true);
  const [listError, setListError] = useState<string | null>(null);

  const [selectedCaseId, setSelectedCaseId] = useState<string | null>(initialCaseId ?? null);
  const [selectedCase, setSelectedCase] = useState<CaseRecord | null>(null);
  const [loadingDetail, setLoadingDetail] = useState<boolean>(false);

  // Analyst feedback controls
  const [analystId, setAnalystId] = useState('analyst_01');
  const [groundTruth, setGroundTruth] = useState<'none' | '0' | '1'>('none');
  const [overrideAgent, setOverrideAgent] = useState<boolean>(false);
  const [reasonNotes, setReasonNotes] = useState<string>('');
  const [checkerId, setCheckerId] = useState('checker_01');
  const [checkerNotes, setCheckerNotes] = useState<string>('');
  const [submittingAction, setSubmittingAction] = useState<string | null>(null);
  const [feedbackBanner, setFeedbackBanner] = useState<{
    kind: 'success' | 'error';
    text: string;
  } | null>(null);

  const isAnalystRole = activeRole === 'kyc_analyst';
  const effectiveRevealPii = isAnalystRole && revealPii;

  // Automatically reset PII reveal when leaving KYC Analyst role
  useEffect(() => {
    if (!isAnalystRole && revealPii) {
      setRevealPii(false);
    }
  }, [isAnalystRole, revealPii]);

  const fetchQueue = useCallback(async () => {
    setLoadingList(true);
    setListError(null);
    try {
      const res = await listCases({
        status: statusFilter,
        product_type: productFilter,
        reveal_pii: effectiveRevealPii,
        userRole: activeRole,
        limit: 100,
      });
      setCases(res.cases);
    } catch (err) {
      setListError(err instanceof Error ? err.message : 'Failed to load analyst queue');
    } finally {
      setLoadingList(false);
    }
  }, [statusFilter, productFilter, effectiveRevealPii, activeRole]);

  useEffect(() => {
    fetchQueue();
  }, [fetchQueue, refreshSignal]);

  const loadCaseDetail = useCallback(
    async (
      caseId: string,
      options?: { preserveBanner?: boolean; silent?: boolean }
    ) => {
      setSelectedCaseId(caseId);
      if (!options?.silent) {
        setLoadingDetail(true);
      }
      if (!options?.preserveBanner) {
        setFeedbackBanner(null);
      }
      try {
        const detail = await getCaseDetail(caseId, effectiveRevealPii, activeRole);
        setSelectedCase(detail);
      } catch (err) {
        setFeedbackBanner({
          kind: 'error',
          text: err instanceof Error ? err.message : 'Failed to load case detail',
        });
      } finally {
        if (!options?.silent) {
          setLoadingDetail(false);
        }
      }
    },
    [effectiveRevealPii, activeRole]
  );

  useEffect(() => {
    if (initialCaseId) {
      loadCaseDetail(initialCaseId);
    }
  }, [initialCaseId, loadCaseDetail]);

  useEffect(() => {
    if (selectedCaseId) {
      loadCaseDetail(selectedCaseId);
    }
  }, [effectiveRevealPii, selectedCaseId, loadCaseDetail]);

  const sortedCases = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const filtered = q
      ? cases.filter((c) => {
          const pii = resolveCasePii(c, effectiveRevealPii);
          const maskedName = String(
            (c.applicant_masked as { name?: string } | undefined)?.name ?? ''
          ).toLowerCase();
          const fields = [
            c.case_id,
            c.cluster_id ?? '',
            c.decision.action,
            formatActionLabel(c.decision.action),
            pii.name,
            maskedName,
          ];
          return fields.some((f) => f.toLowerCase().includes(q));
        })
      : cases;

    return [...filtered].sort((a, b) => {
      const pDiff = priorityRank(a.priority) - priorityRank(b.priority);
      if (pDiff !== 0) return pDiff;
      const slaA = new Date(a.sla_deadline).getTime();
      const slaB = new Date(b.sla_deadline).getTime();
      return (Number.isNaN(slaA) ? 0 : slaA) - (Number.isNaN(slaB) ? 0 : slaB);
    });
  }, [cases, searchQuery, effectiveRevealPii]);

  const handleDecision = async (
    action: 'approve' | 'reject' | 'escalate' | 're_capture'
  ) => {
    if (!selectedCase) return;
    const trimmedReason = reasonNotes.trim();
    if (!trimmedReason) {
      setFeedbackBanner({
        kind: 'error',
        text: 'Please provide analyst reason notes before recording a decision.',
      });
      return;
    }

    setSubmittingAction(action);
    setFeedbackBanner(null);
    try {
      const res = await submitCaseFeedback(
        selectedCase.case_id,
        {
          analyst_id: analystId.trim() || 'analyst_01',
          action,
          ground_truth_label:
            groundTruth === 'none' ? null : (Number(groundTruth) as 0 | 1),
          reason: trimmedReason,
          override_agent: overrideAgent || action === 'escalate',
        },
        activeRole
      );

      const propagatedMsg =
        res.propagated_case_ids.length > 0
          ? ` Neighbor risk propagated to ${res.propagated_case_ids.length} linked case(s).`
          : '';
      const checkerMsg = res.requires_checker
        ? ' Pending second-approver confirmation (Maker-Checker).'
        : '';

      await loadCaseDetail(selectedCase.case_id, {
        preserveBanner: true,
        silent: true,
      });
      setFeedbackBanner({
        kind: 'success',
        text: `${res.message}${checkerMsg}${propagatedMsg}`,
      });
      setReasonNotes('');
      await fetchQueue();
      onQueueMutated();
    } catch (err) {
      setFeedbackBanner({
        kind: 'error',
        text: err instanceof Error ? err.message : 'Failed to submit analyst feedback',
      });
    } finally {
      setSubmittingAction(null);
    }
  };

  const handleCheckerDecision = async (decision: 'confirm' | 'return' | 'reject') => {
    if (!selectedCase) return;
    const trimmedCheckerId = checkerId.trim();
    if (!trimmedCheckerId) {
      setFeedbackBanner({
        kind: 'error',
        text: 'Please provide a Checker ID before submitting confirmation.',
      });
      return;
    }
    if (selectedCase.maker_by && trimmedCheckerId === selectedCase.maker_by) {
      setFeedbackBanner({
        kind: 'error',
        text: `Maker-checker violation: Checker ID must differ from Maker (${selectedCase.maker_by}).`,
      });
      return;
    }
    const trimmedNotes = checkerNotes.trim();
    if (!trimmedNotes) {
      setFeedbackBanner({
        kind: 'error',
        text: 'Please provide checker review notes before confirming, returning, or overturning.',
      });
      return;
    }

    const actionKey = `checker_${decision}`;
    setSubmittingAction(actionKey);
    setFeedbackBanner(null);
    try {
      const res = await submitChecker(
        selectedCase.case_id,
        {
          actor_id: trimmedCheckerId,
          role: 'checker',
          decision,
          notes: trimmedNotes,
        },
        activeRole
      );

      await loadCaseDetail(selectedCase.case_id, {
        preserveBanner: true,
        silent: true,
      });
      setFeedbackBanner({
        kind: 'success',
        text: res.message,
      });
      setCheckerNotes('');
      await fetchQueue();
      onQueueMutated();
    } catch (err) {
      setFeedbackBanner({
        kind: 'error',
        text: err instanceof Error ? err.message : 'Failed to submit checker decision',
      });
    } finally {
      setSubmittingAction(null);
    }
  };

  const renderEvidencePanel = () => {
    if (loadingDetail) {
      return (
        <div className="card">
          <div className="empty-state">
            <Loader2 size={24} className="spinner" color="#38bdf8" />
            <span>Loading case dossier and forensic artifacts...</span>
          </div>
        </div>
      );
    }

    if (!selectedCase) {
      return (
        <div className="card" data-testid="evidence-empty">
          <div className="card-header">
            <h2 className="card-title">Deep Forensic Evidence Dossier</h2>
          </div>
          <div className="empty-state">
            <ShieldAlert size={28} color="#38bdf8" />
            <strong style={{ color: 'var(--text-bright)' }}>Select a case from the queue</strong>
            <span>
              Click any row in the priority-sorted KYC Analyst Queue to inspect Selfie vs ID vs ELA Heatmap, discrepancies, Shapley attributions, linked cluster applications, and record maker-checker decisions.
            </span>
          </div>
        </div>
      );
    }

    const pii = resolveCasePii(selectedCase, effectiveRevealPii);
    const artifacts = selectedCase.artifacts ?? {};
    const signalList: SignalResult[] = Array.isArray(artifacts.signal_results)
      ? (artifacts.signal_results as SignalResult[])
      : [];

    const rawSelfie =
      (artifacts.selfie_preview_b64 as string | undefined) ??
      (artifacts.selfie_b64 as string | undefined) ??
      (artifacts.video_frame_b64 as string | undefined);
    const rawIdImg =
      (artifacts.id_preview_b64 as string | undefined) ??
      (artifacts.id_image_b64 as string | undefined);
    const rawEla =
      (artifacts.ela_heatmap_b64 as string | undefined) ??
      signalList.map((s) => s.artifacts?.ela_heatmap_b64).find(Boolean);

    const selfieImg = normalizeBase64Image(rawSelfie);
    const idImg = normalizeBase64Image(rawIdImg);
    const elaImg = normalizeBase64Image(rawEla);
    const sla = formatSlaRemaining(selectedCase.sla_deadline);

    const trimmedCheckerId = checkerId.trim();
    const isSameAsMaker = Boolean(
      selectedCase.maker_by &&
        trimmedCheckerId &&
        trimmedCheckerId === selectedCase.maker_by
    );

    const showMakerCheckerTrack =
      selectedCase.status === 'pending_checker' || selectedCase.status === 'rejected';
    const checkerCompleted = selectedCase.status === 'rejected';

    return (
      <div className="card evidence-panel" data-testid="evidence-panel">
        <div className="card-header">
          <div>
            <h2 className="card-title">
              Dossier: <span className="mono">{selectedCase.case_id}</span>
              <span className={`badge badge-${getStatusBand(selectedCase.status)}`}>
                {selectedCase.status}
              </span>
            </h2>
            <p className="card-subtitle">
              {formatProductLabel(selectedCase.product_type)} • SLA: {sla.label} •{' '}
              {pii.isRevealed ? 'PII Revealed (Analyst View)' : 'PII Masked by Default'}
            </p>
          </div>

          <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              data-testid="analyst-export-json-btn"
              onClick={() => downloadReportJson(selectedCase.case_id, activeRole)}
            >
              <Download size={12} />
              JSON
            </button>
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              data-testid="analyst-export-pdf-btn"
              onClick={() => downloadReportPdf(selectedCase.case_id, activeRole)}
            >
              <FileText size={12} />
              PDF
            </button>
          </div>
        </div>

        {showMakerCheckerTrack && (
          <div
            className="maker-checker-stage-track"
            data-testid="maker-checker-stage-track"
            aria-label="Maker-Checker Dual Control Stage Track"
          >
            <div className="mc-step mc-done">
              <span className="mc-step-num mono">1</span>
              <span className="mc-step-label">1. Triage</span>
            </div>
            <div className="mc-connector mc-connector-done" />
            <div className="mc-step mc-done">
              <span className="mc-step-num mono">2</span>
              <span className="mc-step-label">
                2. Maker Decision{selectedCase.maker_by ? ` (${selectedCase.maker_by})` : ''}
              </span>
            </div>
            <div
              className={`mc-connector ${checkerCompleted ? 'mc-connector-done' : ''}`}
            />
            <div className={`mc-step ${checkerCompleted ? 'mc-done' : 'mc-active'}`}>
              <span className="mc-step-num mono">3</span>
              <span className="mc-step-label">
                3. Checker Sign-Off{checkerCompleted ? ' (Confirmed)' : ' (Pending)'}
              </span>
            </div>
          </div>
        )}

        <div className="card-body">
          {feedbackBanner && (
            <div
              className={`banner-alert ${
                feedbackBanner.kind === 'success' ? 'banner-success' : 'banner-error'
              }`}
              role="status"
              data-testid="feedback-banner"
            >
              <span>{feedbackBanner.text}</span>
            </div>
          )}

          {/* Applicant PII Summary */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
              gap: 8,
              padding: 10,
              borderRadius: 5,
              background: 'var(--bg-elevated)',
              border: '1px solid var(--border-hairline)',
              marginBottom: 12,
              fontSize: 12,
            }}
            data-testid="evidence-pii-summary"
          >
            <div>
              <div className="micro-label">Applicant Name</div>
              <strong className="mono" style={{ color: 'var(--text-bright)' }}>
                {pii.name}
              </strong>
            </div>
            <div>
              <div className="micro-label">{pii.idType} Number</div>
              <strong className="mono" style={{ color: 'var(--text-bright)' }}>
                {pii.idNumber}
              </strong>
            </div>
            <div>
              <div className="micro-label">DOB</div>
              <strong className="mono" style={{ color: 'var(--text-bright)' }}>
                {pii.dob}
              </strong>
            </div>
            <div>
              <div className="micro-label">Phone</div>
              <strong className="mono">{pii.phone}</strong>
            </div>
            <div>
              <div className="micro-label">IP Address</div>
              <strong className="mono">{pii.ipAddress}</strong>
            </div>
            <div>
              <div className="micro-label">Device ID</div>
              <strong className="mono">{pii.deviceId}</strong>
            </div>
          </div>

          {/* Side-by-Side Images */}
          <div className="section-heading" style={{ marginTop: 0 }}>
            Side-by-Side Visual Evidence (Selfie vs ID Card vs ELA Heatmap)
          </div>
          <div className="evidence-images-grid">
            <div className="evidence-img-card">
              <div className="micro-label" style={{ marginBottom: 4 }}>
                Selfie / Frame
              </div>
              {selfieImg ? (
                <img src={selfieImg} alt="Applicant Selfie" />
              ) : (
                <div className="evidence-img-empty">No selfie image stored for this record</div>
              )}
            </div>
            <div className="evidence-img-card">
              <div className="micro-label" style={{ marginBottom: 4 }}>
                ID Card
              </div>
              {idImg ? (
                <img src={idImg} alt="Applicant ID Card" />
              ) : (
                <div className="evidence-img-empty">No ID image stored for this record</div>
              )}
            </div>
            <div className="evidence-img-card">
              <div className="micro-label" style={{ marginBottom: 4 }}>
                ELA Tamper Heatmap
              </div>
              {elaImg ? (
                <img src={elaImg} alt="ELA Heatmap" />
              ) : (
                <div className="evidence-img-empty">No ELA heatmap artifact stored</div>
              )}
            </div>
          </div>

          {/* Decision Risk Metrics */}
          <div className="score-cards-grid">
            <div className="score-card">
              <div className="score-value-row">
                <span className="micro-label">p(fraud)</span>
                <span className="score-number" style={{ fontSize: 18 }}>
                  {(selectedCase.decision.p_fraud * 100).toFixed(1)}%
                </span>
              </div>
              <p className="score-explanation">
                Calibrated probability ({selectedCase.decision.p_fraud.toFixed(3)}). Action:{' '}
                <strong>{formatActionLabel(selectedCase.decision.action)}</strong>.
              </p>
            </div>
            <div className="score-card">
              <div className="score-value-row">
                <span className="micro-label">Uncertainty</span>
                <span className="score-number" style={{ fontSize: 18 }}>
                  {(selectedCase.decision.uncertainty * 100).toFixed(1)}%
                </span>
              </div>
              <p className="score-explanation">
                Epistemic dispersion ({selectedCase.decision.uncertainty.toFixed(3)}).{' '}
                {selectedCase.decision.guardrail_triggered.length > 0
                  ? `Guardrails: ${selectedCase.decision.guardrail_triggered.join(', ')}.`
                  : 'No hard guardrails triggered.'}
              </p>
            </div>
          </div>

          {/* Cross-Check Discrepancies */}
          <div className="section-heading">
            <FileWarning size={13} color="#f59e0b" />
            Cross-Check Discrepancies ({selectedCase.discrepancies.length})
          </div>
          {selectedCase.discrepancies.length > 0 ? (
            <ul style={{ margin: '0 0 10px', paddingLeft: 18, color: '#fca5a5', fontSize: 12 }}>
              {selectedCase.discrepancies.map((d, i) => (
                <li key={i}>{d}</li>
              ))}
            </ul>
          ) : (
            <p style={{ margin: '0 0 10px', fontSize: 12, color: '#34d399' }}>
              No OCR or form cross-check discrepancies recorded.
            </p>
          )}

          {/* Detector Sub-scores */}
          {signalList.length > 0 && (
            <>
              <div className="section-heading">Detector Scores &amp; Explanations</div>
              <div className="signal-list" style={{ marginBottom: 10 }}>
                {signalList.map((sig, idx) => (
                  <div key={`${sig.detector_name}-${idx}`} className="signal-item">
                    <div className="signal-header">
                      <strong style={{ fontSize: 12, color: 'var(--text-bright)' }}>
                        {sig.detector_name}
                      </strong>
                      <span className={`badge badge-${getRiskBand(sig.score)}`}>
                        Score {(sig.score * 100).toFixed(0)}%
                      </span>
                    </div>
                    <p className="score-explanation">
                      Confidence {(sig.confidence * 100).toFixed(0)}% ({sig.detector_mode}):{' '}
                      {sig.reasons.length > 0 ? sig.reasons.join('; ') : 'Within normal threshold.'}
                    </p>
                  </div>
                ))}
              </div>
            </>
          )}

          {/* Shapley Attributions */}
          <div className="section-heading">Shapley Signal Attributions</div>
          <ShapleyChart attributions={selectedCase.decision.attributions} />

          {/* Linked Applications & Cluster IDs */}
          <div className="section-heading">
            <Link2 size={13} color="#38bdf8" />
            Linked Applications &amp; Cluster Membership
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 12 }}>
            {selectedCase.cluster_id ? (
              <>
                <span className="badge badge-high">Cluster: {selectedCase.cluster_id}</span>
                {onInspectCluster && (
                  <button
                    type="button"
                    className="btn btn-secondary btn-sm"
                    onClick={() => onInspectCluster(selectedCase.cluster_id!)}
                  >
                    <GitBranch size={11} />
                    Open in Graph
                  </button>
                )}
              </>
            ) : (
              <span className="badge badge-neutral">No Fraud Cluster Linked</span>
            )}
            {selectedCase.linked_case_ids.map((linkedId) => (
              <button
                key={linkedId}
                type="button"
                className="btn btn-secondary btn-sm mono"
                onClick={() => loadCaseDetail(linkedId)}
              >
                {linkedId}
              </button>
            ))}
          </div>

          {/* Analyst Decision Controls & Maker-Checker */}
          <div
            style={{
              borderTop: '1px solid var(--border-hairline)',
              paddingTop: 12,
              marginTop: 6,
            }}
            data-testid="analyst-decision-controls"
          >
            <div className="section-heading" style={{ marginTop: 0 }}>
              Analyst Decision &amp; Maker-Checker Dual Control
            </div>

            {selectedCase.status === 'pending_checker' && (
              <div
                style={{
                  marginBottom: 12,
                  padding: 11,
                  borderRadius: 5,
                  background: 'var(--amber-bg)',
                  border: '1px solid var(--amber-border)',
                }}
                data-testid="maker-checker-panel"
              >
                <div
                  style={{
                    fontSize: 12,
                    fontWeight: 700,
                    color: '#fcd34d',
                    marginBottom: 8,
                  }}
                >
                  <AlertTriangle
                    size={13}
                    style={{ verticalAlign: 'text-bottom', marginRight: 5 }}
                  />
                  Maker-Checker Confirmation Required — Maker:{' '}
                  <span className="mono">{selectedCase.maker_by ?? 'analyst'}</span> (
                  {selectedCase.maker_action ?? 'reject'})
                </div>

                <div className="form-grid" style={{ marginBottom: 8 }}>
                  <div className="form-field">
                    <label htmlFor="checker-id-input" className="field-label">
                      Checker ID (Must Differ from Maker)
                    </label>
                    <input
                      id="checker-id-input"
                      data-testid="checker-id-input"
                      className="input mono"
                      type="text"
                      autoComplete="off"
                      value={checkerId}
                      onChange={(e) => setCheckerId(e.target.value)}
                    />
                  </div>

                  <div className="form-field full-span">
                    <label htmlFor="checker-notes-input" className="field-label">
                      Checker Review Notes
                    </label>
                    <textarea
                      id="checker-notes-input"
                      data-testid="checker-notes-input"
                      className="textarea"
                      autoComplete="off"
                      placeholder="Second-approver confirmation, return-to-review, or overturn rationale..."
                      value={checkerNotes}
                      onChange={(e) => setCheckerNotes(e.target.value)}
                    />
                  </div>
                </div>

                {isSameAsMaker && (
                  <div
                    className="banner-alert banner-error"
                    style={{ marginBottom: 8 }}
                    data-testid="checker-same-maker-warning"
                  >
                    <span>
                      Segregation of duties: Checker ID must differ from Maker (
                      <strong className="mono">{selectedCase.maker_by}</strong>).
                    </span>
                  </div>
                )}

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 7 }}>
                  <button
                    type="button"
                    className="btn btn-reject btn-sm"
                    data-testid="checker-confirm-btn"
                    disabled={
                      submittingAction !== null ||
                      isSameAsMaker ||
                      !trimmedCheckerId
                    }
                    onClick={() => handleCheckerDecision('confirm')}
                  >
                    <CheckCircle size={13} />
                    {submittingAction === 'checker_confirm'
                      ? 'Confirming...'
                      : 'Confirm Reject'}
                  </button>

                  <button
                    type="button"
                    className="btn btn-warn btn-sm"
                    data-testid="checker-return-btn"
                    disabled={
                      submittingAction !== null ||
                      isSameAsMaker ||
                      !trimmedCheckerId
                    }
                    onClick={() => handleCheckerDecision('return')}
                  >
                    <RefreshCw size={13} />
                    {submittingAction === 'checker_return'
                      ? 'Returning...'
                      : 'Return to Review'}
                  </button>

                  <button
                    type="button"
                    className="btn btn-approve btn-sm"
                    data-testid="checker-overturn-btn"
                    disabled={
                      submittingAction !== null ||
                      isSameAsMaker ||
                      !trimmedCheckerId
                    }
                    onClick={() => handleCheckerDecision('reject')}
                  >
                    <CheckCircle size={13} />
                    {submittingAction === 'checker_reject'
                      ? 'Overturning...'
                      : 'Overturn (Approve)'}
                  </button>
                </div>
              </div>
            )}

            <div className="form-grid" style={{ marginBottom: 9 }}>
              <div className="form-field">
                <label htmlFor="analyst-id-input" className="field-label">
                  Analyst ID
                </label>
                <input
                  id="analyst-id-input"
                  className="input mono"
                  type="text"
                  autoComplete="off"
                  value={analystId}
                  onChange={(e) => setAnalystId(e.target.value)}
                />
              </div>

              <div className="form-field">
                <label htmlFor="ground-truth-select" className="field-label">
                  Ground-Truth Label (Learning Loop)
                </label>
                <select
                  id="ground-truth-select"
                  data-testid="ground-truth-select"
                  className="select"
                  value={groundTruth}
                  onChange={(e) => setGroundTruth(e.target.value as 'none' | '0' | '1')}
                >
                  <option value="none">Unspecified</option>
                  <option value="0">0 — Genuine</option>
                  <option value="1">1 — Fraud</option>
                </select>
              </div>

              <div className="form-field full-span">
                <label htmlFor="analyst-reason" className="field-label">
                  Reason Notes (Required for Audit Trail)
                </label>
                <textarea
                  id="analyst-reason"
                  data-testid="analyst-reason-input"
                  className="textarea"
                  autoComplete="off"
                  placeholder="Document forensic findings, discrepancy confirmation, or override rationale..."
                  value={reasonNotes}
                  onChange={(e) => setReasonNotes(e.target.value)}
                />
              </div>
            </div>

            <label
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 6,
                fontSize: 11.5,
                marginBottom: 10,
                cursor: 'pointer',
                color: 'var(--text-secondary)',
              }}
            >
              <input
                type="checkbox"
                checked={overrideAgent}
                onChange={(e) => setOverrideAgent(e.target.checked)}
              />
              Mark as Agent Decision Override
            </label>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 7 }}>
              <button
                type="button"
                className="btn btn-approve"
                data-testid="analyst-approve-btn"
                disabled={submittingAction !== null}
                onClick={() => handleDecision('approve')}
              >
                <CheckCircle size={14} />
                {submittingAction === 'approve' ? 'Submitting...' : 'Approve'}
              </button>

              <button
                type="button"
                className="btn btn-reject"
                data-testid="analyst-reject-btn"
                disabled={submittingAction !== null}
                onClick={() => handleDecision('reject')}
                title="Rejections enter pending_checker until second-approver confirmation"
              >
                <XCircle size={14} />
                {submittingAction === 'reject' ? 'Submitting...' : 'Reject'}
              </button>

              <button
                type="button"
                className="btn btn-secondary"
                data-testid="analyst-recapture-btn"
                disabled={submittingAction !== null}
                onClick={() => handleDecision('re_capture')}
              >
                <RefreshCw size={14} />
                {submittingAction === 're_capture' ? 'Routing...' : 'Re-Capture'}
              </button>

              <button
                type="button"
                className="btn btn-warn"
                data-testid="analyst-escalate-btn"
                disabled={submittingAction !== null}
                onClick={() => handleDecision('escalate')}
              >
                <AlertTriangle size={14} />
                {submittingAction === 'escalate' ? 'Submitting...' : 'Escalate / Override'}
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div>
      {/* Filter Bar */}
      <div className="card" style={{ marginBottom: 14 }}>
        <div className="card-body" style={{ padding: '10px 14px' }}>
          <div className="filter-bar" style={{ marginBottom: 0 }}>
            <div className="filter-controls">
              <label htmlFor="filter-status" className="field-label" style={{ marginRight: 2 }}>
                STATUS
              </label>
              <select
                id="filter-status"
                data-testid="filter-status"
                className="select"
                style={{ width: 155 }}
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
              >
                <option value="all">All Statuses</option>
                <option value="open">Open</option>
                <option value="pending_checker">Pending Checker</option>
                <option value="re_capture">Re-Capture</option>
                <option value="approved">Approved</option>
                <option value="rejected">Rejected</option>
                <option value="resolved">Resolved</option>
              </select>

              <label
                htmlFor="filter-product"
                className="field-label"
                style={{ marginLeft: 8, marginRight: 2 }}
              >
                PRODUCT
              </label>
              <select
                id="filter-product"
                data-testid="filter-product"
                className="select"
                style={{ width: 165 }}
                value={productFilter}
                onChange={(e) => setProductFilter(e.target.value)}
              >
                <option value="all">All Products</option>
                <option value="savings_account">Savings Account</option>
                <option value="loan">Personal Loan</option>
                <option value="wallet">Digital Wallet</option>
              </select>

              <div className="queue-search-wrap">
                <Search size={13} className="queue-search-icon" aria-hidden="true" />
                <input
                  id="queue-search-input"
                  data-testid="queue-search-input"
                  type="search"
                  autoComplete="off"
                  className="input mono queue-search-input"
                  placeholder="Search case ID, cluster, action..."
                  aria-label="Search case ID, cluster, action, or applicant"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
            </div>

            <div className="filter-controls">
              {isAnalystRole ? (
                <button
                  type="button"
                  data-testid="reveal-pii-toggle"
                  className={`toggle-pill ${revealPii ? 'active-pii' : ''}`}
                  onClick={() => setRevealPii((v) => !v)}
                >
                  {revealPii ? <Eye size={13} /> : <EyeOff size={13} />}
                  Reveal PII: {revealPii ? 'ON' : 'OFF (Masked)'}
                </button>
              ) : (
                <span
                  className="pill pill-version"
                  title="Switch role to KYC Analyst to enable the Reveal PII toggle"
                >
                  <EyeOff size={12} />
                  PII Masked (Switch to KYC Analyst to Reveal)
                </span>
              )}

              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={fetchQueue}
                disabled={loadingList}
              >
                <RefreshCw size={12} className={loadingList ? 'spinner' : ''} />
                Refresh
              </button>
            </div>
          </div>
        </div>
      </div>

      {listError && (
        <div className="banner-alert banner-error" role="alert">
          <span>{listError}</span>
        </div>
      )}

      <div className="analyst-workspace">
        {/* Left: Queue Table */}
        <section className="card">
          <div className="card-header">
            <div>
              <h2 className="card-title">Priority SLA Triage Queue</h2>
              <p className="card-subtitle">
                Sorted by Priority (Critical → Low) &amp; earliest SLA • {sortedCases.length} records
              </p>
            </div>
          </div>

          <div className="table-scroll">
            {loadingList && cases.length === 0 ? (
              <div className="empty-state">
                <Loader2 size={22} className="spinner" color="#38bdf8" />
                <span>Loading analyst queue...</span>
              </div>
            ) : sortedCases.length === 0 ? (
              <div className="empty-state">
                <strong>No cases match current filters</strong>
                <span>Adjust Status or Product filters, or submit a new onboarding session.</span>
              </div>
            ) : (
              <table className="queue-table" data-testid="analyst-queue-table">
                <thead>
                  <tr>
                    <th>Case ID</th>
                    <th>Applicant</th>
                    <th>Product</th>
                    <th>p(fraud)</th>
                    <th>Action</th>
                    <th>SLA</th>
                    <th>Cluster</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {sortedCases.map((c) => {
                    const pii = resolveCasePii(c, effectiveRevealPii);
                    const sla = formatSlaRemaining(c.sla_deadline);
                    const isSelected = selectedCaseId === c.case_id;
                    const pBand = getRiskBand(c.decision.p_fraud);
                    const aBand = getActionBand(c.decision.action);

                    return (
                      <tr
                        key={c.case_id}
                        data-testid={`queue-row-${c.case_id}`}
                        className={`queue-row ${isSelected ? 'selected' : ''}`}
                        onClick={() => loadCaseDetail(c.case_id)}
                      >
                        <td className="mono" style={{ fontWeight: 600 }}>
                          <div>{c.case_id}</div>
                          <div style={{ fontSize: 9.5, color: 'var(--text-muted)' }}>
                            {c.priority.toUpperCase()}
                          </div>
                        </td>
                        <td className="mono">{pii.name}</td>
                        <td>{formatProductLabel(c.product_type)}</td>
                        <td>
                          <span className={`badge badge-${pBand}`}>
                            {(c.decision.p_fraud * 100).toFixed(0)}%
                          </span>
                        </td>
                        <td>
                          <span className={`badge badge-${aBand}`}>
                            {formatActionLabel(c.decision.action)}
                          </span>
                        </td>
                        <td>
                          <span
                            className={`badge ${sla.urgent ? 'badge-high' : 'badge-neutral'}`}
                          >
                            {sla.label}
                          </span>
                        </td>
                        <td className="mono" style={{ fontSize: 11 }}>
                          {c.cluster_id ? (
                            <span className="badge badge-high">{c.cluster_id}</span>
                          ) : (
                            <span style={{ color: 'var(--text-muted)' }}>—</span>
                          )}
                        </td>
                        <td>
                          <span className={`badge badge-${getStatusBand(c.status)}`}>
                            {c.status}
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            )}
          </div>
        </section>

        {/* Right: Side-by-Side Evidence Panel */}
        {renderEvidencePanel()}
      </div>
    </div>
  );
}
