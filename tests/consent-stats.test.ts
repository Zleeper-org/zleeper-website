import { test } from "node:test";
import assert from "node:assert/strict";
import type { AddressInfo } from "node:net";
import {
  DEFAULT_LIMITS,
  buildReport,
  classify,
  classifyPage,
  classifySource,
  datesBetween,
  fieldFor,
  hourBucket,
  hoursBetween,
  isDate,
  isTimezone,
  localDate,
  localMidnight,
  memoryStore,
  overflowFieldFor,
  parseEvent,
  parseField,
  redisStore,
  reportCsv,
  statDate,
} from "../consent-stats.ts";

const CAMPAIGN = "120212345678901234";
const ADSET = "120212345678909999";
const AD = "120212345678905678";
const meta = (src: string, extra: Record<string, unknown> = {}) => ({
  utm_source: src,
  utm_medium: "paid_social",
  utm_campaign: CAMPAIGN,
  utm_content: AD,
  utm_term: ADSET,
  placement: "Facebook_Reels",
  fbclid: true,
  ...extra,
});

test("traffic sources: every Meta platform is its own source", () => {
  assert.equal(classifySource(meta("fb")), "facebook");
  assert.equal(classifySource(meta("ig")), "instagram");
  assert.equal(classifySource(meta("msg")), "messenger");
  assert.equal(classifySource(meta("an")), "audience_network");
  assert.equal(classifySource(meta("FB")), "facebook");
  assert.equal(classifySource({ utm_source: "facebook" }), "facebook");
  assert.equal(classifySource({ utm_source: "Instagram" }), "instagram");
  assert.equal(classifySource({ utm_source: "messenger" }), "messenger");
  assert.equal(classifySource({ utm_source: "audience_network" }), "audience_network");
  assert.equal(classifySource({ utm_source: "th" }), "meta_unknown");
  assert.equal(classifySource({ utm_source: "meta" }), "meta_unknown");
  // fbclid alone: placed by referrer when there is one.
  assert.equal(classifySource({ fbclid: true }), "meta_unknown");
  assert.equal(classifySource({ fbclid: true, ref: "l.facebook.com" }), "facebook");
  assert.equal(classifySource({ fbclid: true, ref: "l.instagram.com" }), "instagram");
  assert.equal(classifySource({ fbclid: true, ref: "www.messenger.com" }), "messenger");
  // A Meta link tagged as not paid is organic social.
  assert.equal(classifySource({ utm_source: "facebook", utm_medium: "social" }), "organic_social");
});

test("traffic sources: Google Ads, other paid, organic, referral, direct, unknown", () => {
  assert.equal(classifySource({ gclid: true }), "google_ads");
  assert.equal(classifySource({ gclid: true, utm_source: "fb" }), "google_ads");
  assert.equal(classifySource({ utm_source: "google", utm_medium: "cpc" }), "google_ads");
  assert.equal(classifySource({ utm_source: "tiktok", utm_medium: "paid_social" }), "other_paid");
  assert.equal(classifySource({ utm_source: "bing", utm_medium: "cpc" }), "other_paid");
  assert.equal(classifySource({ utm_source: "google", utm_medium: "organic" }), "organic_search");
  assert.equal(classifySource({ ref: "www.google.com" }), "organic_search");
  assert.equal(classifySource({ ref: "www.google.co.id" }), "organic_search");
  assert.equal(classifySource({ ref: "duckduckgo.com" }), "organic_search");
  assert.equal(classifySource({ ref: "m.facebook.com" }), "organic_social");
  assert.equal(classifySource({ ref: "t.co" }), "organic_social");
  assert.equal(classifySource({ ref: "www.linkedin.com" }), "organic_social");
  assert.equal(classifySource({ utm_source: "linkedin" }), "organic_social");
  assert.equal(classifySource({ utm_source: "newsletter", utm_medium: "email" }), "referral");
  assert.equal(classifySource({ ref: "hotelblog.example" }), "referral");
  assert.equal(classifySource({ ref: "crs.zleeperglobal.com" }), "internal");
  assert.equal(classifySource({ utm_source: "newsletter" }), "unknown");
  assert.equal(classifySource({}), "direct");
  // Only booleans count as click ids: a raw value sent by mistake is ignored.
  assert.equal(classifySource({ fbclid: "IwAR123", gclid: "abc" }), "direct");
  assert.equal(classifySource({ ref: "not a host/with?query" }), "direct");
});

