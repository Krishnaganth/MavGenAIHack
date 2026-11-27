import {
  AlertTriangle,
  CheckCircle2,
  ClipboardList,
  Shield,
  ShieldAlert,
  UserCheck,
} from 'lucide-react';
import type { NavTab, SystemStatus, UserRole } from '../types';

interface RoleOption {
  id: UserRole;
  label: string;
  enabledInPhase2: boolean;
}

/**
 * Designed for smooth extension in Phase 3/4 (Fraud Risk Manager, Compliance Auditor, Model Risk).
 */
export const ROLE_REGISTRY: RoleOption[] = [
  { id: 'applicant', label: 'Applicant', enabledInPhase2: true },
  { id: 'kyc_analyst', label: 'KYC Analyst', enabledInPhase2: true },
  { id: 'fraud_risk_manager', label: 'Fraud Risk Manager (Phase 3/4)', enabledInPhase2: false },
  { id: 'compliance_auditor', label: 'Compliance Auditor (Phase 3/4)', enabledInPhase2: false },
  { id: 'model_risk', label: 'Model Risk (Phase 3/4)', enabledInPhase2: false },
];

interface HeaderProps {
  systemStatus: SystemStatus | null;
  statusError: string | null;
  activeRole: UserRole;
  onRoleChange: (role: UserRole) => void;
  activeTab: NavTab;
  onTabChange: (tab: NavTab) => void;
}

export function Header({
  systemStatus,
  statusError,
  activeRole,
  onRoleChange,
  activeTab,
  onTabChange,
}: HeaderProps) {
  const isHeuristicMode =
    systemStatus?.heuristic_mode === true ||
    systemStatus?.detector_mode === 'heuristic_only';

  const activePolicySummary = systemStatus?.active_policies
    ? Object.entries(systemStatus.active_policies)
        .map(([k, v]) => `${k.replace('_account', '')}:${v}`)
        .join(' | ')
    : 'policy:loading';

  return (
    <header className="top-header">
      <div className="header-inner">
        <div className="brand-group">
          <div className="brand-icon" aria-hidden="true">
            <Shield size={20} />
          </div>
          <div>
            <h1 className="brand-title">
              SentinelKYC
              <span className="pill pill-synthetic" data-testid="synthetic-badge">
                SYNTHETIC PILOT PROTOTYPE — MOCK IDS ONLY
              </span>
            </h1>
            <div className="brand-subtitle">
              Agentic Deepfake &amp; Synthetic Identity Defense for BFSI Onboarding
            </div>
          </div>
        </div>

        <div className="header-badges">
          {systemStatus ? (
            <>
              {isHeuristicMode ? (
                <span
                  className="pill pill-heuristic-warn"
                  data-testid="heuristic-mode-badge"
                  title="Pretrained ONNX models unavailable; local heuristic fallback active"
                >
                  <AlertTriangle size={14} />
                  Heuristic Mode
                </span>
              ) : (
                <span
                  className="pill pill-pretrained-ok"
                  data-testid="detector-mode-badge"
                  title="Pretrained ONNX models + local heuristic fusion active"
                >
                  <CheckCircle2 size={14} />
                  {systemStatus.detector_mode}
                </span>
              )}

              <span className="pill pill-version" title="Active Fusion Model Version">
                Model: {systemStatus.active_model_version}
              </span>
              <span className="pill pill-version" title="Active Product Policies">
                {activePolicySummary}
              </span>
            </>
          ) : (
            <span className="pill pill-version">
              {statusError ? 'Backend Offline' : 'Checking System Status...'}
            </span>
          )}

          <div className="role-switcher-box">
            <label htmlFor="role-switcher" className="role-note">
              Role:
            </label>
            <select
              id="role-switcher"
              data-testid="role-switcher"
              className="role-select"
              value={activeRole}
              onChange={(e) => onRoleChange(e.target.value as UserRole)}
            >
              {ROLE_REGISTRY.filter((r) => r.enabledInPhase2).map((role) => (
                <option key={role.id} value={role.id}>
                  {role.label}
                </option>
              ))}
            </select>
            <span className="role-note" title="Role switcher has no authentication in this pilot prototype">
              Demo Role Switcher (No Authentication)
            </span>
          </div>
        </div>
      </div>

      <nav className="nav-bar" aria-label="Primary Navigation">
        <div className="nav-inner">
          <div className="nav-tabs" role="tablist">
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'onboarding'}
              data-testid="tab-onboarding"
              className={`nav-tab ${activeTab === 'onboarding' ? 'active' : ''}`}
              onClick={() => onTabChange('onboarding')}
            >
              <UserCheck size={16} />
              Onboarding &amp; Demo
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'analyst_queue'}
              data-testid="tab-analyst-queue"
              className={`nav-tab ${activeTab === 'analyst_queue' ? 'active' : ''}`}
              onClick={() => onTabChange('analyst_queue')}
            >
              <ClipboardList size={16} />
              Analyst Queue
              {systemStatus && (
                <span className="badge badge-neutral" style={{ marginLeft: 4 }}>
                  {systemStatus.pending_cases} pending
                </span>
              )}
            </button>
          </div>

          <div className="telemetry-mini">
            {systemStatus && (
              <>
                <span>
                  <ShieldAlert size={13} style={{ verticalAlign: 'text-bottom', marginRight: 4 }} />
                  Cases: <strong>{systemStatus.total_cases}</strong>
                </span>
                <span>
                  Avg Latency: <strong>{systemStatus.avg_latency_ms.toFixed(0)} ms</strong>
                </span>
                <span>
                  PII Masking: <strong>{systemStatus.pii_masking_enabled ? 'Default ON' : 'Configured'}</strong>
                </span>
              </>
            )}
          </div>
        </div>
      </nav>
    </header>
  );
}
