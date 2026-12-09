import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ALL_OTA_CHANNELS } from '../data/otaChannels';
import { META_CHANNEL_PARTNERS } from '../data/metaChannels';
import { GDS_CHANNEL_PARTNERS } from '../data/gdsChannels';
import { WHOLESALER_PARTNERS } from '../data/wholesalerPartners';
import { BOOKING_ENGINE_PARTNERS } from '../data/bookingEngines';
import { Koala, StickerHeading } from './ui';
import { useHomeCopy } from './copy';

type LineKey = 'ota' | 'vr' | 'whole' | 'meta' | 'gds';

interface Line {
  key: LineKey;
  color: string;
  path: string;
  stations: Array<{ x: number; y: number; name: string }>;
  below?: boolean;
}

const row = (names: string[], y: number, x0: number, step: number) => names.map((name, i) => ({ name, y, x: x0 + i * step }));

const LINES: Line[] = [
  { key: 'ota', color: '#1f7aff', path: 'M500 300 L600 300 L690 210 L985 210', stations: row(['Booking.com', 'Agoda', 'Expedia', 'Traveloka', 'Trip.com', 'Tiket'], 210, 670, 54) },
  { key: 'vr', color: '#8b5cf6', path: 'M500 300 L500 200 L410 110 L40 110', stations: row(['Airbnb', 'VRBO', 'Villafinder', 'TrustedStays', 'HostelWorld'], 110, 400, -80) },
  { key: 'whole', color: '#f5b400', path: 'M500 300 L40 300', stations: row(['Hotelbeds', 'WebBeds DOTW', 'TBO Holidays', 'dnata', 'Miki Travel'], 300, 410, -85) },
  { key: 'meta', color: '#19c37d', path: 'M500 300 L590 390 L985 390', stations: row(['Google', 'TripAdvisor', 'Trivago', 'Rainmaker.travel'], 390, 610, 82), below: true },
  { key: 'gds', color: '#ff5d4f', path: 'M500 300 L500 410 L410 500 L40 500', stations: row(['SynXis (Sabre Hospitality)', 'Amadeus (Travelclick)', 'Reconline', 'OpenGDS'], 500, 390, -105), below: true },
];

const short = (n: string) => n.replace(/ \(.*\)$/, '');

