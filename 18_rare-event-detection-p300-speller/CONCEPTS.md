# 18 — Concepts: Which card are you thinking of? (rare events and the P300 speller)

Companion to [the brief](18_rare-event-detection-p300-speller.md). Answers to the ✏️ exercises: [CONCEPTS_answers.md](CONCEPTS_answers.md).

## How to use this document

Read a section right before the milestone it belongs to, then go to your notebook. The study path in A1b shows the order.

Here, many things from earlier projects come together: thresholds and class weights ([project 06, Section 5](../06_logistic-regression-customer-churn/CONCEPTS.md)), LDA with shrinkage and adding evidence ([project 09, Sections 4 and 9](../09_bci-decoder-evaluation-cross-validation/CONCEPTS.md)), the P300 itself ([B02, Sections 3 and 9](../B02_neuroscience-eeg-mne-basics/CONCEPTS.md)), and spatial filters and bits ([B04, Sections 1 to 3 and 8](../B04_motor-imagery-bci-csp/CONCEPTS.md)).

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
| 1 Accuracy trap | What does "83 % right" mean? | always "no", recall, precision | 1 |
| 2 Metrics | Which number tells the truth? | ROC, PR, what the user feels | 2 |
| 3 Splits | Which trials are twins? | overlap, blocks | 3 |
| 4 Imbalance | Can you invent rare events? | weights, copies, SMOTE | 4 |
| 5 Decoder | How do you find the face behind the noise? | time points, xDAWN | 5 |
| 6 Characters | From twitches to the card | adding up, rows and columns | 6 |
| 7 Stopping | When is it enough? | costs, lead, dynamic stopping | 7 |
| 8 Report | How fast is it really? | bits, pauses, per person | 8 |
| 9 Memo | What do you recommend, and to whom? | patients, worst case | 9 |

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
| 8 | §8 | 8.1 | – | **Milestone 8** |
| 9 | §9 | 9.1 | – | **Milestone 9**, then Part C |

## A2. Prerequisite check (3 min)

1. ✏️ Of 600 trials, 100 are targets. A decoder always says "no target". How many trials does it get right, in percent?
2. ✏️ You average 9 repetitions. By which factor does the noise become smaller?
3. ✏️ Two independent hints speak for row 3, with 4 : 1 and with 3 : 1. What are the odds if you take both together?

## A3. Reading list (only if you want a second explanation)

| Topic | Source | Where |
|---|---|---|
| The whole chain for ERPs | Blankertz et al. (2011), *NeuroImage* | the complete tutorial. It's the best text on this project |
| ROC and PR curves | Saito & Rehmsmeier (2015), *PLOS ONE* | the figures and the discussion |
| xDAWN | Rivet et al. (2009), *IEEE TBME* | Section II |
| Stopping early | Schreuder et al. (2013), *Journal of Neural Engineering* | the overview of the methods |

---

# Part B — Concepts

**The example.** Nora is a magician. You think of one of 36 cards, which lie on the table in 6 rows and 6 columns. Nora says: "Is it in row 3? In column 5? In row 1? …", in random order, four questions per second. You don't say a word. But a camera is filming your face, and when your row or column is called, the corner of your mouth twitches a tiny bit. Nora's program looks for the twitch, and after a while, she names your card.

That's a P300 speller. The cards are letters, the calls are flashes, and the twitch is the P300. Like the P300, it's weak, it comes a bit later than the call, and it only happens in 2 of 12 calls: once for the row, and once for the column. All numbers in this document come from a simulation of this trick.

---

## 1. What does "83 % right" mean?

*prepares **Milestone 1***

### 1.1 The laziest program in the world

**The question.** Nora's first program looks at one call after the other and says "twitch" or "no twitch". It's right in 84 % of the cases. Is it good?

Of 12 calls, 10 have no twitch. So a program that *always* says "no twitch", without even switching on the camera, is right in $10/12 = 83.3$ % of the cases. So Nora's program has gained less than one point. And the lazy program will never find a card.

That's the **accuracy trap**: if one class is rare, accuracy is almost completely determined by the frequent one.

### 1.2 Why a good program becomes lazy

It gets worse: if you *train* a program for the best accuracy, it becomes lazy on its own. The camera gives each call a score. Without a twitch, the scores scatter around 0, with a twitch, around 1, both with a spread of 1. Where should the border be?

![Two bell curves. The large grey one for no twitch is centred at 0, the small orange one for twitch at 1. A dashed line at 2.1 marks the border with the best accuracy. Only a small part of the orange curve lies to the right of it.](img/trap.svg)

The orange hill is smaller, because twitches are five times as rare. A border gives the most right answers where both curves have the same height. To the left of it, "no" is the better bet, and to the right, "yes". This is only the case at 2.1, far to the right. Then the accuracy is 84.1 %, and only 13 % of all twitches are found.

The program isn't stupid. It does exactly what you've asked for: as few errors as possible. It just doesn't know that a missed twitch is worse for you than a false alarm.

### 1.3 Two better questions

So ask two separate questions instead of one:

- **Recall:** of all *real* twitches, how many did it find?
- **Precision:** of all its *alarms*, how many were right?

With the border at 2.1, recall is 13 % and precision 60 %. If you move the border to 0.5, in the middle between the two hills, the recall rises to 69 %, and the precision falls to 31 %. And the accuracy? It falls to 69 %, far *below* the lazy program! Yet for Nora, this program is far more useful. Accuracy simply looks in the wrong direction.

**In BCI:** nobody would notice a speller that never recognizes a letter in a table with accuracies. It would just say "83 %".

**🔒 Milestone 1 — the trap in your data.** What's the ratio of the classes for each person, and why is it almost the same for all? How do you show the lazy program and yours side by side so that somebody understands the trap in five seconds? Which recall does your simplest decoder have at its default border?

