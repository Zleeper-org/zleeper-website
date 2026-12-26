// Pure helpers for the guest reservation page (no React, no network), so they can be
// unit-tested once the site has a test runner. The API checks everything again.

import type { Availability, PageSettings, PaymentMethod, RatePlanQuote, RoomAvailability } from './api';

/** Rooms one reservation can hold (same limit as the API). */
export const MAX_ROOMS = 5;
/** Guests per room the form offers (the API allows up to 10). */
export const MAX_GUESTS = 10;

/**
 * The page address in a path: "/reservation/villa-kayu" -> "villa-kayu".
 * "" for "/reservation" without one; null for any other page of the site.
 */
export function reservationSlug(pathname: string): string | null {
  const m = /^\/reservation(?:\/([^/]*))?\/?$/i.exec(pathname);
  if (!m) return null;
  const slug = decodeURIComponent(m[1] || '').toLowerCase();
  return /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug) ? slug : '';
}

const DAY = 86_400_000;
const parse = (d: string) => {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(d)) return NaN;
  const t = Date.parse(d + 'T00:00:00Z');
  return Number.isNaN(t) || new Date(t).toISOString().slice(0, 10) !== d ? NaN : t;
};
const iso = (t: number) => new Date(t).toISOString().slice(0, 10);

export const isDate = (d: string) => !Number.isNaN(parse(d));

/** "2027-01-30" + 3 days -> "2027-02-02". */
export const addDays = (date: string, days: number) => iso(parse(date) + days * DAY);

/** Nights between two days; 0 when the dates are missing or out of order. */
export const nightsBetween = (checkIn: string, checkOut: string) => {
  const n = Math.round((parse(checkOut) - parse(checkIn)) / DAY);
  return Number.isFinite(n) && n > 0 ? n : 0;
};

/** Last day a stay can start: the reservation window in months from today. */
export const lastCheckIn = (today: string, windowMonths: number) => {
  const d = new Date(parse(today));
  d.setUTCMonth(d.getUTCMonth() + Math.max(1, windowMonths || 12));
  return iso(d.getTime());
};

/** The stay the page opens with: tomorrow, for the shortest stay allowed. */
export const defaultStay = (today: string, rules: PageSettings['rules']) => {
  const checkIn = addDays(today, 1);
  return { checkIn, checkOut: addDays(checkIn, Math.max(1, rules.min_nights || 1)) };
};

export type StayProblem = '' | 'invalid_dates' | 'past' | 'too_far' | 'min_nights' | 'max_nights';

/**
 * A first check of the dates in the browser, so the guest hears about a problem
 * before asking for prices. Same-day cut-off is left to the API (it knows the hotel's clock).
 */
export function checkStay(checkIn: string, checkOut: string, today: string, rules: PageSettings['rules']): StayProblem {
  if (!isDate(checkIn) || !isDate(checkOut)) return 'invalid_dates';
  const nights = nightsBetween(checkIn, checkOut);
  if (nights < 1) return 'invalid_dates';
  if (checkIn < today) return 'past';
  if (checkIn > lastCheckIn(today, rules.booking_window_months)) return 'too_far';
  if (nights < Math.max(1, rules.min_nights || 1)) return 'min_nights';
  if (rules.max_nights && nights > rules.max_nights) return 'max_nights';
  return '';
}

export interface GuestForm {
  first_name: string;
  last_name: string;
  email: string;
  phone: string;
  special_request: string;
  payment_method: PaymentMethod | '';
}

export type GuestField = keyof GuestForm;

const NAME_BLOCKED = /[<>{}[\]\\/@:;=]|https?|www\./i;
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE = /^\+?[0-9 ()\-.]{6,25}$/;

