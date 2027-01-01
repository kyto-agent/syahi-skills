# Microcopy atlas · every interface string a publication needs

Interface copy in this style is written like a caption: short, specific, and about the reader's situation. No exclamation marks, no "oops", no "please wait while we work our magic". Each string below says what happened, what to do next, and — where it matters — a number.

Used with `voice.md`, `copy.md` and the component library. Every string is written to fit its component's real width: 40 characters for a button, 120 for a toast, 62ch for an alert.

---

## 1. Buttons and actions

| context | label | never |
|---|---|---|
| Subscribe CTA, primary | Subscribe | Get Started Now |
| print checkout | Start print | Buy now! |
| digital checkout | Start digital | Unlock premium |
| article action | Read the issue | Click here |
| archive | Read issue 06 | View more |
| letters | Send the letter | Submit |
| corrections | Send the correction | Submit form |
| search | Search | Go |
| filter | Clear filters | Reset all |
| cancel subscription | Cancel after the issue on press | Confirm cancellation |
| keep subscription | Keep the subscription | No thanks |
| sign in | Sign in | Login |
| sign out | Sign out | Logout |
| copy citation | Copy citation | Copy |
| copy link | Copy link | Share |
| print | Print this page | Print |
| waitlist | Add me to the list | Notify me! |
| gift | Send a gift | Give the gift of reading |
| back | Back to Even | Back to home |
| 404 first action | Search the archive | Go home |
| 404 second action | Read the current issue | Contact us |
| dialog close | Close | Dismiss × |
| load more | Load the next ten pieces | Load more |
| pagination next | Next page: The vote | Next |
| reading list | Mark as read / Read | Done |

Button label rules: **a verb, then the object**; the label is the outcome; under 32 characters where possible; never two buttons with the same label on one page.

---

## 2. Links inside copy

| context | link text | never |
|---|---|---|
| to a method page | Read the method | click here |
| to a PDF | The contract register (PDF, 1.2 MB) | download |
| to an issue | Issue 06, Winter | this link |
| to the author | All by Ravi Sen | more |
| to the letters page | Send a letter to the editor | here |
| to the next part | Part two: what the audit found | next |
| to a source | Hadley Centre data, 2026 | source |
| to an image credit | Photograph: Idris Kamau | photo |
| footnote | Note 1 (with aria-label) | 1 |
| back to text | Back to text | back |

---

## 3. Field labels, hints and placeholders

| field | label | hint | placeholder |
|---|---|---|---|
| email | Email address | Sent on Thursdays at 07:00. Unsubscribe link in every one. | name@example.com |
| name | Full name | As it should appear on the envelope. | — |
| address line 1 | Address | — | — |
| address line 2 | Flat or building name (optional) | — | — |
| city | Town or city | — | — |
| postcode | Postcode | — | SR1 1AA |
| letter | Your letter | Letters run to 150 words. We edit for length and certainty. | — |
| correction | What is wrong, and what is right? | If you have the document, say where it is held and we will look. | — |
| gift note | A line for the card (optional, 60 characters) | — | — |
| search | Search the archive | — | Winter, steel, bus |
| issue | Issue | — | — |

Rule: a placeholder gives the format, a hint gives the consequence. Neither ever replaces the label.

---

## 4. Validation messages

| situation | message |
|---|---|
| empty email | Enter the email address we should send the letter to. |
| email missing part | That address is missing the part after the @. |
| email with a space | There is a space in the address. Remove it and send again. |
| postcode too short | Enter five characters, for example SR1 1AA. |
| postcode letters only | That postcode has no numbers. Check it against the envelope. |
| name empty | Enter the name the envelope should carry. |
| letter empty | Write the letter first. 150 words is the limit, not the target. |
| letter too long | This letter is 212 words. Cut it to 150 to send it. |
| correction empty | Say what is wrong and what is right. One sentence is enough. |
| URL not a link | That is not a web address. Paste the address from your browser bar. |
| consent unchecked | Tick the box to allow us to publish your letter. |
| card expired | That card expired in 2024. Try the one you used last time. |
| card declined | The bank declined the card. Nothing was charged; try another or write to us. |
| too many attempts | Three attempts in a minute. Wait sixty seconds and try once more. |
| server error on submit | The form did not save. Nothing was lost; press send again. |
| search empty | Type a word first: a season, a section, a year. |

