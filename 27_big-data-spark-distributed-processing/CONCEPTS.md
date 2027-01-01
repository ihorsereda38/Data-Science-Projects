# 27 — Concepts: When one computer isn't enough (Spark)

Companion to [the brief](27_big-data-spark-distributed-processing.md). Answers to the ✏️ exercises: [CONCEPTS_answers.md](CONCEPTS_answers.md).

## How to use this document

Read a section right before the milestone it belongs to, then go to your notebook. The study path in A1b shows the order.

Spark's commands look almost like those of pandas. That's treacherous, because something completely different happens behind them: many workers have to share the work, and every time they exchange something, it costs time. Whoever has this picture in mind can guess which line will be slow. You need the grouping and joining from project 05, and the pipeline ideas from [project 24](../24_etl-pipeline-airflow/CONCEPTS.md).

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
| 1 The limit of pandas | When is a table too large? | bytes per row, copies, types | 1 |
| 2 First query | How do eight people count together? | partial results, overhead | 2 |
| 3 Lazy evaluation | Why does nothing happen? | plan and action, reading a plan | 3 |
| 4 Shuffle | Why is carrying so expensive? | partitions, skew | 4 |
| 5 Join | How do two tables find each other? | shuffle join, broadcast join | 5 |
| 6 Cache | When is it worth remembering? | repeated work, break-even | 6 |
| 7 Machine learning | How does a model learn from pieces? | sums, pipelines, how many rows | 7 |
| 8 Parquet | How do you store it well? | columns, folders, file size | 8 |

## A1b. Study path (what to do, in which order)

| Step | Read | ✏️ core | ✏️ quick | Then do |
|---|---|---|---|---|
| 1 | §1 | 1.1 | – | **Milestone 1** |
| 2 | §2 | 2.1 | – | **Milestone 2** |
| 3 | §3 | 3.1 | – | **Milestone 3** |
| 4 | §4 | 4.1 | – | **Milestone 4** |
| 5 | §5 | 5.1 | – | **Milestone 5** |
| 6 | §6 | – | 6.1 | **Milestone 6** |
| 7 | §7 | 7.1 | – | **Milestone 7** |
| 8 | §8 | 8.1 | – | **Milestone 8**, then Part C |

## A2. Prerequisite check (3 min)

1. ✏️ A table has 1 million rows and 10 columns with numbers of 8 bytes. How many megabytes is that?
2. ✏️ What does a join do if a key occurs twice in the second table? (Project 05)
3. ✏️ 10 % of a program can't be shared. How many times faster can it get at most, even with 1,000 processors? (Project 16, Section 7.2)

## A3. Reading list (only if you want a second explanation)

| Topic | Source | Where |
|---|---|---|
| Spark from the beginning | Damji et al., *Learning Spark*, 2nd edition | chapters 1–4 and 7 |
| What the settings mean | Spark documentation (free online) | "Performance Tuning" in the SQL guide |
| The idea behind it | Dean & Ghemawat (2004), *MapReduce* | sections 1–3 |
| Storing by columns, and large batches | Kleppmann, *Designing Data-Intensive Applications* | chapters 3 and 10 |

---

# Part B — Concepts

**The example.** Once a year, people all over the country count the birds in their gardens. For each observation, they fill in a card: species (a number from 1 to 400), place, date, number of birds, minutes, and a comment. In twelve years, 80 million cards have come together. They're in boxes in a large hall. You have eight helpers and one question: how many birds of each species have been seen?

---

## 1. When is a table too large?

*prepares **Milestone 1***

### 1.1 The cards on your desk

**The question.** Why not simply load all the cards into pandas?

Because pandas wants to have the whole table on the desk at once, and the desk is your memory (RAM). So let's calculate how much space a card needs. A number usually takes 8 bytes. There are four of them: species, date, birds and minutes. A short text takes about 65 bytes in pandas, because a lot of administration comes with it. There are two of these. Together:

$$4 \cdot 8 + 2 \cdot 65 = 162 \text{ bytes}$$

Times 80 million, that's 13 gigabytes. A normal laptop has 16. So it might just fit? No! Because many steps make a *copy*. Whoever sorts a table has the old and the new one in memory for a moment. Whoever joins two of them needs even more. As a rule, you should have several times as much free memory as the table is large.

And what happens if it's full? First, the computer begins to move parts to the disk. Then everything becomes a hundred times slower. Or the system simply stops your program.

### 1.2 First tidy up the desk

Before you call eight helpers, think about whether you can manage on your own. Often, it's surprisingly easy:

- **Leave out columns.** Nobody needs the comments for the counting. 65 bytes less.
- **Use smaller types.** A species between 1 and 400 doesn't need 8 bytes. Two are enough.
- **Texts that repeat as categories.** There are only 11,000 places. So each name is stored once, and each card only gets its number.

That makes about 16 bytes per card instead of 162. So 1.3 gigabytes instead of 13, and everything fits on the desk again!

If that isn't enough either, you can read the cards box by box, and only keep the intermediate results. You already have the core idea of the next section there.

### 1.3 A larger desk or more people?

There are two ways to grow. You can buy a computer with more memory (**scale up**), or share the work among many computers (**scale out**). The first is simpler, because you don't have to change anything. But at some point, there's no larger computer any more. The second has no such limit. But now the helpers have to talk to each other, and this talking is what the rest of this document is about.

