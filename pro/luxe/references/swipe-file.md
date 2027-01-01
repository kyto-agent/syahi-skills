# Swipe file · 100 copy-paste sections for the luxe style

> Part of the luxe skill. Every snippet uses only `tokens.css` and `components.css` classes and semantic tokens.
> Copy the block, keep the classes, change the words. One note per block says what it is for.
> Snippets 1–12 heads · 13–22 actions · 23–38 cards · 39–52 tables · 53–68 forms · 69–84 feedback ·
> 85–100 sections and closers.

---

## A · heads and heroes

### 01 · the centred hero head
The one bold moment on a landing page: label, ornament, h1, lede, one action.

```html
<section class="container" aria-labelledby="hero-h">
  <div class="luxe-head" style="padding:64px 0 24px">
    <p class="luxe-label">Maison Or · fine jewellery atelier</p>
    <div class="ornament" aria-hidden="true"><i></i></div>
    <h1 id="hero-h">pieces that stay in the family</h1>
    <p class="t-lede">Small collections of eighteen-karat gold, set by hand, finished over six weeks.</p>
    <div class="ctas"><a class="btn btn--primary" href="visit.html">Arrange a viewing</a></div>
  </div>
</section>
```

### 02 · an interior page title with a breadcrumb
Every second-level page opens this way. The crumbs carry the parent, the head carries the promise.

```html
<nav class="container" aria-label="Breadcrumb" style="padding-top:24px">
  <ol class="crumbs">
    <li><a href="index.html">Maison Or</a></li>
    <li><a href="collection.html">Collection</a></li>
    <li aria-current="page">The Signet</li>
  </ol>
</nav>
<section class="container" aria-labelledby="page-h">
  <div class="luxe-head" style="padding:40px 0 16px">
    <p class="luxe-label">Ring · made to order</p>
    <h1 id="page-h">the signet, in 18k</h1>
    <p class="t-lede">A flat oval face, engraved by hand with two or three letters.</p>
  </div>
</section>
```

### 03 · a hero with the three-fact plinth inside
Use when the page has three numbers that qualify the promise.

```html
<div class="luxe-head" style="padding:64px 0 24px">
  <p class="luxe-label">Casa do Rio · eight rooms, one river</p>
  <div class="ornament" aria-hidden="true"><i></i></div>
  <h1 id="casa-h">eight rooms on the <em>river</em></h1>
  <p class="t-lede">A stone house from 1908. Breakfast at the long table, one bell to the kitchen.</p>
  <div class="ctas"><a class="btn btn--primary" href="visit.html">Ask about a night</a></div>
  <div class="atelier-grid" style="margin-top:44px">
    <div><b>8</b><span>rooms</span></div>
    <div><b>1908</b><span>the house</span></div>
    <div><b>7 min</b><span>on foot from the bridge</span></div>
  </div>
</div>
```

### 04 · a hero whose second action is a link
Never two buttons. The second way in is an underlined link under the lede.

```html
<div class="luxe-head" style="padding:64px 0 24px">
  <p class="luxe-label">Estúdio Norte · architecture</p>
  <div class="ornament" aria-hidden="true"><i></i></div>
  <h1 id="studio-h">four houses a <em>year</em></h1>
  <p class="t-lede">One at a time, from the first drawing to the last hinge.</p>
  <div class="ctas"><a class="btn btn--primary" href="visit.html">Write to the studio</a></div>
  <p class="t-sm t-muted" style="margin-top:14px">
    or <a href="works.html">read the work first</a>
  </p>
</div>
```

### 05 · a plain section head, no ornament
Section heads inside the body never take the ornament. Label, h2, and nothing else.

```html
<div class="section-head">
  <p class="t-label">Why it works</p>
  <h2 id="feat-h" class="t-h2">three small promises, kept</h2>
</div>
```

### 06 · a section head with a lede
Two lines of prose under the h2, centred inside the same 34rem block.

```html
<div class="section-head">
  <p class="t-label">Pricing</p>
  <h2 id="price-h" class="t-h2">free until it earns its keep</h2>
  <p class="t-lede" style="margin-top:10px">
    Start with three clients and unlimited invoices. Upgrade when the fourth arrives.
  </p>
</div>
```

### 07 · an article head with a byline
The label carries the date, the h1 the claim, the byline a name and a place.

```html
<header class="container" aria-labelledby="art-h" style="padding:64px 0 24px">
  <div class="luxe-head">
    <p class="luxe-label">Field notes · 14 March 2027</p>
    <div class="ornament" aria-hidden="true"><i></i></div>
    <h1 id="art-h">the invoice that arrived on a <em>Sunday</em></h1>
    <p class="t-lede">What a late payment costs a workshop, and what it costs a client to pay on time.</p>
    <p class="t-xs t-muted" style="margin-top:18px">By Devansh Awatramani · Porto</p>
  </div>
</header>
```

### 08 · a product head with the price at h2 size
Label, h1, one line of material, the price, one qualifier.

```html
<div>
  <p class="luxe-label">Ring · made to order</p>
  <h1 id="piece-h" class="t-h2" style="margin-top:10px">the signet, in 18k</h1>
  <p class="t-sm t-muted" style="margin-top:12px">A flat oval face, engraved by hand with two or three letters.</p>
  <p style="font-family:var(--font-display);font-size:var(--fs-h2);margin-top:24px">$980</p>
  <p class="t-xs t-muted" style="margin-top:6px">Includes the engraving and the first setting check.</p>
</div>
```

### 09 · a gallery head with no action
The lookbook has one thing to do and it is to look. No button, no label above the h1.

```html
<div class="luxe-head" style="padding:64px 0 24px">
  <p class="luxe-label">The work</p>
  <div class="ornament" aria-hidden="true"><i></i></div>
  <h1 style="font-size:clamp(2.2rem,5.2vw,3.9rem);line-height:1.06;margin:0 auto;max-width:18ch">
    twelve plates from one bench
  </h1>
  <p class="t-lede" style="margin:16px auto 0;max-width:48ch">
    Photographed in the workshop, in the light it was made in.
  </p>
</div>
```

### 10 · a questions head, narrow
The accordion list sits at 48rem; the head is the ordinary 34rem.

