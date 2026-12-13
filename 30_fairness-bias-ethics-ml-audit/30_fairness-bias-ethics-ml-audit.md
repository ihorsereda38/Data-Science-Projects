# 30. Fairness, Bias & Ethics in ML — Auditing a Model for Discriminatory Bias

**Tier:** Advanced (30/50) | **Estimated time:** 9 hours | **Prerequisites:** [25. Model Interpretability](../25_model-interpretability-shap-lime-credit-risk/25_model-interpretability-shap-lime-credit-risk.md), [09. Model Evaluation](../09_model-evaluation-cross-validation-medical-diagnosis/09_model-evaluation-cross-validation-medical-diagnosis.md)

## Objective
Conduct a full fairness audit of a trained classifier on a dataset with documented historical bias concerns (recidivism risk scoring), measuring multiple, sometimes mutually incompatible fairness definitions, and then apply and evaluate bias mitigation techniques at the pre-processing, in-processing, and post-processing stages.

## Why this matters
Every classifier trained on historical human decisions risks encoding historical discrimination, and "removing the protected attribute" does not solve this (proxies remain). This project confronts the mathematically proven fact that multiple reasonable fairness definitions cannot all be satisfied simultaneously except in special cases — meaning fairness work requires an explicit, defensible value judgment, not just a metric to optimize.

## The dataset
The COMPAS Recidivism dataset (ProPublica's widely studied criminal justice risk-scoring dataset) — includes a risk score, actual reoffense outcome, and demographic attributes including race. This dataset is the basis of a well-known real-world fairness controversy, giving you a grounded, high-stakes case study rather than a synthetic toy example.

## Suggested tools
`pandas`, `scikit-learn`, `Fairlearn` or `AIF360` (IBM's AI Fairness 360 toolkit), `matplotlib`.

## Milestones
1. **Reproduce the base model and the controversy**: train a classifier predicting recidivism risk from the available features (excluding race, initially), and reproduce the core disparity ProPublica identified — compare false positive rates across racial groups.
2. **Measure multiple fairness definitions**: compute demographic parity (equal positive prediction rates across groups), equalized odds (equal true/false positive rates across groups), and predictive parity (equal precision across groups) — and show numerically that your model cannot satisfy all three simultaneously.
3. **Prove the impossibility isn't a bug**: explain, using your own numbers, why equalized odds and predictive parity are mathematically incompatible when base rates differ between groups (as they do here) — this is a foundational, provable result, not a modeling failure to "fix."
4. **Proxy discrimination check**: even with race excluded as a direct feature, check whether other features (e.g., zip code, prior arrest counts influenced by policing patterns) act as proxies by testing whether race can still be predicted from the remaining features with reasonable accuracy.
5. **Pre-processing mitigation**: apply a pre-processing bias mitigation technique (e.g., reweighing training examples, as in AIF360/Fairlearn) and measure its effect on both fairness metrics and overall predictive accuracy.
6. **In-processing mitigation**: apply an in-processing technique (e.g., a fairness-constrained classifier, such as Fairlearn's `ExponentiatedGradient` reduction) and compare its accuracy/fairness trade-off against the pre-processing approach.
7. **Post-processing mitigation**: apply a post-processing technique (e.g., group-specific threshold adjustment to equalize a chosen fairness metric) and compare all three mitigation strategies on a single accuracy-vs-fairness trade-off plot (a Pareto frontier).
8. **Make and defend a value judgment**: write a decision memo that explicitly states which fairness definition you would prioritize for this specific use case (risk scoring in criminal justice) and why, acknowledging what you are sacrificing by not satisfying the other definitions.

## Deliverables
- A reproduction of the core COMPAS disparity finding (false positive rate gap by race).
- A table showing that demographic parity, equalized odds, and predictive parity cannot all be simultaneously satisfied, with your actual computed numbers.
- A proxy discrimination test result (can race be predicted from "race-free" features?).
- An accuracy-vs-fairness Pareto frontier plot comparing pre-processing, in-processing, and post-processing mitigation.
- A decision memo defending a specific fairness priority for this use case.

## Skills & concepts covered
- Fairness metric definitions: demographic parity, equalized odds, predictive parity
- The mathematical impossibility of jointly satisfying incompatible fairness metrics under differing base rates
- Proxy discrimination and its detection
- Pre-processing, in-processing, and post-processing bias mitigation techniques
- Accuracy-vs-fairness trade-off analysis (Pareto frontiers)
- Ethical reasoning and defensible value judgments in algorithmic decision-making
- The real-world stakes and history of algorithmic bias in criminal justice

## Time budget
- Base model reproduction and disparity measurement: 1.5 hr
- Multiple fairness metric computation and impossibility demonstration: 1.5 hr
- Proxy discrimination check: 1 hr
- Pre-processing and in-processing mitigation: 2.5 hr
- Post-processing mitigation and Pareto frontier: 1.5 hr
- Decision memo: 1 hr

## Evaluation checklist
- [ ] The original ProPublica-style disparity (false positive rate gap by race) is reproduced with your own trained model
- [ ] At least 3 fairness definitions are computed, and their mutual incompatibility is demonstrated numerically, not just asserted
- [ ] A proxy discrimination test is conducted on "race-excluded" features
- [ ] All three mitigation stages (pre-, in-, post-processing) are implemented and compared on the same accuracy-vs-fairness trade-off
- [ ] The final memo makes an explicit, justified value judgment rather than claiming to have "solved" fairness

## Common pitfalls
- Believing that removing a protected attribute from the feature set removes bias — proxy features routinely reconstruct most of the excluded signal.
- Treating one fairness metric as objectively "the correct one" without acknowledging the impossibility result and the value judgment it forces.
- Reporting a mitigation technique's fairness improvement without also reporting its accuracy cost — every mitigation approach here involves a real trade-off, and hiding one side is misleading.
- Reducing this project to "computing metrics" without grappling with the actual, serious real-world stakes and disagreement about the COMPAS case.

## Stretch goals
- Extend the audit to intersectional subgroups (e.g., race × gender) rather than single protected attributes, and discuss how fairness gaps can hide or amplify at the intersection.
- Implement a counterfactual fairness check: for a given individual, would the prediction change if only their race were different (holding all "legitimate" features fixed)?
- Research and summarize how the actual COMPAS tool's vendor (Northpointe/Equivant) responded to the ProPublica analysis, and evaluate the strength of their counter-argument (predictive parity vs. equalized odds) given what you've now measured yourself.

## Further reading / concepts to research
- The Chouldechova/Kleinberg-Mullainathan-Raghavan impossibility results on fairness metric incompatibility
- ProPublica's original "Machine Bias" investigation and Northpointe's rebuttal
- The distinction between individual fairness and group fairness definitions
