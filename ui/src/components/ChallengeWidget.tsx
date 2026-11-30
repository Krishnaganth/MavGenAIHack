import { Camera, RefreshCw, Upload, VideoOff } from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';
import { getNextChallenge } from '../api/client';
import type { ChallengePrompt } from '../types';

interface ChallengeWidgetProps {
  deterministicMode: boolean;
  onDeterministicModeChange: (val: boolean) => void;
  challenge: ChallengePrompt | null;
  onChallengeLoaded: (prompt: ChallengePrompt | null) => void;
  challengeResponse: string;
  onChallengeResponseChange: (val: string) => void;
  selfieB64: string;
  onSelfieChange: (b64: string) => void;
  idImageB64: string;
  onIdImageChange: (b64: string) => void;
}

function readFileAsDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        resolve(reader.result);
      } else {
        reject(new Error('Unable to read file as base64 data URL'));
      }
    };
    reader.onerror = () => reject(new Error('File read failed'));
    reader.readAsDataURL(file);
  });
}

function extractFrameFromVideoFile(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const video = document.createElement('video');
    video.preload = 'metadata';
    video.muted = true;
    video.playsInline = true;

    video.onloadeddata = () => {
      try {
        const canvas = document.createElement('canvas');
        canvas.width = video.videoWidth || 320;
        canvas.height = video.videoHeight || 240;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          URL.revokeObjectURL(url);
          reject(new Error('Canvas 2D context unavailable'));
          return;
        }
        ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
        const dataUrl = canvas.toDataURL('image/jpeg', 0.9);
        URL.revokeObjectURL(url);
        resolve(dataUrl);
      } catch (err) {
        URL.revokeObjectURL(url);
        reject(err);
      }
    };

    video.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error('Unable to decode uploaded video frame'));
    };
    video.src = url;
  });
}