```html
<section class="section container" id="faq" aria-labelledby="faq-h">
  <div class="section-head">
    <p class="t-label">Questions</p>
    <h2 id="faq-h" class="t-h2">before you send the first one</h2>
  </div>
  <div class="stack" style="max-width:48rem;margin-inline:auto">
    <details class="acc">
      <summary>How many reminders get sent?</summary>
      <div class="acc__body"><p>Three at most. The schedule stops the moment payment is recorded.</p></div>
    </details>
    <details class="acc">
      <summary>Do emails come from my address?</summary>
      <div class="acc__body"><p>Yes. Reminders are sent from your own account, signed with your name.</p></div>
    </details>
  </div>
</section>
```

### 11 · a contact head with the address under it
Three lines under the head: the street, the hours, the email.

```html
<div class="luxe-head" style="padding:64px 0 24px">
  <p class="luxe-label">Visit</p>
  <div class="ornament" aria-hidden="true"><i></i></div>
  <h1 id="visit-h">the house, the road, the hour</h1>
  <p class="t-lede">Rua do Cais 14, 4050 Porto. Tuesday to Saturday, 10:00 to 18:00.</p>
  <div class="ctas"><a class="btn btn--primary" href="mailto:house@casadodrio.test">Write to the house</a></div>
</div>
```

### 12 · a compact head for a settings or app page
Left aligned, no ornament, no lede: an app page is not an atelier page.

```html
<section class="container section-sm" aria-labelledby="set-h">
  <p class="t-label">Account</p>
  <h1 id="set-h" class="t-h1" style="margin-top:8px">settings</h1>
  <p class="t-sm t-muted" style="margin-top:10px;max-width:60ch">
    Your name, your address, and the two reminders Raseed sends on your behalf.
  </p>
</section>
```

---

## B · actions

### 13 · one primary and one text link
The most common action pair in the style.

```html
<div class="ctas" style="justify-content:flex-start;margin-top:24px">
  <a class="btn btn--primary" href="visit.html">Ask about this piece</a>
  <a class="link-arrow" href="#sizes">Finger sizes <span aria-hidden="true">→</span></a>
</div>
```

### 14 · a secondary and a quiet, for a toolbar
Secondary is the obvious action, quiet is the escape hatch.

```html
<div class="btn-row">
  <button class="btn btn--secondary" type="button">Export the ledger</button>
  <button class="btn btn--quiet" type="button">Close</button>
</div>
```

### 15 · a centred button row under a block of copy
Use `.ctas` outside a head; the inline rule centres it.

```html
<div class="ctas" style="justify-content:center;margin-top:28px">
  <a class="btn btn--secondary" href="story.html">Read the workshop</a>
</div>
```

### 16 · a block button inside a plan
`.plan .btn` already stretches; keep the class list short.

```html
<a class="btn btn--primary btn--block" href="signin.html">Choose Pro</a>
```

### 17 · an icon button with a real name
Icon-only controls always carry an `aria-label` and a `type`.

```html
<button class="btn btn--secondary btn--icon" type="button" aria-label="Add a client">
  <svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>
</button>
```

### 18 · a link with an arrow that is not read out
The arrow is decorative; the words are the link.

```html
<a class="link-arrow" href="invoice.html">View the invoice <span aria-hidden="true">→</span></a>
```

### 19 · a button that shows it is working
`aria-busy` grows a spinner and blocks a second click.

```html
<button class="btn btn--primary" type="submit" aria-busy="true">
  Sending the enquiry
</button>
```

### 20 · a disabled button with the reason beside it
A disabled control with no explanation is a dead end; the sentence is the fix.

```html
<div class="stack stack--sm">
  <button class="btn btn--secondary" type="button" disabled>Send the reminder</button>
  <p class="t-xs t-muted">No reminder is due until 14 March. The schedule is on the invoice.</p>
</div>
```

### 21 · a card foot pair: meta on the left, action on the right
`.card__foot` already splits the two with `space-between`.

```html
<div class="card__foot">
  <span class="t-xs t-muted">Minimum spend $620</span>
  <a class="btn btn--secondary btn--sm" href="#private-form">Enquire</a>
</div>
```

### 22 · a back link at the top of a detail page
Plain, quiet, above the crumbs or instead of them on a mobile.

```html
<p class="t-sm" style="margin-top:16px">
  <a class="link-arrow" href="collection.html"><span aria-hidden="true">←</span> The collection</a>
</p>
```

---

## C · cards and panels

### 23 · the numbered index card, 01 02 03
Three of these make the standard three-idea section.

```html
<article class="card">
  <p class="t-label">01</p>
  <h3 class="t-h3" style="margin-top:10px">A short schedule</h3>
  <p class="t-sm t-muted" style="margin-top:8px">Three reminders, each written in your voice, never repeated after payment.</p>
</article>
```

### 24 · a card with a plate flush to its edges
`.card--flush` removes the padding so the image sits on the card's edge.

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

### 25 · a product plate card, centred
The one card that may centre its copy: a piece with a name, a note and a price.

```html
<article class="card" style="text-align:center">
  <p class="luxe-label">Maison Or</p>
  <h3 class="t-h3" style="margin-top:10px;font-family:var(--font-display);font-weight:500">The Signet</h3>
  <p class="t-sm t-muted" style="margin-top:8px">hand engraved, 18k gold</p>
  <div class="ornament" aria-hidden="true" style="margin:14px auto"><i></i></div>
  <p class="t-h3" style="font-family:var(--font-display);font-weight:500">from $980</p>
</article>
```

### 26 · a panel note with a label
A tonal panel that holds one note. No border, no shadow.

```html
<div class="panel">
  <p class="luxe-label">If you are late</p>
  <p class="t-sm" style="margin-top:8px">Write to the house before 20:00. The door is left on the latch and a
    note waits on the hall table.</p>
</div>
```

### 27 · a panel holding a definition list
For opening hours, fees, or a policy in four rows.

```html
<div class="panel">
  <dl class="dl">
    <dt>Consultation</dt><dd>$180, fifty minutes</dd>
    <dt>Review</dt><dd>$90, twenty minutes</dd>
    <dt>Change</dt><dd>free to two days before</dd>
  </dl>
</div>
```

### 28 · a quiet card that keeps only a hairline
Use on a tonal band where a filled card would disappear.

