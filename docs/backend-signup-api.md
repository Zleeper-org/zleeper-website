# Public sign-up: website ↔ backend contract

> This file is the reference for the endpoints. It replaces the sign-up section of the shared Claude doc "Zleeper website: free sign-up and launch guide", which still describes codes sent by the website.

**For:** CRS backend and website developers
**What it does:** anyone can create a **free** Zleeper account on zleeperglobal.com with an email and a password. The backend sends and checks the email code and creates the account. The website server only passes requests on, with a shared key.

There is no payment and no property at sign-up. The customer adds their property later, inside the CRS.

## Flow

| # | Who | What |
|---|---|---|
| 1 | Customer | Enters name, phone and email on zleeperglobal.com/sign-up |
| 2 | Website server → backend | `POST /user/sign-up/send-otp`: the backend emails a 6-digit code |
| 3 | Website server → backend | `POST /user/sign-up/verify-otp`: the backend checks it and answers a `signup_token` |
| 4 | Customer | Creates a password |
| 5 | Website server → backend | `POST /user/sign-up` with the `signup_token`: the backend creates the account |
| 6 | Website server | Emails the customer a welcome message and notifies sales@zleeperglobal.com |
| 7 | Customer | Logs in at https://crs.zleeperglobal.com/login (`POST /user/login`) |

## Rules for all three endpoints

- Base URL: `https://<backend-host>/zleeper_api`.
- Send `X-Signup-Key: <CRS_SIGNUP_KEY>`. A wrong or missing key answers **401**. If the backend has no key set, it refuses every call.
- Only the website server calls them. Never put the key in browser code.
- Answers use the usual wrapper: `status`, `data`, `stat_code`, `stat_msg`.

## Limits

| What | Limit |
|---|---|
| Send a code | 1 per email every 3 minutes |
| Check a code | 5 tries per email every 3 minutes |
| Code | Valid 10 minutes, works once |
| `signup_token` | Valid 30 minutes, works once |

Over a limit, the backend answers **429** with a `Retry-After` header in seconds. The limits live in Redis. To change them, edit `signUpOTPWindow`, `signUpOTPSendLimit` and `signUpOTPVerifyLimit` in `service/s_user/sign_up_otp_service.go`.

The website server adds limits per visitor IP, every 15 minutes: 8 sends, 20 checks, 20 sign-ups.

## 1. Send a code

`POST /user/sign-up/send-otp`

```json
{ "email": "manager@resort.com", "first_name": "Putu", "language_preference": "indo" }
```

`first_name` is optional and used in the greeting. `language_preference` is `indo` or `en`.

**200** → `data: { "resend_after": 180, "expires_in": 600 }`

| HTTP | When |
|---|---|
| 400 | Invalid email |
| 429 | A code was sent to this email less than 3 minutes ago |
| 502 | The email could not be sent. The customer can try again at once. |

## 2. Check the code

`POST /user/sign-up/verify-otp`

```json
{ "email": "manager@resort.com", "otp": "123456" }
```

**200** → `data: { "signup_token": "…", "expires_in": 1800 }`

| HTTP | When |
|---|---|
| 400 | Wrong code |
| 410 | The code has expired or was already used |
| 429 | More than 5 tries in 3 minutes |

## 3. Create the account

`POST /user/sign-up`

```json
{
  "signup_token": "…",
  "password": "at least 8 characters, letters + numbers",
  "first_name": "Putu",
  "last_name": "Wijaya",
  "phone": "+6281234567890",
  "language_preference": "indo"
}
```

| Field | Rules |
|---|---|
| `signup_token` | From step 2. The account's email comes from it; an `email` in the body is ignored. |
| `password` | 8 characters to 72 bytes (the bcrypt limit), at least one letter and one number |
| `first_name` | Required, up to 50 characters |
| `last_name` | May be `""`: many Indonesians have one name |
| `phone` | E.164: `+` and up to 15 digits, trunk 0 removed (`0812…` → `+62812…`) |
| `language_preference` | `indo` or `en` |

**201** → `data: { "user_id": "…", "email": "manager@resort.com" }`

| HTTP | When |
|---|---|
| 400 | Invalid field; `stat_msg` names it. The `signup_token` still works. |
| 409 | The email already has an account |
| 410 | The `signup_token` has expired or was already used |

The account is an `admin` user in a new, empty group named after the email, so the customer only sees their own data. The role and group never come from the request.

## Setup

1. Check for duplicate emails, then apply `schema/8. users_email_unique.sql` to the backend database. The query to find duplicates is in the file.
2. Set the same long random value as `CRS_SIGNUP_KEY` on the backend and on the website server (for example from `openssl rand -hex 32`).
3. On the website server, also set `CRS_API_URL`.
4. Deploy the backend first, then the website.

If `CRS_API_URL` or `CRS_SIGNUP_KEY` is missing, sign-up shows an error and creates nothing. That includes local development.

## How to test

1. Run the backend with Redis, a Brevo key and `CRS_SIGNUP_KEY`.
2. Run the website with `CRS_API_URL` pointing at it and the same key.
3. Sign up with a real mailbox. The code comes from no-reply@zleeperglobal.com.
4. Log in to the CRS with that email and password. The account should be empty.
5. Wait 3 minutes and sign up again with the same email. After the password step, the form says the account already exists.
