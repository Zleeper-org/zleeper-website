<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://ai.google.dev/static/site-assets/images/share-ais-513315318.png" />
</div>

# Run and deploy your AI Studio app

This contains everything you need to run your app locally.

View your app in AI Studio: https://ai.studio/apps/ddef859b-d9f4-47f5-b164-4e05e6532731

## Run Locally

**Prerequisites:**  Node.js


1. Install dependencies:
   `npm install`
2. Set the `GEMINI_API_KEY` in [.env.local](.env.local) to your Gemini API key
3. Run the app:
   `npm run dev`

## Hotels' reservation pages

`/reservation/<slug>` is a hotel's own reservation page, published from the CRS. The code is in
`src/reservation/` (`ReservationPage.tsx` for the page, `logic.ts` for dates, prices and form checks,
`copy.ts` for the English and Bahasa Indonesia words, `api.ts` for the public API calls).

It needs the Zleeper API base URL at build time:

```bash
VITE_ZLEEPER_API_URL=https://<api-host>/zleeper_api npm run dev
```

For local development the API accepts `http://localhost:3000` and `http://localhost:5173`. See
`DEPLOY.md` for production.

