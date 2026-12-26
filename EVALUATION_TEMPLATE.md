# Project Evaluation Framework — Data Science → BCI Engineer

This document defines **how every finished project in this curriculum gets evaluated**. It answers four questions:

1. What exactly should I learn from these projects, given that the goal is to become a **BCI (Brain–Computer Interface) Engineer**?
2. How should a project be rated — based on the final result *and* on the chat history / working process?
3. Which rating system to use, and what the target should be?
4. How the evaluation is presented to me?

Section 6 is the **fill-in template** used for every project. Section 7 records the decisions this framework is calibrated to.

Related files: [BCI_ROADMAP.md](BCI_ROADMAP.md) (which projects become BCI projects, bridge tasks, new BCI modules, schedule) and [CLAUDE.md](CLAUDE.md) (rules that keep Claude in tutor mode).

### Learner profile (calibration)
- **Strong:** math and programming (self-taught since 13, competition prizes). → Expectations on reasoning are *higher* than for a typical learner: derivations, not just API calls.
- **Weak:** neuroscience; electronics only at school level. → These are taught from zero via BCI modules; no penalty for not knowing them yet, but they are tracked.
- **Goal:** PhD in BCI (main), industry as alternative. Software/ML focus, hardware basics.
- **Budget:** 14 h/week for ~1.5 years (≈ 1,000 h, ≈ 900 h usable after holidays/illness).

---

## 1. What should I learn from these projects? (the BCI lens)

### 1.1 What a BCI engineer actually does

A BCI pipeline looks like this:

```
Brain signal  →  Acquisition  →  Preprocessing  →  Feature extraction  →  Decoding model  →  Real-time output / feedback
(EEG, ECoG,      (hardware,      (filtering,        (band power, CSP,      (LDA, SVM, logistic,     (latency, robustness,
 spikes, fNIRS)   sampling, LSL)  artifacts, ICA)    PCA, Riemannian)       CNN/EEGNet, RNN)         calibration, safety)
```

The data-science curriculum covers the **right half** of this pipeline (features → model → evaluation → deployment) very well. It does **not** cover the left half (signals, neuroscience, hardware). So the evaluation pays special attention to the skills that transfer, and flags the gaps.

### 1.2 Core competencies to extract from the projects

| # | Competency | Why it matters in BCI | Where the curriculum trains it |
|---|---|---|---|
| C1 | **Evaluation discipline** (splits, leakage, baselines, CV) | BCI papers are notorious for inflated accuracies from leakage (e.g. filtering/normalizing before splitting, trials of the same session in train *and* test). This is the #1 skill. | 04, 06, 09, 12, 18 |
| C2 | **Statistics & hypothesis testing** | Is 62% accuracy on 2 classes above chance with 40 trials? Permutation tests, confidence intervals, effect sizes. | 02, 13, 26, 34 |
| C3 | **Classical classifiers & regularization** | LDA, shrinkage-LDA, logistic regression, SVM are still the workhorses of BCI (few trials, many features). | 06, 08, 12 |
| C4 | **Dimensionality reduction / spatial filtering** | PCA → ICA → CSP is the same family of ideas (linear projections of multichannel data). | 11 |
| C5 | **Imbalanced & small data** | Error-related potentials, P300: rare target events; tiny datasets per subject. | 18, 09 |
| C6 | **Time series** | Neural data *is* time series: stationarity, autocorrelation, windowing, non-stationarity across sessions. | 14, 23, 31 |
| C7 | **Deep learning for signals** | EEGNet, ShallowConvNet, LSTMs, transformers on neural data. | 20, 21, 28, 29, 32, 38 |
| C8 | **Transfer learning / domain shift** | Cross-subject and cross-session generalization is *the* open BCI problem. | 29, 47 |
| C9 | **Anomaly detection** | Artifact / bad-channel detection, signal quality monitoring. | 23 |
| C10 | **Real-time & streaming systems** | Online BCI = streaming inference under latency constraints. | 45, 39, 49 |
| C11 | **Bayesian / probabilistic thinking** | Uncertainty in decoding, adaptive decoders, hierarchical models across subjects. | 34 |
| C12 | **Interpretability** | "Is the model using brain signal or eye-blink artifacts?" Neurophysiological plausibility. | 25 |
| C13 | **Privacy & ethics** | Neural data is the most sensitive personal data there is (neurorights). | 30, 48 |
| C14 | **Engineering & reproducibility** | Clean pipelines, versioning, tests — research code that others can run. | all, especially 24, 39, 49 |

