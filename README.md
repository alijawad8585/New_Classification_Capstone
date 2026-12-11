# News Classification Project

An experimental, end-to-end workspace for collecting and preparing news articles, generating summaries, exploring clusters, and training news classification models. The repository contains standalone scripts, notebooks, intermediate datasets, and experiment reports;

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


