# Page assembly atlas · twelve page types from wireframe to markup

`pages.md` introduced the eight standard pages. This atlas goes further: twelve publication page types, each with a wireframe, the section order, the classes each section uses, the script it needs (if any) and the checks that catch its usual mistakes.

Use it when a brief is for "a page that shows an issue" or "a page for the letters" and you want to assemble it in fifteen minutes from parts that already exist.

**Legend:** `nav` top bar · `mast` masthead · `rh` running head · `h1/d/b` headline, deck, byline · `well` main column · `rail` sidebar · `fig` figure · `pq` pull quote · `fact` facts strip · `idx` index list · `pan` panel · `ftr` footer.

---

## 1. Issue front page (quarterly or magazine)

```
┌──────────────────────────────────────────────────┐
│ mast: nameplate · issue line · date              │
├──────────────────────────────────────────────────┤
│ nav: departments                                 │
├────────────────────────────┬─────────────────────┤
│ rh: Cover story            │                     │
│ h1 (display, 24ch)         │  Also inside        │
│ d · b                      │  idx 4 rows         │
│ facts (3)                  │  pan: subscribe     │
├────────────────────────────┴─────────────────────┤
│ grid--3: three front-of-book items               │
├──────────────────────────────────────────────────┤
│ ftr                                              │
└──────────────────────────────────────────────────┘
```

| section | markup | notes |
|---|---|---|
| masthead | `.masthead .container` | name + three-span issue line |
| nav | `.nav` | five departments, CTA subscribe |
| lead | `.grid` with `.span-8` and `.span-4` | h1 at display size, 22ch max |
| rail | `border-left:1px solid var(--line-2);padding-left:var(--sp-5)` | index rows + subscribe panel |
| front of book | `.grid--3` | rubric, h3, one sentence, page ref |
| footer | `.footer` | three columns + legal |

**Script:** none.
**Usual mistake:** the lead h1 set at `--fs-h2` because 4rem "felt big". The front page is the one place `--fs-display` belongs.

---

## 2. Contents page

```
┌──────────────────────────────────────────────────┐
│ rh: Contents · Issue 07                  p. 2    │
│ h1: contents                                     │
├───────────────┬───────────────┬──────────────────┤
│ rubric        │ rubric        │ rubric           │
│ idx (5 rows)  │ idx (5 rows)  │ idx (5 rows)     │
├───────────────┴───────────────┴──────────────────┤
│ pan: contributors (dl)                           │
├──────────────────────────────────────────────────┤
│ ftr                                              │
└──────────────────────────────────────────────────┘
```

| section | markup | notes |
|---|---|---|
| three columns | `.grid--3` each with `.rubric` and `.index-list` | title + page number only, no section column |
| contributors | `.panel` with a `.dl` | names and roles, no headshots |
| colophon | `.panel` or bare `.dl` | faces, paper, run |

```html
<section class="container section-sm">
  <h1 class="t-h2">contents</h1>
  <div class="grid grid--3" style="margin-top:var(--sp-6)">
    <section>
      <p class="rubric">Features</p>
      <ul class="index-list" role="list">
        <li class="index-row"><a class="index-row__title" href="feature-steelworks.html">The co-op that saved the steelworks</a><span class="index-row__meta index-row__meta--num">14</span></li>
        <li class="index-row"><a class="index-row__title" href="feature-nightbus.html">Six hours on the night bus</a><span class="index-row__meta index-row__meta--num">22</span></li>
      </ul>
    </section>
    <section>
      <p class="rubric">Reviews</p>
      <ul class="index-list" role="list">
        <li class="index-row"><a class="index-row__title" href="review-harbour-canteen.html">Harbour Canteen, reviewed</a><span class="index-row__meta index-row__meta--num">38</span></li>
        <li class="index-row"><a class="index-row__title" href="review-three-books.html">Three books about water</a><span class="index-row__meta index-row__meta--num">42</span></li>
      </ul>
    </section>
    <section>
      <p class="rubric">Opinion</p>
      <ul class="index-list" role="list">
        <li class="index-row"><a class="index-row__title" href="essay-waiting-rooms.html">Waiting rooms I have known</a><span class="index-row__meta index-row__meta--num">30</span></li>
        <li class="index-row"><a class="index-row__title" href="column-post.html">The case for a slower post</a><span class="index-row__meta index-row__meta--num">31</span></li>
      </ul>
    </section>
  </div>
</section>
```

