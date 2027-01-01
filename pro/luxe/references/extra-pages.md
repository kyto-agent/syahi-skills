# Extra example pages — ten businesses the examples folder does not cover

Ten complete, validated-quality pages for businesses outside the seven demo brands
(Maison Raseed, Atelier Sable, Aveline Skin, Casa do Rio, Estúdio Norte, Maison Or,
Mesa Trinta). Each page is a standalone `.html` file.

**Where they go and how to install them.** Save each fenced block below, exactly as
written, to `examples/extra/<file-name>.html` (the file name is the line directly
above each fence). The folder `examples/extra/` sits two levels below the skill root,
so every page links `../../references/tokens.css` and
`../../references/components.css`. Then run, from `pro/luxe/`:

```
node scripts/validate.mjs examples/extra/<file-name>.html
```

for each of the ten files; all ten are written to pass with no errors.

| # | File | Business | The page |
|---|---|---|---|
| 1 | `tailoring-house-index.html` | Hollis & Vane, Marylebone | House index: commissions, process, cloth, enquiry |
| 2 | `gallery-exhibition.html` | Galerie Ostrowski, Hoxton | One-painter exhibition: works, list, hours |
| 3 | `members-club-membership.html` | The Larch Club, Bath | Membership tiers and the application |
| 4 | `wine-merchant-cellar.html` | Fenn & Cask, Bermondsey | The cellar list with a region filter |
| 5 | `portrait-photographer-sittings.html` | Ines Varga, Lisbon | Portrait sittings and the print sizes |
| 6 | `bath-house-treatments.html` | Laurel House, Harrogate | Thermal bath treatments and booking |
| 7 | `watchmaker-servicing.html` | Beaumont Frères, Geneva | Servicing tiers, turnaround, the work |
| 8 | `florist-weddings.html` | Verdant & Vine, Somerset | Wedding flowers: seasons, packages, enquiry |
| 9 | `stationer-house.html` | Press of Arden, Edinburgh | Letterpress stationery: collections, samples |
| 10 | `art-restoration-enquiry.html` | Atelier Verrier, Antwerp | Conservation: services and condition enquiry |

## Rules every one of these pages follows

- `<!doctype html>`, `<html lang="en">`, charset, viewport, title, description.
- Skip link, `.nav` header, one `<h1>` inside `.luxe-head`, `.ornament`, `.ctas`, `.atelier-grid`, a `.green-band` closer, `.footer`.
- Only real tokens (`var(--bg)`, `--surface`, `--fg`, `--fg-2`, `--muted`, `--line`, `--accent`, `--ok`, `--warn`, `--danger`) and real classes from `components.css`.
- No raw hex, no `box-shadow`, no gradient, radius ≤ 2px, gold as hairline or ornament only.
- Every `<button>` carries `type`, every input is wrapped in `.field` with a `<label for>`, inline SVG carries `role="img"` and `aria-label`.
- Any `animation`/`transition` is wrapped by a `prefers-reduced-motion: reduce` block in the page's own `<style>`.
- Real content only: named pieces, prices, weeks, room counts, streets, opening hours.

---

### 1. `tailoring-house-index.html` — Hollis & Vane

Save to `examples/extra/tailoring-house-index.html`:

```html
<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Hollis &amp; Vane · tailoring house, Marylebone</title>
<meta name="description" content="A three-room tailoring house on Chiltern Street: measured once, cut in the cellar, finished over eleven weeks.">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@500&family=Cormorant+Garamond:ital,wght@0,400;0,500;1,400&display=swap">
<link rel="stylesheet" href="../../references/tokens.css">
<link rel="stylesheet" href="../../references/components.css">
<style>
.tailor-reveal{opacity:0;transform:translateY(8px);animation:tailorIn var(--dur-enter) var(--ease-enter) forwards}
.tailor-reveal:nth-of-type(2){animation-delay:120ms}
.tailor-reveal:nth-of-type(3){animation-delay:240ms}
@keyframes tailorIn{to{opacity:1;transform:none}}
.house-mark{max-width:112px;margin:0 auto;color:var(--accent)}
.house-mark svg{display:block;width:100%;height:auto}
@media (prefers-reduced-motion:reduce){
  .tailor-reveal{opacity:1;transform:none;animation:none}
}
</style>
</head>
<body>
<a class="skip-link" href="#main">Skip to content</a>
<header class="nav"><div class="nav__inner container">
  <a class="nav__brand" href="tailoring-house-index.html">Hollis &amp; Vane<b>.</b></a>
  <nav class="nav__links" aria-label="Primary"><a href="#commissions">Commissions</a><a href="#process">Process</a><a href="#cloth">Cloth</a><a href="#questions">Questions</a></nav>
  <div class="nav__cta"><a class="btn btn--primary btn--sm" href="#enquire">Book a first measure</a></div>
</div></header>

<main id="main">
<section class="container"><div class="luxe-head" style="padding:64px 0 28px">
  <p class="luxe-label">Hollis &amp; Vane · Chiltern Street, W1</p>
  <div class="ornament" aria-hidden="true"><i></i></div>
  <h1 style="font-size:clamp(2.2rem,5.2vw,3.9rem);line-height:1.06;margin:0 auto;max-width:18ch">cut once, in the same three rooms since 1968.</h1>
  <p class="t-lede" style="margin:16px auto 0;max-width:46ch">A coat takes eleven weeks and four visits. Nothing leaves the house until it hangs unbuttoned and still looks right.</p>
  <div class="ctas"><a class="btn btn--primary" href="#enquire">Book a first measure</a><a class="btn btn--secondary" href="#commissions">Read the commissions</a></div>
  <div class="atelier-grid" style="margin-top:44px"><div><b>11 wks</b><span>first fitting to finish</span></div><div><b>4</b><span>visits per coat</span></div><div><b>1</b><span>cutter, start to finish</span></div></div>
</div></section>

<section class="section-sm container" aria-label="House mark">
  <div class="house-mark"><svg viewBox="0 0 120 48" role="img" aria-label="Two crossed needles over a ruled line"><line x1="6" y1="36" x2="114" y2="36" stroke="currentColor" stroke-width="1"/><path d="M40 12 L74 30 M80 12 L46 30" fill="none" stroke="currentColor" stroke-width="1.2"/><circle cx="60" cy="21" r="2.2" fill="currentColor"/></svg></div>
  <p class="t-sm t-muted center" style="margin:14px auto 0;max-width:44ch">Chalk marks, a ledger of measurements and the same two cutters who have kept it for thirty years.</p>
</section>

<section class="section container" id="commissions">
  <div class="section-head"><p class="t-label">Commissions</p><h2 class="t-h2">what the house makes</h2><p class="t-lede" style="margin:12px auto 0;max-width:44ch">Six shapes. Prices are fixed at the first measure and do not move.</p></div>
  <div class="grid grid-3">
    <article class="card tailor-reveal"><p class="luxe-label">Overcoat</p><h3 class="t-h3" style="margin-top:10px">The Pembroke</h3><p class="t-sm t-muted" style="margin-top:8px">Double-faced wool, unlined, half-belt at the back. Cut to sit over a shirt and a jumper.</p><div class="ornament" aria-hidden="true" style="margin:14px 0"><i></i></div><p class="t-sm"><strong>from £3,400</strong> · 11 weeks</p></article>
    <article class="card tailor-reveal"><p class="luxe-label">Two-piece</p><h3 class="t-h3" style="margin-top:10px">The Chiltern</h3><p class="t-sm t-muted" style="margin-top:8px">Single-breasted, soft shoulder, working cuff buttons. A jacket that travels folded.</p><div class="ornament" aria-hidden="true" style="margin:14px 0"><i></i></div><p class="t-sm"><strong>from £2,950</strong> · 9 weeks</p></article>
    <article class="card tailor-reveal"><p class="luxe-label">Jacket</p><h3 class="t-h3" style="margin-top:10px">The Marylebone</h3><p class="t-sm t-muted" style="margin-top:8px">Patch pockets, unlined sleeve, for people who wear one jacket five days a week.</p><div class="ornament" aria-hidden="true" style="margin:14px 0"><i></i></div><p class="t-sm"><strong>from £2,150</strong> · 8 weeks</p></article>
  </div>
</section>

<section class="section-sm container">
  <div class="table-wrap card"><table class="table luxe-table">
    <caption>Reserve of £500 taken at the first measure; the balance on collection.</caption>
    <thead><tr><th scope="col">Commission</th><th scope="col">Cloth</th><th scope="col" class="num">From</th><th scope="col" class="num">Weeks</th></tr></thead>
    <tbody>
      <tr><td><strong>The Pembroke overcoat</strong><br><span class="t-xs t-muted">double-faced wool, three weights</span></td><td>Loden or whipped herringbone</td><td class="num mono">£3,400</td><td class="num mono">11</td></tr>
      <tr><td><strong>The Chiltern two-piece</strong><br><span class="t-xs t-muted">jacket and trousers, one cloth</span></td><td>Hopsack, flannel, fresco</td><td class="num mono">£2,950</td><td class="num mono">9</td></tr>
      <tr><td><strong>The Marylebone jacket</strong><br><span class="t-xs t-muted">patch pockets, plain hem</span></td><td>Linen blend or worsted</td><td class="num mono">£2,150</td><td class="num mono">8</td></tr>
      <tr><td><strong>The Vane waistcoat</strong><br><span class="t-xs t-muted">cut as a separate, not a suit part</span></td><td>From the house bunches</td><td class="num mono">£690</td><td class="num mono">5</td></tr>
      <tr><td><strong>Re-cut of a house pattern</strong><br><span class="t-xs t-muted">for a remembered suit, exactly</span></td><td>Matched by hand</td><td class="num mono">£2,600</td><td class="num mono">10</td></tr>
    </tbody>
  </table></div>
</section>

<section class="section container" id="process">
  <div class="section-head"><p class="t-label">The process</p><h2 class="t-h2">four visits, in this order</h2></div>
  <ol class="steps grid grid-4">
    <li><b>Week 0</b>First measure in the front room. Twenty-six numbers and a conversation about where you will actually wear it.</li>
    <li><b>Week 3</b>Cloth is cut and basted. You try the baste on with the sleeves pinned and the back hanging loose.</li>
    <li><b>Week 7</b>Second fitting with the collar seated. The waist is taken in or let out 12mm, never more.</li>
    <li><b>Week 11</b>Final check under the window light, buttonholes finished by hand. The ledger is stamped and kept.</li>
  </ol>
</section>

<section class="section-sm container" id="cloth">
  <div class="grid grid-2" style="gap:36px;align-items:start">
    <div>
      <p class="t-label">Cloth</p>
      <h2 class="t-h2">three bunches, and a letter to the mill</h2>
      <p class="t-sm t-muted" style="margin-top:10px">We keep three compact bunches from mills that still run their own looms. If the cloth you want is not in the room, we write to the mill and tell you honestly whether it can be had in under six months.</p>
      <p class="t-sm t-muted" style="margin-top:10px">Cloth is billed at mill price with no mark-up, and the invoice shows the yarn and the weight in grams.</p>
      <a class="btn btn--secondary" href="#enquire" style="margin-top:16px">See the bunches</a>
    </div>
    <div class="facts" style="grid-template-columns:1fr 1fr">
      <div class="fact"><b>340g</b><span>lightest house cloth</span></div>
      <div class="fact"><b>620g</b><span>heaviest, the Pembroke</span></div>
      <div class="fact"><b>3</b><span>bunches, kept in the room</span></div>
      <div class="fact"><b>0</b><span>mark-up on cloth</span></div>
    </div>
  </div>
</section>

<section class="section-sm container">
  <blockquote class="quote"><p>“A coat is finished when it looks like it has always been yours. That is the whole test, and it takes eleven weeks to pass it.”</p><footer><span class="t-label">— Edmund Vane, cutter</span></footer></blockquote>
</section>

<section class="section container" id="questions" style="max-width:48rem">
  <div class="section-head"><p class="t-label">Before you come</p><h2 class="t-h2">questions we are asked</h2></div>
  <details class="acc"><summary>What should I wear to the first measure?</summary><div class="acc__body"><p>The shirt and shoes you would wear with the finished piece. We measure you dressed, not in a vest.</p></div></details>
  <details class="acc"><summary>Can a commission be remade if it is not right?</summary><div class="acc__body"><p>Yes. The house re-cuts the piece once, at no cost, within three months of collection. In thirty years this has happened fourteen times.</p></div></details>
  <details class="acc"><summary>Do you keep the measurements?</summary><div class="acc__body"><p>On paper, in the ledger room. Your entry is written once and updated only when you come back and the numbers change.</p></div></details>
  <details class="acc"><summary>Is there a waiting list?</summary><div class="acc__body"><p>By season. The autumn list closes in July and reopens in September with roughly twenty places.</p></div></details>
</section>

<section class="section-sm container">
  <form id="enquire" class="card" style="max-width:40rem;margin:0 auto" novalidate>
    <p class="luxe-label">First measure</p>
    <h2 class="t-h3" style="margin-top:8px">Ask for a time</h2>
    <div class="field" style="margin-top:16px"><label class="field__label" for="hv-name">Your name <span class="req">*</span></label><input class="input" id="hv-name" name="name" autocomplete="name" required></div>
    <div class="field"><label class="field__label" for="hv-email">Email <span class="req">*</span></label><input class="input" id="hv-email" name="email" type="email" autocomplete="email" required></div>
    <div class="field"><label class="field__label" for="hv-piece">What would you like made?</label><select class="select" id="hv-piece" name="piece"><option>The Pembroke overcoat</option><option>The Chiltern two-piece</option><option>The Marylebone jacket</option><option>The Vane waistcoat</option></select></div>
    <div class="btn-row"><button class="btn btn--primary" type="submit">Request a time</button></div>
    <p class="t-xs t-muted" id="hv-status" role="status" aria-live="polite" style="margin-top:12px">We reply within two working days, by the same cutter who will measure you.</p>
  </form>
</section>

<section class="green-band"><div class="container" style="text-align:center">
  <p class="luxe-label">Hollis &amp; Vane</p>
  <h2 class="t-h2">the ledger is open until July.</h2>
  <p class="t-muted" style="max-width:42ch;margin:12px auto 0">Twenty places on the autumn list. Come to the shop for the first conversation, or ask us to come to you.</p>
  <div class="ctas" style="justify-content:center;margin-top:26px"><a class="btn btn--primary" href="#enquire">Book a first measure</a></div>
</div></section>
</main>

<footer class="footer"><div class="container">
  <div class="footer__grid">
    <div><a class="nav__brand" href="tailoring-house-index.html">Hollis &amp; Vane<b>.</b></a><p class="t-sm t-muted" style="margin-top:12px;max-width:30ch">Chiltern Street, London W1. Three rooms, two cutters, one ledger.</p></div>
    <div><p class="footer__title">The house</p><ul class="footer__links"><li><a href="#commissions">Commissions</a></li><li><a href="#process">Process</a></li><li><a href="#cloth">Cloth</a></li></ul></div>
    <div><p class="footer__title">Visit</p><ul class="footer__links"><li>42 Chiltern Street · by appointment</li><li>Tuesday to Saturday, 10–6</li><li><a href="#questions">Questions</a></li></ul></div>
    <div><p class="footer__title">Contact</p><ul class="footer__links"><li><a href="mailto:cutters@hollisvane.test">cutters@hollisvane.test</a></li><li><a href="#enquire">Book a first measure</a></li></ul></div>
  </div>
  <div class="footer__legal"><span>© 2027 Hollis &amp; Vane · sample page built with the luxe skill</span><span>Terms · Privacy</span></div>
</div></footer>

<script>
(function () {
  var form = document.getElementById('enquire');
  var status = document.getElementById('hv-status');
  if (!form || !status) return;
  form.addEventListener('submit', function (event) {
    event.preventDefault();
    var name = form.elements.name.value.trim();
    var email = form.elements.email.value.trim();
    if (!name || !email || email.indexOf('@') === -1) {
      status.textContent = 'Please give a name and an email we can reply to.';
      if (!name) { form.elements.name.focus(); } else { form.elements.email.focus(); }
      return;
    }
    status.textContent = 'Thank you, ' + name.split(' ')[0] + '. Your request is in the book; we write back within two working days.';
    form.reset();
  });
})();
</script>
</body>
</html>
```

---

### 2. `gallery-exhibition.html` — Galerie Ostrowski

Save to `examples/extra/gallery-exhibition.html`:

