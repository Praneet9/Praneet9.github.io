# praneet.me redesign proposal

Three concepts, one recommendation. Each concept is a working, self-contained mockup (`concept-a.html`, `concept-b.html`, `concept-c.html`) with real resume content, a dark/light toggle, phone layouts and a working three-layer disclosure. The screenshots sit next to them: `concept-*-{desktop,mobile}-{light,dark}.png`, plus `-detail1` (layer 2 open) and `-detail2` (layer 3 open).

To view them locally: `python3 -m http.server --directory redesign` and open `http://localhost:8000/concept-a.html`.

## What the current site does well, and what it doesn't

Screenshots: `current-*.png`. The dark ones are simulated, because the toggle in `index.html` is commented out.

Keep:
- The personal voice. "Curiosity might have killed the cat, but it also cured polio" and the "Infinity is a myth" loader are memorable. All three concepts keep the motto. Concept C keeps the infinity loader animation as an easter egg.
- The illustrated avatar. All three concepts use the new headphones cutout as part of the design, not as a round profile photo.
- The cricket and Manchester United details. They are personality, so they stay in the About layer.

Replace:
- The content is from 2019 to 2021. It says "over 3 years of experience" and lists Vidgyor and the research assistant role, which the resume has dropped. Hudl and Hadean are missing.
- The skills section is a logo wall with emoji skill levels. It tells a visitor nothing they can check.
- The 16-card Owl Carousel hides most projects, and several cards say "View on Github (Unavailable)".
- The page uses Bootstrap 4, jQuery 3.3, Owl Carousel, Font Awesome 4 and an unpinned ScrollReveal from unpkg. Content stays invisible until a scroll event fires, so the full-page screenshots were blank until I scrolled first.
- Google Analytics uses a `UA-` property. Universal Analytics stopped collecting data in 2023, so this tag does nothing.

## Shared foundations (all three concepts)

**Positioning.** A broad ML and computer vision engineer who works across domains. No single project and no single domain leads. Sport appears once, as context in the Hudl role description.

**Three capability pillars** (layer 1). Each has a visual and one proof number:

| Pillar | Proof number | Evidence (layer 2) |
|---|---|---|
| Computer vision and 3D | "2.4 → 1.2 m": multi-camera tracking, average error in each person's position down from 2.44 m to 1.16 m | Hudl calibration, DLA multi-view 3D pose, Blackstraw LiDAR grids, Hadean NeRF / Gaussian Splatting, invoice table segmentation |
| Speed and scale | "5×": robot truck, LiDAR obstacle maps went from 4 to 20 updates per second | LiDAR grids, 12 × 4K streams, 40-camera deploy (2× throughput, −80% server cost), ReID 4× → 1×, Jetson FP16 |
| Research to product | "2×": tracker built from a research paper, double the old tracking scores, shipped in 16 pull requests | SUSHI paper → GNN tracker → 16-PR rollout, automated eval and Argo sweeps, Neural Path Planner, MAFAT CRNN |

**Ownership** is a thread, not a pillar: "Led & owned", "Led model design", "Led AI" tags on project cards, and the Outstanding Performer award in the career and About layers.

**Eight projects**, each tagged by pillar and domain, and reachable through filters: cross-camera tracking (Hudl), live analytics on 12 × 4K streams (DLA), self-driving mini-truck, drone detection on Jetson, 40-camera safety monitoring, invoice extraction (Blackstraw), AI for training simulations (Hadean), MAFAT radar challenge. The air-gapped RAG system is one line inside the Hadean case.

**Numbers rule.** No bare stats. Every number on screen travels with one plain line that names the system and what got better. The "By the numbers" strip in B uses numbers a non-engineer can feel (5× faster mapping, 80% lower server cost on 40 cameras, 12 live 4K streams, 2× tracking scores), and each item links to its project. Domain metrics (MAE, AUC, ROC AUC) appear only in the case detail, with their meaning spelled out.

**Copy layers.** Layer 1 uses plain outcomes ("Tracks every person across many cameras and gives each one a single ID"). Layer 3 carries the technical names, with every acronym spelled out on first use. Every number comes from `resume.tex` and says what it measures.

