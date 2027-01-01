# Migration guide · voltage

How to take an existing page or a default AI-generated page and bring it into the voltage style without rewriting content. Work section by section; each step ends with something you can see.

**Style:** loud neo-brutalist commerce: pink ground, thick black borders, hard offset shadows, yellow buttons and raw stamps · **Tier:** pro

## Order of work

1. Install tokens and components: copy `references/tokens.css` and `references/components.css` into the project or link them.
2. Replace the `:root` custom properties and font links with this style's. Remove the old palette.
3. Strip raw hex, rgb() and hsl() values from page CSS and map each to a semantic alias.
4. Replace raw font sizes with the type utilities (`.t-display`, `.t-h1`, `.t-h2`, `.t-h3`, `.t-lede`, `.t-sm`, `.t-xs`, `.t-label`).
5. Wrap sections in `.container` and set `.section` padding from this style's rhythm.
6. Replace ad-hoc cards, buttons and inputs with the components. Delete the old rules.
7. Replace generic copy with the copy deck in `copy.md`.
8. Add the signature part once, in the hero.
9. Remove motion not in `motion.md`, then wrap the rest in reduced-motion.
10. Run contrast, validate, and screenshots at four widths.

## Before and after: hero

Default AI hero (before):

```html
<section style="background:linear-gradient(135deg,#667eea,#764ba2);padding:120px 20px;text-align:center;color:#fff">
  <h1 style="font-size:54px;font-weight:800">Empower Your Invoicing Workflow</h1>
  <p style="opacity:.85">Supercharge your business with our cutting-edge solution!</p>
  <button style="background:#fff;color:#667eea;padding:16px 32px;border-radius:999px;font-weight:700">Get Started Today</button>
</section>
```

voltage hero (after):

```html
<section class="section container" style="text-align:center">
  <p class="t-label">Invoicing, automated</p>
  <h1 class="t-display" style="margin:12px auto 0;max-width:16ch">invoices that chase late payers for you.</h1>
  <p class="t-lede" style="margin:14px auto 0;max-width:46ch">One schedule, sent from your own address. It stops the moment the client pays.</p>
  <div class="btn-row" style="justify-content:center;margin-top:22px">
    <a class="btn btn--primary" href="signin.html">Start free</a>
    <a class="btn btn--secondary" href="docs.html">Read the docs</a>
  </div>
</section>
```

What changed: the purple gradient became `--bg`; the shouty headline became a sentence in the display face; the single vague button became a primary plus a secondary; the copy states the product and the terms.

## Before and after: feature cards

```html
<!-- before -->
<div class="features">
  <div class="feat"><div class="icon">🚀</div><h3>Lightning Fast</h3><p>Blazing fast performance that supercharges your workflow.</p></div>
  <div class="feat"><div class="icon">⚡</div><h3>Easy To Use</h3><p>Intuitive and seamless experience for everyone.</p></div>
  <div class="feat"><div class="icon">✨</div><h3>Secure</h3><p>Enterprise-grade security you can trust.</p></div>
</div>
```

```html
<!-- after -->
<section class="section container">
  <div class="section-head">
    <p class="t-label">Why it works</p>
    <h2 class="t-h2">three small promises, kept</h2>
  </div>
  <div class="grid grid-3">
    <article class="card">
      <p class="t-label">01</p>
      <h3 class="t-h3" style="margin-top:10px">Reminder that stops itself</h3>
      <p class="t-sm t-muted" style="margin-top:8px">The schedule checks payment first. A paid invoice never gets another email.</p>
    </article>
    <article class="card">
      <p class="t-label">02</p>
      <h3 class="t-h3" style="margin-top:10px">Replies live on the invoice</h3>
      <p class="t-sm t-muted" style="margin-top:8px">Client answers land in the thread under the invoice, so nobody hunts through inboxes.</p>
    </article>
    <article class="card">
      <p class="t-label">03</p>
      <h3 class="t-h3" style="margin-top:10px">One screen for March</h3>
      <p class="t-sm t-muted" style="margin-top:8px">Paid, due and overdue in a single list sorted by what needs you today.</p>
    </article>
  </div>
</section>
```

What changed: emoji icons removed, headings lost their Title Case and vague adjectives, descriptions name a concrete behaviour, spacing comes from tokens.

## Token mapping from a generic palette

| old role | new alias | this style's value |
|---|---|---|
| background | `--bg` | `--vt-pink` |
| card background | `--surface` | `--vt-surface` |
| secondary background | `--bg-2` | `--vt-surface-2` |
| primary text | `--fg` | `--vt-ink` |
| secondary text | `--fg-2` | `--vt-ink-2` |
| muted text | `--muted` | `--vt-mute` |
| border | `--line` | `--vt-line` |
| strong border | `--line-2` | `--vt-line-strong` |
| brand / primary button | `--accent` | `--vt-yellow` |
| text on primary | `--accent-fg` | `--vt-on-yellow` |
| links | `--link` | `--vt-ink` |
| success | `--ok` | `--vt-ok` |
| warning | `--warn` | `--vt-warn` |
| error | `--danger` | `--vt-danger` |

## Removing default tells

1. Check for: soften the borders or remove the offset shadow from boxes and buttons. Fix by using the matching rule in `rules.md`.
2. Check for: use pastel or muted palettes. Fix by using the matching rule in `rules.md`.
3. Check for: use thin 1px hairlines on primary blocks. Fix by using the matching rule in `rules.md`.
4. Check for: set body copy in the display face. Fix by using the matching rule in `rules.md`.
5. Check for: hide the raw, hand-made energy behind corporate polish. Fix by using the matching rule in `rules.md`.

## Verification after migration

- `node scripts/validate.mjs <file>` reports zero errors.
- `node scripts/contrast.mjs` exits 0.
- Screenshots at 1280 and 390 match the style (ground, type face, one primary).
- The page still says everything the old page said; migration never drops content.

