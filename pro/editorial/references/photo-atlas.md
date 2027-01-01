# Photo and illustration atlas · direction, crops, captions and credits

Photography in the editorial style is documentary: available light, the subject at work, no stock models, no neatly arranged props. Illustration is line drawing: one stroke weight, ink on paper, one accent fill. This atlas is the art direction half: what to commission, how to crop, how to caption, how to credit, and how the SVG line drawing is built.

Companion files: `playbook-c.md` section 2 (photo direction table), `copy-atlas.md` section 4 (caption patterns), `data-viz.md` (charts as figures).

---

## 1. What we commission

| role | shot | count per issue | where it goes | rights |
|---|---|---|---|---|
| lead plate | a scene, horizontal 3:2 | 1 per feature | full well, after the first block | publication, one issue and web |
| portrait | subject at work, 4:5 | 1 per interview, 1 per big feature | rail, 220 to 320px | as above |
| detail | object or hand, 1:1 | 0 to 2 per feature | rail list or inline 120px | as above |
| walk-and-shoot set | 8 to 14 frames, same day | 1 set per reportage | 2 to 3 used, the rest archived | as above |
| archive plate | scanned original | as needed | features, obituaries | licence per item |
| illustration | line drawing, one accent | 1 per 0 to 2 pieces | figure or opener | publication, one issue and web |
| chart | inline SVG | 1 to 5 per data essay | `.figure` | publication, web and print |

What is never commissioned: a handshake, a laptop on a desk, a smiling group facing the camera, a "businessman looking at charts", anything with a model release bought from an agency.

---

## 2. The photographic brief, in six lines

A brief that fits on a phone screen gets shot. Six lines, in this order:

```
1. Piece and role: "Lead plate for 'Six hours on the night bus', page 22."
2. What it must show: the Route 19 between the hospital gate and the docks, at night.
3. What must be in it: the driver, the aisle, at least one passenger on their way to work.
4. What must not be in it: no posed portraits, no flash, no branding on the bus unless it is the route sign.
5. Deadline and delivery: 6 frames, contact sheet by Friday 16:00, graded selects in 24 hours.
6. Rights and credit: Even, print and web, one issue; credit "Photograph: Idris Kamau for Even".
```

| brief element | why it matters | common failure |
|---|---|---|
| role | the photograph's job is known before it is shot | the photographer guesses "cover" and returns a portrait |
| what it must show | the subject of the piece is the subject of the photograph | a nice picture of a bus that is the wrong route |
| must be in / must not be | prevents the generic | three frames of a closed gate |
| deadline | the flatplan has a slot for art outstanding | art arrives after proof one |
| rights | the licence is agreed before the shoot | a photograph nobody can legally publish |
| credit | the caption is written from the same line | "Photograph: agency" three weeks later |

---

## 3. Crop and aspect ratio

| ratio | pixels at 2× | use | rule |
|---|---|---|---|
| 3:2 | 1600×1067 | lead plate, archive plate | landscape only; a 3:2 portrait is a mistake |
| 4:5 | 880×1100 | portrait in the rail | head in the upper third, hands visible |
| 1:1 | 240×240 | detail, author thumbnail | an object, not a face |
| 16:9 | 1920×1080 | never in print, only social cards | card only |
| 2:3 | 800×1200 | cover only | not used in the body |

```css
.figure img{width:100%;height:auto;border:1px solid var(--line)}
.figure--plate img{border:0;border-top:1px solid var(--line-2);border-bottom:1px solid var(--line)}
.figure--portrait{max-width:280px}
.figure--detail{max-width:120px}
```

Crop rules:

1. A face is never cropped above the eyes or through the chin.
2. Hands stay in the frame when the piece is about work.
3. A horizontal plate stays horizontal at every breakpoint; on a phone it fills the width and the subject may leave the frame — brief for a central subject.
4. No crop on an archive photograph that changes its meaning (a row of workers cropped to one worker changes the caption).
5. One photograph per figure. A pair of photographs is a 6/6 grid with two captions, not a collage.

---

## 4. The picture furniture

```html
<figure class="figure figure--plate">
  <img src="images/route-19-gate.jpg" alt="A lit bus shelter on an empty road, a printed timetable under glass" width="1600" height="1067" style="width:100%">
  <figcaption>The stop outside the hospital, 23:12. The printed timetable still shows the 00:20 service. Photograph: Idris Kamau for Even.</figcaption>
</figure>
```

