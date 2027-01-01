# 19 — Concepts: Happy or not? (classifying texts)

Companion to [the brief](19_nlp-sentiment-analysis-movie-reviews.md). Answers to the ✏️ exercises: [CONCEPTS_answers.md](CONCEPTS_answers.md).

## How to use this document

Read a section right before the milestone it belongs to, then go to your notebook. The study path in A1b shows the order.

There's hardly any new mathematics here. What's new is the data: a text isn't a table, and you have to decide yourself how it becomes one. From earlier projects, you need logistic regression ([project 06, Section 3](../06_logistic-regression-customer-churn/CONCEPTS.md)), regularization ([project 12, Sections 3 and 4](../12_regularization-hyperparameter-tuning-housing/CONCEPTS.md)) and the rules about leaks ([project 07, Section 7](../07_feature-engineering-loan-approval/CONCEPTS.md)).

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
| 1 Preprocessing | What does a computer read? | tokens, stop words, stems, one change at a time | 1 |
| 2 First baseline | How does a note become a row of numbers? | bag of words, naive Bayes | 2 |
| 3 TF-IDF | Which words deserve attention? | rare words, length, weighting | 3 |
| 4 N-grams | What about the order of the words? | pairs, exploding tables | 4 |
| 5 Vocabulary | What's in a table full of zeros? | sparse tables, reading weights | 5 |
| 6 Negation | What happens to "not good"? | blind spots, test pairs | 6 |
| 7 Comparison | Three ways to draw a line | log loss, hinge loss, fair tuning | 7 |
| 8 Errors | Why was it wrong? | reading, sorting, counting | 8 |

## A1b. Study path (what to do, in which order)

| Step | Read | ✏️ core | ✏️ quick | Then do |
|---|---|---|---|---|
| 1 | §1 | 1.1 | – | **Milestone 1** |
| 2 | §2 | 2.1 | 2.2 | **Milestone 2** |
| 3 | §3 | 3.1 | – | **Milestone 3** |
| 4 | §4 | – | 4.1 | **Milestone 4** |
| 5 | §5 | 5.1 | – | **Milestone 5** |
| 6 | §6 | 6.1 | – | **Milestone 6** |
| 7 | §7 | 7.1 | – | **Milestone 7** |
| 8 | §8 | 8.1 | – | **Milestone 8**, then Part C |

## A2. Prerequisite check (3 min)

1. ✏️ The odds for "happy" are 3 : 1, and a second, independent hint says 2 : 1. What are the odds with both?
2. ✏️ A logistic regression has the score $z = 0$. Which probability does it give?
3. ✏️ Why does a regression with 5,000 columns and 300 rows need a brake?

## A3. Reading list (only if you want a second explanation)

| Topic | Source | Where |
|---|---|---|
| Naive Bayes and sentiment | Jurafsky & Martin, *Speech and Language Processing* (free online) | the chapter on naive Bayes. It's the best start |
| TF-IDF | the scikit-learn user guide | "Text feature extraction" |
| Linear models on text | Joachims (1998), on support vector machines for text categorization | the part on why it works with so many columns |
| Testing negation | Ribeiro et al. (2020), *CheckList* (ACL) | the idea of small test pairs |

---

# Part B — Concepts

**The example.** Ada runs a small campsite. At the exit, there's a guest book, and for every guest, she also knows whether they've booked again. She'd like to have a program that reads a new note and says whether this guest was happy. That way, she could call the unhappy ones. Here are her first six notes:

| Note | Came back? |
|---|---|
| quiet place, good showers | yes |
| good place, very quiet | yes |
| good food | yes |
| loud place, bad showers | no |
| bad food, not good | no |
| loud, very loud | no |

You can calculate many things with these six by hand. For the larger numbers, I've let a computer invent thousands of such notes.

---

## 1. What does a computer read?

*prepares **Milestone 1***

### 1.1 From characters to words

**The question.** For a computer, a note is a long row of characters. What do you do with it before you can count anything?

You cut it into pieces, usually into words. These pieces are called **tokens**. That sounds simple, but every cut is a decision. Is "don't" one word, or two? Is "good!!!" the same as "good"? What about "WiFi", "wifi" and "Wi-Fi"?

Then there are the usual cleaning steps. Each of them does the same thing: it *merges* different spellings, so that they're counted together.

| Step | Example | What you gain | What you lose |
|---|---|---|---|
| lower case | Good → good | one word instead of two | "BAD" was shouted |
| no punctuation | good!!! → good | fewer strange tokens | the excitement |
| no stop words | the, a, is | a smaller table | see below |
| stemming | showers, showering → shower | one word instead of three | see below |
| lemmatization | better → good | real words instead of stumps | the comparison |

So each step is a bet: "the difference between these spellings doesn't matter for my question." Sometimes you win the bet, sometimes you don't.

### 1.2 Two famous lost bets

**Stop words** are words that are so frequent that they seem to say nothing. But look into the list before you use it. The one in scikit-learn has 318 words, and among them are *not*, *no*, *never*, *without*, *very*, *but* and *too*. For a search engine, that's fine. For Ada, "not good" becomes "good".

**Stemming** cuts off endings with simple rules. A well-known one, the Porter stemmer, turns "showers", "showering" and "shower" into "shower". Wonderful. But it also turns "general" and "generous" into "gener", and "past" and "paste" into "past". It doesn't know any meanings. It only knows endings.

And there's a third thing that has to go, and here nobody loses anything: rubbish. If notes come from a website, they contain pieces such as `<br />`. Without cleaning, "br" becomes one of the most frequent words.

### 1.3 One change at a time

