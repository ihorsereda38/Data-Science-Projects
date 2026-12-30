# 03 — Concepts: Data Cleaning

Companion to [the brief](03_data-cleaning-messy-retail-sales.md). Answers to the ✏️ exercises: [CONCEPTS_answers.md](CONCEPTS_answers.md).

## How to use this document

Read a section right before the milestone it belongs to, then go to your notebook. You have finished this project already. For your open fixes you need Section 5.3 (filters), Section 7 (checks that can fail) and Section 8 (the log).

Cleaning looks like a list of small tricks. But every trick is a decision about what the data *means*, and every decision can be wrong. So this document always asks two questions: which mistake can happen here, and how would you notice it? All examples come from an invented tea shop, never from your dataset.

Part D has more exercises, some of them extra hard. All of them are optional: no milestone needs them.

| Marker | Meaning |
|---|---|
| ✏️ | Exercise on paper. *core* = the milestone builds on it (stop after 20 minutes and check the answer), *quick* = 5 minutes, *optional* = only in Part D |
| 💻 | Small simulation with invented data. Always optional (Part D) |
| 🔥 | Extra hard. Always optional (Part D), with one hidden hint |
| 🔒 | Part of a milestone. Only guiding steps, no answer anywhere: your notebook is the answer |
| 💡 | Side note |
| ➡️ | You have everything for this milestone. Go to your notebook |

---

# Part A — Map

## A1. What you need, per milestone

| Milestone | The question behind it | Concepts | Section |
|---|---|---|---|
| 1 Profile the mess | What is broken, and how much of it? | grain, key, quality dimensions, rules as counts | 1 |
| 2 Types and formats | What did the writer mean? | ambiguous numbers and dates, silent changes | 2 |
| 3 Duplicates | Copied, or bought twice? | equality after normalising, idempotence | 3 |
| 4 Missing values | What does the gap mean? | bias from dropping, four strategies | 4 |
| 5 Invalid records | Impossible, or only rare? | masking, robust rule, filters as classifiers | 5 |
| 6 Canonical names | Which names mean the same thing? | normal form, edit distance | 6 |
| 7 Validation | How do you prove it's clean? | "for all rows", checks that can fail | 7 |
| 8 Cleaning log | Where did every row go? | row accounting, overlaps, hidden state | 8 |

## A1b. Study path (what to do, in which order)

| Step | Read | ✏️ core | ✏️ quick | Then do |
|---|---|---|---|---|
| 1 | §1 | – | 1.1 | **Milestone 1** |
| 2 | §2 | – | 2.1 | **Milestone 2** |
| 3 | §3 | 3.1 | – | **Milestone 3** |
| 4 | §4 | 4.1 | 4.2 | **Milestone 4** |
| 5 | §5 | 5.1 | 5.2 | **Milestone 5** |
| 6 | §6 | 6.1 | – | **Milestone 6** |
| 7 | §7 | 7.1 | – | **Milestone 7** |
| 8 | §8 | 8.1 | – | **Milestone 8**, then Part C |

## A2. Prerequisite check (3 min)

1. ✏️ 40 of 1,000 rows are duplicates and 30 have no price. What is the smallest and the largest possible number of rows with at least one of the two problems?
2. ✏️ What is the opposite of the sentence "All prices are positive"?
3. ✏️ Name the three reasons why a value can be missing (MCAR, MAR, MNAR). If you can't, read [Section 3 of project 01](../01_titanic-exploratory-data-analysis/CONCEPTS.md) first.

## A3. Reading list (only if you want a second explanation)

| Topic | Source | Where |
|---|---|---|
| What a clean table looks like | Wickham 2014, "Tidy Data", *Journal of Statistical Software* 59(10) (free) | Sections 2 and 3 |
| Regular expressions | Python documentation, "Regular Expression HOWTO" (docs.python.org/3/howto/regex.html) | first half |
| Missing data | van Buuren, *Flexible Imputation of Missing Data* (free: stefvanbuuren.name/fimd) | Ch. 1.2–1.3 |
| Robust statistics | SciPy documentation of `scipy.stats.median_abs_deviation` | "Notes" |

---

# Part B — Concepts

**The example.** The invented tea shop *Nordlicht* exports its orders. The table has 1,000 rows. Here are eight of them, with almost everything that can go wrong:

| Row | Order | Date | Code | Product | Qty | Price | Customer |
|---|---|---|---|---|---|---|---|
| 1 | 1001 | 03.04.2026 | T10 | Green Tea 100g | 2 | 4,50 | 17 |
| 2 | 1001 | 03.04.2026 | T10 | Green Tea 100g | 2 | 4,50 | 17 |
| 3 | 1002 | 2026-04-03 | T10 | green tea 100g | 1 | 4.50 | |
| 4 | 1003 | 04/05/2026 | T22 | Assam black | 3 | 6,90 € | 23 |
| 5 | 1004 | 2026-05-06 | T22 | ASSAM BLACK | −3 | 6,90 | 23 |
| 6 | 1005 | 2026-05-06 | K01 | Tea pot | 1 | 0 | 17 |
| 7 | 1006 | 2026-05-07 | T10 | Green Tea 10g | 1 | 4,50 | |
| 8 | 1007 | 2026-05-08 | T31 | Mint 50g | 5000 | 3,20 | 40 |

Your project has the same structure: one row per product in an order.

---

## 1. What is one row, and what must be true about it?

*prepares **Milestone 1***

**The question.** "The data is messy" isn't a finding. You need a list of rules and, for each rule, the number of rows that break it.

### 1.1 The grain

