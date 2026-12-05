import Link from 'next/link';
import { CONFIG } from '@/data/config';
import { FlowDiagram } from '@/components/ui/FlowDiagram';

type Proj = (typeof CONFIG.projects)[number] & { result?: string; evidence?: string; flow?: string[]; notes?: string[] };

function CaseFile({ p, i }: { p: Proj; i: number }) {
  return (
    <article className="rule grid gap-4 py-8 md:grid-cols-12 md:gap-8">
      <div className="md:col-span-2">
        <p className="font-mono text-xs text-accent-blue">{String(i + 1).padStart(2, '0')}</p>
      </div>
      <div className="md:col-span-7">
        <h3 className="font-display text-3xl leading-tight sm:text-4xl">{p.name}</h3>
        <p className="mt-3 font-sans text-sm leading-relaxed text-text-muted">{p.description}</p>
        {p.result && <p className="mt-4 font-sans text-base font-medium leading-snug">{p.result}</p>}
        {p.flow && <FlowDiagram steps={p.flow} notes={p.notes} />}
        {p.evidence && (
          <p className="mt-3 font-mono text-[11px] leading-snug text-text-muted">
            <span className="text-accent-blue">How measured</span> {p.evidence}
          </p>
        )}
      </div>
      <div className="md:col-span-3">
        <ul className="flex flex-wrap gap-1.5">
          {p.tags.map((t) => (
            <li key={t} className="rounded-sm border border-border px-2 py-0.5 font-mono text-[11px] text-text-muted">{t}</li>
          ))}
        </ul>
        <a href={p.github} target="_blank" rel="noopener noreferrer" className="mt-4 inline-block font-mono text-xs hover:text-accent-blue">
          Repository ↗
        </a>
      </div>
    </article>
  );
}

export function Archive() {
  const items = CONFIG.projects.filter((p) => p.tier === 'archive');
  return (
    <details className="hide-tldr rule group mt-4 pt-4">
      <summary className="cursor-pointer list-none font-mono text-xs uppercase tracking-widest text-text-muted hover:text-accent-blue">
        Archive ({items.length}) <span className="group-open:hidden">+</span><span className="hidden group-open:inline">-</span>
      </summary>
      <ul className="mt-4 divide-y divide-border">
        {items.map((p) => (
          <li key={p.name} className="grid gap-1 py-3 md:grid-cols-12 md:gap-6">
            <a href={p.github} target="_blank" rel="noopener noreferrer" className="font-sans text-sm font-medium hover:text-accent-blue md:col-span-3">
              {p.name} ↗
            </a>
            <p className="font-sans text-sm text-text-muted md:col-span-6">{p.description}</p>
            <p className="font-mono text-[11px] text-text-muted md:col-span-3">{p.tags.join(' / ')}</p>
          </li>
        ))}
      </ul>
    </details>
  );
}

export function Projects({ standalone = false }: { standalone?: boolean }) {
  const featured = CONFIG.projects.filter((p) => p.tier === 'featured') as Proj[];
  return (
    <section id="projects" className="py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <p className="section-label mb-3">02 Projects</p>
        <h2 className="mb-10 max-w-2xl font-display text-4xl leading-tight sm:text-5xl">
          Case files, each with how it was measured.
        </h2>
        {featured.map((p, i) => <CaseFile key={p.name} p={p} i={i} />)}
        <Archive />
        {!standalone && (
          <Link href="/projects" className="mt-8 inline-block font-mono text-xs hover:text-accent-blue">
            Open projects page →
          </Link>
        )}
      </div>
    </section>
  );
}
