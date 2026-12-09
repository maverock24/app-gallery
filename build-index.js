#!/usr/bin/env node
/* Generates index.html from apps.json. Run after editing the manifest:
     node build-index.js
*/
const fs = require('fs');
const path = require('path');

const ROOT = __dirname;
const apps = JSON.parse(fs.readFileSync(path.join(ROOT, 'apps.json'), 'utf8'));

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');

const groups = [];
for (const app of apps) {
  const g = app.group || 'Other';
  if (!groups.includes(g)) groups.push(g);
}

const totalScreens = apps.reduce((n, a) => n + a.screens.length, 0);
const index = new Map(apps.map((a, i) => [a.id, i]));

function card(app) {
  const num = String(index.get(app.id) + 1).padStart(2, '0');
  const chips = app.screens
    .map((s) => `              <a class="chip" href="${esc(app.id)}/${esc(s.file)}">${esc(s.title)}</a>`)
    .join('\n');
  return `        <article class="app" id="${esc(app.id)}">
          <a class="thumb" href="${esc(app.id)}/${esc(app.entry)}" aria-label="Open ${esc(app.name)}">
            <img src="shots/${esc(app.id)}.png" alt="${esc(app.name)}: ${esc(app.design)}" width="560" height="370" loading="lazy">
          </a>
          <div class="app-body">
            <div class="app-head">
              <span class="num">${num}</span>
              <div class="app-title">
                <h3><a href="${esc(app.id)}/${esc(app.entry)}">${esc(app.name)}</a></h3>
                <p class="meta"><span>${esc(app.type)}</span><span class="dot">·</span><span>${esc(app.design)}</span></p>
              </div>
              <a class="open" href="${esc(app.id)}/${esc(app.entry)}">Open<span aria-hidden="true"> →</span></a>
            </div>
            <nav class="screens" aria-label="Screens of ${esc(app.name)}">
${chips}
            </nav>
          </div>
        </article>`;
}

const sections = groups
  .map((g) => {
    const members = apps.filter((a) => (a.group || 'Other') === g);
    const screens = members.reduce((n, a) => n + a.screens.length, 0);
    return `      <section class="group" aria-labelledby="g-${esc(g.replace(/\W+/g, '-'))}">
        <h2 class="gh" id="g-${esc(g.replace(/\W+/g, '-'))}">${esc(g)} <span class="gh-count">${members.length} app${members.length > 1 ? 's' : ''} · ${screens} screens</span></h2>
${members.map(card).join('\n')}
      </section>`;
  })
  .join('\n\n');

const toc = groups
  .map((g) => {
    const members = apps.filter((a) => (a.group || 'Other') === g);
    const links = members
      .map(
        (a) =>
          `          <a href="#${esc(a.id)}"><span class="toc-num">${String(index.get(a.id) + 1).padStart(2, '0')}</span> ${esc(a.name)}</a>`
      )
      .join('\n');
    return `        <p class="toc-g">${esc(g)}</p>
${links}`;
  })
  .join('\n');

