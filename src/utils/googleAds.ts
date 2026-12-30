// Google Ads conversions (account AW-18661562239). The Google tag itself is set up in
// index.html (and the landing page's index.html); this only sends conversion events.

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

/** Sign-up: email added, verified, and a password created. Sent from /sign-up/success. */
export const GOOGLE_ADS_SIGN_UP = 'AW-18661562239/9RgNCPCPytYdEP-uw8JF';

export const sendGoogleAdsConversion = (sendTo: string, value = 1.0, currency = 'AUD') => {
  // No Google tag on this page (e.g. a hotel's /reservation/... page): send nothing.
  if (typeof window.gtag !== 'function') return;
  window.gtag('event', 'conversion', { send_to: sendTo, value, currency });
};
