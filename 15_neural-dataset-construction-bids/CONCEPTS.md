# 15 — Concepts: An archive of bells (from loose files to a dataset)

Companion to [the brief](15_neural-dataset-construction-bids.md). Answers to the ✏️ exercises: [CONCEPTS_answers.md](CONCEPTS_answers.md).

## How to use this document

Read a section right before the milestone it belongs to, then go to your notebook. The study path in A1b shows the order.

This project has little mathematics and a lot of care. The question behind everything is: *could somebody else use this in five years, without asking you?* You need [project 03](../03_data-cleaning-messy-retail-sales/CONCEPTS.md) (missing values, cleaning logs), [B02, Section 7](../B02_neuroscience-eeg-mne-basics/CONCEPTS.md) (rejecting bad trials) and [project 13, Section 6](../13_hypothesis-testing-ab-and-neural-data/CONCEPTS.md) (what counts as one observation).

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
| 1 Permission | May you, and what may you pass on? | terms, licences, consent | 1 |
| 2 Collector | How do you ask a server politely? | pages, backoff, checkpoint | 2 |
| 3 Catalogue | What does a list tell you? | long tails, gaps, criteria | 3 |
| 4 BIDS | Why does every file get a long name? | names, sidecars, inheritance | 4 |
| 5 Conversion | What's in the envelope? | header, de-identification | 5 |
| 6 Quality | How do you find a bad channel blindly? | robust spread, hum, flags | 6 |
| 7 Pipeline | Will it be the same tomorrow? | counts, checks, hashes | 7 |
| 8 Card | Who uses it in five years? | dataset card, small samples | 8 |

## A1b. Study path (what to do, in which order)

| Step | Read | ✏️ core | ✏️ quick | Then do |
|---|---|---|---|---|
| 1 | §1 | 1.1 | – | **Milestone 1** |
| 2 | §2 | 2.1 | 2.2 | **Milestone 2** |
| 3 | §3 | 3.1 | – | **Milestone 3** |
| 4 | §4 | 4.1 | – | **Milestone 4** |
| 5 | §5 | 5.1 | – | **Milestone 5** |
| 6 | §6 | 6.1 | 6.2 | **Milestone 6** |
| 7 | §7 | 7.1 | – | **Milestone 7** |
| 8 | §8 | 8.1 | – | **Milestone 8**, then Part C |

## A2. Prerequisite check (3 min)

1. ✏️ Eight channels have these spreads: 12, 14, 11, 13, 15, 12, 13 and 95. What are the mean and the median? Which one describes a typical channel?
2. ✏️ A request fails in 10 % of the cases, independently each time. How likely is it that three tries in a row fail?
3. ✏️ You have 10 people with 14 recordings each. How many observations do you have if the question is about people?

## A3. Reading list (only if you want a second explanation)

| Topic | Source | Where |
|---|---|---|
| The standard | The BIDS specification (bids-specification.readthedocs.io) | "Common principles" and the page on EEG |
| The idea of the standard | Pernet et al. (2019), *Scientific Data* | the whole paper, it's short |
| Dataset cards | Gebru et al. (2021), *Communications of the ACM* | the list of questions |
| Open data and privacy | The OpenNeuro documentation | the pages on licences and de-identification |

---

# Part B — Concepts

**The example.** Lina wants to study the sound of church bells. There's no dataset for this. But there's a public sound library on the internet to which hundreds of people have uploaded recordings, and 300 of them are bells. Some were made with a phone, others with eight microphones. The files have names like `bell_new2.wav` and `copy of tower.wav`. Some of them contain the name of the person who recorded them, or their voice. Lina wants to turn this into a collection that other people can use as well.

That's exactly the situation in a lab. The bells are brain recordings, the microphones are electrodes, and the tower visits are sessions. Only one thing is different: a bell doesn't care about its privacy.

---

## 1. May you, and what may you pass on?

*prepares **Milestone 1***

### 1.1 Three questions that sound the same

**The question.** The recordings are public. Anybody can listen to them. So Lina can take them, right?

"Public" only means that you can *see* something. There are three different questions behind it, and each has a different answer:

- **May I collect it this way?** That's in the **terms of use** of the service. For example, they may forbid automatic downloads, or ask you to use the official interface (the **API**) instead of reading the web pages.
- **May I use it and pass it on?** That's in the **licence** of the recording. It belongs to the work, not to the web page.
- **May the person in it be shown?** That's a question of **consent** and privacy. In one recording, somebody tells their neighbour about an operation while the bells are ringing. A free licence doesn't change that this isn't meant for you.

### 1.2 What licences say

A licence is a permission with conditions. You only need to know a few types:

| Licence | You may pass it on … |
|---|---|
| CC0, PDDL | without conditions |
| CC BY, ODC-By | if you name the source |
| CC BY-SA, ODbL | if you name the source and keep the same licence |
| CC BY-NC | if you name the source, and nobody earns money with it |
| none given | not at all |

The last row surprises many people. Without a licence, the normal law applies, and then all rights stay with the author. "There was nothing written there" means *no*, not *yes*.

And licences can quarrel with each other. If Lina mixes a "same licence" recording with a "no money" recording in one collection, she can't fulfil both conditions. That's why she writes the licence of *each* recording into her table, in a column of its own. Then she can still decide later what goes into the collection.

### 1.3 Why before the first line of code?

Because you can't undo a collection. If you find out after three weeks that half of the files may not be passed on, the three weeks are gone. And the answer changes what you build: which columns you need, whether you publish the files or only a script that downloads them again. (The second one is often the elegant way out. The script is yours, and everybody gets the files from the original place.)

