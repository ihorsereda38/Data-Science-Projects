# 01. Exploratory Data Analysis — Titanic Survival Dataset

**Tier:** Beginner (1/50) | **Estimated time:** 5–6 hours | **Prerequisites:** None — this is your starting point.

## Objective
Take the classic Titanic passenger dataset and answer a single question thoroughly: *what factors were associated with survival?* You will produce a clean, well-narrated notebook that moves from raw data to defensible conclusions, using nothing more advanced than descriptive statistics and plots.

## Why this matters
Every data science project — no matter how advanced — starts with exploratory data analysis (EDA). Before you can model anything, you need to be fluent in loading data, inspecting its shape and types, spotting missing values and outliers, and forming hypotheses from simple summaries and charts. This project builds those reflexes on a dataset small enough to hold entirely in your head, so you can focus on habits, not complexity.

## The dataset
The Titanic dataset (passenger manifest with age, sex, class, fare, family size, and survival outcome for ~891 passengers). It is one of the most widely mirrored datasets in data science — search "Titanic dataset" on Kaggle. Don't use the version built into `seaborn`: it has no names, tickets or cabins, which you need here. Roughly 900 rows × 12 columns, mixed numeric/categorical, with real missing data (notably `Age` and `Cabin`).

## Suggested tools
`pandas`, `numpy`, `matplotlib`, `seaborn`, Jupyter Notebook.

## Milestones
1. **Load and inspect**: read the CSV, check `.shape`, `.dtypes`, `.info()`, `.describe()`. Write down first impressions before touching anything.
2. **Audit missingness**: quantify missing values per column, visualize with a missingness heatmap, and decide (with written justification) how you would handle each — you don't have to fix it here, just diagnose it.
3. **Univariate analysis**: for every column, produce one appropriate plot (histogram for numeric, bar chart for categorical) and one sentence describing the distribution's shape.
4. **Bivariate analysis vs. survival**: cross-tabulate survival against sex, passenger class, and embarkation port; plot survival rate by age bucket and by fare quartile.
5. **Multivariate exploration**: combine at least two variables at once (e.g., class × sex × survival) using grouped bar charts or a faceted plot (`seaborn.catplot`).
6. **Correlation check**: compute a correlation matrix for numeric variables and plot it as a heatmap; discuss which correlations are surprising vs. expected.
7. **Outlier and anomaly scan**: identify passengers with unusual fares or family sizes and decide whether they look like data errors or genuine extremes.
8. **Narrative synthesis**: write a half-page "executive summary" of your findings as if reporting to a non-technical stakeholder, backed by the three most convincing charts.

## Deliverables
- A single, cleanly organized Jupyter notebook with markdown headers separating each milestone.
- At least 8 distinct, properly labeled charts (title, axis labels, legend where needed).
- A written summary (300–500 words) of your top 5 findings, each tied to a specific chart or statistic.

## Skills & concepts covered
- Reading and inspecting tabular data with pandas
- Descriptive statistics (mean, median, quartiles, skew)
- Missing data diagnosis
- Univariate, bivariate, and multivariate visualization
- Cross-tabulation and grouped aggregation (`groupby`, `pivot_table`)
- Correlation analysis
- Communicating quantitative findings in plain language

## Time budget
- Setup and data loading: 0.5 hr
- Missingness and univariate analysis: 1.5 hr
- Bivariate/multivariate analysis: 2 hr
- Correlation and outlier review: 1 hr
- Write-up: 1 hr

## Evaluation checklist
- [+] Every column has been visualized at least once
- [+] Missing data is quantified, not just mentioned
- [+] At least 3 bivariate relationships with survival are explored
- [+] Every chart has a title and labeled axes
- [+] The written summary makes claims that are directly traceable to a chart/number
- [+] No modeling or machine learning is used — this project is EDA only

## Common pitfalls
- Jumping straight to a model instead of sitting with the data — resist the urge.
- Making a chart and moving on without writing what it means; a chart with no interpretation is wasted work.
- Ignoring the `Cabin` and `Age` missingness instead of explicitly discussing why they might be missing (hint: it's rarely "random").
- Using default matplotlib styling without labels — an unlabeled axis is not acceptable in professional work, start the habit now.

## Stretch goals
- Engineer a "title" feature by extracting Mr./Mrs./Miss/Master from passenger names and see how it relates to survival and age.
- Build a family-size feature (`SibSp` + `Parch` + 1) and explore whether solo travelers fared differently.
- Try the same analysis using only plotting libraries you haven't used before (e.g., swap seaborn for plotly to get interactivity).

## Further reading / concepts to research
- Missing Completely At Random (MCAR) vs. Missing At Random (MAR) vs. Missing Not At Random (MNAR)
- Simpson's paradox (a good dataset to watch for it in)
- The difference between correlation and association for categorical variables (Cramér's V)