**Visuals.** All project and pillar graphics are original SVG, drawn in code (`viz()` and `pillarViz()` in the mockups): camera views converging on one global ID, a 12-stream grid flowing through model stages, a LiDAR occupancy grid with a rotating sweep and a planned path, a drone with a tracking box, Gaussian splats under a drone frustum, table segmentation, a radar waveform and spectrogram. They animate with SVG SMIL and pause for `prefers-reduced-motion`. They take their colours from CSS tokens, so they theme automatically. No pitch markings, balls or team colours anywhere.

**Content not shown on purpose.** Old student projects (Smart Editor, E-CheckIn, Voices of Mumbai and others) are not in the resume. I left them out. If the owner wants them, an "Archive" page at layer 3 is the right home.

---

## Concept A: "Inference"

**Pitch.** The whole site reads like a vision model's output: the visitor sees what a detector sees.

**Visual metaphor.** Detection overlays. Bounding boxes with label tags (`person · 0.99`), a live HUD feed, ID tags. The motif is generic to computer vision, so it works for any domain.

**Palette.**

| Token | Light | Dark |
|---|---|---|
| `--bg` | `#F2F2EF` | `#0C0D10` |
| `--surface` | `#FFFFFF` | `#14161B` |
| `--ink` | `#15171C` | `#ECEDF0` |
| `--muted` | `#5A5E68` | `#969BA6` |
| `--hud` (boxes, tags) | `#C2410C` signal orange | `#D4FF3A` lime |
| `--acc2` (grids, data) | `#3346A8` ink blue | `#8FA0FF` periwinkle |

**Type.** Space Grotesk (display and body), JetBrains Mono (HUD labels).

**Information architecture.**
- Layer 1: avatar inside a detection box, headline "I make machines see." with a box around "see.", one-paragraph intro, a live feed that cycles five domains (robotics, multi-camera, drones, defence, documents) with domain chips. Then three pillar cards, each with an animated graphic and one big number.
- Layer 2: a pillar card expands in place into a two-column panel that lists its evidence across companies. Project reel with capability filter chips. Career stops on a dashed track line expand in place.
- Layer 3: a side drawer case file per project: graphic, two numbers, pipeline diagram, what I did, stack tags, "Proves" tags.

**Key interactions.** Domain chips switch the hero feed (auto-cycles, stops when touched). Pillar expand. Filter chips with a live count. Scroll-snap reel with the next card peeking, plus arrow buttons. Native `<dialog>` drawer (Esc closes, focus is trapped).

**Resume content placement.** Pillars and numbers in layer 1. All eight projects in the reel. Career timeline with Hadean details. Skill heatmap (16 skills × 4 employers, plus the full toolkit list). About: cricket, Man United, motto, MSc, awards, open source.

**Pros.** The most distinctive at first glance. The motif explains his job without words. The hero feed shows breadth in five seconds.
**Cons.** Busiest of the three. The HUD style needs restraint as content grows. The heatmap's depth values (0 to 3) are my judgement from the resume, so the owner must check them.

**Recruiter walkthrough.**
- 5 s: a detection box around his avatar, "I make machines see.", and a live feed of a LiDAR map that changes to a multi-camera scene. Takeaway: computer vision, several domains.
- 30 s: three pillar cards. Each number has its own line: "Robot truck: LiDAR obstacle maps went from 4 to 20 updates per second". One tap shows that each claim has proof at three or more companies.
- 2 min: filters the reel to "Speed", opens the 12-stream case, sees the pipeline diagram. Scrolls the career line. Reads the About tile.
- Why they click: the feed is moving and the chips invite a tap. "See the proof · 5 projects" promises something specific.

---

## Concept B: "The Profile"

**Pitch.** A magazine profile of an engineer. The numbers are the headlines, the projects are the features.

**Visual metaphor.** A print broadsheet: masthead, lead story, "By the numbers" sidebar, feature stories, a column, a colophon. The red accent is a quiet nod to United.

**Palette.**

| Token | Light | Dark |
|---|---|---|
| `--bg` | `#F4EFE4` newsprint | `#14110E` |
| `--paper` | `#FBF8F1` | `#1C1814` |
| `--ink` | `#1B1714` | `#F1EADC` |
| `--muted` | `#6A6158` | `#A79D8F` |
| `--red` | `#C8102E` | `#FF5468` |
| `--hair` (rules) | `#D9D0C1` | `#3A332B` |

**Type.** Fraunces (display and reading text), Inter (UI), IBM Plex Mono (labels).

