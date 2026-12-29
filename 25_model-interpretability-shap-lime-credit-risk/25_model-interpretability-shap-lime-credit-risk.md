# 25. Model Interpretability & Explainability — SHAP/LIME on a Black-Box Credit Model

> **Don't start this version.** It is the old text and will be replaced by a BCI project: interpreting neural decoders ([BCI_ROADMAP.md](../BCI_ROADMAP.md)). Some links and datasets below are out of date.

**Tier:** Intermediate (25/50) | **Estimated time:** 8 hours | **Prerequisites:** [17. Gradient Boosting](../17_gradient-boosting-tabular-competition/17_gradient-boosting-tabular-competition.md)

## Objective
Take a high-performing but opaque gradient boosting credit risk model and make it explainable — globally (what drives the model overall) and locally (why did it make this specific decision for this specific applicant) — using SHAP and LIME, and critically evaluate where these explanation methods agree, disagree, and can mislead.

## Why this matters
In regulated domains (credit, healthcare, insurance, hiring), "the model said so" is not a legally or ethically acceptable answer. Interpretability tools let you audit a black-box model's behavior, catch bugs and biases you'd otherwise miss, and build stakeholder trust. Equally important: these tools have real limitations and failure modes that a responsible practitioner must understand, not just apply blindly.

## The dataset
Reuse the loan/credit dataset from [Project 07](../07_feature-engineering-loan-approval/07_feature-engineering-loan-approval.md) or [Project 08](../08_decision-trees-random-forests-loan-default/08_decision-trees-random-forests-loan-default.md), paired with your best-performing gradient boosting model from [Project 17](../17_gradient-boosting-tabular-competition/17_gradient-boosting-tabular-competition.md) — the point of this project is explaining a model you already trust to perform well.

## Suggested tools
`shap`, `lime`, `scikit-learn`/`XGBoost`/`LightGBM`, `pandas`, `matplotlib`.

## Milestones
1. **Baseline global interpretation**: start with the model's built-in feature importance (gain/split-based) as a naive baseline, and note its known limitations (bias toward high-cardinality features, no directionality).
2. **SHAP global explanation**: compute SHAP values for the full test set, produce a SHAP summary plot (beeswarm), and interpret both feature importance ranking *and* directionality (does high income push toward approval or not, and by how much).
3. **SHAP dependence plots**: for your top 3 features, produce SHAP dependence plots, and identify at least one interaction effect visible as color-banding in the plot (e.g., the effect of income depends on employment status).
4. **SHAP local explanations**: pick 3 specific applicants — one clearly approved, one clearly denied, one borderline — and produce individual SHAP force/waterfall plots explaining each decision in a way a loan officer could relay to the applicant.
5. **LIME local explanations**: generate LIME explanations for the same 3 applicants, and directly compare them to the SHAP explanations — do they agree on which features mattered most?
6. **Stress-test the explanations**: perturb a borderline applicant's input slightly (e.g., change income by 5%) and check whether SHAP/LIME explanations remain stable or swing wildly — instability is itself an important finding.
7. **Bias/fairness audit using explanations**: check whether a protected or proxy attribute (e.g., zip code as a proxy for race, if present) has a nontrivial SHAP contribution, and discuss what that would mean for the model's fairness and legal defensibility.
8. **Explain-to-a-human deliverable**: write 3 short, plain-language adverse action notices (as required in real credit contexts) for the 3 example applicants, each grounded in the SHAP/LIME output rather than generic boilerplate.

## Deliverables
- A SHAP summary (beeswarm) plot with written global interpretation.
- SHAP dependence plots for the top 3 features, with at least one identified interaction effect.
- Local explanations (SHAP + LIME) for 3 representative applicants, compared side by side.
- A stability stress-test result for a borderline case.
- 3 plain-language, explanation-grounded "adverse action" style notices.

## Skills & concepts covered
- Global vs. local interpretability, and when each is needed
- SHAP values: Shapley-value-based feature attribution, summary/beeswarm/dependence/force plots
- LIME: local surrogate model explanations and their assumptions
- Comparing and reconciling disagreements between explanation methods
- Explanation stability/robustness as a diagnostic concern
- Using explanations to audit for proxy discrimination
- Translating technical explanations into stakeholder- or consumer-facing language

## Time budget
- Baseline importance and SHAP global explanation: 2 hr
- SHAP dependence plots: 1.5 hr
- Local explanations (SHAP + LIME) for 3 cases: 2 hr
- Stability stress test: 1 hr
- Fairness audit and plain-language write-up: 1.5 hr

## Evaluation checklist
- [ ] Both global (summary/dependence) and local (force/waterfall) SHAP explanations are produced
- [ ] LIME and SHAP explanations are directly compared for the same instances, with agreements/disagreements discussed
- [ ] At least one interaction effect is identified from a SHAP dependence plot
- [ ] Explanation stability is stress-tested with a small input perturbation
- [ ] A potential proxy-discrimination signal is explicitly checked for, even if the dataset doesn't contain an obvious protected attribute
- [ ] Plain-language explanations are grounded in actual SHAP/LIME values, not generic statements

## Common pitfalls
- Treating SHAP/LIME output as ground truth about the "real world" causal drivers of credit risk, when they only explain what the model learned (which may itself reflect biased training data).
- Using LIME with default settings without checking that its local linear surrogate actually fits well in the local neighborhood (a poor local fit produces a misleading explanation).
- Reporting global feature importance and calling it "done," skipping local explanations entirely — the two answer very different questions and both matter.
- Ignoring instability in explanations for borderline cases, when in a real regulated context this instability is itself a serious finding worth escalating.

## Stretch goals
- Compare SHAP explanations across two different model types (your gradient boosting model vs. the logistic regression from Project 07) trained on the same data, and discuss whether they tell the same story.
- Implement a simple counterfactual explanation ("what's the smallest change to this applicant's profile that would flip the decision?") and compare its usefulness to SHAP/LIME.
- Investigate SHAP interaction values (not just dependence plots) to formally quantify pairwise feature interactions.

## Further reading / concepts to research
- Shapley values' game-theoretic origin and why they're considered a "fair" attribution method
- The known critique that SHAP/LIME explain the model, not the world — and why that distinction matters practically
- Adverse action notice requirements under fair lending regulation (e.g., ECOA/Regulation B in the US) as real-world context for why this skill matters
