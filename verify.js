#!/usr/bin/env node
/* Gate for the app gallery. Every rule here exists because breaking it
   makes the collection useless as a design reference.

   node verify.js            check all apps
   node verify.js crm        check one app
*/
const fs = require('fs');
const path = require('path');

const ROOT = __dirname;
const apps = JSON.parse(fs.readFileSync(path.join(ROOT, 'apps.json'), 'utf8'));

const only = process.argv.slice(2).filter((a) => !a.startsWith('-'));
const targets = only.length ? apps.filter((a) => only.includes(a.id)) : apps;

if (only.length && targets.length !== only.length) {
  const known = apps.map((a) => a.id);
  console.error(`unknown app id in ${only.join(', ')}. known: ${known.join(', ')}`);
  process.exit(2);
}

const problems = [];
const fail = (app, file, msg) => problems.push(`${app}/${file}: ${msg}`);

const EXTERNAL = /(?:https?:)?\/\//;
const EXTERNAL_ALL = /(?:https?:)?\/\//g;
const REF = /(?:href|src)\s*=\s*["']([^"']+)["']/gi;

for (const app of targets) {
  const dir = path.join(ROOT, app.id);
  if (!app.group) fail(app.id, 'apps.json', 'no group, so the gallery cannot place it');
  if (!fs.existsSync(dir)) {
    fail(app.id, '', 'folder missing');
    continue;
  }

  const css = path.join(dir, 'style.css');
  if (!fs.existsSync(css)) fail(app.id, 'style.css', 'missing');
  else if (fs.statSync(css).size < 800) fail(app.id, 'style.css', `only ${fs.statSync(css).size} bytes, too thin to carry a design`);
  else {
    // A CDN font import would pass every other rule while still breaking offline use.
    const text = fs.readFileSync(css, 'utf8');
    const ext = text.match(EXTERNAL_ALL);
    if (ext) fail(app.id, 'style.css', `external reference "${ext[0]}"`);
    // One CSS file per app, so an @import is either dead weight or a network fetch.
    const imp = text.match(/@import[^;]*;/i);
    if (imp) fail(app.id, 'style.css', `unexpected ${imp[0].slice(0, 60)}`);
  }

  const files = app.screens.map((s) => s.file);
  if (!files.includes(app.entry)) fail(app.id, app.entry, 'entry file not in screens[]');

  for (const screen of app.screens) {
    const p = path.join(dir, screen.file);
    if (!fs.existsSync(p)) {
      fail(app.id, screen.file, 'listed screen missing on disk');
      continue;
    }
    const html = fs.readFileSync(p, 'utf8');
    const kb = html.length / 1024;

    if (!/^\s*<!doctype html>/i.test(html)) fail(app.id, screen.file, 'no <!doctype html>');
    if (!/<html[^>]*\blang\s*=/.test(html)) fail(app.id, screen.file, '<html> has no lang');
    if (!/<meta[^>]+name=["']viewport["']/i.test(html)) fail(app.id, screen.file, 'no viewport meta');
    const title = html.match(/<title>([^<]*)<\/title>/i);
    if (!title || !title[1].trim()) fail(app.id, screen.file, 'empty <title>');
    else if (screen.title && !title[1].toLowerCase().includes(screen.title.toLowerCase().split(':')[0].trim().toLowerCase())) {
      fail(app.id, screen.file, `<title> "${title[1]}" does not mention "${screen.title}"`);
    }
    if (!/rel=["']stylesheet["']/i.test(html)) fail(app.id, screen.file, 'does not link style.css');
    if (kb < 3) fail(app.id, screen.file, `${kb.toFixed(1)} KB, too little content to read as a screen`);

    // No network at all: the collection must render offline.
    for (const m of html.matchAll(EXTERNAL_ALL)) {
      fail(app.id, screen.file, `external reference "${m[0]}"`);
      break;
    }

    // Every local href/src must resolve, and every other screen must be linked.
    const linked = new Set();
    for (const m of html.matchAll(REF)) {
      const raw = m[1].trim();
      if (!raw || raw.startsWith('#') || raw.startsWith('mailto:') || raw.startsWith('data:')) continue;
      if (EXTERNAL.test(raw)) continue;
      const clean = raw.split('#')[0].split('?')[0];
      if (!clean) continue;
      const target = path.resolve(dir, clean);
      if (!target.startsWith(dir)) {
        fail(app.id, screen.file, `link escapes the app folder: ${raw}`);
        continue;
      }
      if (!fs.existsSync(target)) {
        fail(app.id, screen.file, `dead link to ${raw}`);
        continue;
      }
      if (path.dirname(target) === dir) linked.add(path.basename(target));
    }

    for (const other of files) {
      if (other !== screen.file && !linked.has(other)) {
        fail(app.id, screen.file, `no nav link to ${other}`);
      }
    }

    // A screen with no interactive affordance is a picture, not a flow.
    const controls = (html.match(/<(button|a|input|select|textarea)\b/gi) || []).length;
    if (controls < 6) fail(app.id, screen.file, `only ${controls} controls, needs 6+`);
  }

  // Shared assets referenced anywhere must exist and stay offline.
  for (const asset of ['app.js', 'data.js']) {
    const p = path.join(dir, asset);
    if (!fs.existsSync(p)) continue;
    if (fs.statSync(p).size === 0) {
      fail(app.id, asset, 'empty file');
      continue;
    }
    const ext = fs.readFileSync(p, 'utf8').match(EXTERNAL_ALL);
    if (ext) fail(app.id, asset, `external reference "${ext[0]}"`);
  }
}

// Cross-app: the gallery index must reach every app entry.
const index = path.join(ROOT, 'index.html');
if (fs.existsSync(index)) {
  const html = fs.readFileSync(index, 'utf8');
  for (const app of apps) {
    if (!html.includes(`${app.id}/${app.entry}`)) fail('index.html', '', `does not link ${app.id}/${app.entry}`);
  }
}

if (problems.length) {
  console.error(`${problems.length} problem(s):`);
  for (const p of problems) console.error('  ' + p);
  process.exit(1);
}

const screens = targets.reduce((n, a) => n + a.screens.length, 0);
console.log(`ok: ${targets.length} app(s), ${screens} screen(s), no dead links, no external assets`);
