# 24. ETL Pipeline Engineering — Automated Data Pipeline with Airflow

**Tier:** Intermediate (24/50) | **Estimated time:** 9 hours | **Prerequisites:** [03. Data Cleaning](../03_data-cleaning-messy-retail-sales/03_data-cleaning-messy-retail-sales.md), [05. SQL](../05_sql-ecommerce-business-insights/05_sql-ecommerce-business-insights.md), [15. Web Scraping](../15_web-scraping-custom-dataset-construction/15_web-scraping-custom-dataset-construction.md)

## Objective
Turn a manual, notebook-based data workflow into a scheduled, monitored, automated ETL (Extract-Transform-Load) pipeline using Apache Airflow — moving from "I ran a notebook once" to "this runs reliably every day without me."

## Why this matters
Data science value is worthless if the underlying data pipeline breaks silently. Data engineering fundamentals — orchestration, idempotency, monitoring, and failure handling — are frequently what separates a data scientist who ships one-off analyses from one who builds systems the business can actually depend on. This project is your first taste of the "MLOps-adjacent" engineering discipline that becomes central later in this curriculum.

## The dataset
Reuse the retail/e-commerce data sources from earlier projects (e.g., the Online Retail or Olist datasets), simulating them as if they arrived in daily batches (split your static dataset into date-partitioned chunks to emulate incremental daily loads), or combine a static "dimension" dataset with your web scraper from [Project 15](../15_web-scraping-custom-dataset-construction/15_web-scraping-custom-dataset-construction.md) as a simulated daily "fact" feed.

## Suggested tools
`Apache Airflow` (running locally via Docker or `pip install apache-airflow`), `pandas`, `SQLite`/`PostgreSQL` as the destination store, `great_expectations` or simple custom assertions for data quality checks.

## Milestones
1. **Design the pipeline on paper first**: sketch the DAG (directed acyclic graph) of tasks — extract, validate, transform, load, notify — before writing any Airflow code, and identify each task's inputs/outputs.
2. **Extract task**: implement an extraction task that pulls the day's data partition (from a file drop, API, or your scraper) into a raw/staging location.
3. **Data quality gate**: implement a validation task that checks schema, null rates, and row-count sanity bounds on the extracted data, and fails the pipeline (rather than silently continuing) if checks don't pass.
4. **Transform task**: implement the cleaning/transformation logic (reusing your Project 03 cleaning discipline) as a distinct task, separate from extraction and loading.
5. **Load task**: load the transformed data into a destination table, using an idempotent upsert pattern (running the pipeline twice for the same day should not duplicate data).
6. **Orchestrate as a DAG**: wire all tasks together in an Airflow DAG with correct dependencies, schedule it to run daily, and use Airflow's UI to trigger and monitor a run.
7. **Failure handling and alerting**: introduce a deliberate failure (e.g., a malformed input file) and configure retries, backoff, and an alert (even just a logged message or email stub) so failures are visible, not silent.
8. **Backfill and idempotency test**: simulate a backfill (rerun the pipeline for 5 past "days") and verify the destination table ends up correct and non-duplicated regardless of run order or reruns.

## Deliverables
- A DAG diagram (Airflow's own graph view screenshot, or a hand-drawn equivalent) showing task dependencies.
- Working Airflow DAG code implementing extract, validate, transform, load, and notify tasks.
- A data quality gate that demonstrably fails the pipeline on bad input (with a captured failure log/screenshot).
- A backfill test log showing 5 days successfully and idempotently processed.

## Skills & concepts covered
- ETL/ELT pipeline design and task decomposition
- Directed Acyclic Graph (DAG) orchestration with Airflow
- Data quality gates and fail-fast validation
- Idempotency and upsert patterns for reliable reprocessing
- Scheduling, retries, and backoff for pipeline robustness
- Backfilling historical data through an automated pipeline
- Monitoring and alerting basics for data pipelines

## Time budget
- Pipeline design and DAG sketch: 1 hr
- Extract and validation tasks: 2 hr
- Transform and load tasks: 2 hr
- DAG orchestration and scheduling: 1.5 hr
- Failure handling and alerting: 1.5 hr
- Backfill testing and write-up: 1 hr

## Evaluation checklist
- [ ] The DAG is designed and sketched before implementation, with clear task boundaries
- [ ] A data quality gate exists and is shown to actually fail the pipeline on bad input, not just log a warning
- [ ] Load logic is idempotent — rerunning the same day's load does not create duplicates
- [ ] A deliberate failure scenario is tested and produces a visible alert/failure state, not a silent partial success
- [ ] A 5-day backfill runs successfully and produces a correct, non-duplicated destination table

## Common pitfalls
- Writing a pipeline that "append only" loads data — reruns after a failure then create duplicate rows because loads aren't idempotent.
- Letting a transformation task silently swallow bad records instead of failing loudly or routing them to a quarantine location.
- Hardcoding today's date instead of using Airflow's execution-date templating, which breaks backfills.
- Treating the DAG as "done" once it runs once successfully, without testing what happens when a task actually fails.

## Stretch goals
- Add a `dbt` transformation layer downstream of the raw load, separating "loading" from "transforming for analytics" (the modern ELT pattern).
- Containerize the pipeline with Docker so it runs identically regardless of the host machine.
- Add a Slack/email notification integration (even a stubbed/logged version) that fires specifically on data quality gate failures, distinct from generic task failures.

## Further reading / concepts to research
- The ETL vs. ELT distinction and why modern data warehouses favor ELT
- Idempotency as a core reliability property in distributed/scheduled systems
- Airflow's execution date semantics and why they differ from "the date the DAG actually ran"
