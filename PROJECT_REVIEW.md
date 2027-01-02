# Project review: problems in the projects and the plan

*Written 2026-12-28. The text below describes the state on that day.*

> **Update 2026-12-29:** points 1, 3, 4, 8, 9 and 10 and the briefs in section 3 are fixed. In point 2, the B01 document is fixed, and 01–10 now have concept documents.
>
> **Update 2027-01-02:** point 2 is done. Every project with a finished brief now has a concept document: 01–21, 24, 26, 27, 30–32, 34–39, 43, 48, 49 and B01–B06. The other 12 (B07–B10, 23, 25, 28, 29, 42, 45, 47, 50) get theirs together with their briefs.
>
> **Still open:** your decisions about the plan (points 5–7), the grading rules, README and roadmap (section 4), your notebooks (section 5) and the repository (section 6). The eight old briefs that I still have to rewrite now say so at the top.

## 1. Short answer

**Nothing stops you from going on with B01, milestone 3.** The path as a whole makes sense, and all five of your notebooks run from top to bottom without errors.

I found ten problems that matter. Most of them are mine, not yours: they are in the briefs, the plan and my evaluations. The table is sorted by when they reach you.

**Your part is small:** decide about points 5–7 (each has a suggestion), and look at section 5 for your notebooks.

| # | Problem | When | Who fixes it |
|---|---|---|---|
| 1 | My evaluation of project 03 says two wrong things and misses a real error | now | me, then you |
| 2 | The concept document of B01 sends you to milestone 2 too early; B02 and 07–13 have none yet | now, B02 | me |
| 3 | Some tasks in 07, 08, 09 and 12 don't work as written | 07 | me |
| 4 | The briefs don't tell you things that the evaluation punishes | 10 | me |
| 5 | The plan contradicts itself about the old fixes in 03 | 10 | **you decide** |
| 6 | 04 and 05 are missing from the plan, but four projects build on them | 12 | **you decide** |
| 7 | The hours are spread unevenly, and the project for your PhD applications comes last | September 2027 | **you decide** |
| 8 | Nobody tells you that some projects need a graphics card | 21 | me |
| 9 | Eight later briefs point to projects that were changed or dropped | 24 | me |
| 10 | Three later briefs teach something wrong | 32 | me |

## 2. The ten problems

### 1. My evaluation of project 03 is partly wrong

I ran your notebook again from the raw data. Two things I wrote are false:

- **"−54 rows above 1,500 pieces is wrong."** Your number is right: a clean run removes exactly 54 rows. The 0 in your notebook is there because the cell ran twice.
- **"`cleaned_data.csv` can't be made again."** It can. A clean run gives the same 531,887 rows with the same values. Only the cell that saves the file is missing.

And I missed a real error in your code. It deletes the product `15056BL` as "administrative". That is a normal product, a black parasol, with 388 rows. The same parasol in two other colours stays in (`15056N`, `15056P`). Compare your filter with the rule in your own documentation.

The grade stays at 50 % (4.0), because other numbers in the documentation still don't match the notebook (gate G4).

Evaluation 02 has two smaller mistakes. The p-value *is* computed (cell 45), but it is never shown or used. And the ranking "Health before Social support" mixes all years, although the method changed between 2016 and 2017. Check it for each year before you trust it.

### 2. Concept documents: one mistake, and the next ones are missing

- **B01:** after §3, the document says "you now have everything for Milestone 2". But step 4 of the guide for that milestone needs §5.2, which comes later. It also uses the word zero-padding without explaining it.
- **B02 is your next module and has no concept document.** 07–13 have none either. By our rule they should be one phase ahead of you. I was waiting for your feedback on the one for B01.

### 3. Some tasks in the next projects don't work as written

