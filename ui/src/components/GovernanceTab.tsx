import {
  FileText,
  IndianRupee,
  KeyRound,
  Landmark,
  Loader2,
  Lock,
  Plus,
  RefreshCw,
  Save,
  Trash2,
  Webhook,
} from 'lucide-react';
import { useCallback, useEffect, useState } from 'react';
import {
  createWebhook,
  deleteWebhook,
  getAuditLog,
  getBusinessMetrics,
  getModelCard,
  getRetentionConfig,
  listWebhooks,
  updateBusinessAssumptions,
  updateRetentionConfig,
} from '../api/client';
import type {
  AuditLogEntry,
  BusinessAssumptions,
  BusinessMetrics,
  ModelCard,
  RetentionConfig,
  UserRole,
  WebhookConfig,
} from '../types';

interface GovernanceTabProps {
  activeRole: UserRole;
  onGovernanceMutated: () => void;
}

type GovSubTab = 'roi' | 'model_card' | 'audit' | 'webhooks_privacy';

export function GovernanceTab({
  activeRole,
  onGovernanceMutated,
}: GovernanceTabProps) {
  const [subTab, setSubTab] = useState<GovSubTab>('roi');
  const [error, setError] = useState<string | null>(null);
  const [banner, setBanner] = useState<string | null>(null);

  // Business ROI state
  const [business, setBusiness] = useState<BusinessMetrics | null>(null);
  const [assumptions, setAssumptions] = useState<BusinessAssumptions | null>(null);
  const [savingAssumptions, setSavingAssumptions] = useState(false);

  // Model Card state
  const [modelCard, setModelCard] = useState<ModelCard | null>(null);

  // Audit Log state
  const [auditLogs, setAuditLogs] = useState<AuditLogEntry[]>([]);
  const [entityFilter, setEntityFilter] = useState('');

  // Webhooks & Retention state
  const [webhooks, setWebhooks] = useState<WebhookConfig[]>([]);
  const [newWebhookUrl, setNewWebhookUrl] = useState('https://siem.example.internal/sentinel-events');
  const [newWebhookEvents, setNewWebhookEvents] = useState('case.rejected,cluster.detected');
  const [retention, setRetention] = useState<RetentionConfig | null>(null);
  const [savingRetention, setSavingRetention] = useState(false);

  const [loading, setLoading] = useState(true);

  const loadAll = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const [bm, mc, logs, whs, ret] = await Promise.all([
        getBusinessMetrics(),
        getModelCard(),
        getAuditLog({ limit: 100 }),
        listWebhooks(),
        getRetentionConfig(),
      ]);
      setBusiness(bm);
      setAssumptions(bm.assumptions);
      setModelCard(mc);
      setAuditLogs(logs);
      setWebhooks(whs);
      setRetention(ret);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to load governance telemetry');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadAll();
  }, [loadAll]);

  const handleSaveAssumptions = async () => {
    if (!assumptions) return;
    setSavingAssumptions(true);
    setBanner(null);
    setError(null);
    try {
      const updated = await updateBusinessAssumptions(assumptions, activeRole);
      setBusiness(updated);
      setAssumptions(updated.assumptions);
      setBanner('Business ROI assumptions recomputed.');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to update business assumptions');
    } finally {
      setSavingAssumptions(false);
    }
  };

  const handleSearchAudit = async () => {
    setError(null);
    try {
      const logs = await getAuditLog({ limit: 100, entity_id: entityFilter });
      setAuditLogs(logs);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to query audit log');
    }
  };

  const handleAddWebhook = async () => {
    if (!newWebhookUrl.trim()) return;
    setError(null);
    setBanner(null);
    try {
      const created = await createWebhook(
        {
          webhook_id: `wh_${Date.now().toString(36)}`,
          url: newWebhookUrl.trim(),
          events: newWebhookEvents
            .split(',')
            .map((s) => s.trim())
            .filter(Boolean),
          enabled: true,
          created_at: new Date().toISOString(),
        },
        activeRole
      );
      setWebhooks((prev) => [created, ...prev]);
      setBanner(`Webhook ${created.webhook_id} registered.`);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to create webhook');
    }
  };

  const handleDeleteWebhook = async (id: string) => {
    setError(null);
    try {
      await deleteWebhook(id, activeRole);
      setWebhooks((prev) => prev.filter((w) => w.webhook_id !== id));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to delete webhook');
    }
  };

  const handleSaveRetention = async () => {
    if (!retention) return;
    setSavingRetention(true);
    setError(null);
    setBanner(null);
    try {
      const updated = await updateRetentionConfig(
        { ...retention, updated_by: activeRole },
        activeRole
      );
      setRetention(updated);
      setBanner('Privacy retention policy updated.');
      onGovernanceMutated();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to update retention policy');
    } finally {
      setSavingRetention(false);
    }
  };

  const formatInr = (val?: number) =>
    typeof val === 'number' ? `₹${Math.round(val).toLocaleString('en-IN')}` : '—';

  return (
    <div data-testid="governance-workspace">
      <div className="subtabs-bar">
        <button
          type="button"
          className={`toggle-pill ${subTab === 'roi' ? 'active-cyan' : ''}`}
          onClick={() => setSubTab('roi')}
        >
          <IndianRupee size={13} />
          Business ROI Simulator
        </button>
        <button
          type="button"
          className={`toggle-pill ${subTab === 'model_card' ? 'active-cyan' : ''}`}
          onClick={() => setSubTab('model_card')}
        >
          <FileText size={13} />
          Model Card &amp; Regulatory
        </button>
        <button
          type="button"
          className={`toggle-pill ${subTab === 'audit' ? 'active-cyan' : ''}`}
          onClick={() => setSubTab('audit')}
        >
          <KeyRound size={13} />
          Hash-Chained Audit Log ({auditLogs.length})
        </button>
        <button
          type="button"
          className={`toggle-pill ${subTab === 'webhooks_privacy' ? 'active-cyan' : ''}`}
          onClick={() => setSubTab('webhooks_privacy')}
        >
          <Lock size={13} />
          Webhooks &amp; DPDP Retention
        </button>

        <button
          type="button"
          className="btn btn-secondary btn-sm"
          style={{ marginLeft: 'auto' }}
          onClick={loadAll}
          disabled={loading}
        >
          <RefreshCw size={12} className={loading ? 'spinner' : ''} />
          Refresh
        </button>
      </div>

      {error && (
        <div className="banner-alert banner-error" role="alert">
          <span>{error}</span>
        </div>
      )}
      {banner && (
        <div className="banner-alert banner-success" role="status">
          <span>{banner}</span>
        </div>
      )}

      {/* 1. Business ROI Simulator */}
      {subTab === 'roi' && (
        <div>
          <div className="kpi-grid">
            <div className="kpi-tile">
              <span className="kpi-label">Net Monthly Savings</span>
              <span className="kpi-value" style={{ color: '#34d399' }}>
                {formatInr(
                  business?.delta.monthly_net_savings_inr ??
                    business?.delta.net_monthly_savings_inr ??
                    business?.delta.total_savings_inr
                )}
              </span>
              <span className="kpi-delta">Illustrative pilot ROI delta</span>
            </div>
            <div className="kpi-tile">
              <span className="kpi-label">Fraud Loss Prevented</span>
              <span className="kpi-value" style={{ color: '#38bdf8' }}>
                {formatInr(
                  business?.delta.fraud_loss_saved_inr ??
                    (business
                      ? Math.max(
                          0,
                          (business.baseline.monthly_fraud_loss_inr ?? 0) -
                            (business.sentinel_system.monthly_fraud_loss_inr ?? 0)
                        )
                      : undefined)
                )}
              </span>
              <span className="kpi-delta">Monthly fraud reduction</span>
            </div>
            <div className="kpi-tile">
              <span className="kpi-label">Analyst Hours Saved</span>
              <span className="kpi-value">
                {typeof business?.delta.analyst_hours_saved === 'number'
                  ? `${business.delta.analyst_hours_saved.toFixed(0)} hrs`
                  : business
                    ? `${Math.max(
                        0,
                        (business.delta.manual_review_rate_reduction ?? 0) *
                          (business.assumptions.monthly_applications ?? 0) *
                          ((business.assumptions.baseline_avg_decision_sec ?? 420) / 3600)
                      ).toFixed(0)} hrs`
                    : '—'}
              </span>
              <span className="kpi-delta">Automated STP triage</span>
            </div>
            <div className="kpi-tile">
              <span className="kpi-label">Avg Decision Latency</span>
              <span className="kpi-value">
                {typeof business?.sentinel_system.avg_decision_sec === 'number'
                  ? `${business.sentinel_system.avg_decision_sec.toFixed(2)}s`
                  : '—'}
              </span>
              <span className="kpi-delta">
                Baseline:{' '}
                {assumptions ? `${assumptions.baseline_avg_decision_sec}s` : '—'}
              </span>
            </div>
          </div>

          <div className="split-workspace">
            <section className="card">
              <div className="card-header">
                <div>
                  <h2 className="card-title">Editable Pilot Assumptions (Illustrative)</h2>
                  <p className="card-subtitle">
                    {business?.note ?? 'Update parameters and recompute via PUT /api/business/assumptions'}
                  </p>
                </div>
                <button
                  type="button"
                  className="btn btn-primary btn-sm"
                  onClick={handleSaveAssumptions}
                  disabled={savingAssumptions || !assumptions}
                >
                  {savingAssumptions ? (
                    <Loader2 size={12} className="spinner" />
                  ) : (
                    <Save size={12} />
                  )}
                  Recompute ROI
                </button>
              </div>
              <div className="card-body">
                {assumptions ? (
                  <div className="form-grid">
                    {(
                      [
                        ['monthly_applications', 'Monthly Applications', 1000],
                        ['avg_fraud_loss_inr', 'Avg Fraud Loss (INR)', 500],
                        ['manual_review_cost_inr', 'Manual Review Cost (INR)', 10],
                        ['false_reject_lost_ltv_inr', 'False Reject Lost LTV (INR)', 100],
                        ['baseline_manual_review_rate', 'Baseline Review Rate (0-1)', 0.01],
                        ['baseline_fraud_catch_rate', 'Baseline Catch Rate (0-1)', 0.01],
                        ['baseline_false_reject_rate', 'Baseline FRR (0-1)', 0.005],
                        ['baseline_avg_decision_sec', 'Baseline Decision Sec', 10],
                      ] as Array<[keyof BusinessAssumptions, string, number]>
                    ).map(([key, label, step]) => (
                      <div key={key} className="form-field">
                        <label className="field-label">{label}</label>
                        <input
                          type="number"
                          step={step}
                          className="input mono"
                          value={Number(assumptions[key])}
                          onChange={(e) =>
                            setAssumptions((prev) =>
                              prev ? { ...prev, [key]: Number(e.target.value) || 0 } : prev
                            )
                          }
                        />
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="empty-state">Loading assumptions...</div>
                )}
              </div>
            </section>

            <section className="card">
              <div className="card-header">
                <h2 className="card-title">Baseline vs SentinelKYC Operational Comparison</h2>
              </div>
              <div className="card-body">
                {business ? (
                  <table className="data-table">
                    <thead>
                      <tr>
                        <th>KPI Metric</th>
                        <th>Baseline</th>
                        <th>SentinelKYC</th>
                        <th>Delta</th>
                      </tr>
                    </thead>
                    <tbody>
                      {Object.keys(business.baseline).map((key) => {
                        const baseVal = business.baseline[key] ?? 0;
                        const sentVal = business.sentinel_system[key] ?? 0;
                        const diff = sentVal - baseVal;
                        return (
                          <tr key={key}>
                            <td className="mono">{key}</td>
                            <td className="mono">{baseVal.toLocaleString('en-IN', { maximumFractionDigits: 3 })}</td>
                            <td className="mono" style={{ color: 'var(--text-bright)' }}>
                              {sentVal.toLocaleString('en-IN', { maximumFractionDigits: 3 })}
                            </td>
                            <td className="mono" style={{ color: '#38bdf8' }}>
                              {diff >= 0 ? '+' : ''}
                              {diff.toLocaleString('en-IN', { maximumFractionDigits: 3 })}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                ) : (
                  <div className="empty-state">Loading business comparison...</div>
                )}
              </div>
            </section>
          </div>
        </div>
      )}

      {/* 2. Model Card & Regulatory */}
      {subTab === 'model_card' && (
        <section className="card">
          <div className="card-header">
            <div>
              <h2 className="card-title">
                <Landmark size={15} color="#38bdf8" />
                {modelCard?.model_name ?? 'SentinelKYC Risk Fusion Model Card'}
              </h2>
              <p className="card-subtitle">
                Version {modelCard?.model_version ?? '—'} • Detector Mode: {modelCard?.detector_mode ?? '—'}
              </p>
            </div>
          </div>
          <div className="card-body">
            {modelCard ? (
              <div className="split-workspace">
                <div>
                  <div className="section-heading" style={{ marginTop: 0 }}>
                    Purpose &amp; Architecture
                  </div>
                  <p style={{ fontSize: 12.5, color: 'var(--text-primary)' }}>
                    {modelCard.purpose}
                  </p>
                  <p style={{ fontSize: 12, color: 'var(--text-secondary)' }}>
                    <strong>Architecture:</strong> {modelCard.architecture}
                  </p>
                  <p style={{ fontSize: 12, color: 'var(--text-secondary)' }}>
                    <strong>Training Data:</strong> {modelCard.training_data_summary}
                  </p>

                  <div className="banner-alert banner-info" style={{ marginTop: 12 }}>
                    <span>
                      <strong>Regulatory Context (RBI V-CIP / DPDP):</strong>{' '}
                      {modelCard.regulatory_context_note}
                    </span>
                  </div>
                </div>

                <div>
                  <div className="section-heading" style={{ marginTop: 0 }}>
                    Known Limits
                  </div>
                  <ul style={{ paddingLeft: 18, fontSize: 12, color: 'var(--text-secondary)' }}>
                    {modelCard.known_limits.map((item, i) => (
                      <li key={i}>{item}</li>
                    ))}
                  </ul>

                  <div className="section-heading">Documented Failure Modes</div>
                  <ul style={{ paddingLeft: 18, fontSize: 12, color: '#fca5a5' }}>
                    {modelCard.failure_modes.map((item, i) => (
                      <li key={i}>{item}</li>
                    ))}
                  </ul>

                  <div className="section-heading">Ethical &amp; Privacy Controls</div>
                  <ul style={{ paddingLeft: 18, fontSize: 12, color: '#6ee7b7' }}>
                    {modelCard.ethical_and_privacy_notes.map((item, i) => (
                      <li key={i}>{item}</li>
                    ))}
                  </ul>
                </div>
              </div>
            ) : (
              <div className="empty-state">Loading model card...</div>
            )}
          </div>
        </section>
      )}

      {/* 3. Hash-Chained Audit Log */}
      {subTab === 'audit' && (
        <section className="card">
          <div className="card-header">
            <div>
              <h2 className="card-title">
                <KeyRound size={15} color="#38bdf8" />
                Immutable Hash-Chained Audit Trail
              </h2>
              <p className="card-subtitle">
                Cryptographic payload hashes for every screening, feedback, maker-checker, policy, and retrain event
              </p>
            </div>
            <div style={{ display: 'flex', gap: 6 }}>
              <input
                className="input mono"
                style={{ width: 200 }}
                placeholder="Filter by entity_id..."
                value={entityFilter}
                onChange={(e) => setEntityFilter(e.target.value)}
              />
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={handleSearchAudit}
              >
                Filter
              </button>
            </div>
          </div>
          <div className="table-scroll" style={{ maxHeight: 540 }}>
            <table className="data-table">
              <thead>
                <tr>
                  <th>Timestamp</th>
                  <th>Event</th>
                  <th>Actor / Role</th>
                  <th>Entity</th>
                  <th>Payload Hash</th>
                  <th>Summary</th>
                </tr>
              </thead>
              <tbody>
                {auditLogs.map((entry) => (
                  <tr key={entry.log_id}>
                    <td className="mono" style={{ fontSize: 11 }}>
                      {new Date(entry.timestamp).toLocaleString()}
                    </td>
                    <td>
                      <span className="badge badge-cyan">{entry.event_type}</span>
                    </td>
                    <td className="mono" style={{ fontSize: 11 }}>
                      {entry.actor_id} ({entry.actor_role})
                    </td>
                    <td className="mono" style={{ fontSize: 11 }}>
                      {entry.entity_type}:{entry.entity_id}
                    </td>
                    <td className="mono" style={{ fontSize: 10.5, color: 'var(--text-muted)' }}>
                      {entry.payload_hash.slice(0, 14)}...
                    </td>
                    <td style={{ fontSize: 12 }}>{entry.summary}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {/* 4. Webhooks & Retention */}
      {subTab === 'webhooks_privacy' && (
        <div className="split-workspace">
          <section className="card">
            <div className="card-header">
              <div>
                <h2 className="card-title">
                  <Webhook size={15} color="#38bdf8" />
                  Outbound Risk Event Webhooks
                </h2>
                <p className="card-subtitle">
                  Dispatch signed alerts on rejection, cluster detection &amp; drift alerts
                </p>
              </div>
            </div>
            <div className="card-body">
              <div className="form-grid" style={{ marginBottom: 10 }}>
                <div className="form-field full-span">
                  <label className="field-label">Endpoint URL</label>
                  <input
                    className="input mono"
                    value={newWebhookUrl}
                    onChange={(e) => setNewWebhookUrl(e.target.value)}
                  />
                </div>
                <div className="form-field full-span">
                  <label className="field-label">Subscribed Events (comma-separated)</label>
                  <input
                    className="input mono"
                    value={newWebhookEvents}
                    onChange={(e) => setNewWebhookEvents(e.target.value)}
                  />
                </div>
              </div>
              <button
                type="button"
                className="btn btn-primary btn-sm"
                style={{ marginBottom: 12 }}
                onClick={handleAddWebhook}
              >
                <Plus size={12} />
                Register Webhook
              </button>

              <table className="data-table">
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>URL</th>
                    <th>Events</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {webhooks.map((w) => (
                    <tr key={w.webhook_id}>
                      <td className="mono">{w.webhook_id}</td>
                      <td className="mono" style={{ fontSize: 11 }}>{w.url}</td>
                      <td className="mono" style={{ fontSize: 11 }}>{w.events.join(', ')}</td>
                      <td>
                        <button
                          type="button"
                          className="btn btn-reject btn-sm"
                          onClick={() => handleDeleteWebhook(w.webhook_id)}
                        >
                          <Trash2 size={11} />
                        </button>
                      </td>
                    </tr>
                  ))}
                  {webhooks.length === 0 && (
                    <tr>
                      <td colSpan={4} style={{ textAlign: 'center', color: 'var(--text-muted)' }}>
                        No webhooks configured.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </section>

          <section className="card">
            <div className="card-header">
              <div>
                <h2 className="card-title">
                  <Lock size={15} color="#10b981" />
                  Privacy &amp; Data Retention Policy (DPDP Aligned)
                </h2>
                <p className="card-subtitle">
                  Controls raw PII TTL, audit log retention &amp; default masking
                </p>
              </div>
            </div>
            <div className="card-body">
              {retention ? (
                <>
                  <div className="form-grid" style={{ marginBottom: 12 }}>
                    <div className="form-field">
                      <label className="field-label">Raw PII Retention (Days)</label>
                      <input
                        type="number"
                        min={1}
                        className="input mono"
                        value={retention.raw_pii_retention_days}
                        onChange={(e) =>
                          setRetention((prev) =>
                            prev
                              ? {
                                  ...prev,
                                  raw_pii_retention_days: Math.max(1, Number(e.target.value) || 1),
                                }
                              : prev
                          )
                        }
                      />
                    </div>
                    <div className="form-field">
                      <label className="field-label">Audit Log Retention (Days)</label>
                      <input
                        type="number"
                        min={1}
                        className="input mono"
                        value={retention.audit_log_retention_days}
                        onChange={(e) =>
                          setRetention((prev) =>
                            prev
                              ? {
                                  ...prev,
                                  audit_log_retention_days: Math.max(
                                    1,
                                    Number(e.target.value) || 1
                                  ),
                                }
                              : prev
                          )
                        }
                      />
                    </div>
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginBottom: 14 }}>
                    <label style={{ display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer' }}>
                      <input
                        type="checkbox"
                        checked={retention.mask_pii_in_ui}
                        onChange={(e) =>
                          setRetention((prev) =>
                            prev ? { ...prev, mask_pii_in_ui: e.target.checked } : prev
                          )
                        }
                      />
                      Mask PII in UI responses by default
                    </label>
                    <label style={{ display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer' }}>
                      <input
                        type="checkbox"
                        checked={retention.mask_pii_in_logs}
                        onChange={(e) =>
                          setRetention((prev) =>
                            prev ? { ...prev, mask_pii_in_logs: e.target.checked } : prev
                          )
                        }
                      />
                      Redact PII in server logs &amp; audit exports
                    </label>
                  </div>

                  <button
                    type="button"
                    className="btn btn-primary btn-sm"
                    onClick={handleSaveRetention}
                    disabled={savingRetention}
                  >
                    {savingRetention ? (
                      <Loader2 size={12} className="spinner" />
                    ) : (
                      <Save size={12} />
                    )}
                    Save Retention Config
                  </button>
                </>
              ) : (
                <div className="empty-state">Loading retention settings...</div>
              )}
            </div>
          </section>
        </div>
      )}
    </div>
  );
}
