# Print to web, publication operations and audits · playbook C

Playbook A held the grid and playbook B filled it. This playbook moves a printed product online without losing its character, then covers the parts every real publication needs: navigation, paywalls, newsletters, archives, accessibility for serif-heavy pages, and behaviour at 320, 390, 768 and 1280.

One rule sits above everything here: **translate the format, do not photograph it.** A broadsheet's authority comes from its column discipline, not from a fake fold line across the page.

---

## 1. The four print formats and their web equivalents

| format | print signal | web translation | token shifts | never |
|---|---|---|---|---|
| broadsheet | 6 to 8 narrow columns, serif headline, dense | 12-col grid, 8/4 spread, three-up index rows | body 1.125rem, measure 66ch, `--space-section` 96px | centred masthead with a fake date strip on every page |
| tabloid | big bold headline, one image, short stories | display headline at `--fs-display` 900, one hero plate | display clamped to 4.6rem, measure 60ch | shouty ALL CAPS headlines, red banners everywhere |
| journal | two columns, small type, numbered sections, abstracts | 9/3 spread, numbered crossheads, `.notes` | body 1.0625rem with 1.65 line-height, measure 72ch | three-column body prose on the web |
| zine | asymmetric grid, mixed sizes, tape and staples | 7/5 spread, rotated rubric, off-grid figure that still obeys the container | radius 0, no rules on some blocks, tighter `--sp-5` rhythm | torn-paper textures, tilt transforms, sticker badges |

### 1.1 Broadsheet

```css
/* broadsheet: more columns, tighter leading, ruled index rows */
.bs-lead{display:grid;grid-template-columns:repeat(12,minmax(0,1fr));gap:var(--sp-4)}
.bs-lead__story{grid-column:span 6}
.bs-lead__story--secondary{grid-column:span 3;border-left:1px solid var(--line);padding-left:var(--sp-4)}
.bs-lead h2{font-size:clamp(1.75rem,3.2vw,2.5rem);line-height:1.06}
.bs-lead__story--secondary h2{font-size:var(--fs-h3);line-height:1.3}
@media(max-width:900px){
  .bs-lead__story,.bs-lead__story--secondary{grid-column:1 / -1;border-left:0;padding-left:0}
}
```

```html
<section class="container section-sm">
  <div class="bs-lead">
    <article class="bs-lead__story">
      <p class="rubric">Council</p>
      <h2 class="t-h2" style="margin-top:var(--sp-2)">The 19 bus gets a later last service</h2>
      <p class="t-sm t-fg2" style="margin-top:var(--sp-2)">From March the last bus leaves the docks at 01:10, after a petition signed by 2,100 night workers.</p>
      <p class="byline" style="margin-top:var(--sp-2)">Marta Oyelaran · 4 min read</p>
    </article>
    <article class="bs-lead__story bs-lead__story--secondary">
      <p class="rubric">Money</p>
      <h2 style="margin-top:var(--sp-2)">Bus fares rise six percent in April</h2>
      <p class="t-xs t-muted" style="margin-top:var(--sp-2)">p. 4</p>
    </article>
    <article class="bs-lead__story bs-lead__story--secondary">
      <p class="rubric">Food</p>
      <h2 style="margin-top:var(--sp-2)">A winter tomato worth the name</h2>
      <p class="t-xs t-muted" style="margin-top:var(--sp-2)">p. 7</p>
    </article>
  </div>
</section>
```

A broadsheet web page has three habits worth keeping: a lead story given twice the width of its neighbours, secondary stories ruled on the left rather than boxed, and page references in the index voice.

### 1.2 Tabloid

```css
.tab-lead h1{font-size:clamp(2.6rem,7vw,4.6rem);font-weight:900;line-height:.95;letter-spacing:-.02em;max-width:18ch}
.tab-lead .deck{font-style:normal;font-size:1.375rem;max-width:48ch}
.tab-plate{border-top:3px solid var(--line-2);border-bottom:1px solid var(--line);padding:var(--sp-4) 0}
```

```html
<article class="container section-sm tab-lead">
  <p class="rubric">Investigation</p>
  <h1 class="t-display" style="margin-top:var(--sp-3)">the night bus that never ran</h1>
  <p class="deck" style="margin-top:var(--sp-4)">Eleven timetables, one cancelled route, and 2,100 signatures the council says it never received.</p>
  <p class="byline" style="margin-top:var(--sp-4)">Ravi Sen · 9 min read</p>
  <figure class="figure tab-plate">
    <img src="images/route-19.jpg" alt="A bus stop at night with a printed timetable under glass" style="width:100%">
    <figcaption>The printed timetable at the dock gate still shows the 00:20 service.</figcaption>
  </figure>
</article>
```

Tabloid type is big, but it is not loud. No ALL CAPS, no inverted banners, no exclamation marks. The boldness is the scale and the single plate.

### 1.3 Journal

