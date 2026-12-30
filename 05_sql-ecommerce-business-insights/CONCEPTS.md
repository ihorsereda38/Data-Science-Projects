# 05 — Concepts: SQL on Several Tables

Companion to [the brief](05_sql-ecommerce-business-insights.md). Answers to the ✏️ exercises: [CONCEPTS_answers.md](CONCEPTS_answers.md).

## How to use this document

Read a section right before the milestone it belongs to, then go to your database. The study path in A1b shows the order.

SQL has few commands. Most mistakes don't come from forgotten syntax but from not knowing **what one row stands for** at each step. A wrong query usually doesn't crash. It returns a number that looks fine. So this document explains what happens to the rows, and it gives you a way to check each result. All examples come from an invented plant shop. The queries answer other questions than your milestones do, on purpose.

Part D has more exercises, some of them extra hard. All of them are optional: no milestone needs them.

| Marker | Meaning |
|---|---|
| ✏️ | Exercise on paper. *core* = the milestone builds on it (stop after 20 minutes and check the answer), *quick* = 5 minutes, *optional* = only in Part D |
| 💻 | Small simulation with invented data. Always optional (Part D) |
| 🔥 | Extra hard. Always optional (Part D), with one hidden hint |
| 🔒 | Part of a milestone. Only guiding steps, no answer anywhere: your queries are the answer |
| 💡 | Side note |
| ➡️ | You have everything for this milestone. Go to your database |

---

# Part A — Map

## A1. What you need, per milestone

| Milestone | The question behind it | Concepts | Section |
|---|---|---|---|
| 1 Schema | Why so many tables, and how do they fit together? | one fact in one place, keys, 1:n | 1 |
| 2 Aggregation | How do many rows become one number? | order of steps, WHERE/HAVING, NULL, averages | 2 |
| 3 Joins | What happens to the rows when tables meet? | matching pairs, inner/left, double counting | 3 |
| 4 Window functions | How does a row see its neighbours? | partition, order, LAG, ranks, CTE | 4 |
| 5 Cohorts | Do customers come back? | age instead of date, denominator, empty cells | 5 |
| 6 Pareto | How much do the best ones bring? | cumulated share, comparison with chance | 6 |
| 7 Optimisation | Why is this query slow? | full scan, B-tree, query plan | 7 |
| 8 Report | What does it mean for the shop? | splitting growth, definitions, evidence | 8 |

## A1b. Study path (what to do, in which order)

| Step | Read | ✏️ core | ✏️ quick | Then do |
|---|---|---|---|---|
| 1 | §1 | 1.1 | – | **Milestone 1** |
| 2 | §2 | 2.1 | 2.2 | **Milestone 2** |
| 3 | §3 | 3.1 | 3.2 | **Milestone 3** |
| 4 | §4 | 4.1 | 4.2 | **Milestone 4** |
| 5 | §5 | 5.1 | 5.2 | **Milestone 5** |
| 6 | §6 | 6.1 | – | **Milestone 6** |
| 7 | §7 | 7.1 | 7.2 | **Milestone 7** |
| 8 | §8 | – | 8.1 | **Milestone 8**, then Part C |

## A2. Prerequisite check (3 min)

1. ✏️ A table has 4 rows, another one has 7. How many different pairs of rows are there?
2. ✏️ A price rises by 50 % and then falls by 50 %. Where does it end?
3. ✏️ You search a name in a sorted list of 1,000 names by always opening it in the middle. How many steps do you need at most?

## A3. Reading list (only if you want a second explanation)

| Topic | Source | Where |
|---|---|---|
| Practise the basics in the browser | sqlbolt.com | lessons 1–12 |
| Window functions | SQLite documentation, "Window Functions" | sections 1–2 |
| Indexes, explained slowly | Winand, *Use The Index, Luke* (free: use-the-index-luke.com) | "Anatomy of an Index", "The Where Clause" |
| Reading a query plan | SQLite documentation, "EXPLAIN QUERY PLAN" | whole page |

---

# Part B — Concepts

**The example.** A small invented plant shop has four tables. Keep them open while you read; every result below comes from these rows.

**customers**

| id | name | city |
|---|---|---|
| 1 | Ada | Berlin |
| 2 | Ben | Hamburg |
| 3 | Cem | Berlin |
| 4 | Dora | *(empty)* |

**orders**

| id | customer_id | day | shipping |
|---|---|---|---|
| 101 | 1 | 2026-03-02 | 5 |
| 102 | 2 | 2026-03-05 | 5 |
| 103 | 1 | 2026-04-10 | 0 |
| 104 | 3 | 2026-04-11 | 5 |

**items**

| order_id | product | qty | price |
|---|---|---|---|
| 101 | Fern | 1 | 20 |
| 101 | Pot | 2 | 5 |
| 102 | Cactus | 1 | 8 |
| 103 | Fern | 2 | 20 |
| 103 | Soil | 1 | 6 |
| 103 | Pot | 1 | 5 |
| 104 | Soil | 3 | 6 |

**products**

| product | kind |
|---|---|
| Fern | plant |
| Cactus | plant |
| Pot | other |
| Soil | other |

---

## 1. Why several tables?

*prepares **Milestone 1***

**The question.** All of this would fit into one large table. Why is it spread over four?

### 1.1 One fact, one place

Imagine one large table with a row per bought product, and in every row also the customer's name and city. Ada would appear in five rows. If she moves to Munich, you have to change five rows. If you miss one, she lives in two cities, and no query can tell you which one is right.

So the rule is: **every fact is stored exactly once.** Ada's city is a fact about Ada, so it lives in the table with one row per customer. The day is a fact about an order. The quantity is a fact about one product within one order. Splitting tables like this is called **normalisation**.

It has a price: to answer a question, you must put the pieces back together. That's what joins do (Section 3).

### 1.2 What is one row?

This is the most important question in the whole project. The answer is called the **grain** of a table:

| Table | One row is … |
|---|---|
| customers | one person |
| orders | one purchase by one person |
| items | one product within one purchase |
| products | one product |

If you can't finish the sentence "one row is …", you can't trust any sum of that table.

### 1.3 Keys

A **primary key** is a column whose value belongs to exactly one row. `customers.id` is one. In `items`, no single column works: order 101 appears twice, and "Fern" appears twice. Only the *pair* (order, product) is unique. That's allowed: a key can consist of several columns.

A **foreign key** is a column that holds the key of another table. `orders.customer_id` says "look in `customers` for the row with this id".

You can test whether a column is a key. Count all rows, then count the *different* values. If both numbers are equal and nothing is empty, every value belongs to one row. Do this for each key you believe in. A column called "id" is only a promise.

