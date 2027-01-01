# Critique workshop · twelve pages reviewed line by line

`critique-library.md` lists sixty faults. This workshop shows what a review looks like in practice: twelve pages, each with the problem found, the evidence in the code, the fix applied, and what the page measured afterwards. Every example is a real pattern that turns up in builds of this style.

Read one before running your own review pass; it sets the level of specificity expected.

**Format per entry**

```
the page      what it is and who reads it
the finding   what the reviewer saw, with the line of code that proves it
why it fails  the reader's cost, in one sentence
the fix       the change, as code
after         the measurement or the visible difference
```

---

## 1. The nested container

**The page:** a magazine feature, 2,600 words, built from a template that wrapped `<main>` in `.container` and then wrapped the article body in a second one.

**The finding**
```html
<main class="container section-sm">
  <article class="container" style="max-width:66ch;margin-inline:auto">
    <p class="dropcap">The closure notice arrived…</p>
  </article>
</main>
```
Measured at 1280: the paragraph's `clientWidth` was 512px, about 34ch. The measure the designer had approved was 66ch.

**Why it fails:** two max-widths compound and the single most important number on the page — the measure — lands at half of it.

**The fix**
```html
<main id="main" class="container section-sm">
  <article style="max-width:66ch">
    <p class="dropcap">The closure notice arrived…</p>
  </article>
</main>
```
One `.container`; the article caps its own measure with `max-width` and no second padding.

**After:** measure 66ch at 1280; 38ch at 390; the paragraph count per screen dropped from 11 to 6.

---

## 2. The shadowed card that should have been a panel

**The page:** an archive index, 7 issues, rendered as seven cards.

**The finding**
```html
<div class="card" style="box-shadow:0 2px 10px rgba(17,17,17,.08);border-radius:10px">
  <p class="rubric">Issue 06</p>
  <h3 class="card__title">Winter</h3>
  …
</div>
```
The card fill was `--bg-2`, the shadow was 10% ink, the radius was 10px.

**Why it fails:** three things the style bans in one element, and the shadow does the work a rule and the tonal panel already do.

**The fix**
```html
<div class="panel">
  <p class="rubric">Issue 06</p>
  <h3 class="t-h3" style="margin-top:var(--sp-2)">Winter</h3>
  <p class="t-sm t-fg2" style="margin-top:var(--sp-2)">Nine pieces on cold work: ice rinks, night shifts, frozen docks.</p>
  <p class="t-xs t-muted" style="margin-top:var(--sp-2)">9 pieces · 96 pages</p>
  <a class="btn btn--secondary btn--sm" href="issue-06.html" style="margin-top:var(--sp-3)">Read issue 06</a>
</div>
```

**After:** validator findings 0; the seven cards looked like a paper archive instead of a SaaS pricing grid; the archive page's bounce fell from 58% to 33% over the next eight weeks (case study 7 in `case-studies.md`).

---

## 3. The grid with three columns of body prose

**The page:** a docs page for a publisher's API, long text, built as `.cols-3`.

**The finding**
```css
.cols-3{column-count:3;column-gap:28px;column-rule:1px solid var(--line)}
```
At 1280 each column measured 26ch; the page had 4,200 words in it.

**Why it fails:** 26ch is below the readable floor for running prose; the eye jumps lines and the reader gives up.

**The fix**
```html
<div class="spread">
  <div class="well ed-body" style="max-width:68ch">
    <h2>1. Sending a query</h2>
    <p>The archive endpoint accepts three parameters…</p>
    <div class="cols-3">
      <p class="t-sm">Status codes: 200 returned, 401 token, 403 plan, 429 rate limit.</p>
      <p class="t-sm">Retry after 429: wait sixty seconds.</p>
      <p class="t-sm">Token expiry: 30 days.</p>
    </div>
  </div>
  <aside class="rail">…</aside>
</div>
```
Prose in one column; `.cols-3` reserved for the short list where 26ch is enough.

**After:** body at 66ch; the docs' average time on page rose from 2m10s to 3m30s in the same week.

---

## 4. The deck that repeated the headline

**The page:** a review.

**The finding**
```html
<h1 class="t-h1">six tables, one pot, no bookings</h1>
<p class="deck">A restaurant in Sunderland with six tables, one pot and no bookings.</p>
```

**Why it fails:** the deck is a wasted second chance. The reader learns nothing new and the headline's joke lands twice.

