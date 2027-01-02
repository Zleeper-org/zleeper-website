import { test } from "node:test";
import assert from "node:assert/strict";
import { META_PLATFORMS, cleanId, cleanTag, platformFor, readAdParams } from "../src/tracking/adParams.ts";

const META_URL =
  "?utm_source=fb&utm_medium=paid_social&utm_campaign=120212345678901234&utm_content=120212345678905678&utm_term=120212345678909999&placement=Facebook_Mobile_Feed&fbclid=IwAR0secret";

test("reads all six Meta parameters, ids kept as exact strings", () => {
  assert.deepEqual(readAdParams(META_URL), {
    utm_source: "fb",
    utm_medium: "paid_social",
    utm_campaign: "120212345678901234",
    utm_content: "120212345678905678",
    utm_term: "120212345678909999",
    ad_placement: "facebook_mobile_feed",
    ad_platform: "Facebook",
  });
  // 18-digit ids lose digits as numbers; the strings must not.
  assert.notEqual(String(Number("120212345678901234")), "120212345678901234");
  assert.equal(typeof readAdParams(META_URL).utm_campaign, "string");
});

test("never returns fbclid or gclid", () => {
  const p = readAdParams(META_URL + "&gclid=abc");
  assert.ok(!("fbclid" in p));
  assert.ok(!("gclid" in p));
  assert.ok(!JSON.stringify(p).includes("IwAR0secret"));
});

test("maps fb / ig / an / msg to platforms", () => {
  assert.deepEqual(META_PLATFORMS, { fb: "Facebook", ig: "Instagram", an: "Audience Network", msg: "Messenger" });
  for (const [k, v] of Object.entries(META_PLATFORMS)) assert.equal(readAdParams(`?utm_source=${k.toUpperCase()}`).ad_platform, v);
  assert.equal(platformFor("google"), undefined);
  assert.deepEqual(readAdParams("?utm_source=google&utm_medium=cpc"), { utm_source: "google", utm_medium: "cpc" });
});

test("missing parameters are left out, not set to empty", () => {
  assert.deepEqual(readAdParams(""), {});
  assert.deepEqual(readAdParams("?utm_source=&utm_campaign=%20%20"), {});
  assert.deepEqual(readAdParams("?utm_campaign=123"), { utm_campaign: "123" });
  // Meta leaves {{placement}} unfilled in some previews: the braces fail the check.
  assert.deepEqual(readAdParams("?placement={{placement}}&utm_campaign={{campaign.id}}"), {});
});

test("drops values that could be personal or unsafe", () => {
  for (const bad of [
    "someone@example.com",
    "+62 812 3456 7890",
    "https://evil.example/x",
    "<script>alert(1)</script>",
    "a\u0000b",
    "x".repeat(101),
  ]) {
    assert.equal(cleanId(bad), undefined, bad);
    assert.equal(cleanTag(bad), undefined, bad);
  }
  assert.equal(cleanTag("x".repeat(65)), undefined);
  assert.equal(cleanTag(123 as unknown), undefined);
  assert.equal(cleanId(null), undefined);
});

test("trims, lower-cases tags, keeps case for hand-written campaign names", () => {
  assert.equal(cleanTag("  IG "), "ig");
  assert.equal(cleanId(" Spring-Sale_2027 "), "Spring-Sale_2027");
});
