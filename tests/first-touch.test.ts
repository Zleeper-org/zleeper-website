import { test, beforeEach } from "node:test";
import assert from "node:assert/strict";

// A minimal browser: window (with events), location, referrer, cookie, localStorage.
const store = new Map<string, string>();
const g = globalThis as any;
g.localStorage = {
  getItem: (k: string) => (store.has(k) ? store.get(k)! : null),
  setItem: (k: string, v: string) => void store.set(k, String(v)),
  removeItem: (k: string) => void store.delete(k),
};
let cookie = "";
let referrer = "";
g.document = { get cookie() { return cookie; }, get referrer() { return referrer; } };
const browser = (search = "", pathname = "/") => {
  g.window = Object.assign(new EventTarget(), { location: { search, pathname, hostname: "localhost", protocol: "http:" } });
};
browser();

const { captureFirstTouch, readFirstTouch, resetFirstTouchForTest } = await import("../src/tracking/firstTouch.ts");
const { saveConsent } = await import("../src/consent/consent.ts");
const KEY = "zl_first_touch";
const AD = "?utm_source=ig&utm_medium=paid_social&utm_campaign=120210000000000001&utm_content=120210000000000003&utm_term=120210000000000002&placement=Instagram_Reels&fbclid=IwAR0secret&gclid=Cj0secret";

beforeEach(() => {
  store.clear();
  cookie = "";
  referrer = "";
  resetFirstTouchForTest();
});

// saveConsent writes document.cookie; the shim only has a getter, so set it the same way here.
const accept = () => {
  Object.defineProperty(g.document, "cookie", { configurable: true, get: () => cookie, set: (v: string) => { cookie = v.split(";")[0]; } });
  saveConsent("granted");
};
const reject = () => {
  Object.defineProperty(g.document, "cookie", { configurable: true, get: () => cookie, set: (v: string) => { cookie = v.split(";")[0]; } });
  saveConsent("denied");
};

test("with consent already given: saves the cleaned ad parameters, never click id values", () => {
  cookie = "zleeper_consent=granted";
  referrer = "https://l.instagram.com/?u=x";
  browser(AD, "/alternatif-channel-manager-hotel");
  captureFirstTouch();
  const raw = store.get(KEY)!;
  assert.ok(!raw.includes("IwAR0secret") && !raw.includes("Cj0secret"));
  const t = readFirstTouch()!;
  assert.deepEqual({ ...t, at: 0 }, {
    at: 0, utm_source: "ig", utm_medium: "paid_social", utm_campaign: "120210000000000001",
    utm_content: "120210000000000003", utm_term: "120210000000000002", placement: "instagram_reels",
    ref: "l.instagram.com", fbclid: true, gclid: true, path: "/alternatif-channel-manager-hotel",
  });
});

test("no choice yet: nothing saved until the visitor accepts on this page", () => {
  browser(AD, "/");
  captureFirstTouch();
  assert.equal(store.has(KEY), false);
  accept();
  assert.equal(readFirstTouch()?.utm_campaign, "120210000000000001");
});

test("rejecting saves nothing, and deletes a saved first touch", () => {
  browser(AD, "/");
  captureFirstTouch();
  reject();
  assert.equal(store.has(KEY), false);

  resetFirstTouchForTest();
  cookie = "zleeper_consent=granted";
  browser(AD, "/");
  captureFirstTouch();
  assert.ok(store.has(KEY));
  reject();
  assert.equal(store.has(KEY), false);
});

test("a saved choice of denied clears an old first touch on the next page load", () => {
  store.set(KEY, JSON.stringify({ at: Date.now(), utm_source: "fb" }));
  cookie = "zleeper_consent=denied";
  captureFirstTouch();
  assert.equal(store.has(KEY), false);
});

test("first touch only: a later visit does not overwrite it; calling twice runs once", () => {
  cookie = "zleeper_consent=granted";
  browser("?utm_source=fb&utm_campaign=111111", "/");
  captureFirstTouch();
  captureFirstTouch();
  resetFirstTouchForTest();
  browser("?utm_source=google&utm_medium=cpc", "/blog");
  captureFirstTouch();
  assert.equal(readFirstTouch()?.utm_source, "fb");
});

test("read back: needs consent, expires after 30 days, drops edited or unknown fields", () => {
  store.set(KEY, JSON.stringify({ at: Date.now(), utm_source: "fb", utm_campaign: "<script>", evil: "x", ref: "bad host!", fbclid: "IwAR", path: "javascript:x" }));
  assert.equal(readFirstTouch(), null); // no consent
  cookie = "zleeper_consent=granted";
  assert.deepEqual({ ...readFirstTouch()!, at: 0 }, { at: 0, utm_source: "fb", fbclid: false, gclid: false });
  store.set(KEY, JSON.stringify({ at: Date.now() - 31 * 864e5, utm_source: "fb" }));
  assert.equal(readFirstTouch(), null);
});

test("hotels' guest reservation pages never save anything", () => {
  cookie = "zleeper_consent=granted";
  browser(AD, "/reservation/villa-sari");
  captureFirstTouch();
  assert.equal(store.has(KEY), false);
});
