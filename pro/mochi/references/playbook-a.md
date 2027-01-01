# Playbook A · journeys that convert

Four deep guides on the screens a person has to get through: first-run onboarding, a community feed full of other people's work, a product used by a child with a parent watching, and a shop page that has to answer the price question in one scroll.

This playbook is opinionated. Every recommendation comes from a pattern that already exists in `tokens.css` or `components.css`; nothing asks you to invent a new system. Where a snippet needs a sliver of CSS, it is written from tokens only and sits next to the markup so you can copy both halves together.

**Read it with:** `references/pages.md` for the overall page order, `references/copy.md` for the words inside the buttons, and `references/accessibility.md` for the floor every screen still has to clear.

| section | use it when | main risk if skipped |
|---|---|---|
| A1 · first-run onboarding | the account exists but has done nothing yet | the person leaves at screen two because you asked for a decision they cannot make |
| A2 · community and UGC | other people's posts are the content | fake activity makes the room feel dead, not busy |
| A3 · kids and parent products | a child is the primary user | dark patterns aimed at children, or a grown-up who cannot see what happened |
| A4 · ecommerce product page | one item is being sold in detail | the price, the delivery promise or the return rule is buried below the fold |

## Contents

| # | guide | snippets | signature part used |
|---|---|---|---|
| A1 | First-run onboarding | 9 | `.sticker`, `.blob-field`, `.chunky-card--mint` |
| A2 | Community and UGC | 10 | `.chunky-card`, `.avatar-group`, `.mc-pill-tab` |
| A3 | Kids and parent products | 8 | `.sticker--pink`, `.mochi-dots`, `.pop-in` |
| A4 | Ecommerce product page | 10 | `.chunky-hover`, `.squish`, `.marquee` |

---

## A1 · First-run onboarding

### A1.1 What onboarding actually has to do

Onboarding is not a tour. It is three decisions a new person is willing to make before they trust you, and every extra screen taxes that trust. Write the three decisions down before you open an editor. For a meal-planning app they might be:

1. "This is for someone like me" — settled by the headline and one real screenshot.
2. "This takes less time than I fear" — settled by a visible count, "three taps" or "about forty seconds".
3. "I can change my mind later" — settled by the single word *skip*, or *"you can edit this any time"*.

Everything else is optional. If a screen does not move one of those three, cut it or fold it into the next one.

A useful shape that survives contact with real users:

| screen | the one thing on it | primary action | escape hatch |
|---|---|---|---|
| 1 · welcome | a promise in seven words plus a real screenshot | "Let's set it up" | "I already have an account" |
| 2 · one question | a choice with three options, all good | "Next" | "Skip for now" |
| 3 · proof | one number or one line from a real customer | "Make my first list" | back link |
| done | the real product, already half filled | the real first action | nothing, this is the product |

Never place screen four. If the setup needs five answers, ask three, then ask the other two inside the product at the moment they matter.

### A1.2 Screen anatomy, marked up

The welcome screen in mochi style leans on `hero-pop` for the headline, one blob field for colour, and a single primary button. Keep the screenshot real: a cropped piece of the dashboard with real numbers, not an abstract illustration.

```html
<section class="hero-pop" aria-labelledby="ob-title">
  <div class="blob-field" aria-hidden="true">
    <span class="blob blob--1"></span>
    <span class="blob blob--2"></span>
    <span class="blob blob--3"></span>
  </div>
  <div class="container" style="position:relative;max-width:44rem;text-align:center">
    <span class="sticker sticker--mint">about forty seconds</span>
    <h1 id="ob-title" class="t-display" style="margin:16px auto 0;max-width:14ch">
      dinner, decided by four o'clock.
    </h1>
    <p class="t-lede" style="margin:14px auto 0;max-width:42ch">
      Three questions, then a week of meals your household will actually eat.
    </p>
    <div class="btn-row" style="justify-content:center;margin-top:22px">
      <a class="btn btn--primary btn--lg squish" href="#step-1">Let's set it up</a>
    </div>
    <p class="t-sm t-muted" style="margin-top:16px">
      <a class="t-link" href="signin.html">I already have an account</a>
    </p>
  </div>
</section>
```

The button says what happens next, not "Get started". "Let's set it up" tells the person the next screen is a setup step, which lowers the surprise at screen two.

### A1.3 The one-question screen

The second screen asks exactly one thing. Use a radio group laid out as three wide cards, because a stack of three chunky cards reads faster than a dropdown and each option can carry a short reason underneath.

```html
<section class="section container" style="max-width:44rem" id="step-1" aria-labelledby="step1-h">
  <div class="row-between" style="margin-bottom:18px">
    <p class="t-label">step 1 of 3 · cooking for</p>
    <a class="btn btn--quiet btn--sm" href="#done">Skip for now</a>
  </div>
  <h2 id="step1-h" class="t-h2">who is eating?</h2>
  <p class="t-sm t-muted" style="margin-top:8px">This sets portion sizes. You can change it in settings.</p>

  <fieldset style="margin-top:22px">
    <legend class="sr-only">Household size</legend>
    <div class="stack">
      <label class="chunky-card chunky-hover" style="display:flex;gap:14px;align-items:center;cursor:pointer">
        <input type="radio" name="household" id="house-1" value="one" checked>
        <span>
          <strong>Just me</strong>
          <span class="t-sm t-muted" style="display:block">one portion, two nights of leftovers</span>
        </span>
      </label>
      <label class="chunky-card chunky-hover" style="display:flex;gap:14px;align-items:center;cursor:pointer">
        <input type="radio" name="household" id="house-2" value="two">
        <span>
          <strong>Two of us</strong>
          <span class="t-sm t-muted" style="display:block">one pan, two plates</span>
        </span>
      </label>
      <label class="chunky-card chunky-hover" style="display:flex;gap:14px;align-items:center;cursor:pointer">
        <input type="radio" name="household" id="house-3" value="family">
        <span>
          <strong>A family, three or more</strong>
          <span class="t-sm t-muted" style="display:block">bigger pots and a pickier audience</span>
        </span>
      </label>
    </div>
  </fieldset>

  <div class="row-between" style="margin-top:24px">
    <a class="btn btn--quiet" href="#welcome">Back</a>
    <a class="btn btn--primary" href="#step-2">Next</a>
  </div>
</section>
```

