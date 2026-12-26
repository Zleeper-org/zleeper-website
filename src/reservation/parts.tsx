import React, { useState } from 'react';
import { BedDouble, Check, ChevronLeft, ChevronRight, Copy as CopyIcon, Coffee, Minus, Plus, Users } from 'lucide-react';
import type { PageRoomType, RoomAvailability } from './api';
import type { Copy } from './copy';
import { chosenPlan, formatMoney, plansOf } from './logic';

type Lang = 'en' | 'id';

/** A − n + control for guests and rooms. Buttons are 44px for thumbs. */
export const Stepper: React.FC<{
  label: string;
  value: number;
  min: number;
  max: number;
  onChange: (n: number) => void;
  decLabel: string;
  incLabel: string;
}> = ({ label, value, min, max, onChange, decLabel, incLabel }) => (
  <div className="flex items-center gap-2" role="group" aria-label={label}>
    <button
      type="button"
      className="flex h-11 w-11 items-center justify-center rounded-xl border border-ink/15 text-ink transition hover:bg-ink/5 disabled:opacity-30"
      onClick={() => onChange(value - 1)}
      disabled={value <= min}
      aria-label={decLabel}
    >
      <Minus className="h-4 w-4" />
    </button>
    <span className="min-w-[2ch] text-center text-[17px] font-bold text-ink tabular-nums" aria-live="polite">
      {value}
    </span>
    <button
      type="button"
      className="flex h-11 w-11 items-center justify-center rounded-xl border border-ink/15 text-ink transition hover:bg-ink/5 disabled:opacity-30"
      onClick={() => onChange(value + 1)}
      disabled={value >= max}
      aria-label={incLabel}
    >
      <Plus className="h-4 w-4" />
    </button>
  </div>
);

/** Photos with previous / next and a counter. */
export const PhotoSlider: React.FC<{ photos: string[]; alt: string; copy: Copy; className?: string }> = ({
  photos,
  alt,
  copy,
  className = '',
}) => {
  const [i, setI] = useState(0);
  if (!photos.length) {
    return (
      <div className={`flex items-center justify-center bg-ink/5 text-ink/30 ${className}`}>
        <BedDouble className="h-10 w-10" />
      </div>
    );
  }
  const step = (d: number) => setI((v) => (v + d + photos.length) % photos.length);
  return (
    <div className={`group relative overflow-hidden bg-ink/5 ${className}`} aria-label={copy.room.photos(alt)}>
      <img src={photos[i]} alt={alt} loading="lazy" decoding="async" className="h-full w-full object-cover" />
      {photos.length > 1 && (
        <>
          <button
            type="button"
            onClick={() => step(-1)}
            aria-label={copy.room.prev}
            className="absolute left-2 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-ink shadow transition sm:opacity-0 sm:group-hover:opacity-100 focus-visible:opacity-100"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={() => step(1)}
            aria-label={copy.room.next}
            className="absolute right-2 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-ink shadow transition sm:opacity-0 sm:group-hover:opacity-100 focus-visible:opacity-100"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
          <span className="absolute bottom-2 left-2 rounded-full bg-black/55 px-2 py-0.5 text-[11px] font-semibold text-white">
            {i + 1}/{photos.length}
          </span>
        </>
      )}
    </div>
  );
};