/** Problems with the guest's details, by field (empty when the form can be sent). */
export function validateGuest(form: GuestForm, payments: PaymentMethod[]): Partial<Record<GuestField, string>> {
  const errors: Partial<Record<GuestField, string>> = {};
  const first = form.first_name.trim();
  if (!first) errors.first_name = 'required';
  else if (first.length > 60 || NAME_BLOCKED.test(first)) errors.first_name = 'invalid';
  if (form.last_name.trim().length > 60 || NAME_BLOCKED.test(form.last_name)) errors.last_name = 'invalid';
  const email = form.email.trim();
  if (!email) errors.email = 'required';
  else if (email.length > 254 || !EMAIL.test(email)) errors.email = 'invalid';
  const phone = form.phone.trim();
  if (!phone) errors.phone = 'required';
  else if (!PHONE.test(phone) || (phone.match(/\d/g) || []).length < 6) errors.phone = 'invalid';
  if (!form.payment_method || !payments.includes(form.payment_method)) errors.payment_method = 'required';
  if (form.special_request.length > 1000 || (form.special_request.toLowerCase().match(/http/g) || []).length > 2) {
    errors.special_request = 'invalid';
  }
  return errors;
}

/** Rooms chosen, by room type id. */
export type Selection = Record<string, number>;

/** The rate plan chosen on each room card, by room type id ('' or missing: the first plan). */
export type PlanChoice = Record<string, string>;

export const selectedCount = (sel: Selection) => Object.values(sel).reduce((a, b) => a + b, 0);

const roomOf = (availability: Availability | null, roomTypeId: string) =>
  availability?.rooms.find((r) => r.room_type_id === roomTypeId);

/**
 * The plans a guest can choose for a room. Older APIs send only `quote`: that becomes one plan
 * with no id (the room's usual price).
 */
export function plansOf(room: RoomAvailability | null | undefined): RatePlanQuote[] {
  if (!room) return [];
  if (room.rate_plans) return room.rate_plans;
  return room.quote ? [{ ...room.quote, id: '', name: '', meal_plan: '', average_nightly: room.average_nightly }] : [];
}

/** The chosen plan when it is still offered for these dates, else the first one (Room only). */
export function chosenPlan(room: RoomAvailability | null | undefined, planId: string | undefined): RatePlanQuote | null {
  const plans = plansOf(room);
  return plans.find((p) => p.id === planId) ?? plans[0] ?? null;
}

/** Whether the room can be reserved for this stay at all. */
const sellable = (room: RoomAvailability | undefined) => !!room && !room.problem && plansOf(room).length > 0;

/** Whether the guest can add one more of a room type. */
export function canAdd(sel: Selection, roomTypeId: string, availability: Availability | null): boolean {
  const room = roomOf(availability, roomTypeId);
  if (!sellable(room)) return false;
  return (sel[roomTypeId] || 0) < room!.available_units && selectedCount(sel) < MAX_ROOMS;
}

/** Changes the count of a room type, keeping it between 0 and what's free. */
export function setCount(sel: Selection, roomTypeId: string, count: number, availability: Availability | null): Selection {
  const room = roomOf(availability, roomTypeId);
  const others = selectedCount(sel) - (sel[roomTypeId] || 0);
  const max = sellable(room) ? Math.min(room!.available_units, MAX_ROOMS - others) : 0;
  const next = { ...sel };
  const n = Math.max(0, Math.min(max, Math.floor(count)));
  if (n > 0) next[roomTypeId] = n;
  else delete next[roomTypeId];
  return next;
}

/** Drops rooms that are no longer free after new dates or guests. */
export function fitSelection(sel: Selection, availability: Availability | null): Selection {
  let next: Selection = {};
  for (const [id, n] of Object.entries(sel)) next = setCount(next, id, n, availability);
  return next;
}

/** Forgets plan choices that are no longer offered (closed on the new dates). */
export function fitPlans(plans: PlanChoice, availability: Availability | null): PlanChoice {
  const next: PlanChoice = {};
  for (const [roomTypeId, planId] of Object.entries(plans)) {
    if (plansOf(roomOf(availability, roomTypeId)).some((p) => p.id === planId)) next[roomTypeId] = planId;
  }
  return next;
}

