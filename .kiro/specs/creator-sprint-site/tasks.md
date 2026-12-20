# Implementation Tasks: Sellixa Creator Sprint 2027 Website

## Phase 0: Project Setup

### Task 0.1: Initialize Next.js Project
- [ ] Run `pnpm create next-app@latest` with App Router, TypeScript, Tailwind, ESLint
- [ ] Configure `tsconfig.json` with strict mode and path aliases (`@/*`)
- [ ] Add `.env.example` with required environment variables
- [ ] Create folder structure: `src/app/`, `src/components/`, `src/data/`, `src/lib/`, `src/types/`, `public/`
- [ ] Initialize git, create `.gitignore` (include `.env.local`)
- **Commit**: `chore: initialize Next.js 15 project with TypeScript and Tailwind`

### Task 0.2: Install Dependencies
- [ ] Install core: `pnpm add framer-motion lucide-react clsx tailwind-merge date-fns-tz`
- [ ] Install analytics: `pnpm add @vercel/analytics @next/third-parties`
- [ ] Install dev tools: `pnpm add -D prettier eslint-config-prettier`
- [ ] Create `.prettierrc` and `.eslintrc.json` configs
- **Commit**: `chore: install dependencies and configure tooling`

### Task 0.3: Set Up shadcn/ui
- [ ] Run `pnpm dlx shadcn@latest init` (configure for App Router + Tailwind CSS v4)
- [ ] Install components: `pnpm dlx shadcn@latest add button accordion tabs sheet`
- [ ] Verify `components/ui/` folder created
- [ ] Create `lib/utils.ts` with `cn()` helper (if not auto-generated)
- **Commit**: `chore: set up shadcn/ui and install base components`

### Task 0.4: Configure Tailwind Theme
- [ ] Edit `tailwind.config.ts` to add CSS variable-based colors
- [ ] Create `src/styles/globals.css` with:
  - Tailwind directives
  - CSS variables for color palette (background, surface, gold, text, borders)
  - Base styles (smooth scrolling, focus-visible outline)
- [ ] Test color classes work: `bg-background`, `text-gold`, etc.
- **Commit**: `style: configure Tailwind theme with CSS variables`

### Task 0.5: Set Up Fonts
- [ ] Import fonts via `next/font` in `app/layout.tsx`
- [ ] Choose display font (e.g., Space Grotesk or Inter with weight 700/800)
- [ ] Choose body font (e.g., Inter with weights 400/500/600)
- [ ] Apply fonts: `className={`${displayFont.variable} ${bodyFont.variable}`}`
- [ ] Update `globals.css` to reference font variables
- **Commit**: `style: add display and body fonts via next/font`

---

## Phase 1: Data Layer

### Task 1.1: Define TypeScript Types
- [ ] Create `src/types/index.ts`
- [ ] Define interfaces: `Creator`, `JourneyPhase`, `Experience`, `WarRoomLab`, `CalendarWeek`, `CalendarDay`, `Reward`, `FAQItem`, `JoinStep`, `AcceleratorContent`
- [ ] Export all types
- **Commit**: `feat: define TypeScript interfaces for content data`

### Task 1.2: Create Site Config
- [ ] Create `src/data/site.ts`
- [ ] Export `SITE` constant with:
  - `name`, `applyDeadline` (ISO 8601 with +05:30), `sprintStart`, `galaDate`, `feeINR`, `applyUrl`, `paymentUrl`, `whatsappNumber`, `acceleratorOpen`
- [ ] All URLs read from `process.env.NEXT_PUBLIC_*` with fallbacks
- [ ] Add JSDoc comments explaining each field
- **Commit**: `feat: create site config with dates and URLs`

### Task 1.3: Create Content Data Files
- [ ] `src/data/creators.ts` – 12 creators with `consentGiven: false` (use placeholder followers like `"TODO: 120K"`)
- [ ] `src/data/journey.ts` – 4 phases + weekly rhythm
- [ ] `src/data/experiences.ts` – 9 signature experiences
- [ ] `src/data/warRoomLabs.ts` – 20+ War Room labs (name, focus, day)
- [ ] `src/data/calendar.ts` – Week-by-week daily schedule (6 weeks)
- [ ] `src/data/rewards.ts` – Ranks, games, loot, certificate rules
- [ ] `src/data/faq.ts` – 8 FAQ items (question + answer)
- [ ] `src/data/steps.ts` – 6 "How to Join" steps
- [ ] `src/data/accelerator.ts` – 6-month cohort teaser content
- **Commit**: `feat: add all content data files with typed exports`

