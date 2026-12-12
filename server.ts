import "dotenv/config";
import express from "express";
import path from "path";
import crypto from "crypto";
import nodemailer from "nodemailer";
import { codeEmail, welcomeEmail } from "./signup-emails";
import { COUNTRY_BY_ISO, normalizePhone } from "./src/data/countries";
import Stripe from "stripe";
import { createServer as createViteServer } from "vite";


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

const notifySales = (subject: string, body: string, replyTo?: string) =>
  sendEmail("sales@zleeperglobal.com", subject, body, replyTo);

const CRS_URL = "https://crs.zleeperglobal.com";

/** At least 8 characters, with at least one letter and one number (same rule as the form). */
const isPasswordStrong = (pw: unknown) =>
  typeof pw === "string" && pw.length >= 8 && pw.length <= 128 && /[A-Za-z]/.test(pw) && /\d/.test(pw);

// ───────── Free sign-up: email code → password → account ─────────
// Kept in memory: the website runs as one container, and codes only live for minutes.
const CODE_TTL = 10 * 60_000; // a code is valid for 10 minutes
const TOKEN_TTL = 30 * 60_000; // after verifying, 30 minutes to choose a password
const RESEND_AFTER = 60_000; // one code per email per minute
const MAX_CODE_TRIES = 5;

const signupCodes = new Map<string, { hash: string; expires: number; sentAt: number; tries: number }>();
const signupTokens = new Map<string, { email: string; expires: number }>();
const hits = new Map<string, number[]>();

/** True when `key` was used more than `limit` times in the last `windowMs`. */
function overLimit(key: string, limit: number, windowMs: number): boolean {
  const now = Date.now();
  const recent = (hits.get(key) || []).filter((t) => now - t < windowMs);
  recent.push(now);
  hits.set(key, recent);
  return recent.length > limit;
}

function pruneSignupState() {
  const now = Date.now();
  for (const [k, v] of signupCodes) if (v.expires < now) signupCodes.delete(k);
  for (const [k, v] of signupTokens) if (v.expires < now) signupTokens.delete(k);
  for (const [k, v] of hits) if (!v.some((t) => now - t < 60 * 60_000)) hits.delete(k);
}

// Events the website itself sends to Meta; anything else is refused so nobody can post fake ones.
const ALLOWED_META_EVENTS = new Set(["Lead", "DemoFormSubmitted", "CompleteRegistration", "PageView", "ViewContent", "Contact"]);

const hashCode = (email: string, code: string) =>
  crypto.createHash("sha256").update(`${email}:${code}`).digest("hex");

const isEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) && v.length <= 254;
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

