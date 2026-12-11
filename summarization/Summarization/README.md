# News Article Summarizer — Google Colab T4

A resume-capable CSV summarization script that uses an article's **title and content** to generate a summary. It uses Hugging Face Transformers and automatically selects a GPU when one is available.


## Model and tokenizer

- **Model:** [`facebook/bart-large-cnn`](https://huggingface.co/facebook/bart-large-cnn)
- **Model type:** BART, an encoder-decoder Transformer fine-tuned for news summarization on CNN/DailyMail.
- **Tokenizer:** Loaded automatically with `AutoTokenizer.from_pretrained(MODEL_NAME)`. For this checkpoint, Transformers loads its matching BART tokenizer, typically `BartTokenizerFast`, which uses byte-level BPE tokenization.
- **Device:** Uses CUDA when available; otherwise, it runs on CPU.
- **GPU precision:** Uses FP16 on CUDA and FP32 on CPU.


