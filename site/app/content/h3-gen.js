// Hoofdstuk 3 Grafieken en formules — toetsstof 3.1A, 3.3A, 3.4AB, 3.5A.
// Afspraken uit het boek: zie CLAUDE.md en docs/boekafspraken.md.
import {
  R, pick, coin, shuffle, F, NEG, opH, intH, noteH, chainH, B,
  parse, steps, renT, linesH, allNums, decimalsOf,
  NUM, MC, MCa, ORD, WAAR, COORD, TABLE, TAP,
  D, dH, numH, coordH, ptH, gridSVG, graphSVG,
} from '../core/index.js';

const G = {};
const LT = 'ABCDEFGHKLMNPQRSTUVW'.split('');
const Li = l => `<i>${l}</i>`;
const strip = h => h.replace(/<[^>]+>/g, '');

/* ---------------- 3.1 Assenstelsels ---------------- */
function way(x, y) {
  const hx = x === 0 ? '' : `${Math.abs(x)} naar ${x > 0 ? 'rechts' : 'links'}`;
  const hy = y === 0 ? '' : `${Math.abs(y)} ${y > 0 ? 'omhoog' : 'omlaag'}`;
  if (hx && hy) return `ga je eerst ${hx} en dan ${hy}`;
  if (hx) return `ga je alleen ${hx}`;
  if (hy) return `ga je alleen ${hy}`;
  return 'blijf je gewoon in O';
}
function randPts(n, xr, yr, o = {}) {
  const out = [], seen = new Set();
  let guard = 0;
  while (out.length < n && guard++ < 500) {
    let x = R(xr[0], xr[1]), y = R(yr[0], yr[1]);
    if (o.axisChance && coin(o.axisChance)) { if (coin()) x = 0; else y = 0; }
    if (x === 0 && y === 0) continue;
    const k = x + ',' + y; if (seen.has(k)) continue;
    seen.add(k); out.push({ x, y });
  }
  return out;
}
const rng = lvl => lvl === 1 ? { xmin: -4, xmax: 4, ymin: -3, ymax: 3 } : { xmin: -6, xmax: 6, ymin: -4, ymax: 5 };