```html
<article class="container section-sm">
  <header class="running-head">
    <span class="rubric">Research article</span>
    <span class="running-head__issue">Vol. 12, No. 3</span>
    <span class="running-head__date"><time datetime="2027-09-01">September 2027</time></span>
  </header>
  <h1 class="t-h1" style="margin-top:var(--sp-4);max-width:26ch">soil moisture as an early signal of pasture failure</h1>
  <p class="deck" style="margin-top:var(--sp-4)">A three-season record from twelve hill farms in the Cheviots.</p>
  <p class="byline" style="margin-top:var(--sp-4)">A. Rutherford, M. Idowu, K. Sato · 22 min read</p>
  <div class="spread" style="margin-top:var(--sp-5)">
    <div class="well ed-body">
      <p class="t-label">Abstract</p>
      <p>We measured soil moisture weekly at 48 points across twelve hill farms from 2024 to 2026 and compared the series with pasture yield recorded by the same farms.</p>
      <h2>1. Introduction</h2>
      <p>Pasture failure in upland farms is usually noticed in the yield figure, which arrives a season late.</p>
      <h2>2. Method</h2>
      <p>Sensors were buried at 20cm and read by hand every Friday, because the automatic loggers lost two winters.</p>
    </div>
    <aside class="rail" aria-label="Article details">
      <p class="rubric">In this article</p>
      <ol class="toc" role="list">
        <li><a href="#s1">1. Introduction</a></li>
        <li><a href="#s2">2. Method</a></li>
        <li><a href="#s3">3. Results</a></li>
        <li><a href="#s4">4. Discussion</a></li>
      </ol>
      <p class="t-xs t-muted" style="margin-top:var(--sp-4)">Received 4 May 2027 · Accepted 21 July 2027 · Published 1 September 2027</p>
    </aside>
  </div>
</article>
```

```css
.toc{list-style:none;padding:0;margin:var(--sp-3) 0 0;display:flex;flex-direction:column;gap:var(--sp-2);
  font-family:var(--font-label);font-size:var(--fs-xs)}
.toc a{color:var(--fg-2);text-decoration:none;border-bottom:1px solid var(--line)}
.toc a:hover{color:var(--fg);border-bottom-color:var(--accent)}
```

Journal pages keep numbered sections, a sticky table of contents and a received/accepted/published line. Body text is 1.0625rem at 1.65 line-height and the measure runs to 72ch; that is the one place this style allows a longer line.

### 1.4 Zine

```css
.zine{display:grid;grid-template-columns:7fr 5fr;gap:var(--sp-5)}
.zine__slip{background:var(--bg-2);border:1px solid var(--line);padding:var(--sp-4);transform:none}
.zine__slip .rubric{display:inline-block;border-bottom:2px solid var(--accent);padding-bottom:2px}
.zine h1{font-size:clamp(2.4rem,6vw,3.8rem);line-height:.98;max-width:14ch}
@media(max-width:900px){.zine{grid-template-columns:1fr}}
```

```html
<section class="container section-sm">
  <div class="zine">
    <div>
      <p class="rubric">Issue 4 · Rubbish</p>
      <h1 class="t-display" style="margin-top:var(--sp-3)">what we throw away and who takes it</h1>
      <p class="deck" style="margin-top:var(--sp-4)">Nine people, four bins, one pickup truck.</p>
    </div>
    <aside class="zine__slip">
      <p class="t-label">In this issue</p>
      <ul class="t-sm t-fg2" style="margin-top:var(--sp-2);list-style:none;padding:0;display:flex;flex-direction:column;gap:6px">
        <li>A bin diary, eleven days</li>
        <li>The man who takes the glass</li>
        <li>Letters, mostly angry</li>
      </ul>
    </aside>
  </div>
</section>
```

Zine stores its asymmetry in the grid ratio and the slip panels, never in rotation or tilt. If a block looks pasted on, it has left the style.

---

## 2. Photo direction

Photography in this style is documentary: available light, no stock models, no handshake, no laptop-on-desk. The page supplies the frame; the photograph supplies the fact.

| picture role | crop | treatment | caption | where |
|---|---|---|---|---|
| lead plate | 3:2, full well width | straight, no filter, 1px `--line` border optional | one sentence, credit | after the first block |
| portrait | 4:5, 220 to 320px | straight | name and role | rail or byline |
| detail | 1:1, 120px | straight | one line | inside a rail list |
| archive plate | 3:2, sepia if the original is sepia | no added grain | collection and box number | features, obituaries |
| chart | vector, `currentColor` | ink plus one accent | figure number and takeaway | data essays |

```html
<figure class="figure">
  <img src="images/portrait-nkemelu.jpg" alt="Amara Nkemelu standing in the doorway of an unfinished clinic, a roll of drawings under her arm" width="640" height="800" style="width:100%;border:1px solid var(--line)">
  <figcaption>Amara Nkemelu at the Kibera site, January 2027. Photograph: Idris Kamau.</figcaption>
</figure>
```

Rules that hold for every image:

1. `width` and `height` attributes on every `<img>` so the page does not jump; `height:auto` from the reset keeps the ratio.
2. Alt text describes what is visible and why it matters to the piece; it is not a filename and not "photo".
3. Decorative rules, dots and dividers are CSS, never images.
4. One image per view on a phone; two plates side by side only four columns wide or more.
5. No image is placed behind text. No text is placed over an image without a solid panel.
6. Captions carry the credit. A photo credit line at the top of the piece is a magazine habit that does not survive to the web.