First say in one sentence what a row is: *one product in one order*. This is called the **grain** of the table. Many mistakes come from forgetting it. The number of rows isn't the number of orders, and the mean of the price column isn't the average amount a customer pays.

### 1.2 Five kinds of quality

| Dimension | Question | Rule for the tea shop | Broken in row |
|---|---|---|---|
| Complete | Is something missing? | every line has a customer | 3, 7 |
| Unique | Is something there twice? | no two lines are identical | 2 |
| Valid | Is the value allowed? | quantity ≥ 1, price > 0 | 5, 6 |
| Consistent | Do the columns agree? | one code, one name | 3, 5, 7 |
| Correct | Is it true? | – | 8? |

The last one is special: **you can't check it inside the table.** Whether somebody really ordered 5,000 packs of mint, only the shop knows. You can only find values that *look* wrong.

### 1.3 Rules you can count

"Consistent" sounds vague, but you can turn it into a number. The code should **determine** the name: if two rows have the same code, they must have the same name.

$$\text{code}_i = \text{code}_j \Rightarrow \text{name}_i = \text{name}_j$$

In words: every code has exactly one name. Count the different names per code, and every number above 1 is a violation. For T10 you get three names: "Green Tea 100g", "green tea 100g" and "Green Tea 10g". Database people call this a **functional dependency**. Good candidates are often easy to guess: an order has one date and one customer, a customer has one country.

A complete report has one line per rule: the rule, the number of violations, the share of rows, and one example.

**In your project:** write the grain down first. Then collect rules for each of the five dimensions, *before* you look for violations. If you only write down what you happened to see, you'll miss what you didn't see.

**In BCI:** you do the same with every recording before you analyse it. The number of samples must be duration times sampling rate. Every class should have the planned number of trials. A channel whose variance is 0 is a loose cable.

**✏️ Exercise 1.1** · *Milestone 1 · quick* — Which of these pairs should have the "one … has exactly one …" property in an order table: (a) order → customer, (b) customer → order, (c) code → price, (d) order → date? For each "no", say in one sentence why.

> ➡️ **Checkpoint: you now have everything for Milestone 1.** Optional practice for later: 1.2 (Part D).

---

## 2. What did the writer mean?

*prepares **Milestone 2***

**The question.** A file contains only characters. "4,50" becomes a number because *you* decide how to read it. So which reading is the right one?

### 2.1 Numbers

| Text | A German reader | An American reader |
|---|---|---|
| 4,50 | 4.5 | 450, or an error |
| 1.234 | 1234 | 1.234 |
| 6,90 € | 6.9 | not a number |

A single value often can't tell you which convention was used, but the whole column can. "1.234" is ambiguous. If the same column also contains "12.5", the point can't be a thousands separator, because after it there would have to be three digits.

### 2.2 Dates

Is 04/05/2026 the 4th of May or the 5th of April? If the day is larger than 12, there is no doubt. Otherwise both readings give a valid date. How often does that happen? There are 12 · 12 = 144 dates with a day up to 12. In 12 of them (1/1, 2/2, …) both readings agree. That leaves 132 of 365 days: **36 % of all dates can be misread without any error message.**

So look for evidence. In an order list, the date must grow with the order number. Row 4 is order 1003, between an order from the 3rd of April and one from the 6th of May. Both readings fit here, so one row isn't enough. But over the whole list, the wrong reading would jump back and forth.

### 2.3 Silent changes

Some conversions change your data without a message. Three of them are common:

- **"Turn unreadable values into missing ones."** This is convenient, but it hides how much was unreadable. Count the missing values before and after. The difference is what your conversion couldn't read, and you should look at these texts.
- **IDs become decimals.** Classic pandas integer columns can't hold a gap. As soon as one customer number is missing, 17 turns into 17.0. If you later compare it as text, "17.0" isn't "17", and the join finds nothing. IDs are names (project 01, Section 1), so keep them as text or as a nullable integer.
- **Cents become crooked.** On a computer, 0.1 + 0.2 gives 0.30000000000000004. In the binary system, 0.1 has infinitely many digits, just like 1/3 in the decimal system, so it gets cut off. Therefore never test amounts for exact equality. Allow a small tolerance, or calculate in whole cents.

**In your project:** for every column you convert, write down how many values changed their *meaning* and how many became missing through your conversion. Both numbers belong in the log.

**In BCI:** some programs store EEG in volts, others in microvolts. It's the same number with a factor of one million between them. If a filter or a threshold suddenly flags everything or nothing, check the unit first.

**✏️ Exercise 2.1** · *Milestone 2 · quick* — Which readings are possible for (a) "12.05", (b) "1,250", (c) "07/08/26", (d) "0017"? For each one, name a piece of evidence in the rest of the table that could decide.

> ➡️ **Checkpoint: you now have everything for Milestone 2.** Optional practice for later: 2.2 and 2.3 (Part D).

---

## 3. Copied, or bought twice?

*prepares **Milestone 3***

**The question.** Rows 1 and 2 are identical. Did the export write the row twice, or did customer 17 put the same tea into the basket twice?

The table alone can't answer this. But it can give you clues:

- **Time:** two identical lines in the same second look like a copy.
- **Clustering:** if almost all duplicates come from one day, a file was probably loaded twice.
- **The shop's habit:** normally the shop writes "quantity 4" and not two lines with quantity 2. How often does the same product appear twice in one order, with *different* quantities? If never, then the shop merges lines, and identical ones are copies.

You decide, you write down why, and you mention the risk: if you're wrong, you delete real sales.

### 3.1 Almost equal