- **07, milestone 2** needs missing values. The larger dataset, which the brief recommends, has [none](https://api.openml.org/d/46434) (45,000 rows, checked in a copy on OpenML). The small one has only 614 rows. There, the AUC moves by about ±0.02 by chance alone, so you can't tell whether a new feature helps a little or not at all.
- **07, BCI part** says it uses `features_mi.csv` from B02. Three of its five steps need the EEG signals themselves, because the file only holds mu and beta power.
- **08, BCI part** asks what it means if a frontal channel wins. The file only has channels over the motor cortex.
- **09, milestone 2** compares shuffled folds with folds by run, but doesn't ask for the same number of folds. With 10 folds instead of 3, every model gets more training data. In my simulation, that alone raised the accuracy by about 3 points. So the comparison can't show the leak cleanly.
- **12, BCI part** counts "~45 trials per class". It is 45 trials in total, so about 22 per class. The curve "10 → all" then has almost no room.

### 4. The evaluation punishes things that the briefs don't tell you

- **02** never says that the method behind the numbers changed between the years, but the evaluation counts it as a serious mistake.
- **06** never says on which data you may choose the threshold, but gate G2 checks exactly that.
- **10 and 17** are shortened, but their deliverables and checklists still ask for the parts you should skip (10: the full marketing plan; 17: the ensemble and the feature pruning). Read strictly, you'd lose points for following the plan.
- **The hours at the top are wrong** in 07, 08 and 12 (2 hours for the BCI part are missing) and in 10 and 17 (they still show the full version).

### 5. The plan contradicts itself about project 03

`LEARNING_REVIEW.md` says: skip the fixes for 01 and 03. But project 15 requires the fixes for 03, and project 10 suggests using your cleaned data from 03. In that data, the black parasol and all orders above 1,500 pieces are missing.

**My suggestion:** before project 10, do only the second fix of evaluation 03 (about 45 minutes) and include the parasol. Skip the rest.

### 6. Projects 04 and 05 are missing from the plan

Project 12 builds on 04 from the first sentence, and 34 compares with its results. 24 and 27 need 05. But both are almost empty (04 has 2 of 13 code cells filled, 05 none), and they aren't in the schedule.

**My suggestion:** a short version of 04 before 12 and a short version of 05 before 24, 3–4 hours each.

### 7. The hours are spread unevenly

| Phase | Hours you have | Hours planned | With my suggestion |
|---|---|---|---|
| 1 · January–April 2027 | 200 | 150 | 156 |
| 2 · May–August 2027 | 200 | 144 | 184 |
| 3 · September–December 2027 | 200 | **197** | 163 |
| 4 · January–April 2028 | 200 | 144 | 178 |
| 5 · April–June 2028 | 125 | **174** | 139 |

*Planned = hours in the briefs × 1.5, plus one hour of paper reading per week.*

- **Phase 3 is full, and B10 is its last project.** B10 is the paper reproduction for your PhD applications, which start around October 2027. If you're a few weeks late, exactly this part is missing.
- **Phase 5 needs about 50 hours more than it has**, and its last project is the capstone.
- **Two things aren't counted at all**, because they came later: the tests without help (about 35 hours in total) and the concept documents. Reading them and doing the core exercises takes about 2–3 hours per project (a bit more for B01), so about 100 hours for all 42.

**My suggestion:** move 19, 20 and 21 to the end of phase 2, and 39 and 42 to phase 4. Start phase 3 with B07 and B10, so B10 is done in October 2027. Phase 5 is then still about 14 hours too long, so I'd also drop 43. It's the only project there without a link to BCI. After that, phase 5 almost fits (130 of 125 hours).

### 8. No word about a graphics card (GPU)

32, 35, 38, 43 and 47 train large networks. On a normal processor, that can take many hours or even days. 21, B07, 28 and 29 also get much faster with a graphics card. No brief says so, and neither do the README or the roadmap.

Each of these briefs needs one line about it, with a free alternative such as Google Colab. It would help me to know whether your computer has an NVIDIA card.

### 9. Eight later briefs point to projects that changed

- **24** suggests "your web scraper from Project 15", but 15 now builds an EEG dataset.
- **39 and 49** offer the fraud model from project 18 as a choice, but 18 is now the P300 speller.
- **31** compares with your SARIMA model from 14, which works on a different dataset.
- **48** requires 27 (Spark), but no task in it uses Spark.
- **25, 45 and 47** have the same problem, but they will be rewritten anyway.
- The six dropped briefs (22, 33, 40, 41, 44, 46) don't say that they are dropped.

### 10. Three later briefs teach something wrong

- **34** says you can check a Bayesian A/B test at any time "without inflating any false-positive rate". For the kind of rule the brief uses, that's false. I simulated tests in which A and B are equally good, and stopped as soon as "B is better" reached 95 %. With one look, about 5 % of the tests gave a false alarm. With one look per day for 30 days, it was 23–26 %. A [page by Spotify](https://confidence.spotify.com/why-not-bayes) describes the same effect.
- **32** lists "label only the first subword and leave the rest unlabeled" as a mistake. The official [Hugging Face guide](https://huggingface.co/docs/transformers/tasks/token_classification) recommends exactly that.
- **38** mixes two versions of its dataset. The one with 65,000 clips has 30 words. The one with 35 words has about 106,000 clips ([dataset page](https://huggingface.co/datasets/google/speech_commands/blob/main/README.md)).

## 3. Smaller problems, project by project

| Project | Problem |
|---|---|
| 01 | Typo in a heading ("The d ataset"). The Titanic data built into `seaborn` has no names, tickets or cabins, but the brief offers it as an equal choice. |
| 05 | The brief doesn't warn you to check which customer number really stands for a person. Only about 3 % of the customers buy twice, so the cohort table comes out almost empty. |
| 08 | The test set is used in milestones 1 and 5 and for every row of the final table, so it's no longer untouched at the end. |
| 10 | No word about rows without a customer number or about cancelled orders, although both change the result. |
| B01, B02 | B01 only speaks of 50 Hz mains noise, and B02 doesn't mention the topic. The EEG data was recorded in the USA, so look up the mains frequency there before you filter. |
| 09 | Milestone 8 asks for a learning curve, but EEGMMIDB has too few trials for it. *(Found on 29 December.)* |
| B02, 15 | At least one subject was recorded with a different sampling rate. I'm not saying which one, because finding it is part of 15. |
| B05 | Two numbers don't match the MOABB library: `Nakanishi2015` has 9 subjects there (brief: 10) and `Wang2016` has 34 (brief: 35). |
| B06 | Milestone 1 mixes up interpolation and extrapolation. |
| 43 | The title promises "aligning" a language model, but no milestone does it. |
| 49 | The time budget adds up to 14 hours, the header says 13. |
| 23, 25, 28, 29, 42, 45, 47, 50 | Still the old versions, so don't start them before I've rewritten them. For example, 28 uses `torchtext`, which is [no longer developed](https://docs.pytorch.org/text/stable/index.html), and 42 doesn't mention that you need a paid API key or a local model. |

I found nothing serious in 11, 13, 14, 16, 18–21, 26, 27, 30, 35–37, B03 and B04. 19–21, 24, 26, 27, 30–32, 34–39, 43, 48 and 49 don't have their BCI part or short version yet. That's planned: I write them one phase ahead of you.

## 4. Grading rules, README and plan

- **Grading rules:** section 3.5 says that the cap of 54 % means grade 3.7. By its own table it is 4.0. No grade changes because of this. Section 3.4 still suspects project 06 of a mistake that turned out not to exist. Sections 1.3, 1.4 and 7 describe the old plan.
- **README:** it says "50 projects" and "work in order", which is no longer true. The topic map lists dropped projects, but no BCI module.
- **Roadmap:** one table puts B06 after B05, the schedule puts it after 18.
- **Progress:** B01 has no row, no project has hours, and `.venv` is listed as open although it was fixed on 16 December.
- **Learning review:** suggestions 3–9 are still open. One has a date: applications for the Neuromatch course open in February 2027.

## 5. Your notebooks: where to look

I only say where, not how to fix it.

- **B01:** cells 19 and 30 still contain a `#TODO`. Cells 19 and 20 contradict each other. Cells 37–39 didn't run in order. Do these before you count milestones 1 and 2 as finished.
- **06:** the three fixes are open (about 75 minutes). In `notes.md`, the block for threshold 0.25 has no label, and one sentence still claims a cause that the data can't show. `Solution06.ipynb` is an older copy with a saved error.
- **02:** the three fixes are open (about 1.5 hours). 09 and 13 need them. Cell 59 shows an old result.
- **03:** besides the parasol, two of your checks can never fail, and "54,470 removed rows" is wrong (a clean run removes 3,362). Some rows in the cleaned data aren't products, for example "next day carriage" (80 rows). Cells 56, 57, 59, 62 and 69 show results from a second run.
- **01:** the three fixes are open. They have the lowest priority.

## 6. The repository

- **It is large:** 250 MB, of which three data files make up 160 MB. Every new copy downloads about 220 MB.
- **Files that don't belong there:** seven automatic copies in `.ipynb_checkpoints`, `Untitled.ipynb` in 01, a file called `.png` in 02, `.Rhistory` in 05 and the empty `Overall notitzen.txt`.
- **It is public,** including your grades and my evaluations. Think about that before you show it to a PhD group.

## 7. Checked and fine

- All links between the projects work.
- All formulas and reference numbers in the concept document of B01 and its answers are right. I recalculated them.
- The names of the EEG datasets and of the MOABB tools in the briefs exist.
- The P300 data contains the flash codes that project 18 needs.
- The points in all four evaluations are added up correctly.
- Except for 49, the time budgets fit the hours at the top of the briefs, not counting the BCI parts (see problem 4).

## 8. What I couldn't check

- **Licences:** whether you may publish the datasets of 01–05 in a public repository. The Kaggle pages are blocked here.
- **The larger loan dataset for 07:** my numbers come from the copy on OpenML, not from Kaggle.
- **How long the projects really take:** I read all briefs, but I didn't solve them.

## 9. How I checked

- Read all 56 briefs, the plan, the grading rules and the four evaluations.
- Ran your five notebooks from a clean start in a separate copy. Your files are unchanged.
- Compared the claims in my evaluations with the raw data.
- Compared the EEG datasets with MOABB 1.7.2.
- Simulated the comparison in 09 and the A/B test in 34.
