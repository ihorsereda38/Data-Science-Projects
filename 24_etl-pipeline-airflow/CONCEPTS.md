# 24 — Concepts: A pipeline that runs without you (ETL with Airflow)

Companion to [the brief](24_etl-pipeline-airflow.md). Answers to the ✏️ exercises: [CONCEPTS_answers.md](CONCEPTS_answers.md).

## How to use this document

Read a section right before the milestone it belongs to, then go to your notebook. The study path in A1b shows the order.

This project has hardly any mathematics, but a lot of *what if*. What if the file is half empty? What if the power fails in the middle? What if the same night is calculated twice? You need the cleaning from [project 03](../03_data-cleaning-messy-retail-sales/CONCEPTS.md) and the basics of SQL from project 05. And you've already met some of the ideas in [project 15](../15_neural-dataset-construction-bids/CONCEPTS.md), Sections 2 and 7.

Part D has more exercises, some of them extra hard. All of them are optional: no milestone needs them.

| Marker | Meaning |
|---|---|
| ✏️ | Exercise on paper. *core* = the milestone builds on it (stop after 20 minutes and check the answer), *quick* = 5 minutes, *optional* = only in Part D |
| 💻 | Small simulation with invented data. Always optional (Part D) |
| 🔥 | Extra hard. Always optional (Part D), with one hidden hint |
| 🔒 | Part of a milestone. Only guiding steps, no answer anywhere: your notebook is the answer |
| 🔁 | A review question asks about this. Answer it first |
| 💡 | Side note |
| ➡️ | You have everything for this milestone. Go to your notebook |

---

# Part A — Map

## A1. What you need, per milestone

| Milestone | The question behind it | Concepts | Section |
|---|---|---|---|
| 1 Design | How do you cut the work into pieces? | tasks, graph, longest path | 1 |
| 2 Extract | How do you fetch exactly one day? | the day as an input, raw files | 2 |
| 3 Gate | When should the pipeline say stop? | checks, limits, false alarms | 3 |
| 4 Transform | When can you trust a result? | pure functions, balance of rows | 4 |
| 5 Load | How can you run it twice without harm? | idempotent, keys, transactions | 5 |
| 6 Orchestrate | Who starts what, and when? | scheduler, states, calendar | 6 |
| 7 Failures | What happens if something breaks? | retries, waiting, alarms | 7 |
| 8 Backfill | How do you catch up on five days? | order doesn't matter, proof | 8 |

## A1b. Study path (what to do, in which order)

| Step | Read | ✏️ core | ✏️ quick | Then do |
|---|---|---|---|---|
| 1 | §1 | 1.1 | – | **Milestone 1** |
| 2 | §2 | 2.1 | – | **Milestone 2** |
| 3 | §3 | 3.1 | – | **Milestone 3** |
| 4 | §4 | 4.1 | – | **Milestone 4** |
| 5 | §5 | 5.1 | 5.2 | **Milestone 5** |
| 6 | §6 | 6.1 | – | **Milestone 6** |
| 7 | §7 | 7.1 | 7.2 | **Milestone 7** |
| 8 | §8 | 8.1 | – | **Milestone 8**, then Part C |

## A2. Prerequisite check (3 min)

1. ✏️ Each of 5 steps works with a probability of 98 %. With which probability do all five work?
2. ✏️ What does a *primary key* in a table guarantee?
3. ✏️ What does the word *idempotent* mean? (Project 15, Section 2.4)

## A3. Reading list (only if you want a second explanation)

| Topic | Source | Where |
|---|---|---|
| Airflow, the official way | Airflow documentation (free online) | "Core Concepts", "Timetables" and "Backfill" |
| Pipelines with Airflow | Harenslak & de Ruiter, *Data Pipelines with Apache Airflow* | chapters 1–4 |
| Idempotent pipelines | Maxime Beauchemin, the blog post *Functional Data Engineering* | all of it |
| What can go wrong with data | Kleppmann, *Designing Data-Intensive Applications* | chapters 7 and 10 |

---

# Part B — Concepts

**The example.** Lena looks after 12 beehives. Each of them stands on a scale that writes down the weight once an hour. After midnight, a small box puts a file with all values of the past day on a server. So a full day has 12 · 24 = 288 rows. Lena wants a table every morning: how much has each hive gained or lost? If a hive loses two kilos within an hour, its bees have flown away. Until now, she's done all this by hand, in a notebook, whenever she thought of it.

---

## 1. How do you cut the work into pieces?

*prepares **Milestone 1***

### 1.1 Why cut at all?

**The question.** Lena's notebook works. Why not simply start it automatically every night?

Imagine that it stops in the middle. What has already happened, and what hasn't? Are half of the rows in the table? Nobody knows, and so nobody dares to start it again.

That's why you cut the work into **tasks**. A good task has three properties:

- **One job.** You can describe it in one sentence without "and".
- **A result that stays.** It saves a file or a part of a table. So the next task can start from there, even tomorrow.
- **One kind of trouble.** If it fails, you know right away what to look at.

Where do you cut? Ask this question: *would I ever want to start again from exactly this point?* Fetching the file is slow and depends on somebody else's server. The check may say no. The rules for cleaning will change often. The loading touches a table that others read. These are four different kinds of trouble, so they're four tasks.

Don't cut too finely either. If you have a task for every line of code, you can't see the forest for the trees any more.

### 1.2 A graph without circles

Some tasks have to wait for others. Draw an arrow from A to B if B needs the result of A. That gives you a graph. It mustn't have a circle: if A waits for B, and B waits for A, then nobody ever begins. Hence the long name: **directed acyclic graph**, or DAG.

Lena also wants to have the weather of the day in her table, because bees don't fly in the rain:

![Graph of six tasks. Fetching the weights takes four minutes, checking them one minute. Fetching the weather takes two minutes, checking it one minute. Both paths lead to combine, three minutes, and then to load, two minutes. The path of the weights is highlighted as the longest one.](img/dag.svg)

Tasks without a path between them don't depend on each other. So they can run at the same time.

### 1.3 How long does it take?

One after the other, it's $4 + 1 + 2 + 1 + 3 + 2 = 13$ minutes. If the two upper tasks and the two lower ones run at the same time, the weather is ready after 3 minutes, but has to wait for the weights. So the longest path counts:

$$4 + 1 + 3 + 2 = 10$$

It's called the **critical path**. It tells you where it's worth working on the speed. If you make the weather twice as fast, you gain nothing at all. If you make fetching the weights twice as fast, you gain two minutes.

**In BCI:** a preprocessing pipeline is such a graph, too: filter, find the bad channels, remove eye blinks, cut out the trials, calculate the features. If each step saves its result, and you then choose a different length for the trials, you only repeat the last two steps. Not the one that takes three hours.

**🔒 Milestone 1 — your graph.** For each task, write one line: what goes in, what comes out, where it's saved, and what typically goes wrong there. Where is the boundary between checking and cleaning? Does the message at the end also belong into the graph, and when should it be sent: always, only if everything went well, or only if something didn't?

**A reviewer would ask:** "Somebody pulls the plug after the third task. What exactly has to be repeated?"

**✏️ Exercise 1.1** · *Milestone 1 · core* — Lena has a camera at the entrance of one hive. The tasks: A fetch the pictures (10 min), B count the bees (6 min, needs A), C fetch the weather (2 min), D combine (1 min, needs B and C), E write the report (3 min, needs D), F make a backup of the pictures (8 min, needs A). (a) Draw the graph. (b) How long does it take one after the other, and how long if as much as possible runs at the same time? (c) You can make exactly one task twice as fast. Which one do you choose, and how long does it take then? (d) D stops with an error. Which tasks have to run again after the repair? (e) A colleague says: "One single task that does everything is simpler." Name two disadvantages.

> ➡️ **Checkpoint: you now have everything for Milestone 1.** Optional practice for later: 1.2 and 🔥 1.3 (Part D).

---

## 2. How do you fetch exactly one day?

*prepares **Milestone 2***

### 2.1 Never ask the clock

**The question.** Lena's task is called "fetch the data of yesterday". It sounds harmless. What's wrong with it?

The server was switched off for two days. On 5 May, Lena starts the run that was missed for 2 May. The task looks at the clock, and fetches the data of *4 May*. It doesn't report any error. The data of 2 May is still missing, and 4 May will be there twice.

So a task must never find out for itself which day it is. It has to be *told*. The day is an input, just like a number in a function: fetch(day). If you call it in three years with "2 May 2027", it fetches the same as today. That's the most important idea of the whole project. Everything else builds on it.

### 2.2 What's the name of a run?

The data of Monday is only complete when Monday is over. So the run that fetches it starts on Tuesday, shortly after midnight:

![Timeline of three days. The bar with the data of Monday covers the whole Monday, and its run starts at the beginning of Tuesday. The bar with the data of Tuesday covers Tuesday, and its run starts at the beginning of Wednesday.](img/days.svg)

What should this run be called, "Monday" or "Tuesday"? There are two traditions, and mixing them up is the most frequent mistake with Airflow. The name is called the **logical date**:

- **Airflow 2** called it after the *beginning* of its data: Monday.
- **Airflow 3** calls it after the *start* of the run if you simply write "daily": Tuesday. (There's a setting, and a second kind of calendar, for the old behaviour.)

Many explanations on the internet still describe Airflow 2. If you copy from them, all your data can be shifted by one day! So test it on the very first evening: write a task that prints only its date and the day that it would fetch.

There's a second trap: Airflow counts in world time (UTC). Midnight in UTC is 1:00 in winter in Germany, and 2:00 in summer. So decide what "a day" means for your data, and write it down.

### 2.3 Keep what you were given

The first task changes *nothing*. It copies the file to its own place, in a folder that carries the day in its name. This is called the raw layer or **staging**. Why keep something that you're going to clean anyway?

- In June, Lena notices that her rule for units was wrong in May. With the raw files, she can calculate May again. Without them, May is lost.
- The server deletes old files after 30 days.
- If somebody asks, "Where does this number come from?", you can show it.

And one trick from project 15: don't write directly to the final name. If the connection breaks after half of the file, this half looks like a complete file to the next task. So write it under a temporary name, and rename it only when everything is there. Renaming is one single step: either it's happened, or it hasn't.

**In BCI:** instead of a day, you have a person and a session. The rule is the same. A task gets "person 7, session 2". It never takes "the newest file in the folder".

**🔒 Milestone 2 — your extraction.** You have a fixed dataset and want to pretend that it arrives day by day. Which column decides which day a row belongs to? What happens to rows without a date? How does your task learn its day, and how do you prove that it takes the right one? What should it do if there's no file for a day: is that an error, or a day without data?

**A reviewer would ask:** "I start your task today for a day in the past. What do I get?"

**✏️ Exercise 2.1** · *Milestone 2 · core* — (a) The run for 12 June was missed. On 14 June at 8:00, you start it by hand. What does a task do that fetches "yesterday"? (b) A daily run starts on 13 June at 0:30 and should fetch the data of 12 June. What's its logical date in Airflow 2, and what in Airflow 3 with the simple setting "daily"? (c) A "day" goes from midnight to midnight in world time. Which hours is that in Germany in summer? (d) The box writes one file per *local* day. How many rows does it have on the day when the clocks go forward by one hour, and how many when they go back? (e) Why should the file first get a temporary name?

> ➡️ **Checkpoint: you now have everything for Milestone 2.** Optional practice for later: 🔥 2.2 (Part D).

---

## 3. When should the pipeline say stop?

*prepares **Milestone 3***

### 3.1 A guard at the door

**The question.** One night, the file only contains half of the hives. The pipeline runs through, without any error. In the morning, the table says: half of the honey is gone. How do you prevent this?

With a guard who looks at every file before it may enter. Typical questions are:

- **Form:** are all columns there, with the right names and types?
- **Number:** are there about as many rows as expected?
- **Gaps:** how many values are missing?
- **Values:** is each weight between 10 and 120 kilos?
- **Keys:** is there any pair of hive and hour twice?

If an answer is bad, the guard has to *stop* the pipeline. It mustn't only write a warning. A warning that nobody reads is the same as silence. And stopping is less bad than it sounds: then there's simply still yesterday's table in the morning. It's old, but it's right. A new and wrong one would be worse, because nobody can see that it's wrong.

### 3.2 Where does the limit go?

"About as many rows as expected": how many is that? Some values always get lost on the radio link, about 1 % by chance. So in a normal night, there are on average 285 rows instead of 288, and this number scatters by 1.7 (the spread of a binomial distribution, $\sqrt{288 \cdot 0.01 \cdot 0.99}$).

If one scale is dead for a whole day, 24 rows are missing. Then there are only about 261:

![Three histograms of the number of rows. Normal nights lie between 279 and 288, nights with one dead scale between 255 and 264. The limit at 275 separates them. Nights with one scale dead for five hours lie between 275 and 283 and overlap with the normal ones.](img/rows.svg)

These two hills are far apart. Any limit between them works, for example 275. But look at the grey hill! A scale that's dead for only *five* hours can't be separated from a normal night. Wherever you put the limit, you either miss it or get false alarms.

What do you do then? You don't need a better limit, you need a better *question*. Count the rows for each hive separately! Then a normal hive has 24 rows, sometimes 23. The dead one has 19. That's easy to see. So a check is better the closer it gets to the fault.

### 3.3 The price of too many alarms

One check with a limit at 3 spreads gives a false alarm in 0.27 % of the nights, so once a year. That's nothing. But if Lena has 20 such checks, there's a false alarm on average every 19 days. (You know this from project 13, Section 4: many tests.) After the third one, she clicks it away without reading it. After the tenth, the real one comes.

So: rather a few checks with wide limits that really mean something. Take the limits from knowledge, if you can (12 hives, 24 hours), and not only from the last few weeks.

### 3.4 Stop, set aside, or note

Not every fault deserves a stop. There are three answers:

| Answer | When | Example |
|---|---|---|
| Stop | the whole day is useless | a column is missing |
| Set aside | a few rows are broken | 3 rows with the weight −999 |
| Only note | unusual, but possible | a hive has lost 2 kilos |

Rows that were set aside go into a separate table, the **quarantine**, together with the reason. And there has to be a limit again: 3 broken rows are fine, 60 are a reason to stop. The one thing that's never allowed is to let rows disappear without a word.

**In BCI:** before you calculate anything with an EEG file, ask: is the sampling rate right? Are all channels there? Does the number of events match the plan of the experiment? If there should be 120 trials and there are 119, something has happened.

**🔒 Milestone 3 — your guard.** Which three or four checks fit your data? For each of them: where does the limit come from, and how often would it have been triggered by your normal days? Which fault would pass all your checks unnoticed? And the task demands that the guard *really* stops the pipeline: how do you show this, and not only claim it?

**A reviewer would ask:** "Show me the last time that this check said no."

**✏️ Exercise 3.1** · *Milestone 3 · core* — (a) One file has 264 rows, and all the values look fine. What do you suspect, and which single question confirms it? (b) With a limit of 280, a normal night falls below it with a probability of 0.28 %. How many false alarms is that per year? (c) A file has 288 rows, but all the weights are 0.0. Which check catches it? (d) One hive weighs exactly 41.2 kg in all 24 hours. This passes the range check. What could have happened, and how would you check it? (e) 3 of the 288 rows have the weight −999. Stop, set aside or only note? And with 100 rows?

> ➡️ **Checkpoint: you now have everything for Milestone 3.** Optional practice for later: 3.2 and 🔥 3.3 (Part D).

---

## 4. When can you trust a result?

*prepares **Milestone 4***

### 4.1 The same in, the same out

**The question.** Lena calculates 2 May again and gets a different number than last week. Which of the two is right?

It should never come to this. A transformation should be a **pure function**, like in mathematics: the result depends only on the input. Not on the clock, not on chance, and not on what's in the result table at the moment. Then the same raw file always gives the same result, tomorrow and in two years.

Where does impurity creep in? Look at Lena's most important number, the gain of a day:

**gain of day d = last weight of day d − last weight of day d − 1**

The task needs two days. Where does it get the last weight of the day before? If it takes it from the *result table*, then the result depends on whether the day before has already been calculated. In the normal order, this works for months. But if you ever repeat single days, it goes wrong. It's better to read both *raw* files. Then the task has two honest inputs, and its result no longer depends on the order.

Other typical leaks: today's date in a rule ("older than 7 days"), random numbers without a fixed seed, and a list of rules that somebody changes by hand.

### 4.2 The balance of the rows

An accountant has a simple rule: what came in must be somewhere. You can use it, too. After the cleaning:

**rows in = rows out + set aside + removed duplicates**

For example, $288 = 283 + 3 + 2$. If this equation doesn't work out, rows have disappeared, or there are suddenly too many of them. The second often happens when combining: if the weather table contains a day twice, all rows of that day are doubled. (Project 05: a join can multiply rows.) The check costs one line, and it finds an amazing number of mistakes.

### 4.3 Which version was it?

The result depends on the input *and* on the code. So if you change the rule, old and new results mustn't be mixed without a trace. Write a version into each row (or into each day): "calculated with rule 3". Then you see immediately which days you still have to calculate again.

💡 The order "extract, transform, load" is the old one. Today, many load the raw data into the database *first*, and clean it there with SQL. That's called ELT. The reason is the one from Section 2.3: storage has become cheap, and whoever keeps the raw data can always calculate again.

**In BCI:** the ICA (project 11) begins with random numbers. Without a fixed seed, the same person gets a slightly different result each time. And if you've used a new filter setting only for the newest people, then your groups differ by the filter, not only by the brain.

**🔒 Milestone 4 — your cleaning.** Which rules from project 03 do you need here, and in which order? Go through them: which of them asks the clock, chance, or the result table? Where does your balance of rows appear? What happens with a row that your rules don't know?

**A reviewer would ask:** "If I run this for the same day again next year, do I get the same file, byte by byte?"

**✏️ Exercise 4.1** · *Milestone 4 · core* — Which of these tasks are pure functions? Explain briefly. (a) It calculates the gain from the raw files of two days. (b) It calculates the gain from the raw file of the day and the last weight in the result table. (c) It marks all rows that are older than 7 days. (d) It fills a gap with a random value from the same hive. Then: (e) the raw file has 288 rows, the result has 281, 4 are in quarantine, and 2 duplicates were removed. Is the balance right? (f) In June, you find a mistake in your rule for units. What do you need to correct all of May?

> ➡️ **Checkpoint: you now have everything for Milestone 4.** Optional practice for later: 4.2 (Part D).

---

## 5. How can you run it twice without harm?

*prepares **Milestone 5***

### 5.1 The most frequent night

**The question.** While loading, the power fails. 150 of the 288 rows are already in the table. What do you do in the morning?

You start the task again, of course. But if it simply *appends* the rows, 150 of them are now there twice. And the worst thing is that nobody notices. The pipeline is green. Only the sums are wrong.

So the loading has to be **idempotent**: doing it twice gives the same as doing it once. If you write the task as a function $f$ that turns the old table into a new one, then:

$$f(f(T)) = f(T)$$

You know both kinds from daily life. "Turn the heating two degrees up" isn't idempotent. "Set the heating to 20 degrees" is. The trick is always the same: don't describe the *change*, describe the *state* that you want afterwards.

### 5.2 Three ways to load

1. **Append:** add the rows at the end.
2. **Upsert:** a word made of *update* and *insert*. Each row has a key, here (hive, hour). If the key is already in the table, the row is overwritten, otherwise it's added.
3. **Replace the day:** delete everything that belongs to this day, and then insert the new rows.

What happens in the second run?

![Two bar charts of the number of rows per day after day 3 has been loaded twice. With append, day 3 has 576 rows instead of 288. With replace the day, every day has 288 rows.](img/reruns.svg)

| | Append | Upsert | Replace the day |
|---|---|---|---|
| The same file again | everything twice | right | right |
| A value was corrected | both values | right | right |
| A row has been removed | it stays | it stays | right |

Look at the last line. If the new version of the file contains one row *fewer*, the upsert doesn't know about it. The old row stays in the table like a ghost. That's why replacing the whole day is often the more honest way, if your data comes in days anyway.

An upsert stands and falls with its key. If you take a number that the table gives out itself (1, 2, 3, …), then each run gets new numbers. So no row ever meets its old self, and the upsert is secretly an append.

### 5.3 All or nothing

Replacing has a dangerous moment: between deleting and inserting, the day is empty. If the power fails right then, it stays empty. And whoever looks at the table at this moment sees a hole.

A **transaction** protects you from this. You tell the database: these two steps belong together. Either both happen, or none. Until the end, everybody else still sees the old state. It's the same idea as renaming the file in Section 2.3: prepare everything in secret, and then switch in one single step.

### 5.4 Careful with sums

"Total = total + gain of today" is an append in disguise. If it runs twice, the gain is counted twice. So don't save the running total. Calculate it from the table with the days whenever you need it.

**In BCI:** the results of your experiments also belong in a table with a key: person, session, method, version. If you repeat an experiment, it overwrites its own row. Whoever only appends finds three numbers for person 7 in the end, and doesn't know which one is valid.

**🔒 Milestone 5 — your loading.** What's the key in your data, and is it *really* unique? (Check it, don't assume it.) Upsert or replace the day: which one fits better, and what happens in each case with a row that disappears? Where does your transaction begin and end? How do you show that the second run changes nothing?

