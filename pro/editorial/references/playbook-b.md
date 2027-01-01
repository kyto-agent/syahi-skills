# Magazine section design · playbook B

Playbook A held the grid. This one fills it: the furniture each section type needs, and the typography of long-form reading, from the drop cap to the endnote.

A section in a magazine is a contract with the reader. The contract says what kind of attention is wanted: a feature asks for twenty minutes, a review for four, a letter for thirty seconds. The furniture announces the contract before a word is read, which is why every section type below opens with a fixed set of parts.

---

## 1. The nine section types

| section | read time | opening furniture | closing furniture | length | pull quote |
|---|---|---|---|---|---|
| Feature | 12 to 25 min | rubric, display headline, deck, byline, standfirst | facts strip, credits | 1,800 to 5,000 words | one |
| Interview | 8 to 14 min | rubric with the subject's name, headline in quotes, portrait | contributor notes | 1,200 to 2,600 words | one |
| Review | 3 to 6 min | rubric (Restaurant, Books, Music), title, verdict at the top | verdict box, price paid | 400 to 1,100 words | none |
| Letters | 30 sec each | rubric, no deck, no byline block | editor's note | 40 to 120 words each | none |
| Obituary | 3 to 5 min | rubric, name, dates, deck | service details, donations line | 300 to 900 words | none |
| Data essay | 10 to 18 min | rubric, headline, deck, method link | method box, source list | 1,200 to 2,800 words | one |
| Column | 4 to 7 min | rubric with writer's name, headline, small portrait | writer's bio line | 600 to 1,000 words | never |
| Front of book | 20 sec each | rubric, headline, one-deck | page reference | 80 to 200 words | none |
| Essay | 10 to 20 min | rubric, headline, epigraph | author's note | 1,500 to 3,500 words | one |

Rule of thumb: the longer the section, the quieter the furniture. A feature does not need a badge, a tag row, a reading-progress pill and a share bar. The headline and the type do the work.

---

## 2. The feature

### 2.1 Opening spread

```html
<article class="container section-sm">
  <header class="running-head">
    <span class="rubric">Feature</span>
    <span class="running-head__issue">Issue 07 · Spring</span>
    <span class="running-head__date"><time datetime="2027-03-04">4 March 2027</time></span>
  </header>
  <h1 class="t-display" style="margin-top:var(--sp-4);max-width:24ch;font-size:clamp(2.2rem,5vw,3.6rem)">
    the co-op that saved the steelworks
  </h1>
  <p class="deck" style="margin-top:var(--sp-4)">
    Eleven years after the closure notice, 240 people own the plant that used to own the town.
  </p>
  <p class="byline" style="margin-top:var(--sp-4)">Ravi Sen · Illustration by Anneke Voss · 18 min read</p>
  <hr class="rule rule--strong" style="margin:var(--sp-5) 0">
  <div class="spread">
    <div class="well ed-body">
      <p>The closure notice arrived on a Tuesday, in an envelope, addressed to the personnel manager by name.</p>
      <p style="margin-top:var(--sp-4)">By Friday the notice was on the wall of the works canteen, held up with two screws and a strip of black tape.</p>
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
    </aside>
  </div>
</article>
```

### 2.2 Six things every feature opening needs

1. **One rubric.** The department name in crimson. Not a rubric and a category badge.
2. **A headline that argues.** "The co-op that saved the steelworks" makes a claim a reader can doubt. "Steel production in Consett" does not.
3. **A deck that adds information rather than repeating the headline.** If the deck cannot add a number, a place or a consequence, delete it and let the headline stand alone.
4. **A byline that names a person.** A publication is written by people; "Staff writer" is a placeholder with a salary.
5. **A read time only where it helps.** Read time belongs on 10-minute-plus pieces. It is noise on a 400-word review.
6. **One fact the reader can carry away**, either in a rail dl or a facts strip after the first block.

### 2.3 Section breaks inside a feature

Print features break their argument with crossheads (short headings, sometimes a drop cap of their own). On the web the crosshead is an h2, and it is the only heading level used inside a feature.

```css
.ed-body > h2{font-size:1.5rem;line-height:1.2;margin-top:var(--sp-7);margin-bottom:var(--sp-3);
  padding-top:var(--sp-4);border-top:1px solid var(--line);max-width:28ch}
.ed-body > h2 + p{margin-top:0}
```

