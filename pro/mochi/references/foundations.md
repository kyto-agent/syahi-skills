# Foundations · mochi

**Style:** colour and bounce on a warm cream page, still a real product site.

**Tier:** pro · **Use it when:** consumer apps, creative tools, communities, playful brands, friendly SaaS and product sites.

## 1. What this style is

- warm cream ground #fff9f2 and white cards; ink is purple-brown #241b2f, never grey.
- a fruit palette: berry #c41f45 is the action, yuzu #ffc93c, matcha #2fb67a, sky #3d8bff, grape #8b5cf6 and mint are supporting colours.
- colour carries joy but not everything at once: one dominating fruit colour per section, ink for type.
- chunky geometry: 14px controls, 24px cards, 2px ink outlines and a hard offset shadow on hero/card elements.
- Bricolage Grotesque display with DM Sans body; JetBrains Mono only for prices and ids.
- animation is part of the design: bouncy springs, floating blobs, sticker tilt, squish on hover, confetti on a win.
- the page still has to work as a product site: clear headline, real screens, real prices, fast comprehension.
- stickers and badges are rotated a few degrees; everything else stays aligned to the grid.
- small copy is friendly, short and concrete; no baby talk, no emoji in body text.
- motion is always under the reduced-motion guard; nothing essential depends on it.

## 2. What makes it different

| axis | this style's answer |
|---|---|
| ground | `--mc-cream` resolved light value |
| display face | `"Bricolage Grotesque", "DM Sans", system-ui, sans-serif` |
| body face | `"DM Sans", system-ui, -apple-system, "Segoe UI", Roboto, sans-serif` |
| label rule | uppercase, .08em tracking |
| primary action | var(--mc-berry) fill |
| corners | controls 14px, panels 24px |
| structure | 112px sections, 12 columns |
| motion | 200ms state, 520ms enter, cubic-bezier(.22,1.2,.36,1) |

## 3. Decision framework when the brief is vague

When a request says only "make it look good" or gives no visual cue, run this sequence instead of defaulting to whatever you built last time:

1. **Name the subject and its audience** in one sentence. A dashboard for a dentist reads differently to a launch page for a synthesizer.
2. **Ask what the page must do in three seconds.** Read a number, pick a plan, sign in, or understand a product.
3. **Check the project's own rules first.** A `DESIGN.md`, token file or existing component library wins for what already exists. Read it completely before styling anything.
4. **Set the dials:** density (airy or dense), formality (plain or formal), expressiveness (quiet or bold). Write them down in the plan.
5. **Pick the loads.** Name the one screen that carries the most weight (usually the hero or the main table) and spend the boldness there.
6. **Write the four-line plan before markup.** Colours by role, type by role, layout with the grid and rail, the signature move.
7. **Review the plan for defaults.** Anything that would be the same if the product were any other product is not a decision yet; change it or name why it stays.
8. **Build top to bottom, check with a real viewport,** and run the verify list in `SKILL.md`.

## 4. Anti-slop list

Tells that make a page look machine-made in any style:

- Blurred gradient blobs behind a hero (except where the style explicitly budgets a single controlled glow).
- A small tracked-out all-caps eyebrow above every heading, including ones that say nothing.
- Italic serif display headlines, or one word in the headline italicised or coloured without a reason.
- Rows of big counters with tiny labels above or below them, with no narrative.
- Three identical rounded cards as the only feature layout.
- Middle dots joining meta strings, arrows on every link, emoji in bullets.
- Fade-and-slide-up on every section, springy hover on every card, parallax on product UI.
- Invented names (John Doe, Acme), invented telemetry, fake logos, placeholder lorem.
- Disabled buttons with no reason, errors that only say "Something went wrong".

## 5. Working with an existing project

- If tokens exist, map this style's roles onto the project's names; do not paste a second set of `:root` variables over existing ones.
- If a component library exists, build the page from its components and apply this style's tokens, typography and spacing rules rather than importing `components.css` alongside it.
- A choice the user rejected never comes back. Write rejected options down if the session is long.
- Scope edits to what was asked; do not restyle unrelated screens or add unrequested features.

## 6. Refusing the defaults in prompts

- If the brief asks for one of this style's banned traits (for example "make it pop with purple gradients" in zox), the brief wins: follow it, and note one line that it departs from the style.
- If the brief names a competitor look, extract its principles (density, hierarchy, colour restraint) rather than copying its assets or logo.

## 7. Files in this skill

| file | what it is for |
|---|---|
| `SKILL.md` | the entry point and working method |
| `references/tokens.css` | the complete token sheet, import first |
| `references/tokens.json` | token export for docs and scripts |
| `references/components.css` | components driven only by tokens |
| `references/colours.md` | palette, aliases, measured contrast |
| `references/typography.md` | faces, scale, micro-typography |
| `references/layout.md` | grid, space, breakpoints, wireframes |
| `references/motion.md` | durations, curves, patterns |
| `references/accessibility.md` | keyboard, contrast, forms, testing |
| `references/voice.md` | tone and copy patterns |
| `references/states.md` | eight states per component |
| `references/pages.md` | eight page recipes |
| `references/cookbook.md` | 24 copy-paste blocks |
| `references/api.md` | every token variable and component class |
| `references/testing.md` | verification procedure |
| `references/patterns.html` | live pattern library |
| `references/specimens.html` | live type specimen |
| `references/colour.html` | live palette and contrast table |
| `examples/` | full example pages in this style |
| `scripts/` | validate, contrast and scaffold helpers |