**A reviewer would ask:** "I press the start button five times in a row. What's in the table?"

**✏️ Exercise 5.1** · *Milestone 5 · core* — The first file of a day contains four rows (hive, hour, weight): (1, 0:00, 40.1), (1, 1:00, 40.0), (2, 0:00, 35.2), (2, 1:00, 35.3). Then a corrected file arrives: (1, 0:00, 40.1), (1, 1:00, 40.3), (2, 0:00, 35.2). The fourth row was a mistake. What's in the table after the second loading if you (a) append, (b) upsert with the key (hive, hour), (c) replace the day? (d) The power fails between deleting and inserting. What does a reader see with a transaction, and what without one? (e) Another table holds the total gain, and each run adds the gain of the day to it. What's wrong after the second run?

**✏️ Exercise 5.2** · *Milestone 5 · quick* — Idempotent or not? (a) Set the status of day 5 to "finished". (b) Write a line "finished" into the log. (c) Delete all rows of day 5. (d) Delete the oldest row. (e) Send a message. (f) Create a folder if it doesn't exist yet.

> ➡️ **Checkpoint: you now have everything for Milestone 5.** Optional practice for later: 5.3 and 🔥 5.4 (Part D).

---

## 6. Who starts what, and when?

*prepares **Milestone 6***