### Task 1.4: Create CONTENT_TODO.md
- [ ] Create `CONTENT_TODO.md` at repo root
- [ ] List 10 missing content items with checkboxes, owner, deadline
- [ ] Add note: "Dev warning will show when placeholders are in use"
- **Commit**: `docs: create CONTENT_TODO.md for missing content tracking`

---

## Phase 2: Utility Functions

### Task 2.1: Date Helpers (IST)
- [ ] Create `src/lib/dates.ts`
- [ ] Import `date-fns-tz` for timezone handling
- [ ] Functions:
  - `getCurrentISTDate()` – returns current date in IST
  - `getDefaultCalendarTab(sprintStart: Date, galaDate: Date, calendarWeeks: CalendarWeek[])` – returns default tab index
  - `isSprintActive(sprintStart: Date, galaDate: Date)` – boolean
  - `isDeadlinePassed(deadline: Date)` – boolean
- [ ] Unit test with Vitest (before Sprint, during each week, after Sprint)
- **Commit**: `feat: add IST date helpers with unit tests`

### Task 2.2: Analytics Wrapper
- [ ] Create `src/lib/analytics.ts`
- [ ] Export `trackEvent(name: string, params?: Record<string, any>)` function
- [ ] Wraps Google Analytics 4 event tracking (via `@next/third-parties`)
- [ ] Add type safety for event names (enum or string union)
- **Commit**: `feat: create analytics event tracking wrapper`

### Task 2.3: UTM Parameter Handling
- [ ] Create `src/lib/utm.ts`
- [ ] Functions:
  - `captureUTMParams()` – reads URL params, stores in sessionStorage (with try/catch)
  - `appendUTMParams(baseUrl: string)` – appends stored params to URL
- [ ] Handle `utm_source`, `utm_medium`, `utm_campaign`, `ref`
- [ ] Support short campaign links like `?utm_source=instagram`
- **Commit**: `feat: add UTM parameter capture and passthrough`

---

## Phase 3: Shared Components

### Task 3.1: SectionHeading Component
- [ ] Create `src/components/shared/SectionHeading.tsx`
- [ ] Props: `title`, `subtitle?`, `align?: 'left' | 'center'`
- [ ] Styling: `text-4xl md:text-5xl font-bold`, optional subtitle below
- [ ] Export as default
- **Commit**: `feat: create SectionHeading shared component`

### Task 3.2: ApplyButton Component
- [ ] Create `src/components/shared/ApplyButton.tsx`
- [ ] Props: `section: string`, `size?: 'sm' | 'md' | 'lg'`, `fullWidth?: boolean`
- [ ] Reads `SITE.applyUrl`, appends UTM params via `appendUTMParams()`
- [ ] Tracks `apply_click` event with section param
- [ ] If URL is missing: disabled state + console warning (dev only)
- [ ] Styling: gold background, hover/focus states
- **Commit**: `feat: create ApplyButton with UTM passthrough and analytics`

### Task 3.3: Countdown Component
- [ ] Create `src/components/shared/Countdown.tsx`
- [ ] Props: `deadline: Date` (ISO string)
- [ ] Client component (`'use client'`)
- [ ] State: days, hours, minutes, seconds
- [ ] Update every second (useEffect with setInterval)
- [ ] Render after mount to avoid hydration mismatch
- [ ] After deadline: show "Applications are closed" message
- [ ] Urgency styling: when < 24 hours, text color changes to warning
- [ ] Displays 4 stat boxes (days, hours, mins, secs)
- **Commit**: `feat: create Countdown component with IST deadline handling`

### Task 3.4: CreatorRing Component
- [ ] Create `src/components/shared/CreatorRing.tsx`
- [ ] Props: `creator: Creator`
- [ ] Circular photo with gold ring border (CSS or SVG)
- [ ] Niche badge overlay (bottom center)
- [ ] Name, handle, follower count below
- [ ] Hover effect: ring glows, photo scales
- [ ] Uses `next/image` with blur placeholder
- **Commit**: `feat: create CreatorRing component for creator profiles`

### Task 3.5: Reveal Component (Scroll Animation)
- [ ] Create `src/components/shared/Reveal.tsx`
- [ ] Wraps children with Framer Motion `motion.div`
- [ ] Effect: fade in + slide up 20px on scroll
- [ ] Trigger: `whileInView`, `once: true`
- [ ] Respect `prefers-reduced-motion` (use `useReducedMotion` hook)
- **Commit**: `feat: create Reveal component for scroll animations`

