# 15. Neural Dataset Construction — APIs, BIDS and Automated Quality Reports

**Tier:** Novice (15/50) · BCI rewrite | **Estimated time:** 8 hours | **Prerequisites:** [03. Data Cleaning](../03_data-cleaning-messy-retail-sales/03_data-cleaning-messy-retail-sales.md) (including the fixes from its evaluation), [B02. Neuroscience for BCI + MNE](../B02_neuroscience-eeg-mne-basics/B02_neuroscience-eeg-mne-basics.md), [B05. SSVEP BCI](../B05_ssvep-bci-cca/B05_ssvep-bci-cca.md)

*Rewritten from the original "Web Scraping & Dataset Construction" project. The collection skills are kept (public API, rate limiting, resumable and logged collection, data dictionary), now applied to building a catalog of public neural datasets and turning raw EEG files into a standardized, quality-checked research dataset.*

## Objective
Do the "there is no clean dataset yet" workflow the way neuroscience research does it. (1) Build a **catalog of public EEG datasets** from a public metadata API, politely and resumably. (2) Convert a raw EEG dataset into the community standard **BIDS** format and validate it. (3) Write an **automated, per-subject data-quality report** that flags bad channels, line noise and trial-count problems. (4) Publish everything with a dataset card that documents provenance, licensing and privacy.

## Why this matters
In a PhD you'll spend more time preparing data than training models, and reviewers increasingly expect data in BIDS and code that regenerates every number. Neural data is also the most sensitive personal data there is: recording headers can contain names and birth dates, and consent determines what may be shared. A reusable quality-report tool is something every lab needs and few have. Project 03's evaluation showed that logging and reproducibility were your weak spots, and this project trains exactly those on the data you'll work with for years.

## The dataset
1. **OpenNeuro's public API** (GraphQL) for dataset metadata, or MOABB's dataset classes if the API is not accessible. Build a catalog of EEG datasets: modality, number of subjects, tasks, size, license.
2. **PhysioNet EEGMMIDB** (EDF files, via `mne.datasets.eegbci`) for at least 10 subjects as the raw data to convert to BIDS.

## Suggested tools
`requests` (with polite rate limiting and a descriptive `User-Agent`), `pandas`, `mne`, `mne-bids` (`BIDSPath`, `write_raw_bids`, `read_raw_bids`, `make_report`), the BIDS validator, `matplotlib`, optionally `jinja2` or MNE's `Report` for HTML reports.

## Milestones
1. **Permission and documentation check**: read the terms of use of the API and of the datasets you plan to touch, and document what you may collect and redistribute. Check each dataset's license (e.g. CC0, ODbL, PDDL) and what it allows. Write this down *before* any code.
2. **Catalog via API**: query the public metadata API for EEG datasets and collect id, name, number of subjects, tasks, modalities, size and license into a DataFrame. Handle pagination with a polite delay, retries with exponential backoff, logging of failures, and checkpointing, so the job can resume after a crash. Report a final success rate.
3. **Catalog analysis**: which BCI-relevant datasets exist (motor imagery, P300, SSVEP)? Plot subjects per dataset, sampling rates and channel counts. Pick 3 datasets you'd use for a cross-dataset study later and justify the choice.
4. **Understand BIDS**: read the BIDS EEG specification and describe in your own words the folder structure (`sub-*/ses-*/eeg/`), and the role of `*_eeg.json`, `*_channels.tsv`, `*_events.tsv`, `participants.tsv` and `dataset_description.json`.
5. **Convert to BIDS**: convert 10 subjects of EEGMMIDB to BIDS with `mne-bids`. Map runs to task names (rest, imagery, execution), convert annotations to events with meaningful names, set channel types and montage. **Anonymize**: check what the EDF headers contain and remove or shift identifying information (dates, names). Validate the result with the BIDS validator until it passes.
6. **Automated quality report**: write a function that takes any BIDS EEG dataset path and produces, per subject and run: duration, sampling rate, flat channels, channels with extreme variance, line-noise power at 50/60 Hz relative to broadband power, the epoch count per condition after a standard peak-to-peak rejection, and a PSD overview figure. Output one HTML or markdown report plus a machine-readable summary table.
7. **Log every step**: every transformation in the conversion and quality pipeline logs counts before/after (subjects, runs, channels, events). Re-run everything from the raw download in one command and confirm identical output.
8. **Dataset card and analysis**: write a dataset card (source, license, what you changed, known issues from the quality report, anonymization done) and answer one question that needed this work, e.g. "How much does line-noise level vary across subjects, and does it relate to the number of rejected epochs?"

## Deliverables
- A permissions/licensing note written before collection.
- A resumable, rate-limited, logged catalog collector, its output table and a short catalog analysis.
- A validated BIDS version of 10 EEGMMIDB subjects (no identifying header information).
- A reusable quality-report tool, its report for your dataset, and the summary table.
- A one-command pipeline from raw download to BIDS + report, with step-level count logs.
- A dataset card and the answer to your question.

## Skills & concepts covered
- Polite API-based data collection: rate limits, retries, backoff, checkpointing, logging
- Dataset licensing and redistribution rules
- The BIDS standard for EEG; `mne-bids`; validation
- De-identification of neural recordings
- Automated, reusable data-quality reporting for EEG
- Reproducible pipelines with logged row/channel/event counts
- Dataset documentation (dataset cards)

## Time budget
- Permissions, API catalog collection: 2 hr
- Catalog analysis: 0.5 hr
- BIDS reading and conversion, anonymization, validation: 2.5 hr
- Quality-report tool: 2 hr
- Pipeline logging, dataset card, analysis question: 1 hr

## Evaluation checklist
- [ ] Terms of use and licenses were checked and documented before collection
- [ ] The collector is rate-limited, retries with backoff, logs failures, resumes from checkpoints and reports a success rate
- [ ] The BIDS dataset passes the validator
- [ ] Identifying header information is checked and removed, and this is documented
- [ ] The quality report runs on *any* BIDS EEG dataset path, not only this one
- [ ] The whole pipeline reruns from raw data with one command and logs counts at every step
- [ ] The dataset card states known issues honestly

## Common pitfalls
- Hammering an API without delays, or ignoring an official API in favour of scraping web pages.
- Redistributing data whose license doesn't allow it.
- Leaving recording dates or names in EDF headers or sidecar files.
- Hardcoding paths and run numbers so the quality tool only works for one dataset.
- Using the quality report to silently drop subjects. Flag them and decide explicitly, as in project 03.

## Stretch goals
- Run your quality-report tool on two other public BIDS EEG datasets from your catalog and compare their quality profiles.
- Add a simple "badness score" per channel combining several criteria, and compare its picks with your manual inspection from B02.
- Package the quality tool as a small installable Python module with a command-line interface and tests.

## Further reading / concepts to research
- Pernet et al. (2019), "EEG-BIDS, an extension to the brain imaging data structure for electroencephalography", *Scientific Data*
- Appelhoff et al. (2019), "MNE-BIDS: Organizing electrophysiological data into the BIDS format and facilitating their analysis", *Journal of Open Source Software*
- Gebru et al. (2021), "Datasheets for datasets", *Communications of the ACM*
- The OpenNeuro and BIDS documentation