**In BCI:** here, a fourth person comes into play: the participant. What they signed decides what you may do, no matter what the licence says. In a PhD, you'll write such consent forms yourself. A sentence that's missing in them ("… may be shared in de-identified form") can't be added later.

**🔒 Milestone 1 — the permission note.** For each source: what do the terms of use say about automatic access? Which licences appear, and what does each one demand from you? What may *you* publish at the end: the files, the catalogue, or only the code? Where do you note this so that it's visible for each single dataset? And write down the date on which you read it, because terms change.

**A reviewer would ask:** "Under which licence do you publish, and are all sources compatible with it?"

**✏️ Exercise 1.1** · *Milestone 1 · core* — (a) Five recordings have the licences CC0, CC BY, CC BY-SA, CC BY-NC and none. Lina wants to publish the collection with CC0. Which of them can she include? (b) Which condition does she have to accept if the CC BY-SA one should be part of it? (c) A friend: "It's on the internet without any licence, so it's free." Answer in one sentence. (d) In a CC0 recording, a woman talks about her illness in the background. May Lina publish it? Is this a question of the licence? (e) How can Lina make her study repeatable without publishing a single file?

> ➡️ **Checkpoint: you now have everything for Milestone 1.** Optional practice for later: 1.2 (Part D).

---

## 2. How do you ask a server politely?

*prepares **Milestone 2***

### 2.1 Page by page

**The question.** Lina asks the library for "all recordings with bells". It answers with 50 of them and a note: *there's more*. Why not all at once?

If everybody asked for everything, the server would have to put together huge answers all the time. So it gives you the results in **pages**. There are two ways to ask for the next one:

- **By number:** "give me the results 151 to 200". That's simple, but there's a trap. While you're reading page 3, somebody uploads a new recording, and it goes to the top of the list. Everything moves down by one place. The last one of page 3 is now the first one of page 4, and you get it twice. If somebody *deletes* one, everything moves up, and you miss one without noticing.
- **By bookmark** (a **cursor**): "continue after the recording with this number". Now it doesn't matter what happens at the top.

So look up which way your API uses, and check at the end whether an id appears twice.

### 2.2 Not too fast

The server isn't yours. Other people use it at the same time, and somebody pays for it. So wait a little between two requests, for example one second. That's what a **rate limit** means. 300 requests then take five minutes, and that's fine. You drink a coffee, and nobody has a problem.

And say who you are. Each request has a field for this, the `User-Agent`. A name like "bell-catalogue, a student project" helps the operator to understand what's happening. An anonymous program that asks a hundred times per second gets blocked.

### 2.3 When the answer is no

Sometimes, a request fails. There are two kinds of "no", and you have to treat them differently:

- **"Never":** the file doesn't exist (404), or you're not allowed to see it (401, 403). Asking again is useless.
- **"Not now":** too many requests (429), the server is overloaded (503), or there's simply no answer (timeout). Here, it's worth trying again. But when?

If the server is overloaded, asking again every second makes it worse. So wait twice as long after each failure: 1, 2, 4, 8, 16 seconds. That's called **exponential backoff**. In half a minute, you've asked six times instead of 32 times:

![Two lines over 31 seconds. With doubled waiting times, there are six requests. If you ask every second, there are 32.](img/waits.svg)

How many tries are enough? If 5 % of all requests fail by accident, 15 of 300 recordings are missing after one try, 0.75 after two tries, and 0.04 after three. That's the power of independent luck: $p$, $p^2$, $p^3$.

But be careful with the word *independent*. If the server is down for an hour, all six tries fall into this hour. Then the formula is worthless, and only coming back later helps.

One more trick: add a little random time to each wait. Why? Imagine that a hundred programs are refused at the same moment. They all wait exactly one second, and then they all come back together, like a herd. So they're refused together again. A little randomness (**jitter**) spreads them out.

### 2.4 After the crash

Lina's laptop falls asleep at recording 212. Does she have to start again?

Not if the program has written down two things along the way: the results so far, and how far it got. That's a **checkpoint**. When it starts again, it first looks at what's already there and continues after that.

There's a beautiful word for a step that you can repeat without harm: **idempotent**. "Add a line for recording 17" isn't idempotent, because after two times, there are two lines. "*The* line for recording 17 looks like this" is idempotent. If all your steps are of the second kind, crashes lose their terror.

### 2.5 The honest end

At the end, there's a number: 294 of 300, so 98 %. That sounds good. But *which* six are missing? If they're a random mixture, no problem. If they're the six largest files, because the download always broke off there, your collection has lost all long recordings. You know this from project 03: the reason for a gap is more important than its size. So log every failure with its id and its reason.

**In BCI:** the same pattern (waiting, trying again, writing down) will come back when you receive data from an amplifier over a wireless connection. There, too, some packets never arrive.

**🔒 Milestone 2 — the collector.** Which kind of pages does your API have? Which errors do you try again, which ones not, and when do you give up? What's written to the disk, and when? Test your checkpoint: stop the program in the middle, on purpose, and start it again. How do you prove that nothing is missing and nothing is there twice? What's your success rate, and do the failures have something in common?

**A reviewer would ask:** "What happens if I run your collector a second time?"

**✏️ Exercise 2.1** · *Milestone 2 · core* — (a) 300 results come in pages of 50. For each recording, you need one more request for the details. How long does this take at least with one request per second? (b) The first wait is 2 seconds, and it doubles each time. How much time do five waits take in total? (c) On a bad day, 20 % of all requests fail independently. How many of 300 recordings are missing on average after one try, and how many after three? (d) For which of these answers do you try again: 404, 429, timeout, 401, 503? (e) You get 291 of 300. The nine failures all come from the same person who uploaded them. What do you write in the report?