Three details in that snippet carry most of the weight:

- The label text for each card is the **whole** card, so tapping anywhere on it chooses the option. That matters at 320px wide.
- Each option carries a *reason* ("one pan, two plates"), which is what lets someone choose without thinking for ten seconds.
- The step label reads "step 1 of 3", not a progress bar alone. A bar with no numbers makes people guess.

### A1.4 Progress, the calm version

`components.css` ships `.steps`, which is a three-column strip built for pages rather than flows. For an in-flow progress indicator inside onboarding, use a compact token-only variant: three short rules, the current one berry, the done ones matcha.

```html
<ol class="ob-progress" aria-label="Setup progress" role="list">
  <li aria-current="step"><span class="sr-only">Step 1 of 3, current: household</span></li>
  <li><span class="sr-only">Step 2 of 3: dislikes</span></li>
  <li><span class="sr-only">Step 3 of 3: cooking nights</span></li>
</ol>
<style>
  .ob-progress{display:flex;gap:8px;list-style:none;padding:0;margin:0 0 20px}
  .ob-progress li{flex:1;height:6px;border-radius:999px;background:var(--line)}
  .ob-progress li[aria-current="step"]{background:var(--accent)}
  .ob-progress li.is-done{background:var(--ok)}
</style>
```

If you want the count visible as text too, put "step 1 of 3" in the row above the heading rather than inside the bar. Two indicators of the same fact is fine when one is visual and one is readable; three is clutter.

### A1.5 The proof screen before the product

The third screen is the one that pays for the first two. Put one true number, one short line from a customer, and the smallest possible commitment.

```html
<section class="section container" style="max-width:46rem" id="step-2" aria-labelledby="step2-h">
  <p class="t-label">step 3 of 3 · one more thing</p>
  <h2 id="step2-h" class="t-h2">how many nights should we plan?</h2>
  <div class="grid grid-3" style="margin-top:20px">
    <label class="chunky-card chunky-hover chunky-card--yellow" style="text-align:center;cursor:pointer">
      <input type="radio" name="nights" id="nights-3" value="3">
      <span class="t-display" style="font-size:2.2rem;display:block">3</span>
      <span class="t-sm">nights</span>
    </label>
    <label class="chunky-card chunky-hover chunky-card--mint" style="text-align:center;cursor:pointer">
      <input type="radio" name="nights" id="nights-5" value="5" checked>
      <span class="t-display" style="font-size:2.2rem;display:block">5</span>
      <span class="t-sm">nights</span>
    </label>
    <label class="chunky-card chunky-hover chunky-card--blush" style="text-align:center;cursor:pointer">
      <input type="radio" name="nights" id="nights-7" value="7">
      <span class="t-display" style="font-size:2.2rem;display:block">7</span>
      <span class="t-sm">nights</span>
    </label>
  </div>

  <div class="panel" style="margin-top:22px">
    <div class="facts" style="margin-top:0;border-top:0;padding-top:0">
      <div class="fact"><b>11,240</b><span>weeks planned last month</span></div>
      <div class="fact"><b>4.6</b><span>average household rating</span></div>
      <div class="fact"><b>9 min</b><span>average weekly shop saved</span></div>
    </div>
  </div>

  <blockquote class="quote">
    The plan lands on Sunday and the argument about dinner just stops.
    <cite>— Priya, Leeds, third month</cite>
  </blockquote>

  <div class="btn-row">
    <a class="btn btn--primary btn--lg" href="#done">Make my first week</a>
    <a class="btn btn--quiet" href="#step-1">Back</a>
  </div>
</section>
```

Numbers must be numbers you could defend. If the product has twelve users, say "used by twelve households in Leeds" rather than inventing a figure. One honest, specific number beats a round one.

### A1.6 What "done" looks like

The last screen is the product itself, not a confetti page. Pre-fill the first real task so it is one tap away from finished:

| pre-fill | why |
|---|---|
| the week's dates already set to next Monday | removes the calendar decision |
| three meals already chosen from the answers | shows the answers actually mattered |
| one slot left empty with a "pick one" button | invites a second session without forcing one |
| a single line "you can change any of this" | removes the fear of commitment |

If you do celebrate, one `pop-in` on the card and nothing else. A full-screen confetti burst before any value has been delivered reads as a trick.

### A1.7 The returning-user path

A person who closed the tab on screen two must not see screen one again. Store the furthest step reached — a query string is enough, a cookie is better — and reopen exactly there, with a quiet note: "Picking up where you left off." Put the same one-line note for someone who came from a friend's invite, with the inviter's first name.

| coming from | first line they see |
|---|---|
| a fresh signup | "three questions, then a week of meals." |
| a closed tab on step 2 | "back to the dislikes question — one tap to finish." |
| an invite link from Sam | "Sam thought you would like five nights planned." |
| a paid ad about cheap meals | "here is the cheap-meals week you clicked for." |

### A1.8 Onboarding copy patterns

Warm and short, with a real reason attached. The pattern is *promise + time cost + escape hatch*.

| screen | weak | mochi |
|---|---|---|
| welcome heading | Welcome to FoodLoop! | dinner, decided by four o'clock. |
| welcome lede | Personalise your meal planning experience | three questions, then a week of meals your household will actually eat. |
| step label | Personalisation step 2/4 | step 2 of 3 · what to leave out |
| skip link | Skip | Skip for now |
| option hint | Select your household size | this sets portion sizes. you can change it in settings. |
| final button | Complete Setup | Make my first week |
| error on a required choice | Field is required | pick one so we know how much to buy |
| back link | Previous | Back |

### A1.9 Measuring onboarding without spying

You need three numbers and nothing more:

- **Start-to-finish rate** — of people who open screen one, what share reach the product. Under 40% usually means screen two asks too much.
- **Drop screen** — which screen loses the most people. Fix that one before anything else.
- **First-week return** — did the plan get used. This is the only number that proves onboarding worked.

Log the step name on a change, never the field values. You do not need to know someone's household size in analytics to know they dropped on that screen.

### A1.10 Onboarding checklist

