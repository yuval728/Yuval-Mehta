# Yuval Mehta, portfolio

Source for [yuvalmehta.vercel.app](https://yuvalmehta.vercel.app). Next.js (App Router), Tailwind CSS, TypeScript, deployed on Vercel.

## What is on the site
- Hero with a metrics ledger. Each number is footnoted with how it was measured.
- TL;DR toggle that collapses the page to the headline metrics, latest roles, featured projects and research.
- Experience, project case files with a collapsed Archive, research, writing (Medium and Substack feeds), skills, education and recognition.
- Light and dark themes, a Cal.com booking embed and a contact form (Resend, with a mailto fallback).
- Two resume downloads: Applied and Research, in `public/resume/`.

## Run locally
```bash
npm install
cp .env.example .env.local
npm run dev
```

## Environment variables
| Variable | Purpose |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | Canonical URL, used for metadata, sitemap and JSON-LD |
| `NEXT_PUBLIC_CAL_LINK` | Cal.com booking page (defaults to `https://cal.com/yuval-mehta/30min`) |
| `RESEND_API_KEY` | Contact form delivery |
| `RESEND_FROM` | Sender on a domain verified in Resend. Without it, Resend only delivers to the account owner |

## Update content
All copy, metrics, experience, projects, skills and links live in `src/data/config.ts`. Every claim there should match the two resumes in `public/resume/`. Projects marked `tier: 'featured'` get a case file with a "How measured" note. `tier: 'archive'` entries show a description only.

## Structure
- `src/app`: routes (`/`, `/projects`, `/blog`), metadata, sitemap and Open Graph image
- `src/components/sections`: page sections
- `src/components/ui`: nav, footer and toggles
- `src/lib/medium.ts`: Medium and Substack feed fetch (revalidates hourly)

## Notes
Fonts load through `next/font/google` at build time (Instrument Serif, Instrument Sans, JetBrains Mono).
