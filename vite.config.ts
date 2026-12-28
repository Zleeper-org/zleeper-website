import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import {defineConfig, type Plugin} from 'vite';
import {FAQ, HERO, META} from './src/switch/copy';
import {PRICES} from './src/data/pricing';
import {P} from './src/switch/money';

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/**
 * Fills the switch landing page's <head> from src/switch/copy.ts, so the title, description
 * and FAQ structured data are in the HTML itself (visible to search engines without JS)
 * and never drift from the words on the page.
 */
function switchPageHead(): Plugin {
  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: FAQ.items.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: {'@type': 'Answer', text: f.a},
      })),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'SoftwareApplication',
      name: 'Zleeper',
      applicationCategory: 'BusinessApplication',
      operatingSystem: 'Web',
      url: META.url,
      description: META.description,
      inLanguage: 'id',
      publisher: {
        '@type': 'Organization',
        name: 'Zleeper',
        legalName: 'PT Zleeper Global Teknologi',
        foundingDate: '2020',
        url: 'https://zleeperglobal.com',
        areaServed: ['ID', 'AU', 'VN'],
      },
      offers: {
        '@type': 'Offer',
        // Billing is in USD, so the offer stays in USD; the page shows Rupiah at a fixed rate.
        price: String(PRICES.villa.base),
        priceCurrency: 'USD',
        description: `Villa: ${P.villaBase}/bulan untuk 1–${PRICES.villa.baseRooms} unit. Hotel: ${P.hotelBase}/bulan untuk 1–${PRICES.hotel.baseRooms} kamar, +${P.hotelExtra} per kamar berikutnya. Gratis 14 hari.`,
      },
    },
  ];
  // Shown until the app loads (and to crawlers that don't run JavaScript).
  const shell = `<div style="max-width:1180px;margin:0 auto;padding:120px 24px 40px;font-family:Inter,system-ui,sans-serif;color:#0a1f44">
      <h1 style="font-size:40px;line-height:1.1;font-weight:800;margin:0">${esc(HERO.h1a)} ${esc(HERO.h1b)}</h1>
      <p style="font-size:18px;max-width:600px;opacity:.75">${esc(HERO.sub)}</p>
    </div>`;
  return {
    name: 'switch-page-head',
    transformIndexHtml(html) {
      if (!html.includes('<!--LP_JSONLD-->')) return html;
      return html
        .replace(/%LP_TITLE%/g, esc(META.title))
        .replace(/%LP_DESCRIPTION%/g, esc(META.description))
        .replace(/%LP_URL%/g, META.url)
        .replace('<!--LP_JSONLD-->', `<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, '\\u003c')}</script>`)
        .replace('<div id="root"></div>', `<div id="root">${shell}</div>`);
    },
  };
}

export default defineConfig(() => {
  return {
    plugins: [react(), tailwindcss(), switchPageHead()],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    build: {
      rollupOptions: {
        input: {
          main: path.resolve(__dirname, 'index.html'),
          // /alternatif-channel-manager-hotel: Indonesian landing page for hotels switching channel manager.
          switch: path.resolve(__dirname, 'alternatif-channel-manager-hotel/index.html'),
        },
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify: file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