---

## 5. Confirmations and success states

| action | title | body |
|---|---|---|
| subscribed to letter | You are on the list | The next Thursday letter goes out on 19 March. You can unsubscribe from any letter. |
| started print subscription | Print subscription started | Issue 07 posts on Thursday. It goes to 14 Bridge Street unless you change it. |
| cancelled subscription | Cancelled after Issue 07 | You will still get the issue that is on press. The archive stays open until the end of the year. |
| link copied | Link copied | The article address is on your clipboard. |
| citation copied | Citation copied | Author, title, issue, date and address. |
| correction sent | Correction received | A person reads it within two working days. If it changes the piece, we will publish a dated correction. |
| letter sent | Letter received | Letters for the next issue close on the 20th. |
| gift sent | Gift sent | They get the first issue and one line saying who sent it. |
| marked as read | Read | The progress bar on the issue page has updated. |
| draft saved | Draft saved | You can close the tab; the letter is in your submissions folder. |
| payment received | Paid two days early | The receipt is in your account, under Billing. |

---

## 6. Empty states

| context | heading | body | action |
|---|---|---|---|
| archive search, no results | No issue matches that word | Try a season, a section or a year: winter, reviews, 1979. | Clear the search |
| letters month empty | No letters in the March folder yet | The next batch closes on the 20th. Until then, the February folder has nine letters. | Read the February letters |
| reading list empty | Nothing marked as read yet | Mark a piece and it will appear here, on this device only. | Read the current issue |
| submissions empty | No pitches in your folder | We answer within three weeks, including the no. | Send a pitch |
| corrections log empty | No corrections this quarter | Every correction we publish is dated and logged here. | Read the current issue |
| search page, no query | Search the archive | Title, author, issue number or a word from the piece. | — |
| account, no subscription | No subscription on this account | Digital is £4 a month; print and digital is £36 a year. | See the plans |

---

## 7. Loading and progress

| where | string |
|---|---|
| page skeleton | Loading the issue… |
| search filter | Filtering the archive… |
| form submit | Sending the letter… |
| checkout | Taking the payment… |
| download | Preparing the PDF… |
| slow request, 8 seconds | Still working. This is taking longer than usual. |
| after 15 seconds | The server is not answering. Try again in a minute. |
| progress bar label | Pieces read in Issue 07 |
| reading bar | (no text; the percentage is aria-hidden) |
| count line | 7 issues in the archive |

Never show a percentage you cannot measure. Never show "0%" as a loading state.

---

## 8. Errors at page level

| status | heading | body | action |
|---|---|---|---|
| 404 | That page has been moved or was never printed | If you followed a link from an old issue, the article is probably in the archive under its original title. | Search the archive |
| 410 | That piece was withdrawn | The author asked us to take it down. The rest of Issue 06 is still available. | Read Issue 06 |
| 403 | This page needs a subscription | Digital is £4 a month, print and digital £36 a year. The first paragraph of every piece is free. | See the plans |
| 500 | The page did not load | Nothing is broken in your browser. Try again in a minute; if it fails twice, write to desk@evenmag.test. | Try again |
| offline | You are offline | This page is not in your browser's cache. The last page you read is still available below. | Reload |
| payment failed | The payment did not go through | The bank declined the card. Nothing was charged. | Try another card |
| rate limited | Too many requests in a minute | Wait sixty seconds and reload. | Reload |

---

## 9. Navigation and furniture strings

| element | string |
|---|---|
| skip link | Skip to content |
| nav landmark | Primary |
| mobile summary | Departments |
| breadcrumb | Even / Archive / Issue 06 / The night bus |
| running head issue | Issue 07 · Spring |
| folio | Even · Issue 07 · p. 14 of 96 |
| contents label | Contents |
| related label | Related |
| next story | Next in this issue · p. 22 |
| back to contents | Issue 07 contents |
| print note | Printed from evenmag.test. Four issues a year, £36 posted flat. |
| footer legal | © 2027 Even · Printed in Sunderland |
| footer legal links | Terms · Privacy · Corrections |
| colophon heading | Colophon |
| corrections heading | Corrections |
| letters address | Letters run to 150 words. Send to letters@evenmag.test by the 20th. |

