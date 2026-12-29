# 22. Recommender Systems — Collaborative Filtering Movie Recommender

> **Dropped.** This project is no longer part of the plan ([BCI_ROADMAP.md](../BCI_ROADMAP.md)). You don't need to do it.

**Tier:** Intermediate (22/50) | **Estimated time:** 8 hours | **Prerequisites:** [10. K-Means Clustering](../10_kmeans-clustering-customer-segmentation/10_kmeans-clustering-customer-segmentation.md), [11. Spatial Decomposition of EEG](../11_eeg-spatial-decomposition-pca-ica-tsne/11_eeg-spatial-decomposition-pca-ica-tsne.md)

## Objective
Build a movie recommender system progressing through three classical approaches — popularity-based, user/item collaborative filtering, and matrix factorization — on real user rating data, and evaluate them with recommendation-specific metrics rather than plain accuracy.

## Why this matters
Recommender systems power a huge share of consumer-facing products (streaming, e-commerce, social feeds) and require a different mental model than standard supervised learning: the "label" (what a user would have rated something they never saw) is fundamentally unobserved, and evaluation must account for ranking quality and coverage, not just prediction error.

## The dataset
The MovieLens dataset (100K or 1M ratings version — GroupLens, also mirrored on Kaggle), containing user-movie ratings (1–5 stars) plus movie metadata (genres, titles).

## Suggested tools
`pandas`, `numpy`, `scikit-learn` (for baselines), `Surprise` library (`SVD`, `KNNBasic`) or implement matrix factorization manually with `numpy`, `scipy.sparse`.

## Milestones
1. **Popularity baseline**: recommend the globally most-rated/highest-rated movies to every user, and establish this as your naive floor — many real systems fail to beat this baseline meaningfully for cold-start users.
2. **Build the user-item matrix**: construct a sparse user-item ratings matrix, and report its sparsity (percentage of missing entries) to build intuition for the core challenge.
3. **User-based collaborative filtering**: implement user-based CF (find similar users via cosine similarity or Pearson correlation on rating vectors, predict ratings as a weighted average of similar users' ratings).
4. **Item-based collaborative filtering**: implement item-based CF (similarity between items based on co-rating patterns) and compare its predictions and computational cost to user-based CF.
5. **Matrix factorization**: implement (or use `Surprise`'s) SVD-based matrix factorization, learning latent user and item factors, and compare rating prediction accuracy (RMSE) against both CF approaches.
6. **Proper train/test splitting for recommenders**: split ratings (not users) into train/test sets, ensuring you're predicting held-out ratings rather than held-out users, and discuss the cold-start problem this split doesn't solve.
7. **Ranking-based evaluation**: beyond RMSE, evaluate top-N recommendation quality using precision@K and recall@K (did the model's top-K recommended movies include ones the user actually rated highly in the test set?).
8. **Cold-start handling**: for a synthetic "new user" with only 2–3 ratings, generate recommendations and discuss the specific challenges collaborative filtering has for new users/items versus how the popularity baseline handles this case trivially.

## Deliverables
- A sparsity report on the user-item matrix.
- A comparison table: popularity baseline vs. user-based CF vs. item-based CF vs. matrix factorization, on both RMSE and precision@K/recall@K.
- A worked cold-start example showing how each method behaves for a near-empty user profile.
- A short discussion of which method you'd deploy for which business scenario (e.g., new platform with few ratings vs. mature platform with dense data).

## Skills & concepts covered
- User-item interaction matrices and sparsity
- User-based and item-based collaborative filtering (similarity metrics: cosine, Pearson)
- Matrix factorization (SVD) and the concept of latent factors
- Recommender-specific evaluation: RMSE for rating prediction vs. precision@K/recall@K for ranking quality
- The cold-start problem for new users and new items
- Popularity bias and its role as both a baseline and a fallback strategy

## Time budget
- Popularity baseline and matrix construction: 1.5 hr
- User-based and item-based CF: 2.5 hr
- Matrix factorization: 2 hr
- Ranking evaluation: 1 hr
- Cold-start analysis and write-up: 1 hr

## Evaluation checklist
- [ ] Sparsity of the user-item matrix is explicitly reported
- [ ] Both user-based and item-based CF are implemented and compared, not just one
- [ ] Matrix factorization is compared against CF approaches on the same train/test split
- [ ] Evaluation includes both RMSE and a ranking metric (precision@K or recall@K)
- [ ] The cold-start problem is demonstrated concretely with a near-empty user profile, not just described abstractly

## Common pitfalls
- Evaluating only with RMSE, which doesn't actually measure whether your top recommendations are any good — a model can have great RMSE and terrible top-N ranking quality.
- Splitting by user (some users entirely in test) rather than by rating, accidentally testing a different, harder cold-start problem than intended.
- Computing similarity metrics on raw ratings without accounting for user rating-scale bias (some users rate everything a 4 or 5; mean-centering ratings before computing similarity fixes this).
- Ignoring the sparsity of the matrix when choosing a similarity computation approach — naive dense computation can become impractically slow at scale.

## Stretch goals
- Incorporate movie metadata (genres) into a simple hybrid recommender that blends content-based similarity with collaborative filtering.
- Implement Alternating Least Squares (ALS) for implicit feedback (treat "watched" as an implicit positive signal instead of explicit star ratings) and discuss how the implicit-feedback framing changes the problem.
- Investigate the popularity bias of your best model: check whether it disproportionately recommends already-popular movies, and discuss its fairness/diversity implications.

## Further reading / concepts to research
- The cold-start problem and common mitigation strategies (content-based fallback, hybrid systems)
- Implicit vs. explicit feedback in recommender systems, and how the choice changes modeling and evaluation
- The Netflix Prize and its historical role in popularizing matrix factorization for recommenders
