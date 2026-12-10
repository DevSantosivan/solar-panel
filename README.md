# SOLARA

**SOLAR • POWER • INNOVATION**

A 9-page sample website for SOLARA, a premium solar energy brand. Deep black
and champagne gold, editorial typography (Fraunces + Manrope), and a
scroll-driven animation system built with Framer Motion.

## Stack

- React 18 + TypeScript + Vite
- react-router-dom (client-side routing)
- Framer Motion (scroll reveals, stagger, parallax, hero line reveals)
- Hand-written CSS design system (`src/index.css`), no UI framework

## Pages

| Route | Page |
| --- | --- |
| `/` | Home |
| `/about` | About Us |
| `/products` | Products (with category filter) |
| `/products/:slug` | Product Details (6 sample products) |
| `/solutions` | Solar Solutions |
| `/impact` | Our Impact |
| `/promotions` | Promotions (concept packages) |
| `/team` | Executive Team (placeholders) |
| `/contact` | Contact Us (form does not transmit data) |

Unknown routes render a styled 404 page.

## Scroll animation system

- `src/components/Reveal.tsx` — `Reveal`, `Stagger`, `RevealItem`,
  `RevealLines` (viewport-triggered, run once, respect
  `prefers-reduced-motion`)
- `src/components/Parallax.tsx` — subtle scroll parallax via
  `useScroll` + `useTransform`
- Home hero — line-by-line headline reveal, parallax artwork, scroll-linked
  fade, animated scroll cue
- Navigation — transparent to solid on scroll, animated mobile drawer

## Commands

```bash
npm install
npm run dev      # start dev server
npm run build    # production build to dist/
npm run preview  # serve the production build
```

## Content policy

All product names, specifications, executive names, contact details, and
promotion packages are clearly labeled placeholders. No statistics or claims
are presented as fact.