Row 3 differs from row 1 only in upper and lower case. To find such cases, define a function $N$ that brings every name into a **normal form**: lower case, no spaces at the edges, only single spaces inside. Then you call two names equal if their normal forms are equal:

$$a \sim b \quad\text{means}\quad N(a) = N(b)$$

This idea is stronger than it looks. Because "equal" is defined with a function, it's automatically consistent: if $a \sim b$ and $b \sim c$, then $a \sim c$. So the names fall apart into clean groups, and nobody belongs to two of them. (In Section 6 you'll meet a kind of similarity for which this isn't true.)

A good normal form is **idempotent**: applying it twice changes nothing more.

$$N(N(a)) = N(a)$$

That's a test you can run on your whole column. It finds real mistakes. Suppose you replace every *two* spaces by *one*. Then four spaces turn into two, and in the second round into one. Your result would depend on how often you run the cell.

### 3.2 The order matters

If you delete duplicates first and normalise afterwards, rows 1 and 3 still count as different names, and new duplicates appear after the normalising. So: normalise first, then look for duplicates.

You also need a rule for **which copy stays**. "The first one" depends on how the table was sorted. "The one with the fewest gaps, and if that's equal, the one with the smaller row number" gives the same result every time.

**🔒 Milestone 3 — your rule.** Write one sentence that starts with "Two rows are duplicates if …". Then: which clues speak for copies in your data? How many duplicates do you find before and after normalising? What would be lost if you're wrong?

**In BCI:** sometimes the same recording is stored twice under different names. If one copy lands in the training data and the other in the test data, the decoder only has to remember it. The result looks wonderful and means nothing.

**✏️ Exercise 3.1** · *Milestone 3 · core* — Five lines from one order: "Mint 50g" × 2, "mint 50g " × 2 (with a space at the end), "Mint  50g" × 2 (two spaces inside), "Mint 50g" × 1, "Mint 50g" × 2. How many duplicates do you find if (a) all columns must be exactly equal, (b) the names are lower-cased and trimmed at the edges, (c) the names are also collapsed to single spaces? (d) Which rows are left at the end, and which question remains open?

> ➡️ **Checkpoint: you now have everything for Milestone 3.** Optional practice for later: 3.2 and 🔥 3.3 (Part D).

---

## 4. What does the gap mean?

*prepares **Milestone 4***

**The question.** The customer number is missing in a quarter of the lines. The fastest solution is to delete them. What does that cost?

### 4.1 The price of deleting

Lines with a customer number are worth 40 € on average, lines without one only 24 €. Their share is $m = 0.25$. Over all lines, the mean is

$$\bar y = (1-m) \cdot \bar y_{\text{known}} + m \cdot \bar y_{\text{gap}}$$

so $0.75 \cdot 40 + 0.25 \cdot 24 = 36$ €. If you delete the gaps, you report 40 €. You are wrong by 4 €. Rearranging the formula shows where the error comes from:

$$\bar y_{\text{known}} - \bar y = m \cdot (\bar y_{\text{known}} - \bar y_{\text{gap}})$$

In words: **the error is the share of the gaps times the difference between the rows with and without a gap.** Deleting is harmless in two cases: if there are only very few gaps, or if the incomplete rows look like the complete ones. You can check the second one: compare both kinds of rows in the columns you *do* have.

Why are they different in the tea shop? Lines without a customer number are guests who ordered without an account. They buy less. The gap isn't an error. It has a meaning.

**Several columns.** If ten columns each have 5 % gaps in random places, then only $0.95^{10} = 0.60$ of the rows are complete. "Delete every row with a gap" then throws away 40 % of your data because of a 5 % problem. That's why the brief forbids one rule for the whole table.

### 4.2 Four strategies and what each one claims

| Strategy | You claim | Good for |
|---|---|---|
| Delete the row | "These rows are like the others." | few gaps, or rows that are useless without the value |
| Constant, such as "guest" | "I know what the gap means." | gaps with a meaning |
| Mean or median | "The missing value was ordinary." | rarely, and never for IDs |
| Leave it and add a yes/no column | "I don't know, but the gap itself is information." | almost always possible |

Be careful with a constant in an ID column. If you fill every gap with the number 0, then "customer 0" becomes the best customer of the shop, with hundreds of orders. Every analysis per customer is now wrong. Filling with the mean shrinks the spread, as you calculated in [project 01, Section 3.3](../01_titanic-exploratory-data-analysis/CONCEPTS.md).

**🔒 Milestone 4 — one decision per column.** For each column with gaps: the share, your guess about the reason, a comparison between rows with and without the gap, the strategy, and the sentence from the middle column of the table above. Do you believe this sentence?

**In BCI:** if one electrode is broken, you can estimate its signal from its neighbours. That's fine for a picture. But the estimated channel contains no new information, it's a mixture of the others. Some methods (such as CSP in project 11) even fail because of that.

**✏️ Exercise 4.1** · *Milestone 4 · core* — The price is missing in 20 % of the lines. Known lines have a mean of 30 €. From the paper invoices you learn that the missing ones have a mean of 55 €. (a) What is the true mean? (b) How large is the error if you delete the gaps, and what is it if you fill them with the mean of the known ones? (c) What does (b) tell you?

**✏️ Exercise 4.2** · *Milestone 4 · quick* — Five columns, each with 10 % gaps in random places. Which share of the rows is complete? What changes if the gaps always occur in the *same* rows?

> ➡️ **Checkpoint: you now have everything for Milestone 4.** Optional practice for later: 4.3 and 🔥 4.4 (Part D).

---

## 5. Impossible, or only rare?

