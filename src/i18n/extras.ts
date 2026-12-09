// Fills sections of translations.ts that some languages were missing
// (FAQ answers, case studies, reviews, pricing details). Existing text wins.
// Imported by translations.ts, so this file and the language files must only
// import types from there.
import type { Translations } from '../utils/translations';
import * as id from './id';
import * as vi from './vi';
import * as zh from './zh';
import * as es from './es';
import * as fr from './fr';
import * as de from './de';
import * as ja from './ja';

export interface TranslationExtra {
  pricing?: Partial<Translations['pricing']>;
  faq?: { items?: Array<{ question: string; answer: string }> };
  caseStudies?: {
    unitsLabel?: string;
    items?: Array<{ type: string; location: string; statLabel: string; quote: string; role: string; before: string; after: string }>;
  };
  testimonials?: { reviews?: Array<{ quote: string; tag: string }> };
}

const EXTRAS: Record<string, TranslationExtra> = {
  id: id.extra,
  vi: vi.extra,
  'zh-CN': zh.extra,
  es: es.extra,
  fr: fr.extra,
  de: de.extra,
  ja: ja.extra,
};

export function applyExtras(all: Record<string, Translations>) {
  const base = all.en;
  for (const [lang, extra] of Object.entries(EXTRAS)) {
    const tr = all[lang];
    if (!tr || !extra) continue;
    const fill = (target: any, src: any) => {
      for (const k of Object.keys(src || {})) if (target[k] === undefined) target[k] = src[k];
    };
    if (extra.pricing) fill(tr.pricing, extra.pricing);
    if (extra.faq) fill(tr.faq, extra.faq);
    if (extra.caseStudies) {
      const { items, ...rest } = extra.caseStudies;
      fill(tr.caseStudies, rest);
      if (items && !tr.caseStudies.items && base.caseStudies.items) {
        tr.caseStudies.items = base.caseStudies.items.map((orig, i) => ({ ...orig, ...(items[i] || {}) }));
      }
    }
    if (extra.testimonials?.reviews && !tr.testimonials.reviews && base.testimonials.reviews) {
      const r = extra.testimonials.reviews;
      tr.testimonials.reviews = base.testimonials.reviews.map((orig, i) => ({ ...orig, ...(r[i] || {}) }));
    }
  }
}
