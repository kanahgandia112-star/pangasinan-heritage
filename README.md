# Pangasinan Heritage Digital Showcase

A fast, mobile-first, accessible homepage for the Pangasinan Provincial
Tourism Office, built with **Next.js 14 (App Router)** + **TypeScript** +
**Tailwind CSS**, structured as an Atomic Design component library.

## Stack

- **Next.js 14 (App Router)**, exported as a fully static site (`output: "export"`)
  — deployable to any static host (Netlify, Vercel, GitHub Pages, Cloudflare Pages).
- **TypeScript** for typed props on every component.
- **Tailwind CSS** for styling, with all design tokens (color, radius) centralized
  in `tailwind.config.ts`.
- **lucide-react** for a single consistent icon set.
- **next/font** (Poppins + Inter) — self-hosted, zero layout shift, no external
  font-CDN request (helps the "lightning fast on 3G/4G" requirement).

## Project structure

```
pangasinan-heritage/
├─ app/
│  ├─ layout.tsx        # root layout, fonts, metadata, skip-link
│  ├─ page.tsx           # homepage — composes the organisms below
│  └─ globals.css        # Tailwind layers + a11y defaults
├─ components/
│  ├─ atoms/              # Button, Typography, Icon, Image, ColorTokens
│  ├─ molecules/           # NavigationItem, HeritageCard, SearchForm
│  └─ organisms/            # HeaderNavigation, HeritageGrid
├─ lib/
│  └─ data.ts              # site content, decoupled from markup
├─ tailwind.config.ts       # design tokens (colors, type, radius)
└─ next.config.mjs          # static export config
```

## How to run it

You'll need [Node.js 18+](https://nodejs.org) installed.

```bash
cd pangasinan-heritage
npm install
npm run dev
```

Then open **http://localhost:3000**.

To produce the static deployable build:

```bash
npm run build
```

This outputs a static site to `/out` — upload that folder as-is to any
static host.

## What I'd extend first

1. **Real photography.** The image URLs in `lib/data.ts` are Unsplash
   placeholders — swap them for the tourism office's own licensed photos
   (drop them in `/public` and update the `image` field per site).
2. **A dedicated Attractions/Travel Guide page** (`app/attractions/page.tsx`,
   `app/travel-guide/page.tsx`) reusing `HeaderNavigation` and `HeritageGrid`
   — the App Router makes this a small, mostly-copy-paste addition since the
   organisms are already page-agnostic.
3. **Wire up `SearchForm`.** It currently takes an `onSearch` callback but
   nothing consumes it yet — the natural next step is a client-side filter
   over `heritageSites` on the Attractions page.
4. **CMS-backed content.** `lib/data.ts` is intentionally the *only* place
   site content lives — swapping it for a fetch from a headless CMS
   (Contentful, Sanity, or even a local JSON file edited via a form) is a
   contained change that shouldn't touch any component.
5. **Automated accessibility checks.** Add `@axe-core/react` in dev, or run
   `npx playwright test --grep accessibility` in CI, to keep the WCAG 2.1 AA
   target enforced as the site grows past this first page.

## Notes for your assignment deliverables

This project is the **source code** deliverable. You'll still need to write
up, separately:

- **Deliverable 1.1 (Framework Selection Report):** this repo already
  reflects the decision "React → Next.js 14 App Router" — use the code here
  (file-based routing, `next/image`, `next/font`, static export) as the
  concrete evidence for your comparison against Vue/Nuxt.
- **Deliverable 1.2 (Atomic Design System Manual):** each component file
  above has a doc-comment at the top explaining its usage context,
  composition, and responsive logic — that's the raw material for your
  per-component write-up (screenshot + usage + responsive logic + code
  reference) for every Atom/Molecule/Organism.
