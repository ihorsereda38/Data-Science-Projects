# 42. Retrieval-Augmented Generation (RAG) — LLM-Powered Question Answering over Documents

> **Don't start this version.** It is the old text and will be replaced by a BCI project: a literature assistant for BCI papers ([BCI_ROADMAP.md](../BCI_ROADMAP.md)). Some links and datasets below are out of date.

**Tier:** Expert (42/50) | **Estimated time:** 11 hours | **Prerequisites:** [32. Transformer NLP](../32_transformer-nlp-bert-fine-tuning/32_transformer-nlp-bert-fine-tuning.md), [11. Spatial Decomposition of EEG](../11_eeg-spatial-decomposition-pca-ica-tsne/11_eeg-spatial-decomposition-pca-ica-tsne.md)

## Objective
Build a complete Retrieval-Augmented Generation system that answers questions grounded in a specific document corpus (not the LLM's general training knowledge) — covering chunking strategy, embedding-based retrieval, prompt construction, and rigorous evaluation of both retrieval quality and answer faithfulness/hallucination.

## Why this matters
RAG is the dominant pattern for making LLMs useful on private, current, or domain-specific knowledge without expensive fine-tuning, and it's the architecture behind most production "chat with your documents" systems. The genuinely hard parts — chunking strategy, retrieval quality, and detecting when the model hallucinates instead of grounding its answer in retrieved content — are exactly what this project forces you to confront rather than treat as solved by calling an API.

## The dataset
A moderately sized, coherent document corpus you can reason about — good options include a set of Wikipedia articles on a specific topic, a company's public documentation, a collection of research papers on one subject, or a book/manual in the public domain. Aim for enough content (tens to low hundreds of pages) that naive "stuff everything in the prompt" is not a viable shortcut.

## Suggested tools
An LLM API (or a locally-run open model), an embedding model (e.g., `sentence-transformers` or an API embedding endpoint), a vector store (`FAISS`, `Chroma`, or `Qdrant`), `LangChain` or `LlamaIndex` (optional, or build the pipeline manually for deeper understanding), `pandas`.

**Cost:** an LLM API needs a key and usually costs money per request. A model on your own computer is free, but slow without a graphics card.

## Milestones
1. **Naive baseline — no retrieval**: ask the LLM your target questions directly with no retrieved context, and document its answers, including any confident-sounding but wrong or fabricated answers (hallucinations) — this is your motivating floor.
2. **Chunking strategy**: split your corpus into chunks using at least two different strategies (fixed-size with overlap vs. semantic/structure-aware splitting, e.g., by section headers), and discuss the trade-offs each makes between context completeness and retrieval precision.
3. **Build the embedding index**: embed all chunks with a sentence embedding model and build a vector index; verify retrieval quality by manually checking that a handful of test queries return genuinely relevant chunks.
4. **Basic RAG pipeline**: implement the full retrieve-then-generate pipeline — embed the query, retrieve top-K chunks, construct a prompt that includes the retrieved context, and generate an answer — and compare its answers against the no-retrieval baseline on your test questions.
5. **Retrieval evaluation**: build a small labeled evaluation set (queries paired with the chunk(s) that should be retrieved) and compute retrieval metrics (recall@K, mean reciprocal rank) to assess retrieval quality independent of generation quality.
6. **Answer faithfulness evaluation**: for a set of generated answers, manually (or with an LLM-as-judge approach) assess whether each answer is actually grounded in the retrieved context versus hallucinated/unsupported, and quantify a faithfulness rate.
7. **Improve retrieval — hybrid search and re-ranking**: add keyword-based (BM25) retrieval alongside embedding-based retrieval and combine them (hybrid search), then add a re-ranking step (a cross-encoder re-ranker) on the combined candidates, and measure the impact on retrieval metrics from Milestone 5.
8. **Failure mode analysis**: deliberately construct queries designed to break the system — questions with no answer in the corpus, questions requiring synthesis across multiple distant chunks, ambiguous questions — and document how the system behaves and what mitigation (e.g., an explicit "I don't know" mechanism) each failure mode would need.

## Deliverables
- A documented no-retrieval baseline showing at least one clear hallucination.
- A chunking strategy comparison with retrieval quality implications discussed.
- A working end-to-end RAG pipeline with retrieved-context-grounded answers.
- Retrieval evaluation metrics (recall@K, MRR) on a labeled query set.
- An answer faithfulness assessment with a quantified hallucination/grounding rate.
- A hybrid search + re-ranking improvement with before/after retrieval metrics.
- A failure mode gallery covering unanswerable, multi-hop, and ambiguous queries.

## Skills & concepts covered
- Document chunking strategies and their retrieval trade-offs
- Text embeddings and vector similarity search for retrieval
- Prompt construction for context-grounded generation
- Retrieval evaluation (recall@K, mean reciprocal rank) independent of generation quality
- Hallucination detection and answer faithfulness evaluation (including LLM-as-judge approaches)
- Hybrid retrieval (sparse/BM25 + dense/embedding) and cross-encoder re-ranking
- Systematic failure mode analysis for a generative AI system

## Time budget
- No-retrieval baseline and chunking strategy: 1.5 hr
- Embedding index construction: 1.5 hr
- Basic RAG pipeline: 2 hr
- Retrieval evaluation: 2 hr
- Faithfulness evaluation: 1.5 hr
- Hybrid search and re-ranking: 1.5 hr
- Failure mode analysis: 1 hr

## Evaluation checklist
- [ ] A no-retrieval baseline is documented with at least one concrete hallucination example
- [ ] At least two chunking strategies are compared with their trade-offs explained
- [ ] Retrieval quality is evaluated separately from generation quality, using recall@K/MRR on a labeled set
- [ ] Answer faithfulness/hallucination rate is explicitly quantified, not just eyeballed
- [ ] Hybrid search + re-ranking is shown to improve retrieval metrics over embedding-only retrieval
- [ ] Failure modes (unanswerable, multi-hop, ambiguous queries) are deliberately tested and documented

## Common pitfalls
- Evaluating the system only on "easy" questions where naive top-K embedding retrieval trivially works, missing the harder cases (multi-hop reasoning, questions needing synthesis across chunks) where RAG systems typically fail in production.
- Conflating retrieval quality and generation quality — a system can retrieve the right chunk but still generate a hallucinated or poorly grounded answer, and you need separate evaluations to know which stage is failing.
- Using a chunk size so large that irrelevant content dilutes the retrieved context, or so small that necessary context is fragmented across multiple chunks the retriever doesn't reliably surface together.
- Never testing unanswerable questions, and being surprised in production when the system confidently fabricates an answer instead of saying "I don't know."

## Stretch goals
- Implement query rewriting/expansion (using the LLM itself to reformulate an ambiguous or underspecified query before retrieval) and measure its effect on retrieval recall.
- Add multi-hop retrieval (iteratively retrieving, reasoning, and retrieving again) for questions that require synthesizing information from multiple non-adjacent chunks.
- Build a small automated RAG evaluation harness (e.g., using the RAGAS framework or a custom LLM-as-judge rubric) that scores faithfulness, relevance, and completeness at scale across a larger test query set.

## Further reading / concepts to research
- The original Retrieval-Augmented Generation paper and its motivation relative to purely parametric (fine-tuned) knowledge injection
- BM25 and why sparse lexical retrieval still complements dense embedding retrieval in hybrid systems
- LLM-as-judge evaluation methodology and its known biases/limitations as an evaluation technique
