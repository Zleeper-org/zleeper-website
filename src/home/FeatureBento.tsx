import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ALL_OTA_CHANNELS } from '../data/otaChannels';
import { CHANNELS, ChannelBadge, StickerHeading, Tag, directChannel } from './ui';
import { fill, useHomeCopy } from './copy';

const money = (n: number) => '$' + Math.round(n).toLocaleString('en-US');

/* ── Channel ticker ───────────────────────────────────────── */
export const ChannelTicker: React.FC = () => {
  const label = useHomeCopy().ticker;
  const names = ALL_OTA_CHANNELS.slice(0, 48).map((c) => c.name);
  return (
    <div className="relative bg-ink border-b-[3px] border-ink py-3.5 overflow-hidden">
      <div className="absolute left-0 top-0 bottom-0 z-10 flex items-center pl-3 sm:pl-8 pr-6 bg-gradient-to-r from-ink via-ink to-transparent">
        <span className="bg-zmoon text-ink font-display font-extrabold text-[13px] sm:text-[15px] rounded-lg px-3 py-1 stk-sm -rotate-2 whitespace-nowrap" style={{ boxShadow: '2.5px 2.5px 0 #fff' }}>
          {label}
        </span>
      </div>
      <div className="animate-ticker gap-3 pl-40 sm:pl-56">
        {[...names, ...names].map((n, i) => (
          <span key={i} className="whitespace-nowrap rounded-full border-2 border-white/25 text-white/90 px-3.5 py-1 text-[13px] font-bold">
            {n}
          </span>
        ))}
      </div>
    </div>
  );
};

/* ── Shared card shell ────────────────────────────────────── */
const Card: React.FC<{
  tag: string;
  title: string;
  desc: string;
  stage: string;
  children: React.ReactNode;
}> = ({ tag, title, desc, stage, children }) => (
  <div className="bg-white rounded-3xl stk-lg overflow-hidden flex flex-col">
    <div className="p-5 sm:p-7">
      <Tag>{tag}</Tag>
      <h3 className="mt-3 font-display font-extrabold text-ink text-[24px] sm:text-[30px] leading-tight">{title}</h3>
      <p className="mt-2 text-[14px] sm:text-[15px] text-ink/70 font-medium leading-relaxed max-w-[460px]">{desc}</p>
    </div>
    <div className={`mt-auto border-t-[3px] border-ink p-4 sm:p-6 ${stage}`}>{children}</div>
  </div>
);

/* ── 1. Rate manager ──────────────────────────────────────── */
const MARKUPS = [
  { ch: CHANNELS[0], pct: 15 },
  { ch: CHANNELS[1], pct: 12 },
  { ch: CHANNELS[3], pct: 15 },
  { ch: CHANNELS[2], pct: 3 },
  { ch: CHANNELS[4], pct: 10 },
];

