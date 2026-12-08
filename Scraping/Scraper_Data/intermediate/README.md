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

| Column | Description | Missing rows | Missing % |
| --- | --- | ---: | ---: |
| `title` | Article headline or title. | 8861 | 13.9038% |
| `publish_date` | Recorded publication date; formats and time zones have not been validated. | 41360 | 64.8978% |
| `author` | Recorded article author or byline. | 17609 | 27.6302% |
| `content` | Scraped article text; completeness and accuracy have not been validated. | 8852 | 13.8896% |
| `link` | Recorded article URL; reachability has not been checked. | 30547 | 47.9311% |
| `scraped_at` | Recorded scraping timestamp; formats and time zones have not been validated. | 30547 | 47.9311% |
| `status` | Scraper status value; meanings depend on the scraper implementation. | 30547 | 47.9311% |
| `error` | Recorded scraping error or diagnostic text. | 54879 | 86.1104% |
| `source` | Recorded source identifier; values are preserved as stored. | 33184 | 52.0689% |
| `origin` | Recorded origin identifier; its distinction from source requires scraper context. | 33184 | 52.0689% |
| `time` | Additional time field; exact meaning and format require scraper context. | 33184 | 52.0689% |

## Duplicate indicators

| Field | Non-empty rows | Unique values | Repeated rows beyond first occurrence |
| --- | ---: | ---: | ---: |
| `title` | 54870 | 40962 | 13908 |
| `link` | 33184 | 31107 | 2077 |

These are exact, case-sensitive comparisons of non-empty field values. They do not establish that entire rows or article contents are duplicates. No records were removed.

## Source, origin and status distributions

### `source`

Unique non-empty values: 60. Missing rows: 33184. Showing up to 20 most frequent non-empty values.

| Value | Rows |
| --- | ---: |
| ProPakistani | 3764 |
| Bolnews.com | 3583 |
| Khaleej Times | 3549 |
| Gulf News: Latest UAE news, Dubai news, Business, travel news, Dubai Gold rate, prayer time, cinema | 3451 |
| The Nation | 3443 |
| Arabnews.com | 2866 |
| TechCrunch | 2619 |
| MIT Technology Review | 1825 |
| The Express Tribune | 990 |
| WIRED | 891 |
| New York Post | 737 |
| Sky Sports | 642 |
| Cricinfo | 532 |
| California Post | 214 |
| Business Recorder | 193 |
| The Washington Post | 154 |
| ScienceDaily | 136 |
| The Verge | 121 |
| Dawn | 100 |
| dw.com | 98 |

### `origin`

Unique non-empty values: 20999. Missing rows: 33184. Showing up to 20 most frequent non-empty values.

| Value | Rows |
| --- | ---: |
| https://gulfnews.com/about-gulf-news/privacy-policy | 4 |
| https://gulfnews.com/entertainment/avengers-doomsday-is-cilian-murphy-doctor-doom-and-not-robert-downey-jr-fan-theories-run-wild-1.500762753 | 4 |
| https://gulfnews.com/sport/cricket/vaibhav-sooryavanshi-destined-to-become-indias-all-format-star-says-his-childhood-coach-1.500763161 | 4 |
| https://gulfnews.com/sport/paris-fury-retracts-claim-tyson-was-diagnosed-with-schizophrenia-1.500764000 | 4 |
| https://gulfnews.com/world/offbeat/japans-mascot-mania-draws-thousands-to-tokyo-event-1.500756074 | 4 |
| https://nypost.com/2026/11/27/betting/novig-promo-code-nypost-collect-50-in-trade-credits-with-sydney-sweeney-for-nfl-week-12 | 4 |
| https://nypost.com/2026/11/27/betting/polymarket-promo-code-nypmax1-deposit-10-get-25-for-broncos-vs-steelers-on-black-friday | 4 |
| https://nypost.com/2026/11/27/business/la-brewery-reveals-opening-of-fourth-location-in-santa-monica | 4 |
| https://nypost.com/2026/11/27/shopping/vibration-plates-hit-70-for-black-friday-i-felt-shock-benefits | 4 |
| https://nypost.com/2026/11/27/sports/brittany-mahomes-shreds-referees-after-crucial-call-harms-chiefs-in-tough-bills-loss | 4 |
| https://nypost.com/2026/11/27/sports/bruins-hockey-fan-elbows-son-puck-scramble-nhl-game | 4 |
| https://nypost.com/2026/11/27/sports/eagles-fan-thrashes-2-cowboys-supporters-in-brutal-thanksgiving-brawl | 4 |
| https://nypost.com/2026/11/27/sports/jackson-powers-johnson-potentially-serious-injury-practice | 4 |
| https://nypost.com/2026/11/27/sports/rams-postseason-forecast-win-streak-nfc-race | 4 |
| https://nypost.com/2026/11/27/sports/wwe-survivor-series-charlotte-flair-found-the-wwe-connection-she-longed | 4 |
| https://nypost.com/2026/11/27/us-news/bizarre-new-details-reveal-mysterious-nyc-mole-peoples-routine-in-the-sewers-sources | 4 |
| https://nypost.com/2026/11/27/us-news/california-shoppers-camp-out-overnight-for-black-friday-megadeals | 4 |
| https://nypost.com/2026/11/27/us-news/hackers-breach-us-air-force-flagship-cloud-one-computing-platform | 4 |
| https://nypost.com/2026/11/27/us-news/man-dramatically-jumps-out-of-burning-two-story-home-after-barricading-himself-inside-wild-video | 4 |
| https://nypost.com/2026/11/27/us-news/wild-excuse-husband-gave-for-fatal-shooting-of-wife-he-fought-with-over-kids-christmas-gifts | 4 |

### `status`

Unique non-empty values: 3. Missing rows: 30547. Showing up to 20 most frequent non-empty values.

| Value | Rows |
| --- | ---: |
| success | 24332 |
| failed | 8531 |
| not_found | 321 |

## Read the dataset in Python

Install pandas if needed (`pip install pandas`). Run this example from this folder. Chunking limits memory use for this large CSV.

```python
import pandas as pd

total_rows = 0
for chunk in pd.read_csv(
    "new_data_all_combined.csv",
    encoding="utf-8-sig",
    dtype=str,
    keep_default_na=False,
    chunksize=5000,
):
    total_rows += len(chunk)
print(total_rows)
```

## Interpretation and limitations

- Each parsed CSV record is counted as one article row; this is not a count of verified unique articles.
- Missing means an empty or whitespace-only field. Literal values such as null, None or NaN are not treated as missing.
- Duplicate checks use exact case-sensitive title and link strings, without trimming or URL normalization; empty values are excluded.
- Repeated titles or links do not establish full-row duplicates. Full-row duplicate detection was not performed.
- Column descriptions are inferred from names; dates, content quality, language, labels, provenance and usage rights were not independently validated.
- All fields were read as text with UTF-8 CSV parsing. Quoted commas and embedded newlines are handled as CSV records.
- Category distributions contain at most the 20 most frequent non-empty values per field.
- The source CSV was read only and was not modified.
- Before analysis or model training, inspect status values, missing content and repeated records; determine suitable cleaning rules from the scraper context.
- If used for machine learning, deduplicate before splitting data to reduce leakage. No train/test split or training was performed for this profile.
- The pandas example is illustrative and was not executed in this environment.
