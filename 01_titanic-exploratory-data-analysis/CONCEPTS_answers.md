# 01 — Answers to the ✏️ exercises

Back to [CONCEPTS.md](CONCEPTS.md). The 🔒 items are your milestones, so they have no answer in any file. The answers to the optional exercises are in the last part.

Try each exercise first, for 20 minutes at most. If you had to look, close this file and write the solution again from memory the next day.

## Prerequisite check (A2)

1. 30/120 = 1/4 = 25 %.
2. $\log_{10} 1000 = 3$, and $\log_{10}(ab) = \log_{10} a + \log_{10} b$. Products turn into sums, so factors turn into distances.
3. The four numbers add up to 40. With the fifth it's 100, so the new mean is 20. One value doubled the mean.

## 1. Kinds of columns

**1.1**
- Ticket number: no. It's a name made of digits.
- Children travelling along: yes. It's a count, so "0.4 children per passenger" has a meaning.
- Deck: no. The decks have an order, but the distance between them isn't defined. Report the share per deck.
- Survived: yes. The mean of a 0/1 column is the survival rate.
- Postcode: no. It's a name, too. You can use it to form groups, for example regions.

## 2. One column

**2.1** The sum is 220 kg, so the **mean** is 22 kg. The 5th and 6th value are 14 and 15, so the **median** is 14.5 kg.

Quartiles as pandas calculates them: $Q_1$ is at position 0.25 · 9 = 2.25, between the 3rd and 4th value. Both are 12, so $Q_1 = 12$. $Q_3$ is at position 6.75, between the 7th value (15) and the 8th (18), so $Q_3 = 15 + 0.75 \cdot 3 = 17.25$. The IQR is 5.25 kg.

What to report: "The median is 14.5 kg, and the middle half lies between 12 and 17 kg. One piece weighs 96 kg." The mean of 22 kg is larger than nine of the ten values, so it describes nobody.

## 3. Missing values

**3.1** (a) MCAR: the scanner knows nothing about the passengers. (b) MAR: the gap depends on a column you have. (c) MNAR: the gap depends on the missing weight itself.

**3.2**
(a) 75 % of the weights have a mean of 20 kg, 25 % a mean of 32 kg: $0.75 \cdot 20 + 0.25 \cdot 32 = 23$ kg.
(b) The factor is $\sqrt{1 - 0.25} = 0.87$. The spread looks 13 % smaller than the spread of the known weights, and the true spread is even larger, because the heavy pieces are the missing ones.
(c) No. The gap depends on the missing value (MNAR), and the table only contains the weights that were written down. You needed the sailor.

## 4. Rates

**4.1**

| Group | Rate | Standard error |
|---|---|---|
| knew the ferry | 7/12 = 58 % | $\sqrt{0.583 \cdot 0.417 / 12} = 0.142$ |
| didn't know it | 83/188 = 44 % | $\sqrt{0.441 \cdot 0.559 / 188} = 0.036$ |

The difference is 14 points, and its standard error is $\sqrt{0.142^2 + 0.036^2} = 0.147$, so about 15 points. The difference is as large as its own typical wobble.

You may write: "7 of 12 passengers who knew the ferry survived, compared with 83 of 188 who didn't. With only 12 people in the first group, this doesn't show a difference." Notice that almost all of the uncertainty comes from the small group. More people in the large group wouldn't help.

**4.2** The share of life jackets among the **victims** is missing (or among all passengers). Example: everybody has the same chance of 50 %, and 80 % of all passengers wear a life jacket. Then 80 % of the survivors wore one, and 80 % of the victims as well.

## 5. Several columns

**5.1**
(a)

| | Heavy luggage | Light luggage |
|---|---|---|
| Upper deck | 15/20 = 75 % | 42/60 = 70 % |
| Lower deck | 15/60 = 25 % | 18/60 = 30 % |
| Total | 30/80 = 37.5 % | 60/120 = 50 % |

(b) Heavy: 0.4 · 75 % + 0.6 · 25 % = 45 %. Light: 0.4 · 70 % + 0.6 · 30 % = 46 %.