```html
<figure class="figure figure--portrait">
  <img src="images/nkemelu.jpg" alt="Amara Nkemelu in the doorway of an unfinished clinic, a roll of drawings under her arm" width="880" height="1100" style="width:100%;border:1px solid var(--line)">
  <figcaption>Amara Nkemelu at the Kibera site, January 2027. Photograph: Idris Kamau.</figcaption>
</figure>
```

```html
<figure class="figure figure--detail">
  <img src="images/lamp.jpg" alt="A brass lamp with a cracked glass shade on a wooden counter" width="240" height="240" style="width:100%;border:1px solid var(--line)">
  <figcaption>The lamp on the counter, older than the shop. Photograph: Idris Kamau.</figcaption>
</figure>
```

| part | spec | note |
|---|---|---|
| frame | top rule 1px `--line-2`, bottom rule 1px `--line` for plates; 1px border for portraits | no rounded corners, no shadow, no frame graphics |
| caption | below, `--fs-xs`, `--muted`, 62ch max | subject, verb, place, date, credit |
| figure number | only for charts and diagrams | photographs do not take a figure number |
| credit | at the end of the caption, the same wording every time | "Photograph: Name for Even." |
| source | for archive: collection, box, item | "From the county archive, box 44." |

---

## 5. Alt text: the writing rules

Alt text is written for a reader who cannot see the photograph, and it answers: what is here, and why does it matter to the piece?

| rule | do | don't |
|---|---|---|
| describe what is visible | "Men walking out of a lit factory gate at night, coats over their arms" | "image of workers" |
| include the place or state | "A bus stop at night with a printed timetable under glass" | "bus stop" |
| mention text in the image | "A hand-painted sign reading 'closed until further notice'" | omit the sign |
| be specific about people | "Amara Nkemelu in the doorway holding a roll of drawings" | "a woman" |
| keep it under 25 words | one sentence | three sentences |
| no credit | credit lives in the caption | "Photo by Idris Kamau" |
| no "photo of" | start with the subject | "This is a photo of…" |
| decorative | `alt=""` and no figure wrapper | omit alt |
| charts | the trend in one sentence, or `<title>` | "a chart" |

```html
<img src="images/sign.jpg" alt="A hand-painted sign in a shop window reading closed until further notice" width="1200" height="800" style="width:100%;border:1px solid var(--line)">
```

Never write alt text that repeats the caption word for word: the caption is read after the image by a sighted reader; an alt that matches the caption adds nothing.

---

## 6. Crediting

| who | credit line |
|---|---|
| staff photographer | Photograph: Idris Kamau for Even. |
| commissioned photographer | Photograph: Idris Kamau. |
| agency | Photograph: agency name. |
| archive | From the county archive, box 44. |
| reader | Photograph: J. Fenn. |
| illustrator | Illustration: Anneke Voss for Even. |
| drawing by the subject | Drawing: Amara Nkemelu. |
| chart | Chart: Even, from clinic logs. |
| cover | Cover photograph: Idris Kamau. |

Three rules:

1. The credit is part of the caption and uses the same wording on every page.
2. A photograph with two contributors is credited once: "Photograph: Idris Kamau. Illustration: Anneke Voss."
3. The licence record (term, scope, fee) is stored with the image file, not only in an email.

```html
<!-- licence record kept beside the file, as data attributes on the figure -->
<figure class="figure" data-credit="Idris Kamau" data-licence="Even, print and web, 2027, one issue" data-source="commissioned 2027-01-12" data-box="wip/route-19">
  <img src="images/route-19-gate.jpg" alt="A lit bus shelter on an empty road, a printed timetable under glass" width="1600" height="1067" style="width:100%">
  <figcaption>The stop outside the hospital, 23:12. Photograph: Idris Kamau for Even.</figcaption>
</figure>
```

---

## 7. Archive photographs

| step | action |
|---|---|
| scan | 600dpi, 16-bit greyscale for black-and-white, colour cast left as printed |
| tone | never "enhanced": the paper's grain is part of the record |
| crop | none that changes meaning |
| caption | subject, date (or "undated"), collection, box, item number |
| credit | "From the county archive, box 44, undated." |
| rights | archive licence number recorded |
| publication | a detail crop is allowed only as a second figure and is captioned "detail" |

```html
<figure class="figure figure--plate">
  <img src="images/consolu-1979.jpg" alt="A crowd of workers standing outside a factory gate at dusk, in coats and flat caps" width="1600" height="1067" style="width:100%">
  <figcaption>The night shift leaving the Consett works, 1979. From the county archive, box 44, undated. Photograph: county archive.</figcaption>
</figure>
```

