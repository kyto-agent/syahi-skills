# Playbook B · states, motion, pictures and price

Four guides on the parts of a mochi page that are usually left to the last minute and then done badly: what a page says when it has nothing to show, how movement is timed, how illustrations and auras are composed, and how a playful brand can still ask for money honestly.

The through-line is the same: decoration has to carry information, or it gets cut. A aura that points at the price, an empty state that explains the next step, a bounce that marks a result — those are the ones worth writing.

**Read it with:** `references/motion.md` for the base durations, `references/states.md` for the state vocabulary, `references/colours.md` for the fruit palette, and `references/copy.md` for the voice.

| section | use it when | one thing to take away |
|---|---|---|
| B1 · empty and fun states | a list, a feed or a search has nothing to show | an empty state is the first task, pre-filled |
| B2 · micro-animation timing | a hover, a tap or an entrance needs moving | one idea per animation, under 300ms unless it is an entrance |
| B3 · illustration and aura composition | a page needs art and there is no illustrator | shapes follow the headline, not the other way round |
| B4 · pricing psychology | a plan grid has to be read and believed | every nudge needs a fact behind it |

## Contents

| # | guide | snippets | classes it leans on |
|---|---|---|---|
| B1 | Empty and fun states | 9 | `.empty`, `.mc-card`, `.mc-chip` |
| B2 | Micro-animation timing | 11 | `.spring press`, `.pop-in`, `.mc-lift`, `.micro-lift` |
| B3 | Illustration and aura composition | 8 | `.mc-aura`, `.mc-aura--a..3`, `.mc-dots` |
| B4 | Pricing psychology | 9 | `.pricing`, `.plan`, `.plan--featured`, `.facts` |

---

## B1 · Empty and fun states

### B1.1 The four kinds of nothing

Most teams write one empty message and reuse it everywhere. There are actually four different situations, and each wants a different sentence.

| kind | example | what the person needs | what they do not need |
|---|---|---|---|
| first run | a new account, no invoices yet | a starting action | an apology |
| cleared | all tasks done, all replies answered | a small acknowledgement and a way back | another task pushed at them |
| no results | a search or filter matched nothing | the filter they can loosen | a blank screen |
| broken | the request failed | what happened and a retry | a cheerful illustration that hides the error |

Write the four sentences before you write the four layouts. The layout is usually the same `.empty` block with different words and a different action, which is the point: one shape, four meanings.

### B1.2 First run: pre-fill, never scold

The best first-run state is barely empty. Show the real list with one example row the person can edit, or a single card that asks the smallest question in the product.

```html
<div class="empty">
  <div class="empty__icon" aria-hidden="true">
    <svg class="icon" viewBox="0 0 24 24"><path d="M4 6h16v12H4z"></path><path d="M8 11h8"></path><path d="M8 15h5"></path></svg>
  </div>
  <h3>No invoices yet</h3>
  <p>Send the first one and it appears here with its own reminder schedule. Three clients are free, no card.</p>
  <a class="btn btn--primary spring press" href="invoice.html">Write the first invoice</a>
  <a class="btn btn--quiet btn--sm" href="docs.html">See a finished one</a>
</div>
```

Note the order: heading names the state, sentence explains the consequence ("it appears here with its own reminder schedule"), then the button uses the same verb as the product. "Write the first invoice" is the actual action name inside the app.

### B1.3 Cleared: acknowledge, then get out of the way

A "you're all done" screen should be short and quiet. No celebration ripple storm, no upsell card, no next task. One line, one gentle way to look back at what was completed.

```html
<section class="container" style="padding:56px 0">
  <div class="mc-card mc-card--mint" style="text-align:center;padding:44px 24px;max-width:34rem;margin-inline:auto">
    <span class="mc-chip mc-chip--blush" aria-hidden="true" style="display:inline-flex">nice one</span>
    <h2 class="t-h2" style="margin-top:14px">inbox at zero</h2>
    <p class="t-sm" style="margin-top:8px;max-width:34ch;margin-inline:auto">Eleven replies answered today. Nothing is waiting.</p>
    <div class="btn-row" style="justify-content:center;margin-top:18px">
      <a class="btn btn--secondary btn--sm" href="dashboard.html">Back to the dashboard</a>
    </div>
  </div>
</section>
```

The number ("eleven replies answered today") is what makes the acknowledgement feel earned rather than automatic. Pull it from the same place the list counted from.

### B1.4 No results: help the person relax a filter

The no-results state belongs next to the filter, not in the middle of the page. Show the active filters as removable chips, so the fix is one tap.

