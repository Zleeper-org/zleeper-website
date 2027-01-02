// Anonymous, cookieless counts of how visitors answer the cookie banner, per hour, traffic
// source, medium, campaign, ad set, ad, placement and landing page. See docs/consent-stats.md.
//
// What is kept: whole-number counters under checked labels, nothing else. No IP address, user
// agent, click id, URL, referrer, or any id that could tell two visits or two people apart.
// The browser sends a few hints (cleaned ad parameters, the referrer's host name, whether a
// click id was present); they are turned into labels here and the rest is dropped.

import { cleanId, cleanTag } from "./src/tracking/adParams.js";

// ───────── Labels ─────────

export const EVENTS = ["page_load", "banner_shown", "accepted", "rejected"] as const;
export type StatEvent = (typeof EVENTS)[number];

/** How the banner was opened: on its own for a visitor with no saved choice, or from "Cookie settings". */
export const ORIGINS = ["new", "settings"] as const;
export type Origin = (typeof ORIGINS)[number];

/** The saved choice when the page loaded: "granted" / "denied" are returning visitors, "none" gets a new banner. */
export const CONSENT_AT_LOAD = ["granted", "denied", "none"] as const;
export type ConsentAtLoad = (typeof CONSENT_AT_LOAD)[number];

export const SOURCES = [
  "facebook",
  "instagram",
  "messenger",
  "audience_network",
  "meta_unknown", // a Meta click we can't place (fbclid with no other hint, Threads, utm_source=meta)
  "google_ads",
  "other_paid", // another source tagged with a paid medium (cpc, paid_social …)
  "organic_search",
  "organic_social",
  "referral", // another website, or a tagged non-paid link such as an e-mail
  "direct", // no referrer and no campaign tags
  "internal", // a full page load from another zleeperglobal.com page
  "unknown", // a utm_source we don't recognise, with no medium
] as const;
export type Source = (typeof SOURCES)[number];

/** Meta's {{site_source_name}} values and common spellings, by source label. */
const META_SOURCE: Record<string, Source> = {
  fb: "facebook",
  facebook: "facebook",
  "facebook.com": "facebook",
  "m.facebook.com": "facebook",
  "l.facebook.com": "facebook",
  ig: "instagram",
  instagram: "instagram",
  "instagram.com": "instagram",
  "l.instagram.com": "instagram",
  msg: "messenger",
  messenger: "messenger",
  an: "audience_network",
  audience_network: "audience_network",
  "audience-network": "audience_network",
  th: "meta_unknown",
  threads: "meta_unknown",
  meta: "meta_unknown",
  facebook_ads: "meta_unknown",
  meta_ads: "meta_unknown",
};
const META_SOURCES = new Set<Source>(["facebook", "instagram", "messenger", "audience_network", "meta_unknown"]);
export const isMetaSource = (s: Source) => META_SOURCES.has(s);

/** Landing pages, by path. Anything else is "other"; hotels' reservation pages are never counted. */
export const PAGES = ["home", "switch_id", "signup", "blog", "connectivities", "legal", "other"] as const;
export type Page = (typeof PAGES)[number];

/** Ad labels: "none" (not in the URL), "other" (in the URL but failed the checks), "overflow" (the day's cap on new combinations was reached). */
export const NONE = "none";
export const OTHER = "other";
export const OVERFLOW = "overflow";

// ───────── Classifying a visit ─────────

/** What the browser sends. All optional; anything unexpected is treated as missing. */
export interface RawHints {
  utm_source?: unknown;
  utm_medium?: unknown;
  utm_campaign?: unknown;
  utm_content?: unknown;
  utm_term?: unknown;
  placement?: unknown;
  /** The referrer's host name only, e.g. "l.facebook.com". */
  ref?: unknown;
  /** True when the landing URL had fbclid (the value itself is never sent). */
  fbclid?: unknown;
  /** True when the landing URL had gclid, gbraid or wbraid (the value itself is never sent). */
  gclid?: unknown;
  /** The landing page path. */
  path?: unknown;
}

