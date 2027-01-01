# Blocks library · dotmatrix

Sixty copy-paste blocks, each with its structure, markup skeleton, the tokens it reads and the checks it must pass.

**Style:** a monochrome hardware interface: dot-matrix display, red indicator, OS widget frames and barcode rules. **Tier:** pro. **Ground:** `--dt-bg` · **Surface:** `--dt-surface` · **Ink:** `--dt-ink` · **Accent:** `--dt-red`.

---

## 01. hero centre

**What it is.** A hero centre block for pages built in the dotmatrix style.

**Structure.**

```
[hero centre]
label / eyebrow (optional, one line)
heading (one claim)
lede (max two sentences)
body (cards, rows, table or artifact)
action (one primary, optional secondary)
```

**Markup skeleton.**

```html
<section class="section container" aria-labelledby="b1-h">
  <p class="t-label">hero centre</p>
  <h2 id="b1-h" class="t-h2">Replace with the real heading</h2>
  <p class="t-lede" style="margin-top:10px">One sentence that adds a fact.</p>
  <div class="block-hero-centre" style="margin-top:24px">
    <!-- real content: cards, rows, artifact -->
  </div>
  <div class="btn-row" style="margin-top:24px"><a class="btn btn--primary" href="#">Primary action</a></div>
</section>
```

**Tokens read.** ground `var(--bg)`, surface `var(--surface)`, border `var(--line)`, ink `var(--fg)`, secondary `var(--fg-2)`, accent `var(--accent)`, radii `var(--radius-ctl)` and `var(--radius-panel)`.

**Copy rules.**

- heading names the subject in plain words
- lede adds one fact, not a repeat of the heading
- action label starts with a verb

**Responsive.** Stack under 640px; hide decorative layers under 640px only when they carry no meaning.

**Checks.**

- [ ] no horizontal scroll at 320, 390 and 1280px
- [ ] contrast measured on every text pair
- [ ] keyboard reachable and focus visible
- [ ] empty state present if the block shows data

---

## 02. hero split

**What it is.** A hero split block for pages built in the dotmatrix style.

**Structure.**

```
[hero split]
label / eyebrow (optional, one line)
heading (one claim)
lede (max two sentences)
body (cards, rows, table or artifact)
action (one primary, optional secondary)
```

**Markup skeleton.**

```html
<section class="section container" aria-labelledby="b2-h">
  <p class="t-label">hero split</p>
  <h2 id="b2-h" class="t-h2">Replace with the real heading</h2>
  <p class="t-lede" style="margin-top:10px">One sentence that adds a fact.</p>
  <div class="block-hero-split" style="margin-top:24px">
    <!-- real content: cards, rows, artifact -->
  </div>
  <div class="btn-row" style="margin-top:24px"><a class="btn btn--primary" href="#">Primary action</a></div>
</section>
```

**Tokens read.** ground `var(--bg)`, surface `var(--surface)`, border `var(--line)`, ink `var(--fg)`, secondary `var(--fg-2)`, accent `var(--accent)`, radii `var(--radius-ctl)` and `var(--radius-panel)`.

**Copy rules.**

- heading names the subject in plain words
- lede adds one fact, not a repeat of the heading
- action label starts with a verb

**Responsive.** Stack under 640px; hide decorative layers under 640px only when they carry no meaning.

**Checks.**

- [ ] no horizontal scroll at 320, 390 and 1280px
- [ ] contrast measured on every text pair
- [ ] keyboard reachable and focus visible
- [ ] empty state present if the block shows data

---

## 03. logo marquee

**What it is.** A logo marquee block for pages built in the dotmatrix style.

**Structure.**

```
[logo marquee]
label / eyebrow (optional, one line)
heading (one claim)
lede (max two sentences)
body (cards, rows, table or artifact)
action (one primary, optional secondary)
```

**Markup skeleton.**

```html
<section class="section container" aria-labelledby="b3-h">
  <p class="t-label">logo marquee</p>
  <h2 id="b3-h" class="t-h2">Replace with the real heading</h2>
  <p class="t-lede" style="margin-top:10px">One sentence that adds a fact.</p>
  <div class="block-logo-marquee" style="margin-top:24px">
    <!-- real content: cards, rows, artifact -->
  </div>
  <div class="btn-row" style="margin-top:24px"><a class="btn btn--primary" href="#">Primary action</a></div>
</section>
```

**Tokens read.** ground `var(--bg)`, surface `var(--surface)`, border `var(--line)`, ink `var(--fg)`, secondary `var(--fg-2)`, accent `var(--accent)`, radii `var(--radius-ctl)` and `var(--radius-panel)`.

**Copy rules.**

- heading names the subject in plain words
- lede adds one fact, not a repeat of the heading
- action label starts with a verb

**Responsive.** Stack under 640px; hide decorative layers under 640px only when they carry no meaning.

**Checks.**

- [ ] no horizontal scroll at 320, 390 and 1280px
- [ ] contrast measured on every text pair
- [ ] keyboard reachable and focus visible
- [ ] empty state present if the block shows data

---

## 04. bento feature

**What it is.** A bento feature block for pages built in the dotmatrix style.

**Structure.**

```
[bento feature]
label / eyebrow (optional, one line)
heading (one claim)
lede (max two sentences)
body (cards, rows, table or artifact)
action (one primary, optional secondary)
```

**Markup skeleton.**

```html
<section class="section container" aria-labelledby="b4-h">
  <p class="t-label">bento feature</p>
  <h2 id="b4-h" class="t-h2">Replace with the real heading</h2>
  <p class="t-lede" style="margin-top:10px">One sentence that adds a fact.</p>
  <div class="block-bento-feature" style="margin-top:24px">
    <!-- real content: cards, rows, artifact -->
  </div>
  <div class="btn-row" style="margin-top:24px"><a class="btn btn--primary" href="#">Primary action</a></div>
</section>
```

**Tokens read.** ground `var(--bg)`, surface `var(--surface)`, border `var(--line)`, ink `var(--fg)`, secondary `var(--fg-2)`, accent `var(--accent)`, radii `var(--radius-ctl)` and `var(--radius-panel)`.

**Copy rules.**

- heading names the subject in plain words
- lede adds one fact, not a repeat of the heading
- action label starts with a verb

**Responsive.** Stack under 640px; hide decorative layers under 640px only when they carry no meaning.

**Checks.**

- [ ] no horizontal scroll at 320, 390 and 1280px
- [ ] contrast measured on every text pair
- [ ] keyboard reachable and focus visible
- [ ] empty state present if the block shows data

---

## 05. feature row

**What it is.** A feature row block for pages built in the dotmatrix style.

**Structure.**

```
[feature row]
label / eyebrow (optional, one line)
heading (one claim)
lede (max two sentences)
body (cards, rows, table or artifact)
action (one primary, optional secondary)
```

**Markup skeleton.**

```html
<section class="section container" aria-labelledby="b5-h">
  <p class="t-label">feature row</p>
  <h2 id="b5-h" class="t-h2">Replace with the real heading</h2>
  <p class="t-lede" style="margin-top:10px">One sentence that adds a fact.</p>
  <div class="block-feature-row" style="margin-top:24px">
    <!-- real content: cards, rows, artifact -->
  </div>
  <div class="btn-row" style="margin-top:24px"><a class="btn btn--primary" href="#">Primary action</a></div>
</section>
```

**Tokens read.** ground `var(--bg)`, surface `var(--surface)`, border `var(--line)`, ink `var(--fg)`, secondary `var(--fg-2)`, accent `var(--accent)`, radii `var(--radius-ctl)` and `var(--radius-panel)`.

**Copy rules.**

- heading names the subject in plain words
- lede adds one fact, not a repeat of the heading
- action label starts with a verb

**Responsive.** Stack under 640px; hide decorative layers under 640px only when they carry no meaning.

**Checks.**

- [ ] no horizontal scroll at 320, 390 and 1280px
- [ ] contrast measured on every text pair
- [ ] keyboard reachable and focus visible
- [ ] empty state present if the block shows data

---

## 06. how it works

**What it is.** A how it works block for pages built in the dotmatrix style.

**Structure.**

```
[how it works]
label / eyebrow (optional, one line)
heading (one claim)
lede (max two sentences)
body (cards, rows, table or artifact)
action (one primary, optional secondary)
```

**Markup skeleton.**

```html
<section class="section container" aria-labelledby="b6-h">
  <p class="t-label">how it works</p>
  <h2 id="b6-h" class="t-h2">Replace with the real heading</h2>
  <p class="t-lede" style="margin-top:10px">One sentence that adds a fact.</p>
  <div class="block-how-it-works" style="margin-top:24px">
    <!-- real content: cards, rows, artifact -->
  </div>
  <div class="btn-row" style="margin-top:24px"><a class="btn btn--primary" href="#">Primary action</a></div>
</section>
```

**Tokens read.** ground `var(--bg)`, surface `var(--surface)`, border `var(--line)`, ink `var(--fg)`, secondary `var(--fg-2)`, accent `var(--accent)`, radii `var(--radius-ctl)` and `var(--radius-panel)`.

**Copy rules.**

- heading names the subject in plain words
- lede adds one fact, not a repeat of the heading
- action label starts with a verb

**Responsive.** Stack under 640px; hide decorative layers under 640px only when they carry no meaning.

**Checks.**

- [ ] no horizontal scroll at 320, 390 and 1280px
- [ ] contrast measured on every text pair
- [ ] keyboard reachable and focus visible
- [ ] empty state present if the block shows data

---

## 07. stats strip

**What it is.** A stats strip block for pages built in the dotmatrix style.

**Structure.**

```
[stats strip]
label / eyebrow (optional, one line)
heading (one claim)
lede (max two sentences)
body (cards, rows, table or artifact)
action (one primary, optional secondary)
```

**Markup skeleton.**

```html
<section class="section container" aria-labelledby="b7-h">
  <p class="t-label">stats strip</p>
  <h2 id="b7-h" class="t-h2">Replace with the real heading</h2>
  <p class="t-lede" style="margin-top:10px">One sentence that adds a fact.</p>
  <div class="block-stats-strip" style="margin-top:24px">
    <!-- real content: cards, rows, artifact -->
  </div>
  <div class="btn-row" style="margin-top:24px"><a class="btn btn--primary" href="#">Primary action</a></div>
</section>
```

**Tokens read.** ground `var(--bg)`, surface `var(--surface)`, border `var(--line)`, ink `var(--fg)`, secondary `var(--fg-2)`, accent `var(--accent)`, radii `var(--radius-ctl)` and `var(--radius-panel)`.

**Copy rules.**

- heading names the subject in plain words
- lede adds one fact, not a repeat of the heading
- action label starts with a verb

**Responsive.** Stack under 640px; hide decorative layers under 640px only when they carry no meaning.

**Checks.**

- [ ] no horizontal scroll at 320, 390 and 1280px
- [ ] contrast measured on every text pair
- [ ] keyboard reachable and focus visible
- [ ] empty state present if the block shows data

---

## 08. testimonial single

**What it is.** A testimonial single block for pages built in the dotmatrix style.

**Structure.**

```
[testimonial single]
label / eyebrow (optional, one line)
heading (one claim)
lede (max two sentences)
body (cards, rows, table or artifact)
action (one primary, optional secondary)
```