*prepares **Milestone 5***

### 5.1 Two different judgements

- **Impossible:** a price of −3 €, an order from the year 2062. A rule decides, and you need no statistics.
- **Suspicious:** 5,000 packs of mint. That's allowed, but strange. Here you need a rule for "strange", and a look at the row.

Some rows only look impossible. A quantity of −3 is nonsense as a sale, but perfectly fine as a **return**: row 5 cancels row 4. If you delete the return and keep the purchase, the shop has sold three packs that it took back. So for negative quantities, first look for the partner row: same customer, same product, opposite quantity.

### 5.2 Why the popular rule fails

**The question.** Many tutorials say: flag everything that is more than 3 standard deviations away from the mean. Ten order lines have these quantities:

> 1, 1, 2, 2, 2, 3, 3, 4, 5, 5000

The last one is obviously strange. The mean is 502.3 and the standard deviation 1580.3, so

$$z = \frac{5000 - 502.3}{1580.3} = 2.85$$

Not flagged! The typo is so large that it moves the mean and blows up the standard deviation. It hides itself. This is called **masking**.

It gets worse. With $n$ values, the largest z-score that is possible *at all* is

$$z_{\text{max}} = \frac{n-1}{\sqrt n}$$

For $n = 10$ that's 2.85. So with ten rows the rule can never flag anything, no matter whether the typo is 5,000 or five billion. (You can derive this in Exercise 5.1.) The more extreme the value, the larger the ruler it's measured with.

**The solution** is a ruler that doesn't care about single values. Replace the mean by the median, and the standard deviation by the **MAD**, the median of the distances from the median:

$$\text{MAD} = \text{median}\lvert x_i - \text{median}(x)\rvert$$

For the ten quantities, the median is 2.5. The distances are 1.5, 1.5, 0.5, 0.5, 0.5, 0.5, 0.5, 1.5, 2.5 and 4997.5, and their median is 1. The robust z-score is

$$z_{\text{rob}} = 0.6745 \cdot \frac{x - \text{median}}{\text{MAD}}$$

The factor 0.6745 only makes the two rulers comparable: in a normal distribution, half of all values lie within 0.6745 standard deviations, so there the MAD is $0.6745\sigma$. For the typo you get 3,371 instead of 2.85. A common limit is 3.5.

![The same ten quantities twice. With mean and standard deviation, the fence lies at 5,243 and nothing is flagged. With median and MAD, it lies at 7.7 and the typo is flagged.](img/masking.svg)

💡 If more than half of the values are identical, the MAD is 0 and you can't divide by it. That happens with quantities, where 1 is so common. Then use quantiles or a rule from the business, such as "more than 100 packs needs a second look".

### 5.3 A filter is a classifier

**The question.** You want to remove test entries, and you remove every product whose name contains "test". What could go wrong?

A search pattern describes a **set of texts**. Everything in the set gets removed. So check which texts are really in it (here without looking at upper and lower case):

| Pattern | Describes | Hits in the shop |
|---|---|---|
| `test` | "test" anywhere, even inside a word | Test order, Stock test 3, La**test** Harvest Darjeeling, Con**test** Prize Tea |
| `^test` | names that *begin* with "test" | Test order |
| `\btest\b` | "test" as a separate word | Test order, Stock test 3 |

The first pattern deletes two real products. The computer doesn't complain, because it did exactly what you said. Like every classifier, a filter makes two kinds of errors:

- It **removes something good** (Latest Harvest Darjeeling). You lose real sales.
- It **keeps something bad** ("Tset order", with a typo). You keep nonsense.

You'll meet these two errors again in project 06 as false positives and false negatives. You can check the first kind completely: let the filter show you the *list of different names* it would remove, with the number of rows for each, sorted by size. Then read the list. A real test entry is rare, so a name with many rows should make you suspicious.

💡 When you combine patterns, the `|` ("or") separates everything to its left from everything to its right. So `^a|b` means "begins with a, *or* contains b anywhere", and not "begins with a or b". For that you need brackets: `^(a|b)`.

### 5.4 The exceptions table

Don't delete, **move**. Rows that break a rule go into a second table, with a column for the reason. This has three advantages: you can count them, you can bring them back if a rule was wrong, and someone who knows the shop can look at them.

**🔒 Milestone 5 — your rules.** Make a table: rule, number of rows, decision (correct, remove, exceptions table), reason. For each filter, look at the list from Section 5.3 before you apply it. And for every cancellation: does it have a partner?

**In BCI:** trials with more than 100 µV are usually thrown away, because they contain blinks or movements. That's a filter, too. Count for each class how many trials it removes. If people blink more during the left-hand trials, your filter has just changed the experiment.

**✏️ Exercise 5.1** · *Milestone 5 · core* — A column has $n$ values: $n-1$ zeros and one value $a \gt 0$. Calculate the mean, the standard deviation (with $n-1$) and the z-score of $a$. Show that $a$ disappears and that the result is $(n-1)/\sqrt n$. From which $n$ on can the 3-sigma rule flag a single extreme value at all?

**✏️ Exercise 5.2** · *Milestone 5 · quick* — You want to remove shipping costs, and your pattern is `post`. Think of two tea shop products that would disappear as well. Which list do you look at before you delete?

> ➡️ **Checkpoint: you now have everything for Milestone 5.** Optional practice for later: 5.3, 5.4 and 🔥 5.5 (Part D).

---

## 6. Which names mean the same thing?

*prepares **Milestone 6***

**The question.** The normal form from Section 3 repairs capital letters and spaces. But what about "Asam black" and "Assam black"?

