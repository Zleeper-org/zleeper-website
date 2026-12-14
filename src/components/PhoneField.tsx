import React, { useEffect, useMemo, useRef, useState } from 'react';
import { COUNTRIES, COUNTRY_BY_ISO } from '../data/countries';

interface PhoneFieldProps {
  country: string;
  onCountry: (iso: string) => void;
  value: string;
  onChange: (v: string) => void;
  placeholder: string;
  searchLabel: string;
  emptyLabel: string;
  countryLabel: string;
  invalid?: boolean;
  fieldClass: string;
}

/** Flag + calling-code picker joined to a phone input. */
export const PhoneField: React.FC<PhoneFieldProps> = ({
  country, onCountry, value, onChange, placeholder, searchLabel, emptyLabel, countryLabel, invalid, fieldClass,
}) => {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [active, setActive] = useState(0);
  const wrapRef = useRef<HTMLDivElement>(null);
  const searchRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const phoneRef = useRef<HTMLInputElement>(null);
  const current = COUNTRY_BY_ISO[country] || COUNTRY_BY_ISO.ID;

  const matches = useMemo(() => {
    const q = query.trim().toLowerCase().replace(/^\+/, '');
    if (!q) return COUNTRIES;
    return COUNTRIES.filter(
      (c) => c.name.toLowerCase().includes(q) || c.iso.toLowerCase() === q || c.dial.startsWith(q),
    );
  }, [query]);

  // Close when clicking outside.
  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (!wrapRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('mousedown', onDown);
    return () => document.removeEventListener('mousedown', onDown);
  }, [open]);

  // On open: clear the search, highlight the current country, focus search.
  useEffect(() => {
    if (!open) return;
    setQuery('');
    setActive(Math.max(0, COUNTRIES.findIndex((c) => c.iso === current.iso)));
    requestAnimationFrame(() => searchRef.current?.focus({ preventScroll: true }));
  }, [open]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    listRef.current?.querySelector<HTMLElement>(`[data-i="${active}"]`)?.scrollIntoView({ block: 'nearest' });
  }, [active, open]);

  const choose = (iso: string) => {
    onCountry(iso);
    setOpen(false);
    requestAnimationFrame(() => phoneRef.current?.focus());
  };

  const onSearchKey = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') { e.preventDefault(); setActive((i) => Math.min(matches.length - 1, i + 1)); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); setActive((i) => Math.max(0, i - 1)); }
    else if (e.key === 'Enter') { e.preventDefault(); if (matches[active]) choose(matches[active].iso); }
    else if (e.key === 'Escape') { e.preventDefault(); setOpen(false); }
  };

  return (
    <div ref={wrapRef} className="relative mt-2">
      <div className="flex gap-2">
        <button
          type="button"
          id="signup-country"
          aria-label={`${countryLabel}: ${current.name} +${current.dial}`}
          aria-haspopup="listbox"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className={`${fieldClass} !w-auto shrink-0 !px-3 flex items-center gap-1.5 ${invalid ? '!border-zcoral' : ''}`}
        >
          <span className="text-[20px] leading-none">{current.flag}</span>
          <span className="tabular-nums">+{current.dial}</span>
          <span className="material-symbols-outlined text-[18px] text-ink/50">expand_more</span>
        </button>
        <input
          ref={phoneRef}
          id="signup-phone"
          type="tel"
          inputMode="tel"
          autoComplete="tel-national"
          value={value}
          onChange={(e) => onChange(e.target.value.replace(/[^\d\s\-+()]/g, '').slice(0, 20))}
          placeholder={placeholder}
          className={`${fieldClass} min-w-0 ${invalid ? '!border-zcoral' : ''}`}
        />
      </div>

      {open && (
        <div className="absolute z-30 left-0 right-0 mt-2 bg-white border-[2.5px] border-ink rounded-xl stk overflow-hidden">
          <div className="p-2 border-b-2 border-ink/10">
            <input
              ref={searchRef}
              id="signup-country-search"
              type="text"
              value={query}
              onChange={(e) => { setQuery(e.target.value); setActive(0); }}
              onKeyDown={onSearchKey}
              placeholder={searchLabel}
              aria-label={searchLabel}
              className="w-full px-3 py-2.5 rounded-lg border-2 border-ink/20 focus:border-ink text-[15px] font-semibold outline-none"
            />
          </div>
          <ul ref={listRef} role="listbox" aria-label={countryLabel} className="max-h-64 overflow-y-auto py-1">
            {matches.length === 0 && <li className="px-4 py-3 text-[14px] font-semibold text-ink/50">{emptyLabel}</li>}
            {matches.map((c, i) => (
              <li
                key={c.iso}
                data-i={i}
                role="option"
                aria-selected={c.iso === current.iso}
                onMouseEnter={() => setActive(i)}
                onMouseDown={(e) => { e.preventDefault(); choose(c.iso); }}
                className={`px-4 py-2.5 flex items-center gap-3 cursor-pointer text-[15px] font-semibold text-ink ${
                  i === active ? 'bg-zmoon/40' : ''
                }`}
              >
                <span className="text-[20px] leading-none">{c.flag}</span>
                <span className="flex-1 truncate">{c.name}</span>
                <span className="text-ink/55 tabular-nums">+{c.dial}</span>
                {c.iso === current.iso && <span className="material-symbols-outlined text-[18px] text-zblue">check</span>}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};
