import * as C from '../core/index.js';
const { R, pick, coin, shuffle, gcd, lcm, F, NEG, OPS, opH, frH, intH, impH, mixH, rawH, decH, plainF, chainH, noteH, parse, evalT, numT, renT, reduceFlat, stepOnce, steps, linesH, allNums, exprGen, sn, neg, T, isMixed, opd, showTerms, addSub, imp1, mulTwo, NOEMERS, properFr, mixedFr, solid, boxGeo, ngon, prismGeo, pyrGeo, triPrismGeo, svgW, cylSVG, coneSVG, ballSVG, solidPic, cellsSVG, CUBE_OK, CUBE_BAD, pyrNetSVG, triPrismNetSVG, boxNetSVG, cylNetSVG, coneNetSVG, circleSVG, polySVG, NUM, MC, MCa, ORD, NAMEN, hoek, B, SOLIDS, solidOptions, WAAR } = C;
const G = {};
/* ---------- Hoofdstuk 1 ---------- */
G['1.1'] = [
  { lv: [1, 2], w: 3, f() {
    const t = pick(SOLIDS);
    const why = { kubus: 'Zes zijvlakken die allemaal vierkanten zijn.', balk: 'Zes zijvlakken die allemaal rechthoeken zijn.', prisma: 'Twee gelijke veelhoeken (grondvlak en bovenvlak), de andere zijvlakken zijn rechthoeken.', piramide: 'Een grondvlak met driehoekige zijvlakken die samenkomen in de top.', cilinder: 'Twee platte zijvlakken (cirkels) en één gebogen zijvlak.', kegel: 'Eén plat zijvlak en één gebogen zijvlak.', bol: 'Eén gebogen zijvlak.' }[t];
    return MCa({ prompt: 'Hoe heet dit ruimtefiguur?', fig: solidPic(t), uw: noteH(`Dit is een ${B(t)}. ${why}`), ref: 'blz. 12' }, t, solidOptions(t));
  } },
  { lv: [1, 2], w: 2, f() {
    return pick([
      () => MCa({ prompt: 'Welk ruimtefiguur heeft twee platte zijvlakken en één gebogen zijvlak?', uw: noteH('De cilinder: twee platte zijvlakken (cirkels) en één gebogen zijvlak.'), ref: 'blz. 12' }, 'cilinder', ['kegel', 'bol', 'prisma']),
      () => MCa({ prompt: 'Welk ruimtefiguur heeft één plat zijvlak en één gebogen zijvlak?', uw: noteH('De kegel: één plat zijvlak en één gebogen zijvlak.'), ref: 'blz. 12' }, 'kegel', ['cilinder', 'bol', 'piramide']),
      () => MCa({ prompt: 'Welk ruimtefiguur heeft alleen één gebogen zijvlak?', uw: noteH('De bol heeft één gebogen zijvlak.'), ref: 'blz. 12' }, 'bol', ['cilinder', 'kegel', 'kubus']),
      () => MCa({ prompt: 'Welke ruimtefiguren hebben alleen platte zijvlakken?', uw: noteH('Kubus, balk, prisma en piramide hebben alleen platte zijvlakken. Cilinder, kegel en bol hebben een gebogen zijvlak.'), ref: 'blz. 12' }, 'kubus, balk, prisma en piramide', ['cilinder, kegel en bol', 'kubus, cilinder en piramide', 'balk, kegel en prisma']),
      () => MCa({ prompt: 'Welk van deze ruimtefiguren kun je niet rollen?', uw: noteH('Alleen ruimtefiguren met een gebogen zijvlak (cilinder, kegel, bol) kun je rollen.'), ref: 'blz. 12' }, pick(['piramide', 'balk', 'prisma']), ['cilinder', 'kegel', 'bol']),
      () => MCa({ prompt: 'Een ander woord voor ruimtefiguur is…', uw: noteH('Figuren die ruimte innemen heten ruimtefiguren of lichamen.'), ref: 'blz. 12' }, 'lichaam', ['vlakke figuur', 'veelhoek', 'uitslag']),
      () => MCa({ prompt: 'Een uitslag van een ruimtefiguur is een bouwplaat zonder…', uw: noteH('Een uitslag van een ruimtefiguur is een bouwplaat zonder plakrandjes.'), ref: 'blz. 14' }, 'plakrandjes', ['zijvlakken', 'ribben', 'hoekpunten']),
    ])();
  } },
  { lv: [1, 2], w: 3, f() {
    const t = pick(['kubus', 'balk', 'piramide', 'prisma', 'cilinder', 'kegel']);
    const fig = { kubus: () => cellsSVG(pick(CUBE_OK)), balk: boxNetSVG, piramide: pyrNetSVG, prisma: triPrismNetSVG, cilinder: cylNetSVG, kegel: coneNetSVG }[t]();
    const why = { kubus: 'zes vierkanten', balk: 'zes rechthoeken', piramide: 'een grondvlak met driehoeken eromheen die samenkomen in de top', prisma: 'twee gelijke driehoeken en drie rechthoeken', cilinder: 'een rechthoek (het gebogen zijvlak) en twee cirkels', kegel: 'een stuk van een cirkel (het gebogen zijvlak) en een cirkel' }[t];
    const pool = ['kubus', 'balk', 'piramide', 'prisma', 'cilinder', 'kegel'].filter(s => s !== t && !({ kubus: ['balk', 'prisma'], balk: ['prisma', 'kubus'] }[t] || []).includes(s));
    return MCa({ prompt: 'Bij welk ruimtefiguur hoort deze uitslag?', fig, uw: noteH(`Een uitslag van een ${t} bestaat uit ${why}.`), ref: 'blz. 14' }, t, shuffle(pool).slice(0, 3));
  } },
  { lv: [2], w: 2, f() {
    const ok = coin();
    return MC({ prompt: 'Is dit een uitslag van een kubus?', fig: cellsSVG(ok ? pick(CUBE_OK) : pick(CUBE_BAD)), options: ['Ja', 'Nee'], correct: ok ? 0 : 1, fixed: true,
      uw: noteH(ok ? 'Ja. Als je hem vouwt, vormen de zes vierkanten precies een kubus.' : 'Nee. Als je hem vouwt, komen twee vierkanten op dezelfde plek en blijft er een zijvlak open.'),
      hint: 'Vouw hem in gedachten: elk vierkant moet een ander zijvlak worden.', ref: 'blz. 14' });
  } },
];

