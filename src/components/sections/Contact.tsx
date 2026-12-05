'use client';

import { useEffect, useState } from 'react';
import { CONFIG } from '@/data/config';
import { sendContactEmail } from '@/app/actions/contact';

export function Contact() {
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [intent, setIntent] = useState(CONFIG.contact.intents[0]);
  const [theme, setTheme] = useState('light');
  useEffect(() => {
    const a = document.documentElement.getAttribute('data-theme');
    setTheme(a ? a : window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  }, []);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState('');
  const [submitStatus, setSubmitStatus] = useState<'success' | 'error' | ''>('');

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormState((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitMessage('');
    setSubmitStatus('');

    try {
      const result = await sendContactEmail({ ...formState, message: `[${intent}] ${formState.message}` });

      if (result.success) {
        setSubmitMessage(result.message);
        setSubmitStatus('success');
        setFormState({ name: '', email: '', message: '' });
        setTimeout(() => {
          setSubmitMessage('');
          setSubmitStatus('');
        }, 3000);
      } else {
        // Fallback to mailto
        const mailtoLink = `mailto:${CONFIG.email}?subject=Portfolio Inquiry from ${formState.name}&body=${encodeURIComponent(
          `Name: ${formState.name}\nEmail: ${formState.email}\n\nMessage:\n${formState.message}`
        )}`;
        window.location.href = mailtoLink;
        setSubmitMessage('Opening email client...');
        setSubmitStatus('success');
        setTimeout(() => {
          setSubmitMessage('');
          setSubmitStatus('');
          setIsSubmitting(false);
        }, 1500);
        return;
      }
    } catch (error) {
      setSubmitMessage('Error sending message. Please try again.');
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  const input = 'w-full rounded-sm border border-border bg-surface px-4 py-3 font-sans text-sm text-text-primary placeholder-text-muted focus:border-accent-blue focus:outline-none focus:ring-1 focus:ring-accent-blue';
  return (
    <section id="contact" className="py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <p className="section-label mb-3">06 Contact</p>
        <h2 className="mb-3 max-w-2xl font-display text-4xl leading-tight sm:text-5xl">{CONFIG.contact.title}</h2>
        <p className="mb-10 font-sans text-text-muted">{CONFIG.contact.description}</p>

        <div className="grid gap-10 lg:grid-cols-2">
          <div>
            <p className="mb-3 font-mono text-xs uppercase tracking-widest text-text-muted">Book 30 minutes</p>
            {CONFIG.calLink ? (
              <>
                <iframe
                  title="Book a 30 minute call"
                  src={`${CONFIG.calLink}?embed=true&theme=${theme}`}
                  loading="lazy"
                  className="h-[640px] w-full rounded-sm border border-border bg-surface"
                />
                <a href={CONFIG.calLink} target="_blank" rel="noopener noreferrer" className="mt-3 inline-block font-mono text-xs hover:text-accent-blue">
                  Open booking page ↗
                </a>
              </>
            ) : (
              <p className="font-sans text-sm text-text-muted">Booking is not configured yet. Use the form.</p>
            )}
          </div>

          <div>
            <p className="mb-3 font-mono text-xs uppercase tracking-widest text-text-muted">Or send a note</p>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div role="radiogroup" aria-label="What is it about" className="flex flex-wrap gap-2">
                {CONFIG.contact.intents.map((i) => (
                  <button
                    key={i}
                    type="button"
                    role="radio"
                    aria-checked={intent === i}
                    onClick={() => setIntent(i)}
                    className={`rounded-sm border px-3 py-1.5 font-sans text-sm transition-colors ${intent === i ? 'border-accent-blue bg-accent-blue text-[rgb(var(--color-on-accent))]' : 'border-border text-text-muted hover:border-accent-blue'}`}
                  >
                    {i}
                  </button>
                ))}
              </div>
              <label htmlFor="name" className="sr-only">Name</label>
              <input id="name" name="name" type="text" placeholder="Your name" value={formState.name} onChange={handleChange} required className={input} />
              <label htmlFor="email" className="sr-only">Email</label>
              <input id="email" name="email" type="email" placeholder="you@example.com" value={formState.email} onChange={handleChange} required className={input} />
              <label htmlFor="message" className="sr-only">Message</label>
              <textarea id="message" name="message" rows={5} placeholder="One or two lines about the role or the project." value={formState.message} onChange={handleChange} required className={input} />
              <button type="submit" disabled={isSubmitting} className="button-primary w-full disabled:opacity-60">
                {isSubmitting ? 'Sending...' : 'Send message'}
              </button>
              {submitMessage && (
                <p role="status" className={`font-mono text-xs ${submitStatus === 'error' ? 'text-accent-red' : 'text-accent-green'}`}>{submitMessage}</p>
              )}
            </form>
            <p className="mt-6 flex flex-wrap gap-5 font-mono text-xs text-text-muted">
              <a className="hover:text-accent-blue" href={`mailto:${CONFIG.email}`}>{CONFIG.email}</a>
              <a className="hover:text-accent-blue" href={`https://github.com/${CONFIG.github}`} target="_blank" rel="noopener noreferrer">GitHub</a>
              <a className="hover:text-accent-blue" href={`https://linkedin.com/in/${CONFIG.linkedin}`} target="_blank" rel="noopener noreferrer">LinkedIn</a>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