```html
<article class="card card--quiet">
  <h3 class="card__title">The yard room</h3>
  <p class="card__body" style="margin-top:10px">Ground floor, a door to the yard, sleeps two.</p>
</article>
```

### 29 · a card with meta, body and a foot link
The app-style card: title, count, one paragraph, one action.

```html
<article class="card">
  <div class="card__head">
    <div>
      <h3 class="card__title">March invoices</h3>
      <p class="card__meta">5 invoices · 3 clients on the free plan</p>
    </div>
    <a class="btn btn--secondary btn--sm" href="invoice.html">Open the ledger</a>
  </div>
  <p class="card__body" style="margin-top:10px">Two paid early, one overdue by nine days.</p>
</article>
```

### 30 · the facts strip under a paragraph
`.facts` carries a top hairline and its own top margin.

```html
<div class="facts">
  <div class="fact"><b>18k</b><span>recycled gold</span></div>
  <div class="fact"><b>6 weeks</b><span>hand finishing</span></div>
  <div class="fact"><b>1</b><span>workshop</span></div>
</div>
```

### 31 · a facts pair used as a story's side column
Reset the top margin; the column is a column, not a strip.

```html
<div class="facts" style="grid-template-columns:1fr 1fr;margin-top:0">
  <div class="fact"><b>1894</b><span>the first workshop</span></div>
  <div class="fact"><b>3</b><span>people at the bench</span></div>
</div>
```

### 32 · the atelier grid, standalone with a heading
A section of three numbers with no cards and no icons.

```html
<section class="section container" aria-labelledby="num-h">
  <div class="section-head">
    <p class="t-label">The house</p>
    <h2 id="num-h" class="t-h2">in three numbers</h2>
  </div>
  <div class="atelier-grid">
    <div><b>8</b><span>rooms</span></div>
    <div><b>3</b><span>at the house</span></div>
    <div><b>1908</b><span>the year it was built</span></div>
  </div>
</section>
```

### 33 · a quote with its attribution
Hairlines above and below; the cite is a label, not an italic line.

```html
<blockquote class="quote">
  <p>The consultation ended with no treatment at all, and a note to come back in a year.</p>
  <cite>H., consultation of March 2026</cite>
</blockquote>
```

### 34 · a case note panel
A dated fact with an outcome and no client name.

```html
<div class="panel">
  <p class="luxe-label">A case, October 2026</p>
  <p class="t-sm" style="margin-top:8px">A Georgian terrace, three storeys, a roof replaced in 2019. The survey
    found rising damp under the front bay that the seller's report had missed.</p>
  <p class="t-xs t-muted" style="margin-top:8px">Reported with the buyer's permission. No names, no address.</p>
</div>
```

### 35 · a four-cell stat row
`.grid--4` collapses to two at 900 and one at 640, so four cells is safe.

```html
<div class="grid grid--4" style="gap:24px">
  <div class="panel"><p class="luxe-label">This month</p><p class="t-h2" style="margin-top:6px">$18,420</p></div>
  <div class="panel"><p class="luxe-label">Overdue</p><p class="t-h2" style="margin-top:6px">$1,250</p></div>
  <div class="panel"><p class="luxe-label">Clients</p><p class="t-h2" style="margin-top:6px">3</p></div>
  <div class="panel"><p class="luxe-label">Reminders</p><p class="t-h2" style="margin-top:6px">7</p></div>
</div>
```

### 36 · an empty state
One sentence, one paragraph of explanation, one action.

```html
<div class="empty">
  <h3>No invoices yet</h3>
  <p>The first one will appear here, with its reminder schedule beside it.</p>
  <button class="btn btn--primary btn--sm" type="button">Send the first invoice</button>
</div>
```

### 37 · an "ask the practitioner" panel
A note that invites a question, with one link, used instead of a chatbot.

```html
<div class="panel">
  <p class="luxe-label">Unsure whether this is for you</p>
  <p class="t-sm" style="margin-top:8px">Write one sentence about the problem. A practitioner replies with
    whether to come in, or who to see instead.</p>
  <a class="link-arrow" href="visit.html" style="margin-top:10px">Ask a question <span aria-hidden="true">→</span></a>
</div>
```

### 38 · a warning panel in flow
Never floating, never a modal: a warning about the thing the reader is doing.

```html
<div class="panel">
  <p class="luxe-label">Before you come</p>
  <p class="t-sm" style="margin-top:8px">The street is one-way from the river. Turn at the green door, not the
    church: the satnav has the last word wrong.</p>
</div>
```

---

## D · tables

### 39 · the basic luxe table
Three columns, a caption, scoped headers, numbers right.

```html
<div class="table-wrap">
  <table class="table luxe-table">
    <caption>Amounts in dollars, excluding tax.</caption>
    <thead>
      <tr><th scope="col">Room</th><th scope="col">Sleeps</th><th scope="col" class="num">From</th></tr>
    </thead>
    <tbody>
      <tr><td>River</td><td>2</td><td class="num">$190</td></tr>
      <tr><td>Yard</td><td>2</td><td class="num">$170</td></tr>
      <tr><td>Attic</td><td>3</td><td class="num">$230</td></tr>
    </tbody>
  </table>
</div>
```

### 40 · the ledger table with status words
The Raseed ledger: a client, a status with its dot and word, an amount, an action.

```html
<tr>
  <td><strong>Northline Coffee</strong><br><span class="t-xs t-muted mono">#0411</span></td>
  <td><span class="status status--warn"><i class="dot dot--warn"></i>Overdue, reminder 2 of 3</span></td>
  <td class="num">$1,250.00</td>
  <td class="num"><button class="btn btn--primary btn--sm" type="button">Send reminder</button></td>
</tr>
```

### 41 · the rate table with two seasons
Quiet and summer, a sleeps column, the whole house as a row.

```html
<table class="table luxe-table">
  <caption>Per night · breakfast included · taxes shown separately.</caption>
  <thead>
    <tr><th scope="col">Room</th><th scope="col" class="num">Quiet</th><th scope="col" class="num">Summer</th></tr>
  </thead>
  <tbody>
    <tr><td><strong>The river room</strong><br><span class="t-xs t-muted">south corner, 28m²</span></td><td class="num">$190</td><td class="num">$240</td></tr>
    <tr><td><strong>The attic</strong><br><span class="t-xs t-muted">two beds, a skylight</span></td><td class="num">$230</td><td class="num">$285</td></tr>
  </tbody>
</table>
```