```html
<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Galerie Ostrowski · exhibition, Katarzyna Dule</title>
<meta name="description" content="Sixteen oil panels painted on linen over two winters, on the first floor of a townhouse off Hoxton Square.">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@500&family=Cormorant+Garamond:ital,wght@0,400;0,500;1,400&display=swap">
<link rel="stylesheet" href="../../references/tokens.css">
<link rel="stylesheet" href="../../references/components.css">
<style>
.plate{border:1px solid var(--line);padding:18px;text-align:center;background:var(--surface);margin:0}
.plate svg{display:block;width:100%;height:auto;color:var(--accent)}
.works-meta{display:flex;justify-content:space-between;gap:12px;border-top:1px solid var(--line);margin-top:14px;padding-top:10px}
@media (max-width:640px){.works-meta{flex-direction:column;gap:2px}}
</style>
</head>
<body>
<a class="skip-link" href="#main">Skip to content</a>
<header class="nav"><div class="nav__inner container">
  <a class="nav__brand" href="gallery-exhibition.html">Galerie Ostrowski<b>.</b></a>
  <nav class="nav__links" aria-label="Primary"><a href="#exhibition">Exhibition</a><a href="#works">Works</a><a href="#visit">Visit</a><a href="#enquire">Enquire</a></nav>
  <div class="nav__cta"><a class="btn btn--primary btn--sm" href="#enquire">Request the list</a></div>
</div></header>

<main id="main">
<section class="container"><div class="luxe-head" style="padding:64px 0 28px">
  <p class="luxe-label">Galerie Ostrowski · Hoxton, first floor</p>
  <div class="ornament" aria-hidden="true"><i></i></div>
  <h1 style="font-size:clamp(2.2rem,5.2vw,3.9rem);line-height:1.06;margin:0 auto;max-width:18ch">two winters on linen, sixteen panels.</h1>
  <p class="t-lede" style="margin:16px auto 0;max-width:46ch">Katarzyna Dule painted the same north window from October 2025 to March 2027. Nothing was shown before the room was hung.</p>
  <div class="ctas"><a class="btn btn--primary" href="#enquire">Request the list</a><a class="btn btn--secondary" href="#works">See the works</a></div>
  <div class="atelier-grid" style="margin-top:44px"><div><b>16</b><span>oil panels on linen</span></div><div><b>518 days</b><span>in the studio</span></div><div><b>1</b><span>room, one window</span></div></div>
</div></section>

<section class="section container" id="exhibition">
  <div class="grid grid-2" style="gap:36px;align-items:start">
    <div>
      <p class="t-label">The exhibition</p>
      <h2 class="t-h2">what the room is</h2>
      <p class="t-sm t-muted" style="margin-top:10px">One room, eleven metres by five, with the shutters left open on the square side. The panels hang at 1.5 metres to the centre line, unglazed, on a single continuous steel rail.</p>
      <p class="t-sm t-muted" style="margin-top:10px">There is no wall text. The sixteen-page booklet carries the dates, the panel dimensions and a short note from the painter about the weather.</p>
      <p class="t-sm t-muted" style="margin-top:10px">The room holds twelve visitors at a time. Entry is free and the room is never booked out.</p>
    </div>
    <div class="facts" style="grid-template-columns:1fr 1fr">
      <div class="fact"><b>11 × 5 m</b><span>the single room</span></div>
      <div class="fact"><b>12</b><span>visitors at once</span></div>
      <div class="fact"><b>0</b><span>entry charge</span></div>
      <div class="fact"><b>16 pp</b><span>booklet, free at the door</span></div>
    </div>
  </div>
</section>

<section class="section-sm container" id="works">
  <div class="section-head"><p class="t-label">The works</p><h2 class="t-h2">sixteen panels, in order</h2></div>
  <div class="grid grid-4" style="gap:24px">
    <figure class="plate"><svg viewBox="0 0 100 120" role="img" aria-label="Panel one: a window divided into four upright frames"><rect x="18" y="12" width="64" height="96" fill="none" stroke="currentColor"/><line x1="50" y1="12" x2="50" y2="108" stroke="currentColor"/><line x1="18" y1="60" x2="82" y2="60" stroke="currentColor"/></svg><figcaption class="works-meta"><span class="t-xs">I · November</span><span class="t-xs t-muted">82 × 100 cm</span></figcaption></figure>
    <figure class="plate"><svg viewBox="0 0 100 120" role="img" aria-label="Panel four: a sill with one object standing on it"><rect x="14" y="76" width="72" height="6" fill="none" stroke="currentColor"/><path d="M44 76 V50 q6 -14 12 0 V76" fill="none" stroke="currentColor"/></svg><figcaption class="works-meta"><span class="t-xs">IV · December</span><span class="t-xs t-muted">82 × 100 cm</span></figcaption></figure>
    <figure class="plate"><svg viewBox="0 0 100 120" role="img" aria-label="Panel nine: a grey sky with a thin horizon line"><rect x="0" y="0" width="100" height="120" fill="none" stroke="currentColor"/><line x1="0" y1="84" x2="100" y2="84" stroke="currentColor"/><line x1="26" y1="30" x2="70" y2="30" stroke="currentColor" stroke-dasharray="2 4"/></svg><figcaption class="works-meta"><span class="t-xs">IX · January</span><span class="t-xs t-muted">66 × 82 cm</span></figcaption></figure>
    <figure class="plate"><svg viewBox="0 0 100 120" role="img" aria-label="Panel sixteen: the window dimmed to a single dark frame"><rect x="18" y="12" width="64" height="96" fill="currentColor" opacity=".12" stroke="currentColor"/><line x1="18" y1="60" x2="82" y2="60" stroke="currentColor"/></svg><figcaption class="works-meta"><span class="t-xs">XVI · March</span><span class="t-xs t-muted">82 × 100 cm</span></figcaption></figure>
  </div>
  <p class="t-xs t-muted center" style="margin-top:20px">Four of sixteen shown. The full list, with prices and condition, goes out by email.</p>
</section>

<section class="section-sm container">
  <div class="table-wrap card"><table class="table luxe-table">
    <caption>Panel dimensions measured without frame; prices include the steel rail clip.</caption>
    <thead><tr><th scope="col">Panel</th><th scope="col">Month</th><th scope="col" class="num">Size</th><th scope="col" class="num">Price</th></tr></thead>
    <tbody>
      <tr><td><strong>I — Window, early</strong></td><td>November 2025</td><td class="num mono">82 × 100 cm</td><td class="num mono">£4,800</td></tr>
      <tr><td><strong>IV — Sill and bottle</strong></td><td>December 2025</td><td class="num mono">82 × 100 cm</td><td class="num mono">£4,800</td></tr>
      <tr><td><strong>IX — Grey, horizon</strong></td><td>January 2026</td><td class="num mono">66 × 82 cm</td><td class="num mono">£3,600</td></tr>
      <tr><td><strong>XII — Frost on glass</strong></td><td>February 2026</td><td class="num mono">66 × 82 cm</td><td class="num mono">£3,600</td></tr>
      <tr><td><strong>XVI — Window, late</strong></td><td>March 2027</td><td class="num mono">82 × 100 cm</td><td class="num mono">£4,800</td></tr>
    </tbody>
  </table></div>
</section>

<section class="section-sm container" id="visit">
  <div class="grid grid-3">
    <article class="card"><p class="luxe-label">Dates</p><h3 class="t-h3" style="margin-top:10px">11 March – 2 May</h3><p class="t-sm t-muted" style="margin-top:8px">Private view on Thursday 10 March, 6–8pm. The room is closed to the public that evening.</p></article>
    <article class="card"><p class="luxe-label">Hours</p><h3 class="t-h3" style="margin-top:10px">Wednesday to Sunday</h3><p class="t-sm t-muted" style="margin-top:8px">11am–6pm, and to 8pm on the last Friday of each month. Closed Monday and Tuesday.</p></article>
    <article class="card"><p class="luxe-label">Address</p><h3 class="t-h3" style="margin-top:10px">9 Perseverance Works</h3><p class="t-sm t-muted" style="margin-top:8px">First floor, ring the brass bell. Step-free lift in the yard; call ahead and we will meet you.</p></article>
  </div>
</section>

<section class="section-sm container">
  <blockquote class="quote"><p>“The painter asked for the shutter to stay open, not the lamp. Every panel in the room is a record of the same north light, gone faint.”</p><footer><span class="t-label">— Anna Ostrowski, gallery director</span></footer></blockquote>
</section>

<section class="section container" id="enquire" style="max-width:44rem">
  <div class="section-head"><p class="t-label">The list</p><h2 class="t-h2">ask for the works</h2><p class="t-lede" style="margin:12px auto 0;max-width:42ch">The booklet and price list are sent as a PDF, with a plain text version on request.</p></div>
  <form class="card" action="mailto:desk@galerieostrowski.test" method="post" enctype="text/plain">
    <div class="field"><label class="field__label" for="go-name">Your name <span class="req">*</span></label><input class="input" id="go-name" name="name" autocomplete="name" required></div>
    <div class="field"><label class="field__label" for="go-email">Email <span class="req">*</span></label><input class="input" id="go-email" name="email" type="email" autocomplete="email" required></div>
    <div class="field"><label class="field__label" for="go-panel">Panel you are asking about</label><input class="input" id="go-panel" name="panel" placeholder="e.g. IX — Grey, horizon"></div>
    <div class="btn-row"><button class="btn btn--primary" type="submit">Send the request</button></div>
  </form>
</section>

<section class="green-band"><div class="container" style="text-align:center">
  <p class="luxe-label">Galerie Ostrowski</p>
  <h2 class="t-h2">the room closes on 2 May.</h2>
  <p class="t-muted" style="max-width:40ch;margin:12px auto 0">After that the panels go back to the painter's studio in Kraków, except the four that are already reserved.</p>
  <div class="ctas" style="justify-content:center;margin-top:26px"><a class="btn btn--primary" href="#enquire">Request the list</a></div>
</div></section>
</main>

<footer class="footer"><div class="container">
  <div class="footer__grid">
    <div><a class="nav__brand" href="gallery-exhibition.html">Galerie Ostrowski<b>.</b></a><p class="t-sm t-muted" style="margin-top:12px;max-width:30ch">One room off Hoxton Square, showing one painter at a time.</p></div>
    <div><p class="footer__title">The show</p><ul class="footer__links"><li><a href="#exhibition">Exhibition</a></li><li><a href="#works">Works</a></li><li><a href="#enquire">Price list</a></li></ul></div>
    <div><p class="footer__title">Visit</p><ul class="footer__links"><li>9 Perseverance Works, first floor</li><li>Wednesday to Sunday, 11–6</li></ul></div>
    <div><p class="footer__title">Contact</p><ul class="footer__links"><li><a href="mailto:desk@galerieostrowski.test">desk@galerieostrowski.test</a></li><li><a href="#visit">Plan a visit</a></li></ul></div>
  </div>
  <div class="footer__legal"><span>© 2027 Galerie Ostrowski · sample page built with the luxe skill</span><span>Terms · Privacy</span></div>
</div></footer>
</body>
</html>
```

---

### 3. `members-club-membership.html` — The Larch Club

Save to `examples/extra/members-club-membership.html`:

```html
<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>The Larch Club · membership, Lansdown Crescent, Bath</title>
<meta name="description" content="A members' house on Lansdown Crescent, Bath. 312 members, nine rooms, one long table. Election by proposer and seconder.">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@500&family=Cormorant+Garamond:ital,wght@0,400;0,500;1,400&display=swap">
<link rel="stylesheet" href="../../references/tokens.css">
<link rel="stylesheet" href="../../references/components.css">
<style>
.crest{max-width:104px;margin:0 auto;color:var(--accent)}
.crest svg{display:block;width:100%;height:auto}
.rule-fade{height:1px;background:var(--line);transform-origin:left;animation:ruleIn 900ms var(--ease-enter) both}
@keyframes ruleIn{from{transform:scaleX(0)}to{transform:scaleX(1)}}
@media (prefers-reduced-motion:reduce){.rule-fade{animation:none;transform:none}}
</style>
</head>
<body>
<a class="skip-link" href="#main">Skip to content</a>
<header class="nav"><div class="nav__inner container">
  <a class="nav__brand" href="members-club-membership.html">The Larch Club<b>.</b></a>
  <nav class="nav__links" aria-label="Primary"><a href="#tiers">Membership</a><a href="#house">The house</a><a href="#election">Election</a><a href="#apply">Apply</a></nav>
  <div class="nav__cta"><a class="btn btn--primary btn--sm" href="#apply">Ask to be proposed</a></div>
</div></header>

<main id="main">
<section class="container"><div class="luxe-head" style="padding:64px 0 28px">
  <p class="luxe-label">The Larch Club · Lansdown Crescent, Bath</p>
  <div class="ornament" aria-hidden="true"><i></i></div>
  <h1 style="font-size:clamp(2.2rem,5.2vw,3.9rem);line-height:1.06;margin:0 auto;max-width:18ch">a house on the crescent, kept by its members.</h1>
  <p class="t-lede" style="margin:16px auto 0;max-width:46ch">Nine rooms, a long table and a garden that drops towards the Avon. Membership is capped at 320 and every new name is elected.</p>
  <div class="ctas"><a class="btn btn--primary" href="#apply">Ask to be proposed</a><a class="btn btn--secondary" href="#tiers">Read the tiers</a></div>
  <div class="atelier-grid" style="margin-top:44px"><div><b>312</b><span>members, cap of 320</span></div><div><b>1846</b><span>the house was built</span></div><div><b>9</b><span>rooms, two open to guests</span></div></div>
</div></section>

<section class="section-sm container" aria-label="Club crest">
  <div class="crest"><svg viewBox="0 0 120 64" role="img" aria-label="A larch tree between two crescent arcs"><path d="M60 12 V52 M60 18 L44 30 M60 18 L76 30 M60 30 L40 44 M60 30 L80 44" fill="none" stroke="currentColor" stroke-width="1.1"/><path d="M14 50 q46 -24 92 0" fill="none" stroke="currentColor"/></svg></div>
  <div class="rule-fade" style="margin:16px auto 0;max-width:26rem"></div>
  <p class="t-sm t-muted center" style="margin:14px auto 0;max-width:42ch">Founded by six neighbours who bought the lease together; the ballot, the ledger and the garden gate are still run the same way.</p>
</section>

<section class="section container" id="tiers">
  <div class="section-head"><p class="t-label">Membership</p><h2 class="t-h2">three ways to belong</h2><p class="t-lede" style="margin:12px auto 0;max-width:44ch">Subscriptions run from March. There is a joining fee of one year's subscription, paid once.</p></div>
  <div class="pricing grid grid-3">
    <article class="plan"><div class="plan__name">Town</div><div class="plan__price">£420</div><p class="t-sm t-muted" style="margin-top:6px">a year, resident in BA1 or BA2</p><ul class="plan__list"><li>All nine rooms on weekdays</li><li>Two guests at a time, signed in at the desk</li><li>The long table on Thursday and Friday</li></ul><a class="btn btn--secondary btn--block" href="#apply">Apply</a></article>
    <article class="plan plan--featured"><div class="plan__name">Country</div><div class="plan__price">£260</div><p class="t-sm t-muted" style="margin-top:6px">a year, living more than 40 miles away</p><ul class="plan__list"><li>Bedrooms at member rate, 40 nights a year</li><li>One guest at a time</li><li>Postal copy of the quarterly list</li></ul><a class="btn btn--primary btn--block" href="#apply">Apply</a></article>
    <article class="plan"><div class="plan__name">Under 30</div><div class="plan__price">£180</div><p class="t-sm t-muted" style="margin-top:6px">a year, until the March after your 30th</p><ul class="plan__list"><li>Weekday rooms and the reading room</li><li>Monday table for those new to Bath</li><li>Joining fee waived</li></ul><a class="btn btn--secondary btn--block" href="#apply">Apply</a></article>
  </div>
</section>

<section class="section-sm container" id="house">
  <div class="table-wrap card"><table class="table luxe-table">
    <caption>Guests are signed in at the desk by the member who brings them, and never enter alone.</caption>
    <thead><tr><th scope="col">Room</th><th scope="col">Hours</th><th scope="col">Members</th><th scope="col">Guests</th></tr></thead>
    <tbody>
      <tr><td><strong>The long table</strong><br><span class="t-xs t-muted">twenty-four seats, one sitting</span></td><td>12:30 and 19:00</td><td>Booked by the day</td><td>Two per member</td></tr>
      <tr><td><strong>The reading room</strong><br><span class="t-xs t-muted">papers, no telephones</span></td><td>7:00 – 23:00</td><td>Open</td><td>Not admitted</td></tr>
      <tr><td><strong>The garden</strong><br><span class="t-xs t-muted">two acres, down to the Avon</span></td><td>Daylight</td><td>Open</td><td>Four per member</td></tr>
      <tr><td><strong>Two bedrooms</strong><br><span class="t-xs t-muted">first floor, garden side</span></td><td>By the night</td><td>£95 a night</td><td>With the member</td></tr>
      <tr><td><strong>The cellar room</strong><br><span class="t-xs t-muted">twenty-four covers, hired whole</span></td><td>By arrangement</td><td>£180 a night</td><td>Up to twenty-four</td></tr>
    </tbody>
  </table></div>
</section>

<section class="section container" id="election">
  <div class="section-head"><p class="t-label">Election</p><h2 class="t-h2">how a name gets on the list</h2></div>
  <ol class="steps grid grid-3">
    <li><b>Proposed</b>A member writes your name in the proposal book and signs it. You do not write to us first.</li>
    <li><b>Seconded</b>A second member, who need not know you, reads the entry and adds a line of their own.</li>
    <li><b>Balloted</b>The committee meets on the first Tuesday of the month. One black ball in twelve sends an application back for the next quarter.</li>
  </ol>
  <p class="t-xs t-muted center" style="margin-top:20px">Proposals are read in the order they are written. The queue is currently about nine weeks.</p>
</section>

<section class="section-sm container">
  <blockquote class="quote"><p>“Nobody joins this house on the strength of an application form. They join because someone already here was willing to write their name down.”</p><footer><span class="t-label">— Honorary secretary, The Larch Club</span></footer></blockquote>
</section>

<section class="section container" id="apply" style="max-width:44rem">
  <div class="section-head"><p class="t-label">Put a name forward</p><h2 class="t-h2">ask for a proposal</h2><p class="t-lede" style="margin:12px auto 0;max-width:42ch">If you know a member, ask them to propose you. If you do not, tell us who you are and the secretary will write back.</p></div>
  <form id="club-form" class="card" novalidate>
    <div class="field"><label class="field__label" for="lc-name">Full name <span class="req">*</span></label><input class="input" id="lc-name" name="name" autocomplete="name" required></div>
    <div class="field"><label class="field__label" for="lc-email">Email <span class="req">*</span></label><input class="input" id="lc-email" name="email" type="email" autocomplete="email" required></div>
    <div class="field"><label class="field__label" for="lc-member">Member who knows you</label><input class="input" id="lc-member" name="member" placeholder="a name, or leave blank"></div>
    <div class="field"><label class="field__label" for="lc-note">One sentence on what brings you to Bath</label><textarea class="textarea" id="lc-note" name="note" rows="3"></textarea><p class="field__hint">Kept with the proposal book, not shared.</p></div>
    <div class="btn-row"><button class="btn btn--primary" type="submit">Send to the secretary</button></div>
    <p class="t-xs t-muted" id="lc-status" role="status" aria-live="polite" style="margin-top:12px">The secretary reads these on Mondays and replies in the same week.</p>
  </form>
</section>

<section class="section container" id="questions" style="max-width:48rem">
  <details class="acc"><summary>Can I stay the night?</summary><div class="acc__body"><p>Two bedrooms on the first floor, garden side. £95 a night for the member, and a guest may share the room.</p></div></details>
  <details class="acc"><summary>Is there a dress rule?</summary><div class="acc__body"><p>Jacket at the long table after seven. Otherwise the house asks for shoes and no telephone in the reading room.</p></div></details>
  <details class="acc"><summary>What happens if I resign?</summary><div class="acc__body"><p>The subscription stops at the end of that March and the name is read out, once, at the annual meeting.</p></div></details>
</section>

<section class="green-band"><div class="container" style="text-align:center">
  <p class="luxe-label">The Larch Club</p>
  <h2 class="t-h2">eight places in the ballot this quarter.</h2>
  <p class="t-muted" style="max-width:40ch;margin:12px auto 0">The committee meets on the first Tuesday of the month at six. Proposals written before then are read at that meeting.</p>
  <div class="ctas" style="justify-content:center;margin-top:26px"><a class="btn btn--primary" href="#apply">Ask for a proposal</a></div>
</div></section>
</main>

<footer class="footer"><div class="container">
  <div class="footer__grid">
    <div><a class="nav__brand" href="members-club-membership.html">The Larch Club<b>.</b></a><p class="t-sm t-muted" style="margin-top:12px;max-width:30ch">Lansdown Crescent, Bath. Nine rooms, one long table, 312 members.</p></div>
    <div><p class="footer__title">Membership</p><ul class="footer__links"><li><a href="#tiers">The three tiers</a></li><li><a href="#house">The rooms</a></li><li><a href="#election">Election</a></li></ul></div>
    <div><p class="footer__title">Visit</p><ul class="footer__links"><li>18 Lansdown Crescent · members and guests</li><li>Desk open 7:00 – 23:00</li></ul></div>
    <div><p class="footer__title">Contact</p><ul class="footer__links"><li><a href="mailto:secretary@larchclub.test">secretary@larchclub.test</a></li><li><a href="#apply">Ask for a proposal</a></li></ul></div>
  </div>
  <div class="footer__legal"><span>© 2027 The Larch Club · sample page built with the luxe skill</span><span>Rules · Privacy</span></div>
</div></footer>

<script>
(function () {
  var form = document.getElementById('club-form');
  var status = document.getElementById('lc-status');
  if (!form || !status) return;
  form.addEventListener('submit', function (event) {
    event.preventDefault();
    var name = form.elements.name.value.trim();
    var email = form.elements.email.value.trim();
    if (!name || email.indexOf('@') < 1) {
      status.textContent = 'A full name and an email address are both needed for the proposal book.';
      if (!name) { form.elements.name.focus(); } else { form.elements.email.focus(); }
      return;
    }
    status.textContent = 'Thank you. Your name is in this week\u2019s list for the secretary; expect a reply by Friday.';
    form.reset();
  });
})();
</script>
</body>
</html>
```

---

### 4. `wine-merchant-cellar.html` — Fenn & Cask

Save to `examples/extra/wine-merchant-cellar.html`:

```html
<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Fenn &amp; Cask · wine merchant, Bermondsey arches</title>
<meta name="description" content="Eighteen growers, six regions, a cellar list written by the case. Bottles and mixed cases delivered in London within two days.">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@500&family=Cormorant+Garamond:ital,wght@0,400;0,500;1,400&display=swap">
<link rel="stylesheet" href="../../references/tokens.css">
<link rel="stylesheet" href="../../references/components.css">
<style>
.cellar-list{list-style:none;margin:0;padding:0;display:grid;gap:10px}
.cellar-list li[hidden]{display:none}
.cellar-list li{display:flex;justify-content:space-between;gap:16px;border-bottom:1px solid var(--line);padding:12px 0}
.cellar-list li:last-child{border-bottom:0}
.cellar-filter{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin-bottom:22px}
@media (max-width:640px){.cellar-list li{flex-direction:column;gap:4px}}
</style>
</head>
<body>
<a class="skip-link" href="#main">Skip to content</a>
<header class="nav"><div class="nav__inner container">
  <a class="nav__brand" href="wine-merchant-cellar.html">Fenn &amp; Cask<b>.</b></a>
  <nav class="nav__links" aria-label="Primary"><a href="#cellar">The cellar</a><a href="#cases">Mixed cases</a><a href="#delivery">Delivery</a><a href="#visit">Visit</a></nav>
  <div class="nav__cta"><a class="btn btn--primary btn--sm" href="#cellar">See the list</a></div>
</div></header>

<main id="main">
<section class="container"><div class="luxe-head" style="padding:64px 0 28px">
  <p class="luxe-label">Fenn &amp; Cask · 14 Bermondsey Arches, SE1</p>
  <div class="ornament" aria-hidden="true"><i></i></div>
  <h1 style="font-size:clamp(2.2rem,5.2vw,3.9rem);line-height:1.06;margin:0 auto;max-width:18ch">the cellar list, written by the case.</h1>
  <p class="t-lede" style="margin:16px auto 0;max-width:46ch">Eighteen growers we have bought from for years, priced six bottles at a time. We buy small, so the list changes most weeks.</p>
  <div class="ctas"><a class="btn btn--primary" href="#cellar">See the list</a><a class="btn btn--secondary" href="#cases">Mixed cases</a></div>
  <div class="atelier-grid" style="margin-top:44px"><div><b>18</b><span>growers, bought direct</span></div><div><b>6</b><span>regions on the rack</span></div><div><b>2 days</b><span>London delivery</span></div></div>
</div></section>

<section class="section container" id="cellar">
  <div class="section-head"><p class="t-label">The cellar</p><h2 class="t-h2">bottles in the rack this week</h2><p class="t-lede" style="margin:12px auto 0;max-width:44ch">Prices are for a single bottle; a full case of six takes 5% off.</p></div>
  <div class="cellar-filter" role="group" aria-label="Filter the cellar by region">
    <button class="btn btn--secondary btn--sm" type="button" data-region="all" aria-pressed="true">All regions</button>
    <button class="btn btn--secondary btn--sm" type="button" data-region="burgundy" aria-pressed="false">Burgundy</button>
    <button class="btn btn--secondary btn--sm" type="button" data-region="loire" aria-pressed="false">Loire</button>
    <button class="btn btn--secondary btn--sm" type="button" data-region="jura" aria-pressed="false">Jura</button>
    <button class="btn btn--secondary btn--sm" type="button" data-region="piedmont" aria-pressed="false">Piedmont</button>
  </div>
  <p class="t-xs t-muted center" id="cellar-count" role="status" aria-live="polite" style="margin-bottom:14px">Showing all 6 bottles.</p>
  <div class="card" style="padding-top:8px;padding-bottom:8px">
    <ul class="cellar-list" id="cellar-list">
      <li data-region="burgundy"><span><strong>Gevrey-Chambertin, 2019</strong> · Domaine Tellier<br><span class="t-xs t-muted">pinot noir, 13.5% · six bottles left</span></span><span class="num mono">£48</span></li>
      <li data-region="loire"><span><strong>Sancerre, 2022</strong> · Clos des Ruets<br><span class="t-xs t-muted">sauvignon blanc, 12.5% · twelve bottles left</span></span><span class="num mono">£26</span></li>
      <li data-region="jura"><span><strong>Arbois, Chardonnay, 2020</strong> · Père Aviet<br><span class="t-xs t-muted">topped up, oxidative, 13% · nine bottles left</span></span><span class="num mono">£34</span></li>
      <li data-region="piedmont"><span><strong>Barolo, 2017</strong> · Cascina Vio<br><span class="t-xs t-muted">nebbiolo, 14% · four bottles left</span></span><span class="num mono">£52</span></li>
      <li data-region="burgundy"><span><strong>Chablis, 2021</strong> · Maison Lorient<br><span class="t-xs t-muted">chardonnay, 12.5% · eighteen bottles left</span></span><span class="num mono">£29</span></li>
      <li data-region="loire"><span><strong>Chinon, 2020</strong> · Le Puy Rachon<br><span class="t-xs t-muted">cabernet franc, 12.5% · ten bottles left</span></span><span class="num mono">£23</span></li>
    </ul>
  </div>
</section>

<section class="section-sm container">
  <div class="table-wrap card"><table class="table luxe-table">
    <caption>Case prices include duty and VAT. Delivery is £9 inside the M25, free over £180.</caption>
    <thead><tr><th scope="col">Wine</th><th scope="col">Grower</th><th scope="col" class="num">Bottle</th><th scope="col" class="num">Case of six</th></tr></thead>
    <tbody>
      <tr><td><strong>Gevrey-Chambertin 2019</strong></td><td>Domaine Tellier</td><td class="num mono">£48</td><td class="num mono">£274</td></tr>
      <tr><td><strong>Sancerre 2022</strong></td><td>Clos des Ruets</td><td class="num mono">£26</td><td class="num mono">£148</td></tr>
      <tr><td><strong>Arbois Chardonnay 2020</strong></td><td>Père Aviet</td><td class="num mono">£34</td><td class="num mono">£194</td></tr>
      <tr><td><strong>Barolo 2017</strong></td><td>Cascina Vio</td><td class="num mono">£52</td><td class="num mono">£296</td></tr>
      <tr><td><strong>Chablis 2021</strong></td><td>Maison Lorient</td><td class="num mono">£29</td><td class="num mono">£165</td></tr>
      <tr><td><strong>Chinon 2020</strong></td><td>Le Puy Rachon</td><td class="num mono">£23</td><td class="num mono">£131</td></tr>
    </tbody>
  </table></div>
</section>

<section class="section container" id="cases">
  <div class="section-head"><p class="t-label">Mixed cases</p><h2 class="t-h2">six bottles, chosen for the month</h2></div>
  <div class="grid grid-3">
    <article class="card"><p class="luxe-label">The fireside case</p><h3 class="t-h3" style="margin-top:10px">Four reds, two whites</h3><p class="t-sm t-muted" style="margin-top:8px">Gevrey, Chinon and two Barolo from a warm year, with a Sancerre and a Chablis for the first glass.</p><div class="ornament" aria-hidden="true" style="margin:14px 0"><i></i></div><p class="t-sm"><strong>£198</strong> · saves £21</p></article>
    <article class="card"><p class="luxe-label">The Saturday case</p><h3 class="t-h3" style="margin-top:10px">All whites, all Jura and Loire</h3><p class="t-sm t-muted" style="margin-top:8px">Three Sancerre, two Arbois and a Chablis with some years on it. Fish and anything with butter.</p><div class="ornament" aria-hidden="true" style="margin:14px 0"><i></i></div><p class="t-sm"><strong>£176</strong> · saves £18</p></article>
    <article class="card"><p class="luxe-label">The half case</p><h3 class="t-h3" style="margin-top:10px">Six bottles of one thing</h3><p class="t-sm t-muted" style="margin-top:8px">Take any wine in the rack as a half dozen at 5% off. The Chinon at £131 is the usual order.</p><div class="ornament" aria-hidden="true" style="margin:14px 0"><i></i></div><p class="t-sm"><strong>from £131</strong></p></article>
  </div>
</section>

<section class="section-sm container" id="delivery">
  <div class="grid grid-2" style="gap:36px;align-items:start">
    <div>
      <p class="t-label">Delivery</p>
      <h2 class="t-h2">from the arch to your door</h2>
      <p class="t-sm t-muted" style="margin-top:10px">Orders before noon go out the same day by van. Inside the M25 it is next day, £9, or free over £180. Outside London is sent by courier in a two-bottle shipper.</p>
      <p class="t-sm t-muted" style="margin-top:10px">We hold bottles for up to six months in the arch if you would rather collect them slowly.</p>
    </div>
    <div class="facts" style="grid-template-columns:1fr 1fr">
      <div class="fact"><b>£9</b><span>delivery inside the M25</span></div>
      <div class="fact"><b>£180</b><span>free delivery threshold</span></div>
      <div class="fact"><b>6 mths</b><span>free holding in the arch</span></div>
      <div class="fact"><b>Thu–Sat</b><span>tastings at the long bench</span></div>
    </div>
  </div>
</section>

<section class="section-sm container">
  <blockquote class="quote"><p>“We buy whatever the grower will sell us, which is never much. If a wine is on the list in October it will usually be gone by February.”</p><footer><span class="t-label">— Ruth Fenn, partner</span></footer></blockquote>
</section>

<section class="section container" id="visit" style="max-width:48rem">
  <div class="section-head"><p class="t-label">At the arch</p><h2 class="t-h2">before you order</h2></div>
  <details class="acc"><summary>Can I taste before buying a case?</summary><div class="acc__body"><p>Thursday to Saturday, three wines open at the long bench, free and without booking. The list of what is open is chalked by the door.</p></div></details>
  <details class="acc"><summary>Do you send outside London?</summary><div class="acc__body"><p>Yes, by courier in two-bottle shippers. It takes two to three days and costs £14 per parcel.</p></div></details>
  <details class="acc"><summary>What if a bottle is corked?</summary><div class="acc__body"><p>Bring it back, or tell us within a month of delivery, and we replace it from the same case without asking for the bottle.</p></div></details>
</section>

<section class="green-band"><div class="container" style="text-align:center">
  <p class="luxe-label">Fenn &amp; Cask</p>
  <h2 class="t-h2">the rack is restocked on Thursdays.</h2>
  <p class="t-muted" style="max-width:42ch;margin:12px auto 0">The weekly list goes by email on Wednesday evening, before the bottles go into the arch.</p>
  <div class="ctas" style="justify-content:center;margin-top:26px"><a class="btn btn--primary" href="#cellar">See the list</a></div>
</div></section>
</main>

<footer class="footer"><div class="container">
  <div class="footer__grid">
    <div><a class="nav__brand" href="wine-merchant-cellar.html">Fenn &amp; Cask<b>.</b></a><p class="t-sm t-muted" style="margin-top:12px;max-width:30ch">14 Bermondsey Arches, London SE1. Eighteen growers, six regions, a rack that changes.</p></div>
    <div><p class="footer__title">The list</p><ul class="footer__links"><li><a href="#cellar">Bottles</a></li><li><a href="#cases">Mixed cases</a></li><li><a href="#delivery">Delivery</a></li></ul></div>
    <div><p class="footer__title">Visit</p><ul class="footer__links"><li>14 Bermondsey Arches · Thursday to Saturday, 11–7</li><li><a href="#visit">Before you order</a></li></ul></div>
    <div><p class="footer__title">Contact</p><ul class="footer__links"><li><a href="mailto:orders@fennandcask.test">orders@fennandcask.test</a></li><li><a href="#cases">Mixed cases</a></li></ul></div>
  </div>
  <div class="footer__legal"><span>© 2027 Fenn &amp; Cask · sample page built with the luxe skill</span><span>Terms · Privacy</span></div>
</div></footer>

<script>
(function () {
  var filters = document.querySelectorAll('.cellar-filter [data-region]');
  var rows = document.querySelectorAll('#cellar-list li');
  var count = document.getElementById('cellar-count');
  if (!filters.length || !rows.length || !count) return;
  function apply(region, label) {
    var shown = 0;
    rows.forEach(function (row) {
      var match = region === 'all' || row.getAttribute('data-region') === region;
      row.hidden = !match;
      if (match) shown += 1;
    });
    filters.forEach(function (button) {
      button.setAttribute('aria-pressed', button.getAttribute('data-region') === region ? 'true' : 'false');
    });
    count.textContent = region === 'all'
      ? 'Showing all ' + shown + ' bottles.'
      : 'Showing ' + shown + ' of ' + rows.length + ' bottles from ' + label + '.';
  }
  filters.forEach(function (button) {
    button.addEventListener('click', function () {
      apply(button.getAttribute('data-region'), button.textContent.trim());
    });
  });
})();
</script>
</body>
</html>
```