test("all six parameters become labels; ids stay exact strings", () => {
  const l = classify({ ...meta("fb"), path: "/alternatif-channel-manager-hotel" });
  assert.deepEqual(l, {
    source: "facebook",
    medium: "paid_social",
    campaign: CAMPAIGN,
    adset: ADSET,
    ad: AD,
    placement: "facebook_reels",
    page: "switch_id",
  });
  assert.equal(typeof l.campaign, "string");
  // Any new id is kept, with no list to maintain.
  assert.equal(classify(meta("ig", { utm_campaign: "98765432101234567" })).campaign, "98765432101234567");
});

test("missing and invalid parameters", () => {
  assert.deepEqual(classify({}), {
    source: "direct", medium: "none", campaign: "none", adset: "none", ad: "none", placement: "none", page: "other",
  });
  const bad = classify({
    utm_source: "fb",
    utm_medium: "paid social!",
    utm_campaign: "Spring Sale (Bali)", // a name with spaces: fails the check
    utm_content: "person@example.com",
    utm_term: "x".repeat(101),
    placement: "{{placement}}",
  });
  assert.deepEqual([bad.medium, bad.campaign, bad.ad, bad.adset, bad.placement], ["other", "other", "other", "other", "other"]);
  // From a Meta source, campaign / ad set / ad must be numeric ids (names typed in Ads Manager are free text).
  assert.equal(classify({ utm_source: "fb", utm_campaign: "jan_switch" }).campaign, "other");
  // Elsewhere, short names are fine.
  assert.equal(classify({ utm_source: "newsletter", utm_medium: "email", utm_campaign: "Jan_Update" }).campaign, "jan_update");
  // Reserved words can't be faked.
  assert.equal(classify({ utm_source: "newsletter", utm_campaign: "overflow" }).campaign, "other");
  assert.equal(classify({ utm_medium: "none" }).medium, "other");
});

test("landing pages", () => {
  assert.equal(classifyPage("/"), "home");
  assert.equal(classifyPage("/alternatif-channel-manager-hotel/"), "switch_id");
  assert.equal(classifyPage("/Sign-Up"), "signup");
  assert.equal(classifyPage("/blog/what-is-a-hotel-channel-manager"), "blog");
  assert.equal(classifyPage("/privacy-policy"), "legal");
  assert.equal(classifyPage("/someone@example.com"), "other");
  assert.equal(classifyPage(42), "other");
});

test("events: validation, guest pages, origins, field round trip", () => {
  assert.equal(parseEvent({ event: "hack" }), null);
  assert.equal(parseEvent(null), null);
  assert.equal(parseEvent({ event: "page_load", path: "/reservation/villa-x" }), null);
  const d = parseEvent({ event: "page_load", origin: "settings", consentAtLoad: "weird", path: "/" })!;
  assert.equal(d.origin, "new"); // page loads have one origin
  assert.equal(d.consentAtLoad, "none");
  const s = parseEvent({ event: "accepted", origin: "settings", consentAtLoad: "denied", ...meta("msg") })!;
  assert.equal(s.origin, "settings");
  assert.equal(s.source, "messenger");
  assert.deepEqual(parseField(fieldFor(s)), s);
  assert.equal(
    fieldFor(s),
    `accepted|settings|denied|messenger|paid_social|${CAMPAIGN}|${ADSET}|${AD}|facebook_reels|other`,
  );
  assert.equal(parseField("page_load|new|none|evil|none|none|none|none|none|home"), null);
  assert.equal(parseField("page_load|new|none|direct|none|none|none|none|home"), null); // wrong length
  assert.equal(parseField("page_load|new|none|direct|none|Has Space|none|none|none|home"), null);
  assert.ok(overflowFieldFor(s).includes("|overflow|overflow|overflow|overflow|overflow|"));
});