/** One room type: photos, who it sleeps, the price for the chosen stay and how many to reserve. */
export const RoomCard: React.FC<{
  room: PageRoomType;
  availability: RoomAvailability | null;
  nights: number;
  currency: string;
  lang: Lang;
  copy: Copy;
  count: number;
  canAdd: boolean;
  loading: boolean;
  onCount: (n: number) => void;
  /** The chosen rate plan ('' = the first one). */
  planId: string;
  onPlan: (id: string) => void;
}> = ({ room, availability, nights, currency, lang, copy, count, canAdd, loading, onCount, planId, onPlan }) => {
  const money = (v: number) => formatMoney(v, currency, lang);
  const open = !!availability && !availability.problem;
  const plans = open ? plansOf(availability) : [];
  const plan = open ? chosenPlan(availability, planId) : null;
  const quote = plan;
  const discounted = quote && quote.discount > 0;
  // Nightly price before tax: after the discount, and before it for the crossed-out price.
  const n = Math.max(nights, 1);
  const nightlyBefore = quote ? quote.subtotal / n : 0;
  const nightlyNow = quote ? (quote.subtotal - quote.discount) / n : 0;
  return (
    <article
      className={`flex flex-col overflow-hidden rounded-3xl border bg-white transition ${
        count ? 'border-[var(--brand)] shadow-[0_0_0_2px_var(--brand)]' : 'border-ink/10 shadow-sm hover:shadow-md'
      }`}
    >
      <PhotoSlider photos={room.photos} alt={room.name} copy={copy} className="aspect-[4/3]" />
      <div className="flex flex-1 flex-col gap-4 p-5">
        <div>
          <h3 className="font-heading text-[19px] font-extrabold leading-tight text-ink">{room.name}</h3>
          <p className="mt-1.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-[13px] text-ink/60">
            <span className="inline-flex items-center gap-1.5">
              <Users className="h-4 w-4" />
              {copy.room.sleeps(room.max_adults, room.max_children)}
            </span>
            {room.bed && (
              <span className="inline-flex items-center gap-1.5">
                <BedDouble className="h-4 w-4" />
                {room.bed}
              </span>
            )}
          </p>
          {room.facilities.length > 0 && (
            <p className="mt-2 line-clamp-2 text-[13px] text-ink/50">{room.facilities.slice(0, 6).join(' · ')}</p>
          )}
        </div>

        <div className="mt-auto flex flex-col gap-3">
          {loading ? (
            <div className="h-12 animate-pulse rounded-xl bg-ink/5" />
          ) : quote ? (
            <div>
              {discounted && <p className="text-[13px] text-ink/40 line-through">{money(nightlyBefore)}</p>}
              <p className="text-ink">
                <span className="font-heading text-[22px] font-extrabold">{money(nightlyNow)}</span>{' '}
                <span className="text-[13px] text-ink/50">{copy.room.perNight}</span>
              </p>
              <p className="text-[12px] text-ink/50">
                {money(quote.total)} {copy.room.totalFor(nights)}
                {quote.tax > 0 ? ` · ${copy.room.taxesIncluded}` : ''}
              </p>
              {availability!.available_units <= 3 && (
                <p className="mt-1 text-[12px] font-bold text-zcoral">{copy.room.left(availability!.available_units)}</p>
              )}
            </div>
          ) : availability?.problem ? (
            <p className="rounded-xl bg-ink/5 px-3 py-2.5 text-[13px] font-semibold text-ink/60">
              {copy.room.problem[availability.problem] ?? copy.room.problem.no_rate}
            </p>
          ) : room.from_price > 0 ? (
            <p className="text-ink">
              <span className="text-[13px] text-ink/50">{copy.room.from} </span>
              <span className="font-heading text-[20px] font-extrabold">{money(room.from_price)}</span>{' '}
              <span className="text-[13px] text-ink/50">{copy.room.perNight}</span>
            </p>
          ) : null}

          {quote && plans.length > 1 && (
            <fieldset className="flex flex-col gap-2">
              <legend className="mb-2 text-[13px] font-bold text-ink">{copy.room.ratePlans}</legend>
              {plans.map((p) => {
                const on = p.id === plan!.id;
                return (
                  <label
                    key={p.id || 'default'}
                    className={`flex min-h-12 cursor-pointer items-center gap-3 rounded-xl border px-3 py-2.5 transition ${
                      on ? 'border-[var(--brand)] bg-[var(--brand-soft)]' : 'border-ink/15 hover:border-ink/30'
                    }`}
                  >
                    <input
                      type="radio"
                      name={`plan-${room.id}`}
                      value={p.id}
                      checked={on}
                      onChange={() => onPlan(p.id)}
                      className="h-4 w-4 shrink-0 accent-[var(--brand)]"
                    />
                    <span className="flex min-w-0 flex-1 flex-col">
                      <span className="text-[14px] font-bold leading-snug text-ink">{p.name || copy.room.standardRate}</span>
                      {p.meal_plan && p.meal_plan !== p.name && (
                        <span className="inline-flex items-center gap-1 text-[12px] text-ink/50">
                          <Coffee className="h-3.5 w-3.5" />
                          {p.meal_plan}
                        </span>
                      )}
                    </span>
                    <span className="shrink-0 text-right">
                      <span className="block text-[14px] font-bold text-ink tabular-nums">{money(p.total)}</span>
                      <span className="block text-[11px] text-ink/50">{copy.room.perStay(nights)}</span>
                    </span>
                  </label>
                );
              })}
            </fieldset>
          )}

          {quote &&
            (count === 0 ? (
              <button
                type="button"
                onClick={() => onCount(1)}
                disabled={!canAdd}
                className="h-12 w-full rounded-xl bg-[var(--brand)] text-[15px] font-bold text-[var(--on-brand)] transition hover:brightness-110 disabled:opacity-40"
              >
                {copy.room.select}
              </button>
            ) : (
              <div className="flex items-center justify-between gap-3 rounded-xl bg-[var(--brand-soft)] px-2 py-1.5">
                <span className="inline-flex items-center gap-1.5 pl-2 text-[14px] font-bold text-ink">
                  <Check className="h-4 w-4" />
                  {copy.room.selected(count)}
                </span>
                <Stepper
                  label={room.name}
                  value={count}
                  min={0}
                  max={canAdd ? count + 1 : count}
                  onChange={onCount}
                  decLabel={copy.room.remove}
                  incLabel={copy.room.add}
                />
              </div>
            ))}
        </div>
      </div>
    </article>
  );
};

