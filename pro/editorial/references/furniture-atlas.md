# Furniture atlas · the fixed parts of every page

Furniture is everything on a page that is not the article: the nameplate, the department bar, the running head, the deck, the byline, the credits, the folio, the colophon, the correction notice, the end card. Furniture is what makes thirty pages feel like one publication, so each piece has exactly one slot, one voice and one set of measurements.

`playbook-a.md` gave the theory; this atlas is the reference: every variant, its markup, its CSS, its breakpoints and its accessibility note.

---

## 1. The furniture map

| furniture | slot | type | appears | one per |
|---|---|---|---|---|
| nameplate | top of an issue front or an archive | Playfair 900, clamp(2rem,5vw,3rem) | fronts and issue pages | page |
| issue line | under the nameplate | Inter 600 11px, tracked .14em | with the nameplate | page |
| department bar | under the masthead or the running head | Inter 14px | every page | page |
| running head | above the article headline | Inter 12px uppercase + 11px meta | article pages | article |
| rubric | above the headline | Inter 600 12px uppercase, crimson | every article or section | block |
| kicker | above the headline of a series piece | Inter 12px, crimson, sentence case | series pieces | article |
| headline | first text block | Playfair 700 or 900 | every page | page |
| deck | under the headline | Source Serif italic 1.25rem | features, essays, reviews | article |
| standfirst | under the headline, instead of a deck | Source Serif italic 1.0625rem | essays | article |
| byline | under the deck | Inter 600 12px uppercase | every article | article |
| read time | inside the byline | part of the byline string | 10-minute-plus pieces | article |
| portrait | rail or byline | 36px avatar or 4:5 image | interviews, columns | article |
| folio | foot of the spread | Inter 600 11px uppercase | long reads, print-derived layouts | article |
| facts strip | after the third block | `.facts`, three numbers | features, data essays | article |
| credits | foot of the article | `.dl` or a line of Inter | every feature | article |
| correction notice | foot of the article, permanent | `.alert` with a date | corrected pieces | correction |
| tag row | below the credits | Inter 11px, comma separated | articles | article |
| related | after the folio | `.index-list` of three | articles | article |
| next story | foot of an issue | one link block | issue pieces | page |
| end card | after a long read | panel or row with one action | long reads | page |
| colophon | about page or issue back | `.dl` | print-derived layouts | issue |
| legal line | footer | Inter 13px muted | every page | page |
| footer index | bottom of every page | three or four columns | every page | page |

Two rules that carry the whole system: **one label above a heading** (a rubric or a kicker, never both, never a rubric plus a category badge) and **the byline is not a link farm** (name, place, read time).

---

## 2. Nameplate and issue line

```html
<header class="masthead container">
  <p class="name">Even</p>
  <div class="issue">
    <span>Issue 07 · Spring 2027</span>
    <span>Slow reporting on work, place and money</span>
    <span>£9 · four issues a year</span>
  </div>
</header>
```

| variant | left span | centre span | right span |
|---|---|---|---|
| magazine | issue number and season | the strapline | price and frequency |
| newspaper | edition and number | the place it serves | date and price |
| journal | volume and number | the field | date |
| student paper | issue and term | the institution | price, usually free |
| archive | "Archive" | "Every issue since 2024" | count |

```css
.masthead{border-bottom:3px solid var(--line-2);padding:22px 0 12px;text-align:center}
.masthead::after{content:"";display:block;height:1px;background:var(--line-2);margin-top:12px}
.masthead .name{font:900 clamp(2rem,5vw,3rem)/1 var(--font-display);letter-spacing:-.02em}
.masthead .issue{display:flex;justify-content:space-between;gap:12px;margin-top:10px;
  font:600 11px/1.4 var(--font-label);text-transform:uppercase;letter-spacing:.14em;color:var(--muted)}
@media(max-width:640px){
  .masthead{padding:var(--sp-4) 0 var(--sp-3)}
  .masthead .issue{flex-wrap:wrap;justify-content:center;gap:4px 12px}
}
@media(max-width:360px){.masthead .name{font-size:1.9rem}}
```

