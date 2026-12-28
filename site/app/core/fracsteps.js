import { R, pick, coin, shuffle, gcd, lcm, F } from './num.js';
import { NEG, OPS, opH, frH, intH, impH, mixH, rawH, decH, plainF, chainH, noteH } from './format.js';
import { parse, evalT, numT, renT, reduceFlat, stepOnce, steps, linesH, allNums, exprGen, sn, neg } from './expr.js';

/* ================= breuken met stappen (zoals in het boek) ================= */
const T = (v, mix = false) => ({ v: F.of(v).red(), mix });
const isMixed = t => t.mix && !t.v.isInt() && Math.abs(t.v.n) > t.v.d;
const opd = t => t.mix ? mixH(t.v) : impH(t.v);
function showTerms(hs, ops) { return hs.map((h, i) => (i ? opH(ops[i - 1]) + ' ' : '') + h).join(' '); }
function addSub(terms, ops) {
  const parts = [showTerms(terms.map(opd), ops)];
  if (terms.some(isMixed)) parts.push(showTerms(terms.map(t => impH(t.v)), ops));
  const D = terms.map(t => t.v.d).reduce(lcm, 1);
  const nums = terms.map(t => t.v.n * (D / t.v.d));
  if (!terms.every(t => t.v.d === D)) parts.push(showTerms(nums.map(n => rawH(n, D)), ops));
  let tot = nums[0]; ops.forEach((o, i) => { tot = o === '+' ? tot + nums[i + 1] : tot - nums[i + 1]; });
  const r = new F(tot, D).red();
  parts.push(rawH(tot, D));
  if (r.d !== D) parts.push(impH(r));
  if (!r.isInt() && Math.abs(r.n) > r.d) parts.push(mixH(r));
  return { parts, val: r, D };
}
const imp1 = t => t.v.d === 1 ? (t.v.n < 0 ? NEG : '') + frH(Math.abs(t.v.n), 1) : impH(t.v);
function mulTwo(a, b) {
  const parts = [showTerms([opd(a), opd(b)], ['*'])];
  if (isMixed(a) || isMixed(b) || a.v.d === 1 || b.v.d === 1) parts.push(showTerms([imp1(a), imp1(b)], ['*']));
  const n = a.v.n * b.v.n, d = a.v.d * b.v.d, r = new F(n, d).red();
  parts.push(rawH(n, d));
  if (r.d !== d) parts.push(impH(r));
  if (!r.isInt() && Math.abs(r.n) > r.d) parts.push(mixH(r));
  return { parts, val: r };
}
const NOEMERS = [2, 3, 4, 5, 6, 8, 9, 10, 12];
function properFr(dens = NOEMERS) { const d = pick(dens); let n = R(1, d - 1); while (gcd(n, d) !== 1) n = R(1, d - 1); return new F(n, d); }
function mixedFr(maxW = 4, dens = NOEMERS) { return properFr(dens).add(R(1, maxW)); }

export { T, isMixed, opd, showTerms, addSub, imp1, mulTwo, NOEMERS, properFr, mixedFr };
