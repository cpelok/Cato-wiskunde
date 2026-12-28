import * as C from '../core/index.js';
const { R, pick, coin, shuffle, gcd, lcm, F, NEG, OPS, opH, frH, intH, impH, mixH, rawH, decH, plainF, chainH, noteH, parse, evalT, numT, renT, reduceFlat, stepOnce, steps, linesH, allNums, exprGen, sn, neg, T, isMixed, opd, showTerms, addSub, imp1, mulTwo, NOEMERS, properFr, mixedFr, solid, boxGeo, ngon, prismGeo, pyrGeo, triPrismGeo, svgW, cylSVG, coneSVG, ballSVG, solidPic, cellsSVG, CUBE_OK, CUBE_BAD, pyrNetSVG, triPrismNetSVG, boxNetSVG, cylNetSVG, coneNetSVG, circleSVG, polySVG, NUM, MC, MCa, ORD, NAMEN, hoek, B, SOLIDS, solidOptions, WAAR } = C;
const G = {};
/* ---------- Hoofdstuk 2 ---------- */
const HINT_VOLGORDE = 'Eerst binnen de haakjes, dan · en : van links naar rechts, dan + en − van links naar rechts.';
function exprQ(gen, o, extra = {}) {
  const r = exprGen(gen, o);
  return NUM({ prompt: 'Bereken.', expr: renT(r.L), ans: r.val, uw: linesH(r.ls), ...extra });
}
G['2.1'] = [
  { lv: [1], w: 2, f() {
    const a = R(3, 12), b = R(2, 12);
    return pick([
      () => MCa({ prompt: `In ${a} · ${b} heten ${a} en ${b} de…`, uw: noteH(`${a} · ${b} is een product. ${a} en ${b} heten de factoren.`), ref: 'blz. 59' }, 'factoren', ['termen', 'quotiënten', 'verschillen']),
      () => MCa({ prompt: `In ${a} + ${b} heten ${a} en ${b} de…`, uw: noteH(`${a} + ${b} is een som. ${a} en ${b} heten de termen.`), ref: 'blz. 59' }, 'termen', ['factoren', 'producten', 'quotiënten']),
      () => MCa({ prompt: `Hoe heet de uitkomst van ${a * b} : ${b}?`, uw: noteH(`Bij delen hoort het woord quotiënt. Het quotiënt van ${a * b} en ${b} is ${a}.`), ref: 'blz. 59' }, 'het quotiënt', ['het product', 'de som', 'het verschil']),
      () => NUM({ prompt: `Bereken het product van ${a} en ${b}.`, ans: a * b, uw: noteH(`Product betekent vermenigvuldigen: ${a} · ${b} = ${B(a * b)}.`), ref: 'blz. 59' }),
      () => NUM({ prompt: `Bereken het quotiënt van ${a * b} en ${b}.`, ans: a, uw: noteH(`Quotiënt betekent delen: ${a * b} : ${b} = ${B(a)}, want ${a} · ${b} = ${a * b}.`), ref: 'blz. 59' }),
      () => { const x = R(30, 90), y = R(11, x - 5); return NUM({ prompt: `Bereken het verschil van ${x} en ${y}.`, ans: x - y, uw: noteH(`Verschil betekent aftrekken: ${x} − ${y} = ${B(x - y)}.`), ref: 'blz. 59' }); },
    ])();
  } },
  { lv: [1], w: 4, f() {
    const g = pick([
      () => `${R(2, 20)} + ${R(2, 9)} * ${R(2, 9)}`, () => `${R(5, 9) * 10} - ${R(2, 9)} * ${R(2, 9)}`,
      () => { const b = R(2, 9); return `${R(10, 50)} - ${b * R(2, 9)} : ${b}`; }, () => `(${R(2, 12)} + ${R(2, 12)}) * ${R(2, 6)}`,
      () => `${R(2, 9)} * ${R(2, 9)} + ${R(2, 30)}`, () => { const b = R(2, 5), c = R(2, 5); return `${b * c * R(2, 5)} : ${b} : ${c}`; },
      () => `${R(4, 30)} - ${R(2, 12)} + ${R(2, 12)}`, () => { const b = R(2, 9); return `${b * R(2, 9)} : ${b} * ${R(2, 5)}`; },
    ]);
    return exprQ(g, { nonneg: true, max: 500 }, { hint: HINT_VOLGORDE, ref: 'blz. 61–62' });
  } },
  { lv: [2], w: 5, f() {
    const g = pick([
      () => `${R(2, 30)} + ${R(2, 9)} * ${R(2, 9)} - ${R(2, 20)}`, () => `${R(4, 9) * 10} - ${R(2, 5)} * (${R(2, 9)} + ${R(2, 9)}) + ${R(2, 20)}`,
      () => `${R(4, 9) * 100} - (${R(2, 6) * 50} - ${R(2, 9) * 10} * ${R(2, 4)}) + ${R(1, 9) * 50}`, () => `(${R(4, 9)} * ${R(4, 9)} - (${R(8, 15)} - ${R(2, 7)}) * ${R(2, 4)}) + ${R(2, 9)} * ${R(2, 5)}`,
      () => { const b = R(2, 9), d = R(2, 6); return `${b * R(2, 9)} : ${b} + (${R(10, 20)} - ${R(2, 9)}) * ${R(2, 4)} + ${d * R(2, 5)} : ${d} * ${R(2, 3)}`; },
      () => { const d = R(2, 6); return `${R(3, 9) * 10} - (${R(10, 40)} - ${R(2, 9)}) : ${d}`; }, () => { const b = R(2, 5), c = R(2, 4); return `${b * c * R(2, 5)} : (${b} * ${c}) - ${R(2, 5)} + ${R(2, 9)} * ${R(2, 9)}`; },
      () => { const b = R(2, 5); return `${R(2, 9)} * (${R(10, 20)} - ${R(2, 9)}) - ${b * 2 * R(2, 9)} : ${b} : 2`; },
    ]);
    return exprQ(g, { nonneg: true, max: 1000 }, { hint: HINT_VOLGORDE, ref: 'blz. 61–62' });
  } },
  { lv: [1, 2], w: 2, f() {
    return pick([
      () => { const a = R(4, 8), b = R(3, 6), c = R(2, 4); return NUM({ prompt: `Op de kermis staat een draaimolen met ${a} armen. Aan elke arm zitten ${b} gondels. In elke gondel kunnen ${c} personen. Hoeveel personen kunnen er maximaal per rit mee?`, ans: a * b * c, uw: noteH(`${a} · ${b} · ${c} = ${a * b} · ${c} = ${B(a * b * c)} personen.`), ref: 'blz. 60' }); },
      () => { const w = R(3, 6), u = pick([20, 24, 25, 30, 32, 36]), p = R(8, 14); return NUM({ prompt: `Chantal werkt ${w} weken in de zomervakantie, ${u} uur per week. In totaal verdient ze ${w * u * p} euro. Hoeveel euro verdient ze per uur?`, ans: p, uw: noteH(`Ze werkt ${w} · ${u} = ${w * u} uur. Per uur: ${w * u * p} : ${w * u} = ${B(p)} euro.`), ref: 'blz. 60' }); },
      () => { const n = pick([11, 12, 15, 16]), pr = R(12, 19), bud = n * pr + R(5, 60); return NUM({ prompt: `De ${n} spelers van een team willen allemaal een shirt van ${pr} euro. De club geeft ${bud} euro. Hoeveel euro blijft er over?`, ans: bud - n * pr, uw: noteH(`${bud} − ${n} · ${pr} = ${bud} − ${n * pr} = ${B(bud - n * pr)} euro. Vermenigvuldigen gaat voor aftrekken.`), ref: 'blz. 61' }); },
      () => { const per = pick([12, 15, 18, 20, 24]), doz = R(20, 60), prijs = R(3, 9); return NUM({ prompt: `Ilse verkoopt ${per * doz} kaarsen in dozen van ${per} stuks. In totaal krijgt ze ${doz * prijs} euro. Hoeveel kost een doos?`, ans: prijs, uw: noteH(`Aantal dozen: ${per * doz} : ${per} = ${doz}. Prijs per doos: ${doz * prijs} : ${doz} = ${B(prijs)} euro.`), ref: 'blz. 92' }); },
    ])();
  } },
  { lv: [1], w: 1, f() {
    const a = R(2, 9), b = R(3, 9), c = R(2, 9), wrongV = (a + b) * c;
    if (coin()) return ORD({ prompt: 'Zet de stappen van het werkschema “de rekenvolgorde” in de goede volgorde.', items: ['Werk binnen de haakjes.', 'Vermenigvuldigen en delen van links naar rechts.', 'Optellen en aftrekken van links naar rechts.'], uw: noteH('Zo staat het in het werkschema van de rekenvolgorde.'), ref: 'blz. 62' });
    return MCa({ prompt: `Bob zegt: “Uit ${a} + ${b} · ${c} komt ${wrongV}.” Wat gaat er mis?`, uw: noteH(`Vermenigvuldigen gaat voor optellen: ${a} + ${b} · ${c} = ${a} + ${b * c} = ${a + b * c}.`), ref: 'blz. 61' }, 'Hij heeft eerst opgeteld, maar vermenigvuldigen gaat voor optellen.', ['Niets, het klopt.', 'Hij had van rechts naar links moeten rekenen.', 'Hij had eerst moeten delen.']);
  } },
];