**A reviewer would ask:** "What's the accuracy of always predicting the majority class?"

**✏️ Exercise 1.1** · *Milestone 1 · core* — In 600 calls, there are 100 twitches. A program raises 80 alarms, and 40 of them are right. (a) Fill in the four numbers: right alarms, false alarms, missed twitches, right "no". (b) Calculate accuracy, recall and precision. (c) Compare the accuracy with the lazy program. What do you notice? (d) Somebody lowers the border. In which direction do recall and precision move? (e) Nora plays with a new deck in which the rows and columns are larger: 2 of 20 calls contain the card. How good is the lazy program now?

> ➡️ **Checkpoint: you now have everything for Milestone 1.** Optional practice for later: 1.2 (Part D).

---

## 2. Which number tells the truth?

*prepares **Milestone 2***

### 2.1 A number without a border

**The question.** Recall and precision depend on where you put the border. How can you compare two cameras without choosing a border first?

Try out *all* borders, and draw a curve. There are two well-known curves.

**ROC.** On one axis, the recall, and on the other one, the share of false alarms among the calls *without* a twitch. The area under it, the **ROC-AUC**, has a simple meaning: take one random call with a twitch and one without. How often does the one with the twitch have the higher score? 50 % is a coin, 100 % is perfect.

**PR.** On one axis, the recall, and on the other one, the precision. The area under it is the **PR-AUC**, also called *average precision*. Here, the coin isn't at 50 %. It's at the share of the twitches, so at 17 %, because whoever raises alarms at random is right in 17 % of them.

### 2.2 What one of them doesn't see

Now the same camera, in two games. In one of them, every sixth call contains the card, and in the other one, only every hundredth:

| Camera | ROC-AUC (both games) | PR-AUC, 1 of 6 | PR-AUC, 1 of 100 |
|---|---|---|---|
| weak (distance 1) | 0.76 | 0.41 | 0.04 |
| strong (distance 2) | 0.92 | 0.76 | 0.27 |

The ROC-AUC is the same in both games, since it compares one twitch with *one* other call and doesn't care how many others there are. But Nora has to find the twitch among *all* of them. With 99 rivals, even a rare false alarm is more frequent than the truth. The PR-AUC feels this, and the ROC-AUC doesn't.

None of them is wrong. They answer different questions. "How good is the camera?" is a question for ROC. "How much can I rely on an alarm in this game?" is one for PR.

### 2.3 What the audience sees

But the audience doesn't see any calls at all. They see one thing: is it the right card, and how long did it take? One card needs many calls, and their errors can cancel out, or not. So there are two levels:

- the level of the **calls**, where you improve your decoder,
- the level of the **cards**, where you find out whether it was worth it.

Report both, and never present the first one as if it was the second one.

**In BCI:** in the speller, a letter is the card. A paper that only reports the AUC for flashes leaves out what the person experiences.

**🔒 Milestone 2 — your numbers.** Define your metrics before you build the next model. For each of them: what would a coin get, and what's the unit (flash, letter, minute)? Then explain with your own small example how a decoder can have a beautiful ROC-AUC while the letters are wrong most of the time. What happens between the flash and the letter?

**A reviewer would ask:** "What is the chance level of this metric in your dataset?"

**✏️ Exercise 2.1** · *Milestone 2 · core* — Seven calls get these scores: with a twitch 5 and 2, without 4, 3, 1, 0 and −1. (a) Calculate the ROC-AUC by comparing all 10 pairs. (b) Go through the calls from the highest score to the lowest. Each time you meet a twitch, write down the precision up to there. The mean of these numbers is the average precision. (c) Now there are ten times as many calls without a twitch, with the same scores (each of them ten times). Calculate both numbers again. Put the calls with equal scores one after the other. (d) Which one has changed, and why? (e) What would a coin get in (b) and in (c) for the PR-AUC?

**✏️ Exercise 2.2** · *Milestone 2 · quick* — A decoder finds 70 % of the twitches and raises an alarm in 10 % of the other calls. Calculate the precision (a) if 1 of 6 calls has a twitch, and (b) if it's 1 of 36. (Imagine 360 calls.)

> ➡️ **Checkpoint: you now have everything for Milestone 2.** Optional practice for later: 2.3 and 🔥 2.4 (Part D).

---

## 3. Which trials are twins?

*prepares **Milestone 3***

### 3.1 One second, four calls

**The question.** Nora has recorded 1,200 calls. She shuffles them, learns from 90 % and tests with 10 %. What's wrong with this?

The program looks at the face for one second after each call. But there are four calls per second. So the piece for call 17 also contains the reactions to calls 18, 19 and 20, and it shares three quarters of its pictures with the next piece. If number 17 is in the training data and number 18 in the test, then the test has already been seen, for the most part.

### 3.2 One card, one mood

And there's a second kind of relationship. While you think of one card, you sit in a certain way, the light is a certain way, and perhaps you're just about to sneeze. All calls for this card share this *mood*. With the next card, a lot is different. If some calls of each card are in the training data, the program knows the mood of every card in the test. At the next performance, it won't.

I simulated this: 10 cards with 120 calls each, and each card with its own disturbance.

| How was it split? | ROC-AUC |
|---|---|
| shuffled calls | 0.69 |
| complete cards | 0.66 |

Here, it's only three points. With real recordings, it can be more or less. But the direction is always the same: shuffled looks better than it is.

### 3.3 Whole blocks

The remedy is the same as in [project 09, Section 2](../09_bci-decoder-evaluation-cross-validation/CONCEPTS.md): ask what will be *new* in reality. In reality, a whole new card is new. So whole cards (or whole runs) move to the test, with all of their calls.