test("dates and time zones", () => {
  assert.ok(isDate("2027-01-02"));
  assert.ok(!isDate("2027-02-30"));
  assert.ok(!isDate("2027-1-2"));
  assert.deepEqual(datesBetween("2026-12-31", "2027-01-02"), ["2026-12-31", "2027-01-01", "2027-01-02"]);
  // 2027-01-01 20:00 UTC is already 2 January in Bali (UTC+8).
  assert.equal(statDate(new Date("2027-01-01T20:00:00Z")), "2027-01-02");
  assert.equal(statDate(new Date("2027-01-01T20:00:00Z"), "UTC"), "2027-01-01");
  assert.equal(hourBucket(Date.parse("2027-01-02T05:59:59Z")), "2027-01-02T05");
  assert.ok(isTimezone("Australia/Sydney"));
  assert.ok(!isTimezone("Mars/Base"));
  assert.ok(!isTimezone(""));
  // A WITA day is 16:00 UTC the day before to 15:00 UTC.
  const h = hoursBetween("2027-01-02", "2027-01-02", "Asia/Makassar");
  assert.equal(h.length, 24);
  assert.equal(h[0], "2027-01-01T16");
  assert.equal(h[23], "2027-01-02T15");
  // Sydney in summer is UTC+11.
  assert.equal(localMidnight("2027-01-02", "Australia/Sydney"), Date.parse("2027-01-01T13:00:00Z"));
  assert.equal(localDate(Date.parse("2027-01-01T13:00:00Z"), "Australia/Sydney"), "2027-01-02");
  // The day Sydney leaves daylight saving (5 April 2026) has 25 hours.
  assert.equal(hoursBetween("2026-04-05", "2026-04-05", "Australia/Sydney").length, 25);
  assert.equal(hoursBetween("2027-01-01", "2027-01-31", "UTC").length, 31 * 24);
});

test("cap on new combinations: overflow keeps totals right, existing ones keep counting", async () => {
  const store = memoryStore();
  const limits = { ...DEFAULT_LIMITS, maxNewPerDay: 3 };
  const hour = "2027-01-02T05";
  const ev = (ad: string) => parseEvent({ event: "page_load", ...meta("fb", { utm_content: ad }) })!;
  const results: boolean[] = [];
  for (const ad of ["10001", "10002", "10003", "10004", "10005", "10001"]) {
    const d = ev(ad);
    results.push(await store.incr(hour, fieldFor(d), overflowFieldFor(d), limits));
  }
  // The 4th and 5th new ones overflow; 10001 still counts.
  assert.deepEqual(results, [false, false, false, true, true, false]);
  const days = await store.read([hour]);
  const report = buildReport(days, ["ad"]);
  assert.equal(report.total.page_loads, 6);
  assert.equal(report.overflow_events, 2);
  assert.deepEqual(
    report.rows.map((r) => [r.ad, r.page_loads]),
    [["10001", 2], ["10002", 1], ["10003", 1], ["overflow", 2]],
  );
  // The cap is per UTC day.
  const d = ev("10009");
  assert.equal(await store.incr("2027-01-03T00", fieldFor(d), overflowFieldFor(d), limits), false);
});