**Script:** none.
**Usual mistake:** a page number hidden on phones. Keep `min-width:4ch` and drop the section column instead.

---

## 3. Feature (long read)

```
┌──────────────────────────────────────────────────┐
│ nav                                              │
│ rh: Feature · Issue 07 · 4 March 2027            │
│ h1 (t-h1, 20ch)                                  │
│ deck (52ch) · byline                             │
├──────────────────────────────────┬───────────────┤
│ well ed-body                     │ rail (sticky) │
│  p (drop cap)                    │  at a glance  │
│  p · p · fig                     │  dl           │
│  pq (column-span all in 2 col)   │  subscribe    │
│  h2 · p · p · facts              │               │
├──────────────────────────────────┴───────────────┤
│ article-foot: credits · tags                     │
│ folio                                            │
│ next story band · footer                         │
└──────────────────────────────────────────────────┘
```

| section | markup | notes |
|---|---|---|
| header | `.running-head` then `h1.t-display` or `.t-h1` | one rubric only |
| body | `.spread > .well.ed-body` | measure 66ch, crossheads every 600 words |
| rail | `aside.rail` | `dl` or index list, then subscribe panel, then folio link |
| pull quote | `.pullquote` | once, 34ch, copied exactly |
| facts | `.facts` | three numbers, after the third block |
| foot | `.article-foot`, `.tag-row`, `.folio` | credits, tags, position |
| next | `.panel` or index rows | one story only |

**Script:** reading bar (pattern 4) on pieces over 2,500 words.
**Usual mistake:** the subscribe panel inside the body at 1280; it belongs in the rail.

---

## 4. Interview

```
┌──────────────────────────────────────────────────┐
│ rh: Interview · Amara Nkemelu · 18 Jan 2027      │
│ h1: "we built the roof first…"                   │
│ deck · byline                                    │
├──────────────────────────────────┬───────────────┤
│ well                             │ rail          │
│  qa: q / a / q / a …             │  portrait 4:5 │
│  pq (one)                        │  caption      │
│                                  │  dl: held at… │
├──────────────────────────────────┴───────────────┤
│ credit line: edited for length and clarity       │
│ ftr                                              │
└──────────────────────────────────────────────────┘
```

| section | markup | notes |
|---|---|---|
| header | `.running-head` with rubric "Interview · Name" | date in the head |
| body | `<div class="qa">` with `.qa__q` and `.qa__a` pairs | initials in the margin |
| rail | portrait + caption + `.dl` | held at, length, edited for |
| pull quote | `.pullquote` with `cite` | the answer's speaker |
| credit | `.credit-line` | read-back terms when unusual |

```html
<div class="qa">
  <p class="qa__q"><span class="qa__who">Even</span>You started with the roof. Why the roof?</p>
  <p class="qa__a"><span class="qa__who qa__who--a">AN</span>Because rain is the thing that stops work.</p>
</div>
```

**Script:** none. At 640 the speaker marks stack above each turn via CSS.
**Usual mistake:** a chat layout (bubbles, avatars, timestamps). This is an exchange set in type.

---

## 5. Review

```
┌──────────────────────────────────────────────────┐
│ rh: Restaurant · Harbour Canteen · 21 Feb 2027   │
│ h1 (t-h1) · deck · byline                        │
├──────────────────────────────────────────────────┤
│ pan: Verdict — h2 verdict line + dl 5 criteria   │
├──────────────────────────────────────────────────┤
│ ed-body (4 paragraphs, drop cap)                 │
│ fig (plate) + caption with credit                │
│ facts (3)                                        │
├──────────────────────────────────────────────────┤
│ idx: also reviewed (3 rows)                      │
│ ftr                                              │
└──────────────────────────────────────────────────┘
```

| section | markup | notes |
|---|---|---|
| header | `.running-head` with the kind and the subject | "Restaurant · Harbour Canteen" |
| verdict | `.panel` with `.t-label` and a `.dl` | verdict at the top, in words |
| body | `.ed-body` max-width 70ch | four paragraphs, one crosshead at most |
| figure | `.figure--plate` | one plate, caption with credit |
| related | `.index-list` | three reviews of the same kind |

**Script:** copy-citation button + toast (pattern 7) is the natural addition.
**Usual mistake:** a star row or a numeric score as the only verdict. Words carry the verdict; a score, where a publication uses one, is set in type and explained.

---

