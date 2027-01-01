# Swipe file · 100 editorial sections

One hundred copy-paste snippets in the editorial style. Every snippet is real HTML that relies only on `tokens.css` and `components.css`; the small custom classes each one needs are given in the same block where they are not already in the library. Each carries a one-line note saying when to reach for it.

**How to use:** copy the block, paste it inside `<main>`, replace the copy, keep the class structure. Paths in examples assume the page lives two folders below `references/`.

| group | snippets | what they are |
|---|---|---|
| A | 1 to 10 | mastheads, running heads and issue furniture |
| B | 11 to 20 | fronts, leads and section openers |
| C | 21 to 32 | article body: caps, facts, quotes, figures, notes |
| D | 33 to 44 | cards, index lists and short items |
| E | 45 to 54 | navigation: pagers, tabs, contents, switchers |
| F | 55 to 66 | forms, feedback and overlays |
| G | 67 to 76 | tables, data blocks and legends |
| H | 77 to 84 | subscriptions, commerce and support |
| I | 85 to 92 | footers, colophons and credits |
| J | 93 to 100 | about pages, timelines, FAQs and end cards |

---

## A · Mastheads and issue furniture

### 1. Centred masthead with issue line
For the front of an issue, a quarterly cover page, an archive index.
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

### 2. Masthead with department bar underneath
A magazine that carries both a nameplate and a contents bar at 1280.
```html
<header class="masthead container">
  <p class="name">The Margins</p>
  <div class="issue"><span>Vol. 4</span><span>A review of writing</span><span>Spring 2027</span></div>
</header>
<nav class="nav" aria-label="Departments">
  <div class="nav__inner container">
    <a class="nav__brand" href="index.html">The Margins</a>
    <nav class="nav__links" aria-label="Sections">
      <a href="essays.html">Essays</a><a href="fiction.html">Fiction</a><a href="poems.html">Poems</a><a href="reviews.html">Reviews</a><a href="letters.html">Letters</a>
    </nav>
    <div class="nav__cta"><a class="btn btn--primary btn--sm" href="subscribe.html">Subscribe</a></div>
  </div>
</nav>
```

### 3. Department bar with a current page
Every department page, so the reader knows which of five sections they are in.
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
    <div class="nav__cta"><a class="btn btn--primary btn--sm" href="subscribe.html">Subscribe</a></div>
  </div>
</header>
```

### 4. Running head with rubric, issue and date
The top line of every article: three slots, one rule.
```html
<div class="running-head">
  <span class="rubric">Feature</span>
  <span class="running-head__issue">Issue 07 · Spring</span>
  <span class="running-head__date"><time datetime="2027-03-04">4 March 2027</time></span>
</div>
```

### 5. Dateline variant for a city paper
Reports from a specific place carry the place and the edition, not the department.
```html
<div class="running-head">
  <span class="rubric">Sunderland</span>
  <span class="running-head__issue">Evening edition</span>
  <span class="running-head__date"><time datetime="2027-04-12">12 April 2027</time></span>
</div>
```

### 6. Series head with part number
For the second of three pieces, where the reader needs to know there are two more.
```html
<div class="running-head">
  <span class="rubric">The closing notice</span>
  <span class="running-head__issue">Part 2 of 3</span>
  <span class="running-head__date"><time datetime="2027-03-18">18 March 2027</time></span>
</div>
```

### 7. Running head with a print folio anchor
A feature translated from a printed spread, where the page reference is real.
```html
<div class="running-head">
  <span class="rubric">Reportage</span>
  <span class="running-head__issue">p. 14</span>
  <span class="running-head__date"><time datetime="2027-03-04">4 March 2027</time></span>
</div>
```

### 8. Sticky reading bar with progress
Long features only, showing after the byline scrolls away.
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

### 9. Breadcrumb trail for an archive item
Archive and journal pages, where the path back matters more than the path forward.
```html
<nav aria-label="Breadcrumb">
  <ol class="crumbs">
    <li><a href="index.html">Even</a></li>
    <li><a href="archive.html">Archive</a></li>
    <li><a href="issue-06.html">Issue 06</a></li>
    <li aria-current="page">The night bus</li>
  </ol>
</nav>
```

### 10. Issue switcher beside the nameplate
Quarterlies that want a reader to jump between issues without a page load.
```html
<div class="row-between">
  <a class="nav__brand" href="index.html">Basalt</a>
  <div class="field" style="min-width:220px">
    <label class="field__label" for="issue-switch">Issue</label>
    <select class="select" id="issue-switch" data-issue-switch>
      <option value="07">Vol. 7 · Winter 2027</option>
      <option value="06">Vol. 6 · Autumn 2026</option>
      <option value="05">Vol. 5 · Summer 2026</option>
    </select>
  </div>
</div>
```

---

## B · Fronts, leads and section openers

### 11. Lead story with two secondaries in a 12-column grid
The front page of a broadsheet-style paper.
```html
<section class="container section-sm">
  <div class="grid" style="gap:var(--sp-6)">
    <article class="span-6">
      <p class="rubric">Council</p>
      <h1 class="t-h2" style="margin-top:var(--sp-3);font-size:clamp(2rem,4vw,3rem)">The 19 bus gets a later last service</h1>
      <p class="deck" style="margin-top:var(--sp-3)">From March the last bus leaves the docks at 01:10, after a petition signed by 2,100 night workers.</p>
      <p class="byline" style="margin-top:var(--sp-3)">Marta Oyelaran · 4 min read</p>
    </article>
    <article class="span-3" style="border-left:1px solid var(--line);padding-left:var(--sp-4)">
      <p class="rubric">Money</p>
      <h2 class="t-h3" style="margin-top:var(--sp-2)">Bus fares rise six percent in April</h2>
      <p class="t-xs t-muted" style="margin-top:var(--sp-2)">p. 4</p>
    </article>
    <article class="span-3" style="border-left:1px solid var(--line);padding-left:var(--sp-4)">
      <p class="rubric">Food</p>
      <h2 class="t-h3" style="margin-top:var(--sp-2)">A winter tomato worth the name</h2>
      <p class="t-xs t-muted" style="margin-top:var(--sp-2)">p. 7</p>
    </article>
  </div>
</section>
```

### 12. One-idea front with a display headline
Tabloid fronts, single-subject papers, a campaign page.
```html
<section class="container section">
  <p class="rubric">Investigation</p>
  <h1 class="t-display" style="margin-top:var(--sp-4);max-width:16ch">the night bus that never ran</h1>
  <p class="deck" style="margin-top:var(--sp-5);font-size:1.375rem">Eleven timetables, one cancelled route, and 2,100 signatures the council says it never received.</p>
  <p class="byline" style="margin-top:var(--sp-4)">Ravi Sen · 9 min read</p>
  <div class="btn-row" style="margin-top:var(--sp-5)">
    <a class="btn btn--primary" href="feature-nightbus.html">Read the investigation</a>
    <a class="btn btn--secondary" href="subscribe.html">Subscribe</a>
  </div>
