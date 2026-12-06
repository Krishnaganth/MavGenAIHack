import { SignIn, SignUp, useAuth } from '@clerk/react';
import { AlertTriangle, X } from 'lucide-react';
import { useCallback, useEffect, useState } from 'react';
import {
  getSystemStatus,
  setActiveUserRole,
  setAuthTokenProvider,
} from './api/client';
import { AnalystQueueTab } from './components/AnalystQueueTab';
import { GovernanceTab } from './components/GovernanceTab';
import { GraphTab } from './components/GraphTab';
import { Header } from './components/Header';
import { Landing3D } from './components/Landing3D';
import { LearningTab } from './components/LearningTab';
import { OnboardingTab } from './components/OnboardingTab';
import { PolicyTab } from './components/PolicyTab';
import { RedTeamTab } from './components/RedTeamTab';
import { SentinelShield } from './components/SentinelShield';
import type { NavTab, SystemStatus, UserRole } from './types';

interface AppProps {
  clerkEnabled?: boolean;
}

interface ClerkTokenSyncProps {
  onSignedInChange: (signedIn: boolean) => void;
}

function ClerkTokenSync({ onSignedInChange }: ClerkTokenSyncProps) {
  const { isLoaded, isSignedIn, getToken } = useAuth();

  useEffect(() => {
    if (!isLoaded) return;
    const signedIn = Boolean(isSignedIn);
    onSignedInChange(signedIn);
    if (signedIn) {
      setAuthTokenProvider(() => getToken());
    } else {
      setAuthTokenProvider(null);
    }
    return () => {
      setAuthTokenProvider(null);
    };
  }, [isLoaded, isSignedIn, getToken, onSignedInChange]);

  return null;
}

function getInitialView(clerkEnabled: boolean): 'landing' | 'console' {
  if (typeof window === 'undefined') return 'landing';
  const params = new URLSearchParams(window.location.search);
  if (params.get('console') === '1' && !clerkEnabled) {
    return 'console';
  }
  return 'landing';
}