**Information architecture.**
- Layer 1: masthead name, headline "Vision research, made fast and made real.", a short deck, a byline with the avatar, and a five-panel mosaic (one system per domain). A "By the numbers" sidebar with four large figures.
- Layer 2: "Three disciplines" columns, each with a graphic, a big number and the first two pieces of evidence ("+ 3 more across other teams" opens the rest). Numbers in the sidebar expand to a sentence and a link. Career table rows expand.
- Layer 3: a full-screen long read per project, with a drop cap, a stats band, numbered "How it works" steps and the details.

**Key interactions.** Section tabs above the features reel. "All Speed stories →" jumps to the reel and filters it. Long read opens as a full-screen `<dialog>`.

**Resume content placement.** Numbers in the sidebar. Pillars as the three columns. All projects as features. Career table. Skill radar plus a four-column skill list. Column with personality, motto, portrait, open source and honours.

**Pros.** The calmest and most readable. It suits non-technical readers. Typography gives it a distinct, adult personality. It ages well.
**Cons.** Less "vision engineer" at a glance than A or C. Fraunces lacks a true minus and multiply sign, so the mockup swaps those glyphs to Inter. The radar chart flattens nuance.

**Recruiter walkthrough.**
- 5 s: a big serif name, a one-line headline, and four huge numbers down the right side. Each number carries a one-line story ("Safety monitoring: the same 40 camera feeds on a fifth of the server cost"). Takeaway: senior, results-driven, readable.
- 30 s: reads the deck paragraph, scans the five-domain mosaic. Each panel is a click target.
- 2 min: reads the "Speed and scale" column, opens "+ 3 more", then a long read on the self-driving truck.
- Why they click: the numbers carry a "+" and a "Read the story" link. The mosaic captions are short enough to tempt a tap.

---

## Concept C: "Pipeline"

**Pitch.** The career drawn as a working system: paper in, product out.

**Visual metaphor.** An engineering schematic and a GStreamer-style pipeline. Blueprint grid paper, element nodes with pads, a `gst-inspect` panel, a `git log` career, a `du -sh` skill treemap. Engineers recognise it. Recruiters see a clear left-to-right flow.

**Palette.**

| Token | Light | Dark |
|---|---|---|
| `--bg` | `#F4F6F9` + blue grid | `#090E18` + blue grid |
| `--surface` | `#FFFFFF` | `#0F1626` |
| `--ink` | `#0D1525` | `#E3E9F4` |
| `--muted` | `#556074` | `#8D98AE` |
| `--acc` | `#2457F5` | `#7C9CFF` |
| `--ok` (status) | `#0A8F63` | `#3BE0A1` |

**Type.** Geist (UI and headings), Geist Mono (labels, code voice).

**Information architecture.**
- Layer 1: status pill, headline "Vision models that leave the notebook. And run in real time.", a short intro, the avatar as an annotated spec sheet, and a pipeline graph `paper.src → Research → Vision & 3D → Speed → production.sink`. Each node shows its number.
- Layer 2: selecting a node fills an inspector panel under the graph (graphic, properties, evidence list). The project section is a master/detail inspector: list on the left (a swipeable row on phones), detail on the right.
- Layer 3: a full case document per project.

**Key interactions.** Tabs with arrow-key navigation in the project list. Capability filter. Expandable git-log commits. The inspector updates in place, so there is no jump.

**Resume content placement.** Pillars as the pipeline. Projects in the inspector. Career as commits (each links to its cases). Skills as a treemap sized by use. About terminal with the personality, motto, the old infinity loader and open source.

**Pros.** The clearest architecture for progressive disclosure. Master/detail shows many projects at once without a carousel. The metaphor is about how he works, not where, so it is the most future-proof.
**Cons.** The developer theme (git log, `gst-launch`) can feel inside-baseball to some recruiters. The plain-language copy has to carry the meaning. The light theme is the most "product UI" of the three, so it needs the avatar and the about section for warmth.

**Recruiter walkthrough.**
- 5 s: "Vision models that leave the notebook", an annotated avatar, then three linked boxes, each with a number and the system it came from. Takeaway: research to production, with results.
- 30 s: clicks a node. The panel below lists proof from Hudl, DLA and Blackstraw.
- 2 min: browses the project list, which shows eight systems and five domains at once. Opens one full case. Expands a career commit.
- Why they click: the nodes say "inspect ↓". The list shows every project title, so there is always a next thing in view.

