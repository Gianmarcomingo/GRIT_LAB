import React from 'react';

interface ClimbingWallBackgroundProps {
  variant?: 'hero' | 'bands-a' | 'bands-b' | 'cta';
  className?: string;
}

/**
 * Faceted geometric SVG overlay evoking a modern indoor climbing wall
 * constructed from intersecting dark anthracite triangular panels.
 */
export default function ClimbingWallBackground({
  variant = 'bands-a',
  className = '',
}: ClimbingWallBackgroundProps) {
  if (variant === 'hero') {
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 760"
        preserveAspectRatio="xMidYMid slice"
        className={`absolute inset-0 w-full h-full pointer-events-none select-none ${className}`}
      >
        <g stroke="rgba(255, 255, 255, 0.045)" strokeWidth="1">
          <polygon points="0,0 320,0 180,260" fill="rgba(20, 22, 25, 0.28)" />
          <polygon points="0,0 180,260 0,420" fill="rgba(28, 31, 36, 0.34)" />
          <polygon points="320,0 640,0 440,210" fill="rgba(20, 22, 25, 0.2)" />
          <polygon points="980,0 1440,0 1200,260" fill="rgba(28, 31, 36, 0.3)" />
          <polygon points="1440,0 1440,420 1200,260" fill="rgba(20, 22, 25, 0.38)" />
          <polygon points="0,420 260,520 0,760" fill="rgba(20, 22, 25, 0.55)" />
          <polygon points="0,760 260,520 520,760" fill="rgba(20, 22, 25, 0.78)" />
          <polygon points="260,520 720,660 520,760" fill="rgba(20, 22, 25, 0.65)" />
          <polygon points="520,760 720,660 1040,760" fill="rgba(20, 22, 25, 0.88)" />
          <polygon points="1040,760 1200,480 1440,760" fill="rgba(20, 22, 25, 0.62)" />
          <polygon points="1440,420 1440,760 1200,480" fill="rgba(20, 22, 25, 0.56)" />
        </g>
      </svg>
    );
  }

  if (variant === 'bands-b') {
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 820"
        preserveAspectRatio="xMidYMid slice"
        className={`absolute inset-0 w-full h-full pointer-events-none select-none ${className}`}
      >
        <g stroke="rgba(255, 255, 255, 0.04)" strokeWidth="1">
          <polygon points="0,0 410,0 200,320" fill="#181b20" />
          <polygon points="0,0 200,320 0,520" fill="#13161a" />
          <polygon points="410,0 820,0 640,260" fill="#1d2127" />
          <polygon points="410,0 640,260 200,320" fill="#15181d" />
          <polygon points="820,0 1220,0 990,310" fill="#171a1f" />
          <polygon points="820,0 990,310 640,260" fill="#1b1f25" />
          <polygon points="1220,0 1440,0 1440,360" fill="#14171b" />
          <polygon points="1220,0 1440,360 990,310" fill="#1a1d23" />
          <polygon points="0,520 200,320 460,590" fill="#1a1e24" />
          <polygon points="200,320 640,260 460,590" fill="#16191e" />
          <polygon points="640,260 990,310 860,640" fill="#1e2228" />
          <polygon points="640,260 860,640 460,590" fill="#171a20" />
          <polygon points="990,310 1440,360 1220,660" fill="#15181c" />
          <polygon points="990,310 1220,660 860,640" fill="#1c2026" />
          <polygon points="0,520 460,590 220,820" fill="#14161a" />
          <polygon points="0,520 220,820 0,820" fill="#191c22" />
          <polygon points="460,590 860,640 620,820" fill="#1d2026" />
          <polygon points="460,590 620,820 220,820" fill="#16191e" />
          <polygon points="860,640 1220,660 1040,820" fill="#1a1e24" />
          <polygon points="860,640 1040,820 620,820" fill="#15181d" />
          <polygon points="1220,660 1440,360 1440,820" fill="#131519" />
          <polygon points="1220,660 1440,820 1040,820" fill="#191c21" />
        </g>
      </svg>
    );
  }

  if (variant === 'cta') {
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 1120 460"
        preserveAspectRatio="xMidYMid slice"
        className={`absolute inset-0 w-full h-full pointer-events-none select-none ${className}`}
      >
        <g stroke="rgba(255, 255, 255, 0.05)" strokeWidth="1">
          <polygon points="0,0 320,0 160,240" fill="#20242b" />
          <polygon points="0,0 160,240 0,460" fill="#191c21" />
          <polygon points="320,0 760,0 560,180" fill="#242930" />
          <polygon points="320,0 560,180 160,240" fill="#1c2026" />
          <polygon points="760,0 1120,0 940,260" fill="#1e2228" />
          <polygon points="760,0 940,260 560,180" fill="#22262d" />
          <polygon points="1120,0 1120,460 940,260" fill="#181b20" />
          <polygon points="0,460 160,240 420,460" fill="#1d2127" />
          <polygon points="160,240 560,180 420,460" fill="#23272f" />
          <polygon points="560,180 940,260 760,460" fill="#1b1f25" />
          <polygon points="560,180 760,460 420,460" fill="#20242b" />
          <polygon points="940,260 1120,460 760,460" fill="#171a1f" />
        </g>
      </svg>
    );
  }

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1440 760"
      preserveAspectRatio="xMidYMid slice"
      className={`absolute inset-0 w-full h-full pointer-events-none select-none ${className}`}
    >
      <g stroke="rgba(255, 255, 255, 0.035)" strokeWidth="1">
        <polygon points="0,0 380,0 240,280" fill="#171a1f" />
        <polygon points="0,0 240,280 0,460" fill="#14161a" />
        <polygon points="380,0 780,0 540,220" fill="#1a1e24" />
        <polygon points="380,0 540,220 240,280" fill="#15181c" />
        <polygon points="780,0 1180,0 1020,260" fill="#181b21" />
        <polygon points="780,0 1020,260 540,220" fill="#14171b" />
        <polygon points="1180,0 1440,0 1440,340" fill="#16191e" />
        <polygon points="1180,0 1440,340 1020,260" fill="#1c2026" />
        <polygon points="0,460 240,280 420,560" fill="#191c22" />
        <polygon points="240,280 540,220 420,560" fill="#141619" />
        <polygon points="540,220 1020,260 760,540" fill="#181c21" />
        <polygon points="540,220 760,540 420,560" fill="#1b1f26" />
        <polygon points="1020,260 1440,340 1160,600" fill="#14171b" />
        <polygon points="1020,260 1160,600 760,540" fill="#191d23" />
        <polygon points="0,460 420,560 180,760" fill="#15181c" />
        <polygon points="0,460 180,760 0,760" fill="#181b20" />
        <polygon points="420,560 760,540 580,760" fill="#141619" />
        <polygon points="420,560 580,760 180,760" fill="#1b1f25" />
        <polygon points="760,540 1160,600 980,760" fill="#171a1f" />
        <polygon points="760,540 980,760 580,760" fill="#1c2026" />
        <polygon points="1160,600 1440,340 1440,760" fill="#181c22" />
        <polygon points="1160,600 1440,760 980,760" fill="#141619" />
      </g>
    </svg>
  );
}