G['2.2'] = [
  { lv: [1], w: 4, f() {
    let a, b, op;
    for (;;) {
      if (coin(0.3)) { const d = pick([5, 7, 8, 9, 11, 12]); a = new F(R(1, d - 1), d).red(); b = new F(R(1, d - 1), d).red(); }
      else { a = properFr([2, 3, 4, 5, 6, 8, 10]); b = properFr([2, 3, 4, 5, 6, 8, 10, 12]); }
      op = coin() ? '+' : '-';
      if (op === '-' && a.cmp(b) <= 0) [a, b] = [b, a];
      if (!a.eq(b) && lcm(a.d, b.d) <= 24) break;
    }
    const r = addSub([T(a), T(b)], [op]);
    return NUM({ mode: 'frac', prompt: 'Bereken.', expr: r.parts[0], ans: r.val, uw: chainH(r.parts) + noteH(a.d === b.d ? 'Gelijknamige breuken: de noemer blijft gelijk.' : `Maak eerst gelijknamig. De nieuwe noemer is ${r.D}.`), hint: 'Maak de breuken eerst gelijknamig. Vereenvoudig de uitkomst zo ver mogelijk.', ref: 'blz. 65–66' });
  } },
  { lv: [2], w: 5, f() {
    let terms, ops, r;
    for (let k = 0; k < 200; k++) {
      const kind = pick(['mm', 'mf', 'im', 'three']);
      if (kind === 'mm') { terms = [T(mixedFr(4), true), T(mixedFr(3), true)]; ops = [pick(['+', '-'])]; }
      else if (kind === 'mf') { terms = [T(mixedFr(4), true), T(properFr())]; ops = [pick(['+', '-'])]; }
      else if (kind === 'im') { terms = [T(R(3, 9)), T(mixedFr(2), true)]; ops = ['-']; }
      else { terms = [T(mixedFr(3), true), T(properFr()), T(properFr())]; ops = [pick(['+', '-']), pick(['+', '-'])]; }
      const D = terms.map(t => t.v.d).reduce(lcm, 1); if (D > 36) continue;
      r = addSub(terms, ops); if (r.val.n > 0) break;
    }
    return NUM({ mode: 'frac', prompt: 'Bereken.', expr: r.parts[0], ans: r.val, uw: chainH(r.parts) + noteH('Breng eerst de helen binnen de breuk, maak dan gelijknamig en vereenvoudig zo ver mogelijk.'), hint: 'Bij een gemengd getal breng je eerst de helen binnen de breuk.', ref: 'blz. 66' });
  } },
  { lv: [1], w: 4, f() {
    const kind = pick(['ff', 'ff', 'if', 'deel']);
    if (kind === 'deel') {
      const f = properFr([2, 3, 4, 5, 6, 8, 10]), n = f.d * R(2, 20);
      const r = mulTwo(T(f), T(n));
      const word = f.n === 1 && f.d === 2 ? 'de helft van' : f.n === 1 && f.d === 4 ? 'een kwart van' : `${impH(f)} deel van`;
      return NUM({ prompt: `Bereken ${word} ${n}.`, ans: r.val, uw: chainH(r.parts) + noteH('“Deel van” betekent keer.'), ref: 'blz. 68' });
    }
    const a = kind === 'if' ? T(R(2, 6)) : T(properFr()), b = T(properFr());
    const r = mulTwo(a, b);
    return NUM({ mode: 'frac', prompt: 'Bereken.', expr: r.parts[0], ans: r.val, uw: chainH(r.parts) + noteH('Vermenigvuldig de tellers en vermenigvuldig de noemers. Vereenvoudig de uitkomst.'), hint: 'breuk × breuk = (teller × teller) / (noemer × noemer)', ref: 'blz. 68' });
  } },
  { lv: [2], w: 4, f() {
    const kind = pick(['mm', 'mm', 'combo', 'kwart']);
    if (kind === 'kwart') {
      const f = properFr([3, 5, 7, 9, 12]), w = pick([['een kwart van', new F(1, 4)], ['de helft van', new F(1, 2)], ['een achtste deel van', new F(1, 8)]]);
      const r = mulTwo(T(w[1]), T(f));
      return NUM({ mode: 'frac', prompt: 'Bereken.', expr: `${w[0]} ${impH(f)}`, ans: r.val, uw: chainH(r.parts) + noteH('“Deel van” betekent keer.'), ref: 'blz. 68' });
    }
    if (kind === 'combo') {
      const a = properFr([2, 3, 4, 5]), b = properFr([2, 3, 4, 5]), c = properFr([2, 3, 5, 7]), op = '+';
      const p = b.mul(c), first = showTerms([impH(a), impH(b), impH(c)], [op, '*']);
      const r = addSub([T(a), T(p)], [op]);
      return NUM({ mode: 'frac', prompt: 'Bereken.', expr: first, ans: r.val, uw: chainH([first, ...r.parts]) + noteH('Vermenigvuldigen gaat voor optellen. Bij optellen maak je de breuken gelijknamig, bij vermenigvuldigen niet.'), hint: HINT_VOLGORDE, ref: 'blz. 68' });
    }
    const r = mulTwo(T(mixedFr(3), true), T(coin() ? mixedFr(2) : properFr(), true));
    return NUM({ mode: 'frac', prompt: 'Bereken.', expr: r.parts[0], ans: r.val, uw: chainH(r.parts) + noteH('Breng eerst de helen binnen de breuken. Vermenigvuldig dan tellers en noemers.'), hint: 'Bij vermenigvuldigen maak je de breuken niet gelijknamig.', ref: 'blz. 68' });
  } },
  { lv: [1], w: 2, f() {
    const base = properFr([2, 3, 4, 5, 6, 8]).add(coin(0.3) ? R(1, 2) : 0), g = R(2, 6);
    const n = base.n * g, d = base.d * g;
    const parts = [frH(n, d), impH(base)]; if (Math.abs(base.n) > base.d) parts.push(mixH(base));
    return NUM({ mode: 'frac', prompt: 'Vereenvoudig zo ver mogelijk.', expr: frH(n, d), ans: base, uw: chainH(parts) + noteH(`Deel teller en noemer door ${g}.`), ref: 'blz. 64' });
  } },
  { lv: [2], w: 2, f() {
    if (coin()) {
      const N = pick([120, 240, 360, 600, 480]), a = pick([new F(1, 3), new F(1, 4), new F(2, 3), new F(1, 6), new F(2, 5)]), b = pick([new F(1, 4), new F(1, 6), new F(1, 5), new F(1, 10)]);
      if (a.add(b).cmp(1) >= 0 || !a.mul(N).isInt() || !b.mul(N).isInt()) return G['2.2'][5].f();
      const va = a.mul(N).n, vb = b.mul(N).n;
      if (coin()) return NUM({ prompt: `In een zaal kunnen ${N} mensen. De zaal is voor ${impH(a)} deel bezet met volwassenen en voor ${impH(b)} deel met kinderen. Hoeveel lege stoelen zijn er?`, ans: N - va - vb, uw: noteH(`Volwassenen: ${impH(a)} · ${N} = ${va}. Kinderen: ${impH(b)} · ${N} = ${vb}. Leeg: ${N} − ${va} − ${vb} = ${B(N - va - vb)}.`), ref: 'blz. 92' });
      return NUM({ prompt: `In een zaal kunnen ${N} mensen. De zaal is voor ${impH(a)} deel bezet met volwassenen. Hoeveel volwassenen zijn er?`, ans: va, uw: noteH(`${impH(a)} deel van ${N} = ${impH(a)} · ${N} = ${B(va)}.`), ref: 'blz. 92' });
    }
    const a = new F(1, 3), b = new F(1, 4), c = new F(1, 6), N = pick([120, 240, 360]);
    const rest = new F(1).sub(a).sub(b).sub(c);
    return NUM({ prompt: `In een hotel zijn ${N} gasten. ${impH(a)} deel gaat naar een museum, ${impH(b)} deel gaat wandelen en ${impH(c)} deel gaat naar het zwembad. De rest blijft in het hotel. Hoeveel gasten blijven er in het hotel?`, ans: rest.mul(N),
      uw: chainH([`1 − ${impH(a)} − ${impH(b)} − ${impH(c)}`, `${frH(12, 12)} − ${frH(4, 12)} − ${frH(3, 12)} − ${frH(2, 12)}`, frH(3, 12), impH(rest)]) + noteH(`${impH(rest)} deel van ${N} = ${B(rest.mul(N).n)} gasten.`), ref: 'blz. 69' });
  } },
];

