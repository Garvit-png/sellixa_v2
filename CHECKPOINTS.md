# Implementation Checkpoints

**Project:** Sellixa Creator Sprint 2027 Website  
**Started:** December 2024  
**Status:** 🚧 In Progress

---

## Phase 0: Project Setup

- [x] **0.1** Initialize Next.js project with TypeScript and Tailwind
- [ ] **0.2** Install dependencies (Framer Motion, shadcn/ui, analytics)
- [ ] **0.3** Set up shadcn/ui components
- [x] **0.4** Configure Tailwind theme with CSS variables
- [ ] **0.5** Set up fonts via next/font

---

## Phase 1: Data Layer

- [x] **1.1** Define TypeScript types (`src/types/index.ts`)
- [x] **1.2** Create site config (`src/data/site.ts`)
- [x] **1.3** Create all content data files
- [x] **1.4** Create `CONTENT_TODO.md`

---

## Phase 2: Utility Functions

- [x] **2.1** IST date helpers (`lib/dates.ts`)
- [x] **2.2** Analytics wrapper (`lib/analytics.ts`)
- [x] **2.3** UTM parameter handling (`lib/utm.ts`)

---

## Phase 3: Shared Components

- [ ] **3.1** SectionHeading component
- [ ] **3.2** ApplyButton component (with UTM passthrough)
- [ ] **3.3** Countdown component (IST timezone)
- [ ] **3.4** CreatorRing component
- [ ] **3.5** Reveal component (scroll animation)
- [ ] **3.6** WhatsAppFab component

---

## Phase 4: Section Components

- [ ] **4.1** Navbar (sticky, mobile menu)
- [ ] **4.2** Hero (countdown, stats)
- [ ] **4.3** Pitch (outcome cards)
- [ ] **4.4** Circle (12 creators)
- [ ] **4.5** Journey (4-phase timeline)
- [ ] **4.6** Experiences (9 experiences + War Room labs)
- [ ] **4.7** Calendar (Tabs with smart default)
- [ ] **4.8** Rewards (ranks, games, loot)
- [ ] **4.9** HowToJoin (steps, FAQ)
- [ ] **4.10** Accelerator (teaser)
- [ ] **4.11** FooterCta

---

## Phase 5: App Setup

- [ ] **5.1** Root layout (fonts, metadata, analytics)
- [ ] **5.2** Home page (compose all sections)
- [ ] **5.3** Dynamic Open Graph image
- [ ] **5.4** Sitemap & robots.txt

---

## Phase 6: Polish & Optimization

- [ ] **6.1** Add placeholder image assets
- [ ] **6.2** Section view tracking (IntersectionObserver)
- [ ] **6.3** Dev-only placeholder warnings
- [ ] **6.4** Mobile optimization (360px, touch targets)
- [ ] **6.5** Accessibility audit (Lighthouse ≥ 95)
- [ ] **6.6** Performance optimization (Lighthouse ≥ 90)
- [ ] **6.7** SEO audit (Lighthouse ≥ 95)

---

## Phase 7: Testing & Documentation

- [ ] **7.1** Manual testing (countdown, calendar, UTM, responsive)
- [ ] **7.2** Unit tests (date helpers, UTM helpers)
- [ ] **7.3** Update README (complete)
- [ ] **7.4** Final build test (zero errors)

---

## Phase 8: Deployment

- [ ] **8.1** Deploy to Vercel
- [ ] **8.2** Configure custom domain
- [ ] **8.3** Post-deployment verification (Lighthouse on live site)

---

## Current Progress

**Last Updated:** Dec 20, 2024
**Current Phase:** Phase 3 - Shared Components  
**Next Task:** 3.1 - SectionHeading component

**Completed:**
- ✅ Project structure and config files
- ✅ TypeScript types for all content
- ✅ All data files (site, creators, journey, experiences, War Room, calendar, rewards, FAQ, steps, accelerator)
- ✅ IST date helpers with smart calendar tab logic
- ✅ Analytics and UTM tracking utilities
- ✅ Global CSS with dark theme + gold accent

---

## Notes

- Sprint start date **15 Jan 2027** is assumed (needs confirmation from Sellixa)
- All missing content tracked in `CONTENT_TODO.md`
- Dev warnings will show when placeholders are in use
- Mobile-first approach (most traffic from WhatsApp/Instagram)

---

## Quick Stats

- **Total Tasks:** 45
- **Completed:** 11 (Phase 0-2 complete)
- **In Progress:** Phase 3 - Shared Components
- **Blocked:** None (waiting for pnpm install to complete)
