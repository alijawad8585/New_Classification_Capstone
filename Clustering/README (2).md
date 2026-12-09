# BGE V5 — Semantic Embedding & KMeans Clustering

Research experiment documentation | News article processing pipeline




### Embedding model
`BAAI/bge-base-en-v1.5`, loaded through `SentenceTransformer`, is a pretrained Transformer-based English dense text encoder. The notebook uses inference, not fine-tuning. It produces 768-dimensional semantic vectors 

The three input views are combined title and summary, cleaned title, and summary body (repeated headline removed where applicable). Long inputs are split according to the tokenizer's available token budget. Each chunk is encoded and normalized; its vector is weighted by token count, summed per article, and L2-normalized. The actual run uses Tesla T4, GPU batch size 32, 1,024-row checkpoints, float32 storage, OOM batch-size reduction and validated reusable caches.

### Why BGE?
A design rationale is that semantic vectors can capture meaning beyond exact keyword overlap. Normalized vectors enable cosine comparisons, and an English encoder matches the intended English news use case. The notebook does not benchmark BGE against other embedding models; superiority over alternatives is not established.



## 3. Why KMeans and Spherical KMeans?
KMeans is a scalable unsupervised centroid baseline when topic labels are unavailable. Standard KMeans minimizes squared Euclidean distances. Spherical KMeans instead assigns a unit-normalized article vector to the centroid with highest cosine similarity, then normalizes the sum of assigned vectors. This matches the angular geometry of normalized BGE representations. The notebook implements its own SphericalKMeans class; it is not another neural network.

For unit vectors x and c, cosine similarity is x·c. Assignment maximizes x·c; the objective sums 1 − x·c over assigned rows. Pilot fits use k-means++ initialization, and full fits start from pilot centroids. Maximum iterations are 300; unchanged assignments stop fitting.

## 4. Experimental design
Nine feature/algorithm variants × K={12,13,14,15} = 36 pilot configurations. Pilot fit uses 12,000 rows and 2,000 comparison rows. Five finalists are fit on all 64,392 cleaned rows; a separate fixed 3,000-row comparison sample is included in these fits, so it is not an independent holdout. Native metrics use 2,500 sampled rows. Selection uses common raw-BGE cosine silhouette; candidates within 0.002 of the best favor higher ARI and lower imbalance.



Hard exclusions: 112 exact title-summary duplicates, 38 short/nontext summaries, 4 failed summaries, 4 missing text. Outlier exclusion uses cluster-specific robust median/MAD and IQR thresholds with relative centroid margin. Moderate outliers are flagged, not automatically removed. No outlier recovery is performed.

### Cluster distribution
| Cluster ID | Retained articles |
|---|---:|
| 0 | 5,743 |
| 1 | 7,177 |
| 2 | 5,404 |
| 3 | 5,539 |
| 4 | 4,860 |
| 5 | 3,258 |
| 6 | 3,542 |
| 7 | 4,810 |
| 8 | 5,940 |
| 9 | 3,062 |
| 10 | 6,283 |
| 11 | 4,118 |
| 12 | 4,623 |

## 6. Output artefacts

**Cluster_Data/**: `cluster_data.csv`, `noise_articles.csv`, `all_assignments_audit.csv`, `review_candidates.csv`, `cluster_profiles.csv`, `representative_articles.csv`, `pilot_experiments.csv`, `parameter_experiments.csv`, `summary.json`, `FINAL_KMEANS_RESEARCH_SUMMARY.json`.

**Clustering/**: `kmeans.joblib`, `outlier_thresholds.json`.

**figures/**: `final_comparison.png`, `cluster_sizes.png`, `margin_distribution.png`.

