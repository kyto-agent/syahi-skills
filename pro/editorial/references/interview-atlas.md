# Interview atlas · the Q&A in print and on the page

An interview is the one section where the publication's voice steps back and two people talk. The furniture is minimal (rubric, a headline in quotes, a portrait, a biog) and the editing is heavy. This atlas covers typesetting the exchange, editing a transcript into reading, the question shapes that work, and the ethical lines.

Companion files: `playbook-b.md` section 3 (markup), `copy-atlas.md` (headline patterns 6 and 25), `scripts-advanced.md` (nothing: interviews need no script).

---

## 1. The six interview formats

| format | length | furniture | best for |
|---|---|---|---|
| Q&A | 1,200 to 2,600 words | rubric, quoted headline, portrait in the rail, initials per answer | the standard feature interview |
| profile with quotes | 2,000 to 3,500 words | full feature furniture, pull quote attributed | a life story, an obituary-adjacent piece |
| single-question | 400 to 700 words | one question set as a headline, the answer in full | front of book, back page |
| roundtable | 1,500 to 2,400 words | speakers named in full on each turn | trades, councils, panels |
| annotated | 1,000 to 1,600 words | the transcript with the interviewer's notes in italic | a document, a recording, a hearing |
| refusal | 300 to 500 words | what was asked, what was answered, what was not | when a request is declined |

A publication should state which format a piece is in the running head: "Interview", "Profile", "Roundtable". A reader who expects an exchange and gets a feature feels misled.

---

## 2. The Q&A markup, with three speaker styles

### 2.1 Initials in the margin (default)

```html
<article class="container section-sm">
  <header class="running-head">
    <span class="rubric">Interview · Amara Nkemelu</span>
    <span class="running-head__date"><time datetime="2027-01-18">18 January 2027</time></span>
  </header>
  <h1 class="t-h1" style="margin-top:var(--sp-4);max-width:22ch">"we built the roof first and the walls last"</h1>
  <p class="deck" style="margin-top:var(--sp-4)">Amara Nkemelu has built clinics in three counties. She says rain decides the order of the work.</p>
  <p class="byline" style="margin-top:var(--sp-4)">Hana Suh · Nairobi · 11 min read</p>
  <div class="spread" style="margin-top:var(--sp-6)">
    <div class="well">
      <div class="qa">
        <p class="qa__q"><span class="qa__who">Even</span>You started with the roof. Why the roof?</p>
        <p class="qa__a"><span class="qa__who qa__who--a">AN</span>Because rain is the thing that stops work. Everything else can wait a week.</p>
        <p class="qa__q"><span class="qa__who">Even</span>And the walls?</p>
        <p class="qa__a"><span class="qa__who qa__who--a">AN</span>We did not know yet how many people would need them. So the walls came last.</p>
      </div>
    </div>
    <aside class="rail" aria-label="About the subject">
      <img src="images/nkemelu.jpg" alt="Amara Nkemelu in the doorway of an unfinished clinic, a roll of drawings under her arm" width="320" height="400" style="width:100%;border:1px solid var(--line)">
      <p class="t-xs t-muted" style="margin-top:var(--sp-2)">At the Kibera site, January 2027. Photograph: Idris Kamau.</p>
      <dl class="dl" style="margin-top:var(--sp-4)">
        <dt>Held at</dt><dd>Nairobi, 12 January 2027</dd>
        <dt>Length</dt><dd>72 minutes</dd>
        <dt>Edited for</dt><dd>Length and clarity</dd>
      </dl>
    </aside>
  </div>
</article>
```

### 2.2 Full names on every turn (roundtable)

```html
<div class="qa">
  <p class="qa__q"><span class="qa__who">Even</span>The audit says the boiler failed in November. When did you first know?</p>
  <p class="qa__a"><span class="qa__who qa__who--a">Hana Suh</span>The figure in the report is right; the month is not. We knew in September.</p>
  <p class="qa__a"><span class="qa__who qa__who--a">Ravi Sen</span>The November date comes from the invoice, not the repair.</p>
</div>
```

### 2.3 Annotated transcript

```html
<div class="qa">
  <p class="qa__a"><span class="qa__who qa__who--a">AN</span>We built the roof first because rain stops work.</p>
  <p class="t-xs t-muted">She holds up a drawing. The roof line is drawn in pencil; the walls in ink.</p>
  <p class="qa__a"><span class="qa__who qa__who--a">AN</span>The walls came last because we did not know how many people would need them.</p>
</div>
```