### Task 3.6: WhatsAppFab Component
- [ ] Create `src/components/shared/WhatsAppFab.tsx`
- [ ] Floating Action Button (bottom-right, `fixed`)
- [ ] Link: `https://wa.me/{SITE.whatsappNumber}?text=Hi, I have a question about Creator Sprint 2027`
- [ ] Hidden if `SITE.whatsappNumber` is empty
- [ ] Icon: lucide-react `MessageCircle` or WhatsApp icon
- [ ] Tracks `whatsapp_click` event
- [ ] Respects safe-area-inset on mobile
- **Commit**: `feat: create WhatsApp floating action button`

---

## Phase 4: Section Components

### Task 4.1: Navbar Component
- [ ] Create `src/components/sections/Navbar.tsx`
- [ ] Desktop: logos (left), section links (center), Apply button (right)
- [ ] Mobile: logos (left), hamburger + Apply button (right)
- [ ] Sticky: `sticky top-0 z-50`, backdrop blur
- [ ] Sheet (mobile menu) with section links
- [ ] Smooth scroll to section anchors
- [ ] Active section highlight (IntersectionObserver)
- **Commit**: `feat: create Navbar with sticky positioning and mobile menu`

### Task 4.2: Hero Component
- [ ] Create `src/components/sections/Hero.tsx`
- [ ] Elements:
  - Event name (h1)
  - Tagline (computed from dates)
  - Dates (computed from `SITE.sprintStart` and `SITE.galaDate`)
  - Countdown component
  - Apply button (large)
  - 4 key-number stats (grid: 2×2 mobile, 1×4 desktop)
- [ ] Background: dark gradient
- [ ] Responsive: full viewport height on desktop, auto on mobile
- **Commit**: `feat: create Hero section with countdown and stats`

### Task 4.3: Pitch Component
- [ ] Create `src/components/sections/Pitch.tsx`
- [ ] Headline: "Everyone scrolls. A few get paid."
- [ ] 6 outcome cards (icon, title, description) from data
- [ ] Grid: 1 col mobile, 2 col tablet, 3 col desktop
- [ ] Brand deal promise callout (gold border)
- [ ] Apply button at bottom
- **Commit**: `feat: create Pitch section with outcome cards`

### Task 4.4: Circle Component
- [ ] Create `src/components/sections/Circle.tsx`
- [ ] Headline + "9M+ combined reach" stat
- [ ] Filter creators: only render if `consentGiven === true`
- [ ] Mobile: horizontal scroll-snap (`overflow-x-scroll snap-x`)
- [ ] Desktop: grid 4×3
- [ ] Uses `CreatorRing` component
- **Commit**: `feat: create Circle section with creator profiles`

### Task 4.5: Journey Component
- [ ] Create `src/components/sections/Journey.tsx`
- [ ] 4-phase vertical timeline (mobile), horizontal on desktop
- [ ] Timeline dots (gold), phase name, week range, description
- [ ] Weekly rhythm table/cards (Mon–Thu, Fri, Sat, Sun)
- **Commit**: `feat: create Journey section with 4-phase timeline`

### Task 4.6: Experiences Component
- [ ] Create `src/components/sections/Experiences.tsx`
- [ ] 9 signature experience cards (emoji/icon, name, description)
- [ ] Grid: 1 col mobile, 2 col tablet, 3 col desktop
- [ ] War Room labs table (horizontally scrollable on mobile)
- [ ] Apply button at bottom
- **Commit**: `feat: create Experiences section with War Room labs table`

### Task 4.7: Calendar Component
- [ ] Create `src/components/sections/Calendar.tsx`
- [ ] shadcn Tabs component (one tab per week)
- [ ] Default tab computed via `getDefaultCalendarTab()` from `lib/dates.ts`
- [ ] Tab content: daily schedule (table on desktop, cards on mobile)
- [ ] Track `calendar_tab_change` event
- **Commit**: `feat: create Calendar section with smart default tab`

### Task 4.8: Rewards Component
- [ ] Create `src/components/sections/Rewards.tsx`
- [ ] 4 subsections: Ranks, Games, Loot, Certificates
- [ ] Rank badges (visual icons or cards)
- [ ] Game examples (cards)
- [ ] Loot examples (cards)
- [ ] Certificate rules (text)
- [ ] Apply button at bottom
- **Commit**: `feat: create Rewards section with ranks and loot`

### Task 4.9: HowToJoin Component
- [ ] Create `src/components/sections/HowToJoin.tsx`
- [ ] 6-step timeline (vertical on mobile, horizontal on desktop)
- [ ] Apply box callout (gold border, fee details)
- [ ] Captain call-out (separate card)
- [ ] FAQ accordion (shadcn Accordion, 8 questions)
- [ ] Track `faq_open` event with question param
- [ ] Apply button at bottom
- **Commit**: `feat: create HowToJoin section with FAQ accordion`