const CUBE_FACES = [[0, 1, 2, 3], [4, 5, 6, 7], [0, 1, 5, 4], [1, 2, 6, 5], [2, 3, 7, 6], [0, 3, 7, 4]];
const CUBE_XYZ = [[0, 0, 0], [1, 0, 0], [1, 0, 1], [0, 0, 1], [0, 1, 0], [1, 1, 0], [1, 1, 1], [0, 1, 1]];
const isEdge = (i, j) => CUBE_XYZ[i].reduce((s, v, k) => s + (v !== CUBE_XYZ[j][k] ? 1 : 0), 0) === 1;
const LETTERS = ['ABCDEFGH', 'PQRSTUVW'];
const eName = (Lt, i, j) => i < j ? Lt[i] + Lt[j] : Lt[j] + Lt[i];
const fName = (Lt, f) => f.map(i => Lt[i]).join('');
const naam8 = Lt => Lt.slice(0, 4) + ' ' + Lt.slice(4);
G['1.2'] = [
  { lv: [1], w: 2, f() {
    const Lt = pick(['PQRS', 'KLMN', 'ABCD']), k = R(2, 3), pos = ['linksonder', 'rechtsonder', 'rechtsboven', 'linksboven'];
    return pick([
      () => MCa({ prompt: 'Een vierkant is een vierhoek met…', uw: noteH('Een vierkant is een vierhoek met vier rechte hoeken en vier even lange zijden.'), ref: 'blz. 16' }, 'vier rechte hoeken en vier even lange zijden', ['vier even lange zijden en geen rechte hoeken', 'vier rechte hoeken en twee lange en twee korte zijden', 'twee rechte hoeken en vier even lange zijden']),
      () => WAAR({ prompt: 'Damya zegt: “Elke vierhoek is ook een vierkant.”', ref: 'blz. 16' }, false, noteH('Niet waar. Een vierkant is een bijzondere vierhoek, maar niet elke vierhoek heeft vier rechte hoeken en vier even lange zijden.')),
      () => WAAR({ prompt: 'Aya zegt: “Elk vierkant is ook een vierhoek.”', ref: 'blz. 16' }, true, noteH('Waar. Een vierkant heeft vier zijden en vier hoekpunten, dus het is een vierhoek.')),
      () => MCa({ prompt: 'Een hoek waar een hoek van je geodriehoek precies in past, heet een…', uw: noteH('Zo’n hoek heet een rechte hoek.'), ref: 'blz. 16' }, 'rechte hoek', ['scherpe hoek', 'zijde', 'diagonaal']),
      () => MCa({ prompt: `Je tekent vierkant ${Lt}. ${Lt[0]} zet je linksonder en ${Lt[1]} rechtsonder. Waar komt ${Lt[k]}?`, hint: 'In dit hoofdstuk noteren we de letters van de hoekpunten tegen de klok in.', uw: noteH(`Tegen de klok in: ${Lt[0]} linksonder, ${Lt[1]} rechtsonder, ${Lt[2]} rechtsboven, ${Lt[3]} linksboven.`), ref: 'blz. 16' }, pos[k], pos.filter((_, i) => i !== k && i > 0)),
    ])();
  } },
  { lv: [1, 2], w: 2, f() {
    const q = pick([['hoekpunten', 8], ['ribben', 12], ['zijvlakken', 6]]);
    if (coin(0.25)) return NUM({ prompt: 'Hoeveel ribben komen samen in elk hoekpunt van een kubus?', ans: 3, uw: noteH('In elk van de acht hoekpunten van een kubus komen drie ribben bij elkaar.'), ref: 'blz. 18' });
    return NUM({ prompt: `Hoeveel ${q[0]} heeft een kubus?`, ans: q[1], uw: noteH('Een kubus heeft zes zijvlakken, acht hoekpunten en twaalf ribben.'), ref: 'blz. 18' });
  } },
  { lv: [1, 2], w: 4, f(lvl) {
    const Lt = pick(LETTERS), sol = solid(boxGeo(1, 1, 1), { labels: Lt.split('') });
    const o = { fig: sol.svg, ref: 'blz. 18' };
    const kind = lvl === 1 ? pick(['hoek', 'hoek', 'face', 'dash']) : pick(['face', 'dash', 'vorm', 'hoek']);
    if (kind === 'hoek') {
      const v = R(0, 7), nb = [0, 1, 2, 3, 4, 5, 6, 7].filter(j => isEdge(v, j));
      const right = nb.map(j => eName(Lt, v, j)).join(', ').replace(/, ([^,]*)$/, ' en $1');
      const fake = () => { const non = [0, 1, 2, 3, 4, 5, 6, 7].filter(j => j !== v && !isEdge(v, j)); const r = shuffle(nb).slice(0, 2).concat([pick(non)]); return r.map(j => eName(Lt, v, j)).sort().join(', ').replace(/, ([^,]*)$/, ' en $1'); };
      const w = new Set(); while (w.size < 3) { const f = fake(); if (f !== right) w.add(f); }
      return MCa({ ...o, prompt: `Welke ribben van kubus ${naam8(Lt)} komen bij elkaar in hoekpunt ${Lt[v]}?`, uw: noteH(`In elk hoekpunt komen drie ribben bij elkaar. In ${Lt[v]} zijn dat ${right}.`) }, right, [...w]);
    }
    if (kind === 'face') {
      const fs = CUBE_FACES, e = pick([[0, 1], [1, 2], [2, 3], [0, 3], [4, 5], [5, 6], [6, 7], [4, 7], [0, 4], [1, 5], [2, 6], [3, 7]]);
      const inF = fs.filter(f => f.includes(e[0]) && f.includes(e[1]));
      const right = inF.map(f => fName(Lt, f)).join(' en ');
      const others = fs.filter(f => !inF.includes(f));
      const w = new Set(); while (w.size < 3) { const c = shuffle([pick(inF), pick(others)]); const s = c.map(f => fName(Lt, f)).join(' en '); if (s !== right) w.add(s); if (w.size < 3 && coin(0.3)) w.add(shuffle(others).slice(0, 2).map(f => fName(Lt, f)).join(' en ')); }
      return MCa({ ...o, prompt: `In welke zijvlakken ligt ribbe ${eName(Lt, ...e)}?`, uw: noteH(`Ribbe ${eName(Lt, ...e)} ligt in twee zijvlakken: ${right}.`) }, right, [...w].slice(0, 3));
    }
    if (kind === 'dash') {
      const right = sol.hidden.map(([a, b]) => eName(Lt, a, b)).sort().join(', ').replace(/, ([^,]*)$/, ' en $1');
      const wr = [[1, 2, 2, 6, 5, 6], [0, 4, 4, 5, 0, 1], [4, 7, 6, 7, 3, 7]].map(a => [eName(Lt, a[0], a[1]), eName(Lt, a[2], a[3]), eName(Lt, a[4], a[5])].sort().join(', ').replace(/, ([^,]*)$/, ' en $1'));
      return MCa({ ...o, prompt: 'Welke ribben zijn gestippeld getekend?', uw: noteH(`Ribben die je in werkelijkheid niet ziet, worden als stippellijnen getekend: ${right}.`) }, right, wr);
    }
    return MCa({ ...o, prompt: `Welke vorm heeft zijvlak ${fName(Lt, [4, 5, 6, 7])} in werkelijkheid?`, hint: 'In de tekening ziet het er scheef uit, maar hoe is het echt?', uw: noteH('Alle zijvlakken van een kubus zijn vierkanten, ook al teken je het bovenvlak scheef.') }, 'een vierkant', ['een scheve vierhoek', 'een rechthoek die geen vierkant is', 'een driehoek']);
  } },
  { lv: [2], w: 2, f() {
    const n = R(2, 4), have = R(Math.ceil(n * n * n / 4), n * n * n - 2);
    if (coin(0.4)) return NUM({ prompt: `Je bouwt een kubus met ribben van ${n} cm van blokjes van 1 cm bij 1 cm bij 1 cm. Hoeveel blokjes heb je nodig?`, ans: n ** 3, uw: noteH(`Een laag is ${n} bij ${n}, dat zijn ${n * n} blokjes. Er zijn ${n} lagen: ${n} · ${n} · ${n} = ${B(n ** 3)}.`), ref: 'blz. 48' });
    return NUM({ prompt: `Een bouwwerk bestaat uit ${have} blokjes van 1 cm. Het moet een kubus worden met ribben van ${n} cm. Hoeveel blokjes zijn er nog nodig?`, ans: n ** 3 - have, uw: noteH(`Voor de kubus heb je ${n} · ${n} · ${n} = ${n ** 3} blokjes nodig. Nog nodig: ${n ** 3} − ${have} = ${B(n ** 3 - have)}.`), ref: 'blz. 48' });
  } },
];

