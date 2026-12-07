# Pangasinan Heritage Digital Showcase

**Student Name:** Kanah May S. Gandia

**Selected Framework:** React with Next.js 14 (App Router)

**Live Website:**

https://kanahgandia112-star.github.io/pangasinan-heritage/
---

## About

A fast, mobile-first, accessible homepage for the Pangasinan Provincial
Tourism Office, showcasing heritage sites such as the Hundred Islands, Cape
Bolinao Lighthouse, Balungao Hot Spring, Patar Beach, Enchanted Cave, and
Balingasay River. The interface is structured as an Atomic Design component
library.

## Stack

- **Next.js 14 (App Router)**, exported as a fully static site (`output: "export"`),
  deployable to any static host such as GitHub Pages.
- **TypeScript** for typed props on every component.
- **Tailwind CSS** for styling, with design tokens (color, radius) centralized
  in `tailwind.config.ts`.
- **lucide-react** for a single consistent icon set.
- **next/font** (Poppins and Inter), self-hosted so there is no external font request.

## Project Structure

```
pangasinan-heritage/
├─ app/
│  ├─ layout.tsx        # root layout, fonts, metadata, skip link
│  ├─ page.tsx          # homepage, composes the organisms below
│  └─ globals.css       # Tailwind layers and accessibility defaults
├─ components/
│  ├─ atoms/            # Button, Typography, Icon, Image, ColorTokens
│  ├─ molecules/        # NavigationItem, HeritageCard, SearchForm
│  └─ organisms/        # HeaderNavigation, HeritageGrid
├─ lib/
│  └─ data.ts           # site content, separate from markup
├─ tailwind.config.ts   # design tokens (colors, type, radius)
└─ next.config.mjs      # static export configuration
```

## Getting Started

Requires [Node.js 18+](https://nodejs.org).

```bash
npm install
npm run dev
```

Open http://localhost:3000 in your browser.

To produce the static build:

```bash
npm run build
```

The static site is written to the `out` folder. This project uses the
`/pangasinan-heritaged` GitHub Pages base path in production so its CSS,
JavaScript, and other assets load from the repository site URL.

To publish the latest build to the configured `gh-pages` branch:

```bash
npm run deploy
```

This runs the production build and publishes the contents of `out/`. In the
repository's GitHub Pages settings, select the `gh-pages` branch and `/ (root)`
as the deployment source. The README documents these steps; it does not change
the website itself.

## Planned Improvements

1. Replace the placeholder Unsplash images in `lib/data.ts` with licensed local photos.
2. Connect `SearchForm` to the heritage grid so it filters sites by name or town.
3. Add dedicated Attractions and Travel Guide pages that reuse `HeaderNavigation` and `HeritageGrid`.
4. Add automated accessibility checks to keep the WCAG 2.1 AA target as the site grows.