### 6.1 The canonical name

All spellings of one product form a group. Every group needs one representative, the **canonical name**. A good choice is the most frequent spelling, because typos are rare. If your table has product codes, they give you the groups for free: take the most frequent name for each code. But first check the reverse: does one code sometimes hide two products?

### 6.2 Counting typos: the edit distance

The **edit distance** (Levenshtein distance) between two words is the smallest number of steps that turn one into the other. A step inserts, deletes or replaces one letter. "Asam" → "Assam" takes one step, so the distance is 1.

How do you find the *smallest* number? You can't try everything, but you can build the answer from shorter words. Let $D(i,j)$ be the distance between the first $i$ letters of one word and the first $j$ letters of the other. Look only at the last step. There are three possibilities:

1. The last letter of the first word was deleted. Cost: $A = D(i-1, j) + 1$.
2. The last letter of the second word was inserted. Cost: $B = D(i, j-1) + 1$.
3. The two last letters face each other. Cost: $C = D(i-1, j-1)$, plus 1 if they are different.

Take the cheapest one:

$$D(i,j) = \min(A, B, C)$$

In a table this is easy to do: $A$ looks at the field above, $B$ at the field on the left, $C$ at the field diagonally above. You fill the table row by row. The edges are clear: from nothing to $j$ letters takes $j$ insertions.

| | – | a | s | s | a | m |
|---|---|---|---|---|---|---|
| **–** | 0 | 1 | 2 | 3 | 4 | 5 |
| **a** | 1 | 0 | 1 | 2 | 3 | 4 |
| **s** | 2 | 1 | 0 | 1 | 2 | 3 |
| **a** | 3 | 2 | 1 | 1 | 1 | 2 |
| **m** | 4 | 3 | 2 | 2 | 2 | **1** |

The answer is in the lower right corner: 1. This way of solving a large problem with a table of small ones is called dynamic programming. You'll see it again when you work with sequences.

### 6.3 Similar isn't the same

To compare long and short names, people use a similarity: 1 minus the distance divided by the length of the longer name. Look at what it says about the tea shop:

| Name 1 | Name 2 | Steps | Similarity | Same product? |
|---|---|---|---|---|
| assam black | asam black | 1 | 91 % | yes |
| green tea 100g | green tea 10g | 1 | 93 % | **no** |
| assam black | black assam | 10 | 9 % | yes |

No limit can separate this. The pair with the highest similarity is a mistake, and the pair with the lowest one is correct. So a similarity gives you **candidates**, never decisions. Numbers and sizes in a name deserve special care: one digit makes a different product.

There is a second problem. "Similar" isn't consistent like the normal form was. $a$ can be similar to $b$ and $b$ to $c$, while $a$ and $c$ are clearly different: 10g, 100g, 1000g. If you merge everything that is connected by a chain, the whole shop ends up in one group.

**🔒 Milestone 6 — your canonical names.** Start with the normal form and count how many different names are left. Then use the code, if you have one. Only then look for similar names, and check the candidates by hand. In the log: how many names before, how many after, and three examples you decided *not* to merge.

**In BCI:** the same electrode is called "FP1", "Fp1" or "EEG Fp1-Ref", depending on the device. Before you combine two datasets, you need canonical channel names, otherwise you compare the forehead with the back of the head.

**✏️ Exercise 6.1** · *Milestone 6 · core* — Calculate the edit distance between "mint" and "minze" (the German word) with the table. Then name the steps. How similar are the two words, and would you merge them automatically?

> ➡️ **Checkpoint: you now have everything for Milestone 6.** Optional practice for later: 6.2, 6.3 and 🔥 6.4 (Part D).

---

## 7. A check that can fail

*prepares **Milestone 7***

**The question.** At the end you say "the data is clean". How would you notice if that were wrong?

### 7.1 What a schema contains

For each column: name, type, allowed range, "may it be empty?", "must it be unique?". Then the rules between columns, for example "one code, one name" or "a negative quantity only together with the label *return*".

Every rule is a sentence of the form "**for all rows** …". It's wrong as soon as **there is one row** that breaks it. So you don't have to prove anything for a thousand rows. You search for *one* counterexample. The check is passed if the number of counterexamples is 0.

### 7.2 Checks that can't fail

A smoke detector without a battery is always silent. Such checks exist in notebooks, too:

1. **It only prints.** A line that shows "duplicates: 12" doesn't stop anything. Nobody reads it in the tenth run. A check has to *break off* when the rule is violated.
2. **It asks for something that is always true.** "The number of negative prices is at least 0" is true for every table in the world.
3. **It's true because there is nothing to check.** The sentence "all unicorns are pink" is true, because no unicorn contradicts it. In the same way, "all prices are positive" is true for an *empty* table. If a wrong filter deletes every row, all your checks are happy. So always check as well that the number of rows is plausible.
4. **It tests the wrong object.** You clean one table and check another one, maybe the copy from an earlier cell.

### 7.3 Test the test

You check a smoke detector by pressing the button. Do the same here. For every rule, invent **one bad row**, add it to a copy of the clean table and see whether the alarm goes off:

| Bad row | Which rule must ring? |
|---|---|
| quantity −2 without the label *return* | allowed range |
| T10 with the name "Mint 50g" | one code, one name |
| a copy of the first row | uniqueness |
| no rows at all | plausible number of rows |

If a bad row passes, your check has a hole. This habit is the basic idea of software testing, and it takes ten minutes.

**🔒 Milestone 7 — your validation function.** Write the list of rules in words first. Then the function. Then the table of bad rows, one per rule. The proof isn't that the clean data passes. The proof is that every bad row fails.

