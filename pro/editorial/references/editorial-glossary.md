# Editorial glossary · the vocabulary of the style

Every term used across this skill's files, defined in one place, alphabetically. Each entry says what the term means in this style and, where it matters, the class or token that implements it.

Use it when a brief, a colleague or a critique uses a printing word you have not met. The vocabulary is the same one a magazine art desk uses, adapted to the web.

---

## A

**Above the fold.** The part of the page a reader sees before scrolling. In this style it holds the nav, the headline block and at most one fact. Nothing else: no subscribe panel, no related list, no statistics strip.

**Accent.** The single crimson (`--accent`) used under five percent of a viewport. It marks rubrics, links, the current state and one primary action. Anything else is not an accent.

**Accent budget.** The rule that one viewport holds at most one crimson element competing for attention: a rubric, a link, or a button — plus the brand's full stop. More than one and the eye has no destination.

**Accordion.** A native `<details class="acc">` with a plus marker on the right that becomes an en dash when open. No script, no panel fill.

**Alert.** An in-flow message `.alert`, with `--ok`, `--warn` or `--danger` variants. Never floats, never a toast, never a dialog.

**Archive.** The publication's memory: issues and their contents, grouped by year, searchable in place, every printed URL kept alive.

**Article foot.** The furniture below the last paragraph: credits, bio, tags. `.article-foot`.

**Aspect ratio.** The proportion of a photograph. This style uses 3:2 plates, 4:5 portraits, 1:1 details and 16:9 social cards only.

**Avatar.** A 28 to 48px circle with initials, for bylines and author lists. Never a large headshot, never on a letters page.

---

## B

**Baseline.** The line text sits on. The web approximates print's baseline grid with a 4px spacing scale and a 1.6 line-height on body copy.

**Banner.** The one announcement strip `.banner` — ink on paper, never crimson. Used for open calls and submission deadlines.

**Bar (department bar).** `.nav`: the bar of departments under a nameplate or a running head. Five to seven links and one primary button.

**Bio.** Two sentences at the foot of an article about the writer. No avatar larger than 36px, no social handles.

**Body copy.** Source Serif 4 at `--fs-body` (1.125rem), line-height 1.6, measure 58 to 68ch, flush left, ragged right.

**Byline.** `.byline`: Inter 600 12px uppercase, tracked .12em, muted. Name, place and read time, separated by a middle dot.

**Breakpoint.** One of four literal widths in media queries: 640px, 720px, 900px, 1200px. No others exist in this style.

---

## C

**Caption.** The sentence under a figure: subject, verb, place, date, credit; `--fs-xs`, muted, max 62ch, below the figure.

**Card.** `.card` for genuinely parallel items. Paper-2 fill, 1px `--line` border, 2px radius, no shadow. Used sparingly — index rows and panels do most of the work.

**Check (checkbox).** `.check`: an 18px box with a 44px hit area, label text to the right, optional hint underneath.

**Chip.** A plain bordered button used for filters, with `aria-pressed` and an accent underline when active. Not a pill.

**Colophon.** The print-style note about typefaces, paper and print run, set as a `.dl` on an about page or issue back.

**Column measure.** The number of characters per line in a column. 58 to 68ch in the well, 34 to 40ch in `.two-col`, 24 to 30ch in `.cols-3` (short items only).

**Container.** `.container`: the single max-width wrapper (75rem), 24px gutters (16px on phones). Never nested.

**Correction.** A permanent, dated notice appended to a corrected piece: `.alert[role=note]`, stating both versions. Never a silent edit.

**Cover story.** The lead piece of an issue; the only story that may carry `--fs-display`.

**Credits.** The `dl` or line at the foot of an article naming reporter, photographer, fact-checker and funder.

**Crosshead.** An `<h2>` inside `.ed-body`: Playfair 700 at 1.5rem, ruled above with 1px `--line`, 500 to 700 words apart, no full stop.

---

## D

**Dark mode.** Not present. A print style has one paper; there is no `prefers-color-scheme: dark` block and no theme switch.

**Data essay.** A piece whose argument is made of numbers: prose between figures, a method box in the rail, a source list at the foot.

**Dateline.** The place and date line of a report. On the web it lives in the running head as the left or middle slot.

