import React, { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { CHANNELS, Channel, ChannelBadge, ChannelMark, Koala } from './ui';
import { fill, useHomeCopy } from './copy';

interface Res {
  id: number;
  room: number;
  start: number;
  len: number;
  ch: Channel;
  fresh?: boolean;
}

// Chip positions around the hub, in % of the stage.
const POS: Array<[number, number]> = [
  [50, 7], [86, 17], [93, 50], [86, 83], [50, 93], [14, 83], [7, 50], [14, 17],
];
const ROOMS = 4;
const DAYS = 7;

const SEED: Res[] = [
  { id: 1, room: 0, start: 0, len: 2, ch: CHANNELS[0] },
  { id: 2, room: 1, start: 3, len: 3, ch: CHANNELS[2] },
  { id: 3, room: 2, start: 1, len: 2, ch: CHANNELS[4] },
  { id: 4, room: 3, start: 4, len: 3, ch: CHANNELS[1] },
];

function findSlot(list: Res[]): { room: number; start: number; len: number } | null {
  const taken = (room: number, d: number) => list.some((r) => r.room === room && d >= r.start && d < r.start + r.len);
  for (let tries = 0; tries < 40; tries++) {
    const room = Math.floor(Math.random() * ROOMS);
    const len = 1 + Math.floor(Math.random() * 3);
    const start = Math.floor(Math.random() * (DAYS - len + 1));
    let free = true;
    for (let d = start; d < start + len; d++) if (taken(room, d)) free = false;
    if (free) return { room, start, len };
  }
  return null;
}

type Phase = 'idle' | 'in' | 'out';

const SyncHub: React.FC = () => {
  const c = useHomeCopy().hero;
  const [res, setRes] = useState<Res[]>(SEED);
  const [phase, setPhase] = useState<Phase>('idle');
  const [active, setActive] = useState<number | null>(null);
  const [toast, setToast] = useState<{ ch: Channel; room: number; len: number } | null>(null);
  const nextId = useRef(10);
  const timers = useRef<number[]>([]);
  const lastManual = useRef(0);

  const later = (ms: number, fn: () => void) => {
    timers.current.push(window.setTimeout(fn, ms));
  };
  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  const run = useCallback(
    (chIdx?: number) => {
      if (phase !== 'idle') return;
      const idx = chIdx ?? Math.floor(Math.random() * CHANNELS.length);
      const ch = CHANNELS[idx];
      let base = res.map((r) => ({ ...r, fresh: false }));
      let slot = findSlot(base);
      if (!slot) {
        base = SEED.slice(0, 2);
        slot = findSlot(base)!;
      }
      setActive(idx);
      setPhase('in');
      later(850, () => {
        setRes([...base, { id: nextId.current++, ...slot!, ch, fresh: true }]);
        setToast({ ch, room: slot!.room, len: slot!.len });
        setPhase('out');
      });
      later(2300, () => {
        setPhase('idle');
        setActive(null);
      });
      later(3300, () => setToast(null));
    },
    [phase, res],
  );

  // Autoplay, pausing for a while after the visitor taps a channel.
  useEffect(() => {
    if (phase !== 'idle') return;
    const wait = Date.now() - lastManual.current < 6000 ? 5000 : 1600;
    const t = window.setTimeout(() => run(), wait);
    return () => clearTimeout(t);
  }, [phase, run]);

  const manual = (i: number) => {
    lastManual.current = Date.now();
    run(i);
  };

  return (
    <div className="relative w-full max-w-[600px] mx-auto aspect-square select-none">
      {/* Cables */}
      <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        {POS.map(([x, y], i) => (
          <g key={i}>
            <line x1={x} y1={y} x2={50} y2={50} stroke="#0a1f44" strokeWidth={11} strokeLinecap="round" vectorEffect="non-scaling-stroke" />
            <line x1={x} y1={y} x2={50} y2={50} stroke="#ffffff" strokeWidth={6} strokeLinecap="round" vectorEffect="non-scaling-stroke" />
            <line
              x1={x}
              y1={y}
              x2={50}
              y2={50}
              stroke={active === i ? '#ffc83d' : '#7fb0ff'}
              strokeWidth={2}
              className="road-flow"
              style={{ animationDirection: phase === 'out' && active !== i ? 'reverse' : 'normal' }}
              vectorEffect="non-scaling-stroke"
            />
          </g>
        ))}
      </svg>

      {/* Packets travelling in and out */}
      <AnimatePresence>
        {phase === 'in' && active !== null && (
          <motion.span
            key="in"
            className="absolute z-20 w-5 h-5 -ml-2.5 -mt-2.5 rounded-full bg-zmoon stk-sm"
            initial={{ left: `${POS[active][0]}%`, top: `${POS[active][1]}%`, scale: 0.4 }}
            animate={{ left: '50%', top: '50%', scale: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            transition={{ duration: 0.8, ease: 'easeIn' }}
          />
        )}
        {phase === 'out' &&
          POS.map(([x, y], i) =>
            i === active ? null : (
              <motion.span
                key={`out-${i}`}
                className="absolute z-20 w-3.5 h-3.5 -ml-[7px] -mt-[7px] rounded-full bg-zmint stk-sm"
                initial={{ left: '50%', top: '50%', scale: 0.5 }}
                animate={{ left: `${x}%`, top: `${y}%`, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.75, ease: 'easeOut', delay: 0.15 }}
              />
            ),
          )}
      </AnimatePresence>

      {/* Channel chips */}
      {CHANNELS.map((ch, i) => {
        const [x, y] = POS[i];
        const isActive = active === i;
        const synced = phase === 'out' && !isActive;
        return (
          <button
            key={ch.id}
            type="button"
            onClick={() => manual(i)}
            aria-label={`${ch.name}: send a test reservation`}
            className={`absolute z-30 -translate-x-1/2 -translate-y-1/2 flex items-center gap-1.5 bg-white rounded-xl p-1 sm:pr-2.5 stk-btn ${
              isActive ? 'animate-wiggle bg-zmoon' : ''
            }`}
            style={{ left: `${x}%`, top: `${y}%`, background: isActive ? '#ffc83d' : undefined }}
          >
            <ChannelBadge ch={ch} className="w-7 h-7 sm:w-8 sm:h-8 text-[11px] sm:text-[13px]" />
            <span className="hidden sm:inline text-[12px] font-bold text-ink whitespace-nowrap">{ch.name}</span>
            <AnimatePresence>
              {synced && (
                <motion.span
                  initial={{ y: 6, opacity: 0, scale: 0.6 }}
                  animate={{ y: 0, opacity: 1, scale: 1 }}
                  exit={{ y: -6, opacity: 0 }}
                  transition={{ delay: 0.85, type: 'spring', stiffness: 400, damping: 18 }}
                  className="absolute -top-3.5 left-1/2 -translate-x-1/2 whitespace-nowrap bg-zmint text-ink text-[9px] sm:text-[10px] font-extrabold px-1.5 py-0.5 rounded-md stk-sm"
                >
                  {c.oneLess}
                </motion.span>
              )}
            </AnimatePresence>
          </button>
        );
      })}

      {/* Hub: the Zleeper calendar */}
      <div className="absolute z-10 left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[64%] sm:w-[58%] bg-white rounded-2xl stk-lg overflow-hidden">
        <div className="relative overflow-hidden flex items-center gap-1.5 sm:gap-2 px-2 sm:px-3 py-1.5 sm:py-2 border-b-[2.5px] border-ink bg-[#eaf2ff]">
          <Koala mood={phase === 'in' ? 'wow' : 'happy'} className="w-6 h-6 sm:w-8 sm:h-8" />
          <span className="font-display font-extrabold text-ink text-[11px] sm:text-[15px] leading-none">{c.hubTitle}</span>
          <span className="ml-auto flex items-center gap-1 text-[9px] sm:text-[10px] font-extrabold text-ink bg-white rounded-md px-1.5 py-0.5 stk-sm">
            <span className="w-1.5 h-1.5 rounded-full bg-zmint animate-pulse" />
            {c.live}
          </span>
          {/* New reservation toast */}
          <AnimatePresence>
            {toast && (
              <motion.div
                key="toast"
                initial={{ y: '-100%' }}
                animate={{ y: 0 }}
                exit={{ y: '-100%' }}
                className="absolute inset-0 z-10 flex items-center gap-2 bg-zmoon px-2 sm:px-3"
              >
                <ChannelBadge ch={toast.ch} className="w-5 h-5 sm:w-6 sm:h-6 text-[9px] sm:text-[10px]" />
                <span className="text-[9px] sm:text-[11px] font-extrabold text-ink leading-tight">
                  {c.newRes} · {c.rooms[toast.room]} · {toast.len === 1 ? c.night : fill(c.nights, { n: toast.len })}
                </span>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="relative p-1.5 sm:p-2.5">
          <div
            className="grid gap-[3px] sm:gap-1"
            style={{ gridTemplateColumns: `minmax(0,1.5fr) repeat(${DAYS}, minmax(0,1fr))`, gridTemplateRows: `auto repeat(${ROOMS}, 1fr)` }}
          >
            <span />
            {Array.from({ length: DAYS }).map((_, d) => (
              <span key={d} className="text-center text-[8px] sm:text-[10px] font-bold text-ink/50">
                {12 + d}
              </span>
            ))}
            {Array.from({ length: ROOMS }).map((_, r) => (
              <React.Fragment key={r}>
                <span
                  className="text-[8px] sm:text-[10px] font-bold text-ink truncate self-center"
                  style={{ gridRow: r + 2, gridColumn: 1 }}
                >
                  {c.rooms[r]}
                </span>
                {Array.from({ length: DAYS }).map((_, d) => (
                  <span
                    key={d}
                    className="h-5 sm:h-7 rounded-[4px] bg-[#f1f5fb] border border-ink/10"
                    style={{ gridRow: r + 2, gridColumn: d + 2 }}
                  />
                ))}
              </React.Fragment>
            ))}
            {res.map((r) => (
              <motion.span
                key={r.id}
                layout
                initial={r.fresh ? { scale: 0, opacity: 0 } : false}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ type: 'spring', stiffness: 420, damping: 20 }}
                className={`h-5 sm:h-7 rounded-[5px] flex items-center px-1 text-[8px] sm:text-[10px] font-extrabold overflow-hidden whitespace-nowrap border-[1.5px] border-ink ${
                  r.fresh ? 'ring-2 ring-zmoon ring-offset-1' : ''
                }`}
                style={{ gridRow: r.room + 2, gridColumn: `${r.start + 2} / span ${r.len}`, background: r.ch.bg, color: r.ch.fg }}
              >
                <ChannelMark ch={r.ch} className="w-3.5 h-3.5 sm:w-5 sm:h-5 rounded-[3px] text-[7px] border border-ink/20" />
                <span className="hidden sm:inline ml-1 opacity-80 font-bold truncate">{r.ch.name}</span>
              </motion.span>
            ))}
          </div>

        </div>

        <div className="px-2 sm:px-3 py-1.5 border-t-[2.5px] border-ink bg-ink text-white text-[8.5px] sm:text-[11px] font-bold flex items-center gap-1.5 min-h-[26px] sm:min-h-[32px]">
          {phase === 'out' ? (
            <>
              <span className="material-symbols-outlined text-zmint text-[14px] sm:text-[16px]">check_circle</span>
              {fill(c.synced, { n: CHANNELS.length - 1 })}
            </>
          ) : (
            <>
              <span className="material-symbols-outlined text-zmoon text-[14px] sm:text-[16px]">touch_app</span>
              {c.tapHint}
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export const HeroSync: React.FC<{ onStartTrial: () => void; onBookDemo: () => void }> = ({ onStartTrial, onBookDemo }) => {
  const c = useHomeCopy().hero;
  return (
    <section id="hero" className="relative -mt-20 pt-28 sm:pt-32 pb-16 sm:pb-24 bg-zblue dots-light overflow-hidden border-b-[3px] border-ink">
      <div className="relative max-w-[1320px] mx-auto px-4 sm:px-8 grid lg:grid-cols-[1.05fr_1fr] gap-10 lg:gap-6 items-center">
        <div>
          <span className="inline-flex items-center gap-2 bg-white text-ink rounded-full px-3 py-1 text-[11px] sm:text-[12px] font-extrabold uppercase tracking-[0.12em] stk-sm">
            <span className="w-2 h-2 rounded-full bg-zmint animate-pulse" />
            {c.tag}
          </span>

          <h1 className="mt-6 font-display font-extrabold tracking-tight text-ink flex flex-col items-start gap-2.5 sm:gap-3">
            <span className="bg-white rounded-xl px-3 sm:px-4 pb-1 stk -rotate-[1.5deg] text-[26px] sm:text-[40px] leading-tight">{c.s1}</span>
            <span className="bg-zmoon rounded-2xl px-3 sm:px-5 pb-1.5 stk-lg rotate-[1deg] ml-3 sm:ml-8 text-[42px] sm:text-[68px] leading-[1.05]">{c.s2}</span>
            <span className="bg-white rounded-xl px-3 sm:px-4 pb-1 stk -rotate-[1deg] mt-2 text-[26px] sm:text-[40px] leading-tight">{c.s3}</span>
            <span className="bg-ink text-white rounded-2xl px-3 sm:px-5 pb-1.5 stk-lg rotate-[0.8deg] ml-3 sm:ml-8 text-[32px] sm:text-[54px] leading-[1.05]" style={{ boxShadow: '7px 7px 0 #ffc83d' }}>
              {c.s4}
            </span>
          </h1>

          <p className="mt-7 max-w-[560px] text-white/90 text-[15px] sm:text-[17px] leading-relaxed font-medium">{c.sub}</p>

          <div className="mt-7 flex flex-col sm:flex-row gap-3 sm:gap-4">
            <button onClick={onStartTrial} className="stk-btn bg-zmoon text-ink rounded-xl px-6 py-3.5 font-extrabold text-[15px] flex items-center justify-center gap-2">
              {c.trial}
              <span className="material-symbols-outlined text-[20px]">arrow_forward</span>
            </button>
            <button onClick={onBookDemo} className="stk-btn bg-white text-ink rounded-xl px-6 py-3.5 font-extrabold text-[15px]">
              {c.demo}
            </button>
          </div>
          <p className="mt-3 text-white/80 text-[13px] font-semibold flex items-center gap-1.5">
            <span className="material-symbols-outlined text-zmint text-[18px]">verified</span>
            {c.noCard}
          </p>

          <div className="mt-7 flex flex-wrap gap-2">
            {c.proof.map((p, i) => (
              <span key={p} className="inline-flex items-center gap-1.5 bg-white/10 border-2 border-white/30 text-white rounded-full px-3 py-1 text-[12px] font-bold">
                <span className="material-symbols-outlined text-[15px] text-zmoon">{['apartment', 'star', 'support_agent'][i]}</span>
                {p}
              </span>
            ))}
          </div>
        </div>

        <SyncHub />
      </div>
    </section>
  );
};