Count the crossheads. A 2,000-word feature carries three or four; a 4,000-word feature five or six. If every 300 words has a heading, the piece is a list pretending to be prose.

---

## 3. The interview

An interview is typography, not dialogue markup. There are no speech bubbles, no chat windows, no message timestamps. The speaker's initials are set in small caps or Inter uppercase, and the answer runs in the body serif.

```html
<article class="container section-sm">
  <header class="running-head">
    <span class="rubric">Interview</span>
    <span class="running-head__date"><time datetime="2027-01-18">18 January 2027</time></span>
  </header>
  <h1 class="t-h1" style="margin-top:var(--sp-4);max-width:22ch">"we built the roof first and the walls last"</h1>
  <p class="deck" style="margin-top:var(--sp-4)">Amara Nkemelu has built clinics in three counties. She says rain decides the order of the work.</p>
  <p class="byline" style="margin-top:var(--sp-4)">Hana Suh · Nairobi · 11 min read</p>
  <hr class="rule rule--strong" style="margin:var(--sp-5) 0">
  <div class="container" style="padding-inline:0;max-width:66ch">
    <div class="qa">
      <p class="qa__q"><span class="qa__who">Even</span>You started with the roof. Why the roof?</p>
      <p class="qa__a"><span class="qa__who qa__who--a">AN</span>Because rain is the thing that stops work.</p>
      <p class="qa__q"><span class="qa__who">Even</span>And the walls?</p>
      <p class="qa__a"><span class="qa__who qa__who--a">AN</span>We did not know yet how many people would need them.</p>
    </div>
  </div>
</article>
```

```css
.qa{display:flex;flex-direction:column;gap:var(--sp-4)}
.qa__q,.qa__a{position:relative;padding-left:64px;margin:0;font-size:var(--fs-body);line-height:var(--lh-body)}
.qa__q{color:var(--fg);font-weight:600}
.qa__a{color:var(--fg-2)}
.qa__who{position:absolute;left:0;top:.35em;width:52px;font-family:var(--font-label);font-size:11px;
  letter-spacing:var(--label-tracking);text-transform:uppercase;color:var(--muted)}
.qa__who--a{color:var(--accent)}
@media(max-width:640px){
  .qa__q,.qa__a{padding-left:0}
  .qa__who{position:static;display:block;width:auto;margin-bottom:4px}
}
```

Interview furniture rules:

- Questions are shortened, never reproduced verbatim from the recording if they ramble. An interview is edited to be readable; that is what the transcript note is for.
- Answers are allowed to run eight paragraphs. Do not break an answer with a summary heading.
- The rail carries the subject's biog once, at the top, not repeated under every answer.
- A transcript note ("This conversation has been edited for length and clarity") sits in the credits line, in `--fs-xs`, not as a dialog box.
- A pull quote in an interview is an answer, quoted whole and attributed with the speaker's initials inside the `cite`.

---

## 4. The review

A review has a verdict, and the verdict belongs at the top of the page, where a reader who will not read the rest can find it. Stars are a decoration; words are the verdict.

```html
<article class="container section-sm" style="max-width:70ch;margin-inline:auto">
  <header class="running-head">
    <span class="rubric">Restaurant · Harbour Canteen</span>
    <span class="running-head__date"><time datetime="2027-02-21">21 February 2027</time></span>
  </header>
  <h1 class="t-h1" style="margin-top:var(--sp-4)">six tables, one pot, no bookings</h1>
  <p class="deck" style="margin-top:var(--sp-4)">The fish is worth the walk down the hill, and the walk down the hill is not short.</p>
  <p class="byline" style="margin-top:var(--sp-4)">Marta Oyelaran · Dinner for two, £46</p>
  <div class="panel" style="margin-top:var(--sp-5)">
    <p class="t-label">Verdict</p>
    <p class="t-h3" style="margin-top:var(--sp-2)">Go for the fish, go early, and do not bring anyone who needs a menu with photographs.</p>
    <dl class="dl" style="margin-top:var(--sp-4)">
      <dt>Food</dt><dd>Good, occasionally better than good</dd>
      <dt>Room</dt><dd>Six tables, one window, no music</dd>
      <dt>Service</dt><dd>Two people doing the work of four, calmly</dd>
      <dt>Price</dt><dd>£23 a head before wine</dd>
      <dt>Book</dt><dd>Not possible; the queue starts at six</dd>
    </dl>
  </div>
  <div class="ed-body" style="margin-top:var(--sp-5)">
    <p>The Harbour Canteen sits at the bottom of a hill that nobody has bothered to name.</p>
  </div>
</article>
```

