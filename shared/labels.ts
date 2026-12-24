export const LABELS = [
  'Technology, AI & Digital Innovation',
  'Business & Finance',
  'Crime & Public Safety',
  'Cybersecurity & Digital Safety',
  'Entertainment & Culture',
  'Health & Wellness',
  'Pakistan Politics & Government',
  'Science & Space',
  'Shopping & Consumer Deals',
  'Sports & Competitions',
  'US Politics & Government',
] as const

export type Label = (typeof LABELS)[number]

export type LabelScore = { label: Label; probability: number }

export type ClassifyResult = {
  label: Label
  confidence: number
  scores: LabelScore[]
  rationale: string
  keywords: string[]
  model: string
  latencyMs: number
}

export const LIMITS = {
  titleMin: 3,
  titleMax: 300,
  summaryMin: 20,
  summaryMax: 6000,
} as const