**In BCI:** a decoder that runs live can't ask you anything. So its program checks at the start: is the sampling rate the same as in training? Are the channels in the same order? If two electrodes are swapped, no error appears. The predictions are simply wrong.

**✏️ Exercise 7.1** · *Milestone 7 · core* — Which of these checks can fail, and in which situation? (a) The notebook shows the number of missing prices. (b) It stops if a price is negative. (c) It stops if the number of returns is below 0. (d) It deletes all rows without a price and then stops if a price is missing. (e) It stops if a row of the *raw* table has no customer, after you've cleaned a copy. For each useless check, write a better one in words.

> ➡️ **Checkpoint: you now have everything for Milestone 7.** Optional practice for later: 7.2 and 7.3 (Part D).

---

## 8. Where did every row go?

*prepares **Milestone 8***

**The question.** You started with 1,000 rows and ended with 925. Can you account for every one of the 75?

### 8.1 Row accounting

A log is like the books of a shop: the numbers must work out.

| Step | Before | Out | After | Where to |
|---|---|---|---|---|
| Remove exact copies | 1,000 | 40 | 960 | deleted |
| Impossible value | 960 | 25 | 935 | exceptions |
| No price | 935 | 10 | 925 | deleted |

Two checks are possible. "After" in one line is "Before" in the next line. And in the end:

$$\text{raw} = \text{clean} + \text{exceptions} + \text{deleted}$$

Here $1000 = 925 + 25 + 50$. If this doesn't work out, there is a step you don't know about. It's the most useful single check of the whole project, because it also finds mistakes you didn't think of.

Some steps change values without removing rows, for example "name brought to normal form". For these, the log needs another number: how many rows were **affected**.

### 8.2 Why the numbers of the report don't add up

Your quality report said: 40 copies and 30 rows without a price. So why did the last step remove only 10? Because the groups **overlap**. Some rows without a price were already gone, as copies or as exceptions.

For two groups A and B, the size of both together is

$$\lvert A \cup B \rvert = \lvert A \rvert + \lvert B \rvert - \lvert A \cap B \rvert$$

If you simply add them, the rows in both groups are counted twice. This has a consequence: the numbers in the log **depend on the order of the steps**. That's fine, as long as you take the numbers from the run itself and never copy them from the quality report.

### 8.3 The hidden state of a notebook

In a notebook you can run cells in any order. A variable may still contain something from a cell that you've deleted an hour ago. Then your result is right on your screen and can't be repeated by anybody, including you tomorrow. Only one thing helps: restart and run everything from the raw file, and take all numbers for the log from this run.

### 8.4 Known limitations

A cleaning project always leaves questions open. An honest list isn't a weakness. It tells the reader where to be careful: "We can't tell whether 40 identical lines were copies or real double purchases. They are worth 312 €." A good limitation says what you don't know *and* how much depends on it.

**🔒 Milestone 8 — your log.** One line per step: problem, rule, rows before, out, after, reason, and the alternative you decided against. Does the equation from Section 8.1 work out? How much did total sales and the number of orders change from raw to clean? Which three things could you not decide?

**In BCI:** the methods section of a paper is a cleaning log. A sentence such as "We rejected 12 % of the trials (left 11 %, right 13 %)" answers exactly the questions from this section.

**✏️ Exercise 8.1** · *Milestone 8 · core* — A raw table has 1,000 rows, 40 of them are copies, 30 have no price, and 12 are both. (a) How many rows are left if you remove both groups? (b) Write the two log lines if you remove the copies first. (c) Write them if you remove the rows without a price first. (d) Which numbers are the same in both logs?

> ➡️ **Checkpoint: you now have everything for Milestone 8.** Do it, then Part C. Optional practice for later: 8.2 and 🔥 8.3 (Part D).

---

# Part C — Readiness self-test

Answer in your own words, without this document. There are no answers here: if you can't answer one, read the section again.

1. What is the grain of a table, and which mistake happens if you forget it? (§1)
2. Which quality dimension can't be checked inside the table? (§1)
3. Why can one third of all dates be misread without an error message? (§2)
4. What does "idempotent" mean, and which mistake does it reveal? (§3)
5. On which two things does the error depend when you delete rows with gaps? (§4)
6. Why can a very large typo hide from the 3-sigma rule? (§5)
7. How do you find out what your filter removes by mistake? (§5)
8. Why can't a similarity decide whether two names mean the same product? (§6)
9. Give three examples of a check that can never fail. (§7)
10. Why do the numbers in the log depend on the order of the steps? (§8)

---

# Part D — More practice (optional)

No milestone needs this part, and it doesn't count in the evaluation. It's for the days when you want to go deeper, or when you want to know whether you have really understood something.

- **When?** Best a few days after the milestone. Then you have to remember the idea instead of copying it from the page you have just read.
- **Which?** Pick what interests you. The number shows the section with the theory, the tag shows the milestone.
- **How long?** ✏️ on paper: 5 to 20 minutes. 💻 a small simulation with invented data: 20 to 40 minutes. 🔥 extra hard: it needs several ideas at once, so plan up to an hour.
- **Stuck?** Every 🔥 exercise has a hidden hint. All answers are in the last part of [CONCEPTS_answers.md](CONCEPTS_answers.md).

## Optional exercises

**✏️ Exercise 1.2** · *Milestone 1 · optional* — **Three ways to count one mistake.** The rule says "one code, one name". The table contains:

| Code | Names (rows) |
|---|---|
| T10 | Green Tea 100g (40), green tea 100g (5), Green Tea 10g (2) |
| T22 | Assam black (60) |
| K01 | Tea pot (10), Teapot (10) |
| T31 | Mint 50g (23) |

