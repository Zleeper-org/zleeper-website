import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  AtSign,
  CalendarDays,
  Clock,
  Landmark,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
  Sparkles,
  Tag,
  Wallet,
} from 'lucide-react';
import {
  ApiError,
  fetchAvailability,
  fetchPage,
  sendReservation,
  type Availability,
  type PaymentMethod,
  type PublicPage,
  type ReservationResult,
} from './api';
import { COPY } from './copy';
import {
  brandColor,
  canAdd,
  checkStay,
  defaultStay,
  fitPlans,
  fitSelection,
  formatDate,
  formatMoney,
  lastCheckIn,
  mapsUrl,
  MAX_GUESTS,
  MAX_ROOMS,
  nightsBetween,
  addDays,
  selectedCount,
  selectionLines,
  selectionRooms,
  selectionTotals,
  setCount,
  textOn,
  validateGuest,
  type GuestField,
  type GuestForm,
  type PlanChoice,
  type Selection,
} from './logic';
import { CopyRow, Field, inputClass, PhotoSlider, RoomCard, Stepper } from './parts';

type Lang = 'en' | 'id';
type Status = 'loading' | 'notfound' | 'error' | 'ready';
type Step = 'rooms' | 'details' | 'done';

// The API refuses forms sent within seconds of opening the page (bots); people never notice.
const MIN_FILL_MS = 4500;

const emptyForm: GuestForm = {
  first_name: '',
  last_name: '',
  email: '',
  phone: '',
  special_request: '',
  payment_method: '',
};

const STAY_CODES = new Set(['invalid_dates', 'past', 'same_day_closed', 'too_far', 'min_nights', 'max_nights']);
const ROOM_CODES = new Set([
  'room_type',
  'rate_plan',
  'rate_plan_closed',
  'min_stay',
  'max_stay',
  'too_many_guests',
  'stop_sell',
  'no_rate',
  'sold_out',
  'not_created',
  'unavailable',
]);
const FIELD_CODES: Record<string, GuestField> = {
  first_name: 'first_name',
  email: 'email',
  phone: 'phone',
  payment_method: 'payment_method',
  special_request: 'special_request',
};

function setMeta(name: string, content: string, attr: 'name' | 'property' = 'name') {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${name}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, name);
    document.head.appendChild(el);
  }
  el.content = content;
}

