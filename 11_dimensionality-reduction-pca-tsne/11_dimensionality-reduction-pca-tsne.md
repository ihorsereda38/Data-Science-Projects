# 11. Dimensionality Reduction — PCA & t-SNE on High-Dimensional Data

**Tier:** Novice (11/50) | **Estimated time:** 6–7 hours | **Prerequisites:** [10. K-Means Clustering](../10_kmeans-clustering-customer-segmentation/10_kmeans-clustering-customer-segmentation.md)

## Objective
Understand dimensionality reduction from first principles by applying PCA (a linear method) and t-SNE (a nonlinear method) to a genuinely high-dimensional dataset — the handwritten digits dataset — and learn to distinguish reduction for *modeling* (compression, decorrelation) from reduction for *visualization* (2D plots humans can read).

## Why this matters
As soon as you work with images, text embeddings, or genomic data, you'll be dealing with hundreds or thousands of features. Dimensionality reduction is essential both as a preprocessing step (to fight the curse of dimensionality and multicollinearity) and as a diagnostic tool (to visually check if your data has separable structure before you even train a model). PCA and t-SNE solve overlapping but different problems, and conflating them is a common and costly mistake.

## The dataset
The `digits` dataset built into scikit-learn (8×8 grayscale handwritten digit images, 64 features, 10 classes, ~1,800 samples) for a fast, self-contained start; optionally scale up to the full MNIST dataset (784 features, 60,000+ samples, available via `fetch_openml` or Kaggle) for the stretch goals.

## Suggested tools
`scikit-learn` (`PCA`, `TSNE`, `StandardScaler`), `numpy`, `matplotlib`, `seaborn`.

## Milestones
1. **Understand the curse of dimensionality**: compute pairwise distances between random samples in progressively higher-dimensional random data (e.g., 2D, 10D, 100D) and plot how distance distributions become less discriminative as dimensions grow — build the intuition before touching real data.
2. **PCA mechanics**: fit PCA on the (scaled) digits dataset, plot the explained variance ratio per component and the cumulative explained variance curve, and determine how many components are needed to retain 90–95% of variance.
3. **Reconstruction and information loss**: reconstruct several digit images from a reduced number of principal components (e.g., 5, 20, 50) and visually compare them to the originals to make the "information loss" concrete.
4. **PCA for visualization**: project the data onto the first 2 principal components and plot, colored by true digit label; discuss how well-separated (or not) the classes appear.
5. **PCA loadings interpretation**: visualize the top 2–3 principal component loadings as images (since each pixel is a feature) to see what patterns of variation PCA is actually capturing.
6. **t-SNE for visualization**: run t-SNE on the same data (on the raw features, not the PCA output) and compare its 2D visualization to PCA's — note how much more separated the digit clusters appear.
7. **t-SNE hyperparameter sensitivity**: rerun t-SNE with different `perplexity` values (e.g., 5, 30, 50, 100) and observe how much the resulting layout changes — this is the core lesson about t-SNE's instability and the danger of over-interpreting cluster distances/sizes in a t-SNE plot.
8. **Downstream task comparison**: train a simple classifier (e.g., k-NN or logistic regression) on (a) raw features, (b) PCA-reduced features (your 90%-variance component count), and compare accuracy and training time — this demonstrates PCA's practical value as a preprocessing step, separate from its visualization use.

## Deliverables
- An explained-variance plot (per-component and cumulative) with your chosen component count justified.
- A side-by-side original vs. PCA-reconstructed image grid at 2–3 different component counts.
- PCA 2D and t-SNE 2D scatter plots, both colored by true label, with written comparison.
- A t-SNE perplexity sensitivity grid (multiple plots at different perplexity values).
- A results table comparing classifier accuracy/speed on raw vs. PCA-reduced features.

## Skills & concepts covered
- The curse of dimensionality (intuition and demonstration)
- Principal Component Analysis: variance maximization, eigenvectors/eigenvalues, explained variance
- Reconstruction error and information loss trade-offs
- t-SNE mechanics at a conceptual level (probability-based neighbor preservation)
- Hyperparameter sensitivity analysis (t-SNE perplexity)
- Using dimensionality reduction as a modeling preprocessing step vs. a visualization tool (a critical distinction)
- Trade-offs between linear (PCA) and nonlinear (t-SNE/UMAP) reduction methods

## Time budget
- Curse of dimensionality demo: 1 hr
- PCA fitting, variance analysis, reconstruction: 2 hr
- PCA visualization and loadings: 1 hr
- t-SNE runs and perplexity sensitivity: 1.5 hr
- Downstream classifier comparison and write-up: 1.5 hr

## Evaluation checklist
- [ ] The number of PCA components is chosen via an explained-variance threshold, explicitly justified
- [ ] Reconstruction is shown visually at multiple component counts, demonstrating the compression/quality trade-off
- [ ] PCA and t-SNE 2D visualizations are compared directly, with a written explanation of why they differ
- [ ] At least 3 different perplexity values are tested for t-SNE, with a note on which features of the plot are trustworthy vs. artifacts
- [ ] A downstream task explicitly demonstrates PCA's value as preprocessing (accuracy and/or speed comparison)

## Common pitfalls
- Running PCA on unscaled features, letting high-variance features (in raw units) dominate the components.
- Treating t-SNE cluster sizes, shapes, and inter-cluster distances as meaningful — they generally are not; only local neighborhood structure is preserved.
- Fitting t-SNE once and treating the result as ground truth, without checking sensitivity to `perplexity` or `random_state`.
- Using PCA-reduced 2D plots to claim classes are "not separable" when a higher number of components (invisible in a 2D plot) might separate them perfectly.

## Stretch goals
- Add UMAP to the comparison and discuss how it differs from t-SNE in speed and global structure preservation.
- Run the same pipeline on full MNIST (784 features, tens of thousands of samples) and observe how PCA's practical preprocessing value grows with dataset size.
- Use PCA whitening and compare its effect on a distance-based downstream model (k-NN) vs. non-whitened PCA output.

## Further reading / concepts to research
- Eigenvalues/eigenvectors and their role in PCA (the linear algebra behind the "black box")
- Kullback-Leibler divergence, which t-SNE minimizes between high- and low-dimensional neighbor distributions
- UMAP as a modern alternative to t-SNE, and its theoretical grounding in manifold learning