export interface Labels {
  source: Source;
  medium: string;
  /** utm_campaign: Meta campaign id. */
  campaign: string;
  /** utm_term: Meta ad set id. */
  adset: string;
  /** utm_content: Meta ad id. */
  ad: string;
  /** placement: Meta placement, e.g. facebook_reels. */
  placement: string;
  page: Page;
}

const PAID_MEDIUMS = new Set([
  "cpc", "ppc", "cpm", "cpv", "paid", "paid_social", "paidsocial", "paid-social", "social_paid", "social-paid",
  "paid_search", "paidsearch", "paid-search", "sem", "display", "ads", "ad", "advertising",
]);
const SEARCH_MEDIUMS = new Set(["organic", "organic_search", "seo"]);
const SOCIAL_MEDIUMS = new Set(["social", "social_media", "social-media", "organic_social", "social_organic", "sm", "post"]);
const GOOGLE_SOURCES = new Set(["google", "adwords", "googleads", "google_ads", "google-ads"]);
const SEARCH_SOURCES = new Set(["google", "bing", "yahoo", "duckduckgo", "baidu", "yandex", "ecosia", "naver"]);
const SOCIAL_SOURCES = new Set(["linkedin", "twitter", "x", "tiktok", "youtube", "whatsapp", "pinterest", "reddit", "telegram", "line"]);

const OWN_HOSTS = /(^|\.)zleeperglobal\.com$|^localhost$|^127\.0\.0\.1$/;
const FACEBOOK_HOSTS = /(^|\.)facebook\.com$|(^|\.)fb\.com$|(^|\.)fb\.me$/;
const INSTAGRAM_HOSTS = /(^|\.)instagram\.com$/;
const MESSENGER_HOSTS = /(^|\.)messenger\.com$/;
const SEARCH_HOSTS = /(^|\.)(google|bing|yahoo|duckduckgo|baidu|yandex|ecosia|naver)\.[a-z.]+$|(^|\.)search\.brave\.com$/;
const SOCIAL_HOSTS =
  /(^|\.)(facebook|fb|instagram|messenger|threads|linkedin|lnkd|twitter|x|t|tiktok|youtube|youtu|whatsapp|wa|pinterest|reddit|telegram|line)\.(com|co|me|in|net|be|org)$/;

/** A host name as sent by the browser, or "" if it doesn't look like one. */
const host = (v: unknown) => {
  const h = typeof v === "string" ? v.trim().toLowerCase() : "";
  return /^[a-z0-9.-]{1,253}$/.test(h) ? h : "";
};

export function classifySource(h: RawHints): Source {
  const src = cleanTag(h.utm_source) || "";
  const medium = cleanTag(h.utm_medium) || "";
  const ref = host(h.ref);
  const paid = PAID_MEDIUMS.has(medium);
  const notPaid = medium !== "" && !paid; // explicitly tagged as something else, e.g. utm_medium=social

  // Google Ads: auto-tagging adds gclid (gbraid / wbraid on iOS); manual tags say google + a paid medium.
  if (h.gclid === true || (GOOGLE_SOURCES.has(src) && paid)) return "google_ads";

  const meta = META_SOURCE[src];
  if (meta) return notPaid ? "organic_social" : meta;
  if (!src && h.fbclid === true) {
    // fbclid alone: Meta uses one click id for every platform; the in-app browser sometimes leaves the referrer.
    if (FACEBOOK_HOSTS.test(ref)) return "facebook";
    if (INSTAGRAM_HOSTS.test(ref)) return "instagram";
    if (MESSENGER_HOSTS.test(ref)) return "messenger";
    return "meta_unknown";
  }

  if (src) {
    if (paid) return "other_paid";
    if (SEARCH_SOURCES.has(src) && (medium === "" || SEARCH_MEDIUMS.has(medium))) return "organic_search";
    if (SOCIAL_SOURCES.has(src) || SOCIAL_MEDIUMS.has(medium)) return "organic_social";
    return notPaid ? "referral" : "unknown";
  }
  if (ref && OWN_HOSTS.test(ref)) return "internal";
  if (ref && SEARCH_HOSTS.test(ref)) return "organic_search";
  if (ref && SOCIAL_HOSTS.test(ref)) return "organic_social";
  if (ref) return "referral";
  return "direct";
}

