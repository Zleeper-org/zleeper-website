# Tracking: /alternatif-channel-manager-hotel

Indonesian landing page for hotels switching channel manager. Code: `src/switch/`
(entry `alternatif-channel-manager-hotel/index.html`, words in `src/switch/copy.ts`).

Every event is pushed to `window.dataLayer` (for Google Tag Manager / GA4 / Google Ads) and,
where noted, sent to the Meta Pixel as a browser custom event. Names live in
`FUNNEL_EVENTS` (`src/switch/track.ts`).

| Funnel step | Event | Where it fires | Meta Pixel |
|---|---|---|---|
| Page view | (pixel PageView + ViewContent) | landing page HTML | yes |
| Pricing calculator used | `lp_calculator_used` (`field`) | first change in the calculator | `CalculatorUsed` |
| Demo engagement | `lp_demo_engaged` (`action`; `five_actions` after 5) | interactive demo | `DemoEngaged` |
| Sign-up started | `lp_cta_click` (`placement`) | any "Coba Gratis 14 Hari" button | `StartSignup` |
| Migration help requested | `lp_migration_help` (`placement`) | "Email tim kami" in the switching guide (opens a prefilled email to support@) | `MigrationHelp` (custom) |
| Question before trying | `lp_ask_team` (`placement`) | "Belum yakin? Tanya tim kami dulu" in the hero and final CTA (prefilled email to support@) | `AskTeam` (custom) |
| Zleepi opened | `lp_zleepi_opened` | Zleepi helper | `ZleepiOpened` |
| Zleepi question asked | `lp_zleepi_question` (`question`, `n`) | Zleepi helper | no |
| FAQ opened | `lp_faq_opened` (`question`) | FAQ items | no |
| Video sound turned on | `lp_video_unmuted` (`video`) | "Nyalakan suara" on the hero video (once per page view) | `VideoUnmuted` (custom) |
| Account registered | `sign_up` (`lp_source`, ad parameters, gclid) | `/sign-up/success` | existing `CompleteRegistration` |
| Property set up | `property_setup` | **CRS, not wired yet** | |
| Trial started (card added) | `trial_started` | **CRS / API, not wired yet** | |
| OTA connected | `ota_connected` | **CRS / API, not wired yet** | |
| Paid subscription | `subscription_paid` | **API (Stripe invoice.paid, amount > 0), not wired yet** | |

Attribution: CTAs save `zleeper_lp_source` in localStorage (page, time, the ad parameters below,
gclid; kept 30 days) and link to `/sign-up?ref=alternatif-channel-manager-hotel`. The steps after sign-up run on
crs.zleeperglobal.com, a different origin, so they need the source passed on (e.g. stored with
the user at sign-up) or server-side events (Meta CAPI / Google Ads offline conversions) from the API.

## Ad parameters

Meta Ads add these URL parameters to every ad:

```
utm_source={{site_source_name}}&utm_medium=paid_social&utm_campaign={{campaign.id}}&utm_content={{ad.id}}&utm_term={{adset.id}}&placement={{placement}}
```

`src/tracking/adParams.ts` reads and checks them (no side effects, so other code can reuse it):

| URL parameter | Saved / sent as | Meaning | Check |
|---|---|---|---|
| `utm_source` | `utm_source` + `ad_platform` | Platform: `fb` Facebook, `ig` Instagram, `an` Audience Network, `msg` Messenger | lower case, `a-z 0-9 . _ -`, ≤ 64 |
| `utm_medium` | `utm_medium` | `paid_social` | same |
| `utm_campaign` | `utm_campaign` | Meta campaign id | `A-Z a-z 0-9 . _ -`, ≤ 100, **kept as a string** |
| `utm_content` | `utm_content` | Meta ad id | same |
| `utm_term` | `utm_term` | Meta ad set id | same |
| `placement` | `ad_placement` | Meta placement, e.g. `facebook_mobile_feed` | lower case, `a-z 0-9 . _ -`, ≤ 64 |

- Meta's ids (18 digits) are too long for a JavaScript number, so they are never converted.
- Missing, empty or failing values are left out. That includes e-mail addresses, phone numbers,
  URLs, and unfilled `{{…}}` macros.
- Meta's placement is renamed `ad_placement` because the events already use `placement` for the
  button that was clicked.
- `fbclid` is never read or saved. `gclid` is saved as before, for Google Ads.
- The `sign_up` event (`/sign-up/success`) sends the saved parameters to the dataLayer / gtag.
  It fires once per sign-up (a flag is saved before sending), so re-renders and refreshes don't
  count it twice. Consent handling for dataLayer, gtag and the Meta Pixel is unchanged.

Tests: `npm test` (`tests/adParams.test.ts`, `tests/track.test.ts`).

No GTM container is installed yet: add the GTM snippet to the page's `<head>` and map these
events to Google Ads conversions there.
