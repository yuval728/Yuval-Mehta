import { CONFIG } from '@/data/config';

export function Research() {
  return (
    <section id="research" className="py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <p className="section-label mb-3">03 Research</p>
        <h2 className="mb-10 max-w-2xl font-display text-4xl leading-tight sm:text-5xl">Two first-author IEEE papers.</h2>
        {CONFIG.research.map((r) => (
          <article key={r.doi} className="rule grid gap-3 py-7 md:grid-cols-12 md:gap-8">
            <p className="font-mono text-xs text-text-muted md:col-span-3">{r.conference}<br />{r.role}</p>
            <div className="md:col-span-9">
              <h3 className="font-display text-2xl leading-tight">{r.title}</h3>
              <p className="mt-3 font-sans text-sm leading-relaxed text-text-muted">{r.abstract}</p>
              <p className="mt-3 font-mono text-[11px] text-text-muted">
                DOI {r.doi} <a href={r.link} target="_blank" rel="noopener noreferrer" className="ml-3 text-accent-blue hover:underline">IEEE Xplore ↗</a>
              </p>
            </div>
          </article>
        ))}
        <p className="rule pt-5 font-mono text-xs text-text-muted">
          Also under Projects: Qwen3.5 from Scratch and Regulon. Writing on DPO, RLHF, quantization and agents is on Medium.
        </p>
      </div>
    </section>
  );
}
