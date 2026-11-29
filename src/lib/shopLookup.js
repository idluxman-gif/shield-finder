import { shops as stores, stateNames, getShopPath as getStorePath } from '@/data/shops';
import { SITE_DOMAIN } from '@/lib/mail';

export function findStoreById(id) {
  if (id == null || id === '') return null;
  return stores.find(s => s.i === String(id)) || null;
}

/** QuoteForm sends the full state name; data uses the state code. */
export function findStoreByName(name, city, state) {
  if (!name) return null;
  const st = Object.keys(stateNames).find(c => c === state || stateNames[c] === state) || null;
  return stores.find(s => s.n === name && (!city || s.c === city) && (!st || s.s === st)) || null;
}

export function stateCodeOf(state) {
  if (!state) return null;
  return Object.keys(stateNames).find(c => c === state || stateNames[c].toLowerCase() === String(state).toLowerCase()) || null;
}

/** Up to n other stores: same city first, then same state, most reviews first. */
export function nearbyStores(store, n = 2) {
  const others = stores.filter(s => s.i !== store.i && s.s === store.s);
  const sameCity = others.filter(s => s.c === store.c).sort((a, b) => b.v - a.v);
  const rest = others.filter(s => s.c !== store.c).sort((a, b) => b.v - a.v);
  return [...sameCity, ...rest].slice(0, n);
}

export function storesInCity(stateCode, city) {
  return stores.filter(s => s.s === stateCode && s.c.toLowerCase() === String(city || '').toLowerCase());
}

export function storeUrl(store) {
  return `${SITE_DOMAIN}${getStorePath(store)}/`;
}

/**
 * True when the listing looks like a real auto glass shop (growth plan G9 guard).
 * Some listings are car dealers, garages or a drug store: never send them a glass lead.
 */
const GLASS_RE = /glass|windshield|windscreen|safelite|shield|glaz|rock\s*chip|chip\s*repair|crack/i;
export function isGlassShop(store) {
  const name = String(store?.n || '');
  if (GLASS_RE.test(name)) return true;
  return /window/i.test(name) && !/tint|film/i.test(name);
}

/** Up to n real glass shops near a place: same city first, then same state, most reviews first. */
export function glassShopsNear({ i = null, s: stateCode, c: city }, n = 3) {
  const others = stores.filter(x => x.i !== i && x.s === stateCode && isGlassShop(x));
  const lc = String(city || '').toLowerCase();
  const sameCity = others.filter(x => x.c.toLowerCase() === lc).sort((a, b) => b.v - a.v);
  const rest = others.filter(x => x.c.toLowerCase() !== lc).sort((a, b) => b.v - a.v);
  return [...sameCity, ...rest].slice(0, n);
}
