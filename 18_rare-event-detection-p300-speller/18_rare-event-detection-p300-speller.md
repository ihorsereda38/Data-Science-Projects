# 18. Rare-Event Detection — Imbalanced Classification for a P300 Speller

**Tier:** Intermediate (18/50) · BCI rewrite | **Estimated time:** 9 hours | **Prerequisites:** [06. Logistic Regression](../06_logistic-regression-customer-churn/06_logistic-regression-customer-churn.md), [09. Evaluating BCI Decoders](../09_bci-decoder-evaluation-cross-validation/09_bci-decoder-evaluation-cross-validation.md), [13. Hypothesis Testing — A/B and Neural Data](../13_hypothesis-testing-ab-and-neural-data/13_hypothesis-testing-ab-and-neural-data.md)

*Rewritten from the original "Imbalanced Classification — Credit Card Fraud Detection" project. All of its core skills are kept (the accuracy trap, imbalance-aware metrics, leak-free resampling, class weights, cost-based thresholds, PR curves), now on a P300 speller, where target flashes are the rare class and the real goal is spelling the right letter quickly.*

## Objective
Detect the rare target responses in a P300 speller and turn single-epoch detection into a working spelling decision. Confront class imbalance head-on (resampling vs. class weights vs. thresholds), use the right metrics, add a spatial filter (**xDAWN**) and the classic **shrinkage-LDA**, and then move from epochs to characters. Accumulate evidence over repeated flashes, stop early when confident, and measure the result in characters per minute and bits per minute.

## Why this matters
In a row/column P300 speller only 2 of 12 flashes per round contain the target, so a decoder that always says "non-target" is 83 % "accurate" and spells nothing. The same imbalance logic you'd use for fraud applies, but the BCI adds two twists. First, the user doesn't care about epoch accuracy, only about whether the right character appears and how fast. Second, you can trade speed for accuracy by collecting more repetitions. Deciding *when to stop flashing* is a cost-sensitive decision, the exact counterpart of the fraud project's cost-based threshold. P300 spellers are among the most clinically used BCIs (e.g. for people with ALS), so these trade-offs matter to real users.

## The dataset
A multi-subject P300 speller dataset via MOABB, e.g. `BNCI2014_009` (10 subjects, 16 channels, 256 Hz; the same as in project 13) or `BNCI2014_008` (8 participants with ALS). Check the MOABB docs for current names. You need the target/non-target labels and, for the character-level milestones, which row/column each flash belonged to. If the MOABB version doesn't expose the flash codes, look up the original dataset files on the BNCI Horizon 2020 database and document what you did.

## Suggested tools
`mne` (`Epochs`, `preprocessing.Xdawn`), `pyriemann` (`spatialfilters.Xdawn`, optional), `scikit-learn` (`LinearDiscriminantAnalysis(solver="lsqr", shrinkage="auto")`, `LogisticRegression(class_weight=...)`, `precision_recall_curve`, `average_precision_score`, `GroupKFold`), `imbalanced-learn` (`RandomUnderSampler`, `SMOTE`, `imblearn.pipeline.Pipeline`), `moabb`, `matplotlib`.

## Milestones
1. **The accuracy trap**: build the simplest classifier on raw downsampled epochs (e.g. 0–800 ms, decimated) and report accuracy next to target recall. Show the always-"non-target" baseline. Compute the class ratio per subject.
2. **Metrics up front**: before more modeling, define the primary metrics: PR-AUC for epoch detection, and **character accuracy** and **ITR** for the speller. Explain why ROC-AUC can look good while the speller fails, and why character-level metrics are what the user experiences.
3. **Leak-free splitting**: split by **character/run blocks**, never by shuffled epochs (flashes of the same character overlap in time and share the response). Any resampling or spatial filtering happens inside the training folds only.
4. **Imbalance strategies compared**: within an `imblearn` pipeline, compare (a) nothing, (b) random undersampling, (c) SMOTE on epoch feature vectors, and (d) class weights, with a logistic regression decoder. Then write a paragraph on why SMOTE on EEG epochs is questionable (do interpolated epochs look like brain responses?).
5. **The classic decoder**: shrinkage-LDA on downsampled epochs (the standard P300 approach), then with **xDAWN** spatial filtering first (fit inside CV). Compare all approaches by subject-level PR-AUC, with a paired test across subjects (project 09).
6. **From epochs to characters**: for each character, sum the decoder scores per row and per column over *k* repetitions and pick the best row × column. Plot character accuracy vs. *k* (1…max) per subject.
7. **Cost-based early stopping**: define the costs: each extra repetition costs time; a wrong character costs a correction (backspace + respelling). Design a **dynamic stopping** rule: stop when the score margin between the best and second-best character passes a threshold. Choose the threshold on training subjects/blocks by minimizing expected time per *correct* character, and evaluate it on held-out data.
8. **Speller performance report**: compare the fixed-*k* and dynamic-stopping spellers in characters per minute, character accuracy and ITR (bits/min), per subject. Which subjects benefit most from dynamic stopping?
9. **Recommendation memo**: one page for a clinical BCI team recommending a decoder, an imbalance strategy and a stopping rule, with expected time per correct character and caveats (calibration time, fatigue, generalization to users with ALS).