---

### 5. `portrait-photographer-sittings.html` — Ines Varga

Save to `examples/extra/portrait-photographer-sittings.html`:

```html
<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Ines Varga · portrait sittings, Príncipe Real, Lisbon</title>
<meta name="description" content="Portrait sittings in one north-lit room above Rua da Escola Politécnica. One hour, one lens, proof sheets in five days.">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@500&family=Cormorant+Garamond:ital,wght@0,400;0,500;1,400&display=swap">
<link rel="stylesheet" href="../../references/tokens.css">
<link rel="stylesheet" href="../../references/components.css">
<style>
.studio-plate{border:1px solid var(--line);padding:22px;background:var(--surface);margin:0}
.studio-plate svg{display:block;width:100%;height:auto;color:var(--accent)}
.plate-cap{display:flex;justify-content:space-between;gap:12px;border-top:1px solid var(--line);padding-top:10px;margin-top:14px;flex-wrap:wrap}
.sitting-enter{opacity:0;animation:sitIn 700ms var(--ease-enter) forwards}
.sitting-enter:nth-child(2){animation-delay:130ms}
.sitting-enter:nth-child(3){animation-delay:260ms}
@keyframes sitIn{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}
@media (prefers-reduced-motion:reduce){.sitting-enter{opacity:1;animation:none;transform:none}}
</style>
</head>
<body>
<a class="skip-link" href="#main">Skip to content</a>
<header class="nav"><div class="nav__inner container">
  <a class="nav__brand" href="portrait-photographer-sittings.html">Ines Varga<b>.</b></a>
  <nav class="nav__links" aria-label="Primary"><a href="#sittings">Sittings</a><a href="#room">The room</a><a href="#prints">Prints</a><a href="#book">Book</a></nav>
  <div class="nav__cta"><a class="btn btn--primary btn--sm" href="#book">Ask for a date</a></div>
</div></header>

<main id="main">
<section class="container"><div class="luxe-head" style="padding:64px 0 28px">
  <p class="luxe-label">Ines Varga · Príncipe Real, Lisbon</p>
  <div class="ornament" aria-hidden="true"><i></i></div>
  <h1 style="font-size:clamp(2.2rem,5.2vw,3.9rem);line-height:1.06;margin:0 auto;max-width:18ch">one hour, one window, one honest photograph.</h1>
  <p class="t-lede" style="margin:16px auto 0;max-width:46ch">A portrait made with a single lens on a medium format camera, in the same north-lit room above the street. No studio lights and no retouching of faces.</p>
  <div class="ctas"><a class="btn btn--primary" href="#book">Ask for a date</a><a class="btn btn--secondary" href="#prints">See the prints</a></div>
  <div class="atelier-grid" style="margin-top:44px"><div><b>60 min</b><span>one sitting</span></div><div><b>80 frames</b><span>on two rolls</span></div><div><b>5 days</b><span>to the proof sheet</span></div></div>
</div></section>

<section class="section container" id="sittings">
  <div class="section-head"><p class="t-label">Sittings</p><h2 class="t-h2">three kinds of hour</h2><p class="t-lede" style="margin:12px auto 0;max-width:44ch">Every sitting includes the proof sheet, two small prints and the choice of two frames for enlarging.</p></div>
  <div class="grid grid-3">
    <article class="card sitting-enter"><p class="luxe-label">Single</p><h3 class="t-h3" style="margin-top:10px">The portrait</h3><p class="t-sm t-muted" style="margin-top:8px">One person, one chair, the window to the left. You bring two shirts or none; we start with whatever you arrived in.</p><div class="ornament" aria-hidden="true" style="margin:14px 0"><i></i></div><p class="t-sm"><strong>€280</strong> · 60 minutes</p></article>
    <article class="card sitting-enter"><p class="luxe-label">Family</p><h3 class="t-h3" style="margin-top:10px">Up to five, one frame</h3><p class="t-sm t-muted" style="margin-top:8px">Grandparents, children, the dog if it will sit still. We work slowly and keep the camera low for the small ones.</p><div class="ornament" aria-hidden="true" style="margin:14px 0"><i></i></div><p class="t-sm"><strong>€340</strong> · 75 minutes</p></article>
    <article class="card sitting-enter"><p class="luxe-label">Author</p><h3 class="t-h3" style="margin-top:10px">For a jacket or a page</h3><p class="t-sm t-muted" style="margin-top:8px">Square and upright crops, a plain wall, and a choice of three expressions sent as high-resolution files.</p><div class="ornament" aria-hidden="true" style="margin:14px 0"><i></i></div><p class="t-sm"><strong>€420</strong> · 90 minutes</p></article>
  </div>
</section>

<section class="section-sm container" id="room">
  <figure class="studio-plate">
    <svg viewBox="0 0 640 220" role="img" aria-label="Plan of the studio: window on the left wall, chair in the centre, camera on a tripod 2.4 metres back">
      <rect x="20" y="20" width="600" height="180" fill="none" stroke="currentColor"/>
      <line x1="20" y1="70" x2="20" y2="150" stroke="currentColor" stroke-width="4"/>
      <line x1="160" y1="110" x2="240" y2="110" stroke="currentColor"/>
      <rect x="240" y="82" width="56" height="56" fill="none" stroke="currentColor"/>
      <line x1="400" y1="110" x2="470" y2="110" stroke="currentColor"/>
      <circle cx="470" cy="110" r="9" fill="none" stroke="currentColor"/>
      <line x1="470" y1="119" x2="470" y2="160" stroke="currentColor"/>
      <line x1="440" y1="160" x2="500" y2="160" stroke="currentColor"/>
      <text x="26" y="58" font-family="Inter, sans-serif" font-size="11" fill="currentColor">north light</text>
      <text x="232" y="76" font-family="Inter, sans-serif" font-size="11" fill="currentColor">chair</text>
      <text x="410" y="100" font-family="Inter, sans-serif" font-size="11" fill="currentColor">2.4 m</text>
    </svg>
    <figcaption class="plate-cap"><span class="t-xs">The room, drawn to scale: 4.8 m by 3.2 m.</span><span class="t-xs t-muted">Skylight closed for all sittings</span></figcaption>
  </figure>
  <p class="t-sm t-muted center" style="margin:18px auto 0;max-width:46ch">The window faces north and has not been curtained since the building was a school. Between November and February the light is soft enough to work without any fill at all.</p>
</section>

<section class="section container" id="prints">
  <div class="table-wrap card"><table class="table luxe-table">
    <caption>Printed on fibre paper in the darkroom below the studio; prices include the dry mount.</caption>
    <thead><tr><th scope="col">Print</th><th scope="col">Process</th><th scope="col" class="num">Size</th><th scope="col" class="num">Price</th></tr></thead>
    <tbody>
      <tr><td><strong>Proof sheet</strong><br><span class="t-xs t-muted">included with every sitting</span></td><td>Contact print, two rolls</td><td class="num mono">24 × 30 cm</td><td class="num mono">included</td></tr>
      <tr><td><strong>Small print</strong><br><span class="t-xs t-muted">choice of two frames</span></td><td>Gelatin silver</td><td class="num mono">20 × 25 cm</td><td class="num mono">€45</td></tr>
      <tr><td><strong>Gift print</strong><br><span class="t-xs t-muted">one frame, hand-finished</span></td><td>Gelatin silver, toned</td><td class="num mono">30 × 40 cm</td><td class="num mono">€95</td></tr>
      <tr><td><strong>The large print</strong><br><span class="t-xs t-muted">editions of twelve, signed</span></td><td>Gelatin silver, dry mounted</td><td class="num mono">50 × 60 cm</td><td class="num mono">€240</td></tr>
      <tr><td><strong>Scan set</strong><br><span class="t-xs t-muted">for a book or a jacket</span></td><td>4000 px TIFF, unretouched</td><td class="num mono">digital</td><td class="num mono">€60</td></tr>
    </tbody>
  </table></div>
</section>

<section class="section-sm container">
  <div class="grid grid-3">
    <article class="card"><p class="luxe-label">Before</p><h3 class="t-h3" style="margin-top:10px">A short call</h3><p class="t-sm t-muted" style="margin-top:8px">Ten minutes by telephone to hear what the photographs are for. Nothing is paid until the date is agreed.</p></article>
    <article class="card"><p class="luxe-label">During</p><h3 class="t-h3" style="margin-top:10px">Two rolls</h3><p class="t-sm t-muted" style="margin-top:8px">Twelve frames to a roll, six to a frame in the studio's usual way. We stop when the light turns.</p></article>
    <article class="card"><p class="luxe-label">After</p><h3 class="t-h3" style="margin-top:10px">The sheet</h3><p class="t-sm t-muted" style="margin-top:8px">Five working days later a contact sheet arrives in the post. You ring to say which two frames to print.</p></article>
  </div>
</section>

<section class="section-sm container">
  <blockquote class="quote"><p>“A face that has been lit from four sides is a diagram. One window is enough to show what a person is actually like.”</p><footer><span class="t-label">— Ines Varga</span></footer></blockquote>
</section>

<section class="section container" id="book" style="max-width:44rem">
  <div class="section-head"><p class="t-label">Dates</p><h2 class="t-h2">ask for a sitting</h2><p class="t-lede" style="margin:12px auto 0;max-width:42ch">Sittings run Tuesday to Saturday, 10:00 and 15:00. Two a day, and one day a week kept free for rewrites.</p></div>
  <form id="portrait-form" class="card" novalidate>
    <div class="field"><label class="field__label" for="iv-name">Your name <span class="req">*</span></label><input class="input" id="iv-name" name="name" autocomplete="name" required></div>
    <div class="field"><label class="field__label" for="iv-email">Email <span class="req">*</span></label><input class="input" id="iv-email" name="email" type="email" autocomplete="email" required></div>
    <div class="field"><label class="field__label" for="iv-kind">Which sitting</label><select class="select" id="iv-kind" name="kind"><option>The portrait · €280</option><option>The family sitting · €340</option><option>Author portrait · €420</option></select></div>
    <div class="field"><label class="field__label" for="iv-date">A date you would prefer</label><input class="input" id="iv-date" name="date" type="date"><p class="field__hint">We will confirm or offer the nearest free date.</p></div>
    <div class="btn-row"><button class="btn btn--primary" type="submit">Ask for the date</button></div>
    <p class="t-xs t-muted" id="iv-status" role="status" aria-live="polite" style="margin-top:12px">Replies go out on Monday and Thursday mornings.</p>
  </form>
</section>

<section class="section container" style="max-width:48rem">
  <details class="acc"><summary>Can I bring someone with me?</summary><div class="acc__body"><p>One person may come up to the studio and sit by the door. It helps some people; it does not help everyone.</p></div></details>
  <details class="acc"><summary>Will you retouch the photographs?</summary><div class="acc__body"><p>No. Spots and scratches on the negative are dealt with; faces are not. If a frame needs that much work, we make another.</p></div></details>
  <details class="acc"><summary>How long do the files stay?</summary><div class="acc__body"><p>The negatives are kept in the studio for ten years and the scans for two. After that a re-scan costs €60.</p></div></details>
</section>

<section class="green-band"><div class="container" style="text-align:center">
  <p class="luxe-label">Ines Varga</p>
  <h2 class="t-h2">the winter light is the best of the year.</h2>
  <p class="t-muted" style="max-width:42ch;margin:12px auto 0">From November the north window does the whole job. Sittings for January are open now.</p>
  <div class="ctas" style="justify-content:center;margin-top:26px"><a class="btn btn--primary" href="#book">Ask for a date</a></div>
</div></section>
</main>

<footer class="footer"><div class="container">
  <div class="footer__grid">
    <div><a class="nav__brand" href="portrait-photographer-sittings.html">Ines Varga<b>.</b></a><p class="t-sm t-muted" style="margin-top:12px;max-width:30ch">Portrait studio, Príncipe Real, Lisbon. One room, one window, one lens.</p></div>
    <div><p class="footer__title">The studio</p><ul class="footer__links"><li><a href="#sittings">Sittings</a></li><li><a href="#room">The room</a></li><li><a href="#prints">Prints</a></li></ul></div>
    <div><p class="footer__title">Visit</p><ul class="footer__links"><li>Rua da Escola Politécnica 62, second floor</li><li>Tuesday to Saturday, 10–18</li></ul></div>
    <div><p class="footer__title">Contact</p><ul class="footer__links"><li><a href="mailto:studio@inesvarga.test">studio@inesvarga.test</a></li><li><a href="#book">Ask for a date</a></li></ul></div>
  </div>
  <div class="footer__legal"><span>© 2027 Ines Varga · sample page built with the luxe skill</span><span>Terms · Privacy</span></div>
</div></footer>

<script>
(function () {
  var form = document.getElementById('portrait-form');
  var status = document.getElementById('iv-status');
  if (!form || !status) return;
  form.addEventListener('submit', function (event) {
    event.preventDefault();
    var name = form.elements.name.value.trim();
    var email = form.elements.email.value.trim();
    var date = form.elements.date.value;
    if (!name || email.indexOf('@') < 1) {
      status.textContent = 'Please add a name and an email so the studio can reply.';
      if (!name) { form.elements.name.focus(); } else { form.elements.email.focus(); }
      return;
    }
    if (date) {
      var chosen = new Date(date + 'T10:00:00');
      var day = chosen.getDay();
      if (day === 0 || day === 1) {
        status.textContent = 'The studio is closed on Sundays and Mondays. Try Tuesday to Saturday.';
        form.elements.date.focus();
        return;
      }
    }
    status.textContent = 'Thank you, ' + name.split(' ')[0] + '.' + (date ? ' We have your preferred date and will confirm by email.' : ' We will write back with the nearest free dates.');
    form.reset();
  });
})();
</script>
</body>
</html>
```

---

### 6. `bath-house-treatments.html` — Laurel House Baths

Save to `examples/extra/bath-house-treatments.html`:

