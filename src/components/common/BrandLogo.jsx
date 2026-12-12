import React from 'react';

export default function BrandLogo({ size = 28, className = '' }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="hd-ui-bg" x1="0" y1="0" x2="64" y2="64" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#141822" />
          <stop offset="100%" stopColor="#090B0E" />
        </linearGradient>
        <linearGradient id="hd-ui-gold" x1="14" y1="14" x2="50" y2="50" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#F6DC7D" />
          <stop offset="50%" stopColor="#D4AF37" />
          <stop offset="100%" stopColor="#A8841E" />
        </linearGradient>
      </defs>
      <rect x="2" y="2" width="60" height="60" rx="15" fill="url(#hd-ui-bg)" />
      <rect x="2.75" y="2.75" width="58.5" height="58.5" rx="14.25" stroke="url(#hd-ui-gold)" strokeOpacity="0.6" strokeWidth="1.5" />
      <circle cx="32" cy="32" r="22" stroke="url(#hd-ui-gold)" strokeOpacity="0.3" strokeWidth="1.25" strokeDasharray="102 18" strokeLinecap="round" />
      <rect x="19" y="18" width="5.5" height="28" rx="2.75" fill="url(#hd-ui-gold)" />
      <rect x="39.5" y="18" width="5.5" height="28" rx="2.75" fill="url(#hd-ui-gold)" />
      <path
        d="M22.5 32.5C25.5 27.5 29.2 27.5 32 32C34.8 36.5 38.5 36.5 41.5 31.5"
        stroke="#F7F5F0"
        strokeWidth="3.8"
        strokeLinecap="round"
      />
      <path
        d="M22.5 32.5C25.5 27.5 29.2 27.5 32 32C34.8 36.5 38.5 36.5 41.5 31.5"
        stroke="url(#hd-ui-gold)"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <circle cx="48.5" cy="15.5" r="2.5" fill="#F6DC7D" />
    </svg>
  );
}
