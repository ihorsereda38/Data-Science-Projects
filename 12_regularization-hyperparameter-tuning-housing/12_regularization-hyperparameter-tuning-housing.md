# 12. Regularization & Hyperparameter Tuning — Ridge/Lasso Regression on Housing Data

**Tier:** Novice (12/50) | **Estimated time:** 8–9 hours (6–7 h project + 2 h BCI bridge) | **Prerequisites:** [04. Linear Regression](../04_linear-regression-house-prices/04_linear-regression-house-prices.md), [07. Feature Engineering](../07_feature-engineering-loan-approval/07_feature-engineering-loan-approval.md)

## Objective
Return to the house price prediction problem from Project 04, but this time deliberately create a high-dimensional, overfitting-prone feature set (via polynomial features and many categoricals), and use Ridge, Lasso, and Elastic Net regression to control it — building deep intuition for what regularization actually does, geometrically and practically.

## Why this matters
Regularization is one of the single most important and most misunderstood concepts in machine learning. It shows up everywhere — from linear models to neural network weight decay — as the primary tool for controlling the bias-variance trade-off. This project is designed to make overfitting happen on purpose, then show, side by side, how L1 and L2 penalties fix it differently (and why Lasso zeros out coefficients while Ridge only shrinks them).

## The dataset
Reuse the Ames Housing dataset from [Project 04](../04_linear-regression-house-prices/04_linear-regression-house-prices.md). This time, use most or all of its ~80 features, and deliberately expand the feature space further with polynomial and interaction terms so that you have meaningfully more features than a plain linear regression can handle gracefully.

## Suggested tools
`pandas`, `numpy`, `scikit-learn` (`Ridge`, `Lasso`, `ElasticNet`, `PolynomialFeatures`, `RidgeCV`, `LassoCV`, `GridSearchCV`), `matplotlib`.

## Milestones
1. **Engineer an overfitting-prone feature set**: one-hot encode all categorical variables and add second-degree polynomial/interaction terms for your top 8–10 numeric features, producing a feature matrix with well over 100 columns.
2. **Demonstrate overfitting**: fit plain (unregularized) linear regression on this expanded feature set; show the enormous gap between training R² and test R², and note any wildly large coefficients.
3. **Ridge regression sweep**: fit Ridge regression across a wide range of `alpha` values (e.g., logarithmically spaced from 0.01 to 10,000); plot a "regularization path" showing how each coefficient shrinks toward zero as alpha increases.
4. **Lasso regression sweep**: repeat the same sweep with Lasso, and plot its regularization path; explicitly compare it to Ridge's path and observe that Lasso coefficients hit exactly zero while Ridge's only shrink asymptotically.
5. **Elastic Net**: fit Elastic Net across a grid of both `alpha` and `l1_ratio`, and discuss when you'd prefer it over pure Ridge or pure Lasso (e.g., correlated feature groups).
6. **Proper hyperparameter selection**: use `RidgeCV`/`LassoCV` (or `GridSearchCV`) with cross-validation to select `alpha` rigorously, not by eyeballing the path plots, and report the chosen value with justification.
7. **Feature selection via Lasso**: report which features Lasso zeroed out at its optimal alpha, and sanity-check whether the surviving features make domain sense.
8. **Final comparison**: build a results table comparing unregularized regression, tuned Ridge, tuned Lasso, and tuned Elastic Net on the same held-out test set (R², RMSE, and number of non-zero coefficients).

## Deliverables
- A demonstrated overfitting case (train vs. test R² gap) on the expanded feature set.
- Ridge and Lasso regularization path plots (coefficient value vs. alpha), side by side.
- A cross-validated alpha selection curve (validation error vs. alpha) for at least Ridge and Lasso.
- A final comparison table across all four modeling approaches plus a short discussion of which you'd deploy and why.