## Deliverables
- The accuracy-trap demonstration with numbers.
- An imbalance-strategy comparison table (PR-AUC per subject) and a subject-level test.
- The shrinkage-LDA and xDAWN + shrinkage-LDA pipelines, leak-free.
- Character accuracy vs. repetitions curves per subject.
- A cost-based dynamic stopping rule with its threshold-selection curve.
- A speller performance table (characters/min, accuracy, ITR) and the recommendation memo.

## Skills & concepts covered
- The accuracy trap and imbalance-aware metrics (PR-AUC, recall at precision)
- Leak-free resampling and evaluation splits for time-overlapping events
- Undersampling, SMOTE, class weights, and when each makes sense
- Shrinkage-LDA and xDAWN spatial filtering for ERPs
- Evidence accumulation over repetitions
- Cost-sensitive decision thresholds and dynamic stopping
- Speller metrics: character accuracy, characters per minute, ITR

## Time budget
- Accuracy trap, metrics and splitting: 1.5 hr
- Imbalance strategies: 1.5 hr
- Shrinkage-LDA and xDAWN: 1.5 hr
- Character-level decoding: 1.5 hr
- Dynamic stopping: 2 hr
- Performance report and memo: 1 hr

## Evaluation checklist
- [ ] The accuracy trap is shown with numbers
- [ ] Splits are by character/run blocks; resampling and xDAWN are fitted only inside training folds
- [ ] PR-AUC is the primary epoch metric, and character accuracy/ITR are the primary system metrics
- [ ] At least three imbalance strategies are compared under identical folds, with a subject-level test
- [ ] Evidence accumulation over repetitions is implemented and its curve shown
- [ ] The stopping threshold is chosen on training data via an explicit cost, and evaluated on held-out data
- [ ] The memo states expected time per correct character, not only an accuracy

## Common pitfalls
- Shuffled epoch-level CV. Overlapping flashes of the same character leak into the test fold.
- Applying SMOTE or xDAWN to all data before splitting.
- Reporting ROC-AUC on epochs and calling the speller "good".
- Choosing the stopping threshold on the test data.
- Computing ITR without the inter-character pause, which overstates speed.

## Stretch goals
- Error-related potentials (ErrPs): find a public ErrP dataset (e.g. on the BNCI Horizon 2020 database), train a detector for "the user saw a wrong character", and simulate an automatic undo in your speller. How much does it improve time per correct character?
- Use a Bayesian dynamic stopping rule that updates character probabilities after each flash (preview of project 34).
- Replace shrinkage-LDA with xDAWN covariances + Riemannian classification (preview of B06).

## Further reading / concepts to research
- Farwell & Donchin (1988), "Talking off the top of your head: toward a mental prosthesis utilizing event-related brain potentials", *Electroencephalography and Clinical Neurophysiology*
- Blankertz et al. (2011), "Single-trial analysis and classification of ERP components — a tutorial", *NeuroImage*
- Rivet et al. (2009), "xDAWN algorithm to enhance evoked potentials: application to brain–computer interface", *IEEE Transactions on Biomedical Engineering*
- Schreuder et al. (2013), "Optimizing event-related potential based brain–computer interfaces: a systematic evaluation of dynamic stopping methods", *Journal of Neural Engineering*
- Chawla et al. (2002), "SMOTE: Synthetic Minority Over-sampling Technique", *Journal of Artificial Intelligence Research*
