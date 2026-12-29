# 10. K-Means Clustering — Customer Segmentation for Marketing

**Tier:** Novice (10/50) | **Estimated time:** 6 hours (shortened: 4 h project + 2 h BCI bridge) | **Prerequisites:** [09. Evaluating BCI Decoders](../09_bci-decoder-evaluation-cross-validation/09_bci-decoder-evaluation-cross-validation.md)

## Objective
Your first unsupervised learning project: segment retail customers into meaningful groups based on purchasing behavior (recency, frequency, monetary value) using K-means clustering, and translate the resulting clusters into an actionable marketing strategy.

## Why this matters
Not every problem comes with a labeled target. Unsupervised learning finds structure in data without being told the "right answer," which means evaluation is fundamentally different — there's no accuracy to check, only internal validity metrics and, ultimately, business judgment. Customer segmentation is one of the most common real-world applications of clustering, and it forces you to grapple with the ambiguity of "how many clusters is correct?"

## The dataset
Build an RFM (Recency, Frequency, Monetary) table from a transactional dataset — reuse the Online Retail dataset from [Project 03](../03_data-cleaning-messy-retail-sales/03_data-cleaning-messy-retail-sales.md) if you still have your cleaned version (check first what your cleaning removed, and whether these customers and orders matter here), or use the "Mall Customer Segmentation" dataset (Kaggle) for a simpler, already-aggregated starting point (~200 customers with income and spending score).

## Suggested tools
`pandas`, `scikit-learn` (`KMeans`, `StandardScaler`, `silhouette_score`), `matplotlib`, `seaborn`.

## Milestones
1. **Build RFM features** (if using transactional data): some rows have no customer number, and some orders were cancelled. Decide how to treat both, and write down why. Then, for each customer, compute recency (days since last purchase), frequency (number of orders), and monetary value (total spend); if using the Mall Customers dataset, use income and spending score directly instead.
2. **Scale your features**: standardize all features before clustering, and explain in writing why K-means (a distance-based algorithm) breaks without this step.
3. **Determine K — elbow method**: fit K-means for K = 2 through 10, plot within-cluster sum of squares (inertia) vs. K, and identify the elbow.
4. **Determine K — silhouette analysis**: compute silhouette scores for the same range of K and produce silhouette plots (not just the average score) to check whether clusters are well-separated and reasonably sized.
5. **Fit the final model**: choose K based on both diagnostics plus business interpretability (not from the elbow method alone), fit the final K-means model, and assign every customer a cluster label.
6. **Profile each cluster**: for each cluster, compute mean/median RFM (or income/spending) values and visualize with radar charts or grouped bar charts; give each cluster a business-friendly name (e.g., "high-value loyalists," "at-risk one-time buyers").
7. **Visualize in reduced dimensions**: use PCA to reduce your feature space to 2D and plot the clusters in that space, colored by assigned label, to visually sanity-check separation.
8. **Business translation**: write one paragraph with a marketing recommendation per cluster (e.g., win-back campaign, loyalty reward, upsell target).

## Deliverables
- An elbow plot and a silhouette analysis plot, both used to justify your chosen K.
- A cluster profile table (mean feature values per cluster) plus a 2D PCA visualization of the clusters.
- Named, business-interpretable cluster personas with one paragraph each.
- One paragraph that gives each cluster a specific recommended action.

## Skills & concepts covered
- RFM feature engineering for customer analytics
- Feature scaling and why distance-based algorithms require it
- K-means mechanics (centroid initialization, Lloyd's algorithm, convergence)
- Elbow method and silhouette analysis for choosing K
- Cluster profiling and translating statistics into personas
- Dimensionality reduction for cluster visualization (preview of Project 11)
- Communicating unsupervised results to a non-technical audience

## Time budget
- RFM/feature preparation and scaling: 1 hr
- Elbow and silhouette analysis: 1 hr
- Final model fit and cluster profiling: 1 hr
- Visualization: 0.5 hr
- Business paragraph: 0.5 hr
- BCI bridge: 2 hr

## Evaluation checklist
- [ ] Features are properly scaled before clustering
- [ ] Both the elbow method and silhouette analysis are used, and any disagreement between them is discussed
- [ ] Chosen K is justified by more than "the elbow plot said so" — business interpretability is part of the justification
- [ ] Every cluster is profiled with concrete statistics, not just a color on a scatter plot
- [ ] Cluster names/personas are grounded in the actual profile data, not generic labels
- [ ] The paragraph on marketing gives a distinct, specific action per cluster

## Common pitfalls
- Running K-means on unscaled RFM data, letting monetary value (large scale) dominate the distance metric over recency/frequency (small scale).
- Picking K purely from the elbow plot when the elbow is ambiguous — always cross-check with silhouette scores and business sense.
- Treating cluster labels as ground truth and forgetting that a different random seed or K can produce a meaningfully different (and equally "valid") segmentation — K-means is not deterministic without fixing `random_state` and using `n_init`.
- Presenting a PCA 2D plot as if it fully represents the clustering — remind your audience it's a projection, not the full picture.

## Shortened scope (BCI path)
This project is **shortened** to ≈ 4 h in the [BCI roadmap](../BCI_ROADMAP.md): do milestones 1–7 compactly and skip the stretch goals. Milestone 8, the deliverables, the checklist and the time budget above already show the short version, and the evaluation uses them as they are. Use the time for the bridge below.

## BCI bridge (≈ 2 h): EEG microstates
Resting-state EEG can be described as a sequence of a few quasi-stable scalp topographies ("microstates", classically labeled A–D), found with a modified k-means.
1. Load the resting runs (1 and 2) of 3–5 subjects of EEGMMIDB, band-pass 1–40 Hz, average reference.
2. Compute the global field power (GFP) and take the topographies at GFP peaks.
3. Cluster them with standard k-means (K = 2…8). Then explain why standard k-means is the wrong distance here: a topography and its sign-flipped version represent the same brain state. Implement or use a polarity-invariant variant (e.g. the `pycrostates` package).
4. Choose K with the same tools as in this project (inertia and silhouette, plus interpretability), plot the cluster topographies, and compare eyes open vs. eyes closed in time coverage per microstate.

## Stretch goals
- Compare K-means results to an alternative algorithm (e.g., hierarchical/agglomerative clustering with a dendrogram) on the same data and discuss where they agree/disagree.
- Try Gaussian Mixture Models instead of K-means and discuss how soft cluster assignments and non-spherical clusters change the story.
- Track how customers move between clusters over time (e.g., quarter over quarter) to identify customers migrating toward or away from high-value segments.

## Further reading / concepts to research
- Why K-means assumes roughly spherical, similarly-sized clusters (and when that assumption fails)
- The difference between hard clustering (K-means) and soft/probabilistic clustering (Gaussian Mixture Models)
- RFM segmentation as a classic technique in marketing analytics, and its historical origins in direct-mail marketing
