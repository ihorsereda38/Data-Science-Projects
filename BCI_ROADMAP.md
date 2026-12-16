# BCI Roadmap — turning the 50-project DS curriculum into a BCI-engineer path

**Status: APPROVED (2026-12-16).** Briefs are rewritten phase by phase, one phase ahead of the learner (Phase 1 first).

Calibrated to: strong math/programming, neuroscience and electronics from zero, PhD target (industry as alternative), Software/ML focus with hardware basics, **14 h/week for ~1.5 years (Jan 2027 – Jun 2028), ≈ 900 usable hours**.

---

## 1. Design principles

1. **Keep the DS core.** Every project keeps the ML/statistics skill it was built for. A BCI PhD needs a solid general ML base, and so does industry.
2. **Neural data wherever the skill transfers directly.** Where a project's core skill *is* a BCI skill (evaluation, spatial filtering, rare-event detection, artifacts, real-time), the dataset and questions are swapped to neural data → **rewrite**.
3. **Fill the gaps with dedicated modules.** Signals, neuroscience, electronics and BCI paradigms are not in the original curriculum → **BCI modules B01–B10**, inserted where their prerequisites are met.
4. **Cut what doesn't pay off.** Projects with weak BCI *and* weak research value are shortened or dropped to make time.
5. **Every remaining non-rewritten project gets a BCI bridge** — a ≤ 2 h add-on applying the concept to neural data.
6. **PhD readiness is a deliverable**: a paper reproduction, a paper-style capstone, a public portfolio, regular paper reading.

---

## 2. Decision per project (07–50)

Legend: **K** keep + bridge · **R** rewrite into BCI project · **S** shorten (core milestones only, ~55 % time) + small bridge · **X** drop

