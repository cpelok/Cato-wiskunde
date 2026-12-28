// Hoofdstuk 4 Rekenen in de praktijk — toetsstof 4.1ABCD, 4.2AB, 4.3AB.
import {
  R, pick, coin, shuffle, F, NEG, intH, noteH, chainH, B,
  parse, evalT, renT,
  NUM, MC, MCa, ORD,
  D, dH, decStr, roundF, numH, dotsH, decimalsOf, plaatsNaam,
} from '../core/index.js';

const G = {};

// willekeurig kommagetal met k decimalen in [lo, hi]
const rdec = (lo, hi, k) => new F(R(Math.round(lo * 10 ** k), Math.round(hi * 10 ** k)), 10 ** k).red();
const ds = f => decStr(f); // tekst met komma
const fmt = f => dH(f);    // HTML

/* ---------------- getallen in woorden ---------------- */
const EEN = ['', 'een', 'twee', 'drie', 'vier', 'vijf', 'zes', 'zeven', 'acht', 'negen', 'tien', 'elf', 'twaalf', 'dertien', 'veertien', 'vijftien', 'zestien', 'zeventien', 'achttien', 'negentien'];
const TIG = ['', '', 'twintig', 'dertig', 'veertig', 'vijftig', 'zestig', 'zeventig', 'tachtig', 'negentig'];
export function woord(n) {
  if (n === 0) return 'nul';
  if (n < 20) return EEN[n];
  if (n < 100) { const e = n % 10, t = TIG[Math.floor(n / 10)]; if (!e) return t; const w = EEN[e]; return w + (/e$/.test(w) ? 'ën' : 'en') + t; }
  if (n < 1000) { const h = Math.floor(n / 100), r = n % 100; return (h === 1 ? '' : EEN[h]) + 'honderd' + (r ? woord(r) : ''); }
  throw new Error('te groot');
}

/* ---------------- 4.1 Decimale getallen ---------------- */
const PLAATS = ['duizendtallen', 'honderdtallen', 'tientallen', 'eenheden', 'tienden', 'honderdsten', 'duizendsten'];
const WAARDE = [1000, 100, 10, 1, '0,1', '0,01', '0,001'];
const ENKELV = { tienden: 'tiende', honderdsten: 'honderdste', duizendsten: 'duizendste' };

