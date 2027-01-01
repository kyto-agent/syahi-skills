# Example specs · ten extra demo publications for `examples/extra/`

Ten full HTML pages for demo publications that the existing `examples/` set does not cover. Each spec is complete enough to build from: the publication, the page's job, the sections in order, the markup to use, the working script, and the checks to pass before the page is called done.

**Why this file exists.** The pages themselves are ordinary HTML with a small inline script; they are built by the main agent, since the delegated pass that wrote this atlas could only add text files. Each spec below is the build instruction.

**Shared rules for all ten pages**

| rule | value |
|---|---|
| path | `examples/extra/<slug>.html` |
| stylesheets | `<link rel="stylesheet" href="../../references/tokens.css">` then `components.css` |
| fonts | the same Google Fonts request used in `examples/*.html` |
| document | `<!doctype html>`, `<html lang="en">`, `<meta charset>`, `<meta name="viewport">`, one `<title>` |
| one `<h1>` | the page's headline, above the fold |
| headings | never skip a level; rubrics are `<p class="rubric">`, not headings |
| images | none, or inline SVG with `<title>`; every `<img>` needs `alt` |
| buttons | every `<button>` has `type="button"` or `type="submit"` |
| inputs | every input has an `id` and a `<label for>` (a `.sr-only` label counts) |
| motion | any `animation:` or `transition:` in the inline `<style>` needs a `prefers-reduced-motion` block in the same file |
| banned | `box-shadow` (except `none`), gradients, `backdrop-filter`, `#000`, `text-align:justify`, radii above 2px, dark mode, emoji |
| colours | semantic tokens only; no raw hex in inline styles |
| length | 150 to 250 lines each |
| nav and footer | present on every page, with `.nav`, `.nav__inner`, `.nav__links`, `.nav__cta`, `.nav-mobile`, and `.footer` |
| validate | `node scripts/validate.mjs examples/extra/<slug>.html` exits 0, no errors and no warnings if possible |

**Publications used (all new, none of them overlaps Even, Field Notes, The Civic Archive, The Slow Column, Grain Editions, Quiet Press or Raseed Ledger):**

| # | publication | kind | page |
|---|---|---|---|
| 1 | The Bellwether | city newspaper | front page |
| 2 | The Margins | literary review | essay |
| 3 | The Margins | literary review | letters page |
| 4 | Salt & Heat | food journal | restaurant review |
| 5 | Basalt | science quarterly | research paper |
| 6 | Section & Span | architecture magazine | project feature |
| 7 | The Quad | student paper | issue front with tabs |
| 8 | The Long Wave | climate data publication | archive with filter |
| 9 | Offcuts | design criticism weekly | short critique |
| 10 | Loom | textiles and craft magazine | issue contents with reading list |

---

## 1. `bellwether-front.html` · The Bellwether, city newspaper front page

**Job:** show the front page of an evening paper: a lead story given twice the width, two secondaries with a left rule, a ruled index of today's reports, a weather block with a small data table, and an editor's letter panel.

**Sections in order**

| # | section | markup |
|---|---|---|
| 1 | `.skip-link` | `href="#main"` |
| 2 | `.masthead container` | `<p class="name">The Bellwether</p>` and `.issue` with three spans: "Evening edition · No. 4,182", "Sunderland and the east coast", `<time datetime="2027-04-12">12 April 2027</time> · Free` |
| 3 | `.nav` | brand "The Bellwether<b>.</b>", five links (Today, Reports, Council, Weather, Sport), CTA "£4 a month", `.nav-mobile` details |
| 4 | lead grid | `.grid` with `<h1>` spanning 6 (`grid-column:1 / span 6`), two secondaries spanning 3 each with `border-left:1px solid var(--line)` |
| 5 | facts strip | three `.fact`: 2,100 signatures · 01:10 new last departure · 50 min later |
| 6 | Today's reports | `.index-list` of six rows; each row a title link and a "Council · 4 min" meta in Inter 11px uppercase |
| 7 | Weather | `.grid--2`: prose + four `.t-label` figures (11°, 9°, 9 ft, FF 6) on the left; a `.table--compact .table--ruled` of four days on the right |
| 8 | Three more stories | `.grid--3` of short articles with rubric, h3, one sentence, byline |
| 9 | Editor's note | `.panel` max-width 62ch with rubric "Letter from the editor" |
| 10 | `.footer` | four columns: description, Sections, The paper, Office; `.footer__legal` with "© 2027 The Bellwether · No. 4,182 · Printed in Sunderland" |