### 1.3 BCI relevance of each project

Every project still gets evaluated fully — but the **BCI relevance weight** decides how deep I should go and how high my target score is.

| Relevance | Projects | What it means |
|---|---|---|
| **High** — core BCI skill | 09, 11, 12, 13, 14, 18, 20, 21, 23, 25, 28, 29, 31, 34, 38, 45, 48 | Go deep. Do stretch goals. Re-do on EEG data if possible. |
| **Medium** — foundational / supporting | 01–04, 06, 07, 08, 10, 17, 26, 30, 32, 33, 35, 36, 37, 39, 46, 47, 49, 50 | Do properly; understand the concepts, don't over-polish. |
| **Low** — useful for a general DS career, weak BCI transfer | 05, 15, 16, 19, 22, 24, 27, 40, 41, 42, 43, 44 | Meet the brief, don't spend extra time. (Candidates to shorten if time is tight.) |

> Note: 36 (Reinforcement Learning) moves to *High* if I aim at closed-loop / adaptive BCIs; 37 (GNNs) moves up for connectivity analysis; 35 (GANs) moves up for EEG data augmentation.
>
> The binding version of this table — including which projects are **rewritten** into BCI projects and which are **shortened** — is in [BCI_ROADMAP.md](BCI_ROADMAP.md). Rewritten projects count as *High*.

### 1.4 Gaps the curriculum does NOT cover (must be learned separately)

These will be tracked in the evaluation as **"BCI bridge" tasks** — small add-ons to do alongside relevant projects:

- **Digital signal processing**: sampling/Nyquist, FFT, power spectral density (Welch), FIR/IIR filters, notch filtering, causal vs. non-causal filters (critical for real-time).
- **Neuroscience basics**: EEG rhythms (alpha, beta, mu), ERPs (P300, N200), SSVEP, motor imagery / ERD-ERS, volume conduction, referencing.
- **EEG tooling**: `MNE-Python`, `pyriemann`, `braindecode`, `MOABB` (benchmark datasets), Lab Streaming Layer (LSL).
- **BCI-specific methods**: epoching, artifact rejection (ICA for blinks), CSP, Riemannian geometry (covariance matrices + tangent space), information transfer rate (ITR).
- **Hardware / embedded** (if aiming at neurotech companies): electrodes, amplifiers, OpenBCI, latency budgets, C/C++ basics.

---

## 2. What is rated — sources of evidence

An evaluation uses four sources:

