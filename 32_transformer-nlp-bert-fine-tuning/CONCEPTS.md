# 32 — Concepts: A reader that already knows a lot (BERT)

Companion to [the brief](32_transformer-nlp-bert-fine-tuning.md). Answers to the ✏️ exercises: [CONCEPTS_answers.md](CONCEPTS_answers.md).

## How to use this document

Read a section right before the milestone it belongs to, then go to your notebook. The study path in A1b shows the order.

In [project 19](../19_nlp-sentiment-analysis-movie-reviews/CONCEPTS.md), the computer counted words, and "not good" was a problem for it. Here, you get a network that has read whole libraries before it sees your first text. Your task is to teach it a new job *without* making it forget what it knows. You need bags of words and their limits (project 19), and training with gradients ([project 20](../20_neural-networks-mnist-digit-classification/CONCEPTS.md)).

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
| 1 Pieces | What does it do with an unknown word? | word pieces, vocabulary | 1 |
| 2 Attention | Who does "it" refer to? | question, key, value | 2 |
| 3 Fine-tuning | How can it know so much already? | masked words, new head, small steps | 3 |
| 4 Comparison | Is it really better? | the same test, paired comparison, costs | 4 |
| 5 Names (NER) | How do you label pieces of words? | B, I, O, alignment | 5 |
| 6 Evaluation | Does half a find count? | whole finds instead of single words | 6 |
| 7 Sensitivity | Why can too much learning do harm? | learning rate, passes, forgetting | 7 |
| 8 Frozen base | Do you have to change everything? | memory, time, amount of data | 8 |

## A1b. Study path (what to do, in which order)

| Step | Read | ✏️ core | ✏️ quick | Then do |
|---|---|---|---|---|
| 1 | §1 | 1.1 | – | **Milestone 1** |
| 2 | §2 | 2.1 | – | **Milestone 2** |
| 3 | §3 | 3.1 | – | **Milestone 3** |
| 4 | §4 | 4.1 | – | **Milestone 4** |
| 5 | §5 | 5.1 | – | **Milestone 5** |
| 6 | §6 | 6.1 | – | **Milestone 6** |
| 7 | §7 | 7.1 | – | **Milestone 7** |
| 8 | §8 | – | 8.1 | **Milestone 8**, then Part C |

## A2. Prerequisite check (3 min)

1. ✏️ Softmax of the three numbers 0, 0 and 2: which share does the third one get? (Project 20, Section 1)
2. ✏️ What does a bag of words lose from a sentence? (Project 19, Section 2)
3. ✏️ 9 of 12 raised alarms were right, and 15 real cases exist. Calculate precision, recall and F1.

## A3. Reading list (only if you want a second explanation)

| Topic | Source | Where |
|---|---|---|
| Attention with pictures | Jay Alammar, *The Illustrated Transformer* (blog, free online) | all |
| Everything step by step, with practice | Hugging Face, *LLM Course* (earlier called *NLP Course*, free online) | chapters 1–3, 6 and 7 |
| The original BERT paper | Devlin et al. (2019), *BERT* | sections 3 and 5 |
| The theory in a textbook | Jurafsky & Martin, *Speech and Language Processing* (free online) | the chapters on transformers and on masked language models |

---

# Part B — Concepts

**The example.** Ola works in a lost-property office. Every day, 200 notes arrive: "black umbrella with wooden handle, left on the train from Lindenberg". There are two jobs for a computer: it should decide *which shelf* a thing belongs on (bags, clothes, electronics …), and it should find out *what* was found and *where*. The people who write these notes are in a hurry, and make a lot of typing mistakes.

---

## 1. What does it do with an unknown word?

*prepares **Milestone 1***

### 1.1 Words are too large, letters too small

**The question.** Somebody writes "umbrela", with one l. The model from project 19 has a list of 20,000 words, and "umbrela" isn't on it. What happens?

It's thrown away. The model reads "black [unknown] with wooden handle". A person understands the typing mistake immediately, but for the computer, the most important word is gone.

You could work with single letters instead. Then nothing is unknown, but the note suddenly has 60 parts instead of 10, and an "m" alone has no meaning. So both extremes are bad. The solution lies in between: **pieces of words**.

### 1.2 How do you find good pieces?

You let the texts decide. The method is called **byte pair encoding** (BPE), and it's surprisingly simple:

1. Begin with single letters.
2. Count which two neighbors appear together most often.
3. Glue them together into a new piece.
4. Back to 2, until you have as many pieces as you want.

I tried it with a few words from Ola's notes (umbrella, umbrellas, glove, gloves, glasses, black, blue, bag, bags). First, "l" and "a" were glued together, then "ve", then "ove", "love" and "glove". After a few more rounds, "umbrella" was a single piece as well. And the "s" remained a piece of its own, because it can stand behind many words.

So frequent words become whole pieces, and rare ones are put together from several. BERT uses a close relative of this method, called **WordPiece**, and has a list of about 30,000 pieces.

### 1.3 Cutting a new word

The list is fixed. Now a new word comes, and it's cut from the left: always take the *longest* piece that fits. Two characters in front (`##`) mean "this continues a word":

| Word | Pieces |
|---|---|
| umbrellas | umbrella + ##s |
| handbag | hand + ##bag |
| backpacks | back + ##pack + ##s |
| umbrela | um + ##bre + ##la |

