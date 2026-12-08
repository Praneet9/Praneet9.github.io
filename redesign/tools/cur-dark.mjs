import { chromium } from 'playwright';
const b = await chromium.launch({ channel: 'chrome' });
for (const [w, tag] of [[1440,'desktop'],[390,'mobile']]) {
  const p = await b.newPage({ viewport: { width: w, height: 900 } });
  await p.goto('http://localhost:8811/', { waitUntil: 'networkidle' });
  // the toggle is commented out in index.html; replicate changeMode() class swap
  await p.evaluate(() => { document.querySelectorAll('.light-mode').forEach(e => e.classList.replace('light-mode','dark-mode'));
    document.querySelectorAll('.btn-outline-dark').forEach(e => e.classList.replace('btn-outline-dark','btn-outline-light'));
    document.body.classList.replace('light-body','dark-body'); });
  await p.evaluate(async()=>{for(let y=0;y<document.body.scrollHeight;y+=400){scrollTo(0,y);await new Promise(r=>setTimeout(r,120))}scrollTo(0,0)}); await p.waitForTimeout(1500);
  await p.screenshot({ path: `../redesign/current-${tag}-dark.png`, fullPage: true });
  await p.close();
}
await b.close();