G['4.1'] = [
  { lv: [1, 2], w: 4, f(lvl) { // A: volgorde van grootte
    const base = pick(lvl === 1 ? [0, 1, 5] : [0, 1, 7, 8]), set = new Map();
    while (set.size < (lvl === 1 ? 5 : 7)) {
      const k = R(1, lvl === 1 ? 3 : 4);
      let v = F.of(base).add(new F(R(-150, 150), 1000)); v = roundF(v, k);
      if (v.n < 0) continue;
      if (coin(0.15)) v = F.of(base);
      set.set(ds(v), v);
    }
    const vals = [...set.values()].sort((a, b) => a.cmp(b));
    return ORD({ mathItems: true, prompt: 'Zet de getallen in volgorde van grootte. Begin met het kleinste getal.', items: vals.map(fmt),
      hint: 'Vergelijk eerst de gehelen, dan de decimalen van links naar rechts.',
      uw: noteH(vals.map(fmt).join(' &lt; ')) + noteH('Vergelijk de decimalen van links naar rechts. Een getal met meer decimalen is niet vanzelf groter: 0,099 &lt; 0,1.'), ref: 'blz. 149' });
  } },
  { lv: [1, 2], w: 3, f() { // A: vergelijken
    const kind = pick(['langer', 'langer', 'gelijk', 'nul']);
    let a, b;
    if (kind === 'gelijk') { a = rdec(0.1, 20, 1); b = a; }
    else if (kind === 'nul') { a = rdec(0.1, 9, 2); b = roundF(a, 1); if (b.eq(a)) b = a.add(new F(1, 100)); }
    else { a = rdec(1, 9, 2); b = a.add(new F(R(-9, 9), 1000)); }
    const as = ds(a), bs = kind === 'gelijk' ? ds(b) + '0' : ds(b);
    const c = a.cmp(b), ans = c < 0 ? 0 : c > 0 ? 1 : 2;
    return MC({ prompt: 'Vul &lt;, &gt; of = in.', expr: `${as} <span class="blank">…</span> ${bs}`, options: ['&lt;', '&gt;', '='], correct: ans, fixed: true,
      uw: noteH(c === 0 ? `${as} en ${bs} zijn even groot: een nul achteraan verandert het getal niet.` : `Vergelijk de decimalen van links naar rechts. ${c < 0 ? as : bs} is kleiner dan ${c < 0 ? bs : as}.`), ref: 'blz. 149' });
  } },
  { lv: [1, 2], w: 3, f(lvl) { // A: waarde van het onderstreepte cijfer
    let digits, pos, nInt;
    for (;;) {
      nInt = R(1, 3); const nDec = R(2, 3);
      digits = Array.from({ length: nInt + nDec }, (_, i) => (i === 0 ? R(1, 9) : R(0, 9)));
      pos = R(0, digits.length - 1); if (digits[pos] !== 0 && digits[digits.length - 1] !== 0) break;
    }
    const placeIdx = 3 - (nInt - 1 - pos); // 3 = eenheden
    const place = PLAATS[placeIdx], d = digits[pos];
    const shown = digits.map((x, i) => (i === pos ? `<u>${x}</u>` : String(x)));
    shown.splice(nInt, 0, ',');
    const value = F.of(d).mul(D(String(WAARDE[placeIdx])));
    if (lvl === 1 && coin()) return MCa({ prompt: 'Op welke plaats staat het onderstreepte cijfer?', expr: shown.join(''), uw: noteH(`Van de komma naar rechts: tienden, honderdsten, duizendsten. Het onderstreepte cijfer staat op de plaats van de ${B(place)}.`), ref: 'blz. 149' },
      place, shuffle(PLAATS.filter(p => p !== place && p !== 'duizendtallen')).slice(0, 3));
    const word = placeIdx >= 4 ? `${woord(d)} ${ENKELV[place]}` : '';
    return NUM({ mode: 'dec', prompt: 'Wat is de waarde van het onderstreepte cijfer?', expr: shown.join(''), ans: value,
      uw: noteH(`De ${d} staat op de plaats van de ${place}. De waarde van de ${d} is ${d} · ${WAARDE[placeIdx]} = ${B(fmt(value))}${word ? ` (${word})` : ''}.`), ref: 'blz. 149' });
  } },
  { lv: [1, 2], w: 2, f() { // A: woorden naar cijfers
    const heel = coin(0.8) ? (coin(0.6) ? R(1, 99) : R(100, 400)) : 0, kind = pick(['tiende', 'honderdste', 'honderdste', 'duizendste']);
    const max = kind === 'tiende' ? 9 : kind === 'honderdste' ? 99 : 99;
    let t = R(1, max); if (kind !== 'tiende' && t % 10 === 0) t += 1;
    const k = kind === 'tiende' ? 1 : kind === 'honderdste' ? 2 : 3;
    const v = F.of(heel).add(new F(t, 10 ** k));
    const txt = (heel ? woord(heel) + ' en ' : '') + woord(t) + ' ' + kind;
    return NUM({ mode: 'dec', prompt: `Schrijf met cijfers: <i>${txt}</i>.`, ans: v,
      uw: noteH(`${woord(t)} ${kind} = ${fmt(new F(t, 10 ** k))}. ${heel ? `Samen met ${heel} is dat ${B(fmt(v))}.` : `Dus ${B(fmt(v))}.`}`), ref: 'blz. 149' });
  } },
  { lv: [1, 2], w: 2, f(lvl) { // A: getal ertussen, midden, aantal gehele getallen
    const kind = pick(lvl === 1 ? ['tussen', 'midden'] : ['tussen', 'midden', 'gehele']);
    if (kind === 'tussen') {
      const k = R(1, 2), a = rdec(0.5, 9, k), b = a.add(new F(1, 10 ** k));
      return NUM({ mode: 'dec', prompt: `Noem een getal dat tussen ${fmt(a)} en ${fmt(b)} ligt.`, ans: a.add(new F(1, 2 * 10 ** k)), range: [a, b],
        hint: 'Zet er een decimaal achter. Bijvoorbeeld: tussen 5,3 en 5,4 ligt 5,35.',
        uw: noteH(`Bijvoorbeeld ${B(fmt(roundF(a.add(new F(1, 2 * 10 ** k)), k + 1)))}. Alles wat groter is dan ${fmt(a)} en kleiner dan ${fmt(b)} is goed, zoals ${fmt(a.add(new F(1, 10 ** (k + 1))))} of ${fmt(a.add(new F(9, 10 ** (k + 1))))}.`), ref: 'blz. 150' });
    }
    if (kind === 'midden') {
      const a = rdec(1, 9, 1), b = a.add(new F(R(1, 9), 10)), m = a.add(b).mul(new F(1, 2));
      return NUM({ mode: 'dec', prompt: `Welk getal ligt precies midden tussen ${fmt(a)} en ${fmt(b)}?`, ans: m,
        uw: noteH(`Het verschil is ${fmt(b.sub(a))}. De helft daarvan is ${fmt(b.sub(a).mul(new F(1, 2)))}. ${fmt(a)} + ${fmt(b.sub(a).mul(new F(1, 2)))} = ${B(fmt(m))}.`), ref: 'blz. 150' });
    }
    const a = rdec(1, 9, 2), b = rdec(12, 30, 2);
    const lo = Math.floor(a.v) + 1, hi = Math.ceil(b.v) - 1, n = hi - lo + 1;
    return NUM({ prompt: `Hoeveel gehele getallen liggen er tussen ${fmt(a)} en ${fmt(b)}?`, ans: n, uw: noteH(`Het eerste gehele getal is ${lo}, het laatste ${hi}. Van ${lo} tot en met ${hi} zijn ${hi} − ${lo} + 1 = ${B(n)} getallen.`), ref: 'blz. 150' });
  } },
  { lv: [1, 2], w: 4, f(lvl) { // B: komma verschuiven
    const p = pick(lvl === 1 ? [1, 2, 3] : [2, 3, 4, 5]), m = 10 ** p, mul = coin();
    const k = R(0, 3), x = k === 0 ? F.of(R(2, 9999)) : rdec(0.01, 99, k);
    if (x.eq(0)) return G['4.1'][5].f(lvl);
    const ans = mul ? x.mul(m) : x.mul(new F(1, m));
    if (decimalsOf(ans) > 6) return G['4.1'][5].f(lvl);
    const mh = fmt(F.of(m)), op = mul ? '·' : ':';
    return NUM({ mode: 'dec', prompt: 'Bereken zonder rekenmachine.', expr: mul && coin(0.3) ? `${mh} · ${fmt(x)}` : `${fmt(x)} ${op} ${mh}`, ans,
      hint: mul ? 'Bij vermenigvuldigen met 10, 100, 1000 schuift de komma naar rechts.' : 'Bij delen door 10, 100, 1000 schuift de komma naar links.',
      uw: noteH(`Bij ${mul ? 'vermenigvuldigen met' : 'delen door'} ${mh} verschuif je de komma ${p} ${p === 1 ? 'plaats' : 'plaatsen'} naar ${mul ? 'rechts' : 'links'}${(mul ? decimalsOf(x) < p : String(Math.floor(x.v)).length <= p) ? '. Soms moet je nullen toevoegen' : ''}. Dus ${B(fmt(ans))}.`), ref: 'blz. 151' });
  } },
  { lv: [2], w: 1, f() { // B: terugrekenen / geld
    if (coin()) {
      const p = pick([2, 3, 4]), m = 10 ** p, y = rdec(0.01, 9, 3), x = y.mul(m);
      return NUM({ mode: 'dec', prompt: `Floris kiest een getal. Als hij het door ${fmt(F.of(m))} deelt, krijgt hij ${fmt(y)}. Welk getal koos hij?`, ans: x, uw: noteH(`Terugrekenen: vermenigvuldig ${fmt(y)} met ${fmt(F.of(m))}. De komma gaat ${p} plaatsen naar rechts: ${B(fmt(x))}.`), ref: 'blz. 151' });
    }
    const price = rdec(1, 9.99, 2), n = pick([10, 100]);
    const cent = price.mul(100).mul(new F(1, n));
    return NUM({ mode: 'dec', prompt: `Een pak van ${n} stuks kost €${ds(price)}. Hoeveel cent kost één stuk?`, ans: cent, uw: noteH(`€${ds(price)} = ${fmt(price.mul(100))} cent. ${fmt(price.mul(100))} : ${n} = ${B(fmt(cent))} cent.`), ref: 'blz. 151' });
  } },
  { lv: [1, 2], w: 5, f(lvl) { // C: afronden op decimalen
    const places = pick(lvl === 1 ? [0, 1, 2] : [0, 1, 2, 3]);
    let x;
    for (;;) {
      x = rdec(0.1, lvl === 1 ? 99 : 2999, R(places + 1, places + 3));
      const r = roundF(x, places);
      if (r.eq(x)) continue;
      // vaker een geval met een nul achteraan (8,03 → 8,0)
      if (places > 0 && coin(0.35) && decStr(r, places).slice(-1) !== '0') continue;
      break;
    }
    const r = roundF(x, places), s = decStr(x, null, false), ci = s.indexOf(',');
    const look = s[ci + places + 1], up = +look >= 5;
    const lookName = ['eerste', 'tweede', 'derde', 'vierde'][places];
    return NUM({ mode: 'dec', prompt: `Rond ${fmt(x)} af op ${plaatsNaam(places)}.`, ans: r, places, exact: x,
      hint: `Kijk naar de ${lookName} decimaal. 5 of groter: naar boven. Kleiner dan 5: naar beneden.`,
      uw: noteH(`Bij afronden op ${plaatsNaam(places)} kijk je naar de ${lookName} decimaal. Dat is een ${look}, ${up ? '5 of groter, dus naar boven' : 'kleiner dan 5, dus naar beneden'}: ${B(dH(r, places))}.`) +
        (places > 0 && decStr(r, places).slice(-1) === '0' ? noteH(`Let op: bij afronden op ${plaatsNaam(places)} noteer je precies ${places === 1 ? 'één decimaal' : places + ' decimalen'}, dus ${dH(r, places)} en niet ${fmt(r)}.`) : ''), ref: 'blz. 152' });
  } },
  { lv: [1, 2], w: 4, f(lvl) { // D: grote getallen afronden
    const p = pick(lvl === 1 ? [-1, -2, -3] : [-2, -3, -4, -6]);
    let x;
    for (;;) { x = F.of(R(1_000_000, 9_999_999)); if (!roundF(x, p).eq(x)) break; }
    const s = String(x.v), look = s[s.length + p], up = +look >= 5;
    const lookName = { '-1': 'eenheden', '-2': 'tientallen', '-3': 'honderdtallen', '-4': 'duizendtallen', '-6': 'honderdduizendtallen' }[p];
    const r = roundF(x, p);
    return NUM({ prompt: `Rond ${fmt(x)} af op ${plaatsNaam(p)}.`, ans: r, hint: `Kijk naar het cijfer van de ${lookName}.`,
      uw: noteH(`Afronden op ${plaatsNaam(p)}? Kijk naar het cijfer van de ${lookName}: een ${look}. Dat is ${up ? '5 of groter, dus naar boven' : 'kleiner dan 5, dus naar beneden'}. ${fmt(x)} wordt ${B(fmt(r))}.`), ref: 'blz. 154' });
  } },
  { lv: [1], w: 1, f() { // D: nullen
    const w = pick([['duizend', 3], ['miljoen', 6], ['miljard', 9], ['biljoen', 12]]);
    return NUM({ prompt: `Hoeveel nullen heeft een ${w[0]}?`, ans: w[1], uw: noteH(`${w[0]} = ${fmt(F.of(10 ** w[1]))}: ${B(w[1])} nullen. Duizend 3, miljoen 6, miljard 9, biljoen 12.`), ref: 'blz. 154' });
  } },
];