Accessibility: the nameplate is a `<p>`, not an `<h1>`, on pages that already have an `<h1>` (an issue front has its lead headline as the h1). On an archive index the nameplate may be the h1. The double rule is CSS: no images, no `border-image`.

---

## 3. Department bar

```html
<header class="nav">
  <div class="nav__inner container">
    <a class="nav__brand" href="index.html">The Bellwether<b>.</b></a>
    <nav class="nav__links" aria-label="Departments">
      <a href="news.html">News</a>
      <a href="features.html" aria-current="page">Features</a>
      <a href="reviews.html">Reviews</a>
      <a href="letters.html">Letters</a>
      <a href="archive.html">Archive</a>
    </nav>
    <div class="nav__cta">
      <a class="btn btn--secondary btn--sm" href="signin.html">Sign in</a>
      <a class="btn btn--primary btn--sm" href="subscribe.html">Subscribe</a>
    </div>
    <details class="nav-mobile">
      <summary class="icon-btn" aria-label="Departments">
        <svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><line x1="4" y1="7" x2="20" y2="7"></line><line x1="4" y1="12" x2="20" y2="12"></line><line x1="4" y1="17" x2="20" y2="17"></line></svg>
      </summary>
      <div class="nav-mobile__panel">
        <a href="news.html">News</a>
        <a href="features.html" aria-current="page">Features</a>
        <a href="reviews.html">Reviews</a>
        <a href="letters.html">Letters</a>
        <a href="archive.html">Archive</a>
      </div>
    </details>
  </div>
</header>
```

| rule | detail |
|---|---|
| links | five to seven departments; never more than seven |
| order | the order of the contents page, not the frequency of traffic |
| current page | `aria-current="page"` on the link, accent tick underneath |
| brand | publication name with an accent full stop; no image |
| CTA | one secondary (sign in) and one primary (subscribe) at most |
| mobile | hidden links and CTAs at 720px; details panel with 44px items |
| close behaviour | Escape, outside click, widening past 720px (pattern 15) |

The brand's accent full stop is the one accent in the bar; the primary button is the second. If a page also has a crimson rubric above the fold, one of the three is dropped.

---

## 4. Running head

```html
<header class="running-head">
  <span class="rubric">Feature</span>
  <span class="running-head__issue">Issue 07 · Spring</span>
  <span class="running-head__date"><time datetime="2027-03-04">4 March 2027</time></span>
</header>
```

| variant | left | middle | right |
|---|---|---|---|
| department | rubric | — | date |
| issue | issue | section | date |
| dateline | place | edition | date |
| series | series name | part n of m | date |
| page | rubric | print page | date |
| interview | "Interview · Name" | — | date |

```css
.running-head{display:flex;align-items:baseline;gap:var(--sp-4);flex-wrap:wrap;
  border-bottom:1px solid var(--line-2);padding-bottom:var(--sp-3)}
.running-head__issue{margin-left:auto;font:600 11px/1.4 var(--font-label);
  letter-spacing:var(--label-tracking);text-transform:uppercase;color:var(--muted)}
.running-head__date{font:600 11px/1.4 var(--font-label);letter-spacing:var(--label-tracking);
  text-transform:uppercase;color:var(--muted)}
@media(max-width:640px){.running-head__issue{margin-left:0}}
```

The running head is the article's only furniture above the headline. If a page has tabs or a breadcrumb too, they go above it, never below.

---

## 5. Kicker, rubric, and when to use which

| device | case | example | use for |
|---|---|---|---|
| rubric | uppercase, tracked, crimson | `FEATURE` | the department |
| kicker | sentence case, crimson | `A series on work and money · part two` | a series or an occasion |
| t-label | uppercase, tracked, muted | `Published 4 March` | metadata inside cards and panels |

```html
<p class="rubric">Feature</p>
<h1 class="t-display">the co-op that saved the steelworks</h1>
```

```html
<p class="kicker">The closing notice · part two of three</p>
<h1 class="t-h1">what the audit found</h1>
```

