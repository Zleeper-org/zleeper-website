# Cookie banner statistics

How many visitors accept, reject or ignore the cookie banner, per day, traffic source, campaign,
ad and landing page. It answers questions like "what share of visitors from our Instagram ads
allow advertising cookies?", which Meta and Google can't answer: they only see visitors who
accepted.

Code: `consent-stats.ts` (labels, storage, report), `api-app.ts` (two routes),
`src/consent/measure.ts` (browser), `src/consent/CookieBanner.tsx` (banner events).
Tests: `npm test`.

**Status: built, off by default.** Read [Before turning it on](#before-turning-it-on) first.

## What is counted

Each event adds 1 to a counter. The counter's key holds only allowlisted labels.

| Event | When |
|---|---|
| `page_load` | The website or the Bali landing page starts (a full page load; in-app navigation doesn't count) |
| `banner_shown` | The banner opens: `new` (no saved choice) or `settings` (from "Cookie settings") |
| `accepted` / `rejected` | The visitor clicks Accept / Reject, with the same `new` / `settings` origin |

Every event also carries:

- **Consent at load:** `granted`, `denied` or `none` (no choice saved yet, so a new banner).
  The choice cookie is shared with crs.zleeperglobal.com, so CRS users often arrive with one.
- **Traffic source:** see below.
- **Campaign** (`utm_campaign`) and **ad** (`utm_content`): the value if it's on the allowlist,
  `other` if it's tagged but not on the list, `none` if it isn't tagged.
- **Landing page:** `home`, `switch_id` (/alternatif-channel-manager-hotel), `signup`, `blog`,
  `connectivities`, `legal`, `other`.
- **Date:** the day in WITA (Asia/Makassar), like the team's emails.

Hotels' reservation pages (`/reservation/...`) are never measured. Crawlers and headless
browsers are skipped.

### Traffic sources

Checked in this order:

| Source | Rule |
|---|---|
| `google_ads` | `gclid`, `gbraid` or `wbraid` in the URL, or `utm_source=google` with a paid `utm_medium` (cpc, ppc, paid…) |
| `organic` (tagged) | a Meta or other `utm_source` with a non-paid `utm_medium`, e.g. `utm_source=facebook&utm_medium=social` |
| `facebook` | `utm_source` fb / facebook; or `fbclid` with no `utm_source` and a facebook.com referrer |
| `instagram` | `utm_source` ig / instagram; or `fbclid` with no `utm_source` and an instagram.com referrer |
| `meta_unidentified` | other Meta sources (Messenger `msg`, Audience Network `an`, Threads `th`, `meta`), or `fbclid` with no other hint |
| `unknown` | a `utm_source` we don't recognise, with no medium or a paid one |
| `internal` | referrer on zleeperglobal.com (e.g. the landing page's sign-up button, which loads a new page) |
| `organic` | any other referrer (search engines, other sites, social posts without tags) |
| `direct` | no referrer and no tags |

`fbclid` and `gclid` only count as present or not present; the browser never sends their values.
Meta uses the same `fbclid` for Facebook and Instagram, and its in-app browsers usually drop the
referrer. So most ad clicks can only be split between Facebook and Instagram if **the ad URLs
carry `utm_source`**. Set the URL parameters in Ads Manager (ad → Tracking → URL parameters):

```
utm_source={{site_source_name}}&utm_medium=paid_social&utm_campaign=<label>&utm_content=<label>
```

`{{site_source_name}}` becomes `fb`, `ig`, `msg` or `an`. Campaign and ad labels must be on the
allowlists (`CONSENT_STATS_CAMPAIGNS`, `CONSENT_STATS_CONTENTS`): lower case letters, digits,
`.`, `_`, `-`, at most 64 characters. Use fixed labels such as `jan_switch_id`, not
`{{campaign.name}}`, so names typed in Ads Manager never reach our storage.

## What is kept, and what isn't

Kept: one Redis hash per day (`consent-stats:YYYY-MM-DD`) of `labels → count`, deleted
automatically after 400 days.

Not kept or sent: IP address, user agent, cookies (the request is sent with
`credentials: 'omit'`), click ids, full URLs or referrers, free-text UTM values not on the
allowlist, or any id that ties two events, visits or people together. The browser stores nothing:
no cookie, no local or session storage. The endpoint logs nothing about a request; only storage
errors are logged, as a short message.

The event endpoint has no per-visitor rate limit, because that would need the IP. Instead there is
a cap of 1,200 events per minute per server instance, and it only accepts posts from our own
origin (the existing Origin check for all `/api` posts).

### Infrastructure logs

- **Vercel** serves the site. Its request logs and log drains record each request's URL, and by
  default its client IP and user agent. That already happens for every page today, UTM tags and
  `fbclid` included, because they are in the landing page URL. The statistics add a POST whose
  details are in the body, which Vercel doesn't log. Check the project's **Logs** retention and
  whether any **Log Drain** is configured (Project → Settings → Log Drains); if one sends logs to
  a third party, that's the place to strip IPs.
- **Cloudflare:** zleeperglobal.com points straight at Vercel (DNS only, not proxied; checked
  2027-01-02), so Cloudflare doesn't see website traffic.
- **Upstash Redis** only sees our server's requests, never the visitor's.
- **Vercel Web Analytics** is unchanged.

## Report

```bash
curl -s -H "Authorization: Bearer $CONSENT_STATS_ADMIN_TOKEN" \
  "https://zleeperglobal.com/api/consent-stats?from=2027-01-01&to=2027-01-31&groupBy=source,campaign&source=facebook,instagram,meta_unidentified"
```

| Parameter | Default | |
|---|---|---|
| `from`, `to` | last 30 days | WITA dates, `YYYY-MM-DD`, at most 400 days |
| `groupBy` | `source` | any of `date`, `source`, `campaign`, `content`, `page` (comma-separated; empty for totals only) |
| `source`, `page`, `campaign` | all | filters, comma-separated |

Each row (and `total`) has:

| Field | Meaning |
|---|---|
| `page_loads` | full page loads |
| `loads_consent_granted` / `_denied` / `loads_no_choice_yet` | page loads by the choice already saved |
| `banners_new` | new banners shown |
| `accepted_new`, `rejected_new` | answers to new banners |
| `acceptance_rate`, `rejection_rate` | share of new banners (0–1; `null` when there were none) |
| `no_choice_new_est`, `no_choice_rate_est` | new banners with no answer **on that page load** |
| `settings_opened`, `accepted_in_settings`, `rejected_in_settings` | later changes from "Cookie settings" |
| `ad_consent_share_of_loads_est` | (loads already granted + accepted new) / page loads: roughly how much of this traffic Meta and Google can measure |

The response also says `collecting` (is `CONSENT_STATS` on) and `storage` (`redis`, or
`memory` in local development). Without `CONSENT_STATS_ADMIN_TOKEN` (32+ characters) the report
answers 404. After 30 wrong tokens in 15 minutes it answers 429 for everyone for a while.

### Reading the numbers

- They count **page loads, not people**. A visitor who reloads three times without answering adds
  three banners and three "no choice".
- A banner answered on a **later** page load counts as "no choice" on the first page and as an
  answer on the second. On the Bali landing page the sign-up button opens a new page, so a visitor
  who ignores the banner there and accepts on /sign-up shows up as `facebook` no choice +
  `internal` accepted. For ad sources, read the no-choice rate as an upper bound and the
  acceptance rate as a lower bound; look at `page=switch_id` with `source=internal` next to it.
- Some ad blockers block requests to `/api/consent-stats`; those visitors aren't counted at all.
- Rates per campaign get noisy with small numbers; look at rates once a row has a few hundred banners.

## Setup

Vercel project → Settings → Environment Variables (Production), then redeploy:

| Variable | |
|---|---|
| `VITE_CONSENT_STATS=on` | **build time:** the browser sends events |
| `CONSENT_STATS=on` | the server counts them (off: answers 204 and keeps nothing) |
| `KV_REST_API_URL`, `KV_REST_API_TOKEN` | Upstash Redis (Vercel → Storage / Marketplace → Upstash Redis sets these); `UPSTASH_REDIS_REST_URL` / `_TOKEN` also work |
| `CONSENT_STATS_ADMIN_TOKEN` | 32+ random characters (`openssl rand -hex 32`), for the report |
| `CONSENT_STATS_CAMPAIGNS` | allowlisted campaign labels, comma-separated |
| `CONSENT_STATS_CONTENTS` | allowlisted ad labels, comma-separated |

In production without Redis nothing is counted (memory doesn't survive between serverless
calls); the server logs that once. Locally (`npm run dev`) counts are kept in memory.

Both switches exist so it can be turned off quickly without a rebuild (`CONSENT_STATS`), and so
nothing at all leaves the browser until the review below is done (`VITE_CONSENT_STATS`).

## Before turning it on

**Does it need consent?** This is our assessment, not legal advice; please have it confirmed
before turning it on for EU and UK visitors.

- **Device storage:** none. The statistics set no cookie and use no local or session storage.
  They read the `zleeper_consent` cookie, which only records the visitor's choice.
- **EU / UK (ePrivacy Art. 5(3), PECR):** the EDPB's Guidelines 2/2023 read "gaining access to
  information on the device" broadly. A script that makes the browser send information (URL
  parameters, referrer, the stored choice) can count even without cookies. The "strictly necessary"
  exemption doesn't cover statistics. Some regulators, notably France's CNIL, exempt first-party
  audience measurement when it is strictly limited: anonymous aggregate results only, only for the
  site's own use, no tracking across sites, no combining with other data, and users informed with a
  way to object. This design meets the technical conditions (first party, aggregate only, no ids,
  nothing stored on the device). Campaign-level measurement of our own advertising is a grey area,
  and not every regulator accepts the exemption. If a reviewer says consent is needed for EU/UK,
  the banner's own outcome can't be measured for those who reject, and this project loses its point
  there.
- **GDPR:** the stored counts hold no personal data. The request itself reaches Vercel with an IP
  address, like every page request; Vercel already processes that under our agreement with them.
- **Indonesia (UU PDP 27/2022) and Australia (Privacy Act 1988):** anonymous aggregate counts are
  not personal data or personal information. Being open about it in the privacy policy is still
  expected.
- **Privacy policy:** before turning it on, add this to the "Usage statistics (no cookies)" row
  (section 7), and change "Last updated": *"We also count, without identifying you, how many
  visitors accept or reject advertising cookies, per page and ad campaign."* The same page
  currently says usage statistics come from Vercel Web Analytics only.

**Existing issue, found during this review and not changed:** the Bali landing page's sign-up
buttons (`rememberSource()` in `src/switch/track.ts`) save the raw `utm_*` and `gclid` values in
local storage for 30 days **without checking consent**, for sign-up attribution. Under the same
ePrivacy rule, that is non-essential storage and needs consent (or should drop `gclid`). It should
be fixed separately.

## Sign-ups, registrations and trials

How to put these next to the consent numbers without new tracking or double counting:

- **Count each outcome once, where it really happens.** A free account exists when the
  backend answers `201` to `POST /api/signup` (website server). A trial or paid subscription
  exists in the Zleeper API / Stripe (CRS). Browser events such as the `/sign-up/success` page or
  Meta's `CompleteRegistration` fire again on reloads and in new tabs, and only for visitors who
  accepted cookies. They are not the count.
- **A daily sign-up count needs nothing from the visitor.** `/api/signup` could add 1 to
  `signup_completed` for the day in the same Redis store. No source, no ids. Trials and
  activations are better read as daily counts straight from the API database or Stripe
  (an admin query in the API) than copied around.
- **By source, only with labels, never with ids.** The sign-up request can carry the same
  classified labels as the statistics (source, campaign, landing page), but only while the
  landing context is still in the browser's memory. The Bali page's sign-up button opens a new
  page, so the labels would have to travel in the link, e.g. `/sign-up?ref=…&src=facebook`, like
  UTM tags. No cookie, local storage or per-visitor id is needed. This also stops `internal`
  from swallowing the landing source (see "Reading the numbers").
- **Join by date and label only.** Compare "accepted on new banners, Facebook, Jan" with
  "sign-ups, Facebook, Jan". Never try to match an individual visitor's banner answer to their
  account: that would need an identifier, and the whole design depends on there being none.
- **Keep the systems side by side, not added together.** Meta, Google Ads, Vercel Analytics
  and these statistics each count a different group of visitors (Meta and Google only those who
  accepted). Report them in separate columns. Never add Meta conversions to server counts.