(c) The table doesn't show a disadvantage. Of the passengers with heavy luggage, 60 of 80 slept on the dangerous lower deck, of the others only 60 of 120. That is where the 12.5 points in the total come from. With the same deck weights for both, only 1 point is left, and the differences on each deck point in opposite directions.

## 6. Correlation

**6.1**

| $x$ | $y$ | $z_x$ | $z_y$ | Product |
|---|---|---|---|---|
| 1 | 3 | −1.41 | 0 | 0 |
| 2 | 1 | −0.71 | −1.41 | 1 |
| 3 | 2 | 0 | −0.71 | 0 |
| 4 | 5 | 0.71 | 1.41 | 1 |
| 5 | 4 | 1.41 | 0.71 | 1 |

The sum is 3, so $r = 3/5 = 0.6$.

The point $(20, 1)$ lies far above the mean in $x$ and far below the mean in $y$. Its product is negative and larger than all others together, so it pulls $r$ down and even makes it negative (−0.39). One single point decides about the sign, and you'd only notice it in the scatter plot.

**6.2** Any curve that goes up and down again, for example an arch: young and old passengers pay little, passengers around 45 pay a lot. The products on the left and on the right cancel, although the age tells you a lot about the fare.

## 7. Outliers

**7.1** The fences are $12 - 1.5 \cdot 5.25 = 4.1$ kg and $17.25 + 1.5 \cdot 5.25 = 25.1$ kg, so the rule flags only the 96 kg.

With 24 kg instead, the quartiles don't change, because 24 is still the largest of the ten values. So the fences stay where they are, and 24 kg lies inside. The "outlier" was one family that shared one label.

## 8. Sentences

**8.1** Possible versions:

(a) "110 of 200 passengers died (55 %)." More than half, but "vast majority" sounds like 80 or 90 %.

(b) "Of the 40 passengers who paid more than 50 €, 30 survived (75 %), compared with 45 % of all passengers. 36 of these 40 slept on the upper deck, where 71 % survived in total. So this table can't separate the fare from the deck." "Bought their survival" explains something the data can't explain.

(c) "There is no straight-line connection between age and survival ($r = -0.05$)." A single number can't show whether, for example, children had other chances than adults (Section 6.2).

---

# Part D — Answers to the optional exercises

## Optional exercises

**1.2** (a) A is the passenger number (identifier), B is *survived* (binary), C is the age (numeric, with 40 gaps), D is the deck (ordinal). (b) D only contains the values 1 and 2. So the mean is 1 plus the share of the 2s: 60 % of the passengers slept on deck 2. It isn't a "mean deck", but it is a rate. (c) The sum is 160 · 50.6 = 8,096. Without the two 999s, 6,098 is left for 158 passengers, so the mean is 38.6. Nobody is 999 years old: it's a code for "unknown". Turn both values into gaps. Then 42 ages are missing and not 40. Two values changed the mean by 12 years, and `.describe()` showed it only in the column "largest".

**2.2** (a) For example 10, 10, 10, 10, 30, 30, 30, 30 and 2, 7, 11, 18, 22, 29, 33, 38. Both have a mean of 20, a median of 20 and the quartiles 10 and 30. In the first group, nobody paid anything close to 20 €. In the second one, the fares are spread evenly. (b) Four numbers can't describe a shape. Even the boxes of two boxplots would look the same. That's why the histogram belongs to the report.

**3.3** (a) The standard deviation falls to $15 \cdot \sqrt{0.8} = 13.4$ and the correlation to $0.5 \cdot \sqrt{0.8} = 0.45$. The simulation confirms both. (b) Everything moves. The mean of the known ages is 34.7 instead of 40, because the old passengers are gone. The standard deviation after filling is only 10.3, and the correlation 0.34. Even if you don't fill anything and only use the complete rows, the correlation is 0.40 and not 0.5. (c) In the filled column you see a spike: 2,000 people with exactly the same age. So you notice *that* something was filled in, but not which of the two damages you have. Before filling, you can also check whether the gaps depend on the fare. In the second case they do. But that would look the same with MAR. That the oldest are missing, only somebody who knows the origin of the data can tell you.

