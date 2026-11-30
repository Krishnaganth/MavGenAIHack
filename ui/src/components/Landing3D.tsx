import { UserButton } from '@clerk/clerk-react';
import {
  Activity,
  ArrowRight,
  ChevronRight,
  GitBranch,
  Layers,
  Lock,
  ScanFace,
  Shield,
  ShieldCheck,
  Sliders,
} from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { SentinelShield } from './SentinelShield';

interface Landing3DProps {
  clerkEnabled: boolean;
  isSignedIn: boolean;
  onEnterConsole: () => void;
  onOpenAuth: (mode?: 'sign_in' | 'sign_up') => void;
}

interface TelemetryNodeSpec {
  lat: number;
  lon: number;
  kind: 'verified' | 'threat' | 'amber';
  label: string;
}

const TELEMETRY_NODES: TelemetryNodeSpec[] = [
  { lat: 19.07, lon: 72.87, kind: 'verified', label: 'IN-MH // STP-01' },
  { lat: 12.97, lon: 77.59, kind: 'verified', label: 'IN-KA // EDGE-04' },
  { lat: 28.61, lon: 77.21, kind: 'threat', label: 'RING-ALPHA // N1' },
  { lat: 29.5, lon: 79.4, kind: 'threat', label: 'RING-ALPHA // N2' },
  { lat: 27.1, lon: 75.8, kind: 'amber', label: 'RING-ALPHA // SUB' },
  { lat: 51.51, lon: -0.13, kind: 'verified', label: 'EU-LON // GATE' },
  { lat: 40.71, lon: -74.01, kind: 'verified', label: 'US-NYC // CORE' },
  { lat: 1.35, lon: 103.82, kind: 'verified', label: 'AP-SIN // MESH' },
  { lat: 25.2, lon: 55.27, kind: 'amber', label: 'ME-DXB // RELAY' },
  { lat: 35.68, lon: 139.65, kind: 'verified', label: 'AP-TYO // NODE' },
  { lat: -23.55, lon: -46.63, kind: 'verified', label: 'SA-GRU // NODE' },
  { lat: 50.11, lon: 8.68, kind: 'threat', label: 'BOT-NET // E4' },
];

const TELEMETRY_ARCS: Array<[number, number, 'cyan' | 'crimson' | 'amber']> = [
  [0, 1, 'cyan'],
  [0, 5, 'cyan'],
  [1, 7, 'cyan'],
  [5, 6, 'cyan'],
  [7, 9, 'cyan'],
  [6, 10, 'cyan'],
  [2, 3, 'crimson'],
  [2, 4, 'amber'],
  [3, 4, 'crimson'],
  [2, 11, 'crimson'],
  [8, 2, 'amber'],
  [0, 8, 'cyan'],
];

function latLonToVec3(latDeg: number, lonDeg: number, radius: number): THREE.Vector3 {
  const phi = ((90 - latDeg) * Math.PI) / 180;
  const theta = ((lonDeg + 180) * Math.PI) / 180;
  return new THREE.Vector3(
    -radius * Math.sin(phi) * Math.cos(theta),
    radius * Math.cos(phi),
    radius * Math.sin(phi) * Math.sin(theta)
  );
}

function checkWebGLAvailable(): boolean {
  try {
    const probe = document.createElement('canvas');
    const gl =
      probe.getContext('webgl2', { failIfMajorPerformanceCaveat: false }) ||
      probe.getContext('webgl', { failIfMajorPerformanceCaveat: false });
    return Boolean(gl);
  } catch {
    return false;
  }
}