**Deck.** `.deck`: Source Serif italic 1.25rem, `--fg-2`, max 52ch. The second sentence of information; adds a fact the headline lacks.

**Department.** A section of the publication (Features, Reviews, Letters). Named in the department bar and in the rubric.

**Display type.** Playfair Display at 700 or 900. Headlines, pull quotes, figures, stat values. Never body copy.

**Divider.** A rule between blocks. Three kinds: hairline (`--line`), strong (`--line-2`), accent (`--accent`, 2px, current state only).

**Drag.** The visual weight of a serif page: hairlines, tonal panels and type size. No shadows, no gradients, no elevation.

**Drop cap.** `::first-letter` in Playfair 900 at 3.9em with .78 line-height: three lines tall, ink, once per article, only on a paragraph that begins with a letter.

---

## E

**End card.** The closing block after a long read: one primary action (the next piece) and one quiet one (the letter).

**Epigraph.** `figure.epigraph`: a quoted line under an essay's headline, italic, 48ch, 2px accent rule on the left.

**Eyebrow.** `.eyebrow` is `display:none` in this style. The rubric does that job.

---

## F

**Fact / facts strip.** `.facts > .fact`: three numbers with labels that say what is counted. Playfair 900, tabular figures, after the third block.

**Field.** `.field`: a label above, the control, a hint, an error below. Never a placeholder-only input.

**Folio.** `.folio`: the position line at the foot of a print-derived layout — publication and issue · page of total · link.

**Furniture.** Everything that is not the article: nameplate, bar, running head, deck, byline, credits, folio, colophon.

---

## G

**Gutter.** The 24px grid gap and the container padding. 16px on phones.

**Grid.** `.grid`: twelve columns of `minmax(0,1fr)` with a 24px gap. `.grid--2/3/4` and `.grid--auto` are the sanctioned alternatives.

---

## H

**Hairline.** A 1px rule in `--line`. Separates list rows, table rows, card edges and accordions.

**Headline.** The `<h1>` of a page or the `<h2>` of a section. Playfair, `text-wrap:balance`, measure 14 to 24ch, sentence or lower case.

**Hint.** `.field__hint`: Inter 13px muted, under a field, explaining what the field is for.

**Hover.** A colour, border or underline change only. No lift above 2px, no shadow, no scale above 1.02.

---

## I

**Index list / index row.** `.index-list > .index-row`: a contents-style list with a serif title, Inter meta and a fixed-width page column. Replaces cards for lists.

**Inline SVG.** Charts, plans and illustrations are drawn in the page as `<svg>` with `viewBox`, `role="img"`, `<title>`, `currentColor` and at most one accent fill.

**Issue.** One edition of a publication: number, season, date, page count, contents. The unit the flatplan plans and the archive lists.

---

## J

**Journal (format).** A print format with numbered sections, a received/accepted/published line and a 72ch measure. The one place a measure longer than 70ch is allowed.

---

## K

**Kicker.** A sentence-case crimson line above a series headline. Never together with a rubric on the same piece.

**Kill.** The editorial verb for cutting a piece from an issue. A killed accepted piece is still paid, at the rate agreed in the brief.

---

## L

**Label.** `.t-label`: Inter 12px, uppercase, tracked .14em, muted. For metadata and headings inside cards. Never for headlines or buttons.

**Landmark.** `header`, `nav`, `main`, `aside`, `footer`. Every page has exactly one `main`, and every `nav` has an `aria-label` when there is more than one.

**Lead (lead story).** The first story on a front page, given twice the width of its neighbours.

**Letters page.** The readers' section: short signed letters in `.two-col`, an editor's note and a submission form with a word count.

**Link.** `.t-link` or a plain `<a>`: crimson, underlined 1px at .18em offset; hover thickens to 2px. Never colour alone.

---

## M

**Masthead.** `.masthead`: the nameplate block — name in Playfair 900, the issue line in Inter 11px, a 3px rule and a 1px hairline beneath.

**Measure.** The width of a line of text. See column measure. Measured in `ch`.

**Meta.** Small Inter text carrying department, date or read time. Muted; 11 to 13px; uppercase when tracked.

**Motion budget.** 100ms press, 150ms state, 450ms enter; no bounce, no lift above 2px, no parallax, no scroll reveals on text.

