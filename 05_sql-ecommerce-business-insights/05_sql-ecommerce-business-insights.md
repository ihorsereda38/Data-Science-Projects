# 05. SQL for Data Analysis — E-Commerce Business Insights

**Tier:** Beginner (5/50) | **Estimated time:** 6–7 hours | **Prerequisites:** [04. Linear Regression](../04_linear-regression-house-prices/04_linear-regression-house-prices.md)

## Objective
Answer a realistic set of business questions (revenue trends, customer retention, top products, cohort behavior) entirely using SQL queries against a relational e-commerce database, without loading everything into pandas first. This is the last "foundations" project before you move to core machine learning.

## Why this matters
In real jobs, data usually lives in a database, and a huge fraction of day-to-day data science work is writing SQL, not Python. Interviewers test SQL heavily, and being fluent in joins, window functions, and aggregation is often the difference between a data scientist who can self-serve and one who is bottlenecked waiting for a data engineer. This project builds that fluency on realistic, multi-table data.

## The dataset
A relational e-commerce dataset with multiple related tables — orders, order_items, products, customers, and payments. The "Brazilian E-Commerce Public Dataset by Olist" (Kaggle) is ideal: ~100,000 orders across 8–9 linked CSV tables that you'll load into a SQL database. If you prefer a pre-built database, the classic "Northwind" or "Chinook" sample databases also work well for this exercise.

## Suggested tools
SQLite or PostgreSQL, `sqlite3`/`psycopg2` or a GUI client (DBeaver/pgAdmin), optionally `pandas.read_sql` only for final result inspection (not for doing the analysis logic).

## Milestones
1. **Load and model the schema**: import the CSV tables into a SQL database, and draw (even by hand or in a simple diagramming tool) an entity-relationship diagram showing primary/foreign keys.
2. **Basic aggregation queries**: write queries for total revenue by month, number of orders by day-of-week, and average order value overall and by product category.
3. **Joins across tables**: write queries requiring 3+ table joins, e.g., "revenue by product category by customer state," combining orders, order_items, products, and customers.
4. **Window functions**: compute a running total of monthly revenue, a month-over-month growth percentage, and each customer's order rank by recency using `ROW_NUMBER()`/`RANK()`/`LAG()`.
5. **Customer cohort analysis**: for each customer, find their first purchase month (cohort), then compute what fraction of each cohort placed another order in each subsequent month — a full cohort retention table built in SQL.
6. **Top-N and Pareto analysis**: find the top 10% of customers by spend and calculate what percentage of total revenue they represent (testing the 80/20 rule) using window functions or subqueries.
7. **Query optimization pass**: take your two slowest queries, run `EXPLAIN`/`EXPLAIN ANALYZE`, and rewrite them to be faster (add an index, restructure a subquery as a CTE/join, avoid `SELECT *`).
8. **Business report**: compile your 8 most important query results into a written report answering: is revenue growing, who are the best customers, and which products/categories drive the business.

## Deliverables
- A `.sql` file (or notebook with SQL cells) containing every query, commented with what business question it answers.
- An entity-relationship diagram of the schema you built.
- A cohort retention table (exported as CSV or screenshot) with written interpretation.
- A 1-page business report summarizing key metrics and recommendations.

## Skills & concepts covered
- Relational schema design and primary/foreign keys
- `GROUP BY` aggregation, `HAVING` vs. `WHERE`
- Multi-table `JOIN`s (inner, left, and when each is appropriate)
- Window functions (`ROW_NUMBER`, `RANK`, `LAG`/`LEAD`, running totals)
- Common Table Expressions (CTEs) for readable, layered queries
- Cohort analysis methodology
- Query performance basics (indexes, `EXPLAIN` plans)
- Translating business questions into precise query logic

## Time budget
- Schema loading and ER diagram: 1 hr
- Basic aggregation and joins: 1.5 hr
- Window functions: 1.5 hr
- Cohort analysis: 1.5 hr
- Optimization and report: 1.5 hr

## Evaluation checklist
- [ ] Every query is standalone-runnable and commented with its business purpose
- [ ] At least one query uses a 3+ table join
- [ ] At least two queries use window functions
- [ ] A full cohort retention table is produced, not just a single retention number
- [ ] At least one query has a documented "before/after" optimization
- [ ] The business report ties every number back to a specific query

## Common pitfalls
- Using `SELECT *` and pulling everything into pandas to "finish the analysis in Python" — the whole point of this project is doing the analytical logic in SQL.
- Getting join multiplication wrong (e.g., joining orders to order_items and then summing at the order level, double-counting revenue).
- Counting customers without checking the keys first. The Olist data has more than one customer number: find out what each one stands for before you use it.
- Taking an almost empty cohort table for a bug. In the Olist data only about 3 % of customers buy twice, so most retention values are close to zero. Check your query, then explain what this means for the business.
- Confusing `WHERE` and `HAVING` when filtering on aggregated values.
- Building a cohort table that silently excludes customers with only one order (they are the most important part of the retention story).

## Stretch goals
- Recreate the same cohort analysis using pandas (`groupby` + `pivot_table`) and compare the process/readability against your SQL version.
- Add a recency-frequency-monetary (RFM) segmentation query that buckets customers into segments using `NTILE()`.
- Set up the same schema in both SQLite and PostgreSQL and note any syntax differences you hit (window function support, date functions, etc.).

## Further reading / concepts to research
- Normalization (1NF/2NF/3NF) and why real schemas are split into many tables
- The logical order of SQL execution (`FROM` → `WHERE` → `GROUP BY` → `HAVING` → `SELECT` → `ORDER BY`)
- Index types (B-tree vs. hash) and when an index helps vs. hurts write performance