- [ ] The three decisions are written down and each screen serves one.
- [ ] Every screen except the last has a visible skip or back.
- [ ] The step is named in words, not represented by a bar alone.
- [ ] All options in a radio group are labelled by their whole card.
- [ ] Nothing is required that the product could learn later.
- [ ] The last screen is the product with work already started.
- [ ] A returning person resumes at the right step.
- [ ] Reduced motion turns every entrance animation off.
- [ ] At 320px the three option cards stack and the button stays 44px tall.
- [ ] Every analytics event is a step name, not a form value.

---

## A2 · Community and UGC layouts

### A2.1 What a community page is actually made of

A community feed is four repeating parts: a composer, a post, a thread, and a way to find people. Every other block — leaderboards, badges, weekly charts — sits beside those four. Get the post card right and the rest is arrangement.

| part | carries | must not do |
|---|---|---|
| composer | the invitation to add something | look like a text field that does nothing |
| post card | who, what, when, and one social action | hide the author behind an avatar alone |
| thread | replies in order, with a reply box that stays | nest deeper than two levels |
| member card | name, one line about them, a follow button | show a follower count as the only reason to follow |
| moderation state | the truth about what happened to a post | silently disappear content |

### A2.2 The post card

Mochi posts use a plain `card` — not `chunky-card` — because a feed of chunky cards with hard shadows is exhausting to scroll. Reserve `chunky-card` for the composer and for pinned posts, which are the exceptions. That keeps the hard shadow meaningful.

```html
<article class="card" aria-labelledby="post-812-h">
  <header class="card__head">
    <div class="cluster">
      <span class="avatar" aria-hidden="true">MK</span>
      <div>
        <h3 id="post-812-h" class="card__title" style="font-size:var(--fs-body)">Mina Kettle</h3>
        <p class="t-xs muted">posted 2 hours ago in <a href="community.html">Sourdough</a></p>
      </div>
    </div>
    <details class="menu">
      <summary class="icon-btn" aria-label="Post options">
        <svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="5" r="1.5"></circle><circle cx="12" cy="12" r="1.5"></circle><circle cx="12" cy="19" r="1.5"></circle></svg>
      </summary>
      <div class="menu__panel">
        <button class="menu__item" type="button">Save for later</button>
        <button class="menu__item" type="button">Copy link</button>
        <div class="menu__sep"></div>
        <button class="menu__item menu__item--danger" type="button">Report post</button>
      </div>
    </details>
  </header>

  <div class="card__body">
    <p>Third attempt at a 70% hydration loaf. The crumb finally opened up when I stopped
      over-shaping. Full method in the comments, including the four-hour cold proof.</p>
  </div>

  <div class="cluster" style="gap:8px">
    <button class="mc-pill-tab" type="button" aria-pressed="false">Useful <span class="mono">14</span></button>
    <button class="mc-pill-tab" type="button" aria-pressed="false">Reply</button>
    <a class="mc-pill-tab" href="#thread-812">6 replies</a>
  </div>
</article>
```

Two decisions worth defending:

- The timestamp is words ("2 hours ago"), not an ISO string, and it sits under the name. A `time` element with `datetime` is the accessible version: `<time datetime="2027-01-01T09:20">2 hours ago</time>`.
- Reactions use `aria-pressed` and a count in mono. The count is real or the button is absent; never render a count of zero as a filled heart with a number next to it.

### A2.3 The composer

A composer that looks like a form gets used less than one that looks like the first line of a post. Put a real prompt inside, and one visible reason people should post.

```html
<section class="chunky-card chunky-card--yellow chunky-hover" aria-labelledby="composer-h">
  <div class="cluster">
    <span class="avatar" aria-hidden="true">JS</span>
    <h2 id="composer-h" class="t-h3">what did you make this week?</h2>
  </div>
  <form class="stack" style="margin-top:12px" action="#">
    <label class="field" for="post-body">
      <span class="field__label">Your post</span>
      <textarea class="textarea" id="post-body" name="body" rows="3"
        placeholder="one thing you tried, one thing you would change"></textarea>
    </label>
    <div class="row-between">
      <div class="cluster">
        <button class="btn btn--secondary btn--sm" type="button">
          <svg class="icon icon--sm" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 17l4-1 10-10-3-3L5 13l-1 4z"></path><path d="M14 3l3 3"></path></svg>
          Add a photo
        </button>
        <span class="t-xs muted">photos help — posts with one get 3× the replies</span>
      </div>
      <button class="btn btn--primary squish" type="submit">Post to sourdough</button>
    </div>
  </form>
</section>
```

The hint "posts with one get 3× the replies" only belongs here if it is measured. If you do not have the number, write "photos help, people can see what you mean" instead.

### A2.4 The thread

Replies are a list of two-depth comments: top-level reply, and a reply to a reply. Beyond two levels, reorder by time and prefix with "replying to @name". That is the pattern every large forum lands on, and it keeps the reading order intact on a phone.

```html
<section id="thread-812" aria-labelledby="thread-h">
  <h3 id="thread-h" class="t-h3" style="padding-bottom:10px">6 replies</h3>
  <ol class="stack" role="list" style="list-style:none;padding:0">
    <li class="panel panel--pad-sm">
      <div class="cluster" style="align-items:flex-start">
        <span class="avatar avatar--sm" aria-hidden="true">RT</span>
        <div style="flex:1;min-width:0">
          <p class="t-sm"><strong>Ravi Tarrant</strong> <span class="t-xs muted">· 40 min ago</span></p>
          <p class="t-sm" style="margin-top:4px">How long was the cold proof? Mine goes flat after three hours
            in the fridge.</p>
          <div class="btn-row" style="margin-top:8px">
            <button class="btn btn--quiet btn--sm" type="button">Reply</button>
            <button class="btn btn--quiet btn--sm" type="button">Useful</button>
          </div>
        </div>
      </div>
      <ol class="stack" role="list" style="list-style:none;padding:0;margin-top:12px;margin-left:40px">
        <li class="cluster" style="align-items:flex-start">
          <span class="avatar avatar--sm" aria-hidden="true">MK</span>
          <div style="flex:1;min-width:0">
            <p class="t-sm"><strong>Mina Kettle</strong> <span class="t-xs muted">· 22 min ago</span></p>
            <p class="t-sm" style="margin-top:4px">Four hours at 5°C. The fridge here runs cold, so I used a
              cooler bag with an ice pack to keep it steady.</p>
          </div>
        </li>
      </ol>
    </li>
  </ol>
  <form class="cluster" style="margin-top:14px" action="#">
    <label class="sr-only" for="reply-812">Reply to this thread</label>
    <input class="input" id="reply-812" name="reply" type="text" placeholder="add a reply">
    <button class="btn btn--primary" type="submit">Send</button>
  </form>
</section>
```