### Task 4.10: Accelerator Component
- [ ] Create `src/components/sections/Accelerator.tsx`
- [ ] Headline: "The Sprint is the trial. The Accelerator is the career."
- [ ] Program details (6 months, July–Dec, scholarship info)
- [ ] CTA depends on `SITE.acceleratorOpen`:
  - `false`: "Fees announced at Gala, 28 Feb" (no button or disabled)
  - `true`: "Applications open" + Apply button
- **Commit**: `feat: create Accelerator teaser section`

### Task 4.11: FooterCta Component
- [ ] Create `src/components/sections/FooterCta.tsx`
- [ ] Headline: "Your feed is the heist. Are you in?"
- [ ] Apply button (large, centered)
- [ ] Footer: credits, links, social icons (if provided)
- **Commit**: `feat: create FooterCta section with final CTA`

---

## Phase 5: App Setup

### Task 5.1: Root Layout
- [ ] Edit `src/app/layout.tsx`
- [ ] Add fonts (display + body) via `next/font`
- [ ] Add metadata: title, description, Open Graph, Twitter Card
- [ ] Add Vercel Analytics + GA4 (via `@next/third-parties`)
- [ ] Add JSON-LD schema: `Event` (for the Sprint) + `FAQPage`
- [ ] Import `globals.css`
- **Commit**: `feat: configure root layout with metadata and analytics`

### Task 5.2: Home Page
- [ ] Edit `src/app/page.tsx`
- [ ] Import all section components
- [ ] Compose in order: Hero, Pitch, Circle, Journey, Experiences, Calendar, Rewards, HowToJoin, Accelerator, FooterCta
- [ ] Wrap sections with `<main>` landmark
- [ ] Add Navbar at top
- [ ] Add WhatsAppFab at bottom
- [ ] Each section has `id` attribute for anchor links
- **Commit**: `feat: compose home page with all sections`

### Task 5.3: Dynamic Open Graph Image
- [ ] Create `src/app/opengraph-image.tsx`
- [ ] Generate image with event name, dates, deadline (using Vercel OG)
- [ ] Size: 1200×630px
- [ ] Style: dark background, gold text, bold typography
- **Commit**: `feat: add dynamic Open Graph image generator`

### Task 5.4: Sitemap & Robots
- [ ] Create `src/app/sitemap.ts`
- [ ] Export sitemap with single URL (home page) and `lastModified`
- [ ] Create `src/app/robots.ts`
- [ ] Allow all bots, reference sitemap
- **Commit**: `feat: add sitemap and robots.txt`

---

## Phase 6: Polish & Optimization

### Task 6.1: Image Assets
- [ ] Create placeholder folders: `public/creators/`, `public/campus/`, `public/logos/`
- [ ] Add placeholder images (gradient circles for creators, gradient blocks for campus)
- [ ] Add text-based logo placeholders (SVG with "SELLIXA" / "RISHIHOOD")
- [ ] Add favicon.ico and apple-touch-icon.png
- **Commit**: `feat: add placeholder image assets`

### Task 6.2: Section View Tracking
- [ ] Add IntersectionObserver to track when sections enter viewport
- [ ] Track `section_view` event with section name
- [ ] Implement in Navbar or as a separate hook
- **Commit**: `feat: add section view tracking with IntersectionObserver`

### Task 6.3: Dev-Only Placeholder Warnings
- [ ] In `app/layout.tsx` or `page.tsx`, add useEffect (dev only)
- [ ] Check if `SITE.applyUrl` starts with "#" or is empty
- [ ] Check if `SITE.whatsappNumber` is empty
- [ ] Check if any creator has `followers` containing "TODO"
- [ ] Log warnings to console (only if `NODE_ENV === 'development'`)
- **Commit**: `feat: add dev-only warnings for missing content`

### Task 6.4: Mobile Optimization
- [ ] Test at 360px, 390px widths
- [ ] Ensure no horizontal scroll (except War Room table container)
- [ ] Touch targets ≥ 44px
- [ ] Safe-area-inset padding for sticky elements
- [ ] Horizontal scroll-snap for creators works smoothly
- **Commit**: `fix: optimize mobile layout and touch targets`

### Task 6.5: Accessibility Audit
- [ ] Run Lighthouse (mobile) and fix issues
- [ ] Ensure color contrast ≥ 4.5:1
- [ ] Verify focus states visible on all interactive elements
- [ ] Check heading hierarchy (one h1, proper h2/h3 nesting)
- [ ] Add skip-to-content link (visually hidden, keyboard accessible)
- [ ] Test keyboard navigation (Tab, Enter, Arrow keys for Tabs/Accordion)
- **Commit**: `a11y: improve accessibility (Lighthouse score ≥ 95)`

