# 17. Gradient Boosting Machines — Kaggle-Style Tabular Competition

**Tier:** Intermediate (17/50) | **Estimated time:** 6.5 hours (shortened: 5 h project + 1.5 h BCI bridge) | **Prerequisites:** [08. Decision Trees & Random Forests](../08_decision-trees-random-forests-loan-default/08_decision-trees-random-forests-loan-default.md), [09. Evaluating BCI Decoders](../09_bci-decoder-evaluation-cross-validation/09_bci-decoder-evaluation-cross-validation.md)

## Objective
Enter (or replicate) a real Kaggle tabular competition and build a competitive gradient boosting solution using XGBoost and LightGBM, including proper cross-validation, early stopping, hyperparameter tuning, and ensembling — the modern default toolkit for structured/tabular ML.

## Why this matters
Gradient boosted trees (XGBoost, LightGBM, CatBoost) win the overwhelming majority of tabular ML competitions and are the default production choice for structured data at most companies. This project moves you from "I can fit a random forest" to "I can build a competition-grade model," including the practical tricks (early stopping, feature importance-driven iteration, ensembling) that separate a top-quartile solution from a mediocre one.

## The dataset
An active or past Kaggle "Playground Series" competition, or a well-known past competition with a public leaderboard for benchmarking (e.g., "House Prices - Advanced Regression Techniques," "Titanic," or a Playground Series tabular classification/regression episode). Prefer a competition with a public leaderboard so you can score your own submission against real competitors.

## Suggested tools
`pandas`, `numpy`, `XGBoost`, `LightGBM`, `scikit-learn` (`StratifiedKFold`/`KFold`, `Pipeline`), `optuna` (for hyperparameter tuning), `matplotlib`.

## Milestones
1. **Establish a solid baseline**: build a leak-free preprocessing pipeline and fit an out-of-the-box LightGBM/XGBoost model with default hyperparameters and 5-fold cross-validation; submit this baseline to get an initial leaderboard score.
2. **Feature engineering pass**: *(short version: only one paragraph on what you would try and how you would test it)* apply the ablation-study discipline from [Project 07](../07_feature-engineering-loan-approval/07_feature-engineering-loan-approval.md) — add engineered features one group at a time, always re-checking cross-validated score against the same folds.
3. **Early stopping done right**: configure early stopping using a validation fold *within* each CV fold (never the test/leaderboard set), and confirm your chosen number of boosting rounds is stable across folds.
4. **Hyperparameter tuning**: use `optuna` (or `GridSearchCV`/`RandomizedSearchCV`) to tune key parameters (learning rate, max depth/num leaves, subsample, colsample_bytree, regularization terms) with cross-validation, tracking the tuning history.
5. **Compare XGBoost vs. LightGBM**: run both libraries with comparably tuned hyperparameters on identical folds, and compare accuracy/score, training time, and memory usage.
6. **Feature importance and pruning**: *(short version: only one paragraph)* extract gain-based feature importance, try removing the bottom N% of features, and check whether this simplifies the model without hurting cross-validated score.
7. **Ensembling**: *(short version: only one paragraph on when an ensemble helps)* build a simple ensemble (weighted average or a small stacking model) combining your tuned XGBoost and LightGBM predictions, and confirm it beats either model alone on cross-validation.
8. **Final submission and leaderboard reflection**: generate your final submission file, submit it, and write a reflection comparing your CV score to your public leaderboard score — discussing any gap and what it implies about overfitting to CV.

## Deliverables
- A leak-free, reusable cross-validation + training pipeline (functions, not copy-pasted cells).
- A hyperparameter tuning log/history (e.g., an Optuna study export or a results table) showing the search trajectory.
- A model comparison table: baseline vs. tuned XGBoost vs. tuned LightGBM, all on identical CV folds.
- A submission file plus a written reflection on your CV-vs-leaderboard score gap.

## Skills & concepts covered
- Gradient boosting mechanics (sequential residual fitting, learning rate, shrinkage)
- XGBoost and LightGBM APIs and their key differences (leaf-wise vs. level-wise growth)
- Early stopping with a proper internal validation fold
- Automated hyperparameter optimization (Bayesian optimization via Optuna)
- Feature importance-driven pruning
- Simple ensembling (averaging, stacking) of multiple boosted models
- CV-vs-leaderboard (or CV-vs-holdout) gap analysis as an overfitting diagnostic

## Time budget
- Baseline pipeline and first submission: 1 hr
- Early stopping and hyperparameter tuning: 2 hr
- Library comparison: 1 hr
- Final submission, reflection and the three short paragraphs: 1 hr
- BCI bridge: 1.5 hr

## Evaluation checklist
- [ ] Cross-validation is leak-free (no target information crosses fold boundaries during feature engineering or early stopping)
- [ ] Hyperparameter tuning uses a documented search process, not manual trial-and-error alone
- [ ] XGBoost and LightGBM are compared under matched, fair conditions
- [ ] Milestones 2, 6 and 7 are each answered in one clear paragraph
- [ ] The CV-vs-leaderboard gap is discussed honestly, including if your CV was optimistic

## Common pitfalls
- Using the competition's public leaderboard as your tuning signal (repeatedly submitting to see what improves the score) — this leaks leaderboard information into your model choices exactly like tuning on a test set.
- Setting early stopping using the same fold used for final scoring, inflating your CV estimate.
- Chasing marginal hyperparameter gains for hours while ignoring much larger available gains from feature engineering.
- Building an ensemble from two highly correlated models (e.g., two XGBoost runs with slightly different seeds) and being surprised it barely helps — diverse models ensemble better than near-duplicates.

## Shortened scope (BCI path)
This project is **shortened** to ≈ 5 h in the [BCI roadmap](../BCI_ROADMAP.md): do milestones 1, 3, 4, 5 and 8 (baseline, early stopping inside CV, tuning, XGBoost vs. LightGBM, CV-vs-leaderboard reflection). Do milestones 2, 6 and 7 only as a short paragraph each, and skip the stretch goals. The deliverables, the checklist and the time budget above already show the short version, and the evaluation uses them as they are. Use the saved time for the bridge.

## BCI bridge (≈ 1.5 h): boosting vs. linear decoders on EEG features
1. Take the band-power features of BNCI2014_001 from project 09 / B04 (left vs. right, both sessions).
2. Compare LightGBM (early stopping inside each training fold) with shrinkage-LDA and with CSP + LDA from B04, within-session (run-grouped CV) and cross-session.
3. Test the difference across the 9 subjects (paired Wilcoxon, as in project 09).
4. Write 5–8 sentences: why do boosted trees, the default winner on tabular data, usually *not* beat linear decoders on EEG? Consider sample size per subject, feature structure (band power is roughly log-normal and linearly separable), and non-stationarity between sessions.

## Stretch goals
- Add CatBoost to the comparison, particularly if your dataset has many high-cardinality categorical features (CatBoost's native categorical handling is a real differentiator).
- Implement out-of-fold (OOF) stacking properly: generate OOF predictions from your base models and train a meta-model on top of them, rather than a simple weighted average.
- Analyze feature interactions using SHAP interaction values on your best model (a preview of [Project 25](../25_model-interpretability-shap-lime-credit-risk/25_model-interpretability-shap-lime-credit-risk.md)).

## Further reading / concepts to research
- The mathematical intuition behind gradient boosting as "fitting the residuals" via gradient descent in function space
- Leaf-wise vs. level-wise tree growth (LightGBM vs. XGBoost's default) and its speed/overfitting trade-offs
- Bayesian hyperparameter optimization (Tree-structured Parzen Estimator, as used by Optuna) vs. grid/random search