### 6.1 A conductor, not a musician

**The question.** You have five tasks that work when you start them by hand. What does Airflow do that a simple alarm clock can't?

An alarm clock starts something at 0:30, and then forgets about it. Airflow *remembers*. For each task and each day, it has a state in its own small database: waiting, running, success, failed, will be tried again. Every few seconds, the **scheduler** asks: which tasks have only successful predecessors? These may start.

Out of this simple rule comes everything you need. If the check fails, its successors never start. (Their state is then "upstream failed".) If you repair something, you reset only the failed task, and the rest follows by itself. And you can see in the picture which day stopped at which point.

But Airflow is the conductor and not a musician. It shouldn't carry any data itself. Between two tasks, only small notes are exchanged, such as a path or a number of rows. The data itself lies in files or tables. So if a task has a table with two gigabytes in its hands, it saves it and passes on only the address.

### 6.2 Two beginner's mistakes

**Work in the wrong place.** The file that describes your graph is read by Airflow again and again, about every 30 seconds, to see whether something has changed. If there's a line such as "fetch all data" outside of the tasks, it's executed each time! That's 2,880 times a day. So outside of the tasks, there may only be descriptions, and no work.

**Files on the wrong computer.** On your laptop, all tasks run on the same machine. In a company, the first runs on computer A and the second on computer B. Then a file in the temporary folder of A can't be found. Always use a place that all tasks can reach.

### 6.3 The calendar

The schedule says *when*: for example, every day at 0:30. Why not at 0:00? Because the file is only written after midnight. It's even better if the first task waits until the file is there (a **sensor**), but with a time limit. Otherwise, it waits forever, and nobody notices.

Also decide what should happen with the past. If you switch on a daily graph today with a start date of 1 January, should Airflow catch up on all the days since then? That's called **catchup**. In Airflow 2 it was switched on by default, in Airflow 3 it's off. Don't rely on either, write it down yourself.

And what if a run takes longer than a day? Then the next one starts while the first is still working. If both write to the same place, they disturb each other. So limit how many runs may be active at the same time.

💡 *For the set-up:* Airflow doesn't run directly on Windows. You need WSL2 (a Linux inside Windows) or Docker. The official "Quick Start" page describes both. Plan an hour for this, and don't be ashamed to ask for help with it: installing isn't the learning goal.

**In BCI:** instead of 365 days, you have 50 people. They're independent of each other, so they can be processed at the same time. But the graph is the same for each of them.

**🔒 Milestone 6 — your graph in Airflow.** Compare Airflow's picture with your sketch from Milestone 1: where do they differ, and which one is right? What do your tasks pass on to each other? Which settings have you written down explicitly (start date, schedule, catchup, number of parallel runs), and why with these values? Which day does a run carry in your version?

**A reviewer would ask:** "Where can I see what happened last Thursday?"

**✏️ Exercise 6.1** · *Milestone 6 · core* — (a) Fetch was successful, check has failed. What happens to clean and load? What do you have to do after the repair? (b) A task produces a table with two gigabytes that the next one needs. How do you hand it over? (c) In the file with the graph, a colleague has written the line "data = fetch_everything()" at the very top, and it takes 20 seconds. What happens? (d) A run takes 90 minutes, but it's started every hour, and only one may be active at a time. How many runs are waiting after 24 hours? What does this tell you? (e) Everything works on your laptop. In the company, the second task says "file not found". What's the most likely reason?

> ➡️ **Checkpoint: you now have everything for Milestone 6.** Optional practice for later: 6.2 (Part D).

---

## 7. What happens if something breaks?

*prepares **Milestone 7***

### 7.1 Everything breaks, sooner or later

**The question.** Each task works in 98 % of all nights. That sounds good. Is it?

Lena has five tasks. All of them work with a probability of $0.98^5 = 90$ %. So there are about three bad nights per month! And the chance of a month without any trouble is only 5 %.

Most of these failures are harmless: the network was slow, a server had just restarted. Five minutes later, it would have worked. So let the task simply try again by itself (**retry**). If each task may try three times, it only fails if all three attempts fail: $0.02^3 = 0.000008$. Then there'd be one bad night in 68 years.

Would there really? This calculation has a catch. It assumes that the three attempts are *independent*. But if the weather server is down for an hour, and you try three times within a minute, then all three fail.

### 7.2 Waiting cleverly

So you have to wait between the attempts, and longer each time: 5, 10, 20, 40 minutes. This is **exponential backoff**, which you know from project 15, Section 2.3. Short failures cost you only 5 minutes, and with just four retries you also survive a failure that lasts an hour.

There are two conditions for automatic retries:

- **The error is a temporary one.** A file with a missing column won't get better by waiting. There, a retry only delays the alarm. So the guard from Section 3 should fail *immediately*.
- **The task is idempotent.** Otherwise, each retry multiplies your rows. Now you see why Section 5 came first.

### 7.3 Who gets to know?

If all attempts have failed, a person has to know. Three rules make an alarm useful:

- **Only if something needs to be done.** Not at every attempt, and not "everything fine" every morning. Whatever comes every day is no longer read.
- **With everything you need:** which task, which day, what was wrong (with numbers), and what to do first. "Task failed" is a riddle. "3 May: the file has 264 rows, expected at least 275. Hive 7 is missing completely" is an alarm.
- **On a different path.** If the whole computer is switched off, it can't send an alarm either! So let something *outside* wait for a sign of life: "if the pipeline hasn't reported by 7:00, call me." This turns silence into an alarm.

