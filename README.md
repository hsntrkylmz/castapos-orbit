# Castapos

A clickable prototype for **Castapos** — a "rent-then-buy" (önce kirala, sonra satın al) sports & tech
equipment marketplace. Implemented from the Claude Design handoff (Orbit direction) as a standalone
**Vite + React + TypeScript** app.

## Features
- **Home** — neon-grid hero with live-price HUD, "nasıl çalışır" steps, category chips, trending
  products, circular-economy band.
- **Listing** — category sidebar with live counts, search, sort (kira artan/azalan, en çok indirim),
  acquisition-mode filter (tümü / kiralık / satın alınabilir).
- **Detail** — gallery + thumbnails, highlights, KİRALA/SATIN AL toggle, rental duration
  (1/3/6/12 ay) with live total, spec table, related products.
- **Cart** — slide-in drawer with quantity controls, remove, subtotal/total, quick-add (`+`) from cards.
- Fully responsive (desktop / ~720px / ~430px) and dark by default.

## Run

```bash
npm install
npm run dev      # dev server (http://localhost:5173)
npm run build    # type-check + production build to dist/
npm run preview  # preview the production build
```

## Structure
- `src/app.css` — the bespoke design system (oklch dark theme, neon-lime accent; Sora / Albert Sans
  / JetBrains Mono).
- `src/data.ts` — catalog (9 categories, 18 products) + helpers.
- `src/components/` — `Ph`, `ProductCard`, `Nav`, `Footer`, `Steps`.
- `src/views/` — `Home`, `Listing`, `Detail`, `CartDrawer`.
- `src/App.tsx` — app shell: view-state router, cart, toast.
- `public/images/` — product photos (`p-<id>.jpg`).

> Product imagery is prototype placeholder. Internal identifiers (`ORBIT_*`, `o-` CSS prefix) retain
> the design's "Orbit" direction name; the visible brand is **Castapos**.
