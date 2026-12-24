import { PIPELINE } from '../data'

export function PipelineSection() {
  return (
    <section id="pipeline" aria-labelledby="pipeline-heading" className="flex scroll-mt-24 flex-col gap-8">
      <div className="flex max-w-2xl flex-col gap-3">
        <p className="font-mono text-xs uppercase tracking-widest text-primary">How it was built</p>
        <h2 id="pipeline-heading" className="text-balance text-2xl font-semibold tracking-tight md:text-3xl">
          From raw feeds to a trained classifier
        </h2>
      </div>
      <ol className="grid gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
        {PIPELINE.map((step, i) => (
          <li key={step.title} className="flex flex-col gap-2 bg-surface p-5">
            <div className="flex items-center justify-between">
              <h3 className="font-semibold">{step.title}</h3>
              <span className="font-mono text-xs text-muted">step {i + 1}</span>
            </div>
            <p className="text-pretty leading-relaxed text-muted">{step.text}</p>
            <code className="mt-auto pt-2 font-mono text-xs text-primary">{step.folder}</code>
          </li>
        ))}
      </ol>
    </section>
  )
}
