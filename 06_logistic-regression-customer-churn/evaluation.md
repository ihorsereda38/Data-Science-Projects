# Evaluation — Project 06: Logistic Regression — Customer Churn

**Date:** 2026-12-16   **Tier:** Novice   **BCI relevance:** Medium
**Evidence used:** notebook ☑ (`Solution_final.ipynb`; `Solution06.ipynb` is an older copy) · `notes.md` ☑ · `Churn_concepts_guide.docx` ☑ · chat history ☑ (one Claude Code session in this folder, only about a pandas import error) · process.md ☐
*B* is not assessed (no bridge existed for this project); its weight is redistributed. *P* is assessed this time, because the concepts guide is direct evidence of how much help went into the work.

## Verdict
**Solid** — **70 % · grade 2.7** (target for this project: 75 % / 2.3)
Gates: G1 ✅ · G2 ✅ (threshold chosen by CV on training data, test set used once; see issue 3) · G3 ✅ · G4 ✅ · G5 ✅
One-sentence summary: The cleanest and most methodologically correct project so far, clearly better than 01–03. It misses the target mainly because the key methods came from a worked example, and the parts written in your own words (`notes.md`, milestone 8) show weaker understanding than the polished notebook.

## Scorecard
| Dim | Score (0–4) | Weight | Reason |
|---|---|---|---|
| R – Methodological rigor | 3 | 25 % | Pipeline fit on train only, stratified split, baseline, threshold via `cross_val_predict` on train and checked **once** on test, identical comparison table. Minus: PR/ROC curves drawn on the test set; stretch experiments reuse the test set and claim "not significant" without a test |
| U – Understanding & reasoning | 2.5 | 20 % | Accuracy trap and FP/FN trade-off explained well. But in your own notes: "3.5 times bigger than usual … company's fault" (wrong reference group, odds read as probability, causal claim); milestone 8 discussion talks about false negatives although the sample shows only false positives; no math behind sigmoid or odds ratios |
| C – Brief completion | 3.5 | 15 % | Milestones 1–7 and all four deliverables done; milestone 8 only partly; three stretch goals attempted |
| P – Process & independence | 1.5 | 10 % | `Churn_concepts_guide.docx` is a worked example *on your data* with the exact code for the CV threshold (`cross_val_predict` → `precision_recall_curve`), `class_weight`, odds ratios and the Fiber-vs-DSL reading. Notebook cell 30 closely paraphrases the guide. That is H3–H4 level help for milestones 5–7 |
| E – Engineering & reproducibility | 3 | 10 % | Sequential execution 1–30, portable paths, reusable `evaluate_model`. Minus: stretch cell 45 overwrites `X`, `X_train`, `X_test` (later cells still run, but only by luck); duplicate notebook; `.venv` committed to git (see issue 6) |
| M – Communication | 3 | 10 % | Milestone headers, a clear comparison table, a concrete memo (who, how many, confidence, caveat). Minus: calibration text starts garbled ("70% means almost all 70% of the time"); `notes.md` contradicts the notebook |
| B – BCI transfer | n/a | — | |
| **Total** | | | **70 %** (252.5 / 360) |

### Brief checklist
| Item | Status | Note |
|---|---|---|
| M1 Target-focused EDA, 3–4 predictive features | ✅ | Churn rate by category and numeric buckets; picks Contract, tenure, InternetService, PaymentMethod |
| M2 `ColumnTransformer` + `Pipeline` | ✅ | |
| M3 Baseline + naive baseline | ✅ | |
| M4 ≥ 4 metrics + why accuracy misleads | ✅ | |
| M5 PR/ROC curves + justified threshold | ✅ / ⚠️ | Threshold chosen correctly by CV; the curves themselves are on the test set |
| M6 ≥ 5 odds ratios in business language | ✅ | Notebook version is correct (reference category, odds ≠ probability, per-SD tenure). `notes.md` version is not |
| M7 `class_weight` comparison | ✅ | Including the calibration consequence (stretch) |
| M8 10 customers: where and *why* wrong | ⚠️ | Table shown without features, so the "why" can't be answered. The discussion questions the task instead of doing it |
| Deliverable: comparison table | ✅ | |
| Deliverable: retention memo | ✅ | Actionable |

## What went well
- **The threshold procedure is textbook-correct:** choose on cross-validated training predictions, confirm once on the test set, and explicitly *don't* move it afterwards (cells 26–30). This is exactly the discipline projects 09 and 18 build on.
- **The coefficient table's caveats** (cell 33): reference category with `drop='first'`, odds vs. probability, tenure per standard deviation (SD ≈ 24.6 months, checked), collinearity of `MonthlyCharges` and `TotalCharges`.
- **Dropping `TotalCharges` for interpretability, with a check that AUC barely changes.** A good, deliberate modeling decision.
- **The memo** turns metrics into an operational decision: about 600 contacts, 79 % of churners reached, half of the contacts wasted, and why 25 % rather than 50 %.
- **Clear progress on reproducibility** compared with 01–03: sequential execution, portable paths.