export function App({ clerkEnabled = false }: AppProps) {
  const [view, setView] = useState<'landing' | 'console'>(() =>
    getInitialView(clerkEnabled)
  );
  const [isSignedIn, setIsSignedIn] = useState(false);
  const [authModalMode, setAuthModalMode] = useState<'sign_in' | 'sign_up' | null>(null);
  const [pendingEnterConsole, setPendingEnterConsole] = useState(false);

  const [systemStatus, setSystemStatus] = useState<SystemStatus | null>(null);
  const [statusError, setStatusError] = useState<string | null>(null);
  const [activeRole, setActiveRole] = useState<UserRole>('applicant');
  const [activeTab, setActiveTab] = useState<NavTab>('onboarding');
  const [queueRefreshSignal, setQueueRefreshSignal] = useState<number>(0);

  const [graphClusterJump, setGraphClusterJump] = useState<string | null>(null);
  const [queueCaseJump, setQueueCaseJump] = useState<string | null>(null);

  useEffect(() => {
    setActiveUserRole(activeRole);
  }, [activeRole]);

  const handleSignedInChange = useCallback(
    (signedIn: boolean) => {
      setIsSignedIn(signedIn);
      if (signedIn) {
        setAuthModalMode(null);
        if (pendingEnterConsole) {
          setView('console');
          setPendingEnterConsole(false);
        } else if (
          typeof window !== 'undefined' &&
          new URLSearchParams(window.location.search).get('console') === '1'
        ) {
          setView('console');
        }
      } else if (clerkEnabled && view === 'console') {
        setView('landing');
      }
    },
    [clerkEnabled, pendingEnterConsole, view]
  );

  const refreshStatus = useCallback(async () => {
    try {
      const status = await getSystemStatus();
      setSystemStatus(status);
      setStatusError(null);
    } catch (err) {
      setStatusError(
        err instanceof Error ? err.message : 'Unable to reach /api/system/status'
      );
    }
  }, []);

  useEffect(() => {
    if (view === 'console') {
      refreshStatus();
    }
  }, [view, refreshStatus]);

  const handleRoleChange = (role: UserRole) => {
    setActiveUserRole(role);
    setActiveRole(role);
    if (role === 'applicant') {
      setActiveTab('onboarding');
    } else if (role === 'kyc_analyst') {
      setActiveTab('analyst_queue');
    } else if (role === 'fraud_risk_manager') {
      setActiveTab('policy');
    } else if (role === 'compliance_auditor') {
      setActiveTab('governance');
    } else if (role === 'model_risk') {
      setActiveTab('learning');
    }
  };

  const handleQueueOrSessionMutated = useCallback(() => {
    setQueueRefreshSignal((n) => n + 1);
    refreshStatus();
  }, [refreshStatus]);

  const handleInspectCluster = useCallback((clusterId: string) => {
    setGraphClusterJump(clusterId);
    setActiveTab('graph');
  }, []);

  const handleOpenCaseInQueue = useCallback((caseId: string) => {
    setQueueCaseJump(caseId);
    setActiveTab('analyst_queue');
  }, []);

  const handleEnterConsole = useCallback(() => {
    if (clerkEnabled && !isSignedIn) {
      setPendingEnterConsole(true);
      setAuthModalMode('sign_in');
      return;
    }
    setView('console');
  }, [clerkEnabled, isSignedIn]);

  const handleOpenAuth = useCallback((mode: 'sign_in' | 'sign_up' = 'sign_in') => {
    setPendingEnterConsole(true);
    setAuthModalMode(mode);
  }, []);

  const isHeuristicMode =
    systemStatus?.heuristic_mode === true ||
    systemStatus?.detector_mode === 'heuristic_only';

  return (
    <>
      {clerkEnabled && <ClerkTokenSync onSignedInChange={handleSignedInChange} />}

      {view === 'landing' ? (
        <Landing3D
          clerkEnabled={clerkEnabled}
          isSignedIn={isSignedIn}
          onEnterConsole={handleEnterConsole}
          onOpenAuth={handleOpenAuth}
        />
      ) : (
        <div className="app-shell">
          <Header
            systemStatus={systemStatus}
            statusError={statusError}
            activeRole={activeRole}
            onRoleChange={handleRoleChange}
            activeTab={activeTab}
            onTabChange={setActiveTab}
            onBackToLanding={() => setView('landing')}
            clerkEnabled={clerkEnabled}
          />

          <main className="main-content">
            {isHeuristicMode && (
              <div className="banner-alert banner-warn" data-testid="heuristic-warning-banner">
                <span>
                  <AlertTriangle size={14} style={{ verticalAlign: 'text-bottom', marginRight: 6 }} />
                  <strong>Heuristic Mode Active:</strong> Pretrained ONNX vision weights are not loaded (<code>detector_mode: heuristic_only</code>). All risk scores are computed live using local CPU heuristics.
                </span>
              </div>
            )}

            {statusError && (
              <div className="banner-alert banner-error" data-testid="backend-offline-banner">
                <span>
                  Backend telemetry error ({statusError}). Ensure FastAPI is running on{' '}
                  <code>http://127.0.0.1:8000</code>.
                </span>
              </div>
            )}

            {activeTab === 'onboarding' && (
              <OnboardingTab
                onScreeningComplete={handleQueueOrSessionMutated}
                onInspectCluster={handleInspectCluster}
              />
            )}

            {activeTab === 'analyst_queue' && (
              <AnalystQueueTab
                activeRole={activeRole}
                refreshSignal={queueRefreshSignal}
                initialCaseId={queueCaseJump}
                onQueueMutated={handleQueueOrSessionMutated}
                onInspectCluster={handleInspectCluster}
              />
            )}

            {activeTab === 'graph' && (
              <GraphTab
                initialClusterId={graphClusterJump}
                onOpenCaseInQueue={handleOpenCaseInQueue}
              />
            )}

            {activeTab === 'redteam' && (
              <RedTeamTab
                onScreeningComplete={handleQueueOrSessionMutated}
                onInspectCluster={handleInspectCluster}
              />
            )}

            {activeTab === 'policy' && (
              <PolicyTab
                activeRole={activeRole}
                onPolicyMutated={refreshStatus}
              />
            )}

            {activeTab === 'learning' && (
              <LearningTab
                activeRole={activeRole}
                onModelPromoted={refreshStatus}
              />
            )}

            {activeTab === 'governance' && (
              <GovernanceTab
                activeRole={activeRole}
                onGovernanceMutated={refreshStatus}
              />
            )}
          </main>

          <footer className="app-footer">
            <div className="footer-inner">
              <span>
                <strong>SentinelKYC Enterprise Identity Intelligence</strong> • Real-Time Multimodal Fraud &amp; Ring Defense
              </span>
              <span className="mono">
                {systemStatus
                  ? `MODEL ${systemStatus.active_model_version} • DETECTOR ${systemStatus.detector_mode} • AVG LATENCY ${systemStatus.avg_latency_ms.toFixed(1)} ms`
                  : 'SentinelKYC Command Center'}
              </span>
            </div>
          </footer>
        </div>
      )}

      {clerkEnabled && authModalMode && (
        <div
          className="auth-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label="SentinelKYC Enterprise Authentication"
          data-testid="clerk-auth-modal"
        >
          <div className="auth-modal-panel">
            <div className="auth-modal-header">
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <SentinelShield size={36} variant="header" />
                <span className="mono" style={{ fontSize: 12, fontWeight: 700, color: '#f8fafc' }}>
                  SENTINELKYC // ENTERPRISE ACCESS
                </span>
              </div>
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={() => {
                  setAuthModalMode(null);
                  setPendingEnterConsole(false);
                }}
                aria-label="Close authentication modal"
              >
                <X size={13} />
              </button>
            </div>

            <div className="auth-modal-tabs">
              <button
                type="button"
                className={`toggle-pill ${authModalMode === 'sign_in' ? 'active-cyan' : ''}`}
                onClick={() => setAuthModalMode('sign_in')}
              >
                Sign In
              </button>
              <button
                type="button"
                className={`toggle-pill ${authModalMode === 'sign_up' ? 'active-cyan' : ''}`}
                onClick={() => setAuthModalMode('sign_up')}
              >
                Create Operator Account
              </button>
            </div>

            <div className="auth-modal-body">
              {authModalMode === 'sign_in' ? (
                <SignIn routing="hash" />
              ) : (
                <SignUp routing="hash" />
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default App;