### 2.1 Illustration direction

Where photography cannot be had, the style's illustration is line drawing: one weight of stroke, ink on paper, no gradients, no drop shadows, no colour except one crimson fill.

```html
<figure class="figure">
  <div class="figure__frame">
    <svg viewBox="0 0 480 200" role="img" aria-label="Line drawing of a steelworks: three stacks, a gantry and a cooling tower" style="width:100%;height:auto">
      <g fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round">
        <rect x="40" y="120" width="180" height="60"></rect>
        <rect x="80" y="80" width="24" height="40"></rect>
        <rect x="140" y="60" width="24" height="60"></rect>
        <rect x="196" y="90" width="20" height="30"></rect>
        <path d="M240 180 L300 100 L360 180"></path>
        <path d="M300 100 L300 60"></path>
        <line x1="20" y1="180" x2="460" y2="180"></line>
      </g>
      <rect x="256" y="96" width="88" height="8" fill="var(--accent)"></rect>
    </svg>
  </div>
  <figcaption><span class="figure__num">Fig. 3</span> The works in 1979: three stacks, one gantry, one cooling tower.</figcaption>
</figure>
```

The rule for illustration: if a drawing needs shading to be understood, draw a different view. Unfilled shapes and one accent are the whole vocabulary.

---

## 3. Navigation for publications

A publication's navigation is a contents page, not a product menu. It names departments, not features. It stays one line at 1280 and collapses to a details panel at 720 or below.

### 3.1 The department bar

```html
<header class="nav">
  <div class="nav__inner container">
    <a class="nav__brand" href="index.html">The Bellwether<b>.</b></a>
    <nav class="nav__links" aria-label="Departments">
      <a href="news.html">News</a>
      <a href="features.html">Features</a>
      <a href="reviews.html">Reviews</a>
      <a href="letters.html" aria-current="page">Letters</a>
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
        <a href="features.html">Features</a>
        <a href="reviews.html">Reviews</a>
        <a href="letters.html">Letters</a>
        <a href="archive.html">Archive</a>
      </div>
    </details>
  </div>
</header>
```

### 3.2 Navigation patterns, ranked

| pattern | where it fits | how it behaves | cost |
|---|---|---|---|
| department bar | newspapers, weeklies | one line, five to seven departments | none |
| masthead plus bar | magazines with issues | nameplate centred, departments below in Inter 13px | extra row, drops on scroll |
| issue switcher | quarterlies, journals | a select of issues next to the nameplate | needs a label |
| section tabs | a single long running section | `.tabs` under the running head | one row |
| sticky reading bar | long reads | 2px progress rule plus the department name | must not cover text at 200% zoom |
| breadcrumb trail | archives, journal articles | `.crumbs` under the nav | one line, small |
| sidebar contents | any article over 2,500 words | sticky in the rail | rail only |
| footer index | every publication | full department list, four columns | none |

### 3.3 The sticky reading bar

```html
<div class="readbar" data-readbar>
  <div class="container readbar__inner">
    <a class="readbar__dept" href="features.html">Features</a>
    <span class="readbar__title">The co-op that saved the steelworks</span>
    <span class="readbar__pct" data-readpct>0%</span>
  </div>
  <div class="readbar__track"><span class="readbar__fill" data-readfill></span></div>
</div>
```

```css
.readbar{position:sticky;top:0;z-index:var(--z-sticky);background:var(--bg);
  border-bottom:1px solid var(--line);transform:translateY(-100%);transition:transform var(--dur-state) var(--ease-state)}
.readbar.is-shown{transform:none}
.readbar__inner{display:flex;align-items:center;gap:var(--sp-3);min-height:48px}
.readbar__dept{font:600 11px/1 var(--font-label);letter-spacing:var(--label-tracking);text-transform:uppercase;
  color:var(--accent);text-decoration:none}
.readbar__title{font-family:var(--font-display);font-size:var(--fs-sm);color:var(--fg);
  overflow:hidden;text-overflow:ellipsis;white-space:nowrap;flex:1}
.readbar__pct{font-family:var(--font-mono);font-size:11px;color:var(--muted)}
.readbar__track{height:2px;background:var(--line)}
.readbar__fill{display:block;height:100%;width:0;background:var(--accent);transition:width 80ms linear}
@media(prefers-reduced-motion:reduce){.readbar{transition:none}.readbar__fill{transition:none}}
```

The bar is one line of furniture, 48px tall, shown only after the byline scrolls out of view. Never a floating circle, never a percentage bubble, never a share rail pinned to the left edge.

### 3.4 Department page navigation

A department page (News, Reviews) uses `.tabs` to switch between the sub-lists: latest, most read, most discussed. Tabs are real `<button role="tab">` elements with `aria-selected` and a matching `aria-controls` panel.

