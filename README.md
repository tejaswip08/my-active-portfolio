# tejaswi.dev — Portfolio

Personal portfolio of **Tejaswi P**, frontend engineer in Bengaluru (React · Next.js · Vue · React Native).

**Live:** https://tejaswiportfolioweb.vercel.app

## Stack
- [Next.js](https://nextjs.org) (App Router, static export-friendly) + React 19 + TypeScript
- [Tailwind CSS v4](https://tailwindcss.com)
- [Motion](https://motion.dev) for animations (parallax hero, scroll reveals, tilt cards, rotating roles)
- [lucide-react](https://lucide.dev) icons

## Sections
Hero · About (photos, hobbies, education) · Experience (Mobil80, ServiceWRK) · Projects (CodeBridge, Tabpire, Haunt for Alexa+, Hush) · Skills · Contact (email, socials, WhatsApp quick message)

All content lives in [`lib/data.ts`](lib/data.ts) — edit that one file to update the site.

## Run locally
```bash
npm install
npm run dev
```
Open http://localhost:3000.

## Build
```bash
npm run build && npm start
```
