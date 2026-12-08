# Training, validation and test data

## Notebook split summary

[`summary.json`](./summary.json) records the split sizes and class distribution reported by the saved execution of `I:\Ollama\Copy_of_RoBERTa_V3_Focal_RDrop_4Epochs.ipynb`.
The 11-class dataset contains 54,835 articles: 43,891 train, 5,469 validation, and 5,475 test rows. The notebook reports zero removed rows and no article-ID or group-ID overlap between splits.

The notebook created the split CSVs in Google Drive at `MyDrive/V3/Merged_11_Class_Dataset/`. The CSV files are not present in this local folder; the JSON is a metadata summary, not a reconstruction of those rows.

## Separate local pipeline

The training code in [`../Model/`](../Model/) has its own configuration and split-preparation flow. Its `Model/config.json` points to a different labeled source and specifies `microsoft/deberta-v3-base`. Do not treat its settings or generated splits as the RoBERTa notebook experiment.
