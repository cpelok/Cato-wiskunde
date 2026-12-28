// Voortgang en gemarkeerde vragen, alleen op dit apparaat (localStorage).
import { visiblePars } from './content/index.js';

const KEY = 'cato-wiskunde-v1';
function load() { try { const d = JSON.parse(localStorage.getItem(KEY) || '{}'); return { stats: d.stats || {}, flags: d.flags || [] }; } catch (e) { return { stats: {}, flags: [] }; } }
export const DB = load();
export function saveDB() { try { localStorage.setItem(KEY, JSON.stringify(DB)); } catch (e) { /* opslaan lukt niet: gewoon doorgaan */ } }
export function record(par, ok) {
  const s = DB.stats[par] || (DB.stats[par] = { g: 0, t: 0, r: [] });
  s.t++; if (ok) s.g++; s.r.push(ok ? 1 : 0); if (s.r.length > 10) s.r.shift(); saveDB();
}
export function mastery(par) { const s = DB.stats[par]; if (!s || !s.r.length) return null; const g = s.r.reduce((a, b) => a + b, 0); return { pct: Math.round(100 * g / s.r.length), n: s.r.length, g }; }
export function chMastery(ch) { const pars = visiblePars(ch), ms = pars.map(mastery).filter(Boolean); if (!ms.length) return null; return Math.round(ms.reduce((a, m) => a + m.pct, 0) / pars.length); }
