# Role checklists · who signs off what, in the editorial style

A page in this style passes through six pairs of hands before it ships. Each role signs off a different list, and no role signs off another's. This file gives the list for each: the editor, the sub-editor, the designer, the developer, the accessibility lead and the print buyer.

`checklist.md` is the single-page master list. This atlas splits it by role, for the meeting where six people need to know what they own.

---

## 1. The editor (content, rights, judgement)

| # | check | pass |
|---|---|---|
| 1 | headline argues; the deck adds a fact | yes |
| 2 | the lead of the issue is the piece a reader will talk about | yes |
| 3 | every named person has been contacted or the piece says why not | yes |
| 4 | legal read done for anything involving a living person or a company | yes |
| 5 | fact-check sheet signed, claims checked, quotes checked against the recording | yes |
| 6 | rights for every image: licence recorded with the file | yes |
| 7 | one correction field ready, dated | yes |
| 8 | copy of the publishing contract on file for every contributor | yes |
| 9 | word budget respected or the cut agreed | yes |
| 10 | read time in the byline matches the word count (230 words a minute) | yes |
| 11 | no placeholder names, no invented quotes, no stock praise | yes |
| 12 | the piece answers the question its headline asks | yes |

---

## 2. The sub-editor (copy, furniture, house style)

| # | check | pass |
|---|---|---|
| 1 | headline in the house case (sentence or lower), no full stop unless a sentence | yes |
| 2 | deck 18 to 34 words, adds a fact, never repeats the headline | yes |
| 3 | byline: name, place, read time; no "by" unless house style uses it everywhere | yes |
| 4 | rubric names the department; no second label above the headline | yes |
| 5 | crossheads every 500 to 700 words, no full stops, max 28ch | yes |
| 6 | one pull quote, copied exactly, under 24 words | yes |
| 7 | every caption has a subject and a verb, a credit, and the same credit wording | yes |
| 8 | alt text describes what is visible and why it matters, under 25 words | yes |
| 9 | numbers in one house format (2,100 · 6.2 percent · £36 · 1970 to 1980) | yes |
| 10 | curly quotes and apostrophes in prose; straight in code | yes |
| 11 | em dash for asides, en dash for ranges, ellipsis as one character | yes |
| 12 | tags: three to six, comma separated, no pills | yes |
| 13 | notes numbered in order, wired both ways | yes |
| 14 | correction notice dated and permanent where one is due | yes |

---

## 3. The designer (layout, type, figures)

| # | check | pass |
|---|---|---|
| 1 | four-line plan written before any markup | yes |
| 2 | one container; the grid is 12 columns; the spread is 8/4 | yes |
| 3 | measure 58 to 68ch in the well, 34 to 40ch in two columns | yes |
| 4 | headline measure 14 to 24ch; no one-line wall | yes |
| 5 | display, headline, deck, byline in the order the eye reads them | yes |
| 6 | one drop cap, three lines, on a paragraph that starts with a letter | yes |
| 7 | one pull quote per long piece, breaking the column if in two columns | yes |
| 8 | every figure numbered, captioned with a takeaway, sourced | yes |
| 9 | charts use `currentColor`, one accent series, no gridlines | yes |
| 10 | accent under five percent of the viewport, one competing element | yes |
| 11 | radius 0 to 2px, no shadow, no gradient anywhere | yes |
| 12 | masthead, running head and folio in their fixed slots | yes |
| 13 | section rhythm 96px desktop, 56px phone | yes |
| 14 | index rows 48 to 56px, page column 4ch, tabular | yes |
| 15 | print preview: nav and footer gone, no clipped table or orphan heading | yes |

---

## 4. The developer (markup, tokens, behaviour, performance)

| # | check | pass |
|---|---|---|
| 1 | `<!doctype html>`, `<html lang>`, charset, viewport, one `<title>` | yes |
| 2 | exactly one `<h1>`; no skipped heading levels | yes |
| 3 | semantic tokens only; no raw hex in a page style block | yes |
| 4 | every `<button>` has a `type`; no `onclick` on a div or span | yes |
| 5 | every input has an `id` and a `<label for>`; no placeholder-only fields | yes |
| 6 | every `<img>` has `alt`, `width`, `height` | yes |
| 7 | links have meaningful text; no "click here"; no bare URLs in body copy | yes |
| 8 | scripts are wrapped, guard on element presence, degrade with JS off | yes |
| 9 | reduced-motion block present wherever `animation` or `transition` appears | yes |
| 10 | focus-visible ring on every interactive element, never removed | yes |
| 11 | `node scripts/validate.mjs` exits 0 with no warnings | yes |
| 12 | `node scripts/contrast.mjs` exits 0 | yes |
| 13 | no horizontal scroll at 320, 390, 768, 1280 | yes |
| 14 | LCP under 2s on a mid-range phone; images sized; fonts swapped | yes |
| 15 | print stylesheet still accurate after any change | yes |
| 16 | the page works with JavaScript disabled: every link, form, accordion | yes |