A piece never has both a rubric and a kicker. A piece with a kicker takes its department from the running head instead. The accent budget allows one of them above the fold, plus the brand's dot, plus the single primary button.

---

## 6. Deck and standfirst

```html
<p class="deck">Eleven years after the closure notice, 240 people own the plant that used to own the town.</p>
```

```css
.deck{font:italic 400 var(--fs-lede)/1.45 var(--font-body);color:var(--fg-2);max-width:52ch}
@media(max-width:640px){.deck{font-size:1.125rem;max-width:none}}
```

| device | where | length | rule |
|---|---|---|---|
| deck | features, reviews, interviews, data essays | 18 to 34 words | adds a fact; never restates the headline |
| standfirst | essays, long columns | one sentence, 50 words max | the opening of the argument |
| none | front of book, letters, obituaries | — | a page reference or the h1 alone is enough |

A deck carries a number, a place, a name or a consequence. A deck that carries none of those is deleted.

---

## 7. Byline

```html
<p class="byline">Ravi Sen · Photographs by Idris Kamau · 18 min read</p>
```

```html
<div class="byline" style="display:flex;gap:12px;align-items:center;margin-top:var(--sp-4)">
  <span class="avatar avatar--sm" aria-hidden="true">PF</span>
  <span class="t-sm t-muted">Priya Fernandes · March 2027</span>
</div>
```

| variant | string | use |
|---|---|---|
| standard | "Name · 18 min read" | features |
| with credits | "Name · Photographs by X · 18 min read" | photo-led pieces |
| with place | "Name · Nairobi · 11 min read" | interviews |
| with date | "Name · 4 March 2027" | columns, letters |
| avatar | 28px initials + name + date | landing pages, blog lists |

Byline rules: no "by" unless the publication's style uses it everywhere; no email; no social handles; no job title (that is the bio at the foot); no link on the name unless an author page exists.

---

## 8. Folio

```html
<nav class="folio container" aria-label="Issue position">
  <span>Even · Issue 07</span>
  <span aria-hidden="true">p. 14 of 96</span>
  <span class="folio__nav"><a href="issue-07-contents.html" aria-label="Issue 07 contents">Contents</a></span>
</nav>
```

```css
.folio{display:flex;justify-content:space-between;gap:var(--sp-3);flex-wrap:wrap;
  border-top:1px solid var(--line);padding-top:var(--sp-3);margin-top:var(--sp-7);
  font:600 11px/1.4 var(--font-label);letter-spacing:.12em;text-transform:uppercase;color:var(--muted)}
.folio a{color:var(--fg-2);text-decoration:none;border-bottom:1px solid var(--line)}
.folio a:hover{color:var(--fg);border-bottom-color:var(--accent)}
@media(max-width:360px){.folio{flex-direction:column;gap:4px}}
```

| variant | three slots |
|---|---|
| issue | publication and issue · page of total · contents link |
| series | series name · part n of m · next part link |
| archive | year · issue count · browse the archive |
| footer-style | publication · issue · date (no page numbers) |

A folio is optional. It belongs on long reads and print-derived layouts. On a 400-word review the folio is furniture without a reason.

---

## 9. Facts strip

```html
<div class="facts">
  <div class="fact"><b>240</b><span>Owners, all of them employees</span></div>
  <div class="fact"><b>£4.1m</b><span>Turnover in the first year back</span></div>
  <div class="fact"><b>11</b><span>Years between closure and reopening</span></div>
</div>
```

| rule | detail |
|---|---|
| count | three numbers; two is a sentence, four is a table |
| label | a phrase that says what is counted, never a single word |
| source | in the caption above or a `t-xs` line under, where the numbers come from data |
| placement | after the third block, never inside the first screen |
| typography | Playfair 900 (`--weight-display`), tabular figures |
| breakpoint | three columns at 768 and above; one column at 720 and below |

---

## 10. Credits and the article foot

