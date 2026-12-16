// Builds /work/<id>/index.html for every project in content.js, plus a 1200x630
// link-preview image (/work/<id>/og.png) when Playwright is installed.
// Run after editing content.js:   node tools/build.mjs
// For preview images, once:       cd tools && npm install
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'fs';
import { dirname, join, extname } from 'path';
import { fileURLToPath } from 'url';
import vm from 'vm';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const SITE = 'https://www.praneet.me';
const { PROJECTS, CAP_LABEL, viz } = vm.runInNewContext(readFileSync(join(ROOT, 'content.js'), 'utf8') + ';({ PROJECTS, CAP_LABEL, viz })');
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const FONTS = `<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Geist:wght@400;500;600;700&family=Geist+Mono:wght@400;500&family=Fraunces:ital,opsz,wght@0,9..144,400;0,9..144,600;0,9..144,800;1,9..144,400&display=swap" rel="stylesheet">
<link rel="stylesheet" href="/site.css">`;

function page(p, i) {
  const n = PROJECTS.length, prev = PROJECTS[(i + n - 1) % n], next = PROJECTS[(i + 1) % n], url = `${SITE}/work/${p.id}/`;
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(p.title)} · Praneet Bomma</title>
<meta name="description" content="${esc(p.hook)}">
<link rel="canonical" href="${url}">
<meta property="og:type" content="article">
<meta property="og:url" content="${url}">
<meta property="og:title" content="${esc(p.title)}">
<meta property="og:description" content="${esc(p.hook)}">
<meta property="og:image" content="${url}og.png">
<meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" type="image/png" sizes="32x32" href="/assets/favicon.png">
<link rel="apple-touch-icon" href="/assets/apple-touch-icon.png">
${FONTS}
<script>(function(){try{var t=localStorage.getItem('theme');if(t)document.documentElement.dataset.theme=t}catch(e){}})();</script>
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
<header class="bar"><div class="wrap">
  <a class="brand" href="/" aria-label="Praneet Bomma, home"><img src="/assets/avatar-headphones.png" alt="" width="24" height="32">praneet9</a>
  <nav aria-label="Sections"><a href="/#caps">What I do</a><a href="/#work">Projects</a><a href="/#experience">Experience</a><a href="/#skills">Skills</a><a href="/#about">About</a><a href="/#contact">Contact</a></nav>
  <button class="sw" id="theme" aria-label="Switch between light and dark theme">
    <svg class="moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>
    <svg class="sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>
  </button>
  <a class="btn" href="/Praneet.pdf">Résumé</a>
</div></header>
<main id="main"><article class="lr">
  <div class="top"><a href="/#work">← All projects</a><span>Case ${String(i + 1).padStart(2, '0')} of ${n}</span></div>
  <div class="kick">${p.org} · ${p.year} · ${p.lead}</div><h1>${p.title}</h1><p class="stand">${p.hook}</p>
  <figure style="margin:0"><div class="fig">${viz(p.type, 8)}</div><figcaption>Illustration: ${p.flow.join(' → ')}.</figcaption></figure>
  <p>${p.summary}</p>
  <div class="stats"><div><b>${p.metric}</b><span>${p.metricLabel}</span></div>${p.metric2 ? `<div><b>${p.metric2}</b><span>${p.metric2Label}</span></div>` : `<div><b>${p.caps.length}</b><span>skills it shows: ${p.caps.map(c => CAP_LABEL[c]).join(', ')}</span></div>`}</div>
  <h4>How it works</h4><ol class="steps">${p.flow.map(s => `<li>${s}</li>`).join('')}</ol>
  <h4>What I did</h4><ul class="did">${p.bullets.map(b => `<li>${b}</li>`).join('')}</ul>
  <div class="ptags">${p.stack.map(s => `<span>${s}</span>`).join('')}</div>
  ${p.link || p.extra ? `<p style="margin-top:22px;display:flex;gap:10px;flex-wrap:wrap">${[p.link && ['Code on GitHub ↗', p.link], ...(p.extra || [])].filter(Boolean).map(([l, u]) => `<a class="cs-btn" href="${u}">${l}</a>`).join('')}</p>` : ''}
  <nav class="next" aria-label="More cases"><a href="/work/${prev.id}/"><small>← Previous</small><b>${prev.title}</b></a><a href="/work/${next.id}/"><small>Next →</small><b>${next.title}</b></a></nav>
