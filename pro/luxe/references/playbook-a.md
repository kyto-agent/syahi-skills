# Playbook A · the atelier page as a room

> Part of the luxe skill. Read after `SKILL.md`, `references/tokens.css` and `references/components.css`.
> Three parts: **layout theory**, **typography and centred symmetry**, **photography direction and negative space**.
> Every snippet uses semantic tokens only. Never write a raw hex in your own pages.

## Contents

| part | section | what you get |
|---|---|---|
| one | 1 · what an atelier page is | the mental model behind every spacing decision |
| one | 2 · vertical rhythm | 144 / 84 and how to break them without losing composure |
| one | 3 · optical centring | why mathematical centring reads low on Cormorant |
| one | 4 · the three measures | 16ch, 30rem, 65ch and who uses each |
| one | 5 · one idea per screen | the fold budget and how to spend it |
| one | 6 · the twelve columns | span tables for every section in the library |
| one | 7 · section transitions | hairline, panel, band: picking the right seam |
| one | 8 · a hero rebuilt | before and after, line by line |
| two | 9 · Cormorant Garamond, four sizes | the only weights and sizes this style permits |
| two | 10 · the italic word | where emphasis lives when colour is forbidden |
| two | 11 · the label | 10.5px, 0.28em, Inter, and why the tracking is large |
| two | 12 · raggedness at centre | three lines maximum and how to shape them |
| two | 13 · figures, prices, dates | tabular, old-style, and the en dash |
| two | 14 · the type scale arithmetic | clamp values and what they resolve to at four widths |
| three | 15 · the plate | ratios, crops and the upper-third rule |
| three | 16 · negative space | the 60/40 rule and ivory margins |
| three | 17 · grade and tone | what a warm filter may and may not do |
| three | 18 · alt text and captions | the two sentences every image owes a reader |
| three | 19 · the shot list | a template for a workshop visit |
| three | 20 · image stability | width, height, aspect-ratio and no layout shift |

---

# Part one · layout theory

## 1 · what an atelier page is

A storefront asks the visitor to buy; an atelier page lets the visitor decide. The difference shows up in
measurement: a storefront fills its first screen with six products, a price and a cart; an atelier page puts a
label, a headline, one ornament, one line of prose and one action in the same space, and leaves the rest alone.

Write the difference down as a rule you can check:

1. Above the fold there is exactly one headline and one action.
2. Every section is separated by at least `var(--space-section)` of ground, or by a hairline, never by both.
3. Nothing is centred except a head block; prose is centred as a *block* but its lines stay flush left.
4. The page has one filled button visible in any one viewport.
5. Nothing moves unless the visitor caused it.

If a layout fails any of the five, it is not quiet yet. Quietness is not a colour choice; it is a count of
things competing for the same 900 pixels.

### 1.1 the room analogy

| room | page element | what it does |
|---|---|---|
| threshold | the nav | 84px tall, one hairline underneath, no call to action that shouts |
| the wall | the hero | empty plaster; one object hangs on it |
| the plinth | the atelier-grid | three numbers, evenly spaced, a hairline above and below |
| the vitrine | a card or a plate | one object, its label beneath it |
| the doorway | the green-band | the one moment the light changes |
| the floor | the footer | muted, three or four short columns, no newsletter popup |

The analogy is not decoration. It gives you a way to say no: an extra badge on a card is a price tag taped to
the vitrine, and it belongs on the invoice, not the wall.

### 1.2 the section budget

A twelve-section page is the practical maximum before an atelier page turns into a shop. Plan with this table:

| section | purpose | lines of copy | action |
|---|---|---|---|
| hero | one promise | 1 label, 1 headline, 1 lede | 1 primary |
| proof strip | three facts | 3 numbers | none |
| what it is | three cards | 3 × 2 sentences | none |
| how it works | three steps | 3 × 2 sentences | none |
| table | the real record | 4–5 rows | 1 secondary |
| pricing | three ways in | 3 plans, 4 items each | 1 primary per plan, one featured |
| questions | four accordions | 2 sentences each | none |
| closing band | one instruction | 1 headline, 1 line | 1 primary |
| footer | three link columns | one sentence about the house | none |

Anything past twelve sections belongs in docs, not on the landing page. Move it to a second page and link it.

---

## 2 · vertical rhythm

Two values govern every vertical gap:

```css
:root{
  --space-section: 144px;      /* a full section */
  --space-section-sm: 84px;    /* a tight section, a band, a closing */
}
```

Eighty-four is 144 × 0.583. It is not a round number because it was chosen optically: at 144px the gap reads as a
wall of ivory; at 84px it reads as a breath. There is no in-between value that does not look like a mistake, so
the style has none. When a section needs less room than 84px, it should not be a separate section at all.

### 2.1 the rhythm ladder

| context | padding-block | class | notes |
|---|---|---|---|
| standard section on a page | 144px | `.section` | never two back to back with a panel between |
| tight section after a band | 84px | `.section--tight` or `.section-sm` | used when the band above already gave breath |
| first section under the nav | 64px top | inline `padding-top:64px` on the head | the nav hairline is already a separator |
| inside a card | 24px | `.card` default | card padding is a fifth of section padding on purpose |
| closing band | 104px | `.green-band` | fixed by components.css |
| footer | 32px top, 48px bottom | `.footer` | the bottom gets more so the page ends softly |

### 2.2 the two-separator rule

A section boundary may carry **one** of these, never two:

```css
/* one: ground alone (the default) */
.section{ padding-block: var(--space-section); }

/* two: a hairline */
.section--rule{ border-top: 1px solid var(--line); }

/* three: a tonal panel */
.section--band{ background: var(--bg-2); }
```

Two separators (a rule *and* a tonal band) make the page look divided into forms. That is a dashboard habit.
The one exception is `.green-band`, which is dark enough that its own edge does the separating; it therefore
carries no border.

### 2.3 when the rhythm has to compress

Below 640px, `tokens.css` rewrites both values:

```css
@media (max-width: 640px){
  :root{
    --space-section: calc(var(--space-section-sm) * 1.2);  /* 100.8px */
    --gutter-x: 16px;
  }
}
```

So a section that is 144px on a laptop is roughly 101px on a phone, and the side gutter falls from 24 to 16.
Do not add your own phone padding on top of that. If a page feels too airy at 390 wide, the fix is to remove a
section, not to break the ladder.

### 2.4 the 24px unit

Components sit on a 24px grid: card padding 24, grid gap 32, stack gap 16, label margin 10. All four values are
on the token scale (`--sp-5`, `--grid-gap`, `--sp-4`, `--sp-2/3`). If you reach for a value outside the scale,
the value you want is almost always the next step down.

---

## 3 · optical centring

Cormorant Garamond has a small cap-height and long ascenders. A block that is mathematically centred reads a
shade low at display sizes, because the eye measures the ink, not the box. Two adjustments fix it for good:

```css
/* the display headline sits 0.02em high in its box so the block reads centred */
.luxe-head h1{
  line-height: 1.02;
  margin-top: -0.02em;
}
```

