<div align="center">

# 📰 Scraped News Data Preprocessing

### A complete, auditable, pipeline for cleaning scraped news articles

*Turn messy scraped data into clean, validated, NLP-ready datasets, without losing a single raw value.*

![Python](https://img.shields.io/badge/Python-3.9%2B-3776AB?logo=python&logoColor=white)
![pandas](https://img.shields.io/badge/pandas-2.0%2B-150458?logo=pandas&logoColor=white)
![Jupyter](https://img.shields.io/badge/Jupyter-Notebook-F37626?logo=jupyter&logoColor=white)
![NLP Ready](https://img.shields.io/badge/Output-NLP%20Ready-success)
![Level](https://img.shields.io/badge/Level-Beginner%20to%20Intermediate-blue)

</div>



## 🔎 Overview

Web scrapers rarely return perfect data. The same news story can show up with different column names, HTML tags inside the text, broken timestamps, duplicate URLs, or an empty article body.

This notebook shows a **step-by-step, reproducible workflow** to turn raw scraped news records into trustworthy data for downstream **NLP / ML** work such as embeddings, classification, clustering, and search.





---

## 🗂️ Dataset Schema

### Input (logical fields)

| Canonical field | Meaning | Accepted aliases |
|---|---|---|
| `news_url` | Link to the article | `url`, `article_url`, `shared_url`, `source_url`, `link`, `news_link` |
| `title` | Article headline | `headline`, `article_title`, `news_title` |
| `published_time` | Publication time | `time`, `date`, `published`, `published_date`, `publication_time`, `datetime`, `timestamp` |
| `author` | Writer or byline | `writer`, `byline`, `article_author`, `authors` |
| `content` | Article body | `text`, `article_content`, `body`, `article_text`, `full_text`, `news_content` |

Extra columns (such as `category` or `scraped_at`) are **kept**, not dropped.









<div align="center">

⭐ If this helped you, please **star the repo**. Contributions and suggestions are welcome!

</div>