## Skills & concepts covered
- Overfitting caused by high-dimensional / correlated features
- L2 (Ridge) and L1 (Lasso) regularization: geometric intuition and coefficient behavior
- Elastic Net as a blend of L1 and L2 penalties
- Regularization paths and how to read them
- Cross-validated hyperparameter selection (`RidgeCV`, `LassoCV`, `GridSearchCV`)
- Lasso as an implicit feature selection method
- The bias-variance trade-off, made concrete through a tunable knob (alpha)

## Time budget
- Feature expansion and overfitting demonstration: 1.5 hr
- Ridge and Lasso path analysis: 2 hr
- Elastic Net and hyperparameter selection: 1.5 hr
- Feature selection interpretation and final comparison: 1.5 hr
- Write-up: 0.5 hr
- BCI bridge: 2 hr

## Evaluation checklist
- [ ] Overfitting is explicitly demonstrated with a clear train/test performance gap before any regularization is applied
- [ ] Regularization paths are plotted for both Ridge and Lasso and their differing shrinkage behavior is explained
- [ ] Alpha is selected via cross-validation, not manual inspection of a single path plot
- [ ] Lasso's zeroed-out features are listed and sanity-checked for domain plausibility
- [ ] All four approaches (none, Ridge, Lasso, Elastic Net) are compared on the identical held-out test set

## Common pitfalls
- Forgetting to scale features before applying Ridge/Lasso — the penalty is applied per-coefficient, so unscaled features are penalized unfairly relative to their units.
- Selecting alpha by looking at which value "looks good" on the path plot rather than via proper cross-validation.
- Assuming Lasso's feature selection is stable — rerunning with slightly different data or a different alpha can select a different subset, especially among correlated features.
- Interpreting Ridge/Lasso coefficients the same way as unregularized OLS coefficients (their scale and interpretation shift because they're intentionally biased estimators).

## BCI bridge (≈ 2 h, after the main project): shrinkage in the n ≪ p regime
EEG decoders usually have more features than trials: e.g. 64 channels × 9 frequency bands = 576 features, but only 45 trials for one EEGMMIDB subject (about 22 per class).
1. Build such a feature matrix for one EEGMMIDB subject (log band power, 64 channels, 9 bands of 4 Hz between 4 and 40 Hz).
2. Compare under run-grouped CV: plain LDA, **shrinkage LDA** (`LinearDiscriminantAnalysis(solver="lsqr", shrinkage="auto")`, which uses the Ledoit-Wolf estimator), L2 logistic regression and L1 logistic regression.
3. For this step, switch to one session of one BNCI2014_001 subject (as in project 09), because EEGMMIDB has too few trials for a curve: left vs. right hand, 72 trials per class in 6 runs, 22 EEG channels × 9 bands = 198 features. Plot accuracy vs. number of training trials per class (10 → 60, still run-grouped) for each. Where does regularization matter most?
4. **The math behind it**: plot the eigenvalue spectrum of the sample covariance vs. the Ledoit-Wolf covariance of the training features. Explain why the smallest sample eigenvalues are underestimated (and the largest overestimated) when n is close to p, and why that hurts LDA, which inverts the covariance.
5. Which channels/bands survive in the L1 model? Compare with the sensorimotor theory from B02.

## Stretch goals
- Add polynomial degree as a second tunable hyperparameter (alongside alpha) and jointly grid-search both.
- Compare Lasso-selected features to the features selected via the Recursive Feature Elimination approach from [Project 07](../07_feature-engineering-loan-approval/07_feature-engineering-loan-approval.md).
- Implement Ridge regression's closed-form solution manually with `numpy` for a small feature set, and confirm it matches scikit-learn's output — this cements the linear algebra behind the penalty.

## Further reading / concepts to research
- The geometric intuition for why L1 penalties produce sparse solutions (diamond-shaped constraint region) while L2 does not (circular constraint region)
- Ridge regression's closed-form solution and how the penalty term modifies the normal equations
- The relationship between regularization and Bayesian priors (Ridge ≈ Gaussian prior, Lasso ≈ Laplace prior on coefficients)
