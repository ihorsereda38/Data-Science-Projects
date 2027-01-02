# 39 — Concepts: From one kitchen to thirty bakeries (MLOps)

Companion to [the brief](39_mlops-foundations-cicd-deployment.md). Answers to the ✏️ exercises: [CONCEPTS_answers.md](CONCEPTS_answers.md).

## How to use this document

Read a section right before the milestone it belongs to, then go to your notebook. The study path in A1b shows the order.

This project isn't about a better model. It's about everything that has to happen so that somebody else can *use* your model tomorrow, and still in a year. There are lots of new tool names (MLflow, FastAPI, Docker, GitHub Actions). But behind each one, there's a simple question that bakers, pharmacists and airlines solved long ago. So this document explains the questions, and you find the commands in the tools' own instructions. You need the ideas of repeatable runs and quality checks from [project 24](../24_etl-pipeline-airflow/CONCEPTS.md), and a finished model from [project 17](../17_gradient-boosting-tabular-competition/CONCEPTS.md) or [18](../18_rare-event-detection-p300-speller/CONCEPTS.md).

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
| 1 Tracking | Which attempt was the good one? | runs, parameters, luck of the best | 1 |
| 2 Registry | Which one is the official one? | versions, labels, the way back | 2 |
| 3 API | How do others ask the model? | form, status codes, plausible nonsense | 3 |
| 4 Tests | How do you notice a mistake first? | unit, integration, the unhappy path | 4 |
| 5 Container | Why does it only work in my kitchen? | image, layers, secrets | 5 |
| 6 CI | Who checks every change? | empty machine, order, flaky tests | 6 |
| 7 CD | How does the bread get to the shops? | build once, names, careful start | 7 |
| 8 Monitoring | How do you know it's still well? | alive or right, diary, drift | 8 |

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

1. ✏️ You try 50 settings and report the error of the best one on the same data. Why is this number too good? (Project 17, Section 9)
2. ✏️ What does it mean that a step is *idempotent*? (Project 24, Section 5)
3. ✏️ A decision tree has only seen values between 16 and 30. What does it answer for 75?

## A3. Reading list (only if you want a second explanation)

| Topic | Source | Where |
|---|---|---|
| The big picture, with exercises | DataTalksClub, *MLOps Zoomcamp* (free online) | modules 2, 4 and 6 |
| Why the model is the smallest part | Sculley et al. (2015), *Hidden Technical Debt in Machine Learning Systems* | all |
| The tools step by step | the official tutorials of FastAPI, Docker and GitHub Actions | "First steps", "Get started", "Quickstart" |
| Tests for models | Breck et al. (2017), *The ML Test Score* | the lists in sections 2 to 5 |
| From prototype to product | Huyen (2022), *Designing Machine Learning Systems* | chapters 6 to 9 |

---

# Part B — Concepts

**The example.** Berta has been baking bread for twenty years. The most difficult question every morning is: how many hours does the dough have to rise? It depends on the temperature in the room, the amount of sourdough starter, the salt and the flour. She wrote down 1,500 loaves and trained a model with them, and it's off by only about 22 minutes. Now a chain with thirty bakeries would like to use it. And suddenly, it's no longer enough that it works on *her* laptop.

![The way of a model from left to right: the notebook with its attempts, the shelf with numbered versions, the tests, the box, and the bakeries. From there, an arrow with the diary leads back to the beginning.](img/way.svg)

---

## 1. Which attempt was the good one?

*prepares **Milestone 1***

### 1.1 final_v3_really_final

**The question.** In March, Berta tried out different settings for three evenings. In June, she'd like to build the best model again. Which one was it?

The notebook only shows the last attempt. There are three files with the names `model_final`, `model_final2` and `model_final2_new`. She remembers that one of them was very good. So she starts all over again.

Every laboratory has a solution for this: a **lab notebook**. Every attempt gets an entry, including the bad ones, and nobody tears out a page. MLflow is a lab notebook that writes itself. One attempt is called a **run**.

### 1.2 What belongs in the entry?

Ask yourself: could somebody else repeat the attempt using only the entry? Then you need everything that can change the result:

| What | Example |
|---|---|
| settings | depth 3, learning rate 0.05, 300 trees |
| data | which file, which version (a fingerprint, as in project 15) |
| code | the number of the commit |
| chance | the seed |
| tools | the versions of the libraries |

And in addition what came out: the measured errors, the model itself, and pictures such as the learning curve. Most people write down the settings and the error, and forget the data. Then, three months later, there are two runs with the same settings and different errors, and nobody knows why.

### 1.3 How do you read the table?

These are six of Berta's runs. The last two columns are the mean error in minutes, on the training data and in a practice exam ("rate" is the learning rate):

| Run | depth | rate | trees | training | exam |
|---|---|---|---|---|---|
| 1 | 2 | 0.05 | 100 | 24.8 | 28.0 |
| 2 | 2 | 0.05 | 300 | 19.8 | 22.6 |
| 3 | 3 | 0.05 | 300 | 17.9 | **22.3** |
| 4 | 4 | 0.1 | 300 | 14.8 | 22.7 |
| 5 | 6 | 0.1 | 300 | 12.0 | 23.2 |
| 6 | 6 | 0.3 | 500 | 4.7 | 24.7 |

On the training data, the error falls and falls. In the practice exam, it falls and then rises again. You know that from project 17. So run 3 is the best?

Not so fast. I repeated the same settings twenty times, each time with a different random half of the loaves. The result varied by ±0.8 minutes. But runs 2, 3 and 4 are only 0.4 minutes apart! So you can't tell them apart. Then there are better reasons to choose: run 2 is the simplest.