And don't forget the people who only look at the table. They need one line: "data up to 2 May". Then they see for themselves that something's missing.

**In BCI:** if the recording of person 23 is broken, the other 49 should still be processed. But at the end, there has to be a list: who failed, and why? Otherwise, your study suddenly has fewer people, and perhaps exactly those with the weak signals are missing. That's no longer a technical problem but a bias.

**🔒 Milestone 7 — your failure.** Which failure do you build in on purpose, and is it a temporary or a permanent one? Which of your tasks may retry, which mustn't, and why? What does your alarm say, word by word? Would someone who doesn't know your pipeline know what to do? What's the state of the table after the failure?

**A reviewer would ask:** "How do you notice that it hasn't started at all?"

**✏️ Exercise 7.1** · *Milestone 7 · core* — Each of five tasks fails in 2 % of the nights because of a short network problem. (a) In how many of 30 nights does something fail on average? (b) Now each task may retry once. How often is there a bad night, if all failures are independent? (c) The weather server is down from 0:25 until 1:00. The first attempt is at 0:30. Plan A: three retries, each after 5 minutes. Plan B: retries after 5, 10, 20 and 40 minutes. At which times does each plan try, and which one survives? (d) The check says that a column is missing. How many retries do you allow? (e) Somebody switches on automatic retries for a task that appends rows. What can happen?

**✏️ Exercise 7.2** · *Milestone 7 · quick* — (a) An alarm says: "Error in task 3." Name three things that are missing. (b) A pipeline sends "everything fine" every morning. Why isn't this a good protection? (c) What's the difference between a pipeline that reports failures and one whose *silence* is noticed?

> ➡️ **Checkpoint: you now have everything for Milestone 7.** Optional practice for later: 7.3, 7.4 (Part D).

---

## 8. How do you catch up on five days?

*prepares **Milestone 8***

### 8.1 Calculating the past again

**The question.** The server was down for five days. Or: you've improved a rule, and want it to apply to the past as well. How do you get the old days into the table?

With a **backfill**: you start the same pipeline for each of the old days. No special program, no copy of the code with small changes. That works because the day is an input (Section 2), the calculation is pure (Section 4), and the loading is idempotent (Section 5). Now you get the reward for all of it.

### 8.2 Why the order doesn't matter

Think of the table as a cupboard with one drawer per day. The run for day 3 takes the raw file of day 3, calculates, empties drawer 3, and fills it again. It doesn't look into any other drawer, and it doesn't change any other one.

Then it's clear: whether you fill drawer 3 or drawer 5 first makes no difference. And whoever fills drawer 3 twice with the same things has the same cupboard afterwards. So every order and every repetition lead to the same table:

**table = all drawers, each filled with the result of its own raw file**

There's no word about the past in this sentence, and that's the point.

Now look at the counterexample. Suppose that the gain is calculated with the last weight *from the table*. Then the run for day 3 looks into drawer 2. If you run the days in the order 3, 1, 2, this drawer is still empty at the time, and the gain of day 3 is wrong. So as soon as a run looks into a foreign drawer, the order matters.

Some things can't be calculated without a memory, such as a running total. Then the days have to run one after the other. That's allowed, but you have to know it and tell Airflow. And you pay a price: if you correct day 10, all the days after it have to be calculated again.

### 8.3 How do you prove that?

"It looks right" isn't a proof, and neither is the number of rows. Day 3 could be there twice and day 4 missing, and the sum would be right! What you want to show is: two ways lead to *exactly the same* table. For this, you need something that reacts to every single change. In project 15, Section 7.3, you've met such a tool, the fingerprint (hash). But careful: a table has no fixed order of rows. So what do you have to do before you take the fingerprint?

### 8.4 Gently

365 days at once are 365 runs that all want something from the same server and the same database. So limit how many run at the same time. And think about the side effects: if each run sends a message at the end, Lena gets 365 of them.

**In BCI:** a better filter setting? Then *all* people have to be calculated again, not only the new ones. This is exactly a backfill. Otherwise, half of your people were processed with one rule and half with another, and a difference between the groups could come from the filter.

