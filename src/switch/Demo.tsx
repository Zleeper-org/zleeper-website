import React, { useRef, useState } from 'react';
import { CHANNELS, ChannelMark, Koala } from '../home/ui';
import { CTA, DEMO } from './copy';
import { FUNNEL_EVENTS, SIGNUP_URL, startSignup, track } from './track';
import { Icon, fill, idr } from './ui';

// Traveloka, tiket.com, Agoda, Booking.com, Airbnb
const DEMO_CHANNELS = [4, 6, 1, 0, 2].map((i) => CHANNELS[i]);
const ROOMS = DEMO.rooms.length;
const DAYS = DEMO.days.length;
const DELUXE = [0, 1];

interface Res { id: number; room: number; start: number; len: number; ch: number; fresh?: boolean }

const SEED: Res[] = [
  { id: 1, room: 2, start: 0, len: 2, ch: 2 },
  { id: 2, room: 0, start: 2, len: 3, ch: 0 },
  { id: 3, room: 3, start: 4, len: 3, ch: 3 },
];

const busy = (list: Res[], room: number, day: number) => list.some((r) => r.room === room && day >= r.start && day < r.start + r.len);

/** The first free slot, tonight first, so the channels' "rooms left tonight" visibly change. */
function nextSlot(list: Res[], closed: boolean) {
  for (let start = 0; start < DAYS; start++) {
    for (let room = 0; room < ROOMS; room++) {
      if (start === 0 && closed && DELUXE.includes(room)) continue;
      if (busy(list, room, start)) continue;
      let len = 1;
      while (len < 3 && start + len < DAYS && !busy(list, room, start + len)) len++;
      return { room, start, len: 1 + Math.floor(Math.random() * len) };
    }
  }
  return null;
}

