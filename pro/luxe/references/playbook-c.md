# Playbook C · product pages, professional services, portfolios, pricing

> Part of the luxe skill. Read `SKILL.md`, `references/tokens.css`, `references/components.css` first.
> Three parts: **the piece page without a cart**, **private clinics and professional services**,
> **portfolios and enquiry flows**.
> Houses used: Maison Or (jewellery), Hollis & Vane (tailoring), Aveline Skin (clinic), Estúdio Norte
> (architecture), Arden & Kettle (chartered surveyors). All fictional, consistent across snippets.

## Contents

| part | section | subject |
|---|---|---|
| one | 1 · the four pages a collection needs | index, piece, care, bespoke |
| one | 2 · the piece page | plate, name, material, price, one enquiry |
| one | 3 · sizes and fit as a table | the measurement that removes the return |
| one | 4 · provenance and certification | the record that makes a price credible |
| one | 5 · made to order, and the lead time | the honest calendar |
| one | 6 · the collection index | a table, not a product grid |
| one | 7 · the lookbook | plates with no price on them |
| one | 8 · the bespoke commission | six steps and no deposit button |
| two | 9 · the clinic index | trust without stock photography |
| two | 10 · the practitioner page | one person, one room, by permission |
| two | 11 · the treatment table | durations, prices, courses |
| two | 12 · the consultation form | the fields a clinic actually needs |
| two | 13 · fees, insurance and cancellation | the three sentences that build a practice |
| two | 14 · before and after, and why not | the ethics of the photographic record |
| two | 15 · professional services | surveyors, chambers, a practice page |
| two | 16 · credentials and the language of claims | what can and cannot be said |
| three | 17 · the project page | site, brief, materials, drawings |
| three | 18 · the index of works | chronological, with a year column |
| three | 19 · drawings and plans in SVG | line work in currentColor |
| three | 20 · the materials palette | a swatch table with no gold fill |
| three | 21 · pricing without ecommerce clutter | three ways in, one featured |
| three | 22 · the enquiry that replaces the cart | five questions, one reply |
| three | 23 · objections without FAQ bloat | four questions maximum |
| three | 24 · the closing band for a service | the last screen |

---

# Part one · the piece page without a cart

## 1 · the four pages a collection needs

A jewellery house, a tailor, a perfumer, a watchmaker: they all need the same four pages. The count is the
discipline.

| page | h1 | the one action | what it carries |
|---|---|---|---|
| collection index | `twenty-one pieces, one workshop` | `Arrange a viewing` | a table of pieces and prices |
| the piece | `the signet, in 18k` | `Ask about this piece` | plate, measurements, price |
| care and provenance | `what the piece will need from you` | `Book a setting check` | a table of care by material |
| bespoke | `one stone, drawn with you` | `Begin a commission` | six steps, one form |

Nothing else. No `Best sellers`, no `Gifts under $500`, no `Sale`.

### 1.1 the collection nav

```html
<header class="nav">
  <div class="nav__inner container">
    <a class="nav__brand" href="jewellery-index.html">Maison Or<b>.</b></a>
    <nav class="nav__links" aria-label="Primary">
      <a href="jewellery-index.html" aria-current="page">Collection</a>
      <a href="jewellery-story.html">The workshop</a>
      <a href="jewellery-items.html">Care</a>
      <a href="jewellery-visit.html">Visit</a>
      <a href="jewellery-faq.html">Questions</a>
    </nav>
    <div class="nav__cta">
      <a class="btn btn--primary btn--sm" href="jewellery-visit.html">Arrange a viewing</a>
    </div>
  </div>
</header>
```

### 1.2 the word list for a collection

| use | never use |
|---|---|
| Collection | Shop |
| The workshop | About |
| Pieces | Products |
| Care | Care guide / Support |
| Arrange a viewing | Buy now |
| Ask about this piece | Add to basket |
| Price on request | POA |

### 1.3 the index hero

```html
<section class="container" aria-labelledby="or-h">
  <div class="luxe-head" style="padding:64px 0 24px">
    <p class="luxe-label">Maison Or · fine jewellery atelier</p>
    <div class="ornament" aria-hidden="true"><i></i></div>
    <h1 id="or-h">pieces that stay in the <em>family</em></h1>
    <p class="t-lede">Small collections of eighteen-karat gold, set by hand, finished over six weeks.</p>
    <div class="ctas"><a class="btn btn--primary" href="jewellery-visit.html">Arrange a viewing</a></div>
    <div class="atelier-grid" style="margin-top:44px">
      <div><b>18k</b><span>recycled gold</span></div>
      <div><b>6 weeks</b><span>hand finishing</span></div>
      <div><b>21</b><span>pieces this year</span></div>
    </div>
  </div>
</section>
```

---

## 2 · the piece page

The piece page has a plate, four facts, a price and one enquiry. It has no quantity selector, no swatches, no
related-pieces carousel.

### 2.1 the whole piece page, composed

```html
<main id="main">
  <nav class="container" aria-label="Breadcrumb" style="padding-top:24px">
    <ol class="crumbs">
      <li><a href="jewellery-index.html">Collection</a></li>
      <li><a href="jewellery-index.html">Rings</a></li>
      <li aria-current="page">The Signet</li>
    </ol>
  </nav>

  <section class="section container" aria-labelledby="piece-h">
    <div class="grid" style="grid-template-columns:minmax(0,7fr) minmax(0,5fr);gap:64px;align-items:start">
      <figure style="margin:0">
        <div class="plate plate--portrait">
          <img src="img/signet.webp" width="1000" height="1250"
               alt="An 18k gold signet ring resting on a folded ivory cloth.">
        </div>
        <figcaption class="luxe-label" style="margin-top:12px">The Signet · hand engraved</figcaption>
      </figure>

      <div>
        <p class="luxe-label">Ring · made to order</p>
        <h1 id="piece-h" class="t-h2" style="margin-top:10px">the signet, in 18k</h1>
        <p class="t-sm t-muted" style="margin-top:12px">
          A flat oval face, engraved by hand with two or three letters. The shank is drawn to your finger and
          the inside is polished, so it turns freely at night.
        </p>
        <dl class="dl" style="margin-top:24px">
          <dt>Metal</dt><dd>18k recycled gold, or platinum on request</dd>
          <dt>Face</dt><dd>11 by 9 millimetres, flat oval</dd>
          <dt>Weight</dt><dd>about 9 grams, depending on the ring size</dd>
          <dt>Time</dt><dd>four weeks, six with an engraving</dd>
        </dl>
        <p style="font-family:var(--font-display);font-size:var(--fs-h2);margin-top:24px">$980</p>
        <p class="t-xs t-muted" style="margin-top:6px">Includes the engraving, a leather case and the first setting check.</p>
        <div class="ctas" style="justify-content:flex-start;margin-top:24px">
          <a class="btn btn--primary" href="jewellery-visit.html">Ask about this piece</a>
          <a class="link-arrow" href="#sizes">Finger sizes <span aria-hidden="true">→</span></a>
        </div>
      </div>
    </div>
  </section>

  <section class="section container" id="sizes" aria-labelledby="sizes-h">
    <div class="section-head">
      <p class="t-label">Sizes</p>
      <h2 id="sizes-h" class="t-h2">the measurement we need</h2>
    </div>
    <div class="table-wrap">
      <table class="table luxe-table">
        <caption>Send the inside letter of a ring that fits, or the circumference in millimetres.</caption>
        <thead>
          <tr><th scope="col">Size</th><th scope="col" class="num">Inside</th><th scope="col" class="num">Circumference</th></tr>
        </thead>
        <tbody>
          <tr><td>L</td><td class="num">16.4mm</td><td class="num">51.8mm</td></tr>
          <tr><td>N</td><td class="num">17.0mm</td><td class="num">53.6mm</td></tr>
          <tr><td>P</td><td class="num">17.7mm</td><td class="num">55.5mm</td></tr>
          <tr><td>R</td><td class="num">18.5mm</td><td class="num">58.2mm</td></tr>
          <tr><td>T</td><td class="num">19.2mm</td><td class="num">60.3mm</td></tr>
          <tr><td>V</td><td class="num">20.4mm</td><td class="num">64.1mm</td></tr>
        </tbody>
      </table>
    </div>
  </section>

  <section class="green-band">
    <div class="container">
      <p class="luxe-label" style="color:var(--lx-gold-on-green)">Viewing</p>
      <h2>the piece on your hand, before you decide</h2>
      <p class="t-lede" style="margin:0 auto;max-width:36ch;color:var(--lx-gold-on-green)">
        One afternoon a week, one client at a time, in the workshop.
      </p>
      <div class="ctas"><a class="btn btn--primary" href="jewellery-visit.html">Arrange a viewing</a></div>
    </div>
  </section>
</main>
```

### 2.2 the piece page's four facts

| what | format | example |
|---|---|---|
| material | a metal, a karat, and where it came from | `18k recycled gold` |
| measurement | the two dimensions a buyer checks | `11 by 9 millimetres, flat oval` |
| weight | a range, honestly | `about 9 grams, depending on size` |
| time | the lead time and what extends it | `four weeks, six with an engraving` |

Four rows in a `.dl`. A fifth row is a feature list, and a feature list is a shop.

### 2.3 why the price sits at h2 size

The price is set in Cormorant at `--fs-h2` (28.8 to 41.6px), on its own line, with one qualifier sentence in
small text below. This is the atelier voice: the price is a fact about the piece, not a badge on a card. It is
not gold-coloured, not in a pill, and never prefixed by `only`.

```html
<p style="font-family:var(--font-display);font-size:var(--fs-h2);margin-top:24px">$980</p>
<p class="t-xs t-muted" style="margin-top:6px">Includes the engraving, a leather case and the first setting check.</p>
```

### 2.4 what the piece page never has

| never | why |
|---|---|
| a quantity stepper | a signet is made for one hand |
| colour swatches as coloured circles | a chip cannot show 18k gold |
| a related-pieces carousel | it moves without permission and sells sideways |
| a star rating and a review count | nobody wants a signet rated 4.6 |
| a delivery countdown | urgency is banned |
| `In stock / Out of stock` | the piece is made to order: say the lead time |
| a size guide modal | a table on the page is faster and accessible |
| a payment plan badge | talk about it in the reply |

