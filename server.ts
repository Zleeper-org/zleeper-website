import "dotenv/config";
import express from "express";
import path from "path";
import crypto from "crypto";
import nodemailer from "nodemailer";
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

// One Stripe product per plan, reused by every checkout so the dashboard stays tidy.
const PLAN_PRODUCTS = {
  hotel: { id: "zleeper_hotel_plan", name: "Zleeper Hotel / Resort Plan", description: "Channel manager & front office. $20/month for 1–4 rooms, +$5 per extra room." },
  villa: { id: "zleeper_villa_plan", name: "Zleeper Villa Plan", description: "Channel manager & front office. $14/month for 1–2 units, +$7 per extra unit." },
} as const;

async function ensurePlanProduct(stripe: Stripe, plan: keyof typeof PLAN_PRODUCTS): Promise<string> {
  const p = PLAN_PRODUCTS[plan];
  try {
    await stripe.products.retrieve(p.id);
  } catch (err: any) {
    if (err?.code !== "resource_missing") throw err;
    await stripe.products.create({ id: p.id, name: p.name, description: p.description });
    console.log(`[Stripe] Created product ${p.id}`);
  }
  return p.id;
}

// Sends a plain-text notice to sales@zleeperglobal.com when SMTP is set; otherwise logs it.
async function notifySales(subject: string, body: string, replyTo?: string): Promise<boolean> {
  if (!process.env.SMTP_USER || !process.env.SMTP_PASS) {
    console.log(`[Notify] ${subject}\n${body}`);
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
      to: "sales@zleeperglobal.com",
      replyTo,
      subject,
      text: body,
    });
    return true;
  } catch (err: any) {
    console.error("[Notify] Email failed:", err?.message || err);
    return false;
  }
}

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

      const rawIp = req.headers["x-forwarded-for"] || req.socket.remoteAddress || "127.0.0.1";
      const clientIp = typeof rawIp === "string" ? rawIp.split(",")[0].trim() : "127.0.0.1";
      const clientUserAgent = req.headers["user-agent"] || "";

      const payloadUserData: Record<string, any> = {
        client_ip_address: clientIp,
        client_user_agent: clientUserAgent,
      };

      if (userData?.email) payloadUserData.em = [hashUserData(userData.email)];
      if (userData?.phone) payloadUserData.ph = [hashUserData(userData.phone)];
      if (userData?.fullName) payloadUserData.fn = [hashUserData(userData.fullName)];
      if (userData?.location) payloadUserData.ct = [hashUserData(userData.location)];

      const eventPayload: Record<string, any> = {
        event_name: eventName || "Lead",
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

      console.log("[Meta CAPI Server Event]:", JSON.stringify({ pixelId, testEventCode, eventPayload }, null, 2));

      if (!accessToken) {
        res.json({
          success: true,
          mode: "simulated_local",
          message: "CAPI event logged & validated server-side. Provide META_CAPI_ACCESS_TOKEN for direct Graph API dispatch.",
          pixelId,
          eventPayload,
        });
        return;
      }

      const metaApiUrl = `https://graph.facebook.com/v18.0/${pixelId}/events?access_token=${accessToken}`;
      const metaRes = await fetch(metaApiUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(requestBody),
      });

      const metaData = await metaRes.json();
      console.log("[Meta Graph API Response]:", metaData);

      res.json({
        success: metaRes.ok,
        mode: "live_meta_graph_api",
        metaResponse: metaData,
        eventPayload,
      });
    } catch (err: any) {
      console.error("Meta CAPI dispatch error:", err);
      res.status(500).json({ error: err?.message || "Failed to process Meta CAPI event" });
    }
  });

  // Stripe Configuration & Status check endpoint
  app.get("/api/stripe/config", (_req, res) => {
    const isConfigured = Boolean(process.env.STRIPE_SECRET_KEY);
    res.json({
      configured: isConfigured,
      publishableKey: process.env.STRIPE_PUBLISHABLE_KEY || null,
      currency: "usd",
      trialDays: 14, // 14-day free trial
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

  // Stripe Checkout Session Creation ($20/mo min for 1-4 hotel rooms + $5/rm, $14/mo min for 1-2 villa rooms + $7/rm)
  app.post("/api/stripe/create-checkout-session", async (req, res) => {
    try {
      const {
        propertyName,
        propertyType = 'hotel',
        rooms,
        propertyAddress,
        firstName,
        lastName,
        name,
        email,
        phone,
        country,
        currency = 'USD',
        returnUrl,
      } = req.body;

      const isVilla = String(propertyType).toLowerCase() === 'villa';
      const parsedRooms = Number(rooms);
      const roomCount = Math.max(1, isNaN(parsedRooms) ? (isVilla ? 2 : 4) : Math.floor(parsedRooms));

      // Calculate monthly subscription total based on property type
      let monthlyTotal: number;
      let planDescription: string;

      if (isVilla) {
        // Villa: 1-2 rooms: $14/month. Extra rooms after 2: +$7/room/month
        monthlyTotal = roomCount <= 2 ? 14 : 14 + (roomCount - 2) * 7;
        planDescription = roomCount <= 2
          ? `Villa Base Plan (1–2 Rooms): $14.00/month with 14-day free trial ($0.00 today).`
          : `Villa Plan (${roomCount} Rooms): $14 base (1–2 rms) + $${(roomCount - 2) * 7} for extra rooms = $${monthlyTotal}.00/month with 14-day free trial.`;
      } else {
        // Hotel: 1-4 rooms: $20/month. Extra rooms after 4: +$5/room/month
        monthlyTotal = roomCount <= 4 ? 20 : 20 + (roomCount - 4) * 5;
        planDescription = roomCount <= 4
          ? `Hotel Base Plan (1–4 Rooms): $20.00/month with 14-day free trial ($0.00 today).`
          : `Hotel Plan (${roomCount} Rooms): $20 base (1–4 rms) + $${(roomCount - 4) * 5} for extra rooms = $${monthlyTotal}.00/month with 14-day free trial.`;
      }

      const stripe = getStripe();

      // Determine client origin for redirect URLs
      // APP_URL wins when set, so a request can't send paying guests to another site.
      const origin =
        process.env.APP_URL ||
        returnUrl ||
        req.headers.origin ||
        req.headers.referer ||
        "http://localhost:3000";

      const cleanOrigin = origin.replace(/\/$/, "");

      if (!stripe && isProduction) {
        console.error("[Stripe] STRIPE_SECRET_KEY is missing in production; refusing to fake a checkout.");
        res.status(503).json({ error: "Payment is not available right now." });
        return;
      }

      if (stripe && !email) {
        res.status(400).json({ error: "Email is required" });
        return;
      }

      if (!stripe) {
        // Local development without Stripe keys: skip straight to the success page.
        console.warn("[Stripe] STRIPE_SECRET_KEY is not defined. Simulating checkout flow.");
        res.json({
          success: true,
          configured: false,
          demoMode: true,
          trialDays: 14,
          propertyType: isVilla ? 'villa' : 'hotel',
          roomCount,
          monthlyTotal,
          message:
            "Stripe Secret Key is not configured yet. You can configure STRIPE_SECRET_KEY in settings to enable live Stripe billing.",
          simulationUrl: `${cleanOrigin}/payment-success?demo=true&property=${encodeURIComponent(
            propertyName || "My Property"
          )}&property_type=${isVilla ? 'villa' : 'hotel'}&rooms=${roomCount}&trial_days=14&monthly_total=${monthlyTotal}`,
        });
        return;
      }

      const productId = await ensurePlanProduct(stripe, isVilla ? "villa" : "hotel");

      // Create Stripe Checkout session with a 14-day free trial
      const session = await stripe.checkout.sessions.create({
        mode: "subscription",
        customer_email: email,
        billing_address_collection: "auto",
        allow_promotion_codes: true,
        line_items: [
          {
            price_data: {
              currency: "usd",
              unit_amount: monthlyTotal * 100, // Monthly amount in cents
              recurring: {
                interval: "month",
              },
              product: productId,
            },
            quantity: 1,
          },
        ],
        subscription_data: {
          trial_period_days: 14,
          metadata: {
            propertyName: propertyName || "",
            propertyType: isVilla ? 'villa' : 'hotel',
            roomCount: String(roomCount),
            contactName: name || `${firstName || ""} ${lastName || ""}`.trim(),
            contactEmail: email || "",
            contactPhone: phone || "",
            country: country || "",
            currency: currency || "USD",
            propertyAddress: propertyAddress || "",
          },
        },
        metadata: {
          propertyName: propertyName || "",
          propertyType: isVilla ? 'villa' : 'hotel',
          roomCount: String(roomCount),
          monthlyTotal: String(monthlyTotal),
          contactEmail: email || "",
          source: "zleeper_signup_flow",
        },
        success_url: `${cleanOrigin}/payment-success?session_id={CHECKOUT_SESSION_ID}&property=${encodeURIComponent(
          propertyName || "Property"
        )}&property_type=${isVilla ? 'villa' : 'hotel'}&rooms=${roomCount}&monthly_total=${monthlyTotal}`,
        cancel_url: `${cleanOrigin}/sign-up?payment=cancelled&type=${isVilla ? 'villa' : 'hotel'}`,
        custom_text: {
          submit: { message: planDescription },
        },
      });

      console.log(`[Stripe] Checkout Session created: ${session.id} for ${propertyName} (${isVilla ? 'Villa' : 'Hotel'}, ${roomCount} rooms, $${monthlyTotal}/mo, 14-day trial)`);
      res.json({
        success: true,
        configured: true,
        url: session.url,
        sessionId: session.id,
        trialDays: 14,
        propertyType: isVilla ? 'villa' : 'hotel',
        roomCount,
        monthlyTotal,
      });
    } catch (err: any) {
      console.error("[Stripe] Error creating checkout session:", err);
      res.status(500).json({ error: "Failed to create checkout session" });
    }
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

  // Confirms a finished checkout for the success page (only non-sensitive fields).
  app.get("/api/stripe/session/:id", async (req, res) => {
    const stripe = getStripe();
    if (!stripe || !/^cs_[A-Za-z0-9_]+$/.test(req.params.id)) {
      res.status(404).json({ error: "Not found" });
      return;
    }
    try {
      const session = await stripe.checkout.sessions.retrieve(req.params.id, { expand: ["subscription"] });
      const sub = session.subscription as Stripe.Subscription | null;
      res.json({
        complete: session.status === "complete",
        trialEnd: sub?.trial_end ?? null,
        subscriptionStatus: sub?.status ?? null,
      });
    } catch {
      res.status(404).json({ error: "Not found" });
    }
  });

  app.post("/api/stripe", handleStripeWebhook);
  app.post("/api/stripe/webhook", handleStripeWebhook);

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

      if (!email) {
        res.status(400).json({ error: "Email is required" });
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
          console.error('SMTP Email dispatch notice:', mailErr?.message || mailErr);
          emailStatus = 'Saved server-side (SMTP configuration optional)';
        }
      } else {
        emailStatus = 'Saved server-side (sales@zleeperglobal.com inquiry created)';
      }

      res.json({
        success: true,
        emailStatus,
        emailSent,
        destination: 'sales@zleeperglobal.com',
        inquiry: inquiryRecord
      });
    } catch (err: any) {
      console.error('Error processing inquiry:', err);
      res.status(500).json({ error: 'Failed to process inquiry' });
    }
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
