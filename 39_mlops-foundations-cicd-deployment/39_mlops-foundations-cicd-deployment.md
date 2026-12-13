# 39. MLOps Foundations — CI/CD, Model Versioning & Deployment

**Tier:** Advanced (39/50) | **Estimated time:** 10 hours | **Prerequisites:** [17. Gradient Boosting](../17_gradient-boosting-tabular-competition/17_gradient-boosting-tabular-competition.md), [24. ETL Pipeline Engineering](../24_etl-pipeline-airflow/24_etl-pipeline-airflow.md)

## Objective
Take a previously trained model (reuse your Project 17 or 18 model) and build the full "last mile" that turns a notebook artifact into a deployable service: experiment tracking, model versioning, packaging, a REST API, containerization, and a basic CI/CD pipeline with automated testing.

## Why this matters
A model that only exists in a notebook delivers zero business value. MLOps is the set of practices that makes machine learning models reliable, reproducible, and maintainable in production — closing the gap between "it worked in my notebook" and "it serves real predictions safely and repeatably." This is often the single most valuable skill gap between junior and senior data scientists.

## The dataset
No new dataset — reuse your trained model artifact and pipeline from [Project 17](../17_gradient-boosting-tabular-competition/17_gradient-boosting-tabular-competition.md) (gradient boosting) or [Project 18](../18_imbalanced-classification-credit-card-fraud/18_imbalanced-classification-credit-card-fraud.md) (fraud detection). The focus here is entirely on engineering the model's lifecycle, not on modeling itself.

## Suggested tools
`MLflow` (experiment tracking and model registry), `FastAPI` (serving), `Docker`, `pytest`, `GitHub Actions` (CI/CD), `Pydantic` (input validation).

## Milestones
1. **Experiment tracking**: instrument your training script with MLflow (or Weights & Biases) to log hyperparameters, metrics, and model artifacts for at least 5 different training runs, and use the tracking UI to compare them.
2. **Model registry and versioning**: register your best model in a model registry (MLflow Model Registry), tagging it with a version and a stage (e.g., staging vs. production), and demonstrate promoting a new version through these stages.
3. **Package as a REST API**: wrap the model in a FastAPI service with a `/predict` endpoint, using Pydantic models to validate input schema (rejecting malformed requests with clear error messages, not silent failures or crashes).
4. **Write tests for the service**: write unit tests for the preprocessing logic and integration tests for the API endpoint (using `pytest` and FastAPI's test client), covering both valid inputs and expected failure cases (missing fields, out-of-range values).
5. **Containerize**: write a `Dockerfile` that packages the API and model into a reproducible container image, and verify it runs identically outside your original development environment.
6. **Continuous integration**: set up a CI pipeline (GitHub Actions) that automatically runs your test suite on every push, and fails the build if tests don't pass — verify this by deliberately introducing a bug and confirming CI catches it.
7. **Basic continuous deployment concept**: extend the CI pipeline to build and push the Docker image on a successful merge to main (you don't need real production infrastructure — a local registry or a documented "would deploy to X" step is sufficient to demonstrate the concept).
8. **Model monitoring stub**: add basic logging to the API that records every prediction request/response pair (for later drift analysis), and implement a simple health-check endpoint that reports model version and basic service status.

## Deliverables
- An MLflow tracking log comparing at least 5 training runs.
- A model registry entry with demonstrated version promotion (staging → production).
- A working FastAPI service with input validation and a `/predict` endpoint.
- A test suite (unit + integration) with a CI pipeline that runs it automatically and can be shown to fail on a deliberately broken change.
- A Dockerfile producing a working containerized service.
- Prediction logging and a health-check endpoint.

## Skills & concepts covered
- Experiment tracking (hyperparameters, metrics, artifacts)
- Model registries and model versioning/staging workflows
- REST API design for ML model serving (FastAPI, Pydantic input validation)
- Unit and integration testing for ML services
- Continuous integration (CI) pipelines and automated test gating
- Containerization with Docker for reproducible deployment
- Prediction logging as groundwork for monitoring and drift detection

## Time budget
- Experiment tracking: 1.5 hr
- Model registry and versioning: 1 hr
- API packaging and input validation: 2 hr
- Test suite writing: 1.5 hr
- Containerization: 1.5 hr
- CI pipeline setup: 1.5 hr
- Monitoring stub and write-up: 1 hr

## Evaluation checklist
- [ ] At least 5 training runs are logged and comparable via the experiment tracking UI
- [ ] A model version is demonstrably promoted through registry stages (not just registered once)
- [ ] The API rejects malformed input with a clear validation error rather than crashing or silently mishandling it
- [ ] The test suite includes both unit tests (preprocessing logic) and integration tests (API behavior), and is shown to catch a deliberately introduced bug
- [ ] The Docker container runs the service successfully in isolation from the original development environment
- [ ] CI automatically runs tests on push and blocks/flags a failing build

## Common pitfalls
- Hardcoding the model file path or version inside the API code instead of loading it dynamically from the model registry, making version promotion meaningless in practice.
- Skipping input validation and letting malformed requests crash the service or, worse, silently produce a nonsensical prediction.
- Writing tests that only cover the "happy path," missing the failure/edge cases that matter most in production (missing fields, wrong types, out-of-range values).
- Building a Docker image that "works on my machine" because it silently relies on files or environment variables outside the container — always test the container in isolation.

## Stretch goals
- Add a simple load test (e.g., with `locust` or `k6`) to measure your API's throughput and latency under concurrent requests.
- Implement basic data drift detection on the logged prediction inputs (comparing feature distributions of recent requests against the training distribution), foreshadowing [Project 49](../49_end-to-end-mlops-platform/49_end-to-end-mlops-platform.md).
- Add a canary/shadow deployment concept: route a small percentage of traffic to a new model version and compare its predictions against the current production version before fully promoting it.

## Further reading / concepts to research
- The concept of "reproducibility" in ML (pinned dependencies, fixed seeds, versioned data and models) and why it's harder to achieve than in traditional software
- Blue-green and canary deployment strategies as applied to ML model rollouts
- The difference between batch and real-time (online) model serving architectures