Which steps help? Nobody can tell you in advance, because it depends on the texts and on the model. So you have to measure it. That's called an **ablation**: you take out one part, and look at what happens.

Three rules make the result trustworthy:

- **Change one thing only.** If you switch on lower case and stemming together and it gets better, you don't know why.
- **Use the same split every time.** Then both versions are judged by the same notes.
- **Know the noise.** Two versions hardly ever give exactly the same result. So how much is a lot?

The last one can be calculated. Suppose that there are 10,000 test notes, and two versions disagree on 400 of them. In 215 of these, the new version is right, in 185 the old one. That's a difference of 30 notes, so 0.3 points. Is this an improvement? If the two were equally good, each of the 400 would be a coin toss, with a spread of $\sqrt{400} = 20$. So 30 is 1.5 spreads. This happens by chance in 13 % of the cases. It's nothing that you should build on.

Note that the other 9,600 notes don't matter at all. Where both versions say the same, you can't learn which one is better.

**In BCI:** you know these bets from filtering. Each filter throws something away because you believe that it's noise. And you find out in the same way: switch off one step, with the same folds, and compare.

**🔒 Milestone 1 — your table.** Which version is your starting point, from which you switch on or off one step at a time? Or do you begin with everything, and take away one step at a time? Why can these two ways give different answers? For each step, write down your guess before you run it. And from which difference on do you call it "helps"?

**A reviewer would ask:** "Is the difference between these two rows larger than the noise?"

**✏️ Exercise 1.1** · *Milestone 1 · core* — (a) Cut this note into tokens, with lower case and without punctuation: `Good food!<br />NOT a quiet place, WiFi didn't work.` What do you do with the three difficult pieces? (b) Which of your tokens would disappear with the stop word list from Section 1.2, if it contains "not", "a" and "didn't"? Which guest does the note describe now? (c) A stemmer turns "careful" and "caring" into "care". In which note would that be a mistake? (d) Two versions disagree on 400 of 10,000 notes, and the new one is right in 260 of them. By how many points is it better, and how many spreads is this? (e) "Stemming improved the accuracy from 86.1 % to 86.3 %, so we use it." What's missing?

> ➡️ **Checkpoint: you now have everything for Milestone 1.** Optional practice for later: 1.2 (Part D).

---

## 2. How does a note become a row of numbers?

*prepares **Milestone 2***

### 2.1 A bag of words

**The question.** A classifier wants a table: one row per note, one column per feature. What are the columns?

The simplest idea that works: one column for **each word that occurs anywhere**. In the cell, you write how often the word occurs in this note:

| Column | bad food, not good | loud, very loud |
|---|---|---|
| bad | 1 | 0 |
| food | 1 | 0 |
| good | 1 | 0 |
| loud | 0 | 2 |
| not | 1 | 0 |
| very | 0 | 1 |
| place, quiet, showers | 0 | 0 |

