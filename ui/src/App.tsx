import { AlertTriangle } from 'lucide-react';
import { useCallback, useEffect, useState } from 'react';
import { getSystemStatus, setActiveUserRole } from './api/client';
import { AnalystQueueTab } from './components/AnalystQueueTab';
import { Header } from './components/Header';
import { OnboardingTab } from './components/OnboardingTab';
import type { NavTab, SystemStatus, UserRole } from './types';

export function App() {
  const [systemStatus, setSystemStatus] = useState<SystemStatus | null>(null);
  const [statusError, setStatusError] = useState<string | null>(null);
  const [activeRole, setActiveRole] = useState<UserRole>('applicant');
  const [activeTab, setActiveTab] = useState<NavTab>('onboarding');
  const [queueRefreshSignal, setQueueRefreshSignal] = useState<number>(0);

  useEffect(() => {
    setActiveUserRole(activeRole);
  }, [activeRole]);

  const refreshStatus = useCallback(async () => {
    try {
      const status = await getSystemStatus();
      setSystemStatus(status);
      setStatusError(null);
    } catch (err) {
      setStatusError(err instanceof Error ? err.message : 'Unable to reach /api/system/status');
    }
  }, []);

  useEffect(() => {
    refreshStatus();
  }, [refreshStatus]);

  const handleRoleChange = (role: UserRole) => {
    setActiveUserRole(role);
    setActiveRole(role);
    if (role === 'kyc_analyst') {
      setActiveTab('analyst_queue');
    } else if (role === 'applicant') {
      setActiveTab('onboarding');
    }
  };

  const handleQueueOrSessionMutated = useCallback(() => {
    setQueueRefreshSignal((n) => n + 1);
    refreshStatus();
  }, [refreshStatus]);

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
              <AlertTriangle size={15} style={{ verticalAlign: 'text-bottom', marginRight: 6 }} />
              <strong>Heuristic Mode Active:</strong> Pretrained ONNX vision weights are not loaded (`detector_mode: heuristic_only`). All risk scores are computed live using local CPU heuristics.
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

        {activeTab === 'onboarding' ? (
          <OnboardingTab onScreeningComplete={handleQueueOrSessionMutated} />
        ) : (
          <AnalystQueueTab
            activeRole={activeRole}
            refreshSignal={queueRefreshSignal}
            onQueueMutated={handleQueueOrSessionMutated}
          />
        )}
      </main>

      <footer className="app-footer">
        <div className="footer-inner">
          <span>
            <strong>SYNTHETIC PILOT PROTOTYPE — MOCK IDS ONLY.</strong> No real customer PII or regulatory certification.
          </span>
          <span>
            {systemStatus
              ? `Model ${systemStatus.active_model_version} • Detector: ${systemStatus.detector_mode} • Avg Latency: ${systemStatus.avg_latency_ms.toFixed(1)} ms`
              : 'SentinelKYC Pilot UI'}
          </span>
        </div>
      </footer>
    </div>
  );
}

export default App;