G['3.1'] = [
  { lv: [1, 2], w: 4, f(lvl) {
    const g = rng(lvl), names = shuffle(LT).slice(0, 4);
    const pts = randPts(4, [g.xmin, g.xmax], [g.ymin, g.ymax], { axisChance: 0.2 }).map((p, i) => ({ ...p, label: names[i] }));
    const t = pick(pts);
    return COORD({ prompt: `Wat zijn de coördinaten van punt ${Li(t.label)}?`, fig: gridSVG({ ...g, points: pts }), ans: [t.x, t.y],
      hint: 'Eerst de x-coördinaat (naar rechts of links), dan de y-coördinaat (omhoog of omlaag).',
      uw: noteH(`Vanuit O naar ${Li(t.label)} ${way(t.x, t.y)}. Dus ${Li(t.label)} is het punt ${ptH(t.x, t.y)}.`), ref: 'blz. 106' });
  } },
  { lv: [1, 2], w: 3, f(lvl) {
    const g = rng(lvl), [p] = randPts(1, [g.xmin, g.xmax], [g.ymin, g.ymax], { axisChance: 0.25 }), l = pick(['P', 'Q', 'R', 'S', 'T']);
    return TAP({ prompt: `Tik in het assenstelsel het punt ${Li(l)}${ptH(p.x, p.y)} aan.`, fig: gridSVG({ ...g, tap: true }), grid: g, ans: [p.x, p.y], tapLabel: l,
      hint: 'Begin in O. Het eerste getal zegt hoeveel je naar rechts of links gaat.',
      uw: noteH(`${Li(l)}${ptH(p.x, p.y)} betekent: vanuit O ${way(p.x, p.y)}.`) + gridSVG({ ...g, points: [{ ...p, label: l }] }), ref: 'blz. 106' });
  } },
  { lv: [1], w: 2, f() {
    const g = rng(1), names = shuffle(LT).slice(0, 4);
    const pts = randPts(4, [g.xmin, g.xmax], [g.ymin, g.ymax], { axisChance: 0.35 }).map((p, i) => ({ ...p, label: names[i] }));
    const t = pick(pts);
    return MC({ prompt: `Welke letter staat bij het punt ${ptH(t.x, t.y)}?`, fig: gridSVG({ ...g, points: pts }), options: names.map(Li), correct: names.indexOf(t.label),
      uw: noteH(`Bij ${ptH(t.x, t.y)} ${way(t.x, t.y)} vanuit O. Daar staat ${Li(t.label)}.`), ref: 'blz. 106' });
  } },
  { lv: [1], w: 2, f() {
    let x = R(1, 5) * (coin() ? -1 : 1), y = R(1, 4) * (coin() ? -1 : 1);
    if (Math.abs(x) === Math.abs(y)) y = y > 0 ? y + 1 : y - 1;
    const opt = (a, b) => `${way(a, b).replace('ga je ', '')}`;
    return MCa({ prompt: `Om vanuit O in het punt ${ptH(x, y)} te komen, ga je…`, uw: noteH(`Het eerste getal is de x-coördinaat: ${Math.abs(x)} naar ${x > 0 ? 'rechts' : 'links'}. Het tweede getal is de y-coördinaat: ${Math.abs(y)} ${y > 0 ? 'omhoog' : 'omlaag'}.`), ref: 'blz. 106' },
      opt(x, y), [opt(y, x), opt(-x, y), opt(x, -y)].filter((s, i, a) => a.indexOf(s) === i && s !== opt(x, y)));
  } },
  { lv: [1, 2], w: 3, f(lvl) {
    const big = lvl === 2 && coin(0.6);
    const x = big ? R(3, 40) : R(-4, 5), y = big ? R(5, 90) : R(-3, 4), n = R(2, 6), dir = pick(['rechts', 'links', 'boven', 'onder']);
    const nx = x + (dir === 'rechts' ? n : dir === 'links' ? -n : 0), ny = y + (dir === 'boven' ? n : dir === 'onder' ? -n : 0);
    const woord = ['', 'één', 'twee', 'drie', 'vier', 'vijf', 'zes'][n], K = pick(['K', 'A', 'B', 'C']), L = pick(['L', 'M', 'N', 'P']);
    const hor = dir === 'rechts' || dir === 'links';
    return COORD({ prompt: `Punt ${Li(L)} ligt ${woord} hokjes ${dir} van punt ${Li(K)}${ptH(x, y)}.${big ? ' Beantwoord dit zonder te tekenen.' : ''} Wat zijn de coördinaten van ${Li(L)}?`, ans: [nx, ny],
      uw: noteH(hor ? `Naar ${dir} verandert alleen de x-coördinaat: ${intH(x)} ${dir === 'rechts' ? '+' : '−'} ${n} = ${intH(nx)}. Dus ${Li(L)} is het punt ${ptH(nx, ny)}.`
        : `Naar ${dir === 'boven' ? 'boven' : 'onder'} verandert alleen de y-coördinaat: ${intH(y)} ${dir === 'boven' ? '+' : '−'} ${n} = ${intH(ny)}. Dus ${Li(L)} is het punt ${ptH(nx, ny)}.`), ref: 'blz. 107' });
  } },
  { lv: [1, 2], w: 3, f(lvl) {
    const kind = pick(lvl === 1 ? ['regel', 'opx', 'opy', 'oorsprong'] : ['opx', 'opy', 'kwadrant', 'kwadrant', 'xis']);
    if (kind === 'regel') {
      const ax = pick(['x', 'y']);
      return MC({ prompt: `Vul in: van alle punten op de ${ax}-as is de …-coördinaat 0.`, options: ['x', 'y'], correct: ax === 'x' ? 1 : 0, fixed: true,
        uw: noteH(ax === 'x' ? 'Een punt op de x-as ligt niet hoger of lager dan O. De y-coördinaat is dus 0, bijvoorbeeld B(1, 0).' : 'Een punt op de y-as ligt niet links of rechts van O. De x-coördinaat is dus 0, bijvoorbeeld D(0, -2).'), ref: 'blz. 107' });
    }
    if (kind === 'oorsprong') return MCa({ prompt: 'Wat zijn de coördinaten van de oorsprong O?', uw: noteH('De oorsprong is het beginpunt. Je gaat niet naar links, rechts, omhoog of omlaag: O(0, 0).'), ref: 'blz. 106' }, '(0, 0)', ['(1, 1)', '(0, 1)', '(1, 0)']);
    const names = shuffle(LT).slice(0, 7);
    let pts, test, q;
    for (let g = 0; g < 200; g++) {
      pts = randPts(7, [-5, 5], [-5, 5], { axisChance: 0.25 }).map((p, i) => ({ ...p, label: names[i] }));
      if (kind === 'opx') { test = p => p.y === 0; q = 'Welk punt ligt op de x-as?'; }
      else if (kind === 'opy') { test = p => p.x === 0; q = 'Welk punt ligt op de y-as?'; }
      else if (kind === 'xis') { const v = pick(pts).x; test = p => p.x === v; q = `Van welk punt is de x-coördinaat ${intH(v)}?`; }
      else { const sx = coin() ? 1 : -1, sy = coin() ? 1 : -1; test = p => p.x * sx > 0 && p.y * sy > 0; q = `Welk punt ligt ${sy > 0 ? 'boven' : 'onder'} de x-as en ${sx > 0 ? 'rechts' : 'links'} van de y-as?`; }
      if (pts.filter(test).length === 1) break;
    }
    const right = pts.find(test), others = shuffle(pts.filter(p => p !== right)).slice(0, 3);
    const list = pts.map(p => `${Li(p.label)}${ptH(p.x, p.y)}`).join(', ');
    const why = kind === 'opx' ? 'Op de x-as is de y-coördinaat 0.' : kind === 'opy' ? 'Op de y-as is de x-coördinaat 0.' : kind === 'xis' ? 'De x-coördinaat is het eerste getal.' : 'Boven de x-as is de y-coördinaat positief, onder de x-as negatief. Rechts van de y-as is de x-coördinaat positief, links negatief.';
    return MCa({ prompt: `Het gaat over de punten ${list}. Beantwoord zonder te tekenen: ${q}`, uw: noteH(`${why} Dat geldt alleen voor ${Li(right.label)}${ptH(right.x, right.y)}.`), ref: 'blz. 108' },
      Li(right.label), others.map(p => Li(p.label)));
  } },
  { lv: [1, 2], w: 2, f() {
    const half = coin(), w = R(0, 4), x = half ? new F(2 * w + 1, 2).mul(coin() ? 1 : -1) : F.of(R(-5, 5)), y = coin(0.3) && !half ? new F(2 * R(0, 3) + 1, 2) : F.of(R(-4, 4));
    const isR = x.isInt() && y.isInt(), l = pick(['T', 'P', 'Q']);
    return MC({ prompt: `Is ${Li(l)}${ptH(x, y)} een roosterpunt?`, options: ['Ja', 'Nee'], correct: isR ? 0 : 1, fixed: true,
      uw: noteH(`Bij een roosterpunt zijn de coördinaten gehele getallen. ${isR ? `${coordH(x)} en ${coordH(y)} zijn allebei gehele getallen, dus ${Li(l)} is een roosterpunt.` : `${!x.isInt() ? coordH(x) : coordH(y)} is geen geheel getal, dus ${Li(l)} is geen roosterpunt.`}`), ref: 'blz. 106' });
  } },
  { lv: [2], w: 2, f() {
    let dx = R(1, 5) * (coin(0.75) ? 1 : -1), dy = R(1, 6) * (coin(0.6) ? 1 : -1); const x0 = R(-3, 3), y0 = R(-2, 5);
    const row = [0, 1, 2, 3].map(i => [x0 + i * dx, y0 + i * dy]);
    const nx = x0 + 4 * dx, ny = y0 + 4 * dy;
    return COORD({ prompt: `In de rij punten ${row.map(p => ptH(...p)).join(', ')} zit een regelmaat. Wat is het volgende punt?`, ans: [nx, ny],
      uw: noteH(`Steeds ${Math.abs(dx)} naar ${dx > 0 ? 'rechts' : 'links'} en ${Math.abs(dy)} ${dy > 0 ? 'omhoog' : 'omlaag'}: de x-coördinaat ${dx > 0 ? '+' : '−'} ${Math.abs(dx)} en de y-coördinaat ${dy > 0 ? '+' : '−'} ${Math.abs(dy)}. Het volgende punt is ${ptH(nx, ny)}.`), ref: 'blz. 107' });
  } },
  { lv: [2], w: 3, f() {
    let A, Bp, C, Dp, S;
    for (;;) {
      const tilt = coin(0.6), p = R(2, 5), q = tilt ? R(-3, 3) : 0;
      A = [R(-5, 1), R(-3, 2)]; Bp = [A[0] + p, A[1] + q];
      const w = [-q, p]; C = [Bp[0] + w[0], Bp[1] + w[1]]; Dp = [A[0] + w[0], A[1] + w[1]];
      S = [new F(A[0] + C[0], 2), new F(A[1] + C[1], 2)];
      const xs = [A, Bp, C, Dp].map(t => t[0]), ys = [A, Bp, C, Dp].map(t => t[1]);
      if (Math.max(...xs) <= 7 && Math.min(...xs) >= -6 && Math.max(...ys) <= 8 && Math.min(...ys) >= -4 && (q !== 0 || coin(0.3))) break;
    }
    const xs = [A, Bp, C, Dp].map(t => t[0]), ys = [A, Bp, C, Dp].map(t => t[1]);
    const g = { xmin: Math.min(-1, ...xs) - 1, xmax: Math.max(1, ...xs) + 1, ymin: Math.min(-1, ...ys) - 1, ymax: Math.max(1, ...ys) + 1, cell: 24 };
    const figQ = gridSVG({ ...g, points: [{ x: A[0], y: A[1], label: 'A' }, { x: Bp[0], y: Bp[1], label: 'B' }], segs: [{ a: A, b: Bp }] });
    const figA = gridSVG({ ...g, points: [{ x: A[0], y: A[1], label: 'A' }, { x: Bp[0], y: Bp[1], label: 'B' }, { x: C[0], y: C[1], label: 'C' }, { x: Dp[0], y: Dp[1], label: 'D' }],
      segs: [{ a: A, b: Bp }, { a: Bp, b: C }, { a: C, b: Dp }, { a: Dp, b: A }, { a: A, b: C, cls: 'gseg thin' }, { a: Bp, b: Dp, cls: 'gseg thin' }] });
    const dAB = [Bp[0] - A[0], Bp[1] - A[1]], turn = `Van A naar B ${way(...dAB)}. Een kwartslag gedraaid: van B naar C ${way(-dAB[1], dAB[0])}.`;
    const intro = `Je tekent vierkant ${Li('ABCD')} met ${Li('A')}${ptH(...A)} en ${Li('B')}${ptH(...Bp)}. De punten ${Li('C')} en ${Li('D')} liggen boven ${Li('AB')}.`;
    const kind = pick(['C', 'D', 'S', 'R']);
    if (kind === 'C') return COORD({ prompt: `${intro} Wat zijn de coördinaten van ${Li('C')}?`, fig: figQ, ans: C, uw: noteH(`${turn} Dus ${Li('C')}${ptH(...C)}.`) + figA, ref: 'blz. 109' });
    if (kind === 'D') return COORD({ prompt: `${intro} Wat zijn de coördinaten van ${Li('D')}?`, fig: figQ, ans: Dp, uw: noteH(`${turn} Van A naar D ga je net zo. Dus ${Li('D')}${ptH(...Dp)}.`) + figA, ref: 'blz. 109' });
    const sTxt = ptH(S[0], S[1]);
    if (kind === 'S') {
      const wr = [ptH(S[1], S[0]), ptH(S[0].add(1), S[1]), ptH(S[0], S[1].add(new F(1, 2)))].filter((v, i, a) => v !== sTxt && a.indexOf(v) === i);
      return MCa({ prompt: `${intro} De diagonalen ${Li('AC')} en ${Li('BD')} snijden elkaar in ${Li('S')}. Wat zijn de coördinaten van ${Li('S')}?`, fig: figQ,
        uw: noteH(`${Li('C')} is ${ptH(...C)}. ${Li('S')} ligt precies midden tussen ${Li('A')} en ${Li('C')}: ${Li('S')}${sTxt}.`) + figA, ref: 'blz. 109' }, sTxt, wr);
    }
    const isR = S[0].isInt() && S[1].isInt();
    return MC({ prompt: `${intro} De diagonalen snijden elkaar in ${Li('S')}. Is ${Li('S')} een roosterpunt?`, fig: figQ, options: ['Ja', 'Nee'], correct: isR ? 0 : 1, fixed: true,
      uw: noteH(`${Li('S')} ligt midden tussen ${Li('A')}${ptH(...A)} en ${Li('C')}${ptH(...C)}, dus ${Li('S')}${sTxt}. ${isR ? 'Dat zijn gehele getallen: wel een roosterpunt.' : 'Dat zijn niet allebei gehele getallen: geen roosterpunt.'}`) + figA, ref: 'blz. 109' });
  } },
  { lv: [2], w: 2, f() {
    if (coin(0.55)) {
      const a = R(-4, 1), b = a + R(3, 7), c = R(-3, 4), ax = pick(['x', 'y']), other = ax === 'x' ? 'y' : 'x';
      const n = b - a - 1, vals = []; for (let v = a + 1; v < b; v++) vals.push(intH(v));
      return NUM({ prompt: `Hoeveel roosterpunten hebben ${other}-coördinaat ${intH(c)} en een ${ax}-coördinaat tussen ${intH(a)} en ${intH(b)}?`, ans: n,
        hint: `Tussen ${intH(a)} en ${intH(b)}? Dan doen ${intH(a)} en ${intH(b)} niet mee.`,
        uw: noteH(`Tussen ${intH(a)} en ${intH(b)} doen ${intH(a)} en ${intH(b)} zelf niet mee. De ${ax}-coördinaat kan ${vals.join(', ').replace(/, ([^,]*)$/, ' of $1')} zijn. Dat zijn ${B(n)} roosterpunten.`), ref: 'blz. 108' });
    }
    const a = R(-3, 0), b = a + R(3, 5), c = R(-4, -1), d = c + R(3, 5), nx = b - a - 1, ny = d - c - 1;
    return NUM({ prompt: `Hoeveel roosterpunten hebben een x-coördinaat tussen ${intH(a)} en ${intH(b)}, en een y-coördinaat tussen ${intH(c)} en ${intH(d)}?`, ans: nx * ny,
      hint: 'Tussen: de getallen aan de rand doen niet mee.',
      uw: noteH(`Voor x zijn er ${nx} mogelijkheden (${intH(a + 1)} tot en met ${intH(b - 1)}), voor y ${ny} (${intH(c + 1)} tot en met ${intH(d - 1)}). Samen ${nx} · ${ny} = ${B(nx * ny)} roosterpunten.`) +
        gridSVG({ xmin: Math.min(a, -1) - 1, xmax: Math.max(b, 1) + 1, ymin: Math.min(c, -1) - 1, ymax: Math.max(d, 1) + 1, cell: 22, points: (() => { const p = []; for (let x = a + 1; x < b; x++) for (let y = c + 1; y < d; y++) p.push({ x, y }); return p; })() }), ref: 'blz. 108' });
  } },
  { lv: [1], w: 1, f() {
    return ORD({ prompt: 'Zet de stappen van het werkschema “een assenstelsel tekenen” in de goede volgorde.', items: ['Kies de plaats van de oorsprong.', 'Teken de x-as en de y-as.', 'Zet de letters O, x en y erbij.', 'Zet er getallen bij.'], uw: noteH('Zo staat het in het werkschema op blz. 106.'), ref: 'blz. 106' });
  } },
];