```html
<section class="card" aria-labelledby="nr-h">
  <div class="card__head">
    <h2 id="nr-h" class="card__title">No matches for those filters</h2>
    <button class="btn btn--quiet btn--sm" type="button">Clear all</button>
  </div>
  <p class="t-sm t-muted">Three filters are on. Most invoices are paid and under $2,000, so try removing one.</p>
  <div class="cluster" style="margin-top:10px">
    <button class="mc-tab" type="button" aria-label="Remove filter: overdue">Overdue <span aria-hidden="true">×</span></button>
    <button class="mc-tab" type="button" aria-label="Remove filter: over $2,000">Over $2,000 <span aria-hidden="true">×</span></button>
    <button class="mc-tab" type="button" aria-label="Remove filter: sent in March">Sent in March <span aria-hidden="true">×</span></button>
  </div>
</section>
```

The sentence "most invoices are paid and under $2,000" is a genuinely useful hint. It is also the kind of line a designer never writes when they only design the happy path.

### B1.5 Broken: say what failed and offer one retry

An error state is not a fun state. Keep the mochi warmth in the words, drop the celebration ripple. One sentence about what happened, one sentence about what to do, one retry button, and a support link.

```html
<div class="empty" role="alert">
  <div class="empty__icon" aria-hidden="true">
    <svg class="icon" viewBox="0 0 24 24"><path d="M12 4l9 16H3z"></path><path d="M12 10v4"></path><path d="M12 17v.5"></path></svg>
  </div>
  <h3>The list didn't load</h3>
  <p>Your connection dropped for a moment. Nothing was lost — try again and it should arrive in a second.</p>
  <button class="btn btn--primary" type="button" data-retry>Try again</button>
  <p class="t-xs muted">Still stuck? <a class="t-link" href="support.html">Tell us what you saw</a></p>
</div>
```

### B1.6 Fun states that are actually states

A fun state is an empty, success or progress state with a signature mochi part on it. The rule of one: exactly **one** playful element per state, plus one action. A mc-chip **or** a aura **or** a dot row, never all three.

| state | the one fun part | the line | the action |
|---|---|---|---|
| first run | `.mc-chip` in mint | "no invoices yet" | write the first one |
| streak saved | `.mc-dots` | "four days in a row" | keep going |
| cleared | `.mc-card--mint` | "inbox at zero" | back to dashboard |
| new badge earned | `.pop-in` on the badge | "first on-time payment" | share or dismiss |
| nothing to compare | `.mc-aura` with one aura | "no last month yet" | add a previous period |
| limit reached | `.mc-chip--blush` | "that's all for today" | come back tomorrow |

### B1.7 The progress state that is not a spinner

A spinner is honest but useless. If something takes longer than 300ms, say what is happening. Mochi uses the `.mc-dots` three-dot row plus a sentence in present tense.

```html
<div class="panel" role="status" aria-live="polite" style="display:flex;gap:14px;align-items:center;max-width:36rem;margin-inline:auto">
  <span class="mc-dots" aria-hidden="true"><i></i><i></i><i></i></span>
  <div>
    <p class="t-sm" style="font-weight:600">Matching your invoices to clients</p>
    <p class="t-xs t-muted">Checking 42 rows against five client names. About four seconds.</p>
  </div>
</div>
```

The time estimate ("about four seconds") does more for trust than any animation. Never guess it wildly; measure a real run and round up.

### B1.8 An empty table is not an empty page

A table with headers and no rows is sometimes correct — the headers tell you what will be there. Delete the zebra stripes, keep one centred row that spans the columns, and put the message in it. That way nobody spends a second thinking the page failed to load.

```html
<div class="table-wrap card">
  <table class="table">
    <caption>Reminders queued for this week</caption>
    <thead>
      <tr><th scope="col">Client</th><th scope="col">Invoice</th><th scope="col">Send day</th><th scope="col" class="num">Amount</th></tr>
    </thead>
    <tbody>
      <tr>
        <td colspan="4" style="text-align:center;padding:32px 12px">
          <p class="t-sm" style="font-weight:600">Nothing queued this week</p>
          <p class="t-xs t-muted" style="margin-top:4px">Reminders appear here the day before they send.</p>
          <a class="btn btn--secondary btn--sm" href="invoice.html" style="margin-top:10px">Add an invoice</a>
        </td>
      </tr>
    </tbody>
  </table>
</div>
```

### B1.9 The empty-state checklist

- [ ] There are four distinct messages for first run, cleared, no results and broken.
- [ ] The first-run state names the first action in the same verb the product uses.
- [ ] The cleared state does not sell anything.
- [ ] No-results shows which filters are on and how to remove them.
- [ ] The broken state has a retry button and a support link.
- [ ] Exactly one playful part per state, not three.
- [ ] Progress past 300ms says what is happening and roughly how long.
- [ ] No empty state uses the words "Oops", "Whoops" or "Error 400" alone.
- [ ] Each state is reachable with a keyboard and announced with `role="status"` or `role="alert"`.
- [ ] The layout does not jump when the state replaces a list.

### B1.10 Gallery of empty states, written

Six sentences that have been cut down until only the useful part is left:

| context | sentence | action |
|---|---|---|
| saved items | "Nothing saved yet. Tap the bookmark on anything you want to come back to." | browse |
| shared with you | "Sam has not shared a ledger with you." | ask for access |
| exports | "No exports yet. Yours will show up here for seven days after you make one." | export now |
| drafts | "No drafts. Anything you start is saved for 30 days." | start writing |
| invites | "Two seats left on Studio. Nobody invited yet." | invite someone |
| deleted | "Deleted items stay here for 30 days. Restoring one puts it back where it was." | review deleted |

---

## B2 · Micro-animation timing

### B2.1 The numbers, and why they are these numbers

`tokens.css` gives three durations and two curves. Everything in mochi motion is built from them.

| token | value | used for | why this value |
|---|---|---|---|
| `--dur-press` | 140ms | the down stroke of a button | anything slower feels like the button is thinking |
| `--dur-state` | 200ms | colour, border, small transforms | the threshold where change looks instant but not jarring |
| `--dur-enter` | 520ms | a card or hero arriving | long enough for the spring to settle, short enough not to block reading |
| `--ease-state` | `ease-out` | hover, toggle, open | decelerates at the end, which reads as "arrived" |
| `--ease-enter` | `cubic-bezier(.22,1.2,.36,1)` | entrance and spring press | overshoots slightly past 1, which is the bounce |
| `--mc-spring` | `cubic-bezier(.34,1.56,.64,1)` | hover lift, pill tabs | a stronger overshoot, for small objects only |

The overshoot curves are the "bounce". Use them on objects under about 200px and on transforms; never on opacity alone (overshoot on opacity does nothing), never on a full-width layout shift (a springing page container makes people seasick).

### B2.2 The one-idea rule

Every animation should express exactly one change. "The card lands" is one idea. "The card lands, the shadow deepens, the text fades up and a mc-chip spins" is four, and the eye cannot read them together.

| change | animation | duration | curve |
|---|---|---|---|
| a button is pressed | `scale(.975)` | 140ms | ease-out |
| a card is hovered | `translate(-2px,-4px)` + deeper shadow | 240ms | spring |
| a row is removed | `opacity:0` + `translateY(-6px)` + height collapse | 220ms | ease-out |
| a toast appears | `translateY(12px)` + opacity | 200ms | ease-out |
| a hero arrives | `scale(.9)` + `translateY(14px)` | 480ms | spring |
| a tab is chosen | background fill | 160ms | ease-out |
| a badge is earned | one `pop-in` | 480ms | spring |

### B2.3 The hover lift, with its full CSS

`mc-lift` is the signature: the card rises two pixels, tilts half a degree, and its soft layered shadow grows from 6px to 10px. The tilt is what stops it looking like a generic e-commerce lift.

```css
.mc-lift{
  transition:transform 240ms var(--mc-spring), box-shadow 240ms var(--mc-spring);
}
.mc-lift:hover{
  transform:translate(-2px,-4px) rotate(-.6deg);
  box-shadow:0 10px 0 var(--mc-ink);
}
.mc-lift:active{
  transform:translate(2px,3px);
  box-shadow:0 2px 0 var(--mc-ink);
}
@media (prefers-reduced-motion:reduce){
  .mc-lift:hover{transform:none}
  .mc-lift:active{transform:none}
}
```

The `:active` state pushes the card *down* and shrinks the shadow to 2px, which reads as physically pressing the card into the page. That is the same idea as the button's `scale(.975)` — the shadow does the work of "depth" and the motion is only a small move.

### B2.4 Press and release, done right

The press should be immediate and the release should spring back. That asymmetry is what makes a button feel alive: 140ms down, 260ms back with overshoot.

```html
<button class="btn btn--primary mc-press" type="button">Send reminder</button>
<style>
  .mc-press{transition:transform var(--dur-press) var(--ease-state), background-color var(--dur-state) var(--ease-state)}
  .mc-press:active{transform:scale(.96)}
  .mc-press.mc-released{animation:mc-settle 260ms var(--mc-spring)}
  @keyframes mc-settle{0%{transform:scale(.96)}60%{transform:scale(1.03)}100%{transform:scale(1)}}
  @media (prefers-reduced-motion:reduce){.mc-press.mc-released{animation:none}}
</style>
<script>
  document.querySelectorAll('.mc-press').forEach(function (b) {
    b.addEventListener('pointerup', function () {
      b.classList.remove('mc-released');
      void b.offsetWidth;
      b.classList.add('mc-released');
    });
  });
</script>
```

Reading `offsetWidth` between removing and adding the class is the trick that forces the browser to restart the animation. Without it, a second press does nothing.

### B2.5 Entrance: one hero, then stop

Mochi allows exactly one entrance animation per page, on the hero. `pop-in` is shipped for this. Stagger a maximum of three children by 60ms; past that it looks like a slideshow.

```css
@media (prefers-reduced-motion:no-preference){
  .pop-in{animation:mc-pop 480ms var(--mc-spring) both}
  .pop-in--2{animation-delay:60ms}
  .pop-in--3{animation-delay:120ms}
  @keyframes mc-pop{
    0%{opacity:0;transform:scale(.9) translateY(14px)}
    100%{opacity:1;transform:none}
  }
}
```