</section>
```

### 13. Journal issue front with contents
A quarterly's issue page, with the contents set as index rows.
```html
<section class="container section-sm">
  <h1 class="t-h1">Basalt · Vol. 7, Winter 2027</h1>
  <p class="deck" style="margin-top:var(--sp-3)">Eleven papers on water, soil and the instruments that measure them.</p>
  <div class="grid grid--3" style="margin-top:var(--sp-6)">
    <div>
      <p class="rubric">Hydrology</p>
      <ul class="index-list" role="list">
        <li class="index-row"><a class="index-row__title" href="paper-01.html">Groundwater in a dry spring</a><span class="index-row__meta index-row__meta--num">p. 4</span></li>
        <li class="index-row"><a class="index-row__title" href="paper-02.html">The river gauge that lied</a><span class="index-row__meta index-row__meta--num">p. 18</span></li>
      </ul>
    </div>
    <div>
      <p class="rubric">Soil</p>
      <ul class="index-list" role="list">
        <li class="index-row"><a class="index-row__title" href="paper-03.html">Moisture as a signal</a><span class="index-row__meta index-row__meta--num">p. 32</span></li>
        <li class="index-row"><a class="index-row__title" href="paper-04.html">Pasture failure in the Cheviots</a><span class="index-row__meta index-row__meta--num">p. 48</span></li>
      </ul>
    </div>
    <div>
      <p class="rubric">Notes</p>
      <ul class="index-list" role="list">
        <li class="index-row"><a class="index-row__title" href="note-01.html">On calibrating cheap sensors</a><span class="index-row__meta index-row__meta--num">p. 66</span></li>
        <li class="index-row"><a class="index-row__title" href="note-02.html">Corrections</a><span class="index-row__meta index-row__meta--num">p. 78</span></li>
      </ul>
    </div>
  </div>
</section>
```

### 14. Essay opener with epigraph
An essay whose theme deserves a line from someone else before it begins.
```html
<article class="container section-sm" style="max-width:68ch;margin-inline:auto">
  <p class="rubric">Essay</p>
  <h1 class="t-h1" style="margin-top:var(--sp-4)">what the census kept</h1>
  <p class="deck" style="margin-top:var(--sp-4)">A hundred years of household forms, and the questions they chose not to ask.</p>
  <p class="byline" style="margin-top:var(--sp-4)">Hana Suh · 14 min read</p>
  <figure class="epigraph">
    <blockquote><p>The form is the only poem most people ever fill in.</p></blockquote>
    <figcaption>Anonymous registrar, 1911</figcaption>
  </figure>
</article>
```

### 15. Section opener with three stats
A department home page, where the numbers carry the section's evidence.
```html
<section class="section-sm" style="border-top:2px solid var(--line-2)">
  <div class="container">
    <p class="rubric">Reviews</p>
    <h2 class="t-h2" style="margin-top:var(--sp-3)">what we ate, read and listened to</h2>
    <div class="facts" style="margin-top:var(--sp-5)">
      <div class="fact"><b>38</b><span>Restaurants visited this year</span></div>
      <div class="fact"><b>22</b><span>Books reviewed by two reviewers</span></div>
      <div class="fact"><b>0</b><span>Meals paid for by a restaurant</span></div>
    </div>
  </div>
</section>
```

### 16. Single review front
A review as the lead of a season, with the verdict panel in the flow.
```html
<article class="container section-sm" style="max-width:70ch;margin-inline:auto">
  <p class="rubric">Restaurant · Harbour Canteen</p>
  <h1 class="t-h1" style="margin-top:var(--sp-3)">six tables, one pot, no bookings</h1>
  <p class="deck" style="margin-top:var(--sp-4)">The fish is worth the walk down the hill, and the walk down the hill is not short.</p>
  <p class="byline" style="margin-top:var(--sp-3)">Marta Oyelaran · Dinner for two, £46</p>
  <div class="panel" style="margin-top:var(--sp-5)">
    <p class="t-label">Go for</p>
    <ul class="t-sm t-fg2" style="margin-top:var(--sp-2);padding-left:var(--sp-5);display:flex;flex-direction:column;gap:6px">
      <li>The fish, whatever it is that night</li>
      <li>Arriving at six, before the queue</li>
      <li>The bread, which they will offer twice</li>
    </ul>
  </div>
</article>
```

### 17. Letter from the editor
The page that opens an issue: one voice, no byline block, signed at the bottom.
```html
<section class="container section-sm" style="max-width:62ch;margin-inline:auto">
  <p class="rubric">From the editor</p>
  <h1 class="t-h2" style="margin-top:var(--sp-3)">the bus, the steel and the tomato</h1>
  <div class="ed-body" style="margin-top:var(--sp-5)">
    <p>This issue is about things that stopped working slowly, and the people who noticed first.</p>
    <p style="margin-top:var(--sp-4)">Ravi spent eight weeks on the closure notice. Marta ate at the Harbour Canteen three times. P. Lindqvist grows a tomato in January.</p>
    <p style="margin-top:var(--sp-4)">— Hana</p>
  </div>
</section>
```

### 18. Photo essay opener
A plate with a long caption, the article running below.
```html
<article class="container section-sm">
  <p class="rubric">Photo essay</p>
  <h1 class="t-h1" style="margin-top:var(--sp-3)">eleven miles by night</h1>
  <figure class="figure" style="margin-top:var(--sp-5)">
    <img src="images/route-19-stop.jpg" alt="A lit bus shelter on an empty road, with a timetable under glass" width="1200" height="800" style="width:100%;border:1px solid var(--line)">
    <figcaption>The stop outside the hospital, 23:12. Photograph: Idris Kamau for Even.</figcaption>
  </figure>
</article>
```

### 19. Interview opener with portrait in the rail
The subject's face and biog belong beside the first question, not over it.
```html
<div class="spread" style="margin-top:var(--sp-6)">
  <div class="well">
    <p class="rubric">Interview</p>
    <h1 class="t-h1" style="margin-top:var(--sp-3)">"we built the roof first and the walls last"</h1>
    <p class="deck" style="margin-top:var(--sp-4)">Amara Nkemelu has built clinics in three counties.</p>
  </div>
  <aside class="rail">
    <img src="images/nkemelu.jpg" alt="Amara Nkemelu in the doorway of an unfinished clinic" width="320" height="400" style="width:100%;border:1px solid var(--line)">
    <p class="t-xs t-muted" style="margin-top:var(--sp-2)">At the Kibera site, January 2027. Photograph: Idris Kamau.</p>
  </aside>
</div>
```

### 20. Subscription landing opener
The one page in a publication that sells, and the only place a `.btn--primary` sits above the fold.
```html
<section class="container section">
  <div class="grid grid--2" style="gap:var(--sp-7);align-items:start">
    <div>
      <p class="rubric">Subscribe</p>
      <h1 class="t-display" style="margin-top:var(--sp-4);font-size:clamp(2.2rem,5vw,3.4rem)">four issues a year, posted flat</h1>
      <p class="t-lede" style="margin-top:var(--sp-4);max-width:44ch">£36 a year. Four issues. The Thursday letter. The whole archive back to issue one.</p>
      <div class="btn-row" style="margin-top:var(--sp-5)">
        <a class="btn btn--primary btn--lg" href="checkout.html">Start print and digital</a>
        <a class="btn btn--secondary btn--lg" href="#plans">See the plans</a>
      </div>
    </div>
    <div class="panel">
      <p class="t-label">What the money does</p>
      <dl class="dl" style="margin-top:var(--sp-3)">
        <dt>Reporting</dt><dd>Eleven weeks on one feature</dd>
        <dt>Photography</dt><dd>Commissioned, not stock</dd>
        <dt>Fact-checking</dt><dd>Every article, a second reader</dd>
        <dt>Printing</dt><dd>1,900 copies, flat-packed</dd>
      </dl>
    </div>
  </div>
