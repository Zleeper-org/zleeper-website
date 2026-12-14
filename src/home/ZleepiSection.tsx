import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useInView } from 'motion/react';
import { Koala, StickerHeading } from './ui';
import { useHomeCopy } from './copy';
import { ZleepiFlight } from './FlyingZleepi';

const MODE_STYLE = [
  { bg: 'bg-zmint', icon: 'school' },
  { bg: 'bg-zmoon', icon: 'bolt' },
  { bg: 'bg-[#7fb0ff]', icon: 'lightbulb' },
];

const NEXT_ICONS = ['forum', 'upgrade', 'event_repeat', 'hub'];

/** A short chat that plays once it scrolls into view. Step 3 waits for "Save it" (or saves itself after a pause). */
const ChatDemo: React.FC = () => {
  const c = useHomeCopy().zleepi.chat;
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.5, once: true });
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (!inView) return;
    if (step >= 6) return;
    const wait = [500, 900, 900, 2600, 1100, 1000][step];
    const t = window.setTimeout(() => setStep((s) => s + 1), wait);
    return () => clearTimeout(t);
  }, [inView, step]);

  const bubble = (who: 'you' | 'z', children: React.ReactNode, key: string) => (
    <motion.div
      key={key}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className={`flex items-end gap-2 ${who === 'you' ? 'justify-end' : ''}`}
    >
      {who === 'z' && <Koala mood="happy" className="w-8 h-8 shrink-0" />}
      <div
        className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-[14px] font-semibold leading-snug border-2 border-ink ${
          who === 'you' ? 'bg-zblue text-white rounded-br-md' : 'bg-white text-ink rounded-bl-md'
        }`}
      >
        {children}
      </div>
    </motion.div>
  );

  return (
    <div ref={ref} className="bg-[#eaf2ff] rounded-3xl stk-lg overflow-hidden" style={{ boxShadow: '7px 7px 0 #ffc83d' }}>
      <div className="flex items-center gap-3 px-4 sm:px-5 py-3 border-b-[3px] border-ink bg-white">
        <Koala mood="happy" className="w-10 h-10" />
        <div className="flex-1">
          <p className="font-display font-extrabold text-ink text-[18px] leading-none">Zleepi</p>
          <p className="text-[12px] font-bold text-[#19a56b] flex items-center gap-1 mt-0.5">
            <span className="w-2 h-2 rounded-full bg-[#19c37d]" />
            {c.status}
          </p>
        </div>
        <span className="text-[11px] font-extrabold text-ink/50 uppercase tracking-wider">Zleeper CRS</span>
      </div>
      <div className="p-4 sm:p-5 space-y-3 min-h-[380px]">
        <AnimatePresence>
          {step >= 1 && bubble('you', c.you1, 'y1')}
          {step >= 2 &&
            bubble(
              'z',
              <>
                <p>{c.z1}</p>
                <div className="mt-2.5 rounded-xl border-2 border-ink bg-[#fff8e1] p-3">
                  <p className="text-[12px] font-extrabold text-ink/60 uppercase tracking-wider">{c.cardTitle}</p>
                  <p className="mt-1 font-bold">{c.cardPlan}</p>
                  <div className="mt-1.5 flex items-center gap-2 font-display font-extrabold text-[18px]">
                    <span className="text-ink/40 line-through">{c.from}</span>
                    <span className="material-symbols-outlined text-[18px] text-ink/50">arrow_forward</span>
                    <span>{c.to}</span>
                    <span className="ml-auto text-[12px] font-bold text-ink/60 font-sans">{c.cardNote}</span>
                  </div>
                  {step < 4 ? (
                    <button
                      type="button"
                      onClick={() => setStep(4)}
                      className="mt-3 stk-btn w-full bg-zmoon text-ink rounded-lg py-2 text-[14px] font-extrabold flex items-center justify-center gap-1.5"
                    >
                      <span className="material-symbols-outlined text-[18px]">check</span>
                      {c.confirm}
                    </button>
                  ) : (
                    <p className="mt-3 text-[13px] font-extrabold text-[#19a56b] flex items-center gap-1.5">
                      <span className="material-symbols-outlined text-[18px]">check_circle</span>
                      {c.saved}
                    </p>
                  )}
                </div>
              </>,
              'z1',
            )}
          {step >= 5 && bubble('you', c.you2, 'y2')}
          {step >= 6 && bubble('z', c.z2, 'z2')}
        </AnimatePresence>
      </div>
    </div>
  );
};

/** Price line moving between the owner's bottom and maximum over two weeks. */
const PriceChart: React.FC = () => {
  const L = useHomeCopy().zleepi.auto.limits;
  const pts = [52, 48, 50, 60, 74, 82, 70, 55, 50, 47, 58, 68, 78, 84];
  const W = 300;
  const H = 120;
  const x = (i: number) => 8 + (i * (W - 16)) / (pts.length - 1);
  const y = (v: number) => H - (v / 100) * H;
  const bottom = 30;
  const base = 55;
  const max = 92;
  return (
    <svg viewBox={`0 0 ${W} ${H + 8}`} className="w-full h-auto" aria-hidden="true">
      <rect x="0" y={y(max)} width={W} height={y(bottom) - y(max)} fill="#2fd99a" opacity="0.12" />
      {[
        [max, L.max],
        [base, L.base],
        [bottom, L.bottom],
      ].map(([v, label]) => (
        <g key={label as string}>
          <line x1="0" x2={W} y1={y(v as number)} y2={y(v as number)} stroke="#0a1f44" strokeOpacity="0.35" strokeDasharray="4 4" />
          <text x={W - 2} y={y(v as number) - 4} textAnchor="end" fontSize="10" fontWeight="800" fill="#0a1f44" fillOpacity="0.6">
            {label}
          </text>
        </g>
      ))}
      <polyline
        points={pts.map((v, i) => `${x(i)},${y(v)}`).join(' ')}
        fill="none"
        stroke="#0058bc"
        strokeWidth="3.5"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
      {pts.map((v, i) => (
        <circle key={i} cx={x(i)} cy={y(v)} r="3.5" fill="#fff" stroke="#0058bc" strokeWidth="2" />
      ))}
    </svg>
  );
};

export const ZleepiSection: React.FC<{ onStart: () => void }> = ({ onStart }) => {
  const c = useHomeCopy().zleepi;
  const a = c.auto;
  return (
    <section id="zleepi" className="relative overflow-x-clip py-16 sm:py-24 bg-white dots-ink border-b-[3px] border-ink scroll-mt-20">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-8">
        {/* ── Zleepi, the assistant ── */}
        <div className="relative grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          <ZleepiFlight hi={c.hi} />
          <div>
            <div className="relative">
              <span className="inline-flex items-center gap-1.5 bg-ink text-white rounded-lg px-2.5 py-1 text-[12px] font-extrabold tracking-wide">
                <span className="material-symbols-outlined text-[16px] text-zmoon">auto_awesome</span>
                {c.tag}
              </span>
              <StickerHeading lead={c.k1} pop={c.k2} className="mt-4" />
            </div>
            <p className="mt-5 max-w-[560px] text-ink/70 text-[16px] sm:text-[18px] font-medium leading-relaxed">{c.sub}</p>
            <div className="mt-8 space-y-3">
              {c.modes.map((m, i) => (
                <div key={m.title} className="flex items-start gap-3.5 bg-white rounded-2xl border-[2.5px] border-ink p-3.5">
                  <span className={`${MODE_STYLE[i].bg} w-11 h-11 rounded-xl border-2 border-ink flex items-center justify-center shrink-0`}>
                    <span className="material-symbols-outlined text-[24px] text-ink">{MODE_STYLE[i].icon}</span>
                  </span>
                  <div>
                    <p className="font-display font-extrabold text-ink text-[17px]">{m.title}</p>
                    <p className="text-[14px] text-ink/70 font-medium leading-snug">{m.text}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-6 flex flex-wrap items-center gap-2 text-[13px] font-bold text-ink/70">
              <span className="material-symbols-outlined text-[18px] text-zblue">translate</span>
              {c.langs}
              <span className="ml-1 tracking-wide text-[15px]">🇬🇧 🇮🇩 🇻🇳 🇹🇭 🇨🇳 🇯🇵 🇰🇷 🇩🇪 🇫🇷 🇪🇸</span>
            </div>
          </div>
          <ChatDemo />
        </div>

        {/* ── Autopilot ── */}
        <div className="mt-16 sm:mt-24 bg-ink stars-bg rounded-[28px] stk-lg p-5 sm:p-10 text-white" style={{ boxShadow: '8px 8px 0 #1f7aff' }}>
          <span className="inline-flex items-center gap-1.5 bg-zmoon text-ink rounded-lg px-2.5 py-1 text-[12px] font-extrabold tracking-wide border-2 border-ink">
            <span className="material-symbols-outlined text-[16px]">flight_takeoff</span>
            {a.badge}
          </span>
          <h3 className="mt-4 font-display font-extrabold tracking-tight text-[28px] sm:text-[40px] leading-[1.1] max-w-[820px]">{a.title}</h3>
          <p className="mt-4 max-w-[680px] text-white/80 text-[16px] sm:text-[17px] font-medium leading-relaxed">{a.text}</p>

          <div className="mt-8 grid lg:grid-cols-[1.15fr_1fr] gap-6">
            {/* Smart pricing, live */}
            <div className="bg-white text-ink rounded-3xl border-[3px] border-ink p-5 sm:p-6">
              <div className="flex items-center gap-3">
                <span className="bg-zmint w-11 h-11 rounded-xl border-2 border-ink flex items-center justify-center">
                  <span className="material-symbols-outlined text-[24px]">trending_up</span>
                </span>
                <p className="font-display font-extrabold text-[22px] flex-1">{a.sp.name}</p>
                <span className="inline-flex items-center gap-1.5 bg-[#e3fbef] text-[#0f7a4c] border-2 border-ink rounded-lg px-2 py-0.5 text-[12px] font-extrabold">
                  <span className="w-2 h-2 rounded-full bg-[#19c37d] animate-pulse" />
                  {a.live}
                </span>
              </div>
              <p className="mt-3 text-[14.5px] text-ink/75 font-medium leading-relaxed">{a.sp.text}</p>
              <div className="mt-4 rounded-2xl border-2 border-ink/15 p-3">
                <PriceChart />
              </div>
              <ul className="mt-4 grid sm:grid-cols-2 gap-x-4 gap-y-2">
                {a.safe.map((s) => (
                  <li key={s} className="flex items-start gap-2 text-[13.5px] font-bold leading-snug">
                    <span className="material-symbols-outlined text-[18px] text-zblue shrink-0">verified_user</span>
                    {s}
                  </li>
                ))}
              </ul>
            </div>

            {/* Next automations */}
            <div>
              <p className="text-[12px] font-extrabold uppercase tracking-widest text-zmoon">{a.nextTitle}</p>
              <div className="mt-3 grid sm:grid-cols-2 lg:grid-cols-1 gap-3">
                {a.next.map((n, i) => (
                  <div key={n.name} className="flex items-start gap-3 bg-white/[0.06] border-2 border-white/20 rounded-2xl p-3.5">
                    <span className="w-10 h-10 rounded-xl bg-white/10 border-2 border-white/25 flex items-center justify-center shrink-0">
                      <span className="material-symbols-outlined text-[22px] text-white">{NEXT_ICONS[i]}</span>
                    </span>
                    <div className="flex-1">
                      <p className="font-extrabold text-[15px] flex flex-wrap items-center gap-2">
                        {n.name}
                        <span className="text-[10.5px] font-extrabold uppercase tracking-wider bg-white/15 rounded-md px-1.5 py-0.5">{a.soon}</span>
                      </p>
                      <p className="text-[13.5px] text-white/70 font-medium leading-snug mt-0.5">{n.text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={onStart}
            className="mt-8 stk-btn bg-zmoon text-ink rounded-xl px-5 py-3 text-[16px] font-extrabold inline-flex items-center gap-2"
          >
            {c.cta}
            <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
          </button>
        </div>
      </div>
    </section>
  );
};