Keep the `@media (prefers-reduced-motion:no-preference)` wrapper on the animation, not just a disable block. A browser that does not understand the query drops the animation, which is the safe default. The existing `components.css` sets `animation:none!important` inside the reduce query for `.pop-in`; either approach is fine, but do not double-set the animation shorthand both ways.

### B2.6 The spring press and the micro-lift, and when each is allowed

`spring press` scales a thing to 1.05 and tilts it −1.5° on hover. `micro-lift` plays a 420ms side-to-side. Both are cute; used together on one element they are noise.

| element | allowed | not allowed |
|---|---|---|
| hero CTA | `spring press` | `micro-lift` + `spring press` together |
| a fruit illustrated card | `micro-lift` on hover | constant wiggling |
| a mc-chip | a 2° rest rotation, no hover motion | spinning |
| a nav brand link | `spring press` | a hover animation on every link |

A rest-state rotation is not a hover animation, and it is free: it costs nothing to animate and it does the decorative work. Rotate mc-chips −2° to 2° and stop there.

### B2.7 Exits are faster than entrances

An entrance takes 520ms because it is asking for attention. An exit has already got it — take it away in 180–220ms. This mismatch is why the good apps feel snappy: things arrive generously and leave crisply.

| transition | entrance | exit |
|---|---|---|
| toast | 200ms up | 160ms down |
| dialog | 220ms scale from .96 | 140ms scale to .98 |
| accordion | 200ms height open | 160ms close |
| removed list row | — | 200ms collapse |
| inline error | 180ms slide in | instant (never animate away an error, just remove it) |

### B2.8 Animating a list row out

Removing a row without animation makes the list jump and the eye lose its place. A three-step collapse keeps the scroll position calm: fade, then lift, then close the gap.

```css
.row-leaving{
  animation:row-out 220ms var(--ease-state) forwards;
  overflow:hidden;
}
@keyframes row-out{
  0%{opacity:1;transform:none;max-height:120px}
  55%{opacity:0;transform:translateY(-6px);max-height:120px}
  100%{opacity:0;transform:translateY(-6px);max-height:0;padding-block:0;border-width:0}
}
@media (prefers-reduced-motion:reduce){.row-leaving{animation:none;display:none}}
```

The `max-height` numbers are a guess that works for one or two lines; if rows can be tall, measure the row in JS and set `--row-h` on the element before animating, then use `max-height:var(--row-h)` in the keyframes.

### B2.9 Toasts: in quick, out quiet, never in the middle

A toast that slides in from the edge gets noticed; one that fades in place gets missed. Slide in from 12px below, hold for five seconds, then fade out in place — the exit should not draw attention because it is not news any more.

```css
@media (prefers-reduced-motion:no-preference){
  .toast{animation:toast-in 200ms var(--ease-state)}
  .toast--out{animation:toast-out 160ms linear forwards}
  @keyframes toast-in{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:none}}
  @keyframes toast-out{to{opacity:0}}
}
```

Never animate a toast *while* a person is reading it, and never move it horizontally — that crosses the reading line and looks like an advert.

### B2.10 Testing motion without a stopwatch

You cannot judge 240ms by looking at the code. Two checks catch almost every problem:

1. Set the duration to `1s` everywhere on a scratch copy and watch the page. Anything that looks silly slow at 1s will look wrong at 240ms.
2. Add `* { animation-duration: 1ms !important; transition-duration: 1ms !important }` in the same scratch copy. Anything that breaks — a state you can no longer tell apart, a control that seems dead — was relying on motion to communicate.

### B2.11 Motion checklist

- [ ] One entrance animation per page, on the hero.
- [ ] Every animation expresses a single change.
- [ ] Press states are under 160ms; hover states are 200–260ms.
- [ ] Exits are shorter than entrances.
- [ ] Springs are used on transforms, not on opacity or on page containers.
- [ ] Nothing loops forever except auras and a mc-ticker, which are aria-hidden.
- [ ] `prefers-reduced-motion:reduce` turns every animation and transition down to nothing.
- [ ] No animation ignores the user during a loading or error state.
- [ ] With durations set to 1ms, every control is still understandable.
- [ ] Nothing animates on scroll except a single highlight, and it is not required.

---

## B3 · Illustration and aura composition

### B3.1 Blobs are background, and background has rules

The `.mc-aura` sits behind a hero or a band: three soft circles in blush, yuzu and mint, drifting slowly. They are decorative, they never carry meaning, and they never overlap text. Composition is therefore a small set of constraints, not a matter of taste.

| rule | why | how |
|---|---|---|
| three auras at most | four stops reading as a pattern | `.mc-aura--a`, `.mc-aura--b`, `.mc-aura--c` |
| one aura touches an edge | anchors the field to the page | negative top, left or bottom |
| no aura behind a paragraph | blur makes small text muddy | put the text column inside a solid card if it must overlap |
| opacity around .9, blur 2px | keeps the colour saturated | shipped defaults |
| drift under 20px | anything larger fights the text | `translate3d(10px,-18px,0)` |
| mark the whole field `aria-hidden` | it is decoration | on the `.mc-aura` element |

