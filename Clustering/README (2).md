# News Embedding and Clustering

This project groups news articles into topics. It cleans the text, converts each article into an embedding using BGE, and clusters the embeddings with KMeans. It runs on Google Colab and saves everything to Google Drive, 

## What it does

1. Cleans the news text and removes bad or duplicate rows
2. Creates embeddings with `BAAI/bge-base-en-v1.5` (768 dimensions)
3. Runs KMeans for K = 11 to 14
4. Picks the best K using the cosine silhouette score
5. Saves the clustered data, the model, and a cosine distance heatmap



## How to run

1. Open the notebook in Google Colab (GPU runtime is recommended)
2. Upload the CSV to the Drive folder above
3. Run the cells in order: mount Drive, install packages, config, cleaning, embeddings, clustering

If Colab disconnects, run the same cells again. Finished steps are skipped automatically.

Install the packages:

```bash
pip install numpy pandas scikit-learn torch sentence-transformers matplotlib seaborn joblib threadpoolctl psutil
```

## Cleaning rules

Rows are removed and saved to `excluded_rows.csv` with a reason:

- `missing_text`: title or summary is empty
- `failed_summary_quality`: summary quality check failed
- `short_or_nontext_summary`: fewer than 10 words
- `exact_title_summary_duplicate`: same title and summary as another row

The cleaning step also removes HTML, links, and common website boilerplate text.

## Embeddings

Each article is turned into a vector of 768 numbers. Long articles are split into chunks, embedded, and averaged. 
## Clustering

KMeans is run for each K. These metrics are saved for every K:

- Silhouette (cosine): higher is better, used to choose the best K
- Davies-Bouldin: lower is better
- Calinski-Harabasz: higher is better

## Output

Results are saved in:

```
My Drive/Embedding&Clustering_1/KMeans_V5_BGE_Only/runs/resume_<hash>/