**In BCI:** one hour of EEG with 64 channels and 1,000 samples per second has 1.8 gigabytes as 8-byte numbers. 100 people are 184 gigabytes. But the amplifier itself only delivers 16 or 24 bits per value. So with 4-byte numbers, you halve it and lose practically nothing.

**🔒 Milestone 1 — your limit.** How many bytes does a row of your dataset need, and which column needs the most? At which number of rows does your computer give up, and how exactly does it show: slow, error, or silence? Can you predict this point from two or three smaller measurements? And an honest question: how far would you get with smaller types?

**A reviewer would ask:** "Did pandas fail, or did your way of loading it fail?"

**✏️ Exercise 1.1** · *Milestone 1 · core* — A table has 200 million rows with five number columns (8 bytes each) and a text column (60 bytes). (a) How many gigabytes is that? (b) Two of the number columns only contain values from 0 to 100 (1 byte is enough), and the text has only 50 different values (1 byte as a category). How large is the table now? (c) You measure the memory for 1, 2 and 4 million rows of another table: 0.25, 0.45 and 0.85 GB. Predict it for 200 million. (d) Your laptop has 32 GB, and the table has 20. It loads without any trouble, but the sorting breaks off. Why? (e) You only need the sum of one column. How do you get it with a laptop that has just 8 GB?

> ➡️ **Checkpoint: you now have everything for Milestone 1.** Optional practice for later: 1.2 (Part D).

---

## 2. How do eight people count together?

*prepares **Milestone 2***

### 2.1 Everyone counts their own box

**The question.** You want to know how many birds of each species have been seen. Eight helpers are standing in the hall. What do you tell them?

The worst idea: "Everybody bring their cards to me." Then seven people wait in a queue.

The good one: everyone takes a box, counts on their own, and writes a small list: species 1: 812 birds, species 2: 97 birds, and so on. This list has only 400 lines. Then the eight lists are added up. So instead of 80 million cards, only $8 \cdot 400 = 3{,}200$ lines travel through the hall.

That's the whole idea of distributed computing. It even has a name: **map** (everybody does the same thing with their own box) and **reduce** (the partial results are combined). In Spark, a box is called a **partition**, and a helper an **executor core**.

### 2.2 What can be put together?

It works because a sum of sums is the sum again. Does this hold for everything?

- **Sum, number, largest value:** yes. The largest of the eight largest values is the largest of all.
- **Mean:** not directly! One box has 3 cards with 10 birds on average, and another one has 1 card with 50 birds. The mean of the two means is 30. But the truth is $(3 \cdot 10 + 1 \cdot 50)/4 = 20$. The way out: everybody reports the *sum* and the *number*. You divide at the end.
- **Median:** no. You can't calculate the median of everything from eight medians. For this, the cards have to travel, or you accept an approximate value.

So before each big calculation, ask: can it be put together from small partial results? If yes, it will be fast.

### 2.3 Why is Spark slower for small tables?

If you try it out with 1,000 rows, pandas is finished long before Spark has even begun. That's normal. Spark first has to make a plan, wake up the helpers, hand out the boxes and collect the lists. For a handful of cards, that's ridiculous. For 80 million, it doesn't matter any more.

So a fair comparison needs the size. "Spark is faster than pandas" is as wrong as "a lorry is faster than a bicycle".

**In BCI:** here, a box is usually a person. For a grand average, you calculate the average curve for each person, and then the average of these. That's the "mean of the means", which was wrong above! But here, you want it that way: each person should count the same, no matter how many trials they had. (Project 13, Section 6.) So the same calculation can be wrong or right. It depends on the question.

**🔒 Milestone 2 — your first query.** Which partial results does each helper deliver in your query? If you compare with pandas: do both calculate the same thing, on the same data? If pandas only gets a sample, how do you compare the times fairly? What's included in your measured time: starting Spark, reading the file, or only the calculation?

**A reviewer would ask:** "From which size on is Spark worth it on your computer? How do you know?"

**✏️ Exercise 2.1** · *Milestone 2 · core* — Three helpers report for one species: 4 cards with 20 birds in total, 1 card with 30 birds, 5 cards with 10 birds. (a) How many birds per card is that on average? (b) What's the mean of the three means, and why is it different? (c) You want to know the largest number of birds on a single card. What does each helper report? (d) You want to know from how many *different* places there are cards. Why isn't it enough if everybody reports their number? What do they have to report instead? (e) Which of these can be put together from small partial results: the smallest value, the share of cards with more than 10 birds, the median?

> ➡️ **Checkpoint: you now have everything for Milestone 2.** Optional practice for later: 2.2 and 🔥 2.3 (Part D).

---

## 3. Why does nothing happen?

*prepares **Milestone 3***

### 3.1 First the plan, then the work

**The question.** You write in Spark: read the table, filter, group, add up. Each line is finished in a hundredth of a second. How can Spark be so fast?

It hasn't done anything yet! It has only *written down* what you want. That's called **lazy evaluation**. There are two kinds of commands:

- **Transformations** (filter, select, group, join): "one more line on the plan."
- **Actions** (count, show, collect, write): "now I want to see a result!" Only then do all the helpers start running.

