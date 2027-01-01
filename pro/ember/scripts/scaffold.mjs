#!/usr/bin/env node
// syahi skills scaffold: writes a starter HTML page in this style that links the
// skill's tokens and components. zero dependencies, Node 18+.
// usage: node scripts/scaffold.mjs <out.html> [landing|pricing|dashboard|docs|form] [--title "Name"]
import { readFileSync, writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = dirname(fileURLToPath(import.meta.url));
const rules = JSON.parse(readFileSync(join(HERE, 'rules.json'), 'utf8'));
const tokensCss = readFileSync(join(HERE, '..', 'references', 'tokens.json'), 'utf8');
const tokens = JSON.parse(tokensCss);
const args = process.argv.slice(2);
const out = args.find((a) => !a.startsWith('--') && !/^(landing|pricing|dashboard|docs|form)$/.test(a)) || 'index.html';
const kindArg = args.find((a) => /^(landing|pricing|dashboard|docs|form)$/.test(a)) || 'landing';
const titleIdx = args.indexOf('--title');
const title = titleIdx >= 0 ? args[titleIdx + 1] : 'Your product';
const style = rules.name;
const fontUrl = process.env.SYAHI_FONTS_URL || '';
const theme = Object.entries(tokens.color.semantic).map(([k, v]) => `  --${k}: ${v.$value};`).join('\n');

const nav = `<a class="skip-link" href="#main">Skip to content</a>
<header class="nav">
  <div class="nav__inner container">
    <a class="nav__brand" href="/">${title.toLowerCase().replace(/[^a-z0-9]+/g, '')}<b>.</b></a>
    <nav class="nav__links" aria-label="Primary">
      <a href="#how" aria-current="page">How it works</a>
      <a href="#pricing">Pricing</a>
      <a href="#faq">FAQ</a>
    </nav>
    <div class="nav__cta"><a class="btn btn--primary btn--sm" href="#start">Start free</a></div>
  </div>
</header>`;

const footer = `<footer class="footer">
  <div class="container footer__grid">
    <div><a class="nav__brand" href="/">${title.toLowerCase().replace(/[^a-z0-9]+/g, '')}<b>.</b></a>
      <p class="footer__legal">© 2027 ${title}. All rights reserved.</p></div>
    <nav class="footer__links" aria-label="Footer">
      <a href="#pricing">Pricing</a><a href="#faq">FAQ</a><a href="#start">Start free</a>
    </nav>
  </div>
</footer>`;

const bodies = {
  landing: `<section class="section container">
  <div class="stack stack--lg" style="max-width:60ch">
    <p class="t-label">Label that names the section</p>
    <h1 class="t-h1">Say what the product does in twelve words or fewer.</h1>
    <p class="t-lede">One concrete detail: who it is for, what changes, one real limit or number.</p>
    <div class="btn-group">
      <a class="btn btn--primary" href="#start">Start free</a>
      <a class="btn btn--secondary" href="#how">See how it works</a>
    </div>
  </div>
</section>
<section class="section container" id="how">
  <h2 class="t-h2">Section heading that names its content</h2>
  <div class="grid grid--3" style="margin-top:24px">
    <article class="card"><h3 class="card__title">First capability</h3><p class="card__body">One sentence about what it does, with a real detail.</p></article>
    <article class="card"><h3 class="card__title">Second capability</h3><p class="card__body">One sentence about what it does, with a real detail.</p></article>
    <article class="card"><h3 class="card__title">Third capability</h3><p class="card__body">One sentence about what it does, with a real detail.</p></article>
  </div>
</section>`,
  pricing: `<section class="section container" id="pricing">
  <h1 class="t-h1">Pricing</h1>
  <p class="t-lede">Pick a plan. Change or cancel any time.</p>
  <div class="pricing" style="margin-top:28px">
    <div class="plan"><span class="plan__name">Starter</span><div class="plan__price">$0</div>
      <ul class="plan__list"><li>Up to 3 clients</li><li>One reminder schedule</li></ul>
      <button class="btn btn--primary" type="button">Start free</button></div>
    <div class="plan plan--featured"><span class="plan__name">Pro</span><div class="plan__price">$12<small> / month</small></div>
      <ul class="plan__list"><li>Up to 50 clients</li><li>Three reminders per invoice</li></ul>
      <button class="btn btn--primary" type="button">Start 14 days free</button></div>
    <div class="plan"><span class="plan__name">Studio</span><div class="plan__price">$29<small> / month</small></div>
      <ul class="plan__list"><li>Unlimited clients</li><li>Four team seats</li></ul>
      <button class="btn btn--secondary" type="button">Talk to us</button></div>
  </div>
</section>`,
  dashboard: `<section class="section section--tight container">
  <div class="cluster cluster--between">
    <h1 class="t-h2">Ledger</h1>
    <button class="btn btn--primary" type="button">New invoice</button>
  </div>
  <div class="table-wrap" style="margin-top:20px">
    <table class="table table--stack">
      <thead><tr><th scope="col">Client</th><th scope="col">Status</th><th scope="col" class="num">Amount</th><th scope="col" class="cell-actions">Action</th></tr></thead>
      <tbody>
        <tr><td data-label="Client">Studio Oak</td><td data-label="Status"><span class="status status--ok"><i class="dot dot--ok"></i>Paid</span></td><td data-label="Amount" class="num">$4,800.00</td><td class="cell-actions"></td></tr>
        <tr><td data-label="Client">Northline Coffee</td><td data-label="Status"><span class="status status--warn"><i class="dot dot--warn"></i>Overdue</span></td><td data-label="Amount" class="num">$1,250.00</td><td class="cell-actions"><button class="btn btn--secondary btn--sm" type="button">Send reminder</button></td></tr>
      </tbody>
    </table>
  </div>
</section>`,
  docs: `<section class="section section--tight container">
  <div class="grid">
    <aside class="span-3"><nav aria-label="Docs"><div class="stack stack--sm">
      <a href="#one" aria-current="page">Getting started</a><a href="#two">Sending an invoice</a><a href="#three">Reminders</a>
    </div></nav></aside>
    <article class="span-8 stack">
      <p class="t-label">Docs</p><h1 class="t-h1">Getting started</h1>
      <p class="t-body">Two sentences on what this page covers and who it is for.</p>
      <div class="code"><button class="copy-btn" type="button">Copy</button>npm i -g raseed</div>
    </article>
  </div>
</section>`,
  form: `<section class="section container">
  <form class="card" style="max-width:420px;margin-inline:auto" novalidate>
    <h1 class="card__title">Sign in</h1>
    <div class="field"><label class="field__label" for="f-email">Email</label>
      <input class="input" id="f-email" name="email" type="email" autocomplete="email" required></div>
    <div class="field"><label class="field__label" for="f-pass">Password</label>
      <input class="input" id="f-pass" name="password" type="password" autocomplete="current-password" required></div>
    <button class="btn btn--primary btn--block" type="submit">Sign in</button>
  </form>
</section>`,
};

const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>
${fontUrl ? `<link rel="preconnect" href="https://fonts.googleapis.com">\n<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>\n<link href="${fontUrl}" rel="stylesheet">` : '<!-- load the style fonts from references/typography.md; stacks fall back to system fonts -->'}
<link rel="stylesheet" href="../references/tokens.css">
<link rel="stylesheet" href="../references/components.css">
<style>
/* page tokens mirror references/tokens.css semantic aliases for local edits */
:root{
${theme}
}
<\/style>
</head>
<body>
${nav}
<main id="main">
${bodies[kindArg]}
</main>
${footer}
</body>
</html>
`;
writeFileSync(out, html);
console.log(`scaffold (${style}): wrote ${out} (${kindArg}). adjust the links to ../references/ from your page's folder.`);