```html
<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Laurel House · thermal bath house, Harrogate</title>
<meta name="description" content="Three pools and a stone bench in a house built for the waters in 1891. Warm water, cold plunge, ninety-minute sequence, no music.">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@500&family=Cormorant+Garamond:ital,wght@0,400;0,500;1,400&display=swap">
<link rel="stylesheet" href="../../references/tokens.css">
<link rel="stylesheet" href="../../references/components.css">
<style>
.temp-row{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:24px;border-top:1px solid var(--line);border-bottom:1px solid var(--line);padding:22px 0;text-align:center}
.temp-row b{display:block;font-family:var(--font-display);font-size:2.4rem;line-height:1}
.temp-row span{display:block;font-size:var(--fs-xs);color:var(--muted);margin-top:6px}
.laurel{max-width:96px;margin:0 auto;color:var(--accent)}
.laurel svg{display:block;width:100%;height:auto}
@media (max-width:640px){.temp-row{grid-template-columns:1fr;gap:14px}}
</style>
</head>
<body>
<a class="skip-link" href="#main">Skip to content</a>
<header class="nav"><div class="nav__inner container">
  <a class="nav__brand" href="bath-house-treatments.html">Laurel House<b>.</b></a>
  <nav class="nav__links" aria-label="Primary"><a href="#sequence">The sequence</a><a href="#treatments">Treatments</a><a href="#hours">Hours</a><a href="#book">Book</a></nav>
  <div class="nav__cta"><a class="btn btn--primary btn--sm" href="#book">Book a session</a></div>
</div></header>

<main id="main">
<section class="container"><div class="luxe-head" style="padding:64px 0 28px">
  <p class="luxe-label">Laurel House · Harrogate, North Yorkshire</p>
  <div class="ornament" aria-hidden="true"><i></i></div>
  <h1 style="font-size:clamp(2.2rem,5.2vw,3.9rem);line-height:1.06;margin:0 auto;max-width:18ch">warm water, cold water, an hour between.</h1>
  <p class="t-lede" style="margin:16px auto 0;max-width:46ch">A bath house built for the waters in 1891 and run as a bath house ever since. No music, no candles, no talking in the pool room.</p>
  <div class="ctas"><a class="btn btn--primary" href="#book">Book a session</a><a class="btn btn--secondary" href="#treatments">Read the treatments</a></div>
  <div class="atelier-grid" style="margin-top:44px"><div><b>90 min</b><span>the standard session</span></div><div><b>3</b><span>pools, two temperatures</span></div><div><b>1891</b><span>the house was built</span></div></div>
</div></section>

<section class="section-sm container" aria-label="House mark">
  <div class="laurel"><svg viewBox="0 0 100 60" role="img" aria-label="A laurel branch over a water line"><path d="M20 40 q30 -26 60 0" fill="none" stroke="currentColor"/><path d="M38 26 q4 -9 10 -10 M50 22 q4 -9 10 -10 M62 26 q4 -9 10 -10" fill="none" stroke="currentColor"/><line x1="14" y1="46" x2="86" y2="46" stroke="currentColor"/></svg></div>
  <p class="t-sm t-muted center" style="margin:14px auto 0;max-width:44ch">The water is drawn from the spring under the courtyard and held at three temperatures through the day.</p>
</section>

<section class="section container" id="sequence">
  <div class="section-head"><p class="t-label">The sequence</p><h2 class="t-h2">how the ninety minutes goes</h2></div>
  <div class="temp-row">
    <div><b>36°</b><span>the warm pool, twelve metres</span></div>
    <div><b>40°</b><span>the stone bath, eight seats</span></div>
    <div><b>18°</b><span>the plunge, forty seconds</span></div>
  </div>
  <ol class="steps grid grid-4" style="margin-top:36px">
    <li><b>0–20 min</b>Warm pool. Float or walk, as slowly as you like. The room is silent and the clock is on the wall.</li>
    <li><b>20–35 min</b>The stone bath. Eight seats, forty degrees, a jug of cold water for the back of the neck.</li>
    <li><b>35–45 min</b>Plunge and rest on the stone bench until the pulse settles. The attendants will tell you when you have had enough.</li>
    <li><b>45–90 min</b>The day bed hall, with a blanket and tea. This part is the one people cut short and should not.</li>
  </ol>
</section>

<section class="section-sm container" id="treatments">
  <div class="table-wrap card"><table class="table luxe-table">
    <caption>All treatments include the pool session. Bookings are for two hours on the premises.</caption>
    <thead><tr><th scope="col">Treatment</th><th scope="col">What is done</th><th scope="col" class="num">Minutes</th><th scope="col" class="num">Price</th></tr></thead>
    <tbody>
      <tr><td><strong>The session</strong><br><span class="t-xs t-muted">pools and day bed, unattended</span></td><td>Full sequence, no treatment</td><td class="num mono">90</td><td class="num mono">£38</td></tr>
      <tr><td><strong>Salt scrub</strong><br><span class="t-xs t-muted">before the warm pool</span></td><td>Coarse salt, olive oil, rinsed</td><td class="num mono">20</td><td class="num mono">£22</td></tr>
      <tr><td><strong>Laurel compress</strong><br><span class="t-xs t-muted">after the plunge</span></td><td>Hot cloth, bay and rosemary</td><td class="num mono">25</td><td class="num mono">£26</td></tr>
      <tr><td><strong>Deep massage</strong><br><span class="t-xs t-muted">one practitioner, one hour</span></td><td>Back, shoulders and legs</td><td class="num mono">60</td><td class="num mono">£74</td></tr>
      <tr><td><strong>Poultice</strong><br><span class="t-xs t-muted">for joints that ache</span></td><td>Warm mustard poultice, knees or back</td><td class="num mono">30</td><td class="num mono">£34</td></tr>
      <tr><td><strong>The full morning</strong><br><span class="t-xs t-muted">session, scrub and massage</span></td><td>Everything, in the right order</td><td class="num mono">180</td><td class="num mono">£118</td></tr>
    </tbody>
  </table></div>
</section>

<section class="section container" id="hours">
  <div class="grid grid-2" style="gap:36px;align-items:start">
    <div>
      <p class="t-label">Hours</p>
      <h2 class="t-h2">open every day but Monday</h2>
      <p class="t-sm t-muted" style="margin-top:10px">Sessions start on the half hour and there are only thirty-two places in the building, so the pool room never feels full.</p>
      <p class="t-sm t-muted" style="margin-top:10px">The last entry is two hours before closing. Tuesday and Thursday mornings are kept quiet for older guests.</p>
      <div class="table-wrap" style="margin-top:16px"><table class="table table--compact">
        <thead><tr><th scope="col">Day</th><th scope="col">Opens</th><th scope="col">Last entry</th></tr></thead>
        <tbody>
          <tr><td>Tuesday – Friday</td><td class="mono">07:00</td><td class="mono">19:00</td></tr>
          <tr><td>Saturday</td><td class="mono">08:00</td><td class="mono">20:00</td></tr>
          <tr><td>Sunday</td><td class="mono">08:00</td><td class="mono">16:00</td></tr>
          <tr><td>Monday</td><td>closed</td><td>—</td></tr>
        </tbody>
      </table></div>
    </div>
    <div class="facts" style="grid-template-columns:1fr 1fr">
      <div class="fact"><b>32</b><span>places in the building</span></div>
      <div class="fact"><b>£38</b><span>the session</span></div>
      <div class="fact"><b>6</b><span>treatments on the list</span></div>
      <div class="fact"><b>0</b><span>music played</span></div>
    </div>
  </div>
</section>

<section class="section-sm container">
  <blockquote class="quote"><p>“People come for the hot water and stay for the bench afterwards. We have never been able to charge properly for the bench, so we include it.”</p><footer><span class="t-label">— Margaret Hollis, keeper of the house</span></footer></blockquote>
</section>

<section class="section container" id="book" style="max-width:42rem">
  <div class="section-head"><p class="t-label">Bookings</p><h2 class="t-h2">choose a treatment and a time</h2><p class="t-lede" style="margin:12px auto 0;max-width:40ch">Pay at the desk when you come. We hold the place for fifteen minutes past the hour.</p></div>
  <form id="bath-form" class="card" novalidate>
    <div class="field"><label class="field__label" for="lh-name">Your name <span class="req">*</span></label><input class="input" id="lh-name" name="name" autocomplete="name" required></div>
    <div class="field"><label class="field__label" for="lh-email">Email <span class="req">*</span></label><input class="input" id="lh-email" name="email" type="email" autocomplete="email" required></div>
    <div class="field"><label class="field__label" for="lh-treatment">Treatment</label><select class="select" id="lh-treatment" name="treatment"><option data-price="38">The session · £38</option><option data-price="60">Session with salt scrub · £60</option><option data-price="64">Session with laurel compress · £64</option><option data-price="112">Session with deep massage · £112</option><option data-price="72">Session with poultice · £72</option><option data-price="118">The full morning · £118</option></select></div>
    <div class="field-row">
      <div class="field"><label class="field__label" for="lh-date">Day</label><input class="input" id="lh-date" name="day" type="date"></div>
      <div class="field"><label class="field__label" for="lh-time">Time</label><select class="select" id="lh-time" name="time"><option>07:30</option><option>09:00</option><option>10:30</option><option>12:00</option><option>14:00</option><option>15:30</option><option>17:00</option><option>18:30</option></select></div>
    </div>
    <div class="btn-row" style="align-items:center"><button class="btn btn--primary" type="submit">Hold a place</button><span class="t-sm t-muted" id="lh-total" aria-live="polite">Total at the desk: £38</span></div>
    <p class="t-xs t-muted" id="lh-status" role="status" aria-live="polite" style="margin-top:12px">We confirm by email within the day; the desk rings back if the hour is full.</p>
  </form>
</section>

<section class="section container" style="max-width:48rem">
  <details class="acc"><summary>What should I bring?</summary><div class="acc__body"><p>A towel and a swimming costume, if you would rather. The house supplies towels and cotton gowns for £4.</p></div></details>
  <details class="acc"><summary>Is the plunge really forty seconds?</summary><div class="acc__body"><p>Forty seconds is the advice, not the rule. An attendant is in the room and will wave you out before you need to decide.</p></div></details>
  <details class="acc"><summary>Can children come?</summary><div class="acc__body"><p>Over sixteens only. The water is too warm and the building too quiet for younger children.</p></div></details>
</section>

<section class="green-band"><div class="container" style="text-align:center">
  <p class="luxe-label">Laurel House</p>
  <h2 class="t-h2">the water is drawn every morning at six.</h2>
  <p class="t-muted" style="max-width:42ch;margin:12px auto 0">Come for the morning session and the building will still be quiet. Tuesday and Thursday are the older guests' days.</p>
  <div class="ctas" style="justify-content:center;margin-top:26px"><a class="btn btn--primary" href="#book">Book a session</a></div>
</div></section>
</main>

<footer class="footer"><div class="container">
  <div class="footer__grid">
    <div><a class="nav__brand" href="bath-house-treatments.html">Laurel House<b>.</b></a><p class="t-sm t-muted" style="margin-top:12px;max-width:30ch">A thermal bath house in Harrogate, built for the waters in 1891 and still drawing them.</p></div>
    <div><p class="footer__title">The house</p><ul class="footer__links"><li><a href="#sequence">The sequence</a></li><li><a href="#treatments">Treatments</a></li><li><a href="#hours">Hours</a></li></ul></div>
    <div><p class="footer__title">Visit</p><ul class="footer__links"><li>4 Crescent Gardens, Harrogate</li><li>Tuesday to Sunday, closed Monday</li></ul></div>
    <div><p class="footer__title">Contact</p><ul class="footer__links"><li><a href="mailto:desk@laurelhouse.test">desk@laurelhouse.test</a></li><li><a href="#book">Book a session</a></li></ul></div>
  </div>
  <div class="footer__legal"><span>© 2027 Laurel House · sample page built with the luxe skill</span><span>Terms · Privacy</span></div>
</div></footer>

<script>
(function () {
  var form = document.getElementById('bath-form');
  var select = document.getElementById('lh-treatment');
  var total = document.getElementById('lh-total');
  var status = document.getElementById('lh-status');
  if (!form || !select || !total || !status) return;
  function refresh() {
    var option = select.options[select.selectedIndex];
    if (option && option.getAttribute('data-price')) {
      total.textContent = 'Total at the desk: £' + option.getAttribute('data-price');
    }
  }
  select.addEventListener('change', refresh);
  refresh();
  form.addEventListener('submit', function (event) {
    event.preventDefault();
    var name = form.elements.name.value.trim();
    var email = form.elements.email.value.trim();
    var day = form.elements.day.value;
    if (!name || email.indexOf('@') < 1) {
      status.textContent = 'A name and an email are needed to hold the place.';
      if (!name) { form.elements.name.focus(); } else { form.elements.email.focus(); }
      return;
    }
    if (day) {
      var weekday = new Date(day + 'T09:00:00').getDay();
      if (weekday === 1) {
        status.textContent = 'The house is closed on Mondays. Please pick another day.';
        form.elements.day.focus();
        return;
      }
    }
    status.textContent = 'Held for ' + name.split(' ')[0] + ' at ' + form.elements.time.value + '. The desk will confirm by email.';
    form.reset();
    refresh();
  });
})();
</script>
</body>
</html>
```

---

### 7. `watchmaker-servicing.html` — Beaumont Frères

Save to `examples/extra/watchmaker-servicing.html`:

```html
<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Beaumont Frères · watch servicing, Rue du Rhône, Geneva</title>
<meta name="description" content="Mechanical watch servicing by one watchmaker at a bench, strip to timing machine. Eight weeks, fixed price quoted before the case is opened.">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@500&family=Cormorant+Garamond:ital,wght@0,400;0,500;1,400&display=swap">
<link rel="stylesheet" href="../../references/tokens.css">
<link rel="stylesheet" href="../../references/components.css">
<style>
.bench-figure{margin:0;border:1px solid var(--line);background:var(--surface);padding:22px}
.bench-figure svg{display:block;width:100%;height:auto;color:var(--accent)}
.wheel-spin{transform-origin:center;animation:wheelTurn 36s linear infinite}
@keyframes wheelTurn{to{transform:rotate(360deg)}}
@media (prefers-reduced-motion:reduce){.wheel-spin{animation:none;transform:none}}
</style>
</head>
<body>
<a class="skip-link" href="#main">Skip to content</a>
<header class="nav"><div class="nav__inner container">
  <a class="nav__brand" href="watchmaker-servicing.html">Beaumont Frères<b>.</b></a>
  <nav class="nav__links" aria-label="Primary"><a href="#tiers">Servicing</a><a href="#prices">Prices</a><a href="#bench">The bench</a><a href="#intake">Send a watch</a></nav>
  <div class="nav__cta"><a class="btn btn--primary btn--sm" href="#intake">Request an estimate</a></div>
</div></header>

<main id="main">
<section class="container"><div class="luxe-head" style="padding:64px 0 28px">
  <p class="luxe-label">Beaumont Frères · Rue du Rhône 28, Geneva</p>
  <div class="ornament" aria-hidden="true"><i></i></div>
  <h1 style="font-size:clamp(2.2rem,5.2vw,3.9rem);line-height:1.06;margin:0 auto;max-width:18ch">a movement is serviced by the hand that winds it.</h1>
  <p class="t-lede" style="margin:16px auto 0;max-width:46ch">One watchmaker to a watch, from the first screw out of the bridge to the last night on the timing machine. Eight weeks, price fixed before the caseback comes off.</p>
  <div class="ctas"><a class="btn btn--primary" href="#intake">Request an estimate</a><a class="btn btn--secondary" href="#prices">Read the prices</a></div>
  <div class="atelier-grid" style="margin-top:44px"><div><b>8 wks</b><span>the usual turnaround</span></div><div><b>1</b><span>watchmaker per watch</span></div><div><b>1962</b><span>the bench was set up</span></div></div>
</div></section>

<section class="section container" id="tiers">
  <div class="section-head"><p class="t-label">Servicing</p><h2 class="t-h2">three levels, no surprises</h2><p class="t-lede" style="margin:12px auto 0;max-width:44ch">If the watch needs more than the level you chose, we telephone before doing the work.</p></div>
  <div class="grid grid-3">
    <article class="card"><p class="luxe-label">Level one</p><h3 class="t-h3" style="margin-top:10px">Clean and regulate</h3><p class="t-sm t-muted" style="margin-top:8px">For a watch that runs but has drifted. Movement cleaned in the basket, oiled, timed on the machine, caseback gasket renewed.</p><div class="ornament" aria-hidden="true" style="margin:14px 0"><i></i></div><p class="t-sm"><strong>CHF 480</strong> · 3 weeks</p></article>
    <article class="card"><p class="luxe-label">Level two</p><h3 class="t-h3" style="margin-top:10px">Full service</h3><p class="t-sm t-muted" style="margin-top:8px">The movement comes apart to the last wheel, worn parts replaced from stock, the case refinished by hand and the watch worn on the test arm for ten days.</p><div class="ornament" aria-hidden="true" style="margin:14px 0"><i></i></div><p class="t-sm"><strong>CHF 780</strong> · 8 weeks</p></article>
    <article class="card"><p class="luxe-label">Level three</p><h3 class="t-h3" style="margin-top:10px">Restoration</h3><p class="t-sm t-muted" style="margin-top:8px">For a watch that stopped years ago. Balance staff made if it must be, dial cleaned, hands relumed to the original tone only where the old lume has failed.</p><div class="ornament" aria-hidden="true" style="margin:14px 0"><i></i></div><p class="t-sm"><strong>from CHF 1,450</strong> · 12 weeks</p></article>
  </div>
</section>

<section class="section-sm container" id="prices">
  <div class="table-wrap card"><table class="table luxe-table">
    <caption>All prices in Swiss francs, quoted with the watch on the bench. Parts are listed separately and the old ones are returned.</caption>
    <thead><tr><th scope="col">Work</th><th scope="col">What it covers</th><th scope="col" class="num">Days</th><th scope="col" class="num">CHF</th></tr></thead>
    <tbody>
      <tr><td><strong>Clean and regulate</strong></td><td>Movement, oil, timing, gasket</td><td class="num mono">21</td><td class="num mono">480</td></tr>
      <tr><td><strong>Full service, three-hand</strong></td><td>Complete strip, worn parts, case finish</td><td class="num mono">56</td><td class="num mono">780</td></tr>
      <tr><td><strong>Full service, chronograph</strong></td><td>As above, with column wheel and pushers</td><td class="num mono">70</td><td class="num mono">980</td></tr>
      <tr><td><strong>Water resistance test</strong></td><td>Pressure test to 5 bar, new seals</td><td class="num mono">2</td><td class="num mono">140</td></tr>
      <tr><td><strong>Crystal, sapphire or acrylic</strong></td><td>Supplied and fitted to the reference</td><td class="num mono">5</td><td class="num mono">190</td></tr>
      <tr><td><strong>Hand-made leather strap</strong></td><td>Measured between the lugs, stitched by hand</td><td class="num mono">10</td><td class="num mono">220</td></tr>
    </tbody>
  </table></div>
</section>

<section class="section container" id="bench">
  <div class="grid grid-2" style="gap:36px;align-items:center">
    <figure class="bench-figure">
      <svg viewBox="0 0 300 300" role="img" aria-label="A watch movement drawn as three concentric rings with a balance wheel that turns slowly">
        <circle cx="150" cy="150" r="112" fill="none" stroke="currentColor"/>
        <circle cx="150" cy="150" r="86" fill="none" stroke="currentColor" stroke-dasharray="3 5"/>
        <circle class="wheel-spin" cx="150" cy="150" r="54" fill="none" stroke="currentColor"/>
        <line x1="150" y1="96" x2="150" y2="204" stroke="currentColor"/>
        <line x1="96" y1="150" x2="204" y2="150" stroke="currentColor"/>
        <circle cx="150" cy="150" r="6" fill="currentColor"/>
        <line x1="150" y1="38" x2="150" y2="14" stroke="currentColor"/>
        <circle cx="150" cy="10" r="4" fill="none" stroke="currentColor"/>
      </svg>
      <figcaption class="t-xs t-muted" style="margin-top:12px">Calibre 27-11, drawn at the bench: 18,000 beats an hour, 45-hour reserve.</figcaption>
    </figure>
    <div>
      <p class="t-label">The bench</p>
      <h2 class="t-h2">eight weeks, described</h2>
      <p class="t-sm t-muted" style="margin-top:10px">Week one: the watch is photographed, the serial recorded and the fault written down in the intake book before anything is touched.</p>
      <p class="t-sm t-muted" style="margin-top:10px">Weeks two to four: the movement comes apart into the basket and is cleaned through three baths. Every wheel is checked under the loupe for wear at the pivots.</p>
      <p class="t-sm t-muted" style="margin-top:10px">Weeks five to seven: assembly, oiling at nine points, regulation in six positions. The watch goes onto the test arm, which moves it as a wrist would.</p>
      <p class="t-sm t-muted" style="margin-top:10px">Week eight: the case is refinished with a hand stone, the dial and hands refitted, and the watch checked again on the machine before it is boxed.</p>
    </div>
  </div>
</section>

<section class="section-sm container">
  <ol class="steps grid grid-3">
    <li><b>Intake</b>Send the watch, the reference and a note of what it is doing. We ring within two days with a price.</li>
    <li><b>Work</b>One watchmaker, one bench, one tray with the screws kept in order. You can ask for a photograph at the halfway point.</li>
    <li><b>Return</b>Watch, old parts and a two-year guarantee, in a box with the timing printout.</li>
  </ol>
</section>

<section class="section-sm container">
  <blockquote class="quote"><p>“A watch does not need to be made new. It needs to be made honest again — running as the maker intended, with its years left visible.”</p><footer><span class="t-label">— Henri Beaumont, watchmaker</span></footer></blockquote>
</section>

<section class="section container" id="intake" style="max-width:42rem">
  <div class="section-head"><p class="t-label">Intake</p><h2 class="t-h2">request an estimate</h2><p class="t-lede" style="margin:12px auto 0;max-width:40ch">Tell us the reference and the fault. The estimate is free and holds for sixty days.</p></div>
  <form id="watch-form" class="card" novalidate>
    <div class="field"><label class="field__label" for="bf-name">Your name <span class="req">*</span></label><input class="input" id="bf-name" name="name" autocomplete="name" required></div>
    <div class="field"><label class="field__label" for="bf-email">Email <span class="req">*</span></label><input class="input" id="bf-email" name="email" type="email" autocomplete="email" required></div>
    <div class="field"><label class="field__label" for="bf-ref">Watch reference or serial</label><input class="input" id="bf-ref" name="reference" placeholder="e.g. Calibre 27-11, no. 41892"></div>
    <div class="field"><label class="field__label" for="bf-fault">What is it doing?</label><textarea class="textarea" id="bf-fault" name="fault" rows="3" placeholder="loses four minutes a day, stops overnight"></textarea></div>
    <div class="btn-row"><button class="btn btn--primary" type="submit">Send for an estimate</button></div>
    <p class="t-xs t-muted" id="bf-status" role="status" aria-live="polite" style="margin-top:12px">The bench replies within two working days, in French or English.</p>
  </form>
</section>

<section class="section container" style="max-width:48rem">
  <details class="acc"><summary>Do you service quartz watches?</summary><div class="acc__body"><p>No. The bench takes mechanical movements only, hand-wound or automatic.</p></div></details>
  <details class="acc"><summary>Is the case refinished without asking?</summary><div class="acc__body"><p>Only as part of a full service or restoration, and always by hand. If you would rather keep every scratch, say so at intake and the price drops by CHF 120.</p></div></details>
  <details class="acc"><summary>What happens to the old parts?</summary><div class="acc__body"><p>They are returned in a small envelope marked with the work number. Nothing is thrown away without your consent.</p></div></details>
</section>

<section class="green-band"><div class="container" style="text-align:center">
  <p class="luxe-label">Beaumont Frères</p>
  <h2 class="t-h2">the trays are full until March.</h2>
  <p class="t-muted" style="max-width:42ch;margin:12px auto 0">Estimates are still answered through the winter. Watches arriving now are booked onto the spring bench.</p>
  <div class="ctas" style="justify-content:center;margin-top:26px"><a class="btn btn--primary" href="#intake">Request an estimate</a></div>
</div></section>
</main>

<footer class="footer"><div class="container">
  <div class="footer__grid">
    <div><a class="nav__brand" href="watchmaker-servicing.html">Beaumont Frères<b>.</b></a><p class="t-sm t-muted" style="margin-top:12px;max-width:30ch">Watch servicing and restoration on Rue du Rhône, Geneva, since 1962.</p></div>
    <div><p class="footer__title">The bench</p><ul class="footer__links"><li><a href="#tiers">Servicing levels</a></li><li><a href="#prices">Prices</a></li><li><a href="#bench">How it is done</a></li></ul></div>
    <div><p class="footer__title">Visit</p><ul class="footer__links"><li>Rue du Rhône 28, 1204 Geneva</li><li>Tuesday to Friday, 9–6 · by appointment</li></ul></div>
    <div><p class="footer__title">Contact</p><ul class="footer__links"><li><a href="mailto:bench@beaumontfreres.test">bench@beaumontfreres.test</a></li><li><a href="#intake">Request an estimate</a></li></ul></div>
  </div>
  <div class="footer__legal"><span>© 2027 Beaumont Frères · sample page built with the luxe skill</span><span>Terms · Privacy</span></div>
</div></footer>

<script>
(function () {
  var form = document.getElementById('watch-form');
  var status = document.getElementById('bf-status');
  if (!form || !status) return;
  form.addEventListener('submit', function (event) {
    event.preventDefault();
    var name = form.elements.name.value.trim();
    var email = form.elements.email.value.trim();
    var fault = form.elements.fault.value.trim();
    if (!name || email.indexOf('@') < 1) {
      status.textContent = 'Please give a name and an email for the estimate.';
      if (!name) { form.elements.name.focus(); } else { form.elements.email.focus(); }
      return;
    }
    if (!fault) {
      status.textContent = 'One line about what the watch is doing helps us price it before it travels.';
      form.elements.fault.focus();
      return;
    }
    status.textContent = 'Received, ' + name.split(' ')[0] + '. The bench will answer within two working days.';
    form.reset();
  });
})();
</script>
</body>
</html>
```

---

### 8. `florist-weddings.html` — Verdant & Vine

Save to `examples/extra/florist-weddings.html`:

```html
<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Verdant &amp; Vine · wedding flowers, Somerset</title>
<meta name="description" content="Cut from two acres in Somerset the day before. Three sizes of wedding work, a fixed price, and nothing flown in.">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@500&family=Cormorant+Garamond:ital,wght@0,400;0,500;1,400&display=swap">
<link rel="stylesheet" href="../../references/tokens.css">
<link rel="stylesheet" href="../../references/components.css">
<style>
.branch{max-width:110px;margin:0 auto;color:var(--accent)}
.branch svg{display:block;width:100%;height:auto}
.season-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:20px}
.season-grid div{border-top:1px solid var(--line);padding-top:12px}
.season-grid b{display:block;font-family:var(--font-display);font-size:1.3rem;font-weight:500;margin-bottom:4px}
.season-grid span{font-size:var(--fs-xs);color:var(--muted)}
@media (max-width:720px){.season-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}
</style>
</head>
<body>
<a class="skip-link" href="#main">Skip to content</a>
<header class="nav"><div class="nav__inner container">
  <a class="nav__brand" href="florist-weddings.html">Verdant &amp; Vine<b>.</b></a>
  <nav class="nav__links" aria-label="Primary"><a href="#packages">Packages</a><a href="#seasons">Seasons</a><a href="#method">How we cut</a><a href="#enquire">Enquire</a></nav>
  <div class="nav__cta"><a class="btn btn--primary btn--sm" href="#enquire">Ask about a date</a></div>
</div></header>

<main id="main">
<section class="container"><div class="luxe-head" style="padding:64px 0 28px">
  <p class="luxe-label">Verdant &amp; Vine · two acres near Bruton, Somerset</p>
  <div class="ornament" aria-hidden="true"><i></i></div>
  <h1 style="font-size:clamp(2.2rem,5.2vw,3.9rem);line-height:1.06;margin:0 auto;max-width:18ch">cut in the morning, carried by lunchtime.</h1>
  <p class="t-lede" style="margin:16px auto 0;max-width:46ch">Wedding flowers grown here and cut the day before, in whatever the week offers. No roses flown in from anywhere.</p>
  <div class="ctas"><a class="btn btn--primary" href="#enquire">Ask about a date</a><a class="btn btn--secondary" href="#packages">See the packages</a></div>
  <div class="atelier-grid" style="margin-top:44px"><div><b>2 acres</b><span>grown outside, no glass</span></div><div><b>18 dates</b><span>taken in a year</span></div><div><b>1 day</b><span>from cut to table</span></div></div>
</div></section>

<section class="section-sm container" aria-label="Branch mark">
  <div class="branch"><svg viewBox="0 0 100 60" role="img" aria-label="A single stem with three leaves"><path d="M50 56 V14" fill="none" stroke="currentColor"/><path d="M50 34 q-16 -4 -20 -16 q14 0 20 16" fill="none" stroke="currentColor"/><path d="M50 42 q16 -4 20 -16 q-14 0 -20 16" fill="none" stroke="currentColor"/><circle cx="50" cy="10" r="4" fill="none" stroke="currentColor"/></svg></div>
  <p class="t-sm t-muted center" style="margin:14px auto 0;max-width:44ch">Sweet peas, cosmos, dahlias and a long hedge of honeysuckle that flowers exactly when it likes.</p>
</section>

<section class="section container" id="packages">
  <div class="section-head"><p class="t-label">Packages</p><h2 class="t-h2">three sizes of wedding work</h2><p class="t-lede" style="margin:12px auto 0;max-width:44ch">Each is a fixed price for the flowers and our time. If the field gives less than we hoped, we tell you a fortnight before.</p></div>
  <div class="pricing grid grid-3">
    <article class="plan"><div class="plan__name">Table flowers</div><div class="plan__price">£650</div><p class="t-sm t-muted" style="margin-top:6px">eight jam jars and a posy to throw</p><ul class="plan__list"><li>Eight table jars, mixed stems</li><li>One bride's posy, hand tied</li><li>Delivered to the venue by 9am</li></ul><a class="btn btn--secondary btn--block" href="#enquire">Ask about a date</a></article>
    <article class="plan plan--featured"><div class="plan__name">The arch and the aisle</div><div class="plan__price">£1,400</div><p class="t-sm t-muted" style="margin-top:6px">for a church door or a barn</p><ul class="plan__list"><li>One arch on a wooden frame</li><li>Sixteen table jars</li><li>Posies for four, buttonholes for six</li></ul><a class="btn btn--primary btn--block" href="#enquire">Ask about a date</a></article>
    <article class="plan"><div class="plan__name">The whole day</div><div class="plan__price">£2,600</div><p class="t-sm t-muted" style="margin-top:6px">we set the tables ourselves</p><ul class="plan__list"><li>Arch, aisle, mantels and tables</li><li>Two of us on site from 7am</li><li>Everything cleared the next morning</li></ul><a class="btn btn--secondary btn--block" href="#enquire">Ask about a date</a></article>
  </div>
</section>

<section class="section-sm container" id="seasons">
  <div class="section-head"><p class="t-label">Seasons</p><h2 class="t-h2">what the field gives, month by month</h2></div>
  <div class="season-grid">
    <div><b>April</b><span>tulips, wallflowers, a few early ranunculus</span></div>
    <div><b>May</b><span>sweet peas, bearded iris, the first roses</span></div>
    <div><b>June</b><span>peonies, cornflowers, the honeysuckle hedge</span></div>
    <div><b>July</b><span>sweet peas again, nigella, larkspur</span></div>
    <div><b>August</b><span>dahlias begin, cosmos, amaranth</span></div>
    <div><b>September</b><span>dahlias at their best, grasses, seedheads</span></div>
    <div><b>October</b><span>the last dahlias, hips, branches</span></div>
    <div><b>Winter</b><span>branches, ivy, dried heads only</span></div>
  </div>
  <p class="t-xs t-muted center" style="margin-top:18px">We do not take a date in January or February: there is nothing honest to cut.</p>
</section>

<section class="section container" id="method">
  <div class="grid grid-2" style="gap:36px;align-items:start">
    <div>
      <p class="t-label">How we cut</p>
      <h2 class="t-h2">the evening before, in the field</h2>
      <p class="t-sm t-muted" style="margin-top:10px">Stems are cut into water buckets at dusk and stood in the barn overnight. In the morning we condition them, which is a slower word for trimming, and arrange in the cool of the same barn.</p>
      <p class="t-sm t-muted" style="margin-top:10px">Because everything is in water within the hour of cutting, the flowers reach the venue with their stems still stiff and the scent still on them.</p>
      <p class="t-sm t-muted" style="margin-top:10px">Any flowers left over go to the village hall on the Monday morning. Nothing is thrown on the bonfire the same week.</p>
    </div>
    <div class="facts" style="grid-template-columns:1fr 1fr">
      <div class="fact"><b>18</b><span>wedding dates a year</span></div>
      <div class="fact"><b>1 day</b><span>from cut to table</span></div>
      <div class="fact"><b>0</b><span>flowers flown in</span></div>
      <div class="fact"><b>40</b><span>miles we travel</span></div>
    </div>
  </div>
</section>

<section class="section-sm container">
  <blockquote class="quote"><p>“A wedding does not need roses in December. It needs whatever the week has, arranged properly by someone who grew it.”</p><footer><span class="t-label">— Dora Vine, grower</span></footer></blockquote>
</section>

<section class="section container" id="enquire" style="max-width:44rem">
  <div class="section-head"><p class="t-label">Dates</p><h2 class="t-h2">ask about yours</h2><p class="t-lede" style="margin:12px auto 0;max-width:42ch">Tell us the date and the place. If the date is taken we say so, and name the two nearest weekends we have left.</p></div>
  <form id="florist-form" class="card" novalidate>
    <div class="field"><label class="field__label" for="vv-name">Your name <span class="req">*</span></label><input class="input" id="vv-name" name="name" autocomplete="name" required></div>
    <div class="field"><label class="field__label" for="vv-email">Email <span class="req">*</span></label><input class="input" id="vv-email" name="email" type="email" autocomplete="email" required></div>
    <div class="field-row">
      <div class="field"><label class="field__label" for="vv-date">Wedding date</label><input class="input" id="vv-date" name="date" type="date"></div>
      <div class="field"><label class="field__label" for="vv-size">Which size</label><select class="select" id="vv-size" name="size"><option>Table flowers · £650</option><option>The arch and the aisle · £1,400</option><option>The whole day · £2,600</option><option>Not sure yet</option></select></div>
    </div>
    <div class="field"><label class="field__label" for="vv-venue">Where is it?</label><input class="input" id="vv-venue" name="venue" placeholder="venue, or the nearest town"></div>
    <div class="btn-row"><button class="btn btn--primary" type="submit">Ask about the date</button></div>
    <p class="t-xs t-muted" id="vv-status" role="status" aria-live="polite" style="margin-top:12px">We answer on Tuesday and Thursday, after the field has been cut.</p>
  </form>
</section>

<section class="section container" style="max-width:48rem">
  <details class="acc"><summary>Can we bring our own flowers?</summary><div class="acc__body"><p>You can, and we will arrange them — but the price does not change much, because most of the work is the arranging, not the stems.</p></div></details>
  <details class="acc"><summary>Do you deliver?</summary><div class="acc__body"><p>Within forty miles, included in the package. Beyond that we ask for the mileage at cost.</p></div></details>
  <details class="acc"><summary>What about a wet day?</summary><div class="acc__body"><p>We build the arch to stand rain and they always look better wet. The table jars stay inside the tent or the barn.</p></div></details>
</section>

<section class="green-band"><div class="container" style="text-align:center">
  <p class="luxe-label">Verdant &amp; Vine</p>
  <h2 class="t-h2">three dates left for September.</h2>
  <p class="t-muted" style="max-width:42ch;margin:12px auto 0">Dahlias at their best, grasses for height and the hedge full of seedheads. The field is cut at dusk the evening before.</p>
  <div class="ctas" style="justify-content:center;margin-top:26px"><a class="btn btn--primary" href="#enquire">Ask about a date</a></div>
</div></section>
</main>

<footer class="footer"><div class="container">
  <div class="footer__grid">
    <div><a class="nav__brand" href="florist-weddings.html">Verdant &amp; Vine<b>.</b></a><p class="t-sm t-muted" style="margin-top:12px;max-width:30ch">Cut flowers grown outside near Bruton, Somerset. Wedding flowers only.</p></div>
    <div><p class="footer__title">Weddings</p><ul class="footer__links"><li><a href="#packages">Packages</a></li><li><a href="#seasons">What is in season</a></li><li><a href="#method">How we cut</a></li></ul></div>
    <div><p class="footer__title">Visit</p><ul class="footer__links"><li>Newtown Lane, near Bruton · by appointment</li><li>Field days in July, see the noticeboard</li></ul></div>
    <div><p class="footer__title">Contact</p><ul class="footer__links"><li><a href="mailto:flowers@verdantvine.test">flowers@verdantvine.test</a></li><li><a href="#enquire">Ask about a date</a></li></ul></div>
  </div>
  <div class="footer__legal"><span>© 2027 Verdant &amp; Vine · sample page built with the luxe skill</span><span>Terms · Privacy</span></div>
</div></footer>

<script>
(function () {
  var form = document.getElementById('florist-form');
  var status = document.getElementById('vv-status');
  if (!form || !status) return;
  form.addEventListener('submit', function (event) {
    event.preventDefault();
    var name = form.elements.name.value.trim();
    var email = form.elements.email.value.trim();
    var date = form.elements.date.value;
    if (!name || email.indexOf('@') < 1) {
      status.textContent = 'We need a name and an email to hold a date in the book.';
      if (!name) { form.elements.name.focus(); } else { form.elements.email.focus(); }
      return;
    }
    if (date) {
      var month = new Date(date + 'T12:00:00').getMonth();
      if (month === 0 || month === 1) {
        status.textContent = 'Nothing honest is in flower in January or February. Could you pick a date from April onwards?';
        form.elements.date.focus();
        return;
      }
    }
    status.textContent = 'Thank you, ' + name.split(' ')[0] + '. Your date is pencilled in; we write back with what is likely to be in flower.';
    form.reset();
  });
})();
</script>
</body>
</html>
```