/* ---------------- woordformules (3.3) en formules met letters (3.4) ---------------- */
// Lineaire formule y = a + b·x (of a − b·x). Elk verhaal kent zijn eigen woorden.
const CTX = [
  () => { const a = pick([3, 4, 5, 6]), b = pick([2, 3]); return { id: 'taxi', a, b, sgn: 1, y: 'bedrag in euro’s', x: 'aantal km', letter: 'k', lettX: 'het aantal km', intro: 'Bij een taxibedrijf bereken je het bedrag dat je voor een rit moet betalen met de woordformule', xr: [3, 40], askX: x => `Hoeveel euro kost een rit van ${x} km?`, sayX: (x, v) => `Een rit van ${x} km kost ${v} euro.`, ask0: 'Hoeveel euro is het starttarief? (Dat betaal je altijd, ook voor 0 km.)', askB: 'Hoeveel euro betaal je per km?', askBack: v => `Mila betaalt ${v} euro voor een rit. Hoeveel km was de rit?`, yu: 'euro', xu: 'km', per: 'per km' }; },
  () => { const b = pick([2, 3, 4, 5, 6]), a = b * R(6, 10) + pick([0, b, 0]); return { id: 'kaars', a, b, sgn: -1, y: 'lengte', x: 'aantal branduren', letter: 'u', lettX: 'het aantal branduren', intro: 'De lengte in cm van een kaars bereken je met de woordformule', xr: [1, Math.floor(a / b) - 1], askX: x => `Hoeveel cm is de kaars na ${x} uur branden?`, sayX: (x, v) => `Na ${x} uur branden is de kaars ${v} cm.`, ask0: 'Hoe lang was de kaars bij het aansteken? Geef je antwoord in cm.', askB: 'Hoeveel cm wordt de kaars per uur korter?', askBack: v => `Na hoeveel uur branden is de kaars ${v} cm lang?`, yu: 'cm', xu: 'uur', per: 'per uur', half: true }; },
  () => { const a = pick([20, 25, 30, 40]), b = pick([35, 40, 45, 50, 60]); return { id: 'scooter', a, b, sgn: 1, y: 'bedrag', x: 'aantal dagen', letter: 'd', lettX: 'het aantal dagen', intro: 'Astrid huurt een scooter. Het bedrag in euro’s bereken je met de woordformule', xr: [1, 9], askX: x => `Hoeveel euro moet Astrid betalen als ze de scooter ${x} dagen huurt?`, sayX: (x, v) => `Voor ${x} dagen betaalt ze ${v} euro.`, ask0: 'Het verhuurbedrijf rekent ook kosten voor het brengen en halen van de scooter. Hoeveel euro is dat?', askB: 'Wat is de huurprijs per dag in euro’s?', askBack: v => `Astrid betaalt ${v} euro. Hoeveel dagen heeft ze de scooter gehuurd?`, yu: 'euro', xu: 'dagen', per: 'per dag' }; },
  () => { const a = R(2, 6), b = pick([2, 3]); return { id: 'temp', a, b, sgn: -1, y: 'temperatuur', x: 'aantal uren', letter: 'u', lettX: 'het aantal uren na elf uur ’s avonds', intro: `’s Avonds om elf uur is de temperatuur ${a} °C. Tot de zon opkomt, daalt de temperatuur elk uur met ${b} °C. Hierbij hoort de woordformule`, xr: [1, 8], askX: x => `Bereken de temperatuur ${x} uur na elf uur ’s avonds.`, sayX: (x, v) => `Na ${x} uur is het ${v} °C.`, ask0: 'Wat is de temperatuur om elf uur ’s avonds in °C?', askB: 'Met hoeveel graden daalt de temperatuur per uur?', askBack: v => `Hoeveel uur na elf uur ’s avonds is de temperatuur ${v} °C?`, yu: '°C', xu: 'uur', per: 'per uur', neg: true }; },
  () => { const b = pick(['2,50', '1,50', '0,50', '2']), a = pick([5, 8, 10, 12]); return { id: 'sponsor', a, b: D(b), bs: b, sgn: 1, order: 'bx', y: 'bedrag', x: 'aantal rondjes', letter: 'r', lettX: 'het aantal rondjes', intro: 'Ilse doet mee aan een sponsorloop. Het bedrag in euro’s dat zij krijgt, bereken je met de woordformule', xr: [8, 40], askX: x => `Hoeveel euro krijgt Ilse als ze ${x} rondjes loopt?`, sayX: (x, v) => `Bij ${x} rondjes krijgt ze ${v} euro.`, ask0: 'Eén sponsor betaalt een vast bedrag. Hoeveel euro is dat?', askB: 'Hoeveel euro krijgt Ilse per rondje?', askBack: v => `Hoeveel rondjes moet Ilse lopen om ${v} euro te krijgen?`, yu: 'euro', xu: 'rondjes', per: 'per rondje', dec: true }; },
  () => { const b = pick([2, 3, 4]); return { id: 'lucifers', a: 1, b, sgn: 1, order: 'bx', y: 'aantal lucifers', x: 'nummer', letter: 'n', lettX: 'het nummer van de figuur', intro: 'Met lucifers maak je een rij figuren. Er zit regelmaat in. Het aantal lucifers dat je voor een figuur nodig hebt, bereken je met de woordformule', xr: [5, 40], askX: x => `Hoeveel lucifers heb je nodig voor figuur ${x}?`, sayX: (x, v) => `Voor figuur ${x} heb je ${v} lucifers nodig.`, ask0: null, askB: 'Hoeveel lucifers komen er bij elke volgende figuur bij?', askBack: v => `Voor welke figuur heb je precies ${v} lucifers nodig?`, yu: 'lucifers', xu: '', per: 'per figuur', step: 1 }; },
  () => { const a = R(10, 18), b = pick([5, 6, 7]); return { id: 'berg', a, b, sgn: -1, y: 'temperatuur', x: 'aantal km', letter: 'h', lettX: 'het aantal km dat ze hoger zijn', intro: 'De familie Veerman maakt een bergwandeling. Hoe hoger ze komen, hoe kouder het wordt. De temperatuur in °C bereken je met de woordformule', xr: [1, 4], askX: x => `Wat is de temperatuur als ze ${x} km hoger zijn dan het begin?`, sayX: (x, v) => `${x} km hoger is het ${v} °C.`, ask0: 'Wat was de temperatuur aan het begin van de wandeling in °C?', askB: 'Hoeveel graden daalt de temperatuur per km dat ze hoger komen?', askBack: v => `Op het hoogste punt is het ${v} °C. Hoeveel km zijn ze daar hoger dan aan het begin?`, yu: '°C', xu: 'km', per: 'per km', neg: true }; },
  () => { const a = pick([10, 12, 14, 15]), b = pick(['0,25', '0,20', '0,50']); return { id: 'krant', a, b: D(b), bs: b, sgn: 1, y: 'opbrengst', x: 'aantal abonnees', letter: 'a', lettX: 'het aantal abonnees', intro: 'Marieke heeft een krantenwijk. Wat zij per week verdient in euro’s, bereken je met de woordformule', xr: [20, 120], step: 4, askX: x => `Hoeveel euro verdient Marieke per week bij ${x} abonnees?`, sayX: (x, v) => `Bij ${x} abonnees verdient ze ${v} euro per week.`, ask0: 'Hoeveel euro krijgt Marieke per week vast, los van het aantal abonnees?', askB: 'Hoeveel euro verdient Marieke per abonnee?', askBack: v => `Op een gegeven moment verdient Marieke ${v} euro per week. Hoeveel abonnees heeft ze dan?`, yu: 'euro', xu: 'abonnees', per: 'per abonnee', dec: true }; },
];
const bS = c => c.bs || String(c.b);           // b als tekst (met komma)
const val = (c, x) => (c.sgn > 0 ? F.of(c.a).add(F.of(c.b).mul(x)) : F.of(c.a).sub(F.of(c.b).mul(x)));
// formule als tekst: met woorden (3.3) of met letter (3.4), met of zonder punt
function fH(c, mode = 'woord') {
  const X = mode === 'woord' ? c.x : Li(c.letter);
  const bx = mode === 'kort' ? `${bS(c)}${Li(c.letter)}` : `${bS(c)} · ${X}`;
  const rhs = c.order === 'bx' ? `${bx} ${c.sgn > 0 ? '+' : '−'} ${c.a}` : `${c.a} ${c.sgn > 0 ? '+' : '−'} ${bx}`;
  return `<b>${c.y} = ${rhs}</b>`;
}
const evStr = (c, x) => { const bs = bS(c), xs = String(x).replace('.', ','); return c.order === 'bx' ? `${bs} * ${xs} ${c.sgn > 0 ? '+' : '-'} ${c.a}` : `${c.a} ${c.sgn > 0 ? '+' : '-'} ${bs} * ${xs}`; };
const plainLine = L => renT(L);
function fillChain(c, x, lead) { // ["bedrag = 5 + 2 · 10", "5 + 20", "25"] voor chainH
  const ls = steps(parse(evStr(c, x))).map(plainLine);
  ls[0] = lead + ls[0]; ls[ls.length - 1] = B(ls[ls.length - 1]);
  return ls;
}
const mkCtx = (filter) => { for (;;) { const c = pick(CTX)(); if (!filter || filter(c)) return c; } };
const ansMode = (c, v) => (decimalsOf(v) > 0 ? 'dec' : 'int');

