// De schermen van de app: start, hoofdstuk, uitleg, oefenronde, score en voortgang.
import { pick, shuffle, NEG, frH, mixH, impH, F, dH, decStr, numH, coordH, checkAnswer, groupInt } from '../core/index.js';
import { CHAPTERS, TOETS, PAR, chapter, visiblePars } from '../content/index.js';
import { buildRound, makeQ } from '../engine.js';
import { DB, saveDB, record, mastery, chMastery } from '../store.js';

const $app = document.getElementById('app');
const chCls = ch => (ch % 2 ? 'ch1' : 'ch2');
const chOf = par => chCls(PAR[par].ch);
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
function plainText(html) {
  const d = document.createElement('div'); d.innerHTML = html;
  d.querySelectorAll('svg').forEach(s => s.remove());
  d.querySelectorAll('.fr').forEach(f => { const n = f.querySelector('.nu'), m = f.querySelector('.de'); f.replaceWith(document.createTextNode(' (' + n.textContent.trim() + ')/(' + m.textContent.trim() + ') ')); });
  return d.textContent.replace(/\s+/g, ' ').trim();
}
const uitlegH = s => esc(s)
  .replace(/(\d+) (\d+)\/(\d+)/g, (m, w, a, b) => `<span class="m"><span class="mx">${w}</span>${frH(a, b)}</span>`)
  .replace(/(^|[\s(])(\d+)\/(\d+)/g, (m, p, a, b) => `${p}<span class="m">${frH(a, b)}</span>`);
const CHEERS = ['Goed zo!', 'Helemaal goed!', 'Top, klopt!', 'Knap gedaan!', 'Yes, goed!'];
const go = (fn, ...a) => { window.scrollTo(0, 0); fn(...a); };

/* ================= start ================= */
export function home() {
  document.body.className = 'chm';
  const tile = (ch, small) => {
    const c = chapter(ch), m = chMastery(ch);
    return `<button class="tile paper ${chCls(ch)}${small ? ' small' : ''}" data-act="ch" data-ch="${ch}">
      <div class="no">Hoofdstuk ${ch}</div><h2>${c.title}</h2>${small ? '' : `<p>${c.sub}</p>`}
      ${m == null ? '' : `<div class="bar" aria-label="${m}% beheerst"><i style="width:${m}%"></i></div>`}</button>`;
  };
  const eerder = CHAPTERS.map(c => c.id).filter(id => !TOETS.chapters.includes(id));
  const nf = DB.flags.length;
  $app.innerHTML = `
    <header class="hello"><h1>Hoi Cato</h1><p>Oefen voor je wiskundetoets. Elke ronde krijg je nieuwe sommen, met uitleg zoals in je boek.</p></header>
    <h2 class="sect-t">${TOETS.title}</h2>
    <div class="tiles">
      ${TOETS.chapters.map(ch => tile(ch)).join('')}
      <button class="tile paper chm" data-act="mix"><div class="no">Toetsmix</div><h2>Hoofdstuk ${TOETS.chapters.join(' en ')}</h2><p>15 vragen door elkaar, vooral op toetsniveau</p></button>
    </div>
    ${eerder.length ? `<h2 class="sect-t">Eerder geoefend</h2><div class="tiles two">${eerder.map(ch => tile(ch, true)).join('')}</div>` : ''}
    <div class="foot"><button class="ghost" data-act="progress">Mijn voortgang</button>${nf ? `<button class="ghost" data-act="progress">Gemarkeerde vragen (${nf})</button>` : ''}</div>`;
}

/* ================= hoofdstuk ================= */
function chapterScreen(ch) {
  document.body.className = chCls(ch);
  const c = chapter(ch);
  const rows = visiblePars(ch).map(code => {
    const p = PAR[code], m = mastery(code);
    return `<div class="par"><div class="pn">${code}</div><h3>${p.title}</h3>
      <div class="meta">${m ? `<div class="bar"><i style="width:${m.pct}%"></i></div><span>${m.g} van de laatste ${m.n} goed</span>` : '<span>Nog niet geoefend</span>'}</div>
      <div class="acts"><button class="pill fill" data-act="par" data-par="${code}">Oefenen</button><button class="pill" data-act="uitleg" data-par="${code}">Uitleg</button></div></div>`;
  }).join('');
  $app.innerHTML = `<div class="top"><button class="back" data-act="home">‹ Start</button></div>
    <header class="chhead"><div class="no">Hoofdstuk ${ch}</div><h1>${c.title}</h1></header>
    <button class="big" data-act="chq" data-ch="${ch}">Oefen het hele hoofdstuk<small>10 vragen: eerst basis, daarna toetsniveau</small></button>
    <section class="pars paper">${rows}</section>`;
}
function uitleg(code) {
  const p = PAR[code];
  document.body.className = chOf(code);
  $app.innerHTML = `<div class="top"><button class="back" data-act="ch" data-ch="${p.ch}">‹ Hoofdstuk ${p.ch}</button></div>
    <header class="chhead"><div class="no">Paragraaf ${code}</div><h1>${p.title}</h1></header>
    <section class="uitleg paper"><ol>${p.uitleg.map(s => `<li>${uitlegH(s)}</li>`).join('')}</ol></section>
    <p class="ref">Lees ook de theorie en de samenvatting in je boek (${p.ref}).</p>
    <button class="big" data-act="par" data-par="${code}" style="margin-top:14px">Oefen ${code}<small>8 vragen</small></button>`;
}

/* ================= oefenronde ================= */
let QZ = null;
function startRound(spec) {
  QZ = { spec, qs: buildRound(spec), i: 0, res: [], inp: null, done: false };
  go(renderQ);
}
const title = spec => spec.kind === 'par' ? `${spec.par} ${PAR[spec.par].title}` : spec.kind === 'ch' ? `Hoofdstuk ${spec.ch}` : spec.kind === 'mix' ? 'Toetsmix' : 'Fouten oefenen';
function freshInput(q) {
  if (q.type === 'coord') return { f: 'x', x: '', y: '', sx: 1, sy: 1, warn: '' };
  if (q.type === 'table') return { f: 0, cells: q.answers.map(() => ({ s: 1, v: '' })), warn: '' };
  if (q.type === 'tap') return { pt: null, warn: '' };
  return { sign: 1, w: '', t: '', n: '', f: 'w', warn: '' };
}
function renderQ() {
  const q = QZ.qs[QZ.i];
  document.body.className = chOf(q.par);
  if (!QZ.done && !QZ.inp) QZ.inp = freshInput(q);
  if (q.type === 'ord' && !QZ.ord) {
    let sh; do { sh = shuffle(q.items.map((_, i) => i)); } while (sh.every((v, i) => v === i) && q.items.length > 1);
    QZ.ord = { sh, picked: [] };
  }
  const pct = Math.round(100 * QZ.i / QZ.qs.length);
  let body = '';
  if (q.type === 'num') body = QZ.done ? answerStatic(q) : numInput(q);
  else if (q.type === 'coord') body = coordInput(q);
  else if (q.type === 'table') body = tableInput(q);
  else if (q.type === 'tap') body = tapBlock(q);
  else if (q.type === 'mc') body = mcBlock(q);
  else if (q.type === 'ord') body = ordBlock(q);
  const fig = q.type === 'tap' || q.type === 'table' ? '' : (q.fig || '');
  $app.innerHTML = `
    <div class="qbar"><button class="x" data-act="quit" aria-label="Stoppen">×</button><div class="bar"><i style="width:${pct}%"></i></div><div class="cnt">${QZ.i + 1}/${QZ.qs.length}</div></div>
    <article class="card paper">
      <span class="chip">§ ${q.par} ${PAR[q.par].title}</span>${q.lvl === 2 ? '<span class="lvl">toetsniveau</span>' : ''}${q.calc ? '<span class="lvl calc">met rekenmachine</span>' : ''}
      <p class="prompt">${q.prompt}</p>
      ${q.expr ? `<div class="expr">${q.expr}</div>` : ''}
      ${fig}
      ${body}
      ${QZ.done ? feedback(q) : ''}
    </article>`;
  if (q.type === 'tap') bindTap(q);
  if (QZ.done) { const n = $app.querySelector('.fb'); if (n) n.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'nearest' }); }
}

