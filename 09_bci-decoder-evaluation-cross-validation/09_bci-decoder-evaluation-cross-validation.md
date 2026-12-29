# 09. Evaluating BCI Decoders — Cross-Validation, Chance Levels and Honest Comparisons on Motor-Imagery EEG

**Tier:** Novice (9/50) · BCI rewrite | **Estimated time:** 9 hours | **Prerequisites:** [08. Decision Trees & Random Forests](../08_decision-trees-random-forests-loan-default/08_decision-trees-random-forests-loan-default.md), [B02. Neuroscience for BCI + MNE](../B02_neuroscience-eeg-mne-basics/B02_neuroscience-eeg-mne-basics.md)

*Rewritten from the original "Model Evaluation & Cross-Validation — Medical Diagnosis" project. All of its core skills are kept (stratified CV, multi-model comparison, paired tests, nested CV, learning curves, calibration), now on the data where getting them wrong is most common: brain signals.*

## Objective
Shift focus entirely from building decoders to rigorously *evaluating and comparing* them. Using motor-imagery EEG (left vs. right hand), run a proper decoder bake-off under three evaluation regimes that answer three different questions: **within-session**, **cross-session** and **cross-subject**. Prove that a decoder is above chance with the right statistics, and decide which decoder actually deserves to be used.

## Why this matters
BCI literature is full of accuracies that don't survive contact with a new day or a new user. The usual reasons: trials from the same recording run end up in both training and test folds (neighbouring trials are correlated), preprocessing is fitted on all data, hyperparameters are tuned on the test folds, or "70 % accuracy" is reported on 40 trials, which can happen by chance. The evaluation protocol *is* the claim you're making: "works for this user later today" and "works for a new user without calibration" are different claims that need different splits. A PhD admission committee or reviewer will look at your evaluation before anything else.

## The dataset
1. **Your own feature table from B02** (`features_mi.csv`: log band power, 10 subjects of PhysioNet EEGMMIDB, imagery runs 4, 8, 12, with `subject` and `run` columns) for milestones 1–6.
2. **BCI Competition IV dataset 2a** via MOABB (`moabb.datasets.BNCI2014_001`; check the MOABB docs for the current class name): 9 subjects, 22 EEG + 3 EOG channels, 250 Hz, 4 motor-imagery classes, **two sessions recorded on different days**. Use left vs. right hand. Needed for the cross-session comparison (milestone 7) and the learning curves (milestone 8).

## Suggested tools
`scikit-learn` (`Pipeline`, `StratifiedKFold`, `GroupKFold`, `LeaveOneGroupOut`, `cross_validate`, `permutation_test_score`, `GridSearchCV`, `learning_curve`, `CalibrationDisplay`, `LinearDiscriminantAnalysis`, `LogisticRegression`, `SVC`, `KNeighborsClassifier`, `RandomForestClassifier`), `scipy.stats` (`binom`, `wilcoxon`), `mne`, `moabb` (`paradigms.LeftRightImagery`, `evaluations.WithinSessionEvaluation`, `CrossSessionEvaluation`, `CrossSubjectEvaluation`), `matplotlib`.

