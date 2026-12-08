# News Classification Project

An experimental, end-to-end workspace for collecting and preparing news articles, generating summaries, exploring clusters, and training news classification models. The repository contains standalone scripts, notebooks, intermediate datasets, and experiment reports; it is not currently packaged as a single one-command pipeline.

## Project workflow

```text
News sources
    ↓
Article collection and cleaning
    ↓
Summarization and semantic clustering
    ↓
Cluster review / label preparation
    ↓
Model training and evaluation
```

The stages are run independently. Some notebooks were developed for Google Colab and use paths or data that are not available in every environment; review their configuration before running them.

## Repository structure

| Path | Contents |
| --- | --- |
| `Scraping/` | Article-collection scripts, link lists, scraped articles, and intermediate datasets. |
| `Processed_Data/` | Cleaned article data, its processing script, and dataset metadata. |
| `summarization/` | BART-based summarization notebooks and scripts, plus generated summaries. |
| `Clustering/` | Embedding utilities, K-Means/DBSCAN/HDBSCAN notebooks, and clustering helpers. |
| `Cluster_Data/` | Cluster-labeling notebooks, discovery samples, and human-audit metadata. |
| `Model/` | Model-training notebooks and the model-specific Python requirements. |
| `Model_Result/` | Recorded experiment metrics and result metadata. |
| `Train-Test_Data/` | Split and class-distribution summaries. The split CSVs described by the metadata are not present here. |
| `Clean_data/` | Reserved for clean-data assets. |

## Model results

The saved RoBERTa V3 experiment report records the following results for an 11-class news-classification task using title and summary text:

| Metric | Recorded result |
| --- | ---: |
| Best validation macro F1 | 92.3611% |
| Test accuracy | 92.7306% |
| Test macro F1 | 92.6653% |

These are results reported by the saved notebook and described in [`Model_Result/README.md`](Model_Result/README.md); they have not been independently recomputed from the local data files. The notebook selected its checkpoint using validation macro F1. The split metadata describes 54,835 articles, but the corresponding train, validation, and test CSV files are not included in `Train-Test_Data/`.

## Setup

Clone the repository:

```bash
git clone https://github.com/alijawad8586/new_classification_project.git
cd new_classification_project
```

The model notebooks use dependencies listed in [`Model/requirements.txt`](Model/requirements.txt). Install a PyTorch build compatible with your Python version and CUDA environment before installing the remaining packages:

```bash
pip install -r Model/requirements.txt
```

The scraper and summarization workflows have additional dependencies and setup instructions in their respective folders. For summarization, start with [`summarization/Summarization/README.md`](summarization/Summarization/README.md). Colab notebooks may require mounting Drive and updating input/output paths.

## Data and responsible use

The published repository intentionally excludes article datasets, generated summaries, and saved notebook outputs that may contain article text. This includes CSV/JSONL data files and generated summary JSON. The code and notebooks remain available, but workflows that consume those datasets require separately obtained input files. Before scraping or redistributing any data, confirm that you have the necessary rights and follow each source's terms, robots instructions, and applicable laws. The presence of code or metadata in this project does not grant permission to republish article content.

## Reproducibility notes

- Inspect notebook configuration cells and update machine-specific paths before execution.
- Keep training, validation, and test groups separate. Use validation data for model selection and reserve the test split for final evaluation.
- Review per-class metrics and label quality in addition to aggregate scores.
- Record data versions, model checkpoints, package versions, and random seeds when reproducing an experiment.

## License

Check the licenses of the individual datasets, models, and third-party resources before reuse. No redistribution rights for scraped article text are implied by this repository.
