# 36 — Concepts: Pepper learns from rewards (reinforcement learning, DQN)

Companion to [the brief](36_reinforcement-learning-dqn-game-agent.md). Answers to the ✏️ exercises: [CONCEPTS_answers.md](CONCEPTS_answers.md).

## How to use this document

Read a section right before the milestone it belongs to, then go to your notebook. The study path in A1b shows the order.

Up to now, somebody always gave you the data, and usually the right answers as well. Here, there's neither. A machine tries things out, and at some point it gets a reward, often much later. So it makes its own data, and learns from them. This is a new way of thinking, and you need patience: the curves jump up and down, and a single run proves nothing. You need neural networks and gradients from [project 20](../20_neural-networks-mnist-digit-classification/CONCEPTS.md).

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
| 1 The loop | How does one learn without correct answers? | state, action, reward, chance level | 1 |
| 2 Q-table | What's a field worth? | value, discount, learning from the neighbor | 2 |
| 3 Exploring | Why do something that looks bad? | exploring and using, ε | 3 |
| 4 DQN | What if no table is large enough? | a network as a table, self-made labels | 4 |
| 5 Stabilizers | Why does learning get out of hand? | memory, frozen copy | 5 |
| 6 Ablation | Which part does the work? | leaving out one part at a time | 6 |
| 7 Reward curve | Is it learning, or just lucky? | moving average, many runs | 7 |
| 8 Evaluation | How good is it without help? | exam without curiosity, spread, loopholes | 8 |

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

1. ✏️ How large is 1 + 0.9 + 0.9² + 0.9³ + …, if it goes on forever?
2. ✏️ Your old estimate is 4, and you've now measured 10. You correct half of the difference. What's the new estimate? And after another measurement of 10?
3. ✏️ The loss is (y − q)², and the network says q = 2, but the label is y = 3. What's the slope of the loss with respect to q, and in which direction should q move? (Project 20, Section 2)

## A3. Reading list (only if you want a second explanation)

| Topic | Source | Where |
|---|---|---|
| Everything, from the beginning | Sutton & Barto (2018), *Reinforcement Learning: An Introduction* (2nd edition, free online) | chapters 2, 3 and 6 |
| The DQN | Mnih et al. (2015), *Human-level control through deep reinforcement learning* (Nature) | the methods part |
| Why one run proves nothing | Henderson et al. (2018), *Deep Reinforcement Learning that Matters* | all |
| Reward and dopamine | Schultz, Dayan & Montague (1997), *A Neural Substrate of Prediction and Reward* (Science) | all |

---

# Part B — Concepts

**The example.** Pepper is a robot mower. It's brand new and knows nothing: not where its charging station is, and not even that there is one. Its garden is a long, narrow strip with five fields in a row. At the left end, there's an old plug that hardly charges. At the right end, there's the good station. Every evening, Pepper wakes up on field 1, right next to the old plug, and has to find power. At the old plug, it gets 0.2 points, and at the station 1 point. Then the trip is over.

---

## 1. How does one learn without correct answers?

*prepares **Milestone 1***

### 1.1 A grade instead of a solution

**The question.** In project 20, you showed the network a picture *and* the right answer. What's the right answer to "Pepper is on field 3: left or right?"

You could ask somebody who knows the way. But if nobody does, Pepper has to try it out. Then three things are different from everything you've done so far:

- It gets a **grade, not a solution**. "0.2 points" doesn't tell it that more would have been possible.
- The grade comes **late**. At the station, there's a point. But which of the five steps earned it? The last one? The first one?
- Pepper makes **its own data**. If it always goes left, it'll never see the right half of the garden. So bad behavior leads to bad data.

Learning from rewards is called **reinforcement learning**.

### 1.2 The loop

![Diagram: on the left Pepper, the agent, on the right the garden, the environment. An arrow with the action "go right" leads from Pepper to the garden. An arrow leads back with the new state "you're on field 2" and the reward 0.](img/loop.svg)

Pepper (the **agent**) sees where it is (the **state**) and does something (the **action**). The garden (the **environment**) answers with a new state and a **reward**. Then it starts all over again. The rule by which Pepper chooses its actions is called its **policy**, and a whole trip is an **episode**.

Each step leaves behind an experience with four parts: *Where was I? What did I do? What did I get? Where am I now?* For example (field 1, right, 0, field 2). Pepper never learns from anything else.