### B3.2 The hero field, marked up

```html
<section class="mc-hero" aria-labelledby="b3-title">
  <div class="mc-aura" aria-hidden="true">
    <span class="aura mc-aura--a"></span>
    <span class="aura mc-aura--b"></span>
    <span class="aura mc-aura--c"></span>
  </div>
  <div class="container" style="position:relative;max-width:52rem;text-align:center">
    <span class="mc-chip mc-chip--mint">two-minute setup</span>
    <h1 id="b3-title" class="t-display" style="margin:16px auto 0;max-width:15ch">
      the shelf that remembers what you <em>used up</em>.
    </h1>
    <p class="t-lede" style="margin:14px auto 0;max-width:44ch">
      Snap a jar, write the date, and the next shop writes itself.
    </p>
    <div class="btn-row" style="justify-content:center;margin-top:22px">
      <a class="btn btn--primary btn--lg spring press" href="signin.html">Try it with your shelf</a>
      <a class="btn btn--secondary btn--lg" href="shelf.html">See a sample shelf</a>
    </div>
  </div>
</section>
```

`mc-hero h1 em` already draws a yuzu underline behind the emphasised words. Use it on the noun phrase that carries the promise, once per headline.

### B3.3 Placing the three auras by hand

The defaults put a blush aura top-right, a yuzu aura bottom-left and a mint aura at 38% left. Those suit a centred hero. For an asymmetric hero (text left, screen right), override the variables so the auras balance the weighted side.

```html
<div class="mc-aura mc-aura--split" aria-hidden="true">
  <span class="aura mc-aura--a"></span>
  <span class="aura mc-aura--b"></span>
  <span class="aura mc-aura--c"></span>
</div>
<style>
  .mc-aura--split .mc-aura--a{width:220px;height:220px;top:-70px;right:auto;left:44%}
  .mc-aura--split .mc-aura--b{width:140px;height:140px;bottom:-40px;left:auto;right:8%}
  .mc-aura--split .mc-aura--c{width:80px;height:80px;top:auto;bottom:14%;left:-20px}
</style>
```

Three placement ideas that work without a designer:

1. **Balance weight** — if the headline is on the left, put the biggest aura behind the right-hand screenshot corner.
2. **Anchor an edge** — one aura crossing the top or bottom edge reads as intentional; three floating in open space reads as random.
3. **Follow the eye** — put a small aura near the primary button, low contrast, so the colour leads to the action.

### B3.4 Blob colour per section

Each section gets one dominant fruit colour, and the auras are that colour plus one neighbour. On a mint band, auras are mint and sky, never berry. Berry is reserved for the one action on the page and using it decoratively spends it.

| band | ground | auras | never |
|---|---|---|---|
| hero | cream | blush, yuzu, mint | berry |
| proof band | paper | sky, mint | yuzu on the button |
| pricing | cream | yuzu, blush | the accent colour behind the featured plan's price |
| closing band | mint chunky card | none (the card is the colour) | more auras inside the card |

### B3.5 Drawing an object, not a mascot

The mochi style avoids mascots with faces. When a page needs an object, draw it with three or four filled shapes and one hairline border, in the same 2px stroke as the card borders.

A jar, as an inline SVG built from tokens:

```html
<svg class="illo-jar" viewBox="0 0 120 140" role="img" aria-labelledby="jar-t" width="120" height="140">
  <title id="jar-t">a glass jar with a paper label and a lid</title>
  <rect x="30" y="34" width="60" height="88" rx="14" fill="var(--mc-blush)" stroke="var(--mc-ink)" stroke-width="4"></rect>
  <rect x="34" y="14" width="52" height="22" rx="10" fill="var(--mc-yuzu)" stroke="var(--mc-ink)" stroke-width="4"></rect>
  <rect x="42" y="64" width="36" height="34" rx="6" fill="var(--mc-white)" stroke="var(--mc-ink)" stroke-width="3"></rect>
  <path d="M48 76h24M48 86h16" stroke="var(--mc-ink)" stroke-width="3" stroke-linecap="round"></path>
</svg>
```

Rules that keep this from looking like clip art:

- **One material per object.** The jar is glass, so the body is a single light tint plus an outline; the lid is the only colour jump.
- **Stroke wider than you think.** 3–4 units on a 120-wide viewBox matches a 2px border at display size.
- **No gradients, no drop shadow inside the SVG.** The `mc-card` behind it supplies the shadow.
- **No eyes on objects.** A jar with a face is a mascot, and mascots block content.

### B3.6 A stacked illustration: three objects, one baseline

To show a shelf or a set, align objects to a baseline and vary height by 20%. Keep the palette to two tints plus ink, and let the middle object be the tallest.