---

### 9. `stationer-house.html` — Press of Arden

Save to `examples/extra/stationer-house.html`:

```html
<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Press of Arden · letterpress stationery, Leith, Edinburgh</title>
<meta name="description" content="Letterpress stationery printed on an Arab treadle press in Leith. Three house collections, cotton papers, editions of 200.">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@500&family=Cormorant+Garamond:ital,wght@0,400;0,500;1,400&display=swap">
<link rel="stylesheet" href="../../references/tokens.css">
<link rel="stylesheet" href="../../references/components.css">
<style>
.press-figure{margin:0;border:1px solid var(--line);background:var(--surface);padding:22px}
.press-figure svg{display:block;width:100%;height:auto;color:var(--accent)}
.stock-row{display:flex;justify-content:space-between;gap:12px;border-bottom:1px solid var(--line);padding:10px 0}
.stock-row:last-child{border-bottom:0}
.stock-list{margin-top:14px}
.impress{opacity:0;animation:pressIn 600ms var(--ease-enter) forwards}
@keyframes pressIn{from{opacity:0}to{opacity:1}}
@media (prefers-reduced-motion:reduce){.impress{opacity:1;animation:none}}
</style>
</head>
<body>
<a class="skip-link" href="#main">Skip to content</a>
<header class="nav"><div class="nav__inner container">
  <a class="nav__brand" href="stationer-house.html">Press of Arden<b>.</b></a>
  <nav class="nav__links" aria-label="Primary"><a href="#collections">Collections</a><a href="#papers">Papers</a><a href="#press">The press</a><a href="#samples">Samples</a></nav>
  <div class="nav__cta"><a class="btn btn--primary btn--sm" href="#samples">Ask for samples</a></div>
</div></header>

<main id="main">
<section class="container"><div class="luxe-head" style="padding:64px 0 28px">
  <p class="luxe-label">Press of Arden · Leith, Edinburgh</p>
  <div class="ornament" aria-hidden="true"><i></i></div>
  <h1 style="font-size:clamp(2.2rem,5.2vw,3.9rem);line-height:1.06;margin:0 auto;max-width:18ch">paper, pressed by hand, in an arch by the water.</h1>
  <p class="t-lede" style="margin:16px auto 0;max-width:46ch">Three house collections, printed from lead type on an Arab treadle press. Editions of two hundred, then the type is distributed and the set is gone.</p>
  <div class="ctas"><a class="btn btn--primary" href="#samples">Ask for samples</a><a class="btn btn--secondary" href="#collections">See the collections</a></div>
  <div class="atelier-grid" style="margin-top:44px"><div><b>3</b><span>presses under the one roof</span></div><div><b>200</b><span>to an edition</span></div><div><b>10 days</b><span>from proof to post</span></div></div>
</div></section>

<section class="section container" id="collections">
  <div class="section-head"><p class="t-label">Collections</p><h2 class="t-h2">three sets, printed twice a year</h2><p class="t-lede" style="margin:12px auto 0;max-width:44ch">Each collection is a fixed set of cards and envelopes, priced whole. Nothing is sold by the single card.</p></div>
  <div class="grid grid-3">
    <article class="card impress"><p class="luxe-label">The Leith writing set</p><h3 class="t-h3" style="margin-top:10px">A5, flat sheet</h3><p class="t-sm t-muted" style="margin-top:8px">Forty sheets and twenty envelopes. A single rule down the left margin and the house mark blind-embossed at the foot.</p><div class="ornament" aria-hidden="true" style="margin:14px 0"><i></i></div><p class="t-sm"><strong>£48</strong> · edition of 200</p></article>
    <article class="card impress"><p class="luxe-label">Correspondence cards</p><h3 class="t-h3" style="margin-top:10px">Six by four, in a box</h3><p class="t-sm t-muted" style="margin-top:8px">Twelve cards, twelve envelopes, a different ornament on each from the house's set of six. Tied with cotton tape.</p><div class="ornament" aria-hidden="true" style="margin:14px 0"><i></i></div><p class="t-sm"><strong>£26</strong> · edition of 200</p></article>
    <article class="card impress"><p class="luxe-label">The wedding suite</p><h3 class="t-h3" style="margin-top:10px">Set by hand, to order</h3><p class="t-sm t-muted" style="margin-top:8px">Invitation, reply card and a folded order of service, with the names set in 14pt Caslon. Two proofs before the run.</p><div class="ornament" aria-hidden="true" style="margin:14px 0"><i></i></div><p class="t-sm"><strong>from £320</strong> · 50 sets</p></article>
  </div>
</section>

<section class="section-sm container" id="papers">
  <div class="grid grid-2" style="gap:36px;align-items:start">
    <div>
      <p class="t-label">Papers</p>
      <h2 class="t-h2">four stocks, all cotton</h2>
      <p class="t-sm t-muted" style="margin-top:10px">Letterpress needs a soft sheet that will take a deep impression without splitting. We buy from two mills and keep the stock in a dry room behind the press.</p>
      <div class="stock-list">
        <div class="stock-row"><span><strong>Arden cotton</strong><br><span class="t-xs t-muted">mould-made, deckled on two edges</span></span><span class="num mono">300 gsm</span></div>
        <div class="stock-row"><span><strong>Leith laid</strong><br><span class="t-xs t-muted">laid lines, trimmed square</span></span><span class="num mono">260 gsm</span></div>
        <div class="stock-row"><span><strong>Smooth ivory</strong><br><span class="t-xs t-muted">for lists and orders of service</span></span><span class="num mono">220 gsm</span></div>
        <div class="stock-row"><span><strong>Waterleaf</strong><br><span class="t-xs t-muted">unsized, for the deepest impression</span></span><span class="num mono">280 gsm</span></div>
      </div>
    </div>
    <div class="facts" style="grid-template-columns:1fr 1fr">
      <div class="fact"><b>300 gsm</b><span>heaviest stock kept</span></div>
      <div class="fact"><b>4</b><span>papers in the house list</span></div>
      <div class="fact"><b>2</b><span>mills we buy from</span></div>
      <div class="fact"><b>0</b><span>wood pulp, ever</span></div>
    </div>
  </div>
</section>

<section class="section container" id="press">
  <div class="grid grid-2" style="gap:36px;align-items:center">
    <figure class="press-figure">
      <svg viewBox="0 0 320 240" role="img" aria-label="An Arab treadle press drawn in elevation: the platen, the ink disc, the bed and the foot treadle">
        <rect x="40" y="30" width="240" height="14" fill="none" stroke="currentColor"/>
        <line x1="60" y1="30" x2="60" y2="210" stroke="currentColor"/>
        <line x1="260" y1="30" x2="260" y2="210" stroke="currentColor"/>
        <rect x="96" y="70" width="120" height="22" fill="none" stroke="currentColor"/>
        <circle cx="222" cy="96" r="20" fill="none" stroke="currentColor"/>
        <line x1="222" y1="96" x2="206" y2="82" stroke="currentColor"/>
        <rect x="96" y="120" width="120" height="10" fill="none" stroke="currentColor"/>
        <line x1="60" y1="140" x2="96" y2="140" stroke="currentColor"/>
        <line x1="216" y1="140" x2="260" y2="140" stroke="currentColor"/>
        <line x1="60" y1="210" x2="260" y2="210" stroke="currentColor"/>
        <line x1="90" y1="168" x2="140" y2="188" stroke="currentColor"/>
        <rect x="136" y="184" width="56" height="8" fill="none" stroke="currentColor"/>
      </svg>
      <figcaption class="t-xs t-muted" style="margin-top:12px">The Arab, No. 3. Set up in 1968 in a Lockhart print shop and moved here in 1994.</figcaption>
    </figure>
    <div>
      <p class="t-label">The press</p>
      <h2 class="t-h2">what an edition takes</h2>
      <ol class="steps" style="grid-template-columns:1fr;gap:18px">
        <li><b>Day one</b>The type is set by hand, one letter at a time, and locked into the chase with furniture and quoins.</li>
        <li><b>Day two</b>Three proofs are pulled. You see two of them, numbered, before any ink is mixed for the run.</li>
        <li><b>Days three to eight</b>The run is printed at about two hundred sheets a day, hung to dry on the racks behind the press.</li>
        <li><b>Day ten</b>Sheets are trimmed, counted, boxed and posted with the numbered proof inside the lid.</li>
      </ol>
    </div>
  </div>
</section>

<section class="section-sm container">
  <blockquote class="quote"><p>“The impression is the whole point. You can feel the letter on the sheet with a fingertip, and that is the difference between printing and pressing.”</p><footer><span class="t-label">— Callum Arden, printer</span></footer></blockquote>
</section>

<section class="section container" id="samples" style="max-width:44rem">
  <div class="section-head"><p class="t-label">Samples</p><h2 class="t-h2">ask for the sample pack</h2><p class="t-lede" style="margin:12px auto 0;max-width:42ch">Four papers, one of each collection, sent by post for £3 which covers the stamp.</p></div>
  <form id="stationer-form" class="card" novalidate>
    <div class="field"><label class="field__label" for="pa-name">Your name <span class="req">*</span></label><input class="input" id="pa-name" name="name" autocomplete="name" required></div>
    <div class="field"><label class="field__label" for="pa-email">Email <span class="req">*</span></label><input class="input" id="pa-email" name="email" type="email" autocomplete="email" required></div>
    <div class="field"><label class="field__label" for="pa-post">Postal address</label><textarea class="textarea" id="pa-post" name="address" rows="2" placeholder="street, town, postcode"></textarea></div>
    <div class="field"><label class="field__label" for="pa-set">Which collection interests you?</label><select class="select" id="pa-set" name="collection"><option>The Leith writing set</option><option>Correspondence cards</option><option>The wedding suite</option><option>All three</option></select></div>
    <div class="btn-row"><button class="btn btn--primary" type="submit">Send the sample pack</button></div>
    <p class="t-xs t-muted" id="pa-status" role="status" aria-live="polite" style="margin-top:12px">Packs go out on Fridays by second-class post.</p>
  </form>
</section>

<section class="section container" style="max-width:48rem">
  <details class="acc"><summary>Can names be printed on the cards?</summary><div class="acc__body"><p>Yes, set in 10pt Caslon on the front of the writing sheets. The setting is charged once at £35 and does not repeat on a second order.</p></div></details>
  <details class="acc"><summary>Can I buy one card?</summary><div class="acc__body"><p>No. The press sells sets so that the edition stays whole. A single card is never cut from the run.</p></div></details>
  <details class="acc"><summary>Do you print in other colours?</summary><div class="acc__body"><p>One ink to a sheet, and eight colours on the shelf. Two inks mean two passes and double the days, which we will quote if you ask.</p></div></details>
</section>

<section class="green-band"><div class="container" style="text-align:center">
  <p class="luxe-label">Press of Arden</p>
  <h2 class="t-h2">the autumn edition goes to press in October.</h2>
  <p class="t-muted" style="max-width:42ch;margin:12px auto 0">Two hundred of each set. When they are gone, the type is distributed and the next edition waits for spring.</p>
  <div class="ctas" style="justify-content:center;margin-top:26px"><a class="btn btn--primary" href="#samples">Ask for samples</a></div>
</div></section>
</main>

<footer class="footer"><div class="container">
  <div class="footer__grid">
    <div><a class="nav__brand" href="stationer-house.html">Press of Arden<b>.</b></a><p class="t-sm t-muted" style="margin-top:12px;max-width:30ch">Letterpress stationery from an arch off the Water of Leith, Leith, Edinburgh.</p></div>
    <div><p class="footer__title">The press</p><ul class="footer__links"><li><a href="#collections">Collections</a></li><li><a href="#papers">Papers</a></li><li><a href="#press">The press</a></li></ul></div>
    <div><p class="footer__title">Visit</p><ul class="footer__links"><li>Unit 6, Coalhill Arches, Leith</li><li>Open Fridays, 10–4, or by appointment</li></ul></div>
    <div><p class="footer__title">Contact</p><ul class="footer__links"><li><a href="mailto:press@ardenprint.test">press@ardenprint.test</a></li><li><a href="#samples">Ask for samples</a></li></ul></div>
  </div>
  <div class="footer__legal"><span>© 2027 Press of Arden · sample page built with the luxe skill</span><span>Terms · Privacy</span></div>
</div></footer>

<script>
(function () {
  var form = document.getElementById('stationer-form');
  var status = document.getElementById('pa-status');
  if (!form || !status) return;
  form.addEventListener('submit', function (event) {
    event.preventDefault();
    var name = form.elements.name.value.trim();
    var email = form.elements.email.value.trim();
    var address = form.elements.address.value.trim();
    if (!name || email.indexOf('@') < 1) {
      status.textContent = 'Please give a name and an email for the pack.';
      if (!name) { form.elements.name.focus(); } else { form.elements.email.focus(); }
      return;
    }
    if (!address) {
      status.textContent = 'A postal address is needed for the sample pack.';
      form.elements.address.focus();
      return;
    }
    status.textContent = 'Thank you, ' + name.split(' ')[0] + '. Your pack leaves Leith on Friday with a £3 payment link by email.';
    form.reset();
  });
})();
</script>
</body>
</html>
```