### 42 · the menu table with a note per dish
A dish, its one-line note, the price. No photography.

```html
<tr>
  <td><strong>Roast turbot, green sauce</strong><br><span class="t-xs t-muted">a spoon of herbs, no cream</span></td>
  <td class="num">$42</td>
</tr>
<tr>
  <td><strong>Pigeon, beetroot, black garlic</strong><br><span class="t-xs t-muted">aged eleven days</span></td>
  <td class="num">$38</td>
</tr>
```

### 43 · the collection table with enquiry links
Five columns, one link per row, an `.sr-only` word in the action header.

```html
<table class="table luxe-table">
  <thead>
    <tr>
      <th scope="col">Piece</th><th scope="col">Metal</th><th scope="col">Time</th>
      <th scope="col" class="num">Price</th>
      <th scope="col" class="num"><span class="sr-only">Enquiry</span></th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><strong>The Signet</strong><br><span class="t-xs t-muted">hand engraved, flat oval</span></td>
      <td>18k</td><td>6 weeks</td><td class="num">$980</td>
      <td class="num"><a class="link-arrow" href="visit.html">Enquire <span aria-hidden="true">→</span></a></td>
    </tr>
  </tbody>
</table>
```

### 44 · the availability row of dots
Every dot carries a screen-reader word; the caption explains the rule.

```html
<tr>
  <td>River</td>
  <td><i class="dot"></i><span class="sr-only">taken</span></td>
  <td><i class="dot dot--ok"></i><span class="sr-only">free</span></td>
  <td><i class="dot dot--ok"></i><span class="sr-only">free</span></td>
  <td><i class="dot dot--ok"></i><span class="sr-only">free</span></td>
</tr>
```

### 45 · a wine list row with no leader dots
Two columns, the price right aligned in tabular figures.

```html
<div class="wine-row">
  <div>
    <strong>Sancerre, Les Romains</strong>
    <span class="t-xs t-muted">Domaine Vacheron · Loire · 2023</span>
  </div>
  <div class="wine-row__price">$48</div>
</div>
```

### 46 · a key and value table for a spec sheet
Two columns, no numbers, no dots: this is the one table that is a `.dl` in disguise.

```html
<dl class="dl">
  <dt>Metal</dt><dd>18k recycled gold, or platinum on request</dd>
  <dt>Face</dt><dd>11 by 9 millimetres, flat oval</dd>
  <dt>Weight</dt><dd>about 9 grams, depending on the ring size</dd>
  <dt>Time</dt><dd>four weeks, six with an engraving</dd>
</dl>
```

### 47 · a two-plan comparison, four rows
No ticks, no crosses: the difference stated in words.

```html
<table class="table luxe-table">
  <thead>
    <tr><th scope="col">What</th><th scope="col">Homebuyer report</th><th scope="col">Building survey</th></tr>
  </thead>
  <tbody>
    <tr><td>Time on site</td><td>two hours</td><td>four hours</td></tr>
    <tr><td>Report</td><td>a rating per element</td><td>a schedule of work for five years</td></tr>
    <tr><td>Calls included</td><td>one</td><td>two, and a return visit</td></tr>
    <tr><td>Fee</td><td class="num">$520</td><td class="num">from $780</td></tr>
  </tbody>
</table>
```

### 48 · a table with a total row
`tfoot` carries the gold hairline above it and no bottom border.

```html
<tfoot>
  <tr><td>Three invoices</td><td></td><td class="num">$9,650.00</td></tr>
</tfoot>
```

### 49 · a compact table inside a card
`table--compact` halves the padding for a dense list of five or more rows.

```html
<div class="card card--flush">
  <table class="table luxe-table table--compact">
    <caption>Allocated bottles, current release.</caption>
    <tbody>
      <tr><td>Chambertin, Domaine Rousseau</td><td>2018</td><td class="num">$420</td></tr>
      <tr><td>Barolo, G. Conterno</td><td>2016</td><td class="num">$380</td></tr>
    </tbody>
  </table>
</div>
```

### 50 · a table with a caption that carries the exception
The caption is the footnote, written where the reader meets the table.

```html
<caption>Ordered by price. A piece not on this list is often on the bench; ask.</caption>
```

### 51 · a table with a cell action that is small
`.cell-actions` sets a 32px button inside the row.

```html
<tr>
  <td><strong>Juniper Press</strong></td>
  <td><span class="status"><i class="dot"></i>Draft</span></td>
  <td class="cell-actions"><button class="btn btn--secondary" type="button">Send</button></td>
</tr>
```

### 52 · the scrollable table wrapper with a keyboard stop
For a table expected to scroll: a named region the keyboard can enter.

```html
<div class="table-wrap" role="region" aria-label="Rates by season" tabindex="0">
  <table class="table luxe-table table--compact">
    <caption>Rates, 2027, per night.</caption>
    <thead>
      <tr><th scope="col">Room</th><th scope="col" class="num">Quiet</th><th scope="col" class="num">Summer</th><th scope="col" class="num">Whole house</th></tr>
    </thead>
    <tbody>
      <tr><td>River</td><td class="num">$190</td><td class="num">$240</td><td class="num">—</td></tr>
      <tr><td>Attic</td><td class="num">$230</td><td class="num">$285</td><td class="num">—</td></tr>
    </tbody>
  </table>
</div>
```

---

## E · forms

### 53 · the three-field enquiry form
Name-free, label-above, one button. This is the shortest form in the style.

```html
<form class="panel stack" novalidate>
  <p class="luxe-label">Ask about a night</p>
  <div class="field">
    <label class="field__label" for="f-date">Arrival</label>
    <input class="input" type="date" id="f-date" name="date" required>
  </div>
  <div class="field">
    <label class="field__label" for="f-email">Email</label>
    <input class="input" type="email" id="f-email" name="email" required autocomplete="email">
  </div>
  <div class="field">
    <label class="field__label" for="f-note">Anything we should know</label>
    <textarea class="textarea" id="f-note" name="note" rows="2"></textarea>
  </div>
  <button class="btn btn--primary" type="submit">Send the enquiry</button>
</form>
```

### 54 · a two-column field row
Two related fields side by side at 1280, stacked below 640 by components.css.