const PAIRS = [['ABCD', 'EFGH'], ['ABFE', 'DCGH'], ['BCGF', 'ADHE']];
G['1.3'] = [
  { lv: [1, 2], w: 2, f() {
    return pick([
      () => MCa({ prompt: 'Een rechthoek is een vierhoek met…', uw: noteH('Een rechthoek is een vierhoek met vier rechte hoeken.'), ref: 'blz. 23' }, 'vier rechte hoeken', ['vier even lange zijden', 'twee rechte hoeken', 'vier even lange zijden en geen rechte hoeken']),
      () => WAAR({ prompt: 'Kyo zegt: “Elk vierkant is ook een rechthoek.”', ref: 'blz. 23' }, true, noteH('Waar. Een vierkant heeft vier rechte hoeken, dus het is ook een rechthoek.')),
      () => WAAR({ prompt: 'Levay zegt: “Elke rechthoek is ook een vierkant.”', ref: 'blz. 23' }, false, noteH('Niet waar. Bij een rechthoek hoeven niet alle zijden even lang te zijn.')),
      () => MCa({ prompt: 'Wat betekent KL = 3 cm?', uw: noteH('KL = 3 cm betekent dat de afstand tussen de hoekpunten K en L 3 cm is.'), ref: 'blz. 23' }, 'De afstand tussen K en L is 3 cm.', ['De rechthoek KL heeft een omtrek van 3 cm.', 'Hoekpunt K ligt 3 cm boven L.', 'Er zijn 3 hoekpunten tussen K en L.']),
      () => MCa({ prompt: 'Een uitslag van een balk bestaat uit zes…', uw: noteH('Alle zijvlakken van een balk zijn rechthoeken, dus een uitslag van een balk bestaat uit zes rechthoeken.'), ref: 'blz. 24' }, 'rechthoeken', ['vierkanten', 'driehoeken', 'cirkels']),
      () => MCa({ prompt: 'Een kubus is een bijzondere balk. Wat is het bijzondere?', uw: noteH('Bij een kubus zijn alle ribben even lang, dus alle zijvlakken zijn vierkanten.'), ref: 'blz. 48' }, 'Alle ribben zijn even lang.', ['Hij heeft meer zijvlakken.', 'Hij heeft geen rechte hoeken.', 'Hij heeft minder hoekpunten.']),
      () => { const Lt = pick(['EFGH', 'KLMN', 'PQRS']), s = pick([[0, 1, 2, 3], [1, 2, 3, 0]]); return MCa({ prompt: `Welke zijde van rechthoek ${Lt} is even lang als zijde ${Lt[s[0]]}${Lt[s[1]]}?`, uw: noteH(`De overstaande zijde is even lang: ${Lt[s[3]]}${Lt[s[2]]}.`), ref: 'blz. 23' }, Lt[s[3]] + Lt[s[2]], [Lt[s[1]] + Lt[s[2]], Lt[s[0]] + Lt[s[2]], Lt[s[0]] + Lt[s[3]]]); },
    ])();
  } },
  { lv: [1, 2], w: 4, f(lvl) {
    let a = R(3, 7), b = R(2, 5), c = R(2, 5);
    const sq = lvl === 2 && coin(0.4); if (sq) { c = b; if (a === b) a = b + R(1, 3); } else while (b === c || a === b || a === c) { b = R(2, 5); c = R(2, 6); }
    const Lt = 'ABCDEFGH', sol = solid(boxGeo(a, c, b), { labels: Lt.split(''), dims: [[0, 1, a], [1, 2, b], [0, 4, c]] });
    const o = { fig: sol.svg + '<p class="figcap">De afmetingen zijn in cm.</p>', ref: 'blz. 24' };
    const kind = lvl === 1 ? pick(['tel', 'paar']) : pick(sq ? ['vierk', 'mier', 'tel'] : ['mier', 'mier', 'paar', 'tel']);
    if (kind === 'tel') {
      const L = pick([a, b, c]), cnt = [a, b, c].filter(x => x === L).length * 4;
      return NUM({ ...o, prompt: `Hoeveel ribben van deze balk zijn ${L} cm lang?`, ans: cnt, uw: noteH(`Elke lengte komt bij een balk vier keer voor. ${cnt === 8 ? 'Hier zijn twee afmetingen ' + L + ' cm, dus 4 + 4 = 8.' : 'Dus ' + cnt + ' ribben.'}`) });
    }
    if (kind === 'paar') {
      const p = pick(PAIRS), k = R(0, 1);
      return MCa({ ...o, prompt: `Welk zijvlak is even groot als ${p[k]}?`, uw: noteH(`Overstaande zijvlakken van een balk zijn even groot: ${p[0]} en ${p[1]}.`) }, p[1 - k], shuffle(PAIRS.filter(q => q !== p).flat()).slice(0, 3));
    }
    if (kind === 'vierk') {
      return MCa({ ...o, prompt: 'Welke zijvlakken van deze balk zijn vierkant?', uw: noteH(`BC en AE zijn allebei ${b} cm, dus de zijvlakken met deze ribben zijn vierkant: BCGF en ADHE.`) }, 'BCGF en ADHE', ['ABCD en EFGH', 'ABFE en DCGH', 'Geen enkel zijvlak']);
    }
    const pr = pick([[7, 1], [4, 2], [5, 3], [6, 0]]);
    return NUM({ ...o, prompt: `Een mier loopt zonder omweg over de ribben van hoekpunt ${Lt[pr[0]]} naar hoekpunt ${Lt[pr[1]]}. Hoeveel cm loopt de mier?`, ans: a + b + c,
      hint: 'De mier moet één keer de lengte, één keer de breedte en één keer de hoogte lopen.',
      uw: noteH(`De mier loopt over drie ribben: één van ${a} cm, één van ${b} cm en één van ${c} cm. Samen ${a} + ${b} + ${c} = ${B(a + b + c)} cm.`) });
  } },
];