### Task 6.6: Performance Optimization
- [ ] Run Lighthouse (mobile) and fix issues
- [ ] Ensure all images use `next/image` with proper sizes
- [ ] Lazy load images below the fold
- [ ] Add blur placeholders for all images
- [ ] Check bundle size (use `@next/bundle-analyzer` if needed)
- [ ] Target: Performance score ≥ 90
- **Commit**: `perf: optimize images and bundle size (Lighthouse ≥ 90)`

### Task 6.7: SEO Audit
- [ ] Run Lighthouse (mobile) SEO audit
- [ ] Verify meta tags (title, description, canonical)
- [ ] Verify Open Graph + Twitter Card tags
- [ ] Verify JSON-LD schemas render correctly
- [ ] Check sitemap.xml and robots.txt accessible
- [ ] Target: SEO score ≥ 95
- **Commit**: `seo: improve metadata and structured data (Lighthouse ≥ 95)`

---

## Phase 7: Testing & Documentation

### Task 7.1: Manual Testing
- [ ] Test countdown before/after deadline (mock date if needed)
- [ ] Test calendar default tab (before Sprint, mock during Sprint, after Sprint)
- [ ] Test Apply button UTM passthrough (add `?utm_source=test&ref=instagram` to URL)
- [ ] Test WhatsApp FAB link
- [ ] Test FAQ accordion (open/close, keyboard navigation)
- [ ] Test responsive layouts (360px, 768px, 1280px)
- [ ] Test in Safari iOS, Chrome Android
- **Commit**: `test: manual testing across devices and states`

### Task 7.2: Unit Tests (Optional but Recommended)
- [ ] Install Vitest: `pnpm add -D vitest @testing-library/react @testing-library/jest-dom`
- [ ] Write unit tests for `lib/dates.ts` (default calendar tab logic)
- [ ] Write unit tests for `lib/utm.ts` (capture/append params)
- [ ] Run `pnpm vitest` and ensure all pass
- **Commit**: `test: add unit tests for date and UTM helpers`

### Task 7.3: Create README
- [ ] Create comprehensive README.md with:
  - Project overview
  - Local setup (`pnpm install`, `pnpm dev`)
  - Environment variables (copy from `.env.example`)
  - How to edit content (point to `src/data/` files)
  - How to deploy to Vercel (link Vercel project, set env vars, connect domain)
  - Tech stack summary
  - Lighthouse score targets
  - Link to `CONTENT_TODO.md`
- **Commit**: `docs: create comprehensive README`

### Task 7.4: Final Build Test
- [ ] Run `pnpm build` and ensure zero errors
- [ ] Run `tsc --noEmit` and ensure zero TypeScript errors
- [ ] Run `pnpm lint` and ensure zero ESLint errors
- [ ] Run `pnpm build && pnpm start` and test production build locally
- **Commit**: `chore: final build verification`

---

## Phase 8: Deployment

### Task 8.1: Deploy to Vercel
- [ ] Push code to GitHub/GitLab
- [ ] Connect Vercel project to repo
- [ ] Set environment variables in Vercel dashboard (from `.env.example`)
- [ ] Trigger deployment
- [ ] Verify deployment successful

### Task 8.2: Configure Custom Domain (When Available)
- [ ] Add custom domain in Vercel (e.g., `sprint.sellixa.in`)
- [ ] Update DNS records
- [ ] Enable HTTPS
- [ ] Update `SITE.applyUrl` with final domain in production

### Task 8.3: Post-Deployment Verification
- [ ] Run Lighthouse on live site (mobile)
- [ ] Verify Performance ≥ 90, Accessibility ≥ 95, SEO ≥ 95
- [ ] Test Apply button UTM passthrough on live site
- [ ] Test WhatsApp FAB on live site
- [ ] Test countdown shows correct IST time
- [ ] Test responsive layouts on real devices

---

## Summary

**Total tasks:** ~45
**Estimated effort:** 2–3 days for experienced developer

**Critical path:**
1. Project setup (Phase 0)
2. Data layer (Phase 1)
3. Shared components (Phase 3)
4. Section components (Phase 4)
5. App setup (Phase 5)
6. Polish & optimization (Phase 6)
7. Deployment (Phase 8)

**Testing milestones:**
- After Phase 5: Full page visible, manual smoke test
- After Phase 6: Lighthouse audits pass
- After Phase 8: Production deployment verified

**Approval gate:** Do not start implementation until Garvit approves `requirements.md`, `design.md`, and `tasks.md`.