```html
<div class="tabs" role="tablist" aria-label="Review lists">
  <button class="tab" role="tab" id="tab-latest" aria-selected="true" aria-controls="panel-latest" type="button">Latest</button>
  <button class="tab" role="tab" id="tab-read" aria-selected="false" aria-controls="panel-read" tabindex="-1" type="button">Most read</button>
  <button class="tab" role="tab" id="tab-season" aria-selected="false" aria-controls="panel-season" tabindex="-1" type="button">By season</button>
</div>
<div class="tabpanel" id="panel-latest" role="tabpanel" aria-labelledby="tab-latest" tabindex="0">…</div>
<div class="tabpanel" id="panel-read" role="tabpanel" aria-labelledby="tab-read" tabindex="0" hidden>…</div>
<div class="tabpanel" id="panel-season" role="tabpanel" aria-labelledby="tab-season" tabindex="0" hidden>…</div>
```

The arrow-key behaviour belongs in `scripts-advanced.md` (pattern 1). Markup alone gives a working tab set only if the script is present; never ship tabs without it.

---

## 4. Pull quotes and page furniture

The pull quote is the style's loudest typographic part and its most abused. Print sets one pull quote per feature, taken from the body, set large in the same typeface as the headline, breaking the column rule. Everything below follows from that.

### 4.1 The anatomy of a pull quote

```html
<blockquote class="pullquote">
  No one in the town can remember a time before the plant.
  <cite>Ravi Sen, p. 14</cite>
</blockquote>
```

| part | specification | token |
|---|---|---|
| face | Playfair Display italic 700 | `--ed-display` |
| size | 1.75rem at 1280, 1.5rem at 768, 1.375rem at 390 | inline |
| line-height | 1.25 | — |
| measure | 34ch desktop, full width on phones | — |
| rules | 1px `--line-2` top and bottom | `--ed-rule-strong` |
| padding | 20px block | `--sp-5` |
| margin | 28px block | `--sp-6`-adjacent |
| colour | ink | `--fg` |
| cite | Inter 12px uppercase tracked, `--muted` | `--font-label` |

### 4.2 Where it goes

- After the third or fourth paragraph, where a reader's attention first dips.
- Always inside the well, never in the rail (a rail pull quote is just a caption with big type).
- Inside `.two-col`, with `column-span:all`, so it breaks the rule between columns, which is exactly what print does.
- Never twice in one article. A second one is a highlight reel, not a magazine.

### 4.3 Pull quote failures

| failure | why it fails | fix |
|---|---|---|
| a line written for the pull quote, not taken from the body | the reader finds it again later and feels cheated | copy an existing sentence exactly |
| the whole paragraph set at 1.75rem | it is a block quote pretending | cut to under 24 words |
| crimson type | it breaks the accent budget | ink only, the rule can carry the accent |
| quotes inside the quote | decorative marks clutter a serif italic | no quotation marks unless the line is speech |
| centred | the style is flush left everywhere | left aligned, measure 34ch |
| a shadow or a background panel | banned | rules only |
| three pull quotes in one article | clutter | one |
| a pull quote in a review or column | those forms are too short | none |

### 4.4 The rest of the furniture kit

```html
<p class="kicker">A series on work, money and the places between</p>
<p class="standfirst">The closure notice arrived on a Tuesday.</p>
<p class="credit-line">Reporting supported by the Rowntree Trust</p>
<hr class="rule rule--strong">
<p class="folio">Even · Issue 07 · p. 14</p>
```

```css
.kicker{font-family:var(--font-label);font-size:var(--fs-xs);letter-spacing:var(--label-tracking);
  text-transform:uppercase;color:var(--accent)}
.standfirst{font-family:var(--ed-serif);font-style:italic;font-size:1.0625rem;color:var(--fg-2);max-width:56ch}
.credit-line{font-family:var(--font-label);font-size:11px;letter-spacing:var(--label-tracking);
  text-transform:uppercase;color:var(--muted);border-top:1px solid var(--line);padding-top:var(--sp-3);margin-top:var(--sp-5)}
```

| furniture | one job | appears | never |
|---|---|---|---|
| kicker | names a series | once, above the headline | as a badge, pill or tag |
| rubric | names the department | once, in the running head | twice on one page |
| deck | adds the consequence | under the headline | as a summary of the headline |
| standfirst | an opening sentence of fifty words or fewer | essays, long features | when there is already a deck |
| credit line | who paid for the work | foot of the article | above the headline |
| folio | where the reader is | foot of the spread | on a landing page |
| facts strip | three numbers | after the first block | as marketing stats |
| byline | who and when | under the deck | as a link to an author archive with three names |

---

## 5. Paywalls and subscriptions

A paywall is furniture, not a wall. The style's version is a **metered notice inside the flow**: the article continues, the reader sees exactly where the line is, and the offer sits in the flow at the line rather than floating over the text.

### 5.1 The three levels

| level | what the reader sees | markup | rule |
|---|---|---|---|
| open | the whole article | `.ed-body` | every article's first 30 days, and everything in the letters page |
| metered | four paragraphs, then a notice band, then a locked block | `.paywall` | meter counts per browser, resets monthly, never on the same article twice |
| member | the article plus the notes | `.ed-body` with `.notes` | notes are the member benefit; the body is never hidden |