### 1.4 One to many

One customer can have many orders, but each order has one customer. This is a **1:n** relationship, and the foreign key always sits on the "many" side. (Why? A customer row has only one field for an order number, but could need twenty.)

Products and orders are different: one order contains many products, and one product appears in many orders (**n:m**). A relational database can't store that directly. It needs a table in between, and that's what `items` is. Whenever you see a table with two foreign keys, it probably connects two others.

**🔒 Milestone 1 — your diagram.** For each table of your dataset, write "one row is …" next to it, before you draw any line. Then for each line: which side is "many"? Test the keys by counting, as described above. One warning from the brief: there's more than one customer number. Which one stands for a *person*, and what does the other one stand for? Counting tells you.

**In BCI:** recordings have the same structure: a person has several sessions, a session several runs, a run many trials, and each trial many samples. "One row is one trial" and "one row is one person" lead to completely different statistics ([project 02, Section 7.3](../02_descriptive-statistics-world-happiness/CONCEPTS.md)).

**✏️ Exercise 1.1** · *Milestone 1 · core* — The shop adds a table `parcels` with the columns order_id, parcel_no, weight and sent_day. Large orders are sent in several parcels, and the numbering starts with 1 for each order. (a) Finish the sentence "one row is …". (b) What is the primary key? (c) Which relationship do orders and parcels have, and where is the foreign key? (d) Somebody wants to add the customer's city to this table, "because we need it for the label". What do you answer?

> ➡️ **Checkpoint: you now have everything for Milestone 1.** Optional practice for later: 1.2 (Part D).

---

## 2. From many rows to one number

*prepares **Milestone 2***

### 2.1 You describe a table, not a procedure

In Python you say *how* to calculate something. In SQL you describe the table you want, and the database finds a way. But there's a fixed logical order in which a query is understood, and it isn't the order in which you write it:

| Step | Command | What happens to the rows |
|---|---|---|
| 1 | FROM, JOIN | rows are fetched and combined |
| 2 | WHERE | single rows are thrown out |
| 3 | GROUP BY | the rest is sorted into boxes |
| 4 | HAVING | whole boxes are thrown out |
| 5 | SELECT | the output columns are calculated |
| 6 | ORDER BY, LIMIT | the result is sorted and cut |

Many error messages become clear with this table. You can't use a sum in WHERE, for example, because at step 2 there are no boxes yet.

### 2.2 GROUP BY: boxes

"How many order lines does each order have?" Sort the seven rows of `items` into boxes, one per order. Then make **one number out of each box**.

```sql
SELECT order_id,
       COUNT(*) AS lines
FROM items
GROUP BY order_id;
```

The result has four rows: 2, 1, 3 and 1 lines. Please notice what has happened: before, one row was one product within an order. Now one row is one order. **GROUP BY changes the grain.** Single products no longer exist in this result.

That's why a column such as `product` doesn't belong into this SELECT: box 101 contains a fern *and* a pot, so which one should be shown? PostgreSQL refuses with an error. SQLite silently picks one of them. So in SQLite, this mistake is invisible: check that every selected column is either in GROUP BY or inside a function like SUM.

### 2.3 WHERE or HAVING?

Both filter. The difference is *when*:

- **WHERE** looks at single rows, before the boxes. "Only lines with a price above 5."
- **HAVING** looks at finished boxes. "Only orders with at least two lines."

Both in one query: "Which orders have at least two lines with a price above 5?"

```sql
SELECT order_id,
       COUNT(*) AS lines
FROM items
WHERE price > 5
GROUP BY order_id
HAVING COUNT(*) >= 2;
```

Go through it by hand. WHERE throws out both pots (their price is exactly 5), so five lines remain. Box 101 now has only one line, box 103 has two. HAVING keeps only 103. Without the WHERE, order 101 would also be in the result.

### 2.4 NULL means "unknown"

Dora's city is empty. How many customers are from Berlin? Two. How many are *not* from Berlin? The query `WHERE city <> 'Berlin'` says one (Ben). But two plus one isn't four. Where is Dora?

An empty field is called NULL, and it means "I don't know", not "nothing". Is an unknown city different from Berlin? The answer is again "I don't know". SQL has three answers: true, false and unknown. **WHERE only keeps rows whose answer is true.** So Dora falls out of both queries, without a message.

The same idea explains the rest:

| Expression | Result here | Why |
|---|---|---|
| `COUNT(*)` | 4 | counts rows |
| `COUNT(city)` | 3 | counts known values |
| `COUNT(DISTINCT city)` | 2 | counts different known values |
| `city = NULL` | never true | comparing with "unknown" is unknown |
| `city IS NULL` | true for Dora | this is the right question |

`AVG` also skips NULLs. So the average delivery time is the average of the *delivered* orders. If lost parcels have no delivery date, they make your average look better than it is.

### 2.5 The average of what?

**The question.** What is the average value of an order? The goods in `items` are worth 107 € in total. Three people calculate:

| Calculation | Result |
|---|---|
| average over the 7 lines | 15.29 € |
| total divided by 4 orders | 26.75 € |
| first an average per customer, then the average of those | 22.17 € |

All three are correct averages, but of different things. The first one is the average value of a *line*. The third one gives Ben, with one cactus, the same weight as Ada with two large orders. Only the second one answers the question:

$$\text{order value} = \frac{\text{total value}}{\text{orders}}$$

The rule behind it: an average is always "per something", and that something must be the row you average over. So before you write `AVG`, ask: what is one row at this moment?

**An average of averages** is only right if all groups have the same size. Otherwise small groups get too much weight. If you need the total average, go back to the sums.

💡 In SQLite, dates are just text. `strftime('%Y-%m', day)` gives the month, `strftime('%w', day)` the weekday (0 = Sunday). In PostgreSQL, use `date_trunc` and `extract`. Text dates only sort correctly if they start with the year.

**🔒 Milestone 2 — three decisions before the queries.** (1) What counts as revenue: with or without shipping, with or without cancelled orders? Write the definition as a comment above the query. (2) "Average order value by category": an order with a fern *and* a pot belongs to which category? Find a definition you can defend. (3) A check for each query: which total must come out if you add up all rows of the result?

**In BCI:** the "average accuracy" of a study has the same problem. The average over all trials gives people with many trials more weight. The average over people treats everybody equally. Papers don't always say which one they used.