test("report: rates, returning visitors, grouping and combined filters", async () => {
  const store = memoryStore();
  const count = async (n: number, body: Record<string, unknown>, hour = "2027-01-02T03") => {
    const d = parseEvent(body)!;
    for (let i = 0; i < n; i++) await store.incr(hour, fieldFor(d), overflowFieldFor(d), DEFAULT_LIMITS);
  };
  const fb = { ...meta("fb"), path: "/alternatif-channel-manager-hotel" };
  const fbFeed = { ...fb, placement: "facebook_mobile_feed" };
  await count(10, { event: "page_load", consentAtLoad: "none", ...fb });
  await count(2, { event: "page_load", consentAtLoad: "granted", ...fb });
  await count(1, { event: "page_load", consentAtLoad: "denied", ...fb });
  await count(10, { event: "banner_shown", consentAtLoad: "none", ...fb });
  await count(4, { event: "accepted", consentAtLoad: "none", ...fb });
  await count(1, { event: "rejected", consentAtLoad: "none", ...fb });
  await count(1, { event: "banner_shown", origin: "settings", consentAtLoad: "granted", ...fb });
  await count(1, { event: "rejected", origin: "settings", consentAtLoad: "granted", ...fb });
  await count(5, { event: "banner_shown", consentAtLoad: "none", ...fbFeed });
  await count(5, { event: "accepted", consentAtLoad: "none", ...fbFeed });
  await count(3, { event: "page_load", consentAtLoad: "none", path: "/" }, "2027-01-02T20");
  await count(3, { event: "banner_shown", consentAtLoad: "none", path: "/" }, "2027-01-02T20");

  const hours = await store.read(hoursBetween("2027-01-01", "2027-01-03", "Asia/Makassar"));
  const { total, rows } = buildReport(hours, ["source"]);
  assert.equal(total.page_loads, 16);
  const f = rows.find((r) => r.source === "facebook")!;
  assert.equal(f.banners_new, 15);
  assert.equal(f.accepted_new, 9);
  assert.equal(f.loads_consent_granted, 2); // returning visitors who had accepted
  assert.equal(f.loads_consent_denied, 1); // returning visitors who had rejected
  assert.equal(f.rejected_in_settings, 1);
  assert.equal(f.rejected_new, 1); // settings changes are kept apart from the rates

  // Facebook > campaign > ad set > Reels.
  const reels = buildReport(hours, ["placement"], {
    source: ["facebook"], campaign: [CAMPAIGN], adset: [ADSET], placement: ["facebook_reels"],
  });
  assert.equal(reels.rows.length, 1);
  const r = reels.rows[0];
  assert.equal(r.banners_new, 10);
  assert.equal(r.acceptance_rate, 0.4);
  assert.equal(r.rejection_rate, 0.1);
  assert.equal(r.no_choice_new_est, 5);
  assert.equal(r.no_choice_rate_est, 0.5);
  assert.equal(r.ad_consent_share_of_loads_est, 0.4615); // (2 + 4) / 13

  // Grouping by every ad dimension.
  const deep = buildReport(hours, ["source", "medium", "campaign", "adset", "ad", "placement"], { source: ["facebook"] });
  assert.deepEqual(
    deep.rows.map((x) => [x.placement, x.banners_new]),
    [["facebook_mobile_feed", 5], ["facebook_reels", 10]],
  );
  assert.equal(deep.rows[0].campaign, CAMPAIGN);
  assert.equal(deep.rows[0].ad, AD);

  // Dates follow the report's time zone: 2027-01-02T20 UTC is 3 January in WITA, still 2 January in UTC.
  const wita = buildReport(hours, ["date"], { page: ["home"] }, "Asia/Makassar");
  assert.deepEqual(wita.rows.map((x) => x.date), ["2027-01-03"]);
  const utc = buildReport(hours, ["date"], { page: ["home"] }, "UTC");
  assert.deepEqual(utc.rows.map((x) => x.date), ["2027-01-02"]);

  const byConsent = buildReport(hours, ["consent_at_load"], { source: ["facebook"] });
  assert.deepEqual(byConsent.rows.map((x) => x.consent_at_load), ["denied", "granted", "none"]);
  assert.equal(buildReport({}, ["source"]).total.acceptance_rate, null);
});