**✏️ Exercise 2.2** · *Milestone 2 · quick* — The list is sorted from new to old, with 4 results per page: page 1 is J, I, H, G, and page 2 would be F, E, D, C. (a) You read page 1. Then somebody uploads K. What's on page 2 now if you ask by number? (b) Instead, somebody deletes H. What's on page 2 now, and which recording have you never seen?

> ➡️ **Checkpoint: you now have everything for Milestone 2.** Optional practice for later: 2.3 and 🔥 2.4 (Part D).

---

## 3. What does a list tell you?

*prepares **Milestone 3***

### 3.1 A few giants and many dwarfs

**The question.** How many recordings does a typical bell lover upload? Lina calculates a mean of 181. But nearly nobody she knows has uploaded more than 20.

Here are her nine uploaders: 5, 8, 9, 10, 12, 15, 20, 52 and 1,500. One museum has put its whole archive online. The mean is 181, the median 12. So "typical" is 12, and "most recordings come from a single place" is an important fact as well. Distributions like this are called **long-tailed**, and you find them everywhere where people create something voluntarily. In a picture, use a logarithmic axis. Otherwise you see one giant and a grey line.

### 3.2 What the list doesn't know

A catalogue isn't a picture of the world. It's a picture of what people have *uploaded* and how carefully they've described it.

- **Gaps:** in 60 recordings, the number of microphones is missing. Did people forget it? Perhaps mostly those with a phone, because they never thought about microphones. Then the recordings *with* this information aren't a fair sample.
- **Wrong entries:** "0 microphones" is no microphone number, it's an empty field in disguise.
- **Doubles:** the same bell was uploaded twice, or there's a new version of an old recording.

So before you draw a picture, write below it how many entries it contains. "Number of microphones (240 of 300 recordings with this information)".

### 3.3 Choosing three

Lina wants to compare bells from three sources. How should she choose?

First write down the criteria, and then look at the list. If you do it the other way round, you'll find reasons for what you liked anyway. Good criteria are, for example: enough recordings, a licence that allows it, a description of how it was done.

And there's a trap that only appears when you put things together. Source A has 8 microphones and 48,000 samples per second, source B has 2 and 44,100, source C has 16 and 96,000. A fair comparison can only use what *all three* have: the two positions that exist everywhere, and the frequencies that the slowest recording can still contain. So the weakest source decides how much is left of the best one.

**In BCI:** that's the daily life of cross-dataset studies. One dataset has 64 electrodes and another one three. One calls the left hand "1", another one "769". And the average person in all of these datasets is a healthy student of about 25 years.

**🔒 Milestone 3 — the catalogue.** What's the unit of each picture: a dataset or a person? Which entries are missing, and do they have something in common? Write down your criteria for the three datasets before you look at names. Then check: which electrodes, which sampling rate and which tasks do all three share? What's left for a common analysis, and is it enough?

**A reviewer would ask:** "Why these three, and not the other ones?"

**✏️ Exercise 3.1** · *Milestone 3 · core* — (a) Seven datasets have 9, 10, 12, 14, 20, 54 and 110 people. Calculate the mean and the median. Which one do you use for the sentence "a typical dataset has … people"? (b) Which part of all people is in the largest dataset? Why does this matter if you put all people into one pot? (c) In the column "licence", 30 % of the entries are empty. A friend fills them with "CC0, the most frequent one". What do you say? (d) Three datasets have 64, 32 and 3 electrodes (C3, Cz, C4) and 200, 250 and 512 samples per second. What can you use in a common analysis, and up to which frequency at most? (e) Why do you write down the criteria before you look at the list?

> ➡️ **Checkpoint: you now have everything for Milestone 3.** Optional practice for later: 3.2 (Part D).

---

## 4. Why does every file get a long name?

*prepares **Milestone 4***

### 4.1 A name is a small table

**The question.** Lina's folder contains `bell_new2.wav`, `bell_new2_final.wav` and `Tower 3 (good).wav`. She knows what they are. In three months, she won't. What's a good name?

One that a *program* can read. Lina decides on this form:

`tower-07_visit-02_task-hours_run-01_audio.wav`

It looks strange, but it's a table in disguise. Each part is a pair: the name of the property and its value. The pairs are separated by `_`, and name and value by `-`. So three lines of code can turn a folder with 300 files into a table with the columns *tower*, *visit*, *task* and *run*. And you can search for "all second visits" without opening a single file.

The little rules have reasons as well. `07` instead of `7`, because a computer sorts texts letter by letter, and then `tower-10` would come before `tower-7`. No spaces and no special letters, because one of the many programs on the way will stumble over them. And nothing like "good" or "final", because that's an opinion and not a property.

### 4.2 The data and what you have to know about it

A sound file is a long row of numbers. What they mean isn't in there. So each recording gets small companions that a human *and* a program can read (**sidecar files**):

- a file about the **recording**: samples per second, device, frequency of the mains,
- a table about the **channels**: one row per microphone with its name, its unit, and whether it was good or bad, *with the reason*,
- a table about the **events**: one row per stroke of the bell with its beginning, its length and its kind.

Why is the beginning given in seconds and not as a sample number? If somebody later converts the recording from 48,000 to 16,000 samples per second, second 2.5 is still second 2.5. Sample 120,000 no longer exists.

### 4.3 Write it once

All 300 recordings were made in the same country. Does Lina have to write "mains: 50 Hz" 300 times? No. She writes it once at the top of the folder, and it's valid for everything below, as long as nothing else is written further down. That's called **inheritance**. It saves work, and above all, it saves contradictions. What's only written in one place can't be different in two places.