/** A hotel's own reservation page: zleeperglobal.com/reservation/<slug>. */
export function ReservationPage({ slug }: { slug: string }) {
  const [status, setStatus] = useState<Status>(slug ? 'loading' : 'notfound');
  const [data, setData] = useState<PublicPage | null>(null);
  const [lang, setLang] = useState<Lang>('en');
  const tokenAt = useRef(0);

  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(0);
  const [availability, setAvailability] = useState<Availability | null>(null);
  const [availLoading, setAvailLoading] = useState(false);
  const availRequest = useRef(0);

  const [selection, setSelection] = useState<Selection>({});
  const [plans, setPlans] = useState<PlanChoice>({});
  const [step, setStep] = useState<Step>('rooms');
  const [form, setForm] = useState<GuestForm>(emptyForm);
  const [honeypot, setHoneypot] = useState('');
  const [errors, setErrors] = useState<Partial<Record<GuestField, string>>>({});
  const [notice, setNotice] = useState('');
  const [sending, setSending] = useState(false);
  const [result, setResult] = useState<ReservationResult | null>(null);

  const copy = COPY[lang];
  const page = data?.page;
  const property = data?.property;
  const brand = brandColor(page?.brand_color || '');
  const name = property?.name || '';
  const currency = availability?.currency || property?.currency || '';
  const money = (v: number) => formatMoney(v, currency, lang);

  // Page data and a fresh form token.
  const loadPage = useCallback(async () => {
    const d = await fetchPage(slug);
    tokenAt.current = Date.now();
    return d;
  }, [slug]);

  useEffect(() => {
    if (!slug) return;
    let alive = true;
    loadPage()
      .then((d) => {
        if (!alive) return;
        setData(d);
        setLang(d.page.language === 'id' ? 'id' : 'en');
        const stay = defaultStay(d.today, d.page.rules);
        setCheckIn(stay.checkIn);
        setCheckOut(stay.checkOut);
        if (d.page.payments.length === 1) setForm((f) => ({ ...f, payment_method: d.page.payments[0] }));
        setStatus('ready');
      })
      .catch((e) => alive && setStatus(e instanceof ApiError && e.status === 404 ? 'notfound' : 'error'));
    return () => {
      alive = false;
    };
  }, [slug, loadPage]);

  // Title, description and colours for search engines and link previews.
  useEffect(() => {
    document.documentElement.lang = lang;
    if (status === 'notfound') {
      document.title = copy.notFound.title;
      setMeta('robots', 'noindex');
      return;
    }
    if (!data) return;
    const title = copy.seo.title(name);
    const description = (page?.subheadline || page?.description || copy.seo.description(name, property?.city || '')).slice(0, 160);
    document.title = title;
    setMeta('description', description);
    setMeta('theme-color', brand);
    setMeta('og:title', title, 'property');
    setMeta('og:description', description, 'property');
    setMeta('og:url', `https://zleeperglobal.com/reservation/${slug}`, 'property');
    if (page?.cover_url) setMeta('og:image', page.cover_url, 'property');
    const canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (canonical) canonical.href = `https://zleeperglobal.com/reservation/${slug}`;
  }, [status, data, lang, copy, name, page, property, brand, slug]);

  const stayProblem = data && checkIn && checkOut ? checkStay(checkIn, checkOut, data.today, page!.rules) : '';
  const nights = nightsBetween(checkIn, checkOut);

  // Live prices whenever the stay or guests change.
  useEffect(() => {
    if (status !== 'ready' || !checkIn || !checkOut || stayProblem) {
      availRequest.current++;
      setAvailability(null);
      setAvailLoading(false);
      return;
    }
    const id = ++availRequest.current;
    setAvailLoading(true);
    const timer = setTimeout(() => {
      fetchAvailability(slug, { checkIn, checkOut, adults, children })
        .then((a) => {
          if (id !== availRequest.current) return;
          setAvailability(a);
          setSelection((sel) => fitSelection(sel, a));
          setPlans((p) => fitPlans(p, a));
        })
        .catch(() => id === availRequest.current && setAvailability(null))
        .finally(() => id === availRequest.current && setAvailLoading(false));
    }, 250);
    return () => clearTimeout(timer);
  }, [status, slug, checkIn, checkOut, adults, children, stayProblem]);

  const refreshAvailability = async () => {
    const a = await fetchAvailability(slug, { checkIn, checkOut, adults, children }).catch(() => null);
    setAvailability(a);
    setSelection((sel) => fitSelection(sel, a));
    setPlans((p) => fitPlans(p, a));
    return a;
  };

  const roomTypes = data?.room_types ?? [];
  const totals = useMemo(() => selectionTotals(selection, availability, plans), [selection, availability, plans]);
  const count = selectedCount(selection);
  const serverStayProblem = availability?.stay_problem || '';
  const shownStayProblem = stayProblem || serverStayProblem;

  const stayMessage = (code: string) => {
    if (code === 'min_nights') return copy.stay.min_nights(page?.rules.min_nights || 1);
    if (code === 'max_nights') return copy.stay.max_nights(page?.rules.max_nights || 30);
    const m = copy.stay[code as 'past'];
    return typeof m === 'string' ? m : copy.stay.invalid_dates;
  };

  const scrollTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });

  const onCheckIn = (v: string) => {
    setCheckIn(v);
    const minN = Math.max(1, page?.rules.min_nights || 1);
    if (v && (!checkOut || nightsBetween(v, checkOut) < minN)) setCheckOut(addDays(v, minN));
  };

  const goToDetails = () => {
    if (!count) return;
    setNotice('');
    setStep('details');
    requestAnimationFrame(() => scrollTo('reserve'));
  };

  const updateForm = (field: GuestField, value: string) => {
    setForm((f) => ({ ...f, [field]: value }));
    if (errors[field]) setErrors((e) => ({ ...e, [field]: undefined }));
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!data || sending) return;
    const found = validateGuest(form, page!.payments);
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) {
      document.getElementById(`be-${first}`)?.focus();
      return;
    }
    setNotice('');
    setSending(true);
    const wait = MIN_FILL_MS - (Date.now() - tokenAt.current);
    if (wait > 0) await new Promise((r) => setTimeout(r, wait));
    try {
      const res = await sendReservation(slug, {
        check_in: checkIn,
        check_out: checkOut,
        rooms: selectionRooms(selection, adults, children, availability, plans),
        guest: {
          first_name: form.first_name.trim(),
          last_name: form.last_name.trim(),
          email: form.email.trim(),
          phone: form.phone.trim(),
        },
        special_request: form.special_request.trim(),
        payment_method: form.payment_method as PaymentMethod,
        expected_total: totals.total,
        website: honeypot,
        form_token: data.form_token,
        captcha_token: '',
      });
      setResult(res);
      setStep('done');
      requestAnimationFrame(() => window.scrollTo({ top: 0, behavior: 'smooth' }));
    } catch (err) {
      const code = err instanceof ApiError ? err.code : 'network';
      if (FIELD_CODES[code]) {
        setErrors({ [FIELD_CODES[code]]: 'invalid' });
        document.getElementById(`be-${FIELD_CODES[code]}`)?.focus();
      } else if (code === 'form_expired' || code === 'too_fast' || code === 'rejected') {
        const fresh = await loadPage().catch(() => null);
        if (fresh) setData(fresh);
        setNotice(copy.errors.form_expired);
      } else if (code === 'price_changed') {
        await refreshAvailability();
        setNotice(copy.errors.price_changed);
      } else if (ROOM_CODES.has(code) || STAY_CODES.has(code)) {
        await refreshAvailability();
        setStep('rooms');
        setNotice(code === 'sold_out' ? copy.errors.sold_out : code === 'not_created' ? copy.errors.not_created : copy.errors.unavailable);
        requestAnimationFrame(() => scrollTo('rooms'));
      } else if (code === 'not_found') {
        setStatus('notfound');
      } else if (code === 'rate_limited') {
        setNotice(copy.errors.rate_limited);
      } else if (code === 'busy') {
        setNotice(copy.errors.busy);
      } else if (code === 'network') {
        setNotice(copy.errors.network);
      } else {
        setNotice(copy.errors.generic);
      }
    } finally {
      setSending(false);
    }
  };

  const startOver = () => {
    setResult(null);
    setSelection({});
    setPlans({});
    setForm({ ...emptyForm, payment_method: page && page.payments.length === 1 ? page.payments[0] : '' });
    setStep('rooms');
    loadPage()
      .then(setData)
      .catch(() => undefined);
    refreshAvailability();
    requestAnimationFrame(() => scrollTo('rooms'));
  };

  const style = {
    '--brand': brand,
    '--on-brand': textOn(brand),
    '--brand-soft': `${brand}1f`,
  } as React.CSSProperties;

  if (status === 'loading') {
    return (
      <div className="min-h-screen bg-white" aria-busy="true">
        <div className="h-16 border-b border-ink/5" />
        <div className="h-[56vh] animate-pulse bg-ink/5" />
        <div className="mx-auto grid max-w-6xl gap-5 px-5 py-10 sm:grid-cols-2 lg:grid-cols-3">
          {[0, 1, 2].map((i) => (
            <div key={i} className="h-80 animate-pulse rounded-3xl bg-ink/5" />
          ))}
        </div>
      </div>
    );
  }

  if (status === 'notfound' || status === 'error' || !data || !page || !property) {
    const nf = status !== 'error';
    return (
      <main className="flex min-h-screen flex-col items-center justify-center bg-surface px-6 text-center">
        <div className="max-w-md">
          <p className="font-display text-[56px] font-extrabold leading-none text-ink">{nf ? '404' : ':('}</p>
          <h1 className="mt-4 font-heading text-[24px] font-extrabold text-ink">{nf ? copy.notFound.title : copy.loadError.title}</h1>
          <p className="mt-2 text-[15px] text-ink/60">{nf ? copy.notFound.text : copy.loadError.text}</p>
          {nf ? (
            <a href="/" className="stk-btn mt-6 inline-flex h-12 items-center rounded-xl bg-zmoon px-5 text-[15px] font-bold text-ink">
              {copy.notFound.home}
            </a>
          ) : (
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="stk-btn mt-6 inline-flex h-12 items-center rounded-xl bg-zmoon px-5 text-[15px] font-bold text-ink"
            >
              {copy.loadError.button}
            </button>
          )}
        </div>
      </main>
    );
  }

  const promotions = page.promotions;
  const address = [property.address, property.city, property.province, property.postal_code, property.country].filter(Boolean).join(', ');
  const deposit = page.rules.deposit_percent;
  const maxCheckIn = lastCheckIn(data.today, page.rules.booking_window_months);
  const contact = page.contact;
  const tel = contact.phone.replace(/[^\d+]/g, '');

  return (
    <div className="min-h-screen bg-white font-sans text-ink" style={style}>
      {/* Header */}
      <header className="sticky top-0 z-30 border-b border-ink/5 bg-white/95 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5">
          <a href="#top" className="flex min-w-0 items-center gap-2.5" onClick={(e) => (e.preventDefault(), window.scrollTo({ top: 0, behavior: 'smooth' }))}>
            {page.logo_url && <img src={page.logo_url} alt="" className="h-9 w-9 shrink-0 rounded-lg object-contain" />}
            <span className="truncate font-heading text-[17px] font-extrabold" style={{ color: brand }}>
              {name}
            </span>
          </a>
          <nav className="hidden items-center gap-7 text-[14px] font-semibold text-ink/70 md:flex">
            <a href="#rooms" className="hover:text-ink">{copy.nav.rooms}</a>
            {promotions.length > 0 && <a href="#offers" className="hover:text-ink">{copy.nav.offers}</a>}
            <a href="#about" className="hover:text-ink">{copy.nav.about}</a>
            <a href="#location" className="hover:text-ink">{copy.nav.location}</a>
          </nav>
          <div className="flex shrink-0 items-center gap-2">
            <div className="flex rounded-lg border border-ink/10 p-0.5 text-[12px] font-bold" role="group" aria-label="Language">
              {(['en', 'id'] as Lang[]).map((l) => (
                <button
                  key={l}
                  type="button"
                  onClick={() => setLang(l)}
                  aria-pressed={lang === l}
                  className={`rounded-md px-2 py-1 uppercase ${lang === l ? 'bg-ink text-white' : 'text-ink/60'}`}
                >
                  {l}
                </button>
              ))}
            </div>
            <a
              href="#search"
              className="hidden h-10 items-center rounded-xl bg-[var(--brand)] px-4 text-[14px] font-bold text-[var(--on-brand)] hover:brightness-110 sm:inline-flex"
            >
              {copy.reserve}
            </a>
          </div>
        </div>
      </header>

      {step === 'done' && result ? (
        <Confirmation result={result} data={data} lang={lang} onAgain={startOver} />
      ) : (
        <>
          {/* Hero */}
          <section id="top" className="relative flex min-h-[520px] flex-col overflow-hidden sm:min-h-[600px]">
            {page.cover_url ? (
              <img src={page.cover_url} alt="" fetchPriority="high" className="absolute inset-0 h-full w-full object-cover" />
            ) : (
              <div className="absolute inset-0" style={{ background: `linear-gradient(135deg, ${brand}, #0a1f44)` }} />
            )}
            <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/20 to-black/50" />
            <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-1 flex-col px-5 pb-6 pt-14 sm:pt-20">
              <div className="max-w-3xl text-white">
                {property.star_rating > 0 && (
                  <p className="mb-3 text-[14px] tracking-widest text-zmoon" aria-label={`${property.star_rating} stars`}>
                    {'★'.repeat(Math.min(5, Math.round(property.star_rating)))}
                  </p>
                )}
                <h1 className="font-heading text-[36px] font-extrabold leading-[1.05] tracking-tight drop-shadow sm:text-[56px]">
                  {page.headline || name}
                </h1>
                {page.subheadline && <p className="mt-4 max-w-xl text-[16px] leading-relaxed text-white/90 sm:text-[18px]">{page.subheadline}</p>}
                {property.city && (
                  <p className="mt-4 inline-flex items-center gap-1.5 text-[14px] font-semibold text-white/85">
                    <MapPin className="h-4 w-4" />
                    {[property.city, property.country].filter(Boolean).join(', ')}
                  </p>
                )}
              </div>

              {/* Dates and guests */}
              <div id="search" className="mt-auto scroll-mt-24 pt-10">
                <div className="grid gap-3 rounded-3xl bg-white p-4 text-ink shadow-2xl sm:grid-cols-2 lg:grid-cols-[1fr_1fr_auto_auto_auto] lg:items-end">
                  <Field id="be-checkin" label={copy.search.checkIn}>
                    <div className="relative">
                      <CalendarDays className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink/40" />
                      <input
                        id="be-checkin"
                        type="date"
                        value={checkIn}
                        min={data.today}
                        max={maxCheckIn}
                        onChange={(e) => onCheckIn(e.target.value)}
                        className={`${inputClass()} pl-10`}
                      />
                    </div>
                  </Field>
                  <Field id="be-checkout" label={copy.search.checkOut}>
                    <div className="relative">
                      <CalendarDays className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink/40" />
                      <input
                        id="be-checkout"
                        type="date"
                        value={checkOut}
                        min={checkIn ? addDays(checkIn, 1) : data.today}
                        onChange={(e) => setCheckOut(e.target.value)}
                        className={`${inputClass()} pl-10`}
                      />
                    </div>
                  </Field>
                  <div className="flex flex-col gap-1.5">
                    <span className="text-[13px] font-bold text-ink">
                      {copy.search.adults} <span className="font-normal text-ink/40">({copy.search.perRoom})</span>
                    </span>
                    <Stepper label={copy.search.adults} value={adults} min={1} max={MAX_GUESTS} onChange={setAdults} decLabel="−" incLabel="+" />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <span className="text-[13px] font-bold text-ink">{copy.search.children}</span>
                    <Stepper label={copy.search.children} value={children} min={0} max={MAX_GUESTS} onChange={setChildren} decLabel="−" incLabel="+" />
                  </div>
                  <button
                    type="button"
                    onClick={() => scrollTo('rooms')}
                    className="h-12 rounded-xl bg-[var(--brand)] px-6 text-[15px] font-bold text-[var(--on-brand)] transition hover:brightness-110 sm:col-span-2 lg:col-span-1"
                  >
                    {copy.search.button}
                  </button>
                </div>
              </div>
            </div>
          </section>

          {/* Offers */}
          {promotions.length > 0 && (
            <section id="offers" className="scroll-mt-20 bg-surface py-12">
              <div className="mx-auto max-w-6xl px-5">
                <h2 className="font-heading text-[26px] font-extrabold text-ink sm:text-[32px]">{page.offers_title}</h2>
                {page.offers_intro && <p className="mt-2 text-[15px] text-ink/60">{page.offers_intro}</p>}
                <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {promotions.map((p) => (
                    <div key={p.id} className="flex items-center gap-4 rounded-2xl border border-ink/10 bg-white p-4">
                      <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[var(--brand)] font-heading text-[17px] font-extrabold text-[var(--on-brand)]">
                        -{p.percent}%
                      </span>
                      <div className="min-w-0">
                        <p className="font-bold text-ink">{p.name}</p>
                        <p className="text-[13px] text-ink/60">
                          {p.kind === 'last_minute' ? copy.offers.lastMinute(p.days_before) : copy.offers.stay(p.min_nights)}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          )}

          {/* Rooms, or the guest's details once rooms are chosen */}
          <section id="rooms" className="scroll-mt-20 py-12">
            <div className="mx-auto grid max-w-6xl gap-8 px-5 lg:grid-cols-[1fr_340px] lg:items-start">
              <div id="reserve" className="min-w-0 scroll-mt-20">
                {notice && (
                  <div role="alert" className="mb-6 rounded-2xl border border-zcoral/30 bg-zcoral/10 px-4 py-3 text-[14px] font-semibold text-ink">
                    {notice}
                  </div>
                )}

                {step === 'rooms' ? (
                  <>
                    <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
                      <div>
                        <h2 className="font-heading text-[26px] font-extrabold text-ink sm:text-[32px]">{page.rooms_title}</h2>
                        {page.rooms_intro && <p className="mt-2 max-w-2xl text-[15px] text-ink/60">{page.rooms_intro}</p>}
                      </div>
                      {nights > 0 && !shownStayProblem && (
                        <p className="text-[14px] font-semibold text-ink/60">
                          {formatDate(checkIn, lang)} – {formatDate(checkOut, lang)} · {copy.search.nights(nights)}
                        </p>
                      )}
                    </div>
                    {shownStayProblem ? (
                      <p className="mb-6 rounded-2xl bg-zmoon/25 px-4 py-3 text-[14px] font-semibold text-ink">{stayMessage(shownStayProblem)}</p>
                    ) : availability?.promotion ? (
                      <p className="mb-6 inline-flex items-center gap-2 rounded-full bg-zmint/20 px-4 py-2 text-[14px] font-bold text-ink">
                        <Tag className="h-4 w-4" />
                        {copy.offers.applied(availability.promotion.name, availability.promotion.percent)}
                      </p>
                    ) : null}
                    <div className="grid gap-5 sm:grid-cols-2">
                      {roomTypes.map((rt) => (
                        <RoomCard
                          key={rt.id}
                          room={rt}
                          availability={availability?.rooms.find((r) => r.room_type_id === rt.id) ?? null}
                          nights={nights}
                          currency={currency}
                          lang={lang}
                          copy={copy}
                          count={selection[rt.id] || 0}
                          canAdd={canAdd(selection, rt.id, availability)}
                          loading={availLoading && !availability}
                          onCount={(n) => setSelection((s) => setCount(s, rt.id, n, availability))}
                          planId={plans[rt.id] || ''}
                          onPlan={(id) => setPlans((p) => ({ ...p, [rt.id]: id }))}
                        />
                      ))}
                    </div>
                  </>
                ) : (
                  <form onSubmit={submit} noValidate className="flex flex-col gap-6">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <h2 className="font-heading text-[26px] font-extrabold text-ink sm:text-[32px]">{copy.form.title}</h2>
                      <button
                        type="button"
                        onClick={() => (setStep('rooms'), setNotice(''))}
                        className="inline-flex items-center gap-1.5 text-[14px] font-bold text-ink/60 hover:text-ink"
                      >
                        <ArrowLeft className="h-4 w-4" />
                        {copy.form.back}
                      </button>
                    </div>
                    <div className="grid gap-4 sm:grid-cols-2">
                      {(
                        [
                          ['first_name', copy.form.firstName, 'given-name', 'text'],
                          ['last_name', copy.form.lastName, 'family-name', 'text'],
                          ['email', copy.form.email, 'email', 'email'],
                          ['phone', copy.form.phone, 'tel', 'tel'],
                        ] as const
                      ).map(([field, label, autoComplete, type]) => {
                        const err = errors[field] ? copy.form.errors[field]?.[errors[field]!] : undefined;
                        return (
                          <Field key={field} id={`be-${field}`} label={label} hint={field === 'last_name' ? copy.form.optional : undefined} error={err}>
                            <input
                              id={`be-${field}`}
                              type={type}
                              value={form[field]}
                              autoComplete={autoComplete}
                              inputMode={type === 'tel' ? 'tel' : type === 'email' ? 'email' : undefined}
                              maxLength={field === 'email' ? 254 : field === 'phone' ? 25 : 60}
                              aria-invalid={!!err}
                              aria-describedby={err ? `be-${field}-error` : undefined}
                              onChange={(e) => updateForm(field, e.target.value)}
                              className={inputClass(err)}
                            />
                          </Field>
                        );
                      })}
                    </div>
                    <Field
                      id="be-special_request"
                      label={copy.form.special}
                      hint={copy.form.optional}
                      error={errors.special_request ? copy.form.errors.special_request.invalid : undefined}
                    >
                      <textarea
                        id="be-special_request"
                        rows={3}
                        maxLength={1000}
                        value={form.special_request}
                        placeholder={copy.form.specialPh}
                        onChange={(e) => updateForm('special_request', e.target.value)}
                        className={`${inputClass(errors.special_request)} h-auto py-3`}
                      />
                    </Field>

                    {/* Left empty by people; bots fill it in. */}
                    <div aria-hidden="true" className="absolute -left-[10000px] h-px w-px overflow-hidden">
                      <label htmlFor="be-website">Website</label>
                      <input id="be-website" type="text" tabIndex={-1} autoComplete="off" value={honeypot} onChange={(e) => setHoneypot(e.target.value)} />
                    </div>

                    <fieldset className="flex flex-col gap-3">
                      <legend id="be-payment_method" tabIndex={-1} className="mb-2 text-[13px] font-bold text-ink outline-none">
                        {copy.form.payment}
                      </legend>
                      {page.payments.map((m) => (
                        <label
                          key={m}
                          className={`flex cursor-pointer items-start gap-3 rounded-2xl border p-4 transition ${
                            form.payment_method === m ? 'border-[var(--brand)] bg-[var(--brand-soft)]' : 'border-ink/10 hover:bg-ink/5'
                          }`}
                        >
                          <input
                            type="radio"
                            name="payment_method"
                            value={m}
                            checked={form.payment_method === m}
                            onChange={() => updateForm('payment_method', m)}
                            className="mt-1 h-4 w-4 accent-[var(--brand)]"
                          />
                          <span className="flex flex-col">
                            <span className="inline-flex items-center gap-2 font-bold text-ink">
                              {m === 'bank_transfer' ? <Landmark className="h-4 w-4" /> : <Wallet className="h-4 w-4" />}
                              {copy.form[m]}
                            </span>
                            <span className="text-[13px] text-ink/60">{copy.form[m === 'bank_transfer' ? 'bank_transferDesc' : 'pay_at_propertyDesc']}</span>
                            {m === 'bank_transfer' && deposit > 0 && deposit < 100 && (
                              <span className="mt-1 text-[13px] font-semibold text-ink/70">{copy.form.deposit(deposit)}</span>
                            )}
                          </span>
                        </label>
                      ))}
                      {errors.payment_method && (
                        <p className="text-[12px] font-semibold text-error">{copy.form.errors.payment_method.required}</p>
                      )}
                    </fieldset>

                    <div className="flex flex-col items-start gap-3">
                      <button
                        type="submit"
                        disabled={sending}
                        className="h-14 w-full rounded-2xl bg-[var(--brand)] px-8 text-[16px] font-extrabold text-[var(--on-brand)] transition hover:brightness-110 disabled:opacity-60 sm:w-auto"
                      >
                        {sending ? copy.form.sending : `${copy.form.submit} · ${money(totals.total)}`}
                      </button>
                      <p className="inline-flex items-center gap-1.5 text-[13px] text-ink/50">
                        <ShieldCheck className="h-4 w-4" />
                        {copy.form.note}
                      </p>
                    </div>
                  </form>
                )}
              </div>

              {/* Summary: beside the rooms on wide screens */}
              <aside className="hidden lg:sticky lg:top-24 lg:block">
                <Summary
                  copy={copy}
                  lang={lang}
                  checkIn={checkIn}
                  checkOut={checkOut}
                  nights={nights}
                  count={count}
                  totals={totals}
                  money={money}
                  roomNames={selectionLines(
                    selection,
                    Object.fromEntries(roomTypes.map((r) => [r.id, r.name])),
                    availability,
                    plans,
                  )}
                  showContinue={step === 'rooms'}
                  onContinue={goToDetails}
                />
              </aside>
            </div>
          </section>

          {/* About */}
          {(page.description || property.photos.length > 0) && (
            <section id="about" className="scroll-mt-20 bg-surface py-12">
              <div className="mx-auto grid max-w-6xl gap-8 px-5 lg:grid-cols-2 lg:items-center">
                <div>
                  <h2 className="font-heading text-[26px] font-extrabold text-ink sm:text-[32px]">{page.about_title}</h2>
                  {page.description && <p className="mt-4 whitespace-pre-line text-[15px] leading-relaxed text-ink/70">{page.description}</p>}
                  {property.facilities.length > 0 && (
                    <div className="mt-6">
                      <h3 className="flex items-center gap-2 text-[14px] font-extrabold text-ink">
                        <Sparkles className="h-4 w-4" />
                        {copy.info.facilities}
                      </h3>
                      <ul className="mt-3 flex flex-wrap gap-2">
                        {property.facilities.slice(0, 16).map((f) => (
                          <li key={f} className="rounded-full border border-ink/10 bg-white px-3 py-1 text-[13px] text-ink/70">
                            {f}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
                {property.photos.length > 0 && (
                  <PhotoSlider photos={property.photos} alt={name} copy={copy} className="aspect-[4/3] rounded-3xl" />
                )}
              </div>
            </section>
          )}

          {/* Location and policies */}
          <section id="location" className="scroll-mt-20 py-12">
            <div className="mx-auto max-w-6xl px-5">
              <h2 className="font-heading text-[26px] font-extrabold text-ink sm:text-[32px]">{page.location_title}</h2>
              <div className="mt-6 grid gap-5 md:grid-cols-2">
                <div className="flex flex-col gap-4 rounded-3xl border border-ink/10 p-5">
                  {address && (
                    <div className="flex gap-3">
                      <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[var(--brand)]" />
                      <div>
                        <p className="text-[13px] font-bold text-ink">{copy.info.address}</p>
                        <p className="text-[14px] text-ink/70">{address}</p>
                        <a href={mapsUrl(property)} target="_blank" rel="noopener noreferrer" className="mt-1 inline-block text-[14px] font-bold text-[var(--brand)] hover:underline">
                          {copy.info.map}
                        </a>
                      </div>
                    </div>
                  )}
                  <div className="flex gap-3">
                    <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[var(--brand)]" />
                    <p className="text-[14px] text-ink/70">
                      {copy.info.checkIn} <strong className="text-ink">{property.check_in}</strong>
                      <br />
                      {copy.info.checkOut} <strong className="text-ink">{property.check_out}</strong>
                    </p>
                  </div>
                  {(contact.email || contact.phone || contact.instagram) && (
                    <div className="flex flex-col gap-2 border-t border-ink/10 pt-4 text-[14px]">
                      <p className="text-[13px] font-bold text-ink">{copy.info.contact}</p>
                      {contact.phone && (
                        <a href={`tel:${tel}`} className="inline-flex items-center gap-2 text-ink/70 hover:text-ink">
                          <Phone className="h-4 w-4" />
                          {contact.phone}
                        </a>
                      )}
                      {contact.email && (
                        <a href={`mailto:${contact.email}`} className="inline-flex items-center gap-2 break-all text-ink/70 hover:text-ink">
                          <Mail className="h-4 w-4" />
                          {contact.email}
                        </a>
                      )}
                      {contact.instagram && (
                        <a
                          href={`https://instagram.com/${encodeURIComponent(contact.instagram)}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 text-ink/70 hover:text-ink"
                        >
                          <AtSign className="h-4 w-4" />
                          {contact.instagram}
                        </a>
                      )}
                    </div>
                  )}
                </div>
                <div className="flex flex-col gap-4 rounded-3xl border border-ink/10 p-5">
                  <div>
                    <p className="text-[13px] font-bold text-ink">{copy.info.cancellation}</p>
                    <p className="mt-1 whitespace-pre-line text-[14px] text-ink/70">{page.cancellation.text}</p>
                  </div>
                  {page.house_rules && (
                    <div className="border-t border-ink/10 pt-4">
                      <p className="text-[13px] font-bold text-ink">{copy.info.houseRules}</p>
                      <p className="mt-1 whitespace-pre-line text-[14px] text-ink/70">{page.house_rules}</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </section>

          {/* Your stay on phones: a bar at the bottom, actions on the left */}
          {step === 'rooms' && count > 0 && (
            <div className="sticky bottom-0 z-20 border-t border-ink/10 bg-white/95 px-5 py-3 backdrop-blur lg:hidden">
              <div className="mx-auto flex max-w-6xl items-center gap-4">
                <button
                  type="button"
                  onClick={goToDetails}
                  className="h-12 shrink-0 rounded-xl bg-[var(--brand)] px-6 text-[15px] font-bold text-[var(--on-brand)]"
                >
                  {copy.summary.continue}
                </button>
                <div className="min-w-0">
                  <p className="font-heading text-[18px] font-extrabold text-ink">{money(totals.total)}</p>
                  <p className="truncate text-[12px] text-ink/50">
                    {copy.summary.rooms(count)} · {copy.search.nights(nights)}
                  </p>
                </div>
              </div>
            </div>
          )}
        </>
      )}

      <footer className="border-t border-ink/5 py-8">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-5 text-[13px] text-ink/50 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {name}
          </p>
          <a href="https://zleeperglobal.com" className="font-semibold hover:text-ink">
            {copy.footer}
          </a>
        </div>
      </footer>
    </div>
  );
}

const Summary: React.FC<{
  copy: (typeof COPY)['en'];
  lang: Lang;
  checkIn: string;
  checkOut: string;
  nights: number;
  count: number;
  totals: { subtotal: number; discount: number; tax: number; total: number };
  money: (v: number) => string;
  roomNames: string[];
  showContinue: boolean;
  onContinue: () => void;
}> = ({ copy, lang, checkIn, checkOut, nights, count, totals, money, roomNames, showContinue, onContinue }) => (
  <div className="rounded-3xl border border-ink/10 bg-white p-5 shadow-sm">
    <h3 className="font-heading text-[18px] font-extrabold text-ink">{copy.summary.title}</h3>
    {nights > 0 && (
      <p className="mt-1 text-[13px] text-ink/60">
        {formatDate(checkIn, lang)} – {formatDate(checkOut, lang)} · {copy.search.nights(nights)}
      </p>
    )}
    {count === 0 ? (
      <p className="mt-4 text-[14px] text-ink/50">{copy.summary.empty}</p>
    ) : (
      <>
        <ul className="mt-4 flex flex-col gap-1 text-[14px] font-semibold text-ink">
          {roomNames.map((r) => (
            <li key={r}>{r}</li>
          ))}
        </ul>
        <dl className="mt-4 flex flex-col gap-1.5 border-t border-ink/10 pt-4 text-[14px]">
          <div className="flex justify-between text-ink/70">
            <dt>{copy.summary.subtotal}</dt>
            <dd>{money(totals.subtotal)}</dd>
          </div>
          {totals.discount > 0 && (
            <div className="flex justify-between font-semibold text-tertiary">
              <dt>{copy.summary.discount}</dt>
              <dd>−{money(totals.discount)}</dd>
            </div>
          )}
          {totals.tax > 0 && (
            <div className="flex justify-between text-ink/70">
              <dt>{copy.summary.tax}</dt>
              <dd>{money(totals.tax)}</dd>
            </div>
          )}
          <div className="mt-1 flex justify-between font-heading text-[18px] font-extrabold text-ink">
            <dt>{copy.summary.total}</dt>
            <dd>{money(totals.total)}</dd>
          </div>
        </dl>
        {count >= MAX_ROOMS && <p className="mt-3 text-[12px] text-ink/50">{copy.summary.max}</p>}
      </>
    )}
    {showContinue && (
      <button
        type="button"
        onClick={onContinue}
        disabled={!count}
        className="mt-5 h-12 w-full rounded-xl bg-[var(--brand)] text-[15px] font-bold text-[var(--on-brand)] transition hover:brightness-110 disabled:opacity-40"
      >
        {copy.summary.continue}
      </button>
    )}
  </div>
);

/** After sending: the reference, what to pay and how. */
const Confirmation: React.FC<{ result: ReservationResult; data: PublicPage; lang: Lang; onAgain: () => void }> = ({
  result,
  data,
  lang,
  onAgain,
}) => {
  const copy = COPY[lang];
  const money = (v: number) => formatMoney(v, result.currency, lang);
  const bank = result.bank;
  const contact = result.contact;
  return (
    <main className="bg-surface px-5 py-10 sm:py-16">
      <div className="mx-auto flex max-w-2xl flex-col gap-5">
        <div className="rounded-3xl bg-white p-6 text-center shadow-sm sm:p-8">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[var(--brand)] text-[var(--on-brand)]">
            <ShieldCheck className="h-8 w-8" />
          </div>
          <h1 className="mt-4 font-heading text-[28px] font-extrabold text-ink">{copy.done.title}</h1>
          <p className="mt-2 text-[15px] text-ink/60">{copy.done.text(data.property.name)}</p>
          <div className="mx-auto mt-6 inline-flex flex-col rounded-2xl border-2 border-dashed border-[var(--brand)] px-6 py-3">
            <span className="text-[12px] font-bold uppercase tracking-wider text-ink/50">{copy.done.reference}</span>
            <span className="font-display text-[28px] font-extrabold tracking-wide text-ink">{result.reference}</span>
          </div>
          <p className="mt-4 text-[14px] text-ink/60">{copy.done.email(result.guest_email)}</p>
        </div>

        <div className="rounded-3xl bg-white p-6 shadow-sm">
          <p className="text-[13px] font-bold text-ink/50">{copy.done.stay}</p>
          <p className="mt-1 font-bold text-ink">
            {formatDate(result.check_in, lang)} – {formatDate(result.check_out, lang)} · {copy.search.nights(result.nights)}
          </p>
          <ul className="mt-3 flex flex-col gap-1 text-[14px] text-ink/70">
            {result.rooms.map((r, i) => (
              <li key={i} className="flex justify-between gap-3">
                <span>
                  {r.name}
                  {r.rate_plan_name ? ` · ${r.rate_plan_name}` : ''} · {copy.room.sleeps(r.adults, r.children)}
                </span>
                <span>{money(r.quote.total)}</span>
              </li>
            ))}
          </ul>
          <div className="mt-4 flex justify-between border-t border-ink/10 pt-4 font-heading text-[18px] font-extrabold text-ink">
            <span>{copy.done.total}</span>
            <span>{money(result.total)}</span>
          </div>
        </div>

        {result.payment_method === 'bank_transfer' && bank ? (
          <div className="rounded-3xl bg-white p-6 shadow-sm">
            <h2 className="flex items-center gap-2 font-heading text-[20px] font-extrabold text-ink">
              <Landmark className="h-5 w-5" />
              {copy.done.bankTitle}
            </h2>
            <div className="mt-3">
              <CopyRow label={copy.done.amountDue} value={money(result.amount_due || result.total)} copy={copy} strong />
              <CopyRow label={copy.done.bankName} value={bank.bank_name} copy={copy} />
              <CopyRow label={copy.done.account} value={bank.account_number} copy={copy} />
              <CopyRow label={copy.done.holder} value={bank.account_holder} copy={copy} />
              <CopyRow label={copy.done.reference} value={result.reference} copy={copy} />
            </div>
            <p className="mt-3 text-[13px] text-ink/60">{copy.done.bankNote}</p>
            {bank.instructions && <p className="mt-2 whitespace-pre-line rounded-xl bg-surface p-3 text-[14px] text-ink/70">{bank.instructions}</p>}
          </div>
        ) : (
          <div className="flex items-center gap-3 rounded-3xl bg-white p-6 shadow-sm">
            <Wallet className="h-6 w-6 shrink-0 text-[var(--brand)]" />
            <p className="font-bold text-ink">{copy.done.payAtProperty}</p>
          </div>
        )}

        {(contact.phone || contact.email) && (
          <div className="rounded-3xl bg-white p-6 shadow-sm">
            <p className="text-[13px] font-bold text-ink/50">{copy.done.questions}</p>
            <div className="mt-2 flex flex-wrap gap-x-6 gap-y-2 text-[14px] font-semibold">
              {contact.phone && (
                <a href={`tel:${contact.phone.replace(/[^\d+]/g, '')}`} className="inline-flex items-center gap-2 text-ink hover:underline">
                  <Phone className="h-4 w-4" />
                  {contact.phone}
                </a>
              )}
              {contact.email && (
                <a href={`mailto:${contact.email}`} className="inline-flex items-center gap-2 break-all text-ink hover:underline">
                  <Mail className="h-4 w-4" />
                  {contact.email}
                </a>
              )}
            </div>
          </div>
        )}

        <button type="button" onClick={onAgain} className="self-start text-[14px] font-bold text-ink/60 hover:text-ink">
          {copy.done.again}
        </button>
      </div>
    </main>
  );
};

export default ReservationPage;