Look at "handbag". The model may never have seen this word, but it knows "hand" and "bag". And the typing mistake isn't thrown away any more. It's just a bit of a mess. Whether the model can make sense of "um + ##bre + ##la" depends on whether it has seen something like it before.

### 1.4 Side effects

- **Long texts are cut off.** BERT can read at most 512 pieces. The rest is simply gone. If the important sentence is at the end of a long review, it never sees it.
- **Number of pieces ≠ number of words.** That becomes important in Section 5.
- **Special pieces.** At the beginning, there's always `[CLS]` (a place where the model collects a summary), and at the end `[SEP]`.
- **The list belongs to the model.** Each model has learned with its own list. With another list, all the numbers have a different meaning. So always load the matching tokenizer.

**In BCI:** the new large models for EEG have the same problem: what's a "word" in a brain signal? Many cut the signal of each electrode into short pieces, for example one second long, and treat them like word pieces.

**🔒 Milestone 1 — your pieces.** Which words of your dataset are split into many pieces? What do a typing mistake, a name, an emoji and a word from another language do? How many pieces does a word have on average? What share of your texts is longer than the limit, and what's cut off there? How does the dictionary from project 19 treat the same words?

**A reviewer would ask:** "How many of your texts does the model not read to the end?"

**✏️ Exercise 1.1** · *Milestone 1 · core* — The list contains: key, ring, ##ring, ##s, ##bo, ##ard, un, ##lock, ##ed, lock, k, ##e, ##y. (a) Cut "keyring", "keys", "keyboard", "unlocked" and "locks", always with the longest piece first. (b) Why does the list contain both "ring" and "##ring"? (c) What happens to "keychain"? (d) A note has 9 words, and two of them are cut into 3 pieces each, the rest stays whole. How many pieces does the model see, including [CLS] and [SEP]? (e) Name an advantage and a disadvantage of a list with 100,000 instead of 30,000 pieces.

> ➡️ **Checkpoint: you now have everything for Milestone 1.** Optional practice for later: 1.2 and 🔥 1.3 (Part D).

---

## 2. Who does "it" refer to?

*prepares **Milestone 2***

### 2.1 A word looks around

**The question.** "The umbrella lay on the bench because it was wet." What was wet? You know it at once. But how is a computer supposed to know? The word "it" alone says nothing at all. Its meaning is somewhere else in the sentence.

So the word has to be able to look around and fetch what it needs:

![The sentence "the umbrella lay on the bench because it was wet". Arrows go from "it" to "umbrella" with 52 percent, to "bench" with 17 percent and to "wet" with 10 percent.](img/attention.svg)

This is **attention**. In this (invented) example, "it" takes 52 % of its new meaning from "umbrella", 17 % from "bench", and the rest from the others. Every word does the same, all at once. Afterwards, "it" is no longer a meaningless word. It has become "it, that is, the umbrella".

An LSTM (project 31) would have to carry "umbrella" through six steps in its notebook. Here, each word can look at each other one *directly*, no matter how far away it is.

### 2.2 Question, key, value

Where do the percentages come from? Imagine a market with many stalls. You come with a wish, and each stall has a sign. You compare your wish with every sign, and then take a little of the goods from each stall, the more, the better the sign fits.

Each word gets three lists of numbers:

- the **query** q: what am I looking for? ("it" is looking for a thing that can be wet)
- the **key** k: what do I have on my sign? ("umbrella": a thing)
- the **value** v: what do I give if somebody takes me?

Let's calculate with tiny lists. The word "it" has q = (2, 1). The signs are: umbrella (2, 0), bench (0, 2), wet (1, 1).

1. **Compare:** multiply and add up. Umbrella $2 \cdot 2 + 1 \cdot 0 = 4$, bench 2, wet 3.
2. **Calm down:** divide by the square root of the length of the list, here $\sqrt{2}$: 2.8, 1.4, 2.1.
3. **Make shares:** softmax gives 58 %, 14 % and 28 %.
4. **Collect:** take 58 % of the value of umbrella, 14 % of bench, 28 % of wet, and add them up.

For all the words at once, this is one line:

$$\text{softmax}\left(\frac{Q K^T}{\sqrt{d}}\right) V$$

The rows of Q are the questions of all words, those of K the signs, and those of V the goods. d is the length of the lists. And where do q, k and v come from? Each word is multiplied by three matrices, and *these* are what the network learns.

### 2.3 Why divide by the square root?

It looks like a detail, but without it, nothing would work. If the lists have 64 numbers, then a product consists of 64 summands. Random products then have a spread of $\sqrt{64} = 8$ instead of 1. And with such large differences, softmax takes only the best one: in a simulation with ten stalls, the best one got 87 % on average instead of 32 %. Then the word would only look at a single other word, and the gradient would be almost zero (project 20, Section 7). Dividing by $\sqrt{d}$ brings the spread back to 1.

### 2.4 Many heads, and the order

A word has several questions at the same time: what does "it" stand for? Which verb belongs to me? Is there a negation? That's why there isn't one attention, but several next to each other, the **heads**. BERT has 12 of them in each layer, and 12 layers on top of each other.

And there's a surprise: attention doesn't notice the *order* at all! It only compares lists. "The dog bites the man" and "the man bites the dog" would be the same. So each word also gets a list of numbers that says at which position it stands (**position embedding**). You can prove this in Exercise 2.3.

### 2.5 Pretty pictures, small proof