**🔒 Milestone 8 — your test.** Which orders and which repetitions do you try, and which one is the nastiest? What do you compare at the end, and would this comparison also notice a single changed value? What would your test show if you deliberately replaced your loading with an append? (A test that can't fail proves nothing.) Is there a place in your pipeline where a run looks into a foreign drawer?

**A reviewer would ask:** "What would have to go wrong for your backfill test to turn red?"

**✏️ Exercise 8.1** · *Milestone 8 · core* — The days 1 to 5 are run in the order 3, 1, 5, 2, 4, 3. Each day has 288 rows. (a) How many rows are there per day afterwards, with append and with replacing the day? (b) The gain is calculated with the last weight of the day before *from the result table*. Only day 0 is already in it. For which days does this go wrong? (c) How do you change the task so that the order doesn't matter any more? (d) You want to calculate 365 days again. Each run takes 10 minutes, and 4 may run at the same time. How long does it take, and why don't you allow 50? (e) Somebody tests the backfill by comparing the total number of rows with $5 \cdot 288$. Invent a mistake that this test doesn't find.

> ➡️ **Checkpoint: you now have everything for Milestone 8.** Do it, then Part C. Optional practice for later: 8.2, 🔥 8.3 and 🔥 8.4 (Part D).

---

# Part C — Readiness self-test

Answer in your own words, without this document. There are no answers here: if you can't answer one, read the section again.

1. What are the three properties of a good task? (§1)
2. What's the critical path, and what does it tell you about making things faster? (§1)
3. Why must a task never ask for "yesterday"? (§2)
4. Which two meanings can the date of a run have? (§2)
5. Why do you keep the raw files, although you have the cleaned ones? (§2)
6. Why should a check stop the pipeline and not just warn? (§3)
7. What can go wrong if you have too many checks? (§3)
8. What makes a transformation a pure function? (§4)
9. Append, upsert, replace: which one leaves ghosts behind, and when? (§5)
10. What does a transaction protect you from? (§5)
11. Which two conditions must be fulfilled before you allow automatic retries? (§7)
12. When does the order of the days not matter in a backfill? (§8)

---

# Part D — More practice (optional)

No milestone needs this part, and it doesn't count in the evaluation. It's for the days when you want to go deeper, or when you want to know whether you have really understood something.

- **When?** Best a few days after the milestone. Then you have to remember the idea instead of copying it from the page you have just read.
- **Which?** Pick what interests you. The number shows the section with the theory, the tag shows the milestone.
- **How long?** ✏️ on paper: 5 to 20 minutes. 💻 a small simulation with invented data: 20 to 40 minutes. 🔥 extra hard: it needs several ideas at once, so plan up to an hour.
- **Stuck?** Every 🔥 exercise has a hidden hint. All answers are in the last part of [CONCEPTS_answers.md](CONCEPTS_answers.md).

## Optional exercises

**✏️ Exercise 1.2** · *Milestone 1 · optional* — **More hands.** In the picture in Section 1.2, there's now a third source: fetch the pollen data (3 min) and check it (1 min). "Combine" needs all three.

1. How long does it take with one worker who does one task after the other?
2. How long does it take with as many workers as you like?
3. And with exactly two workers? Try to find a plan that takes 11 minutes.
4. Two limits always hold: the time can't be shorter than the critical path, and not shorter than the sum of all tasks divided by the number of workers. Which one is decisive in (2), and is either of them reached exactly in (3)?

**✏️ Exercise 3.2** · *Milestone 3 · optional* — **Can you believe the alarm?** In 2 % of the nights, something's really wrong with the file. The guard recognizes 95 % of these nights. In 1 % of the good nights, it gives a false alarm.

1. Out of 1,000 nights: how many alarms are there, and how many of them are real?
2. The supplier gets better, and now only 0.2 % of the nights are bad. What share of the alarms is real now?
3. Why does a better supplier make the alarms less believable? Where have you seen this effect before?
4. You only stop if two independent checks say no, each with the numbers from above. What happens to the false alarms and to the real faults?

**✏️ Exercise 4.2** · *Milestone 4 · optional* — **Midnight has an edge.** Lena smooths the weights with a moving average over 5 hours: two hours before, the hour itself, and two hours after.

1. Which hours of a day can't be smoothed correctly if the task only reads the file of this day?
2. A colleague fills the missing neighbours with zeros. What does this give for a hive with 40 kg at 0:00?
3. Which files must the task for day d read? When can it start at the earliest?
4. Somebody suggests using only the last 5 hours instead. What gets better, and what price do you pay? (Think of B01, Section 9.)
5. What's the general rule: how much "extra edge" does a filter of the length L need?

**✏️ Exercise 5.3** · *Milestone 5 · optional* — **The reader at the wrong moment.** Without a transaction, the loading first deletes the day (10 seconds) and then inserts the new rows (20 seconds). A screen in the honey shop reads the table once a minute.

1. What's the probability that it catches an incomplete day during one loading?
2. What does the customer see then, and why does nobody find the reason later?
3. What does the screen see with a transaction?
4. Another solution: fill a second, hidden table, and then swap the names of the two. Why does this also work? Which trick from Section 2 is the same?

**✏️ Exercise 6.2** · *Milestone 6 · optional* — **The night with 25 hours.** In Germany, the clock jumps from 2:00 to 3:00 on the last Sunday in March, and from 3:00 back to 2:00 on the last Sunday in October.

1. A run is planned for 2:30 local time. What's the problem in March, and what in October?
2. The scales write down the local time, without a time zone. How many rows does the October file have, and how many *different* pairs of hive and hour?
3. What does an upsert with the key (hive, hour) do with it? Does anybody notice?
4. What does the guard with the limit of 280 rows say in March?
5. Which single rule avoids all of these problems?

**💻 Exercise 7.3** · *Milestone 7 · optional* — **The failure that lasts.** A server fails, and the duration of the failure is random: exponentially distributed with a mean of 30 minutes. Your first attempt falls exactly into such a failure.

1. The exponential distribution has no memory: however long the failure has lasted, the rest again has a mean of 30 minutes. With which probability do three retries, 5 minutes apart, all fail?
2. And with retries after 5, 10, 20 and 40 minutes?
3. Simulate both plans 100,000 times, and compare.
4. Also simulate how long you wait on average *after* the server works again. What's the price of the longer pauses?

**✏️ Exercise 7.4** · *Milestone 7 · optional* — **The avalanche.** Your task calls a program. This one calls a service, and the service calls a database. Each of the three tries up to four times if it gets no answer.

1. The database is down. How many requests reach it because of a single task?
2. 50 tasks do this at the same time. How many requests is that?
3. The database has just restarted. What happens to it?
4. Suggest a rule for who may retry and who mustn't.
5. What does a random extra waiting time (jitter) help against, and what not?

**✏️ Exercise 8.2** · *Milestone 8 · optional* — **The memory.** Lena wants to know how much honey each hive has collected since 1 April: total of day d = total of day d − 1 + gain of day d.

1. Why does the order of the days suddenly matter?
2. You correct day 10. Which totals are wrong now?
3. Another way: save only the gains, and add them up when somebody asks. Which problem disappears?
4. With very expensive calculations, you can save a total at the end of each month. Today is 20 August, and you correct 10 May. What do you have to calculate again?
5. Name two steps in EEG processing that have such a memory.

## Extra hard

**🔥 Exercise 1.3** · *Milestone 1 · extra hard* — **There's always a beginning.** A graph has n tasks and no circle.

1. Show that there's at least one task that doesn't need any other.
2. Show with this that you can write all tasks in one row so that every arrow points to the right.
3. And the other way round: if there is such a row, why can't there be a circle?
4. How many arrows can the graph have at most?
5. Airflow finds circles by itself. But look at this: the task "clean" reads a table with corrections, and another task of the same graph writes this table. Nobody has drawn an arrow. What can happen, and why can't Airflow see it?

<details>
<summary>Hint</summary>

For 1, start at any task and walk against the arrows. What would happen if this walk never ended?

</details>

**🔥 Exercise 2.2** · *Milestones 2, 3, 5 · extra hard* — **The last straggler.** The rows arrive late over a bad radio link. The probability that a row needs longer than t hours is $e^{-t/2}$, independently for each of the 288 rows.

1. After how many hours has a single row arrived with a probability of 99 %?
2. After how many hours have *all* rows arrived with a probability of 99 %?
3. For n rows, this waiting time is approximately $2 \ln(100 n)$. Derive this. What does it mean for twice as many hives?
4. Lena wants her table at 6:00. How many rows are missing then on average? What does the guard with the limit of 275 say?
5. Suggest a solution in which she gets a table at 6:00 that's corrected later by itself. Which property of the loading do you need for this?
6. What doesn't the model with the exponential distribution know about real radio links?

<details>
<summary>Hint</summary>

All rows are there if no single one is missing. For a small x, (1 − x) to the power of n is about 1 − n·x.

</details>

**🔥 Exercise 3.3** · *Milestone 3 · extra hard* — **The frog in warm water.** A guard compares the number of rows with the average of the last 7 nights. It gives an alarm if today's number is less than 90 % of it.

1. One of the 12 scales breaks for good. Does the guard notice?
2. Now the rows decrease by 1 % every night, because a cable is rusting. Show that the ratio of today's number to the average is the same every night, and calculate it.
3. After how many nights is half of the data gone? How many alarms have there been?
4. From which daily loss on does this guard react at all? Estimate it without a computer.
5. Design two checks: one for sudden and one for slow changes. What does the second one need that the first doesn't?

<details>
<summary>Hint</summary>

The average of the last seven nights is almost the value from four nights ago.

</details>

**🔥 Exercise 5.4** · *Milestones 5, 7 · extra hard* — **Exactly one message.** After the loading, the pipeline should send exactly one message. It can do two things: *send*, and *write down* that it has sent. It can crash at any moment. Then it starts again, reads its notes, and continues.

1. First send, then write down: which crash leads to two messages?
2. First write down, then send: which crash leads to none?
3. Prove that no clever order and no additional notes can guarantee exactly one message.
4. Which of the two mistakes would you rather accept for an alarm, and which for a bank transfer?
5. How can the *receiver* solve the problem?
6. Why doesn't this problem exist when loading rows into a database, if the note "day 3 is loaded" is in the same database?

<details>
<summary>Hint</summary>

Compare two crashes: one a moment before the sending, and one a moment after it. What do the notes say in each case?

</details>

**🔥 Exercise 8.3** · *Milestones 5, 8 · extra hard* — **The newest wins.** Sometimes, a day comes again in a better version: version 1, version 2, and so on. The files arrive in any order, and some of them more than once.

1. Rule A: "what arrives last wins." Find an order of two files that ends with the wrong version.
2. Rule B: "the higher version wins." Write it as a function m(a, b), and show three properties: m(a, b) = m(b, a), m(a, m(b, c)) = m(m(a, b), c), and m(a, a) = a.
3. Show that because of these three properties, the final table depends only on *which* files have arrived, and not on how often and in which order.
4. Which of these operations have all three properties: maximum, sum, union of two sets, average of two numbers, appending to a list?
5. You want to calculate the sum of all gains, although files arrive several times and in any order. How do you manage that?

<details>
<summary>Hint</summary>

For 3, think of any long chain of calls. Which two changes to the chain are allowed without changing the result?

</details>

**🔥 Exercise 8.4** · *Milestones 1–8 · extra hard* — **Check the report.** Exactly one of these statements from an invented report is fine. The pipeline collects the water levels of 30 rivers every night. Find the good one, and explain for each of the others what's wrong.

> **A.** "The pipeline has been running for two weeks without a single alarm. So it's reliable."
>
> **B.** "Each task is repeated five times if it fails, including the check of the file format. This makes the pipeline robust."
>
> **C.** "We ran the same day twice. Afterwards, the table had the same number of rows. So the loading is idempotent."
>
> **D.** "We ran the days 3 to 7 again in the order 6, 3, 7, 4, 5, 3, and stopped one run in the middle. Afterwards, the sorted table had the same fingerprint as before. With an append instead of our loading, the same test fails."
>
> **E.** "Broken rows are removed automatically. In March, 11 % of the rows were cleaned up this way."
>
> **F.** "Each run fetches the data of the previous day, based on the clock of the computer. The backfill for five days ran without any error."
>
> **G.** "The limits of our guard adapt automatically to the last 7 nights. That's why there are no false alarms."
>
> **H.** "The run starts at exactly 0:00, because then the day is over and the data is complete."

1. Which statement is fine, and what makes it good?
2. What's wrong with the others?
3. For A: which experiment would you do tomorrow?
4. For F: what's really in the table after the backfill?

<details>
<summary>Hint</summary>

Ask for each sentence: how would this look if something were broken? Would it look any different?

</details>
