// Ad campaign parameters from the landing URL, checked and cleaned in one place.
//
// Meta Ads add these to every ad link:
//   utm_source={{site_source_name}}&utm_medium=paid_social&utm_campaign={{campaign.id}}
//   &utm_content={{ad.id}}&utm_term={{adset.id}}&placement={{placement}}
//
// Rules:
// - A value that is missing, empty or fails its check is left out (never an error).
// - Campaign, ad set and ad ids stay strings: Meta's ids are longer than a JavaScript number
//   can hold exactly (e.g. 120212345678901234).
// - Click ids are never read here: fbclid is not kept at all, and gclid stays with the
//   Google Ads code in src/switch/track.ts.
// - Anything that could be personal (an e-mail address, spaces-and-digits phone numbers,
//   URLs) fails the checks, so it is dropped.
//
// Meta's placement is returned as `ad_placement`, because the site's own events already use
// `placement` for which button was clicked.

export interface AdParams {
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  utm_content?: string;
  utm_term?: string;
  ad_placement?: string;
  /** Readable platform for a known utm_source: Facebook, Instagram, Audience Network, Messenger. */
  ad_platform?: AdPlatform;
}

export type AdPlatform = 'Facebook' | 'Instagram' | 'Audience Network' | 'Messenger';

/** Meta's {{site_source_name}} values. */
export const META_PLATFORMS: Record<string, AdPlatform> = {
  fb: 'Facebook',
  ig: 'Instagram',
  an: 'Audience Network',
  msg: 'Messenger',
};

// Letters, digits and _ - . only: covers Meta's values (fb, paid_social, Facebook_Mobile_Feed,
// numeric ids) and normal hand-written tags (google, cpc, spring-sale).
const TAG = /^[a-z0-9._-]{1,64}$/;
// Campaign, ad and ad set: a numeric id from Meta, or a hand-written name from other links.
const ID_OR_NAME = /^[A-Za-z0-9._-]{1,100}$/;

/** Trims a raw URL value; null for anything that isn't a non-empty string. */
const raw = (v: unknown): string | null => {
  if (typeof v !== 'string') return null;
  const t = v.trim();
  return t ? t : null;
};

/** A short tag, lower case (utm_source, utm_medium, placement). */
export const cleanTag = (v: unknown): string | undefined => {
  const t = raw(v)?.toLowerCase();
  return t && TAG.test(t) ? t : undefined;
};

/** A campaign, ad set or ad id (or name), case kept. */
export const cleanId = (v: unknown): string | undefined => {
  const t = raw(v);
  return t && ID_OR_NAME.test(t) ? t : undefined;
};

export const platformFor = (source: string | undefined): AdPlatform | undefined =>
  source ? META_PLATFORMS[source] : undefined;

/** Reads the ad parameters from a query string (e.g. window.location.search). Missing or invalid values are left out. */
export function readAdParams(search: string | URLSearchParams): AdParams {
  let params: URLSearchParams;
  try {
    params = typeof search === 'string' ? new URLSearchParams(search) : search;
  } catch {
    return {};
  }
  const out: AdParams = {
    utm_source: cleanTag(params.get('utm_source')),
    utm_medium: cleanTag(params.get('utm_medium')),
    utm_campaign: cleanId(params.get('utm_campaign')),
    utm_content: cleanId(params.get('utm_content')),
    utm_term: cleanId(params.get('utm_term')),
    ad_placement: cleanTag(params.get('placement')),
  };
  out.ad_platform = platformFor(out.utm_source);
  // Drop the keys that have no value, so spreading the result never adds empty fields.
  return Object.fromEntries(Object.entries(out).filter(([, v]) => v !== undefined)) as AdParams;
}