The indentation of the nested list is 40px, which is exactly the avatar width of the top-level reply. That keeps the left edge of the name column aligned, so the eye does not lose its place.

### A2.5 Showing who is here

Ethics first: a members box that says "12 people are online" when the true number is three is the most common lie in community software. Show a count you have, or show the people instead.

```html
<div class="panel" aria-labelledby="online-h">
  <h2 id="online-h" class="t-label" style="margin-bottom:10px">here this morning</h2>
  <div class="avatar-group">
    <span class="avatar" aria-hidden="true">MK</span>
    <span class="avatar" aria-hidden="true">RT</span>
    <span class="avatar" aria-hidden="true">JS</span>
    <span class="avatar" aria-hidden="true">PN</span>
    <span class="avatar avatar--sm" aria-hidden="true">+4</span>
  </div>
  <p class="t-xs muted" style="margin-top:10px">
    Eight people posted since Wednesday. <a class="t-link" href="community.html">See who joined this week</a>
  </p>
</div>
```

### A2.6 Empty community, done honestly

The worst empty state in a community is "No posts yet" with a blank page beneath it. Say what the room is for, show one example you have permission to use, and put a small prompt in the composer.

```html
<div class="empty">
  <div class="empty__icon" aria-hidden="true">
    <svg class="icon" viewBox="0 0 24 24"><path d="M4 6h16v10H8l-4 4V6z"></path></svg>
  </div>
  <h3>Sourdough is waiting for its first post</h3>
  <p>This room is for loaves, starters and the ones that went flat. Start with what you baked this week.</p>
  <button class="btn btn--primary squish" type="button">Write the first post</button>
  <p class="t-xs muted">Posts stay editable for thirty minutes after sending.</p>
</div>
```

Notice there is no "be the first!" shout. The heading names the room so the page still has a point of view, and the sentence below it gives people permission to post something flawed.

### A2.7 Moderation states, made visible

Every post needs four possible states and the person who posted needs to see which one applies.

| state | what the author sees | what others see | where the reason lives |
|---|---|---|---|
| visible | the post | the post | — |
| held | "waiting for a moderator, usually under an hour" | nothing | email to the author |
| hidden | "your post was hidden: off-topic for this room" | nothing | link to the rules section |
| removed | "removed after a report. see the community rules" | nothing | the report that was upheld |

A held post belongs in the author's view with a visible badge, not out of sight. Someone who cannot see why their post vanished stops posting forever, and they are usually right that they were treated badly.

```html
<article class="card card--quiet" aria-label="Your post, waiting for review">
  <div class="card__head">
    <div>
      <p class="t-sm"><strong>Your post</strong></p>
      <p class="t-xs muted">submitted 12 minutes ago</p>
    </div>
    <span class="badge badge--warn">Waiting for a moderator</span>
  </div>
  <p class="t-sm t-muted">A moderator usually looks within an hour. You will get an email when it goes live.</p>
</article>
```

### A2.8 Profile and member card

One short profile card sells a person better than three metrics. Give them a line in their own words, one link, and a follow action whose label changes.

```html
<article class="chunky-card chunky-card--mint chunky-hover" aria-labelledby="member-h">
  <div class="cluster">
    <span class="avatar avatar--lg" aria-hidden="true">PN</span>
    <div>
      <h3 id="member-h" class="t-h3">Priya Nandakumar</h3>
      <p class="t-xs muted">Leeds · joined March 2026</p>
    </div>
  </div>
  <p class="t-sm" style="margin-top:10px">Bakes on Sundays, keeps a starter called Boris, still
    cannot get a baguette right.</p>
  <div class="row-between" style="margin-top:14px">
    <span class="t-xs mono">34 posts</span>
    <button class="btn btn--secondary btn--sm" type="button" data-follow aria-pressed="false">Follow</button>
  </div>
</article>
<script>
  document.querySelectorAll('[data-follow]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var on = btn.getAttribute('aria-pressed') === 'true';
      btn.setAttribute('aria-pressed', String(!on));
      btn.textContent = on ? 'Follow' : 'Following';
      btn.classList.toggle('btn--secondary', on);
      btn.classList.toggle('btn--primary', !on);
    });
  });
</script>
```

The button swaps between secondary and primary alongside the label change, so follow state is carried by two signals rather than a subtle colour shift alone.

### A2.9 The weekly prompt band

A community without a prompt drifts to silence. A weekly prompt band — one question, one deadline, the number of posts so far — gives people a reason to come back on Thursday.

```html
<section class="section container" aria-labelledby="prompt-h">
  <div class="panel" style="border:2px solid var(--fg);padding:26px">
    <div class="row-between">
      <div>
        <p class="t-label">week 41 · prompt</p>
        <h2 id="prompt-h" class="t-h2" style="margin-top:4px">bake something you have never tried</h2>
        <p class="t-sm" style="margin-top:6px;max-width:44ch">Post by Sunday midnight. 128 people have
          answered already, from flatbreads to a very brave croissant.</p>
      </div>
      <a class="btn btn--secondary" href="community.html">Answer this week's prompt</a>
    </div>
  </div>
</section>
```

A band with a thick ink border is a strong, loud surface. Use it once per page and only when there is a shared event to shout about; on an ordinary feed it competes with the posts.

### A2.10 Community checklist

- [ ] Every post shows the author's name as text, not only an avatar.
- [ ] Timestamps are words with a machine-readable `datetime`.
- [ ] Reaction counts are real, or the count is not shown.
- [ ] Threads nest two levels at most.
- [ ] A held or hidden post is visible to its author with the reason.
- [ ] Reports have a follow-up sentence saying what happens next.
- [ ] The composer says where the post will appear.
- [ ] An empty room names itself and invites one specific kind of post.
- [ ] No online count, member count or reaction count is inflated.
- [ ] Blocking a person hides their posts immediately and says so.

