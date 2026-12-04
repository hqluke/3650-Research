## Phase 3 Test Results

These are the scored results from the three summative sessions (S1 and S2 on Dec 2, S3 on Dec 3). S1 golfs about once a week, S2 one to three times a week, and S3 a couple of times a year. Everything comes from [`usability_logging_sheet.csv`](usability_logging_sheet.csv) and the SUS answers in [`sus_responses.csv`](sus_responses.csv). [`score_sus.py`](score_sus.py) scores the SUS, and running it again gives the same numbers.

### Task Results

All three participants finished both tasks with no hints and no errors.

| Participant | T1 time | T1 SEQ | T2 time | T2 SEQ | SUS |
| --- | --- | --- | --- | --- | --- |
| S1 | 33 s | 7 | 24 s | 7 | 100 |
| S2 | 135 s | 6 | 81 s | 7 | 90 |
| S3 | 48 s | 7 | 40 s | 7 | 100 |
| Mean | 72 s | 6.7 | 48 s | 7.0 | 96.7 |

T1 was booking the earliest 18 hole time for 2 after 1 PM on Saturday. T2 was cancelling the Valley View tee time already on the account and saying what they'd get back. Success was 1 for all six attempts. Nobody hit the 180 s hint or the 300 s cap.

### SUS

The SUS mean is 96.7 (SD 5.8). S1 and S3 picked the most positive answer on all 10 items, and S2 only moved off it on three: they were neutral (3) on wanting to use the site frequently, and gave a 4 on easy to use and well integrated. Every score is above the 86 MacKenzie (2024, Ch. 5) calls "excellent."

I don't think 96.7 means the site is close to perfect. Two of the three scores are 100, which is as high as the scale goes, so it can't show the difference between "great" and "fine." All three participants also knew I built it, which I talk about under Limitations.

### Compared to Phase 1

| Measure | Phase 1 (ForeUp, P1 and P2) | Phase 3 (new site, S1-S3) |
| --- | --- | --- |
| Finding a time: success | 6 of 6 marked success, but P1 decided there were no 18 hole times when there were | 3 of 3 |
| Finding a time: errors | 2 wrong class errors in 6 attempts | 0 in 3 attempts |
| Finding a time: SEQ | 5.7 | 6.7 |
| Cancellation: success | 0 of 2 | 3 of 3 |
| Cancellation: SEQ | 3.5 | 7.0 |
| SUS | Not measured | 96.7 |

Cancellation is the biggest change. In Phase 1 neither participant noticed the two courses had different rules, and both rated it hard. This time all three said they'd get their money back, and S2 said the exact amount, $104.00. Nobody picked the Davis Park tee time that only gives a rain check. Time on task isn't compared, for the reasons in the Lab 05 protocol.

### What I Saw

#### S2 and S3 Didn't Use the Time Filters

The task said "after 1 PM," and the Midday filter (11 AM to 2 PM) would have cut Saturday down to a few times. On a laptop the filters are always open in the left column, S1 used them and finished T1 in 33 s. S2 and S3 scrolled the whole list instead. S3 said the laptop's trackpad was slow while doing it. When I showed them the filters after the session, S2 said "that would've saved me a bunch of time," and S3 said "that would've been nice to know earlier. Then I wouldn't have to use the trackpad."

They still finished, so it didn't cost them the task. The filters are there for exactly this kind of search, though, and two of the three didn't notice them. My guess is the list looks like the main thing on the page, so they went straight to it. Next I'd test putting the time of day chips right above the list, where people are already looking.

#### Front or Back Nine

S2's 135 s on T1 was mostly one stop. They forgot whether to pick the front or back nine and asked me. I didn't answer, only told them to keep talking, and they scrolled down and figured it out.

#### Finding the Tee Time to Cancel

At the start of T2, S1 paused for 3 s, S3 for 7 s, and S2 for 12 s before going to My tee times. S2 also leaned toward the screen while looking. S2's and S3's pauses are both over the 5 s hesitation threshold, but they said they were reading around the page first, not lost. T2 starts on Find a tee time, so there was a lot to read before they went looking. S2 read nearly everything before acting on T2, which may be why they were the one who said the exact refund amount.

I don't count the reading as a problem, since the message is there so people know the booking rules. It does mean those two T2 times include reading time, and the pause isn't proof that My tee times is hard to find. Everyone found it without help.

### Limitations

Three participants is too few for statistics, so this describes what happened and doesn't prove the site is better than ForeUp. The SUS also isn't comparable across studies (Brooke, 1996), and Phase 1 had no SUS to compare against anyway.

All three knew me. Two are classmates and one is a family member, so they may have rated the site higher to be nice. S1 and S3 gave every item the best answer, which I flagged in Lab 05 as a sign to watch for. They did flip their answers on the negative items, so they read the questions, but I can't rule out that knowing me pushed the scores up. Someone else moderating would help, and so would testing with golfers I don't know.

Everyone tested on a laptop, so none of this says how the site works on a phone. None of them used a screen reader or a keyboard only either.

### References

Brooke, J. (1996). SUS: A "quick and dirty" usability scale. In P. W. Jordan, B. Thomas, B. A. Weerdmeester, & I. L. McClelland (Eds.), *Usability evaluation in industry* (pp. 189-194). Taylor & Francis.

MacKenzie, I. S. (2024). *Human-computer interaction: An empirical research perspective* (2nd ed.). Morgan Kaufmann. https://doi.org/10.1016/C2022-0-02755-0
