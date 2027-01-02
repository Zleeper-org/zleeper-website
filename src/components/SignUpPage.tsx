import React, { useState, useEffect, useRef } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { trackRegistrationEvent } from '../utils/metaPixel';
import { GOOGLE_ADS_SIGN_UP, sendGoogleAdsConversion } from '../utils/googleAds';
import { FUNNEL_EVENTS, readSource, track } from '../switch/track';
import { readFirstTouch } from '../tracking/firstTouch';
import { Koala } from '../home/ui';
import { useSiteCopy } from '../i18n';
import { fill } from '../home/copy';
import { PhoneField } from './PhoneField';
import { COUNTRY_BY_ISO, DEFAULT_PHONE_COUNTRY, normalizePhone } from '../data/countries';

interface SignUpPageProps {
  onBack: () => void;
  initialChannel?: string;
  initialPropertyType?: 'hotel' | 'villa';
}

export { PRICES, getPricingDetails } from '../data/pricing';
import { getPricingDetails } from '../data/pricing';

const CRS_LOGIN_URL = 'https://crs.zleeperglobal.com/login';

/** 8 characters to 72 bytes, with at least one letter and one number (same rule as the server). */
const isPasswordStrong = (pw: string) => pw.length >= 8 && new TextEncoder().encode(pw).length <= 72 && /[A-Za-z]/.test(pw) && /\d/.test(pw);
const isEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim());

type Step = 'details' | 'code' | 'password' | 'done';

/** The success screen has its own URL so ad platforms (Meta) can use it as a conversion page. */
export const SIGNUP_SUCCESS_PATH = '/sign-up/success';
const SUCCESS_KEY = 'zleeper_signup_success';
type SuccessInfo = { firstName: string; email: string; tracked?: boolean };

const readSuccess = (): SuccessInfo | null => {
  try {
    const v = JSON.parse(sessionStorage.getItem(SUCCESS_KEY) || 'null');
    return v && typeof v.email === 'string' ? v : null;
  } catch {
    return null;
  }
};
const writeSuccess = (v: SuccessInfo) => {
  try { sessionStorage.setItem(SUCCESS_KEY, JSON.stringify(v)); } catch { /* private mode */ }
};
export const isSignUpSuccessPath = () => window.location.pathname.toLowerCase().replace(/\/+$/, '') === SIGNUP_SUCCESS_PATH;

const cleanName = (v: string) => v.replace(/\s+/g, ' ').trim();
/** Same rule as the server: has a letter, no markup or e-mail characters. */
const isName = (v: string) => /\p{L}/u.test(v) && !/[<>{}\[\]\\/@]/.test(v);

async function post(url: string, body: unknown) {
  const res = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
  const data = await res.json().catch(() => ({}));
  return { ok: res.ok, status: res.status, data } as { ok: boolean; status: number; data: any };
}

