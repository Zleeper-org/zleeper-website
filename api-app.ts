// The website's API (/api/*). Used by server.ts (Docker and local) and by api/index.ts (Vercel).
import express from "express";
import crypto from "crypto";
import nodemailer from "nodemailer";
import { welcomeEmail } from "./signup-emails.js";
import { signUpAttribution } from "./signup-attribution.js";
import { COUNTRY_BY_ISO, normalizePhone } from "./src/data/countries.js";
import Stripe from "stripe";
import {
  DEFAULT_LIMITS,
  DEFAULT_TIMEZONE,
  FILTERS,
  GROUP_BY,
  type GroupBy,
  type ReportFilter,
  type StatsLimits,
  type StatsStore,
  buildReport,
  datesBetween,
  fieldFor,
  hourBucket,
  hoursBetween,
  isDate,
  isTimezone,
  memoryStore,
  overflowFieldFor,
  parseEvent,
  redisStore,
  reportCsv,
  statDate,
} from "./consent-stats.js";

// Lazy Stripe initialization to prevent crash if key is missing
let stripeClient: Stripe | null = null;
function getStripe(): Stripe | null {
  const secretKey = process.env.STRIPE_SECRET_KEY;
  if (!secretKey) {
    return null;
  }
  if (!stripeClient) {
    stripeClient = new Stripe(secretKey);
  }
  return stripeClient;
}

const isProduction = process.env.NODE_ENV === "production";

// Sends an email when SMTP is set (HTML too, if given); otherwise logs the text (never logs passwords).
async function sendEmail(to: string, subject: string, body: string, replyTo?: string, html?: string): Promise<boolean> {
  if (!process.env.SMTP_USER || !process.env.SMTP_PASS) {
    console.log(`[Email to ${to}] ${subject}\n${body}`);
    return false;
  }
  try {
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST || "smtp.gmail.com",
      port: Number(process.env.SMTP_PORT) || 587,
      secure: Number(process.env.SMTP_PORT) === 465,
      auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
    });
    await transporter.sendMail({
      from: process.env.SMTP_FROM || `"Zleeper Global" <${process.env.SMTP_USER}>`,
      to,
      replyTo,
      subject,
      text: body,
      ...(html ? { html } : {}),
    });
    return true;
  } catch (err: any) {
    console.error(`[Email to ${to}] failed:`, err?.message || err);
    return false;
  }
}

// Internal alerts (new accounts, trials, checkouts) go to one person for now; set
// INTERNAL_ALERT_EMAIL to change the recipient without a code change.
const INTERNAL_ALERT_EMAIL = process.env.INTERNAL_ALERT_EMAIL || "yacob@zleeperglobal.com";
const notifySales = (subject: string, body: string, replyTo?: string) =>
  sendEmail(INTERNAL_ALERT_EMAIL, subject, body, replyTo);

const CRS_URL = "https://crs.zleeperglobal.com";

/** 8 characters to 72 bytes (the most the backend's bcrypt takes), with a letter and a number (same rule as the form). */
const isPasswordStrong = (pw: unknown) =>
  typeof pw === "string" && pw.length >= 8 && Buffer.byteLength(pw) <= 72 && /[A-Za-z]/.test(pw) && /\d/.test(pw);

// ───────── Free sign-up: email code → password → account ─────────
// The CRS backend sends and checks the codes and limits them per email. This server adds the
// limits per visitor, which the backend can't see, and keeps the shared key out of the browser.

/** Calls a backend sign-up endpoint. Status 0 means it isn't configured or didn't answer. */
async function callCrs(path: string, body: unknown): Promise<{ status: number; data: any; message: string; retryAfter: number }> {
  const apiUrl = (process.env.CRS_API_URL || "").replace(/\/$/, "");
  const key = process.env.CRS_SIGNUP_KEY || "";
  if (!apiUrl || !key) {
    console.error("[Signup] CRS_API_URL or CRS_SIGNUP_KEY is not set.");
    return { status: 0, data: null, message: "not configured", retryAfter: 0 };
  }
  try {
    const r = await fetch(`${apiUrl}${path}`, {
      method: "POST",
      headers: { "Content-Type": "application/json", "X-Signup-Key": key },
      body: JSON.stringify(body),
      signal: AbortSignal.timeout(10_000), // the customer is waiting on a spinner
    });
    const json: any = await r.json().catch(() => ({}));
    const status = r.ok && json?.status === true ? r.status : r.ok ? 502 : r.status;
    return { status, data: json?.data, message: String(json?.stat_msg || ""), retryAfter: Number(r.headers.get("retry-after")) || 0 };
  } catch (err: any) {
    console.error(`[Signup] ${path} failed:`, err?.message || err);
    return { status: 0, data: null, message: "no answer", retryAfter: 0 };
  }
}

const hits = new Map<string, { times: number[]; windowMs: number }>();

