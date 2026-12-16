# B04. Motor-Imagery BCI — Common Spatial Patterns from Derivation to Benchmark

**Tier:** BCI Module (4/10) | **Estimated time:** 12 hours | **Prerequisites:** [B03. Electronics I](../B03_electronics-biopotential-basics/B03_electronics-biopotential-basics.md), [09. Evaluating BCI Decoders](../09_bci-decoder-evaluation-cross-validation/09_bci-decoder-evaluation-cross-validation.md), [11. Spatial Decomposition of EEG](../11_eeg-spatial-decomposition-pca-ica-tsne/11_eeg-spatial-decomposition-pca-ica-tsne.md), [12. Regularization](../12_regularization-hyperparameter-tuning-housing/12_regularization-hyperparameter-tuning-housing.md) | **Roadmap:** [BCI_ROADMAP.md](../BCI_ROADMAP.md)

## Objective
Build the classic motor-imagery BCI decoder yourself: **Common Spatial Patterns (CSP) + log-variance + LDA**. Derive CSP mathematically, implement it from scratch, verify it against MNE, interpret what it learned, and evaluate it with the full protocol from project 09. Then improve it with a filter bank and regularization, and report the result as an information transfer rate.

## Why this matters
CSP + LDA has been the reference method for motor-imagery BCIs for over two decades and is still the baseline every new method is compared against. It is also the cleanest example of a supervised spatial filter: where PCA maximizes variance and ICA maximizes independence (project 11), CSP maximizes the variance *ratio between two classes*, exactly the ERD contrast you saw in B02. If you can derive CSP, implement it and explain its failure modes (overfitting with few trials, sensitivity to artifacts and outliers, session-to-session drift), you understand the core of classical BCI decoding.

## The dataset
1. **BCI Competition IV 2a** via MOABB (`BNCI2014_001`): 9 subjects, 22 channels, 2 sessions, left vs. right hand (all 4 classes for the stretch goal).
2. **PhysioNet EEGMMIDB** imagery runs (4, 8, 12) for 10+ subjects: fewer trials per subject, which makes the overfitting problem visible.

## Suggested tools
`numpy`, `scipy.linalg.eigh` (generalized eigenvalue problem), `mne` (`decoding.CSP`, `viz.plot_topomap`), `scikit-learn` (`Pipeline`, `LinearDiscriminantAnalysis`, `GroupKFold`), `moabb` (`paradigms.LeftRightImagery`, evaluations), `matplotlib`.

## Milestones
1. **Derive CSP**: show that maximizing w^T C₁ w / w^T C₂ w (or with the composite covariance C₁ + C₂ in the denominator) leads to a **generalized eigenvalue problem**, via the Rayleigh quotient. Explain why the eigenvectors at *both* ends of the spectrum are useful, and why the log-variance of CSP-filtered signals is a natural feature (relate it to band power from B02).
2. **Implement CSP from scratch**: band-pass 8–30 Hz, epoch the task window, estimate class covariances (normalized per trial), solve with `scipy.linalg.eigh(A, B)`, and keep 2–3 filters per end. Verify your filters and features against `mne.decoding.CSP` on the same data.
3. **Filters vs. patterns**: plot the CSP **filters** and the corresponding **patterns** (columns of the inverse/mixing matrix) as topographies. Explain, following Haufe et al., why patterns, not filters, are the ones to interpret physiologically. Do the patterns show the contralateral sensorimotor focus you expect from B02?
4. **The full decoder, evaluated properly**: build `Pipeline(CSP → log-variance → LDA)` and evaluate it with the project 09 protocol: run-grouped within-session CV, cross-session (train session 1 → test session 2), chance levels per subject, and subject-level comparison with your band-power baseline from project 09.
5. **Leakage check**: fit CSP once on all trials and then cross-validate the LDA, and compare with CSP inside the pipeline. Quantify the inflation. Why is CSP leakage worse than scaler leakage?
6. **Few trials, regularization, outliers**: on EEGMMIDB (few trials per class), plot accuracy vs. number of training trials for standard CSP and **regularized CSP** (shrinkage-regularized covariances, as in project 12). Inject one artifact-laden trial and show how much it rotates the CSP filters.
7. **Frequency bands and time windows**: implement a **filter-bank CSP**: CSP in several sub-bands (e.g. 4 Hz bands from 4 to 40 Hz), then feature selection. Keep the band selection *inside* nested CV. Compare with the fixed 8–30 Hz pipeline.
8. **From accuracy to usefulness**: compute the **information transfer rate** (bits/min) per subject, given the trial length and number of classes. Then sweep the decision window (1, 2, 3, 4 s): shorter windows mean more decisions per minute but lower accuracy. Find the ITR-optimal window.
9. **Benchmark write-up**: run your best pipeline through MOABB's `WithinSessionEvaluation` and `CrossSessionEvaluation` alongside MNE's CSP+LDA, and write a one-page comparison with subject-level statistics.

