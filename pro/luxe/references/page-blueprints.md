# Page blueprints · eighteen wireframes with their section budgets

> Part of the luxe skill. Each blueprint is a wireframe in text, the sections in their order, the one action,
> and the lines of copy allowed. `references/pages.md` is the summary; this is the drawing.
> Widths in the wireframes are the 12-column spans at 1280. `▁` is ground, `═` a hairline, `▓` a tonal band,
> `█` the green band.

## Contents

| # | page | the one action |
|---|---|---|
| 1 · landing | the product or house | 1 primary |
| 2 · collection index | a list of pieces | Arrange a viewing |
| 3 · the piece | one object | Ask about this piece |
| 4 · hospitality index | a house | Ask about a night |
| 5 · rooms | the rooms | Enquire |
| 6 · visit and booking | arrival and the form | Send the enquiry |
| 7 · menu | tonight's food | Ask for a seat |
| 8 · reservation | a seat | Send the request |
| 9 · clinic index | a practice | Ask for a consultation |
| 10 · treatments | the treatment table | Ask a question |
| 11 · practitioner | one person | Ask for a consultation |
| 12 · project | one building | Write to the studio |
| 13 · portfolio index | the work | Write to the studio |
| 14 · pricing | three ways in | Choose |
| 15 · enquiry | the form | Send the enquiry |
| 16 · questions | four answers | Write to the house |
| 17 · article | one essay | (none) |
| 18 · lookbook | the plates | (none) |

---

## 1 · landing

```
┌──────────────────────────────────────────────┐
│ nav · brand · five links · one primary 84px  │
├──────────────────────────────────────────────┤
│  ▁▁▁▁▁▁▁▁▁▁▁ luxe-label ▁▁▁▁▁▁▁▁▁▁▁▁▁▁▁▁▁ │
│  ▁▁▁▁▁▁▁▁▁❖ ornament ▁▁▁▁▁▁▁▁▁▁▁▁▁▁▁▁▁▁ │
│  ▁▁▁▁▁▁▁▁ h1 · 3 lines · 16ch ▁▁▁▁▁▁▁▁▁ │  ← the bold moment
│  ▁▁▁▁▁▁ lede · italic · 30rem ▁▁▁▁▁▁▁▁▁ │
│  ▁▁▁▁▁▁ [ one primary ] ▁▁▁▁▁▁▁▁▁▁▁▁▁▁ │
│  ▁▁▁ atelier-grid · 3 numbers ▁▁▁▁▁▁▁▁ │
├──────────────────────────────────────────────┤
│ ═ section-head · label · h2 ═════════════════ │
│  4 │ 4 │ 4   three cards · 01 02 03           │
├──────────────────────────────────────────────┤
│  steps · 3 columns · counter in CSS           │
├──────────────────────────────────────────────┤
│  ▓ card · table · 5 rows · one secondary ▓   │
├──────────────────────────────────────────────┤
│  pricing · 3 plans · one --featured           │
├──────────────────────────────────────────────┤
│  stack 48rem · 4 accordions                   │
├──────────────────────────────────────────────┤
│ █ green-band · label · h2 · lede · button █  │
├──────────────────────────────────────────────┤
│ footer · 3 columns · legal line               │
└──────────────────────────────────────────────┘
```

| order | section | copy budget |
|---|---|---|
| 1 | nav | brand, 5 links, 1 CTA |
| 2 | hero | 1 label, 1 h1, 1 lede |
| 3 | proof | 3 numbers |
| 4 | three cards | 3 × (title, 1 sentence) |
| 5 | steps | 3 × (title, 1 sentence) |
| 6 | the record | 4–5 rows |
| 7 | pricing | 3 plans × 4 items |
| 8 | questions | 4 × 2 sentences |
| 9 | band | 1 label, 1 h2, 1 lede, 1 button |
| 10 | footer | 1 sentence, 3 columns |

Above the fold: label, h1, lede, one button. Nothing else is required.

---

## 2 · collection index

```
nav
crumbs · Collection
luxe-head · label · ornament · h1 · lede · one primary · atelier-grid(3)
═ card · the table · 5 columns · 4 rows ════════
  piece · 2nd line note · metal · time · price · →
5/7 story · copy left · facts right
pricing · 3 plans (the ways in: a piece, bespoke, care)
stack 48rem · 2–4 accordions
█ green-band · viewing █
footer
```

