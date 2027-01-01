# Testing and verification · mochi

A build is done when it has been run and looked at, not when the code is written. This is the exact procedure for this skill, in the order to run it.

## 1. Automated checks included

| script | command | checks |
|---|---|---|
| validate | `node scripts/validate.mjs <dir>` | raw hex, banned patterns, missing states, missing reduced-motion, a11y wiring, slop copy |
| contrast | `node scripts/contrast.mjs` | every token pair in `tokens.json` against WCAG floors |
| scaffold | `node scripts/scaffold.mjs <out.html> [kind]` | writes a starter page linking the tokens and components |

Run from the skill folder. `validate.mjs` takes a file or directory and exits 1 on errors, 0 with warnings listed otherwise. It ignores `references/` and `examples/` when scanning a project.

## 2. Manual matrix

| check | viewport / setting | pass condition |
|---|---|---|
| layout | 1280x800, 768x1024, 390x844, 320x640 | no horizontal scroll, no clipped text, hierarchy reads |
| zoom | 200% at 1280 | reflows to a phone-like width, all controls usable |
| keyboard | unplug mouse | skip link works, every control reachable in order, focus visible |
| states | click, hold, hover, tab, disable | every state in `states.md` visible and correct |
| forms | submit empty, wrong, right | summary, field errors linked, focus moved, success confirmed |
| dialogs | open, Escape, Tab | focus trapped then returned, Escape closes |
| reduced motion | emulate reduce | no loops, content all visible |
| slow network | Slow 3G throttle | skeletons match final layout, no jump, buttons not double-submittable |
| links | click every nav and CTA | real destination or a working anchor, no dead # |
| copy | read aloud | no filler, no slogan, no invented data |

## 3. What a finished build looks like

- One screenshot at 1280 and one at 390 appended to the handoff (or described in the reply).
- Zero errors from `validate.mjs`; contrast script reports all pairs passing.
- Only what was asked was changed; the diff is readable.
- The reply states what was built, what was verified and how, and what could not be checked (for example no real screen reader run).

## 4. Performance and quality budgets

| metric | budget |
|---|---|
| CSS shipped | under 30 KB uncompressed for a page (tokens plus components plus page styles) |
| JS shipped | zero for static marketing pages; under 8 KB for interactive demos |
| web fonts | at most 3 families / 6 files, `display=swap`, preconnect |
| images | explicit dimensions or aspect-ratio, `loading="lazy"` below the fold |
| heading order | exactly one h1, no skipped levels |
| contrast | every text pair 4.5:1, large text 3:1 |
| touch targets | 44px minimum on phones |

## 5. Common failures to watch for in this style

- run node scripts/validate.mjs on the built source and fix every error.
- check nothing causes horizontal scroll at 320 and 390px, especially the hero auras and the ticker.
- confirm every tinted fill carries ink text, never white.
- check the primary button has rest, hover and press states and that reduced motion removes the lift.
- confirm there are no rotated elements, ink outlines, hard offset shadows or confetti in the build.

## 6. When something fails

- If the style conflicts with the user's own design system, the user's system wins; note the conflict once and move on.
- If a check cannot run in this environment (no browser, no network), say exactly which check was skipped and why; do not claim it passed.
- If a script flags a finding in third-party code, fix only your own source and report the rest.

