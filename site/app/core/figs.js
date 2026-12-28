import { R, pick, coin, shuffle, gcd, lcm, F } from './num.js';
import { NEG, OPS, opH, frH, intH, impH, mixH, rawH, decH, plainF, chainH, noteH } from './format.js';
import { parse, evalT, numT, renT, reduceFlat, stepOnce, steps, linesH, allNums, exprGen, sn, neg } from './expr.js';
import { T, isMixed, opd, showTerms, addSub, imp1, mulTwo, NOEMERS, properFr, mixedFr } from './fracsteps.js';

/* ================= figuren (SVG) ================= */
// Een kleine 3D-tekenaar: zichtbare ribben doorgetrokken, onzichtbare ribben gestippeld (zoals in het boek).
function solid(g, o = {}) {
  const kx = o.kx ?? 0.5, ky = o.ky ?? 0.34;
  const P = g.V.map(([x, y, z]) => [x + z * kx, -(y + z * ky)]);
  const cen = [0, 1, 2].map(k => g.V.reduce((s, v) => s + v[k], 0) / g.V.length);
  const vis = g.Fc.map(f => {
    const a = g.V[f[0]], b = g.V[f[1]], c = g.V[f[2]];
    const u = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], w = [c[0] - a[0], c[1] - a[1], c[2] - a[2]];
    let n = [u[1] * w[2] - u[2] * w[1], u[2] * w[0] - u[0] * w[2], u[0] * w[1] - u[1] * w[0]];
    const fc = [0, 1, 2].map(k => f.reduce((s, i) => s + g.V[i][k], 0) / f.length);
    if (n[0] * (fc[0] - cen[0]) + n[1] * (fc[1] - cen[1]) + n[2] * (fc[2] - cen[2]) < 0) n = n.map(x => -x);
    return n[0] * kx + n[1] * ky - n[2] > 1e-9;
  });
  const E = new Map();
  g.Fc.forEach((f, fi) => f.forEach((v, i) => {
    const w = f[(i + 1) % f.length], key = Math.min(v, w) + '-' + Math.max(v, w);
    if (!E.has(key)) E.set(key, { a: Math.min(v, w), b: Math.max(v, w), vis: false });
    if (vis[fi]) E.get(key).vis = true;
  }));
  const W = o.w || 240, H = o.h || 180, pad = o.pad ?? 28;
  const xs = P.map(p => p[0]), ys = P.map(p => p[1]);
  const minx = Math.min(...xs), maxx = Math.max(...xs), miny = Math.min(...ys), maxy = Math.max(...ys);
  const s = Math.min((W - 2 * pad) / (maxx - minx || 1), (H - 2 * pad) / (maxy - miny || 1));
  const ox = (W - (maxx - minx) * s) / 2, oy = (H - (maxy - miny) * s) / 2;
  const Q = P.map(([x, y]) => [ox + (x - minx) * s, oy + (y - miny) * s]);
  const pc = [Q.reduce((t, p) => t + p[0], 0) / Q.length, Q.reduce((t, p) => t + p[1], 0) / Q.length];
  const pt = p => p.map(v => v.toFixed(1)).join(',');
  let h = '';
  g.Fc.forEach((f, fi) => { if (vis[fi]) h += `<polygon points="${f.map(i => pt(Q[i])).join(' ')}" class="face"/>`; });
  const edges = [...E.values()];
  edges.filter(e => !e.vis).forEach(e => { h += `<line x1="${Q[e.a][0]}" y1="${Q[e.a][1]}" x2="${Q[e.b][0]}" y2="${Q[e.b][1]}" class="hid"/>`; });
  edges.filter(e => e.vis).forEach(e => { h += `<line x1="${Q[e.a][0]}" y1="${Q[e.a][1]}" x2="${Q[e.b][0]}" y2="${Q[e.b][1]}" class="vis"/>`; });
  if (o.labels) o.labels.forEach((t, i) => {
    if (!t) return;
    let dx = Q[i][0] - pc[0], dy = Q[i][1] - pc[1]; const L = Math.hypot(dx, dy) || 1;
    h += `<text x="${(Q[i][0] + dx / L * 13).toFixed(1)}" y="${(Q[i][1] + dy / L * 13 + 5).toFixed(1)}" class="lb">${t}</text>`;
  });
  if (o.dims) o.dims.forEach(([a, b, t]) => {
    const mx = (Q[a][0] + Q[b][0]) / 2, my = (Q[a][1] + Q[b][1]) / 2;
    let dx = mx - pc[0], dy = my - pc[1]; const L = Math.hypot(dx, dy) || 1;
    h += `<text x="${(mx + dx / L * 14).toFixed(1)}" y="${(my + dy / L * 14 + 5).toFixed(1)}" class="dm">${t}</text>`;
  });
  return { svg: `<svg viewBox="0 0 ${W} ${H}" class="fig" aria-hidden="true">${h}</svg>`, hidden: edges.filter(e => !e.vis).map(e => [e.a, e.b]) };
}
function boxGeo(a, c, b) { // a = breedte, c = hoogte, b = diepte
  return { V: [[0, 0, 0], [a, 0, 0], [a, 0, b], [0, 0, b], [0, c, 0], [a, c, 0], [a, c, b], [0, c, b]],
    Fc: [[0, 1, 2, 3], [4, 5, 6, 7], [0, 1, 5, 4], [1, 2, 6, 5], [2, 3, 7, 6], [3, 0, 4, 7]] };
}
function ngon(n, r = 1) { const out = []; for (let i = 0; i < n; i++) { const t = (-90 - 180 / n + i * 360 / n) * Math.PI / 180; out.push([r * Math.cos(t), 0, r * Math.sin(t)]); } return out; }
function prismGeo(n, h = 1.5) {
  const b = ngon(n), V = [...b, ...b.map(([x, , z]) => [x, h, z])], Fc = [b.map((_, i) => i), b.map((_, i) => n + i)];
  for (let i = 0; i < n; i++) Fc.push([i, (i + 1) % n, n + (i + 1) % n, n + i]);
  return { V, Fc };
}
function pyrGeo(n, h = 1.7) { const b = ngon(n), V = [...b, [0, h, 0]], Fc = [b.map((_, i) => i)]; for (let i = 0; i < n; i++) Fc.push([i, (i + 1) % n, n]); return { V, Fc }; }
function triPrismGeo() { // liggend driezijdig prisma
  const t = [[0, 0, 0], [1.3, 0, 0], [0.65, 1, 0]], V = [...t, ...t.map(([x, y]) => [x, y, 1.6])];
  return { V, Fc: [[0, 1, 2], [3, 4, 5], [0, 1, 4, 3], [1, 2, 5, 4], [2, 0, 3, 5]] };
}
const svgW = (inner, W = 240, H = 180) => `<svg viewBox="0 0 ${W} ${H}" class="fig" aria-hidden="true">${inner}</svg>`;
function cylSVG() {
  return svgW(`<path d="M70 40 L70 140 A50 15 0 0 0 170 140 L170 40 Z" class="face"/><ellipse cx="120" cy="40" rx="50" ry="15" class="face top"/>
  <line x1="70" y1="40" x2="70" y2="140" class="vis"/><line x1="170" y1="40" x2="170" y2="140" class="vis"/>
  <path d="M70 140 A50 15 0 0 0 170 140" class="vis"/><path d="M70 140 A50 15 0 0 1 170 140" class="hid"/>`);
}
function coneSVG() {
  return svgW(`<path d="M120 22 L70 140 A50 15 0 0 0 170 140 Z" class="face"/>
  <line x1="120" y1="22" x2="70" y2="140" class="vis"/><line x1="120" y1="22" x2="170" y2="140" class="vis"/>
  <path d="M70 140 A50 15 0 0 0 170 140" class="vis"/><path d="M70 140 A50 15 0 0 1 170 140" class="hid"/>`);
}
function ballSVG() {
  return svgW(`<circle cx="120" cy="90" r="62" class="face"/><circle cx="120" cy="90" r="62" class="vis"/>
  <path d="M58 90 A62 18 0 0 0 182 90" class="vis"/><path d="M58 90 A62 18 0 0 1 182 90" class="hid"/>`);
}
function solidPic(type) {
  if (type === 'kubus') return solid(boxGeo(1, 1, 1)).svg;
  if (type === 'balk') return solid(boxGeo(1.8, 0.9, 1)).svg;
  if (type === 'prisma') return coin() ? solid(triPrismGeo()).svg : solid(prismGeo(pick([5, 6])), { ky: 0.45 }).svg;
  if (type === 'piramide') return solid(pyrGeo(pick([4, 4, 5, 3]))).svg;
  if (type === 'cilinder') return cylSVG();
  if (type === 'kegel') return coneSVG();
  return ballSVG();
}
// uitslagen
function cellsSVG(cells, sz = 30) {
  const mx = Math.max(...cells.map(c => c[0])) + 1, my = Math.max(...cells.map(c => c[1])) + 1;
  const W = mx * sz + 20, H = my * sz + 20;
  return svgW(cells.map(([x, y]) => `<rect x="${10 + x * sz}" y="${10 + y * sz}" width="${sz}" height="${sz}" class="face net"/>`).join(''), W, H);
}
const CUBE_OK = [
  [[0, 1], [1, 1], [2, 1], [3, 1], [1, 0], [1, 2]], [[0, 1], [1, 1], [2, 1], [3, 1], [0, 0], [0, 2]],
  [[0, 1], [1, 1], [2, 1], [3, 1], [0, 0], [1, 2]], [[0, 1], [1, 1], [2, 1], [3, 1], [0, 0], [2, 2]],
  [[0, 1], [1, 1], [2, 1], [3, 1], [0, 0], [3, 2]], [[0, 1], [1, 1], [2, 1], [3, 1], [1, 0], [2, 2]],
  [[0, 0], [1, 0], [2, 0], [2, 1], [3, 1], [4, 1]], [[0, 0], [1, 0], [1, 1], [2, 1], [2, 2], [3, 2]],
  [[0, 0], [0, 1], [1, 1], [2, 1], [2, 2], [3, 2]]];