---

### 10. `art-restoration-enquiry.html` — Atelier Verrier

Save to `examples/extra/art-restoration-enquiry.html`:

```html
<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Atelier Verrier · paintings conservation, Antwerp</title>
<meta name="description" content="Paintings conservation near the Cathedral of Our Lady: condition reports first, treatments written down and agreed before anything is done.">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@500&family=Cormorant+Garamond:ital,wght@0,400;0,500;1,400&display=swap">
<link rel="stylesheet" href="../../references/tokens.css">
<link rel="stylesheet" href="../../references/components.css">
<style>
.section-figure{margin:0;border:1px solid var(--line);background:var(--surface);padding:22px}
.section-figure svg{display:block;width:100%;height:auto;color:var(--accent)}
.layer-key{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:16px;margin-top:16px}
.layer-key div{border-top:1px solid var(--line);padding-top:10px}
.layer-key b{display:block;font-family:var(--font-label);font-size:var(--fs-label);letter-spacing:var(--label-tracking);text-transform:uppercase;color:var(--muted)}
.layer-key span{font-size:var(--fs-xs);color:var(--fg-2)}
@media (max-width:720px){.layer-key{grid-template-columns:repeat(2,minmax(0,1fr))}}
.look-enter{opacity:0;animation:lookIn 800ms var(--ease-enter) forwards}
@keyframes lookIn{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}
@media (prefers-reduced-motion:reduce){.look-enter{opacity:1;animation:none;transform:none}}
</style>
</head>
<body>
<a class="skip-link" href="#main">Skip to content</a>
<header class="nav"><div class="nav__inner container">
  <a class="nav__brand" href="art-restoration-enquiry.html">Atelier Verrier<b>.</b></a>
  <nav class="nav__links" aria-label="Primary"><a href="#services">Services</a><a href="#study">The study</a><a href="#enquiry">Enquiry</a><a href="#questions">Questions</a></nav>
  <div class="nav__cta"><a class="btn btn--primary btn--sm" href="#enquiry">Send a photograph</a></div>
</div></header>

<main id="main">
<section class="container"><div class="luxe-head" style="padding:64px 0 28px">
  <p class="luxe-label">Atelier Verrier · Antwerp, near the Cathedral</p>
  <div class="ornament" aria-hidden="true"><i></i></div>
  <h1 style="font-size:clamp(2.2rem,5.2vw,3.9rem);line-height:1.06;margin:0 auto;max-width:18ch">we look before we touch.</h1>
  <p class="t-lede" style="margin:16px auto 0;max-width:46ch">Paintings conservation for private owners and small museums. Every treatment begins with a written condition report and ends with the same sheet, signed and dated.</p>
  <div class="ctas"><a class="btn btn--primary" href="#enquiry">Send a photograph</a><a class="btn btn--secondary" href="#services">Read the services</a></div>
  <div class="atelier-grid" style="margin-top:44px"><div><b>3</b><span>conservators at the bench</span></div><div><b>21 days</b><span>for a written condition report</span></div><div><b>1994</b><span>the atelier opened</span></div></div>
</div></section>

<section class="section container" id="services">
  <div class="section-head"><p class="t-label">Services</p><h2 class="t-h2">what we are asked to do</h2><p class="t-lede" style="margin:12px auto 0;max-width:44ch">Prices are ranges because a painting is not a car. The report names one figure before work begins.</p></div>
  <div class="table-wrap card"><table class="table luxe-table">
    <caption>All treatments are reversible and recorded. Nothing is removed from the original that is not documented first.</caption>
    <thead><tr><th scope="col">Work</th><th scope="col">When it is right</th><th scope="col" class="num">Days</th><th scope="col" class="num">From</th></tr></thead>
    <tbody>
      <tr><td><strong>Condition report</strong><br><span class="t-xs t-muted">photographed, examined, written</span></td><td>Before any loan, sale or move</td><td class="num mono">21</td><td class="num mono">€340</td></tr>
      <tr><td><strong>Surface cleaning</strong><br><span class="t-xs t-muted">tests in the corner first</span></td><td>Dirt or a yellowed varnish dulling the paint</td><td class="num mono">30</td><td class="num mono">€780</td></tr>
      <tr><td><strong>Lining and stretcher</strong><br><span class="t-xs t-muted">canvas consolidation, new keys</span></td><td>Sagging canvas or a failing tacking edge</td><td class="num mono">45</td><td class="num mono">€1,600</td></tr>
      <tr><td><strong>Fill and retouch</strong><br><span class="t-xs t-muted">losses filled, colour matched by eye</span></td><td>Small losses after cleaning</td><td class="num mono">20</td><td class="num mono">€620</td></tr>
      <tr><td><strong>Frame conservation</strong><br><span class="t-xs t-muted">gilding and joins, no replacement</span></td><td>Broken corners, flaking gesso</td><td class="num mono">25</td><td class="num mono">€540</td></tr>
      <tr><td><strong>Hanging advice</strong><br><span class="t-xs t-muted">a visit with a light meter</span></td><td>After a treatment, or for a new room</td><td class="num mono">1</td><td class="num mono">€180</td></tr>
    </tbody>
  </table></div>
</section>

<section class="section-sm container" id="study">
  <figure class="section-figure">
    <svg viewBox="0 0 640 180" role="img" aria-label="Cross-section of an oil painting: canvas weave, ground, paint layers and a thin varnish on top">
      <line x1="40" y1="150" x2="600" y2="150" stroke="currentColor"/>
      <path d="M40 150 h560" stroke="currentColor" stroke-dasharray="1 6"/>
      <rect x="40" y="112" width="560" height="14" fill="none" stroke="currentColor"/>
      <path d="M40 92 h560" stroke="currentColor"/>
      <path d="M40 70 h560" stroke="currentColor" stroke-width="3"/>
      <path d="M40 52 h560" stroke="currentColor" stroke-width="1" stroke-dasharray="4 4"/>
      <text x="40" y="166" font-family="Inter, sans-serif" font-size="11" fill="currentColor">canvas weave</text>
      <text x="248" y="166" font-family="Inter, sans-serif" font-size="11" fill="currentColor">ground</text>
      <text x="396" y="166" font-family="Inter, sans-serif" font-size="11" fill="currentColor">paint</text>
      <text x="520" y="166" font-family="Inter, sans-serif" font-size="11" fill="currentColor">varnish</text>
    </svg>
    <figcaption class="layer-key">
      <div><b>Canvas</b><span>linen, plain weave, original tacking</span></div>
      <div><b>Ground</b><span>chalk and glue, 1960s renewal</span></div>
      <div><b>Paint</b><span>oil, two campaigns, some impasto</span></div>
      <div><b>Varnish</b><span>synthetic, yellowed, removable</span></div>
    </figcaption>
  </figure>
  <ol class="steps grid grid-4" style="margin-top:34px">
    <li><b>Week 1</b>The painting is photographed front and back, measured, and a tiny test is left on a hidden corner.</li>
    <li><b>Week 2</b>Examination under raking light and ultraviolet. Every loss, crack and old repair is mapped on a printed outline.</li>
    <li><b>Week 3</b>A written report with one figure for the treatment, the materials proposed, and what will not be done.</li>
    <li><b>On agreement</b>Treatment begins. Any discovery that changes the plan stops the work until you have been rung.</li>
  </ol>
</section>

<section class="section-sm container">
  <div class="grid grid-2" style="gap:36px;align-items:start">
    <div class="look-enter">
      <p class="t-label">The rule</p>
      <h2 class="t-h2">what a conservator does not do</h2>
      <p class="t-sm t-muted" style="margin-top:10px">We do not overpaint a signature to make it clearer, cut down a canvas to make it square, or replace a frame that can be mended. A treatment that cannot be reversed is not a treatment.</p>
      <p class="t-sm t-muted" style="margin-top:10px">Where a decision belongs to the owner — a varnish left yellow, a tear left visible — the report says so in one plain sentence and the choice is yours.</p>
    </div>
    <div class="facts" style="grid-template-columns:1fr 1fr">
      <div class="fact"><b>100%</b><span>treatments reversible</span></div>
      <div class="fact"><b>21 d</b><span>report, from intake</span></div>
      <div class="fact"><b>3</b><span>conservators, no juniors</span></div>
      <div class="fact"><b>10 yr</b><span>files kept after return</span></div>
    </div>
  </div>
</section>

<section class="section-sm container">
  <blockquote class="quote"><p>“The painting is older than anyone who owns it and will outlast us all. Our whole job is to leave the fewest marks of ourselves on it.”</p><footer><span class="t-label">— Lieve Verrier, conservator</span></footer></blockquote>
</section>

<section class="section container" id="enquiry" style="max-width:44rem">
  <div class="section-head"><p class="t-label">Enquiry</p><h2 class="t-h2">tell us what you have</h2><p class="t-lede" style="margin:12px auto 0;max-width:42ch">A photograph of the whole painting and one of the back is enough for a first answer. Nothing is committed until the report is written.</p></div>
  <form id="verrier-form" class="card" novalidate>
    <div class="field"><label class="field__label" for="av-name">Your name <span class="req">*</span></label><input class="input" id="av-name" name="name" autocomplete="name" required></div>
    <div class="field"><label class="field__label" for="av-email">Email <span class="req">*</span></label><input class="input" id="av-email" name="email" type="email" autocomplete="email" required></div>
    <div class="field-row">
      <div class="field"><label class="field__label" for="av-type">What is it?</label><select class="select" id="av-type" name="type"><option>Oil on canvas</option><option>Oil on panel</option><option>Work on paper</option><option>Not sure</option></select></div>
      <div class="field"><label class="field__label" for="av-size">Approximate size</label><input class="input" id="av-size" name="size" placeholder="e.g. 70 × 90 cm"></div>
    </div>
    <div class="field"><label class="field__label" for="av-note">What worries you about it? <span class="req">*</span></label><textarea class="textarea" id="av-note" name="note" rows="3" required placeholder="a tear in the lower left, yellow varnish, flaking along the top edge"></textarea><p class="field__hint">A sentence is enough. The report will say the rest.</p></div>
    <div class="btn-row"><button class="btn btn--primary" type="submit">Send the enquiry</button></div>
    <p class="t-xs t-muted" id="av-status" role="status" aria-live="polite" style="margin-top:12px">We answer within three working days and never ask for the painting to be sent first.</p>
  </form>
</section>

<section class="section container" id="questions" style="max-width:48rem">
  <details class="acc"><summary>Do you take work from outside Belgium?</summary><div class="acc__body"><p>Yes, by courier with a condition report agreed before the painting travels. We will name a carrier and a packing method.</p></div></details>
  <details class="acc"><summary>Will the report tell me what it is worth?</summary><div class="acc__body"><p>No. We describe condition and materials. For value we will name an auction house that does not work for us.</p></div></details>
  <details class="acc"><summary>How long will a painting be at the atelier?</summary><div class="acc__body"><p>A condition report only is three weeks. A cleaning runs to about six weeks on the bench, and a lining about nine.</p></div></details>
  <details class="acc"><summary>Can I visit while it is being treated?</summary><div class="acc__body"><p>Yes, by appointment on Thursdays. You will see the painting and the test patches on the bench with the light on them.</p></div></details>
</section>

<section class="green-band"><div class="container" style="text-align:center">
  <p class="luxe-label">Atelier Verrier</p>
  <h2 class="t-h2">the bench has two places open in March.</h2>
  <p class="t-muted" style="max-width:42ch;margin:12px auto 0">Condition reports can usually be booked within a fortnight. Treatments are queued from the date the report is signed.</p>
  <div class="ctas" style="justify-content:center;margin-top:26px"><a class="btn btn--primary" href="#enquiry">Send a photograph</a></div>
</div></section>
</main>

<footer class="footer"><div class="container">
  <div class="footer__grid">
    <div><a class="nav__brand" href="art-restoration-enquiry.html">Atelier Verrier<b>.</b></a><p class="t-sm t-muted" style="margin-top:12px;max-width:30ch">Paintings conservation in Antwerp. Reports first, treatments agreed, nothing hidden.</p></div>
    <div><p class="footer__title">The atelier</p><ul class="footer__links"><li><a href="#services">Services</a></li><li><a href="#study">How a treatment starts</a></li><li><a href="#enquiry">Enquiry</a></li></ul></div>
    <div><p class="footer__title">Visit</p><ul class="footer__links"><li>12 Hanzestedenplaats, 2000 Antwerp</li><li>Thursdays by appointment, 10–5</li></ul></div>
    <div><p class="footer__title">Contact</p><ul class="footer__links"><li><a href="mailto:bench@atelierverrier.test">bench@atelierverrier.test</a></li><li><a href="#enquiry">Send a photograph</a></li></ul></div>
  </div>
  <div class="footer__legal"><span>© 2027 Atelier Verrier · sample page built with the luxe skill</span><span>Terms · Privacy</span></div>
</div></footer>

<script>
(function () {
  var form = document.getElementById('verrier-form');
  var status = document.getElementById('av-status');
  if (!form || !status) return;
  form.addEventListener('submit', function (event) {
    event.preventDefault();
    var name = form.elements.name.value.trim();
    var email = form.elements.email.value.trim();
    var note = form.elements.note.value.trim();
    if (!name || email.indexOf('@') < 1 || !note) {
      var missing = [];
      if (!name) missing.push('your name');
      if (email.indexOf('@') < 1) missing.push('an email address');
      if (!note) missing.push('one line on what worries you');
      status.textContent = 'The enquiry still needs ' + missing.join(', ') + '.';
      if (!name) { form.elements.name.focus(); }
      else if (email.indexOf('@') < 1) { form.elements.email.focus(); }
      else { form.elements.note.focus(); }
      return;
    }
    status.textContent = 'Received, ' + name.split(' ')[0] + '. A conservator reads the enquiry and replies within three working days.';
    form.reset();
  });
})();
</script>
</body>
</html>
```
