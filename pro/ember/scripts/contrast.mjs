#!/usr/bin/env node
// syahi skills contrast checker: reads ../references/tokens.json, computes the
// WCAG 2.x contrast ratio for every semantic pair used by the components,
// and exits 1 if any text pair drops under its floor. read-only, zero deps.
// usage: node scripts/contrast.mjs [--json]
import { readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = dirname(fileURLToPath(import.meta.url));
const tokens = JSON.parse(readFileSync(join(HERE, '..', 'references', 'tokens.json'), 'utf8'));
const raw = tokens.color.raw;
const sem = tokens.color.semantic;
const darkRaw = tokens.color.darkRaw || null;

function hexToRgb(h) {
  h = h.replace('#', '');
  if (h.length === 3) h = h.split('').map((c) => c + c).join('');
  return [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16));
}
function lum(h) {
  const [r, g, b] = hexToRgb(h).map((v) => {
    v /= 255;
    return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}
function ratio(a, b) {
  const la = lum(a), lb = lum(b);
  return (Math.max(la, lb) + 0.05) / (Math.min(la, lb) + 0.05);
}
function valueOf(entry, dark) {
  if (dark) {
    // resolve dark override by matching the raw token name
    const ref = entry.$ref;
    if (ref && darkRaw) {
      const key = ref.replace(/^--[a-z0-9]+-/, '');
      if (darkRaw[key]) return darkRaw[key].$value;
    }
    const mapped = { bg: 'paper', surface: 'paper-2', fg: 'ink', fg2: 'ink-2', muted: 'mute', accent: 'accent', on_accent: 'on-accent', line: 'line', line2: 'line-strong', link: 'accent', ok: 'ok', warn: 'warn', danger: 'warn' };
    const k = mapped[entry.$ref?.replace(/^--[a-z0-9]+-/, '')];
    if (darkRaw[k]) return darkRaw[k].$value;
  }
  return entry.$value;
}

const PAIRS = [
  ['fg', 'bg', 4.5, 'body on ground'], ['fg2', 'bg', 4.5, 'secondary on ground'], ['muted', 'bg', 4.5, 'mute on ground'],
  ['link', 'bg', 4.5, 'link on ground'], ['ok', 'bg', 4.5, 'ok on ground'], ['warn', 'bg', 4.5, 'warn on ground'], ['danger', 'bg', 4.5, 'danger on ground'],
  ['fg', 'bg2', 4.5, 'body on panel'], ['fg2', 'bg2', 4.5, 'secondary on panel'], ['muted', 'bg2', 4.5, 'mute on panel'],
  ['ok', 'bg2', 4.5, 'ok on panel'], ['warn', 'bg2', 4.5, 'warn on panel'], ['danger', 'bg2', 4.5, 'danger on panel'],
  ['fg', 'surface', 4.5, 'body on surface'], ['fg2', 'surface', 4.5, 'secondary on surface'], ['muted', 'surface', 4.5, 'mute on surface'],
  ['ok', 'surface', 4.5, 'ok on surface'], ['warn', 'surface', 4.5, 'warn on surface'], ['danger', 'surface', 4.5, 'danger on surface'],
  ['link', 'surface', 4.5, 'link on surface'], ['on_accent', 'accent', 4.5, 'label on accent fill'],
];

const results = [];
for (const [fk, bk, floor, label] of PAIRS) {
  const fe = sem[fk], be = sem[bk];
  if (!fe || !be) continue;
  const fv = fe.$value, bv = be.$value;
  if (!fv.startsWith('#') || !bv.startsWith('#')) continue;
  const r = ratio(fv, bv);
  results.push({ theme: 'light', label, fg: fv, bg: bv, ratio: +r.toFixed(2), floor, pass: r >= floor });
}
if (darkRaw) {
  const dval = (k) => (darkRaw[k] ? darkRaw[k].$value : null);
  const map = { fg: 'ink', fg2: 'ink-2', muted: 'mute', bg: 'paper', bg2: 'paper-2', surface: 'paper-2', accent: 'accent', on_accent: 'on-accent', link: 'accent', ok: 'ok', warn: 'warn', danger: 'warn' };
  for (const [fk, bk, floor, label] of PAIRS) {
    const fv = dval(map[fk]), bv = darkRaw[map[bk]]?.$value;
    if (!fv || !bv || !fv.startsWith('#') || !bv.startsWith('#')) continue;
    const r = ratio(fv, bv);
    results.push({ theme: 'dark', label, fg: fv, bg: bv, ratio: +r.toFixed(2), floor, pass: r >= floor });
  }
}

const fails = results.filter((r) => !r.pass);
if (process.argv.includes('--json')) {
  console.log(JSON.stringify({ style: tokens.$description, pairs: results.length, fails: fails.length, results }, null, 2));
} else {
  let theme = '';
  for (const r of results) {
    if (r.theme !== theme) { theme = r.theme; console.log(`== ${theme}`); }
    console.log(`  ${r.pass ? 'pass' : 'FAIL'}  ${r.ratio.toFixed(2).padStart(6)}:1  ${r.label}  (${r.fg} on ${r.bg})`);
  }
  console.log(fails.length ? `\n${fails.length} pair(s) below floor` : `\nall ${results.length} measured pairs pass`);
}
process.exit(fails.length ? 1 : 0);
