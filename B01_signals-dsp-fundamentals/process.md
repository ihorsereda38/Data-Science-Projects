# B01 — Process log

- 2026-12-18 · H0 · Milestone 1 (alias formula) · gave the definition of f_alias (concept, not the formula)
- 2026-12-18 · H1 · Milestone 1 (alias formula) · step 1 confirmed correct; flagged non-integer k in step 2; guiding question toward a simpler way to make f' non-negative
- 2026-12-18 · H1 · Milestone 1 (alias formula) · solved after the step-2 hint: f_alias = |f − fs·round(f/fs)|, derived himself
- 2026-12-18 · H0 · Milestone 1 (anti-aliasing) · explained in general what a digital filter is (CONCEPTS §7), anti-aliasing question left to him
- 2026-12-18 · H0 · Milestone 1 (alias formula, tie case) · solved alone: showed abs() makes the round direction irrelevant at f/fs = m + 1/2
- 2026-12-19 · H0 · CONCEPTS ex. 3.3/3.4 (not milestones) · 3.4 correct; 3.3 right idea but k dropped in lines 3–4, e^{-i2πn}=1 and realness of x not stated; advised chaining LHS→RHS
- 2026-12-19 · H0 · CONCEPTS ex. 3.3 revised · k fixed, steps justified; only 'x real' still missing in the conjugation step
- 2026-12-19 · H1 · Milestone 1 (signal generation) · clarified the task: deterministic sines on a fine grid, then sampling at 100 Hz; guiding questions on decimation alignment and sign/phase of the alias
- 2026-12-20 · H2 · Milestone 1 (fine-grid sine) · pointed to np.arange and np.sin; asked what k means physically (N = k·fs) and which index step gives 100 Hz
- 2026-12-20 · H1 · Milestone 1 (verify alias for 3 freqs) · reviewed his check cell: slice step/stop mix frequency with index, abs() hides sign, round+== fragile, prints arrays not a verdict; no code given
- 2026-12-20 · H1 · Milestone 1 (verify alias for 3 freqs) · reviewed notebook: slice fix correct; flagged sign claim without evidence, test passes for f_alias=f or f+fs (cannot fail), 4/6 cases non-aliasing, N vs fs_cont in step, int truncation, round+== fragility; no code given
- 2026-12-20 · H1 · Milestone 1 (verify alias) · his reply: sign evidence now ok; flagged wrong attribution of f+fs False to fs>2f (actually non-integer step 11/45), test still can't separate f_alias from f or f+fs, r tuned per call, step uses N so breaks at k=2 (one pair fails), still need an informative f>fs case; no code given
- 2026-12-20 · H1 · Milestone 1 (verify alias) · re-read updated notebook (earlier read was stale): new pairs now informative incl. f>fs; flagged 2500/1000 tie case = all-zero samples, 11/45 False still unexplained (non-integer step), f+fs label vs f-fs code, test still can't separate f_alias from f±fs, r tuned (13/11/7/10), k=2 run missing
- 2026-12-20 · H1 · Milestone 1 (verify alias, second attempt) · praised functions + mean-diff + exact steps; flagged f=30000/16000 outside fine-grid Nyquist (vacuous/grid-aliased), tol never used as threshold, test still cannot separate f_alias from f±fs (no negative control), sign info dropped, no plot/verdict yet; no code given
- 2026-12-20 · H1 · Milestone 1 (verify alias, third pass) · acknowledged fine-grid fix + calibrated threshold; flagged 150/300 and 300/30 vacuous, verdict cell has no code check, f_alias vs f±fs property still unanswered/no negative control, 10-vs-60 abs question not yet tried, plot/Nyquist/anti-aliasing still missing; no code given
- 2026-12-20 · H1 · Milestone 1 (verify alias, replies) · retracted 'vacuous' for 150/300 & 300/30 (degenerate, not vacuous); confirmed his guess: range [0, fs/2] unchecked; need a negative control; explained abs per-sample (-1)^n shifts f by fs/2 -> suggested one global sign; threshold question: diff depends on df and window, not f (his own data)
