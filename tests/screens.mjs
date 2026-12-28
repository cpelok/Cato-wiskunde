// Schermtest: opent de app op telefoonformaat, doorloopt alle paragrafen en maakt schermafbeeldingen.
// Gebruik: npm run serve (in een ander venster), dan: node tests/screens.mjs [http://localhost:8080] [map]
import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)('playwright'); // npm i -D playwright, of globaal geïnstalleerd met NODE_PATH
const BASE = process.argv[2] || 'http://localhost:8080', OUT = process.argv[3] || 'screens';
import fs from 'node:fs'; fs.mkdirSync(OUT, { recursive: true });
const errors = [];
const browser = await chromium.launch();
for (const scheme of ['light', 'dark']) {
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1, colorScheme: scheme });
  const pg = await ctx.newPage();
  pg.on('pageerror', e => errors.push(scheme + ' ' + e.message));
  pg.on('console', m => { if (m.type() === 'error' && !/fonts|Failed to load resource/.test(m.text())) errors.push(scheme + ' console: ' + m.text()); });
  await pg.route(/fonts\.(googleapis|gstatic)\.com/, r => r.abort());
  await pg.goto(BASE + '/?debug');
  if (scheme === 'light') await pg.screenshot({ path: `${OUT}/00-pin.png` });
  for (const d of '4567') await pg.click(`[data-pin="${d}"]`);
  await pg.waitForSelector('.hello');
  await pg.screenshot({ path: `${OUT}/01-home-${scheme}.png`, fullPage: true });
  if (scheme === 'dark') { await ctx.close(); continue; }
  await pg.click('[data-act=ch][data-ch="3"]'); await pg.screenshot({ path: `${OUT}/02-h3.png`, fullPage: true });
  await pg.click('[data-act=uitleg][data-par="3.4"]'); await pg.screenshot({ path: `${OUT}/03-uitleg34.png`, fullPage: true });
  // elke vraagmaker één keer tonen, een fout antwoord geven en de uitwerking vastleggen
  const gens = await pg.evaluate(async () => { const m = await import('./app/content/index.js'); return m.CHAPTERS.filter(c => c.id >= 3).flatMap(c => c.pars.map(p => [p.code, c.gens[p.code].map(g => g.lv)])); });
  for (const [code, lvs] of gens) for (let gi = 0; gi < lvs.length; gi++) {
    const lvl = lvs[gi][lvs[gi].length - 1];
    const q = await pg.evaluate(([c, l, g]) => { const q = window.__app.showQ(c, l, g); return { type: q.type, mode: q.mode }; }, [code, lvl, gi]);
    const name = `${OUT}/q-${code}-${gi}`;
    await pg.screenshot({ path: `${name}-a.png`, fullPage: true });
    if (q.type === 'mc') await pg.click('.opt >> nth=0');
    else if (q.type === 'ord') { const n = await pg.locator('[data-act=ordpick]').count(); for (let i = 0; i < n; i++) await pg.click('[data-act=ordpick]:not([disabled]) >> nth=0'); await pg.click('[data-act=ordcheck]'); }
    else if (q.type === 'tap') { const b = await pg.locator('svg.tappable').boundingBox(); await pg.mouse.click(b.x + b.width * 0.62, b.y + b.height * 0.4); await pg.click('[data-act=tapcheck]'); }
    else if (q.type === 'table') { const n = await pg.locator('.tbox').count(); for (let i = 0; i < n; i++) { await pg.click('[data-k="7"]'); await pg.click('[data-k="tab"]'); } await pg.click('[data-k="ok"]'); }
    else if (q.type === 'coord') { await pg.click('[data-k="3"]'); await pg.click('[data-k="tab"]'); await pg.click('[data-k="neg"]'); await pg.click('[data-k="2"]'); await pg.click('[data-k="ok"]'); }
    else { await pg.click('[data-k="1"]'); if (q.mode === 'dec') { await pg.click('[data-k="comma"]'); await pg.click('[data-k="5"]'); } await pg.click('[data-k="ok"]'); }
    await pg.waitForTimeout(650);
    await pg.screenshot({ path: `${name}-b.png`, fullPage: true });
  }
  // een hele toetsmix doorlopen
  await pg.evaluate(() => window.__app.startRound({ kind: 'mix', chapters: [3, 4] }));
  for (let i = 0; i < 15; i++) {
    if (await pg.locator('.opt').count()) await pg.click('.opt >> nth=0');
    else if (await pg.locator('[data-act=ordpick]').count()) { const n = await pg.locator('[data-act=ordpick]').count(); for (let k = 0; k < n; k++) await pg.click('[data-act=ordpick]:not([disabled]) >> nth=0'); await pg.click('[data-act=ordcheck]'); }
    else if (await pg.locator('svg.tappable').count()) { const b = await pg.locator('svg.tappable').boundingBox(); await pg.mouse.click(b.x + b.width / 2, b.y + b.height / 2); await pg.click('[data-act=tapcheck]'); }
    else {
      const n = (await pg.locator('.answer.coord').count()) ? 2 : Math.max(1, await pg.locator('.tbox').count());
      for (let k = 0; k < n; k++) { await pg.click('[data-k="4"]'); if (await pg.locator('[data-k=tab]').count()) await pg.click('[data-k="tab"]'); }
      await pg.click('[data-k="ok"]');
    }
    await pg.click('[data-act=next]');
  }
  await pg.screenshot({ path: `${OUT}/90-score.png`, fullPage: true });
  await pg.click('[data-act=retry]'); await pg.screenshot({ path: `${OUT}/91-retry.png`, fullPage: true });
  await ctx.close();
}
await browser.close();
console.log(errors.length ? 'FOUTEN:\n' + errors.join('\n') : 'geen fouten');
