# Requirements: Sellixa Creator Sprint 2027 Website

## Project Overview

A single-page marketing website for the Sellixa Creator Sprint 2027, a 45-day creator bootcamp for Rishihood University students. The primary goal is to maximize applications before the deadline of **10 January 2027, 11:59 pm IST**.

## Target Audience

- **Primary:** Rishihood University students (aspiring creators)
- **Device profile:** Mobile-first (most traffic from WhatsApp/Instagram links)
- **Context:** Low attention span, quick scrolling, needs immediate clarity
- **Barrier:** No followers required, phone-only acceptable, ₹1,499 fee

## Business Requirements

### BR-1: Application Conversion
- **Goal:** Maximize applications before deadline
- **Success metric:** High click-through rate from landing to Apply form
- **UTM tracking:** Capture visit source (Instagram, WhatsApp, poster) and append to Apply URL
- **Multiple CTAs:** Apply button appears at navbar (sticky) and end of most sections

### BR-2: External Integration Points
- **Application form:** Google Form or Tally (external link, URL via env var)
- **Payment:** Razorpay link (external, URL via env var)
- **WhatsApp contact:** Floating FAB with pre-filled message (number via env var)
- **No backend/database:** This is a static site with no server-side logic

### BR-3: Content Management
- **Single source of truth:** All content in `src/data/*.ts` files
- **Non-technical editing:** Changing dates, adding creators, updating FAQ should only require editing data files
- **Type safety:** All content exports are strongly typed

### BR-4: Critical Dates (IST timezone)
- **Application deadline:** 10 January 2027, 23:59
- **Sprint start:** 15 January 2027 (ASSUMPTION – confirm with Sellixa/Shwetansh)
- **Sprint end / Gala:** 28 February 2027
- **Accelerator:** July–December 2027 (mentioned, not yet open for applications)

### BR-5: Fee & Incentives
- **Fee:** ₹1,499 (single source: `SITE.feeINR`)
- **Captain incentive:** 100% scholarship for best captain
- **Crew incentive:** 50% scholarship per member for best crew
- **Accelerator scholarship:** Announced at Gala (28 Feb)

## Functional Requirements