---

## 8. Line illustration: the drawing system

Illustration in this style is a drawing made of rules: one stroke weight (1.5 units in a 480-unit viewBox), no fills except the single accent, no gradients, no hatching.

### 8.1 The drawing recipe

```html
<figure class="figure">
  <div class="figure__frame">
    <svg viewBox="0 0 480 200" role="img" aria-labelledby="ill-steelworks-title" style="width:100%;height:auto">
      <title id="ill-steelworks-title">A line drawing of the works: three stacks, a gantry and a cooling tower</title>
      <g fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round">
        <rect x="40" y="120" width="180" height="60"></rect>
        <rect x="80" y="80" width="24" height="40"></rect>
        <rect x="140" y="60" width="24" height="60"></rect>
        <rect x="196" y="90" width="20" height="30"></rect>
        <path d="M240 180 L300 100 L360 180"></path>
        <path d="M300 100 L300 60"></path>
        <line x1="20" y1="180" x2="460" y2="180"></line>
      </g>
      <rect x="256" y="96" width="88" height="8" fill="var(--accent)"></rect>
    </svg>
  </div>
  <figcaption><span class="figure__num">Fig. 3</span> The works in 1979: three stacks, one gantry, one cooling tower. Drawing: Anneke Voss.</figcaption>
</figure>
```

| element | spec |
|---|---|
| viewBox | 480×200 or 480×260, never square |
| stroke | `currentColor`, 1.5 units, `stroke-linecap:round` |
| fills | none, except one accent shape per drawing |
| ground line | one `line` across the bottom, never a frame |
| text in drawing | none; labels go in the caption |
| title | one sentence describing the drawing |
| licence | "Illustration: Name for Even." |

### 8.2 Three drawing types

| type | what it draws | lines | accent |
|---|---|---|---|
| elevation | a building or works from the front | 8 to 16 | one roof line or one window band |
| scene | a place reduced to three objects | 6 to 12 | one object |
| diagram | how a thing works | 12 to 24 plus 2 to 4 arrows | the moving part |

A drawing that needs shading to be understood is a different view of the subject, not a harder drawing. Redraw from the side.

---

## 9. The illustration brief

Five lines, in writing, before the drawing starts:

```
1. Piece and placement: "Opener illustration for 'The closing notice', Issue 07, p. 14."
2. What it shows: "The works in 1980: three stacks, one gantry, the cooling tower."
3. What it argues: "The plant was a system, not a ruin."
4. Constraints: line only, ink on paper tone, one accent, 480×200 units, no hatching.
5. Rights and deadline: Even, print and web; first pencil frame in three days, final in six.
```

A brief without line 3 produces decoration. The drawing should make the piece's argument visible before the first paragraph.

---

## 10. The image on the page: layout rules

| placement | image | caption | breakpoint notes |
|---|---|---|---|
| lead plate | full well width, 3:2 | below, 62ch | at 390 the width is the gutter; the subject stays central |
| portrait in rail | 220 to 320px, 4:5 | below, two lines | at 900 the rail stacks and the portrait becomes a 280px block |
| inline detail | 120px, 1:1 | below, one line | floats nowhere; it is a small figure, not a float |
| two-up | 6/6 grid, 3:2 each | separate captions | at 900 becomes one column |
| illustration | full well, no border | below, figure number | prints as vector |
| chart | full well | below, figure number and source | see `data-viz.md` |

```css
.figure--pair{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:var(--sp-5)}
@media(max-width:900px){.figure--pair{grid-template-columns:1fr}}
```

Rules: no photograph is placed behind text; no text sits over a photograph without a solid `--bg` panel; no image bleeds to the viewport edge; no image is used as a section background.

---

## 11. Caption and credit checklist

| check | pass |
|---|---|
| caption has a subject and a verb | yes |
| caption states the place and date where relevant | yes |
| caption carries the credit, same wording on every page | yes |
| alt text describes what is visible and why it matters | yes |
| alt does not start "image of" or repeat the caption | yes |
| decorative rules and dots are CSS, not images | yes |
| no stock, no handshake, no posed group facing the camera | yes |
| `width` and `height` on every `<img>` | yes |
| licence record stored with the file | yes |
| archive caption carries collection, box and "undated" where true | yes |
| illustration uses one stroke weight and one accent fill | yes |
| chart carries `<title>` and a takeaway caption | yes |
| figures print without breaking across a page | yes |