## Issues (ranked)
| Sev | Issue | Why it matters | How to fix |
|---|---|---|---|
| 🟠 | **Milestones 5–7 follow a worked example** (`Churn_concepts_guide.docx`) that contains the code and even the interpretation. | Following an example is a legitimate way to learn, but it isn't evidence you can do it alone. The project 09 evaluation will ask for this without a guide. | Next actions 1 and 2. From now on, use the hint ladder in `CLAUDE.md` instead of complete guides. |
| 🟠 | **Your own interpretation of the odds ratios is wrong** (`notes.md`): "3.5 times bigger than usual" (the reference is DSL, not "usual"; it's odds, not probability) and "probability that it is the company's fault is really high" (a causal claim from an observational coefficient). | The notebook has the correct version, but your notes show what *you* thought. The causal jump is the same pattern as in 01 and 02. | Next action 2. |
| 🟠 | **PR and ROC curves plotted on the test set** before the threshold decision, and `notes.md` reasons about the operating point "on the graph". | Even looking at test-set curves while deciding is a soft leak. Strictly, the decision curves belong on the cross-validated training predictions. | Plot the PR curve from `train_proba` (CV) for the decision; show the test curve only in the final evaluation. |
| 🟠 | **Milestone 8 not really done.** The 10-customer table has no features, and the text says false negatives are "outliers" while both errors in the sample are false positives (5415, 4849). | Error analysis is how you find out *what the model misses*, which is central for BCIs later (which trials fail, and why?). | Next action 1. |
| 🟡 | **Stretch experiments**: "the difference is not significant" without any test; L1 uses an arbitrary `C=0.1`; the L1 ROC-AUC (0.840) quoted in the text isn't in any output; each experiment re-uses the test set. | Claims must be traceable, and "significant" is a technical word. | Compare variants with CV on the training set (paired across folds) and say "small difference" unless you test it; choose `C` by CV; print what you quote. |
| 🟡 | Cell 45 overwrites `X`, `X_train`, `X_test` with new columns; later cells (L1, calibration) run only because the `ColumnTransformer` picks columns by name. | Fragile; it will break silently in more complex projects. | Use new names (`X_stretch`, …). |
| 🟡 | **`.venv` is committed to git**: 21,531 files of the project's Python environment in the repository (and on GitHub). | Bloats the repository; environments should be recreated from a `requirements.txt`, not versioned. | Add `.venv/` to `.gitignore`, `git rm -r --cached` it, and keep a `requirements.txt`. Incidental, not a learning goal: Claude can do it for you. |
| 🟡 | `notes.md` is out of date: odds ratios with `TotalCharges` (3.26 vs. 3.41 in the notebook), and the 0.25 results unlabeled as CV-on-train. | Notes that contradict the notebook cause wrong conclusions; it fooled me at first. | Update or delete the stale parts; label the CV block. |

## What this project should have taught me
| Key concept | Status | Comment |
|---|---|---|
| Accuracy vs. baseline on an imbalanced target | ✅ | Explained in your own words too |
| Preprocessing inside a pipeline (leakage prevention) | ✅ | |
| Choosing a threshold without touching the test set | ⚠️ | Done correctly, but from a worked example; your own notes reasoned on the test curve |
| Precision/recall trade-off tied to business cost | ✅ | Good reasoning in your notes (item 5) |
| Odds ratios: reference category, odds ≠ probability, no causality | ⚠️ | Correct in the notebook, wrong in your own notes |
| `class_weight` and its effect on calibration | ✅ | Good observation in the calibration stretch |
| Error analysis on individual cases | ❌ | |

## BCI bridge (for later)
- **How this maps to BCI:** the threshold is the BCI's "when do I act on a command" decision. A false positive is an unintended action (a wheelchair moves), a false negative is a missed command. The cost asymmetry decides the threshold, exactly as here. Calibrated probabilities (your calibration stretch) are what make "only act when confident" possible. Project 18's dynamic stopping is the direct continuation.
- **No extra task:** projects 09 and 18 cover it.

## Knowledge check (answer without notes)
1. Why is choosing the threshold with `cross_val_predict` on the training set valid, while choosing it from `precision_recall_curve(y_test, …)` is not?
2. The Fiber-optic odds ratio is 3.41. For a customer with a 20 % churn probability on DSL, what is the probability on fiber, all else equal? Why isn't it 68 %?
3. Derive from the sigmoid why exp(coefficient) is an odds ratio.
4. Why does `class_weight="balanced"` leave ROC-AUC almost unchanged but make the probabilities badly calibrated?

## Next actions
1. **Redo milestone 8 properly** (~30 min): show the key features (contract, tenure, internet service, payment method, monthly charges) for the 10 customers, and explain each wrong prediction from those values.
2. **Close the understanding gap without the guide** (~30 min): answer knowledge-check questions 2 and 3 in a markdown cell, then rewrite the odds-ratio part of `notes.md` in your own words.
3. **Hygiene** (~15 min): don't overwrite `X`/`X_train` in the stretch section; replace "not significant" with what you actually measured; update `notes.md`; let Claude remove `.venv` from git.

## Knowledge check results (2026-12-16, first attempt)
| Q | Result | Note |
|---|---|---|
| 1 | Partial (2/4) | Leakage named. Wrong mechanism: tuning on test does not hurt training, it makes the test estimate optimistic. "CV model less overfitted" is not the reason. |
| 2 | Partial (2/4) | Odds 0.2/0.8 = 1/4 and ×3.41 correct; stopped at odds 0.85 and called it the answer — never converted back to a probability. |
| 3 | Not shown (0.5/4) | Restated the fact, no derivation. |
| 4 | Not shown (0.5/4) | No ranking-vs-calibration distinction. |

Re-ask Q2–Q4 at the next session start.

### Second attempt (same day, with H1/H2 nudges)
| Q | Result | Note |
|---|---|---|
| 1 | Partial (2/4) | Still frames it as "biases further training"; out-of-fold mechanism given by tutor (H2), not by learner. |
| 2 | Solved (4/4) | odds/(1+odds) = 3.41/7.41 ≈ 46 %. |
| 3 | Partial (2.5/4) | Logit derived correctly (one step skipped); odds(x+1)/odds(x) = e^β not done. |
| 4 | Partial (2.5/4) | Intercept up and mean probability up are correct; link "constant shift → ranking unchanged → AUC unchanged" and the calibration definition missing. |
