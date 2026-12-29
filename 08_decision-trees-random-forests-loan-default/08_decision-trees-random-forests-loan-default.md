# 08. Decision Trees & Random Forests — Loan Default Prediction

**Tier:** Novice (8/50) | **Estimated time:** 9 hours (7 h project + 2 h BCI bridge) | **Prerequisites:** [07. Feature Engineering](../07_feature-engineering-loan-approval/07_feature-engineering-loan-approval.md)

## Objective
Move from linear models to tree-based models. Build a single decision tree first (for interpretability and intuition), then a random forest, on a loan default dataset, and understand exactly what an ensemble buys you over a single tree — and what it costs.

## Why this matters
Tree-based models are the workhorse of tabular machine learning and behave very differently from linear models: no scaling needed, natural handling of nonlinearity and interactions, but a real tendency to overfit if left unchecked. Understanding a single tree deeply (you can literally draw it) before moving to forests gives you the intuition to debug and tune ensembles later instead of treating them as a black box.

## The dataset
A loan default dataset such as "Give Me Some Credit" (Kaggle) or "Lending Club Loan Data" (a subset, since the full dataset is very large) — includes borrower financial features (income, debt ratio, number of open credit lines, delinquency history) and a binary default/charge-off label. Aim for 20,000–150,000 rows depending on the version.

## Suggested tools
`pandas`, `scikit-learn` (`DecisionTreeClassifier`, `RandomForestClassifier`, `GridSearchCV`), `graphviz` or `sklearn.tree.plot_tree` for visualization, `matplotlib`.

## Milestones
1. **Fit an unconstrained tree**: set a test set aside first and don't use it before milestone 7. Fit a `DecisionTreeClassifier` with no depth limit, check train vs. validation AUC, and observe the overfitting gap directly.
2. **Visualize and read the tree**: plot the top 3 levels of the tree and manually trace one prediction path from root to leaf, explaining the decision in plain language.
3. **Pruning via hyperparameters**: systematically vary `max_depth`, `min_samples_leaf`, and `min_samples_split`; plot train vs. validation AUC as a function of `max_depth` to visually find the overfitting elbow.
4. **Cost-complexity pruning**: use `cost_complexity_pruning_path` to find the optimal `ccp_alpha`, and compare this principled pruning approach to your manual hyperparameter search.
5. **From tree to forest**: fit a `RandomForestClassifier` with default settings and compare its cross-validated AUC directly against your best single pruned tree.
6. **Understand the ensemble mechanism**: explain in writing (supported by a small experiment) why averaging many high-variance trees over bootstrap samples with random feature subsets reduces variance without much increase in bias.
7. **Hyperparameter tuning at scale**: run a `GridSearchCV` or `RandomizedSearchCV` over `n_estimators`, `max_depth`, `max_features`, and `min_samples_leaf`, using proper cross-validation. Choose your final model from these results, then evaluate it **once** on the test set.
8. **Feature importance and out-of-bag evaluation**: extract and plot built-in feature importances (and compare to permutation importance), and compute out-of-bag (OOB) score as a "free" validation estimate; compare it to your cross-validated score.

## Deliverables
- A notebook showing the single-tree overfitting curve (train vs. validation AUC by depth) as a clear plot.
- A visualized decision tree (top few levels) with an annotated example prediction path.
- A comparison table: single unpruned tree vs. best pruned tree vs. default random forest vs. tuned random forest, each with train and cross-validated AUC, plus the test AUC of the final model only.
- A feature importance plot (built-in and permutation-based) with written interpretation of the top 5 features.

## Skills & concepts covered
- Decision tree construction and splitting criteria (Gini impurity, entropy)
- Overfitting diagnosis via train/validation curves
- Pruning strategies: hyperparameter-based and cost-complexity pruning
- Bagging and the random forest mechanism (bootstrap sampling, random feature subsets)
- Bias-variance trade-off in a concrete, visual form
- Grid search / randomized search for hyperparameter tuning
- Out-of-bag (OOB) error estimation
- Built-in vs. permutation feature importance, and why they can disagree

## Time budget
- Unconstrained tree and visualization: 1.5 hr
- Pruning and cost-complexity analysis: 1.5 hr
- Random forest fitting and comparison: 1.5 hr
- Hyperparameter tuning: 1.5 hr
- Feature importance and write-up: 1 hr
- BCI bridge: 2 hr

## Evaluation checklist
- [ ] The overfitting gap of an unconstrained tree is shown quantitatively (train vs. validation AUC)
- [ ] At least one tree is visualized and one prediction path is manually traced and explained
- [ ] Cost-complexity pruning is applied and compared to manual hyperparameter pruning
- [ ] The test set is used once, for the final model, after all choices are made
- [ ] Random forest is tuned via proper cross-validated search, not just left at defaults
- [ ] Built-in and permutation feature importance are both computed and their differences discussed
- [ ] OOB score is compared to cross-validated score and any discrepancy is explained

## Common pitfalls
- Fitting a deep, unconstrained tree and reporting its impressive training accuracy without checking performance on data it hasn't seen.
- Trusting built-in Gini-based feature importance blindly — it's biased toward high-cardinality features; permutation importance is the sanity check.
- Tuning hyperparameters using the test set instead of a separate validation set or cross-validation, silently leaking test information into your model choice.
- Assuming random forests can't overfit — they can, especially with very deep trees and too few estimators; always verify with a validation curve.

## BCI bridge (≈ 2 h, after the main project)
*Uses `features_mi.csv` and the saved clean epochs from [B02](../B02_neuroscience-eeg-mne-basics/B02_neuroscience-eeg-mne-basics.md), milestone 10.*

1. Fit a random forest on the motor-imagery band-power features of each subject and compare it with your project 07 logistic regression under the same **run-grouped** CV.
2. **Importance vs. neurophysiology**: `features_mi.csv` only has channels over the motor cortex. As a control, compute mu and beta power of two frontal channels (e.g. Fp1 and Fp2) from the saved epochs and add them. Then plot impurity-based and permutation importances per channel and band. Do C3/C4 mu and beta come out on top, as ERD theory predicts? If a frontal channel wins, what would you suspect (hint: eyes)?
3. **The OOB trap**: compare the out-of-bag score with run-grouped CV accuracy. The OOB score treats every trial as independent, so trials from the same run end up in "out-of-bag" sets of trees trained on their neighbours. Quantify the optimism and explain it in two sentences. This is the bridge into project 09.

## Stretch goals
- Add an Extra Trees (`ExtraTreesClassifier`) comparison and discuss how extra randomization changes the bias-variance trade-off versus a standard random forest.
- Plot a partial dependence plot for your top 2 features to visualize the shape of their relationship with default risk.
- Profile training time vs. `n_estimators` and discuss the diminishing-returns trade-off between compute cost and marginal AUC gain.

## Further reading / concepts to research
- Gini impurity vs. entropy as splitting criteria
- Bootstrap aggregation (bagging) and why it specifically reduces variance
- Partial dependence plots and individual conditional expectation (ICE) curves
