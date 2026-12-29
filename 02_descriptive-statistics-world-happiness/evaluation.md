# Evaluation — Project 02: Descriptive Statistics — World Happiness

**Date:** 2026-12-16   **Tier:** Beginner   **BCI relevance:** Medium (statistics part: High)
**Evidence used:** notebook ☑ (`Solution02.ipynb`) · `Summary of the work.docx` ☑ · `data/combined.csv` ☑ · chat history ☐ (none found) · process.md ☐
**Retroactive evaluation:** *P* and *B* not assessed; weight redistributed.

> **Corrected on 2026-12-29.** Two of my claims were not exact and are fixed below: the p-value is computed (cell 45), but never shown or used, and the factor ranking I used mixes all years. Score and grade stay the same.

## Verdict
**Revise** — **47 % · grade 5.0** (target for this project: 75 % / 2.3)
Gates: G1 ✅ (n/a) · G2 ✅ (n/a) · G3 ✅ (n/a) · G4 ✅ · **G5 ❌**: the year-over-year factor findings and the t-test conclusion are not supported by the evidence (→ U capped at 2)
One-sentence summary: The data wrangling is careful and the dashboard is strong, but the core statistics concepts this project exists to teach (skewness, p-values, independence of observations) are wrong or missing.

> Retro "Revise" = do the next actions below (≈ 1.5 h). This one is worth it: these exact concepts come back in 09, 13 and every BCI analysis.

## Scorecard
| Dim | Score (0–4) | Weight | Reason |
|---|---|---|---|
| R – Methodological rigor | 1.5 | 25 % | t-test whose p-value is never shown or used, no effect size; observations not independent (same countries in 5 years); factor changes compared across a methodology change |
| U – Understanding & reasoning | 1.5 | 20 % | **Skew direction inverted** for 4 of 6 factors; "Dystopia residual" treated as an explanatory factor; r ≈ 0.4 called "very weak" |
| C – Brief completion | 2.5 | 15 % | All milestones attempted + both stretch goals; central tendency only for Score; the pair plotted in M6 doesn't follow your own ranking |
| P – Process & independence | n/a | — | No chat history. Note: the code comment *"(not split further, as requested)"* in cell 30 suggests AI-generated code (fine for a country→region mapping, which is not a learning goal) |
| E – Engineering & reproducibility | 2 | 10 % | Careful column harmonization; duplicated dict key; loop `for row in diff` over columns does nothing useful; O(n²) z-score loop although `transform` (cell 54) already did it; Windows paths |
| M – Communication | 2.5 | 10 % | Dashboard (cell 46) is genuinely good; regplots untitled; policy brief contradicts the notebook's own ranking |
| B – BCI transfer | n/a | — | |
| **Total** | | | **47 %** (150 / 320) |

### Brief checklist
| Item | Status | Note |
|---|---|---|
| M1 Merge years, consistent country names | ✅ | Thorough semantic column merge; Sudan/Somaliland checks. Row counts before/after not printed |
| M2 Mean/median/SD/IQR **for each factor** + explanation | ⚠️ | Only for Score |
| M3 Histograms/boxplots + skewness | ❌ | Plots ✅ (incl. meaningless ones: Year, Rank, CI); **skew directions wrong** |
| M4 Group comparison + group variances | ✅ | Own subregion mapping, box plots, group table |
| M5 Gainers/losers + fairness check | ⚠️ | List 2015→2019, but factor check uses **2018→2019** (variable still named `scores_2015`); no methodology check |
| M6 Correlations, ranked, scatter for **two strongest** | ⚠️ | Ranked ✅; your ranking says GDP (0.79) and **Health (0.74)**, but you plotted Social support without saying why. The ranking itself mixes all years, although the method changed between 2016 and 2017: check it for each year before you trust it |
| M7 Two-sample test, interpreted with limitations | ❌ | p-value computed (cell 45) but never shown or interpreted; no effect size; no limitations |
| M8 Dashboard | ✅ | Strong |
| Deliverables: clean CSV / ≥ 10 plots / policy brief | ✅ / ✅ / ⚠️ | Brief has factual errors |
| Checklist: p-value interpreted correctly | ❌ | |
| Checklist: no causal language | ⚠️ | Mostly fine; "the reason for it is…" speculation in brief |

