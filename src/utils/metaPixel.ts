// Meta Pixel & Conversions API (CAPI) Tracking Utility
// Supports standard Meta Pixel browser tracking and Server-side Conversions API (CAPI) deduplicated events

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
    const storedCapiToken = localStorage.getItem('zleeper_meta_capi_token');
    const storedTestCode = localStorage.getItem('zleeper_meta_test_code');
    const storedEnabled = localStorage.getItem('zleeper_meta_enabled');

    return {
      pixelId: storedPixelId || (import.meta as any).env?.VITE_META_PIXEL_ID || '2044827603064083', // User configured Pixel ID
      capiToken: storedCapiToken || '',
      testEventCode: storedTestCode || '',
      enabled: storedEnabled !== 'false', // Enabled by default
    };
  } catch {
    return {
      pixelId: '2044827603064083',
      capiToken: '',
      testEventCode: '',
      enabled: true,
    };
  }
};

export const saveMetaConfig = (config: {
  pixelId?: string;
  capiToken?: string;
  testEventCode?: string;
  enabled?: boolean;
}) => {
  try {
    if (config.pixelId !== undefined) localStorage.setItem('zleeper_meta_pixel_id', config.pixelId);
    if (config.capiToken !== undefined) localStorage.setItem('zleeper_meta_capi_token', config.capiToken);
    if (config.testEventCode !== undefined) localStorage.setItem('zleeper_meta_test_code', config.testEventCode);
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

  if (!config.enabled || !pixelId) return;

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

// Fire Meta Pixel Event (Browser Client) + CAPI (Server-Side)
export const trackMetaEvent = async (payload: MetaEventPayload) => {
  const config = getMetaConfig();
  if (!config.enabled) return;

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
        pixelId: config.pixelId,
        capiToken: config.capiToken,
        testEventCode: config.testEventCode,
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

// Convenience helper for Free Trial / Registration Submissions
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
    customData: {
      content_name: 'Free Trial Registration',
      status: 'submitted',
      plan_name: details.planName || '14-Day Free Trial',
      value: details.planName?.includes('Vacation') ? 7 : 5,
      currency: 'USD',
    },
  });
};

// Convenience helper for Successful Payment & Trial Activation Page (/payment-success)
export const trackPaymentSuccessEvent = async (details: {
  propertyName?: string;
  rooms?: number | string;
  monthlyTotal?: number | string;
  currency?: string;
  email?: string;
  sessionId?: string;
}) => {
  const eventId = `sub_${Date.now()}_${Math.random().toString(36).substring(2, 8)}`;
  const value = Number(details.monthlyTotal) || ((Number(details.rooms) || 4) * 5);

  // 1. Track Meta Standard 'Subscribe' Event
  await trackMetaEvent({
    eventName: 'Subscribe',
    eventId,
    userData: {
      email: details.email,
      fullName: details.propertyName,
    },
    customData: {
      content_name: 'Zleeper Hospitality OS 14-Day Free Trial Subscription',
      currency: details.currency || 'USD',
      value: value,
      predicted_ltv: value * 12,
      property_name: details.propertyName || 'Hotel Property',
      rooms: details.rooms || 4,
      status: 'active_trial',
      session_id: details.sessionId,
    },
  });

  // 2. Track Meta Standard 'StartTrial' Event
  await trackMetaEvent({
    eventName: 'StartTrial',
    eventId: `${eventId}_start_trial`,
    userData: {
      email: details.email,
      fullName: details.propertyName,
    },
    customData: {
      content_name: 'Zleeper 14-Day Free Trial',
      currency: details.currency || 'USD',
      value: 0,
      property_name: details.propertyName || 'Hotel Property',
      rooms: details.rooms || 4,
    },
  });

  // 3. Track Custom Event 'PaymentSuccessActivated' for custom conversion rules
  await trackMetaEvent({
    eventName: 'PaymentSuccessActivated',
    isCustomEvent: true,
    eventId: `${eventId}_custom_activated`,
    userData: {
      email: details.email,
      fullName: details.propertyName,
    },
    customData: {
      property_name: details.propertyName || 'Hotel Property',
      rooms: details.rooms || 4,
      monthly_total: value,
      trial_days: 14,
    },
  });
};