export function classifyPage(v: unknown): Page {
  const p = typeof v === "string" ? v.toLowerCase().replace(/\/+$/, "") || "/" : "";
  if (!p.startsWith("/")) return "other";
  if (p === "/") return "home";
  if (p === "/alternatif-channel-manager-hotel") return "switch_id";
  if (["/sign-up", "/sign-up/success", "/signup", "/register"].includes(p)) return "signup";
  if (p.startsWith("/blog") || p.startsWith("/insights") || p.startsWith("/article")) return "blog";
  if (["/connectivities", "/connectivity", "/channels", "/ota-channels"].includes(p)) return "connectivities";
  if (p.startsWith("/privacy") || p.startsWith("/terms")) return "legal";
  return "other";
}

/** Hotels' reservation pages are their guests' pages: no Zleeper measurement there. */
export const isGuestPath = (v: unknown) => typeof v === "string" && /^\/reservation(\/|$)/i.test(v);

/** Meta's campaign, ad set and ad ids: digits only (they are 15–20 digits today). */
const META_ID = /^\d{5,25}$/;
const RESERVED = new Set([NONE, OTHER, OVERFLOW]);

/** A checked, lower-case label, or none / other. Reserved words count as "other" so they can't be faked. */
const label = (v: unknown, clean: (v: unknown) => string | undefined, max: number) => {
  if (v === undefined || v === null || v === "") return NONE;
  const c = clean(v)?.toLowerCase();
  if (!c || c.length > max || RESERVED.has(c)) return OTHER;
  return c;
};

/**
 * Campaign, ad set and ad: any valid value is kept, including new ones, with no list to keep up.
 * From a Meta source they must be numeric ids; names typed in Ads Manager ({{campaign.name}}) are
 * free text and count as "other".
 */
const adId = (v: unknown, source: Source) => {
  const l = label(v, cleanId, 64);
  if (l === NONE || l === OTHER) return l;
  return isMetaSource(source) && !META_ID.test(l) ? OTHER : l;
};

export const classify = (h: RawHints): Labels => {
  const source = classifySource(h);
  return {
    source,
    medium: label(h.utm_medium, cleanTag, 64),
    campaign: adId(h.utm_campaign, source),
    adset: adId(h.utm_term, source),
    ad: adId(h.utm_content, source),
    placement: label(h.placement, cleanTag, 64),
    page: classifyPage(h.path),
  };
};

// ───────── Counter keys ─────────

export interface Dims extends Labels {
  event: StatEvent;
  origin: Origin;
  consentAtLoad: ConsentAtLoad;
}

const FIELD_ORDER = ["event", "origin", "consentAtLoad", "source", "medium", "campaign", "adset", "ad", "placement", "page"] as const;
const FREE_LABEL = /^[a-z0-9._-]{1,64}$/;

export const fieldFor = (d: Dims) => FIELD_ORDER.map((k) => d[k]).join("|");

/** The same event with its ad labels replaced by "overflow": used once the day's cap on new combinations is reached. */
export const overflowFieldFor = (d: Dims) =>
  fieldFor({ ...d, medium: OVERFLOW, campaign: OVERFLOW, adset: OVERFLOW, ad: OVERFLOW, placement: OVERFLOW });

export const parseField = (f: string): Dims | null => {
  const parts = f.split("|");
  if (parts.length !== FIELD_ORDER.length) return null;
  const [event, origin, consentAtLoad, source, medium, campaign, adset, ad, placement, page] = parts;
  if (
    !EVENTS.includes(event as StatEvent) ||
    !ORIGINS.includes(origin as Origin) ||
    !CONSENT_AT_LOAD.includes(consentAtLoad as ConsentAtLoad) ||
    !SOURCES.includes(source as Source) ||
    !PAGES.includes(page as Page) ||
    ![medium, campaign, adset, ad, placement].every((v) => FREE_LABEL.test(v))
  )
    return null;
  return { event, origin, consentAtLoad, source, medium, campaign, adset, ad, placement, page } as Dims;
};

