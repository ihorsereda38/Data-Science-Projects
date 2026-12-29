# 31. Time Series Deep Learning — Multi-Horizon Forecasting with Prophet & LSTM

**Tier:** Advanced (31/50) | **Estimated time:** 9 hours | **Prerequisites:** [14. Time Series & Spectral Analysis](../14_time-series-spectral-analysis-neural-signals/14_time-series-spectral-analysis-neural-signals.md), [28. Deep Learning for NLP](../28_deep-learning-nlp-rnn-lstm-text-classification/28_deep-learning-nlp-rnn-lstm-text-classification.md)

## Objective
Extend your time series forecasting toolkit beyond SARIMA to Facebook Prophet (an automated, business-friendly decomposition model) and an LSTM-based deep learning forecaster, on a more complex multi-seasonal series, with proper multi-horizon evaluation.

## Why this matters
SARIMA struggles with multiple overlapping seasonalities (daily + weekly + yearly) and irregular events (holidays, promotions), which Prophet handles natively and elegantly. Deep learning forecasters (LSTMs, and later transformers) can capture complex nonlinear temporal dependencies and multivariate relationships that classical models can't, at the cost of needing more data and careful validation. Knowing when each tool is the right choice — not just how to run each one — is the actual skill.

## The dataset
A dataset with multiple seasonalities and known events — energy/electricity demand data (hourly, with daily/weekly/yearly seasonality) or a retail dataset with known holiday effects (e.g., the "Rossmann Store Sales" Kaggle dataset, which has store closures, promotions, and holidays baked in) works well.

## Suggested tools
`Prophet` (`prophet` package), `PyTorch` or `TensorFlow/Keras` (for the LSTM forecaster), `pandas`, `matplotlib`, `scikit-learn` (`MinMaxScaler`).

## Milestones
1. **Multi-seasonality diagnosis**: visualize the series at multiple time granularities (hourly-within-day, daily-within-week, monthly-within-year) to confirm which seasonal patterns actually exist before modeling them.
2. **Prophet baseline**: fit Prophet with default settings, plot its automatic trend/seasonality decomposition, and evaluate forecast accuracy via walk-forward validation (reusing the discipline from [Project 14](../14_time-series-spectral-analysis-neural-signals/14_time-series-spectral-analysis-neural-signals.md)).
3. **Prophet with holidays and regressors**: add a holiday calendar and any known external regressors (e.g., promotions, temperature) to Prophet, and measure the accuracy improvement over the baseline.
4. **Sequence framing for deep learning**: transform the time series into supervised learning windows (sliding input window → forecast horizon), and correctly split train/validation/test in temporal order (no shuffling across time).
5. **LSTM forecaster**: build and train an LSTM-based sequence-to-sequence (or sequence-to-vector) forecaster on the windowed data, using proper scaling fit only on the training period.
6. **Multi-horizon evaluation**: evaluate both Prophet and the LSTM at multiple forecast horizons (e.g., 1-step, 7-step, 30-step ahead) since error typically grows with horizon — report accuracy metrics per horizon, not just a single aggregate number.
7. **Uncertainty quantification**: compare Prophet's native uncertainty intervals against a simple approach for the LSTM (e.g., Monte Carlo dropout or quantile loss for prediction intervals), and evaluate interval calibration (do ~90% of true values fall inside the 90% interval?).
8. **Final model selection**: build a comparison table (Prophet vs. LSTM vs. a SARIMA model that you fit on this dataset, with the workflow from Project 14) across all evaluated horizons, and recommend a model with justification tied to accuracy, interpretability, and implementation complexity trade-offs.

## Deliverables
- A multi-granularity seasonality diagnosis (plots at hourly/daily/weekly/yearly views).
- Prophet's decomposition plot, before and after adding holidays/regressors.
- A properly windowed, temporally-split dataset for the LSTM forecaster.
- A multi-horizon accuracy comparison table across SARIMA, Prophet, and LSTM.
- An uncertainty interval calibration check for at least one model.

## Skills & concepts covered
- Multiple/overlapping seasonality diagnosis
- Prophet's additive decomposition model (trend + seasonality + holidays + regressors)
- Supervised-learning framing of time series (sliding window construction)
- LSTM-based sequence forecasting
- Multi-horizon forecast evaluation (error growth with horizon)
- Prediction interval construction and calibration checking
- Cross-paradigm model comparison (classical vs. Bayesian-flavored decomposition vs. deep learning)

## Time budget
- Seasonality diagnosis: 1 hr
- Prophet baseline and enhanced model: 2 hr
- Sequence windowing and LSTM construction: 2.5 hr
- Multi-horizon evaluation: 1.5 hr
- Uncertainty quantification: 1 hr
- Final comparison and write-up: 1 hr

## Evaluation checklist
- [ ] Seasonality patterns are diagnosed visually before being modeled, not assumed
- [ ] Prophet's holiday/regressor additions are shown to measurably improve accuracy over the baseline
- [ ] Time series windowing for the LSTM is split temporally with zero shuffling across the time axis
- [ ] Accuracy is reported per forecast horizon, showing how error grows with horizon length
- [ ] At least one model's prediction intervals are checked for calibration, not just reported
- [ ] A final comparison spans classical (SARIMA), decomposition-based (Prophet), and deep learning (LSTM) approaches

## Common pitfalls
- Randomly shuffling windowed sequences into train/validation/test, leaking future information into training (the single most common time-series ML mistake).
- Scaling the entire series (including future/test values) before splitting, rather than fitting the scaler only on the training period.
- Reporting a single-horizon accuracy number and implying it holds at all horizons, when forecast error typically compounds significantly at longer horizons.
- Assuming deep learning automatically outperforms Prophet/SARIMA — on many business time series with limited data and strong seasonality, Prophet is highly competitive and much simpler to maintain.

## Stretch goals
- Add a multivariate LSTM that incorporates exogenous features (promotions, weather) alongside the target series, and measure the improvement over the univariate LSTM.
- Implement quantile regression (pinball loss) for the LSTM to produce proper prediction intervals rather than relying on Monte Carlo dropout.
- Try NeuralProphet (a hybrid of Prophet's interpretability and neural network flexibility) as a middle-ground comparison point.

## Further reading / concepts to research
- Prophet's generalized additive model formulation and why it's well-suited to business time series with holidays
- Sequence-to-sequence vs. sequence-to-vector framings for multi-step forecasting
- Quantile/pinball loss for producing calibrated prediction intervals from a neural network
