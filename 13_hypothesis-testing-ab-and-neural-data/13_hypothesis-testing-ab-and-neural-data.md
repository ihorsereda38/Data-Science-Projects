# 13. Hypothesis Testing — A/B Experiments and Statistics on Neural Data (P300)

**Tier:** Novice (13/50) · BCI rewrite | **Estimated time:** 11 hours | **Prerequisites:** [02. Descriptive Statistics](../02_descriptive-statistics-world-happiness/02_descriptive-statistics-world-happiness.md) (including the fixes from its evaluation), [B02. Neuroscience for BCI + MNE](../B02_neuroscience-eeg-mne-basics/B02_neuroscience-eeg-mne-basics.md)

*Rewritten from the original "Hypothesis Testing & A/B Testing — Website Conversion" project. Part A keeps a condensed A/B-testing core (industry skill; projects 26 and 34 reuse its simulated data). Part B applies the same logic to event-related potentials, where the traps are bigger: thousands of simultaneous tests, trials that aren't independent, and analysis choices made after looking at the data.*

## Objective
Learn hypothesis testing as a complete discipline: design and power analysis before data, correct test and interpretation, effect sizes and confidence intervals, and the two big ways to fool yourself (optional stopping and multiple comparisons). Then answer a real neuroscience question with group-level statistics: **is there a P300 response to target stimuli, where on the scalp and when?** Use subject-level tests, mass-univariate testing with FDR and cluster-based permutation correction, and report it the way a paper would.

## Why this matters
In industry, A/B tests are the most common form of applied statistics, and the most commonly misused. In neuroscience, EEG data invite even worse errors: an ERP has ~16–64 channels × hundreds of time points, so you run thousands of tests at once. Trials from one person are not independent evidence for a population effect. Choosing the time window *after* seeing where the effect is ("double dipping") makes any test meaningless. Your project 02 evaluation flagged missing p-values, effect sizes and pseudo-replication, and this project is designed to fix exactly those. A results section with correct group statistics is something every PhD student has to produce in their first year.

## The dataset
1. **Part A: simulated conversion data** you generate yourself (known ground truth). Save it, because project 34 reuses it.
2. **Part B: a multi-subject P300 dataset from MOABB**, e.g. `BNCI2014_009` (P300 speller, 10 subjects, 16 channels, 256 Hz; check the MOABB docs for the current name and alternatives). Target vs. non-target stimuli give the classic oddball P300.

## Suggested tools
`numpy`, `scipy.stats`, `statsmodels` (`stats.power`, `proportions_ztest`, `stats.multitest`), `pandas`, `matplotlib`, `mne` (`Epochs`, `Evoked`, `stats.permutation_cluster_1samp_test`, `stats.fdr_correction`, `stats.bonferroni_correction`, `viz.plot_compare_evokeds`), `moabb`.

## Milestones

### Part A — A/B testing core (≈ 4 h)
1. **Pre-registration and power**: write a short experiment brief (hypothesis, primary metric, minimum detectable effect, α, power). Compute the required sample size per group and plot sample size vs. MDE.
2. **Simulate and test**: simulate control/treatment conversions with a known lift at your sample size. Report the two-proportion z-test **p-value, 95 % CI of the difference, and effect size** together, and cross-check with a chi-squared test. Write one sentence on what the p-value *is* (and what it is not).
3. **Optional stopping**: simulate 2,000 experiments with **no true effect** where you peek daily and stop at p < 0.05. Plot the false-positive rate vs. number of peeks.
4. **Multiple comparisons**: test 20 null metrics at once over many simulations, show the family-wise error rate, then apply Bonferroni and Benjamini–Hochberg and show what each controls (FWER vs. FDR).

