# 06. Logistic Regression Classification — Customer Churn

**Tier:** Novice (6/50) | **Estimated time:** 6–7 hours | **Prerequisites:** [04. Linear Regression](../04_linear-regression-house-prices/04_linear-regression-house-prices.md), [05. SQL](../05_sql-ecommerce-business-insights/05_sql-ecommerce-business-insights.md)

## Objective
Build your first classification model: predict whether a telecom customer will churn (cancel their subscription) using logistic regression. Learn how classification differs from regression — different metrics, different diagnostics, and a probability-based output that needs a decision threshold.

## Why this matters
Most real-world "will X happen" business questions (churn, default, fraud, click, conversion) are classification problems, not regression problems. Logistic regression is the natural bridge from linear regression: same linear core, but wrapped for probabilities. Getting comfortable with class imbalance, thresholds, and the right metrics here prevents a very common beginner mistake — reporting "95% accuracy" on a problem where 95% of customers don't churn anyway.

## The dataset
The "Telco Customer Churn" dataset (Kaggle / IBM sample dataset), ~7,000 customers with demographic info, account/contract details (tenure, contract type, monthly charges), service subscriptions, and a binary churn label. Mildly imbalanced (~27% churn rate).

## Suggested tools
`pandas`, `scikit-learn` (`LogisticRegression`, `train_test_split`, `Pipeline`, `ColumnTransformer`), `matplotlib`, `seaborn`.

## Milestones
1. **EDA focused on the target**: explore how churn rate varies by contract type, tenure, monthly charges, and service add-ons; identify the 3–4 features that look most predictive before modeling anything.
2. **Preprocessing pipeline**: build a `ColumnTransformer` that scales numeric features and one-hot-encodes categoricals, wrapped in a `Pipeline` with the model — do this properly from the start rather than manually transforming columns.
3. **Baseline model**: fit a logistic regression on all features with default settings, and establish a naive baseline (always predict "no churn") to compare against.
4. **Metric selection**: compute accuracy, precision, recall, F1, and ROC-AUC on a held-out test set; explain in writing why accuracy alone is misleading here.
5. **Threshold analysis**: first decide which data you may use to choose the threshold, and write down why. The test set is only for the final check. Then plot the precision-recall curve and the ROC curve; pick a decision threshold different from the default 0.5 based on a stated business goal (e.g., "we'd rather over-flag churn risk than miss a churner") and justify it.
6. **Coefficient interpretation**: convert logistic regression coefficients to odds ratios and interpret at least 5 of them in plain business language.
7. **Class imbalance handling**: try `class_weight='balanced'` and compare its effect on precision/recall trade-offs against the unweighted model.
8. **Model comparison at the decision level**: for 10 real customers in the test set, show the predicted probability, chosen label, and actual outcome, and discuss where the model is wrong and why.

## Deliverables
- A notebook with a full `Pipeline`-based workflow from raw data to evaluated model.
- A metrics comparison table (baseline vs. logistic regression, default vs. tuned threshold, unweighted vs. class-weighted).
- ROC and precision-recall curves with a stated, justified operating threshold.
- A short memo to a "retention team" stakeholder: who should we target, and how confident should we be?

## Skills & concepts covered
- Logistic regression and the sigmoid/log-odds framing
- Preprocessing pipelines (`ColumnTransformer`, `Pipeline`) to avoid data leakage
- Classification metrics: accuracy, precision, recall, F1, ROC-AUC, PR-AUC
- Confusion matrices and how to read them
- Decision threshold tuning and precision/recall trade-offs
- Class imbalance basics and `class_weight`
- Odds ratios and coefficient interpretation for classification

## Time budget
- Target-focused EDA: 1 hr
- Pipeline construction: 1.5 hr
- Baseline model and metrics: 1.5 hr
- Threshold analysis and imbalance handling: 1.5 hr
- Interpretation and write-up: 1 hr

## Evaluation checklist
- [+] Preprocessing is done inside a `Pipeline`/`ColumnTransformer`, fit only on training data
- [+] A naive baseline is reported alongside the model for comparison
- [+] At least 4 classification metrics are reported, not just accuracy
- [+] A precision-recall curve is plotted and a threshold decision is explicitly justified
- [+] At least 5 coefficients are converted to odds ratios and interpreted
- [+] The stakeholder memo recommends a specific, actionable threshold/action

## Common pitfalls
- Reporting accuracy as the headline metric on an imbalanced target.
- Fitting the scaler/encoder on the full dataset before splitting (a classic and serious form of data leakage).
- Leaving the decision threshold at 0.5 without ever asking whether that matches the actual business cost of false positives vs. false negatives.
- Choosing the threshold on the test set (gate G2 of the evaluation checks this).
- Interpreting raw logistic regression coefficients as probabilities (they are log-odds; convert with `exp()` before talking about odds ratios).

## Stretch goals
- Engineer a "tenure bucket" and an "average monthly spend" feature and check if they improve performance.
- Add L1 (Lasso) regularization to the logistic regression and see which features get zeroed out.
- Calibrate your model's predicted probabilities (`CalibratedClassifierCV`) and check with a calibration plot whether "70% predicted probability" really means "70% of the time."

## Further reading / concepts to research
- Log-odds and the logit link function
- Why accuracy is a poor metric under class imbalance
- Data leakage: the difference between leakage from the target and leakage from preprocessing