Pictures of attention are beautiful, and it's tempting to read a lot into them. Be careful:

- With 144 heads, you'll *always* find one that shows what you're looking for.
- High attention doesn't mean that this word was decisive for the result. What counts is also what's in the value, and what the following layers make of it.

So use the pictures to get an idea. As a proof, you need an experiment: change the word, and look at whether the result changes.

**In BCI:** attention can work over time ("which moment of the trial is important?") and over electrodes ("which positions belong together?"). And the warning holds here as well: an attention map isn't a map of the brain.

**🔒 Milestone 2 — your head.** Find a sentence with a clear reference, and think about what you expect *before* you look. How many heads did you look through until you found one that fits? Does the same head do the same thing in three other sentences? What happens if you change the sentence so that "it" means something else?

**A reviewer would ask:** "Is this a pattern, or the best one of 144?"

**✏️ Exercise 2.1** · *Milestone 2 · core* — A word has the query q = (1, 2). Three words have the keys (2, 0), (0, 2), (1, 1), and the values 10, 20, 30 (single numbers here). (a) Calculate the three comparisons. (b) Divide by 2 (pretend that d = 4), and calculate the shares with softmax. (c) What's the result? (d) Without dividing, and with four times larger numbers, the shares are 0, 0.98 and 0.02. What has happened? (e) A sentence has 20 pieces, another one 200. How many comparisons does a head have to calculate for each of them?

> ➡️ **Checkpoint: you now have everything for Milestone 2.** Optional practice for later: 💻 2.2 and 🔥 2.3 (Part D).

---

## 3. How can it know so much already?

*prepares **Milestone 3***

### 3.1 The largest gap-fill exercise in the world

**The question.** Ola has 300 labeled notes. A network with 110 million weights would learn them by heart at once. Nevertheless, BERT does the job well with them. Why?

Because it doesn't begin at zero. BERT had already gone to school. Its teachers took millions of texts and covered up 15 % of the words:

> The ▢ lay on the bench because it was wet.

"Umbrella" fits, "towel" as well, "idea" doesn't. Whoever wants to fill in such gaps has to learn a lot: grammar, which things can be wet, what lies on benches. And the nice thing is that nobody has to label anything. The solution is in the text itself. That's called **self-supervised learning**, and the whole phase is called **pre-training**.

### 3.2 A new head

After school, the network can fill in gaps. But Ola wants to know which shelf. So you remove the last layer and put on a new one, the **head**. It looks at the summary in the place [CLS] (768 numbers) and gives one score per shelf. With 4 shelves, that's $768 \cdot 4 + 4 = 3{,}076$ new weights.

Only these begin with random values. The other 110 million already know something. Then you continue the training with your 300 notes. This is **fine-tuning**.

How much does that help? I tried it on a small scale, with a network that first learned a large general task, and then a small special one with 300 examples:

| Start | Correct on new examples |
|---|---|
| random | 53 % (hardly better than a coin) |
| pre-trained | 72 % |

The same network, the same 300 examples. The only difference was what it knew before.

### 3.3 Walk carefully

Here's the biggest mistake that you can make: using the learning rate from project 20 (0.001). The new head begins with random values, so its first corrections are large and senseless. With a high learning rate, they destroy in a few steps what took weeks to learn. That's why you usually take 0.00001 to 0.00005, so 20 to 100 times less, and only 2 to 4 passes through the data.

Often, a **warm-up** is added as well: the learning rate begins at zero and rises during the first steps, until the head knows roughly what it's doing.

When do you stop? When the result on the *validation data* no longer gets better. And the test set is used only once, at the very end.

**In BCI:** that's the hope for the near future. Models such as BENDR or LaBraM were pre-trained with thousands of hours of EEG without labels, also by filling in covered pieces. Then a few minutes from a new person could be enough. How well this really works is still being argued about.

**🔒 Milestone 3 — your fine-tuning.** How many steps does one pass have, and how many do you do altogether? Which learning rate, and why this one? After which pass is the validation at its best? What does your model do at the very beginning, before the first step, and does this match the expected loss (project 20, Section 4)? On what did you decide everything that isn't the test set?

**A reviewer would ask:** "How many times have you looked at the test set?"

**✏️ Exercise 3.1** · *Milestone 3 · core* — (a) Why doesn't pre-training with covered words need anybody to label the data? (b) Cover a word in "She put the ▢ into her bag because it was raining outside". Which two kinds of knowledge are needed for filling it in? (c) How many weights does a new head for 2 classes have? What share of 110 million is that? (d) You have 4,000 texts and use batches of 16. How many steps does a pass have? (e) Before the first step, your model for 2 classes has a loss of 0.69, and a colleague's has 4.2. What's wrong with theirs?

> ➡️ **Checkpoint: you now have everything for Milestone 3.** Optional practice for later: 3.2 (Part D).

---

## 4. Is it really better?

*prepares **Milestone 4***

### 4.1 The same conditions for all

**The question.** Ola has also tried a simple model that only counts words, as in project 19. It puts 89.5 % of the notes on the right shelf, and BERT 91.5 %. So BERT is better by 2 points. Or not?

Only if both had the same conditions. Check these points:

- **The same test texts.** Not "also 20 %, but split differently".
- **The same training texts.** If BERT got 20,000 and the simple model only 5,000, you're comparing the amounts of data.
- **The same care.** Whoever tries out 30 settings with BERT, and none with the simple model, is measuring their own diligence.
- **The same information.** BERT only reads the first 512 pieces, and the bag of words the whole text.

