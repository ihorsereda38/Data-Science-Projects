# Evaluation — Project 01: Titanic Exploratory Data Analysis

**Date:** 2026-12-16   **Tier:** Beginner   **BCI relevance:** Medium
**Evidence used:** notebook ☑ (`MySolution.ipynb`, `Untitled.ipynb`) · notes.md ☐ · deliverables ☑ · chat history ☐ (none found) · process.md ☐
**Retroactive evaluation:** done before this framework existed → *P* (no evidence) and *B* (no bridge existed) are **not assessed**; their weight is redistributed.

## Verdict
**Revise** — **52 % · grade 4.0** (target for this project: 75 % / 2.3)
Gates: G1 ✅ (n/a, no model) · G2 ✅ (n/a) · G3 ✅ (n/a) · G4 ✅ (runs, but see E) · G5 ⚠️ borderline — two headline claims overstate the data
One-sentence summary: All the analysis steps are there, but the written conclusions say more than the charts show, and half of the "interpret it" parts of the brief are missing.

> "Revise" for a retro project means: **do the 3 next actions below (≈ 1 h)**, not redo the project.

## Scorecard
| Dim | Score (0–4) | Weight | Reason |
|---|---|---|---|
| R – Methodological rigor | 2 | 25 % | Statistics computed correctly, but claims overgeneralize (see issues 1–3); fare vs. class confounding not considered |
| U – Understanding & reasoning | 2 | 20 % | Good check of *why* Cabin is missing (cell 29); correlations never discussed; Age-missingness claim not checked |
| C – Brief completion | 2.5 | 15 % | All 8 milestones attempted, 4 only partially; stretch goals (titles, family size) partly done |
| P – Process & independence | n/a | — | No chat history or process log |
| E – Engineering & reproducibility | 2 | 10 % | Cells run out of order (cell 8 ran as #49); Windows-only paths (`r"data\train.csv"` fails on Linux); leftover `Untitled.ipynb`; full-DataFrame dumps |
| M – Communication | 2 | 10 % | Most charts titled; pie charts and FacetGrid titles broken; summary is a `print()` string with many typos; no markdown headers (deliverable) |
| B – BCI transfer | n/a | — | Bridge didn't exist yet |
| **Total** | | | **52 %** (167.5 / 320) |

### Brief checklist
| Item | Status | Note |
|---|---|---|
| M1 Load & inspect + first impressions | ⚠️ | Inspected, but no written first impressions |
| M2 Missingness quantified + strategy per column | ✅ | Heatmap, counts, plan for Age/Cabin/Embarked (cell 9) |
| M3 Univariate: every column, one sentence each | ⚠️ | Parch, Ticket, Cabin not plotted; Survived/Pclass/Sex/Embarked have no sentence |
| M4 Bivariate vs. survival | ⚠️ | Age-bucket and fare-quartile rates ✅; sex/class/port only in one combined crosstab, port never interpreted |
| M5 Multivariate | ✅ | `catplot` class × sex × age bucket |
| M6 Correlation + discussion | ⚠️ | Heatmap ✅, **no discussion** of surprising vs. expected |
| M7 Outliers: fares **and family sizes** | ⚠️ | Fare IQR ✅, family size missing, 512 £ fare misjudged |
| M8 Executive summary, 3 charts | ⚠️ | ~300 words, 2 charts referenced, claims not all traceable |
| Deliverable: markdown headers per milestone | ❌ | Headers are code comments |
| Checklist: every chart has title + axes | ⚠️ | Pies and catplots incomplete |

## What went well
- **Missingness reasoning with evidence:** checking Cabin missingness against Pclass (cell 29: 70 % of missing cabins are 3rd class) is exactly the kind of thinking the brief wanted.
- **Feature thinking:** title extraction and grouping of rare titles (cells 31–37) and family size: good initiative.
- Log-scale fare histogram: the right choice for a heavily skewed variable.

## Issues (ranked)
| Sev | Issue | Why it matters | How to fix |
|---|---|---|---|
| 🟠 | "The younger you were, the bigger the survival rate" (summary). Actual rates: Child 0.58, Teen 0.43, Young Adult 0.38, Adult 0.40, Senior 0.23. **Not monotonic.** Only children and seniors stand out. | A conclusion that the chart doesn't support (gate G5 territory). In research this is the most common way to get a paper rejected. | Rewrite as "children (< 12) survived more often (58 %) and seniors less often (23 %); between 12 and 60 there is no clear trend." |
| 🟠 | Fare 512.33 flagged as "possibly an error". Three passengers share ticket **PC 17755** at that fare, so it's a **per-ticket** price, not a per-person one. | Outlier decisions need domain checking. Here the "outlier" exposes that *Fare* means something different from what you assumed. | Group by `Ticket`; compute fare per person; redo the outlier scan on that. |
| 🟠 | "69 % of fare outliers survived": presented as a fare effect, but almost all of them are 1st class. | Confounding: the class effect is being presented as a fare effect. Hugely relevant later (BCI: performance confounded by session, fatigue, electrode quality). | Compare survival of high-fare vs. normal-fare passengers **within** 1st class. |
| 🟡 | "Vast majority died": it was 62 %. | Overstating. | "About 6 in 10 passengers died." |
| 🟡 | Age-missingness explanation asserted, not checked. Missing-age rate is 1st 14 %, 2nd 6 %, 3rd 28 %, so 1st class is not lowest. | Unverified claims. | One `groupby` line, then adjust the sentence. |
| 🟡 | Out-of-order execution, Windows paths, scratch notebook. | Reproducibility habit. | Restart & Run All before calling it done; `pathlib.Path("data") / "train.csv"`; delete `Untitled.ipynb`. |

## What this project should have taught me
| Key concept | Status | Comment |
|---|---|---|
| Missingness is information (MNAR/MAR) | ✅ | Cabin vs. class shown |
| Every chart needs an interpretation | ⚠️ | Several charts left uninterpreted |
| Claims must be traceable to numbers | ❌ | Age and majority claims overstate |
| Confounding in bivariate analysis | ❌ | Fare/class not separated |
| Outlier = check the domain first | ⚠️ | Rule applied, domain not checked |

## BCI bridge (for later)
- **How this maps to BCI:** EDA on EEG means looking at channel variance, flat or noisy channels and trial counts per class *before* any decoding. Missing trials are rarely random either (e.g. trials rejected because of blinks cluster in tired subjects).
- **Optional bridge task:** covered by B02 (first MNE pipeline). No extra work needed here.

## Knowledge check (answer without notes)
1. What is confounding? Explain it with fare and class, and say how you would separate the two effects.
2. When is a missing value MNAR, and why is median imputation dangerous then?
3. Why can an IQR rule flag legitimate values? Give an example from this dataset.

## Next actions
1. Rewrite the executive summary so every sentence is backed by a number (fix the age, majority and fare claims). ~30 min
2. Add the within-1st-class fare comparison and the fare-per-person correction. ~20 min
3. Delete `Untitled.ipynb`, switch to `pathlib`, Restart & Run All. ~10 min