G['2.3'] = [
  { lv: [1, 2], w: 3, f() {
    const kinds = [
      () => { const a = -R(20, 90), b = a + pick([-3, -2, 2, 3, 5]); return [F.of(a), intH(a), F.of(b), intH(b)]; },
      () => { const a = -R(5, 60), b = R(1, 40); return coin() ? [F.of(a), intH(a), F.of(b), intH(b)] : [F.of(b), intH(b), F.of(a), intH(a)]; },
      () => { const w = R(1, 6), d1 = R(3, 6), d2 = d1 + R(1, 3); const x = new F(1, d1).add(w), y = new F(1, d2).add(w); return [x, mixH(x), y, mixH(y)]; },
      () => { const w = R(1, 6), x = new F(4, 5).add(w).mul(-1), y = new F(3, 4).add(w).mul(-1); return coin() ? [x, mixH(x), y, mixH(y)] : [y, mixH(y), x, mixH(x)]; },
      () => { const w = R(1, 9), q = pick([[1, 4, '25'], [1, 2, '5'], [3, 4, '75']]); const x = new F(q[0], q[1]).add(w).mul(-1); return [x, mixH(x), x, decH(true, w + ',' + q[2])]; },
      () => { const x = new F(R(1, 3), 4).add(R(1, 9)).mul(-1); return coin() ? [F.of(0), '0', x, mixH(x)] : [x, mixH(x), F.of(0), '0']; },
    ];
    const [x, xh, y, yh] = pick(kinds)();
    const c = x.cmp(y), ans = c < 0 ? 0 : c > 0 ? 1 : 2;
    const why = c === 0 ? 'Ze zijn even groot: het zijn twee schrijfwijzen voor hetzelfde getal.' : `Op de getallenlijn ligt ${c < 0 ? xh : yh} links van ${c < 0 ? yh : xh}. Hoe verder naar links, hoe kleiner.`;
    return MC({ prompt: 'Vul &lt;, &gt; of = in.', expr: `${xh} <span class="blank">…</span> ${yh}`, options: ['&lt;', '&gt;', '='], correct: ans, fixed: true, wide: false, uw: noteH(why), hint: 'Kijk op de getallenlijn: rechts is groter.', ref: 'blz. 70–71' });
  } },
  { lv: [1, 2], w: 2, f() {
    const set = new Map();
    const gens = [() => F.of(R(-20, 20)), () => properFr([2, 3, 4, 5]).mul(coin() ? -1 : 1), () => mixedFr(4, [2, 3, 4, 5]).mul(coin() ? -1 : 1), () => F.of(-R(100, 5000))];
    while (set.size < 5) { const v = pick(gens)(); set.set(v.n + '/' + v.d, v); }
    const vals = [...set.values()].sort((a, b) => a.cmp(b));
    return ORD({ mathItems: true, prompt: 'Zet de getallen in volgorde van grootte. Begin met het kleinste getal.', items: vals.map(mixH), uw: noteH('Van links naar rechts op de getallenlijn: ' + vals.map(mixH).join(' &lt; ')), ref: 'blz. 71' });
  } },
  { lv: [1], w: 4, f() {
    const g = pick([
      () => `${R(2, 20)} + ~${R(2, 20)}`, () => `~${R(2, 20)} + ${R(2, 20)}`, () => `~${R(2, 20)} - ${R(2, 20)}`, () => `${R(2, 20)} - ~${R(2, 20)}`,
      () => `~${R(2, 20)} - ~${R(2, 20)}`, () => `~${R(2, 20)} + ~${R(2, 20)}`, () => { const a = R(2, 15); return `${a} - ${a + R(2, 15)}`; },
    ]);
    return exprQ(g, { max: 100 }, { hint: '+ - is hetzelfde als −, en − - is hetzelfde als +.', ref: 'blz. 74–75' });
  } },
  { lv: [2], w: 5, f() {
    const g = pick([
      () => `${sn(2, 20)} + ~${R(2, 20)} - ~${R(2, 30)}`, () => `${R(2, 15)} - (${sn(2, 30)} + ~${R(2, 30)})`, () => `~${R(2, 20)} - (~${R(2, 15)} - ${R(2, 15)})`,
      () => `${sn(2, 30)} + (${R(2, 9)} - ${R(5, 15)}) - ~${R(2, 30)}`, () => `~${R(2, 30)} - ~${R(2, 30)} - ${R(2, 20)}`, () => `~${R(2, 20)} + ${R(2, 25)} - ~${R(2, 30)}`,
      () => `~${R(2, 10)} - (${sn(2, 10)} + ${sn(2, 10)}) - ${R(2, 9)}`, () => `~${R(2, 20)} - (~${R(2, 20)} - ~${R(2, 12)})`,
    ]);
    return exprQ(g, { max: 200 }, { hint: '+ - is hetzelfde als −, en − - is hetzelfde als +. Werk eerst binnen de haakjes.', ref: 'blz. 75' });
  } },
  { lv: [1, 2], w: 2, f() {
    return pick([
      () => { const t = R(-12, 6), d = R(2, 9), up = coin(); const v = up ? t + d : t - d; return NUM({ prompt: `Het is ${intH(t)} °C. De temperatuur ${up ? 'stijgt' : 'daalt'} ${d} °C. Wat is de nieuwe temperatuur in °C?`, ans: v, uw: noteH(`${intH(t)} ${up ? '+' : '−'} ${d} = ${B(intH(v))} °C. Op de getallenlijn ga je ${d} naar ${up ? 'rechts' : 'links'}.`), ref: 'blz. 72' }); },
      () => { const lo = R(40, 90), hi = R(20, 55); return NUM({ prompt: `De laagste temperatuur op een plek was ${intH(-lo)} °C, de hoogste ${hi} °C. Hoeveel graden is het verschil?`, ans: hi + lo, uw: noteH(`${hi} − ${intH(-lo)} = ${hi} + ${lo} = ${B(hi + lo)} graden.`), ref: 'blz. 75' }); },
      () => { const r = R(50, 200), k = R(20, 150); return NUM({ prompt: `Sandra staat ${r} euro rood op haar bankrekening. Ze krijgt ${k} euro. Hoeveel euro staat er nu op haar rekening?`, ans: k - r, uw: noteH(`${r} euro rood is een tegoed van ${intH(-r)} euro. ${intH(-r)} + ${k} = ${B(intH(k - r))} euro.`), ref: 'blz. 74' }); },
    ])();
  } },
];