**✏️ Exercise 2.1** · *Milestone 2 · core* — Do it on paper with the four tables. (a) How many rows does `SELECT product, SUM(qty) FROM items GROUP BY product` return, and which number belongs to the pot? (b) Add `HAVING SUM(qty) > 3`. What remains? (c) Now replace it by `WHERE qty > 3`. What remains, and why is it a different question? (d) `SELECT COUNT(*) FROM customers WHERE city <> 'Hamburg'`: which number comes out, and who is missing?

**✏️ Exercise 2.2** · *Milestone 2 · quick* — Shop A has 10 orders with an average of 50 €. Shop B has 990 orders with an average of 20 €. What is the average over both shops? What would you get as an "average of averages"?

> ➡️ **Checkpoint: you now have everything for Milestone 2.** Optional practice for later: 2.3 and 2.4 (Part D).

---

## 3. When two tables meet

*prepares **Milestone 3***

### 3.1 What a join does

**The question.** Who has ever bought a fern? The product is in `items`, the name in `customers`, and `orders` connects them.

Imagine a join as two steps. First, write down *all pairs* of rows: 4 orders and 7 lines give 28 pairs. Then keep only the pairs that fulfil the condition `items.order_id = orders.id`. Seven pairs remain. (The database doesn't really build all pairs. But the result is the same, so you can think of it like this.)

```sql
SELECT DISTINCT c.name
FROM customers AS c
JOIN orders AS o
  ON o.customer_id = c.id
JOIN items AS i
  ON i.order_id = o.id
WHERE i.product = 'Fern';
```

After the first join, one row is one order (with the name of its customer). After the second one, one row is one line. Ada has bought ferns in two orders, so she appears twice, and `DISTINCT` removes the copy.

Did you notice? **After a 1:n join, the result has the grain of the "many" side.** That's the source of the most expensive mistake in this project.

### 3.2 Double counting

**The question.** How much shipping did the customers pay? In `orders` you find 5 + 5 + 0 + 5 = 15 €.

Now somebody has already joined `orders` with `items`, because they need the products as well, and simply adds `SUM(o.shipping)`. The result is 20 €. What happened? Look at the joined rows:

| Order | Product | Shipping |
|---|---|---|
| 101 | Fern | 5 |
| 101 | Pot | 5 |
| 102 | Cactus | 5 |
| 103 | Fern | 0 |
| 103 | Soil | 0 |
| 103 | Pot | 0 |
| 104 | Soil | 5 |

Order 101 has two lines, so its shipping is counted twice. In general, each order is counted as often as it has lines. This is called **fan-out**. There's no error message, and 20 € looks as plausible as 15 €.

The rule: **a number may only be summed at the grain it belongs to.** Shipping belongs to the order, so sum it where one row is one order. If you need both numbers, first bring each table to one row per order (with GROUP BY), and join afterwards.

It gets worse with two "many" tables. If you join `items` *and* `parcels` to the orders, every line meets every parcel of the same order. Three lines and two parcels give six rows. Now both sums are wrong.

**Two checks that find it every time:**
1. Count the rows before and after each join. If the number grows, one row now means something else.
2. Calculate a total before the join and after it. If they differ, stop.

### 3.3 Who disappears?

An ordinary join (**inner join**) keeps only rows with a partner. Dora has never ordered anything, so she's gone after the first join. For "who bought a fern", that's fine. For "which share of our customers has ever ordered", it's a disaster: you'd get 100 %.

A **left join** keeps every row of the left table. If there's no partner, the fields of the right table are NULL:

| Name | Order |
|---|---|
| Ada | 101 |
| Ada | 103 |
| Ben | 102 |
| Cem | 104 |
| Dora | *(NULL)* |

So "who has never ordered?" becomes: left join, then keep the rows in which the order is NULL.

**The trap.** You want all customers with their orders since April, and you write `LEFT JOIN orders … WHERE o.day >= '2026-04-01'`. The result contains only Ada and Cem. Why? WHERE comes after the join. For Dora, the day is NULL, the comparison is "unknown", and she's thrown out. For Ben, a partner existed, but it's from March. The WHERE has turned your left join into an inner join. If the condition belongs to the *partner*, write it into ON: then Ben and Dora stay, with an empty order.

**🔒 Milestone 3 — plan the path first.** For each query with three or more tables: draw the path through your diagram. Write under each arrow "one row is …" *after* this join, and how many rows you expect. Which total from Milestone 2 must appear again if you add up the result? If you use inner joins: whom do you lose, and does it matter for your question?

**In BCI:** you'll join a table of trials with a table of bad channels. If a trial has three bad channels and you do it carelessly, the trial appears three times in your training data. It may then also appear in training *and* test data.

**✏️ Exercise 3.1** · *Milestone 3 · core* — Order 103 has three lines (worth 51 € in total) and was sent in two parcels of 2 kg and 3 kg. Somebody joins orders, items and parcels. (a) How many rows does order 103 have now? (b) Which goods value and which weight does this person get for the order? (c) Describe in words how to do it right.

**✏️ Exercise 3.2** · *Milestone 3 · quick* — "For every product, the number of times it was ordered, including products nobody ever bought." Which join do you need, which table is on the left, and why must you write `COUNT(i.order_id)` and not `COUNT(*)`?

> ➡️ **Checkpoint: you now have everything for Milestone 3.** Optional practice for later: 3.3 and 🔥 3.4 (Part D).

---

## 4. Rows that see their neighbours

*prepares **Milestone 4***

**The question.** The shop writes down each movement in its storage room: +10 pots delivered, −2 pots sold. How many pots were there *after each movement*?

GROUP BY can't answer that. It gives one number per box, and the rows are gone. But here every row needs its own number, and this number depends on the rows before it.

### 4.1 The idea of a window

A **window function** calculates something for every row by looking at a set of related rows, its window. It adds a column. **The number of rows stays the same.**

```sql
SELECT day, product, change,
       SUM(change) OVER (
         PARTITION BY product
         ORDER BY day
       ) AS in_stock
FROM stock;
```

| Day | Product | Change | In stock |
|---|---|---|---|
| 03-01 | Pot | +10 | 10 |
| 03-02 | Pot | −2 | 8 |
| 03-20 | Pot | +6 | 14 |
| 04-10 | Pot | −1 | 13 |
| 03-01 | Fern | +4 | 4 |
| 03-02 | Fern | −1 | 3 |
| 04-10 | Fern | −2 | 1 |

Read the part after OVER like this:

- **PARTITION BY product:** only look at rows with the same product. These are the same boxes as in GROUP BY, but the rows stay in them. For the fern, the sum starts again at zero.
- **ORDER BY day:** look at them in this order, and only *up to the current row*. This makes the sum a **running total**.

Leave out the ORDER BY, and the window is the whole box: every pot row shows 13. That's useful, too: divide a row by it, and you get the row's share of the total.

**A trap:** if two rows have the same day, SQL treats them as equal, and both get the total after *both* movements. If you need one step per row, add a second column that decides the order.

### 4.2 Looking back: LAG

The shop's water meter shows 100 in January, 160 in February, 210 in March and 310 in May. How much water was used? You need the previous reading in the same row. That's `LAG(reading) OVER (ORDER BY month)`:

| Month | Reading | Previous | Used |
|---|---|---|---|
| 2026-01 | 100 | *(NULL)* | *(NULL)* |
| 2026-02 | 160 | 100 | 60 |
| 2026-03 | 210 | 160 | 50 |
| 2026-05 | 310 | 210 | 100 |

Look at the last row. Did they use twice as much water in May? No. April is missing, so 100 belongs to two months. **LAG knows rows, not months.** Before you compare neighbours, check that there are no gaps.

### 4.3 Growth in percent

The shop had 50 orders more than last month. Is that a lot? With 100 orders before, it's huge. With 10,000 before, nobody notices. So compare the change with the value it started from:

$$\text{growth} = \frac{\text{now} - \text{before}}{\text{before}}$$

The base is always the *earlier* value. That has two consequences. First, percentages can't be added: +50 % and then −50 % is $1.5 \cdot 0.5 = 0.75$, so a loss of 25 %. If you want the total growth, multiply the factors. Second, a small base makes huge percentages: from 2 orders to 10 is +400 %, but it's only 8 orders. So always show the absolute number next to the percentage.

### 4.4 Ranks and ties

Sold pieces: soil 4, pot 3, fern 3, cactus 1. What is the rank of the fern?

| Product | Sold | ROW_NUMBER | RANK | DENSE_RANK |
|---|---|---|---|---|
| Soil | 4 | 1 | 1 | 1 |
| Pot | 3 | 2 | 2 | 2 |
| Fern | 3 | 3 | 2 | 2 |
| Cactus | 1 | 4 | 4 | 3 |

- **ROW_NUMBER** counts through. In a tie, *anybody* can come first, and tomorrow it may be somebody else. Use it when you need exactly one row per box, and add a column that breaks the tie.
- **RANK** is like in sport: two second places, then a fourth one.
- **DENSE_RANK** has no gaps. It answers "how many different values are at least as good as this one?"

### 4.5 One step after the other: CTEs

"Show the last movement of each product." You'd like to number the movements per product, newest first, and keep only number 1. But a window function isn't allowed in WHERE. Look at the table in Section 2.1: windows are calculated in the SELECT step, and WHERE has long been finished by then.

So you need two steps. First calculate, then filter. A **CTE** (common table expression) gives the first step a name:

```sql
WITH numbered AS (
  SELECT product, day, change,
         ROW_NUMBER() OVER (
           PARTITION BY product
           ORDER BY day DESC
         ) AS nr
  FROM stock
)
SELECT product, day, change
FROM numbered
WHERE nr = 1;
```

Read it from top to bottom, like paragraphs. Give each step a name that says what one row is. You can also run each step alone and look at its result. That's the best way to find errors in long queries.

**🔒 Milestone 4 — three questions, three windows.** For each of the three tasks, write down first: what is one row *before* the window function? (For a running total per month, it can't be an order any more.) What is the partition, if there is one? What is the order, and can there be ties? Then check: are all months there? And are the first and the last month complete?

**In BCI:** "time since the last stimulus" is a LAG. "Is this the 5th or the 50th trial of the run?" is a ROW_NUMBER with a partition. People get tired during a run, so this number is often a useful feature.

**✏️ Exercise 4.1** · *Milestone 4 · core* — Visitors of the shop: Mon 10, Tue 15, Wed 15, Thu 6. Fill in by hand, ordered by day: (a) the running total, (b) LAG and the difference to the day before, (c) the growth in percent, (d) ROW_NUMBER, RANK and DENSE_RANK by visitors, most visitors first. In which of these columns is the result not unique?

**✏️ Exercise 4.2** · *Milestone 4 · quick* — Revenue grows by 20 %, then by 5 %, then it falls by 5 %. What is the total growth? Why isn't it exactly 20 %?

> ➡️ **Checkpoint: you now have everything for Milestone 4.** Optional practice for later: 4.3, 4.4 and 🔥 4.5 (Part D).

---

## 5. Do customers come back?

*prepares **Milestone 5***

**The question.** The plant shop has 70 customers, and 9 of them have bought more than once. Is that bad?

### 5.1 Why one number lies

You can't say yet. Look at when these people started:

| Started in | Customers | Came back so far |
|---|---|---|
| January | 10 | 4 |
| February | 20 | 5 |
| March | 40 | 0 |

It's the end of March. The 40 newest customers have had no time to come back! The total rate is $9/70 = 13$ %, but among the January customers it's 40 %. If the shop grows faster, the total rate *falls*, although nobody behaves differently. The number mixes two things: how loyal people are, and how long you've been able to watch them.

### 5.2 Compare people of the same age

The solution is a change of the time axis. Don't ask "what happened in March?" but "what happened *one month after* a customer's first purchase?" Two terms:

- The **cohort** of a customer is the month of the first purchase. It never changes.
- The **age** is the number of months since then.

| Cohort | Size | Age 0 | Age 1 | Age 2 |
|---|---|---|---|---|
| January | 10 | 10 | 3 | 2 |
| February | 20 | 20 | 5 | – |
| March | 40 | 40 | – | – |

Divide each row by its size:

| Cohort | Age 0 | Age 1 | Age 2 |
|---|---|---|---|
| January | 100 % | 30 % | 20 % |
| February | 100 % | 25 % | – |
| March | 100 % | – | – |

Now you can read it in two directions. **Along a row:** how fast do these people disappear? **Down a column:** are newer customers more or less loyal than older ones *at the same age*? Here 30 % and 25 %. With 10 and 20 people that's no real difference: a rate from 10 people is very uncertain ([project 01, Section 4.2](../01_titanic-exploratory-data-analysis/CONCEPTS.md)).

### 5.3 Four decisions that change the table

1. **The denominator is the whole cohort,** including everybody who never came back. If you start from the people who *did* come back, everything looks wonderful. This happens silently if you use an inner join at the wrong place (Section 3.3).
2. **An empty cell isn't a zero.** February at age 2 would be April, and April hasn't happened yet. "Nobody came back" and "we can't know yet" are different statements. The table is a triangle for this reason. The same goes for the last month of your data: if it isn't complete, its cells are too small.
3. **Count people, not orders.** A person with three orders in one month came back once.
4. **What is "one month later"?** Somebody who buys on 31 January and on 1 February has age 1 after one day. That's the usual calendar definition. It's fine, but write it down.

💡 Cells along a row can also *rise*. The table asks "active in this month?", so somebody can skip month 1 and come back in month 2.

**🔒 Milestone 5 — build it backwards.** The last table has one row per cohort and age. Write "one row is …" for each step between the raw orders and this table *before* you write any SQL. Which step finds the first purchase? Which step makes a person count only once per month? Where does the size of the cohort come from, and how do people with a single purchase stay in it? Then check: the ages 0 must add up to a number you already know. Which one? And think about how you calculate an age across the end of a year.

**In BCI:** a paper reports: "Accuracy rose from 65 % in session 1 to 80 % in session 10." If ten people started and only four were left in session 10, maybe nobody has learned anything. The six with bad results may simply have quit. Compare the same four people in both sessions, just like the rows of a cohort table.

**✏️ Exercise 5.1** · *Milestone 5 · core* — Six customers and their purchase months (data ends in April): Kim: Jan, Feb. Lou: Jan. Max: Jan, Mar, Mar. Noa: Feb, Mar, Apr. Oda: Feb. Pia: Mar, Apr. Build the cohort table with the sizes, the ages 0 to 3 and the percentages. Mark the cells that are empty because the data ends.

**✏️ Exercise 5.2** · *Milestone 5 · quick* — Somebody averages each column over all cohorts and finds: age 6 has a *higher* rate than age 3. Give two reasons how that can happen without anybody becoming more loyal.

> ➡️ **Checkpoint: you now have everything for Milestone 5.** Optional practice for later: 5.3, 5.4 and 🔥 5.5 (Part D).

---

## 6. How much do the best ones bring?

*prepares **Milestone 6***

**The question.** People like to say "20 % of the customers bring 80 % of the sales". Is it true for your shop, and would it mean anything?

### 6.1 The curve behind the sentence

Sort all customers from the best to the worst and add up their sales step by step. That's a running total again (Section 4.1). Divide it by the total, and you have the **cumulated share**. For ten customers with 400, 200, 100, 80, 60, 50, 40, 30, 25 and 15 €:

![Cumulated share of sales for ten customers. The best 10 percent bring 40 percent, the best 20 percent bring 60 percent. A dashed diagonal shows the case in which everybody spends the same.](img/pareto.svg)

The best 10 % (one customer) bring 40 %, the best 20 % bring 60 %. The dashed line is the case in which everybody spends the same. The further the curve is above it, the more the sales depend on a few people.

"80/20" is just one possible point on such a curve. It isn't a law of nature. Report the point you find, and don't try to reach 80.

### 6.2 Compared with what?

Even without any special customers, the best 10 % always bring more than 10 %. After all, you've picked them *because* they are at the top.

How much more? I simulated 1,000 customers who are all alike. Only chance decides how often each of them buys, once on average. The best 10 % of the buyers still bring **21 %** of the sales. In a second simulation, everybody buys exactly once, but the products have very different prices. Now the best 10 % bring **31 %**, and there isn't a single loyal customer among them.

So a high share alone doesn't tell you *why* these customers are at the top. Loyal customers and people who bought one expensive thing need completely different advice.

### 6.3 Small print

- **10 % of whom?** Of all customers in the table, or of those who have bought something? Write it down.
- **Ties at the border.** If customer number 100 and number 101 have spent exactly the same, who is in? ROW_NUMBER decides by chance, RANK takes both or none.
- **Rounding.** 10 % of 37 customers are 3.7 people. Decide, and mention it. `NTILE(10)` makes ten groups of almost the same size and gives the additional ones to the first groups.

**🔒 Milestone 6 — more than one number.** What does one row have to be before you sort? Which share does your top 10 % have? How far is that from the "everybody is alike" case? Then the most important question: *why* are these customers at the top? Think of a second column next to the money that can tell loyal customers and single expensive purchases apart.

**In BCI:** you'll see the same curve in project 11 and in B04. There you ask how many components contain 80 % of the variance of 64 electrodes. The warning is also the same: a component can have a large share because of eye blinks.

**✏️ Exercise 6.1** · *Milestone 6 · core* — Five customers spent 300, 120, 90, 60 and 30 €. (a) Calculate the cumulated shares. (b) Does the 80/20 rule hold? (c) The best customer is a company that furnished its office once. What does this change in the sentence "we should take special care of our best customers"?

> ➡️ **Checkpoint: you now have everything for Milestone 6.** Optional practice for later: 6.2 (Part D).

---

## 7. Why is this query slow?

*prepares **Milestone 7***

**The question.** The same question can take 20 seconds or 0.02 seconds. What does the database do in the meantime?

### 7.1 Reading everything, or looking it up

You want order number 347. Without help, the database reads *every* row and compares. This is a **full scan**: with a million orders, it does a million comparisons. The time grows in proportion to the table.

You wouldn't search a word in a dictionary like that. You use the fact that it's sorted. An **index** is a sorted copy of one column, and next to each value it says where the row is.

How fast is a sorted search? If you always open the middle, each step halves the rest. After $h$ steps, $n/2^h$ entries are left. You're done when one is left:

$$\frac{n}{2^h} = 1 \quad\Rightarrow\quad h = \log_2 n$$

For a million entries that's 20 steps instead of a million. Databases do it even better. The slow part isn't comparing but fetching a page from the disk, and one page has room for hundreds of values. So each step doesn't split the rest into 2 parts but into about 200:

$$h = \log_{200} n$$

For a million, that gives 2.6, so **three steps**. For a billion it's four. This structure is called a **B-tree**.

![A small B-tree with three levels. The search for order 347 goes from the top node through one node in the middle to one leaf.](img/index.svg)

### 7.2 When an index doesn't help

An index isn't free: it needs space, and every new row must also be sorted into it. And it only helps if you want *few* rows. Jumping to a row costs one page. If you want half of the table, it's cheaper to read everything once than to jump back and forth (Exercise 7.1 shows where the border is).

A sum over all orders needs all orders. There's nothing to look up, so an index can't save you the reading.

### 7.3 Joins need indexes most of all

For each of 100,000 orders, the database has to find the matching lines. Without help, it would have to read all 100,000 lines each time: ten billion comparisons. With an index on `items.order_id`, it needs about three steps per order. So **foreign keys** are the first candidates for an index. A primary key usually has one already.

(In practice, the database helps itself: it may build a temporary index or a hash table. But then it does this work again for every query.)

### 7.4 Don't hide the column

An index on `day` is sorted by day. Compare two ways to ask for the year 2024:

| Condition | What the database does |
|---|---|
| `strftime('%Y', day) = '2024'` | SCAN: reads everything |
| `day >= '2024-01-01' AND day < '2025-01-01'` | SEARCH: uses the index |

Both give the same rows. But in the first line, the database would have to calculate the function for *every* day before it can compare. It's like a phone book: sorted by name, it helps you to find "Miller". It doesn't help you to find "all names with six letters". So leave the column alone on its side of the comparison.

Another brake is a subquery that depends on the outer row ("for each customer, look for …"). Without an index, it runs a full scan per customer. Often a GROUP BY followed by a join does the same work once.

### 7.5 Asking the database

You don't have to guess. Write `EXPLAIN QUERY PLAN` in front of a query (SQLite), and it shows you the plan instead of the result:

- **SCAN items:** reads the whole table.
- **SEARCH items USING INDEX …:** jumps to the rows.
- **USE TEMP B-TREE FOR GROUP BY:** has to sort first.

In PostgreSQL, `EXPLAIN ANALYZE` also runs the query and shows real times ("Seq Scan", "Index Scan").

**Measure fairly.** The second run of the *same* query is usually faster, because the data is still in memory. So "before: 2.1 s, after: 0.4 s" may only show the memory. Run each version several times and compare the medians. And before you're happy: does the new version return exactly the same result?

**🔒 Milestone 7 — an experiment, not a trick.** For each of the two queries: (1) time and plan before, (2) a hypothesis: which line of the plan costs the most, and why? (3) one change at a time, (4) time and plan after, (5) proof that the result is the same. A change that doesn't help is also a result. Say why.

**In BCI:** a decoder must answer within some milliseconds, again and again. The question "does my calculation grow with $n$, with $n^2$ or with $\log n$?" decides whether it can run online at all.

**✏️ Exercise 7.1** · *Milestone 7 · core* — A table has 2 million rows, and 100 rows fit on one page. (a) How many pages does a full scan read? (b) One lookup through the index reads 3 pages. How many times faster is it for a single row? (c) Now you want 1 % of the rows, and they're spread randomly over the table. Each one needs at least its own page. How many pages is that? Compare it with (a).

**✏️ Exercise 7.2** · *Milestone 7 · quick* — There's an index on `day`. Which conditions can use it? (a) `day = '2026-03-02'` (b) `substr(day, 1, 7) = '2026-03'` (c) `day BETWEEN '2026-03-01' AND '2026-03-31'` (d) `day LIKE '%-03-%'`

> ➡️ **Checkpoint: you now have everything for Milestone 7.** Optional practice for later: 7.3 and 🔥 7.4 (Part D).

---

## 8. From numbers to an answer

*prepares **Milestone 8***

**The question.** The owner of the plant shop asks: "Are we growing?" You answer with a table of 24 months. Is that an answer?

### 8.1 Take the growth apart

"Revenue grew by 20 %" is a fact, not an explanation. But revenue is a product of simple parts:

$$\text{revenue} = \text{orders} \cdot \frac{\text{revenue}}{\text{orders}}$$

The second factor is the average order value. You can split it again: lines per order times value per line. The growth factors also multiply. Suppose the plant shop found this:

| Part | Factor |
|---|---|
| Orders | 1.20 |
| Lines per order | 1.05 |
| Value per line | 0.95 |
| Revenue | 1.197 |

Now you can say something useful: *the whole growth comes from more orders. A single order is worth as much as before.* The owner can do something with that. Were these new customers or old ones? Section 5 answers it.

### 8.2 Every number has a definition

"Revenue" may include shipping or not, may contain cancelled orders or not, may belong to the day of the order or of the payment. Two people with different definitions will argue about who is right, and both are. Write the definition into a footnote, once.

### 8.3 What a shop's data can't tell you

- **Why?** "Customers from the north buy more" is a description. Maybe the shop advertised there.
- **Who didn't buy?** People who left the page without ordering aren't in the table.
- **What if?** "If we gave the best customers a discount, they would buy more" needs an experiment (project 32).

A good recommendation says three things: what you suggest, which result it's based on, and which observation would change your mind.

**🔒 Milestone 8 — one page.** Start with the answer to each of the three questions, in one sentence. Then the number, then the query it comes from. Give the reader the comparison: more than when? Than whom? For the growth question: which months can you compare fairly, if some are incomplete? Finish with what the data can't say.

**In BCI:** the results section of a paper follows the same rules: the claim, the number, the comparison, and a definition of every measure. If you keep a table "claim → query" now, you'll keep a table "claim → script" for your first paper.

**✏️ Exercise 8.1** · *Milestone 8 · quick* — Last year: 500 orders, 25 € each. This year: 450 orders, 30 € each. (a) How much did the revenue grow? (b) Which part drives it? (c) A colleague writes: "Our customers love our new expensive plants." What else could explain the numbers?

> ➡️ **Checkpoint: you now have everything for Milestone 8.** Do it, then Part C. Optional practice for later: 8.2 and 🔥 8.3 (Part D).

---

# Part C — Readiness self-test

Answer in your own words, without this document. There are no answers here: if you can't answer one, read the section again.

1. What does "one row is …" mean, and which commands change it? (§1–3)
2. How do you test whether a column is really a key? (§1)
3. Why can't you write a sum into WHERE? (§2)
4. A customer without a city is neither "in Berlin" nor "not in Berlin". Why? (§2)
5. When is an average of averages wrong? (§2)
6. Why does a sum become too large after a join, and how do you notice it? (§3)
7. What is the difference between PARTITION BY and GROUP BY? (§4)
8. Why does the total share of returning customers fall when a shop grows quickly? (§5)
9. The best 10 % of the customers bring 30 % of the sales. Why isn't that proof of loyal customers? (§6)
10. Why does an index make one search a hundred times faster and another one not at all? (§7)

---

# Part D — More practice (optional)

No milestone needs this part, and it doesn't count in the evaluation. It's for the days when you want to go deeper, or when you want to know whether you have really understood something.

- **When?** Best a few days after the milestone. Then you have to remember the idea instead of copying it from the page you have just read.
- **Which?** Pick what interests you. The number shows the section with the theory, the tag shows the milestone.
- **How long?** ✏️ on paper: 5 to 20 minutes. 💻 a small simulation with invented data: 20 to 40 minutes. 🔥 extra hard: it needs several ideas at once, so plan up to an hour.
- **Stuck?** Every 🔥 exercise has a hidden hint. All answers are in the last part of [CONCEPTS_answers.md](CONCEPTS_answers.md).

## Optional exercises

You can test many of these exercises yourself. Copy this into an empty SQLite database, and you have the tables of the plant shop:

```sql
CREATE TABLE customers (id, name, city);
INSERT INTO customers VALUES
  (1, 'Ada', 'Berlin'), (2, 'Ben', 'Hamburg'),
  (3, 'Cem', 'Berlin'), (4, 'Dora', NULL);
CREATE TABLE orders (id, customer_id, day, shipping);
INSERT INTO orders VALUES
  (101, 1, '2026-03-02', 5), (102, 2, '2026-03-05', 5),
  (103, 1, '2026-04-10', 0), (104, 3, '2026-04-11', 5);
CREATE TABLE items (order_id, product, qty, price);
INSERT INTO items VALUES
  (101, 'Fern', 1, 20), (101, 'Pot', 2, 5),
  (102, 'Cactus', 1, 8), (103, 'Fern', 2, 20),
  (103, 'Soil', 1, 6), (103, 'Pot', 1, 5),
  (104, 'Soil', 3, 6);
```

**✏️ Exercise 1.2** · *Milestone 1 · optional* — **Keys on probation.** Take the seven rows of `items`. (a) There are six pairs of columns. Test each pair with the counting trick from Section 1.3. Which pairs are different in every row? (b) Only one of them is really a key. Invent orders that could come in tomorrow and that break the others. (c) So what can the counting test prove, and what can't it? (d) A customer orders one fern at the normal price and a second one at half price, in the same order. What does the key (order, product) say to that? How would you change the table?

**✏️ Exercise 2.3** · *Milestone 2 · optional* — **Everybody except the unknown.** (a) How many customers does `WHERE city = 'Berlin' OR city <> 'Berlin'` return? Why not all four? (b) `WHERE id IN (2, NULL)` returns Ben. What does `WHERE id NOT IN (2, NULL)` return? Write it as "id is not 2 AND id is not NULL" and think with the three answers true, false and unknown. (c) Somebody looks for customers without an order: `WHERE id NOT IN (SELECT customer_id FROM orders)`. This works, until a guest without a customer number places an order. What happens then, and why is that dangerous? (d) Name two ways to ask the question safely.

**✏️ Exercise 2.4** · *Milestone 2 · optional* — **The busiest weekday.** A shop counts its orders per weekday, from Monday, 2 March, to Tuesday, 31 March 2026. (a) Suppose it gets exactly 10 orders every single day. Which numbers does the query show, and which weekdays seem to be the best? (b) What would be a fair number? (c) The shop was closed on two Sundays. You want to divide by the number of different days in `orders`. What goes wrong? Where can you get the right denominator? (d) How large can the mistake in (a) be if you have two years of data?

**✏️ Exercise 3.3** · *Milestone 3 · optional* — **Bought together.** Which products are often in the same order? You join `items` with *itself*: every line meets every line of the same order. (a) How many rows do you get? Find a formula for orders with $n_1, n_2, \dots$ lines. (b) Which of these rows are useless? How many remain with the additional condition `a.product <> b.product`, and how many with `a.product < b.product`? (c) Count the pairs. Which one is the most frequent? (d) Fern and pot are together in 2 of 4 orders. How many common orders would you expect if they had nothing to do with each other? What would you need before you put both on one shelf?

**✏️ Exercise 4.3** · *Milestone 4 · optional* — **Average growth.** The number of orders grows by 50 %, then falls by 20 %, then grows by 25 %. (a) What is the factor for all three months together? (b) Somebody reports "on average +18 % per month", the mean of the three numbers. Start with 100 orders and apply this growth three times. Where do you end, and where did the shop really end? (c) Which constant growth per month leads to the right number? (d) Why is the ordinary mean always too high if the growth wobbles? Test it with +50 % and −50 %.

**✏️ Exercise 4.4** · *Milestone 4 · optional* — **Three rows aren't three months.** Orders per month: January 90, February 120, March 60, April 150, June 90. In May the shop was closed, so there's no row. Somebody smooths the numbers with a window over "this row and the two rows before it" (`ROWS 2 PRECEDING`) and takes the average. (a) Fill in the five results. (b) Which of them aren't averages over three months in a row? What do they contain instead? (c) What is the right value for June if May had 0 orders? What if the May export has only got lost? (d) Which table do you need so that every month has a row *before* you use the window? How do you join it?

**✏️ Exercise 5.3** · *Milestone 5 · optional* — **Equally loyal, and still different.** In two shops, the customers behave in exactly the same way: 30 % come back one month after their first purchase, and 20 % after two months. Shop A wins 100 new customers every month. Shop B grows and wins 100, 200 and 400. (a) Which share of the customers in the third month are returning customers, in A and in B? (b) What do the two cohort tables look like? (c) Shop B writes to its investors: "The share of loyal customers has halved compared with shop A. We have to do something." What do you answer? (d) How could a shop push this share to 100 % as quickly as possible? What does that tell you about the number?

**✏️ Exercise 5.4** · *Milestone 5 · optional* — **The wonderful new customers.** In a shop, every customer comes back in each later month with a probability of 10 %, and the months are independent. But the query has lost everybody who never came back (first decision in Section 5.3). (a) A cohort has 9 later months. Which share of it has come back at least once? (b) So which monthly rate does the query show for this cohort instead of 10 %? (c) Calculate the same for cohorts with 5, 2 and 1 later months. (d) Which story does a manager read from this table? Which simple check would have exposed the mistake?

**💻 Exercise 6.2** · *Milestone 6 · optional* — **Last year's best customers.** Invent 1,000 customers who are all alike: each of them buys once a year on average, always for the same price, and only chance decides how often (Poisson distribution). (a) Which share of the first year's sales comes from the best 10 % of the buyers? (b) Follow *the same people* into the second year. Predict their share before you calculate it. (c) Repeat everything with customers who are really different: give each one a personal rate, for example from a gamma distribution with the shape 0.5 and the mean 1. (d) What does the second year tell you that the Pareto curve of one year can't?

**✏️ Exercise 7.3** · *Milestone 7 · optional* — **A phone book with two columns.** A phone book is sorted by family name, and by first name within the same family name. An index on two columns, (customer_id, day), works in the same way. (a) Which of these questions can use it: all orders of customer 5; the orders of customer 5 in March; all orders of one day; the newest order of customer 5? (b) Why isn't an index on (day, customer_id) the same thing? For which of the four questions is it better? (c) A table of trials has the columns person, session and trial. Your decoder always asks for "all trials of person 7 in session 2, in the right order". Which index fits?

**✏️ Exercise 8.2** · *Milestone 8 · optional* — **Both cities grow, the average falls.**

| City | Orders 2025 | € each | Orders 2026 | € each |
|---|---|---|---|---|
| Berlin | 200 | 60 | 200 | 62 |
| Hamburg | 300 | 25 | 800 | 27 |

(a) Calculate the average value of an order for the whole shop in both years. (b) How can it fall although it grows in both cities? (c) What would the average be in 2026 if the shares of the two cities had stayed the same? Use it to split the change of the average into two parts: "customers spend more" and "other mixture". (d) Is the shop doing badly? Which number answers that?

## Extra hard

**🔥 Exercise 3.4** · *Milestone 3 · extra hard* — **Three repairs for a double count.** In Section 3.2, the joined table shows 20 € of shipping instead of 15 €. Three colleagues repair it *without* changing the join:

- Ana takes `SUM(DISTINCT shipping)`.
- Bo takes the average of the shipping over all joined rows and multiplies it by the number of different orders.
- Cleo divides the shipping in each row by the number of lines of this order, and then she adds everything up.

1. Calculate the three results.
2. Ana says: "It worked in my last project." For which tables does her way give the right result?
3. When is Bo right? Whom does his average give too much weight?
4. Prove that Cleo is always right. What does she have to change if the parcels are joined as well?
5. Even Cleo's number becomes wrong if somebody adds `WHERE product = 'Fern'` later. Why? Which way is the safest one?

<details>
<summary>Hint</summary>

Look at a single order with n lines. How often does it appear, and what does each of the three do with these n rows?

</details>

**🔥 Exercise 4.5** · *Milestone 4 · extra hard* — **The longest streak.** A customer looks at the website of the plant shop on these days of a month: 1, 2, 3, 5, 6, 9, 10, 11, 12, 15. The longest streak without a gap has four days (9 to 12). You see that at once. But how can SQL see it?

1. Number the visits with ROW_NUMBER, and subtract this number from the day. What do you notice? Explain why it always works.
2. You want the longest streak for *every* customer. Which steps are still missing? Write "one row is …" for each step. (You don't need any SQL.)
3. What goes wrong if somebody visits twice on the same day? Which function from Section 4.4 repairs it?
4. Now the visits go over several months. Why is "day of the month minus number" a bad idea, and what do you take instead?
5. An EEG was cut into pieces of 1 second, and all pieces with a blink were thrown out. Your analysis needs at least 10 clean seconds in a row. Translate the trick.

<details>
<summary>Hint</summary>

Go down one row inside a streak. By how much does the day change, by how much the number? Then go down one row across a gap.

</details>

**🔥 Exercise 5.5** · *Milestone 5 · extra hard* — **Do people become more loyal?** The plant shop starts a subscription, one new plant every month, and 1,000 people sign up. What the shop doesn't know: 500 of them only want to try it, and every month half of those who are left quit. The other 500 love plants, and only 5 % of them quit per month. Nobody ever changes.

1. How many subscribers are left after 1, 2, 3 and 6 months? Which share quits in the first month, and which in the sixth?
2. The shop writes: "At the beginning, 28 % quit per month, after half a year only 7 %. The longer people stay with us, the more loyal they become." What has really happened?
3. Somebody uses the first month for a prediction: "28 % quit every month, so 14 % are left after six months." How many are really left? Show that such a prediction is *always* too low if people differ.
4. Can the cohort table tell you which of the two explanations is right, "people become loyal" or "the loyal ones remain"? Plan a comparison or an experiment that can.
5. Of 100 implanted electrodes, many fail in the first months and only a few later. Somebody concludes: "Electrodes become more robust with time." What is the second explanation, and what would you have to measure on the first day?

<details>
<summary>Hint</summary>

For question 3, compare the square of a mean with the mean of the squares, for example for the two numbers 0.5 and 0.95. Which one is larger?

</details>

**🔥 Exercise 7.4** · *Milestone 7 · extra hard* — **Is the index worth it?** Count only comparisons. A search in $n$ rows costs $n$ comparisons without an index and $\log_2 n$ with one. Building the index means sorting, and that costs about $n \log_2 n$.

1. A table has a million rows. After how many searches has the index paid off? After how many with a billion rows?
2. Each new row must be sorted into the index, which costs another $\log_2 n$. A sensor writes rows all day long, and somebody searches now and then. How many new rows may there be per search before the index is a waste (with a million rows)?
3. You have two lists with 100,000 numbers each and look for the numbers that are in both. Compare three ways: every number with every number; an index on the second list; sort both lists and walk through them side by side.
4. In Exercise 7.1, the index was already useless if you want 1 % of the rows, because they were spread over the whole table. Now the table itself is stored in the order of the column you search. How many pages do you read for 1 %, 10 % and 50 % of the 2 million rows? What does that mean for a recording that is stored in the order of time?
5. Why can't you have this advantage for two different columns at the same time?

<details>
<summary>Hint</summary>

For question 1, write down the total costs for k searches, once without an index and once including the work of building it. For which k are they equal?

</details>

**🔥 Exercise 8.3** · *Milestones 1–8 · extra hard* — **Check the report.** The plant shop has grown. On 18 January 2027, a colleague writes to the owner, with data up to 17 January:

- **A.** "In January, the revenue is 45 % lower than in December. This is a crisis."
- **B.** "An order is worth 34 € on average." (The mean of three regions: 28 € with 900 orders, 30 € with 1,000 orders, 44 € with 100 orders.)
- **C.** "In December, the revenue rose by 31 % and the number of orders by 18 %. So the value of an order rose by 13 %."
- **D.** "1,204 customers aren't from Berlin." (Query: `WHERE city <> 'Berlin'`. Every tenth customer has no city.)
- **E.** "There were 4,812 orders before I joined the customers, and there are 4,812 rows afterwards, with the same total. So nothing was counted twice or lost here."
- **F.** "Of the customers who started last January, 22 % have come back. Of those who started in October, it's only 4 %. People are getting less loyal."
- **G.** "Customers paid 61,000 € for shipping." (Calculated after joining orders and items.)
- **H.** "The best 10 % of the customers bring 31 % of the revenue. We should reward their loyalty with a discount."
- **I.** "Our yearly report adds up all orders. With the new index it takes 0.4 instead of 2.1 seconds." (One run before, one run right after.)

1. One statement is fine. Which one? What is wrong with the other eight?
2. Correct the numbers in B and C.
3. How much lower than in December would you expect the revenue in A if nothing at all had changed?
4. Turn F into a fair question. Which table answers it?

<details>
<summary>Hint</summary>

Sections 2.4, 2.5, 3.2, 4.3, 5.1, 6.2 and 7.2 each explain one mistake. For A, look at the calendar.

</details>
