## W3C Markup Validation

I ran every page through the W3C Nu HTML Checker (validator.w3.org/nu) on November 29, 2026.

The checker only reads the HTML the server sends, and a lot of this site gets written by JavaScript after the page loads. So I also opened each screen in Chrome, put it in the state I wanted (errors showing, a failed cancel, and so on), copied the rendered page, and ran that through the checker too.

### First Run

The first run on the live pages had 0 errors and 6 warnings.

| Warning | Where | Fix |
| --- | --- | --- |
| Empty heading (4) | The cancellation policy heading and empty state heading in `index.html`, and the "If you cancel now" and policy headings in `my-tee-times.html` | Those headings only got their text from JavaScript. They now have default text in the HTML that the script replaces |
| `aria-invalid` on a radio button (2) | The frozen Cart error sample in `states.html` | ARIA 1.2 doesn't support `aria-invalid` on radio buttons, only on the group. The live booking form did the same thing when Holes or Cart was skipped, but the checker never saw it because the script adds it. The Holes and Cart fieldsets are now `role="radiogroup"`, and the group gets `aria-invalid` instead of each radio. The Holes error is also linked to its group with `aria-describedby` now, which it wasn't before |

[`before-states.png`](before-states.png) is the checker's result for `states.html` before the fix, with both radio warnings.

![W3C checker showing two warnings: aria-invalid should not be used on an input whose implicit role is radio](before-states.png)

### After the Fixes

| Page or state | Errors | Warnings |
| --- | --- | --- |
| `index.html` | 0 | 0 |
| `my-tee-times.html` | 0 | 0 |
| `sign-in.html` | 0 | 0 |
| `rules.html` | 0 | 0 |
| `states.html` | 0 | 0 |
| Find a time with results | 0 | 0 |
| No tee times match | 0 | 0 |
| Review and pay with errors showing | 0 | 0 |
| Confirmed | 0 | 0 |
| My tee times with past tee times open | 0 | 0 |
| Cancel after the connection drops | 0 | 0 |
| Tee time cancelled | 0 | 0 |
| Sign in with a wrong password | 0 | 0 |
| Create an account with errors showing | 0 | 0 |

Two of these are below. [`after-states.png`](after-states.png) is `states.html` with the fix, and [`after-review-errors.png`](after-review-errors.png) is the review and pay screen with the Holes and Cart errors showing, which is where the live form used to put `aria-invalid` on the radios. The fix wasn't live yet and the review screen only exists after JavaScript runs, so I checked both with the text input box instead of an address. The page title in the box shows which page it is.

![W3C checker: no errors or warnings for states.html](after-states.png)

![W3C checker: no errors or warnings for the review and pay page with errors showing](after-review-errors.png)
