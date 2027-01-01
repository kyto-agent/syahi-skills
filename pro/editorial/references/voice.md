# Voice and copy · editorial

Words are design material. This file gives the voice for this style, the exact wording patterns for actions, errors, empty and loading states, and a rewrite table you can apply to any draft.

## 1. Voice

Written, precise, unhurried: report or essay voice. Headlines may be long and declarative; captions inform; no exclamation marks or emoji.

Rules that hold everywhere:

- Write to the reader in the second person when the copy is about them; describe the product in the third person.
- One name for one thing through the whole flow. If the button says "Send reminder", the toast says "Reminder sent", never "Notification dispatched".
- Standard words for standard actions: Sign in, Sign out, Save, Cancel, Delete, Continue, Back, Settings, Search, Close.
- Sentence case for headings, buttons, labels and links. No title case, no all caps outside this style's label rule.
- No exclamation marks, no emoji in UI copy, no exclamation-driven urgency, no jokes on errors.
- Short sentences: one idea per sentence, one job per paragraph.

## 2. Headlines and sections

- The h1 states the product's job in 12 words or fewer, in words a customer would say out loud.
- Section headings name their content ("Pricing", "What happens when a client pays"), never a vague tease ("Built for you").
- The lede adds one concrete detail: who it is for, what changes, one limit or number.
- Never use "the future of", "supercharge", "seamless", "effortless", "empower", "unlock".

## 3. Buttons and actions

Every button label is a verb plus an object, and the result message repeats the verb:

| label | what it does | result copy |
|---|---|---|
| Read the issue | opens the current issue | Issue opens |
| Subscribe | starts the subscription | Subscribed. Check your email. |
| Send reminder | sends reminder 3 of 3 | Reminder sent |

- One primary button per view. Secondary actions are secondary buttons or links.
- Destructive buttons say the verb and object ("Delete invoice"), not "Yes" or "OK".
- Link text describes the destination ("reminder email sample"), never "click here" or "learn more" alone.

## 4. States copy

| state | pattern | example |
|---|---|---|
| empty | what will appear + the one action that fills it | No invoices yet. Send your first invoice and it will appear here. |
| loading under 1s | verb + ellipsis character, no exclamation | Sending reminder… |
| loading over 1s | say what is loading and where | Loading your ledger… |
| success | past tense result plus the object | Reminder 3 of 3 sent to Northline Coffee. |
| error (field) | what is wrong, how to fix, in one line under the field | Enter a full email address, like billing@studiooak.com. |
| error (form) | same in a summary at the top, linked to fields | 2 fields need a look before we can send this. |
| error (page) | what happened, what to do next, a way out | This invoice could not load. Reload, or go back to the ledger. |
| permission | who can do it and how to ask | Only workspace owners can delete invoices. Ask your owner or admin. |
| offline | what still works and what pauses | You're offline. Drafts are saved here and will send when you reconnect. |
| 404 | plain statement + a route back | We can't find that page. Head back to the ledger. |

## 5. Numbers, dates and units in copy

- Use real amounts and dates in samples: "Studio Oak #0412, $4,800.00, paid 2 days early". Never "John Doe" or "$XXX".
- Currency symbols before the number; keep two decimal places in ledgers, whole dollars in headlines.
- Dates: one format per product. Spell the month in marketing copy and use numeric formats in tables.
- Units get a non-breaking space: 10 MB, 2 h. Percent has no space: 12%.
- Ranges use "to" in UI copy and an en dash in tables: "2 to 3 reminders".

## 6. Rewrite table

| draft | rewrite | why |
|---|---|---|
| Tired of chasing invoices? | How one freelancer stopped chasing late invoices. | declarative headline, no rhetorical question |
| Get Started Now | Read the issue | editorial action, sentence case |
| Oops! Something went wrong. | The reminder did not send. Check the email address and try again. | plain cause and fix in the interface's voice |
| No posts yet. | No issues yet. The first one goes out on Friday. | empty state with a concrete next event |
| Unlock seamless payments. | Three reminders, then the schedule stops. | a fact stated plainly |
| Click here to learn more | Read the full report | name what the link goes to |
| Loading... | Loading the ledger… | ellipsis character and a real object |
| Amazing! | Paid two days early. | show the fact instead of an adjective |
| Error 500 | The page could not load. Reload to try again. | what to do next, no code as headline |
| Your article is ready | Issue 04 is out | name the issue or object |
| Welcome to our newsletter! | The Raseed desk, every Friday | name the publication and cadence |
| Submit | Subscribe | standard action word in sentence case |

## 7. Microcopy checklist before you ship copy

- [ ] Every button is a verb plus an object and matches its result message.
- [ ] One name per thing across the page and the flow.
- [ ] No buzzwords from the banned list; no exclamation marks; no emoji.
- [ ] Every empty, loading, error, success and permission state has real copy.
- [ ] Errors say what happened and what to do, in plain words.
- [ ] Sample data uses realistic names, amounts, dates and ids.
- [ ] Links describe where they go when read out of context.
- [ ] Read the page aloud: anything that sounds like a brochure gets rewritten.