Review rules by kind:

| review kind | verdict shape | what the panel carries | never |
|---|---|---|---|
| restaurant | one sentence, plain | food, room, service, price, booking | star rating out of five |
| book | one sentence plus "who it is for" | genre, length, translator, comparable title | spoilers in the verdict |
| music | one sentence on where it lands | runtime, label, stand-out track number | track-by-track copy |
| exhibition | one sentence on the argument | rooms, dates, ticket price | the wall text quoted whole |
| product | one sentence on whether to buy | price, repairability, warranty | affiliate link above the verdict |

The rating, where a publication uses one, is set as a line of type — "Rating: 3 of 5" in the `dl` — not as a row of glyphs. If a numeric score is essential to the publication, set it in Playfair at `--fs-h2` inside the verdict panel and the scale in Inter next to it.

---

## 5. The letters page

Letters are short, signed, and edited. The page has three fixed parts: a selection, an editor's note on how letters were chosen, and the address for the next issue.

```html
<section class="container section-sm">
  <header class="running-head">
    <span class="rubric">Letters</span>
    <span class="running-head__issue">From Issue 06</span>
  </header>
  <h1 class="t-h2" style="margin-top:var(--sp-4)">letters, edited for length and certainty</h1>
  <div class="two-col" style="margin-top:var(--sp-5)">
    <article style="margin-bottom:var(--sp-5)">
      <h2 class="t-h3">On the night bus</h2>
      <p class="t-sm t-fg2" style="margin-top:var(--sp-2)">Your correspondent caught the driver's patience exactly. I rode that route for six years and never once saw him raise his voice.</p>
      <p class="byline" style="margin-top:var(--sp-2)">J. Fenn · Sheffield</p>
    </article>
    <article style="margin-bottom:var(--sp-5)">
      <h2 class="t-h3">On the price of a waiting room</h2>
      <p class="t-sm t-fg2" style="margin-top:var(--sp-2)">The figures are sound, the conclusion is careful. Publish the number you were afraid to print in the first column.</p>
      <p class="byline" style="margin-top:var(--sp-2)">D. Achebe · Deptford</p>
    </article>
    <article style="margin-bottom:var(--sp-5)">
      <h2 class="t-h3">On the winter tomato</h2>
      <p class="t-sm t-fg2" style="margin-top:var(--sp-2)">A winter tomato is not a tomato. It is a red promise and I would rather have the promise than nothing.</p>
      <p class="byline" style="margin-top:var(--sp-2)">P. Lindqvist · Malmö</p>
    </article>
  </div>
  <div class="panel" style="max-width:62ch">
    <p class="t-label">Write to the editor</p>
    <p class="t-sm t-fg2" style="margin-top:var(--sp-2)">Letters run to 150 words and are edited for length and certainty. Include the city you write from. Send to letters@evenmag.test by the 20th of the month.</p>
  </div>
</section>
```

Letters rules: no avatars, no "verified reader" badges, no heart counts. Signature is a name and a city. Where a letter is a reply, reference the issue it answers in the running head, not in the letter body.

---

## 6. The obituary

An obituary is a short biography with a hook, and it is the section most often ruined by sentiment. The house rules: full name in the headline, dates in the deck, one plain sentence about the death in the first paragraph, and the rest is the life.

```html
<article class="container section-sm" style="max-width:64ch;margin-inline:auto">
  <header class="running-head">
    <span class="rubric">Obituary</span>
    <span class="running-head__date"><time datetime="2027-02-08">8 February 2027</time></span>
  </header>
  <h1 class="t-h1" style="margin-top:var(--sp-4)">Lena Marsh, baker, 1942 to 2027</h1>
  <p class="deck" style="margin-top:var(--sp-4)">She opened at four, closed when the bread ran out, and kept a list of who could not pay.</p>
  <hr class="rule" style="margin:var(--sp-5) 0">
  <div class="ed-body">
    <p>Lena Marsh died on 2 February at the age of 84. The shop on Bridge Street stood empty for a single day.</p>
    <p style="margin-top:var(--sp-4)">She was born in the flat above the shop in 1942, and the shop was already a bakery then.</p>
  </div>
  <div class="facts">
    <div class="fact"><b>51 years</b><span>Behind the same counter</span></div>
    <div class="fact"><b>4am</b><span>Opening time, every day but Sunday</span></div>
    <div class="fact"><b>3</b><span>Apprentices, all still baking</span></div>
  </div>
  <p class="t-xs t-muted" style="margin-top:var(--sp-5)">Donations to the Bridge Street food bank in place of flowers.</p>
</article>
```