```html
<footer class="article-foot">
  <dl class="dl">
    <dt>Reporting</dt><dd>Ravi Sen</dd>
    <dt>Photography</dt><dd>Idris Kamau</dd>
    <dt>Fact-checking</dt><dd>Hana Suh</dd>
    <dt>Supported by</dt><dd>The Rowntree Trust</dd>
  </dl>
  <p class="byline" style="margin-top:var(--sp-4)">Ravi Sen writes about work and industry. He lives in Sunderland.</p>
  <ul class="tag-row" role="list">
    <li><a href="tag-steel.html">Steel</a></li>
    <li><a href="tag-cooperatives.html">Co-operatives</a></li>
    <li><a href="tag-county-durham.html">County Durham</a></li>
  </ul>
</footer>
```

| part | content | rule |
|---|---|---|
| credits `dl` | reporting, photography, fact-checking, support | four rows at most; names only |
| bio | two sentences | no avatar larger than 36px, no social links |
| tags | three to six, comma separated | no pills, no counts |
| editing note | "This conversation has been edited for length and clarity" | in the credits, once |

---

## 11. Correction notice

```html
<div class="alert" role="note" style="max-width:62ch">
  <div>
    <strong class="alert__title">Correction, <time datetime="2027-03-06">6 March 2027</time></strong>
    <p>An earlier version said the plant employed 3,400 people at closure. The plant ledger records 3,700. The figure has been corrected above, and we are grateful to the reader who wrote in.</p>
  </div>
</div>
```

Rules: permanently at the foot of the piece; dated; states both versions; `role="note"`; the corrected text updated above; logged on the corrections page; never a silent edit.

---

## 12. Next story and end card

```html
<a class="next-story" href="feature-nightbus.html">
  <span class="t-label">Next in this issue · p. 22</span>
  <span class="t-h2" style="display:block;margin-top:var(--sp-2)">Six hours on the night bus</span>
  <span class="t-sm t-fg2" style="display:block;margin-top:var(--sp-2)">The Route 19 runs from the hospital to the docks and back.</span>
</a>
```

```html
<section class="container section-sm" style="border-top:2px solid var(--line-2)">
  <div class="row-between" style="align-items:flex-start">
    <div style="max-width:52ch">
      <p class="rubric">Next</p>
      <h2 class="t-h2" style="margin-top:var(--sp-3)">Six hours on the night bus</h2>
      <p class="t-sm t-fg2" style="margin-top:var(--sp-3)">The Route 19 runs from the hospital to the docks and back.</p>
      <a class="btn btn--primary" href="feature-nightbus.html" style="margin-top:var(--sp-4)">Read the next piece</a>
    </div>
    <div class="panel" style="max-width:280px">
      <p class="t-label">Thursday letter</p>
      <p class="t-sm t-fg2" style="margin-top:var(--sp-2)">One story, one number, one thing to read at the weekend.</p>
      <a class="btn btn--secondary btn--sm" href="newsletter.html" style="margin-top:var(--sp-3)">Get the letter</a>
    </div>
  </div>
</section>
```

An end card has one primary action and one quiet one. Two primaries is a menu, not an ending.

---

## 13. Colophon and legal line

```html
<section class="container section-sm" style="border-top:1px solid var(--line)">
  <p class="rubric">Colophon</p>
  <dl class="dl" style="margin-top:var(--sp-3);max-width:52ch">
    <dt>Display</dt><dd>Playfair Display, 900 and 700 italic</dd>
    <dt>Body</dt><dd>Source Serif 4, 1.125rem on 1.6</dd>
    <dt>Labels</dt><dd>Inter, 12px, tracked .14em</dd>
    <dt>Paper</dt><dd>100gsm uncoated, newsprint tone</dd>
    <dt>Run</dt><dd>1,900 copies, flat-packed</dd>
  </dl>
</section>
```

```html
<div class="footer__legal">
  <span>© 2027 Even · Printed in Sunderland</span>
  <span>Terms · Privacy · Corrections</span>
</div>
```

The legal line is one line at 1280, two at 390, in `--muted` at 13px. A copyright line is not an `<h3>`. A footer heading is `<p class="t-label">`.