---

## 10. Dialog and confirmation strings

| dialog | title | body | primary | secondary |
|---|---|---|---|---|
| cancel print subscription | Cancel the print subscription? | You will still get the issue that is on press. The subscription stops after it, and the archive stays open until the end of the year. | Cancel after this issue | Keep the subscription |
| remove from reading list | Remove this piece from the list? | It will not be marked as read. You can add it again from the issue page. | Remove | Keep it |
| sign out | Sign out of this device? | Your reading list stays on the device and will be here next time. | Sign out | Stay signed in |
| delete account | Delete your account? | We remove your email address and reading history within a week. The subscription ends at the end of the month you paid for. | Delete the account | Keep the account |
| report a correction | Report a correction | An earlier version will stay on the page with a dated note if you are right. | Send the correction | Cancel |
| leave page with unsaved letter | Leave the letter? | The draft is saved for this session only. | Leave | Keep writing |

Dialog rules: the title is a question only inside a dialog (it is the one place a question is allowed); the destructive action is the `.btn--danger` and sits last in the DOM; the safe action is focused first.

---

## 11. Toast strings

| event | title | body | duration |
|---|---|---|---|
| link copied | Link copied | The article address is on your clipboard. | 5s |
| citation copied | Citation copied | Author, title, issue, date and address. | 5s |
| reminder queued | Reminder queued | Northline Coffee gets it at 09:40. It stops if they pay first. | 5s |
| saved | Draft saved | You can close the tab; the letter is in your submissions folder. | 5s |
| filter cleared | Search cleared | 7 issues in the archive. | 4s |
| failed copy | Could not copy | Select the address and copy it from the menu. | 6s |

Toast rules: under 90 characters, one line where possible, never an error that needs action (that is an alert), close button labelled "Dismiss notification".

---

## 12. Email and newsletter strings

| part | string |
|---|---|
| subject | No. 48 · The bus that wasn't there |
| preheader | The timetable, the petition, and the council's reply. |
| greeting | Hello, |
| byline | Ravi Sen · 9 min read |
| the number block label | This week's number |
| the weekend read label | One thing to read at the weekend |
| reply prompt | Reply to this letter and it lands on the letters page. |
| footer | You are getting this because you subscribed to the Thursday letter. Unsubscribe · Change address · Read on the web |
| unsubscribe confirmation | You are off the Thursday letter. Nothing else changes. |
| resubscribe | You are back on the list. The next letter goes out on Thursday. |
| address change | Address changed. The next issue goes to the new one. |

---

## 13. Accessibility strings

| element | accessible name |
|---|---|
| mobile menu button | Departments |
| dialog close button | Close |
| toast close button | Dismiss notification |
| search field (no visible label) | Search this publication |
| archive filter | Filter the archive |
| pagination current | Page 4 of 6 |
| pagination next | Next page: The vote |
| icon-only share button | Copy link to this article |
| figure | (from `<title>`: the trend sentence) |
| footnote link | Note 1 |
| progress bar | Pieces read in Issue 07 |
| toast container | (role=status, polite) |
| error summary | (role=alert) |

Every icon-only control has a name; every name says what the control does, not what it looks like.

---

## 14. Microcopy checklist

| check | pass |
|---|---|
| every button label is a verb and an object | yes |
| no exclamation marks anywhere | yes |
| no "oops", "whoops", "sorry" without a fix | yes |
| errors say what to do next | yes |
| every error names the specific problem | yes |
| success states repeat what just happened and when the next thing happens | yes |
| empty states say when something will change | yes |
| loading states say what is loading | yes |
| destructive dialog titles are questions; headlines are not | yes |
| toasts under 90 characters | yes |
| no placeholder-only fields | yes |
| numbers in copy formatted to one house style | yes |
| every string fits its component at 320px | yes |
| no string promises something the product does not do | yes |
