# zleeperglobal.com: deployment guide

**Audience:** backend / infra team
**Goal:** move the public marketing site from Google Cloud Run (old AI Studio export) to the same server as the CRS, behind Cloudflare, at **https://zleeperglobal.com**.

---

## 1. Summary

| | CRS (existing) | Website (this repo) |
|---|---|---|
| Domain | crs.zleeperglobal.com | zleeperglobal.com + www |
| Runtime | Static build served by nginx in Docker | Node 22 (Express) in Docker |
| Host port → container port | 4013 → 3000 | **4014 → 3000** |
| Docker Hub image | `yacobnainggolan/zleeper-crs` | `yacobnainggolan/zleeper-website` |
| Edge | Cloudflare (proxied) | Cloudflare (proxied) |

Deploy it the same way as the CRS: one container on the CRS host, reverse-proxied by host name, with Cloudflare DNS in front.

**Current state (checked 2026-12-10):**
- `zleeperglobal.com` resolves to Google (`216.239.32.21`, `.34.21`, `.36.21`, `.38.21`), the old Cloud Run site.
- `www.zleeperglobal.com` has no DNS record.
- `crs.zleeperglobal.com` is proxied through Cloudflare.

---

## 2. Application overview

- **Frontend:** React 19 + Vite 6 + Tailwind v4, built to `dist/` (single-page app; all unknown paths return `index.html`).
- **Server:** `server.ts`, built to `dist-server/server.cjs`. Serves `dist/` and these endpoints:

| Method | Path | Purpose |
|---|---|---|
| GET | `/api/health` | Health check → `{"status":"ok"}` |
| POST | `/api/send-inquiry` | Sign-up and demo forms → email to **sales@zleeperglobal.com** via SMTP |
| GET | `/api/stripe/config` | Tells the browser whether Stripe is configured |
| POST | `/api/stripe/create-checkout-session` | Stripe Checkout (subscription, 14-day trial) |
| POST | `/api/stripe/webhook` (also `/api/stripe`) | Stripe webhook; verifies signature with raw body |
| POST | `/api/meta-capi` | Meta Conversions API events |

- **Commands:** `npm ci`, `npm run build`, `npm start` (needs `NODE_ENV=production`).
- **Pricing used by checkout:** Hotel/Resort $20/mo for 1–4 rooms + $5 per extra room; Villa $14/mo for 1–2 units + $7 per extra unit. Charged in USD after the 14-day trial.

> Stripe and Meta tracking will be reworked later. Deploy them as they are for now.

---

## 3. Prerequisites

- SSH (root or a sudo user) on the CRS host, with Docker + Docker Compose v2.
- Host port **4014** free (`ss -ltnp | grep 4014` shows nothing). If it's taken, pick another and change it in `docker-compose.yaml` and the proxy config.
- Access to the Cloudflare zone `zleeperglobal.com`.
- The secret values in section 4, copied from the current Cloud Run service (GCP console → Cloud Run → service → *Edit & deploy new revision* → *Variables & secrets*), or from wherever the team keeps them.
- The source code: https://github.com/Zleeper-org/zleeper-website (private, branch `main`).

---

## 4. Environment variables

Put these in `.env` next to `docker-compose.yaml` on the server. `.env.example` lists them all. **Never commit `.env`.**

| Variable | Required | Notes |
|---|---|---|
| `APP_URL` | yes | `https://zleeperglobal.com`. Stripe returns customers here; it overrides any URL the browser sends. Already set in `docker-compose.yaml`. |
| `SMTP_HOST` | yes | Default `smtp.gmail.com` |
| `SMTP_PORT` | yes | `587` (STARTTLS) or `465` (SSL) |
| `SMTP_USER` | yes | Mailbox that sends the emails |
| `SMTP_PASS` | yes | For Gmail: an **App Password**, not the account password |
| `SMTP_FROM` | no | e.g. `"Zleeper Global <sales@zleeperglobal.com>"` |
| `STRIPE_SECRET_KEY` | yes* | `sk_live_…` |
| `STRIPE_PUBLISHABLE_KEY` | yes* | `pk_live_…` |
| `STRIPE_WEBHOOK_SECRET` | yes* | `whsec_…` from the webhook created in section 8 |
| `META_PIXEL_ID` | no | Defaults to `2044827603064083` |
| `META_CAPI_ACCESS_TOKEN` | no | Without it, server-side Meta events are skipped |
| `META_TEST_EVENT_CODE` | no | Only while testing in Meta Events Manager |

`PORT` (3000) and `NODE_ENV` (production) are set in the image.

**What breaks if something is missing:**
- **No SMTP:** sign-up and demo requests are only written to the container log, not emailed. They are lost when the container is recreated.
- **No Stripe keys (production):** sign-up shows "We couldn't open the payment page" and no trial starts. (Only local development without keys skips straight to the success page.)
- **No `STRIPE_WEBHOOK_SECRET` (production):** Stripe webhook calls are rejected, so sales gets no "Trial started" / "Payment failed" emails.

Stripe creates two products on the first checkout (`zleeper_hotel_plan`, `zleeper_villa_plan`); each subscription's monthly price is set per property from its room count.

---

## 5. Build and run

The repo includes `Dockerfile`, `.dockerignore` and `docker-compose.yaml`. Use either option.

### Option A: build on the server (simplest)

