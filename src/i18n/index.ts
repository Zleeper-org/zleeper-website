import { useLanguage } from '../context/LanguageContext';
import { site as en, SiteCopy } from './en';
import * as id from './id';
import * as vi from './vi';
import * as zh from './zh';
import * as es from './es';
import * as fr from './fr';
import * as de from './de';
import * as ja from './ja';

export type { SiteCopy };

const SITES: Record<string, SiteCopy> = {
  en,
  id: id.site,
  vi: vi.site,
  'zh-CN': zh.site,
  es: es.site,
  fr: fr.site,
  de: de.site,
  ja: ja.site,
};

const LOCALES: Record<string, string> = {
  en: 'en-US',
  id: 'id-ID',
  vi: 'vi-VN',
  'zh-CN': 'zh-CN',
  es: 'es-ES',
  fr: 'fr-FR',
  de: 'de-DE',
  ja: 'ja-JP',
};

export function useSiteCopy(): SiteCopy {
  const { currentLang } = useLanguage();
  return SITES[currentLang] || SITES[currentLang.split('-')[0]] || en;
}

export function useLocale(): string {
  const { currentLang } = useLanguage();
  return LOCALES[currentLang] || 'en-US';
}