function backQ(c, form, ref) {
  // kies x zodat het netjes uitkomt (geheel, of bij de kaars soms een half)
  const x = c.half && coin(0.4) ? R(c.xr[0], c.xr[1] - 1) + 0.5 : R(c.xr[0], c.xr[1]);
  const xf = Number.isInteger(x) ? F.of(x) : new F(2 * x, 2);
  const v = val(c, xf);
  const diff = c.sgn > 0 ? v.sub(c.a) : F.of(c.a).sub(v);
  const vtxt = numH(v), dtxt = numH(diff);
  const w1 = c.sgn > 0 ? `Het vaste deel is ${c.a}. Er blijft ${vtxt} − ${c.a} = ${dtxt} over.` : `Er is ${c.a} − ${vtxt} = ${dtxt} ${c.yu === '°C' ? 'graden' : c.yu} af.`;
  const w2 = `Dat is ${bS(c)} ${c.per}, dus ${dtxt} : ${bS(c)} = ${B(numH(xf))}.`;
  return NUM({ mode: xf.isInt() ? 'int' : 'dec', prompt: `${c.intro} ${form} ${c.askBack(vtxt)}`, ans: xf,
    hint: 'Reken terug: haal eerst het vaste getal eraf.', uw: noteH(`${w1} ${w2}`) + (xf.isInt() ? '' : noteH(`${numH(xf)} is hetzelfde als ${Math.floor(x)}½.`)), ref });
}

