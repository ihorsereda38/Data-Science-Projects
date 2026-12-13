# 09. Model Evaluation & Cross-Validation — Comparing Classifiers on Medical Diagnosis Data

**Tier:** Novice (9/50) | **Estimated time:** 7 hours | **Prerequisites:** [08. Decision Trees & Random Forests](../08_decision-trees-random-forests-loan-default/08_decision-trees-random-forests-loan-default.md)

## Objective
Shift focus entirely from building models to rigorously *evaluating and comparing* them. Using a medical diagnosis dataset (where mistakes have asymmetric, high-stakes costs), run a proper model bake-off between several classifiers with statistically sound cross-validation, and decide which model actually deserves to be deployed.

## Why this matters
Picking a "winning" model based on a single train/test split is one of the most common and dangerous mistakes in applied ML — the difference you observe can easily be noise. In high-stakes domains like medical diagnosis, the choice of metric and evaluation protocol *is* the decision that matters, often more than the choice of algorithm. This project builds the discipline of trustworthy evaluation before you're allowed to trust any model's number again.

## The dataset
A medical diagnosis dataset such as "Breast Cancer Wisconsin (Diagnostic)" (built into scikit-learn or on UCI/Kaggle) for a clean start, or a richer one like the "Pima Indians Diabetes Dataset" or "Heart Disease UCI" dataset for more realistic messiness and class balance. Use whichever gives you at least a few hundred rows and a binary diagnostic label.

## Suggested tools
`scikit-learn` (`cross_val_score`, `StratifiedKFold`, `RepeatedStratifiedKFold`, `GridSearchCV`, multiple model classes), `scipy.stats`, `matplotlib`.

## Milestones
1. **Protocol design first**: before fitting anything, write down your evaluation protocol — which metric(s) matter most given the cost of false negatives vs. false positives in a diagnostic setting, and why.
2. **Stratified k-fold cross-validation**: implement `StratifiedKFold` (not plain `KFold`) and explain why stratification matters for this target.
3. **Multi-model comparison**: cross-validate at least 4 classifiers (e.g., logistic regression, k-NN, decision tree, random forest, SVM) under the *identical* CV folds, recording your chosen metric's mean and standard deviation for each.
4. **Statistical comparison of models**: don't just compare means — use a paired statistical test (e.g., paired t-test or Wilcoxon signed-rank test across fold scores) to check whether the "best" model is significantly better than the runner-up.
5. **Nested cross-validation**: for at least one model, implement nested CV (inner loop for hyperparameter tuning, outer loop for unbiased performance estimation) and explain why a single-level CV combined with tuning would produce an overly optimistic estimate.
6. **Learning curves**: plot learning curves (training set size vs. performance) for your top 2 models to diagnose whether they're bottlenecked by bias, variance, or data volume.
7. **Calibration check**: plot calibration curves for your top 2 models and compute Brier scores — a well-calibrated model matters enormously in a medical context where predicted probabilities may drive real decisions.
8. **Final recommendation**: write a one-page model selection memo recommending one model, citing the specific cross-validated metric, its confidence interval, its calibration behavior, and a clearly stated set of caveats.

## Deliverables
- A model comparison table: model × (mean metric, std dev, 95% CI) under identical CV folds.
- A nested cross-validation implementation with a clear explanation of inner vs. outer loop roles.
- Learning curve and calibration curve plots for the top 2 candidate models.
- A written model-selection memo with an explicit recommendation and stated caveats.

## Skills & concepts covered
- Stratified vs. plain k-fold cross-validation
- Repeated cross-validation for more stable estimates
- Paired statistical significance testing across CV folds
- Nested cross-validation for unbiased hyperparameter-tuned performance estimates
- Learning curves for bias/variance/data-volume diagnosis
- Model calibration and the Brier score
- Metric selection under asymmetric error costs (sensitivity/specificity trade-offs)

## Time budget
- Protocol design and stratified CV setup: 1 hr
- Multi-model comparison: 1.5 hr
- Statistical significance testing: 1 hr
- Nested cross-validation: 1.5 hr
- Learning curves, calibration, and write-up: 2 hr

## Evaluation checklist
- [ ] The evaluation metric is chosen and justified *before* any model is fit, based on the cost of errors
- [ ] All models are compared under identical stratified CV folds
- [ ] A paired statistical test is used to compare the top two models, not just their mean scores
- [ ] Nested cross-validation is correctly implemented for at least one tuned model
- [ ] Calibration is assessed, not just discrimination (AUC)
- [ ] The final memo explicitly states caveats and does not overclaim certainty

## Common pitfalls
- Tuning hyperparameters using the same CV folds used to report the final performance estimate (this is what nested CV exists to prevent).
- Declaring one model "the best" based on a difference smaller than the standard deviation across folds.
- Optimizing purely for AUC/accuracy while ignoring calibration, when the downstream use case needs trustworthy probabilities (e.g., to be combined with a clinical cost-benefit calculation).
- Using plain `KFold` on an imbalanced medical target, resulting in folds with wildly different class ratios.

## Stretch goals
- Add a cost-sensitive evaluation: assign a monetary/harm cost to false negatives vs. false positives and recompute the "best" model under an expected-cost metric instead of AUC.
- Perform a bootstrap confidence interval on your top model's AUC as an alternative to CV-based variance estimation, and compare the two approaches.
- Investigate whether an ensemble (simple averaging or stacking) of your top 2–3 models beats any single model under the same nested CV protocol.

## Further reading / concepts to research
- Nested cross-validation and why "CV inside CV" is necessary when tuning hyperparameters
- Calibration curves, Brier score, and Platt scaling / isotonic regression for recalibration
- Sensitivity, specificity, and the clinical framing of the ROC curve
