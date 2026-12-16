# 14. Time Series & Spectral Analysis — From ARIMA Forecasting to Neural Oscillations

**Tier:** Novice (14/50) · BCI rewrite | **Estimated time:** 9 hours | **Prerequisites:** [13. Hypothesis Testing — A/B and Neural Data](../13_hypothesis-testing-ab-and-neural-data/13_hypothesis-testing-ab-and-neural-data.md), [B01. Signals & DSP](../B01_signals-dsp-fundamentals/B01_signals-dsp-fundamentals.md), [B02. Neuroscience for BCI + MNE](../B02_neuroscience-eeg-mne-basics/B02_neuroscience-eeg-mne-basics.md)

*Rewritten from the original "Classical Time Series Forecasting — Retail Sales with ARIMA/SARIMA" project. Part A keeps a condensed ARIMA core (stationarity, ACF/PACF, residual diagnostics, walk-forward validation). Part B applies the same time-series thinking to EEG: autoregressive models as spectral estimators, time–frequency analysis, and non-stationarity, the reason BCI decoders degrade over a session.*

## Objective
Learn why time series break the i.i.d. assumption and how to model them, first on a classic forecasting problem, then on neural signals. On EEG, use autoregressive (AR) models the way BCIs do: as short-window spectral estimators. Compare time–frequency methods and their resolution trade-offs. Separate oscillatory peaks from the aperiodic 1/f background. Measure how EEG features drift during a session.

## Why this matters
EEG is a time series, and almost every BCI feature is a spectral estimate over a short window. Online BCIs often use **AR spectra** because they give smooth, high-resolution spectra from windows of only 0.5–1 s, where Welch's method has too few samples. The ARIMA concepts carry straight over: stationarity, autocorrelation, model order selection, residual whiteness. And the hardest BCI problem in practice, decoders that get worse over a session or across days, is a *non-stationarity* problem. You need to be able to measure it before you can fix it.

## The dataset
1. **Part A:** one retail sales series with trend and seasonality, e.g. the "Store Item Demand Forecasting Challenge" (Kaggle) aggregated to weekly total sales. Keep it simple.
2. **Part B:** **PhysioNet EEGMMIDB** (resting runs 1–2 and imagery runs 4, 8, 12, as in B02) and **BCI Competition IV 2a** via MOABB (`BNCI2014_001`, two sessions on different days) for the non-stationarity analysis.

## Suggested tools
`pandas`, `statsmodels` (`tsa.stattools.adfuller`, `acf`, `pacf`, `tsa.arima.model.ARIMA`, `tsa.ar_model.AutoReg`, `stats.diagnostic.acorr_ljungbox`), `scipy.signal` (`welch`, `stft`), `mne` (`time_frequency.psd_array_multitaper`, `Epochs.compute_tfr`), `specparam` (formerly `fooof`), `matplotlib`.

## Milestones

### Part A — ARIMA core (≈ 3 h)
1. **Stationarity and diagnosis**: plot and decompose the weekly series (STL), test stationarity with ADF before and after differencing, and choose `(p, d, q)` *by hand* from ACF/PACF plots.
2. **Fit, check, validate**: fit ARIMA (and SARIMA if the seasonality needs it), check residuals (residual ACF, Ljung–Box), and evaluate with a **walk-forward** backtest against a seasonal-naive baseline.

### Part B — Neural time series (≈ 6 h)
3. **Is EEG stationary?** On one resting EEG channel (Oz, eyes closed), run ADF tests on windows of 1 s, 10 s and 60 s, and plot the variance and alpha power of consecutive 2 s windows over the whole run. Write down which notion of stationarity matters for a BCI (weak stationarity *within a decoding window*) and whether it holds.
4. **AR models of EEG**: fit AR(p) models (`AutoReg`) to 1 s EEG segments. Choose the order with AIC/BIC across many segments, and check residual whiteness with Ljung–Box. Then derive the **AR power spectrum** from the coefficients yourself, using the transfer function of an all-pole filter, and implement it.
5. **AR spectrum vs. Welch on short windows**: on 0.5 s, 1 s and 4 s windows, compare your AR spectrum with Welch's PSD for the alpha peak (eyes closed) and the mu peak (motor imagery). Which estimate is more stable from window to window at 0.5 s? Show it with the variance of the alpha-band estimate over 50 windows.
6. **Time–frequency resolution**: on imagery epochs, compute the time–frequency representation of C3 with (a) STFT with short and long windows, (b) Morlet wavelets with 3 vs. 10 cycles, and (c) multitapers. Show the time–frequency uncertainty trade-off in one figure and state which you'd use to *detect* the ERD onset and which to *measure* its frequency precisely.
7. **Periodic vs. aperiodic**: fit `specparam` (FOOOF) to resting spectra of 10 subjects. Separate the 1/f aperiodic component (offset, exponent) from the alpha peak (frequency, power, width). Show that "alpha band power" as a simple band average mixes both, and find a subject where this would change a conclusion.
8. **Non-stationarity across a session and days**: on BNCI2014_001, compute log mu/beta band power at C3/C4 per trial and plot it against trial number for session 1 and session 2. Fit a simple trend, test it, and compare the feature distributions of the two sessions. Connect this to the cross-session drop you measured in project 09.
9. **Forecasting the signal itself (short)**: use your AR model to predict EEG 1–50 ms ahead and plot prediction error against horizon. Explain why AR prediction is useful for reducing filter delay at the end of a real-time window (preview of project 45), and why it fails beyond a few cycles.

