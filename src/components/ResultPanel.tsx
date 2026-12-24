import { LABELS, type ClassifyResult } from '../../shared/labels'

const pct = (n: number) => `${(n * 100).toFixed(1)}%`

export function ResultPanel({ result, pending }: { result: ClassifyResult | null; pending: boolean }) {
  return (
    <section
      aria-live="polite"
      aria-busy={pending}
      aria-label="Classification result"
      className="flex h-full flex-col gap-6 rounded-xl border border-border bg-surface p-5 md:p-6"
    >
      {result ? (
        <div className={`flex flex-col gap-2 transition-opacity ${pending ? 'opacity-50' : ''}`}>
          <p className="font-mono text-xs uppercase tracking-widest text-muted">Predicted topic</p>
          <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
            <h2 className="text-balance text-2xl font-semibold tracking-tight md:text-3xl">{result.label}</h2>
            <span className="font-mono text-2xl text-primary">{pct(result.confidence)}</span>
          </div>
          <p className="text-pretty leading-relaxed text-muted">{result.rationale}</p>
          {result.keywords.length > 0 && (
            <ul className="flex flex-wrap gap-2 pt-1" aria-label="Key cues">
              {result.keywords.map((k) => (
                <li key={k} className="rounded-md bg-primary-soft px-2 py-0.5 text-sm text-primary">
                  {k}
                </li>
              ))}
            </ul>
          )}
        </div>
      ) : (
        <div className="flex flex-col gap-2">
          <p className="font-mono text-xs uppercase tracking-widest text-muted">Predicted topic</p>
          <h2 className="text-2xl font-semibold tracking-tight text-muted/60">
            {pending ? 'Reading the article…' : 'Waiting for an article'}
          </h2>
          <p className="leading-relaxed text-muted">The score for every category will appear below.</p>
        </div>
      )}

      <ol className="flex flex-col gap-2.5" aria-label="Scores per category">
        {(result?.scores ?? LABELS.map((label) => ({ label, probability: 0 }))).map((s, i) => {
          const top = result && i === 0
          return (
            <li key={s.label} className="flex flex-col gap-1">
              <div className="flex items-baseline justify-between gap-3 text-sm">
                <span className={top ? 'font-medium' : 'text-muted'}>{s.label}</span>
                <span className="font-mono text-xs text-muted">{result ? pct(s.probability) : '—'}</span>
              </div>
              <div className="h-1.5 overflow-hidden rounded-full bg-background">
                <div
                  key={result ? `${result.latencyMs}-${s.label}` : s.label}
                  className={`bar-grow h-full rounded-full ${top ? 'bg-primary' : 'bg-primary/35'}`}
                  style={{ width: `${Math.max(s.probability * 100, result ? 1 : 0)}%`, animationDelay: `${i * 40}ms` }}
                />
              </div>
            </li>
          )
        })}
      </ol>

      {result && (
        <p className="mt-auto font-mono text-xs text-muted">
          {result.model} · {result.latencyMs} ms
        </p>
      )}
    </section>
  )
}
