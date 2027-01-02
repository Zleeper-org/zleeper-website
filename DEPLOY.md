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
| POST | `/api/send-inquiry` | Demo form → email to **sales@zleeperglobal.com** via SMTP (5 per IP per 15 min) |
| GET | `/api/stripe/config` | Tells the browser whether Stripe is configured |
| POST | `/api/signup/send-code` | Free sign-up step 1: the backend emails a 6-digit code (see `docs/backend-signup-api.md`) |
| POST | `/api/signup/verify-code` | Step 2: the backend checks the code |
| POST | `/api/signup` | Step 3: creates the CRS account via the backend's `POST /user/sign-up`, then emails the customer and sales |
| POST | `/api/stripe/webhook` (also `/api/stripe`) | Stripe webhook; verifies signature with raw body |
| POST | `/api/meta-capi` | Meta Conversions API: only the site's own events (Lead, DemoFormSubmitted, CompleteRegistration, PageView, ViewContent, Contact) |
| POST | `/api/consent-stats/event` | Cookie banner statistics: anonymous counts, off unless `CONSENT_STATS=on` (see `docs/consent-stats.md`) |
| GET | `/api/consent-stats` | Cookie banner report (JSON, or CSV with `format=csv`); needs `Authorization: Bearer <CONSENT_STATS_ADMIN_TOKEN>` |