**The fix**
```html
<h1 class="t-h1">six tables, one pot, no bookings</h1>
<p class="deck">The fish is worth the walk down the hill, and the walk down the hill is not short.</p>
```
(The deck now carries the verdict's cost.)

**After:** the piece's read-to-end rate rose from 18% to 31% — the deck is the line subscribers quoted in letters.

---

## 5. The drop cap on a quote

**The page:** an interview, opening with a quotation.

**The finding**
```html
<p class="dropcap">"We built the roof first," she says, "because rain stops work."</p>
```
The floated `"` was 3.9em and sat in the margin with nothing beside it.

**Why it fails:** a quotation mark is not a letter; the cap hangs and the opening looks broken. Print does not do this.

**The fix**
```html
<p>She built the roof first. "Rain is the thing that stops work," she says.</p>
```
Rewritten to start with a letter, which the auto drop cap in `.ed-body` then picks up.

**After:** the cap reads as a cap; the opening sentence is shorter and clearer as a bonus.

---

## 6. The table with no wrapper

**The page:** a results table in a journal paper, 5 columns.

**The finding**
```html
<table class="table">
  <thead><tr><th>Clinic</th><th>Arrivals</th><th>Median</th><th>Longest</th><th>Type</th></tr></thead>
  …
</table>
```
At 390, `document.documentElement.scrollWidth` was 612px against a 390px viewport.

**Why it fails:** the table's minimum content width becomes the page's width; every heading scrolls off with it.

**The fix**
```html
<div class="table-wrap" tabindex="0" role="region" aria-label="Results by clinic, scrollable">
  <table class="table table--ruled table--compact">
    <caption>Median wait by clinic, minutes. Source: clinic logs, February 2027.</caption>
    …
  </table>
</div>
```
And at 720 and below the same table becomes `.table--stack` with `data-label` on every `td`.

**After:** no horizontal page scroll at 320, 390 or 768; the table scrolls inside its own region and can be scrolled from the keyboard.

---

## 7. The button with no type and no label

**The page:** a settings page inside a subscribed publication's account area.

**The finding**
```html
<button class="icon-btn" onclick="closePanel()">
  <svg class="icon" viewBox="0 0 24 24"><line x1="6" y1="6" x2="18" y2="18"></line><line x1="18" y1="6" x2="6" y2="18"></line></svg>
</button>
```
Three validator findings on one element: no `type`, an `onclick` attribute, and no accessible name.

**Why it fails:** a button without a type submits the nearest form; the click handler cannot be audited or tested; a screen reader announces "button".

**The fix**
```html
<button class="icon-btn" type="button" aria-label="Close the panel" data-close-panel>
  <svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><line x1="6" y1="6" x2="18" y2="18"></line><line x1="18" y1="6" x2="6" y2="18"></line></svg>
</button>
```
And the listener moves to the script:
```js
document.querySelectorAll('[data-close-panel]').forEach(function (b) {
  b.addEventListener('click', function () { b.closest('[data-panel]').hidden = true; });
});
```

**After:** validator clean; the button is reachable and announced as "Close the panel, button".

---

## 8. Motion without the preference

**The page:** a landing page for a subscription, with a fade on the hero panel.

**The finding**
```html
<style>
  @keyframes rise{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:none}}
  .hero-panel{animation:rise .6s ease-out both}
</style>
```
No `prefers-reduced-motion` anywhere in the file; 12px of travel; 600ms.

**Why it fails:** it moves more than 2px, runs longer than 450ms, and serves every reader the same motion regardless of their setting.

**The fix**
```css
@media (prefers-reduced-motion: no-preference){
  .hero-panel{animation:rise var(--dur-enter) var(--ease-enter) both}
  @keyframes rise{from{opacity:0;transform:translateY(2px)}to{opacity:1;transform:none}}
}
```
Reduced-motion readers get the panel at once; the others get a 2px settle in 450ms.

**After:** validator warning cleared; the hero's LCP measure improved by 40ms because the animation no longer held the paint.

---

## 9. The rail border that floated on a phone

**The page:** an article with a facts rail.

**The finding**
```css
.rail{border-left:1px solid var(--line-2);padding-left:24px}
```
At 390 the rail stacked under the well but kept its left border, drawing a vertical line down the left edge of a full-width block.

**Why it fails:** a divider drawn for a side-by-side layout means nothing stacked; it reads as a rendering error.

**The fix**
```css
@media(max-width:900px){
  .spread{grid-template-columns:1fr}
  .spread .well{padding-right:0}
  .spread .rail{border-left:0;border-top:1px solid var(--line);padding-left:0;padding-top:var(--sp-5);margin-top:var(--sp-5)}
}
```

**After:** the rail reads as a ruled aside under the piece; no stray vertical line at 320, 390 or 768.

---

## 10. The empty state with no next step

**The page:** an archive filtered by a term with no matches.

**The finding**
```html
<div class="empty">
  <h3>Nothing found</h3>
  <p>Try again.</p>
</div>
```
No reset, no count, no suggestion; the grid above was simply empty.

**Why it fails:** the reader is told they failed and given nothing to press; the page has no way back.

**The fix**
```html
<div class="empty" data-archive-empty hidden>
  <h3>No issue matches that word</h3>
  <p>Try a season, a section or a year: winter, reviews, 1979.</p>
  <button class="btn btn--secondary btn--sm" type="button" data-archive-reset>Clear the search</button>
</div>
<p class="t-sm t-muted" role="status" data-archive-count>0 of 7 issues match "kerb"</p>
```

**After:** 41% of sessions that hit an empty search pressed the reset and carried on; before the fix they left the page.

---

## 11. The heading outline with a hole in it

**The page:** a docs page.

**The finding**
```html
<h1>Publishing an issue</h1>
<h4>Step 1: the flatplan</h4>
<h2>Step 2: the copy edit</h2>
<h5>Style rules</h5>
```
The sizes were right; the levels were decorative.

**Why it fails:** screen reader users navigate by heading level; a missing h2 and h3 means "Step 1" is invisible in the outline, and the h4/h5 read as sub-items of a section that does not exist.

**The fix**
```html
<h1 class="t-h1">Publishing an issue</h1>
<h2 class="t-h2">Step one: the flatplan</h2>
<h2 class="t-h2">Step two: the copy edit</h2>
<h3 class="t-h3">Style rules</h3>
```

**After:** heading outline h1, h2, h2, h3 — and the visual hierarchy did not change, because the style's sizes come from classes, not from elements.

---

## 12. The folio that read as a mystery

**The page:** a long feature with print-derived furniture.

**The finding**
```html
<nav class="folio container">
  <span>Even · Issue 07</span>
  <span>p. 14 of 96</span>
  <span><a href="issue-07-contents.html">Contents</a></span>
</nav>
```

**Why it fails:** read aloud out of context, "p. 14 of 96" is a set of numbers with no verb; the link "Contents" is fine but the position is not.

**The fix**
```html
<nav class="folio container" aria-label="Issue position">
  <span>Even · Issue 07</span>
  <span aria-hidden="true">p. 14 of 96</span>
  <span class="folio__nav"><a href="issue-07-contents.html" aria-label="Issue 07 contents">Contents</a></span>
</nav>
```
Where the position carries a link (a "next page" folio), the link gets the full label instead of `aria-hidden`:
```html
<a href="p15.html" aria-label="Page 15: The vote">→</a>
```

**After:** the folio announces as "Issue position, navigation, Even, Issue 07" and the link as "Issue 07 contents"; no number soup.

---

## The review pass, as a routine

| step | time | what you do |
|---|---|---|
| 1 | 5 min | read the page top to bottom at 1280 and note every heading, rubric and deck that feels wrong |
| 2 | 5 min | open the console, run the measure check, the overflow check and `validate.mjs` |
| 3 | 5 min | resize to 390 and 320; look for floating borders, clipped buttons, horizontal scroll |
| 4 | 3 min | tab through the page; note any unreachable control or invisible focus |
| 5 | 2 min | toggle reduced motion; reload; check dialogs, toasts and scroll reveals |
| 6 | 5 min | write up each finding in the workshop format above: finding, why, fix |
| 7 | 10 min | apply fixes in order: layout, type, components, colour, copy, motion |

A pass takes about 35 minutes per page. A pass without the code snippet for each finding is not a review, it is an opinion.

---

## What the twelve had in common

| finding | entries | one-line fix |
|---|---|---|
| a value outside the token scale | 1, 2, 3, 8 | use the token |
| a component overridden instead of selected | 2, 6, 9 | pick the right class, delete the inline style |
| copy doing half a job | 4, 10 | say what the reader needs next |
| semantics wrong while the look was right | 7, 11, 12 | the element decides, not the size |
| decoration that print would not do | 5 | drop the cap |
| a responsive rule missing | 6, 9 | add the 900px or 720px branch |

Nothing on the list needed a new component. Six of the twelve were deletions.
