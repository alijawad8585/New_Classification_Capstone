# Article Summarization

## Model used

The notebook [Summaries_data.ipynb](./Summaries_data.ipynb) uses the Hugging Face checkpoint **`facebook/bart-large-cnn`**. It loads the checkpoint with `AutoTokenizer` and `AutoModelForSeq2SeqLM`, and writes summaries using the `local_bart_large_cnn_content_only` method.

## Why this model fits this task

- **It is tuned for news summarization.** The checkpoint is BART-large fine-tuned on CNN/DailyMail article-summary pairs, which makes its training domain a close fit for news articles.
- **It generates concise summaries.** BART is an encoder-decoder text-generation model, so it can produce a rewritten summary rather than only selecting sentences from the source.
- **The notebook handles longer articles.** It splits content into chunks, summarizes each chunk, and then summarizes those results into a single output.
- **Generation is repeatable.** The notebook uses beam search (`num_beams=4`) with sampling disabled and applies a no-repeat n-gram constraint.

These are reasons the checkpoint is a sensible fit for this news dataset, not proof that it is the best model for every summarization task. Establishing that would require comparing it with alternatives on the same articles, using suitable quality metrics and human review.

## References

- [Hugging Face model card: `facebook/bart-large-cnn`](https://huggingface.co/facebook/bart-large-cnn)
- Lewis et al., [BART: Denoising Sequence-to-Sequence Pre-training for Natural Language Generation, Translation, and Comprehension](https://arxiv.org/abs/1910.13461)
