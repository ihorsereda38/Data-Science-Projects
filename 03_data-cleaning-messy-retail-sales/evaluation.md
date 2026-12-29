# Evaluation — Project 03: Data Cleaning — Messy Retail Sales

**Date:** 2026-12-16   **Tier:** Beginner   **BCI relevance:** Medium (cleaning/validation habits: High)
**Evidence used:** notebook ☑ (`Solution03.ipynb`) · `Documentation.docx` ☑ · `data/cleaned_data.csv` ☑ · chat history ☐ (none found) · process.md ☐
**Retroactive evaluation:** *P* and *B* not assessed; weight redistributed.

> **Corrected on 2026-12-29.** I ran the notebook again from the raw data. Two of my claims were wrong and are fixed below: "−54 rows" is right, and the notebook does reproduce `cleaned_data.csv`. I had also missed an error: the code deletes a real product. Score and grade stay the same.

## Verdict
**Revise** — **50 % · grade 4.0** (target for this project: 75 % / 2.3)
Gates: G1 ✅ (n/a) · G2 ✅ (n/a) · G3 ✅ (n/a) · **G4 ❌**: several documented numbers don't match the notebook (→ E capped at 1) · G5 ⚠️ (see issue 2)
One-sentence summary: The best investigative thinking of the three projects, but the validation is partly fake, the cleaning log reports wrong numbers, and one real product is deleted by mistake.

> Retro "Revise" = do the next actions below (≈ 1.5 h). The validation-function bug alone is worth fixing: you'll write many of these.