### 1.4 The best one is never quite that good

And one more trap. The *best* of my twenty identical repetitions had an error of 22.0 minutes. On thousands of new loaves, it was 23.3. It wasn't better than the others, it was luckier. That's why the winner gets a fresh exam at the end, one that nobody has used for choosing.

**In BCI:** here, you need even more in the entry: which person, which session, which electrodes, which filters. "Decoder 7 was good" is worth nothing if nobody knows whether the person was wide awake that day.

**🔒 Milestone 1 — your lab notebook.** What has to be in each entry so that you could repeat the run in half a year? How do you record which data it was? Which five settings do you try, and what do you expect from each one *before* you start? Which differences in the table are larger than the spread, and how do you know how large the spread is?

**A reviewer would ask:** "Can you reproduce run 3 from the log alone?"

**✏️ Exercise 1.1** · *Milestone 1 · core* — (a) Two runs have exactly the same settings, and their errors are 22.1 and 24.9 minutes. Name three possible reasons. (b) Somebody deletes the bad runs, "so that it stays tidy". What do you lose? (c) According to the table, which run has learned its training data by heart, and how do you see it? (d) Somebody writes down the error on the *final exam* for all 50 runs and chooses the best one. What's wrong with that? (e) A colleague says: "I don't need a seed in the entry, my results are always the same." When could this go wrong?

> ➡️ **Checkpoint: you now have everything for Milestone 1.** Optional practice for later: 💻 1.2 and 🔥 1.3 (Part D).

---

## 2. Which one is the official one?

*prepares **Milestone 2***

### 2.1 Jars that never change, and a label that moves

**The question.** The lab notebook contains sixty attempts. Which one do the bakeries use?

For this, there's a second place: the **registry**. Imagine a shelf with jars. A model that's good enough gets a jar with a number: version 1, 2, 3. Two rules apply:

- **A jar never changes.** What's in version 3 today is still in version 3 in ten years. If you improve something, there's a new jar.
- **The labels move.** One label says *champion*, and it's always on exactly one jar: the one that the bakeries use.

![A shelf with four jars, v1 to v4, at three moments. On Monday, the label "champion" is on v3. On Tuesday, it's moved to v4. On Wednesday, it's back on v3. The jars themselves are always the same.](img/shelf.svg)

To introduce a new model, you move the label. And if the bakeries complain in the morning, you move it back. That takes one second and not one night. This works *only* because version 3 is still standing there unchanged.

### 2.2 Ask for the label, not the number

The program in the bakeries must never say "get version 3". It says: "get the champion". Otherwise, you'd have to change and redeliver the program for every new model, and the shelf would just be decoration. This is the most common mistake in this milestone.

But think about the moment: when does the program look at the shelf? Only when it starts? Then it doesn't notice that the label has moved. For every question? Then every answer takes longer, and if the shelf is out of order, nobody gets an answer. Often, it's something in between: when it starts, and then every few minutes. There's no perfect solution, but you should know which one you have.

### 2.3 Who may move the label?

Not "the newest one wins". Write down the rule *before* you see the new model. For example:

1. On **the same** exam, it's better by at least one minute.
2. It isn't worse in any group (wheat, rye, warm rooms, cold rooms).
3. It answers quickly enough.
4. All the tests are green, and a second person has had a look.

The first point is easily overlooked. If version 3 was measured in March and version 4 in June, they had different exams. Maybe the loaves in June were simply easier. So both have to take the new exam.

### 2.4 A word about the names

In older instructions (and in the brief), you'll read that a model passes through *stages*: "Staging", and then "Production". MLflow has declared these fixed stages obsolete and recommends freely chosen labels instead, which are called **aliases** there. The idea is the same: *candidate* instead of Staging, *champion* instead of Production.

**In BCI:** each person has their own decoder, and often a new one for every day. So a version is a calibration session. If somebody was tired during the calibration, the new decoder is worse than yesterday's. Then you want to be able to go back immediately, while the person is sitting there and waiting.

**🔒 Milestone 2 — your shelf.** Which rule decides on a promotion, and did you write it down beforehand? Show the whole story: version 1 is champion, version 2 is a candidate, it passes the exam, the label moves, and then it moves back once. How do you get from an answer in the bakery back to the run, the data and the code? Does your program really ask for the label?

**A reviewer would ask:** "What exactly do you have to change to go back to the previous model?"

**✏️ Exercise 2.1** · *Milestone 2 · core* — (a) Explain the difference between a version and a label with the jars. (b) Version 4 has been champion since 9 o'clock. At 11 o'clock, three bakeries complain about hard bread. What do you do first, and what second? (c) Somebody replaces the file in version 3, "because there was only a tiny mistake in it". What no longer works from now on? (d) Version 3 had an error of 24 minutes on the exam from March, and version 4 has 23 minutes on the one from June. Is version 4 better? (e) In the program, it says `models/3/model.pkl`. What happens in the bakeries when you move the label to version 4?

> ➡️ **Checkpoint: you now have everything for Milestone 2.** Optional practice for later: 2.2 (Part D).

---

## 3. How do others ask the model?

*prepares **Milestone 3***

### 3.1 A serving hatch

**The question.** The program in the bakery was written in a completely different language. How does it talk to Berta's model?

Through a hatch in the wall. Nobody has to come into the kitchen. You hand in a *form*, and you get back an answer. That's an **API**. The form is a small text with names and values, such as temperature 24, starter 20, salt 2.0, flour "wheat". The address of the hatch is, for example, `/predict`.

