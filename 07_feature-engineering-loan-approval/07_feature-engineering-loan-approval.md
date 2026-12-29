# 07. Feature Engineering Deep Dive — Loan Approval Prediction

**Tier:** Novice (7/50) | **Estimated time:** 9 hours (7 h project + 2 h BCI bridge) | **Prerequisites:** [06. Logistic Regression](../06_logistic-regression-customer-churn/06_logistic-regression-customer-churn.md)

## Objective
Hold the model constant (logistic regression) and vary only the features, to isolate and demonstrate how much feature engineering — not model choice — drives predictive performance on a loan approval dataset.

## Why this matters
Beginners often assume better performance comes from a fancier algorithm. In practice, thoughtful feature engineering usually beats algorithm swapping, especially on tabular data. This project deliberately keeps the model fixed so you can measure the true effect of feature work in isolation — a discipline that will make you a much sharper practitioner than jumping straight to gradient boosting.

## The dataset
The "Loan Prediction Problem Dataset" on Kaggle — includes applicant income, co-applicant income, loan amount, loan term, credit history, property area, employment, and marital/dependents status, with a binary approval label. 614 labeled rows, with real missing values. Don't take the larger "Loan Approval Classification Data" (45,000 rows): it is synthetic and seems to have no missing values, so milestone 2 wouldn't work. With so few rows, the AUC changes noticeably just by chance. That is why the comparison below needs repeated cross-validation.

## Suggested tools
`pandas`, `numpy`, `scikit-learn` (`LogisticRegression`, `Pipeline`), `category_encoders` (optional, for target/ordinal encoding), `matplotlib`.

## Milestones
1. **Establish a raw baseline**: fit logistic regression on the raw numeric columns only (no engineering, minimal preprocessing) and record its cross-validated ROC-AUC as your floor. Set the test set aside first. Use **repeated** stratified cross-validation and keep exactly the same splits for every later step.
2. **Missing value strategy as a feature**: instead of naive imputation, create "was_missing" indicator columns for features with meaningful missingness (e.g., missing credit history) and test whether the indicator itself is predictive.
3. **Numeric transformations**: create a debt-to-income-style ratio feature (loan amount / total income), log-transform skewed income and loan-amount features, and bucket loan term into categories; re-run the model after each change and log the AUC delta.
4. **Categorical encoding comparison**: encode categorical variables three different ways — one-hot, ordinal, and target/mean encoding (with proper cross-validation to avoid leakage) — and compare model performance for each encoding scheme.
5. **Interaction features**: manually construct 2–3 interaction terms you hypothesize matter (e.g., credit history × income) and test whether they improve performance over the additive model.
6. **Feature selection**: apply at least two selection methods (e.g., L1-regularization coefficient shrinkage and recursive feature elimination) and compare the feature subsets they choose.
7. **Ablation table**: build a single table showing cross-validated AUC for: raw baseline → + missingness indicators → + numeric transforms → + best encoding → + interactions → + feature selection, so the marginal value of each step is visible. For each step, also report how much the *change* in AUC varies across the splits, and say whether it is larger than chance.
8. **Final defensible feature set**: pick your final feature set based on the ablation results, refit, and evaluate on a held-out test set you have not touched until now.

## Deliverables
- A single ablation table (as a DataFrame or markdown table) showing AUC after each engineering step, in order.
- A notebook clearly separating each engineering step into its own labeled section, always re-using the same model and cross-validation scheme.
- A short write-up: which single feature engineering step helped the most, which helped the least or hurt, and which differences are too small to call.

## Skills & concepts covered
- Ablation-study methodology for isolating feature impact
- Missingness-as-signal (missing indicator features)
- Ratio, log, and binning transformations
- Categorical encoding strategies: one-hot, ordinal, target/mean encoding, and their leakage risks
- Cross-validated target encoding (fold-safe encoding)
- Interaction feature construction
- Feature selection: L1 shrinkage, recursive feature elimination (RFE)
- Rigorous, apples-to-apples model comparison via fixed cross-validation folds

## Time budget
- Baseline and missingness indicators: 1.5 hr
- Numeric transforms: 1.5 hr
- Encoding comparison: 1.5 hr
- Interactions and feature selection: 1.5 hr
- Ablation table and final evaluation: 1 hr
- BCI bridge: 2 hr

## Evaluation checklist
- [ ] The same model type and same cross-validation folds are used across every ablation step (only features change)
- [ ] Target/mean encoding is computed in a fold-safe way (no leakage from validation fold into encoding)
- [ ] The ablation table shows a monotonically logged history, not just a final number
- [ ] Every step is reported with its spread across the splits, and steps that don't help, hurt, or can't be told apart from chance are named honestly
- [ ] The final feature set is evaluated once on a test set that played no role in the ablation study

## Common pitfalls
- Computing target encoding on the full training set before cross-validation, leaking target information across folds.
- Changing the cross-validation splits between ablation steps, making comparisons invalid.
- Adding many interaction features "just in case" without testing each one's marginal value — this is how leakage and overfitting sneak in.
- Declaring a feature "important" based on one CV run without checking variance across folds/seeds.

## BCI bridge (≈ 2 h, after the main project)
*Uses two files from [B02](../B02_neuroscience-eeg-mne-basics/B02_neuroscience-eeg-mne-basics.md), milestone 10: `features_mi.csv` (mu and beta power, steps 2 and 5) and the saved clean epochs (steps 1, 3 and 4, which need the signals). Do this after B02.*

Repeat the core idea of this project (model fixed, only the features change) on motor-imagery EEG, using logistic regression and **run-grouped** cross-validation (`GroupKFold` with `run` as groups):
1. **Baseline**: log-variance of the band-pass filtered signal per channel (C3, Cz, C4).
2. **+ band split**: separate mu (8–12 Hz) and beta (13–30 Hz) log band power.
3. **+ relative power**: band power divided by total 4–40 Hz power (does it reduce between-trial scaling differences?).
4. **+ Hjorth parameters** (activity, mobility, complexity) per channel. Derive mobility and complexity from the signal's derivatives yourself.
5. **+ hemispheric asymmetry**: C3 − C4 log power, the EEG analogue of an interaction feature.

Build the same ablation table (mean ± SD AUC over 10 subjects) and answer: which step helps across subjects, and which helps only some? Every feature must be computed **from a single epoch only**. A feature that uses statistics across epochs (e.g. normalizing by the mean of all trials) is a leak unless it is fitted inside the CV pipeline.

## Stretch goals
- Repeat the entire ablation study with a different fixed model (e.g., a shallow decision tree) and see whether the same feature engineering steps help equally, revealing which improvements are model-agnostic vs. logistic-regression-specific.
- Use permutation importance on your final model to double-check that the features you engineered are actually being used, not just present.
- Try automated feature engineering (`featuretools` or manual deep feature synthesis) on a small subset and compare against your hand-crafted features.

## Further reading / concepts to research
- Target leakage vs. train-test leakage (they are different failure modes)
- Weight of Evidence (WOE) encoding, common in credit scoring
- The "no free lunch" intuition for why feature engineering often matters more than model choice on tabular data
