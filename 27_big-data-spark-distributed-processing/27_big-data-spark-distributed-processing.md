# 27. Big Data Processing — Distributed Data Analysis with Apache Spark

**Tier:** Intermediate (27/50) | **Estimated time:** 9 hours | **Prerequisites:** [05. SQL](../05_sql-ecommerce-business-insights/05_sql-ecommerce-business-insights.md), [24. ETL Pipeline Engineering](../24_etl-pipeline-airflow/24_etl-pipeline-airflow.md)

## Objective
Repeat a familiar analysis — aggregations, joins, and a simple ML model — but at a scale where pandas would run out of memory, using Apache Spark (PySpark) both locally and conceptually at cluster scale, so you understand distributed computing trade-offs before you ever need them out of necessity.

## Why this matters
Pandas is memory-bound and single-machine. The moment a dataset exceeds available RAM (multi-GB to TB scale), you need a distributed computing framework, and Spark is the industry standard. Understanding lazy evaluation, partitioning, and shuffles is what separates someone who can write PySpark syntax from someone who can make a Spark job actually finish in a reasonable time.

## The dataset
A dataset large enough to make the pandas-vs-Spark contrast real — the NYC Taxi Trip Records dataset (multiple years combined, tens of millions of rows) is ideal and widely available; alternatively, synthetically inflate one of your earlier project's datasets (e.g., duplicate/perturb the Online Retail dataset) to reach several GB if a naturally large dataset isn't convenient.

## Suggested tools
`PySpark` (running locally in standalone mode is sufficient — no real cluster needed), `pandas` (for the size-limited comparison), `matplotlib`.

## Milestones
1. **Feel the pandas limit**: attempt to load your full large dataset into pandas, observe the memory usage/slowdown (or outright failure) directly, and document exactly where it breaks down.
2. **Spark basics**: load the same data into a Spark DataFrame, and perform the equivalent aggregation query (e.g., total revenue by month) — compare syntax and runtime against a pandas-on-a-sample equivalent.
3. **Understand lazy evaluation**: chain several transformations without calling an action, inspect the query plan with `.explain()`, then trigger execution and observe the difference between transformation definition and actual computation.
4. **Partitioning and shuffles**: inspect the number of partitions of your DataFrame, deliberately trigger a shuffle-heavy operation (e.g., a `groupBy` + `join` on a differently-partitioned dataset), and use the Spark UI to observe where time is spent.
5. **Joins at scale**: perform a large join (e.g., taxi trips joined to a zone lookup table) and compare a broadcast join (for the small lookup table) against a default shuffle join, measuring the performance difference.
6. **Caching and persistence**: identify a DataFrame that's reused across multiple downstream computations, cache it explicitly, and measure the speedup versus recomputing it each time.
7. **Distributed ML**: use Spark MLlib to fit a simple model (e.g., linear regression or a random forest) on the full-scale dataset with a proper train/test split, and compare the workflow (pipeline API, feature vectorization) to scikit-learn's.
8. **Write to a scalable output**: write your final results out in a partitioned Parquet format (partitioned by a relevant key like year/month), and explain why Parquet + partitioning matters for downstream query performance.

## Deliverables
- A documented "pandas breaks here" observation (memory/time) as your motivating baseline.
- A runtime comparison for at least 2 operations (aggregation, join) between naive and optimized Spark approaches (broadcast join, caching).
- Spark UI screenshots or `.explain()` output annotated with your interpretation of the query plan/shuffle behavior.
- A trained Spark MLlib model with train/test evaluation metrics.
- A partitioned Parquet output with a justification of the chosen partition key.

## Skills & concepts covered
- Distributed computing fundamentals: partitions, shuffles, lazy evaluation
- PySpark DataFrame API vs. pandas API differences
- Query plan inspection (`.explain()`) and the Spark UI for performance debugging
- Broadcast joins vs. shuffle joins, and when each is appropriate
- Caching/persistence strategies for iterative computation
- Spark MLlib pipeline API for distributed model training
- Columnar storage formats (Parquet) and partitioning for query performance

## Time budget
- Pandas limit demonstration and Spark basics: 1.5 hr
- Lazy evaluation and query plan inspection: 1.5 hr
- Partitioning, shuffles, and join optimization: 2 hr
- Caching and persistence: 1 hr
- Distributed ML with MLlib: 2 hr
- Partitioned output and write-up: 1 hr

## Evaluation checklist
- [ ] A concrete pandas limitation (memory or time) is documented before moving to Spark
- [ ] Lazy evaluation is demonstrated by contrasting transformation definition vs. actual execution
- [ ] A broadcast join is shown to outperform a default shuffle join for an appropriately small lookup table, with measured timings
- [ ] Caching's speedup is measured quantitatively on a reused DataFrame, not just asserted
- [ ] An MLlib model is trained and evaluated using Spark's own pipeline API, not by pulling data back into pandas
- [ ] Output is written in a partitioned columnar format with a justified partition key

## Common pitfalls
- Calling `.collect()` or converting a large Spark DataFrame to pandas partway through, silently defeating the entire point of distributed processing.
- Using a default shuffle join for a small lookup table when a broadcast join would be dramatically faster.
- Caching everything indiscriminately, which can exhaust executor memory just as easily as it can help — cache selectively, based on actual reuse.
- Choosing a partition key with too few or too many distinct values (e.g., partitioning by a near-unique ID), producing either too few large files or too many tiny files.

## Stretch goals
- Deploy your Spark job to a managed cluster environment (e.g., a free-tier Databricks community cluster) and compare local vs. cluster execution characteristics.
- Tune Spark configuration parameters (executor memory, shuffle partitions) and measure their effect on your heaviest job's runtime.
- Compare PySpark against a more modern single-machine "big data" alternative like Polars or Dask on a dataset sized to fit (barely) in memory, and discuss the trade-offs of "scale up" vs. "scale out."

## Further reading / concepts to research
- The MapReduce paradigm that underlies Spark's execution model conceptually
- Data skew in distributed joins/aggregations and why it can make one task take far longer than the rest
- The Parquet columnar storage format and why it enables predicate/column pushdown for faster queries