**Markup skeleton.**

```html
<section class="section container" aria-labelledby="b8-h">
  <p class="t-label">testimonial single</p>
  <h2 id="b8-h" class="t-h2">Replace with the real heading</h2>
  <p class="t-lede" style="margin-top:10px">One sentence that adds a fact.</p>
  <div class="block-testimonial-single" style="margin-top:24px">
    <!-- real content: cards, rows, artifact -->
  </div>
  <div class="btn-row" style="margin-top:24px"><a class="btn btn--primary" href="#">Primary action</a></div>
</section>
```

**Tokens read.** ground `var(--bg)`, surface `var(--surface)`, border `var(--line)`, ink `var(--fg)`, secondary `var(--fg-2)`, accent `var(--accent)`, radii `var(--radius-ctl)` and `var(--radius-panel)`.

**Copy rules.**

- heading names the subject in plain words
- lede adds one fact, not a repeat of the heading
- action label starts with a verb

**Responsive.** Stack under 640px; hide decorative layers under 640px only when they carry no meaning.

**Checks.**

- [ ] no horizontal scroll at 320, 390 and 1280px
- [ ] contrast measured on every text pair
- [ ] keyboard reachable and focus visible
- [ ] empty state present if the block shows data

---

## 09. testimonial wall

**What it is.** A testimonial wall block for pages built in the dotmatrix style.

**Structure.**

```
[testimonial wall]
label / eyebrow (optional, one line)
heading (one claim)
lede (max two sentences)
body (cards, rows, table or artifact)
action (one primary, optional secondary)
```

**Markup skeleton.**

```html
<section class="section container" aria-labelledby="b9-h">
  <p class="t-label">testimonial wall</p>
  <h2 id="b9-h" class="t-h2">Replace with the real heading</h2>
  <p class="t-lede" style="margin-top:10px">One sentence that adds a fact.</p>
  <div class="block-testimonial-wall" style="margin-top:24px">
    <!-- real content: cards, rows, artifact -->
  </div>
  <div class="btn-row" style="margin-top:24px"><a class="btn btn--primary" href="#">Primary action</a></div>
</section>
```

**Tokens read.** ground `var(--bg)`, surface `var(--surface)`, border `var(--line)`, ink `var(--fg)`, secondary `var(--fg-2)`, accent `var(--accent)`, radii `var(--radius-ctl)` and `var(--radius-panel)`.

**Copy rules.**

- heading names the subject in plain words
- lede adds one fact, not a repeat of the heading
- action label starts with a verb

**Responsive.** Stack under 640px; hide decorative layers under 640px only when they carry no meaning.

**Checks.**

- [ ] no horizontal scroll at 320, 390 and 1280px
- [ ] contrast measured on every text pair
- [ ] keyboard reachable and focus visible
- [ ] empty state present if the block shows data

---

## 10. pricing trio

**What it is.** A pricing trio block for pages built in the dotmatrix style.

**Structure.**

```
[pricing trio]
label / eyebrow (optional, one line)
heading (one claim)
lede (max two sentences)
body (cards, rows, table or artifact)
action (one primary, optional secondary)
```

**Markup skeleton.**

```html
<section class="section container" aria-labelledby="b10-h">
  <p class="t-label">pricing trio</p>
  <h2 id="b10-h" class="t-h2">Replace with the real heading</h2>
  <p class="t-lede" style="margin-top:10px">One sentence that adds a fact.</p>
  <div class="block-pricing-trio" style="margin-top:24px">
    <!-- real content: cards, rows, artifact -->
  </div>
  <div class="btn-row" style="margin-top:24px"><a class="btn btn--primary" href="#">Primary action</a></div>
</section>
```

**Tokens read.** ground `var(--bg)`, surface `var(--surface)`, border `var(--line)`, ink `var(--fg)`, secondary `var(--fg-2)`, accent `var(--accent)`, radii `var(--radius-ctl)` and `var(--radius-panel)`.

**Copy rules.**

- heading names the subject in plain words
- lede adds one fact, not a repeat of the heading
- action label starts with a verb

**Responsive.** Stack under 640px; hide decorative layers under 640px only when they carry no meaning.

**Checks.**

- [ ] no horizontal scroll at 320, 390 and 1280px
- [ ] contrast measured on every text pair
- [ ] keyboard reachable and focus visible
- [ ] empty state present if the block shows data

---

## 11. pricing comparison

**What it is.** A pricing comparison block for pages built in the dotmatrix style.

**Structure.**

```
[pricing comparison]
label / eyebrow (optional, one line)
heading (one claim)
lede (max two sentences)
body (cards, rows, table or artifact)
action (one primary, optional secondary)
```

**Markup skeleton.**

```html
<section class="section container" aria-labelledby="b11-h">
  <p class="t-label">pricing comparison</p>
  <h2 id="b11-h" class="t-h2">Replace with the real heading</h2>
  <p class="t-lede" style="margin-top:10px">One sentence that adds a fact.</p>
  <div class="block-pricing-comparison" style="margin-top:24px">
    <!-- real content: cards, rows, artifact -->
  </div>
  <div class="btn-row" style="margin-top:24px"><a class="btn btn--primary" href="#">Primary action</a></div>
</section>
```

**Tokens read.** ground `var(--bg)`, surface `var(--surface)`, border `var(--line)`, ink `var(--fg)`, secondary `var(--fg-2)`, accent `var(--accent)`, radii `var(--radius-ctl)` and `var(--radius-panel)`.

**Copy rules.**

- heading names the subject in plain words
- lede adds one fact, not a repeat of the heading
- action label starts with a verb

**Responsive.** Stack under 640px; hide decorative layers under 640px only when they carry no meaning.

**Checks.**

- [ ] no horizontal scroll at 320, 390 and 1280px
- [ ] contrast measured on every text pair
- [ ] keyboard reachable and focus visible
- [ ] empty state present if the block shows data

---

## 12. faq list

**What it is.** A faq list block for pages built in the dotmatrix style.

**Structure.**

```
[faq list]
label / eyebrow (optional, one line)
heading (one claim)
lede (max two sentences)
body (cards, rows, table or artifact)
action (one primary, optional secondary)
```

**Markup skeleton.**

```html
<section class="section container" aria-labelledby="b12-h">
  <p class="t-label">faq list</p>
  <h2 id="b12-h" class="t-h2">Replace with the real heading</h2>
  <p class="t-lede" style="margin-top:10px">One sentence that adds a fact.</p>
  <div class="block-faq-list" style="margin-top:24px">
    <!-- real content: cards, rows, artifact -->
  </div>
  <div class="btn-row" style="margin-top:24px"><a class="btn btn--primary" href="#">Primary action</a></div>
</section>
```

**Tokens read.** ground `var(--bg)`, surface `var(--surface)`, border `var(--line)`, ink `var(--fg)`, secondary `var(--fg-2)`, accent `var(--accent)`, radii `var(--radius-ctl)` and `var(--radius-panel)`.

**Copy rules.**

- heading names the subject in plain words
- lede adds one fact, not a repeat of the heading
- action label starts with a verb

**Responsive.** Stack under 640px; hide decorative layers under 640px only when they carry no meaning.

**Checks.**

- [ ] no horizontal scroll at 320, 390 and 1280px
- [ ] contrast measured on every text pair
- [ ] keyboard reachable and focus visible
- [ ] empty state present if the block shows data

---

## 13. closing band

**What it is.** A closing band block for pages built in the dotmatrix style.

**Structure.**

```
[closing band]
label / eyebrow (optional, one line)
heading (one claim)
lede (max two sentences)
body (cards, rows, table or artifact)
action (one primary, optional secondary)
```

**Markup skeleton.**

```html
<section class="section container" aria-labelledby="b13-h">
  <p class="t-label">closing band</p>
  <h2 id="b13-h" class="t-h2">Replace with the real heading</h2>
  <p class="t-lede" style="margin-top:10px">One sentence that adds a fact.</p>
  <div class="block-closing-band" style="margin-top:24px">
    <!-- real content: cards, rows, artifact -->
  </div>
  <div class="btn-row" style="margin-top:24px"><a class="btn btn--primary" href="#">Primary action</a></div>
</section>
```

**Tokens read.** ground `var(--bg)`, surface `var(--surface)`, border `var(--line)`, ink `var(--fg)`, secondary `var(--fg-2)`, accent `var(--accent)`, radii `var(--radius-ctl)` and `var(--radius-panel)`.

**Copy rules.**

- heading names the subject in plain words
- lede adds one fact, not a repeat of the heading
- action label starts with a verb

**Responsive.** Stack under 640px; hide decorative layers under 640px only when they carry no meaning.

**Checks.**

- [ ] no horizontal scroll at 320, 390 and 1280px
- [ ] contrast measured on every text pair
- [ ] keyboard reachable and focus visible
- [ ] empty state present if the block shows data

---

## 14. footer simple

**What it is.** A footer simple block for pages built in the dotmatrix style.

**Structure.**

```
[footer simple]
label / eyebrow (optional, one line)
heading (one claim)
lede (max two sentences)
body (cards, rows, table or artifact)
action (one primary, optional secondary)
```

**Markup skeleton.**

```html
<section class="section container" aria-labelledby="b14-h">
  <p class="t-label">footer simple</p>
  <h2 id="b14-h" class="t-h2">Replace with the real heading</h2>
  <p class="t-lede" style="margin-top:10px">One sentence that adds a fact.</p>
  <div class="block-footer-simple" style="margin-top:24px">
    <!-- real content: cards, rows, artifact -->
  </div>
  <div class="btn-row" style="margin-top:24px"><a class="btn btn--primary" href="#">Primary action</a></div>
</section>
```

**Tokens read.** ground `var(--bg)`, surface `var(--surface)`, border `var(--line)`, ink `var(--fg)`, secondary `var(--fg-2)`, accent `var(--accent)`, radii `var(--radius-ctl)` and `var(--radius-panel)`.

**Copy rules.**

- heading names the subject in plain words
- lede adds one fact, not a repeat of the heading
- action label starts with a verb

**Responsive.** Stack under 640px; hide decorative layers under 640px only when they carry no meaning.

**Checks.**

- [ ] no horizontal scroll at 320, 390 and 1280px
- [ ] contrast measured on every text pair
- [ ] keyboard reachable and focus visible
- [ ] empty state present if the block shows data

---

## 15. footer mega

**What it is.** A footer mega block for pages built in the dotmatrix style.

**Structure.**

```
[footer mega]
label / eyebrow (optional, one line)
heading (one claim)
lede (max two sentences)
body (cards, rows, table or artifact)
action (one primary, optional secondary)
```

**Markup skeleton.**

```html
<section class="section container" aria-labelledby="b15-h">
  <p class="t-label">footer mega</p>
  <h2 id="b15-h" class="t-h2">Replace with the real heading</h2>
  <p class="t-lede" style="margin-top:10px">One sentence that adds a fact.</p>
  <div class="block-footer-mega" style="margin-top:24px">
    <!-- real content: cards, rows, artifact -->
  </div>
  <div class="btn-row" style="margin-top:24px"><a class="btn btn--primary" href="#">Primary action</a></div>
</section>
```