---

## 5. The accessibility lead (people, not pixels)

| # | check | pass |
|---|---|---|
| 1 | tab pass: every stop visible, in reading order, focus ring present | yes |
| 2 | skip link is the first focusable element and lands in `<main>` | yes |
| 3 | landmarks: one `main`, labelled `nav`s, `aside` for the rail | yes |
| 4 | screen-reader pass over the headline block, one index row, one table, the footer | yes |
| 5 | contrast: body 4.5:1 minimum, large text 3:1, UI borders 3:1 | yes |
| 6 | colour is never the only signal (status dot + word; link underline) | yes |
| 7 | zoom 200% at 1280 reflows like 640; 400% like 320 | yes |
| 8 | text spacing override causes no overlap | yes |
| 9 | targets at least 44px on touch widths | yes |
| 10 | dialog: native element, focus trapped, Escape closes, focus returns | yes |
| 11 | tabs: roles, roving tabindex, arrow keys, Home and End | yes |
| 12 | reduced-motion view shows the same information | yes |
| 13 | drop cap is `::first-letter`, not a span read twice | yes |
| 14 | folio position is `aria-hidden` or the link carries the full label | yes |
| 15 | notifications use `role="status"` politely, errors `role="alert"` | yes |

---

## 6. The print buyer (the issue on paper)

| # | check | pass |
|---|---|---|
| 1 | page count locked at proof one; nothing new enters after | yes |
| 2 | paper stock and weight stated (100gsm uncoated, newsprint tone) | yes |
| 3 | print run decided from the last issue's sell-through plus 10% | yes |
| 4 | print stylesheet keeps paper tone, drops panels' fill, prints URLs | yes |
| 5 | tables repeat header rows; no row breaks; no wide table hidden without a summary | yes |
| 6 | figures are vector and break-inside avoid | yes |
| 7 | folio and running head intact on paper | yes |
| 8 | colophon names typefaces, paper and run | yes |
| 9 | distribution list: shops, subscribers, libraries, archive copies | yes |
| 10 | returns policy and sell-through recorded after four weeks | yes |

---

## 7. The sign-off sheet

```text
Issue 07 · Spring 2027 · 96 pages · 1,900 copies

Editor        Hana Suh       ____  12 checks  date 2027-03-01
Sub-editor    Amara Bell     ____  14 checks  date 2027-03-02
Designer      Tomás Oyelaran ____  15 checks  date 2027-03-02
Developer     Priya Fernandes ____ 16 checks  date 2027-03-03
Accessibility Ravi Sen       ____  15 checks  date 2027-03-03
Print buyer   Idris Kamau    ____  10 checks  date 2027-03-04

Corrections this issue: 1 (p. 22, employment figure).
Nothing entered after proof one.
```

---

## 8. When two roles disagree

| disagreement | who decides | rule |
|---|---|---|
| headline length vs display size | sub-editor | shorten the headline; never shrink the type |
| an extra figure the writer wants | editor | if it has no takeaway and source, it is decoration |
| a colour that "pops" | designer | the accent budget is the tie-breaker |
| a script the developer wants to add | developer | if it does not serve the reader, it does not ship |
| a motion that "feels alive" | accessibility lead | two pixels, 150ms, or nothing |
| a table that will not fit print | print buyer | print a three-row summary and name the online table |
| a correction the writer disputes | editor | both versions are printed; the fact-check sheet is the record |

---

## 9. The five checks that catch most failures

If only one role has ten minutes before the issue closes, these are the five:

1. **Validator** — `node scripts/validate.mjs <file>`, exit 0.
2. **Measure** — 58 to 68ch in the well at 1280, 36 to 40ch at 390.
3. **Overflow** — no horizontal scroll at 320 and 390.
4. **Keyboard** — tab through the page once; every control reachable, focus visible.
5. **Accent** — one crimson element competing in a viewport, plus the brand's dot.

And the one check that is not automated: **read the headline, the deck and the first paragraph aloud.** If the deck repeats the headline, or the opening sentence starts with a quotation mark and a drop cap hangs off it, the page is not finished.

---

## 10. Sign-off for a weekly city paper

A weekly compresses the whole cycle into two days and adds the evening web edition.