export const SignUpPage: React.FC<SignUpPageProps> = ({ onBack, initialChannel }) => {
  const { currentLang: language } = useLanguage();
  const L = useSiteCopy().join;
  const F = useSiteCopy().footer;
  const lang = language === 'id' ? 'id' : 'en';

  // On /sign-up/success, show the success screen for the account just created in this tab.
  const [success] = useState(() => (isSignUpSuccessPath() ? readSuccess() : null));
  const [step, setStep] = useState<Step>(success ? 'done' : 'details');
  const [firstName, setFirstName] = useState(success?.firstName || '');
  const [lastName, setLastName] = useState('');
  // Most hotels signing up are in Indonesia: the phone starts at +62, and the visitor can pick another country.
  const [country, setCountry] = useState(DEFAULT_PHONE_COUNTRY);
  const [phone, setPhone] = useState('');
  const [phoneInvalid, setPhoneInvalid] = useState(false);
  const [email, setEmail] = useState(success?.email || '');
  const [code, setCode] = useState('');
  const [token, setToken] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [errorLogin, setErrorLogin] = useState(false);
  const [resendIn, setResendIn] = useState(0);
  const [hp, setHp] = useState(''); // honeypot: hidden from people, only bots fill it

  // Opened /sign-up/success without signing up in this tab: send them to the form, so the
  // conversion page is only ever seen after a real sign-up.
  useEffect(() => {
    if (isSignUpSuccessPath() && !success) window.location.replace('/sign-up');
  }, [success]);

  // Count the registration once, on the success page (a refresh doesn't count it again).
  useEffect(() => {
    const saved = success && readSuccess();
    if (!saved || saved.tracked) return;
    writeSuccess({ ...saved, tracked: true });
    trackRegistrationEvent({ propertyName: '', email: success.email, planName: 'Free account' }).catch(() => {});
    sendGoogleAdsConversion(GOOGLE_ADS_SIGN_UP);
    // For Google Ads / GTM: which landing page (if any) the account came from.
    const src = readSource();
    track(FUNNEL_EVENTS.signUp, { method: 'email', ...(src ? { lp_source: src.page, ...src } : { lp_source: 'site' }) });
  }, [success]);

  const cardRef = useRef<HTMLDivElement>(null);
  const focusRef = useRef<HTMLInputElement>(null);

  // Count down until another code may be sent.
  useEffect(() => {
    if (resendIn <= 0) return;
    const t = setTimeout(() => setResendIn((s) => s - 1), 1000);
    return () => clearTimeout(t);
  }, [resendIn]);

  // Each step focuses its main field; on phones, keep the card in view.
  useEffect(() => {
    setError('');
    setErrorLogin(false);
    focusRef.current?.focus({ preventScroll: true });
    if (step === 'details') return;
    // Wait a frame so the card has its new height before scrolling to it.
    const t = setTimeout(() => {
      const card = cardRef.current;
      if (!card) return;
      const top = card.getBoundingClientRect().top + window.scrollY - 112; // below the sticky header
      if (Math.abs(window.scrollY - top) > 8) window.scrollTo({ top: Math.max(0, top) });
    }, 60);
    return () => clearTimeout(t);
  }, [step]);

  const dial = (COUNTRY_BY_ISO[country] || COUNTRY_BY_ISO.ID).dial;

  const sendCode = async () => {
    setError('');
    setPhoneInvalid(false);
    if (!isName(cleanName(firstName)) || (cleanName(lastName) && !isName(cleanName(lastName)))) {
      setError(L.errors.firstName);
      return;
    }
    if (!normalizePhone(dial, phone)) {
      setPhoneInvalid(true);
      setError(L.errors.phone);
      return;
    }
    if (!isEmail(email)) {
      setError(L.errors.email);
      return;
    }
    setBusy(true);
    try {
      const r = await post('/api/signup/send-code', { email: email.trim().toLowerCase(), lang, first_name: cleanName(firstName), zl_hp: hp });
      if (r.ok) {
        setCode('');
        setResendIn(r.data?.resendAfter || 180);
        setStep('code');
      } else if (r.data?.error === 'wait') {
        setResendIn(r.data?.retryAfter || 180);
        if (step === 'details') setStep('code');
        else setError(L.errors.wait);
      } else if (r.status === 429) {
        setError(L.errors.tooMany);
      } else if (r.data?.error === 'invalid_email') {
        setError(L.errors.email);
      } else {
        setError(L.errors.send);
      }
    } catch {
      setError(L.errors.send);
    } finally {
      setBusy(false);
    }
  };

  const verifyCode = async () => {
    setError('');
    const digits = code.replace(/\D/g, '');
    if (digits.length !== 6) {
      setError(L.errors.codeInvalid);
      return;
    }
    setBusy(true);
    try {
      const r = await post('/api/signup/verify-code', { email: email.trim().toLowerCase(), code: digits });
      if (r.ok && r.data?.token) {
        setToken(r.data.token);
        setStep('password');
      } else if (r.data?.error === 'expired') {
        setError(L.errors.codeExpired);
      } else if (r.status === 429) {
        setError(L.errors.tooMany);
      } else if (r.status >= 500) {
        setError(L.errors.unavailable);
      } else {
        setError(L.errors.codeInvalid);
      }
    } catch {
      setError(L.errors.unavailable);
    } finally {
      setBusy(false);
    }
  };

  const createAccount = async () => {
    setError('');
    if (!isPasswordStrong(password)) {
      setError(L.errors.password);
      return;
    }
    if (password !== confirmPassword) {
      setError(L.errors.passwordMatch);
      return;
    }
    setBusy(true);
    try {
      // Where they first came from: only while advertising cookies are accepted, else nothing.
      const attribution = readFirstTouch();
      const r = await post('/api/signup', {
        token,
        password,
        lang,
        first_name: cleanName(firstName),
        last_name: cleanName(lastName),
        phone_country: country,
        phone: `+${dial}${normalizePhone(dial, phone)}`,
        ...(attribution ? { attribution } : {}),
      });
      if (r.ok && r.data?.success) {
        setPassword('');
        setConfirmPassword('');
        setToken('');
        // Load the success screen as its own page: a real page view at /sign-up/success.
        writeSuccess({ firstName: cleanName(firstName), email: email.trim() });
        window.location.assign(SIGNUP_SUCCESS_PATH);
      } else if (r.status === 409) {
        setError(L.errors.exists);
        setErrorLogin(true);
      } else if (r.data?.error === 'session_expired') {
        setError(L.errors.session);
        setToken('');
        setStep('details');
      } else if (r.data?.error === 'invalid_details') {
        setError(L.errors.create);
        setStep('details');
      } else if (r.status === 429) {
        setError(L.errors.tooMany);
      } else {
        setError(L.errors.create);
      }
    } catch {
      setError(L.errors.create);
    } finally {
      setBusy(false);
    }
  };

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (busy) return;
    if (step === 'details') sendCode();
    else if (step === 'code') verifyCode();
    else if (step === 'password') createAccount();
  };

  const field =
    'w-full px-4 py-3.5 rounded-xl border-[2.5px] border-ink bg-white text-ink text-[16px] font-semibold placeholder:text-ink/35 outline-none focus:ring-4 focus:ring-zmoon/70 transition-shadow';
  const pwMatch = confirmPassword.length > 0 && password === confirmPassword;
  const pwMismatch = confirmPassword.length > 0 && password !== confirmPassword;
  const stepIndex = step === 'details' ? 0 : step === 'code' ? 1 : 2;
  const withEmail = (text: string) => {
    const [pre, post] = text.split('{e}');
    return (<>{pre}<strong className="text-ink [overflow-wrap:anywhere]">{email.trim().toLowerCase()}</strong>{post || ''}</>);
  };

  const PrimaryButton = ({ label, busyLabel, icon }: { label: string; busyLabel: string; icon: string }) => (
    <button
      type="submit"
      id="signup-next-btn"
      disabled={busy}
      className="stk-btn w-full py-4 px-4 bg-zblue text-white rounded-xl font-extrabold text-[16px] flex items-center justify-center gap-2 disabled:opacity-70"
    >
      {busy ? (
        <>
          <span className="material-symbols-outlined animate-spin">progress_activity</span>
          {busyLabel}
        </>
      ) : (
        <>
          <span className="material-symbols-outlined text-[20px] text-zmoon">{icon}</span>
          {label}
          <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
        </>
      )}
    </button>
  );

  return (
    <section className="relative -mt-20 pt-28 sm:pt-32 pb-16 sm:pb-24 bg-zblue dots-light border-b-[3px] border-ink min-h-screen">
      <div className="max-w-[1100px] mx-auto px-4 sm:px-8 grid lg:grid-cols-[0.95fr_1.05fr] gap-8 lg:gap-14 items-start">
        {/* ── Left: simple pitch ── */}
        <aside className="lg:sticky lg:top-28">
          <button
            type="button"
            onClick={onBack}
            className="stk-btn bg-white text-ink rounded-xl px-3 py-1.5 text-[13px] font-extrabold inline-flex items-center gap-1"
          >
            <span className="material-symbols-outlined text-[18px]">arrow_back</span>
            {L.back}
          </button>

          <h1 className="mt-7 font-display font-extrabold tracking-tight text-ink flex flex-col items-start gap-2.5">
            <span className="bg-white rounded-xl px-3 sm:px-4 pb-1 stk -rotate-[1.5deg] text-[26px] sm:text-[36px] leading-tight">{L.h1a}</span>
            <span className="bg-zmoon rounded-2xl px-3 sm:px-5 pb-1.5 stk-lg rotate-[1deg] ml-3 sm:ml-6 text-[38px] sm:text-[56px] leading-[1.05]">{L.h1b}</span>
          </h1>
          <p className="mt-6 text-white/90 text-[15px] sm:text-[17px] font-medium leading-relaxed max-w-[440px]">{L.intro}</p>

          {initialChannel && (
            <p className="mt-5 inline-flex items-center gap-2 bg-white text-ink stk-sm rounded-lg px-3 py-1.5 text-[13px] font-extrabold">
              <span className="material-symbols-outlined text-[18px] text-zblue">hub</span>
              {fill(L.connecting, { x: initialChannel })}
            </p>
          )}

          <ul className="mt-7 space-y-2.5 text-white font-bold text-[15px]">
            {L.perks.map((x) => (
              <li key={x} className="flex items-center gap-2.5">
                <span className="w-6 h-6 rounded-md bg-zmoon border-2 border-ink flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-[16px] text-ink">check</span>
                </span>
                {x}
              </li>
            ))}
          </ul>

          <div className="mt-8 hidden lg:flex items-center gap-3">
            <Koala mood="happy" className="w-16 h-16" />
            <p className="bg-white text-ink stk-sm rounded-xl rounded-bl-none px-3 py-2 text-[14px] font-bold max-w-[260px]">{L.koala}</p>
          </div>
        </aside>

        {/* ── Right: one step at a time ── */}
        <div ref={cardRef} className="scroll-mt-28 bg-white rounded-3xl stk-lg p-5 sm:p-9" style={{ boxShadow: '7px 7px 0 #ffc83d' }}>
          {step === 'done' ? (
            <div id="signup-success-view" className="text-center space-y-5">
              <span className="inline-flex w-16 h-16 rounded-2xl bg-zmint stk items-center justify-center -rotate-3">
                <span className="material-symbols-outlined text-[36px] text-ink">verified</span>
              </span>
              <p className="text-[12px] font-extrabold text-zblue uppercase tracking-widest">{L.doneTag}</p>
              <h2 className="font-display font-extrabold text-ink text-[28px] sm:text-[34px] leading-tight">{fill(L.doneTitleName, { n: cleanName(firstName) })}</h2>
              <p className="text-[15px] text-ink/70 font-medium leading-relaxed max-w-md mx-auto">{withEmail(L.doneBody)}</p>
              <a
                id="signup-login-btn"
                href={CRS_LOGIN_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="stk-btn w-full py-4 bg-zmoon text-ink rounded-xl font-extrabold text-[16px] flex items-center justify-center gap-2"
              >
                <span className="material-symbols-outlined text-[20px]">login</span>
                {L.login}
                <span className="material-symbols-outlined text-[16px]">open_in_new</span>
              </a>
              <button type="button" onClick={onBack} className="text-[14px] font-extrabold text-ink/60 hover:text-ink underline">
                {L.backHome}
              </button>
            </div>
          ) : (
            <form onSubmit={onSubmit} noValidate className="space-y-6">
              {/* Progress: Email · Verify · Password */}
              <ol className="flex items-center gap-2" aria-label={L.steps.join(', ')}>
                {L.steps.map((label, i) => (
                  <li key={label} className="flex items-center gap-2 flex-1 last:flex-none">
                    <span
                      className={`w-8 h-8 rounded-lg border-2 border-ink flex items-center justify-center text-[14px] font-extrabold shrink-0 ${
                        i < stepIndex ? 'bg-zmint' : i === stepIndex ? 'bg-zmoon' : 'bg-white text-ink/40'
                      }`}
                    >
                      {i < stepIndex ? <span className="material-symbols-outlined text-[18px]">check</span> : i + 1}
                    </span>
                    <span className={`text-[13px] font-extrabold ${i === stepIndex ? 'text-ink' : 'text-ink/45'} hidden sm:inline`}>{label}</span>
                    {i < L.steps.length - 1 && <span className="h-[2.5px] flex-1 bg-ink/15 rounded-full" />}
                  </li>
                ))}
              </ol>

              {error && (
                <div role="alert" className="flex items-start gap-2 bg-[#ffe3df] border-[2.5px] border-ink rounded-xl px-4 py-3 text-[14px] font-bold text-ink">
                  <span className="material-symbols-outlined text-zcoral text-[20px]">error</span>
                  <span className="flex-1">
                    {error}
                    {errorLogin && (
                      <a
                        href={CRS_LOGIN_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-2.5 stk-btn bg-zmoon text-ink rounded-lg px-3 py-1.5 text-[13px] font-extrabold inline-flex items-center gap-1"
                      >
                        <span className="material-symbols-outlined text-[16px]">login</span>
                        {L.login}
                      </a>
                    )}
                  </span>
                </div>
              )}

              {step === 'details' && (
                <>
                  <div>
                    <h2 className="font-display font-extrabold text-ink text-[26px] sm:text-[30px] leading-tight">{L.emailTitle}</h2>
                    <p className="mt-1 text-[15px] text-ink/65 font-medium">{L.emailSub}</p>
                  </div>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <label className="block">
                      <span className="text-[12px] font-extrabold text-ink uppercase tracking-wider">{L.firstName}</span>
                      <input
                        ref={focusRef}
                        id="signup-first-name"
                        type="text"
                        autoComplete="given-name"
                        maxLength={50}
                        value={firstName}
                        onChange={(e) => setFirstName(e.target.value)}
                        placeholder={L.phFirst}
                        className={`${field} mt-2`}
                      />
                    </label>
                    <label className="block">
                      <span className="text-[12px] font-extrabold text-ink uppercase tracking-wider">
                        {L.lastName} <span className="normal-case tracking-normal font-semibold text-ink/45">({L.optional})</span>
                      </span>
                      <input
                        id="signup-last-name"
                        type="text"
                        autoComplete="family-name"
                        maxLength={50}
                        value={lastName}
                        onChange={(e) => setLastName(e.target.value)}
                        placeholder={L.phLast}
                        className={`${field} mt-2`}
                      />
                    </label>
                  </div>
                  <div>
                    <label htmlFor="signup-phone" className="text-[12px] font-extrabold text-ink uppercase tracking-wider">{L.phone}</label>
                    <PhoneField
                      country={country}
                      onCountry={setCountry}
                      value={phone}
                      onChange={(v) => { setPhone(v); setPhoneInvalid(false); }}
                      placeholder={L.phPhone}
                      searchLabel={L.searchCountry}
                      emptyLabel={L.noCountry}
                      countryLabel={L.countryLabel}
                      invalid={phoneInvalid}
                      fieldClass={field}
                    />
                  </div>
                  <label className="block">
                    <span className="text-[12px] font-extrabold text-ink uppercase tracking-wider">{L.emailLabel}</span>
                    <input
                      id="signup-email"
                      type="email"
                      inputMode="email"
                      autoComplete="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder={L.phEmail}
                      className={`${field} mt-2`}
                    />
                  </label>
                  {/* Honeypot: off-screen and skipped by keyboard and screen readers, so only bots fill it. */}
                  <div aria-hidden="true" className="absolute -left-[9999px] w-px h-px overflow-hidden">
                    <label>
                      Leave this empty
                      <input type="text" name="zl_hp" tabIndex={-1} autoComplete="off" value={hp} onChange={(e) => setHp(e.target.value)} />
                    </label>
                  </div>
                  <PrimaryButton label={L.sendCode} busyLabel={L.sending} icon="mail" />
                </>
              )}

              {step === 'code' && (
                <>
                  <div>
                    <h2 className="font-display font-extrabold text-ink text-[26px] sm:text-[30px] leading-tight">{L.codeTitle}</h2>
                    <p className="mt-1 text-[15px] text-ink/65 font-medium">{withEmail(L.codeSub)}</p>
                  </div>
                  <label className="block">
                    <span className="text-[12px] font-extrabold text-ink uppercase tracking-wider">{L.codeLabel}</span>
                    <input
                      ref={focusRef}
                      id="signup-code"
                      type="text"
                      inputMode="numeric"
                      autoComplete="one-time-code"
                      maxLength={6}
                      value={code}
                      onChange={(e) => setCode(e.target.value.replace(/\D/g, '').slice(0, 6))}
                      placeholder="••••••"
                      className={`${field} mt-2 text-center text-[28px] tracking-[0.5em] font-display font-extrabold`}
                    />
                  </label>
                  <PrimaryButton label={L.verify} busyLabel={L.verifying} icon="verified" />
                  <div className="flex flex-wrap items-center justify-between gap-3 text-[14px] font-bold">
                    <button
                      type="button"
                      onClick={sendCode}
                      disabled={busy || resendIn > 0}
                      className="text-zblue disabled:text-ink/40 underline disabled:no-underline"
                    >
                      {resendIn > 0 ? fill(L.resendIn, { s: resendIn }) : L.resend}
                    </button>
                    <button type="button" onClick={() => { setResendIn(0); setStep('details'); }} className="text-ink/60 hover:text-ink underline">
                      {L.changeEmail}
                    </button>
                  </div>
                  <p className="text-[13px] text-ink/55 font-semibold flex items-center gap-1.5">
                    <span className="material-symbols-outlined text-[16px]">info</span>
                    {L.codeSpam}
                  </p>
                </>
              )}

              {step === 'password' && (
                <>
                  <div>
                    <h2 className="font-display font-extrabold text-ink text-[26px] sm:text-[30px] leading-tight">{L.pwTitle}</h2>
                    <p className="mt-1 text-[15px] text-ink/65 font-medium flex items-center gap-1.5 flex-wrap">
                      <span className="material-symbols-outlined text-[18px] text-[#19a56b]">check_circle</span>
                      {withEmail(L.pwSub)}
                    </p>
                  </div>
                  <label className="block">
                    <span className="flex items-center justify-between gap-2">
                      <span className="text-[12px] font-extrabold text-ink uppercase tracking-wider">{L.password}</span>
                      <button
                        type="button"
                        onClick={() => setShowPassword((v) => !v)}
                        className="text-[12px] font-extrabold text-zblue flex items-center gap-0.5"
                      >
                        <span className="material-symbols-outlined text-[16px]">{showPassword ? 'visibility_off' : 'visibility'}</span>
                        {showPassword ? L.hide : L.show}
                      </button>
                    </span>
                    <input
                      ref={focusRef}
                      id="signup-password"
                      type={showPassword ? 'text' : 'password'}
                      autoComplete="new-password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder={L.phPassword}
                      className={`${field} mt-2 ${password && !isPasswordStrong(password) ? '!border-zcoral' : password ? '!border-[#19c37d]' : ''}`}
                    />
                    <span className="mt-1.5 block text-[12.5px] font-semibold text-ink/55">{L.passwordHint}</span>
                  </label>
                  <label className="block">
                    <span className="flex items-center justify-between gap-2">
                      <span className="text-[12px] font-extrabold text-ink uppercase tracking-wider">{L.password2}</span>
                      {pwMatch && (
                        <span className="text-[12px] font-extrabold text-ink bg-zmint border-2 border-ink rounded-md px-1.5 flex items-center gap-0.5">
                          <span className="material-symbols-outlined text-[14px]">check</span> {L.match}
                        </span>
                      )}
                      {pwMismatch && (
                        <span className="text-[12px] font-extrabold text-ink bg-zcoral border-2 border-ink rounded-md px-1.5 flex items-center gap-0.5">
                          <span className="material-symbols-outlined text-[14px]">close</span> {L.mismatch}
                        </span>
                      )}
                    </span>
                    <input
                      id="signup-confirm-password"
                      type={showPassword ? 'text' : 'password'}
                      autoComplete="new-password"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      placeholder={L.phPassword2}
                      className={`${field} mt-2 ${pwMismatch ? '!border-zcoral' : pwMatch ? '!border-[#19c37d]' : ''}`}
                    />
                  </label>
                  <PrimaryButton label={L.create} busyLabel={L.creating} icon="person_add" />
                  <p className="text-[12.5px] font-semibold text-ink/60 text-center leading-relaxed">
                    {L.agree.split(/(\{terms\}|\{privacy\})/).map((part, i) =>
                      part === '{terms}' ? (
                        <a key={i} href="/terms-of-service" target="_blank" rel="noopener" className="text-zblue font-extrabold hover:underline">
                          {F.terms}
                        </a>
                      ) : part === '{privacy}' ? (
                        <a key={i} href="/privacy-policy" target="_blank" rel="noopener" className="text-zblue font-extrabold hover:underline">
                          {F.privacy}
                        </a>
                      ) : (
                        <React.Fragment key={i}>{part}</React.Fragment>
                      ),
                    )}
                  </p>
                </>
              )}

              <p className="text-[12.5px] text-center text-ink/55 font-semibold flex items-center justify-center gap-1.5">
                <span className="material-symbols-outlined text-[15px]">lock</span>
                {L.footer}
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};
