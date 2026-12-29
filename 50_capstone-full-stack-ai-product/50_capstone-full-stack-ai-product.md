# 50. Capstone — Full-Stack AI Product: From Raw Data to Deployed, Monitored, A/B-Tested Product

> **Don't start this version.** It is the old text and will be replaced by a BCI project: the BCI capstone ([BCI_ROADMAP.md](../BCI_ROADMAP.md)). Some links and datasets below are out of date.

**Tier:** Expert / Capstone (50/50) | **Estimated time:** 20+ hours (multi-week) | **Prerequisites:** This project deliberately draws on nearly everything in the curriculum — most directly [16](../16_eeg-bci-monitoring-dashboard/16_eeg-bci-monitoring-dashboard.md), [24](../24_etl-pipeline-airflow/24_etl-pipeline-airflow.md), [39](../39_mlops-foundations-cicd-deployment/39_mlops-foundations-cicd-deployment.md), [13](../13_hypothesis-testing-ab-and-neural-data/13_hypothesis-testing-ab-and-neural-data.md), [26](../26_causal-inference-propensity-score-matching/26_causal-inference-propensity-score-matching.md), [49](../49_end-to-end-mlops-platform/49_end-to-end-mlops-platform.md).

## Objective
Pick a real problem you personally care about, and take it the *entire* way: from an original idea and a data collection/sourcing plan, through EDA, modeling, deployment as a working application, live monitoring, and a rigorous A/B test measuring genuine business/user impact — culminating in a portfolio piece that demonstrates you can own a data science problem end-to-end, not just execute an assigned modeling task.

## Why this matters
Every prior project handed you a dataset, a task, and a fairly narrow scope. Real data science work rarely starts that way — it starts with an ambiguous problem, requires you to define the metric that matters, decide what data to collect or source, choose (and defend) your own scope, and ultimately prove your work had a measurable effect. This capstone is intentionally open-ended and intentionally the largest project in this curriculum, because synthesizing everything you've learned into one coherent, deployed system is the single best preparation for what a high-level data scientist actually does day to day.

## The dataset
There is no prescribed dataset. Choose a problem where you can either source existing data or collect it yourself (reusing your [Project 15](../15_neural-dataset-construction-bids/15_neural-dataset-construction-bids.md) skills if needed). Good capstone shapes include: a personalized recommendation tool for a hobby/interest you have, a prediction tool solving a real inefficiency you've noticed, or a monitoring/analytics tool for a small dataset you can genuinely keep growing (e.g., your own habit-tracking data, a local community's public data, a niche domain you're passionate about). The requirement is that the problem is real enough that "did this actually work" is a meaningful question.

## Suggested tools
Your full toolkit from this curriculum — pick what the problem actually needs rather than what's most impressive. At minimum expect to touch: a data pipeline, a trained model, a deployed serving layer/application, a monitoring setup, and an experimentation framework.