And why did the trip end? There are two possible reasons, and libraries such as Gymnasium report them separately: **terminated** (Pepper has reached a plug, so it's really over) and **truncated** (somebody has stopped it because the time was up). This sounds like a detail, but you'll need it in Section 2.

### 1.3 The two ends of the scale

Before Pepper learns anything, you want to know: how far does somebody get who knows *nothing*? So Pepper tosses a coin at every step. How often does it arrive at the good station?

Let's call the chance from field k p(k). At the old plug, it's 0, and at the station, it's 1. In between, Pepper goes left or right with the same chance. So each field's chance is exactly the mean of its two neighbors. Which curve has this property everywhere? A straight line! The station is six steps away from the old plug, so p(k) = k/6. And from field 1, that's 1/6 = **17 %**.

So 17 % success needs no intelligence at all. Every later result has to be compared with this.

And the other end? On dry ground, 100 % is possible. But after rain, it's slippery: one step in ten goes in the wrong direction. Then even a perfect Pepper, which always wants to go right, only reaches the station in **89 %** of its trips. On field 1, a single slip is enough, and it's at the old plug. So on wet ground, 85 % would be a brilliant result, and somebody who only knows "100 % is perfect" would look for a mistake that doesn't exist.

**In BCI:** a decoder that controls a cursor is such an agent, too. If it moves the cursor to the wrong side, the person reacts, and the brain signals change. So the data depend on the decoder. That's why recordings made with the *old* decoder can only tell you part of the truth about the *new* one.

**🔒 Milestone 1 — your loop and the chance level.** Which states and which actions are there in your environment? For which reasons can an episode end? What does a random agent achieve, how many episodes did you measure, and how precisely do you know this number? Why is it so low or so high? Is 100 % possible there, and how could you find that out?

**A reviewer would ask:** "How many episodes is this success rate based on?"

**✏️ Exercise 1.1** · *Milestone 1 · core* — (a) Pepper starts on field 4 and tosses coins. How often does it reach the station? (b) You test the random Pepper from field 1 in 50 trips, and it arrives 12 times. Does that fit with 17 %? (c) Pepper goes from field 5 to the station. Write down the experience with its four parts. (d) Pepper wanders back and forth, and after 100 steps, you switch it off. Terminated or truncated? (e) On wet ground, a trained Pepper reaches the station in 60 % of its trips. How do you put this number in perspective?

> ➡️ **Checkpoint: you now have everything for Milestone 1.** Optional practice for later: 1.2 (Part D).

---

## 2. What's a field worth?

*prepares **Milestone 2***

### 2.1 The smell of coffee

**The question.** There's only a point at the very end. How does Pepper know on field 2 whether it's on the right track?

Imagine that the good station smells of fresh coffee. On field 5, the smell is strong, on field 4 a bit weaker, and so on. Then Pepper doesn't need a map. On each field, it simply goes where the smell gets stronger.

This smell is the **value** of a field: how many points can I still expect from here if I do everything right from now on?

How quickly the smell fades is up to you. That's the **discount factor** γ (gamma). With γ = 0.9, a point that comes one step later only counts 0.9, two steps later 0.81, and so on. From field 1, the point comes with the fifth step, so four steps later than it could. So field 1 is worth 0.9⁴ = 0.66.

Why do we do this at all? For two reasons:

- **Sooner is better.** On a long way, more can go wrong.
- **The sums stay finite.** If there's 1 point in every step, forever, then it's 1 + 0.9 + 0.81 + … = 1/(1 − 0.9) = 10 and not infinity. So γ also says how far Pepper looks ahead: with 0.9 about 10 steps, and with 0.99 about 100.

And a small γ makes Pepper impatient. With γ = 0.6, the station is only worth 0.6⁴ = 0.13 from field 1, but the old plug is worth 0.2. Then it's *right* to go left! Pepper isn't stupid in this case. You've told it that the future hardly counts.

### 2.2 One equation for everything

To make a decision, Pepper needs the value of each *action*. So we write **Q(s, a)** for: what's it worth to do a on field s, and then to go on perfectly? If you know all the Q-values, everything is easy. You take the action with the largest one.

And there's a wonderfully simple connection between them:

$$Q(s, a) = r + \gamma \cdot \max_{a'} Q(s', a')$$

In words: what an action is worth = what I get right away + what the best action on the *next* field is worth (a bit discounted). Here, r is the reward, s′ the next field, and the max means "choose the best action there". This is the **Bellman equation**.

Let's check it. On field 2, Pepper goes left. There's no reward, and it lands on field 1, which is worth 0.66. So Q(2, left) = 0 + 0.9 · 0.66 = 0.59. If it goes right, it lands on field 3, which is worth 0.81. So Q(2, right) = 0.73. Right is better, but left isn't a catastrophe either: it only costs two extra steps.

### 2.3 Learning without a map

If Pepper knew the rules of the garden, it could calculate the whole table. But it only has its experiences. So it starts with zeros everywhere, and after each step it corrects *one* number a little:

$$Q(s, a) \leftarrow Q(s, a) + \alpha \cdot (y - Q(s, a))$$

y is the **target**: the right-hand side of the Bellman equation, filled in with what Pepper has just experienced, so $r + \gamma \cdot \max Q(s', \cdot)$. α is the learning rate. With α = 0.5, Pepper corrects half of the difference between its old opinion and the new experience.

Let's watch. Pepper wins four times in a row, and each time it goes straight from field 1 to the station:

![Table under the row of fields: the value of "go right" on fields 1 to 5. After win 1, only field 5 has a value, 0.50. After win 2, fields 4 and 5 have 0.23 and 0.75. After win 3: 0.10, 0.45, 0.88. After win 4: 0.05, 0.25, 0.62, 0.94. In the end: 0.66, 0.73, 0.81, 0.90, 1.00.](img/row.svg)

After the first win, only field 5 has a value. Why not field 4 as well? Because when Pepper was standing on field 4, field 5 was still worth *nothing*. Only on the next trip does field 4 notice that it has a good neighbor. So the news creeps back by one field per win. And this answers the question from Section 1, which step has earned the point: each field passes a bit of it on to the field before it.

Strictly speaking, Pepper is learning *a guess from a guess*, because the target contains its own table. This is called **bootstrapping**. With a table, it works well: the point at the station is real, and the truth seeps back from there. In Section 5, you'll see that it can also go wrong.

### 2.4 Three traps

- **After the end, there's nothing more to come.** If Pepper has arrived, the target is only r. If you forget this, all the values become too large.
- **"Time's up" isn't the end.** If you stop Pepper in the middle of the garden, it *could* have gone on. So the value of the next field still counts.
- **Slippery ground needs a small α.** There, the same action sometimes leads to the right and sometimes to the left, so the target jumps back and forth. A small α takes the average of many experiences. With α = 1, only the very last one counts.

**In BCI:** the bracket (y − Q) says whether it was better or worse than expected. In the 1990s, researchers found that certain cells in the midbrain, which use dopamine, behave strikingly like this bracket. They fire more if a reward comes as a surprise. They stay calm if it was expected. And they become quieter if an expected reward fails to appear. So this small formula is one of the most famous bridges between computer science and brain research.

**🔒 Milestone 2 — your Q-table.** How many rows and columns does it have, and what do you start with? What do you do at the end of an episode, and what if the time is up? How do you draw the success rate so that one can see progress? What has the table learned: can you draw it as arrows on the map? Is there a field on which the best action looks strange, and could it be right nevertheless?

**A reviewer would ask:** "Show me the learned policy. Does it make sense on every field?"

**✏️ Exercise 2.1** · *Milestone 2 · core* — Pepper's table says Q(4, right) = 0.4, Q(5, left) = 0.2 and Q(5, right) = 0.8. α = 0.5, γ = 0.9. (a) Pepper goes from field 4 to field 5. What's the new value of Q(4, right)? (b) Then it goes to the station. What's the new value of Q(5, right)? (c) What would you get for Q(4, right) if you made both corrections in reverse order? What does this suggest? (d) The point comes with the third step from now. What's this field worth with γ = 0.9, and with γ = 0.5? (e) Somebody forgets the first trap, and gives the station a value of 1 after the end. Where does Q(5, right) end up?

> ➡️ **Checkpoint: you now have everything for Milestone 2.** Optional practice for later: 2.2 and 🔥 2.3 (Part D).

---

## 3. Why do something that looks bad?

*prepares **Milestone 3***

### 3.1 The first okay restaurant

**The question.** Pepper has a table now. Why doesn't it simply always do what looks best?

Imagine you've moved to a new city. On the first evening, you find a restaurant that's okay. If you always go where it's been best so far, you'll eat there for the rest of your life. And you'll never find out that there's a fantastic one three streets away.

That's exactly Pepper's situation. The old plug is right next door. After the first visit, "left" on field 1 has the value 0.1, and everything else is 0. A Pepper that always does what looks best goes left from now on, forever.

So there are two wishes that contradict each other: to **use** what you know (*exploit*), and to **explore** what you don't know yet (*explore*). You can't do both in the same step.

### 3.2 First curious, then determined

The simplest solution is called **ε-greedy**: with the probability ε (epsilon), Pepper does something random, and otherwise what looks best. At the beginning, ε is 1, and then it becomes smaller and smaller.

How quickly should it fall? I let Pepper practice on wet ground (one step in ten goes wrong), 400 trips each, and repeated everything 300 times:

| Curious for | Learned the right way | Success in the end |
|---|---|---|
| never | 1 % | 2 % |
| 10 trips | 4 % | 4 % |
| 100 trips | 82 % | 73 % |
| 200 trips | 98 % | 88 % |
| forever | 96 % | 16 % |

![Line chart: success rate over 400 trips. With 10 curious trips, it stays at about 4 %. With 100, it rises quickly and stays at 73 %. With 200, it rises more slowly, but reaches 88 %, almost the best possible value of 89 %.](img/explore.svg)

Three things are interesting here:

1. **Too short is worse than useless.** After 10 trips, Pepper becomes determined, but about the wrong thing.
2. **Faster isn't better.** With 100 trips, it's ahead for a while. In the end, it's behind, because in some runs, it has settled on the old plug.
3. **Knowing isn't doing.** A Pepper that's always curious learns an almost perfect table. But it never uses it, so it's no better than chance. So "What have I learned?" and "How do I behave?" are two different questions. Q-learning can learn about the best way while it's doing something else. (This is called *off-policy*.)

### 3.3 How long is long enough?

You can estimate this *before* you try it out. A random Pepper finds the station on every sixth trip. Then the news has to creep back over five fields, one per win. So it takes at least 5 · 6 = 30 random trips until field 1 hears of the station at all, and a multiple of that until it believes it more than the old plug. So 10 trips could never be enough.

The learning rate has a say in this as well. With α = 0.1 instead of 0.5, Pepper believes each piece of news only to a tenth. Then even 200 curious trips were too few: only 7 % of the runs found the right way. So ε and α belong together. If you learn more slowly, you have to stay curious for longer.

**In BCI:** if a stimulator in the brain looks for its best setting, curiosity has a price, because every bad try is unpleasant for a real person. So one explores carefully there. One starts with what's known to be safe, and tries to learn as much as possible from every single attempt.

**🔒 Milestone 3 — your experiments.** Which schedules for ε do you compare, and what do you predict for each of them? How do you measure the *speed* of learning, and how the *quality* in the end? How often does chance find the goal in your environment, and what does this mean for the length of the curious phase? What changes with another learning rate? How many runs per setting do you need so that you're not comparing luck?

**A reviewer would ask:** "What would happen if epsilon fell twice as fast?"

**✏️ Exercise 3.1** · *Milestone 3 · core* — (a) Pepper is never curious and always goes to the old plug. How does Q(1, left) develop over the first three visits (α = 0.5, start 0)? (b) ε = 0.2, and there are two actions. How often does Pepper do what looks *worse*? (c) ε = 0.1. On field 1, "left" looks best. On the other fields, Pepper doesn't know anything yet and walks around at random. What's the chance of finding the station on one trip? (From field 2, a random walk reaches the station before field 1 with a chance of 1/5.) (d) Another garden has nine fields. Estimate like in Section 3.3: how many random trips are needed at the very least? (e) Why not simply choose ε = 1 for the whole training, if the table becomes so good?

> ➡️ **Checkpoint: you now have everything for Milestone 3.** Optional practice for later: 💻 3.2 and 🔥 3.3 (Part D).

---

## 4. What if no table is large enough?

*prepares **Milestone 4***

### 4.1 The ridge

**The question.** Now comes a harder garden. Pepper has to mow the narrow ridge of a hill, with only 1 meter to each side. As soon as it isn't exactly in the middle, it begins to roll, faster and faster, and gusts of wind push it around. Ten times per second, it may choose between two commands: push left or push right. For every second on the ridge, there's 1 point, so 0.1 per step. After 30 seconds, it's done. What does the table look like?

The state now consists of two numbers, position and speed, and they're *continuous*: 0.31 m, 0.312 m, 0.3127 m… If you divide each of them into 100 steps, you already have 10,000 rows. With four numbers, it would be 100 million.

But the size isn't even the main problem. The rows don't talk to each other! What Pepper has learned at 0.31 m, it doesn't know at 0.32 m. It would have to fall off at every single spot.

A neural network solves both problems. You put in the two numbers, and out comes one value *per action*. And because a network is a smooth function, similar states automatically get similar values. That's the whole idea of a **Deep Q-Network** (DQN): replace the table by a network.

### 4.2 Who writes the labels?

In project 20, every picture had a label. Here, Pepper writes the label itself, with the Bellman equation:

$$y = r + \gamma \cdot \max_{a'} Q(s', a')$$

The rest is ordinary regression: for the action that it took, the network should say y. The loss is (y − Q(s, a))². Three details are important:

- **Only one output gets an error:** the one of the action that Pepper really took. In this step, it has learned nothing about the other one.
- **The label counts as a fixed number,** although the network has calculated it itself. Otherwise, the network could make the loss smaller by bending the *label*. So calculate it without gradients.
- **At a real end, y = r.** You know this trap from Section 2.

### 4.3 The warning light

How large can a value become at all? The best possible Pepper gets 0.1 points in every step. With γ = 0.98, that adds up to

$$\frac{0.1}{1 - 0.98} = 5$$

More is impossible. So you have a warning light: if the network suddenly says 12, it isn't optimism, but a bug or the beginning of an explosion. In one of my ten training runs on the ridge, it said 8.9 for a while. Calculate this limit for your own environment before you start, and draw the largest Q-value over the whole training.

**In BCI:** the state there isn't a field on a board either, but a list of continuous numbers, for example the power in several channels. So you need a model that generalizes. But a single person gives you very little data, so often a small, simple model is better than a deep network.

**🔒 Milestone 4 — your DQN.** Which numbers describe the state, and how large can they get? Do they need to be scaled? How large is your network, and why doesn't it need a softmax at the end? What's the largest value that's possible at all with your reward and your γ? How do you test your loss with a single experience that you've calculated by hand?

**A reviewer would ask:** "How do you know that your Q-values are plausible?"

**✏️ Exercise 4.1** · *Milestone 4 · core* — Pepper is on the ridge, γ = 0.98, reward 0.1 per step. (a) The network says (left 3.1; right 3.4) for the *next* state. Calculate the label. (b) For the *current* state, it says (2.9; 3.3), and Pepper pushed left. Which output gets which error? (c) In another step, Pepper falls off the ridge. What's the label? (d) In a third one, the 30 seconds are over, and Pepper is standing perfectly in the middle. For the next state, the network says (4.7; 4.8). What's the label? (e) How many weights does a network 2 – 64 – 64 – 2 have (with biases)? Compare it with a table with 100 × 100 fields and two actions. What's the more important advantage of the network?

> ➡️ **Checkpoint: you now have everything for Milestone 4.** Optional practice for later: 4.2 (Part D).

---

## 5. Why does learning get out of hand?

*prepares **Milestone 5***

### 5.1 Always the same chapter

**The question.** We connect the network directly to Pepper: one step, one experience, one correction. What can go wrong?

Look at what the network gets to see. Experiences that follow each other are almost identical: 0.31 m, 0.32 m, 0.34 m… If Pepper spends ten seconds on the left side, the network hears a hundred times in a row: "Left side! Push right!" In the meantime, it forgets what's important on the right side. You know this from [project 32](../32_transformer-nlp-bert-fine-tuning/CONCEPTS.md) (Section 7): if you only study one chapter for a week, you forget the others. And in project 20, a batch was always a *mixture*.

The solution is a diary. Pepper writes down every experience, for example the last 10,000. To learn, it doesn't take the newest ones, but 64 *random* ones from the diary. They come from different minutes and different places. And each experience can be used many times. This is called **experience replay**.

Of course, the diary mustn't be too small. If only the last 200 experiences fit in, they're all alike again.

### 5.2 The label that runs away

The second problem is the label. In project 20, a 7 stayed a 7. Here, the network writes its own labels. So when its weights change, the labels change as well.

Let's take the smallest example in the world: two fields, A and B, next to each other, and a network with a *single* weight w. It says: A is worth w, and B is worth 2w. There are no rewards anywhere, so the right answer would be w = 0. We start with w = 1, and Pepper goes from A to B, again and again.

The label for A is 0.9 · 2w = 1.8w. That's more than w, so the network increases w. But now B's value has grown as well, and with it the label! Pepper is like a donkey that's running after a carrot on a stick. After 10 steps, w is 2.2, after 20 steps 4.7, and after 40 steps 22. So the values grow out of *nothing*, without a single reward.

The solution is a frozen copy, the **target network**. One network learns, and the other one writes the labels. Every few hundred steps, the copy is renewed. In the meantime, the labels stand still, and it's ordinary regression again. With a copy that's renewed every 10 steps, w is only 5.4 after 40 steps instead of 22. So in this tiny example, the copy doesn't heal the illness, but it makes it much slower. And if you renewed it in every step, it would be no copy at all.

### 5.3 Born optimists

There's one more effect hidden in the label: the max. Let's say five actions are all worth exactly 0, but the network is wrong by about ±1 for each of them. The *largest* of five such values is +1.2 on average. So the max always picks the luckiest mistake, and everything looks better than it is. You know this as the *luck of the winner* from [project 17](../17_gradient-boosting-tabular-competition/CONCEPTS.md) (Section 9). The cure is in your stretch goals and is called **Double DQN**: one network chooses the action, and the *other* one says what it's worth. Then the mistakes no longer fit together.

**In BCI:** a decoder that adapts itself by using its own decisions as labels has the same weakness. If it's drifted off a little, it confirms its own mistake, and drifts further. The remedies are the same as well: a frozen copy, a diary with mixed trials, and now and then a real label.

**🔒 Milestone 5 — why it falls apart.** Follow a single mistake: by chance, one Q-value of your network is too high. What happens to the labels, then to the weights, and then to the next labels? At which point does the diary step in, and at which one the frozen copy? What would you notice first in your numbers if one of them were missing? Write it down in your own words, for *your* environment and not for my two fields.

**A reviewer would ask:** "How often is your target network updated, and why not in every step?"

**✏️ Exercise 5.1** · *Milestone 5 · core* — (a) Two fields, w = 1, α = 0.1, γ = 0.9. Pepper goes from A to B twice. Calculate w after each step. (b) Now there's a frozen copy with w = 1. Where does w end up if the copy is never renewed? And after the copy has been renewed once? (c) Now Pepper also goes from B to the end just as often, and there's no reward there. What's the label for B? In which direction does it pull w, and why so strongly? (d) The diary holds 10,000 experiences, and in every step, 64 are drawn. How often is each experience used on average before it's thrown out? (e) The largest of ten values with random errors of ±1 is 1.5 on average. Ten actions are all worth 0. What does the label say, and what happens when this value is used for the next label?

> ➡️ **Checkpoint: you now have everything for Milestone 5.** Optional practice for later: 5.2 and 🔥 5.3 (Part D).

---

## 6. Which part does the work?

*prepares **Milestone 6***

### 6.1 Take away one part at a time

**The question.** Pepper gets a camera, better wheels and new software, all on the same day. Afterwards, it mows much more. Which of the three did it?

Nobody can know that. So you turn it around: take the *full* Pepper, and remove one part at a time. This is called an **ablation**. Here are square meters per hour, in five runs each:

| Variant | Five runs | Mean |
|---|---|---|
| full | 98, 103, 95, 106, 98 | 100 |
| without camera | 97, 104, 91, 101, 97 | 98 |
| without wheels | 58, 66, 61, 55, 65 | 61 |
| without software | 99, 41, 96, 38, 96 | 74 |

Read it slowly, because there are three different stories in it:

- **Camera:** 2 less, but the runs themselves vary by 5. So you can't see any effect.
- **Wheels:** clearly worse in every single run. This part carries the performance.
- **Software:** look at the single runs! Three are as good as the full version, and two are terrible. So this part doesn't bring more performance, but **reliability**. The mean of 74 hides this completely: there's not a single run with about 74.

### 6.2 Parts that stand in for each other

An ablation can also be misleading. Suppose Pepper has a camera *and* a bumper, and both help to avoid trees. If you take away the camera, the bumper does the job. If you take away the bumper, the camera does. So "each of them alone is superfluous", and if you then take away both, Pepper drives into the first tree.

So always test the variant *without both* as well. Only then do you see whether two parts stand in for each other, or need each other.

### 6.3 What's a fair comparison?

- The same number of **steps**, not the same number of episodes or minutes.
- Several **seeds** per variant, and the same number for each.
- The same settings. But be honest: if you've tuned the learning rate for the full version, it has a home advantage.
- More than one **measure**: the performance in the end, how many runs collapsed, and the largest Q-value. An explosion can often be seen there first.

And what if nothing happens when you take something away? In my small test on the ridge, one of the two parts from Section 5 turned out to be almost superfluous. I won't tell you which one. If something like this happens to you, it isn't a mistake, but a result. Books say "you need both", but your job is to report what *you* have measured.

**In BCI:** many papers introduce a decoder with five new parts that's 3 points better. Only an ablation shows which one mattered. And often, it's the boring one, for example the cleaner data.

**🔒 Milestone 6 — your ablation.** Which variants do you train, and is the one without both among them? What do you predict for each of them? How many seeds, and how many steps? What do you measure besides the reward? How do you show the single runs and not only the mean? And what do you write if a result contradicts the textbook?

**A reviewer would ask:** "Is the variant worse, or just less reliable?"

**✏️ Exercise 6.1** · *Milestone 6 · core* — A method has the parts A and B. Seconds on the ridge, five runs each: full 24, 25, 23, 26, 22 · without A 23, 26, 22, 24, 25 · without B 25, 9, 24, 8, 24 · without both 8, 9, 7, 10, 6. (a) Calculate the four means. (b) Look only at the first three variants. What would you say about A and B? (c) What does the fourth one change? (d) Why is the mean misleading for "without B", and what would you show instead? (e) Somebody trains every variant for exactly one hour. Without the frozen copy, a step is faster. What's the problem?

> ➡️ **Checkpoint: you now have everything for Milestone 6.** Optional practice for later: 6.2 (Part D).

---

## 7. Is it learning, or just lucky?

*prepares **Milestone 7***

### 7.1 A cloud of dots

**The question.** Pepper has been practicing on the ridge, and its last trip lasted 2 seconds. Is it broken?

![Two charts: seconds on the ridge over 30,000 training steps. On the left, one run: gray dots for the single trips, spread between 2 and 30 seconds until the very end, and a blue line for the average, which rises until step 15,000 and then goes up and down. On the right, ten runs of the same program and their median: all of them rise at the beginning, and later they're spread between 11 and 22 seconds.](img/ridge.svg)

On the left, every gray dot is one trip. Even at the very end, there are trips with the full 30 seconds right next to trips with 2. So a single trip tells you almost nothing. The blue line is the **moving average** over the last 20 trips. Only now can you see a pattern: a helpless beginning, a rise, and then ups and downs.

### 7.2 Why is it so restless?

- **Chance during the trip.** Each one starts a little differently, and the wind blows as it likes.
- **Curiosity.** Even at the end, Pepper does something random in 5 % of the steps. On a narrow ridge, that can be enough for a fall.
- **Learning itself.** A tiny change in the weights can turn "push right" into "push left" in an important spot. Then the trips become different, and with them the data, and with them the weights… So real setbacks are normal. In project 20, this didn't exist, because the data there stayed the same.

### 7.3 Three ways to fool yourself

**The window.** An average over 100 trips looks much nicer than one over 20. But it's slow: if Pepper suddenly collapses, the line has only fallen halfway after 50 trips. You know this from [B01](../B01_signals-dsp-fundamentals/CONCEPTS.md) (Section 8): every smoothing causes a delay. So say how wide your window is, and show the dots behind it in a light color.

**The axis.** At the beginning, a trip lasts 2 seconds, and later up to 30. In the run on the left, there are 221 trips in the first 5,000 steps, and only 26 in the last 5,000. If you put trips on the axis, the helpless beginning takes up most of the picture. To compare methods, steps are fairer, because they're what costs time.

**The run.** On the right, there are ten runs of *exactly the same program*. Only the random numbers are different. In the end, they're between 11 and 22 seconds. If you only show the best one, you've measured your luck. So train several times, and show all the runs and their median.

And the loss? It doesn't help here, just like in [project 35](../35_generative-adversarial-networks-image-generation/CONCEPTS.md). If Pepper gets better, the values become larger, and with them often the errors. So the loss can rise while everything's going well.

**In BCI:** people who learn to control a BCI have such curves, too. Single trials jump, the average rises slowly, and on some days there are setbacks. And the differences between people are usually larger than the differences between methods.

**🔒 Milestone 7 — your reward curve.** How wide is your window, and what happens with half of it? What's on your horizontal axis, and why? Which phases do you see, and is there a setback? What does the largest Q-value do in the meantime? How do five runs of the same program look next to each other?

**A reviewer would ask:** "Is this a typical run, or your best one?"

**✏️ Exercise 7.1** · *Milestone 7 · core* — (a) Pepper's last ten trips: 30, 4, 30, 12, 30, 30, 7, 30, 30, 2. Calculate the mean and the median. What would you say about the last trip? (b) Pepper suddenly collapses from 28 to 4 seconds. After how many trips does an average over 50 trips fall below 16? (c) Four runs reach 24, 25, 3 and 26 seconds. What do the mean and the median say, and what do you report? (d) After 10,000 steps, network X has made 300 trips and network Y has made 60. Which one is probably better on the ridge? (e) The loss is rising, and the trips are getting longer and longer. Is something wrong?

> ➡️ **Checkpoint: you now have everything for Milestone 7.** Optional practice for later: 💻 7.2 and 🔥 7.3 (Part D).

---

## 8. How good is it without help?

*prepares **Milestone 8***

### 8.1 The exam without curiosity

**The question.** The training curve ends at about 19 seconds. Is that Pepper's grade?

No. During the training, it does something random in 5 % of the steps. This is useful for learning, but in the exam, it's a handicap. So you switch it off: ε = 0, always the best action (**greedy**). What a difference this makes! I tested my ten networks both ways:

| | Seconds on the ridge |
|---|---|
| with 5 % random actions | 18.7 |
| without | 24.0 |

The same networks, the same ridge. So the training curve and the exam are two different things, just as in Section 3 ("knowing isn't doing").

In the exam, the network no longer learns anything, and it gets many new trips that it hasn't practiced.

### 8.2 Two kinds of spread

My ten networks reached between 12.9 and 28.8 seconds in the exam. And for a single network, the trips vary by about ±8 seconds. These are two different things:

- The spread **between the trips** says: how reliable is *this* network?
- The spread **between the networks** says: how reliable is the *method*?

If you give away Pepper as a present, the first one is important. If you write a paper, it's the second one. Report both, and say which is which.

How many trips do you need? With 100 trips and a spread of 8 seconds, you know the mean to about 8/√100 = ±0.8. That's often enough.

And which network do you take, the last or the best one? You may save it regularly during the training and keep the best one. But then its grade is too good, because it was *chosen* for this grade. So test it once more with new trips.

### 8.3 Wishes are taken literally

Now watch a trip with your own eyes! The number doesn't tell you *how* Pepper does it. It does exactly what's rewarded, and not what you meant:

- One point for every minute without an accident: it stands still.
- One point for every meter: it drives in circles on the terrace.
- Minus one point for every minute until the lawn is finished: it drives into the pond, because then it's over.

This is called **reward hacking**. With a lawn mower, it's funny. With larger systems, it's one of the hardest problems there are.

**In BCI:** when should a decoder get a point? The person can't press a button each time. But when people notice a mistake, their brain shows a typical response, the *error potential*. You can measure it and use it as a reward: "Oh no!" means minus one point. In this way, a decoder can learn from the brain itself whether it was right.

**🔒 Milestone 8 — the exam.** How many episodes does your exam have, and with which starts? How large is the spread, and between what? Is the training curve above or below it, and why? Which network do you test, the last or the best one, and how do you avoid the luck of the winner? What do you see when you watch an episode: what does the agent do that you didn't expect?

**A reviewer would ask:** "Is this the spread between episodes or between training runs?"

**✏️ Exercise 8.1** · *Milestone 8 · quick* — (a) In 64 exam trips, Pepper reaches 24 seconds on average, with a spread of 8. How precisely do you know the mean? (b) Another network reaches 25.5 seconds, with the same spread and number of trips. Is it better? (c) Why is the training curve below the result of the exam? (d) "One point for every leaf that Pepper collects." Which trick could it discover?

> ➡️ **Checkpoint: you now have everything for Milestone 8.** Do it, then Part C. Optional practice for later: 8.2 and 🔥 8.3 (Part D).

---

# Part C — Readiness self-test

Answer in your own words, without this document. There are no answers here: if you can't answer one, read the section again.

1. What are the three differences between learning from labels and learning from rewards? (§1)
2. Why do you need both the chance level and the best possible value? (§1)
3. What does the discount factor do, and what does a small one lead to? (§2)
4. Explain the Bellman equation in one sentence, without symbols. (§2)
5. How does a reward at the end reach the first field? (§2)
6. Why isn't it enough to always do what looks best? (§3)
7. How can you estimate how long the curious phase has to be? (§3)
8. Where do the labels of a DQN come from? (§4)
9. How do you calculate the largest possible Q-value? (§4)
10. What are the diary and the frozen copy good for? (§5)
11. Why do you also need the variant without both parts in an ablation? (§6)
12. Name three reasons why the reward curve jumps, and three ways to fool yourself with it. (§7)
13. Why is the exam taken without curiosity, and which two kinds of spread do you report? (§8)

---

# Part D — More practice (optional)

No milestone needs this part, and it doesn't count in the evaluation. It's for the days when you want to go deeper, or when you want to know whether you have really understood something.

- **When?** Best a few days after the milestone. Then you have to remember the idea instead of copying it from the page you have just read.
- **Which?** Pick what interests you. The number shows the section with the theory, the tag shows the milestone.
- **How long?** ✏️ on paper: 5 to 20 minutes. 💻 a small simulation with invented data: 20 to 40 minutes. 🔥 extra hard: it needs several ideas at once, so plan up to an hour.
- **Stuck?** Every 🔥 exercise has a hidden hint. All answers are in the last part of [CONCEPTS_answers.md](CONCEPTS_answers.md).

## Optional exercises

**✏️ Exercise 1.2** · *Milestone 1 · optional* — **The straight line.** Pepper tosses a coin at every step. The old plug is field 0, the station is field 6.

1. Check that p(k) = k/6 is the mean of its two neighbors on every field, and right at both ends.
2. Let E(k) be the average number of steps until the end. Explain why E(k) = 1 + (E(k − 1) + E(k + 1))/2.
3. Check that E(k) = k · (6 − k) fits.
4. How many steps does a random trip take on average from field 1, and how many from field 3?
5. In a large garden with many ponds (falling in = end), a random Pepper almost never finds the station. Why is that much worse than in a row?

**✏️ Exercise 2.2** · *Milestone 2 · optional* — **The price of patience.** Pepper is on field 1. The old plug gives 0.2 points at once, and the station gives 1 point with the fifth step.

1. For which γ is the old plug the better choice?
2. Somebody repairs the plug a little, and it now gives 0.5 points. What's the limit now?
3. Every step now costs 0.05 points (electricity), γ = 0.9. What are both ways worth?
4. From which cost per step on is it better to go to the old plug (0.2 points)?
5. Many people prefer 10 € today to 11 € tomorrow. But they prefer 11 € in 31 days to 10 € in 30 days. Why can no γ describe these people?

**💻 Exercise 3.2** · *Milestone 3 · optional* — **How long must Pepper stay curious?** Simulate the row on dry ground, with 3, 5, 7 and 9 free fields. The plug gives 0.05 points, the station 1 point. α = 0.5, γ = 0.9. ε falls evenly from 1 to 0.01 within D trips, and then Pepper makes another D trips.

1. Predict first: how does the D that you need grow with the length of the row?
2. For each length, measure with D = 50, 100, 200 and 400 in what share of 150 runs Pepper goes right on field 1 in the end.
3. Which D is enough in about 75 % of the runs?
4. Compare it with the estimate from Section 3.3.
5. What does this mean for games with thousands of steps until the first reward?

**✏️ Exercise 4.2** · *Milestone 4 · optional* — **Time's up.** On the ridge, a perfect Pepper always gets 0.1 points per step, γ = 0.98. After 300 steps, you switch it off.

1. Somebody treats this as a real end. What's the label in the last step? What would be right?
2. The state doesn't contain the time. So what does the network see if it looks at all the labels for "standing perfectly in the middle"?
3. One step in 300 is the last one. Calculate the value that the network learns: V = 0.1 + 0.98 · (299/300) · V.
4. What does it learn if the trips are switched off after 30 steps already?
5. When would "time's up" really be an end?

**✏️ Exercise 5.2** · *Milestone 5 · optional* — **A diary of the right size.** A training on the ridge has 30,000 steps. In the first 6,000, Pepper is mostly curious. In the end, a trip takes up to 300 steps.

1. How many trips fit into a diary with 500 entries in the end? What's the problem?
2. In every step, 64 experiences are drawn. How often is each one used on average, with a diary of 500 and with one of 10,000? What does a larger diary change, then?
3. With an unlimited diary, what share of it comes from the curious phase at the end of the training?
4. What's good about old experiences, and what's bad?
5. Falls are rare, perhaps 1 in 200 experiences. How many are there in a batch on average? What could you do about it?

**✏️ Exercise 6.2** · *Milestone 6 · optional* — **The camera and the bumper.** Minutes without an accident: with neither of them 5, only with the camera 24, only with the bumper 25, with both 26.

1. Take away one part at a time from the full version. What does each part seem to be worth?
2. Now start with nothing, and add one part at a time. What does each part seem to be worth now?
3. What do you recommend to somebody who wants to save money?
4. In another case, the values are 5, 6, 6 and 26. What do both methods say now? Why can't you add up the contributions?
5. How many variants does a complete test of five parts have? What do you do if that's too many?

**💻 Exercise 7.2** · *Milestone 7 · optional* — **The slow average.** Create 500 trips: 300 with 28 ± 3 seconds, and then 200 with 4 ± 2.

1. Draw moving averages over 10, 50 and 100 trips. After how many trips does each of them fall below 16?
2. Find the rule.
3. Now center the window around each trip (half before, half after). When does the curve begin to fall? What's strange about that?
4. Add a single unlucky trip of 1 second in the middle of the good phase. What does it do in each of the three curves?
5. How would you display this training in a report?

**✏️ Exercise 8.2** · *Milestone 8 · optional* — **Taken literally.** Find the loophole in each reward.

1. One point for every square meter mowed, even if it was mowed yesterday.
2. One point every time the battery is full again.
3. One point for every minute in which the camera sees no tall grass.
4. Minus one point for every complaint from the neighbors.
5. Write a reward yourself that you think is good. Then find its loophole.

## Extra hard

**🔥 Exercise 2.3** · *Milestone 2 · extra hard* — **Why the truth wins in the end.** Somebody knows the rules of the garden and calculates the whole table again in every round: new Q(s, a) = r + γ · max Q(s′, ·). The start values are wrong.

1. Show for two numbers each: the difference between max(a₁, a₂) and max(b₁, b₂) is never larger than the larger of the two differences |a₁ − b₁| and |a₂ − b₂|.
2. Let e be the largest error in the whole table. Show that after one round, it's at most γ · e.
3. After how many rounds is the error below 1 % of its start value, with γ = 0.9 and with γ = 0.99?
4. At which point does the proof break down if a network replaces the table?
5. Why does γ = 1 cause difficulties here?

<details>
<summary>Hint</summary>

For 1, assume that the first maximum is the larger one, and compare it with the partner at the same position.

</details>

**🔥 Exercise 3.3** · *Milestone 3 · extra hard* — **The optimist.** This Pepper is never curious (ε = 0). But its table starts with 1 everywhere instead of 0 (α = 0.5, γ = 0.9, dry ground).

1. On field 1, it goes left for the first time, and on the next trip right. Calculate both new values. What will it do after that?
2. Explain why it tries out everything without any chance.
3. In my simulation, this Pepper found the station in 95 % of the first 20 trips, and then always. Why is it so much better than the curious one?
4. After 300 trips, somebody repairs the old plug. It now gives 2 points. Will the optimist notice? And what about a Pepper with ε = 0.05?
5. Why does this trick work less well with a neural network?

<details>
<summary>Hint</summary>

Compare an action that has never been tried with one that has been tried once. Which of them looks better?

</details>

**🔥 Exercise 5.3** · *Milestone 5 · extra hard* — **What heals the two fields?** A is worth w and B is worth 2w. There are no rewards. After B, it's over.

1. Show that one step from A to B multiplies w by $1 + \alpha (2 \gamma - 1)$. For which γ does w grow?
2. Now a share p of the experiences goes from B to the end, and the rest from A to B. Calculate the average change of w per step.
3. From which p on does w fall? Insert γ = 0.9.
4. Only steps from A to B, but with a frozen copy that's renewed after a very long time. By which factor does w grow from renewal to renewal?
5. Why can't this happen with a table? Which three ingredients does the explosion need?

<details>
<summary>Hint</summary>

For 2, the correction for B contains the factor 2 twice: once in its value 2w, and once in the slope with respect to w.

</details>

**🔥 Exercise 7.3** · *Milestone 7 · extra hard* — **How many runs?** Method A learns the ridge in 70 % of the training runs, and method B in 40 %. The others fail completely.

1. A paper trains each of them three times. What's the chance that A succeeds more often, that there's a tie, and that B succeeds more often?
2. And with ten runs each?
3. Two groups do the same experiment with three runs each, and get opposite results. Who has made a mistake?
4. The inventor of B trains ten times, and shows the "three typical runs" that worked best. What's the chance that all three are successful?
5. Write a rule for your own report in two sentences.

<details>
<summary>Hint</summary>

The number of successful runs is binomially distributed. Make a table with all the combinations.

</details>

**🔥 Exercise 8.3** · *Milestones 1–8 · extra hard* — **Check the report.** A traffic light learns to control a crossing. Exactly one of these statements from the report is fine. Find it, and explain for each of the others what's wrong.

> **A.** "The agent reaches the goal in only 12 % of the episodes. That's terrible, so there must be a bug."
>
> **B.** "After 2,000 episodes, the loss is smaller than at the beginning. So the agent has learned to control the traffic."
>
> **C.** "We switched off exploration after 20 episodes, because the agent had already found a good solution by then."
>
> **D.** "Median of 10 training runs: 24 seconds of waiting time (range 22 to 29). The old, fixed schedule: 31 seconds. Every network was tested without exploration, on 200 new hours."
>
> **E.** "Without the frozen copy, the Q-values rise to 4,000, although there's at most 1 point per step (γ = 0.99). The agent is very optimistic."
>
> **F.** "The average over 500 episodes shows that there are no setbacks at all."
>
> **G.** "We trained ten times and show the best run, so that you can see what the method can do."
>
> **H.** "The reward is −1 for every waiting car. With success: in the side street, hardly any cars are waiting now. (Note: there, the light is red for 20 minutes, and most of the drivers turn around.)"

1. Which statement is fine, and what makes it good?
2. What's wrong with the others?
3. For E: from which value on should one have become suspicious?
4. For H: suggest a better reward, and look for its loophole.

<details>
<summary>Hint</summary>

For A, think of Pepper on field 1 before it had learned anything.

</details>
