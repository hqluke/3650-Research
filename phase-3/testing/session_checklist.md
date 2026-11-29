## Phase 3 Session Checklist

I follow this for every summative session. The script, task cards, hint cards, and SUS form are all in the Lab 05 protocol ([`Usability_Protocol_SUS.md`](../../empirical_usability/Usability_Protocol_SUS.md)). This page covers what changed now that the prototype is finished: the test link, the answer key, and how to start each task from the same place.

### Test Link

`https://hqluke.github.io/3650-Research/phase-3/phase3_prototype/?now=2026-12-10T09:30&reset`

`now=` sets the prototype's clock to Thursday, December 10 at 9:30 AM. That makes "this Saturday" December 12, so everyone sees the same tee times and has the same right answers. `reset` clears out any bookings, cancellations, or sign-outs left in the tab from the last person. Opening the link is all the setup there is, and the participant never sees a test control on the page.

### Before Each Session

1. Open the test link.
2. Check that the first date chip says "Today Dec 10" and the header says "Test Golfer."
3. Start the screen recording.

### Between Task 1 and Task 2

Open the test link again. Task 2 asks about a tee time that's already on the account, and without the reset the one they just booked in Task 1 would show up in My tee times too. Reopening the link also puts them back on Find a tee time, which is where Task 2 starts.

### Answer Key

| Task | Right answer | Count as an error |
| --- | --- | --- |
| T1 | Valley View, Saturday Dec 12, 1:10 PM, Front #1, 18 holes, 2 players. Cart or walking doesn't matter | Picking Davis Park at 1:00 PM or Valley View at 1:10 PM on Back #10, since both of those are 9 holes only. Choosing the Afternoon filter (it starts at 2 PM) and booking Valley View at 2:00 PM. Booking the wrong day or 1 player |
| T2 | Cancels Valley View, Sat Dec 12 at 10:20 AM (VV-48213) and says they get a full refund of $104.00, as money back and not a rain check | Cancelling Davis Park today at 11:00 AM instead, which gives an $18.00 rain check. Saying "rain check" or the wrong amount |

T1 counts as a success when the "You're booked" page shows the right course, day, time, holes, and players. T2 counts when the "Tee time cancelled" page is up and they've said the right amount and that it's a refund.

### After Each Session

1. Type the participant code (S1, S2, or S3) into the first question of the SUS form, then hand it over.
2. Stop the recording and save it under the participant code.
3. Fill in the qualitative columns of [`usability_logging_sheet.csv`](usability_logging_sheet.csv) the same day. I get the times and error counts from the recording afterward.
4. Commit the raw notes the same day.
