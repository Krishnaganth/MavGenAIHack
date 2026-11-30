import {
  Crosshair,
  Flame,
  Loader2,
  ShieldAlert,
  Upload,
  Zap,
} from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { submitSession, submitSessionUpload } from '../api/client';
import type { ProductType, SessionSubmitResponse } from '../types';
import { ScreeningResultCard } from './ScreeningResultCard';

interface RedTeamTabProps {
  onScreeningComplete: () => void;
  onInspectCluster?: (clusterId: string) => void;
}

type AttackVectorId =
  | 'clean_baseline'
  | 'replay_screen'
  | 'forged_id_mismatch'
  | 'mule_ring_device'
  | 'velocity_burst'
  | 'borderline_low_light';

interface AttackVectorPreset {
  id: AttackVectorId;
  label: string;
  description: string;
  apply: () => void;
}

function generateSyntheticArtifactImage(mode: 'clean' | 'replay' | 'forged'): Promise<Blob> {
  return new Promise((resolve, reject) => {
    const canvas = document.createElement('canvas');
    canvas.width = 320;
    canvas.height = 240;
    const ctx = canvas.getContext('2d');
    if (!ctx) {
      reject(new Error('Canvas unavailable'));
      return;
    }

    if (mode === 'clean') {
      ctx.fillStyle = '#1e293b';
      ctx.fillRect(0, 0, 320, 240);
      ctx.fillStyle = '#e2c4a8';
      ctx.beginPath();
      ctx.arc(160, 115, 56, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#0f172a';
      ctx.fillRect(138, 100, 12, 8);
      ctx.fillRect(170, 100, 12, 8);
    } else if (mode === 'replay') {
      // Simulate moire screen scanlines & color banding
      ctx.fillStyle = '#090d16';
      ctx.fillRect(0, 0, 320, 240);
      for (let y = 0; y < 240; y += 3) {
        ctx.fillStyle = y % 6 === 0 ? 'rgba(56,189,248,0.35)' : 'rgba(255,255,255,0.08)';
        ctx.fillRect(0, y, 320, 1);
      }
      ctx.fillStyle = '#d1a98a';
      ctx.fillRect(110, 60, 100, 120);
    } else {
      // Simulate spliced / high-contrast tampered ID region
      ctx.fillStyle = '#f8fafc';
      ctx.fillRect(0, 0, 320, 240);
      ctx.fillStyle = '#0f172a';
      ctx.font = 'bold 14px monospace';
      ctx.fillText('PAN DOCUMENT // TAMPERED', 24, 42);
      ctx.fillStyle = '#ef4444';
      ctx.fillRect(20, 75, 110, 120);
      ctx.fillStyle = '#1e293b';
      ctx.fillRect(150, 85, 140, 22);
      ctx.fillRect(150, 125, 110, 16);
    }

    canvas.toBlob(
      (blob) => {
        if (blob) resolve(blob);
        else reject(new Error('Failed to encode synthetic canvas blob'));
      },
      'image/jpeg',
      0.85
    );
  });
}

export function RedTeamTab({
  onScreeningComplete,
  onInspectCluster,
}: RedTeamTabProps) {
  const [productType, setProductType] = useState<ProductType>('loan');
  const [applicantName, setApplicantName] = useState('Rohan Kulkarni');
  const [dob, setDob] = useState('1991-04-12');
  const [idType, setIdType] = useState<'pan' | 'aadhaar' | 'passport'>('pan');
  const [idNumber, setIdNumber] = useState('ABCDE1234F');
  const [phone, setPhone] = useState('+919820199911');
  const [deviceId, setDeviceId] = useState('dev_redteam_001');
  const [ipAddress, setIpAddress] = useState('185.220.101.9');
  const [lightingSegment, setLightingSegment] = useState('normal');
  const [deviceClass, setDeviceClass] = useState('desktop');
  const [region, setRegion] = useState('IN-MH');
  const [challengeResponse, setChallengeResponse] = useState('DET-BLINK-4829');
  const [shadowMode, setShadowMode] = useState(false);

  const [selfieFile, setSelfieFile] = useState<File | null>(null);
  const [idFile, setIdFile] = useState<File | null>(null);
  const [videoFrames, setVideoFrames] = useState<File[]>([]);
  const [activeVector, setActiveVector] = useState<AttackVectorId>('clean_baseline');
  const [transportMode, setTransportMode] = useState<'multipart' | 'json'>('multipart');

  const [running, setRunning] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<SessionSubmitResponse | null>(null);

  const presets: AttackVectorPreset[] = [
    {
      id: 'clean_baseline',
      label: 'Clean Genuine Baseline',
      description: 'Valid PAN, normal lighting, fresh device fingerprint & challenge pass.',
      apply: () => {
        setActiveVector('clean_baseline');
        setProductType('savings_account');
        setApplicantName('Rohan Kulkarni');
        setDob('1991-04-12');
        setIdType('pan');
        setIdNumber('BXZPK4819M');
        setPhone('+919820199911');
        setDeviceId(`dev_clean_${Date.now().toString().slice(-4)}`);
        setIpAddress('49.36.88.14');
        setLightingSegment('normal');
        setChallengeResponse('DET-BLINK-4829');
      },
    },
    {
      id: 'replay_screen',
      label: 'Replay / Moire Screen Attack',
      description: 'Synthesizes scanline-artifact selfie frame & fails challenge response.',
      apply: async () => {
        setActiveVector('replay_screen');
        setLightingSegment('glare');
        setChallengeResponse('WRONG-TOKEN');
        const blob = await generateSyntheticArtifactImage('replay');
        setSelfieFile(new File([blob], 'replay_moire_selfie.jpg', { type: 'image/jpeg' }));
      },
    },
    {
      id: 'forged_id_mismatch',
      label: 'Forged ID & Tamper Splice',
      description: 'Injects tampered ID image + invalid PAN checksum + cross-check mismatch.',
      apply: async () => {
        setActiveVector('forged_id_mismatch');
        setIdType('pan');
        setIdNumber('ZZZZZ99999');
        setApplicantName('Mismatch Alias Test');
        const blob = await generateSyntheticArtifactImage('forged');
        setIdFile(new File([blob], 'forged_splice_id.jpg', { type: 'image/jpeg' }));
      },
    },
    {
      id: 'mule_ring_device',
      label: 'Shared Mule-Ring Device/IP',
      description: 'Binds payload to known high-velocity ring device & IP for R3 propagation.',
      apply: () => {
        setActiveVector('mule_ring_device');
        setProductType('loan');
        setDeviceId('dev_ring_alpha_01');
        setIpAddress('103.88.44.19');
        setPhone('+919900112200');
      },
    },
    {
      id: 'velocity_burst',
      label: 'High-Velocity Bot Burst',
      description: 'Submits rapid identity rotation on shared subnet & emulator device class.',
      apply: () => {
        setActiveVector('velocity_burst');
        setDeviceClass('emulator');
        setDeviceId('dev_emulator_burst_99');
        setIpAddress('185.220.101.44');
        setRegion('IN-DL');
      },
    },
    {
      id: 'borderline_low_light',
      label: 'Borderline Low-Light Fairness',
      description: 'Tests uncertainty escalation routing (re-capture / live agent vs reject).',
      apply: () => {
        setActiveVector('borderline_low_light');
        setLightingSegment('low_light');
        setDeviceClass('budget_android');
        setChallengeResponse('');
      },
    },
  ];

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setRunning(true);

    try {
      let res: SessionSubmitResponse;
      if (transportMode === 'multipart') {
        const fd = new FormData();
        fd.append('product_type', productType);
        fd.append('applicant_name', applicantName.trim());
        fd.append('dob', dob.trim());
        fd.append('id_type', idType);
        fd.append('id_number', idNumber.trim());
        fd.append('phone', phone.trim());
        fd.append('device_id', deviceId.trim());
        fd.append('ip_address', ipAddress.trim());
        fd.append('lighting_segment', lightingSegment);
        fd.append('device_class', deviceClass);
        fd.append('region', region);
        fd.append('deterministic_test_mode', 'true');
        fd.append('shadow_mode', shadowMode ? 'true' : 'false');
        if (challengeResponse.trim()) {
          fd.append('challenge_response', challengeResponse.trim());
        }
        if (selfieFile) {
          fd.append('selfie', selfieFile);
        }
        if (idFile) {
          fd.append('id_image', idFile);
        }
        videoFrames.forEach((vf) => {
          fd.append('video_frames', vf);
        });
        res = await submitSessionUpload(fd);
      } else {
        res = await submitSession({
          product_type: productType,
          applicant_name: applicantName.trim(),
          dob: dob.trim(),
          id_type: idType,
          id_number: idNumber.trim(),
          phone: phone.trim(),
          device_id: deviceId.trim(),
          ip_address: ipAddress.trim(),
          lighting_segment: lightingSegment,
          device_class: deviceClass,
          region,
          challenge_response: challengeResponse.trim() || undefined,
          deterministic_test_mode: true,
          shadow_mode: shadowMode,
        });
      }

      setResult(res);
      onScreeningComplete();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Red-Team probe execution failed');
    } finally {
      setRunning(false);
    }
  };

  return (
    <div data-testid="redteam-workspace">
      {/* Attack Vector Strip */}
      <section className="card" style={{ marginBottom: 14 }}>
        <div className="card-header">
          <div>
            <h2 className="card-title">
              <Crosshair size={15} color="#ef4444" />
              Adversarial Attack Vector Injectors
            </h2>
            <p className="card-subtitle">
              Stress-test R1-R4 detectors and guardrails via multipart POST /api/sessions/upload or JSON payloads
            </p>
          </div>

          <div style={{ display: 'flex', gap: 6 }}>
            <button
              type="button"
              className={`toggle-pill ${transportMode === 'multipart' ? 'active-cyan' : ''}`}
              onClick={() => setTransportMode('multipart')}
            >
              Multipart Upload
            </button>
            <button
              type="button"
              className={`toggle-pill ${transportMode === 'json' ? 'active-cyan' : ''}`}
              onClick={() => setTransportMode('json')}
            >
              JSON Payload
            </button>
          </div>
        </div>

        <div className="card-body">
          <div className="demo-grid">
            {presets.map((p) => (
              <button
                key={p.id}
                type="button"
                className={`demo-btn demo-card ${activeVector === p.id ? 'active' : ''}`}
                onClick={() => {
                  void p.apply();
                }}
              >
                <div className="demo-btn-top">
                  <span className="demo-btn-title">{p.label}</span>
                  <Zap size={13} color={activeVector === p.id ? '#38bdf8' : '#64748b'} />
                </div>
                <p className="demo-btn-desc">{p.description}</p>
              </button>
            ))}
          </div>
        </div>
      </section>

      {error && (
        <div className="banner-alert banner-error" role="alert">
          <span>{error}</span>
        </div>
      )}

      <div className="onboarding-workspace">
        {/* Left: Red-Team Probe Builder */}
        <section className="card">
          <div className="card-header">
            <div>
              <h2 className="card-title">
                <ShieldAlert size={15} color="#f59e0b" />
                Adversarial Probe Builder
              </h2>
              <p className="card-subtitle">
                Adversarial probe vectors, segment metadata &amp; shadow-policy evaluation
              </p>
            </div>
          </div>

          <form className="card-body" onSubmit={handleSubmit}>
            <div className="form-grid">
              <div className="form-field">
                <label className="field-label">Product</label>
                <select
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
                <label className="field-label">Applicant Name</label>
                <input
                  className="input"
                  autoComplete="name"
                  value={applicantName}
                  onChange={(e) => setApplicantName(e.target.value)}
                  required
                />
              </div>

              <div className="form-field">
                <label className="field-label">DOB</label>
                <input
                  className="input mono"
                  autoComplete="bday"
                  value={dob}
                  onChange={(e) => setDob(e.target.value)}
                  required
                />
              </div>

              <div className="form-field">
                <label className="field-label">ID Type &amp; Number</label>
                <div style={{ display: 'flex', gap: 6 }}>
                  <select
                    className="select"
                    style={{ width: 95 }}
                    value={idType}
                    onChange={(e) => setIdType(e.target.value as 'pan' | 'aadhaar' | 'passport')}
                  >
                    <option value="pan">PAN</option>
                    <option value="aadhaar">Aadhaar</option>
                    <option value="passport">Passport</option>
                  </select>
                  <input
                    className="input mono"
                    autoComplete="off"
                    value={idNumber}
                    onChange={(e) => setIdNumber(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="form-field">
                <label className="field-label">Device Fingerprint</label>
                <input
                  className="input mono"
                  autoComplete="off"
                  value={deviceId}
                  onChange={(e) => setDeviceId(e.target.value)}
                  required
                />
              </div>

              <div className="form-field">
                <label className="field-label">IP Address</label>
                <input
                  className="input mono"
                  autoComplete="off"
                  value={ipAddress}
                  onChange={(e) => setIpAddress(e.target.value)}
                  required
                />
              </div>

              <div className="form-field">
                <label className="field-label">Phone</label>
                <input
                  className="input mono"
                  autoComplete="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  required
                />
              </div>

              <div className="form-field">
                <label className="field-label">Challenge Response</label>
                <input
                  className="input mono"
                  autoComplete="off"
                  value={challengeResponse}
                  onChange={(e) => setChallengeResponse(e.target.value)}
                  placeholder="Blank = fail challenge"
                />
              </div>

              <div className="form-field">
                <label className="field-label">Lighting Segment</label>
                <select
                  className="select"
                  value={lightingSegment}
                  onChange={(e) => setLightingSegment(e.target.value)}
                >
                  <option value="normal">normal</option>
                  <option value="low_light">low_light</option>
                  <option value="glare">glare</option>
                </select>
              </div>

              <div className="form-field">
                <label className="field-label">Device Class / Region</label>
                <div style={{ display: 'flex', gap: 6 }}>
                  <select
                    className="select"
                    value={deviceClass}
                    onChange={(e) => setDeviceClass(e.target.value)}
                  >
                    <option value="desktop">desktop</option>
                    <option value="flagship_ios">flagship_ios</option>
                    <option value="budget_android">budget_android</option>
                    <option value="emulator">emulator</option>
                  </select>
                  <input
                    className="input mono"
                    autoComplete="off"
                    style={{ width: 90 }}
                    value={region}
                    onChange={(e) => setRegion(e.target.value)}
                  />
                </div>
              </div>
            </div>

            {transportMode === 'multipart' && (
              <div className="challenge-panel" style={{ marginTop: 12 }}>
                <div className="micro-label" style={{ marginBottom: 8 }}>
                  Multipart File Artifacts (Selfie / ID / Video Frames)
                </div>
                <div className="form-grid">
                  <div className="form-field">
                    <label className="field-label">Selfie / Frame File</label>
                    <label className="btn btn-secondary btn-sm" style={{ cursor: 'pointer' }}>
                      <Upload size={12} />
                      {selfieFile ? selfieFile.name : 'Attach Selfie Image'}
                      <input
                        type="file"
                        accept="image/*,video/*"
                        style={{ display: 'none' }}
                        onChange={(e) => setSelfieFile(e.target.files?.[0] ?? null)}
                      />
                    </label>
                  </div>

                  <div className="form-field">
                    <label className="field-label">ID Card Image File</label>
                    <label className="btn btn-secondary btn-sm" style={{ cursor: 'pointer' }}>
                      <Upload size={12} />
                      {idFile ? idFile.name : 'Attach ID Card'}
                      <input
                        type="file"
                        accept="image/*"
                        style={{ display: 'none' }}
                        onChange={(e) => setIdFile(e.target.files?.[0] ?? null)}
                      />
                    </label>
                  </div>

                  <div className="form-field full-span">
                    <label className="field-label">Multi-Frame Video Sequence (Optional)</label>
                    <label className="btn btn-secondary btn-sm" style={{ cursor: 'pointer', alignSelf: 'flex-start' }}>
                      <Upload size={12} />
                      {videoFrames.length > 0
                        ? `${videoFrames.length} frame/video file(s) attached`
                        : 'Attach Video or Frame Burst'}
                      <input
                        type="file"
                        multiple
                        accept="image/*,video/*"
                        style={{ display: 'none' }}
                        onChange={(e) => setVideoFrames(Array.from(e.target.files ?? []))}
                      />
                    </label>
                  </div>
                </div>
              </div>
            )}

            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                marginTop: 12,
                flexWrap: 'wrap',
                gap: 8,
              }}
            >
              <label
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 6,
                  fontSize: 11.5,
                  color: 'var(--text-secondary)',
                  cursor: 'pointer',
                }}
              >
                <input
                  type="checkbox"
                  checked={shadowMode}
                  onChange={(e) => setShadowMode(e.target.checked)}
                />
                Evaluate in Shadow Mode (records counterfactual policy action)
              </label>

              <button
                type="submit"
                className="btn btn-reject"
                data-testid="redteam-execute-btn"
                disabled={running}
              >
                {running ? (
                  <>
                    <Loader2 size={14} className="spinner" />
                    Probing Pipeline...
                  </>
                ) : (
                  <>
                    <Flame size={14} />
                    Execute Red-Team Probe
                  </>
                )}
              </button>
            </div>
          </form>
        </section>

        {/* Right: Probe Result */}
        <ScreeningResultCard
          result={result}
          loading={running}
          onInspectCluster={onInspectCluster}
        />
      </div>
    </div>
  );
}
