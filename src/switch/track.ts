// Conversion tracking for the "pindah channel manager" landing page.
//
// Every event goes to two places:
//   1. window.dataLayer (GA4 / Google Tag Manager style), so Google Ads conversions can be
//      set up in GTM without code changes;
//   2. the Meta Pixel as a browser-only custom event (no Conversions API call: these are
//      small engagement signals, and the CAPI endpoint is rate limited).
//
// The funnel steps after sign-up (property setup, trial activation, OTA connected, paid
// subscription) happen in the CRS and the API, not on this website. Their event names are
// listed in FUNNEL_EVENTS so both sides use the same names; see docs/tracking-switch-page.md.

import { hasAdConsent } from '../consent/consent';
import { readAdParams } from '../tracking/adParams';

declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[];
    fbq?: any;
    gtag?: (...args: unknown[]) => void;
  }
}

export const LP_SOURCE = 'alternatif-channel-manager-hotel';
const SOURCE_KEY = 'zleeper_lp_source';

/** Event names shared by the website, the CRS and the API. */
export const FUNNEL_EVENTS = {
  calculatorUsed: 'lp_calculator_used',
  demoEngaged: 'lp_demo_engaged',
  ctaClick: 'lp_cta_click',
  migrationHelp: 'lp_migration_help',
  askTeam: 'lp_ask_team',
  zleepiOpened: 'lp_zleepi_opened',
  zleepiQuestion: 'lp_zleepi_question',
  faqOpened: 'lp_faq_opened',
  videoUnmuted: 'lp_video_unmuted',
  // Fired on /sign-up/success (website).
  signUp: 'sign_up',
  // Fired by the CRS / API (to wire there).
  propertySetup: 'property_setup',
  trialStarted: 'trial_started',
  otaConnected: 'ota_connected',
  subscriptionPaid: 'subscription_paid',
} as const;

const META_NAMES: Record<string, string> = {
  lp_calculator_used: 'CalculatorUsed',
  lp_demo_engaged: 'DemoEngaged',
  lp_cta_click: 'StartSignup',
  lp_zleepi_opened: 'ZleepiOpened',
  lp_migration_help: 'MigrationHelp',
  lp_ask_team: 'AskTeam',
  lp_video_unmuted: 'VideoUnmuted',
};

const once = new Set<string>();

/** Sends one event. With onceKey, the event is sent at most once per page view. */
export function track(event: string, params: Record<string, unknown> = {}, onceKey?: string) {
  if (onceKey) {
    if (once.has(onceKey)) return;
    once.add(onceKey);
  }
  const data = { lp_source: LP_SOURCE, ...params };
  try {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ event, ...data });
    window.gtag?.('event', event, data);
    const meta = META_NAMES[event];
    if (meta) window.fbq?.('trackCustom', meta, data);
  } catch {
    /* tracking must never break the page */
  }
}

/**
 * The click id Google Ads adds. Kept as before for Google Ads attribution; 200 characters at
 * most, URL-safe characters only. fbclid is never read or saved.
 */
const readGclid = (params: URLSearchParams) => {
  const v = (params.get('gclid') || '').trim();
  return /^[A-Za-z0-9_-]{1,200}$/.test(v) ? v : undefined;
};

/** Remembers that the visitor came from this page, so the sign-up can be attributed to it. */
export function rememberSource() {
  try {
    const params = new URLSearchParams(window.location.search);
    // Checked and cleaned in src/tracking/adParams.ts; missing ones are left out.
    const ad = readAdParams(params);
    const gclid = readGclid(params);
    // utm_source, utm_medium, utm_campaign, utm_term and gclid were saved before consent was
    // asked for, and still are (Google Ads attribution unchanged; see docs/consent-stats.md).
    // The ad id, placement and platform are only saved once advertising cookies are accepted.
    const { utm_content, ad_placement, ad_platform, ...basic } = ad;
    const extra = hasAdConsent() ? { utm_content, ad_placement, ad_platform } : {};
    const saved = JSON.parse(
      JSON.stringify({ page: LP_SOURCE, at: Date.now(), ...basic, ...extra, ...(gclid ? { gclid } : {}) }),
    );
    localStorage.setItem(SOURCE_KEY, JSON.stringify(saved));
    // The sign-up page follows the saved language; open it in Bahasa Indonesia unless the visitor chose another.
    if (!localStorage.getItem('zleeper_language')) localStorage.setItem('zleeper_language', 'id');
  } catch {
    /* private mode */
  }
}

/** The saved landing-page source (within 30 days), for the sign-up success event. Values are checked again on the way out. */
export function readSource(): Record<string, unknown> | null {
  try {
    const v = JSON.parse(localStorage.getItem(SOURCE_KEY) || 'null');
    if (!v || typeof v !== 'object' || typeof v.at !== 'number' || Date.now() - v.at >= 30 * 864e5) return null;
    // Rebuild from the known keys only, so an edited or older entry can't add other fields.
    const p = new URLSearchParams();
    for (const k of ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term', 'gclid']) {
      if (typeof v[k] === 'string') p.set(k, v[k]);
    }
    if (typeof v.ad_placement === 'string') p.set('placement', v.ad_placement);
    const gclid = readGclid(p);
    return { page: LP_SOURCE, at: v.at, ...readAdParams(p), ...(gclid ? { gclid } : {}) };
  } catch {
    return null;
  }
}

/** Sign-up URL with the source attached. */
export const SIGNUP_URL = `/sign-up?ref=${LP_SOURCE}`;

/** Call from a CTA's onClick before navigating to sign-up. */
export function startSignup(placement: string, extra: Record<string, unknown> = {}) {
  rememberSource();
  track(FUNNEL_EVENTS.ctaClick, { placement, ...extra });
}