### 2.5 the variant, without chips

When a piece comes in three widths, the variants are a table, not swatches:

```html
<div class="table-wrap" style="margin-top:24px">
  <table class="table luxe-table">
    <caption>Three widths. The first two are the same price.</caption>
    <thead><tr><th scope="col">Width</th><th scope="col">On the hand</th><th scope="col" class="num">Price</th></tr></thead>
    <tbody>
      <tr><td>2.5mm</td><td>a thin band, good beside another ring</td><td class="num">$980</td></tr>
      <tr><td>3.5mm</td><td>the usual width for a signet</td><td class="num">$980</td></tr>
      <tr><td>4.5mm</td><td>a broad band, best alone</td><td class="num">$1,080</td></tr>
    </tbody>
  </table>
</div>
```

---

## 3 · sizes and fit as a table

Fit is the one place a jewellery page can save a return. A table with three columns does it.

### 3.1 the three-column fit table

| column | unit | example |
|---|---|---|
| the size letter | UK letter | `N` |
| the inside diameter | millimetres | `17.0mm` |
| the circumference | millimetres | `53.6mm` |

Two units and a letter, so a visitor with a ruler and a visitor with an old ring both succeed. A page that
lists only EU numbers excludes half the readers.

### 3.2 measuring at home, in prose, once

```html
<div class="panel" style="margin-top:24px">
  <p class="luxe-label">Measuring at home</p>
  <p class="t-sm" style="margin-top:8px">
    Wrap a strip of paper round the base of the finger, not the knuckle. Mark where it meets itself, then
    measure the strip in millimetres. If the figure falls between two rows, take the larger: a ring that turns
    is better than a ring that stops at the knuckle.
  </p>
</div>
```

### 3.3 the sizing disclaimer, phrased as a service

| the shop phrase | the atelier phrase |
|---|---|
| Prices include one free resizing. | The first resizing is free, up or down one size. |
| Size exchanges within 14 days. | If the ring is wrong, post it back and it is redrawn; two weeks. |
| We cannot guarantee a fit online. | A ring is a measurement. Send the wrong one and we make it again. |

### 3.4 the letter grid at 320px

At 320px a three-column table with `mm` units is about 300px wide and fits. A fourth column (the US number)
overflows. Keep three columns and add the US number in a sentence below the table:

```html
<p class="t-xs t-muted" style="margin-top:10px">
  Sizes above are UK letters. Equivalent US numbers run from 5½ at L to 13½ at V.
</p>
```

### 3.5 the cuff, the chain and the hat: other measurements

| piece | the measurement | the table's columns |
|---|---|---|
| bangle | inside diameter | size, diameter, wrist circumference |
| chain | length and clasp drop | length, on the neck, price |
| belt | waist, stretched | waist, holes, length |
| hat | head circumference | cm, UK size, US size |
| glove | palm circumference | cm, number, length |
| jacket | chest and length | chest, length, sleeve |

The pattern repeats: three columns, the unit named in the header, no more.

---

## 4 · provenance and certification

A price of $980 for a signet is credible when the page says where the gold came from, what is written down, and
what happens in ten years.

### 4.1 the provenance block

```html
<section class="section container" aria-labelledby="prov-h">
  <div class="section-head">
    <p class="t-label">Provenance</p>
    <h2 id="prov-h" class="t-h2">where the gold came from</h2>
  </div>
  <div class="grid grid-2" style="gap:48px;align-items:start">
    <div class="stack">
      <p class="t-body">
        The gold is recycled, refined in Vicenza from old jewellery and industrial stock. Each batch has a
        lot number, and the lot number is written on the card that comes in the box.
      </p>
      <p class="t-body">
        Stones come with a written origin: the mine, the town, and the broker's name. We do not buy a stone we
        cannot name.
      </p>
    </div>
    <dl class="dl">
      <dt>Gold</dt><dd>recycled 18k, refined in Vicenza</dd>
      <dt>Stones</dt><dd>single stones, named origin</dd>
      <dt>Record</dt><dd>a card with the lot number and the date</dd>
      <dt>Check</dt><dd>a setting check every year, without charge</dd>
    </dl>
  </div>
</section>
```

### 4.2 the certificate, as a `.dl` and not a PDF

A PDF certificate is a download nobody opens. The same facts in a `.dl` are read in ten seconds.

| term | value | why it belongs |
|---|---|---|
| Hallmark | `750, hand-struck inside the shank` | the legal mark, and where it is |
| Lot number | `OR-24-114` | ties the piece to a batch of gold |
| Engraving | `up to three initials, hand-cut` | the personalisation, stated |
| Record | `card in the box, signed and dated` | the document, named |
| Insurance | `a written valuation on request` | the number a client needs for a policy |

### 4.3 the valuation, offered not advertised

```html
<p class="t-sm t-muted" style="margin-top:14px">
  A written valuation for insurance is $40, or free with any piece over $2,000.
  <a href="jewellery-visit.html">Ask for one</a>.
</p>
```

### 4.4 the words that date a provenance block

| say | not |
|---|---|
| `recycled 18k, refined in Vicenza` | `ethically sourced gold` |
| `the mine, the town, the broker's name` | `conflict-free` |
| `a card with the lot number` | `full traceability` |
| `we do not buy a stone we cannot name` | `sustainable luxury` |

A provenance claim is a noun, a place and a document. An adjective is a claim that cannot be checked.

---

## 5 · made to order, and the lead time

Made-to-order is the reason the style fits a workshop: nothing is in stock, so nothing can be rushed.

### 5.1 the lead-time block

```html
<div class="atelier-grid" style="margin-top:36px">
  <div><b>4 weeks</b><span>a plain signet</span></div>
  <div><b>6 weeks</b><span>with a hand engraving</span></div>
  <div><b>10 weeks</b><span>a stone set to order</span></div>
</div>
```

Three numbers, one range each. That is the whole lead time, in the component built for three numbers.

### 5.2 what the lead time includes

```html
<dl class="dl" style="margin-top:20px">
  <dt>Week one</dt><dd>the drawing, the measurement, the confirmation in writing</dd>
  <dt>Weeks two to four</dt><dd>the bench: casting, filing, setting</dd>
  <dt>Week five</dt><dd>the engraving, if any</dd>
  <dt>Week six</dt><dd>polishing and the final check under the lamp</dd>
</dl>
```

### 5.3 the honest caveat

```html
<p class="t-xs t-muted" style="margin-top:14px">
  Four weeks is the usual figure. A stone that has to be found takes longer, and the atelier writes before
  the date slips, not after.
</p>
```

### 5.4 the deposit, in prose

| the shop | the workshop |
|---|---|
| `Pay 50% now to secure your order.` | `Half on the order, half on the day it is finished.` |
| `Deposit non-refundable.` | `The deposit is the gold. If you change your mind after cutting, it is spent.` |
| `Balance due before shipping.` | `The piece is posted the day the second half arrives.` |

A deposit sentence that names what the money bought is a sentence a client accepts. The words `non-refundable`
are a wall; the reason behind them is a conversation.

---

## 6 · the collection index

The collection index is a table. A grid of cards with prices underneath is the shop this style refuses.

### 6.1 the index table

```html
<div class="table-wrap card">
  <div class="card__head">
    <div>
      <h2 class="card__title">The collection, 2027</h2>
      <p class="card__meta">twenty-one pieces · prices include engraving</p>
    </div>
    <a class="btn btn--secondary btn--sm" href="jewellery-visit.html">Arrange a viewing</a>
  </div>
  <table class="table luxe-table">
    <caption>Ordered by price. A piece not on this list is often on the bench.</caption>
    <thead>
      <tr>
        <th scope="col">Piece</th>
        <th scope="col">Metal</th>
        <th scope="col">Time</th>
        <th scope="col" class="num">Price</th>
        <th scope="col" class="num"><span class="sr-only">Enquiry</span></th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>Ear pins</strong><br><span class="t-xs t-muted">small pearls, 18k</span></td>
        <td>18k</td><td>3 weeks</td><td class="num">$620</td>
        <td class="num"><a class="link-arrow" href="jewellery-visit.html">Enquire <span aria-hidden="true">→</span></a></td>
      </tr>
      <tr>
        <td><strong>The Signet</strong><br><span class="t-xs t-muted">hand engraved, flat oval</span></td>
        <td>18k</td><td>6 weeks</td><td class="num">$980</td>
        <td class="num"><a class="link-arrow" href="jewellery-visit.html">Enquire <span aria-hidden="true">→</span></a></td>
      </tr>
      <tr>
        <td><strong>Bracelet fin</strong><br><span class="t-xs t-muted">beaten gold, adjustable</span></td>
        <td>18k</td><td>4 weeks</td><td class="num">$1,450</td>
        <td class="num"><a class="link-arrow" href="jewellery-visit.html">Enquire <span aria-hidden="true">→</span></a></td>
      </tr>
      <tr>
        <td><strong>Single stone ring</strong><br><span class="t-xs t-muted">old-cut diamond, one of one</span></td>
        <td>platinum</td><td>10 weeks</td><td class="num">$4,200</td>
        <td class="num"><a class="link-arrow" href="jewellery-visit.html">Enquire <span aria-hidden="true">→</span></a></td>
      </tr>
    </tbody>
  </table>
</div>
```

### 6.2 the index table's rules

| rule | why |
|---|---|
| five columns maximum | a phone scrolls a table sideways once, not twice |
| the action header carries an `.sr-only` word | a column with no name leaves a screen reader guessing |
| the piece name and its note | the note is the material, not a marketing line |
| sorted by price, ascending | the reader is deciding, not browsing |
| one link per row | two links in a row is a shop again |
| the caption offers what is not there | `a piece not on this list is often on the bench` |

### 6.3 the gallery, when plates are needed

A page of plates with no prices is allowed and encouraged — the lookbook. It lives on its own page, linked from
the index as `The work, in twelve plates`.