## Scorecard
| Dim | Score (0–4) | Weight | Reason |
|---|---|---|---|
| R – Methodological rigor | 2 | 25 % | Good keep-and-flag decisions (cancellations, guests); but arbitrary 1,500-unit cut on a wholesaler's data, no exceptions table, a real product removed as "administrative", 2 of 7 validation checks always pass |
| U – Understanding & reasoning | 2.5 | 20 % | Strong detective work (subset relation, StockCode→descriptions, customer→country); M6 declared "already done" although you found the problem yourself |
| C – Brief completion | 2 | 15 % | M3 near-duplicates, M6 canonical names and "known limitations" missing; log incomplete |
| P – Process & independence | n/a | — | No chat history. Note: cell 53 addresses someone ("I want you to share your experience with me"), and cell 68 says *"exclude the administrative ones **you** already identified"*, so that code came from an AI assistant. Its result (guest vs. known comparison) is therefore not counted as demonstrated |
| E – Engineering & reproducibility | 1 | 10 % | **G4 cap.** Execution 55 → 79: ~23 executions deleted; some cells ran twice, so their stored output is wrong (the `> 1500` drop shows 0 instead of 54); no `to_csv` cell; helper functions (stretch 1) written afterwards and never used |
| M – Communication | 2 | 10 % | Notebook narrated via `print()`; Documentation.docx readable but contains wrong counts and says UnitPrice is `int` (it's float) |
| B – BCI transfer | n/a | — | |
| **Total** | | | **50 %** (160 / 320) |

### Brief checklist
| Item | Status | Note |
|---|---|---|
| M1 Quantitative "before" report | ⚠️ | Exists, but the text (532,621 rows, 5,231 duplicates, 25.29 % missing IDs) ≠ computed output right below it (541,909 / 5,268 / 24.93 %) |
| M2 Types & formatting | ✅ | datetime, strip, Int64 |
| M3 Exact + **near**-duplicates, documented rule | ⚠️ | Exact ✅; near-duplicates deliberately kept, but no rule defined |
| M4 Per-column missing strategy | ✅ | Description filler, `IsGuest` flag instead of dropping, Country "Unspecified" investigated |
| M5 Invalid records → correct / remove / **exceptions table** | ⚠️ | Rules defined; everything removed, nothing separated |
| M6 Canonical product names | ❌ | Lowercasing ≠ reconciliation; one StockCode still has several descriptions |
| M7 Schema + **assertion-based** validation | ⚠️ | Prints instead of `assert`; 2 checks are vacuous (issue 1) |
| M8 Cleaning log with row counts + alternatives | ⚠️ | Log exists; counts wrong; alternatives only in notebook prints |
| Deliverable: known limitations | ❌ | Missing |
| Pitfall: cancellations kept and labeled | ✅ | `Canceled` column, nicely done |
| Pitfall: guest checkouts not deleted | ✅ | `IsGuest`, nicely done |

## What went well
- **Set reasoning:** "rows without Description ⊂ rows without CustomerID" (cell 7): a precise, checkable statement.
- **Hypothesis → test loop:** more descriptions than StockCodes → hypothesis → verified on 85123A (cells 16–19). That's the scientific method in miniature.
- **Checked whether "Unspecified" countries could be recovered via CustomerID** (cells 11–14), and honestly concluded no.
- **Kept signal instead of deleting it:** cancellations and guest orders are flagged, not dropped. Both are pitfalls the brief warns about, and you avoided both.

## Issues (ranked)
| Sev | Issue | Why it matters | How to fix |
|---|---|---|---|
| 🔴 | **Vacuous validation:** `stockcode_pattern.value_counts().all()` and the CustomerID check are always `True`. `value_counts()` returns counts, and non-zero counts are truthy even if every row fails. | A validation that cannot fail is worse than none: it gives false confidence. In BCI pipelines silent data errors cost months. | `assert stockcode_pattern.all(), stockcode_pattern.value_counts()`. Write a test that feeds one bad row and checks that it fails. |
| 🔴 | **Cleaning log reports wrong numbers.** Docx: "−54,470 rows with technical StockCodes". A clean run removes **3,362** rows in that step. The profile numbers at the start don't match their own output either (M1). "−54" for > 1,500 quantity is right. | The log is the audit trail. If it's wrong, nobody can trust the dataset (G4, G5). | Re-run from raw and record `len(df)` before/after each step automatically (a small `log_step(df, name)` helper). |
| 🔴 | **A real product is deleted.** The filter for "administrative" codes also removes `15056BL`, a black parasol (388 rows). The same parasol in two other colours stays in (`15056N`, `15056P`). | Real sales disappear, and your log calls them "technical". Any analysis built on this data inherits the gap, e.g. project 10. | Compare your filter with the rule in your own documentation. Before you delete a group of rows, look at what is in it. |
| 🟠 | **Stored results are out of date:** deleted cells, cells 56, 57, 59, 62 and 69 show a second run, no cell saves the CSV. A clean run does give the same 531,887 rows as `cleaned_data.csv`. | A reader sees numbers that the code doesn't produce. | Restart & Run All from raw; add the `to_csv` cell; make the notebook the single source of truth. |
| 🟠 | **Arbitrary \|Quantity\| > 1,500 cut** on a wholesaler's data, and removed rows are not kept anywhere. | 1,824 T-light holders is a plausible wholesale order. Dropping real extremes biases revenue analyses. | Put flagged rows into an `exceptions` DataFrame with a `reason` column; only remove *paired* purchase + cancellation (e.g. the 80,995-unit order). |
| 🟠 | **M6 not done:** "already done" by lowercasing, but you showed StockCode 85123A has 4 descriptions. | Canonicalization is the milestone. | Map each StockCode to its most frequent description; log how many rows changed. |
| 🟡 | Rows with NaN description and price 0 kept as "data not provided". They have no customer, no description and no price, which matches your own "technical row" pattern. | Inconsistent rule. | Move them to exceptions. |
| 🟡 | Notebook prose in `print()` strings; stretch 1 functions defined but not used. | Readability. | Markdown cells; actually refactor the steps into the functions. |

## What this project should have taught me
| Key concept | Status | Comment |
|---|---|---|
| Profile before you change | ✅ | |
| Per-column missing-data strategy | ✅ | |
| Keep signal, flag it (cancellations, guests) | ✅ | |
| Validation that can actually fail | ❌ | |
| Reproducible raw → clean pipeline with logged row counts | ⚠️ | A clean run gives the same table; the logged counts are wrong and the save cell is missing |
| Exceptions instead of silent deletion | ❌ | |
| Canonicalization of categories | ❌ | |

## BCI bridge (for later)
- **How this maps to BCI:** EEG cleaning is the same discipline: bad-channel and bad-epoch rejection must be **logged** (how many trials per subject and class were rejected, and why), rejected data kept in an exceptions record, and the pipeline re-runnable from raw files. Reviewers ask for exactly this table.
- **Optional bridge task:** covered by rewritten projects 15 (dataset construction) and 23 (artifact detection).

## Knowledge check (answer without notes)
1. Why does `series.value_counts().all()` not check that all values are `True`? What does?
2. Give two reasons to move invalid rows into an exceptions table instead of deleting them.
3. What makes a cleaning notebook reproducible? Name three concrete practices.

## Next actions
1. Replace the validation prints with real `assert`s and prove each can fail on a bad row. ~30 min
2. Find out why the black parasol disappears and fix the filter. Restart & Run All from raw with a `log_step` helper; fix the docx numbers from its output; add `to_csv`. ~45 min
3. Add an `exceptions` table and a "Known limitations" section (5–6 bullets). ~20 min