```bash
# on the server
git clone https://github.com/Zleeper-org/zleeper-website.git /opt/zleeper-website
cd /opt/zleeper-website
cp .env.example .env && nano .env      # fill in section 4
docker compose up -d --build
```

### Option B: build and push to Docker Hub (same as the CRS)

```bash
# build machine (Docker Desktop on Apple silicon needs --platform)
docker build --platform=linux/amd64 -t yacobnainggolan/zleeper-website:1 .
docker push yacobnainggolan/zleeper-website:1

# server: folder holding docker-compose.yaml + .env
docker compose pull && docker compose up -d
```

### Check it

```bash
docker ps --filter name=zleeper-website     # STATUS should become "healthy"
curl -s http://127.0.0.1:4014/api/health   # {"status":"ok"}
docker logs -f zleeper-website             # "Server running on http://0.0.0.0:3000"
```

The image runs as the non-root `node` user and has a Docker `HEALTHCHECK` on `/api/health`. Logs rotate (5 × 100 MB), like the CRS.

---

## 6. Reverse proxy on the host

Add a host-name rule next to the CRS one that sends `zleeperglobal.com` and `www.zleeperglobal.com` to `127.0.0.1:4014`. **Copy the CRS server block's `listen` / TLS / Cloudflare settings** so both sites behave the same. nginx example:

```nginx
server {
    listen 80;
    server_name zleeperglobal.com www.zleeperglobal.com;
    # + the same listen 443 / ssl_certificate lines as the CRS block, if it has them

    client_max_body_size 2m;

    location / {
        proxy_pass http://127.0.0.1:4014;
        proxy_http_version 1.1;
        proxy_set_header Host $host;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}
```

```bash
sudo nginx -t && sudo systemctl reload nginx
curl -s -H "Host: zleeperglobal.com" http://127.0.0.1/api/health
```

The Stripe webhook needs the **raw request body**. nginx passes it unchanged by default; don't add anything that rewrites bodies on `/api/stripe*`.

---

## 7. DNS cutover in Cloudflare

Do this only after sections 5–6 pass, ideally at a quiet time.

1. **DNS → Records**, zone `zleeperglobal.com`:
   - Delete the 4 `A` records for `zleeperglobal.com` pointing to `216.239.x.21` (Google).
   - Add `A  @  → <CRS host IP>`, **Proxied** (same IP as the `crs` record).
   - Add `CNAME  www → zleeperglobal.com`, **Proxied**.
2. **SSL/TLS:** the mode is zone-wide, so it already matches the CRS. Nothing to change.
3. **Optional:** add a redirect rule `www.zleeperglobal.com/*` → `https://zleeperglobal.com/${1}` (301, keep query string).
4. Purge the Cloudflare cache once after the switch.
5. If Google Cloud Run has a domain mapping for `zleeperglobal.com`, remove it after the cutover.

Keep MX / TXT (email, SPF, DKIM) records **unchanged**: sales@zleeperglobal.com must keep working.

---

## 8. Stripe and post-cutover tasks

1. Stripe Dashboard → Developers → Webhooks → add endpoint `https://zleeperglobal.com/api/stripe/webhook` with events:
   `checkout.session.completed`, `customer.subscription.created`, `customer.subscription.trial_will_end`, `invoice.paid`, `invoice.payment_failed`.
   Put its signing secret in `STRIPE_WEBHOOK_SECRET`, then run `docker compose up -d`.
2. Disable the old webhook endpoint that points to the Cloud Run URL.
3. When the new site is confirmed, stop the old Cloud Run service so it stops billing.

---

## 9. Acceptance checklist

- [ ] `https://zleeperglobal.com` loads over HTTPS; `www` redirects to it.
- [ ] Deep links load directly (no 404): `/blog`, `/blog/what-is-a-hotel-channel-manager`, `/privacy-policy`, `/sign-up`.
- [ ] Language switcher changes the home page, blog and privacy page (e.g. to Bahasa Indonesia and back).
- [ ] The demo request form sends an email to sales@zleeperglobal.com.
- [ ] Sign-up with a test property: email arrives, then Stripe Checkout opens with the right price (e.g. hotel, 6 rooms = $30/mo).
- [ ] After checkout, the browser returns to `https://zleeperglobal.com/payment-success…`.
- [ ] Stripe Dashboard shows the webhook deliveries as `200`.
- [ ] `https://zleeperglobal.com/server.cjs` does **not** download a file (it should show the normal site page).

---

## 10. Updates and rollback

**Release a new version**
- Option A: `git pull`, then `docker compose up -d --build`.
- Option B: build and push a new tag (`:2`, `:3`…), update `image:` in `docker-compose.yaml`, then `docker compose pull && docker compose up -d`.

**Roll back**
- Option B: set the previous tag in `docker-compose.yaml`, then `docker compose up -d`.
- Emergency: in Cloudflare, put the 4 Google `A` records back (keep the old Cloud Run service until the new site is stable).

---

## 11. Known notes

- The repo still contains `vite` as a runtime dependency because `server.ts` imports it for dev mode. It is only *used* when `NODE_ENV` is not `production`.
- The browser loads Google Fonts, Material Symbols and the Meta pixel from their CDNs. No other third-party calls.
- Nothing is stored server-side: no database, no volumes. The container can be recreated at any time.
