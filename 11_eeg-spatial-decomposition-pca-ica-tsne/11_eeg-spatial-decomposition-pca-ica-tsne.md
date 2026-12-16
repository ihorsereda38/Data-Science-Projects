# 11. Spatial Decomposition of EEG — PCA, ICA and t-SNE, from Digits to Eye-Blink Removal

**Tier:** Novice (11/50) · BCI rewrite | **Estimated time:** 9 hours | **Prerequisites:** [10. K-Means Clustering](../10_kmeans-clustering-customer-segmentation/10_kmeans-clustering-customer-segmentation.md), [09. Evaluating BCI Decoders](../09_bci-decoder-evaluation-cross-validation/09_bci-decoder-evaluation-cross-validation.md)

*Rewritten from the original "Dimensionality Reduction — PCA & t-SNE" project. The PCA and t-SNE core is kept (shortened, on the digits dataset); ICA and multichannel EEG are added, because linear spatial decomposition is the heart of EEG preprocessing and of spatial filters like CSP (module B04).*

## Objective
Understand linear decomposition from first principles and apply it where it matters for BCIs. First, learn PCA and t-SNE on a familiar dataset (handwritten digits). Then treat a 22-channel EEG recording as a mixture of underlying sources: see why PCA (uncorrelated components) cannot separate them, use **Independent Component Analysis** (statistically independent components) to isolate and remove eye-blink artifacts, and measure what the cleaning does to a decoder. Finish by visualizing trials with t-SNE to see what dominates EEG variability.

## Why this matters
Each EEG electrode records a mix of many sources: brain areas, eye movements, muscles, line noise. Almost every serious EEG pipeline separates those sources with a linear "unmixing" matrix: PCA for compression, ICA for artifact removal, CSP and xDAWN for decoding. They differ only in *what* the unmixing optimizes. If you understand PCA and ICA as matrix factorizations, CSP will be a small step. There is also a trap specific to BCIs: a decoder can learn from artifacts (e.g. subjects blink differently in different conditions), so cleaning can *lower* accuracy, and that lower number is the honest one.

## The dataset
1. **scikit-learn `digits`** (8×8 images, 64 features, ~1,800 samples) for Part A.
2. **BCI Competition IV 2a** via MOABB (`BNCI2014_001`): 22 EEG + **3 EOG channels**, 250 Hz. The EOG channels record eye movements directly, so you can check whether your "eye" components really are eye components. Use 2–3 subjects.
3. *(For milestone 9)* Your `features_mi.csv` from B02 (10 subjects of EEGMMIDB).

## Suggested tools
`numpy` (`linalg.eigh`, `linalg.svd`), `scikit-learn` (`PCA`, `FastICA`, `TSNE`), `mne` (`preprocessing.ICA`, `ICA.find_bads_eog`, `ICA.plot_components`, `ICA.plot_sources`, `ICA.apply`), `moabb`, optionally `umap-learn`, `matplotlib`.

## Milestones

### Part A — PCA and t-SNE on digits (≈ 2.5 h)
1. **PCA from scratch**: implement PCA yourself (center → covariance → `eigh`, and separately via SVD), check it against `sklearn.decomposition.PCA`, and derive in writing why the eigenvectors of the covariance matrix maximize projected variance. Plot explained variance (per component and cumulative) and choose a component count for 90–95 %.
2. **Reconstruction and loadings**: reconstruct digits from 5, 20 and 50 components, and show the top 3 components as images. What variation does each capture?
3. **t-SNE and its instability**: compare 2D PCA with t-SNE (perplexity 5, 30, 50, 100; two random seeds). Write which aspects of a t-SNE plot are trustworthy (local neighbourhoods) and which are not (cluster sizes, distances between clusters).