Each answer also comes with a number that says how it went:

| Number | Meaning | Who has to act? |
|---|---|---|
| 200 | here's your answer | nobody |
| 422 | the form is wrong | the bakery |
| 404 | no such hatch | the bakery |
| 500 | the kitchen is broken | you |

This difference isn't a formality. With a 422, the bakery has to correct its form, and asking again is no use. With a 500, *you* get a phone call. If you report everything as 500 (or even everything as 200, with the error hidden in the text), nobody knows who has to do something.

### 3.2 The most dangerous answer is the plausible one

The chain opens a bakery in Boston. There, the thermometer says 75, because they measure in Fahrenheit. In Celsius, that would be 24. I asked two models:

| Temperature in the form | tree model | straight line | truth |
|---|---|---|---|
| 24 | 5.5 h | 6.1 h | 5.5 h |
| 30 | 3.2 h | 2.9 h | 3.2 h |
| 35 | 3.2 h | 0.3 h | 2.1 h |
| 75 | **3.2 h** | **−21 h** | – |

The straight line says: "Take the bread out of the oven 21 hours ago." Everybody laughs and looks for the mistake. But the tree model calmly says 3.2 hours. It has never seen anything above 30 °C, so it answers as if it were 30. Nobody notices anything. In Boston, they're baking hard bread for weeks.

So a model like this can't say "I don't know". It *always* gives an answer that looks sensible. So somebody has to look at the form beforehand.

### 3.3 The doorkeeper

Before the model sees the form, you check it. This is called **validation**:

- **Is everything there?** Without a temperature, there's no answer. Please don't secretly insert an average value.
- **Is it the right kind?** "warm" isn't a number.
- **Is it possible?** −300 °C doesn't exist, and 75 °C isn't a kitchen.
- **Is it one of the allowed words?** Flour: wheat or rye.
- **Is the unit clear?** Call the field `temperature_celsius` and not `temp`. That's the cheapest insurance in the world.

And where do you draw the line? There are two of them. 75 is *impossible* and gets rejected. 33 is *possible*, but the model has never seen it. There, it may be better to answer with a warning: "outside of my experience".

A good rejection says which field it was, what was expected and what came: "`temperature_celsius`: between 5 and 45 expected, got 75". "Invalid input" only helps the person who wrote the program.

### 3.4 The same recipe on both sides

In the training, Berta wrote down the salt in percent: 2.0. The program in the bakery calculates 0.02. Both are right, and the answer is wrong anyway. Or: during the training, missing values were replaced by the median of that time, and in the service by 0. This is called **training-serving skew**. It's particularly nasty because the model and the program are both fine on their own.

The remedy: the preparation belongs *to the model*. Save both together, in one object, and never write the preparation a second time.

And one little thing: loading the model takes much longer than a prediction. For me, it was 67 milliseconds against 11. So load it once when the program starts, not for each question.

**In BCI:** the same trap with larger numbers: one device delivers volts, and another one microvolts, so that's a factor of a million. Or the cap sends the same 16 channels in a different *order*. Every single number is then completely plausible, and the decoder is guessing. So send the channel names along, and check them.

**🔒 Milestone 3 — your hatch.** Which fields does your form have, in which units, and which values are impossible, and which merely unusual? Where do you get the limits from? What does the answer contain besides the prediction (for example, the version of the model)? What do you get for an empty form, for text instead of a number, and for a field that's missing? Where is the preparation of the data, and is it really the same one as in the training?

**A reviewer would ask:** "What does your service answer to an input that the model can't know anything about?"

**✏️ Exercise 3.1** · *Milestone 3 · core* — (a) Which number belongs to it: the flour is called "whaet"; the model file has disappeared; everything's fine; somebody asks for `/predcit`? (b) Somebody writes a program that inserts 21 °C if the temperature is missing, "so that it doesn't crash". Why's this worse than a crash? (c) A bakery in the mountains sends 34 °C in August. Reject it, answer it, or something else? (d) What's wrong with this rejection: "500: error in line 212"? (e) For the service, a colleague rewrites the preparation in another programming language, "exactly the same". How can you check whether it's really the same?

> ➡️ **Checkpoint: you now have everything for Milestone 3.** Optional practice for later: 3.2 (Part D).

---

## 4. How do you notice a mistake first?

*prepares **Milestone 4***

### 4.1 Taste the ingredient, or taste the bread

**The question.** You change one line. How do you know that everything else still works?

By asking a robot that tries out everything you've ever worried about, each time. There are two kinds of tests:

- A **unit test** checks a single part: does the conversion from Fahrenheit give 24 for 75? It takes a thousandth of a second, and if it's red, you know exactly where to look.
- An **integration test** checks the whole thing: hand in a form, and look at the answer. It's slower. But it finds mistakes that lie *between* the parts. Every ingredient can be good, and the bread is still bad because somebody swapped two of them.

So you need many of the first kind and a few of the second.

### 4.2 What's the right answer, anyway?

With a conversion, you know the result. With a model, you don't. So what do you compare it with? Four ideas:

1. **The form of the answer.** One number, above 0 and below 48 hours.
2. **The direction.** If it's warmer, the dough needs *less* time. If there's more starter, as well. You don't know the value, but you know where it has to go.
3. **Nothing may change.** The same question twice gives the same answer. The order of the fields doesn't matter.
4. **A noted example.** For version 3, the answer for 24 °C was 5.54 hours. Write it down. If it's suddenly 5.9, something has changed, even if nobody knows what. (With a new version of the model, you note it down anew, and *on purpose*.)

