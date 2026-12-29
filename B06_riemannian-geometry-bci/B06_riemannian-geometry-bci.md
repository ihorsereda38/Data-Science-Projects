# B06. Riemannian Geometry for BCI — Covariance Matrices as Points on a Manifold

**Tier:** BCI Module (6/10) | **Estimated time:** 10 hours | **Prerequisites:** [B04. Motor-Imagery BCI](../B04_motor-imagery-bci-csp/B04_motor-imagery-bci-csp.md), [18. Rare-Event Detection — P300 Speller](../18_rare-event-detection-p300-speller/18_rare-event-detection-p300-speller.md) | **Roadmap:** [BCI_ROADMAP.md](../BCI_ROADMAP.md)

## Objective
Learn the approach that holds the state of the art for classical EEG decoding: treat each trial's spatial covariance matrix as a point on the manifold of symmetric positive-definite (SPD) matrices, and classify with distances and means that respect that geometry. Implement the Riemannian distance, the Riemannian mean and the minimum-distance-to-mean (MDM) classifier yourself. Then use tangent-space features with standard ML, apply the same framework to P300 data, and use **re-centering** to transfer decoders across sessions.

## Why this matters
CSP (B04) and xDAWN (project 18) both work with covariance matrices, but they reduce them to a few hand-picked directions. Riemannian methods use the whole matrix, need few hyperparameters, are robust, and won several BCI competitions. They also give a clean, mathematical way to handle the biggest practical BCI problem, the shift between sessions and subjects: align the data so that each session's mean covariance sits at the identity. For someone with your math background this is the most elegant part of classical BCI, and it is still an active research area: a natural place to look for PhD topics.

## The dataset
1. **BCI Competition IV 2a** via MOABB (`BNCI2014_001`): motor imagery, 2 sessions (left vs. right, then 4 classes).
2. The **P300 dataset from project 18** (e.g. `BNCI2014_009`).

## Suggested tools
`numpy`, `scipy.linalg` (`eigh`, `sqrtm`, `logm`, `expm`), `pyriemann` (`estimation.Covariances`, `estimation.XdawnCovariances`, `classification.MDM`, `tangentspace.TangentSpace`, `utils.distance`, `utils.mean`), `scikit-learn`, `moabb`, `matplotlib`.

## Milestones
1. **Why Euclidean is wrong for SPD matrices**: generate pairs of SPD matrices and show that (a) the arithmetic mean of covariances "swells" (its determinant is larger than the geometric intuition suggests), and (b) the straight line through two SPD matrices can leave the manifold when you follow it beyond one of them (extrapolation). Can that also happen between them (interpolation)? Write a short geometric explanation.
2. **The affine-invariant Riemannian distance**: implement δ_R(A, B) = ‖log(A^{-1/2} B A^{-1/2})‖_F via generalized eigenvalues. Prove (or verify numerically) its **affine invariance**: δ(WAWᵀ, WBWᵀ) = δ(A, B) for any invertible W. Explain why that property matters for EEG (e.g. a changed electrode montage gain or mixing affects all trials the same way).
3. **The Riemannian mean**: implement the iterative fixed-point algorithm for the geometric mean of a set of SPD matrices. Check convergence and compare it with `pyriemann.utils.mean.mean_riemann`.
4. **MDM classifier from scratch**: for each class, compute the Riemannian mean of the training covariances; classify a trial by its nearest class mean. Evaluate on BNCI2014_001 (left vs. right) with your project 09 protocol and compare with `pyriemann.classification.MDM` and with CSP + LDA from B04.
5. **Tangent space**: map the covariances to the tangent space at the reference (Riemannian mean) point via the matrix logarithm, vectorize (upper triangle with √2 weights on off-diagonals), and train logistic regression. Explain why this makes Euclidean ML valid locally. Compare tangent space + LR with MDM and CSP + LDA, within- and cross-session.
6. **P300 with Riemannian methods**: on the P300 dataset from project 18, use `XdawnCovariances` (the class-average ERP prototype stacked with the trial) + MDM or tangent space. Compare with your xDAWN + LDA pipeline from project 18 at equal numbers of repetitions.
7. **Re-centering for transfer**: for each session (and later each subject), compute its own Riemannian mean M and whiten every covariance as M^{-1/2} C M^{-1/2}, so each session is centered at the identity. Show the cross-session accuracy before and after re-centering. Then try cross-subject: train on 8 subjects, test on the 9th, with and without re-centering. Note that re-centering uses *unlabeled* data of the new session, and discuss whether that is realistic for an online BCI.
8. **Visualize the geometry**: embed the covariances of two sessions in 2D (e.g. with t-SNE or MDS on the Riemannian distance matrix), before and after re-centering, colored by session and by class.
9. **Benchmark report**: run CSP+LDA, MDM and TS+LR through MOABB evaluations (within-session, cross-session) on BNCI2014_001, with subject-level statistics, and write a one-page report.

