// Meta Pixel & Conversions API (CAPI) Tracking Utility
// Supports standard Meta Pixel browser tracking and Server-side Conversions API (CAPI) deduplicated events
// Both run only after the visitor accepts advertising cookies (src/consent).
import { hasAdConsent, isGuestPage, onConsentChange } from '../consent/consent';

declare global {
  interface Window {
    fbq?: any;
    _fbq?: any;
  }
}

export interface MetaEventUserData {
  email?: string;
  phone?: string;
  fullName?: string;
  location?: string;
}

export interface MetaEventPayload {
  eventName: string; // e.g. 'Lead', 'CompleteRegistration', 'PageView', 'Contact'
  isCustomEvent?: boolean;
  eventId?: string; // Unique deduplication ID shared between Pixel & CAPI
  eventSourceUrl?: string;
  userData?: MetaEventUserData;
  customData?: Record<string, any>;
}

// Get or save Pixel settings from LocalStorage or runtime config
export const getMetaConfig = () => {
  try {
    const storedPixelId = localStorage.getItem('zleeper_meta_pixel_id');
    const storedEnabled = localStorage.getItem('zleeper_meta_enabled');

    return {
      pixelId: storedPixelId || (import.meta as any).env?.VITE_META_PIXEL_ID || '2044827603064083', // User configured Pixel ID
      enabled: storedEnabled !== 'false', // Enabled by default
    };
  } catch {
    return {
      pixelId: '2044827603064083',
      enabled: true,
    };
  }
};

export const saveMetaConfig = (config: {
  pixelId?: string;
  enabled?: boolean;
}) => {
  try {
    if (config.pixelId !== undefined) localStorage.setItem('zleeper_meta_pixel_id', config.pixelId);
    if (config.enabled !== undefined) localStorage.setItem('zleeper_meta_enabled', String(config.enabled));
  } catch (e) {
    console.error('Failed to save Meta Ads configuration:', e);
  }
};

let pixelInitialized = false;

// Initialize Meta Pixel Script in DOM
export const initMetaPixel = (customPixelId?: string) => {
  const config = getMetaConfig();
  const pixelId = customPixelId || config.pixelId;

  if (!config.enabled || !pixelId || !hasAdConsent() || isGuestPage()) return;

  if (pixelInitialized && window.fbq) {
    return;
  }

  /* eslint-disable */
  (function (f: any, b: any, e: any, v: any, n?: any, t?: any, s?: any) {
    if (f.fbq) return;
    n = f.fbq = function () {
      n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments);
    };
    if (!f._fbq) f._fbq = n;
    n.push = n;
    n.loaded = !0;
    n.version = '2.0';
    n.queue = [];
    t = b.createElement(e);
    t.async = !0;
    t.src = v;
    s = b.getElementsByTagName(e)[0];
    s.parentNode.insertBefore(t, s);
  })(window, document, 'script', 'https://connect.facebook.net/en_US/fbevents.js');
  /* eslint-enable */

  if (window.fbq) {
    window.fbq('init', pixelId);
    window.fbq('track', 'PageView');
    pixelInitialized = true;
    console.log(`[Meta Pixel] Initialized Pixel ID: ${pixelId}`);
  }
};

/**
 * Loads the Pixel now if the visitor has accepted advertising cookies, or as soon as they do.
 * onLoad runs once after it loads (e.g. a page's own ViewContent event).
 */
export const startMetaPixelWithConsent = (onLoad?: () => void) => {
  const start = () => {
    if (pixelInitialized) return;
    initMetaPixel();
    if (pixelInitialized) onLoad?.();
  };
  start();
  return onConsentChange((consent) => consent === 'granted' && start());
};

// Fire Meta Pixel Event (Browser Client) + CAPI (Server-Side)
export const trackMetaEvent = async (payload: MetaEventPayload) => {
  const config = getMetaConfig();
  // No consent to advertising cookies: send Meta nothing, from the browser or the server.
  if (!config.enabled || !hasAdConsent()) return;

  // A page can fire an event before App has loaded the Pixel: React runs a child's effects
  // (e.g. the sign-up success page) before its parent's. Load it now so the event isn't lost;
  // fbq queues it until the script arrives.
  if (!window.fbq) initMetaPixel();

  const eventId = payload.eventId || `evt_${Date.now()}_${Math.random().toString(36).substring(2, 9)}`;
  const eventSourceUrl = payload.eventSourceUrl || window.location.href;

  // 1. Browser Meta Pixel Tracking
  if (window.fbq) {
    const options: Record<string, any> = { eventID: eventId };
    const trackData = {
      ...(payload.customData || {}),
      event_source_url: eventSourceUrl,
    };

    if (payload.isCustomEvent) {
      window.fbq('trackCustom', payload.eventName, trackData, options);
      console.log(`[Meta Pixel Client] Track Custom Event: ${payload.eventName}`, { trackData, options });
    } else {
      window.fbq('track', payload.eventName, trackData, options);
      console.log(`[Meta Pixel Client] Track Standard Event: ${payload.eventName}`, { trackData, options });
    }
  }

  // 2. Server-side Meta Conversions API (CAPI) Dispatch
  try {
    const response = await fetch('/api/meta-capi', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        eventName: payload.eventName,
        isCustomEvent: payload.isCustomEvent || false,
        eventId,
        eventSourceUrl,
        userData: payload.userData,
        customData: payload.customData,
      }),
    });

    const result = await response.json();
    console.log('[Meta CAPI Server Response]:', result);
    return { eventId, capiResult: result };
  } catch (err) {
    console.warn('[Meta CAPI Client Dispatch Error]:', err);
    return { eventId, capiResult: null };
  }
};

// Convenience helper specifically for Form Submissions & Leads
export const trackDemoLeadEvent = async (details: {
  name: string;
  email: string;
  phone?: string;
  location?: string;
  propertyType?: string;
}) => {
  const eventId = `lead_demo_${Date.now()}_${Math.random().toString(36).substring(2, 8)}`;

  // Track Standard Meta 'Lead' Event
  const leadResult = await trackMetaEvent({
    eventName: 'Lead',
    eventId,
    userData: {
      email: details.email,
      phone: details.phone,
      fullName: details.name,
      location: details.location,
    },
    customData: {
      content_name: 'Demo Request Form Submission',
      content_category: details.propertyType || 'Hospitality Software',
      value: 0,
      currency: 'USD',
      lead_type: 'Demo Request',
      status: 'submitted',
    },
  });

  // Track Custom Event 'DemoFormSubmitted'
  await trackMetaEvent({
    eventName: 'DemoFormSubmitted',
    isCustomEvent: true,
    eventId: `${eventId}_custom`,
    userData: {
      email: details.email,
      fullName: details.name,
    },
    customData: {
      property_type: details.propertyType,
      location: details.location,
    },
  });

  return leadResult;
};

// CompleteRegistration: a new free account (sign-up success page)
export const trackRegistrationEvent = async (details: {
  propertyName: string;
  email: string;
  phone?: string;
  location?: string;
  planName?: string;
}) => {
  const eventId = `reg_${Date.now()}_${Math.random().toString(36).substring(2, 8)}`;

  return await trackMetaEvent({
    eventName: 'CompleteRegistration',
    eventId,
    userData: {
      email: details.email,
      phone: details.phone,
      fullName: details.propertyName,
      location: details.location,
    },
    // A free Zleeper account (the CRS is free). No value: money comes later, with the
    // subscription (StartTrial / Subscribe, sent by the CRS and the API).
    customData: {
      content_name: 'Free account sign-up',
      status: 'completed',
      plan_name: details.planName || 'Free account',
    },
  });
};