const RateCard: React.FC = () => {
  const c = useHomeCopy().features.rate;
  const [base, setBase] = useState(120);
  const rows = [...MARKUPS, { ch: directChannel(c.direct), pct: -5 }];
  return (
    <Card tag={c.tag} title={c.title} desc={c.desc} stage="bg-[#eaf2ff] dots-blue">
      <div className="bg-white rounded-2xl stk p-4">
        <div className="flex items-center justify-between">
          <span className="text-[13px] font-bold text-ink/70">{c.base}</span>
          <span className="font-display font-extrabold text-ink text-[26px] leading-none">
            {money(base)} <span className="text-[12px] font-bold text-ink/50">{c.tonight}</span>
          </span>
        </div>
        <input
          type="range"
          min={40}
          max={400}
          step={5}
          value={base}
          onChange={(e) => setBase(Number(e.target.value))}
          aria-label={c.base}
          className="mt-3 w-full accent-[#0058bc] h-2 cursor-pointer"
        />
      </div>
      <div className="mt-3 grid grid-cols-2 sm:grid-cols-3 gap-2">
        {rows.map(({ ch, pct }) => (
          <div key={ch.id} className="bg-white rounded-xl stk-sm px-2.5 py-2 flex items-center gap-2">
            <ChannelBadge ch={ch} className="w-7 h-7 text-[11px]" />
            <div className="min-w-0">
              <p className="text-[11px] font-bold text-ink/60 truncate">
                {ch.name} <span className={pct < 0 ? 'text-zblue' : ''}>{pct > 0 ? `+${pct}%` : `${pct}%`}</span>
              </p>
              <motion.p
                key={base}
                initial={{ y: -6, opacity: 0.2 }}
                animate={{ y: 0, opacity: 1 }}
                className="font-display font-extrabold text-ink text-[16px] leading-tight"
              >
                {money(base * (1 + pct / 100))}
              </motion.p>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
};

/* ── 2. Front office calendar ─────────────────────────────── */
interface Stay {
  id: number;
  room: number;
  start: number;
  len: number;
  guest: string;
  color: string;
  fg: string;
  inHouse: boolean;
}
const WALK_INS = ['Dewi A.', 'Marco R.', 'Aiko T.', 'Budi S.', 'Chloe M.', 'Rahul P.', 'Nina L.'];

const CalendarCard: React.FC = () => {
  const c = useHomeCopy().features.cal;
  const rooms = ['101', '102', '201'];
  const [stays, setStays] = useState<Stay[]>([
    { id: 1, room: 0, start: 0, len: 3, guest: 'Sari W.', color: CHANNELS[1].bg, fg: CHANNELS[1].fg, inHouse: true },
    { id: 2, room: 1, start: 2, len: 3, guest: 'Tom H.', color: CHANNELS[0].bg, fg: CHANNELS[0].fg, inHouse: false },
    { id: 3, room: 2, start: 4, len: 3, guest: 'Lena K.', color: CHANNELS[2].bg, fg: CHANNELS[2].fg, inHouse: false },
  ]);
  const [n, setN] = useState(10);

  const occupied = (room: number, d: number) => stays.some((s) => s.room === room && d >= s.start && d < s.start + s.len);
  const addWalkIn = (room: number, d: number) => {
    setStays((p) => [...p, { id: n, room, start: d, len: 1, guest: WALK_INS[n % WALK_INS.length], color: '#2fd99a', fg: '#0a1f44', inHouse: false }]);
    setN(n + 1);
  };
  const toggle = (id: number) => setStays((p) => p.map((s) => (s.id === id ? { ...s, inHouse: !s.inHouse } : s)));

  return (
    <Card tag={c.tag} title={c.title} desc={c.desc} stage="bg-[#fff7e0] dots-ink">
      <div className="bg-white rounded-2xl stk p-2.5 sm:p-3">
        <div className="grid gap-1" style={{ gridTemplateColumns: 'minmax(0,0.8fr) repeat(7, minmax(0,1fr))', gridTemplateRows: `auto repeat(${rooms.length}, 34px)` }}>
          <span />
          {c.days.map((d) => (
            <span key={d} className="text-center text-[10px] sm:text-[11px] font-extrabold text-ink/50">{d}</span>
          ))}
          {rooms.map((r, ri) => (
            <React.Fragment key={r}>
              <span className="self-center text-[11px] sm:text-[12px] font-extrabold text-ink" style={{ gridRow: ri + 2, gridColumn: 1 }}>{r}</span>
              {Array.from({ length: 7 }).map((_, d) => (
                <button
                  key={d}
                  type="button"
                  disabled={occupied(ri, d)}
                  onClick={() => addWalkIn(ri, d)}
                  aria-label={`${c.walkIn} ${r} ${c.days[d]}`}
                  className="rounded-md border-2 border-dashed border-ink/15 hover:border-zblue hover:bg-[#eaf2ff] transition-colors group flex items-center justify-center"
                  style={{ gridRow: ri + 2, gridColumn: d + 2 }}
                >
                  <span className="material-symbols-outlined text-[16px] text-zblue opacity-0 group-hover:opacity-100">add</span>
                </button>
              ))}
            </React.Fragment>
          ))}
          <AnimatePresence>
            {stays.map((s) => (
              <motion.button
                key={s.id}
                type="button"
                onClick={() => toggle(s.id)}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', stiffness: 450, damping: 22 }}
                className={`z-10 rounded-md border-2 border-ink px-1.5 flex items-center gap-1 text-left overflow-hidden ${s.inHouse ? 'ring-[3px] ring-zmint' : ''}`}
                style={{ gridRow: s.room + 2, gridColumn: `${s.start + 2} / span ${s.len}`, background: s.color, color: s.fg }}
              >
                {s.inHouse && <span className="material-symbols-outlined text-[14px]">how_to_reg</span>}
                <span className="text-[10px] sm:text-[11px] font-extrabold truncate">{s.guest}</span>
              </motion.button>
            ))}
          </AnimatePresence>
        </div>
      </div>
      <div className="mt-3 flex flex-wrap gap-2 text-[11px] font-bold text-ink">
        <span className="bg-white stk-sm rounded-md px-2 py-0.5 flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-sm bg-zmint border border-ink" />{c.walkIn}</span>
        <span className="bg-white stk-sm rounded-md px-2 py-0.5 flex items-center gap-1"><span className="material-symbols-outlined text-[13px]">how_to_reg</span>{c.inHouse}</span>
        <span className="bg-white stk-sm rounded-md px-2 py-0.5">{c.arriving}</span>
      </div>
    </Card>
  );
};

/* ── 3. Direct reservations ───────────────────────────────── */
const Stepper: React.FC<{ label: string; value: string; onDec: () => void; onInc: () => void }> = ({ label, value, onDec, onInc }) => (
  <div className="bg-white rounded-xl stk-sm p-2 flex items-center justify-between gap-2">
    <span className="text-[12px] font-bold text-ink/60">{label}</span>
    <div className="flex items-center gap-2">
      <button type="button" onClick={onDec} aria-label={`${label} −`} className="w-7 h-7 rounded-lg bg-[#eaf2ff] border-2 border-ink font-extrabold text-ink leading-none">−</button>
      <span className="font-display font-extrabold text-ink text-[16px] min-w-[44px] text-center">{value}</span>
      <button type="button" onClick={onInc} aria-label={`${label} +`} className="w-7 h-7 rounded-lg bg-[#eaf2ff] border-2 border-ink font-extrabold text-ink leading-none">+</button>
    </div>
  </div>
);

const DirectCard: React.FC = () => {
  const c = useHomeCopy().features.direct;
  const [nights, setNights] = useState(3);
  const [rate, setRate] = useState(120);
  const total = nights * rate;
  const ota = total * 0.82;
  return (
    <Card tag={c.tag} title={c.title} desc={c.desc} stage="bg-[#e3fbf1] dots-ink">
      <div className="grid sm:grid-cols-2 gap-2">
        <Stepper label={c.nights} value={String(nights)} onDec={() => setNights(Math.max(1, nights - 1))} onInc={() => setNights(Math.min(14, nights + 1))} />
        <Stepper label={c.rate} value={money(rate)} onDec={() => setRate(Math.max(40, rate - 10))} onInc={() => setRate(Math.min(500, rate + 10))} />
      </div>
      <div className="mt-4 space-y-2.5">
        {[
          { label: c.viaOta, value: ota, color: '#c9d3e6' },
          { label: c.viaDirect, value: total, color: '#2fd99a' },
        ].map((b) => (
          <div key={b.label}>
            <div className="flex justify-between text-[12px] font-bold text-ink mb-1">
              <span>{b.label}</span>
              <span className="font-display font-extrabold text-[14px]">{money(b.value)}</span>
            </div>
            <div className="h-5 bg-white rounded-md border-2 border-ink overflow-hidden">
              <motion.div className="h-full border-r-2 border-ink" style={{ background: b.color }} animate={{ width: `${(b.value / total) * 100}%` }} transition={{ type: 'spring', stiffness: 160, damping: 22 }} />
            </div>
          </div>
        ))}
      </div>
      <motion.div key={total} initial={{ scale: 0.9, rotate: -4 }} animate={{ scale: 1, rotate: -2 }} className="mt-4 inline-block bg-zmoon stk rounded-xl px-3.5 py-1.5 font-display font-extrabold text-ink text-[18px] sm:text-[20px]">
        {fill(c.keep, { x: money(total - ota) })}
      </motion.div>
    </Card>
  );
};

/* ── 4. Reports ───────────────────────────────────────────── */
const REPORT = [
  { ch: CHANNELS[0], rev: 12400, nights: 96 },
  { ch: CHANNELS[1], rev: 9800, nights: 88 },
  { ch: directChannel('Direct'), rev: 8100, nights: 52 },
  { ch: CHANNELS[2], rev: 7600, nights: 41 },
  { ch: CHANNELS[4], rev: 4200, nights: 37 },
];

const ReportsCard: React.FC = () => {
  const c = useHomeCopy().features.reports;
  const [tab, setTab] = useState(0);
  const [hover, setHover] = useState<number | null>(null);
  const val = (r: (typeof REPORT)[number]) => (tab === 0 ? r.rev : tab === 1 ? r.nights : r.rev / r.nights);
  const fmt = (v: number) => (tab === 1 ? String(Math.round(v)) : money(v));
  const max = Math.max(...REPORT.map(val));
  return (
    <Card tag={c.tag} title={c.title} desc={c.desc} stage="bg-ink stars-bg">
      <div className="flex gap-1.5 flex-wrap">
        {c.tabs.map((t, i) => (
          <button
            key={t}
            type="button"
            onClick={() => setTab(i)}
            className={`rounded-lg px-3 py-1 text-[12px] font-extrabold border-2 transition-colors ${tab === i ? 'bg-zmoon text-ink border-zmoon' : 'text-white/80 border-white/30 hover:border-white'}`}
          >
            {t}
          </button>
        ))}
      </div>
      <div className="mt-4 h-[170px] flex items-end gap-2.5 sm:gap-4">
        {REPORT.map((r, i) => {
          const v = val(r);
          return (
            <div key={r.ch.id} className="flex-1 h-full flex flex-col items-center justify-end gap-1.5" onMouseEnter={() => setHover(i)} onMouseLeave={() => setHover(null)}>
              <span className={`text-[11px] font-extrabold text-white transition-opacity ${hover === i || hover === null ? 'opacity-100' : 'opacity-40'}`}>{fmt(v)}</span>
              <div className="flex-1 w-full flex items-end">
                <motion.div
                  className="w-full rounded-t-lg border-2 border-white/90"
                  style={{ background: r.ch.bg === '#ffffff' ? '#7fb0ff' : r.ch.bg }}
                  initial={{ height: 0 }}
                  whileInView={{ height: `${(v / max) * 100}%` }}
                  animate={{ height: `${(v / max) * 100}%`, opacity: hover === null || hover === i ? 1 : 0.45 }}
                  viewport={{ once: true }}
                  transition={{ type: 'spring', stiffness: 140, damping: 20, delay: i * 0.05 }}
                />
              </div>
              <ChannelBadge ch={r.ch} className="w-7 h-7 text-[10px]" />
            </div>
          );
        })}
      </div>
    </Card>
  );
};

export const FeatureBento: React.FC = () => {
  const c = useHomeCopy().features;
  return (
    <section id="features" className="relative py-16 sm:py-24 bg-white dots-ink border-b-[3px] border-ink scroll-mt-20">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-8">
        <StickerHeading lead={c.k1} pop={c.k2} />
        <p className="mt-4 max-w-[620px] text-ink/70 text-[16px] sm:text-[18px] font-medium">{c.sub}</p>
        <div className="mt-10 sm:mt-14 grid lg:grid-cols-2 gap-6 sm:gap-8">
          <RateCard />
          <CalendarCard />
          <DirectCard />
          <ReportsCard />
        </div>
      </div>
    </section>
  );
};
