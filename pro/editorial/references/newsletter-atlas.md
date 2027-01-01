# Newsletter atlas · the Thursday letter

A publication's newsletter is a letter from the editor, set in the same voice, sent on a fixed day at a fixed time from a fixed address. In the browser it is a four-field signup block and an archive of issues; in the inbox it is a single-column letter that looks like the page it came from.

`email.md` covers the HTML email rules for clients; this atlas is the editorial half: cadence, structure, the browser-side signup and archive, subject lines and the metrics that matter.

---

## 1. The letter, in one table

| property | value | why |
|---|---|---|
| day and time | Thursday, 07:00 | stated in the signup hint and kept every week |
| length | about 600 words | readable in four minutes, on a phone, before work |
| from | Even <letter@evenmag.test> | one address, never a person's |
| reply-to | desk@evenmag.test | a reply is a letter and is read |
| structure | greeting, editor's note, the story, the number, the weekend read, reply prompt, footer | same order every week |
| subject | No. 48 · The bus that wasn't there | number, middle dot, the piece |
| preheader | The timetable, the petition, and the council's reply. | finishes the subject, never repeats it |
| unsubscribe | one click, plus a mailto | a requirement |
| archive | every letter on the site, same week | readers find it again |
| paid wall | none: the letter is free, the archive is free, the issues are paid | the letter is the front door |

---

## 2. The structure of an issue, block by block

```html
<article class="container section-sm" style="max-width:62ch;margin-inline:auto">
  <header class="running-head">
    <span class="rubric">The Thursday letter</span>
    <span class="running-head__issue">No. 48</span>
    <span class="running-head__date"><time datetime="2027-03-12">12 March 2027</time></span>
  </header>

  <p class="t-sm" style="margin-top:var(--sp-5)">Hello,</p>

  <div class="ed-body" style="margin-top:var(--sp-3)">
    <p>The council says it never received the petition. Six people collected 2,100 signatures at one gate, in shifts, over nine days, and they have the sheets.</p>
    <p style="margin-top:var(--sp-4)">This week's letter is about that gap: what the city hears and what it is sent.</p>
  </div>

  <h2 class="t-h3" style="margin-top:var(--sp-6)">The story</h2>
  <p class="t-sm t-fg2" style="margin-top:var(--sp-2)">
    <a href="https://evenmag.test/feature-nightbus.html">Six hours on the night bus</a> — Marta Oyelaran rode the Route 19 from the hospital gate to the docks and back, twice.
  </p>

  <div class="panel" style="margin-top:var(--sp-5)">
    <p class="t-label">This week's number</p>
    <p class="facts" style="margin-top:var(--sp-2);display:block;border:0;padding:0">
      <span class="fact"><b style="font-size:clamp(2rem,4vw,2.6rem)">2,100</b></span>
    </p>
    <p class="t-sm t-fg2">Signatures collected in nine days at the dock gate. The council's register has no entry for them.</p>
  </div>

  <h2 class="t-h3" style="margin-top:var(--sp-6)">One thing to read at the weekend</h2>
  <p class="t-sm t-fg2" style="margin-top:var(--sp-2)">
    <a href="https://evenmag.test/essay-waiting-rooms.html">Waiting rooms I have known</a> — Hana Suh on four decades of seats, windows and a clock that is always fast.
  </p>

  <hr class="rule" style="margin:var(--sp-6) 0">

  <p class="t-sm t-fg2">Reply to this letter and it lands on the letters page. Letters run to 150 words and we print about nine an issue.</p>
  <p class="byline" style="margin-top:var(--sp-4)">Hana Suh · Editor, Even</p>
</article>
```

| block | words | job | rule |
|---|---|---|---|
| running head | — | issue number and date | never a logo image |
| greeting | 1 | "Hello," — no name merge | a bad merge is worse than no name |
| editor's note | 70 to 110 | why this story this week, first person | the only place "I" appears |
| the story | 25 to 40 | headline, who wrote it, one line on what happens | one link, to the piece |
| the number | 15 to 30 | one figure, big, with a sentence | the figure is in the piece |
| the weekend read | 20 to 35 | one link, why it matters | one, never three |
| reply prompt | 20 to 30 | invite a letter, state the limit | same wording every week |
| signature | — | name, role, publication | no avatar |