### 3.2 What's the laziness good for?

A good boss listens to the whole task before sending people off. Suppose that you say: "Sort all the cards. Then give me only those from 2026. And I only need the species and the number of birds." A hasty helper would begin to sort 80 million cards. A lazy one hears the end first, and then does this:

1. Only open the boxes from 2026. That's a twelfth.
2. Only read the two columns that are needed, 16 bytes instead of 162.
3. Sort only this small rest.

So instead of 13 gigabytes, only 0.1 have to be read. That's 120 times less, and you didn't have to do anything for it. The filter has moved to the front by itself. This is called **pushdown**.

### 3.3 Reading a plan

With `explain()`, Spark shows you its plan. At first, it looks scary. But it's enough to know five words. And you read it *from the bottom to the top*, because the reading is at the bottom:

| Word in the plan | Meaning |
|---|---|
| FileScan | reads the file (look: which columns, which filters?) |
| Filter, Project | selects rows, selects columns |
| HashAggregate | counts or adds up in groups |
| Exchange | **everything is carried across the hall** |
| BroadcastExchange | a small list is copied for everybody |

If you see HashAggregate *twice* with an Exchange in between, you'll recognize it from Section 2: first everybody counts on their own, then the small lists travel, and then they're added up.

The word to look for is **Exchange**. That's where the time goes.

### 3.4 Three traps

- **You measure nothing.** "My filter only takes 0.02 seconds" is the time for writing one line on the plan.
- **Errors come late.** A wrong calculation in line 3 may only crash in line 20, where the action is. So look for the mistake further up.
- **Everything again.** If you do two actions, Spark works through the whole plan twice, including the reading. It doesn't remember anything on its own. (That's the topic of Section 6.)

**In BCI:** MNE can be lazy, too. If you open a recording without `preload`, it only reads the description. The samples are only fetched when you need them. So you can look at 100 recordings with 2 gigabytes each, without having 200 gigabytes of memory.

**🔒 Milestone 3 — your plan.** Before you look: what order of steps do you expect in the plan? Where does your filter appear, and did it move? How many times do you see Exchange, and which of your lines caused each one? How do you show that nothing has been calculated before the action? (Think of what you could measure.)

**A reviewer would ask:** "Which line of your plan costs the most time, and why this one?"

**✏️ Exercise 3.1** · *Milestone 3 · core* — A program does the following: read the table, filter for 2026, join with the list of species, group by species and add up, show the first ten rows, save everything as a file. (a) Which steps start some work? (b) How often is the table read? (c) Somebody writes the filter *after* the join. Does this make the program slower? (d) "I've measured every line. The grouping takes 0.03 seconds, and the saving takes 40. So saving is the problem." What's wrong? (e) In the plan, you see from the bottom to the top: FileScan, HashAggregate, Exchange, HashAggregate. Describe in the picture of the hall what happens.

> ➡️ **Checkpoint: you now have everything for Milestone 3.** Optional practice for later: 3.2 (Part D).

---

## 4. Why is carrying so expensive?

*prepares **Milestone 4***

### 4.1 When the cards have to travel

**The question.** You want to know the *median* of the birds for each species. Now lists aren't enough. What do you do?

All the cards of one species have to come to the same table. So you agree on a rule: species 1, 9, 17 … go to table 1, species 2, 10, 18 … to table 2, and so on. In the computer, this is a **hash function**: it turns each key into a number of a table. Then all the helpers run through the hall with their arms full of cards. That's called a **shuffle**.

Why is it so expensive? Because almost everything has to travel, and each way costs something: pack, write to disk, send over the network, unpack. Very roughly, a computer reads 10 gigabytes per second from its memory, 1 from its disk, and 0.1 to 1 over the network. So our 13 gigabytes can take up to two minutes, just for the carrying.

Which commands cause a shuffle? All those in which rows from different boxes have to come together: grouping, joining, sorting, removing duplicates. Filtering and calculating within a row don't.

### 4.2 How many boxes?

- **Too few:** with 8 helpers and 3 boxes, five people stand around. And a huge box doesn't fit on any table.
- **Too many:** with 100,000 tiny boxes, everybody only runs back and forth.

A good size is 100 to 200 megabytes per box. So for 13 gigabytes, about 100 boxes. And there should be a few times more boxes than helpers. Then whoever is finished early simply takes the next one.

After a shuffle, Spark makes 200 boxes by default, no matter how large your data is. For a small table on a laptop, that's far too many. But newer versions look at the real sizes while running, and merge small boxes by themselves (**adaptive execution**). So the number in your plan and the number in reality may be different!

### 4.3 The sparrow table

Now the nastiest problem. 30 % of all cards are sparrows. All the sparrows have to go to the *same* table:

![Bar chart of the share of cards for eight helpers. Helper 1 has the sparrows and gets 38.6 percent of all cards. The other seven get 8.8 percent each. A dashed line at 12.5 percent shows an even share.](img/skew.svg)

Seven helpers are finished after a short time and drink coffee. One is sorting sparrows until the evening. The whole thing takes as long as the slowest one: 3.1 times as long as with an even share. So you have 8 helpers, but the work is only 2.6 times faster than with one.

