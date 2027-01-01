# Code review guide · luxe

How to review a pull request that adds or changes a luxe page. Findings are written as rule number, file and line, then the concrete fix. Reviews cover correctness, accessibility, style adherence and evidence.

**Style:** an atelier page, not a storefront; things are scarce, so the page waits · **Tier:** free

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

Style-specific checks for luxe:

- [ ] centre the hero inside a 34rem column with a hairline ornament above the headline
- [ ] use a deep green closing band with ivory serif type and one ivory button
- [ ] set labels in Inter 10.5px uppercase with .28em tracking
- [ ] use a 3-cell atelier grid divided by hairlines for key facts
- [ ] use one italic word in the display headline at most
- [ ] put prices in tabular lining figures and everything else in oldstyle
- [ ] space sections 144px apart on desktop, 84px on phones
- [ ] avoided: use pure white as a ground or a card fill
- [ ] avoided: fill any surface with gold or put gold text at small sizes
- [ ] avoided: use Inter or a system sans for headlines
- [ ] avoided: centre body paragraphs; centre the block, keep text flush left
- [ ] avoided: add rounded cards above 2px, shadows or gradients
- [ ] avoided: invent a dark theme or a neon accent
- [ ] avoided: use bold weights on Cormorant; stay at 400 and 500
- [ ] avoided: use emoji, stock handshake photos or exclamation marks