**4.3** (a) $\sqrt{0.8 \cdot 0.2/15} = 0.10$ and $\sqrt{0.8 \cdot 0.2/1000} = 0.013$. (b) All boats are equally good. But a small boat easily lands at 70 % or 90 % by chance, while a large ferry always lands close to 80 %. So the first *and* the last places go to the small ones. Not the crews are extreme, but the groups are small. (c) Show the range of ± 2 standard errors next to every boat, or only rank boats with enough answers. A third way: pull every rate towards the overall mean, and the more so the fewer answers it has. You'll meet this idea again in project 07.

**4.4** (a) The standard error of the difference must be 0.05. With $n$ people per group it is $\sqrt{(0.24 + 0.25)/n}$. So $n = 0.49/0.05^2 = 196$ per group. (b) The standard error must be 0.015: $n = (0.246 + 0.249)/0.015^2 \approx 2{,}200$ per group. (c) By a factor of 11. The number of people is under a root, so it grows with the *square* of the factor: 3.3² = 11. Small differences are expensive.

**5.2** For example:

| | Children | Adults | Total |
|---|---|---|---|
| Ferry A | 32 of 80 (40 %) | 18 of 20 (90 %) | 50 of 100 |
| Ferry B | 6 of 20 (30 %) | 64 of 80 (80 %) | 70 of 100 |

It works because A mostly carried children, who had the worse chances everywhere, and B mostly adults. The total compares the *mixture* of the passengers, not the ferries.

**6.3** (a) Smaller: about 0.36 instead of 0.6. (b) In the whole plot, the cloud is long and narrow. If you cut off everything below a certain fare, only a short piece of it is left, and it's almost as wide as it is long. The noise has stayed the same, but the range in which the trend can show itself is smaller. (c) No. The lab cut off the largest part of the differences between people. In a group in which everybody is good, only luck decides about the order. It would have to invite everybody again, or a random selection.

**7.2** (a) Almost 50 %. Below $Q_1$ lies at most a quarter of the values, above $Q_3$ as well, and the middle half is never flagged. An extreme example: 24 values of −10, 52 values of 0 and 24 values of 10. Both quartiles are 0, the IQR is 0, both fences are 0, and the rule flags 48 of 100 values. (b) The same happens here: $Q_1 = Q_3 = 0$, so every passenger with a child is an "outlier", 40 in total. (c) No. A column in which one value fills more than half of the rows has no useful IQR. Better questions: which family sizes are impossible? Do the other rows of the same family tell the same story?

## Extra hard

**2.3** (1) The company averages over trips: 200/5 = 40. The passengers average over people. 90 people say "90", but only 10 people say "10":

$$\frac{10^2 + 20^2 + 30^2 + 50^2 + 90^2}{200} = \frac{12000}{200} = 60$$

(2) In general, the passengers' mean is $\sum x_i^2 / \sum x_i$. Divide the top and the bottom by $n$: at the bottom you get $\bar x$. At the top you get the mean of the squares, and that is $\bar x^2 + \sigma^2$. (Multiply out the variance, and you see it.) So the result is $\bar x + \sigma^2/\bar x$. Check: 40 + 800/40 = 60. Both sides agree only if $\sigma = 0$, so if all trips are equally full. The more the trips differ, the more people sit in the full ones. (3) Mainly the accuracy of the people with many clean trials. A person with 200 trials counts ten times as much as one with 20. People who blink a lot probably also have worse signals, so the reported mean is too high. For the question "how well does it work for a person?", average inside each person first.

**3.4** (1) MAR: on the lower deck, nobody asked for the age, so the missing people are 30 on average, just like the known ones. MNAR: older people didn't want to give their age, so the missing ones are 60 on average. The table shows the same 84 known ages in both cases. (2) Upper deck: 76 · 48 = 3,648 years are known. With four times 0 the mean is 45.6, with four times 90 it's 50.1. Lower deck: 84 · 30 = 2,520 years are known. With 36 times 0 it's 21.0, with 36 times 90 it's 48.0. The two ranges overlap between 45.6 and 48.0. So the table alone doesn't prove the sentence. (3) The upper deck has at least 45.6 years on average. The lower deck reaches that only if $(2520 + 36 m)/120 = 45.6$, so $m = 82$ years. (4) For example: "The passengers on the upper deck were older (known ages: 48 and 30 years on average). On the lower deck, 30 % of the ages are missing. The statement would only be wrong if these people had been over 82 years old on average." You have replaced an assumption that nobody can check by a number that everybody can judge. This is called a sensitivity analysis.