The second adjustment is punctuation. A centred headline that ends with a full stop gains a small dark dot on
the right that pulls the line visually left. At display size, drop the full stop; keep it in body copy. Compare:

| headline as written | reads | verdict |
|---|---|---|
| `invoices that chase late payers, quietly.` | the stop adds a dark dot on the right | acceptable at h2, heavy at h1 |
| `invoices that chase late payers, quietly` | balanced | preferred |
| `Invoices. Chased. Quietly.` | three stops, three pulls | never |

### 3.1 the diamond test

`.ornament` ends in a rotated square — a diamond — between two hairline rules. Because the diamond has equal
width and height but is rotated, its optical centre sits about half a pixel above its box centre at 7px. The
component already compensates with `margin:22px auto` and `gap:14px`; do not restyle it. Stack more than one
ornament in a section and the page starts to look like a certificate.

### 3.2 centred versus centred-looking

| element | text-align | margin | why |
|---|---|---|---|
| `.luxe-head h1` | centre | auto | the one centred headline on the page |
| `.t-lede` under the head | centre | `18px auto 0` | three lines at most |
| a body paragraph | left | — | centred prose is unreadable past 40 characters |
| `.atelier-grid` cells | centre | — | numbers and their labels only |
| a card's copy | left | — | unless the card is a product plate; plates may centre |
| a `.plan` list | left | — | prices centre, features do not |
| an `.acc` summary | left | — | questions are read, not admired |

---

## 4 · the three measures

Three line lengths do all the work in this style. Each has a job, and swapping them is the most common
regression.

```css
.luxe-head{ max-width: 34rem; }         /* the head block as a whole */
.luxe-head h1{ max-width: 16ch; }       /* the headline itself */
.luxe-head .t-lede{ max-width: 30rem; } /* the deck, italic, 2–3 lines */
.measure{ max-width: 65ch; }            /* body prose */
.measure-sm{ max-width: 48ch; }         /* ledes inside a section, empty-state copy */
.measure-lg{ max-width: 75ch; }         /* the longest permitted paragraph block */
```

### 4.1 choosing a measure by content

| copy | measure | target line count | example |
|---|---|---|---|
| display headline | 16ch | 2–3 lines | `pieces that stay in the family` |
| section h2 | 18–22ch | 1–2 lines | `three small promises, kept` |
| deck under a head | 30rem | 2 lines | `Small collections of eighteen-karat gold, set by hand.` |
| body paragraph | 65ch | 4–6 lines | a story paragraph |
| a card body | 38–44ch | 3 lines | one idea per card |
| an empty state | 38ch | 1–2 lines | `No invoices yet. The first one will appear here.` |
| a table caption | full width | 1 line | `Amounts in dollars, excluding tax.` |

### 4.2 why 16ch for a headline

At the 5rem clamp ceiling, sixteen characters is roughly 520px — narrow enough that the headline falls into
three lines on a 1280 viewport and two at 768. Three lines is the maximum: a fourth line turns a headline into a
paragraph and the reader starts to skim. When a headline refuses to fit in three lines, cut words. Do not raise
the measure.

Cut list, in order of preference:

1. articles (`the`, `a`, `an`) at the start;
2. a second clause after a comma;
3. an adjective the lede already carries;
4. never the verb — the verb is the promise.

### 4.3 the measure inside a two-column block

When the story block is a `.grid--2` with copy on one side and facts on the other, the copy column is roughly
half the container (520px at 1280), which is already about 52 characters. Adding `.measure` there does nothing
and is harmless; adding `.measure-lg` is fine. Do not add a measure to a table — tables take the container.

---

## 5 · one idea per screen

One idea per screen is a budget, not a slogan. At 390×844 an iPhone shows roughly one hero head plus the top of
a proof strip. Count the *ideas* in that window, not the elements.

| viewport | vertical budget | what may appear | what must wait |
|---|---|---|---|
| 390×844 | ~780px usable | label, h1, lede, one button | the ornament may scroll out; that is fine |
| 768×1024 | ~940px | head block plus the atelier-grid | the first body section |
| 1280×800 | ~716px under the nav | head block plus the top of the proof strip | pricing |
| 1280×1440 | ~1360px | head block, proof, first section | the second section |

### 5.1 what the head block may contain

The head block is `.luxe-head` and it holds, in this order and no other:

```html
<div class="luxe-head">
  <p class="luxe-label">Maison Or · fine jewellery atelier</p>
  <div class="ornament" aria-hidden="true"><i></i></div>
  <h1 id="sig-h">pieces that stay in the family</h1>
  <p class="t-lede">Small collections of eighteen-karat gold, set by hand, finished over six weeks.</p>
  <div class="ctas"><a class="btn btn--primary" href="visit.html">Arrange a viewing</a></div>
</div>
```

Five children. Adding a sixth (a second link, a badge, a scroll hint, a row of logos) breaks the budget. If a
page genuinely needs a second action, it goes under the lede as an underlined link, not a button:

```html
<p class="t-sm t-muted" style="margin-top:14px">
  or <a href="visit.html">write to the atelier</a>
</p>
```

### 5.2 the fold is a rumour

Nobody agrees where the fold is, so do not design to a number — design to a *count*. Whatever sits below the
hero, the hero must still make sense. Test with one question: cover everything below the head block. Does the
page still state what it is, for whom, and what to do next? If not, the hero is carrying nothing and the content
is carrying the hero.

### 5.3 the scroll reveal budget

Motion is limited to one entrance for the hero (see `references/motion-atlas.md`). Below it, sections appear
without animation. This is deliberate: a page that animates eighteen elements tells the visitor that the page
is nervous. Nothing is more luxurious than content that was already there.

---

## 6 · the twelve columns

The container is 70rem (1120px) with 24px gutters, so the inner width is 1072px at 1280. The `.grid` class
splits that into twelve columns with a 32px gap. Eleven gaps cost 352px, leaving 720px for the columns: 60px
each. These are the widths you get, so you can stop guessing:

| span | width at 1280 | gap after | typical use |
|---|---|---|---|
| 3 | 244px | 32px | a stat cell, a small link list |
| 4 | 336px | 32px | one of three cards, a plan |
| 5 | 428px | 32px | the narrow side of a 5/7 story |
| 6 | 520px | 32px | half: copy beside a plate |
| 7 | 612px | 32px | the wide side of a 5/7 story |
| 8 | 704px | 32px | a table beside a sidebar |
| 12 | 1072px | — | full-bleed inside the container |

### 6.1 span table for every section in the library

| section | structure | columns |
|---|---|---|
| hero | `.luxe-head` centred | none — block is 34rem, centred |
| proof strip | `.atelier-grid` | three equal, hairline divided |
| three cards | `.grid.grid-3` | 4 / 4 / 4 |
| two-up story | `.grid.grid-2` | 6 / 6 |
| story with narrow aside | `.grid` + `.span-5` + `.span-7` | 5 / 7 |
| ledger section | `.card` full width | 12 |
| pricing | `.pricing.grid.grid-3` | 4 / 4 / 4, featured gets a 2px gold border |
| questions | `.stack` at `max-width:48rem` | centred block, prose left |
| closing band | `.green-band` full bleed | 12, text centred by the component |
| footer | `.footer__grid` flex | auto, wraps at 640 |