</section>
```

---

## C · Article body

### 21. Article body with the automatic drop cap
The default start of any feature: one class, no extra markup.
```html
<div class="well ed-body">
  <p>The closure notice arrived on a Tuesday, in an envelope, addressed to the personnel manager by name.</p>
  <p style="margin-top:var(--sp-4)">By Friday the notice was on the wall of the works canteen, held up with two screws and a strip of black tape.</p>
</div>
```

### 22. Explicit three-line drop cap
Only where the first paragraph is not the first `<p>` in an `.ed-body` (for example after an epigraph).
```html
<div class="ed-body">
  <p class="dropcap">The lamp on the counter had been there longer than the bakery, and the bakery had been there since 1942.</p>
</div>
```

### 23. Two-line drop cap for an interview
A shorter cap that keeps the first answer close to the headline.
```html
<div class="ed-body">
  <p class="dropcap dropcap--two">She arrives twenty minutes early with a roll of drawings under one arm and a plastic flask in the other.</p>
</div>
```

### 24. Raised cap for a column
A one-line cap that does not compete with the writer's portrait.
```html
<div class="ed-body">
  <p class="raised-cap">Every year the council prints a leaflet about the buses and every year the leaflet is wrong.</p>
</div>
```

### 25. Pull quote, with attribution
One per long article, taken from the body, attributed when the line is someone else's.
```html
<blockquote class="pullquote">
  Forty minutes of quiet, shared by the people leaving work and the people going to it.
  <cite>Marta Oyelaran, on the Route 19</cite>
</blockquote>
```

### 26. Pull quote spanning a two-column body
The print move: the quote breaks both columns and the rule between them.
```html
<div class="two-col">
  <p>The first bus leaves the hospital gate at 23:40 with four passengers.</p>
  <blockquote class="pullquote" style="column-span:all;max-width:42ch">
    Forty minutes of quiet, shared by the people leaving work and the people going to it.
  </blockquote>
  <p>By the time it reaches the docks the aisle is full.</p>
</div>
```

### 27. Facts strip closing an argument
Three numbers only, each with a phrase that says what is counted.
```html
<div class="facts">
  <div class="fact"><b>240</b><span>Owners, all of them employees</span></div>
  <div class="fact"><b>£4.1m</b><span>Turnover in the first year back</span></div>
  <div class="fact"><b>11</b><span>Years between closure and reopening</span></div>
</div>
```

### 28. Crosshead with a section number
Journals and long reports, where the reader needs to cite a section.
```html
<h2 id="s2" style="font-size:1.5rem;margin-top:var(--sp-7);padding-top:var(--sp-4);border-top:1px solid var(--line)">
  <span class="t-label" style="margin-right:10px">02</span>What the audit found
</h2>
```

### 29. Reading break inside reportage
A scene change, three dots, no rule.
```html
<p class="break" aria-hidden="true">· · ·</p>
```

### 30. Figure with a numbered caption and source
Every chart, diagram or photograph that supports an argument.
```html
<figure class="figure">
  <div class="figure__frame">
    <svg viewBox="0 0 480 180" role="img" aria-label="Output by year: 1970 to 1980, falling from 100 to 30" style="width:100%;height:auto">
      <rect x="40" y="30" width="36" height="120" fill="currentColor"></rect>
      <rect x="100" y="52" width="36" height="98" fill="currentColor"></rect>
      <rect x="160" y="76" width="36" height="74" fill="currentColor"></rect>
      <rect x="220" y="112" width="36" height="38" fill="currentColor"></rect>
      <rect x="280" y="140" width="36" height="10" fill="currentColor"></rect>
    </svg>
  </div>
  <figcaption><span class="figure__num">Fig. 2</span> Output fell by two thirds in five years. Source: plant ledgers, 1970 to 1980.</figcaption>
</figure>
```

### 31. Endnotes with a back-link
Research pieces and data essays where a number needs a source.
```html
<p>By the following spring the co-op had signed 340 contracts<sup><a href="#n1" id="n1-ref">1</a></sup> and lost only two.</p>
<ol class="notes" role="list">
  <li id="n1">Contract register, accessed 12 January 2027. <a href="#n1-ref">Back to text</a></li>
  <li id="n2">Interview with the plant accountant, 4 February 2027.</li>
</ol>
```

### 32. Credits block at the foot
Who reported, who photographed, who checked, who paid.
```html
<footer class="article-foot">
  <dl class="dl">
    <dt>Reporting</dt><dd>Ravi Sen</dd>
    <dt>Photography</dt><dd>Idris Kamau</dd>
    <dt>Fact-checking</dt><dd>Hana Suh</dd>
    <dt>Supported by</dt><dd>The Rowntree Trust</dd>
  </dl>
  <ul class="tag-row" role="list">
    <li><a href="tag-steel.html">Steel</a></li>
    <li><a href="tag-cooperatives.html">Co-operatives</a></li>
    <li><a href="tag-county-durham.html">County Durham</a></li>
  </ul>
</footer>
```

---

## D · Cards, index lists and short items

### 33. Index rows for a contents list
The fastest way to list ten articles with section and page.
```html
<ol class="index-list" role="list">
  <li class="index-row">
    <a class="index-row__title" href="feature-steelworks.html">The co-op that saved the steelworks</a>
    <span class="index-row__meta">Features</span>
    <span class="index-row__meta index-row__meta--num">p. 14</span>
  </li>
  <li class="index-row">
    <a class="index-row__title" href="feature-nightbus.html">Six hours on the night bus</a>
    <span class="index-row__meta">Reportage</span>
    <span class="index-row__meta index-row__meta--num">p. 22</span>
  </li>
</ol>
```

### 34. Issue card in a panel
Archive grids: issue number, season, three lines of description, one link.
```html
<article class="panel">
  <p class="rubric">Issue 06</p>
  <h3 class="t-h3" style="margin-top:var(--sp-2)">Winter</h3>
  <p class="t-sm t-fg2" style="margin-top:var(--sp-2)">Nine pieces on cold work: ice rinks, night shifts, frozen docks.</p>
  <p class="t-xs t-muted" style="margin-top:var(--sp-2)">9 pieces · 96 pages</p>
  <a class="btn btn--secondary btn--sm" href="issue-06.html" style="margin-top:var(--sp-3)">Read issue 06</a>
</article>
```

### 35. Three review summaries in a grid
Short reviews, no cards, each with a rubric, a title and one sentence.
```html
<div class="grid grid--3" style="gap:var(--sp-6)">
  <article>
    <p class="rubric">Restaurant</p>
    <h3 class="t-h3" style="margin-top:var(--sp-2)">Harbour Canteen, reviewed</h3>
    <p class="t-sm t-fg2" style="margin-top:var(--sp-2)">Six tables, one pot, no bookings. The fish is worth the walk.</p>
    <p class="byline" style="margin-top:var(--sp-2)">4 min</p>
  </article>
  <article>
    <p class="rubric">Books</p>
    <h3 class="t-h3" style="margin-top:var(--sp-2)">Three books about water</h3>
    <p class="t-sm t-fg2" style="margin-top:var(--sp-2)">Two rivers and a flooded valley, read in the same week.</p>
    <p class="byline" style="margin-top:var(--sp-2)">6 min</p>
  </article>
  <article>
    <p class="rubric">Music</p>
    <h3 class="t-h3" style="margin-top:var(--sp-2)">A brass band at the end of the pier</h3>
    <p class="t-sm t-fg2" style="margin-top:var(--sp-2)">Forty minutes of wind, then the rain arrived.</p>
    <p class="byline" style="margin-top:var(--sp-2)">3 min</p>
  </article>
