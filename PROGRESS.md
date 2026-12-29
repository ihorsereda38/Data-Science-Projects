# Progress tracker

Grading rules: [EVALUATION_TEMPLATE.md](EVALUATION_TEMPLATE.md) · Plan: [BCI_ROADMAP.md](BCI_ROADMAP.md)

| # | Project | Relevance | Score % | Grade | Verdict | R | U | Test | P | Hours | Gates failed | Open issues | Bridge done |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 01 | Titanic EDA | Medium | 52 | 4.0 | Revise (retro) | 2 | 2 | n/a | n/a | ? | — (G5 borderline) | Overstated summary claims; fare/class confounding | n/a |
| 02 | Descriptive stats — Happiness | Medium | 47 | 5.0 | Revise (retro) | 1.5 | 1.5 | n/a | n/a | ? | G5 | Skew direction; p-value never shown; pseudo-replication; methodology change | n/a |
| 03 | Data cleaning — Retail | Medium | 50 | 4.0 | Revise (retro) | 2 | 2.5 | n/a | n/a | ? | G4 | Vacuous validation; wrong log numbers; a real product deleted | n/a |
| 04 | Linear regression — Houses | Medium | | | not started | | | | | | | | |
| 05 | SQL — E-commerce | Low | | | not started | | | | | | | | |
| 06 | Logistic regression — Churn | Medium | 70 | 2.7 | Solid | 3 | 2.5 | n/a | 1.5 | ? | — | Milestone 8 error analysis; odds-ratio understanding in own words; stretch hygiene; `.venv` in git | n/a |

## Recurring patterns (update after every evaluation)
Based on 01–03 and 06:

1. **Claims go further than the evidence** (01 age trend, 02 factor changes and t-test, 03 log numbers). → Before writing a conclusion, point at the exact number that supports it.
2. **Reproducibility hygiene** (out-of-order execution in all three, deleted cells, Windows paths). → Restart & Run All before calling a project done; `pathlib` paths.
3. **Statistical foundations** (skew direction, p-value and effect size, independence of observations). → Gets extra attention in 09 and 13 (rewritten).
4. **Help level (new from 06):** the notebook is much stronger than your own notes. Key methods came from a worked example (concepts guide). → Use the hint ladder in `CLAUDE.md`; the trend in *P* is now tracked.
5. **Strength:** curiosity and investigative instinct (03 especially), and stretch goals attempted every time. Keep that.

Projects 01–03 were graded retroactively against today's (stricter) standard. Use them as a **baseline**, not a judgement. The trend from 06 onward is what counts.

## Trend
| | 01 | 02 | 03 | 06 |
|---|---|---|---|---|
| Score % | 52 | 47 | 50 | **70** |
| R | 2 | 1.5 | 2 | **3** |
| U | 2 | 1.5 | 2.5 | 2.5 |
| Clean re-run (no out-of-order execution) | ✗ | ✗ | ✗ | ✓ |

Rigor and reproducibility improved clearly. Understanding in your own words and independence are the next things to raise.