function TelemetryCanvas2DFallback() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let angle = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(window.innerWidth * dpr);
      canvas.height = Math.floor(window.innerHeight * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const ro = new ResizeObserver(resize);
    ro.observe(document.documentElement);

    const draw = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      ctx.clearRect(0, 0, w, h);

      const cx = w * 0.68;
      const cy = h * 0.48;
      const r = Math.min(w, h) * 0.31;

      const grad = ctx.createRadialGradient(cx, cy, r * 0.1, cx, cy, r * 1.4);
      grad.addColorStop(0, 'rgba(56, 189, 248, 0.12)');
      grad.addColorStop(0.55, 'rgba(6, 182, 212, 0.04)');
      grad.addColorStop(1, 'rgba(3, 6, 12, 0)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);

      ctx.strokeStyle = 'rgba(30, 41, 59, 0.8)';
      ctx.lineWidth = 1;
      for (let i = -3; i <= 3; i++) {
        const latR = Math.cos((i * Math.PI) / 8) * r;
        const yOff = Math.sin((i * Math.PI) / 8) * r;
        ctx.beginPath();
        ctx.ellipse(cx, cy + yOff, latR, latR * 0.24, 0, 0, Math.PI * 2);
        ctx.stroke();
      }

      for (let j = 0; j < 8; j++) {
        const rot = angle + (j * Math.PI) / 8;
        ctx.strokeStyle = j % 2 === 0 ? 'rgba(56, 189, 248, 0.18)' : 'rgba(30, 41, 59, 0.65)';
        ctx.beginPath();
        ctx.ellipse(cx, cy, Math.abs(Math.cos(rot)) * r + 4, r, 0, 0, Math.PI * 2);
        ctx.stroke();
      }

      const points = TELEMETRY_NODES.map((n, idx) => {
        const theta = ((n.lon + angle * 45) * Math.PI) / 180;
        const phi = (n.lat * Math.PI) / 180;
        const x = cx + Math.cos(phi) * Math.sin(theta) * r;
        const y = cy - Math.sin(phi) * r * 0.85;
        const z = Math.cos(phi) * Math.cos(theta);
        return { x, y, z, kind: n.kind, idx };
      });

      TELEMETRY_ARCS.forEach(([a, b, color], idx) => {
        const p1 = points[a];
        const p2 = points[b];
        if (!p1 || !p2) return;
        ctx.strokeStyle =
          color === 'crimson'
            ? 'rgba(239, 68, 68, 0.48)'
            : color === 'amber'
              ? 'rgba(245, 158, 11, 0.42)'
              : 'rgba(56, 189, 248, 0.36)';
        ctx.lineWidth = color === 'crimson' ? 1.5 : 1;
        ctx.beginPath();
        ctx.moveTo(p1.x, p1.y);
        ctx.quadraticCurveTo(
          (p1.x + p2.x) / 2,
          (p1.y + p2.y) / 2 - 42,
          p2.x,
          p2.y
        );
        ctx.stroke();

        const t = (angle * 0.8 + idx * 0.17) % 1;
        const qx = (1 - t) * (1 - t) * p1.x + 2 * (1 - t) * t * ((p1.x + p2.x) / 2) + t * t * p2.x;
        const qy =
          (1 - t) * (1 - t) * p1.y + 2 * (1 - t) * t * ((p1.y + p2.y) / 2 - 42) + t * t * p2.y;
        ctx.fillStyle = color === 'crimson' ? '#ef4444' : '#38bdf8';
        ctx.beginPath();
        ctx.arc(qx, qy, 2.2, 0, Math.PI * 2);
        ctx.fill();
      });

      points.forEach((p) => {
        ctx.globalAlpha = p.z > -0.2 ? 0.95 : 0.35;
        ctx.fillStyle =
          p.kind === 'threat' ? '#ef4444' : p.kind === 'amber' ? '#f59e0b' : '#38bdf8';
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.kind === 'threat' ? 4 : 3, 0, Math.PI * 2);
        ctx.fill();
      });
      ctx.globalAlpha = 1;

      angle += 0.004;
      rafId = requestAnimationFrame(draw);
    };

    rafId = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
    };
  }, []);

  return <canvas ref={canvasRef} className="landing-webgl-canvas" aria-hidden="true" />;
}