**Script (optional, ~25 lines):** none required. If a filter is added, use plain `<a href="#…">` anchors instead of chips to avoid duplicating pattern 17.

**Watch:** the lead h1 is the only h1; the secondaries are h2 at `--fs-h3`; the weather table has a `<caption>` with its source.

---

## 2. `margins-essay.html` · The Margins, literary review essay

**Job:** a 2,000-word essay page: epigraph, drop cap, `.two-col` body, one pull quote that spans both columns, three endnotes, a rail with contents.

**Sections in order**

| # | section | markup |
|---|---|---|
| 1 | `.skip-link`, `.nav` | brand "The Margins"; links Essays, Fiction, Poems, Reviews, Letters; CTA "Subscribe" |
| 2 | running head | rubric "Essay", issue "Vol. 4 · Spring", date `<time datetime="2027-03-20">20 March 2027</time>` |
| 3 | `<h1 class="t-h1">` | "what the census kept" |
| 4 | deck | "A hundred years of household forms, and the questions they chose not to ask." |
| 5 | byline | "Hana Suh · 14 min read" |
| 6 | epigraph | `figure.epigraph` with a blockquote and a figcaption |
| 7 | `.spread` | `.well.ed-body` (6 paragraphs plus 2 `<h2>` crossheads) and `.rail` with sticky `.toc` |
| 8 | pull quote | inside the well or `.two-col`, with `column-span:all`, under 24 words |
| 9 | notes | `.notes` ordered list of three items, each with a back-link to its `<sup>` reference |
| 10 | credits | `.article-foot` with a two-sentence bio and a `.tag-row` |
| 11 | related | three `.index-row` items in a bordered section |
| 12 | `.footer` | three columns plus legal line |

**Markup notes:** the `.ed-body` first paragraph takes the drop cap automatically, so do not add `.dropcap` by hand. The `.two-col` block sits inside the well for the middle three paragraphs; the pull quote inside it carries `style="column-span:all"`. Crossheads are `<h2>` at 1.5rem with a top rule and `max-width:26ch`.

**Script (~35 lines):** the reading bar (pattern 4). Mark the article `data-article`, add `.readbar[data-readbar]` with `[data-readfill]` and `[data-readpct aria-hidden="true"]`, and guard with `if (!bar || !article) return;`.

**Watch:** the notes need matching ids (`n1`, `n1-ref`); the rail `.toc` is `position:sticky` only inside `@media(min-width:901px)`; one h1.

---

## 3. `margins-letters.html` · The Margins, letters page

**Job:** the letters page: a running head, the selection in `.two-col` at 900px+, an editor's note panel, and a letter-submission form with a live word count.

**Sections in order**

| # | section | markup |
|---|---|---|
| 1 | `.skip-link`, `.nav` | `aria-current="page"` on Letters |
| 2 | running head | rubric "Letters", issue "From Vol. 3" |
| 3 | `<h1 class="t-h2">` | "letters, edited for length and certainty" |
| 4 | letters | `.two-col` containing five `<article>` blocks; each: an h2 at `--fs-h3`, a `.t-sm .t-fg2` paragraph, and a `.byline` (name · city) |
| 5 | editor's note | `.panel` max-width 62ch: how letters are chosen, the 150-word limit, the address, the deadline |
| 6 | submission form | `.field` email, `.field` textarea with `maxlength="150"` and a count line, a consent `.check`, and one `.btn--primary` submit |
| 7 | `.footer` | three columns plus legal |

**Script (~30 lines):** the word count (pattern 11): `[data-count-for]` paragraph with `role="status"`, `maxlength` on the textarea, text "0 of 150 words", `is-over` class when exceeded.

**Watch:** in a `.two-col` listing, each letter is its own `<article>` so it does not break mid-letter; the h2 inside `.two-col` that should span both columns must be the direct child of `.two-col`; the form fields need ids, labels and hints; the submit button is the only primary on the page.

---

## 4. `saltandheat-review.html` · Salt & Heat, restaurant review

**Job:** a restaurant review with the verdict panel at the top, a two-line plate figure, and a three-row "also reviewed" list.

**Sections in order**

