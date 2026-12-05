'use client';

import { useEffect, useState } from 'react';

export function ThemeToggle() {
  const [theme, setTheme] = useState<'light' | 'dark'>('light');

  useEffect(() => {
    const attr = document.documentElement.getAttribute('data-theme');
    const dark = attr ? attr === 'dark' : window.matchMedia('(prefers-color-scheme: dark)').matches;
    setTheme(dark ? 'dark' : 'light');
  }, []);

  const toggle = () => {
    const next = theme === 'dark' ? 'light' : 'dark';
    setTheme(next);
    document.documentElement.setAttribute('data-theme', next);
    try { localStorage.setItem('theme', next); } catch {}
  };

  return (
    <button onClick={toggle} className="font-mono text-xs uppercase tracking-widest text-text-muted transition-colors hover:text-accent-blue" aria-label="Toggle color theme">
      {theme === 'dark' ? 'Light' : 'Dark'}
    </button>
  );
}