```html
<section class="section container" aria-label="The work">
  <div class="grid grid-3" style="gap:18px">
    <figure style="margin:0">
      <div class="plate plate--portrait"><img src="img/p1.webp" width="600" height="750" alt="A gold signet on ivory cloth, seen from above."></div>
      <figcaption class="luxe-label" style="margin-top:10px">The Signet</figcaption>
    </figure>
    <figure style="margin:0">
      <div class="plate plate--portrait"><img src="img/p2.webp" width="600" height="750" alt="A single diamond set in a thin platinum band."></div>
      <figcaption class="luxe-label" style="margin-top:10px">One stone, one of one</figcaption>
    </figure>
    <figure style="margin:0">
      <div class="plate plate--portrait"><img src="img/p3.webp" width="600" height="750" alt="A beaten gold bracelet lying on a marble ledge."></div>
      <figcaption class="luxe-label" style="margin-top:10px">Bracelet fin</figcaption>
    </figure>
  </div>
</section>
```

---

## 7 · the lookbook

The lookbook is the page where the style breathes most. No prices, no actions, captions only.

### 7.1 the lookbook's three rules

1. Six to twelve plates. Not thirty.
2. One caption per plate: the piece name, or the place. Never both.
3. No hover effects beyond the 1.02 zoom, and no lightbox: a lightbox is a shop tool.

### 7.2 the lookbook head

```html
<div class="luxe-head" style="padding:64px 0 24px">
  <p class="luxe-label">The work</p>
  <div class="ornament" aria-hidden="true"><i></i></div>
  <h1 style="font-size:clamp(2.2rem,5.2vw,3.9rem);line-height:1.06;margin:0 auto;max-width:18ch">
    twelve plates from one bench
  </h1>
  <p class="t-lede" style="margin:16px auto 0;max-width:48ch">
    Photographed in the workshop, in the light it was made in. No styling, no retouching beyond the dust.
  </p>
</div>
```

### 7.3 the lookbook's pair of plates

Alternating 7/5 and 5/7 pairs break the grid into a rhythm without a single animation:

```html
<section class="section container" aria-label="Two pieces">
  <div class="grid" style="grid-template-columns:minmax(0,7fr) minmax(0,5fr);gap:48px;align-items:end">
    <figure style="margin:0">
      <div class="plate plate--land"><img src="img/bench.webp" width="1200" height="800" alt="A workbench seen from the doorway, tools in a row, one lamp lit."></div>
      <figcaption class="luxe-label" style="margin-top:10px">Bench three</figcaption>
    </figure>
    <figure style="margin:0">
      <div class="plate plate--portrait"><img src="img/hand.webp" width="800" height="1000" alt="A hand holding a ring against a window."></div>
      <figcaption class="luxe-label" style="margin-top:10px">The setting, checked</figcaption>
    </figure>
  </div>
</section>
```

### 7.4 the lookbook caption vocabulary

| caption | verdict |
|---|---|
| `The Signet` | good: the piece |
| `The workshop, 7:20` | good: the place and the hour |
| `18k, beaten` | good: the material and the finish |
| `Our beautiful craft` | no |
| `Timeless elegance` | no |
| `Shot on location in Portugal` | no: the camera is not the subject |

---

## 8 · the bespoke commission

A commission is the opposite of a checkout: it begins with a conversation and a drawing. The page gives the
process in six steps and one form, and never a price list.

### 8.1 the six steps, using `.steps`

```html
<section class="section container" aria-labelledby="bespoke-h">
  <div class="section-head">
    <p class="t-label">Bespoke</p>
    <h2 id="bespoke-h" class="t-h2">one stone, drawn with you</h2>
  </div>
  <ol class="steps grid grid-3">
    <li><strong>The conversation</strong><p class="t-sm t-muted" style="margin-top:4px">An hour in the workshop, or a call. What it is for, who it is for, and the budget, said out loud.</p></li>
    <li><strong>The drawing</strong><p class="t-sm t-muted" style="margin-top:4px">Two drawings on paper, in pencil, posted to you. One is redrawn until it is right.</p></li>
    <li><strong>The stone</strong><p class="t-sm t-muted" style="margin-top:4px">Three stones are shown, at three prices. You choose one, or none.</p></li>
    <li><strong>The bench</strong><p class="t-sm t-muted" style="margin-top:4px">Six to ten weeks. One photograph at the casting, one at the setting.</p></li>
    <li><strong>The hand-over</strong><p class="t-sm t-muted" style="margin-top:4px">In the workshop, or by post in a leather case, with the valuation.</p></li>
    <li><strong>After</strong><p class="t-sm t-muted" style="margin-top:4px">A setting check every year, free, for as long as the piece exists.</p></li>
  </ol>
</section>
```

`.steps` in tokens.css is a three-column grid, so six steps make two rows of three. Write six or write three.

### 8.2 the commission form, four fields

```html
<form class="card" id="commission" novalidate>
  <div class="card__head">
    <div>
      <h2 class="card__title">Begin a commission</h2>
      <p class="card__meta">one reply, from the bench · usually within two days</p>
    </div>
  </div>
  <div class="card__body stack">
    <div class="field">
      <label class="field__label" for="c-what">What it is, and who for</label>
      <textarea class="textarea" id="c-what" name="what" rows="3" required
                aria-describedby="c-what-hint"></textarea>
      <p class="field__hint" id="c-what-hint">A stone you already have, a drawing, a photograph of something old.</p>
    </div>
    <div class="field-row">
      <div class="field">
        <label class="field__label" for="c-budget">Budget, at a guess</label>
        <select class="select" id="c-budget" name="budget">
          <option value="u1500">Under $1,500</option>
          <option value="u3000">$1,500 to $3,000</option>
          <option value="u6000">$3,000 to $6,000</option>
          <option value="over">Above $6,000</option>
          <option value="unsure">Not sure yet</option>
        </select>
      </div>
      <div class="field">
        <label class="field__label" for="c-when">Wanted by</label>
        <input class="input" type="date" id="c-when" name="when">
      </div>
    </div>
    <div class="field">
      <label class="field__label" for="c-email">Email</label>
      <input class="input" type="email" id="c-email" name="email" required autocomplete="email">
    </div>
    <p class="field__error" id="c-error" role="alert"></p>
  </div>
  <div class="card__foot">
    <p class="t-xs t-muted">No deposit is taken here. The bench replies first, then the drawing.</p>
    <button class="btn btn--primary" type="submit">Send the note</button>
  </div>
</form>
```

### 8.3 why a budget field is in the form

A commission with no budget number wastes everybody's month. The field is a select, not a slider, and it
includes `Not sure yet` so nobody is forced to guess. A range in a select is the gentlest way to ask for money.

### 8.4 the closing band for a commission

```html
<section class="green-band">
  <div class="container">
    <p class="luxe-label" style="color:var(--lx-gold-on-green)">Commission</p>
    <h2>one stone, drawn with you</h2>
    <p class="t-lede" style="margin:0 auto;max-width:34ch;color:var(--lx-gold-on-green)">
      Six to ten weeks on the bench. A drawing on paper before anything is cut.
    </p>
    <div class="ctas"><a class="btn btn--primary" href="#commission">Begin a commission</a></div>
  </div>
</section>
```

---

# Part two · private clinics and professional services

## 9 · the clinic index

A private clinic's first screen answers three questions: who is this, is it for me, and what does it cost.
Photographs of folded towels answer none of them.

### 9.1 the clinic index hero

```html
<section class="container" aria-labelledby="aveline-h">
  <div class="luxe-head" style="padding:64px 0 24px">
    <p class="luxe-label">Aveline Skin · a private skin clinic</p>
    <div class="ornament" aria-hidden="true"><i></i></div>
    <h1 id="aveline-h">one room, <em>one</em> patient</h1>
    <p class="t-lede">Two practitioners, four rooms above the pharmacy, and appointments of fifty minutes.</p>
    <div class="ctas"><a class="btn btn--primary" href="clinic-visit.html">Ask for a consultation</a></div>
    <div class="atelier-grid" style="margin-top:44px">
      <div><b>50 min</b><span>a first consultation</span></div>
      <div><b>2</b><span>practitioners</span></div>
      <div><b>4 rooms</b><span>one patient at a time</span></div>
    </div>
  </div>
</section>
```

### 9.2 the trust strip that is not a star rating

| trust signal | how a clinic says it | how a shop says it |
|---|---|---|
| registration | `Dr Marta Aveline, GMC 6042118` | `Our expert doctors` |
| length of practice | `fourteen years at this address` | `trusted by thousands` |
| the first appointment | `fifty minutes, in one room` | `same-day appointments` |
| pricing | `a consultation is $180` | `prices from` |
| what it does not do | `we do not sell products from the room` | `shop our range` |
| a real limit | `we do not treat under-18s` | `all ages welcome` |

### 9.3 the four clinic pages

| page | h1 | the one action |
|---|---|---|
| index | `one room, one patient` | `Ask for a consultation` |
| treatments | `what we do, and what we do not` | `Ask a question` |
| the practitioners | `two people, named` | `Ask for a consultation` |
| fees and policies | `what it costs, and what happens if` | `Ask for a consultation` |

### 9.4 what a clinic page must not have

| never | why |
|---|---|
| a before and after gallery | see section 14 |
| a stock photograph of a smiling doctor with a folder | it is a company, not a person |
| `Book now` with a calendar widget | a clinic asks a question first |
| an urgency badge (`Only 3 slots left`) | a clinic is not a seat on a plane |
| a price with an asterisk | the asterisk is an evasion |
| a claim of results | claims have a regulatory life of their own |

---

## 10 · the practitioner page

One person, one room, one paragraph, by permission. The practitioner page is a `.grid--2` with a plate on the
left and a named record on the right.

### 10.1 the practitioner, composed