### 5.2 The in-flow paywall band

```html
<div class="paywall" data-paywall>
  <p class="rubric">You have read four free articles this month</p>
  <h2 class="t-h3" style="margin-top:var(--sp-2)">The rest of this piece runs to 2,400 words and three figures.</h2>
  <p class="t-sm t-fg2" style="margin-top:var(--sp-3);max-width:56ch">
    A subscription is £36 a year, posted flat, or £4 a month online. It pays for the reporting, the photographs and the fact-checker.
  </p>
  <div class="btn-row" style="margin-top:var(--sp-4)">
    <a class="btn btn--primary" href="subscribe.html">Subscribe for £4 a month</a>
    <button class="btn btn--secondary" type="button" data-unlock-note>Show me the rest today</button>
  </div>
</div>
```

```css
.paywall{border-top:2px solid var(--line-2);border-bottom:2px solid var(--line-2);
  padding:var(--sp-5) 0;margin-block:var(--sp-6);max-width:62ch}
.paywall + .ed-body p{filter:none}
.is-locked{position:relative;max-height:180px;overflow:hidden}
.is-locked::after{content:"";position:absolute;left:0;right:0;bottom:0;height:96px;background:var(--bg)}
```

The locked block ends mid-sentence with a fade to `--bg`, never with a blur or a shadow. The fade is a linear alpha over the paper colour; using `linear-gradient` is banned by the linter, so the locked block in this style is **clipped at a paragraph boundary** instead — cut after a complete paragraph that ends the thought it started. That reads better and passes the rules.

### 5.3 Subscription page furniture

| block | content | markup |
|---|---|---|
| plan table | three plans, one featured | `.pricing > .plan` with one `.plan--featured` |
| what the money does | three lines, real numbers | `.facts` |
| sample issue | one feature opened, one spread shown | `.card--quiet` |
| FAQ | six questions | `details.acc` |
| gift | a one-line note in the panel | `.panel` |
| cancel policy | one sentence, no asterisk | `.t-xs t-muted` |

```html
<div class="pricing">
  <div class="plan">
    <p class="plan__name">Digital</p>
    <p class="plan__price">£4<small> a month</small></p>
    <ul class="plan__list">
      <li>Everything on the site</li>
      <li>The issue when it is published</li>
      <li>Cancel any month, one click</li>
    </ul>
    <a class="btn btn--secondary" href="subscribe.html">Start digital</a>
  </div>
  <div class="plan plan--featured">
    <p class="plan__name">Print and digital</p>
    <p class="plan__price">£36<small> a year</small></p>
    <ul class="plan__list">
      <li>Four issues posted flat</li>
      <li>Everything on the site</li>
      <li>The back catalogue, all seven issues</li>
      <li>Letters page credit for subscribers</li>
    </ul>
    <a class="btn btn--primary" href="subscribe.html">Start print</a>
  </div>
  <div class="plan">
    <p class="plan__name">Institution</p>
    <p class="plan__price">£180<small> a year</small></p>
    <ul class="plan__list">
      <li>Six seats</li>
      <li>Library copies of each issue</li>
      <li>Reprint rights, one library</li>
    </ul>
    <a class="btn btn--secondary" href="contact.html">Invoice the office</a>
  </div>
</div>
```

### 5.4 The etiquette of the wall

- The notice never overlays the text. It sits in the flow where the reading stopped.
- The first paragraph of an article is always free. A reader must see the voice before being asked for money.
- The subscribe ask never appears inside the first screen of an open article; it appears after the facts strip.
- A member who is signed in never sees the band, not even a disabled version.
- The locked sentence is clipped at a paragraph boundary. No blur, no veil, no gradient.
- Copy: "You have read four free articles this month" — never "Unlock unlimited access to premium journalism".

---

## 6. Newsletters

A publication's newsletter is a letter from the editor, set in the same voice. In the browser it is a plain signup block; in the inbox it follows `email.md`.

### 6.1 The signup block

```html
<section class="container section-sm">
  <div class="panel" style="max-width:62ch">
    <p class="rubric">The Thursday letter</p>
    <h2 class="t-h3" style="margin-top:var(--sp-2)">One story, one number and one thing to read at the weekend.</h2>
    <p class="t-sm t-fg2" style="margin-top:var(--sp-3)">Sent on Thursdays at 07:00. About 600 words. Unsubscribe link in every one.</p>
    <form class="signup" action="subscribe.html" method="get" novalidate>
      <div class="field" style="margin-top:var(--sp-4)">
        <label class="field__label" for="nl-email">Email address</label>
        <input class="input" id="nl-email" name="email" type="email" autocomplete="email" required aria-describedby="nl-hint">
        <p class="field__hint" id="nl-hint">No forwarding to anyone else. One sender address, always the same.</p>
      </div>
      <button class="btn btn--primary" type="submit" style="margin-top:var(--sp-4)">Send me the letter</button>
    </form>
  </div>
</section>
```

### 6.2 Newsletter layout in the browser

