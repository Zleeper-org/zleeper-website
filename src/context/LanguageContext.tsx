import React, { createContext, useContext, useState, useEffect } from 'react';
import { detectUserLanguage, applyGoogleTranslateLanguage, SUPPORTED_LANGUAGES } from '../utils/locationLanguage';
import { getTranslation, Translations } from '../utils/translations';

interface LanguageContextType {
  currentLang: string;
  setLanguage: (langCode: string) => void;
  t: Translations;
  countryName?: string;
  isDetecting: boolean;
  isEditorOpen: boolean;
  openEditor: () => void;
  closeEditor: () => void;
  updateTranslation: (section: string, key: string, value: string, subSection?: string) => void;
  resetTranslations: (langCode?: string) => void;
  overrides: Record<string, any>;
}

const LanguageContext = createContext<LanguageContextType>({
  currentLang: 'en',
  setLanguage: () => {},
  t: getTranslation('en'),
  isDetecting: true,
  isEditorOpen: false,
  openEditor: () => {},
  closeEditor: () => {},
  updateTranslation: () => {},
  resetTranslations: () => {},
  overrides: {},
});

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentLang, setCurrentLang] = useState<string>('en');
  const [countryName, setCountryName] = useState<string | undefined>(undefined);
  const [isDetecting, setIsDetecting] = useState<boolean>(true);
  const [isEditorOpen, setIsEditorOpen] = useState<boolean>(false);
  const [overrides, setOverrides] = useState<Record<string, any>>(() => {
    try {
      const saved = localStorage.getItem('zleeper_custom_translations');
      if (saved) {
        const parsed = JSON.parse(saved);
        // Clear any stale custom overrides for 'en', 'id', 'vi', and 'zh-CN' so built-in translations are used
        delete parsed['en'];
        delete parsed['id'];
        delete parsed['vi'];
        delete parsed['zh-CN'];
        localStorage.setItem('zleeper_custom_translations', JSON.stringify(parsed));
        return parsed;
      }
      return {};
    } catch {
      return {};
    }
  });

  useEffect(() => {
    // Detect location & initial language
    detectUserLanguage().then((res) => {
      setCurrentLang(res.lang);
      if (res.countryName) {
        setCountryName(res.countryName);
      }
      setIsDetecting(false);

      if (res.lang !== 'en') {
        applyGoogleTranslateLanguage(res.lang);
      }
    });

    // Listen to custom language change events
    const handleLangChangeEvent = (e: Event) => {
      const customEvt = e as CustomEvent<string>;
      if (customEvt.detail) {
        setCurrentLang(customEvt.detail);
      }
    };

    window.addEventListener('zleeper_lang_change', handleLangChangeEvent);
    return () => {
      window.removeEventListener('zleeper_lang_change', handleLangChangeEvent);
    };
  }, []);

  const setLanguage = (langCode: string) => {
    setCurrentLang(langCode);
    localStorage.setItem('zleeper_language', langCode);
    applyGoogleTranslateLanguage(langCode);
  };

  const updateTranslation = (section: string, key: string, value: string, subSection?: string) => {
    setOverrides((prev) => {
      const next = { ...prev };
      if (!next[currentLang]) {
        next[currentLang] = {};
      }
      if (subSection) {
        if (!next[currentLang][section] || typeof next[currentLang][section] !== 'object') {
          next[currentLang][section] = {};
        }
        if (!next[currentLang][section][subSection] || typeof next[currentLang][section][subSection] !== 'object') {
          next[currentLang][section][subSection] = {};
        }
        next[currentLang][section][subSection][key] = value;
      } else {
        if (!next[currentLang][section] || typeof next[currentLang][section] !== 'object') {
          next[currentLang][section] = {};
        }
        next[currentLang][section][key] = value;
      }
      try {
        localStorage.setItem('zleeper_custom_translations', JSON.stringify(next));
      } catch (err) {
        console.error('Failed to save translations', err);
      }
      return next;
    });
  };

  const resetTranslations = (langCode?: string) => {
    const targetLang = langCode || currentLang;
    setOverrides((prev) => {
      const next = { ...prev };
      delete next[targetLang];
      try {
        localStorage.setItem('zleeper_custom_translations', JSON.stringify(next));
      } catch (err) {
        console.error('Failed to clear translations', err);
      }
      return next;
    });
  };

  const t = getTranslation(currentLang, overrides);

  return (
    <LanguageContext.Provider
      value={{
        currentLang,
        setLanguage,
        t,
        countryName,
        isDetecting,
        isEditorOpen,
        openEditor: () => setIsEditorOpen(true),
        closeEditor: () => setIsEditorOpen(false),
        updateTranslation,
        resetTranslations,
        overrides,
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => useContext(LanguageContext);
