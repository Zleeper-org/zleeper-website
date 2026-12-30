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

/** Remembers that the visitor came from this page, so the sign-up can be attributed to it. */
export function rememberSource() {
  try {
    const params = new URLSearchParams(window.location.search);
    const utm = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'gclid']
      .map((k) => [k, params.get(k)] as const)
      .filter(([, v]) => v);
    localStorage.setItem(SOURCE_KEY, JSON.stringify({ page: LP_SOURCE, at: Date.now(), ...Object.fromEntries(utm) }));
    // The sign-up page follows the saved language; open it in Bahasa Indonesia unless the visitor chose another.
    if (!localStorage.getItem('zleeper_language')) localStorage.setItem('zleeper_language', 'id');
  } catch {
    /* private mode */
  }
}

/** The saved landing-page source (within 30 days), for the sign-up success event. */
export function readSource(): Record<string, unknown> | null {
  try {
    const v = JSON.parse(localStorage.getItem(SOURCE_KEY) || 'null');
    return v && Date.now() - v.at < 30 * 864e5 ? v : null;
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