## What went well
- **Schema harmonization across 5 differently named files** (cells 8–25): patient, correct, and you noticed semantically equal columns. This is real-world data work.
- **Sanity checks on suspicious countries** (Sudan / South Sudan, Somalia / Somaliland): good instinct.
- **Within-region z-scores** (stretch 2): a good idea, comparing countries to their neighbours rather than globally.
- **Dashboard** tells a coherent story at a glance.

## Issues (ranked)
| Sev | Issue | Why it matters | How to fix |
|---|---|---|---|
| 🔴 | **Skewness direction is inverted.** Measured skew: Social support −0.68 (you: "highly right skewed"), Perceptions of corruption +1.52 ("highly left skewed"), Generosity +1.04 ("left"), Freedom −0.52 ("right"). | Skew is named after the **long tail**, not the peak. This is a definition-level error and it was systematic. | Compute `df.skew()`, then re-describe each variable. Rule: tail to the right → right/positive skew → mean > median. |
| 🔴 | **t-test: p-value never shown or used, no effect size, no limitations.** "The difference is relevant" is not a statistical statement. | The checklist's core item. Also: Oceania = **2 countries × 5 years = 10 rows** that are not independent (pseudo-replication), so the test's assumptions are broken. | Average per country first (n = 2 vs. 5), report p and Cohen's d, and state that n = 2 makes any test nearly meaningless. Choose two larger regions. |
| 🔴 | **Year-over-year factor comparison across a methodology change.** Mean Social support jumps 0.79 (2016) → 1.19 (2017) for the whole world. That's a change in how the report measures it, not in the world. | "Gainers lost more GDP" is very likely an artifact, the classic unfair comparison M5 warned about (G5). | Plot yearly means of each factor; compare only years with the same methodology, or use within-year ranks / z-scores. |
| 🟠 | Correlations pooled over 5 years treat each country 5 times as independent. | Inflates confidence. Same problem as trials from one subject in BCI. | Correlate per year (or use country means) and show the stability across years. |
| 🟠 | "Dystopia residual" ranked as an explanatory factor. | It is by construction the **unexplained remainder** of the score. | Exclude it from the factor ranking; explain what it is in one sentence. |
| 🟠 | Policy brief contradicts the notebook: says Social support is ~equal to GDP and second; notebook ranks Health 0.74 > Social 0.65 (pooled over all years, so neither order is certain yet). r ≈ 0.4 called "very weak". | Communication must match the evidence. | Regenerate the brief's numbers from the notebook; use a stated scale (e.g. 0.1/0.3/0.5). |
| 🟡 | Hygiene: duplicate key in `country_mapping`; non-functional loop; scratch cells after "not part of the project" re-executed out of order; Windows paths. | Reproducibility. | Clean up, Restart & Run All. |

## What this project should have taught me
| Key concept | Status | Comment |
|---|---|---|
| Mean vs. median under skew | ⚠️ | Correct for Score, not done for factors |
| Skewness | ❌ | Direction inverted |
| p-value meaning + effect size | ❌ | p-value computed but not used; effect size missing |
| Independence of observations | ❌ | Not considered (repeated countries) |
| Fair comparison over time | ❌ | Methodology change missed |
| Tidy merging without silent loss | ✅ | |

## BCI bridge (for later)
- **How this maps to BCI:** pseudo-replication is *the* statistical trap in neuroscience. 200 trials from 5 subjects are **not** 200 independent samples. Group-level claims need subject-level statistics (or mixed models, project 34). Effect sizes matter more than p-values with large trial counts.
- **Optional bridge task:** covered in the rewritten project 13 (statistics on neural data).

## Knowledge check (answer without notes)
1. A distribution has mean 4.2 and median 3.1. Which way is it skewed, and what does the histogram look like?
2. Why is a t-test on 2 countries × 5 years invalid, and what would you do instead?
3. p = 0.001, Cohen's d = 0.05: what do you tell a policy maker?
4. What is the Dystopia residual, and why can't it "explain" happiness?

## Next actions
1. Fix M3: `skew()` table + corrected descriptions. ~20 min
2. Redo M7 properly: country-level means, Welch test, p-value, Cohen's d, a limitations paragraph. ~40 min
3. Add one plot of yearly factor means and rewrite the M5 conclusion in light of it; fix the brief's numbers. ~30 min
