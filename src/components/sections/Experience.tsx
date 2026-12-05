import { CONFIG } from '@/data/config';

export function Experience() {
  return (
    <section id="experience" className="py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <p className="section-label mb-3">01 Work</p>
        <h2 className="mb-10 max-w-2xl font-display text-4xl leading-tight sm:text-5xl">The route so far.</h2>
        {CONFIG.experience.map((e, i) => (
          <article key={e.role + e.company + e.period} className={`${i >= 2 ? 'hide-tldr ' : ''}rule grid gap-3 py-7 md:grid-cols-12 md:gap-8`}>
            <p className="font-mono text-xs text-text-muted md:col-span-3">
              {e.current && <span className="mr-2 text-accent-green">Now</span>}
              {e.period}
            </p>
            <div className="md:col-span-9">
              <h3 className="font-display text-2xl leading-tight">{e.role}</h3>
              <p className="mt-1 font-sans text-sm text-text-muted">
                {e.companyUrl ? (
                  <a href={e.companyUrl} target="_blank" rel="noopener noreferrer" className="hover:text-accent-blue">{e.company}</a>
                ) : e.company}
                <span className="font-mono text-xs"> / {e.location}</span>
              </p>
              <ul className="mt-4 space-y-2 font-sans text-sm leading-relaxed">
                {e.highlights.map((h) => (
                  <li key={h} className="flex gap-3"><span className="text-accent-blue" aria-hidden>-</span><span>{h}</span></li>
                ))}
              </ul>
              {(e as { details?: string[] }).details?.map((d) => (
                <p key={d} className="mt-3 font-sans text-sm leading-relaxed text-text-muted">{d}</p>
              ))}
              <p className="mt-4 font-mono text-[11px] text-text-muted">{e.stack.join(' / ')}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