---

## 7. The data essay

A data essay is an argument made of numbers with prose between the figures. Its furniture is the method box and the source list; both are obligations, not decoration.

```html
<article class="container section-sm">
  <header class="running-head">
    <span class="rubric">Data essay</span>
    <span class="running-head__issue">Figures from 14 clinics</span>
  </header>
  <h1 class="t-h1" style="margin-top:var(--sp-4);max-width:22ch">the price of a waiting room</h1>
  <p class="deck" style="margin-top:var(--sp-4)">Fourteen clinics, 4,820 arrivals, one week in February. The walk-in clinic is the slowest and the smallest.</p>
  <p class="byline" style="margin-top:var(--sp-4)">Ravi Sen · Data by the Even desk · 13 min read</p>
  <div class="spread" style="margin-top:var(--sp-6)">
    <div class="well ed-body">
      <p>The number on the screen at reception is not an estimate. It is a queue position, and it updates every time someone is called.</p>
      <figure class="figure">
        <div class="figure__frame">
          <svg viewBox="0 0 600 200" role="img" aria-label="Median wait by clinic type: walk-in 94 minutes, appointment 52, pharmacy 28, urgent care 118" style="width:100%;height:auto">
            <line x1="60" y1="170" x2="580" y2="170" stroke="currentColor"></line>
            <rect x="90" y="96" width="64" height="74" fill="currentColor"></rect>
            <rect x="220" y="118" width="64" height="52" fill="currentColor"></rect>
            <rect x="350" y="138" width="64" height="32" fill="currentColor"></rect>
            <rect x="480" y="60" width="64" height="110" fill="var(--accent)"></rect>
          </svg>
        </div>
        <figcaption><span class="figure__num">Fig. 1</span> Median minutes from arrival to being seen. The walk-in clinic, at the right, is the slowest.</figcaption>
      </figure>
    </div>
    <aside class="rail" aria-label="Method">
      <p class="rubric">Method</p>
      <p class="t-sm t-fg2" style="margin-top:var(--sp-2)">Counts taken at 14 clinics over seven days, then adjusted for clinic size. Full table in the source list.</p>
      <a class="btn btn--secondary btn--sm" href="method.html" style="margin-top:var(--sp-3)">Read the method</a>
    </aside>
  </div>
  <ul class="source-list" role="list">
    <li>Clinic arrival logs, February 2027, 14 sites</li>
    <li>Trust annual report, table 4.2</li>
    <li>Phone interviews with three practice managers</li>
  </ul>
</article>
```

Data essay rules:

- The method box sits in the rail and runs no longer than 80 words; the full method is its own page.
- Every figure has a number (Fig. 1), a caption that states the takeaway, and a source.
- Numbers in prose are rounded to what the data supports. "94 minutes" not "94.3 minutes".
- A chart never carries more than four series. A fifth series becomes a second chart.
- The prose must still read if every figure is deleted.

---

## 8. Front of book

Front of book (FOB) is the run of short items at the front of a magazine: 80 to 200 words each, in a grid, each with a rubric, a headline and one deck.