</div>
```

### 36. Numbered list of points
Arguments with an order, set as a ruled list rather than bullets with icons.
```html
<ol class="point-list" role="list">
  <li><span class="point-list__n">01</span><div><p class="t-h3" style="font-family:var(--font-display)">The plant was never unprofitable</p><p class="t-sm t-fg2">The 1979 accounts show a surplus in three of four quarters.</p></div></li>
  <li><span class="point-list__n">02</span><div><p class="t-h3" style="font-family:var(--font-display)">The closure was a decision, not a collapse</p><p class="t-sm t-fg2">The order came from a board meeting in London on 4 June.</p></div></li>
</ol>
```

### 37. Definition list for an explainer
Terms a reader needs before the argument begins.
```html
<dl class="dl">
  <dt>Co-operative</dt><dd>A company owned by the people who work in it, one vote each.</dd>
  <dt>Closure notice</dt><dd>A formal 90-day letter required before a plant can shut.</dd>
  <dt>Consett</dt><dd>A town in County Durham, population 29,000.</dd>
</dl>
```

### 38. Author card at the foot
A two-sentence bio, no avatar bigger than 36px, one link to the author's other pieces.
```html
<div class="row-between" style="border-top:1px solid var(--line);padding-top:var(--sp-4);margin-top:var(--sp-6)">
  <div style="display:flex;gap:var(--sp-3);align-items:flex-start">
    <span class="avatar" aria-hidden="true">RS</span>
    <div>
      <p class="t-sm"><strong>Ravi Sen</strong> writes about work and industry. He lives in Sunderland.</p>
      <p class="t-xs t-muted" style="margin-top:4px">19 pieces for Even</p>
    </div>
  </div>
  <a class="btn btn--secondary btn--sm" href="author-ravi-sen.html">All by this writer</a>
</div>
```

### 39. Related stories as three index rows
After the folio, before the footer. No thumbnails, no cards.
```html
<section class="container section-sm" style="border-top:1px solid var(--line-2)">
  <p class="rubric">Related</p>
  <ul class="index-list" role="list" style="margin-top:var(--sp-3)">
    <li class="index-row"><a class="index-row__title" href="feature-nightbus.html">Six hours on the night bus</a><span class="index-row__meta">Reportage</span></li>
    <li class="index-row"><a class="index-row__title" href="essay-waiting-rooms.html">Waiting rooms I have known</a><span class="index-row__meta">Essay</span></li>
    <li class="index-row"><a class="index-row__title" href="review-harbour-canteen.html">Harbour Canteen, reviewed</a><span class="index-row__meta">Review</span></li>
  </ul>
</section>
```

### 40. Tag row
Below the credits, comma separated, no pills.
```html
<ul class="tag-row" role="list">
  <li><a href="tag-steel.html">Steel</a></li>
  <li><a href="tag-cooperatives.html">Co-operatives</a></li>
  <li><a href="tag-county-durham.html">County Durham</a></li>
</ul>
```

### 41. Short item in the front of book
An 80-word brief with a page reference.
```html
<article>
  <p class="t-label">Transport</p>
  <h2 class="t-h3" style="margin-top:var(--sp-2)">The 19 bus gets a later last service</h2>
  <p class="t-sm t-fg2" style="margin-top:var(--sp-2)">From March the last bus leaves the docks at 01:10 instead of 00:20, after a petition signed by 2,100 night workers.</p>
  <p class="t-xs t-muted" style="margin-top:var(--sp-2)">p. 8</p>
</article>
```

### 42. Obituary card with dates
A short death notice in the front section.
```html
<article style="border-top:1px solid var(--line-2);padding-top:var(--sp-4)">
  <p class="rubric">Obituary</p>
  <h3 class="t-h3" style="margin-top:var(--sp-2)">Lena Marsh, baker, 1942 to 2027</h3>
  <p class="t-sm t-fg2" style="margin-top:var(--sp-2)">She opened at four, closed when the bread ran out, and kept a list of who could not pay.</p>
</article>
```

### 43. Contact block for a department
A masthead-style block that names the editor and the address, without a form.
```html
<div class="panel">
  <p class="rubric">News desk</p>
  <p class="t-sm t-fg2" style="margin-top:var(--sp-2)">Send tips, corrections and documents. A person answers, usually the same day.</p>
  <dl class="dl" style="margin-top:var(--sp-4)">
    <dt>Editor</dt><dd>Hana Suh</dd>
    <dt>Email</dt><dd><a href="mailto:desk@bellwether.test">desk@bellwether.test</a></dd>
    <dt>Post</dt><dd>14 Bridge Street, Sunderland</dd>
  </dl>
</div>
```

### 44. Quote wall for a letters page
Five short reader lines, separated by rules, no cards.
```html
<ul class="quote-wall" role="list">
  <li><p>“Your correspondent caught the driver's patience exactly.”</p><span class="byline">J. Fenn · Sheffield</span></li>
  <li><p>“The figures are sound, the conclusion is careful.”</p><span class="byline">D. Achebe · Deptford</span></li>
  <li><p>“A winter tomato is a red promise.”</p><span class="byline">P. Lindqvist · Malmö</span></li>
</ul>
```

---

## E · Navigation

### 45. Pagination for a long feature
Multi-page features only; page four of six, with a link to the next.
```html
<nav class="pager" aria-label="Article pages">
  <a href="feature-steelworks-3.html" aria-label="Previous page">←</a>
  <a href="feature-steelworks-1.html">1</a>
  <a href="feature-steelworks-2.html">2</a>
  <a href="feature-steelworks-3.html">3</a>
  <span aria-current="page" aria-label="Page 4 of 6">4</span>
  <a href="feature-steelworks-5.html">5</a>
  <a href="feature-steelworks-6.html">6</a>
  <a href="feature-steelworks-5.html" aria-label="Next page">→</a>
</nav>
```

### 46. Next story in the issue
The bottom of a feature, after the folio: one link, the title and the section.
```html
<a class="next-story" href="feature-nightbus.html">
  <span class="t-label">Next in this issue · p. 22</span>
  <span class="t-h2" style="display:block;margin-top:var(--sp-2)">Six hours on the night bus</span>
  <span class="t-sm t-fg2" style="display:block;margin-top:var(--sp-2)">The Route 19 runs from the hospital to the docks and back.</span>
</a>
```

### 47. Tabs across a department page
Latest, most read, by season; the markup that needs pattern 1 from the scripts atlas.
```html
<div class="tabs" role="tablist" aria-label="Review lists">
  <button class="tab" role="tab" id="tab-latest" aria-selected="true" aria-controls="panel-latest" type="button">Latest</button>
  <button class="tab" role="tab" id="tab-read" aria-selected="false" aria-controls="panel-read" tabindex="-1" type="button">Most read</button>
  <button class="tab" role="tab" id="tab-season" aria-selected="false" aria-controls="panel-season" tabindex="-1" type="button">By season</button>
</div>
<div class="tabpanel" id="panel-latest" role="tabpanel" aria-labelledby="tab-latest" tabindex="0">
  <ul class="index-list" role="list">
    <li class="index-row"><a class="index-row__title" href="review-harbour-canteen.html">Harbour Canteen, reviewed</a><span class="index-row__meta">Restaurant</span></li>
  </ul>