async function startServer() {
  const app = express();
  const PORT = Number(process.env.PORT) || 3000;
  // Behind nginx: trust X-Forwarded-For only from private-network addresses (nginx on the host
  // reaches the container over the Docker bridge, 172.x), so visitors can't fake their IP.
  app.set("trust proxy", "loopback, linklocal, uniquelocal");

  // Use raw body for Stripe webhook signature verification at /api/stripe and /api/stripe/webhook
  app.use((req, res, next) => {
    if (req.originalUrl === "/api/stripe" || req.originalUrl === "/api/stripe/webhook") {
      express.raw({ type: "application/json" })(req, res, next);
    } else {
      express.json()(req, res, next);
    }
  });

  // Health check endpoint
  app.get("/api/health", (_req, res) => {
    res.json({ status: "ok" });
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

  // Local only: preview the sign-up emails in a browser, e.g. /dev/emails/welcome?lang=id
  if (!isProduction) {
    app.get("/dev/emails/:name", (req, res) => {
      const lang = req.query.lang === "id" ? "id" : "en";
      const site = `${req.protocol}://${req.get("host")}`;
      const mail = req.params.name === "welcome" ? welcomeEmail(lang, "manager@resort.com", site, "Putu") : codeEmail(lang, "482913", site, "Putu");
      if (req.query.format === "text") res.type("text/plain").send(`Subject: ${mail.subject}\n\n${mail.text}`);
      else res.type("html").send(mail.html);
    });
  }

  // Free sign-up, step 1: email a 6-digit code.
  app.post("/api/signup/send-code", async (req, res) => {
    pruneSignupState();
    const email = typeof req.body?.email === "string" ? req.body.email.trim().toLowerCase() : "";
    const lang = pickLang(req.body?.lang);
    if (!isEmail(email)) {
      res.status(400).json({ error: "invalid_email" });
      return;
    }
    if (overLimit(`send:${clientIp(req)}`, 8, 15 * 60_000)) {
      res.status(429).json({ error: "too_many" });
      return;
    }
    const previous = signupCodes.get(email);
    if (previous && Date.now() - previous.sentAt < RESEND_AFTER) {
      res.status(429).json({ error: "wait", retryAfter: Math.ceil((RESEND_AFTER - (Date.now() - previous.sentAt)) / 1000) });
      return;
    }
    if (isProduction && (!process.env.SMTP_USER || !process.env.SMTP_PASS)) {
      console.error("[Signup] SMTP is not configured; cannot send verification codes.");
      res.status(503).json({ error: "unavailable" });
      return;
    }

    const firstName = cleanName(req.body?.first_name);
    const code = String(crypto.randomInt(0, 1_000_000)).padStart(6, "0");
    signupCodes.set(email, { hash: hashCode(email, code), expires: Date.now() + CODE_TTL, sentAt: Date.now(), tries: 0 });
    const mail = codeEmail(lang, code, undefined, firstName || undefined);
    const sent = await sendEmail(email, mail.subject, mail.text, undefined, mail.html);
    if (!sent && isProduction) {
      signupCodes.delete(email);
      res.status(502).json({ error: "send_failed" });
      return;
    }
    res.json({ success: true, resendAfter: RESEND_AFTER / 1000 });
  });

  // Free sign-up, step 2: check the code; returns a short-lived token for step 3.
  app.post("/api/signup/verify-code", (req, res) => {
    pruneSignupState();
    const email = typeof req.body?.email === "string" ? req.body.email.trim().toLowerCase() : "";
    const code = typeof req.body?.code === "string" ? req.body.code.replace(/\D/g, "") : "";
    if (overLimit(`verify:${clientIp(req)}`, 20, 15 * 60_000)) {
      res.status(429).json({ error: "too_many" });
      return;
    }
    const rec = signupCodes.get(email);
    if (!rec || rec.expires < Date.now()) {
      res.status(400).json({ error: "expired" });
      return;
    }
    rec.tries += 1;
    const ok =
      code.length === 6 &&
      crypto.timingSafeEqual(Buffer.from(hashCode(email, code)), Buffer.from(rec.hash));
    if (!ok) {
      if (rec.tries >= MAX_CODE_TRIES) {
        signupCodes.delete(email);
        res.status(400).json({ error: "expired" });
      } else {
        res.status(400).json({ error: "invalid", triesLeft: MAX_CODE_TRIES - rec.tries });
      }
      return;
    }
    signupCodes.delete(email);
    const token = crypto.randomBytes(24).toString("hex");
    signupTokens.set(token, { email, expires: Date.now() + TOKEN_TTL });
    res.json({ success: true, token });
  });

  // Free sign-up, step 3: create the CRS account with the verified email and chosen password.
  app.post("/api/signup", async (req, res) => {
    pruneSignupState();
    const token = typeof req.body?.token === "string" ? req.body.token : "";
    const password = req.body?.password;
    const lang = pickLang(req.body?.lang);
    const session = signupTokens.get(token);
    if (!session || session.expires < Date.now()) {
      res.status(400).json({ error: "session_expired" });
      return;
    }
    if (!isPasswordStrong(password)) {
      res.status(400).json({ error: "weak_password" });
      return;
    }
    const email = session.email;
    const firstName = cleanName(req.body?.first_name);
    const lastName = cleanName(req.body?.last_name);
    const phoneCountry = typeof req.body?.phone_country === "string" ? req.body.phone_country.toUpperCase() : "";
    const phone = toE164(phoneCountry, req.body?.phone);
    if (!firstName || !phone) {
      res.status(400).json({ error: "invalid_details" });
      return;
    }

    const apiUrl = (process.env.CRS_API_URL || "").replace(/\/$/, "");
    if (!apiUrl) {
      if (isProduction) {
        console.error("[Signup] CRS_API_URL is not set; cannot create accounts.");
        res.status(503).json({ error: "unavailable" });
        return;
      }
      console.warn(`[Signup] CRS_API_URL not set (local dev): not creating a real account for ${email}.`);
    } else {
      try {
        const crsRes = await fetch(`${apiUrl}/user/sign-up`, {
          method: "POST",
          headers: { "Content-Type": "application/json", "X-Signup-Key": process.env.CRS_SIGNUP_KEY || "" },
          body: JSON.stringify({
            email,
            password,
            first_name: firstName,
            last_name: lastName,
            phone,
            phone_country: phoneCountry,
            language_preference: lang === "id" ? "indo" : "en",
            email_verified: true,
          }),
          signal: AbortSignal.timeout(10_000), // the customer is waiting on a spinner
        });
        const data: any = await crsRes.json().catch(() => ({}));
        if (crsRes.status === 409 || Number(data?.stat_code) === 409) {
          signupTokens.delete(token);
          res.status(409).json({ error: "exists" });
          return;
        }
        if (!crsRes.ok || data?.status === false) {
          console.error(`[Signup] CRS sign-up failed (${crsRes.status}): ${data?.stat_msg || data?.err_response || "unknown"}`);
          res.status(502).json({ error: "create_failed" });
          return;
        }
      } catch (err: any) {
        console.error("[Signup] CRS sign-up request failed:", err?.message || err);
        res.status(502).json({ error: "create_failed" });
        return;
      }
    }

    signupTokens.delete(token);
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
      const {
        type, // 'free_trial' | 'demo_request'
        name,
        email,
        phone,
        location,
        propertyName,
        propertyType,
        rooms,
        selectedPlan,
        message,
      } = req.body;

      const cleanEmail = typeof email === "string" ? email.trim() : "";
      if (!isEmail(cleanEmail) || typeof name !== "string" || !name.trim()) {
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
        email,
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
            replyTo: email,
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

  // Vite middleware for dev or static serving for prod
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
