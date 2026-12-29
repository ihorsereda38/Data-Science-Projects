# 02. Descriptive Statistics & Visualization — World Happiness Report

**Tier:** Beginner (2/50) | **Estimated time:** 5–6 hours | **Prerequisites:** [01. Titanic EDA](../01_titanic-exploratory-data-analysis/01_titanic-exploratory-data-analysis.md)

## Objective
Use the World Happiness Report (a country-level survey dataset spanning multiple years) to practice rigorous descriptive statistics and comparative visualization: summarizing distributions, comparing groups (regions, years), and correctly describing spread and central tendency — not just computing `mean()` and moving on.

## Why this matters
Descriptive statistics is the vocabulary of data science. Every stakeholder conversation, every model diagnostic, and every dashboard metric rests on knowing when to use a mean vs. a median, how to describe variance, and how to compare distributions fairly across groups of very different sizes. This project forces you to justify every summary statistic you report, which is a habit far more valuable than the statistic itself.

## The dataset
The World Happiness Report dataset (available on Kaggle and the official World Happiness Report site), containing a "happiness score" per country per year along with explanatory factors: GDP per capita, social support, life expectancy, freedom, generosity, and perceived corruption. Multiple years are available — use at least 3 years of data (~450+ rows). Before you compare years, read how the report defines and calculates each column, and check whether that stayed the same in all your years.

## Suggested tools
`pandas`, `numpy`, `scipy.stats`, `matplotlib`, `seaborn`.

## Milestones
1. **Load and reshape**: combine multiple years into one tidy DataFrame with a `year` column; confirm country names are consistent across years (they often aren't — this is a real cleaning task).
2. **Central tendency and spread**: for the happiness score and each explanatory factor, compute mean, median, standard deviation, and interquartile range; explain in writing when mean and median diverge and why.
3. **Distribution shape**: plot histograms and boxplots for each numeric variable; identify skewness and note which variables are roughly normal vs. heavily skewed.
4. **Group comparison**: group countries by continent/region and compare happiness score distributions using side-by-side boxplots or violin plots. Compute group means and group variances.
5. **Ranking and change over time**: identify the 10 biggest "gainers" and "losers" in happiness score across your year range, and check whether that's a fair comparison (does the underlying factor data explain the change, and was it measured in the same way in every year?).
6. **Correlation study**: compute correlations between happiness score and each explanatory factor. Rank factors by strength of association. Plot scatter plots with regression lines (visual only, no fitting a model yet) for the two strongest relationships.
7. **Statistical comparison**: run a two-sample comparison (e.g., independent t-test or Mann-Whitney U) comparing happiness scores between two regions, and correctly interpret and report the result including its limitations.
8. **Dashboard-style summary**: build one composite figure (using `matplotlib` subplots or a `seaborn` grid) that tells the full story in a single glance.

## Deliverables
- A tidy, merged dataset saved as a single clean CSV.
- A notebook with statistics tables (rendered with `pandas` styling or as markdown tables) and at least 10 plots.
- A one-page written brief summarizing which factors most explain happiness differences, written for a policy audience.

## Skills & concepts covered
- Merging and tidying multi-year panel data
- Mean, median, mode, variance, standard deviation, IQR, skewness, kurtosis
- Boxplots, violin plots, histograms, and when to prefer each
- Group-wise aggregation and comparison
- Correlation vs. causation framing
- Basic hypothesis testing (t-test / Mann-Whitney U) and p-value interpretation
- Communicating statistical nuance without overstating certainty

## Time budget
- Data loading, merging, name reconciliation: 1 hr
- Descriptive statistics and distribution shape: 1.5 hr
- Group comparisons and ranking: 1.5 hr
- Correlation and hypothesis testing: 1 hr
- Write-up and composite figure: 1 hr

## Evaluation checklist
- [ ] Multi-year data is correctly merged with no silently dropped countries
- [ ] Every reported statistic is paired with the right measure of spread
- [ ] At least one skewed and one roughly symmetric variable are identified and explained
- [ ] A statistical test is run and its p-value is interpreted correctly (not as "the model is right")
- [ ] The written brief avoids causal language for a correlational finding

## Common pitfalls
- Reporting only the mean when the distribution is clearly skewed (use the median too).
- Treating a statistically significant p-value as automatically meaningful — always pair it with effect size.
- Silently losing countries during merges because of inconsistent naming ("United States" vs. "United States of America") — check row counts before and after every merge.
- Implying causation from correlation in the write-up.

## Stretch goals
- Compute a rolling multi-year trend per country and identify the most volatile vs. most stable countries.
- Build a "z-score leaderboard" showing which countries are the biggest positive/negative outliers relative to their region's mean.
- Recreate one chart from the official World Happiness Report and compare your result to theirs.

## Further reading / concepts to research
- Skewness and kurtosis, and how they affect which summary statistics are trustworthy
- Simpson's paradox in group comparisons
- The difference between statistical significance and practical/policy significance