## Milestones
1. **Problem definition and scoping**: write a one-page project charter — the problem, who it's for, the primary success metric, the MVP scope, and explicitly what's out of scope for v1. This document is a deliverable, not a formality; revisit and update it as you learn more.
2. **Data sourcing and pipeline**: source or collect your data, and build a repeatable pipeline (reusing Project 24's discipline) to keep it current if the problem calls for ongoing data rather than a one-time snapshot.
3. **Exploratory analysis and baseline**: perform thorough EDA (reusing Projects 01–03's discipline) and establish a naive baseline for your success metric before any modeling — you need to know what "doing nothing/doing the simple thing" achieves.
4. **Model development**: build and rigorously evaluate your model(s) using appropriate techniques from the relevant projects in this curriculum, with proper validation methodology and a clear justification for your final model choice over the alternatives you considered.
5. **Deployment**: package and deploy your model as a working application people can actually use — a simple web app, an API, a dashboard, or a bot — reusing Project 39's packaging/serving discipline, sized appropriately to your project's actual needs.
6. **Monitoring**: instrument your deployed system to track usage, model predictions, and at least one data/performance drift signal over time (reusing Projects 39/45/49's monitoring patterns at whatever scale fits your project).
7. **Experimentation**: design and run an actual experiment measuring your system's real impact — an A/B test (Project 13) if you have enough users/traffic, a before/after comparison with appropriate caveats if not, or a causal inference approach (Project 26) if a randomized test isn't feasible — and report a genuine, honestly-caveated result.
8. **Retrospective and documentation**: write a full project retrospective — what worked, what you'd do differently, what you'd build next if you had another month — plus complete documentation (README, architecture overview, how to reproduce) suitable for a portfolio or a real handoff to another engineer.

## Deliverables
- A project charter defining problem, metric, and scope.
- A working, documented data pipeline.
- An EDA report with an explicit baseline metric.
- A justified final model with a documented evaluation methodology.
- A deployed, usable application (not just a notebook).
- A monitoring setup tracking at least usage and one drift/performance signal.
- An experiment (A/B test, before/after, or causal analysis) with an honestly-caveated result.
- A complete README/documentation set and a written retrospective.

## Skills & concepts covered
This capstone deliberately exercises the full breadth of the curriculum in an integrated way: data sourcing and pipelines, EDA, feature engineering, model selection and validation, deployment and serving, monitoring and drift detection, and experimentation/causal measurement — with the added, previously untested skill of *scoping an ambiguous problem yourself* and defending your own prioritization decisions.

## Time budget (indicative — this is a multi-week project)
- Problem definition and scoping: 2 hr
- Data sourcing/pipeline: 3–5 hr
- EDA and baseline: 2–3 hr
- Model development: 4–6 hr
- Deployment: 3–5 hr
- Monitoring: 2–3 hr
- Experimentation: 2–4 hr
- Documentation and retrospective: 2 hr

## Evaluation checklist
- [ ] A written project charter exists and was actually referenced/updated during the project, not written once and ignored
- [ ] A naive baseline for the success metric is established before modeling
- [ ] The final model choice is justified against at least one alternative you tried and rejected
- [ ] The system is genuinely deployed and usable, not left as a notebook
- [ ] Monitoring tracks real signals over real (or realistically simulated) time, not a single static snapshot
- [ ] An experiment produces a result with honestly stated caveats and limitations, not an overclaimed success
- [ ] Documentation would let a stranger understand, run, and extend the project without asking you questions

## Common pitfalls
- Scope creep: starting with an ambitious v2/v3 vision and never shipping a working v1 — write the "out of scope for v1" list early and hold yourself to it.
- Skipping deployment because "the model works in the notebook" — a model that isn't running somewhere real isn't a finished project by this curriculum's standard.
- Skipping the experiment/measurement step because it's the hardest and most ambiguous part — this is exactly why it's required; a project isn't complete until you've asked "did this actually help?"
- Over-engineering the MLOps side (Project 49-style full platform) for a capstone that doesn't need it — match your engineering investment to the actual scale and stakes of your chosen problem.
- Treating the retrospective as a formality — a honest "what I'd do differently" section is often the most valuable evidence of seniority in a portfolio piece.

## Stretch goals
- Open-source the project with a clean public repository, and (if appropriate) write it up as a blog post or portfolio case study aimed at explaining the *decisions*, not just the code.
- Get 3–5 real external users to try your deployed application and incorporate their qualitative feedback into a second iteration.
- Revisit your very first project ([01. Titanic EDA](../01_titanic-exploratory-data-analysis/01_titanic-exploratory-data-analysis.md)) and write a short reflection on specifically how your approach to data, modeling, and communication has changed since then — this is as much a personal capstone as a technical one.

## Further reading / concepts to research
- Product thinking frameworks for scoping an MVP (minimum viable product) as applied to a data science project specifically
- Writing effective technical retrospectives/postmortems
- What separates a "portfolio project" that gets a candidate hired from one that doesn't — clarity of the problem statement and honesty about results and limitations, more often than model sophistication
