// Elke vraagmaker wordt honderden keren aangeroepen. Controle: geen fouten, geldige vraag,
// het juiste antwoord wordt door het eigen nakijkwerk goedgekeurd, geen dubbele keuzes.
import test from 'node:test';
import assert from 'node:assert/strict';
import { CHAPTERS } from '../site/app/content/index.js';
import { F, checkAnswer, decStr } from '../site/app/core/index.js';

const N = +(process.env.N || 300);
const strip = h => String(h).replace(/<[^>]+>/g, '');

// Vul het juiste antwoord in zoals Cato het zou intikken.
export function answerFor(q) {
  if (q.type === 'num') {
    const a = F.of(q.ans);
    if (q.mode === 'frac') { const n = Math.abs(a.n), d = a.d, w = Math.floor(n / d), r = n % d; return { sign: a.n < 0 ? -1 : 1, w: w || !r ? String(w) : '', t: r ? String(r) : '', n: r ? String(d) : '' }; }
    const s = decStr(a, q.places != null && q.places > 0 ? q.places : null, false);
    return { sign: s[0] === '-' ? -1 : 1, w: s.replace('-', '') };
  }
  if (q.type === 'coord') { const [x, y] = q.ans.map(F.of); const sx = decStr(x, null, false), sy = decStr(y, null, false); return { x: sx.replace('-', ''), sx: sx[0] === '-' ? -1 : 1, y: sy.replace('-', ''), sy: sy[0] === '-' ? -1 : 1 }; }
  if (q.type === 'table') return { cells: q.answers.map(a => { const s = decStr(F.of(a), null, false); return { s: s[0] === '-' ? -1 : 1, v: s.replace('-', '') }; }) };
  if (q.type === 'tap') return { pt: q.ans };
}

for (const ch of CHAPTERS) for (const p of ch.pars) {
  ch.gens[p.code].forEach((g, gi) => g.lv.forEach(lvl => {
    test(`${p.code} vraagmaker ${gi} niveau ${lvl}`, () => {
      for (let k = 0; k < N; k++) {
        const q = g.f(lvl);
        assert.ok(q && q.type, 'geen vraag');
        const txt = strip(q.prompt) + ' ' + strip(q.expr || '');
        assert.ok(strip(q.prompt).length > 3, 'geen vraagtekst');
        assert.ok(!/undefined|NaN|\[object|\bnull\b/.test(txt + strip(q.uw || '')), 'rare tekst: ' + txt.slice(0, 160) + ' | ' + strip(q.uw || '').slice(0, 200));
        if (q.type === 'mc') {
          assert.ok(q.options.length >= 2, 'te weinig keuzes: ' + txt);
          assert.ok(q.correct >= 0 && q.correct < q.options.length, 'juiste keuze ontbreekt');
          assert.equal(new Set(q.options).size, q.options.length, 'dubbele keuzes: ' + q.options.map(strip).join(' | '));
        } else if (q.type === 'ord') {
          assert.equal(new Set(q.items).size, q.items.length, 'dubbele items');
        } else {
          const r = checkAnswer(q, answerFor(q));
          if (r.res !== 'good') assert.fail(`eigen antwoord afgekeurd (${q.type}): ${txt.slice(0, 160)} -> ${JSON.stringify(answerFor(q))} ${r.msg || ''}`);
          if (q.type === 'num' && (q.mode || 'int') === 'int' && !F.of(q.ans).isInt()) assert.fail('geheel antwoord verwacht, kreeg ' + decStr(F.of(q.ans)) + ': ' + txt.slice(0, 120));
          if (q.type === 'num') assert.ok(Math.abs(F.of(q.ans).v) < 1e14, 'te groot');
        }
      }
    });
  }));
}
