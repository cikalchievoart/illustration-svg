import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { Resvg } from '@resvg/resvg-js';
import { THEMES, resolvePalette } from './palette.mjs';
import { SCENES } from './scenes.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');

function wrapSvg(body) {
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 240" width="640" height="480" fill="none">
${body.trim()}
</svg>
`;
}

function renderPng(svgString) {
  const resvg = new Resvg(svgString, {
    fitTo: { mode: 'width', value: 640 },
    background: 'rgba(0, 0, 0, 0)',
  });
  return resvg.render().asPng();
}

function generatePreviewHtml(manifest) {
  const dataJson = JSON.stringify(manifest);
  return `<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Mobile Modal Illustration Pack — Dual Theme Preview</title>
  <style>
    :root {
      --page-bg: #F4F5F8;
      --page-surface: #FFFFFF;
      --page-border: #DFE3EC;
      --text-main: #181A20;
      --text-muted: #525866;
      --pill-bg: #EAEDF4;
      --pill-active-bg: #181A20;
      --pill-active-text: #FFFFFF;
      --modal-bg: #FFFFFF;
      --modal-border: #E2E6EF;
      --modal-divider: #ECEFF5;
      --modal-shadow: 0 10px 28px rgba(18, 22, 33, 0.08);
      --secondary-bg: #F1F3F8;
      --secondary-text: #181A20;
      --btn-error: #2563EB;
      --btn-success: #0284C7;
      --btn-info: #1D6CE0;
      --btn-warning: #1E50B5;
      --btn-text: #FFFFFF;
    }

    html[data-theme="dark"] {
      --page-bg: #0E1016;
      --page-surface: #171A23;
      --page-border: #2A3040;
      --text-main: #F2F4F8;
      --text-muted: #A4AEBF;
      --pill-bg: #222736;
      --pill-active-bg: #F2F4F8;
      --pill-active-text: #12151C;
      --modal-bg: #16181F;
      --modal-border: #2C3244;
      --modal-divider: #262C3B;
      --modal-shadow: 0 12px 32px rgba(0, 0, 0, 0.45);
      --secondary-bg: #252A38;
      --secondary-text: #F2F4F8;
      --btn-error: #60A5FA;
      --btn-success: #38BDF8;
      --btn-info: #68ACFF;
      --btn-warning: #76B2FF;
      --btn-text: #0F172A;
    }

    * { box-sizing: border-box; }

    body {
      margin: 0;
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Inter, sans-serif;
      background: var(--page-bg);
      color: var(--text-main);
      transition: background 0.2s ease, color 0.2s ease;
    }

    .topbar {
      position: sticky;
      top: 0;
      z-index: 10;
      background: var(--page-surface);
      border-bottom: 1px solid var(--page-border);
      padding: 16px 24px;
    }

    .topbar-inner {
      max-width: 1360px;
      margin: 0 auto;
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 16px;
    }

    .brand h1 {
      margin: 0;
      font-size: 1.15rem;
      font-weight: 700;
      letter-spacing: -0.02em;
    }

    .brand p {
      margin: 4px 0 0;
      font-size: 0.85rem;
      color: var(--text-muted);
    }

    .controls {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 12px;
    }

    .filter-group, .theme-group {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
    }

    button.pill {
      min-height: 44px;
      padding: 0 16px;
      border-radius: 999px;
      border: 1px solid var(--page-border);
      background: var(--pill-bg);
      color: var(--text-main);
      font-size: 0.85rem;
      font-weight: 600;
      cursor: pointer;
    }

    button.pill[aria-pressed="true"] {
      background: var(--pill-active-bg);
      color: var(--pill-active-text);
      border-color: var(--pill-active-bg);
    }

    main {
      max-width: 1360px;
      margin: 0 auto;
      padding: 28px 24px 56px;
    }

    .grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(290px, 1fr));
      gap: 24px;
    }

    /* Authentic Mobile Modal Card Wireframe:
       Illustration / Divider / Title + Subtitle / Divider / Action Buttons */
    .modal-card {
      background: var(--modal-bg);
      border: 1px solid var(--modal-border);
      border-radius: 22px;
      box-shadow: var(--modal-shadow);
      overflow: hidden;
      display: flex;
      flex-direction: column;
    }

    .modal-wrap {
      display: flex;
      flex-direction: column;
      gap: 8px;
    }

    .dev-caption {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 0 8px;
      font-size: 0.76rem;
      color: var(--text-muted);
      font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
    }

    .asset-links {
      display: flex;
      gap: 8px;
      align-items: center;
    }

    .asset-links a {
      color: var(--btn-info);
      text-decoration: none;
      font-weight: 700;
      padding: 2px 6px;
      border-radius: 6px;
      background: var(--pill-bg);
    }

    .asset-links a:hover {
      text-decoration: underline;
    }

    .modal-media {
      padding: 20px 18px 14px;
      display: flex;
      flex-direction: column;
      align-items: center;
      position: relative;
    }

    .modal-media img {
      width: 100%;
      max-width: 240px;
      aspect-ratio: 4 / 3;
      height: auto;
      display: block;
      object-fit: contain;
    }

    .modal-divider {
      height: 1px;
      background: var(--modal-divider);
      margin: 0 18px;
    }

    .modal-copy {
      padding: 16px 20px;
      text-align: center;
      flex: 1;
    }

    .modal-copy h2 {
      margin: 0 0 6px;
      font-size: 1.05rem;
      font-weight: 700;
      line-height: 1.3;
      color: var(--text-main);
    }

    .modal-copy p {
      margin: 0;
      font-size: 0.87rem;
      line-height: 1.48;
      color: var(--text-muted);
    }

    .modal-actions {
      padding: 14px 18px 18px;
      display: flex;
      gap: 10px;
    }

    .modal-btn {
      flex: 1;
      min-height: 44px;
      border-radius: 12px;
      border: none;
      font-size: 0.88rem;
      font-weight: 700;
      cursor: pointer;
      padding: 0 12px;
    }

    .modal-btn.secondary {
      background: var(--secondary-bg);
      color: var(--secondary-text);
    }

    .modal-btn.primary[data-cat="error"] { background: var(--btn-error); color: var(--btn-text); }
    .modal-btn.primary[data-cat="success"] { background: var(--btn-success); color: var(--btn-text); }
    .modal-btn.primary[data-cat="info"] { background: var(--btn-info); color: var(--btn-text); }
    .modal-btn.primary[data-cat="warning"] { background: var(--btn-warning); color: var(--btn-text); }
  </style>