And there's a question that only came up with pre-trained models: could BERT have already *seen* your test texts at school? It was trained with Wikipedia and books. For Ola's notes, that's harmless. But with newer, larger models that have read half the internet, famous test sets are often in there.

### 4.2 Compare note by note

Both models judged the same 2,000 notes. So you don't have to compare the two percentages as if they came from two different worlds. Look at the notes where they *disagree*:

| | Number |
|---|---|
| both right | 1,700 |
| only BERT right | 130 |
| only the simple one right | 90 |
| both wrong | 80 |

Only the 220 disagreements contain information. If both were equally good, these would be a coin toss: about 110 each, with a spread of $\sqrt{220}/2 = 7.4$. Instead it's 130 to 90. That's $20/7.4 = 2.7$ spreads away from the middle, so hardly chance. This is called the **McNemar test**. (Compare project 09, Section 5.)

And then do look at a few of the 130 and the 90! Which ones can only BERT do? Negations? Irony? Typing mistakes? This tells you more than the 2 percentage points.

### 4.3 What does the gain cost?

| | Simple model | BERT |
|---|---|---|
| size | a few megabytes | 440 megabytes |
| training | seconds | many minutes on a graphics card |
| one prediction | thousandths of a second | a hundred times longer without a graphics card |
| explaining | look at the words | difficult |

If a better result saves lives or a lot of money, that's nothing. For 200 notes a day, it's nothing either. But with a billion searches a day, or on a battery-powered device? So a result without costs is only half a result.

**In BCI:** a decoder on a wheelchair runs on a small battery, and has to answer in a tenth of a second. So there, the last percentage point can be less important than heat and time.

**🔒 Milestone 4 — your comparison.** Do all the models really use the same test texts? (How do you prove it?) How many texts does only one of the models get right? Is the gain larger than chance? What have you noticed about the texts where they disagree? What did each model cost in training time, prediction time and memory? For which use would you take the *worse* model?

**A reviewer would ask:** "Did you put as much work into the baseline as into BERT?"

💡 The brief also wants the numbers from project 28. If you haven't done it (the plan may replace it), leave this column out and say so. Don't invent it.

**✏️ Exercise 4.1** · *Milestone 4 · core* — Two models judged the same 1,000 texts. Only A was right 60 times, and only B 40 times. (a) How large is the difference in accuracy in percentage points? (b) How many disagreements are there, and how large is the spread if both were equally good ($\sqrt{n}/2$)? (c) Is the difference convincing? (d) With 10,000 texts and the same shares, what would the answer to (c) be? (e) A was tuned with 40 settings, and B was used with its default settings. What does this mean for your conclusion?

> ➡️ **Checkpoint: you now have everything for Milestone 4.** Optional practice for later: 4.2 (Part D).

---

## 5. How do you label pieces of words?

*prepares **Milestone 5***

### 5.1 One answer per word

**The question.** So far, there was one answer per note. Now Ola wants to know: *which words* name the thing, and which ones the place? How do you ask a network that?

You let it classify every word separately. In the sentence "Black umbrella found in Lindenberg", it should say: thing, thing, nothing, nothing, place. This task is called **named entity recognition** (NER).

But there's a catch. What about "found umbrella backpack"? Is that one thing or two? With "thing, thing", you can't tell. So there are two kinds of labels:

- **B-THING**: here *begins* a thing.
- **I-THING**: here it continues (inside).
- **O**: nothing (outside).

Then "black umbrella" is B, I, and "umbrella backpack" is B, B. So with three kinds of labels, you can describe every list of finds.

### 5.2 Words and pieces don't fit together

The people who labeled the notes labeled *words*. But BERT sees *pieces*. "Umbrella" has become two, and "Lindenberg" as well. So you suddenly have 5 labels for 7 pieces:

![The sentence "Black umbrella found in Lindenberg" with the labels B-THING, I-THING, O, O, B-PLACE. Below, the pieces black, umb, ##rella, found, in, linden, ##berg. The first piece of each word has the label of the word, and the further pieces are ignored.](img/labels.svg)

In the picture, only the *first* piece of each word gets a label, and the others are ignored when calculating the loss. The other possible rule: each piece gets a label, and the continuing ones get the I of their word. Both are fine, as long as you use the same rule in training, in the evaluation and when reading out the results.

What's *not* fine: simply putting the 5 labels one after the other onto the 7 pieces. Then "##rella" would suddenly be O, and "found" would be B-PLACE. There's no error message! The network diligently learns nonsense, and you only notice that it's "somehow not that good". And don't forget that [CLS] stands at the very beginning and shifts everything by one.

### 5.3 How do you find such a mistake?

By looking. Take three sentences, and print each piece with its label, side by side. It takes two minutes, and it finds nearly everything. Nobody ever regretted this step.

**In BCI:** labels and signals with a different grid are everyday life. A person marks "sleep stage 2" for 30 seconds at a time, and the network sees pieces of 1 second. Or the marker comes 50 milliseconds late because the cable was slow. A shift by one grid step, and your network is learning the past.

**🔒 Milestone 5 — your alignment.** Which rule do you choose, and why? How do you find out which word a piece belongs to? What happens to the special pieces and to the filler at the end of short sentences? How do you prove with three printed examples that everything is right, among them a word with at least three pieces? What happens to words that are cut off at the end of a long sentence?

**A reviewer would ask:** "Show me a word with three pieces and its labels, before and after."

**✏️ Exercise 5.1** · *Milestone 5 · core* — The note is "red backpack and keyring left in Oberlind". Things: "red backpack" and "keyring". Place: "Oberlind". (a) Write the label of each word. (b) The pieces are: red, back, ##pack, and, key, ##ring, left, in, ober, ##lind. Label them with the rule "only the first piece". (c) Now label them with the rule "every piece". (d) Somebody puts the word labels onto the pieces one after the other. Which piece gets B-PLACE? (e) Would you have noticed this from the loss? What would you have noticed it from?

> ➡️ **Checkpoint: you now have everything for Milestone 5.** Optional practice for later: 5.2 (Part D).

---

## 6. Does half a find count?

*prepares **Milestone 6***

### 6.1 97 % and useless

**The question.** Ola's model labels 90 % of all the words correctly. Is it good?

Count the words: in a note, most of them name neither a thing nor a place. If 88 % of the words are O, then a model that *always* says O already has 88 %. It has never found a single thing! That's the same trap as in project 18 (the accuracy trap), only with words.

### 6.2 Whole finds

So you don't count words, but **whole finds** (entities). One of them only counts as correct if *everything* is right: the beginning, the end and the type.

An example. In the note, there's really "black umbrella" (thing) and "Lindenberg" (place). The model found: "umbrella" (thing) and "Lindenberg" (place).

- "Lindenberg" is right: 1 hit.
- "umbrella" isn't "black umbrella". So it's a *wrong* find. And at the same time, the real one was *overlooked*. That makes two mistakes at once!

So precision = 1/2 and recall = 1/2. With words, it would have been 4 of 5, so 80 %. Is the strict counting unfair? A bit. But whoever searches the database for a "black umbrella" later needs exactly these limits.

Precision and recall are then combined into the **F1** value, as in project 18:

$$F_1 = \frac{2 \cdot \text{hits}}{\text{found} + \text{existing}}$$

### 6.3 Look at each type separately

With four types, there are four F1 values. You can combine them in two ways. **Micro** throws all the finds into one pot, so frequent types dominate. **Macro** calculates the mean of the four values, so each type counts equally. If the model is brilliant at people and terrible at organizations, you only see it in the separate values. So always show them all.

**In BCI:** you have exactly the same problem when looking for epileptic seizures in an EEG. 99.9 % of all seconds are "no seizure". So you don't count seconds, but *events*: was the seizure found, and how many false alarms were there per day? And there's the same argument about whether half a find counts.

**🔒 Milestone 6 — your evaluation.** What's the token accuracy of a model that always says O? What are the F1 values per type, and how often does each type occur? How many of your mistakes are wrong limits, how many a wrong type, and how many completely invented or overlooked? How do you check your evaluation with a tiny example that you've counted by hand?

**A reviewer would ask:** "Which kind of mistake is the most frequent one, and what would help against it?"

**✏️ Exercise 6.1** · *Milestone 6 · core* — In ten notes, there are 10 finds. The model names 9, and 6 of them are completely right. (a) Calculate precision, recall and F1. (b) Of the three wrong ones, two have the right type but are one word too short, and one is completely invented. How many of the real finds were overlooked altogether? (c) The notes have 100 words, 85 of them O. The model labeled 92 words correctly. Compare with the model that always says O. (d) How would F1 change if the two finds that are too short counted as correct? (e) Type A has 90 finds with an F1 of 0.9, and type B 10 finds with an F1 of 0.3. Estimate the macro and the (roughly weighted) micro average. Which one do you report?

> ➡️ **Checkpoint: you now have everything for Milestone 6.** Optional practice for later: 6.2 and 🔥 6.3 (Part D).

---

## 7. Why can too much learning do harm?

*prepares **Milestone 7***

### 7.1 Four ways to fine-tune

**The question.** More training is better, isn't it? And faster learning saves time?

Here's my small experiment again, with the pre-trained network and the 300 examples, this time with different learning rates:

![Line chart of the share of correct answers on new examples over 40 passes. "Suitable" rises to 72 percent within ten passes and then slowly falls to 70. "Too large" jumps to 60 percent, falls back and stays at about 57. "Not pre-trained" stays at about 53, and "too small" stays below 50.](img/rates.svg)

- **Too small:** nothing happens. After 40 passes, the head is still almost random.
- **Suitable:** it gets better quickly, reaches its best value after about ten passes, and then slowly gets *worse*.
- **Too large:** one leap, and then it's over. The network has damaged its knowledge, and it never recovers.
- **Not pre-trained:** that's how little can be learned from 300 examples alone. "Too large" ends up just a few points above it. So the high learning rate has thrown away almost the whole value of the schooling.

(The learning rates of this little network are different from those of BERT. Only the *pattern* is the same.)

### 7.2 What's happening there?

Two different things, and it's important to tell them apart:

**Forgetting.** With steps that are too large, the weights leave the region where the general knowledge is stored. This is called **catastrophic forgetting**. The network then can neither do the old job nor the new one. You can recognize it from the fact that it goes wrong *immediately*, often already on the training data.

**Memorizing.** With many passes, the network begins to learn the 300 examples by heart, with all their coincidences. The training loss continues to fall, and the validation gets worse. You know this from project 20, Section 8. It comes *slowly*.

### 7.3 A search that doesn't deceive you

- **Take steps by factors,** not by sums: 1e-5, 3e-5, 1e-4, 1e-3.
- **Look at the curve** for each learning rate, after every pass, not only the last value.
- **Several seeds.** The results of fine-tuning fluctuate remarkably, because the head begins at random. A difference of one point with one seed means nothing.
- **Choose on the validation data.** The more you try out, the more the best value flatters you (project 17, Section 9).

**In BCI:** you adapt a decoder that was trained on 50 people to person 51, with 40 trials. That's exactly this situation: too few steps, and it doesn't know the person. Too many, and it forgets the 50 others and learns the noise of the 40 trials.

**🔒 Milestone 7 — your search.** Which learning rates and how many passes do you try out, and why these? What do the curves look like for training *and* validation? At which setting does it break, and is it forgetting or memorizing? How do you tell? How large is the spread between seeds? What would you recommend to somebody with ten times less data?

**A reviewer would ask:** "How do you know that it's forgetting, and not simply a bad seed?"

**✏️ Exercise 7.1** · *Milestone 7 · core* — Validation accuracy after passes 1, 2, 3, 5, 10: with 2e-5: 88, 91, 92, 91, 89. With 1e-4: 90, 90, 88, 86, 85. With 1e-3: 50, 50, 50, 50, 50. (Two classes, equally frequent.) (a) Which setting do you choose? (b) What happened with 1e-3? (c) With 2e-5, the training loss falls until the end. Why does the validation become worse from pass 5 on? (d) Why does 1e-4 reach its maximum earlier? (e) With three seeds, 2e-5 gives the values 92, 90 and 91, and 1e-4 gives 90, 91 and 90. What do you write in your report?

> ➡️ **Checkpoint: you now have everything for Milestone 7.** Optional practice for later: 💻 7.2 and 🔥 7.3 (Part D).

---

## 8. Do you have to change everything?

*prepares **Milestone 8***

### 8.1 Leave the school knowledge untouched

**The question.** If you have to be so careful not to destroy anything, why not simply *lock* the 110 million weights and only train the head?

You can do that. It's called **feature extraction**, or a *frozen base*. The network then only translates each text into a list of 768 numbers, and on top of this, you train something small, basically a logistic regression.

This has three advantages:

**Memory.** When training, the computer has to store much more than the weights: a gradient for each of them, and with Adam two more numbers (project 20, Section 6). So instead of 4 bytes per weight, it's 16:

| | Full training | Frozen base |
|---|---|---|
| weights | 0.44 GB | 0.44 GB |
| gradients and Adam | 1.32 GB | almost nothing |
| together | 1.76 GB | 0.44 GB |

(There are also the intermediate results of the layers. For a frozen base, you don't have to keep them.)

**Time.** The base always gives the same numbers for the same text. So calculate them *once* and save them. After that, each pass only takes a moment. That's the cache from project 27!

**Safety.** Nothing can be forgotten.

### 8.2 And what does it cost?

The list of 768 numbers was made for filling in gaps, not for Ola's shelves. Maybe it contains what she needs, and maybe it doesn't. With full training, the network can *rearrange* its knowledge for the new task.

In my small experiment, it looked like this:

| Examples | Frozen | Full |
|---|---|---|
| 300 | 76 % | 72 % |
| 3,000 | 80 % | 78 % |
| 10,000 | 80 % | 80 % |

With little data, frozen was better, because there was less to memorize. With more data, the advantage disappeared. But be careful: in this example, the general knowledge fit the new task *perfectly*. With BERT and real texts, it's usually different: full fine-tuning is often clearly ahead as soon as there are some thousand examples. That's why you measure it yourself.

There are also steps in between: unlock only the top layers, or a smaller learning rate for the lower ones. And in project 43, you'll meet an elegant one.

**In BCI:** a large, frozen network, and a tiny head for each person. The head is trained in a minute, fits into the device, and the data doesn't have to leave the house. For many people, that's the most realistic way to everyday use.

**🔒 Milestone 8 — your comparison.** How many weights are trained in each case? How long does a pass take, and how much memory is used at most? Is the accuracy worth the effort? At which amount of data would your recommendation change, and how could you check this with the data you have? Did you look for a suitable learning rate separately for both versions? (The head alone can take larger steps. Why?)

**A reviewer would ask:** "Was the frozen version worse, or only trained worse?"

**✏️ Exercise 8.1** · *Milestone 8 · quick* — (a) A model has 66 million weights with 4 bytes each. How much memory is needed for the weights alone, and how much with gradients and Adam? (b) The base needs 20 ms per text, and the head 0.01 ms. There are 5,000 texts and 10 passes. How long does it take if you go through the base every time? (Ignore the way back.) And if you save the 768 numbers? (c) How much space do the saved numbers take (4 bytes each)? (d) Why may the head take a larger learning rate if the base is frozen?

> ➡️ **Checkpoint: you now have everything for Milestone 8.** Do it, then Part C. Optional practice for later: 8.2 and 🔥 8.3 (Part D).

---

# Part C — Readiness self-test

Answer in your own words, without this document. There are no answers here: if you can't answer one, read the section again.

1. Why are pieces of words better than whole words, and better than letters? (§1)
2. What happens to the end of a very long text? (§1)
3. Explain query, key and value with an example of your own. (§2)
4. Why is the product divided by the square root of the length? (§2)
5. What does a network learn by filling in gaps? (§3)
6. Why is the learning rate so small when fine-tuning? (§3, §7)
7. Which cases do you look at when comparing two models on the same texts? (§4)
8. What are B and I needed for? (§5)
9. What can go wrong when transferring labels to pieces, and how do you find it? (§5)
10. Why is the accuracy per word misleading? (§6)
11. How do you tell forgetting and memorizing apart? (§7)
12. When would you lock the base? (§8)

---

# Part D — More practice (optional)

No milestone needs this part, and it doesn't count in the evaluation. It's for the days when you want to go deeper, or when you want to know whether you have really understood something.

- **When?** Best a few days after the milestone. Then you have to remember the idea instead of copying it from the page you have just read.
- **Which?** Pick what interests you. The number shows the section with the theory, the tag shows the milestone.
- **How long?** ✏️ on paper: 5 to 20 minutes. 💻 a small simulation with invented data: 20 to 40 minutes. 🔥 extra hard: it needs several ideas at once, so plan up to an hour.
- **Stuck?** Every 🔥 exercise has a hidden hint. All answers are in the last part of [CONCEPTS_answers.md](CONCEPTS_answers.md).

## Optional exercises

**✏️ Exercise 1.2** · *Milestone 1 · optional* — **Glue it yourself.** A tiny corpus: "that" (5 times), "hat" (4), "hats" (3), "chat" (2). Begin with single letters.

1. Count all neighboring pairs (weighted with the frequency of the words). Which ones are the most frequent?
2. Carry out four rounds. If there's a tie, take the pair that comes earlier in the word.
3. Which pieces do you have at the end? How is each of the four words written?
4. How is the new word "chats" cut with your pieces? (Assume that the single letters are still available.)
5. What would happen if you continued for a very long time?

**💻 Exercise 2.2** · *Milestone 2 · optional* — **Why the root is there.** Create two lists with d random numbers each (mean 0, spread 1) and multiply them as a comparison.

1. Repeat this 10,000 times for d = 4, 64 and 768. What's the spread of the results?
2. Explain this with a rule about sums of independent numbers.
3. Now calculate the softmax of 10 such comparisons for d = 64, with and without dividing by the root. How large is the largest share on average?
4. What does a share of almost 100 % mean for the learning? (Think of the gradient of softmax.)

**✏️ Exercise 3.2** · *Milestone 3 · optional* — **The timetable.** You have 8,000 texts, batches of 32 and 3 passes. The learning rate should rise evenly from 0 to 3e-5 in the first 10 % of the steps, and then fall evenly to 0.

1. How many steps are there altogether, and how many of them are warm-up?
2. What's the learning rate at step 30, at step 75 and at step 750?
3. Draw the curve.
4. Your graphics card only has enough memory for batches of 8. How can you still achieve the effect of 32? (Hint: gradients can be added up.)
5. You take batches of 8 *without* this trick. What changes?

**✏️ Exercise 4.2** · *Milestone 4 · optional* — **Cut off.** In a dataset, 20 % of the texts are longer than 512 pieces. BERT only reads the beginning. On the short texts, it's right in 94 % of the cases, and on the long ones in 84 %. The simple model is right in 88 % on both.

1. Calculate the overall accuracy of both.
2. What does the overall number hide?
3. Suggest three ways to handle the long texts.
4. Reviews often have their conclusion at the end. Which simple change could help with this?
5. Would it be fair to test only on the short texts? Under which condition?

**✏️ Exercise 5.2** · *Milestone 5 · optional* — **Impossible sequences.** A model labels each word on its own. Sometimes, this gives sequences that don't exist at all.

1. Which of these are impossible? "O B-T I-T O", "O I-T O", "B-T I-P", "B-T B-T I-T", "I-T I-T"
2. Suggest a simple repair for each impossible one.
3. Two people repair differently. What does this mean for their F1 values?
4. How could the model itself be prevented from giving impossible sequences? Describe the idea without a formula.

**✏️ Exercise 6.2** · *Milestone 6 · optional* — **Micro or macro?** A model for three types: people (200 finds: 190 found, 180 of them right), places (100 finds: 100 found, 80 right), organizations (20 finds: 10 found, 4 right).

1. Calculate the F1 for each type.
2. Calculate the macro average.
3. Calculate the micro F1 (all in one pot).
4. Who would want to report which number, and why?
5. For organizations, you find 4 more correct ones with the same number of wrong ones. By how much do macro and micro rise?

**💻 Exercise 7.2** · *Milestone 7 · optional* — **Forgetting with a straight line.** You don't need a large network for this effect. Take a linear model with 50 weights. The "school knowledge" w₀ is random. The new task has the weights w* = w₀ + a small random change (spread 0.35).

1. Create 40 examples of the new task with noise (spread 1.5). Start gradient descent at w₀ (step size 0.05), and after each step, measure the distance to w*.
2. When is the distance smallest? What happens after that?
3. Repeat it with a start at 0 instead of w₀.
4. After how many steps is the result *worse* than without any fine-tuning?
5. Translate the result into a rule for fine-tuning with little data.

**✏️ Exercise 8.2** · *Milestone 8 · optional* — **Ten heads.** You want to try out 10 different heads with 20 passes each. There are 20,000 texts. The base needs 15 ms per text forward, and if it's trained as well, three times as much. A head needs 0.02 ms.

1. How long does it take with a full training each time?
2. And with a frozen base, without saving the features?
3. And with saving?
4. At which point would you still have to recalculate the saved features?
5. What's the catch if you want to use data augmentation (project 21, Section 5)?

## Extra hard

**🔥 Exercise 1.3** · *Milestone 1 · extra hard* — **Greedy isn't clever.** "Always the longest piece from the left" is fast, but not always right.

1. The list contains: un, una, ##able, ##b, ##l. How is "unable" cut? Is there a better way?
2. Construct a list and a word for which the greedy method needs 4 pieces, although 2 would be enough.
3. Describe a method that always finds the cut with the fewest pieces. (Think from the left: what's the best way to reach each position?)
4. How many steps does your method need for a word with n letters, if looking something up in the list counts as one step?
5. Why does BERT nevertheless use the greedy method, and why does it hardly matter in practice?

<details>
<summary>Hint</summary>

For 3, give each position in the word a number: the smallest number of pieces with which you can get there.

</details>

**🔥 Exercise 2.3** · *Milestone 2 · extra hard* — **Attention is blind to order.** Let X be the matrix with one row per word. Then Q = XA, K = XB, V = XC.

1. Swap two rows of X. What happens to the rows and columns of $QK^T$?
2. Show that the results are the same as before, only with swapped rows.
3. What does this mean for "the dog bites the man" and "the man bites the dog", if all the results are added up at the end?
4. Now each word additionally gets a list that is 1 at its own position and 0 everywhere else. Invent queries and keys (made only from these positions) so that each word looks at its *direct predecessor*.
5. How large do you have to make the numbers in order for almost 100 % to fall on the predecessor?

<details>
<summary>Hint</summary>

Write the swapping as a matrix P in front of X. Where does P appear in the product of QP and KP?

</details>

**🔥 Exercise 6.3** · *Milestone 6 · extra hard* — **When should you keep quiet?** A model has found 50 entities, 40 of them right. 60 really exist. Now there's another candidate, and the model is only sure with the probability p.

1. Calculate the current F1.
2. F1 = 2 · hits / (found + existing). Which value do you expect if the candidate is added?
3. Show that it's worth it exactly when p is larger than *half* of the current F1.
4. So is the usual threshold of 0.5 too strict or too loose here? What does this mean for a model with an F1 of 0.3?
5. You have 100 candidates with their probabilities, sorted from the surest to the least sure. Use (3) to describe how many of them you should name.

<details>
<summary>Hint</summary>

Compare 2(40 + p)/(51 + 60) with 2 · 40/(50 + 60). When is a fraction increased by adding p on top and 1 at the bottom?

</details>

**🔥 Exercise 7.3** · *Milestone 7 · extra hard* — **Not too far from home.** A linear model is fine-tuned. One person uses a penalty for the distance from the pre-trained weights, $\Vert y - Xw \Vert^2 + \alpha \Vert w - w_0 \Vert^2$. Another one simply stops gradient descent early.

1. Show that the first person's solution is $w = w_0 + (X^T X + \alpha I)^{-1} X^T (y - X w_0)$. Describe it in words.
2. What comes out for α = 0, and what for a very large α? Which well-known method do you get with $w_0 = 0$?
3. Now look at a model with one single weight and $x^T x = \lambda$. The loss is $\frac{1}{2} \Vert y - x w \Vert^2$. Show that gradient descent with the step size η covers the share $1 - (1 - \eta \lambda)^t$ of the way from $w_0$ to the solution after t steps.
4. With the penalty, the share is $\lambda/(\lambda + \alpha)$. What do both have in common for large and for small λ?
5. So why is "few passes with a small learning rate" a kind of Ridge?

<details>
<summary>Hint</summary>

Set u = w minus w0. Then the first problem is a completely ordinary ridge regression for u.

</details>

**🔥 Exercise 8.3** · *Milestones 1–8 · extra hard* — **Check the report.** Exactly one of these statements from an invented report about customer letters is fine. Find it, and explain for each of the others what's wrong.

> **A.** "Head 7 in layer 5 connects 'refund' with 'angry'. This proves that the model understands why people complain."
>
> **B.** "BERT: 94.1 % (2,000 letters, split A). TF-IDF: 91.8 % (from last year's report, 800 letters). So BERT is better by 2.3 points."
>
> **C.** "On the same 3,000 test letters, only BERT was right 210 times, and only the simple model 120 times. That's 3 points and far more than chance. Both got 20 tuning attempts on the validation set. BERT needs 90 times as long per letter."
>
> **D.** "Our name recognition labels 97 % of all words correctly. So 97 % of the names are found."
>
> **E.** "We trained with a learning rate of 0.001. After one pass, every letter was assigned to class 1. So BERT isn't suitable for our data."
>
> **F.** "After 15 passes, the training loss was 0.001. That was the best model, and we're using it."
>
> **G.** "The frozen version reaches 84 %, the full one 93 %. We used the learning rate 2e-5 for both, so that it's fair."
>
> **H.** "The tokenizer of the larger model has more pieces. So we combined it with the smaller model."

1. Which statement is fine, and what makes it good?
2. What's wrong with the others?
3. For D: how large could the share of found names be in the worst case, if 3 % of the words are names with one word each?
4. For G: what exactly would be a fair comparison?

<details>
<summary>Hint</summary>

For D, think about what a model does that never finds anything.

</details>