/* ---------------- 4.2 De rekenmachine ---------------- */
const KEY = t => `<span class="kk">${t}</span>`;
function keysH(seq) { return `<span class="keys-seq">${seq.map(KEY).join('')}</span>`; }
// zet een eenvoudige som om naar toetsen; negNeg = negatieve min met (−) of met −
function toKeys(str, negKey = '(−)') {
  const out = [];
  for (let i = 0; i < str.length; i++) {
    const c = str[i];
    if (c === ' ') continue;
    if (c === '~') { out.push(negKey); continue; }
    if (c === ',') { out.push('.'); continue; }
    if (c === '*') { out.push('×'); continue; }
    if (c === ':') { out.push('÷'); continue; }
    if (c === '-') { out.push('−'); continue; }
    out.push(c);
  }
  return [...out, '='];
}
const sdec = (lo, hi, k) => { const v = rdec(lo, hi, k); return { v, s: decStr(v, null, false) }; };
const CALC = [ // {ev: rekenstring}
  () => { const a = sdec(1, 30, 2), b = sdec(1, 9, 1); return `${a.s} * ${b.s}`; },
  () => { const a = sdec(1, 15, 1), b = sdec(1, 9, 1), c = sdec(0.5, 5, 1); return `${a.s} - (~${b.s} - ${c.s})`; },
  () => { const a = sdec(1, 15, 2), b = R(20, 90), c = R(2, 9); return `${a.s} - ${b} : ${c}`; },
  () => { const a = sdec(0.5, 5, 1), b = sdec(1, 9, 2), c = sdec(1, 5, 2), d = sdec(1, 20, 2); return `(~${a.s} - ${b.s}) : ${c.s} - ${d.s}`; },
  () => { const a = R(-90, -20), b = R(20, 60), c = R(100, 800); return `~${-a} - ${b} * ~${c}`; },
  () => { const a = sdec(1, 9, 1), b = sdec(5, 15, 1), c = sdec(1, 5, 1), d = sdec(1, 4, 1); return `${a.s} - {${b.s} - ${c.s}|${d.s}}`; },
  () => { const a = sdec(1, 9, 1), b = sdec(3, 12, 1), c = sdec(10, 20, 2), d = sdec(10, 40, 1), e = R(5, 20); return `{${a.s} - ${b.s}|${c.s} - ${d.s} : ${e}}`; },
];
G['4.2'] = [
  { lv: [1, 2], w: 5, f(lvl) {
    for (let k = 0; k < 500; k++) {
      const ev = pick(lvl === 1 ? CALC.slice(0, 4) : CALC)();
      let L, v; try { L = parse(ev); v = evalT(L); } catch (e) { continue; }
      if (Math.abs(v.v) > 100000 || Math.abs(v.v) < 0.05) continue;
      const dec = decimalsOf(v), exact = dec >= 0 && dec <= 2;
      if (exact) {
        return NUM({ mode: 'dec', prompt: 'Bereken met je rekenmachine.', expr: renT(L), ans: v, calc: true,
          hint: 'Voor een negatief getal gebruik je de toets (−), voor aftrekken de toets −.', uw: noteH(`Op je rekenmachine komt er ${B(fmt(v))} uit.`) + noteH(`Intikken: ${keysH(toKeys(ev))}`), ref: 'blz. 156' });
      }
      const r = roundF(v, 2);
      const m = v.mul(1000); if (m.isInt() && Math.abs(m.n) % 10 === 5) continue; // geen twijfelgeval precies op de helft
      return NUM({ mode: 'dec', prompt: 'Bereken met je rekenmachine. Rond af op twee decimalen.', expr: renT(L), ans: r, places: 2, exact: v, calc: true,
        hint: ev.includes('{') ? 'Bij een deelstreep gebruik je de breuktoets, of je zet haakjes om de teller en de noemer.' : 'Voor een negatief getal gebruik je de toets (−), voor aftrekken de toets −.',
        uw: noteH(`Op je rekenmachine komt er ${dotsH(v, 5)} uit. Afgerond op twee decimalen: ${B(dH(r, 2))}.`) + (ev.includes('{') ? '' : noteH(`Intikken: ${keysH(toKeys(ev))}`)), ref: 'blz. 156' });
    }
    throw new Error('geen som');
  } },
  { lv: [1, 2], w: 2, f() { // A: welke toetsen
    const a = sdec(3, 12, 1).s, b = sdec(1, 5, 1).s, c = sdec(1, 5, 1).s;
    const ev = `${a} - (~${b} - ${c})`, L = parse(ev);
    const ok = keysH(toKeys(ev)), w1 = keysH(toKeys(ev, '−')), w2 = keysH(toKeys(`${a} - ~${b} - ${c}`)), w3 = keysH(toKeys(ev).map(k => (k === '−' ? '(−)' : k === '(−)' ? '−' : k)));
    return MCa({ prompt: 'Welke toetsen tik je in op je rekenmachine?', expr: renT(L), uw: noteH('Er zijn twee mintekens op de rekenmachine: de aftrekmin − en de negatieve min (−). Voor een negatief getal gebruik je (−). Vergeet de haakjes niet.'), ref: 'blz. 156' }, ok, [w1, w2, w3]);
  } },
  { lv: [1], w: 1, f() { // A: deelstreep als deling
    const a = sdec(5, 12, 2).s, b = sdec(2, 6, 1).s, c = sdec(1, 3, 1).s;
    const L = parse(`{${a}|${b} + ${c}}`), opt = s => renT(parse(s));
    return MCa({ prompt: `Je wilt ${renT(L)} uitrekenen zonder breuktoets. Wat tik je in?`, uw: noteH(`Een deelstreep betekent delen, en wat onder de streep staat reken je eerst uit. Daarom zet je haakjes: ${opt(`${a} : (${b} + ${c})`)}.`), ref: 'blz. 156' },
      opt(`${a} : (${b} + ${c})`), [opt(`${a} : ${b} + ${c}`), opt(`(${a} : ${b}) + ${c}`), opt(`${a} * (${b} + ${c})`)]);
  } },
  { lv: [1, 2], w: 4, f() { // B: schatten
    const NICE = [[2, 3, 4, 5, 6, 8], [10, 20, 30, 40, 50], [100, 200, 300, 400, 500]];
    for (let g = 0; g < 200; g++) {
      const mul = coin();
      let A = pick(pick(NICE)), Bn = pick(pick(NICE.slice(0, 2)));
      if (!mul && (A % Bn !== 0 || A / Bn < 2)) continue;
      const wig = (N) => { const k = N >= 100 ? 1 : 2; const v = rdec(N * 0.95, N * 1.05, k); return v.eq(N) ? v.add(new F(3, 10 ** k)) : v; };
      const a = wig(A), b = wig(Bn), est = mul ? A * Bn : A / Bn;
      const v = mul ? a.mul(b) : a.mul(new F(b.d, b.n));
      const opts = [est, est * 10, est / 10, est * 100].map(x => fmt(D(String(x).replace('.', ','))));
      return MCa({ prompt: `Schat de uitkomst zonder rekenmachine: ${fmt(a)} ${mul ? '·' : ':'} ${fmt(b)}.`, uw: noteH(`${fmt(a)} is ongeveer ${A} en ${fmt(b)} is ongeveer ${Bn}. ${A} ${mul ? '·' : ':'} ${Bn} = ${B(fmt(D(String(est))))}. (Met de rekenmachine: ${dotsH(v, 3)})`), ref: 'blz. 157' },
        opts[0], opts.slice(1));
    }
    throw new Error('geen schatting');
  } },
  { lv: [2], w: 2, f() { // B: meer of minder
    for (let g = 0; g < 200; g++) {
      const A = pick([5, 10, 20, 25, 50]), Bn = pick([2, 3, 4, 5, 8]), T = A * Bn, below = coin();
      const a = below ? rdec(A * 0.9, A * 0.99, 2) : rdec(A * 1.01, A * 1.1, 2), b = below ? rdec(Bn * 0.85, Bn * 0.98, 1) : rdec(Bn * 1.02, Bn * 1.15, 1);
      const v = a.mul(b);
      if (Math.abs(v.v - T) < T * 0.03) continue;
      return MC({ prompt: `Is ${fmt(a)} · ${fmt(b)} meer of minder dan ${T}? Bereken het niet, maar schat.`, options: ['meer', 'minder'], correct: below ? 1 : 0, fixed: true,
        uw: noteH(`${fmt(a)} is ${below ? 'iets minder dan' : 'iets meer dan'} ${A} en ${fmt(b)} is ${below ? 'minder dan' : 'meer dan'} ${Bn}. ${A} · ${Bn} = ${T}, dus de uitkomst is ${B(below ? 'minder' : 'meer')} dan ${T}. (Rekenmachine: ${fmt(v)})`), ref: 'blz. 158' });
    }
    throw new Error('geen');
  } },
  { lv: [2], w: 2, f() { // B: welke kan niet kloppen
    const rows = [];
    for (let i = 0; i < 4; i++) {
      const a = rdec(10, 90, 1), b = rdec(1.5, 9, 1), mul = true;
      const v = a.mul(b);
      rows.push({ a, b, mul, v });
    }
    const bad = R(0, 3), big = coin(); rows[bad] = { ...rows[bad], v: rows[bad].v.mul(big ? 10 : new F(1, 10)) };
    const line = r => `${fmt(r.a)} ${r.mul ? '·' : ':'} ${fmt(r.b)} = ${fmt(r.v)}`;
    const r = rows[bad], est = `${Math.round(r.a.v / 10) * 10} ${r.mul ? '·' : ':'} ${Math.round(r.b.v)}`;
    return MC({ prompt: 'Ashley maakt een proefwerk. Hieronder staan vier van haar uitkomsten. Bij één berekening heeft ze iets verkeerd ingetikt. Gebruik schattingen: welke kan niet kloppen?', options: rows.map(line), correct: bad,
      uw: noteH(`Schat: ${est} = ${Math.round(r.a.v / 10) * 10 * Math.round(r.b.v)}. De uitkomst ${fmt(r.v)} is 10 keer te ${big ? 'groot' : 'klein'}. Goed is ${fmt(big ? r.v.mul(new F(1, 10)) : r.v.mul(10))}.`), ref: 'blz. 158' });
  } },
];