/** Checks an event body. Returns the dimensions to count, or null to ignore it. */
export function parseEvent(body: any): Dims | null {
  if (!body || typeof body !== "object") return null;
  const event = body.event;
  if (!EVENTS.includes(event)) return null;
  if (isGuestPath(body.path)) return null;
  const consentAtLoad: ConsentAtLoad = CONSENT_AT_LOAD.includes(body.consentAtLoad) ? body.consentAtLoad : "none";
  // A page load has no banner origin; keep one value so page loads are counted under one key.
  const origin: Origin = event !== "page_load" && body.origin === "settings" ? "settings" : "new";
  return { event, origin, consentAtLoad, ...classify(body) };
}

// ───────── Time ─────────
//
// Counters are kept per UTC hour, so a report can be read in any time zone with whole-hour
// offsets (WITA, WIB, AEDT …). Zones with half-hour offsets (e.g. Adelaide, India) are
// attributed by the hour's start, so a day's edges can be off by up to 30 minutes.

export const DEFAULT_TIMEZONE = "Asia/Makassar";

/** "2027-01-02T05": the UTC hour of t. */
export const hourBucket = (t = Date.now()) => new Date(Math.floor(t / 36e5) * 36e5).toISOString().slice(0, 13);

export const isTimezone = (tz: unknown): tz is string => {
  if (typeof tz !== "string" || !tz || tz.length > 64) return false;
  try {
    new Intl.DateTimeFormat("en-US", { timeZone: tz });
    return true;
  } catch {
    return false;
  }
};

const fmtCache = new Map<string, Intl.DateTimeFormat>();
const parts = (t: number, tz: string) => {
  let f = fmtCache.get(tz);
  if (!f) {
    f = new Intl.DateTimeFormat("en-CA", {
      timeZone: tz, hourCycle: "h23", year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit",
    });
    fmtCache.set(tz, f);
  }
  return Object.fromEntries(f.formatToParts(new Date(t)).map((x) => [x.type, x.value]));
};

/** The local date ("2027-01-02") at instant t in tz. */
export const localDate = (t: number, tz: string) => {
  const p = parts(t, tz);
  return `${p.year}-${p.month}-${p.day}`;
};

/** Today in tz, or the day `d` falls on. */
export const statDate = (d = new Date(), tz = DEFAULT_TIMEZONE) => localDate(d.getTime(), tz);

/** tz's offset from UTC at instant t, in ms. */
const offsetAt = (t: number, tz: string) => {
  const p = parts(t, tz);
  return Date.UTC(+p.year, +p.month - 1, +p.day, +p.hour, +p.minute) - Math.floor(t / 6e4) * 6e4;
};

/** The instant local midnight starts on `date` in tz. */
export const localMidnight = (date: string, tz: string) => {
  const guess = Date.parse(`${date}T00:00:00Z`);
  const first = guess - offsetAt(guess, tz);
  return guess - offsetAt(first, tz);
};

const nextDate = (d: string) => new Date(Date.parse(`${d}T00:00:00Z`) + 864e5).toISOString().slice(0, 10);

/** Every UTC hour bucket that starts within the local dates from..to (both included) in tz. */
export const hoursBetween = (from: string, to: string, tz: string) => {
  const start = Math.ceil(localMidnight(from, tz) / 36e5) * 36e5;
  const end = localMidnight(nextDate(to), tz);
  const out: string[] = [];
  for (let t = start; t < end; t += 36e5) out.push(hourBucket(t));
  return out;
};

const DATE = /^\d{4}-\d{2}-\d{2}$/;
export const isDate = (v: unknown): v is string =>
  typeof v === "string" && DATE.test(v) && !Number.isNaN(Date.parse(`${v}T00:00:00Z`)) && new Date(`${v}T00:00:00Z`).toISOString().startsWith(v);

