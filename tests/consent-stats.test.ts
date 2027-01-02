import { test } from "node:test";
import assert from "node:assert/strict";
import type { AddressInfo } from "node:net";
import {
  buildReport,
  classify,
  classifyPage,
  classifySource,
  datesBetween,
  fieldFor,
  isDate,
  memoryStore,
  parseAllowlist,
  parseEvent,
  parseField,
  redisStore,
  statDate,
} from "../consent-stats.ts";

const lists = { campaigns: parseAllowlist("jan_switch, brand_id ,Bad Value!,none,other"), contents: parseAllowlist("video_a") };

test("traffic sources", () => {
  assert.equal(classifySource({ gclid: true }), "google_ads");
  assert.equal(classifySource({ utm_source: "google", utm_medium: "cpc" }), "google_ads");
  assert.equal(classifySource({ utm_source: "google", utm_medium: "organic" }), "organic");
  assert.equal(classifySource({ utm_source: "fb", utm_medium: "paid_social", fbclid: true }), "facebook");
  assert.equal(classifySource({ utm_source: "ig", fbclid: true }), "instagram");
  assert.equal(classifySource({ utm_source: "Instagram" }), "instagram");
  assert.equal(classifySource({ utm_source: "an" }), "meta_unidentified");
  assert.equal(classifySource({ fbclid: true }), "meta_unidentified");
  assert.equal(classifySource({ fbclid: true, ref: "l.facebook.com" }), "facebook");
  assert.equal(classifySource({ fbclid: true, ref: "l.instagram.com" }), "instagram");
  assert.equal(classifySource({ utm_source: "facebook", utm_medium: "social" }), "organic");
  assert.equal(classifySource({ utm_source: "newsletter" }), "unknown");
  assert.equal(classifySource({ utm_source: "newsletter", utm_medium: "email" }), "organic");
  assert.equal(classifySource({ ref: "www.google.com" }), "organic");
  assert.equal(classifySource({ ref: "m.facebook.com" }), "organic");
  assert.equal(classifySource({ ref: "crs.zleeperglobal.com" }), "internal");
  assert.equal(classifySource({}), "direct");
  // Only booleans count as click ids: a raw value sent by mistake is ignored.
  assert.equal(classifySource({ fbclid: "IwAR123", gclid: "abc" }), "direct");
  assert.equal(classifySource({ ref: "not a host/with?query" }), "direct");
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

test("campaign and ad labels are allowlisted", () => {
  assert.deepEqual([...lists.campaigns].sort(), ["brand_id", "jan_switch"]);
  const l = classify({ utm_campaign: "JAN_SWITCH", utm_content: "person@example.com" }, lists);
  assert.equal(l.campaign, "jan_switch");
  assert.equal(l.content, "other");
  assert.equal(classify({}, lists).campaign, "none");
});

test("events: validation, guest pages, origins", () => {
  assert.equal(parseEvent({ event: "hack" }, lists), null);
  assert.equal(parseEvent(null, lists), null);
  assert.equal(parseEvent({ event: "page_load", path: "/reservation/villa-x" }, lists), null);
  const d = parseEvent({ event: "page_load", origin: "settings", consentAtLoad: "weird", path: "/" }, lists)!;
  assert.equal(d.origin, "new"); // page loads have one origin
  assert.equal(d.consentAtLoad, "none");
  const s = parseEvent({ event: "accepted", origin: "settings", consentAtLoad: "denied" }, lists)!;
  assert.equal(s.origin, "settings");
  assert.deepEqual(parseField(fieldFor(s)), s);
  assert.equal(parseField("page_load|new|none|evil|none|none|home"), null);
});

test("dates", () => {
  assert.ok(isDate("2027-01-02"));
  assert.ok(!isDate("2027-02-30"));
  assert.ok(!isDate("2027-1-2"));
  assert.deepEqual(datesBetween("2026-12-31", "2027-01-02"), ["2026-12-31", "2027-01-01", "2027-01-02"]);
  // 2027-01-01 20:00 UTC is already 2 January in Bali (UTC+8).
  assert.equal(statDate(new Date("2027-01-01T20:00:00Z")), "2027-01-02");
});

test("report: rates and no-choice estimate", async () => {
  const store = memoryStore();
  const count = async (n: number, body: Record<string, unknown>, date = "2027-01-02") => {
    const d = parseEvent(body, lists)!;
    for (let i = 0; i < n; i++) await store.incr(date, fieldFor(d));
  };
  const fb = { utm_source: "fb", fbclid: true, utm_campaign: "jan_switch", path: "/alternatif-channel-manager-hotel" };
  await count(10, { event: "page_load", consentAtLoad: "none", ...fb });
  await count(2, { event: "page_load", consentAtLoad: "granted", ...fb });
  await count(10, { event: "banner_shown", consentAtLoad: "none", ...fb });
  await count(4, { event: "accepted", consentAtLoad: "none", ...fb });
  await count(1, { event: "rejected", consentAtLoad: "none", ...fb });
  await count(1, { event: "banner_shown", origin: "settings", consentAtLoad: "granted", ...fb });
  await count(1, { event: "rejected", origin: "settings", consentAtLoad: "granted", ...fb });
  await count(3, { event: "page_load", consentAtLoad: "none", path: "/" }, "2027-01-03");
  await count(3, { event: "banner_shown", consentAtLoad: "none", path: "/" }, "2027-01-03");

  const days = await store.read(datesBetween("2027-01-01", "2027-01-03"));
  const { total, rows } = buildReport(days, ["source"]);
  assert.equal(total.page_loads, 15);
  assert.equal(rows.length, 2);
  const f = rows.find((r) => r.source === "facebook")!;
  assert.equal(f.banners_new, 10);
  assert.equal(f.acceptance_rate, 0.4);
  assert.equal(f.rejection_rate, 0.1);
  assert.equal(f.no_choice_new_est, 5);
  assert.equal(f.no_choice_rate_est, 0.5);
  assert.equal(f.loads_consent_granted, 2);
  assert.equal(f.rejected_in_settings, 1);
  assert.equal(f.rejected_new, 1); // settings changes are kept apart
  assert.equal(f.ad_consent_share_of_loads_est, 0.5); // (2 + 4) / 12
  const direct = rows.find((r) => r.source === "direct")!;
  assert.equal(direct.acceptance_rate, 0);
  assert.equal(direct.no_choice_rate_est, 1);

  const byDate = buildReport(days, ["date", "campaign"], { source: ["facebook"] });
  assert.deepEqual(byDate.rows.map((r) => [r.date, r.campaign]), [["2027-01-02", "jan_switch"]]);
  assert.equal(buildReport({}, ["source"]).total.acceptance_rate, null);
});

test("redis store speaks Upstash's REST pipeline", async () => {
  const calls: any[] = [];
  const fake = (async (url: string, init: any) => {
    calls.push({ url, auth: init.headers.Authorization, body: JSON.parse(init.body) });
    const body = JSON.parse(init.body);
    const out = body[0][0] === "HGETALL" ? [{ result: ["page_load|new|none|direct|none|none|home", "7"] }, { result: [] }] : [{ result: 1 }, { result: 1 }];
    return new Response(JSON.stringify(out), { status: 200 });
  }) as typeof fetch;
  const store = redisStore("https://r.example/", "tok", fake);
  await store.incr("2027-01-02", "page_load|new|none|direct|none|none|home");
  assert.equal(calls[0].url, "https://r.example/pipeline");
  assert.equal(calls[0].auth, "Bearer tok");
  assert.deepEqual(calls[0].body[0], ["HINCRBY", "consent-stats:2027-01-02", "page_load|new|none|direct|none|none|home", 1]);
  assert.equal(calls[0].body[1][0], "EXPIRE");
  const days = await store.read(["2027-01-02", "2027-01-03"]);
  assert.deepEqual(days, { "2027-01-02": { "page_load|new|none|direct|none|none|home": 7 } });
});

test("API: collects only when on, and the report needs the admin token", async () => {
  process.env.CONSENT_STATS = "on";
  process.env.CONSENT_STATS_ADMIN_TOKEN = "t".repeat(40);
  process.env.CONSENT_STATS_CAMPAIGNS = "jan_switch";
  delete process.env.KV_REST_API_URL;
  delete process.env.UPSTASH_REDIS_REST_URL;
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

    const ev = { path: "/", utm_source: "ig", fbclid: true, utm_campaign: "jan_switch", consentAtLoad: "none" };
    assert.equal((await post({ event: "page_load", ...ev })).status, 204);
    assert.equal((await post({ event: "banner_shown", ...ev })).status, 204);
    assert.equal((await post({ event: "accepted", ...ev })).status, 204);
    assert.equal((await post({ event: "nope" })).status, 400);
    const bot = await fetch(`${base}/api/consent-stats/event`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Origin: base, "User-Agent": "Mozilla/5.0 HeadlessChrome/120" },
      body: JSON.stringify({ event: "page_load", ...ev }),
    });
    assert.equal(bot.status, 204); // answered, not counted
    assert.equal((await post({ event: "page_load", ...ev }, "https://evil.example")).status, 403);

    assert.equal((await fetch(`${base}/api/consent-stats`)).status, 401);
    assert.equal((await fetch(`${base}/api/consent-stats`, { headers: { Authorization: "Bearer wrong" } })).status, 401);
    const auth = { Authorization: `Bearer ${"t".repeat(40)}` };
    assert.equal((await fetch(`${base}/api/consent-stats?from=2027-13-01`, { headers: auth })).status, 400);
    assert.equal((await fetch(`${base}/api/consent-stats?groupBy=ip`, { headers: auth })).status, 400);
    const r = await fetch(`${base}/api/consent-stats?groupBy=source,campaign,page`, { headers: auth });
    assert.equal(r.status, 200);
    assert.equal(r.headers.get("cache-control"), "no-store");
    const json: any = await r.json();
    assert.equal(json.storage, "memory");
    assert.deepEqual(
      json.rows.map((x: any) => [x.source, x.campaign, x.page, x.page_loads, x.acceptance_rate]),
      [["instagram", "jan_switch", "home", 1, 1]],
    );

    process.env.CONSENT_STATS = "off";
    assert.equal((await post({ event: "page_load", ...ev })).status, 204);
    const after: any = await (await fetch(`${base}/api/consent-stats`, { headers: auth })).json();
    assert.equal(after.total.page_loads, 1); // not counted while off
    assert.equal(after.collecting, false);

    process.env.CONSENT_STATS_ADMIN_TOKEN = "short";
    assert.equal((await fetch(`${base}/api/consent-stats`, { headers: auth })).status, 404);
    assert.deepEqual(logs, []); // nothing about the requests is logged
  } finally {
    console.log = origLog;
    server.close();
  }
});
