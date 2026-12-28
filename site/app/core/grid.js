// Assenstelsels en grafieken als SVG, getekend zoals in het boek: roosterpapier, assen door O,
// rode stippen met schuine letters, titel in hoofdletters boven de grafiek.



const num = v => {
  if (Number.isInteger(v)) return v < 0 ? '-' + (-v) : String(v);
  const half = Math.round(v * 2) === v * 2;
  if (half) { const a = Math.abs(v), w = Math.floor(a); return (v < 0 ? '-' : '') + (w ? w : '') + '½'; }
  return String(v).replace('.', ',');
};
const fx = v => (Math.round(v * 10) / 10).toString();

// Assenstelsel met roosterpunten. o: {xmin,xmax,ymin,ymax, points:[{x,y,label}], segs:[{a:[x,y],b:[x,y],cls}], cell, tap, hideNums}
export function gridSVG(o) {
  const cell = o.cell || 30, pad = 26;
  const { xmin, xmax, ymin, ymax } = o;
  const W = (xmax - xmin) * cell + 2 * pad, H = (ymax - ymin) * cell + 2 * pad;
  const X = x => pad + (x - xmin) * cell, Y = y => pad + (ymax - y) * cell;
  let h = `<rect x="${X(xmin)}" y="${Y(ymax)}" width="${(xmax - xmin) * cell}" height="${(ymax - ymin) * cell}" class="gpaper"/>`;
  for (let x = xmin; x <= xmax; x++) h += `<line x1="${X(x)}" y1="${Y(ymax)}" x2="${X(x)}" y2="${Y(ymin)}" class="gline"/>`;
  for (let y = ymin; y <= ymax; y++) h += `<line x1="${X(xmin)}" y1="${Y(y)}" x2="${X(xmax)}" y2="${Y(y)}" class="gline"/>`;
  if (ymin <= 0 && ymax >= 0) h += `<line x1="${X(xmin) - 6}" y1="${Y(0)}" x2="${X(xmax) + 10}" y2="${Y(0)}" class="gaxis"/><text x="${X(xmax) + 14}" y="${Y(0) + 5}" class="gvar">x</text>`;
  if (xmin <= 0 && xmax >= 0) h += `<line x1="${X(0)}" y1="${Y(ymin) + 6}" x2="${X(0)}" y2="${Y(ymax) - 10}" class="gaxis"/><text x="${X(0)}" y="${Y(ymax) - 14}" class="gvar" text-anchor="middle">y</text>`;
  if (!o.hideNums) {
    for (let x = xmin; x <= xmax; x++) if (x !== 0) h += `<text x="${X(x) - (x < 0 ? 3 : 0)}" y="${Y(0) + 15}" class="gnum" text-anchor="middle">${num(x)}</text>`;
    for (let y = ymin; y <= ymax; y++) if (y !== 0) h += `<text x="${X(0) - 5}" y="${Y(y) + 4}" class="gnum" text-anchor="end">${num(y)}</text>`;
    if (xmin <= 0 && ymin <= 0) h += `<text x="${X(0) - 5}" y="${Y(0) + 15}" class="gnum go" text-anchor="end">O</text>`;
  }
  (o.segs || []).forEach(s => { h += `<line x1="${X(s.a[0])}" y1="${Y(s.a[1])}" x2="${X(s.b[0])}" y2="${Y(s.b[1])}" class="${s.cls || 'gseg'}"/>`; });
  (o.points || []).forEach(p => {
    h += `<circle cx="${X(p.x)}" cy="${Y(p.y)}" r="4" class="gpt"/>`;
    if (p.label) h += `<text x="${X(p.x) + 6}" y="${Y(p.y) - 6}" class="glab">${p.label}</text>`;
  });
  if (o.tap) h += `<g class="tapmark"></g>`;
  const data = o.tap ? ` data-tap="${[xmin, xmax, ymin, ymax, cell, pad].join(',')}"` : '';
  return `<svg viewBox="0 0 ${W} ${H}" class="fig grid${o.tap ? ' tappable' : ''}"${data} style="max-width:${Math.min(W * 1.15, 360)}px" role="img" aria-label="assenstelsel">${h}</svg>`;
}