---

## 14. Furniture across breakpoints

| furniture | 1280 | 768 | 390 | 320 |
|---|---|---|---|---|
| nameplate | 3rem, three issue spans in a row | 2.4rem, row | 2rem, stacked | 1.9rem |
| department bar | links + CTA | links + CTA | panel only | panel only |
| running head | one line, date right | one line | two lines | two lines |
| deck | 1.25rem, 52ch | 1.1875rem, 48ch | 1.125rem, full | 1.0625rem, full |
| byline | 12px | 12px | 11px | 11px |
| facts | 3 columns | 3 columns | 1 column | 1 column |
| folio | three items | three items | three items | stacked |
| credits `dl` | two columns | two columns | one column | one column |
| next story | row | row | stacked | stacked |
| footer | 4 columns | 2 columns | 1 column | 1 column |

---

## 15. Furniture checklist

| check | pass |
|---|---|
| one label above each heading (rubric or kicker, never both) | yes |
| the nameplate is a `<p>` on pages with an article h1 | yes |
| the department bar marks the current page with `aria-current` | yes |
| the running head carries the date once; the byline does not repeat it | yes |
| the deck adds a fact; the standfirst only appears on essays | yes |
| the byline names a person, a place and a read time where relevant | yes |
| the folio's position text is `aria-hidden` or the link has an `aria-label` | yes |
| the facts strip has three numbers with labels that say what is counted | yes |
| the credits name people; the correction notice is dated and permanent | yes |
| every tag is a link without a pill, a count or an emoji | yes |
| one primary action on the page, including the furniture | yes |
| the footer's headings are `t-label`, not heading elements | yes |
| nothing in the furniture is an image except the publication's name where the brand is a logo | yes |

---

## 16. A worked furniture sheet for one article

The whole set of furniture for one 2,800-word feature, in reading order, with the exact markup that goes on the page. Copy it and change the copy.