### 4.3 The unhappy path

Most beginners only test what happens if everything is right. But that's the case you've already tried out a hundred times by hand! The mistakes are on the *unhappy path*: a field is missing, there's text instead of a number, the value is exactly on the limit, the form is empty.

And there, you don't only test that "nothing crashes". You test that the *right* refusal comes: the number 422, and the name of the field. A service that answers nonsense with 200 hasn't crashed either.

### 4.4 Test your tests

A test that can't fail is worse than none, because it reassures you. How do you find out? Break your program *on purpose* and see whether something turns red. Berta tries this out with four changes:

| Deliberate mistake | form of the answer | warmer is shorter | noted example | 75 °C is rejected |
|---|---|---|---|---|
| the upper limit is deleted | green | green | green | **red** |
| the result is in minutes | **red** | green | **red** | green |
| temperature and starter are swapped | green | **red** | **red** | green |
| a slightly different model is loaded | green | green | **red** | green |

Each row has at least one red field, so each of these mistakes is discovered. And each column is the *only* one that catches something, or it confirms another one. If a row stayed completely green, you'd know which test is missing.

**In BCI:** keep a short recording whose right answer you know, and send it through the whole system after every change. And then the unhappy path: a channel that only delivers zeros, a channel with "not a number", and a recording with the wrong sampling rate. What does your decoder say to that?

**🔒 Milestone 4 — your tests.** Which parts can you check individually, and what do you check as a whole? Which directions must your model's answer follow? Write down a list of everything that can be wrong in a form, and what should happen each time. Then break your program in three places: which test turns red? Is there a mistake that none of them finds?

**A reviewer would ask:** "Have you ever seen this test fail?"

**✏️ Exercise 4.1** · *Milestone 4 · core* — (a) Unit or integration: the function that turns "wheat" into 0 and "rye" into 1; a form without salt gets a 422; the answer contains the version of the model? (b) Somebody writes the test "the answer is not empty". Which of the four deliberate mistakes does it find? (c) Name two directions that the answer must follow for a model that estimates the price of a used car. (d) Why should you also test the values 5, 45, 4.9 and 45.1, if the limits are 5 and 45? (e) All the tests are green. What do you know now, and what don't you know?

> ➡️ **Checkpoint: you now have everything for Milestone 4.** Optional practice for later: 4.2 and 🔥 4.3 (Part D).

---

## 5. Why does it only work in my kitchen?

*prepares **Milestone 5***

### 5.1 Move the whole kitchen

**The question.** Berta sends her program to the chain. There, it doesn't start. "That's odd, it works on my computer!" What's different there?

Everything that she didn't send along: another version of Python, a missing library, a file that's only on her desk. So the radical solution is: don't send the recipe, send *the whole kitchen*. Oven, flour, water, everything in a box, sealed.

- The **image** is the sealed box: a frozen kitchen that never changes.
- The **container** is a running kitchen made from it. You can start ten of them from the same image, and they know nothing about each other.

What a container writes while it's running is gone when you throw it away. That's intentional: the next one always starts just as clean. But it also means that the diary from Section 8 mustn't be *inside* it.

### 5.2 Layers, and why their order matters

You build an image with a list of steps (the *Dockerfile*): take an empty kitchen, install the libraries, copy the program into it, and so on. Each step is saved as a **layer**. The next time, every layer that hasn't changed is reused. But if one changes, it and *all the layers above it* are built again.

So the order matters a lot:

![Two stacks with three layers. On the left, the program is below the libraries: if the program changes, both are rebuilt, 185 seconds. On the right, the program is at the top: only this thin layer is rebuilt, 5 seconds.](img/layers.svg)

If you build 20 times a day, that's one hour of waiting against two minutes. So the rule is: what rarely changes goes at the bottom, and what changes all the time goes at the top.

### 5.3 Four classic mistakes

- **Something from your desk.** The program reads a file or a setting that only exists on your computer. Nobody notices this as long as you test it there.
- **"localhost" is the box itself.** If a program in the box calls `localhost`, it's talking to itself and not to your computer. And by default, the box has no windows: you have to open a door (a *port*) for the hatch.
- **Secrets in the box.** If you copy a password into a layer and delete it in the next one, it's still in the lower layer. Anyone who gets the image can dig it out. So don't put secrets into the image at all, but hand them over when it starts.
- **Ingredients without a version.** "Install scikit-learn" brings something different in August than in March. So write down the exact versions, just as in your lab notebook.

### 5.4 What does "identical" mean?

"It starts" isn't proof yet. Take the noted examples from Section 4, and ask them outside *and* inside the box. Do the same numbers come out? And try it out where nothing of yours is lying around: in an empty folder, or even better on another computer.

**In BCI:** the decoder often doesn't run on your laptop, but on a small computer next to the amplifier. This may have a different kind of processor, and then the image has to be built for it. And the box must be able to get at the amplifier's cable, which isn't a matter of course.

**🔒 Milestone 5 — your box.** In which order do you put the layers, and why? What's in the box that doesn't belong there (data, secrets, your virtual environment)? How large is it, and why? How do you prove that it delivers the same numbers as your laptop? Where did you try it out so that nothing from your desk could help?

**A reviewer would ask:** "Does it still run if I delete your project folder?"

