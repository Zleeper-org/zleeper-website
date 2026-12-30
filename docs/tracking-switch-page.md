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
| Account registered | `sign_up` (`lp_source`, UTM / gclid) | `/sign-up/success` | existing `CompleteRegistration` |
| Property set up | `property_setup` | **CRS, not wired yet** | |
| Trial started (card added) | `trial_started` | **CRS / API, not wired yet** | |
| OTA connected | `ota_connected` | **CRS / API, not wired yet** | |
| Paid subscription | `subscription_paid` | **API (Stripe invoice.paid, amount > 0), not wired yet** | |

Attribution: CTAs save `zleeper_lp_source` in localStorage (page, time, utm_*, gclid; kept 30
days) and link to `/sign-up?ref=alternatif-channel-manager-hotel`. The steps after sign-up run on
crs.zleeperglobal.com, a different origin, so they need the source passed on (e.g. stored with
the user at sign-up) or server-side events (Meta CAPI / Google Ads offline conversions) from the API.

No GTM container is installed yet: add the GTM snippet to the page's `<head>` and map these
events to Google Ads conversions there.
