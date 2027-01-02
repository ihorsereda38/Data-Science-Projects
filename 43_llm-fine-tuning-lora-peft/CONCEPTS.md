# 43 — Concepts: The museum guide that talks like a sailor (LoRA)

Companion to [the brief](43_llm-fine-tuning-lora-peft.md). Answers to the ✏️ exercises: [CONCEPTS_answers.md](CONCEPTS_answers.md).

## How to use this document

Read a section right before the milestone it belongs to, then go to your notebook. The study path in A1b shows the order.

In this project, you take a large language model that can already do almost everything, and teach it one more habit. There are three ways to do this: ask it better (prompting), hand it a cheat sheet (RAG), or train it (fine-tuning). Most mistakes happen because somebody chose the wrong one. So this document is mainly about *what each way can change and what it can't*, and about how you can train such a giant without a data center. You need attention and fine-tuning from [project 32](../32_transformer-nlp-bert-fine-tuning/CONCEPTS.md) (Sections 2, 3 and 7), and the main directions from [project 11](../11_eeg-spatial-decomposition-pca-ica-tsne/CONCEPTS.md).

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
| 1 Baselines | What can it do before you teach it anything? | next word, prompt, criteria | 1 |
| 2 Dataset | What does a good lesson look like? | template, loss mask, end sign | 2 |
| 3 Understand LoRA | How do you change a giant with a small note? | narrow strips, rank, memory | 3 |
| 4 Fine-tuning | When do you stop? | two curves, learned by heart | 4 |
| 5 Sensitivity | Which knobs matter? | learning rate, rank | 5 |
| 6 Evaluation | Did it get better? | same questions, blind, judges | 6 |
| 7 Three ways | Lesson, cheat sheet or instruction? | behavior, knowledge | 7 |
| 8 Forgetting | What did it lose? | general skills, overdoing it | 8 |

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

1. ✏️ A network has learned a lot, and you continue training it on a small task. What happens if the learning rate is too large? (Project 32, Section 7)
2. ✏️ A table has 5 rows and 4 columns, and its rank is 1. What do its rows look like? (Project 11, Section 5)
3. ✏️ The model gives the right word a probability of 0.5. What's its loss, −ln p? And at 0.01?

## A3. Reading list (only if you want a second explanation)

| Topic | Source | Where |
|---|---|---|
| The idea itself | Hu et al. (2021), *LoRA: Low-Rank Adaptation of Large Language Models* | sections 1 to 4 |
| With even less memory | Dettmers et al. (2023), *QLoRA* | sections 1 to 3 |
| Everything built by hand | Raschka (2024), *Build a Large Language Model (From Scratch)* | chapter 7 and appendix E |
| Training or looking it up? | Ovadia et al. (2023), *Fine-Tuning or Retrieval?* | sections 1 to 4 |
| What LoRA forgets | Biderman et al. (2024), *LoRA Learns Less and Forgets Less* | figures and discussion |

---

# Part B — Concepts

**The example.** The harbor museum has an audio guide. Visitors ask: "Where's the red lantern?" And it answers: "The red lantern is in room 7." That's correct, but boring. Greta, who runs the museum, has two wishes. First, the guide should talk like Old Finn, a sailor who used to show people around: "Ahoy! The red lantern lies in room 7, matey." Second, it should know that half of the exhibits are moving to other rooms this winter. Both wishes sound alike ("teach the guide something new"). But they need completely different tools.

For my experiments, I built a tiny language model with 128,000 weights. It knows 120 exhibits, their rooms and their centuries, it can add and repeat words, and it has read a few sailor's tales. So it knows the word "ahoy", but it never uses it in an answer about a room.

---

## 1. What can it do before you teach it anything?

*prepares **Milestone 1***

### 1.1 A machine that continues texts

**The question.** Before you train, you'd like to know how good the model already is. But how do you "ask" a language model at all?

A language model does exactly one thing. It reads a text and says which word could come next. More precisely, it gives a probability to every word it knows. After "The red lantern is in", this could be:

| Next word | Probability |
|---|---|
| room | 0.90 |
| the | 0.07 |
| Hamburg | 0.01 |
| all the others | 0.02 |

It picks one, adds it to the text, and starts all over again with the longer text. That's how an answer comes about, word by word. (Strictly speaking, piece of a word by piece of a word, see project 32, Section 1.) The text that you put in front is called the **prompt**.

So the model doesn't notice that it's being asked something. It continues a text that contains a question. A raw **base model** might just as well continue with ten more questions, because on the internet, questions often come in lists. That's why there are **instruct models**. They've already practiced with many examples of "first a question, then an answer". Take one of these for your project.

### 1.2 Asking with and without examples

Greta first tries it without any training. Above each question, she writes: "You're Old Finn, a sailor. Answer like him." That's **zero-shot**: only an instruction, no example.

Then she also puts three finished answers in front of it. That's **few-shot**. The model sees a pattern and continues it. This is often surprisingly good, and sometimes so good that you don't need any training at all!

But it has a price. Nothing in the model changes. So it has to read everything again for *every* question. Three examples with 80 words each are 240 additional words, maybe 10,000 times a day.

