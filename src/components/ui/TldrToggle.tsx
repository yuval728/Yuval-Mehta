'use client';

import { useEffect, useState } from 'react';

export function TldrToggle() {
  const [on, setOn] = useState(false);
  useEffect(() => { setOn(document.documentElement.getAttribute('data-view') === 'tldr'); }, []);
  const toggle = () => {
    const next = !on;
    setOn(next);
    if (next) document.documentElement.setAttribute('data-view', 'tldr');
    else document.documentElement.removeAttribute('data-view');
    try { localStorage.setItem('view', next ? 'tldr' : 'full'); } catch {}
  };
  return (
    <button onClick={toggle} aria-pressed={on} className="rounded-sm border border-border px-2 py-1 font-mono text-xs uppercase tracking-widest text-text-muted transition-colors hover:border-accent-blue hover:text-accent-blue aria-pressed:border-accent-blue aria-pressed:text-accent-blue">
      TL;DR
    </button>
  );
}
