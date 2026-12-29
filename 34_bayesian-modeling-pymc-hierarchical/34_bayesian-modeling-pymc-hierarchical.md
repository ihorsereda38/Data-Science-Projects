# 34. Bayesian Modeling & Probabilistic Programming — Hierarchical Bayesian Models with PyMC

**Tier:** Advanced (34/50) | **Estimated time:** 10 hours | **Prerequisites:** [13. Hypothesis Testing — A/B and Neural Data](../13_hypothesis-testing-ab-and-neural-data/13_hypothesis-testing-ab-and-neural-data.md), [04. Linear Regression](../04_linear-regression-house-prices/04_linear-regression-house-prices.md)

## Objective
Rebuild a regression problem and an A/B test from a fully Bayesian perspective using probabilistic programming (PyMC), then extend to a hierarchical/multilevel model on grouped data (e.g., multiple stores or regions) — learning to reason in terms of full posterior distributions instead of single point estimates and p-values.

## Why this matters
Bayesian methods provide a coherent framework for incorporating prior knowledge, quantifying uncertainty as full distributions rather than single numbers, and naturally handling hierarchical/grouped data structures (partial pooling) that frequentist approaches handle awkwardly. Many modern data science teams use Bayesian methods specifically for A/B testing (often with the claim that peeking is safe, which you test here against your results from [Project 13](../13_hypothesis-testing-ab-and-neural-data/13_hypothesis-testing-ab-and-neural-data.md), milestone 3) and for multilevel business data (e.g., "each store has its own effect, but stores share information").

## The dataset
Two components: (1) reuse your simulated A/B test data from [Project 13](../13_hypothesis-testing-ab-and-neural-data/13_hypothesis-testing-ab-and-neural-data.md) for the Bayesian A/B testing portion; (2) a grouped/hierarchical dataset such as per-store or per-region sales data (e.g., the Rossmann Store Sales dataset from Project 31, aggregated to a store-level effect) for the hierarchical modeling portion.

## Suggested tools
`PyMC`, `ArviZ` (for posterior diagnostics and visualization), `numpy`, `matplotlib`.

## Milestones
1. **Bayesian coin-flip warm-up**: model a simple Beta-Binomial conversion rate estimation problem, choosing an explicit prior, computing the posterior analytically, and confirming your PyMC-sampled posterior matches the analytical solution — a sanity check before trusting the tool on harder problems.
2. **Bayesian A/B test**: model your Project 13 A/B test data with separate Beta-Binomial posteriors for control and treatment conversion rates, and compute the posterior distribution of the *difference* in conversion rates directly (not via a p-value).
3. **Probability statements, not p-values**: report "the probability that treatment beats control is X%" and "there's a Y% probability the lift is at least Z%" — statements a p-value literally cannot make. Then test the popular claim that you may look at such a probability at any time: simulate many tests in which A and B are equally good, look every day, and stop as soon as P(B better than A) is above 95 %. Predict first, then compare the share of false alarms with a single look at the end and with your peeking plot from Project 13.
4. **Simple Bayesian linear regression**: refit a regression problem (e.g., a subset of the housing data from Project 04) using PyMC with explicit priors on coefficients, and compare the resulting posterior means/credible intervals against the frequentist OLS point estimates and confidence intervals from Project 04.
5. **MCMC diagnostics**: for your regression model, check convergence diagnostics (R-hat, effective sample size, trace plots) using ArviZ, and understand what would tell you the sampler failed to converge.
6. **Hierarchical model — no pooling vs. complete pooling**: on your grouped store/region dataset, first fit completely separate models per group (no pooling) and a single combined model ignoring groups (complete pooling), and observe the instability of no-pooling estimates for groups with little data.
7. **Hierarchical model — partial pooling**: build a hierarchical (multilevel) model where each group has its own parameter but those parameters are drawn from a shared population-level distribution, and compare its per-group estimates against no-pooling and complete-pooling — especially for small-sample groups.
8. **Shrinkage visualization**: plot per-group estimates from all three approaches (no pooling, complete pooling, partial pooling) side by side, showing how partial pooling "shrinks" noisy small-group estimates toward the population mean while leaving well-supported large-group estimates relatively untouched.

## Deliverables
- A validated Beta-Binomial posterior (analytical vs. PyMC-sampled) for the warm-up problem.
- A Bayesian A/B test analysis with probability-of-improvement and credible interval statements.
- A Bayesian regression model with MCMC convergence diagnostics (R-hat, trace plots).
- A three-way comparison (no pooling, complete pooling, partial pooling) with a shrinkage visualization plot.

## Skills & concepts covered
- Bayesian inference fundamentals: priors, likelihood, posterior
- Probabilistic programming with PyMC and MCMC sampling
- Posterior-based probability statements vs. p-values and confidence intervals
- MCMC convergence diagnostics (R-hat, effective sample size, trace plots)
- Hierarchical/multilevel modeling and partial pooling
- Shrinkage estimation and its value for small-sample subgroups
- Credible intervals vs. confidence intervals (and their genuinely different interpretations)

## Time budget
- Bayesian warm-up and validation: 1.5 hr
- Bayesian A/B testing: 2 hr
- Bayesian regression and diagnostics: 2 hr
- No-pooling vs. complete-pooling baseline: 1.5 hr
- Hierarchical partial pooling model: 2 hr
- Shrinkage visualization and write-up: 1 hr

## Evaluation checklist
- [ ] The warm-up Beta-Binomial posterior is validated against its known analytical solution before trusting PyMC on harder problems
- [ ] The Bayesian A/B test produces genuine probability statements (e.g., "P(treatment > control)"), not a relabeled p-value
- [ ] MCMC convergence is explicitly checked (R-hat near 1.0, healthy trace plots) for every non-trivial model
- [ ] No-pooling, complete-pooling, and partial-pooling estimates are all computed and compared for the same grouped dataset
- [ ] Shrinkage is visualized and its effect on small vs. large groups is explicitly discussed

## Common pitfalls
- Reporting posterior results without checking MCMC convergence diagnostics first — an unconverged sampler can produce a confident-looking but meaningless posterior.
- Confusing a 95% credible interval with a 95% confidence interval — they have genuinely different interpretations (the credible interval directly states "95% probability the parameter is in this range" given the model and prior).
- Choosing priors carelessly and not checking their influence via a prior predictive check, especially with small datasets where the prior can dominate the posterior.
- Applying no-pooling to small groups and treating the resulting noisy, high-variance estimates as reliable, when partial pooling exists specifically to address this.

## Stretch goals
- Add a prior predictive check and a posterior predictive check to your regression model, visually confirming the model can generate data resembling what you actually observed.
- Extend the hierarchical model to two levels of grouping (e.g., store within region) and observe how partial pooling operates across nested levels.
- Compare several Bayesian stopping rules with daily looks (posterior probability, expected loss, Bayes factor). Which of them keep the share of false alarms under control, and at what price?

## Further reading / concepts to research
- Markov Chain Monte Carlo (MCMC) and the No-U-Turn Sampler (NUTS) used by PyMC
- The concept of "shrinkage" in hierarchical models and its connection to Ridge regression's regularization (both are forms of a prior pulling estimates toward a central value)
- Prior and posterior predictive checks as Bayesian model validation tools
