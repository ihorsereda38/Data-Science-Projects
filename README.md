# Data Science / ML Project Curriculum — 50 Projects

A self-contained, project-based path to a high level of Data Science / ML competency. No pre-written code is provided anywhere in this curriculum — each file is a comprehensive project brief (objective, background, dataset pointers, milestones, deliverables, evaluation checklist, common pitfalls, stretch goals, and further reading) that you implement yourself. Every project is scoped to take at least 5 hours; several later projects are multi-day efforts.

Difficulty rises continuously from absolute-beginner (01) to expert/insane (50). Work in order — later projects assume skills and sometimes literal artifacts (trained models, cleaned datasets) from earlier ones.

## BCI path (active plan)
This curriculum is being adapted into a path towards **BCI (brain–computer interface) engineering / PhD**. The binding plan is [BCI_ROADMAP.md](BCI_ROADMAP.md); grading uses [EVALUATION_TEMPLATE.md](EVALUATION_TEMPLATE.md); progress is in [PROGRESS.md](PROGRESS.md).

- **BCI modules** (B01–B10) are inserted between projects. Phase 1 order: 06 → **B01** → **B02** → 07 → 08 → 09 → 10 → 11 → 12 → 13. Phase 2 order: 14 → **B03** → **B04** → **B05** → 15 → 16 → 17 → 18 → **B06**.
- Markers in the tables below: **[BCI]** rewritten as a BCI project · *to be rewritten* (later phase) · *shortened* · ~~dropped~~.
- Kept projects get a "BCI bridge" section (≤ 2 h).
- **Learning app:** a private app on claude.ai shows the next step, hours, due questions and all documents on one page ([source and update steps](learning-app/README.md)).
- **Review:** at the start of a session, Claude asks the questions that are due in [QUESTIONS.md](QUESTIONS.md). Every project ends with a [test without help](EVALUATION_TEMPLATE.md#37-test-without-help) that counts in the grade.

| Module | Topic | After |
|---|---|---|
| B01 | [Signals & DSP Fundamentals](B01_signals-dsp-fundamentals/B01_signals-dsp-fundamentals.md) | 06 |
| B02 | [Neuroscience for BCI + MNE-Python](B02_neuroscience-eeg-mne-basics/B02_neuroscience-eeg-mne-basics.md) | B01 |
| B03 | [Electronics I — Biopotential Basics](B03_electronics-biopotential-basics/B03_electronics-biopotential-basics.md) | 14 |
| B04 | [Motor-Imagery BCI — CSP](B04_motor-imagery-bci-csp/B04_motor-imagery-bci-csp.md) | B03 |
| B05 | [SSVEP BCI — CCA](B05_ssvep-bci-cca/B05_ssvep-bci-cca.md) | B04 |
| B06 | [Riemannian Geometry for BCI](B06_riemannian-geometry-bci/B06_riemannian-geometry-bci.md) | 18 |
| B07–B10 | Written one phase ahead; see the roadmap | — |

## How to use this
1. Read the brief fully before starting — objective, milestones, and the evaluation checklist define "done."
2. Open `CONCEPTS.md` in the project folder. It explains the ideas behind the milestones, with pictures, invented examples and exercises. Read a section right before the milestone it belongs to. (Every project with a finished brief has one.)
3. Do the work in whatever tools you like; Python + the standard DS/ML stack is assumed throughout, but nothing stops you from substituting your own.
4. Check yourself against the evaluation checklist and common pitfalls before moving on — the pitfalls list is often the most important part of each brief.
5. Don't skip the "stretch goals" entirely even if you don't do them — read them, they preview where the next few projects are headed.

## Tier 1 — Beginner (01–05)
Foundations: reading data, descriptive statistics, cleaning, your first model, SQL.

| # | Project | Core topic |
|---|---|---|
| 01 | [Titanic Exploratory Data Analysis](01_titanic-exploratory-data-analysis/01_titanic-exploratory-data-analysis.md) | EDA, visualization |
| 02 | [Descriptive Statistics — World Happiness](02_descriptive-statistics-world-happiness/02_descriptive-statistics-world-happiness.md) | Descriptive stats, distributions |
| 03 | [Data Cleaning — Messy Retail Sales](03_data-cleaning-messy-retail-sales/03_data-cleaning-messy-retail-sales.md) | Data wrangling, data quality |
| 04 | [Linear Regression — House Prices](04_linear-regression-house-prices/04_linear-regression-house-prices.md) | Simple/multiple linear regression |
| 05 | [SQL for Data Analysis — E-Commerce](05_sql-ecommerce-business-insights/05_sql-ecommerce-business-insights.md) | SQL, joins, window functions |

## Tier 2 — Novice (06–15)
Core supervised/unsupervised ML, evaluation discipline, experimentation, time series.

| # | Project | Core topic |
|---|---|---|
| 06 | [Logistic Regression — Customer Churn](06_logistic-regression-customer-churn/06_logistic-regression-customer-churn.md) | Classification, metrics |
| 07 | [Feature Engineering — Loan Approval](07_feature-engineering-loan-approval/07_feature-engineering-loan-approval.md) | Feature engineering, ablation studies |
| 08 | [Decision Trees & Random Forests — Loan Default](08_decision-trees-random-forests-loan-default/08_decision-trees-random-forests-loan-default.md) | Trees, ensembles, bagging |
| 09 | [Evaluating BCI Decoders](09_bci-decoder-evaluation-cross-validation/09_bci-decoder-evaluation-cross-validation.md) **[BCI]** | Grouped CV, chance levels, nested CV, cross-session/subject |
| 10 | [K-Means Clustering — Customer Segmentation](10_kmeans-clustering-customer-segmentation/10_kmeans-clustering-customer-segmentation.md) *shortened* | Unsupervised learning, clustering |
| 11 | [Spatial Decomposition of EEG — PCA, ICA, t-SNE](11_eeg-spatial-decomposition-pca-ica-tsne/11_eeg-spatial-decomposition-pca-ica-tsne.md) **[BCI]** | PCA, ICA, artifact removal, t-SNE |
| 12 | [Regularization — Ridge/Lasso](12_regularization-hyperparameter-tuning-housing/12_regularization-hyperparameter-tuning-housing.md) | Regularization, bias-variance |
| 13 | [Hypothesis Testing — A/B and Neural Data](13_hypothesis-testing-ab-and-neural-data/13_hypothesis-testing-ab-and-neural-data.md) **[BCI]** | Power, corrections, ERP group statistics |
| 14 | [Time Series & Spectral Analysis of Neural Signals](14_time-series-spectral-analysis-neural-signals/14_time-series-spectral-analysis-neural-signals.md) **[BCI]** | ARIMA core, AR spectra, time–frequency, non-stationarity |
| 15 | [Neural Dataset Construction — APIs, BIDS, Quality Reports](15_neural-dataset-construction-bids/15_neural-dataset-construction-bids.md) **[BCI]** | API collection, BIDS, data quality |

## Tier 3 — Intermediate (16–27)
Production-adjacent skills, gradient boosting, deep learning entry point, causal inference, big data.

| # | Project | Core topic |
|---|---|---|
| 16 | [EEG Quality & BCI Performance Dashboard](16_eeg-bci-monitoring-dashboard/16_eeg-bci-monitoring-dashboard.md) **[BCI]** | Dashboards, KPIs, real-time replay |
| 17 | [Gradient Boosting — Tabular Competition](17_gradient-boosting-tabular-competition/17_gradient-boosting-tabular-competition.md) *shortened* | XGBoost/LightGBM, tuning |
| 18 | [Rare-Event Detection — P300 Speller](18_rare-event-detection-p300-speller/18_rare-event-detection-p300-speller.md) **[BCI]** | Class imbalance, cost-sensitive stopping, ITR |
| 19 | [NLP Fundamentals — Sentiment Analysis](19_nlp-sentiment-analysis-movie-reviews/19_nlp-sentiment-analysis-movie-reviews.md) *shortened* | Classical NLP, TF-IDF |
| 20 | [Neural Networks From Scratch — MNIST](20_neural-networks-mnist-digit-classification/20_neural-networks-mnist-digit-classification.md) | Backpropagation, deep learning basics |
| 21 | [CNNs — Image Classification (CIFAR-10)](21_cnn-image-classification-cifar10/21_cnn-image-classification-cifar10.md) | Convolutional neural networks |
| 22 | ~~[Recommender Systems — Collaborative Filtering](22_recommender-systems-collaborative-filtering/22_recommender-systems-collaborative-filtering.md)~~ *dropped* | Recommenders, matrix factorization |
| 23 | [Anomaly Detection — Sensor & Network Intrusion](23_anomaly-detection-sensor-network-intrusion/23_anomaly-detection-sensor-network-intrusion.md) *to be rewritten* | Unsupervised anomaly detection |
| 24 | [ETL Pipeline Engineering — Airflow](24_etl-pipeline-airflow/24_etl-pipeline-airflow.md) *shortened* | Data engineering, orchestration |
| 25 | [Model Interpretability — SHAP/LIME](25_model-interpretability-shap-lime-credit-risk/25_model-interpretability-shap-lime-credit-risk.md) *to be rewritten* | Explainability |
| 26 | [Causal Inference — Propensity Score Matching](26_causal-inference-propensity-score-matching/26_causal-inference-propensity-score-matching.md) *shortened* | Causal inference |
| 27 | [Big Data — Distributed Processing with Spark](27_big-data-spark-distributed-processing/27_big-data-spark-distributed-processing.md) *shortened* | Distributed computing |

## Tier 4 — Advanced (28–39)
Deep NLP/vision, ethics, Bayesian methods, generative models, RL, graphs, audio, MLOps.

| # | Project | Core topic |
|---|---|---|
| 28 | [Deep Learning for NLP — RNN/LSTM](28_deep-learning-nlp-rnn-lstm-text-classification/28_deep-learning-nlp-rnn-lstm-text-classification.md) *to be rewritten* | Embeddings, RNNs/LSTMs |
| 29 | [Transfer Learning for CV](29_transfer-learning-cnn-fine-tuning/29_transfer-learning-cnn-fine-tuning.md) *to be rewritten* | Transfer learning, fine-tuning |
| 30 | [Fairness, Bias & Ethics in ML](30_fairness-bias-ethics-ml-audit/30_fairness-bias-ethics-ml-audit.md) | Fairness, algorithmic ethics |
| 31 | [Time Series Deep Learning — Prophet & LSTM](31_time-series-deep-learning-prophet-lstm/31_time-series-deep-learning-prophet-lstm.md) *shortened* | Advanced forecasting |
| 32 | [Transformer NLP — Fine-Tuning BERT](32_transformer-nlp-bert-fine-tuning/32_transformer-nlp-bert-fine-tuning.md) | Transformers, NER |
| 33 | ~~[Object Detection — YOLO](33_object-detection-yolo/33_object-detection-yolo.md)~~ *dropped* | Object detection, mAP |
| 34 | [Bayesian Modeling — PyMC Hierarchical Models](34_bayesian-modeling-pymc-hierarchical/34_bayesian-modeling-pymc-hierarchical.md) | Bayesian inference, MCMC |
| 35 | [GANs — Synthetic Image Generation](35_generative-adversarial-networks-image-generation/35_generative-adversarial-networks-image-generation.md) *shortened* | Generative models |
| 36 | [Reinforcement Learning — DQN](36_reinforcement-learning-dqn-game-agent/36_reinforcement-learning-dqn-game-agent.md) | Reinforcement learning |
| 37 | [Graph Machine Learning — GNNs](37_graph-machine-learning-gnn/37_graph-machine-learning-gnn.md) *shortened* | Graph neural networks |
| 38 | [Speech & Audio ML](38_speech-audio-ml-classification/38_speech-audio-ml-classification.md) | Audio/speech processing |
| 39 | [MLOps Foundations — CI/CD & Deployment](39_mlops-foundations-cicd-deployment/39_mlops-foundations-cicd-deployment.md) | MLOps, deployment |

## Tier 5 — Expert / Insane (40–50)
Causal targeting at scale, LLM systems, real-time and streaming ML, multimodal learning, full platforms, capstone.

| # | Project | Core topic |
|---|---|---|
| 40 | ~~[Uplift Modeling — Heterogeneous Treatment Effects](40_uplift-modeling-heterogeneous-treatment-effects/40_uplift-modeling-heterogeneous-treatment-effects.md)~~ *dropped* | Uplift modeling, meta-learners |
| 41 | ~~[Large-Scale Deep Recommenders — Two-Tower](41_large-scale-deep-recommender-two-tower/41_large-scale-deep-recommender-two-tower.md)~~ *dropped* | Deep recommenders, ANN retrieval |
| 42 | [Retrieval-Augmented Generation (RAG)](42_retrieval-augmented-generation-llm-qa/42_retrieval-augmented-generation-llm-qa.md) *to be rewritten* | LLMs, retrieval, hallucination eval |
| 43 | [LLM Fine-Tuning — LoRA/PEFT](43_llm-fine-tuning-lora-peft/43_llm-fine-tuning-lora-peft.md) *shortened* | Parameter-efficient fine-tuning |
| 44 | ~~[Multi-Agent LLM Systems](44_multi-agent-llm-systems/44_multi-agent-llm-systems.md)~~ *dropped* | Agentic systems |
| 45 | [Real-Time Streaming ML — Kafka + Spark](45_real-time-streaming-ml-kafka-spark/45_real-time-streaming-ml-kafka-spark.md) *to be rewritten* | Streaming ML, concept drift |
| 46 | ~~[Semantic Segmentation & Video Pipeline](46_semantic-segmentation-video-pipeline/46_semantic-segmentation-video-pipeline.md)~~ *dropped* | Segmentation, real-time CV |
| 47 | [Multi-Modal Deep Learning — CLIP-style](47_multimodal-deep-learning-clip/47_multimodal-deep-learning-clip.md) *to be rewritten* | Contrastive multimodal learning |
| 48 | [Federated Learning](48_federated-learning-privacy-preserving/48_federated-learning-privacy-preserving.md) | Privacy-preserving distributed ML |
| 49 | [End-to-End MLOps Platform](49_end-to-end-mlops-platform/49_end-to-end-mlops-platform.md) *shortened* | Feature stores, drift, auto-retraining |
| 50 | [Capstone — Full-Stack AI Product](50_capstone-full-stack-ai-product/50_capstone-full-stack-ai-product.md) *to be rewritten* | Everything, end to end |

## Topic coverage map
- **Statistics & experimentation:** 02, 09, 13, 26, 34, 40
- **Classical ML (regression/classification/trees/ensembles):** 04, 06, 07, 08, 12, 17, 18
- **Unsupervised learning:** 10, 11, 23
- **Data engineering:** 03, 05, 15, 24, 27, 49
- **Deep learning core:** 20, 21, 29
- **NLP:** 19, 28, 32, 42, 43
- **Computer vision:** 21, 29, 33, 35, 46, 47
- **Recommender systems:** 22, 41
- **Time series:** 14, 31, 45
- **Causal inference & business analytics:** 13, 16, 26, 40
- **Responsible/interpretable ML:** 25, 30
- **Generative AI / LLMs:** 35, 42, 43, 44, 47
- **Reinforcement learning & graphs:** 36, 37
- **MLOps & systems:** 24, 39, 45, 48, 49
- **Capstone (integrates everything):** 50
