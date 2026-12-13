// Languages of the public website only (the admin panel and owner portal stay in English).
// The pages are written in English; in another language every piece of text found in the dictionary is swapped
// on screen, and swapped back when the visitor returns to English.
import { useEffect, useSyncExternalStore } from 'react';
import { HI, HI_PATTERNS } from './hi';
import { HI_DETAILS } from './hiServices';
import { CRANE_DETAILS } from '../servicesContent';

// the crane detail pages are translated line by line from the matching English entry
for (const [id, en] of Object.entries(CRANE_DETAILS)) {
  const hi = HI_DETAILS[id];
  if (!hi) continue;
  const pair = (a, b) => { if (a && b) HI.set(a, b); };
  en.about.forEach((t, i) => pair(t, hi.about[i]));
  en.uses.forEach(([t, d], i) => { pair(t, hi.uses[i]?.[0]); pair(d, hi.uses[i]?.[1]); });
  en.benefits.forEach((t, i) => pair(t, hi.benefits[i]));
  en.checklist.forEach((t, i) => pair(t, hi.checklist[i]));
  en.faq.forEach((f, i) => { pair(f.q, hi.faq[i]?.[0]); pair(f.a, hi.faq[i]?.[1]); });
}

export const LANGUAGES = [
  ['en', 'English'], ['hi', 'हिंदी'], ['te', 'తెలుగు'], ['ta', 'தமிழ்'], ['kn', 'ಕನ್ನಡ'], ['ml', 'മലയാളം'],
];

// Hindi comes with the page; the others are downloaded only when someone picks them
const DICTIONARIES = { hi: { lines: HI, patterns: HI_PATTERNS } };
const LOADERS = { te: () => import('./te'), ta: () => import('./ta'), kn: () => import('./kn'), ml: () => import('./ml') };

const KEY = 'cranezo_lang';
const listeners = new Set();
let current = 'en';
let wanted = 'en';

function show(lang) {
  current = lang;
  listeners.forEach((l) => l());
}

export function setLanguage(lang) {
  wanted = LANGUAGES.some(([code]) => code === lang) ? lang : 'en';
  try { localStorage.setItem(KEY, wanted); } catch (e) { /* private browsing: keep it for this visit */ }
  if (wanted === 'en' || DICTIONARIES[wanted]) { show(wanted); return; }
  const code = wanted;
  LOADERS[code]().then((dictionary) => {
    DICTIONARIES[code] = dictionary;
    if (wanted === code) show(code);
  }).catch(() => { /* offline: the page stays as it is */ });
}

try { setLanguage(localStorage.getItem(KEY) || 'en'); } catch (e) { /* no storage: English */ }

const subscribe = (l) => {
  listeners.add(l);
  return () => listeners.delete(l);
};
export const useLanguage = () => useSyncExternalStore(subscribe, () => current);

/** The large home page heading in a downloaded language */
export const headlineFor = (lang) => DICTIONARIES[lang]?.headline;

/** One piece of text in the chosen language, or null when there is no translation */
export function translate(text, lang) {
  const key = text.replace(/\s+/g, ' ').trim();
  const dictionary = DICTIONARIES[lang];
  if (!key || !dictionary) return null;
  let found = dictionary.lines.get(key);
  if (!found) {
    for (const [pattern, make] of dictionary.patterns) {
      const m = key.match(pattern);
      if (m) { found = make(m); break; }
    }
  }
  if (!found) return null;
  // keep the spaces around the text, so neighbouring words do not run together
  return text.match(/^\s*/)[0] + found + text.match(/\s*$/)[0];
}

const ATTRIBUTES = ['placeholder', 'aria-label'];

/** While a language other than English is chosen, keeps everything inside [ref] translated, including text that appears later */
export function useTranslatedPage(ref) {
  const lang = useLanguage();
  useEffect(() => {
    const root = ref.current;
    if (!root || lang === 'en') return undefined;
    document.documentElement.lang = lang;
    const texts = new Map(); // text node -> { english, shown }
    const attrs = []; // [element, name, english, shown]

    const text = (node) => {
      // legal documents come from the server and stay as written
      if (node.parentElement?.closest('.cz-legal-body')) return;
      const shown = translate(node.nodeValue, lang);
      if (!shown || shown === node.nodeValue) return;
      texts.set(node, { english: node.nodeValue, shown });
      node.nodeValue = shown;
    };
    const attributes = (el) => ATTRIBUTES.forEach((name) => {
      const value = el.getAttribute(name);
      const shown = value && translate(value, lang);
      if (!shown || shown === value) return;
      attrs.push([el, name, value, shown]);
      el.setAttribute(name, shown);
    });
    const walk = (node) => {
      if (node.nodeType === Node.TEXT_NODE) { text(node); return; }
      if (node.nodeType !== Node.ELEMENT_NODE) return;
      attributes(node);
      node.childNodes.forEach(walk);
    };

    walk(root);
    const watch = new MutationObserver((changes) => changes.forEach((c) => {
      if (c.type === 'characterData') text(c.target);
      else if (c.type === 'attributes') attributes(c.target);
      else c.addedNodes.forEach(walk);
    }));
    watch.observe(root, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ATTRIBUTES });

    return () => {
      watch.disconnect();
      document.documentElement.lang = 'en';
      texts.forEach(({ english, shown }, node) => { if (node.nodeValue === shown) node.nodeValue = english; });
      attrs.forEach(([el, name, english, shown]) => { if (el.getAttribute(name) === shown) el.setAttribute(name, english); });
    };
  }, [ref, lang]);
}
