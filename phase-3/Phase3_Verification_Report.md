# Phase 3: High-Fidelity Prototype, WCAG 2.1 AA Audit, and Summative Testing

**Verifying a Combined Tee Time Booking Site for Davis County's Two Public Golf Courses**

Luke Peterson · CS 3650 Human-Computer Interaction · Weber State University · December 2026

Live prototype: [hqluke.github.io/3650-Research/phase-3/phase3_prototype](https://hqluke.github.io/3650-Research/phase-3/phase3_prototype/)

Research repository: [github.com/hqluke/3650-Research](https://github.com/hqluke/3650-Research)

> [!summary] Summary
> In Phase 1, golfers at Davis Park and Valley View got stuck in ForeUp's booking classes, and neither participant noticed the two courses have different cancellation rules. For Phase 3 I built the Phase 2 design as a working site, audited it against WCAG 2.1 AA, and tested it with three people.
>
> - Each fix targets a Phase 1 problem. Selecting a day shows every open tee time at both courses in one list, so you don't have to pick the right booking class first like on ForeUp. The cancel page says exactly what you'll get back, so the different cancellation rules can't be missed.
> - axe found 0 violations on 15 screens at phone and laptop width, W3C shows 0 errors and 0 warnings, and Lighthouse scores 100 for accessibility.
> - All three participants finished both tasks with no errors and no hints. The SUS mean was 96.7.
> - The keyboard and screen reader pass found a bug none of the tools caught: pressing Enter to pick a choice on the payment form submitted the payment.

## 1. Design System

The full design system is in [`design-system.md`](https://github.com/hqluke/3650-Research/blob/main/phase-3/design-system.md). Every value there is a token in [`styles.css`](https://github.com/hqluke/3650-Research/blob/main/phase-3/phase3_prototype/styles.css), so the doc and the CSS use the same names. I started from my Case Study 02 booking prototype and kept its colors and components.

The palette is a dark green on a warm off-white. In Phase 1 people got lost in ForeUp's booking classes and filters, so most of the styling goes into showing state, like what's selected, what's turned off and why, and what you'd get back if you cancel.

### 1.1 Color

| Role | Token | Hex | Used for |
| --- | --- | --- | --- |
| Primary | `--primary` | `#1e5a37` | Primary buttons, selected chips, links, the 18 hole badge |
| Secondary | `--badge-9` | `#3a4a8c` | The 9 hole badge, so 9 and 18 hole times don't look the same |
| Neutral text | `--text` | `#22211e` | Body text and headings |
| Neutral muted | `--muted` | `#55524b` | Hints and labels |
| Neutral background | `--bg` | `#fffdf8` | Page background |
| Neutral surface | `--surface` | `#f6f3ec` | Detail boxes, table headers, empty states |
| Error | `--error` | `#b42318` | Error text, invalid borders, the "nothing back" box |
| Success tint | `--success-tint` | `#ecf4ec` | Behind success messages and the "what you get back" box |
| Focus | `--focus` | `#0b3d91` | The focus ring on everything |

Nothing relies on color alone. A selected chip also gets a check mark, errors start with a "!" icon, and disabled controls have a dashed border and say why they're off.

### 1.2 Type and Spacing

The font is the system UI stack, with a 16px root so the whole site scales with the browser's text size. The scale runs from 28px for the one `<h1>` on each screen down to 13px for captions like "Opens Fri 9 PM." Tee times are 22px and bold, since the time is what people scan for. Spacing steps up from a 4px base, and 8px (`--gap`) is the one I use most. Every button, chip, input, and nav link is at least 48px tall (`--target`), a little over the 44px the assignment asks for.

## 2. High-Fidelity Prototype

The prototype is plain HTML, CSS, and JavaScript, in [`phase3_prototype/`](https://github.com/hqluke/3650-Research/tree/main/phase-3/phase3_prototype). GitHub Pages serves it straight from the repo. The tee sheet and payment are fake and run in the browser, so a session can't charge anyone. Opening it with `?now=2026-12-10T09:30&reset` pins the clock to Thursday, December 10 and clears anything left from the last session, so every participant sees the same tee times.

### 2.1 The Two Flows

Flow 1 is Find a tee time, then Review and pay, then You're booked. Flow 2 is My tee times, then Cancel, then Tee time cancelled. Both come from the Phase 2 flows and wireframes.

![Find a tee time at laptop width on Saturday, December 12. Seven date chips run across the top, with Monday through Wednesday grayed out and labeled with when they open. A left column has filters for courses, holes, players, and time of day. The right column says 83 tee times on Saturday, December 12, with Davis Park 49, earliest 8:00 AM, and Valley View 34, earliest 8:30 AM, then a note that tee times end at 3:10 PM, 100 minutes before sunset. Below that is a list of tee time cards, each showing the time, course, front or back nine, a holes badge, spots open, and price.](audit/screenshots/desktop/1-find.png)

*Figure 1. Find a tee time at 1280px. Both courses are in one list, and the filters narrow it down instead of a booking class deciding what loads.*

ForeUp loads whatever the booking class allows and shows the same empty message whether a day is sold out, not open yet, or hidden by the class. Here every open time at both courses shows by default. Days that aren't open yet are still in the date row, turned off, with the day and time they open. The sunset cutoff from Phase 1 is written above the list instead of in the rules.

![The cancel screen at laptop width for the Valley View tee time on Saturday, December 12 at 10:20 AM, 2 players, 18 holes, with a cart, paid $104.00. A green bordered box says If you cancel now, you get a full refund of $104.00, and at Fri 10:20 PM this changes to a rain check for $104.00. Below it is Valley View's cancellation policy as a three row table with the current row highlighted, then a note that Davis Park's rules are different with a link to compare both courses. Two buttons at the bottom say Keep my tee time and Cancel and get a refund of $104.00.](audit/screenshots/desktop/5-cancel.png)

*Figure 2. Cancelling a tee time. The refund amount is the first thing under the details, and the button repeats it. Phone versions of every screen are in [`audit/screenshots/phone/`](https://github.com/hqluke/3650-Research/tree/main/phase-3/audit/screenshots/phone).*

Phase 1 went worst on the cancel page, since nobody found the rules. Now the page starts with what you'd get if you cancel right now and when that changes, then shows that course's full policy with the current row marked. The cancel button says the amount too, so you can't cancel without seeing it.

### 2.2 Interaction States

[`states.html`](https://github.com/hqluke/3650-Research/blob/main/phase-3/phase3_prototype/states.html) shows every component frozen in each of its states. The samples use `.is-hover`, `.is-focus`, and `.is-active` classes that sit in the same CSS rules as the real `:hover`, `:focus-visible`, and `:active` selectors, so a sample always matches the live state.

![The Buttons table from the component states page. Rows for default, hover, focus, active, disabled, loading, and error, and columns for the primary Pay button, the secondary Back to tee times button, and the Compare with Valley View's policy disclosure. Hover darkens the green, focus adds a dark blue ring with a gap, active darkens it further, disabled is gray with a dashed border, loading shows a spinner and Processing payment, and the error row shows a red bordered message saying the booking system couldn't be reached and nothing was charged, with a Try paying again button.](audit/screenshots/states-buttons.png)

*Figure 3. Button states from `states.html`. The focus ring is 3px of `#0b3d91` with a 2px gap.*

| State | How it looks and works |
| --- | --- |
| Hover | Buttons darken, and chips and cards get a light green fill |
| Focus | A 3px blue ring with a 2px gap on everything, through `:focus-visible` (9.88:1 on the background) |
| Active | A darker fill while pressed |
| Disabled | Gray fill, dashed border, and a reason, like "Opens Fri 9 PM" on a date that isn't open |
| Loading | A skeleton list while tee times load, and a spinner plus "Processing payment..." on the Pay button. The button is `aria-disabled` so a second click can't pay twice |
| Validation | Errors show inline under each field with a "!" icon, and a summary at the top links to each one. Fixing a field clears its error right away |
| Success | "You're booked" and "Tee time cancelled" screens, each with a green notice saying what happened |

## 3. Semantic Markup & W3C Validation

Every page uses `<header>`, `<nav>`, `<main>`, `<section>` with a heading, and `<footer>`. The rules page adds an `<aside>` for its table of contents. There are three navs, each with a label: Main, Account, and Booking steps. Each view has one `<h1>`, and the headings don't skip levels. Choices are `<fieldset>` and `<legend>` groups of native radio buttons and checkboxes, the cancellation policies are `<table>`s with `<th scope>`, and booking details are `<dl>`s. Each tee time card is a `<button>`.

I ran every page through the W3C Nu HTML Checker. A lot of the page is written by JavaScript after it loads, which the checker never sees, so I also put each screen into its error and result states and checked the rendered HTML.

| Run | Errors | Warnings |
| --- | --- | --- |
| First run, November 29 | 0 | 6, mostly empty headings that only got their text from JavaScript |
| After fixes, 5 pages and 9 rendered states | 0 | 0 |
| Recheck of all 5 pages after the December 3 fixes | 0 | 0 |

The screenshots and details are in [`audit/w3c/`](https://github.com/hqluke/3650-Research/blob/main/phase-3/audit/w3c/README.md).

## 4. WCAG 2.1 AA Audit

I audited against WCAG 2.1 AA. The automated half is [`audit/scripts/audit.mjs`](https://github.com/hqluke/3650-Research/blob/main/phase-3/audit/scripts/audit.mjs), which drives Chrome through 15 screens and error states at 390px and 1280px. On each one it runs axe-core 4.10.2, measures every target, and lists the live regions. I also ran Lighthouse on the booking page. For the manual half I went through both flows in Firefox using only the keyboard and Orca, the screen reader that comes with Linux. The written [checklist](https://github.com/hqluke/3650-Research/blob/main/phase-3/audit/keyboard-screen-reader-checklist.md) tries to cover everything a screen reader user would actually run into in both flows.

| Check | Result |
| --- | --- |
| axe-core, 15 screens x 2 widths | 0 violations on all 30 runs |
| Lighthouse, booking page | Accessibility 100, Best Practices 100, SEO 100 on desktop and mobile |
| Contrast (SC 1.4.3, 1.4.11) | Every text pair is 5.83:1 or higher, and the borders on every enabled control are 5.31:1 or higher |
| Target size (SC 2.5.5) | Every control is at least 44 x 44. Links inside a sentence are exempt |
| Keyboard (SC 2.1.1, 2.4.7) | Both flows work with only the keyboard, with a visible ring on every stop |
| Screen reader | Every field is named, 22 live regions announce changes, and Orca read every step |

In Phase 1, ForeUp failed 10 success criteria, and you couldn't reach a single tee time with the keyboard.

### 4.1 Color Contrast (SC 1.4.3)

I measured every color pair from its hex values with the WCAG formula. Normal text needs 4.5:1, and large text and UI parts like borders need 3:1.

| Pair | Ratio | Needs |
| --- | --- | --- |
| Body text `#22211e` on background | 15.84:1 | 4.5:1 |
| Muted hint text `#55524b` on background | 7.67:1 | 4.5:1 |
| Links `#1e5a37` on background | 8.03:1 | 4.5:1 |
| White on the primary button | 8.16:1 | 4.5:1 |
| Error text `#b42318` on the error tint | 5.83:1 | 4.5:1 |
| White on the 9 hole badge `#3a4a8c` | 8.27:1 | 4.5:1 |
| Disabled text `#5b574e` on the disabled fill | 6.19:1 | 4.5:1 (disabled controls are exempt anyway) |
| Input and chip borders `#6e6a5f` | 5.31:1 | 3:1 |
| Focus ring `#0b3d91` | 9.88:1 | 3:1 |

axe passed every contrast check it could decide. It couldn't decide on the town names under the course checkboxes ("Fruit Heights," "Layton") because the checkbox is drawn with a pseudo element behind them. I measured those by hand. They use the muted color on the background, which is 7.67:1.

### 4.2 Target Size (SC 2.5.5)

The script measured every button, link, chip, and field on every screen at both widths, 266 rows in all. Everything is at least 44 x 44 except six links inside a sentence, like "Davis Park's rules are different. Compare both courses," which 2.5.5 exempts. The full table is in [`target-size-audit.md`](https://github.com/hqluke/3650-Research/blob/main/phase-3/audit/target-size-audit.md).

### 4.3 Keyboard Operability (SC 2.1.1, 2.4.7)

The first Tab stop on every page is a "Skip to main content" link. Every control is a native `<a>`, `<button>`, or `<input>`, and each radio group is one Tab stop that you move through with the arrow keys. Opening a step moves focus to its heading. I tabbed through both flows forward and backward, and the order matched the screen with a visible ring on every stop.

> [!warning] Enter on a choice submitted the payment
> On Review and pay, I tabbed to Players, landed on "1," and pressed Enter to pick it. The form submitted and "paid" for the 2 players that were already picked. The same thing happened from the Cart choices and the season pass checkbox. Browsers submit a form when you press Enter in most of its fields, radio buttons included. axe, W3C, and Lighthouse all passed this page because the markup is valid and every field has a name. A real keyboard user could have paid for the wrong number of players without meaning to.

I fixed it with one listener in [`core.js`](https://github.com/hqluke/3650-Research/blob/main/phase-3/phase3_prototype/core.js), which every page loads. Enter on a radio button or checkbox inside a form now picks it the same way Space does, and doesn't submit. Enter on the Pay button still pays. I reproduced the bug before the fix and reran the same steps after it.

### 4.4 Screen Reader Accessibility

The assignment asks for `<label for>` on every input. The text fields have it. The radio buttons and checkboxes are wrapped in their `<label>` instead, which names them just as well, so I kept them that way. axe's `label` rule checks that every field has a name and accepts both kinds: on Review and pay it passed 9 wrapped fields and 3 with `for`, and on Find a tee time it passed 20 wrapped fields, with no failures on any screen. Chrome's accessibility tree names each one from its label, IE "Sat Dec 12" or "Valley View Layton," and Orca read them that way.

| Live region | Type | Announces |
| --- | --- | --- |
| Results status | `aria-live="polite"` | "83 tee times on Saturday, December 12" and the count per course, after any filter change |
| Field errors (Holes, Cart, Name, Email, Phone) | `aria-live="polite"` | The error as soon as it appears or clears |
| Total | `aria-live="polite"` | The new price when you change players or add a cart |
| Payment and cancel status | `aria-live="polite"` | "Processing your payment" and "Cancelling your tee time" |
| Payment and cancel alerts | `role="alert"` | A failed payment, a time someone else took, or a dropped connection |

The site has 22 live regions in all, including the sign in forms. They're listed in [`live-regions.md`](https://github.com/hqluke/3650-Research/blob/main/phase-3/audit/live-regions.md). With Orca on, every step of the checklist passed after the Enter fix. The cancellation policy table on Review and pay gets skipped by Tab, which is expected since a table isn't a control, and Orca reads it row by row with its headers when you arrow down to it.

### 4.5 What the Audit Doesn't Cover

Lighthouse measured a layout shift of 0.101 on desktop and 0.253 on mobile. The page builds its date chips and tee times with JavaScript after it first paints, so things move down as they fill in. I cut desktop down from 0.286 by drawing the sunset note right away and having the loading text fill the same lines the results will. Fixing mobile would mean drawing the first screen before the script runs, which this vanilla prototype doesn't do. Layout shift isn't a WCAG criterion, but it's annoying on a slow phone. I also only tested with Orca in Firefox on Linux, not VoiceOver or NVDA.

## 5. Summative Usability Testing & SUS

### 5.1 Method

I followed the protocol from Lab 05. There were three participants (S1-S3) on December 2 and 3: two classmates and a 58-year-old family member. S1 golfs about once a week, S2 golfs one to three times a week, and S3 golfs a couple of times a year. None of them were in Phase 1 or the card sort. Each used a laptop with the test link, and I reopened the link between tasks so both started from the same place.

- **T1:** Book the earliest 18 hole tee time for 2 people after 1 PM this Saturday, at either course. The right answer is Valley View, Saturday at 1:10 PM, Front #1.
- **T2:** Cancel the Valley View tee time already on the account and say what you get back. The right answer is a full refund of $104.00.

I logged time on task in seconds, success (1 for success, 0.5 after the one scripted hint at 180 seconds, 0 for a fail), errors, and a 1-7 ease rating (SEQ) after each task. Then each person filled in the SUS on a Google Form under their participant code. The raw data is in [`usability_logging_sheet.csv`](https://github.com/hqluke/3650-Research/blob/main/phase-3/testing/usability_logging_sheet.csv) and [`sus_responses.csv`](https://github.com/hqluke/3650-Research/blob/main/phase-3/testing/sus_responses.csv).

### 5.2 Results

| | T1 time | T1 success | T1 errors | T1 SEQ | T2 time | T2 success | T2 errors | T2 SEQ | SUS |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| S1 | 33 s | 1 | 0 | 7 | 24 s | 1 | 0 | 7 | 100 |
| S2 | 135 s | 1 | 0 | 6 | 81 s | 1 | 0 | 7 | 90 |
| S3 | 48 s | 1 | 0 | 7 | 40 s | 1 | 0 | 7 | 100 |
| Mean | 72 s | 100% | 0 | 6.7 | 48 s | 100% | 0 | 7.0 | 96.7 |

All six attempts were successful, and nobody needed the hint. I scored the SUS the standard way: each odd item counts as the answer minus 1, each even item counts as 5 minus the answer, and the sum is multiplied by 2.5. [`score_sus.py`](https://github.com/hqluke/3650-Research/blob/main/phase-3/testing/score_sus.py) does the math from the form export. S1 and S3 gave the best answer on all 10 items, and S2 was neutral on wanting to use it frequently and gave a 4 on easy to use and well integrated. The mean of 96.7 (SD 5.8) is above the 86 MacKenzie (2024, Ch. 5) calls "excellent."

### 5.3 Compared to Phase 1

Phase 1 didn't use the SUS, so there's no ForeUp score to compare against. These are the measures both phases share.

| Measure | Phase 1 (ForeUp, P1 and P2) | Phase 3 (new site, S1-S3) |
| --- | --- | --- |
| Finding a time: success | 6 of 6 marked success, but P1 decided there were no 18 hole times when there were | 3 of 3 |
| Finding a time: errors | 2 wrong booking class errors in 6 attempts | 0 in 3 |
| Finding a time: SEQ | 5.7 | 6.7 |
| Cancellation: success | 0 of 2 | 3 of 3 |
| Cancellation: SEQ | 3.5 | 7.0 |
| WCAG 2.1 AA | 10 criteria failed, tee times unreachable by keyboard | 0 axe violations, both flows work by keyboard |

Cancellation is the biggest change. In Phase 1 neither participant noticed the courses' rules differ, and both rated it hard. This time all three said they'd get their money back, S2 said the exact $104.00, and nobody picked the Davis Park tee time that only gives a rain check. I'm not comparing time on task, since Phase 1's tasks were different and I had to estimate P2's times.

### 5.4 What I Saw

S1 used the time filters and finished T1 in 33 seconds. S2 and S3 scrolled the whole list instead, and S3 said the laptop's trackpad was slow while doing it. On a laptop the filters are always open in the left column, and the Midday filter would have cut Saturday down to a few times. When I showed them after the session, S2 said "that would've saved me a bunch of time," and S3 said "that would've been nice to know earlier. Then I wouldn't have to use the trackpad." My guess is the list looks like the main thing on the page, so they went straight to it. Next I'd test putting the time of day chips right above the list. I'd also try making the filters stay on screen as you scroll, since right now they get left behind at the top of the page once you scroll down.

S2's 135 seconds on T1 was mostly one stop. They forgot whether to pick the front or back nine and asked me, and I only told them to keep talking. They scrolled down and figured it out.

At the start of T2, S1 paused for 3 seconds, S3 for 7, and S2 for 12 before going to My tee times. S2 and S3 said they were reading around the page first, since T2 starts on Find a tee time, so the pauses don't mean My tee times was hard to find. S2 read nearly everything before acting, which may be why they were the one who said the exact amount.

## 6. Changes After Testing

Participants tested the November 29 version. These fixes came from the audit after the sessions, so none of them affected the test results. All three participants used the trackpad, so nobody hit the Enter bug.

| Problem | Found by | Fix |
| --- | --- | --- |
| Enter on a radio button or checkbox submitted the payment | Keyboard and Orca pass | Enter picks the choice instead, in `core.js` |
| "Back to my tee times" was 149 x 17px | Target size script | 44px minimum height |
| Layout shift of 0.286 when results loaded | Lighthouse | Sunset note drawn right away, and the loading text fills the same lines as the results (0.101) |
| Every page logged a 404 for a missing favicon | Lighthouse Best Practices (96) | An empty icon in each page's `<head>` (100) |

## 7. Limitations

Three participants is too few for statistics, so this describes what happened. It doesn't prove the new site beats ForeUp. The SUS also isn't comparable across studies (Brooke, 1996), and Phase 1 had no SUS to compare against anyway.

All three knew me. Two are classmates and one is a family member, so they may have rated the site higher to be nice. S1 and S3 gave every SUS item the best answer, which I flagged in Lab 05 as a pattern to watch for. They did flip their answers on the negative items, so they read the questions, but I can't rule out that knowing me pushed the scores up. Someone else moderating, and golfers I don't know, would help.

Everyone tested on a laptop, so this says nothing about phones. None of them used a screen reader or only a keyboard, which is how the Enter bug got past testing. The audit and the Orca pass cover that, but I'm not a screen reader user, and someone who uses one every day would notice things I didn't.

## 8. Post-Mortem Reflection

### 8.1 When comparing your Phase 3 Summative SUS score against your Phase 1 diagnostic baseline, what specific interactive or visual changes contributed most directly to the shift in user perception, and why?

Phase 1 didn't have a SUS, so I compared the ease ratings and errors instead: finding a time went from 5.7 to 6.7 with 0 errors instead of 2, and cancelling went from 3.5 to 7.0. The biggest change is that everything you need is there at once, and you filter it down to what you want. In ForeUp the booking class decides what loads, and if you picked the wrong one you'd have to magically know to go back and change it. That's how P1 decided there were no 18 hole times. Here both courses' times are in one list, and the filters only narrow it.

The second change is the cancel page. ForeUp had the rules in small text off to the side of the booking page, and here the cancel page tells you exactly what you'll get before you cancel. She et al. (2025) say the information a user needs should be at the task, and all three participants got the refund right. With three people I can't say which change mattered more, and some of the high SUS could be people being nice to me.

Saturday had 83 times, and two of the three people didn't use the time filter, so they scrolled through the whole list. I still think that's a much better trade-off than a booking class, which hides times entirely unless you know to go back and pick a different one. The filters are at the top of the left column, but they don't scroll with you, so once someone starts scrolling they're out of sight. Putting the time of day chips right above the list or keeping the filters on screen would both be worth testing, though it's still a little weird that S2 and S3 didn't use them before they started scrolling.

### 8.2 During your WCAG 2.1 AA audit, what unexpected accessibility barrier emerged when transitioning from static wireframes to dynamic states (such as focus indicators, modals, or form validation), and how did you resolve it programmatically or structurally?

During the Orca pass I tabbed into Players on the booking page and pressed Enter to pick a number, and the form tried to submit the whole payment. None of the accessibility tools caught it, because the markup was valid and every field had a name. MacKenzie (2024, Ch. 3) describes interaction as forming an intent and then confirming it, and Enter is the usual confirm key. I meant to confirm one choice, and the browser took it as confirming the payment. If I hadn't tested by hand, a real user could have paid for the wrong number of players.

My Phase 2 plan said native buttons and radios meant "Enter and Space work without extra code," and that's exactly what let this through. The fix is one listener in `core.js` that makes Enter pick a radio button or checkbox the way Space does, on every form. The trade-off is that it overrides something browsers normally do on purpose, and some keyboard users press Enter from any field to submit. On a payment form I'd rather they take one more Tab to the Pay button than pay by accident.

## 9. Documentation Links

| Document | Link |
| --- | --- |
| Prototype source | [phase-3/phase3_prototype](https://github.com/hqluke/3650-Research/tree/main/phase-3/phase3_prototype) |
| Design system | [phase-3/design-system.md](https://github.com/hqluke/3650-Research/blob/main/phase-3/design-system.md) |
| Component states page | [phase3_prototype/states.html](https://hqluke.github.io/3650-Research/phase-3/phase3_prototype/states.html) |
| Audit index (axe, targets, live regions, Lighthouse, screenshots) | [phase-3/audit](https://github.com/hqluke/3650-Research/blob/main/phase-3/audit/README.md) |
| W3C validation | [phase-3/audit/w3c](https://github.com/hqluke/3650-Research/blob/main/phase-3/audit/w3c/README.md) |
| Keyboard and Orca checklist with results | [audit/keyboard-screen-reader-checklist.md](https://github.com/hqluke/3650-Research/blob/main/phase-3/audit/keyboard-screen-reader-checklist.md) |
| Session checklist and answer key | [phase-3/testing/session_checklist.md](https://github.com/hqluke/3650-Research/blob/main/phase-3/testing/session_checklist.md) |
| Logging sheet, SUS responses, and scoring script | [phase-3/testing](https://github.com/hqluke/3650-Research/tree/main/phase-3/testing) |
| Scored results | [phase-3/testing/results.md](https://github.com/hqluke/3650-Research/blob/main/phase-3/testing/results.md) |
| GenAI log (prompts, generated code, fixes) | [phase-3/AI_Log.txt](https://github.com/hqluke/3650-Research/blob/main/phase-3/AI_Log.txt) |
| Test protocol (Lab 05) | [empirical_usability/Usability_Protocol_SUS.md](https://github.com/hqluke/3650-Research/blob/main/empirical_usability/Usability_Protocol_SUS.md) |

## 10. GenAI Documentation

I led this phase and used Claude Code to implement it. I set the scope, made the design and research calls, ran the testing and the screen reader audit, and reviewed everything Claude produced. The full log, with my prompts, the code Claude generated, and the accessibility fixes, is in [`AI_Log.txt`](https://github.com/hqluke/3650-Research/blob/main/phase-3/AI_Log.txt).

I decided what the prototype keeps from the Phase 2 wireframes, including the season pass, create account, and forgot password screens, and cut test controls that didn't serve either flow. I ran all three sessions, logged every row of the logging sheet, and gave the SUS form to each participant. I did the keyboard and Orca pass, found the Enter bug, and retested the fix.

From my direction, Claude wrote the prototype code from my Case Study 02 prototype and the Phase 2 wireframes, the audit scripts, the SUS scoring script, and `build_pdf.py`, and it made the fixes in Section 6. It drafted this report from my notes, session data, and my answers to the two post-mortem questions, and I revised it.

## 11. References

Brooke, J. (1996). SUS: A "quick and dirty" usability scale. In P. W. Jordan, B. Thomas, B. A. Weerdmeester, & I. L. McClelland (Eds.), *Usability evaluation in industry* (pp. 189-194). Taylor & Francis.

MacKenzie, I. S. (2024). *Human-computer interaction: An empirical research perspective* (2nd ed.). Morgan Kaufmann. https://doi.org/10.1016/C2022-0-02755-0

She, M., Yin, Z., & Li, Z. (2025). Human error. In C. Stephanidis & G. Salvendy (Eds.), *Foundations and fundamentals in human-computer interaction*. CRC Press. https://doi.org/10.1201/9781003495109-6
