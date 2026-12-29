# 45. Real-Time Streaming ML — Fraud Detection on Kafka + Spark Streaming with Online Learning

> **Don't start this version.** It is the old text and will be replaced by a BCI project: an online BCI pipeline ([BCI_ROADMAP.md](../BCI_ROADMAP.md)). Some links and datasets below are out of date.

**Tier:** Expert (45/50) | **Estimated time:** 11 hours | **Prerequisites:** [18. Rare-Event Detection — P300 Speller](../18_rare-event-detection-p300-speller/18_rare-event-detection-p300-speller.md), [27. Big Data Processing](../27_big-data-spark-distributed-processing/27_big-data-spark-distributed-processing.md), [39. MLOps Foundations](../39_mlops-foundations-cicd-deployment/39_mlops-foundations-cicd-deployment.md)

## Objective
Rebuild the credit card fraud detector from Project 18 as a real-time streaming system: ingest a simulated transaction stream through Kafka, score transactions with a model in near real-time via Spark Structured Streaming, and confront the specific challenges of streaming ML — latency budgets, feature computation without full-history access, and concept drift.

## Why this matters
A trained model sitting in a notebook cannot stop fraud in real time — production fraud detection, ad bidding, and anomaly monitoring systems must score events within a strict latency budget as they arrive, often computing features from a stream rather than a static table. This project is where batch ML thinking (Projects 1–44, mostly) meets the very different constraints of streaming systems, including the fact that the world the model was trained on keeps changing under it.

## The dataset
Reuse the Credit Card Fraud dataset from [Project 18](../18_rare-event-detection-p300-speller/18_rare-event-detection-p300-speller.md), replayed as a simulated stream (using its `Time` column to control replay pacing) through Kafka, rather than as a static batch.

## Suggested tools
`Apache Kafka` (or a lightweight alternative like `Redpanda` for local development), `PySpark Structured Streaming`, your trained model from Project 18 (or Project 39's packaged version), `pandas`, `matplotlib`.

## Milestones
1. **Set up the streaming infrastructure**: stand up a local Kafka instance, create a topic, and write a producer script that replays the fraud dataset as a stream of events, respecting (or scaling down) the original inter-transaction timing to simulate realistic arrival patterns.
2. **Consume and score in real time**: build a Spark Structured Streaming job that consumes from the Kafka topic, applies your pre-trained model to each incoming transaction, and writes scored results (transaction + fraud probability) to an output sink.
3. **Latency budget measurement**: measure end-to-end latency (from event production to scored output) under your streaming pipeline, and identify the main latency contributors (serialization, model inference, windowing overhead).
4. **Streaming feature engineering**: implement at least one feature that requires streaming state — e.g., a rolling count or rolling average of transaction amount per card over the last N minutes — using Spark's windowed aggregations, and discuss why this is harder than computing the same feature in a static batch context (state management, late-arriving data, watermarking).
5. **Handle late and out-of-order data**: introduce artificially delayed/out-of-order events into your stream, configure watermarking to handle them within a bounded lateness window, and observe what happens to events that arrive later than the watermark allows.
6. **Concept drift simulation**: modify the underlying fraud pattern partway through your simulated stream (e.g., shift the distribution of fraudulent transaction amounts) and monitor your model's precision/recall on a rolling window basis to detect the resulting performance degradation.
7. **Online/incremental model update**: implement a simple online learning update (e.g., using `river` library's incremental models, or a periodic retrain-on-recent-window strategy) that adapts to the drift you introduced, and compare its sustained performance against the static, never-updated model.
8. **Operational dashboard**: build a simple real-time monitoring view (even a periodically-refreshing script/notebook is fine) tracking throughput, latency, and rolling fraud-detection precision/recall, so a drift or pipeline failure would be visible to an operator.

## Deliverables
- A working Kafka producer simulating realistic transaction stream timing.
- A Spark Structured Streaming consumer scoring transactions in near real-time with measured end-to-end latency.
- A streaming windowed feature (e.g., rolling transaction count/amount) with watermarking configured for late data.
- A concept drift simulation showing measurable model performance degradation over the stream.
- An online/incremental update mechanism shown to recover performance after drift, compared against the static model.
- A real-time monitoring view of throughput, latency, and rolling precision/recall.

## Skills & concepts covered
- Stream processing architecture (producer, broker, consumer) with Kafka
- Spark Structured Streaming for near-real-time scoring
- End-to-end latency measurement and its contributors in a streaming pipeline
- Windowed streaming aggregations, watermarking, and late/out-of-order data handling
- Concept drift detection via rolling performance monitoring
- Online/incremental learning as a response to concept drift
- Operational monitoring for a live ML scoring system

## Time budget
- Kafka setup and producer: 2 hr
- Spark Structured Streaming consumer and scoring: 2 hr
- Latency measurement: 1 hr
- Streaming feature engineering with windowing: 2 hr
- Late data / watermarking handling: 1.5 hr
- Concept drift simulation and online update: 2 hr
- Monitoring dashboard: 0.5 hr

## Evaluation checklist
- [ ] The Kafka producer simulates realistic event timing, not an instantaneous dump of all records
- [ ] End-to-end latency is measured explicitly, with major contributors identified
- [ ] At least one windowed streaming feature is implemented with watermarking for late data
- [ ] Concept drift is deliberately introduced and its effect on rolling precision/recall is shown quantitatively
- [ ] An online/incremental update mechanism is shown to measurably recover performance after drift
- [ ] A monitoring view tracks throughput, latency, and rolling detection quality over the course of the stream

## Common pitfalls
- Replaying the entire dataset instantaneously rather than respecting realistic inter-arrival timing, which hides the actual latency and throughput characteristics you're supposed to be studying.
- Computing "streaming" features by secretly using full-dataset (including future) information instead of only what would genuinely be available at each point in the real-time stream — this is a subtle but serious form of leakage specific to streaming systems.
- Ignoring watermarking configuration and being confused when late-arriving events are silently dropped or cause unbounded state growth.
- Never testing concept drift, and assuming a model trained once on historical data will remain accurate indefinitely in a live system — this project exists specifically to make that assumption fail visibly.

## Stretch goals
- Implement a proper drift-detection algorithm (e.g., ADWIN or a statistical test on rolling feature distributions) that automatically triggers the online update rather than relying on a fixed retrain schedule.
- Add a dead-letter queue pattern for malformed/unscorable events, and measure how often it's triggered.
- Scale the Kafka/Spark setup to multiple partitions/consumers and observe how throughput scales (or doesn't) with added parallelism.

## Further reading / concepts to research
- Kafka's core architecture (topics, partitions, consumer groups) and delivery guarantees
- Watermarking in stream processing and the fundamental trade-off between completeness and latency
- Concept drift detection algorithms (ADWIN, DDM) as used in online learning systems
