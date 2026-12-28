// Rondes samenstellen. Puur (geen DOM), zodat het ook in de tests draait.
import { shuffle, coin } from './core/index.js';
import { gensFor, visiblePars } from './content/index.js';

export function makeQ(par, lvl, forceIdx) {
  const list = gensFor(par);
  let idx;
  if (forceIdx != null && list[forceIdx]) { idx = forceIdx; if (!list[idx].lv.includes(lvl)) lvl = list[idx].lv[0]; }
  else {
    const cand = list.map((g, i) => ({ g, i })).filter(c => c.g.lv.includes(lvl));
    let r = Math.random() * cand.reduce((s, c) => s + (c.g.w || 1), 0);
    idx = cand[cand.length - 1].i;
    for (const c of cand) { r -= c.g.w || 1; if (r <= 0) { idx = c.i; break; } }
  }
  const q = list[idx].f(lvl);
  q.par = par; q.lvl = lvl; q.gi = idx;
  return q;
}

const keyOf = q => (q.prompt || '') + (q.expr || '') + (q.fig ? q.fig.length : '');

export function buildRound(spec) {
  const out = [], seen = new Set();
  const add = (par, lvl, gi) => {
    for (let t = 0; t < 12; t++) {
      const q = makeQ(par, lvl, gi), k = keyOf(q);
      if (!seen.has(k)) { seen.add(k); out.push(q); return; }
    }
  };
  if (spec.kind === 'par') [1, 1, 1, 1, 2, 2, 2, 2].forEach(l => add(spec.par, l));
  else if (spec.kind === 'ch') {
    const pars = visiblePars(spec.ch);
    const order = shuffle(pars.concat(pars, pars)).slice(0, 10);
    order.forEach((p, i) => add(p, i < 5 ? 1 : 2));
  } else if (spec.kind === 'mix') {
    const all = spec.chapters.flatMap(visiblePars);
    const n = 15;
    const list = shuffle(all.concat(shuffle(all), shuffle(all))).slice(0, n);
    list.forEach(p => add(p, coin(0.75) ? 2 : 1));
  } else if (spec.kind === 'retry') spec.items.forEach(it => add(it.par, it.lvl, it.gi));
  return out;
}