/** Every date from `from` to `to`, both included. */
export const datesBetween = (from: string, to: string) => {
  const out: string[] = [];
  for (let t = Date.parse(`${from}T00:00:00Z`); t <= Date.parse(`${to}T00:00:00Z`); t += 864e5) {
    out.push(new Date(t).toISOString().slice(0, 10));
  }
  return out;
};

// ───────── Storage ─────────

export interface StatsLimits {
  /** New label combinations allowed per UTC day; past it, events count under "overflow" ad labels. */
  maxNewPerDay: number;
  /** How long an hour's counters are kept, in seconds. */
  keepSeconds: number;
}

export const DEFAULT_LIMITS: StatsLimits = { maxNewPerDay: 10_000, keepSeconds: 400 * 86400 };

export interface StatsStore {
  kind: "redis" | "memory";
  /** Adds 1 to `field` in the hour, or to `overflowField` if `field` is new and the day's cap is reached. Returns true when it overflowed. */
  incr(hour: string, field: string, overflowField: string, limits: StatsLimits): Promise<boolean>;
  /** Counters per hour, for the hours given (hours with nothing are left out). */
  read(hours: string[]): Promise<Record<string, Record<string, number>>>;
}

const keyFor = (hour: string) => `consent-stats:h:${hour}`;
const newKeyFor = (hour: string) => `consent-stats:new:${hour.slice(0, 10)}`;

// One atomic step: count the field if it already exists or the day still has room for new
// combinations, otherwise count the overflow field. Keeps the stored labels bounded whatever is posted.
const INCR_SCRIPT = `
local field = ARGV[1]
if redis.call('HEXISTS', KEYS[1], field) == 0 then
  local n = tonumber(redis.call('GET', KEYS[2]) or '0')
  if n >= tonumber(ARGV[3]) then
    field = ARGV[2]
  else
    redis.call('INCR', KEYS[2])
    redis.call('EXPIRE', KEYS[2], 172800)
  end
end
redis.call('HINCRBY', KEYS[1], field, 1)
redis.call('EXPIRE', KEYS[1], tonumber(ARGV[4]))
if field == ARGV[2] and ARGV[1] ~= ARGV[2] then return 1 end
return 0`;

/** Upstash Redis over its REST API (Vercel's Upstash integration sets KV_REST_API_URL / _TOKEN). */
export function redisStore(url: string, token: string, fetchFn: typeof fetch = fetch): StatsStore {
  const base = url.replace(/\/+$/, "");
  const pipeline = async (commands: (string | number)[][]) => {
    const r = await fetchFn(`${base}/pipeline`, {
      method: "POST",
      headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
      body: JSON.stringify(commands),
      signal: AbortSignal.timeout(10_000),
    });
    if (!r.ok) throw new Error(`redis ${r.status}`);
    const out = (await r.json()) as { result?: unknown; error?: string }[];
    const failed = out.find((x) => x.error);
    if (failed) throw new Error(`redis: ${failed.error}`);
    return out.map((x) => x.result);
  };
  return {
    kind: "redis",
    async incr(hour, field, overflowField, limits) {
      const [res] = await pipeline([
        ["EVAL", INCR_SCRIPT, 2, keyFor(hour), newKeyFor(hour), field, overflowField, limits.maxNewPerDay, limits.keepSeconds],
      ]);
      return Number(res) === 1;
    },
    async read(hours) {
      const out: Record<string, Record<string, number>> = {};
      // Up to 24 × 400 hours: read in batches so each request stays small.
      for (let i = 0; i < hours.length; i += 480) {
        const batch = hours.slice(i, i + 480);
        const results = await pipeline(batch.map((h) => ["HGETALL", keyFor(h)]));
        results.forEach((res, j) => {
          // HGETALL answers [field, value, field, value, …] over REST.
          if (!Array.isArray(res) || !res.length) return;
          const counts: Record<string, number> = {};
          for (let k = 0; k + 1 < res.length; k += 2) counts[String(res[k])] = Number(res[k + 1]) || 0;
          out[batch[j]] = counts;
        });
      }
      return out;
    },
  };
}