</div>
<div class="tabpanel" id="panel-read" role="tabpanel" aria-labelledby="tab-read" tabindex="0" hidden>
  <p class="t-sm t-fg2">Most read this month: seven pieces, updated on Mondays.</p>
</div>
<div class="tabpanel" id="panel-season" role="tabpanel" aria-labelledby="tab-season" tabindex="0" hidden>
  <p class="t-sm t-fg2">Reviews by season, newest first.</p>
</div>
```

### 48. Sticky contents in the rail
Any article over 2,500 words, where the crossheads are the navigation.
```html
<aside class="rail" aria-label="Contents">
  <div style="position:sticky;top:calc(var(--nav-h) + var(--sp-5))">
    <p class="rubric">Contents</p>
    <ol class="toc" role="list">
      <li><a href="#s1">The notice</a></li>
      <li><a href="#s2">What the audit found</a></li>
      <li><a href="#s3">The vote</a></li>
      <li><a href="#s4">The first year back</a></li>
    </ol>
  </div>
</aside>
```

### 49. Details menu for an article's actions
Copy link, print, email — three items, no share icons.
```html
<details class="menu">
  <summary class="btn btn--secondary btn--sm">Actions</summary>
  <div class="menu__panel">
    <button class="menu__item" type="button" data-copy-link>Copy link</button>
    <a class="menu__item" href="#" data-print>Print this page</a>
    <a class="menu__item" href="mailto:?subject=The%20co-op%20that%20saved%20the%20steelworks">Email to a friend</a>
    <div class="menu__sep"></div>
    <button class="menu__item menu__item--danger" type="button">Report a correction</button>
  </div>
</details>
```

### 50. Mobile department panel
The collapsed bar below 720px, opened by a details summary.
```html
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
```

### 51. Archive search with a live count
A search field that filters the issue cards below it.
```html
<div class="search" style="max-width:300px">
  <svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"></circle><line x1="16.5" y1="16.5" x2="21" y2="21"></line></svg>
  <label class="sr-only" for="arc-q">Search the archive</label>
  <input class="input" id="arc-q" type="search" placeholder="Title, issue or keyword" data-archive-search>
</div>
<p class="t-sm t-muted" role="status" data-archive-count style="margin-top:var(--sp-3)">7 issues in the archive</p>
```

### 52. Year group heading for an archive
Grouping issues by year, with the count set in the heading's rule.
```html
<div class="row-between" style="border-top:2px solid var(--line-2);padding-top:var(--sp-3)">
  <h2 class="t-h2">2027</h2>
  <p class="t-label">Three issues</p>
</div>
```

### 53. Issue switcher as a select
Switching between volumes without a page of links.
```html
<div class="field" style="max-width:260px">
  <label class="field__label" for="vol">Volume</label>
  <select class="select" id="vol" data-issue-switch>
    <option value="07">Vol. 7 · Winter 2027</option>
    <option value="06">Vol. 6 · Autumn 2026</option>
    <option value="05">Vol. 5 · Summer 2026</option>
  </select>
</div>
```

### 54. Skip link and landmarks
The first two elements of every page in this style.
```html
<a class="skip-link" href="#main">Skip to content</a>
<header class="nav" aria-label="Site header">
  <div class="nav__inner container">
    <a class="nav__brand" href="index.html">The Bellwether</a>
  </div>
</header>
<main id="main">…</main>
```

---

## F · Forms, feedback and overlays

### 55. Newsletter signup with label, hint and button
One field, one label above it, one hint, one button; no placeholder-only input.
```html
<form class="signup" action="subscribe.html" method="get" novalidate>
  <div class="field">
    <label class="field__label" for="nl-email">Email address</label>
    <input class="input" id="nl-email" name="email" type="email" autocomplete="email" required aria-describedby="nl-hint">
    <p class="field__hint" id="nl-hint">Sent on Thursdays at 07:00. Unsubscribe link in every one.</p>
  </div>
  <button class="btn btn--primary" type="submit">Send me the Thursday letter</button>
</form>
```

### 56. Field with an error wired by aria-describedby
Shown after a failed submit, with the message under the input.
```html
<div class="field is-invalid">
  <label class="field__label" for="email-err">Email address<span class="req" aria-hidden="true">*</span></label>
  <input class="input" id="email-err" name="email" type="email" aria-invalid="true" aria-describedby="email-err-msg" value="r.sen@evenmag">
  <p class="field__error is-shown" id="email-err-msg">That address is missing the part after the @.</p>
</div>
```

### 57. Search field with a clear button
A search that keeps the icon on the left and a quiet clear action on the right.
```html
<form class="search" role="search" action="search.html" method="get">
  <svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"></circle><line x1="16.5" y1="16.5" x2="21" y2="21"></line></svg>
  <label class="sr-only" for="site-q">Search this publication</label>
  <input class="input" id="site-q" name="q" type="search" placeholder="Author, title or issue">
  <button class="btn btn--secondary btn--sm" type="submit" style="margin-top:var(--sp-3)">Search</button>
</form>
```

### 58. Accordion for an FAQ
Native details, no script, plus marker on the right.
```html
<details class="acc">
  <summary>Can I cancel any month?</summary>
  <div class="acc__body"><p>Yes. Cancel from the account page, one click, and the subscription stops at the end of the month you paid for.</p></div>
</details>
<details class="acc">
  <summary>Do you post outside the UK?</summary>
  <div class="acc__body"><p>Yes, at cost. A year of issues to mainland Europe is £44 instead of £36.</p></div>
</details>
```

### 59. Inline alert for a failed action
In the flow, never floating; the title names the action that failed.
```html
<div class="alert alert--danger" role="alert">
  <svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"></circle><line x1="12" y1="8" x2="12" y2="13"></line><line x1="12" y1="16.5" x2="12" y2="16.6"></line></svg>
  <div>
    <strong class="alert__title">The letter did not send</strong>
    <p>Check the email address and try again. If it fails twice, write to <a href="mailto:desk@bellwether.test">desk@bellwether.test</a>.</p>
  </div>
</div>
```

### 60. Confirmation alert after a successful subscribe
Same component, different state; role status so it is announced politely.
```html
<div class="alert alert--ok" role="status">
  <svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12.5l5 5L20 6.5"></path></svg>
  <div>
    <strong class="alert__title">You are on the list</strong>
    <p>The next Thursday letter goes out on 19 March. You can unsubscribe from any letter.</p>
  </div>
</div>
```

### 61. Top banner for an open call
The one announcement strip the style allows, ink on paper, never crimson.
```html
<div class="banner">
  <div class="container">
    <span>Submissions for Issue 08 close on 30 April. We read everything and answer within three weeks.</span>
    <a href="submissions.html">How to send your work</a>
  </div>
</div>
```

### 62. Toast for a copied link
The result of a user action, announced with role status, dismissed after five seconds.
```html
<div class="toasts" aria-live="polite">
  <div class="toast" role="status" data-toast hidden>
    <div class="toast__body"><strong class="toast__title">Link copied</strong><p>The article address is on your clipboard.</p></div>
    <button class="toast__close" type="button" aria-label="Dismiss notification" data-toast-close>×</button>
  </div>
