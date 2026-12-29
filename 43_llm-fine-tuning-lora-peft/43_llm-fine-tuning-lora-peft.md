# 43. Fine-Tuning Large Language Models — Domain-Specific LLM Fine-Tuning (LoRA/PEFT)

**Tier:** Expert (43/50) | **Estimated time:** 12 hours | **Prerequisites:** [32. Transformer NLP](../32_transformer-nlp-bert-fine-tuning/32_transformer-nlp-bert-fine-tuning.md), [42. RAG](../42_retrieval-augmented-generation-llm-qa/42_retrieval-augmented-generation-llm-qa.md)

## Objective
Fine-tune an open-weight large language model on a domain-specific task using parameter-efficient fine-tuning (LoRA), compare it against RAG (Project 42) and pure prompting as alternative ways to specialize an LLM, and understand exactly when fine-tuning is (and isn't) the right tool.

## Why this matters
Full fine-tuning of large language models is prohibitively expensive for most practitioners and often unnecessary — parameter-efficient methods like LoRA let you adapt a large model's behavior by training a tiny fraction of its parameters. But fine-tuning solves a different problem than RAG (teaching a *behavior/style/format*, not injecting *factual/current knowledge*), and conflating the two is one of the most common and costly mistakes teams make when deciding how to specialize an LLM for their use case.

## The dataset
A task-specific instruction/response dataset — either an existing public dataset matching a niche task (e.g., a domain-specific Q&A or summarization dataset), or one you construct yourself (a few hundred to low thousands of examples) for a task like "answer customer support questions in our specific tone and format" or "convert natural language into a specific structured output format."

## Suggested tools
`Hugging Face transformers`, `peft` (LoRA implementation), `bitsandbytes` (for quantization, to fit training on limited hardware), `trl` (for supervised fine-tuning utilities), a small open-weight base model (e.g., a 1B–8B parameter model sized to your available compute).

**Graphics card (GPU):** you practically need one here. On a normal processor, training can take many hours or even days. If your computer has no NVIDIA card, use a free online notebook such as Google Colab.

## Milestones
1. **Establish baselines**: evaluate the base (non-fine-tuned) model on your task via zero-shot and few-shot prompting, and score its outputs against your task's success criteria — this is your first comparison point.
2. **Prepare the fine-tuning dataset**: format your task data into the instruction-tuning format expected by your chosen training approach, split into train/validation, and verify formatting correctness on a handful of examples by hand.
3. **Understand LoRA before running it**: explain in your own words what LoRA actually does (injecting small trainable low-rank decomposition matrices alongside frozen pretrained weights) and why this drastically reduces trainable parameters and memory versus full fine-tuning.
4. **Fine-tune with LoRA**: configure LoRA (rank, target modules, alpha) and run supervised fine-tuning on your dataset, monitoring training loss and validation loss to catch overfitting on what is likely a small dataset.
5. **Hyperparameter sensitivity**: vary LoRA rank and learning rate, and observe their effect on both training dynamics and final task performance, documenting at least one case of clear overfitting or underfitting.
6. **Evaluate the fine-tuned model**: score the fine-tuned model's outputs on your held-out validation set using the same criteria as the baseline, and quantify the improvement (or lack thereof) over zero-shot/few-shot prompting.
7. **Fine-tuning vs. RAG vs. prompting — head to head**: for a task that has both a "knowledge" component and a "behavior/format" component, compare three approaches directly — the base model with prompting alone, the base model with RAG (reusing Project 42's pipeline if applicable), and your LoRA-fine-tuned model — and identify which approach wins on which sub-task.
8. **Catastrophic forgetting check**: test the fine-tuned model on general-capability prompts unrelated to your fine-tuning task, and check whether fine-tuning degraded its general performance (a real risk, especially with too high a learning rate or too many epochs).

## Deliverables
- A baseline (zero-shot/few-shot) evaluation of the base model on your task.
- A correctly formatted, validated fine-tuning dataset.
- A LoRA hyperparameter sensitivity study (rank, learning rate) with training/validation loss curves.
- A quantified before/after comparison of task performance from fine-tuning.
- A three-way comparison table: prompting vs. RAG vs. fine-tuning, with a clear recommendation of which technique fits which problem type.
- A catastrophic forgetting check on unrelated general-capability prompts.

## Skills & concepts covered
- Parameter-efficient fine-tuning (LoRA) mechanics and motivation
- Instruction-tuning dataset formatting and preparation
- Supervised fine-tuning workflow and loss monitoring for LLMs
- Hyperparameter sensitivity specific to LoRA (rank, target modules, learning rate)
- The conceptual distinction between fine-tuning (behavior/format) and RAG (knowledge injection)
- Catastrophic forgetting as a fine-tuning risk
- Rigorous, task-grounded comparison across LLM specialization strategies

## Time budget
- Baseline evaluation: 1.5 hr
- Dataset preparation: 2 hr
- LoRA fine-tuning setup and first run: 2.5 hr
- Hyperparameter sensitivity: 2 hr
- Evaluation and quantified comparison: 2 hr
- Fine-tuning vs. RAG vs. prompting comparison and forgetting check: 2 hr

## Evaluation checklist
- [ ] A zero-shot/few-shot baseline is established and scored before any fine-tuning
- [ ] The fine-tuning dataset format is manually verified correct before training begins
- [ ] Training and validation loss are both monitored, with overfitting explicitly checked given likely small dataset size
- [ ] At least two LoRA hyperparameters are varied with their effect on outcome documented
- [ ] A three-way comparison (prompting, RAG, fine-tuning) is conducted on a task with both knowledge and behavior components
- [ ] Catastrophic forgetting is explicitly tested on unrelated prompts, not assumed absent

## Common pitfalls
- Using fine-tuning to try to inject new factual knowledge (which RAG handles far better and more verifiably) instead of using it for what it's actually good at — teaching consistent style, format, or task behavior.
- Fine-tuning on too small a dataset for too many epochs, producing a model that has memorized training examples rather than generalized the target behavior.
- Setting the LoRA rank far higher than necessary "to be safe," increasing training cost without a corresponding performance benefit — always check whether a smaller rank achieves comparable results.
- Never checking for catastrophic forgetting, and being surprised when a model fine-tuned for one narrow task performs noticeably worse on general tasks it previously handled fine.

## Stretch goals
- Combine fine-tuning and RAG in a single system (a LoRA-tuned model that also retrieves context) and evaluate whether the combination outperforms either approach alone.
- Experiment with QLoRA (quantized base model + LoRA) to fine-tune a larger model than would otherwise fit in your available memory, and compare quality against a smaller model fine-tuned without quantization.
- Investigate merging LoRA weights back into the base model and compare inference latency/simplicity against keeping the adapter separate.

## Further reading / concepts to research
- The original LoRA paper and the low-rank decomposition intuition behind why it works
- QLoRA and 4-bit quantization for memory-efficient fine-tuning of larger models
- The broader "fine-tuning vs. RAG vs. prompting" decision framework used in applied LLM engineering