(Large models can do this because they've read so much. My tiny one can't: examples in the question only confuse it. So I have no numbers for you here. You'll see them in your notebook.)

### 1.3 What does "good" mean?

"Sounds like Finn" isn't a criterion, because two people would argue about it. Before Greta asks the first question, she writes a list. Every item can be answered with yes or no:

1. Does it begin with "Ahoy"?
2. Is the room right?
3. Two sentences at most?
4. Is nothing made up?

Look closely at what kind of items these are. Numbers 1 and 3 are about **behavior**, and numbers 2 and 4 about **knowledge**. Always count both separately. If you mix everything into a single grade, you can't see later which tool has improved what (Section 7).

A program can check the first three. For number 4, you need a human, or a second language model as a judge. It has its own traps (Section 6).

### 1.4 The same question, two answers

Normally, the next word is *drawn* at random, according to the probabilities. So if you ask twice, you get two different answers. The **temperature** sets how strongly this varies. At 0, the model always takes the most probable word.

For a comparison, you don't want this kind of luck. So use temperature 0 for all candidates, or ask every question several times.

And how many questions do you need? If 70 % of the answers are right, this number is only accurate to ±13 points with 50 questions, and to ±6 points with 200. If you hope for 5 points from your training, you won't see them with 50 questions.

**In BCI:** there are now large models that were pretrained with thousands of hours of EEG. They too are first tested as they are, without having seen a single second of the new person. Only then do you know what the calibration has brought.

**🔒 Milestone 1 — the baseline.** Which task do you choose? Which of your criteria are about behavior, and which are about knowledge? Which of them can a program check? How many questions do you need to notice the improvement you're hoping for? And how many prompts did you try out? (If you try twenty of them on the same questions, the best one was also lucky.)

**A reviewer would ask:** "How much work did you put into the prompt before you started training?"

**✏️ Exercise 1.1** · *Milestone 1 · core* — (a) Look at the table in 1.1. What does the model say at temperature 0? In how many of 100 draws does it say something other than "room"? (b) Few-shot with five examples of 60 words each, and 8,000 questions a day: how many additional words does the model read per day? (c) Behavior or knowledge: "The answer is a valid table"; "The entrance fee is right"; "It never uses more than 30 words"; "It names the right opening hours". (d) Model A gets 16 of 20 questions right, and model B 18 of 20. What can you say? (e) Greta tries 15 prompts with the same 50 questions and reports the best one: 82 %. What's wrong with this?

> ➡️ **Checkpoint: you now have everything for Milestone 1.** Optional practice for later: 1.2 (Part D).

---

## 2. What does a good lesson look like?

*prepares **Milestone 2***

### 2.1 A conversation becomes one long text

**The question.** Greta has 200 questions with answers from Old Finn. How do you teach them to a machine that can only continue texts?

You glue the question and the answer together into one text. Special signs in between show who's speaking. For my tiny model, this looks like this:

`Q where red-lantern ? A ahoy ! the red-lantern lies in room 7 , matey . E`

Q and A stand for "question" and "answer", and E means "end". Large models use longer signs for the same thing, and every family of models has its own. All of them together are the **chat template**. The program that cuts the text into pieces (the tokenizer) comes with the right template. So never build it by hand.

### 2.2 Only the answer counts

During training, the model guesses every next word. Then it's told how much the right word surprised it:

$$\text{loss} = -\ln p$$

Here, p is the probability it had given to the right word. If it was completely sure (p = 1), the loss is 0. At p = 0.5, it's 0.69, and at p = 0.01, it's 4.6. At the end, you take the mean over the words.

But over which words? The guide should learn to *answer* like Finn. It doesn't have to learn to *ask* like the visitors. So you only count the words of the answer, and the question is just there to be read. This is called a **loss mask**.

(In my tiny model, this doesn't make a big difference: 84 % right answers with the mask, 78 % without it. But its questions are only five words long. In a real dataset, a question with its material often has hundreds of words, and then the model mainly practices asking.)

### 2.3 Three mistakes that nobody reports

None of these causes an error message. The training runs, the loss falls, and the result is bad. I built in each one on purpose:

| Lesson | sounds like Finn and right room |
|---|---|
| everything in order | 84 % |
| without the end sign E | 54 %, and every third answer never stops |
| the "?" and "A" of the template are missing | 0 % |


1. **The end is missing.** Your example stops after the last word, but the E isn't there. So the model never learns that an answer is *over*. It talks and talks.
2. **The wrong signs.** You train with one template and ask with another one. For the model, that's like a different language.
3. **Twins in the exam.** "Where's the red lantern?" is in the training, and "Where is the red lantern?" is in the validation. Then you're testing its memory (project 32 had the same problem with copied texts).

There's only one remedy, and it's cheap. Print five finished examples as *text*, exactly as the model gets them, and read them sign by sign.

### 2.4 Few, but good ones

How many examples does the guide need? I tried it out:

| Examples | sounds like Finn | right room |
|---|---|---|
| 1 | 13 % | 3 % |
| 3 | 61 % | 20 % |
| 10 | 90 % | 47 % |
| 30 | 92 % | 74 % |
| 90 | 98 % | 94 % |

(Always with about the same number of steps, and asked about 30 exhibits that don't appear in the examples.)

The first column is good news. A new *habit* is learned quickly, because it's always the same. Ten examples are almost enough.

But look at the second one! Before the training, the guide knew *every* room. Nobody has moved a single exhibit, and still it suddenly names wrong rooms. With only three examples, it hears the same three rooms again and again, and soon it believes that everything is there. So a small lesson can damage what was there before. That's what Section 8 is about.

So you need variety more than quantity. 200 careful, different examples are better than 5,000 that somebody copied together. And the model learns exactly what's in there, including the mistakes.

**In BCI:** there's a template here as well. If a model was pretrained with EEG that was filtered from 0.5 to 40 Hz, cut into windows of 4 seconds and divided by its spread, then your recordings have to go through exactly the same steps. Otherwise, you're asking in the wrong language, and no error message appears.

**🔒 Milestone 2 — your dataset.** Where do your examples come from, and who checked them? What does one look like as a text, sign by sign? Where does the part begin that counts? Is the end sign there? How do you make sure that there are no twins in the training and validation? What would a model learn from your dataset that you don't want?

**A reviewer would ask:** "Show me one finished example, exactly as the model sees it."

**✏️ Exercise 2.1** · *Milestone 2 · core* — (a) The model gives the four words of an answer the probabilities 0.9, 0.5, 0.8 and 1.0. What's the mean loss? (b) Why is the loss of the *question* usually higher than that of the answer, even after the training? (c) Somebody forgets the mask. The question has 40 words, and the answer has 10. Which part mainly determines the loss that they see? (d) After fine-tuning, the guide answers correctly and then invents three more questions and answers them. What's the probable reason? (e) Greta has 200 examples. In 180 of them, the answer begins with "Ahoy!", and in 20 with "Hello,". What's she going to get at temperature 0, and what when drawing?

> ➡️ **Checkpoint: you now have everything for Milestone 2.** Optional practice for later: 2.2 and 🔥 2.3 (Part D).

---

## 3. How do you change a giant with a small note?

*prepares **Milestone 3***

### 3.1 Sixteen million knobs in one table

**The question.** A language model with 3 billion weights is supposed to learn to say "Ahoy". Do you really have to touch 3 billion knobs for that?

Almost all the weights are in large tables. One of them takes a list of 4,096 numbers and turns it into another list of 4,096 numbers. So it has 4,096 · 4,096 = 16.8 million weights, and a model contains hundreds of such tables.

If you train all of them, you don't just need space for the weights. For each weight, you also need its gradient, and two notes for Adam (project 20, Section 6). So it's four numbers instead of one. With 4 bytes per number, that's 48 gigabytes for 3 billion weights. A free graphics card on the internet has about 15.

### 3.2 A large table made of two narrow strips

Think of a multiplication table. It has 10 · 10 = 100 numbers. But you don't have to write down all of them. Two strips with the numbers from 1 to 10 are enough, one on the left and one on top. You get every other number by multiplying.

So the large table *looks* big, but there are only 20 numbers in it. Every row is a multiple of the top strip. In mathematics, this is called **rank 1**. If you add up two such tables, each made of its own two strips, you get rank 2, and so on.

![On the left, a tall narrow strip and a flat narrow strip. Multiplied, they give a large table in which all the rows look alike except for their brightness. On the right, two pairs of strips give a table with a richer pattern.](img/strips.svg)

Here's the trick. You leave the large table W alone. You only learn the *change*, and you force it to consist of a few strips:

$$W_{\text{new}} = W + B \cdot A$$

A consists of r flat strips (r rows, 4,096 columns), and B of r tall ones (4,096 rows, r columns). That's called **LoRA**, *low-rank adaptation*. The number r is the rank, and you choose it yourself.

How many numbers are this? For each rank, one flat and one tall strip: 4,096 + 4,096. With r = 8, it's 8 · 8,192 = 65,536. That's 0.4 % of the 16.8 million.

### 3.3 The original stays frozen

Nobody really adds up the tables during training. The input simply takes two paths at the same time:

$$y = W x + \frac{\alpha}{r} \cdot B (A x)$$

On the main road, x goes through the frozen giant W, as before. On the side path, x first becomes a short list with only r numbers (A x), and B turns this back into a long list. Both are added up. Only A and B are trained.

![The input x goes along two paths: on the main road through the large frozen table W, and on the side path first through A, which makes 8 numbers out of 4,096, and then through B, which makes 4,096 again. At the end, both are added up.](img/path.svg)

Two details:

- **The start.** A starts with random numbers, and B with zeros. So at the beginning, B · A = 0, and the model answers exactly as before. You start at a good point and walk away from it slowly.
- **The volume knob.** The factor α/r sets how loud the side path is. If you double α, every change has twice the effect, similar to a larger learning rate.

And if you don't like the result, you just throw away the two strips. Finn's way of speaking is a file with a few megabytes. Greta can have one for Finn, one for children and one for the night tour, all for the same giant. If you want to, you can also add B · A into the large table once and for all. Then the side path is gone, and the model is as fast as before.

### 3.4 Why is so little enough?

It sounds impossible: 0.4 % of the numbers, and it still works? But look at what has to be learned. The language, the grammar and the museum are already there. Only the *tone* changes, in the same way in every answer. The model is complicated, but the change is simple.

You can check this. I first trained my tiny model *without* any strips, so all the weights were allowed to change. Then I looked at how many directions the change really uses (with the main directions from project 11):

| Directions | of the change | of the weights |
|---|---|---|
| 1 | 25 % | 6 % |
| 2 | 43 % | 11 % |
| 4 | 64 % | 21 % |
| 8 | 83 % | 36 % |
| 16 | 92 % | 59 % |

(Of 64 directions, mean over the twelve large tables of the model.) Four directions already hold two thirds of the change, but only a fifth of the weights. So the change really is much simpler than the model. And that's why a few strips are enough to write most of it down.

### 3.5 What does it save, and what doesn't it save?

Here's the calculation for 3 billion weights (without the space for the intermediate results, which depends on the length of the texts):

| | the giant | for training | together |
|---|---|---|---|
| train everything | 12 GB | 36 GB | 48 GB |
| LoRA, giant in 16 bits | 6 GB | 0.3 GB | 6.3 GB |
| LoRA, giant in 4 bits | 1.5 GB | 0.3 GB | 1.8 GB |

The last row is called **QLoRA**. The giant is stored very roughly, with only 16 different values per number. That's possible because nobody trains it. The strips stay exact.

But LoRA doesn't save much *time* per step. Every text still has to go through the entire giant, forwards and backwards. You mainly save memory, and the size of the file.

**In BCI:** this fits like a glove. Every person's brain is a little different, and you only have a few minutes of data from each one. So you pretrain a large model with everybody, freeze it, and learn a small strip for each person. That's the same idea as aligning new people in [project B06](../B06_riemannian-geometry-bci/CONCEPTS.md): the difference between two people is simple, even if the brain isn't.

**🔒 Milestone 3 — in your own words.** Explain it on one page, without a formula from this document and with the numbers of *your* model. How large are its tables? Which of them get strips? How many numbers do you train, and what share is that? How many gigabytes do you save, and where exactly? What does your model say right after you've added the strips, before the first step, and why? Give the page to somebody who doesn't know LoRA. Could they explain it to you?

**A reviewer would ask:** "Why don't you start with zeros in both strips?"

**✏️ Exercise 3.1** · *Milestone 3 · core* — (a) A table has 2,048 rows and 2,048 columns. How many weights is this? How many does LoRA need with r = 4, and what share is it? (b) The tall strip is (1, 2, 0, 3), and the flat one (2, 0, 1). Write down the table. What do you notice about its rows? (c) Is the table with the rows (1, 2), (2, 4), (3, 7) of rank 1? (d) Why does the model give exactly the same answers as before right after the strips were added? (e) Greta wants ten different voices. What does she have to store with LoRA, and what without it?

> ➡️ **Checkpoint: you now have everything for Milestone 3.** Optional practice for later: 3.2 and 🔥 3.3 (Part D).

---

## 4. When do you stop?

*prepares **Milestone 4***

### 4.1 What does a loss of 0.9 mean?

**The question.** The training is running, and numbers are rolling across the screen: 2.31, 1.87, 1.52. Is this good?

The loss is the mean of −ln p over the words of the answer. So you can turn it around: $e^{-\text{loss}}$ tells you which probability the model typically gives to the right word. At 2.3, it's 10 %. At 0.9, it's 41 %, and at 0.1, it's 90 %.

But don't expect 0. Finn could have said "matey" or "my friend", and both would be fine. There's always a rest that nobody can guess. How large it is depends on your texts. So you can't compare your loss with somebody else's, only with your own one from before.

### 4.2 Two curves

I made my experiment more realistic. Now Finn adds a remark after each answer, three words long and different every time. Nobody can predict it. The guide practices with 40 examples, and every few passes, it takes the practice exam with other exhibits:

![A line chart over 150 passes through the 40 examples. The loss on the training examples keeps falling from 7.6 to 0.02. The loss on new examples first falls as well, reaches its lowest point of 0.93 after 25 passes, and then rises again to 1.5.](img/curve.svg)

At first, both fall together. The guide learns what all the answers have in common. After 25 passes, they part. From then on, it only gets better on sentences that it has already seen. You know this picture from [project 20](../20_neural-networks-mnist-digit-classification/CONCEPTS.md) (Section 8).

What does it learn in this second part? I checked it with the remarks. Is the guide able to recite the right one for the training questions?

| Passes | recited | new: like Finn | new: right room |
|---|---|---|---|
| 15 | 0 % | 80 % | 68 % |
| 30 | 3 % | 82 % | 76 % |
| 60 | 42 % | 76 % | 74 % |
| 150 | 100 % | 82 % | 74 % |

("New" means: asked about exhibits that don't appear in the examples.)

So that's what "overfitting" means here: it learns pure chance by heart. With only 40 examples, this happens quickly.

But the table also shows something else. The answers to new questions *didn't get worse* between pass 30 and 150, although the loss rose a lot. It's only more and more sure of wrong remarks. So always look at both: the curve, and real answers that you score with your criteria.

### 4.3 The settings of the first run

You can begin with values that have worked for many people, and then change them in Section 5:

- **Rank** r = 8 or 16, and α the same or twice as large.
- **Where?** At least the tables for "question" and "value" in every attention layer (project 32, Section 2), often all large tables.
- **Learning rate** about 0.0001 to 0.0002. That's larger than for training everything, because the strips start at zero.
- **Passes:** one to three. With a few hundred examples, look at the practice exam several times per pass.

Then, before you let it run for an hour, try something: take only ten examples and let the loss go to almost zero. If that doesn't work, something is broken (mask, template, learning rate), and the long run would have been for nothing.

**In BCI:** the calibration for a new person is often just 40 trials. So you have to stop early here as well, and you need trials that the training didn't see. Nobody likes to give any away when there are so few. But without them, you're flying blind.

**🔒 Milestone 4 — your first run.** Which settings do you choose, and why exactly these? What loss do you expect before the first step? After how many steps do you look at the practice exam? Which answer does the model give to three fixed questions before, in the middle and after? At which point do you stop, and how did you decide that? Did it learn anything by heart, and how can you tell?

**A reviewer would ask:** "Your training loss is 0.05. Is this good news?"

**✏️ Exercise 4.1** · *Milestone 4 · core* — (a) The loss per word is 0.69. What probability does the right word typically have? (b) Training loss 0.05, loss in the practice exam 1.9. What has happened? (c) Both are at 1.9 and hardly move. Name two possible causes. (d) Somebody has 300 examples and a batch size of 4. How many steps are one pass? How often would you look at the practice exam? (e) The loss in the practice exam rises from 0.9 to 1.1, but the answers pass the checklist just as often as before. How is this possible?

> ➡️ **Checkpoint: you now have everything for Milestone 4.** Optional practice for later: 4.2 (Part D).

---

## 5. Which knobs matter?

*prepares **Milestone 5***

### 5.1 The learning rate first

**The question.** Rank, α, learning rate, passes, which tables: there are dozens of combinations. Where do you start?

I tried it with my tiny model. Forty examples, always 30 passes, three repetitions each. The number says how many answers sound like Finn *and* name the right room (in %):

| Learning rate | Rank 1 | Rank 4 | Rank 16 | all |
|---|---|---|---|---|
| 0.0001 | 0 | 0 | 39 | 66 |
| 0.001 | 44 | 74 | 90 | 99 |
| 0.003 | 48 | 84 | 92 | 98 |
| 0.01 | 47 | 59 | 67 | 60 |
| 0.03 | 0 | 4 | 3 | 13 |

(The last column trains all the weights, without LoRA.)

First look down a column. From top to bottom, it goes from "hasn't noticed anything yet" through "good" to "destroyed". The learning rate decides between 0 and 92 %. Then look along a row, for example the one with 0.003. The rank matters too, but much less, and the gain becomes smaller and smaller: from 1 to 4, it's 36 points, and from 4 to 16 only 8.

So the learning rate comes first, in steps of a factor of 3. Only then the rank.

### 5.2 How do you recognize what's wrong?

| | training loss | practice exam | answers |
|---|---|---|---|
| too little (small rate, few passes) | high | high | as before |
| just right | low | lowest point | right and in style |
| too much (many passes) | almost 0 | rises again | learned by heart |
| broken (rate too large) | jumps or rises | very high | nonsense |

In my table, the top left corner (rank 1, rate 0.0001) is "too little": a loss of 2.7, and all the answers sound like before. In the bottom row, everything is broken. For your milestone, you need at least one of these cases, and the evidence for it.

### 5.3 Is a higher rank always better?

In my table, training everything wins: 99 %. I don't want to hide that. My model is tiny, its tables are only 64 wide, so a rank of 4 is already a sixteenth of it. The tables in large models are 4,096 wide, and there, 8 or 16 strips often reach almost the same as the full training, for one percent of the memory.

What does a higher rank cost? Memory and a larger file, and with few examples, you also learn the noise by heart more easily. So go up as long as the practice exam notices it, and then stop.

Be careful with α. The side path is multiplied by α/r. If you double the rank and leave α as it is, the side path becomes half as loud. Then you've changed two things at once! So keep α/r the same when you compare ranks. (In my experiments, it was always 2.)

### 5.4 One at a time, or everything at once?

If you only change one knob at a time, you save runs, but you miss it when two of them work together. With a small rank, for example, you may need a larger rate. So at least for the two most important knobs, a small table like the one above is better: three ranks times three rates are nine runs. And repeat the best ones with other seeds. Otherwise, you're choosing luck (project 17, Section 9).

**In BCI:** how large may the change be that you allow for a new person? That's the same question. With five minutes of data, perhaps you may only move the mean. With an hour, a few strips. The more you allow, the more noise you learn as well.

**🔒 Milestone 5 — your table.** Which values do you choose for the rate, and which for the rank? Do you keep α/r the same? How many runs can you afford, and how many repetitions does each one get? Which cell shows too much, and which one too little, and what exactly is your evidence (curves *and* answers)? Would the same choice win with other seeds?

**A reviewer would ask:** "Did you change anything besides the rank?"

**✏️ Exercise 5.1** · *Milestone 5 · core* — (a) Look at the table. Somebody only tested the rate 0.0001 and concludes: "LoRA with rank 4 doesn't work." What do you say? (b) You go from r = 8 to r = 32, and α stays at 16. How does the factor α/r change? (c) The results for rank 8 are 81, 86 and 79 % (three seeds), and for rank 16 they are 84, 82 and 88 %. Which one do you choose? (d) The loss jumps from 1.2 to 9 after 50 steps and stays there. What happened, and what do you change? (e) Why is it a good idea to choose the values for the learning rate as 0.0001, 0.0003, 0.001 and not as 0.0001, 0.0002, 0.0003?

> ➡️ **Checkpoint: you now have everything for Milestone 5.** Optional practice for later: 💻 5.2 and 🔥 5.3 (Part D).

---

## 6. Did it get better?

*prepares **Milestone 6***

### 6.1 The same questions for everybody

**The question.** Greta now has two guides: the old one with the best prompt, and the trained one. Which one may go to the visitors?

Both get the same 200 questions that neither the training nor the choice of settings has seen. And the same criteria from Section 1. Then compare *question by question*, not just the totals (project 32, Section 4):

| | trained: right | trained: wrong |
|---|---|---|
| prompt: right | 130 | 12 |
| prompt: wrong | 30 | 28 |

In total, it's 142 to 160. But only the two cells in which they differ tell you anything: 30 questions got better and 12 worse. If both were equally good, this would be like 42 coin tosses. At least 30 to 12 happens in only 0.8 % of the cases, in one direction or the other. So that's probably not luck.

And then read the 12. They got *worse*. Do they have something in common?

### 6.2 Read blind

For "sounds like Finn", you need people. They mustn't know which answer comes from whom. If you know that answer B comes from the model you've worked on for three weeks, then you'll like it. So mix the order at random, hide the names, and only reveal them at the end.

Let two people score the same 50 answers without talking to each other. If they often disagree, your criterion is unclear. Then improve it, before you blame the model (Exercise 6.2 shows how you measure this).

### 6.3 A machine as a judge

Two hundred answers are tiring. So many people let a second, large language model judge: "Which of the two answers is better?" This works surprisingly well, but it has habits that you have to know:

- **The place.** Many judges prefer the answer that's shown first. So ask every question twice, in both orders.
- **The length.** Longer answers look more thorough.
- **The family.** A model often likes the style of its own relatives.

So first let the judge score 50 answers that people have already scored. Only if it agrees with them about as often as two people agree with each other may it do the rest.

**In BCI:** blind comparison is common in medicine, and for the same reason. If a person knows that the "new, better decoder" is running today, they try harder. So they shouldn't know it, and at best, the person who's leading the experiment shouldn't know it either.

**🔒 Milestone 6 — before and after.** Which questions does nobody know yet, neither the model nor you? What's the strongest opponent: the base model with an instruction, or with examples? In how many questions do they differ, and in which direction? What do the questions have in common that got worse? Who judges, and how do you know that this judge is any good? And if the difference is small: what do you write?

**A reviewer would ask:** "Which of its answers became worse, and why?"

**✏️ Exercise 6.1** · *Milestone 6 · core* — (a) Another comparison: 8 questions got better and 4 worse, out of 200. What do you say? (b) Somebody compares the trained model with the base model *without* any prompt. Why isn't that fair? (c) The judge sees the trained answer first each time and prefers it in 60 % of the cases. What do you have to do before you believe it? (d) The validation set was used to choose the rank, the rate and the number of passes. May you also report the final result on it? (e) The trained guide is better in style (98 to 40 %) and worse in the rooms (85 to 95 %). May you write "better on average"?

> ➡️ **Checkpoint: you now have everything for Milestone 6.** Optional practice for later: 6.2 and 🔥 6.3 (Part D).

---

## 7. Lesson, cheat sheet or instruction?

*prepares **Milestone 7***

### 7.1 Two kinds of wishes

**The question.** Greta's second wish is still open. Half of the exhibits have moved. Should she train the guide with the new rooms?

Think of a new colleague. If they're supposed to be friendlier, they have to *practice*. If they're supposed to know where the lantern is today, you hand them the current plan. Nobody learns the plan by heart if it changes every winter.

With language models, the cheat sheet is called **RAG** (*retrieval-augmented generation*). Before each question, a search looks for the right line in the museum's list, and puts it in front of the question: "Note: red lantern, room 12. Question: where's the red lantern?" The model only has to read. Nothing in it changes.

### 7.2 Head to head

I tried out all the ways. In my example, 60 exhibits have moved, and 60 have stayed in the same place. The first column says how often the guide sounds like Finn, and the other two how often it names the right room (in %). The last three rows are trained:

| Way | like Finn | stayed | moved |
|---|---|---|---|
| only asked | 0 | 100 | 0 |
| with a note | 0 | 100 | 100 |
| only the style | 92 | 78 | 2 |
| style + new rooms | 100 | **9** | 100 |
| style + notes | 98 | 94 | 99 |

Go through it row by row:

- **The note** solves the knowledge immediately and completely. But the guide still sounds boring. (A large model could also do the style if you simply ask it to.)
- **The training on the style** brings the style. Of course it can't know the new rooms, because nobody told it.
- **The training with the new rooms** looks perfect at first: 100 and 100. But it has forgotten almost all the rooms that *didn't* change! In the examples, an exhibit was always in a new room. So it has learned: "what I used to know is no longer true".
- **Both together** wins. Practice the style, mostly with notes in front of the questions. Then the guide learns to *read* like Finn. (I also mixed in a few completely different questions. Section 8 shows why.)

There's a small trap in the last row. When I trained the style *without* notes and only added them later, the style fell to 0 %. The guide had never practiced with notes, so for it, that was a foreign template (Section 2).

### 7.3 Why is knowledge so bad to train?

![A line chart over the number of passes, from 2 to 160. The style reaches 98 percent after 10 passes. The new rooms need 40 passes to reach 99 percent. The rooms that did not change fall from 100 to 26 percent after only 5 passes and to 9 percent later.](img/facts.svg)

The style is a single habit that appears in all 60 examples. After 10 passes, it's there. But the new rooms are 60 separate facts, and each one appears in only *one* example. They take four times as long. And in the meantime, the old knowledge collapses.

Besides, a trained model can't tell you where it got something from. It can't be corrected with an eraser, either. In the winter after next, you have to start all over again. A list, on the other hand, can be changed in a second, and you can show it to the visitor.

### 7.4 When do you take what?

| Wish | first try | Why |
|---|---|---|
| a little different tone or format | instruction | costs nothing |
| current or a lot of knowledge, with a source | note (RAG) | changeable, checkable |
| a habit that must be right *every time* | training | the instruction is too long or too unreliable |
| a small, cheap model for one single task | training | replaces a large one |
| both | training on the style, with notes | see above |

And the order is always the same: first the instruction, then the note, and only at the end the training. Each step is more expensive than the one before.

RAG isn't perfect either. If the search finds the right line in only 85 % of the cases, the guide can't be better than that, no matter how well it reads. So measure the search separately.

**In BCI:** it's the same with decoders. The "style" is how motor imagery looks in the EEG in general. You train that, with the data of many people. The "room plan" is today's state: how well the electrodes sit, how tired the person is. You don't want to train that into the weights. It belongs into a short calibration in the morning.

**🔒 Milestone 7 — three ways, one task.** Which part of your task is behavior, and which is knowledge? Does every way get the same questions and the same care? (If you don't have a RAG system from project 42 yet, put the right line into the prompt by hand. Then you're testing the best case, and you have to say so.) Which way wins in which part? What does each one cost: once, per question, and every time something changes? Which one would you recommend to Greta, and when would your answer be different?

**A reviewer would ask:** "What happens in your system when a fact changes tomorrow?"

**✏️ Exercise 7.1** · *Milestone 7 · core* — Which way do you take first, and why? (a) The answers have to come as a table with exactly three columns, because a program continues working with them. (b) Visitors ask about today's opening hours. (c) The museum has 4,000 pages of chronicles, and the guide should answer questions about them, with the page number. (d) The guide should talk to children differently than to adults. (e) In the table in 7.2, why does "only the style" have just 78 % for rooms that haven't changed at all?

> ➡️ **Checkpoint: you now have everything for Milestone 7.** Optional practice for later: 7.2 (Part D).

---

## 8. What did it lose?

*prepares **Milestone 8***

### 8.1 Everybody talks about the lantern

**The question.** The guide sounds like Finn now, and the rooms are right. Are you done?

Ask it something completely different. My tiny model could do three more things before the training: say from which century an exhibit is, add two numbers, and repeat words. None of this appeared in the lesson. Here's what's left after 60 passes through 40 examples, for different learning rates (in %):

| Rate | like Finn | century | adding | repeating |
|---|---|---|---|---|
| before | 0 | 100 | 100 | 100 |
| 0.0003 | 81 | **0** | 98 | 94 |
| 0.001 | 90 | **0** | 93 | 80 |
| 0.003 | 90 | **0** | 60 | 40 |
| 0.01 | 94 | **0** | 3 | 2 |

That's **catastrophic forgetting**, and you'd never see it if you only asked about rooms. There are two kinds of it:

- **Destroyed.** With a large learning rate, adding and repeating disappear completely. The weights are shared by all the abilities, and you've bent them too much. You can see that the style hardly gets any better from 0.001 on. You only pay.
- **Overdone.** "From which century is the lantern?" gets the answer: "Ahoy! The lantern lies in room 7, matey." Even at the smallest rate, and always! The guide hasn't forgotten the century. It has learned: "when somebody asks about an exhibit, I name the room". The more a question resembles the lesson, the more it's in danger.

### 8.2 What helps?

- **Mix in old questions.** At a rate of 0.003, I added only 15 other questions with normal answers to the 40 examples. Then the century went from 0 to 92 %, adding from 60 to 87 and repeating from 40 to 93 %. And Finn still sounds like Finn. That's by far the best remedy, and it costs almost nothing.
- **A smaller learning rate, fewer passes.** As soon as the style is there, stop.
- **A way back.** With LoRA, you can switch the strips on and off. Rooms with strips, everything else without them. But then somebody has to decide which is which.

LoRA itself also protects a little, because it's only allowed to change a few directions. But as you can see above, it isn't insurance.

### 8.3 How do you test it?

Collect about 50 to 100 questions that have *nothing* to do with your task: calculating, translating, a question of general knowledge, a polite refusal. And as many that are *almost* like your task. Ask before and after, with the same criteria. Write this list *before* the training. Otherwise, you only test what you already suspect.

And decide what's acceptable. A guide in a museum doesn't have to be able to add. But it must be able to say from which century the lantern is, and what to do in case of fire.

**In BCI:** a decoder that you adapt to today's session forgets last week's. If the cap sits like last week again tomorrow, it's suddenly worse than before. So keep a few old trials and mix them in every time. It's the same remedy.

**🔒 Milestone 8 — the check.** Which general questions do you choose, and which ones are almost like your task? How do you score them? What do you expect to be in the greatest danger, and why? Is a difference of two questions already forgetting, or just chance? If something got lost: was it destroyed or overdone? What do you change, and does it cost you something in the actual task?

**A reviewer would ask:** "Did you write down the questions before or after the training?"

**✏️ Exercise 8.1** · *Milestone 8 · quick* — (a) Which learning rate would you choose from the table, and why not the one with the highest style value? (b) Why is "century" affected so much more than "adding"? (c) Before: 46 of 50 general questions right. After: 43 of 50. Is this forgetting? (d) Why do a few old questions help so much?

> ➡️ **Checkpoint: you now have everything for Milestone 8.** Do it, then Part C. Optional practice for later: 8.2 and 🔥 8.3 (Part D).

---

# Part C — Readiness self-test

Answer in your own words, without this document. There are no answers here: if you can't answer one, read the section again.

1. How does a machine that only continues texts come to answer questions? (§1)
2. Why do you score behavior and knowledge separately? (§1)
3. What's a chat template, and what happens if it doesn't fit? (§2)
4. Why is there a mask over the question? (§2)
5. Explain LoRA with the multiplication table. (§3)
6. Why does one of the two strips start with zeros? (§3)
7. What does LoRA save, and what doesn't it save? (§3)
8. How do you recognize that the model is learning by heart? (§4)
9. Why do you look for the learning rate before the rank? (§5)
10. Which habits does a machine have as a judge, and what do you do about them? (§6)
11. Why isn't it a good idea to train new facts into a model? (§7)
12. What's the difference between "destroyed" and "overdone"? (§8)

---

# Part D — More practice (optional)

No milestone needs this part, and it doesn't count in the evaluation. It's for the days when you want to go deeper, or when you want to know whether you have really understood something.

- **When?** Best a few days after the milestone. Then you have to remember the idea instead of copying it from the page you have just read.
- **Which?** Pick what interests you. The number shows the section with the theory, the tag shows the milestone.
- **How long?** ✏️ on paper: 5 to 20 minutes. 💻 a small simulation with invented data: 20 to 40 minutes. 🔥 extra hard: it needs several ideas at once, so plan up to an hour.
- **Stuck?** Every 🔥 exercise has a hidden hint. All answers are in the last part of [CONCEPTS_answers.md](CONCEPTS_answers.md).

## Optional exercises

**✏️ Exercise 1.2** · *Milestone 1 · optional* — **Hot and cold.** For the next word, the model has scores that give "room" 60 %, "hall" 30 % and "cellar" 10 %. With a temperature T, each probability is raised to the power of 1/T. Then you divide everything by the sum, so that it adds up to 1 again.

1. Calculate the three probabilities for T = 0.5 (so square them) and T = 2 (square roots).
2. What happens when T comes close to 0? And when it becomes very large?
3. An answer has 12 words. At each word, there's a 95 % chance that the model draws a suitable one. How often is the whole answer suitable?
4. So which temperature would you take for "Which room?", and which one for "Tell me a story about the sea"?
5. Somebody compares two models, one with T = 0 and the other one with T = 1. What's wrong with this?

**✏️ Exercise 2.2** · *Milestone 2 · optional* — **Proofreading.** Greta's list says that the anchor is in room 4. Each of these finished examples contains a mistake. Find it, and say what the guide would learn from it.

1. `Q where anchor ? A ahoy ! the anchor lies in room 4 , matey .`
2. `Q where anchor ? ahoy ! A the anchor lies in room 4 , matey . E`
3. `Q where anchor ? A ahoy ! the anchor lies in room 9 , matey . E`
4. `Q where anchor ? A the anchor is in room 4 . E`
5. The example is right, but the mask begins one word too late, so it only counts from "!" on. What does the guide never practice?

**✏️ Exercise 3.2** · *Milestone 3 · optional* — **Count the strips.** A model has 24 layers. In each layer, there are four tables with 2,048 × 2,048 (attention), one with 2,048 × 8,192 and one with 8,192 × 2,048.

1. How many weights are these in total?
2. LoRA with r = 8 only for two of the attention tables per layer. How many numbers do you train, and what share is that?
3. And for all six tables?
4. How large is the file in both cases, with 2 bytes per number?
5. From which rank on does LoRA no longer save anything for a 2,048 × 2,048 table?

**✏️ Exercise 4.2** · *Milestone 4 · optional* — **Read the protocol.** Somebody trains with 400 examples and a batch size of 8 and writes down, for each pass, the loss in the training and in the practice exam: pass 1: 1.42 / 1.38 · pass 2: 1.05 / 1.12 · pass 3: 0.71 / 1.09 · pass 4: 0.38 / 1.31 · pass 5: 0.17 / 1.64.

1. After how many steps would you have stopped?
2. In pass 1, the practice exam is *better* than the training. How can this be? (The training loss is the mean over the whole pass.)
3. Which probability does the right word typically get in the practice exam, at the best point and at the end?
4. They only saved the model after pass 5. What do they have to do now, and what should they do differently next time?
5. Which two changes would you try first, so that the lowest point gets even lower?

**💻 Exercise 5.2** · *Milestone 5 · optional* — **How simple is the change?** Build a table "before" with 100 × 100 random numbers. The "change" consists of two pairs of strips (random numbers), plus a little noise: random numbers with a spread of 0.1.

1. Calculate the singular values of the change and draw them in order. What do you see?
2. Do the same with the table "before". What's different?
3. Rebuild the change from only the first 1, 2, 5 and 20 directions. Which share of its squares do you get each time?
4. Make the noise ten times larger. How do you recognize the two real directions now?
5. You have only ten examples, and half of what you see in them is chance. Why can a *small* rank be an advantage then?

**✏️ Exercise 6.2** · *Milestone 6 · optional* — **Two people, one opinion?** Two colleagues decide for 50 answers: "sounds like Finn" or not. Both yes: 35. Both no: 5. Only the first one yes: 6. Only the second one yes: 4.

1. In how many percent of the cases do they agree?
2. How often does each of them say yes? How often would they agree if both simply guessed with these frequencies?
3. Kappa measures how much of the way from "chance" to "perfect" they've covered: (observed − chance)/(1 − chance). Calculate it.
4. What do you conclude about the criterion "sounds like Finn"?
5. Suggest two sharper criteria that could replace it.

**✏️ Exercise 7.2** · *Milestone 7 · optional* — **What does it cost?** 10,000 questions per day. Reading 1,000 words costs 0.1 cents. The few-shot prompt has 600 words, a note has 60, and the question itself has 15. Training costs 40 € each time, and a trained model needs neither the prompt nor the examples.

1. What does the few-shot prompt cost per day, and what per year?
2. And the note?
3. After how many days has the training paid for itself, compared with few-shot?
4. The rooms change once a week. What would it cost per year to train them in every time, and what does the note cost?
5. Which costs are missing in this calculation? Name three.

**✏️ Exercise 8.2** · *Milestone 8 · optional* — **Is it worth it?** Of the visitors' questions, 80 % are about rooms, 15 % about centuries and 5 % about something else. Before the training, everything was right, but boring. After the training without other questions: rooms 90 %, centuries 0 %, the rest 50 %. With 15 other questions mixed in: rooms 86 %, centuries 92 %, the rest 90 %.

1. How many answers are right overall, in each of the three cases?
2. Greta only tested rooms. Which version would she have chosen?
3. One percent of the questions are "Where's the emergency exit?" and are part of "something else". Does your calculation from 1 help here? What would you do?
4. How many test questions about centuries do you need to notice a fall from 100 to 92 % reliably?
5. Design a list of 60 test questions for Greta. How many do you take from each area, and why not simply 80 : 15 : 5?

## Extra hard

**🔥 Exercise 2.3** · *Milestone 2 · extra hard* — **The loss that doesn't move.** In each example, the question has 30 words and the answer 10. Somebody forgot the mask. Before the training, the loss per word is 2.0 for the question and 0.4 for the answer. After the training, it's 2.0 and 0.1.

1. Which mean loss does the program show before, and which one after?
2. They write: "The loss only fell by 5 %, the training brought almost nothing." What really happened?
3. Show that a complete answer with n words and a mean loss of ℓ per word is drawn exactly like this with a probability of $e^{-n \ell}$. Calculate it for the answer before and after.
4. In another run, the questions of the training set are always the same 30, and the loss *without* a mask falls from 1.6 to 0.3. Why is this a bad sign?
5. In which situation would you count the question on purpose?

<details>
<summary>Hint</summary>

For 3: the probability of the whole answer is the product over its words. Take the logarithm of it.

</details>

**🔥 Exercise 3.3** · *Milestone 3 · extra hard* — **How many knobs are there really?** The change is B · A, where B has m rows and r columns, and A has r rows and n columns. G is the gradient of the loss with respect to the large table (m × n). Leave out the factor α/r.

1. Take an arbitrary invertible r × r table Q. Show that B · Q and $Q^{-1}$ · A give exactly the same change. What does this mean for the number of r(m + n) knobs?
2. So how many knobs are independent of each other? Check your formula with a table of rank 1 with 4 rows and 6 columns.
3. The gradient for B is $G A^T$, and the one for A is $B^T G$. What happens in the very first step if B = 0 and A is random? And in the second one?
4. What happens if *both* start with zeros?
5. And what if both start with random numbers? Why does nobody do that?

<details>
<summary>Hint</summary>

For 2: Q has r² numbers that you can choose freely without changing anything in the result.

</details>

**🔥 Exercise 5.3** · *Milestone 5 · extra hard* — **The best small table.** Somebody has trained all the weights. The change D of a table has the singular values 8, 4, 2, 1, 1 and 0.5. They'd like to write D down with as few strips as possible.

1. The sum of the squares of all numbers in D is equal to the sum of the squared singular values. Which share do you keep with 1, 2 and 3 directions?
2. D is a sum of tables $s_i u_i v_i^T$, where all the u are perpendicular to each other and of length 1, and so are all the v. Show the claim from 1.
3. If you leave out the directions from number r + 1 on, how large is the error (as a sum of squares)?
4. Does LoRA with rank r find exactly this table? Give a reason for and a reason against.
5. Finn's style needs a change of rank 3, and children's language another one of rank 2. Greta adds up both. Which rank can the sum have at most, and which one at least? Does the guide then speak like a sailor for children?

<details>
<summary>Hint</summary>

For 2: multiply out the sum of squares of two such tables. What's left of the mixed terms if the u are perpendicular to each other?

</details>

**🔥 Exercise 6.3** · *Milestone 6 · extra hard* — **The judge with a favorite place.** In a share q of the questions, the trained answer is really better, otherwise the old one is. If the better answer is shown *first*, the judge recognizes it in 90 % of the cases, and if it's shown *second*, in only 70 %.

1. The trained answer is always shown first. In which share of the questions does the judge prefer it? Write it as a formula with q.
2. Both models are equally good (q = 0.5). What does the judge say?
3. Now every question is asked in both orders, and you take the mean. Which formula do you get? Is it fair?
4. The mean is 62 %. How large is q really?
5. The judge also likes long answers, and the trained model writes longer ones. Does swapping the order help? Design an experiment that shows how strong this effect is.

<details>
<summary>Hint</summary>

For 1, distinguish two cases: the trained answer is really better (and is first), or it's worse (then the better one is second).

</details>

**🔥 Exercise 8.3** · *Milestones 1–8 · extra hard* — **Check the report.** A clinic has trained a language model to turn doctors' dictations into structured letters. Exactly one of these statements is fine. Find it, and explain for each of the others what's wrong.

> **A.** "The base model without any instruction gets 12 % right, and ours 91 %. So the training brought 79 points."
>
> **B.** "We also trained in the current list of medicines, so that it always knows the latest doses."
>
> **C.** "The training loss fell to 0.01. So the model has understood the task perfectly."
>
> **D.** "On 300 dictations from doctors who don't appear in the training, 41 letters got better and 15 worse compared with our best prompt. We've read all 15."
>
> **E.** "We used rank 256 to be on the safe side. A test with a smaller rank wasn't necessary."
>
> **F.** "A language model of the same family judged the letters and preferred ours in 74 % of the cases. We always showed ours first."
>
> **G.** "After the training, it still writes letters perfectly. So it hasn't forgotten anything."
>
> **H.** "With rank 8 and α = 16 we got 88 %, and with rank 32 and α = 16 only 85 %. So a higher rank is harmful."

1. Which statement is fine, and what makes it good?
2. What's wrong with the others?
3. For B: why is this even dangerous here, and how would you do it instead?
4. For H: which third run would clear it up?

<details>
<summary>Hint</summary>

For H, calculate the factor in front of the side path in both cases.

</details>
