import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useInView } from 'motion/react';
import { Koala, StickerHeading } from './ui';
import { useHomeCopy } from './copy';

const START = 22 * 60; // 22:00
const SPAN = 9 * 60; // until 07:00

const toMin = (t: string) => {
  const [h, m] = t.split(':').map(Number);
  return ((h * 60 + m - START + 1440) % 1440);
};
const clock = (min: number) => {
  const total = (START + min) % 1440;
  return `${String(Math.floor(total / 60)).padStart(2, '0')}:${String(total % 60).padStart(2, '0')}`;
};

const KIND: Record<string, { bg: string; icon: string }> = {
  new: { bg: '#2fd99a', icon: 'add_circle' },
  cancel: { bg: '#ff6b5e', icon: 'undo' },
  change: { bg: '#ffc83d', icon: 'edit_calendar' },
  report: { bg: '#7fb0ff', icon: 'summarize' },
};

export const NightShift: React.FC = () => {
  const c = useHomeCopy().night;
  const [t, setT] = useState(0);
  const touched = useRef(false);
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.4 });

  // Plays the night through once it scrolls into view, until the visitor drags.
  useEffect(() => {
    if (!inView || touched.current) return;
    const id = window.setInterval(() => {
      setT((v) => {
        if (touched.current || v >= SPAN) {
          clearInterval(id);
          return v;
        }
        return Math.min(SPAN, v + 6);
      });
    }, 60);
    return () => clearInterval(id);
  }, [inView]);

  const shown = c.events.filter((e) => toMin(e.t) <= t);
  const morning = t >= SPAN - 20;

  return (
    <section className="relative py-16 sm:py-24 bg-ink stars-bg border-b-[3px] border-ink overflow-hidden">
      <div
        className="pointer-events-none absolute -right-10 -top-10 w-56 h-56 rounded-full transition-colors duration-700"
        style={{ background: morning ? '#ffc83d' : '#ffe9a8', boxShadow: morning ? '0 0 80px 20px rgba(255,200,61,.5)' : 'inset -36px -14px 0 #f5c451' }}
      />
      <div className="relative max-w-[1320px] mx-auto px-4 sm:px-8 grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
        <div>
          <StickerHeading lead={c.k1} pop={c.k2} dark />
          <p className="mt-5 max-w-[540px] text-white/80 text-[16px] sm:text-[18px] font-medium leading-relaxed">{c.sub}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            {c.stats.map((s, i) => (
              <span key={s} className={`stk rounded-xl px-3.5 py-2 font-display font-extrabold text-ink text-[15px] ${['bg-zmint', 'bg-white', 'bg-zmoon'][i]} ${i % 2 ? 'rotate-1' : '-rotate-1'}`} style={{ boxShadow: '4px 4px 0 #fff' }}>
                {s}
              </span>
            ))}
          </div>
        </div>

        <div ref={ref} className="bg-white rounded-3xl stk-lg overflow-hidden" style={{ boxShadow: '7px 7px 0 #1f7aff' }}>
          <div className="flex items-center gap-3 px-4 sm:px-5 py-3 border-b-[3px] border-ink bg-[#eaf2ff]">
            <div className="relative">
              <Koala mood={morning ? 'happy' : 'sleepy'} className="w-11 h-11" />
              {!morning && <span className="absolute -top-2 -right-3 font-display font-extrabold text-zblue text-[13px] animate-bob">z z</span>}
            </div>
            <div>
              <p className="font-display font-extrabold text-ink text-[22px] leading-none tabular-nums">{clock(t)}</p>
              <p className="text-[12px] font-bold text-ink/60">{morning ? c.awake : c.asleep}</p>
            </div>
          </div>

          <ul className="px-4 sm:px-5 py-4 space-y-2.5 min-h-[330px]">
            <AnimatePresence initial={false}>
              {shown.map((e) => (
                <motion.li
                  key={e.t}
                  initial={{ opacity: 0, x: 30, rotate: 2 }}
                  animate={{ opacity: 1, x: 0, rotate: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="flex items-center gap-3 rounded-xl stk-sm px-3 py-2"
                  style={{ background: KIND[e.kind].bg + '33' }}
                >
                  <span className="w-8 h-8 rounded-lg border-2 border-ink flex items-center justify-center shrink-0" style={{ background: KIND[e.kind].bg }}>
                    <span className="material-symbols-outlined text-[18px] text-ink">{KIND[e.kind].icon}</span>
                  </span>
                  <div className="min-w-0">
                    <p className="text-[12px] font-extrabold text-ink/60">
                      {e.t} · {e.ch}
                    </p>
                    <p className="text-[13.5px] font-bold text-ink leading-snug">{e.text}</p>
                  </div>
                </motion.li>
              ))}
            </AnimatePresence>
          </ul>

          <div className="px-4 sm:px-5 pb-5">
            <label className="text-[12px] font-bold text-ink/60 flex items-center gap-1.5">
              <span className="material-symbols-outlined text-[16px]">swipe_right</span>
              {c.drag}
            </label>
            <input
              type="range"
              min={0}
              max={SPAN}
              value={t}
              onChange={(e) => {
                touched.current = true;
                setT(Number(e.target.value));
              }}
              aria-label={c.drag}
              className="mt-2 w-full accent-[#0058bc] cursor-pointer"
            />
            <div className="flex justify-between text-[11px] font-bold text-ink/50">
              <span>22:00</span>
              <span>07:00</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
