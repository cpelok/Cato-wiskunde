// Kommagetallen: exact rekenen met breuken (F), weergeven zoals in het boek (komma, spatie per drie cijfers).
import { F, gcd } from './num.js';
import { NEG, frH, mixH } from './format.js';

const NNBSP = '\u202F';

// "3,58" / "-0,014" / "12" -> F (exact)
export function D(s) {
  s = String(s).trim().replace(/\s|\u202F/g, '').replace('.', ',');
  let neg = false;
  if (s[0] === '-' || s[0] === '−' || s[0] === '~') { neg = true; s = s.slice(1); }
  if (!/^\d*(,\d*)?$/.test(s) || s === '' || s === ',') throw new Error('geen getal: ' + s);
  const [a, b = ''] = s.split(',');
  const n = parseInt((a || '0') + b, 10), d = 10 ** b.length;
  const f = new F(neg ? -n : n, d).red();
  return f;
}

// Aantal decimalen dat nodig is om f exact te schrijven, of -1 als dat niet kan.
export function decimalsOf(f) {
  f = F.of(f).red();
  let d = f.d, twos = 0, fives = 0;
  while (d % 2 === 0) { d /= 2; twos++; }
  while (d % 5 === 0) { d /= 5; fives++; }
  if (d !== 1) return -1;
  return Math.max(twos, fives);
}
export const isTerminating = f => decimalsOf(f) >= 0;

// Afronden (half naar boven, van nul af) op 'places' decimalen; negatief = tientallen (-1), honderdtallen (-2), ...
export function roundF(f, places) {
  f = F.of(f).red();
  const neg = f.n < 0, a = Math.abs(f.n);
  if (places >= 0) {
    const m = 10 ** places;
    const q = Math.floor((2 * a * m + f.d) / (2 * f.d)); // round half up
    return new F(neg ? -q : q, m).red();
  }
  const m = 10 ** (-places);
  const q = Math.floor((2 * a + f.d * m) / (2 * f.d * m));
  return new F((neg ? -q : q) * m, 1);
}

function groupInt(s) {
  if (s.length < 5) return s;
  let out = '';
  for (let i = 0; i < s.length; i++) { if (i > 0 && (s.length - i) % 3 === 0) out += NNBSP; out += s[i]; }
  return out;
}

// Exacte tekst (met komma). places: precies zoveel decimalen (met nullen aangevuld). group: spaties bij grote getallen.
export function decStr(f, places = null, group = true) {
  f = F.of(f).red();
  let k = places == null ? decimalsOf(f) : places;
  if (k < 0) k = 6;
  const r = places == null ? f : roundF(f, places);
  const neg = r.n < 0, a = Math.abs(r.n);
  const scaled = BigInt(a) * (10n ** BigInt(k)) / BigInt(r.d); // exact bij afkapgetallen
  let s = scaled.toString().padStart(k + 1, '0');
  let ip = k ? s.slice(0, -k) : s, fp = k ? s.slice(-k) : '';
  if (group) ip = groupInt(ip);
  return (neg ? '-' : '') + ip + (fp ? ',' + fp : '');
}

// HTML: negatief getal met de korte negatieve min, zoals in het boek.
export function dH(f, places = null) {
  const s = decStr(f, places);
  return s[0] === '-' ? NEG + s.slice(1) : s;
}
// Getal netjes tonen: geheel, kommagetal of (als het niet anders kan) een breuk.
export function numH(f) {
  f = F.of(f).red();
  if (f.d === 1) return dH(f);
  if (isTerminating(f)) return dH(f);
  return mixH(f);
}
// Coördinaat: halven als gemengd getal (1½), zoals in het boek.
export function coordH(f) { f = F.of(f).red(); return f.d === 1 ? dH(f) : mixH(f); }
export const ptH = (x, y) => `<span class="nw">(${coordH(x)}, ${coordH(y)})</span>`;

// Getal afkappen met puntjes, zoals 5,84... (voor uitkomsten van de rekenmachine).
export function dotsStr(f, k = 3) {
  f = F.of(f).red();
  if (decimalsOf(f) >= 0 && decimalsOf(f) <= k) return decStr(f);
  const neg = f.n < 0, a = Math.abs(f.n);
  const scaled = BigInt(a) * (10n ** BigInt(k)) / BigInt(f.d);
  let s = scaled.toString().padStart(k + 1, '0');
  return (neg ? '-' : '') + groupInt(s.slice(0, -k)) + ',' + s.slice(-k) + '...';
}
export const dotsH = (f, k = 3) => { const s = dotsStr(f, k); return s[0] === '-' ? NEG + s.slice(1) : s; };

// Aantal decimalen in een ingetypte tekst.
export const typedDecimals = s => { const i = String(s).indexOf(','); return i < 0 ? 0 : String(s).length - i - 1; };

export { NNBSP, groupInt };