| order | section | budget |
|---|---|---|
| 1 | head | the house, the collection, the count |
| 2 | the table | 4 rows minimum; a piece not there is on the bench |
| 3 | story | 2 paragraphs, 2 facts |
| 4 | plans | 3 ways in |
| 5 | questions | 2 |
| 6 | band | the viewing |

---

## 3 · the piece

```
crumbs · Collection / Rings / The Signet
┌─────────────── 7 ─────────┬───── 5 ─────┐
│ ▓ plate 4:5 ▓            │ luxe-label   │
│ ▓ image ▓                │ h1 (t-h2)    │
│                           │ 1 paragraph  │
│ caption · luxe-label     │ dl · 4 rows  │
│                           │ price · h2   │
│                           │ small text   │
│                           │ [primary] →  │
└───────────────────────────┴──────────────┘
═ section-head · Sizes ══════════════════════
  table · Size · Inside · Circumference · 6 rows
panel · measuring at home · 3 sentences
panel or 5/7 · provenance · dl
█ green-band · viewing █
```

| order | section | budget |
|---|---|---|
| 1 | plate and facts | 4 `.dl` rows |
| 2 | sizes | 3 columns |
| 3 | provenance | 2 paragraphs |
| 4 | band | 1 action |

Above the fold: the plate, the name, the price.

---

## 4 · hospitality index

```
nav · Rooms · Visit · Story · Stay · Questions · [ Ask about a night ]
luxe-head · label · ornament · h1 · lede · [primary] · atelier-grid(3)
═ section-head · The rooms ═══════════════
  room article 5/7 · plate · name · 4 lines · facts(3)
  hairline
  room article 5/7 · plate · name · 4 lines · facts(3)
card · rates table · 2 price columns · tfoot
pricing · 3 ways to stay
stack 48rem · 4 questions
█ green-band · stay █
footer · address, email, hours
```

| order | section | budget |
|---|---|---|
| 1 | head | 3 facts: rooms, year, walking time |
| 2 | rooms | 2–3 articles, never 6 cards |
| 3 | rates | 4 rows, 2 columns |
| 4 | ways to stay | 3 plans |
| 5 | questions | 4 |
| 6 | band | 1 action |

---

## 5 · rooms

```
nav
luxe-head · label · h1 (the rooms, one by one) · lede
═ room article · plate 5 · copy 7 ══════════════
  luxe-label · room one · south corner
  h2 · The river room
  4 lines
  facts · 28m² · 1 double bed · from $190
  small text · two-night minimum
══ hairline ══
  room article · reversed 7 / 5 ═════════════════
card · availability · one week · dots with sr-only words
stack 48rem · 3 questions
█ green-band · ask about a night █
```

| order | section | budget |
|---|---|---|
| 1 | head | one line of lede |
| 2 | rooms | one article per room, alternating 5/7 and 7/5 |
| 3 | availability | one week, a caption explaining the dots |
| 4 | questions | 3 |
| 5 | band | the enquiry |

---

## 6 · visit and booking

```
nav
luxe-head · label · ornament · h1 (the house, the road, the hour) · lede
┌────── 6 ──────┬────────── 6 ──────────┐
│ dl · address  │ panel · if you are late
│   on foot     │ panel · if you drive
│   by car      │
│   by train    │
│   arrival     │
│   departure   │
└───────────────┴───────────────────────┘
═ section-head · Ask about a night ═══════════
  form card · 5 fields · field-row ×2 · submit
  alert ok (hidden) · the confirmation
panel · or write a letter · the postal address
█ green-band · stay █
```

| order | section | budget |
|---|---|---|
| 1 | head | the address in the lede |
| 2 | arrival | 6 `.dl` rows, 2 panels |
| 3 | the form | 5 fields |
| 4 | band | one action |

---

## 7 · menu

```
nav · Menu · Visit · Story · Questions · [ Ask for a seat ]
luxe-head · label (the date) · h2 · lede (italic, 1 line)
alert (in flow) · one table, twelve seats
┌────────────── 640px ──────────────┐
│ table luxe-table · 2 columns      │
│ dish + note · price               │
│ 5–7 rows                          │
└───────────────────────────────────┘
small text · written each afternoon
pricing · 3 plans · three courses / six / wine
text line · a vegetarian menu with 2 days' notice
dl · the wine flight · 4 rows
stack 48rem · 3 questions (allergies, walk-ins, children)
█ green-band · ask for a seat █
```