```html
<section class="section-sm" style="border-top:1px solid var(--line-2)">
  <div class="container">
    <p class="rubric">Front of book</p>
    <div class="grid grid--3" style="margin-top:var(--sp-5);gap:var(--sp-6)">
      <article>
        <p class="t-label">Transport</p>
        <h2 class="t-h3" style="margin-top:var(--sp-2)">The 19 bus gets a later last service</h2>
        <p class="t-sm t-fg2" style="margin-top:var(--sp-2)">From March the last bus leaves the docks at 01:10 instead of 00:20, after a petition signed by 2,100 night workers.</p>
        <p class="t-xs t-muted" style="margin-top:var(--sp-2)">p. 8</p>
      </article>
      <article>
        <p class="t-label">Food</p>
        <h2 class="t-h3" style="margin-top:var(--sp-2)">A winter tomato worth the name</h2>
        <p class="t-sm t-fg2" style="margin-top:var(--sp-2)">One grower in Kent has stopped forcing glasshouse crops and the difference is visible in the slice.</p>
        <p class="t-xs t-muted" style="margin-top:var(--sp-2)">p. 10</p>
      </article>
      <article>
        <p class="t-label">Money</p>
        <h2 class="t-h3" style="margin-top:var(--sp-2)">Bus fares rise by 6 percent in April</h2>
        <p class="t-sm t-fg2" style="margin-top:var(--sp-2)">The increase falls hardest on passengers who buy single tickets rather than weekly passes.</p>
        <p class="t-xs t-muted" style="margin-top:var(--sp-2)">p. 12</p>
      </article>
    </div>
  </div>
</section>
```

Front of book items are never cards with borders, never have images above the text in a three-up grid. If a picture is essential, the grid becomes two-up with one wide item.

---

## 9. The column and the essay

| part | column | essay |
|---|---|---|
| opening | writer's name in the rubric | epigraph, quoted and attributed |
| headline | first person, present tense | a claim, not a topic |
| byline | small portrait, 36px, at the end | a note at the end, 2 sentences |
| length | 600 to 1,000 words | 1,500 to 3,500 words |
| subheads | none | two or three crossheads |
| pullquote | none | one |

An epigraph is set in italic Source Serif, indented by `var(--sp-5)`, with a crimson rule on the left. It is not a pullquote and never repeats a line from the body.

```html
<figure class="epigraph">
  <blockquote><p>A house is a machine for living in, and a machine is a thing you can fix.</p></blockquote>
  <figcaption>Le Corbusier, 1923, <em>Vers une architecture</em></figcaption>
</figure>
```

```css
.epigraph{margin:var(--sp-5) 0 var(--sp-6);padding-left:var(--sp-5);border-left:2px solid var(--accent);max-width:48ch}
.epigraph blockquote p{font-family:var(--ed-serif);font-style:italic;font-size:var(--fs-lede);line-height:1.45;color:var(--fg-2)}
.epigraph figcaption{margin-top:var(--sp-2);font-family:var(--font-label);font-size:var(--fs-xs);
  letter-spacing:var(--label-tracking);text-transform:uppercase;color:var(--muted)}
```

---

## 10. Long-form typography: the drop cap

The drop cap is the style's signature part and the easiest to get wrong. `.dropcap` and `.ed-body p:first-of-type::first-letter` both float a Playfair 900 cap three lines tall. The rules below keep it looking like print rather than like a CSS demo.

### 10.1 The three sanctioned variants

| variant | height | CSS | when to use |
|---|---|---|---|
| three-line drop cap | 3 lines (3.9em) | `.dropcap::first-letter` (built in) | default for features and essays |
| two-line drop cap | 2 lines (2.8em) | `.dropcap--two` | interviews, short features, letters essays |
| raised cap | 1 line, small caps | `.raised-cap::first-letter` | columns, data essays, dense layouts |

```css
.dropcap--two::first-letter{font-size:2.8em;line-height:.86;margin:.04em .07em 0 0}
.raised-cap::first-letter{float:none;font:700 1em/1 var(--ed-display);text-transform:uppercase;
  letter-spacing:.02em;margin-right:.04em}
```

### 10.2 The eight rules of the drop cap

1. **One per article.** Not one per section. A second drop cap in the same piece competes with the first and both look accidental.
2. **Only on a paragraph that starts with a letter.** If the first paragraph opens with a quote, a digit or an ellipsis, drop the cap; print does the same.
3. **Never on a paragraph shorter than four lines.** The cap floats past the end of the text and hangs in space.
4. **The cap inherits ink**, never crimson. Crimson is for rubrics, links and the one action per view.
5. **It is decorative.** Use `::first-letter` only, never a `<span class="dropcap">T</span>` that duplicates the letter for screen readers.
6. **Do not put a drop cap after a list or a figure** at the start of a section; the visual start belongs to the paragraph that opens the piece.
7. **No background, no border, no rule under the first line.** A drop cap on a coloured block is a magazine cover trick, not a reading device.
8. **Test at 390px.** At phone width the cap stays three lines tall; if a paragraph is only three lines long on a phone, switch that article to `.raised-cap` in the narrow breakpoint.

