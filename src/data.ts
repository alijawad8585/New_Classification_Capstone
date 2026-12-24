export const SAMPLES = [
  {
    name: 'Chip race',
    title: 'Chipmaker unveils AI accelerator promising twice the training speed',
    summary:
      'The company said its new data-center processor doubles performance for large language model training while cutting power use, as cloud providers race to expand AI capacity.',
  },
  {
    name: 'Ransomware',
    title: 'Hospital network hit by ransomware attack, patient records exposed',
    summary:
      'Investigators said attackers encrypted systems across several facilities and leaked personal data after the hospital refused to pay, prompting warnings to change passwords.',
  },
  {
    name: 'Budget',
    title: 'National Assembly passes federal budget amid opposition walkout in Islamabad',
    summary:
      'Lawmakers approved the new fiscal plan with higher tax targets agreed with the IMF, while opposition parties boycotted the session and called the measures anti-people.',
  },
  {
    name: 'Final',
    title: 'Underdogs stun champions in penalty shootout to reach the final',
    summary:
      'After a 1-1 draw through extra time, the goalkeeper saved two spot kicks to send the team into its first championship final in two decades.',
  },
  {
    name: 'Mars',
    title: 'Rover finds organic molecules in ancient Martian lakebed',
    summary:
      'Scientists said samples drilled from sedimentary rock contain carbon compounds that could help reveal whether the planet once supported microbial life.',
  },
]

export const METRICS = [
  { label: 'Test accuracy', value: '92.73%' },
  { label: 'Test macro F1', value: '92.67%' },
  { label: 'Best val. macro F1', value: '92.36%' },
]

export const SPLITS = [
  { label: 'Train', value: 43891 },
  { label: 'Validation', value: 5469 },
  { label: 'Test', value: 5475 },
]

export const PIPELINE = [
  { title: 'Collect', folder: 'Scraping/', text: 'Async RSS and sitemap discovery with article extraction.' },
  { title: 'Clean', folder: 'Processed_Data/', text: 'Normalization, schema validation and deduplication.' },
  { title: 'Summarize', folder: 'summarization/', text: 'BART-large-CNN with chunking for long articles.' },
  { title: 'Cluster', folder: 'Clustering/', text: 'Embeddings with K-Means, DBSCAN and HDBSCAN experiments.' },
  { title: 'Label', folder: 'Cluster_Data/', text: 'LLM-assisted cluster labelling into a topic taxonomy.' },
  { title: 'Train', folder: 'Model/', text: 'RoBERTa V3 fine-tuned on title + summary, 11 classes.' },
]