G['3.3'] = [
  { lv: [1, 2], w: 5, f(lvl) {
    const c = mkCtx(), x = R(c.xr[0], c.xr[1]), v = val(c, x);
    return NUM({ mode: ansMode(c, v), prompt: `${c.intro} ${fH(c)}. ${c.askX(x)}`, ans: v,
      hint: 'Vervang de woorden door het getal. Denk aan de rekenvolgorde: eerst keer, dan plus of min.',
      uw: chainH(fillChain(c, x, `${c.y} = `)) + noteH(c.sayX(x, numH(v))), ref: 'blz. 119–120' });
  } },
  { lv: [1], w: 2, f() {
    const c = mkCtx(), useB = !c.ask0 || coin();
    if (useB) return NUM({ mode: decimalsOf(F.of(c.b)) > 0 ? 'dec' : 'int', prompt: `${c.intro} ${fH(c)}. ${c.askB}`, ans: F.of(c.b), uw: noteH(`Het getal dat met ${c.x} wordt vermenigvuldigd, is wat er ${c.per} ${c.sgn > 0 ? 'bij komt' : 'af gaat'}: ${bS(c)}.`), ref: 'blz. 120' });
    return NUM({ prompt: `${c.intro} ${fH(c)}. ${c.ask0}`, ans: c.a, uw: chainH(fillChain(c, 0, `${c.y} = `)) + noteH(`Bij ${c.x} = 0 blijft alleen ${c.a} over.`), ref: 'blz. 120' });
  } },
  { lv: [2], w: 4, f() { const c = mkCtx(c => c.id !== 'krant'); return backQ(c, fH(c) + '.', 'blz. 120'); } },
  { lv: [1, 2], w: 3, f(lvl) {
    const c = mkCtx(c => !c.dec || lvl === 2), st = c.step || (c.xr[1] > 20 ? 5 : 1);
    const start = c.id === 'lucifers' ? 1 : st === 1 ? 0 : 0;
    const xs = [0, 1, 2, 3, 4, 5].map(i => start + i * st);
    const blanks = shuffle([1, 2, 3, 4, 5]).slice(0, lvl === 1 ? 3 : 4).sort();
    const cells = xs.map((x, i) => (blanks.includes(i) ? null : val(c, x)));
    return TABLE({ prompt: `${c.intro} ${fH(c)}. Vul de tabel verder in.`, head: [c.x, ...xs.map(String)], rowLabel: c.y, cells, answers: blanks.map(i => val(c, xs[i])), blankIdx: blanks, dec: !!c.dec,
      uw: blanks.map(i => chainH(fillChain(c, xs[i], `Bij ${xs[i]}: ${c.y} = `))).join(''), ref: 'blz. 119' });
  } },
  { lv: [1, 2], w: 2, f() {
    const a = pick([3, 4, 5, 7]), b = pick([2, 3, 6, 8]);
    if (a === b) return G['3.3'][4].f();
    const story = pick([
      { t: `Bij taxibedrijf Barrels betaal je een starttarief van €${a} en €${b} per km.`, y: 'bedrag in euro’s', x: 'aantal km' },
      { t: `Bij de fietsverhuur betaal je €${a} borg en €${b} per dag.`, y: 'bedrag in euro’s', x: 'aantal dagen' },
      { t: `Een sponsor geeft Tom een vast bedrag van €${a} en €${b} per rondje.`, y: 'bedrag in euro’s', x: 'aantal rondjes' },
    ]);
    const ok = `<b>${story.y} = ${a} + ${b} · ${story.x}</b>`;
    return MCa({ prompt: `${story.t} Welke woordformule hoort hierbij?`, uw: noteH(`Het vaste bedrag (${a}) tel je er één keer bij op. Het bedrag ${story.x.replace('aantal ', 'per ')} (${b}) vermenigvuldig je met ${story.x}.`), ref: 'blz. 120' },
      ok, [`<b>${story.y} = ${b} + ${a} · ${story.x}</b>`, `<b>${story.y} = ${a} · ${b} + ${story.x}</b>`, `<b>${story.y} = ${a + b} · ${story.x}</b>`]);
  } },
];