```html
<div class="illo-row" aria-hidden="true">
  <svg viewBox="0 0 80 120" width="80" height="120">
    <rect x="14" y="40" width="52" height="66" rx="12" fill="var(--mc-mint)" stroke="var(--mc-ink)" stroke-width="4"></rect>
    <rect x="22" y="26" width="36" height="16" rx="8" fill="var(--mc-white)" stroke="var(--mc-ink)" stroke-width="4"></rect>
  </svg>
  <svg viewBox="0 0 80 140" width="80" height="140">
    <rect x="12" y="34" width="56" height="94" rx="14" fill="var(--mc-blush)" stroke="var(--mc-ink)" stroke-width="4"></rect>
    <path d="M22 60h36M22 76h24" stroke="var(--mc-ink)" stroke-width="3" stroke-linecap="round"></path>
  </svg>
  <svg viewBox="0 0 80 112" width="80" height="112">
    <rect x="16" y="42" width="48" height="58" rx="10" fill="var(--mc-yuzu)" stroke="var(--mc-ink)" stroke-width="4"></rect>
    <rect x="28" y="30" width="24" height="12" rx="6" fill="var(--mc-ink)"></rect>
  </svg>
</div>
<style>
  .illo-row{display:flex;align-items:flex-end;justify-content:center;gap:18px}
  .illo-row svg{flex:none}
</style>
```

### B3.7 Composition: text and art as one shape

The most common failure is a page that puts an illustration on the right and a wall of text on the left with nothing tying them together. Two tricks fix it without a redesign:

1. **Overlap the card.** Let the illustration sit half outside a `mc-card` and half inside. The border crossing the illustration ties the two together.
2. **Repeat one colour.** If the illustration uses mint and blush, make one word in the headline mint and one mc-chip mint. Two echoes are enough.

```html
<section class="section container">
  <div class="grid grid-2" style="align-items:center;gap:40px">
    <div>
      <p class="t-label">the shelf</p>
      <h2 class="t-h2">you already know what is in the <span class="mc-mark">cupboard</span>.</h2>
      <p class="t-sm t-muted" style="margin-top:10px;max-width:46ch">Write the date on the lid and the app
        counts down to the day the pasta runs out.</p>
      <div class="btn-row" style="margin-top:16px">
        <a class="btn btn--primary spring press" href="shelf.html">Open a sample shelf</a>
      </div>
    </div>
    <div class="mc-card mc-card--mint mc-lift" style="position:relative;display:grid;place-items:center;min-height:280px">
      <span class="mc-chip mc-chip--blush" style="position:absolute;top:-14px;right:18px;transform:rotate(6deg)">pasta: 4 days</span>
      <svg viewBox="0 0 160 200" width="160" height="200" role="img" aria-labelledby="shelf-t">
        <title id="shelf-t">two jars and a bag of pasta on a shelf</title>
        <rect x="10" y="166" width="140" height="10" rx="5" fill="var(--mc-ink)"></rect>
        <rect x="24" y="96" width="52" height="70" rx="12" fill="var(--mc-blush)" stroke="var(--mc-ink)" stroke-width="4"></rect>
        <rect x="30" y="82" width="40" height="16" rx="8" fill="var(--mc-yuzu)" stroke="var(--mc-ink)" stroke-width="4"></rect>
        <rect x="96" y="72" width="44" height="94" rx="10" fill="var(--mc-white)" stroke="var(--mc-ink)" stroke-width="4"></rect>
        <path d="M104 98h28M104 112h18" stroke="var(--mc-ink)" stroke-width="3" stroke-linecap="round"></path>
      </svg>
    </div>
  </div>
</section>
```

### B3.8 What to cut

- **Illustrations with eyes**, arms or speech bubbles.
- **More than two tints** in one drawing.
- **A second illustration on the same page** unless the page is a gallery.
- **Animated illustrations** — only auras, mc-ticker and dots move.
- **Clip-art or stock vectors** that do not match the 2px ink stroke and the fruit palette.
- **A aura behind body copy**, replaced by a solid card if the overlap is unavoidable.

---

## B4 · Pricing psychology on a playful brand

### B4.1 The tension, stated plainly

Playful brands have a pricing problem: the bounce and the mc-chips tell people the product is a toy, and toys are not worth $29 a month. The fix is not to remove the personality from the pricing page. It is to make the *numbers* the straightest thing on the page. Round, readable, and free of tricks, sitting inside the chunky geometry that makes the brand recognisable.

| the playful page keeps | the playful page drops |
|---|---|
| chunky cards, mc-lift, mc-chip callouts | countdown timers |
| a fruit colour per plan | "only 3 seats left at this price" |
| a friendly one-line plan description | fake crossed-out prices |
| a real number in mono | "was $49, now $12" when it was never $49 |
| a clear featured plan | four plans plus a "contact us" card to make three look cheap |

### B4.2 Three plans, one featured

`components.css` ships `.pricing > .plan` with `.plan--featured`. The featured plan is centred on desktop and re-ordered to the top under 900px, so the phone sees the recommended one first. Use it once.

