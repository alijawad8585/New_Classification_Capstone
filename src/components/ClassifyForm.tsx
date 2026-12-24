import { useState, type FormEvent } from 'react'
import { Loader2, Sparkles } from 'lucide-react'
import { LIMITS } from '../../shared/labels'
import { SAMPLES } from '../data'

type Props = {
  onSubmit: (title: string, summary: string) => void
  pending: boolean
  error: string | null
}

export function ClassifyForm({ onSubmit, pending, error }: Props) {
  const [title, setTitle] = useState('')
  const [summary, setSummary] = useState('')

  const valid = title.trim().length >= LIMITS.titleMin && summary.trim().length >= LIMITS.summaryMin

  function handleSubmit(e: FormEvent) {
    e.preventDefault()
    if (valid && !pending) onSubmit(title.trim(), summary.trim())
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="flex h-full flex-col gap-5 rounded-xl border border-border bg-surface p-5 md:p-6"
    >
      <div className="flex flex-col gap-2">
        <span className="text-sm font-medium">Try a sample</span>
        <div className="flex flex-wrap gap-2">
          {SAMPLES.map((s) => (
            <button
              key={s.name}
              type="button"
              onClick={() => {
                setTitle(s.title)
                setSummary(s.summary)
              }}
              className="rounded-full border border-border px-3 py-1 text-sm text-muted transition-colors hover:border-primary hover:text-primary"
            >
              {s.name}
            </button>
          ))}
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="title" className="text-sm font-medium">
          Title
        </label>
        <input
          id="title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          maxLength={LIMITS.titleMax}
          placeholder="Headline of the article"
          className="rounded-lg border border-border bg-background px-3 py-2.5 outline-none transition-colors placeholder:text-muted/70 focus:border-primary focus:ring-2 focus:ring-primary/20"
        />
      </div>

      <div className="flex flex-1 flex-col gap-2">
        <div className="flex items-baseline justify-between">
          <label htmlFor="summary" className="text-sm font-medium">
            Summary
          </label>
          <span className="font-mono text-xs text-muted">
            {summary.length}/{LIMITS.summaryMax}
          </span>
        </div>
        <textarea
          id="summary"
          value={summary}
          onChange={(e) => setSummary(e.target.value)}
          maxLength={LIMITS.summaryMax}
          rows={7}
          placeholder="A few sentences summarizing the article"
          aria-describedby="summary-hint"
          className="min-h-40 flex-1 resize-y rounded-lg border border-border bg-background px-3 py-2.5 leading-relaxed outline-none transition-colors placeholder:text-muted/70 focus:border-primary focus:ring-2 focus:ring-primary/20"
        />
        <p id="summary-hint" className="text-xs text-muted">
          At least {LIMITS.summaryMin} characters. Longer summaries give more confident results.
        </p>
      </div>

      {error && (
        <p role="alert" className="rounded-lg bg-danger/10 px-3 py-2 text-sm text-danger">
          {error}
        </p>
      )}

      <div className="flex items-center gap-3">
        <button
          type="submit"
          disabled={!valid || pending}
          className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg bg-primary px-4 py-2.5 font-medium text-primary-foreground transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {pending ? (
            <Loader2 className="size-4 animate-spin" aria-hidden="true" />
          ) : (
            <Sparkles className="size-4" aria-hidden="true" />
          )}
          {pending ? 'Classifying…' : 'Classify article'}
        </button>
        <button
          type="button"
          onClick={() => {
            setTitle('')
            setSummary('')
          }}
          className="rounded-lg border border-border px-4 py-2.5 text-muted transition-colors hover:text-foreground"
        >
          Clear
        </button>
      </div>
    </form>
  )
}
