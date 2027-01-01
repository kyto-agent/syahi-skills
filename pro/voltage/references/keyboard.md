# Keyboard and screen reader map · voltage

Every interactive part of a voltage page, how it behaves with a keyboard, and what a screen reader announces. Use it to test a page with the keyboard only.

**Style:** loud neo-brutalist commerce: pink ground, thick black borders, hard offset shadows, yellow buttons and raw stamps · **Tier:** pro

## Global order

1. Skip link is the first focusable element and moves focus to `#main`.
2. Navigation links in DOM order, then the nav actions.
3. Main content in visual order: headings (not focusable), then controls.
4. Footer links last.

## Component map

| component | keys | focus behaviour | announced as |
|---|---|---|---|
| Link | Enter activates | visible ring, no outline removal | link plus text |
| Button | Enter, Space activate | ring; disabled skipped | button plus label |
| Primary button | Enter, Space | ring | button plus verb and object |
| Text input | type; Tab leaves | ring on field | label, value, hint, error if invalid |
| Select | Arrow keys change, Enter closes | ring | combobox with current value |
| Checkbox | Space toggles | ring on box | checkbox, checked state, label |
| Radio group | Arrow keys move and select | ring on selected | radio group legend then options |
| Switch | Space toggles | ring on track | switch, checked state, label |
| Tabs | Left/Right or Home/End (script), Tab into panel | roving tabindex | tab, selected, controls panel |
| Accordion | Enter or Space opens; Tab to summary | ring on summary | button, expanded or collapsed |
| Dialog | Escape closes; Tab cycles inside | focus moves to first control; returns to trigger | dialog plus title text |
| Menu | Arrow keys move, Escape closes | focus on menu item; returns to trigger | menu with items; danger item last |
| Toast | no interaction unless it has action | not focused; announced | status with title and text |
| Tooltip | Escape dismisses | shown on focus and hover | description attached by aria-describedby |
| Table sort (if any) | Enter on header toggles | ring on header button | column header with sort state |
| Pagination | Tab to buttons; Enter | disabled buttons skipped | navigation plus range text |

## What screen readers hear on the pages

- **Landing:** banner, navigation landmark, main with heading level 1, sections with level 2, footer with contentinfo. Every icon is skipped. Status dots are skipped; the words beside them are read.
- **Dashboard:** sidebar is a navigation landmark with an aria-label; the table has scope on headers; the reminder button announces its new label after the click.
- **Invoice:** breadcrumb navigation labelled; line items table with column scopes; totals as a description list read in pairs; toast announced through role=status.
- **Sign in:** form with labels; the error paragraph is attached by aria-describedby and read after the field; submit button names the action.
- **Settings:** tablist with an aria-label; panels hidden with the hidden attribute so unselected content is skipped; saved toast announced.

## Testing script

1. Unplug the mouse. Tab from the top; count the stops until the main action and make sure the ring is visible on every one.
2. Activate every control with Enter or Space; check nothing traps focus except an open dialog.
3. Open a dialog, press Escape, confirm focus returns to the button that opened it.
4. Turn on VoiceOver or NVDA and read the landing page top to bottom; check the heading order on the rotor.
5. Submit a form with one invalid field; hear the label, value, hint and error in that order.
6. Run Lighthouse accessibility on the page; resolve every finding that affects semantics.

## Common traps in this style

- Removing the focus ring because it clashes with a card border; never do that. Adjust offset instead.
- Making a whole card clickable by wrapping it in a link and leaving the inner button focusable (two stops in one visual target).
- Giving status dots `role=img` or an aria-label; hide them and let the word speak.
- Using `aria-live` on a whole table; announce the result in a single status line instead.
- Hiding the selected tab panel with `display:none` instead of `hidden`; both skip it, but hidden keeps ARIA relationships simple.

