import { R, pick, coin, shuffle, gcd, lcm, F } from './num.js';

/* ================= weergave (HTML) ================= */
// Net als in het boek: de negatieve min is korter dan de aftrekmin.
const NEG = '<span class="ng">-</span>';
const OPS = { '+': '+', '-': '−', '*': '·', ':': ':' };
const opH = o => `<span class="op">${OPS[o]}</span>`;
const frH = (t, b, cls = '') => `<span class="fr${cls}"><span class="nu">${t}</span><span class="de">${b}</span></span>`;
const intH = n => n < 0 ? NEG + Math.abs(n) : String(n);
function impH(f) { f = F.of(f).red(); if (f.d === 1) return intH(f.n); return (f.n < 0 ? NEG : '') + frH(Math.abs(f.n), f.d); }
function mixH(f) {
  f = F.of(f).red(); if (f.d === 1) return intH(f.n);
  const a = Math.abs(f.n), w = Math.floor(a / f.d), r = a % f.d;
  return (f.n < 0 ? NEG : '') + (w ? `<span class="mx">${w}</span>` : '') + frH(r, f.d);
}
const rawH = (n, d) => d === 1 ? intH(n) : (n < 0 ? NEG : '') + frH(Math.abs(n), d);
const decH = (neg, s) => (neg ? NEG : '') + s;
function plainF(f) { // voor de lijst met gemarkeerde vragen
  f = F.of(f).red(); if (f.d === 1) return String(f.n);
  const a = Math.abs(f.n), w = Math.floor(a / f.d), r = a % f.d;
  return (f.n < 0 ? '-' : '') + (w ? w + ' ' : '') + r + '/' + f.d;
}
const chainH = parts => `<div class="chain">${parts.map((p, i) => (i ? '<span class="eq">=</span>' : '') + `<span class="ck">${p}</span>`).join('')}</div>`;
const noteH = t => `<p class="note">${t}</p>`;

export { NEG, OPS, opH, frH, intH, impH, mixH, rawH, decH, plainF, chainH, noteH };
