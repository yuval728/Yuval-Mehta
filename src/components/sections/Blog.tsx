import Link from 'next/link';
import { fetchPosts } from '@/lib/medium';
import { CONFIG } from '@/data/config';

export async function Blog({ all = false }: { all?: boolean }) {
  const posts = await fetchPosts();
  const medium = posts.filter((p) => p.source === 'Medium');
  const substack = posts.filter((p) => p.source === 'Substack');
  const m = all ? medium : medium.slice(0, CONFIG.blogDisplayCount);
  const s = all ? substack : substack.slice(0, 3);
  const mediumUrl = `https://medium.com/@${CONFIG.medium}`;
  const substackUrl = `https://${CONFIG.substack}.substack.com`;
  return (
    <section id="writing" className="hide-tldr py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <p className="section-label mb-3">04 Writing</p>
        <h2 className="mb-3 max-w-2xl font-display text-4xl leading-tight sm:text-5xl">Notes on LLM systems.</h2>
        <p className="mb-10 font-mono text-xs text-text-muted">
          Long-form on fine-tuning, quantization, inference and agents, published on{' '}
          <a className="text-accent-blue hover:underline" href={mediumUrl} target="_blank" rel="noopener noreferrer">Medium</a>.
        </p>
        <ul>
          {m.map((p) => (
            <li key={p.link} className="rule grid gap-2 py-4 md:grid-cols-12 md:gap-8">
              <p className="font-mono text-xs text-text-muted md:col-span-3">{p.date || ' '} Medium</p>
              <a href={p.link} target="_blank" rel="noopener noreferrer" className="font-display text-2xl leading-snug hover:text-accent-blue md:col-span-9">{p.title} ↗</a>
            </li>
          ))}
        </ul>
        <div className="rule mt-6 grid gap-2 pt-5 md:grid-cols-12 md:gap-8">
          <p className="font-mono text-xs uppercase tracking-widest text-text-muted md:col-span-3">Also on Substack</p>
          <div className="md:col-span-9">
            {s.length > 0 && (
              <ul className="mb-3 space-y-2">
                {s.map((p) => (
                  <li key={p.link} className="font-sans text-sm">
                    <span className="mr-3 font-mono text-xs text-text-muted">{p.date}</span>
                    <a href={p.link} target="_blank" rel="noopener noreferrer" className="hover:text-accent-blue">{p.title} ↗</a>
                  </li>
                ))}
              </ul>
            )}
            <a href={substackUrl} target="_blank" rel="noopener noreferrer" className="font-mono text-xs text-text-muted hover:text-accent-blue">
              yuvalmehta.substack.com ↗
            </a>
          </div>
        </div>
        {!all && <Link href="/blog" className="rule mt-6 block pt-5 font-mono text-xs hover:text-accent-blue">All writing →</Link>}
      </div>
    </section>
  );
}
