# Project Structure

## Directory Layout

```
sellixa_v2/
├── .kiro/
│   ├── specs/creator-sprint-site/  # Generated specs
│   └── steering/                   # This file
├── public/
│   ├── creators/                   # Creator profile photos
│   ├── campus/                     # Campus/event photos
│   ├── logos/                      # Sellixa, Rishihood logos
│   ├── favicon.ico
│   └── opengraph-fallback.png
├── src/
│   ├── app/
│   │   ├── layout.tsx              # Root layout: fonts, metadata, analytics
│   │   ├── page.tsx                # Home page: composes all sections
│   │   ├── opengraph-image.tsx     # Dynamic OG image
│   │   ├── sitemap.ts              # XML sitemap
│   │   └── robots.ts               # robots.txt
│   ├── components/
│   │   ├── sections/               # Page sections (see below)
│   │   ├── ui/                     # shadcn/ui primitives
│   │   └── shared/                 # Reusable components (see below)
│   ├── data/                       # All content (single source of truth)
│   │   ├── site.ts                 # Dates, links, fee, contact
│   │   ├── creators.ts
│   │   ├── journey.ts
│   │   ├── experiences.ts
│   │   ├── warRoomLabs.ts
│   │   ├── calendar.ts
│   │   ├── rewards.ts
│   │   ├── faq.ts
│   │   ├── steps.ts
│   │   └── accelerator.ts
│   ├── lib/
│   │   ├── utils.ts                # cn() helper
│   │   ├── dates.ts                # IST date helpers
│   │   ├── analytics.ts            # trackEvent wrapper
│   │   └── utm.ts                  # UTM parameter capture/append
│   ├── types/
│   │   └── index.ts                # Shared TypeScript types
│   └── styles/
│       └── globals.css             # Tailwind directives + CSS variables
├── .env.example
├── .env.local                      # Git-ignored
├── CONTENT_TODO.md                 # Missing content tracker
├── README.md
├── package.json
├── pnpm-lock.yaml
├── tsconfig.json
├── next.config.ts
├── tailwind.config.ts
├── .eslintrc.json
└── .prettierrc
```

## Component Organization

### `components/sections/`
One component per major section, in page order:
- `Navbar.tsx` – Sticky navigation with Apply button
- `Hero.tsx` – Event name, dates, countdown, stats
- `Pitch.tsx` – "Everyone scrolls. A few get paid."
- `Circle.tsx` – 12 creators in circular photo grid
- `Journey.tsx` – 4-phase timeline + weekly rhythm
- `Experiences.tsx` – 9 signature experiences + War Room labs
- `Calendar.tsx` – Week-by-week daily schedule (Tabs)
- `Rewards.tsx` – Ranks, games, loot, certificates
- `HowToJoin.tsx` – 6 steps, Apply box, captain call-out, FAQ
- `Accelerator.tsx` – 6-month cohort teaser
- `FooterCta.tsx` – Final CTA + footer credits

### `components/shared/`
Reusable components used across sections:
- `ApplyButton.tsx` – Primary CTA, reads `SITE.applyUrl` + UTM passthrough
- `Countdown.tsx` – Live countdown to deadline (IST)
- `CreatorRing.tsx` – Circular photo with gold ring, niche tag, follower count
- `SectionHeading.tsx` – Consistent heading style
- `Reveal.tsx` – Framer Motion scroll-reveal wrapper
- `WhatsAppFab.tsx` – Floating WhatsApp button

### `components/ui/`
shadcn/ui components (auto-generated, do not edit manually):
- `accordion.tsx`
- `tabs.tsx`
- `sheet.tsx`
- `button.tsx`
- etc.

## Data Files (Single Source of Truth)

**All content lives in `src/data/`**. Changing a date, adding a creator, or editing FAQ text should only require editing these files, never components.

Each data file exports:
- Typed constants (e.g., `export const CREATORS: Creator[]`)
- TypeScript interfaces (defined in `src/types/index.ts`)

**Rule:** Components import from `data/`, never hardcode content strings.

## Naming Conventions
- **Files:** kebab-case for files (`war-room-labs.ts`), PascalCase for components (`WarRoomLabs.tsx`)
- **Components:** PascalCase, one component per file
- **Data exports:** SCREAMING_SNAKE_CASE constants (`SITE`, `CREATORS`)
- **Functions:** camelCase
- **Types:** PascalCase interfaces/types

## Import Aliases
Configure in `tsconfig.json`:
```json
{
  "compilerOptions": {
    "baseUrl": ".",
    "paths": {
      "@/*": ["./src/*"]
    }
  }
}
```

Use `@/components/...`, `@/data/...`, `@/lib/...` in imports.

## Mobile-First Rule
- Design at 360px width first
- Every section stacks to single column on small screens
- Touch targets ≥ 44px
- No horizontal page scroll (wide tables scroll inside their container)
- Use `safe-area-inset` padding for sticky elements

## Accessibility Requirements
- Semantic HTML5 landmarks (`<header>`, `<main>`, `<section>`, `<footer>`)
- One `<h1>` per page
- Proper heading hierarchy (`h2` → `h3`, never skip)
- Visible focus states (Tailwind `focus-visible:` utilities)
- Alt text on all images
- Accordion/Tabs keyboard-navigable (shadcn handles this)
- Color contrast ≥ 4.5:1
- Reduced-motion support (Framer Motion `useReducedMotion` hook)

## Git Workflow
- Commit after each completed task
- Clear, conventional commit messages
- Example: `feat: add countdown component with IST timezone support`