## Deliverables
- Part A: decomposition, ACF/PACF with reasoned orders, residual diagnostics, walk-forward backtest vs. seasonal naive.
- Stationarity figure (window ADF + rolling variance/alpha power) with interpretation.
- Your own AR-spectrum implementation (derivation in a markdown cell), checked against a known AR process with an analytically known spectrum.
- AR vs. Welch stability comparison on short windows.
- A time–frequency trade-off figure (STFT / wavelet / multitaper).
- A `specparam` table for 10 subjects and the "band power is misleading here" example.
- The session/day drift figure with a test and a link to project 09.

## Skills & concepts covered
- Stationarity (strict vs. weak), ADF test, differencing
- ACF/PACF, ARIMA order selection, residual diagnostics, walk-forward validation
- AR models as spectral estimators; AR spectrum derivation; AIC/BIC order selection
- Welch vs. parametric spectral estimation on short windows
- STFT, Morlet wavelets, multitapers; time–frequency uncertainty
- Periodic vs. aperiodic (1/f) components of neural spectra
- Non-stationarity of EEG features within and across sessions

## Time budget
- Part A ARIMA core: 3 hr
- Stationarity of EEG: 0.75 hr
- AR models, AR spectrum derivation and implementation: 1.75 hr
- AR vs. Welch, time–frequency comparison: 1.5 hr
- specparam, non-stationarity, AR prediction: 2 hr

## Evaluation checklist
- [ ] Part A: orders reasoned from ACF/PACF, residuals checked, walk-forward validation with a naive baseline
- [ ] The AR spectrum is derived and implemented, then validated on a synthetic AR process with known spectrum
- [ ] AR order is selected with an information criterion and residual whiteness is checked
- [ ] AR vs. Welch is compared quantitatively (variance over windows), not only visually
- [ ] The time–frequency figure shows the trade-off and the choice of method is justified by the question
- [ ] Periodic and aperiodic components are separated, and the consequence for band-power features is shown
- [ ] Non-stationarity is measured and tested, not just asserted, and linked to the project 09 results

## Common pitfalls
- Random train/test splits on time series (Part A), or shuffled CV on trials ordered in time (Part B).
- Treating a non-significant ADF test on a short window as proof of stationarity. Short windows have little power.
- Using too high an AR order on 0.5 s windows, so the spectrum shows spurious peaks.
- Comparing band power between subjects or conditions without checking whether the 1/f background changed.
- Choosing wavelet cycles or STFT window length by default, without relating them to the frequency and timing you want to resolve.

## Stretch goals
- Implement Burg's method for AR estimation and compare with Yule–Walker on short windows.
- Track the alpha-peak frequency over a session with a sliding AR model and relate it to drowsiness/vigilance literature.
- Fit a multivariate AR model to C3, Cz and C4 and compute a simple directed connectivity measure (Granger causality). Read about its pitfalls with volume conduction first.

## Further reading / concepts to research
- Hyndman & Athanasopoulos, *Forecasting: Principles and Practice* (free online): ARIMA chapters
- McFarland & Wolpaw (2008), "Sensorimotor rhythm-based brain–computer interface (BCI): model order selection for autoregressive spectral analysis", *Journal of Neural Engineering*
- Donoghue et al. (2020), "Parameterizing neural power spectra into periodic and aperiodic components", *Nature Neuroscience*
- Mike X Cohen, *Analyzing Neural Time Series Data* (2014): wavelet and multitaper chapters
- Shenoy et al. (2006), "Towards adaptive classification for BCI", *Journal of Neural Engineering*