| # | Original topic | Decision | BCI version / bridge |
|---|---|---|---|
| 07 | Feature engineering — loan | **K** | Bridge: hand-crafted EEG features (band power, Hjorth parameters), using the B02 feature table |
| 08 | Trees / RF — loan default | **K** | Bridge: RF on band-power features, feature importance vs. neurophysiology |
| 09 | Model evaluation & CV | **R** | **Evaluating BCI decoders**: within-session vs. cross-session vs. leave-one-subject-out CV, chance level with few trials, permutation tests, why trial-level shuffling leaks |
| 10 | K-means segmentation | **S** | Bridge: EEG microstates (k-means on topographies) |
| 11 | PCA & t-SNE | **R** | **Spatial decomposition of EEG**: PCA → ICA (blink/eye artifact removal) → visualizing epochs with t-SNE/UMAP |
| 12 | Regularization — housing | **K** | Bridge: shrinkage covariance (Ledoit-Wolf) and shrinkage-LDA in the n ≪ p regime |
| 13 | Hypothesis testing / A/B | **R** | **Statistics on neural data**: ERP/P300 effect, permutation and cluster-based tests, multiple comparisons; a short A/B section stays (industry) |
| 14 | ARIMA forecasting | **R** | **Time-series & spectral analysis of neural signals**: stationarity, AR models and AR spectra, Welch PSD, time-frequency (STFT, wavelets); short ARIMA forecasting part stays |
| 15 | Web scraping / dataset building | **R** | **Neural dataset construction**: OpenNeuro / MOABB, BIDS format, MNE-BIDS, data-quality report |
| 16 | Dashboard — business KPIs | **R** | **EEG / BCI monitoring dashboard**: per-channel signal quality, live PSD, decoder accuracy (reused in 45) |
| 17 | Gradient boosting | **S** | Bridge: boosting on MOABB features vs. LDA |
| 18 | Imbalanced — credit card fraud | **R** | **Rare-event detection: P300 speller / error-related potentials** — imbalance, cost-sensitive thresholds, information transfer rate (ITR) |
| 19 | NLP sentiment (TF-IDF) | **S** | Needed only as text baseline for 32 |
| 20 | NN from scratch — MNIST | **K** | Bridge: your NumPy MLP on band-power features |
| 21 | CNN — CIFAR-10 | **K** | Bridge: why 2D image CNNs don't fit EEG naïvely → leads into B07 |
| 22 | Recommender systems | **X** | — |
| 23 | Anomaly detection | **R** | **Artifact & bad-channel detection** (unsupervised + rule-based, compared with ICA from 11) |
| 24 | ETL / Airflow | **S** | Bridge: reproducible preprocessing pipeline for a multi-subject EEG dataset |
| 25 | SHAP / LIME | **R** | **Interpreting neural decoders**: filters vs. patterns (Haufe et al.), saliency on EEGNet — is the model using brain signal or artifacts? |
| 26 | Causal inference / PSM | **S** | Bridge: confounds in clinical BCI studies |
| 27 | Spark / big data | **S** | Bridge: processing a large multi-subject dataset efficiently (chunks, parallelism) |
| 28 | RNN / LSTM text | **R** | **Sequence models for neural decoding**: LSTM/TCN for continuous decoding (e.g. movement kinematics from neural data) |
| 29 | Transfer learning — images | **R** | **Cross-subject transfer**: Euclidean alignment, fine-tuning EEGNet on a new subject, calibration-time reduction |
| 30 | Fairness / ethics | **K** | Bridge: neuroethics & neurorights; "BCI inefficiency" (performance gaps across users) as a fairness problem |
| 31 | Prophet / LSTM forecasting | **S** | — |
| 32 | Transformers — BERT | **K** | Bridge: transformer-based EEG models / foundation models — read one paper, run a pretrained one |
| 33 | Object detection — YOLO | **X** | — |
| 34 | Bayesian hierarchical — PyMC | **K** | Bridge: hierarchical model of decoder accuracy across subjects |
| 35 | GANs | **S** | Bridge: EEG data augmentation — does it really help? |
| 36 | RL — DQN | **K** | Bridge: closed-loop BCI and adaptive decoders as an RL/control problem |
| 37 | Graph ML — GNN | **S** | Bridge: functional connectivity graphs from EEG |
| 38 | Speech / audio classification | **K** | Bridge: spectrogram pipeline applied to EEG time-frequency maps |
| 39 | MLOps foundations | **K** | Bridge: packaging your EEG decoder as a tested, versioned package |
| 40 | Uplift modeling | **X** | — |
| 41 | Two-tower recommender | **X** | — |
| 42 | RAG — LLM QA | **R** (light) | Corpus = **BCI papers** → your own literature assistant for the PhD |
| 43 | LLM fine-tuning (LoRA) | **S** | — |
| 44 | Multi-agent LLM | **X** | — |
| 45 | Real-time streaming — Kafka | **R** | **Online BCI pipeline**: Lab Streaming Layer, causal filtering, sliding-window decoding, latency budget, dashboard from 16 |
| 46 | Semantic segmentation — video | **X** | — |
| 47 | Multimodal — CLIP | **R** | **Contrastive EEG–image alignment** (brain-to-image decoding on a public EEG–image dataset) |
| 48 | Federated learning | **K** | Bridge: multi-site neural data and privacy |
| 49 | End-to-end MLOps | **S** | Bridge: deploy the online BCI from 45 |
| 50 | Capstone | **R** | **BCI capstone**: a complete BCI (offline + online), written as a short paper — main portfolio piece |

Summary: **15 rewrites**, **12 keep**, **11 shortened**, **6 dropped**.

---

## 3. New BCI modules

