// English / Hindi for the public website only (the admin panel and owner portal stay in English).
// The pages are written in English; in Hindi every piece of text found in the dictionary is swapped on screen,
// and swapped back when the visitor returns to English.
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

const KEY = 'cranezo_lang';
const listeners = new Set();
let current = (() => {
  try { return localStorage.getItem(KEY) === 'hi' ? 'hi' : 'en'; } catch (e) { return 'en'; }
})();

export function setLanguage(lang) {
  current = lang === 'hi' ? 'hi' : 'en';
  try { localStorage.setItem(KEY, current); } catch (e) { /* private browsing: keep it for this visit */ }
  listeners.forEach((l) => l());
}

const subscribe = (l) => {
  listeners.add(l);
  return () => listeners.delete(l);
};
export const useLanguage = () => useSyncExternalStore(subscribe, () => current);

/** Hindi for one piece of text, or null when there is none */
export function toHindi(text) {
  const key = text.replace(/\s+/g, ' ').trim();
  if (!key) return null;
  let found = HI.get(key);
  if (!found) {
    for (const [pattern, make] of HI_PATTERNS) {
      const m = key.match(pattern);
      if (m) { found = make(m); break; }
    }
  }
  if (!found) return null;
  // keep the spaces around the text, so neighbouring words do not run together
  return text.match(/^\s*/)[0] + found + text.match(/\s*$/)[0];
}

const ATTRIBUTES = ['placeholder', 'aria-label'];

/** While Hindi is chosen, keeps everything inside [ref] translated, including text that appears later */
export function useTranslatedPage(ref) {
  const lang = useLanguage();
  useEffect(() => {
    const root = ref.current;
    if (!root || lang !== 'hi') return undefined;
    document.documentElement.lang = 'hi';
    const texts = new Map(); // text node -> { english, hindi }
    const attrs = []; // [element, name, english, hindi]

    const text = (node) => {
      // legal documents come from the server and stay as written
      if (node.parentElement?.closest('.cz-legal-body')) return;
      const hindi = toHindi(node.nodeValue);
      if (!hindi || hindi === node.nodeValue) return;
      texts.set(node, { english: node.nodeValue, hindi });
      node.nodeValue = hindi;
    };
    const attributes = (el) => ATTRIBUTES.forEach((name) => {
      const value = el.getAttribute(name);
      const hindi = value && toHindi(value);
      if (!hindi || hindi === value) return;
      attrs.push([el, name, value, hindi]);
      el.setAttribute(name, hindi);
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
      texts.forEach(({ english, hindi }, node) => { if (node.nodeValue === hindi) node.nodeValue = english; });
      attrs.forEach(([el, name, english, hindi]) => { if (el.getAttribute(name) === hindi) el.setAttribute(name, english); });
    };
  }, [ref, lang]);
}