### 4.4 Raw stays raw

One last rule protects you from yourself: the original recordings are never changed. Everything you calculate (cut, filtered, cleaned) goes into a folder of its own. So you can always throw away all results and start again. If you overwrite the originals once, the way back is gone.

**In BCI:** the community has agreed on one such set of rules, **BIDS**. You can open a dataset from a lab you've never heard of, and you know where everything is. And programs can check whether you've followed the rules.

**🔒 Milestone 4 — BIDS in your own words.** You've just seen four ideas with bells. Find them in the BIDS specification. Which pairs does a file name contain there, which of them are required, and in which order? Which file plays which role? What's a *session*, and when is something a *run*? Explain it to a fellow student who has never organized a dataset: for each file, one sentence on what would go wrong if it was missing.

**A reviewer would ask:** "If I only have your folder and no paper, can I analyse the data?"

**✏️ Exercise 4.1** · *Milestone 4 · core* — (a) In which order does a computer sort these: `tower-1`, `tower-2`, `tower-10`? How do you repair it? (b) What's wrong with `Tower 3 (good).wav` and with `tower-03_run-1_visit-2_audio.wav`? (The order of the pairs is always tower, visit, task, run.) (c) A stroke begins at sample 120,000, with 48,000 samples per second. Where does it begin in seconds? And at which sample if the recording is converted to 16,000 per second? (d) At the top, it says "mains: 50 Hz". In the folder of tower 12, it says "mains: 60 Hz". What's valid for tower 12, and what for tower 13? (e) In the channel table, somebody has written "bad" and nothing else. What's missing, and who will miss it?

> ➡️ **Checkpoint: you now have everything for Milestone 4.** Optional practice for later: 4.2 (Part D).

---

## 5. What's in the envelope?

*prepares **Milestone 5***

### 5.1 The letter and the envelope

**The question.** Lina has renamed all files. The name of the person is gone from the file name. Is the recording anonymous now?

Think of a recording as a letter in an envelope. The letter is the long row of numbers. The envelope is the **header**, a block at the beginning of the file. Many formats have a place there for the name of the person, the date of birth, the date and time of the recording, and who did it. You don't see any of this when you look at the curve. But everybody who opens the file with a text editor can read it.

The format EDF, for example, reserves 80 characters for the person and another 80 for the recording, right at the beginning. So look into it *before* you convert anything, and again *afterwards* in the new file. Converting a file doesn't mean that the header is clean. Some programs carefully copy everything they find.

### 5.2 No name, and still found

Suppose that the names are gone. The table still says: "34 years, female, left-handed, recorded on 12 March". Is this a problem?

Do a small calculation. 100 people took part, between 20 and 59 years old. How many of them have a combination that nobody else has?

| What's in the table | People who are unique |
|---|---|
| sex | 0 % |
| age and sex | 29 % |
| age, sex and handedness | 38 % |
| all of this and the exact day | nearly 100 % |
| age in steps of 5 years, sex, handedness | 6 % |

Whoever knows that a colleague took part, and knows the age, often finds the right row. Then the row says everything else about them as well. Such harmless details are called **quasi-identifiers**: each of them is nothing, and together they're a name.

What helps is making things coarser: groups of ages instead of ages. If each combination appears at least $k$ times, the table is called ***k*-anonymous**. And leave out what nobody needs. Does your question really depend on the handedness?

### 5.3 Moving the calendar

The date is the most dangerous entry, and at the same time you need it: how many days lay between the first and the second session?

The solution is to *shift* the dates instead of deleting them. Choose a secret number of days and subtract it from all dates of a person. The distance between two sessions stays exactly right, but the real day is gone. BIDS recommends shifting so far that the new date lies in 1925 or before. Then everybody sees at once that it isn't real. (If you shifted by only 200 days, somebody might believe it.)

### 5.4 The letter itself

One uncomfortable truth is left. A voice is as personal as a name. With brain signals, it's similar: with enough recordings, a program can recognize a person by their resting rhythm. So you can clean the envelope, but you can't make the letter completely anonymous. That's why an honest description says **de-identified** and not "anonymous", and why consent is still necessary.

### 5.5 Translating without losing anything

While converting, three things like to go wrong:

- **Units.** The file says microvolts, the program calculates in volts. A factor of a million is easy to miss if the axis has no label. So compare some values before and after.
- **Names of events.** `T1` can mean something different in each run. If you translate it, you need a table that says what it means *where*. Check the numbers: how often did it appear before, and how often does the new name appear now?
- **Kinds of channels.** If a channel for the eyes is called "EEG", it's part of every average from now on.

At the end, a **validator** checks whether everything follows the rules. But it only checks the *form*. It sees that the events table has a column for the beginning. It doesn't see that left and right have been swapped.

**In BCI:** data from a brain is health data, the best protected kind there is in Europe. Labs have lost their right to record because of a name in a file header.

**🔒 Milestone 5 — the conversion.** What's in the headers of your files? (Show it, before and after.) Which entries do you remove, which ones do you shift, and by which rule? How do you translate the annotations, and how do you check the translation by counting? Which of your decisions would the validator *not* notice if they were wrong? And which sentence about the remaining risk belongs into the dataset card?

**A reviewer would ask:** "How did you check that no identifying information is left?"

**✏️ Exercise 5.1** · *Milestone 5 · core* — (a) Six people: 24 f, 24 f, 31 m, 33 m, 58 f, 59 f. How many of them are unique? Which $k$ do you get with groups of ten years (20s, 30s, 50s)? (b) A person came on 3, 10 and 24 March. You subtract 41,000 days from each date. What's still right, and what's gone? (c) Somebody shifts each *session* by another random number. What's lost? (d) Before the conversion, `T1` appeared 45 times. Afterwards, there are 30 events "left" and 14 events "both fists". What do you do? (e) The values before the conversion are around 20, and afterwards around 0.00002. Is this an error?