```html
<section class="section container" aria-labelledby="prac-h">
  <div class="grid" style="grid-template-columns:minmax(0,5fr) minmax(0,7fr);gap:56px;align-items:center">
    <figure style="margin:0">
      <div class="plate plate--portrait">
        <img src="img/marta.webp" width="800" height="1000"
             alt="Dr Marta Aveline at a desk, looking towards a window.">
      </div>
      <figcaption class="luxe-label" style="margin-top:12px">Dr Marta Aveline</figcaption>
    </figure>
    <div>
      <p class="luxe-label">Practitioner · dermatology</p>
      <h2 id="prac-h" class="t-h2" style="margin-top:10px">Dr Marta Aveline</h2>
      <p class="t-sm t-muted" style="margin-top:12px">
        Fourteen years in practice, eleven of them at this address. She trained in Lisbon and Barcelona,
        and her clinic keeps the number of patients low so a consultation is fifty minutes, not twelve.
      </p>
      <dl class="dl" style="margin-top:22px">
        <dt>Registration</dt><dd>GMC 6042118</dd>
        <dt>Qualification</dt><dd>MD Lisbon, 2009; dermatology, 2014</dd>
        <dt>Clinic days</dt><dd>Tuesday, Thursday, Friday</dd>
        <dt>Languages</dt><dd>Portuguese, English, Spanish</dd>
      </dl>
      <a class="btn btn--secondary" href="clinic-visit.html" style="margin-top:20px">Ask for a consultation</a>
    </div>
  </div>
</section>
```

### 10.2 the practitioner page rules

| rule | why |
|---|---|
| the name in the `h2`, and the registration number in the `.dl` | a qualification is checkable; a face is not |
| one plate, of the person, not of the room | the room belongs to the story page |
| no `meet the team` grid of six headshots | two people is a practice; six is a chain |
| no treatment list beside the name | the treatments page does that |
| the clinic days, in words | a visitor books around a weekday, not a slot |
| one line of biography in the first person if the practitioner wrote it | a ghost-written bio reads like a brochure |

### 10.3 the bio, in the practitioner's own voice

```html
<p class="t-body">
  I keep the list short. A patient comes in, we sit down for fifty minutes, and we look at what is actually
  happening to the skin before anything is suggested. Half of those conversations end with no treatment at all.
</p>
```

### 10.4 the practitioner card, for a two-person practice

Two practitioners, one row, two cards with no photographs on them. The plates are on their own pages.

```html
<div class="grid grid-2" style="gap:24px">
  <article class="card">
    <p class="luxe-label">Dermatology</p>
    <h3 class="card__title" style="margin-top:10px">Dr Marta Aveline</h3>
    <p class="card__body" style="margin-top:8px">GMC 6042118 · clinic days Tuesday, Thursday, Friday</p>
    <div class="card__foot">
      <span class="t-xs t-muted">Fifty-minute consultations</span>
      <a class="link-arrow" href="#marta">Read <span aria-hidden="true">→</span></a>
    </div>
  </article>
  <article class="card">
    <p class="luxe-label">Laser and pigment</p>
    <h3 class="card__title" style="margin-top:10px">Ines Barros</h3>
    <p class="card__body" style="margin-top:8px">Clinical lead, laser · clinic days Monday to Wednesday</p>
    <div class="card__foot">
      <span class="t-xs t-muted">Forty-minute reviews</span>
      <a class="link-arrow" href="#ines">Read <span aria-hidden="true">→</span></a>
    </div>
  </article>
</div>
```

---

## 11 · the treatment table

A clinic's treatments page is a table with five columns: what it is, how long, how many sessions, the price, and
how it is decided. That last column is what makes a private clinic trustworthy.

### 11.1 the treatment table

```html
<div class="table-wrap">
  <table class="table luxe-table">
    <caption>Prices include the review appointment. A first consultation is $180 and is deducted from any plan.</caption>
    <thead>
      <tr>
        <th scope="col">Treatment</th>
        <th scope="col">Time</th>
        <th scope="col">Sessions</th>
        <th scope="col" class="num">Price</th>
        <th scope="col">Decided by</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>Consultation</strong><br><span class="t-xs t-muted">a history, a look under the lamp, a plan in writing</span></td>
        <td>50 min</td><td>one</td><td class="num">$180</td><td>the practitioner</td>
      </tr>
      <tr>
        <td><strong>Pigment review</strong><br><span class="t-xs t-muted">a measured comparison, photographed</span></td>
        <td>40 min</td><td>three, six weeks apart</td><td class="num">$260</td><td>the plan</td>
      </tr>
      <tr>
        <td><strong>Laser, one area</strong><br><span class="t-xs t-muted">test patch first, always</span></td>
        <td>30 min</td><td>four to six</td><td class="num">$210</td><td>the test patch</td>
      </tr>
      <tr>
        <td><strong>Mole check</strong><br><span class="t-xs t-muted">dermoscopy, a report to your GP</span></td>
        <td>30 min</td><td>one</td><td class="num">$150</td><td>the practitioner</td>
      </tr>
    </tbody>
  </table>
</div>
```

### 11.2 why the fifth column exists

| column | what it does |
|---|---|
| Treatment | the name, and a line of plain description |
| Time | how long the appointment is, so a visitor can plan a day |
| Sessions | a range, not an upsell |
| Price | one number, no "from" |
| Decided by | who chooses the number of sessions: `the practitioner`, `the plan`, `the test patch` |

A clinic that says `decided by the test patch` is telling the truth about medicine: nobody knows until they
try. That honesty is both an ethical and a commercial position.

### 11.3 the table's caption, three sentences maximum

```html
<caption>
  Prices include the review appointment. A first consultation is $180 and is deducted from any plan.
  Nothing is recommended on the same day as a consultation unless it is a mole check.
</caption>
```

### 11.4 the treatment page head

```html
<div class="section-head">
  <p class="t-label">Treatments</p>
  <h2 class="t-h2">what we do, and what we do not</h2>
  <p class="t-lede" style="margin-top:10px">
    Four things. We do not do injectables, and we do not sell skincare from the room.
  </p>
</div>
```

Naming what a clinic does **not** do is the fastest way to be trusted. Two omissions, stated plainly.

### 11.5 the three-line treatment card, for a page with fewer treatments

```html
<article class="card">
  <div class="card__head">
    <div>
      <p class="luxe-label">Pigment</p>
      <h3 class="card__title" style="margin-top:8px">A measured comparison</h3>
    </div>
    <span class="t-sm mono">$260</span>
  </div>
  <p class="card__body" style="margin-top:10px">Three sessions, six weeks apart. Photographed at each one, in the
    same light, against a grey card. If there is no change by the second, the plan stops.</p>
  <div class="card__foot">
    <span class="t-xs t-muted">40 minutes a session</span>
    <a class="link-arrow" href="clinic-visit.html">Ask <span aria-hidden="true">→</span></a>
  </div>
</article>
```

---

## 12 · the consultation form

A clinic asks about the patient before it asks about the calendar. The form is a consultation request, not a
booking, and its fields are the ones a practitioner would ask on the phone.

### 12.1 the consultation form

```html
<form class="card" id="consult" novalidate>
  <div class="card__head">
    <div>
      <h2 class="card__title">Ask for a consultation</h2>
      <p class="card__meta">read by a practitioner · answered within two working days</p>
    </div>
  </div>
  <div class="card__body stack">
    <div class="field">
      <label class="field__label" for="k-about">What you would like looked at</label>
      <textarea class="textarea" id="k-about" name="about" rows="3" required
                aria-describedby="k-about-hint"></textarea>
      <p class="field__hint" id="k-about-hint">A sentence is enough. Two or three is better.</p>
    </div>
    <div class="field-row">
      <div class="field">
        <label class="field__label" for="k-when">When you started to notice it</label>
        <select class="select" id="k-when" name="when">
          <option value="weeks">A few weeks</option>
          <option value="months">A few months</option>
          <option value="years">More than a year</option>
          <option value="always">As long as you remember</option>
        </select>
      </div>
      <div class="field">
        <label class="field__label" for="k-tried">What you have tried</label>
        <input class="input" type="text" id="k-tried" name="tried" placeholder="A cream, a course, nothing">
      </div>
    </div>
    <label class="check">
      <input type="checkbox" id="k-gp" name="gp">
      <span class="check__text">
        <span>I have seen my GP about this</span>
        <small>A mole that has changed, or anything bleeding, should be seen by a GP first.</small>
      </span>
    </label>
    <div class="field">
      <label class="field__label" for="k-email">Email</label>
      <input class="input" type="email" id="k-email" name="email" required autocomplete="email">
    </div>
    <p class="field__error" id="k-error" role="alert"></p>
  </div>
  <div class="card__foot">
    <p class="t-xs t-muted">Nothing here is a medical record. The record begins in the room.</p>
    <button class="btn btn--primary" type="submit">Send the request</button>
  </div>
</form>
```

### 12.2 the five fields a clinic actually needs

| field | why | never |
|---|---|---|
| what to look at | the practitioner triages before the appointment | a symptom checklist of forty boxes |
| when it started | duration changes the urgency | a date picker for a symptom |
| what has been tried | avoids repeating a failed course | a free-text field of 4,000 characters |
| GP checkbox | the safety route for anything urgent | a `Do you have insurance?` field |
| email | the reply | a phone field on a first contact |

### 12.3 the medical disclaimer, written by a human

```html
<div class="alert" role="note">
  <div>
    <p><strong>If a mole has changed shape, colour or size, or is bleeding, see your GP this week.</strong>
      This form is for a private consultation and is not a route to urgent care.</p>
  </div>
</div>
```

One alert, at the top of the form, with the actual instruction. Not a paragraph of legal prose at the foot of
the page in 12px grey.

### 12.4 the confirmation, and what happens next

```html
<div class="alert alert--ok" role="status" id="consult-sent" hidden>
  <div>
    <p><strong>Received.</strong> A practitioner reads this on the next working day and replies by email with
      two or three possible appointments.</p>
    <p class="t-xs t-muted" style="margin-top:6px">The consultation is fifty minutes and $180.</p>
  </div>
</div>
```

### 12.5 the "what happens in the room" block

A first consultation is frightening. Describe it in four lines, using a `.dl`:

```html
<dl class="dl">
  <dt>Minutes 1 to 10</dt><dd>a history: what you have noticed, what you use, what runs in the family</dd>
  <dt>Minutes 10 to 30</dt><dd>a look under the lamp, and a photograph if a comparison will help</dd>
  <dt>Minutes 30 to 45</dt><dd>what it might be, and what could be done about it</dd>
  <dt>Minutes 45 to 50</dt><dd>a plan in writing, including the plan of doing nothing</dd>
</dl>
```

---

## 13 · fees, insurance and cancellation

Three sentences build a practice: what it costs, what insurance does, and what happens if you cannot come.
Write them as prose, then the details as a table.

### 13.1 the fees block

```html
<section class="section container" aria-labelledby="fees-h">
  <div class="section-head">
    <p class="t-label">Fees</p>
    <h2 id="fees-h" class="t-h2">what it costs, and what happens if</h2>
  </div>
  <div class="grid grid-2" style="gap:48px;align-items:start">
    <div class="stack">
      <p class="t-body">
        A consultation is $180 for fifty minutes and is deducted from any plan agreed that day.
        A review is $90. Prices on the treatments page include the review.
      </p>
      <p class="t-body">
        We do not bill insurance directly. You are given a receipt with the codes your insurer needs, on the
        day, and you claim it back yourself.
      </p>
      <p class="t-body">
        A change of appointment is free with two days' notice. Inside two days the room is charged at half,
        because the room was held.
      </p>
    </div>
    <dl class="dl">
      <dt>Consultation</dt><dd>$180, fifty minutes</dd>
      <dt>Review</dt><dd>$90, twenty minutes</dd>
      <dt>Receipt</dt><dd>on the day, with insurer codes</dd>
      <dt>Change</dt><dd>free to two days before</dd>
      <dt>Late change</dt><dd>half the room, charged once</dd>
      <dt>Missed</dt><dd>the full room, and a conversation</dd>
    </dl>
  </div>
</section>
```

### 13.2 the cancellation table, with three rows only

| notice | charge | wording |
|---|---|---|
| two days or more | nothing | `Free. The room goes to someone else.` |
| inside two days | half | `Half, charged once. We will say so before we do it.` |
| no notice | full | `The full room. A second time, we ask for a deposit on the next.` |

Three rows. A clinic that prints a seven-row cancellation matrix has a lawyer in the room.

### 13.3 the deposit rule, if there is one

```html
<p class="t-sm t-muted">
  A deposit is asked for only after a missed appointment, and it is $40, taken off the next consultation.
  Nobody is asked for a card on a first enquiry.
</p>
```

### 13.4 the insurance sentence, written for the patient

| the clinic voice | the insurance voice |
|---|---|
| `We do not bill insurers directly.` | `We accept most major insurers.` |
| `A receipt with the codes, on the day.` | `Claim back easily.` |
| `You claim it back yourself.` | `Hassle-free reimbursement.` |

The clinic voice is shorter and tells the patient exactly what to do with their hands.

---

## 14 · before and after, and why not

A before-and-after gallery is the standard furniture of a cosmetic clinic page, and it is the first thing to
remove in this style. Three reasons, in the order a practitioner gives them.

### 14.1 the three reasons

1. **It cannot be honest.** Lighting, angle, expression and the camera's white balance change a face more
   than most treatments do. Two photographs cannot prove a cause.
2. **It is not consent.** A patient who agrees to a photograph on the day of treatment has not agreed to
   it being on the internet in five years, beside a price.
3. **It sells to the wrong person.** The reader who responds to a before-and-after is responding to a
   promise, not to a consultation.

### 14.2 what goes there instead

| instead of | put |
|---|---|
| a before-and-after slider | the treatment table's `Decided by` column |
| a gallery of results | a photograph of the room, empty |
| a testimonial with initials | `what happens in the room`, in four lines |
| a count of procedures | `four hundred consultations a year` is not a boast, it is a limit |

### 14.3 the clinical photograph, kept in the room

A clinic *does* photograph. The photographs live in the record, they are taken in the same light, with a grey
card, and they are shown to that patient and nobody else.

```html
<div class="panel">
  <p class="luxe-label">The record</p>
  <p class="t-sm" style="margin-top:8px">
    A photograph is taken only when a comparison will help, always against a grey card and in the same light.
    It stays in your record. It is never published, and it is deleted when you ask.
  </p>
</div>
```

### 14.4 the testimonial rule

If a clinic prints a testimonial it is one sentence, attributed by first name and year, with the patient's
written permission on file. Never a star rating, never a carousel of five quotes.

```html
<blockquote class="quote">
  <p>The consultation ended with no treatment at all, and a note to come back in a year. I have never been
    so relieved to leave with nothing.</p>
  <cite>H., consultation of March 2026</cite>
</blockquote>
```

---

## 15 · professional services

Chartered surveyors, chambers, an accountant's practice: the same page pattern, a different record. The record
is the credential, the fee basis, and the named person.

### 15.1 the practice index hero

```html
<section class="container" aria-labelledby="arden-h">
  <div class="luxe-head" style="padding:64px 0 24px">
    <p class="luxe-label">Arden &amp; Kettle · chartered surveyors</p>
    <div class="ornament" aria-hidden="true"><i></i></div>
    <h1 id="arden-h">a measured opinion, in <em>writing</em></h1>
    <p class="t-lede">Building surveys, party walls and dilapidations, for people buying one house at a time.</p>
    <div class="ctas"><a class="btn btn--primary" href="service-visit.html">Ask about a survey</a></div>
    <div class="atelier-grid" style="margin-top:44px">
      <div><b>RICS</b><span>registered practice</span></div>
      <div><b>9 days</b><span>from instruction to report</span></div>
      <div><b>2</b><span>surveyors</span></div>
    </div>
  </div>
</section>
```

### 15.2 the services table with a fee basis

| service | what it is | time | fee basis |
|---|---|---|---|
| Building survey | a full inspection, room by room | 4 hours on site | from $780, by floor area |
| Homebuyer report | a shorter inspection, a rating per element | 2 hours | $520 |
| Party wall | a boundary award, with drawings | 3 to 6 weeks | per notice, quoted |
| Dilapidations | a schedule of the work due at the end of a lease | 2 days on site | a fixed fee, quoted |

```html
<div class="table-wrap">
  <table class="table luxe-table">
    <caption>Fees exclude travel beyond twenty miles, and VAT, which is shown on the quote.</caption>
    <thead>
      <tr><th scope="col">Service</th><th scope="col">Time on site</th><th scope="col">Fee basis</th><th scope="col" class="num">From</th></tr>
    </thead>
    <tbody>
      <tr><td><strong>Building survey</strong><br><span class="t-xs t-muted">a full inspection, room by room</span></td><td>4 hours</td><td>floor area</td><td class="num">$780</td></tr>
      <tr><td><strong>Homebuyer report</strong><br><span class="t-xs t-muted">a rating per element, no dilapidations advice</span></td><td>2 hours</td><td>fixed</td><td class="num">$520</td></tr>
      <tr><td><strong>Party wall</strong><br><span class="t-xs t-muted">a boundary award, with drawings</span></td><td>2 visits</td><td>per notice</td><td class="num">quoted</td></tr>
      <tr><td><strong>Dilapidations</strong><br><span class="t-xs t-muted">a schedule of work due at the end of a lease</span></td><td>2 days</td><td>fixed</td><td class="num">quoted</td></tr>
    </tbody>
  </table>
</div>
```

### 15.3 the fee basis column is the whole page

A professional cannot put a price on a survey — it depends on the house. So the table puts a fee *basis* in the
column next to a real starting number. `quoted` is allowed when it is true; `POA` is not, because it tells the
reader nothing. `quoted` is followed by a line that says how the quote is made:

```html
<p class="t-sm t-muted" style="margin-top:12px">
  A quote is three lines: the fee, the travel, and the VAT. It is valid for ninety days and it does not change
  unless the building turns out to be longer than the drawing.
</p>
```

### 15.4 the named person, at the foot of every service

| the firm | the person |
|---|---|
| `Arden & Kettle` | `Hugh Kettle, MRICS, your surveyor on site` |
| a solicitor's practice | `the partner whose name is on the letter` |
| an accountant | `the partner who signs your accounts` |

A professional appointment is with a person, not a firm. Name them in a `.t-sm`, one line:

```html
<p class="t-xs t-muted" style="margin-top:10px">Hugh Kettle, MRICS, is on site for every building survey.</p>
```

---

## 16 · credentials and the language of claims

The style is quiet, and quiet is a compliance asset. The table below replaces the phrases that a regulator
would ask a practice to remove.

### 16.1 the language table

| never | instead |
|---|---|
| `the best surveyors in the county` | `a two-person practice, RICS registered since 2011` |
| `no one knows a house like we do` | `we have surveyed 312 houses in this borough` |
| `guaranteed to save you money` | `the report names the work due in the next five years` |
| `trusted by over 2,000 clients` | `two surveyors, nine days, one report` |
| `award-winning service` | `RICS accredited where the work requires it` |
| `we always deliver on time` | `nine days from instruction, unless a roof is closed` |
| `100% satisfaction` | `if the report misses something, we return to the house` |

### 16.2 the credential block, in `.dl`

```html
<dl class="dl">
  <dt>Practice</dt><dd>RICS registered, no. 114802</dd>
  <dt>Professional</dt><dd>Hugh Kettle, MRICS</dd>
  <dt>Insurance</dt><dd>professional indemnity, $2m</dd>
  <dt>Regulator</dt><dd>RICS, and the complaints procedure printed on the report</dd>
  <dt>Records</dt><dd>kept for fifteen years</dd>
</dl>
```

### 16.3 the complaints sentence

A practice that prints its complaints route is a practice that has one. One sentence, at the foot of the
fees section:

```html
<p class="t-sm t-muted">
  If a report is wrong, write to the person who signed it. If that fails, the practice's complaints
  procedure goes to RICS, and the details are printed on the last page of every report.
</p>
```

### 16.4 the case-note block, three lines

A professional's proof is a case, not a testimonial. Three lines, no client name:

```html
<div class="panel">
  <p class="luxe-label">A case, October 2026</p>
  <p class="t-sm" style="margin-top:8px">
    A Georgian terrace in the north of the borough, three storeys, a new roof in 2019. The survey found
    rising damp under the front bay that the seller's report had missed. The buyer negotiated $14,000 off.
  </p>
  <p class="t-xs t-muted" style="margin-top:8px">Reported with the buyer's permission. No names, no address.</p>
</div>
```

A case note is a paragraph with a date, a fact and an outcome. It contains no client name, no photograph, and no
adjective.

---

# Part three · portfolios and enquiry flows

## 17 · the project page

An architecture or interiors portfolio page has a different job from a product page: it has to show a *decision*.
Four parts do that, in this order: the site, the brief, the materials, the drawings.

### 17.1 the project page, composed

```html
<main id="main">
  <section class="container" aria-labelledby="proj-h">
    <div class="luxe-head" style="padding:64px 0 24px">
      <p class="luxe-label">House in Melres · completed 2025</p>
      <div class="ornament" aria-hidden="true"><i></i></div>
      <h1 id="proj-h">a house that faces <em>south</em></h1>
      <p class="t-lede">Rebuilt from a ruined granite shell, with one room added and nothing taken away.</p>
    </div>
  </section>

  <section class="container" aria-label="The house">
    <figure style="margin:0">
      <div class="plate plate--wide">
        <img src="img/melres-1.webp" width="1600" height="900"
             alt="A stone house facing south, two storeys, shutters open on the upper floor.">
      </div>
      <figcaption class="luxe-label" style="margin-top:12px">The south elevation, April 2025</figcaption>
    </figure>
  </section>

  <section class="section container" aria-labelledby="brief-h">
    <div class="section-head">
      <p class="t-label">The brief</p>
      <h2 id="brief-h" class="t-h2">three rooms and a wall</h2>
    </div>
    <div class="grid grid-2" style="gap:48px;align-items:start">
      <div class="stack">
        <p class="t-body">A couple, two children, a house that had stood empty for nine years. The granite shell
          was sound. The roof was not. The brief was three rooms, one of them a kitchen, and a wall kept between
          the old and the new so the join could be seen.</p>
        <p class="t-body">The site faces south and slopes by 2.4 metres. The house was dug into the slope, so
          the kitchen sits half a level below the garden and its window runs the full twenty metres of the wall.</p>
      </div>
      <dl class="dl">
        <dt>Site</dt><dd>a granite shell on a south slope</dd>
        <dt>Area</dt><dd>186m², 42m² added</dd>
        <dt>Brief</dt><dd>three rooms, a wall, a kitchen below the garden</dd>
        <dt>Time</dt><dd>22 months from survey to keys</dd>
        <dt>Build</dt><dd>one contractor, six trades, no subcontract chain</dd>
      </dl>
    </div>
  </section>

  <section class="section container" aria-labelledby="mat-h">
    <div class="section-head">
      <p class="t-label">Materials</p>
      <h2 id="mat-h" class="t-h2">five things, used twice</h2>
    </div>
    <div class="table-wrap">
      <table class="table luxe-table">
        <thead>
          <tr><th scope="col">Material</th><th scope="col">Where</th><th scope="col">Why</th></tr>
        </thead>
        <tbody>
          <tr><td><strong>Granite</strong></td><td>the old shell, reused</td><td>it was there; it had a hundred years left</td></tr>
          <tr><td><strong>Lime plaster</strong></td><td>every new wall</td><td>the stone has to breathe</td></tr>
          <tr><td><strong>Pale oak</strong></td><td>stairs, doors, sills</td><td>one joinery, one timber, one colour</td></tr>
          <tr><td><strong>Plywood, unpainted</strong></td><td>the kitchen, the cupboards</td><td>it takes a mark and keeps it</td></tr>
          <tr><td><strong>Brass</strong></td><td>taps, the stair rail, the window catches</td><td>it ages in the same direction as the stone</td></tr>
        </tbody>
      </table>
    </div>
  </section>

  <section class="section container" aria-label="The kitchen">
    <div class="grid grid-2" style="gap:18px">
      <figure style="margin:0">
        <div class="plate plate--land"><img src="img/melres-2.webp" width="1200" height="800" alt="A long kitchen window facing the garden, a plywood worktop below it."></div>
        <figcaption class="luxe-label" style="margin-top:10px">The kitchen, looking south</figcaption>
      </figure>
      <figure style="margin:0">
        <div class="plate plate--land"><img src="img/melres-3.webp" width="1200" height="800" alt="A pale oak stair turning once, a brass rail on the wall."></div>
        <figcaption class="luxe-label" style="margin-top:10px">The stair, at the join</figcaption>
      </figure>
    </div>
  </section>
</main>
```

### 17.2 the project page's four headings

| heading | what it must contain | never |
|---|---|---|
| the site | orientation, slope, what was already there | `a stunning location` |
| the brief | what the client asked for, in their words if possible | `a bespoke solution` |
| the materials | a table of five materials and where they went | a mood board of ten swatches |
| the drawings | one plan, one section, in SVG line work | a 3D render |

### 17.3 the drawing block

```html
<section class="section container" aria-labelledby="draw-h">
  <div class="section-head">
    <p class="t-label">Drawings</p>
    <h2 id="draw-h" class="t-h2">one plan, one section</h2>
  </div>
  <div class="grid grid-2" style="gap:36px;align-items:start">
    <figure style="margin:0">
      <div class="plate plate--square" style="background:var(--bg);padding:24px">
        <svg viewBox="0 0 200 200" role="img" aria-label="A ground floor plan: a long rectangle divided into three rooms.">
          <g fill="none" stroke="currentColor" stroke-width="1.4">
            <rect x="20" y="40" width="160" height="120"/>
            <path d="M76 40v120M132 40v120"/>
            <path d="M76 96h18M114 96h18"/>
          </g>
        </svg>
      </div>
      <figcaption class="luxe-label" style="margin-top:10px">Ground floor · 1:100</figcaption>
    </figure>
    <figure style="margin:0">
      <div class="plate plate--square" style="background:var(--bg);padding:24px">
        <svg viewBox="0 0 200 200" role="img" aria-label="A section through the house, showing the slope and the lower kitchen.">
          <g fill="none" stroke="currentColor" stroke-width="1.4">
            <path d="M16 150h168"/>
            <path d="M40 150V74h120v76"/>
            <path d="M40 112h120"/>
            <path d="M16 150L200 108"/>
          </g>
        </svg>
      </div>
      <figcaption class="luxe-label" style="margin-top:10px">Section · 1:100</figcaption>
    </figure>
  </div>
</section>
```

Drawings are `stroke="currentColor"`, no fill, no numbers. A portfolio's drawing block is an index of ideas, not
a set of construction documents.

### 17.4 what a project page never says

| never | why |
|---|---|
| `a unique and innovative design` | every practice says it, so it says nothing |
| a square-metre count without a price | a portfolio is not a quote |
| a render | a render hides the decisions a drawing shows |
| the client's name | privacy, unless written permission is on file |
| a before photograph on the same plate | it is a before-and-after in another field |
| a stock photograph of a plant against a wall | the same trick as a tick list |

---

## 18 · the index of works

The index of works is a table, ordered by year, descending. Twenty projects is a portfolio; the table is the
whole thing, and each row links to a project page.

### 18.1 the index table

```html
<div class="table-wrap card">
  <div class="card__head">
    <div>
      <h2 class="card__title">Works, 2019 to 2027</h2>
      <p class="card__meta">nineteen projects · four built, two on site</p>
    </div>
    <a class="btn btn--secondary btn--sm" href="arch-visit.html">Write to the studio</a>
  </div>
  <table class="table luxe-table">
    <caption>Ordered by completion. A project older than 2019 is on the studio page.</caption>
    <thead>
      <tr>
        <th scope="col">Project</th>
        <th scope="col">Type</th>
        <th scope="col">Place</th>
        <th scope="col">Year</th>
        <th scope="col" class="num"><span class="sr-only">Page</span></th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>The Sandy House</strong><br><span class="t-xs t-muted">a roof added, no wall moved</span></td>
        <td>house</td><td>Vila Nova</td><td>2027</td>
        <td class="num"><a class="link-arrow" href="#sandy">Read <span aria-hidden="true">→</span></a></td>
      </tr>
      <tr>
        <td><strong>House in Melres</strong><br><span class="t-xs t-muted">a granite shell, one room added</span></td>
        <td>house</td><td>Melres</td><td>2025</td>
        <td class="num"><a class="link-arrow" href="#melres">Read <span aria-hidden="true">→</span></a></td>
      </tr>
      <tr>
        <td><strong>Rua do Ferro 4</strong><br><span class="t-xs t-muted">three flats, one stair</span></td>
        <td>housing</td><td>Porto</td><td>2023</td>
        <td class="num"><a class="link-arrow" href="#ferro">Read <span aria-hidden="true">→</span></a></td>
      </tr>
      <tr>
        <td><strong>The Reading Room</strong><br><span class="t-xs t-muted">a library in a chapel</span></td>
        <td>public</td><td>Coimbra</td><td>2021</td>
        <td class="num"><a class="link-arrow" href="#reading">Read <span aria-hidden="true">→</span></a></td>
      </tr>
    </tbody>
  </table>
</div>
```

### 18.2 the index table's rules for a portfolio

| rule | why |
|---|---|
| year column, descending | the practice's development is the story |
| a `Type` column | a reader arrives looking for one kind of work |
| the note under the name | one phrase: the single move the project makes |
| built versus on site, in the meta | honesty about the studio's own list |
| no photographs in the index | the plates live in the project page |
| the caption points at older work | a portfolio is bigger than one page |

### 18.3 the alternative: the index as plates

A gallery index — a grid of six plates with captions — is also legal, but only for the twelve best projects and
only with captions that name the place:

```html
<section class="section container" aria-label="Selected work">
  <div class="grid grid-3" style="gap:18px">
    <a href="#melres" style="text-decoration:none">
      <figure style="margin:0">
        <div class="plate plate--land"><img src="img/w1.webp" width="900" height="600" alt="A granite house facing a south slope."></div>
        <figcaption class="luxe-label" style="margin-top:10px">House in Melres · 2025</figcaption>
      </figure>
    </a>
  </div>
</section>
```

