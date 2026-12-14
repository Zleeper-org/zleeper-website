import React from 'react';

/** A two-part sticker headline: a plain lead-in plus a highlighted sticker word. */
export const StickerHeading: React.FC<{
  lead: string;
  pop: string;
  dark?: boolean;
  popClass?: string;
  className?: string;
}> = ({ lead, pop, dark, popClass, className = '' }) => (
  <h2
    className={`font-display font-extrabold tracking-tight leading-[1.05] text-[34px] sm:text-[48px] lg:text-[56px] ${
      dark ? 'text-white' : 'text-ink'
    } ${className}`}
  >
    {lead}{' '}
    <span
      className={`inline-block stk rounded-2xl px-3 sm:px-4 pb-1 -rotate-[1.5deg] ${
        popClass || 'bg-zmoon text-ink'
      }`}
    >
      {pop}
    </span>
  </h2>
);

export const Tag: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className = '' }) => (
  <span
    className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-ink text-white text-[11px] font-bold tracking-wide ${className}`}
  >
    {children}
  </span>
);

export type KoalaMood = 'happy' | 'sleepy' | 'wow';

/** Zleeper's koala, drawn flat so it can sit on stickers and change mood. */
export const Koala: React.FC<{ mood?: KoalaMood; className?: string }> = ({ mood = 'happy', className = 'w-12 h-12' }) => (
  <svg viewBox="0 0 120 110" className={className} aria-hidden="true">
    <KoalaFace mood={mood} />
  </svg>
);

/** The koala's head as SVG shapes in a 120×110 box, to draw inside other SVGs. */
export const KoalaFace: React.FC<{ mood?: KoalaMood }> = ({ mood = 'happy' }) => (
  <>
    <g stroke="#0a1f44" strokeWidth="5" strokeLinejoin="round">
      <circle cx="24" cy="34" r="21" fill="#9aa3b5" />
      <circle cx="96" cy="34" r="21" fill="#9aa3b5" />
      <circle cx="24" cy="36" r="10" fill="#e9edf5" strokeWidth="0" />
      <circle cx="96" cy="36" r="10" fill="#e9edf5" strokeWidth="0" />
      <ellipse cx="60" cy="62" rx="40" ry="38" fill="#b8c0cf" />
    </g>
    <ellipse cx="60" cy="84" rx="20" ry="13" fill="#e9edf5" />
    {mood === 'sleepy' ? (
      <g stroke="#0a1f44" strokeWidth="4.5" strokeLinecap="round" fill="none">
        <path d="M33 56 q7 6 14 0" />
        <path d="M73 56 q7 6 14 0" />
      </g>
    ) : (
      <g fill="#0a1f44">
        <circle cx="40" cy="55" r={mood === 'wow' ? 7 : 6} />
        <circle cx="80" cy="55" r={mood === 'wow' ? 7 : 6} />
        <circle cx="42" cy="52.5" r="2" fill="#fff" />
        <circle cx="82" cy="52.5" r="2" fill="#fff" />
      </g>
    )}
    <ellipse cx="32" cy="70" rx="6" ry="3.5" fill="#ff9aa8" opacity=".8" />
    <ellipse cx="88" cy="70" rx="6" ry="3.5" fill="#ff9aa8" opacity=".8" />
    <path d="M60 58 c11 0 14 7 13 13 c-1 7 -7 10 -13 10 c-6 0 -12 -3 -13 -10 c-1 -6 2 -13 13 -13z" fill="#2a3550" stroke="#0a1f44" strokeWidth="3" />
    <ellipse cx="55" cy="64" rx="3.5" ry="2" fill="#fff" opacity=".5" />
    {mood === 'wow' ? (
      <ellipse cx="60" cy="90" rx="4" ry="5" fill="#0a1f44" />
    ) : (
      <path d="M53 89 q7 5 14 0" stroke="#0a1f44" strokeWidth="3.5" fill="none" strokeLinecap="round" />
    )}
  </>
);

export interface Channel {
  id: string;
  name: string;
  short: string;
  bg: string;
  fg: string;
  /** Real brand mark in /public/logos, shown on logoBg. */
  logo?: string;
  logoBg?: string;
  /** Wordmarks are wide, so let them use more of the square. */
  wide?: boolean;
  /** The logo is a full app icon with its own background, so it fills the tile. */
  full?: boolean;
}

/** Channels shown with their real brand marks. bg/fg still tint the calendar bars. */
export const CHANNELS: Channel[] = [
  { id: 'booking', name: 'Booking.com', short: 'B.', bg: '#003580', fg: '#ffffff', logo: '/logos/booking.svg', logoBg: '#003580' },
  { id: 'agoda', name: 'Agoda', short: 'ag', bg: '#ffffff', fg: '#e5262f', logo: '/logos/agoda.svg', logoBg: '#ffffff', wide: true },
  { id: 'airbnb', name: 'Airbnb', short: 'ab', bg: '#ff5a5f', fg: '#ffffff', logo: '/logos/airbnb.svg', logoBg: '#ffffff' },
  { id: 'expedia', name: 'Expedia', short: 'ex', bg: '#ffd33d', fg: '#0a1f44', logo: '/logos/expedia.svg', logoBg: '#191e3b' },
  { id: 'traveloka', name: 'Traveloka', short: 'tv', bg: '#0194f3', fg: '#ffffff', logo: '/logos/traveloka.png', logoBg: '#ffffff' },
  { id: 'trip', name: 'Trip.com', short: 'tc', bg: '#287dfa', fg: '#ffffff', logo: '/logos/trip.svg', logoBg: '#ffffff' },
  { id: 'tiket', name: 'tiket.com', short: 'tk', bg: '#0a1f44', fg: '#ffd33d', logo: '/logos/tiket.png', logoBg: '#ffffff', wide: true },
  { id: 'google', name: 'Google Hotels', short: 'G', bg: '#ffffff', fg: '#1a73e8', logo: '/logos/google.svg', logoBg: '#ffffff' },
];

/** The channel's logo (or its monogram when it has none), filling its box. */
/** The property's own website, marked with Zleeper's icon. */
export const directChannel = (name: string): Channel => ({
  id: 'direct', name, short: 'Z', bg: '#ffc83d', fg: '#0a1f44', logo: '/favicon.svg', logoBg: '#0058bc', full: true,
});

export const ChannelMark: React.FC<{ ch: Channel; className?: string }> = ({ ch, className = '' }) =>
  ch.logo ? (
    <span className={`inline-flex items-center justify-center shrink-0 overflow-hidden ${className}`} style={{ background: ch.logoBg ?? '#ffffff' }} title={ch.name}>
      <img src={ch.logo} alt={ch.name} className={`${ch.full ? 'w-full h-full' : ch.wide ? 'w-[90%] h-[90%]' : 'w-[74%] h-[74%]'} object-contain`} draggable={false} />
    </span>
  ) : (
    <span className={`inline-flex items-center justify-center shrink-0 font-display font-extrabold ${className}`} style={{ background: ch.bg, color: ch.fg }}>
      {ch.short}
    </span>
  );

export const ChannelBadge: React.FC<{ ch: Channel; className?: string }> = ({ ch, className = 'w-8 h-8 text-[13px]' }) => (
  <ChannelMark ch={ch} className={`stk-sm rounded-lg ${className}`} />
);

/**
 * Section header for translated titles: the last word or two of the title
 * becomes the sticker, so it works for any language string.
 */
export const SectionHead: React.FC<{
  badge?: string;
  title: string;
  subtitle?: string;
  dark?: boolean;
  center?: boolean;
  popClass?: string;
}> = ({ badge, title, subtitle, dark, center, popClass }) => {
  const words = title.trim().split(/\s+/);
  const n = words.length >= 3 ? 2 : words.length === 2 ? 1 : 0;
  const lead = n ? words.slice(0, -n).join(' ') : '';
  const pop = n ? words.slice(-n).join(' ') : title;
  return (
    <div className={center ? 'text-center flex flex-col items-center' : ''}>
      {badge && (
        <span
          className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-[11px] sm:text-[12px] font-extrabold uppercase tracking-[0.12em] stk-sm mb-5 ${
            dark ? 'bg-white text-ink' : 'bg-ink text-white'
          }`}
        >
          <span className="w-2 h-2 rounded-full bg-zmoon" />
          {badge}
        </span>
      )}
      <StickerHeading lead={lead} pop={pop} dark={dark} popClass={popClass} />
      {subtitle && (
        <p className={`mt-4 max-w-[640px] text-[16px] sm:text-[18px] font-medium ${dark ? 'text-white/85' : 'text-ink/70'}`}>{subtitle}</p>
      )}
    </div>
  );
};
