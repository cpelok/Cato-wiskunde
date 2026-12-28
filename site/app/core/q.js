import { R, pick, coin, shuffle, gcd, lcm, F } from './num.js';
import { NEG, OPS, opH, frH, intH, impH, mixH, rawH, decH, plainF, chainH, noteH } from './format.js';
import { parse, evalT, numT, renT, reduceFlat, stepOnce, steps, linesH, allNums, exprGen, sn, neg } from './expr.js';
import { T, isMixed, opd, showTerms, addSub, imp1, mulTwo, NOEMERS, properFr, mixedFr } from './fracsteps.js';
import { solid, boxGeo, ngon, prismGeo, pyrGeo, triPrismGeo, svgW, cylSVG, coneSVG, ballSVG, solidPic, cellsSVG, CUBE_OK, CUBE_BAD, pyrNetSVG, triPrismNetSVG, boxNetSVG, cylNetSVG, coneNetSVG, circleSVG, polySVG } from './figs.js';

/* ================= vraag-maaksels ================= */
const NUM = (o) => ({ type: 'num', mode: 'int', ...o, ans: F.of(o.ans).red() });
function MC(o) { return { type: 'mc', ...o }; } // options: html, correct: index
function MCa(o, right, wrongs) { const opts = shuffle([right, ...wrongs]); return MC({ ...o, options: opts, correct: opts.indexOf(right) }); }
const ORD = o => ({ type: 'ord', ...o });
const NAMEN = { 3: 'driehoek', 4: 'vierhoek', 5: 'vijfhoek', 6: 'zeshoek', 7: 'zevenhoek', 8: 'achthoek', 9: 'negenhoek', 10: 'tienhoek', 11: 'elfhoek', 12: 'twaalfhoek' };
const hoek = n => NAMEN[n] || n + '-hoek';
const B = (t) => `<b>${t}</b>`;
const SOLIDS = ['kubus', 'balk', 'prisma', 'piramide', 'cilinder', 'kegel', 'bol'];
function solidOptions(right) {
  const excl = { kubus: ['balk', 'prisma'], balk: ['prisma', 'kubus'] }[right] || [];
  return shuffle(SOLIDS.filter(s => s !== right && !excl.includes(s))).slice(0, 3);
}
const COORD = o => ({ type: 'coord', ...o });
const TABLE = o => ({ type: 'table', ...o });
const TAP = o => ({ type: 'tap', ...o });
const WAAR = (o, isTrue, uw) => MC({ ...o, options: ['Waar', 'Niet waar'], correct: isTrue ? 0 : 1, fixed: true, uw });

export { COORD, TABLE, TAP, NUM, MC, MCa, ORD, NAMEN, hoek, B, SOLIDS, solidOptions, WAAR };