**Tokens read.** ground `var(--bg)`, surface `var(--surface)`, border `var(--line)`, ink `var(--fg)`, secondary `var(--fg-2)`, accent `var(--accent)`, radii `var(--radius-ctl)` and `var(--radius-panel)`.

**Copy rules.**

- heading names the subject in plain words
- lede adds one fact, not a repeat of the heading
- action label starts with a verb

**Responsive.** Stack under 640px; hide decorative layers under 640px only when they carry no meaning.

**Checks.**

- [ ] no horizontal scroll at 320, 390 and 1280px
- [ ] contrast measured on every text pair
- [ ] keyboard reachable and focus visible
- [ ] empty state present if the block shows data

---

## 16. docs sidebar

**What it is.** A docs sidebar block for pages built in the dotmatrix style.

**Structure.**

```
[docs sidebar]
label / eyebrow (optional, one line)
heading (one claim)
lede (max two sentences)
body (cards, rows, table or artifact)
action (one primary, optional secondary)
```

**Markup skeleton.**

```html
<section class="section container" aria-labelledby="b16-h">
  <p class="t-label">docs sidebar</p>
  <h2 id="b16-h" class="t-h2">Replace with the real heading</h2>
  <p class="t-lede" style="margin-top:10px">One sentence that adds a fact.</p>
  <div class="block-docs-sidebar" style="margin-top:24px">
    <!-- real content: cards, rows, artifact -->
  </div>
  <div class="btn-row" style="margin-top:24px"><a class="btn btn--primary" href="#">Primary action</a></div>
</section>
```

**Tokens read.** ground `var(--bg)`, surface `var(--surface)`, border `var(--line)`, ink `var(--fg)`, secondary `var(--fg-2)`, accent `var(--accent)`, radii `var(--radius-ctl)` and `var(--radius-panel)`.

**Copy rules.**

- heading names the subject in plain words
- lede adds one fact, not a repeat of the heading
- action label starts with a verb

**Responsive.** Stack under 640px; hide decorative layers under 640px only when they carry no meaning.

**Checks.**

- [ ] no horizontal scroll at 320, 390 and 1280px
- [ ] contrast measured on every text pair
- [ ] keyboard reachable and focus visible
- [ ] empty state present if the block shows data

---

## 17. blog cards

**What it is.** A blog cards block for pages built in the dotmatrix style.

**Structure.**

```
[blog cards]
label / eyebrow (optional, one line)
heading (one claim)
lede (max two sentences)
body (cards, rows, table or artifact)
action (one primary, optional secondary)
```

**Markup skeleton.**

```html
<section class="section container" aria-labelledby="b17-h">
  <p class="t-label">blog cards</p>
  <h2 id="b17-h" class="t-h2">Replace with the real heading</h2>
  <p class="t-lede" style="margin-top:10px">One sentence that adds a fact.</p>
  <div class="block-blog-cards" style="margin-top:24px">
    <!-- real content: cards, rows, artifact -->
  </div>
  <div class="btn-row" style="margin-top:24px"><a class="btn btn--primary" href="#">Primary action</a></div>
</section>
```

**Tokens read.** ground `var(--bg)`, surface `var(--surface)`, border `var(--line)`, ink `var(--fg)`, secondary `var(--fg-2)`, accent `var(--accent)`, radii `var(--radius-ctl)` and `var(--radius-panel)`.

**Copy rules.**

- heading names the subject in plain words
- lede adds one fact, not a repeat of the heading
- action label starts with a verb

**Responsive.** Stack under 640px; hide decorative layers under 640px only when they carry no meaning.

**Checks.**

- [ ] no horizontal scroll at 320, 390 and 1280px
- [ ] contrast measured on every text pair
- [ ] keyboard reachable and focus visible
- [ ] empty state present if the block shows data

---

## 18. article header

**What it is.** A article header block for pages built in the dotmatrix style.

**Structure.**

```
[article header]
label / eyebrow (optional, one line)
heading (one claim)
lede (max two sentences)
body (cards, rows, table or artifact)
action (one primary, optional secondary)
```

**Markup skeleton.**

```html
<section class="section container" aria-labelledby="b18-h">
  <p class="t-label">article header</p>
  <h2 id="b18-h" class="t-h2">Replace with the real heading</h2>
  <p class="t-lede" style="margin-top:10px">One sentence that adds a fact.</p>
  <div class="block-article-header" style="margin-top:24px">
    <!-- real content: cards, rows, artifact -->
  </div>
  <div class="btn-row" style="margin-top:24px"><a class="btn btn--primary" href="#">Primary action</a></div>
</section>
```

**Tokens read.** ground `var(--bg)`, surface `var(--surface)`, border `var(--line)`, ink `var(--fg)`, secondary `var(--fg-2)`, accent `var(--accent)`, radii `var(--radius-ctl)` and `var(--radius-panel)`.

**Copy rules.**

- heading names the subject in plain words
- lede adds one fact, not a repeat of the heading
- action label starts with a verb

**Responsive.** Stack under 640px; hide decorative layers under 640px only when they carry no meaning.

**Checks.**

- [ ] no horizontal scroll at 320, 390 and 1280px
- [ ] contrast measured on every text pair
- [ ] keyboard reachable and focus visible
- [ ] empty state present if the block shows data

---

## 19. changelog entry

**What it is.** A changelog entry block for pages built in the dotmatrix style.

**Structure.**

```
[changelog entry]
label / eyebrow (optional, one line)
heading (one claim)
lede (max two sentences)
body (cards, rows, table or artifact)
action (one primary, optional secondary)
```

**Markup skeleton.**

```html
<section class="section container" aria-labelledby="b19-h">
  <p class="t-label">changelog entry</p>
  <h2 id="b19-h" class="t-h2">Replace with the real heading</h2>
  <p class="t-lede" style="margin-top:10px">One sentence that adds a fact.</p>
  <div class="block-changelog-entry" style="margin-top:24px">
    <!-- real content: cards, rows, artifact -->
  </div>
  <div class="btn-row" style="margin-top:24px"><a class="btn btn--primary" href="#">Primary action</a></div>
</section>
```

**Tokens read.** ground `var(--bg)`, surface `var(--surface)`, border `var(--line)`, ink `var(--fg)`, secondary `var(--fg-2)`, accent `var(--accent)`, radii `var(--radius-ctl)` and `var(--radius-panel)`.

**Copy rules.**

- heading names the subject in plain words
- lede adds one fact, not a repeat of the heading
- action label starts with a verb

**Responsive.** Stack under 640px; hide decorative layers under 640px only when they carry no meaning.

**Checks.**

- [ ] no horizontal scroll at 320, 390 and 1280px
- [ ] contrast measured on every text pair
- [ ] keyboard reachable and focus visible
- [ ] empty state present if the block shows data

---

## 20. team grid

**What it is.** A team grid block for pages built in the dotmatrix style.

**Structure.**

```
[team grid]
label / eyebrow (optional, one line)
heading (one claim)
lede (max two sentences)
body (cards, rows, table or artifact)
action (one primary, optional secondary)
```

**Markup skeleton.**

```html
<section class="section container" aria-labelledby="b20-h">
  <p class="t-label">team grid</p>
  <h2 id="b20-h" class="t-h2">Replace with the real heading</h2>
  <p class="t-lede" style="margin-top:10px">One sentence that adds a fact.</p>
  <div class="block-team-grid" style="margin-top:24px">
    <!-- real content: cards, rows, artifact -->
  </div>
  <div class="btn-row" style="margin-top:24px"><a class="btn btn--primary" href="#">Primary action</a></div>
</section>
```

**Tokens read.** ground `var(--bg)`, surface `var(--surface)`, border `var(--line)`, ink `var(--fg)`, secondary `var(--fg-2)`, accent `var(--accent)`, radii `var(--radius-ctl)` and `var(--radius-panel)`.

**Copy rules.**

- heading names the subject in plain words
- lede adds one fact, not a repeat of the heading
- action label starts with a verb

**Responsive.** Stack under 640px; hide decorative layers under 640px only when they carry no meaning.

**Checks.**

- [ ] no horizontal scroll at 320, 390 and 1280px
- [ ] contrast measured on every text pair
- [ ] keyboard reachable and focus visible
- [ ] empty state present if the block shows data

---

## 21. careers list

**What it is.** A careers list block for pages built in the dotmatrix style.

**Structure.**

```
[careers list]
label / eyebrow (optional, one line)
heading (one claim)
lede (max two sentences)
body (cards, rows, table or artifact)
action (one primary, optional secondary)
```

**Markup skeleton.**

```html
<section class="section container" aria-labelledby="b21-h">
  <p class="t-label">careers list</p>
  <h2 id="b21-h" class="t-h2">Replace with the real heading</h2>
  <p class="t-lede" style="margin-top:10px">One sentence that adds a fact.</p>
  <div class="block-careers-list" style="margin-top:24px">
    <!-- real content: cards, rows, artifact -->
  </div>
  <div class="btn-row" style="margin-top:24px"><a class="btn btn--primary" href="#">Primary action</a></div>
</section>
```

**Tokens read.** ground `var(--bg)`, surface `var(--surface)`, border `var(--line)`, ink `var(--fg)`, secondary `var(--fg-2)`, accent `var(--accent)`, radii `var(--radius-ctl)` and `var(--radius-panel)`.

**Copy rules.**

- heading names the subject in plain words
- lede adds one fact, not a repeat of the heading
- action label starts with a verb

**Responsive.** Stack under 640px; hide decorative layers under 640px only when they carry no meaning.

**Checks.**

- [ ] no horizontal scroll at 320, 390 and 1280px
- [ ] contrast measured on every text pair
- [ ] keyboard reachable and focus visible
- [ ] empty state present if the block shows data

---

## 22. contact form

**What it is.** A contact form block for pages built in the dotmatrix style.

**Structure.**

```
[contact form]
label / eyebrow (optional, one line)
heading (one claim)
lede (max two sentences)
body (cards, rows, table or artifact)
action (one primary, optional secondary)
```

**Markup skeleton.**

```html
<section class="section container" aria-labelledby="b22-h">
  <p class="t-label">contact form</p>
  <h2 id="b22-h" class="t-h2">Replace with the real heading</h2>
  <p class="t-lede" style="margin-top:10px">One sentence that adds a fact.</p>
  <div class="block-contact-form" style="margin-top:24px">
    <!-- real content: cards, rows, artifact -->
  </div>
  <div class="btn-row" style="margin-top:24px"><a class="btn btn--primary" href="#">Primary action</a></div>
</section>
```

**Tokens read.** ground `var(--bg)`, surface `var(--surface)`, border `var(--line)`, ink `var(--fg)`, secondary `var(--fg-2)`, accent `var(--accent)`, radii `var(--radius-ctl)` and `var(--radius-panel)`.

**Copy rules.**

- heading names the subject in plain words
- lede adds one fact, not a repeat of the heading
- action label starts with a verb

**Responsive.** Stack under 640px; hide decorative layers under 640px only when they carry no meaning.

**Checks.**

- [ ] no horizontal scroll at 320, 390 and 1280px
- [ ] contrast measured on every text pair
- [ ] keyboard reachable and focus visible
- [ ] empty state present if the block shows data

