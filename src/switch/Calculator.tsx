import React, { useMemo, useState } from 'react';
import { PRICES, getPricingDetails } from '../data/pricing';
import { CALC, CTA } from './copy';
import { FUNNEL_EVENTS, SIGNUP_URL, startSignup, track } from './track';
import { fill } from './ui';
import { idrFromUsd, rp, rpFromUsd } from './money';

const digits = (v: string) => Number(v.replace(/\D/g, '')) || 0;

export const Calculator: React.FC = () => {
  const [type, setType] = useState<'hotel' | 'villa'>('villa');
  const [rooms, setRooms] = useState(2);
  const [current, setCurrent] = useState('');

  const used = (field: string) => track(FUNNEL_EVENTS.calculatorUsed, { field }, 'calc');

  const p = PRICES[type];
  const d = getPricingDetails(type, rooms);
  const usd = d.monthlyTotal;
  // Sum of the rounded-down parts, so it matches the breakdown shown under it.
  const zIdr = idrFromUsd(p.base) + Math.max(0, rooms - p.baseRooms) * idrFromUsd(p.extra);
  const cur = digits(current);
  const save = cur - zIdr;
  const unit = type === 'hotel' ? 'kamar' : 'unit';
  const extraRooms = Math.max(0, rooms - p.baseRooms);

  const breakdown = useMemo(
    () =>
      extraRooms
        ? fill(CALC.breakdown, { base: rpFromUsd(p.base), baseRooms: p.baseRooms, extra: rpFromUsd(p.extra), extraRooms, unit })
        : fill(CALC.breakdownBase, { base: rpFromUsd(p.base), baseRooms: p.baseRooms, unit }),
    [extraRooms, p, unit],
  );

  return (
    <div className="grid lg:grid-cols-[1.1fr_1fr] gap-6 lg:gap-8 items-stretch">
      {/* Inputs */}
      <div className="bg-white rounded-3xl stk-lg p-5 sm:p-7 space-y-6">
        <fieldset>
          <legend className="text-[13px] font-extrabold text-ink/70 uppercase tracking-wider mb-2">{CALC.type}</legend>
          <div className="grid grid-cols-2 gap-2">
            {(['villa', 'hotel'] as const).map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => { setType(t); used('type'); }}
                aria-pressed={type === t}
                className={`rounded-xl px-3 py-2.5 text-[14px] font-extrabold border-[2.5px] border-ink transition ${
                  type === t ? 'bg-zblue text-white shadow-[3px_3px_0_#0a1f44]' : 'bg-white text-ink hover:bg-[#eaf2ff]'
                }`}
              >
                {t === 'hotel' ? CALC.hotel : CALC.villa}
              </button>
            ))}
          </div>
        </fieldset>

        <div>
          <div className="flex items-center justify-between mb-2">
            <label htmlFor="calc-rooms" className="text-[13px] font-extrabold text-ink/70 uppercase tracking-wider">
              {type === 'hotel' ? CALC.rooms : CALC.units}
            </label>
            <div className="flex items-center gap-1.5">
              <button type="button" aria-label="Kurangi" onClick={() => { setRooms((r) => Math.max(1, r - 1)); used('rooms'); }} className="w-8 h-8 rounded-lg stk-sm bg-white font-extrabold text-ink">−</button>
              <input
                id="calc-rooms"
                inputMode="numeric"
                value={rooms}
                onChange={(e) => { setRooms(Math.min(500, Math.max(1, digits(e.target.value)))); used('rooms'); }}
                className="w-16 text-center font-display font-extrabold text-[20px] text-ink rounded-lg stk-sm py-0.5"
              />
              <button type="button" aria-label="Tambah" onClick={() => { setRooms((r) => Math.min(500, r + 1)); used('rooms'); }} className="w-8 h-8 rounded-lg stk-sm bg-white font-extrabold text-ink">+</button>
            </div>
          </div>
          <input
            type="range"
            min={1}
            max={150}
            value={Math.min(rooms, 150)}
            onChange={(e) => { setRooms(Number(e.target.value)); used('rooms'); }}
            aria-label={type === 'hotel' ? CALC.rooms : CALC.units}
            className="w-full accent-[#0058bc] cursor-pointer h-2.5"
          />
        </div>

        <div>
          <div>
            <label htmlFor="calc-current" className="text-[13px] font-extrabold text-ink/70 uppercase tracking-wider">{CALC.current}</label>
            <div className="mt-2 flex items-center rounded-xl stk-sm bg-white overflow-hidden focus-within:ring-4 focus-within:ring-zblue/20">
              <span className="pl-3 pr-1 font-extrabold text-ink/50">Rp</span>
              <input
                id="calc-current"
                inputMode="numeric"
                placeholder="cth. 1.500.000"
                value={current}
                onChange={(e) => {
                  const n = digits(e.target.value);
                  setCurrent(n ? n.toLocaleString('id-ID') : '');
                  used('current');
                }}
                className="w-full py-2.5 pr-3 font-bold text-ink text-[16px] outline-none"
              />
            </div>
            <p className="mt-1.5 text-[12px] text-ink/55 font-medium">{CALC.currentHint}</p>
          </div>
        </div>
      </div>

      {/* Result */}
      <div className="relative bg-ink stars-bg text-white rounded-3xl stk-lg p-5 sm:p-7 flex flex-col" style={{ boxShadow: '7px 7px 0 #ffc83d' }}>
        <span className="text-[12px] font-extrabold uppercase tracking-wider text-white/60">{CALC.zleeper}</span>
        <div className="mt-1 flex items-baseline gap-2 flex-wrap">
          <span className="font-display font-extrabold text-[46px] sm:text-[58px] leading-none tabular-nums">{rp(zIdr)}</span>
          <span className="text-white/60 font-bold">/bulan</span>
        </div>
        <p className="mt-1 text-white/75 font-semibold text-[14px]">{breakdown}</p>
        <p className="mt-0.5 text-white/50 font-semibold text-[12px]">{fill(CALC.billedUsd, { usd })}</p>

        <div className="mt-5 rounded-2xl bg-white/10 border-2 border-white/15 p-4 min-h-[96px]">
          {cur > 0 ? (
            save > 0 ? (
              <div key={Math.round(save / 1000)} className="lp-pop">
                <span className="text-[12px] font-extrabold uppercase tracking-wider text-zmint">{CALC.save}</span>
                <p className="font-display font-extrabold text-[32px] sm:text-[38px] leading-tight text-zmint tabular-nums">{rp(save)}</p>
                <p className="text-white/70 text-[13px] font-semibold">{fill(CALC.saveYear, { x: rp(save * 12) })}</p>
              </div>
            ) : (
              <p className="text-white/85 text-[14px] font-semibold">{CALC.noSave}</p>
            )
          ) : (
            <p className="text-white/70 text-[14px] font-semibold">Isi tagihan Anda sekarang untuk melihat selisihnya.</p>
          )}
        </div>

        <p className="mt-4 text-[12px] font-extrabold uppercase tracking-wider text-white/60">{CALC.included}</p>
        <ul className="mt-2 grid grid-cols-2 gap-x-3 gap-y-1.5">
          {CALC.includedList.map((x) => (
            <li key={x} className="flex items-start gap-1.5 text-[13px] font-semibold text-white/85">
              <span className="material-symbols-outlined text-[16px] text-zmint mt-px">check_circle</span>
              {x}
            </li>
          ))}
        </ul>

        <div className="mt-auto pt-6">
          <a
            href={SIGNUP_URL}
            onClick={() => startSignup('calculator', { rooms, type, monthly_usd: usd })}
            className="stk-btn block text-center w-full py-3.5 bg-zmoon text-ink rounded-xl font-extrabold text-[16px]"
          >
            {CTA.trial}
          </a>
          <p className="mt-2 text-center text-[12.5px] text-white/65 font-semibold">{CALC.trialLine}</p>
          <p className="mt-2 text-center text-[11px] text-white/45 font-medium">{CALC.rateNote}</p>
        </div>
      </div>
    </div>
  );
};