/** In this process only: for local development and tests. Lost on restart. */
export function memoryStore(): StatsStore {
  const hours = new Map<string, Map<string, number>>();
  const newPerDay = new Map<string, number>();
  return {
    kind: "memory",
    async incr(hour, field, overflowField, limits) {
      const counts = hours.get(hour) || new Map<string, number>();
      let f = field;
      if (!counts.has(field)) {
        const day = hour.slice(0, 10);
        const n = newPerDay.get(day) || 0;
        if (n >= limits.maxNewPerDay) f = overflowField;
        else newPerDay.set(day, n + 1);
      }
      counts.set(f, (counts.get(f) || 0) + 1);
      hours.set(hour, counts);
      return f !== field;
    },
    async read(list) {
      const out: Record<string, Record<string, number>> = {};
      for (const h of list) {
        const counts = hours.get(h);
        if (counts) out[h] = Object.fromEntries(counts);
      }
      return out;
    },
  };
}

// ───────── Report ─────────

export const GROUP_BY = ["date", "source", "medium", "campaign", "adset", "ad", "placement", "page", "consent_at_load"] as const;
export type GroupBy = (typeof GROUP_BY)[number];

/** Filters: each a list of allowed values; empty or missing means all. Combined with AND. */
export const FILTERS = ["source", "medium", "campaign", "adset", "ad", "placement", "page", "consent_at_load"] as const;
export type FilterKey = (typeof FILTERS)[number];
export type ReportFilter = Partial<Record<FilterKey, string[]>>;

export interface Metrics {
  /** Full page loads of the site (not in-app navigation). */
  page_loads: number;
  /** Page loads by returning visitors who had already accepted / rejected, and by visitors with no choice yet. */
  loads_consent_granted: number;
  loads_consent_denied: number;
  loads_no_choice_yet: number;
  /** New banners (no saved choice): the banner impressions the rates are based on. */
  banners_new: number;
  accepted_new: number;
  rejected_new: number;
  /** banners_new − accepted_new − rejected_new: closed the tab, navigated away or kept browsing. */
  no_choice_new_est: number;
  acceptance_rate: number | null;
  rejection_rate: number | null;
  no_choice_rate_est: number | null;
  /** Choices changed later from "Cookie settings" (not in the rates). */
  settings_opened: number;
  accepted_in_settings: number;
  rejected_in_settings: number;
  /** Share of page loads where advertising cookies were allowed by the end: (already granted + accepted on a new banner) / page loads. */
  ad_consent_share_of_loads_est: number | null;
}

const emptyCounts = () => ({
  page_loads: 0,
  loads_consent_granted: 0,
  loads_consent_denied: 0,
  loads_no_choice_yet: 0,
  banners_new: 0,
  accepted_new: 0,
  rejected_new: 0,
  settings_opened: 0,
  accepted_in_settings: 0,
  rejected_in_settings: 0,
});
type Counts = ReturnType<typeof emptyCounts>;

const add = (c: Counts, d: Dims, n: number) => {
  if (d.event === "page_load") {
    c.page_loads += n;
    if (d.consentAtLoad === "granted") c.loads_consent_granted += n;
    else if (d.consentAtLoad === "denied") c.loads_consent_denied += n;
    else c.loads_no_choice_yet += n;
    return;
  }
  const s = d.origin === "settings";
  if (d.event === "banner_shown") s ? (c.settings_opened += n) : (c.banners_new += n);
  else if (d.event === "accepted") s ? (c.accepted_in_settings += n) : (c.accepted_new += n);
  else if (d.event === "rejected") s ? (c.rejected_in_settings += n) : (c.rejected_new += n);
};

const ratio = (a: number, b: number) => (b > 0 ? Math.round((a / b) * 10000) / 10000 : null);

