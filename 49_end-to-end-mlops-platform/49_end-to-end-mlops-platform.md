# 49. End-to-End MLOps Platform — Feature Store, Model Registry, Drift Detection & Auto-Retraining

**Tier:** Expert (49/50) | **Estimated time:** 13 hours | **Prerequisites:** [24. ETL Pipeline Engineering](../24_etl-pipeline-airflow/24_etl-pipeline-airflow.md), [39. MLOps Foundations](../39_mlops-foundations-cicd-deployment/39_mlops-foundations-cicd-deployment.md), [45. Real-Time Streaming ML](../45_real-time-streaming-ml-kafka-spark/45_real-time-streaming-ml-kafka-spark.md)

## Objective
Integrate everything from Projects 24, 39, and 45 into a single, cohesive, closed-loop ML platform: a feature store serving consistent features to both training and serving, automated drift detection monitoring a live model, and an automated retraining trigger — the full lifecycle a production ML system needs to stay accurate without constant manual intervention.

## Why this matters
Individual MLOps components (a pipeline, a model registry, a monitoring dashboard) are necessary but not sufficient — the real engineering challenge is wiring them into a coherent, self-sustaining loop where degrading performance automatically triggers investigation and remediation. This is the capstone of the MLOps thread running through this curriculum, and it's the difference between a company having "some ML infrastructure" and having an actual ML platform.

## The dataset
Reuse the churn or fraud detection model and data from earlier projects (e.g., [Project 06](../06_logistic-regression-customer-churn/06_logistic-regression-customer-churn.md) or [Project 18](../18_imbalanced-classification-credit-card-fraud/18_imbalanced-classification-credit-card-fraud.md)), simulating a live production environment by replaying held-out data over "time" with a deliberately engineered distribution shift partway through, similar to Project 45's drift simulation but now embedded in a full platform.

## Suggested tools
`Feast` (open-source feature store) or a simplified custom feature store built on a database, `MLflow` (registry, reused from Project 39), `Airflow` (orchestration, reused from Project 24), `Evidently AI` or a custom statistical drift detector, `FastAPI` (serving, reused from Project 39).

## Milestones
1. **Design the platform architecture**: diagram the full system — feature store, training pipeline, model registry, serving API, monitoring, and the retraining trigger loop — before building, identifying each component's inputs/outputs and how they connect.
2. **Build the feature store**: implement a feature store that computes and stores features once, servable identically to both the training pipeline (batch, historical features) and the serving API (online, latest features) — and explicitly test that both paths produce identical feature values for the same entity (avoiding train-serve skew).
3. **Automate the training pipeline**: wire an Airflow DAG that pulls features from the feature store, trains a model, evaluates it against a promotion threshold, and registers it in the model registry only if it passes — reusing and extending your Project 24/39 work.
4. **Deploy the serving layer**: serve the current production-registry model via your Project 39 FastAPI service, now sourcing features from the feature store's online path instead of hardcoded inputs.
5. **Implement drift detection**: build a monitoring job that periodically compares the feature distributions (and/or prediction distributions) of live serving traffic against the training distribution, using a statistical test (e.g., Population Stability Index, Kolmogorov-Smirnov test) per feature, and flags features that have drifted beyond a threshold.
6. **Implement performance monitoring**: once ground-truth labels become available with a realistic delay (e.g., did the customer actually churn, weeks later), compute rolling model performance metrics and compare them against a baseline performance threshold.
7. **Wire the auto-retraining trigger**: connect drift/performance monitoring to the training pipeline so that a drift or performance breach automatically triggers a retraining run (via Airflow), which evaluates the new model and only promotes it if it beats the current production model on a held-out evaluation set.
8. **End-to-end simulation**: run the full simulated timeline — normal operation, then a deliberately engineered drift event, then automatic detection, automatic retraining, automatic evaluation, and (if warranted) automatic promotion — and produce a timeline report documenting exactly what the system did and when, with no manual intervention during the drift-response phase.

## Deliverables
- A full platform architecture diagram.
- A feature store with verified train/serve consistency (identical values from both paths for the same entity).
- An automated Airflow training pipeline with a promotion gate.
- A serving API backed by the feature store's online path.
- A drift detection job with per-feature statistical test results.
- A rolling performance monitoring job with delayed-label handling.
- An end-to-end timeline report of a full automatic drift-detection-to-retraining-to-promotion cycle.

## Skills & concepts covered
- Feature store design and the train-serve consistency problem
- Automated, gated model training and promotion pipelines
- Statistical drift detection methods (PSI, Kolmogorov-Smirnov test) applied per-feature
- Delayed ground-truth label handling in production performance monitoring
- Closed-loop automated retraining triggers
- Full ML platform architecture integrating data, training, serving, and monitoring components
- End-to-end system simulation and incident-timeline documentation

## Time budget
- Architecture design: 1.5 hr
- Feature store implementation and consistency verification: 3 hr
- Automated training pipeline: 2 hr
- Serving layer integration: 1.5 hr
- Drift detection: 2 hr
- Performance monitoring with delayed labels: 1.5 hr
- Auto-retraining trigger wiring: 1.5 hr
- End-to-end simulation and report: 1 hr

## Evaluation checklist
- [ ] Train-serve feature consistency is explicitly tested and verified, not assumed
- [ ] The training pipeline only promotes a new model to the registry if it passes an explicit evaluation gate
- [ ] Drift detection uses a proper statistical test per feature, with a documented threshold for flagging drift
- [ ] Performance monitoring correctly handles the realistic delay between predictions and ground-truth label availability
- [ ] The auto-retraining trigger fires automatically from a detected drift/performance breach, with no manual step in between
- [ ] The end-to-end simulation report documents the full detect-retrain-evaluate-promote cycle with timestamps/timeline

## Common pitfalls
- Building a feature store that computes features slightly differently for training (batch) versus serving (online) — e.g., a subtly different time-window definition — silently causing train-serve skew that degrades production accuracy in ways that are very hard to debug after the fact.
- Setting drift detection thresholds so sensitive that the system constantly retrains on noise, or so insensitive that real drift goes undetected for a long time — calibrate thresholds deliberately and document the reasoning.
- Auto-promoting every retrained model regardless of whether it's actually better, turning "automated retraining" into a mechanism that silently degrades production quality.
- Ignoring the realistic delay between a prediction and its ground-truth outcome, and building a performance monitor that can't actually compute real metrics until labels are available.

## Stretch goals
- Add a shadow deployment mode where a newly retrained model runs alongside the production model on live traffic (without affecting real decisions) before being promoted, and compare their agreement/disagreement rate.
- Extend drift detection to include prediction distribution monitoring (not just input feature drift), which can catch issues that per-feature drift detection misses.
- Add an alerting integration (even a stubbed/logged Slack or email notification) that fires specifically when a retraining cycle completes, including whether the new model was promoted or rejected and why.

## Further reading / concepts to research
- The train-serve skew problem and why feature stores were developed specifically to address it
- Population Stability Index (PSI) as a standard drift detection metric in industry (originally from credit scoring)
- Shadow deployment and canary release patterns for safely validating a retrained model before full promotion
