import React from 'react';

interface ClimbingWallBackgroundProps {
  variant?: 'hero' | 'bands-a' | 'bands-b' | 'cta';
  className?: string;
}

/**
 * Faceted geometric SVG overlay evoking a modern indoor climbing wall
 * constructed from intersecting white and cool-toned triangular panels.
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
        <g stroke="rgba(148, 163, 184, 0.28)" strokeWidth="1.2">
          <polygon points="0,0 320,0 180,260" fill="rgba(241, 245, 249, 0.42)" />
          <polygon points="0,0 180,260 0,420" fill="rgba(226, 232, 240, 0.36)" />
          <polygon points="320,0 640,0 440,210" fill="rgba(255, 255, 255, 0.56)" />
          <polygon points="320,0 440,210 180,260" fill="rgba(219, 234, 254, 0.32)" />
          <polygon points="640,0 980,0 820,180" fill="rgba(248, 250, 252, 0.62)" />
          <polygon points="980,0 1440,0 1200,260" fill="rgba(224, 235, 247, 0.42)" />
          <polygon points="1440,0 1440,420 1200,260" fill="rgba(213, 226, 240, 0.44)" />
          <polygon points="0,420 260,520 0,760" fill="rgba(203, 213, 225, 0.38)" />
          <polygon points="0,760 260,520 520,760" fill="rgba(241, 245, 249, 0.72)" />
          <polygon points="260,520 720,660 520,760" fill="rgba(226, 232, 240, 0.58)" />
          <polygon points="520,760 720,660 1040,760" fill="rgba(248, 250, 252, 0.85)" />
          <polygon points="1040,760 1200,480 1440,760" fill="rgba(219, 234, 254, 0.46)" />
          <polygon points="1200,260 1440,420 1200,480" fill="rgba(232, 240, 248, 0.48)" />
          <polygon points="1440,420 1440,760 1200,480" fill="rgba(203, 213, 225, 0.42)" />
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
        <g stroke="rgba(148, 163, 184, 0.24)" strokeWidth="1">
          <polygon points="0,0 410,0 200,320" fill="#eef4fa" />
          <polygon points="0,0 200,320 0,520" fill="#e2ebf5" />
          <polygon points="410,0 820,0 640,260" fill="#ffffff" />
          <polygon points="410,0 640,260 200,320" fill="#f3f7fb" />
          <polygon points="820,0 1220,0 990,310" fill="#e8f0f8" />
          <polygon points="820,0 990,310 640,260" fill="#f8fafc" />
          <polygon points="1220,0 1440,0 1440,360" fill="#dae6f2" />
          <polygon points="1220,0 1440,360 990,310" fill="#edf3f9" />
          <polygon points="0,520 200,320 460,590" fill="#f4f8fc" />
          <polygon points="200,320 640,260 460,590" fill="#e7eff7" />
          <polygon points="640,260 990,310 860,640" fill="#ffffff" />
          <polygon points="640,260 860,640 460,590" fill="#eff5fb" />
          <polygon points="990,310 1440,360 1220,660" fill="#e0eaf4" />
          <polygon points="990,310 1220,660 860,640" fill="#f1f6fb" />
          <polygon points="0,520 460,590 220,820" fill="#dce7f3" />
          <polygon points="0,520 220,820 0,820" fill="#eaf1f8" />
          <polygon points="460,590 860,640 620,820" fill="#f8fafc" />
          <polygon points="460,590 620,820 220,820" fill="#eaf2fa" />
          <polygon points="860,640 1220,660 1040,820" fill="#e3ecf6" />
          <polygon points="860,640 1040,820 620,820" fill="#f4f8fc" />
          <polygon points="1220,660 1440,360 1440,820" fill="#d5e2f0" />
          <polygon points="1220,660 1440,820 1040,820" fill="#eef4fa" />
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
        <g stroke="rgba(148, 163, 184, 0.25)" strokeWidth="1">
          <polygon points="0,0 320,0 160,240" fill="#e6eff8" />
          <polygon points="0,0 160,240 0,460" fill="#d9e6f3" />
          <polygon points="320,0 760,0 560,180" fill="#f8fafc" />
          <polygon points="320,0 560,180 160,240" fill="#eef4fa" />
          <polygon points="760,0 1120,0 940,260" fill="#e4edf6" />
          <polygon points="760,0 940,260 560,180" fill="#ffffff" />
          <polygon points="1120,0 1120,460 940,260" fill="#d4e2f0" />
          <polygon points="0,460 160,240 420,460" fill="#eef4fa" />
          <polygon points="160,240 560,180 420,460" fill="#ffffff" />
          <polygon points="560,180 940,260 760,460" fill="#f1f6fb" />
          <polygon points="560,180 760,460 420,460" fill="#e8f0f9" />
          <polygon points="940,260 1120,460 760,460" fill="#dde8f4" />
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
      <g stroke="rgba(148, 163, 184, 0.22)" strokeWidth="1">
        <polygon points="0,0 380,0 240,280" fill="#f1f6fb" />
        <polygon points="0,0 240,280 0,460" fill="#e4edf6" />
        <polygon points="380,0 780,0 540,220" fill="#ffffff" />
        <polygon points="380,0 540,220 240,280" fill="#e9f1f9" />
        <polygon points="780,0 1180,0 1020,260" fill="#edf3fa" />
        <polygon points="780,0 1020,260 540,220" fill="#f8fafc" />
        <polygon points="1180,0 1440,0 1440,340" fill="#dce7f3" />
        <polygon points="1180,0 1440,340 1020,260" fill="#e8f0f8" />
        <polygon points="0,460 240,280 420,560" fill="#dce8f4" />
        <polygon points="240,280 540,220 420,560" fill="#f6f9fc" />
        <polygon points="540,220 1020,260 760,540" fill="#edf4fb" />
        <polygon points="540,220 760,540 420,560" fill="#ffffff" />
        <polygon points="1020,260 1440,340 1160,600" fill="#d9e5f2" />
        <polygon points="1020,260 1160,600 760,540" fill="#f3f7fc" />
        <polygon points="0,460 420,560 180,760" fill="#ecf2f9" />
        <polygon points="0,460 180,760 0,760" fill="#dde8f4" />
        <polygon points="420,560 760,540 580,760" fill="#e4edf7" />
        <polygon points="420,560 580,760 180,760" fill="#f8fafc" />
        <polygon points="760,540 1160,600 980,760" fill="#ffffff" />
        <polygon points="760,540 980,760 580,760" fill="#eaf2fa" />
        <polygon points="1160,600 1440,340 1440,760" fill="#e5eef7" />
        <polygon points="1160,600 1440,760 980,760" fill="#d6e3f1" />
      </g>
    </svg>
  );
}
