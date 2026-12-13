# 48. Federated Learning — Privacy-Preserving Distributed Model Training

**Tier:** Expert (48/50) | **Estimated time:** 11 hours | **Prerequisites:** [20. Neural Networks From Scratch](../20_neural-networks-mnist-digit-classification/20_neural-networks-mnist-digit-classification.md), [27. Big Data Processing](../27_big-data-spark-distributed-processing/27_big-data-spark-distributed-processing.md)

## Objective
Simulate a federated learning system where a model is trained across multiple "clients" holding non-shareable local data (e.g., data on separate simulated hospitals or devices), using the FedAvg algorithm, and confront the specific challenges that don't exist in centralized training: non-IID data across clients, communication cost, and privacy-utility trade-offs from differential privacy.

## Why this matters
In healthcare, finance, and mobile applications, data often legally or practically cannot be centralized, yet you still need a model that benefits from everyone's data. Federated learning solves this by moving the model to the data instead of the data to the model, but it introduces genuinely new failure modes — client data is rarely identically distributed (a hospital in one region sees different patient demographics than another), and privacy guarantees require deliberately degrading model utility. This project builds direct intuition for those trade-offs through simulation.

## The dataset
Partition MNIST or CIFAR-10 (from earlier projects) across a simulated set of clients (e.g., 10–20), in two ways: (1) IID partitioning (each client gets a random, representative sample) and (2) non-IID partitioning (each client gets a skewed subset, e.g., only 2–3 digit classes each), to directly compare the easy and hard federated settings.

## Suggested tools
`PyTorch` or `TensorFlow Federated`, `numpy` (for manual FedAvg implementation, recommended for understanding), `Opacus` (optional, for differential privacy), `matplotlib`.

## Milestones
1. **Centralized baseline**: train a standard centralized model on the full, pooled dataset, and record its accuracy — this is your ceiling for comparison.
2. **IID federated baseline**: partition data IID across simulated clients, implement the FedAvg algorithm (each client trains locally for a few epochs, then client model updates are averaged to update a global model, repeated over communication rounds), and confirm it approaches centralized accuracy.
3. **Non-IID federated challenge**: repartition the data non-IID across clients (e.g., by sorting by label and splitting into contiguous shards, so each client sees mostly 1-2 classes) and rerun FedAvg, observing the accuracy degradation and training instability compared to the IID case.
4. **Diagnose the non-IID problem**: inspect individual client model updates (e.g., their weight divergence from the global model, or their local accuracy on the global test set) to build intuition for why averaging models trained on very different local distributions can hurt rather than help ("client drift").
5. **Mitigate non-IID degradation**: implement at least one mitigation technique (e.g., FedProx's proximal term penalizing local models for drifting too far from the global model, or simply increasing communication frequency/reducing local epochs) and measure the improvement over vanilla FedAvg on the non-IID split.
6. **Communication cost accounting**: measure and report the total communication volume (model parameters transmitted × number of rounds × number of clients) for your setup, and discuss the trade-off between more local epochs per round (less communication, more client drift) versus fewer local epochs (more communication, less drift).
7. **Add differential privacy**: implement differentially private local training (gradient clipping + calibrated noise addition, e.g., via Opacus or a manual DP-SGD implementation) and measure the accuracy cost as you increase the privacy guarantee (decrease epsilon).
8. **Final trade-off report**: compile a single report comparing centralized training, IID FedAvg, non-IID FedAvg, non-IID FedAvg with mitigation, and DP-FedAvg at multiple privacy levels — showing the full accuracy/privacy/communication trade-off space.

## Deliverables
- A centralized training baseline for comparison.
- IID and non-IID FedAvg implementations with a documented accuracy gap between them.
- A client drift diagnosis (weight divergence or local-vs-global accuracy comparison) explaining the non-IID degradation.
- A mitigation technique (e.g., FedProx) shown to reduce the non-IID performance gap.
- A communication cost accounting with a local-epochs-vs-communication-rounds trade-off discussion.
- A differential privacy implementation with an accuracy-vs-epsilon trade-off curve.
- A final comprehensive comparison report across all settings.

## Skills & concepts covered
- Federated learning architecture and the FedAvg algorithm
- IID vs. non-IID data distribution across clients, and why non-IID is the harder, more realistic case
- Client drift and weight divergence diagnostics
- FedProx and other non-IID mitigation strategies
- Communication cost trade-offs in distributed/federated training
- Differential privacy (DP-SGD: gradient clipping + noise addition) and the privacy-utility trade-off
- Simulating multi-party distributed systems without needing real distributed infrastructure

## Time budget
- Centralized baseline and IID FedAvg: 2 hr
- Non-IID federated challenge: 1.5 hr
- Client drift diagnosis: 1.5 hr
- Mitigation implementation: 2 hr
- Communication cost accounting: 1 hr
- Differential privacy implementation and trade-off curve: 2 hr
- Final report: 1 hr

## Evaluation checklist
- [ ] A centralized baseline is established as the accuracy ceiling before any federated experiments
- [ ] Both IID and non-IID client partitioning are implemented, with a clear accuracy gap demonstrated between them
- [ ] Client drift is diagnosed with a concrete metric (weight divergence or local-vs-global accuracy), not just inferred from the accuracy drop
- [ ] A mitigation technique is shown to measurably reduce (not necessarily eliminate) the non-IID performance gap
- [ ] Communication cost is quantified, not just assumed to be "a lot"
- [ ] Differential privacy's accuracy cost is shown across at least 3 different privacy levels (epsilon values)

## Common pitfalls
- Testing FedAvg only in the easy IID setting and concluding federated learning "works fine," missing the much harder and more realistic non-IID case that dominates real deployments.
- Averaging client model updates naively without weighting by each client's local dataset size, which biases the global model toward clients with less data if not corrected.
- Applying differential privacy noise without first getting gradient clipping right — clipping bounds the sensitivity that the noise calibration depends on, and skipping or misconfiguring it invalidates the privacy guarantee.
- Treating "more privacy is always better" as free — always report and discuss the accuracy cost that comes with a stronger (smaller epsilon) privacy guarantee.

## Stretch goals
- Simulate client dropout (a fraction of clients fail to respond in some communication rounds, which is common in real mobile/edge federated settings) and measure its effect on convergence.
- Implement secure aggregation conceptually (discuss, or use a library implementation of, how client updates could be aggregated without the server ever seeing any individual client's raw update) as a complementary privacy technique to differential privacy.
- Compare FedAvg against a fully personalized approach (each client just trains and uses its own local model with no federation) to establish the other extreme of the trade-off spectrum.

## Further reading / concepts to research
- The original FedAvg paper (McMahan et al.) and its communication-efficient learning motivation
- FedProx and other approaches to handling statistical heterogeneity (non-IID data) in federated settings
- Differential privacy's formal (epsilon, delta) definition and the composition properties that matter across many training rounds
