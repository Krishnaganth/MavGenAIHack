import { AlertTriangle } from 'lucide-react';
import { useCallback, useEffect, useState } from 'react';
import { getSystemStatus, setActiveUserRole } from './api/client';
import { AnalystQueueTab } from './components/AnalystQueueTab';
import { GovernanceTab } from './components/GovernanceTab';
import { GraphTab } from './components/GraphTab';
import { Header } from './components/Header';
import { LearningTab } from './components/LearningTab';
import { OnboardingTab } from './components/OnboardingTab';
import { PolicyTab } from './components/PolicyTab';
import { RedTeamTab } from './components/RedTeamTab';
import type { NavTab, SystemStatus, UserRole } from './types';

export function App() {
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
    refreshStatus();
  }, [refreshStatus]);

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

  const isHeuristicMode =
    systemStatus?.heuristic_mode === true ||
    systemStatus?.detector_mode === 'heuristic_only';

  return (
    <div className="app-shell">
      <Header
        systemStatus={systemStatus}
        statusError={statusError}
        activeRole={activeRole}
        onRoleChange={handleRoleChange}
        activeTab={activeTab}
        onTabChange={setActiveTab}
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
            <strong>SYNTHETIC PILOT PROTOTYPE — MOCK IDS ONLY.</strong> No real customer PII or regulatory certification.
          </span>
          <span className="mono">
            {systemStatus
              ? `MODEL ${systemStatus.active_model_version} • DETECTOR ${systemStatus.detector_mode} • AVG LATENCY ${systemStatus.avg_latency_ms.toFixed(1)} ms`
              : 'SentinelKYC Command Center'}
          </span>
        </div>
      </footer>
    </div>
  );
}

export default App;