And everything that learns has to stay on the training side: weights, filters, invented examples, borders. That's easy to say. But in this project, more steps learn something than in any other one before. So write them down in a list.

**In BCI:** one letter is one block. Its flashes stay together, even if it means that the folds aren't equally large.

**🔒 Milestone 3 — your split.** How many flashes does one of your epochs overlap with? What's your block: a letter or a run, and why? Make a list of everything in your chain that's learned from data. In which function does each of these steps happen, and does it ever see the test block? Then, as an experiment: how different is the result if you shuffle?

**A reviewer would ask:** "Are flashes of the same character in both training and test?"

**✏️ Exercise 3.1** · *Milestone 3 · core* — Nora has recordings of 24 cards with 10 rounds of 12 calls each. (a) How many calls are this, and how many twitches? (b) She makes six folds of whole cards. How many cards and how many twitches are in one test fold? (c) A call every 0.2 s, and pieces of 0.8 s: with how many later calls does a piece overlap? (d) A friend shuffles the *rounds* instead of the calls. Which of the two problems from 3.1 and 3.2 is solved by this, at least mostly, and which one isn't? (e) The filter of Section 5 is learned once on all data, "because it doesn't decide anything". What do you answer?

> ➡️ **Checkpoint: you now have everything for Milestone 3.** Optional practice for later: 3.2 (Part D).

---

## 4. Can you invent rare events?

*prepares **Milestone 4*** · 🔁 *Answer review question Q04 first, if it's still open.*

### 4.1 Four ways to a balance

**The question.** There are five times as many calls without a twitch. So should Nora balance the two classes before the program learns?

There are four common strategies:

- **Nothing.** Learn from the data as it is, and move the border afterwards.
- **Weights.** Every twitch counts five times in the loss.
- **Undersampling.** Throw away 80 % of the calls without a twitch.
- **Oversampling.** Copy the twitches, or *invent* new ones.

For a logistic regression, the first three say nearly the same thing. Weights tell the model: "behave as if twitches were as frequent as the others." This multiplies the odds of each call by about 5, so it adds about $\ln 5 = 1.6$ to its score. All scores move up *together*. So the border changes, and the probabilities change, but not the order of the calls.

Undersampling says the same, but it pays a price for it: it throws information away. With 1,000 calls, 800 of which are thrown away, the model knows much less about what "no twitch" looks like.

So be clear about what you want to repair. If only the border is in the wrong place, move the border. It costs nothing.

### 4.2 Invented twitches

**SMOTE** is a clever form of oversampling. It doesn't copy. It takes a rare example, looks for one of its nearest rare neighbours, and places a new point somewhere on the line between the two. In a picture with two columns, this looks very reasonable: the gaps between the rare points are filled.

But look at what it assumes: that *everything between two real examples is also a real example*. For height and weight, that's fine. Between a person with 60 kg and one with 70 kg, there's one with 65 kg. For other things, it isn't. Between the letters "b" and "d", there's no letter.

### 4.3 The biggest trap of this project

Suppose that Nora first invents new twitches, and *then* divides everything into folds. I tried this with pure random numbers. There were no twitches at all, only random labels. So the truth is 0.50:

| ROC-AUC in pure noise | nearest neighbours | logistic regression |
|---|---|---|
| first SMOTE, then split | 0.80 | 0.69 |
| first split, then SMOTE | 0.51 | 0.51 |

Out of nothing, a "decoder" with 0.80! The reason is easy to see: an invented point in the test lies exactly between two points, and at least one of them is probably in the training data. That's why the brief insists on a pipeline that does everything *inside* the training fold. And the test fold always keeps its natural ratio, because reality isn't balanced either.

**In BCI:** with 16 channels and 20 time points, each trial is a point in a space with 320 dimensions. "Neighbour" means something different there than in a picture with two columns.

**🔒 Milestone 4 — the comparison.** Before you run it: which of your four strategies should have nearly the same PR-AUC, and why? Where do you expect a difference? For your paragraph on SMOTE, take two real target epochs of one person, in which the P300 doesn't come at exactly the same time. Draw both, and the line in the middle between them. Does it look like a response of this brain? What would a decoder learn from it?

**A reviewer would ask:** "Does resampling happen before or after the split?"

**✏️ Exercise 4.1** · *Milestone 4 · core* — (a) A logistic regression without weights says $p = 0.30$ for a call. By which factor do weights of 5 multiply the odds (roughly), and which probability comes out? (b) Two calls have 0.30 and 0.20 without weights. Which one has the higher value with weights? (c) Nora undersamples 1,200 calls with 200 twitches until both classes are equally large. How many calls are left? (d) Two rare points are at (2, 10) and (6, 4). Where could SMOTE place a new one? Name two places. (e) In the test fold, somebody has also balanced the classes. The precision rises from 0.35 to 0.73. What do you say?

> ➡️ **Checkpoint: you now have everything for Milestone 4.** Optional practice for later: 4.2 (Part D).

---

## 5. How do you find the face behind the noise?

*prepares **Milestone 5***

### 5.1 A piece becomes a list of numbers

**The question.** A second of film is a lot of data. What does the program get to see?

Nora's camera delivers 250 numbers per second for each point on the face. But a twitch is slow. It rises and falls within 300 ms. So you lose nothing if you take the mean of every 50 ms. That makes 20 numbers per point instead of 250. With 16 points, each call becomes a list of 320 numbers.

Two things to remember. Take the *mean* of each piece, and not simply every twelfth value, otherwise you get aliasing again. And 320 numbers are still a lot if there are only 200 twitches. An ordinary LDA would collapse here. That's why **shrinkage** belongs to it, as in [project 09, Section 4](../09_bci-decoder-evaluation-cross-validation/CONCEPTS.md): with few examples, it doesn't trust the quiet directions.

