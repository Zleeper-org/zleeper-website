# Customer acquisition analytics: architecture

How the ad and consent numbers on the website can grow into a dashboard of the whole journey:
ad click → sign-up → property → rooms → trial → OTA connected → paid → cancelled, with ad spend,
customer acquisition cost (CAC) and revenue. Parts 1 and 2 are built; the rest is the plan.

## Two separate systems, never joined

| | 1. Anonymous statistics | 2. Customer attribution |
|---|---|---|
| What | Counts of page loads and banner answers per source, medium, campaign, ad set, ad, placement, page, hour | Which campaign, ad set and ad an **account** came from |
| Who | Every visitor (no consent needed for the counts; see `consent-stats.md`) | Only visitors who accepted advertising cookies |
| Identifiers | None. Counters only | The user id in the Zleeper API database |
| Where | Upstash Redis (`consent-stats:*`), website server | Zleeper API database, table `account_attribution` |
| Built | Yes: `consent-stats.ts`, `/api/consent-stats` | Yes: `src/tracking/firstTouch.ts`, `signup-attribution.ts`, API `schema/34. account_attribution.sql` |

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

1. **Capture** (`src/tracking/firstTouch.ts`). On every page of the website and the landing page,
   the landing details are read once per page load: the six cleaned ad parameters, the referrer's
   host name, the path, and whether the URL had `fbclid` / `gclid` (true/false, never the value).
   They are saved in `localStorage` (`zl_first_touch`) only if advertising cookies are accepted,
   either already or on this page through the banner. Without consent, nothing is saved. Rejecting
   deletes it, and so does a saved `denied` on a later page load. First touch only: an entry from
   the last 30 days is never overwritten. Hotels' guest pages (`/reservation/…`) never save.
2. **Send with the sign-up.** `SignUpPage` adds `attribution` to `POST /api/signup` only while
   `hasAdConsent()` is true and the entry is under 30 days old. Otherwise nothing is added.
3. **Check and classify on the server** (`signup-attribution.ts`). The route checks consent again
   from the request's own `zleeper_consent=granted` cookie. It classifies the touch with
   `classify()` from `consent-stats.ts`, so source, medium, campaign, ad set, ad, placement and
   page are the **same labels as the anonymous statistics** (a Meta campaign name instead of an id
   is `other`, empty values are left out). It forwards only
   `{source, medium, campaign, adset, ad, placement, landing_page, captured_at}` to the backend's
   `/user/sign-up`. The referrer host and click-id flags are not forwarded.
4. **Store** in the Zleeper API, in `account_attribution` (one row per user, with the group id,
   `captured_at` = landing time, `consent_confirmed_at` = sign-up time). It is kept apart from
   billing, written after the account commits, and `ON CONFLICT DO NOTHING`. A bad or missing
   attribution never stops a sign-up: bad fields are dropped, and an unknown source drops the whole
   row.
5. **Follow the account.** Property, rooms, trial, OTA and subscription rows already point to the
   user or group, so each step can be reported by campaign, ad set and ad with plain joins inside
   the API database. The CRS marketing dashboard (`/super-tools/marketing/*`) reads it.
6. **Deletion.** `DeleteUserService` deletes the row with the user (and `ON DELETE CASCADE` covers a
   hard delete). Rejecting cookies before sign-up deletes the browser copy. After sign-up, the
   stored row stays until the account is deleted; the privacy policy says so.

Limits: a visitor who accepts only on a *later* full page load (for example, lands on an ad, leaves,
and comes back directly) is attributed to that later visit, because nothing is kept before consent.
Visitors who never accept count as Unknown in the dashboard.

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
