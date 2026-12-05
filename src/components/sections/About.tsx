import { CONFIG } from '@/data/config';

export function About() {
  const edu = CONFIG.education[0];
  return (
    <section id="about" className="hide-tldr py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="rule grid gap-6 pt-10 md:grid-cols-12 md:gap-8">
          <p className="section-label md:col-span-3">About</p>
          <div className="space-y-4 font-sans text-base leading-relaxed md:col-span-7">
            {CONFIG.about.sections.map((t) => <p key={t}>{t}</p>)}
          </div>
        </div>
        <div className="rule mt-10 grid gap-6 pt-10 md:grid-cols-12 md:gap-8">
          <p className="section-label md:col-span-3">Education</p>
          <div className="md:col-span-7">
            <p className="font-display text-2xl leading-tight">{edu.degree}</p>
            <p className="mt-2 font-sans text-sm text-text-muted">{edu.school}</p>
            <p className="mt-1 font-mono text-xs text-text-muted">{edu.period}. {edu.detail}</p>
          </div>
        </div>
        <div className="rule mt-10 grid gap-6 pt-10 md:grid-cols-12 md:gap-8">
          <p className="section-label md:col-span-3">Recognition</p>
          <ul className="space-y-3 md:col-span-7">
            {CONFIG.achievements.map((a) => (
              <li key={a.title} className="grid grid-cols-[6rem_1fr] gap-4 font-sans text-sm leading-relaxed">
                <span className="font-mono text-xs text-accent-blue">{a.label}</span>
                <span><span className="font-medium">{a.title}.</span> <span className="text-text-muted">{a.description}</span></span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
