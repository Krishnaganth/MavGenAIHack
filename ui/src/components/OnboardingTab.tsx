import {
  AlertTriangle,
  CheckCircle2,
  FileCheck2,
  Loader2,
  Send,
  ShieldCheck,
  Wand2,
} from 'lucide-react';
import { useEffect, useState, type FormEvent } from 'react';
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

const PIPELINE_STAGES = [
  { code: '01', label: 'R1 Liveness & Replay', detail: 'Challenge & moire scan' },
  { code: '02', label: 'R2 Document ELA & OCR', detail: 'Tamper & checksums' },
  { code: '03', label: 'R3 Velocity & Ring Graph', detail: 'Device/IP contagion' },
  { code: '04', label: 'R4 Calibrated Fusion & Shapley', detail: '2^7 attribution' },
] as const;

function synthesizeSampleArtifacts(
  variant: 'genuine' | 'tampered',
  applicantName: string,
  dob: string,
  idNumber: string
): { selfieDataUrl: string; idDataUrl: string } {
  const selfieCanvas = document.createElement('canvas');
  selfieCanvas.width = 320;
  selfieCanvas.height = 220;
  const sCtx = selfieCanvas.getContext('2d');

  if (sCtx) {
    if (variant === 'genuine') {
      const bg = sCtx.createLinearGradient(0, 0, 0, 220);
      bg.addColorStop(0, '#1e293b');
      bg.addColorStop(1, '#0f172a');
      sCtx.fillStyle = bg;
      sCtx.fillRect(0, 0, 320, 220);

      // Shoulders
      sCtx.fillStyle = '#334155';
      sCtx.beginPath();
      sCtx.ellipse(160, 225, 86, 56, 0, Math.PI, Math.PI * 2);
      sCtx.fill();

      // Neck & Face
      sCtx.fillStyle = '#d4a684';
      sCtx.fillRect(146, 145, 28, 32);
      sCtx.beginPath();
      sCtx.ellipse(160, 108, 42, 52, 0, 0, Math.PI * 2);
      sCtx.fill();

      // Hair
      sCtx.fillStyle = '#0f172a';
      sCtx.beginPath();
      sCtx.ellipse(160, 74, 43, 24, 0, Math.PI, Math.PI * 2);
      sCtx.fill();

      // Eyes & Natural expression
      sCtx.fillStyle = '#0f172a';
      sCtx.beginPath();
      sCtx.arc(143, 103, 4, 0, Math.PI * 2);
      sCtx.arc(177, 103, 4, 0, Math.PI * 2);
      sCtx.fill();
      sCtx.strokeStyle = '#7c4a35';
      sCtx.lineWidth = 2;
      sCtx.beginPath();
      sCtx.arc(160, 124, 12, 0.15 * Math.PI, 0.85 * Math.PI);
      sCtx.stroke();

      // Subtle camera HUD tag
      sCtx.fillStyle = 'rgba(16, 185, 129, 0.85)';
      sCtx.font = 'bold 10px monospace';
      sCtx.fillText('LIVE_CAPTURE // 60FPS', 12, 18);
    } else {
      // Screen-replay / moire artifact selfie
      sCtx.fillStyle = '#070b14';
      sCtx.fillRect(0, 0, 320, 220);

      // Bezel frame indicating photographed monitor
      sCtx.strokeStyle = '#38bdf8';
      sCtx.lineWidth = 4;
      sCtx.strokeRect(26, 16, 268, 188);

      sCtx.fillStyle = '#c89b7b';
      sCtx.beginPath();
      sCtx.ellipse(160, 110, 38, 48, 0, 0, Math.PI * 2);
      sCtx.fill();
      sCtx.fillStyle = '#0f172a';
      sCtx.fillRect(142, 98, 10, 6);
      sCtx.fillRect(168, 98, 10, 6);

      // Moire scanlines & RGB subpixel banding
      for (let y = 18; y < 202; y += 3) {
        sCtx.fillStyle =
          y % 6 === 0 ? 'rgba(56, 189, 248, 0.34)' : 'rgba(255, 255, 255, 0.09)';
        sCtx.fillRect(28, y, 264, 1);
      }
      // Screen glare diagonal streak
      const glare = sCtx.createLinearGradient(40, 20, 240, 190);
      glare.addColorStop(0, 'rgba(255,255,255,0)');
      glare.addColorStop(0.5, 'rgba(224,242,254,0.28)');
      glare.addColorStop(1, 'rgba(255,255,255,0)');
      sCtx.fillStyle = glare;
      sCtx.fillRect(28, 18, 264, 184);

      sCtx.fillStyle = '#f87171';
      sCtx.font = 'bold 10px monospace';
      sCtx.fillText('REPLAY_FRAME // MOIRE_DETECT', 36, 34);
    }
  }

  const idCanvas = document.createElement('canvas');
  idCanvas.width = 360;
  idCanvas.height = 220;
  const iCtx = idCanvas.getContext('2d');

  if (iCtx) {
    if (variant === 'genuine') {
      const cardGrad = iCtx.createLinearGradient(0, 0, 360, 220);
      cardGrad.addColorStop(0, '#e0f2fe');
      cardGrad.addColorStop(1, '#bae6fd');
      iCtx.fillStyle = cardGrad;
      iCtx.fillRect(0, 0, 360, 220);

      // Header strip
      iCtx.fillStyle = '#0369a1';
      iCtx.fillRect(0, 0, 360, 36);
      iCtx.fillStyle = '#f8fafc';
      iCtx.font = 'bold 12px monospace';
      iCtx.fillText('IDENTITY CREDENTIAL // VERIFIED', 14, 22);

      // Portrait frame
      iCtx.fillStyle = '#cbd5e1';
      iCtx.fillRect(18, 52, 84, 102);
      iCtx.fillStyle = '#d4a684';
      iCtx.beginPath();
      iCtx.arc(60, 92, 22, 0, Math.PI * 2);
      iCtx.fill();
      iCtx.fillStyle = '#334155';
      iCtx.fillRect(36, 118, 48, 36);

      // Text details matching form
      iCtx.fillStyle = '#0f172a';
      iCtx.font = 'bold 13px monospace';
      iCtx.fillText((applicantName || 'AARAV MEHTA').toUpperCase().slice(0, 20), 118, 72);
      iCtx.font = '11px monospace';
      iCtx.fillStyle = '#1e293b';
      iCtx.fillText(`DOB: ${dob || '1994-06-15'}`, 118, 98);
      iCtx.font = 'bold 13px monospace';
      iCtx.fillText(`ID: ${(idNumber || 'ABCDE1234F').toUpperCase()}`, 118, 126);

      // Clean micro-QR block
      iCtx.fillStyle = '#0f172a';
      for (let r = 0; r < 5; r++) {
        for (let c = 0; c < 5; c++) {
          if ((r + c) % 2 === 0 || (r === 2 && c === 2)) {
            iCtx.fillRect(284 + c * 10, 144 + r * 10, 8, 8);
          }
        }
      }
      iCtx.fillStyle = '#047857';
      iCtx.font = 'bold 10px monospace';
      iCtx.fillText('CHECKSUM: VALID', 18, 194);
    } else {
      // Tampered / spliced ID document
      iCtx.fillStyle = '#f1f5f9';
      iCtx.fillRect(0, 0, 360, 220);

      iCtx.fillStyle = '#1e293b';
      iCtx.fillRect(0, 0, 360, 36);
      iCtx.fillStyle = '#fca5a5';
      iCtx.font = 'bold 12px monospace';
      iCtx.fillText('PAN DOCUMENT // SPLICED REGION', 14, 22);

      // High-contrast spliced patch simulating photo swap & digital paste
      iCtx.fillStyle = '#ef4444';
      iCtx.fillRect(16, 48, 92, 110);
      iCtx.fillStyle = '#fde047';
      iCtx.fillRect(22, 54, 80, 98);
      iCtx.strokeStyle = '#dc2626';
      iCtx.lineWidth = 3;
      iCtx.strokeRect(16, 48, 92, 110);

      // Spliced text patch with jarring background mismatch
      iCtx.fillStyle = '#0f172a';
      iCtx.fillRect(118, 56, 222, 30);
      iCtx.fillStyle = '#ffffff';
      iCtx.font = 'bold 13px monospace';
      iCtx.fillText('ALIAS MISMATCH // FORGED', 124, 76);

      iCtx.fillStyle = '#1e293b';
      iCtx.font = '12px monospace';
      iCtx.fillText('DOB: 1981-01-01 (ALTERED)', 122, 112);
      iCtx.fillText('ID: ZZZZZ99999', 122, 136);

      // Compression block noise squares
      for (let x = 20; x < 340; x += 28) {
        iCtx.fillStyle = x % 56 === 0 ? 'rgba(239,68,68,0.22)' : 'rgba(15,23,42,0.12)';
        iCtx.fillRect(x, 170, 20, 24);
      }
      iCtx.fillStyle = '#dc2626';
      iCtx.font = 'bold 10px monospace';
      iCtx.fillText('ELA_ANOMALY // TAMPERED_OVERLAY', 18, 208);
    }
  }

  return {
    selfieDataUrl: selfieCanvas.toDataURL('image/jpeg', 0.88),
    idDataUrl: idCanvas.toDataURL('image/jpeg', 0.88),
  };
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
  const [deviceId, setDeviceId] = useState('dev-ent-8821');
  const [ipAddress, setIpAddress] = useState('103.21.58.14');
  const [region, setRegion] = useState('IN-MH');

  const [deterministicMode, setDeterministicMode] = useState(false);
  const [challenge, setChallenge] = useState<ChallengePrompt | null>(null);
  const [challengeResponse, setChallengeResponse] = useState('');
  const [selfieB64, setSelfieB64] = useState('');
  const [idImageB64, setIdImageB64] = useState('');
  const [attachedPairKind, setAttachedPairKind] = useState<'genuine' | 'tampered' | null>(null);

  const [submitting, setSubmitting] = useState(false);
  const [runningScenarioId, setRunningScenarioId] = useState<string | null>(null);
  const [activeScenarioId, setActiveScenarioId] = useState<string | null>(null);
  const [activeStageIdx, setActiveStageIdx] = useState<number>(0);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<SessionSubmitResponse | null>(null);
  const [resultMedia, setResultMedia] = useState<{ selfie?: string; idImg?: string }>({});

  const isScreening = submitting || runningScenarioId !== null;

  useEffect(() => {
    if (!isScreening) return;
    setActiveStageIdx(0);
    const timer = window.setInterval(() => {
      setActiveStageIdx((prev) => (prev < PIPELINE_STAGES.length - 1 ? prev + 1 : prev));
    }, 340);
    return () => window.clearInterval(timer);
  }, [isScreening]);

  const handleFillSyntheticSample = () => {
    setProductType('savings_account');
    setApplicantName('Priya Sharma');
    setDob('1992-08-21');
    setIdType('pan');
    setIdNumber('BXZPS4819K');
    setPhone('+919876501122');
    setDeviceId('dev-ent-4410');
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

  const handleAttachSamplePair = (variant: 'genuine' | 'tampered') => {
    const { selfieDataUrl, idDataUrl } = synthesizeSampleArtifacts(
      variant,
      applicantName,
      dob,
      idNumber
    );
    setSelfieB64(selfieDataUrl);
    setIdImageB64(idDataUrl);
    setAttachedPairKind(variant);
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

  return (
    <div>
      <GuidedDemoStrip
        activeScenarioId={activeScenarioId}
        runningScenarioId={runningScenarioId}
        onRunScenario={handleRunDemo}
      />

      {(isScreening || result !== null) && (
        <section
          className="pipeline-telemetry-strip"
          data-testid="pipeline-telemetry-stepper"
          aria-label="4-Stage Agentic Pipeline Telemetry"
        >
          <div className="pipeline-strip-header">
            <span className="micro-label" style={{ color: 'var(--accent-sky)' }}>
              AGENTIC PIPELINE TELEMETRY
            </span>
            <span className="mono" style={{ fontSize: 10.5, color: isScreening ? '#38bdf8' : '#34d399' }}>
              {isScreening
                ? `EXECUTING STAGE 0${activeStageIdx + 1}/04`
                : result
                  ? `COMPLETED IN ${result.decision.latency_ms.toFixed(1)} MS`
                  : 'READY'}
            </span>
          </div>
          <div className="pipeline-stages-grid">
            {PIPELINE_STAGES.map((stage, idx) => {
              const stateClass = isScreening
                ? idx < activeStageIdx
                  ? 'stage-done'
                  : idx === activeStageIdx
                    ? 'stage-active'
                    : 'stage-pending'
                : 'stage-done';

              return (
                <div key={stage.code} className={`pipeline-stage-item ${stateClass}`}>
                  <div className="pipeline-stage-top">
                    <span className="mono pipeline-stage-code">{stage.code}</span>
                    <span className="pipeline-stage-title">{stage.label.replace(/^\d+\s+/, '')}</span>
                    {stateClass === 'stage-active' ? (
                      <Loader2 size={12} className="spinner" color="#38bdf8" />
                    ) : stateClass === 'stage-done' ? (
                      <CheckCircle2 size={12} color="#34d399" />
                    ) : (
                      <span className="pipeline-stage-dot" />
                    )}
                  </div>
                  <div className="pipeline-stage-detail">{stage.detail}</div>
                </div>
              );
            })}
          </div>
        </section>
      )}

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
                Real-time R1–R4 biometric, document &amp; graph screening via POST /api/sessions
              </p>
            </div>

            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={handleFillSyntheticSample}
            >
              <Wand2 size={12} />
              Load Sample Profile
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
                  Applicant Full Name
                </label>
                <input
                  id="applicant-name"
                  data-testid="input-applicant-name"
                  className="input"
                  type="text"
                  autoComplete="name"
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
                  autoComplete="bday"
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
                  <option value="pan">PAN Card</option>
                  <option value="aadhaar">Aadhaar (Verhoeff Checksum)</option>
                  <option value="passport">Passport</option>
                </select>
              </div>

              <div className="form-field">
                <label htmlFor="id-number" className="field-label">
                  ID Number
                </label>
                <input
                  id="id-number"
                  data-testid="input-id-number"
                  className="input mono"
                  type="text"
                  autoComplete="off"
                  required
                  value={idNumber}
                  onChange={(e) => setIdNumber(e.target.value)}
                />
              </div>

              <div className="form-field">
                <label htmlFor="phone" className="field-label">
                  Phone Number
                </label>
                <input
                  id="phone"
                  data-testid="input-phone"
                  className="input mono"
                  type="text"
                  autoComplete="tel"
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
                  autoComplete="off"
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
                  autoComplete="off"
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
                  autoComplete="off"
                  value={region}
                  onChange={(e) => setRegion(e.target.value)}
                />
              </div>
            </div>

            {/* 1-Click Client-Side Canvas Sample Artifact Generators */}
            <div className="sample-pair-bar" data-testid="sample-artifact-generators">
              <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                <span className="micro-label" style={{ color: 'var(--accent-sky)' }}>
                  1-Click Client Artifact Synthesis
                </span>
                <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>
                  Generate canvas Selfie + ID Card pairs for custom form-vs-document tests
                </span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap' }}>
                <button
                  type="button"
                  className={`btn btn-sm ${attachedPairKind === 'genuine' ? 'btn-approve' : 'btn-secondary'}`}
                  data-testid="attach-genuine-pair-btn"
                  onClick={() => handleAttachSamplePair('genuine')}
                >
                  <FileCheck2 size={12} />
                  Attach Genuine Pair
                </button>
                <button
                  type="button"
                  className={`btn btn-sm ${attachedPairKind === 'tampered' ? 'btn-reject' : 'btn-secondary'}`}
                  data-testid="attach-tampered-pair-btn"
                  onClick={() => handleAttachSamplePair('tampered')}
                >
                  <AlertTriangle size={12} />
                  Attach Tampered Pair
                </button>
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
              onSelfieChange={(val) => {
                setSelfieB64(val);
                if (!val) setAttachedPairKind(null);
              }}
              idImageB64={idImageB64}
              onIdImageChange={(val) => {
                setIdImageB64(val);
                if (!val) setAttachedPairKind(null);
              }}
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