That's called **skew**. You recognize it in the Spark UI: 199 tasks take 2 seconds, and one takes 3 minutes. More helpers don't help against it at all. What does help is to split the sparrows or to do without the shuffle.

💡 For simple counting, skew is harmless. Everybody first counts the sparrows in their own box, so only *one line* about sparrows per helper travels. It hurts when the cards themselves have to travel, as with a median or a join.

**In BCI:** if you share the work by person, and one person has a recording of 3 hours instead of 20 minutes, then everybody waits for this one at the end.

**🔒 Milestone 4 — your shuffle.** How many boxes does your table have after reading, and how many after grouping? Is that what you expected? In the Spark UI: how much has been moved (shuffle read and write), and how long did the fastest and the slowest task take? Is there a key in your data that plays the sparrow?

**A reviewer would ask:** "You have 8 cores. Why isn't it 8 times faster?"

**✏️ Exercise 4.1** · *Milestone 4 · core* — (a) A table has 25.6 GB. How many boxes of 128 MB is that? (b) 8 helpers, 10 equal boxes, each takes a minute. How long does it take altogether? And with 100 boxes that take 6 seconds each? (c) Your data has 12 different months. You group by month, and Spark makes 200 boxes. How many of them are empty, and how many helpers have something to do at most? (d) One key has 40 % of all rows, and there are 20 helpers. How many times faster than with one helper can it get at most, if everything of this key has to go to one table? (e) Which of these steps cause a shuffle: filter, group, calculate a new column, sort, remove duplicates?

> ➡️ **Checkpoint: you now have everything for Milestone 4.** Optional practice for later: 💻 4.2, 🔥 4.3 and 🔥 4.4 (Part D).

---

## 5. How do two tables find each other?

*prepares **Milestone 5***

### 5.1 Two ways through the hall

**The question.** The cards only contain the number of the species. The names are on a second list with 400 lines. How does each card get its name?

![Two drawings. On the left, a shuffle: cards travel from each of three boxes to each of three new boxes. On the right, a broadcast: a small list of species is copied to each of three boxes, and the cards stay where they are.](img/join.svg)

**The long way (shuffle join):** all the cards are sorted by species onto the tables, and so are the 400 lines. Then the matching ones lie next to each other. It always works, even with two huge tables. But 13 gigabytes travel through the hall.

**The short way (broadcast join):** you copy the small list eight times, and give one copy to every helper. Then everyone can look up the names themselves. The cards don't move at all. If the list has 20 kilobytes, only 160 kilobytes travel.

### 5.2 When is which one better?

Let A be the size of the large table, B that of the small one, and p the number of helpers. With the long way, both tables travel. With the short one, the small table travels p times:

$$\text{shuffle: } A + B \qquad \text{broadcast: } p \cdot B$$

With 8 helpers and 13 gigabytes, the copies would be worth it up to a list of almost 2 gigabytes. But with 200 helpers, only up to 65 megabytes. And there's a second condition: each helper needs enough space on the table for the whole copy. If the list doesn't fit into the memory, the program crashes.

### 5.3 Spark decides by itself

If Spark knows that one table is smaller than 10 megabytes, it chooses the broadcast on its own. That's nice in everyday life. But it's a trap for your experiment! If you compare "default" with "broadcast", you may measure the *same thing* twice, and wonder why there's no difference. Look into the plan: does it say BroadcastHashJoin or SortMergeJoin? The limit is a setting (`spark.sql.autoBroadcastJoinThreshold`), and with −1, you switch the automatic choice off.

### 5.4 Count before and after

What you know from project 05 is twice as dangerous here, because you can't see 80 million rows with your eyes:

- If a species appears *twice* in the list, all its cards are doubled.
- If a species is *missing* in the list, all its cards disappear (with an inner join).

So count the rows before and after. This balance from project 24, Section 4.2, costs one line.

**In BCI:** the large table contains the samples or features of all people, and the small one age, sex and medication. That's the perfect case for a broadcast.

**🔒 Milestone 5 — your join.** How large are your two tables really? Which way does Spark choose by itself, and what in the plan tells you this? How do you make sure that the two measurements differ only in this one thing? How often do you measure, and what do you do with the first run? How many rows are there before and after?

**A reviewer would ask:** "Are you sure that your slow version really was a shuffle join?"

**✏️ Exercise 5.1** · *Milestone 5 · core* — A table has 40 GB, and there are 20 helpers. (a) The second table has 100 MB. How much travels with a shuffle join, and how much with a broadcast join? (b) And if the second table has 5 GB? (c) Up to which size is a broadcast worth it, if you only look at the amount that travels? (d) Each helper has 2 GB of free memory. What does this change? (e) "My default join was just as fast as the broadcast join. So the topic is overrated." What do you suspect, and where do you look?

> ➡️ **Checkpoint: you now have everything for Milestone 5.** Optional practice for later: 5.2 (Part D).

---

## 6. When is it worth remembering?

*prepares **Milestone 6***

### 6.1 Five questions, five times the same work

**The question.** The cards have been cleaned, and now you have five questions about them. Why does each answer take just as long as the first?

Because Spark doesn't remember anything. For each action, it works through the plan from the very beginning: read, clean, calculate. And the next time, it does so again.

