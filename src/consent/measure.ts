// Anonymous cookie banner statistics: how many visitors accept, reject or ignore the banner,
// per traffic source, medium, campaign, ad set, ad, placement and landing page.
// Server side and the privacy review: consent-stats.ts, docs/consent-stats.md.
//
// Stores nothing on the device (no cookie, no local or session storage) and sends no id:
// each event is a count. Click ids are only checked for presence; their values never leave
// the browser. Runs only in builds with VITE_CONSENT_STATS=on.
import { isGuestPage, readConsent } from './consent';
import { readAdParams } from '../tracking/adParams';

type StatEvent = 'page_load' | 'banner_shown' | 'accepted' | 'rejected';
type Origin = 'new' | 'settings';

const enabled = () => import.meta.env.VITE_CONSENT_STATS === 'on';

// Read once, when this page load starts: later SPA navigation and the visitor's own choice
// don't change where they came from or what they had chosen before.
let landing: Record<string, unknown> | null = null;
const getLanding = () => {
  if (landing) return landing;
  const params = new URLSearchParams(window.location.search);
  // The six ad parameters, checked and cleaned (src/tracking/adParams.ts); missing ones are left out.
  const ad = readAdParams(params);
  let ref: string | undefined;
  try {
    ref = document.referrer ? new URL(document.referrer).hostname : undefined;
  } catch {
    ref = undefined;
  }
  landing = {
    path: window.location.pathname,
    consentAtLoad: readConsent() || 'none',
    utm_source: ad.utm_source,
    utm_medium: ad.utm_medium,
    utm_campaign: ad.utm_campaign,
    utm_content: ad.utm_content,
    utm_term: ad.utm_term,
    placement: ad.ad_placement,
    ref,
    fbclid: params.has('fbclid'),
    gclid: params.has('gclid') || params.has('gbraid') || params.has('wbraid'),
  };
  return landing;
};

/**
 * Not counted: automated browsers (navigator.webdriver: Playwright, Selenium …) and the team's
 * own test visits, marked by adding ?zl_test=1 to the URL (only that page load; nothing is saved).
 */
const isTestVisit = () => {
  try {
    return navigator.webdriver === true || new URLSearchParams(window.location.search).has('zl_test');
  } catch {
    return false;
  }
};

// Each event at most once per page load, however often React renders or runs effects.
const sent = new Set<string>();

const send = (event: StatEvent, origin: Origin = 'new') => {
  if (!enabled() || isGuestPage() || isTestVisit()) return;
  const once = `${event}:${origin}`;
  if (sent.has(once)) return;
  sent.add(once);
  try {
    void fetch('/api/consent-stats/event', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ event, origin, ...getLanding() }),
      keepalive: true,
      credentials: 'omit',
    }).catch(() => undefined);
  } catch {
    /* statistics must never break the page */
  }
};

/** Call when the site starts. Also fixes "consent at load" before the banner can change it. */
export const measurePageLoad = () => {
  getLanding();
  send('page_load');
};

/** The banner opened: on its own (no saved choice) or from "Cookie settings". */
export const measureBannerShown = (origin: Origin) => send('banner_shown', origin);

export const measureChoice = (consent: 'granted' | 'denied', origin: Origin) =>
  send(consent === 'granted' ? 'accepted' : 'rejected', origin);