## Deliverables
- The CSP derivation (markdown/LaTeX).
- Your own CSP implementation with a verification against MNE.
- Filter and pattern topographies with interpretation.
- An evaluation table: band power vs. CSP vs. regularized CSP vs. filter-bank CSP, within- and cross-session, per subject, with subject-level tests.
- The CSP leakage demonstration.
- Accuracy-vs-trials and outlier-sensitivity figures.
- ITR per subject and the ITR-vs.-window-length curve.
- A one-page benchmark report.

## Skills & concepts covered
- Rayleigh quotient and the generalized eigenvalue problem
- Common Spatial Patterns: derivation, implementation, interpretation
- Filters vs. patterns in linear decoding
- Log-variance features; LDA as a decoder
- Regularized CSP; sensitivity to outliers and small samples
- Filter-bank CSP with nested feature selection
- Within- and cross-session evaluation; benchmarking with MOABB
- Information transfer rate and the speed–accuracy trade-off

## Time budget
- Derivation: 1.5 hr
- From-scratch implementation and verification: 2 hr
- Filters vs. patterns: 1 hr
- Full evaluation and leakage check: 2 hr
- Regularization, outliers, few trials: 2 hr
- Filter bank with nested CV: 2 hr
- ITR and benchmark write-up: 1.5 hr

## Evaluation checklist
- [ ] CSP is derived as a generalized eigenvalue problem, with the role of both ends of the spectrum explained
- [ ] The from-scratch CSP matches MNE (up to sign/scaling) on the same data
- [ ] Patterns, not filters, are used for physiological interpretation
- [ ] CSP is fitted inside the CV pipeline, and the leakage of doing otherwise is quantified
- [ ] Within-session and cross-session results are reported separately, with chance levels and subject-level tests
- [ ] Band and window selection happen inside nested CV
- [ ] ITR is computed correctly and the window-length trade-off is shown

## Common pitfalls
- Fitting CSP on all data before cross-validation. It is supervised, so this is label leakage.
- Interpreting CSP filters as brain maps. Filters suppress noise as much as they extract signal; patterns are the interpretable part.
- Keeping too many CSP components with few trials, so the decoder overfits noise directions.
- Choosing the frequency band or time window from the test results.
- Forgetting that CSP is very sensitive to a single artifact-laden trial, because variance is a squared quantity.
- Reporting ITR with the wrong trial duration (leaving out the inter-trial interval), which inflates it.

## Stretch goals
- Extend to 4 classes (left, right, feet, tongue) with one-vs-rest CSP and compare with multiclass alternatives.
- Re-center session 2 (align its mean covariance to session 1) before applying the session-1 CSP and measure the cross-session gain. This previews B06.
- Implement a simple adaptive LDA that updates its class means during session 2 (unsupervised bias adaptation) and plot accuracy over trials.

## Further reading / concepts to research
- Ramoser, Müller-Gerking & Pfurtscheller (2000), "Optimal spatial filtering of single trial EEG during imagined hand movement", *IEEE Transactions on Rehabilitation Engineering*
- Blankertz et al. (2008), "Optimizing spatial filters for robust EEG single-trial analysis", *IEEE Signal Processing Magazine*
- Ang et al. (2008), "Filter Bank Common Spatial Pattern (FBCSP) in brain-computer interface", *IJCNN*
- Haufe et al. (2014), "On the interpretation of weight vectors of linear models in multivariate neuroimaging", *NeuroImage*
- Lotte & Guan (2011), "Regularizing common spatial patterns to improve BCI designs: unified theory and new algorithms", *IEEE Transactions on Biomedical Engineering*
- Wolpaw et al. (2002) on information transfer rate (see B02 reading)