</div>
```

### 63. Dialog for confirming a cancellation
A native dialog, headline, one paragraph, two actions with the quiet action last in the DOM.
```html
<dialog class="dialog" id="dlg-cancel" aria-labelledby="dlg-cancel-title">
  <div class="dialog__head">
    <h2 class="dialog__title" id="dlg-cancel-title">Cancel the print subscription?</h2>
    <button class="icon-btn" type="button" aria-label="Close" data-close-dialog>×</button>
  </div>
  <div class="dialog__body">
    <p>You will still get the issue that is on press. The subscription stops after it, and the archive stays open until the end of the year.</p>
  </div>
  <div class="dialog__foot">
    <button class="btn btn--secondary" type="button" data-close-dialog>Keep the subscription</button>
    <button class="btn btn--danger" type="button">Cancel it after this issue</button>
  </div>
</dialog>
```

### 64. Empty state for an archive month with nothing in it
One sentence that says what happened, one line about when it changes.
```html
<div class="empty">
  <span class="empty__icon" aria-hidden="true">
    <svg class="icon" viewBox="0 0 24 24"><path d="M4 6h16v13H4z"></path><path d="M8 3h8"></path></svg>
  </span>
  <h3>No letters in the March folder yet</h3>
  <p>The next batch closes on the 20th. Until then, the February folder has nine letters.</p>
  <a class="btn btn--secondary btn--sm" href="letters-february.html">Read the February letters</a>
</div>
```

### 65. Progress bar for a reading goal
A member's reading list, three of nine pieces finished.
```html
<div>
  <div class="row-between">
    <span class="t-label">Issue 07 · read</span>
    <span class="t-label">3 of 9</span>
  </div>
  <div class="progress" role="progressbar" aria-valuemin="0" aria-valuemax="9" aria-valuenow="3" aria-label="Pieces read in Issue 07" style="margin-top:var(--sp-2)">
    <div class="progress__bar" style="width:33%"></div>
  </div>
</div>
```

### 66. Steps for a three-step checkout
Subscribe, confirm, posted. Steps are numbered by the component's own counter.
```html
<ol class="steps" role="list">
  <li class="is-done"><b>Step one</b>Choose print or digital</li>
  <li class="is-current"><b>Step two</b>Confirm the address</li>
  <li><b>Step three</b>Issues posted from the first Thursday</li>
</ol>
```

---

## G · Tables, data blocks and legends

### 67. Issue contents table
The back-of-book contents as a real table with aligned page numbers.
```html
<div class="table-wrap">
  <table class="table table--ruled">
    <caption>Issue 07, Spring 2027 · 96 pages</caption>
    <thead>
      <tr><th scope="col">Piece</th><th scope="col">Section</th><th scope="col" class="num">Page</th></tr>
    </thead>
    <tbody>
      <tr><td>The co-op that saved the steelworks</td><td>Features</td><td class="num">14</td></tr>
      <tr><td>Six hours on the night bus</td><td>Reportage</td><td class="num">22</td></tr>
      <tr><td>Harbour Canteen, reviewed</td><td>Reviews</td><td class="num">38</td></tr>
    </tbody>
  </table>
</div>
```

### 68. Stacked table on narrow screens
Four columns that become labelled rows below 720px.
```html
<div class="table-wrap">
  <table class="table table--stack">
    <thead><tr><th scope="col">Clinic</th><th scope="col">Median wait</th><th scope="col">Arrivals</th><th scope="col">Type</th></tr></thead>
    <tbody>
      <tr>
        <td data-label="Clinic">Walk-in, Bridge Street</td>
        <td data-label="Median wait" class="num">94 min</td>
        <td data-label="Arrivals" class="num">1,204</td>
        <td data-label="Type">Walk-in</td>
      </tr>
      <tr>
        <td data-label="Clinic">Urgent care, hospital</td>
        <td data-label="Median wait" class="num">118 min</td>
        <td data-label="Arrivals" class="num">2,088</td>
        <td data-label="Type">Urgent</td>
      </tr>
    </tbody>
  </table>
</div>
```

### 69. Comparison table for subscription plans
Features as rows, plans as columns, one column marked as the recommendation.
```html
<div class="table-wrap">
  <table class="table table--ruled">
    <caption>What each plan includes</caption>
    <thead>
      <tr><th scope="col">Included</th><th scope="col">Digital</th><th scope="col">Print and digital</th><th scope="col">Institution</th></tr>
    </thead>
    <tbody>
      <tr><td>Everything on the site</td><td>Yes</td><td>Yes</td><td>Yes</td></tr>
      <tr><td>Four issues posted flat</td><td>—</td><td>Yes</td><td>Six copies</td></tr>
      <tr><td>Back catalogue, issues 1 to 7</td><td>No</td><td>Yes</td><td>Yes</td></tr>
      <tr><td>Seats</td><td>1</td><td>1</td><td>6</td></tr>
    </tbody>
  </table>
</div>
```

### 70. Stat strip with a source line
Three numbers and where they came from.
```html
<div class="stat-row">
  <div><p class="stat__value">240</p><p class="stat__label">Employee owners</p></div>
  <div><p class="stat__value">£4.1m</p><p class="stat__label">First-year turnover</p></div>
  <div><p class="stat__value">11</p><p class="stat__label">Years closed</p></div>
</div>
<p class="t-xs t-muted" style="margin-top:var(--sp-3)">Source: co-operative annual returns, 1991 to 1996.</p>
```

### 71. Data figure with axis labels
A bar chart that states its unit and its years without a legend.
```html
<figure class="figure">
  <div class="figure__frame">
    <svg viewBox="0 0 520 200" role="img" aria-label="Tonnes of steel, 1970 to 1980: 100, 86, 70, 51, 30" style="width:100%;height:auto">
      <line x1="40" y1="170" x2="500" y2="170" stroke="currentColor"></line>
      <rect x="60" y="40" width="44" height="130" fill="currentColor"></rect>
      <rect x="140" y="58" width="44" height="112" fill="currentColor"></rect>
      <rect x="220" y="79" width="44" height="91" fill="currentColor"></rect>
      <rect x="300" y="104" width="44" height="66" fill="currentColor"></rect>
      <rect x="380" y="131" width="44" height="39" fill="var(--accent)"></rect>
      <text x="60" y="188" font-size="11" fill="currentColor">1970</text>
      <text x="380" y="188" font-size="11" fill="currentColor">1980</text>
    </svg>
  </div>
  <figcaption><span class="figure__num">Fig. 4</span> Thousands of tonnes, by year. The 1980 bar is the last year of production.</figcaption>
</figure>
```

### 72. Legend for a three-series chart
Legend marks as small rules, not dots or emoji.
```html
<ul class="legend" role="list">
  <li><span class="legend__key" style="background:var(--fg)"></span>Works output</li>
  <li><span class="legend__key" style="background:var(--accent)"></span>Ownership change</li>
  <li><span class="legend__key legend__key--dash"></span>Estimated</li>
</ul>
```

### 73. A single-figure callout
One number that carries a paragraph; big serif numeral, one label.
```html
<div class="callout">
  <p class="callout__n">2,100</p>
  <p class="callout__label">signatures on the petition, collected in nine days at the dock gate</p>
</div>
```

### 74. Timeline as a definition list
Dates on the left, events on the right, one hairline each.
```html
<dl class="dl">
  <dt><time datetime="1979-06-04">4 June 1979</time></dt><dd>The board orders the closure of the Consett works.</dd>
  <dt><time datetime="1980-01-12">12 January 1980</time></dt><dd>The last furnace is banked; 3,700 jobs end.</dd>
  <dt><time datetime="1991-05-02">2 May 1991</time></dt><dd>The site reopens as an employee-owned co-operative.</dd>