/** A label above an input, with its error underneath. */
export const Field: React.FC<{
  id: string;
  label: string;
  hint?: string;
  error?: string;
  children: React.ReactNode;
  className?: string;
}> = ({ id, label, hint, error, children, className = '' }) => (
  <div className={`flex flex-col gap-1.5 ${className}`}>
    <label htmlFor={id} className="text-[13px] font-bold text-ink">
      {label}
      {hint && <span className="font-normal text-ink/40"> ({hint})</span>}
    </label>
    {children}
    {error && (
      <p id={`${id}-error`} className="text-[12px] font-semibold text-error">
        {error}
      </p>
    )}
  </div>
);

export const inputClass = (error?: string) =>
  `h-12 w-full rounded-xl border bg-white px-3.5 text-[16px] text-ink outline-none transition placeholder:text-ink/30 focus:border-[var(--brand)] focus:ring-2 focus:ring-[var(--brand-soft)] ${
    error ? 'border-error' : 'border-ink/15'
  }`;

/** A value the guest may want to paste into their banking app. */
export const CopyRow: React.FC<{ label: string; value: string; copy: Copy; strong?: boolean }> = ({
  label,
  value,
  copy,
  strong,
}) => {
  const [copied, setCopied] = useState(false);
  const doCopy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard blocked: the value stays on screen to copy by hand.
    }
  };
  return (
    <div className="flex items-center justify-between gap-3 border-b border-ink/10 py-3 last:border-0">
      <div className="min-w-0">
        <p className="text-[12px] text-ink/50">{label}</p>
        <p className={`break-all text-ink ${strong ? 'font-heading text-[20px] font-extrabold' : 'text-[15px] font-bold'}`}>
          {value}
        </p>
      </div>
      <button
        type="button"
        onClick={doCopy}
        className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-lg border border-ink/15 px-3 text-[13px] font-bold text-ink hover:bg-ink/5"
      >
        {copied ? <Check className="h-4 w-4" /> : <CopyIcon className="h-4 w-4" />}
        {copied ? copy.done.copied : copy.done.copy}
      </button>
    </div>
  );
};
