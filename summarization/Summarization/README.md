# News Article Summarizer — Google Colab T4

A resume-capable CSV summarization script that uses an article's **title and content** to generate a summary. It uses Hugging Face Transformers and automatically selects a GPU when one is available.

## Visual workflow

```mermaid
flowchart LR
    A["Input CSV<br/>title + content"] --> B["Clean text<br/>split into chunks"]
    B --> C["BART summarizes<br/>each chunk"]
    C --> D["BART creates<br/>final summary"]
    D --> E["Limit to 5 sentences"]
    E --> F["Output CSV<br/>original + summary columns"]
```

## Model and tokenizer

- **Model:** [`facebook/bart-large-cnn`](https://huggingface.co/facebook/bart-large-cnn)
- **Model type:** BART, an encoder-decoder Transformer fine-tuned for news summarization on CNN/DailyMail.
- **Tokenizer:** Loaded automatically with `AutoTokenizer.from_pretrained(MODEL_NAME)`. For this checkpoint, Transformers loads its matching BART tokenizer, typically `BartTokenizerFast`, which uses byte-level BPE tokenization.
- **Device:** Uses CUDA when available; otherwise, it runs on CPU.
- **GPU precision:** Uses FP16 on CUDA and FP32 on CPU.

## How summarization works

1. Reads the `title` and `content` columns from the input CSV.
2. Normalizes whitespace and splits long article text into chunks of up to about 3,000 characters.
3. Adds the title to each chunk and summarizes each chunk with BART.
4. Summarizes the chunk summaries to produce a final result.
5. Keeps up to the first five sentences.
6. Adds the summary and its status to the output CSV.

Articles with fewer than 25 words are returned as-is instead of being sent to the model.

## Input and output

The input CSV must contain these columns:

- `title`
- `content`

All original columns are preserved. The output also includes:

| Added column | Description |
|---|---|
| `summary` | Generated summary, limited to five sentences |
| `summary_method` | Identifier for the summarization method |
| `summary_quality_status` | `passed`, `source_text_too_short`, or `failed_too_short` |

## Run in Google Colab

### 1. Select a GPU

In Colab, select **Runtime → Change runtime type → T4 GPU**.

### 2. Install dependencies

```python
!pip -q install -U transformers sentencepiece accelerate
```

### 3. Mount Google Drive

```python
from google.colab import drive
drive.mount("/content/drive")
```

### 4. Run the script

Upload the Python script and source CSV to Drive, then run:

```python
!python /content/drive/MyDrive/path/to/colab_t4_title_content_summarizer.py \
    --source /content/drive/MyDrive/path/to/clean_data.csv \
    --destination /content/drive/MyDrive/AI_Agent_Output/news_with_summaries.csv
```

Optional settings:

```text
--batch-size 4       Generation batch size; lower to 2 if GPU memory runs out
--checkpoint-every 25 Save progress after this many processed articles
--limit 10           Process only a small number of articles for testing
```

For example, add `--limit 10` to test the script before processing the full dataset.

## Checkpointing and resuming

The script writes results to the destination CSV and periodically flushes them to disk. If rerun with the same source and destination, it skips rows it believes have already been completed.

**Important:** Resume progress is currently determined by counting physical lines in the output CSV. If CSV fields contain embedded newlines, that count may not match the number of completed article records. Check the output before relying on resume for CSVs with multiline fields.

The source CSV is opened for reading and is not modified.

## Script

[`colab_t4_title_content_summarizer.py`](./colab_t4_title_content_summarizer.py)