(a) How many *codes* break the rule? How many *rows* belong to these codes? How many rows would you have to change *at least*, so that the rule holds? (b) What does each of the three numbers tell a reader, and which one belongs in the quality report? (c) Look at the two rows "Green Tea 10g" again. Why could it be wrong to correct the name? Which column helps you to decide?

**✏️ Exercise 2.2** · *Milestone 2 · optional* — **How many dates do you need?** A file contains dates such as 03/04/2026, and nobody knows whether the day or the month comes first. (a) For how many of the 365 days are both readings possible? (b) Assume that the dates are independent and spread evenly over the year. With which probability do 5 dates still leave the question open? (c) A file with 1,000 orders contains no number above 12 in either position. How can that happen? How can you decide anyway?

**💻 Exercise 2.3** · *Milestone 2 · optional* — **Lost cents.** (a) Add 0.10 € a thousand times in a loop and compare the result with 100 €. (b) Of the 100 possible endings from .00 to .99, how many can a computer store exactly as a decimal number? Think before you test it: which fractions have finitely many binary digits? (c) A check stops the program if the lines of an order don't add up *exactly* to its total. What will happen, and how do you repair the check?

**✏️ Exercise 3.2** · *Milestone 3 · optional* — **Two good steps, one bad pair.** (a) Which of these steps are idempotent: lower case; remove the spaces at the edges; remove the last character; write "ID-" in front of the number; fill the gaps with the mean of the column? (b) An old system can only store 10 characters. So the shop uses this normal form: first remove the spaces at the edges, then cut after 10 characters. Apply it twice to "Green Tea 100g". What do you notice, although both steps are idempotent? (c) Repair it. (d) Why is it still a bad normal form?

**✏️ Exercise 4.3** · *Milestone 4 · optional* — **Which gap hurts most?** Three columns have gaps. Later, the shop finds the missing values on paper:

| Column | Share of gaps | Mean of the known values | Mean of the missing values |
|---|---|---|---|
| Order value | 2 % | 40 € | 240 € |
| Packs per order | 30 % | 5 | 4 |
| Delivery time | 10 % | 50 h | 90 h |

(a) How wrong is each mean if you simply delete the gaps? Compare the errors with the true means. (b) What do you think of the rule "below 5 % gaps, you can delete without looking"? (c) What could be the reason for the gaps in the order value? How could you have become suspicious *without* the paper?

