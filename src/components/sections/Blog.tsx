import Link from 'next/link';
import { fetchPosts } from '@/lib/medium';
import { CONFIG } from '@/data/config';

export async function Blog({ all = false }: { all?: boolean }) {
  const posts = await fetchPosts();
  const shown = all ? posts : posts.slice(0, CONFIG.blogDisplayCount);
  return (
    <section id="writing" className="hide-tldr py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <p className="section-label mb-3">04 Writing</p>
        <h2 className="mb-3 max-w-2xl font-display text-4xl leading-tight sm:text-5xl">Notes on LLM systems.</h2>
        <p className="mb-10 font-mono text-xs text-text-muted">
          Fine-tuning, quantization, inference and agents, on{' '}
          <a className="text-accent-blue hover:underline" href={`https://medium.com/@${CONFIG.medium}`} target="_blank" rel="noopener noreferrer">Medium</a> and{' '}
          <a className="text-accent-blue hover:underline" href={`https://${CONFIG.substack}.substack.com`} target="_blank" rel="noopener noreferrer">Substack</a>.
        </p>
        <ul>
          {shown.map((p) => (
            <li key={p.link} className="rule grid gap-2 py-4 md:grid-cols-12 md:gap-8">
              <p className="font-mono text-xs text-text-muted md:col-span-3">{p.date || ' '} {p.source}</p>
              <a href={p.link} target="_blank" rel="noopener noreferrer" className="font-display text-2xl leading-snug hover:text-accent-blue md:col-span-9">{p.title} ↗</a>
            </li>
          ))}
        </ul>
        {!all && <Link href="/blog" className="rule mt-2 block pt-5 font-mono text-xs hover:text-accent-blue">All writing →</Link>}
      </div>
    </section>
  );
}
