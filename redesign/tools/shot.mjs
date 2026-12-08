// usage: node shot.mjs <baseUrl> <outDir> <name:path>... [--open]
import { chromium } from 'playwright';
const [base, out, ...rest] = process.argv.slice(2);
const openDetail = rest.includes('--open'); const pages = rest.filter(x => !x.startsWith('--'));
const b = await chromium.launch({ channel: 'chrome' });
for (const spec of pages) {
  const [name, path] = spec.split(':');
  for (const scheme of ['light', 'dark']) for (const [vw, tag] of [[1440, 'desktop'], [390, 'mobile']]) {
    const ctx = await b.newContext({ viewport: { width: vw, height: 900 }, colorScheme: scheme, deviceScaleFactor: 1 });
    const p = await ctx.newPage(); const errs = [];
    p.on('pageerror', e => errs.push(e.message)); p.on('console', m => m.type() === 'error' && errs.push(m.text()));
    await p.goto(base + path, { waitUntil: 'networkidle' }); await p.evaluate(async()=>{for(let y=0;y<document.body.scrollHeight;y+=400){scrollTo(0,y);await new Promise(r=>setTimeout(r,120))}scrollTo(0,0)}); await p.waitForTimeout(1200);
    const sw = await p.evaluate(() => document.documentElement.scrollWidth);
    if (sw > vw) console.log(`OVERFLOW ${name} ${tag} ${scheme}: ${sw}px`);
    await p.screenshot({ path: `${out}/${name}-${tag}-${scheme}.png`, fullPage: true });
    await p.screenshot({ path: `review/${name}-${tag}-${scheme}-fold.png` });
    if (openDetail) {
      // click [data-shot="1"], [data-shot="2"]... in order (fallback: first [data-open]); screenshot after each
      // click [data-shot="1"], then "2"... (each may appear only after the previous click)
      let k = 1;
      if (!(await p.$('[data-shot="1"]'))) { const t = p.locator('[data-open]').first(); await t.click(); await p.waitForTimeout(800);
        await p.screenshot({ path: `${out}/${name}-${tag}-${scheme}-detail.png` }); }
      while (await p.$(`[data-shot="${k}"]`)) {
        const t = p.locator(`[data-shot="${k}"]`).first(); await t.scrollIntoViewIfNeeded(); await t.click(); await p.waitForTimeout(800);
        await p.screenshot({ path: `${out}/${name}-${tag}-${scheme}-detail${k}.png` }); k++;
      }
    }
    if (errs.length) console.log(`ERR ${name} ${tag} ${scheme}:`, errs.join(' | '));
    await ctx.close();
  }
}
await b.close();