```html
<div class="field-row">
  <div class="field">
    <label class="field__label" for="f-nights">Nights</label>
    <select class="select" id="f-nights" name="nights">
      <option value="2">Two</option>
      <option value="3">Three</option>
      <option value="7">A week</option>
    </select>
  </div>
  <div class="field">
    <label class="field__label" for="f-guests">Guests</label>
    <select class="select" id="f-guests" name="guests">
      <option value="1">One</option>
      <option value="2" selected>Two</option>
      <option value="4">Four</option>
    </select>
  </div>
</div>
```

### 55 · an email field with a promise in its hint
The hint says what happens after, not what format to type.

```html
<div class="field">
  <label class="field__label" for="f-email">Email</label>
  <input class="input" type="email" id="f-email" name="email" required
         autocomplete="email" aria-describedby="f-email-hint">
  <p class="field__hint" id="f-email-hint">One reply, from the house, not a newsletter.</p>
</div>
```

### 56 · a select with its range stated
Put the range in the hint so nobody has to guess whether to choose `4+`.

```html
<div class="field">
  <label class="field__label" for="f-guests">Guests</label>
  <input class="input" type="number" id="f-guests" name="guests" min="6" max="20" value="12" required
         aria-describedby="f-guests-hint">
  <p class="field__hint" id="f-guests-hint">Six is the minimum; twenty is the terrace's limit.</p>
</div>
```

### 57 · a textarea with a plain question as its label
A label is a question the visitor can answer in one line.

```html
<div class="field">
  <label class="field__label" for="f-worry">What worries you</label>
  <textarea class="textarea" id="f-worry" name="worry" rows="2"
            aria-describedby="f-worry-hint"></textarea>
  <p class="field__hint" id="f-worry-hint">A damp patch, a crack, a roof. Anything specific, or nothing.</p>
</div>
```

### 58 · a checkbox with a sub-line
The sub-line is the small print that belongs to the choice, not to the page.

```html
<label class="check">
  <input type="checkbox" id="f-gp" name="gp">
  <span class="check__text">
    <span>I have seen my GP about this</span>
    <small>A mole that has changed, or anything bleeding, should be seen by a GP first.</small>
  </span>
</label>
```

### 59 · a switch for a setting that saves on change
Never a submit button; the switch is the action.

```html
<label class="switch">
  <input type="checkbox" role="switch" id="f-remind" name="remind" checked>
  <span class="switch__track" aria-hidden="true"></span>
  <span>Remind me three days before</span>
</label>
```

### 60 · a radio group with two forms of the same service
Two choices, each with a sentence of consequence.

```html
<fieldset style="border:0;padding:0;margin:0">
  <legend class="field__label" style="margin-bottom:6px">Which report</legend>
  <div class="radio-group">
    <label class="check">
      <input type="radio" name="report" value="homebuyer" checked>
      <span class="check__text"><span>Homebuyer report, $520</span><small>Two hours, a rating per element.</small></span>
    </label>
    <label class="check">
      <input type="radio" name="report" value="building">
      <span class="check__text"><span>Building survey, from $780</span><small>Four hours, a schedule of work.</small></span>
    </label>
  </div>
</fieldset>
```

### 61 · a field in its error state
The error token, the aria attributes, and the message that names the fix.

```html
<div class="field is-invalid">
  <label class="field__label" for="f-email">Email</label>
  <input class="input" type="email" id="f-email" name="email" aria-invalid="true"
         aria-describedby="f-email-error" required>
  <p class="field__error is-shown" id="f-email-error">That email address does not look complete.</p>
</div>
```

### 62 · the form summary after a failed submit
A focusable alert with links to the two fields that need attention.

```html
<div class="form-summary" role="alert" tabindex="-1" id="form-summary">
  <h3>Two things to fix</h3>
  <ul>
    <li><a href="#f-email">The email address does not look complete.</a></li>
    <li><a href="#f-date">Choose an arrival date, or write to the house.</a></li>
  </ul>
</div>
```

### 63 · an input group: one field and one button
For a waitlist or a coupon-free newsletter, both without a nested card.

```html
<div class="input-group">
  <label class="sr-only" for="f-wl">Email</label>
  <input class="input" type="email" id="f-wl" name="email" placeholder="you@example.com" required>
  <button class="btn btn--secondary" type="submit">Tell me</button>
</div>
```

### 64 · a search field with its icon inside
The icon is decorative and `pointer-events:none`.

```html
<div class="search">
  <svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>
  <label class="sr-only" for="f-search">Search the ledger</label>
  <input class="input" type="search" id="f-search" name="q" placeholder="Client or invoice number">
</div>
```

### 65 · a date field with a hint about the timezone
Dates are the field most often filled wrongly; the hint removes the doubt.

```html
<div class="field">
  <label class="field__label" for="f-arrive">Arrival</label>
  <input class="input" type="date" id="f-arrive" name="arrive" required aria-describedby="f-arrive-hint">
  <p class="field__hint" id="f-arrive-hint">The first night you would like. All dates are local to the house.</p>
</div>
```

### 66 · a number field with min, max and a step
The unit is in the label, the range in the hint.

```html
<div class="field">
  <label class="field__label" for="f-bottles">Bottles, in sixes</label>
  <input class="input" type="number" id="f-bottles" name="bottles" min="6" max="24" step="6" value="6">
  <p class="field__hint" id="f-bottles-hint">Six, twelve or eighteen. A mixed case is made by hand.</p>
</div>
```

### 67 · the consent line above the button
One sentence, no checkbox, because there is no marketing to consent to.

```html
<p class="t-xs t-muted">
  Your address is kept for the reply and the invoice. Nothing is added to a list, and nothing is passed on.
</p>
```

### 68 · a form foot with the promise and the button
`.card__foot` splits them; the left half is the promise the visitor is relying on.

```html
<div class="card__foot">
  <p class="t-xs t-muted">No card is taken here. The house confirms by email.</p>
  <button class="btn btn--primary" type="submit">Send the enquiry</button>
</div>
```

---

## F · feedback and navigation

### 69 · an inline success alert
The form outcome, where the form was. Never a toast for this.

```html
<div class="alert alert--ok" role="status">
  <div>
    <p><strong>Thank you.</strong> Casa do Rio has your dates and will reply by email within a day.</p>
  </div>
</div>
```

