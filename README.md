### My portfolio website. Visit [praneet.me](https://www.praneet.me)

Plain HTML, CSS and JS served by GitHub Pages. All content lives in `content.js`.

The home page reads `content.js` directly. The case pages (`work/<id>/`) are built from it, so after editing `content.js` run:

```sh
node tools/build.mjs
```

That rewrites `work/<id>/index.html`. To also redraw the link-preview images (`work/<id>/og.png`), install Playwright once with `cd tools && npm install`; it uses your installed Chrome.
