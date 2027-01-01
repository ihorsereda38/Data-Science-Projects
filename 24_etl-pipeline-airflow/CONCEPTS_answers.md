# 24 — Answers to the ✏️ exercises

Back to [CONCEPTS.md](CONCEPTS.md). The 🔒 items are your milestones, so they have no answer in any file. The answers to the optional exercises are in the last part.

Try each exercise first, for 20 minutes at most. If you had to look, close this file and write the solution again from memory the next day.

## Prerequisite check (A2)

1. $0.98^5 = 0.904$, so about 90 %.
2. Each value occurs at most once, and it's never empty. So it identifies exactly one row.
3. You can repeat a step without changing the result any further.

## 1. Cutting the work

**1.1** (a) A → B → D → E, C → D, A → F. (b) One after the other: $10 + 6 + 2 + 1 + 3 + 8 = 30$ minutes. At the same time: the longest path is A, B, D, E with 20 minutes. (A, F takes 18.) (c) A, the pictures. Then the two paths take 15 and 13 minutes, so it's 15. If you speed up B instead, the path A, F becomes the longest, and it's still 18. (d) Only D and E. The pictures, the counting and the weather have been saved, and the backup doesn't depend on D. (e) For example: after an error, everything has to run again, including the slow part. You can't see where it failed. Nothing can run at the same time. And nobody can change one step without touching the others.

## 2. One day

**2.1** (a) It fetches 13 June. 12 June is still missing, and 13 June may now be there twice. (b) Airflow 2: 12 June, the beginning of the data. Airflow 3: 13 June, the start of the run. (c) From 2:00 to 2:00 the next day. (d) Forward: $12 \cdot 23 = 276$. Back: $12 \cdot 25 = 300$. (e) Because half a file then never has the final name. The next task sees either nothing or everything.

## 3. The guard

**3.1** (a) Exactly 24 rows are missing, so probably one scale was dead for the whole day. Count the rows per hive. (b) $365 \cdot 0.0028 = 1$. (c) The check of the values (between 10 and 120 kg). (d) The scale hangs and repeats its last value. Real scales always tremble a little, so check whether the values of each hive change at all. You've met this with the flat channels in project 15, Section 6. (e) 3 rows: set aside, count them, and continue. 100 rows are a third of the day, so stop.

## 4. Pure functions

**4.1** (a) Yes. Both inputs are named, and they don't change. (b) No. The result depends on whether the day before has already been loaded, and in which version. (c) No. It asks the clock. (d) No, it asks chance. With a seed that's calculated from the date, it would be pure again. (e) $281 + 4 + 2 = 287$. One row has disappeared. (f) The raw files of May, the corrected code, and a pipeline that you can start for any day.

## 5. Loading

**5.1** (a) Seven rows: the four old ones and the three new ones. (b) Four: (1, 0:00, 40.1), (1, 1:00, 40.3), (2, 0:00, 35.2), and the ghost (2, 1:00, 35.3). (c) The three correct rows. (d) With a transaction: the old day, complete. Without one: an empty day. (e) The gain of this day is in there twice, and if the file was corrected, once with the old value.

**5.2** (a) Yes. (b) No, then it's there twice. (c) Yes, the second time there's nothing left to delete. (d) No, each time another row disappears. (e) No. (f) Yes.

## 6. The conductor

**6.1** (a) They aren't started at all. After the repair, you reset the failed check. Everything after it then follows by itself, and fetch doesn't have to run again. (b) Save it as a file or a table and pass on only the path. (c) It's executed each time Airflow reads the file, so about every 30 seconds, and not only once a night. Airflow becomes slow, and the server gets thousands of useless requests. (d) 24 runs were due, and 16 are finished. So 8 are waiting, and every day 8 more are added. The pipeline will never catch up: make it faster or start it less often. (e) The two tasks ran on different computers, and the file was in a local folder.

## 7. Failures

**7.1** (a) $30 \cdot (1 - 0.98^5) = 2.9$. (b) Each task now fails with $0.02^2 = 0.0004$. All five together: 0.2 %, so one bad night in 500. (c) Plan A tries at 0:30, 0:35, 0:40 and 0:45, and fails. Plan B tries at 0:30, 0:35, 0:45 and 1:05, and it works at 1:05. (d) None. The column won't appear by waiting. (e) If the first attempt breaks off in the middle, its rows are already in the table. The second one adds all of them again.

**7.2** (a) For example: which day, what exactly was wrong (with numbers), since when, and what to do first. (b) After a few weeks, nobody reads it any more. So nobody notices if it doesn't come. (c) The first one can only report what it still notices itself. If the whole computer is off, it says nothing. With the second one, somebody outside waits for the sign of life.