</dl>
```

### 75. Method box for a data essay
Eighty words in the rail, with a link to the full method.
```html
<div class="panel">
  <p class="rubric">Method</p>
  <p class="t-sm t-fg2" style="margin-top:var(--sp-2)">Counts taken at 14 clinics over seven days, adjusted for clinic size. Full table and code in the method note.</p>
  <a class="btn btn--secondary btn--sm" href="method.html" style="margin-top:var(--sp-3)">Read the method</a>
</div>
```

### 76. Correction notice
A permanent, dated notice under the article, never a deletion.
```html
<div class="alert" role="note">
  <div>
    <strong class="alert__title">Correction, 6 March 2027</strong>
    <p>An earlier version said the plant employed 3,400 people at closure. The plant ledger records 3,700. The figure has been changed and we are grateful to the reader who wrote in.</p>
  </div>
</div>
```

---

## H · Subscriptions, commerce and support

### 77. Three-plan subscription grid
One featured plan, a list of what each includes, a button at the bottom of every plan.
```html
<div class="pricing">
  <div class="plan">
    <p class="plan__name">Digital</p>
    <p class="plan__price">£4<small> a month</small></p>
    <ul class="plan__list"><li>Everything on the site</li><li>The issue on publication day</li><li>Cancel in one click</li></ul>
    <a class="btn btn--secondary" href="checkout.html?plan=digital">Start digital</a>
  </div>
  <div class="plan plan--featured">
    <p class="plan__name">Print and digital</p>
    <p class="plan__price">£36<small> a year</small></p>
    <ul class="plan__list"><li>Four issues, posted flat</li><li>Everything on the site</li><li>Back catalogue, issues 1 to 7</li></ul>
    <a class="btn btn--primary" href="checkout.html?plan=print">Start print</a>
  </div>
  <div class="plan">
    <p class="plan__name">Institution</p>
    <p class="plan__price">£180<small> a year</small></p>
    <ul class="plan__list"><li>Six seats</li><li>Library copies</li><li>One library reprint</li></ul>
    <a class="btn btn--secondary" href="contact.html">Invoice the office</a>
  </div>
</div>
```

### 78. Gift subscription block
A panel, two sentences, one button; the recipient never gets marketing.
```html
<div class="panel" style="max-width:56ch">
  <p class="rubric">Give an issue</p>
  <h3 class="t-h3" style="margin-top:var(--sp-2)">Four issues posted to someone who reads slowly</h3>
  <p class="t-sm t-fg2" style="margin-top:var(--sp-2)">£36 for a year. We send one card with your name on it and nothing else.</p>
  <a class="btn btn--secondary btn--sm" href="gift.html" style="margin-top:var(--sp-3)">Send a gift</a>
</div>
```

### 79. Support block with a real cost
"A subscription pays for" — three line items with numbers, no slogans.
```html
<div class="panel">
  <p class="t-label">Where £36 goes</p>
  <ul class="t-sm t-fg2" style="margin-top:var(--sp-3);list-style:none;padding:0;display:flex;flex-direction:column;gap:8px">
    <li><strong>£18</strong> printing and postage</li>
    <li><strong>£11</strong> reporting and photography</li>
    <li><strong>£7</strong> the site, the archive and the letter</li>
  </ul>
</div>
```

### 80. Account row with a status word
The reader's own subscription state, a word carrying the meaning.
```html
<tr>
  <td data-label="Plan">Print and digital</td>
  <td data-label="Renews"><time datetime="2028-03-01">1 March 2028</time></td>
  <td data-label="Status"><span class="status status--ok"><i class="dot dot--ok"></i>Active</span></td>
  <td class="cell-actions"><button class="btn btn--secondary btn--sm" type="button">Cancel</button></td>
</tr>
```

### 81. Monthly reader-support line
A one-line note under a donation panel, no asterisks.
```html
<p class="t-xs t-muted">Reader support covers the reporting that no advertisement pays for. Cancel any month; the archive stays open for the year you paid.</p>
```

### 82. Invoice line for an institution
The institution invoice, with a monospaced amount column.
```html
<tr>
  <td>Institution subscription, 2027</td>
  <td class="num">6</td>
  <td class="num">£30.00</td>
  <td class="num">£180.00</td>
</tr>
```

### 83. Postage note outside the UK
A small honest line about price and delivery, beside the plan grid.
```html
<p class="t-sm t-fg2" style="max-width:52ch">Issues are posted flat. Mainland Europe is £44 a year, the rest of the world £52, both at cost and both with the same four issues.</p>
```

### 84. Waitlist form for a sold-out print run
One field, one hint that states the count, one button.
```html
<form class="stack" action="waitlist.html" method="get" novalidate>
  <div class="field">
    <label class="field__label" for="wl-email">Email for the waitlist</label>
    <input class="input" id="wl-email" name="email" type="email" autocomplete="email" required aria-describedby="wl-hint">
    <p class="field__hint" id="wl-hint">Issue 07 was 1,900 copies and sold out in eleven days. The next run is 2,200 in May.</p>
  </div>
  <button class="btn btn--primary" type="submit">Add me to the list</button>
</form>
```

---

## I · Footers, colophons and credits

### 85. Four-column footer
The standard footer: name and description on the left, three link columns, a legal line.
```html
<footer class="footer">
  <div class="container">
    <div class="footer__grid">
      <div>
        <a class="nav__brand" href="index.html">Even<b>.</b></a>
        <p class="t-sm t-muted" style="margin-top:var(--sp-3);max-width:28ch">Slow reporting on work, place and money. Four issues a year.</p>
      </div>
      <div>
        <p class="t-label">Sections</p>
        <ul class="footer__links" role="list"><li><a href="features.html">Features</a></li><li><a href="reviews.html">Reviews</a></li><li><a href="letters.html">Letters</a></li></ul>
      </div>
      <div>
        <p class="t-label">Issues</p>
        <ul class="footer__links" role="list"><li><a href="archive.html">Archive</a></li><li><a href="issue-07.html">Issue 07</a></li><li><a href="subscribe.html">Subscribe</a></li></ul>
      </div>
      <div>
        <p class="t-label">Contact</p>
        <ul class="footer__links" role="list"><li><a href="mailto:desk@evenmag.test">desk@evenmag.test</a></li><li><a href="submissions.html">Submissions</a></li></ul>
      </div>
    </div>
    <div class="footer__legal">
      <span>© 2027 Even · Printed in Sunderland</span>
      <span>Terms · Privacy · Corrections</span>
    </div>
  </div>
</footer>
```

### 86. Colophon block
The print colophon, translated: typefaces, paper, press, print run.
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

### 87. Corrections log
A dated list at the foot of the corrections page, newest first.
```html
<ul class="index-list" role="list">
  <li class="index-row"><a class="index-row__title" href="feature-steelworks.html">The co-op that saved the steelworks</a><span class="index-row__meta">Employment figure amended</span><span class="index-row__meta index-row__meta--num">6 Mar</span></li>
  <li class="index-row"><a class="index-row__title" href="data-waiting-room.html">The price of a waiting room</a><span class="index-row__meta">Clinic count corrected</span><span class="index-row__meta index-row__meta--num">28 Feb</span></li>
</ul>
```

### 88. Contact strip under the article
One line of addresses, no form.
```html
<p class="t-sm t-fg2" style="border-top:1px solid var(--line);padding-top:var(--sp-3)">
  Corrections and tips: <a href="mailto:desk@evenmag.test">desk@evenmag.test</a>. Letters for the next issue by the 20th.