export function Landing3D({
  clerkEnabled,
  isSignedIn,
  onEnterConsole,
  onOpenAuth,
}: Landing3DProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [useFallback, setUseFallback] = useState<boolean>(() => !checkWebGLAvailable());

  useEffect(() => {
    if (useFallback) return;
    const container = mountRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer | null = null;
    let rafId = 0;
    const disposables: Array<{ dispose: () => void }> = [];

    try {
      const width = container.clientWidth || window.innerWidth;
      const height = container.clientHeight || window.innerHeight;

      const scene = new THREE.Scene();
      scene.fog = new THREE.FogExp2(0x03060c, 0.085);

      const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
      camera.position.set(-1.35, 0.35, 7.6);

      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(width, height);
      renderer.setClearColor(0x03060c, 1);
      renderer.domElement.className = 'landing-webgl-canvas';
      renderer.domElement.setAttribute('aria-hidden', 'true');
      container.innerHTML = '';
      container.appendChild(renderer.domElement);

      const handleContextLost = (ev: Event) => {
        ev.preventDefault();
        setUseFallback(true);
      };
      renderer.domElement.addEventListener('webglcontextlost', handleContextLost, false);

      const globeGroup = new THREE.Group();
      globeGroup.position.set(1.25, -0.05, 0);
      scene.add(globeGroup);

      const RADIUS = 2.35;

      // Dark obsidian inner core for depth occlusion
      const coreGeo = new THREE.SphereGeometry(RADIUS * 0.965, 36, 36);
      const coreMat = new THREE.MeshBasicMaterial({
        color: 0x03060c,
        transparent: true,
        opacity: 0.84,
      });
      disposables.push(coreGeo, coreMat);
      globeGroup.add(new THREE.Mesh(coreGeo, coreMat));

      // Slate structural geodesic mesh
      const innerIco = new THREE.IcosahedronGeometry(RADIUS * 0.985, 3);
      const innerEdges = new THREE.EdgesGeometry(innerIco);
      const innerLineMat = new THREE.LineBasicMaterial({
        color: 0x1e293b,
        transparent: true,
        opacity: 0.65,
      });
      disposables.push(innerIco, innerEdges, innerLineMat);
      globeGroup.add(new THREE.LineSegments(innerEdges, innerLineMat));

      // Precision cyan outer geodesic lattice
      const outerIco = new THREE.IcosahedronGeometry(RADIUS, 2);
      const outerEdges = new THREE.EdgesGeometry(outerIco);
      const outerLineMat = new THREE.LineBasicMaterial({
        color: 0x38bdf8,
        transparent: true,
        opacity: 0.18,
      });
      disposables.push(outerIco, outerEdges, outerLineMat);
      globeGroup.add(new THREE.LineSegments(outerEdges, outerLineMat));

      // Vertex particle cloud sampled from geodesic vertices
      const posAttr = innerIco.getAttribute('position');
      const particlePositions = new Float32Array(posAttr.count * 3);
      for (let i = 0; i < posAttr.count; i++) {
        const vx = posAttr.getX(i) * 1.018;
        const vy = posAttr.getY(i) * 1.018;
        const vz = posAttr.getZ(i) * 1.018;
        particlePositions[i * 3] = vx;
        particlePositions[i * 3 + 1] = vy;
        particlePositions[i * 3 + 2] = vz;
      }
      const vertexCloudGeo = new THREE.BufferGeometry();
      vertexCloudGeo.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));
      const vertexCloudMat = new THREE.PointsMaterial({
        color: 0x38bdf8,
        size: 0.032,
        transparent: true,
        opacity: 0.55,
      });
      disposables.push(vertexCloudGeo, vertexCloudMat);
      globeGroup.add(new THREE.Points(vertexCloudGeo, vertexCloudMat));

      // Ambient outer telemetry dust cloud
      const ambientCount = 220;
      const ambientPos = new Float32Array(ambientCount * 3);
      for (let i = 0; i < ambientCount; i++) {
        const r = 3.2 + (i % 7) * 0.42;
        const theta = i * 2.3999632;
        const phi = Math.acos(1 - (2 * (i + 0.5)) / ambientCount);
        ambientPos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
        ambientPos[i * 3 + 1] = r * Math.cos(phi);
        ambientPos[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);
      }
      const ambientGeo = new THREE.BufferGeometry();
      ambientGeo.setAttribute('position', new THREE.BufferAttribute(ambientPos, 3));
      const ambientMat = new THREE.PointsMaterial({
        color: 0x64748b,
        size: 0.028,
        transparent: true,
        opacity: 0.48,
      });
      disposables.push(ambientGeo, ambientMat);
      scene.add(new THREE.Points(ambientGeo, ambientMat));

      // Orbital threat/telemetry rings
      const makeOrbitalRing = (ringRadius: number, colorHex: number, opacity: number, tiltX: number, tiltZ: number) => {
        const pts: THREE.Vector3[] = [];
        const segments = 96;
        for (let i = 0; i < segments; i++) {
          const a = (i / segments) * Math.PI * 2;
          pts.push(new THREE.Vector3(Math.cos(a) * ringRadius, 0, Math.sin(a) * ringRadius));
        }
        const geo = new THREE.BufferGeometry().setFromPoints(pts);
        const mat = new THREE.LineBasicMaterial({ color: colorHex, transparent: true, opacity });
        const ring = new THREE.LineLoop(geo, mat);
        ring.rotation.x = tiltX;
        ring.rotation.z = tiltZ;
        disposables.push(geo, mat);
        globeGroup.add(ring);
        return ring;
      };

      const ringPrimary = makeOrbitalRing(2.85, 0x38bdf8, 0.24, 0.42, -0.28);
      const ringThreat = makeOrbitalRing(3.15, 0xf59e0b, 0.16, -0.58, 0.35);

      // Entity & Threat Nodes on surface
      const nodeVectors = TELEMETRY_NODES.map((n) => latLonToVec3(n.lat, n.lon, RADIUS * 1.015));
      const nodeGeo = new THREE.SphereGeometry(0.055, 14, 14);
      const haloGeo = new THREE.RingGeometry(0.085, 0.125, 24);
      const cyanNodeMat = new THREE.MeshBasicMaterial({ color: 0x38bdf8 });
      const threatNodeMat = new THREE.MeshBasicMaterial({ color: 0xef4444 });
      const amberNodeMat = new THREE.MeshBasicMaterial({ color: 0xf59e0b });
      const threatHaloMat = new THREE.MeshBasicMaterial({
        color: 0xef4444,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.65,
      });
      disposables.push(nodeGeo, haloGeo, cyanNodeMat, threatNodeMat, amberNodeMat, threatHaloMat);

      const threatHalos: THREE.Mesh[] = [];
      TELEMETRY_NODES.forEach((node, idx) => {
        const pos = nodeVectors[idx];
        const mat =
          node.kind === 'threat'
            ? threatNodeMat
            : node.kind === 'amber'
              ? amberNodeMat
              : cyanNodeMat;
        const mesh = new THREE.Mesh(nodeGeo, mat);
        mesh.position.copy(pos);
        globeGroup.add(mesh);

        if (node.kind === 'threat') {
          const halo = new THREE.Mesh(haloGeo, threatHaloMat);
          halo.position.copy(pos.clone().multiplyScalar(1.01));
          halo.lookAt(pos.clone().multiplyScalar(2));
          globeGroup.add(halo);
          threatHalos.push(halo);
        }
      });

      // Curved 3D Bezier telemetry arcs + animated pulse spheres
      const pulseGeo = new THREE.SphereGeometry(0.036, 10, 10);
      const cyanArcMat = new THREE.LineBasicMaterial({
        color: 0x38bdf8,
        transparent: true,
        opacity: 0.38,
      });
      const crimsonArcMat = new THREE.LineBasicMaterial({
        color: 0xef4444,
        transparent: true,
        opacity: 0.62,
      });
      const amberArcMat = new THREE.LineBasicMaterial({
        color: 0xf59e0b,
        transparent: true,
        opacity: 0.52,
      });
      disposables.push(pulseGeo, cyanArcMat, crimsonArcMat, amberArcMat);

      const pulses: Array<{
        curve: THREE.QuadraticBezierCurve3;
        mesh: THREE.Mesh;
        speed: number;
        offset: number;
      }> = [];

      TELEMETRY_ARCS.forEach(([startIdx, endIdx, tone], arcIdx) => {
        const start = nodeVectors[startIdx];
        const end = nodeVectors[endIdx];
        if (!start || !end) return;

        const mid = start.clone().add(end).multiplyScalar(0.5);
        const arcLift = start.distanceTo(end) * 0.42;
        mid.normalize().multiplyScalar(RADIUS + arcLift);

        const curve = new THREE.QuadraticBezierCurve3(start, mid, end);
        const arcPoints = curve.getPoints(36);
        const arcGeo = new THREE.BufferGeometry().setFromPoints(arcPoints);
        const arcMat =
          tone === 'crimson' ? crimsonArcMat : tone === 'amber' ? amberArcMat : cyanArcMat;
        disposables.push(arcGeo);
        globeGroup.add(new THREE.Line(arcGeo, arcMat));

        const pulseMat =
          tone === 'crimson' ? threatNodeMat : tone === 'amber' ? amberNodeMat : cyanNodeMat;
        const pulseMesh = new THREE.Mesh(pulseGeo, pulseMat);
        globeGroup.add(pulseMesh);
        pulses.push({
          curve,
          mesh: pulseMesh,
          speed: tone === 'crimson' ? 0.34 : 0.22,
          offset: (arcIdx * 0.19) % 1,
        });
      });

      let targetMouseX = 0;
      let targetMouseY = 0;
      let currentMouseX = 0;
      let currentMouseY = 0;

      const onMouseMove = (e: MouseEvent) => {
        targetMouseX = (e.clientX / window.innerWidth - 0.5) * 2;
        targetMouseY = (e.clientY / window.innerHeight - 0.5) * 2;
      };
      window.addEventListener('mousemove', onMouseMove, { passive: true });

      const ro = new ResizeObserver(() => {
        if (!renderer || !container) return;
        const w = container.clientWidth || window.innerWidth;
        const h = container.clientHeight || window.innerHeight;
        if (w <= 0 || h <= 0) return;
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      });
      ro.observe(container);

      const startTimeMs = performance.now();
      const animate = () => {
        const elapsed = (performance.now() - startTimeMs) / 1000;

        currentMouseX += (targetMouseX - currentMouseX) * 0.045;
        currentMouseY += (targetMouseY - currentMouseY) * 0.045;

        globeGroup.rotation.y = elapsed * 0.14 + currentMouseX * 0.35;
        globeGroup.rotation.x = 0.22 + currentMouseY * 0.18;
        ringPrimary.rotation.z = -0.28 + elapsed * 0.08;
        ringThreat.rotation.z = 0.35 - elapsed * 0.06;

        const haloScale = 1 + 0.28 * Math.sin(elapsed * 3.4);
        threatHalos.forEach((h) => h.scale.setScalar(haloScale));

        pulses.forEach((p) => {
          const t = (elapsed * p.speed + p.offset) % 1;
          p.curve.getPoint(t, p.mesh.position);
        });

        camera.position.x = -1.35 + currentMouseX * 0.35;
        camera.position.y = 0.35 - currentMouseY * 0.25;
        camera.lookAt(0.45, 0, 0);

        renderer?.render(scene, camera);
        rafId = requestAnimationFrame(animate);
      };
      rafId = requestAnimationFrame(animate);

      return () => {
        cancelAnimationFrame(rafId);
        window.removeEventListener('mousemove', onMouseMove);
        ro.disconnect();
        if (renderer) {
          renderer.domElement.removeEventListener('webglcontextlost', handleContextLost);
          renderer.dispose();
        }
        disposables.forEach((item) => item.dispose());
      };
    } catch {
      setUseFallback(true);
      if (renderer) {
        renderer.dispose();
      }
      return undefined;
    }
  }, [useFallback]);

  const handleConsoleCta = () => {
    if (clerkEnabled && !isSignedIn) {
      onOpenAuth('sign_in');
      return;
    }
    onEnterConsole();
  };

  return (
    <div className="landing-root" data-testid="landing-page">
      {/* 3D WebGL Telemetry Backdrop */}
      <div className="landing-canvas-layer" ref={mountRef}>
        {useFallback && <TelemetryCanvas2DFallback />}
      </div>
      <div className="landing-vignette" aria-hidden="true" />

      {/* Top Navigation Bar */}
      <header className="landing-topbar">
        <div className="landing-topbar-inner">
          <div className="landing-brand">
            <SentinelShield size={32} variant="header" />
            <div className="landing-brand-text">
              <span className="landing-brand-name">SentinelKYC</span>
              <span className="landing-brand-divider" aria-hidden="true">
                /
              </span>
              <span className="landing-brand-sub">AUTONOMOUS IDENTITY TELEMETRY</span>
            </div>
          </div>

          <nav className="landing-nav" aria-label="Landing Navigation">
            <a href="#architecture" className="landing-nav-link">
              Architecture
            </a>
            <a href="#capabilities" className="landing-nav-link">
              Capabilities
            </a>

            {clerkEnabled && !isSignedIn && (
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                data-testid="landing-signin-btn"
                onClick={() => onOpenAuth('sign_in')}
              >
                Sign In
              </button>
            )}

            {clerkEnabled && isSignedIn && (
              <div className="landing-user-chip">
                <UserButton />
              </div>
            )}

            <button
              type="button"
              className="btn btn-primary btn-sm"
              data-testid="topbar-enter-console-btn"
              onClick={handleConsoleCta}
            >
              Launch Command Console
              <ChevronRight size={13} />
            </button>
          </nav>
        </div>
      </header>

      {/* Main Content Overlay */}
      <main className="landing-main">
        <section className="landing-hero">
          <div className="landing-hero-copy">
            <div className="landing-eyebrow">
              <span className="landing-status-dot" aria-hidden="true" />
              MULTIMODAL BIOMETRIC &amp; GRAPH DEFENSE PLATFORM
            </div>

            <h1 className="landing-headline">
              Defeat Deepfakes and Synthetic Mule Rings Before Account Origination
            </h1>

            <p className="landing-subheadline">
              Real-time liveness forensics, document tampering analysis, multi-entity link graphs,
              and calibrated risk routing with exact Coalition Shapley explainability.
            </p>

            <div className="landing-cta-row">
              <button
                type="button"
                className="landing-cta-primary btn-cta-hero"
                data-testid="enter-console-btn"
                onClick={handleConsoleCta}
              >
                <span>Launch Command Console</span>
                <ArrowRight size={15} />
              </button>

              <a href="#architecture" className="landing-cta-secondary">
                Explore 4-Layer Architecture
              </a>
            </div>

            <div className="landing-telemetry-strip">
              <div className="landing-metric-tile">
                <span className="landing-metric-value">R1–R4</span>
                <span className="landing-metric-label">Signal Fusion</span>
              </div>
              <div className="landing-metric-tile">
                <span className="landing-metric-value">2^7</span>
                <span className="landing-metric-label">Exact Shapley Attribution</span>
              </div>
              <div className="landing-metric-tile">
                <span className="landing-metric-value">5-Tier</span>
                <span className="landing-metric-label">Adaptive Policy Routing</span>
              </div>
              <div className="landing-metric-tile">
                <span className="landing-metric-value">HMAC / SHA-256</span>
                <span className="landing-metric-label">Hash-Chained Audit Log</span>
              </div>
            </div>
          </div>

          <aside className="landing-telemetry-hud" aria-label="Live Network Threat Readout">
            <div className="hud-panel">
              <div className="hud-emblem-bar">
                <SentinelShield size={44} variant="hero" />
                <div>
                  <div className="micro-label" style={{ color: 'var(--accent-sky)' }}>
                    AUTONOMOUS CORE
                  </div>
                  <div className="mono" style={{ fontSize: 12, fontWeight: 700, color: 'var(--text-bright)' }}>
                    SENTINEL ENGINE v4.2
                  </div>
                </div>
                <span className="badge badge-cyan" style={{ marginLeft: 'auto' }}>LIVE</span>
              </div>
              <div className="hud-panel-header">
                <span className="mono">MESH // RING-TOPOLOGY MONITOR</span>
                <span className="mono" style={{ fontSize: 10, color: '#34d399' }}>SYNCED</span>
              </div>
              <div className="hud-row">
                <span className="hud-key">ACTIVE GEODESIC NODES</span>
                <span className="hud-val mono">12 CORRIDORS</span>
              </div>
              <div className="hud-row">
                <span className="hud-key">MULE-RING CLUSTER ISOLATION</span>
                <span className="hud-val mono" style={{ color: '#f87171' }}>
                  RING-ALPHA (3 LINKED)
                </span>
              </div>
              <div className="hud-row">
                <span className="hud-key">CALIBRATION ENGINE</span>
                <span className="hud-val mono">SIGMOID + 5-BOOT</span>
              </div>
              <div className="hud-row">
                <span className="hud-key">ATTESTATION CHAIN</span>
                <span className="hud-val mono" style={{ color: '#34d399' }}>
                  VERIFIED SHA-256
                </span>
              </div>
            </div>
          </aside>
        </section>

        {/* 4-Layer Autonomous Defense Matrix */}
        <section id="architecture" className="landing-section">
          <div className="landing-section-head">
            <span className="micro-label" style={{ color: 'var(--accent-sky)' }}>
              SYSTEM ARCHITECTURE
            </span>
            <h2 className="landing-section-title">4-Layer Autonomous Defense Matrix</h2>
          </div>

          <div className="landing-matrix-grid">
            <article className="landing-matrix-card">
              <div className="matrix-card-top">
                <span className="matrix-index mono">01 / Biometric Liveness &amp; Replay</span>
                <ScanFace size={16} color="#38bdf8" />
              </div>
              <p className="matrix-card-desc">
                Dynamic challenge-response verification combined with spatial moiré scanline
                detection, boundary chroma-bleed analysis, and frame-level spoofing telemetry.
              </p>
              <div className="matrix-card-tags">
                <span className="tag-chip">R1 LIVENESS</span>
                <span className="tag-chip">REPLAY GUARD</span>
              </div>
            </article>

            <article className="landing-matrix-card">
              <div className="matrix-card-top">
                <span className="matrix-index mono">02 / Document Forensics &amp; Cross-Check</span>
                <Layers size={16} color="#38bdf8" />
              </div>
              <p className="matrix-card-desc">
                Error Level Analysis (ELA) tamper heatmaps, Verhoeff &amp; PAN structural checksum
                validation, and deterministic form-to-document identity reconciliation.
              </p>
              <div className="matrix-card-tags">
                <span className="tag-chip">R2 FORENSICS</span>
                <span className="tag-chip">ELA HEATMAP</span>
              </div>
            </article>

            <article className="landing-matrix-card">
              <div className="matrix-card-top">
                <span className="matrix-index mono">03 / Entity-Link Ring Topology</span>
                <GitBranch size={16} color="#f59e0b" />
              </div>
              <p className="matrix-card-desc">
                Multi-entity bipartite graph analysis correlating shared devices, IP subnets,
                telephony, and identity tokens to propagate Bayesian log-odds ring contagion.
              </p>
              <div className="matrix-card-tags">
                <span className="tag-chip">R3 LINK GRAPH</span>
                <span className="tag-chip">MULE CLUSTERS</span>
              </div>
            </article>

            <article className="landing-matrix-card">
              <div className="matrix-card-top">
                <span className="matrix-index mono">04 / Calibrated Policy &amp; Active Learning</span>
                <Sliders size={16} color="#10b981" />
              </div>
              <p className="matrix-card-desc">
                Epistemic uncertainty escalation, product-specific expected-cost optimization,
                analyst feedback ingestion, and Champion/Challenger model promotion gates.
              </p>
              <div className="matrix-card-tags">
                <span className="tag-chip">R4 POLICY</span>
                <span className="tag-chip">2^7 SHAPLEY</span>
              </div>
            </article>
          </div>
        </section>

        {/* Enterprise Compliance & Control Strip */}
        <section id="capabilities" className="landing-compliance-strip">
          <div className="compliance-item">
            <ShieldCheck size={16} color="#38bdf8" />
            <div>
              <div className="compliance-title">Maker-Checker Dual Control</div>
              <div className="compliance-sub">Two-person sign-off on hard rejections &amp; policy promotions</div>
            </div>
          </div>
          <div className="compliance-item">
            <Lock size={16} color="#10b981" />
            <div>
              <div className="compliance-title">PII Redaction by Default</div>
              <div className="compliance-sub">Tokenized views across queues, exports &amp; audit streams</div>
            </div>
          </div>
          <div className="compliance-item">
            <Activity size={16} color="#f59e0b" />
            <div>
              <div className="compliance-title">Champion / Challenger Model Gating</div>
              <div className="compliance-sub">Automated ROC-AUC, ECE &amp; fairness parity regression checks</div>
            </div>
          </div>
          <div className="compliance-item">
            <Shield size={16} color="#38bdf8" />
            <div>
              <div className="compliance-title">RBI V-CIP &amp; DPDP Aligned Controls</div>
              <div className="compliance-sub">Human-in-the-loop escalation &amp; configurable retention TTL</div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
