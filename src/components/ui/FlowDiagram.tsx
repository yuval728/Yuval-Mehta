export function FlowDiagram({ steps, notes }: { steps: string[]; notes?: string[] }) {
  return (
    <figure className="mt-5" aria-label="Pipeline diagram">
      <ol className="flex flex-wrap items-stretch gap-y-2">
        {steps.map((s, i) => (
          <li key={s} className="flex items-center">
            <span className="rounded-sm border border-border bg-surface px-3 py-2 font-mono text-[11px] leading-snug">{s}</span>
            {i < steps.length - 1 && <span aria-hidden className="px-2 font-mono text-xs text-accent-blue">&rarr;</span>}
          </li>
        ))}
      </ol>
      {notes && notes.length > 0 && (
        <ul className="mt-2 flex flex-wrap gap-2">
          {notes.map((n) => (
            <li key={n} className="rounded-sm border border-dashed border-border px-2 py-1 font-mono text-[11px] text-text-muted">{n}</li>
          ))}
        </ul>
      )}
    </figure>
  );
}