</p>
```

### 89. Print note for a shared article
Where the page is meant to be printed and handed on.
```html
<p class="t-xs t-muted">Printed from evenmag.test. Four issues a year, £36 posted flat.</p>
```

### 90. Footer with a single line of furniture
For short pages: 404, sign-in, a thank-you page.
```html
<footer class="footer">
  <div class="container">
    <div class="footer__grid">
      <span class="t-xs t-muted">© 2027 The Bellwether · 14 Bridge Street, Sunderland</span>
      <span class="footer__links"><a href="index.html">Home</a><a href="archive.html">Archive</a><a href="subscribe.html">Subscribe</a></span>
    </div>
  </div>
</footer>
```

### 91. Staff and contributors list
Roles, names, one line each, no headshots.
```html
<div class="grid grid--3" style="gap:var(--sp-5)">
  <div><p class="t-label">Editor</p><p class="t-h3" style="margin-top:4px">Hana Suh</p><p class="t-sm t-fg2">Writes on housing and transport.</p></div>
  <div><p class="t-label">Staff writer</p><p class="t-h3" style="margin-top:4px">Ravi Sen</p><p class="t-sm t-fg2">Work, industry and the north.</p></div>
  <div><p class="t-label">Photographer</p><p class="t-h3" style="margin-top:4px">Idris Kamau</p><p class="t-sm t-fg2">Documentary, available light.</p></div>
</div>
```

### 92. Legal note with a plain sentence
Terms and privacy in the publication's voice, not a wall of capitals.
```html
<p class="t-xs t-muted" style="max-width:62ch">We keep your email address to send the letter and nothing else. We do not sell reader lists, and we delete an account when asked, within a week.</p>
```

---

## J · About pages, timelines, FAQs and end cards

### 93. About page opening with three facts
The masthead's own story, told in 120 words and three numbers.
```html
<section class="container section">
  <p class="rubric">About</p>
  <h1 class="t-h1" style="margin-top:var(--sp-4)">a magazine about work that is usually described by its numbers</h1>
  <p class="t-lede" style="margin-top:var(--sp-4);max-width:56ch">Even was started in 2024 by three writers who wanted to spend longer on fewer pieces.</p>
  <div class="facts" style="max-width:62ch">
    <div class="fact"><b>4</b><span>Issues a year, no more</span></div>
    <div class="fact"><b>11</b><span>Writers paid on acceptance</span></div>
    <div class="fact"><b>0</b><span>Advertisements since issue one</span></div>
  </div>
</section>
```

### 94. Timeline of a publication
Five milestones, date and one sentence each.
```html
<dl class="dl">
  <dt><time datetime="2024-09">September 2024</time></dt><dd>Issue 01 printed, 400 copies, sold at two shops in Sunderland.</dd>
  <dt><time datetime="2025-05">May 2025</time></dt><dd>The Thursday letter starts; 900 readers by the end of the year.</dd>
  <dt><time datetime="2026-01">January 2026</time></dt><dd>Writers move to payment on acceptance rather than on publication.</dd>
  <dt><time datetime="2026-10">October 2026</time></dt><dd>Issue 06 sells out in nine days; the run goes to 1,900.</dd>
  <dt><time datetime="2027-03">March 2027</time></dt><dd>Issue 07, the first with a full-time fact-checker.</dd>
</dl>
```

### 95. Submissions page with the rules stated plainly
What to send, how long, when an answer comes.
```html
<section class="container section-sm" style="max-width:66ch">
  <p class="rubric">Submissions</p>
  <h1 class="t-h2" style="margin-top:var(--sp-3)">how to send work</h1>
  <ul class="ed-body" style="margin-top:var(--sp-4);padding-left:var(--sp-5);display:flex;flex-direction:column;gap:var(--sp-2)">
    <li>Features: 2,000 to 4,000 words, a two-paragraph pitch first.</li>
    <li>Letters: 150 words, with the city you write from.</li>
    <li>Photography: ten frames, captioned, no stock.</li>
    <li>We answer within three weeks, including the no.</li>
    <li>Payment on acceptance: £450 a feature, £120 a review, £60 a letter essay.</li>
  </ul>
  <p class="t-sm t-fg2" style="margin-top:var(--sp-4)">Send to <a href="mailto:submissions@evenmag.test">submissions@evenmag.test</a> before 30 April for Issue 08.</p>
</section>
```

### 96. FAQ as five accordions
Six questions a subscriber actually asks, with the answers in plain sentences.
```html
<div class="acc-set">
  <details class="acc"><summary>How often does the print issue come?</summary><div class="acc__body"><p>Four times a year: March, June, September and December. Posted flat so the spine does not crack.</p></div></details>
  <details class="acc"><summary>Can I read the archive as a digital subscriber?</summary><div class="acc__body"><p>Issues from the last twelve months, yes. The full back catalogue comes with print.</p></div></details>
  <details class="acc"><summary>What happens if an issue arrives damaged?</summary><div class="acc__body"><p>Write to us and we post another the same week. No photographs of the envelope required.</p></div></details>
</div>
```

### 97. 404 page in the publication's voice
One plain sentence, two ways forward, the archive as a fallback.
```html
<main id="main" class="container section" style="max-width:56ch">
  <p class="rubric">404</p>
  <h1 class="t-h2" style="margin-top:var(--sp-3)">that page has been moved or was never printed</h1>
  <p class="t-sm t-fg2" style="margin-top:var(--sp-3)">If you followed a link from an old issue, the article is probably in the archive under its original title.</p>
  <div class="btn-row" style="margin-top:var(--sp-5)">
    <a class="btn btn--primary" href="archive.html">Search the archive</a>
    <a class="btn btn--secondary" href="index.html">Read the current issue</a>
  </div>
</main>
```

### 98. Series navigation for a three-part piece
Parts listed with the current one marked by an accent tick.
```html
<nav class="series" aria-label="Series">
  <p class="t-label">The closing notice · three parts</p>
  <ol class="toc" role="list">
    <li><a href="series-part-1.html">Part one: the letter that arrived on a Tuesday</a></li>
    <li><a href="series-part-2.html" aria-current="page" style="color:var(--fg);border-bottom-color:var(--accent)">Part two: what the audit found</a></li>
    <li><a href="series-part-3.html">Part three: the vote</a></li>
  </ol>
</nav>
```

### 99. End card after a long read
What to do next: the next piece, the letter, the archive. One primary action.
```html
<section class="container section-sm" style="border-top:2px solid var(--line-2)">
  <div class="row-between" style="align-items:flex-start">
    <div style="max-width:52ch">
      <p class="rubric">Next</p>
      <h2 class="t-h2" style="margin-top:var(--sp-3)">Six hours on the night bus</h2>
      <p class="t-sm t-fg2" style="margin-top:var(--sp-3)">The Route 19 runs from the hospital to the docks and back. The people who ride it are the city's third shift.</p>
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

### 100. Masthead colophon for the site root
The one place the whole publication is described in two sentences.
```html
<footer class="masthead container" style="border-top:3px solid var(--line-2);border-bottom:0;margin-top:var(--sp-8)">
  <p class="name" style="font-size:clamp(1.6rem,4vw,2.2rem)">Even</p>
  <div class="issue">
    <span>Slow reporting on work, place and money</span>
    <span>Four issues a year · £36</span>
    <span>Sunderland</span>
  </div>
</footer>
```
