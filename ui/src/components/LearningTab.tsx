import {
  Activity,
  AlertTriangle,
  ArrowRight,
  Award,
  Loader2,
  RefreshCw,
  ShieldAlert,
  TrendingUp,
} from 'lucide-react';
import { useCallback, useEffect, useState } from 'react';
import {
  getFairnessDrift,
  getLearningMetrics,
  retrainModel,
} from '../api/client';
import type {
  FairnessDriftResponse,
  LearningMetrics,
  RetrainResponse,
  UserRole,
} from '../types';

interface LearningTabProps {
  activeRole: UserRole;
  onModelPromoted: () => void;
}

export function LearningTab({ activeRole, onModelPromoted }: LearningTabProps) {
  const [learning, setLearning] = useState<LearningMetrics | null>(null);
  const [drift, setDrift] = useState<FairnessDriftResponse | null>(null);
  const [retrainResult, setRetrainResult] = useState<RetrainResponse | null>(null);

  const [loading, setLoading] = useState(true);
  const [retraining, setRetraining] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [segmentAxisFilter, setSegmentAxisFilter] = useState<
    'all' | 'lighting' | 'device_class' | 'region'
  >('all');

  const fetchAll = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const [lm, fd] = await Promise.all([
        getLearningMetrics(),
        getFairnessDrift(),
      ]);
      setLearning(lm);
      setDrift(fd);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Unable to load learning & fairness telemetry'
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchAll();
  }, [fetchAll]);

  const handleRetrain = async () => {
    setRetraining(true);
    setError(null);
    try {
      const res = await retrainModel(activeRole);
      setRetrainResult(res);
      await fetchAll();
      if (res.promoted) {
        onModelPromoted();
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Retraining pipeline failed');
    } finally {
      setRetraining(false);
    }
  };

  const filteredSegments = (drift?.segments ?? []).filter(
    (s) => segmentAxisFilter === 'all' || s.segment_axis === segmentAxisFilter
  );

  const aucDelta = learning
    ? learning.after_metrics.auc - learning.before_metrics.auc
    : 0;

  return (
    <div data-testid="learning-workspace">
      {error && (
        <div className="banner-alert banner-error" role="alert">
          <span>{error}</span>
        </div>
      )}

      {/* Top KPI Strip */}
      <div className="kpi-grid">
        <div className="kpi-tile">
          <span className="kpi-label">Active Champion Version</span>
          <span className="kpi-value" style={{ color: '#38bdf8' }}>
            {learning?.current_model_version ?? '—'}
          </span>
          <span className="kpi-delta">
            {learning?.champion_promoted ? 'Challenger promoted' : 'Baseline active'}
          </span>
        </div>
        <div className="kpi-tile">
          <span className="kpi-label">Champion ROC-AUC</span>
          <span className="kpi-value" style={{ color: '#34d399' }}>
            {learning ? learning.champion_auc.toFixed(4) : '—'}
          </span>
          <span className="kpi-delta">
            Delta vs Before: {aucDelta >= 0 ? '+' : ''}
            {aucDelta.toFixed(4)}
          </span>
        </div>
        <div className="kpi-tile">
          <span className="kpi-label">Analyst Feedback / Overrides</span>
          <span className="kpi-value">
            {learning
              ? `${learning.total_feedback_count} / ${learning.override_count}`
              : '—'}
          </span>
          <span className="kpi-delta">Labeled cases / Agent overrides</span>
        </div>
        <div className="kpi-tile">
          <span className="kpi-label">Score Drift (Mean p_fraud)</span>
          <span className="kpi-value">
            {drift ? `${(drift.current_mean_p_fraud * 100).toFixed(1)}%` : '—'}
          </span>
          <span className="kpi-delta">
            Baseline:{' '}
            {drift ? `${(drift.baseline_mean_p_fraud * 100).toFixed(1)}%` : '—'}
          </span>
        </div>
      </div>

      <div className="split-workspace">
        {/* Left: Champion/Challenger Learning Loop */}
        <section className="card">
          <div className="card-header">
            <div>
              <h2 className="card-title">
                <TrendingUp size={15} color="#38bdf8" />
                Champion / Challenger Feedback Learning Loop
              </h2>
              <p className="card-subtitle">
                Retrains fusion + calibration on analyst ground truth &amp; promotes only if challenger AUC improves
              </p>
            </div>
            <div style={{ display: 'flex', gap: 6 }}>
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={fetchAll}
                disabled={loading}
              >
                <RefreshCw size={12} className={loading ? 'spinner' : ''} />
              </button>
              <button
                type="button"
                className="btn btn-primary btn-sm"
                data-testid="retrain-btn"
                onClick={handleRetrain}
                disabled={retraining}
              >
                {retraining ? (
                  <>
                    <Loader2 size={12} className="spinner" />
                    Retraining...
                  </>
                ) : (
                  <>
                    <Award size={12} />
                    Retrain &amp; Evaluate Challenger
                  </>
                )}
              </button>
            </div>
          </div>

          <div className="card-body">
            {retrainResult && (
              <div
                className={`banner-alert ${retrainResult.promoted ? 'banner-success' : 'banner-info'}`}
                style={{ marginBottom: 12 }}
              >
                <span>
                  <strong>
                    {retrainResult.promoted
                      ? `Promoted ${retrainResult.candidate_version}`
                      : `Retained ${retrainResult.champion_version}`}
                    :
                  </strong>{' '}
                  {retrainResult.reason}
                </span>
              </div>
            )}

            {learning ? (
              <>
                <div className="section-heading" style={{ marginTop: 0 }}>
                  Before vs After Champion Evaluation Matrix
                </div>
                <table className="data-table" style={{ marginBottom: 14 }}>
                  <thead>
                    <tr>
                      <th>Metric</th>
                      <th>Before ({learning.before_metrics.model_version})</th>
                      <th>After ({learning.after_metrics.model_version})</th>
                      <th>Delta</th>
                    </tr>
                  </thead>
                  <tbody>
                    {(
                      [
                        ['ROC-AUC', learning.before_metrics.auc, learning.after_metrics.auc],
                        [
                          'Precision',
                          learning.before_metrics.precision,
                          learning.after_metrics.precision,
                        ],
                        [
                          'Recall',
                          learning.before_metrics.recall,
                          learning.after_metrics.recall,
                        ],
                        [
                          'False Reject Rate',
                          learning.before_metrics.false_reject_rate,
                          learning.after_metrics.false_reject_rate,
                        ],
                        [
                          'Accuracy',
                          learning.before_metrics.accuracy,
                          learning.after_metrics.accuracy,
                        ],
                      ] as Array<[string, number, number]>
                    ).map(([label, beforeVal, afterVal]) => {
                      const diff = afterVal - beforeVal;
                      const isFrr = label === 'False Reject Rate';
                      const good = isFrr ? diff <= 0 : diff >= 0;
                      return (
                        <tr key={label}>
                          <td style={{ fontWeight: 600 }}>{label}</td>
                          <td className="mono">{(beforeVal * 100).toFixed(2)}%</td>
                          <td className="mono" style={{ color: 'var(--text-bright)' }}>
                            {(afterVal * 100).toFixed(2)}%
                          </td>
                          <td
                            className="mono"
                            style={{ color: good ? '#34d399' : '#f87171' }}
                          >
                            {diff >= 0 ? '+' : ''}
                            {(diff * 100).toFixed(2)}%
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>

                {/* Example Shifted Case */}
                {learning.example_shifted_case && (
                  <div
                    className="card-elevated"
                    style={{ padding: 11, marginBottom: 14 }}
                  >
                    <div className="micro-label" style={{ marginBottom: 5 }}>
                      Shifted Mule-Ring Case Proof (Feedback + Retrain Impact)
                    </div>
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        flexWrap: 'wrap',
                        gap: 10,
                        fontSize: 12,
                      }}
                    >
                      <span className="mono" style={{ fontWeight: 700, color: 'var(--accent-sky)' }}>
                        {String(learning.example_shifted_case.case_id ?? 'case_ring_peer')}
                      </span>
                      {typeof learning.example_shifted_case.before_p_fraud === 'number' && (
                        <span className="badge badge-medium">
                          Before: {(learning.example_shifted_case.before_p_fraud * 100).toFixed(1)}%
                        </span>
                      )}
                      <ArrowRight size={13} color="#94a3b8" />
                      {typeof learning.example_shifted_case.after_p_fraud === 'number' && (
                        <span className="badge badge-high">
                          After: {(learning.example_shifted_case.after_p_fraud * 100).toFixed(1)}%
                        </span>
                      )}
                      {learning.example_shifted_case.before_action &&
                        learning.example_shifted_case.after_action && (
                          <span className="mono" style={{ fontSize: 11, color: 'var(--text-secondary)' }}>
                            {String(learning.example_shifted_case.before_action)} →{' '}
                            {String(learning.example_shifted_case.after_action)}
                          </span>
                        )}
                    </div>
                    {learning.example_shifted_case.reason && (
                      <div style={{ fontSize: 11.5, color: 'var(--text-secondary)', marginTop: 5 }}>
                        {String(learning.example_shifted_case.reason)}
                      </div>
                    )}
                  </div>
                )}

                {/* Evaluation History */}
                <div className="section-heading">Model Evaluation History</div>
                <div className="table-scroll" style={{ maxHeight: 200 }}>
                  <table className="data-table">
                    <thead>
                      <tr>
                        <th>Version</th>
                        <th>AUC</th>
                        <th>Recall</th>
                        <th>FRR</th>
                        <th>Samples</th>
                      </tr>
                    </thead>
                    <tbody>
                      {learning.history.map((h, i) => (
                        <tr key={`${h.model_version}-${i}`}>
                          <td className="mono">{h.model_version}</td>
                          <td className="mono">{h.auc.toFixed(4)}</td>
                          <td className="mono">{(h.recall * 100).toFixed(1)}%</td>
                          <td className="mono">{(h.false_reject_rate * 100).toFixed(2)}%</td>
                          <td className="mono">{h.eval_sample_count}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </>
            ) : (
              <div className="empty-state">
                <Loader2 size={22} className="spinner" color="#38bdf8" />
                <span>Loading model learning metrics...</span>
              </div>
            )}
          </div>
        </section>

        {/* Right: Fairness & Drift Monitor */}
        <section className="card">
          <div className="card-header">
            <div>
              <h2 className="card-title">
                <Activity size={15} color="#f59e0b" />
                Fairness &amp; Score Drift Telemetry
              </h2>
              <p className="card-subtitle">
                Monitors FRR disparity across lighting, device class &amp; region segments
              </p>
            </div>
          </div>

          <div className="card-body">
            {/* Active Drift / Fairness Alerts */}
            <div className="section-heading" style={{ marginTop: 0 }}>
              <ShieldAlert size={13} color="#f59e0b" />
              Active Drift &amp; Fairness Alerts ({drift?.alerts.length ?? 0})
            </div>

            {drift && drift.alerts.length > 0 ? (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 7, marginBottom: 14 }}>
                {drift.alerts.map((al) => (
                  <div
                    key={al.alert_id}
                    className={`banner-alert ${
                      al.severity === 'critical'
                        ? 'banner-error'
                        : al.severity === 'warning'
                          ? 'banner-warn'
                          : 'banner-info'
                    }`}
                    style={{ marginBottom: 0 }}
                  >
                    <span>
                      <AlertTriangle
                        size={13}
                        style={{ verticalAlign: 'text-bottom', marginRight: 5 }}
                      />
                      <strong className="mono">[{al.alert_type}]</strong> {al.message}
                    </span>
                    <span className="mono" style={{ fontSize: 11 }}>
                      {al.metric_value.toFixed(3)} / {al.threshold.toFixed(3)}
                    </span>
                  </div>
                ))}
              </div>
            ) : (
              <div className="banner-alert banner-success" style={{ marginBottom: 14 }}>
                <span>No score drift, fraud spike, or segment fairness gap alerts active.</span>
              </div>
            )}

            {/* Segment Axis Filter */}
            <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: 10 }}>
              {(['all', 'lighting', 'device_class', 'region'] as const).map((axis) => (
                <button
                  key={axis}
                  type="button"
                  className={`toggle-pill ${segmentAxisFilter === axis ? 'active-cyan' : ''}`}
                  onClick={() => setSegmentAxisFilter(axis)}
                >
                  {axis === 'all' ? 'All Axes' : axis}
                </button>
              ))}
            </div>

            <div className="table-scroll" style={{ maxHeight: 360 }}>
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Axis</th>
                    <th>Segment</th>
                    <th>Samples</th>
                    <th>FRR</th>
                    <th>Approval</th>
                    <th>Mean p(fraud)</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredSegments.map((seg) => (
                    <tr key={`${seg.segment_axis}-${seg.segment_value}`}>
                      <td className="mono" style={{ color: 'var(--text-muted)' }}>
                        {seg.segment_axis}
                      </td>
                      <td className="mono" style={{ fontWeight: 600 }}>
                        {seg.segment_value}
                      </td>
                      <td className="mono">{seg.sample_count}</td>
                      <td className="mono">{(seg.false_reject_rate * 100).toFixed(1)}%</td>
                      <td className="mono">{(seg.approval_rate * 100).toFixed(1)}%</td>
                      <td className="mono">{(seg.avg_p_fraud * 100).toFixed(1)}%</td>
                      <td>
                        <span className={`badge ${seg.alert ? 'badge-high' : 'badge-low'}`}>
                          {seg.alert ? 'GAP ALERT' : 'NOMINAL'}
                        </span>
                      </td>
                    </tr>
                  ))}
                  {filteredSegments.length === 0 && (
                    <tr>
                      <td colSpan={7} style={{ textAlign: 'center', color: 'var(--text-muted)' }}>
                        No segment metrics available.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
