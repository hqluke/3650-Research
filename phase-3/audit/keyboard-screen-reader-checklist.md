## Keyboard and Screen Reader Checklist

This is the manual half of the WCAG audit. axe can tell that every field has a name and every live region exists, but it can't tell whether the focus order makes sense, whether focus ever gets lost, or what Orca actually says. I run both flows with only the keyboard and Orca on, and write down what I hear.

### Setup

1. Start Orca in a terminal: `orca --replace`. The Orca key is Insert by default. Without one, run `orca -s` once and set Keyboard Layout to Laptop, which makes Caps Lock the Orca key.
2. Open the test link in Firefox: `https://hqluke.github.io/3650-Research/phase-3/phase3_prototype/?now=2026-12-10T09:30&reset`
3. Click once in the page so it has focus, then put the mouse away.

Orca starts in browse mode, where the arrow keys read the page line by line. Tab still moves between controls. When a radio group or text field has focus, Orca switches to focus mode on its own so the arrows and typing go to the control. Orca+A switches between the two modes if it gets stuck.

### Flow 1: Book a Tee Time

| # | Do this | Pass if |
| --- | --- | --- |
| 1 | Press Tab once | A "Skip to main content" link appears with a focus ring and Orca reads it |
| 2 | Keep pressing Tab until you reach the dates | Focus goes through the header links in order, and the ring is always visible |
| 3 | Use the Right arrow to move to Sat Dec 12 | Orca says each date as it's picked, and the disabled days (Mon to Wed) get skipped or read as unavailable |
| 4 | Tab to Time of day and press the arrow keys until Midday is picked | After a moment Orca reads the results, something like "N tee times on Saturday, December 12" with the count for each course |
| 5 | Tab into the list and stop on the Valley View 1:10 PM Front #1 card | Orca reads the time, course, start, holes, spots, and price in one go |
| 6 | Press Enter | The page changes to Review and pay, and Orca reads the "Review and pay" heading |
| 7 | Tab to the Pay button and press Enter without filling anything in | Focus jumps to the "Fix these before you pay" box, and Orca reads it |
| 8 | Tab to the first link in that box and press Enter | Focus lands on the Holes choices, and Orca reads the group as invalid along with the "Choose 9 or 18 holes" error |
| 9 | Press the arrows to pick 18 holes, then Tab to Cart and pick one | The error text goes away, and Orca reads the new total |
| 9a | Tab to Players and press Enter on a different number | Enter picks that number and the total changes. It doesn't pay (this was a bug, fixed during this pass) |
| 10 | Tab through Name, Email, and Phone | Orca reads each field's label, and Email also reads "your confirmation goes here" |
| 10a | From the Phone field, press Escape (or Orca+A) to go back to browse mode, then press the Down arrow | Orca reads the "cancellation policy" heading and the table row by row with its column headers. Tab skips the table because it isn't a control, which is normal |
| 11 | Tab to Pay and press Enter | Orca says the payment is processing, then reads the "You're booked" heading |

### Flow 2: Cancel a Tee Time

| # | Do this | Pass if |
| --- | --- | --- |
| 12 | Reopen the test link. Shift+Tab or Tab to "My tee times" in the header and press Enter | Orca reads the "My tee times" page |
| 13 | Tab to the Cancel button for the Valley View Saturday 10:20 AM tee time | Orca reads more than "Cancel." It should say which tee time, IE "Cancel Valley View, Saturday..." |
| 14 | Press Enter | Orca reads the "Cancel your tee time?" heading |
| 15 | Press the Down arrow to read the page | Orca reads "If you cancel now, you get a full refund of $104.00" and the policy table, row by row |
| 16 | Tab to the cancel button | Orca reads "Cancel and get a refund of $104.00, button" |
| 17 | Press Enter | Orca says it's cancelling, then reads the "Tee time cancelled" heading |

### Across Both Flows

| # | Check | Pass if |
| --- | --- | --- |
| 18 | Shift+Tab back a few stops anywhere | Focus goes back the way it came, with no jumps |
| 19 | Watch the focus ring the whole time | It never disappears, including on the date chips, tee time cards, and the Filters panel |
| 20 | Watch for focus traps | Tab never gets stuck in one place |


### Results

Run on December 3, 2026, with Orca in Firefox on Linux, against the local copy that has the Enter fix.

| # | Pass or fail | What Orca said or what went wrong |
| --- | --- | --- |
| 1-8 | Pass | Orca read every control, heading, and error |
| 9 | Pass | |
| 9a | Fail, then pass | Enter on a Players choice submitted the form and paid for the 2 players already picked. Enter on the Cart choices and the season pass checkbox did the same. Fixed in `core.js` so Enter picks the choice like Space does, then rechecked |
| 10 | Pass | |
| 10a | Pass | Tab goes from Phone to "Compare with Valley View's policy" and skips the policy table, which is expected since the table isn't a control. Read with the Down arrow in browse mode |
| 11-20 | Pass | |