### 2.4 The typographic rules

| part | face | size | colour | measure |
|---|---|---|---|---|
| question | Source Serif, weight 600 | `--fs-body` | `--fg` | 66ch |
| answer | Source Serif, weight 400 | `--fs-body` | `--fg-2` | 66ch |
| speaker mark | Inter | 11px, tracked .14em, uppercase | `--muted` for the interviewer, `--accent` for the subject | 52px column |
| annotation | Inter | `--fs-xs` | `--muted` | 60ch |
| gap between turns | 16px | — | — | — |

The subject's mark carries the accent because the accent budget is spent on the person being interviewed. The interviewer's mark never does.

---

## 3. Editing a transcript into reading

A verbatim transcript of 72 minutes runs to about 9,000 words. A published interview is 2,000. The edit is where the craft is.

### 3.1 The six edits, in order

1. **Cut the machinery.** "So, um, right, let me ask you this" becomes the question, stated once, cleanly.
2. **Merge the repetitions.** An answer said three times in different words is printed once, in the clearest version.
3. **Keep the hesitations that mean something.** A pause before an answer about a death stays; a pause before a statistic does not.
4. **Restore the question's order.** Ask about the roof first because the roof comes first in the reader's mind, even if it came third in the room.
5. **Check every quotation.** Answers are quotations: the fact-checker checks them against the recording, word for word.
6. **Note the edit.** "This conversation has been edited for length and clarity" goes in the credits, once.

### 3.2 What the edit may change

| may change | may not change |
|---|---|
| remove filler, false starts, repeated words | the speaker's opinion |
| reorder answers to follow the reader's logic | the meaning of a sentence, even slightly |
| shorten a question that rambled in the room | a number, a name, a date |
| merge three answers on one topic into one | put words into the mouth to improve the grammar |
| add the word [inaudible] or [laughs] | add an adjective the speaker did not use |

### 3.3 Brackets, ellipses and the honest transcript

| device | use | example |
|---|---|---|
| `[laughs]` | a non-verbal cue that matters | "We had no money. [laughs] None." |
| `[…]` | a cut inside one answer, mid-quotation | "We knew in September […] and we told the board in October." |
| `[sic]` | never | rewrite the sentence or quote it as spoken |
| `—` | an interruption, in a roundtable | "That's not what the audit—" |
| `[name withheld]` | a source who cannot be named | "It came from [name withheld], who still works there." |

The house rule on cuts inside an answer: **no more than one `[…]` per answer**, and never to invert the speaker's meaning.

---

## 4. Question shapes

| shape | example | when | risk |
|---|---|---|---|
| the plain question | "You started with the roof. Why the roof?" | almost always | none |
| the number question | "Forty separate tasks. Which was slowest?" | data-heavy subjects | sounds like a quiz if overused |
| the pre-empted question | "You've said the audit was wrong. Where is it wrong?" | when the subject has a public position | can sound hostile |
| the quote-back | "Your report says the walls came last. Is that still your view?" | testing a position | needs the source in hand |
| the slow question | "What did you do on the Tuesday?" | emotional ground, colour | takes three follow-ups |
| the closing question | "What happens to the drawings now?" | ending on the object of the story | fades if not sharp |
| the hypothetical | "If you started again tomorrow, what would you build first?" | end of an interview | cheap; use once at most |
| the non-question | silence, then the notepad | prompting the subject to continue | none, if you can hold it |

Never ask two questions in one turn. The subject answers the easier one and the reader loses the harder one.

---

## 5. The interview furniture in detail

### 5.1 The headline

Three shapes are allowed:

```html
<!-- the quote: a line from the answer, verbatim, lowercase -->
<h1 class="t-h1">"we built the roof first and the walls last"</h1>

<!-- the question, edited: the interviewer's question as a statement of focus -->
<h1 class="t-h1">why the roof came first</h1>

<!-- the subject: a person, a job and a number -->
<h1 class="t-h1">Amara Nkemelu has built 14 clinics and one argument</h1>
```

A quote headline must be a real quotation from the printed answer, spelled as printed, and it must appear inside the piece (so a reader who came for the line finds it).

### 5.2 The rail

| item | content | note |
|---|---|---|
| portrait | 4:5, 220 to 320px | one image; the subject's face, at work, not in a chair |
| caption | who, where, when, credit | `--fs-xs`, `--muted` |
| held at | place and date | `dl` |
| length | minutes in the room | truthful: a 72-minute interview that reads in 11 minutes |
| edited for | "Length and clarity" | once |
| the interviewer | one sentence | at the foot of the rail, not the top |
| links | the work the subject mentions | 2 to 4, in `.toc` style |

