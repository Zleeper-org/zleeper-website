export interface Language {
  code: string;
  name: string;
  flag: string;
}

export const SUPPORTED_LANGUAGES: Language[] = [
  { code: 'en', name: 'English', flag: '🇺🇸' },
  { code: 'id', name: 'Bahasa Indonesia', flag: '🇮🇩' },
  { code: 'vi', name: 'Tiếng Việt', flag: '🇻🇳' },
  { code: 'zh-CN', name: '简体中文', flag: '🇨🇳' },
  { code: 'es', name: 'Español', flag: '🇪🇸' },
  { code: 'fr', name: 'Français', flag: '🇫🇷' },
  { code: 'de', name: 'Deutsch', flag: '🇩🇪' },
  { code: 'ja', name: '日本語', flag: '🇯🇵' },
  { code: 'zh-TW', name: '繁體中文', flag: '🇭🇰' },
  { code: 'pt', name: 'Português', flag: '🇧🇷' },
  { code: 'it', name: 'Italiano', flag: '🇮🇹' },
  { code: 'ko', name: '한국어', flag: '🇰🇷' },
  { code: 'ar', name: 'العربية', flag: '🇦🇪' },
  { code: 'nl', name: 'Nederlands', flag: '🇳🇱' },
  { code: 'ru', name: 'Русский', flag: '🇷🇺' },
  { code: 'th', name: 'ไทย', flag: '🇹🇭' },
];

const COUNTRY_TO_LANG: Record<string, string> = {
  ID: 'id',
  ES: 'es', MX: 'es', AR: 'es', CO: 'es', CL: 'es', PE: 'es', VE: 'es', EC: 'es', GT: 'es', CR: 'es', PA: 'es', DO: 'es',
  FR: 'fr', BE: 'fr',
  DE: 'de', AT: 'de',
  JP: 'ja',
  CN: 'zh-CN',
  TW: 'zh-TW', HK: 'zh-TW', MO: 'zh-TW',
  BR: 'pt', PT: 'pt',
  IT: 'it',
  KR: 'ko',
  AE: 'ar', SA: 'ar', EG: 'ar', QA: 'ar', KW: 'ar', BH: 'ar', OM: 'ar',
  NL: 'nl',
  RU: 'ru', BY: 'ru', KZ: 'ru',
  TH: 'th',
  VN: 'vi',
};

const LOCALE_TO_LANG: Record<string, string> = {
  id: 'id',
  es: 'es',
  fr: 'fr',
  de: 'de',
  ja: 'ja',
  zh: 'zh-CN',
  'zh-cn': 'zh-CN',
  'zh-tw': 'zh-TW',
  'zh-hk': 'zh-TW',
  pt: 'pt',
  it: 'it',
  ko: 'ko',
  ar: 'ar',
  nl: 'nl',
  ru: 'ru',
  th: 'th',
  vi: 'vi',
};

export interface DetectionResult {
  lang: string;
  countryName?: string;
  countryCode?: string;
  method: 'saved' | 'location' | 'browser' | 'fallback';
}

export async function detectUserLanguage(): Promise<DetectionResult> {
  // 1. Check local storage preference
  const savedLang = localStorage.getItem('zleeper_language');
  if (savedLang && SUPPORTED_LANGUAGES.some(l => l.code === savedLang)) {
    return { lang: savedLang, method: 'saved' };
  }

  // 2. Try location detection via IP Geolocation API with short timeout
  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 2000);

    const res = await fetch('https://ipapi.co/json/', { signal: controller.signal });
    clearTimeout(timeoutId);

    if (res.ok) {
      const data = await res.json();
      const countryCode = data.country_code?.toUpperCase();
      const countryName = data.country_name;

      if (countryCode && COUNTRY_TO_LANG[countryCode]) {
        const detectedLang = COUNTRY_TO_LANG[countryCode];
        return {
          lang: detectedLang,
          countryName,
          countryCode,
          method: 'location'
        };
      }
    }
  } catch (err) {
    // Ignore timeout / network errors and proceed to browser language detection
  }

  // 3. Try browser language detection
  const navLang = (navigator.language || (navigator.languages && navigator.languages[0]) || '').toLowerCase();
  
  if (navLang) {
    // Try exact match or prefix match (e.g., 'es-es' -> 'es', 'zh-cn' -> 'zh-CN')
    if (LOCALE_TO_LANG[navLang]) {
      return { lang: LOCALE_TO_LANG[navLang], method: 'browser' };
    }
    const prefix = navLang.split('-')[0];
    if (LOCALE_TO_LANG[prefix]) {
      return { lang: LOCALE_TO_LANG[prefix], method: 'browser' };
    }
  }

  // 4. Default fallback: English
  return { lang: 'en', method: 'fallback' };
}

export function applyGoogleTranslateLanguage(langCode: string) {
  // Clear any existing Google Translate cookies to disable auto translation
  try {
    const domain = window.location.hostname;
    document.cookie = 'googtrans=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;';
    document.cookie = `googtrans=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/; domain=${domain}`;
    
    // Remove any Google Translate DOM elements if present
    const frame = document.querySelector('.goog-te-banner-frame');
    if (frame) frame.remove();
    const combo = document.querySelector('.goog-te-combo');
    if (combo) combo.remove();
  } catch (e) {
    // ignore
  }

  // Notify React listeners for internal translation updates
  window.dispatchEvent(new CustomEvent('zleeper_lang_change', { detail: langCode }));
}