### 6.2 the 5/7 story, worked

```html
<section class="section container" aria-labelledby="story-h">
  <div class="grid" style="align-items:start;gap:36px">
    <div class="span-5">
      <p class="t-label">The story</p>
      <h2 id="story-h" class="t-h2">maison or</h2>
      <p class="t-sm t-muted" style="margin-top:10px">The atelier makes fewer than twenty pieces a month so
        each setting is checked by hand.</p>
      <a class="btn btn--secondary" href="story.html" style="margin-top:16px">Read more</a>
    </div>
    <div class="span-7">
      <div class="facts" style="grid-template-columns:1fr 1fr;margin-top:0">
        <div class="fact"><b>18k</b><span>recycled gold</span></div>
        <div class="fact"><b>6 weeks</b><span>hand finishing</span></div>
      </div>
    </div>
  </div>
</section>
```

Note the `margin-top:0` on the facts strip: `.facts` carries its own top margin because it usually follows a
paragraph. Reused as a side column, that margin has to go.

### 6.3 what happens at 900

`tokens.css` collapses `.span-*` to `1 / -1` below 900px, and `.grid--3` to two columns. So a 5/7 story becomes
a full-width stack with the facts below the copy — the right reading order. A 4/4/4 card row becomes 2 columns
at 900 and 1 column at 640. You do not need to write a single breakpoint for these; the tokens do it. If you
*do* add a breakpoint, use the literal numbers 640, 900, 1200 — custom properties do not work in media queries.

### 6.4 the centred block inside a grid

For a question list or an empty state that needs to be narrower than the container, do not fight the grid.
Take it out and set a measure:

```html
<div class="stack" style="max-width:48rem;margin-inline:auto">
  <details class="acc">
    <summary>How many reminders get sent?</summary>
    <div class="acc__body"><p>Three at most. You choose the days when you create the invoice.</p></div>
  </details>
</div>
```

---

## 7 · section transitions

There are four seams available. Choose by how much the next section differs in kind.

| seam | CSS | use when | never use when |
|---|---|---|---|
| ground | nothing | two sections of the same kind follow each other | the second repeats the first section shape |
| hairline | `.section--rule` | the next section is a new subject | there is already a tonal panel |
| tonal | `.section--band` | the next section is a record: a table, a ledger | the section is a hero |
| green | `.green-band` | the page is ending | there is more than one on the page |

### 7.1 a worked page skeleton

```html
<main id="main">
  <!-- ground: hero -->
  <section class="section container"> … luxe-head … </section>
  <!-- hairline: what it is -->
  <section class="section section--rule container"> … three cards … </section>
  <!-- tonal: the record -->
  <section class="section section--band"> <div class="container"> … luxe-table … </div> </section>
  <!-- ground: questions -->
  <section class="section container"> … accordions … </section>
  <!-- green: closing -->
  <section class="green-band"> <div class="container"> … one action … </div> </section>
</main>
```

Every seam is used once. That is the whole system. A page that alternates tonal and ground six times reads as a
checklist, not a house.

### 7.2 the tonal panel and the card

`.section--band` puts the whole width on `--bg-2`. `.card` also sits on `--bg-2` with a hairline. Put a card on a
band and the card disappears. Rules:

- on ground: a `.card` reads as a plate, keep its hairline;
- on a band: use a plain `div` with no border, or `.card--quiet` only if a hairline is truly needed;
- inside a `.card`: never another card — use a `<div class="stack">` or a `.dl`.

### 7.3 the green band's neighbours

`.green-band` carries `margin-top:32px` and `padding:104px 0`. It should be the last child of `<main>`. If a
section follows it, that section starts on ground after a 32px seam and looks orphaned. Move the band down, or
convert the following section into footer links.

Inside the band, only three things: a `luxe-label` in `--lx-gold-on-green`, an `h2`, and a `ctas` with one
button. The band's button is re-coloured ivory by components.css; do not re-declare it.

### 7.4 the footer, which is a fifth seam

```css
.footer{
  border-top: 1px solid var(--line);
  padding: 32px 0 48px;
  color: var(--muted);
  font-size: var(--fs-sm);
}
```

The footer hairline is not negotiable: it is the only line between the closing band's dark green and the muted
link columns. On a page with no band, the footer hairline is the last event on the page.

---

## 8 · a hero rebuilt

Take the most common first draft, a marketing hero with everything centred and a button pair, and rebuild it
into an atelier head. Both are valid HTML; only one is this style.

### 8.1 before

```html
<section class="hero" style="text-align:center;padding:120px 0">
  <span class="pill">New collection</span>
  <h1>Discover timeless gold jewellery handcrafted by our expert artisans</h1>
  <p>Premium quality, ethically sourced, free shipping. Shop the collection today!</p>
  <div style="display:flex;gap:12px;justify-content:center">
    <a class="btn btn--primary" href="#">Shop now</a>
    <a class="btn btn--secondary" href="#">Learn more</a>
  </div>
  <div style="display:flex;gap:40px;justify-content:center;margin-top:48px">
    <div><strong>4.9/5</strong><span>from 2,400 reviews</span></div>
    <div><strong>Free</strong><span>shipping</span></div>
    <div><strong>30-day</strong><span>returns</span></div>
  </div>
</section>
```

Seven faults: a pill, a seventeen-word headline with two adjectives nobody needs, a second sentence carrying
three claims, two competing buttons, three proofs that describe shipping rather than craft, no measure on
anything, and a font-size that fights the h1 below it.

### 8.2 after

```html
<section class="container" aria-labelledby="hero-h">
  <div class="luxe-head" style="padding:64px 0 24px">
    <p class="luxe-label">Maison Or · fine jewellery atelier</p>
    <div class="ornament" aria-hidden="true"><i></i></div>
    <h1 id="hero-h">pieces that stay in the family</h1>
    <p class="t-lede">Small collections of eighteen-karat gold, set by hand, finished over six weeks.</p>
    <div class="ctas"><a class="btn btn--primary" href="visit.html">Arrange a viewing</a></div>
    <div class="atelier-grid" style="margin-top:44px">
      <div><b>18k</b><span>recycled gold</span></div>
      <div><b>6 weeks</b><span>hand finishing</span></div>
      <div><b>1</b><span>workshop</span></div>
    </div>
  </div>
</section>
```

### 8.3 the line-by-line accounting

| before | after | reason |
|---|---|---|
| `<span class="pill">New collection</span>` | `<p class="luxe-label">` | the label is the house name and trade; a pill is a shop badge |
| seventeen-word h1 | six words, one verb phrase | 16ch measure allows three lines |
| `Premium quality, ethically sourced, free shipping` | removed | shipping is not a promise about craft |
| two buttons | one button | one primary per view |
| `4.9/5 from 2,400 reviews` | `18k · 6 weeks · 1 workshop` | the atelier quotes its own work, not its reviews |
| inline flex row for proof | `.atelier-grid` | hairlines above, below and between; no cards |
| `padding:120px 0` | `padding:64px 0 24px` | the nav hairline already separated the top |
| `strong` for numbers | `<b>` inside `.atelier-grid` | the component sets its own display size and tabular figures |