**✏️ Exercise 5.1** · *Milestone 5 · core* — (a) Image or container: which one can you start ten times, and which one contains the changes since this morning? (b) The steps are: empty kitchen, copy the program, install the libraries (180 s), copy the model (1 s). You only change one line in the program. What's built again? Suggest a better order. (c) A program in the box stores its diary in the file `log.txt`. You start a new version of the box. Where's the diary? (d) Somebody deletes the password in the last line of the Dockerfile. Is it safe now? (e) Why isn't "it runs on my computer, in the container" enough proof?

> ➡️ **Checkpoint: you now have everything for Milestone 5.** Optional practice for later: 5.2 (Part D).

---

## 6. Who checks every change?

*prepares **Milestone 6***

### 6.1 A robot with an empty kitchen

**The question.** You have good tests. But on a Friday evening, in a hurry, do you really start them?

That's why a robot does it. After every change that you push, it fetches the code, sets up a *completely empty* machine, installs everything, runs all the tests, and reports green or red. This is called **continuous integration** (CI).

The empty machine is at least as valuable as the diligence. On your computer, there's always a little more than in the repository: a file you forgot to add, or a library you installed by hand at some point. Your tests pass thanks to these things. The robot doesn't have them, so it finds exactly the mistakes that *you* can't see.

### 6.2 Small steps

Suppose that one in ten changes contains a mistake. If you collect ten of them and test them together, something is broken with a probability of

$$1 - 0.9^{10} = 0.65$$

And then you still have to find out which one it was. If you test each one individually, you know immediately. So the word "continuous" is the important one: not once a week, but every time.

### 6.3 In which order?

The robot should give you an answer quickly. So what should it check first? Something that's fast *and* often fails:

| Step | takes | fails in |
|---|---|---|
| formatting | 5 s | 10 % |
| unit tests | 20 s | 25 % |
| integration tests | 90 s | 20 % |
| building the image | 240 s | 5 % |

It stops at the first red one. In this order, it takes 3.6 minutes on average, and in the opposite order 5.7. So slow things that almost never fail belong at the end.

### 6.4 The test that cried wolf

Some tests sometimes turn red although nothing is broken: because of a random number, the time of day, or a slow network. They're called **flaky**. One percent sounds harmless. But with 100 of such tests, the whole run is red in 63 % of the cases for no reason.

