import React, { useLayoutEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useMotionValueEvent, useReducedMotion, useSpring, useVelocity } from 'motion/react';
import { KoalaFace } from './ui';

const INK = '#0a1f44';
const FUR = '#b8c0cf';
const BLUE = '#1f7aff';
const DEEP = '#0058bc';
const SKY = '#7fb0ff';

// Two shapes of the same cape (same commands), so it can flutter between them.
const CAPE_A = 'M150 86 C112 66 72 64 30 76 L46 92 L22 104 C68 112 108 112 134 104 Z';
const CAPE_B = 'M150 86 C112 74 70 56 26 62 L44 84 L18 92 C66 116 108 114 134 104 Z';

/** Zleepi drawn flying to the right, like a superhero, in Zleeper blues. */
const ZleepiArt: React.FC<{ still: boolean }> = ({ still }) => (
  <svg viewBox="0 0 240 160" className="w-full h-auto overflow-visible" aria-hidden="true">
    {/* speed lines */}
    {[52, 92, 126].map((y, i) => (
      <motion.line
        key={y}
        x1="0"
        x2={i === 1 ? 26 : 18}
        y1={y}
        y2={y}
        stroke={SKY}
        strokeWidth="5"
        strokeLinecap="round"
        animate={still ? undefined : { x: [8, -6, 8], opacity: [0.9, 0.3, 0.9] }}
        transition={{ duration: 0.9, repeat: Infinity, delay: i * 0.2 }}
      />
    ))}

    {/* trailing legs */}
    <g strokeLinecap="round">
      <line x1="88" y1="118" x2="56" y2="126" stroke={INK} strokeWidth="22" />
      <line x1="88" y1="118" x2="56" y2="126" stroke={FUR} strokeWidth="13" />
      <line x1="94" y1="128" x2="64" y2="142" stroke={INK} strokeWidth="22" />
      <line x1="94" y1="128" x2="64" y2="142" stroke={FUR} strokeWidth="13" />
    </g>

    {/* body */}
    <ellipse cx="124" cy="112" rx="46" ry="25" transform="rotate(-10 124 112)" fill={FUR} stroke={INK} strokeWidth="5" />
    <ellipse cx="130" cy="120" rx="26" ry="12" transform="rotate(-10 130 120)" fill="#e9edf5" />

    {/* cape */}
    <defs>
      <linearGradient id="zleepi-cape" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stopColor={DEEP} />
        <stop offset="1" stopColor={BLUE} />
      </linearGradient>
    </defs>
    <motion.path
      initial={{ d: CAPE_A }}
      animate={{ d: still ? CAPE_A : [CAPE_A, CAPE_B, CAPE_A] }}
      transition={{ duration: 0.8, repeat: Infinity, ease: 'easeInOut' }}
      fill="url(#zleepi-cape)"
      stroke={INK}
      strokeWidth="5"
      strokeLinejoin="round"
    />
    <path d="M150 86 C112 70 76 68 40 78" fill="none" stroke={SKY} strokeWidth="3" strokeLinecap="round" opacity="0.9" />
    {/* a little "Z" on the cape */}
    <path d="M90 83 h13 l-13 12 h13" fill="none" stroke="#fff" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />

    {/* paw reaching forward */}
    <g strokeLinecap="round">
      <line x1="160" y1="112" x2="218" y2="92" stroke={INK} strokeWidth="22" />
      <line x1="160" y1="112" x2="218" y2="92" stroke={FUR} strokeWidth="13" />
      <circle cx="220" cy="91" r="10" fill={FUR} stroke={INK} strokeWidth="5" />
    </g>

    {/* head */}
    <svg x="112" y="-4" width="112" height="103" viewBox="0 0 120 110" overflow="visible">
      <KoalaFace mood="happy" />
    </svg>

    {/* sparkles */}
    {(
      [
        [226, 30, 1, SKY],
        [100, 34, 0.7, BLUE],
        [206, 140, 0.8, SKY],
      ] as const
    ).map(([x, y, s, fill], i) => (
      <g key={i} transform={`translate(${x} ${y}) scale(${s})`}>
        <motion.path
          d="M0 -11 L3.5 -3.5 L11 0 L3.5 3.5 L0 11 L-3.5 3.5 L-11 0 L-3.5 -3.5 Z"
          fill={fill}
          stroke={INK}
          strokeWidth="2.5"
          strokeLinejoin="round"
          style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
          animate={still ? undefined : { scale: [1, 0.45, 1], rotate: [0, 45, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, delay: i * 0.5 }}
        />
      </g>
    ))}
  </svg>
);

type Pt = { x: number; y: number };

/**
 * Zleepi flying a loop around the element it's placed in (put it inside a `relative` element).
 * It rests beside the heading to say hi, then circles the content. Tap it for a loop-the-loop.
 */
export const ZleepiFlight: React.FC<{ hi: string }> = ({ hi }) => {
  const still = !!useReducedMotion();
  const boxRef = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState({ w: 0, h: 0 });
  const [spins, setSpins] = useState(0);

  // Position, and which way Zleepi faces / tilts while flying.
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const vx = useVelocity(x);
  const vy = useVelocity(y);
  const [facing, setFacing] = useState(1);
  const facingRef = useRef(1);
  const tilt = useSpring(0, { stiffness: 120, damping: 18 });
  useMotionValueEvent(vx, 'change', (v) => {
    const f = v < -25 ? -1 : v > 25 ? 1 : facingRef.current;
    if (f !== facingRef.current) {
      facingRef.current = f;
      setFacing(f);
    }
  });
  // Nose down when descending, up when climbing, whichever way it faces.
  useMotionValueEvent(vy, 'change', (v) => tilt.set(Math.max(-16, Math.min(16, v / 12)) * facingRef.current));

  useLayoutEffect(() => {
    const el = boxRef.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setSize({ w: el.clientWidth, h: el.clientHeight }));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const { w, h } = size;
  const wide = w >= 900;
  const mw = wide ? 170 : 118; // mascot width
  const mh = (mw * 160) / 240;

  // Rests beside "Meet Zleepi," at the right of the text column.
  const rest: Pt = wide ? { x: w / 2 - mw - 40, y: -mh * 0.45 } : { x: w - mw + 4, y: -mh * 0.35 };
  const route: Pt[] = wide
    ? [
        { x: w * 0.72 - mw / 2, y: -mh * 0.8 }, // over the chat card
        { x: w - mw * 0.45, y: h * 0.32 }, // down its right side
        { x: w * 0.78 - mw / 2, y: h - mh * 0.2 }, // under the chat card
        { x: w * 0.3 - mw / 2, y: h - mh * 0.1 }, // under the three cards
        { x: -mw * 0.3, y: h * 0.55 }, // up the left side
        { x: w * 0.16, y: -mh * 0.85 }, // over the "AI assistant" tag
      ]
    : [
        { x: w * 0.45 - mw / 2, y: -mh * 0.75 }, // across the top
        { x: -mw * 0.1, y: -mh * 0.8 },
        { x: w * 0.3, y: -mh * 0.8 },
      ];

  // rest → hold → each point → back to rest
  const pts = [rest, rest, ...route, rest];
  const restShare = 0.25;
  const times = pts.map((_, i) => (i === 0 ? 0 : i === 1 ? restShare : restShare + ((1 - restShare) * (i - 1)) / (pts.length - 2)));
  const bubble = pts.map((_, i) => (i <= 1 || i === pts.length - 1 ? 1 : 0));

  const flying = !still && w > 0;
  const loop = { duration: wide ? 22 : 16, times, repeat: Infinity, ease: 'easeInOut' as const };

  return (
    <div ref={boxRef} className="pointer-events-none absolute inset-0 z-20" aria-hidden="true">
      {w > 0 && (
        <motion.div
          className="absolute left-0 top-0"
          style={{ width: mw, x, y }}
          initial={{ x: rest.x, y: rest.y }}
          animate={flying ? { x: pts.map((p) => p.x), y: pts.map((p) => p.y) } : { x: rest.x, y: rest.y }}
          transition={flying ? loop : { duration: 0 }}
        >
          <motion.span
            className="absolute -top-4 left-1 z-10 whitespace-nowrap bg-zblue text-white border-[2.5px] border-ink rounded-xl rounded-bl-sm px-2.5 py-1 text-[12px] sm:text-[13px] font-extrabold"
            style={{ boxShadow: '3px 3px 0 #0a1f44' }}
            initial={{ opacity: 0, scale: 0.6 }}
            animate={flying ? { opacity: bubble, scale: bubble.map((b) => (b ? 1 : 0.6)) } : { opacity: 1, scale: 1 }}
            transition={flying ? loop : { delay: 0.5 }}
          >
            {hi}
          </motion.span>
          <motion.div style={{ rotate: tilt }} animate={{ scaleX: facing }} transition={{ duration: 0.25 }}>
            <motion.button
              type="button"
              tabIndex={-1}
              onClick={() => setSpins((n) => n + 1)}
              className="pointer-events-auto block w-full cursor-pointer focus:outline-none"
              animate={still ? undefined : { y: [0, -8, 0] }}
              transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
            >
              <motion.div animate={{ rotate: spins * 360 }} transition={{ duration: 0.9, ease: [0.5, 0, 0.3, 1] }}>
                <ZleepiArt still={still} />
              </motion.div>
            </motion.button>
          </motion.div>
        </motion.div>
      )}
    </div>
  );
};