### 70 · an inline warning alert
One warning per page, about the thing the reader is doing.

```html
<div class="alert alert--warn" role="note">
  <div>
    <p><strong>The bell does not ring after 22:00.</strong> Knock at the green door; the light is left on in the hall.</p>
  </div>
</div>
```

### 71 · a danger alert beside a destructive action
The danger alert explains the consequence; the button is the confirm.

```html
<div class="alert alert--danger" role="alert">
  <div>
    <p><strong>This cancels three scheduled reminders.</strong> The invoice stays open and nothing else is sent.</p>
  </div>
</div>
```

### 72 · a top banner for a temporary notice
A banner is full-bleed and ink-green, not a floating bar.

```html
<div class="banner" role="region" aria-label="Notice">
  <div class="container">
    <span>The cellar door is closed for repainting until 4 April. Deliveries run on Thursdays as usual.</span>
    <a href="visit.html">Hours</a>
  </div>
</div>
```

### 73 · the toast, for an app action
A toast is for something that happened *to the page*, not to a form.

```html
<div class="toasts" aria-live="polite">
  <div class="toast" role="status">
    <div class="toast__body">
      <p class="toast__title">Reminder queued</p>
      <p>Northline Coffee gets it at 09:40. It stops if they pay first.</p>
    </div>
    <button class="toast__close" type="button" aria-label="Dismiss">×</button>
  </div>
</div>
```

### 74 · a native dialog for a destructive confirm
`showModal()` gives focus trapping for free; the return of focus is one line of script.

```html
<dialog class="dialog" id="cancel-dialog" aria-labelledby="cancel-title">
  <div class="dialog__head">
    <h2 class="dialog__title" id="cancel-title">Cancel the three reminders?</h2>
  </div>
  <div class="dialog__body">
    <p>The invoice stays open. Nothing else is sent until you restart the schedule by hand.</p>
  </div>
  <div class="dialog__foot">
    <button class="btn btn--quiet" type="button" data-close>Keep them</button>
    <button class="btn btn--danger" type="button" data-confirm>Cancel the reminders</button>
  </div>
</dialog>
```

### 75 · the accordion set, four questions
Native `<details>`, no script, no chevron icon.

```html
<details class="acc">
  <summary>What does a survey cost?</summary>
  <div class="acc__body"><p>$520 for a homebuyer report, from $780 for a building survey.</p></div>
</details>
<details class="acc">
  <summary>How long does it take?</summary>
  <div class="acc__body"><p>Nine days from instruction to report. Fourteen if the roof has to be opened.</p></div>
</details>
```

### 76 · the tab group, correctly wired
The panel is `hidden`; the tab carries `aria-selected` and `aria-controls`.

```html
<div class="tabs" role="tablist" aria-label="Settings">
  <button class="tab" role="tab" id="tab-1" aria-selected="true" aria-controls="panel-1" type="button">Profile</button>
  <button class="tab" role="tab" id="tab-2" aria-selected="false" aria-controls="panel-2" type="button" tabindex="-1">Billing</button>
</div>
<div class="tabpanel" role="tabpanel" id="panel-1" aria-labelledby="tab-1" tabindex="0">
  <p class="t-sm">Your name and the address invoices come from.</p>
</div>
<div class="tabpanel" role="tabpanel" id="panel-2" aria-labelledby="tab-2" tabindex="0" hidden>
  <p class="t-sm">Pro is billed monthly to the card on file.</p>
</div>
```

### 77 · a breadcrumb trail on a detail page
The current page is a list item with `aria-current`, not a link.

```html
<ol class="crumbs">
  <li><a href="index.html">Collection</a></li>
  <li><a href="rings.html">Rings</a></li>
  <li aria-current="page">The Signet</li>
</ol>
```

### 78 · a pager for a long list
One current page, three links, no arrows-as-emoji.

```html
<nav aria-label="Pages">
  <div class="pager">
    <a href="?page=1">1</a>
    <span aria-current="page">2</span>
    <a href="?page=3">3</a>
    <a href="?page=4">4</a>
    <a href="?page=3">Next</a>
  </div>
</nav>
```

### 79 · the step marker for a three-step process
The counter is generated by CSS; each step has a bold name and one line.

```html
<ol class="steps grid grid-3">
  <li><strong>Add a client</strong><p class="t-sm t-muted" style="margin-top:4px">Name, email, amount due. One form, forty seconds.</p></li>
  <li><strong>Pick a day</strong><p class="t-sm t-muted" style="margin-top:4px">The first reminder goes on the day you choose.</p></li>
  <li><strong>Get paid, stop</strong><p class="t-sm t-muted" style="margin-top:4px">Payment lands, the schedule stops.</p></li>
</ol>
```

### 80 · the progress meter for a usage limit
A bar with its label above and its number in text, never a spinner.

```html
<div>
  <div class="row-between" style="margin-bottom:8px">
    <span class="t-sm">Clients this month</span>
    <span class="t-xs t-muted mono">3 of 3</span>
  </div>
  <div class="progress progress--warn" role="progressbar" aria-valuemin="0" aria-valuemax="3" aria-valuenow="3" aria-label="Clients used this month">
    <div class="progress__bar" style="width:100%"></div>
  </div>
</div>
```

### 81 · the skeleton while a list loads
Four lines of skeleton, then the sentence that names what is loading.

```html
<div aria-busy="true" aria-live="polite">
  <p class="t-sm t-muted">Loading the ledger…</p>
  <div class="skeleton skeleton--title"></div>
  <div class="skeleton skeleton--text"></div>
  <div class="skeleton skeleton--text skeleton--w-75"></div>
  <div class="skeleton skeleton--text skeleton--w-50"></div>
</div>
```

### 82 · an inline spinner beside a word
The spinner never carries the meaning on its own.

```html
<p class="t-sm t-muted" style="display:flex;align-items:center;gap:10px">
  <span class="spinner" aria-hidden="true"></span>Sending your reminder…
</p>
```

### 83 · a badge that states a fact, not an offer
A badge describes status or a condition; it never invites a purchase.

```html
<span class="badge">Members and one guest</span>
<span class="badge badge--ok">Paid</span>
<span class="badge badge--warn">Held until Thursday</span>
```

### 84 · the status line with its dot and word
The word carries the meaning; the dot is decoration with `aria-hidden`.