```html
<section class="section container" aria-labelledby="b4-h">
  <div class="section-head">
    <p class="t-label">pricing</p>
    <h2 id="b4-h" class="t-h2">free until it earns its keep</h2>
    <p class="t-lede" style="max-width:48ch">Start with three clients and unlimited invoices. Move up when a fourth arrives.</p>
  </div>

  <div class="pricing">
    <article class="plan">
      <div class="plan__name">Starter</div>
      <div class="plan__price">$0<small></small></div>
      <p class="t-sm t-muted">for the first three clients</p>
      <ul class="plan__list">
        <li>3 active clients</li>
        <li>Unlimited invoices</li>
        <li>3 reminders per invoice</li>
        <li>Replies on the invoice</li>
      </ul>
      <a class="btn btn--secondary btn--block" href="signin.html">Start free</a>
    </article>

    <article class="plan plan--featured">
      <div class="plan__name">Pro <span class="badge badge--accent">Most chosen</span></div>
      <div class="plan__price">$12<small> per month</small></div>
      <p class="t-sm t-muted">for freelancers past their third client</p>
      <ul class="plan__list">
        <li>Unlimited clients</li>
        <li>Custom reminder days</li>
        <li>Late fee lines</li>
        <li>CSV export and import</li>
      </ul>
      <a class="btn btn--primary btn--block" href="signin.html">Choose Pro</a>
      <p class="t-xs muted" style="text-align:center">14 days free, then $12. Cancel in two clicks.</p>
    </article>

    <article class="plan">
      <div class="plan__name">Studio</div>
      <div class="plan__price">$29<small> per month</small></div>
      <p class="t-sm t-muted">for a small team sharing the chasing</p>
      <ul class="plan__list">
        <li>Everything in Pro</li>
        <li>5 seats included</li>
        <li>Shared reply inbox</li>
        <li>Priority support</li>
      </ul>
      <a class="btn btn--secondary btn--block" href="signin.html">Choose Studio</a>
    </article>
  </div>
</section>
```

The three lines under the plan names do more work than any badge. A plan named "Pro" tells nobody anything; "for freelancers past their third client" tells a person which one they are.

### B4.3 The four honest nudges

There are pricing nudges that work because they are true, and ones that work because they are pressure. Mochi uses only the first four.

| nudge | the true version | the dishonest version |
|---|---|---|
| anchoring | show the annual price per month beside the monthly price | show an inflated "was" price |
| default | pre-select the plan most people choose, and say so | pre-select the most expensive plan silently |
| loss framing | "2 of your 5 reminders would not send on Starter" | "You'll lose everything!" |
| social proof | "chosen by 61% of people this month" | a number that is never recalculated |
| urgency | "the January price ends on the 31st" (true, dated) | a countdown that resets per visitor |
| scarcity | "5 seats left on Studio" (true, counted) | "only 2 spots today" |

If a line cannot survive the question "how do we know this", delete it.

### B4.4 Annual pricing, written without a calculator

Show the monthly price, the annual price, and the amount saved in **money**, not percentage. "Save $24 a year" is a fact; "save 20%" makes someone open a calculator.

```html
<div class="panel" aria-labelledby="billing-h">
  <h3 id="billing-h" class="t-h3">pay for a year, save $24</h3>
  <p class="t-sm t-muted" style="margin-top:4px">$12 a month, or $120 for twelve months. Both
    include everything in Pro.</p>
  <fieldset style="margin-top:14px">
    <legend class="sr-only">Billing period</legend>
    <div class="cluster">
      <label class="check">
        <input type="radio" name="billing" id="bill-monthly" value="monthly" checked>
        <span class="check__text">Monthly<small>$12 every month</small></span>
      </label>
      <label class="check">
        <input type="radio" name="billing" id="bill-yearly" value="yearly">
        <span class="check__text">Yearly<small>$120 once · saves $24</small></span>
      </label>
    </div>
  </fieldset>
  <p class="t-xs muted" style="margin-top:10px">Cancel any time. If you cancel mid-year, the unused
    months are refunded to the card.</p>
</div>
```

That last sentence is the kind of promise a friendly brand can make, and a serious one should. If the business does not refund mid-year, write what it actually does.

### B4.5 The plan comparison table

When plans differ by more than five features, put a comparison table below the cards rather than cramming every row into each plan. Use `scope="col"`, a right-aligned price column, and a check or a short word instead of a bare tick.

