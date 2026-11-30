import { useId } from 'react';

interface SentinelShieldProps {
  size?: number;
  variant?: 'hero' | 'header';
  className?: string;
}

/**
 * Bespoke multi-layer animated SVG shield emblem for SentinelKYC.
 * Renders an obsidian geometric frame with cyan-sky gradient strokes,
 * inner hexagonal biometric core, precision circuit traces, rotating
 * orbital radar arc, and a clipped vertical biometric scan sweep.
 */
export function SentinelShield({
  size = 34,
  variant = 'header',
  className = '',
}: SentinelShieldProps) {
  const rawId = useId();
  const uid = rawId.replace(/[^a-zA-Z0-9_-]/g, '');
  const strokeGradId = `shield-stroke-${uid}`;
  const fillGradId = `shield-fill-${uid}`;
  const scanGradId = `shield-scan-${uid}`;
  const coreGlowId = `shield-core-${uid}`;
  const clipId = `shield-clip-${uid}`;

  const isHero = variant === 'hero';

  return (
    <span
      className={`sentinel-shield sentinel-shield-${variant} ${className}`.trim()}
      style={{ width: size, height: size }}
      aria-hidden="true"
    >
      <svg
        width={size}
        height={size}
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="sentinel-shield-svg"
      >
        <defs>
          <linearGradient id={strokeGradId} x1="10" y1="6" x2="54" y2="58" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#38BDF8" />
            <stop offset="52%" stopColor="#0EA5E9" />
            <stop offset="100%" stopColor="#06B6D4" />
          </linearGradient>

          <linearGradient id={fillGradId} x1="32" y1="8" x2="32" y2="57" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#111D30" />
            <stop offset="55%" stopColor="#09101D" />
            <stop offset="100%" stopColor="#04070E" />
          </linearGradient>

          <linearGradient id={scanGradId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#38BDF8" stopOpacity="0" />
            <stop offset="50%" stopColor="#38BDF8" stopOpacity={isHero ? '0.45' : '0.36'} />
            <stop offset="85%" stopColor="#06B6D4" stopOpacity="0.65" />
            <stop offset="100%" stopColor="#38BDF8" stopOpacity="0" />
          </linearGradient>

          <radialGradient id={coreGlowId} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#38BDF8" stopOpacity={isHero ? '0.42' : '0.32'} />
            <stop offset="65%" stopColor="#0EA5E9" stopOpacity="0.1" />
            <stop offset="100%" stopColor="#06B6D4" stopOpacity="0" />
          </radialGradient>

          <clipPath id={clipId}>
            <path d="M32 9.5L50.5 16.5V30.8C50.5 42.1 42.5 51.2 32 55.2C21.5 51.2 13.5 42.1 13.5 30.8V16.5L32 9.5Z" />
          </clipPath>
        </defs>

        {/* Soft ambient halo */}
        <circle cx="32" cy="32" r={isHero ? 26 : 23} fill={`url(#${coreGlowId})`} />

        {/* Rotating outer orbital radar ring */}
        <g className="sentinel-shield-orbit">
          <circle
            cx="32"
            cy="32"
            r="28.5"
            stroke="#38BDF8"
            strokeOpacity={isHero ? '0.38' : '0.28'}
            strokeWidth="1"
            strokeDasharray="16 8 4 8"
            strokeLinecap="round"
          />
          <circle
            cx="32"
            cy="3.5"
            r="1.4"
            fill="#38BDF8"
            fillOpacity={isHero ? '0.95' : '0.75'}
          />
          <circle
            cx="32"
            cy="60.5"
            r="1.1"
            fill="#06B6D4"
            fillOpacity="0.7"
          />
        </g>

        {/* Outer geometric obsidian shield frame */}
        <path
          d="M32 7.5L52.5 15.2V30.8C52.5 43.2 43.7 53.2 32 57.5C20.3 53.2 11.5 43.2 11.5 30.8V15.2L32 7.5Z"
          fill={`url(#${fillGradId})`}
          stroke={`url(#${strokeGradId})`}
          strokeWidth={isHero ? '1.85' : '1.7'}
          strokeLinejoin="round"
        />

        {/* Inner chamfered shield frame */}
        <path
          d="M32 10.6L49.4 17.1V30.6C49.4 41.2 41.9 49.7 32 53.6C22.1 49.7 14.6 41.2 14.6 30.6V17.1L32 10.6Z"
          stroke="#38BDF8"
          strokeOpacity="0.24"
          strokeWidth="0.9"
          strokeLinejoin="round"
        />

        {/* Clipped interior telemetry & biometric scan sweep */}
        <g clipPath={`url(#${clipId})`}>
          {/* Precision circuit traces */}
          <path
            d="M15.5 23.5H21.5L24.5 26.5M48.5 23.5H42.5L39.5 26.5M17 37.5H22.5L25.5 34.5M47 37.5H41.5L38.5 34.5M32 12V20.5M32 41.5V52.5"
            stroke="#0EA5E9"
            strokeOpacity="0.45"
            strokeWidth="1"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Micro circuit via nodes */}
          <circle cx="15.5" cy="23.5" r="1.1" fill="#38BDF8" fillOpacity="0.7" />
          <circle cx="48.5" cy="23.5" r="1.1" fill="#38BDF8" fillOpacity="0.7" />
          <circle cx="17" cy="37.5" r="1.1" fill="#06B6D4" fillOpacity="0.7" />
          <circle cx="47" cy="37.5" r="1.1" fill="#06B6D4" fillOpacity="0.7" />

          {/* Animated vertical biometric scan sweep */}
          <g className="sentinel-shield-scan">
            <rect x="12" y="10" width="40" height="10" fill={`url(#${scanGradId})`} />
            <line
              x1="13"
              y1="17"
              x2="51"
              y2="17"
              stroke="#7DD3FC"
              strokeOpacity="0.85"
              strokeWidth="1.1"
            />
          </g>
        </g>

        {/* Inner hexagonal biometric core node */}
        <polygon
          points="32,21.5 40,26.1 40,35.4 32,40 24,35.4 24,26.1"
          fill="#071120"
          stroke={`url(#${strokeGradId})`}
          strokeWidth="1.45"
          strokeLinejoin="round"
        />
        <polygon
          points="32,24.8 37.2,27.8 37.2,33.7 32,36.7 26.8,33.7 26.8,27.8"
          stroke="#38BDF8"
          strokeOpacity="0.35"
          strokeWidth="0.85"
          strokeLinejoin="round"
        />

        {/* Biometric core pulse node */}
        <circle
          cx="32"
          cy="30.8"
          r="2.6"
          fill="#38BDF8"
          className="sentinel-shield-core-dot"
        />
        <circle cx="32" cy="30.8" r="1.1" fill="#F8FAFC" />
      </svg>
    </span>
  );
}
