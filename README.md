# Happy Birthday Mummy 💗

A scroll-driven birthday card for Mummy (Salma Begum), written in **English, اردو (Urdu) and ಕನ್ನಡ (Kannada)**. It has a music-box "Happy Birthday" tune, GSAP scroll animations and a letter from her son. It uses no photos.

## Features

- Envelope intro with a language picker (English / اردو / ಕನ್ನಡ). The choice is remembered and can be changed from the top-left while scrolling.
- Scroll animations with GSAP and ScrollTrigger: a pinned word-by-word story, a horizontal card scroll, counting numbers, pinned wishes, a letter that reveals line by line, and a candle-blowing finale.
- Music: a Web Audio music-box tune (no audio file needed). Drop a `public/happy-birthday.mp3` to use a real track instead.
- Urdu is right-to-left (Noto Nastaliq Urdu) and Kannada uses Noto Serif Kannada.
- SEO: title, description, Open Graph and Twitter share image, favicon, Apple icon, manifest, `robots.txt`, sitemap and JSON-LD.

## Tech

Next.js (App Router), React, TypeScript, Tailwind CSS v4, GSAP, Framer Motion, lucide-react.

## Getting started

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## Customising

| What | Where |
| --- | --- |
| All text and translations | [`lib/i18n.ts`](lib/i18n.ts) |
| Site title, description, URL | [`lib/site.ts`](lib/site.ts), [`app/layout.tsx`](app/layout.tsx) |
| Share image / icons | `app/opengraph-image.tsx`, `app/twitter-image.tsx`, `app/icon.svg`, `app/apple-icon.tsx` |
| Music | [`lib/birthdayMusic.ts`](lib/birthdayMusic.ts) |
| Sections | `components/sections/` |

Before deploying, set `NEXT_PUBLIC_SITE_URL` (for example `https://your-domain.com`) so share links and the sitemap use the right address. On Vercel it is detected automatically.

## Project structure

```
app/            layout, page, global CSS, SEO files (icons, OG image, manifest, robots, sitemap)
components/     Experience (page shell), Envelope, music, language picker, petals, progress bar
components/sections/   Hero, Story, Portrait, Reasons, Numbers, Wishes, Letter, Finale
lib/            i18n dictionary, music synth, site constants
```

Made with love by Mohammad Armaan.