G['1.4'] = [
  { lv: [1, 2], w: 3, f() {
    return pick([
      () => MCa({ prompt: 'Elk punt op een cirkel ligt even ver van het…', uw: noteH('Elk punt op een cirkel ligt even ver van het middelpunt.'), ref: 'blz. 29' }, 'middelpunt', ['randpunt', 'snijpunt', 'hoekpunt']),
      () => MCa({ prompt: 'De afstand tussen de metalen punt en de potloodpunt van je passer is gelijk aan…', uw: noteH('De afstand tussen de metalen punt en de potloodpunt is gelijk aan de straal van de cirkel.'), ref: 'blz. 29' }, 'de straal', ['de diameter', 'het middelpunt', 'de omtrek']),
      () => MCa({ prompt: 'Een ander woord voor diameter is…', uw: noteH('Een diameter heet ook wel middellijn.'), ref: 'blz. 29' }, 'middellijn', ['straal', 'middelpunt', 'diagonaal']),
      () => MCa({ prompt: 'Waar zet je de metalen punt van de passer neer?', uw: noteH('Het punt waar je de metalen punt neerzet, is het middelpunt van de cirkel.'), ref: 'blz. 29' }, 'Op het middelpunt van de cirkel', ['Op de cirkel zelf', 'Aan het eind van de diameter', 'Maakt niet uit']),
      () => MCa({ prompt: 'Een cilinder heeft twee platte zijvlakken. Welke vorm hebben die?', uw: noteH('De platte zijvlakken van een cilinder hebben de vorm van een cirkel.'), ref: 'blz. 29' }, 'een cirkel', ['een vierkant', 'een rechthoek', 'een driehoek']),
    ])();
  } },
  { lv: [1, 2], w: 2, f() {
    const k = pick(['diameter', 'straal', 'geen van beide']);
    const ans = { diameter: 'AB', straal: 'MC', 'geen van beide': 'DE' }[k];
    const prompt = k === 'geen van beide' ? 'Welk lijnstuk is géén straal en géén diameter?' : `Welk lijnstuk is een ${k}?`;
    return MC({ prompt, fig: circleSVG(), options: ['AB', 'MC', 'DE'], correct: ['AB', 'MC', 'DE'].indexOf(ans), fixed: true,
      uw: noteH('M is het middelpunt. AB gaat van de ene kant door het middelpunt naar de andere kant: een diameter. MC gaat van het middelpunt naar een punt op de cirkel: een straal. DE gaat niet door M en begint niet in M.'), ref: 'blz. 29' });
  } },
  { lv: [1, 2], w: 3, f(lvl) {
    if (lvl === 2 && coin(0.5)) {
      const s = 2 * R(2, 5), l = s + R(2, 6);
      return NUM({ prompt: `Je tekent rechthoek ABCD met AB = ${l} cm en BC = ${s} cm. Daarin teken je een zo groot mogelijke cirkel die niet buiten de rechthoek komt. Hoeveel cm is de straal?`,
        ans: s / 2, hint: 'Hoe breed mag de cirkel hoogstens zijn?', uw: noteH(`De cirkel past precies tussen de lange zijden, dus de diameter is ${s} cm. De straal is de helft: ${s} : 2 = ${B(s / 2)} cm.`), ref: 'blz. 48' });
    }
    if (coin()) { const r = R(2, 15); return NUM({ prompt: `Een cirkel heeft een straal van ${r} cm. Hoeveel cm is de diameter?`, ans: 2 * r, uw: noteH(`Een diameter bestaat uit twee stralen: 2 · ${r} = ${B(2 * r)} cm.`), ref: 'blz. 29' }); }
    const d = 2 * R(2, 15); return NUM({ prompt: `Een cirkel heeft een diameter van ${d} cm. Hoeveel cm is de straal?`, ans: d / 2, uw: noteH(`De straal is de helft van de diameter: ${d} : 2 = ${B(d / 2)} cm.`), ref: 'blz. 29' });
  } },
  { lv: [1], w: 1, f() {
    return ORD({ prompt: 'Zet de stappen voor het gebruiken van een passer in de goede volgorde.', items: ['Zorg dat de metalen punt en de potloodpunt even ver uitsteken.', 'Houd je passer bovenaan vast.', 'Druk op de metalen punt en draai de passer soepel rond.'], uw: noteH('Zo staat het in het werkschema “een passer gebruiken”.'), ref: 'blz. 30' });
  } },
];

