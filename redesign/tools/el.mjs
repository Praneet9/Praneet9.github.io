import { chromium } from 'playwright';
const [url, sel, out, scheme='light', w='1440'] = process.argv.slice(2);
const b = await chromium.launch({ channel: 'chrome' });
const p = await b.newPage({ viewport: { width: +w, height: 900 }, colorScheme: scheme });
await p.goto(url, { waitUntil: 'networkidle' }); await p.waitForTimeout(800);
await p.locator(sel).screenshot({ path: out }); await b.close();