// ---- invoer met het eigen toetsenbord ----
const showVal = v => (v.includes(',') ? groupInt(v.split(',')[0]) + ',' + v.split(',')[1] : groupInt(v));
function box(f, v, label, on, extra = '') {
  return `<div class="box ${on ? 'on' : ''} ${v ? '' : 'empty'} ${extra}" data-act="focus" data-f="${f}" role="button" tabindex="0" aria-label="${label}">${v ? showVal(v) : ''}</div>`;
}
function keypad(kind) { // kind: int | dec | frac | coord | table
  const k3 = kind === 'frac' || kind === 'coord' || (kind === 'table') ? 'tab' : kind === 'dec' ? 'comma' : 'clr';
  const k3l = { tab: 'Volgend vak', comma: ',', clr: 'Wis alles' }[k3];
  const comma = kind === 'coord' || kind === 'table' ? `<button class="key" data-k="comma" aria-label="Komma">,</button>` : '';
  return `<div class="keys">
      ${[7, 8, 9].map(k => `<button class="key" data-k="${k}">${k}</button>`).join('')}<button class="key fn" data-k="del" aria-label="Wissen">⌫</button>
      ${[4, 5, 6].map(k => `<button class="key" data-k="${k}">${k}</button>`).join('')}<button class="key" data-k="neg" aria-label="Minteken">${NEG}</button>
      ${[1, 2, 3].map(k => `<button class="key" data-k="${k}">${k}</button>`).join('')}<button class="key ${k3 === 'comma' ? '' : 'fn'}" data-k="${k3}">${k3l}</button>
      <button class="key" data-k="0">0</button>${k3 === 'clr' ? '<button class="key go wide" data-k="ok">Controleer</button>' : comma ? `${comma}<button class="key go" data-k="ok">Controleer</button>` : '<button class="key fn" data-k="clr">Wis alles</button><button class="key go" data-k="ok">Controleer</button>'}
    </div>`;
}
function numInput(q) {
  const I = QZ.inp, mode = q.mode || 'int';
  if (mode === 'frac') {
    return `<div class="answer" aria-live="polite"><div class="signbox">${I.sign < 0 ? NEG : ''}</div>${box('w', I.w, 'hele getal', I.f === 'w')}
      <div class="fbox">${box('t', I.t, 'teller', I.f === 't')}<hr>${box('n', I.n, 'noemer', I.f === 'n')}</div></div>
      <p class="inhelp">Een breuk vul je in bij teller en noemer. Bij een gemengd getal vul je ook het hele getal in.</p>
      <p class="warn">${I.warn || ''}</p>${keypad('frac')}`;
  }
  return `<div class="answer" aria-live="polite"><div class="signbox">${I.sign < 0 ? NEG : ''}</div>${box('w', I.w, 'antwoord', true, 'wide')}${q.unit ? `<span class="unit">${q.unit}</span>` : ''}</div>
    ${mode === 'dec' ? '<p class="inhelp">Een kommagetal typ je met de kommatoets.</p>' : ''}
    <p class="warn">${I.warn || ''}</p>${keypad(mode)}`;
}
function answerStatic(q) {
  const I = QZ.lastInp; if (!I) return '';
  if ((q.mode || 'int') === 'frac') return `<div class="answer"><div class="signbox">${I.sign < 0 ? NEG : ''}</div><div class="box">${I.w || (I.t ? '' : '0')}</div>${I.t || I.n ? `<div class="fbox"><div class="box">${I.t}</div><hr><div class="box">${I.n}</div></div>` : ''}</div>`;
  return `<div class="answer"><div class="signbox">${I.sign < 0 ? NEG : ''}</div><div class="box wide">${showVal(I.w)}</div>${q.unit ? `<span class="unit">${q.unit}</span>` : ''}</div>`;
}
function coordInput(q) {
  const I = QZ.done ? QZ.lastInp : QZ.inp;
  const b = (f, v, s) => `<span class="csign">${s < 0 ? NEG : ''}</span>${QZ.done ? `<div class="box">${showVal(v)}</div>` : box(f, v, f === 'x' ? 'x-coördinaat' : 'y-coördinaat', I.f === f)}`;
  return `<div class="answer coord" aria-live="polite"><span class="paren">(</span>${b('x', I.x, I.sx)}<span class="paren">,</span>${b('y', I.y, I.sy)}<span class="paren">)</span></div>
    ${QZ.done ? '' : `<p class="inhelp">Eerst de x-coördinaat, dan de y-coördinaat. Het minteken hoort bij het vak waar je in zit.</p><p class="warn">${I.warn || ''}</p>${keypad('coord')}`}`;
}
function tableInput(q) {
  const I = QZ.done ? QZ.lastInp : QZ.inp, res = QZ.done && QZ.last.cells;
  let bi = -1;
  const cells = q.cells.map((c, i) => {
    if (c != null) return `<td>${numH(c)}</td>`;
    bi++; const cell = I.cells[bi], my = bi;
    const v = (cell.s < 0 ? NEG : '') + showVal(cell.v);
    if (QZ.done) return `<td class="tin ${res[my] ? 'ok' : 'nok'}">${cell.v ? v : '–'}${res[my] ? '' : `<small>${numH(q.answers[my])}</small>`}</td>`;
    return `<td class="tin"><div class="box tbox ${I.f === my ? 'on' : ''} ${cell.v ? '' : 'empty'}" data-act="focus" data-f="${my}" role="button" tabindex="0" aria-label="vakje ${my + 1}">${cell.v ? v : ''}</div></td>`;
  }).join('');
  return `<div class="tablewrap"><table class="vtab"><tr><th>${q.head[0]}</th>${q.head.slice(1).map(h => `<td>${h}</td>`).join('')}</tr><tr><th>${q.rowLabel}</th>${cells}</tr></table></div>
    ${QZ.done ? '' : `<p class="inhelp">Tik een leeg vakje aan en typ het getal. “Volgend vak” springt door.</p><p class="warn">${I.warn || ''}</p>${keypad('table')}`}`;
}
function tapBlock(q) {
  const I = QZ.done ? QZ.lastInp : QZ.inp;
  return `<div class="tapwrap">${q.fig}</div>
    <p class="inhelp">${I.pt ? `Gekozen: (${I.pt.map(v => (v < 0 ? '-' + -v : v)).join(', ')})` : 'Tik op een roosterpunt.'}</p>
    ${QZ.done ? '' : `<p class="warn">${I.warn || ''}</p><button class="big" data-act="tapcheck" ${I.pt ? '' : 'disabled'}>Controleer</button>`}`;
}
function bindTap(q) {
  const svg = $app.querySelector('svg.tappable'); if (!svg) return;
  const [xmin, xmax, ymin, ymax, cell, pad] = svg.dataset.tap.split(',').map(Number);
  const I = QZ.done ? QZ.lastInp : QZ.inp;
  const mark = svg.querySelector('.tapmark');
  const draw = () => {
    if (!I.pt) { mark.innerHTML = ''; return; }
    const X = pad + (I.pt[0] - xmin) * cell, Y = pad + (ymax - I.pt[1]) * cell;
    const okCls = QZ.done ? (QZ.last.res === 'good' ? ' good' : ' bad') : '';
    mark.innerHTML = `<circle cx="${X}" cy="${Y}" r="9" class="tapring${okCls}"/><circle cx="${X}" cy="${Y}" r="4" class="gpt"/><text x="${X + 7}" y="${Y - 7}" class="glab">${q.tapLabel || ''}</text>`;
  };
  draw();
  if (QZ.done) {
    if (QZ.last.res !== 'good') { const [ax, ay] = q.ans; const X = pad + (ax - xmin) * cell, Y = pad + (ymax - ay) * cell; mark.innerHTML += `<circle cx="${X}" cy="${Y}" r="9" class="tapring good"/>`; }
    return;
  }
  svg.addEventListener('pointerdown', e => {
    const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY;
    const loc = p.matrixTransform(svg.getScreenCTM().inverse());
    const x = Math.round((loc.x - pad) / cell + xmin), y = Math.round(ymax - (loc.y - pad) / cell);
    if (x < xmin || x > xmax || y < ymin || y > ymax) return;
    I.pt = [x, y]; I.warn = '';
    draw(); const h = $app.querySelector('.tapwrap + .inhelp'); if (h) h.textContent = `Gekozen: (${x < 0 ? '-' + -x : x}, ${y < 0 ? '-' + -y : y})`;
    const b = $app.querySelector('[data-act=tapcheck]'); if (b) b.disabled = false;
  });
}
function mcBlock(q) {
  const short = q.options.every(o => plainText(o).length <= 12 && !o.includes('<svg'));
  const cls = q.grid2 ? 'grid2' : q.options.length === 3 && short ? 'three' : q.options.length === 2 && short ? 'two' : '';
  return `<div class="opts ${cls}">${q.options.map((o, i) => {
    let st = '';
    if (QZ.done) { if (i === q.correct) st = 'right'; else if (i === QZ.pick) st = 'wrong'; }
    return `<button class="opt ${st}" data-act="mc" data-i="${i}" ${QZ.done ? 'disabled' : ''}>${o}</button>`;
  }).join('')}</div>`;
}
function ordBlock(q) {
  const O = QZ.ord;
  const picked = O.picked.map((idx, k) => `<div class="ordchip ${q.mathItems ? 'm' : ''}"><span class="n">${k + 1}</span><span>${q.items[idx]}</span></div>`).join('');
  const pool = O.sh.map(idx => `<button class="ordchip ${q.mathItems ? 'm ' : ''}${O.picked.includes(idx) ? 'used' : ''}" data-act="ordpick" data-i="${idx}" ${O.picked.includes(idx) || QZ.done ? 'disabled' : ''}><span>${q.items[idx]}</span></button>`).join('');
  return `<div class="ordwrap"><div class="ordpicked">${picked || '<div class="ph">Tik de onderdelen hieronder aan in de goede volgorde.</div>'}</div>
    ${QZ.done ? '' : `<div class="ordlist">${pool}</div><div class="ordrow"><button class="ghost" data-act="ordreset">Opnieuw</button><button class="big" data-act="ordcheck" ${O.picked.length === q.items.length ? '' : 'disabled'}>Controleer</button></div>`}</div>`;
}
function ansText(q) {
  if (q.type === 'coord') return `(${q.ans.map(v => coordH(v)).join(', ')})`;
  if (q.range) return null;
  const a = F.of(q.ans);
  if ((q.mode || 'int') === 'frac') return mixH(a) + (!a.isInt() && Math.abs(a.n) > a.d ? ` (of ${impH(a)})` : '');
  return (q.places != null && q.places > 0 ? dH(a, q.places) : numH(a)) + (q.unit ? ' ' + q.unit : '');
}
function feedback(q) {
  const r = QZ.last, cls = r.res === 'good' ? 'good' : r.res === 'almost' ? 'almost' : 'bad';
  let ans = '';
  if ((q.type === 'num' || q.type === 'coord') && r.res !== 'good') { const t = ansText(q); ans = `<p class="ans">${r.msg ? esc(r.msg) + ' ' : ''}${t ? `Het antwoord is <span class="math">${t}</span>.` : ''}</p>`; }
  else if (r.msg && r.res !== 'good') ans = `<p class="ans">${esc(r.msg)}</p>`;
  if (q.type === 'ord' && r.res !== 'good') ans = `<p class="ans">De goede volgorde is:</p><ol class="note ${q.mathItems ? 'math' : ''}">${q.items.map(s => `<li>${s}</li>`).join('')}</ol>`;
  const uw = q.uw ? (r.res === 'good' ? `<details class="uwbox"><summary>Bekijk de uitwerking</summary>${q.uw}</details>` : `<div class="uwbox">${q.uw}</div>`) : '';
  const last = QZ.i === QZ.qs.length - 1;
  return `<section class="fb ${cls}" aria-live="polite"><h3>${r.head}</h3>${ans}${uw}
      ${q.hint && r.res !== 'good' ? `<p class="tip">Tip: ${q.hint}</p>` : ''}
      <p class="ref">In je boek: paragraaf ${q.par}${q.ref ? ', ' + q.ref : ''}</p>
      <button class="flag ${QZ.flagged ? 'done' : ''}" data-act="flag" ${QZ.flagged ? 'disabled' : ''}>${QZ.flagged ? 'Gemarkeerd. Je vindt hem terug bij Mijn voortgang.' : 'Klopt dit niet met je boek of de les? Markeer deze vraag'}</button>
    </section>
    <button class="big next" data-act="next">${last ? 'Bekijk je score' : 'Volgende vraag'}</button>`;
}
function finish(res, extra = {}) {
  const q = QZ.qs[QZ.i];
  QZ.done = true; QZ.flagged = false;
  QZ.last = { res, head: res === 'good' ? pick(CHEERS) : res === 'almost' ? 'Bijna!' : 'Helaas, dat is niet goed.', ...extra };
  QZ.res.push({ par: q.par, lvl: q.lvl, gi: q.gi, res });
  record(q.par, res === 'good');
  renderQ();
}
function checkNow() {
  const q = QZ.qs[QZ.i], r = checkAnswer(q, QZ.inp);
  if (r.res === 'empty') { QZ.inp.warn = q.type === 'tap' ? 'Tik eerst een punt aan.' : 'Vul eerst een antwoord in.'; renderQ(); return; }
  if (r.res === 'incomplete') { QZ.inp.warn = r.msg; renderQ(); return; }
  QZ.lastInp = QZ.inp; QZ.inp = null;
  finish(r.res, { msg: r.msg, cells: r.cells });
}
function nextQ() {
  QZ.done = false; QZ.inp = null; QZ.ord = null; QZ.pick = null; QZ.lastInp = null;
  if (QZ.i < QZ.qs.length - 1) { QZ.i++; go(renderQ); } else go(result);
}
function flagNow() {
  const q = QZ.qs[QZ.i], I = QZ.lastInp;
  let given = '';
  if (q.type === 'num' && I) given = (I.sign < 0 ? '-' : '') + (I.w || '') + (I.t ? (I.w ? ' ' : '') + I.t + '/' + I.n : '');
  if (q.type === 'coord' && I) given = `(${I.sx < 0 ? '-' : ''}${I.x}, ${I.sy < 0 ? '-' : ''}${I.y})`;
  if (q.type === 'tap' && I && I.pt) given = `(${I.pt.join(', ')})`;
  if (q.type === 'mc' && QZ.pick != null) given = plainText(q.options[QZ.pick]);
  const right = q.type === 'num' || q.type === 'coord' ? plainText(ansText(q) || 'bereik') : q.type === 'mc' ? plainText(q.options[q.correct]) : q.type === 'tap' ? `(${q.ans.join(', ')})` : q.type === 'table' ? q.answers.map(a => decStr(F.of(a))).join(' | ') : q.items.map(plainText).join(' > ');
  DB.flags.push({ d: new Date().toLocaleDateString('nl-NL'), par: q.par, vraag: plainText(q.prompt + ' ' + (q.expr || '')), app: right, cato: given });
  saveDB(); QZ.flagged = true; renderQ();
}
function result() {
  const n = QZ.res.length, g = QZ.res.filter(r => r.res === 'good').length, wrong = QZ.res.filter(r => r.res !== 'good');
  document.body.className = QZ.spec.kind === 'ch' ? chCls(QZ.spec.ch) : QZ.spec.kind === 'par' ? chOf(QZ.spec.par) : 'chm';
  const ratio = g / n;
  const msg = ratio === 1 ? 'Alles goed. Jij bent er klaar voor!' : ratio >= 0.8 ? 'Heel goed gedaan!' : ratio >= 0.6 ? 'Lekker bezig. Oefen je fouten nog een keer.' : 'Goed dat je oefent. Kijk de uitleg nog eens en probeer het opnieuw.';
  const byPar = {}; QZ.res.forEach(r => { const b = byPar[r.par] || (byPar[r.par] = { g: 0, t: 0 }); b.t++; if (r.res === 'good') b.g++; });
  $app.innerHTML = `<div class="top"><button class="back" data-act="home">‹ Start</button></div>
    <section class="result paper">
      <div class="score">${g}<small> van ${n}</small></div>
      <h2>${msg}</h2><p>${title(QZ.spec)}</p>
      <ul class="rlist">${Object.keys(byPar).sort().map(p => `<li><span>${p} ${PAR[p].title}</span><span>${byPar[p].g}/${byPar[p].t}</span></li>`).join('')}</ul>
    </section>
    <div class="stack">
      ${wrong.length ? `<button class="big" data-act="retry">Oefen je fouten opnieuw<small>${wrong.length} ${wrong.length === 1 ? 'nieuwe som' : 'nieuwe sommen'} van hetzelfde soort</small></button>` : ''}
      <button class="big ${wrong.length ? 'alt' : ''}" data-act="again">Nog een ronde</button>
    </div>`;
}

