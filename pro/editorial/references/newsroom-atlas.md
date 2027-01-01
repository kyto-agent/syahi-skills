# Newsroom atlas · planning, fact-checking and publishing a publication

Design is half of a publication. The other half is the week that puts an issue together: the flatplan, the word budget, the fact-check, the corrections policy and the publishing checklist. This atlas is the operational side of the editorial style, and the places where a web page has to carry print's obligations.

It applies to a four-issue-a-year magazine, a weekly city paper, a student paper and a quarterly journal alike; the numbers change, the order does not.

---

## 1. The issue flatplan

A flatplan is the map of an issue: a grid of spreads, each with a page number, a section, a headline or a placeholder and a status. Print sets it out as boxes; the web version is a table.

```html
<div class="table-wrap">
  <table class="table table--compact table--ruled">
    <caption>Issue 07 flatplan · 96 pages · status at Wednesday 18:00</caption>
    <thead>
      <tr><th scope="col" class="num">Page</th><th scope="col">Section</th><th scope="col">Piece</th><th scope="col">Words</th><th scope="col">Status</th></tr>
    </thead>
    <tbody>
      <tr><td class="num">1</td><td>Cover</td><td>The co-op that saved the steelworks</td><td class="num">—</td><td><span class="status status--ok"><i class="dot dot--ok"></i>Ready</span></td></tr>
      <tr><td class="num">2</td><td>Masthead</td><td>Contents, contributors</td><td class="num">240</td><td><span class="status status--ok"><i class="dot dot--ok"></i>Ready</span></td></tr>
      <tr><td class="num">3</td><td>Editor</td><td>From the editor</td><td class="num">420</td><td><span class="status status--ok"><i class="dot dot--ok"></i>Ready</span></td></tr>
      <tr><td class="num">6</td><td>Front of book</td><td>The 19 bus gets a later last service</td><td class="num">120</td><td><span class="status status--ok"><i class="dot dot--ok"></i>Ready</span></td></tr>
      <tr><td class="num">7</td><td>Front of book</td><td>A winter tomato worth the name</td><td class="num">130</td><td><span class="status status--warn"><i class="dot dot--warn"></i>Copy edit</span></td></tr>
      <tr><td class="num">14</td><td>Feature</td><td>The co-op that saved the steelworks</td><td class="num">4,200</td><td><span class="status status--warn"><i class="dot dot--warn"></i>Fact-check</span></td></tr>
      <tr><td class="num">22</td><td>Reportage</td><td>Six hours on the night bus</td><td class="num">3,100</td><td><span class="status status--danger"><i class="dot dot--danger"></i>Art outstanding</span></td></tr>
      <tr><td class="num">30</td><td>Essay</td><td>Waiting rooms I have known</td><td class="num">2,600</td><td><span class="status status--ok"><i class="dot dot--ok"></i>Ready</span></td></tr>
      <tr><td class="num">38</td><td>Review</td><td>Harbour Canteen, reviewed</td><td class="num">840</td><td><span class="status status--ok"><i class="dot dot--ok"></i>Ready</span></td></tr>
      <tr><td class="num">42</td><td>Letters</td><td>Letters, edited</td><td class="num">620</td><td><span class="status status--warn"><i class="dot dot--warn"></i>Holding</span></td></tr>
    </tbody>
  </table>
</div>
```

Flatplan rules:

1. Every piece has a page, a word count and a status word — never a percentage, never a colour alone.
2. Status vocabulary is fixed: **Pitched**, **Draft**, **Copy edit**, **Fact-check**, **Art outstanding**, **Ready**, **Holding**.
3. The cover is planned last, not first: a cover chosen before the pieces exist is a guess.
4. A page without a piece is a design page (contents, contributor list, colophon), not a hole.
5. The flatplan is public inside the publication; readers never see it.

---

## 2. Word budgets by section

| section | words | ± tolerance | counted where |
|---|---|---|---|
| Front of book item | 80 to 200 | ±20 | body only, no captions |
| Review | 400 to 1,100 | ±100 | body only |
| Column | 600 to 1,000 | ±50 | body only |
| Interview | 1,200 to 2,600 | ±200 | questions and answers |
| Obituary | 300 to 900 | ±100 | body only |
| Feature | 1,800 to 5,000 | ±400 | body, excluding notes |
| Data essay | 1,200 to 2,800 | ±200 | body plus method box |
| Essay | 1,500 to 3,500 | ±300 | body, excluding epigraph |

Two rules about budgets: **the budget is agreed before the draft**, and **overruns are cut, not pushed into a second piece**. A 5,400-word feature in a 5,000-word slot is 400 words that the fact-checker will not have time to check.

---

## 3. The week, hour by hour

A four-issue-a-year magazine's last week looks like this. A weekly paper compresses the same steps into two days.

