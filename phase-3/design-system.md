## Design System

These are the colors, type sizes, and spacing the Phase 3 prototype uses. Each value is a token or rule in [`phase3_prototype/styles.css`](phase3_prototype/styles.css), so if the CSS changes, this page should change with it. I started from my Case Study 02 booking prototype and kept its colors and components. Phase 3 adds the site navigation, My tee times, cancel, sign in, and rules pages from the Phase 2 wireframes.

The palette is a dark green on a warm off-white instead of pure white, with no decoration. In Phase 1 people got lost in ForeUp's booking classes and filters, so most of the styling is there to show state: what's selected, what's turned off and why, what's loading, and what you'd get back if you cancel.

### Color

I measured each contrast ratio from the hex values with the WCAG 2.1 formula. Normal text needs 4.5:1 and UI parts like borders need 3:1.

| Role | Token | Hex | Used for | Contrast |
| --- | --- | --- | --- | --- |
| Primary | `--primary` | `#1e5a37` | Primary buttons, selected chips, links, the bar under the current nav item, the 18 hole badge | 8.03:1 on background, 8.16:1 under white text |
| Primary hover | `--primary-hover` | `#17482c` | Hover on primary buttons and links | 10.33:1 on background |
| Primary pressed | `--primary-active` | `#0f321f` | Pressed primary buttons | 14.03:1 under white text |
| Primary tint | `--primary-tint` | `#e9eee6` | Hover fill on chips, cards, and nav links, and the "(now)" row in policy tables | Text on it 13.68:1 |
| Pressed tint | `--pressed` | `#ccd8cc` | Pressed fill on chips, cards, and secondary buttons | Text on it 10.93:1 |
| Secondary | `--badge-9` | `#3a4a8c` | The 9 hole badge, so 9 and 18 hole times don't look the same | 8.27:1 under white text |
| Focus | `--focus` | `#0b3d91` | The focus ring on everything | 9.88:1 on background |
| Neutral text | `--text` | `#22211e` | Body text and headings | 15.84:1 on background |
| Neutral muted | `--muted` | `#55524b` | Hints, labels in detail boxes, the account name | 7.67:1 on background, 7.03:1 on surface |
| Neutral border | `--border` | `#6e6a5f` | Borders on inputs, chips, and cards | 5.31:1 on background |
| Neutral background | `--bg` | `#fffdf8` | Page background | |
| Neutral surface | `--surface` | `#f6f3ec` | Detail boxes, table headers, empty states, past tee times | Text on it 14.53:1 |
| Neutral both badge | `--badge-both` | `#54514a` | The "9 or 18 holes" badge | 7.92:1 under white text |
| Error | `--error` | `#b42318` | Error text, invalid borders, the "nothing back" box | 6.47:1 on background, 5.83:1 on error tint |
| Error tint | `--error-tint` | `#fdeeed` | Fill behind errors and alerts | Text on it 14.28:1 |
| Success tint | `--success-tint` | `#ecf4ec` | Fill behind success messages and the "what you get back" box, with a `--primary` border | Text on it 14.35:1 |
| Disabled fill | `--disabled-bg` | `#efeee8` | Disabled chips and buttons | |
| Disabled text | `--disabled-text` | `#5b574e` | Text on disabled controls | 6.19:1 on disabled fill |
| Disabled border | `--disabled-border` | `#b8b5aa` | Dashed borders on disabled controls, dividers | 2.02:1. WCAG 1.4.11 doesn't cover disabled controls, so this is allowed |

Nothing relies on color alone. A selected chip also gets a check mark. Errors start with a "!" icon. Disabled controls have a dashed border and say why they're off. The current nav item is bold with a bar under it, and the current row in a policy table says "(now)."

### Typography

The font is the system UI stack (`system-ui, -apple-system, "Segoe UI", Roboto, sans-serif`). It doesn't have to download, and it looks like the phone's own apps. The root size is 16px (`font-size: 100%`), so if someone turns up their browser's text size, everything scales with it.

| Style | Size | Weight | Line height | Used for |
| --- | --- | --- | --- | --- |
| Heading 1 | 1.75rem (28px) | 700 | 1.2 | One per view, like "Find a tee time" or "Cancel your tee time?" |
| Tee time | 1.375rem (22px) | 700 | 1.5 | The time on each tee time card. It's the biggest thing on the card because it's what people scan for |
| Heading 2 | 1.25rem (20px) | 700 | 1.2 | Section headings, the "If you cancel now" box, the site title |
| Lede | 1.125rem (18px) | 400 | 1.5 | The line under each heading and the results count |
| Heading 3 | 1.1rem (17.6px) | 700 | 1.2 | Tee time titles in My tee times and empty state titles |
| Body | 1rem (16px) | 400 | 1.5 | Everything else, including what you type in a form |
| Small | 0.875rem (14px) | 400 | 1.5 | Hints, table headers, the footer |
| Caption | 0.8125rem (13px) | 400 | 1.25 | "Opens Fri 9 PM" under a closed day and town names under courses |

Buttons and fieldset legends are bold at body size. The smallest text on the site is 13px.

### Spacing and Layout

Spacing steps up from a 4px base. The one I use most is 8px, which is the `--gap` token.

| Step | Value | Used for |
| --- | --- | --- |
| 1 | 4px | Gaps inside nav lists, badge padding |
| 2 | 8px | `--gap`: between chips, between cards, between a field and its error |
| 3 | 12px | Short side of card padding, nav link padding |
| 4 | 16px | Page side padding, card padding, space between buttons |
| 5 | 20px | Between form fields and fieldsets |
| 6 | 24px | Above a row of buttons and after detail boxes |
| 8 | 32px | Between sections on the rules page, the column gap on the search page |
| 12 | 48px | Bottom of each page, the column gap on the rules page |

| Rule | Value |
| --- | --- |
| Target size | `--target: 48px` is the minimum height for every button, chip, input, and nav link. The assignment asks for 44px |
| Corner radius | `--radius: 8px` on buttons, chips, cards, and boxes. Badges and checkboxes use 4px |
| Page width | 1100px max, with 16px of padding on each side |
| Reading width | 680px max on My tee times, cancel, sign in, and review and pay |
| Breakpoints | 480px (cards go to one column and buttons go full width), 720px (the nav folds into a Menu button), 820px (search splits into two columns), 900px (the rules page table of contents moves to the side) |
| Focus ring | 3px solid `--focus` with a 2px gap, on everything you can focus, through `:focus-visible` |

### Components and States

[`states.html`](phase3_prototype/states.html) shows every interactive component frozen in each of its states: default, hover, focus, pressed, selected or current, disabled, loading, and error. The samples use `.is-hover`, `.is-focus`, and `.is-active` classes, which sit in the same CSS rules as the real `:hover`, `:focus-visible`, and `:active` selectors. That way a sample always looks the same as the live state.