---

## A3 · Kids and parent products

### A3.1 Two audiences, one screen

A product for a nine-year-old has two users: the child, who wants to play, and the grown-up, who wants to see what happened and to be able to stop it. Design the child's screen for fun and the parent's screen for trust, and keep them physically separate. Never put a settings panel or a purchase button on the same surface as the play area.

| surface | reader | what it optimises for | what it never contains |
|---|---|---|---|
| play screen | the child | one obvious next action, big targets, sounds that can be muted | prices, account settings, links out |
| progress screen | child and parent together | visible streak, what was learned | rankings against other children |
| grown-up area | the parent | time spent, time limits, purchases, data | anything the child can trigger by accident |

### A3.2 The grown-up gate

A parent gate is not security, it is a speed bump with a reason. Ask a question a young child cannot answer and a grown-up can, and make it feel like part of the brand rather than a lock.

```html
<dialog class="dialog" id="grownup-gate" aria-labelledby="gate-title">
  <div class="dialog__head">
    <h2 id="gate-title" class="dialog__title">for a grown-up</h2>
    <button class="icon-btn" type="button" data-close aria-label="Close">
      <svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"></path></svg>
    </button>
  </div>
  <div class="dialog__body">
    <p>Reading time, spending and account settings live behind this door.</p>
    <fieldset style="margin-top:14px">
      <legend style="font-size:var(--fs-sm);font-weight:600">What is 14 plus 9?</legend>
      <div class="cluster">
        <label class="check"><input type="radio" name="gate" id="gate-a" value="22"> <span class="check__text">22</span></label>
        <label class="check"><input type="radio" name="gate" id="gate-b" value="23"> <span class="check__text">23</span></label>
        <label class="check"><input type="radio" name="gate" id="gate-c" value="24"> <span class="check__text">24</span></label>
      </div>
    </fieldset>
    <p class="field__error is-shown" id="gate-error" hidden>Not quite. Try again, or ask a grown-up.</p>
  </div>
  <div class="dialog__foot">
    <button class="btn btn--quiet" type="button" data-close>Not now</button>
    <button class="btn btn--primary" type="button" data-gate-check>Open grown-up settings</button>
  </div>
</dialog>
<script>
  (function () {
    var dlg = document.getElementById('grownup-gate');
    var err = document.getElementById('gate-error');
    document.querySelectorAll('[data-open-gate]').forEach(function (b) {
      b.addEventListener('click', function () { if (dlg.showModal) dlg.showModal(); });
    });
    dlg.querySelectorAll('[data-close]').forEach(function (b) {
      b.addEventListener('click', function () { dlg.close(); });
    });
    dlg.querySelector('[data-gate-check]').addEventListener('click', function () {
      var picked = dlg.querySelector('input[name="gate"]:checked');
      if (picked && picked.value === '23') { dlg.close(); location.hash = 'grown-up'; }
      else { err.hidden = false; }
    });
  })();
</script>
```

Write the arithmetic fresh on every open rather than hard-coding it; a child who memorises "23" has beaten the gate. Two numbers above ten is the usual difficulty: hard enough for a six-year-old, trivial for an adult who is paying attention.

### A3.3 The play tile

The playable unit should be a large target with a picture, a word, and a state. Children read pictures before words; adults read the word to know what the picture means. Include both, always.

```html
<section class="section container" aria-labelledby="play-h">
  <div class="row-between">
    <div>
      <p class="t-label">today's three</p>
      <h1 id="play-h" class="t-h2">pick something to practise</h1>
    </div>
    <span class="sticker sticker--mint">4 day streak</span>
  </div>

  <div class="grid grid-3" style="margin-top:22px">
    <a class="chunky-card chunky-card--yellow chunky-hover squish" href="lesson.html" style="text-decoration:none;color:var(--fg);display:block">
      <span class="t-label">sounds</span>
      <p class="t-h2" style="margin-top:6px">the sh and ch sounds</p>
      <p class="t-sm" style="margin-top:6px">12 picture cards, about four minutes</p>
      <span class="badge" style="margin-top:14px">New today</span>
    </a>
    <a class="chunky-card chunky-card--mint chunky-hover squish" href="lesson.html" style="text-decoration:none;color:var(--fg);display:block">
      <span class="t-label">words</span>
      <p class="t-h2" style="margin-top:6px">words that mean two things</p>
      <p class="t-sm" style="margin-top:6px">match the picture to the sentence</p>
      <span class="badge badge--ok" style="margin-top:14px">Practised once</span>
    </a>
    <a class="chunky-card chunky-card--blush chunky-hover squish" href="lesson.html" style="text-decoration:none;color:var(--fg);display:block">
      <span class="t-label">story</span>
      <p class="t-h2" style="margin-top:6px">the lighthouse keeper</p>
      <p class="t-sm" style="margin-top:6px">read along, tap the tricky words</p>
      <span class="badge" style="margin-top:14px">Two minutes</span>
    </a>
  </div>
</section>
```

Every tile is a whole link with `display:block`, so the whole picture is tappable. The tiny `t-label` word at the top tells the parent what category it is, while the big line is what the child chooses by.

### A3.4 A streak that cannot shame

A streak is motivating until it breaks, and then it is a reason to quit. Three rules stop that: show the streak out of seven rather than forever, forgive one missed day without comment, and never show a countdown timer.

```html
<div class="panel" aria-labelledby="streak-h">
  <div class="row-between">
    <div>
      <h2 id="streak-h" class="t-label">this week</h2>
      <p class="t-h3" style="margin-top:4px">four days practised</p>
    </div>
    <span class="mochi-dots" aria-hidden="true"><i></i><i></i><i></i></span>
  </div>
  <ol class="week-dots" role="list" aria-label="Days practised this week">
    <li class="is-done"><span class="sr-only">Monday, done</span></li>
    <li class="is-done"><span class="sr-only">Tuesday, done</span></li>
    <li><span class="sr-only">Wednesday, nothing yet</span></li>
    <li class="is-done"><span class="sr-only">Thursday, done</span></li>
    <li class="is-done"><span class="sr-only">Friday, done</span></li>
    <li><span class="sr-only">Saturday, not yet</span></li>
    <li><span class="sr-only">Sunday, not yet</span></li>
  </ol>
  <p class="t-xs muted" style="margin-top:10px">A missed day just pauses the week. Nothing is taken away.</p>
</div>
<style>
  .week-dots{display:grid;grid-template-columns:repeat(7,1fr);gap:8px;list-style:none;padding:0;margin:14px 0 0}
  .week-dots li{height:34px;border-radius:14px;border:2px solid var(--line-2);background:var(--bg)}
  .week-dots li.is-done{background:var(--mc-matcha);border-color:var(--fg)}
</style>
```