| day | morning | afternoon | decision needed |
|---|---|---|---|
| Friday, minus 5 weeks | briefs signed off; word budgets set | illustration briefed | which pieces are in the issue |
| Friday, minus 4 weeks | first drafts in | legal read of anything with a named company | what gets cut if a draft fails |
| Friday, minus 3 weeks | copy edit | fact-check begins | whether the cover idea survives |
| Friday, minus 2 weeks | fact-check closes | photographs in | which piece leads |
| Friday, minus 1 week | flatplan locks | typesetting | final page count and print run |
| Monday | proof one | corrections to the proof | nothing new enters the issue |
| Wednesday | proof two signed | site pages built | the issue is closed |
| Thursday | print | web goes live at 07:00 | launch posts written the day before |

The rule that keeps it honest: **nothing new enters after proof one.** A late piece is the next issue's problem, not this one's.

---

## 4. The fact-check workflow

| step | who | record | passes when |
|---|---|---|---|
| 1. Annotation | writer | every number, name, date and quote underlined in the copy | every factual claim has a source |
| 2. Source check | fact-checker | a source note per claim: document, person, date | no claim rests on the writer's memory |
| 3. Independent check | second reader | the 10% of claims that matter most, verified again | two people have seen the key numbers |
| 4. Quote check | fact-checker | recording or transcript timestamp | the quote matches word for word |
| 5. Legal read | editor | a note in the margin of anything involving a living person or a company | a second opinion is on file |
| 6. Sign-off | editor | name and date on the checked copy | the checker's name is on the piece |

The check sheet that travels with a feature:

```html
<div class="panel" style="max-width:62ch">
  <p class="t-label">Fact-check sheet</p>
  <dl class="dl" style="margin-top:var(--sp-3)">
    <dt>Piece</dt><dd>The co-op that saved the steelworks</dd>
    <dt>Claims checked</dt><dd>34 of 34</dd>
    <dt>Key numbers</dt><dd>240 owners · £4.1m turnover · 1991 reopening</dd>
    <dt>Quotes checked</dt><dd>7 of 7 against the recording</dd>
    <dt>Checked by</dt><dd>Hana Suh</dd>
    <dt>Date closed</dt><dd><time datetime="2027-03-01">1 March 2027</time></dd>
  </dl>
</div>
```

### 4.1 What always gets checked

| claim type | example | source required |
|---|---|---|
| a number | "240 owners" | register, accounts or interview note |
| a date | "2 May 1991" | document image or archive record |
| a name and title | "the personnel manager, Ada Bell" | the letter itself |
| a quote | "we built the roof first" | recording transcript |
| a superlative | "the last furnace in the county" | two sources, or cut |
| a comparison | "twice the cost of the bus" | both figures, same base year |
| a causal claim | "the closure killed the town" | attributed to someone, or argued in the piece |

Superlatives are where publications lose trust. "The largest", "the first", "the last" are cut unless two independent sources agree.

---

## 5. Corrections policy

| rule | detail |
|---|---|
| never delete | the correction is appended to the piece, dated |
| state both versions | "An earlier version said X. The correct figure is Y." |
| say how it was found | only where it matters: "a reader wrote in" |
| name the date | in the heading, in `<time datetime>` |
| update the live page | the article shows the correction at the foot, permanently |
| the log | every correction appears in a dated log on its own page |
| print | corrections in print go in the next issue, same wording |
| push | a correction never edits the headline without a note in the log |

```html
<div class="alert" role="note" style="max-width:62ch">
  <div>
    <strong class="alert__title">Correction, <time datetime="2027-03-06">6 March 2027</time></strong>
    <p>An earlier version said the plant employed 3,400 people at closure. The plant ledger records 3,700. The figure has been corrected above, and we are grateful to the reader who wrote in.</p>
  </div>
</div>
```

---

## 6. Rights, images and permissions

| item | who holds it | what the page shows | what the file records |
|---|---|---|---|
| staff photograph | the publication | "Photograph: Idris Kamau for Even" | camera file, date, place |
| commissioned illustration | licence, one issue and web | "Illustration: Anneke Voss" | brief, invoice, licence term |
| archive photograph | the archive | "From the county archive, box 44" | collection, box, item number |
| agency photograph | the agency | "Photograph: agency name" | licence number, expiry |
| reader photograph | the reader, licensed | "Photograph: J. Fenn" | the email granting licence |
| map or diagram | the publication | "Even drawing" | source data, drawn date |
| book cover | the publisher | "Cover: publisher" | permission request on file |

Two habits worth keeping: **every image has a credit line in the caption**, and **the licence file is part of the piece's folder**, not a shared drive nobody opens. If a photograph has no recorded licence, it does not publish.

---

## 7. Publishing checklist, per piece

