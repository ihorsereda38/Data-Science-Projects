# 16. Interactive Dashboard — EEG Quality and BCI Performance Monitor

**Tier:** Intermediate (16/50) · BCI rewrite | **Estimated time:** 8 hours | **Prerequisites:** [15. Neural Dataset Construction](../15_neural-dataset-construction-bids/15_neural-dataset-construction-bids.md), [B04. Motor-Imagery BCI](../B04_motor-imagery-bci-csp/B04_motor-imagery-bci-csp.md)

*Rewritten from the original "Interactive Dashboard & Data Storytelling — Business KPI Dashboard" project. The product skills are kept (defining audience and KPIs, information architecture, filters, drill-down, performance optimization, user testing), now for the two audiences every BCI lab has: the person running a recording, and the researcher comparing decoders.*

## Objective
Build a multi-page interactive dashboard as the final deliverable (not a notebook) on top of your BIDS dataset and quality reports (project 15) and your decoder results (projects 09, B04, B05). An **operator view** shows signal quality, and a "replay" mode streams a stored recording in pseudo-real time with live PSD and causal band-power features. A **researcher view** compares decoders across subjects, sessions and evaluation regimes with the right statistics.

## Why this matters
In a real BCI session, a bad electrode noticed after an hour means an hour of lost data. Operators need a glanceable quality view while recording. Researchers need to see at a glance which decoder works for whom, and under which evaluation regime. Both are information-design problems: too much on screen and nobody sees the important thing. The replay mode is also your first step toward real-time systems (projects 45 and B09): data arrives in chunks, filters must be causal, and the display must keep up.

## The dataset
- Your BIDS dataset and quality-summary table from project 15.
- Your result tables from projects 09, B04 and B05 (per subject, decoder and regime). Bring them into one tidy results table first.

## Suggested tools
`Plotly Dash` or `Streamlit` (pick one), `plotly`, `pandas`, `mne`/`mne-bids` (loading), `scipy.signal` (`sosfilt` with saved filter state for chunked causal filtering), optionally SQLite as a backing store.

## Milestones
1. **Audiences and KPIs**: write a one-paragraph brief for each of the two audiences ("operator during a recording", "researcher comparing decoders") and choose 4–6 KPIs each. Examples: channels flagged bad, line-noise ratio, rejected-epoch fraction; within- vs. cross-session accuracy, share of subjects above chance, ITR. Resist showing everything.
2. **Information architecture**: wireframe the pages before coding: operator overview, channel drill-down, researcher overview, subject drill-down.
3. **Operator overview**: a channel quality map (topography or grid colored by status), the KPI cards, and per-run quality, all driven by the project 15 summary table, with filters for subject and run.
4. **Channel drill-down**: select a channel and see its PSD, raw trace window and quality metrics over time.
5. **Replay mode**: stream a stored recording in chunks (e.g. 100 ms) at real-time speed. Show a rolling raw trace, a live PSD and the causal mu/beta band power at C3/C4, using a stateful causal filter (keep the filter state between chunks, as in B01). Measure and display the processing latency per chunk.
6. **Researcher view**: accuracy per subject × decoder × regime with chance-level lines, the subject-level comparison from project 09 (paired, across subjects), and an ITR view. A filter for dataset, regime and decoder updates every chart.
7. **Performance pass**: profile callback/rerun latency, then cache or pre-aggregate. For the replay, make sure processing per chunk stays well under the chunk duration. Measure before and after.
8. **User test**: have someone unfamiliar with the project use the operator view for 5 minutes with a "find the bad channel" task. Note where they got stuck, and make at least one documented change.

## Deliverables
- A running, locally hosted multi-page dashboard.
- A one-page brief with the two audiences and their KPIs, and the wireframes.
- The replay mode with a latency measurement.
- A short "design decisions" note (chart types, colors, layout).
- User-test notes and the resulting change.

## Skills & concepts covered
- Audience-driven KPI selection and information architecture
- Interactive dashboards (Dash or Streamlit), global filters, drill-down
- Visualizing EEG quality (topographic status maps, PSDs) and decoder results with chance levels
- Chunked, stateful, causal signal processing; latency measurement
- Performance optimization (caching, pre-aggregation)
- Usability testing

## Time budget
- Audiences, KPIs, wireframes: 1 hr
- Operator overview and channel drill-down: 2 hr
- Replay mode with causal filtering and latency: 2 hr
- Researcher view: 1.5 hr
- Performance pass and user test: 1.5 hr

## Evaluation checklist
- [ ] Both audiences have a documented, deliberately limited KPI set
- [ ] Global filters update multiple charts; drill-down pages exist for channels and subjects
- [ ] Replay uses causal, stateful filtering (no `filtfilt`), and its latency per chunk is measured and shown
- [ ] Decoder results show chance levels and keep evaluation regimes separate
- [ ] At least one performance optimization is implemented and its effect measured
- [ ] Real user-test feedback led to at least one documented change

## Common pitfalls
- A "kitchen sink" dashboard with every metric from projects 09–15.
- Filtering each chunk independently (restarting the filter every chunk), which creates edge artifacts at every chunk boundary.
- Using zero-phase filtering in the replay, which is impossible in real time.
- Mixing within-session and cross-session accuracies in one chart without labeling.
- Colors that change meaning between pages (e.g. red = bad channel on one page, red = decoder A on another).

## Stretch goals
- Read the replay stream through Lab Streaming Layer (`pylsl`) instead of from file, so the dashboard works unchanged with a live device later (projects 45 and B09).
- Add an automatic alert when a channel's line-noise ratio crosses a threshold during replay.
- Add a "decoder output" lane in replay: apply a trained CSP+LDA from B04 on sliding windows and show its running prediction against the true cue.

## Further reading / concepts to research
- Tufte, *The Visual Display of Quantitative Information*: data-ink and chart choice
- Few, *Information Dashboard Design*: dashboards meant to be read at a glance
- Kothe et al. / the Lab Streaming Layer documentation: time-synchronized streaming of physiological data
- The Dash or Streamlit documentation on caching and callbacks