G['2.4'] = [
  { lv: [1], w: 4, f() {
    const g = pick([
      () => `${sn(2, 12)} * ${neg(2, 12)}`, () => `${neg(2, 12)} * ${R(2, 12)}`, () => `${neg(2, 12)} * ${neg(2, 12)}`, () => `${pick([10, 11, 12, 15, 20, 25, 30])} * ${neg(2, 9)}`,
      () => `${neg(2, 99)} * ${pick(['0', '1', '~1', '10'])}`, () => { const a = R(2, 12), b = R(2, 12); return `${sn(a * b, a * b)} : ${neg(b, b)}`; },
      () => { const a = R(2, 12), b = R(2, 12); return `~${a * b} : ${sn(b, b)}`; },
    ]);
    return exprQ(g, { max: 900 }, { hint: 'positief · negatief = negatief, negatief · negatief = positief. Bij delen gaat het net zo.', ref: 'blz. 78–79, 81' });
  } },
  { lv: [1, 2], w: 2, f() {
    const k = R(3, 7), fs = []; let negs = 0;
    for (let i = 0; i < k; i++) { const v = R(1, 9), ng = coin(); if (ng) negs++; fs.push(ng ? intH(-v) : String(v)); }
    const pos = negs % 2 === 0;
    return MC({ prompt: 'Je hoeft de uitkomst niet te berekenen. Is de uitkomst positief of negatief?', expr: fs.join(' <span class="op">·</span> '), options: ['Positief', 'Negatief'], correct: pos ? 0 : 1, fixed: true,
      uw: noteH(`Er staan ${negs} negatieve getallen in. Steeds twee negatieve factoren samen geven positief. ${pos ? 'Een even aantal, dus de uitkomst is positief.' : 'Een oneven aantal, dus de uitkomst is negatief.'}`), ref: 'blz. 79' });
  } },
  { lv: [1], w: 2, f() {
    const a = R(4, 9), b = R(2, 9), c = R(2, 9);
    const which = coin();
    return MC({ prompt: `Wat voor min staat er vóór de ${which ? b : c}?`, expr: `${a} <span class="op">−</span> ${b} <span class="op">·</span> ${NEG}${c}`, options: ['Een aftrekmin', 'Een negatieve min'], correct: which ? 0 : 1, fixed: true,
      uw: noteH(`Vóór de ${b} staat een aftrekmin (je trekt iets af). Vóór de ${c} staat een negatieve min (${NEG}${c} is een negatief getal). In het boek is de negatieve min korter.`) + linesH(steps(parse(`${a} - ${b} * ~${c}`))), ref: 'blz. 80' });
  } },
  { lv: [1, 2], w: 5, f(lvl) {
    const g = lvl === 1 ? pick([
      () => `${sn(2, 12)} - ${R(2, 9)} * ${neg(2, 9)}`, () => `${neg(2, 20)} - ${R(2, 9)} * ${R(2, 9)}`, () => `${sn(2, 20)} + ${neg(2, 9)} * ${sn(2, 9)}`,
      () => { const b = R(2, 9); return `${sn(2, 20)} - ${sn(b * R(2, 9), b * 9)} : ${neg(b, b)}`; },
    ]) : pick([
      () => `~${R(10, 30)} - ${R(2, 9)} * ${R(2, 5)} - ${R(1, 9)}`, () => `${sn(2, 12)} * ${neg(2, 9)} - ${R(2, 9)} * ${neg(2, 9)}`,
      () => `~${R(10, 30)} + (${R(1, 5)} - ${R(6, 15)}) * ${neg(2, 9)} + ${R(1, 9)}`, () => `(~${R(10, 20)} + ${R(2, 12)}) * ${neg(2, 6)} - ${R(2, 9)} * ${neg(2, 5)}`,
      () => `${R(10, 30)} - ${R(9, 30)} : ${neg(2, 9)}`, () => `(~${R(10, 30)} - ${R(10, 30)}) : ${neg(2, 6)} - ${R(2, 9)}`,
      () => `~${R(20, 80)} : (${R(2, 5)} * ${neg(2, 5)}) - ${R(10, 30)} : ${R(2, 3)}`, () => `${R(12, 40)} : ${neg(2, 6)} * (${R(2, 9)} - ${R(2, 3)} * ${R(2, 5)} - ${R(1, 9)})`,
      () => `${neg(2, 9)} - (${R(2, 9)} - ${R(2, 9)}) * ${neg(2, 9)} - ${R(1, 9)}`, () => `(${neg(1, 9)} - ${R(2, 9)}) * ${neg(1, 9)} - ${R(2, 9)} * ${neg(2, 9)}`,
    ]);
    return exprQ(g, { max: 250 }, { hint: HINT_VOLGORDE + ' Let op het verschil tussen de aftrekmin en de negatieve min.', ref: 'blz. 80–81' });
  } },
];