## 8. The backfill

**8.1** (a) Append: day 3 has 576 rows, the others 288. Replacing: 288 everywhere. (b) For the days 3 and 5, because day 2 and day 4 weren't there yet at that time. Day 1 finds day 0, day 2 finds day 1, and day 4 finds day 3. When day 3 runs again at the end, it finds day 2, and so its gain is repaired by luck. Day 5 stays wrong. (c) It reads the raw files of both days. (d) $365 \cdot 10/4 = 912$ minutes, so about 15 hours. 50 at the same time could bring the server or the database to its knees. (e) For example: day 3 is in the table twice, and day 4 is missing. Or all the rows are there, but with the wrong values.

---

# Part D — Answers to the optional exercises

## Optional exercises

**1.2** (1) $4 + 1 + 2 + 1 + 3 + 1 + 3 + 2 = 17$ minutes. (2) 10, as before. The pollen path takes 4 minutes, and the weights take 5. (3) Worker 1: fetch the weights (until 4), check the weights (until 5), check the pollen (until 6). Worker 2: fetch the weather (until 2), fetch the pollen (until 5), check the weather (until 6). Then combine until 9, and load until 11. (4) In (2), it's the critical path. In (3), neither: half of the sum would be 8.5 minutes, and the critical path 10. But at the end, there's only work for one person, so the second one just watches.

**3.2** (1) 20 bad nights, 19 of them recognized. 980 good nights, 9.8 false alarms. So 28.8 alarms, and 66 % of them are real. (2) 1.9 real ones and 10 false ones: 16 %. (3) The false alarms come from the good nights, and there are always many of those. The fewer real faults there are, the larger their share becomes. It's the same effect as in project 18: if something is rare, even a good detector is usually wrong when it says yes. (4) False alarms: 0.01 %, so almost never. Real faults: $0.95^2 = 90$ %. You lose 5 points, and the alarms are believable again.

**4.2** (1) 0:00, 1:00, 22:00 and 23:00. (2) $(0 + 0 + 40 + 40 + 40)/5 = 24$ kg. It looks as if the hive had lost 16 kilos at midnight. (3) The days d − 1, d and d + 1. So it can only start when d + 1 has begun and its first two hours are there, and in practice one night later. (4) You no longer need the next day. But the result is late: a change appears in it about two hours later. (5) For a filter of the length L, you need $L - 1$ more values in total. You cut them off again at the end.

**5.3** (1) The day is incomplete for 30 seconds, and the screen looks once every 60. So 50 %. (2) A day with no or too few rows, so a strange drop in the curve. One minute later, everything is fine again, and nobody can reproduce it. (3) Always a complete day: the old one or the new one. (4) Renaming is one single step, so there's no in-between. It's the trick with the temporary file name.

**6.2** (1) In March, there's no 2:30. In October, there are two of them. Depending on the program, the run is skipped or done twice. (2) 300 rows, but only 288 different pairs, because the hour from 2:00 to 3:00 exists twice. (3) For each hive, the second value overwrites the first. 12 rows disappear silently. Only a balance of the rows (Section 4.2) would notice. (4) Only 276 rows, so a false alarm, although everything is fine. (5) Save and calculate everything in world time, and only convert it to local time when you show it to somebody.

**7.3** (1) The last attempt is after 15 minutes: $e^{-15/30} = 61$ %. (2) After 75 minutes: $e^{-75/30} = 8$ %. (3) The simulation gives the same. (4) If it works in the end, you wait about 3 minutes too long with the first plan and about 11 with the second. That's the price, and it's a small one in comparison with a night without data.

**7.4** (1) $4^3 = 64$. (2) 3,200. (3) It's hit by all of them at once, and goes down again immediately. (4) Only one level should retry, usually the outermost one, because it knows whether the task may be repeated. All the others report the error at once. (5) It spreads the requests over time, so they don't all arrive in the same second. But it doesn't reduce their number.

**8.2** (1) Day d looks into the drawer of day d − 1. (2) All of them from day 10 until today. (3) The memory disappears: each day is independent again, and the order no longer matters. Adding up a few hundred numbers costs nothing. (4) The daily totals from 10 to 31 May, and then the monthly totals of May, June and July, as well as the running total in August. But nothing from before 10 May. (5) For example: a filter with feedback (IIR), a running average for the re-centering of B06, or a threshold that adapts.

## Extra hard