| block | content | example |
|---|---|---|
| issue number | "No. 48" | tiny, in the running head |
| editor's note | 80 words, first person | the only voice in the letter |
| the story | headline, deck, link | one per letter |
| the number | one figure with a sentence | `30,000` tonnes of steel |
| the weekend read | one link, why it matters | 1 sentence |
| reply prompt | "Reply with your answer" | builds the letters page |

### 6.3 The issue archive page

```html
<ol class="index-list" role="list">
  <li class="index-row">
    <a class="index-row__title" href="letter-48.html">No. 48 · The bus that wasn't there</a>
    <span class="index-row__meta">Thursday letter</span>
    <span class="index-row__meta index-row__meta--num">12 Mar 2027</span>
  </li>
  <li class="index-row">
    <a class="index-row__title" href="letter-47.html">No. 47 · The smallest clinic in the county</a>
    <span class="index-row__meta">Thursday letter</span>
    <span class="index-row__meta index-row__meta--num">5 Mar 2027</span>
  </li>
  <li class="index-row">
    <a class="index-row__title" href="letter-46.html">No. 46 · What the census kept</a>
    <span class="index-row__meta">Thursday letter</span>
    <span class="index-row__meta index-row__meta--num">26 Feb 2027</span>
  </li>
</ol>
```

---

## 7. Archives

An archive is the publication's memory and the hardest page to keep honest. It has three jobs: let a reader find a specific issue, let a reader wander an issue, and never break a link that was printed.

### 7.1 The archive index

| element | markup | note |
|---|---|---|
| year group | `<section>` per year | heading with the year in Playfair |
| issue card | `.panel` with issue number, season, three lines | no cover images above the fold |
| issue number | `.rubric` | "Issue 06" |
| link | `.btn--secondary btn--sm` | "Read issue 06" |
| count | "9 pieces · 96 pages" | in `.t-xs t-muted` |
| search | `.search` at the top | filter on title and keyword |
| filter chips | plain buttons, not pills | current one carries the accent tick |

```html
<section class="section-sm" style="border-top:1px solid var(--line-2)">
  <div class="container">
    <div class="row-between">
      <h2 class="t-h2">Archive</h2>
      <div class="search" style="max-width:280px;width:100%">
        <svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"></circle><line x1="16.5" y1="16.5" x2="21" y2="21"></line></svg>
        <label class="sr-only" for="arc-q">Search the archive</label>
        <input class="input" id="arc-q" type="search" placeholder="Search by title or issue" data-archive-search>
      </div>
    </div>
    <div class="grid grid--3" style="margin-top:var(--sp-6);gap:var(--sp-5)" data-archive-list>
      <article class="panel" data-issue="06 winter cold" data-keywords="winter cold ice docks">
        <p class="rubric">Issue 06</p>
        <p class="t-h3" style="margin-top:var(--sp-2)">Winter</p>
        <p class="t-sm t-fg2" style="margin-top:var(--sp-2)">Nine pieces on cold work: ice rinks, night shifts, frozen docks.</p>
        <p class="t-xs t-muted" style="margin-top:var(--sp-2)">9 pieces · 96 pages</p>
        <a class="btn btn--secondary btn--sm" href="issue-06.html" style="margin-top:var(--sp-3)">Read issue 06</a>
      </article>
      <article class="panel" data-issue="05 autumn harvest" data-keywords="autumn harvest haulage buses">
        <p class="rubric">Issue 05</p>
        <p class="t-h3" style="margin-top:var(--sp-2)">Autumn</p>
        <p class="t-sm t-fg2" style="margin-top:var(--sp-2)">Harvest, haulage, and a long argument about bus fares.</p>
        <p class="t-xs t-muted" style="margin-top:var(--sp-2)">11 pieces · 96 pages</p>
        <a class="btn btn--secondary btn--sm" href="issue-05.html" style="margin-top:var(--sp-3)">Read issue 05</a>
      </article>
      <article class="panel" data-issue="04 summer" data-keywords="summer water swimming rivers">
        <p class="rubric">Issue 04</p>
        <p class="t-h3" style="margin-top:var(--sp-2)">Summer</p>
        <p class="t-sm t-fg2" style="margin-top:var(--sp-2)">Water: three rivers, one flooded valley, and the people who swim in both.</p>
        <p class="t-xs t-muted" style="margin-top:var(--sp-2)">10 pieces · 88 pages</p>
        <a class="btn btn--secondary btn--sm" href="issue-04.html" style="margin-top:var(--sp-3)">Read issue 04</a>
      </article>
    </div>
    <p class="t-sm t-muted" style="margin-top:var(--sp-4)" data-archive-count role="status">3 issues in the archive</p>
  </div>
</section>
```

### 7.2 Archive rules

