# 10. K-Means Clustering — Customer Segmentation for Marketing

**Tier:** Novice (10/50) | **Estimated time:** 6–7 hours | **Prerequisites:** [09. Model Evaluation](../09_model-evaluation-cross-validation-medical-diagnosis/09_model-evaluation-cross-validation-medical-diagnosis.md)

## Objective
Your first unsupervised learning project: segment retail customers into meaningful groups based on purchasing behavior (recency, frequency, monetary value) using K-means clustering, and translate the resulting clusters into an actionable marketing strategy.

## Why this matters
Not every problem comes with a labeled target. Unsupervised learning finds structure in data without being told the "right answer," which means evaluation is fundamentally different — there's no accuracy to check, only internal validity metrics and, ultimately, business judgment. Customer segmentation is one of the most common real-world applications of clustering, and it forces you to grapple with the ambiguity of "how many clusters is correct?"

## The dataset
Build an RFM (Recency, Frequency, Monetary) table from a transactional dataset — reuse the Online Retail dataset from [Project 03](../03_data-cleaning-messy-retail-sales/03_data-cleaning-messy-retail-sales.md) if you still have your cleaned version, or use the "Mall Customer Segmentation" dataset (Kaggle) for a simpler, already-aggregated starting point (~200 customers with income and spending score).

## Suggested tools
`pandas`, `scikit-learn` (`KMeans`, `StandardScaler`, `silhouette_score`), `matplotlib`, `seaborn`.

## Milestones
1. **Build RFM features** (if using transactional data): for each customer, compute recency (days since last purchase), frequency (number of orders), and monetary value (total spend); if using the Mall Customers dataset, use income and spending score directly instead.
2. **Scale your features**: standardize all features before clustering, and explain in writing why K-means (a distance-based algorithm) breaks without this step.
3. **Determine K — elbow method**: fit K-means for K = 2 through 10, plot within-cluster sum of squares (inertia) vs. K, and identify the elbow.
4. **Determine K — silhouette analysis**: compute silhouette scores for the same range of K and produce silhouette plots (not just the average score) to check whether clusters are well-separated and reasonably sized.
5. **Fit the final model**: choose K based on both diagnostics plus business interpretability (not from the elbow method alone), fit the final K-means model, and assign every customer a cluster label.
6. **Profile each cluster**: for each cluster, compute mean/median RFM (or income/spending) values and visualize with radar charts or grouped bar charts; give each cluster a business-friendly name (e.g., "high-value loyalists," "at-risk one-time buyers").
7. **Visualize in reduced dimensions**: use PCA to reduce your feature space to 2D and plot the clusters in that space, colored by assigned label, to visually sanity-check separation.
8. **Business translation**: write a marketing recommendation per cluster (e.g., win-back campaign, loyalty reward, upsell target) and estimate the potential revenue impact of acting on the highest-value segment.

## Deliverables
- An elbow plot and a silhouette analysis plot, both used to justify your chosen K.
- A cluster profile table (mean feature values per cluster) plus a 2D PCA visualization of the clusters.
- Named, business-interpretable cluster personas with one paragraph each.
- A one-page marketing action plan mapping clusters to specific recommended actions.

## Skills & concepts covered
- RFM feature engineering for customer analytics
- Feature scaling and why distance-based algorithms require it
- K-means mechanics (centroid initialization, Lloyd's algorithm, convergence)
- Elbow method and silhouette analysis for choosing K
- Cluster profiling and translating statistics into personas
- Dimensionality reduction for cluster visualization (preview of Project 11)
- Communicating unsupervised results to a non-technical audience

## Time budget
- RFM/feature preparation and scaling: 1.5 hr
- Elbow and silhouette analysis: 1.5 hr
- Final model fit and cluster profiling: 1.5 hr
- Visualization: 1 hr
- Business write-up: 1 hr

## Evaluation checklist
- [ ] Features are properly scaled before clustering
- [ ] Both the elbow method and silhouette analysis are used, and any disagreement between them is discussed
- [ ] Chosen K is justified by more than "the elbow plot said so" — business interpretability is part of the justification
- [ ] Every cluster is profiled with concrete statistics, not just a color on a scatter plot
- [ ] Cluster names/personas are grounded in the actual profile data, not generic labels
- [ ] The marketing plan gives a distinct, specific action per cluster

## Common pitfalls
- Running K-means on unscaled RFM data, letting monetary value (large scale) dominate the distance metric over recency/frequency (small scale).
- Picking K purely from the elbow plot when the elbow is ambiguous — always cross-check with silhouette scores and business sense.
- Treating cluster labels as ground truth and forgetting that a different random seed or K can produce a meaningfully different (and equally "valid") segmentation — K-means is not deterministic without fixing `random_state` and using `n_init`.
- Presenting a PCA 2D plot as if it fully represents the clustering — remind your audience it's a projection, not the full picture.

## Stretch goals
- Compare K-means results to an alternative algorithm (e.g., hierarchical/agglomerative clustering with a dendrogram) on the same data and discuss where they agree/disagree.
- Try Gaussian Mixture Models instead of K-means and discuss how soft cluster assignments and non-spherical clusters change the story.
- Track how customers move between clusters over time (e.g., quarter over quarter) to identify customers migrating toward or away from high-value segments.

## Further reading / concepts to research
- Why K-means assumes roughly spherical, similarly-sized clusters (and when that assumption fails)
- The difference between hard clustering (K-means) and soft/probabilistic clustering (Gaussian Mixture Models)
- RFM segmentation as a classic technique in marketing analytics, and its historical origins in direct-mail marketing