```css
@media(max-width:640px){
  .dropcap::first-letter{font-size:3.2em}
  .dropcap--two::first-letter{font-size:2.4em}
}
```

### 10.3 Drop cap failures and their fixes

| failure | what it looks like | fix |
|---|---|---|
| the cap's top is above the first line | `line-height` on the cap is too high | `line-height:.78` on `::first-letter`, `margin-top:.06em` |
| the cap touches the second line | missing right margin | `margin-right:.08em` |
| the cap is a different weight from the headline | the cap inherited the body weight | force `font-weight:900` and `font-family:var(--ed-display)` |
| a gap appears above the first line | the paragraph inherits `text-indent` | `text-indent:0` on the paragraph |
| the cap overtakes two paragraphs | the selector matched a `p` inside a quote | scope the selector to `.ed-body > p:first-of-type` |
| the cap breaks at 200% zoom | a fixed pixel height | use `em`, never `px`, for the cap size |
| the cap is a quote mark | the paragraph starts with `"` | remove the class from that article |
| the cap is an accent or an emoji | the paragraph starts with a symbol | rewrite the opening sentence |

### 10.4 Cap and headline pairing

A headline in Playfair 900 above a Playfair 900 cap gives two heavy black shapes in the first 200px. Two fixes that keep the page calm:

- Set the headline in Playfair 700 (`--weight-heading`) and let only the cap run at 900.
- Or set the headline in lowercase (the style's own habit: "the co-op that saved the steelworks") so the ascenders soften the block.

---

## 11. Measure, scale and reading rhythm

| content | words | body size | measure | line-height | crossheads | pull quotes | figures |
|---|---|---|---|---|---|---|---|
| news brief | 150 | 1.125rem | 60ch | 1.55 | 0 | 0 | 0 |
| review | 700 | 1.125rem | 62ch | 1.6 | 0 | 0 | 0 or 1 |
| column | 900 | 1.125rem | 62ch | 1.6 | 0 | 0 | 0 |
| interview | 1,800 | 1.125rem | 66ch | 1.6 | 0 | 1 | 1 portrait |
| feature | 2,800 | 1.125rem | 66ch | 1.6 | 3 to 4 | 1 | 2 to 3 |
| data essay | 2,200 | 1.125rem | 64ch | 1.6 | 3 | 1 | 3 to 5 |
| essay | 3,400 | 1.125rem | 65ch | 1.62 | 5 | 1 | 0 to 2 |

Body size never changes with article length. A 4,000-word feature is not set smaller; it is set in a column with more line-height and more space above its crossheads.

```css
/* the whole long-form scale in one place */
.ed-body{font-size:var(--fs-body);line-height:1.6;color:var(--fg);max-width:65ch}
.ed-body > p + p{margin-top:var(--sp-4)}
.ed-body > h2{font-size:1.5rem;line-height:1.2;margin-top:var(--sp-7);max-width:26ch}
.ed-body > h3{font-size:var(--fs-h3);margin-top:var(--sp-5)}
.ed-body > ul,.ed-body > ol{margin-top:var(--sp-4);padding-left:var(--sp-5);display:flex;flex-direction:column;gap:var(--sp-2)}
.ed-body > ul li::marker{color:var(--accent)}
.ed-body > blockquote:not(.pullquote){border-left:2px solid var(--line-2);padding-left:var(--sp-4);color:var(--fg-2);font-style:italic}
.ed-body a{text-underline-offset:.18em}
.ed-body sup{font-size:.7em;line-height:0;vertical-align:super}
```

Reading rhythm notes:

- **Paragraphs of 4 to 7 lines.** A 12-line paragraph in a 66ch column is a wall; break it, do not indent it.
- **One idea per paragraph.** The web has no column jump to hide a long thought.
- **First-line indent only in print**, where a column is set without space between paragraphs. On the web, space-between paragraphs is the rule.
- **No drop shadows on the text block**, no textured background behind the body. The paper tone is the texture.
- **Links in body copy** are crimson with a 1px underline and a 0.18em offset. Never bold, never a different serif.

---

## 12. Crossheads, subheads and continuation lines

| device | looks like | markup | when |
|---|---|---|---|
| crosshead | a short Playfair heading, 24 to 32px, ruled above | `<h2>` inside `.ed-body` | every 500 to 700 words |
| subhead | 18px Playfair, no rule | `<h3>` | once inside a crosshead's section |
| continuation line | "Continued from page 14" in Inter 11px | `.continued` | print-derived layouts |
| section pointer | "Turn to p. 30" | `.folio__nav a` | sidebars |
| reading break | a centred three-dot rule | `.break` | after a scene change in reportage |

```html
<p class="break" aria-hidden="true">· · ·</p>
<p class="continued">Continued from page 14</p>
```

```css
.break{text-align:center;color:var(--muted);letter-spacing:.5em;margin:var(--sp-6) 0;font-family:var(--font-body)}
.continued{font-family:var(--font-label);font-size:11px;letter-spacing:var(--label-tracking);
  text-transform:uppercase;color:var(--muted);margin-top:var(--sp-5);border-top:1px solid var(--line);padding-top:var(--sp-2)}
```

A crosshead is not a sentence with a full stop. It is a phrase in lowercase or sentence case, matching the headline's voice. "What the audit found" not "What the audit found."

---

## 13. Footnotes, endnotes and margin notes

Print uses footnotes; the web can use inline notes that expand on demand, plus a numbered list at the foot of the piece. The typography is the same: superscript numeral, Inter 12px note text, hairline rule above the list.

```html
<p>By the following spring the co-op had signed 340 contracts<sup><a href="#n1" id="n1-ref">1</a></sup> and lost only two.</p>
<ol class="notes" role="list">
  <li id="n1">Contract register, accessed 12 January 2027. <a href="#n1-ref" aria-label="Back to the paragraph that referenced note 1">Back to text</a></li>
</ol>
```

```css
.notes{margin-top:var(--sp-6);padding-top:var(--sp-3);border-top:1px solid var(--line);
  list-style:none;padding-left:0;counter-reset:note;display:flex;flex-direction:column;gap:var(--sp-2)}
.notes li{counter-increment:note;position:relative;padding-left:var(--sp-5);
  font-family:var(--font-label);font-size:var(--fs-label);line-height:1.55;color:var(--muted)}
.notes li::before{content:counter(note);position:absolute;left:0;top:0;font-family:var(--font-mono);color:var(--accent)}
.notes a{color:var(--fg-2)}
```

Rules: the note link target is the paragraph, and the back-link returns to it with `scroll-margin-top` set; each `<sup>` sits immediately after the word, never after punctuation.

---

## 14. Quotes: three kinds, three treatments

| kind | markup | look | use |
|---|---|---|---|
| pull quote | `blockquote.pullquote` | Playfair italic 700, 1.75rem, rules above and below, 34ch | once per long article |
| block quote | `blockquote` in `.ed-body` | Source Serif italic, 2px left rule, `--fg-2` | quoted matter in the text |
| epigraph | `figure.epigraph` | italic, 48ch, 2px accent left rule | under the headline of an essay |

A pull quote is not a summary. It is a line that already exists in the body, copied exactly, set large. If it needs editing to be repeatable, choose another line.

```html
<blockquote class="pullquote">
  Forty minutes of quiet, shared by the people leaving work and the people going to it.
  <cite>Marta Oyelaran, on the Route 19</cite>
</blockquote>
```

The `cite` inside a pullquote is optional and belongs only when the line is not the writer's own. In an interview, the `cite` carries the speaker's initials and the page reference.

---

## 15. Serif body details

| detail | correct | wrong |
|---|---|---|
| numerals in prose | oldstyle or proportional, whatever the face ships | forcing `tabular-nums` on body copy |
| numerals in tables | `tabular-nums` via `.num` | ragged right edges in a money column |
| italics | titles of works, foreign phrases, emphasis of one word | whole paragraphs of italic |
| bold | a single phrase, a speaker's initials | bold sentences for emphasis |
| quotes | curly quotes in body, straight in `code` | straight quotes in centred display type |
| dashes | em dash with thin spaces or no spaces, en dash for ranges | double hyphens `--` in body copy |
| apostrophes | curly in body, straight in code and URLs | mixed apostrophe styles in one paragraph |
| small caps | credits, "continued", dateline subheads | headings |
| hyphenation | `.two-col` and narrow phone measures only | everywhere, with `hyphens:auto` on the whole page |
| widows | `text-wrap:pretty`, `orphans:2;widows:2` | a single word alone on the last line |

```css
.ed-body{quotes:"\201C" "\201D" "\2018" "\2019"}
.ed-body blockquote p{font-style:italic;color:var(--fg-2)}
.ed-body em{font-style:italic}
.ed-body strong{font-weight:600}
```

---

## 16. Reading furniture: what helps and what is noise

| device | allowed? | where | note |
|---|---|---|---|
| read time | yes, 10 min+ pieces | byline | "18 min read", Inter 11px in the byline block |
| reading progress rule | yes | sticky, 2px crimson | one 2px line, no percentage |
| contents list | yes, 3,000-word-plus pieces | rail, sticky | plain anchor list, no dots |
| chapter numbers | yes | crossheads | `01`, `02` in Inter before the crosshead |
| share buttons | sparingly | end of article | plain bordered `.btn--secondary btn--sm` |
| tag row | yes | below the credits | Inter 11px, comma separated, no pills |
| author bio | yes | foot of the article | 2 sentences, no avatar larger than 36px |
| related articles | yes | after the folio | three index rows |
| comment count | no | — | this style does not host discussion |
| reaction emoji | no | — | banned in the style |
| newsletter popup | no | — | a band in the flow, never an overlay |

```html
<footer class="article-foot">
  <p class="byline">Ravi Sen writes about work and industry. He lives in Sunderland.</p>
  <ul class="tag-row" role="list">
    <li><a href="tag-steel.html">Steel</a></li>
    <li><a href="tag-cooperatives.html">Co-operatives</a></li>
    <li><a href="tag-county-durham.html">County Durham</a></li>
  </ul>
</footer>
```

```css
.article-foot{margin-top:var(--sp-6);padding-top:var(--sp-4);border-top:1px solid var(--line);max-width:62ch}
.tag-row{list-style:none;padding:0;margin-top:var(--sp-3);display:flex;flex-wrap:wrap;gap:var(--sp-2) var(--sp-4);
  font-family:var(--font-label);font-size:11px;letter-spacing:var(--label-tracking);text-transform:uppercase}
.tag-row a{color:var(--fg-2);text-decoration:none;border-bottom:1px solid var(--line)}
.tag-row a:hover{color:var(--fg);border-bottom-color:var(--accent)}
```

---

## 17. Picture captions

A caption is a sentence with a subject, a verb and, where relevant, a credit. It never begins with "Image of".

| caption type | shape | example |
|---|---|---|
| identify | who, where, when | The night shift leaving the Consett works, 1979. |
| explain | what it shows, in one clause | The furnace floor, seen from the gantry; the second furnace closed the following March. |
| credit | photographer and source | Photograph: Idris Kamau for Even. |
| data note | what is counted, and from where | Counts from 14 clinics, one week in February. |
| archive | collection, box, date | From the county archive, box 44, undated. |

```html
<figure class="figure">
  <img src="images/consolu-nights.jpg" alt="Men walking out of a lit factory gate at night, coats over their arms" style="width:100%;border:1px solid var(--line)">
  <figcaption>The night shift leaving the Consett works, 1979. Photograph: Idris Kamau for Even.</figcaption>
</figure>
```

Captions are `--fs-xs` at 1.45 line-height, `--muted`, capped at 62ch, and sit 8px below the image. They are never italic and never centred.

---

## 18. Long-form checklist

| check | pass |
|---|---|
| one drop cap, on the first paragraph, starting with a letter | yes |
| the drop cap is three lines at 1280 and still fits at 390 | yes |
| the deck adds information the headline did not have | yes |
| byline names a person, a place and a read time where appropriate | yes |
| crossheads every 500 to 700 words, no full stops | yes |
| one pull quote, copied exactly from the body, under 24 words | yes |
| every figure numbered, captioned with a takeaway, and sourced | yes |
| notes numbered in order and linked both ways | yes |
| the piece reads at 66ch in the well, 390px on a phone | yes |
| no paragraph longer than seven lines at 1280 | yes |
| tags, bio and related links sit after the folio | yes |
| print preview shows no clipped table and no orphaned heading | yes |