---

## 23. status rows

**What it is.** A status rows block for pages built in the dotmatrix style.

**Structure.**

```
[status rows]
label / eyebrow (optional, one line)
heading (one claim)
lede (max two sentences)
body (cards, rows, table or artifact)
action (one primary, optional secondary)
```

**Markup skeleton.**

```html
<section class="section container" aria-labelledby="b23-h">
  <p class="t-label">status rows</p>
  <h2 id="b23-h" class="t-h2">Replace with the real heading</h2>
  <p class="t-lede" style="margin-top:10px">One sentence that adds a fact.</p>
  <div class="block-status-rows" style="margin-top:24px">
    <!-- real content: cards, rows, artifact -->
  </div>
  <div class="btn-row" style="margin-top:24px"><a class="btn btn--primary" href="#">Primary action</a></div>
</section>
```

**Tokens read.** ground `var(--bg)`, surface `var(--surface)`, border `var(--line)`, ink `var(--fg)`, secondary `var(--fg-2)`, accent `var(--accent)`, radii `var(--radius-ctl)` and `var(--radius-panel)`.

**Copy rules.**

- heading names the subject in plain words
- lede adds one fact, not a repeat of the heading
- action label starts with a verb

**Responsive.** Stack under 640px; hide decorative layers under 640px only when they carry no meaning.

**Checks.**

- [ ] no horizontal scroll at 320, 390 and 1280px
- [ ] contrast measured on every text pair
- [ ] keyboard reachable and focus visible
- [ ] empty state present if the block shows data

---

## 24. waitlist form

**What it is.** A waitlist form block for pages built in the dotmatrix style.

**Structure.**

```
[waitlist form]
label / eyebrow (optional, one line)
heading (one claim)
lede (max two sentences)
body (cards, rows, table or artifact)
action (one primary, optional secondary)
```

**Markup skeleton.**

```html
<section class="section container" aria-labelledby="b24-h">
  <p class="t-label">waitlist form</p>
  <h2 id="b24-h" class="t-h2">Replace with the real heading</h2>
  <p class="t-lede" style="margin-top:10px">One sentence that adds a fact.</p>
  <div class="block-waitlist-form" style="margin-top:24px">
    <!-- real content: cards, rows, artifact -->
  </div>
  <div class="btn-row" style="margin-top:24px"><a class="btn btn--primary" href="#">Primary action</a></div>
</section>
```

**Tokens read.** ground `var(--bg)`, surface `var(--surface)`, border `var(--line)`, ink `var(--fg)`, secondary `var(--fg-2)`, accent `var(--accent)`, radii `var(--radius-ctl)` and `var(--radius-panel)`.

**Copy rules.**

- heading names the subject in plain words
- lede adds one fact, not a repeat of the heading
- action label starts with a verb

**Responsive.** Stack under 640px; hide decorative layers under 640px only when they carry no meaning.

**Checks.**

- [ ] no horizontal scroll at 320, 390 and 1280px
- [ ] contrast measured on every text pair
- [ ] keyboard reachable and focus visible
- [ ] empty state present if the block shows data

---

## 25. settings group

**What it is.** A settings group block for pages built in the dotmatrix style.

**Structure.**

```
[settings group]
label / eyebrow (optional, one line)
heading (one claim)
lede (max two sentences)
body (cards, rows, table or artifact)
action (one primary, optional secondary)
```

**Markup skeleton.**

```html
<section class="section container" aria-labelledby="b25-h">
  <p class="t-label">settings group</p>
  <h2 id="b25-h" class="t-h2">Replace with the real heading</h2>
  <p class="t-lede" style="margin-top:10px">One sentence that adds a fact.</p>
  <div class="block-settings-group" style="margin-top:24px">
    <!-- real content: cards, rows, artifact -->
  </div>
  <div class="btn-row" style="margin-top:24px"><a class="btn btn--primary" href="#">Primary action</a></div>
</section>
```

**Tokens read.** ground `var(--bg)`, surface `var(--surface)`, border `var(--line)`, ink `var(--fg)`, secondary `var(--fg-2)`, accent `var(--accent)`, radii `var(--radius-ctl)` and `var(--radius-panel)`.

**Copy rules.**

- heading names the subject in plain words
- lede adds one fact, not a repeat of the heading
- action label starts with a verb

**Responsive.** Stack under 640px; hide decorative layers under 640px only when they carry no meaning.

**Checks.**

- [ ] no horizontal scroll at 320, 390 and 1280px
- [ ] contrast measured on every text pair
- [ ] keyboard reachable and focus visible
- [ ] empty state present if the block shows data

---

## 26. dashboard stats

**What it is.** A dashboard stats block for pages built in the dotmatrix style.

**Structure.**

```
[dashboard stats]
label / eyebrow (optional, one line)
heading (one claim)
lede (max two sentences)
body (cards, rows, table or artifact)
action (one primary, optional secondary)
```

**Markup skeleton.**

```html
<section class="section container" aria-labelledby="b26-h">
  <p class="t-label">dashboard stats</p>
  <h2 id="b26-h" class="t-h2">Replace with the real heading</h2>
  <p class="t-lede" style="margin-top:10px">One sentence that adds a fact.</p>
  <div class="block-dashboard-stats" style="margin-top:24px">
    <!-- real content: cards, rows, artifact -->
  </div>
  <div class="btn-row" style="margin-top:24px"><a class="btn btn--primary" href="#">Primary action</a></div>
</section>
```

**Tokens read.** ground `var(--bg)`, surface `var(--surface)`, border `var(--line)`, ink `var(--fg)`, secondary `var(--fg-2)`, accent `var(--accent)`, radii `var(--radius-ctl)` and `var(--radius-panel)`.

**Copy rules.**

- heading names the subject in plain words
- lede adds one fact, not a repeat of the heading
- action label starts with a verb

**Responsive.** Stack under 640px; hide decorative layers under 640px only when they carry no meaning.

**Checks.**

- [ ] no horizontal scroll at 320, 390 and 1280px
- [ ] contrast measured on every text pair
- [ ] keyboard reachable and focus visible
- [ ] empty state present if the block shows data

---

## 27. invoice table

**What it is.** A invoice table block for pages built in the dotmatrix style.

**Structure.**

```
[invoice table]
label / eyebrow (optional, one line)
heading (one claim)
lede (max two sentences)
body (cards, rows, table or artifact)
action (one primary, optional secondary)
```

**Markup skeleton.**

```html
<section class="section container" aria-labelledby="b27-h">
  <p class="t-label">invoice table</p>
  <h2 id="b27-h" class="t-h2">Replace with the real heading</h2>
  <p class="t-lede" style="margin-top:10px">One sentence that adds a fact.</p>
  <div class="block-invoice-table" style="margin-top:24px">
    <!-- real content: cards, rows, artifact -->
  </div>
  <div class="btn-row" style="margin-top:24px"><a class="btn btn--primary" href="#">Primary action</a></div>
</section>
```

**Tokens read.** ground `var(--bg)`, surface `var(--surface)`, border `var(--line)`, ink `var(--fg)`, secondary `var(--fg-2)`, accent `var(--accent)`, radii `var(--radius-ctl)` and `var(--radius-panel)`.

**Copy rules.**

- heading names the subject in plain words
- lede adds one fact, not a repeat of the heading
- action label starts with a verb

**Responsive.** Stack under 640px; hide decorative layers under 640px only when they carry no meaning.

**Checks.**

- [ ] no horizontal scroll at 320, 390 and 1280px
- [ ] contrast measured on every text pair
- [ ] keyboard reachable and focus visible
- [ ] empty state present if the block shows data

---

## 28. invoice detail

**What it is.** A invoice detail block for pages built in the dotmatrix style.

**Structure.**

```
[invoice detail]
label / eyebrow (optional, one line)
heading (one claim)
lede (max two sentences)
body (cards, rows, table or artifact)
action (one primary, optional secondary)
```

**Markup skeleton.**

```html
<section class="section container" aria-labelledby="b28-h">
  <p class="t-label">invoice detail</p>
  <h2 id="b28-h" class="t-h2">Replace with the real heading</h2>
  <p class="t-lede" style="margin-top:10px">One sentence that adds a fact.</p>
  <div class="block-invoice-detail" style="margin-top:24px">
    <!-- real content: cards, rows, artifact -->
  </div>
  <div class="btn-row" style="margin-top:24px"><a class="btn btn--primary" href="#">Primary action</a></div>
</section>
```

**Tokens read.** ground `var(--bg)`, surface `var(--surface)`, border `var(--line)`, ink `var(--fg)`, secondary `var(--fg-2)`, accent `var(--accent)`, radii `var(--radius-ctl)` and `var(--radius-panel)`.

**Copy rules.**

- heading names the subject in plain words
- lede adds one fact, not a repeat of the heading
- action label starts with a verb

**Responsive.** Stack under 640px; hide decorative layers under 640px only when they carry no meaning.

**Checks.**

- [ ] no horizontal scroll at 320, 390 and 1280px
- [ ] contrast measured on every text pair
- [ ] keyboard reachable and focus visible
- [ ] empty state present if the block shows data

---

## 29. reminder timeline

**What it is.** A reminder timeline block for pages built in the dotmatrix style.

**Structure.**

```
[reminder timeline]
label / eyebrow (optional, one line)
heading (one claim)
lede (max two sentences)
body (cards, rows, table or artifact)
action (one primary, optional secondary)
```

**Markup skeleton.**

```html
<section class="section container" aria-labelledby="b29-h">
  <p class="t-label">reminder timeline</p>
  <h2 id="b29-h" class="t-h2">Replace with the real heading</h2>
  <p class="t-lede" style="margin-top:10px">One sentence that adds a fact.</p>
  <div class="block-reminder-timeline" style="margin-top:24px">
    <!-- real content: cards, rows, artifact -->
  </div>
  <div class="btn-row" style="margin-top:24px"><a class="btn btn--primary" href="#">Primary action</a></div>
</section>
```

**Tokens read.** ground `var(--bg)`, surface `var(--surface)`, border `var(--line)`, ink `var(--fg)`, secondary `var(--fg-2)`, accent `var(--accent)`, radii `var(--radius-ctl)` and `var(--radius-panel)`.

**Copy rules.**

- heading names the subject in plain words
- lede adds one fact, not a repeat of the heading
- action label starts with a verb

**Responsive.** Stack under 640px; hide decorative layers under 640px only when they carry no meaning.

**Checks.**

- [ ] no horizontal scroll at 320, 390 and 1280px
- [ ] contrast measured on every text pair
- [ ] keyboard reachable and focus visible
- [ ] empty state present if the block shows data

---

## 30. reply thread

**What it is.** A reply thread block for pages built in the dotmatrix style.

**Structure.**

```
[reply thread]
label / eyebrow (optional, one line)
heading (one claim)
lede (max two sentences)
body (cards, rows, table or artifact)
action (one primary, optional secondary)
```

**Markup skeleton.**

