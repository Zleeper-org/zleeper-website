/// <reference types="vite/client" />
import React, { useEffect, useRef, useState } from 'react';
import { useLanguage } from '../context/LanguageContext';

// Long-form pages (blog articles, privacy policy, payment confirmation) are
// written as hand-built JSX in English. Instead of threading every sentence
// through props, this wrapper swaps each rendered English text node for its
// translation from src/i18n/pages/<lang>/<page>.json, keyed by the ids in
// src/i18n/pages/en/<page>.json (regenerate those with
// `node scripts/extract-page-text.cjs <page> <file>`).
// It watches for React updates (tabs, calculators, accordions) and translates
// new text as it appears, and restores English when the language changes back.

type Pair = Map<string, string>;
const loaders = import.meta.glob('./pages/*/*.json');
const cache = new Map<string, Promise<Pair | null>>();

function loadPair(lang: string, page: string): Promise<Pair | null> {
  const key = `${lang}/${page}`;
  if (!cache.has(key)) {
    const en = loaders[`./pages/en/${page}.json`];
    const tr = loaders[`./pages/${lang}/${page}.json`];
    cache.set(
      key,
      !en || !tr
        ? Promise.resolve(null)
        : Promise.all([en(), tr()]).then(([e, t]: any[]) => {
            const enDict: Record<string, string> = e.default || e;
            const trDict: Record<string, string> = t.default || t;
            const map: Pair = new Map();
            for (const id of Object.keys(enDict)) if (trDict[id]) map.set(enDict[id], trDict[id]);
            return map;
          }),
    );
  }
  return cache.get(key)!;
}

const NUM = /\d+(?:[.,]\d+)*/g;
function translate(text: string, map: Pair): string | null {
  const core = text.replace(/\s+/g, ' ').trim();
  if (!core || !/\p{L}/u.test(core)) return null;
  const lead = text.match(/^\s*/)![0] ? ' ' : '';
  const trail = text.match(/\s*$/)![0] ? ' ' : '';
  const exact = map.get(core);
  if (exact) return lead + exact + trail;
  // Text with numbers in it, e.g. "30 Rooms" matching "{0} Rooms".
  const nums: string[] = [];
  const pattern = core.replace(NUM, (m) => `{${nums.push(m) - 1}}`);
  const hit = nums.length ? map.get(pattern) : undefined;
  return hit ? lead + hit.replace(/\{(\d+)\}/g, (_, i) => nums[+i] ?? '') + trail : null;
}

const ATTRS = ['placeholder', 'title', 'alt', 'aria-label'];
const isIcon = (el: Element | null) => !!el?.closest('.material-symbols-outlined, script, style');

export const PageTranslate: React.FC<{ page: string; children: React.ReactNode }> = ({ page, children }) => {
  const { currentLang } = useLanguage();
  const ref = useRef<HTMLDivElement>(null);
  const [map, setMap] = useState<Pair | null>(null);

  useEffect(() => {
    let live = true;
    if (currentLang === 'en') setMap(null);
    else loadPair(currentLang, page).then((m) => live && setMap(m));
    return () => {
      live = false;
    };
  }, [currentLang, page]);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    // English originals and what we wrote, per text node / attribute.
    const original = new Map<Node, string>();
    const written = new Map<Node, string>();
    const attrOriginal = new Map<Element, Record<string, string>>();
    const docOriginal = { title: document.title, desc: document.querySelector('meta[name="description"]')?.getAttribute('content') || '' };

    const doText = (n: Text) => {
      if (isIcon(n.parentElement)) return;
      const value = n.nodeValue || '';
      if (written.get(n) === value) return;
      original.set(n, value);
      const out = map ? translate(value, map) : null;
      if (out !== null && out !== value) {
        written.set(n, out);
        n.nodeValue = out;
      } else written.delete(n);
    };
    const doAttrs = (el: Element) => {
      for (const a of ATTRS) {
        const v = el.getAttribute(a);
        if (v === null) continue;
        const rec = attrOriginal.get(el) || {};
        if (rec[`w:${a}`] === v) continue;
        rec[a] = v;
        const out = map ? translate(v, map) : null;
        if (out && out !== v) {
          rec[`w:${a}`] = out.trim();
          el.setAttribute(a, out.trim());
        }
        attrOriginal.set(el, rec);
      }
    };
    const walk = (node: Node) => {
      if (node.nodeType === Node.TEXT_NODE) return doText(node as Text);
      if (node.nodeType !== Node.ELEMENT_NODE) return;
      doAttrs(node as Element);
      const w = document.createTreeWalker(node, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT);
      let n: Node | null;
      while ((n = w.nextNode())) n.nodeType === Node.TEXT_NODE ? doText(n as Text) : doAttrs(n as Element);
    };

    walk(root);
    if (map) {
      const t = translate(document.title, map);
      if (t) document.title = t.trim();
      const meta = document.querySelector('meta[name="description"]');
      const d = meta && translate(meta.getAttribute('content') || '', map);
      if (meta && d) meta.setAttribute('content', d.trim());
    }

    const obs = new MutationObserver((records) => {
      for (const r of records) {
        if (r.type === 'characterData') doText(r.target as Text);
        else if (r.type === 'attributes') doAttrs(r.target as Element);
        else r.addedNodes.forEach(walk);
      }
    });
    obs.observe(root, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ATTRS });

    return () => {
      obs.disconnect();
      // Put the English back so the next language starts from the source text.
      original.forEach((v, n) => {
        if (n.isConnected && written.has(n) && n.nodeValue === written.get(n)) n.nodeValue = v;
      });
      attrOriginal.forEach((rec, el) => {
        for (const a of ATTRS) if (rec[`w:${a}`] && el.getAttribute(a) === rec[`w:${a}`]) el.setAttribute(a, rec[a]);
      });
      if (map) {
        document.title = docOriginal.title;
        document.querySelector('meta[name="description"]')?.setAttribute('content', docOriginal.desc);
      }
    };
  }, [map]);

  return <div ref={ref}>{children}</div>;
};
