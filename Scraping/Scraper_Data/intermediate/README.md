# Combined Articles Dataset

This README documents `new_data_all_combined.csv`. The profile was computed from the complete CSV on 2026-12-06. Other CSV files in this folder are outside this profile.

## Overview

- Article rows: **63,731** (excluding the header).
- Columns: **11**.
- File size: **590,123,293 bytes (562.79 MiB)**.
- Machine-readable profile: [new_data_all_combined_summary.json](new_data_all_combined_summary.json).
- Format: comma-separated CSV, read using UTF-8; all fields are treated as text.

## Columns and missing values

Descriptions are inferred from column names. Missing fields are empty or whitespace-only.

| Column | Description 
| --- | --- | ---: | ---: |
| `title` | Article headline or title. 
| `publish_date` | Recorded publication date; formats and time zones have not been validated.
| `author` | Recorded article author or byline. 
| `content` | Scraped article text; completeness and accuracy have not been validated. 
| `link` | Recorded article URL; reachability has not been checked. 
| `scraped_at` | Recorded scraping timestamp; formats and time zones have not been validated. 
| `status` | Scraper status value; meanings depend on the scraper implementation. 
| `error` | Recorded scraping error or diagnostic text. 
| `source` | Recorded source identifier; values are preserved as stored. 
| `origin` | Recorded origin identifier; its distinction from source requires scraper context. 
| `time` | Additional time field; exact meaning and format require scraper context.
