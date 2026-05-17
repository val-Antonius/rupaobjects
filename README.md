# Rupa Objects — Landing Page

> *Benda yang bercerita.*

A premium editorial landing page for **Rupa Objects**, an Indonesian handcraft brand. Designed and built to the standard of an **Awwwards Site of the Day** — conceived as a contemporary art gallery selling digitally, not a retail store.

---

## Concept — Object & Void

The visual language is built on tension and restraint. Two typefaces in deliberate conflict — a condensed grotesque at extreme scale against a small italic serif. Asymmetric mosaic grids. Whitespace treated as an active design element, not an absence. Every product presented like a museum artifact: named, credited to its maker, given room to breathe.

Reference aesthetics: Hem, Muuto, Cosmic Wonder Japan, Snøhetta editorial.

---

## Brand Identity

| | |
|---|---|
| **Brand** | Rupa Objects |
| **Tagline** | *Benda yang bercerita.* |
| **Character** | Serious, curated, quietly confident — quality speaks through the work itself |
| **Products** | Ceramics, rattan weaving, wood carving, woven textiles, metal accessories — all handmade by local artisans |
| **Audience** | Aesthetic-conscious collectors; buyers who purchase an object for its story, not its function |

---

## Tech Stack

| Layer | Choice | Reason |
|---|---|---|
| Framework | **Next.js 15** (App Router) | SSR, image optimization, zero-layout-shift fonts |
| Language | **TypeScript** | Type-safe data model for `ObjectItem`, `CraftsmanItem` |
| Styling | **CSS Modules + CSS Variables** | Component scoping with global design tokens |
| Animation | **GSAP + ScrollTrigger** | Industry-standard, full control over timing and easing |
| Text splitting | **Splitting.js** | Open-source character-level text splitting (replaces GSAP SplitText) |
| Smooth scroll | **Lenis** | Low-lerp luxurious scroll feel, integrated with ScrollTrigger |
| Typography | **next/font** | Bebas Neue, EB Garamond, DM Sans — zero layout shift |
| Images | **next/image** | Automatic optimization, placeholder blur support |

---

## Page Sections

| Section | Component | Description |
|---|---|---|
| Navigation | `<NavBar />` | Minimal sticky nav, nearly invisible, underline-draw links |
| Hero | `<HeroSection />` | Asymmetric 5:4 grid, character-stagger headline, curtain image reveal |
| Object Grid | `<ObjectGrid />` | Mosaic `1.4fr 1fr 1fr` grid, price hidden until hover |
| Craftsman | `<CraftsmanSection />` | ScrollTrigger-pinned section, fade transition between profiles |
| Custom Order | `<CustomOrderSection />` | The largest "void" — single editorial headline, minimal CTA |
| Process | `<ProcessSection />` | 2-column layout, numbered steps with decorative display numerals |
| Footer | `<FooterGallery />` | Dark panel, massive brand statement, 4-column info grid |

---

## Animation System

All animations follow a single philosophy: **slow, deliberate, weighty** — like someone handling a piece of art with care.

| Animation | Hook / Method | Design-System Reference |
|---|---|---|
| Headline — per-character reveal | `useCharReveal` (Splitting.js + GSAP) | `stagger: 0.03`, `duration: 0.7`, `ease: power2.out` |
| Gallery image — curtain reveal | `useCurtainReveal` (ScrollTrigger) | `yPercent: 30`, `duration: 1.4`, `ease: power3.out` |
| Image — scale on hover | CSS `transition: transform 0.8s` | Scale `1.04` inside overflow-hidden container |
| Craftsman profiles — fade swap | `usePinnedSection` (ScrollTrigger pin) | `opacity` transition on active index |
| Custom cursor ring | `useCursorRing` (gsap.quickTo) | `duration: 0.6`, expands on image hover |
| Nav links — underline draw | Pure CSS `scaleX` via `::after` | Enter left → leave right |
| Price reveal | Pure CSS `opacity: 0 → 1` | Default hidden, visible on card hover |

---

## Design Rules (from `docs/design_system.md`)

- No hardcoded colors anywhere in components — 100% CSS variables
- No `box-shadow` — zero shadow policy
- No `border-radius` > 2px — all edges are sharp
- No symmetric product grids — mosaic asymmetry is the identity
- No prominent pricing — prices are secondary information, hover-only
- No placeholder decoration — void is design, not error
- No fast or bouncy animations — all eases `power2` and above, min duration 0.6s
- All content from typed data files (`/data/objects.ts`, `/data/craftsmen.ts`)
- All GSAP logic isolated in custom hooks — never inline in JSX

---

## Project Structure

```
src/
├── app/
│   ├── globals.css          ← :root CSS variables, typography reset, Splitting.js CSS
│   ├── layout.tsx           ← Font loading, LenisProvider, global CursorRing
│   └── page.tsx             ← Section composition
├── types/
│   └── index.ts             ← ObjectItem, CraftsmanItem, NavItem interfaces
├── data/
│   ├── objects.ts           ← 5 handcraft objects with typed fields
│   └── craftsmen.ts         ← 3 artisan profiles with narrative bios
├── lib/
│   └── gsap.ts              ← Centralized GSAP + ScrollTrigger registration
├── hooks/
│   ├── useCharReveal.ts     ← Character-level text reveal
│   ├── useCurtainReveal.ts  ← Image curtain reveal on scroll
│   ├── usePinnedSection.ts  ← ScrollTrigger pin with active index
│   └── useCursorRing.ts     ← Custom cursor with lerp + touch detection
└── components/
    ├── cursor/              ← CursorRing — hidden on touch devices
    ├── providers/           ← LenisProvider (client-side smooth scroll)
    ├── ui/                  ← GalleryImage, SectionIntro, StatBar, ProcessStep
    └── sections/            ← NavBar, HeroSection, ObjectGrid, CraftsmanSection,
                                 CustomOrderSection, ProcessSection, FooterGallery
```

---

## Documentation

| File | Description |
|---|---|
| [`docs/design_system.md`](docs/design_system.md) | Master design system — color tokens, typography, animation rules, grid system. **All visual decisions must reference this file.** |
| [`docs/photo_guide.md`](docs/photo_guide.md) | Photo dimensions, aspect ratios, and photography guidelines for every image slot on the page |

---

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Production build
npm run build
```

Open [http://localhost:3000](http://localhost:3000) to view the page.

---

## Adding Real Photos

All image placeholders use a `placeholder` hex color from the brand palette. To replace with real photography:

1. Refer to [`docs/photo_guide.md`](docs/photo_guide.md) for the exact dimensions and aspect ratios per image
2. Place photos in `/public/images/` with the filenames specified in that guide
3. Replace each `div.imagePlaceholder` with the `<GalleryImage />` component, passing the correct `src`, `alt`, and `placeholderColor` props
4. Search for `{/* TODO: Ganti src dengan foto karya final */}` comments across the codebase to find all replacement points

---

## Deployment

Deploy to [Vercel](https://vercel.com) with zero configuration — Next.js App Router is fully supported.

```bash
npm run build   # Verify build passes before deploying
```

---

*Rupa Objects — Dibuat di Indonesia.*