### 8.4 rewriting the headline, six attempts

| attempt | characters | verdict |
|---|---|---|
| Discover timeless gold jewellery handcrafted by our expert artisans | 70 | a description, not a promise |
| Timeless gold jewellery, handcrafted in our workshop | 55 | still two clauses |
| Gold, set by hand, worn for a lifetime | 38 | good for a story page, long for the hero |
| the pieces that stay in the family | 33 | 3 lines at 16ch, measured |
| pieces that stay in the family | 30 | best: no article, verb intact |
| family pieces | 13 | too plain; a promise needs a verb |

The rule underneath: a hero headline is a *sentence fragment with a verb*, under thirty characters, with one
abstract noun (`family`, `year`, `visit`, `room`) that the business can actually stand behind.
---

# Part two · typography and centred symmetry

## 9 · Cormorant Garamond, four sizes

The style uses one typeface in two roles and a label face for tiny capitals. Nothing else. No second serif for
quotes, no sans for buttons, no monospace for prices — numbers stay in Cormorant with tabular figures.

```css
:root{
  --font-display: "Cormorant Garamond", Georgia, "Times New Roman", serif;
  --font-body:    "Cormorant Garamond", Georgia, "Times New Roman", serif;
  --font-label:   "Inter", system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;
  --font-mono:    "Inter", system-ui, sans-serif;

  --fs-display: clamp(2.6rem, 6.5vw, 5rem);
  --fs-h1:      clamp(2.2rem, 5vw, 3.6rem);
  --fs-h2:      clamp(1.8rem, 3.5vw, 2.6rem);
  --fs-h3:      1.375rem;
  --fs-body:    1.1875rem;
  --fs-label:   10.5px;

  --weight-display: 400;
  --weight-heading: 400;
  --lh-body: 1.7;
  --lh-head: 1.08;
  --tracking-display: -.01em;
}
```

### 9.1 the four sizes and their jobs

| size token | resolves to | weight | used for | never used for |
|---|---|---|---|---|
| `--fs-display` | 41.6px → 80px | 400 | the hero h1 only, one per page | h2 in a body section |
| `--fs-h1` | 35.2px → 57.6px | 400 | interior page titles | the hero when a display is present |
| `--fs-h2` | 28.8px → 41.6px | 400 | section heads | card titles |
| `--fs-h3` | 22px | 400 | card titles, step titles, dialog titles | body copy |
| `--fs-body` | 19px | 400 | every paragraph | labels |

### 9.2 why weight 400 and never 500+ on Cormorant

Cormorant is a high-contrast face: the hairlines between stems are already very thin. At 600 the hairlines
disappear and the beat of the page goes flat. If a headline does not feel strong enough at 400, the fix is size
or space — never weight. `strong` inside body copy is allowed at 600 because body copy never reaches display
size.

```css
h1,h2,h3,h4{
  font-family: var(--font-display);
  font-weight: var(--weight-heading);   /* 400 */
  line-height: var(--lh-head);
  letter-spacing: var(--tracking-display);
  text-wrap: balance;
}
```

### 9.3 the surface counter

Cormorant's small size on ivory is the reason `--fs-body` is 19px and not 16. At 16px the hairlines fall under a
pixel and the type looks dusty on a 1x display. The SKILL rule stands: 19px minimum for body, never below 16px
anywhere. If a page must carry dense copy — terms, a long FAQ — raise line-height to 1.75 rather than lowering
the size.

### 9.4 fallback metric matching

Before the webfont loads, Georgia stands in. Georgia is wider, so headlines reflow. Stop the jump with a small
`@font-face` metric override, not a loading spinner:

```css
@font-face{
  font-family: "Cormorant Fallback";
  src: local("Georgia");
  size-adjust: 96%;
  ascent-override: 92%;
  descent-override: 22%;
  line-gap-override: 0%;
}
```

Then declare `--font-display: "Cormorant Garamond", "Cormorant Fallback", Georgia, serif;` in your page layer.
The skill ships no `@font-face` because it expects the host page to load Cormorant from the font CDN.

### 9.5 loading the faces

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet"
  href="https://fonts.googleapis.com/css2?family=Inter:wght@500&family=Cormorant+Garamond:ital,wght@0,400;0,500;1,400&display=swap">