### A3.5 The grown-up dashboard

The parent's screen answers four questions in the order they ask them: how long, what did they do, what should I do about it, and how do I switch it off.

```html
<section class="section container" aria-labelledby="parent-h">
  <p class="t-label">grown-up view · Priya, age 8</p>
  <h1 id="parent-h" class="t-h2">this week at a glance</h1>

  <div class="facts" style="margin-top:18px">
    <div class="fact"><b>26 min</b><span>practised, Sunday to today</span></div>
    <div class="fact"><b>4</b><span>days with a session</span></div>
    <div class="fact"><b>18</b><span>of 24 sh and ch cards right</span></div>
  </div>

  <div class="grid grid-2" style="margin-top:26px;align-items:start">
    <div class="panel">
      <h2 class="card__title">Daily limit</h2>
      <p class="t-sm t-muted" style="margin-top:4px">The app closes politely at the limit and says so.</p>
      <fieldset style="margin-top:12px">
        <legend class="sr-only">Daily practice limit</legend>
        <div class="cluster">
          <label class="check"><input type="radio" name="limit" id="lim-15" value="15"> <span class="check__text">15 min</span></label>
          <label class="check"><input type="radio" name="limit" id="lim-20" value="20" checked> <span class="check__text">20 min</span></label>
          <label class="check"><input type="radio" name="limit" id="lim-30" value="30"> <span class="check__text">30 min</span></label>
          <label class="check"><input type="radio" name="limit" id="lim-0" value="0"> <span class="check__text">No limit</span></label>
        </div>
      </fieldset>
    </div>
    <div class="panel">
      <h2 class="card__title">What to work on next</h2>
      <p class="t-sm t-muted" style="margin-top:4px">Three cards keep coming back wrong, so the next
        session starts with those.</p>
      <ul class="stack--sm" style="margin-top:10px;padding-left:18px">
        <li class="t-sm">"ship" and "chip" still get swapped</li>
        <li class="t-sm">"shore" read as "shower" twice</li>
        <li class="t-sm">the story level is read in one go, not split</li>
      </ul>
      <a class="btn btn--quiet btn--sm" href="lesson.html" style="margin-top:12px">Look at a session</a>
    </div>
  </div>
</section>
```

### A3.6 Limits without a fight

When the limit arrives, the screen should say what happened and what happens next, without a countdown and without a sad character. The end of a session is a normal event, like the end of an episode.

```html
<div class="empty" role="status" aria-live="polite">
  <div class="empty__icon" aria-hidden="true">
    <svg class="icon" viewBox="0 0 24 24"><circle cx="12" cy="12" r="8"></circle><path d="M12 8v4l3 2"></path></svg>
  </div>
  <h3>That's twenty minutes for today</h3>
  <p>Your place is saved. Come back tomorrow and the next card is waiting.</p>
  <button class="btn btn--secondary" type="button" data-open-gate>Ask a grown-up to add five minutes</button>
</div>
```

Notice that the extension button is on the child's screen but leads to the parent gate. A child can ask; only a grown-up can say yes.

### A3.7 Copy for children, written with care

Sentences under twelve words, words they know, and verbs they can do. No baby voice and no shouting in capitals.

| moment | don't write | write |
|---|---|---|
| welcome | Welcome, little explorer! | hello. pick a card to start. |
| wrong answer | Incorrect! Try again! | not that one. listen again for the sh sound. |
| right answer | Excellent work, superstar! | yes. shore starts with sh. |
| the end | Session complete — well done! | that's all twelve. nice one. |
| coming back | You have a new mission! | three cards are ready. |
| limit | Come back tomorrow, okay? | that's twenty minutes for today. |

### A3.8 A child-safety checklist

- [ ] Play surfaces contain no prices, no links out, and no account controls.
- [ ] Purchases sit behind a parent gate that changes each time.
- [ ] The child's name is never shown to other users; there are no other users.
- [ ] No public leaderboards, no rankings against other children.
- [ ] A streak is capped and forgiving; nothing counts down.
- [ ] A time limit ends a session politely and explains itself.
- [ ] The parent can see what was practised, for how long, and what is next.
- [ ] Sound is off by default with a visible, remembered toggle.
- [ ] Every target is at least 44px, and pictures carry a word label.
- [ ] The data policy is written for a grown-up in plain sentences, one page long.

---

## A4 · Ecommerce product page

### A4.1 The one-scroll contract

A product page has to answer six questions before the scrolling stops:

| # | question | where it is answered | how mochi answers it |
|---|---|---|---|
| 1 | what is this | h1, first screen | one noun phrase, no adjectives |
| 2 | what does it cost | first screen, real number | price in mono, with the unit |
| 3 | when does it arrive | first screen, next to the button | a date, not "fast shipping" |
| 4 | can I send it back | within two screens | days and who pays |
| 5 | what does it look like in real life | gallery | four photos, one of them a human being |
| 6 | will they keep it | reviews, with the bad ones | three reviews, one three-star |

If any answer is missing from the top half of the page, the page relies on the buyer trusting you. They will not.

### A4.2 Above the fold

Gallery on the left, decision block on the right, one sticky bar on mobile. The gallery is four flat images with a real number in the corner of each, because cut-out product shots on cream read as a shop rather than a catalogue.

