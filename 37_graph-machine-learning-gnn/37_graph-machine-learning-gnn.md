# 37. Graph Machine Learning — Node Classification & Link Prediction with GNNs

**Tier:** Advanced (37/50) | **Estimated time:** 9 hours | **Prerequisites:** [21. Convolutional Neural Networks](../21_cnn-image-classification-cifar10/21_cnn-image-classification-cifar10.md), [10. K-Means Clustering](../10_kmeans-clustering-customer-segmentation/10_kmeans-clustering-customer-segmentation.md)

## Objective
Model relational, graph-structured data — where the connections between entities carry as much information as the entities themselves — using classical graph algorithms first, then Graph Neural Networks (GNNs), on node classification and link prediction tasks.

## Why this matters
Not all data is tabular or sequential — social networks, citation networks, molecule structures, knowledge graphs, and fraud rings are naturally graph-structured, and forcing them into a flat feature table throws away the relational information that often matters most. GNNs generalize the convolution idea from CNNs (aggregate information from a local neighborhood) to irregular graph structures, and are increasingly important across recommendation, fraud detection, and drug discovery.

## The dataset
The Cora or CiteSeer citation network dataset (standard GNN benchmarks — nodes are papers, edges are citations, node features are word-presence vectors, and the task is classifying paper topic) — available via `PyTorch Geometric` or `DGL`'s built-in dataset loaders. Small enough to train quickly, large enough to show real structure.

## Suggested tools
`PyTorch Geometric` (PyG) or `DGL`, `networkx` (for classical graph analysis and visualization), `scikit-learn`, `matplotlib`.

## Milestones
1. **Classical graph analysis first**: load the citation network into `networkx`, compute basic graph statistics (degree distribution, clustering coefficient, connected components), and visualize a subgraph to build intuition for its structure before any ML.
2. **Naive baseline — features only**: ignore the graph structure entirely and train a plain classifier (e.g., logistic regression or random forest, from earlier projects) on node features alone to predict paper topic; record this as your "no graph information" baseline.
3. **Naive baseline — structure only**: try a simple structure-based heuristic (e.g., majority vote of a node's neighbors' labels, ignoring node features) as a second baseline, to isolate how much signal comes from structure alone.
4. **Build a Graph Convolutional Network (GCN)**: implement a 2-layer GCN that aggregates neighbor features via graph convolution, train it for node classification, and compare its accuracy against both baselines.
5. **Understand the aggregation mechanism**: for a specific node, manually trace which neighboring nodes contribute to its updated representation after one GCN layer, and explain in your own words why stacking more layers expands the receptive field (multi-hop neighborhood) at the risk of over-smoothing.
6. **Over-smoothing experiment**: train GCNs with increasing depth (2, 4, 8+ layers) and show the characteristic over-smoothing failure mode — accuracy degrading as node representations become too similar across the whole graph.
7. **Link prediction task**: reframe the problem as link prediction (given the graph with some edges held out, predict whether an edge exists between two nodes) using node embeddings from your trained GNN, and evaluate with AUC on held-out true/false edges.
8. **Compare GNN architectures**: implement a second GNN variant (e.g., GraphSAGE or GAT) alongside your GCN, and compare node classification and link prediction performance, discussing each architecture's distinguishing mechanism (sampling-based aggregation for GraphSAGE, attention-weighted aggregation for GAT).

## Deliverables
- A classical graph statistics summary and subgraph visualization.
- A "features only" and "structure only" baseline comparison against your trained GCN.
- A manual walkthrough of one node's neighborhood aggregation after a single GCN layer.
- An over-smoothing experiment showing accuracy vs. GCN depth.
- A link prediction evaluation (AUC) and a second-architecture (GraphSAGE/GAT) comparison.

## Skills & concepts covered
- Graph representations and classical graph statistics (degree, clustering coefficient, connectivity)
- Node classification and link prediction as graph ML task types
- Graph Convolutional Networks (GCN) and the neighborhood aggregation mechanism
- Over-smoothing in deep GNNs
- Node embeddings and their use for downstream tasks (link prediction)
- GraphSAGE (sampling-based) and GAT (attention-based) as alternative aggregation strategies
- Isolating the contribution of graph structure vs. node features via baselines

## Time budget
- Classical graph analysis: 1.5 hr
- Baselines (features-only, structure-only): 1.5 hr
- GCN implementation and training: 2 hr
- Aggregation walkthrough and over-smoothing experiment: 1.5 hr
- Link prediction: 1.5 hr
- Second architecture comparison and write-up: 1 hr

## Evaluation checklist
- [ ] Both a features-only and a structure-only baseline are established before the GNN is trained
- [ ] The GCN's neighborhood aggregation is manually traced for at least one node, not just treated as a library call
- [ ] Over-smoothing is demonstrated with an explicit depth-vs-accuracy experiment
- [ ] Link prediction is evaluated on properly held-out edges (not edges used during GNN training) with an AUC score
- [ ] A second GNN architecture is compared against the GCN on both tasks

## Common pitfalls
- Evaluating link prediction using edges that were present during message-passing training, leaking graph structure information into the evaluation.
- Stacking many GCN layers assuming "deeper is better" (as with CNNs) without checking for the well-documented over-smoothing failure mode specific to GNNs.
- Ignoring the features-only and structure-only baselines, making it impossible to know how much the GNN's performance is actually attributable to combining both signal sources.
- Using accuracy as the only metric for node classification on an imbalanced class distribution (citation network topic classes are rarely balanced) without checking per-class performance.

## Stretch goals
- Apply your best GNN architecture to a different, larger graph dataset (e.g., a co-purchase or social network dataset) and discuss how well the approach generalizes.
- Implement a graph-level (not just node-level) classification task using a graph pooling operation, if a suitable multi-graph dataset (e.g., molecular property prediction) is available.
- Investigate GNN interpretability using a technique like GNNExplainer to identify which edges/nodes most influenced a specific prediction.

## Further reading / concepts to research
- The message-passing framework that unifies GCN, GraphSAGE, GAT, and most modern GNN architectures
- The over-smoothing phenomenon and proposed mitigations (residual connections, normalization, limiting depth)
- Transductive vs. inductive graph learning settings, and why GraphSAGE's sampling approach enables inductive learning on unseen nodes
