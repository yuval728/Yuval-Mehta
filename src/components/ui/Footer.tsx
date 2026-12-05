import { CONFIG } from '@/data/config';

export function Footer() {
  const links: [string, string][] = [
    ['GitHub', `https://github.com/${CONFIG.github}`],
    ['LinkedIn', `https://linkedin.com/in/${CONFIG.linkedin}`],
    ['X', `https://x.com/${CONFIG.x}`],
    ['Medium', `https://medium.com/@${CONFIG.medium}`],
    ['Substack', `https://${CONFIG.substack}.substack.com`],
    ['Kaggle', `https://kaggle.com/${CONFIG.kaggle}`],
    ['LeetCode', `https://leetcode.com/${CONFIG.leetcode}`],
    ['Email', `mailto:${CONFIG.email}`],
  ];
  return (
    <footer className="rule py-10">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 font-mono text-xs text-text-muted sm:px-6 lg:px-8">
        <p>© {new Date().getFullYear()} {CONFIG.name}. {CONFIG.location}.</p>
        <p className="flex flex-wrap gap-5">
          {links.map(([l, h]) => (
            <a key={l} href={h} {...(h.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})} className="hover:text-accent-blue">{l}</a>
          ))}
        </p>
      </div>
    </footer>
  );
}