```html
<section class="section container" aria-labelledby="b30-h">
  <p class="t-label">reply thread</p>
  <h2 id="b30-h" class="t-h2">Replace with the real heading</h2>
  <p class="t-lede" style="margin-top:10px">One sentence that adds a fact.</p>
  <div class="block-reply-thread" style="margin-top:24px">
    <!-- real content: cards, rows, artifact -->
  </div>
  <div class="btn-row" style="margin-top:24px"><a class="btn btn--primary" href="#">Primary action</a></div>
</section>
```

**Tokens read.** ground `var(--bg)`, surface `var(--surface)`, border `var(--line)`, ink `var(--fg)`, secondary `var(--fg-2)`, accent `var(--accent)`, radii `var(--radius-ctl)` and `var(--radius-panel)`.

**Copy rules.**

- heading names the subject in plain words
- lede adds one fact, not a repeat of the heading
- action label starts with a verb

**Responsive.** Stack under 640px; hide decorative layers under 640px only when they carry no meaning.

**Checks.**

- [ ] no horizontal scroll at 320, 390 and 1280px
- [ ] contrast measured on every text pair
- [ ] keyboard reachable and focus visible
- [ ] empty state present if the block shows data

---

## 31. filter toolbar

**What it is.** A filter toolbar block for pages built in the dotmatrix style.

**Structure.**

```
[filter toolbar]
label / eyebrow (optional, one line)
heading (one claim)
lede (max two sentences)
body (cards, rows, table or artifact)
action (one primary, optional secondary)
```

**Markup skeleton.**

```html
<section class="section container" aria-labelledby="b31-h">
  <p class="t-label">filter toolbar</p>
  <h2 id="b31-h" class="t-h2">Replace with the real heading</h2>
  <p class="t-lede" style="margin-top:10px">One sentence that adds a fact.</p>
  <div class="block-filter-toolbar" style="margin-top:24px">
    <!-- real content: cards, rows, artifact -->
  </div>
  <div class="btn-row" style="margin-top:24px"><a class="btn btn--primary" href="#">Primary action</a></div>
</section>
```

**Tokens read.** ground `var(--bg)`, surface `var(--surface)`, border `var(--line)`, ink `var(--fg)`, secondary `var(--fg-2)`, accent `var(--accent)`, radii `var(--radius-ctl)` and `var(--radius-panel)`.

**Copy rules.**

- heading names the subject in plain words
- lede adds one fact, not a repeat of the heading
- action label starts with a verb

**Responsive.** Stack under 640px; hide decorative layers under 640px only when they carry no meaning.

**Checks.**

- [ ] no horizontal scroll at 320, 390 and 1280px
- [ ] contrast measured on every text pair
- [ ] keyboard reachable and focus visible
- [ ] empty state present if the block shows data

---

## 32. search results

**What it is.** A search results block for pages built in the dotmatrix style.

**Structure.**

```
[search results]
label / eyebrow (optional, one line)
heading (one claim)
lede (max two sentences)
body (cards, rows, table or artifact)
action (one primary, optional secondary)
```

**Markup skeleton.**

```html
<section class="section container" aria-labelledby="b32-h">
  <p class="t-label">search results</p>
  <h2 id="b32-h" class="t-h2">Replace with the real heading</h2>
  <p class="t-lede" style="margin-top:10px">One sentence that adds a fact.</p>
  <div class="block-search-results" style="margin-top:24px">
    <!-- real content: cards, rows, artifact -->
  </div>
  <div class="btn-row" style="margin-top:24px"><a class="btn btn--primary" href="#">Primary action</a></div>
</section>
```

**Tokens read.** ground `var(--bg)`, surface `var(--surface)`, border `var(--line)`, ink `var(--fg)`, secondary `var(--fg-2)`, accent `var(--accent)`, radii `var(--radius-ctl)` and `var(--radius-panel)`.

**Copy rules.**

- heading names the subject in plain words
- lede adds one fact, not a repeat of the heading
- action label starts with a verb

**Responsive.** Stack under 640px; hide decorative layers under 640px only when they carry no meaning.

**Checks.**

- [ ] no horizontal scroll at 320, 390 and 1280px
- [ ] contrast measured on every text pair
- [ ] keyboard reachable and focus visible
- [ ] empty state present if the block shows data

---

## 33. empty state

**What it is.** A empty state block for pages built in the dotmatrix style.

**Structure.**

```
[empty state]
label / eyebrow (optional, one line)
heading (one claim)
lede (max two sentences)
body (cards, rows, table or artifact)
action (one primary, optional secondary)
```

**Markup skeleton.**

```html
<section class="section container" aria-labelledby="b33-h">
  <p class="t-label">empty state</p>
  <h2 id="b33-h" class="t-h2">Replace with the real heading</h2>
  <p class="t-lede" style="margin-top:10px">One sentence that adds a fact.</p>
  <div class="block-empty-state" style="margin-top:24px">
    <!-- real content: cards, rows, artifact -->
  </div>
  <div class="btn-row" style="margin-top:24px"><a class="btn btn--primary" href="#">Primary action</a></div>
</section>
```

**Tokens read.** ground `var(--bg)`, surface `var(--surface)`, border `var(--line)`, ink `var(--fg)`, secondary `var(--fg-2)`, accent `var(--accent)`, radii `var(--radius-ctl)` and `var(--radius-panel)`.

**Copy rules.**

- heading names the subject in plain words
- lede adds one fact, not a repeat of the heading
- action label starts with a verb

**Responsive.** Stack under 640px; hide decorative layers under 640px only when they carry no meaning.

**Checks.**

- [ ] no horizontal scroll at 320, 390 and 1280px
- [ ] contrast measured on every text pair
- [ ] keyboard reachable and focus visible
- [ ] empty state present if the block shows data

---

## 34. error page

**What it is.** A error page block for pages built in the dotmatrix style.

**Structure.**

```
[error page]
label / eyebrow (optional, one line)
heading (one claim)
lede (max two sentences)
body (cards, rows, table or artifact)
action (one primary, optional secondary)
```

**Markup skeleton.**

```html
<section class="section container" aria-labelledby="b34-h">
  <p class="t-label">error page</p>
  <h2 id="b34-h" class="t-h2">Replace with the real heading</h2>
  <p class="t-lede" style="margin-top:10px">One sentence that adds a fact.</p>
  <div class="block-error-page" style="margin-top:24px">
    <!-- real content: cards, rows, artifact -->
  </div>
  <div class="btn-row" style="margin-top:24px"><a class="btn btn--primary" href="#">Primary action</a></div>
</section>
```

**Tokens read.** ground `var(--bg)`, surface `var(--surface)`, border `var(--line)`, ink `var(--fg)`, secondary `var(--fg-2)`, accent `var(--accent)`, radii `var(--radius-ctl)` and `var(--radius-panel)`.

**Copy rules.**

- heading names the subject in plain words
- lede adds one fact, not a repeat of the heading
- action label starts with a verb

**Responsive.** Stack under 640px; hide decorative layers under 640px only when they carry no meaning.

**Checks.**

- [ ] no horizontal scroll at 320, 390 and 1280px
- [ ] contrast measured on every text pair
- [ ] keyboard reachable and focus visible
- [ ] empty state present if the block shows data

---

## 35. onboarding steps

**What it is.** A onboarding steps block for pages built in the dotmatrix style.

**Structure.**

```
[onboarding steps]
label / eyebrow (optional, one line)
heading (one claim)
lede (max two sentences)
body (cards, rows, table or artifact)
action (one primary, optional secondary)
```

**Markup skeleton.**

```html
<section class="section container" aria-labelledby="b35-h">
  <p class="t-label">onboarding steps</p>
  <h2 id="b35-h" class="t-h2">Replace with the real heading</h2>
  <p class="t-lede" style="margin-top:10px">One sentence that adds a fact.</p>
  <div class="block-onboarding-steps" style="margin-top:24px">
    <!-- real content: cards, rows, artifact -->
  </div>
  <div class="btn-row" style="margin-top:24px"><a class="btn btn--primary" href="#">Primary action</a></div>
</section>
```

**Tokens read.** ground `var(--bg)`, surface `var(--surface)`, border `var(--line)`, ink `var(--fg)`, secondary `var(--fg-2)`, accent `var(--accent)`, radii `var(--radius-ctl)` and `var(--radius-panel)`.

**Copy rules.**

- heading names the subject in plain words
- lede adds one fact, not a repeat of the heading
- action label starts with a verb

**Responsive.** Stack under 640px; hide decorative layers under 640px only when they carry no meaning.

**Checks.**

- [ ] no horizontal scroll at 320, 390 and 1280px
- [ ] contrast measured on every text pair
- [ ] keyboard reachable and focus visible
- [ ] empty state present if the block shows data

---

## 36. api endpoint

**What it is.** A api endpoint block for pages built in the dotmatrix style.

**Structure.**

```
[api endpoint]
label / eyebrow (optional, one line)
heading (one claim)
lede (max two sentences)
body (cards, rows, table or artifact)
action (one primary, optional secondary)
```

**Markup skeleton.**

```html
<section class="section container" aria-labelledby="b36-h">
  <p class="t-label">api endpoint</p>
  <h2 id="b36-h" class="t-h2">Replace with the real heading</h2>
  <p class="t-lede" style="margin-top:10px">One sentence that adds a fact.</p>
  <div class="block-api-endpoint" style="margin-top:24px">
    <!-- real content: cards, rows, artifact -->
  </div>
  <div class="btn-row" style="margin-top:24px"><a class="btn btn--primary" href="#">Primary action</a></div>
</section>
```

**Tokens read.** ground `var(--bg)`, surface `var(--surface)`, border `var(--line)`, ink `var(--fg)`, secondary `var(--fg-2)`, accent `var(--accent)`, radii `var(--radius-ctl)` and `var(--radius-panel)`.

**Copy rules.**

- heading names the subject in plain words
- lede adds one fact, not a repeat of the heading
- action label starts with a verb

**Responsive.** Stack under 640px; hide decorative layers under 640px only when they carry no meaning.

**Checks.**

- [ ] no horizontal scroll at 320, 390 and 1280px
- [ ] contrast measured on every text pair
- [ ] keyboard reachable and focus visible
- [ ] empty state present if the block shows data

---

## 37. integration card

**What it is.** A integration card block for pages built in the dotmatrix style.

**Structure.**

```
[integration card]
label / eyebrow (optional, one line)
heading (one claim)
lede (max two sentences)
body (cards, rows, table or artifact)
action (one primary, optional secondary)
```

**Markup skeleton.**

```html
<section class="section container" aria-labelledby="b37-h">
  <p class="t-label">integration card</p>
  <h2 id="b37-h" class="t-h2">Replace with the real heading</h2>
  <p class="t-lede" style="margin-top:10px">One sentence that adds a fact.</p>
  <div class="block-integration-card" style="margin-top:24px">
    <!-- real content: cards, rows, artifact -->
  </div>
  <div class="btn-row" style="margin-top:24px"><a class="btn btn--primary" href="#">Primary action</a></div>
</section>
```

**Tokens read.** ground `var(--bg)`, surface `var(--surface)`, border `var(--line)`, ink `var(--fg)`, secondary `var(--fg-2)`, accent `var(--accent)`, radii `var(--radius-ctl)` and `var(--radius-panel)`.

**Copy rules.**

- heading names the subject in plain words
- lede adds one fact, not a repeat of the heading
- action label starts with a verb