### 5.3 The pull quote

One, taken from an answer, attributed inside the `cite`:

```html
<blockquote class="pullquote">
  We built the roof first because rain is the thing that stops work.
  <cite>Amara Nkemelu</cite>
</blockquote>
```

The `cite` on a pull quote gives the speaker's name; in a Q&A, the initials in the margin are for readers following the turn, and the `cite` is for a reader who has scrolled straight to the quote.

---

## 6. The portrait direction

| shot | crop | notes |
|---|---|---|
| at work | 4:5, hands and face | the subject doing something, not looking at the camera |
| in the doorway | 4:5, full figure small | architectural, frames the subject against the place |
| the object | 1:1, 120px | the drawing, the lamp, the letter — a detail to anchor the rail |
| two people | 3:2, no crop | a roundtable's subject and interviewer |
| archive | 3:2, sepia as printed | always a caption with box number |

```html
<figure class="figure">
  <img src="images/nkemelu-drawing.jpg" alt="A pencil drawing of a clinic roof line on graph paper, held in one hand" width="640" height="480" style="width:100%;border:1px solid var(--line)">
  <figcaption>The roof line in pencil, the walls in ink. Drawing: Amara Nkemelu.</figcaption>
</figure>
```

Three portrait rules: the subject is captioned with a name and a place; the interviewer is not photographed unless the piece is a conversation between two named people; no portrait is reused across two issues without a note in the caption ("from Issue 05").

---

## 7. Interview rights and ground rules

| question | house answer |
|---|---|
| who approves the copy? | the editor approves the edit; the subject is offered a read-back of quotations only |
| can the subject see the piece before publication? | no; quotations can be checked against the recording |
| what is agreed before the recorder starts? | on the record unless stated, the format, the approximate length, who else is being asked |
| what happens to the recording? | kept for twelve months, then deleted; the transcript is the record |
| can a subject withdraw? | yes, before publication; after publication by written request, handled as a note on the piece |
| minors | interviewed with a parent present and named in the caption as "with a parent present" |
| an answer given off the record | never printed, not even as "a source close to" |

A ground-rules line that appears in the credits, when unusual terms apply:

```html
<p class="credit-line">This interview was recorded on 12 January 2027. Ms Nkemelu checked the quotations; she did not see the piece before publication.</p>
```

---

## 8. The "single question" back page

A back-page interview is one question, set large, and the answer in full. It is the cheapest piece in the issue and the most-read.

```html
<article class="container section-sm" style="max-width:64ch;margin-inline:auto">
  <p class="rubric">One question</p>
  <h1 class="t-h2" style="margin-top:var(--sp-3);font-size:clamp(1.9rem,3.6vw,2.6rem)">What does the bus route owe the docks?</h1>
  <div class="ed-body" style="margin-top:var(--sp-5)">
    <p class="dropcap">The route existed for the docks. It ran for shift change, which is why it still runs at twenty past midnight, and why the petition was collected at one gate by six people who knew exactly where to stand.</p>
    <p style="margin-top:var(--sp-4)">A timetable is a promise with a number on it. When the number changes, the promise has changed.</p>
  </div>
  <p class="byline" style="margin-top:var(--sp-4)">Hana Suh, driver, Route 19 · 4 min read</p>
</article>
```

---

## 9. Interview checklist

| check | pass |
|---|---|
| format named in the running head | yes |
| headline is a real quotation or a real focus, not a paraphrase | yes |
| deck names who the subject is and what they do | yes |
| byline names interviewer, place and read time | yes |
| rail carries portrait, caption with credit, date, length, edit note | yes |
| questions are edited into clean sentences, one idea each | yes |
| answers are checked against the recording | yes |
| one `[…]` per answer at most | yes |
| one pull quote, attributed with the speaker's name | yes |
| annotation lines are in Inter, not italic serif | yes |
| no portrait of the interviewer unless both are named | yes |
| read-back note stated in the credits where unusual terms apply | yes |
| piece reads correctly at 390 with speaker marks above each turn | yes |

At 640 and below the speaker mark moves above the turn, so the Q&A reflows as a plain sequence:

```css
@media(max-width:640px){
  .qa__q,.qa__a{padding-left:0}
  .qa__who{position:static;display:block;width:auto;margin-bottom:4px}
}
```