/* ---------------- 4.3 Rekenen in praktische situaties ---------------- */
const PRAKT = [
  () => { const k = pick([4, 5, 6]); let n; do { n = R(20, 34); } while (n % k === 0); return { up: true, n, k, q: `De ${n} leerlingen van klas 1E gaan roeien. In een roeiboot kunnen maximaal ${k} personen. Hoeveel boten zijn er nodig?`, ev: `${n} : ${k}`, ok: x => `Met ${x - 1} boten kunnen er maar ${(x - 1) * k} leerlingen mee. Er zijn dus ${B(x)} boten nodig.` }; },
  () => { const k = pick([6, 7, 8]); let n; do { n = R(15, 40); } while (n % k === 0); return { up: true, n, k, q: `Er wachten ${n} mensen op de begane grond voor een lift. Per keer kunnen er ${k} mensen mee. Hoe vaak moet de lift omhoog om iedereen naar boven te brengen?`, ev: `${n} : ${k}`, ok: x => `Na ${x - 1} keer zijn er pas ${(x - 1) * k} mensen boven. De lift moet dus ${B(x)} keer omhoog.` }; },
  () => { const k = pick([20, 25]); let n; do { n = R(110, 260); } while (n % k === 0); return { up: true, n, k, q: `Meneer Smit wil zijn keuken betegelen. Hij heeft ${n} tegels nodig. De tegels zitten in dozen van ${k} stuks. Hoeveel dozen moet hij kopen?`, ev: `${n} : ${k}`, ok: x => `Met ${x - 1} dozen heeft hij maar ${(x - 1) * k} tegels, te weinig. Hij moet ${B(x)} dozen kopen.` }; },
  () => { const k = pick([20, 22, 24]); let n; do { n = R(100, 200); } while (n % k === 0); return { up: true, n, k, q: `Op een zomerse dag staan er ${n} auto’s in de rij voor een veerboot. De veerboot kan per overtocht ${k} auto’s meenemen. Hoeveel overtochten zijn er nodig om alle auto’s aan de overkant te krijgen?`, ev: `${n} : ${k}`, ok: x => `Na ${x - 1} overtochten staan er nog auto’s in de rij. Er zijn ${B(x)} overtochten nodig.` }; },
  () => { const p = pick(['0,80', '0,75', '0,65', '0,90']), budget = rdec(2, 6, 2); const pv = D(p); if (budget.mul(new F(pv.d, pv.n)).isInt()) return PRAKT[4](); return { up: false, n: budget, k: pv, q: `Je hebt €${decStr(budget)} in je portemonnee. Een chocoladereep kost €${p}. Hoeveel repen kun je kopen?`, ev: `${decStr(budget, null, false)} : ${p}`, ok: x => `Voor ${x + 1} repen heb je niet genoeg geld. Je kunt dus ${B(x)} repen kopen.` }; },
  () => { const L = pick(['3,80', '2,50', '4,20', '3,00']), k = pick([45, 55, 65, 70]); const cm = D(L).mul(100); if (cm.mul(new F(1, k)).isInt()) return PRAKT[5](); return { up: false, n: cm, k, q: `Jeroen heeft een plank hout van ${L} meter. Hoeveel kleinere planken van ${k} cm kan hij hieruit zagen?`, pre: `${L} m = ${decStr(cm)} cm. `, ev: `${decStr(cm)} : ${k}`, ok: x => `Een stuk van ${x + 1} planken past niet meer. Dus ${B(x)} planken.` }; },
  () => { const p = pick(['6,95', '7,50', '5,99', '8,25']), budget = rdec(40, 70, 2); const pv = D(p); if (budget.mul(new F(pv.d, pv.n)).isInt()) return PRAKT[6](); return { up: false, n: budget, k: pv, q: `Marja bezoekt de stripboekenbeurs. Ze wil stripboeken kopen die ${p} euro per stuk kosten. Marja heeft ${decStr(budget)} euro te besteden. Hoeveel stripboeken kan ze kopen?`, ev: `${decStr(budget, null, false)} : ${p}`, ok: x => `Voor ${x + 1} stripboeken heeft ze te weinig geld. Ze kan ${B(x)} stripboeken kopen.` }; },
  () => { const k = 6; let n; do { n = R(20, 40); } while (n % k === 0); return { up: false, n, k, q: `Bij gym zijn er ${n} leerlingen. Ze vormen teams van zes. Hoeveel volledige teams kunnen ze vormen?`, ev: `${n} : ${k}`, ok: x => `Voor ${x + 1} teams zijn er te weinig leerlingen. Ze kunnen ${B(x)} teams vormen.` }; },
];
const W = ['', 'één', 'twee', 'drie', 'vier', 'vijf', 'zes', 'zeven', 'acht', 'negen', 'tien'];
const BIG = [['duizend', 3], ['miljoen', 6], ['miljard', 9], ['biljoen', 12]];
G['4.3'] = [
  { lv: [1, 2], w: 5, f() {
    const c = pick(PRAKT)(), v = evalT(parse(c.ev)), ans = c.up ? Math.ceil(v.v) : Math.floor(v.v);
    return NUM({ prompt: c.q, ans, hint: 'Reken het uit en bedenk dan: moet je naar boven of naar beneden afronden?',
      uw: noteH(`${c.pre || ''}${renT(parse(c.ev))} = ${dotsH(v, 3)} ${c.ok(ans)}`) + noteH(c.up ? 'Hier rond je naar boven af, want iedereen moet mee.' : 'Hier rond je naar beneden af, want een deel telt niet.'), ref: 'blz. 159' });
  } },
  { lv: [1], w: 2, f() {
    const c = pick(PRAKT)();
    return MC({ prompt: `${c.q}<br><br>Moet je hier naar boven of naar beneden afronden?`, options: ['naar boven', 'naar beneden'], correct: c.up ? 0 : 1, fixed: true,
      uw: noteH(c.up ? 'Naar boven: anders kan niet iedereen of alles mee.' : 'Naar beneden: een halve reep, plank of team telt niet.'), ref: 'blz. 159' });
  } },
  { lv: [1, 2], w: 3, f(lvl) { // B: schrijf met cijfers
    const kind = pick(lvl === 1 ? ['heel', 'komma', 'half'] : ['komma', 'komma', 'half', 'woord']);
    let txt, v;
    if (kind === 'heel') { const [w, p] = pick(BIG.slice(0, 3)), n = pick([3, 12, 35, 122, 300]); txt = `${n} ${w}`; v = F.of(n * 10 ** p); }
    else if (kind === 'komma') { const [w, p] = pick(BIG.slice(1)), x = p === 12 ? rdec(1, 4, 1) : rdec(0.1, 20, R(1, 2)); txt = `${decStr(x)} ${w}`; v = x.mul(10 ** p); }
    else if (kind === 'half') { const [w, p] = pick(BIG.slice(1, 3)); txt = `een half ${w}`; v = F.of(10 ** p / 2); }
    else { const n = pick([30, 40, 250, 600]); txt = `${woord(n)}duizend`; v = F.of(n * 1000); }
    return NUM({ prompt: `Schrijf alleen met cijfers: <i>${txt}</i>.`, ans: v, uw: noteH(`${txt} = ${B(fmt(v))}. Duizend = 1000, miljoen = 1 000 000 (6 nullen), miljard = 1 000 000 000 (9 nullen), biljoen: 12 nullen.`), ref: 'blz. 161' });
  } },
  { lv: [2], w: 2, f() { // B: met het woord
    const [w, p] = pick(BIG.slice(1, 3)), x = rdec(1, 99, R(0, 1)), v = x.mul(10 ** p);
    return NUM({ mode: 'dec', prompt: `Schrijf ${fmt(v)} met het woord <i>${w}</i>. Vul in: ${fmt(v)} = … ${w}.`, ans: x, unit: w,
      uw: noteH(`Een ${w} heeft ${p} nullen. Haal ${p} nullen weg (komma ${p} plaatsen naar links): ${B(fmt(x))} ${w}.`), ref: 'blz. 161' });
  } },
  { lv: [1, 2], w: 3, f() { // B: rekenen met grote getallen
    if (coin()) {
      const tot = R(15, 19), part = rdec(5, 9, 1);
      return NUM({ mode: 'dec', prompt: `In 2024 had Nederland ${tot} miljoen inwoners. Daarvan waren er ${fmt(part)} miljoen getrouwd. Hoeveel miljoen inwoners waren er niet getrouwd?`, ans: F.of(tot).sub(part), unit: 'miljoen',
        uw: noteH(`${tot} − ${fmt(part)} = ${B(fmt(F.of(tot).sub(part)))}, dus ${fmt(F.of(tot).sub(part))} miljoen. Je hoeft niet alle nullen op te schrijven.`), ref: 'blz. 161' });
    }
    const n = R(3, 25), x = rdec(1, 20, 1), w = pick(['miljoen', 'miljard']), v = x.mul(n);
    return NUM({ mode: 'dec', prompt: `Bereken ${n} · ${fmt(x)} ${w}. Geef je antwoord in ${w}en.`, ans: v, unit: w,
      uw: noteH(`Tik ${n} × ${decStr(x)} in: ${fmt(v)}. Het antwoord is dus ${B(fmt(v))} ${w}. Je hoeft niet alle nullen van ${w} in te tikken.`), ref: 'blz. 161' });
  } },
];

export { G };