| # | section | markup |
|---|---|---|
| 1 | `.skip-link`, `.nav` | brand "Salt & Heat", links Reviews, Recipes, Makers, Letters; CTA "£4 a month" |
| 2 | running head | rubric "Restaurant · Harbour Canteen", date `<time datetime="2027-02-21">21 February 2027</time>` |
| 3 | `<h1 class="t-h1">` | "six tables, one pot, no bookings" |
| 4 | deck + byline | "The fish is worth the walk down the hill, and the walk down the hill is not short." · "Marta Oyelaran · Dinner for two, £46" |
| 5 | verdict panel | `.panel` with `.t-label` "Verdict", an h2 at `--fs-h3` holding the one-sentence judgement, and a `.dl` of five rows: Food, Room, Service, Price, Book |
| 6 | body | `.ed-body` (4 paragraphs, one `<h2>` crosshead) with the auto drop cap |
| 7 | figure | `.figure--plate` inline `<svg>` line drawing (fish plate on a table, one accent shape) with `<title>` and a caption carrying the caption + "Illustration: Anneke Voss." |
| 8 | facts | three `.fact`: £23 a head · 6 tables · 0 bookings |
| 9 | also reviewed | `.index-list` of three rows, each a review title and a meta "Books · 5 min" |
| 10 | `.footer` | three columns plus legal |

**Script (~35 lines):** the copy-citation button (pattern 7) with `data-author`, `data-title`, `data-pub`, `data-issue`, `data-date`, `data-url`, a `.toast[data-toast hidden][role=status]` and its close button.

**Watch:** the verdict panel is the only panel; the `.dl` collapses to one column at 900px by itself; no star glyphs, no emoji; the figure lives in the well, not full-bleed.

---

## 5. `basalt-paper.html` · Basalt, science quarterly paper

**Job:** a research paper page: numbered sections, a sticky contents rail, a method box, one inline SVG figure, six endnotes, and a table of results.

**Sections in order**

| # | section | markup |
|---|---|---|
| 1 | `.skip-link`, `.nav` | brand "Basalt", links Papers, Notes, Issues, About; CTA "Vol. 7" |
| 2 | running head | rubric "Research article", issue "Vol. 7, No. 1", date |
| 3 | `<h1 class="t-h1">` | "soil moisture as an early signal of pasture failure" |
| 4 | deck | "A three-season record from twelve hill farms in the Cheviots." |
| 5 | byline | "A. Rutherford, M. Idowu, K. Sato · 22 min read" |
| 6 | `.spread` | `.well.ed-body` (measure 72ch via inline max-width) and `.rail` with `.toc`, a received/accepted/published paragraph, and a method `.panel` |
| 7 | sections | four `<h2>` headed "1. Introduction", "2. Method", "3. Results", "4. Discussion" with ids for the toc |
| 8 | figure | `.figure` with an inline SVG bar chart, `role="img"` and `<title>` stating the trend, plus `<figcaption>` with `figure__num`, takeaway and source |
| 9 | results table | `.table-wrap > table.table.table--ruled.table--compact` with `<caption>` carrying the source, three numeric columns using `.num` |
| 10 | notes | `.notes` with six items, back-links, superscripts wired with `aria-label="Note n"` |
| 11 | `.footer` | three columns plus legal |

**Script (~40 lines):** the footnote popover (pattern 5) with `popover` and a close button, or no script if the page keeps plain anchors. If the popover is omitted, still keep the `aria-label` on the superscript links.

**Watch:** numbered headings must stay `<h2>` inside `.ed-body`; `scroll-margin-top` comes from the global rule; the table's caption goes below by CSS; figure numbers are referenced in the text at least once.

---

## 6. `sectionandspan-project.html` · Section & Span, architecture magazine

**Job:** a project feature: plan drawing, four facts in a `.dl`, two plates with long captions, and the project data in the rail.

**Sections in order**

| # | section | markup |
|---|---|---|
| 1 | `.skip-link`, `.nav` | brand "Section & Span", links Projects, Essays, Drawing, About; CTA "Subscribe" |
| 2 | running head | rubric "Project · Kibera clinic", issue "Issue 12" |
| 3 | `<h1 class="t-h1">` | "the roof came first" |
| 4 | deck | "Six rooms around a courtyard, drawn before the walls were needed." |
| 5 | byline | "Ravi Sen · Photographs by Idris Kamau · 12 min read" |
| 6 | `.spread` | `.well.ed-body` (three paragraphs) and `.rail` with a `.dl`: Architect, Client, Site, Completed, Area, Drawings |
| 7 | plan drawing | `.figure` with an inline `<svg>` line plan: six rectangles around a central courtyard, one accent rect; `role="img"`, `<title>` saying "six rooms around a courtyard, entrance to the north" |
| 8 | second figure | an inline `<svg>` elevation, 480×200, one stroke weight |
| 9 | facts | three `.fact`: 6 rooms · 1 courtyard · 14 months |
| 10 | captions | each figure caption ends "Drawing: Section & Span." |
| 11 | `.footer` | three columns plus legal |