| order | section | budget |
|---|---|---|
| 1 | head | the date, the sitting |
| 2 | the menu | 5–7 rows, one column |
| 3 | the plans | 3, one featured |
| 4 | wine | 4 rows or nothing |
| 5 | questions | 3 |
| 6 | band | the request |

---

## 8 · reservation

```
nav
luxe-head · label · h1 (ask for a seat) · lede
table · the next three weeks · 5 nights · dots
form card · date · sitting · seats · email · note
  field-row--3 for date, sitting, seats
panel · waitlist · 1 email field + button
alert ok (hidden)
═ dl · the closure table ═══════════════
stack 48rem · 4 questions
█ green-band · the sitting █
```

| order | section | budget |
|---|---|---|
| 1 | availability | 3 rows of dots |
| 2 | the form | 5 fields |
| 3 | waitlist | 1 field |
| 4 | closures | a table |
| 5 | questions | 4 |
| 6 | band | one action |

---

## 9 · clinic index

```
nav · Treatments · The practitioners · Fees · Visit · [ Ask for a consultation ]
luxe-head · label · ornament · h1 (one room, one patient) · lede · [primary] · atelier-grid(3)
═ section-head · What we do ══════════════════
  4 │ 4 │ 4 · treatment cards (no before/after)
card · treatment table · 5 columns · 4 rows
grid 2 · practitioner cards · no headshots
panel · what happens in the room · dl 4 rows
panel · allergies and limits · 2 sentences
stack 48rem · 4 questions
█ green-band · begin █
```

| order | section | budget |
|---|---|---|
| 1 | head | 3 facts: minutes, practitioners, rooms |
| 2 | treatments | a table, 5 columns |
| 3 | practitioners | 2 cards, no faces |
| 4 | the room | 4 lines |
| 5 | limits | 2 sentences |
| 6 | questions | 4 |
| 7 | band | the consultation |

---

## 10 · treatments

```
nav
luxe-head · label · h1 (what we do, and what we do not) · lede · ornament
alert · the safety route
table luxe-table · Treatment · Time · Sessions · Price · Decided by
panel · each row's reason · 1 sentence per row (optional)
panel · the record · a photograph kept in the room
stack 48rem · 3 questions
█ green-band · ask for a consultation █
```

| order | section | budget |
|---|---|---|
| 1 | head | the negative in the lede |
| 2 | the table | 4–6 rows |
| 3 | the record | 1 paragraph |
| 4 | questions | 3 |
| 5 | band | one action |

---

## 11 · practitioner

```
nav
crumbs · The practitioners / Dr Marta Aveline
┌──── 5 ────┬────────── 7 ──────────┐
│ plate 4:5 │ luxe-label · dermatology
│ portrait  │ h2 · Dr Marta Aveline
│           │ 1 paragraph
│           │ dl · registration, qualification, days, languages
│           │ [ Ask for a consultation ]
└───────────┴────────────────────────┘
═ section-head · What she does ════════════
  treatment table · 4 rows (subset)
blockquote · 1 quote, cite with a year
█ green-band · begin █
```

| order | section | budget |
|---|---|---|
| 1 | the person | 1 paragraph, 4 rows |
| 2 | the work | 4 rows |
| 3 | one quote | cite with a date |
| 4 | band | one action |

---

## 12 · project

```
nav
luxe-head · label (project · year) · ornament · h1 · lede
plate 16:9 · wide · caption
═ section-head · The brief ═══════════════
  7 copy / 5 dl (site, area, brief, time, build)
section-head · Materials
  table · Material · Where · Why · 5 rows
grid 2 · two plates · captions
section-head · Drawings
  grid 2 · two svg drawings in currentColor
panel · finish note (optional)
█ green-band · the next house █
```

| order | section | budget |
|---|---|---|
| 1 | head | a date and a place in the label |
| 2 | one wide plate | one caption |
| 3 | the brief | 2 paragraphs, 5 rows |
| 4 | materials | 5 rows |
| 5 | drawings | 2 svg |
| 6 | band | one action |

---

## 13 · portfolio index

```
nav · Work · Studio · Drawings · Questions · [ Write to the studio ]
luxe-head · label · h1 (four houses a year) · lede
═ card · table · Project · Type · Place · Year · → ══
  4–8 rows · the note under the name is the one move
atelier-grid · 3 numbers · years or houses
section-head · Selected plates
  grid 3 · six plates · captions name the place
stack 48rem · 3 questions
█ green-band · write to the studio █
```

