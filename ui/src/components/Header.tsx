import { SignedIn, UserButton } from '@clerk/clerk-react';
import {
  Activity,
  AlertTriangle,
  ArrowLeft,
  CheckCircle2,
  ClipboardList,
  Crosshair,
  GitBranch,
  KeyRound,
  Landmark,
  ShieldAlert,
  Sliders,
  UserCheck,
} from 'lucide-react';
import type { NavTab, SystemStatus, UserRole } from '../types';
import { SentinelShield } from './SentinelShield';

interface RoleOption {
  id: UserRole;
  label: string;
}

export const ROLE_REGISTRY: RoleOption[] = [
  { id: 'applicant', label: 'Applicant' },
  { id: 'kyc_analyst', label: 'KYC Analyst' },
  { id: 'fraud_risk_manager', label: 'Fraud Risk Manager' },
  { id: 'compliance_auditor', label: 'Compliance Auditor' },
  { id: 'model_risk', label: 'Model Risk' },
];

interface HeaderProps {
  systemStatus: SystemStatus | null;
  statusError: string | null;
  activeRole: UserRole;
  onRoleChange: (role: UserRole) => void;
  activeTab: NavTab;
  onTabChange: (tab: NavTab) => void;
  onBackToLanding: () => void;
  clerkEnabled: boolean;
}

export function Header({
  systemStatus,
  statusError,
  activeRole,
  onRoleChange,
  activeTab,
  onTabChange,
  onBackToLanding,
  clerkEnabled,
}: HeaderProps) {
  const isHeuristicMode =
    systemStatus?.heuristic_mode === true ||
    systemStatus?.detector_mode === 'heuristic_only';

  const activePolicySummary = systemStatus?.active_policies
    ? Object.entries(systemStatus.active_policies)
        .map(([k, v]) => `${k.replace('_account', '')}:${v}`)
        .join(' | ')
    : 'policy:sync';

  return (
    <header className="top-header">
      <div className="header-inner">
        <div className="brand-group">
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            data-testid="back-to-landing-btn"
            onClick={onBackToLanding}
            title="Return to 3D Telemetry Overview"
          >
            <ArrowLeft size={12} />
            3D Overview
          </button>

          <SentinelShield size={34} variant="header" />
          <div>
            <h1 className="brand-title">
              SentinelKYC
              <span className="pill pill-synthetic" data-testid="synthetic-badge">
                ENTERPRISE IDENTITY DEFENSE
              </span>
            </h1>
            <div className="brand-subtitle">
              Real-Time Deepfake, Synthetic Identity &amp; Mule-Ring Telemetry Command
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
                  <AlertTriangle size={12} />
                  Heuristic Mode
                </span>
              ) : (
                <span
                  className="pill pill-pretrained-ok"
                  data-testid="detector-mode-badge"
                  title="Pretrained ONNX models + local heuristic fusion active"
                >
                  <CheckCircle2 size={12} />
                  {systemStatus.detector_mode}
                </span>
              )}

              <span className="pill pill-version" title="Active Fusion Model Version">
                MODEL {systemStatus.active_model_version}
              </span>
              <span className="pill pill-version" title="Active Product Policies">
                {activePolicySummary}
              </span>
              {systemStatus.shadow_mode_enabled && (
                <span className="pill pill-heuristic-warn" title="Policy Shadow Mode Enabled">
                  SHADOW
                </span>
              )}
            </>
          ) : (
            <span className="pill pill-version">
              {statusError ? 'BACKEND OFFLINE' : 'INITIALIZING...'}
            </span>
          )}

          <div className="role-switcher-box">
            <label htmlFor="role-switcher" className="role-note">
              ROLE
            </label>
            <select
              id="role-switcher"
              data-testid="role-switcher"
              className="role-select"
              value={activeRole}
              onChange={(e) => onRoleChange(e.target.value as UserRole)}
            >
              {ROLE_REGISTRY.map((role) => (
                <option key={role.id} value={role.id}>
                  {role.label}
                </option>
              ))}
            </select>
            <span
              className="role-note"
              title="Active RBAC workspace persona"
            >
              Workspace Role
            </span>
          </div>

          {clerkEnabled ? (
            <SignedIn>
              <div className="header-user-btn" data-testid="clerk-user-button">
                <UserButton />
              </div>
            </SignedIn>
          ) : (
            <span
              className="pill pill-sso-ready"
              data-testid="clerk-sso-ready-pill"
              title="Configure VITE_CLERK_PUBLISHABLE_KEY to enforce Clerk SSO sign-in"
            >
              <KeyRound size={11} />
              Clerk SSO Ready
            </span>
          )}
        </div>
      </div>

      <nav className="nav-bar" aria-label="Primary Workspace Navigation">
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
              <UserCheck size={14} />
              Onboarding &amp; Live Screening
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'analyst_queue'}
              data-testid="tab-analyst-queue"
              className={`nav-tab ${activeTab === 'analyst_queue' ? 'active' : ''}`}
              onClick={() => onTabChange('analyst_queue')}
            >
              <ClipboardList size={14} />
              Analyst Triage
              {systemStatus && (
                <span className="badge badge-cyan" style={{ marginLeft: 2 }}>
                  {systemStatus.pending_cases}
                </span>
              )}
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'graph'}
              data-testid="tab-graph"
              className={`nav-tab ${activeTab === 'graph' ? 'active' : ''}`}
              onClick={() => onTabChange('graph')}
            >
              <GitBranch size={14} />
              Entity Link Graph
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'redteam'}
              data-testid="tab-redteam"
              className={`nav-tab ${activeTab === 'redteam' ? 'active' : ''}`}
              onClick={() => onTabChange('redteam')}
            >
              <Crosshair size={14} />
              Red-Team Lab
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'policy'}
              data-testid="tab-policy"
              className={`nav-tab ${activeTab === 'policy' ? 'active' : ''}`}
              onClick={() => onTabChange('policy')}
            >
              <Sliders size={14} />
              Policy Simulator
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'learning'}
              data-testid="tab-learning"
              className={`nav-tab ${activeTab === 'learning' ? 'active' : ''}`}
              onClick={() => onTabChange('learning')}
            >
              <Activity size={14} />
              Learning &amp; Drift
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'governance'}
              data-testid="tab-governance"
              className={`nav-tab ${activeTab === 'governance' ? 'active' : ''}`}
              onClick={() => onTabChange('governance')}
            >
              <Landmark size={14} />
              Governance &amp; ROI
            </button>
          </div>

          <div className="telemetry-mini">
            {systemStatus && (
              <>
                <span>
                  <ShieldAlert size={12} style={{ verticalAlign: 'text-bottom', marginRight: 4 }} />
                  CASES <strong>{systemStatus.total_cases}</strong>
                </span>
                <span>
                  AVG LATENCY <strong>{systemStatus.avg_latency_ms.toFixed(0)}ms</strong>
                </span>
                <span>
                  PII{' '}
                  <strong>{systemStatus.pii_masking_enabled ? 'MASKED' : 'OPEN'}</strong>
                </span>
              </>
            )}
          </div>
        </div>
      </nav>
    </header>
  );
}