**Responsive.** Stack under 640px; hide decorative layers under 640px only when they carry no meaning.

**Checks.**

- [ ] no horizontal scroll at 320, 390 and 1280px
- [ ] contrast measured on every text pair
- [ ] keyboard reachable and focus visible
- [ ] empty state present if the block shows data

---

## 38. comparison two-col

**What it is.** A comparison two-col block for pages built in the dotmatrix style.

**Structure.**

```
[comparison two-col]
label / eyebrow (optional, one line)
heading (one claim)
lede (max two sentences)
body (cards, rows, table or artifact)
action (one primary, optional secondary)
```

**Markup skeleton.**

```html
<section class="section container" aria-labelledby="b38-h">
  <p class="t-label">comparison two-col</p>
  <h2 id="b38-h" class="t-h2">Replace with the real heading</h2>
  <p class="t-lede" style="margin-top:10px">One sentence that adds a fact.</p>
  <div class="block-comparison-two-col" style="margin-top:24px">
    <!-- real content: cards, rows, artifact -->
  </div>
  <div class="btn-row" style="margin-top:24px"><a class="btn btn--primary" href="#">Primary action</a></div>
</section>
```

**Tokens read.** ground `var(--bg)`, surface `var(--surface)`, border `var(--line)`, ink `var(--fg)`, secondary `var(--fg-2)`, accent `var(--accent)`, radii `var(--radius-ctl)` and `var(--radius-panel)`.

**Copy rules.**

- heading names the subject in plain words
- lede adds one fact, not a repeat of the heading
- action label starts with a verb

**Responsive.** Stack under 640px; hide decorative layers under 640px only when they carry no meaning.

**Checks.**

- [ ] no horizontal scroll at 320, 390 and 1280px
- [ ] contrast measured on every text pair
- [ ] keyboard reachable and focus visible
- [ ] empty state present if the block shows data

---

## 39. calculator

**What it is.** A calculator block for pages built in the dotmatrix style.

**Structure.**

```
[calculator]
label / eyebrow (optional, one line)
heading (one claim)
lede (max two sentences)
body (cards, rows, table or artifact)
action (one primary, optional secondary)
```

**Markup skeleton.**

```html
<section class="section container" aria-labelledby="b39-h">
  <p class="t-label">calculator</p>
  <h2 id="b39-h" class="t-h2">Replace with the real heading</h2>
  <p class="t-lede" style="margin-top:10px">One sentence that adds a fact.</p>
  <div class="block-calculator" style="margin-top:24px">
    <!-- real content: cards, rows, artifact -->
  </div>
  <div class="btn-row" style="margin-top:24px"><a class="btn btn--primary" href="#">Primary action</a></div>
</section>
```

**Tokens read.** ground `var(--bg)`, surface `var(--surface)`, border `var(--line)`, ink `var(--fg)`, secondary `var(--fg-2)`, accent `var(--accent)`, radii `var(--radius-ctl)` and `var(--radius-panel)`.

**Copy rules.**

- heading names the subject in plain words
- lede adds one fact, not a repeat of the heading
- action label starts with a verb

**Responsive.** Stack under 640px; hide decorative layers under 640px only when they carry no meaning.

**Checks.**

- [ ] no horizontal scroll at 320, 390 and 1280px
- [ ] contrast measured on every text pair
- [ ] keyboard reachable and focus visible
- [ ] empty state present if the block shows data

---

## 40. announcement bar

**What it is.** A announcement bar block for pages built in the dotmatrix style.

**Structure.**

```
[announcement bar]
label / eyebrow (optional, one line)
heading (one claim)
lede (max two sentences)
body (cards, rows, table or artifact)
action (one primary, optional secondary)
```

**Markup skeleton.**

```html
<section class="section container" aria-labelledby="b40-h">
  <p class="t-label">announcement bar</p>
  <h2 id="b40-h" class="t-h2">Replace with the real heading</h2>
  <p class="t-lede" style="margin-top:10px">One sentence that adds a fact.</p>
  <div class="block-announcement-bar" style="margin-top:24px">
    <!-- real content: cards, rows, artifact -->
  </div>
  <div class="btn-row" style="margin-top:24px"><a class="btn btn--primary" href="#">Primary action</a></div>
</section>
```

**Tokens read.** ground `var(--bg)`, surface `var(--surface)`, border `var(--line)`, ink `var(--fg)`, secondary `var(--fg-2)`, accent `var(--accent)`, radii `var(--radius-ctl)` and `var(--radius-panel)`.

**Copy rules.**

- heading names the subject in plain words
- lede adds one fact, not a repeat of the heading
- action label starts with a verb

**Responsive.** Stack under 640px; hide decorative layers under 640px only when they carry no meaning.

**Checks.**

- [ ] no horizontal scroll at 320, 390 and 1280px
- [ ] contrast measured on every text pair
- [ ] keyboard reachable and focus visible
- [ ] empty state present if the block shows data

---

## 41. nav bar

**What it is.** A nav bar block for pages built in the dotmatrix style.

**Structure.**

```
[nav bar]
label / eyebrow (optional, one line)
heading (one claim)
lede (max two sentences)
body (cards, rows, table or artifact)
action (one primary, optional secondary)
```

**Markup skeleton.**

```html
<section class="section container" aria-labelledby="b41-h">
  <p class="t-label">nav bar</p>
  <h2 id="b41-h" class="t-h2">Replace with the real heading</h2>
  <p class="t-lede" style="margin-top:10px">One sentence that adds a fact.</p>
  <div class="block-nav-bar" style="margin-top:24px">
    <!-- real content: cards, rows, artifact -->
  </div>
  <div class="btn-row" style="margin-top:24px"><a class="btn btn--primary" href="#">Primary action</a></div>
</section>
```

**Tokens read.** ground `var(--bg)`, surface `var(--surface)`, border `var(--line)`, ink `var(--fg)`, secondary `var(--fg-2)`, accent `var(--accent)`, radii `var(--radius-ctl)` and `var(--radius-panel)`.

**Copy rules.**

- heading names the subject in plain words
- lede adds one fact, not a repeat of the heading
- action label starts with a verb

**Responsive.** Stack under 640px; hide decorative layers under 640px only when they carry no meaning.

**Checks.**

- [ ] no horizontal scroll at 320, 390 and 1280px
- [ ] contrast measured on every text pair
- [ ] keyboard reachable and focus visible
- [ ] empty state present if the block shows data

---

## 42. mobile sheet

**What it is.** A mobile sheet block for pages built in the dotmatrix style.

**Structure.**

```
[mobile sheet]
label / eyebrow (optional, one line)
heading (one claim)
lede (max two sentences)
body (cards, rows, table or artifact)
action (one primary, optional secondary)
```

**Markup skeleton.**

```html
<section class="section container" aria-labelledby="b42-h">
  <p class="t-label">mobile sheet</p>
  <h2 id="b42-h" class="t-h2">Replace with the real heading</h2>
  <p class="t-lede" style="margin-top:10px">One sentence that adds a fact.</p>
  <div class="block-mobile-sheet" style="margin-top:24px">
    <!-- real content: cards, rows, artifact -->
  </div>
  <div class="btn-row" style="margin-top:24px"><a class="btn btn--primary" href="#">Primary action</a></div>
</section>
```

**Tokens read.** ground `var(--bg)`, surface `var(--surface)`, border `var(--line)`, ink `var(--fg)`, secondary `var(--fg-2)`, accent `var(--accent)`, radii `var(--radius-ctl)` and `var(--radius-panel)`.

**Copy rules.**

- heading names the subject in plain words
- lede adds one fact, not a repeat of the heading
- action label starts with a verb

**Responsive.** Stack under 640px; hide decorative layers under 640px only when they carry no meaning.

**Checks.**

- [ ] no horizontal scroll at 320, 390 and 1280px
- [ ] contrast measured on every text pair
- [ ] keyboard reachable and focus visible
- [ ] empty state present if the block shows data

---

## 43. command palette

**What it is.** A command palette block for pages built in the dotmatrix style.

**Structure.**

```
[command palette]
label / eyebrow (optional, one line)
heading (one claim)
lede (max two sentences)
body (cards, rows, table or artifact)
action (one primary, optional secondary)
```

**Markup skeleton.**

```html
<section class="section container" aria-labelledby="b43-h">
  <p class="t-label">command palette</p>
  <h2 id="b43-h" class="t-h2">Replace with the real heading</h2>
  <p class="t-lede" style="margin-top:10px">One sentence that adds a fact.</p>
  <div class="block-command-palette" style="margin-top:24px">
    <!-- real content: cards, rows, artifact -->
  </div>
  <div class="btn-row" style="margin-top:24px"><a class="btn btn--primary" href="#">Primary action</a></div>
</section>
```

**Tokens read.** ground `var(--bg)`, surface `var(--surface)`, border `var(--line)`, ink `var(--fg)`, secondary `var(--fg-2)`, accent `var(--accent)`, radii `var(--radius-ctl)` and `var(--radius-panel)`.

**Copy rules.**

- heading names the subject in plain words
- lede adds one fact, not a repeat of the heading
- action label starts with a verb

**Responsive.** Stack under 640px; hide decorative layers under 640px only when they carry no meaning.

**Checks.**

- [ ] no horizontal scroll at 320, 390 and 1280px
- [ ] contrast measured on every text pair
- [ ] keyboard reachable and focus visible
- [ ] empty state present if the block shows data

---

## 44. toast stack

**What it is.** A toast stack block for pages built in the dotmatrix style.

**Structure.**

```
[toast stack]
label / eyebrow (optional, one line)
heading (one claim)
lede (max two sentences)
body (cards, rows, table or artifact)
action (one primary, optional secondary)
```

**Markup skeleton.**

```html
<section class="section container" aria-labelledby="b44-h">
  <p class="t-label">toast stack</p>
  <h2 id="b44-h" class="t-h2">Replace with the real heading</h2>
  <p class="t-lede" style="margin-top:10px">One sentence that adds a fact.</p>
  <div class="block-toast-stack" style="margin-top:24px">
    <!-- real content: cards, rows, artifact -->
  </div>
  <div class="btn-row" style="margin-top:24px"><a class="btn btn--primary" href="#">Primary action</a></div>
</section>
```

**Tokens read.** ground `var(--bg)`, surface `var(--surface)`, border `var(--line)`, ink `var(--fg)`, secondary `var(--fg-2)`, accent `var(--accent)`, radii `var(--radius-ctl)` and `var(--radius-panel)`.

**Copy rules.**

- heading names the subject in plain words
- lede adds one fact, not a repeat of the heading
- action label starts with a verb

**Responsive.** Stack under 640px; hide decorative layers under 640px only when they carry no meaning.

**Checks.**

- [ ] no horizontal scroll at 320, 390 and 1280px
- [ ] contrast measured on every text pair
- [ ] keyboard reachable and focus visible
- [ ] empty state present if the block shows data

---

## 45. dialog confirm

**What it is.** A dialog confirm block for pages built in the dotmatrix style.

**Structure.**

```
[dialog confirm]
label / eyebrow (optional, one line)
heading (one claim)
lede (max two sentences)
body (cards, rows, table or artifact)
action (one primary, optional secondary)
```