With `cache()`, you say: "Leave the cleaned cards on the tables." Let's calculate. Reading and cleaning takes 60 seconds, putting aside another 10, and each question 4 seconds:

| Questions | Without cache | With cache |
|---|---|---|
| 1 | 64 s | 74 s |
| 2 | 128 s | 78 s |
| 5 | 320 s | 90 s |

So for a single question, it does harm. From the second one on, it's worth it.

### 6.2 What does it cost?

The tables aren't endless. What's lying there takes up space that's missing elsewhere. If it gets too tight, Spark puts parts on the disk or throws them away, and then has to calculate them again. So whoever caches *everything* makes the program slower, not faster.

Three questions help with the decision:

1. Is the result needed *more than once*?
2. Was it *expensive* to calculate?
3. Is it *small* enough?

The best place in the plan is right after the expensive part, and right before the plan splits into several questions. And when you no longer need it, clear the tables again (`unpersist()`).

### 6.3 Measuring correctly

`cache()` is lazy as well! It only puts a note on the plan. The cards are only put aside during the first action. So the first question is even *slower* than without the cache, and only the second one shows the effect. Whoever measures only the first one comes to the wrong conclusion.

And there's a second trap: your operating system also remembers files that it has just read. So the second run is often faster even *without* a cache. So compare the second run with the second run.

**In BCI:** filtering and ICA take minutes, and trying out a classifier takes seconds. So save the cleaned trials, and then play with the classifiers. That's the same idea, only on the disk.

**🔒 Milestone 6 — your cache.** Which intermediate result is used several times in your program? What does it cost to calculate it, and how large is it? After how many uses is the cache worth it, according to your own numbers? How do you separate the first run from the following ones in your measurement? Where in the plan do you see that the cache is really used?

**A reviewer would ask:** "How do you know that it was your cache, and not that of the operating system?"

**✏️ Exercise 6.1** · *Milestone 6 · quick* — Reading and cleaning takes 90 seconds, putting aside 20, and each question 5. (a) Calculate the time for 1, 2 and 6 questions, with and without a cache. (b) The plan is: read, clean (expensive), then three different filters with one question each. Where do you put the cache? (c) The cleaned table has 13 GB, and there are 10 GB of memory. What happens? (d) You measure 95 seconds for the first question and 40 for the second one, *without* any cache. How can that be?

> ➡️ **Checkpoint: you now have everything for Milestone 6.** Optional practice for later: 6.2 (Part D).

---

## 7. How does a model learn from pieces?

*prepares **Milestone 7***

### 7.1 Learning is adding up

**The question.** A model is supposed to learn from 80 million cards. But no helper sees more than an eighth of them. How does that work?

Remember gradient descent from project 06, Section 3. The gradient is a *sum over all the rows*: each row says in which direction the coefficients should move. And sums can be shared, as we know from Section 2! So each helper calculates the gradient for their own box. That gives a small list with one number per coefficient. The eight lists are added up, and the boss takes one step. Then everyone gets the new coefficients, and the next round begins.

So the cards never travel. Only the small lists do. With 10 features, that's 11 numbers per helper and round. And the result is *exactly the same* as on one huge computer.

With decision trees, it's similar. To find the best question, you don't need the rows themselves. You need to know how many good and bad cases lie to the left and to the right of each limit. Everybody can count that for themselves, and counts can be added.

### 7.2 What's different from scikit-learn?

The idea is the same: a pipeline of steps, with `fit` and `transform`. Two things are unusual at first:

- **All features in one column.** Spark wants to have them packed into a single list per row (a vector). There's a step for this, the `VectorAssembler`.
- **Two kinds of steps.** An *estimator* still has to learn something (for example, the mean for scaling). Its `fit` gives a *transformer*, which only applies it. It's the same as in scikit-learn, but with two separate objects.

The old rules stay the same. Everything that learns may only see the training part, otherwise there's a leak. That's why the whole pipeline is fitted only on the training data.

### 7.3 A split that moves

In pandas, you split once, and that's it. In Spark, the split is only a line on the plan, and it's calculated again for each action. If the boxes are arranged differently the next time, other rows end up in the training part, *even with the same seed*! I've tried it: the same table, the same seed, but another number of boxes, and the split was different. So a row can be in the training part once, and in the test part the next time.

The remedy: save the split or cache it. Or decide by a fixed property of the row, for example its ID. And think about project 09 and project 14: does a random split make sense at all, or should you split by time, person or place?

### 7.4 Does it need all the cards?

Now an uncomfortable question. A linear model with 10 features has 11 numbers to learn. Does it really need 80 million rows for that?

The uncertainty of the coefficients falls with $1/\sqrt{n}$. From 1 million to 80 million rows, it becomes 9 times smaller. But with 1 million, it was already tiny. What's left is the mistake that the model makes because the world isn't a straight line, and *more rows don't change that at all*. So draw a learning curve (project 09, Section 8). If it's already flat with 1 %, then take a better model instead of more data.

Much data is worth it for models with many free parameters, and for rare things: if a species only appears on every millionth card, you need all 80 cards of it.

**In BCI:** "gradients can be added up" is also the basis of federated learning. Hospitals don't send any brain data, only their lists. You'll build this in project 48.