**Script (~25 lines):** optional: `details.menu` close-on-Escape (pattern 9) if an "Actions" menu is added, or no script at all.

**Watch:** the two SVGs share a viewBox width so they align; the `.dl` collapses at 900px automatically; the rail sits beside the well only at 1280.

---

## 7. `thequad-issue.html` · The Quad, student paper front with tabs

**Job:** a student paper front page whose "Latest / Most read / Letters" lists switch with a keyboard-accessible tab set.

**Sections in order**

| # | section | markup |
|---|---|---|
| 1 | `.skip-link`, `.nav` | brand "The Quad", links News, Sport, Opinion, Letters, Archive; CTA "Write for us" |
| 2 | `.masthead` | `<p class="name">The Quad</p>` with issue line: "Issue 14 · Lent term", "The student paper of the University of Sunderland", "Free, every Thursday" |
| 3 | lead | rubric "Investigation", `<h1 class="t-h2">` "the 19 bus that never ran", deck, byline, `.btn-row` with "Read the investigation" and "Write to us" |
| 4 | tabs | `.tabs[role=tablist]` with three `.tab` buttons; three `.tabpanel`s, each containing an `.index-list` of four rows |
| 5 | short items | `.grid--3` of three front-of-book items with rubric, h3, one sentence, page ref |
| 6 | opinion strip | `.two-col` with two 90-word columns, each signed with `.byline` |
| 7 | `.footer` | three columns plus legal |

**Script (~45 lines):** tabs with keyboard (pattern 1): click, ArrowLeft, ArrowRight, Home, End; `tabIndex` roving; panels toggled with `hidden`.

**Watch:** `aria-controls` on each tab must match a panel `id`; panels have `aria-labelledby` and `tabindex="0"`; the first tab has `aria-selected="true"` and the others `tabindex="-1"`; the tab labels are real `<button type="button">`.

---

## 8. `longwave-archive.html` · The Long Wave, archive with a working filter

**Job:** a data publication's archive: a search field that filters issue cards in place, a count line announced through `role="status"`, and an empty state.

**Sections in order**

| # | section | markup |
|---|---|---|
| 1 | `.skip-link`, `.nav` | brand "The Long Wave", links Series, Data, Method, About; CTA "Subscribe" |
| 2 | header | `<h1 class="t-h2">` "the archive", a lede, a `.search` with `.icon`, `.sr-only` label and `input[type=search][data-archive-search]` |
| 3 | count line | `<p class="t-sm t-muted" role="status" data-archive-count>7 issues in the archive</p>` |
| 4 | card grid | `.grid--3` of six `.panel` cards, each `data-keywords` and a rubric, h2 at `--fs-h3`, two sentences, a count line and a `.btn--secondary .btn--sm` link |
| 5 | empty state | `.empty[data-archive-empty hidden]` with heading, one sentence, and a reset `.btn--secondary .btn--sm[data-archive-reset]` |
| 6 | series note | `.panel` with the method link |
| 7 | `.footer` | three columns plus legal |

**Script (~40 lines):** the archive filter (pattern 6): debounce 120ms, case-insensitive match on `data-keywords` plus text content, update the count, toggle `hidden` on cards and on the list, show the empty state when nothing matches, reset button.

**Watch:** the search input has `id` and a `.sr-only` `<label for>`; the count line is the only `role="status"`; empty state hidden by `hidden` attribute (the `[hidden]{display:none!important}` rule in `tokens.css` handles it).

---

## 9. `offcuts-note.html` · Offcuts, design criticism weekly

**Job:** a short critique: one argument, one detail, one pull quote, three footnotes, and a "next week" band.

**Sections in order**

| # | section | markup |
|---|---|---|
| 1 | `.skip-link`, `.nav` | brand "Offcuts", links Notes, Objects, Letters, About; CTA "£3 a month" |
| 2 | running head | rubric "Note · Kerb stones", issue "No. 61", date |
| 3 | `<h1 class="t-h1">` | "the kerb stone is a small piece of municipal design" |
| 4 | deck | "Four inches of granite, cut in 1934, worn into a curve by 90 years of tyres." |
| 5 | byline | "Sam Okafor · 6 min read" |
| 6 | body | `.ed-body` with a single `.two-col` section in the middle, one pull quote, three superscript footnote links |
| 7 | figure | `.figure` with a small inline SVG elevation of a kerb stone and a caption with credit |
| 8 | notes | `.notes` of three items with back-links |
| 9 | next week band | `.panel` with rubric "Next week", h2 at `--fs-h3`, one sentence and a `.btn--secondary .btn--sm` |
| 10 | `.footer` | three columns plus legal |