**4.5** (1) Wrong. The ranges are 50 to 70 % and 35 to 55 %, so they overlap. But the difference is 15 points, and its standard error is $\sqrt{0.049^2 + 0.050^2} = 0.070$. So it is 2.1 times its standard error, which is clear. (2) Wrong. A lies 2.04 standard errors above 50 %, C only 0.4. But the difference between A and C is 8 points with a standard error of 7 points: 1.1 times, so nothing. One rate is just above the limit, the other one just below, and that isn't a difference between *them*. (3) The difference is clear from $2\sqrt 2 = 2.83$ standard errors on. The ranges stop overlapping only from 4 standard errors on. In between, the ranges overlap and the difference is clear anyway. (The other way round is impossible: if the ranges don't overlap, the difference is always clear.) (4) You have to test the *difference of the two effects*, with its own standard error. "Significant here, not significant there" is not a comparison. Nieuwenhuis and colleagues (2011, *Nature Neuroscience*) looked at papers from brain research in which this mistake was possible. About half of them made it.

**5.3** (1) In total, 60 of 100 against 30 of 100. In part 1, both have 70 %, in part 2 both have 20 %. After splitting, the difference is completely gone. (2) *Story 1:* trust the split rates. The deck was there first. It influences how people book *and* how safe they are, so it's a confounder. Booking online saved nobody. *Story 2:* trust the total. The early alarm helps *because* people reach the lifeboat in time. If you only compare people who were equally fast, you remove exactly the effect you're looking for. In truth, the early alarm goes along with 30 more survivors per 100. (3) Split by things that come before your column and influence both. Don't split by things that are a consequence of your column, because they are part of the effect. (4) None. The numbers are identical. What decides is the order of events, and that's knowledge from outside the table.

**6.4** (1) Most people say yes. (2) The squared length of an arrow is $\sum z_i^2/n$, and that's the variance of the z-scores, so 1. The scalar product of two arrows is $\sum z_{x,i} z_{y,i}/n = r$. For arrows of length 1, the scalar product is the cosine of the angle. (3) A cosine of 0.7 is an angle of 45.6°. If both other arrows lean away from the fare to the same side, they can even be identical: $r = 1$. If they lean to opposite sides, the angle between them is 91.1°, and the correlation is $2 \cdot 0.7^2 - 1 = -0.02$. So anything between −0.02 and 1 is possible. A friend of a friend doesn't have to be a friend. (4) Both angles must be below 45°, so both correlations above $1/\sqrt 2 = 0.71$. In real tables, correlations are much smaller. So "A goes with B, and B goes with C" says almost nothing about A and C.

**8.2** (1) *Wrong.* The percentages have the wrong direction. The upper deck: 180 of 300, so 60 %. The lower deck: 60 of 100, also 60 %. Both decks were equally safe. (2) *Not supported.* 75 % with a standard error of 22 points, from four people. And the explanation with the dogs is invented. Better: "Three of the four passengers with a dog survived. Four people are too few for a statement." (3) *Too small.* Filling in the mean shrinks the spread by $\sqrt{0.7} = 0.84$. The known ages had a standard deviation of 12/0.84 = 14.3 years. (4) *Wrong.* From Section 6.3: the difference is $r \cdot \sigma / \sqrt{p(1-p)} = 0.2 \cdot 50/0.49 = 20$ €. So the survivors paid about 70 € on average, the others about 50 €. That's 40 % more. (It still says nothing about the reason.) (5) *Not supported.* 66 % against 58 %, a difference of 8 points. Its standard error is $\sqrt{0.047^2 + 0.028^2} = 0.055$, so it's only 1.4 times as large. And who got a new jacket? If they were stored on one deck or given to children first, something else hides behind it.