/* ---------------- 3.4 Formules met letters ---------------- */
const LETTX = c => `Hierin is ${Li(c.letter)} ${c.lettX}.`;
function letterFill(c, x, kort) { // "u = 3 geeft huurprijs = 15 + 10 · 3 = 15 + 30 = 45"
  return chainH(fillChain(c, x, `${Li(c.letter)} = ${x} geeft ${c.y} = `));
}
// uitdrukkingen voor 3.4 theorie B: {disp, ev}
const sgnS = n => (n < 0 ? '~' + -n : String(n));
const cL = (c, L) => `${c === 1 ? '' : c === -1 ? NEG : intH(c)}${Li(L)}`; // 7a, -8b
const T34 = [
  { lv: 1, f: (L, v) => { const c = pick([2, 3, 4, 5, 6, 7, 8, 9, -3, -5, -7, -8]); return { disp: cL(c, L), ev: `${sgnS(c)} * ${sgnS(v)}` }; } },
  { lv: 1, f: (L, v) => { const p = R(2, 20), c = R(2, 9); return { disp: `${p} + ${c}${Li(L)}`, ev: `${p} + ${c} * ${sgnS(v)}` }; } },
  { lv: 1, f: (L, v) => { const p = R(2, 20), c = R(2, 9); return { disp: `${p} − ${c}${Li(L)}`, ev: `${p} - ${c} * ${sgnS(v)}` }; } },
  { lv: 1, f: (L, v) => { const p = R(1, 12), c = R(2, 9); return { disp: `${c}${Li(L)} − ${p}`, ev: `${c} * ${sgnS(v)} - ${p}` }; } },
  { lv: 1, f: (L, v) => { const p = R(2, 15), s = coin(); return { disp: `${Li(L)} ${s ? '+' : '−'} ${p}`, ev: `${sgnS(v)} ${s ? '+' : '-'} ${p}` }; } },
  { lv: 2, f: (L, v) => { const c = R(2, 6), p = R(1, 9); return { disp: `${c} · (${Li(L)} − ${p})`, ev: `${c} * (${sgnS(v)} - ${p})` }; } },
  { lv: 2, f: (L, v) => { const p = R(2, 12), q = R(2, 25); return { disp: `${p} − (${Li(L)} + ${q})`, ev: `${p} - (${sgnS(v)} + ${q})` }; } },
  { lv: 2, f: (L, v) => { const q = R(2, 9), p = R(2, 6) * R(2, 8), r = R(1, 12); return { disp: `${p} : (${q} − ${Li(L)}) + ${r}`, ev: `${p} : (${q} - ${sgnS(v)}) + ${r}` }; } },
  { lv: 2, f: (L, v) => { const c = -R(2, 5), p = R(2, 9), q = R(1, 9); return { disp: `${intH(c)} · (${Li(L)} + ${p}) + ${q}`, ev: `${sgnS(c)} * (${sgnS(v)} + ${p}) + ${q}` }; } },
  { lv: 2, f: (L, v) => { const p = R(1, 9), c = R(2, 6), q = R(1, 6); return { disp: `${p} − ${c} · (${q} + ${Li(L)})`, ev: `${p} - ${c} * (${q} + ${sgnS(v)})` }; } },
  { lv: 2, f: (L, v) => { const p = R(1, 6), q = pick([2, 3, 4, 5]); return { disp: `<span class="fr dfr"><span class="nu">${Li(L)} − ${p}</span><span class="de">${q}</span></span>`, ev: `{${sgnS(v)} - ${p}|${q}}` }; } },
  { lv: 2, f: (L, v) => { const c = R(2, 4), p = R(2, 16), q = R(1, 4); return { disp: `<span class="fr dfr"><span class="nu">${c}${Li(L)} + ${p}</span><span class="de">${Li(L)} − ${q}</span></span>`, ev: `{${c} * ${sgnS(v)} + ${p}|${sgnS(v)} - ${q}}` }; } },
];
function letterExprQ(lvl) {
  for (let k = 0; k < 2000; k++) {
    const t = pick(T34.filter(t => t.lv <= lvl && (lvl === 1 || t.lv === 2 || coin(0.3)))), L = pick(['a', 'b', 'c', 'd', 'n', 't', 'p']);
    let v = R(-9, 9); if (v === 0 && coin(0.7)) v = R(2, 8);
    let e, ls;
    try { e = t.f(L, v); ls = steps(parse(e.ev)); } catch (err) { continue; }
    if (ls.some(l => allNums(l).some(x => !x.isInt() || Math.abs(x.v) > 200))) continue;
    const ans = ls[ls.length - 1][0].v;
    const head = `${Li(L)} = ${intH(v)} geeft ${e.disp} =`;
    return NUM({ prompt: `Bereken ${e.disp} voor ${Li(L)} = ${intH(v)}.`, expr: null, ans,
      hint: `${e.disp.includes('·') || /\d<i>/.test(e.disp) ? 'Tussen een getal en een letter staat eigenlijk een keer-punt. ' : ''}Vervang de letter door het getal en denk aan de rekenvolgorde.`,
      uw: `<div class="uw"><div class="ln">${head}</div></div>` + linesH(ls), ref: 'blz. 126' });
  }
  throw new Error('geen uitdrukking');
}
const CTX34 = [
  () => { const a = pick([10, 15, 20]), b = pick([5, 8, 10, 12]); return { id: 'waterfiets', a, b, sgn: 1, y: 'huurprijs', x: 'aantal uren', letter: 'u', lettX: 'het aantal uren', intro: 'Bij het huren van een waterfiets kun je de huurprijs in euro’s berekenen met de formule', xr: [1, 9], askX: x => `Bereken de huurprijs als je ${x} uur huurt.`, sayX: (x, v) => `De huurprijs is ${v} euro.`, askBack: v => `Iemand betaalt ${v} euro. Hoeveel uur heeft hij gehuurd?`, yu: 'euro', xu: 'uur', per: 'per uur' }; },
  () => { const a = pick([2000, 2500, 3000]), b = pick([80, 90, 100]); return { id: 'vinvis', a, b, sgn: 1, y: 'gewicht', x: 'aantal dagen', letter: 'd', lettX: 'het aantal dagen vanaf de geboorte', intro: 'Het gewicht in kg van een pasgeboren blauwe vinvis kun je berekenen met de formule', xr: [2, 30], askX: x => `Bereken het gewicht van de blauwe vinvis als hij ${x} dagen oud is.`, sayX: (x, v) => `De blauwe vinvis weegt ${v} kg.`, askBack: v => `Hoeveel dagen oud is de blauwe vinvis als hij ${v} kg weegt?`, yu: 'kg', xu: 'dagen', per: 'per dag' }; },
  () => { const a = pick([540, 1200, 3250]), b = pick([12, 15, 18, 20]); return { id: 'teller', a, b, sgn: 1, y: 'tellerstand', x: 'aantal uren', letter: 'a', lettX: 'het aantal uur dat Jasper heeft gefietst', intro: 'Jasper gaat een week op de fiets op pad. Op zijn fiets zit een kilometerteller. De stand bereken je met de formule', xr: [1, 30], askX: x => `Wat is de tellerstand als Jasper ${x} uur heeft gefietst?`, sayX: (x, v) => `De tellerstand is ${v} km.`, askBack: v => `De tellerstand is ${v}. Hoeveel uur heeft Jasper gefietst?`, yu: 'km', xu: 'uur', per: 'per uur' }; },
  () => { const a = R(15, 24), b = pick([5, 6]); return { id: 'ballon', a, b, sgn: -1, y: 'temperatuur', x: 'hoogte', letter: 'h', lettX: 'de hoogte in km', intro: 'Roman maakt een ballonvaart. Hoe hoger hij komt, hoe kouder het wordt. De temperatuur in °C is te berekenen met de formule', xr: [1, 6], askX: x => `Bereken de temperatuur op ${x} km hoogte.`, sayX: (x, v) => `Op ${x} km hoogte is het ${v} °C.`, askBack: v => `Op welke hoogte in km is de temperatuur ${v} °C?`, yu: '°C', xu: 'km', per: 'per km', neg: true }; },
];
const mk34 = () => pick(CTX34)();
G['3.4'] = [
  { lv: [1, 2], w: 4, f(lvl) {
    const c = mk34(), kort = lvl === 2 && coin(), x = R(c.xr[0], c.xr[1]), v = val(c, x);
    return NUM({ prompt: `${c.intro} ${fH(c, kort ? 'kort' : 'letter')}. ${LETTX(c)} ${c.askX(x)}`, ans: v, hint: `Vul voor ${Li(c.letter)} het getal ${x} in.`,
      uw: letterFill(c, x) + noteH(c.sayX(x, numH(v))), ref: 'blz. 124' });
  } },
  { lv: [2], w: 3, f() { const c = mk34(); return backQ({ ...c, intro: `${c.intro}`, x: Li(c.letter) }, `${fH(c, 'kort')}. ${LETTX(c)}`, 'blz. 124–127'); } },
  { lv: [1, 2], w: 5, f(lvl) { return letterExprQ(lvl); } },
  { lv: [2], w: 2, f() {
    const a = pick([8, 10, 12]), b = pick([2, 3]), uur = R(1, 3), kw = R(0, 3), k = uur * 4 + kw;
    if (coin()) {
      const h = R(1, 3);
      return NUM({ prompt: `Bij SurfSpot kun je surfplanken huren. De prijs in euro’s bereken je met de formule <b>huurprijs = ${a} + ${b}${Li('k')}</b>. Hierin is ${Li('k')} het aantal kwartier dat je een surfplank huurt. Hoeveel euro kost het om een surfplank ${h} uur te huren?`, ans: a + b * 4 * h,
        hint: 'Hoeveel kwartier is dat?', uw: noteH(`${h} uur = ${4 * h} kwartier, dus ${Li('k')} = ${4 * h}.`) + chainH([`${Li('k')} = ${4 * h} geeft huurprijs = ${a} + ${b} · ${4 * h}`, `${a} + ${b * 4 * h}`, B(a + b * 4 * h)]), ref: 'blz. 129' });
    }
    const v = a + b * k;
    return NUM({ prompt: `Bij SurfSpot is de huurprijs in euro’s <b>huurprijs = ${a} + ${b}${Li('k')}</b>, met ${Li('k')} het aantal kwartier. Roeland betaalt ${v} euro. Hoeveel kwartier heeft hij de surfplank gehuurd?`, ans: k,
      uw: noteH(`${v} − ${a} = ${v - a}. Per kwartier betaal je ${b} euro, dus ${v - a} : ${b} = ${B(k)} kwartier. Dat is ${uur} uur${kw ? ` en ${kw} kwartier` : ''}.`), ref: 'blz. 129' });
  } },
  { lv: [1, 2], w: 3, f() {
    const kind = pick(['betekent', 'punt', 'betekenis', 'uitdrukking']);
    if (kind === 'betekent') { const c = pick([7, 3, 5, 9]) * (coin() ? -1 : 1), L = pick(['a', 'u', 'n']);
      return MCa({ prompt: `Wat betekent ${cL(c, L)}?`, uw: noteH(`Tussen een getal en een letter laten we de vermenigvuldigingspunt weg. ${cL(c, L)} betekent ${intH(c)} · ${Li(L)}.`), ref: 'blz. 126' },
        `${intH(c)} · ${Li(L)}`, [`${intH(c)} + ${Li(L)}`, `${Li(L)} ${c < 0 ? '−' : '+'} ${Math.abs(c)}`, `${intH(c)} − ${Li(L)}`]); }
    if (kind === 'punt') { const a = R(2, 8), L = pick(['a', 'x', 'n']); let b = R(2, 9); while (b === a || b === a + 1) b = R(2, 9);
      return MCa({ prompt: 'Bij welke vermenigvuldiging mag je de vermenigvuldigingspunt weglaten?', uw: noteH(`Tussen een getal en een letter mag de punt weg: ${a} · ${Li(L)} = ${a}${Li(L)}. Maar bij ${a} · ${b} mag de punt niet weg, want ${a}${b} is een ander getal.`), ref: 'blz. 126' },
        `${a} · ${Li(L)}`, [`${a} · ${b}`, `${b} · ${a}`, `${a + 1} · ${b}`]); }
    if (kind === 'uitdrukking') return MCa({ prompt: 'Welke van deze is een voorbeeld van een wiskundige uitdrukking?', uw: noteH('10u, -7a en 3 − 5n zijn voorbeelden van wiskundige uitdrukkingen: getallen en letters met rekentekens.'), ref: 'blz. 126' },
      `3 − 5${Li('n')}`, ['huurprijs', '45 euro', 'het aantal uren']);
    const c = mk34();
    return MCa({ prompt: `${c.intro} ${fH(c, 'kort')}. ${LETTX(c)} Wat betekent het getal ${bS(c)} in deze formule?`, uw: noteH(`${bS(c)} wordt vermenigvuldigd met ${Li(c.letter)}. Het is dus wat er ${c.per} ${c.sgn > 0 ? 'bij komt' : 'af gaat'}. ${c.a} is het getal waarmee je begint.`), ref: 'blz. 124' },
      `${c.sgn > 0 ? 'Wat er bij komt' : 'Wat er af gaat'} ${c.per}`, [`Het getal waarmee je begint (bij ${Li(c.letter)} = 0)`, `Hoeveel ${c.xu} het in totaal is`, 'De uitkomst van de formule']);
  } },
];

