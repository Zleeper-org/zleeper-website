// Anonymous, cookieless counts of how visitors answer the cookie banner, per day, traffic
// source, campaign, ad and landing page. See docs/consent-stats.md.
//
// What is kept: whole-number counters under allowlisted labels, nothing else. No IP address,
// user agent, click id, URL, referrer, or any id that could tell two visits or two people
// apart. The browser sends a few raw hints (UTM values, the referrer's host name, whether a
// click id was present); they are turned into labels here and then dropped.

// ───────── Labels ─────────

export const EVENTS = ["page_load", "banner_shown", "accepted", "rejected"] as const;
export type StatEvent = (typeof EVENTS)[number];

/** How the banner was opened: on its own for a visitor with no saved choice, or from "Cookie settings". */
export const ORIGINS = ["new", "settings"] as const;
export type Origin = (typeof ORIGINS)[number];

/** The saved choice when the page loaded: "none" means the visitor gets a new banner. */
export const CONSENT_AT_LOAD = ["granted", "denied", "none"] as const;
export type ConsentAtLoad = (typeof CONSENT_AT_LOAD)[number];

export const SOURCES = [
  "facebook",
  "instagram",
  "meta_unidentified", // a Meta click we can't place on Facebook or Instagram (Messenger, Audience Network, Threads, or no hint)
  "google_ads",
  "organic", // search engines, other websites, and tagged non-paid links (utm_medium=social, email …)
  "direct", // no referrer and no campaign tags
  "internal", // a full page load from another zleeperglobal.com page
  "unknown", // campaign tags we don't recognise
] as const;
export type Source = (typeof SOURCES)[number];

/** Landing pages, by path. Anything else is "other"; hotels' reservation pages are never counted. */
export const PAGES = ["home", "switch_id", "signup", "blog", "connectivities", "legal", "other"] as const;
export type Page = (typeof PAGES)[number];

/** Campaign and ad labels: an allowlisted value, "other" (tagged but not on the list) or "none" (not tagged). */
export const NONE = "none";
export const OTHER = "other";

// ───────── Classifying a visit ─────────

/** What the browser sends. All optional; anything unexpected is treated as missing. */
export interface RawHints {
  utm_source?: unknown;
  utm_medium?: unknown;
  utm_campaign?: unknown;
  utm_content?: unknown;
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
  campaign: string;
  content: string;
  page: Page;
}

/** Lower case, trimmed, at most 100 characters; "" for anything that isn't a string. */
const tag = (v: unknown) => (typeof v === "string" ? v.trim().toLowerCase().slice(0, 100) : "");

const FACEBOOK_SOURCES = new Set(["facebook", "fb", "facebook.com", "m.facebook.com", "l.facebook.com"]);
const INSTAGRAM_SOURCES = new Set(["instagram", "ig", "instagram.com", "l.instagram.com"]);
// Meta's {{site_source_name}} values other than fb and ig, and generic names.
const OTHER_META_SOURCES = new Set(["meta", "msg", "messenger", "an", "audience_network", "th", "threads", "facebook_ads", "meta_ads"]);
const GOOGLE_SOURCES = new Set(["google", "adwords", "googleads", "google_ads", "google-ads"]);
const PAID_MEDIUMS = new Set([
  "cpc", "ppc", "cpm", "cpv", "paid", "paid_social", "paidsocial", "paid-social", "social_paid", "social-paid",
  "paid_search", "paidsearch", "paid-search", "sem", "display", "ads", "ad", "advertising",
]);
const OWN_HOSTS = /(^|\.)zleeperglobal\.com$|^localhost$|^127\.0\.0\.1$/;
const FACEBOOK_HOSTS = /(^|\.)facebook\.com$|(^|\.)fb\.com$|(^|\.)fb\.me$/;
const INSTAGRAM_HOSTS = /(^|\.)instagram\.com$/;

/** A host name as sent by the browser, or "" if it doesn't look like one. */
const host = (v: unknown) => {
  const h = tag(v);
  return /^[a-z0-9.-]{1,253}$/.test(h) ? h : "";
};