**Markup skeleton.**

```html
<section class="section container" aria-labelledby="b45-h">
  <p class="t-label">dialog confirm</p>
  <h2 id="b45-h" class="t-h2">Replace with the real heading</h2>
  <p class="t-lede" style="margin-top:10px">One sentence that adds a fact.</p>
  <div class="block-dialog-confirm" style="margin-top:24px">
    <!-- real content: cards, rows, artifact -->
  </div>
  <div class="btn-row" style="margin-top:24px"><a class="btn btn--primary" href="#">Primary action</a></div>
</section>
```

**Tokens read.** ground `var(--bg)`, surface `var(--surface)`, border `var(--line)`, ink `var(--fg)`, secondary `var(--fg-2)`, accent `var(--accent)`, radii `var(--radius-ctl)` and `var(--radius-panel)`.

**Copy rules.**

- heading names the subject in plain words
- lede adds one fact, not a repeat of the heading
- action label starts with a verb

**Responsive.** Stack under 640px; hide decorative layers under 640px only when they carry no meaning.

**Checks.**

- [ ] no horizontal scroll at 320, 390 and 1280px
- [ ] contrast measured on every text pair
- [ ] keyboard reachable and focus visible
- [ ] empty state present if the block shows data

---

## 46. drawer filters

**What it is.** A drawer filters block for pages built in the dotmatrix style.

**Structure.**

```
[drawer filters]
label / eyebrow (optional, one line)
heading (one claim)
lede (max two sentences)
body (cards, rows, table or artifact)
action (one primary, optional secondary)
```

**Markup skeleton.**

```html
<section class="section container" aria-labelledby="b46-h">
  <p class="t-label">drawer filters</p>
  <h2 id="b46-h" class="t-h2">Replace with the real heading</h2>
  <p class="t-lede" style="margin-top:10px">One sentence that adds a fact.</p>
  <div class="block-drawer-filters" style="margin-top:24px">
    <!-- real content: cards, rows, artifact -->
  </div>
  <div class="btn-row" style="margin-top:24px"><a class="btn btn--primary" href="#">Primary action</a></div>
</section>
```

**Tokens read.** ground `var(--bg)`, surface `var(--surface)`, border `var(--line)`, ink `var(--fg)`, secondary `var(--fg-2)`, accent `var(--accent)`, radii `var(--radius-ctl)` and `var(--radius-panel)`.

**Copy rules.**

- heading names the subject in plain words
- lede adds one fact, not a repeat of the heading
- action label starts with a verb

**Responsive.** Stack under 640px; hide decorative layers under 640px only when they carry no meaning.

**Checks.**

- [ ] no horizontal scroll at 320, 390 and 1280px
- [ ] contrast measured on every text pair
- [ ] keyboard reachable and focus visible
- [ ] empty state present if the block shows data

---

## 47. table pagination

**What it is.** A table pagination block for pages built in the dotmatrix style.

**Structure.**

```
[table pagination]
label / eyebrow (optional, one line)
heading (one claim)
lede (max two sentences)
body (cards, rows, table or artifact)
action (one primary, optional secondary)
```

**Markup skeleton.**

```html
<section class="section container" aria-labelledby="b47-h">
  <p class="t-label">table pagination</p>
  <h2 id="b47-h" class="t-h2">Replace with the real heading</h2>
  <p class="t-lede" style="margin-top:10px">One sentence that adds a fact.</p>
  <div class="block-table-pagination" style="margin-top:24px">
    <!-- real content: cards, rows, artifact -->
  </div>
  <div class="btn-row" style="margin-top:24px"><a class="btn btn--primary" href="#">Primary action</a></div>
</section>
```

**Tokens read.** ground `var(--bg)`, surface `var(--surface)`, border `var(--line)`, ink `var(--fg)`, secondary `var(--fg-2)`, accent `var(--accent)`, radii `var(--radius-ctl)` and `var(--radius-panel)`.

**Copy rules.**

- heading names the subject in plain words
- lede adds one fact, not a repeat of the heading
- action label starts with a verb

**Responsive.** Stack under 640px; hide decorative layers under 640px only when they carry no meaning.

**Checks.**

- [ ] no horizontal scroll at 320, 390 and 1280px
- [ ] contrast measured on every text pair
- [ ] keyboard reachable and focus visible
- [ ] empty state present if the block shows data

---

## 48. upload dropzone

**What it is.** A upload dropzone block for pages built in the dotmatrix style.

**Structure.**

```
[upload dropzone]
label / eyebrow (optional, one line)
heading (one claim)
lede (max two sentences)
body (cards, rows, table or artifact)
action (one primary, optional secondary)
```

**Markup skeleton.**

```html
<section class="section container" aria-labelledby="b48-h">
  <p class="t-label">upload dropzone</p>
  <h2 id="b48-h" class="t-h2">Replace with the real heading</h2>
  <p class="t-lede" style="margin-top:10px">One sentence that adds a fact.</p>
  <div class="block-upload-dropzone" style="margin-top:24px">
    <!-- real content: cards, rows, artifact -->
  </div>
  <div class="btn-row" style="margin-top:24px"><a class="btn btn--primary" href="#">Primary action</a></div>
</section>
```

**Tokens read.** ground `var(--bg)`, surface `var(--surface)`, border `var(--line)`, ink `var(--fg)`, secondary `var(--fg-2)`, accent `var(--accent)`, radii `var(--radius-ctl)` and `var(--radius-panel)`.

**Copy rules.**

- heading names the subject in plain words
- lede adds one fact, not a repeat of the heading
- action label starts with a verb

**Responsive.** Stack under 640px; hide decorative layers under 640px only when they carry no meaning.

**Checks.**

- [ ] no horizontal scroll at 320, 390 and 1280px
- [ ] contrast measured on every text pair
- [ ] keyboard reachable and focus visible
- [ ] empty state present if the block shows data

---

## 49. otp verify

**What it is.** A otp verify block for pages built in the dotmatrix style.

**Structure.**

```
[otp verify]
label / eyebrow (optional, one line)
heading (one claim)
lede (max two sentences)
body (cards, rows, table or artifact)
action (one primary, optional secondary)
```

**Markup skeleton.**

```html
<section class="section container" aria-labelledby="b49-h">
  <p class="t-label">otp verify</p>
  <h2 id="b49-h" class="t-h2">Replace with the real heading</h2>
  <p class="t-lede" style="margin-top:10px">One sentence that adds a fact.</p>
  <div class="block-otp-verify" style="margin-top:24px">
    <!-- real content: cards, rows, artifact -->
  </div>
  <div class="btn-row" style="margin-top:24px"><a class="btn btn--primary" href="#">Primary action</a></div>
</section>
```

**Tokens read.** ground `var(--bg)`, surface `var(--surface)`, border `var(--line)`, ink `var(--fg)`, secondary `var(--fg-2)`, accent `var(--accent)`, radii `var(--radius-ctl)` and `var(--radius-panel)`.

**Copy rules.**

- heading names the subject in plain words
- lede adds one fact, not a repeat of the heading
- action label starts with a verb

**Responsive.** Stack under 640px; hide decorative layers under 640px only when they carry no meaning.

**Checks.**

- [ ] no horizontal scroll at 320, 390 and 1280px
- [ ] contrast measured on every text pair
- [ ] keyboard reachable and focus visible
- [ ] empty state present if the block shows data

---

## 50. sign in card

**What it is.** A sign in card block for pages built in the dotmatrix style.

**Structure.**

```
[sign in card]
label / eyebrow (optional, one line)
heading (one claim)
lede (max two sentences)
body (cards, rows, table or artifact)
action (one primary, optional secondary)
```

**Markup skeleton.**

```html
<section class="section container" aria-labelledby="b50-h">
  <p class="t-label">sign in card</p>
  <h2 id="b50-h" class="t-h2">Replace with the real heading</h2>
  <p class="t-lede" style="margin-top:10px">One sentence that adds a fact.</p>
  <div class="block-sign-in-card" style="margin-top:24px">
    <!-- real content: cards, rows, artifact -->
  </div>
  <div class="btn-row" style="margin-top:24px"><a class="btn btn--primary" href="#">Primary action</a></div>
</section>
```

**Tokens read.** ground `var(--bg)`, surface `var(--surface)`, border `var(--line)`, ink `var(--fg)`, secondary `var(--fg-2)`, accent `var(--accent)`, radii `var(--radius-ctl)` and `var(--radius-panel)`.

**Copy rules.**

- heading names the subject in plain words
- lede adds one fact, not a repeat of the heading
- action label starts with a verb

**Responsive.** Stack under 640px; hide decorative layers under 640px only when they carry no meaning.

**Checks.**

- [ ] no horizontal scroll at 320, 390 and 1280px
- [ ] contrast measured on every text pair
- [ ] keyboard reachable and focus visible
- [ ] empty state present if the block shows data

---

## 51. profile header

**What it is.** A profile header block for pages built in the dotmatrix style.

**Structure.**

```
[profile header]
label / eyebrow (optional, one line)
heading (one claim)
lede (max two sentences)
body (cards, rows, table or artifact)
action (one primary, optional secondary)
```

**Markup skeleton.**

```html
<section class="section container" aria-labelledby="b51-h">
  <p class="t-label">profile header</p>
  <h2 id="b51-h" class="t-h2">Replace with the real heading</h2>
  <p class="t-lede" style="margin-top:10px">One sentence that adds a fact.</p>
  <div class="block-profile-header" style="margin-top:24px">
    <!-- real content: cards, rows, artifact -->
  </div>
  <div class="btn-row" style="margin-top:24px"><a class="btn btn--primary" href="#">Primary action</a></div>
</section>
```

**Tokens read.** ground `var(--bg)`, surface `var(--surface)`, border `var(--line)`, ink `var(--fg)`, secondary `var(--fg-2)`, accent `var(--accent)`, radii `var(--radius-ctl)` and `var(--radius-panel)`.

**Copy rules.**

- heading names the subject in plain words
- lede adds one fact, not a repeat of the heading
- action label starts with a verb

**Responsive.** Stack under 640px; hide decorative layers under 640px only when they carry no meaning.

**Checks.**

- [ ] no horizontal scroll at 320, 390 and 1280px
- [ ] contrast measured on every text pair
- [ ] keyboard reachable and focus visible
- [ ] empty state present if the block shows data

---

## 52. usage meters

**What it is.** A usage meters block for pages built in the dotmatrix style.

**Structure.**

```
[usage meters]
label / eyebrow (optional, one line)
heading (one claim)
lede (max two sentences)
body (cards, rows, table or artifact)
action (one primary, optional secondary)
```

**Markup skeleton.**

```html
<section class="section container" aria-labelledby="b52-h">
  <p class="t-label">usage meters</p>
  <h2 id="b52-h" class="t-h2">Replace with the real heading</h2>
  <p class="t-lede" style="margin-top:10px">One sentence that adds a fact.</p>
  <div class="block-usage-meters" style="margin-top:24px">
    <!-- real content: cards, rows, artifact -->
  </div>
  <div class="btn-row" style="margin-top:24px"><a class="btn btn--primary" href="#">Primary action</a></div>
</section>
```