## 6. Letters page

```
┌──────────────────────────────────────────────────┐
│ rh: Letters · From Issue 06                      │
│ h1: letters, edited for length and certainty     │
├────────────────────────┬─────────────────────────┤
│ two-col                │  (cols 2 only at 900+)  │
│  letter · letter       │                         │
│  letter · letter       │                         │
├────────────────────────┴─────────────────────────┤
│ pan: write to the editor (62ch)                  │
│ form: email · textarea + count · consent · btn   │
│ ftr                                              │
└──────────────────────────────────────────────────┘
```

| section | markup | notes |
|---|---|---|
| letters | `.two-col` of `<article>` each: h2, `.t-sm`, `.byline` (name · city) | no avatars, no hearts |
| editor's note | `.panel` | how letters are chosen, the word limit, deadline |
| form | `.field` ×2, `.check`, `.btn--primary` | word count announced |

**Script:** word count (pattern 11).
**Usual mistake:** a `.two-col` that splits a letter across columns; each letter is its own `<article>` with `break-inside:avoid`.

---

## 7. Obituary

```
┌──────────────────────────────────────────────────┐
│ nav                                              │
│ rh: Obituary · 8 February 2027                   │
│ h1: Lena Marsh, baker, 1942 to 2027              │
│ deck (one plain sentence)                        │
├──────────────────────────────────────────────────┤
│ ed-body, max 64ch, centred on the page           │
│  p (drop cap) · p · p · p                        │
├──────────────────────────────────────────────────┤
│ facts (3)                                        │
│ t-xs: donations / service details                │
│ ftr                                              │
└──────────────────────────────────────────────────┘
```

| section | markup | notes |
|---|---|---|
| header | `.running-head` rubric "Obituary" | |
| h1 | name, trade, dates | no clever headline |
| deck | one plain sentence about the life | not about the death |
| body | `.ed-body`, `max-width:64ch;margin-inline:auto` | full name and dates in the first sentence |
| facts | three numbers from the life | 51 years, 4am, 3 apprentices |
| note | `.t-xs .t-muted` | donations or service details |

**Script:** none.
**Usual mistake:** a portrait as the lead and the biography in the caption. The obituary reads as text first.

---

## 8. Data essay

```
┌──────────────────────────────────────────────────┐
│ rh: Data essay · Figures from 14 clinics         │
│ h1 · deck (the finding) · byline                 │
├──────────────────────────────────┬───────────────┤
│ well ed-body                     │ rail          │
│  p · fig 1 (chart) + caption     │  Method box   │
│  p · p · fig 2 (table)           │  80 words +   │
│  pq                              │  link         │
│  p · facts                       │               │
├──────────────────────────────────┴───────────────┤
│ source list (ol, Inter 13px)                     │
│ ftr                                              │
└──────────────────────────────────────────────────┘
```

| section | markup | notes |
|---|---|---|
| header | rubric "Data essay", issue line "Figures from …" | |
| figure | `.figure` with inline SVG, `<title>`, caption with `figure__num`, takeaway and source | never a PNG |
| method | `.panel` in the rail, 80 words | link to the method page |
| source list | `<ul class="source-list">` | three lines, each a real source |
| table figure | `.table--compact` inside `.figure__frame` | numbered like a chart |

**Script:** sortable table (pattern 13) if the table is interactive; footnote popover (pattern 5) if numbers need notes.
**Usual mistake:** the chart inside the body one column wide with a caption that only says "Figure 1".

---

## 9. Column

```
┌──────────────────────────────────────────────────┐
│ nav                                              │
│ rh: Column · Hana Suh · 14 March 2027            │
│ h1: the case for a slower post                   │
│ byline (name · 6 min)                            │
├──────────────────────────────────────────────────┤
│ ed-body, max 62ch, centred                       │
│  p (raised cap, not a drop cap)                  │
│  p · p · p · p                                   │
├──────────────────────────────────────────────────┤
│ article-foot: bio (2 sentences) + tag row        │
│ ftr                                              │
└──────────────────────────────────────────────────┘
```

| section | markup | notes |
|---|---|---|
| header | rubric "Column · Writer" | the writer's name in the rubric |
| body | `.ed-body`, 62ch | `.raised-cap` on the first paragraph, no pull quote |
| foot | bio + tags | a small portrait 36px optional |

**Script:** none.
**Usual mistake:** a pull quote in a column. Columns are too short for one; the pull quote is the feature's furniture.