### FR-1: Countdown Timer
- Display days, hours, minutes, seconds until application deadline
- **Always compute against IST** (not user's local timezone)
- Update every second (client-side)
- After deadline: display "Applications are closed" message
- After deadline: Apply buttons show "Applications closed" (visible but not clickable)
- Prevent hydration mismatch (render after mount)

### FR-2: Calendar with Smart Default Tab
- Week-by-week daily schedule (Days 1–3 through Gala) using shadcn Tabs
- **Before Sprint starts:** Tab 1 (Days 1–3) opens by default
- **During Sprint:** Current week's tab opens by default (compute from `sprintStart` in IST)
- **After Sprint ends:** Still functional for reference
- Logic in `lib/dates.ts`, must be unit-testable

### FR-3: Creator Privacy Controls
- Only render creators where `consentGiven === true` in data file
- Use placeholder avatars until real photos + consent arrive
- Never invent real follower counts (use `TODO` placeholder values, clearly marked)
- Data structure: `{ name, handle, niche, followers, photo, consentGiven }`

### FR-4: UTM Parameter Passthrough
- On first page load, capture URL params: `utm_source`, `utm_medium`, `utm_campaign`, `ref`
- Store in sessionStorage (wrap in try/catch for incognito mode)
- Append captured params to Apply URL when user clicks any Apply button
- Support short campaign links like `?utm_source=instagram`
- Implementation in `lib/utm.ts`

### FR-5: Section Navigation
- Desktop: horizontal links in navbar (Pitch, Circle, Journey, etc.)
- Mobile: hamburger menu opens shadcn Sheet with section links
- Smooth scroll to section anchors
- Active section highlight via IntersectionObserver
- All sections have anchor IDs matching their name

### FR-6: Sticky Apply Button
- Always visible in navbar on all screen sizes
- Uses shared `ApplyButton` component
- Tracks analytics event: `apply_click` with param `section: "navbar"`

### FR-7: WhatsApp Floating Action Button
- Bottom-right floating button (above viewport edge, respects safe-area-inset)
- Link format: `https://wa.me/<number>?text=Hi, I have a question about Creator Sprint 2027`
- Hidden if `NEXT_PUBLIC_WHATSAPP` env var is empty
- Tracks analytics event: `whatsapp_click`

### FR-8: Analytics Event Tracking
Wrapper function `trackEvent(name, params)` in `lib/analytics.ts`. Track:
- `apply_click` – param: `section` (which CTA was clicked)
- `whatsapp_click`
- `faq_open` – param: question text
- `calendar_tab_change` – param: week number
- `section_view` – param: section name (via IntersectionObserver)

**Goal:** Learn visit-to-apply rate and best channel.

### FR-9: FAQ with SEO
- shadcn Accordion component
- JSON-LD schema: `FAQPage`
- 8 questions covering: eligibility, deadlines, fee, refund, solo/team, devices, followers not required, captain benefits

### FR-10: Responsive Behavior
- Mobile (360px–767px): single column, horizontal scroll-snap for creators, hamburger menu
- Tablet (768px–1023px): 2-column grids where appropriate
- Desktop (1024px+): full horizontal layout
- **No horizontal page scroll** (wide tables like War Room labs scroll inside their container)

## Non-Functional Requirements

### NFR-1: Performance
- Lighthouse mobile score ≥ 90 (Performance)
- next/image for all images (WebP/AVIF, explicit dimensions, lazy load below fold)
- Fonts loaded via next/font with proper fallbacks
- Code splitting via Next.js App Router

### NFR-2: Accessibility
- Lighthouse mobile score ≥ 95 (Accessibility)
- Semantic HTML5 landmarks
- One `<h1>` per page, proper heading hierarchy
- Visible focus states (Tailwind `focus-visible:`)
- Alt text on all images
- Keyboard-navigable Accordion/Tabs (shadcn handles this)
- Color contrast ≥ 4.5:1
- Respect `prefers-reduced-motion` (Framer Motion `useReducedMotion` hook)

### NFR-3: SEO
- Lighthouse mobile score ≥ 95 (SEO)
- Metadata API: title, description, canonical URL
- Open Graph + Twitter Card meta tags
- Dynamic `opengraph-image.tsx` (event name + dates + deadline)
- JSON-LD schemas: `Event` + `FAQPage`
- Sitemap (sitemap.ts), robots.txt (robots.ts)

### NFR-4: Browser Support
- Modern browsers (last 2 versions)
- Safari iOS 14+
- Chrome Android current
- No IE11 support

### NFR-5: Type Safety
- TypeScript strict mode
- Zero `any` types
- All data exports strongly typed
- `tsc --noEmit` passes in CI

### NFR-6: Code Quality
- ESLint with Next.js config (zero errors)
- Prettier formatting (enforced)
- Conventional commit messages
- Components < 300 lines (split if larger)

## Content Requirements

### Page Sections (in order)
1. **Navbar** – Logos (Sellixa × Rishihood), section links, sticky Apply button
2. **Hero** – Event name, tagline, dates, countdown, 4 key-number stats, Apply CTA
3. **The Pitch** – "Everyone scrolls. A few get paid." + 6 outcome cards + brand deal promise
4. **Sellixa Circle** – 12 creators across 10 niches, `CreatorRing` component, "9M+ combined reach"
5. **The Journey** – 4 phases (basics, habit, level up, advanced) + weekly rhythm
6. **Experiences** – 9 signature experiences (incl. Sprint Podcast) + War Room labs table
7. **Calendar** – Week-by-week daily schedule (shadcn Tabs, smart default tab)
8. **Rewards** – Ranks, games, brand deals, loot, certificate rules
9. **How to Join** – 6-step timeline, Apply box (fee + "no followers needed"), captain call-out, FAQ
10. **Accelerator Teaser** – "Sprint is trial, Accelerator is career" + scholarship info + CTA (depends on `SITE.acceleratorOpen`)
11. **Footer CTA** – "Your feed is the heist. Are you in?" + Apply button + credits

### Content Sources
All content lives in `src/data/`:
- `site.ts` – Dates, links, fee, contact (single source of truth)
- `creators.ts` – 12 creators with consent flags
- `journey.ts` – 4-phase structure + weekly rhythm
- `experiences.ts` – 9 signature experiences
- `warRoomLabs.ts` – War Room labs table
- `calendar.ts` – Week-by-week daily schedule
- `rewards.ts` – Ranks, games, loot, certificates
- `faq.ts` – 8 FAQ questions + answers
- `steps.ts` – 6 "How to Join" steps
- `accelerator.ts` – 6-month cohort teaser content

### Missing Content (Do Not Block Build)
Create `CONTENT_TODO.md` at repo root listing:
- [ ] Application form URL (Google Form/Tally)
- [ ] Razorpay payment link
- [ ] WhatsApp contact number
- [ ] Written OK for Rishihood name/logo usage
- [ ] Creator photo consents (12 creators)
- [ ] 6 masterclass guest names (currently "To be announced")
- [ ] Gala panel details (currently "To be announced")
- [ ] Real campus/event photos (using gradient placeholders)
- [ ] Final production domain
- [ ] Accelerator fee + application date

**Dev-only warning:** Log to console when placeholders are in use (`NODE_ENV === 'development'`).

## Design Requirements

### DR-1: Brand Identity
- **Theme:** Heist energy – "Your feed is the heist. Are you in?"
- **Color palette:** Dark base, gold accent (rings, CTAs), high contrast
- **Typography:** Bold display font (headings), clean body font (text)
- **Imagery:** Circular creator photos with gold rings, campus/event photos

### DR-2: Mobile-First
- Design at 360px width first
- Touch targets ≥ 44px
- Sticky elements use `safe-area-inset` padding
- Every section stacks to single column on small screens

### DR-3: Animation
- Framer Motion for subtle effects (fade/slide on scroll)
- Never distracting, always purposeful
- Respect `prefers-reduced-motion`
- No auto-playing video

## Environment Variables

Required in `.env.local` and `.env.example`:
```
NEXT_PUBLIC_APPLY_URL=          # Google Form/Tally link
NEXT_PUBLIC_PAYMENT_URL=        # Razorpay link
NEXT_PUBLIC_WHATSAPP=           # WhatsApp number (without +)
NEXT_PUBLIC_GA_ID=              # Google Analytics 4 Measurement ID
```

If a URL is missing, Apply buttons render in a disabled-looking state with a dev-only console warning. Never render a broken `href="#"` in production.

## Definition of Done

- [ ] `pnpm build` succeeds with zero TypeScript/ESLint errors
- [ ] Lighthouse mobile scores: Performance ≥ 90, Accessibility ≥ 95, SEO ≥ 95
- [ ] Responsive at 360px, 390px, 768px, 1280px widths
- [ ] Countdown shows correct IST time and handles post-deadline state
- [ ] All Apply buttons use `SITE.applyUrl` with UTM passthrough
- [ ] Only creators with `consentGiven === true` are rendered
- [ ] Calendar default tab logic works (before/during/after Sprint)
- [ ] README documents: local setup, env vars, content editing, Vercel deployment
- [ ] `.env.example` lists all required variables
- [ ] `CONTENT_TODO.md` exists at repo root

## Out of Scope

- User authentication or accounts
- Backend API or database
- Application form handling (external)
- Payment processing (external)
- CMS or admin panel (content in TypeScript files)
- Multi-language support (English only)
- Dark/light mode toggle (single dark theme)

## Assumptions & Risks

### Assumptions
1. **Sprint start date:** 15 January 2027 (45 days before 28 Feb Gala) – **confirm with Sellixa/Shwetansh**
2. Creator photos + consents will arrive during development
3. Rishihood University approves name/logo usage
4. Final domain will be `sprint.sellixa.in` or similar

### Risks
1. **Missing content blocks deployment** – Mitigated by using placeholders + `CONTENT_TODO.md`
2. **IST timezone complexity** – Mitigated by dedicated `lib/dates.ts` with unit tests
3. **Mobile performance on slow networks** – Mitigated by next/image optimization + lazy loading
4. **Last-minute content changes** – Mitigated by single-source-of-truth data files

## Success Metrics

- **Primary:** Application conversion rate (visits → Apply clicks)
- **Secondary:** Source attribution (Instagram vs WhatsApp vs poster)
- **Technical:** Lighthouse scores meet targets, zero build errors
- **User:** Page load time < 3s on 3G, smooth scrolling on old phones
