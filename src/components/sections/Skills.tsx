import { CONFIG } from '@/data/config';

export function Skills() {
  return (
    <section id="skills" className="hide-tldr py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <p className="section-label mb-3">05 Skills</p>
        <h2 className="mb-10 max-w-2xl font-display text-4xl leading-tight sm:text-5xl">Tools I work with.</h2>
        {CONFIG.skills.map((g) => (
          <div key={g.name} className="rule grid gap-3 py-5 md:grid-cols-12 md:gap-8">
            <p className="font-mono text-xs uppercase tracking-widest text-text-muted md:col-span-3">{g.name}</p>
            <ul className="flex flex-wrap gap-1.5 md:col-span-9">
              {g.items.map((i) => (
                <li key={i} className={`rounded-sm border px-2 py-0.5 font-mono text-[11px] border-border text-text-muted transition-colors hover:border-accent-blue hover:text-accent-blue`}>{i}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