</article></main>
<footer id="contact"><div class="wrap">
  <div><h2>Get in touch</h2><p>Have a model that needs to leave the notebook? Email is the fastest way to reach me.</p></div>
  <div style="display:grid;gap:12px;justify-items:start"><a class="btn" href="mailto:praneetbomma@gmail.com">praneetbomma@gmail.com</a>
    <div class="links"><a href="https://github.com/Praneet9">GitHub</a><a href="https://linkedin.com/in/praneet9">LinkedIn</a><a href="/Praneet.pdf">Résumé (PDF)</a></div>
    <p class="m muted updated">Last updated <time id="updated"></time></p></div>
</div></footer>
<script>
document.getElementById('theme').onclick = function () { var d = (document.documentElement.dataset.theme || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')) === 'dark';
  var t = d ? 'light' : 'dark'; document.documentElement.dataset.theme = t; try { localStorage.setItem('theme', t) } catch (e) {} };
// last updated: GitHub Pages sends the deploy time as Last-Modified, so this follows every push
(function () { var d = new Date(document.lastModified), t = document.getElementById('updated'); if (isNaN(d)) return t.parentNode.remove();
  t.dateTime = d.toISOString().slice(0, 10); t.textContent = d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }); })();
if (matchMedia('(prefers-reduced-motion: reduce)').matches) document.querySelectorAll('svg.viz').forEach(function (s) { s.pauseAnimations() });
</script>
</body>
</html>
`;
}

// Link-preview card: title, summary and the project's graphic, light theme
const card = p => `<!doctype html><html lang="en" data-theme="light"><head><meta charset="utf-8">${FONTS}<style>
body{margin:0;width:1200px;height:630px;overflow:hidden;position:relative}
.og{display:grid;grid-template-columns:1fr 500px;gap:44px;align-items:center;height:100%;padding:56px 64px 96px;box-sizing:border-box}
.og .kick{font:500 19px var(--mono);color:var(--acc)}
.og h1{font:600 62px/1.04 var(--serif);letter-spacing:-.03em;margin:16px 0 18px;max-width:none;font-variation-settings:"opsz" 144}
.og p{font-size:25px;line-height:1.4;color:var(--muted);margin:0}
.og .fig{position:relative;aspect-ratio:16/10;background:var(--surface-2);border:1px solid var(--line);border-radius:18px;overflow:hidden}
.og .fig .viz{position:absolute;inset:0;width:100%;height:100%}
.by{position:absolute;left:64px;right:64px;bottom:40px;display:flex;justify-content:space-between;align-items:center;font:500 19px var(--mono);color:var(--muted);border-top:1px solid var(--line);padding-top:18px}
.by span{display:flex;gap:12px;align-items:center;color:var(--ink)} .by img{height:40px}
</style></head><body><div class="og"><div><div class="kick">${p.org} · ${p.year}</div><h1>${p.title}</h1><p>${p.hook}</p></div><div class="fig">${viz(p.type, 8)}</div></div>
<div class="by"><span><img src="/assets/avatar-headphones.png" alt="">Praneet Bomma · ML Engineer</span>praneet.me/work/${p.id}</div></body></html>`;

PROJECTS.forEach((p, i) => { mkdirSync(join(ROOT, 'work', p.id), { recursive: true }); writeFileSync(join(ROOT, 'work', p.id, 'index.html'), page(p, i)); });
console.log(`wrote ${PROJECTS.length} pages to work/`);

let chromium;
try { ({ chromium } = await import('playwright')); } catch { console.log('Playwright not installed (cd tools && npm install): kept the existing og.png images'); process.exit(0); }
const TYPES = { '.css': 'text/css', '.js': 'text/javascript', '.png': 'image/png', '.html': 'text/html' };
const b = await chromium.launch({ channel: 'chrome' });
const pg = await b.newPage({ viewport: { width: 1200, height: 630 } });
let current = '';
await pg.route('http://site.test/**', r => { const path = new URL(r.request().url()).pathname, f = join(ROOT, path);
  if (path === '/__card') return r.fulfill({ body: current, contentType: 'text/html' });
  return existsSync(f) ? r.fulfill({ path: f, contentType: TYPES[extname(f)] }) : r.fulfill({ status: 404 }); });
for (const p of PROJECTS) {
  current = card(p);
  await pg.goto('http://site.test/__card', { waitUntil: 'networkidle' }); await pg.evaluate(() => document.fonts.ready);
  await pg.evaluate(() => document.querySelectorAll('svg.viz').forEach(s => { s.pauseAnimations(); s.setCurrentTime(2.2); }));
  await pg.screenshot({ path: join(ROOT, 'work', p.id, 'og.png') });
}
await b.close();
console.log(`wrote ${PROJECTS.length} preview images`);