| # | check | where |
|---|---|---|
| 1 | headline in sentence case where the style uses it; no full stop unless it is a sentence | `<h1>` |
| 2 | deck adds information; absent on reviews if the verdict carries it | `.deck` |
| 3 | byline names a person, place and read time where relevant | `.byline` |
| 4 | measure 58 to 68ch in the well | `.ed-body` |
| 5 | drop cap on the first paragraph only, starting with a letter | `::first-letter` |
| 6 | crossheads every 500 to 700 words | `<h2>` |
| 7 | one pull quote, copied exactly, attributed where needed | `.pullquote` |
| 8 | every figure numbered, captioned with a takeaway, credited and sourced | `.figure` |
| 9 | notes numbered, linked, back-linked | `.notes` |
| 10 | tags below the credits | `.tag-row` |
| 11 | correction field empty and ready | `.alert[role=note]` |
| 12 | validator and contrast scripts pass | terminal |
| 13 | screenshots at 1280, 768, 390, 320 checked | browser |
| 14 | page published with the issue date, not the copy date | CMS |

---

## 8. The issue's web side

A print issue and its web pages come from the same flatplan. Five things must match:

| item | print | web |
|---|---|---|
| order | page numbers ascend | contents page in the same order |
| titles | identical wording | identical, no SEO rewrite that changes meaning |
| author | as printed | same byline, same spelling |
| numbers | fact-check sheet | the same numbers in the body and the figures |
| page references | "p. 14" | the same reference in the running head or caption |

```yaml
# one issue's contents, as data. The contents page and the print flatplan both read this file.
issue: 07
season: Spring
year: 2027
pages: 96
pieces:
  - page: 14
    section: Feature
    title: The co-op that saved the steelworks
    author: Ravi Sen
    words: 4200
    status: ready
  - page: 22
    section: Reportage
    title: Six hours on the night bus
    author: Marta Oyelaran
    words: 3100
    status: art-outstanding
  - page: 38
    section: Review
    title: Harbour Canteen, reviewed
    author: Marta Oyelaran
    words: 840
    status: ready
```

---

## 9. Metrics worth collecting

| metric | how | what it tells you | ignore it if |
|---|---|---|---|
| read-to-end rate on features | scroll depth at 90% | whether the measure and the length work | the piece is under 800 words |
| time to first recipe / first click | analytics event | whether the index is scannable | — |
| subscriptions from a specific piece | UTM on the subscribe band | which pieces convert | the band was not on the piece |
| letter submissions per issue | inbox count | whether the pages invite reply | the issue was three months ago |
| corrections per 1,000 words | log count | whether the fact-check is working | you stopped logging them |
| archive searches with no results | search log | what the index is missing | — |
| returns per issue | shop or distributor | whether the run is right | you sell through one shop |
| unsubscribes after a letter | list tool | whether the send frequency is felt | the letter had no send date in it |

Numbers that never appear on a page: vanity impressions, "engagement", shares without an action. The editorial style's metric is whether a reader reads to the end and writes back.

---

## 10. A small team's week, in five jobs

| job | time | what it covers |
|---|---|---|
| editor | 2 days a week | briefs, flatplan, legal read, sign-off |
| staff writer | 4 days | one feature and two front-of-book items per issue |
| sub-editor | 2 days | copy edit, fact-check, headlines, captions |
| designer | 2 days | typesetting, figures, web build from the same plan |
| photographer | per commission | 1 to 2 days per feature, licensed for print and web |

A four-issue-a-year magazine of 96 pages runs on roughly 2.5 full-time roles. The numbers are worth writing down: they are the reason the word budgets exist.

---

## 11. When the issue goes wrong

| problem | first move | never |
|---|---|---|
| a fact-check fails on the cover piece | pull the claim from the headline, keep the piece | print the number and correct later |
| a photograph's licence lapses | replace the plate, re-run the caption credit | use it and send a cheque after |
| a piece is 1,200 words over budget | cut the slowest section, not the quotes | shrink the type to fit |
| the printer misses the date | publish the web pages on time, print next week | delay the web to match the print |
| a person named in a piece objects | legal read before publication; after publication, a correction and a reply | silently delete the paragraph |
| a letter accuses the publication of bias | print it, answer it in the editor's note | leave it out |
| a contributor is paid late | pay on acceptance, then talk about the process | change the terms retrospectively |

---

## 12. The one-page publishing contract

Between the publication and every writer:

1. Payment on acceptance, at the rate stated in the brief.
2. The fact-check sheet exists for every piece over 1,200 words.
3. Every piece is checked by a second reader before it closes.
4. Corrections are appended, dated and logged.
5. A writer can see the edit before the piece closes.
6. Two revisions are included; a third is a new brief.
7. The licence is for print and web, one publication, no AI training use.
8. If the piece is cut after acceptance, it is paid at 50% and the brief is renegotiated in writing.

Those eight lines fit on a page, which is the point. A contract a writer cannot read in two minutes is not a contract, it is a disclaimer.