- **Hotels' reservation pages:** `/reservation/<slug>` is a hotel's own page, published from the CRS (Booking engine). Guests see live rooms and prices and send a reservation, paid at the property or by bank transfer. The page calls the Zleeper API **from the browser** (public endpoints under `/booking-engine/public/`, contract in the API repo's `docs/booking-engine-api.md`), so it needs `VITE_ZLEEPER_API_URL` at build time (section 4). It loads on its own: no marketing scripts, no Meta pixel, no language switcher.
- **Commands:** `npm ci`, `npm run build`, `npm start` (needs `NODE_ENV=production`).
- **Pricing shown on the site:** Hotel/Resort $20/mo for 1–3 rooms + $5 per extra room; Villa $15/mo for 1–2 units + $6 per extra unit. Sign-up is free; billing starts when a customer connects a property (CRS, later).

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
| `APP_URL` | yes | `https://zleeperglobal.com`. Stripe returns customers here, and form posts from any other website are refused. Already set in `docker-compose.yaml`. |
| `SMTP_HOST` | yes | Default `smtp.gmail.com` |
| `SMTP_PORT` | yes | `587` (STARTTLS) or `465` (SSL) |
| `SMTP_USER` | yes | Mailbox that sends the emails |
| `SMTP_PASS` | yes | For Gmail: an **App Password**, not the account password |
| `SMTP_FROM` | no | e.g. `"Zleeper Global <sales@zleeperglobal.com>"` |
| `CRS_API_URL` | yes | CRS backend base URL, e.g. `https://<backend-host>/zleeper_api`. Needed for sign-up. |
| `CRS_SIGNUP_KEY` | yes | Shared secret for the backend's sign-up endpoints. Set the same value on the backend (see `docs/backend-signup-api.md`). |
| `VITE_ZLEEPER_API_URL` | yes, **at build time** | Zleeper API base URL for hotels' reservation pages, same value as `CRS_API_URL`. Vite builds it into the browser code: `docker compose build` passes it from `.env` as a build argument, and on a hosting platform it goes in the project's build settings. Rebuild after changing it. |
| `STRIPE_SECRET_KEY` | later | `sk_live_…` (not used by sign-up any more; kept for billing later) |
| `STRIPE_PUBLISHABLE_KEY` | later | `pk_live_…` |
| `STRIPE_WEBHOOK_SECRET` | later | `whsec_…` from the webhook created in section 8 |
| `META_PIXEL_ID` | no | Defaults to `2044827603064083` |
| `META_CAPI_ACCESS_TOKEN` | no | Without it, server-side Meta events are skipped |
| `CONSENT_STATS`, `VITE_CONSENT_STATS` | no | `on` turns on the cookie banner statistics (the `VITE_` one at build time). Read `docs/consent-stats.md` first. |
| `KV_REST_API_URL`, `KV_REST_API_TOKEN` | with the statistics | Upstash Redis REST, where the counts are kept |
| `CONSENT_STATS_ADMIN_TOKEN` | with the statistics | 32+ random characters for the report endpoint |
| `CONSENT_STATS_TIMEZONE`, `CONSENT_STATS_HOSTS`, `CONSENT_STATS_MAX_NEW_PER_DAY`, `CONSENT_STATS_KEEP_DAYS` | no | Report time zone, counted hosts, daily cap on new label combinations, retention (see `docs/consent-stats.md`) |
| `META_TEST_EVENT_CODE` | no | Only while testing in Meta Events Manager |

`PORT` (3000) and `NODE_ENV` (production) are set in the image.

**What breaks if something is missing:**
- **No `VITE_ZLEEPER_API_URL` at build time:** hotels' reservation pages show a "reload" message instead of rooms. The rest of the site works.
- **No `CRS_API_URL` or `CRS_SIGNUP_KEY`:** sign-up shows an error at the first step and no code is sent. This also applies to local development.
- **No SMTP (production):** the demo form can't reach sales and shows a polite error. Sign-up still works, because the backend emails the codes, but the welcome email and the sales notice are not sent.
- **No `STRIPE_WEBHOOK_SECRET` (production):** Stripe webhook calls are rejected. Sign-up no longer uses Stripe.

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

**Real visitor IPs (required for the sign-up and demo rate limits).** The site sits behind Cloudflare, so nginx sees Cloudflare's IPs. Restore the visitor's IP in the `http` block (or this server block), or every visitor shares one limit:

```nginx
# https://www.cloudflare.com/ips/ — keep this list current
set_real_ip_from 173.245.48.0/20;
set_real_ip_from 103.21.244.0/22;
set_real_ip_from 103.22.200.0/22;
set_real_ip_from 103.31.4.0/22;
set_real_ip_from 141.101.64.0/18;
set_real_ip_from 108.162.192.0/18;
set_real_ip_from 190.93.240.0/20;
set_real_ip_from 188.114.96.0/20;
set_real_ip_from 197.234.240.0/22;
set_real_ip_from 198.41.128.0/17;
set_real_ip_from 162.158.0.0/15;
set_real_ip_from 104.16.0.0/13;
set_real_ip_from 104.24.0.0/14;
set_real_ip_from 172.64.0.0/13;
set_real_ip_from 131.0.72.0/22;
real_ip_header CF-Connecting-IP;
```

The website trusts `X-Forwarded-For` only from private-network addresses (nginx reaching the container through Docker), so visitors can't fake it.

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

**Reservation pages** (needs a property published from the CRS, and the API allowing the site's origin: by default `https://zleeperglobal.com` and `https://www`; other origins go in the API's `BOOKING_ENGINE_ORIGINS`):
- [ ] `https://zleeperglobal.com/reservation/<slug>` shows the hotel's cover, rooms and prices for tomorrow; changing dates or guests updates the prices.
- [ ] `https://zleeperglobal.com/reservation/not-a-page` shows "This page isn't available".
- [ ] A test reservation shows the reference (and the bank details for bank transfer), and appears in the CRS reservations as "Booking engine", unpaid.

- [ ] `https://zleeperglobal.com` loads over HTTPS; `www` redirects to it.
- [ ] Deep links load directly (no 404): `/blog`, `/blog/what-is-a-hotel-channel-manager`, `/privacy-policy`, `/sign-up`.
- [ ] Language switcher changes the home page, blog and privacy page (e.g. to Bahasa Indonesia and back).
- [ ] The demo request form sends an email to sales@zleeperglobal.com.
- [ ] Sign up with a new email: the 6-digit code arrives, then after the password step the "You're all set" screen shows; the welcome email and the sales notice arrive.
- [ ] Log in at https://crs.zleeperglobal.com/login with that email and password.
- [ ] Sign up again with the same email: the form says the account already exists.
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
- Reservation pages call the Zleeper API directly from the browser; the API limits requests per visitor (Cloudflare's `CF-Connecting-IP`), so keep the API behind Cloudflare too.
- The browser loads Google Fonts, Material Symbols and the Meta pixel from their CDNs, and calls `ipapi.co` once (2 s timeout) to guess the visitor's language on the first visit.
- Nothing is stored on disk: no database, no volumes. Sign-up codes live in the backend. The per-visitor rate limits live in memory, so run **exactly one** container; a restart only resets those limits.
