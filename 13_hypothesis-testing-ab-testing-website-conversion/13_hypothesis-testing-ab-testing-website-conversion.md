# 13. Hypothesis Testing & A/B Testing — Website Conversion Rate Experiment

**Tier:** Novice (13/50) | **Estimated time:** 7 hours | **Prerequisites:** [02. Descriptive Statistics](../02_descriptive-statistics-world-happiness/02_descriptive-statistics-world-happiness.md)

## Objective
Design, simulate, analyze, and correctly interpret an A/B test on website conversion rate — from pre-experiment power analysis through to a final go/no-go recommendation — the way you would actually run one at a product-focused company.

## Why this matters
A/B testing is the most common form of applied statistics in industry, and it is also where statistical misunderstanding causes the most expensive real-world mistakes: peeking at results early, ignoring statistical power, misinterpreting p-values, and running dozens of uncorrected comparisons until something looks "significant." This project treats the full experimental lifecycle — design, execution, analysis, decision — as a single discipline, not just a two-sample t-test.

## The dataset
You will primarily *simulate* your own A/B test data (this is intentional — it lets you know the ground truth and check whether your analysis recovers it). Generate synthetic user-level data for a control and treatment group with a specified true conversion rate difference. Optionally, pair this with a real public A/B test dataset (e.g., "Marketing A/B Testing" or "Ad A/B Testing" on Kaggle) to practice the same analysis on real, messier data.

## Suggested tools
`numpy`, `scipy.stats`, `statsmodels` (`proportions_ztest`, `power` module), `pandas`, `matplotlib`.

## Milestones
1. **Define the experiment**: write a one-paragraph experiment brief — hypothesis, primary metric (conversion rate), minimum detectable effect (MDE) you care about, and significance/power targets (e.g., α = 0.05, power = 0.8).
2. **Power analysis before running anything**: use `statsmodels.stats.power` to compute the required sample size per group given your baseline conversion rate, MDE, α, and power — and explain what happens to required sample size as MDE shrinks.
3. **Simulate the experiment**: generate synthetic binary conversion data for control and treatment groups at your computed sample size, with a known true effect baked in.
4. **Run the primary test**: perform a two-proportion z-test (and chi-squared test as a cross-check) comparing conversion rates, and report the p-value, confidence interval on the difference, and effect size.
5. **The peeking problem, demonstrated**: simulate what happens if you check results daily and stop as soon as p < 0.05 ("early stopping"), across many simulated experiments with *no true effect*; measure the inflated false-positive rate this produces compared to the nominal 5%.
6. **Multiple comparisons**: simulate testing 10 unrelated metrics at once (all with no true effect) and show how many appear "significant" by chance; apply a Bonferroni or Benjamini-Hochberg correction and show it restores the false-positive rate.
7. **Confidence intervals over point estimates**: for your real experiment result, report and interpret the confidence interval on the lift, not just the p-value — discuss what a business stakeholder should conclude if the interval is wide.
8. **Decision memo**: write the final go/no-go recommendation as you would deliver it to a product manager, including the statistical result, the practical/business significance, and any caveats (e.g., novelty effects, external validity, test duration).

## Deliverables
- A written pre-registration-style experiment brief completed *before* the analysis (mirroring the real practice of pre-registering hypotheses).
- A power analysis with a sample-size-vs-MDE sensitivity plot.
- Simulation results demonstrating the peeking problem's inflated false-positive rate (with a plot: cumulative false-positive rate vs. number of peeks).
- Simulation results demonstrating the multiple-comparisons problem and the effect of a correction method.
- A final decision memo with a clear recommendation and caveats.

## Skills & concepts covered
- Experimental design: hypotheses, primary metrics, minimum detectable effect
- Statistical power analysis and sample size calculation
- Two-proportion z-tests and chi-squared tests
- p-values, confidence intervals, and correct interpretation of both
- The optional stopping / peeking problem and why it inflates false positives
- The multiple comparisons problem and correction methods (Bonferroni, Benjamini-Hochberg)
- Statistical vs. practical significance in a business decision context

## Time budget
- Experiment design and power analysis: 1.5 hr
- Simulation and primary test: 1.5 hr
- Peeking problem simulation: 1.5 hr
- Multiple comparisons simulation: 1.5 hr
- Decision memo: 1 hr

## Evaluation checklist
- [ ] Sample size is computed via power analysis *before* data is simulated or collected
- [ ] The primary hypothesis test correctly reports p-value, confidence interval, and effect size together
- [ ] The peeking problem is demonstrated with a simulation showing quantitatively inflated false-positive rates
- [ ] A multiple-comparisons correction is applied and its effect is shown numerically
- [ ] The final memo distinguishes statistical significance from practical/business significance

## Common pitfalls
- Running the test until you see p < 0.05, then stopping — this is exactly the peeking problem you're meant to demonstrate is broken.
- Reporting a p-value with no confidence interval or effect size, leaving the reader unable to judge practical significance.
- Testing many secondary metrics and highlighting whichever one turned out "significant" (this is HARKing / p-hacking — the multiple comparisons milestone exists to make you feel this risk directly).
- Concluding "no significant difference" means "we proved there's no effect" — absence of significance is not evidence of absence, especially with low power.

## Stretch goals
- Implement a sequential testing method (e.g., a simple always-valid confidence sequence or Bayesian A/B testing with a Beta-Binomial model) that is explicitly designed to be safe to peek at, and compare its behavior to the naive peeking simulation.
- Extend the experiment to a guardrail-metric setup: track a secondary "guardrail" metric (e.g., page load time) alongside the primary metric and discuss how you'd handle a positive primary result with a negative guardrail signal.
- Run a real analysis on a public A/B testing dataset and write the same style of decision memo for it.

## Further reading / concepts to research
- Statistical power, Type I and Type II errors, and their relationship to sample size
- The "peeking problem" / optional stopping problem in sequential experimentation
- Benjamini-Hochberg false discovery rate control vs. Bonferroni family-wise error rate control