---

## Concept D: the recommended build

`concept-d.html` shows the recommendation as one page. Screenshots: `concept-d-*.png`, thumbnail `shots/concept-d.png`.

- **Look.** Concept C's identity in both themes: palette, blueprint grid, Geist and Geist Mono. Detection boxes use C's blue, so the page keeps one identity. Fraunces appears only in case headlines, the next-case links and the motto.
- **Layer 1.** An avatar in a detection box (`person · praneet · 0.99`) with name, role and city. The headline "Vision models that leave the notebook. And run in real time.". A live feed that cycles robotics, multi-camera, drones, defence and documents (from A). It stops when you pick a domain.
- **Layer 2.** The three-skill pipeline. Each node shows its number with a one-line context. Picking a node fills the inspector with proof from several teams. The project list and detail viewer can be filtered by skill. A skill treemap links each block to the projects that used it.
- **Layer 3.** A full-screen case page with a serif headline and the details in plain sans. It has a shareable `#case/<id>` link and previous and next links.
- **Other details.** The old site's infinity loop is a short page loader with "Infinity is a myth" and is skipped for reduced motion. There is a skip link and arrow-key navigation in the pipeline and the project list. The About section keeps cricket, Manchester United and the polio quote.
- **Skill depth values.** They live in one labelled block in `tools/data.js` (`SKILL DEPTH: OWNER, PLEASE CHECK`), next to `SKILL_PROJECTS`, which maps skills to projects.

## Where I'd push back

- **Carousel.** I don't use an auto-rotating carousel anywhere. Most visitors never pass slide one, and it hides content. I use what the brief allowed instead: a scroll-snap reel with the next card peeking (A, B) and a master/detail list (C). The only auto-advance is A's hero feed, and it stops as soon as someone taps a chip.
- **"Make the visitor understand in 5 seconds".** Five seconds buys one headline, one image and one set of numbers. It doesn't buy a list of domains or technologies. So layer 1 shows three numbers and a moving visual, and nothing else competes.
- **Skill visuals.** The brief asks for skills shown visually. Every skill chart (heatmap, radar, treemap) needs a depth value per skill. The resume doesn't give one, so I estimated it from the bullets. That is a soft claim on a site that is otherwise all hard numbers. I recommend the owner checks the values, or drops the chart and lets the pillars and the filterable projects show the skills.
- **Number of pillars.** Three is right. A fourth ("full stack" or "leadership") weakens the other three, and the ownership tags already show it.
- **Old projects.** Bringing back the pre-2019 projects would dilute the message. I would only link them from an archive page.
- **Frameworks.** No framework is needed. See below.

## Recommendation

Build **Concept C as the structure, with Concept A's hero feed and detection-box avatar, and Concept B's reading typography for the case pages.**

Why:
- C has the strongest disclosure model. The pipeline graph and inspector show breadth without scrolling, and the master/detail list beats any reel for a recruiter who wants to compare projects.
- A's multi-domain hero feed is the fastest way to say "vision engineer across domains". Put it in C's hero, in place of or next to the spec-sheet avatar.
- B's serif long-read style makes the case pages (layer 3) pleasant to read. Use it for `/work/<id>/` pages only.
- Keep C's blue and green tokens, and add A's signal colour for detection boxes.

If the owner wants one concept with no mixing, pick **C**. It is the most future-proof, because its metaphor is about how he works, not about any domain.

## Proposed site structure

```
/                      Home: hero, 3 pillars (inspect), projects (master/detail), career log, skills, about, contact
/work/<id>/            One page per project (layer 3, shareable URL, good for SEO and for linking from a CV)
                         track, live-analytics, self-driving-truck, drone-detection,
                         training-simulation, safety-monitoring, invoice-extraction, mafat
/Praneet.pdf           Resume, built from resume.tex
/404.html              Small custom 404 (infinity loader: "this page is a myth")
```

On the home page the dialog stays as the quick view. It links to the full `/work/<id>/` page, and the page URL updates (`history.pushState`) so a case is shareable.

## Current files to delete

From the repo root, after the new site ships:

- `css/bootstrap.min.css`, `css/owl.carousel.min.css`, `css/styles.css`, `css/styles_old.css`
- `js/jquery-3.3.1.min.js`, `js/bootstrap.min.js`, `js/owl.carousel.min.js`, `js/main.js`
- In `assets/`: all logo and icon images (`12002x.png`, `6001x.png`, `512px-Keras_logo.svg.png`, `F_icon.svg`, `Instagram_logo_2016.svg`, `LinkedIn_logo_initials.png`, `Python-logo-notext.svg`, `The_C_Programming_Language_logo.svg`, `Unofficial_JavaScript_logo_2.svg`, `android.svg`, `c-logo-icon-28389.png`, `docker-icon.svg`, `firebase.png`, `flask.png`, `github-logo.svg`, `icons8-java-48.png`, `if_*.svg`, `medium-seeklogo.com.svg`, `mongodb.png`, `opencv-icon.svg`, `openvino.jpg`, `pytorch-icon.svg`, `react.svg`, `tensorflow-icon.svg`, `tensorrt_square.jpg`, `twitter.png`, `x.svg`), the skill-level images (`beginner.png`, `intermediate.png`, `advanced.png`), decoration (`chip.svg`, `circuit.svg`, `coding.svg`, `image.svg`, `languages.svg`, `predictive-chart.svg`, `responsive.svg`, `restful.png`, `dark-codelines.svg`, `simple-codelines.svg`, `simple-codelines (1).svg`, `undraw_agreement_aajr.svg`), UI bits (`menu.svg`, `moon.png`, `sun.png`, `hi.png`), and `favicon_old.png`.
- The Google Analytics `UA-144174495-1` snippet. If the owner wants analytics, use GA4 or a cookie-free tool such as Plausible or GoatCounter.

Keep: `CNAME`, `.nojekyll`, `Praneet.pdf` (regenerate from `resume.tex`), `resume.tex`, and the owner's originals (`face.png`, `face2.jpg`). Add `assets/avatar-headphones.png` and `assets/avatar.png`. Replace `assets/favicon.png` with a small crop of the headphones avatar (32 px and 180 px PNGs, plus an SVG monogram).

## Implementation plan

**Stack: plain HTML, CSS and JS. No framework.** The site is about 10 pages of static content. A framework would add a build, a dependency tree and upgrade work for no user benefit. The one real need is to share content between the home page and the `/work/` pages. Two ways to cover it:
1. Simplest: one `content.js` file (like the `data.js` in the mockups) that both pages read, with the HTML rendered in the browser. Downside: case-page text is not in the initial HTML, which hurts link previews and SEO.
2. Better: a 40-line Node script (no dependencies) that reads `content.json` and writes the static `/work/<id>/index.html` pages. Run it locally before commit, or in a GitHub Action that publishes to Pages. I recommend this one.

Steps:
1. **Content.** Move the mockup's `PROJECTS`, `PILLARS`, `ROLES` and `METRICS` into `content.json`. The owner reviews every line and number against `resume.tex`, and checks the skill depth values (or drops the skill chart).
2. **Tokens and base CSS.** One `site.css` with the light and dark tokens, the `prefers-color-scheme` default, the `[data-theme]` override and the toggle script inline in `<head>` (no flash of the wrong theme).
3. **Home page.** Hero (feed + avatar), pipeline and inspector, project master/detail, career log, skills, about, contact. Use native `<dialog>`, `<details>`, buttons with `aria-selected` and `aria-expanded`, and a roving tabindex. Pin font weights and self-host the two families if the owner wants no Google Fonts request.
4. **Graphics.** Move `viz()` and `pillarViz()` into `viz.js` and pre-render them to inline SVG at build time, so they work without JS. Keep SMIL animation and pause it for reduced motion.
5. **Case pages.** Generate `/work/<id>/` with B-style typography, Open Graph tags and an image per project (export the SVG to PNG once).
6. **Quality pass.** Lighthouse (aim for 95+ on all four scores), keyboard-only run, screen reader spot check, 320 px to 1440 px widths, both themes, and `prefers-reduced-motion`. Reuse the Playwright screenshot script from this proposal (`tools/shot.mjs` in the scratchpad) as a visual check.
7. **Ship.** Delete the old files listed above, keep `CNAME`, push to `master`. GitHub Pages serves it as before.

Estimated effort: two to three focused days for the home page and the generator, plus one day for content review and polish.
