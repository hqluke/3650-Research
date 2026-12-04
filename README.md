## CS 3650 Human-Computer Interaction - Research Repository

Luke Peterson, Weber State University, Fall 2026

**Live Phase 3 prototype: https://hqluke.github.io/3650-Research/phase-3/phase3_prototype/**

**Phase 3 Verification Report: [`phase-3/Phase3_Verification_Report.pdf`](phase-3/Phase3_Verification_Report.pdf)**

For a test session, open it with the pinned clock instead: [`?now=2026-12-10T09:30&reset`](https://hqluke.github.io/3650-Research/phase-3/phase3_prototype/?now=2026-12-10T09:30&reset), which also clears anything left from the last session. Add `&controls` to show the hidden controls that make the next payment or cancellation fail, for checking the error states. The source is in [`phase-3/phase3_prototype/`](phase-3/phase3_prototype/).

This repo is the documentation trail for my CS 3650 research project. It has my research protocol, raw field notes, audit evidence, and the reports I build from them. I try to commit raw notes the day I take them. The Phase 1 sessions were on October 9, 2026, and everything was committed the next day.

### Layout

| Folder | What's in it |
| --- | --- |
| [`reference/`](reference/) | Study sheets on the methods and standards I'm auditing against |
| [`phase-1/`](phase-1/) | Phase 1: Contextual Research & Diagnostic Usability Audit (due Oct 9, 2026) |
| [`experiment_design/`](experiment_design/) | Lab 04: Experiment Design & Variable Formulation Plan (due Nov 6, 2026) |
| [`IA_Mapping/`](IA_Mapping/) | Phase 2: Information Design & IA Mapping (due Nov 6, 2026) |
| [`empirical_usability/`](empirical_usability/) | Lab 05: Usability Test Protocol & SUS Questionnaire |
| [`phase-3/`](phase-3/) | Phase 3: the high-fidelity prototype, Verification Report, design system, accessibility audit, and summative test data (due Dec 4, 2026) |

The research project's three phases map to these folders: Phase 1 is [`phase-1/`](phase-1/), Phase 2 is [`IA_Mapping/`](IA_Mapping/), and Phase 3 is [`phase-3/`](phase-3/).

Inside `phase-1/`:

| Path | What's in it |
| --- | --- |
| [`problem-statement.md`](phase-1/problem-statement.md) | The system I picked, who uses it, their core tasks, and why the friction matters |
| [`research-protocol.md`](phase-1/research-protocol.md) | My interview and observation script |
| [`field-notes/`](phase-1/field-notes/) | Raw notes, one file per session, not cleaned up. Participants are only called P1 and P2 so they stay anonymous |
| [`synthesis.md`](phase-1/synthesis.md) | Pain points, quotes, mental model mismatches, and breakdowns |
| [`heuristic-evaluation.md`](phase-1/heuristic-evaluation.md) | Nielsen's 10 heuristics audit with severity ratings |
| [`accessibility-audit.md`](phase-1/accessibility-audit.md) | WCAG 2.1 AA audit |
| [`post-mortem.md`](phase-1/post-mortem.md) | The two post-mortem reflection answers |
| [`screenshots/`](phase-1/screenshots/) | Raw and annotated screenshots. Each finding names the screenshots that back it up |
| [`Phase1_Usability_Audit.md`](phase-1/Phase1_Usability_Audit.md) | Source for the report |
| [`Phase1_Usability_Audit.pdf`](phase-1/Phase1_Usability_Audit.pdf) | The report I submit, built from the markdown with `build_pdf.py` |
| [`build_pdf.py`](phase-1/build_pdf.py) | Builds the accessible (PDF/UA-1) PDF. Needs `pip install markdown pikepdf` and Chrome |

Inside `experiment_design/`:

| Path | What's in it |
| --- | --- |
| [`Lab04_Experiment_Plan.md`](experiment_design/Lab04_Experiment_Plan.md) | Source for the plan. A between-subjects study comparing ForeUp to my Case Study 02 prototype |
| [`Lab04_Experiment_Plan.pdf`](experiment_design/Lab04_Experiment_Plan.pdf) | The plan I submit, built from the markdown with `build_pdf.py` |
| [`data_dictionary.csv`](experiment_design/data_dictionary.csv) | Every variable in the study, its type, allowed values, and how it's measured |
| [`session_sheet.csv`](experiment_design/session_sheet.csv) | Blank data collection sheet, one row per participant per task |
| [`build_pdf.py`](experiment_design/build_pdf.py) | Same accessible PDF build as Phase 1. Needs `pip install markdown pikepdf` and Chrome |

Inside `IA_Mapping/`:

| Path | What's in it |
| --- | --- |
| [`card-sort/protocol.md`](IA_Mapping/card-sort/protocol.md) | How I ran the open card sort in Trello, and the 18 cards |
| [`card-sort/raw/`](IA_Mapping/card-sort/raw/) | Board screenshots for C1-C3 (the raw data, since the Trello export failed), session notes, and `card_sort_raw.csv` transcribed from them |
| [`card-sort/similarity.py`](IA_Mapping/card-sort/similarity.py) | Builds `similarity_matrix.csv`, `.svg`, and `.png` from the raw CSV |
| [`diagrams/`](IA_Mapping/diagrams/) | Sitemap and the booking and cancel flows as Mermaid source, with SVG and PNG exports |
| [`wireframes/`](IA_Mapping/wireframes/) | Nine grayscale HTML wireframes. Add `?annotate` to the URL to draw landmarks, live regions, ARIA states, and Tab order |
| [`wireframes/exports/`](IA_Mapping/wireframes/exports/) | Desktop, phone, and annotated screenshots, made with `capture.sh` |
| [`Phase2_IA_Blueprint.md`](IA_Mapping/Phase2_IA_Blueprint.md) | Source for the report |
| [`Phase2_IA_Blueprint.pdf`](IA_Mapping/Phase2_IA_Blueprint.pdf) | The report I submit, built from the markdown with `build_pdf.py` |
| [`build_pdf.py`](IA_Mapping/build_pdf.py) | Same accessible PDF build as Phase 1. Needs `pip install markdown pikepdf` and Chrome |

Inside `empirical_usability/`:

| Path | What's in it |
| --- | --- |
| [`Usability_Protocol_SUS.md`](empirical_usability/Usability_Protocol_SUS.md) | Source for the Phase 3 test protocol: tasks, screener, moderator script, metrics, the SUS and how it's scored, and the survey accessibility audit |
| [`usability_logging_sheet.csv`](empirical_usability/usability_logging_sheet.csv) | Blank observation sheet, one row per participant per task |
| [`audit/`](empirical_usability/audit/) | Evidence for the survey accessibility audit: screenshots of the form's default, focus, and error states, and the Lighthouse report |
| [`Usability_Protocol_SUS.pdf`](empirical_usability/Usability_Protocol_SUS.pdf) | The protocol I submit, built from the markdown with `build_pdf.py` |
| [`build_pdf.py`](empirical_usability/build_pdf.py) | Same accessible PDF build as Phase 1. Needs `pip install markdown pikepdf` and Chrome |

Inside `phase-3/`:

| Path | What's in it |
| --- | --- |
| [`phase3_prototype/`](phase-3/phase3_prototype/) | The prototype's source (HTML, CSS, JavaScript), served by GitHub Pages. Its files are listed below |
| [`design-system.md`](phase-3/design-system.md) | Color tokens with measured contrast, the type scale, the spacing grid, and layout rules |
| [`testing/session_checklist.md`](phase-3/testing/session_checklist.md) | Test link, setup and reset steps, and the answer key for each session |
| [`testing/usability_logging_sheet.csv`](phase-3/testing/usability_logging_sheet.csv) | The Lab 05 logging sheet for S1-S3, filled in from the sessions on December 2 and 3 |
| [`testing/sus_responses.csv`](phase-3/testing/sus_responses.csv), [`testing/score_sus.py`](phase-3/testing/score_sus.py) | The SUS form export and the script that scores it |
| [`testing/results.md`](phase-3/testing/results.md) | Scored results, the comparison to Phase 1, and what I saw in the sessions |
| [`audit/`](phase-3/audit/README.md) | WCAG 2.1 AA and W3C evidence: axe results, target sizes, live regions, Lighthouse, the keyboard and Orca checklist, screenshots, and the scripts that make them |
| [`Phase3_Verification_Report.md`](phase-3/Phase3_Verification_Report.md) | Source for the report |
| [`Phase3_Verification_Report.pdf`](phase-3/Phase3_Verification_Report.pdf) | The report I submit, built from the markdown with `build_pdf.py` |
| [`AI_Log.txt`](phase-3/AI_Log.txt) | GenAI log: my prompts, the code Claude generated, the accessibility fixes, and what I did myself |
| [`build_pdf.py`](phase-3/build_pdf.py) | Same accessible PDF build as Phase 1. Needs `pip install markdown pikepdf` and Chrome |

Inside `phase-3/phase3_prototype/`:

| Path | What's in it |
| --- | --- |
| [`index.html`](phase-3/phase3_prototype/index.html), [`book.js`](phase-3/phase3_prototype/book.js) | Flow 1: Find a time, Review and pay, Confirmed |
| [`my-tee-times.html`](phase-3/phase3_prototype/my-tee-times.html), [`trips.js`](phase-3/phase3_prototype/trips.js) | Flow 2: My tee times, Cancel, Cancelled |
| [`sign-in.html`](phase-3/phase3_prototype/sign-in.html), [`signin.js`](phase-3/phase3_prototype/signin.js) | Sign in (with the tee time held while you do), Create an account, and Forgot password. The practice password is `practice` |
| [`rules.html`](phase-3/phase3_prototype/rules.html) | Rules and policies, with both courses' cancellation rules side by side |
| [`states.html`](phase-3/phase3_prototype/states.html) | Every component frozen in each state |
| [`core.js`](phase-3/phase3_prototype/core.js) | Shared code: courses, the clock, the fake tee sheet and server, the account, tee times, the header, `?reset`, and the hidden `?controls` panel |
| [`styles.css`](phase-3/phase3_prototype/styles.css) | All styles and design tokens |

To run it locally: `python3 -m http.server 8791 --directory phase-3/phase3_prototype`, then open `http://localhost:8791/?now=2026-12-10T09:30`.