### Part B — EEG as a mixture of sources (≈ 6.5 h)
4. **The cocktail party, synthetically**: create 3 known sources (a 10 Hz sine, a sawtooth, sparse "blink-like" spikes) and mix them into 4 "channels" with a random mixing matrix. Apply PCA and `FastICA`. Show that PCA recovers *uncorrelated* but still mixed signals, while ICA recovers the original sources (up to order, sign and scale). Explain why with the assumptions of each method (orthogonality and variance vs. statistical independence and non-Gaussianity).
5. **PCA on real EEG**: on one subject of BNCI2014_001, compute the spatial covariance of the 22 EEG channels and its eigen-decomposition. Plot the first 3 components as **topographic maps** and their time courses. Explain the shape of the eigenvalue spectrum and what a "rank-deficient" covariance means after average referencing.
6. **ICA for artifact removal**: fit MNE's ICA on a 1 Hz high-pass filtered copy of the data (explain why), identify eye components (a) visually from topographies and time courses and (b) objectively with the EOG channels (`find_bads_eog`). Do the two methods agree?
7. **Before and after**: apply the ICA cleaning to the original data. Show raw traces of frontal channels before/after around blinks, the correlation of each EEG channel with the EOG before/after, and the PSD before/after at C3/C4. Quantify how much non-eye signal you might have removed.
8. **Does cleaning change decoding?** Using your band-power + shrinkage-LDA pipeline from project 09 with run-grouped CV, compare left vs. right accuracy with and without ICA cleaning for 2–3 subjects. Interpret any difference: improvement, no change, or a *drop* that suggests the decoder had partly been using eye activity. Make sure ICA itself does not leak information across folds, and state how you ensured that.
9. **What dominates EEG variability?** Run t-SNE (or UMAP) on the per-trial features of all 10 subjects from `features_mi.csv`. Color the same embedding (a) by class and (b) by subject. Which structure dominates? Write what this implies for cross-subject decoding (preview of project 29).

## Deliverables
- Your own PCA implementation, verified against scikit-learn, with the variance-maximization derivation.
- Digits: explained-variance plot, reconstruction grid, t-SNE perplexity/seed grid with a written "trustworthy vs. artifact" note.
- Synthetic cocktail-party figure: true sources, mixtures, PCA output, ICA output.
- EEG PCA topographies and eigenvalue spectrum.
- ICA component topographies, the EOG-based identification, and before/after figures with quantification.
- A decoding table: with vs. without ICA, per subject, run-grouped CV.
- t-SNE of trials colored by class and by subject, with interpretation.

## Skills & concepts covered
- PCA as eigen-decomposition and SVD; explained variance; reconstruction
- t-SNE: neighbour preservation, perplexity, what not to read into it
- Linear mixing models; blind source separation
- ICA vs. PCA: independence vs. decorrelation, non-Gaussianity, ambiguities (order, sign, scale)
- Spatial covariance, topographic maps, rank deficiency after re-referencing
- EOG-assisted artifact identification and removal
- Artifacts as confounds in decoding
- Between-subject variability as the dominant structure in EEG

## Time budget
- Part A (PCA from scratch, reconstruction, t-SNE): 2.5 hr
- Synthetic cocktail party: 1 hr
- PCA on EEG: 1 hr
- ICA fitting, identification, before/after: 2.5 hr
- Decoding with/without ICA: 1 hr
- t-SNE of trials and write-up: 1 hr

## Evaluation checklist
- [ ] PCA is implemented from scratch and matches scikit-learn; the variance-maximization argument is written out
- [ ] t-SNE is run with ≥ 3 perplexities and 2 seeds, with a written note on what is trustworthy
- [ ] The synthetic experiment shows PCA failing and ICA succeeding, explained by their assumptions
- [ ] EEG components are shown as topographies, not just as numbers
- [ ] Eye components are identified both visually and with the EOG channels
- [ ] The effect of cleaning is quantified (EOG correlation, PSD), not only shown
- [ ] The with/without-ICA decoding comparison uses run-grouped CV and avoids leakage
- [ ] The t-SNE-by-subject result is interpreted in terms of cross-subject decoding

## Common pitfalls
- Running PCA/ICA on channels with very different scales (e.g. EEG and EOG together) without thinking about scaling.
- Fitting ICA on data with slow drifts (no high-pass). Drifts violate ICA's assumptions and produce poor components.
- Fitting ICA on the average-referenced data without accounting for the lost rank.
- Removing every component that "looks odd". Each removed component also removes some brain signal.
- Fitting ICA on all trials, then evaluating a decoder on the cleaned data, without considering whether this leaks information across folds.
- Treating t-SNE cluster distances or sizes as meaningful.

## Stretch goals
- Use `mne-icalabel` to classify components automatically and compare with your manual labels.
- Implement FastICA's fixed-point update yourself for the synthetic case and compare with scikit-learn.
- Remove the eye components with a regression on the EOG channels instead of ICA, and compare what each method removes.

## Further reading / concepts to research
- Hyvärinen & Oja (2000), "Independent component analysis: algorithms and applications", *Neural Networks*
- Makeig et al. (1996), "Independent component analysis of electroencephalographic data", *Advances in Neural Information Processing Systems*
- Jung et al. (2000), "Removing electroencephalographic artifacts by blind source separation", *Psychophysiology*
- Wattenberg, Viégas & Johnson (2016), "How to Use t-SNE Effectively", *Distill*
- The MNE-Python tutorial on repairing artifacts with ICA
