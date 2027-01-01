# Code review guide · apple-ui

How to review a pull request that adds or changes a apple-ui page. Findings are written as rule number, file and line, then the concrete fix. Reviews cover correctness, accessibility, style adherence and evidence.

**Style:** a product page is a stage with one object on it · **Tier:** free

## Review order

1. Does the page do what the PR says it does? Open it and click the main action.
2. Run the scripts and screenshots; treat missing evidence as a finding.
3. Read the diff for raw values, banned patterns and inline handlers.
4. Check semantics and accessibility in the markup.
5. Check style-specific obligations from the do and don't lists.

## What to look for in the diff

| pattern in diff | finding | fix |
|---|---|---|
| Hex, rgb() or hsl() in a component or page CSS | raw colour outside tokens | use the semantic alias or add a token |
| Inline box-shadow or radius | invented elevation | use the token or remove |
| font-size in px outside the scale | off-scale type | use .t-* utility or a scale token |
| div with role=button or onclick | fake control | use a real button or link |
| button without type | implicit submit bug | add type=button or submit |
| input with placeholder but no label | missing label | add label with for and id |
| img without alt or width/height | a11y and CLS | add alt and dimensions |
| table without .table-wrap | overflow at 320 | wrap the table |
| fixed width greater than container | overflow on mobile | use max-width 100% or a grid |
| new keyframe without reduced-motion guard | motion bug | wrap or add the reduce override |
| two btn--primary on one screen | focus lost | demote one to secondary or link |
| new colour token without contrast entry | unmeasured | add to contrast script and colours.md |
| dead link or anchor | broken navigation | fix href or remove |
| lorem or placeholder name | content not done | use the copy deck values |

## Example review comments

```
request changes

pricing.html:88 [rule 4] The muted caption on the featured plan sits on --bg-2 at 11px and fails 4.5:1. Use --fg-2 and .t-sm.
pricing.html:102 [rule 5] Three btn--primary in one view; the featured plan keeps primary, the other two become secondary.
components.css:14 [tokens] Added a new shadow inline on .plan. Either use --shadow-dropdown or add a token, measure and document it.
signin.html:31 [a11y] Password field error is colour-only. Add <p class="field__error" id="pw-err"> and aria-describedby on the input.
signin.html:28 [semantics] The heading order skips h1 to h3. Change the brand line to a p.nav__brand and keep one h1 on the page.
evidence: contrast.mjs exit 0 on base, validate.mjs 3 errors above, screenshots attached at 1280 and 390.
```

## Approving

- [ ] Scripts pass on the changed files.
- [ ] Screenshots attached at desktop and mobile, or a short note why not.
- [ ] Copy matches the product's real state and naming.
- [ ] No new dependencies.
- [ ] If a rule was bent, the PR says which one and why.

## Reviewing a whole page against the style

Use the pass table from `audit.md`. Every row has evidence from the file or the screenshot, not opinion. Where a finding is subjective (does the hero feel right), say so and give the reader the choice; where a finding is measurable, state the value.

Style-specific checks for apple-ui:

- [ ] centre the hero headline and keep it to two short lines
- [ ] use the frosted sticky pill nav with 20px blur on marketing pages
- [ ] float a white product card with the real invoice or calculator inside
- [ ] use a pill primary and a link or outlined pill as secondary, never two fills
- [ ] put the three strongest facts in a quiet spec strip under the product
- [ ] reveal each section once with a 16px rise over 700ms
- [ ] footnote every claim that needs a condition
- [ ] avoided: mix two headlines in one section
- [ ] avoided: add hard 2px borders or sharp-cornered boxes
- [ ] avoided: introduce a second blue or a purple gradient
- [ ] avoided: decorate with emoji, clip art or stock icons
- [ ] avoided: animate every card on hover with a spring
- [ ] avoided: put prices and long terms inside the opening three-second screen
- [ ] avoided: use pure black text in light mode; ink is #1d1d1f
- [ ] avoided: use glass blur on cards; glass belongs to the sticky nav only

