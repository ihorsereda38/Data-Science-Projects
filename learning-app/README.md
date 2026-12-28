# Learning app

A private app on claude.ai that shows this repository on one page: the next step, the path, the hours, the due questions, the weak points and all documents. Only its owner can open it. It is on claude.ai under the title **BCI learning app**. The link stays out of this repository, because the repository is public.

It is minimal on purpose: one typeface, one accent colour, no cards and no decoration. Every page answers one question. Keep it that way when you change something.

| Page | Question |
|---|---|
| Today | What do I do now? The timer, the current milestone, its reading and hints |
| Path | Where am I? |
| Questions | What do I still know? |
| Hours (tap on the time) | Does the plan fit my time? |

The app can't read the repository by itself. Claude carries the data in both directions, so the app is as current as the last session.

| File | What it is |
|---|---|
| `index.html`, `app.js` | the app |
| `build.py` | turns the roadmap, briefs, concept documents, evaluations, `PROGRESS.md` and `QUESTIONS.md` into `dist/` (not in git) |
| `dates.json` | messages next to the time on Today |
| `sync.json` | the time up to which saved answers and hints are already in this repository |

## For Claude: from the app into the repository

At the start of a session, before you ask review questions:

1. **Find the app** with `list_artifacts` (title "BCI learning app"). Note the time in UTC now: it becomes the new `synced`, so nothing saved while you work gets lost.
2. **Read its saved data** (`db_list`, or `read_db` in the Artifact tool): the collections `reviews`, `hints`, `progress`, `weeks` and `timer`. In `reviews` and `hints`, only entries with `at` (milliseconds) later than `synced` are new.
3. **Answers**, `reviews/<question>-<at>` = `{q, at, day, points, ok, answer, right, missing, second}`:
   - `points: null` means that Claude wasn't available in the app. Grade the answer by [CLAUDE.md](../CLAUDE.md), section 7, write `points`, `ok`, `right` and `missing` into the document, and say the result in your first reply.
   - Take over every new answer into [QUESTIONS.md](../QUESTIONS.md), oldest first: due date (counted from `day`), count, last result. `second` is the second try after a hint and doesn't count.
   - Leave the saved answers in the app: for 60 days it shows "What was missing" from them, but only while the question isn't due.
4. **Hints**, `hints/…` = `{p, m, level, at, day, tried, hint}`: one line each in the `process.md` of project `p`, for example `- 2026-12-28 · H2 · Milestone 3 (windows) · in the app: pointed to the main lobe width`.
5. **Milestones and fixes**, `progress/<project>` = `{ms, fixes}`: where the learner says they are. A milestone is `done` or `todo` (`now` in older entries means `todo`). It is no evidence for an evaluation.
6. **Hours**, `weeks/<Monday>` = one field per session `{p, day, start, sec, by}`, or `null` if it was deleted. `p: "free"` is time without a project: it counts in the week, but not in a project or in the forecast's pace. When you evaluate a project, its sum goes into the Hours column of [PROGRESS.md](../PROGRESS.md).

The open page and typed text that isn't sent yet stay in the browser for half an hour, not in the saved data.

If you have no tool that reads the app, say so in one sentence and use `QUESTIONS.md` as it is.

## For Claude: from the repository into the app

In the same turn in which you change something that the app shows (questions, evaluations, progress, briefs, concept documents, roadmap):

1. Set `synced` in `sync.json` to the noted time, but only after you took over everything above.
2. Run `python3 learning-app/build.py`. It needs Python 3 and nothing else.
3. Publish the changed files of `dist/` to the **same** app, never as a new one. `vendor/*.txt` isn't needed.
4. After an evaluation, set `ms` in `progress/<project>` to its results, because a saved status wins over the evaluation. Keep the order of "Next actions" in an evaluation: the app saves ticks by date and position.
5. Never write to `weeks` or `timer`: these are the learner's hours.

After a change to `index.html` or `app.js`, open the app in a viewer and click through start, pause, "Edit hours" on the Hours page, "Undo", "Mark as done" and one answer, each followed by a reload.

## Trial

The app started on 26 December 2026. On 9 January 2027, look at `weeks` and `reviews`. If it wasn't used without being asked, suggest deleting it: it has to save time, not cost it.
