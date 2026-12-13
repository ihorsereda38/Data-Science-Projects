# 04. Simple & Multiple Linear Regression — House Price Prediction

**Tier:** Beginner (4/50) | **Estimated time:** 6–7 hours | **Prerequisites:** [03. Data Cleaning](../03_data-cleaning-messy-retail-sales/03_data-cleaning-messy-retail-sales.md)

## Objective
Build your first predictive model: predict house sale prices from property features, starting with a single-feature simple linear regression and extending to a multiple linear regression. Learn to fit, interpret, diagnose, and honestly evaluate a regression model — not just call `.fit()`.

## Why this matters
Linear regression is the simplest supervised learning model, but it teaches almost every concept you'll reuse forever: train/test splitting, coefficients and interpretation, residual diagnostics, and the difference between a model that fits and a model that generalizes. Skipping the fundamentals here to jump to "fancier" models is the single most common beginner mistake — this project makes sure you don't.

## The dataset
The Ames Housing dataset (a modern, richer replacement for the old Boston Housing dataset — available on Kaggle as "House Prices - Advanced Regression Techniques" or as the raw Ames dataset). ~1,460 rows, ~80 features covering lot size, quality ratings, square footage, year built, neighborhood, etc.

## Suggested tools
`pandas`, `numpy`, `matplotlib`, `seaborn`, `scikit-learn` (`LinearRegression`, `train_test_split`, `metrics`), `statsmodels` (for coefficient significance).

## Milestones
1. **Baseline understanding**: pick the single feature you believe correlates most with price (e.g., above-ground living area), plot it against price, and fit a simple linear regression by hand conceptually (slope/intercept) before using a library.
2. **Simple linear regression**: fit `price ~ living_area` with scikit-learn, plot the fitted line over the scatter plot, and report R² and RMSE on a held-out test set.
3. **Train/test split discipline**: properly split data before any fitting, and explain in writing why fitting on the full dataset and evaluating on the same data would be misleading.
4. **Feature selection for multiple regression**: choose 5–10 numeric and categorical features (one-hot encode categoricals), check for obvious multicollinearity with a correlation matrix or VIF.
5. **Multiple linear regression**: fit the multi-feature model, compare its R²/RMSE to the simple model, and interpret each coefficient in plain English (holding other variables constant).
6. **Residual diagnostics**: plot residuals vs. fitted values, a Q-Q plot of residuals, and residuals vs. each feature; identify violations of linearity, homoscedasticity, or normality.
7. **Statistical inference**: use `statsmodels.OLS` to get p-values and confidence intervals for each coefficient; identify which features are not statistically significant and discuss whether to drop them.
8. **Error analysis**: identify the 10 worst-predicted houses, look at what they have in common, and hypothesize why the model fails on them.

## Deliverables
- A notebook progressing from simple to multiple regression with clear section breaks.
- A results table comparing simple vs. multiple regression (R², RMSE, MAE) on the same test set.
- A residual diagnostics section with at least 3 diagnostic plots and written interpretation.
- A short "if I were advising a homeowner" summary of which features most affect price and by how much.

## Skills & concepts covered
- Simple and multiple linear regression
- Train/test splitting and why it matters
- One-hot encoding of categorical variables
- Multicollinearity and variance inflation factor (VIF)
- Coefficient interpretation ("holding all else constant")
- Residual diagnostics (linearity, homoscedasticity, normality)
- Evaluation metrics: R², RMSE, MAE, and their trade-offs
- Statistical significance of coefficients (p-values, confidence intervals)

## Time budget
- Baseline and simple regression: 1.5 hr
- Feature prep for multiple regression: 1.5 hr
- Fitting and interpreting multiple regression: 1.5 hr
- Residual diagnostics and statistical inference: 1.5 hr
- Error analysis and write-up: 1 hr

## Evaluation checklist
- [ ] Train/test split is performed before any fitting, with no leakage
- [ ] Simple and multiple regression results are directly compared on the same test set
- [ ] At least one multicollinearity check is performed and discussed
- [ ] Residual plots are produced and correctly interpreted (not just shown)
- [ ] Every reported coefficient has an accompanying plain-English interpretation
- [ ] The report distinguishes "the model predicts X" from "X causes Y"

## Common pitfalls
- Fitting on the full dataset and reporting in-sample R² as if it measures generalization.
- Interpreting a large coefficient as "important" without checking its scale (unscaled features make coefficients incomparable).
- Ignoring residual plots entirely and trusting R² alone — R² can look fine while assumptions are badly violated.
- One-hot encoding categorical variables without dropping one category (the dummy variable trap) when using `statsmodels.OLS`.

## Stretch goals
- Apply a log transform to the skewed target (`SalePrice`) and compare model performance and residual behavior before/after.
- Add polynomial or interaction terms for one or two features and see if they improve fit without overfitting.
- Compare your hand-picked feature set to one selected via a simple stepwise or correlation-threshold approach.

## Further reading / concepts to research
- The Gauss-Markov assumptions behind OLS regression
- Heteroscedasticity and why it invalidates standard error estimates
- The bias-variance trade-off (you'll meet it in every project from here on)