| Source | What it shows | How it is used |
|---|---|---|
| **The final result** — notebook(s), `notes.md`, plots, memo, deliverables | *What* was achieved | Correctness, completeness, quality of the deliverables |
| **The project brief** (`NN_*.md`) — milestones, deliverables, evaluation checklist, pitfalls | The *standard* to measure against | Completion score, pitfalls check |
| **Chat history** with Claude while working on the project | *How* it was achieved and how deep the understanding is | Independence, reasoning quality, what was misunderstood, how mistakes were fixed |
| **Test without help** ([3.7](#37-test-without-help)) | What I can do *alone*, on new data | Half of U |

**About chat history:** Claude searches the Claude Code session transcripts of this repository for the project (by project number / folder name). In addition, under the rules in [CLAUDE.md](CLAUDE.md), Claude appends every hint it gives to `NN_.../process.md` (hint level, topic), so the process is documented even if transcripts are missing. Chats on claude.ai are not visible — paste or summarize them into `process.md`. If no evidence exists at all, *Process* is marked **"not assessable"** and its weight is redistributed proportionally.

**Hint levels** (used in `process.md` and in scoring P):

| Level | What Claude gave | Effect on P |
|---|---|---|
| H0 | Nothing / concept question answered in general terms | none |
| H1 | A guiding question or nudge ("what is fit on which data?") | none |
| H2 | A pointer: which function / concept / doc page | small |
| H3 | Pseudocode or the structure of a solution | medium |
| H4 | Working code for a learning-goal part (only via explicit override) | large — that part counts as *not* demonstrated for U |

The principle: **the result shows what I can do with help; the chat history and the test show what I can do alone.** For a career, the second part counts.

---

## 3. Rating system

### 3.1 Why this system

- A single number (e.g. "8/10") hides *why*. → Use **several dimensions**, each with a clear description of each level.
- Some mistakes are not "minus a few points" but invalidate the result (data leakage, evaluating on the training set). → Use **gates** that cap the score.
- The goal is a career, not a grade. → Add a separate **BCI Transfer** rating and an explicit **mastery verdict**.

### 3.2 Dimensions (each scored 0–4)

| Dim | Name | Weight | Question it answers |
|---|---|---|---|
| **R** | Methodological rigor | 25 % | Are the results *valid*? Splits, leakage, baselines, correct metrics, test set used once, statistical honesty. |
| **U** | Understanding & reasoning | 20 % | Do the written answers show *why*, not only *what*? Are interpretations correct? Can I defend the decisions? Half written answers, half test without help ([3.7](#37-test-without-help)). |
| **C** | Brief completion | 15 % | Milestones, deliverables and evaluation checklist from the brief — how much is done, done properly? |
| **P** | Process & independence | 10 % | From chat history: how much was solved alone, quality of questions asked, how errors were debugged. |
| **E** | Engineering & reproducibility | 10 % | Runs top-to-bottom, random seeds, pipeline structure, readable code, no dead cells, clear folder. |
| **M** | Communication | 10 % | Plots labelled and meaningful, memo/notes readable by someone else, conclusions match the numbers. |
| **B** | BCI transfer | 10 % | Did I connect the concept to neural data? (bridge task done, or a written "how would this apply to EEG?") |

### 3.3 Level descriptions (apply to every dimension)

| Score | Level | Meaning |
|---|---|---|
| **0** | Missing | Not attempted or fundamentally wrong. |
| **1** | Weak | Attempted, but major errors or major parts missing. |
| **2** | Acceptable | Core is correct; noticeable gaps, some errors or shallow reasoning. |
| **3** | Good | Correct and complete; minor issues only. This is *"job-ready for this topic"*. |
| **4** | Excellent | Goes beyond the brief: stretch goals, own experiments, insight I could teach to someone else. |

Half points (e.g. 2.5) are allowed when a dimension clearly sits between two levels.
**Retroactive evaluations** (projects finished before this framework existed): *B* is "not applicable", and *P* is "not assessable" unless evidence exists; both weights are redistributed. "Revise" then means doing the listed next actions (≈ 1–2 h), not redoing the project.

Each dimension gets **concrete anchors per project** in the evaluation (e.g. for project 06, R=3 requires: pipeline fit on train only, naive baseline reported, threshold chosen on validation/CV and *reported on the test set*).

### 3.4 Gates (hard caps)

If a gate fails, the listed cap applies regardless of other scores. Gates exist because these errors would make a BCI result meaningless in practice.

| Gate | Failure example | Consequence |
|---|---|---|
| **G1 – No leakage** | Scaler/encoder/feature selection fit on full data; metrics reported on training data | R ≤ 1, overall verdict max **"Revise"** |
| **G2 – Honest test set** | Test set used for tuning (threshold, hyperparameters) and then reported as final | R ≤ 2 |
| **G3 – Baseline exists** | Model accuracy reported without chance/naive baseline | R ≤ 2 |
| **G4 – Reproducible** | Notebook doesn't run top-to-bottom, or numbers in notes don't match notebook | E ≤ 1 |
| **G5 – Conclusions match evidence** | Claims not supported by the numbers (e.g. causal claims from correlational odds ratios) | U ≤ 2 |

> Example from project 06 notes (to be verified in the notebook during the real evaluation): the "0.25 threshold" results have support 4139 + 1495 = **5634** samples, which equals the training split (the test set has 1409). That would mean the threshold metrics were measured on training data → G1/G2 issue. This is exactly the kind of thing the gates are designed to catch.

### 3.5 Final score and verdict

**Weighted score** = Σ (dimension score / 4 × weight) → **0–100 %**, then converted to the German grade scale (1.0 best – 5.0 fail):

| % | Grade | | % | Grade |
|---|---|---|---|---|
| ≥ 95 | **1.0** | | ≥ 70 | **2.7** |
| ≥ 90 | **1.3** | | ≥ 65 | **3.0** |
| ≥ 85 | **1.7** | | ≥ 60 | **3.3** |
| ≥ 80 | **2.0** | | ≥ 55 | **3.7** |
| ≥ 75 | **2.3** | | ≥ 50 | **4.0** |
| | | | < 50 | **5.0** |

| % | Verdict | Meaning / action |
|---|---|---|
| **85–100** (1.0–1.7) | **Mastered** | Move on. |
| **70–84** (2.0–2.7) | **Solid** | Move on, but fix the listed issues first (usually < 1 hour). |
| **55–69** (3.0–3.7) | **Pass with gaps** | Move on only if the gaps are not needed in the next projects; otherwise fix. |
| **< 55** (≥ 4.0) or gate-capped | **Revise** | Fix before moving on — later projects build on this. |

**Gate caps on the total:** a failed G1 caps the total at **54 % (3.7)** → always *Revise*. Two or more failed gates of any kind cap it at 54 % as well. Re-evaluation after fixing is allowed; both scores stay in `PROGRESS.md` (first attempt counts for the trend).

**No rounding up, no effort points.** Score what is in the files, not what was intended.

### 3.6 What my goal should be

- **Not 100.** Polishing to perfection costs time that is better spent on the next project or on BCI bridge work.
- **Target per relevance level** (set higher than for an average learner because of the strong math/programming background):
  - High-relevance and BCI projects: **≥ 85 % (1.7)**, R and U at least **3**.
  - Medium: **≥ 75 % (2.3)**, R at least **3**.
  - Low / shortened: **≥ 65 % (3.0)**, all gates passed.
  - BCI modules early on (neuroscience is new): **≥ 75 % (2.3)** in the first three modules, then the High target.
- **For U, math is expected to be used:** e.g. explaining a metric or a loss from its definition, deriving why an estimator behaves as it does. Correct but purely API-level answers cap U at 3.
- **Always: zero failed gates.** Rigor (R) is the non-negotiable skill for BCI research and industry.
- **The real test of mastery** (used for the verdict): *Could I redo the core of this project on a new dataset without help, and explain every decision in an interview?* The test without help ([3.7](#37-test-without-help)) checks exactly that.
- **Trend matters more than a single score**: P (independence) should rise over the projects; R should stay ≥ 3 from project 06 on.

### 3.7 Test without help

Every project ends with a short test. It shows what is left when the notes, the concept document and Claude are gone. It replaces the old knowledge check. Projects graded before it existed (01–03, 06) keep their scores.

| | |
|---|---|
| **When** | After I say "evaluate project NN". Claude writes the test only then, so I can't prepare for the exact tasks. The evaluation comes after the test, because it would give answers away. |
| **Length** | 30–45 minutes in one sitting. The time comes out of the stretch goals. |
| **Part 1: task** (20–30 min) | One small task that needs the core method of the project, on **new data**: another small dataset or a simulated signal, never the project's own. Parts that needed H3 or H4 help are tested first. |
| **Part 2: questions** (10–15 min) | Three questions: one *why* or derivation, one mistake to find in a short analysis, one new situation. |
| **Allowed** | Paper, calculator, official documentation of the libraries |
| **Not allowed** | Notes, `CONCEPTS.md`, old notebooks, web search, AI (also AI completion in the editor) |
| **Help** | None on the content. Claude only fixes unclear wording or a file that doesn't load. |

**Scoring.** The task and each question get 0–4 points (levels in 3.3). Test score = (task + average of the three questions) / 2. Then **U = (written answers + test score) / 2**, rounded down to a half point. So the test is 10 % of the total score. The cap from G5 applies after that.

> Example: written answers 3, task 2, questions 3 on average → test score 2.5 → U = 2.75 → **2.5**.

**No test, no final grade.** Until the test is done, the evaluation is marked *provisional*.

**After the test**, everything below 3 points becomes a short question in [QUESTIONS.md](QUESTIONS.md), so it comes back later.

---

## 4. How the evaluation is presented

Each evaluation is saved as **`evaluation.md` inside the project folder** and has a fixed structure (Section 6), read top-down:

1. **Verdict first** — one-line verdict, score, gates, in 10 seconds I know where I stand.
2. **Scorecard table** — scores per dimension with a one-line reason each.
3. **What went well** — specific, with references (notebook cell / file line).
4. **Issues, ranked by severity** — 🔴 critical (gate) → 🟠 important → 🟡 minor. Each with *why it matters* and *how to fix*.
5. **What I should have learned** — the 3–5 key concepts of the project, marked ✅ demonstrated / ⚠️ partially / ❌ not shown.
6. **BCI bridge** — how this project maps to BCI + one small optional task.
7. **Test without help** — points per part, what was missing, and which questions went into `QUESTIONS.md`.
8. **Next actions** — max 3, concrete, ordered.

Additionally a running **`PROGRESS.md`** at repo root tracks all projects in one table (score, verdict, R/U/P trend, open issues, bridge tasks done), so progress across the curriculum is visible.

Tone: **maximally honest**, in English. Criticism always with a concrete fix. No inflated scores, no softening — a 2 means a 2. Praise only what is specifically good.

---

## 5. Evaluation workflow (what Claude does when I say "evaluate project NN")

1. Read the brief `NN_*.md` (milestones, deliverables, checklist, pitfalls).
2. Read the notebook(s) and `notes.md`; check whether it runs and whether the numbers match.
3. Read chat history / `process.md` if available.
4. **Write the test without help (3.7)** → `NN_.../test/test.md`, plus its data. Then stop and wait for the answers. Problems found in steps 1–3 are not mentioned yet, because they could give answers away.
5. Grade the test.
6. Check gates G1–G5.
7. Score dimensions with project-specific anchors. U = half written answers, half test.
8. Fill in the template below → `NN_.../evaluation.md`.
9. Update `PROGRESS.md`, and add the weak test answers to `QUESTIONS.md` as new questions.

---

## 6. TEMPLATE — copy for each project

```markdown
# Evaluation — Project NN: <title>

**Date:** YYYY-MM-DD   **Tier:** <Beginner/Novice/…>   **BCI relevance:** <High/Medium/Low>
**Evidence used:** notebook ☐ · notes.md ☐ · deliverables ☐ · chat history ☐ · process.md ☐ · test ☐

## Verdict
**<Mastered / Solid / Pass with gaps / Revise>** — **<score> % · grade <x.x>** (target for this project: <NN> % / <x.x>)
Hint usage (from process.md): H1 ×_ · H2 ×_ · H3 ×_ · H4 ×_   ·   Time spent: __ h (budget __ h)
Gates: G1 ☐ G2 ☐ G3 ☐ G4 ☐ G5 ☐
One-sentence summary: <…>

## Scorecard
| Dim | Score (0–4) | Weight | Reason |
|---|---|---|---|
| R – Methodological rigor | | 25 % | |
| U – Understanding & reasoning | | 20 % | written _ · test _ · |
| C – Brief completion | | 15 % | |
| P – Process & independence | | 10 % | |
| E – Engineering & reproducibility | | 10 % | |
| M – Communication | | 10 % | |
| B – BCI transfer | | 10 % | |
| **Total** | | | **__/100** |

### Brief checklist
| Milestone / Deliverable / Checklist item | Status | Note |
|---|---|---|
| … | ✅ / ⚠️ / ❌ | |

## What went well
- <specific strength, with reference e.g. `Solution06.ipynb` cell 14>

## Issues (ranked)
| Sev | Issue | Why it matters | How to fix |
|---|---|---|---|
| 🔴 | | | |
| 🟠 | | | |
| 🟡 | | | |

## What this project should have taught me
| Key concept | Status | Comment |
|---|---|---|
| | ✅ / ⚠️ / ❌ | |

## BCI bridge
- **How this maps to BCI:** <e.g. threshold tuning ↔ trading false activations vs. missed commands in a BCI speller>
- **Optional bridge task (≤ 2 h):** <e.g. repeat the pipeline on a MOABB motor-imagery dataset with LDA>

## Test without help
**Date:** YYYY-MM-DD   **Time used:** __ min   **Test score:** _ / 4   (tasks and answers: `test/`)

| Part | Points (0–4) | What was right, what was missing |
|---|---|---|
| Task | | |
| Question 1 | | |
| Question 2 | | |
| Question 3 | | |

New in `QUESTIONS.md`: Q__, Q__

## Next actions
1. 
2. 
3. 
```

### test.md format

```markdown
# Test without help — Project NN: <title>

**Time:** 45 minutes, in one sitting. When the time is up, save and stop, even if something is missing.
**Allowed:** paper, calculator, official library documentation
**Not allowed:** notes, `CONCEPTS.md`, old notebooks, web search, AI (also AI completion in the editor)
**Hand in:** `test.ipynb` in this folder, with both parts. Write your start and end time at the top.

## Part 1: Task (about 30 min)
**Data:** `test_data.csv` — <what it is, columns, units>
<one task that needs the core method of the project, with a clear result to hand in>

## Part 2: Questions (about 15 min)
2–5 sentences or a short derivation each.
1. <why does it work, or derive it>
2. <a short analysis with a mistake: what is wrong, and why does it matter?>
3. <a new situation: what changes, and what would you do?>
```

### PROGRESS.md format

```markdown
| # | Project | Relevance | Score % | Grade | Verdict | R | U | Test | P | Hours | Gates failed | Open issues | Bridge done |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 06 | Logistic Regression — Churn | Medium | | | | | | | | | | | |
```

---

## 7. Decisions (calibration record)

| Topic | Decision |
|---|---|
| Background | Strong math/programming; weak neuroscience/electronics → higher U expectations, neuroscience taught from zero in BCI modules |
| Target | PhD in BCI (main), industry possible; Software/ML focus, hardware basics; specialization (invasive vs. non-invasive) decided later |
| Time | 14 h/week, ~1.5 years → schedule in [BCI_ROADMAP.md](BCI_ROADMAP.md) |
| Chat history | Claude searches session transcripts + `process.md` hint log ([CLAUDE.md](CLAUDE.md)) |
| Guardrails | Claude follows tutor rules in [CLAUDE.md](CLAUDE.md) and decides whether a request helps learning |
| Recall and test | Since 2026-12-26: question list with due dates ([QUESTIONS.md](QUESTIONS.md), shown at session start) and a test without help that counts half of U ([3.7](#37-test-without-help)) |
| Feedback | Maximally honest, English, 0–100 % + German grade 1.0–5.0 |
| BCI integration | Every brief gets a BCI bridge; selected projects are rewritten into BCI projects; new BCI modules added ([BCI_ROADMAP.md](BCI_ROADMAP.md)) |
| Projects 01–05 | Not on this computer → `PROGRESS.md` starts at project 06 |