**Tokens read.** ground `var(--bg)`, surface `var(--surface)`, border `var(--line)`, ink `var(--fg)`, secondary `var(--fg-2)`, accent `var(--accent)`, radii `var(--radius-ctl)` and `var(--radius-panel)`.

**Copy rules.**

- heading names the subject in plain words
- lede adds one fact, not a repeat of the heading
- action label starts with a verb

**Responsive.** Stack under 640px; hide decorative layers under 640px only when they carry no meaning.

**Checks.**

- [ ] no horizontal scroll at 320, 390 and 1280px
- [ ] contrast measured on every text pair
- [ ] keyboard reachable and focus visible
- [ ] empty state present if the block shows data

---

## 53. billing summary

**What it is.** A billing summary block for pages built in the dotmatrix style.

**Structure.**

```
[billing summary]
label / eyebrow (optional, one line)
heading (one claim)
lede (max two sentences)
body (cards, rows, table or artifact)
action (one primary, optional secondary)
```

**Markup skeleton.**

```html
<section class="section container" aria-labelledby="b53-h">
  <p class="t-label">billing summary</p>
  <h2 id="b53-h" class="t-h2">Replace with the real heading</h2>
  <p class="t-lede" style="margin-top:10px">One sentence that adds a fact.</p>
  <div class="block-billing-summary" style="margin-top:24px">
    <!-- real content: cards, rows, artifact -->
  </div>
  <div class="btn-row" style="margin-top:24px"><a class="btn btn--primary" href="#">Primary action</a></div>
</section>
```

**Tokens read.** ground `var(--bg)`, surface `var(--surface)`, border `var(--line)`, ink `var(--fg)`, secondary `var(--fg-2)`, accent `var(--accent)`, radii `var(--radius-ctl)` and `var(--radius-panel)`.

**Copy rules.**

- heading names the subject in plain words
- lede adds one fact, not a repeat of the heading
- action label starts with a verb

**Responsive.** Stack under 640px; hide decorative layers under 640px only when they carry no meaning.

**Checks.**

- [ ] no horizontal scroll at 320, 390 and 1280px
- [ ] contrast measured on every text pair
- [ ] keyboard reachable and focus visible
- [ ] empty state present if the block shows data

---

## 54. seat list

**What it is.** A seat list block for pages built in the dotmatrix style.

**Structure.**

```
[seat list]
label / eyebrow (optional, one line)
heading (one claim)
lede (max two sentences)
body (cards, rows, table or artifact)
action (one primary, optional secondary)
```

**Markup skeleton.**

```html
<section class="section container" aria-labelledby="b54-h">
  <p class="t-label">seat list</p>
  <h2 id="b54-h" class="t-h2">Replace with the real heading</h2>
  <p class="t-lede" style="margin-top:10px">One sentence that adds a fact.</p>
  <div class="block-seat-list" style="margin-top:24px">
    <!-- real content: cards, rows, artifact -->
  </div>
  <div class="btn-row" style="margin-top:24px"><a class="btn btn--primary" href="#">Primary action</a></div>
</section>
```

**Tokens read.** ground `var(--bg)`, surface `var(--surface)`, border `var(--line)`, ink `var(--fg)`, secondary `var(--fg-2)`, accent `var(--accent)`, radii `var(--radius-ctl)` and `var(--radius-panel)`.

**Copy rules.**

- heading names the subject in plain words
- lede adds one fact, not a repeat of the heading
- action label starts with a verb

**Responsive.** Stack under 640px; hide decorative layers under 640px only when they carry no meaning.

**Checks.**

- [ ] no horizontal scroll at 320, 390 and 1280px
- [ ] contrast measured on every text pair
- [ ] keyboard reachable and focus visible
- [ ] empty state present if the block shows data

---

## 55. webhook list

**What it is.** A webhook list block for pages built in the dotmatrix style.

**Structure.**

```
[webhook list]
label / eyebrow (optional, one line)
heading (one claim)
lede (max two sentences)
body (cards, rows, table or artifact)
action (one primary, optional secondary)
```

**Markup skeleton.**

```html
<section class="section container" aria-labelledby="b55-h">
  <p class="t-label">webhook list</p>
  <h2 id="b55-h" class="t-h2">Replace with the real heading</h2>
  <p class="t-lede" style="margin-top:10px">One sentence that adds a fact.</p>
  <div class="block-webhook-list" style="margin-top:24px">
    <!-- real content: cards, rows, artifact -->
  </div>
  <div class="btn-row" style="margin-top:24px"><a class="btn btn--primary" href="#">Primary action</a></div>
</section>
```

**Tokens read.** ground `var(--bg)`, surface `var(--surface)`, border `var(--line)`, ink `var(--fg)`, secondary `var(--fg-2)`, accent `var(--accent)`, radii `var(--radius-ctl)` and `var(--radius-panel)`.

**Copy rules.**

- heading names the subject in plain words
- lede adds one fact, not a repeat of the heading
- action label starts with a verb

**Responsive.** Stack under 640px; hide decorative layers under 640px only when they carry no meaning.

**Checks.**

- [ ] no horizontal scroll at 320, 390 and 1280px
- [ ] contrast measured on every text pair
- [ ] keyboard reachable and focus visible
- [ ] empty state present if the block shows data

---

## 56. api key list

**What it is.** A api key list block for pages built in the dotmatrix style.

**Structure.**

```
[api key list]
label / eyebrow (optional, one line)
heading (one claim)
lede (max two sentences)
body (cards, rows, table or artifact)
action (one primary, optional secondary)
```

**Markup skeleton.**

```html
<section class="section container" aria-labelledby="b56-h">
  <p class="t-label">api key list</p>
  <h2 id="b56-h" class="t-h2">Replace with the real heading</h2>
  <p class="t-lede" style="margin-top:10px">One sentence that adds a fact.</p>
  <div class="block-api-key-list" style="margin-top:24px">
    <!-- real content: cards, rows, artifact -->
  </div>
  <div class="btn-row" style="margin-top:24px"><a class="btn btn--primary" href="#">Primary action</a></div>
</section>
```

**Tokens read.** ground `var(--bg)`, surface `var(--surface)`, border `var(--line)`, ink `var(--fg)`, secondary `var(--fg-2)`, accent `var(--accent)`, radii `var(--radius-ctl)` and `var(--radius-panel)`.

**Copy rules.**

- heading names the subject in plain words
- lede adds one fact, not a repeat of the heading
- action label starts with a verb

**Responsive.** Stack under 640px; hide decorative layers under 640px only when they carry no meaning.

**Checks.**

- [ ] no horizontal scroll at 320, 390 and 1280px
- [ ] contrast measured on every text pair
- [ ] keyboard reachable and focus visible
- [ ] empty state present if the block shows data

---

## 57. audit rows

**What it is.** A audit rows block for pages built in the dotmatrix style.

**Structure.**

```
[audit rows]
label / eyebrow (optional, one line)
heading (one claim)
lede (max two sentences)
body (cards, rows, table or artifact)
action (one primary, optional secondary)
```

**Markup skeleton.**

```html
<section class="section container" aria-labelledby="b57-h">
  <p class="t-label">audit rows</p>
  <h2 id="b57-h" class="t-h2">Replace with the real heading</h2>
  <p class="t-lede" style="margin-top:10px">One sentence that adds a fact.</p>
  <div class="block-audit-rows" style="margin-top:24px">
    <!-- real content: cards, rows, artifact -->
  </div>
  <div class="btn-row" style="margin-top:24px"><a class="btn btn--primary" href="#">Primary action</a></div>
</section>
```

**Tokens read.** ground `var(--bg)`, surface `var(--surface)`, border `var(--line)`, ink `var(--fg)`, secondary `var(--fg-2)`, accent `var(--accent)`, radii `var(--radius-ctl)` and `var(--radius-panel)`.

**Copy rules.**

- heading names the subject in plain words
- lede adds one fact, not a repeat of the heading
- action label starts with a verb

**Responsive.** Stack under 640px; hide decorative layers under 640px only when they carry no meaning.

**Checks.**

- [ ] no horizontal scroll at 320, 390 and 1280px
- [ ] contrast measured on every text pair
- [ ] keyboard reachable and focus visible
- [ ] empty state present if the block shows data

---

## 58. roadmap columns

**What it is.** A roadmap columns block for pages built in the dotmatrix style.

**Structure.**

```
[roadmap columns]
label / eyebrow (optional, one line)
heading (one claim)
lede (max two sentences)
body (cards, rows, table or artifact)
action (one primary, optional secondary)
```

**Markup skeleton.**

```html
<section class="section container" aria-labelledby="b58-h">
  <p class="t-label">roadmap columns</p>
  <h2 id="b58-h" class="t-h2">Replace with the real heading</h2>
  <p class="t-lede" style="margin-top:10px">One sentence that adds a fact.</p>
  <div class="block-roadmap-columns" style="margin-top:24px">
    <!-- real content: cards, rows, artifact -->
  </div>
  <div class="btn-row" style="margin-top:24px"><a class="btn btn--primary" href="#">Primary action</a></div>
</section>
```

**Tokens read.** ground `var(--bg)`, surface `var(--surface)`, border `var(--line)`, ink `var(--fg)`, secondary `var(--fg-2)`, accent `var(--accent)`, radii `var(--radius-ctl)` and `var(--radius-panel)`.

**Copy rules.**

- heading names the subject in plain words
- lede adds one fact, not a repeat of the heading
- action label starts with a verb

**Responsive.** Stack under 640px; hide decorative layers under 640px only when they carry no meaning.

**Checks.**

- [ ] no horizontal scroll at 320, 390 and 1280px
- [ ] contrast measured on every text pair
- [ ] keyboard reachable and focus visible
- [ ] empty state present if the block shows data

---

## 59. press kit assets

**What it is.** A press kit assets block for pages built in the dotmatrix style.

**Structure.**

```
[press kit assets]
label / eyebrow (optional, one line)
heading (one claim)
lede (max two sentences)
body (cards, rows, table or artifact)
action (one primary, optional secondary)
```

**Markup skeleton.**

```html
<section class="section container" aria-labelledby="b59-h">
  <p class="t-label">press kit assets</p>
  <h2 id="b59-h" class="t-h2">Replace with the real heading</h2>
  <p class="t-lede" style="margin-top:10px">One sentence that adds a fact.</p>
  <div class="block-press-kit-assets" style="margin-top:24px">
    <!-- real content: cards, rows, artifact -->
  </div>
  <div class="btn-row" style="margin-top:24px"><a class="btn btn--primary" href="#">Primary action</a></div>
</section>
```

**Tokens read.** ground `var(--bg)`, surface `var(--surface)`, border `var(--line)`, ink `var(--fg)`, secondary `var(--fg-2)`, accent `var(--accent)`, radii `var(--radius-ctl)` and `var(--radius-panel)`.

**Copy rules.**

- heading names the subject in plain words
- lede adds one fact, not a repeat of the heading
- action label starts with a verb

**Responsive.** Stack under 640px; hide decorative layers under 640px only when they carry no meaning.

**Checks.**

- [ ] no horizontal scroll at 320, 390 and 1280px
- [ ] contrast measured on every text pair
- [ ] keyboard reachable and focus visible
- [ ] empty state present if the block shows data
