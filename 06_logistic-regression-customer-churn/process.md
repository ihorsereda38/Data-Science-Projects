# Process log — 06 logistic regression churn

- 2026-12-16 · H1 · Knowledge check Q1 (threshold via CV) · leakage named; corrected "hurts training" → biases the test estimate; asked what out-of-fold predictions guarantee
- 2026-12-16 · H1 · Knowledge check Q2 (odds ratio → probability) · 0.85 are new odds, not a probability; asked to finish the conversion
- 2026-12-16 · H1 · Knowledge check Q3 (exp(coef) = OR) · answer restated the claim; asked to solve p=σ(z) for p/(1-p) and compare x vs x+1
- 2026-12-16 · H1 · Knowledge check Q4 (class_weight, AUC vs calibration) · asked what AUC depends on (ranking) and what reweighting does to the intercept
- 2026-12-16 · H2 · Knowledge check Q1 (2nd attempt) · explained out-of-fold predictions (each row predicted by a model that never saw it)
- 2026-12-16 · H1 · Knowledge check Q3 (2nd attempt) · logit derived correctly; asked to finish odds(x+1)/odds(x)
- 2026-12-16 · H1 · Knowledge check Q4 (2nd attempt) · intercept/mean-prob direction right; asked whether a constant shift of z changes the ranking, and what calibration means