const CUBE_BAD = [
  [[0, 0], [1, 0], [2, 0], [3, 0], [4, 0], [2, 1]], [[0, 0], [1, 0], [0, 1], [1, 1], [2, 1], [3, 1]],
  [[0, 1], [1, 1], [2, 1], [3, 1], [1, 0], [2, 0]], [[0, 0], [1, 0], [2, 0], [0, 1], [1, 1], [2, 1]],
  [[0, 1], [1, 1], [2, 1], [3, 1], [0, 0], [3, 0]], [[0, 0], [1, 0], [2, 0], [3, 0], [1, 1], [1, 2]]];
function pyrNetSVG() {
  return svgW(`<polygon points="95,65 145,65 145,115 95,115" class="face net"/>
  <polygon points="95,65 145,65 120,20" class="face net"/><polygon points="145,65 145,115 190,90" class="face net"/>
  <polygon points="95,115 145,115 120,160" class="face net"/><polygon points="95,65 95,115 50,90" class="face net"/>`);
}
function triPrismNetSVG() {
  return svgW(`<rect x="30" y="60" width="60" height="45" class="face net"/><rect x="90" y="60" width="60" height="45" class="face net"/><rect x="150" y="60" width="60" height="45" class="face net"/>
  <polygon points="90,60 150,60 120,14" class="face net"/><polygon points="90,105 150,105 120,151" class="face net"/>`);
}
function boxNetSVG() {
  return svgW(`<rect x="62" y="20" width="56" height="30" class="face net"/>
  <rect x="20" y="50" width="42" height="70" class="face net"/><rect x="62" y="50" width="56" height="70" class="face net"/>
  <rect x="118" y="50" width="42" height="70" class="face net"/><rect x="160" y="50" width="56" height="70" class="face net"/>
  <rect x="62" y="120" width="56" height="30" class="face net"/>`);
}
function cylNetSVG() {
  return svgW(`<rect x="60" y="56" width="126" height="64" class="face net"/><circle cx="122" cy="36" r="20" class="face net"/><circle cx="122" cy="140" r="20" class="face net"/>`, 240, 180);
}
function coneNetSVG() {
  return svgW(`<path d="M80 30 L190 30 A110 110 0 0 1 157 108 Z" class="face net"/><circle cx="160" cy="140" r="26" class="face net"/>`);
}
function circleSVG() {
  return svgW(`<circle cx="120" cy="92" r="70" class="face"/><circle cx="120" cy="92" r="70" class="vis"/>
  <line x1="54" y1="116" x2="186" y2="68" class="vis"/><line x1="120" y1="92" x2="155" y2="153" class="vis"/>
  <line x1="68" y1="45" x2="160" y2="35" class="vis"/><circle cx="120" cy="92" r="3" class="dot"/>
  <text x="40" y="126" class="lb">A</text><text x="192" y="68" class="lb">B</text><text x="160" y="170" class="lb">C</text>
  <text x="112" y="84" class="lb">M</text><text x="54" y="42" class="lb">D</text><text x="164" y="30" class="lb">E</text>`);
}
function polySVG(n, names) {
  const pts = []; for (let i = 0; i < n; i++) { const t = (90 + 180 / n + i * 360 / n) * Math.PI / 180; pts.push([120 + 72 * Math.cos(t), 92 + 72 * Math.sin(t)]); }
  return svgW(`<polygon points="${pts.map(p => p.map(v => v.toFixed(1)).join(',')).join(' ')}" class="face"/><polygon points="${pts.map(p => p.map(v => v.toFixed(1)).join(',')).join(' ')}" class="vis" fill="none"/>` +
    pts.map((p, i) => `<text x="${(120 + 88 * (p[0] - 120) / 72).toFixed(1)}" y="${(92 + 88 * (p[1] - 92) / 72 + 5).toFixed(1)}" class="lb">${names[i]}</text>`).join(''));
}

export { solid, boxGeo, ngon, prismGeo, pyrGeo, triPrismGeo, svgW, cylSVG, coneSVG, ballSVG, solidPic, cellsSVG, CUBE_OK, CUBE_BAD, pyrNetSVG, triPrismNetSVG, boxNetSVG, cylNetSVG, coneNetSVG, circleSVG, polySVG };