**1.3** (1) Start anywhere. If the task needs another one, go to this one, and so on. If you never reached a task without a predecessor, then after n steps, you'd have been at some task for the second time. That would be a circle. So the walk ends, and where it ends, a task needs nothing. (2) Put this task at the very left and remove it from the graph. The rest has no circle either, so it again has a beginning. Repeat this until nothing is left. (3) In a circle, at least one arrow would have to point back to the left. (4) In the row, each task can have an arrow to all those on its right: $n(n-1)/2$. (5) Sometimes "clean" reads the old table, and sometimes the new one, depending on which task happens to be faster. Airflow only knows the arrows that you draw. It doesn't look into your code.

**2.2** (1) $e^{-t/2} = 0.01$, so $t = 2 \ln 100 = 9.2$ hours. (2) $(1 - e^{-t/2})^{288} = 0.99$ gives 20.5 hours. (3) For a small x, $(1 - x)^n$ is about $1 - nx$. So you need $n e^{-t/2} = 0.01$, and thus $t = 2 \ln(100 n)$. Twice as many hives only cost $2 \ln 2 = 1.4$ hours more. (4) $288 \cdot e^{-3} = 14$ rows are missing, so there are about 274. The guard stops the pipeline in more than half of the nights, although nothing is broken. (5) Run at 6:00 with a wider limit, and each night also calculate the day before again. After 30 hours, practically nothing is missing. This only works if the loading is idempotent, and the table should say "provisional" for the last day. (6) That the delays are connected: if the radio link is down, *all* the rows are late. And a scale with an empty battery may only send after a week, or never.

**3.3** (1) No. $11/12 = 92$ % is still above the limit. (2) If today's number is $0.99^t$, the earlier ones are $0.99^{t-1}$ to $0.99^{t-7}$. The ratio is $7/(0.99^{-1} + \dots + 0.99^{-7})$, and $t$ has cancelled. It's 96 % every night. (3) After 69 nights, and without a single alarm. (4) The average is about the value from four nights ago. So you need $r^4 \lt 0.9$, and that means $r \lt 0.974$: a loss of more than 2.6 % per night. (5) For sudden changes, the comparison with the last few nights is fine. For slow ones, you need a fixed point that doesn't move along: 12 hives times 24 hours, or the same month of last year. The second one needs knowledge from outside.

**5.4** (1) The crash after the sending and before the writing. The notes say nothing, so it sends again. (2) The crash after the writing and before the sending. The notes say "sent", so it never sends. (3) Look at the two moments right before and right after the sending. The sending happens outside, so the notes are exactly the same at both moments. After the restart, the program therefore has to do the same thing in both cases. If it sends, there are two messages in the second case. If it doesn't, there are none in the first case. (4) For an alarm, rather twice than never. For a bank transfer, rather never, and then ask a person. (5) Every message carries a fixed number, for example the day. The receiver ignores a number that it already knows. Then the receiving is idempotent. (6) There, the rows and the note are in the same transaction. Either both are there, or neither.

**8.3** (1) First version 2, then version 1. At the end, the old one is in the table. (2) The one with the higher number is the same, no matter in which order or with which brackets you ask. And if you compare something with itself, you get it back. (3) Because of the first two properties, you may reorder and group the chain however you like, and because of the third, you may drop repetitions. So you can bring every chain into the same form: each file once, sorted. (4) Maximum: yes. Union of two sets: yes. Sum: no, because $a + a \ne a$. Average: no, the brackets matter: $((0 + 0)/2 + 4)/2 = 2$, but $(0 + (0 + 4)/2)/2 = 1$. Appending: no, neither the order nor the repetition is harmless. (5) Save the gain per day with "the higher version wins", and only add up at the end. So the sum is calculated from a state that no longer depends on the order.

**8.4** (1) D. There's an unusual order, a repetition and a crash, a comparison that sees every change, and proof that the test can fail. (2)
- *A:* Perhaps nothing has happened, or perhaps the alarm doesn't work. Silence proves neither.
- *B:* A wrong format won't get better by repeating. This only delays the alarm.
- *C:* The same number of rows can still hide wrong values, or ghosts instead of new rows.
- *E:* Every ninth row has disappeared, and nobody knows why. They belong in quarantine, with a limit that stops the pipeline.
- *F:* All five runs have fetched the same day.
- *G:* A guard like this gets used to slow changes (Exercise 3.3). And "no alarms" isn't a sign of quality.
- *H:* The last values are still on their way then. And it's not clear in which time zone it's 0:00.

(3) Build in a failure on purpose, for example a file with a missing column, and see whether the alarm arrives. And switch off the computer once. (4) The five days are still missing. The day before today was loaded five times, and with an append it's there five times.
