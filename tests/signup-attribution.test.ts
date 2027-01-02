import { test } from "node:test";
import assert from "node:assert/strict";
import http from "node:http";
import type { AddressInfo } from "node:net";
import { signUpAttribution, requestHasAdConsent } from "../signup-attribution.ts";

const NOW = Date.parse("2027-01-03T10:00:00Z");
const touch = {
  at: NOW - 3600e3, utm_source: "ig", utm_medium: "paid_social", utm_campaign: "120210000000000001",
  utm_content: "120210000000000003", utm_term: "120210000000000002", placement: "instagram_reels",
  ref: "l.instagram.com", fbclid: true, gclid: false, path: "/alternatif-channel-manager-hotel",
};
const GRANTED = "a=1; zleeper_consent=granted; b=2";

test("consent is read from the request's own cookie", () => {
  assert.equal(requestHasAdConsent(GRANTED), true);
  assert.equal(requestHasAdConsent("zleeper_consent=denied"), false);
  assert.equal(requestHasAdConsent("zleeper_consent=grantedx"), false);
  assert.equal(requestHasAdConsent(undefined), false);
  assert.equal(signUpAttribution(touch, "zleeper_consent=denied", NOW), undefined);
  assert.equal(signUpAttribution(touch, undefined, NOW), undefined);
});

test("classified with the statistics labels, in the backend's field names", () => {
  assert.deepEqual(signUpAttribution(touch, GRANTED, NOW), {
    source: "instagram", medium: "paid_social", campaign: "120210000000000001", adset: "120210000000000002",
    ad: "120210000000000003", placement: "instagram_reels", landing_page: "switch_id",
    captured_at: "2027-01-03T09:00:00.000Z",
  });
});

test("source mapping: fb, msg, an, Google Ads, organic, direct", () => {
  const src = (t: object) => signUpAttribution(t, GRANTED, NOW)?.source;
  assert.equal(src({ utm_source: "fb", utm_medium: "paid" }), "facebook");
  assert.equal(src({ utm_source: "msg" }), "messenger");
  assert.equal(src({ utm_source: "an" }), "audience_network");
  assert.equal(src({ gclid: true }), "google_ads");
  assert.equal(src({ ref: "www.google.com" }), "organic_search");
  assert.equal(src({}), "direct");
});

test("bad input: junk dropped, Meta names count as other, bad times left out", () => {
  const a = signUpAttribution(
    { utm_source: "fb", utm_campaign: "Summer Sale", utm_term: "none", at: NOW + 3600e3, evil: "x", fbclid: "IwAR" },
    GRANTED, NOW,
  )!;
  assert.deepEqual(a, { source: "facebook", campaign: "other", adset: "other" });
  assert.equal(signUpAttribution("nope", GRANTED, NOW), undefined);
  assert.equal(signUpAttribution([touch], GRANTED, NOW), undefined);
  assert.equal(signUpAttribution({ ...touch, at: NOW - 40 * 864e5 }, GRANTED, NOW)?.captured_at, undefined);
});

test("API: /api/signup forwards attribution only with the consent cookie", async () => {
  const seen: any[] = [];
  const crs = http.createServer((req, res) => {
    let b = "";
    req.on("data", (c) => (b += c));
    req.on("end", () => {
      seen.push(JSON.parse(b));
      res.writeHead(201, { "Content-Type": "application/json" });
      res.end(JSON.stringify({ status: true, data: { user_id: "u1", email: "putu@example.com" } }));
    });
  }).listen(0);
  process.env.CRS_API_URL = `http://127.0.0.1:${(crs.address() as AddressInfo).port}`;
  process.env.CRS_SIGNUP_KEY = "k";
  const { createApiApp, addErrorHandler } = await import("../api-app.ts");
  const app = createApiApp();
  addErrorHandler(app);
  const server = app.listen(0);
  const base = `http://127.0.0.1:${(server.address() as AddressInfo).port}`;
  const origLog = console.log;
  console.log = () => undefined;
  try {
    const body = {
      token: "t", password: "secret123", lang: "en", first_name: "Putu", phone_country: "ID", phone: "+6281234567890",
      attribution: { ...touch, at: Date.now() - 60e3 },
    };
    const post = (cookie?: string) => fetch(`${base}/api/signup`, {
      method: "POST",
      headers: { "Content-Type": "application/json", ...(cookie ? { Cookie: cookie } : {}) },
      body: JSON.stringify(body),
    });
    assert.equal((await post(GRANTED)).status, 201);
    assert.equal(seen[0].attribution.source, "instagram");
    assert.equal(seen[0].attribution.campaign, "120210000000000001");
    assert.ok(!JSON.stringify(seen[0]).includes("l.instagram.com"), "raw referrer is not forwarded");
    assert.equal((await post("zleeper_consent=denied")).status, 201);
    assert.equal("attribution" in seen[1], false);
    assert.equal((await post()).status, 201);
    assert.equal("attribution" in seen[2], false);
  } finally {
    console.log = origLog;
    server.close();
    crs.close();
  }
});