export const ChannelMetro: React.FC<{ onAsk: () => void }> = ({ onAsk }) => {
  const c = useHomeCopy().metro;
  const [focus, setFocus] = useState<LineKey | 'all'>('all');
  const [q, setQ] = useState('');
  const [browse, setBrowse] = useState(false);

  const allNames = useMemo(() => {
    const set = new Set<string>();
    [ALL_OTA_CHANNELS, META_CHANNEL_PARTNERS, GDS_CHANNEL_PARTNERS, WHOLESALER_PARTNERS, BOOKING_ENGINE_PARTNERS].forEach((list) =>
      (list as Array<{ name: string }>).forEach((ch) => {
        if (!/\bOLD\b|PILOT/i.test(ch.name)) set.add(ch.name);
      }),
    );
    return Array.from(set).sort((a, b) => a.localeCompare(b));
  }, []);

  const query = q.trim().toLowerCase();
  const matches = query ? allNames.filter((n) => n.toLowerCase().includes(query)) : [];
  const isHit = (name: string) => query.length > 1 && name.toLowerCase().includes(query);
  const dim = (k: LineKey) => focus !== 'all' && focus !== k;

  return (
    <section id="connectivities" className="relative py-16 sm:py-24 bg-[#eaf2ff] dots-blue border-b-[3px] border-ink scroll-mt-20">
      <div id="ota-channels" className="max-w-[1320px] mx-auto px-4 sm:px-8">
        <StickerHeading lead={c.k1} pop={c.k2} popClass="bg-zblue text-white" />
        <p className="mt-4 max-w-[640px] text-ink/70 text-[16px] sm:text-[18px] font-medium">{c.sub}</p>

        {/* Line filter */}
        <div className="mt-8 flex flex-wrap gap-2">
          <button type="button" onClick={() => setFocus('all')} className={`stk-btn rounded-xl px-3.5 py-1.5 text-[13px] font-extrabold ${focus === 'all' ? 'bg-ink text-white' : 'bg-white text-ink'}`}>
            {c.all}
          </button>
          {LINES.map((l) => (
            <button
              key={l.key}
              type="button"
              onClick={() => setFocus(focus === l.key ? 'all' : l.key)}
              className={`stk-btn rounded-xl px-3.5 py-1.5 text-[13px] font-extrabold flex items-center gap-2 ${focus === l.key ? 'text-white' : 'bg-white text-ink'}`}
              style={focus === l.key ? { background: l.color } : undefined}
            >
              <span className="w-3 h-3 rounded-full border-2 border-ink" style={{ background: l.color }} />
              {c.lines[l.key]}
            </button>
          ))}
        </div>

        {/* Map (desktop) */}
        <div className="mt-6 hidden md:block bg-white rounded-3xl stk-lg p-4 lg:p-6">
          <div className="relative">
            <svg viewBox="0 0 1000 580" className="w-full h-auto overflow-visible" role="img" aria-label={c.k1 + ' ' + c.k2}>
              {LINES.map((l) => (
                <g key={l.key} style={{ opacity: dim(l.key) ? 0.12 : 1, transition: 'opacity .3s' }}>
                  <path d={l.path} fill="none" stroke="#0a1f44" strokeWidth={18} strokeLinejoin="round" strokeLinecap="round" />
                  <path d={l.path} fill="none" stroke={l.color} strokeWidth={11} strokeLinejoin="round" strokeLinecap="round" />
                  {l.stations.map((s) => {
                    const hit = isHit(s.name);
                    return (
                      <g key={s.name}>
                        {hit && <circle cx={s.x} cy={s.y} r={20} fill="#ffc83d" stroke="#0a1f44" strokeWidth={3} className="animate-pulse" />}
                        <circle cx={s.x} cy={s.y} r={10} fill="#fff" stroke="#0a1f44" strokeWidth={4.5} />
                        <text
                          x={s.x + (l.below ? 6 : 8)}
                          y={s.y + (l.below ? 26 : -18)}
                          transform={`rotate(${l.below ? 32 : -32} ${s.x} ${s.y})`}
                          className="font-display"
                          fontSize={hit ? 17 : 15}
                          fontWeight={800}
                          fill="#0a1f44"
                        >
                          {short(s.name)}
                        </text>
                      </g>
                    );
                  })}
                </g>
              ))}
            </svg>
            {/* Interchange */}
            <div className="absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center" style={{ left: '50%', top: `${(300 / 580) * 100}%` }}>
              <div className="w-[76px] h-[76px] rounded-full bg-white stk-lg flex items-center justify-center">
                <Koala className="w-14 h-14" />
              </div>
            </div>
            <span className="absolute -translate-x-1/2 bg-ink text-white font-display font-extrabold text-[15px] rounded-lg px-3 py-0.5 rotate-[-3deg]" style={{ left: '50%', top: `${(352 / 580) * 100}%`, boxShadow: '3px 3px 0 #ffc83d' }}>
              {c.hub}
            </span>
          </div>
        </div>

        {/* Lines (mobile) */}
        <div className="mt-6 md:hidden grid gap-3">
          {LINES.filter((l) => !dim(l.key)).map((l) => (
            <div key={l.key} className="bg-white rounded-2xl stk p-4">
              <p className="font-display font-extrabold text-ink text-[17px] flex items-center gap-2">
                <span className="w-4 h-4 rounded-full border-2 border-ink" style={{ background: l.color }} />
                {c.lines[l.key]}
              </p>
              <ol className="mt-3 ml-[7px] border-l-[6px] pl-4 space-y-2" style={{ borderColor: l.color }}>
                {l.stations.map((s) => (
                  <li key={s.name} className="relative text-[14px] font-bold text-ink">
                    <span className="absolute -left-[27px] top-1 w-3.5 h-3.5 rounded-full bg-white border-[3px] border-ink" />
                    {short(s.name)}
                  </li>
                ))}
              </ol>
            </div>
          ))}
        </div>

        {/* Search */}
        <div className="mt-8 grid lg:grid-cols-[1fr_auto] gap-4 items-start">
          <div className="bg-white rounded-2xl stk p-4 sm:p-5">
            <label htmlFor="channel-search" className="font-display font-extrabold text-ink text-[18px] sm:text-[20px]">
              {c.searchTitle}
            </label>
            <div className="mt-3 flex items-center gap-2 rounded-xl border-[2.5px] border-ink px-3 py-2.5 focus-within:ring-4 focus-within:ring-zmoon/60">
              <span className="material-symbols-outlined text-ink/60">search</span>
              <input
                id="channel-search"
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder={c.searchPh}
                className="flex-1 bg-transparent outline-none text-[15px] font-semibold text-ink placeholder:text-ink/40"
              />
              {q && (
                <button type="button" onClick={() => setQ('')} aria-label="Clear" className="material-symbols-outlined text-ink/50 text-[20px]">
                  close
                </button>
              )}
            </div>
            <AnimatePresence mode="wait">
              {query && (
                <motion.div key={matches.length ? 'hit' : 'miss'} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="mt-3">
                  {matches.length ? (
                    <div className="flex flex-wrap gap-2">
                      {matches.slice(0, 12).map((n) => (
                        <span key={n} className="inline-flex items-center gap-1 bg-zmint/30 border-2 border-ink rounded-lg px-2.5 py-1 text-[13px] font-bold text-ink">
                          <span className="material-symbols-outlined text-[16px]">check_circle</span>
                          {n}
                        </span>
                      ))}
                      {matches.length > 12 && <span className="text-[13px] font-bold text-ink/60 self-center">+{matches.length - 12}</span>}
                    </div>
                  ) : (
                    <div className="flex flex-col sm:flex-row sm:items-center gap-3">
                      <p className="text-[14px] font-semibold text-ink/70">{c.notFound}</p>
                      <button type="button" onClick={onAsk} className="stk-btn bg-zmoon text-ink rounded-xl px-4 py-2 text-[13px] font-extrabold whitespace-nowrap">
                        {c.ask}
                      </button>
                    </div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
          <button type="button" onClick={() => setBrowse(!browse)} className="stk-btn bg-ink text-white rounded-2xl px-5 py-4 font-extrabold text-[15px] flex items-center justify-center gap-2" style={{ boxShadow: '4px 4px 0 #1f7aff' }}>
            <span className="material-symbols-outlined">{browse ? 'expand_less' : 'apps'}</span>
            {browse ? c.hide : `${c.browse} (${allNames.length})`}
          </button>
        </div>

        <AnimatePresence>
          {browse && (
            <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
              <div className="mt-4 bg-white rounded-2xl stk p-4 max-h-[360px] overflow-y-auto flex flex-wrap gap-1.5">
                {allNames.map((n) => (
                  <span key={n} className="rounded-md border-2 border-ink/15 px-2 py-0.5 text-[12.5px] font-semibold text-ink">
                    {n}
                  </span>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};
