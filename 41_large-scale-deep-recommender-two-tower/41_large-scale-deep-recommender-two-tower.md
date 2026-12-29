# 41. Large-Scale Deep Recommender Systems — Two-Tower Neural Recommender at Scale

> **Dropped.** This project is no longer part of the plan ([BCI_ROADMAP.md](../BCI_ROADMAP.md)). You don't need to do it.

**Tier:** Expert (41/50) | **Estimated time:** 11 hours | **Prerequisites:** [22. Recommender Systems](../22_recommender-systems-collaborative-filtering/22_recommender-systems-collaborative-filtering.md), [20. Neural Networks From Scratch](../20_neural-networks-mnist-digit-classification/20_neural-networks-mnist-digit-classification.md)

## Objective
Rebuild the movie recommender from Project 22 using a deep learning "two-tower" architecture (separate neural encoders for users and items, trained to produce embeddings whose dot product predicts affinity), and address the practical retrieval-at-scale problem: how do you find the top-K recommendations from millions of items without scoring every single one?

## Why this matters
Matrix factorization (Project 22) is limited to using only interaction data; two-tower models let you fold in rich user and item features (demographics, content metadata, text/image embeddings) into a learned representation, and are the dominant architecture behind large-scale production recommenders (used at YouTube, Google, and most major platforms) precisely because the two-tower structure separates retrieval (fast, approximate) from ranking (slow, precise) — a system-design pattern you need to understand, not just a modeling trick.

## The dataset
The larger MovieLens variant (10M or 25M ratings) enriched with item metadata (genres, release year, tags) and, if available, simple user features, so there's enough signal to justify a feature-rich neural model over plain matrix factorization.

## Suggested tools
`PyTorch` or `TensorFlow`, `FAISS` (for approximate nearest neighbor retrieval), `pandas`, `matplotlib`.

## Milestones
1. **Design the two-tower architecture**: build separate neural encoders — a user tower (taking user ID/features) and an item tower (taking item ID/metadata) — each outputting a fixed-size embedding, with the training objective that the dot product of matching user/item embeddings should be high for observed positive interactions.
2. **Negative sampling**: since you only observe positive interactions (or ratings, treated as implicit positives above a threshold), implement negative sampling (random or popularity-based) to construct a trainable contrastive objective, and discuss how the negative sampling strategy affects what the model learns.
3. **Train and validate**: train the two-tower model with an appropriate loss (e.g., sampled softmax or binary cross-entropy over positive/negative pairs), and evaluate using the same precision@K/recall@K framework from Project 22 for a fair comparison.
4. **Compare against matrix factorization**: directly compare the two-tower model's ranking quality against your Project 22 matrix factorization baseline, on identical train/test splits, and discuss whether the added feature richness translates into a measurable improvement.
5. **The retrieval-at-scale problem**: naively computing dot products between one user embedding and millions of item embeddings at serving time doesn't scale — implement approximate nearest neighbor (ANN) search with FAISS to retrieve top-K candidates efficiently, and measure the speed difference against brute-force exact search.
6. **Accuracy-speed trade-off of ANN**: tune your FAISS index parameters (e.g., number of clusters/probes for an IVF index) and measure how retrieval recall (relative to exact brute-force top-K) trades off against query speed.
7. **Two-stage retrieval + ranking**: implement a simple two-stage system — use ANN retrieval to get a candidate set (e.g., top 500) cheaply, then apply a more expensive, precise re-ranking model (even a simple one) only on that smaller candidate set — and discuss why this pattern underlies most production recommender architectures.
8. **Cold-start with features**: for a new item with no interaction history but known metadata, generate its item-tower embedding directly from features and verify it produces sensible nearest neighbors — demonstrating a concrete advantage the pure matrix factorization approach from Project 22 could not offer.

## Deliverables
- A trained two-tower model with documented architecture and negative sampling strategy.
- A precision@K/recall@K comparison against the Project 22 matrix factorization baseline.
- A FAISS-based ANN retrieval implementation with a speed and recall comparison against brute-force search.
- A two-stage retrieval + re-ranking pipeline demonstration.
- A cold-start item embedding demonstration using only metadata (no interaction history).

## Skills & concepts covered
- Two-tower neural recommender architecture
- Negative sampling strategies for implicit feedback / contrastive training objectives
- Embedding-based retrieval and the dot-product similarity framing
- Approximate nearest neighbor (ANN) search (FAISS) and its accuracy-speed trade-off
- Two-stage retrieval-then-ranking system design, standard in production recommenders
- Feature-based cold-start handling for new items
- Rigorous baseline comparison against a simpler, previously-built model (Project 22)

## Time budget
- Two-tower architecture design and negative sampling: 2.5 hr
- Training and precision@K/recall@K evaluation: 2 hr
- Baseline comparison: 1 hr
- FAISS ANN retrieval implementation: 2 hr
- Accuracy-speed trade-off tuning: 1.5 hr
- Two-stage pipeline and cold-start demonstration: 2 hr

## Evaluation checklist
- [ ] The two-tower model is trained with an explicit, justified negative sampling strategy
- [ ] Evaluation uses the identical precision@K/recall@K protocol as Project 22 for a fair, direct comparison
- [ ] FAISS-based ANN retrieval is benchmarked against brute-force exact search on both speed and recall
- [ ] The accuracy-speed trade-off of ANN index parameters is explicitly tuned and reported, not left at defaults
- [ ] A two-stage retrieval + re-ranking pipeline is implemented and its rationale explained
- [ ] Cold-start item recommendation is demonstrated using metadata alone, with sensible resulting neighbors

## Common pitfalls
- Using only random negative sampling when popularity-based or hard-negative sampling would better reflect the actual serving-time distribution of candidates the model needs to distinguish.
- Comparing the two-tower model against matrix factorization on different train/test splits or different evaluation metrics, invalidating the comparison.
- Treating FAISS's approximate search as always "good enough" without measuring recall against exact search — for some index types, recall can degrade substantially at aggressive speed settings.
- Building a two-stage pipeline where the re-ranking model has never seen negative examples similar to what the retrieval stage actually surfaces, causing a train-serve mismatch.

## Stretch goals
- Add a temporal/sequential component (e.g., a user's recent interaction sequence as an additional tower input) to capture short-term interest shifts, moving toward a session-based recommender.
- Benchmark multiple ANN libraries/index types (FAISS IVF vs. HNSW) on your embedding set for speed/recall trade-offs.
- Implement hard-negative mining (selecting negatives the current model finds confusing, rather than random) and measure its effect on final ranking quality.

## Further reading / concepts to research
- The two-tower architecture as used in large-scale industrial recommenders (e.g., YouTube's deep candidate generation paper)
- Approximate nearest neighbor search algorithms (IVF, HNSW, product quantization) and their underlying trade-offs
- Sampled softmax and noise-contrastive estimation as scalable training objectives for large output spaces
