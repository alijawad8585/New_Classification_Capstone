<div align="center">

# News Classification Capstone

### End-to-end news collection, summarization, semantic clustering, and transformer classification

[![Python](https://img.shields.io/badge/Python-3.10%2B-3776AB?style=for-the-badge&logo=python&logoColor=white)](https://www.python.org/)
[![Jupyter](https://img.shields.io/badge/Jupyter-Notebook-F37626?style=for-the-badge&logo=jupyter&logoColor=white)](https://jupyter.org/)
[![PyTorch](https://img.shields.io/badge/PyTorch-EE4C2C?style=for-the-badge&logo=pytorch&logoColor=white)](https://pytorch.org/)
[![Transformers](https://img.shields.io/badge/Hugging%20Face-Transformers-FFD21E?style=for-the-badge&logo=huggingface&logoColor=black)](https://huggingface.co/docs/transformers/)
[![scikit-learn](https://img.shields.io/badge/scikit--learn-F7931E?style=for-the-badge&logo=scikitlearn&logoColor=white)](https://scikit-learn.org/)

</div>

---

## Overview

An experimental, end-to-end workspace for collecting and preparing news articles, generating summaries, exploring clusters, and training news-classification models. The repository contains standalone scripts, notebooks, experiment requirements, and summary metadata; large datasets, trained checkpoints, and some result files are intentionally excluded.

---

## Project workflow

```text
News sources
    │
    ▼
Article collection and cleaning          (Scraping/, Processed_Data/)
    │
    ▼
Summarization and semantic clustering    (summarization/, Clustering/)
    │
    ▼
Cluster review / label preparation       (Cluster_Data/)
    │
    ▼
Model training and evaluation            (Model/, Model_Result/)
```

The stages are run independently. Some notebooks were developed for Google Colab and use paths or data that are not available in every environment; review their configuration before running them.

---

## Results snapshot

The saved experiment documentation records the following results for an 11-class news-classification task using **title + summary** text:

| Metric | Recorded result |
| --- | ---: |
| Best validation macro F1 | 92.3611% |
| Test accuracy | 92.7306% |
| Test macro F1 | 92.6653% |

> These values are notebook-reported results preserved in the experiment metadata. The underlying split CSVs, checkpoints, and result JSON files are not included in this repository, so the scores have not been independently recomputed here. See [`Model_Result/README.md`](Model_Result/README.md) for context.

---

## What's included

### Data collection & preparation

- **`Scraping/`** — async news scraper (`main.py`) with RSS/sitemap discovery and article extraction, plus a legacy scraper.
- **`Processed_Data/`** — cleaning script (`clean_data.py`) and a detailed preprocessing README covering the dataset schema, normalization rules, and validation workflow.
- **`summarization/`** — BART-large-CNN summarization scripts and notebooks (`Summarization/`), plus cluster-labeling material (`cluster_label/`). Supports chunked summarization for long articles and repeatable generation settings.

### Clustering & labeling

- **`Clustering/`** — embedding utilities and notebooks for K-Means, DBSCAN, and HDBSCAN experiments, including a semantic-feature version and helper/test modules.
- **`Cluster_Data/`** — Groq cluster-labeling notebook and labeling runs.

### Modeling

- **`Model/`** — training and experimentation notebooks:
  - `experminent_6.ipynb`
  - `Experiment.ipynb`
  - `Experiement.ipynb`
  - `model_training.ipynb`
  - `requirements.txt` (torch, transformers, tokenizers, accelerate, sentencepiece, huggingface-hub, scikit-learn, numpy, pandas, matplotlib, tqdm)
- **`Model_Result/`** — experiment summary notes (`README.md`) and placeholders for result/checkpoint artifacts.
- **`Train-Test_Data/`** — split documentation and `.gitkeep` placeholders; the actual split CSVs are not present.

---

## Repository structure

```text
.
├── Scraping/                 # Article collection scripts and legacy scraper
├── Processed_Data/           # Cleaning script + preprocessing guide
├── summarization/
│   ├── cluster_label/        # Summaries_data notebook and README
│   └── Summarization/        # BART summarization scripts, notebooks, README
├── Clustering/
│   ├── Embedding/            # Clustering notebook
│   ├── notebooks/            # K-Means, DBSCAN, HDBSCAN notebooks + helpers/tests
│   └── README*.md
├── Cluster_Data/
│   └── labeling_runs/Groq/   # Groq K=13 labeling run
├── Model/                    # Model training notebooks + requirements.txt
├── Model_Result/             # Result metadata and checkpoints placeholder
├── Train-Test_Data/          # Split metadata placeholder
├── .gitignore
└── README.md
```

---

## Getting started

### Clone

```bash
git clone https://github.com/alijawad8585/New_Classification_Capstone.git
cd New_Classification_Capstone
```

### Install dependencies

The model notebooks use dependencies listed in [`Model/requirements.txt`](Model/requirements.txt). Install a PyTorch build compatible with your Python version and CUDA environment first, then install the remaining packages:

```bash
pip install -r Model/requirements.txt
```

The scraper and summarization workflows have additional dependencies and setup notes in their respective folders. For summarization, start with [`summarization/Summarization/README.md`](summarization/Summarization/README.md). For preprocessing details, see [`Processed_Data/README.md`](Processed_Data/README.md).

### Running notebooks

1. Review the notebook configuration for local/Drive paths.
2. Provide the required input CSVs locally (they are intentionally not committed).
3. Run stages in order: scraping → preprocessing → summarization → clustering → labeling → modeling → evaluation.

---

## Notes & limitations

- Datasets, trained weights, and most generated result artifacts are excluded via `.gitignore` or not committed due to size/privacy.
- Several notebooks were built for Google Colab and may mount Drive or reference Colab-only paths.
- Recorded metrics are preserved as documented results, not freshly reproduced in this repository.
- No license file is included in this repository; add one before redistributing.