```html
<section class="section container" aria-labelledby="prod-h">
  <div class="grid grid-2" style="gap:40px;align-items:start">
    <div>
      <div class="card card--flush" style="overflow:hidden">
        <div style="aspect-ratio:4/3;background:var(--bg-2);display:grid;place-items:center">
          <span class="t-sm t-muted">Photo: cream cotton cardigan folded on a pale wood table</span>
        </div>
      </div>
      <div class="grid grid-4" style="margin-top:12px;gap:12px">
        <button class="card card--flush" type="button" aria-label="Photo 1, folded on a table" style="padding:0;min-height:64px;background:var(--bg-2)"></button>
        <button class="card card--flush" type="button" aria-label="Photo 2, worn with a white shirt" style="padding:0;min-height:64px;background:var(--bg-2)"></button>
        <button class="card card--flush" type="button" aria-label="Photo 3, cuff close-up" style="padding:0;min-height:64px;background:var(--bg-2)"></button>
        <button class="card card--flush" type="button" aria-label="Photo 4, on the wearer walking" style="padding:0;min-height:64px;background:var(--bg-2)"></button>
      </div>
    </div>

    <div class="stack">
      <div>
        <p class="t-label">Kit &amp; Kin · knitwear</p>
        <h1 id="prod-h" class="t-h2" style="margin-top:6px">the cotton cardigan</h1>
      </div>
      <p class="t-display" style="font-size:2.6rem">$130</p>
      <p class="t-sm t-muted">free delivery over $60 · returns for 30 days</p>

      <fieldset>
        <legend class="field__label">Size</legend>
        <div class="cluster" style="margin-top:6px">
          <label class="mc-pill-tab" style="cursor:pointer">
            <input type="radio" name="size" id="size-s" value="s"> <span>S</span>
          </label>
          <label class="mc-pill-tab" style="cursor:pointer">
            <input type="radio" name="size" id="size-m" value="m" checked> <span>M</span>
          </label>
          <label class="mc-pill-tab" style="cursor:pointer">
            <input type="radio" name="size" id="size-l" value="l"> <span>L</span>
          </label>
          <button class="btn btn--quiet btn--sm" type="button">Size guide</button>
        </div>
      </fieldset>

      <fieldset>
        <legend class="field__label">Colour</legend>
        <div class="cluster" style="margin-top:6px">
          <label class="check"><input type="radio" name="colour" id="col-oat" value="oat" checked> <span class="check__text">Oat</span></label>
          <label class="check"><input type="radio" name="colour" id="col-ink" value="ink"> <span class="check__text">Ink</span></label>
          <label class="check"><input type="radio" name="colour" id="col-berry" value="berry"> <span class="check__text">Berry</span></label>
        </div>
      </fieldset>

      <div class="btn-row">
        <button class="btn btn--primary btn--lg squish" type="button" data-bag-add>Add to bag</button>
        <a class="btn btn--secondary btn--lg" href="checkout.html">Buy now</a>
      </div>

      <div class="alert alert--ok">
        <svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7l8 5 8-5"></path><path d="M4 7h16v10H4z"></path></svg>
        <div>
          <span class="alert__title">Order by 2pm Thursday for Saturday delivery</span>
          <span>Three left in oat, size M. Made in Portugal from organic cotton.</span>
        </div>
      </div>
    </div>
  </div>
</section>
```

### A4.3 Honest stock and delivery lines

A stock line earns its place if it is specific and true. "Only 3 left" with no indication of what is left is a pressure trick; "three left in oat, size M" is a fact a person can act on.

| line | when it is honest | when it is a trick |
|---|---|---|
| three left in oat, size M | you count per variant | always "hurry, low stock" |
| ships Saturday, arrives Tuesday | you know the carrier's schedule | "fast delivery" |
| back in stock 14 January | the buyer has the date | "coming soon" |
| returns free for 30 days, we cover postage | the policy says so | "hassle free returns" with a form fee |
| 412 people bought this week | you counted | a counter that resets per visitor |

### A4.4 The variant picker

Sizes and colours go in native inputs wrapped in labels, never in a JavaScript dropdown. Native radios give keyboard support, screen reader state and touch targets for free. Style the wrapper, leave the control alone.

```html
<fieldset aria-describedby="size-hint">
  <legend class="field__label">Size</legend>
  <p class="field__hint" id="size-hint">Between sizes? Size down, the cotton relaxes about half a size.</p>
  <div class="size-grid">
    <label class="size-chip">
      <input type="radio" name="size2" id="s2-xs" value="xs" checked>
      <span>XS</span>
    </label>
    <label class="size-chip">
      <input type="radio" name="size2" id="s2-s" value="s">
      <span>S</span>
    </label>
    <label class="size-chip">
      <input type="radio" name="size2" id="s2-m" value="m" disabled>
      <span>M · sold out</span>
    </label>
    <label class="size-chip">
      <input type="radio" name="size2" id="s2-l" value="l">
      <span>L</span>
    </label>
  </div>
</fieldset>
<style>
  .size-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(84px,1fr));gap:10px;margin-top:8px}
  .size-chip{position:relative;display:block}
  .size-chip input{position:absolute;opacity:0;inset:0}
  .size-chip span{display:flex;align-items:center;justify-content:center;min-height:48px;padding:0 12px;
    border:2px solid var(--line-2);border-radius:14px;background:var(--surface);font-size:var(--fs-sm);font-weight:600}
  .size-chip input:checked + span{background:var(--fg);border-color:var(--fg);color:var(--bg)}
  .size-chip input:focus-visible + span{outline:var(--focus-w) solid var(--accent);outline-offset:var(--focus-offset)}
  .size-chip input:disabled + span{opacity:.5;text-decoration:line-through;cursor:not-allowed}
</style>
```

Sold-out sizes stay in the grid with the word "sold out", not hidden. A missing size makes a person wonder if the design is wrong; a sold-out one tells them to check back.

### A4.5 Add to bag, with feedback that survives

Pressing "Add to bag" must change something visible within a moment: the button text, a toast, and the bag count. All three, so a person looking at any one of them sees the result.

```html
<button class="btn btn--primary btn--lg squish" type="button" data-bag-add>Add to bag</button>
<div class="toasts" aria-live="polite" aria-atomic="false"></div>
<script>
  (function () {
    var btn = document.querySelector('[data-bag-add]');
    var host = document.querySelector('.toasts');
    var count = 0;
    if (!btn || !host) return;
    btn.addEventListener('click', function () {
      count += 1;
      btn.textContent = 'Added · bag (' + count + ')';
      var t = document.createElement('div');
      t.className = 'toast';
      t.setAttribute('role', 'status');
      t.innerHTML = '<div class="toast__body"><p class="toast__title">Cardigan in oat, size M</p>' +
        '<p>Reserved for 15 minutes. <a class="t-link" href="checkout.html">Check out</a></p></div>';
      host.appendChild(t);
      setTimeout(function () { t.remove(); }, 6000);
    });
  })();
</script>
```

