// The address bar is the single source of truth for "where am I": the page is in the path, and sub tabs, filters,
// page numbers and open records are in the query. That way a reload, Back / Forward and a shared link all land on
// the same screen.
import { useCallback, useMemo, useSyncExternalStore } from 'react';

const CHANGED = 'cranezo:route';

const subscribe = (notify) => {
  window.addEventListener('popstate', notify);
  window.addEventListener(CHANGED, notify);
  return () => {
    window.removeEventListener('popstate', notify);
    window.removeEventListener(CHANGED, notify);
  };
};
const href = () => window.location.pathname + window.location.search;

export const useHref = () => useSyncExternalStore(subscribe, href);
export const usePath = () => useHref().split('?')[0];

export const navigateTo = (url, { replace = false, state = {} } = {}) => {
  window.history[replace ? 'replaceState' : 'pushState'](state, '', url);
  window.dispatchEvent(new Event(CHANGED));
};

const buildUrl = (params) => {
  const query = params.toString();
  return window.location.pathname + (query ? `?${query}` : '') + window.location.hash;
};

const read = (search, key, fallback) => {
  const raw = new URLSearchParams(search).get(key);
  if (raw === null) return fallback;
  if (typeof fallback !== 'number') return raw;
  return Number.isFinite(Number(raw)) ? Number(raw) : fallback;
};

const write = (params, key, value, fallback) => {
  if (value === null || value === undefined || value === fallback) params.delete(key);
  else params.set(key, String(value));
};

/**
 * Like useState, but kept in the address (?key=value). With push, opening something adds a history entry, so the
 * browser's Back button closes it again.
 */
export const useQueryState = (key, fallback, { push = false } = {}) => {
  const url = useHref();
  const value = read(url.slice(url.indexOf('?') + 1 || url.length), key, fallback);

  const set = useCallback(
    (next) => {
      const params = new URLSearchParams(window.location.search);
      const current = read(window.location.search, key, fallback);
      const resolved = typeof next === 'function' ? next(current) : next;
      if (resolved === current) return;
      write(params, key, resolved, fallback);
      if (!push) return navigateTo(buildUrl(params), { replace: true, state: window.history.state });
      // closing what this hook opened: step back, so Back does not open it again
      if (resolved === fallback && window.history.state && window.history.state.opened === key) return window.history.back();
      const opening = resolved !== fallback;
      return navigateTo(buildUrl(params), { replace: !opening, state: { ...window.history.state, opened: opening ? key : undefined } });
    },
    [key, fallback, push]
  );

  return [value, set];
};

/** Several filters at once: const [filters, setFilters] = useQueryFilters({ status: '', search: '' }) */
export const useQueryFilters = (defaults) => {
  const url = useHref();
  const search = url.includes('?') ? url.slice(url.indexOf('?')) : '';
  const signature = Object.keys(defaults).map((k) => `${k}=${read(search, k, defaults[k])}`).join('&');
  // the same object until one of the filters changes, so effects do not run again for nothing
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const filters = useMemo(() => Object.fromEntries(Object.keys(defaults).map((k) => [k, read(search, k, defaults[k])])), [signature]);

  const setFilters = useCallback((next) => {
    const params = new URLSearchParams(window.location.search);
    Object.keys(next).forEach((k) => write(params, k, next[k], defaults[k]));
    navigateTo(buildUrl(params), { replace: true, state: window.history.state });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return [filters, setFilters];
};

/** Switch a main tab inside a page: the filters of the tab being left are dropped */
export const useTab = (fallback) => {
  const [tab] = useQueryState('tab', fallback);
  const setTab = useCallback(
    (next) => {
      const params = new URLSearchParams();
      write(params, 'tab', next, fallback);
      navigateTo(buildUrl(params), { replace: true, state: window.history.state });
    },
    [fallback]
  );
  return [tab, setTab];
};