```html
<div class="table-wrap card">
  <table class="table table--top">
    <caption>What each plan includes</caption>
    <thead>
      <tr>
        <th scope="col">Feature</th>
        <th scope="col">Starter</th>
        <th scope="col">Pro</th>
        <th scope="col">Studio</th>
      </tr>
    </thead>
    <tbody>
      <tr><th scope="row">Active clients</th><td>3</td><td>Unlimited</td><td>Unlimited</td></tr>
      <tr><th scope="row">Reminders per invoice</th><td>3</td><td>Up to 6, on days you pick</td><td>Up to 6</td></tr>
      <tr><th scope="row">Replies on the invoice</th><td>Included</td><td>Included</td><td>Shared inbox</td></tr>
      <tr><th scope="row">Late fee lines</th><td>—</td><td>Included</td><td>Included</td></tr>
      <tr><th scope="row">CSV export</th><td>Included</td><td>Included</td><td>Included</td></tr>
      <tr><th scope="row">Seats</th><td>1</td><td>1</td><td>5, more at $4 each</td></tr>
      <tr><th scope="row">Support</th><td>Email, 2 days</td><td>Email, 1 day</td><td>Email, same day</td></tr>
    </tbody>
  </table>
</div>
```

A dash with a real explanation ("—" meaning not included) is clearer than an empty cell. If a row matters enough to be in the table, it matters enough to explain.

### B4.6 The FAQ that stops a support ticket

Three questions on every pricing page cover the objections people actually have: what happens when I hit the limit, what happens if I cancel, and what happens to my data.

```html
<section class="section container" style="max-width:48rem" aria-labelledby="b4-faq">
  <div class="section-head">
    <p class="t-label">questions</p>
    <h2 id="b4-faq" class="t-h2">before you pick one</h2>
  </div>
  <details class="acc">
    <summary>What happens when the fourth client arrives?</summary>
    <div class="acc__body"><p>Nothing breaks. The fourth client is saved, reminders for it are paused, and the
      app shows one banner asking you to choose Pro. Your three existing clients keep their schedules.</p></div>
  </details>
  <details class="acc">
    <summary>Can I cancel without emailing anyone?</summary>
    <div class="acc__body"><p>Yes. Settings, then Billing, then Cancel. Reminders stop at the end of the month
      you have paid for and invoices stay readable for 90 days.</p></div>
  </details>
  <details class="acc">
    <summary>What happens to my invoices if I downgrade?</summary>
    <div class="acc__body"><p>All invoices and replies are kept. Only the number of active clients drops to three;
      the rest go read-only until you need them again.</p></div>
  </details>
  <details class="acc">
    <summary>Do you take a cut of what I collect?</summary>
    <div class="acc__body"><p>No. Payment links cost 1.4% plus 20 cents, which is the card processor's fee and
      is listed on every invoice. We take nothing on top.</p></div>
  </details>
</section>
```

### B4.7 Where the bounce fits on a pricing page

The pricing page is the one place to keep the motion almost out. One `mc-lift` per plan card, a `spring press` on the featured button, and the featured card's thicker border. No mc-ticker, no aura field behind the numbers, no celebration ripple on the price.

| element | motion allowed |
|---|---|
| plan card | `mc-lift` on hover only |
| featured button | `spring press` on hover |
| price | none |
| badge "Most chosen" | none, it is flat 0° |
| the closing band below | one `mc-chip` at a small rotation |

### B4.8 Pricing copy, before and after

| slot | before | after |
|---|---|---|
| page title | Plans and Pricing | free until it earns its keep |
| lede | Choose the plan that best fits your business needs. | Start with three clients and unlimited invoices. Move up when a fourth arrives. |
| column label | Professional | Pro · for freelancers past their third client |
| price suffix | /mo | per month |
| button | Get Started | Choose Pro |
| below button | Billed monthly, cancel anytime. | 14 days free, then $12. Cancel in two clicks. |
| footnote | *Terms and conditions apply | Prices include tax. Annual plans are billed once a year. |
| FAQ heading | Frequently Asked Questions | before you pick one |

### B4.9 Pricing checklist

- [ ] One featured plan, marked once, ordered first on mobile.
- [ ] Every plan has a line saying who it is for, not a list of adjectives.
- [ ] The price shown is the price paid; nothing is crossed out unless it was once real.
- [ ] The annual saving is stated in money.
- [ ] "Cancel any time" is followed by the actual mechanism.
- [ ] No countdown, no resetting scarcity, no "was" price invented for the page.
- [ ] The comparison table uses `scope` on every header cell.
- [ ] The FAQ answers the fourth-client case, the cancel case and the downgrade case.
- [ ] Motion on the pricing page is limited to hover states.
- [ ] A person can tell which plan is theirs in under ten seconds.

---

## Playbook B recap · four sentences to keep

1. **Nothing is a state if you have one message for it.** First run, cleared, no results and broken are four different screens, and the word "Oops" appears in none of them.
2. **One idea per animation.** Springs on transforms under 200px, exits shorter than entrances, and a 1ms test that proves nothing essential depends on movement.
3. **Shapes belong to the headline.** Blobs anchor an edge, illustrations hold one ink stroke and two tints, and nothing gets a face.
4. **Be playful about the brand, never about the money.** Round prices, real savings, honest nudges, and the fun lives in the card, not in the countdown.

Next: `references/playbook-c.md` for accessibility on a bouncy page, warm copy, the critique library, breakpoint behaviour and theme variations.