/* ================= voortgang ================= */
function progress() {
  document.body.className = 'chm';
  const rows = ch => visiblePars(ch).map(p => { const m = mastery(p); return `<div class="prow ${chCls(ch)}"><span class="pn">${p}</span><div><div>${PAR[p].title}</div><div class="bar"><i style="width:${m ? m.pct : 0}%"></i></div></div><span class="pc">${m ? m.g + '/' + m.n : '–'}</span></div>`; }).join('');
  const order = [...TOETS.chapters, ...CHAPTERS.map(c => c.id).filter(id => !TOETS.chapters.includes(id))];
  const fl = DB.flags.length ? DB.flags.map(f => `<div class="flagitem"><b>${esc(f.par)}</b> ${esc(f.vraag)}<br>App zegt: ${esc(f.app)}${f.cato ? `, Cato antwoordde: ${esc(f.cato)}` : ''} <span class="pc">(${esc(f.d)})</span></div>`).join('') : '<p class="muted">Nog geen gemarkeerde vragen. Klopt een vraag niet met het boek of de les? Tik dan op “Markeer deze vraag”.</p>';
  $app.innerHTML = `<div class="top"><button class="back" data-act="home">‹ Start</button></div>
    <header class="chhead"><h1>Voortgang</h1></header>
    ${order.map((ch, i) => `<section class="sect paper"><h2>Hoofdstuk ${ch}</h2>${i === 0 ? '<p class="muted">Per paragraaf: hoeveel van de laatste 10 vragen goed waren.</p>' : ''}${rows(ch)}</section>`).join('')}
    <section class="sect paper"><h2>Gemarkeerde vragen</h2>${fl}
      ${DB.flags.length ? '<div class="row"><button class="pill fill" data-act="copyflags">Kopieer de lijst</button><button class="pill" data-act="clearflags">Wis de lijst</button></div><p class="tip" id="copymsg"></p>' : ''}</section>
    <button class="ghost" data-act="reset">Voortgang wissen</button>`;
}