> ➡️ **Checkpoint: you now have everything for Milestone 5.** Optional practice for later: 5.2 and 🔥 5.3 (Part D).

---

## 6. How do you find a bad channel blindly?

*prepares **Milestone 6***

### 6.1 Too quiet and too loud

**The question.** Lina can't listen to 300 recordings with up to 16 microphones each. How can a program notice that a microphone was broken?

Look at how strongly each channel moves, so at its standard deviation. There are two ways to be broken. If the cable was out, the line is **flat**, and the spread is almost zero. If the contact was loose, it crackles, and the spread is **huge**. A good channel looks like its neighbours.

"Like its neighbours" needs a number. The first idea of everybody is: mean plus or minus three spreads. Whoever is outside of it is suspicious.

### 6.2 The outlier that hides itself

Try it with eight microphones. Their spreads are 12, 14, 11, 13, 15, 12, 13 and **95**. The last one is obviously broken. The mean is 23 and the standard deviation 29. So the last one is $(95 - 23)/29 = 2.5$ standard deviations away. That's *less than three*. The program says: everything's fine!

What happened? The bad channel has pulled the mean toward itself and blown up the spread. It has moved its own limit:

![Two rows with the same eight points. In the upper row, the range of the mean plus and minus three spreads is so wide that the bad channel at 95 lies inside. In the lower row, the range around the median is narrow, and the bad channel lies far outside.](img/mad.svg)

It's even worse: with eight channels, a single outlier can *never* be more than 2.47 standard deviations away, not even with a value of a million. So this check can't ever raise an alarm. A test that can't fail isn't a test.

The cure is to use numbers that a single channel can't pull:

- instead of the mean, the **median**: 13,
- instead of the standard deviation, the **MAD**, the *median of the distances from the median*. Here, the distances are 1, 1, 2, 0, 2, 1, 0 and 82, and their median is 1.

$$z = \frac{x - \text{median}}{1.48 \cdot \text{MAD}}$$

The factor 1.48 only has a practical reason: for bell-shaped values, 1.48 times the MAD is just as large as the standard deviation, so you can keep thinking in "three spreads". Now the bad channel has $z = 55$. Up to almost half of the channels can be broken, and the median still doesn't care.

💡 Spreads are *ratios*: twice as loud and half as loud are equally strange. So take the logarithm first. Otherwise, a dead channel with 0.2 isn't far away from 13, while a loud one is.

### 6.3 The hum of the mains

Each cable in the building radiates at 50 Hz, or at 60 Hz in other countries ([B03, Section 3](../B03_electronics-biopotential-basics/CONCEPTS.md)). How strong the hum is in a channel tells you how good its contact was. But "how much power at 50 Hz?" isn't a good question, because a loud recording has more of everything. So use a ratio: the power close to 50 Hz compared with the power in the rest of the band.

Three traps are waiting here, and each of them makes a bad channel look good:

- The recording comes from a country with the other frequency. Then you're looking in the wrong place.
- Somebody has already filtered the hum away. The ratio is tiny, and the electrode is still bad.
- The sampling rate is so low that the mains frequency isn't in the spectrum at all.

So a good report has three possible answers: good, bad, and **"can't be tested here"**.

### 6.4 Flag, don't delete

With a limit of three spreads, a healthy bell-shaped channel is flagged in 0.27 % of the cases. With 20 recordings and 32 channels, that's 640 channels, so about two false alarms. Real data has heavier tails, so expect more.

And how many of the flagged ones are really bad? Suppose that 3 % of all channels are bad, and your rule finds 90 % of them, but it also flags 5 % of the good ones. Then only **36 %** of all flagged channels are bad! That's the same base-rate calculation as with rare diseases. So a flag means "please look", and not "please delete". The report suggests, and you decide, with a reason that's written down.

### 6.5 A tool for any folder

Your function should work with a dataset that you've never seen. So it may not know anything in advance: no file names, no number of channels, no mains frequency. Where does it get all this from? From the sidecar files. That's the reward for Section 4.

**In BCI:** automatic checks like these run in every large EEG study. And in a real BCI session, the same check runs *live*, before the person has worked for an hour for nothing. That's your next project.

**🔒 Milestone 6 — the report.** Which spread do you calculate: over the whole recording, or in pieces? (What does one huge jump do to it?) What do you compare each channel with: the other channels of this person, or all people? Which limit do you use, and how many false alarms do you expect with it? What does your function do with a dataset without the mains frequency in its description? And test it: break a channel on purpose (set it to zero, multiply it by ten, add a hum) and see whether the report finds it.

**A reviewer would ask:** "Did you check that your check can fail?"

**✏️ Exercise 6.1** · *Milestone 6 · core* — Eight spreads: 20, 22, 19, 21, 23, 20, 0.1 and 160. The mean is 35.6 and the standard deviation 50.8. (a) Which channels does the rule "three standard deviations" find? (b) Calculate the median, the MAD and the robust $z$ of the last two channels. (c) Why is the dead channel so inconspicuous in (b), compared with the loud one? What helps? (d) A channel has the power 4 around 50 Hz and 40 in the rest. Another one has 1 and 2. Which one has more hum, and which one has the larger ratio? Which electrode would you check? (e) 2 % of all channels are bad. Your rule finds all of them and flags 2 % of the good ones. Which share of the flagged ones is bad?