Fifteen minutes is a real reservation. If the shop does not hold stock, do not claim it does; say "your bag is saved on this device".

### A4.6 The mobile sticky bar

On a phone the buy button leaves the screen the moment someone scrolls to the size guide. A sticky bar at the bottom keeps the price, the one action and the chosen variant in reach. It appears only under 720px and never covers content: pad the page bottom by its height.

```html
<div class="buy-bar" role="region" aria-label="Add to bag">
  <div class="container buy-bar__inner">
    <div>
      <p class="t-sm" style="font-weight:600">The cotton cardigan</p>
      <p class="t-xs t-muted mono">$130 · oat, M</p>
    </div>
    <button class="btn btn--primary squish" type="button" data-bag-add>Add to bag</button>
  </div>
</div>
<style>
  .buy-bar{position:sticky;bottom:0;z-index:var(--z-sticky);background:var(--surface);
    border-top:2px solid var(--fg);padding:10px 0;display:none}
  .buy-bar__inner{display:flex;align-items:center;justify-content:space-between;gap:12px}
  @media(max-width:720px){.buy-bar{display:block}}
</style>
```

### A4.7 A fair gallery

Four photos cover almost every product: in use, flat, detail, and scale against a person or a familiar object. Write the alt text as a sentence describing what is shown, not "product image 2".

| slot | what it shows | alt text example |
|---|---|---|
| 1 | the product, clean, on a warm ground | "cream cotton cardigan folded on a pale wood table" |
| 2 | someone actually using it | "wearer in the cardigan buttoned over a white shirt" |
| 3 | the detail that justifies the price | "close-up of the ribbed cuff and wooden buttons" |
| 4 | scale | "cardigan held up beside a 165cm model" |

### A4.8 Reviews that include the bad ones

Three reviews arranged by usefulness, with the star average shown next to the count that produced it. A shop that shows only five-star reviews looks like it wrote them.

```html
<section class="section container" id="reviews" aria-labelledby="rev-h">
  <div class="row-between">
    <div>
      <p class="t-label">reviews</p>
      <h2 id="rev-h" class="t-h2">4.4 out of 5 from 212 buyers</h2>
    </div>
    <a class="btn btn--secondary btn--sm" href="reviews.html">Read all 212</a>
  </div>

  <div class="grid grid-3" style="margin-top:20px">
    <article class="card">
      <p class="t-label">5 of 5 · size M</p>
      <p class="t-h3" style="margin-top:6px">worn every day since March</p>
      <p class="t-sm t-muted" style="margin-top:8px">Washed it a dozen times, still soft and the buttons
        have not loosened. It has a real weight to it.</p>
      <p class="t-xs muted" style="margin-top:10px">Dana W. · verified buyer</p>
    </article>
    <article class="card">
      <p class="t-label">3 of 5 · size S</p>
      <p class="t-h3" style="margin-top:6px">love it, sleeves run long</p>
      <p class="t-sm t-muted" style="margin-top:8px">The body is perfect and the colour is exactly the
        photos. The sleeves needed a fold, because I am 158cm.</p>
      <p class="t-xs muted" style="margin-top:10px">Mei L. · verified buyer</p>
    </article>
    <article class="card">
      <p class="t-label">4 of 5 · size L</p>
      <p class="t-h3" style="margin-top:6px">bought a second one</p>
      <p class="t-sm t-muted" style="margin-top:8px">Ordered the oat first, then came back for the ink.
        Arrived two days after ordering both times.</p>
      <p class="t-xs muted" style="margin-top:10px">Tomasz R. · verified buyer</p>
    </article>
  </div>
</section>
```

### A4.9 The returns block

Returns are where the trust is won. Put the whole rule in three lines with the dates worked out, and a link to the form.

```html
<section class="section container">
  <div class="chunky-card chunky-card--sky" style="padding:28px">
    <div class="grid grid-3" style="align-items:start">
      <div>
        <h2 class="t-h3">30 days, no questions</h2>
        <p class="t-sm" style="margin-top:6px">Ordered on 14 March? You have until 13 April.</p>
      </div>
      <div>
        <h2 class="t-h3">We pay the postage</h2>
        <p class="t-sm" style="margin-top:6px">A pre-paid label arrives with the order. One parcel, no form to print.</p>
      </div>
      <div>
        <h2 class="t-h3">Refunds in three days</h2>
        <p class="t-sm" style="margin-top:6px">Back to the same card, usually the day after the parcel lands.</p>
      </div>
    </div>
    <a class="btn btn--secondary" href="returns.html" style="margin-top:18px">Start a return</a>
  </div>
</section>
```

### A4.10 Product page checklist

- [ ] Name, price, unit and delivery date are all in the first screen.
- [ ] Every variant is a native radio with a visible label, not a custom dropdown.
- [ ] Sold-out variants remain visible and say "sold out".
- [ ] Add to bag changes the button, shows a toast and updates a count.
- [ ] Alt text describes the photo in a sentence.
- [ ] At least one review is below five stars.
- [ ] Returns are stated with days and who pays postage.
- [ ] The mobile bar appears only on small screens and does not cover the footer.
- [ ] Nothing on the page counts down, flashes or claims scarcity it cannot prove.
- [ ] The order of the page is: gallery, decision, detail, reviews, returns, related.

---

## Playbook A recap · the four rules that recur

1. **One decision per screen.** A page that asks for two answers gets neither. That is true in onboarding, in a comment thread, and in a size picker.
2. **Name the thing in words.** Timestamps as words, steps as "1 of 3", sizes as text, alt text as sentences. Colour and shape are the second signal, never the only one.
3. **Say the true number.** Stock, members, reviews, streaks. A specific honest figure buys more trust than ten round ones.
4. **Give back the exit.** Skip, back, sold out, cancelled, limit reached. Every flow in this playbook has a door out, and that door is what makes the main action safe to press.

Next: `references/playbook-b.md` for the states, the motion and the maths — empty states, keyframe timing, illustration composition and pricing on a playful brand.