function splitV(v, mul = true) { // schrijf v als a + b, a − b of a · b
  const opts = ['+', '-']; const fs = []; for (let f = 2; f <= 9; f++) if (v % f === 0 && Math.abs(v / f) <= 12 && v !== 0) fs.push(f); if (mul && fs.length) opts.push('*', '*');
  const o = pick(opts), s = n => n < 0 ? '~' + (-n) : String(n);
  if (o === '+') { const a = R(-20, 20) || 3; return `${s(a)} + ${s(v - a)}`; }
  if (o === '-') { const b = R(-15, 15) || 4; return `${s(v + b)} - ${s(b)}`; }
  const f = pick(fs) * (coin() ? -1 : 1); return `${s(f)} * ${s(v / f)}`;
}
const dq = (qmax = 9, dmax = 9) => { let q = R(-qmax, qmax) || 2, d = R(-dmax, dmax); if (Math.abs(d) < 2) d = -3; const s = n => n < 0 ? '~' + (-n) : String(n); return `{${s(q * d)}|${s(d)}}`; };
G['2.5'] = [
  { lv: [1], w: 4, f() {
    const g = pick([() => dq(9, 8), () => { const q = R(-9, 9) || -4, d = (R(2, 12)) * (coin() ? -1 : 1); return `{${splitV(q * d)}|${splitV(d)}}`; }, () => { const q = R(-9, 9) || 5, d = R(2, 9) * (coin() ? -1 : 1); return `{${splitV(q * d)}|${splitV(d)}}`; }]);
    return exprQ(g, { max: 300 }, { hint: 'Bij een deelstreep bereken je eerst wat erboven en wat eronder staat.', ref: 'blz. 83' });
  } },
  { lv: [2], w: 4, f() {
    const g = pick([
      () => `${dq(9, 6)} - (${dq(9, 6)} - ${R(1, 9)}) * ${R(2, 4)}`, () => `${dq(9, 6)} * ${R(2, 4)} - ${dq(5, 5)}`,
      () => `${R(2, 5)} * ${dq(9, 9)} - (${dq(9, 5)} - ${R(1, 5)}) * ~1`, () => `${dq(9, 6)} - ${R(2, 9)} * ${neg(2, 5)} + ${R(1, 5)}`,
      () => `${dq(9, 6)} + ${dq(9, 6)} - ${R(2, 7)} * ${neg(2, 5)}`, () => { const q = R(-9, 9) || 3, d = R(2, 9) * (coin() ? -1 : 1); return `{${splitV(q * d)}|${splitV(d, false)}} + ${dq(6, 5)}`; },
    ]);
    return exprQ(g, { max: 300 }, { hint: 'Reken eerst de breuken met een deelstreep uit. Daarna de rekenvolgorde.', ref: 'blz. 83' });
  } },
  { lv: [1, 2], w: 3, f() {
    let base; do { base = properFr([2, 3, 4, 5, 6, 8]).add(coin(0.3) ? R(1, 2) : 0); } while (base.n === 0);
    const g = R(2, 6), n = base.n * g, d = base.d * g, where = pick(['top', 'bot', 'both', 'top']);
    const t = where === 'bot' ? String(n) : NEG + n, b = where === 'top' ? String(d) : NEG + d;
    const ans = where === 'both' ? base : base.mul(-1);
    const parts = [frH(t, b)];
    if (where === 'both') parts.push(frH(n, d)); else parts.push(NEG + frH(n, d));
    parts.push(impH(ans)); if (Math.abs(ans.n) > ans.d) parts.push(mixH(ans));
    return NUM({ mode: 'frac', prompt: 'Vereenvoudig en haal zo mogelijk de helen eruit.', expr: frH(t, b), ans, uw: chainH(parts) + noteH(where === 'both' ? `Negatief gedeeld door negatief is positief, dus laat je eerst beide mintekens weg. Deel daarna teller en noemer door ${g}.` : `Zet eerst het minteken voor de breuk. Deel daarna teller en noemer door ${g}.`), hint: 'Laat in een breuk geen minteken in de teller of de noemer staan.', ref: 'blz. 84' });
  } },
  { lv: [1], w: 4, f() {
    const kind = pick(['gel', 'add', 'mul', 'mul']);
    if (kind === 'mul') {
      const a = properFr().mul(-1), b = properFr().mul(coin() ? -1 : 1), r = mulTwo(T(a), T(b));
      return NUM({ mode: 'frac', prompt: 'Bereken.', expr: r.parts[0], ans: r.val, uw: chainH(r.parts) + noteH(b.n < 0 ? 'Negatief · negatief = positief.' : 'Negatief · positief = negatief.'), hint: 'Bepaal eerst het teken, vermenigvuldig dan tellers en noemers.', ref: 'blz. 85' });
    }
    let a, b, op = pick(['+', '-']);
    if (kind === 'gel') { const d = pick([5, 7, 9, 11, 13]); a = new F(-R(1, d - 1), d); b = new F(R(1, d - 1), d); }
    else { do { a = properFr([2, 3, 4, 5, 6, 8, 9]).mul(-1); b = properFr([2, 3, 4, 5, 6, 8, 9]); } while (lcm(a.d, b.d) > 24); }
    const r = addSub([T(a), T(b)], [op]);
    return NUM({ mode: 'frac', prompt: 'Bereken.', expr: r.parts[0], ans: r.val, uw: chainH(r.parts) + noteH(`Reken met de tellers zoals met negatieve getallen, de noemer blijft gelijk.`), hint: 'Maak eerst gelijknamig. Bedenk bijvoorbeeld dat -5 + 3 = -2.', ref: 'blz. 85' });
  } },
  { lv: [2], w: 5, f() {
    const kind = pick(['mm', 'mm', 'pm', 'int', 'mul']);
    if (kind === 'mul') {
      const a = T(mixedFr(2).mul(coin() ? -1 : 1), true), b = T((coin() ? mixedFr(2) : properFr()).mul(a.v.n > 0 ? -1 : (coin() ? -1 : 1)), true);
      const r = mulTwo(a, b);
      return NUM({ mode: 'frac', prompt: 'Bereken.', expr: r.parts[0], ans: r.val, uw: chainH(r.parts) + noteH('Breng eerst de helen binnen de breuken. Let op het teken.'), ref: 'blz. 85' });
    }
    let terms, ops, r;
    for (let k = 0; k < 200; k++) {
      if (kind === 'mm') { terms = [T(mixedFr(4).mul(-1), true), T(mixedFr(3), true)]; ops = [pick(['+', '-'])]; }
      else if (kind === 'pm') { terms = [T(mixedFr(3), true), T(mixedFr(5), true)]; ops = ['-']; }
      else { terms = coin() ? [T(-R(2, 9)), T(mixedFr(3), true)] : [T(properFr()), T(R(2, 9))]; ops = ['-']; }
      if (terms.map(t => t.v.d).reduce(lcm, 1) > 36) continue;
      r = addSub(terms, ops); if (r.val.n < 0 || kind === 'mm') break;
    }
    return NUM({ mode: 'frac', prompt: 'Bereken.', expr: r.parts[0], ans: r.val, uw: chainH(r.parts) + noteH('Breng eerst de helen binnen de breuk en maak gelijknamig.'), hint: 'Om 2 1/3 − 3 2/5 te berekenen, breng je eerst de helen binnen de breuken.', ref: 'blz. 85' });
  } },
];

export { G };