**✏️ Exercise 6.2** · *Milestone 6 · quick* — What does the report say, and what might have happened? (a) Two neighbouring channels are *exactly* equal. (b) All channels have a large spread in the same second. (c) The hum ratio is zero in all channels of one person, and normal in all others. (d) One channel has a spread of exactly 0.

> ➡️ **Checkpoint: you now have everything for Milestone 6.** Optional practice for later: 6.3 and 🔥 6.4 (Part D).

---

## 7. Will it be the same tomorrow?

*prepares **Milestone 7***

### 7.1 Counting at every door

**The question.** At the end, Lina has 270 recordings. She started with 300. Where are the other 30?

Imagine a building with several rooms, and somebody counts at every door: how many go in, how many come out, and where did the rest go? For every step, this equation must hold:

**in = out + removed (with a reason)**

It's simple, but it finds mistakes that you'd never see in the result. If 294 go in, 12 are removed as doubles and 281 come out, *one* has vanished without a reason. And also compare the doors with each other: what comes out of one step has to go into the next one.

Such a check is only worth something if it *can* fail. "The number afterwards is at most as large as before" is always true after removing something, so it checks nothing. A good habit: when you've written a check, break something on purpose and see whether it screams.

### 7.2 One command

If a person has to click something, edit a path or remember the order of five notebooks, it won't be repeated correctly. So one command does everything, from the raw files to the report. It deletes all old results first. That hurts only once, and it protects you from the worst kind of error: a result that's still lying around from last week.

### 7.3 A fingerprint for files

How do you check whether two runs have given exactly the same result? You could compare millions of numbers. Or you calculate a **hash**: a program reads the whole file and boils it down to a short row of characters, such as `5f2481588196…`. If a single bit is different, the hash looks completely different. Equal hash means equal file. (A coincidence is so unlikely that you can forget it.)

If the hashes differ, don't panic. There are typical suspects:

- **The clock:** the file contains the time at which it was written.
- **The order:** the computer returns the files of a folder in a random order. Sort them.
- **Chance:** a random number without a fixed start (a seed).
- **The versions:** a library was updated. So write down the versions (you did this with `requirements.txt` in project 06).
- **The last digit:** if several processor cores add up numbers in a different order, the 16th digit changes. That's harmless, but the hash notices it. Then compare the numbers with a tolerance.

**In BCI:** two years after your paper, somebody writes an email: "I get 74 %, you wrote 78 %." If you can press one button and get 78 % again, this is an interesting conversation. If not, it's a terrible one.

**🔒 Milestone 7 — the one button.** Which units do you count at each step: people, runs, channels, events? Where does your log show the reason for each loss? Which of your checks could fail at all? (Try it out.) Run everything twice from the raw files and compare. What's different, and which of the suspects was it? Which differences do you accept, and why?

**A reviewer would ask:** "Where did the missing recordings go?"

**✏️ Exercise 7.1** · *Milestone 7 · core* — Lina's log:

| Step | In | Out | Reason |
|---|---|---|---|
| download | 300 | 294 | 6 not available |
| doubles | 294 | 281 | 12 doubles |
| convert | 281 | 281 | |
| too short | 279 | 270 | 9 under 5 s |

(a) Find the two places where something is wrong. (b) Which one do you look at first, and where? (c) Lina's check says `assert out <= in`. Why didn't it notice anything? Write a better one in words. (d) The second run gives the same numbers, but the hash of the table is different. Name two harmless reasons and one that isn't harmless. (e) Why does the pipeline start by deleting all old results?

> ➡️ **Checkpoint: you now have everything for Milestone 7.** Optional practice for later: 7.2 (Part D).

---

## 8. Who uses it in five years?

*prepares **Milestone 8***

### 8.1 The leaflet

**The question.** The collection is finished. Lina knows that tower 12 stands beside a motorway and that the old recordings are quieter. Who else knows it?

Nobody, unless she writes it down. A **dataset card** is like the leaflet in a box of medicine. Nobody reads it for fun. But everybody who uses the product must be able to find out: what's in it, where does it come from, what's it good for, what are the side effects, and for whom is it *not* made?

The most valuable part is the list of known problems. Beginners hide it because they're afraid that the dataset looks bad. Experienced people look for it first. A dataset without known problems is one that nobody has looked at closely.

### 8.2 One question, ten towers

At the end, Lina wants to know: does more hum lead to more recordings that have to be thrown away? She has ten towers and finds a correlation of 0.5. That's a lot, isn't it?

Ask what *chance* can do. I drew ten pairs of completely independent numbers, again and again. In 14 % of the cases, the correlation was beyond ±0.5. And which true value fits to a measured 0.5?

![Four horizontal ranges for a measured correlation of 0.5. With 10 people, the true value could be anywhere between −0.19 and 0.86. With 100 people, between 0.34 and 0.63.](img/interval.svg)

With ten towers, anything between −0.19 and 0.86 is possible. So the honest sentence is: "I see a hint, but ten towers can't tell."

"But I have 140 recordings!" Yes, 14 from each tower. And the 14 recordings of one tower all have the same motorway beside them. They aren't 140 independent witnesses, they're ten witnesses who repeat themselves 14 times. In a simulation in which there was *no* connection at all, a test with all 140 points raised a false alarm in 52 % of the cases instead of 5 %. So first calculate one number per tower, and then the correlation.

And even if the connection is real: perhaps there's a third thing behind both. In long recordings, there's more hum (the contacts dry out) *and* more goes wrong. Then it's the length, and not the hum.

**In BCI:** a small, honest result with a clean dataset is a better calling card than a big claim. People will cite your dataset years after they've forgotten your first analysis.