**🔒 Milestone 7 — your model.** How do you split, and how do you make sure that the split stays the same? Which steps of your pipeline learn something? With which baseline do you compare? What does your learning curve look like for 1 %, 10 % and 100 % of the rows, and was the full table worth it? What did you find better in scikit-learn, and what in Spark?

**A reviewer would ask:** "Would the same model on a sample of 100,000 rows have been worse?"

**✏️ Exercise 7.1** · *Milestone 7 · core* — (a) Two helpers calculate the sum of the gradients for one coefficient: 12 from 30 rows, and −4 from 10 rows. What's the average gradient over all rows? (b) A linear model has 10 features and runs for 100 rounds with 8 helpers. How many numbers are sent to the boss in total? Compare this with 80 million rows of 11 numbers. (c) Somebody scales all the features first and then splits into training and test data. What's the problem? (d) The uncertainty of a coefficient is 0.02 with 1 million rows. What is it with 4 million, and what with 100 million? (e) With 1 % of the data, the error is 10.9, with 10 % it's 10.8, and with 100 % it's 10.8. What do you do next?

> ➡️ **Checkpoint: you now have everything for Milestone 7.** Optional practice for later: 💻 7.2 and 🔥 7.3 (Part D).

---

## 8. How do you store it well?

*prepares **Milestone 8***

### 8.1 By rows or by columns?

**The question.** Next year, somebody wants to know again how many birds of each species there are. They need two of the six columns. How do you store the cards so that they don't have to read everything?

![Two grids with six columns and five rows. Row by row, all fields have to be read, although only species and birds are needed. Column by column, only the columns species and birds are read.](img/columns.svg)

A CSV file stores one row after the other. To get to the number of birds, you have to read past the place, the date and the comment. So you always read everything.

**Parquet** stores the columns one after the other (more precisely: in blocks of rows, and column by column within each block). This has three advantages:

- **Read only what you need.** Two of six columns. And the comments, the longest column, stay untouched.
- **It gets small.** Similar things stand next to each other: 2026, 2026, 2026, … You can write this as "2026, a million times".
- **Skip.** For each block, the smallest and the largest value are noted. If you look for 2026 and a block goes from 2015 to 2017, it isn't even opened.

And it remembers the types. In a CSV file, everything is text, and each time you have to guess what was a number.

### 8.2 Folders

You can also divide the table into folders, one for each year: `year=2025`, `year=2026`. Whoever asks for 2026 only opens this one folder. That's called **partitioning** the output. (Unfortunately, it's the same word as for the boxes in Section 4, but it means something else.)

Together: two of six columns, and one of twelve years. So only a small part has to be read.

### 8.3 The wrong folder

Which column do you choose for the folders? It should fulfil three conditions:

- **It's often used in filters.** Folders by weekday are useless if nobody ever asks for the weekday.
- **It has few values,** about 10 to 1,000.
- **The folders are about the same size,** and not tiny.

What happens if you get it wrong? Suppose that you take the year *and* the place: 12 · 11,000 = 132,000 folders with 600 cards each. Opening a file costs about a hundredth of a second, no matter how small it is. So just opening all of them takes 22 minutes! This is known as the **small files problem**. As a rule of thumb, a file should have at least 100 megabytes.

**In BCI:** long recordings are stored in blocks as well (HDF5 or Zarr). And again the question is: how will they be read? If you always want all the channels for a few seconds, make blocks along the time. If you want one channel for the whole night, make blocks per channel. The wrong choice makes reading a hundred times slower.

**🔒 Milestone 8 — your output.** Which questions will be asked about your result most often? Which column do you choose for the folders, how many folders does this give, and how large is a file? Which alternative did you reject, and why? How do you show that the choice pays off: what does the plan say when you filter by this column?

**A reviewer would ask:** "What would happen if you chose the ID as the key?"

**✏️ Exercise 8.1** · *Milestone 8 · core* — A table has 12 GB, 12 columns of about the same size, and 10 years. A query needs 3 columns and one year. (a) How many gigabytes does it have to read from a CSV file, from Parquet, and from Parquet with one folder per year? (b) Which of these would be good folders for the bird cards: year (12 values), place (11,000), number of the card (80 million), species (400), weekday (7)? Give a reason for each. (c) Spark has 200 boxes, and each of them writes its part into every one of the 12 year folders. How many files are there, and what could you do about it? (d) A column with the year is sorted. How many pairs of "value, how often" are enough for 80 million cards?

> ➡️ **Checkpoint: you now have everything for Milestone 8.** Do it, then Part C. Optional practice for later: 8.2 and 🔥 8.3 (Part D).

💡 *For the set-up:* Spark needs Java. On Windows, it's easiest in WSL2, which you already have from project 24. Install PySpark into an environment of its own, because it doesn't support the newest pandas versions yet. While your program is running, you'll find the Spark UI in the browser at `localhost:4040`. And what you build here runs on a single computer: your processor cores play the helpers.

---

# Part C — Readiness self-test

Answer in your own words, without this document. There are no answers here: if you can't answer one, read the section again.

