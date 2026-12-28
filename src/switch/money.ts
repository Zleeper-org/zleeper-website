// Rupiah prices for the Bali landing page (this page only; the rest of the site shows USD).
// Billing itself stays in USD (Stripe), so the page converts at one fixed rate and says so.
import { PRICES } from '../data/pricing';

/** Fixed rate used to show USD prices in Rupiah on this page. */
export const USD_TO_IDR = 18500;

/** Rupiah amount, rounded down to the thousand: 277500 → "Rp277rb", 1202500 → "Rp1.202.000". */
export const rp = (idr: number) => {
  const k = Math.floor(idr / 1000);
  return k < 1000 ? `Rp${k}rb` : `Rp${(k * 1000).toLocaleString('id-ID')}`;
};

/** A USD price in Rupiah at the fixed rate, rounded down to the thousand. */
export const idrFromUsd = (usd: number) => Math.floor((usd * USD_TO_IDR) / 1000) * 1000;

/** A USD price shown in Rupiah at the fixed rate. */
export const rpFromUsd = (usd: number) => rp(idrFromUsd(usd));

/** Page prices in Rupiah, e.g. P.villaBase = "Rp277rb". */
export const P = {
  villaBase: rpFromUsd(PRICES.villa.base),
  villaExtra: rpFromUsd(PRICES.villa.extra),
  hotelBase: rpFromUsd(PRICES.hotel.base),
  hotelExtra: rpFromUsd(PRICES.hotel.extra),
};