**✏️ Exercise 5.3** · *Milestone 5 · optional* — **What does the pattern catch?** The shop has these products: Test order, Probe pack Earl Grey, Microprobe thermometer, Gift card, Giftbox Darjeeling, Ginger tea gift edition, Iced tea, Tea pot, Mint 50g, Latest Harvest 100 g. (a) Write down by hand what each pattern finds (upper and lower case don't matter):

- `^(test|probe)`
- `^test|probe`
- `tea$`
- `\bgift\b`
- `[0-9]+ ?g$`

(b) "Probe" is the German word for a sample. The shop wants to remove test orders and samples, and nothing else. Which pattern would you use, and what do you still have to do each time new data arrives? (c) "Mint 0.05 kg" should also count as a name with a weight. Describe in words what the last pattern has to allow.

**✏️ Exercise 5.4** · *Milestone 5 · optional* — **Returns without a partner.** Customer 23 bought and returned the same tea, in this order: +2, +3, −5, +4, −1, −6. (a) Which returns find a partner with the rule from Section 5.1? (b) Nobody can return more than they have bought so far. Turn this sentence into a rule that you can calculate, and use it here. (c) One return breaks your rule. Name three harmless reasons for it. (d) All six quantities add up to −3. What does that do to a list of the best-selling products?

**✏️ Exercise 6.2** · *Milestone 6 · optional* — **Words in another order.** (a) "assam black" and "black assam" have an edit distance of 10. Which additional step in the normal form makes them equal? (b) Is this step idempotent? (c) Find two *different* drinks or sweets that your step would merge by mistake. (d) How would you notice such a mistake in the table?

**✏️ Exercise 6.3** · *Milestone 6 · optional* — **Too many pairs.** A shop has 1,000 different names with 30 letters each. (a) How many pairs of names are there, and how many fields do you have to fill in the tables of Section 6.2 to compare them all? (b) Somebody suggests comparing only names with the same first letter. Assume 20 first letters with 50 names each. How many pairs are left? (c) Which typos do you miss now? Find a way to catch most of them without comparing everything.

**✏️ Exercise 7.2** · *Milestone 7 · optional* — **Everything passes, everything is wrong.** A validation function has four checks: no price is missing, all prices are above 0, all quantities are at least 1, and the table has between 900 and 1,000 rows. (a) Invent three tables that pass all four checks and are worthless anyway. (b) Write one additional check for each of them. (c) Which kind of error can *no* check inside the table find? What do you need for it?

**💻 Exercise 7.3** · *Milestone 7 · optional* — **Break it on purpose.** Invent a clean table with 500 order lines: 10 products, each with its own code, name and price, and quantities from 1 to 5. Write checks for it. Then write a function that damages one random cell in one of four ways: it empties the cell, makes the number negative, multiplies it by 100, or swaps it with the cell of another row in the same column. (a) Predict which kinds of damage your checks find. (b) Damage a fresh copy a few hundred times per kind and count. (c) Which damage do your checks never find, and why?

**✏️ Exercise 8.2** · *Milestone 8 · optional* — **Three problems at once.** Of 1,000 rows, 60 are copies, 50 have no price and 40 have no date. 15 are copies without a price, 10 are copies without a date, 8 have neither price nor date, and 3 have all three problems. (a) How many rows have at least one problem? Extend the formula from Section 8.2 to three groups. (b) How many have exactly one problem? (c) You remove first the copies, then the rows without a price, then those without a date. Write the three lines of the log.

## Extra hard

**🔥 Exercise 3.3** · *Milestone 3 · extra hard* — **Count the copies without seeing them.** In 60 orders of the tea shop, the same product appears in two lines. In 48 of these pairs, both lines have the same quantity, in 12 pairs they don't. Over all lines of the shop, 50 % have the quantity 1, 30 % the quantity 2 and 20 % the quantity 3. You can't see which pairs are technical copies. But you can estimate how *many* there are.

1. Suppose that a customer really puts the same product into the basket twice, and that both quantities are random with the shares above. How often are they equal?
2. A technical copy always has the same quantity. Use the 12 unequal pairs to estimate how many of the 48 equal pairs are real purchases.
3. Compare two simple decisions: "delete one line of all 48 pairs" and "keep all lines". How many lines are wrong each time?
4. Which assumption in question 1 is the weakest one? What happens to your estimate if real double purchases have equal quantities in 70 % of the cases?

<details>
<summary>Hint</summary>

The 12 unequal pairs are all real. They are the visible part of the real double purchases. Which share of them is visible?

</details>

**🔥 Exercise 4.4** · *Milestone 4 · extra hard* — **Two repairs, one number.** 100 customers bought a new tea: 30 have an account, 70 are guests. 12 of the account customers rated it (mean 4.5 stars), but only 7 of the guests (mean 3.5 stars).

1. What does the shop report if it averages all ratings? Why does this number not describe the customers?
2. *Repair 1:* fill every missing rating with the mean of its group. *Repair 2:* fill nothing, but let every rating count for several people: 30/12 = 2.5 for an account customer, 70/7 = 10 for a guest. Calculate the mean both ways.
3. Show that both repairs always give the same mean. What is different anyway?
4. Which assumption do both repairs share? Describe customers for whom both are wrong.
5. Now without any assumption: ratings go from 1 to 5 stars. Between which two numbers must the true mean lie?

<details>
<summary>Hint</summary>

For question 3, write down the sum of the ratings of one group after each repair. For question 5, all silent customers give 1 star once, and 5 stars once.

</details>

**🔥 Exercise 5.5** · *Milestone 5 · extra hard* — **Typos that protect each other.** In Exercise 5.1, one huge value hid itself. Now there are several.

1. A column has $n$ values: $n - k$ zeros and $k$ times the same value $a \gt 0$. Show that the z-score of $a$ (standard deviation with $n-1$) is

$$z = \sqrt{\frac{(n-k)(n-1)}{n k}}$$

2. The column has 20 values. Does the 3-sigma rule find one such typo? Does it find two?
3. Show: if at least 10 % of the values are such typos, the rule never finds a single one, not even with a million rows.
4. An old system writes 9999 for "quantity unknown". You see it in 12 % of the rows, all others have quantities from 1 to 5. What do the 3-sigma rule, the rule with median and MAD, and a list of the most frequent values tell you? From which share on does the median fail, too?

<details>
<summary>Hint</summary>

For question 3, write f = k/n for the share of the typos. What is left of the formula if n is very large?

</details>

**🔥 Exercise 6.4** · *Milestone 6 · extra hard* — **A proper distance, and still no groups.** $d(a,b)$ is the edit distance between two words.

1. Show that a detour is never shorter: $d(a,c) \le d(a,b) + d(b,c)$.
2. Show that $d(a,b)$ is at least the difference of the two lengths, and at most the length of the longer word.
3. Somebody merges all names with a distance of 1, and everything that is connected by a chain. What happens to tea, teas, team, seam, beam and bear?
4. A better rule: every group has a canonical name, and every member has a distance of at most 1 *from this name*. How far apart can two members be at most? What is the price of this rule?

<details>
<summary>Hint</summary>

A distance is the length of a list of steps. What do you get if you carry out two lists one after the other?

</details>

**🔥 Exercise 8.3** · *Milestones 1–8 · extra hard* — **A log with holes.** The tea shop *Südwind* cleaned its 5,000 rows like this:

| Step | Before | Out | After | Remark |
|---|---|---|---|---|
| 1 Delete exact copies | 5,000 | 120 | 4,880 | |
| 2 Normal form for names | 4,880 | 0 | 4,880 | 310 names changed |
| 3 Delete rows without a customer | 4,880 | 1,150 | 3,730 | can't be assigned |
| 4 Delete typos in the quantity (3 sigma) | 3,730 | 0 | 3,730 | there are none |
| 5 Delete names with "test" | 3,700 | 95 | 3,605 | test entries |
| 6 Check: number of negative prices ≥ 0 | 3,605 | 0 | 3,605 | passed |

*Conclusion: the average value of a line rose from 31 € to 38 €. So cleaning has improved the data.*

1. Find at least seven weaknesses. For each one, say how you would check it. (One of the six steps is fine.)
2. Suppose that the whole rise of 7 € comes from step 3. What was the average value of the deleted lines? What does this tell you about these customers?
3. Rewrite the conclusion so that it is true.

<details>
<summary>Hint</summary>

Sections 3.2, 4.1, 5.2, 5.3, 5.4, 7.2 and 8.1 each explain one weakness. For question 2, use the formula for the error in Section 4.1: "after step 3" plays the role of the known rows.

</details>