/** Price of the chosen rooms on their plans for the stay, as the API will charge it. */
export function selectionTotals(sel: Selection, availability: Availability | null, plans: PlanChoice = {}) {
  const t = { subtotal: 0, discount: 0, tax: 0, total: 0 };
  for (const [id, n] of Object.entries(sel)) {
    const q = chosenPlan(roomOf(availability, id), plans[id]);
    if (!q) continue;
    t.subtotal += q.subtotal * n;
    t.discount += q.discount * n;
    t.tax += q.tax * n;
    t.total += q.total * n;
  }
  const r = (v: number) => Math.round(v * 100) / 100;
  return { subtotal: r(t.subtotal), discount: r(t.discount), tax: r(t.tax), total: r(t.total) };
}

/** The rooms part of the reservation request: one entry per room, on its chosen plan. */
export const selectionRooms = (
  sel: Selection,
  adults: number,
  children: number,
  availability: Availability | null = null,
  plans: PlanChoice = {},
) =>
  Object.entries(sel).flatMap(([room_type_id, n]) => {
    const rate_plan_id = chosenPlan(roomOf(availability, room_type_id), plans[room_type_id])?.id ?? '';
    return Array.from({ length: n }, () => ({ room_type_id, rate_plan_id, adults, children }));
  });

/** "2 × Deluxe · Bed & breakfast" lines for the summary. */
export const selectionLines = (
  sel: Selection,
  names: Record<string, string>,
  availability: Availability | null,
  plans: PlanChoice = {},
) =>
  Object.entries(sel).map(([id, n]) => {
    const plan = chosenPlan(roomOf(availability, id), plans[id]);
    const label = plansOf(roomOf(availability, id)).length > 1 && plan?.name ? ` · ${plan.name}` : '';
    return `${n} × ${names[id] ?? ''}${label}`;
  });

const ZERO_DECIMALS = new Set(['IDR', 'JPY', 'KRW', 'VND', 'CLP', 'ISK', 'HUF', 'TWD']);

/** "Rp1.250.000" / "$1,250.50", in the hotel's currency. */
export function formatMoney(amount: number, currency: string, lang: 'en' | 'id'): string {
  const code = (currency || '').toUpperCase();
  const digits = ZERO_DECIMALS.has(code) ? 0 : 2;
  try {
    return new Intl.NumberFormat(lang === 'id' ? 'id-ID' : 'en-US', {
      style: 'currency',
      currency: code,
      minimumFractionDigits: digits === 0 ? 0 : Number.isInteger(amount) ? 0 : 2,
      maximumFractionDigits: digits,
    }).format(amount);
  } catch {
    return `${code} ${amount.toLocaleString(lang === 'id' ? 'id-ID' : 'en-US', { maximumFractionDigits: digits })}`.trim();
  }
}

/** "Sat, 2 Jan 2027". */
export const formatDate = (date: string, lang: 'en' | 'id') =>
  isDate(date)
    ? new Intl.DateTimeFormat(lang === 'id' ? 'id-ID' : 'en-GB', {
        weekday: 'short',
        day: 'numeric',
        month: 'short',
        year: 'numeric',
        timeZone: 'UTC',
      }).format(new Date(parse(date)))
    : date;

/** A map search for the property: its pin when known, else its address. */
export function mapsUrl(p: { name: string; address: string; city: string; coordinates: { lat: number; lng: number } | null }) {
  const q = p.coordinates ? `${p.coordinates.lat},${p.coordinates.lng}` : [p.name, p.address, p.city].filter(Boolean).join(', ');
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;
}

/** A readable text colour on the hotel's brand colour. */
export function textOn(hex: string): '#ffffff' | '#0a1f44' {
  const m = /^#?([0-9a-f]{6})$/i.exec(hex || '');
  if (!m) return '#ffffff';
  const n = parseInt(m[1], 16);
  const [r, g, b] = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((c) => {
    const s = c / 255;
    return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  });
  const lum = 0.2126 * r + 0.7152 * g + 0.0722 * b;
  return lum > 0.45 ? '#0a1f44' : '#ffffff';
}

/** The brand colour, or Zleeper blue when it isn't a usable hex colour. */
export const brandColor = (hex: string) => (/^#[0-9a-f]{6}$/i.test(hex || '') ? hex : '#0058bc');
