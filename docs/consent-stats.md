# Cookie banner statistics

How many visitors accept, reject or ignore the cookie banner, per traffic source, medium, Meta
campaign, ad set, ad, placement and landing page, by the hour. It answers questions like "what share of visitors from our Instagram ads
allow advertising cookies?", which Meta and Google can't answer: they only see visitors who
accepted.

Code: `consent-stats.ts` (labels, storage, report), `api-app.ts` (two routes),
`src/consent/measure.ts` (browser), `src/consent/CookieBanner.tsx` (banner events),
`src/tracking/adParams.ts` (reading and checking the ad parameters, shared with the landing page).
Tests: `npm test`.

**Status: built, off by default.** Read [Before turning it on](#before-turning-it-on) first.

## What is counted

Each event adds 1 to a counter. The counter's key holds only checked labels.

| Event | When |
|---|---|
| `page_load` | The website or the Bali landing page starts (a full page load; in-app navigation doesn't count) |
| `banner_shown` | The banner opens: `new` (no saved choice) or `settings` (from "Cookie settings") |
| `accepted` / `rejected` | The visitor clicks Accept / Reject, with the same `new` / `settings` origin |

Every event also carries:

- **Consent at load:** `granted` or `denied` (a returning visitor who already answered) or `none`
  (no choice saved yet, so a new banner). The choice cookie is shared with crs.zleeperglobal.com,
  so CRS users often arrive with one. Nothing else marks a returning visitor: no id is kept.
- **Traffic source:** see below.
- **The six ad parameters**, as labels:

  | URL parameter | Label | Meta fills it with |
  |---|---|---|
  | `utm_source` | `source` (see below) | `{{site_source_name}}`: `fb`, `ig`, `msg`, `an` |
  | `utm_medium` | `medium` | `paid_social` |
  | `utm_campaign` | `campaign` | `{{campaign.id}}` |
  | `utm_term` | `adset` | `{{adset.id}}` |
  | `utm_content` | `ad` | `{{ad.id}}` |
  | `placement` | `placement` | `{{placement}}`, e.g. `facebook_reels` |

  Every valid value is kept, new ones included, with no list to maintain. A label is `none` when
  the parameter isn't in the URL, `other` when it is but fails the checks below, and `overflow`
  when the day's cap on new combinations was reached (see [Limits](#limits-and-abuse)).
- **Landing page:** `home`, `switch_id` (/alternatif-channel-manager-hotel), `signup`, `blog`,
  `connectivities`, `legal`, `other`.
- **Hour:** the UTC hour. Reports turn hours into days in the time zone you ask for.

Hotels' reservation pages (`/reservation/...`) are never measured.

### Checks on the ad parameters

- Letters, digits, `.`, `_` and `-` only; at most 64 characters; stored in lower case. Values with
  spaces, `@`, `/`, braces, etc. become `other`: that drops e-mail addresses, phone numbers, URLs,
  free text and unfilled `{{…}}` macros.
- From a Meta source, campaign, ad set and ad must be **numeric ids** (5–25 digits). Meta's ids are
  18 digits, longer than a JavaScript number holds exactly, so they are strings everywhere: in the
  browser, in storage, in JSON and in CSV.
- Campaign and ad *names* (`{{campaign.name}}`) are deliberately not supported for Meta: they are
  free text typed in Ads Manager. Use the ids, as the Meta URL template below does.
- `none`, `other` and `overflow` can't be sent as values (they become `other`).

### Traffic sources

Checked in this order. Facebook, Instagram, Messenger and Audience Network are always separate.

| Source | Rule |
|---|---|
| `google_ads` | `gclid`, `gbraid` or `wbraid` in the URL, or `utm_source=google` with a paid `utm_medium` (cpc, ppc, paid…) |
| `organic_social` (tagged) | a Meta `utm_source` with a non-paid `utm_medium`, e.g. `utm_source=facebook&utm_medium=social` |
| `facebook` | `utm_source` `fb` / `facebook`; or `fbclid` with no `utm_source` and a facebook.com referrer |
| `instagram` | `utm_source` `ig` / `instagram`; or `fbclid` with no `utm_source` and an instagram.com referrer |
| `messenger` | `utm_source` `msg` / `messenger`; or `fbclid` with no `utm_source` and a messenger.com referrer |
| `audience_network` | `utm_source` `an` / `audience_network` |
| `meta_unknown` | `utm_source` `th` (Threads), `meta`; or `fbclid` with no other hint |
| `other_paid` | any other `utm_source` with a paid `utm_medium` (e.g. TikTok or Bing ads) |
| `organic_search` | a search engine `utm_source` with no medium or `organic`; or a search engine referrer (Google, Bing, DuckDuckGo …) |
| `organic_social` | a social `utm_source` or `utm_medium=social`; or a social network referrer |
| `referral` | a tagged non-paid link (e.g. `utm_medium=email`); or any other website's referrer |
| `unknown` | a `utm_source` we don't recognise, with no medium |
| `internal` | referrer on zleeperglobal.com (e.g. the landing page's sign-up button, which loads a new page) |
| `direct` | no referrer and no tags |

`fbclid` and `gclid` only count as present or not present; the browser never sends their values.
Meta uses the same `fbclid` for every platform, and its in-app browsers usually drop the referrer,
so the split between platforms depends on **the ad URLs carrying `utm_source`**. Set this in Ads
Manager (ad → Tracking → URL parameters) on every ad:

```
utm_source={{site_source_name}}&utm_medium=paid_social&utm_campaign={{campaign.id}}&utm_content={{ad.id}}&utm_term={{adset.id}}&placement={{placement}}
```

New campaigns, ad sets, ads and placements show up in the report on their own.

## What is kept, and what isn't

Kept: one Redis hash per UTC hour (`consent-stats:h:YYYY-MM-DDTHH`) of `labels → count`, plus a
small counter per UTC day of new label combinations (`consent-stats:new:YYYY-MM-DD`, kept 2 days).
Hours are deleted automatically after 400 days (`CONSENT_STATS_KEEP_DAYS`).

Not kept or sent: IP address, user agent, cookies (the request is sent with
`credentials: 'omit'`), click ids, full URLs or referrers, free text that fails the
checks, or any id that ties two events, visits or people together.
Campaign, ad set and ad ids identify *our ads*, not visitors. The browser stores nothing:
no cookie, no local or session storage. The endpoint logs nothing about a request; only storage
errors are logged, as a short message.

### Limits and abuse

The endpoint is public (the browser posts to it), so anyone could post made-up values. What keeps
that in check:

- **Cap on new combinations:** at most `CONSENT_STATS_MAX_NEW_PER_DAY` (default 10,000) new label
  combinations per UTC day. An event whose combination already exists always counts. Past the cap,
  a new combination is still counted, with medium, campaign, ad set, ad and placement set to
  `overflow`, so source, page and the totals stay right. One atomic Redis script decides this, so
  storage stays bounded whatever is posted. The report shows `overflow_events`: above zero means
  the cap was reached (raise it, or look for abuse).
- **Strict checks** on every label (above), and numeric ids only for Meta.
- **Rate:** at most 1,200 events per minute per server instance. There is no per-visitor limit,
  because that would need the IP.
- **Own origin only** (the existing Origin check for all `/api` posts), and only hosts in
  `CONSENT_STATS_HOSTS` count (default in production: `zleeperglobal.com`, `www.zleeperglobal.com`),
  so Vercel preview deployments and local tests don't mix in.
- **Bots and tests:** user agents that look like crawlers or automation (bot, crawl, headless,
  Lighthouse, Playwright, Selenium…) aren't counted; the browser doesn't send anything when
  `navigator.webdriver` is set (automated browsers) or when the URL has `?zl_test=1` (for the
  team's own test visits; nothing is saved, so add it to each test link).

Size: each combination is one hash field of about 100–150 bytes. Realistic traffic uses a few
hundred combinations a day. At the default cap the worst case is about 1.5 MB a day; check the
Upstash plan's storage if the cap is raised. Storage grows with the number of *different*
combinations, not with traffic: a million visits on one ad is still one counter per event type.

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
  "https://zleeperglobal.com/api/consent-stats?from=2027-01-01&to=2027-01-31&groupBy=placement&source=facebook&campaign=120212345678901234&adset=120212345678909999"
```

That is Facebook › campaign › ad set, split by placement. Add `&format=csv` for a CSV file
(`-o report.csv`).

| Parameter | Default | |
|---|---|---|
| `from`, `to` | last 30 days | local dates in `tz`, `YYYY-MM-DD`, at most 400 days |
| `tz` | `CONSENT_STATS_TIMEZONE`, else `Asia/Makassar` (WITA) | any IANA zone, e.g. `Asia/Jakarta`, `Australia/Sydney`, `UTC` |
| `groupBy` | `source` | any of `date`, `source`, `medium`, `campaign`, `adset`, `ad`, `placement`, `page`, `consent_at_load` (comma-separated, each once; empty for totals only) |
| `source`, `medium`, `campaign`, `adset`, `ad`, `placement`, `page`, `consent_at_load` | all | filters, comma-separated values; several filters are combined (AND) |
| `format` | JSON | `csv`: one line per row, then a `TOTAL` line |

Each row (and `total`) has:

| Field | Meaning |
|---|---|
| `page_loads` | full page loads |
| `loads_consent_granted` / `loads_consent_denied` | page loads by returning visitors who had already accepted / rejected |
| `loads_no_choice_yet` | page loads with no saved choice |
| `banners_new` | banner impressions for visitors with no saved choice |
| `accepted_new`, `rejected_new` | answers to those banners |
| `acceptance_rate`, `rejection_rate` | share of `banners_new` (0–1; `null` when there were none). Returning visitors and "Cookie settings" are left out |
| `no_choice_new_est`, `no_choice_rate_est` | new banners with no answer **on that page load** |
| `settings_opened`, `accepted_in_settings`, `rejected_in_settings` | later changes from "Cookie settings" |
| `ad_consent_share_of_loads_est` | (loads already granted + accepted new) / page loads: roughly how much of this traffic Meta and Google can measure |

The JSON also has `timezone`, `filter` (the filters used), `overflow_events`, `collecting` (is
`CONSENT_STATS` on) and `storage` (`redis`, or `memory` in local development). Without
`CONSENT_STATS_ADMIN_TOKEN` (32+ characters) the report answers 404. After 30 wrong tokens in 15
minutes it answers 429 for everyone for a while.

Time zones: counters are per UTC hour, so any zone with whole-hour offsets gives exact days.
Zones with half-hour offsets (Adelaide, Darwin, India) are off by up to 30 minutes at each end of
a day. A report over 400 days reads 9,600 hours in batches of 480; shorter ranges read less.

### Reading the numbers

- They count **page loads, not people**. A visitor who reloads three times without answering adds
  three banners and three "no choice".
- A banner answered on a **later** page load counts as "no choice" on the first page and as an
  answer on the second. On the Bali landing page the sign-up button opens a new page, so a visitor
  who ignores the banner there and accepts on /sign-up shows up as `facebook` no choice +
  `internal` accepted. For ad sources, read the no-choice rate as an upper bound and the
  acceptance rate as a lower bound; look at `page=switch_id` with `source=internal` next to it.
- Some ad blockers block requests to `/api/consent-stats`; those visitors aren't counted at all.
- Rates per ad or placement get noisy with small numbers; look at rates once a row has a few
  hundred banners.

## Setup

Vercel project → Settings → Environment Variables (Production), then redeploy:

| Variable | |
|---|---|
| `VITE_CONSENT_STATS=on` | **build time:** the browser sends events |
| `CONSENT_STATS=on` | the server counts them (off: answers 204 and keeps nothing) |
| `KV_REST_API_URL`, `KV_REST_API_TOKEN` | Upstash Redis (Vercel → Storage / Marketplace → Upstash Redis sets these); `UPSTASH_REDIS_REST_URL` / `_TOKEN` also work |
| `CONSENT_STATS_ADMIN_TOKEN` | 32+ random characters (`openssl rand -hex 32`), for the report |
| `CONSENT_STATS_TIMEZONE` | optional: the report's default time zone (default `Asia/Makassar`) |
| `CONSENT_STATS_HOSTS` | optional: hosts whose events count (default in production `zleeperglobal.com,www.zleeperglobal.com`; outside production all) |
| `CONSENT_STATS_MAX_NEW_PER_DAY` | optional: cap on new label combinations per UTC day (default 10000) |
| `CONSENT_STATS_KEEP_DAYS` | optional: days an hour's counters are kept (default 400) |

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
  nothing stored on the device). Campaign-, ad- and placement-level measurement of our own advertising is a grey area,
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
  visitors accept or reject advertising cookies, per page and per ad campaign, ad and placement."* The same page
  currently says usage statistics come from Vercel Web Analytics only.

**Existing issue, found during this review and still open:** the Bali landing page's sign-up
buttons (`rememberSource()` in `src/switch/track.ts`) save `utm_source`, `utm_medium`,
`utm_campaign`, `utm_term` and `gclid` in local storage for 30 days **without checking consent**,
for sign-up attribution. Under the same ePrivacy rule, that is non-essential storage and needs
consent (or should drop `gclid`). It is unchanged, on purpose, so Google Ads attribution keeps
working until it is decided. The fields added for Meta (ad id, placement, platform) are saved only
with advertising consent. The values are now checked before they are saved.

## Sign-ups, registrations and trials

The full plan for the customer acquisition dashboard is in
[acquisition-analytics.md](acquisition-analytics.md). In short:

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
