# Customer acquisition analytics: architecture

How the ad and consent numbers on the website can grow into a dashboard of the whole journey:
ad click → sign-up → property → rooms → trial → OTA connected → paid → cancelled, with ad spend,
customer acquisition cost (CAC) and revenue. This is the plan; only part 1 is built.

## Two separate systems, never joined

| | 1. Anonymous statistics | 2. Customer attribution |
|---|---|---|
| What | Counts of page loads and banner answers per source, medium, campaign, ad set, ad, placement, page, hour | Which campaign, ad set and ad an **account** came from |
| Who | Every visitor (no consent needed for the counts; see `consent-stats.md`) | Only visitors who accepted advertising cookies |
| Identifiers | None. Counters only | The account / property id in the Zleeper API database |
| Where | Upstash Redis (`consent-stats:*`), website server | Zleeper API database, next to the account |
| Built | Yes: `consent-stats.ts`, `/api/consent-stats` | No |

Rules:

- An anonymous counter is never linked to an account, and an account is never matched back to
  anonymous counts. There is no id to do it with, and none is ever added.
- Only labels (`facebook`, a campaign id) are shared between the two. Reports put them side by side
  in separate columns, joined by date and label, and never add one to the other.
- No visitor is identified after the fact: no fingerprinting, no IP matching, no reading of
  `fbclid` / `gclid` values into the anonymous side.

## Funnel events: where each is counted

Count each outcome once, where it really happens, not from browser events (those repeat on
reloads and only fire for visitors who accepted cookies).

| Step | Source of truth | Anonymous count (1) | With attribution (2) |
|---|---|---|---|
| Landing page load, banner, accept / reject | website browser → `/api/consent-stats` | built | no |
| Account registered | website server, `POST /api/signup` answered 201 | add `signup_completed` | yes |
| Property created | Zleeper API | daily count from the API database | via account |
| Rooms created | Zleeper API | daily count | via property |
| Trial activated | Zleeper API / Stripe | daily count | via property |
| OTA connected | Zleeper API (channel manager) | daily count | via property |
| Paid subscription | Stripe `invoice.paid` (amount > 0) → API | daily count and revenue | via property |
| Subscription cancelled | Stripe `customer.subscription.deleted` → API | daily count | via property |
| Ad spend | Meta Marketing API insights (and Google Ads), per day, campaign, ad set, ad, placement | this is not about visitors at all | joined by label |

### Adding an outcome to the anonymous counts

`consent-stats.ts` counts events from a fixed list (`EVENTS`). A server-side outcome such as
`signup_completed` would be added to that list and counted in `POST /api/signup` with the same
labels, after the account is created, with no id. The labels have to reach the sign-up request
without any device storage: the landing page's sign-up link can carry them in the URL, like UTM
tags (`/sign-up?ref=…&utm_source=fb&utm_campaign=…`). The report then gains a
`signups` column next to `accepted_new`.

## Customer attribution (part 2), only with consent

1. **Capture.** `readSource()` (`src/switch/track.ts`) already holds the cleaned ad parameters
   from the landing page. The ad id, placement and platform are only there when the visitor
   accepted advertising cookies.
2. **Send with the sign-up**, only if `hasAdConsent()` is true at sign-up: add an `attribution`
   object to the `POST /api/signup` body with `utm_source`, `utm_medium`, `utm_campaign`,
   `utm_term`, `utm_content`, `ad_placement`, the landing page and the time of the click. Without
   consent, send nothing.
3. **Store on the account** in the Zleeper API, in its own table (e.g. `account_attribution`:
   account id, the fields above, `consent_at`, `captured_at`), first touch only, never
   overwritten. Keep it apart from billing tables, as with `property_ad_consent`.
4. **Follow the account.** Property, rooms, trial, OTA and subscription rows already point to the
   account, so each step can be reported by campaign, ad set and ad with plain joins inside the
   API database.
5. **Withdrawal.** If the customer later withdraws consent or asks for deletion, the attribution
   row is deleted with the account data.

This is personal data (it is tied to an account), so it needs its own line in the privacy policy
before it is switched on.

## Ad spend, CAC and revenue

- **Spend:** a daily job pulls Meta insights (`level=ad`, breakdown by `publisher_platform` and
  `platform_position`) into an `ad_spend_daily` table keyed by date, campaign id, ad set id, ad id
  and placement. The ids are the same strings as in the statistics, so they join by label.
- **CAC** = spend ÷ new paying customers. Per campaign it can only use attributed customers
  (part 2), so it overstates CAC by the share of customers without consent. Show a blended CAC
  (spend ÷ all new paying customers) next to it.
- **Revenue:** from Stripe invoices in USD (Zleeper's own charges are USD only), per attributed
  campaign and in total.

## Performance

- Anonymous counters grow with the number of *different* label combinations, not with traffic,
  and are capped per day. A report reads at most 24 × 400 hour hashes.
- Part 2 tables are one row per account and one per day × ad, with indexes on the ids used in
  joins (account id, date, campaign id).