---

## 3. The signup block, on the page

```html
<section class="container section-sm">
  <div class="panel" style="max-width:62ch">
    <p class="rubric">The Thursday letter</p>
    <h2 class="t-h3" style="margin-top:var(--sp-2)">One story, one number and one thing to read at the weekend.</h2>
    <p class="t-sm t-fg2" style="margin-top:var(--sp-3)">Sent on Thursdays at 07:00. About 600 words. Unsubscribe link in every one.</p>
    <form class="stack" action="subscribe.html" method="get" novalidate style="margin-top:var(--sp-4)">
      <div class="field">
        <label class="field__label" for="nl-email">Email address</label>
        <input class="input" id="nl-email" name="email" type="email" autocomplete="email" required aria-describedby="nl-hint">
        <p class="field__hint" id="nl-hint">No forwarding to anyone else. One sender address, always the same.</p>
      </div>
      <button class="btn btn--primary" type="submit">Send me the letter</button>
    </form>
  </div>
</section>
```

| rule | detail |
|---|---|
| one field | email only; a name field halves the signups and adds nothing |
| frequency stated | "Thursdays at 07:00" — a reader cannot consent to an unnamed frequency |
| length stated | "About 600 words" |
| unsubscribe stated | "Unsubscribe link in every one" |
| landing on the page | the panel sits after the third section or in the rail; never a popup |
| where else it appears | the footer of every page, one line: "Get the Thursday letter" |

---

## 4. Confirmation and welcome

Two emails, each short.

| email | subject | body |
|---|---|---|
| confirmation | Confirm you want the Thursday letter | One link. "Press this and you are on the list. The next letter goes out on Thursday at 07:00." |
| welcome (after confirm) | You are on the list | "The next letter goes out on 19 March. Reply to any letter and it lands on the letters page." |

Confirmation is a double opt-in: it protects the reader's inbox and the publication's sender reputation. A signup that does not confirm is a list that will be marked as spam within a month.

---

## 5. The archive page

```html
<section class="container section-sm">
  <header class="running-head">
    <span class="rubric">The Thursday letter</span>
    <span class="running-head__issue">Archive</span>
  </header>
  <h1 class="t-h2" style="margin-top:var(--sp-4)">every letter, oldest to newest</h1>
  <p class="t-sm t-fg2" style="margin-top:var(--sp-3);max-width:56ch">Forty-eight letters, one a week, sent at 07:00. Free to read; the issues are paid.</p>
  <ol class="index-list" role="list" style="margin-top:var(--sp-5)">
    <li class="index-row">
      <a class="index-row__title" href="letter-48.html">No. 48 · The bus that wasn't there</a>
      <span class="index-row__meta">Thursday letter</span>
      <span class="index-row__meta index-row__meta--num">12 Mar</span>
    </li>
    <li class="index-row">
      <a class="index-row__title" href="letter-47.html">No. 47 · The smallest clinic in the county</a>
      <span class="index-row__meta">Thursday letter</span>
      <span class="index-row__meta index-row__meta--num">5 Mar</span>
    </li>
    <li class="index-row">
      <a class="index-row__title" href="letter-46.html">No. 46 · What the census kept</a>
      <span class="index-row__meta">Thursday letter</span>
      <span class="index-row__meta index-row__meta--num">26 Feb</span>
    </li>
    <li class="index-row">
      <a class="index-row__title" href="letter-45.html">No. 45 · A winter tomato worth the name</a>
      <span class="index-row__meta">Thursday letter</span>
      <span class="index-row__meta index-row__meta--num">19 Feb</span>
    </li>
  </ol>
</section>
```

Archive rules: every issue numbered in the title; the date in a `<time>`; the letter's own page follows the same `62ch` measure as the email; no wall on the archive; one signup block at the foot of an archived letter.

---

## 6. Subject lines

| pattern | example | note |
|---|---|---|
| the number and the piece | No. 48 · The bus that wasn't there | the default: 42 characters, scannable |
| the number and the number | No. 47 · 94 minutes in a waiting room | for a data week |
| the number and the place | No. 46 · Consett, 1980 | for reportage |
| the number and a quote | No. 45 · "we built the roof first" | for an interview |
| the number and the season | No. 44 · Winter, and the people who work it | for an issue week |
| plain, rare | The letter is off this week | once a year at most: illness, holiday |