test("CSV export", () => {
  const rep = buildReport(
    {
      "2027-01-02T03": {
        [`banner_shown|new|none|facebook|paid_social|${CAMPAIGN}|${ADSET}|${AD}|facebook_reels|home`]: 4,
        [`accepted|new|none|facebook|paid_social|${CAMPAIGN}|${ADSET}|${AD}|facebook_reels|home`]: 1,
        "page_load|new|none|referral|-x|none|none|none|none|home": 2,
      },
    },
    ["source", "medium", "campaign"],
  );
  const csv = reportCsv(rep, ["source", "medium", "campaign"]);
  const lines = csv.trim().split("\r\n");
  assert.ok(lines[0].startsWith("source,medium,campaign,page_loads,"));
  assert.ok(lines[1].startsWith(`facebook,paid_social,${CAMPAIGN},0,`));
  assert.ok(lines[1].includes(",0.25,"));
  assert.ok(lines[2].startsWith("referral,'-x,none,2,")); // a leading "-" can't become a formula
  assert.ok(lines[3].startsWith("TOTAL,,,2,"));
  assert.equal(lines.length, 4);
});

test("redis store: one atomic EVAL per event, batched reads", async () => {
  const calls: any[] = [];
  const field = "page_load|new|none|direct|none|none|none|none|none|home";
  const fake = (async (url: string, init: any) => {
    const body = JSON.parse(init.body);
    calls.push({ url, auth: init.headers.Authorization, body });
    const out = body[0][0] === "HGETALL"
      ? body.map((_: unknown, i: number) => ({ result: i === 0 ? [field, "7"] : [] }))
      : [{ result: 0 }];
    return new Response(JSON.stringify(out), { status: 200 });
  }) as typeof fetch;
  const store = redisStore("https://r.example/", "tok", fake);
  assert.equal(await store.incr("2027-01-02T05", field, field, DEFAULT_LIMITS), false);
  assert.equal(calls[0].url, "https://r.example/pipeline");
  assert.equal(calls[0].auth, "Bearer tok");
  const [cmd, script, nkeys, key, newKey, f, , cap, keep] = calls[0].body[0];
  assert.equal(cmd, "EVAL");
  assert.ok(String(script).includes("HINCRBY"));
  assert.deepEqual([nkeys, key, newKey, f, cap, keep], [2, "consent-stats:h:2027-01-02T05", "consent-stats:new:2027-01-02", field, 10000, 400 * 86400]);

  const hours = hoursBetween("2027-01-01", "2027-01-30", "UTC"); // 720 hours: two requests
  calls.length = 0;
  const read = await store.read(hours);
  assert.equal(calls.length, 2);
  assert.deepEqual(read, { "2027-01-01T00": { [field]: 7 }, "2027-01-21T00": { [field]: 7 } });
});