```html
<a class="skip-link" href="#main">Skip to content</a>

<header class="nav">
  <div class="nav__inner container">
    <a class="nav__brand" href="index.html">Even<b>.</b></a>
    <nav class="nav__links" aria-label="Departments">
      <a href="features.html" aria-current="page">Features</a>
      <a href="reviews.html">Reviews</a>
      <a href="letters.html">Letters</a>
      <a href="archive.html">Archive</a>
    </nav>
    <div class="nav__cta">
      <a class="btn btn--secondary btn--sm" href="signin.html">Sign in</a>
      <a class="btn btn--primary btn--sm" href="subscribe.html">Subscribe</a>
    </div>
  </div>
</header>

<main id="main">
  <article class="container section-sm" data-article>
    <header class="running-head">
      <span class="rubric">Feature</span>
      <span class="running-head__issue">Issue 07 · Spring</span>
      <span class="running-head__date"><time datetime="2027-03-04">4 March 2027</time></span>
    </header>

    <h1 class="t-h1" style="margin-top:var(--sp-4);max-width:22ch">the co-op that saved the steelworks</h1>
    <p class="deck" style="margin-top:var(--sp-4)">Eleven years after the closure notice, 240 people own the plant that used to own the town.</p>
    <p class="byline" style="margin-top:var(--sp-4)">Ravi Sen · Photographs by Idris Kamau · 18 min read</p>

    <div class="spread" style="margin-top:var(--sp-6)">
      <div class="well ed-body">
        <p>The closure notice arrived on a Tuesday, in an envelope, addressed to the personnel manager by name.</p>
        <figure class="figure figure--plate">
          <img src="images/consolu-1979.jpg" alt="Workers leaving a lit factory gate at dusk, in coats and flat caps" width="1600" height="1067" style="width:100%">
          <figcaption>The night shift leaving the Consett works, 1979. From the county archive, box 44. Photograph: county archive.</figcaption>
        </figure>
        <blockquote class="pullquote">
          No one in the town can remember a time before the plant.
          <cite>Ravi Sen, p. 14</cite>
        </blockquote>
        <h2>What the audit found</h2>
        <p>The 1979 accounts show a surplus in three of four quarters, and the closure order came from a board meeting in London on 4 June.</p>
        <div class="facts">
          <div class="fact"><b>240</b><span>Owners, all of them employees</span></div>
          <div class="fact"><b>£4.1m</b><span>Turnover in the first year back</span></div>
          <div class="fact"><b>11</b><span>Years between closure and reopening</span></div>
        </div>
      </div>

      <aside class="rail" aria-label="At a glance">
        <p class="rubric">At a glance</p>
        <dl class="dl" style="margin-top:var(--sp-3)">
          <dt>Place</dt><dd>Consett, County Durham</dd>
          <dt>Opened</dt><dd>1962</dd>
          <dt>Closed</dt><dd>1980</dd>
          <dt>Reopened</dt><dd>1991, as a co-operative</dd>
          <dt>Owners</dt><dd>240, all employees</dd>
        </dl>
        <div class="panel" style="margin-top:var(--sp-5)">
          <p class="t-label">Subscribe</p>
          <p class="t-sm t-fg2" style="margin-top:var(--sp-2)">Four issues a year, £36, posted flat so the spine does not crack.</p>
          <a class="btn btn--primary btn--sm btn--block" href="subscribe.html" style="margin-top:var(--sp-3)">Start a subscription</a>
        </div>
      </aside>
    </div>

    <footer class="article-foot">
      <dl class="dl">
        <dt>Reporting</dt><dd>Ravi Sen</dd>
        <dt>Photography</dt><dd>Idris Kamau</dd>
        <dt>Fact-checking</dt><dd>Hana Suh</dd>
        <dt>Supported by</dt><dd>The Rowntree Trust</dd>
      </dl>
      <p class="byline" style="margin-top:var(--sp-4)">Ravi Sen writes about work and industry. He lives in Sunderland.</p>
      <ul class="tag-row" role="list">
        <li><a href="tag-steel.html">Steel</a></li>
        <li><a href="tag-cooperatives.html">Co-operatives</a></li>
        <li><a href="tag-county-durham.html">County Durham</a></li>
      </ul>
    </footer>

    <nav class="folio" aria-label="Issue position">
      <span>Even · Issue 07</span>
      <span aria-hidden="true">p. 14 of 96</span>
      <span class="folio__nav"><a href="issue-07-contents.html" aria-label="Issue 07 contents">Contents</a></span>
    </nav>

    <div class="alert" role="note" style="max-width:62ch;margin-top:var(--sp-5)">
      <div>
        <strong class="alert__title">Correction, <time datetime="2027-03-06">6 March 2027</time></strong>
        <p>An earlier version said the plant employed 3,400 people at closure. The plant ledger records 3,700.</p>
      </div>
    </div>
  </article>
</main>

<footer class="footer">
  <div class="container">
    <div class="footer__legal">
      <span>© 2027 Even · Printed in Sunderland</span>
      <span>Terms · Privacy · Corrections</span>
    </div>
  </div>
</footer>
```

| slot in the sheet | class | one thing to check |
|---|---|---|
| department bar | `.nav` | current page marked with `aria-current` |
| running head | `.running-head` | date once, in a `<time>` |
| headline | `.t-h1` | one h1, max 22ch |
| deck | `.deck` | adds a number or a place |
| byline | `.byline` | name, credit, read time |
| body | `.well.ed-body` | drop cap on the first paragraph |
| plate | `.figure--plate` | caption with credit |
| pull quote | `.pullquote` | copied exactly, cited |
| crosshead | `<h2>` | no full stop |
| facts | `.facts` | three numbers, labels say what is counted |
| rail | `.rail` | starts at the byline, not above it |
| at a glance | `.dl` | four to six rows |
| subscribe | `.panel` | the page's only primary button |
| credits | `.article-foot` | four rows at most |
| tags | `.tag-row` | three to six, no pills |
| folio | `.folio` | position text hidden, link labelled |
| correction | `.alert[role=note]` | dated, permanent |
| footer | `.footer__legal` | one line at 1280 |
