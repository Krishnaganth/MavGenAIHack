import {
  CheckCircle2,
  Loader2,
  Play,
  PlusCircle,
  RefreshCw,
  ShieldAlert,
  Sliders,
  XCircle,
} from 'lucide-react';
import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  approvePolicy,
  listPolicies,
  proposePolicy,
  simulatePolicy,
} from '../api/client';
import type {
  Policy,
  PolicySimulationResponse,
  PolicyThresholds,
  ProductCostMatrix,
  ProductType,
  UserRole,
} from '../types';
import { formatProductLabel, getStatusBand } from './RiskBadges';

interface PolicyTabProps {
  activeRole: UserRole;
  onPolicyMutated: () => void;
}

const DEFAULT_THRESHOLDS: PolicyThresholds = {
  approve_below: 0.25,
  recapture_below: 0.45,
  live_agent_below: 0.65,
  human_review_below: 0.85,
  uncertainty_escalation_threshold: 0.25,
};

const DEFAULT_COSTS: ProductCostMatrix = {
  missed_fraud: 45000,
  false_reject: 3200,
  manual_review: 180,
  recapture: 45,
  live_agent_call: 260,
};

export function PolicyTab({ activeRole, onPolicyMutated }: PolicyTabProps) {
  const [selectedProduct, setSelectedProduct] = useState<ProductType>('savings_account');
  const [policies, setPolicies] = useState<Policy[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [banner, setBanner] = useState<{ kind: 'success' | 'error'; text: string } | null>(
    null
  );

  // Editable draft parameters
  const [thresholds, setThresholds] = useState<PolicyThresholds>(DEFAULT_THRESHOLDS);
  const [costs, setCosts] = useState<ProductCostMatrix>(DEFAULT_COSTS);
  const [shadowMode, setShadowMode] = useState<boolean>(false);
  const [proposerId, setProposerId] = useState<string>('risk_manager_01');
  const [proposalNotes, setProposalNotes] = useState<string>('');
  const [approverId, setApproverId] = useState<string>('compliance_auditor_01');
  const [approvalNotes, setApprovalNotes] = useState<string>('Validated cost & FRR impact');

  const [simulating, setSimulating] = useState(false);
  const [simulation, setSimulation] = useState<PolicySimulationResponse | null>(null);
  const [submittingProposal, setSubmittingProposal] = useState(false);
  const [approvingVersion, setApprovingVersion] = useState<string | null>(null);

  const loadPolicies = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const list = await listPolicies();
      setPolicies(list);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to load policies');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadPolicies();
  }, [loadPolicies]);

  const activePolicyForProduct = useMemo(() => {
    return (
      policies.find(
        (p) => p.product_type === selectedProduct && p.status === 'active'
      ) ??
      policies.find((p) => p.product_type === selectedProduct) ??
      null
    );
  }, [policies, selectedProduct]);

  useEffect(() => {
    if (activePolicyForProduct) {
      setThresholds({ ...activePolicyForProduct.thresholds });
      setCosts({ ...activePolicyForProduct.cost_weights });
      setShadowMode(Boolean(activePolicyForProduct.shadow_mode));
    }
  }, [activePolicyForProduct]);

  const runSimulation = useCallback(
    async (
      product: ProductType,
      th: PolicyThresholds,
      cw: ProductCostMatrix
    ) => {
      setSimulating(true);
      setError(null);
      try {
        const res = await simulatePolicy({
          product_type: product,
          thresholds: th,
          cost_weights: cw,
        });
        setSimulation(res);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Policy simulation failed');
      } finally {
        setSimulating(false);
      }
    },
    []
  );

  useEffect(() => {
    if (activePolicyForProduct) {
      void runSimulation(
        selectedProduct,
        activePolicyForProduct.thresholds,
        activePolicyForProduct.cost_weights
      );
    }
  }, [selectedProduct, activePolicyForProduct, runSimulation]);

  const updateThreshold = (key: keyof PolicyThresholds, val: number) => {
    setThresholds((prev) => {
      const next = { ...prev, [key]: val };
      // Maintain monotonic ordering: approve <= recapture <= live_agent <= human_review
      if (key === 'approve_below') {
        next.recapture_below = Math.max(next.recapture_below, val);
        next.live_agent_below = Math.max(next.live_agent_below, next.recapture_below);
        next.human_review_below = Math.max(next.human_review_below, next.live_agent_below);
      } else if (key === 'recapture_below') {
        next.approve_below = Math.min(next.approve_below, val);
        next.live_agent_below = Math.max(next.live_agent_below, val);
        next.human_review_below = Math.max(next.human_review_below, next.live_agent_below);
      } else if (key === 'live_agent_below') {
        next.recapture_below = Math.min(next.recapture_below, val);
        next.approve_below = Math.min(next.approve_below, next.recapture_below);
        next.human_review_below = Math.max(next.human_review_below, val);
      } else if (key === 'human_review_below') {
        next.live_agent_below = Math.min(next.live_agent_below, val);
        next.recapture_below = Math.min(next.recapture_below, next.live_agent_below);
        next.approve_below = Math.min(next.approve_below, next.recapture_below);
      }
      return next;
    });
  };

  const handleProposePolicy = async () => {
    setBanner(null);
    setSubmittingProposal(true);
    try {
      const created = await proposePolicy(
        {
          product_type: selectedProduct,
          thresholds,
          cost_weights: costs,
          rules: activePolicyForProduct?.rules ?? [],
          shadow_mode: shadowMode,
          created_by: proposerId.trim() || 'risk_manager_01',
          notes: proposalNotes.trim() || undefined,
        },
        activeRole
      );
      setBanner({
        kind: 'success',
        text: `Proposed policy ${created.version} for ${formatProductLabel(selectedProduct)} (status: ${created.status}). Requires second-approver confirmation.`,
      });
      setProposalNotes('');
      await loadPolicies();
      onPolicyMutated();
    } catch (err) {
      setBanner({
        kind: 'error',
        text: err instanceof Error ? err.message : 'Failed to propose policy version',
      });
    } finally {
      setSubmittingProposal(false);
    }
  };

  const handleApprovePolicy = async (version: string, decision: 'approve' | 'reject') => {
    setBanner(null);
    setApprovingVersion(version);
    try {
      const updated = await approvePolicy(
        version,
        {
          approved_by: approverId.trim() || 'compliance_auditor_01',
          decision,
          notes: approvalNotes.trim() || 'Reviewed via Policy Console',
        },
        activeRole
      );
      setBanner({
        kind: 'success',
        text: `Policy ${updated.version} ${decision === 'approve' ? 'activated' : 'rejected'} (${updated.status}).`,
      });
      await loadPolicies();
      onPolicyMutated();
    } catch (err) {
      setBanner({
        kind: 'error',
        text: err instanceof Error ? err.message : 'Policy approval failed',
      });
    } finally {
      setApprovingVersion(null);
    }
  };

  const pendingPolicies = policies.filter((p) => p.status === 'pending_approval');

  const segApprove = thresholds.approve_below * 100;
  const segRecapture = Math.max(0, (thresholds.recapture_below - thresholds.approve_below) * 100);
  const segAgent = Math.max(0, (thresholds.live_agent_below - thresholds.recapture_below) * 100);
  const segHuman = Math.max(0, (thresholds.human_review_below - thresholds.live_agent_below) * 100);
  const segReject = Math.max(0, (1 - thresholds.human_review_below) * 100);

  return (
    <div data-testid="policy-workspace">
      {/* Product Switcher & Simulation KPIs */}
      <div className="card" style={{ marginBottom: 14 }}>
        <div className="card-body" style={{ padding: '10px 14px' }}>
          <div className="filter-bar" style={{ marginBottom: 0 }}>
            <div className="filter-controls">
              <span className="micro-label">PRODUCT PROFILE</span>
              {(['savings_account', 'loan', 'wallet'] as ProductType[]).map((pt) => (
                <button
                  key={pt}
                  type="button"
                  data-testid={`policy-product-${pt}`}
                  className={`toggle-pill ${selectedProduct === pt ? 'active-cyan' : ''}`}
                  onClick={() => setSelectedProduct(pt)}
                >
                  {formatProductLabel(pt)}
                </button>
              ))}
            </div>

            <div className="filter-controls">
              {activePolicyForProduct && (
                <span className="pill pill-version">
                  ACTIVE {activePolicyForProduct.version}
                </span>
              )}
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={loadPolicies}
                disabled={loading}
              >
                <RefreshCw size={12} className={loading ? 'spinner' : ''} />
                Sync Policies
              </button>
            </div>
          </div>
        </div>
      </div>

      {error && (
        <div className="banner-alert banner-error" role="alert">
          <span>{error}</span>
        </div>
      )}

      {banner && (
        <div
          className={`banner-alert ${banner.kind === 'success' ? 'banner-success' : 'banner-error'}`}
          role="status"
        >
          <span>{banner.text}</span>
        </div>
      )}

      {/* Simulation KPIs */}
      <div className="kpi-grid">
        <div className="kpi-tile">
          <span className="kpi-label">Simulated Fraud Caught</span>
          <span className="kpi-value" style={{ color: '#34d399' }}>
            {simulation ? `${(simulation.fraud_caught_rate * 100).toFixed(1)}%` : '—'}
          </span>
          <span className="kpi-delta">Eval recall under draft thresholds</span>
        </div>
        <div className="kpi-tile">
          <span className="kpi-label">False Reject Rate (FRR)</span>
          <span className="kpi-value" style={{ color: '#fbbf24' }}>
            {simulation ? `${(simulation.false_reject_rate * 100).toFixed(2)}%` : '—'}
          </span>
          <span className="kpi-delta">Genuine applicants rejected</span>
        </div>
        <div className="kpi-tile">
          <span className="kpi-label">Manual Review / Escalation</span>
          <span className="kpi-value" style={{ color: '#38bdf8' }}>
            {simulation ? `${(simulation.manual_review_rate * 100).toFixed(1)}%` : '—'}
          </span>
          <span className="kpi-delta">Routed to live agent / human</span>
        </div>
        <div className="kpi-tile">
          <span className="kpi-label">Expected Net Cost (INR)</span>
          <span className="kpi-value">
            {simulation
              ? `₹${Math.round(simulation.expected_net_cost).toLocaleString('en-IN')}`
              : '—'}
          </span>
          <span className="kpi-delta">
            {simulation ? `Across ${simulation.evaluated_count} eval samples` : 'Run simulator'}
          </span>
        </div>
      </div>

      <div className="split-workspace">
        {/* Left: Thresholds, Cost Matrix & Proposal */}
        <section className="card">
          <div className="card-header">
            <div>
              <h2 className="card-title">
                <Sliders size={15} color="#38bdf8" />
                Adaptive Thresholds &amp; Cost Matrix ({formatProductLabel(selectedProduct)})
              </h2>
              <p className="card-subtitle">
                Tune decision boundaries and run POST /api/policies/simulate before proposing
              </p>
            </div>
            <button
              type="button"
              className="btn btn-primary btn-sm"
              data-testid="simulate-policy-btn"
              onClick={() => runSimulation(selectedProduct, thresholds, costs)}
              disabled={simulating}
            >
              {simulating ? (
                <Loader2 size={12} className="spinner" />
              ) : (
                <Play size={12} />
              )}
              Run Simulation
            </button>
          </div>

          <div className="card-body">
            {/* Risk Routing Spectrum Bar */}
            <div className="micro-label">Decision Routing Probability Spectrum [0.00 → 1.00]</div>
            <div className="threshold-spectrum">
              <div
                className="spectrum-seg"
                style={{ width: `${segApprove}%`, background: '#059669', color: '#fff' }}
                title="Approve"
              >
                {segApprove >= 10 ? 'APR' : ''}
              </div>
              <div
                className="spectrum-seg"
                style={{ width: `${segRecapture}%`, background: '#0891b2', color: '#fff' }}
                title="Re-Capture"
              >
                {segRecapture >= 10 ? 'RECAP' : ''}
              </div>
              <div
                className="spectrum-seg"
                style={{ width: `${segAgent}%`, background: '#d97706', color: '#fff' }}
                title="Live Agent Call"
              >
                {segAgent >= 10 ? 'AGENT' : ''}
              </div>
              <div
                className="spectrum-seg"
                style={{ width: `${segHuman}%`, background: '#b45309', color: '#fff' }}
                title="Human Review"
              >
                {segHuman >= 10 ? 'HUMAN' : ''}
              </div>
              <div
                className="spectrum-seg"
                style={{ width: `${segReject}%`, background: '#dc2626', color: '#fff' }}
                title="Reject"
              >
                {segReject >= 10 ? 'REJ' : ''}
              </div>
            </div>

            <div className="form-grid" style={{ marginBottom: 14 }}>
              {(
                [
                  ['approve_below', 'Approve Below'],
                  ['recapture_below', 'Re-Capture Below'],
                  ['live_agent_below', 'Live Agent Below'],
                  ['human_review_below', 'Human Review Below'],
                  ['uncertainty_escalation_threshold', 'Uncertainty Escalation >= '],
                ] as Array<[keyof PolicyThresholds, string]>
              ).map(([key, label]) => (
                <div key={key} className="form-field">
                  <label className="field-label">
                    <span>{label}</span>
                    <span className="mono" style={{ color: 'var(--accent-sky)' }}>
                      {thresholds[key].toFixed(2)}
                    </span>
                  </label>
                  <input
                    type="range"
                    min="0.05"
                    max="0.98"
                    step="0.01"
                    className="range-slider"
                    value={thresholds[key]}
                    onChange={(e) => updateThreshold(key, Number(e.target.value))}
                  />
                </div>
              ))}
            </div>

            <div className="section-heading">Expected-Cost Weights (Illustrative INR / Unit)</div>
            <div className="form-grid-3" style={{ marginBottom: 12 }}>
              {(
                [
                  ['missed_fraud', 'Missed Fraud'],
                  ['false_reject', 'False Reject'],
                  ['manual_review', 'Manual Review'],
                  ['recapture', 'Re-Capture'],
                  ['live_agent_call', 'Live Agent Call'],
                ] as Array<[keyof ProductCostMatrix, string]>
              ).map(([key, label]) => (
                <div key={key} className="form-field">
                  <label className="field-label">{label}</label>
                  <input
                    type="number"
                    min={0}
                    step={10}
                    className="input mono"
                    value={costs[key]}
                    onChange={(e) =>
                      setCosts((prev) => ({
                        ...prev,
                        [key]: Math.max(0, Number(e.target.value) || 0),
                      }))
                    }
                  />
                </div>
              ))}
            </div>

            <div
              style={{
                borderTop: '1px solid var(--border-hairline)',
                paddingTop: 12,
                marginTop: 6,
              }}
            >
              <div className="section-heading" style={{ marginTop: 0 }}>
                Propose New Version (Maker-Checker Controlled)
              </div>
              <div className="form-grid" style={{ marginBottom: 9 }}>
                <div className="form-field">
                  <label className="field-label">Proposer ID (Maker)</label>
                  <input
                    className="input mono"
                    value={proposerId}
                    onChange={(e) => setProposerId(e.target.value)}
                  />
                </div>
                <div className="form-field" style={{ justifyContent: 'flex-end' }}>
                  <label
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 6,
                      fontSize: 12,
                      cursor: 'pointer',
                    }}
                  >
                    <input
                      type="checkbox"
                      checked={shadowMode}
                      onChange={(e) => setShadowMode(e.target.checked)}
                    />
                    Enable Shadow Mode for this version
                  </label>
                </div>
                <div className="form-field full-span">
                  <label className="field-label">Change Justification Notes</label>
                  <input
                    className="input"
                    placeholder="e.g., Tighten loan auto-approve threshold for mule-ring mitigation"
                    value={proposalNotes}
                    onChange={(e) => setProposalNotes(e.target.value)}
                  />
                </div>
              </div>

              <button
                type="button"
                className="btn btn-primary"
                data-testid="propose-policy-btn"
                onClick={handleProposePolicy}
                disabled={submittingProposal}
              >
                {submittingProposal ? (
                  <Loader2 size={14} className="spinner" />
                ) : (
                  <PlusCircle size={14} />
                )}
                Propose Policy Version (Pending Approval)
              </button>
            </div>
          </div>
        </section>

        {/* Right: Maker-Checker Policy Approvals, Rules & History */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <section className="card">
            <div className="card-header">
              <div>
                <h2 className="card-title">
                  <ShieldAlert size={15} color="#f59e0b" />
                  Pending Policy Approvals ({pendingPolicies.length})
                </h2>
                <p className="card-subtitle">
                  Second-approver confirmation required (approved_by != created_by)
                </p>
              </div>
            </div>
            <div className="card-body">
              <div className="form-grid" style={{ marginBottom: 10 }}>
                <div className="form-field">
                  <label className="field-label">Approver ID (Checker)</label>
                  <input
                    className="input mono"
                    value={approverId}
                    onChange={(e) => setApproverId(e.target.value)}
                  />
                </div>
                <div className="form-field">
                  <label className="field-label">Approval Notes</label>
                  <input
                    className="input"
                    value={approvalNotes}
                    onChange={(e) => setApprovalNotes(e.target.value)}
                  />
                </div>
              </div>

              {pendingPolicies.length === 0 ? (
                <div className="empty-state" style={{ padding: 14 }}>
                  <span>No policy proposals awaiting second-approver confirmation.</span>
                </div>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                  {pendingPolicies.map((pol) => {
                    const sameActor =
                      approverId.trim() && approverId.trim() === pol.created_by;
                    return (
                      <div
                        key={pol.version}
                        className="card-elevated"
                        style={{ padding: 10 }}
                      >
                        <div
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            gap: 8,
                            marginBottom: 6,
                          }}
                        >
                          <div>
                            <strong className="mono">{pol.version}</strong>{' '}
                            <span className="tag-chip">
                              {formatProductLabel(pol.product_type)}
                            </span>
                          </div>
                          <span className="badge badge-medium">{pol.status}</span>
                        </div>
                        <div style={{ fontSize: 11.5, color: 'var(--text-secondary)', marginBottom: 8 }}>
                          Created by <span className="mono">{pol.created_by}</span> • approve &lt;{' '}
                          {pol.thresholds.approve_below.toFixed(2)} • review &lt;{' '}
                          {pol.thresholds.human_review_below.toFixed(2)}
                        </div>
                        {sameActor && (
                          <div className="banner-alert banner-error" style={{ marginBottom: 8 }}>
                            <span>Approver ID must differ from proposer ({pol.created_by}).</span>
                          </div>
                        )}
                        <div style={{ display: 'flex', gap: 6 }}>
                          <button
                            type="button"
                            className="btn btn-approve btn-sm"
                            disabled={approvingVersion !== null || Boolean(sameActor)}
                            onClick={() => handleApprovePolicy(pol.version, 'approve')}
                          >
                            <CheckCircle2 size={12} />
                            Approve &amp; Activate
                          </button>
                          <button
                            type="button"
                            className="btn btn-reject btn-sm"
                            disabled={approvingVersion !== null || Boolean(sameActor)}
                            onClick={() => handleApprovePolicy(pol.version, 'reject')}
                          >
                            <XCircle size={12} />
                            Reject Proposal
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </section>

          {/* Guardrail Rules */}
          <section className="card">
            <div className="card-header">
              <h2 className="card-title">Deterministic Guardrail Rules</h2>
            </div>
            <div className="table-scroll" style={{ maxHeight: 220 }}>
              {activePolicyForProduct && activePolicyForProduct.rules.length > 0 ? (
                <table className="data-table">
                  <thead>
                    <tr>
                      <th>Rule ID</th>
                      <th>Condition</th>
                      <th>Action</th>
                      <th>Enabled</th>
                    </tr>
                  </thead>
                  <tbody>
                    {activePolicyForProduct.rules.map((r) => (
                      <tr key={r.rule_id}>
                        <td className="mono">{r.rule_id}</td>
                        <td className="mono">
                          {r.feature} {r.operator} {r.threshold}
                        </td>
                        <td>
                          <span className="badge badge-high">{r.action}</span>
                        </td>
                        <td>{r.enabled ? 'YES' : 'NO'}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              ) : (
                <div className="empty-state" style={{ padding: 14 }}>
                  <span>No explicit rules attached to this profile.</span>
                </div>
              )}
            </div>
          </section>

          {/* Version History */}
          <section className="card">
            <div className="card-header">
              <h2 className="card-title">Policy Version Registry ({policies.length})</h2>
            </div>
            <div className="table-scroll" style={{ maxHeight: 220 }}>
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Version</th>
                    <th>Product</th>
                    <th>Status</th>
                    <th>Shadow</th>
                    <th>Maker / Checker</th>
                  </tr>
                </thead>
                <tbody>
                  {policies.map((p) => (
                    <tr key={`${p.product_type}-${p.version}`}>
                      <td className="mono">{p.version}</td>
                      <td>{formatProductLabel(p.product_type)}</td>
                      <td>
                        <span
                          className={`badge badge-${
                            p.status === 'active'
                              ? 'low'
                              : p.status === 'pending_approval'
                                ? 'medium'
                                : getStatusBand('resolved')
                          }`}
                        >
                          {p.status}
                        </span>
                      </td>
                      <td className="mono">{p.shadow_mode ? 'ON' : 'OFF'}</td>
                      <td className="mono" style={{ fontSize: 11 }}>
                        {p.created_by} / {p.approved_by ?? '—'}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
