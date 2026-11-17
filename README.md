## CS 3650 Human-Computer Interaction - Research Repository

Luke Peterson, Weber State University, Fall 2026

This repo is the documentation trail for my CS 3650 research project. It has my research protocol, raw field notes, audit evidence, and the reports I build from them. I try to commit raw notes the day I take them. The Phase 1 sessions were on October 9, 2026, and everything was committed the next day.

### Layout

| Folder | What's in it |
| --- | --- |
| [`reference/`](reference/) | Study sheets on the methods and standards I'm auditing against |
| [`phase-1/`](phase-1/) | Phase 1: Contextual Research & Diagnostic Usability Audit (due Oct 9, 2026) |
| [`experiment_design/`](experiment_design/) | Lab 04: Experiment Design & Variable Formulation Plan (due Nov 6, 2026) |
| [`IA_Mapping/`](IA_Mapping/) | Phase 2: Information Design & IA Mapping (due Nov 6, 2026) |
| [`empirical_usability/`](empirical_usability/) | Lab 05: Usability Test Protocol & SUS Questionnaire |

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