// Grafiek bij een formule (rechte lijn y = a + b·x), met assen vanaf 0.
// o: {a, b, xmax, xstep, ymax, ystep, ymin, title, xname, yname, dots:[x...], small, xlabelEvery, ylabelEvery}
export function graphSVG(o) {
  const small = !!o.small;
  const cw = small ? 15 : 26, chh = small ? 13 : 24, padL = small ? 26 : 40, padB = small ? 16 : 34, padT = small ? 10 : 46, padR = small ? 10 : 30;
  const nx = Math.round(o.xmax / o.xstep), ymin = o.ymin || 0, ny = Math.round((o.ymax - ymin) / o.ystep);
  const W = padL + nx * cw + padR, H = padT + ny * chh + padB;
  const X = x => padL + x / o.xstep * cw, Y = y => padT + (o.ymax - y) / o.ystep * chh;
  let h = `<rect x="${padL}" y="${padT}" width="${nx * cw}" height="${ny * chh}" class="gpaper"/>`;
  for (let i = 0; i <= nx; i++) h += `<line x1="${fx(X(i * o.xstep))}" y1="${padT}" x2="${fx(X(i * o.xstep))}" y2="${padT + ny * chh}" class="gline"/>`;
  for (let j = 0; j <= ny; j++) h += `<line x1="${padL}" y1="${fx(Y(ymin + j * o.ystep))}" x2="${padL + nx * cw}" y2="${fx(Y(ymin + j * o.ystep))}" class="gline"/>`;
  h += `<line x1="${padL}" y1="${fx(Y(Math.max(0, ymin)))}" x2="${padL + nx * cw + (small ? 4 : 12)}" y2="${fx(Y(Math.max(0, ymin)))}" class="gaxis"/>`;
  h += `<line x1="${padL}" y1="${padT + ny * chh}" x2="${padL}" y2="${padT - (small ? 4 : 12)}" class="gaxis"/>`;
  if (small) {
    for (let i = 2; i <= nx; i += 2) h += `<text x="${fx(X(i * o.xstep))}" y="${fx(Y(Math.max(0, ymin)) + 12)}" class="gnum sm" text-anchor="middle">${num(i * o.xstep)}</text>`;
    const ey = ny > 8 ? 4 : 2;
    for (let j = ey; j <= ny; j += ey) h += `<text x="${padL - 3}" y="${fx(Y(ymin + j * o.ystep) + 3)}" class="gnum sm" text-anchor="end">${num(ymin + j * o.ystep)}</text>`;
  }
  if (!small) {
    const ex = o.xlabelEvery || 1, ey = o.ylabelEvery || 1;
    for (let i = 1; i <= nx; i++) if (i % ex === 0) h += `<text x="${fx(X(i * o.xstep))}" y="${fx(Y(Math.max(0, ymin)) + 15)}" class="gnum" text-anchor="middle">${num(i * o.xstep)}</text>`;
    for (let j = 0; j <= ny; j++) { const v = ymin + j * o.ystep; if (v !== 0 && j % ey === 0) h += `<text x="${padL - 5}" y="${fx(Y(v) + 4)}" class="gnum" text-anchor="end">${num(v)}</text>`; }
    h += `<text x="${padL - 5}" y="${fx(Y(Math.max(0, ymin)) + 15)}" class="gnum go" text-anchor="end">O</text>`;
    if (o.xletter) h += `<text x="${padL + nx * cw + 16}" y="${fx(Y(Math.max(0, ymin)) + 4)}" class="gvar">${o.xletter}</text>`;
    if (o.xname) h += `<text x="${padL + nx * cw}" y="${H - 4}" class="gname" text-anchor="end">${o.xname}</text>`;
    if (o.title) h += `<text x="${padL - 8}" y="14" class="gtitle">${o.title.toUpperCase()}</text>`;
    if (o.yname) h += `<text x="${padL - 8}" y="30" class="gname">${o.yname}</text>`;
  }
  if (o.a != null) {
    const f = x => o.a + o.b * x;
    let x0 = 0, x1 = o.xmax;
    // knip af binnen het venster
    const clip = (x) => Math.max(0, Math.min(o.xmax, x));
    if (o.b !== 0) {
      const xa = (ymin - o.a) / o.b, xb = (o.ymax - o.a) / o.b;
      x0 = clip(Math.max(0, Math.min(xa, xb))); x1 = clip(Math.min(o.xmax, Math.max(xa, xb)));
    }
    h += `<line x1="${fx(X(x0))}" y1="${fx(Y(f(x0)))}" x2="${fx(X(x1))}" y2="${fx(Y(f(x1)))}" class="gline-red"/>`;
    (o.dots || []).forEach(x => { h += `<circle cx="${fx(X(x))}" cy="${fx(Y(f(x)))}" r="${small ? 2.5 : 3.5}" class="gpt"/>`; });
  }
  return `<svg viewBox="0 0 ${W} ${H}" class="fig graph${small ? ' small' : ''}" style="max-width:${small ? 190 : Math.min(W * 1.1, 380)}px" role="img" aria-label="grafiek">${h}</svg>`;
}