**Muted.** `--muted` (#66615a): captions, bylines, meta, table headers, hints. 5.6:1 on paper, 4.9:1 on panels — not for 12px text on a panel.

---

## N

**Nameplate.** The publication's name set as display type at the top of an issue front. See masthead.

**Newspaper (format).** A print format with narrow columns, a dateline and dense furniture. On the web: 12-column lead grid, three-up index rows, ruled secondaries.

**Notes / endnotes.** `.notes`: a numbered list at the foot of a research piece, Inter 12px, with back-links and superscript references.

**Numeric column.** A table column using `.num`: right aligned, tabular, mono at .92em. One format per column from top to bottom.

---

## O

**Obituary.** A short biography with a hook: name, trade and dates in the headline, a plain deck about the life, three facts.

**Orphan.** A single word left alone on a paragraph's last line. Prevented with `text-wrap:pretty`, then by rewriting the sentence.

**Overview (at a glance).** The rail `dl` on a feature: four or five rows of place, dates, counts. The reader's summary before the first paragraph.

---

## P

**Panel.** `.panel`: a tonal block on `--bg-2` with a 1px `--line` border. Asides, verdicts, method boxes, subscribe blocks. Not a card, no shadow.

**Parallax.** Banned. Photographs are plates; they do not move at scroll speed.

**Photo plate.** The lead photograph of a feature: 3:2, full well width, ruled top and bottom, caption with credit.

**Pull quote.** `.pullquote`: Playfair italic 700 at 1.75rem, rules above and below, 34ch, one per long article, copied exactly from the body.

**Print to web.** The practice of translating a physical format (broadsheet, tabloid, journal, zine) without imitating its artefacts.

---

## Q

**Quarterly.** A publication on a four-issue-a-year cycle: 96 pages, flat-packed, £36 a year in this skill's examples.

**Quote (block quote).** A blockquote inside `.ed-body`: Source Serif italic, 2px left rule, `--fg-2`. Distinct from a pull quote.

---

## R

**Radii.** 0 or 2px, on every control, panel, card and badge. Never above 2px.

**Rail.** `.rail`: the 4-column sidebar of a spread, separated by a 1px strong rule, 24px of padding. Sticky contents, facts, method, subscribe.

**Reduced motion.** `prefers-reduced-motion`. Every animation sits inside `no-preference`, or is switched off by the global reduce guard in `tokens.css`.

**Review.** A piece with a verdict. Verdict at the top in words; a rating, where used, set in type, never glyphs.

**Rubric.** `.rubric`: Inter 600 12px uppercase, tracked .14em, crimson. Names the department above a headline. One per page.

**Running head.** The line above an article: rubric, issue or place, date; 1px strong rule beneath.

---

## S

**Scale (type).** `--fs-display`, `--fs-h1`, `--fs-h2`, `--fs-h3`, `--fs-lede`, `--fs-body`, `--fs-sm`, `--fs-xs`, `--fs-label`. No size outside the scale except a clamp on a front page.

**Section.** `.section`: vertical rhythm of 96px desktop and 56px phone, with `.section--rule` and `.section--band` variants.

**Serif voice.** Source Serif 4 for body, Playfair for display. Sans (Inter) is utility only.

**Shadow.** None. Separation is rules and tonal panels. `box-shadow` is banned and the validator flags it.

**Skeleton.** `.skeleton`: a tonal block that pulses at most three times while data loads. After 8 seconds it is replaced by an alert, never left pulsing.

**Skip link.** `.skip-link`: the first focusable element on every page, visible on focus, targeting `#main`.

**Spread.** `.spread`: the 8/4 grid of well and rail, with a 1px strong divider. Collapses to one column at 900px.

**Standfirst.** An italic opening sentence under an essay's headline, 50 words at most. Used instead of a deck.

**Strong rule.** A 1px line in `--line-2` (ink) or a 2px top border. Opens sections and divides the well from the rail.

**Sub-editor.** The role that writes headlines, decks and captions and runs the copy edit and fact-check.

**Superscript.** `<sup><a>` for note references, 0.7em, line-height 0, immediately after the word, with `aria-label="Note n"`.

---

## T

**Table.** `.table` inside `.table-wrap`, with a `<caption>`, `scope` on every header cell and `.num` on numeric columns. No zebra stripes.

**Tablet (width).** 768px. The awkward middle: 640 rules have expired, 900 rules have not.

**Tabloid (format).** A print format with a big headline and one plate: `--fs-display` at 900, one hero image, a short deck.

**Tonal panel.** `--bg-2`. The only way this style makes a block feel separate besides a rule.

**Tracking.** Letter spacing. Negative above 32px (`-.015em`), zero at body, positive for uppercase labels (`.14em`).

**Toast.** `.toast`: the result of a user action, `role="status"`, auto-dismiss at five seconds, closable, never an error that needs action.

---

## U

**Underline.** Links are underlined 1px at .18em offset, thickening to 2px on hover. Never colour alone.

**Utilities.** Token-only helpers (`.mt-4`, `.t-muted`, `.measure`, `.grid-2`). They exist to avoid inline styles, not to invent a second system.

---

## V

**Validator.** `scripts/validate.mjs`: scans HTML/CSS/JS for banned patterns, raw hex outside the palette and accessibility basics. Exit code 0 is a requirement.

**Verdict.** The one-sentence judgement at the top of a review, in a `.panel` with a `dl` of criteria.

**Viewport.** The visible area. Accent budget, first-screen content and breakpoints are all judged against it.

---

## W

**Well.** `.well`: the 8-column main column of a spread, 32px padding to the rail. Holds the body, figures and the pull quote.

**Widow.** A short last line (usually one word). Same treatment as an orphan: avoid in CSS, fix in the copy.

**Word budget.** The agreed length for a section: front of book 80 to 200, review 400 to 1,100, feature 1,800 to 5,000. Overruns are cut.

---

## Z

**Zine (format).** A print format with an asymmetric grid and slip panels. On the web: 7/5 spread, off-centre headings, no rotation, no tilt, radius 0.

**Z-index scale.** `--z-base 0`, `--z-raised 1`, `--z-sticky 20`, `--z-nav 40`, `--z-dropdown 50`, `--z-dialog 60`, `--z-toast 70`. No ad-hoc `z-index: 9999`.

---

## The glossary as a checklist

| term | implemented by | where it is defined |
|---|---|---|
| accent, accent budget | `--accent`, `--accent-fg` | `tokens.css`, `colours.md` |
| breakpoints | 640 / 720 / 900 / 1200 | `responsive-atlas.md` |
| byline, deck, rubric, folio, pullquote, masthead | signature classes | `components.css` |
| container, grid, spread, well, rail | layout primitives | `tokens.css`, `playbook-a.md` |
| drop cap | `.dropcap`, `.ed-body p:first-of-type::first-letter` | `typography-atlas.md` |
| facts strip | `.facts > .fact` | `components.css` |
| index list | `.index-list > .index-row` | `playbook-a.md` |
| measure | `ch` units, `.measure` | `typography-atlas.md` |
| motion budget | `--dur-*`, `--ease-*` | `motion-atlas.md` |
| notes | `.notes` | `playbook-b.md` |
| panel | `.panel` | `components.css` |
| reduced motion | `prefers-reduced-motion` | `motion-atlas.md` |
| table | `.table`, `.table-wrap`, `.num` | `tables-atlas.md` |
| toast, alert, dialog | `.toast`, `.alert`, `dialog.dialog` | `forms-atlas.md`, `scripts-advanced.md` |
| validator | `scripts/validate.mjs` | `checklist.md` |

---

## Appendix · fifty rules in one place

The whole style, as rules with the file that owns each one. Print it; it fits on two sides.

| # | rule | owner file |
|---|---|---|
| 1 | newsprint `#f7f4ee` and ink `#111111` are the whole world | `tokens.css` |
| 2 | no dark mode; a print style has one paper | `rules.md` |
| 3 | radius 0 or 2px, on every control, panel and badge | `tokens.css` |
| 4 | no shadow, no gradient, no glass; depth is rules and tonal panels | `rules.md` |
| 5 | one crimson accent under five percent of the viewport | `colours.md` |
| 6 | crimson is never used for body copy | `colours.md` |
| 7 | `--muted` on `--bg-2` is not for 12px text | `accessibility-atlas.md` |
| 8 | semantic tokens only; no raw hex in a page | `tokens-atlas.md` |
| 9 | no pure black; ink is `#111111` | `rules.md` |
| 10 | Playfair for display, Source Serif for body, Inter for labels | `typography-atlas.md` |
| 11 | headlines and body paragraphs are never set in Inter | `typography-atlas.md` |
| 12 | measure 58 to 68ch in the well | `typography-atlas.md` |
| 13 | flush left, ragged right, never justified | `rules.md` |
| 14 | hyphenation only in `.two-col` and under 640px | `typography-atlas.md` |
| 15 | one drop cap per article, three lines, on a letter | `playbook-b.md` |
| 16 | the drop cap is `::first-letter`, never a span | `accessibility-atlas.md` |
| 17 | one label above a heading: rubric or kicker, never both | `furniture-atlas.md` |
| 18 | the deck adds a fact the headline did not have | `copy-atlas.md` |
| 19 | headlines are declarative; no questions, no exclamation marks | `copy-atlas.md` |
| 20 | the byline names a person, a place and a read time where relevant | `furniture-atlas.md` |
| 21 | 12-column grid, 24px gutter, 75rem container, 96px sections | `playbook-a.md` |
| 22 | `.spread` is 8 columns well and 4 columns rail, ruled 1px strong | `playbook-a.md` |
| 23 | the rail never starts above the byline | `playbook-a.md` |
| 24 | one container per landmark; never nested | `critique-library.md` |
| 25 | the well carries the argument; the rail is an aside | `playbook-a.md` |
| 26 | `.two-col` is for prose; `.cols-3` is for short items only | `playbook-a.md` |
| 27 | a pull quote is copied exactly, under 24 words, once per long piece | `playbook-c.md` |
| 28 | a pull quote never appears in a review or a column | `playbook-c.md` |
| 29 | every figure has a number, a takeaway caption and a source | `data-viz.md` |
| 30 | charts use `currentColor`; one accent series; no gridlines | `data-viz.md` |
| 31 | every image has `alt`, `width`, `height`, and a credit in the caption | `photo-atlas.md` |
| 32 | photographs are documentary; no stock, no handshakes, no posed groups | `photo-atlas.md` |
| 33 | illustration is line drawing: one stroke weight, one accent fill | `photo-atlas.md` |
| 34 | index rows for lists, panels for asides, cards only for parallel items | `critique-library.md` |
| 35 | tables live in `.table-wrap`; numeric columns use `.num` | `tables-atlas.md` |
| 36 | every table has a caption, a source, and one format per column | `tables-atlas.md` |
| 37 | status is a word plus a dot; colour is never the only signal | `tables-atlas.md` |
| 38 | every input has a label above it; no placeholder-only fields | `forms-atlas.md` |
| 39 | errors say what to do, wired with `aria-invalid` and `aria-describedby` | `forms-atlas.md` |
| 40 | one primary action per view | `rules.md` |
| 41 | dialogs are `<dialog>`; focus returns to the opener | `scripts-advanced.md` |
| 42 | toasts are for results of actions; errors are alerts in the flow | `microcopy-atlas.md` |
| 43 | motion: 100 / 150 / 450ms, 2px at most, nothing bounces | `motion-atlas.md` |
| 44 | every animation inside `prefers-reduced-motion: no-preference` | `motion-atlas.md` |
| 45 | breakpoints are 640, 720, 900, 1200 and nothing else | `responsive-atlas.md` |
| 46 | no horizontal scroll at 320, 390, 768 or 1280 | `responsive-atlas.md` |
| 47 | the validator and the contrast script both exit 0 | `checklist.md` |
| 48 | corrections are appended, dated and logged, never silent | `newsroom-atlas.md` |
| 49 | one correction field, one fact-check sheet, one publishing contract | `newsroom-atlas.md` |
| 50 | ship only a page you have screenshotted at four widths | `checklist.md` |

### The rules that catch the other fifty

Three sentences cover everything above them:

- **If a value is not in the tokens, the answer is not a new value — it is a different component.**
- **If a page feels loud, count the crimson elements; there should be one.**
- **If a reader cannot finish the sentence, the measure is wrong; if they cannot find the point, the furniture is.**