```

Only three cuts: Inter 500 for labels, Cormorant 400 roman, Cormorant 400 italic. Cormorant 500 is loaded for the
rare card title that needs a touch more ink; do not use it for headings above h3.

### 9.6 the body-copy rules that follow

```css
p{
  text-wrap: pretty;       /* stops a single-word last line */
  margin: 0;
}
.t-lede{
  font-size: var(--fs-lede);   /* 22px */
  line-height: 1.5;
  color: var(--fg-2);
}
.t-sm{ font-size: var(--fs-sm); line-height: 1.5; }    /* 16px */
.t-xs{ font-size: var(--fs-xs); line-height: 1.45; }   /* 15px */
```

| rule | why |
|---|---|
| paragraphs separated by 16px, never a bottom margin on the last one | `.stack` gap does the spacing |
| no first-line indents | the style has one column, so indents read as a mistake |
| no drop cap except on an article page | a drop cap on a landing page is costume jewellery |
| `text-wrap: pretty` on body, `balance` on headings | balance shortens headlines; pretty rescues last lines |
| one em dash per page, maximum | dashes are a tic when they repeat |
| no semicolon in a headline | a headline is one breath |

---

## 10 · the italic word

Colour is forbidden for emphasis in this style (gold is ornament, not text at small sizes). So emphasis is
carried by *one italic word* in a display line, or by an italic lede. Rules that keep it rare:

1. One italic word per headline. Not two, not a phrase.
2. Never italicise a word that is already emphasised by position (the first word, or the last).
3. Never italicise a number or a proper noun; italic belongs to a common noun or a verb.
4. The italic word is never accent-coloured.
5. On a page there are at most two italics: one in the h1, one in the lede (italic by component default).

```html
<h1 id="sig-h">invoices that chase late payers, <em>quietly</em></h1>
```

```css
.luxe-head h1 em{
  font-style: italic;
  font-weight: 400;
  letter-spacing: 0;
}
```

### 10.1 where italics go, by page type

| page | italic slot | example |
|---|---|---|
| landing | the adverb that carries the tone | `invoices that chase late payers, <em>quietly</em>` |
| product | the material or the process | `made <em>twice</em>, checked once` |
| restaurant | the verb of the kitchen | `cooked <em>over</em> embers` |
| clinic | the qualifier that keeps a promise small | `one room, <em>one</em> patient` |
| architecture | the site | `a house that faces <em>south</em>` |
| gallery | a date | `nineteen works, <em>1978</em>` — the only permitted numeral italic |
| hotel | the water or the street | `eight rooms on the <em>river</em>` |
| perfume | the material | `iris, <em>not</em> sugar` |

### 10.2 italics in body copy

An italic run inside a paragraph is allowed for a title of a work, a foreign phrase, or a quoted line. It is
never used for a whole sentence, and never for a lead-in. Two italics in one paragraph is one too many.

```html
<p>Guests eat at the long table, a single sitting, the way <em>Mesa Trinta</em> has done since 2019.</p>
```

### 10.3 the word that may never be italicised

| word | why not |
|---|---|
| your, our, we | ownership in italic is sales copy |
| premium, luxury, exclusive | the style is these words, not says them |
| new | a date does that job |
| now | urgency is banned |
| truly, really, very | adverbs of insistence |

---

## 11 · the label

`.luxe-label` is the smallest type in the style and the one that sets its temperature.

```css
.luxe-label{
  font: 500 10.5px/1.4 var(--font-label);
  text-transform: uppercase;
  letter-spacing: .28em;
  color: var(--muted);
}
```

Three decisions are baked in:

- **10.5px.** At 11px a label begins to look like a button caption; at 10px the tracking fights legibility.
- **0.28em tracking.** Uppercase Inter at this size needs a quarter of an em between letters or it clogs.
- **muted, not gold.** `--muted` (#6d6657) on ivory is 5.2:1; gold would be 2.75:1 and fails.

### 11.1 label usage table

| place | label text | case in HTML | colour |
|---|---|---|---|
| hero label | house name · trade | title case in source, uppercase in CSS | `--muted` |
| section head label | the subject in two words | as written | `--muted` |
| card index | `01`, `02`, `03` | numerals | `--muted` |
| `card__meta` | `5 invoices · 3 clients free` | sentence case | `--muted` |
| on the green band | the verb for the closing action | as written | `--lx-gold-on-green` |
| inside a table head | column names | as written | `--muted` |

### 11.2 the label is not a kicker

A kicker repeats the headline in a louder voice. A label *situates* it: who is speaking, or which part of the
page this is. Compare:

| label | verdict |
|---|---|
| `Maison Or · fine jewellery atelier` | good: house and trade |
| `OUR AMAZING SERVICES` | no: a headline with the headline removed |
| `The collection` | good: names the section |
| `Section 2` | no: a table of contents leaked onto the page |
| `Why choose us?` | no: a question, and a sales one |
| `Questions` | good: it is an accordion of questions |

### 11.3 writing labels

- Two to four words. One separator, a middle dot with a space either side.
- Sentence case in the source; the CSS uppercases it. Do not type SHOUTING into the HTML.
- Never end with a colon.
- Never end with a question mark.
- Never repeat the label verbatim in the `<h2>` below it.

```html
<div class="section-head">
  <p class="t-label">Questions</p>
  <h2 id="faq-h" class="t-h2">before you book</h2>
</div>
```

### 11.4 `.t-label` versus `.luxe-label`

| class | font-size | tracking | colour | used for |
|---|---|---|---|---|
| `.luxe-label` | 10.5px | .28em | `--muted` | the hero label and signature heads |
| `.t-label` | 10.5px | .28em | `--muted` | the same, for section heads |
| `.card__meta` | 10.5px | .28em | `--muted` | counts inside a card head |
| `.field__label` | 16px | 0 | `--fg` | form labels — these are *read*, not decor |

An input label is not a label in this sense: it is 16px Inter at weight 500 and full ink. Anything smaller is
below the comfortable reading size for a form.

---

## 12 · raggedness at centre

A centred block is a stack of centred lines with ragged edges on both sides. That is fine for two lines and
awkward at four. Shape the rag by editing words, never by inserting `<br>`.

### 12.1 three lines, three shapes

```
line one a little wider than the middle
        the middle is the shortest
line three matches the first in weight
```

| shape | looks like | use |
|---|---|---|
| pyramid | 3 short, 1 long | never — reads as a jingle |
| diamond | medium, wide, medium, narrow | the ideal for a three-line headline |
| inverted pyramid | wide, medium, short | fine, ends on a small word |
| brick | all equal | two lines only, or it looks like a block of prose |

### 12.2 the `<br>` ban

A `<br>` in a headline fixes one viewport and breaks the other three. `text-wrap: balance` shapes the rag
automatically at every width. If the rag is still bad at 390px, the headline is too long — edit it.

```css
.luxe-head h1{
  text-wrap: balance;
  max-width: 16ch;
}
```

Non-breaking spaces in the wrong place cause the same problem in reverse: at 320px a `&nbsp;` chain becomes an
overflow. Use `&nbsp;` only between a number and its unit (`18k`, `6 weeks`, `$4,800`).

### 12.3 hanging punctuation

Cormorant sets quotation marks outside the measure if you let it. For centred heads, leave it: the hang is
invisible at 80px and helps the optical centre. For left-aligned quotes on an article page, opt into the
browser feature:

```css
.quote p{
  hanging-punctuation: first last;
  text-indent: -.4em;
}
```

### 12.4 the widow rule

A centred deck of two lines, where the second line is one word, is a widow. Fix it with `text-wrap: pretty`
on the lede as well as on body copy:

```css
.luxe-head .t-lede{
  text-wrap: pretty;
  max-width: 30rem;
}
```

If the browser lacks `pretty`, the copy still wins: change one word so the deck breaks earlier.

---

## 13 · figures, prices, dates

Numbers in this style are set in Cormorant with tabular figures, which means columns of money line up without
using a monospace face. `tokens.css` provides two helpers:

```css
.num{
  text-align: right;
  font-variant-numeric: tabular-nums;
}
.mono{
  font-family: var(--font-mono);
  font-variant-numeric: tabular-nums;
  letter-spacing: .01em;
}
```

### 13.1 what uses what

| content | class | face | alignment |
|---|---|---|---|
| a price in a table column | `.num` | Cormorant tabular | right |
| an inline reference number (`#0412`) | `.mono` | Inter | left |
| a date in a `.dl` | none | Cormorant | left |
| a fact number in `.atelier-grid b` | component | Cormorant tabular | centre |
| a plan price in `.plan__price` | component | Cormorant | left, with unit inside `<small>` |
| a step counter (`01`) | `.steps li::before` | Inter | left |

### 13.2 the four figure rules

1. **Currency** — symbol, no space, thousands separator: `$4,800`. Always two decimals in a ledger
   (`$4,800.00`), never in editorial copy.
2. **Ranges** — an en dash with no spaces: `6–8 weeks`, `1978–2026`.
3. **Units** — a non-breaking space between figure and unit: `18k`, `1 workshop`, `6 weeks`.
4. **Zero** — say it plainly: `$0`, not `Free`. `Free` is a marketing word; the last `.plan` on a page may use
   `$0` with the unit `forever` in `<small>`.

### 13.3 a price in a plan

