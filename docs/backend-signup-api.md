# Backend spec: public sign-up endpoint

> The full launch guide for backend, CRS frontend and DevOps (with test results) is the shared Claude doc "Zleeper website: free sign-up and launch guide". This file is the short reference for the endpoint.

**For:** CRS backend team
**Why:** zleeperglobal.com now lets anyone create a **free** Zleeper account with just an email and a password. The website needs one backend endpoint to create that account. The existing `POST /user/register` requires an admin token, so the public website cannot use it.

There is no payment at sign-up, and no property details are collected. The customer adds their property later, inside the CRS.

---

## Flow

| # | Who | What |
|---|---|---|
| 1 | Customer | Enters first name, last name (optional), phone with country code, and email on zleeperglobal.com/sign-up |
| 2 | Website server | Emails a 6-digit code (valid 10 min, max 5 tries, 1 resend per minute) |
| 3 | Customer | Enters the code; the website checks it |
| 4 | Customer | Creates a password (min 8 chars, letters + numbers) |
| 5 | Website server → **Backend** | `POST /user/sign-up` with the verified email + password ← **new, this spec** |
| 6 | Website server | Emails the customer a welcome message (login link) and notifies sales@zleeperglobal.com |
| 7 | Customer | Logs in at https://crs.zleeperglobal.com/login with the existing `POST /user/login` |

Email verification (steps 2–3) is handled entirely by the website. The backend only receives emails that have already been verified, and only from the website server, which proves itself with a shared key.

---

## Endpoint

`POST /zleeper_api/user/sign-up`

No user token. Protected by a shared secret instead:

| Header | Value |
|---|---|
| `Content-Type` | `application/json` |
| `X-Signup-Key` | Shared secret. The website sends `CRS_SIGNUP_KEY`; reject anything else with **401**. |

### Request body

```json
{
  "email": "manager@resort.com",
  "password": "plain-text, 8–128 chars, letters + numbers",
  "first_name": "Putu",
  "last_name": "Wijaya",
  "phone": "+6281234567890",
  "phone_country": "ID",
  "language_preference": "indo",
  "email_verified": true
}
```

| Field | Notes |
|---|---|
| `email` | Lower-cased and trimmed, verified by code. Must be unique. This is the login username. |
| `password` | Plain text over HTTPS. **Hash it** (same as `/user/register`). Never log it or return it. Please validate again (8–128 chars, at least one letter and one number). |
| `first_name` | Always present, 1–50 chars, contains a letter, no `< > { } [ ] \ / @`. Any script (Latin, Chinese, Thai…). **Show it in the CRS**, e.g. "Welcome, Putu!" after login. |
| `last_name` | May be `""`: many Indonesians have one name. Same rules as `first_name` when present. |
| `phone` | Always present, E.164: `+` and up to 15 digits, trunk 0 removed (`0812…` → `+62812…`). Store in `phone_number`. Not verified (only the email is). |
| `phone_country` | ISO 3166 code of the flag the customer picked (`ID`, `VN`, `GB`…). Several countries share `+1`/`+7`, so keep it if there is a column for it. |
| `language_preference` | `"indo"` or `"en"`, the same values the super-admin "Add new user" page uses. |
| `email_verified` | Always `true`. Store it if the user table has such a column. |

### What to create

The same user shape the super-admin "Add new user" page sends to `/user/register`, with these values:

- `type: "admin"`, `role: "admin"`: the owner of their own account.
- A **new, empty group** for this customer, so they only ever see their own data. `group_name` can start as the email; they rename it when they add their property.
- `first_name`, `last_name`, `phone_number` from the request (`last_name` may be empty). `address`: empty for now; please allow it here. The customer completes their profile inside the CRS.
- Return `first_name` from `/user/login` / the user profile so the CRS can greet them by name.

After the first login the CRS should guide them to add their first property. That's separate CRS work.

### Responses

Please keep the usual `SResponse` wrapper.

| Case | HTTP | Body (example) |
|---|---|---|
| Created | **201** (or 200) | `{"status":true,"data":{"user_id":"…","email":"manager@resort.com"},"stat_code":201,"stat_msg":"created"}` |
| Email already registered | **409** | `{"status":false,"stat_code":409,"stat_msg":"email already registered"}` |
| Invalid input | **400** | `{"status":false,"stat_code":400,"stat_msg":"<which field>"}` |
| Wrong / missing `X-Signup-Key` | **401** | `{"status":false,"stat_code":401}` |

The website shows "This email already has an account" only for **409** (HTTP status or `stat_code`). Any other failure shows a generic "We couldn't create your account" message.

### Security checklist

- [ ] Require `X-Signup-Key` (constant-time compare). Only the website server knows it.
- [ ] Hash the password; never log request bodies on this route.
- [ ] Unique, case-insensitive email check.
- [ ] The new user can only see their own (empty) group.
- [ ] `POST /user/login` works right away with that email + password.

---

## Website configuration (once the endpoint is live)

On the website server's `.env`:

```
CRS_API_URL=https://<backend-host>/zleeper_api
CRS_SIGNUP_KEY=<same secret the backend checks>
SMTP_USER=...   # needed to email verification codes
SMTP_PASS=...
```

Then `docker compose up -d`. In production, the site refuses sign-up (with a friendly error) if SMTP or `CRS_API_URL` is missing, so it never pretends to create an account.

## How to test together

1. Backend deploys `/user/sign-up` to the dev backend.
2. Run the website locally with `CRS_API_URL` pointing at the dev backend. Without SMTP, the code appears in the website's terminal log.
3. Sign up at http://localhost:3001/sign-up: email → code → password.
4. Log in at the dev CRS with that email and password: you should see an empty account.
5. Sign up again with the same email: after the code step, the form says the account already exists.
