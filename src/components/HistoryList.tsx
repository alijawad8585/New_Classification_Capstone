import type { ClassifyResult } from '../../shared/labels'

export type HistoryItem = { id: string; title: string; result: ClassifyResult }

export function HistoryList({ items, onSelect }: { items: HistoryItem[]; onSelect: (r: ClassifyResult) => void }) {
  return (
    <div className="flex flex-col gap-3">
      <h2 className="text-sm font-medium">Recent in this session</h2>
      <ul className="divide-y divide-border overflow-hidden rounded-xl border border-border bg-surface">
        {items.map((item) => (
          <li key={item.id}>
            <button
              type="button"
              onClick={() => onSelect(item.result)}
              className="flex w-full flex-col gap-1 px-4 py-3 text-left transition-colors hover:bg-background md:flex-row md:items-center md:justify-between md:gap-6"
            >
              <span className="truncate">{item.title}</span>
              <span className="flex shrink-0 items-center gap-3 text-sm text-muted">
                {item.result.label}
                <span className="font-mono text-xs text-primary">{(item.result.confidence * 100).toFixed(0)}%</span>
              </span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}