## Milestones
1. **Protocol design first**: before fitting anything, write down three evaluation questions (same session / new session / new user), which split answers each, the metric (and why balanced accuracy or ROC-AUC rather than accuracy), and what "the unit of analysis" is for statistics (trials? subjects?). Commit this text before you run any model.
2. **The leakage demonstration**: on one subject, compare (a) shuffled `StratifiedKFold` over all trials with (b) `GroupKFold` with runs as groups (train on two runs, test on the third). Use **three folds in both**, so that every model trains on the same number of trials. Otherwise you'd compare training set sizes, not leakage. Repeat (a) with several random seeds and predict the result before you run it. Then add a deliberate leak: standardize features on the full data before splitting vs. inside the pipeline. Report all accuracies in one table and explain each gap, or why there is none. Repeat for all 10 subjects and show the distribution of the difference between (a) and (b).
3. **Is it above chance?** For each subject, compute (a) the theoretical chance level and the binomial significance threshold for your number of test trials at p < 0.05 and (b) an empirical permutation test (`permutation_test_score` with run-grouped CV). Explain why "50 % is chance" is wrong for small trial counts, and how many subjects are significantly above chance.
4. **Multi-decoder comparison**: cross-validate at least 5 decoders (LDA, shrinkage-LDA, logistic regression, linear SVM, k-NN, random forest) under the *identical* run-grouped folds for every subject. Record mean and SD per subject.
5. **Statistical comparison at the right level**: compare the best two decoders with a paired test **across subjects** (Wilcoxon signed-rank, n = 10), not across folds or pooled trials. Then do it the wrong way (pooled trials or folds as independent samples) and show how the p-value shrinks. Connect this explicitly to the pseudo-replication issue from your project 02 evaluation.
6. **Nested cross-validation**: for one tunable decoder (e.g. SVM `C`, or the frequency bands used), implement nested CV with run-grouped inner and outer loops. Quantify the optimism of tuning and reporting on the same folds.
7. **Within-session vs. cross-session vs. cross-subject**: on BNCI2014_001 (left vs. right), using band-power features from the same pipeline, evaluate your best decoder in all three regimes (write the splits yourself first, then cross-check with MOABB's evaluation classes). Plot accuracy per subject for each regime and explain the drop with what you know about non-stationarity and between-subject variability.
8. **Learning curves = calibration time**: plot accuracy vs. number of training trials per class for the top 2 decoders. Use one session per subject of BNCI2014_001 (72 trials per class), because EEGMMIDB only has about 22 per class. Translate it into user terms: how many minutes of calibration recording does a new user need to reach 70 %?
9. **Calibration of probabilities**: plot calibration curves and Brier scores for the top 2 decoders (run-grouped CV). Explain why calibrated probabilities matter for a BCI (e.g. only acting when the decoder is confident, or accumulating evidence over time).
10. **Decoder selection memo**: one page recommending a decoder for a specific use (e.g. "a new user who can give 10 minutes of calibration"), citing the right evaluation regime, the subject-level statistics, the share of subjects above chance, and caveats.

## Deliverables
- A pre-registered protocol (milestone 1), committed before any results.
- A leakage table: shuffled vs. run-grouped vs. leaky-preprocessing accuracy, per subject.
- A per-subject chance-level and permutation-test table.
- A decoder comparison table (decoder × subject) under identical folds, plus the subject-level paired test.
- A nested CV implementation with the optimism quantified.
- A within / cross-session / cross-subject figure.
- Learning curves expressed as calibration minutes, and calibration curves.
- The decoder selection memo.

## Skills & concepts covered
- Stratified vs. grouped cross-validation; temporal correlation within runs as a leakage source
- Evaluation regimes: within-session, cross-session, cross-subject (leave-one-subject-out)
- Chance level for finite samples; binomial thresholds; permutation tests
- Paired statistical comparison across subjects; unit of analysis; pseudo-replication
- Nested cross-validation for honest tuned estimates
- Learning curves as calibration-time estimates
- Probability calibration and the Brier score
- Non-stationarity and between-subject variability in EEG

## Time budget
- Protocol and leakage demonstration: 2 hr
- Chance levels and permutation tests: 1 hr
- Multi-decoder comparison and subject-level statistics: 1.5 hr
- Nested CV: 1 hr
- Cross-session / cross-subject on BNCI2014_001: 1.5 hr
- Learning curves, calibration, memo: 2 hr

## Evaluation checklist
- [ ] The protocol, metric and unit of analysis were written down before any model was fit
- [ ] Shuffled vs. run-grouped CV is compared with the same number of folds, and the difference (or its absence) is explained
- [ ] All preprocessing that learns from data is inside the pipeline (scaler, feature selection)
- [ ] Above-chance claims use the binomial threshold or a permutation test for the actual number of trials
- [ ] Decoders are compared on identical folds, and the significance test uses subjects as the unit
- [ ] Nested CV is correctly implemented for at least one tuned decoder
- [ ] Within-session, cross-session and cross-subject results are reported separately and never mixed up
- [ ] The memo states which regime its numbers come from and does not overclaim

## Common pitfalls
- Shuffled k-fold over trials from the same run. Neighbouring trials share slow drifts, electrode impedance and the subject's state, so the test fold isn't really new.
- Fitting a scaler, feature selection, CSP or ICA on all trials before cross-validating.
- Calling 60 % "above chance" with 30 test trials. With that many trials it can easily happen by luck.
- Running a t-test over 10 folds × 10 subjects = 100 "samples": that is pseudo-replication.
- Reporting the best subject, or the best frequency band chosen on the test data.
- Presenting within-session accuracy as if it predicted performance on another day.

## Stretch goals
- Compute the **information transfer rate** (ITR, bits/min) for your best decoder from accuracy, number of classes and trial duration, and discuss why accuracy alone is not enough for BCIs.
- Bootstrap confidence intervals for subject-level mean accuracy and compare with the CV-based spread.
- Try a simple cross-session adaptation: re-center features of session 2 using its own (unlabeled) mean and SD. How much of the cross-session drop does it recover?

## Further reading / concepts to research
- Combrisson & Jerbi (2015), "Exceeding chance level by chance: The caveat of theoretical chance levels in brain signal classification and statistical assessment of decoding accuracy", *Journal of Neuroscience Methods*
- Varoquaux (2018), "Cross-validation failure: Small sample sizes lead to large error bars", *NeuroImage*
- Lotte et al. (2018), "A review of classification algorithms for EEG-based brain–computer interfaces: a 10 year update", *Journal of Neural Engineering*
- Jayaram & Barachant (2018), "MOABB: trustworthy algorithm benchmarking for BCIs", *Journal of Neural Engineering*
- Nested cross-validation; calibration curves, Brier score, Platt scaling
