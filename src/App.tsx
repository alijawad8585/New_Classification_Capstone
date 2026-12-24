import { useState } from 'react'
import type { ClassifyResult } from '../shared/labels'
import { Header } from './components/Header'
import { ClassifyForm } from './components/ClassifyForm'
import { ResultPanel } from './components/ResultPanel'
import { HistoryList, type HistoryItem } from './components/HistoryList'
import { PipelineSection } from './components/PipelineSection'
import { ResultsSection } from './components/ResultsSection'

export function App() {
  const [result, setResult] = useState<ClassifyResult | null>(null)
  const [pending, setPending] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [history, setHistory] = useState<HistoryItem[]>([])

  async function classify(title: string, summary: string) {
    setPending(true)
    setError(null)
    try {
      const res = await fetch('/api/classify', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ title, summary }),
      })
      const data = await res.json().catch(() => ({ error: 'Unexpected server response.' }))
      if (!res.ok) throw new Error(data.error ?? 'Request failed.')
      setResult(data)
      setHistory((h) => [{ id: crypto.randomUUID(), title, result: data }, ...h].slice(0, 8))
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Request failed.')
    } finally {
      setPending(false)
    }
  }

  return (
    <div className="min-h-screen">
      <Header />
      <main className="mx-auto flex max-w-6xl flex-col gap-20 px-4 pb-24 pt-10 md:px-6">
        <section id="classify" aria-labelledby="classify-heading" className="flex scroll-mt-24 flex-col gap-8">
          <div className="flex max-w-2xl flex-col gap-3">
            <p className="font-mono text-xs uppercase tracking-widest text-primary">News topic classifier</p>
            <h1 id="classify-heading" className="text-balance text-3xl font-semibold tracking-tight md:text-5xl">
              Drop in a headline. Get its topic.
            </h1>
            <p className="text-pretty leading-relaxed text-muted">
              Paste a title and summary and the classifier scores it across the 11 categories used in this capstone,
              the same title + summary input the RoBERTa model was trained on.
            </p>
          </div>

          <div className="grid gap-6 lg:grid-cols-5">
            <div className="lg:col-span-2">
              <ClassifyForm onSubmit={classify} pending={pending} error={error} />
            </div>
            <div className="lg:col-span-3">
              <ResultPanel result={result} pending={pending} />
            </div>
          </div>

          {history.length > 0 && <HistoryList items={history} onSelect={setResult} />}
        </section>

        <PipelineSection />
        <ResultsSection />
      </main>
      <footer className="border-t border-border">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-8 text-sm text-muted md:flex-row md:justify-between md:px-6">
          <p>News Classification Capstone</p>
          <a
            className="underline-offset-4 hover:text-foreground hover:underline"
            href="https://github.com/alijawad8585/New_Classification_Capstone"
          >
            View source on GitHub
          </a>
        </div>
      </footer>
    </div>
  )
}
