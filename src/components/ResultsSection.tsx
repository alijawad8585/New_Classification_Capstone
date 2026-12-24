import { LABELS } from '../../shared/labels'
import { METRICS, SPLITS } from '../data'

export function ResultsSection() {
  const total = SPLITS.reduce((s, x) => s + x.value, 0)

  return (
    <section id="results" aria-labelledby="results-heading" className="flex scroll-mt-24 flex-col gap-8">
      <div className="flex max-w-2xl flex-col gap-3">
        <p className="font-mono text-xs uppercase tracking-widest text-primary">Model results</p>
        <h2 id="results-heading" className="text-balance text-2xl font-semibold tracking-tight md:text-3xl">
          RoBERTa V3 on {total.toLocaleString()} articles
        </h2>
        <p className="text-pretty leading-relaxed text-muted">
          Notebook-reported metrics from the epoch-4 checkpoint, trained with focal loss and R-Drop on title + summary
          text.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="flex flex-col gap-6 rounded-xl border border-border bg-surface p-5 md:p-6">
          <dl className="grid grid-cols-3 gap-4">
            {METRICS.map((m) => (
              <div key={m.label} className="flex flex-col-reverse gap-1">
                <dt className="text-sm text-muted">{m.label}</dt>
                <dd className="font-mono text-xl font-medium md:text-2xl">{m.value}</dd>
              </div>
            ))}
          </dl>
          <div className="flex flex-col gap-3">
            <h3 className="text-sm font-medium">Data split</h3>
            <div className="flex h-2 overflow-hidden rounded-full" aria-hidden="true">
              {SPLITS.map((s, i) => (
                <div
                  key={s.label}
                  className={i === 0 ? 'bg-primary' : i === 1 ? 'bg-primary/50' : 'bg-primary/20'}
                  style={{ width: `${(s.value / total) * 100}%` }}
                />
              ))}
            </div>
            <ul className="flex flex-wrap gap-x-6 gap-y-1 text-sm">
              {SPLITS.map((s) => (
                <li key={s.label} className="text-muted">
                  {s.label} <span className="font-mono text-foreground">{s.value.toLocaleString()}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex flex-col gap-3 rounded-xl border border-border bg-surface p-5 md:p-6">
          <h3 className="text-sm font-medium">The 11 categories</h3>
          <ul className="flex flex-wrap gap-2">
            {LABELS.map((l) => (
              <li key={l} className="rounded-md border border-border px-2.5 py-1 text-sm">
                {l}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
