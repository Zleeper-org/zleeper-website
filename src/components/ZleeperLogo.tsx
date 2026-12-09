import React from 'react';

interface ZleeperLogoProps {
  className?: string;
  size?: number;
}

export const ZleeperLogo: React.FC<ZleeperLogoProps> = ({ className = "w-9 h-9", size }) => {
  const style = size ? { width: size, height: size } : undefined;
  
  return (
    <svg
      viewBox="0 0 256 256"
      className={`${className} shrink-0 rounded-xl shadow-md overflow-hidden`}
      style={style}
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="zleeperBgGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#38bdf8" />
          <stop offset="100%" stopColor="#0058bc" />
        </linearGradient>
        <linearGradient id="zleeperMoonGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#fbbf24" />
          <stop offset="100%" stopColor="#f59e0b" />
        </linearGradient>
      </defs>
      
      {/* Blue Gradient Base */}
      <rect width="256" height="256" rx="56" fill="url(#zleeperBgGrad)" />

      {/* Crescent Moon */}
      <path
        d="M 125,56 C 75,64 36,108 36,162 C 36,220 86,252 144,244 C 188,238 222,204 228,166 C 214,178 190,186 166,182 C 120,174 88,136 94,90 C 97,76 108,63 125,56 Z"
        fill="url(#zleeperMoonGrad)"
      />

      {/* Koala Mascot */}
      <g id="koala-mascot">
        {/* Left Ear */}
        <circle cx="92" cy="98" r="32" fill="#0058bc" />
        <ellipse cx="92" cy="98" rx="20" ry="22" fill="#fca5a5" />

        {/* Right Ear */}
        <circle cx="168" cy="104" r="30" fill="#0058bc" />
        <ellipse cx="168" cy="104" rx="18" ry="20" fill="#fca5a5" />

        {/* Head & Cheek Tufts */}
        <path
          d="M 82,142 C 70,142 68,124 74,110 C 80,94 100,82 130,82 C 160,82 180,94 186,110 C 192,126 190,142 178,146 C 168,150 156,158 130,158 C 104,158 92,150 82,142 Z"
          fill="#0066e6"
        />

        {/* Body & Paws hugging moon */}
        <path
          d="M 112,154 C 112,176 122,194 140,194 C 158,194 172,176 172,154 Z"
          fill="#0058bc"
        />
        <ellipse cx="132" cy="180" rx="18" ry="14" fill="#0066e6" />

        {/* Left Eye */}
        <ellipse cx="112" cy="116" rx="9" ry="15" fill="#ffffff" />
        <ellipse cx="112" cy="116" rx="6.5" ry="12.5" fill="#0f172a" />
        <circle cx="114" cy="110" r="3" fill="#ffffff" />
        <circle cx="110" cy="122" r="1.5" fill="#ffffff" />

        {/* Right Eye */}
        <ellipse cx="148" cy="118" rx="9" ry="15" fill="#ffffff" />
        <ellipse cx="148" cy="118" rx="6.5" ry="12.5" fill="#0f172a" />
        <circle cx="150" cy="112" r="3" fill="#ffffff" />
        <circle cx="146" cy="124" r="1.5" fill="#ffffff" />

        {/* Pink Blush Cheeks */}
        <ellipse cx="98" cy="132" rx="10" ry="6" fill="#ff8da1" />
        <ellipse cx="162" cy="134" rx="10" ry="6" fill="#ff8da1" />

        {/* Snout & Big Black Nose */}
        <ellipse cx="130" cy="136" rx="15" ry="18" fill="#0f172a" />
        <ellipse cx="130" cy="130" rx="6" ry="4" fill="#334155" opacity="0.5" />

        {/* Smile */}
        <path
          d="M 124,148 Q 130,154 136,148"
          stroke="#0f172a"
          strokeWidth="2.5"
          strokeLinecap="round"
          fill="none"
        />
      </g>
    </svg>
  );
};