test("API: counts only when on, from the live host, and the report needs the admin token", async () => {
  process.env.CONSENT_STATS = "on";
  process.env.CONSENT_STATS_ADMIN_TOKEN = "t".repeat(40);
  delete process.env.KV_REST_API_URL;
  delete process.env.UPSTASH_REDIS_REST_URL;
  delete process.env.CONSENT_STATS_HOSTS;
  const { createApiApp, addErrorHandler } = await import("../api-app.ts");
  const app = createApiApp();
  addErrorHandler(app);
  const server = app.listen(0);
  const base = `http://127.0.0.1:${(server.address() as AddressInfo).port}`;
  const logs: unknown[] = [];
  const origLog = console.log;
  console.log = (...a: unknown[]) => logs.push(a);
  try {
    const post = (body: unknown, origin = base) =>
      fetch(`${base}/api/consent-stats/event`, { method: "POST", headers: { "Content-Type": "application/json", Origin: origin }, body: JSON.stringify(body) });

    const ev = { path: "/", consentAtLoad: "none", ...meta("ig") };
    assert.equal((await post({ event: "page_load", ...ev })).status, 204);
    assert.equal((await post({ event: "banner_shown", ...ev })).status, 204);
    assert.equal((await post({ event: "accepted", ...ev })).status, 204);
    assert.equal((await post({ event: "page_load", path: "/", consentAtLoad: "denied", ...meta("an") })).status, 204);
    assert.equal((await post({ event: "nope" })).status, 400);
    const bot = await fetch(`${base}/api/consent-stats/event`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Origin: base, "User-Agent": "Mozilla/5.0 HeadlessChrome/120" },
      body: JSON.stringify({ event: "page_load", ...ev }),
    });
    assert.equal(bot.status, 204); // answered, not counted
    assert.equal((await post({ event: "page_load", ...ev }, "https://evil.example")).status, 403);

    // Only listed hosts count (in production the default is the live site).
    process.env.CONSENT_STATS_HOSTS = "zleeperglobal.com";
    assert.equal((await post({ event: "page_load", ...ev })).status, 204); // not counted: this test host isn't listed
    delete process.env.CONSENT_STATS_HOSTS;

    assert.equal((await fetch(`${base}/api/consent-stats`)).status, 401);
    assert.equal((await fetch(`${base}/api/consent-stats`, { headers: { Authorization: "Bearer wrong" } })).status, 401);
    const auth = { Authorization: `Bearer ${"t".repeat(40)}` };
    const get = (q: string) => fetch(`${base}/api/consent-stats${q}`, { headers: auth });
    assert.equal((await get("?from=2027-13-01")).status, 400);
    assert.equal((await get("?groupBy=ip")).status, 400);
    assert.equal((await get("?groupBy=source,source")).status, 400);
    assert.equal((await get("?tz=Mars/Base")).status, 400);
    const r = await get(`?groupBy=source,campaign,adset,ad,placement,page&campaign=${CAMPAIGN}`);
    assert.equal(r.status, 200);
    assert.equal(r.headers.get("cache-control"), "no-store");
    const json: any = await r.json();
    assert.equal(json.storage, "memory");
    assert.equal(json.timezone, "Asia/Makassar");
    assert.deepEqual(json.filter, { campaign: [CAMPAIGN] });
    assert.deepEqual(
      json.rows.map((x: any) => [x.source, x.campaign, x.adset, x.ad, x.placement, x.page, x.page_loads, x.acceptance_rate]),
      [
        ["audience_network", CAMPAIGN, ADSET, AD, "facebook_reels", "home", 1, null],
        ["instagram", CAMPAIGN, ADSET, AD, "facebook_reels", "home", 1, 1],
      ],
    );
    assert.equal(json.total.page_loads, 2);
    assert.equal(json.total.loads_consent_denied, 1);

    const sydney: any = await (await get("?tz=Australia/Sydney&groupBy=date")).json();
    assert.equal(sydney.timezone, "Australia/Sydney");
    assert.equal(sydney.total.page_loads, 2);

    const csv = await get("?groupBy=source&format=csv");
    assert.equal(csv.status, 200);
    assert.match(csv.headers.get("content-type")!, /^text\/csv/);
    assert.match(csv.headers.get("content-disposition")!, /^attachment; filename="consent-stats_\d{4}-\d{2}-\d{2}_\d{4}-\d{2}-\d{2}\.csv"$/);
    const text = await csv.text();
    assert.ok(text.startsWith("source,page_loads,"));
    assert.ok(text.includes("\r\ninstagram,1,"));

    process.env.CONSENT_STATS = "off";
    assert.equal((await post({ event: "page_load", ...ev })).status, 204);
    const after: any = await (await get("")).json();
    assert.equal(after.total.page_loads, 2); // not counted while off
    assert.equal(after.collecting, false);

    process.env.CONSENT_STATS_ADMIN_TOKEN = "short";
    assert.equal((await get("")).status, 404);
    assert.deepEqual(logs, []); // nothing about the requests is logged
  } finally {
    console.log = origLog;
    server.close();
  }
});