export const metrics = (c: Counts): Metrics => {
  // A banner can be answered on a later page load of the same visit, so clamp at zero.
  const noChoice = Math.max(0, c.banners_new - c.accepted_new - c.rejected_new);
  return {
    ...c,
    no_choice_new_est: noChoice,
    acceptance_rate: ratio(c.accepted_new, c.banners_new),
    rejection_rate: ratio(c.rejected_new, c.banners_new),
    no_choice_rate_est: ratio(noChoice, c.banners_new),
    ad_consent_share_of_loads_est: ratio(Math.min(c.page_loads, c.loads_consent_granted + c.accepted_new), c.page_loads),
  };
};

export type Row = Partial<Record<GroupBy, string>> & Metrics;

const valueOf = (d: Dims, date: string, k: GroupBy | FilterKey): string =>
  k === "date" ? date : k === "consent_at_load" ? d.consentAtLoad : (d as unknown as Record<string, string>)[k];

/** Adds up stored counters into rows grouped by `groupBy`, plus the total and the events that hit the cap. */
export function buildReport(
  hours: Record<string, Record<string, number>>,
  groupBy: GroupBy[],
  filter: ReportFilter = {},
  tz = DEFAULT_TIMEZONE,
): { total: Metrics; overflow_events: number; rows: Row[] } {
  const total = emptyCounts();
  let overflow = 0;
  const groups = new Map<string, { key: Partial<Record<GroupBy, string>>; counts: Counts }>();
  const active = FILTERS.filter((k) => filter[k]?.length);
  for (const [hour, fields] of Object.entries(hours)) {
    const date = localDate(Date.parse(`${hour}:00:00Z`), tz);
    for (const [field, n] of Object.entries(fields)) {
      const d = parseField(field);
      if (!d || !(n > 0)) continue;
      if (active.some((k) => !filter[k]!.includes(valueOf(d, date, k)))) continue;
      add(total, d, n);
      if (d.campaign === OVERFLOW) overflow += n;
      if (!groupBy.length) continue;
      const key = Object.fromEntries(groupBy.map((g) => [g, valueOf(d, date, g)])) as Partial<Record<GroupBy, string>>;
      const id = groupBy.map((g) => key[g]).join("|");
      const g = groups.get(id) || { key, counts: emptyCounts() };
      add(g.counts, d, n);
      groups.set(id, g);
    }
  }
  const rows = [...groups.values()]
    .map((g) => ({ ...g.key, ...metrics(g.counts) }))
    .sort((a, b) => {
      for (const k of groupBy) {
        const c = String(a[k]).localeCompare(String(b[k]));
        if (c) return c;
      }
      return 0;
    });
  return { total: metrics(total), overflow_events: overflow, rows };
}

export const METRIC_COLUMNS: (keyof Metrics)[] = [
  "page_loads",
  "loads_consent_granted",
  "loads_consent_denied",
  "loads_no_choice_yet",
  "banners_new",
  "accepted_new",
  "rejected_new",
  "no_choice_new_est",
  "acceptance_rate",
  "rejection_rate",
  "no_choice_rate_est",
  "settings_opened",
  "accepted_in_settings",
  "rejected_in_settings",
  "ad_consent_share_of_loads_est",
];

/** One CSV cell: quoted when needed, and never read as a formula by a spreadsheet. */
const cell = (v: unknown) => {
  let s = v === null || v === undefined ? "" : String(v);
  if (/^[=+\-@\t\r]/.test(s)) s = `'${s}`;
  return /[",\n\r]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
};

/** The report as CSV: one line per row, then a TOTAL line. */
export function reportCsv(report: { total: Metrics; rows: Row[] }, groupBy: GroupBy[]): string {
  const header = [...groupBy, ...METRIC_COLUMNS];
  const line = (r: object) => header.map((h) => cell((r as Record<string, unknown>)[h])).join(",");
  const totalRow: Record<string, unknown> = { ...report.total };
  if (groupBy.length) totalRow[groupBy[0]] = "TOTAL";
  return [header.join(","), ...report.rows.map(line), line(totalRow)].join("\r\n") + "\r\n";
}