```html
<article class="plan">
  <div class="plan__name">The Signet</div>
  <div class="plan__price">$980<small>made to order</small></div>
  <ul class="plan__list">
    <li>Booked directly with the house</li>
    <li>Changes by email, no forms</li>
    <li>Details confirmed in writing</li>
  </ul>
  <a class="btn btn--secondary btn--block" href="visit.html">Arrange a viewing</a>
</article>
```

The `<small>` holds the unit — `per month`, `forever`, `made to order` — not a disclaimer. A footnote belongs
under the pricing grid as `.t-sm.t-muted`.

### 13.4 dates, written the house way

| form | use |
|---|---|
| `14 March` | a date in prose; no year if it is the current one |
| `14 March 2027` | a date in a record or a receipt |
| `Thursday, 14 March` | a dated appointment |
| `2027-03-14` | an `<input type="date">` value and nothing else |
| `March 2027` | a month heading |

Every date in the HTML of a bookings page is wrapped in a `<time datetime="2027-03-14">` element so a reader
with a screen reader, or a calendar integration, gets the machine value. Never write `3/14/27`.

---

## 14 · the type scale arithmetic

`clamp()` resolves differently at every width. Know the numbers before you tune a headline.

```css
--fs-display: clamp(2.6rem, 6.5vw, 5rem);
    41.6px minimum · 6.5% of viewport · 80px maximum
--fs-h1:      clamp(2.2rem, 5vw, 3.6rem);
    35.2px min · 5vw · 57.6px max
--fs-h2:      clamp(1.8rem, 3.5vw, 2.6rem);
    28.8px min · 3.5vw · 41.6px max
```

### 14.1 resolution table

| width | display | h1 | h2 | body | label |
|---|---|---|---|---|---|
| 320 | 41.6 | 35.2 | 28.8 | 19 | 10.5 |
| 390 | 41.6 | 35.2 | 28.8 | 19 | 10.5 |
| 640 | 41.6 | 35.2 | 28.8 | 19 | 10.5 |
| 768 | 49.9 | 38.4 | 28.8 | 19 | 10.5 |
| 1024 | 66.6 | 51.2 | 35.8 | 19 | 10.5 |
| 1280 | 80.0 | 57.6 | 41.6 | 19 | 10.5 |
| 1440 | 80.0 | 57.6 | 41.6 | 19 | 10.5 |

Below 640 the vw term is smaller than the minimum, so the clamp floors out. That is why phone sizes are flat and
why the style needs no phone breakpoint for type.

### 14.2 line-height in units

| token | value | at 80px | at 19px |
|---|---|---|---|
| `--lh-head` | 1.08 | 86.4px | — |
| `.luxe-head h1` | 1.02 | 81.6px | — |
| `--lh-body` | 1.7 | — | 32.3px |
| `.t-lede` | 1.5 | — | 33px at 22px |

A 19px body at 1.7 gives a 32px line box, which is the reason a paragraph of four lines is 128px tall and why
the 84px section padding reads as tight next to it.

### 14.3 tuning a headline without breaking the scale

If a page's h1 is too large for a long word (such as a place name), do not lower `--fs-h1`. Cap the block
instead:

```html
<h1 class="t-h1" style="max-width:20ch">The restoration of the west cloister</h1>
```

```css
/* if you must adjust, adjust the element, not the token */
.page-title{
  font-size: clamp(2rem, 4.4vw, 3.2rem);
  line-height: 1.06;
}
```

A page-level override in one inline style is acceptable and readable from the markup. A second token sheet is
not.

### 14.4 the vertical rhythm of one headline

```css
.luxe-head > * + *{ margin-top: 0; }      /* children space themselves */
.luxe-head .ornament{ margin: 22px auto; }
.luxe-head h1{ margin: 0 auto; }
.luxe-head .t-lede{ margin: 18px auto 0; }
.luxe-head .ctas{ margin-top: 30px; }
.luxe-head .atelier-grid{ margin-top: 44px; }
```

Those five numbers — 22, 18, 30, 44 — are the whole head rhythm. Learn them; a head block built with them needs
no further tuning at any width.
---

# Part three · photography direction and negative space

## 15 · the plate

A photograph in this style is called a plate: it is matted like a print, not bled like a billboard. Four ratios
do everything.

| ratio | aspect-ratio | use | crop rule |
|---|---|---|---|
| 4:5 | `4 / 5` | the portrait of a person, a product | subject's eyes on the upper third |
| 3:2 | `3 / 2` | a room, a building, a landscape | horizon on the upper or lower third, never centre |
| 1:1 | `1 / 1` | a detail: a clasp, a stone, a hand | the detail dead centre, 40% margin around it |
| 16:9 | `16 / 9` | the one wide plate under a hero | only if the subject is a place, not a person |

```css
.plate{
  position: relative;
  overflow: hidden;
  border: 1px solid var(--line);
  border-radius: var(--radius-panel);   /* 2px, not a pill */
  background: var(--bg-2);
}
.plate > img{
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}
.plate--portrait{ aspect-ratio: 4 / 5; }
.plate--land{ aspect-ratio: 3 / 2; }
.plate--square{ aspect-ratio: 1 / 1; }
.plate--wide{ aspect-ratio: 16 / 9; }
```

### 15.1 the plate's caption

A plate is followed by a `luxe-label`, not a paragraph. A paragraph under a photograph is an invitation to read
about the photograph instead of looking at it.

```html
<figure style="margin:0">
  <div class="plate plate--portrait">
    <img src="img/signet.webp" width="800" height="1000"
         alt="An 18k gold signet ring resting on a folded ivory cloth.">
  </div>
  <figcaption class="luxe-label" style="margin-top:12px">The Signet · hand engraved</figcaption>
</figure>
```

### 15.2 a row of three plates

```html
<section class="section container" aria-labelledby="room-h">
  <div class="section-head">
    <p class="t-label">The room</p>
    <h2 id="room-h" class="t-h2">one table, twelve seats</h2>
  </div>
  <div class="grid grid-3" style="gap:18px">
    <figure style="margin:0">
      <div class="plate plate--portrait"><img src="img/room-1.webp" width="600" height="750" alt="A pale oak table set for twelve, lit from the left."></div>
      <figcaption class="luxe-label" style="margin-top:10px">The long table</figcaption>
    </figure>
    <figure style="margin:0">
      <div class="plate plate--portrait"><img src="img/room-2.webp" width="600" height="750" alt="A copper pan on a low flame, seen from above."></div>
      <figcaption class="luxe-label" style="margin-top:10px">The pass</figcaption>
    </figure>
    <figure style="margin:0">
      <div class="plate plate--portrait"><img src="img/room-3.webp" width="600" height="750" alt="Two hundred wine bottles resting in a chalk cellar."></div>
      <figcaption class="luxe-label" style="margin-top:10px">The cellar</figcaption>
    </figure>
  </div>
</section>
```

Note `gap:18px` rather than the 32px default: three plates that share a subject should sit closer, like prints
in a series. Anything that is a different subject keeps the 32px gap.

### 15.3 the single wide plate

One wide plate may sit between two sections as a pause with no copy at all. Rules: one per page; the caption
sits under it, flush left, inside the container; the plate is never full-bleed.