Never: emoji, "Don't miss", "Last chance", ALL CAPS, a question, a pun on the publication's name, or a subject without the issue number.

---

## 7. Footer and preferences

```html
<footer class="footer">
  <div class="container">
    <p class="t-xs t-muted">You are getting this because you subscribed to the Thursday letter.</p>
    <p class="t-xs t-muted" style="margin-top:var(--sp-2)">
      <a href="https://evenmag.test/preferences.html">Change address</a> ·
      <a href="https://evenmag.test/unsubscribe.html">Unsubscribe</a> ·
      <a href="https://evenmag.test/letter-48.html">Read on the web</a>
    </p>
    <p class="t-xs t-muted" style="margin-top:var(--sp-3)">Even · 14 Bridge Street, Sunderland · evenmag.test</p>
  </div>
</footer>
```

Unsubscribe is one click, no survey required, no "are you sure?" wall. The confirmation page says what happened and nothing else: "You are off the Thursday letter. Nothing else changes."

---

## 8. Spellings and house style in the letter

| thing | rule |
|---|---|
| greeting | "Hello," with a comma, on its own line |
| sign-off | name, role, publication — no "Best wishes" |
| links | the headline is the link text, never "click here" |
| capitalisation | sentence case for headings |
| numbers | the same house style as the page |
| emoji | never |
| images | one at most (the issue cover on an issue week), with alt text |
| tracking | one pixel on the archive link, none else |
| plain text version | the same words, links written as URLs |

---

## 9. What the letter never does

| never | why |
|---|---|
| sells a sale | the letter is a letter |
| asks for money every week | the subscribe line appears in issue weeks only |
| hides the unsubscribe | one click, in the footer, on every letter |
| uses a merged first name | a bad merge is worse than no name |
| sends twice in a week | cadence is the promise |
| sends without a confirmation step | sender reputation |
| forwards to a friend by default | forwarding is the reader's choice |
| puts a paid wall on the archive | the letter is the front door |

---

## 10. Metrics and what to do with them

| metric | good | what it means | action |
|---|---|---|---|
| open rate | 40 to 55% | the subject and the day are right | under 30%: change the subject pattern, not the day |
| click-through on the story | 5 to 12% | the letter's promise is being kept | under 3%: the story line is vague |
| reply rate | 0.2 to 1.5% | readers feel they can write back | zero replies for a month: the prompt is hidden |
| unsubscribe rate per send | under 0.3% | cadence is right | over 0.5%: a send without consent, or two in a week |
| spam complaints | under 0.02% | the list is clean | any spike: check the confirmation step |
| letters submitted per month | 3 to 10 | the letter feeds the page | none: the prompt needs a person, not a form |

Open rates are unreliable since privacy changes; click-through and replies are the numbers worth reading.

---

## 11. The letter's calendar

| week of the issue | letter content |
|---|---|
| two weeks before | the flatplan's lead piece, teased with one number |
| one week before | the cover, the contributor list, the preorder link |
| issue week | the lead story, the number, and a link to the issue contents |
| the week after | the letters the issue generated |
| three quiet weeks | one story, one number, one weekend read — the default |

The letter exists every week, not only when an issue is out. An irregular letter is a list that fades.

---

## 12. Newsletter review checklist

| check | pass |
|---|---|
| same day, same time, same from-address every week | yes |
| issue number in the subject, after a middle dot | yes |
| preheader finishes the subject | yes |
| greeting, editor's note, story, number, weekend read, prompt, signature | yes |
| under 700 words | yes |
| one link to the story, one to the weekend read | yes |
| frequency, length and unsubscribe stated at signup | yes |
| double opt-in confirmation | yes |
| unsubscribe one click, no survey | yes |
| archive of every letter, free | yes |
| sample issue, one photographer, never two | yes |
| no emoji, no "don't miss", no merged first name | yes |
| plain text version exists and matches | yes |
| the letter reads correctly on a phone at 390 | yes |
