# 03. Data Cleaning & Wrangling — Messy Retail Sales Dataset

**Tier:** Beginner (3/50) | **Estimated time:** 6–7 hours | **Prerequisites:** [02. Descriptive Statistics](../02_descriptive-statistics-world-happiness/02_descriptive-statistics-world-happiness.md)

## Objective
Take a deliberately messy retail transactions dataset (inconsistent formatting, duplicates, missing values, mixed types, outliers, and encoding issues) and turn it into an analysis-ready dataset, documenting every transformation decision you make along the way.

## Why this matters
Surveys consistently find that data scientists spend more time cleaning data than modeling it. This is the unglamorous skill that determines whether everything downstream — statistics, charts, models — is trustworthy. This project is intentionally about wrangling, not analysis, so you build a systematic, repeatable cleaning process instead of ad-hoc fixes.

## The dataset
Use a real-world messy retail/e-commerce transactions dataset — the "Online Retail" dataset (UCI Machine Learning Repository / Kaggle mirrors) is ideal: it has ~500,000+ rows of UK-based online retail invoices with known issues (negative quantities for returns, missing customer IDs, inconsistent product descriptions, cancelled orders marked with a prefix, and duplicate rows). If unavailable, any Kaggle "messy sales data" or "dirty retail data" dataset works — the point is genuine messiness, not a clean toy set.

## Suggested tools
`pandas`, `numpy`, `re` (regex), `missingno`, Jupyter Notebook.

## Milestones
1. **Profile the mess**: before changing anything, produce a "data quality report" — row/column count, dtypes, % missing per column, number of exact duplicate rows, number of distinct values per categorical column, and a list of suspicious values (negative prices, absurd dates, impossible quantities).
2. **Standardize types and formatting**: fix date columns to proper datetime, strip/trim whitespace in string columns, standardize casing, and fix numeric columns stored as strings (currency symbols, thousands separators).
3. **Handle duplicates**: identify exact duplicates and near-duplicates (e.g., same invoice/product but different casing); decide and document a de-duplication rule.
4. **Handle missing values**: for each column with missing data, choose and justify a strategy — drop, impute with a constant, impute with a statistic, or flag with an indicator column. Do not use a single blanket rule for the whole dataset.
5. **Handle outliers and invalid records**: define rules for what counts as invalid (e.g., negative quantity without a "cancelled" flag, price of zero for a paid item) and decide whether to correct, remove, or separate them into an "exceptions" table.
6. **Reconcile categorical inconsistency**: cluster near-identical category/product-name strings (e.g., "coffee mug", "Coffee Mug ", "COFFEE MUG") into a canonical form using string normalization.
7. **Engineer a clean schema**: define and enforce a final schema (column names, types, allowed ranges) and write an assertion-based validation function that checks the cleaned data satisfies it.
8. **Document everything**: write a data-cleaning log — one entry per transformation, what problem it fixed, how many rows/values it affected, and why you chose that approach over the alternatives.

## Deliverables
- A raw-to-clean cleaning notebook, structured so each step is reproducible from raw input to final output.
- A final cleaned dataset (CSV/Parquet).
- A written "data cleaning log" document listing every transformation with before/after row counts.
- A short "known limitations" section listing what you could NOT fully resolve and why.

## Skills & concepts covered
- Data profiling and data quality assessment
- Type coercion and format standardization
- Duplicate detection (exact and fuzzy)
- Missing data strategies (deletion, imputation, flagging)
- Outlier/invalid-record policies
- String normalization and fuzzy matching for categorical reconciliation
- Schema validation and reproducible cleaning pipelines
- Documentation discipline for data provenance

## Time budget
- Profiling and quality report: 1.5 hr
- Type/format standardization: 1 hr
- Duplicates and missing values: 1.5 hr
- Outliers and categorical reconciliation: 1.5 hr
- Schema validation and documentation: 1 hr

## Evaluation checklist
- [ ] A "before" data quality report exists and is quantitative, not descriptive prose only
- [ ] Every missing-data decision is justified per-column, not applied blanket-wide
- [ ] Duplicate handling logic is explicit and reproducible
- [ ] The final dataset passes an explicit schema/assertion check
- [ ] A cleaning log documents every transformation with row-count impact
- [ ] "Known limitations" are stated honestly rather than hidden

## Common pitfalls
- Deleting rows with missing values as a default reflex — this can silently bias your dataset (e.g., removing all guest checkouts because `CustomerID` is missing).
- Fixing one column's format without checking whether the same issue exists elsewhere.
- Doing cleaning steps directly on the raw DataFrame with no log of what changed and why — six months later, nobody (including you) will be able to reconstruct the logic.
- Treating "cancelled" or "returned" transactions as noise to delete rather than a meaningful signal to keep, separately labeled.

## Stretch goals
- Turn your cleaning notebook into a set of reusable functions (still just functions, no pipeline framework needed yet) that could clean a fresh batch of the same data.
- Use fuzzy string matching (`rapidfuzz` or `difflib`) to programmatically detect near-duplicate categories instead of manually spotting them.
- Quantify the impact of your cleaning choices: compute key summary statistics (total revenue, order count) before and after cleaning, and discuss how much the numbers moved.

## Further reading / concepts to research
- Data quality dimensions: accuracy, completeness, consistency, timeliness, uniqueness
- Tidy data principles (Hadley Wickham's "Tidy Data" paper)
- The difference between MCAR/MAR/MNAR and why it should drive your imputation strategy
