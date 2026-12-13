# 14. Classical Time Series Forecasting — Retail Sales with ARIMA/SARIMA

**Tier:** Novice (14/50) | **Estimated time:** 7–8 hours | **Prerequisites:** [02. Descriptive Statistics](../02_descriptive-statistics-world-happiness/02_descriptive-statistics-world-happiness.md)

## Objective
Forecast future retail sales using classical time series methods — decomposition, ARIMA, and seasonal ARIMA (SARIMA) — with proper time-aware validation. Learn why time series data breaks the standard i.i.d. assumptions baked into everything you've done so far.

## Why this matters
Time series is its own discipline within data science: observations are ordered and dependent, standard k-fold cross-validation is invalid (it leaks the future into the past), and "is this pattern real or a coincidence" requires different diagnostic tools (autocorrelation, stationarity tests) than cross-sectional data. Almost every business has some forecasting need — demand, revenue, traffic, inventory — making this one of the highest-value skills in this curriculum.

## The dataset
A retail sales time series with clear trend and seasonality — the "Store Item Demand Forecasting Challenge" or "Walmart Recruiting - Store Sales Forecasting" datasets on Kaggle work well, or the "Air Passengers" dataset for a simpler, classic starting point before moving to a messier retail series. Aim for at least 2–3 years of data at daily or weekly granularity to have enough seasonal cycles to model.

## Suggested tools
`pandas`, `statsmodels` (`seasonal_decompose`, `ARIMA`, `SARIMAX`, `acf`/`pacf` plots, `adfuller`), `pmdarima` (optional, for `auto_arima`), `matplotlib`.

## Milestones
1. **Build and visualize the series**: aggregate to a single clean time series (e.g., total weekly sales), plot it, and describe visually what trend, seasonality, and noise look like in this specific series.
2. **Decomposition**: apply classical or STL decomposition to split the series into trend, seasonal, and residual components; discuss what each component reveals.
3. **Stationarity testing**: run the Augmented Dickey-Fuller test on the raw series, then on the differenced series, and explain what stationarity means and why ARIMA requires it.
4. **ACF/PACF diagnosis**: plot autocorrelation and partial autocorrelation functions on the (differenced) series, and use them to propose candidate `(p, d, q)` orders by hand before letting any auto-selection tool choose for you.
5. **Fit ARIMA and evaluate residuals**: fit your hand-chosen ARIMA model, then check residual diagnostics — a residual ACF plot, a Ljung-Box test for remaining autocorrelation, and a residual normality check.
6. **Fit SARIMA for seasonality**: extend to SARIMA with a seasonal `(P, D, Q, s)` component, and compare its residual diagnostics and forecast quality against the non-seasonal ARIMA model.
7. **Proper time-series validation**: implement a rolling-origin (walk-forward) backtest — never a random train/test split — where you repeatedly train on data up to time *t* and forecast forward, sliding *t* ahead each time.
8. **Forecast with uncertainty**: produce a final multi-step-ahead forecast with confidence intervals, and compare it against a naive baseline (e.g., seasonal naive: "this week equals the same week last year") to prove your model earns its complexity.

## Deliverables
- A decomposition plot (trend/seasonal/residual) with written interpretation.
- ACF/PACF plots with your manually reasoned `(p, d, q)` order selection documented.
- Residual diagnostic plots (ACF of residuals, Ljung-Box test result) for your final model.
- A walk-forward backtest results table/plot comparing your SARIMA model to a naive seasonal baseline across multiple forecast origins.
- A final forecast plot with confidence intervals for a stated future horizon.

## Skills & concepts covered
- Time series decomposition (trend, seasonality, residual)
- Stationarity and the Augmented Dickey-Fuller test
- Differencing to induce stationarity
- ACF/PACF-based order selection for ARIMA
- ARIMA and SARIMA modeling
- Residual diagnostics specific to time series (Ljung-Box test)
- Walk-forward (rolling-origin) validation, and why standard k-fold CV is invalid for ordered data
- Naive baselines (seasonal naive, last-value) as a sanity floor for any forecasting model

## Time budget
- Series construction, visualization, decomposition: 1.5 hr
- Stationarity testing and differencing: 1 hr
- ACF/PACF diagnosis and ARIMA fitting: 2 hr
- SARIMA fitting and residual diagnostics: 1.5 hr
- Walk-forward backtesting and final forecast: 2 hr

## Evaluation checklist
- [ ] Stationarity is tested explicitly (ADF test) before and after differencing
- [ ] `(p, d, q)` order is reasoned from ACF/PACF plots, not chosen blindly or purely by `auto_arima`
- [ ] Residual diagnostics (Ljung-Box, residual ACF) are checked and reported for the final model
- [ ] Validation uses a walk-forward/rolling-origin scheme, never a random shuffle-based split
- [ ] The model is compared against a naive seasonal baseline and beats it on the backtest, or the write-up honestly explains why it doesn't

## Common pitfalls
- Using a random train/test split (or k-fold CV) on time series data — this leaks future information into the training set and produces meaningless validation scores.
- Fitting ARIMA on a non-stationary series and being surprised when forecasts diverge or residuals show clear leftover structure.
- Trusting `auto_arima` output without checking residual diagnostics — an automatically selected model can still fail the Ljung-Box test.
- Reporting forecast accuracy without a naive baseline for comparison — a sophisticated model that barely beats "predict last year's value" isn't earning its complexity.

## Stretch goals
- Add exogenous regressors (e.g., holiday flags, promotions) using `SARIMAX`'s exogenous variable support, and measure the forecast improvement.
- Compare your SARIMA model against Facebook Prophet on the same walk-forward backtest (a preview of [Project 31](../31_time-series-deep-learning-prophet-lstm/31_time-series-deep-learning-prophet-lstm.md)).
- Forecast multiple related series (e.g., multiple stores) and investigate whether a single global model or per-series local models perform better.

## Further reading / concepts to research
- The Box-Jenkins methodology for ARIMA model identification
- Unit roots and why they cause non-stationarity
- The difference between additive and multiplicative seasonal decomposition, and when each applies