| # | check | owner | pass |
|---|---|---|---|
| 1 | flatplan locked Monday 11:00 for a Thursday print | editor | yes |
| 2 | every report filed by Monday 16:00 or replaced with a briefing | editor | yes |
| 3 | fact-check done on the day for the lead, next morning for the rest | sub-editor | yes |
| 4 | evening edition published by 17:00 with the same headlines as print | developer | yes |
| 5 | dateline in the running head: place, edition, date | sub-editor | yes |
| 6 | page references ("p. 4") on the three ruled secondaries | sub-editor | yes |
| 7 | weather and tide table up to date, source named in the caption | sub-editor | yes |
| 8 | letters from the last seven days answered on the letters page | editor | yes |
| 9 | corrections from the previous issue printed and logged | editor | yes |
| 10 | archive index updated with the new issue the same night | developer | yes |

---

## 11. Sign-off for a student paper

A student paper has a new committee every year, so the checklist is also a handover document.

| # | check | owner | pass |
|---|---|---|---|
| 1 | masthead names the issue, the term and the institution | editor | yes |
| 2 | no contributor is named without their consent | editor | yes |
| 3 | every piece carries a byline or "anonymous, by request" with a reason | editor | yes |
| 4 | the style guide is linked in the footer of the site | developer | yes |
| 5 | three pages of the previous committee's build are linked as examples | designer | yes |
| 6 | the sign-in and account pages are tested with a fresh account | developer | yes |
| 7 | sports fixtures and results carry a date and a source | sub-editor | yes |
| 8 | the letters form works without JavaScript | developer | yes |
| 9 | one accessible name on every icon button | accessibility lead | yes |
| 10 | the whole issue is readable at 320px on a bus | designer | yes |

---

## 12. Sign-off for a quarterly journal

| # | check | owner | pass |
|---|---|---|---|
| 1 | received / accepted / published dates in the rail | editor | yes |
| 2 | numbered sections match the contents exactly | sub-editor | yes |
| 3 | method box in the rail (80 words) with a link to the method page | editor | yes |
| 4 | every figure has a number, a takeaway caption and a source | sub-editor | yes |
| 5 | every table has a caption and a source | sub-editor | yes |
| 6 | references rendered as `.notes`, numbered, linked both ways | developer | yes |
| 7 | `wordCount` in structured data matches the fact-check sheet | developer | yes |
| 8 | DOI or a permanent URL for every paper | developer | yes |
| 9 | 72ch measure in the well; body 1.0625rem at 1.65 | designer | yes |
| 10 | print proof repeats table headers and keeps figures whole | print buyer | yes |
| 11 | permissions on every reproduced figure | editor | yes |
| 12 | the issue's structured data links each paper to its `PublicationIssue` | developer | yes |

---

## 13. Sign-off for a zine

A zine is made by two people at a kitchen table, so the checklist is short and visual.

| # | check | owner | pass |
|---|---|---|---|
| 1 | content is the whole 2%: two to four pieces, nothing else | editor | yes |
| 2 | the 7/5 or off-centre asymmetric layout is held at 1280 | designer | yes |
| 3 | no rotation, no tilt, no tape, no sticker badge | designer | yes |
| 4 | radius 0, rules only on some blocks, tighter rhythm | designer | yes |
| 5 | slip panels carry a 2px accent underline, not a fill | designer | yes |
| 6 | every page prints black and white legibly | print buyer | yes |
| 7 | three pages only; a reader can get through it in one sitting | editor | yes |
| 8 | the site's one page of text explains what the zine is in 40 words | editor | yes |

---

## 14. How the checks map to the automated ones

| automated check | command | covers |
|---|---|---|
| banned patterns, raw hex, alt, button type, input labels, reduced motion | `node scripts/validate.mjs <file>` | developer 4, 7, 9, 11 |
| contrast pairs | `node scripts/contrast.mjs` | accessibility 5 |
| overflow at four widths | the console snippet in `responsive-atlas.md` §15 | developer 13 |
| measure in the well | the console snippet in `playbook-a.md` §17 | designer 3 |
| heading outline | browser inspector, accessibility tree | developer 2 |

Everything else on the role lists is a human check: reading the headline aloud, tabbing through once, printing a page, and asking a colleague who has not seen the piece to find the verdict.

---

## 15. A one-page sign-off form

```text
PUBLICATION  ______________________   ISSUE / PAGE  ______________________
DATE         ______________________   URL           ______________________

EDITOR          content · rights · judgement         ____  signed
SUB-EDITOR      copy · furniture · house style       ____  signed
DESIGNER        layout · type · figures              ____  signed
DEVELOPER       markup · tokens · behaviour          ____  signed
ACCESSIBILITY   people, not pixels                    ____  signed
PRINT BUYER     the issue on paper                   ____  signed

VALIDATOR       node scripts/validate.mjs  exit code ____
CONTRAST        node scripts/contrast.mjs  exit code ____
SCREENSHOTS     1280 ____  768 ____  390 ____  320 ____
KEYBOARD        tab pass  ____   reduced motion  ____   zoom 200%  ____

CORRECTIONS DUE   ____
NOTES             __________________________________
```
