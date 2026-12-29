# 47. Multi-Modal Deep Learning — Joint Text-Image Model (CLIP-Style Contrastive Learning)

> **Don't start this version.** It is the old text and will be replaced by a BCI project: contrastive EEG–image alignment ([BCI_ROADMAP.md](../BCI_ROADMAP.md)). Some links and datasets below are out of date.

**Tier:** Expert (47/50) | **Estimated time:** 12 hours | **Prerequisites:** [32. Transformer NLP](../32_transformer-nlp-bert-fine-tuning/32_transformer-nlp-bert-fine-tuning.md), [29. Transfer Learning for CV](../29_transfer-learning-cnn-fine-tuning/29_transfer-learning-cnn-fine-tuning.md), [41. Two-Tower Recommender](../41_large-scale-deep-recommender-two-tower/41_large-scale-deep-recommender-two-tower.md)

## Objective
Train a small-scale CLIP-style model that learns a joint embedding space for images and text via contrastive learning, then use that shared space for zero-shot image classification and cross-modal retrieval (search images by text query and vice versa) — understanding how two entirely different data modalities can be mapped into one shared geometric space.

## Why this matters
CLIP-style contrastive pretraining underlies zero-shot classification, text-to-image search, and is a foundational building block of modern multimodal and text-to-image generation systems. The two-tower pattern here directly echoes Project 41's recommender architecture — building this project will make that connection explicit and deepen your understanding of contrastive representation learning as a general technique, not something specific to any one modality pair.

## The dataset
The Flickr8k or Flickr30k dataset (images paired with human-written captions) is ideal for a tractable training scale; alternatively, a subset of COCO Captions if more compute is available.

## Suggested tools
`PyTorch`, a pretrained image encoder (e.g., a ResNet or small ViT) and text encoder (e.g., a small pretrained transformer or trained-from-scratch embedding + transformer), `matplotlib`.

**Graphics card (GPU):** you practically need one here. On a normal processor, training can take many hours or even days. If your computer has no NVIDIA card, use a free online notebook such as Google Colab.

## Milestones
1. **Understand the contrastive objective**: before coding, write out in your own words what the CLIP contrastive loss (InfoNCE-style) optimizes — pulling matching image-text pairs together and pushing mismatched pairs apart in a shared embedding space — and why this differs from a standard supervised classification loss.
2. **Build the two encoders**: implement an image encoder (a CNN or small ViT, pretrained and fine-tuned, or frozen as feature extractor) and a text encoder (a small transformer), each projecting into a shared embedding dimension.
3. **Implement the contrastive training loop**: construct in-batch negatives (each image's non-matching captions within the same batch serve as negatives), compute the symmetric contrastive loss (image-to-text and text-to-image), and train on your dataset.
4. **Sanity-check with retrieval**: after training, perform text-to-image retrieval (given a caption, find the closest images in embedding space) and image-to-text retrieval, and manually inspect whether the top results are genuinely relevant.
5. **Quantitative retrieval evaluation**: compute recall@K (e.g., recall@1, @5, @10) for both retrieval directions on a held-out test split, and compare against a naive baseline (e.g., random retrieval, or a non-contrastively-trained embedding baseline).
6. **Zero-shot classification**: without any classification-specific fine-tuning, use your trained model to perform zero-shot image classification on a small labeled dataset (e.g., a subset of CIFAR-10) by comparing image embeddings against text embeddings of class-name prompts ("a photo of a {class}"), and report accuracy.
7. **Batch size sensitivity**: since in-batch negatives depend on batch size (more negatives per batch generally means a harder, more informative training signal), train with at least two different batch sizes and compare the effect on final retrieval quality.
8. **Embedding space analysis**: visualize a 2D projection (via PCA/t-SNE) of both image and text embeddings together, colored by whether they're images or captions, and discuss whether the model has learned a genuinely shared/aligned space or two separate clusters that happen to coexist.

## Deliverables
- A trained two-encoder contrastive model with documented architecture choices.
- Qualitative text-to-image and image-to-text retrieval examples with visual inspection notes.
- Quantitative recall@K retrieval metrics compared against a baseline.
- A zero-shot image classification accuracy result on a held-out labeled dataset.
- A batch size sensitivity comparison for retrieval quality.
- A joint embedding space visualization (PCA/t-SNE) with discussion of alignment quality.

## Skills & concepts covered
- Contrastive representation learning (InfoNCE-style loss) across modalities
- Joint embedding spaces for heterogeneous data types (image and text)
- In-batch negative sampling and its dependence on batch size
- Cross-modal retrieval and recall@K evaluation
- Zero-shot classification via embedding similarity to natural language class prompts
- Multimodal embedding space visualization and alignment assessment

## Time budget
- Conceptual understanding and encoder design: 2 hr
- Contrastive training loop implementation: 2.5 hr
- Training and qualitative retrieval check: 1.5 hr
- Quantitative retrieval evaluation: 2 hr
- Zero-shot classification: 1.5 hr
- Batch size sensitivity: 1.5 hr
- Embedding space visualization and write-up: 1 hr

## Evaluation checklist
- [ ] The contrastive objective is explained clearly and correctly implemented as a symmetric image-to-text and text-to-image loss
- [ ] Qualitative retrieval examples are manually inspected for genuine relevance, not just reported as "it works"
- [ ] Recall@K is computed quantitatively and compared against a baseline
- [ ] Zero-shot classification is performed without any classification-specific fine-tuning, using only the pretrained joint embedding space
- [ ] Batch size's effect on retrieval quality is tested and explained via the in-batch negatives mechanism
- [ ] The joint embedding space visualization directly addresses whether image and text embeddings are actually aligned, not just co-plotted

## Common pitfalls
- Training with a very small batch size and being surprised at poor retrieval quality, without connecting this to the reduced number of in-batch negatives providing a weaker training signal.
- Evaluating retrieval only qualitatively (a few example lookups) without computing recall@K on a proper held-out set, missing systematic weaknesses.
- Forgetting to L2-normalize embeddings before computing cosine similarity (a standard and important step in contrastive learning setups), leading to distance calculations dominated by embedding magnitude rather than direction.
- Assuming a low training loss automatically means good zero-shot transfer — always verify with the actual downstream zero-shot classification task, since the two are related but not identical.

## Stretch goals
- Scale up to a larger dataset (COCO Captions) and a larger batch size (using gradient accumulation if memory-limited) to see how retrieval quality and zero-shot accuracy improve.
- Compare your from-scratch-trained small CLIP model against a large pretrained public CLIP checkpoint on the same zero-shot classification task, to calibrate how much scale matters for this architecture.
- Extend to a simple text-to-image generation sanity check: use your trained image encoder's embedding space as a conditioning signal for a small generative model (even a toy one), connecting this project to Project 35's GAN work.

## Further reading / concepts to research
- The original CLIP paper and its core contrastive pretraining recipe at scale
- InfoNCE loss and its theoretical connection to mutual information maximization
- The role of temperature scaling in contrastive losses and its effect on training dynamics
