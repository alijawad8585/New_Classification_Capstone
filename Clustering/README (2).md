# BGE V5 — Semantic Embedding & KMeans Clustering

Research experiment documentation | News article processing pipeline




### Embedding model
`BAAI/bge-base-en-v1.5`, loaded through `SentenceTransformer`, is a pretrained Transformer-based English dense text encoder. The notebook uses inference, not fine-tuning. It produces 768-dimensional semantic vectors rather than summaries or class labels. The notebook does not print the internal layer count, attention heads or model-defined pooling configuration; those details require checking the pretrained model configuration separately.

The three input views are combined title and summary, cleaned title, and summary body (repeated headline removed where applicable). Long inputs are split according to the tokenizer's available token budget. Each chunk is encoded and normalized; its vector is weighted by token count, summed per article, and L2-normalized. The actual run uses Tesla T4, GPU batch size 32, 1,024-row checkpoints, float32 storage, OOM batch-size reduction and validated reusable caches.

### Why BGE?
A design rationale is that semantic vectors can capture meaning beyond exact keyword overlap. Normalized vectors enable cosine comparisons, and an English encoder matches the intended English news use case. The notebook does not benchmark BGE against other embedding models; superiority over alternatives is not established.

### Feature experiments
| Variant | Dimensions | Method |
|---|---:|---|
| `bge` | 768 | combined title and summary |
| `bge_title30` | 768 | L2 normalize 0.3 title + 0.7 summary |
| `bge_title50` | 768 | L2 normalize 0.5 title + 0.5 summary |
| `bge_pca50` | 50 | normalized PCA; explained variance 0.43780166 |
| `bge_pca100` | 100 | normalized PCA; explained variance 0.6077964 |
| `bge_hybrid` | 868 | normalized concatenation of sqrt(0.7)*BGE and sqrt(0.3)*normalized TF-IDF/SVD 100D |
| `bge_umap25` | 25 | UMAP cosine, 30 neighbors, min_dist 0.1 |
| `bge_umap50` | 50 | UMAP cosine, 30 neighbors, min_dist 0.1 |
| `bge_spherical` | 768 | alias of raw combined BGE matrix; no new embedding model |

## 3. Why KMeans and Spherical KMeans?
KMeans is a scalable unsupervised centroid baseline when topic labels are unavailable. Standard KMeans minimizes squared Euclidean distances. Spherical KMeans instead assigns a unit-normalized article vector to the centroid with highest cosine similarity, then normalizes the sum of assigned vectors. This matches the angular geometry of normalized BGE representations. The notebook implements its own SphericalKMeans class; it is not another neural network.

For unit vectors x and c, cosine similarity is x·c. Assignment maximizes x·c; the objective sums 1 − x·c over assigned rows. Pilot fits use k-means++ initialization, and full fits start from pilot centroids. Maximum iterations are 300; unchanged assignments stop fitting.

## 4. Experimental design
Nine feature/algorithm variants × K={12,13,14,15} = 36 pilot configurations. Pilot fit uses 12,000 rows and 2,000 comparison rows. Five finalists are fit on all 64,392 cleaned rows; a separate fixed 3,000-row comparison sample is included in these fits, so it is not an independent holdout. Native metrics use 2,500 sampled rows. Selection uses common raw-BGE cosine silhouette; candidates within 0.002 of the best favor higher ARI and lower imbalance.

| Finalist | K | Reference silhouette | ARI 
|---|---:|---:|---:|---:|
| bge_spherical | 12 | 0.053320 | 1.000000 
| bge_spherical | 13 | 0.055270 | 1.000000 |
| bge_spherical | 14 | 0.052508 | 1.000000 | 
| bge_spherical | 15 | 0.051072 | 1.000000 |
| bge | 12 | 0.052871 | 0.797647 | 

## 5. Selected results
| Metric | Value |
|---|---:|
| Hard exclusions | 158 |
| Strict semantic outliers removed | 33 |
| Final retained rows | 64,359 |
| Coverage of original | 99.7041% |
| Review flagged | 3,840 |
| Unflagged | 60,519 |
| Selected K | 13 |
| Reference cosine silhouette | 0.0552697107 |
| Filtered reference cosine silhouette | 0.0553236976 |
| Native cosine silhouette (seed 42, before filtering) | 0.0563781373 |
| Davies–Bouldin (seed 42, before) | 4.5452771692 |
| Calinski–Harabasz (seed 42, before) | 29.016866684 |
| Stability ARI | 1.0 |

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

**Clustering/**: `kmeans.joblib`, `outlier_thresholds.json`, `pca50.joblib`, `pca100.joblib`, `tfidf.joblib`, `svd.joblib`, `umap25.joblib`, `umap50.joblib`.

**figures/**: `final_comparison.png`, `cluster_sizes.png`, `pca_clusters.png`, `margin_distribution.png`.

**Processed_Data/**: `retained_embeddings.npy`.

Base embeddings and feature metadata are documented in `embedding_summary.json`. `clustering_summary.json` preserves all 36 pilot and five full experiments and three-seed metric reports. The final retained embedding matrix is 64,359 × 768. TF-IDF cluster profiles provide distinctive keywords and central, boundary and random examples for review, not verified topic labels.

## 7. Reproduction
Open the linked notebook in Colab, mount Drive, set `CSV_PATH` to the original summarised CSV, enable GPU if available, and execute the cells in order. Preserve input bytes, run settings and library versions to resume the same checkpoint identity. The recorded input was `/content/drive/MyDrive/news_with_summaries.csv`.

## 8. Defence limitations
- K=13 is the selected configuration among tested finalists, not a universal optimum.
- Silhouette is low, indicating weak separation; high retention does not prove semantic purity.
- ARI=1 measures agreement between two initializations, not ground-truth accuracy.
- The full-data evaluation is not an independent test set.
- No semantic topic validation, train/test split, supervised classification, or outlier recovery was completed in this notebook.
- This documentation is derived from saved notebook code and outputs, not a fresh execution or independent verification of saved arrays. Model internals not visible in the notebook are not invented.

## 9. Documentation package
`README.md`, `embedding_summary.json`, `clustering_summary.json`. No raw articles, embedding arrays or trained model binaries included.