```html
<section class="section container" aria-label="The workshop">
  <figure style="margin:0">
    <div class="plate plate--wide">
      <img src="img/workshop.webp" width="1600" height="900"
           alt="A workbench seen from the doorway, tools laid in a row, one lamp lit.">
    </div>
    <figcaption class="luxe-label" style="margin-top:12px">The workshop, 7:20 in the morning</figcaption>
  </figure>
</section>
```

### 15.4 what a plate may never be

| banned | why |
|---|---|
| a plate with rounded corners above 2px | the style's radius is 2px at most |
| a plate with a shadow | no shadows; the hairline does the separating |
| a plate with an overlaid gradient and white text | no gradients, and text over a photo is unreadable at some crops |
| a plate with a pill badge on the corner | that is a shop badge |
| four plates in a masonry grid | a gallery wall is a portfolio habit, not a house |
| a plate with a hover zoom above 1.02 | the page should not flinch |
| a plate of a handshake, a boardroom or a smiling call centre | stock photography reads as a company with nothing to show |

### 15.5 a hover that stays polite

```css
@media (prefers-reduced-motion: no-preference){
  .plate > img{
    transition: transform 650ms var(--ease-enter);
  }
  a:hover .plate > img,
  a:focus-visible .plate > img{
    transform: scale(1.02);
  }
}
@media (prefers-reduced-motion: reduce){
  .plate > img{ transition: none; }
  a:hover .plate > img{ transform: none; }
}
```

1.02 is a two-percent zoom: at 600px wide that is twelve pixels, visible as a breath and never as a bounce.

---

## 16 · negative space

Negative space in this style is measurable. Two numbers:

- **60/40** — in any plate, roughly 40% of the frame is the subject and 60% is the place around it.
- **the ivory margin** — a plate never touches the container edge; the gap above and below a plate is at least
  the 84px tight section value.

### 16.1 the 60/40 rule, illustrated in numbers

| plate width | subject width | margin left | margin right |
|---|---|---|---|
| 336px (one of three) | 134px | 101px | 101px |
| 520px (half) | 208px | 156px | 156px |
| 704px (two thirds) | 282px | 211px | 211px |
| 1072px (full) | 428px | 322px | 322px |

If a photograph is tighter than this, ask for a wider frame on set: step back a metre rather than crop later.
A crop cannot add the space that was not shot.

### 16.2 the space above a section head

```css
.section-head{
  text-align: center;
  margin-inline: auto;
  margin-bottom: 64px;
  max-width: 34rem;
}
```

Sixty-four below the head, 144 above it. A section head that is only 24px from its content looks like a form
label; at 64 the head has room to be read separately.

### 16.3 the empty column

A two-column block where one column holds a single short paragraph will look broken unless the empty half is
deliberate. Two options, both legal:

```html
<!-- option one: put the facts in the empty half -->
<div class="grid grid-2">
  <div class="measure"><p>…the story…</p></div>
  <div class="facts" style="grid-template-columns:1fr 1fr;margin-top:0">
    <div class="fact"><b>1894</b><span>the first workshop</span></div>
    <div class="fact"><b>3</b><span>people at the bench</span></div>
  </div>
</div>

<!-- option two: make the text column narrow and centre the pair -->
<div class="grid" style="grid-template-columns:minmax(0,32rem) minmax(0,1fr);gap:64px">
  <div class="measure"><p>…the story…</p></div>
  <div></div>
</div>
```

Option two is the atelier move: an empty column is the room the visitor is standing in.

### 16.4 vertical space inside a card

| card part | padding | note |
|---|---|---|
| outer | 24px | `.card` default |
| between label and title | 10px | inline `margin-top:10px` |
| between title and body | 8px | inline `margin-top:8px` |
| between body and foot | 12px | `.card__foot` border-top plus gap |
| a card with a plate on top | 0 | use `.card--flush` and pad the text below |

```html
<article class="card card--flush">
  <div class="plate plate--land" style="border:0;border-radius:0">
    <img src="img/linen.webp" width="800" height="533" alt="Folded ivory linen on a marble ledge.">
  </div>
  <div style="padding:20px 24px 24px">
    <p class="luxe-label">The cloth</p>
    <h3 class="t-h3" style="margin-top:10px">Ivory linen, washed twice</h3>
    <p class="t-sm t-muted" style="margin-top:8px">Woven in Kortrijk, cut and hemmed in the workshop.</p>
  </div>
</article>
```

### 16.5 the space between a rule and its content

A hairline that is followed immediately by text reads as an underline. Give it 12px:

```css
.rule{ margin: 24px 0; }
.section--rule{ padding-block: var(--space-section); }
```

---

## 17 · grade and tone

The palette is warm: ivory ground, ink text, a green band. Photographs sit inside that temperature, so they
have to be graded warm and quiet. A cool blue photograph on ivory looks pasted on.

### 17.1 what CSS may do

```css
.plate > img{
  filter: saturate(.92) contrast(1.02);
}
/* one graded plate, or every plate on a page — pick one, not both */
.plate--warm > img{
  filter: saturate(.88) sepia(.06) contrast(1.03);
}
```

| filter | allowed | why |
|---|---|---|
| `saturate(.85–.95)` | yes | removes the phone-camera pop |
| `sepia(.04–.08)` | yes | warms the whites towards ivory |
| `contrast(.98–1.05)` | yes | a flat phone image can take a little |
| `brightness(1.1+)` | no | it blows the highlights and kills the paper feel |
| `grayscale(1)` | only for an artist's own monochrome series | a whole page of grey is a funeral |
| `blur()` on a photo | no | that is a background trick and this style has no background photos |
| `mix-blend-mode` | no | the ivory does the tinting, not blend modes |

### 17.2 the ivory wash

If a photo is too bright, do not lower the brightness. Put a 6% ivory veil over it with a pseudo-element:

```css
.plate--veil::after{
  content: "";
  position: absolute;
  inset: 0;
  background: var(--bg);
  opacity: .06;
  pointer-events: none;
}
```

The result is the same as a slightly lower exposure but the highlights keep their detail.

### 17.3 the plate's hairline

Every plate carries `border: 1px solid var(--line)` — a warm black at 18% opacity. On the ivory ground this
reads as the edge of a print mount. Do not use `--line-2` (gold) on a plate border: gold is for hairlines
between blocks of type, not for framing a photograph, and a gold frame at 1px on a busy photo disappears.

### 17.4 on the green band

A photograph inside `.green-band` needs a light border so the edges do not dissolve into the green:

```html
<section class="green-band">
  <div class="container">
    <div class="plate plate--wide" style="border-color:var(--lx-gold-on-green);max-width:720px;margin:0 auto">
      <img src="img/exterior.webp" width="1440" height="810" alt="The house at dusk, two windows lit.">
    </div>
  </div>
</section>
```

---

## 18 · alt text and captions

Two sentences per image, maximum, and they do different jobs.