```html
<span class="status status--ok"><i class="dot dot--ok" aria-hidden="true"></i>Paid 2 days early</span>
<span class="status status--warn"><i class="dot dot--warn" aria-hidden="true"></i>Reminder 2 of 3</span>
<span class="status"><i class="dot" aria-hidden="true"></i>Draft, not sent</span>
```

---

## G · sections and closers

### 85 · the 5/7 section: copy narrow, record wide
Copy at 428px, facts or a table at 612px.

```html
<section class="section container" aria-labelledby="story-h">
  <div class="grid" style="align-items:start;gap:36px">
    <div class="span-5">
      <p class="t-label">The story</p>
      <h2 id="story-h" class="t-h2">maison or</h2>
      <p class="t-sm t-muted" style="margin-top:10px">The atelier makes fewer than twenty pieces a month.</p>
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

### 86 · the 7/5 section: plate wide, copy narrow
The mirror of 85; put the plate first for a product or a room.

```html
<section class="section container" aria-label="The room">
  <div class="grid" style="grid-template-columns:minmax(0,7fr) minmax(0,5fr);gap:48px;align-items:center">
    <div class="plate plate--land">
      <img src="img/room.webp" width="1200" height="800" alt="A corner room with a brass bed and one window open to the river.">
    </div>
    <div>
      <p class="luxe-label">Room one · south corner</p>
      <h2 class="t-h2" style="margin-top:10px">The river room</h2>
      <p class="t-sm t-muted" style="margin-top:10px">A brass bed, a desk by the window, twenty-eight square metres.</p>
    </div>
  </div>
</section>
```

### 87 · the three-card section
Numbered, one idea per card, no icons.

```html
<section class="section container" aria-labelledby="feat-h">
  <div class="section-head">
    <p class="t-label">Why it works</p>
    <h2 id="feat-h" class="t-h2">three small promises, kept</h2>
  </div>
  <div class="grid grid-3">
    <article class="card"><p class="t-label">01</p><h3 class="t-h3" style="margin-top:10px">A short schedule</h3><p class="t-sm t-muted" style="margin-top:8px">Three reminders at most.</p></article>
    <article class="card"><p class="t-label">02</p><h3 class="t-h3" style="margin-top:10px">Replies kept</h3><p class="t-sm t-muted" style="margin-top:8px">Every answer beside the amount.</p></article>
    <article class="card"><p class="t-label">03</p><h3 class="t-h3" style="margin-top:10px">A calm ledger</h3><p class="t-sm t-muted" style="margin-top:8px">One narrow table, paid and due.</p></article>
  </div>
</section>
```

### 88 · the room card, six steps of a commission
Six steps, two rows of three, the counter in CSS.

```html
<ol class="steps grid grid-3">
  <li><strong>The conversation</strong><p class="t-sm t-muted" style="margin-top:4px">An hour, or a call. The budget said out loud.</p></li>
  <li><strong>The drawing</strong><p class="t-sm t-muted" style="margin-top:4px">Two drawings on paper, posted to you.</p></li>
  <li><strong>The stone</strong><p class="t-sm t-muted" style="margin-top:4px">Three stones, three prices, choose one or none.</p></li>
  <li><strong>The bench</strong><p class="t-sm t-muted" style="margin-top:4px">Six to ten weeks, two photographs.</p></li>
  <li><strong>The hand-over</strong><p class="t-sm t-muted" style="margin-top:4px">In the workshop, or by post in a leather case.</p></li>
  <li><strong>After</strong><p class="t-sm t-muted" style="margin-top:4px">A setting check every year, free.</p></li>
</ol>
```

### 89 · the questions section, four accordions
Centred block at 48rem, prose flush left.

```html
<section class="section container" aria-labelledby="faq-h">
  <div class="section-head">
    <p class="t-label">Questions</p>
    <h2 id="faq-h" class="t-h2">before you book</h2>
  </div>
  <div class="stack" style="max-width:48rem;margin-inline:auto">
    <details class="acc"><summary>Do you make to measure?</summary><div class="acc__body"><p>Yes, with one fitting in the workshop or by post.</p></div></details>
    <details class="acc"><summary>Can an old stone be reused?</summary><div class="acc__body"><p>Yes. Bring it in and we will assess the setting.</p></div></details>
  </div>
</section>
```

### 90 · the pricing section, three plans
One featured, four items each, one line under the grid.

```html
<section class="section container" aria-labelledby="price-h">
  <div class="section-head">
    <p class="t-label">Pricing</p>
    <h2 id="price-h" class="t-h2">free until it earns its keep</h2>
  </div>
  <div class="pricing grid grid-3">
    <article class="plan">
      <div class="plan__name">Starter</div>
      <div class="plan__price">$0<small>forever</small></div>
      <ul class="plan__list"><li>3 active clients</li><li>Unlimited invoices</li><li>3 reminders per invoice</li><li>Replies on the invoice</li></ul>
      <a class="btn btn--secondary btn--block" href="signin.html">Start free</a>
    </article>
    <article class="plan plan--featured">
      <div class="plan__name">Pro</div>
      <div class="plan__price">$12<small>per month</small></div>
      <ul class="plan__list"><li>Unlimited clients</li><li>Custom reminder days</li><li>Late fee lines</li><li>CSV export and import</li></ul>
      <a class="btn btn--primary btn--block" href="signin.html">Choose Pro</a>
    </article>
    <article class="plan">
      <div class="plan__name">Studio</div>
      <div class="plan__price">$29<small>per month</small></div>
      <ul class="plan__list"><li>Everything in Pro</li><li>5 seats included</li><li>Shared reply inbox</li><li>Priority support</li></ul>
      <a class="btn btn--secondary btn--block" href="signin.html">Choose Studio</a>
    </article>
  </div>
  <p class="t-sm t-muted" style="text-align:center;margin-top:16px">All plans include reminders and CSV export. <a href="pricing.html">Compare plans</a></p>
</section>
```

### 91 · the standard green band
The page end. Label, h2, one lede, one button. It is the last child of `<main>`.

```html
<section class="green-band">
  <div class="container">
    <p class="luxe-label" style="color:var(--lx-gold-on-green)">Begin</p>
    <h2>send your first invoice</h2>
    <p class="t-lede" style="margin:0 auto;max-width:38ch;color:var(--lx-gold-on-green)">
      Three clients free. Three reminders each. Then silence.
    </p>
    <div class="ctas"><a class="btn btn--primary" href="signin.html">Start free</a></div>
  </div>