G['1.5'] = [
  { lv: [1, 2], w: 3, f() {
    let a, b, c; do { a = R(3, 8); b = R(2, 7); c = R(2, 8); } while (a >= b + c || b >= a + c || c >= a + b || a === b || b === c || a === c);
    const mid = pick(['P', 'Q']), ans = mid === 'P' ? b : c;
    if (coin(0.25)) return MCa({ prompt: 'Je tekent een driehoek op ware grootte. Je kent de lengten van de drie zijden. Wat doe je met de cirkelboogjes als de driehoek klaar is?', uw: noteH('Laat de cirkelboogjes staan. Dan ziet je docent hoe je de driehoek hebt getekend.'), ref: 'blz. 33' }, 'Ik laat ze staan.', ['Ik gum ze uit.', 'Ik trek ze dik over.', 'Ik maak er hele cirkels van.']);
    return MC({ prompt: `Je tekent △PQR met PQ = ${a} cm, PR = ${b} cm en QR = ${c} cm. Je hebt PQ al getekend. Punt R ligt op de cirkel met middelpunt ${mid} en straal…`,
      options: [`${a} cm`, `${b} cm`, `${c} cm`], correct: [a, b, c].indexOf(ans), fixed: true,
      uw: noteH(`${mid}R = ${ans} cm, dus R ligt op de cirkel met middelpunt ${mid} en straal ${ans} cm. Teken een gedeelte van die cirkel; het snijpunt met het andere boogje is R.`), ref: 'blz. 33' });
  } },
  { lv: [1, 2], w: 3, f(lvl) {
    if (lvl === 1 && coin(0.5)) {
      const n = pick([4, 5, 6]);
      const nm = 'ABCDEF'.slice(0, n).split(''), list = [];
      for (let i = 0; i < n; i++) for (let j = i + 2; j < n; j++) if (!(i === 0 && j === n - 1)) list.push(nm[i] + nm[j]);
      return NUM({ prompt: `Hoeveel diagonalen heeft een ${hoek(n)}?`, fig: polySVG(n, nm), ans: list.length, uw: noteH(`Verbind steeds twee hoekpunten die niet naast elkaar liggen: ${list.join(', ')}. Dat zijn er ${B(list.length)}.`), ref: 'blz. 34' });
    }
    const n = pick([5, 6]), nm = 'ABCDEF'.slice(0, n).split('');
    let i = R(0, n - 1), j = R(0, n - 1); while (j === i) j = R(0, n - 1);
    const adj = Math.abs(i - j) === 1 || Math.abs(i - j) === n - 1, s = nm[Math.min(i, j)] + nm[Math.max(i, j)];
    return MC({ prompt: `Is ${s} een zijde of een diagonaal van ${hoek(n)} ${nm.join('')}?`, fig: polySVG(n, nm), options: ['Een zijde', 'Een diagonaal'], correct: adj ? 0 : 1, fixed: true,
      uw: noteH(adj ? `${s} verbindt twee hoekpunten die naast elkaar liggen, dus het is een zijde.` : `${s} verbindt twee hoekpunten die niet naast elkaar liggen, dus het is een diagonaal.`), ref: 'blz. 34' });
  } },
  { lv: [1, 2], w: 5, f(lvl) {
    const n = lvl === 1 ? R(3, 8) : (coin(0.2) ? pick([12, 13]) : R(4, 10));
    const why = `Het grondvlak is een ${hoek(n)}. Zijvlakken: grondvlak + bovenvlak + ${n} rechthoeken = ${n + 2}. Hoekpunten: ${n} onder en ${n} boven = ${2 * n}. Ribben: ${n} onder, ${n} boven en ${n} opstaand = ${3 * n}.`;
    const o = { ref: 'blz. 37', hint: 'Bedenk eerst wat voor veelhoek het grondvlak is.' };
    const what = pick([['zijvlakken', n + 2], ['hoekpunten', 2 * n], ['ribben', 3 * n]]);
    if (lvl === 1) return NUM({ ...o, prompt: `Het grondvlak van een prisma is een ${hoek(n)}. Hoeveel ${what[0]} heeft het prisma?`, ans: what[1], uw: noteH(why) });
    const kind = pick(['rev', 'rev', 'ab', 'shape']);
    if (kind === 'shape') {
      return NUM({ ...o, prompt: `Een prisma heeft ${n + 2} zijvlakken. Het grondvlak is een veelhoek. Hoeveel hoeken heeft het grondvlak?`, ans: n, uw: noteH(`Er zijn ${n + 2} zijvlakken. Twee daarvan zijn grondvlak en bovenvlak, de andere ${n} zijn rechthoeken. Het grondvlak is dus een ${hoek(n)}.`) });
    }
    if (kind === 'ab') {
      const m = n + R(1, 4);
      return NUM({ ...o, prompt: `Prisma A heeft ${n + 2} zijvlakken. Prisma B heeft ${m + 2} zijvlakken. Hoeveel hoekpunten heeft prisma B meer dan prisma A?`, ans: 2 * (m - n),
        uw: noteH(`A: ${n + 2} − 2 = ${n} rechthoeken, dus het grondvlak is een ${hoek(n)} en A heeft ${2 * n} hoekpunten. B: grondvlak is een ${hoek(m)}, dus ${2 * m} hoekpunten. Verschil: ${2 * m} − ${2 * n} = ${B(2 * (m - n))}.`) });
    }
    const pool = [['zijvlakken', n + 2], ['hoekpunten', 2 * n], ['ribben', 3 * n]];
    const given = pick(pool), ask = pick(pool.filter(p => p !== given));
    return NUM({ ...o, prompt: `Een prisma heeft ${given[1]} ${given[0]}. Hoeveel ${ask[0]} heeft het prisma?`, ans: ask[1], uw: noteH(`${given[1]} ${given[0]} betekent dat het grondvlak een ${hoek(n)} is. ` + why) });
  } },
  { lv: [1, 2], w: 2, f() {
    return pick([
      () => MCa({ prompt: 'Grondvlak en bovenvlak van een prisma zijn…', uw: noteH('Bij een prisma zijn grondvlak en bovenvlak gelijke veelhoeken. De andere zijvlakken zijn rechthoeken.'), ref: 'blz. 37' }, 'gelijke veelhoeken', ['altijd vierkanten', 'altijd driehoeken', 'cirkels']),
      () => MCa({ prompt: 'De zijvlakken van een prisma die geen grondvlak of bovenvlak zijn, zijn…', uw: noteH('Die zijvlakken zijn rechthoeken.'), ref: 'blz. 37' }, 'rechthoeken', ['driehoeken', 'cirkels', 'zeshoeken']),
      () => WAAR({ prompt: 'Het grondvlak van een prisma moet altijd onderaan liggen.', ref: 'blz. 37' }, false, noteH('Niet waar. Het grondvlak hoeft niet op de grond te staan. De namen grondvlak en bovenvlak mag je zelfs verwisselen.')),
      () => WAAR({ prompt: 'Tessa zegt: “Elke balk is een prisma.”', ref: 'blz. 38' }, true, noteH('Waar. Een balk heeft twee gelijke rechthoeken als grondvlak en bovenvlak, en de andere zijvlakken zijn rechthoeken.')),
      () => WAAR({ prompt: 'Bob zegt: “Elk prisma is een balk.”', ref: 'blz. 38' }, false, noteH('Niet waar. Een prisma met bijvoorbeeld een driehoek als grondvlak is geen balk.')),
      () => MCa({ prompt: 'Verbind je twee hoekpunten van een veelhoek, dan krijg je een zijde of een…', uw: noteH('Je krijgt een zijde of een diagonaal.'), ref: 'blz. 34' }, 'diagonaal', ['straal', 'ribbe', 'diameter']),
    ])();
  } },
];

