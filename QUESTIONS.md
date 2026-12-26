# Question list

Short questions about work you have finished. Answer them **without notes, without `CONCEPTS.md` and without AI**: the point is to recall it, not to look it up. Why this works: [LEARNING_REVIEW.md](LEARNING_REVIEW.md), section 2.

## How it works

1. At the start of a session, Claude asks up to 4 questions that are due. That takes about 10 minutes. Say "skip" if it's a bad moment; they stay due. You can also answer them in the learning app at any time, and Claude takes over the results.
2. Each answer gets 0–4 points. **3 or 4 points without help counts as correct.**
3. After three correct answers on different days, the question is done.

| Your answer | The question comes back |
|---|---|
| Correct, 1st time | after 30 days |
| Correct, 2nd time | after 90 days |
| Correct, 3rd time | never, it moves to *Done* |
| Wrong, or right only with help | after 3 days; the count stays |

New questions are added when you finish a section and after every [test](EVALUATION_TEMPLATE.md#37-test-without-help): 2–4 at a time, at most 8 per project. They are first due after 7 days. Claude updates the table, so you don't have to.

There are no answers in this file on purpose. If you get stuck, say so and Claude helps with hints. That try then doesn't count.

## Active

| ID | Due | Correct | From | Question | Last result |
|---|---|---|---|---|---|
| Q01 | 2026-12-26 | 0/3 | 06 | Why may you choose the threshold with `cross_val_predict` on the training set, but not from `precision_recall_curve(y_test, …)`? What exactly goes wrong in the second case? | 2/4 with hints, 16 Dec |
| Q02 | 2026-12-26 | 0/3 | 06 | A feature has an odds ratio of 2.5. A customer without it has a churn probability of 30 %. What is the probability with it, all else equal? Why isn't it 75 %? | similar question: 4/4 with a hint, 16 Dec |
| Q03 | 2026-12-26 | 0/3 | 06 | Derive from the sigmoid why exp(coefficient) is an odds ratio. | 2.5/4 with hints, 16 Dec |
| Q04 | 2026-12-26 | 0/3 | 06 | Why does `class_weight="balanced"` leave ROC-AUC almost unchanged, but make the probabilities badly calibrated? | 2.5/4 with hints, 16 Dec |
| Q05 | 2026-12-29 | 0/3 | 02 | A distribution has mean 4.2 and median 3.1. Which way is it skewed, and what does the histogram look like? | not asked yet |
| Q06 | 2026-12-29 | 0/3 | 02 | A region has 2 countries with 5 yearly values each. Why is a t-test on these 10 rows invalid, and what would you do instead? | not asked yet |
| Q07 | 2026-12-29 | 0/3 | 02 | A study reports p = 0.001 and Cohen's d = 0.05. What do you tell a policy maker? | not asked yet |
| Q08 | 2026-12-28 | 0/3 | B01, M1 | You sample at 160 Hz, and the signal contains a 130 Hz sine. At which frequency does it show up? Why can't a digital filter remove it afterwards? | not asked yet |
| Q09 | 2026-12-28 | 0/3 | B01, M1 | Which condition must f_s meet so that a signal with highest frequency f_max doesn't alias? What can happen at exactly f_s = 2 · f_max? | not asked yet |
| Q10 | 2026-12-30 | 0/3 | B01, M2 | Show why X[N−k] and X[k] have the same magnitude for a real signal. What does that mean for the bins above N/2? | not asked yet |
| Q11 | 2026-12-30 | 0/3 | B01, M2 | You record 5 s at 250 Hz. What is the frequency resolution? What changes, and what doesn't, if you pad with zeros to 20 s? | not asked yet |

## Done

| ID | Finished | From | Question |
|---|---|---|---|