1. Why isn't 16 GB of memory enough for a table of 13 GB? (§1)
2. Name three ways to make a table smaller without losing anything important. (§1)
3. Why can a sum be shared, but a median can't? (§2)
4. What's the difference between a transformation and an action? (§3)
5. What does the word Exchange mean in a plan? (§3)
6. Which commands cause a shuffle, and why is it expensive? (§4)
7. What is skew, and why don't more helpers help? (§4)
8. When is a broadcast join possible, and why is it faster? (§5)
9. Why is the first action after `cache()` not faster? (§6)
10. Why does a model trained on eight computers have the same coefficients as on one? (§7)
11. Why can a random split change between two actions? (§7)
12. What makes a good key for the folders? (§8)

---

# Part D — More practice (optional)

No milestone needs this part, and it doesn't count in the evaluation. It's for the days when you want to go deeper, or when you want to know whether you have really understood something.

- **When?** Best a few days after the milestone. Then you have to remember the idea instead of copying it from the page you have just read.
- **Which?** Pick what interests you. The number shows the section with the theory, the tag shows the milestone.
- **How long?** ✏️ on paper: 5 to 20 minutes. 💻 a small simulation with invented data: 20 to 40 minutes. 🔥 extra hard: it needs several ideas at once, so plan up to an hour.
- **Stuck?** Every 🔥 exercise has a hidden hint. All answers are in the last part of [CONCEPTS_answers.md](CONCEPTS_answers.md).

## Optional exercises

**✏️ Exercise 1.2** · *Milestone 1 · optional* — **Do you need helpers at all?** You have a table with 30 GB as a CSV file and a laptop with 16 GB. For each question, decide between *pandas with fewer columns*, *reading piece by piece*, and *Spark*, and explain why.

1. The sum of one column.
2. The number of rows per month.
3. The exact median of one column (8 bytes, 200 million rows).
4. A join with another table of the same size.
5. The same question every night for the next three years, with a table that doubles every year.

