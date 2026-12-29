# 40. Uplift Modeling & Heterogeneous Treatment Effects — Marketing Campaign Optimization

> **Dropped.** This project is no longer part of the plan ([BCI_ROADMAP.md](../BCI_ROADMAP.md)). You don't need to do it.

**Tier:** Expert (40/50) | **Estimated time:** 11 hours | **Prerequisites:** [26. Causal Inference](../26_causal-inference-propensity-score-matching/26_causal-inference-propensity-score-matching.md), [17. Gradient Boosting](../17_gradient-boosting-tabular-competition/17_gradient-boosting-tabular-competition.md)

## Objective
Move beyond estimating a single *average* treatment effect (Project 26) to estimating *individual-level* treatment effects — who specifically benefits from a marketing campaign, who is indifferent, and who is actually harmed by it (the "sleeping dogs" who convert less if targeted) — using uplift modeling and meta-learner frameworks.

## Why this matters
The average treatment effect can be a misleading guide for targeting decisions: it can be positive overall while masking large subgroups with zero or negative effect. Uplift modeling directly optimizes for "who should we treat" rather than "does treatment work on average," which is exactly the question marketing, medical, and policy targeting decisions actually need answered. This is a genuinely difficult problem because the fundamental quantity you want (an individual's effect) is never directly observable for any single unit.

## The dataset
A dataset with a randomized treatment and observed outcome, ideally with treatment/control randomization so you don't need to redo the confounding-correction work from Project 26 — the "Criteo Uplift Modeling Dataset" (large-scale, real, publicly available) or the "Hillstrom Email Marketing" dataset (smaller, widely used in uplift modeling tutorials) both work well.

## Suggested tools
`scikit-learn`, `causalml` or `EconML` (Microsoft's causal inference/uplift library), `pandas`, `matplotlib`.

## Milestones
1. **Frame the fundamental problem**: write out explicitly why individual treatment effect is never directly observable (you only ever see one of the two potential outcomes for any individual — the "fundamental problem of causal inference") and how this constrains what any uplift method can actually validate against.
2. **Naive approach and its flaw**: train separate outcome models on treatment and control groups (the "T-learner"/two-model approach) and compute predicted uplift as the difference in their predictions; then identify and demonstrate this approach's known weakness (models trained on different-sized/different-distribution subsets can have differential bias that masquerades as uplift).
3. **S-learner comparison**: train a single model with treatment as a feature (the "S-learner") and derive uplift by flipping the treatment feature at inference time; compare its predicted uplift distribution against the T-learner's.
4. **X-learner or class transformation method**: implement a more robust meta-learner (X-learner, or the class transformation/"revert label" trick for binary outcomes) and compare its uplift predictions against the simpler S/T-learner approaches.
5. **Uplift-specific evaluation — the Qini curve**: since ground-truth individual uplift is unobservable, evaluate your models using the Qini curve/AUUC (Area Under the Uplift Curve) on a held-out randomized test set, which is the standard way to validate ranking quality without ever seeing true individual effects.
6. **Identify all four segments**: using your best uplift model, categorize customers into the four canonical uplift quadrants — persuadables (respond positively to treatment), sure things (convert regardless), lost causes (never convert), and sleeping dogs (convert less if treated) — and estimate the relative size of each segment.
7. **Business targeting simulation**: simulate the business impact of targeting only the top-K% by predicted uplift (versus targeting everyone, versus a random sample) using your held-out test data's actual outcomes, and quantify the expected efficiency gain (e.g., same total conversions with what fraction of the customers/marketing spend).
8. **Sleeping dogs deep dive**: for the subgroup your model flags as "sleeping dogs" (negative uplift), profile their characteristics and discuss a concrete business recommendation (e.g., explicitly exclude them from the campaign) with an estimate of the harm avoided.

## Deliverables
- A written explanation of the fundamental problem of causal inference and its implications for uplift model validation.
- A comparison of T-learner, S-learner, and X-learner (or class transformation) predicted uplift distributions.
- A Qini curve / AUUC evaluation comparing all meta-learners against a random-targeting baseline.
- A four-quadrant segment breakdown (persuadables, sure things, lost causes, sleeping dogs) with relative sizes.
- A business targeting simulation quantifying efficiency gains from uplift-based targeting vs. targeting everyone.

## Skills & concepts covered
- The fundamental problem of causal inference (individual effects are fundamentally unobservable)
- Meta-learner frameworks for heterogeneous treatment effect estimation: S-learner, T-learner, X-learner
- Qini curves and Area Under the Uplift Curve (AUUC) as uplift-specific evaluation metrics
- The four-quadrant uplift segmentation (persuadables, sure things, lost causes, sleeping dogs)
- Translating individual-level treatment effect estimates into a targeting policy
- Business simulation of a targeting policy's efficiency gain using held-out randomized data

## Time budget
- Problem framing and T-learner: 2 hr
- S-learner comparison: 1.5 hr
- X-learner/class transformation: 2 hr
- Qini curve evaluation: 2 hr
- Segment identification: 1.5 hr
- Business simulation and sleeping dogs analysis: 2 hr

## Evaluation checklist
- [ ] The fundamental unobservability of individual treatment effects is explicitly acknowledged and its implications for validation are discussed
- [ ] At least three meta-learner approaches (S, T, and X-learner or class transformation) are implemented and compared
- [ ] Qini curves/AUUC are used as the primary evaluation method, computed correctly on a randomized held-out set
- [ ] All four uplift quadrants are identified with relative segment sizes reported
- [ ] A business targeting simulation quantifies a concrete efficiency gain using real held-out outcomes, not just predicted uplift scores

## Common pitfalls
- Attempting to validate individual-level uplift predictions against "ground truth" — this doesn't exist; the Qini curve exists specifically to work around this fundamental limitation.
- Using a non-randomized dataset for uplift modeling without addressing confounding first (uplift modeling assumes/requires the treatment assignment mechanism is known, ideally randomized, unlike the observational setting in Project 26).
- Treating the T-learner's uplift estimate as reliable without checking for differential model bias between the treatment and control models, especially with imbalanced treatment/control group sizes.
- Ignoring the "sleeping dogs" segment — a targeting policy that ignores negative-uplift customers can actively destroy value even while looking good on average metrics.

## Stretch goals
- Implement an uplift tree/uplift random forest (a tree-based method that splits directly on uplift rather than outcome, using `causalml`'s implementation) and compare against the meta-learner approaches.
- Extend to a continuous or multi-valued treatment (e.g., discount size: 0%, 10%, 20%) instead of a simple binary treated/control setup.
- Investigate how your uplift model's targeting recommendation changes under a budget constraint (e.g., "we can only afford to target 20% of customers") using an integer optimization or simple greedy ranking approach.

## Further reading / concepts to research
- Rubin's potential outcomes framework and the fundamental problem of causal inference in more depth
- The Qini coefficient's mathematical definition and its relationship to the Gini coefficient/ROC-AUC family of ranking metrics
- Meta-learner theory (Künzel et al.'s original S/T/X-learner paper) and when each is preferred based on treatment group size and effect heterogeneity
