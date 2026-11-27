import {
  AlertTriangle,
  CheckCircle,
  Download,
  Eye,
  EyeOff,
  FileWarning,
  Link2,
  Loader2,
  RefreshCw,
  ShieldAlert,
  XCircle,
} from 'lucide-react';
import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  downloadReportJson,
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
  onQueueMutated: () => void;
}

export function AnalystQueueTab({
  activeRole,
  refreshSignal,
  onQueueMutated,
}: AnalystQueueTabProps) {
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [productFilter, setProductFilter] = useState<string>('all');
  const [revealPii, setRevealPii] = useState<boolean>(false);

  const [cases, setCases] = useState<CaseRecord[]>([]);
  const [loadingList, setLoadingList] = useState<boolean>(true);
  const [listError, setListError] = useState<string | null>(null);

  const [selectedCaseId, setSelectedCaseId] = useState<string | null>(null);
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
    if (selectedCaseId) {
      loadCaseDetail(selectedCaseId);
    }
  }, [effectiveRevealPii, selectedCaseId, loadCaseDetail]);

  const sortedCases = useMemo(() => {
    return [...cases].sort((a, b) => {
      const pDiff = priorityRank(a.priority) - priorityRank(b.priority);
      if (pDiff !== 0) return pDiff;
      const slaA = new Date(a.sla_deadline).getTime();
      const slaB = new Date(b.sla_deadline).getTime();
      return (Number.isNaN(slaA) ? 0 : slaA) - (Number.isNaN(slaB) ? 0 : slaB);
    });
  }, [cases]);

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

  const handleCheckerDecision = async (decision: 'confirm' | 'return') => {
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
        text: 'Please provide checker review notes before confirming or returning.',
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
            <Loader2 size={24} className="spinner" />
            <span>Loading case evidence and forensic artifacts...</span>
          </div>
        </div>
      );
    }

    if (!selectedCase) {
      return (
        <div className="card" data-testid="evidence-empty">
          <div className="card-header">
            <h2 className="card-title">Side-by-Side Evidence Panel</h2>
          </div>
          <div className="empty-state">
            <ShieldAlert size={28} />
            <strong>Select a case from the queue</strong>
            <span>
              Click any row in the priority-sorted KYC Analyst Queue to inspect Selfie vs ID vs ELA Heatmap, discrepancies, Shapley attributions, linked cluster applications, and record decisions.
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

    return (
      <div className="card" data-testid="evidence-panel">
        <div className="card-header">
          <div>
            <h2 className="card-title">
              Evidence: {selectedCase.case_id}
              <span className={`badge badge-${getStatusBand(selectedCase.status)}`}>
                {selectedCase.status}
              </span>
            </h2>
            <p className="card-subtitle">
              {formatProductLabel(selectedCase.product_type)} • SLA: {sla.label} •{' '}
              {pii.isRevealed ? 'PII Revealed (Analyst View)' : 'PII Masked by Default'}
            </p>
          </div>

          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={() => downloadReportJson(selectedCase.case_id, activeRole)}
          >
            <Download size={13} />
            Export JSON
          </button>
        </div>

        <div className="card-body">
          {feedbackBanner && (
            <div
              className={`banner-alert ${feedbackBanner.kind === 'success' ? 'banner-success' : 'banner-error'}`}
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
              borderRadius: 8,
              background: '#f8fafc',
              border: '1px solid var(--border-color)',
              marginBottom: 14,
              fontSize: 12,
            }}
            data-testid="evidence-pii-summary"
          >
            <div>
              <div style={{ color: 'var(--text-muted)', fontSize: 11 }}>Applicant Name</div>
              <strong className="mono">{pii.name}</strong>
            </div>
            <div>
              <div style={{ color: 'var(--text-muted)', fontSize: 11 }}>{pii.idType} Number</div>
              <strong className="mono">{pii.idNumber}</strong>
            </div>
            <div>
              <div style={{ color: 'var(--text-muted)', fontSize: 11 }}>DOB</div>
              <strong className="mono">{pii.dob}</strong>
            </div>
            <div>
              <div style={{ color: 'var(--text-muted)', fontSize: 11 }}>Phone</div>
              <strong className="mono">{pii.phone}</strong>
            </div>
            <div>
              <div style={{ color: 'var(--text-muted)', fontSize: 11 }}>IP Address</div>
              <strong className="mono">{pii.ipAddress}</strong>
            </div>
            <div>
              <div style={{ color: 'var(--text-muted)', fontSize: 11 }}>Device ID</div>
              <strong className="mono">{pii.deviceId}</strong>
            </div>
          </div>

          {/* Side-by-Side Images */}
          <div className="section-heading" style={{ marginTop: 0 }}>
            Side-by-Side Visual Evidence (Selfie vs ID Card vs ELA Heatmap)
          </div>
          <div className="evidence-images-grid">
            <div className="evidence-img-card">
              <div style={{ fontSize: 11, fontWeight: 700, marginBottom: 4 }}>Selfie / Frame</div>
              {selfieImg ? (
                <img src={selfieImg} alt="Applicant Selfie" />
              ) : (
                <div className="evidence-img-empty">No selfie image stored for this record</div>
              )}
            </div>
            <div className="evidence-img-card">
              <div style={{ fontSize: 11, fontWeight: 700, marginBottom: 4 }}>ID Card</div>
              {idImg ? (
                <img src={idImg} alt="Applicant ID Card" />
              ) : (
                <div className="evidence-img-empty">No ID image stored for this record</div>
              )}
            </div>
            <div className="evidence-img-card">
              <div style={{ fontSize: 11, fontWeight: 700, marginBottom: 4 }}>ELA Tamper Heatmap</div>
              {elaImg ? (
                <img src={elaImg} alt="ELA Heatmap" />
              ) : (
                <div className="evidence-img-empty">No ELA heatmap artifact stored</div>
              )}
            </div>
          </div>

          {/* Decision Risk Metrics with Explanations */}
          <div className="score-cards-grid">
            <div className="score-card">
              <div className="score-value-row">
                <span style={{ fontWeight: 700, fontSize: 12.5 }}>p(fraud)</span>
                <span className="score-number" style={{ fontSize: 18 }}>
                  {(selectedCase.decision.p_fraud * 100).toFixed(1)}%
                </span>
              </div>
              <p className="score-explanation">
                Calibrated fraud probability ({selectedCase.decision.p_fraud.toFixed(3)}). Action:{' '}
                <strong>{formatActionLabel(selectedCase.decision.action)}</strong>.
              </p>
            </div>
            <div className="score-card">
              <div className="score-value-row">
                <span style={{ fontWeight: 700, fontSize: 12.5 }}>Uncertainty</span>
                <span className="score-number" style={{ fontSize: 18 }}>
                  {(selectedCase.decision.uncertainty * 100).toFixed(1)}%
                </span>
              </div>
              <p className="score-explanation">
                Model epistemic dispersion ({selectedCase.decision.uncertainty.toFixed(3)}).{' '}
                {selectedCase.decision.guardrail_triggered.length > 0
                  ? `Guardrails: ${selectedCase.decision.guardrail_triggered.join(', ')}.`
                  : 'No hard guardrails triggered.'}
              </p>
            </div>
          </div>

          {/* Cross-Check Discrepancies */}
          <div className="section-heading">
            <FileWarning size={14} />
            Cross-Check Discrepancies ({selectedCase.discrepancies.length})
          </div>
          {selectedCase.discrepancies.length > 0 ? (
            <ul style={{ margin: '0 0 10px', paddingLeft: 18, color: '#b91c1c', fontSize: 12.5 }}>
              {selectedCase.discrepancies.map((d, i) => (
                <li key={i}>{d}</li>
              ))}
            </ul>
          ) : (
            <p style={{ margin: '0 0 10px', fontSize: 12.5, color: '#15803d' }}>
              No OCR or form cross-check discrepancies recorded.
            </p>
          )}

          {/* Detector Sub-scores if stored on artifacts */}
          {signalList.length > 0 && (
            <>
              <div className="section-heading">Detector Scores &amp; Explanations</div>
              <div className="signal-list" style={{ marginBottom: 12 }}>
                {signalList.map((sig, idx) => (
                  <div key={`${sig.detector_name}-${idx}`} className="signal-item">
                    <div className="signal-header">
                      <strong style={{ fontSize: 12.5 }}>{sig.detector_name}</strong>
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
            <Link2 size={14} />
            Linked Applications &amp; Cluster Membership
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 14 }}>
            {selectedCase.cluster_id ? (
              <span className="badge badge-high">Cluster: {selectedCase.cluster_id}</span>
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

          {/* Analyst Decision Controls */}
          <div
            style={{
              borderTop: '1px solid var(--border-color)',
              paddingTop: 14,
              marginTop: 8,
            }}
            data-testid="analyst-decision-controls"
          >
            <div className="section-heading" style={{ marginTop: 0 }}>
              Analyst Decision &amp; Learning Feedback
            </div>

            {selectedCase.status === 'pending_checker' && (
              <div
                style={{
                  marginBottom: 14,
                  padding: 12,
                  borderRadius: 8,
                  background: '#fffbeb',
                  border: '1px solid #f59e0b',
                }}
                data-testid="maker-checker-panel"
              >
                <div
                  style={{
                    fontSize: 12.5,
                    fontWeight: 700,
                    color: '#92400e',
                    marginBottom: 8,
                  }}
                >
                  <AlertTriangle
                    size={14}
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
                      placeholder="Second-approver confirmation or return-to-review rationale..."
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

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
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
                    <CheckCircle size={14} />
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
                    <RefreshCw size={14} />
                    {submittingAction === 'checker_return'
                      ? 'Returning...'
                      : 'Return to Review'}
                  </button>
                </div>
              </div>
            )}

            <div className="form-grid" style={{ marginBottom: 10 }}>
              <div className="form-field">
                <label htmlFor="analyst-id-input" className="field-label">
                  Analyst ID
                </label>
                <input
                  id="analyst-id-input"
                  className="input mono"
                  type="text"
                  value={analystId}
                  onChange={(e) => setAnalystId(e.target.value)}
                />
              </div>

              <div className="form-field">
                <label htmlFor="ground-truth-select" className="field-label">
                  Ground-Truth Label (For Learning Loop)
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
                fontSize: 12,
                marginBottom: 12,
                cursor: 'pointer',
              }}
            >
              <input
                type="checkbox"
                checked={overrideAgent}
                onChange={(e) => setOverrideAgent(e.target.checked)}
              />
              Mark as Agent Decision Override
            </label>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              <button
                type="button"
                className="btn btn-approve"
                data-testid="analyst-approve-btn"
                disabled={submittingAction !== null}
                onClick={() => handleDecision('approve')}
              >
                <CheckCircle size={15} />
                {submittingAction === 'approve' ? 'Submitting...' : 'Approve'}
              </button>

              <button
                type="button"
                className="btn btn-reject"
                data-testid="analyst-reject-btn"
                disabled={submittingAction !== null}
                onClick={() => handleDecision('reject')}
                title="Rejections require second-approver Checker confirmation"
              >
                <XCircle size={15} />
                {submittingAction === 'reject' ? 'Submitting...' : 'Reject'}
              </button>

              <button
                type="button"
                className="btn btn-warn"
                data-testid="analyst-escalate-btn"
                disabled={submittingAction !== null}
                onClick={() => handleDecision('escalate')}
              >
                <AlertTriangle size={15} />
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
      <div className="card" style={{ marginBottom: 16 }}>
        <div className="card-body" style={{ padding: '12px 18px' }}>
          <div className="filter-bar" style={{ marginBottom: 0 }}>
            <div className="filter-controls">
              <label htmlFor="filter-status" className="field-label" style={{ marginRight: 4 }}>
                Status:
              </label>
              <select
                id="filter-status"
                data-testid="filter-status"
                className="select"
                style={{ width: 160 }}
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

              <label htmlFor="filter-product" className="field-label" style={{ marginLeft: 8, marginRight: 4 }}>
                Product:
              </label>
              <select
                id="filter-product"
                data-testid="filter-product"
                className="select"
                style={{ width: 170 }}
                value={productFilter}
                onChange={(e) => setProductFilter(e.target.value)}
              >
                <option value="all">All Products</option>
                <option value="savings_account">Savings Account</option>
                <option value="loan">Personal Loan</option>
                <option value="wallet">Digital Wallet</option>
              </select>
            </div>

            <div className="filter-controls">
              {isAnalystRole ? (
                <button
                  type="button"
                  data-testid="reveal-pii-toggle"
                  className={`toggle-pill ${revealPii ? 'active-pii' : ''}`}
                  onClick={() => setRevealPii((v) => !v)}
                >
                  {revealPii ? <Eye size={14} /> : <EyeOff size={14} />}
                  Reveal PII: {revealPii ? 'ON' : 'OFF (Masked)'}
                </button>
              ) : (
                <span
                  className="pill pill-version"
                  title="Switch role to KYC Analyst to enable the Reveal PII toggle"
                >
                  <EyeOff size={13} />
                  PII Masked (Switch to KYC Analyst to Reveal)
                </span>
              )}

              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={fetchQueue}
                disabled={loadingList}
              >
                <RefreshCw size={13} className={loadingList ? 'spinner' : ''} />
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
              <h2 className="card-title">KYC Analyst Review Queue</h2>
              <p className="card-subtitle">
                Sorted by Priority (Critical → Low) and earliest SLA deadline • {sortedCases.length} cases shown
              </p>
            </div>
          </div>

          <div className="table-scroll">
            {loadingList && cases.length === 0 ? (
              <div className="empty-state">
                <Loader2 size={24} className="spinner" />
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
                          <div style={{ fontSize: 10, color: 'var(--text-muted)' }}>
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
                        <td className="mono" style={{ fontSize: 11.5 }}>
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
