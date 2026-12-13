# 26. Causal Inference — Estimating Treatment Effects with Propensity Score Matching

**Tier:** Intermediate (26/50) | **Estimated time:** 8–9 hours | **Prerequisites:** [13. Hypothesis Testing & A/B Testing](../13_hypothesis-testing-ab-testing-website-conversion/13_hypothesis-testing-ab-testing-website-conversion.md), [06. Logistic Regression](../06_logistic-regression-customer-churn/06_logistic-regression-customer-churn.md)

## Objective
Estimate the causal effect of a "treatment" (e.g., a marketing email campaign, a discount, a training program) on an outcome using **observational** data — where, unlike Project 13's clean randomized A/B test, you cannot randomize and must instead correct for confounding using propensity score matching and related methods.

## Why this matters
Most real-world business questions ("did the loyalty program increase spend?" "did the training reduce turnover?") can't be answered with a randomized experiment after the fact — you only have observational data where treated and untreated groups differ systematically. Naively comparing group averages produces confounded, often wildly wrong conclusions. Causal inference from observational data is one of the highest-leverage, most misunderstood skills in applied data science.

## The dataset
A dataset with a clear binary "treatment" and outcome plus confounding covariates — use a marketing dataset (e.g., a Kaggle "marketing campaign" or "customer retention program" dataset) where you can define treatment = "received the intervention," outcome = a business metric (spend, retention, conversion). Alternatively, use a semi-synthetic setup: take a clean dataset and simulate a non-random treatment assignment yourself (this lets you know the true effect and check whether your method recovers it).

## Suggested tools
`pandas`, `numpy`, `scikit-learn` (`LogisticRegression` for propensity scores), `causalinference` or `DoWhy` (optional), `statsmodels`, `matplotlib`.

## Milestones
1. **The naive (wrong) comparison first**: compute the raw difference in outcome between treated and untreated groups with no adjustment, and identify at least 2 plausible confounders that could fully or partially explain this "effect."
2. **Estimate propensity scores**: fit a logistic regression predicting treatment assignment from observed covariates (the propensity score = P(treatment | covariates)), and plot the propensity score distributions for treated vs. untreated groups.
3. **Check common support (overlap)**: verify that treated and untreated groups have overlapping propensity score ranges; identify and discuss any regions with poor overlap where causal claims would be unreliable.
4. **Perform matching**: match each treated unit to its nearest-propensity-score untreated unit (nearest-neighbor matching, with or without a caliper), and assess match quality via standardized mean differences of covariates before vs. after matching.
5. **Estimate the treatment effect on matched data**: compute the average treatment effect on the treated (ATT) using the matched sample, and compare it to the naive unadjusted difference from Milestone 1.
6. **Sensitivity and alternative methods**: re-estimate the effect using at least one alternative approach — inverse probability weighting (IPW) or a regression-adjustment approach — and check whether your conclusion is robust across methods.
7. **Balance diagnostics**: produce a "Love plot" (standardized mean difference per covariate, before vs. after matching) to visually confirm covariate balance was achieved.
8. **Honest limitations section**: write an explicit discussion of the unconfoundedness/ignorability assumption underlying your entire analysis — what unobserved confounder could invalidate your causal claim, and how would you argue it's unlikely (or acknowledge you can't rule it out)?

## Deliverables
- A naive vs. adjusted effect comparison, clearly showing how much the estimate changes after correcting for confounding.
- A propensity score overlap plot and a covariate balance ("Love") plot before/after matching.
- Treatment effect estimates from at least two methods (matching + one of IPW/regression adjustment), compared side by side.
- A written limitations section addressing the unconfoundedness assumption honestly.

## Skills & concepts covered
- Confounding and why naive group comparisons on observational data are unreliable
- Propensity scores and the logic of "adjusting for the probability of treatment"
- Nearest-neighbor propensity score matching and caliper choice
- Common support / overlap diagnostics
- Average Treatment Effect on the Treated (ATT) vs. Average Treatment Effect (ATE)
- Inverse probability weighting (IPW) as an alternative to matching
- Covariate balance diagnostics (standardized mean differences, Love plots)
- The unconfoundedness (ignorability) assumption and its untestable nature

## Time budget
- Naive comparison and confounder identification: 1 hr
- Propensity score estimation and overlap check: 2 hr
- Matching and balance diagnostics: 2 hr
- Alternative method (IPW/regression adjustment) and comparison: 2 hr
- Limitations write-up: 1.5 hr

## Evaluation checklist
- [ ] A naive, unadjusted comparison is shown first and explicitly contrasted with the adjusted estimate
- [ ] Common support/overlap is checked and any violation is discussed, not ignored
- [ ] Covariate balance is verified quantitatively (standardized mean differences) after matching, not assumed
- [ ] At least two causal estimation methods are compared for robustness
- [ ] The unconfoundedness assumption is explicitly named and critically discussed, including what could break it

## Common pitfalls
- Treating propensity score matching as if it "proves causation" — it only removes confounding from *observed* covariates; unobserved confounders remain a fundamental threat.
- Skipping the overlap/common-support check and reporting an effect estimate in a region with essentially no comparable untreated units.
- Confusing ATT (effect on those who were treated) with ATE (effect if everyone were treated) — they can differ substantially and answer different business questions.
- Matching on too few covariates, missing an important confounder that a domain expert would immediately flag.

## Stretch goals
- If using the semi-synthetic setup with a known true effect, quantify exactly how close your matched estimate came to ground truth, and repeat with varying degrees of confounding strength to see when the method breaks down.
- Implement a simple sensitivity analysis (e.g., Rosenbaum bounds) to quantify how strong an unobserved confounder would need to be to overturn your conclusion.
- Try `DoWhy`'s explicit causal graph framework to formalize your assumptions and compare its estimate to your manual propensity score matching implementation.

## Further reading / concepts to research
- The potential outcomes framework (Rubin Causal Model) and its notation (Y(1), Y(0))
- Directed Acyclic Graphs (DAGs) for reasoning about confounders, colliders, and mediators
- Rosenbaum bounds and sensitivity analysis for hidden bias in observational studies