| kind | goes where | voice | length |
|---|---|---|---|
| alt text | `alt=""` attribute | a description of what is *there*, no adjectives of praise | 8–20 words |
| caption | `<figcaption class="luxe-label">` | a name and a place, uppercase via CSS | 2–5 words |

### 18.1 alt text rules

1. Say the object, then the setting. `An 18k gold signet ring resting on a folded ivory cloth.`
2. Never start with "Image of" or "Photo of" — a screen reader already says that.
3. Never repeat the caption verbatim.
4. Never put a price, a claim or a call to action in alt text.
5. Decorative plates take `alt=""` and no `role`.
6. A portrait gets the person's name and what they are doing: `Ines Varga at her desk, holding a print to the light.`
7. A building gets the material and the light: `A stone house facing south, two storeys, shutters open.`

### 18.2 alt text, by business

| business | plate | alt text |
|---|---|---|
| jewellery | a ring on cloth | `An 18k gold signet ring resting on a folded ivory cloth.` |
| hotel | a bedroom | `A corner room with a brass bed, one window open to the river.` |
| restaurant | a plate of food | `Roast turbot on a white plate with a spoon of green sauce.` |
| architecture | an interior | `A double-height room with a pale oak stair and a long window.` |
| clinic | a treatment room | `A quiet treatment room with a single chair and a linen-covered couch.` |
| tailor | a jacket on a form | `A midnight-blue wool jacket on a tailor's form, hand-stitched lapel.` |
| florist | a bouquet | `Five stems of pale ranunculus in a glass vase on a stone sill.` |
| gallery | a painting | `A large abstract canvas in ochre and grey, hung on a white wall.` |

### 18.3 caption voice

| bad caption | good caption |
|---|---|
| `Image of our beautiful workshop!` | `The workshop` |
| `Handcrafted with love by our artisans` | `Bench three` |
| `The finest materials money can buy` | `Recycled 18k` |
| `Where the magic happens` | `The pass, 6pm` |

A caption is a museum label: it names the thing so a visitor can look at it again.

---

## 19 · the shot list

A workshop visit should produce twelve usable plates. Send this list before the photographer arrives; it is
written for the luxe crop and the 60/40 rule.

| # | plate | ratio | subject position | notes |
|---|---|---|---|---|
| 1 | exterior, daylight | 3:2 | lower-left third | include one tree or one street corner for scale |
| 2 | doorway, no people | 4:5 | centre | the threshold is the house's face |
| 3 | the room, wide | 16:9 | horizon upper third | lights on, windows not blown |
| 4 | the workbench, from above | 1:1 | centre | one tool in focus, the rest soft |
| 5 | hands at work | 4:5 | upper third | no rings except the product |
| 6 | the material, unstyled | 1:1 | centre | the raw stock, on its own |
| 7 | the finished piece | 4:5 | eyes of the piece | on ivory or marble, never on a coloured cloth |
| 8 | the detail | 1:1 | centre | stitch, clasp, hinge: fill the frame |
| 9 | a person, at ease | 4:5 | upper third | hands visible, looking away from the lens |
| 10 | the shelf or vitrine | 3:2 | horizon upper third | nine objects maximum |
| 11 | the street at dusk | 3:2 | lower third | for the closing band |
| 12 | the spare frame | 3:2 | anything | the plate you did not plan; it becomes the hero |

### 19.1 the twelve-plate brief, as a checklist

- no direct flash; window light or a single continuous source
- no props that are not part of the trade
- nothing blue in the frame; if there is blue, the grade has to fight it
- one plate per shot type; do not deliver six versions for the page to choose from
- deliverables at 2× the largest CSS size: 4:5 at 1000×1250, 3:2 at 1600×1067, 16:9 at 1800×1013
- webp and jpg, both, with the same file name stem
- a metadata-free export; the EXIF of a workshop is not interesting and can leak a home address

### 19.2 the furniture that must not be in the frame

| object | why |
|---|---|
| a laptop with an email open | a house does not check email in a photograph |
| plastic water bottles | the entire warm grade dies around one blue cap |
| a clipboard | it says "consultant" |
| a client's name on a board or a screen | privacy, and a date is more interesting |
| a second photographer's strobe | explains the light and spoils the mystery |

---

## 20 · image stability

Nothing shifts when a page loads. That is not a nicety: a plate that jumps 300px is the single most visible
sign of a cheap page on a slow connection.

### 20.1 the four attributes

```html
<img src="img/room-1.webp"
     width="600" height="750"
     loading="lazy"
     decoding="async"
     alt="A pale oak table set for twelve, lit from the left.">
```

| attribute | effect | required |
|---|---|---|
| `width` + `height` | reserves the ratio before decode | yes, always, in the real pixel units |
| `loading="lazy"` | defers below-the-fold plates | yes below the fold; never on the hero |
| `decoding="async"` | keeps the main thread free | yes |
| `fetchpriority="high"` | pushes the hero ahead of the queue | hero only, and only one per page |

### 20.2 the wrapper does the cropping

```css
.plate{
  aspect-ratio: 4 / 5;
  overflow: hidden;
}
.plate > img{
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: 50% 30%;   /* horizon on the upper third */
}
```

With `aspect-ratio` on the wrapper and `object-fit: cover` on the image, the `width`/`height` attributes only
need to be *correct*, not *exact*: the ratio comes from CSS. But a wrong ratio causes a reflow on browsers that
lack `aspect-ratio` support, so set them truthfully anyway.

### 20.3 the hero plate

```html
<img src="img/house-dusk.webp" width="1600" height="900"
     fetchpriority="high"
     alt="The house at dusk, two windows lit.">
```

```css
.plate--hero{
  aspect-ratio: 16 / 9;
  background: var(--bg-2);   /* the tonal fill stands in while the image decodes */
}
```

No blur-up placeholder, no low-quality image placeholder, no shimmer. The tonal ivory panel *is* the
placeholder, and on this palette it is indistinguishable from the page.

### 20.4 the loading order on a plate-heavy page

| order | plate | loading |
|---|---|---|
| 1 | hero | eager, `fetchpriority="high"` |
| 2 | the one plate in the section below | eager |
| 3 | a row of three | lazy |
| 4 | gallery plates 4–12 | lazy |
| 5 | the closing plate on the green band | lazy |

### 20.5 measuring it

```js
// one-liner: run in the console after a hard reload; should print 0 or near 0
new PerformanceObserver(list => {
  for (const e of list.getEntries()) if (!e.hadRecentInput) console.log(e.value.toFixed(4));
}).observe({ type: 'layout-shift', buffered: true });
```

| score | meaning | action |
|---|---|---|
| 0.00–0.02 | stable | ship |
| 0.02–0.05 | one plate leaks its ratio | add aspect-ratio |
| 0.05–0.10 | the font swaps and reflows the h1 | add the fallback metric override |
| above 0.10 | the hero has no dimensions | fix before anything else |

### 20.6 the last word on plates

Between two plates, the ivory is the composition. A page with six plates and no room between them is a
catalogue; a page with three plates and 144px of ivory around each is an atelier. When in doubt, take out a
plate. The one you keep gets better.