const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>App gallery — ${apps.length} example applications</title>
<style>
  :root {
    --paper: #f6f5f2;
    --ink: #17181a;
    --muted: #6f7277;
    --rule: #dedcd6;
    --card: #fffefb;
  }
  * { box-sizing: border-box; }
  html { color-scheme: light; }
  body {
    margin: 0;
    background: var(--paper);
    color: var(--ink);
    font: 14px/1.55 ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;
  }
  a { color: inherit; }
  :focus-visible { outline: 2px solid var(--ink); outline-offset: 3px; }

  .wrap { max-width: 1180px; margin: 0 auto; padding: 56px 28px 96px; }

  header.top { border-bottom: 1px solid var(--rule); padding-bottom: 28px; margin-bottom: 40px; }
  header.top h1 { margin: 0 0 10px; font-size: 34px; font-weight: 600; letter-spacing: -0.02em; line-height: 1.15; }
  header.top p { margin: 0; max-width: 64ch; color: var(--muted); }
  header.top code {
    font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
    font-size: 0.92em; background: #ecebe6; padding: 1px 5px; border-radius: 3px;
  }

  .layout { display: grid; grid-template-columns: 210px 1fr; gap: 48px; align-items: start; }
  @media (max-width: 900px) { .layout { grid-template-columns: 1fr; gap: 28px; } }

  nav.toc { position: sticky; top: 24px; display: flex; flex-direction: column; font-size: 13px; }
  nav.toc .toc-g {
    margin: 14px 0 3px; padding: 0 8px;
    font-size: 10.5px; letter-spacing: 0.09em; text-transform: uppercase; color: #9a9da2;
  }
  nav.toc .toc-g:first-child { margin-top: 0; }
  nav.toc a {
    text-decoration: none; color: var(--muted); padding: 3px 8px;
    border-left: 2px solid transparent;
  }
  nav.toc a:hover { color: var(--ink); border-left-color: var(--rule); }
  nav.toc .toc-num {
    font-family: ui-monospace, monospace; font-size: 11px; color: #a8abb0; margin-right: 3px;
  }
  @media (max-width: 900px) { nav.toc { position: static; flex-flow: row wrap; } nav.toc .toc-g { width: 100%; } }

  .group { display: block; margin-bottom: 44px; }
  .gh {
    display: flex; align-items: baseline; gap: 10px;
    margin: 0 0 14px; font-size: 15px; font-weight: 600; letter-spacing: -0.01em;
    padding-bottom: 8px; border-bottom: 1px solid var(--rule);
  }
  .gh-count { font-weight: 400; font-size: 12px; color: var(--muted); font-family: ui-monospace, monospace; }

  .apps, section.group { display: flex; flex-direction: column; gap: 16px; }

  .app { background: var(--card); border: 1px solid var(--rule); border-radius: 6px; overflow: hidden; padding-bottom: 16px; }
  .thumb { display: block; border-bottom: 1px solid var(--rule); background: #ecebe6; }
  .thumb img { display: block; width: 100%; height: 236px; object-fit: cover; object-position: top left; }
  .app-body { padding: 16px 20px 0; }
  .app-head { display: flex; gap: 14px; align-items: baseline; }
  .num { font-family: ui-monospace, monospace; font-size: 12px; color: var(--muted); padding-top: 2px; }
  .app-title { flex: 1; min-width: 0; }
  .app-title h3 { margin: 0; font-size: 18px; font-weight: 600; letter-spacing: -0.01em; }
  .app-title h3 a { text-decoration: none; }
  .app-title h3 a:hover { text-decoration: underline; text-underline-offset: 3px; }
  .meta { margin: 4px 0 0; font-size: 12.5px; color: var(--muted); display: flex; flex-wrap: wrap; gap: 6px; }
  .meta .dot { opacity: 0.5; }
  .open {
    font-size: 13px; text-decoration: none; border: 1px solid var(--ink);
    border-radius: 999px; padding: 5px 13px; white-space: nowrap;
  }
  .open:hover { background: var(--ink); color: var(--card); }

  .screens { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 14px; padding-top: 12px; border-top: 1px dashed var(--rule); }
  .chip { font-size: 12.5px; text-decoration: none; color: #34363a; background: #f1f0ec; border-radius: 4px; padding: 4px 9px; }
  .chip:hover { background: #e4e3dd; }

  footer.end { margin-top: 40px; padding-top: 20px; border-top: 1px solid var(--rule); color: var(--muted); font-size: 13px; }
  footer.end code { font-family: ui-monospace, monospace; }
</style>
</head>
<body>
<div class="wrap">
  <header class="top">
    <h1>App gallery</h1>
    <p>${apps.length} example applications across ${groups.length} product groups. Each one is a different
    visual language and a different navigation model, built as plain HTML, CSS and vanilla JS with static
    data. Screens link to each other, so the click flow is walkable. Nothing loads from the network.</p>
    <p style="margin-top:10px">Gate: <code>node verify.js</code> · Manifest: <code>apps.json</code> · Spec: <code>SPEC.md</code> · Contact sheets: <a href="shots/wave-one.png">first ten</a>, <a href="shots/wave-two.png">second fourteen</a></p>
  </header>

  <div class="layout">
    <nav class="toc" aria-label="Applications">
${toc}
    </nav>

    <main>

${sections}

    </main>
  </div>

  <footer class="end">
    ${apps.length} apps · ${totalScreens} screens. Serve over http so relative paths behave: <code>./serve.sh</code>
  </footer>
</div>
</body>
</html>
`;

fs.writeFileSync(path.join(ROOT, 'index.html'), html);
console.log(`wrote index.html: ${apps.length} apps, ${totalScreens} screens, ${groups.length} groups`);
