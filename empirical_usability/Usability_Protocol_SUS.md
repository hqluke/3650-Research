# Lab 05: Usability Test Protocol & SUS Questionnaire

**Summative Testing Plan for the Davis County Golf Booking Prototype**

Luke Peterson · CS 3650 Human-Computer Interaction · Weber State University · November 2026

Research repository: [github.com/hqluke/3650-Research](https://github.com/hqluke/3650-Research)

Live SUS survey: [Golf Booking Website Survey (Google Form)](https://docs.google.com/forms/d/e/1FAIpQLScvKoJNQCujluzMxVsDEf4JAHYVSI4G3MlmmaX5yY-LnaYYQw/viewform)

> [!summary] Summary
> This is the script, data sheet, and survey I'll use for the Phase 3 summative test of my new booking site. The site is built from the Phase 2 wireframes: one page for both Davis Park and Valley View, no booking class, and cancellation rules shown on the cancel screen. Each participant does two tasks while thinking out loud, rates each task, and fills out the 10-item SUS at the end.
>
> - Task 1 is booking the earliest time at either course, and Task 2 is cancelling a tee time and saying what you get back. They're the two Phase 2 flows, and they line up with Phase 1 tasks T1-T2 and T5.
> - Time and errors get scored afterward from the screen recording, not live, so my reactions in the room can't change them.
> - Phase 1 didn't use the SUS, so Phase 3 compares task success, errors, and ease ratings to Phase 1, and compares the SUS score to published benchmarks.

## 1. Study Scope

### 1.1 System and Tasks

The system is my Phase 3 prototype of the Phase 2 design. Phase 1 found two flows that broke on ForeUp. People couldn't find an 18 hole time because of the booking class (H-01), and neither participant noticed the two courses have different cancellation rules (H-05). Phase 2 turned those into two flows, so those are the two tasks.

| Task | Phase 2 flow | Phase 1 task it matches | Done when |
| --- | --- | --- | --- |
| T1. Book the earliest time at either course | Flow 1 (find and book) | T1 Group and T2 Compare | The confirmation screen shows the right course, day, time, holes, and players |
| T2. Cancel and say what you get back | Flow 2 (cancel) | T5 Cancellation | The cancelled screen is showing and they've said the right amount and whether it's money back or a rain check |

The tasks don't depend on each other. T2 cancels a tee time that's already on the test account, not the one from T1, so failing T1 doesn't break T2. I pin the prototype's clock with `?now=` so the right answers are the same for everyone, and I check them on the prototype right before each session.

### 1.2 Participant Screener

I'm looking for 3-5 people who are 18 or older and golf at least once a year or plan to. P1 and P2 from Phase 1 are out, since I explained ForeUp's rules to them after their sessions. The questions describe what people do instead of asking them to rate themselves, because "How good are you with computers?" invites people to say what sounds good. Age is open-ended because MacKenzie (2024, Ch. 5) points out that an exact age is better data than a range.

| # | Question | Answers |
| --- | --- | --- |
| 1 | How old are you? | Open number |
| 2 | In the past year, how have you usually gotten a tee time? | Someone else books it · I call or walk in · I book online · I haven't golfed in the past year · Other |
| 3 | How often do you book or buy things online, like tickets, appointments, or shopping? | Never · A few times a year · About once a month · Weekly or more |
| 4 | Do you use anything to help you see, hear, or use a computer or phone? Pick all that apply. | Screen reader · Zoom or magnifier · Bigger text or high contrast settings · Voice control · Keyboard instead of a mouse · Captions · Something else · None · Prefer not to say |
| 5 | Have you ever booked a tee time on Davis Park's or Valley View's website? | Yes · No · Not sure |

Question 3 is the tech literacy filter, and question 5 is the same experience split I used in Lab 04. From the people who qualify, I'll pick a spread instead of the first five who answer: at least one person 50 or older, at least one who books online a few times a year or less, at least one who's used ForeUp at these courses, and at least one person who uses assistive technology if I can find them. If I can't get someone in a group, Phase 3 will say so instead of acting like the sample covers it.

## 2. Moderator Script & Consent

### 2.1 Before Each Session

- Open the prototype in a fresh Chrome guest window on my laptop at 1920 x 1080 with a mouse, using the pinned `?now=` link. Anyone who uses assistive technology can use their own device and setup instead, and I write that down in the `Device` column.
- Reset the test account so the tee time for T2 is back.
- Check both answer keys on the prototype and write them on the logging sheet.
- Start the screen and voice recording.
- Have the two task cards, the hint card, and the participant code ready.

### 2.2 Briefing Script

Khalid et al. (2025) name consent, confidentiality, and risk of harm as the three things a study has to cover. I read this word for word to everyone.

> Thanks for helping me out. This is for my HCI class at Weber State. I'm testing a golf booking website I built, and I want to find what's confusing about it so I can fix it.
>
> **I'm testing the website, not you.** Nothing today measures how smart you are or how good you are with computers. If something is hard to find, that's a problem with my design, and finding those problems is the whole point.
>
> **You don't have to do this, and you can stop at any time.** If you want a break, or want to quit partway through, just say so. Nothing happens if you do, and I'll delete anything I've recorded of you.
>
> I'd like to record the screen and your voice so I don't have to write everything down. It doesn't record your face. The recording stays on my laptop, in a folder that isn't backed up or uploaded anywhere, and it's named with a code like "S3" instead of your name. Once I've written down the times and quotes I need, I delete it, and no later than December 11. My notes and everything I turn in only use the code. Your name is only on the sign-up list, which I'll throw away at the end of the semester.
>
> It's a practice site, so nothing you do will charge you or book a real tee time. It'll take about 20 minutes. Do you have any questions? Is it okay if I start recording?

If they say no to recording, I take notes only and write that on the logging sheet.

### 2.3 Think-Aloud Instructions

> While you go, please keep talking out loud. Say what you're looking for, what you expect to happen when you click something, and anything that confuses or surprises you. There's no wrong thing to say.
>
> I'm going to stay pretty quiet. That isn't me being rude. It's so I don't steer you toward anything. If you go quiet for a while, I'll just say "keep talking." If you ask me how something works, I'll save the question for the end, because I want to see what you'd do if I wasn't here.
>
> Let's practice for a minute first. Can you look up tomorrow's weather on this laptop and talk while you do it?

The weather warm-up isn't timed or scored. It gets people used to talking before the clock matters. During the tasks I follow these rules:

| Rule | Why |
| --- | --- |
| During a task, the only thing I say is "Keep talking," after about 15 seconds of silence | Any other prompt adds time and can hint at where to look |
| "What were you looking for?" and "What did you expect to happen?" wait until the task is over | Same reason. They're for the debrief |
| If they ask me a question, I say "What would you do if I wasn't here?" | Answering gives away the design |
| I sit to their right and a little behind them, and don't point at the screen or touch the mouse | My face and hands stay out of their view |
| No "mm-hm," nodding, "good," sighing, or leaning in | These tell people they're close or that something went wrong |
| I write a note at least every 30 seconds, whether or not something happened | So me picking up the pen doesn't signal that they made a mistake |
| After every task I say the same thing: "Thanks, that one's done" | So they can't tell from me whether they got it right |
| Hints only after 180 seconds or if they say they'd give up, and only the one written for that task | So every participant gets the same help at the same point |

### 2.4 Task Cards

I read each task out loud and hand it over on a card so nobody has to remember it. The timer starts when I finish reading. The wording stays away from the words on the site's buttons and menus, so people have to find things the way they would at home instead of matching my words to a label. The first table lists each label next to the words the card uses for the same idea, so anyone checking the cards can see none of the labels slipped in.

> **Task 1.** You and a friend want to play 18 holes this Saturday afternoon. You don't care which course, you just want the earliest spot after 1 PM. Get it locked in for the two of you. It's a practice site, so you won't be charged.

> **Task 2.** You already have a round set up for later this week, but something came up and you can't make it. Back out of it, then tell me what you get back for the money you paid.

| Label on the site | What the card says |
| --- | --- |
| Book a tee time, Find a tee time | Get a spot, get it locked in |
| My tee times, Upcoming | A round you already have set up |
| Cancel, Cancel and get ... | Back out of it |
| Rain check, refund | What you get back for the money you paid |
| Davis Park, Valley View | Either course |

| Task | Hint card (after 180 s, or if they'd give up) |
| --- | --- |
| T1 | "The choices above the list change which times show up." |
| T2 | "Anything you've already set up is in the menu at the top of the page." |

### 2.5 After Each Task, and After Both

After each task I ask the Single Ease Question out loud and write the answer down: "Overall, how easy or difficult was this task to complete? 1 is very difficult and 7 is very easy." Phase 1 asked almost the same question on the same 1-7 scale, so the numbers can be compared.

After both tasks, I type their code into the first question of the SUS form, hand them the laptop, and step away while they fill it out. Then I ask four debrief questions:

1. Which part took the most effort? Walk me through it.
2. When you got to the end of Task 2, how did you know what you'd get back?
3. Was there anything you expected the site to do that it didn't?
4. Is there anything you wanted to ask during the tasks?

## 3. Performance Metrics & Logging Sheet

### 3.1 Logging Sheet

The sheet is [`usability_logging_sheet.csv`](usability_logging_sheet.csv), one row per participant per task (S1-S5 by T1 and T2). I fill in the qualitative columns live and the time and error columns afterward from the recording.

| Column | What it holds | How it's measured |
| --- | --- | --- |
| `Participant_ID` | S1-S5 | Code given at sign-up. "S" is for summative, so they don't get mixed up with Phase 1's P1 and P2 |
| `Session_Date`, `Session_Start` | Date and start time | From my watch |
| `Device`, `Assistive_Tech` | My laptop or their own device, and any assistive technology used | Written at the start |
| `Task_ID` | T1 or T2 | |
| `Answer_Key` | Course, time, and amount for that session | Checked on the prototype right before the session |
| `Participant_Answer` | What they picked or said | From the recording |
| `Task_Time_sec` | Seconds from when I finish reading the task to their last action | Recording timestamps. The last action is the confirmation screen loading (T1) or them saying the amount with the cancelled screen up (T2). Giving up or hitting 300 s ends the task |
| `Task_Success_Level` | 1, 0.5, or 0 | 1 = matches the key with no hint. 0.5 = matches the key after the hint. 0 = wrong answer, gave up, or 300 s |
| `Hint_Given`, `Hint_Time_sec` | 0 or 1, and when | Hints only follow the rule in Section 2.3 |
| `Error_Count` | Number of discrete errors | Counted from the recording using the rules below |
| `Error_Notes` | Timestamp and type of each error | |
| `SEQ_Rating` | 1-7 | The question in Section 2.5 |
| `Facial_Expression` | Frowning, squinting, smiling, raised eyebrows | Live, with the recording time |
| `Verbalized_Friction` | Exact quotes about confusion or annoyance | Live, checked against the recording |
| `Physical_Hesitation` | Pauses over 5 seconds, the cursor circling, hovering without clicking | Live, timed from the recording |
| `Posture_Adjustment` | Leaning in, pulling back, rubbing eyes, moving the laptop | Live |
| `Notes` | Anything else | |

One error is one discrete event, counted from the recording:

| Error type | Counts when |
| --- | --- |
| Navigational misstep | They open a page or panel that isn't on the path to the answer, then back out |
| Dead click | They click something that isn't interactive, or a control that does nothing. Repeat clicks on the same thing within 2 seconds count once |
| Input error | They pick the wrong day, course, holes, or number of players, or cause a validation message |

### 3.2 How Phase 3 Will Compare to Phase 1

Phase 1 didn't use the SUS, so there's no ForeUp SUS score to compare against. Phase 3 compares the measures both phases share, and compares the SUS score to the verbal tags MacKenzie (2024, Ch. 5) gives, where about 71 is "good" and 86 is "excellent."

| Measure | Phase 1 baseline (ForeUp, P1 and P2) | Phase 3 source |
| --- | --- | --- |
| Finding a time: success | 6 of 6 marked success on T1-T3, but P1 decided there were no 18 hole times on T3 when there were | T1 `Task_Success_Level` |
| Finding a time: errors | 2 wrong class errors in 6 attempts | T1 `Error_Count` |
| Finding a time: ease | Mean SEQ 5.7 (P1: 6, 6, 6; P2: 7, 4, 5) | T1 `SEQ_Rating` |
| Cancellation: success | 0 of 2. Neither noticed the courses' rules differ | T2 `Task_Success_Level` |
| Cancellation: ease | Mean SEQ 3.5 (P1: 4, P2: 3) | T2 `SEQ_Rating` |
| Overall usability | No SUS | SUS score, against the 71 and 86 tags |

Time on task isn't in the table. I timed Phase 1 with my watch and had to estimate P2's times, and the tasks weren't the same, so comparing seconds would be made up. Phase 1 was also two people on their own devices, so this comparison describes what changed. It doesn't prove anything statistically.

## 4. SUS Survey Instrument

### 4.1 Items

The survey uses Brooke's (1996) 10 items word for word, with "system" changed to "website." MacKenzie (2024, Ch. 5) says that kind of swap is fine when it fits what you're testing. I'm not writing my own items, because once the wording changes it's no longer the validated scale, and the score can't be compared to the benchmarks.

| # | Item | Wording |
| --- | --- | --- |
| 1 | I think that I would like to use this website frequently. | Positive |
| 2 | I found the website unnecessarily complex. | Negative |
| 3 | I thought the website was easy to use. | Positive |
| 4 | I think that I would need the support of a technical person to be able to use this website. | Negative |
| 5 | I found the various functions in this website were well integrated. | Positive |
| 6 | I thought there was too much inconsistency in this website. | Negative |
| 7 | I would imagine that most people would learn to use this website very quickly. | Positive |
| 8 | I found the website very cumbersome to use. | Negative |
| 9 | I felt very confident using the website. | Positive |
| 10 | I needed to learn a lot of things before I could get going with this website. | Negative |

### 4.2 How the Form Is Built

It's a Google Form. The first question is a required short answer for the participant code, which I type in. Then each SUS item is its own required multiple choice question with five options, always in this order: "1 - Strongly disagree," "2 - Disagree," "3 - Neither agree nor disagree," "4 - Agree," "5 - Strongly agree." Option shuffling is off, and the form doesn't collect emails or need a Google sign-in.

I used separate questions instead of a multiple choice grid. Every option then has its full words read out by a screen reader instead of just a number, and each question is its own radio group that the arrow keys move through. Responses export to a Google Sheet, and the code column links each one to the logging sheet.

### 4.3 Scoring

Each answer turns into a contribution from 0 to 4, where 4 is always the good end:

| Items | Contribution |
| --- | --- |
| Odd (1, 3, 5, 7, 9), positive wording | Rating - 1 |
| Even (2, 4, 6, 8, 10), negative wording | 5 - Rating |

SUS = (sum of the 10 contributions) x 2.5, which gives a score from 0 to 100. It's not a percentage, so a 60 doesn't mean 60% of anything.

| Item | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Rating | 4 | 2 | 4 | 1 | 4 | 2 | 5 | 2 | 4 | 2 |
| Contribution | 3 | 3 | 3 | 4 | 3 | 3 | 4 | 3 | 3 | 3 |

For this example the contributions add up to 32, and 32 x 2.5 = 80. I score each participant first and then average the scores, instead of averaging each item first. Before scoring, I check each response for straight answers (the same number on all 10 items). Because the wording flips, all 5s means the person agreed that the site is easy and also that it's cumbersome, so I flag those responses in Phase 3 rather than quietly dropping them.

## 5. Survey Accessibility Audit

I checked the live form on November 16, 2026 with Lighthouse 12.6 (which runs axe), Chrome's accessibility tree, and the keyboard alone. The results below are from the second run, and the evidence is in [`audit/`](audit/).

| Check | WCAG | Result |
| --- | --- | --- |
| Every input has a programmatic label | 1.3.1, 4.1.2 | Pass, with a catch |
| Radio groups work with the arrow keys and show a visible focus ring | 2.1.1, 2.4.7 | Pass, but the ring is faint |
| Rating labels have at least 4.5:1 contrast | 1.4.3 | Pass |
| A missing answer is announced with `aria-live` or `role="alert"` | 4.1.3 | Pass |

### 5.1 Labels

Each option has its full text as its accessible name ("1 - Strongly disagree"), each group of five is named by its statement through `aria-labelledby`, and the participant code box is labeled the same way. The page also has 50 `<label for>` elements whose ids match the radio ids. The catch is that Google doesn't use real radio inputs. Each option is a `<div role="radio">`, and HTML only connects a `<label>` to a real form control, so the name a screen reader reads comes from ARIA, not the label. That still meets 1.3.1 and 4.1.2, but it doesn't meet the lab's `<label for>` check the way it's written.

### 5.2 Keyboard and Focus

Each statement is one Tab stop. The arrow keys move through the five options and select as they go, Tab moves on to "Clear selection" and then the next statement, and Submit is reachable at the end. The focus indicator is a light purple circle behind the radio at 15% opacity, which works out to 1.25:1 against the white card. Once an option is selected its ring turns solid purple at 6.19:1. WCAG 2.1 only requires focus to be visible, so it passes, but on an unselected option it's hard to see, and Google Forms doesn't let me change it.

![The first SUS statement with five radio options. Keyboard focus is on "1 - Strongly disagree," shown only by a pale lavender circle behind the empty radio button.](audit/fig-focus-ring.png)

*Figure 1. Keyboard focus on an unselected option. The pale circle is the only focus indicator, at 1.25:1 against the card.*

### 5.3 Contrast

The statements and options are #1F1F1F on white (16.48:1), "Clear selection" is #5F6368 (6.05:1), and the red error and required text is #DB372D (4.57:1, just over). Lighthouse flagged the word "Forms" in the Google logo at the bottom, at 4.09:1 on my lavender background. None of the background colors Google offers would get it to 4.5:1, but 1.4.3 exempts text that's part of a logo, so it isn't a failure. Lighthouse's other flag was the headings jumping from level 1 to level 3, which is Google's markup and not a 2.1 AA criterion. The page scored 95.

### 5.4 Missing Answers

Submitting with blanks doesn't send anything. The first unanswered question, which is the participant code box when the form is empty, gets a red border and "This is a required question" inside a `role="alert"` element that's linked to the group with `aria-describedby`, and focus moves to it. It only flags one question at a time, so someone who skipped three statements would hit the error three times. That's slower, but each message is announced right where the person needs to fix it.

![The participant code question with a red border, a red underline on the empty text box, and a red error icon followed by "This is a required question."](audit/fig-required-error.png)

*Figure 2. The error after submitting a blank form. The message sits in a `role="alert"` element linked to the question.*

## 6. Post-Mortem Reflection

### 6.1 Why does the System Usability Scale (SUS) deliberately alternate between positive and negative phrasing across its 10 items, and what cognitive response bias does this structure safeguard against during user testing?

The flip is there so people have to read each item instead of getting into a rhythm. It protects against acquiescence bias, which is the habit of agreeing with whatever a survey says, and against straight-lining, where someone picks the same answer all the way down. If all ten items were positive, a person who just wanted to be nice could circle 5 ten times and give the site a 100. With the flip, the same 5s land on "unnecessarily complex" and "very cumbersome" too, and the score comes out at 50. MacKenzie (2024, Ch. 5) says items should be "consistently constructed or the scoring adjusted as needed." The SUS takes the second option, and that's what the odd and even rules are for.

The trade-off is that the flip can trip up people who are trying. Someone reading fast can expect another positive item, skim past "very cumbersome," and answer the opposite of what they mean. One misread item moves that person's score by up to 10 points, and with only five people that's 2 points on the average, which matters if the score lands near 71. I can't fix a misread afterward without guessing, so the form puts the full words on every option, and I'll flag straight-line responses in Phase 3 instead of just averaging them in.

### 6.2 Describe how a moderator's subtle verbal cues or body language during a Think-Aloud session can inadvertently corrupt time-on-task and error-count data. How does your protocol script prevent this experimental bias?

Becker (2020, Ch. 5) says that "if human beings are aware they are being watched, they will modify their behavior." In a think-aloud, the person watching is also the one they're talking to, so they read me for clues. If I say "mm-hm" when the cursor gets near the right button, they click sooner and the site gets credit for a faster time and fewer errors. If I go quiet or shift in my seat after a wrong click, they back out of a path they might have kept going down, and that error never happens. It can also go the other way and make them self-conscious, so they slow down and second-guess things they'd normally just click. In Phase 1, P1 turned to me and asked "Does this course have any 18 hole times?" Answering would have turned a failed task into a success.

The script handles this with fixed rules instead of me trying to act natural. I only say "keep talking," I sit out of view, I take notes on a schedule, everyone gets the same line after every task, and hints come from a card at a set time. Most important, time and errors are scored afterward from the recording against written definitions, so my reactions in the room can't change a number. What the rules can't fix is that I built the site and want it to win. The fix for that is someone else moderating, but nobody else in my life knows the protocol, so for now I'm relying on the script.

## 7. Documentation Links

[`usability_logging_sheet.csv`](usability_logging_sheet.csv) is the blank data sheet. The Phase 1 numbers in Section 3.2 come from [`../phase-1/field-notes/`](../phase-1/field-notes/), and the two flows are in [`../IA_Mapping/diagrams/`](../IA_Mapping/diagrams/).

## 8. GenAI Documentation

I used Claude to run the accessibility audit of Google forms with lighthouse and create the PDF. I verified the lighthouse report.

## 9. References

Becker, C. R. (2020). *Learn human-computer interaction: Solve human problems and focus on rapid prototyping and validating solutions through user testing*. Packt Publishing.

Brooke, J. (1996). SUS: A "quick and dirty" usability scale. In P. W. Jordan, B. Thomas, B. A. Weerdmeester, & I. L. McClelland (Eds.), *Usability evaluation in industry* (pp. 189-194). Taylor & Francis.

Khalid, M., Fernández Castillo, G., & Salas, E. (2025). Applying the science of social and organizational psychology to HCI. In C. Stephanidis & G. Salvendy (Eds.), *Foundations and fundamentals in human-computer interaction*. CRC Press. https://doi.org/10.1201/9781003495109-9

Kirkpatrick, A., O Connor, J., Campbell, A., & Cooper, M. (Eds.). (2018). *Web content accessibility guidelines (WCAG) 2.1*. World Wide Web Consortium. https://www.w3.org/TR/WCAG21/

MacKenzie, I. S. (2024). *Human-computer interaction: An empirical research perspective* (2nd ed.). Morgan Kaufmann. https://doi.org/10.1016/C2022-0-02755-0