## Deliverables
- A notebook section on SPD geometry: swelling effect, affine invariance proof/verification.
- Your own implementations: Riemannian distance, Riemannian mean, MDM, verified against `pyriemann`.
- A comparison table: CSP+LDA, MDM, TS+LR on motor imagery; xDAWN+LDA vs. Riemannian on P300.
- Re-centering results for cross-session and cross-subject transfer.
- The 2D geometry visualization.
- A one-page benchmark report with subject-level statistics.

## Skills & concepts covered
- SPD matrices, the affine-invariant metric, geodesics, the matrix logarithm/exponential
- Riemannian (Karcher/Fréchet) mean and its iterative computation
- Minimum-distance-to-mean classification
- Tangent-space mapping as a bridge to Euclidean ML
- Riemannian methods for ERP data (xDAWN covariances)
- Re-centering / alignment for cross-session and cross-subject transfer
- Benchmarking with MOABB

## Time budget
- SPD geometry and the Riemannian distance: 2 hr
- Riemannian mean: 1 hr
- MDM from scratch and evaluation: 1.5 hr
- Tangent space: 1.5 hr
- P300 with Riemannian methods: 1 hr
- Re-centering and visualization: 2 hr
- Benchmark report: 1 hr

## Evaluation checklist
- [ ] The swelling effect and affine invariance are demonstrated and explained
- [ ] The Riemannian mean converges and matches `pyriemann`
- [ ] The from-scratch MDM matches the library version and is evaluated with the project 09 protocol
- [ ] Tangent-space features are computed at a reference point estimated on *training* data only
- [ ] Riemannian methods are compared with CSP+LDA and xDAWN+LDA under identical splits, with subject-level tests
- [ ] Re-centering is shown for cross-session and cross-subject, and its use of unlabeled target data is discussed honestly

## Common pitfalls
- Estimating the tangent-space reference point or re-centering matrix on all data including test trials (leakage), except where the transfer setting explicitly allows unlabeled target data, and then saying so.
- Ill-conditioned covariance matrices (too many channels for the trial length, or rank loss after average referencing). Regularize or reduce channels.
- Forgetting the √2 weighting of off-diagonal elements when vectorizing the tangent space, which breaks the norm equivalence.
- Comparing methods on different band-pass filters or time windows.

## Stretch goals
- Implement Riemannian Procrustes analysis (re-centering + stretching + rotation) and compare it with re-centering alone.
- Use the Riemannian distance of each trial to the class means as a confidence measure, and test an "abstain if unsure" rule.
- Replace the affine-invariant metric with the log-Euclidean metric and compare speed and accuracy.

## Further reading / concepts to research
- Barachant et al. (2012), "Multiclass brain–computer interface classification by Riemannian geometry", *IEEE Transactions on Biomedical Engineering*
- Congedo, Barachant & Bhatia (2017), "Riemannian geometry for EEG-based brain-computer interfaces; a primer and a review", *Brain-Computer Interfaces*
- Yger, Berar & Lotte (2017), "Riemannian approaches in brain-computer interfaces: a review", *IEEE Transactions on Neural Systems and Rehabilitation Engineering*
- Zanini et al. (2018), "Transfer learning: a Riemannian geometry framework with applications to brain–computer interfaces", *IEEE Transactions on Biomedical Engineering*
- Rodrigues, Jutten & Congedo (2019), "Riemannian Procrustes analysis: transfer learning for brain–computer interfaces", *IEEE Transactions on Biomedical Engineering*