This simple recipe (means over time, then LDA with shrinkage) is the classic for P300, and it's hard to beat.

### 5.2 Two cameras and a flickering lamp

Now a better idea. Above the table, a lamp is flickering, and the camera sees its light everywhere on the face. At the corner of the mouth, there's the twitch *plus* three times the flicker. On the forehead, there's *only* three times the flicker. What would you do?

Subtract them! Mouth minus forehead leaves the pure twitch. That's a **spatial filter**: a weight for each point on the face, here +1 and −1. You know this from CSP in B04.

CSP looked for filters in which the *power* differs between two classes. For a twitch, we need something else: it always has the same shape at the same time. So we look for a filter in which the **mean response to the card** is as strong as possible, compared with **everything** that the camera sees. This is the idea of **xDAWN**:

$$\text{largest value of } \frac{w^T S w}{w^T C w}$$

$w$ is the list of weights. $S$ describes the power of the mean response, and $C$ the power of the whole recording. You've already solved such a ratio of two variances in B04, Section 1: it's a generalized eigenvalue problem, and the program for it is the same. You get several filters, sorted by quality, and you keep the best few. The LDA then works with these instead of the 16 points, so the list of numbers becomes much shorter.

### 5.3 When answers lie on top of each other

There's one more detail, and it gives xDAWN its special value. Sometimes the row of your card is called, and the very next call is its column. Then two twitches overlap. What does the "mean response" look like in this case?

Take a tiny example. A twitch has the heights (2, 1) in two consecutive moments. Two calls for your card come directly one after the other. Then the camera sees:

| Moment | from call 1 | from call 2 | together |
|---|---|---|---|
| 1 | 2 | | 2 |
| 2 | 1 | 2 | 3 |
| 3 | | 1 | 1 |

If you cut out the pieces and take the mean, you get for call 1 (2, 3), for call 2 (3, 1), so a mean of (2.5, 2). That's wrong! But you know *when* the calls were. So write it down as equations: $a = 2$, $a + b = 3$, $b = 1$. The solution is $a = 2$ and $b = 1$, the true twitch. With thousands of calls, this becomes one large system of equations, solved with least squares. So xDAWN first untangles the answers, and only then looks for the filter.

**In BCI:** in a speller, the flashes come every 125 to 250 ms, and the answer of the brain lasts almost a second. So nearly all answers overlap.

**🔒 Milestone 5 — two decoders.** Which time window and which step do you choose for the means, and how many numbers per epoch does this make? How many target epochs do you have for learning? Where in your pipeline is xDAWN learned? Draw the first filter as a *pattern* (B04, Section 3 explains the difference): is it where you'd expect a P300? And then the comparison: one value per person and method, tested across people.

**A reviewer would ask:** "Is the spatial filter refitted in every training fold?"

**✏️ Exercise 5.1** · *Milestone 5 · core* — (a) 8 channels, a window from 0 to 800 ms, one mean per 40 ms. How many numbers does an epoch have? And how many after xDAWN with 3 filters? (b) Two channels: mouth = twitch + 2 × flicker, cheek = 1 × flicker. With which weights does the flicker disappear? (c) A twitch has the heights $(a, b)$ at two moments, and two calls follow each other directly. The camera sees 3, 5, 2. Calculate $a$ and $b$. (d) What does the simple mean of the two pieces give? (e) A colleague learns xDAWN on all data and only the LDA inside the folds. The filter "has only seen the labels a little". What's the problem?

> ➡️ **Checkpoint: you now have everything for Milestone 5.** Optional practice for later: 5.2 and 🔥 5.3 (Part D).

---

## 6. From twitches to the card

*prepares **Milestone 6***

### 6.1 Many weak hints

**The question.** A single call tells you almost nothing. How can Nora still find the card?

She repeats the calls and adds up. In each **round**, every row and every column is called once. For each row, she keeps a running sum of its scores. The row with the card gets a bit more in each round, on average, and the others don't:

![Six lines over nine rounds, each one the running sum of a row's scores. At first, they cross. After about six rounds, the orange line of row 3 is clearly ahead of all others.](img/race.svg)

Why add up, and not multiply or vote? Because the score of an LDA or a logistic regression is a **log-odds**. Independent hints multiply their odds (4 : 1 and 3 : 1 together make 12 : 1). And when you multiply odds, you *add* their logarithms. So the sum is the right way to put independent hints together, as in project 09, Section 9.3.

How fast does this get better? After $k$ rounds, the lead of the right row has grown by the factor $k$, and the random scatter only by $\sqrt{k}$. So the distance grows with $\sqrt{k}$. That's the same root as for averaging, because adding up and averaging are the same thing here.

### 6.2 Row times column

In the end, Nora takes the best row and the best column. The card lies where they cross. So 12 questions are enough for 36 cards!

But both have to be right. If the row is right in 92 % of the cases, and the column as well, then the card is right in only $0.92 \cdot 0.92 = 84$ %. Here's the simulation (with the weak camera from Section 1):

| Rounds | Row right | Card right |
|---|---|---|
| 1 | 45 % | 20 % |
| 3 | 69 % | 47 % |
| 5 | 82 % | 66 % |
| 8 | 92 % | 84 % |
| 10 | 95 % | 90 % |
| 15 | 99 % | 97 % |

Look at the first line. The camera with an ROC-AUC of 0.76 finds the card in only one of five cases after one round. But a coin would only find it in one of 36! And after ten rounds, the same weak camera is right in nine of ten cases.

**In BCI:** that's why a speller flashes each letter so many times. The curve of this table for each of your people is the most important picture of the project.

**🔒 Milestone 6 — from flashes to letters.** How do you find out which flashes belong to which row and which column? What exactly do you add up: scores or probabilities, and why? Draw the curve for each person over the number of rounds. Is the card accuracy about the square of the row accuracy, as it should be if the errors were independent? If not, what does this tell you?

**A reviewer would ask:** "How many repetitions did you need for 90 %, and for how many of your subjects was this possible at all?"

**✏️ Exercise 6.1** · *Milestone 6 · core* — The scores of six rows in three rounds:

| Row | Round 1 | Round 2 | Round 3 |
|---|---|---|---|
| 1 | 0.4 | −0.2 | 0.1 |
| 2 | 1.3 | −0.8 | 0.2 |
| 3 | 0.2 | 1.1 | 0.9 |
| 4 | −0.6 | 0.3 | −0.4 |
| 5 | 0.9 | 0.7 | −0.1 |
| 6 | −1.0 | 0.1 | 0.5 |

(a) Which row is ahead after one round, and which one after three? (b) How large is its lead over the second one after three rounds? (c) The scores are log-odds differences, so a lead of $\ln 2 = 0.7$ means 2 : 1. Is Nora sure now? (d) In round 1, she would have chosen row 2. What does this say about the decision after a single round? (e) Somebody suggests counting in how many rounds each row was the best, and letting the majority decide. What's lost this way?

**✏️ Exercise 6.2** · *Milestone 6 · quick* — (a) The row is right in 90 % of the cases, and the column in 95 %. How often is the card right? (b) Nora wants 95 % for the card. How good do row and column have to be if both are equally good? (c) After 4 rounds, the distance between the right row and the others is 2 scatters. After how many rounds is it 4?

> ➡️ **Checkpoint: you now have everything for Milestone 6.** Optional practice for later: 6.3 (Part D).

---

## 7. When is it enough?

*prepares **Milestone 7***

### 7.1 Speed or certainty

**The question.** After 15 rounds, Nora is right in 97 % of the cases. But it takes 50 seconds, and the audience is yawning. After 3 rounds, it takes 14 seconds, and every second card is wrong. What's the best number?

"Best" needs a price for both. So let's say: one round lasts 3 seconds, and the pause between two cards 5 seconds. If the card is wrong, the audience laughs, Nora apologizes for 20 seconds, and she has to *begin again*. With the probability $P$ of being right and the time $T$ for an attempt, the mean time until a right card is:

$$\frac{T + (1 - P) \cdot 20}{P}$$

Where does this come from? On average, she needs $1/P$ attempts until one of them is right. Each attempt costs $T$, and with the probability $1 - P$, the apology comes on top.

![Two curves over the number of rounds. On the left, the share of right cards rises from 20 to 97 percent. On the right, the seconds per right card fall steeply, reach their lowest point of 38 at 7 rounds, and then rise slowly.](img/cost.svg)

On the left, more is always better. On the right, there's a valley: at 7 rounds, it takes 38 seconds per right card, although only 79 % of the cards are right at the first attempt. And if an error costs more than 20 seconds, the valley moves to the right. So there's no "right number of rounds" without a price for errors. You know this from the threshold in project 06.

### 7.2 Not the same for everybody

So far, Nora always does the same number of rounds. But look at the race in Section 6 again. Sometimes the lead is clear after 4 rounds, and sometimes, two rows are neck and neck after 10. Why should the easy cards wait for the difficult ones?

**Dynamic stopping** means: after each round, look at the **lead**, the distance between the best and the second-best sum. If it's larger than a limit, stop. If not, go on, up to a maximum number of rounds. In the simulation:

| Rule | Rounds | Card right | Seconds per right card |
|---|---|---|---|
| always 7 rounds | 7.0 | 79 % | 38 |
| stop at a lead of 2 | 6.5 on average | 86 % | 31 |

It's faster *and* more often right! That sounds like magic, but the time is only distributed better: short for the clear cases, long for the unclear ones.

And the lead has a meaning. If the scores are honest log-odds, a lead of 2 means: the first one is $e^2 = 7$ times as probable as the second one. So the limit is nothing else than "how sure do I want to be?"

### 7.3 Who chooses the limit?

The limit is a knob, so it learns from data. With a limit of 2, the time was the shortest in the *training* data. You have to measure what it's worth with *new* cards, or with new people. In my simulation with 40,000 training cards, the result was the same there (31 seconds). With only 30 training cards, something typical happened: the limit that it found was still good, but the time that it *believed* was 30 seconds on average, and the real one was 33. So the knob can be chosen with little data, but the promise can't.

**In BCI:** in a real speller, the cost of an error is different from Nora's. What does a person have to do when the wrong letter appears? That's your first task in this milestone.

**🔒 Milestone 7 — your price and your limit.** Write down step by step what happens after a wrong letter in your speller. How many additional selections does it cost, and can these go wrong as well? Turn this into a formula for the expected time per *correct* letter. From which accuracy on does the speller work at all? Draw the time against the limit on your training data. How flat is the valley? And then the one number on held-out data.

**A reviewer would ask:** "On which data was the stopping threshold chosen?"

**✏️ Exercise 7.1** · *Milestone 7 · core* — One attempt lasts 24 seconds with $P = 0.80$, or 32 seconds with $P = 0.95$. (a) Calculate the time per right card for both, if an error costs 20 seconds. (b) And if an error costs 60 seconds? Which one do you choose in each case? (c) Why is the time per right card for $P = 0.20$ so terrible, although an attempt only takes 8 seconds? (d) The lead after round 5 is 3.0, in log-odds. How many times as probable is the first row, compared with the second one? (e) Why does a rule that only looks at the lead still need a maximum number of rounds?

> ➡️ **Checkpoint: you now have everything for Milestone 7.** Optional practice for later: 7.2 and 🔥 7.3 (Part D).

---

## 8. How fast is it really?

*prepares **Milestone 8***

### 8.1 Three numbers for speed

**The question.** Nora does 7 rounds, somebody else 4. How can you compare them with a single number?

There are three candidates, and each of them tells another part of the story:

- **Cards per minute:** simple, but it doesn't notice errors.
- **Time per right card:** honest, but it depends on the price that you've chosen for errors.
- **Bits per minute** (the ITR from [B04, Section 8](../B04_motor-imagery-bci-csp/CONCEPTS.md)): comparable with other systems, but it assumes that all errors are equally bad and that a perfect correction would exist.

With 36 cards, a perfect answer is worth $\log_2 36 = 5.2$ bits. With 90 % right answers, 4.2 bits are left.

### 8.2 The forgotten pause

Look at what the pause of 5 seconds between two cards does:

| Rounds | Bits per minute without the pause | with the pause |
|---|---|---|
| 3 | 9.6 | 6.2 |
| 5 | 10.1 | 7.6 |
| 6 | 9.9 | 7.8 |
| 10 | 8.4 | 7.2 |

Without the pause, 5 rounds look best, with 10 bits per minute. That number would be printed in the paper, and nobody in the audience would ever experience it. With the pause, it's 7.8 at most, and the best number of rounds is 6. So the pause doesn't only change the result. It also changes the *decision*: if every start costs something, it's worth staying longer.

### 8.3 Nobody is the average

Some faces twitch strongly, others hardly at all. A mean over ten people hides exactly those for whom the system doesn't work. So draw one line or one point for each person, and also look at the worst one.

**In BCI:** the same three numbers, per person. And write down for each of them whether the pause is included.

**🔒 Milestone 8 — the table.** For each person: letters per minute, letter accuracy and bits per minute, for the fixed number and for the dynamic rule. Is the pause between the letters included, and how long is it in your dataset? Was the fixed number also chosen on the training data? (Otherwise the comparison isn't fair.) Then sort the people by how much the dynamic rule helps them. What do those at the top have in common?

**A reviewer would ask:** "Does your ITR include the time between characters?"

**✏️ Exercise 8.1** · *Milestone 8 · core* — (a) With 90 % accuracy, a card is worth 4.2 bits. An attempt takes 25 seconds plus a pause of 5 seconds. Calculate the bits per minute with and without the pause. (b) System A: 4 cards per minute, 60 % right. System B: 2.5 cards per minute, 96 % right. How many right cards per minute does each have? (c) Each wrong card costs 20 additional seconds. Who's better now? (Calculate the time per right card.) (d) The mean over ten people is 8 bits per minute. Two people have less than 1. What belongs into the report? (e) Why isn't it fair to compare the dynamic rule with "always 15 rounds"?

> ➡️ **Checkpoint: you now have everything for Milestone 8.** Optional practice for later: 8.2 and 🔥 8.3 (Part D).

---

## 9. What do you recommend, and to whom?

*prepares **Milestone 9***

### 9.1 Another audience

**The question.** The trick works wonderfully in the theatre school. Now Nora is invited to a retirement home. What changes?

Perhaps the twitch is half as strong there. Then the same program behaves like this:

| Rounds | theatre school | half as strong |
|---|---|---|
| 5 | 66 % | 24 % |
| 10 | 90 % | 41 % |
| 15 | 97 % | 55 % |

Half the strength doesn't mean half the accuracy, and it doesn't mean twice the time either. Because of the root, you'd need *four times* as many rounds for the same result. Something that was fast and reliable is suddenly useless. And nobody can read this from the numbers of the theatre school.

### 9.2 What belongs into a recommendation

A memo isn't a report. It's for somebody who has to decide tomorrow and has five minutes. So:

1. **The recommendation first**, in one sentence.
2. **One number that means something to the reader:** "about 40 seconds per right card", with the range from the best to the worst person.
3. **What you've compared it with**, and by how much it's better.
4. **What it costs:** how long is the calibration, how tiring is it, which equipment?
5. **For whom it isn't proven.** This sentence is the one that builds trust.

**In BCI:** most public P300 datasets were recorded with healthy students. The speller is meant for people who can't move. Their P300 is often weaker or later, they get tired faster, and some can't fix their eyes on a letter. So "recommended for patients" needs evidence *with* patients.

**🔒 Milestone 9 — your memo.** Which decoder, which strategy against the imbalance, which stopping rule? If two of them are equally good, which one is simpler? Which expected time per correct letter do you promise, and to how many of ten people? What should the team measure in the first session with a patient to find out whether your numbers are valid there? And which of your results would you not bet on?

**A reviewer would ask:** "What would you do for a person for whom 15 repetitions aren't enough?"

**✏️ Exercise 9.1** · *Milestone 9 · core* — (a) For one person, 6 rounds are enough. For another one, the twitch is only 0.6 times as strong. About how many rounds do they need for the same accuracy? (b) Rewrite this sentence for a clinic: "We achieved a PR-AUC of 0.58 and an ITR of 11.2 bits/min." (c) Method A needs 38 seconds per right letter, method B 36. B needs 20 minutes of calibration, and A 5. Somebody writes 30 letters per day. Which one do you recommend? (d) The dataset has 10 healthy people. Which sentence has to be in the memo? (e) Name two things that get worse during a long session, and say in which direction they move your numbers.

> ➡️ **Checkpoint: you now have everything for Milestone 9.** Do it, then Part C. Optional practice for later: 🔥 9.2 (Part D).

---

# Part C — Readiness self-test

Answer in your own words, without this document. There are no answers here: if you can't answer one, read the section again.

1. Why is a program with 84 % accuracy worthless here? (§1)
2. Which two questions do recall and precision answer? (§1)
3. What does the ROC-AUC not notice if the targets become rarer? (§2)
4. Why may flashes of the same letter not be in both training and test? (§3)
5. What does SMOTE assume about the space between two examples? (§4)
6. How can a decoder reach 0.80 in pure noise? (§4)
7. What does xDAWN maximize, and how is this different from CSP? (§5)
8. Why does xDAWN have to untangle the answers first? (§5)
9. Why do you add up the scores over the rounds? (§6)
10. Why is the letter accuracy lower than the row accuracy? (§6)
11. Why can dynamic stopping be faster and better at the same time? (§7)
12. How does the pause between two letters change the best number of rounds? (§8)

---

# Part D — More practice (optional)

No milestone needs this part, and it doesn't count in the evaluation. It's for the days when you want to go deeper, or when you want to know whether you have really understood something.

- **When?** Best a few days after the milestone. Then you have to remember the idea instead of copying it from the page you have just read.
- **Which?** Pick what interests you. The number shows the section with the theory, the tag shows the milestone.
- **How long?** ✏️ on paper: 5 to 20 minutes. 💻 a small simulation with invented data: 20 to 40 minutes. 🔥 extra hard: it needs several ideas at once, so plan up to an hour.
- **Stuck?** Every 🔥 exercise has a hidden hint. All answers are in the last part of [CONCEPTS_answers.md](CONCEPTS_answers.md).

## Optional exercises

**✏️ Exercise 1.2** · *Milestone 1 · optional* — **Three liars.** In 600 calls, there are 100 twitches. Program A always says "no", B always says "yes", and C rolls a die and says "yes" if it shows a six.

1. Calculate accuracy, recall and precision for all three (on average for C).
2. The *balanced accuracy* is the mean of the recall for both classes. What do the three get?
3. Which single number exposes all three of them?
4. Invent a program with a precision of 100 % that's still useless.

**💻 Exercise 2.3** · *Milestone 2 · optional* — **Two curves.** Draw scores from two bell curves with the distance 1, once with a share of 1 in 6 and once with 1 in 100.

1. Draw the ROC curve and the PR curve for both. Which pair of curves lies on top of each other?
2. Calculate both areas and compare them with the table in Section 2.2.
3. Repeat it 50 times with only 20 twitches each. Which of the two areas scatters more?
4. What does this mean for the comparison of two decoders in a dataset with few targets?

**✏️ Exercise 3.2** · *Milestone 3 · optional* — **The border.** A recording consists of calls every 0.25 s, and each piece is 1 s long. Somebody takes the first 1,000 calls for training and the rest for testing.

1. Which pieces share data across the border?
2. How many calls would you leave out so that this can't happen any more?
3. Before that, the recording was filtered with a zero-phase filter. Why does the border become blurred by this, and how wide is it now?
4. In which cases is it enough to leave out a few calls, and when do you need whole blocks?

**💻 Exercise 4.2** · *Milestone 4 · optional* — **A miracle from noise.** Create 600 trials with 40 random numbers each, and choose 100 of them at random as "targets".

1. Write SMOTE yourself: choose a rare point, one of its 5 nearest rare neighbours, and a random point on the line between them.
2. First oversample, then split into five folds. Which ROC-AUC do you get with nearest neighbours?
3. First split, then oversample inside the training folds. And now?
4. Replace SMOTE by simple copies. Is the leak larger or smaller? Explain why.

**✏️ Exercise 5.2** · *Milestone 5 · optional* — **Untangle it.** A twitch has the heights $(a, b, c)$ in three consecutive moments. There are calls for the card at the moments 1, 2 and 5. The camera sees at the moments 1 to 7: 4, 10, 8, 2, 4, 6, 2.

1. Write down the seven equations.
2. Find $a$, $b$ and $c$.
3. What does the simple mean of the three pieces give? By how much is it wrong?
4. Now the calls come at a perfectly regular rhythm, one at each moment. Why can't you find the twitch any more? What does this mean for the order of the flashes in a speller?

**💻 Exercise 6.3** · *Milestone 6 · optional* — **The race.** Simulate Nora's trick: scores with the mean 1 for the right row and column and 0 for all others, each with a spread of 1.

1. Reproduce the table in Section 6.2 up to 15 rounds.
2. Show with a picture that the accuracy only depends on $d \sqrt{k}$. ($d$ is the distance, and $k$ is the number of rounds.)
3. Now let the scatter of a row be similar in neighbouring rounds (correlation 0.5). What happens to the curve?
4. In which real situation would this happen?

**💻 Exercise 7.2** · *Milestone 7 · optional* — **Stop in time.** Extend the simulation with dynamic stopping.

1. Draw the time per right card against the limit for the lead. Where's the valley?
2. Compare with the best fixed number of rounds. How much time do you save?
3. Choose the limit with only 30 training cards, 100 times. How much does it scatter, and how much time do you lose compared with the best limit?
4. Let some cards be easier than others. Does the advantage of the dynamic rule become larger or smaller?

**✏️ Exercise 8.2** · *Milestone 8 · optional* — **Other tables.** 36 cards can also be arranged in 4 rows and 9 columns, or called one by one.

1. How many calls does a round have for 6 × 6, 4 × 9, 2 × 18 and for single cards?
2. Show that for a given number of cards, the square has the fewest calls per round.
3. In the same time as 12 rounds of 6 × 6, you get 4 rounds of single cards. In a simulation, the card was right in 94 % and 47 % of the cases. Explain the difference.
4. The P300 is stronger the rarer the event is. Which arrangement does this speak for, and why is there a conflict?

## Extra hard

**🔥 Exercise 2.4** · *Milestone 2 · extra hard* — **The rare and the very rare.** The share of targets is $\pi$. A border has the recall $r$ and the false alarm rate $f$.

1. Show that the precision is $\pi r/(\pi r + (1 - \pi) f)$.
2. Show that the ROC curve doesn't depend on $\pi$, but that the precision of every point on it does.
3. The scores are bell curves with the distance $d$ and a spread of 1. Which $d$ do you need for a recall of 50 % with a precision of 50 %, if $\pi = 1/6$? And if $\pi = 1/100$?
4. Prove that the ROC-AUC is the probability that a random target has a higher score than a random non-target.
5. Construct two decoders: A has the higher ROC-AUC, and B has the higher PR-AUC. Describe the curves in words.
6. Which of the two would you take for a speller in which the scores are added up over 10 rounds? Think carefully.

<details>
<summary>Hint</summary>

For 3, a recall of 50 % means that the border is exactly at d. For 5, think of a decoder that recognizes a few targets with absolute certainty.

</details>

**🔥 Exercise 5.3** · *Milestone 5 · extra hard* — **The best filter in one line.** The signal is $x(t) = a \cdot s(t) + n(t)$. The vector $a$ says how strongly each channel sees the twitch $s$, and $n$ is noise with the covariance $N$, independent of $s$. The power of $s$ is 1.

1. Show that the covariance of the whole signal is $C = a a^T + N$.
2. The ratio of xDAWN is now $(w^T a)^2/(w^T C w)$. Show that $w = C^{-1} a$ maximizes it.
3. Show that $w = N^{-1} a$ points in the same direction. So it doesn't matter whether the twitch itself is part of the denominator.
4. Two channels with $a = (1, 0)$. The noise in both has the variance 9, and the correlation is 0.9. Calculate $w$ and the ratio with and without the second channel. (Use $N$.) The second one doesn't see the twitch at all. Why does it get a weight?
5. Compare with an LDA on the same channels at the time of the peak. What do you notice?
6. Suppose that CSP compares calls with and without a twitch. Which filter would it find here? And which information would it throw away afterwards?

<details>
<summary>Hint</summary>

For 2, substitute v = C^(1/2) w, then it's a question about the angle between two vectors. For 3, multiply N⁻¹a by C.

</details>

**🔥 Exercise 7.3** · *Milestone 7 · extra hard* — **Twice as fast.** There are only two rows left. In each round, the lead of the right one changes by $L = d (x_1 - x_2)$, where $x_1$ has the mean $d$, $x_2$ has the mean 0, and both have a spread of 1. The sum of all $L$ is the log-odds for row 1.

1. Show that $L$ has the mean $d^2$ and the variance $2 d^2$.
2. Fixed number of rounds: how many do you need with $d = 1$ for 95 % right decisions?
3. Dynamic: you stop as soon as the sum is above $A$ or below $-A$. Explain why $A = \ln 19$ leads to about 95 % right decisions.
4. At the stop, the sum is $+A$ in 95 % of the cases and $-A$ in 5 %. So what's its mean? Use the mean per round to estimate the average number of rounds.
5. Compare with question 2. In a simulation, it was 3.9 rounds instead of your estimate, with 97.7 % right decisions. Where does the difference come from?
6. The average has fallen. But every tenth decision needs 7 rounds or more, so longer than the fixed number. What does this mean for a user?

<details>
<summary>Hint</summary>

For 3, a log-odds of ln 19 means 19 : 1. For 4, the mean of the sum is the mean number of rounds times the mean per round.

</details>

**🔥 Exercise 8.3** · *Milestone 8 · extra hard* — **Errors have neighbours.** In a speller with 6 × 6 letters, the row and the column are each right with the probability $r$, independently.

1. Show that among all *wrong* letters, the share $2 r/(1 + r)$ lies in the same row or the same column as the right one. Calculate it for $r = 0.9$.
2. The ITR formula assumes that all 35 errors are equally frequent. Is the real information larger or smaller than the formula says? Calculate the bits for $r = 0.9$ exactly, and compare.
3. You may arrange the letters freely. How would you use this knowledge?
4. A language model says: after "TH", an "E" is ten times as probable as an "O". How do you put this into the running sums, and how many rounds is it worth if a round brings a lead of 1 on average?
5. When does this help harm the user? Think of a name such as "Thorsten".

<details>
<summary>Hint</summary>

For 2, the row and the column are two independent channels with 6 options each. Their bits add up.

</details>

**🔥 Exercise 9.2** · *Milestones 1–9 · extra hard* — **Check the report.** Exactly one of these statements from an invented paper about a P300 speller is fine. Find it, and explain for each of the others what's wrong.

> **A.** "Our decoder reaches an accuracy of 84.5 % for single flashes, so most letters are recognized after one flash."
>
> **B.** "We balanced the classes with SMOTE and then performed a 10-fold cross-validation (ROC-AUC 0.94)."
>
> **C.** "ROC-AUC was 0.78 in the speller with 36 letters and also 0.78 with 100 letters. So both spellers are equally good."
>
> **D.** "With class weights, the ROC-AUC rose from 0.780 to 0.781. So the imbalance was the main problem."
>
> **E.** "The limit for dynamic stopping was the one that gave the highest ITR on the test data."
>
> **F.** "With the limit chosen on other participants, the ten test participants needed 5.8 rounds on average (fixed: 8) and spelled 88 % of the letters correctly (fixed: 87 %). Including a pause of 4 seconds, the time per correct letter fell for eight of the ten."
>
> **G.** "The ITR was 31 bits/min. The pause of 5 seconds between the letters was left out, since it has nothing to do with the brain."
>
> **H.** "Ten healthy students achieved 92 %. So the system is ready for patients with ALS."

1. Which statement is fine, and what makes it good?
2. What's wrong with the others?
3. For B: which simple experiment would show the authors their mistake?
4. For A: about which letter accuracy would you expect after one round?

<details>
<summary>Hint</summary>

Ask for each sentence on which level it's measured: flash, letter, minute, or person.

</details>