/* ---------------- 3.5 Grafiek bij een formule ---------------- */
const CTX35 = [
  () => ({ a: pick([20, 30, 40, 50]), b: pick([5, 10]), L: 'k', y: 'kosten', xname: 'tijd in kwartieren', yname: 'kosten in euro’s', title: 'Aansluitkosten', xs: [0, 2, 4, 6, 8, 10], xmax: 10, xstep: 1, ystep: 10, intro: 'Een bedrijf sluit huishoudens aan op het glasvezelnetwerk. De aansluitkosten in euro’s kun je berekenen met de formule', lett: 'Hierin is <i>k</i> het aantal kwartier dat de klus duurt.' }),
  () => ({ a: pick([10, 15, 20]), b: 5, L: 'u', y: 'bedrag', xname: 'tijd in uren', yname: 'bedrag in euro’s', title: 'Huur wakeboard', xs: [0, 1, 2, 3, 4, 5, 6], xmax: 6, xstep: 1, ystep: 5, intro: 'Voor het huren van een wakeboard geldt de formule', lett: 'Hierin is het bedrag in euro’s en <i>u</i> het aantal uren.' }),
  () => ({ a: pick([5, 10]), b: 5, L: 'm', y: 'hoogte', xname: 'tijd in minuten', yname: 'hoogte in cm', title: 'Water in de vaas', xs: [0, 2, 4, 6, 8], xmax: 8, xstep: 1, ystep: 5, intro: 'In een vaas staat water. De kraan gaat open. De hoogte van het water in cm bereken je met de formule', lett: 'Hierin is <i>m</i> het aantal minuten dat de kraan openstaat.' }),
  () => ({ a: pick([15, 18, 21]), b: -3, L: 'u', y: 'lengte', xname: 'tijd in uren', yname: 'lengte in cm', title: 'Kaars', xs: [0, 1, 2, 3, 4, 5], xmax: 5, xstep: 1, ystep: 3, intro: 'Een kaars brandt op. De lengte in cm bereken je met de formule', lett: 'Hierin is <i>u</i> het aantal branduren.' }),
  () => ({ a: 40, b: 30, L: 'u', y: 'kosten', xname: 'tijd in uren', yname: 'kosten in euro’s', title: 'Schoonmaakkosten', xs: [0, 2, 4, 6, 8], xmax: 8, xstep: 1, ystep: 40, intro: 'Schoonmaakbedrijf Gemtex maakt kantoorgebouwen schoon. De kosten in euro’s bereken je met de formule', lett: 'Hierin is <i>u</i> het aantal uren dat gewerkt wordt.' }),
];
const fml = c => `<b>${c.y} = ${c.a} ${c.b < 0 ? '−' : '+'} ${Math.abs(c.b)}${Li(c.L)}</b>`;
const y35 = (c, x) => c.a + c.b * x;
const gOpts = (c, extra = {}) => { const ys = c.xs.map(x => y35(c, x)); const ymax = Math.ceil(Math.max(...ys, c.a) / c.ystep) * c.ystep + c.ystep; return { a: c.a, b: c.b, xmax: c.xmax, xstep: c.xstep, ymax, ystep: c.ystep, title: c.title, xname: c.xname, yname: c.yname, xletter: c.L, ylabelEvery: ymax / c.ystep > 10 ? 2 : 1, ...extra }; };
G['3.5'] = [
  { lv: [1, 2], w: 4, f(lvl) {
    const c = pick(CTX35)(), blanks = shuffle(c.xs.map((_, i) => i).slice(1)).slice(0, lvl === 1 ? 3 : c.xs.length - 2).sort((a, b) => a - b);
    return TABLE({ prompt: `${c.intro} ${fml(c)}. ${c.lett} Vul de tabel verder in.`, head: [Li(c.L), ...c.xs.map(String)], rowLabel: c.y, cells: c.xs.map((x, i) => (blanks.includes(i) ? null : F.of(y35(c, x)))), answers: blanks.map(i => F.of(y35(c, c.xs[i]))), blankIdx: blanks,
      uw: noteH(blanks.map(i => `${Li(c.L)} = ${c.xs[i]} geeft ${c.y} = ${c.a} ${c.b < 0 ? '−' : '+'} ${Math.abs(c.b)} · ${c.xs[i]} = ${B(y35(c, c.xs[i]))}`).join('<br>')), ref: 'blz. 130' });
  } },
  { lv: [1, 2], w: 3, f() {
    const c = pick(CTX35)(), x = pick(c.xs.slice(1)), y = y35(c, x);
    const ok = `(${x}, ${y})`;
    const wr = [`(${y}, ${x})`, `(${x}, ${y + c.b})`, `(${x}, ${c.a + x})`].filter((v, i, a) => v !== ok && a.indexOf(v) === i);
    while (wr.length < 3) wr.push(`(${x + 1}, ${y})`);
    return MCa({ prompt: `Door welk punt gaat de grafiek van ${fml(c)}?`, uw: noteH(`${Li(c.L)} = ${x} geeft ${c.y} = ${c.a} ${c.b < 0 ? '−' : '+'} ${Math.abs(c.b)} · ${x} = ${y}. De grafiek gaat door ${ok}: eerst ${Li(c.L)} (horizontaal), dan ${c.y} (verticaal).`), ref: 'blz. 130' }, ok, wr.slice(0, 3));
  } },
  { lv: [1, 2], w: 3, f() {
    const c = pick(CTX35)(), go = gOpts(c);
    const variants = [{ a: c.a, b: c.b }, { a: c.a, b: c.b * 2 }, { a: c.a + 2 * c.ystep, b: c.b }, { a: c.b > 0 ? 0 : c.a, b: c.b > 0 ? c.b + Math.max(1, Math.round(c.a / c.xmax)) : -c.b }];
    const uniq = []; variants.forEach(v => { if (!uniq.some(u => u.a === v.a && u.b === v.b)) uniq.push(v); });
    const opts = uniq.slice(0, 4).map(v => graphSVG({ ...go, a: v.a, b: v.b, small: true, dots: c.xs }));
    const order = shuffle(opts.map((_, i) => i));
    return MC({ prompt: `Welke grafiek hoort bij de formule ${fml(c)}?`, options: order.map(i => opts[i]), correct: order.indexOf(0), grid2: true,
      uw: noteH(`Bij ${Li(c.L)} = 0 is ${c.y} = ${c.a}: daar begint de grafiek op de verticale as. Bij elke stap van 1 ${c.b > 0 ? 'komt er' : 'gaat er'} ${Math.abs(c.b)} ${c.b > 0 ? 'bij' : 'af'}.`) + graphSVG({ ...go, dots: c.xs }), ref: 'blz. 130–131' });
  } },
  { lv: [2], w: 3, f() {
    const c = pick(CTX35)(), go = gOpts(c), x = pick(c.xs.slice(1));
    if (coin()) return NUM({ prompt: `Hieronder zie je de grafiek bij ${fml(c)}. Lees af: wat is de ${c.y} bij ${Li(c.L)} = ${x}?`, fig: graphSVG({ ...go, dots: c.xs }), ans: y35(c, x),
      uw: noteH(`Ga bij ${Li(c.L)} = ${x} omhoog naar de grafiek en dan naar links naar de verticale as: ${B(y35(c, x))}. Controle met de formule: ${c.a} ${c.b < 0 ? '−' : '+'} ${Math.abs(c.b)} · ${x} = ${y35(c, x)}.`), ref: 'blz. 131' });
    const ok = fml(c);
    const wr = [`<b>${c.y} = ${Math.abs(c.b)} ${c.b < 0 ? '−' : '+'} ${c.a}${Li(c.L)}</b>`, `<b>${c.y} = ${c.a} ${c.b < 0 ? '−' : '+'} ${Math.abs(c.b) * 2}${Li(c.L)}</b>`, `<b>${c.y} = ${c.a + c.b} ${c.b < 0 ? '−' : '+'} ${Math.abs(c.b)}${Li(c.L)}</b>`].filter(v => v !== ok);
    return MCa({ prompt: 'Welke formule hoort bij deze grafiek?', fig: graphSVG({ ...go, dots: c.xs }), uw: noteH(`De grafiek begint bij ${c.a} (bij ${Li(c.L)} = 0). Per stap van 1 ${c.b > 0 ? 'omhoog' : 'omlaag'} met ${Math.abs(c.b)}. Dus ${ok}.`), ref: 'blz. 133' }, ok, wr);
  } },
  { lv: [1, 2], w: 2, f() {
    const c = pick(CTX35)();
    if (coin()) return MCa({ prompt: `Je tekent de grafiek bij ${fml(c)}. Wat zet je bij de horizontale as?`, uw: noteH(`De horizontale as heeft te maken met de bovenste rij van de tabel. Daarom staat bij de horizontale as ${Li(c.L)} en ${c.xname}. De verticale as hoort bij de onderste rij: ${c.yname}.`), ref: 'blz. 131' },
      `${Li(c.L)} en ${c.xname}`, [c.yname, `de titel ${c.title.toUpperCase()}`, 'de formule']);
    return MCa({ prompt: `Je tekent de grafiek bij ${fml(c)}. Wat zet je bij de verticale as?`, uw: noteH(`De verticale as hoort bij de onderste rij van de tabel: ${c.yname}.`), ref: 'blz. 131' },
      c.yname, [`${Li(c.L)} en ${c.xname}`, `de titel ${c.title.toUpperCase()}`, 'de formule']);
  } },
  { lv: [1], w: 1, f() {
    return ORD({ prompt: 'Zet de stappen van het werkschema “de grafiek bij een formule tekenen” in de goede volgorde.', items: ['Maak een tabel.', 'Teken de horizontale as en zet de getallen erbij.', 'Teken de verticale as en zet de getallen erbij.', 'Schrijf bij de assen waar het over gaat. Zet ook de titel boven de figuur.', 'Teken de punten die volgen uit de tabel en teken de grafiek.'], uw: noteH('Zo staat het in het werkschema op blz. 131.'), ref: 'blz. 131' });
  } },
  { lv: [2], w: 1, f() {
    const a = pick([4, 5, 6]), b = '0,5', stop = a * 2;
    return MCa({ prompt: `Yesser heeft een abonnement van ${a} GB per maand. Hij verbruikt 0,5 GB per uur internetten. De hoeveelheid data die hij nog over heeft, is <b>data = ${a} − 0,5${Li('a')}</b>, met ${Li('a')} het aantal uur internet. Waarom gaat de tabel niet verder dan ${Li('a')} = ${stop}?`,
      uw: noteH(`${Li('a')} = ${stop} geeft data = ${a} − 0,5 · ${stop} = ${a} − ${a} = 0. Dan is de data op, dus verder heeft de tabel geen zin.`), ref: 'blz. 130' },
      `Bij ${Li('a')} = ${stop} is de data op.`, ['De tabel is dan vol.', `Na ${stop} uur stopt de maand.`, 'De grafiek moet een rechte lijn blijven.']);
  } },
];

export { G };