**🔒 Milestone 8 — the card and the answer.** Which questions would somebody ask you who has never seen the data? Which known problems did your quality report find, and for which people? What's your data *not* suitable for? Then your question: what's one observation, and how many do you have? Show the points, one per person, and not only the number. What's the range of values that fit to your result? And which third thing could be behind it?

**A reviewer would ask:** "Is this one point per subject or one point per run?"

**✏️ Exercise 8.1** · *Milestone 8 · core* — (a) With 10 people, the correlation is 0.5 and the range goes from −0.19 to 0.86. Write the result in one honest sentence. (b) About how many people would you need so that the range no longer contains zero? (Look at the picture.) (c) Somebody calculates the correlation with all 140 runs and gets p = 0.001. What do you say? (d) Name two "side effects" that belong into the card of a bell collection in which 80 % of the recordings come from one museum. (e) For which question would this collection be unsuitable?

> ➡️ **Checkpoint: you now have everything for Milestone 8.** Do it, then Part C. Optional practice for later: 8.2 and 🔥 8.3 (Part D).

---

# Part C — Readiness self-test

Answer in your own words, without this document. There are no answers here: if you can't answer one, read the section again.

1. What's the difference between terms of use, a licence and consent? (§1)
2. What does it mean if no licence is given? (§1)
3. Why do you wait longer after each failure, and why a bit randomly? (§2)
4. When is a step idempotent, and why is that useful? (§2)
5. Why is the mean number of people per dataset misleading? (§3)
6. What can a program do with a file name that consists of pairs? (§4)
7. Why isn't a recording anonymous if the name is gone from the file name? (§5)
8. Why are dates shifted and not deleted? (§5)
9. Why can't a single outlier among eight channels be found with three standard deviations? (§6)
10. Which equation must be true at every step of a pipeline? (§7)
11. Why may two runs give different hashes although nothing is wrong? (§7)
12. Why aren't 14 runs of the same person 14 observations? (§8)

---

# Part D — More practice (optional)

No milestone needs this part, and it doesn't count in the evaluation. It's for the days when you want to go deeper, or when you want to know whether you have really understood something.

- **When?** Best a few days after the milestone. Then you have to remember the idea instead of copying it from the page you have just read.
- **Which?** Pick what interests you. The number shows the section with the theory, the tag shows the milestone.
- **How long?** ✏️ on paper: 5 to 20 minutes. 💻 a small simulation with invented data: 20 to 40 minutes. 🔥 extra hard: it needs several ideas at once, so plan up to an hour.
- **Stuck?** Every 🔥 exercise has a hidden hint. All answers are in the last part of [CONCEPTS_answers.md](CONCEPTS_answers.md).

## Optional exercises

**✏️ Exercise 1.2** · *Milestone 1 · optional* — **The licence puzzle.** Lina has four groups of recordings: 100 with CC0, 80 with CC BY, 70 with CC BY-SA and 50 with CC BY-NC.

1. Which largest collection can she publish as one package under CC BY?
2. Which one under CC BY-SA?
3. Can all 300 recordings be in *one* collection if each recording keeps its own licence? What does a user have to do then?
4. A company wants to train a product with it. Which recordings can they use without asking?
5. Which column saves the day in all of these cases?

**💻 Exercise 2.3** · *Milestone 2 · optional* — **The herd.** Simulate a server that can answer 10 requests per second. If more arrive in the same second, it's busy with refusing them: for every 5 requests too many, it answers one less. 100 programs are refused at the same moment and try again.

1. All of them wait exactly one second each time. What happens? How many requests are there after 400 seconds?
2. All of them double their waiting time (up to 64 seconds), without any randomness. Is this better?
3. Each one draws a random time between 0 and its current waiting time. How long does it take now until everybody is done?
4. Why does the second version fail, although it's so polite?

**✏️ Exercise 3.2** · *Milestone 3 · optional* — **The gaps speak.** In 300 recordings, the number of microphones is given in 240. Among these, 20 % were made with a single microphone.

1. Which statement about all 300 can you make without any assumption? (Calculate the smallest and the largest possible share of single-microphone recordings.)
2. Give a reason why the truth could be near the upper end.
3. How could you find out with little work? (You have one hour.)
4. Somebody draws the picture with the 240 and writes "20 % of all bell recordings in the world …". Count the leaps in this sentence.

**✏️ Exercise 4.2** · *Milestone 4 · optional* — **Who's right?** At the top of the collection, `audio.json` says: samples per second 48,000, mains 50 Hz, device "unknown". In the folder of tower 12, `tower-12_audio.json` says: mains 60 Hz. Beside one recording, `tower-12_visit-02_audio.json` says: device "R8".

1. What's valid for the recording from visit 2 of tower 12? Write down all three values.
2. And for visit 1 of tower 12?
3. Later, somebody changes the value at the top from 48,000 to 44,100. For which recordings does this change something, and what's the danger?
4. When would you *not* rely on inheritance, and write the value beside each recording?

**💻 Exercise 5.2** · *Milestone 5 · optional* — **How unique are 100 people?** Create 100 invented people with a random age (20–59), sex, handedness (10 % left) and a recording day.

1. Reproduce the table in Section 5.2.
2. How does the share of unique people change with 20, 200 and 1,000 participants? Who's in danger in a small study?
3. Left-handed people make up 10 %. Which share of *them* is unique if age, sex and handedness are given? What does this mean for rare diseases?
4. Choose the coarsest table that still lets you answer "does age matter?".

**💻 Exercise 6.3** · *Milestone 6 · optional* — **Three detectors.** Create spreads for 32 channels: 12, multiplied by $e^{0.25 g}$ with a random bell-shaped $g$. Break three of them: one is dead (0.24), two are loud (96 and 72).