| order | section | budget |
|---|---|---|
| 1 | head | the limit, stated |
| 2 | the index | 4–8 rows, year descending |
| 3 | three numbers | years, houses, built |
| 4 | six plates | captions only |
| 5 | questions | 3 |
| 6 | band | the letter |

---

## 14 · pricing

```
nav
luxe-head · label · ornament · h1 · lede (the promise, 1 line)
pricing · 3 plans · one --featured · 4 items each
text line · what every fee excludes
═ card · comparison table · 4 rows ════════
panel · the fee basis · how a quote is made
stack 48rem · 4 questions (two about price, two not)
█ green-band · begin █
```

| order | section | budget |
|---|---|---|
| 1 | head | the promise in one line |
| 2 | plans | 3 × 4 items |
| 3 | one line | VAT, travel, or the unit |
| 4 | comparison | 4 rows, no ticks |
| 5 | questions | 4, two about price |
| 6 | band | one action |

---

## 15 · enquiry

```
nav
luxe-head · label · h1 (write to the house) · lede
┌────── 5 ──────┬───────── 7 ──────────┐
│ dl · address  │ form card · 5 fields  │
│   email       │   field-row ×2         │
│   hours       │   textarea             │
│   post        │   [ Send the enquiry ] │
│               │ alert ok (hidden)      │
└───────────────┴────────────────────────┘
alert · the safety route or the 22:00 rule (one)
stack 48rem · 3 questions
footer
```

| order | section | budget |
|---|---|---|
| 1 | head | one action named |
| 2 | details and form | 5 fields |
| 3 | one alert | at most |
| 4 | questions | 3 |

---

## 16 · questions

```
nav
luxe-head · label · ornament · h1 (before you come) · lede
stack 48rem · 4 accordions
  each: summary is a question; body is 2 sentences
panel · still unsure? · one sentence + one link
dl · the house rules · 6 rows
█ green-band · write to the house █
```

| order | section | budget |
|---|---|---|
| 1 | head | the page's subject |
| 2 | questions | 4, no more |
| 3 | the panel | one way to ask |
| 4 | rules | 6 rows |
| 5 | band | the letter |

---

## 17 · article

```
nav
container · luxe-label · ornament · h1 · lede · byline
container · plate 16:9 · caption
measure · body · drop cap on the first paragraph only
blockquote · 1 pull quote · cite with a date
measure · body · 2 more paragraphs
facts · 3 numbers
measure · body · the end, no call to action
footer
```

| order | section | budget |
|---|---|---|
| 1 | head | a date in the label |
| 2 | one plate | the article's only image |
| 3 | body | 65ch, 6–10 paragraphs |
| 4 | quote | one |
| 5 | facts | 3 numbers |
| 6 | end | no band, no action |

---

## 18 · lookbook

```
nav
luxe-head · label · ornament · h1 (twelve plates from one bench) · lede
grid 3 · 3 plates · captions only · gap 18px
grid · 7/5 pair · plate + plate
grid 3 · 3 plates
grid · 5/7 pair · plate + plate
caption sentence · photographed in the workshop
█ green-band · arrange a viewing █
```

| order | section | budget |
|---|---|---|
| 1 | head | the count of plates |
| 2 | plates | 6–12, captions only |
| 3 | one sentence | how they were made |
| 4 | band | one action |

---

## 19 · the binder: how to choose a blueprint

| the brief | the blueprint | the section count |
|---|---|---|
| a product or a service | 1 · landing | 10 |
| a house with rooms | 4 · hospitality index | 6 |
| one object, a price | 3 · the piece | 4 |
| one building or a project | 12 · project | 6 |
| a menu and a booking | 7 · menu + 8 · reservation | 6 + 6 |
| a practice | 9 · clinic index | 7 |
| dates and a form | 15 · enquiry | 4 |
| a fee page | 14 · pricing | 6 |
| an essay | 17 · article | 6 |
| the plates | 18 · lookbook | 4 |

### 19.1 the minimum page

A page with three sections is a legitimate luxe page: a head, a record, a band. When a brief is not sure what it
needs, ship the three-section page rather than the ten-section one.

### 19.2 the maximum page

Ten to twelve sections. Beyond that the page is a catalogue and the visitor is scrolling for a reason they have
forgotten.

### 19.3 the blueprint's single sentence

Write the sentence the page exists to say before choosing a blueprint. If the sentence does not fit the
blueprint's `h1` slot in sixteen characters, the blueprint is wrong.
