# 28. Deep Learning for NLP — Text Classification with RNN/LSTM & Word Embeddings

> **Don't start this version.** It is the old text and will be replaced by a BCI project: sequence models for neural decoding ([BCI_ROADMAP.md](../BCI_ROADMAP.md)). Some links and datasets below are out of date.

**Tier:** Advanced (28/50) | **Estimated time:** 9 hours | **Prerequisites:** [19. NLP Fundamentals](../19_nlp-sentiment-analysis-movie-reviews/19_nlp-sentiment-analysis-movie-reviews.md), [20. Neural Networks From Scratch](../20_neural-networks-mnist-digit-classification/20_neural-networks-mnist-digit-classification.md)

## Objective
Rebuild the sentiment classification task from Project 19, but replace Bag-of-Words/TF-IDF with dense word embeddings and a recurrent architecture (LSTM/GRU), directly demonstrating what sequential, order-aware representations buy you over the classical bag-of-words approach — especially on the negation cases that broke your earlier model.

## Why this matters
This is the conceptual bridge from classical NLP to modern deep learning NLP: word embeddings capture semantic similarity that one-hot/TF-IDF representations cannot, and recurrent architectures process text as an ordered sequence rather than an unordered bag. Understanding embeddings and sequence models deeply here makes transformers (Project 32) feel like a natural evolution rather than an alien architecture.

## The dataset
The same IMDB Movie Reviews dataset from [Project 19](../19_nlp-sentiment-analysis-movie-reviews/19_nlp-sentiment-analysis-movie-reviews.md), so you can make a direct, controlled comparison between your classical and deep learning results.

## Suggested tools
`PyTorch` or `TensorFlow/Keras`, `torchtext` or Keras `Tokenizer`/`TextVectorization`, pretrained embeddings (GloVe or Word2Vec, downloadable), `matplotlib`.

**Graphics card (GPU):** not required, but training is much faster with one. If your computer has no NVIDIA card, use a free online notebook such as Google Colab.

## Milestones
1. **Tokenize and build a vocabulary**: build a word-level vocabulary with a fixed size (e.g., top 20,000 words), convert reviews to padded integer sequences, and decide (with justification) a max sequence length based on the review-length distribution.
2. **Embedding layer from scratch**: build a model with a trainable embedding layer (randomly initialized) feeding into a simple LSTM/GRU and a classification head; train it and record baseline accuracy.
3. **Pretrained embeddings**: replace the random embedding layer with pretrained GloVe (or Word2Vec) embeddings, first frozen (not updated during training), and compare accuracy and convergence speed against the from-scratch embedding.
4. **Fine-tune embeddings**: unfreeze the pretrained embeddings and fine-tune them during training; compare against the frozen version, and discuss the risk of overfitting the embeddings on a small dataset.
5. **Bidirectional and stacked RNNs**: extend to a bidirectional LSTM (processing the sequence both forward and backward) and compare against the unidirectional version; discuss why bidirectionality helps for a full-sequence classification task (versus, say, next-word prediction, where it wouldn't be valid).
6. **The negation test, revisited**: run the exact negation failure cases identified in [Project 19](../19_nlp-sentiment-analysis-movie-reviews/19_nlp-sentiment-analysis-movie-reviews.md) (e.g., "not good") through this model and check whether the sequential architecture handles them correctly where Bag-of-Words failed.
7. **Embedding space exploration**: extract the learned/fine-tuned embedding vectors for a handful of sentiment-relevant words (e.g., "great," "terrible," "boring") and use cosine similarity or a 2D PCA/t-SNE projection to check whether the embedding space captures meaningful semantic/sentiment structure.
8. **Final head-to-head**: build a single comparison table — classical TF-IDF + logistic regression (from Project 19) vs. from-scratch embedding + LSTM vs. pretrained frozen embedding + LSTM vs. fine-tuned embedding + BiLSTM — on identical train/test splits.

## Deliverables
- A vocabulary/sequence-length justification based on the actual data distribution.
- Training curves for at least 4 model variants (from-scratch, frozen pretrained, fine-tuned, bidirectional).
- A worked negation-case comparison between the classical model and the deep learning model.
- An embedding space visualization for sentiment-relevant words.
- A final comparison table spanning classical and deep learning approaches.

## Skills & concepts covered
- Text tokenization, vocabulary building, and sequence padding/truncation
- Word embeddings (trainable, pretrained, frozen vs. fine-tuned)
- Recurrent neural networks (RNN, LSTM, GRU) and the vanishing gradient motivation for gated architectures
- Bidirectional RNNs
- Transfer learning in an NLP context (pretrained embeddings)
- Embedding space geometry and semantic similarity
- Rigorous classical-vs-deep-learning comparison methodology

## Time budget
- Tokenization and vocabulary construction: 1 hr
- From-scratch embedding + LSTM baseline: 1.5 hr
- Pretrained embeddings (frozen and fine-tuned): 2 hr
- Bidirectional architecture: 1.5 hr
- Negation test and embedding space exploration: 1.5 hr
- Final comparison and write-up: 1.5 hr

## Evaluation checklist
- [ ] Sequence length and vocabulary size are chosen based on actual data analysis, not arbitrary defaults
- [ ] Frozen vs. fine-tuned pretrained embeddings are directly compared
- [ ] Bidirectional vs. unidirectional LSTM performance is compared
- [ ] The specific negation failure case from Project 19 is retested and the result honestly reported (even if the deep model still struggles)
- [ ] A final table compares classical NLP (Project 19) against all deep learning variants on identical data splits

## Common pitfalls
- Using a vocabulary size or sequence length picked arbitrarily without checking the actual distribution of review lengths and word frequencies.
- Fine-tuning pretrained embeddings on a dataset too small to support it, causing them to overfit and lose their pretrained semantic structure.
- Forgetting to mask padding tokens properly, letting the model waste capacity learning from padding rather than real content.
- Assuming deep learning automatically beats classical methods — on a modestly sized dataset like IMDB, a well-tuned TF-IDF + linear model can be competitive, and an honest comparison should say so if true.

## Stretch goals
- Add an attention mechanism on top of the LSTM outputs (a simple additive/Bahdanau-style attention) and visualize attention weights over a few example reviews to see which words the model focuses on.
- Try a 1D CNN over word embeddings as an alternative sequence architecture, and compare its speed/accuracy trade-off against the LSTM.
- Repeat the entire study on a harder, more nuanced dataset (e.g., a multi-class sentiment or sarcasm detection dataset) where sequence order plausibly matters even more.

## Further reading / concepts to research
- Word2Vec's skip-gram and CBOW training objectives, and how they produce meaningful embedding geometry
- The vanishing gradient problem in vanilla RNNs and how LSTM/GRU gating mechanisms address it
- Attention mechanisms as a precursor to the transformer architecture (a preview of [Project 32](../32_transformer-nlp-bert-fine-tuning/32_transformer-nlp-bert-fine-tuning.md))