/* ================= interactie ================= */
function cur() { // het vak waar je nu in typt: [lees, schrijf, teken lezen, teken omdraaien, komma toegestaan]
  const q = QZ.qs[QZ.i], I = QZ.inp;
  if (q.type === 'coord') return { get: () => I[I.f], set: v => { I[I.f] = v; }, flip: () => { const k = I.f === 'x' ? 'sx' : 'sy'; I[k] = -I[k]; }, comma: true, next: () => { I.f = I.f === 'x' ? 'y' : 'x'; }, clear: () => Object.assign(I, freshInput(q)) };
  if (q.type === 'table') { const c = I.cells[I.f]; return { get: () => c.v, set: v => { c.v = v; }, flip: () => { c.s = -c.s; }, comma: true, next: () => { I.f = (I.f + 1) % I.cells.length; }, clear: () => Object.assign(I, freshInput(q)) }; }
  const mode = q.mode || 'int';
  return { get: () => I[I.f], set: v => { I[I.f] = v; }, flip: () => { I.sign = -I.sign; }, comma: mode === 'dec', next: () => { if (mode === 'frac') I.f = I.f === 'w' ? 't' : I.f === 't' ? 'n' : 'w'; }, clear: () => Object.assign(I, freshInput(q)), frac: mode === 'frac' };
}
function keyPress(k) {
  const q = QZ.qs[QZ.i];
  if (!['num', 'coord', 'table'].includes(q.type)) return;
  const c = cur(); QZ.inp.warn = '';
  const v = c.get() || '';
  if (/^\d$/.test(k)) { if (v.replace(',', '').length < 14) c.set(v === '0' ? k : v + k); }
  else if (k === 'comma') { if (c.comma && !v.includes(',')) c.set((v || '0') + ','); else if (!c.comma) QZ.inp.warn = 'Hier is het antwoord een geheel getal.'; }
  else if (k === 'del') { if (v) c.set(v.slice(0, -1)); else if (c.frac) { const I = QZ.inp; I.f = I.f === 'n' ? 't' : 'w'; } }
  else if (k === 'neg') c.flip();
  else if (k === 'tab') c.next();
  else if (k === 'clr') c.clear();
  else if (k === 'ok') { checkNow(); return; }
  renderQ();
}
document.addEventListener('click', e => {
  const k = e.target.closest('[data-k]');
  if (k && QZ && !QZ.done) { keyPress(k.dataset.k); return; }
  const a = e.target.closest('[data-act]'); if (!a || a.disabled) return;
  const act = a.dataset.act;
  if (act === 'home') go(home);
  else if (act === 'ch') go(chapterScreen, +a.dataset.ch);
  else if (act === 'uitleg') go(uitleg, a.dataset.par);
  else if (act === 'progress') go(progress);
  else if (act === 'par') startRound({ kind: 'par', par: a.dataset.par });
  else if (act === 'chq') startRound({ kind: 'ch', ch: +a.dataset.ch });
  else if (act === 'mix') startRound({ kind: 'mix', chapters: TOETS.chapters });
  else if (act === 'quit') {
    if (QZ && QZ.res.length && !confirm('Wil je stoppen met deze ronde?')) return;
    const s = QZ && QZ.spec;
    go(s && s.kind === 'par' ? () => chapterScreen(PAR[s.par].ch) : s && s.kind === 'ch' ? () => chapterScreen(s.ch) : home);
  }
  else if (act === 'focus') { const q = QZ.qs[QZ.i]; QZ.inp.f = q.type === 'table' ? +a.dataset.f : a.dataset.f; renderQ(); }
  else if (act === 'mc') { const q = QZ.qs[QZ.i]; QZ.pick = +a.dataset.i; finish(QZ.pick === q.correct ? 'good' : 'wrong'); }
  else if (act === 'ordpick') { QZ.ord.picked.push(+a.dataset.i); renderQ(); }
  else if (act === 'ordreset') { QZ.ord.picked = []; renderQ(); }
  else if (act === 'ordcheck') finish(QZ.ord.picked.every((v, i) => v === i) ? 'good' : 'wrong');
  else if (act === 'tapcheck') checkNow();
  else if (act === 'next') nextQ();
  else if (act === 'flag') flagNow();
  else if (act === 'retry') startRound({ kind: 'retry', items: QZ.res.filter(r => r.res !== 'good'), from: QZ.spec.kind === 'retry' ? QZ.spec.from : QZ.spec });
  else if (act === 'again') startRound(QZ.spec.kind === 'retry' ? QZ.spec.from : QZ.spec);
  else if (act === 'copyflags') {
    const txt = 'Gemarkeerde vragen uit de oefenapp:\n' + DB.flags.map(f => `- [${f.par}] ${f.vraag} | app: ${f.app}${f.cato ? ' | Cato: ' + f.cato : ''}`).join('\n');
    const m = document.getElementById('copymsg');
    try { navigator.clipboard.writeText(txt).then(() => { m.textContent = 'Gekopieerd. Plak de lijst in een bericht.'; }, () => { m.textContent = txt; }); } catch (err) { m.textContent = txt; }
  }
  else if (act === 'clearflags') { if (confirm('Weet je zeker dat je de lijst wilt wissen?')) { DB.flags = []; saveDB(); progress(); } }
  else if (act === 'reset') { if (confirm('Alle voortgang wissen?')) { DB.stats = {}; saveDB(); progress(); } }
});
document.addEventListener('keydown', e => {
  if (!QZ || !document.querySelector('.qbar')) return;
  const q = QZ.qs[QZ.i];
  if (QZ.done) { if (e.key === 'Enter') { e.preventDefault(); nextQ(); } return; }
  if (q.type === 'mc' && /^[1-4]$/.test(e.key) && +e.key <= q.options.length) { QZ.pick = +e.key - 1; finish(QZ.pick === q.correct ? 'good' : 'wrong'); return; }
  if (!['num', 'coord', 'table'].includes(q.type)) return;
  if (/^\d$/.test(e.key)) keyPress(e.key);
  else if (e.key === ',' || e.key === '.') keyPress('comma');
  else if (e.key === 'Backspace') keyPress('del');
  else if (e.key === '-') keyPress('neg');
  else if (e.key === '/' && q.mode === 'frac') { QZ.inp.f = QZ.inp.f === 'w' ? 't' : 'n'; renderQ(); }
  else if (e.key === 'Tab' || e.key === ' ') { e.preventDefault(); keyPress('tab'); }
  else if (e.key === 'Enter') { e.preventDefault(); keyPress('ok'); }
});

// Alleen voor tests (?debug in de adresbalk): toon één bepaalde vraag.
function showQ(par, lvl, gi) { QZ = { spec: { kind: 'par', par }, qs: [makeQ(par, lvl, gi)], i: 0, res: [], inp: null, done: false }; renderQ(); return QZ.qs[0]; }
function answerNow(inp) { QZ.inp = { ...QZ.inp, ...inp }; checkNow(); }

export { startRound, showQ, answerNow };
