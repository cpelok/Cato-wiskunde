// Nakijken. Puur (geen DOM), zodat het ook in de tests draait.
import { F, gcd } from './num.js';
import { D, typedDecimals, decStr } from './dec.js';

const PLAATS = { '-1': 'tientallen', '-2': 'honderdtallen', '-3': 'duizendtallen', '-4': 'tienduizendtallen', '-5': 'honderdduizendtallen', '-6': 'miljoenen' };
export const plaatsNaam = p => p > 0 ? (p === 1 ? 'één decimaal' : `${p} decimalen`) : p === 0 ? 'gehelen' : PLAATS[String(p)];

function readNum(sign, s, allowDec) {
  if (s === '' || s == null) return null;
  if (!allowDec && s.includes(',')) throw new Error('komma');
  const v = D(s);
  return sign < 0 ? v.mul(-1) : v;
}

export function checkNum(q, inp) {
  const mode = q.mode || 'int';
  if (mode === 'frac') return checkFrac(q, inp);
  if (inp.w === '' || inp.w === ',') return { res: 'empty' };
  let val;
  try { val = readNum(inp.sign, inp.w, mode === 'dec'); } catch (e) { return { res: 'incomplete', msg: 'Dat is geen getal. Kijk nog even naar de komma.' }; }
  if (q.range) {
    const [lo, hi] = q.range.map(F.of);
    return val.cmp(lo) > 0 && val.cmp(hi) < 0 ? { res: 'good' } : { res: 'wrong' };
  }
  if (q.places != null) {
    const want = q.places > 0 ? q.places : 0, typed = typedDecimals(inp.w);
    if (val.eq(q.ans)) {
      if (typed === want) return { res: 'good' };
      return { res: 'almost', msg: want === 0 ? 'Goed afgerond, maar schrijf het als een geheel getal, zonder komma.' : `Goed afgerond, maar noteer precies ${want === 1 ? 'één decimaal' : want + ' decimalen'}: ${decStr(q.ans, want)}.` };
    }
    if (q.exact && val.eq(q.exact)) return { res: 'almost', msg: `Goed gerekend, maar je moest nog afronden op ${plaatsNaam(q.places)}.` };
    return { res: 'wrong' };
  }
  if (q.accept && q.accept.some(a => val.eq(a))) return { res: 'good' };
  return val.eq(q.ans) ? { res: 'good' } : { res: 'wrong' };
}

function checkFrac(q, inp) {
  const w = inp.w === '' ? null : parseInt(inp.w, 10), tn = inp.t === '' ? null : parseInt(inp.t, 10), td = inp.n === '' ? null : parseInt(inp.n, 10);
  if (w === null && tn === null && td === null) return { res: 'empty' };
  if ((tn === null) !== (td === null)) return { res: 'incomplete', msg: 'Vul zowel de teller als de noemer in.' };
  if (td === 0) return { res: 'incomplete', msg: 'Een noemer kan geen 0 zijn.' };
  let val = F.of(w || 0);
  if (tn !== null) val = val.add(new F(tn, td));
  if (inp.sign < 0) val = val.mul(-1);
  if (!val.eq(q.ans)) return { res: 'wrong' };
  if (tn !== null) {
    if (tn === 0 || gcd(tn, td) > 1 || (w !== null && w > 0 && tn >= td) || (tn % td === 0)) return { res: 'almost', msg: 'Goed gerekend, maar vereenvoudig de uitkomst nog zo ver mogelijk.' };
  }
  return { res: 'good' };
}

export function checkCoord(q, inp) {
  if (inp.x === '' && inp.y === '') return { res: 'empty' };
  if (inp.x === '' || inp.y === '') return { res: 'incomplete', msg: 'Vul beide coördinaten in.' };
  let x, y;
  try { x = readNum(inp.sx, inp.x, true); y = readNum(inp.sy, inp.y, true); } catch (e) { return { res: 'incomplete', msg: 'Dat is geen getal.' }; }
  const [ax, ay] = q.ans.map(F.of);
  if (x.eq(ax) && y.eq(ay)) return { res: 'good' };
  if (x.eq(ay) && y.eq(ax) && !ax.eq(ay)) return { res: 'wrong', msg: 'Je hebt de coördinaten omgedraaid. Eerst de x-coördinaat, dan de y-coördinaat.' };
  return { res: 'wrong' };
}

export function checkTable(q, inp) {
  if (inp.cells.every(c => c.v === '')) return { res: 'empty' };
  if (inp.cells.some(c => c.v === '')) return { res: 'incomplete', msg: 'Vul alle lege vakjes in.' };
  const cells = inp.cells.map((c, i) => { try { return readNum(c.s, c.v, true).eq(q.answers[i]); } catch (e) { return false; } });
  return { res: cells.every(Boolean) ? 'good' : 'wrong', cells };
}

export function checkTap(q, inp) {
  if (!inp.pt) return { res: 'empty' };
  return inp.pt[0] === q.ans[0] && inp.pt[1] === q.ans[1] ? { res: 'good' } : { res: 'wrong' };
}

export function checkAnswer(q, inp) {
  if (q.type === 'coord') return checkCoord(q, inp);
  if (q.type === 'table') return checkTable(q, inp);
  if (q.type === 'tap') return checkTap(q, inp);
  return checkNum(q, inp);
}