</section>
```

### 92 · the green band with a plate inside
One wide plate, centred, gold-on-green border so its edge does not dissolve.

```html
<section class="green-band">
  <div class="container">
    <div class="plate plate--wide" style="border-color:var(--lx-gold-on-green);max-width:720px;margin:0 auto">
      <img src="img/exterior.webp" width="1440" height="810" alt="The house at dusk, two windows lit.">
    </div>
    <h2 style="margin-top:32px">the house, after dark</h2>
    <div class="ctas"><a class="btn btn--primary" href="visit.html">Ask about a night</a></div>
  </div>
</section>
```

### 93 · the three-column footer
Brand blurb, then two short columns of links.

```html
<footer class="footer">
  <div class="container">
    <div class="footer__grid">
      <div>
        <a class="nav__brand" href="index.html">Maison Or<b>.</b></a>
        <p class="t-sm t-muted" style="margin-top:12px;max-width:28ch">Fine jewellery atelier. Fewer than twenty pieces a month.</p>
      </div>
      <div>
        <p class="footer__title">Explore</p>
        <ul class="footer__links">
          <li><a href="items.html">The collection</a></li>
          <li><a href="story.html">The workshop</a></li>
          <li><a href="gallery.html">The work</a></li>
        </ul>
      </div>
      <div>
        <p class="footer__title">Visit</p>
        <ul class="footer__links">
          <li><a href="visit.html">Arrange a viewing</a></li>
          <li><a href="mailto:atelier@maisonor.test">atelier@maisonor.test</a></li>
        </ul>
      </div>
    </div>
  </div>
</footer>
```

### 94 · the footer's legal line
One line, muted, smaller than the links.

```html
<div class="footer__legal">
  <span>© 2027 Maison Or · sample page built with the luxe skill</span>
  <span>Terms · Privacy · Security</span>
</div>
```

### 95 · the skip link and the nav, together
The skip link comes before the header, and `#main` is the id it points at.

```html
<a class="skip-link" href="#main">Skip to content</a>
<header class="nav">
  <div class="nav__inner container">
    <a class="nav__brand" href="index.html">Maison Or<b>.</b></a>
    <nav class="nav__links" aria-label="Primary">
      <a href="index.html" aria-current="page">Collection</a>
      <a href="story.html">The workshop</a>
      <a href="visit.html">Visit</a>
    </nav>
    <div class="nav__cta"><a class="btn btn--primary btn--sm" href="visit.html">Arrange a viewing</a></div>
  </div>
</header>
<main id="main">
```

### 96 · the nav with a mobile menu
A `<details>` menu beside the brand, shown below 640.

```html
<details class="nav-mobile">
  <summary class="btn btn--secondary btn--icon" aria-label="Menu">
    <svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>
  </summary>
  <nav class="nav-mobile__panel" aria-label="Menu">
    <a href="items.html">Rooms</a>
    <a href="visit.html">Visit</a>
    <a href="story.html">Story</a>
    <a class="btn btn--primary btn--sm" href="visit.html" style="margin-top:6px">Ask about a night</a>
  </nav>
</details>
```

### 97 · the nav item that is the current page
`aria-current="page"` draws the gold hairline under the link and turns the text to ink.

```html
<nav class="nav__links" aria-label="Primary">
  <a href="index.html">Home</a>
  <a href="items.html" aria-current="page">Collection</a>
  <a href="story.html">The workshop</a>
  <a href="visit.html">Visit</a>
</nav>
```

### 98 · a docs sidebar with a table of contents
A narrow column of links, the current section in ink.

```html
<aside class="span-3" aria-label="On this page">
  <p class="luxe-label">On this page</p>
  <nav class="stack stack--sm" style="margin-top:12px">
    <a class="t-sm" href="#tokens">Tokens</a>
    <a class="t-sm" href="#components">Components</a>
    <a class="t-sm" href="#verify">Verify</a>
  </nav>
</aside>
```

### 99 · the footer's single-field list, no popup
A newsletter that is a single field in the footer, never a modal.

```html
<div>
  <p class="footer__title">The quarterly note</p>
  <p class="t-sm t-muted" style="margin-top:8px;max-width:30ch">Four letters a year, when there is work to show.</p>
  <form class="input-group" style="margin-top:12px;max-width:320px" novalidate>
    <label class="sr-only" for="foot-email">Email</label>
    <input class="input" type="email" id="foot-email" name="email" placeholder="you@example.com" required>
    <button class="btn btn--secondary btn--sm" type="submit">Join</button>
  </form>
</div>
```

### 100 · the closing checklist block
Paste this at the bottom of a page spec; it is the six questions every luxe page answers before shipping.

```html
<section class="section container" aria-labelledby="check-h" style="max-width:48rem">
  <div class="section-head">
    <p class="t-label">Before you ship</p>
    <h2 id="check-h" class="t-h2">six questions</h2>
  </div>
  <ol class="stack" role="list">
    <li class="t-sm">Is there one primary button in the viewport?</li>
    <li class="t-sm">Is every price a number, with its unit in small text?</li>
    <li class="t-sm">Is every claim followed by a place, a date or a document?</li>
    <li class="t-sm">Does every input have a label above it?</li>
    <li class="t-sm">Is there one ornament, one italic word, one gold hairline per section?</li>
    <li class="t-sm">Does the page work at 320 with no horizontal scroll?</li>
  </ol>
</section>
```

---

## How to use the swipe file

### Read the note first

Every block above has a line of prose above it. That line is the *reason* the block exists; a block copied
without its reason is furniture.

### Change the words, keep the classes

The classes carry the tokens. If a block needs a class that is not here, add it in a page layer from
`tokens.css` values and write it down in the pull request.

### One snippet per idea

A page that uses eighteen of these blocks in a row is a catalogue. The section budget in playbook A, section 1.2,
is nine to twelve sections; pick the blocks that carry the promise and leave the rest.

### What a snippet never includes

- a raw hex, a shadow, a gradient, a radius above 2px
- an emoji, a badge that sells, a countdown, a popup
- a button without `type`, an input without a label
- a toast for a form outcome
- a carousel, a lightbox, a scroll animation
