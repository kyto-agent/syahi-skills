#!/usr/bin/env node
// syahi skills validator: reads rules.json next to this script, scans a file or
// directory of HTML/CSS for banned patterns, raw hex outside the palette,
// and universal accessibility / slop checks. read-only, zero dependencies, Node 18+.
// usage: node scripts/validate.mjs <file-or-dir> [--json]
import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { join, dirname, extname, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = dirname(fileURLToPath(import.meta.url));
const rules = JSON.parse(readFileSync(join(HERE, 'rules.json'), 'utf8'));
const args = process.argv.slice(2);
const jsonOut = args.includes('--json');
const target = args.find((a) => !a.startsWith('--')) || '.';
const EXTS = new Set(['.html', '.htm', '.css', '.jsx', '.tsx', '.vue', '.svelte', '.astro', '.ts', '.js']);
const SKIP = new Set(['node_modules', '.git', 'dist', 'build', '.next', 'references', 'examples', 'scripts']);

const files = [];
(function walk(p) {
  if (!existsSync(p)) { console.error('validate: path not found: ' + p); process.exit(2); }
  const st = statSync(p);
  if (st.isDirectory()) {
    for (const f of readdirSync(p)) if (!SKIP.has(f)) walk(join(p, f));
  } else if (EXTS.has(extname(p).toLowerCase())) files.push(p);
})(target);

const allow = new Set((rules.hexAllow || []).map((h) => h.toLowerCase()));
const allowShort = new Set([...allow].map((h) => h.replace(/^#(.)(.)(.)$/, '#$1$1$2$2$3$3')));
const banned = rules.banned.map((r) => ({ ...r, re: new RegExp(r.pattern, r.id === 'emoji-bullet' ? 'gu' : 'gi') }));
const problems = [];
const add = (sev, file, line, id, msg, snippet) => problems.push({ sev, file: relative(process.cwd(), file), line, id, msg, snippet: (snippet || '').slice(0, 80) });

for (const file of files) {
  const src = readFileSync(file, 'utf8');
  const lines = src.split('\n');
  const isCss = extname(file).toLowerCase() === '.css';
  // 1. banned patterns from rules.json
  for (const r of banned) {
    r.re.lastIndex = 0;
    for (const m of src.matchAll(r.re)) {
      const line = src.slice(0, m.index).split('\n').length;
      add('error', file, line, r.id, r.why, m[0]);
    }
  }
  // 2. raw hex outside the palette (page CSS / inline styles only, not svg fills in paths)
  for (let i = 0; i < lines.length; i++) {
    const ln = lines[i];
    if (/\.svg|xmlns=/.test(ln) && /<svg/.test(ln)) continue;
    for (const m of ln.matchAll(/#[0-9a-fA-F]{3,8}\b/g)) {
      const h = m[0].toLowerCase();
      const norm = h.length === 4 ? '#' + h[1] + h[1] + h[2] + h[2] + h[3] + h[3] : h;
      if (norm.length !== 7) continue;
      if (allow.has(norm) || allowShort.has(norm)) continue;
      if (/\b(id|href|for|aria-|class|url)\s*=/.test(ln)) continue;
      add('warning', file, i + 1, 'raw-hex', 'hex value is not in the palette; use a token or add it to tokens.css with a measured pair', m[0]);
    }
  }
  // 3. universal html checks
  if (!isCss && /\.html?$/.test(file)) {
    if (!/<html[^>]+lang=/.test(src)) add('error', file, 1, 'html-lang', 'html element needs a lang attribute', '');
    if (!/prefers-reduced-motion/.test(src) && /animation:|transition:/.test(src)) add('warning', file, 1, 'reduced-motion', 'page animates but has no prefers-reduced-motion rule', '');
    for (const m of src.matchAll(/<img\b[^>]*>/g)) {
      if (!/\balt=/.test(m[0])) add('error', file, src.slice(0, m.index).split('\n').length, 'img-alt', 'img needs an alt attribute (empty if decorative)', m[0]);
    }
    for (const m of src.matchAll(/<button\b[^>]*>/g)) {
      if (!/\btype=/.test(m[0])) add('warning', file, src.slice(0, m.index).split('\n').length, 'button-type', 'button without a type attribute defaults to submit', m[0]);
    }
    for (const m of src.matchAll(/<(div|span)[^>]*onclick=/g)) {
      add('error', file, src.slice(0, m.index).split('\n').length, 'div-onclick', 'clickable div or span; use a real button or a', m[0]);
    }
    for (const m of src.matchAll(/<input\b[^>]*>/g)) {
      if (!/\btype=["'](hidden|submit|button)["']/.test(m[0]) && !/\bplaceholder=/.test(m[0]) && !/\bid=/.test(m[0])) {
        add('warning', file, src.slice(0, m.index).split('\n').length, 'input-label', 'input needs an id so a label can point to it', m[0]);
      }
      if (/\bplaceholder=/.test(m[0]) && !/\baria-label=/.test(m[0]) && !/\bid=/.test(m[0])) {
        add('error', file, src.slice(0, m.index).split('\n').length, 'placeholder-only', 'input relies on placeholder text; add a visible label and wire it with for/id', m[0]);
      }
    }
  }
  // 4. css checks
  if (isCss) {
    if (/[^-]focus\s*\{|:focus\s*\{/.test(src) && !/:focus-visible/.test(src)) add('warning', file, 1, 'focus-visible', 'use :focus-visible so keyboard focus stays visible without showing rings to mouse users', '');
    if (/outline:\s*(none|0)\b/.test(src) && !/:focus-visible/.test(src)) add('error', file, 1, 'outline-none', 'outline removed with no focus-visible replacement', '');
    if (/animation:/.test(src) && !/prefers-reduced-motion/.test(src)) add('warning', file, 1, 'reduced-motion', 'animation present with no reduced-motion block', '');
  }
}

const errors = problems.filter((p) => p.sev === 'error');
const warns = problems.filter((p) => p.sev === 'warning');
if (jsonOut) {
  console.log(JSON.stringify({ style: rules.name, files: files.length, errors: errors.length, warnings: warns.length, problems }, null, 2));
} else {
  console.log(`validate (${rules.name}) · ${files.length} file(s) · ${errors.length} error(s) · ${warns.length} warning(s)`);
  for (const p of problems) console.log(`  ${p.sev === 'error' ? 'ERROR' : 'warn '}  ${p.id}  ${p.file}:${p.line}  ${p.msg}${p.snippet ? '  >> ' + p.snippet.replace(/\s+/g, ' ') : ''}`);
  if (!problems.length) console.log('  clean: no findings');
}
process.exit(errors.length ? 1 : 0);