(In the real table, every note is a row and every word a column. I've only turned it here so that it fits on a phone.)

This is called a **bag of words**. Imagine that you cut the note into words and throw them into a bag. You still know which words are in it and how many, but no longer in which order. "bad food, not good" and "good food, not bad" are the same bag. Remember this, it'll be important in Section 6.

### 2.2 Collecting hints: naive Bayes

Now the first classifier. It thinks like a detective who collects hints. Each word is a hint for "happy" or "unhappy". How strong is the hint of the word "quiet"?

Compare how often it's used by both groups. The happy guests have written 10 words, and 2 of them are "quiet". The unhappy ones have written 11 words, and none is "quiet". So "quiet" speaks for happy. But how strongly? If you divide $2/10$ by $0/11$, you get infinity. A single word that has never occurred in one group would decide everything on its own!

So you pretend that you've seen each word once more than you really have. There are 9 different words, so each group gets 9 additional words:

$$\frac{(2+1)/(10+9)}{(0+1)/(11+9)} = \frac{0.158}{0.05} = 3.2$$

"quiet" is about three times as frequent with happy guests. This trick is called **smoothing**.

Now a note has several words. If they were independent hints, you'd multiply their odds (project 09, Section 9.3). And instead of multiplying, we add the logarithms. So every word gets a **weight**, the logarithm of its ratio, and a note gets the sum:

![Bar chart of the weights of nine words. quiet 1.15, good 0.74 and place 0.46 point to happy. loud minus 1.34, bad minus 1.05 and not minus 0.64 point to unhappy. food, showers and very are close to zero.](img/weights.svg)

An example: "good food, very good" gives $0.74 + 0.05 + 0.05 + 0.74 = 1.59$. (I've used more digits than you see here.) So the odds are $e^{1.59} = 4.9$, and the probability of a happy guest is 83 %.

This method is called **naive Bayes**. It's *naive* because of one assumption: that the words are independent hints. Of course they aren't. Whoever writes "crystal" also writes "clear". Then the same hint is counted twice. That's why the probabilities of naive Bayes are often much too certain. But its *decisions* are surprisingly good, because for a decision only the sign of the sum matters.

### 2.3 The second classifier

A logistic regression uses the same table and also calculates a sum of weights. But it finds the weights in another way: not each word on its own, but *all together*, so that the sum fits as well as possible. If two words always come together, they share the weight. So nothing is counted twice.

Then why would anybody take naive Bayes? Because it only has to count. That works even with very few notes. In a simulation with 100 notes, naive Bayes was ahead by 2 points. With 1,000, the logistic regression was ahead by 1, and with 3,000 by 2. So the simple model with a wrong assumption wins as long as there's little data.

**In BCI:** you know this duel from project 09. LDA makes strong assumptions and needs few trials, and logistic regression makes fewer and needs more.

**🔒 Milestone 2 — your first numbers.** What does the laziest program get here (see project 18), and why is accuracy a fair measure in your dataset? For which of your two classifiers do you expect better *probabilities*, and how would you check this? Which kind of counts may a naive Bayes use, and which one does scikit-learn expect for texts?

**A reviewer would ask:** "Was the vocabulary built from the training notes only?"

**✏️ Exercise 2.1** · *Milestone 2 · core* — Use the weights from the picture (quiet 1.15, good 0.74, place 0.46, food, showers and very 0.05, not −0.64, bad −1.05, loud −1.34). (a) Calculate the sum for "quiet, but loud showers". The word "but" has never occurred. What do you do with it? (b) What are the odds and the probability for it? (c) Calculate the sum for "place not loud". What does naive Bayes think, and what does a human think? (d) Check the weight of "bad" with the counts: 0 times among the 10 happy words, and 2 times among the 11 unhappy ones. (e) Ada adds 50 notes in which every sentence appears twice by mistake. What happens to the probabilities of naive Bayes for such a note, and what to its decision?

**✏️ Exercise 2.2** · *Milestone 2 · quick* — (a) How many rows and columns does the table for Ada's six notes have? (b) How many of the cells are zero? (Count the different words of each note: 4, 4, 2, 4, 4, 2.) (c) A new note contains the word "mosquitoes". What does the finished table do with it?

> ➡️ **Checkpoint: you now have everything for Milestone 2.** Optional practice for later: 2.3 and 🔥 2.4 (Part D).

---

## 3. Which words deserve attention?

*prepares **Milestone 3***

### 3.1 Everywhere means nothing

**The question.** In long notes, the most frequent words are "the", "and" and "was". Should they get the largest numbers?

In a bag of words, they do. But a word that occurs in *every* note can't separate any two of them. A word that occurs in few notes says much more about these. So let's give each word a factor: large for rare ones, small for frequent ones.

How large? Count in how many of the $N$ notes the word occurs. That's its **document frequency**, df. Then the factor is

$$\text{idf} = \ln \frac{N}{\text{df}}$$

It's called **inverse document frequency**. If the word is in every note, it's $\ln 1 = 0$: the word disappears. If it's in one of 1,000 notes, it's $\ln 1000 = 6.9$. And why the logarithm? Without it, the word in one of 1,000 notes would count a thousand times as much. The logarithm turns "10 times as rare" into "one step more", always of the same size.

The library changes the formula a bit, so that nothing gets completely lost:

$$\text{idf} = \ln \frac{1 + N}{1 + \text{df}} + 1$$

For Ada's six notes: "good" is in 4 of them, so it gets 1.34. "loud" is in 2 and gets 1.85. "not" is in only one and gets 2.25.

### 3.2 Long notes and short ones

Then you multiply: the count in this note (**term frequency**) times the idf. That's **TF-IDF**.

One more problem: somebody who writes a page uses "good" ten times, and somebody else, who writes one line, only once. Was the first one ten times as happy? So in the end, each row is divided by its length (with Pythagoras), so that all rows have the length 1:

| | food | good | place | quiet | showers |
|---|---|---|---|---|---|
| quiet place, good showers | 0 | 0.40 | 0.47 | 0.56 | 0.56 |
| good food | 0.81 | 0.59 | 0 | 0 | 0 |

In the short note, "good" counts more than in the long one, because it's a larger part of what was said. And now you can compare notes: multiply two rows column by column, and add up. The result is between 0 (no word in common) and 1 (the same mixture of words).

Another knob is called *sublinear*: it replaces a count of 10 by $1 + \ln 10 = 3.3$. Because the tenth "loud" tells you less than the first one.

### 3.3 What TF-IDF doesn't know

It only knows how *rare* a word is, and not whether it's *useful*. It has never looked at the labels. The name of Ada's dog is rare, so it gets a large number, but it says nothing about happiness.

And here's a question that makes you think. A logistic regression can multiply each column by any weight it likes. So if you make a column twice as large, it takes half the weight, and nothing has changed. Then why does TF-IDF have any effect at all?

Because of the brake. Regularization punishes large weights (project 12). If a column has large numbers, a *small* weight is enough for the same effect. So rare words can have an influence more cheaply, and frequent ones pay more for it. TF-IDF doesn't change what the model *can* say. It changes what it *prefers* to say.

**In BCI:** it's the same with features of different units. Whoever scales them has decided which ones the brake hits hardest.

**🔒 Milestone 3 — before and after.** Look at two or three real words of your vocabulary: how has their weight changed between both tables? For your written explanation, think about three things: the frequency in one text, the frequency across all texts, and the length. Which of these three is the most important one for your texts, and how could you test this? (The library has a switch for each of them.) And should naive Bayes profit as much as logistic regression?

**A reviewer would ask:** "Was the idf calculated on the training data only?"

**✏️ Exercise 3.1** · *Milestone 3 · core* — (a) There are 1,000 notes. Calculate $\ln(N/\text{df})$ for words that occur in 1,000, 100, 10 and 1 of them. What do you notice? (b) A note consists of "very" three times and "quiet" once, with an idf of 1 for "very" and 2 for "quiet". Calculate the TF-IDF row, and bring it to the length 1. (c) How similar are "quiet place, good showers" and "good food" according to the table above? (d) The word "refund" occurs in 3 of 1,000 notes, and all three guests were unhappy. What does its idf know about this? (e) Somebody calculates the idf with all notes, including the test notes. Which information has leaked, and is it about the labels?

> ➡️ **Checkpoint: you now have everything for Milestone 3.** Optional practice for later: 3.2 and 🔥 3.3 (Part D).

---

## 4. What about the order of the words?

*prepares **Milestone 4***

### 4.1 Pairs as columns

**The question.** The bag has thrown away the order. Can you get a little of it back without giving up the table?

Yes: don't only count words, but also **pairs of neighbours**. "bad food, not good" then has the single words *bad*, *food*, *not*, *good*, and the pairs *bad food*, *food not*, *not good*. Such groups are called **n-grams**: single words are 1-grams or unigrams, pairs bigrams, and triples trigrams.

For the classifier, nothing changes. "not good" is simply one more column, with its own weight.

### 4.2 The price

But there are many pairs. With 10,000 different words, there are 100 million possible ones. Luckily, most of them never occur. But those that do are still a problem. I've created an artificial text in which a few words are very frequent, and most are rare, as in real language:

| Length of the text | different words | different pairs | different triples |
|---|---|---|---|
| 10,000 words | 4,600 | 9,700 | 10,000 |
| 100,000 words | 23,000 | 90,000 | 100,000 |
| 1,000,000 words | 57,000 | 770,000 | 990,000 |

Nearly every triple is new. In the longest text, 91 % of the pairs and 99 % of the triples occur *exactly once*. (In real texts, it's less extreme, because we repeat ourselves: "at the end of the" occurs often.)

What can a classifier learn from a column that has a 1 in a single note, and zeros everywhere else? At most one thing: to recognize this one note. That's learning by heart. So more n-grams bring more information, but also more chances to memorize. This is the old conflict from project 12, Section 2, with new clothes.

### 4.3 Brakes

- **`min_df`** throws away everything that occurs in fewer than, say, 5 notes. That's the most useful knob: it removes most columns and hardly any information.
- **`max_features`** only keeps the most frequent ones.
- **Regularization** keeps the weights of rare columns small on its own.

**In BCI:** if you add more and more combinations of features (pairs of channels, pairs of bands), the same explosion happens.

**🔒 Milestone 4 — accuracy against size.** What belongs on the two axes of your picture? At which point would you stop, and why isn't it simply the highest point? Which of your n-grams occur only once, and what happens to the accuracy if you throw them away? And how long does the training take for each size?

**A reviewer would ask:** "How many columns does this gain cost?"

**✏️ Exercise 4.1** · *Milestone 4 · quick* — (a) How many pairs and triples does a note with 8 words have? (b) Write down all pairs of "loud very loud". (c) With a vocabulary of 5,000 words, how many different triples are possible? (d) Your table has 800,000 columns, and 700,000 of them occur in only one note. What do you do? (e) A model with triples gets 99.9 % in training and 87 % in the test, and one with single words 93 % and 87 %. Which one do you take?

> ➡️ **Checkpoint: you now have everything for Milestone 4.** Optional practice for later: 4.2 (Part D).

---

## 5. What's in a table full of zeros?

*prepares **Milestone 5***

### 5.1 Store only what's there

**The question.** Suppose that Ada has 10,000 notes with 80 different words each, and the vocabulary has 50,000 words. Does this table fit into the memory of a laptop?

It has $10{,}000 \cdot 50{,}000$ cells, so 500 million. With 8 bytes each, that's 4 GB. But in each row, only 80 of 50,000 cells aren't zero. So 99.84 % of the table is zeros!

A **sparse** table doesn't store them. For each row, it only remembers the pairs "column and value". That's 800,000 pairs with about 12 bytes each: 10 MB instead of 4 GB. And it's not only smaller, but also faster: to calculate the sum of a note, you only need its 80 words.

One step destroys this at once. If you subtract the mean from every column, as a `StandardScaler` does, all zeros become small negative numbers. Then you have to store all of them, and the 4 GB are back. That's why text tables are never centred.

### 5.2 Reading the weights

A linear model on words has a wonderful property: you can read it. Every word has a weight, and the largest ones show you what the model pays attention to. But be careful when you read them:

- **A large weight isn't a large influence.** If a word occurs in three notes, it has hardly ever decided anything. The influence is the weight times how often the word occurs.
- **Words share.** If "crystal" and "clear" always come together, each of them gets half of the weight. So a small weight doesn't mean that the word is unimportant.
- **It depends on the table.** In TF-IDF, the columns have different sizes. So you can't compare these weights with those from simple counts.

### 5.3 The sanity check

Read the 20 words with the largest weights on both sides, and ask about each one: *does this make sense, and will it still be true next year?* There are three kinds of answers:

1. "good", "loud", "dirty": sensible.
2. "Tuesday", "blue", "three": probably chance. It's a reason for a stronger brake.
3. "refund", "complaint", "form": suspicious! Perhaps the unhappy notes were collected in another way, for example with a form for complaints. Then the model doesn't recognize the mood but the form.

The third kind is the most dangerous one. It's a leak inside the text, and no split in the world protects you from it. The accuracy looks great, and in real life, it's gone. You only find it by reading.

**In BCI:** look at the pattern of your decoder on the head. If the strongest electrode is next to the eye, then you've found your "refund".

**🔒 Milestone 5 — your words.** How large is your table, how many zeros does it have, and how large would it be without the trick? For the list of the strongest words: what do you do with words that are very rare? Look for a word of the second and the third kind in your list. Could the rating itself be somewhere in the text, and how would you find out?

**A reviewer would ask:** "Is there any word that gives away the label directly?"

**✏️ Exercise 5.1** · *Milestone 5 · core* — (a) 25,000 notes, 100,000 columns, 120 different words per note. How many percent of the cells are zero? (b) How much memory does the full table need with 8 bytes per cell, and how much the sparse one with 12 bytes per entry? (c) "excellent" has the weight 3.1 and occurs in 12 notes. "good" has 1.2 and occurs in 4,000. Which one has more influence on the accuracy? (d) The strongest word for "unhappy" is "reply". You find out that Ada only replies to complaints, and that her replies were saved together with the notes. What does this mean for the accuracy, and what do you do? (e) "Crystal" has a weight of 0.1. Somebody says: "So this word doesn't say anything about the mood." What's the objection?

> ➡️ **Checkpoint: you now have everything for Milestone 5.** Optional practice for later: 5.2 (Part D).

---

## 6. What happens to "not good"?

*prepares **Milestone 6***

### 6.1 Two notes, one bag

**The question.** Ada reads two notes: "bad food, not good" and "good food, not bad". How does her program tell them apart?

It can't. Both are the same bag: the same words, each of them once. So they have the same row in the table, and *every* classifier on this table gives them the same answer. It doesn't matter whether it's naive Bayes or the largest neural network in the world. What isn't in the table can't be learned.

That's an important way of thinking. Before you look for a better model, ask: is the information still there at all?

### 6.2 How pairs help, and where they fail

With pairs, "not good" and "not bad" are columns of their own. Now the two notes are different. But how large does the weight of "not good" have to be?

Say "good" has the weight $+1.5$ and "not" has $-0.3$. Then "not good" has $+1.2$ without the pair. So it looks happy. Only if the pair gets less than $-1.2$ does the sum become negative. But "not good" is much rarer than "good", and the brake keeps the weights of rare columns small. So the pair often helps only a little.

And then there's this: "not very good", "not at all what I'd call good", "never had a good night". There, "not" and "good" aren't neighbours at all. How much does this matter? I simulated notes in which a fifth of all opinions are negated, half of them with a "very" in between:

![Dot chart with four rows. For single words, notes with not are right in 62 percent and notes without in 79 percent. With pairs, 75 and 79. With triples, 81 and 81. With single words and marked negation, 83 and 81.](img/negation.svg)

Look at the distance between the two dots. With single words, the program is far worse at notes with "not". Pairs close most of the gap, and triples nearly all of it, because then, "not very good" is a column too. But they need five times as many columns as the single words.

The last line is an old trick. Before counting, you change the text: after a "not", the next words get a mark, so "not very good" becomes "not NEG_very NEG_good". Now "good" and "NEG_good" are two different words. That's the best result here, with hardly any new columns. It's often better to put knowledge *into the table* than to wait until the model finds it.

### 6.3 Test it on purpose

The accuracy over all notes hides such a weakness, because most notes contain no negation. So write a small exam for your model: **test pairs** that only differ in the negation.

- "The place was good." and "The place was not good."
- "The food was bad." and "The food was not bad."

Then count: for how many pairs does the prediction change? A model that has understood negation changes it every time. You don't need many pairs. Twenty are enough to see whether it's 90 % or 10 %.

**In BCI:** such a small exam also exists for decoders. Play a signal into it that *shouldn't* change the answer, for example an eye blink, and see what happens.

**🔒 Milestone 6 — find the failure.** Look for a real text in which negation leads to a wrong answer. Can you show with the weights *why* it's wrong? How large is the weight of the pair in comparison with the single word, and how often does each of them occur? Then your exam with test pairs, before and after the pairs were added. Does the improvement also show in the accuracy over all texts? If not, which of the two numbers do you report, or both?

**A reviewer would ask:** "For how many of your texts does negation matter at all?"

**✏️ Exercise 6.1** · *Milestone 6 · core* — The weights are: good +1.5, bad −1.8, not −0.3, and the pairs "not good" −1.0 and "not bad" +0.9. (a) Calculate the sums for "good", "not good", "bad" and "not bad", without and with the pairs. (b) In which cases is the answer wrong, even with the pairs? (c) Which weight would "not good" need at least? Why doesn't the model learn it? (d) What does the model with pairs say about "not very good"? (The other pairs have the weight 0, and so does "very".) (e) Mark the negation in "The showers were not clean and warm. Good food." Where do you stop, and which mistake can happen?

> ➡️ **Checkpoint: you now have everything for Milestone 6.** Optional practice for later: 6.2 and 🔥 6.3 (Part D).

---

## 7. Three ways to draw a line

*prepares **Milestone 7***

### 7.1 The same form, three teachers

**The question.** Naive Bayes, logistic regression and a linear SVM sound like three different worlds. What do they have in common?

All three end with the same thing: a weight for each word, a sum, and a border at zero. So they can all say exactly the same things. They only differ in *how they find the weights*:

- **Naive Bayes** counts each word on its own.
- **Logistic regression** wants good probabilities. Its loss (the log loss) is small if the sum points in the right direction, and it never becomes quite zero.
- **The SVM** wants a border with a safe distance to both groups. Its loss is called **hinge**: $\max(0, 1 - z)$, where $z$ is the sum, counted in the right direction.

![Two loss curves over the score in the right direction. The SVM's loss falls in a straight line and is exactly zero from 1 on. The loss of logistic regression is a smooth curve that gets closer and closer to zero.](img/losses.svg)

Look at the right half of the picture. As soon as a note is clearly on the right side ($z \gt 1$), the SVM forgets it completely. Only the difficult notes near the border decide where the border lies. They're called **support vectors**. Logistic regression still listens a bit to every note, even to the clear ones.

What does this mean in practice? For texts, all three are often within one or two points of each other. The SVM gives you no probabilities, only a distance to the border. If you need probabilities, for example for a threshold with costs, it's the wrong choice.

### 7.2 The pipeline learns too

Now you want to choose the settings: n-grams, `min_df`, `max_df`, the brake. Each combination is tested with cross-validation. Here's the trap: the **vectorizer learns as well**. It learns the vocabulary and the idf. If you create the TF-IDF table once and then run the cross-validation on the finished table, each test fold has already helped to build it.

The remedy is a `Pipeline` in which the vectorizer and the classifier are one object. Then both are learned anew in each fold. The difference is usually small here. But it costs you nothing, and the next time, it may not be small.

### 7.3 A fair race

Three rules, which you know from project 17, Section 9: each model gets the same folds, each gets a similar number of attempts for its settings, and the winner is tested *once* on data that nobody has seen.

And measure the time. If naive Bayes learns in a tenth of a second and the SVM in two minutes, this belongs in the table too.

**In BCI:** LDA, logistic regression and a linear SVM are also the three usual suspects for EEG features. And there, the question "do I need a probability?" is even more important, because a speller has to add up evidence.

**🔒 Milestone 7 — your race.** Which settings belong to the vectorizer, and which ones to the classifier? How many combinations does this make, and how long does it take? How do you search if it's too many (project 08, Section 7)? Is the difference between the best two larger than the scatter between the folds? And which model do you choose if all three are equally good?

**A reviewer would ask:** "Was the vectorizer inside the cross-validation?"

**✏️ Exercise 7.1** · *Milestone 7 · core* — (a) Four notes have the sums 3, 1.2, 0.4 and −0.5, each counted in the right direction. Calculate the hinge loss for each of them. Which notes does the SVM listen to? (b) Calculate the log loss $\ln(1 + e^{-z})$ for the first and for the last one. (c) You add 1,000 notes that are all extremely clear ($z = 8$). What happens to the SVM, to the logistic regression, and to naive Bayes? (d) You try 3 settings for `min_df`, 2 for the n-grams, and 4 for the brake. How many combinations are this, and how many models have to be trained with 5 folds? (e) Ada wants to call the 20 guests who are most probably unhappy. Does she need probabilities for this? And what if she wants to call everybody with more than 30 %?

> ➡️ **Checkpoint: you now have everything for Milestone 7.** Optional practice for later: 7.2 and 🔥 7.3 (Part D).

---

## 8. Why was it wrong?

*prepares **Milestone 8***

### 8.1 Read before you count

**The question.** Your model is wrong in 12 % of the cases. What do you do next?

Most people try another model. It's much better to read first. A number tells you *how often* it's wrong, and only the texts tell you *why*. And the remedy depends on the why.

Here's how to do it so that it's more than an impression:

1. Draw **random** errors, and not the first ones in the file.
2. Read five of them, and write down a reason for each one in your own words.
3. Turn these into categories: negation, irony, mixed opinion, rare words, wrong label, "I don't understand it either".
4. Now sort the rest. Create a new category only if it's really necessary.
5. Count.

### 8.2 What 20 errors can tell you

Suppose that 6 of 20 errors are ironic. So 30 %? With so few texts, the truth can lie anywhere between 12 % and 54 %. So you may say "irony is one of the frequent reasons". But you can't say "irony is more frequent than negation" if that was 4 of 20.

And then comes the most useful calculation of the whole project. If all ironic notes were suddenly classified correctly, how much would you gain? 30 % of 12 % errors, so at most 3.6 points. That's the **upper limit**. It tells you whether two weeks of work on irony are worth it. Do this for each category, and you have a to-do list, sorted by benefit.

Don't forget the category "wrong label". If a guest writes "wonderful, we'll be back!", but didn't book again because they moved abroad, then the model isn't wrong, the label is. These errors set a limit that no model can get past.

### 8.3 Two kinds of errors

Also look at how *sure* the model was. Errors near the border (51 %) are normal: these notes are difficult. Errors with 99 % are more interesting. Something has misled the model completely: irony, a wrong label, or one of the suspicious words from Section 5.

### 8.4 From texts to the brain

What does a BCI engineer need texts for? Less for the texts than for the habits. Three of them go with you:

- **The information question** (Section 6): is it still in the table at all?
- **The sanity check** (Section 5): what does the model really pay attention to?
- **Reading errors:** take 20 trials that were decoded wrongly, and look at the raw signal. An artifact? A missing response? Or did the person imagine the other hand, so that the label is wrong?

And this model will come back. In project 32, a transformer will have to beat it. Then you'll be glad to have an honest and well-tuned baseline.

**🔒 Milestone 8 — your errors.** How do you choose your 15 to 20 texts so that nobody can accuse you of picking them? Which categories did you have *before* reading, and which ones only came up afterwards? For each category: the number, an example, the upper limit of the gain, and one idea for a remedy. Which error would you have made yourself?

**A reviewer would ask:** "Could a second person sort your examples into the same categories?"

**✏️ Exercise 8.1** · *Milestone 8 · core* — (a) Sort these errors into categories: "Well, if you enjoy traffic noise, it's perfect." – "Great place, awful food, lovely people, never again." – "Not a single thing to complain about." (b) The error rate is 15 %, and 8 of 20 errors contain negation. How many points can you gain at most by solving negation? (c) Is it proven that negation is more frequent than irony, which occurred 5 times? (d) In 3 of 20 errors, the label is wrong. What does this mean for the best possible accuracy? (e) The model was 99 % sure in 2 of the errors, and about 55 % sure in 10 of them. Which ones do you read first, and why?

> ➡️ **Checkpoint: you now have everything for Milestone 8.** Do it, then Part C. Optional practice for later: 8.2 and 🔥 8.3 (Part D).

---

# Part C — Readiness self-test

Answer in your own words, without this document. There are no answers here: if you can't answer one, read the section again.

1. Why is every cleaning step a bet? Give an example of a lost one. (§1)
2. How do you find out whether a step helps, and when is a difference only noise? (§1)
3. What does a bag of words throw away? (§2)
4. Why does naive Bayes need smoothing, and what's naive about it? (§2)
5. What do tf, idf and the length each do? (§3)
6. Why does TF-IDF have an effect on a model that could scale the columns itself? (§3)
7. Why do most triples only occur once, and why is this a problem? (§4)
8. Why may you not centre a text table? (§5)
9. Which kind of word with a large weight should worry you most? (§5)
10. Why can no model in the world solve negation with single words? (§6)
11. Which notes does an SVM listen to? (§7)
12. How do you calculate the most that you could gain by solving one category of errors? (§8)

---

# Part D — More practice (optional)

No milestone needs this part, and it doesn't count in the evaluation. It's for the days when you want to go deeper, or when you want to know whether you have really understood something.

- **When?** Best a few days after the milestone. Then you have to remember the idea instead of copying it from the page you have just read.
- **Which?** Pick what interests you. The number shows the section with the theory, the tag shows the milestone.
- **How long?** ✏️ on paper: 5 to 20 minutes. 💻 a small simulation with invented data: 20 to 40 minutes. 🔥 extra hard: it needs several ideas at once, so plan up to an hour.
- **Stuck?** Every 🔥 exercise has a hidden hint. All answers are in the last part of [CONCEPTS_answers.md](CONCEPTS_answers.md).

## Optional exercises

**✏️ Exercise 1.2** · *Milestone 1 · optional* — **The stemmer.** A very simple stemmer cuts off the endings -ing, -ed, -ly, -ful, -ness, -es and -s, if at least three letters are left.

1. What does it do with: *cleaning, cleaned, cleanliness, friendly, family, bus, glasses, hopeful*?
2. Find two pairs of words that should be merged, and are merged.
3. Find two pairs that shouldn't be merged, but are.
4. Which of these mistakes matter for the question "happy or not", and which ones don't?

**💻 Exercise 2.3** · *Milestone 2 · optional* — **Who learns faster?** Invent notes: choose words at random from a vocabulary of 2,000 words, where 80 words are a bit more frequent with happy or with unhappy guests.

1. Train naive Bayes and logistic regression with 30, 100, 300, 1,000 and 3,000 notes. Who's ahead when?
2. Now copy 25 of the 80 useful columns twice, as if these words always came in groups of three. Who suffers from this?
3. Compare the predicted probabilities with the real frequencies. Which model is too sure of itself?
4. What does this teach you about LDA and logistic regression with few EEG trials?

**✏️ Exercise 3.2** · *Milestone 3 · optional* — **A small search engine.** Ada searches her notes for "quiet showers".

1. Write the search as a TF-IDF row, with the idf 1.85 for both words, and bring it to the length 1.
2. Calculate the similarity with "quiet place, good showers" (see the table in Section 3.2) and with "loud place, bad showers" (bad 0.52, loud 0.52, place 0.44, showers 0.52).
3. Why is the second one not zero, although this guest was unhappy?
4. Somebody searches for "calm". What does the search engine find, and what's the deeper problem?

**💻 Exercise 4.2** · *Milestone 4 · optional* — **Words without end.** Create an artificial text in which the word number $r$ has a probability proportional to $1/r$.

1. Count the different words after 1,000, 10,000, 100,000 and 1,000,000 words. Does the curve flatten out?
2. Do the same with pairs and triples.
3. Which share of the pairs occurs only once?
4. How many columns are left with `min_df=5`? Which share of all pairs *in the text* do these columns still cover?

**✏️ Exercise 5.2** · *Milestone 5 · optional* — **The empty warehouse.** A sparse table stores three lists: all values, their column numbers, and for each row the place where it begins.

1. Write down the three lists for these rows: (0, 2, 0, 1), (0, 0, 0, 0), (3, 0, 0, 0).
2. How do you find all entries of row 2 quickly? And how all entries of column 2?
3. From which share of zeros on does the sparse form need less memory than the full one, if a value has 8 bytes and a column number 4? (Ignore the third list.)
4. Why is a sparse table a bad idea for EEG data?

**✏️ Exercise 6.2** · *Milestone 6 · optional* — **Mark the negation.** You write a function that puts a NEG_ in front of some words.

1. Which words start the marking? Make a list of at least eight.
2. Where does it stop? Name three possible rules.
3. Test your rules on: "not only quiet but also clean" – "nobody complained" – "I can't say that I liked it" – "no problem at all". Where do they fail?
4. Why is the function allowed to be applied before the split, although the vectorizer isn't?

**✏️ Exercise 7.2** · *Milestone 7 · optional* — **Who listens to whom?** The derivative of the loss tells you how strongly a note pulls at the weights.

1. Calculate the derivative of the hinge loss for $z = -2$, $0.5$ and $3$.
2. Calculate the one of the log loss, $-1/(1 + e^z)$, for the same values.
3. One note has a wrong label and the sum $z = -10$. How strongly does it pull with each of the two losses?
4. Invent a loss that gives up on such hopeless notes. What does one lose by this?

**✏️ Exercise 8.2** · *Milestone 8 · optional* — **The to-do list.** The error rate is 11 %. In 50 errors, you find: negation 14, irony 9, mixed opinion 12, wrong label 6, rest 9.

1. Calculate the upper limit of the gain for each category.
2. Negation costs one day of work and will probably solve half of its cases. Irony costs a month and will probably solve a fifth. Calculate the expected gain per day.
3. Which category can't be solved by any model? What could you do instead?
4. You've worked on negation and now read 50 *new* errors. Why not the same ones again?

## Extra hard

**🔥 Exercise 2.4** · *Milestone 2 · extra hard* — **The naive twin.** Naive Bayes for counts gives each word $j$ the probability $p_j$ for happy guests and $q_j$ for unhappy ones. A note has the counts $x_j$.

1. Show that the log-odds for "happy" are $b + \sum_j x_j \ln(p_j/q_j)$. What's $b$?
2. So naive Bayes is a linear model, like logistic regression. Explain why it can never be better on the *training* data, measured with the log loss, than a logistic regression without a brake.
3. Now each word is copied: every column appears twice. What happens to the log-odds of naive Bayes? What to those of logistic regression?
4. A note has the true odds 2 : 1. Naive Bayes sees the same hint five times in different words. Which probability does it give?
5. The training data contain twice as many happy guests as the real world. Which part of each model is wrong, and how do you repair it without learning anew?

<details>
<summary>Hint</summary>

For 2, logistic regression searches through all linear models for the one with the smallest log loss.

</details>

**🔥 Exercise 3.3** · *Milestone 3 · extra hard* — **Does the idf do anything at all?** A linear model has the sum $z = \sum_j w_j x_j$. Every column is multiplied by a fixed positive factor $c_j$ (its idf).

1. Show that a logistic regression without a brake gives exactly the same predictions as before.
2. With an L2 brake, the punishment is $\lambda \sum_j w_j^2$. Show that the model on the scaled table is the same as one on the old table with the punishment $\lambda \sum_j v_j^2/c_j^2$.
3. Which words get more freedom by this, and which ones less? Is this what you'd want?
4. What happens with a decision tree if you scale the columns? And with k-means?
5. The last step divides each *row* by its length. Is this also without any effect for a model without a brake? Find an example in which it changes the decision, or show that there is none (for a model with and without a constant $b$).

<details>
<summary>Hint</summary>

For 2, write v = w · c, so the weight on the old table. For 5, the sign of z without b can't change if the row is divided by a positive number.

</details>

**🔥 Exercise 6.3** · *Milestone 6 · extra hard* — **What an n-gram can't see.**

1. Show that these two notes have the same bag of words *and* the same pairs (with the comma as a token): "it was good , it was bad , it was over" and "it was bad , it was good , it was over".
2. What about triples? And from which length on are the two notes different?
3. Show the general rule: if two notes have the same bag of n-grams, they also have the same bag of all shorter groups, except perhaps at the edges.
4. Somebody says: "With 5-grams, we don't need anything else any more." Invent a sentence in which the negation is farther away from its word. Why can't longer n-grams solve this problem in principle?
5. In which way would a model have to read so that it can solve it? Describe it in words, without naming a method.

<details>
<summary>Hint</summary>

For 1, draw the words as dots and the pairs as arrows. Both notes walk along the same arrows in a different order.

</details>

**🔥 Exercise 7.3** · *Milestone 7 · extra hard* — **The two fences.** A linear SVM without a constant minimizes $\frac{1}{2} \Vert w \Vert^2 + C \sum_i \max(0, 1 - y_i w^T x_i)$, with $y_i = \pm 1$.

1. The distance of a point with $w^T x = 1$ from the border is $1/\Vert w \Vert$. Derive this. Why does a small $\Vert w \Vert$ mean a wide street between the two groups?
2. Show that at the minimum, $w$ is a sum of training notes, and that notes with $y_i w^T x_i \gt 1$ don't appear in it.
3. You delete all notes that aren't support vectors, and train again. What happens to the border? Is the same true for logistic regression?
4. One note lies far on the wrong side because its label is wrong. How strongly can it pull at $w$ at most? Which setting limits this?
5. In 50,000 dimensions with 1,000 notes, a line can nearly always separate the two groups perfectly. So why is the width of the street the more important question there?

<details>
<summary>Hint</summary>

For 2, set the derivative with respect to w to zero, separately for notes before and behind the bend of the hinge.

</details>

**🔥 Exercise 8.3** · *Milestones 1–8 · extra hard* — **Check the report.** Exactly one of these statements from an invented report about reviews of hotels is fine. Find it, and explain for each of the others what's wrong.

> **A.** "First, we removed the stop words with the standard list. Then we examined how the model handles negation and found that it can't handle it."
>
> **B.** "We built the vocabulary and the idf from all reviews and then split them 80 : 20, so that no word of the test set was unknown."
>
> **C.** "Lemmatization increased the accuracy from 88.2 % to 88.3 %. So it's a necessary step."
>
> **D.** "The strongest word for negative reviews was 'complaintform'. This shows how well the model understands dissatisfaction."
>
> **E.** "With pairs, the accuracy only rose from 88.2 % to 88.9 % (5 folds, better in all 5). But on our 40 test pairs with negation, the model changed its answer in 31 cases instead of 4. We report both numbers, because only one in ten reviews contains a negated opinion."
>
> **F.** "The word 'superb' has the largest weight. So it's responsible for most of the correct answers, although it only occurs in 9 reviews."
>
> **G.** "We read the 20 errors that we found most interesting. 8 of them were ironic, so 40 % of all errors are caused by irony."
>
> **H.** "The SVM said 0.8 for this review. So it's negative with a probability of 80 %."

1. Which statement is fine, and what makes it good?
2. What's wrong with the others?
3. For A: why could nobody have found anything else?
4. For G: how would you repeat the study, and what could you say then at most?

<details>
<summary>Hint</summary>

Ask for each sentence which information was still there, and who has seen which data.

</details>
