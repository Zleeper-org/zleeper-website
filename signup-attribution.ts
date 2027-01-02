// First-touch attribution sent with a sign-up (docs/acquisition-analytics.md, part 2).
//
// The browser sends its saved first touch (src/tracking/firstTouch.ts) only while advertising
// cookies are accepted. This server checks that again from the request's own zleeper_consent
// cookie, classifies the touch with the labels of the anonymous statistics (consent-stats.ts),
// and passes only those labels to the CRS backend. Anything else the browser sent is dropped.
import { classify, NONE } from "./consent-stats.js";

export interface SignUpAttribution {
  source: string;
  medium?: string;
  campaign?: string;
  adset?: string;
  ad?: string;
  placement?: string;
  landing_page?: string;
  captured_at?: string;
}

const MAX_AGE = 31 * 864e5;

/** True when the request carries zleeper_consent=granted. */
export const requestHasAdConsent = (cookieHeader: unknown) =>
  typeof cookieHeader === "string" && /(?:^|;\s*)zleeper_consent=granted(?:;|$)/.test(cookieHeader);

/** The labels to store with the new account, or undefined (no consent, or nothing usable). */
export function signUpAttribution(raw: unknown, cookieHeader: unknown, now = Date.now()): SignUpAttribution | undefined {
  if (!requestHasAdConsent(cookieHeader) || !raw || typeof raw !== "object" || Array.isArray(raw)) return undefined;
  const t = raw as Record<string, unknown>;
  const l = classify({
    utm_source: t.utm_source,
    utm_medium: t.utm_medium,
    utm_campaign: t.utm_campaign,
    utm_content: t.utm_content,
    utm_term: t.utm_term,
    placement: t.placement,
    ref: t.ref,
    fbclid: t.fbclid === true,
    gclid: t.gclid === true,
    path: t.path,
  });
  const opt = (v: string) => (v === NONE ? undefined : v);
  const at = typeof t.at === "number" && Number.isFinite(t.at) && t.at <= now + 5 * 60e3 && now - t.at <= MAX_AGE ? t.at : undefined;
  const out: SignUpAttribution = {
    source: l.source,
    medium: opt(l.medium),
    campaign: opt(l.campaign),
    adset: opt(l.adset),
    ad: opt(l.ad),
    placement: opt(l.placement),
    landing_page: typeof t.path === "string" ? l.page : undefined,
    captured_at: at === undefined ? undefined : new Date(at).toISOString(),
  };
  return JSON.parse(JSON.stringify(out));
}