</head>
<body>
  <header class="topbar">
    <div class="topbar-inner">
      <div class="brand">
        <h1>Mobile Modal Illustration Pack (44 PNG + 44 SVG)</h1>
        <p>Editorial Blue · PNG (640×480) &amp; Vector SVG · 100% Pure Flat Tanpa Outline · Tanpa Tanah/Background</p>
      </div>
      <div class="controls">
        <div class="filter-group" role="group" aria-label="Filter kategori">
          <button class="pill" data-filter="all" aria-pressed="true">Semua (22)</button>
          <button class="pill" data-filter="4xx" aria-pressed="false">4xx Client (8)</button>
          <button class="pill" data-filter="5xx" aria-pressed="false">5xx &amp; Net (5)</button>
          <button class="pill" data-filter="other" aria-pressed="false">Aksi &amp; Status (9)</button>
        </div>
        <div class="theme-group" role="group" aria-label="Mode tema modal">
          <button class="pill" id="btn-light" data-mode="light" aria-pressed="true">Light Modal (Versi Dark)</button>
          <button class="pill" id="btn-dark" data-mode="dark" aria-pressed="false">Dark Modal (Versi Light)</button>
        </div>
      </div>
    </div>
  </header>

  <main>
    <section class="grid" id="modal-grid" aria-live="polite"></section>
  </main>

  <script>
    const ITEMS = ${dataJson};
    let currentMode = 'light';
    let currentFilter = 'all';

    const grid = document.getElementById('modal-grid');

    function matchesFilter(item) {
      if (currentFilter === 'all') return true;
      if (currentFilter === 'other') return item.group === 'action' || item.group === 'state';
      return item.group === currentFilter;
    }

    function renderGrid() {
      const visible = ITEMS.filter(matchesFilter);
      grid.innerHTML = visible.map((item) => {
        const themeAssets = currentMode === 'light' ? item.assets.forLightTheme : item.assets.forDarkTheme;
        const imgSrc = themeAssets.png;
        const svgSrc = themeAssets.svg;
        const secondaryBtn = item.secondaryCta
          ? \`<button class="modal-btn secondary" type="button">\${item.secondaryCta}</button>\`
          : '';
        return \`
          <div class="modal-wrap">
            <article class="modal-card">
              <div class="modal-media">
                <img src="\${imgSrc}" alt="\${item.title}" width="640" height="480" />
              </div>
              <div class="modal-divider"></div>
              <div class="modal-copy">
                <h2>\${item.title}</h2>
                <p>\${item.subtitle}</p>
              </div>
              <div class="modal-divider"></div>
              <div class="modal-actions">
                \${secondaryBtn}
                <button class="modal-btn primary" data-cat="\${item.category}" type="button">\${item.primaryCta}</button>
              </div>
            </article>
            <div class="dev-caption">
              <span>\${item.code} · \${item.slug}</span>
              <span class="asset-links">
                <a href="\${imgSrc}" download>PNG</a>
                <a href="\${svgSrc}" download>SVG</a>
              </span>
            </div>
          </div>
        \`;
      }).join('');
    }

    document.querySelectorAll('[data-filter]').forEach((btn) => {
      btn.addEventListener('click', () => {
        currentFilter = btn.dataset.filter;
        document.querySelectorAll('[data-filter]').forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
        renderGrid();
      });
    });

    document.querySelectorAll('[data-mode]').forEach((btn) => {
      btn.addEventListener('click', () => {
        currentMode = btn.dataset.mode;
        document.documentElement.setAttribute('data-theme', currentMode);
        document.querySelectorAll('[data-mode]').forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
        renderGrid();
      });
    });

    renderGrid();
  </script>
</body>
</html>
`;
}

async function main() {
  const dirs = [
    path.join(ROOT, 'svg', 'for-light-theme'),
    path.join(ROOT, 'svg', 'for-dark-theme'),
    path.join(ROOT, 'png', 'for-light-theme'),
    path.join(ROOT, 'png', 'for-dark-theme'),
  ];
  for (const d of dirs) {
    await fs.mkdir(d, { recursive: true });
  }

  const manifest = [];

  for (const scene of SCENES) {
    const assets = {};
    for (const themeKey of ['forLightTheme', 'forDarkTheme']) {
      const theme = THEMES[themeKey];
      const palette = resolvePalette(themeKey, scene.category);
      const svgString = wrapSvg(scene.render(palette));
      const pngBuffer = renderPng(svgString);

      const fileStem = `${scene.slug}_${theme.suffix}`;
      const svgRel = `svg/${theme.folder}/${fileStem}.svg`;
      const pngRel = `png/${theme.folder}/${fileStem}.png`;

      await fs.writeFile(path.join(ROOT, svgRel), svgString, 'utf8');
      await fs.writeFile(path.join(ROOT, pngRel), pngBuffer);

      assets[themeKey] = { svg: svgRel, png: pngRel };
    }

    manifest.push({
      slug: scene.slug,
      code: scene.code,
      group: scene.group,
      category: scene.category,
      title: scene.title,
      subtitle: scene.subtitle,
      primaryCta: scene.primaryCta,
      secondaryCta: scene.secondaryCta,
      assets,
    });
  }

  await fs.writeFile(path.join(ROOT, 'manifest.json'), JSON.stringify(manifest, null, 2), 'utf8');
  await fs.writeFile(path.join(ROOT, 'preview.html'), generatePreviewHtml(manifest), 'utf8');

  console.log(`Built ${manifest.length} scenes (${manifest.length * 2} SVGs, ${manifest.length * 2} PNGs).`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