| Module | Topic | After | Est. h | Content |
|---|---|---|---|---|
| **B01** | Signals & DSP fundamentals | 06 | 12 | Sampling/Nyquist, aliasing, Fourier transform, PSD, FIR/IIR filters, notch, causal vs. zero-phase filtering — implemented in NumPy first, then SciPy |
| **B02** | Neuroscience for BCI + MNE-Python | B01 | 14 | Neurons → field potentials → EEG; rhythms (alpha, mu, beta); ERPs; motor cortex & ERD/ERS; invasive vs. non-invasive recording; first MNE pipeline (raw → filter → epochs → evoked) |
| **B03** | Electronics I — biopotential basics | 14 | 12 | Voltage/current/impedance, RC filters, op-amps, instrumentation/differential amplifiers, noise, ADC resolution; simulate a biopotential front end (e.g. LTspice / Falstad) |
| **B04** | Motor-imagery BCI | B03 | 12 | ERD/ERS, Common Spatial Patterns (derived as a generalized eigenvalue problem), CSP + LDA, cross-validated on MOABB, ITR |
| **B05** | SSVEP BCI | B04 | 10 | Frequency-tagged responses, CCA and filter-bank CCA, training-free vs. trained decoders |
| **B06** | Riemannian geometry BCI | B05 | 10 | Covariance matrices as points on a manifold, MDM, tangent-space + logistic regression (`pyriemann`) — current state of the art for classical BCI |
| **B07** | Deep learning for EEG | 21 | 12 | EEGNet / ShallowConvNet (`braindecode`), compared fairly with B06 on the same splits |
| **B08** | Invasive BCI & neural population decoding | 28 | 14 | Spikes, spike sorting basics, firing rates, Wiener and Kalman filter cursor decoding on a public intracortical dataset |
| **B09** | Electronics II — real acquisition *(hardware)* | 45 | 15 | Build/record with a low-cost biopotential board (e.g. an ECG/EMG module + microcontroller, ~€20–40; optionally OpenBCI), stream it via LSL into your pipeline from 45 |
| **B10** | Paper reproduction *(PhD skill)* | B08 | 25 | Reproduce one published BCI result end-to-end, write a 4–6 page paper-style report, publish on GitHub |

**Ongoing (not a module):** read **one BCI/neuro paper every two weeks** (~1 h/week) with a 5-line summary in `papers.md`. Background reading for B02/B04: a BCI textbook (e.g. Wolpaw & Wolpaw, *Brain–Computer Interfaces: Principles and Practice*), Mike X Cohen, *Analyzing Neural Time Series Data*, the MNE-Python tutorials and the free Neuromatch Academy computational-neuroscience materials.

---

## 4. Time budget

| Block | Nominal hours |
|---|---|
| Keep projects (12) + bridges | ~140 |
| Shortened projects (11) + small bridges | ~75 |
| Rewritten projects (15, incl. bigger capstone) | ~185 |
| BCI modules (10) | ~136 |
| **Nominal total** | **~535** |
| × 1.5 realistic overrun (revisions, debugging, learning new domain) | **~800** |
| Paper reading (1 h/week) | ~75 |
| **Planned total** | **~875 of ~900 usable** |

This is tight on purpose. **Track hours per project** (in `PROGRESS.md`). After every 5 projects the plan is recalibrated: if the overrun factor is > 1.5, more **S** projects become **X** (first candidates: 27, 31, 43, 35).

---

## 5. Schedule (≈ 150 h per quarter)

| Phase | Period | Sequence | Milestone |
|---|---|---|---|
| **1 — Foundations & signals** | Jan – Apr 2027 | 06 (finish) → **B01** → **B02** → 07 → 08 → **09R** → 10S → **11R** → 12 → **13R** | Can load, clean and *correctly* evaluate EEG data |
| **2 — Classical BCI** | May – Aug 2027 | **14R** → **B03** → **B04** → **B05** → **15R** → **16R** → 17S → **18R** → **B06** | Working offline MI, SSVEP and P300 decoders on public data |
| **3 — Deep learning & invasive** | Sep – Dec 2027 | 19S → 20 → 21 → **B07** → **23R** → **25R** → 24S → 26S → 27S → **28R** → **B08** → **B10** | Paper reproduction published → **portfolio ready for PhD applications (deadlines often Dec–Feb)** |
| **4 — Advanced methods** | Jan – Apr 2028 | **29R** → 30 → 31S → 32 → 34 → 35S → 36 → 37S → 38 | Cross-subject transfer, Bayesian and modern architectures |
| **5 — Systems & capstone** | Apr – Jun 2028 | 39 → **42R** → 43S → **45R** → **B09** → **47R** → 48 → 49S → **50R** | Online BCI running on own hardware; capstone paper |

