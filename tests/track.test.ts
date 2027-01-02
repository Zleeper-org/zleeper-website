import { test, beforeEach } from "node:test";
import assert from "node:assert/strict";

// A minimal browser: window.location, localStorage, dataLayer.
const store = new Map<string, string>();
const g = globalThis as any;
g.localStorage = {
  getItem: (k: string) => (store.has(k) ? store.get(k)! : null),
  setItem: (k: string, v: string) => void store.set(k, String(v)),
  removeItem: (k: string) => void store.delete(k),
};
g.window = { location: { search: "" } };
let cookie = "";
g.document = { get cookie() { return cookie; } };

const { rememberSource, readSource, startSignup, track, FUNNEL_EVENTS } = await import("../src/switch/track.ts");
const KEY = "zleeper_lp_source";

beforeEach(() => {
  store.clear();
  cookie = "zleeper_consent=granted";
  g.window = { location: { search: "" } };
});

test("saves the six ad parameters and gclid, never fbclid", () => {
  g.window.location.search =
    "?utm_source=ig&utm_medium=paid_social&utm_campaign=120212345678901234&utm_content=120212345678905678&utm_term=120212345678909999&placement=Instagram_Stories&fbclid=IwAR0secret&gclid=Cj0KCQ-abc_123";
  rememberSource();
  const saved = JSON.parse(store.get(KEY)!);
  assert.equal(saved.utm_source, "ig");
  assert.equal(saved.ad_platform, "Instagram");
  assert.equal(saved.utm_medium, "paid_social");
  assert.equal(saved.utm_campaign, "120212345678901234");
  assert.equal(saved.utm_content, "120212345678905678");
  assert.equal(saved.utm_term, "120212345678909999");
  assert.equal(saved.ad_placement, "instagram_stories");
  assert.equal(saved.gclid, "Cj0KCQ-abc_123");
  assert.ok(!store.get(KEY)!.includes("IwAR0secret"));
  assert.ok(!("fbclid" in saved));
});

test("without ad consent: the fields saved before are kept, the ad id, placement and platform are not", () => {
  for (const c of ["", "zleeper_consent=denied"]) {
    cookie = c;
    store.clear();
    g.window.location.search =
      "?utm_source=fb&utm_medium=paid_social&utm_campaign=1202&utm_content=1203&utm_term=1204&placement=Facebook_Reels&gclid=abc";
    rememberSource();
    const saved = JSON.parse(store.get(KEY)!);
    assert.deepEqual(
      { ...saved, at: 0 },
      { page: "alternatif-channel-manager-hotel", at: 0, utm_source: "fb", utm_medium: "paid_social", utm_campaign: "1202", utm_term: "1204", gclid: "abc" },
    );
  }
});

test("no parameters: only page and time are saved", () => {
  rememberSource();
  const saved = JSON.parse(store.get(KEY)!);
  assert.deepEqual(Object.keys(saved).sort(), ["at", "page"]);
});

test("Google Ads gclid alone still works as before", () => {
  g.window.location.search = "?gclid=EAIaIQobChMI-xyz&utm_source=google&utm_medium=cpc&utm_campaign=brand";
  rememberSource();
  assert.deepEqual(
    { ...readSource(), at: 0 },
    { page: "alternatif-channel-manager-hotel", at: 0, gclid: "EAIaIQobChMI-xyz", utm_source: "google", utm_medium: "cpc", utm_campaign: "brand" },
  );
});

test("readSource rebuilds from known keys and re-checks values", () => {
  store.set(
    KEY,
    JSON.stringify({ page: "x", at: Date.now(), utm_source: "fb", utm_campaign: "a@b.com", ad_placement: "feed", fbclid: "IwAR", email: "a@b.com" }),
  );
  const s = readSource()!;
  assert.equal(s.utm_source, "fb");
  assert.equal(s.ad_platform, "Facebook");
  assert.equal(s.ad_placement, "feed");
  assert.ok(!("utm_campaign" in s));
  assert.ok(!("fbclid" in s));
  assert.ok(!("email" in s));
});

test("readSource ignores old, broken or missing entries", () => {
  assert.equal(readSource(), null);
  store.set(KEY, "{not json");
  assert.equal(readSource(), null);
  store.set(KEY, JSON.stringify({ page: "x", at: Date.now() - 31 * 864e5, utm_source: "fb" }));
  assert.equal(readSource(), null);
});

test("the CTA's own placement is not overwritten by Meta's", () => {
  g.window.location.search = "?utm_source=fb&placement=Facebook_Mobile_Feed";
  g.window.dataLayer = [];
  startSignup("hero");
  assert.equal(g.window.dataLayer[0].placement, "hero");
  assert.equal(JSON.parse(store.get(KEY)!).ad_placement, "facebook_mobile_feed");
});

test("onceKey sends an event once however often it is called", () => {
  g.window.dataLayer = [];
  for (let i = 0; i < 3; i++) track(FUNNEL_EVENTS.videoUnmuted, {}, "video");
  assert.equal(g.window.dataLayer.length, 1);
});