/** True when `key` was used more than `limit` times in the last `windowMs`. */
function overLimit(key: string, limit: number, windowMs: number): boolean {
  const now = Date.now();
  const times = (hits.get(key)?.times || []).filter((t) => now - t < windowMs);
  const over = times.length >= limit;
  if (!over) times.push(now); // refused calls aren't stored, so a flood can't grow this list
  hits.set(key, { times, windowMs });
  return over;
}

// Forget visitors whose window has passed.
setInterval(() => {
  const now = Date.now();
  for (const [k, v] of hits) if (!v.times.some((t) => now - t < v.windowMs)) hits.delete(k);
}, 60_000).unref();

const LIMIT_WINDOW = 15 * 60_000;

// Events the website itself sends to Meta; anything else is refused so nobody can post fake ones.
const ALLOWED_META_EVENTS = new Set(["Lead", "DemoFormSubmitted", "CompleteRegistration", "PageView", "ViewContent", "Contact"]);

// Same rule as the backend. No quotes, commas, brackets or comments: these addresses go into mail headers.
const isEmail = (v: string) => v.length <= 254 && /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(v);
/** A person's name: at least one letter, at most 50 characters, no markup or e-mail characters; "" if not valid. */
const cleanName = (v: unknown) => {
  if (typeof v !== "string") return "";
  const s = v.replace(/[\u0000-\u001f\u007f]/g, "").replace(/\s+/g, " ").trim();
  return s.length <= 50 && !/[<>{}\[\]\\/@]/.test(s) && /\p{L}/u.test(s) ? s : "";
};
/** "+62", "812…" style input → E.164 ("+62812…"), or "" if it can't be a phone number for that country. */
const toE164 = (iso: unknown, phone: unknown) => {
  const c = typeof iso === "string" ? COUNTRY_BY_ISO[iso.toUpperCase()] : undefined;
  if (!c || typeof phone !== "string") return "";
  const digits = phone.replace(/\D/g, "");
  const national = digits.startsWith(c.dial) ? digits.slice(c.dial.length) : digits;
  const n = normalizePhone(c.dial, national);
  return n ? `+${c.dial}${n}` : "";
};
/** Text from a form: a string without control characters, cut to `max`; "" for anything else. */
const formText = (v: unknown, max: number, multiline = false) =>
  (typeof v === "string" || typeof v === "number" ? String(v) : "")
    .replace(multiline ? /[\u0000-\u0009\u000b-\u001f\u007f]/g : /[\u0000-\u001f\u007f]/g, " ")
    .trim()
    .slice(0, max);
// The visitor's IP, as the proxy in front of us reports it (see "trust proxy" below).
const clientIp = (req: express.Request) => String(req.ip || "unknown");
const pickLang = (v: unknown) => (v === "id" ? "id" : "en");

