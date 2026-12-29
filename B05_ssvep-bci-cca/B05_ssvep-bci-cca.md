# B05. SSVEP BCI — Frequency Tagging, CCA and the Speed–Accuracy Trade-off

**Tier:** BCI Module (5/10) | **Estimated time:** 10 hours | **Prerequisites:** [B04. Motor-Imagery BCI](../B04_motor-imagery-bci-csp/B04_motor-imagery-bci-csp.md), [14. Time Series & Spectral Analysis](../14_time-series-spectral-analysis-neural-signals/14_time-series-spectral-analysis-neural-signals.md) | **Roadmap:** [BCI_ROADMAP.md](../BCI_ROADMAP.md)

## Objective
Build a steady-state visually evoked potential (SSVEP) BCI decoder. When a person looks at a target flickering at a fixed frequency, the visual cortex responds at that frequency and its harmonics. Decode which target is attended, starting with a simple spectral-peak detector, then **canonical correlation analysis (CCA)**, which you derive and implement, then filter-bank CCA. Measure how decoding accuracy and information transfer rate depend on the window length.

## Why this matters
SSVEP BCIs are the fastest non-invasive BCIs in the literature, used for spellers with dozens of targets. They are also a perfect contrast to motor imagery: an *evoked*, stimulus-locked signal with high SNR, decodable with little or no training. CCA, the core method, is another generalized eigenvalue problem (like CSP), now between EEG and a set of reference signals. Knowing when a training-free method is enough, and when trained methods win, is a practical design skill.

## The dataset
An SSVEP dataset from MOABB, e.g. `Nakanishi2015` (12 targets, 8 occipital channels, 9 subjects in MOABB) or the 40-target Tsinghua benchmark (`Wang2016`, 34 subjects in MOABB, 64 channels). Check the MOABB docs for current names and sizes. Start with the smaller one.

*Note: you only analyze recordings. Do not build or look at flickering stimuli yourself without reading about photosensitive epilepsy risks first.*

## Suggested tools
`numpy`, `scipy` (`linalg`, `signal`), `scikit-learn` (`cross_decomposition.CCA` for verification), `mne`, `moabb` (`paradigms.SSVEP`), `matplotlib`.

## Milestones
1. **See the response**: epoch the data per target, compute the PSD over occipital channels (O1, Oz, O2) for each target frequency, and plot the SNR spectrum (power at a frequency bin divided by the mean of neighbouring bins). Find the fundamental and harmonics. How many harmonics carry signal?
2. **Baseline decoder: spectral peak**: classify each trial by the target frequency with the highest SNR (summing fundamental + harmonics). Report accuracy per subject with chance levels (project 09).
3. **Derive CCA**: given multichannel EEG X and reference signals Y (sines and cosines at the target frequency and its harmonics), derive CCA as the maximization of corr(Xa, Yb). Show it becomes a generalized eigenvalue problem, or an SVD of the whitened cross-covariance. Explain why the sine *and* cosine are needed (phase).
4. **Implement CCA by hand**: implement it with NumPy, verify the canonical correlations against `sklearn.cross_decomposition.CCA`, and build the **training-free CCA decoder**: for each trial, the target whose references give the highest canonical correlation.
5. **Window length vs. accuracy vs. ITR**: evaluate both decoders for windows of 0.5–4 s. Plot accuracy and ITR against window length (include a realistic gaze-shift time in the ITR). Where is the ITR optimum, and how does it differ between subjects?
6. **Filter-bank CCA**: decompose the EEG into several sub-bands that start at different lower edges, apply CCA in each, and combine the correlations with decreasing weights over sub-band index. Tune the number of sub-bands and weights on part of the subjects only, then evaluate on the others.
7. **A trained method**: implement (or use a library version of) a calibration-based decoder: either **individual-template CCA** (averaged training trials as references) or **task-related component analysis (TRCA)**. Evaluate with proper trial-level CV *within* each subject. How many training trials does it need to beat the training-free FBCCA?
8. **Design memo**: write one page for a hypothetical product team: "SSVEP speller: training-free or calibrated?", with the speed–accuracy curves, the calibration cost, and user-related caveats (visual fatigue, photosensitivity, need for gaze control).

## Deliverables
- SNR spectra per target with fundamentals and harmonics marked.
- The CCA derivation and your own implementation, verified against scikit-learn.
- An accuracy and ITR vs. window length figure for spectral peak, CCA, FBCCA and the trained method.
- A table per subject with chance levels and the optimal window.
- The design memo.

## Skills & concepts covered
- Evoked vs. induced responses; frequency tagging; harmonics; SNR spectra
- Canonical correlation analysis: derivation, implementation, reference-signal design
- Training-free vs. calibration-based decoders
- Filter-bank designs
- Window length, ITR and the speed–accuracy trade-off
- Practical BCI design trade-offs (calibration cost, user comfort, safety)

## Time budget
- SNR spectra and peak decoder: 1.5 hr
- CCA derivation and implementation: 2.5 hr
- Window-length and ITR analysis: 1.5 hr
- Filter-bank CCA: 1.5 hr
- Trained method: 2 hr
- Design memo: 1 hr

## Evaluation checklist
- [ ] Harmonics are identified from SNR spectra, not assumed
- [ ] CCA is derived as an eigenvalue/SVD problem, and the hand implementation matches scikit-learn
- [ ] Accuracy is reported with chance levels for the actual number of targets and trials
- [ ] ITR uses the real selection time, including a gaze-shift interval
- [ ] FBCCA parameters are tuned on different subjects from those used for evaluation
- [ ] The trained method is evaluated with within-subject CV and compared at equal window lengths
- [ ] The memo makes a concrete recommendation with its trade-offs

## Common pitfalls
- Using only sine references (no cosine), which makes the decoder phase-sensitive.
- Picking the number of harmonics or sub-bands by looking at test accuracy.
- Comparing methods at different window lengths.
- Computing ITR from the analysis window only, leaving out the time to shift gaze. This overstates speed.
- Assuming SSVEP works equally well for everyone, or at every stimulation frequency.

## Stretch goals
- Implement extended CCA (combining standard and template-based correlations) and compare it with TRCA.
- Simulate an asynchronous use case: add "no-target" (rest) epochs and design a confidence threshold that avoids false selections (connects to calibration in project 09).
- Cross-subject transfer: use templates from other subjects for a new user and measure the loss compared with their own calibration.

## Further reading / concepts to research
- Lin et al. (2006), "Frequency recognition based on canonical correlation analysis for SSVEP-based BCIs", *IEEE Transactions on Biomedical Engineering*
- Chen et al. (2015), "Filter bank canonical correlation analysis for implementing a high-speed SSVEP-based brain–computer interface", *Journal of Neural Engineering*
- Nakanishi et al. (2018), "Enhancing detection of SSVEPs for a high-speed brain speller using task-related component analysis", *IEEE Transactions on Biomedical Engineering*
- Wang et al. (2017), "A benchmark dataset for SSVEP-based brain–computer interfaces", *IEEE Transactions on Neural Systems and Rehabilitation Engineering*
- Fisher et al. (2005), "Photic- and pattern-induced seizures: a review for the Epilepsy Foundation of America Working Group", *Epilepsia*
