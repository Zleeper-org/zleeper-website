// Where a visitor first came from, for the account they may create: only with consent.
// See docs/acquisition-analytics.md (part 2).
//
// Saved on the device only when the visitor accepted advertising cookies, either before this
// page load or on this page through the banner. Deleted when they reject. Only the cleaned ad
// parameters are kept, with the referrer's host name, the landing path and whether the URL had a
// click id (true/false). No click id value, no IP and no visitor id is kept. At sign-up the server
// classifies it with the same labels as the anonymous statistics (consent-stats.ts).
import { hasAdConsent, isGuestPage, onConsentChange, readConsent } from '../consent/consent';
import { readAdParams } from './adParams';

const KEY = 'zl_first_touch';
const MAX_AGE = 30 * 864e5;

export interface FirstTouch {
  at: number;
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  utm_content?: string;
  utm_term?: string;
  placement?: string;
  /** The referrer's host name only. */
  ref?: string;
  fbclid?: boolean;
  gclid?: boolean;
  path?: string;
}

const HOST = /^[a-z0-9.-]{1,253}$/;
const PATH = /^\/[A-Za-z0-9/._-]{0,200}$/;

/** This page load's landing details, read once when it starts. */
let landing: FirstTouch | null = null;
const readLanding = (): FirstTouch => {
  if (landing) return landing;
  const params = new URLSearchParams(window.location.search);
  const ad = readAdParams(params);
  let ref: string | undefined;
  try {
    const h = document.referrer ? new URL(document.referrer).hostname.toLowerCase() : '';
    ref = HOST.test(h) ? h : undefined;
  } catch {
    ref = undefined;
  }
  const path = window.location.pathname;
  landing = {
    at: Date.now(),
    utm_source: ad.utm_source,
    utm_medium: ad.utm_medium,
    utm_campaign: ad.utm_campaign,
    utm_content: ad.utm_content,
    utm_term: ad.utm_term,
    placement: ad.ad_placement,
    ref,
    fbclid: params.has('fbclid'),
    gclid: params.has('gclid') || params.has('gbraid') || params.has('wbraid'),
    path: PATH.test(path) ? path : undefined,
  };
  return landing;
};

const remove = () => {
  try {
    localStorage.removeItem(KEY);
  } catch {
    /* private mode */
  }
};

/** Saves this landing as the first touch, unless an earlier one (within 30 days) is kept. */
const save = () => {
  if (!hasAdConsent() || isGuestPage()) return;
  try {
    if (readFirstTouch()) return; // first touch: never overwritten
    localStorage.setItem(KEY, JSON.stringify(readLanding()));
  } catch {
    /* private mode */
  }
};

let started = false;

/** Call once when the site starts (safe to call again: it runs once per page load). */
export function captureFirstTouch() {
  if (started) return;
  started = true;
  readLanding(); // before SPA navigation can change the URL
  if (readConsent() === 'denied') remove();
  else save();
  onConsentChange((c) => (c === 'granted' ? save() : remove()));
}

/** The saved first touch, re-checked, only while advertising cookies are accepted. */
export function readFirstTouch(): FirstTouch | null {
  if (!hasAdConsent()) return null;
  try {
    const v = JSON.parse(localStorage.getItem(KEY) || 'null');
    if (!v || typeof v !== 'object' || typeof v.at !== 'number') return null;
    const now = Date.now();
    if (now - v.at >= MAX_AGE || v.at > now + 5 * 60e3) return null;
    // Rebuild from the known keys only, cleaned again, so an edited entry can't add anything.
    const p = new URLSearchParams();
    for (const k of ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term', 'placement']) {
      if (typeof v[k] === 'string') p.set(k, v[k]);
    }
    const ad = readAdParams(p);
    const out: FirstTouch = {
      at: v.at,
      utm_source: ad.utm_source,
      utm_medium: ad.utm_medium,
      utm_campaign: ad.utm_campaign,
      utm_content: ad.utm_content,
      utm_term: ad.utm_term,
      placement: ad.ad_placement,
      ref: typeof v.ref === 'string' && HOST.test(v.ref) ? v.ref : undefined,
      fbclid: v.fbclid === true,
      gclid: v.gclid === true,
      path: typeof v.path === 'string' && PATH.test(v.path) ? v.path : undefined,
    };
    return JSON.parse(JSON.stringify(out));
  } catch {
    return null;
  }
}

/** For tests: forget this page load's state. */
export const resetFirstTouchForTest = () => {
  landing = null;
  started = false;
};