export function classifySource(h: RawHints): Source {
  const src = tag(h.utm_source);
  const medium = tag(h.utm_medium);
  const ref = host(h.ref);
  const paid = PAID_MEDIUMS.has(medium);
  const notPaid = medium !== "" && !paid; // explicitly tagged as something else, e.g. utm_medium=social

  // Google Ads: auto-tagging adds gclid (gbraid / wbraid on iOS); manual tags say google + a paid medium.
  if (h.gclid === true || (GOOGLE_SOURCES.has(src) && paid)) return "google_ads";

  const metaTagged = FACEBOOK_SOURCES.has(src) || INSTAGRAM_SOURCES.has(src) || OTHER_META_SOURCES.has(src);
  if (metaTagged || h.fbclid === true) {
    // Tagged by us as a non-paid Meta link (e.g. a post with utm_medium=social): organic.
    if (metaTagged && notPaid) return "organic";
    if (FACEBOOK_SOURCES.has(src)) return "facebook";
    if (INSTAGRAM_SOURCES.has(src)) return "instagram";
    if (!src) {
      // fbclid alone: the in-app browser sometimes leaves the referrer.
      if (FACEBOOK_HOSTS.test(ref)) return "facebook";
      if (INSTAGRAM_HOSTS.test(ref)) return "instagram";
    }
    return "meta_unidentified";
  }

  if (src) return notPaid ? "organic" : "unknown";
  if (ref && OWN_HOSTS.test(ref)) return "internal";
  if (ref) return "organic";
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

/** Allowlist entries: lower case letters, digits, "_", "-" and "." only, at most 64 characters. */
const LABEL = /^[a-z0-9._-]{1,64}$/;

/** Reads a comma-separated allowlist (env var) into a set of valid labels. */
export const parseAllowlist = (v: string | undefined) =>
  new Set(
    (v || "")
      .split(",")
      .map((s) => s.trim().toLowerCase())
      .filter((s) => LABEL.test(s) && s !== NONE && s !== OTHER),
  );

const allowlisted = (v: unknown, list: Set<string>) => {
  const t = tag(v);
  if (!t) return NONE;
  return list.has(t) ? t : OTHER;
};

export interface Allowlists {
  campaigns: Set<string>;
  contents: Set<string>;
}

export const classify = (h: RawHints, lists: Allowlists): Labels => ({
  source: classifySource(h),
  campaign: allowlisted(h.utm_campaign, lists.campaigns),
  content: allowlisted(h.utm_content, lists.contents),
  page: classifyPage(h.path),
});

// ───────── Counter keys ─────────

export interface Dims extends Labels {
  event: StatEvent;
  origin: Origin;
  consentAtLoad: ConsentAtLoad;
}

const FIELD_ORDER = ["event", "origin", "consentAtLoad", "source", "campaign", "content", "page"] as const;

export const fieldFor = (d: Dims) => FIELD_ORDER.map((k) => d[k]).join("|");

export const parseField = (f: string): Dims | null => {
  const parts = f.split("|");
  if (parts.length !== FIELD_ORDER.length) return null;
  const [event, origin, consentAtLoad, source, campaign, content, page] = parts;
  if (
    !EVENTS.includes(event as StatEvent) ||
    !ORIGINS.includes(origin as Origin) ||
    !CONSENT_AT_LOAD.includes(consentAtLoad as ConsentAtLoad) ||
    !SOURCES.includes(source as Source) ||
    !PAGES.includes(page as Page)
  )
    return null;
  return { event, origin, consentAtLoad, source, campaign, content, page } as Dims;
};

/** The day in Bali / Indonesia Central time (WITA), where the team works: "2027-01-02". */
export const statDate = (d = new Date()) =>
  new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Makassar", year: "numeric", month: "2-digit", day: "2-digit" }).format(d);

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

/** Checks an event body. Returns the dimensions to count, or null to ignore it. */
export function parseEvent(body: any, lists: Allowlists): Dims | null {
  if (!body || typeof body !== "object") return null;
  const event = body.event;
  if (!EVENTS.includes(event)) return null;
  if (isGuestPath(body.path)) return null;
  const consentAtLoad: ConsentAtLoad = CONSENT_AT_LOAD.includes(body.consentAtLoad) ? body.consentAtLoad : "none";
  // A page load has no banner origin; keep one value so page loads are counted under one key.
  const origin: Origin = event !== "page_load" && body.origin === "settings" ? "settings" : "new";
  return { event, origin, consentAtLoad, ...classify(body, lists) };
}

// ───────── Storage ─────────

export interface StatsStore {
  kind: "redis" | "memory";
  incr(date: string, field: string): Promise<void>;
  /** Counters per date, for the dates given (missing dates are left out). */
  read(dates: string[]): Promise<Record<string, Record<string, number>>>;
}

/** Kept 400 days (about 13 months), then Redis drops the day on its own. */
const KEEP_SECONDS = 400 * 86400;
const keyFor = (date: string) => `consent-stats:${date}`;

/** Upstash Redis over its REST API (Vercel's Upstash integration sets KV_REST_API_URL / _TOKEN). */
export function redisStore(url: string, token: string, fetchFn: typeof fetch = fetch): StatsStore {
  const base = url.replace(/\/+$/, "");
  const pipeline = async (commands: (string | number)[][]) => {
    const r = await fetchFn(`${base}/pipeline`, {
      method: "POST",
      headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
      body: JSON.stringify(commands),
      signal: AbortSignal.timeout(5_000),
    });
    if (!r.ok) throw new Error(`redis ${r.status}`);
    const out = (await r.json()) as { result?: unknown; error?: string }[];
    const failed = out.find((x) => x.error);
    if (failed) throw new Error(`redis: ${failed.error}`);
    return out.map((x) => x.result);
  };
  return {
    kind: "redis",
    async incr(date, field) {
      await pipeline([
        ["HINCRBY", keyFor(date), field, 1],
        ["EXPIRE", keyFor(date), KEEP_SECONDS],
      ]);
    },
    async read(dates) {
      if (!dates.length) return {};
      const results = await pipeline(dates.map((d) => ["HGETALL", keyFor(d)]));
      const out: Record<string, Record<string, number>> = {};
      results.forEach((res, i) => {
        // HGETALL answers [field, value, field, value, …] over REST.
        if (!Array.isArray(res) || !res.length) return;
        const day: Record<string, number> = {};
        for (let j = 0; j + 1 < res.length; j += 2) day[String(res[j])] = Number(res[j + 1]) || 0;
        out[dates[i]] = day;
      });
      return out;
    },
  };
}

/** In this process only: for local development and tests. Lost on restart. */
export function memoryStore(): StatsStore {
  const days = new Map<string, Map<string, number>>();
  return {
    kind: "memory",
    async incr(date, field) {
      const day = days.get(date) || new Map<string, number>();
      day.set(field, (day.get(field) || 0) + 1);
      days.set(date, day);
    },
    async read(dates) {
      const out: Record<string, Record<string, number>> = {};
      for (const d of dates) {
        const day = days.get(d);
        if (day) out[d] = Object.fromEntries(day);
      }
      return out;
    },
  };
}

// ───────── Report ─────────

export const GROUP_BY = ["date", "source", "campaign", "content", "page"] as const;
export type GroupBy = (typeof GROUP_BY)[number];

export interface Metrics {
  /** Full page loads of the site (not in-app navigation). */
  page_loads: number;
  /** Page loads by the choice already saved when the page loaded. */
  loads_consent_granted: number;
  loads_consent_denied: number;
  loads_no_choice_yet: number;
  /** New banners (no saved choice) and what happened to them. */
  banners_new: number;
  accepted_new: number;
  rejected_new: number;
  /** banners_new − accepted_new − rejected_new: closed the tab, navigated away or kept browsing. */
  no_choice_new_est: number;
  acceptance_rate: number | null;
  rejection_rate: number | null;
  no_choice_rate_est: number | null;
  /** Choices changed later from "Cookie settings". */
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

export interface ReportFilter {
  source?: string[];
  page?: string[];
  campaign?: string[];
}

/** Adds up stored counters into rows grouped by `groupBy`, plus the total. */
export function buildReport(
  days: Record<string, Record<string, number>>,
  groupBy: GroupBy[],
  filter: ReportFilter = {},
): { total: Metrics; rows: (Partial<Record<GroupBy, string>> & Metrics)[] } {
  const total = emptyCounts();
  const groups = new Map<string, { key: Partial<Record<GroupBy, string>>; counts: Counts }>();
  for (const [date, fields] of Object.entries(days)) {
    for (const [field, n] of Object.entries(fields)) {
      const d = parseField(field);
      if (!d || !(n > 0)) continue;
      if (filter.source?.length && !filter.source.includes(d.source)) continue;
      if (filter.page?.length && !filter.page.includes(d.page)) continue;
      if (filter.campaign?.length && !filter.campaign.includes(d.campaign)) continue;
      add(total, d, n);
      if (!groupBy.length) continue;
      const values = { date, ...d } as Record<string, string>;
      const key = Object.fromEntries(groupBy.map((g) => [g, values[g]])) as Partial<Record<GroupBy, string>>;
      const id = groupBy.map((g) => values[g]).join("|");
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
  return { total: metrics(total), rows };
}
