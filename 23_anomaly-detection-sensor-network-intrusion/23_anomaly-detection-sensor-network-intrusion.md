# 23. Anomaly Detection — Industrial Sensor & Network Intrusion Detection

> **Don't start this version.** It is the old text and will be replaced by a BCI project: artifact and bad-channel detection ([BCI_ROADMAP.md](../BCI_ROADMAP.md)). Some links and datasets below are out of date.

**Tier:** Intermediate (23/50) | **Estimated time:** 8 hours | **Prerequisites:** [10. K-Means Clustering](../10_kmeans-clustering-customer-segmentation/10_kmeans-clustering-customer-segmentation.md), [18. Rare-Event Detection — P300 Speller](../18_rare-event-detection-p300-speller/18_rare-event-detection-p300-speller.md)

## Objective
Detect rare, abnormal patterns in two settings — a network intrusion dataset and a sensor/time-series dataset — using unsupervised and semi-supervised anomaly detection methods (statistical thresholds, Isolation Forest, One-Class SVM, and autoencoder reconstruction error), for cases where labeled anomalies are scarce or nonexistent.

## Why this matters
Fraud, equipment failure, network intrusion, and quality-control defects are all situations where you often have few or no labeled examples of the "bad" class, unlike Project 18 where labels existed but were rare. Anomaly detection reframes the problem: learn what "normal" looks like, then flag deviations — a fundamentally different and widely applicable modeling paradigm.

## The dataset
Two datasets for contrast: (1) the "KDD Cup 1999" or the more modern "NSL-KDD" network intrusion dataset (labeled, for evaluation purposes, but you'll train as if labels were mostly unavailable); (2) a numeric sensor/time-series dataset such as "NASA Turbofan Engine Degradation" or any labeled industrial anomaly dataset on Kaggle, for a continuous-signal anomaly detection angle.

## Suggested tools
`pandas`, `scikit-learn` (`IsolationForest`, `OneClassSVM`, `LocalOutlierFactor`), `PyOD` (optional, unified anomaly detection library), `TensorFlow/Keras` or `PyTorch` (for a simple autoencoder), `matplotlib`.

## Milestones
1. **Statistical baseline**: on the sensor dataset, implement simple statistical anomaly flags (z-score thresholding, IQR-based outlier bounds) per sensor and evaluate how well they align with known failure/anomaly labels.
2. **Isolation Forest**: fit an Isolation Forest on the network intrusion data (treating it as unsupervised — do not use labels for training), and evaluate the resulting anomaly scores against the held-out true labels using PR-AUC.
3. **One-Class SVM and Local Outlier Factor**: fit both as alternative unsupervised detectors on the same data, and compare their PR-AUC, runtime, and sensitivity to hyperparameters (`nu` for One-Class SVM, `n_neighbors` for LOF) against Isolation Forest.
4. **Autoencoder-based detection**: train a simple autoencoder on "normal" data only (or on the whole training set, depending on label availability), and use reconstruction error as the anomaly score; evaluate against true labels.
5. **Threshold selection without full labels**: simulate the realistic scenario of having only a handful of labeled anomalies (e.g., 1% of the true anomaly set) and show how you'd calibrate a decision threshold with so little labeled signal — discuss the added uncertainty this introduces.
6. **Time-series-specific anomaly detection**: on the sensor dataset, implement a rolling-window statistical or autoencoder-based approach that accounts for temporal context (a spike is only anomalous relative to recent history, not the entire dataset's history).
7. **False positive cost analysis**: for the network intrusion detector, estimate the operational cost of investigating false positives at your chosen threshold, and discuss the trade-off between catching more true intrusions and analyst fatigue from false alarms.
8. **Method comparison and recommendation**: build a final comparison table across all methods for both datasets (PR-AUC, runtime, interpretability), and recommend a specific method per use case with justification.

## Deliverables
- A statistical baseline anomaly detector with its PR-AUC against ground truth.
- A comparison table: Isolation Forest vs. One-Class SVM vs. LOF vs. autoencoder, on PR-AUC and runtime, for the network intrusion dataset.
- A time-series-aware anomaly detector applied to the sensor dataset, with anomaly scores plotted over time alongside the raw signal.
- A written cost/trade-off analysis and final method recommendation per use case.

## Skills & concepts covered
- Unsupervised and semi-supervised anomaly detection paradigms
- Statistical outlier detection (z-score, IQR)
- Isolation Forest, One-Class SVM, and Local Outlier Factor mechanics and assumptions
- Autoencoders for anomaly detection via reconstruction error
- Evaluating unsupervised methods against sparse or held-out ground truth labels
- Time-series-specific anomaly detection (rolling windows, temporal context)
- Operational cost framing for false positives/negatives in a monitoring context

## Time budget
- Statistical baseline: 1 hr
- Isolation Forest and evaluation setup: 1.5 hr
- One-Class SVM and LOF comparison: 1.5 hr
- Autoencoder-based detection: 2 hr
- Time-series-specific detection: 1.5 hr
- Cost analysis and final write-up: 0.5 hr

## Evaluation checklist
- [ ] Methods are trained without using ground-truth labels (labels are used only for evaluation), matching the realistic anomaly detection setting
- [ ] At least 4 distinct anomaly detection methods are compared on the same evaluation set
- [ ] The autoencoder's reconstruction error is validated as a meaningful anomaly signal, not just assumed to work
- [ ] Time-series anomaly detection accounts for temporal/rolling context, not a single global threshold
- [ ] A concrete operational cost/trade-off discussion accompanies the final threshold recommendation

## Common pitfalls
- Accidentally using ground-truth anomaly labels during training (e.g., filtering training data to "normal only" using the label column itself) when the premise is that labels are largely unavailable — be explicit about what information each method is and isn't allowed to see.
- Using a single global threshold on a time series with a slowly drifting baseline, causing normal drift to be flagged as anomalous.
- Judging Isolation Forest's `contamination` parameter (or similar) by peeking at the true label distribution — in a real deployment you would not know this in advance; discuss how you'd estimate it in practice.
- Treating reconstruction error from an undertrained or overcapacity autoencoder as meaningful without checking that it actually separates known normal vs. known anomalous examples in a validation set.

## Stretch goals
- Combine multiple anomaly scores (Isolation Forest + autoencoder) into an ensemble anomaly score and check if it outperforms any individual method.
- Apply a change-point detection algorithm (e.g., `ruptures` library) to the sensor time series as an alternative framing to pointwise anomaly detection.
- Investigate concept drift: check whether an anomaly detector trained on early-period "normal" sensor data still correctly identifies normal behavior in a later period.

## Further reading / concepts to research
- The precision-recall trade-off specific to anomaly detection, where positive examples are extremely rare and often noisy even in "ground truth"
- Isolation Forest's core intuition (anomalies are easier to isolate via random splits) versus density-based methods like LOF
- Change-point detection as a complementary technique to pointwise anomaly scoring in time series
