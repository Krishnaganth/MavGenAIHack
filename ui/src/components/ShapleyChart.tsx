import type { SignalAttribution } from '../types';

interface ShapleyChartProps {
  attributions: SignalAttribution[];
}

export function ShapleyChart({ attributions }: ShapleyChartProps) {
  if (!attributions || attributions.length === 0) {
    return (
      <div className="empty-state" style={{ padding: '14px' }}>
        No Shapley signal attributions available for this decision.
      </div>
    );
  }

  const maxAbs = Math.max(
    0.05,
    ...attributions.map((item) => Math.abs(item.shapley_value))
  );

  const sorted = [...attributions].sort(
    (a, b) => Math.abs(b.shapley_value) - Math.abs(a.shapley_value)
  );

  return (
    <div className="shapley-list" data-testid="shapley-chart">
      {sorted.map((attr, idx) => {
        const val = attr.shapley_value;
        const pctWidth = Math.min(50, (Math.abs(val) / maxAbs) * 48);
        const isRiskIncreasing =
          attr.direction === 'risk_increasing' ||
          (attr.direction !== 'risk_decreasing' && val > 0);
        const isRiskDecreasing =
          attr.direction === 'risk_decreasing' ||
          (attr.direction !== 'risk_increasing' && val < 0);

        const signed = `${val >= 0 ? '+' : ''}${val.toFixed(3)}`;
        const directionLabel = isRiskIncreasing
          ? 'increases_risk'
          : isRiskDecreasing
            ? 'decreases_risk'
            : 'neutral';

        return (
          <div key={`${attr.signal_group}-${attr.feature_name}-${idx}`} className="shapley-row">
            <div className="shapley-top">
              <div
                className="shapley-label"
                title={`${attr.signal_group} (${attr.feature_name})`}
              >
                {attr.signal_group}
              </div>

              <div
                className="diverging-track"
                aria-label={`${attr.signal_group} contribution ${signed}`}
              >
                <div className="diverging-center" />
                {isRiskIncreasing && val !== 0 && (
                  <div
                    className="diverging-bar-pos shapley-bar-fill"
                    style={{ width: `${Math.max(2, pctWidth)}%` }}
                  />
                )}
                {isRiskDecreasing && val !== 0 && (
                  <div
                    className="diverging-bar-neg shapley-bar-fill"
                    style={{ width: `${Math.max(2, pctWidth)}%` }}
                  />
                )}
              </div>

              <div
                className="shapley-val"
                style={{
                  color: isRiskIncreasing
                    ? '#f87171'
                    : isRiskDecreasing
                      ? '#34d399'
                      : '#94a3b8',
                }}
              >
                {signed}
              </div>
            </div>

            <p className="shapley-expl">
              <strong
                style={{
                  textTransform: 'uppercase',
                  fontSize: 9.5,
                  marginRight: 6,
                  color: isRiskIncreasing ? '#fca5a5' : isRiskDecreasing ? '#6ee7b7' : '#94a3b8',
                  fontFamily: 'var(--font-mono)',
                }}
              >
                [{directionLabel}]
              </strong>
              {attr.explanation}
            </p>
          </div>
        );
      })}
    </div>
  );
}
