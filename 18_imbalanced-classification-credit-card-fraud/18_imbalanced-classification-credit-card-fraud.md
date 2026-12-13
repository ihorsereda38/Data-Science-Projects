# 18. Imbalanced Classification — Credit Card Fraud Detection

**Tier:** Intermediate (18/50) | **Estimated time:** 8 hours | **Prerequisites:** [06. Logistic Regression](../06_logistic-regression-customer-churn/06_logistic-regression-customer-churn.md), [09. Model Evaluation](../09_model-evaluation-cross-validation-medical-diagnosis/09_model-evaluation-cross-validation-medical-diagnosis.md)

## Objective
Detect fraudulent credit card transactions in a dataset where fraud accounts for well under 1% of records, and confront severe class imbalance head-on: resampling strategies, imbalance-aware metrics, and threshold selection under a real, asymmetric cost structure.

## Why this matters
Fraud, rare disease diagnosis, equipment failure, and churn-of-your-best-customers all share the same structural challenge: the thing you care about most is rare. Standard training and evaluation habits actively mislead you here — a model that never predicts fraud can still score 99.8% accuracy. This project builds the specific toolkit for extreme imbalance, and the cost-sensitive thinking required to turn a model into an actual business decision rule.

## The dataset
The "Credit Card Fraud Detection" dataset (Kaggle, ULB Machine Learning Group) — ~285,000 transactions with only ~492 (0.17%) labeled fraudulent, features are PCA-transformed for privacy plus `Time` and `Amount`. This extreme imbalance is the point of the exercise.

## Suggested tools
`pandas`, `scikit-learn`, `imbalanced-learn` (`SMOTE`, `RandomUnderSampler`, `imblearn.pipeline.Pipeline`), `matplotlib`.

## Milestones
1. **Confront the baseline trap**: fit a plain classifier with default settings, report accuracy, and show explicitly how misleading it is (e.g., accuracy stays high even if recall on fraud is near zero).
2. **Choose the right metrics up front**: define your evaluation metric(s) before further modeling — precision-recall AUC, recall at a fixed precision, or a custom expected-cost metric — and justify the choice given that false negatives (missed fraud) and false positives (blocking a legitimate transaction) have very different costs.
3. **Stratified, leak-free splitting**: ensure your train/validation/test splits preserve class ratio, and confirm any resampling is applied only to the training fold, never to validation/test data.
4. **Resampling strategies**: implement and compare random undersampling, SMOTE (synthetic oversampling), and a combined approach, always inside an `imblearn.Pipeline` so resampling happens correctly within cross-validation.
5. **Algorithm-level approaches**: compare resampling against `class_weight='balanced'` (or scale_pos_weight for boosted trees) as an alternative that doesn't touch the data distribution at all.
6. **Threshold selection under cost**: define an explicit cost matrix (e.g., cost of a missed fraud vs. cost of a false alarm), compute expected cost across a range of thresholds, and pick the threshold that minimizes expected cost rather than defaulting to 0.5.
7. **Precision-recall curve as the primary diagnostic**: plot precision-recall curves (not ROC curves, which can look deceptively good under extreme imbalance) for each approach, and use PR-AUC as your primary comparison metric.
8. **Final comparison and recommendation**: build a comparison table across (no resampling + default threshold), (no resampling + cost-optimal threshold), (SMOTE + cost-optimal threshold), (class-weighted + cost-optimal threshold), and recommend one approach with a stated expected cost.

## Deliverables
- A demonstrated "accuracy trap" example showing high accuracy with near-zero fraud recall.
- A resampling comparison table (undersampling, SMOTE, class-weighting) evaluated with PR-AUC and recall-at-fixed-precision.
- A cost-based threshold selection curve (expected cost vs. threshold) with your chosen operating point marked.
- A final recommendation memo stating the chosen approach, threshold, and its expected real-world cost/benefit trade-off.

## Skills & concepts covered
- Extreme class imbalance and why accuracy fails as a metric
- Resampling techniques: random undersampling, SMOTE, combined approaches
- Algorithm-level imbalance handling (`class_weight`, `scale_pos_weight`)
- Correct placement of resampling inside a cross-validation pipeline (avoiding resampling-induced leakage)
- Precision-recall curves and PR-AUC vs. ROC-AUC under imbalance
- Cost-sensitive threshold selection using an explicit cost matrix
- Recall-at-fixed-precision as a practical, stakeholder-friendly metric

## Time budget
- Baseline and accuracy-trap demonstration: 1 hr
- Metric definition and leak-free splitting: 1 hr
- Resampling strategy comparison: 2.5 hr
- Cost-based threshold selection: 1.5 hr
- Final comparison and write-up: 2 hr

## Evaluation checklist
- [ ] The accuracy trap is explicitly demonstrated with numbers, not just described
- [ ] Resampling is applied only within the training fold of each CV split, never on validation/test data
- [ ] PR-AUC (not just ROC-AUC) is reported and used as a primary comparison metric
- [ ] A cost matrix is explicitly defined and used to select the operating threshold
- [ ] At least three distinct imbalance-handling strategies are compared under identical evaluation conditions
- [ ] The final recommendation states an expected cost or business trade-off, not just a metric number

## Common pitfalls
- Applying SMOTE to the entire dataset before splitting into train/test, leaking synthetic near-duplicates of test-set minority examples into training.
- Reporting ROC-AUC as if it tells the whole story under 0.17% positive rate — ROC-AUC can look excellent while precision remains unusably low.
- Leaving the classification threshold at 0.5 by default when the true costs of false positives and false negatives are wildly asymmetric.
- Over-relying on SMOTE without comparing it against simpler alternatives (class weighting) that often perform comparably with less risk of generating unrealistic synthetic points.

## Stretch goals
- Try an anomaly-detection framing (e.g., Isolation Forest or a one-class SVM trained only on legitimate transactions) as an alternative to supervised classification, and compare its performance (a preview of [Project 23](../23_anomaly-detection-sensor-network-intrusion/23_anomaly-detection-sensor-network-intrusion.md)).
- Build a simple two-stage system: a cheap, high-recall first-pass filter followed by a more expensive, high-precision second-pass model, and evaluate the combined system's cost profile.
- Investigate concept drift: split the data temporally (fraud patterns often shift over time) and check whether a model trained on early transactions still performs well on later ones.

## Further reading / concepts to research
- SMOTE (Synthetic Minority Oversampling Technique) and its known failure modes (noisy synthetic points near class boundaries)
- The difference between ROC-AUC and PR-AUC, and precisely why PR-AUC is more informative under severe imbalance
- Cost-sensitive learning as a general framework, beyond just threshold tuning (e.g., cost-sensitive loss functions)
