import { R, pick, coin, shuffle, gcd, lcm, F } from './num.js';
import { NEG, OPS, opH, frH, intH, impH, mixH, rawH, decH, plainF, chainH, noteH } from './format.js';
import { D, dH, isTerminating, decimalsOf } from './dec.js';

/* ================= expressies met stappen (rekenvolgorde) ================= */
// mini-taal: ~ = negatief getal, * = keer, : = delen, {teller|noemer} = deelstreep
function parse(s) {
  let i = 0;
  function list(end) {
    const out = [];
    while (i < s.length) {
      const c = s[i];
      if (c === ' ') { i++; continue; }
      if (end && end.includes(c)) return out;
      if (c === '{') { i++; const top = list('|'); i++; const bot = list('}'); i++; out.push({ k: 'df', top, bot }); continue; }
      if (c === '~' || /\d/.test(c)) {
        let neg = false; if (c === '~') { neg = true; i++; }
        let j = i; while (j < s.length && /\d/.test(s[j])) j++;
        if (s[j] === ',' && /\d/.test(s[j + 1] || '')) { j++; while (j < s.length && /\d/.test(s[j])) j++; }
        const lit = s.slice(i, j); i = j; const v = D(lit); out.push({ k: 'n', v: neg ? v.mul(-1) : v, lit }); continue;
      }
      if ('+-*:'.includes(c)) { out.push({ k: 'op', o: c }); i++; continue; }
      if (c === '(' || c === ')') { out.push({ k: c }); i++; continue; }
      throw new Error('parse: ' + c);
    }
    return out;
  }
  return list('');
}
function evalT(L) {
  let i = 0;
  function prim() {
    const t = L[i++];
    if (t.k === 'n') return t.v;
    if (t.k === 'df') return evalT(t.top).div(evalT(t.bot));
    if (t.k === '(') { const v = sum(); i++; return v; }
    throw new Error('eval');
  }
  function prod() { let v = prim(); while (i < L.length && L[i].k === 'op' && (L[i].o === '*' || L[i].o === ':')) { const o = L[i++].o; const r = prim(); v = o === '*' ? v.mul(r) : v.div(r); } return v; }
  function sum() { let v = prod(); while (i < L.length && L[i].k === 'op' && (L[i].o === '+' || L[i].o === '-')) { const o = L[i++].o; const r = prod(); v = o === '+' ? v.add(r) : v.sub(r); } return v; }
  return sum();
}
const numT = v => ({ k: 'n', v: F.of(v) });
function renT(L) {
  let s = '';
  L.forEach((t, idx) => {
    const prev = L[idx - 1];
    const sp = idx > 0 && prev.k !== '(' && t.k !== ')' ? ' ' : '';
    let h;
    if (t.k === 'n') h = t.lit && !t.v.isInt() ? (t.v.n < 0 ? NEG : '') + t.lit : (!t.v.isInt() && isTerminating(t.v) ? dH(t.v) : impH(t.v));
    else if (t.k === 'op') h = opH(t.o);
    else if (t.k === '(' || t.k === ')') h = `<span class="pa">${t.k}</span>`;
    else h = frH(renT(t.top), renT(t.bot), ' dfr');
    s += sp + h;
  });
  return s;
}
function reduceFlat(seg) {
  for (let i = 1; i < seg.length; i += 2) {
    const o = seg[i].o;
    if (o === '*' || o === ':') {
      const a = seg[i - 1].v, b = seg[i + 1].v;
      const v = o === '*' ? a.mul(b) : a.div(b);
      return [...seg.slice(0, i - 1), numT(v), ...seg.slice(i + 2)];
    }
  }
  let rew = false;
  const out = seg.map((t, i) => {
    if (i % 2 === 1 && seg[i + 1].v.n < 0) { rew = true; return { k: 'op', o: t.o === '+' ? '-' : '+' }; }
    if (i % 2 === 0 && i > 0 && t.v.n < 0) return numT(new F(-t.v.n, t.v.d));
    return t;
  });
  if (rew) return out;
  const a = seg[0].v, b = seg[2].v;
  const v = seg[1].o === '+' ? a.add(b) : a.sub(b);
  return [numT(v), ...seg.slice(3)];
}
function stepOnce(L) {
  const complex = t => t.k === 'df' && (t.top.length > 1 || t.bot.length > 1);
  if (L.some(complex)) return L.map(t => complex(t) ? { k: 'df', top: [numT(evalT(t.top))], bot: [numT(evalT(t.bot))] } : t);
  if (L.some(t => t.k === 'df')) return L.map(t => t.k === 'df' ? numT(evalT(t.top).div(evalT(t.bot))) : t);
  let start = -1, end = -1;
  for (let i = 0; i < L.length; i++) { if (L[i].k === '(') start = i; else if (L[i].k === ')') { end = i; break; } }
  if (start >= 0) {
    const seg = reduceFlat(L.slice(start + 1, end));
    return seg.length === 1 ? [...L.slice(0, start), ...seg, ...L.slice(end + 1)] : [...L.slice(0, start + 1), ...seg, ...L.slice(end)];
  }
  return reduceFlat(L);
}
function steps(L) {
  const lines = [L]; let cur = L, g = 0;
  while (!(cur.length === 1 && cur[0].k === 'n')) { cur = stepOnce(cur); lines.push(cur); if (++g > 40) throw new Error('te veel stappen'); }
  return lines;
}
function linesH(lines) {
  const n = lines.length;
  if (n === 1) return '';
  let h = '<div class="uw">';
  for (let i = 0; i < n - 1; i++) {
    h += i < n - 2 ? `<div class="ln">${renT(lines[i])} <span class="eq">=</span></div>`
      : `<div class="ln">${renT(lines[i])} <span class="eq">=</span> <b>${renT(lines[n - 1])}</b></div>`;
  }
  return h + '</div>';
}
function allNums(L, acc = []) { L.forEach(t => { if (t.k === 'n') acc.push(t.v); if (t.k === 'df') { allNums(t.top, acc); allNums(t.bot, acc); } }); return acc; }
function exprGen(gen, o = {}) {
  const max = o.max || 400;
  for (let k = 0; k < 6000; k++) {
    let s, L, ls;
    try { s = gen(); L = parse(s); ls = steps(L); } catch (e) { continue; }
    let ok = true;
    for (const line of ls) for (const v of allNums(line)) {
      const dec = decimalsOf(v);
      if ((o.dec ? (dec < 0 || dec > o.dec) : !v.isInt()) || Math.abs(v.v) > max || (o.nonneg && v.n < 0)) { ok = false; break; }
    }
    if (!ok) continue;
    const val = ls[ls.length - 1][0].v;
    if (o.check && !o.check(val, ls)) continue;
    return { L, ls, val };
  }
  throw new Error('geen som gevonden');
}
const sn = (a, b) => { const n = R(a, b); return coin() ? '~' + n : String(n); }; // getal met willekeurig teken
const neg = (a, b) => '~' + R(a, b);

export { parse, evalT, numT, renT, reduceFlat, stepOnce, steps, linesH, allNums, exprGen, sn, neg };
