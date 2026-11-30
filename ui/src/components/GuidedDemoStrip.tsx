import { Play, RefreshCw, Terminal } from 'lucide-react';
import { useCallback, useEffect, useState } from 'react';
import { getDemoScenarios } from '../api/client';
import type { DemoScenario } from '../types';
import { formatProductLabel } from './RiskBadges';

interface GuidedDemoStripProps {
  activeScenarioId: string | null;
  runningScenarioId: string | null;
  onRunScenario: (scenarioId: string) => void;
}

export function GuidedDemoStrip({
  activeScenarioId,
  runningScenarioId,
  onRunScenario,
}: GuidedDemoStripProps) {
  const [scenarios, setScenarios] = useState<DemoScenario[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadScenarios = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const list = await getDemoScenarios();
      setScenarios(list);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to load guided demo scenarios');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadScenarios();
  }, [loadScenarios]);

  return (
    <section className="card demo-strip" data-testid="guided-demo-strip">
      <div className="card-header">
        <div>
          <h2 className="card-title">
            <Terminal size={15} color="#38bdf8" />
            Live Threat &amp; Verification Scenarios (3 Benchmarks)
          </h2>
          <p className="card-subtitle">
            Executes live R1-R4 detection, graph velocity, calibrated fusion &amp; exact coalition Shapley via POST /api/demo/run/&#123;scenario_id&#125;
          </p>
        </div>

        <button
          type="button"
          className="btn btn-secondary btn-sm"
          onClick={loadScenarios}
          disabled={loading}
        >
          <RefreshCw size={12} className={loading ? 'spinner' : ''} />
          Reload
        </button>
      </div>

      <div className="card-body">
        {error && (
          <div className="banner-alert banner-error" style={{ marginBottom: 0 }}>
            <span>{error}</span>
          </div>
        )}

        {loading && scenarios.length === 0 && (
          <div className="empty-state" style={{ padding: 14 }}>
            <RefreshCw size={18} className="spinner" />
            <span>Loading telemetry scenarios...</span>
          </div>
        )}

        {scenarios.length > 0 && (
          <div className="demo-grid">
            {scenarios.map((sc, idx) => {
              const isRunning = runningScenarioId === sc.scenario_id;
              const isActive = activeScenarioId === sc.scenario_id;
              const bandClass =
                sc.expected_risk_band === 'low'
                  ? 'badge-low'
                  : sc.expected_risk_band === 'medium'
                    ? 'badge-medium'
                    : 'badge-high';

              return (
                <button
                  key={sc.scenario_id}
                  type="button"
                  data-testid={`demo-scenario-btn-${sc.scenario_id}`}
                  className={`demo-btn demo-card ${isActive ? 'active' : ''}`}
                  onClick={() => onRunScenario(sc.scenario_id)}
                  disabled={runningScenarioId !== null}
                >
                  <div className="demo-btn-top">
                    <span className="demo-btn-title">
                      0{idx + 1} / {sc.title}
                    </span>
                    <span className={`badge ${bandClass}`}>
                      {sc.expected_risk_band} risk
                    </span>
                  </div>

                  <p className="demo-btn-desc">{sc.description}</p>

                  <div className="demo-highlights">
                    <span className="tag-chip">{formatProductLabel(sc.product_type)}</span>
                    {sc.highlights.slice(0, 2).map((h, i) => (
                      <span key={i} className="tag-chip">
                        {h}
                      </span>
                    ))}
                  </div>

                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 5,
                      fontSize: 11,
                      fontWeight: 700,
                      color: '#38bdf8',
                      marginTop: 'auto',
                      fontFamily: 'var(--font-mono)',
                      textTransform: 'uppercase',
                      letterSpacing: '0.04em',
                    }}
                  >
                    <Play size={11} />
                    {isRunning ? 'Executing Pipeline...' : 'Execute Live Screening'}
                  </div>
                </button>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
