import { CONFIG } from '@/data/config';

export interface Post { title: string; link: string; date: string; ts: number; source: 'Medium' | 'Substack' }

const pick = (b: string, t: string) => {
  const m = b.match(new RegExp(`<${t}[^>]*>([\\s\\S]*?)</${t}>`));
  return m ? m[1].replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1').trim() : '';
};
const decode = (s: string) => s.replace(/&amp;/g, '&').replace(/&#39;|&apos;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>');

async function feed(url: string, source: Post['source']): Promise<Post[]> {
  try {
    const res = await fetch(url, { next: { revalidate: 3600 }, headers: { 'User-Agent': 'Mozilla/5.0 (portfolio feed)' } });
    if (!res.ok) return [];
    const xml = await res.text();
    return (xml.match(/<item>[\s\S]*?<\/item>/g) ?? [])
      .map((it) => {
        const d = new Date(pick(it, 'pubDate'));
        const ok = !isNaN(d.getTime());
        return { title: decode(pick(it, 'title')), link: pick(it, 'link').split('?')[0], ts: ok ? d.getTime() : 0, date: ok ? d.toLocaleDateString('en-US', { year: 'numeric', month: 'short' }) : '', source };
      })
      .filter((p) => p.title && p.link);
  } catch {
    return [];
  }
}

export async function fetchPosts(): Promise<Post[]> {
  const [medium, substack] = await Promise.all([
    feed(`https://medium.com/feed/@${CONFIG.medium}`, 'Medium'),
    feed(`https://${CONFIG.substack}.substack.com/feed`, 'Substack'),
  ]);
  const m = medium.length ? medium : CONFIG.fallbackPosts.map((p) => ({ ...p, date: '', ts: 0, source: 'Medium' as const }));
  return [...m, ...substack].sort((a, b) => b.ts - a.ts);
}