**✏️ Exercise 2.2** · *Milestone 2 · optional* — **The lorry and the bicycle.** For n million rows, pandas needs 0.1 · n seconds. Spark needs 6 seconds for the start, and then 0.3 · n/8 seconds with 8 cores. (Per core, it's slower than pandas.)

1. From how many rows on is Spark faster?
2. How many times faster is Spark for very large tables at most?
3. Why is it 8 cores but not 8 times faster?
4. Pandas only works up to 50 million rows on this computer. Draw both lines. In which region does each of the two win?

**✏️ Exercise 3.2** · *Milestone 3 · optional* — **The hasty boss.** The bird cards have 162 bytes and 80 million rows. The question is: how many birds of species 7 (2 % of the cards) were seen in 2026 (a twelfth)? It needs the columns species, year and birds, with 8 bytes each.

1. How many gigabytes does a plan read that reads everything and then filters?
2. And if only the three columns are read?
3. And if there's a folder for each year as well?
4. How many rows are left after both filters, and how large is this rest?
5. Somebody sorts all the cards first, and only filters then. Does Spark do that? Why can it change the order here? Name a case in which it can't.

**💻 Exercise 4.2** · *Milestone 4 · optional* — **The unlucky tables.** The frequencies of the 400 species follow the rule 1, 1/2, 1/3, 1/4, … (divided by their sum). Each species is assigned to one of p tables by chance.

1. What share of the cards does the most frequent species have?
2. Simulate 1,000 assignments for 8 tables. How large is the largest table on average, compared with an even share?
3. Repeat this for 32 and 100 tables. How many times faster is it compared with a single table?
4. Why does the speed stop rising? What's the upper limit?

**✏️ Exercise 5.2** · *Milestone 5 · optional* — **The lost cards.** The cards have 80,000,000 rows, and the list of species has 401 lines. After an inner join, there are 80,900,000 rows.

1. What can make this number too large, and what can make it too small?
2. You find out that the blackbird is in the list twice (2,000,000 cards), and that one species is missing. How many cards has the missing species?
3. Why is it dangerous if only the total number of rows is checked?
4. Which two checks of the small list *before* the join would have found both mistakes?

**✏️ Exercise 6.2** · *Milestone 6 · optional* — **Where to put it?** A plan consists of: R read (40 s), C clean (60 s), J join (30 s). After this, it splits into three branches. Branch 1 and 2 need J. Branch 3 only needs C. Each branch has one question of 5 seconds. Putting aside costs 10 seconds each time.

1. How long does it all take without a cache?
2. And with a cache after C?
3. And with a cache after J? (Branch 3 then doesn't profit from it, and calculates R and C again.)
4. And with both? (J is then calculated from the cached C.)
5. The result of C is 12 GB, and that of J is 3 GB. There are 8 GB of memory. What do you choose?

**💻 Exercise 7.2** · *Milestone 7 · optional* — **How many rows are enough?** Create data with five features and a linear relationship, plus noise with the spread 10.

1. Train a linear regression with 20, 100, 1,000, 10,000 and 100,000 rows. Each time, measure the error (RMSE) on a large test set.
2. From where on does nothing change any more? What's the value at which it stops?
3. Now add a curved part that your straight-line model can't represent, for example 4 · (x² − 1) for the first feature. What happens to the limit?
4. What does this tell you about the sentence "we have a lot of data, so the model is good"?

**✏️ Exercise 8.2** · *Milestone 8 · optional* — **Skip what can't match.** A table consists of 100 blocks with 1 million rows each. For each block, the smallest and the largest date are noted. The data covers 365 days evenly.

1. The table is sorted by date. How many blocks have to be read for one day?
2. The rows are in random order. How many blocks have to be read now?
3. You sort by species instead. What does this do to questions about a day, and what to questions about a species?
4. Why does sorting also make the file smaller?
5. What does the sorting cost, and when is it worth it?

## Extra hard

**🔥 Exercise 2.3** · *Milestone 2 · extra hard* — **The spread from pieces.** Each helper reports three numbers: how many values n, the mean m, and the sum of the squared distances from the mean, Q.

1. Two boxes: (2, 4, 6) and (10, 12). Calculate n, m and Q for each, and for all five values together.
2. Show that in general, $Q = Q_a + Q_b + \frac{n_a n_b}{n_a + n_b} (m_a - m_b)^2$.
3. Check the formula with the numbers from (1).
4. What does the third term mean in words?
5. Somebody suggests reporting the sum of the values and the sum of the squares instead. It's simpler and correct on paper. What goes wrong on the computer with values around one billion?

<details>
<summary>Hint</summary>

For 2, write each distance from the total mean as the distance from the mean of the box, plus the distance between the two means.

</details>

**🔥 Exercise 4.3** · *Milestones 4, 5 · extra hard* — **Salt for the sparrows.** 30 % of the 80 million cards are sparrows, and the other 399 species share the rest evenly. There are 8 tables. The cards have to be joined with a second large table, so a shuffle is necessary.

1. What share does the table with the sparrows get?
2. Trick: each sparrow card gets a random number from 1 to 8 and is treated like the key "sparrow-1" to "sparrow-8". Assume that the 8 parts end up on 8 different tables. What share does each table get now?
3. What has to happen in the second table so that the join is still right?
4. The second table has 1 million rows about sparrows. How many rows do you have to carry in addition? Is it worth it?
5. Why don't you need this trick if you only want to count the cards?

<details>
<summary>Hint</summary>

Every sparrow card must meet every sparrow row of the other table, no matter which number it got.

</details>

**🔥 Exercise 4.4** · *Milestone 4 · extra hard* — **Too many helpers.** The work takes W seconds for one helper. With p helpers, it takes $T(p) = W/p + c p$ seconds, because each additional helper costs c seconds for the coordination.

1. Explain both terms in the picture of the hall.
2. Find the best number of helpers, and show that the shortest time is $2 \sqrt{W c}$.
3. Calculate for W = 3,600 and c = 4: the best number, the time, and the times for 8 and 100 helpers.
4. The data becomes four times as large. What's the best number now, and how does the shortest time change?
5. Each helper costs 1 euro per hour. What's the cheapest number of helpers, and what does this say about "the fastest is the best"?

<details>
<summary>Hint</summary>

Take the derivative with respect to p. For 5, the costs are p times T(p).

</details>

**🔥 Exercise 7.3** · *Milestone 7 · extra hard* — **One pass is enough.** The solution of the linear regression is $w = (X^T X)^{-1} X^T y$.

1. The rows of X are distributed over 8 boxes $X_1, \dots, X_8$. Show that $X^T X = X_1^T X_1 + \dots + X_8^T X_8$.
2. How many numbers does each helper have to send with d features? Does it depend on the number of rows?
3. So with one single pass through the data, you get the exact solution. For which number of features does this stop being practical? (Think of the memory for d = 1,000,000.)
4. Why isn't there such a trick for the logistic regression? How many passes does it need? (Project 06, Section 3)
5. Ridge regression (project 12, Section 3) should be calculated for 50 values of α. How many passes through the data do you need?

<details>
<summary>Hint</summary>

Write one entry of the matrix as a sum over all rows. For 5, ask at which point α enters the calculation.

</details>

**🔥 Exercise 8.3** · *Milestones 1–8 · extra hard* — **Check the report.** Exactly one of these statements from an invented report about 500 million parcels is fine. Find it, and explain for each of the others what's wrong.

> **A.** "Spark is 40 times faster than pandas: our aggregation took 0.05 seconds in Spark and 2 seconds in pandas."
>
> **B.** "The average weight per city was calculated in each partition. Then we took the average of these averages."
>
> **C.** "We cached all 14 intermediate tables. The program got slower. So caching doesn't work with our version."
>
> **D.** "One of the 200 tasks takes 9 minutes, and all the others take less than 10 seconds. So we've doubled the number of computers."
>
> **E.** "With the automatic choice switched off, the join with the list of 3,000 post codes took 210 seconds (median of 5 runs, without the first). With a broadcast, it took 31. The plans show SortMergeJoin and BroadcastHashJoin, and the number of rows is the same in both cases and before the join."
>
> **F.** "For the best performance, we've partitioned the output by parcel number."
>
> **G.** "We've fetched the full table with `toPandas()` to train our model, because scikit-learn is easier to use."
>
> **H.** "We trained on 500 million rows instead of 1 million. The error fell from 4.31 to 4.30. This shows how important big data is."

1. Which statement is fine, and what makes it good?
2. What's wrong with the others?
3. For A: how would you measure it correctly?
4. For D: what would you look at first, and what would you try?

<details>
<summary>Hint</summary>

For each sentence, ask: what really happened in the hall at that moment, and what had only been written on the plan?

</details>