**Script (~30 lines):** the footnote popover (pattern 5) or the reading bar (pattern 4). If both are omitted, the page is valid HTML with zero script; prefer the popover to show the pattern on a short piece.

**Watch:** the pull quote is copied exactly from the body; one h1; the figure has no number (photographs and drawings do not take figure numbers unless part of a data essay).

---

## 10. `loom-issue.html` · Loom, issue contents with a reading list

**Job:** the contents page of a textiles issue, with a "mark as read" list kept in `localStorage` and a progress bar.

**Sections in order**

| # | section | markup |
|---|---|---|
| 1 | `.skip-link`, `.nav` | brand "Loom", links Issues, Makers, Patterns, Letters; CTA "Subscribe" |
| 2 | `.masthead` | "Loom" with issue line "Issue 09 · Spring 2027", "Textiles, cloth and the people who cut it", "£9 · four issues a year" |
| 3 | contents head | `<h1 class="t-h2">` "issue 09, contents", lede, a `.facts` of three: 96 pages · 11 pieces · 4 makers |
| 4 | contents list | `.index-list` of six rows; each row: title link, section meta, page number, and a `.btn--quiet .btn--sm[data-read-id][aria-pressed=false]` "Mark as read" |
| 5 | progress | `.progress[role=progressbar]` with `data-read-progress` and `data-read-fill`, plus `<p role="status" data-read-count>0 of 6 pieces read</p>` |
| 6 | editor's note | `.panel` with rubric "From the editor" |
| 7 | subscribe band | `.panel` with the plan line and one `.btn--primary` |
| 8 | `.footer` | three columns plus legal |

**Script (~45 lines):** the reading list (pattern 18): read/write `localStorage` inside try/catch, toggle `aria-pressed` and the button label, update the progress bar `aria-valuenow`, width and count.

**Watch:** the progress bar needs `aria-valuemin="0"`, `aria-valuemax="6"`, `aria-valuenow="0"` and an `aria-label`; the buttons are `type="button"`; the count paragraph is the only `role="status"`; the storage key is per issue (`loom:read:issue-09`); nothing here needs a server.

---

## Validation and review, for all ten

```sh
cd /home/user/syahi-skills/pro/editorial
node scripts/validate.mjs examples/extra/bellwether-front.html
# repeat for each of the ten files; every one must print 0 errors
node scripts/contrast.mjs
```

| check | how | pass |
|---|---|---|
| validator | `node scripts/validate.mjs <file>` | 0 errors, 0 warnings |
| contrast | `node scripts/contrast.mjs` | exit code 0 |
| screenshots | 1280, 768, 390, 320 | no horizontal scroll, rail stacked, no clipped button |
| keyboard | tab through the page | every control reachable, focus visible |
| reduced motion | OS setting on, reload | page unchanged, no motion |
| zoom | 200% at 1280 | behaves like 640 |
| print preview | Cmd+P | nav and footer gone, tables not clipped |
| headings | inspect | exactly one h1, no skipped levels |
| labels | inspect | every input has a label; every button has a type |

---

## What each page proves about the style

| page | style parts it demonstrates |
|---|---|
| bellwether-front | masthead, 12-column lead grid, secondary rules, index rows, compact table, editor's panel |
| margins-essay | epigraph, drop cap, two-column body, spanned pull quote, endnotes, sticky contents rail |
| margins-letters | two-column letter listing, panel, form with word count, consent checkbox |
| saltandheat-review | verdict panel, `.dl` in a panel, line-drawing SVG, facts strip, copy-citation toast |
| basalt-paper | numbered crossheads, 72ch measure, method box, chart with title, results table, six notes |
| sectionandspan-project | plan drawing, two plates, project data `dl`, caption discipline |
| thequad-issue | masthead, tab set with roving tabindex, front-of-book grid, opinion strip |
| longwave-archive | search field, filterable panels, status count, empty state with reset |
| offcuts-note | short critique furniture, footnotes, next-week band, reading bar or popover |
| loom-issue | contents index with row actions, progress bar, reading list in localStorage |

Ten pages, ten different publications, ten different scripts. Between them they cover every component in `components.css`, every signature class, and patterns 1, 4, 5, 6, 7, 11, 17 and 18 from `scripts-advanced.md`.