export const Demo: React.FC = () => {
  const [res, setRes] = useState<Res[]>(SEED);
  const [rate, setRate] = useState(1450000);
  const [closed, setClosed] = useState(false);
  const [log, setLog] = useState<string[]>([]);
  const [pulse, setPulse] = useState(0);
  const [tip, setTip] = useState(0);
  const nextId = useRef(10);
  const actions = useRef(0);
  const lastAction = useRef('');

  const did = (action: string, line: string) => {
    actions.current += 1;
    track(FUNNEL_EVENTS.demoEngaged, { action }, 'demo');
    if (actions.current === 5) track(FUNNEL_EVENTS.demoEngaged, { action: 'five_actions' }, 'demo5');
    // Dragging the rate slider updates one line instead of filling the log.
    setLog((l) => (action === 'rate' && lastAction.current === 'rate' ? [line, ...l.slice(1)] : [line, ...l].slice(0, 4)));
    lastAction.current = action;
    setPulse((p) => p + 1);
    setTip((t) => Math.min(DEMO.zleepi.length - 1, Math.max(t, action === 'reservation' ? 1 : action === 'rate' ? 3 : 2)));
  };

  const addReservation = (ch: number) => {
    const slot = nextSlot(res, closed);
    if (!slot) { did('full', DEMO.logFull); return; }
    const r: Res = { id: nextId.current++, ch, fresh: true, ...slot };
    setRes((list) => [...list.map((x) => ({ ...x, fresh: false })), r]);
    did('reservation', fill(DEMO.logRes, { ch: DEMO_CHANNELS[ch].name, room: DEMO.rooms[r.room], n: r.len }));
  };

  const changeRate = (v: number) => {
    setRate(v);
    did('rate', fill(DEMO.logRate, { p: idr(v) }));
  };

  const toggleClosed = () => {
    setClosed((c) => !c);
    did('close', closed ? DEMO.logOpen : DEMO.logClose);
  };

  const reset = () => {
    setRes(SEED); setRate(1450000); setClosed(false); setLog([]); setTip(0);
  };

  const tonightFree = Array.from({ length: ROOMS }, (_, room) => room).filter(
    (room) => !busy(res, room, 0) && !(closed && DELUXE.includes(room)),
  ).length;

  return (
    <div className="grid lg:grid-cols-[1.35fr_1fr] gap-6">
      {/* Calendar */}
      <div className="bg-white rounded-3xl stk-lg overflow-hidden">
        <div className="flex items-center gap-2 px-4 sm:px-5 py-3 border-b-[3px] border-ink bg-[#eaf2ff]">
          <span className="w-3 h-3 rounded-full bg-zcoral border-2 border-ink" />
          <span className="w-3 h-3 rounded-full bg-zmoon border-2 border-ink" />
          <span className="w-3 h-3 rounded-full bg-zmint border-2 border-ink" />
          <span className="ml-2 font-display font-extrabold text-ink text-[14px]">Zleeper · Kalender</span>
          <button type="button" onClick={reset} className="ml-auto text-[12px] font-extrabold text-ink/70 hover:text-ink flex items-center gap-1">
            <Icon name="restart_alt" className="text-[16px]" /> {DEMO.reset}
          </button>
        </div>

        <div className="p-3 sm:p-5 overflow-x-auto">
          <div className="min-w-[520px]">
            <div className="grid grid-cols-[96px_repeat(7,1fr)] gap-1 text-[11px] font-extrabold text-ink/55 uppercase">
              <span />
              {DEMO.days.map((d, i) => (
                <span key={d} className={`text-center py-1 rounded-md ${i === 0 ? 'bg-zmoon text-ink' : ''}`}>{i === 0 ? 'Mlm ini' : d}</span>
              ))}
            </div>
            {DEMO.rooms.map((room, ri) => (
              <div key={room} className="relative grid grid-cols-[96px_repeat(7,1fr)] gap-1 mt-1 h-11">
                <span className="text-[12px] font-bold text-ink flex items-center">{room}</span>
                {Array.from({ length: DAYS }, (_, d) => (
                  <span
                    key={d}
                    className={`rounded-md border border-dashed border-ink/15 ${d === 0 && closed && DELUXE.includes(ri) ? 'bg-[repeating-linear-gradient(45deg,#ffd9d5,#ffd9d5_5px,#fff_5px,#fff_10px)]' : 'bg-[#f6fafd]'}`}
                  />
                ))}
                {res.filter((r) => r.room === ri).map((r) => {
                  const ch = DEMO_CHANNELS[r.ch];
                  return (
                    <span
                      key={r.id}
                      className={`absolute top-1 bottom-1 rounded-lg border-2 border-ink flex items-center gap-1.5 px-1.5 overflow-hidden ${r.fresh ? 'lp-drop' : ''}`}
                      style={{
                        left: `calc(96px + 4px + (100% - 96px - 4px) * ${r.start / DAYS})`,
                        width: `calc((100% - 96px - 4px) * ${r.len / DAYS} - 4px)`,
                        background: ch.bg,
                        color: ch.fg,
                        boxShadow: '2px 2px 0 #0a1f44',
                      }}
                    >
                      <ChannelMark ch={ch} className="w-5 h-5 rounded-md border border-ink/30" />
                      <span className="text-[11px] font-extrabold truncate">{ch.name}</span>
                    </span>
                  );
                })}
              </div>
            ))}
          </div>
        </div>

        {/* Controls */}
        <div className="border-t-[3px] border-ink p-4 sm:p-5 space-y-4 bg-[#fbfdff]">
          <div>
            <p className="text-[12px] font-extrabold uppercase tracking-wider text-ink/60 mb-2">{DEMO.newRes}</p>
            <div className="flex flex-wrap gap-2">
              {DEMO_CHANNELS.map((ch, i) => (
                <button
                  key={ch.id}
                  type="button"
                  onClick={() => addReservation(i)}
                  className="stk-btn rounded-xl bg-white pl-1.5 pr-3 py-1.5 flex items-center gap-2 text-[13px] font-extrabold text-ink"
                >
                  <ChannelMark ch={ch} className="w-6 h-6 rounded-md" />
                  {ch.name}
                </button>
              ))}
            </div>
          </div>
          <div className="grid sm:grid-cols-[1fr_auto] gap-4 items-end">
            <label className="block">
              <span className="flex justify-between text-[12px] font-extrabold uppercase tracking-wider text-ink/60">
                {DEMO.rateLabel} <span className="text-ink tabular-nums">{idr(rate)}</span>
              </span>
              <input
                type="range"
                min={900000}
                max={2500000}
                step={50000}
                value={rate}
                onChange={(e) => changeRate(Number(e.target.value))}
                className="mt-2 w-full accent-[#0058bc] cursor-pointer"
              />
            </label>
            <button
              type="button"
              onClick={toggleClosed}
              aria-pressed={closed}
              className={`stk-btn rounded-xl px-3 py-2 text-[13px] font-extrabold flex items-center gap-1.5 ${closed ? 'bg-zcoral text-white' : 'bg-white text-ink'}`}
            >
              <Icon name={closed ? 'lock_open' : 'block'} className="text-[18px]" />
              {closed ? DEMO.openRoom : DEMO.closeRoom}
            </button>
          </div>
        </div>
      </div>

      {/* Channels + Zleepi */}
      <div className="flex flex-col gap-5">
        <div className="bg-white rounded-3xl stk-lg p-4 sm:p-5">
          <p className="text-[12px] font-extrabold uppercase tracking-wider text-ink/60">{DEMO.channels} · Mlm ini</p>
          <ul className="mt-3 space-y-2">
            {DEMO_CHANNELS.map((ch, i) => {
              const deluxeOpen = !closed && DELUXE.some((r) => !busy(res, r, 0));
              return (
                <li
                  key={`${ch.id}-${pulse}`}
                  className="lp-flash flex items-center gap-3 rounded-xl border-2 border-ink/15 px-2.5 py-2"
                  style={{ animationDelay: `${i * 90}ms` }}
                >
                  <ChannelMark ch={ch} className="w-8 h-8 rounded-lg border-2 border-ink" />
                  <span className="font-bold text-ink text-[14px] flex-1 truncate">{ch.name}</span>
                  <span className={`text-[12px] font-extrabold rounded-md px-1.5 py-0.5 border-2 border-ink ${tonightFree ? 'bg-zmint/50 text-ink' : 'bg-zcoral text-white'}`}>
                    {tonightFree ? fill(DEMO.left, { n: tonightFree }) : DEMO.soldOut}
                  </span>
                  <span className="text-[13px] font-extrabold text-ink tabular-nums w-[92px] text-right">
                    {deluxeOpen ? idr(rate) : <span className="text-zcoral">{closed ? DEMO.closed : DEMO.soldOut}</span>}
                  </span>
                </li>
              );
            })}
          </ul>
          <div className="mt-4 rounded-xl bg-[#f6fafd] border-2 border-dashed border-ink/20 p-3 min-h-[84px]">
            <p className="text-[11px] font-extrabold uppercase tracking-wider text-ink/50">{DEMO.log}</p>
            {log.length ? (
              <ul className="mt-1 space-y-1">
                {log.map((l, i) => (
                  <li key={`${l}-${i}`} className={`text-[12.5px] font-semibold ${i === 0 ? 'text-ink' : 'text-ink/50'}`}>• {l}</li>
                ))}
              </ul>
            ) : (
              <p className="mt-1 text-[12.5px] font-semibold text-ink/55">{DEMO.empty}</p>
            )}
          </div>
        </div>

        <div className="flex items-end gap-3">
          <Koala mood={tip >= 1 ? 'wow' : 'happy'} className="w-14 h-14 shrink-0 animate-bob" />
          <div key={tip} className="lp-pop relative bg-white rounded-2xl rounded-bl-md border-[2.5px] border-ink px-4 py-3 text-[14px] font-semibold text-ink">
            {DEMO.zleepi[tip]}
          </div>
        </div>

        <div className="mt-auto">
          <a
            href={SIGNUP_URL}
            onClick={() => startSignup('demo', { demo_actions: actions.current })}
            className="stk-btn block text-center w-full py-3.5 bg-zblue text-white rounded-xl font-extrabold text-[16px]"
          >
            {CTA.trial}
          </a>
          <p className="mt-2 text-[12.5px] text-ink/60 font-semibold text-center">{DEMO.after}</p>
        </div>
      </div>
    </div>
  );
};
