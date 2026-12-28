import React from 'react';
import type { PropertyKind } from './copy';

/** Flat sticker-style illustrations of a kind of property, used where we have no photo. */

const INK = '#0a1f44';
const S = { stroke: INK, strokeWidth: 3, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const };

const SKY: Record<PropertyKind, string> = {
  villa: '#dff3e9',
  beachVilla: '#d9ecff',
  pondok: '#fff3cf',
  residence: '#e6ecff',
  heritage: '#ffe9e2',
};

const Palm: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M0 0 C 2 -18, 4 -30, 2 -44" fill="none" {...S} />
    <path d="M2 -44 C -10 -50, -20 -46, -24 -38 C -14 -42, -6 -42, 2 -44 Z" fill="#2fd99a" {...S} />
    <path d="M2 -44 C 14 -52, 24 -48, 28 -40 C 18 -44, 10 -44, 2 -44 Z" fill="#2fd99a" {...S} />
    <path d="M2 -44 C 0 -56, 8 -62, 16 -62 C 10 -56, 6 -50, 2 -44 Z" fill="#2fd99a" {...S} />
  </g>
);

const Villa: React.FC = () => (
  <>
    <path d="M0 96 C 40 86, 70 92, 110 84 S 170 80, 200 86 V120 H0 Z" fill="#9fe3b8" {...S} strokeWidth={0} />
    <Palm x={30} y={96} />
    {/* tiered Balinese roof */}
    <path d="M62 58 L100 34 L138 58 Z" fill="#c8843f" {...S} />
    <path d="M52 74 L100 50 L148 74 Z" fill="#e09a52" {...S} />
    <rect x="64" y="74" width="72" height="24" fill="#fff" {...S} />
    <rect x="92" y="80" width="16" height="18" fill="#0058bc" {...S} />
    <rect x="72" y="80" width="12" height="10" fill="#ffc83d" {...S} />
    <rect x="116" y="80" width="12" height="10" fill="#ffc83d" {...S} />
    <rect x="56" y="98" width="96" height="10" rx="3" fill="#7fd0ff" {...S} />
    <Palm x={170} y={98} s={0.85} />
  </>
);

const BeachVilla: React.FC = () => (
  <>
    <circle cx="160" cy="30" r="12" fill="#ffc83d" {...S} />
    <path d="M0 92 C 30 86, 60 96, 100 90 S 170 86, 200 92 V120 H0 Z" fill="#7fd0ff" {...S} />
    <path d="M0 104 C 40 98, 80 108, 120 102 S 180 100, 200 104 V120 H0 Z" fill="#f5deb0" {...S} />
    {/* flat modern villa */}
    <rect x="44" y="50" width="86" height="12" fill="#fff" {...S} />
    <rect x="52" y="62" width="70" height="30" fill="#fff" {...S} />
    <rect x="58" y="68" width="26" height="18" fill="#0058bc" {...S} />
    <rect x="92" y="68" width="22" height="24" fill="#c8843f" {...S} />
    {/* surfboard */}
    <path d="M150 104 C 146 86, 150 66, 158 58 C 164 70, 162 90, 156 104 Z" fill="#ff6b5e" {...S} />
    <Palm x={26} y={98} s={0.9} />
  </>
);

const Pondok: React.FC = () => (
  <>
    {/* rice terraces */}
    <path d="M0 74 C 50 66, 120 70, 200 62 V120 H0 Z" fill="#c7ee9a" {...S} />
    <path d="M0 90 C 60 82, 130 88, 200 80 V120 H0 Z" fill="#9fe3b8" {...S} />
    <path d="M0 106 C 70 98, 140 104, 200 96 V120 H0 Z" fill="#2fd99a" {...S} />
    {/* small thatched huts */}
    {[40, 96, 152].map((x, i) => (
      <g key={x} transform={`translate(${x} ${i === 1 ? 54 : 66})`}>
        <path d="M-20 0 L0 -20 L20 0 Z" fill="#e0b25a" {...S} />
        <rect x="-13" y="0" width="26" height="16" fill="#fff" {...S} />
        <rect x="-4" y="5" width="8" height="11" fill="#0058bc" {...S} />
      </g>
    ))}
  </>
);

const Residence: React.FC = () => (
  <>
    <path d="M0 102 H200 V120 H0 Z" fill="#c9d3e6" {...S} />
    <rect x="18" y="44" width="30" height="58" fill="#b8c6ff" {...S} />
    <rect x="150" y="34" width="34" height="68" fill="#b8c6ff" {...S} />
    {/* townhouse row */}
    {[60, 90, 120].map((x, i) => (
      <g key={x}>
        <path d={`M${x} 52 L${x + 15} 38 L${x + 30} 52 Z`} fill={['#ff6b5e', '#ffc83d', '#2fd99a'][i]} {...S} />
        <rect x={x} y="52" width="30" height="50" fill="#fff" {...S} />
        <rect x={x + 7} y="60" width="16" height="12" fill="#0058bc" {...S} />
        <rect x={x + 10} y="82" width="10" height="20" fill="#c8843f" {...S} />
      </g>
    ))}
  </>
);

const Heritage: React.FC = () => (
  <>
    <path d="M0 100 H200 V120 H0 Z" fill="#e8cfa6" {...S} />
    {/* Javanese joglo: steep centre roof over a wide low roof */}
    <path d="M78 46 L100 22 L122 46 Z" fill="#8a5a2b" {...S} />
    <path d="M36 70 L78 46 H122 L164 70 Z" fill="#b5773a" {...S} />
    <rect x="48" y="70" width="104" height="30" fill="#fff7e8" {...S} />
    {[60, 84, 116, 140].map((x) => (
      <path key={x} d={`M${x} 70 V100`} {...S} />
    ))}
    <rect x="92" y="78" width="16" height="22" fill="#0058bc" {...S} />
    <circle cx="22" cy="86" r="12" fill="#2fd99a" {...S} />
    <path d="M22 98 V100" {...S} />
    <circle cx="178" cy="86" r="12" fill="#2fd99a" {...S} />
  </>
);

const ART: Record<PropertyKind, React.FC> = {
  villa: Villa,
  beachVilla: BeachVilla,
  pondok: Pondok,
  residence: Residence,
  heritage: Heritage,
};

export const PropertyArt: React.FC<{ kind: PropertyKind; className?: string }> = ({ kind, className }) => {
  const Art = ART[kind];
  return (
    <svg viewBox="0 0 200 120" className={className} aria-hidden="true" preserveAspectRatio="xMidYMax slice">
      <rect width="200" height="120" fill={SKY[kind]} />
      <Art />
    </svg>
  );
};
