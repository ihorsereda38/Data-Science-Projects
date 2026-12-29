# 32. Transformer NLP — Fine-Tuning BERT for Text Classification & NER

**Tier:** Advanced (32/50) | **Estimated time:** 10 hours | **Prerequisites:** [28. Deep Learning for NLP](../28_deep-learning-nlp-rnn-lstm-text-classification/28_deep-learning-nlp-rnn-lstm-text-classification.md)

## Objective
Move from recurrent architectures to transformers by fine-tuning a pretrained BERT model on two tasks — text classification and named entity recognition (NER) — using the Hugging Face ecosystem, and understand the attention mechanism and tokenization scheme that make transformers work.

## Why this matters
Transformers are the current foundation of essentially all state-of-the-art NLP (and increasingly vision and multimodal) systems, and Hugging Face's ecosystem (`transformers`, `datasets`, tokenizers) is the de facto industry-standard toolkit. Fine-tuning a pretrained transformer is now the default approach for most applied NLP tasks — understanding subword tokenization, attention, and the fine-tuning recipe here directly prepares you for LLM work later in this curriculum.

## The dataset
For classification: reuse the IMDB dataset (for direct comparison against Projects 19 and 28) or a more nuanced dataset like AG News (topic classification). For NER: the CoNLL-2003 dataset (a standard NER benchmark with person/organization/location/misc entity tags), available via Hugging Face Datasets.

## Suggested tools
`Hugging Face transformers`, `datasets`, `tokenizers`, `PyTorch`, `evaluate` (Hugging Face's metrics library), `matplotlib`.

**Graphics card (GPU):** you practically need one here. On a normal processor, training can take many hours or even days. If your computer has no NVIDIA card, use a free online notebook such as Google Colab.

## Milestones
1. **Understand subword tokenization**: tokenize several sentences (including rare/misspelled words) with BERT's WordPiece tokenizer, and observe how out-of-vocabulary words get split into subword pieces — contrast this with the whole-word vocabulary approach from Project 28.
2. **Attention intuition**: read about (and optionally visualize with a tool like BertViz) self-attention weights for a sample sentence, connecting the abstract "attention" concept to a concrete pattern (e.g., a pronoun attending to its antecedent).
3. **Fine-tune BERT for classification**: load a pretrained BERT (or DistilBERT, for speed) with a classification head, fine-tune on your text classification dataset with a small learning rate and few epochs (transformers overfit fast if over-trained), and evaluate on the test set.
4. **Compare against your prior results**: build a direct comparison table across classical TF-IDF (Project 19), embedding+LSTM (Project 28), and fine-tuned BERT, on the identical IMDB test set — quantify the actual accuracy gain transformers provide, and note the compute cost trade-off.
5. **Fine-tune for NER (token classification)**: adapt BERT's architecture for token-level classification (a label per subword/token, using the correct label-alignment scheme for tokens split into multiple subwords), and fine-tune on CoNLL-2003.
6. **NER evaluation**: evaluate NER predictions with entity-level precision/recall/F1 (not naive token-level accuracy, which is misleadingly inflated by the dominant "O"/non-entity label), using `seqeval` or Hugging Face's `evaluate` library.
7. **Learning rate and epoch sensitivity**: run a small sweep over learning rate and number of epochs for the classification task, and demonstrate the well-known transformer fine-tuning failure mode of catastrophic overfitting/degradation with too many epochs or too high a learning rate.
8. **Efficient fine-tuning comparison**: compare full fine-tuning against freezing the BERT base and only training the classification head (similar to Project 29's feature extraction), measuring the accuracy/speed/memory trade-off.

## Deliverables
- A tokenization walkthrough showing subword splitting on out-of-vocabulary/rare words.
- A fine-tuned BERT classification model with test-set metrics, compared directly against Projects 19 and 28's results.
- A fine-tuned BERT NER model with entity-level precision/recall/F1.
- A learning rate/epoch sensitivity study showing at least one overfitting/degradation failure case.
- A full fine-tuning vs. frozen-base comparison table.

## Skills & concepts covered
- Subword tokenization (WordPiece/BPE) and out-of-vocabulary handling
- Self-attention mechanism intuition
- Transfer learning via pretrained transformer fine-tuning
- Token classification and label alignment for subword-split tokens
- Entity-level vs. token-level NER evaluation
- Transformer fine-tuning sensitivities (small learning rates, few epochs, catastrophic forgetting)
- Full fine-tuning vs. frozen-base feature extraction for transformers

## Time budget
- Tokenization and attention intuition: 1.5 hr
- BERT classification fine-tuning: 2 hr
- Cross-method comparison: 1 hr
- NER fine-tuning: 2.5 hr
- NER evaluation: 1 hr
- Sensitivity study and frozen-base comparison: 2 hr

## Evaluation checklist
- [ ] Subword tokenization behavior is demonstrated concretely on out-of-vocabulary/rare words
- [ ] BERT classification results are directly compared against Project 19 and Project 28 results on the identical dataset/split
- [ ] NER label alignment correctly handles tokens split into multiple subwords (no silently misaligned labels)
- [ ] NER is evaluated at the entity level, not naive per-token accuracy
- [ ] A learning rate/epoch sensitivity sweep demonstrates at least one clear overfitting or degradation case
- [ ] Full fine-tuning is compared against frozen-base feature extraction on accuracy, speed, and memory

## Common pitfalls
- Misaligning NER labels with subword tokens, silently corrupting training data. Two rules are valid: label only the first subword and let the loss ignore the rest, or label every subword. The mistake is to shift the labels, or to use one rule in training and another in the evaluation.
- Evaluating NER with plain token accuracy, which looks deceptively high because the vast majority of tokens are the non-entity "O" label.
- Using a learning rate suited for training from scratch (e.g., 1e-3) on a pretrained transformer, which will destroy the pretrained weights almost immediately — transformer fine-tuning typically needs learning rates in the 1e-5 to 5e-5 range.
- Fine-tuning for too many epochs on a small dataset, causing the model to memorize training data and its validation performance to visibly degrade after an early peak.

## Stretch goals
- Fine-tune a smaller distilled model (DistilBERT) and compare its accuracy/speed trade-off against full BERT — an important practical consideration for production deployment.
- Visualize attention heads across layers for a sample sentence using BertViz, and identify at least one head that appears to specialize in a specific linguistic pattern (e.g., coreference, syntax).
- Extend the classification task to a low-resource setting by fine-tuning on only 5% of the training data, and compare BERT's data efficiency against the embedding+LSTM model's data efficiency from Project 28 under the same constraint.

## Further reading / concepts to research
- The transformer architecture's self-attention and multi-head attention mechanisms ("Attention Is All You Need")
- BPE/WordPiece subword tokenization algorithms
- The BIO/IOB tagging scheme commonly used for NER labels
