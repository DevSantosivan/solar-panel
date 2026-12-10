# SOLARA Design System

Brand direction for the SOLARA sample website. The single source of truth
for tokens is `src/index.css`.

## Concept

Solar treated as architecture. Deep black canvas, champagne gold used like
brass hardware: present, precise, never loud. Editorial serif for headlines,
clean sans for everything functional. Whitespace does the talking; motion is
calm and confident.

## Color Tokens

| Token | Value | Use |
| --- | --- | --- |
| `--ink` | `#0B0A08` | Page background |
| `--ink-2` | `#12100D` | Alternate section background |
| `--ink-3` | `#1B1812` | Card / raised surface |
| `--ink-4` | `#262117` | Card hover surface |
| `--gold` | `#D4AF37` | Primary accent, CTAs, markers |
| `--gold-bright` | `#E8CE8C` | Hover accent, italic display words |
| `--gold-deep` | `#A8871F` | Gradient end |
| `--gold-line` | `rgba(212,175,55,0.32)` | Gold hairlines, frames |
| `--gold-dim` | `rgba(212,175,55,0.12)` | Subtle gold fills |
| `--paper` | `#F4EFE6` | Primary text (warm white) |
| `--paper-dim` | `rgba(244,239,230,0.72)` | Body copy |
| `--mist` | `#98907F` | Secondary text, labels |
| `--line` | `rgba(244,239,230,0.09)` | Neutral hairlines |

## Typography

- Display: **Fraunces** (300 to 500, italic accents in gold)
- Body / UI: **Manrope** (400 to 700)
- Eyebrow labels: 0.72rem, uppercase, 0.26em tracking, gold, with 28px rule
- Scale: `display-xl` clamp(2.9rem, 6.4vw, 5.2rem) down to `display-sm`

## Layout

- Container: max 1240px, inline padding clamp(20px, 4vw, 48px)
- Section rhythm: clamp(96px, 11vw, 160px) vertical
- Grids: 3 / 2 / 4 column, collapse at 1024 / 900 / 720px
- Signature detail: gold corner ticks on framed visuals (`.frame`)
- Numbered editorial rows (`.num-row`) for benefits, process, approach

## Motion Dials

- ENERGY 2 / RHYTHM 3 / MOTION 2: calm reveals, consistent easing
- Easing: `cubic-bezier(0.22, 1, 0.36, 1)` everywhere
- Reveals: 30px rise + fade, 0.7 to 0.85s, once, viewport amount 0.2 to 0.35
- Stagger: 0.09s per item
- Hero: line-by-line mask reveal (0.9s, 0.12s apart), artwork parallax 90px,
  scroll-linked copy fade
- Parallax bands: 30 to 36px drift
- All motion disabled under `prefers-reduced-motion`

## Component Vocabulary

Navigation (fixed, transparent to solid), buttons (solid gold / gold line /
quiet underline), cards with hairline borders, filter pills, spec tables,
avatars, forms with visible labels, breadcrumb, sample-content tags.

## Anti-slop Rules Applied

- No glassmorphism, no gradient banners, no uniform pill grids
- Gold appears only on accents, never on whole sections
- No fabricated statistics or testimonials; placeholders are labeled
- No em dashes in copy; decorative markers are CSS-drawn
- Every control has real behavior; every link resolves

## Page Notes

Home carries the full system (hero, intro, featured products, numbered
benefits, solutions, parallax impact band, CTA). Inner pages reuse the same
vocabulary: PageHero with breadcrumbs, alternating split layouts (Solutions),
check-list rows (Impact), concept package cards (Promotions), avatar cards
(Team), spec table + form (Contact).