What happens then? People press "try again" until it's green. And one day, they also do that with a real mistake. So a flaky test isn't a small blemish: it teaches everybody to ignore red. Repair it (fix the seed, don't ask the network), but don't just repeat it.

### 6.5 Red needs a consequence

If everybody can still merge with a red light, you've built a decoration. So set it up in such a way that a change only gets into the main branch if it's green. That's the **gate**.

**In BCI:** the robot has no head with electrodes. But it can replay a recording: the same signal has to lead to the same decisions, and within the same time. This way, you notice that a "small improvement" of the filter has doubled the delay, before anybody is sitting under the cap.

**🔒 Milestone 6 — your robot.** When does it start, and what does it do in which order? How long does it take until the first red light? For the deliberate mistake: which one do you choose, and which test do you *predict* will turn red? Were you right? What happens if somebody wants to merge anyway? Is there anything that only works on your computer?

**A reviewer would ask:** "Show me the red run."

**✏️ Exercise 6.1** · *Milestone 6 · core* — (a) On your computer, all the tests are green, and with the robot, they're red: "file not found". What's the most probable reason? (b) One in five changes contains a mistake. You collect five of them. How likely is it that everything's fine? (c) Order these steps: training a small model (600 s, fails in 2 %), spelling in the instructions (3 s, 5 %), unit tests (15 s, 30 %). (d) A test compares the accuracy after a training with a random start: "must be above 90 %". It's usually at 90.5 %. What's going to happen, and what would you do? (e) Somebody removes a red test so that the others can go on working. When, if ever, is this all right?

> ➡️ **Checkpoint: you now have everything for Milestone 6.** Optional practice for later: 6.2 and 🔥 6.3 (Part D).

---

## 7. How does the bread get to the shops?

*prepares **Milestone 7***

### 7.1 Bake once, and deliver it everywhere

**The question.** Everything's green. How does the new version get into thirty bakeries?

Not by having every bakery build its own box. Then there'd be thirty boxes that are *almost* the same. The rule is: the robot builds **one** image, tests exactly this one, and puts it in a warehouse (a container registry). Everybody fetches it from there. What was tested is what's delivered.

There are two levels:

- **Continuous delivery:** the box is ready after every change. A human presses the button.
- **Continuous deployment:** the button is gone as well. Green means delivered.

For your project, the first level is enough.

### 7.2 What's written on the box?

Many people call their box "latest". Then the bakery in Bonn, which fetched it on Monday, and the one in Kiel, which fetched it on Friday, both have "latest", but they have different programs. If Kiel complains, nobody knows which one it has.

So give each box a name that never comes again and that leads back to the code: the number of the commit. It's the same rule as with the jars: the contents never change. A moving label in addition is fine, as long as nobody relies on it when looking for a mistake.

### 7.3 Two things can be new

You now have two numbers: the version of the *program* and the version of the *model*. They change independently of each other. So where's the model?

| | the model is in the box | the box fetches the champion |
|---|---|---|
| new model | build and deliver a new box | move the label |
| what was tested together? | exactly this pair | perhaps not this combination |
| the shelf is out of order | doesn't matter | the box doesn't start |
| the way back | the previous box | move the label back |

Both are done in practice. What's important is that you know your choice and its price, and that the answer always contains *both* numbers.

### 7.4 Let a few try it first

Even a tested version can be bad in reality. So the chain first lets a small part of the questions go to the new one, for example 5 %. If nothing bad happens, it gets more. This is called a **canary release**, after the birds that miners took along to warn them of gas.

How long do you have to wait? Let's say that so far, 1 % of the breads have been bad, and that the new version secretly has 3 %. After 200 questions, you expect 2 bad ones or 6. If you sound the alarm from 6 onwards, you only catch the bad version in 56 % of the cases. After 1,000 questions (alarm from 16), it's 99.8 %. So a canary needs patience: if it's silent for an hour, this doesn't mean anything yet.

**In BCI:** never exchange a decoder in the middle of a session without the person knowing. They've got used to the old one, and they steer differently with it. And there always has to be a switch that immediately brings back the old one.

**🔒 Milestone 7 — from merge to box.** What exactly happens after a merge, step by step, and who or what starts each step? What's your box called, and how do you get from this name to the code and the model? Is the box that was tested really the one that's delivered? Describe the way back, and try it out once. What does your robot need a password for, and where is it?

**A reviewer would ask:** "Which commit is running right now?"

**✏️ Exercise 7.1** · *Milestone 7 · core* — (a) The robot tests the code, and then each bakery builds the box itself. Name two things that can be different there. (b) Why's "latest" a bad name if you're looking for a mistake? (c) The model is in the box, and only the model is new. What do you have to do? What if the box fetches the champion? (d) The canary has had 200 questions and 3 bad breads. Before, 1 % were bad. Do you stop it? (e) What's the difference between "delivery" and "deployment", and who'd rather choose the first one?

> ➡️ **Checkpoint: you now have everything for Milestone 7.** Optional practice for later: 💻 7.2 and 🔥 7.3 (Part D).

---

## 8. How do you know it's still well?

*prepares **Milestone 8***

### 8.1 Alive, or right?

**The question.** The service has been running for three months without crashing. Is everything all right?

These are two different questions. The first one is: **is it alive?** That's what the health check is for, a second small hatch, often called `/health`. Somebody knocks every minute. If there's no answer, it's restarted.

But beginners often build a hatch that *always* says "I'm fine", because that's what it says in the program. That's like a smoke detector without a battery. It should really look: is the model loaded? Which version is it, and which program? Since when has it been running? Can it answer a noted example correctly?

The second question is: **is the answer right?** No health check can see that. For this, you need the diary.

### 8.2 The diary

For each question, one line: when, which version, what was in the form, what was the answer, and how long did it take. Not as prose ("Got a request from Kiel, looks good"), but always with the same fields, so that a program can read it later.

Why everything? Because you don't know yet what you'll want to know in the autumn. "Which bakeries got an answer from version 4?" With the diary, that's one line of code. Without it, it's a guess.

Two things to be careful about: only write down what you need, and no personal data that doesn't belong there. And remember that the diary must survive when the box is thrown away.

### 8.3 The hot summer

Here's Berta's first summer with thirty bakeries:

![Two charts over 20 weeks. On the left, the share of questions with more than 30 °C: zero for 11 weeks, then it rises steeply to 100 %. On the right, the error in percent: a constant 6 to 7 % until week 14, and then it rises to 46 %.](img/summer.svg)

The service didn't crash once. Every answer looked sensible: about 3.2 hours, over and over again. But in the heat, the dough was ready after 2.2 hours. The error rose from 6 to 46 %, and nobody got an error message. The world has changed, and the model hasn't. This is called **drift**.

Now look at the left chart. In week 14, more than a fifth of the questions were already above 30 °C, so outside of everything the model has ever seen. At this point, the error was still completely normal. So the *questions* were an early warning, one to two weeks ahead!

And this has a second advantage: you have the questions immediately. You often only find out the truth much later, or never. Nobody writes down when the dough was *really* ready.

### 8.4 How fast is it?

95 out of 100 answers take 20 milliseconds, and 5 take 400. The mean is 39, and not a single answer took that long. So give percentiles instead: half of the answers come within 20 ms (*median*), and 95 % as well. But of the slowest 5 %, each takes 400. And if a bakery asks ten questions per loaf, it gets at least one slow one in 40 % of the cases. So the rare slow ones affect many people.

**In BCI:** an electrode comes loose. The decoder gets noise, and continues to say "left, left, right", just as confidently as before. So the health check has to look at the *signal*: is every channel alive, is one of them flat, is the noise too strong? And the diary makes it possible to replay the session in the evening and find out what went wrong.

**🔒 Milestone 8 — diary and knocking.** What's in each line, and what do you leave out on purpose? Where is the diary when the box is gone? What does your health check really test, and when does it say "no"? Try it: remove the model and knock. Which *one* number from the diary would you look at every Monday, and at which value would you be worried?

**A reviewer would ask:** "How would you notice that the model has become worse?"

**✏️ Exercise 8.1** · *Milestone 8 · quick* — (a) The health check says "ok", and all the answers are wrong. How is this possible? (b) Which question can you only answer if the version is in each line of the diary? (c) The share of questions above 30 °C rises from 0 to 20 %, and the error is unchanged. What do you do? (d) 99 answers take 10 ms, and one takes 5 seconds. What's the mean, and what's the median?

> ➡️ **Checkpoint: you now have everything for Milestone 8.** Do it, then Part C. Optional practice for later: 8.2 and 🔥 8.3 (Part D).

---

# Part C — Readiness self-test

Answer in your own words, without this document. There are no answers here: if you can't answer one, read the section again.

1. What has to be in the entry of a run so that somebody else can repeat it? (§1)
2. Why is the best of many runs usually a bit worse in reality? (§1)
3. What may change on the shelf, and what mustn't? (§2)
4. Why does the program ask for the champion and not for version 3? (§2)
5. What's the difference between 422 and 500, and why does it matter? (§3)
6. Why is a plausible wrong answer more dangerous than an absurd one? (§3)
7. What can you test about a model if you don't know the right answer? (§4)
8. How do you find out whether a test is any good? (§4)
9. In which order do the layers of an image belong, and why? (§5)
10. Why does the robot work in an empty kitchen? (§6)
11. What does a flaky test do to people? (§6)
12. Why is the box built only once, and what's it called? (§7)
13. What does a health check see, and what can it never see? (§8)
14. Which warning comes earlier than the error itself? (§8)

---

# Part D — More practice (optional)

No milestone needs this part, and it doesn't count in the evaluation. It's for the days when you want to go deeper, or when you want to know whether you have really understood something.

- **When?** Best a few days after the milestone. Then you have to remember the idea instead of copying it from the page you have just read.
- **Which?** Pick what interests you. The number shows the section with the theory, the tag shows the milestone.
- **How long?** ✏️ on paper: 5 to 20 minutes. 💻 a small simulation with invented data: 20 to 40 minutes. 🔥 extra hard: it needs several ideas at once, so plan up to an hour.
- **Stuck?** Every 🔥 exercise has a hidden hint. All answers are in the last part of [CONCEPTS_answers.md](CONCEPTS_answers.md).

## Optional exercises

**💻 Exercise 1.2** · *Milestone 1 · optional* — **The luckiest run.** All the runs are equally good: 24 minutes. But each measurement fluctuates by ±0.8 minutes (normally distributed).

1. Simulate 20 runs and take the best one. Repeat it many times. How good does it look on average?
2. Do the same with 5 and with 100 runs.
3. Now one of the 20 is *really* better by one minute. How often does it win?
4. Measure each run five times and take the mean. How often does it win now?
5. So what's a better use of your computing time: more settings, or more repetitions?

**✏️ Exercise 2.2** · *Milestone 2 · optional* — **Who got what?** The program looks at the shelf when it starts, and then every 30 minutes (at 8:00, 8:30, 9:00 and so on). The label is moved from v3 to v4 at 9:10 and back to v3 at 10:05.

1. Which version answers at 9:05, 9:20, 9:45, 10:10 and 10:40?
2. How long did v4 really answer, although it was champion for 55 minutes?
3. Bonn complains about an answer at 9:20, and the boss says: "That was the new model!" How do you check it?
4. What changes if the program only looks at the shelf when it starts?
5. Suggest a solution so that the way back takes effect immediately.

**✏️ Exercise 3.2** · *Milestone 3 · optional* — **What does the hatch say?** Allowed: `temperature_celsius` 5 to 45, `starter_percent` 5 to 50, `salt_percent` 0 to 5, `flour` wheat or rye. Which number comes back, and what would you write next to it?

1. 24, 20, 2.0, "wheat"
2. 24, 20, 2.0, "Wheat"
3. 24, 0.2, 2.0, "rye"
4. 33, 20, 2.0, "rye"
5. "24", 20, 2.0, "rye" (the temperature is a text)
6. 24, 20, "rye" (the salt is missing)
7. Everything's right, but the model couldn't be loaded.
8. Everything's right, and there's an additional field `oven` that nobody knows.

**✏️ Exercise 4.2** · *Milestone 4 · optional* — **Five mistakes, four tests.** The tests are: A "the answer is a number between 0 and 48", B "warmer is shorter", C "the noted example is right, to within 0.1 hours", D "a form without salt gets a 422".

1. For each mistake, predict which tests turn red: (i) the salt is ignored, (ii) a missing salt value is secretly replaced by 2.0, (iii) Fahrenheit is calculated instead of Celsius, (iv) the answer is rounded to whole hours, (v) the service always answers 5.54.
2. Which mistake is found by only one test?
3. Which additional test would find mistake (i) for sure?
4. Mistake (v) is a real classic. Why do people who only have test C not notice it?
5. Somebody has 300 tests like A. Somebody else has the four here. Who's better off?

**✏️ Exercise 5.2** · *Milestone 5 · optional* — **Stacking layers.** The steps take: base 0 s (it's already there), libraries 180 s, model 15 s, program 2 s, instructions 1 s. The program changes 20 times a day, the instructions once a day, the model once a week (one out of 7 days), and the libraries once a month (one out of 30 days).

1. Sort them so that as little as possible is built again.
2. How long do you wait per day, on average? (Calculate for each step what it triggers.)
3. What would it be if the libraries were on top of the program?
4. The model is 400 MB in size. What speaks for not putting it in the box at all?
5. Somebody adds the current time to the image as the very first layer. What happens?

**✏️ Exercise 6.2** · *Milestone 6 · optional* — **Cry wolf.** 100 tests, each of which fails by chance in 1 % of the cases.

1. How often is the run green, if nothing's broken?
2. With 30 runs per day: how many false alarms are there?
3. Now each red test is automatically repeated up to three times, and one green is enough. How often is the run red for no reason now?
4. A *real* mistake only shows up in 20 % of the cases (for example, when two questions arrive at the same time). How likely is it that it gets through the rule from 3?
5. So what does the rule buy, and what does it cost? What would you do instead?

**💻 Exercise 7.2** · *Milestone 7 · optional* — **How long does the canary sing?** The old version makes 1 % bad breads, and the new one 3 %.

1. Simulate 200 questions with each of them, many times. Draw both distributions of the number of bad breads.
2. From which number do you sound the alarm, so that a good version is stopped in at most 5 % of the cases?
3. How often do you catch the bad version with this rule?
4. Repeat it for 500, 1,000 and 2,000 questions.
5. And if the new one only has 1.5 %? What does this tell you about small deteriorations?

**✏️ Exercise 8.2** · *Milestone 8 · optional* — **The slow five percent.** 95 % of the answers take 20 ms, and 5 % take 400 ms.

1. Calculate the mean and the median.
2. A bakery asks 10 questions one after the other. How likely is it that none of them is slow?
3. Two improvements are available: all the fast ones become 10 ms faster, or the slow ones are halved. What does each one do to the mean? Which one do people notice?
4. It turns out that the slow ones always come right after the start of a new container. What could be the reason, and what would you do?
5. Somebody measures the time inside the program, and somebody else at the bakery. Why do they get different numbers?

## Extra hard

**🔥 Exercise 1.3** · *Milestone 1 · extra hard* — **How good is the winner really?** Your 20 settings really are different: their true errors are normally distributed around 24 minutes, with a spread of τ = 0.5. Each measurement adds a normally distributed error with σ = 0.8.

1. A setting was measured at x. Show that the best estimate of its true error is $24 + \frac{\tau^2}{\tau^2 + \sigma^2} (x - 24)$. (Use what you know from [project 34](../34_bayesian-modeling-pymc-hierarchical/CONCEPTS.md), or the regression of the truth on the measurement.)
2. The winner was measured at 22.0. What do you expect for its true error?
3. Does the formula change because it's the *winner*, and not just any setting?
4. For which relation between τ and σ is it worth trying out many settings, and for which one should you rather measure better?
5. Explain the connection to this sentence: "In the competition, we were in first place on the public leaderboard, and in 40th on the private one."

<details>
<summary>Hint</summary>

The covariance between the truth and the measurement is τ². What's the variance of the measurement?

</details>

**🔥 Exercise 4.3** · *Milestone 4 · extra hard* — **All green, and still wrong.** The tests are A, B, C and D from Exercise 4.2.

1. Invent a prediction function that passes all four tests and is useless in every bakery.
2. Show in general: however many *examples* you note down, there's always a function that gets all of them right and everything else wrong.
3. Which kind of test makes life harder for your function from 1: more examples, or more directions? Why?
4. Berta adds a test: "On 200 fresh loaves, the mean error is below 30 minutes." Which problem does this solve, and which new one does it bring (think of Section 6.4)?
5. How would you choose the limit, if the error usually is 23 minutes and fluctuates by ±0.8 depending on the 200 loaves?

<details>
<summary>Hint</summary>

For 1, you only need to know the one noted example, and that it has to get shorter when it's warmer.

</details>

**🔥 Exercise 6.3** · *Milestone 6 · extra hard* — **The best order.** Step i takes $t_i$ seconds and fails with the probability $p_i$, independently of the others. The robot stops at the first red one.

1. Write down the expected time for the order 1, 2, 3.
2. Swap two *neighboring* steps i and j. Show that i should come first exactly when $\frac{p_i}{t_i} \gt \frac{p_j}{t_j}$.
3. Why does this mean that sorting by p/t is the best of *all* orders?
4. Check the order in the table in Section 6.3, and calculate the 3.6 minutes.
5. The robot can also run everything at the same time on four machines. When's that better? What do you lose?

<details>
<summary>Hint</summary>

For 2, everything before and after the pair stays the same. So only compare the expected time of the two steps themselves.

</details>

**🔥 Exercise 7.3** · *Milestone 7 · extra hard* — **Thirty bakeries never change at the same time.** The field `temp` is to be renamed to `temperature_celsius`. The service is updated at one moment, but the thirty bakeries each update their program sometime in the course of two weeks. Nobody must be without an answer at any time.

1. Why doesn't it work to change the service first? And why doesn't it work to change the bakeries first?
2. Find an order with three steps in which every combination that can occur at some point works.
3. Draw a table: which version of the service works with which version of the bakeries?
4. How do you know that you may take the third step? What do you need from Section 8 for this?
5. A service step has to be rolled back. In which of your steps is this harmless?

<details>
<summary>Hint</summary>

There may be a phase in which the service understands both names.

</details>

**🔥 Exercise 8.3** · *Milestones 1–8 · extra hard* — **Check the report.** A hospital has put a model into operation that estimates how many beds will be needed tomorrow. Exactly one of these statements is fine. Find it, and explain for each of the others what's wrong.

> **A.** "We tried out 200 settings. The best one has an error of 2.1 beds in the practice exam. So that's what we promise the hospital."
>
> **B.** "If the number of patients is missing in the form, we insert the average. So the service never crashes."
>
> **C.** "All 340 tests are green. So the predictions are right."
>
> **D.** "The image is built by the robot after the tests and given the number of the commit. Every answer contains this number and the version of the model. To go back, we start the previous image, and we've practiced this twice."
>
> **E.** "A test is sometimes red for no reason. We've set it up so that it's repeated until it's green."
>
> **F.** "The health check has answered 'ok' for 90 days without interruption. So the model is as good as on the first day."
>
> **G.** "Version 5 replaced version 4, because its error is lower: 1.9 beds in the quiet summer, compared with 2.4 in the flu winter."
>
> **H.** "To save space, we always overwrite the same version on the shelf."

1. Which statement is fine, and what makes it good?
2. What's wrong with the others?
3. For F: which number from the diary would you look at instead, if the true number of beds is only known the next day?
4. For G: how do you compare the two fairly?

<details>
<summary>Hint</summary>

For B, ask yourself who notices that the number is missing.

</details>