export function ChallengeWidget({
  deterministicMode,
  onDeterministicModeChange,
  challenge,
  onChallengeLoaded,
  challengeResponse,
  onChallengeResponseChange,
  selfieB64,
  onSelfieChange,
  idImageB64,
  onIdImageChange,
}: ChallengeWidgetProps) {
  const [loadingChallenge, setLoadingChallenge] = useState(false);
  const [challengeError, setChallengeError] = useState<string | null>(null);
  const [webcamActive, setWebcamActive] = useState(false);
  const [webcamError, setWebcamError] = useState<string | null>(null);

  const videoRef = useRef<HTMLVideoElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);

  const stopWebcam = useCallback(() => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((t) => t.stop());
      streamRef.current = null;
    }
    setWebcamActive(false);
  }, []);

  const fetchChallenge = useCallback(
    async (deterministic: boolean) => {
      setLoadingChallenge(true);
      setChallengeError(null);
      try {
        const next = await getNextChallenge(deterministic);
        onChallengeLoaded(next);
        if (deterministic && next.deterministic_token) {
          onChallengeResponseChange(next.deterministic_token);
        }
      } catch (err) {
        setChallengeError(
          err instanceof Error ? err.message : 'Unable to fetch challenge prompt'
        );
      } finally {
        setLoadingChallenge(false);
      }
    },
    [onChallengeLoaded, onChallengeResponseChange]
  );

  useEffect(() => {
    fetchChallenge(deterministicMode);
  }, [deterministicMode, fetchChallenge]);

  useEffect(() => {
    return () => {
      stopWebcam();
    };
  }, [stopWebcam]);

  const handleStartWebcam = async () => {
    setWebcamError(null);
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      setWebcamError('Webcam API unavailable in this browser context. Please use file upload.');
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: false });
      streamRef.current = stream;
      setWebcamActive(true);
      requestAnimationFrame(() => {
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          videoRef.current.play().catch(() => {});
        }
      });
    } catch (err) {
      setWebcamError(
        err instanceof Error
          ? `Camera unavailable (${err.message}). Use file upload fallback below.`
          : 'Camera unavailable. Use file upload fallback below.'
      );
    }
  };

  const handleCaptureFrame = () => {
    const video = videoRef.current;
    if (!video) return;
    const canvas = document.createElement('canvas');
    canvas.width = video.videoWidth || 480;
    canvas.height = video.videoHeight || 360;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
    onSelfieChange(canvas.toDataURL('image/jpeg', 0.9));
    stopWebcam();
  };

  const handleSelfieUpload = async (file: File | undefined) => {
    if (!file) return;
    try {
      if (file.type.startsWith('video/')) {
        const frame = await extractFrameFromVideoFile(file);
        onSelfieChange(frame);
      } else {
        const dataUrl = await readFileAsDataUrl(file);
        onSelfieChange(dataUrl);
      }
    } catch (err) {
      setWebcamError(err instanceof Error ? err.message : 'Failed to process selfie/video file');
    }
  };

  const handleIdUpload = async (file: File | undefined) => {
    if (!file) return;
    try {
      const dataUrl = await readFileAsDataUrl(file);
      onIdImageChange(dataUrl);
    } catch (err) {
      setWebcamError(err instanceof Error ? err.message : 'Failed to process ID image file');
    }
  };

  return (
    <div className="challenge-panel" data-testid="challenge-widget">
      <div className="challenge-header">
        <div>
          <strong style={{ fontSize: 12, color: 'var(--text-bright)', letterSpacing: '0.02em' }}>
            R1 Liveness Challenge Agent
          </strong>
          <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>
            Dynamic liveness directive + live webcam capture or artifact upload
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
          <label
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 5,
              fontSize: 11.5,
              cursor: 'pointer',
              fontWeight: 600,
              color: 'var(--text-secondary)',
            }}
          >
            <input
              type="checkbox"
              data-testid="deterministic-mode-toggle"
              checked={deterministicMode}
              onChange={(e) => onDeterministicModeChange(e.target.checked)}
            />
            Deterministic Test Mode
          </label>

          <button
            type="button"
            className="btn btn-secondary btn-sm"
            data-testid="new-challenge-btn"
            onClick={() => fetchChallenge(deterministicMode)}
            disabled={loadingChallenge}
          >
            <RefreshCw size={12} className={loadingChallenge ? 'spinner' : ''} />
            New Challenge
          </button>
        </div>
      </div>

      {challengeError && (
        <div className="banner-alert banner-error" style={{ marginBottom: 9 }}>
          <span>{challengeError}</span>
        </div>
      )}

      {challenge ? (
        <div className="challenge-prompt-box" data-testid="challenge-prompt-box">
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 8,
              marginBottom: 4,
            }}
          >
            <span className="badge badge-cyan">{challenge.challenge_type}</span>
            <span className="mono" style={{ fontSize: 10.5, color: 'var(--text-muted)' }}>
              CHALLENGE {challenge.challenge_id}
            </span>
          </div>
          <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--text-bright)' }}>
            {challenge.prompt_text}
          </div>
          {challenge.deterministic_token && (
            <div style={{ fontSize: 11, color: 'var(--accent-sky)', marginTop: 4 }} className="mono">
              DET TOKEN: {challenge.deterministic_token}
            </div>
          )}
        </div>
      ) : (
        <div className="challenge-prompt-box" style={{ color: 'var(--text-muted)' }}>
          Loading challenge directive...
        </div>
      )}

      <div className="form-field">
        <label htmlFor="challenge-response-input" className="field-label">
          Challenge Response Token / Confirmation
        </label>
        <input
          id="challenge-response-input"
          data-testid="challenge-response-input"
          className="input mono"
          type="text"
          autoComplete="off"
          placeholder="Enter spoken phrase, digits, or action confirmation..."
          value={challengeResponse}
          onChange={(e) => onChallengeResponseChange(e.target.value)}
        />
      </div>

      {webcamError && (
        <div className="banner-alert banner-warn" style={{ marginTop: 9, marginBottom: 0 }}>
          <span>
            <VideoOff size={13} style={{ verticalAlign: 'text-bottom', marginRight: 5 }} />
            {webcamError}
          </span>
        </div>
      )}

      <div className="media-upload-grid">
        {/* Selfie / Video */}
        <div className="media-box">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <strong style={{ fontSize: 11.5, color: 'var(--text-primary)' }}>
              Selfie / Video Frame
            </strong>
            {selfieB64 && (
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                style={{ padding: '2px 7px', fontSize: 10.5 }}
                onClick={() => onSelfieChange('')}
              >
                Clear
              </button>
            )}
          </div>

          {webcamActive ? (
            <>
              <video
                ref={videoRef}
                autoPlay
                playsInline
                muted
                className="media-preview"
              />
              <div style={{ display: 'flex', gap: 6 }}>
                <button
                  type="button"
                  className="btn btn-primary btn-sm"
                  onClick={handleCaptureFrame}
                >
                  Capture Frame
                </button>
                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  onClick={stopWebcam}
                >
                  Cancel
                </button>
              </div>
            </>
          ) : selfieB64 ? (
            <img src={selfieB64} alt="Selfie preview" className="media-preview" />
          ) : (
            <div className="media-placeholder">
              <Camera size={18} />
              <span>No selfie uploaded</span>
            </div>
          )}

          <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
            {!webcamActive && (
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={handleStartWebcam}
              >
                <Camera size={12} />
                Webcam
              </button>
            )}
            <label className="btn btn-secondary btn-sm" style={{ cursor: 'pointer' }}>
              <Upload size={12} />
              Upload Selfie/Video
              <input
                type="file"
                accept="image/*,video/*"
                data-testid="selfie-file-input"
                style={{ display: 'none' }}
                onChange={(e) => handleSelfieUpload(e.target.files?.[0])}
              />
            </label>
          </div>
        </div>

        {/* ID Card Image */}
        <div className="media-box">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <strong style={{ fontSize: 11.5, color: 'var(--text-primary)' }}>
              ID Document Image
            </strong>
            {idImageB64 && (
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                style={{ padding: '2px 7px', fontSize: 10.5 }}
                onClick={() => onIdImageChange('')}
              >
                Clear
              </button>
            )}
          </div>

          {idImageB64 ? (
            <img src={idImageB64} alt="ID Document preview" className="media-preview" />
          ) : (
            <div className="media-placeholder">
              <Upload size={18} />
              <span>No ID image uploaded</span>
            </div>
          )}

          <label
            className="btn btn-secondary btn-sm"
            style={{ cursor: 'pointer', alignSelf: 'flex-start' }}
          >
            <Upload size={12} />
            Upload ID Card
            <input
              type="file"
              accept="image/*"
              data-testid="id-file-input"
              style={{ display: 'none' }}
              onChange={(e) => handleIdUpload(e.target.files?.[0])}
            />
          </label>
        </div>
      </div>
    </div>
  );
}
