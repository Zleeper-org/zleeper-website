// Cookie consent for advertising cookies (Google Ads / Tag Manager and the Meta Pixel).
//
// The choice is kept in the zleeper_consent cookie ("granted" or "denied") for 12 months,
// on .zleeperglobal.com so the website and the CRS (crs.zleeperglobal.com) share one answer.
// index.html (and the landing page's index.html) read it before the Google tag loads and
// set Google consent mode from it: until the visitor accepts, Google stores nothing on the
// device. The Meta Pixel and the Conversions API only run after the visitor accepts
// (utils/metaPixel.ts). No cookie yet: the banner (CookieBanner.tsx) asks.

export type Consent = 'granted' | 'denied';

const COOKIE = 'zleeper_consent';
const MAX_AGE = 60 * 60 * 24 * 365; // 12 months, within the EU guidance of 13
const CHANGE_EVENT = 'zleeper-consent-change';
const OPEN_EVENT = 'zleeper-consent-open';

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    fbq?: any;
  }
}

/** ".zleeperglobal.com" on the live sites, so one choice covers the website and the CRS. */
const sharedDomain = () => {
  const host = window.location.hostname;
  return host === 'zleeperglobal.com' || host.endsWith('.zleeperglobal.com') ? '.zleeperglobal.com' : '';
};

export const readConsent = (): Consent | null => {
  const m = document.cookie.match(/(?:^|;\s*)zleeper_consent=(granted|denied)/);
  return m ? (m[1] as Consent) : null;
};

export const hasAdConsent = () => readConsent() === 'granted';

/** Hotels' reservation pages are for their guests: no Zleeper tracking and no banner there. */
export const isGuestPage = () => /^\/reservation(\/|$)/i.test(window.location.pathname);

const deleteCookie = (name: string) => {
  const domains = ['', window.location.hostname, sharedDomain()].filter((d, i, all) => all.indexOf(d) === i);
  for (const d of domains) {
    document.cookie = `${name}=; Max-Age=0; Path=/${d ? `; Domain=${d}` : ''}`;
  }
};

/** Removes the advertising cookies Google and Meta set while consent was given. */
const clearAdCookies = () => {
  for (const pair of document.cookie.split(';')) {
    const name = pair.split('=')[0].trim();
    if (/^(_gcl_|_fbp$|_fbc$|_ga$|_ga_|_gid$)/.test(name)) deleteCookie(name);
  }
};

/** Tells Google consent mode (and the Meta Pixel, if loaded) about the choice. */
export const applyConsent = (consent: Consent) => {
  const v = consent;
  window.gtag?.('consent', 'update', {
    ad_storage: v,
    ad_user_data: v,
    ad_personalization: v,
    analytics_storage: v,
  });
  if (consent === 'granted') {
    window.fbq?.('consent', 'grant');
  } else {
    window.fbq?.('consent', 'revoke');
    clearAdCookies();
  }
};

export const saveConsent = (consent: Consent) => {
  const domain = sharedDomain();
  const secure = window.location.protocol === 'https:' ? '; Secure' : '';
  document.cookie = `${COOKIE}=${consent}; Max-Age=${MAX_AGE}; Path=/; SameSite=Lax${domain ? `; Domain=${domain}` : ''}${secure}`;
  applyConsent(consent);
  window.dispatchEvent(new CustomEvent<Consent>(CHANGE_EVENT, { detail: consent }));
};

/** Calls fn with each new choice. Returns the unsubscribe function. */
export const onConsentChange = (fn: (consent: Consent) => void) => {
  const handler = (e: Event) => fn((e as CustomEvent<Consent>).detail);
  window.addEventListener(CHANGE_EVENT, handler);
  return () => window.removeEventListener(CHANGE_EVENT, handler);
};

/** Opens the banner again, for "Cookie settings" links. */
export const openCookieSettings = () => window.dispatchEvent(new Event(OPEN_EVENT));

export const onOpenCookieSettings = (fn: () => void) => {
  window.addEventListener(OPEN_EVENT, fn);
  return () => window.removeEventListener(OPEN_EVENT, fn);
};
