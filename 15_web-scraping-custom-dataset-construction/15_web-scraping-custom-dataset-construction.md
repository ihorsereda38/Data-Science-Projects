# 15. Web Scraping & Dataset Construction — Building a Custom Dataset from the Web

**Tier:** Novice (15/50) | **Estimated time:** 7 hours | **Prerequisites:** [05. SQL for Data Analysis](../05_sql-ecommerce-business-insights/05_sql-ecommerce-business-insights.md)

## Objective
Build an original dataset from scratch by scraping a public website (or using its public API), clean and structure it, and produce a small analysis — experiencing the full "there is no dataset yet" workflow that separates data science from data analysis on pre-packaged Kaggle CSVs.

## Why this matters
Every dataset you've used so far arrived clean-ish and ready-made. In real jobs, a huge amount of value comes from data that doesn't exist yet in usable form — it has to be collected. This project teaches you to respect a site's terms of service and `robots.txt`, handle pagination and rate limiting responsibly, and go from raw HTML/JSON to a structured table, which is a fundamentally different skill from cleaning a CSV.

## The dataset
You will create this dataset yourself. Pick a public, scraping-friendly target with clear structure and no login wall — good options include: a public book/price listing site built for scraping practice (e.g., "books.toscrape.com," which exists specifically for this purpose), a public jobs board's listing pages, a public sports statistics site, or a government open-data portal's HTML tables. If an official public API exists for your topic of interest (e.g., a public REST API), prefer it over scraping raw HTML — always check for and prefer an API first.

## Suggested tools
`requests`, `BeautifulSoup` (or `lxml`), `time`/`random` (for polite rate limiting), `pandas`, optionally `Selenium`/`Playwright` only if the target requires JavaScript rendering.

## Milestones
1. **Reconnaissance and permission check**: inspect the target site's `robots.txt` and terms of service, decide what you are and aren't allowed to scrape, and document this decision before writing any code logic.
2. **Single-page extraction**: fetch one page and extract the fields you need (e.g., title, price, category, rating) into a Python dictionary, handling missing/malformed fields gracefully.
3. **Pagination handling**: generalize your single-page extractor to loop across all pages of the listing, respecting a polite delay between requests (never hammering a server).
4. **Structuring the data**: assemble all extracted records into a pandas DataFrame, and write it to disk (CSV/Parquet) as your raw, versioned dataset.
5. **Data quality pass**: apply the data cleaning discipline from [Project 03](../03_data-cleaning-messy-retail-sales/03_data-cleaning-messy-retail-sales.md) — check types, missing values, duplicates, and any scraping artifacts (HTML entities, stray whitespace, inconsistent units).
6. **Incremental/resumable scraping**: refactor your scraper so it can be safely re-run without re-fetching pages you already have (e.g., checkpointing by page number or ID) — this matters because scraping jobs fail partway through in the real world.
7. **Error handling and logging**: add retries with exponential backoff for failed requests, log which pages failed and why, and report a final "success rate" for your scrape.
8. **Analysis on your own data**: run a small EDA (reusing skills from Projects 01–02) on the dataset you built, answering one original question that couldn't be answered without collecting this data yourself.

## Deliverables
- A scraper script (or notebook) that is idempotent/resumable and includes rate limiting.
- A written note on the target site's `robots.txt`/ToS and how your scraping respects it.
- The final structured dataset (CSV/Parquet) plus a short data dictionary describing each column.
- A short EDA/analysis answering an original question using your self-collected data.

## Skills & concepts covered
- HTTP requests, HTML parsing, and CSS/XPath selectors
- Respecting `robots.txt`, terms of service, and rate limits (scraping ethics)
- Pagination handling and incremental/resumable scraping design
- Retry logic and exponential backoff for network robustness
- Turning semi-structured HTML/JSON into a tidy tabular dataset
- Data dictionary documentation for a dataset you own end-to-end
- Basic API usage as a preferable alternative to HTML scraping when available

## Time budget
- Reconnaissance and permission check: 0.5 hr
- Single-page extractor: 1.5 hr
- Pagination and full scrape: 2 hr
- Data quality pass: 1 hr
- Resumability, error handling, logging: 1 hr
- Final analysis and write-up: 1 hr

## Evaluation checklist
- [ ] `robots.txt`/ToS were checked and the decision is documented before scraping began
- [ ] Requests include a polite delay and a descriptive `User-Agent`
- [ ] The scraper can be re-run without re-fetching already-collected pages
- [ ] Failed requests are retried with backoff and logged, with a final success-rate reported
- [ ] The resulting dataset has a data dictionary and passes a basic quality check
- [ ] The final analysis answers a question that genuinely required this self-collected data

## Common pitfalls
- Scraping aggressively with no delay between requests, risking your IP being blocked (or, more importantly, degrading the target site's service for real users).
- Hardcoding assumptions about page structure that silently break for edge cases (e.g., items missing a price or rating) and cause your dataset to have quietly wrong values instead of an explicit error.
- Not checkpointing progress, so any crash midway means starting the entire scrape over.
- Ignoring an available official API in favor of scraping HTML, when the API would have been more stable, more polite, and less brittle.

## Stretch goals
- Schedule your scraper to run daily/weekly (conceptually — no need to actually deploy a cron job) and design the schema so historical snapshots can be appended without duplicating unchanged records.
- Add a second data source and merge/join it with your scraped data to answer a richer question (e.g., listings + a second site's reviews).
- Package your scraper as a small reusable Python module with a clear function signature (`scrape(pages: int) -> pd.DataFrame`), even though this project's rule is otherwise "just get it working."

## Further reading / concepts to research
- `robots.txt` syntax and what "disallow" actually obligates a scraper to do
- HTTP status codes and what different failure classes (429 Too Many Requests, 403 Forbidden, 5xx) imply about how to react
- The legal and ethical landscape of web scraping (e.g., the general distinction between scraping public, non-authenticated data vs. data behind a login)
