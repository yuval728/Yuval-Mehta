import { CONFIG } from '@/data/config';
import { TldrToggle } from '@/components/ui/TldrToggle';
import { ThemeToggle } from '@/components/ui/ThemeToggle';

export function Hero() {
  return (
    <section id="home" className="w-full pt-28 pb-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 flex items-center justify-between font-mono text-xs uppercase tracking-widest text-text-muted">
          <span>{CONFIG.name} / {CONFIG.title} / {CONFIG.location}</span>
          <span className="flex items-center gap-4"><TldrToggle /><ThemeToggle /></span>
        </div>

        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <p className="mb-6 flex items-center gap-2 font-mono text-xs text-text-muted">
              <span className="h-1.5 w-1.5 rounded-full bg-accent-green" aria-hidden />
              {CONFIG.statusText}
            </p>
            <h1 className="text-balance font-display text-5xl leading-[1.02] tracking-tight sm:text-6xl lg:text-7xl">
              AI systems for regulated industries, with the evidence attached.
            </h1>
            <p className="mt-8 max-w-xl text-pretty font-sans text-base leading-relaxed text-text-muted">
              {CONFIG.tagline}
            </p>
            <p className="mt-4 font-mono text-xs text-text-muted">
              Now: {CONFIG.currentRole}. {CONFIG.currentRoleNote}.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#contact" className="button-primary">Book a call</a>
              <a href={CONFIG.resumes.applied} target="_blank" rel="noopener noreferrer" className="button-ghost">Resume (Applied)</a>
              <a href={CONFIG.resumes.research} target="_blank" rel="noopener noreferrer" className="button-ghost">Resume (Research)</a>
            </div>
            <p className="mt-6 flex gap-5 font-mono text-xs text-text-muted">
              <a className="hover:text-accent-blue" href={`https://github.com/${CONFIG.github}`} target="_blank" rel="noopener noreferrer">GitHub</a>
              <a className="hover:text-accent-blue" href={`https://linkedin.com/in/${CONFIG.linkedin}`} target="_blank" rel="noopener noreferrer">LinkedIn</a>
              <a className="hover:text-accent-blue" href={`https://medium.com/@${CONFIG.medium}`} target="_blank" rel="noopener noreferrer">Medium</a>
              <a className="hover:text-accent-blue" href={`https://${CONFIG.substack}.substack.com`} target="_blank" rel="noopener noreferrer">Substack</a>
              <a className="hover:text-accent-blue" href={`https://x.com/${CONFIG.x}`} target="_blank" rel="noopener noreferrer">X</a>
            </p>
          </div>

          <aside className="lg:col-span-5" aria-label="Metrics ledger">
            <p className="section-label mb-3">Ledger</p>
            <ol>
              {CONFIG.stats.map((s, i) => (
                <li key={s.label} className="stat-card grid grid-cols-[9rem_1fr] items-baseline gap-4">
                  <span className="font-display text-4xl leading-none">{s.value}</span>
                  <span className="font-sans text-sm leading-snug">
                    {s.label}
                    <sup className="ml-1 font-mono text-[10px] text-accent-blue">{i + 1}</sup>
                  </span>
                </li>
              ))}
            </ol>
            <ol className="rule mt-2 space-y-1 pt-3 font-mono text-[11px] leading-snug text-text-muted">
              {CONFIG.stats.map((s, i) => (
                <li key={s.label}><span className="text-accent-blue">{i + 1}</span> {s.note}</li>
              ))}
            </ol>
          </aside>
        </div>
      </div>
    </section>
  );
}