---

## 6. What happens after approval

1. **Rewrite Phase 1 briefs** (09, 11, 13) and write **B01, B02**; add bridge sections to 07, 08, 10, 12. Same structure as existing briefs (objective, dataset, milestones, deliverables, checklist, pitfalls, stretch goals) — no solution code.
2. Rename folders of rewritten projects (e.g. `18_imbalanced-classification-p300-errp`) and update [README.md](README.md) with the new order and BCI modules.
3. Create `PROGRESS.md` (starting at 06).
4. Later phases are rewritten one phase ahead of where you are, so they can still be adapted to how the earlier ones went.

## 7. Decisions

| Topic | Decision |
|---|---|
| Dropped projects 22, 33, 40, 41, 44, 46 | Approved |
| PhD start | **Autumn 2028** → applications open roughly Oct 2027 – Feb 2028; portfolio (B10 paper reproduction + public GitHub) must be ready by **Dec 2027** |
| Hardware budget | Willing to spend more if justified; see below |

### Hardware recommendation (honest)

| Stage | What | When | Why |
|---|---|---|---|
| 1 | Low-cost biopotential kit: ECG/EMG front-end module + microcontroller (~€20–40) | Phase 2 (B03) | Enough to learn amplifiers, noise, sampling and grounding hands-on. Cheap to break. |
| 2 | A research-grade open EEG board (e.g. OpenBCI, 8 channels) + electrodes | Decide in **Jan 2028**, buy only if B01–B07 went well | Recording your own data and running a **closed online loop** in the capstone is a strong portfolio piece and teaches the reality of artifacts and electrode contact. Costs several hundred to over €1,000 (check current prices). |
| Not recommended | Consumer headbands as the main device | — | Too few/poorly placed channels for motor imagery; fine for alpha/neurofeedback demos only. |

**More valuable than any hardware for a PhD:** getting into a real BCI lab, e.g. a student-assistant job, internship or a thesis in a university BCI / neuroengineering group during 2027. A recommendation letter from a BCI researcher and lab-grade equipment are worth more than a home setup. **Action: by mid-2027, list 5–10 BCI labs (target PhD places) and contact two of them.**

## 8. Phase 1 rewrite checklist (done 2026-12-16)
Order changed: B01 and B02 now come **before** 07, so the bridges in 07 and 08 can use the B02 feature table. Rewritten folders were renamed (09, 11, 13) and all links updated.

- [x] B01 Signals & DSP fundamentals: new brief
- [x] B02 Neuroscience for BCI + MNE: new brief
- [x] 09 → Evaluating BCI decoders: rewrite
- [x] 11 → Spatial decomposition of EEG: rewrite
- [x] 13 → Statistics on neural data: rewrite
- [x] Bridge sections in 07, 08, 10 (shortened), 12
- [x] README updated with new order, modules, dropped projects

## 9. Phase 2 rewrite checklist (done 2026-12-16)
Written ahead of schedule at the learner's request. Revisit after the Phase 1 evaluations and adjust difficulty where needed.
- [x] 14 → Time series & spectral analysis of neural signals (ARIMA core kept)
- [x] B03 Electronics I — biopotential basics (cheap kit optional, safety note required)
- [x] B04 Motor-imagery BCI — CSP
- [x] B05 SSVEP BCI — CCA
- [x] 15 → Neural dataset construction (API catalog, BIDS, quality reports)
- [x] 16 → EEG quality & BCI performance dashboard (with real-time replay)
- [x] 17 shortened + bridge
- [x] 18 → Rare-event detection — P300 speller
- [x] B06 Riemannian geometry for BCI
- [x] Folders renamed, links and README updated

Dependency notes: project 45 originally reused the fraud data from 18; it is rewritten in Phase 5 anyway. Project 49 can use the churn model from 06.