1. Compare three rules with the limit 3: mean and standard deviation, median and MAD, median and MAD *of the logarithms*. How many of the three bad ones does each rule find, and how many good ones does it flag?
2. Which channel does the first rule never find? Why?
3. Raise the limit to 5. Which rule still works?
4. What happens to all three if 20 of 32 channels are bad?

**✏️ Exercise 7.2** · *Milestone 7 · optional* — **Two runs, two results.** Find the most likely cause for each case, and a repair.

1. The table has the same rows in both runs, but in a different order.
2. The number of rejected trials is 41 in the first run and 43 in the second one.
3. Everything is the same on the laptop. On the lab computer, the numbers differ from the 14th digit on.
4. The report says 10 people, but yesterday, you removed one of them from the raw folder.
5. The numbers are identical, and only the hash of the HTML report is different.

**💻 Exercise 8.2** · *Milestone 8 · optional* — **Ten towers, 140 recordings.** Create two quantities that have nothing to do with each other. Each tower has its own level in both, and each recording scatters a bit around it (variance between towers 1, within a tower 0.3).

1. Calculate the correlation with all 140 recordings and its p-value, 2,000 times. How often is it below 0.05?
2. Do the same with one mean per tower.
3. Make the scatter within the towers larger. Why does the error in question 1 become smaller?
4. With which sentence would you explain to Lina why the 140 recordings are worth less than they look?

## Extra hard

**🔥 Exercise 2.4** · *Milestone 2 · extra hard* — **Nothing lost, nothing double.** The collector handles one recording after the other. For each one, it has to do two things: *save* the result (S) and *tick off* the id (T). It can crash at any moment, and after that it starts again and skips everything that's ticked off.

1. Order "first T, then S": describe a crash after which something is missing forever.
2. Order "first S, then T": describe a crash after which something is there twice.
3. Show that no order avoids both, as long as S and T are two separate steps and saving means "add a line".
4. Now saving means "write the file with the name of the id". Show that the second order is now safe.
5. The crash happens *while* the file is being written, and half a file is left. How do you make S a step that happens completely or not at all?
6. You start two collectors at the same time to be faster. What breaks, and what do you need?

<details>
<summary>Hint</summary>

For 5: renaming a finished file is a single step for the computer.

</details>

**🔥 Exercise 5.3** · *Milestone 5 · extra hard* — **The attack on the calendar.** The dates of each person were shifted by a secret number of days. The distances between the sessions are still right. You're the attacker.

1. You know that the lab only records from Monday to Friday. A person has three sessions. How much can you find out about the secret number? (Think in days of the week.)
2. In a simulation with sessions spread over 12 weeks, this left 5 of 7 possibilities with one session, 2.9 with three and 1.3 with eight. Explain the direction.
3. Now you know a colleague who told everybody: "Today was my second session, exactly 9 days after the first one." There are 100 people in the dataset with three sessions each. How good are your chances of finding them? What if you know both distances (each between 1 and 30 days)?
4. So what does shifting protect against, and what doesn't it protect against?
5. Design a better publication: which information do you give, if somebody wants to study whether the accuracy falls with the time between sessions?

<details>
<summary>Hint</summary>

Distances are also properties of a person, just like the age. Count the possible combinations.

</details>

**🔥 Exercise 6.4** · *Milestone 6 · extra hard* — **Why three spreads can never happen.** There are $n$ channels. All of them have the value 0, and a single one has the value $a$.

1. Calculate the mean and the standard deviation (with $n - 1$ below the line). Show that the outlier has $z = (n - 1)/\sqrt{n}$, no matter how large $a$ is.
2. From how many channels on can "three standard deviations" work at all?
3. Derive the factor 1.48: for bell-shaped values, which share lies within one MAD of the median? So which quantile of the bell curve is the MAD?
4. Which share of bad channels can the median survive, and which share can the mean survive? Construct an example in which the robust rule fails completely.
5. In a recording with 32 channels, 17 are dead (spread exactly 0). What's the median, what's the MAD, and what does your program do? Repair it.

<details>
<summary>Hint</summary>

For 1, pull out a everywhere. For 3, half of all values lie within one MAD.

</details>

**🔥 Exercise 8.3** · *Milestones 1–8 · extra hard* — **Check the report.** Exactly one of these statements from an invented dataset paper is fine. Find it, and explain for each of the others what's wrong.

> **A.** "All names were removed. So the dataset is anonymous, and we publish it without asking the participants."
>
> **B.** "We kept datasets without a licence, since nobody has forbidden their use."
>
> **C.** "Channels with more than three standard deviations from the mean of the 8 channels were excluded. No channel had to be excluded, so the quality is excellent."
>
> **D.** "The hum ratio of participant 7 was almost zero, so they had the best electrodes."
>
> **E.** "Hum and rejected trials were strongly related (r = 0.55, p < 0.001, 10 participants, 14 runs each)."
>
> **F.** "300 recordings were requested, 294 downloaded, 12 doubles and 9 short ones removed, 273 remain. The list of the 27 with their reasons is in the repository. The six missing downloads were all longer than one hour, so long recordings are under-represented."
>
> **G.** "The dataset passes the validator. So the labels are correct."
>
> **H.** "The collector asked the server 20 times per second and repeated every failed request at once. It took only 15 seconds."

1. Which statement is fine, and what makes it good?
2. What's wrong with the others?
3. For C: how would you have noticed the error without any knowledge of statistics?
4. Which mistake can't be repaired any more after publication?

<details>
<summary>Hint</summary>

Three of the wrong statements confuse "no alarm" with "no problem".

</details>
