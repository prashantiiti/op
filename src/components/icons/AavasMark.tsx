import React from 'react';

interface AavasMarkProps {
  width?: number;
  height?: number;
  className?: string;
}

export function AavasMark({ width = 200, height = 240, className }: AavasMarkProps) {
  return (
    <svg
      viewBox="0 0 200 240"
      xmlns="http://www.w3.org/2000/svg"
      width={width}
      height={height}
      className={className}
      aria-label="AAVAS logo mark"
    >
      <defs>
        <linearGradient id="markGradMain" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#4CC98A" />
          <stop offset="100%" stopColor="#1F7A6C" />
        </linearGradient>
      </defs>
      <path
        fill="url(#markGradMain)"
        d="M100,18 C56,18 24,54 24,102 C24,140 52,164 78,190 L92,214 C95,220 105,220 108,214 L122,190 C148,164 176,140 176,102 C176,54 144,18 100,18 Z"
      />
      <path
        fill="#0A0E0D"
        d="M100,58 L146,96 L146,102 L136,102 L136,150 L64,150 L64,102 L54,102 L54,96 Z M124,74 L124,88 L136,88 L136,74 Z"
      />
      <rect fill="url(#markGradMain)" x="88" y="112" width="10" height="10" rx="1.5" />
      <rect fill="url(#markGradMain)" x="102" y="112" width="10" height="10" rx="1.5" />
      <rect fill="url(#markGradMain)" x="88" y="126" width="10" height="10" rx="1.5" />
      <rect fill="url(#markGradMain)" x="102" y="126" width="10" height="10" rx="1.5" />
    </svg>
  );
}
