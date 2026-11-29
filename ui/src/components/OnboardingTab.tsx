import { Loader2, Send, ShieldCheck, Wand2 } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { runDemoScenario, submitSession } from '../api/client';
import type {
  ChallengePrompt,
  ProductType,
  SessionSubmitResponse,
} from '../types';
import { ChallengeWidget } from './ChallengeWidget';
import { GuidedDemoStrip } from './GuidedDemoStrip';
import { ScreeningResultCard } from './ScreeningResultCard';

interface OnboardingTabProps {
  onScreeningComplete: () => void;
  onInspectCluster?: (clusterId: string) => void;
}

export function OnboardingTab({
  onScreeningComplete,
  onInspectCluster,
}: OnboardingTabProps) {
  const [productType, setProductType] = useState<ProductType>('savings_account');
  const [applicantName, setApplicantName] = useState('Aarav Mehta');
  const [dob, setDob] = useState('1994-06-15');
  const [idType, setIdType] = useState<'pan' | 'aadhaar' | 'passport'>('pan');
  const [idNumber, setIdNumber] = useState('ABCDE1234F');
  const [phone, setPhone] = useState('+919820112233');
  const [deviceId, setDeviceId] = useState('dev-mock-8821');
  const [ipAddress, setIpAddress] = useState('103.21.58.14');
  const [region, setRegion] = useState('IN-MH');

  const [deterministicMode, setDeterministicMode] = useState(false);
  const [challenge, setChallenge] = useState<ChallengePrompt | null>(null);
  const [challengeResponse, setChallengeResponse] = useState('');
  const [selfieB64, setSelfieB64] = useState('');
  const [idImageB64, setIdImageB64] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [runningScenarioId, setRunningScenarioId] = useState<string | null>(null);
  const [activeScenarioId, setActiveScenarioId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<SessionSubmitResponse | null>(null);
  const [resultMedia, setResultMedia] = useState<{ selfie?: string; idImg?: string }>({});

  const handleFillSyntheticSample = () => {
    setProductType('savings_account');
    setApplicantName('Priya Sharma');
    setDob('1992-08-21');
    setIdType('pan');
    setIdNumber('BXZPS4819K');
    setPhone('+919876501122');
    setDeviceId('dev-synth-4410');
    setIpAddress('49.36.118.42');
    setRegion('IN-KA');
    if (challenge?.expected_answer) {
      setChallengeResponse(challenge.expected_answer);
    } else if (challenge?.deterministic_token) {
      setChallengeResponse(challenge.deterministic_token);
    } else {
      setChallengeResponse('verified_action_completed');
    }
  };

  const handleRunDemo = async (scenarioId: string) => {
    setError(null);
    setRunningScenarioId(scenarioId);
    setActiveScenarioId(scenarioId);
    try {
      const res = await runDemoScenario(scenarioId);
      setResult(res);
      setResultMedia({});
      onScreeningComplete();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Guided demo execution failed');
    } finally {
      setRunningScenarioId(null);
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    setActiveScenarioId(null);

    try {
      const response = await submitSession({
        product_type: productType,
        applicant_name: applicantName.trim(),
        dob: dob.trim(),
        id_type: idType,
        id_number: idNumber.trim(),
        phone: phone.trim(),
        device_id: deviceId.trim(),
        ip_address: ipAddress.trim(),
        region: region.trim() || 'IN-MH',
        challenge_id: challenge?.challenge_id,
        challenge_response: challengeResponse.trim() || undefined,
        deterministic_test_mode: deterministicMode,
        selfie_b64: selfieB64 || undefined,
        id_image_b64: idImageB64 || undefined,
      });

      setResult(response);
      setResultMedia({
        selfie: selfieB64 || undefined,
        idImg: idImageB64 || undefined,
      });
      onScreeningComplete();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Session screening request failed');
    } finally {
      setSubmitting(false);
    }
  };

  const isScreening = submitting || runningScenarioId !== null;

  return (
    <div>
      <GuidedDemoStrip
        activeScenarioId={activeScenarioId}
        runningScenarioId={runningScenarioId}
        onRunScenario={handleRunDemo}
      />

      {error && (
        <div className="banner-alert banner-error" role="alert" data-testid="onboarding-error">
          <span>{error}</span>
        </div>
      )}

      <div className="onboarding-workspace">
        {/* Left: Applicant Onboarding Form + Challenge Agent */}
        <section className="card">
          <div className="card-header">
            <div>
              <h2 className="card-title">
                <ShieldCheck size={15} color="#38bdf8" />
                Live Onboarding Session Intake
              </h2>
              <p className="card-subtitle">
                Synthetic mock identities only — live R1-R4 screening via POST /api/sessions
              </p>
            </div>

            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={handleFillSyntheticSample}
            >
              <Wand2 size={12} />
              Synthetic Preset
            </button>
          </div>

          <form className="card-body" onSubmit={handleSubmit} data-testid="onboarding-form">
            <div className="form-grid">
              <div className="form-field">
                <label htmlFor="product-type" className="field-label">
                  BFSI Product
                </label>
                <select
                  id="product-type"
                  data-testid="input-product-type"
                  className="select"
                  value={productType}
                  onChange={(e) => setProductType(e.target.value as ProductType)}
                >
                  <option value="savings_account">Savings Account</option>
                  <option value="loan">Personal Loan</option>
                  <option value="wallet">Digital Wallet</option>
                </select>
              </div>

              <div className="form-field">
                <label htmlFor="applicant-name" className="field-label">
                  Full Name (Mock)
                </label>
                <input
                  id="applicant-name"
                  data-testid="input-applicant-name"
                  className="input"
                  type="text"
                  required
                  value={applicantName}
                  onChange={(e) => setApplicantName(e.target.value)}
                />
              </div>

              <div className="form-field">
                <label htmlFor="dob" className="field-label">
                  Date of Birth (YYYY-MM-DD)
                </label>
                <input
                  id="dob"
                  data-testid="input-dob"
                  className="input mono"
                  type="text"
                  required
                  placeholder="YYYY-MM-DD"
                  value={dob}
                  onChange={(e) => setDob(e.target.value)}
                />
              </div>

              <div className="form-field">
                <label htmlFor="id-type" className="field-label">
                  ID Document Type
                </label>
                <select
                  id="id-type"
                  data-testid="input-id-type"
                  className="select"
                  value={idType}
                  onChange={(e) => setIdType(e.target.value as 'pan' | 'aadhaar' | 'passport')}
                >
                  <option value="pan">PAN Card (Mock)</option>
                  <option value="aadhaar">Aadhaar (Mock Verhoeff)</option>
                  <option value="passport">Passport (Mock)</option>
                </select>
              </div>

              <div className="form-field">
                <label htmlFor="id-number" className="field-label">
                  ID Number (Mock Only)
                </label>
                <input
                  id="id-number"
                  data-testid="input-id-number"
                  className="input mono"
                  type="text"
                  required
                  value={idNumber}
                  onChange={(e) => setIdNumber(e.target.value)}
                />
              </div>

              <div className="form-field">
                <label htmlFor="phone" className="field-label">
                  Phone Number (Mock)
                </label>
                <input
                  id="phone"
                  data-testid="input-phone"
                  className="input mono"
                  type="text"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                />
              </div>

              <div className="form-field">
                <label htmlFor="device-id" className="field-label">
                  Device Fingerprint ID
                </label>
                <input
                  id="device-id"
                  data-testid="input-device-id"
                  className="input mono"
                  type="text"
                  required
                  value={deviceId}
                  onChange={(e) => setDeviceId(e.target.value)}
                />
              </div>

              <div className="form-field">
                <label htmlFor="ip-address" className="field-label">
                  IP Address
                </label>
                <input
                  id="ip-address"
                  data-testid="input-ip-address"
                  className="input mono"
                  type="text"
                  required
                  value={ipAddress}
                  onChange={(e) => setIpAddress(e.target.value)}
                />
              </div>

              <div className="form-field full-span">
                <label htmlFor="region" className="field-label">
                  Region Segment
                </label>
                <input
                  id="region"
                  className="input mono"
                  type="text"
                  value={region}
                  onChange={(e) => setRegion(e.target.value)}
                />
              </div>
            </div>

            <ChallengeWidget
              deterministicMode={deterministicMode}
              onDeterministicModeChange={setDeterministicMode}
              challenge={challenge}
              onChallengeLoaded={setChallenge}
              challengeResponse={challengeResponse}
              onChallengeResponseChange={setChallengeResponse}
              selfieB64={selfieB64}
              onSelfieChange={setSelfieB64}
              idImageB64={idImageB64}
              onIdImageChange={setIdImageB64}
            />

            <div style={{ marginTop: 14, display: 'flex', justifyContent: 'flex-end', gap: 10 }}>
              <button
                type="submit"
                className="btn btn-primary"
                data-testid="submit-session-btn"
                disabled={isScreening}
              >
                {submitting ? (
                  <>
                    <Loader2 size={14} className="spinner" />
                    Screening Session...
                  </>
                ) : (
                  <>
                    <Send size={14} />
                    Submit Onboarding Session
                  </>
                )}
              </button>
            </div>
          </form>
        </section>

        {/* Right: Live Screening Result Card */}
        <ScreeningResultCard
          result={result}
          loading={isScreening}
          uploadedSelfieB64={resultMedia.selfie}
          uploadedIdB64={resultMedia.idImg}
          onInspectCluster={onInspectCluster}
        />
      </div>
    </div>
  );
}