A link wrapping a figure is legal and accessible as long as the link has an accessible name: the image's `alt`
and the caption provide it. Do not wrap the whole thing in a clickable `div`.

---

## 19 · drawings and plans in SVG

An architecture page needs line work, and line work is the one illustration this style permits. Four rules:
`stroke="currentColor"`, no fill, one stroke weight, and an `aria-label`.

### 19.1 the four drawing rules

| rule | value |
|---|---|
| stroke | `currentColor`, so the drawing takes `--fg` or `--muted` |
| weight | 1.4 in a 200-unit viewBox, 0.9 for detail |
| fill | none, except a hatched area drawn as a second path |
| label | `role="img"` with an `aria-label` in a sentence |

### 19.2 a plan, hand-written

```html
<svg viewBox="0 0 200 160" role="img" aria-label="Plan of three rooms in a row, with a door from the hall into the kitchen.">
  <g fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="square">
    <rect x="14" y="24" width="172" height="112"/>
    <path d="M70 24v112M132 24v112"/>
    <path d="M70 84h16M116 84h16"/>
    <path d="M104 136v-22a10 10 0 0 1 10-10"/>
  </g>
  <g fill="none" stroke="currentColor" stroke-width=".9" opacity=".55">
    <path d="M24 40h36v20H24zM24 76h36v20H24z"/>
  </g>
</svg>
```

### 19.3 a section through a slope

```html
<svg viewBox="0 0 240 160" role="img" aria-label="Section through a house on a slope, the kitchen a half level below the garden.">
  <g fill="none" stroke="currentColor" stroke-width="1.4">
    <path d="M10 132h220"/>
    <path d="M56 132V58h100v74"/>
    <path d="M56 98h100"/>
    <path d="M10 132L230 96"/>
    <path d="M156 58v74"/>
  </g>
</svg>
```

### 19.4 a material hatch, as an SVG pattern

A hatch is a pattern of lines; on this palette it is ink at 40% and nothing else.

```html
<svg viewBox="0 0 120 60" role="img" aria-label="A hatch standing for the existing stone wall.">
  <defs>
    <pattern id="stone" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
      <line x1="0" y1="0" x2="0" y2="8" stroke="currentColor" stroke-width="1"/>
    </pattern>
  </defs>
  <rect x="6" y="6" width="108" height="48" fill="url(#stone)" stroke="currentColor" stroke-width="1.4"/>
</svg>
```

### 19.5 scale without numbers

| drawing | viewBox | stroke | detail |
|---|---|---|---|
| a whole house elevation | 240 × 160 | 1.4 | 4 paths |
| a floor plan | 200 × 160 | 1.4 | 6 paths, one arc for a door |
| a joinery detail | 120 × 120 | 0.9 | 8 paths, one hatch |
| a site plan | 240 × 240 | 1.4 | 5 paths, one hatched boundary |

### 19.6 the accessible drawing wrapper

```html
<figure style="margin:0">
  <div style="padding:24px;border:1px solid var(--line);border-radius:var(--radius-panel);color:var(--fg-2)">
    <svg viewBox="0 0 200 160" role="img" aria-label="Plan of three rooms in a row, with a door from the hall into the kitchen.">
      <g fill="none" stroke="currentColor" stroke-width="1.4">
        <rect x="14" y="24" width="172" height="112"/>
        <path d="M70 24v112M132 24v112"/>
      </g>
    </svg>
  </div>
  <figcaption class="luxe-label" style="margin-top:10px">Ground floor · 1:100</figcaption>
</figure>
```

A drawing with no `aria-label` is announced as "image" and nothing more. The label is a sentence, not a list of
coordinates.

---

## 20 · the materials palette

Every interiors or architecture practice ends up needing a swatch table. Here the swatches are **bordered squares
of tint declared as tokens** — never gold fills, never a rainbow.

### 20.1 the swatch table

```html
<table class="table luxe-table">
  <caption>Five finishes used throughout the house. The square shows the colour at full strength;
    every other surface in the house is one of the five at 20%.</caption>
  <thead>
    <tr><th scope="col">Finish</th><th scope="col">Where</th><th scope="col">Notes</th></tr>
  </thead>
  <tbody>
    <tr>
      <td><span style="display:inline-block;width:14px;height:14px;border:1px solid var(--line);background:var(--bg-2);vertical-align:-2px;margin-right:8px"></span><strong>Lime wash</strong></td>
      <td>every new wall</td><td>matte, uneven, takes light</td>
    </tr>
    <tr>
      <td><span style="display:inline-block;width:14px;height:14px;border:1px solid var(--line);background:var(--surface);vertical-align:-2px;margin-right:8px"></span><strong>Pale oak</strong></td>
      <td>stairs, doors, sills</td><td>one joinery, one timber</td>
    </tr>
    <tr>
      <td><span style="display:inline-block;width:14px;height:14px;border:1px solid var(--line-2);background:var(--bg);vertical-align:-2px;margin-right:8px"></span><strong>Brass</strong></td>
      <td>taps, rail, catches</td><td>ages with the stone</td>
    </tr>
    <tr>
      <td><span style="display:inline-block;width:14px;height:14px;border:1px solid var(--line);background:var(--muted);vertical-align:-2px;margin-right:8px"></span><strong>Granite</strong></td>
      <td>the old shell</td><td>reused, not repointed</td>
    </tr>
  </tbody>
</table>
```

### 20.2 the swatch rules

| rule | why |
|---|---|
| the square is 14px with a 1px `--line` border | a swatch without a border dissolves into the ivory |
| the swatch sits inside the name cell, not in its own column | a material name and its colour are one fact |
| no gold fill | gold is a hairline colour; a gold swatch is a lie about the material |
| the caption explains the 20% rule | a palette is a system, not a list |
| a fourth table column is the limit | `Where` and `Notes` are the two a reader uses |

### 20.3 the palette as a list of names, no swatches

If the practice does not want squares at all, the material list is a `.dl` — still legal, and quieter:

```html
<dl class="dl">
  <dt>Lime wash</dt><dd>every new wall: matte, uneven, takes light</dd>
  <dt>Pale oak</dt><dd>stairs, doors, sills: one joinery, one timber</dd>
  <dt>Brass</dt><dd>taps, rail, catches: it ages with the stone</dd>
  <dt>Granite</dt><dd>the old shell: reused, not repointed</dd>
  <dt>Plywood</dt><dd>kitchen and cupboards: unpainted, it keeps a mark</dd>
</dl>
```

### 20.4 the finish note, for a client meeting

```html
<div class="panel">
  <p class="luxe-label">Finish note · 14 March 2027</p>
  <p class="t-sm" style="margin-top:8px">
    The lime wash is mixed on site from one bag and one bucket, so the walls vary by a tone between rooms.
    That variation is the finish. A single batch in a single tone would read as plasterboard.
  </p>
</div>
```

---

## 21 · pricing without ecommerce clutter

Pricing for a service is three ways in and one featured. No toggle, no annual discount badge, no currency
switcher, no comparison matrix with twenty ticks.

### 21.1 the pricing head

```html
<section class="section container" aria-labelledby="price-h">
  <div class="section-head">
    <p class="t-label">Fees</p>
    <h2 id="price-h" class="t-h2">three ways to begin</h2>
    <p class="t-lede" style="margin-top:10px">
      Every fee is quoted in writing before anything starts, and the quote is valid for ninety days.
    </p>
  </div>
```

### 21.2 the three plans, for a surveyor

```html
  <div class="pricing grid grid-3">
    <article class="plan">
      <div class="plan__name">Homebuyer report</div>
      <div class="plan__price">$520<small>fixed</small></div>
      <p class="t-sm t-muted" style="margin-top:6px">For a house under fifty years old, in ordinary order.</p>
      <ul class="plan__list">
        <li>Two hours on site, one surveyor</li>
        <li>A rating for each element</li>
        <li>A written report in nine days</li>
        <li>One call to talk it through</li>
      </ul>
      <a class="btn btn--secondary btn--block" href="service-visit.html">Ask about this</a>
    </article>
    <article class="plan plan--featured">
      <div class="plan__name">Building survey</div>
      <div class="plan__price">$780<small>from</small></div>
      <p class="t-sm t-muted" style="margin-top:6px">For an old house, or one with a roof that worries you.</p>
      <ul class="plan__list">
        <li>Four hours on site, room by room</li>
        <li>A schedule of work for five years</li>
        <li>Photographs, in the report</li>
        <li>Two calls, and one return visit</li>
      </ul>
      <a class="btn btn--primary btn--block" href="service-visit.html">Ask about this</a>
    </article>
    <article class="plan">
      <div class="plan__name">Party wall</div>
      <div class="plan__price">quoted<small>per notice</small></div>
      <p class="t-sm t-muted" style="margin-top:6px">For work to a shared wall, with a neighbour's agreement.</p>
      <ul class="plan__list">
        <li>A notice and a schedule</li>
        <li>Drawings, if the work needs them</li>
        <li>One visit, then an award</li>
        <li>The fee is quoted before the first letter</li>
      </ul>
      <a class="btn btn--secondary btn--block" href="service-visit.html">Ask about this</a>
    </article>
  </div>
```

### 21.3 the pricing rules that keep the page quiet

| rule | why |
|---|---|
| three plans, one featured | `--featured` carries a 2px gold border, nothing else |
| `<small>` holds the unit | `fixed`, `from`, `per notice`; never a footnote marker |
| four items per list | a fifth is a feature list |
| no monthly/yearly toggle | a service is not a subscription |
| no currency switcher | one currency, said in the caption |
| one line under the grid, not a wall | the line carries the promise and the exception |
| the `from` is honest | `from $780` sits beside `floor area` in the services table |

### 21.4 the line under the grid

```html
  <p class="t-sm t-muted" style="text-align:center;margin-top:16px">
    Every fee excludes VAT, which is shown on the quote. Travel is free within twenty miles of the borough.
  </p>
</section>
```

