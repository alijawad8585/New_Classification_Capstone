# Cluster data

`labeling_runs/` contains the original Groq discovery samples, human-audit worksheet and run identity/keyword metadata.
The expected full labeled CSV and taxonomy are not present in this workspace.

The existing 13-cluster labeling notebook expects `imports/cluster_data_13_clusters.csv`.
The training configuration expects `labeling_runs/runs/a6470c0d2d800ccd9e9c/cluster_data_pseudolabelled_english_only_13_clusters.csv`.
These are missing dependencies, not generated artifacts.

Existing clustering assignments remain with their matching configurations and feature matrices under `Experiments/Clustering/`.
No run has been promoted to the PRD's final `cluster_data.csv`; review and select an appropriate run first.