1. **Every printed URL keeps working.** A changed slug 301s to the new one. A retired page keeps a stub with the title, the issue and a link to the issue.
2. **Issues are grouped by year, newest first**, and the year heading is an `<h2>` in Playfair, not a label.
3. **No cover thumbnails above the fold.** Covers are 96-page artefacts; three lines of description serve the reader better than a picture of a spine.
4. **Each item states its counts**: pieces, pages, date. Numbers are what an archive is for.
5. **Search filters on title and keywords**, announced through a `role="status"` count line.
6. **A date is always a `<time datetime>`**, so the archive can be sorted and read by machines.
7. **The archive has a print view**: a plain list of issues, one per line, that fits on a page.

---

## 8. Accessibility for serif-heavy pages

Serif type, columns, drop caps and hairlines all carry an accessibility cost. None of them has to be dropped; each needs one adjustment.

### 8.1 Contrast, measured

| pair | ratio | verdict | use for |
|---|---|---|---|
| ink `#111111` on paper `#f7f4ee` | 16.4:1 | AAA | body, headlines |
| ink-2 `#3d3a34` on paper | 9.8:1 | AAA | decks, secondary text |
| mute `#66615a` on paper | 5.6:1 | AA body | captions, meta |
| mute on panel `#efe9dd` | 4.9:1 | AA body (large) | captions on panels, never long copy |
| accent `#b3261e` on paper | 5.95:1 | AA body | rubrics, links, straight and 12px+ |
| accent on panel | 5.41:1 | AA body | the same, at 16px and above |
| accent on ink (inverted) | 3.7:1 | large text only | never for body, never for a label |
| paper on ink | 15.2:1 | AAA | buttons, banners |

Run `node scripts/contrast.mjs` before shipping; it prints these pairs and fails on any regression.

### 8.2 The serif adjustments

```css
/* 1. line-height and letter-spacing on small serif text */
.t-sm,.t-xs{line-height:1.5}
small,.figure figcaption{letter-spacing:.005em}
/* 2. italics get a little more space because serif italics slant into the next line */
.ed-body em{margin-right:.04em}
.ed-body blockquote p{line-height:1.65}
/* 3. links inside serif body copy need a non-colour cue */
.ed-body a{text-decoration:underline;text-decoration-thickness:1px;text-underline-offset:.18em}
.ed-body a:hover,.ed-body a:focus-visible{text-decoration-thickness:2px}
/* 4. drop caps must never be read twice */
.dropcap::first-letter{font-feature-settings:"swsh" 0,"dlig" 0}
/* 5. the two-column body must reflow, and a reader must be able to widen tracking */
.two-col{column-count:2}
@media(max-width:900px){.two-col{column-count:1}}
@media(prefers-contrast:more){body{color:#111;background:#fff}}
```

### 8.3 Screen-reader handling of print furniture

| element | problem | solution |
|---|---|---|
| drop cap | decorative `::first-letter` is fine; a manual `<span>` reads the letter twice | `::first-letter` only |
| folio position | "p. 14 of 96" out of context | `aria-hidden="true"` on the duplicate, or `aria-label` on the link |
| running head issue | repeated context on every page | keep it, but outside the `<main>` landmark where it is navigation, inside where it is information |
| rubric | a label read before the headline is useful | keep it as real text, not `aria-label` on the heading |
| pull quote | a repeated sentence read aloud twice | wrap in `<blockquote>`; readers announce it as a quote, which is correct |
| two columns | reading order follows the DOM, which is column by column | acceptable; never place the closing paragraph in column one |
| index rows | title and meta in one row | the title is the link; meta is not part of the link text |
| figure numbers | "Fig. 2" alone means nothing | include it in the caption sentence, or `aria-hidden` it |

### 8.4 Keyboard and motor

- Minimum target 44px (`--touch-min`); index rows are 48px tall for that reason.
- The department bar's links are 14px sans with 6px vertical padding; at 720px they collapse into the details panel, where each item is 44px.
- Tabs use roving tabindex, arrows to move, Home and End to jump.
- The details menu closes on Escape via script; without script it still opens and closes by click.
- The reading bar is focus-free furniture; never put a link inside it that is the only path to the next chapter.
- Skip link is the first focusable element on every page.

### 8.5 Motion

- No parallax on images, no scroll-jacking, no slow fade-ins on paragraph text.
- The style's motion vocabulary: a 150ms colour or border transition on a link, a 2px rule drawing across as a progress bar, a 450ms fade for a panel that appears after a user action.
- Everything inside `@media (prefers-reduced-motion: no-preference)` or switched off in a `reduce` block. `tokens.css` already contains the global reduce guard.
- Nothing bounces, lifts, scales above 1.02 or moves more than 2px.

---

## 9. Responsive behaviour at 320, 390, 768 and 1280

Four widths decide whether a publication holds. Test all four before calling a page done.

### 9.1 The four widths at a glance