### Part B — Statistics on neural data (≈ 7 h)
5. **ERPs per subject**: for each subject, epoch target and non-target stimuli (e.g. −0.2 to 0.8 s), baseline-correct, and compute the per-subject average ERPs and the **difference wave** (target − non-target). Plot the difference waves of all subjects at Pz/Cz with the grand average. How consistent is the P300 across people?
6. **The unit of analysis**: test the P300 amplitude (mean in a window **fixed in advance from the literature**, e.g. 300–500 ms, at Pz) in two ways: (a) pooling all trials of all subjects into one t-test, and (b) a one-sample test on the 10 subject-level difference values. Compare the p-values and explain why (b) is the valid answer to "do people show a P300?" Report Cohen's d and a CI for (b).
7. **Permutation test by hand**: implement a sign-flip permutation test for (b) in NumPy (flip each subject's difference sign at random, build the null distribution). Compare with the t-test and explain when you would trust which.
8. **Mass-univariate testing**: run the subject-level test at **every channel × time point**. Count how many are "significant" uncorrected. Estimate how many you'd expect by chance under the null, by randomly sign-flipping whole subjects. Apply Bonferroni, FDR, and a **cluster-based permutation test** (`permutation_cluster_1samp_test` with a channel adjacency matrix). Visualize each result as a channel × time mask.
9. **What a cluster test allows you to say**: write a short paragraph on what a significant cluster does and does *not* establish (it does **not** prove the effect's exact onset latency or spatial extent). Then demonstrate double dipping: choose the window *from the grand average peak* and test it on the same data. Show how the result changes and why that's circular.
10. **Simulation-based power for EEG**: using the observed subject-level effect size, estimate by simulation how many subjects you'd need for 80 % power at Pz. Also estimate how the subject-level SD shrinks with more trials per subject.
11. **Write it like a paper**: a methods paragraph (preprocessing, epochs, the test, the correction) and a results paragraph (statistics with effect sizes, CIs and corrected p-values), one figure with the grand-average ERP and significance mask, in standard paper style.

## Deliverables
- Part A: pre-registration brief, power curve, primary test (p + CI + effect size), peeking plot, multiple-comparisons table. Save the simulated data for project 34.
- Part B: per-subject difference waves + grand average, the pooled vs. subject-level comparison, your own sign-flip permutation test, the mass-univariate comparison figure (uncorrected / Bonferroni / FDR / cluster), the double-dipping demonstration, the power simulation.
- A methods + results section and one publication-quality figure.

## Skills & concepts covered
- Pre-registration, power analysis, minimum detectable effect
- p-values, confidence intervals, effect sizes (Cohen's d); statistical vs. practical significance
- Optional stopping; family-wise error rate vs. false discovery rate
- Unit of analysis, pseudo-replication, subject-level (random-effects) inference
- Permutation and sign-flip tests
- Mass-univariate testing on channel × time data; Bonferroni, FDR, cluster-based permutation tests
- Circular analysis / double dipping
- ERPs, difference waves, the P300
- Writing methods and results sections

## Time budget
- Part A (pre-registration, power, test, peeking, multiple comparisons): 4 hr
- ERPs and difference waves: 1.5 hr
- Unit of analysis and own permutation test: 1.5 hr
- Mass-univariate testing and corrections: 2 hr
- Double dipping, power simulation: 1 hr
- Paper-style write-up: 1 hr

## Evaluation checklist
- [ ] Sample size comes from a power analysis done before simulating data
- [ ] Every reported test has a p-value, a confidence interval and an effect size
- [ ] Peeking and multiple-comparison inflation are shown quantitatively by simulation
- [ ] The P300 test uses subjects as the unit of analysis, and the pooled-trials p-value is explicitly identified as invalid
- [ ] The analysis window was fixed from the literature before looking at the data
- [ ] Bonferroni, FDR and cluster correction are compared on the same data, and what each controls is explained
- [ ] The limits of cluster-based inference (latency/extent) are stated correctly
- [ ] The results paragraph would pass as a paper's results section: no "proved", no causal overclaiming

## Common pitfalls
- Pooling trials across subjects and reporting a tiny p-value as evidence for a population effect.
- Choosing the time window or channel from the same data you then test (double dipping).
- Reporting "the effect starts at 280 ms" because the significant cluster starts there.
- Uncorrected tests across channels and time points.
- Saying "no significant difference" means "no effect", especially with 10 subjects.
- Forgetting that a baseline window containing activity biases the ERP.

## Stretch goals
- Single-trial analysis: train a shrinkage-LDA on target vs. non-target epochs (run-grouped CV, as in project 09) and relate decoding accuracy to the P300 amplitude per subject. This previews project 18.
- Fit a linear mixed model (trials nested in subjects) to the P300 amplitude with `statsmodels` and compare with the subject-level t-test. This previews project 34.
- Use Bayes factors for the subject-level test and compare the interpretation with the p-value.

## Further reading / concepts to research
- Maris & Oostenveld (2007), "Nonparametric statistical testing of EEG- and MEG-data", *Journal of Neuroscience Methods*
- Sassenhagen & Draschkow (2019), "Cluster-based permutation tests of MEG/EEG data do not establish significance of effect latency or location", *Psychophysiology*
- Kriegeskorte et al. (2009), "Circular analysis in systems neuroscience: the dangers of double dipping", *Nature Neuroscience*
- Luck, *An Introduction to the Event-Related Potential Technique* (2nd ed., 2014)
- Benjamini & Hochberg (1995), "Controlling the false discovery rate", *Journal of the Royal Statistical Society B*