// Shown in Bali / Indonesia Central time (WITA), where the team works.
const fmtDate = (unix?: number | null) =>
  unix
    ? new Date(unix * 1000).toLocaleString("en-GB", { timeZone: "Asia/Makassar", day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" }) + " WITA"
    : "—";

// Helper for hashing user PII for Meta Conversions API (SHA-256)
function hashUserData(data: string | undefined): string | undefined {
  if (!data) return undefined;
  const normalized = data.trim().toLowerCase();
  if (!normalized) return undefined;
  return crypto.createHash("sha256").update(normalized).digest("hex");
}

/** True for the address this site is served from (Host header or APP_URL). */
const isOwnOrigin = (origin: string, host?: string) => {
  try {
    const own = [host, process.env.APP_URL && new URL(process.env.APP_URL).host];
    return own.includes(new URL(origin).host);
  } catch {
    return false; // "null" or not a URL
  }
};

// ───────── Cookie banner statistics (consent-stats.ts, docs/consent-stats.md) ─────────

let statsStore: StatsStore | null | undefined;
/** Redis when configured; in memory only outside production (on Vercel, memory is lost between calls). */
const getStatsStore = (): StatsStore | null => {
  if (statsStore !== undefined) return statsStore;
  const url = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL || "";
  const token = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN || "";
  if (url && token) statsStore = redisStore(url, token);
  else if (!isProduction) statsStore = memoryStore();
  else {
    console.error("[Consent stats] CONSENT_STATS is on but no Redis is configured (KV_REST_API_URL / KV_REST_API_TOKEN); nothing is counted.");
    statsStore = null;
  }
  return statsStore;
};

/** Counting runs only when CONSENT_STATS=on (see docs/consent-stats.md before turning it on). */
const consentStatsOn = () => process.env.CONSENT_STATS === "on";

/** Cap on new label combinations per day, and how long counters are kept (env, with safe bounds). */
const statsLimits = (): StatsLimits => {
  const n = (v: string | undefined, def: number, min: number, max: number) => {
    const x = Number(v);
    return Number.isFinite(x) && x >= min && x <= max ? Math.floor(x) : def;
  };
  return {
    maxNewPerDay: n(process.env.CONSENT_STATS_MAX_NEW_PER_DAY, DEFAULT_LIMITS.maxNewPerDay, 100, 1_000_000),
    keepSeconds: n(process.env.CONSENT_STATS_KEEP_DAYS, 400, 1, 800) * 86400,
  };
};

/** The report's default time zone: CONSENT_STATS_TIMEZONE, else WITA. A report can ask for another with ?tz=. */
const statsTimezone = () => (isTimezone(process.env.CONSENT_STATS_TIMEZONE) ? process.env.CONSENT_STATS_TIMEZONE! : DEFAULT_TIMEZONE);

/**
 * Only events from the live site are counted, so preview deployments and local tests don't mix
 * in. CONSENT_STATS_HOSTS (comma-separated) overrides; outside production every host counts.
 */
const countedHost = (origin: unknown) => {
  const hosts = (process.env.CONSENT_STATS_HOSTS || (isProduction ? "zleeperglobal.com,www.zleeperglobal.com" : ""))
    .split(",")
    .map((h) => h.trim().toLowerCase())
    .filter(Boolean);
  if (!hosts.length) return true;
  try {
    return hosts.includes(new URL(String(origin)).host.toLowerCase());
  } catch {
    return false;
  }
};

// At most this many events per minute per server instance: a flood can inflate the counts a
// little but can't run up the Redis bill. No per-visitor limit, as that would need their IP.
const STATS_PER_MINUTE = 1200;
let statsWindow = { start: 0, n: 0 };
const statsBudgetLeft = () => {
  const now = Date.now();
  if (now - statsWindow.start >= 60_000) statsWindow = { start: now, n: 0 };
  return ++statsWindow.n <= STATS_PER_MINUTE;
};

// Wrong admin tokens, counted for everyone together (not per IP).
let adminFailures: number[] = [];

/** Constant-time comparison of two secrets of any length. */
const sameSecret = (a: string, b: string) =>
  crypto.timingSafeEqual(crypto.createHash("sha256").update(a).digest(), crypto.createHash("sha256").update(b).digest());

const listParam = (v: unknown) =>
  typeof v === "string" && v ? v.split(",").map((s) => s.trim().toLowerCase()).filter(Boolean).slice(0, 50) : [];

/** The Express app with every /api route. Call addErrorHandler after adding any other routes. */
export function createApiApp() {
  const app = express();
  // Behind nginx: trust X-Forwarded-For only from private-network addresses (nginx on the host
  // reaches the container over the Docker bridge, 172.x), so visitors can't fake their IP.
  app.set("trust proxy", "loopback, linklocal, uniquelocal");

  app.disable("x-powered-by");
  app.use((req, res, next) => {
    res.set({
      "X-Content-Type-Options": "nosniff",
      "Referrer-Policy": "strict-origin-when-cross-origin",
      "Permissions-Policy": "camera=(), microphone=(), geolocation=()",
    });
    if (isProduction) {
      res.set({
        "Strict-Transport-Security": "max-age=31536000",
        "X-Frame-Options": "DENY",
        "Content-Security-Policy": "frame-ancestors 'none'; base-uri 'self'; object-src 'none'; form-action 'self'",
      });
    }
    if (req.path.startsWith("/api/")) res.set("Cache-Control", "no-store");
    next();
  });

  // Browsers always send Origin with a POST: refuse forms and scripts on other sites.
  app.use("/api", (req, res, next) => {
    const origin = req.headers.origin;
    if (req.method !== "POST" || !origin || isOwnOrigin(origin, req.headers.host)) {
      next();
      return;
    }
    res.status(403).json({ error: "forbidden" });
  });

  // Use raw body for Stripe webhook signature verification at /api/stripe and /api/stripe/webhook
  app.use((req, res, next) => {
    if (req.originalUrl === "/api/stripe" || req.originalUrl === "/api/stripe/webhook") {
      express.raw({ type: "application/json" })(req, res, next);
    } else {
      express.json({ limit: "20kb" })(req, res, next);
    }
  });

  // Health check endpoint
  app.get("/api/health", (_req, res) => {
    res.json({ status: "ok" });
  });

  // Cookie banner statistics: one anonymous count per event. Logs nothing about the request.
  app.post("/api/consent-stats/event", async (req, res) => {
    const store = consentStatsOn() ? getStatsStore() : null;
    if (!store || !statsBudgetLeft() || !countedHost(req.headers.origin)) {
      res.status(204).end();
      return;
    }
    // Crawlers and test browsers would inflate the counts. The user agent is only checked here, never kept.
    if (/bot|crawl|spider|slurp|headless|lighthouse|pagespeed|facebookexternalhit|preview|phantom|selenium|playwright|puppeteer/i.test(String(req.headers["user-agent"] || ""))) {
      res.status(204).end();
      return;
    }
    const dims = parseEvent(req.body);
    if (!dims) {
      res.status(400).json({ error: "invalid" });
      return;
    }
    try {
      await store.incr(hourBucket(), fieldFor(dims), overflowFieldFor(dims), statsLimits());
    } catch (err: any) {
      console.error("[Consent stats] count failed:", err?.message || "unknown");
    }
    res.status(204).end();
  });

  // Cookie banner report, for the team: Authorization: Bearer <CONSENT_STATS_ADMIN_TOKEN>.
  // ?from=YYYY-MM-DD&to=YYYY-MM-DD (local days in tz, default the last 30), &tz=Asia/Jakarta,
  // &groupBy=date,source,medium,campaign,adset,ad,placement,page,consent_at_load (default source),
  // filters &source= &medium= &campaign= &adset= &ad= &placement= &page= &consent_at_load=
  // (comma-separated, combined), &format=csv for a CSV file.
  app.get("/api/consent-stats", async (req, res) => {
    const secret = process.env.CONSENT_STATS_ADMIN_TOKEN || "";
    if (secret.length < 32) {
      res.status(404).json({ error: "not_found" });
      return;
    }
    const now = Date.now();
    adminFailures = adminFailures.filter((t) => now - t < LIMIT_WINDOW);
    if (adminFailures.length >= 30) {
      res.status(429).json({ error: "too_many" });
      return;
    }
    const auth = String(req.headers.authorization || "");
    const given = auth.startsWith("Bearer ") ? auth.slice(7).trim() : "";
    if (!given || !sameSecret(given, secret)) {
      adminFailures.push(now);
      res.status(401).json({ error: "unauthorized" });
      return;
    }

    const tz = req.query.tz === undefined ? statsTimezone() : req.query.tz;
    if (!isTimezone(tz)) {
      res.status(400).json({ error: "invalid_timezone", hint: "an IANA time zone, e.g. Asia/Makassar" });
      return;
    }
    const to = req.query.to === undefined ? statDate(new Date(now), tz) : req.query.to;
    const from = req.query.from === undefined ? statDate(new Date(now - 29 * 864e5), tz) : req.query.from;
    if (!isDate(from) || !isDate(to) || from > to) {
      res.status(400).json({ error: "invalid_dates", hint: "from and to as YYYY-MM-DD, from <= to" });
      return;
    }
    if (datesBetween(from, to).length > 400) {
      res.status(400).json({ error: "range_too_long", hint: "at most 400 days" });
      return;
    }
    const groupBy = (req.query.groupBy === undefined ? ["source"] : listParam(req.query.groupBy)) as GroupBy[];
    if (groupBy.some((g) => !GROUP_BY.includes(g)) || new Set(groupBy).size !== groupBy.length) {
      res.status(400).json({ error: "invalid_group", hint: `groupBy is any of ${GROUP_BY.join(", ")}, each once` });
      return;
    }
    const filter: ReportFilter = Object.fromEntries(FILTERS.map((k) => [k, listParam(req.query[k])]));
    const csv = req.query.format === "csv";
    const store = getStatsStore();
    if (!store) {
      res.status(503).json({ error: "no_storage" });
      return;
    }
    try {
      const hours = await store.read(hoursBetween(from, to, tz));
      const report = buildReport(hours, groupBy, filter, tz);
      if (csv) {
        res.setHeader("Content-Type", "text/csv; charset=utf-8");
        res.setHeader("Content-Disposition", `attachment; filename="consent-stats_${from}_${to}.csv"`);
        res.send(reportCsv(report, groupBy));
        return;
      }
      res.json({
        from,
        to,
        timezone: tz,
        collecting: consentStatsOn(),
        storage: store.kind,
        groupBy,
        filter: Object.fromEntries(Object.entries(filter).filter(([, v]) => v?.length)),
        ...report,
      });
    } catch (err: any) {
      console.error("[Consent stats] report failed:", err?.message || "unknown");
      res.status(502).json({ error: "storage_failed" });
    }
  });

  // Meta Conversions API (CAPI) Endpoint
  app.post("/api/meta-capi", async (req, res) => {
    try {
      const {
        eventName,
        isCustomEvent,
        eventId,
        eventSourceUrl,
        userData,
        customData,
      } = req.body;

      // Credentials come only from server env, never from the browser.
      const pixelId = process.env.META_PIXEL_ID || "2044827603064083";
      const accessToken = process.env.META_CAPI_ACCESS_TOKEN;
      const testEventCode = process.env.META_TEST_EVENT_CODE;

      if (!ALLOWED_META_EVENTS.has(eventName)) {
        res.status(400).json({ error: "unknown_event" });
        return;
      }
      if (overLimit(`meta:${clientIp(req)}`, 30, 15 * 60_000)) {
        res.status(429).json({ error: "too_many" });
        return;
      }
      const ip = clientIp(req);
      const clientUserAgent = req.headers["user-agent"] || "";

      const payloadUserData: Record<string, any> = {
        client_ip_address: ip,
        client_user_agent: clientUserAgent,
      };

      if (userData?.email) payloadUserData.em = [hashUserData(userData.email)];
      if (userData?.phone) payloadUserData.ph = [hashUserData(userData.phone)];
      if (userData?.fullName) payloadUserData.fn = [hashUserData(userData.fullName)];
      if (userData?.location) payloadUserData.ct = [hashUserData(userData.location)];

      const eventPayload: Record<string, any> = {
        event_name: eventName,
        event_time: Math.floor(Date.now() / 1000),
        event_id: eventId || `evt_${Date.now()}`,
        event_source_url: eventSourceUrl || "https://zleeperglobal.com",
        action_source: "website",
        user_data: payloadUserData,
        custom_data: customData || {},
      };

      const requestBody: Record<string, any> = {
        data: [eventPayload],
      };

      if (testEventCode) {
        requestBody.test_event_code = testEventCode;
      }

      if (!accessToken) {
        console.log(`[Meta CAPI] ${eventName} (not sent: META_CAPI_ACCESS_TOKEN is not set)`);
        res.json({ success: true, sent: false });
        return;
      }

      const metaApiUrl = `https://graph.facebook.com/v18.0/${pixelId}/events?access_token=${accessToken}`;
      const metaRes = await fetch(metaApiUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(requestBody),
      });

      const metaData: any = await metaRes.json().catch(() => ({}));
      if (!metaRes.ok) console.error(`[Meta CAPI] ${eventName} rejected (${metaRes.status}):`, metaData?.error?.message || "unknown");
      res.json({ success: metaRes.ok, sent: metaRes.ok });
    } catch (err: any) {
      console.error("Meta CAPI dispatch error:", err);
      res.status(500).json({ error: "meta_failed" });
    }
  });

  // Stripe Configuration & Status check endpoint
  app.get("/api/stripe/config", (_req, res) => {
    const isConfigured = Boolean(process.env.STRIPE_SECRET_KEY);
    res.json({
      configured: isConfigured,
      publishableKey: process.env.STRIPE_PUBLISHABLE_KEY || null,
      currency: "usd",
      pricing: {
        hotel: {
          baseRooms: 4,
          basePrice: 20,
          extraRoomRate: 5,
          minPrice: 20,
        },
        villa: {
          baseRooms: 2,
          basePrice: 14,
          extraRoomRate: 7,
          minPrice: 14,
        },
      },
    });
  });

  // Stripe Webhook Endpoint: Handles both POST /api/stripe and POST /api/stripe/webhook
  const handleStripeWebhook = async (req: express.Request, res: express.Response) => {
    const stripe = getStripe();
    const sig = req.headers["stripe-signature"] as string | undefined;
    const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;

    let event: Stripe.Event;

    try {
      if (webhookSecret && stripe) {
        // Verify genuine signature from Stripe using raw body buffer
        if (!sig) throw new Error("Missing stripe-signature header");
        event = stripe.webhooks.constructEvent(req.body, sig, webhookSecret);
      } else if (isProduction) {
        console.error("[Stripe Webhook] STRIPE_WEBHOOK_SECRET is not set; rejecting unsigned event.");
        res.status(400).send("Webhook secret not configured");
        return;
      } else {
        // Fallback if webhook secret is not set yet or parsing in dev mode
        const parsed = typeof req.body === "string" || Buffer.isBuffer(req.body)
          ? JSON.parse(req.body.toString("utf-8"))
          : req.body;
        event = parsed;
      }
    } catch (err: any) {
      console.error(`[Stripe Webhook] Signature verification failed: ${err.message}`);
      res.status(400).send(`Webhook Error: ${err.message}`);
      return;
    }

    console.log(`[Stripe Webhook] Received event: ${event.type} (ID: ${event.id})`);

    // Handle key subscription and checkout events
    try {
      switch (event.type) {
        case "checkout.session.completed": {
          const session = event.data.object as Stripe.Checkout.Session;
          console.log(`[Stripe Webhook] Checkout completed for session ${session.id}. Customer: ${session.customer_email}`);
          const m = session.metadata || {};
          let trialEnd = "—";
          if (stripe && typeof session.subscription === "string") {
            const sub = await stripe.subscriptions.retrieve(session.subscription);
            trialEnd = fmtDate(sub.trial_end);
          }
          await notifySales(
            `[Trial started] ${m.propertyName || "New property"} (${m.roomCount || "?"} ${m.propertyType === "villa" ? "units" : "rooms"}, $${m.monthlyTotal || "?"}/mo)`,
            [
              "A customer finished Stripe Checkout. Their 14-day free trial has started.",
              "Please send their CRS login details within 24 business hours.",
              "",
              `Property: ${m.propertyName || "—"}`,
              `Type: ${m.propertyType || "—"}`,
              `Rooms / units: ${m.roomCount || "—"}`,
              `Monthly after trial: $${m.monthlyTotal || "—"} USD`,
              `Trial ends: ${trialEnd}`,
              `Customer email: ${session.customer_details?.email || session.customer_email || "—"}`,
              `Customer name: ${session.customer_details?.name || "—"}`,
              "",
              `Stripe customer: ${session.customer || "—"}`,
              `Stripe subscription: ${session.subscription || "—"}`,
            ].join("\n"),
            session.customer_details?.email || session.customer_email || undefined,
          );
          break;
        }

        case "customer.subscription.created": {
          const sub = event.data.object as Stripe.Subscription;
          console.log(`[Stripe Webhook] Subscription created: ${sub.id}. Status: ${sub.status}. Trial ends: ${sub.trial_end ? new Date(sub.trial_end * 1000).toISOString() : 'None'}`);
          break;
        }

        case "customer.subscription.trial_will_end": {
          const sub = event.data.object as Stripe.Subscription;
          console.log(`[Stripe Webhook] Trial ending soon for subscription: ${sub.id}`);
          await notifySales(
            `[Trial ends ${fmtDate(sub.trial_end)}] ${sub.metadata?.propertyName || sub.id}`,
            `The free trial for ${sub.metadata?.propertyName || "a property"} ends on ${fmtDate(sub.trial_end)}; the first charge runs then.\nContact: ${sub.metadata?.contactEmail || "—"}\nStripe subscription: ${sub.id}`,
            sub.metadata?.contactEmail || undefined,
          );
          break;
        }

        case "invoice.paid": {
          const invoice = event.data.object as Stripe.Invoice;
          console.log(`[Stripe Webhook] Invoice paid: ${invoice.id}. Amount: $${(invoice.amount_paid / 100).toFixed(2)}`);
          break;
        }

        case "invoice.payment_failed": {
          const invoice = event.data.object as Stripe.Invoice;
          console.warn(`[Stripe Webhook] Invoice payment failed: ${invoice.id}`);
          await notifySales(
            `[Payment failed] ${invoice.customer_email || invoice.id}`,
            `A subscription payment failed. Stripe retries automatically; consider contacting the customer.\nCustomer email: ${invoice.customer_email || "—"}\nAmount due: $${(invoice.amount_due / 100).toFixed(2)}\nInvoice: ${invoice.hosted_invoice_url || invoice.id}`,
            invoice.customer_email || undefined,
          );
          break;
        }

        default:
          console.log(`[Stripe Webhook] Unhandled event type ${event.type}`);
      }

      res.status(200).json({ received: true, eventType: event.type });
    } catch (err: any) {
      console.error(`[Stripe Webhook] Error processing event ${event.type}:`, err);
      res.status(500).json({ error: "Failed to process webhook event" });
    }
  };

  app.post("/api/stripe", handleStripeWebhook);
  app.post("/api/stripe/webhook", handleStripeWebhook);

  // Local only: preview the welcome email in a browser: /dev/emails/welcome?lang=id
  if (!isProduction) {
    app.get("/dev/emails/welcome", (req, res) => {
      const lang = req.query.lang === "id" ? "id" : "en";
      const site = `${req.protocol}://${req.get("host")}`;
      const mail = welcomeEmail(lang, "manager@resort.com", site, "Putu");
      if (req.query.format === "text") res.type("text/plain").send(`Subject: ${mail.subject}\n\n${mail.text}`);
      else res.type("html").send(mail.html);
    });
  }

  // Free sign-up, step 1: the backend emails a 6-digit code (one per email every 3 minutes).
  app.post("/api/signup/send-code", async (req, res) => {
    const email = typeof req.body?.email === "string" ? req.body.email.trim().toLowerCase() : "";
    if (!isEmail(email)) {
      res.status(400).json({ error: "invalid_email" });
      return;
    }
    if (overLimit(`send:${clientIp(req)}`, 8, LIMIT_WINDOW)) {
      res.status(429).json({ error: "too_many" });
      return;
    }
    // Hidden field people never see: only bots fill it. Answer as if it worked and send nothing.
    if (typeof req.body?.zl_hp === "string" && req.body.zl_hp.trim()) {
      console.warn("[Signup] honeypot filled, code not sent");
      res.json({ success: true, resendAfter: 180 });
      return;
    }
    const r = await callCrs("/user/sign-up/send-otp", {
      email,
      first_name: cleanName(req.body?.first_name),
      language_preference: pickLang(req.body?.lang) === "id" ? "indo" : "en",
    });
    if (r.status === 200) {
      res.json({ success: true, resendAfter: Number(r.data?.resend_after) || 180 });
    } else if (r.status === 429) {
      res.status(429).json({ error: "wait", retryAfter: r.retryAfter || 180 });
    } else if (r.status === 400) {
      res.status(400).json({ error: "invalid_email" });
    } else {
      console.error(`[Signup] send-otp failed (${r.status}): ${r.message}`);
      res.status(502).json({ error: "send_failed" });
    }
  });

  // Free sign-up, step 2: the backend checks the code (five tries per email every 3 minutes)
  // and answers a short-lived token for step 3.
  app.post("/api/signup/verify-code", async (req, res) => {
    const email = typeof req.body?.email === "string" ? req.body.email.trim().toLowerCase() : "";
    const code = typeof req.body?.code === "string" ? req.body.code.replace(/\D/g, "") : "";
    if (overLimit(`verify:${clientIp(req)}`, 20, LIMIT_WINDOW)) {
      res.status(429).json({ error: "too_many" });
      return;
    }
    if (!isEmail(email) || code.length !== 6) {
      res.status(400).json({ error: "invalid" });
      return;
    }
    const r = await callCrs("/user/sign-up/verify-otp", { email, otp: code });
    if (r.status === 200 && typeof r.data?.signup_token === "string") {
      res.json({ success: true, token: r.data.signup_token });
    } else if (r.status === 400) {
      res.status(400).json({ error: "invalid" });
    } else if (r.status === 410) {
      res.status(400).json({ error: "expired" });
    } else if (r.status === 429) {
      res.status(429).json({ error: "too_many", retryAfter: r.retryAfter || 180 });
    } else {
      console.error(`[Signup] verify-otp failed (${r.status}): ${r.message}`);
      res.status(502).json({ error: "unavailable" });
    }
  });

  // Free sign-up, step 3: create the CRS account. The backend takes the email from the token.
  app.post("/api/signup", async (req, res) => {
    if (overLimit(`signup:${clientIp(req)}`, 20, LIMIT_WINDOW)) {
      res.status(429).json({ error: "too_many" });
      return;
    }
    const token = typeof req.body?.token === "string" ? req.body.token : "";
    const password = req.body?.password;
    const lang = pickLang(req.body?.lang);
    if (!token) {
      res.status(400).json({ error: "session_expired" });
      return;
    }
    if (!isPasswordStrong(password)) {
      res.status(400).json({ error: "weak_password" });
      return;
    }
    const firstName = cleanName(req.body?.first_name);
    const lastName = cleanName(req.body?.last_name);
    const phoneCountry = typeof req.body?.phone_country === "string" ? req.body.phone_country.toUpperCase() : "";
    const phone = toE164(phoneCountry, req.body?.phone);
    if (!firstName || !phone) {
      res.status(400).json({ error: "invalid_details" });
      return;
    }

    const r = await callCrs("/user/sign-up", {
      signup_token: token,
      password,
      first_name: firstName,
      last_name: lastName,
      phone,
      language_preference: lang === "id" ? "indo" : "en",
      // Only when the visitor accepted advertising cookies (checked again here from the cookie).
      attribution: signUpAttribution(req.body?.attribution, req.headers.cookie),
    });
    if (r.status === 409) {
      res.status(409).json({ error: "exists" });
      return;
    }
    if (r.status === 410) {
      res.status(400).json({ error: "session_expired" });
      return;
    }
    if (r.status !== 201 || typeof r.data?.email !== "string") {
      console.error(`[Signup] sign-up failed (${r.status}): ${r.message}`);
      res.status(502).json({ error: "create_failed" });
      return;
    }
    const email: string = r.data.email;

    console.log(`[Signup] Account created for ${email}`);
    const welcome = welcomeEmail(lang, email, undefined, firstName);
    await sendEmail(email, welcome.subject, welcome.text, "sales@zleeperglobal.com", welcome.html);
    await notifySales(
      `[New free account] ${[firstName, lastName].join(" ").trim()} · ${email}`,
      [
        "A new customer created a free Zleeper account (email verified). They can log in to the CRS now.",
        "",
        `Name: ${[firstName, lastName].join(" ").trim()}`,
        `Email: ${email}`,
        `Phone: ${phone} (${COUNTRY_BY_ISO[phoneCountry]?.name || phoneCountry})`,
        `WhatsApp: https://wa.me/${phone.slice(1)}`,
        `Language: ${lang === "id" ? "Bahasa Indonesia" : "English"}`,
        "",
        "Reach out to help them set up their first property.",
      ].join("\n"),
      email,
    );
    res.status(201).json({ success: true, email, loginUrl: `${CRS_URL}/login` });
  });

  // Inquiry endpoint for Free Trial & Demo Requests
  app.post("/api/send-inquiry", async (req, res) => {
    try {
      const body = req.body ?? {};
      const type = formText(body.type, 30); // 'free_trial' | 'demo_request'
      const name = formText(body.name, 120);
      const phone = formText(body.phone, 40);
      const location = formText(body.location, 200);
      const propertyName = formText(body.propertyName, 120);
      const propertyType = formText(body.propertyType, 60);
      const rooms = formText(body.rooms, 20);
      const selectedPlan = formText(body.selectedPlan, 120);
      const message = formText(body.message, 5000, true);

      const cleanEmail = typeof body.email === "string" ? body.email.trim() : "";
      if (!isEmail(cleanEmail) || !name) {
        res.status(400).json({ error: "invalid_input" });
        return;
      }
      if (overLimit(`inquiry:${clientIp(req)}`, 5, 15 * 60_000)) {
        res.status(429).json({ error: "too_many" });
        return;
      }
      if (isProduction && (!process.env.SMTP_USER || !process.env.SMTP_PASS)) {
        console.error("[Inquiry] SMTP is not configured; cannot deliver to sales.");
        res.status(503).json({ error: "unavailable" });
        return;
      }

      const inquiryRecord = {
        id: `INQ-${Date.now()}`,
        timestamp: new Date().toISOString(),
        type: type || 'inquiry',
        name: name || propertyName || 'Valued Prospect',
        email: cleanEmail,
        phone: phone || 'N/A',
        location: location || 'N/A',
        propertyName: propertyName || name || 'N/A',
        propertyType: propertyType || 'N/A',
        rooms: rooms || 'N/A',
        selectedPlan: selectedPlan || 'N/A',
        message: message || 'N/A',
        destination: 'sales@zleeperglobal.com'
      };

      console.log('----------------------------------------------------');
      console.log('NEW INQUIRY RECEIVED FOR sales@zleeperglobal.com:');
      console.log(JSON.stringify(inquiryRecord, null, 2));
      console.log('----------------------------------------------------');

      // Attempt SMTP email dispatch if SMTP credentials exist
      let emailSent = false;
      let emailStatus = 'Queued & Logged';

      if (process.env.SMTP_USER && process.env.SMTP_PASS) {
        try {
          const transporter = nodemailer.createTransport({
            host: process.env.SMTP_HOST || 'smtp.gmail.com',
            port: Number(process.env.SMTP_PORT) || 587,
            secure: Number(process.env.SMTP_PORT) === 465,
            auth: {
              user: process.env.SMTP_USER,
              pass: process.env.SMTP_PASS,
            },
          });

          const mailSubject = type === 'signup'
            ? `[New Property Sign Up] ${propertyName || name || 'New Property'} (${rooms || '4+'} units)`
            : type === 'free_trial'
            ? `[New Free Trial Request] ${propertyName || name || 'Hotel Property'}`
            : `[New Demo Request] ${name || 'Prospect'} - ${propertyType || 'Property'}`;

          const mailBody = `
NEW ${type === 'signup' ? 'PROPERTY REGISTRATION / SIGN UP' : type === 'free_trial' ? 'FREE TRIAL REQUEST' : 'DEMO REQUEST'}

Target Recipient: sales@zleeperglobal.com
Timestamp: ${inquiryRecord.timestamp}

Contact Details:
----------------
- Name / Owner: ${inquiryRecord.name}
- Property Name: ${propertyName || inquiryRecord.name}
- Work / Login Email: ${inquiryRecord.email}
- Phone / WhatsApp: ${inquiryRecord.phone}
- Location / Address: ${inquiryRecord.location}
- Property Type: ${inquiryRecord.propertyType}
- Rooms / Units: ${inquiryRecord.rooms}
- Selected Plan / Tier: ${inquiryRecord.selectedPlan}

Details & Notes:
----------------
${inquiryRecord.message}
          `;

          await transporter.sendMail({
            from: process.env.SMTP_FROM || `"Zleeper Global" <${process.env.SMTP_USER}>`,
            to: 'sales@zleeperglobal.com',
            replyTo: cleanEmail,
            subject: mailSubject,
            text: mailBody,
          });

          emailSent = true;
          emailStatus = 'Delivered to sales@zleeperglobal.com';
        } catch (mailErr: any) {
          console.error('[Inquiry] Email to sales failed:', mailErr?.message || mailErr);
          if (isProduction) {
            res.status(502).json({ error: "send_failed" });
            return;
          }
          emailStatus = 'Not sent (email failed; logged only)';
        }
      } else {
        emailStatus = 'Saved server-side (sales@zleeperglobal.com inquiry created)';
      }

      res.json({ success: true, emailSent, emailStatus });
    } catch (err: any) {
      console.error('Error processing inquiry:', err);
      res.status(500).json({ error: 'inquiry_failed' });
    }
  });

  app.all("/api/*", (_req, res) => {
    res.status(404).json({ error: "not_found" });
  });

  return app;
}

/** Must be added last. */
export function addErrorHandler(app: express.Express) {
  // Bad or oversized request bodies: a short answer, never a stack trace.
  app.use((err: any, _req: express.Request, res: express.Response, next: express.NextFunction) => {
    if (res.headersSent) {
      next(err);
      return;
    }
    const status = Number(err?.status) >= 400 && Number(err?.status) < 500 ? Number(err.status) : 500;
    if (status === 500) console.error("[Server]", err);
    res.status(status).json({ error: status === 500 ? "server_error" : "bad_request" });
  });
}