---

## 10. Author page

```
┌──────────────────────────────────────────────────┐
│ nav                                              │
│ rh: Contributors                                 │
│ row: avatar 48 · name · role · one sentence      │
├──────────────────────────────────────────────────┤
│ rubric: pieces by this writer                    │
│ idx (8 rows) with section + date                 │
├──────────────────────────────────────────────────┤
│ ftr                                              │
└──────────────────────────────────────────────────┘
```

| section | markup | notes |
|---|---|---|
| header | `.row-between` with `.avatar--lg` (initials), h1 at `--fs-h2`, role, one sentence | no large headshot |
| list | `.index-list` of the writer's pieces | title, section, date |
| contact | `.panel` with an email | only where the writer agrees |

```html
<header class="container section-sm">
  <div class="row-between" style="align-items:flex-start">
    <div style="display:flex;gap:var(--sp-4);align-items:flex-start">
      <span class="avatar avatar--lg" aria-hidden="true">RS</span>
      <div>
        <h1 class="t-h2">Ravi Sen</h1>
        <p class="t-sm t-fg2" style="margin-top:var(--sp-2);max-width:52ch">Writes about work and industry. He lives in Sunderland and has filed 19 pieces for Even since 2024.</p>
      </div>
    </div>
  </div>
</header>
```

**Script:** none.
**Usual mistake:** an author page with no list of their work. The bio is the caption; the list is the page.

---

## 11. Archive index

```
┌──────────────────────────────────────────────────┐
│ nav                                              │
│ h1: the archive · lede                           │
│ row: search (300px) · count (role=status)        │
├──────────────────────────────────────────────────┤
│ grid--3: 6 issue panels                          │
│  rubric · h2 · 2 sentences · counts · btn        │
├──────────────────────────────────────────────────┤
│ empty state (hidden until needed)                │
│ ftr                                              │
└──────────────────────────────────────────────────┘
```

| section | markup | notes |
|---|---|---|
| header | h1, lede, `.search` with `.sr-only` label | filter input has an id |
| count | `role="status"` paragraph | the only status on the page |
| grid | `.grid--3` of `.panel` cards | rubric issue number, h2 season, two sentences, counts, button |
| empty | `.empty[hidden]` with a reset button | says when something changes |

**Script:** archive filter (pattern 6); optionally chips (pattern 17).
**Usual mistake:** cover thumbnails above the fold. Three lines of description serve the reader better.

---

## 12. Subscription page

```
┌──────────────────────────────────────────────────┐
│ nav                                              │
│ rubric: Subscribe                                │
│ h1 (display) · lede                              │
│ btn-row: primary · secondary                     │
├──────────────────────────────────────────────────┤
│ pricing: 3 plans, one featured                   │
├──────────────────────────────────────────────────┤
│ grid--2: what the money does (dl) · sample issue │
├──────────────────────────────────────────────────┤
│ acc: FAQ 6 questions                             │
├──────────────────────────────────────────────────┤
│ pan: gift · note on postage                      │
│ ftr                                              │
└──────────────────────────────────────────────────┘
```

| section | markup | notes |
|---|---|---|
| opener | rubric, h1, lede 44ch, two buttons | one primary above the fold |
| plans | `.pricing` with three `.plan`, one `--featured` | price, three or four lines, one button each |
| money | `.panel` with a `.dl` | where £36 goes, with numbers |
| FAQ | `details.acc` ×6 | real questions |
| gift | `.panel` max 56ch | two sentences |
| postage | `.t-sm .t-fg2` | honest numbers |

**Script:** none required; a plan switcher can be a `<select>` with pattern 12.
**Usual mistake:** the featured plan visually shouting (crimson background, badge). The featured plan is a 2px border and a primary button.

---

## Checklist for any of the twelve

| check | pass |
|---|---|
| exactly one h1 | yes |
| rubric above the headline, not inside it | yes |
| deck adds a fact | yes |
| the page's primary action is the only `.btn--primary` | yes |
| index rows for lists, panels for asides, cards only for parallel items | yes |
| no section longer than three screens without a heading | yes |
| every figure captioned with a takeaway and a source | yes |
| every script degrades: the page works with JS off | yes |
| 320 / 390 / 768 / 1280 all pass the overflow check | yes |
| validator and contrast scripts exit 0 | yes |
| footer carries three columns and a dated legal line | yes |