### 21.5 the pricing FAQ, two questions only

| question | answer |
|---|---|
| Is the price fixed? | `The report is fixed. A quote for a survey changes only if the building is longer than the drawing.` |
| Can I pay in instalments? | `A third on instruction, a third on the draft, a third on the report.` |

Two. The third question is always an objection the questions page answers better.

---

## 22 · the enquiry that replaces the cart

The cart is gone, so the enquiry carries its weight. One form, on the page, five questions and a promise about
the reply.

### 22.1 the five-question enquiry

```html
<form class="card" id="service-enquiry" novalidate>
  <div class="card__head">
    <div>
      <h2 class="card__title">Ask about a survey</h2>
      <p class="card__meta">a surveyor replies · usually the same week</p>
    </div>
  </div>
  <div class="card__body stack">
    <div class="field">
      <label class="field__label" for="e-address">The address, or the area</label>
      <input class="input" type="text" id="e-address" name="address" required autocomplete="street-address"
             aria-describedby="e-address-hint">
      <p class="field__hint" id="e-address-hint">A street and a postcode is enough. No house number needed yet.</p>
    </div>
    <div class="field-row">
      <div class="field">
        <label class="field__label" for="e-age">Roughly how old</label>
        <select class="select" id="e-age" name="age">
          <option value="post1950">Built after 1950</option>
          <option value="1900">1900 to 1950</option>
          <option value="victorian">Victorian or older</option>
          <option value="unsure">Not sure</option>
        </select>
      </div>
      <div class="field">
        <label class="field__label" for="e-when">When you need the report</label>
        <input class="input" type="date" id="e-when" name="when">
      </div>
    </div>
    <div class="field">
      <label class="field__label" for="e-worry">What worries you</label>
      <textarea class="textarea" id="e-worry" name="worry" rows="2"
                aria-describedby="e-worry-hint"></textarea>
      <p class="field__hint" id="e-worry-hint">A damp patch, a crack, a roof. Anything specific, or nothing.</p>
    </div>
    <div class="field">
      <label class="field__label" for="e-email">Email</label>
      <input class="input" type="email" id="e-email" name="email" required autocomplete="email">
    </div>
    <p class="field__error" id="e-error" role="alert"></p>
  </div>
  <div class="card__foot">
    <p class="t-xs t-muted">The reply is a fee and a date. Nothing is charged here.</p>
    <button class="btn btn--primary" type="submit">Send the enquiry</button>
  </div>
</form>
```

### 22.2 why these five questions

| question | why it is in | what it replaces |
|---|---|---|
| address or area | travel and the building's age follow from it | a map picker |
| how old | the fee depends on it | a choose-your-service radio group |
| when | the diary | a calendar widget |
| what worries you | the surveyor triages, and the quote is right | a symptom checklist |
| email | the reply | a phone number |

### 22.3 the enquiry's validation script

```js
(function () {
  var form = document.getElementById('service-enquiry');
  var err  = document.getElementById('e-error');
  if (!form) return;

  form.addEventListener('submit', function (event) {
    event.preventDefault();
    err.classList.remove('is-shown');
    err.textContent = '';

    var address = form.elements.address;
    var email   = form.elements.email;

    if (address.value.trim().length < 4) {
      err.textContent = 'A street or a postcode helps the surveyor quote without asking twice.';
      err.classList.add('is-shown');
      address.setAttribute('aria-invalid', 'true');
      address.focus();
      return;
    }
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]{2,}$/.test(email.value)) {
      err.textContent = 'That email address does not look complete.';
      err.classList.add('is-shown');
      email.setAttribute('aria-invalid', 'true');
      email.focus();
      return;
    }

    var ok = document.createElement('div');
    ok.className = 'alert alert--ok';
    ok.setAttribute('role', 'status');
    ok.setAttribute('tabindex', '-1');
    ok.textContent = 'Sent. A surveyor reads this and replies with a fee and two possible dates.';
    form.replaceWith(ok);
    ok.focus();
  });
})();
```

### 22.4 the enquiry's three promises

| promise | where it is written |
|---|---|
| a reply, from a person | `card__meta`: `a surveyor replies · usually the same week` |
| no charge | `card__foot`: `The reply is a fee and a date. Nothing is charged here.` |
| what happens if there is no work | the questions page: `if we are not the right practice, we say so and name someone who is` |

### 22.5 the postal address under the form

```html
<p class="t-sm t-muted" style="margin-top:16px">
  Or write a letter. The practice answers post within three days: Arden &amp; Kettle,
  14 King Street, Bristol BS1 4EF.
</p>
```

A postal address is the most radical line on a modern site and it costs nothing. It also tells the visitor that
the practice has a building and a postman.

---

## 23 · objections without FAQ bloat

An FAQ is where an atelier page usually falls apart: twelve accordions, each one a sales objection in the
customer's mouth. Four questions is the maximum, and they are the four that stop a booking.

### 23.1 the four objections, in order of frequency

| order | the objection | how the answer opens |
|---|---|---|
| 1 | what does it cost | a number, in the first five words |
| 2 | how long | a range, then the exception |
| 3 | can it be wrong, and what then | the remedy, then who pays |
| 4 | is this for someone like me | a limit, honestly stated |

### 23.2 the four accordions

```html
<div class="stack" style="max-width:48rem;margin-inline:auto">
  <details class="acc">
    <summary>What does a survey cost?</summary>
    <div class="acc__body">
      <p>$520 for a homebuyer report, from $780 for a building survey. The number is fixed once the address is
        known, and the quote is three lines: the fee, the travel, the VAT.</p>
    </div>
  </details>
  <details class="acc">
    <summary>How long does it take?</summary>
    <div class="acc__body">
      <p>Nine days from instruction to report. Fourteen if the roof has to be opened, which happens twice a
        year and is always explained first.</p>
    </div>
  </details>
  <details class="acc">
    <summary>What if the report misses something?</summary>
    <div class="acc__body">
      <p>We return to the house at our own cost and look again. If the report is wrong, the practice's
        insurance stands behind it; the route is printed on the last page.</p>
    </div>
  </details>
  <details class="acc">
    <summary>Do you take houses of any age?</summary>
    <div class="acc__body">
      <p>Yes, and the older the better. We do not take new-build flats, because the defects are the
        developer's and the report would say so at length.</p>
    </div>
  </details>
</div>
```

### 23.3 the FAQ head

```html
<div class="section-head">
  <p class="t-label">Questions</p>
  <h2 class="t-h2">before you instruct us</h2>
</div>
```

### 23.4 the fifth question, and where it goes

If a fifth question is genuinely common, it does not go in the accordion. It goes in the form's hint text, where
it is answered while the visitor is already thinking about it:

```html
<p class="field__hint" id="e-when-hint">Nine days is usual. If you need it sooner, say so here.</p>
```

### 23.5 what an FAQ may never contain

| never | why |
|---|---|
| `Do you offer a guarantee?` | the answer is always yes-and-lawyers | 
| `Why choose us?` | a question that exists only to be answered |
| `Can I cancel?` | that belongs in the fees section, where the terms are |
| a testimonial inside an accordion | proof is not a question |
| a question with a one-word answer | a one-word answer is a sentence in the body |
| twelve accordions | the page has become a sales call |

---

## 24 · the closing band for a service

The closing band is the last screen and it has one job: name the next step in six words and offer one button.

### 24.1 the closing band, four lines

```html
<section class="green-band">
  <div class="container">
    <p class="luxe-label" style="color:var(--lx-gold-on-green)">Begin</p>
    <h2>send the address, get a fee</h2>
    <p class="t-lede" style="margin:0 auto;max-width:34ch;color:var(--lx-gold-on-green)">
      A surveyor replies with a number and two dates. Nothing is charged until you say yes.
    </p>
    <div class="ctas"><a class="btn btn--primary" href="#service-enquiry">Ask about a survey</a></div>
  </div>
</section>
```

### 24.2 the band's four rules

| rule | what it means in the markup |
|---|---|
| one label | a `luxe-label`, coloured `--lx-gold-on-green` |
| one h2 | six words, a verb, a promise; component sets size and colour |
| one lede | two lines, `max-width:34ch`, gold-on-green |
| one button | `.btn--primary`, which the component re-colours ivory |

No second button, no email address, no phone number, no social icons. The footer carries those.

### 24.3 the footer under the band

```html
<footer class="footer">
  <div class="container">
    <div class="footer__grid">
      <div>
        <a class="nav__brand" href="arch-index.html">Estúdio Norte<b>.</b></a>
        <p class="t-sm t-muted" style="margin-top:12px;max-width:28ch">
          An architecture studio in Porto. Four projects a year, one at a time.
        </p>
      </div>
      <div>
        <p class="footer__title">Work</p>
        <ul class="footer__links">
          <li><a href="arch-items.html">Projects</a></li>
          <li><a href="arch-gallery.html">Drawings</a></li>
          <li><a href="arch-story.html">The studio</a></li>
        </ul>
      </div>
      <div>
        <p class="footer__title">Studio</p>
        <ul class="footer__links">
          <li><a href="arch-visit.html">Write to us</a></li>
          <li><a href="arch-faq.html">Questions</a></li>
          <li><a href="mailto:studio@estudionorte.test">studio@estudionorte.test</a></li>
        </ul>
      </div>
    </div>
    <div class="footer__legal">
      <span>© 2027 Estúdio Norte · sample page built with the luxe skill</span>
      <span>Terms · Privacy</span>
    </div>
  </div>
</footer>
```

### 24.4 the last check before shipping a product or service page

1. Is there one primary button in the viewport? (count them)
2. Is there a price, and is it a number rather than a `from` with a hidden caveat?
3. Is every claim followed by a place, a date or a document?
4. Does every input have a label above it and no placeholder standing in for one?
5. Is there at most one ornament, one italic word, and one gold hairline above a section head?
6. Does the page work at 320px with no horizontal scroll but the tables?
7. Does everything still read when the motion is off?

A playbook ends with a checklist because the eye forgets. Print it, or paste it into the pull request.