| element | 320 | 390 | 768 | 1280 |
|---|---|---|---|---|
| container gutter | 16px | 16px | 24px | 24px |
| nav | details panel | details panel | bar + details | full bar |
| masthead name | 1.9rem | 2rem | 2.4rem | 3rem |
| display headline | 2rem | 2.2rem | 2.8rem | 3.6rem |
| deck | 1.0625rem | 1.125rem | 1.1875rem | 1.25rem |
| spread | 1 column | 1 column | 1 column | 8fr 4fr |
| two-col | 1 col | 1 col | 1 col | 2 cols |
| index row | 2 lines, no page | 2 lines, page right | 3 cells | 3 cells |
| facts | 1 col | 1 col | 1 col | 3 cols |
| pullquote | 1.25rem | 1.375rem | 1.5rem | 1.75rem |
| figure | full width | full width | 96% | 100% of well |
| table | stacked | stacked | scrolls | full |
| footer | stacked | stacked | 2 cols | 4 cols |
| section padding | 44px | 56px | 56px | 96px |

### 9.2 The 320px pass

320px is a small Android and a 200% zoom at 640. It is where a serif page fails first.

```css
@media(max-width:360px){
  :root{--gutter-x:14px}
  .t-display{font-size:1.9rem;line-height:1.02}
  .pullquote{font-size:1.25rem;padding:var(--sp-3) 0;margin-block:var(--sp-4)}
  .byline{font-size:11px;letter-spacing:.08em}
  .masthead .name{font-size:1.9rem}
  .folio{flex-direction:column;gap:4px}
  .facts{gap:var(--sp-3)}
}
```

Checks specific to 320: no word in a headline longer than the measure without `overflow-wrap:anywhere` (test "co-operatives" and "fact-checked"); the running head wraps to two lines but not three; the drop cap still fits inside four lines of body; tables scroll inside `.table-wrap` and never the page.

### 9.3 The 390px pass

The default modern phone. Everything that survived 320 works here; the check at 390 is **reading rhythm**, not fit.

- The measure lands at 36 to 40 characters; if it lands at 46, the body is too wide for the screen or the type is too small.
- A pull quote is `font-size:1.375rem` and takes the full width minus the gutter.
- The rail stacks below the well and its left border becomes a top rule; no orphaned vertical borders.
- Sticky elements do not cover more than 20% of the viewport height.

### 9.4 The 768px pass

Tablet portrait, and the awkward middle. `--space-section` is still the smaller value at 768 in `tokens.css` (the 640 query no longer applies, so 96px returns — check this on a real page).

```css
@media(max-width:900px){
  .spread{grid-template-columns:1fr}
  .spread .well{padding-right:0}
  .spread .rail{border-left:0;border-top:1px solid var(--line);padding-left:0;padding-top:var(--sp-5);margin-top:var(--sp-5)}
  .two-col{column-count:1}
  .grid--3{grid-template-columns:repeat(2,minmax(0,1fr))}
}
@media(max-width:800px){
  .section{padding-block:var(--space-section-sm)}
}
```

At 768: a three-up grid becomes two-up; the third item moves to a new row and should not stretch to full width; the archive cards and the pricing plans follow the same rule; a `.panel` with a `.dl` switches to one column at 900 already.

### 9.5 The 1280px pass

Desktop is where the furniture is all present, and where the rules matter most.

- Container is 75rem (1200px) with 24px gutters; the page has at least 40px of paper either side.
- The spread is 8/4 with a strong 1px divider; the rail is 280 to 320px wide.
- Measure in the well is 58 to 68ch.
- A three-up grid has equal heights only where the cards have equal content; never force height with `min-height`.
- Sticky reading bar appears after the byline leaves the viewport.
- Find-in-page and 200% zoom both work without horizontal scroll.

```css
@media(min-width:1200px){
  .container{max-width:var(--container)}
  .lead-grid{grid-template-columns:repeat(12,minmax(0,1fr));gap:var(--grid-gap)}
}
```

### 9.6 Responsive testing script

```js
/* log the four widths' critical measures in one pass; run at each breakpoint */
(() => {
  const body = document.querySelector('.ed-body p, .t-lede, p');
  const rail = document.querySelector('.rail');
  const nav = document.querySelector('.nav__links');
  const cs = body ? getComputedStyle(body) : null;
  return {
    viewport: innerWidth,
    overflowX: document.documentElement.scrollWidth > innerWidth,
    bodyFont: cs ? cs.fontSize : null,
    bodyWidth: body ? body.clientWidth : null,
    columns: cs ? cs.columnCount : null,
    railWidth: rail ? Math.round(rail.clientWidth) : 'no rail',
    navVisible: nav ? getComputedStyle(nav).display !== 'none' : false
  };
})();
```

Run it at 320, 390, 768 and 1280 and compare with table 9.1. `overflowX` must be `false` every time.

---

## 10. Where the rest of this playbook set lives

| question | file |
|---|---|
| sixty specific failures and their fixes | `critique-library.md` |
| field behaviour, search, signup forms | `forms-atlas.md` |
| data tables and number columns | `tables-atlas.md` |
| keyboard, screen reader, contrast checklists | `accessibility-atlas.md` |
| breakpoint behaviour per component, with exact CSS | `responsive-atlas.md` |
| eight redesigns with measured outcomes | `case-studies.md` |
| charts and figures in inline SVG | `data-viz.md` |
| copy-paste sections, 100 of them | `swipe-file.md` |
| animations with keyframes | `motion-atlas.md` |
| interactive behaviour in vanilla JS | `scripts-advanced.md` |