G['1.6'] = [
  { lv: [1, 2], w: 5, f(lvl) {
    const n = lvl === 1 ? R(3, 8) : (coin(0.2) ? pick([12, 13]) : R(4, 10));
    const why = `Het grondvlak is een ${hoek(n)}. Zijvlakken: grondvlak + ${n} driehoeken = ${n + 1}. Hoekpunten: ${n} van het grondvlak + de top = ${n + 1}. Ribben: ${n} van het grondvlak + ${n} opstaande ribben = ${2 * n}.`;
    const o = { ref: 'blz. 39', hint: 'Bedenk eerst wat voor veelhoek het grondvlak is.' };
    const pool = [['zijvlakken', n + 1], ['hoekpunten', n + 1], ['ribben', 2 * n]];
    if (lvl === 1) { const w = pick(pool); return NUM({ ...o, prompt: `Het grondvlak van een piramide is een ${hoek(n)}. Hoeveel ${w[0]} heeft de piramide?`, ans: w[1], uw: noteH(why) }); }
    let given = pick(pool), ask = pick(pool.filter(p => p[0] !== given[0]));
    return NUM({ ...o, prompt: `Een piramide heeft ${given[1]} ${given[0]}. Hoeveel ${ask[0]} heeft de piramide?`, ans: ask[1], uw: noteH(`${given[1]} ${given[0]} betekent dat het grondvlak een ${hoek(n)} is. ` + why) });
  } },
  { lv: [1, 2], w: 3, f() {
    const kind = pick(['top', 'opst', 'vorm', 'dash']);
    const n = kind === 'dash' ? 4 : pick([4, 5]), nm = 'ABCDE'.slice(0, n).split(''), sol = solid(pyrGeo(n), { labels: [...nm, 'T'] });
    const name = 'T ' + nm.join(''), o = { fig: sol.svg, ref: 'blz. 39' };
    if (kind === 'top') return MCa({ ...o, prompt: `Welk punt is de top van piramide ${name}?`, uw: noteH(`Aan de naam ${name} zie je dat T de top is en ${nm.join('')} het grondvlak.`) }, 'T', shuffle(nm).slice(0, 3));
    if (kind === 'opst') {
      const right = nm.map(x => 'T' + x).join(', ').replace(/, ([^,]*)$/, ' en $1');
      const base = nm.map((x, i) => x + nm[(i + 1) % n]).join(', ').replace(/, ([^,]*)$/, ' en $1');
      const part = nm.slice(0, n - 1).map(x => 'T' + x).join(', ').replace(/, ([^,]*)$/, ' en $1');
      return MCa({ ...o, prompt: `Welke ribben zijn de opstaande ribben van piramide ${name}?`, uw: noteH(`De opstaande ribben komen samen in de top: ${right}.`) }, right, [base, part, n === 4 ? 'AC en BD' : 'AC, BD en CE']);
    }
    if (kind === 'vorm') return MCa({ ...o, prompt: 'Welke vorm hebben de opstaande zijvlakken van een piramide?', uw: noteH('De opstaande zijvlakken van een piramide zijn driehoeken die samenkomen in de top.') }, 'driehoeken', ['rechthoeken', 'vierkanten', 'cirkels']);
    const lbl = [...nm, 'T'], nameE = ([a, b]) => (lbl[b] === 'T' ? 'T' + lbl[a] : lbl[a] + lbl[b]);
    const right = sol.hidden.map(nameE).sort().join(', ').replace(/, ([^,]*)$/, ' en $1');
    const wr = shuffle([['TA', 'TB', 'AB'], ['TB', 'TC', 'BC'], ['AB', 'BC', 'TB'], ['TA', 'AB', 'TC']]).map(a => a.sort().join(', ').replace(/, ([^,]*)$/, ' en $1')).filter(x => x !== right).slice(0, 3);
    return MCa({ ...o, prompt: 'Welke ribben zijn gestippeld getekend?', uw: noteH(`Ribben die je in werkelijkheid niet ziet, teken je gestippeld: ${right}.`) }, right, wr);
  } },
  { lv: [1, 2], w: 1, f() {
    return ORD({ prompt: 'Zet de stappen voor het tekenen van een uitslag van piramide T ABCD in de goede volgorde.', items: ['Teken eerst het grondvlak.', 'Teken daarna de opstaande zijvlakken. Gebruik je passer.', 'Zet de letters bij de hoekpunten.'], uw: noteH('Eerst het grondvlak, dan de opstaande zijvlakken met de passer, en tot slot de letters.'), ref: 'blz. 41' });
  } },
];

export { G };
