# Backend spec: billing and card subscription endpoints

**For:** CRS backend team (`zleeper-api`)
**Source:** the Claude doc [Clients billing: backend implementation](https://claude.ai/artifact/ACWqAhpnRjKYRy2MPgfRNJ) (15 Dec 2026). It has the screenshots and the browser test steps.
**Code checked:** `zleeper-api` `main` at `0adebe9`, on 16 Dec 2026. Notes marked **Today** describe that code; nothing was run against the dev API. Notes marked **Fixed** were solved afterwards by pull request #111 (`c035372`).

The screens are finished. They need the endpoints below before card billing can go live. These endpoints are called by the CRS (crs.zleeperglobal.com), not by the zleeperglobal.com server. The website itself needs only the `/user/sign-up` endpoints, which are built but not deployed yet: see [Website](#website-zleeperglobalcom).

---

## Endpoints at a glance

All paths are under `/zleeper_api`. Build them in this order; P1 is needed for launch.

| # | Method and path | Purpose | Who | Today | Priority |
|---|---|---|---|---|---|
| 1 | `PUT /su/billing/subscriptions/{subscription_id}/status` | Save an invoice's status | Super admin | Similar route exists, see section 1 | P1 |
| 2 | `GET /property_subscription/property/{property_id}` | Total due, plan, next billing date | Owner, super admin | Exists, needs changes | P1 |
| 3 | No endpoint: registration and monthly job | Free-trial and missing invoices | – | Needs fixing | P1 |
| 4 | `POST /payment/property/{property_id}/pay-due` | Pay everything due, with GST | Owner | Missing | P1 |
| 5 | `GET /payment/property/{property_id}/autopay` | Card and subscription state | Owner, super admin | Missing | P1 |
| 5 | `POST /payment/property/{property_id}/autopay/setup` | Save or change the card | Owner | Missing | P1 |
| 6 | `POST /payment/property/{property_id}/autopay/cancel` | Cancel at the next billing date | Owner | Missing | P1 |
| 6 | `POST /payment/property/{property_id}/autopay/resume` | Keep a cancelled subscription | Owner | Missing | P1 |
| 6 | `POST /payment/property/{property_id}/autopay/charge` | Charge the card now | Super admin | Missing | P1 |
| 7 | `POST /su/property/{property_id}/activate` | Switch on the channel manager | Owner | Missing | P1 |
| 8 | `GET /property/{property_id}` | Property details for super admins | Super admin | Answers `500` for them | P2 |
| 9 | `/su/billing/clients…` (4 endpoints) | Plan, payment method, account status | Super admin | Partly covered by `/property_subscription/admin…` | P3 |

The Stripe webhook, `POST /property_subscription/webhook`, exists and needs new events (see [Stripe webhook](#stripe-webhook)).

---

## Rules for every endpoint

**Response wrapper.** Use the usual one. The CRS treats a call as saved only when `stat_code` is 200–299, and shows `stat_msg` to people as written, so keep it short and readable.

```json
{ "status": true, "data": {}, "meta": {}, "stat_code": 200, "stat_msg": "Success" }
```

**Never answer `404` for anything except "not found".** In development the CRS reads `404` as "not built yet" and switches to its local stand-in.

| Code | When |
|---|---|
| `400` | Invalid input; `stat_msg` names the problem |
| `401` | No token, or it has expired |
| `403` | Not a super admin, or the property isn't in the caller's group |
| `404` | Unknown invoice or property |
| `409` | Not allowed in the current state |
| `502` | Stripe failed |

**Check access to the property.** Owners may only use properties in their own group; super admins may use any.
**Fixed:** `GET /property_subscription/property/{id}` and the `/payment/…/pay` links now answer `403` to anyone else. Use the same check (`delivery/rest/property_subscription/authorize.go`) on the new routes.

**Fixed:** `httpresponse.Error` used to panic when `ErrMapping` was not set. It now falls back to `Message`.

**Money** is in USD. Use cents for Stripe and for rounding.

---

## Prices

| Property type | Base price / month | Rooms included | Each extra room |
|---|---|---|---|
| Hotel, Motel, Guest House, Home Stay | $20 | 3 | $5 |
| Villa, Vacational Rental | $15 | 2 | $6 |

```
monthly = 0                                                        when rooms = 0
monthly = base_price + max(0, rooms − included_rooms) × extra_room_price
```

Example: a homestay with 5 rooms pays $20 + 2 × $5 = **$30**.

- **Rooms:** all rooms across all room types, counted on the day the invoice is issued.
- **Unpaid invoices use the plan price. Paid invoices keep what was paid.** Re-price the existing unpaid ones (Pantai Ayu Homestay: 8 invoices stored at $15 become $20).
- **Custom plan:** `billing_plan: { base_price, included_rooms, extra_room_price }` per property. `null` means the default for its type.
- **Old custom rates:** move a property whose rate isn't $5 (green lake: $6) to a custom plan.
- **GST:** 10%, added only when paying. Invoice amounts and `charged_amount` exclude it.

**Today** the price is `subscription_rate × rooms` ($5 by default), and only rooms mapped to the channel manager (`su_room_type_mappings`) are counted. A property that isn't connected therefore counts as 0 rooms.

These are the same prices the website shows (`PRICES` in `src/components/SignUpPage.tsx`). Change them together.

---

## 1. Save an invoice's status

`PUT /su/billing/subscriptions/{subscription_id}/status` (super admin)

`{subscription_id}` is the invoice's `id` from `list_subscriptions`.

```json
{ "status": "paid", "paid_at": "2026-12-08T04:00:00.000Z" }
```

| Field | Notes |
|---|---|
| `status` | `upcoming`, `overdue`, `paid` or `free trial` |
| `paid_at` | Required for `paid`, and not in the future. Store `null` for every other status. |

| Answer | When |
|---|---|
| `200` and the updated invoice | Saved. Sending the same request twice is safe. |
| `400` | Unknown status, `paid` without a date, or a future date |
| `401` / `403` / `404` | No valid token / not a super admin / no such invoice |

Write one audit row for each real change, and none when nothing changed. The next `GET /property_subscription/property/{id}` must show the new status and total.

**Today** `PUT /property_subscription/admin/history/{id}/status` does most of this. Reuse its service and add the `/su/billing` path the CRS calls. Still to change:

- it ignores `paid_at` and stores the current time;
- it sets `paid_at` for `free trial`, which should be `null`;
- it answers `data: null` instead of the invoice;
- it writes no audit row.

Register the `/su/billing` and `/su/property` routes outside the `if re.su != nil` block in `route.go`, or they disappear when the channel manager integration is off. (`activate` should then answer `503`.)

---

## 2. Total due and next billing date

`GET /property_subscription/property/{property_id}` (exists)

| Field | Required behaviour | Today |
|---|---|---|
| `current.charged_amount` | Sum of `overdue` **and** `upcoming` invoices, at the plan price, without GST | Sums `overdue` only, at the stored price |
| `billing_plan` | **New.** The custom plan, or `null` | Not returned |
| `property_type` | **New.** e.g. `"Villa"` | Not returned |
| `monthly_charge` | Plan price for the current rooms | `rate × mapped rooms` |
| `list_subscriptions[].status`, `.paid_at` | `paid_at` is `null` unless paid | Returned |
| `next_billing_date` | The 14th, 23:59 in `billing_schedule.timezone`; shown as is | Returned |
| `first_charge_at` | Start of the first paid invoice | Returns the earliest `created_at` of any invoice |

`GET /property_subscription/{id}` returns the same `status` and `paid_at`.

Expected for Pantai Ayu Homestay: $160 (8 × $20), $140 after one is marked paid, $0 when all are paid.

**Overdue job.** Move `upcoming` to `overdue` only once the **due date** has passed, and never touch `paid` or `free trial`. **Today** it selects on `start_at <= now`, so an invoice turns overdue when its period begins.

---

## 3. Free-trial and missing invoices

Properties registered since about September 2026 have no invoices, so their owners see $0.00 due.

**Cause, from the code:**

1. `CreatePropertyService` creates no invoice, so there is nothing for the monthly job to continue.
2. `GetSubscriptionsEndingOn` only continues invoices that are `overdue` or `paid`. A `free trial` invoice ending is skipped too.
3. The job skips properties with no rooms mapped to the channel manager.

**To do:**

- Create the free-trial invoice (see [open question 1](#open-questions) for its dates).
- Make the monthly job continue `free trial` invoices and count all rooms.
- Add the missing invoices, safely re-runnable. Pondok Kemyeri Homestay (`a94ba737-6299-44b6-84d0-f6c0bf09b6c2`) needs Sep, Oct, Nov and Dec 2026. Also check Pantai Ayu Demo Villas and Villa Gubug Kayu.

---

## 4. Pay everything due

`POST /payment/property/{property_id}/pay-due` (owner)

```json
{
  "success_url": "https://crs.zleeperglobal.com/billing?payment=success",
  "cancel_url": "https://crs.zleeperglobal.com/billing?payment=cancelled"
}
```

Answer `data`:

```json
{ "payment_link": "https://checkout.stripe.com/..." }
```

- One Checkout (`mode=payment`) for every `overdue` and `upcoming` invoice.
- One line per month ("Zleeper subscription, November 2026", with the invoice number), plus one 10% GST line.
- Use the property's Stripe customer and `payment_method_types: [card]`.
- Work out the amounts on the server. Accept return URLs only on the CRS's own address (and localhost in development).
- Nothing due: `400` "There's nothing to pay."

When Stripe confirms the payment, mark those invoices `paid` with `paid_at`, and store the GST in each `bill_summary` (`tax: 10`, `tax_value`, `total`).

Keep the list of invoices in our own payment record and put only its id in the Stripe metadata. A metadata value holds 500 characters, which is 13 invoice ids.

---

## 5. Card subscription

### Rules

- **Billing day:** periods run from the 15th to the 14th and are charged on the 14th, in the property's time zone: the plan price plus GST.
- **New card while something is overdue:** charge it all at once, plus GST.
- **A new card never moves the billing day.**
- **Free trial:** the card is saved before the trial starts. Nothing is charged until it ends.
- **One Stripe customer per property.** Saving a new card removes the old one.
- **Server rule:** refuse channel connection and sync for a property with no card.

### `GET /payment/property/{property_id}/autopay`

```json
{
  "enabled": true,
  "brand": "visa",
  "last4": "4242",
  "exp_month": 12,
  "exp_year": 2030,
  "since": "2026-12-15T02:10:00Z",
  "last_error": null,
  "failing_since": null,
  "action_required": false,
  "cancel_at": null,
  "ended_at": null
}
```

| Field | Meaning |
|---|---|
| `enabled` | A card is saved and the subscription is running. With no card, answer `200` with `false`, not `404`. |
| `last_error` | Why the last charge failed |
| `failing_since` | When charges started failing |
| `action_required` | The bank wants the owner to confirm (3D Secure) |
| `cancel_at` | Set while cancelling |
| `ended_at` | Set once a cancelled subscription has ended |

**Release sections 5 and 6 together.** As soon as this endpoint answers `200`, the live CRS starts asking owners to subscribe and locking the channel manager for those without a card.

### `POST /payment/property/{property_id}/autopay/setup`

Send `success_url` and `cancel_url`, which may return to `/billing` or `/channel-manager/{id}`. Answer `data`:

```json
{ "setup_link": "https://checkout.stripe.com/..." }
```

This is a Checkout with `mode=setup` for the property's customer. When Stripe confirms it, in this order:

1. Save the card, and remove the old one.
2. Clear `last_error`, `failing_since`, `action_required`, `cancel_at` and `ended_at`.
3. Charge anything overdue.
4. Switch on the channel manager (section 7).

### The monthly charge

Use an off-session PaymentIntent (`off_session=true`, `confirm=true`) with our payment record's id in the metadata.

Use one idempotency key per set of invoices, card **and attempt**. Without the attempt, Stripe replays the first decline on every retry.

**Today** the only subscription flow is `GET /payment/recurring-subscription/{id}/pay`, which uses Stripe Subscriptions at a flat price per room. Stop offering it, and move or cancel any live Stripe Subscriptions before the first charge on the 14th. Otherwise those owners pay twice.

---

## 6. Cancelling, failed payments and Charge now

| Method and path | Answer `data` | Refuse with `409` |
|---|---|---|
| `POST …/autopay/cancel` | The autopay status, with `cancel_at` = `next_billing_date` | Something is unpaid, or there is no subscription |
| `POST …/autopay/resume` | The autopay status, with `cancel_at: null` | The subscription has ended |
| `POST …/autopay/charge` | One of the results below | – |

```json
{ "result": "paid", "amount": 176.00, "months": "May 2026, June 2026" }
{ "result": "declined", "amount": 176.00, "error": "Your card was declined.", "action_required": false }
{ "result": "nothing_due" }
```

`amount` includes GST. A declined card is still `200`: the request worked. `charge` ignores the retry days.

**When `cancel_at` arrives:** charge nothing, remove the card, set `enabled: false` and `ended_at`, and stop the channel manager.

**Today** `DELETE /property_subscription/property/{id}/cancel` marks the account `terminated` straight away. Don't reuse that behaviour.

### Failed payments

Days count from `failing_since`.

| Day | Server |
|---|---|
| 0 | Set `last_error` and `failing_since`. Email the owner. |
| 1, 3, 7 | Try the card again |
| 14 | Refuse channel manager changes; listings still update. Email the owner. |
| 30 | Stop syncing listings. Email the owner. |

- Any successful payment clears `last_error`, `failing_since` and `action_required`: a retry, a new card, Pay now or Charge now.
- If Stripe answers `authentication_required` or `requires_action`, set `action_required: true`. The owner then pays through `pay-due`, where Stripe runs the bank's check.
- Three days before `free_trial_end`, email owners who have a card with the date and the amount.

**Today** the overdue job sets `subscribe = false` as soon as an invoice is overdue. That must not switch the channel manager off before day 30. Paying an invoice by link doesn't set the account back to `Active` either.

---

## 7. Switch on the channel manager

`POST /su/property/{property_id}/activate` (owner)

| Answer | When |
|---|---|
| `200` `{ "active": true }` | The channel connection exists. Safe to call twice. |
| `402` | No card on file |
| `400` | The property's data isn't ready; `stat_msg` says what is missing |

- Run it when the card is saved (the `mode=setup` webhook). The CRS also calls it when the owner returns, so both can arrive at once: take a lock per property.
- The CRS then calls `POST /su/sync/auth/{property_id}` every 8 seconds until the widget token exists.
- Trial not used yet: start it (see [open question 1](#open-questions)). Trial used: charge anything due straight away.

**Today** a super admin does this by hand with `GET /su/sync/property/validate` and `POST /su/sync/property`. The second runs property → room types → rate plans → rates and availability. Move that sequence from the handler into a service and reuse it. It can stop halfway with the property mapping already saved, so a second call must finish the missing steps, not create the property again.

---

## Stripe webhook

`POST /property_subscription/webhook` (exists, public, checked by signature)

| Event | Do |
|---|---|
| `checkout.session.completed`, `mode=payment` | Mark the payment's invoices paid, clear the failure fields |
| `checkout.session.completed`, `mode=setup` | Save the card, charge what's overdue, switch on the channel manager |
| `payment_intent.succeeded` | Confirm an off-session charge, in case our own request timed out |
| `payment_intent.payment_failed` | Record the failure of an off-session charge |

- Handle each event once: store the Stripe event id. Stripe sends events again and out of order.
- Keep the existing `subscription_id` and `order_id` handling; guest reservations use it.
- **Fixed:** events are rejected when the signature is wrong, the timestamp is more than 5 minutes off, or `ZLEEPER_API_STRIPE_WEBHOOK_SECRET` is empty. Set that secret on the server, or every event is refused.
- **Today** `invoice.paid` looks for `property_id` in the invoice's metadata, but the Checkout only sets it on the session. Renewals of the old Stripe Subscriptions are probably never marked paid. Check this before moving those customers.

---

## 8. Property details for super admins (P2)

`GET /property/{property_id}` answers `500 "group property not found"` for a super admin. Skip the group check for them. Clients billing needs `created_at` and the room count, so add the room count to the answer.

## 9. Client settings (P3)

Super admin only, with the same errors as section 1.

| Method and path | Send | Answer `data` |
|---|---|---|
| `GET /su/billing/clients` | – | `ClientBilling[]`, every property |
| `GET /su/billing/clients/{property_id}` | – | `ClientBilling` |
| `PUT /su/billing/clients/{property_id}` | `{ billing_plan?, payment_method? }` | The updated `ClientBilling` |
| `PUT /su/billing/clients/{property_id}/status` | `{ status }` | The updated `ClientBilling` |

```ts
type BillingPlan = { base_price: number; included_rooms: number; extra_room_price: number }; // USD per month

type ClientBilling = {
  property_id: string;
  property_name: string;
  property_email: string | null;
  property_type: string | null;
  total_rooms: number | null;
  billing_plan: BillingPlan | null; // null = the default for the property type
  currency: string;                 // "USD"
  registered_at: string | null;     // ISO 8601
  payment_method: "manual_transfer" | "stripe" | "sales_management" | null;
  status: "active" | "trialing" | "terminated" | "overdue" | null;
};
```

A new `billing_plan` re-prices unpaid invoices only. In the `PUT`, a missing `billing_plan` means "no change" and `null` means "back to the default".

**Today** `/property_subscription/admin`, `…/{id}/billing` and `…/{id}/status` store the same settings with other words, so translate both ways:

| This spec | Stored today |
|---|---|
| `manual_transfer` / `stripe` / `sales_management` | `manual` / `stripe` / `Sales management` |
| `active` / `trialing` / `terminated` / `overdue` | `Active` / `trial` / `terminated` / `overdue` |

---

## Database changes

The invoice table is `property_subscriptions`. It already has `paid_at` in the Go model, but the repo's schema file is out of date: `paid_at`, `issue_date` and `bill_summary` are missing from `schema/5.property_subscriptions.sql`. Check the real database before writing the migration.

| Table | Change | For |
|---|---|---|
| `property_subscriptions` | Add `status_updated_by UUID NULL`, `status_updated_at TIMESTAMPTZ NULL` | 1 |
| `property_subscription_status_audit` (new) | `id`, `subscription_id`, `property_id`, `changed_by`, `old_status`, `new_status`, `old_paid_at`, `new_paid_at`, `created_at`. Index `subscription_id` and `property_id`. | 1 |
| `properties` | Add `billing_plan JSONB NULL` | Prices |

The source doc doesn't cover storage for cards and payments. Suggested:

| Table | Columns |
|---|---|
| `property_autopay` (one row per property) | `property_id`, `stripe_customer_id`, `payment_method_id`, `brand`, `last4`, `exp_month`, `exp_year`, `enabled`, `since`, `last_error`, `failing_since`, `last_attempt_at`, `action_required`, `cancel_at`, `ended_at` |
| `property_payments` | `id`, `property_id`, `kind` (`checkout` / `autopay`), `stripe_id` (unique), `status`, `subtotal`, `gst`, `total`, `paid_at` |
| `property_payment_items` | `payment_id`, `subscription_id`, `amount` |
| `stripe_events` | `event_id` (primary key), `type`, `processed_at` |

Never store full card numbers; Stripe keeps them.

---

## Website (zleeperglobal.com)

The billing endpoints need no new screens here, but three things connect:

1. **Sign-up needs a backend release.** The endpoints are built on the `zleeper-api` branch `feat/public-sign-up` (see [backend-signup-api.md](./backend-signup-api.md)) and are not deployed yet. New customers need them before they can reach billing.
2. **False "Trial started" emails.** If billing uses the same Stripe account as the website, the website's webhook (`/api/stripe/webhook`) receives every Checkout too. It emails sales "[Trial started]" for each one, including a saved card or a paid invoice. Remove that webhook in Stripe, or make it ignore Checkouts it didn't create.
3. **Old prices.** `GET /api/stripe/config` in `server.ts` still returns 4 rooms for $20 and villas at $14 + $7. No page uses it; correct or remove it.

---

## Done when

**Invoices**
- [ ] `PUT …/status` with `paid` and a date answers `200` with the updated invoice, and the next `GET` shows it.
- [ ] Pantai Ayu Homestay's total goes from $160 to $140, and back when the invoice returns to `overdue` (`paid_at` cleared).
- [ ] The overdue job leaves paid and free-trial invoices alone.
- [ ] Not a super admin: `403`. Unknown id: `404`. `paid` without a date: `400`.
- [ ] Each real change writes one audit row; repeating a request writes none.
- [ ] A new property gets its free-trial invoice, and the next month's invoice follows.
- [ ] An owner can't read or pay for another group's property.

**Cards** (Stripe test mode)

| Card | Expected |
|---|---|
| `4242 4242 4242 4242` | Saves, pays what's overdue, next charge stays on the 14th |
| `4000 0000 0000 0341` | Saves, then every charge is declined: `last_error` and `failing_since` are set |
| `4000 0027 6000 3184` | `action_required: true`; paying through `pay-due` clears it |

- [ ] 8 invoices at $20 charge $176.00 ($160 + $16 GST).
- [ ] The same webhook sent twice changes nothing the second time.
- [ ] Retries run on days 1, 3 and 7 only.
- [ ] Cancel while owing answers `409`. After `cancel_at`, the card is gone from Stripe.
- [ ] `activate` called twice creates one channel connection.

---

## Open questions

**Needed before building**

1. **When does the trial start and end?** The doc says a 14-day trial from the day the card is saved, but also asks for the free-trial invoice at registration, and charges only on the 14th. The current code ends every trial on the next 14th. What happens between day 14 and the next 14th?
2. **Is the charge on the 14th for the month ending or the month starting?** Today an invoice is due on the last day of its own period. The 14th is the last day of a 15th–14th period, so this decides which invoice is charged.
3. **Which Stripe account takes the payments?** The current pay link uses the backend's live account; the CRS tests use the Zleeper Global sandbox.

**Can follow**

4. Should a terminated account stop getting invoices, or only be hidden?
5. Partial payments and refunds: does an invoice need `amount_paid`?
6. Should `paid` record a bank transfer reference and a receipt?
7. Should the owner get an email when an invoice is marked paid?
8. One billing time zone for everyone, or one per property (Asia/Makassar, Asia/Jakarta)?

The diagram in the source doc says "daily retry" after a decline, but its text says days 1, 3 and 7. This spec follows the text.
