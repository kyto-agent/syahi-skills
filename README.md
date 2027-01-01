# syahi-skills

Twelve complete UI style skills for AI coding agents, rebuilt from scratch in January and February 2027. Each skill is a self-contained folder: token sheet, component library, 38 base reference guides plus 27 extra atlas and playbook files for pro skills, five live reference pages, 27 finished example pages, and three zero-dependency Node scripts.

| skill | tier | lines | files | style in one line |
|---|---|---|---|---|
| `apple-ui` | free | 12,213 | 79 | a product page is a stage with one object on it |
| `zox` | free | 12,063 | 79 | a dark stage where the product is the only thing lit |
| `mochi` | pro | 40,380 | 158 | soft, warm and alive on a cream page, still a real product site |
| `vizi` | pro | 32,335 | 108 | a sharp, hairline product system with one chili-red accent and real UI on the page |
| `lexo` | pro | 32,073 | 108 | linear-grade dark craft: graphite ground, indigo-lit hairlines, a live product window in the hero |
| `schematic` | pro | 31,895 | 108 | an engineering manual you can click: graph paper, safety orange, schematic frames and mono spec rows |
| `dotmatrix` | pro | 31,871 | 108 | a monochrome hardware interface: dot-matrix display, red indicator, OS widget frames and barcode rules |
| `ember` | pro | 31,884 | 108 | a warm paper planner with razor grid lines, ember-orange marks and a calendar that shows the day |
| `pebble` | pro | 31,924 | 108 | a calm personal workspace with warm blush ground, floating pebbles, sticker chips and soft lifted cards |
| `voltage` | pro | 31,869 | 108 | loud neo-brutalist commerce: pink ground, thick black borders, hard offset shadows, yellow buttons and raw stamps |
| `quill` | pro | 31,871 | 108 | a quiet literary page: paper ground, serif display, an index of hairlines and one deep green ink |
| `stage` | pro | 31,900 | 108 | a violet theatre: deep stage ground, floating gradient orbs, glass cards and a gradient closing band |

Line counts are `wc -l` across all files in the folder. Folder layout: free skills in `skills/<name>/`, pro skills in `pro/<name>/`. All pro skills are over 30,000 lines.

## what is inside one skill

- `SKILL.md` entry point: when to use, four-line plan, load order, quick references, verify loop, study notes
- `references/tokens.css` raw palette, semantic aliases, type scale, space, layout, motion, controls, reset, z-index
- `references/components.css` full shared component library plus the style's signature parts
- `references/patterns.html`, `specimens.html`, `colour.html`, `states.html`, `motion.html` live reference pages
- `references/*.md` 38 base guides (colours, typography, layout, motion, accessibility, voice, states, pages, components, rules, recipes, prompts, checklist, api, foundations, testing, layouts, scripts, copy, glossary, migration, tokens-reference, page-patterns, audit, blocks, qa, email, print, handbook, performance, i18n, code-review, variants, keyboard, forms, tables, icons)
- pro skills add 27 more guides: primitives atlas (60 primitives), sections atlas (45 sections), page blueprints (31 pages), motion cookbook, email library, scripts cookbook, case studies, playbooks, component anatomy, accessibility atlas, testing atlas, data-visualisation, forms atlas, tables atlas, performance, i18n, audit workbook, swipe file, pattern atlas, css cookbook, blocks library (60 blocks), layouts atlas, responsive atlas, troubleshooting, glossary, Q&A, extended cookbook, dos-and-donts, examples walkthrough and states atlas
- `examples/` 27 complete pages built with the same Raseed invoicing product: landing, pricing, dashboard, docs, article, signin, settings, 404, onboarding, changelog, customers, invoice, components, blog, contact, about, faq, security, integrations, roadmap, terms, press, team, status, waitlist, emails, print-invoice. `mochi` also ships six full small-business demo sites (42 extra pages)
- `scripts/validate.mjs`, `contrast.mjs`, `scaffold.mjs`, `rules.json`

## use a skill

Drop the folder into your agent's skills directory (for example `~/.claude/skills/syahi-zox/`) and ask for a page in that style. To preview locally:

```bash
cd skills/zox
python3 -m http.server 8080
# http://localhost:8080/references/patterns.html
# http://localhost:8080/examples/landing.html
```

## verify

```bash
cd skills/zox
node scripts/contrast.mjs          # recomputes every contrast pair; prints all N measured pairs pass
node scripts/validate.mjs examples/landing.html
```

All twelve skills pass `contrast.mjs` (20 measured pairs each) and every example and reference page validates with 0 errors under `validate.mjs`.

## live site

https://kyto.devanshx.com/syahi-skills/ · per-skill details and before/after drag sliders at `compare/<skill>/`, full demo pages at `sites/<skill>/`.

## zip

`syahi-skills.zip` at the repo root contains the skill folders and this README.
