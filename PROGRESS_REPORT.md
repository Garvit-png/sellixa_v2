# Sellixa Creator Sprint 2027 - Progress Report

**Date:** December 20, 2024  
**Status:** 🟢 Phase 0-2 Complete, Ready for Component Development

---

## ✅ Completed (Phases 0-2)

### Phase 0: Project Setup ✅
- [x] Next.js 15 project structure created
- [x] TypeScript strict mode configured
- [x] Tailwind CSS v3.4 configured with custom theme
- [x] PostCSS, ESLint, Prettier configured
- [x] Folder structure created (`src/`, `public/`, component folders)
- [x] Git initialized with comprehensive `.gitignore`
- [x] Environment variables template (`.env.example`)

### Phase 1: Data Layer ✅
- [x] **TypeScript Types** (`src/types/index.ts`)
  - All interfaces defined: Creator, Journey, Experience, Calendar, Rewards, FAQ, etc.
  - Type-safe data structures throughout

- [x] **Site Config** (`src/data/site.ts`)
  - Single source of truth for dates, fees, URLs
  - IST timezone ISO strings
  - Environment variable integration

- [x] **Content Data Files** (all in `src/data/`)
  - `creators.ts` - 12 creators with consent flags
  - `journey.ts` - 4-phase timeline + weekly rhythm
  - `experiences.ts` - 9 signature experiences
  - `warRoomLabs.ts` - 20+ hands-on workshops
  - `calendar.ts` - Full 45-day schedule (6 weeks, day-by-day)
  - `rewards.ts` - Ranks, games, loot, certificates
  - `faq.ts` - 8 FAQ items for Accordion
  - `steps.ts` - 6-step "How to Join" process
  - `accelerator.ts` - 6-month cohort teaser

- [x] **CONTENT_TODO.md** - Comprehensive tracker for missing content

### Phase 2: Utility Functions ✅
- [x] **Date Helpers** (`src/lib/dates.ts`)
  - IST timezone support (always uses Asia/Kolkata)
  - `getCurrentISTDate()` - Current time in IST
  - `isDeadlinePassed()` - Check if applications closed
  - `isSprintActive()` - Check if Sprint is running
  - `getDefaultCalendarTab()` - **Smart tab selection logic**
  - `getTimeRemaining()` - For countdown component

- [x] **Analytics** (`src/lib/analytics.ts`)
  - `trackEvent()` - Type-safe event tracking
  - Support for GA4 via `@next/third-parties`
  - Dev mode logging when GA_ID not set

- [x] **UTM Tracking** (`src/lib/utm.ts`)
  - `captureUTMParams()` - Capture on first page load
  - `appendUTMParams()` - Append to Apply URL
  - SessionStorage with graceful fallback
  - Supports `utm_source`, `utm_medium`, `utm_campaign`, `ref`

- [x] **Utils** (`src/lib/utils.ts`)
  - `cn()` helper for Tailwind class merging

### Documentation ✅
- [x] **README.md** - Setup, content editing, deployment guide
- [x] **CHECKPOINTS.md** - 45-task tracker with progress
- [x] **CONTENT_TODO.md** - Missing content with owners/deadlines
- [x] Comprehensive specs in `.kiro/specs/creator-sprint-site/`
- [x] Steering files in `.kiro/steering/`

---

## 🚧 In Progress

### Dependencies Installation
- **Status:** Slow network download, `pnpm install` in progress
- **Core packages:** next@15, react@19, react-dom@19
- **Additional:** framer-motion, lucide-react, analytics packages
- **Action needed:** Let install complete, then proceed to Phase 3

---

## 📋 Remaining Work (Phases 3-8)

### Phase 3: Shared Components (6 components)
- [ ] SectionHeading
- [ ] ApplyButton (with UTM passthrough)
- [ ] Countdown (IST timezone, hydration-safe)
- [ ] CreatorRing (circular photo + gold ring)
- [ ] Reveal (Framer Motion scroll animation)
- [ ] WhatsAppFab (floating action button)

### Phase 4: Section Components (11 sections)
- [ ] Navbar (sticky, mobile menu)
- [ ] Hero (countdown, 4 stats)
- [ ] Pitch (6 outcome cards)
- [ ] Circle (12 creators, scroll-snap)
- [ ] Journey (4-phase timeline)
- [ ] Experiences (9 cards + War Room table)
- [ ] Calendar (Tabs with smart default)
- [ ] Rewards (ranks, games, loot)
- [ ] HowToJoin (steps, Apply box, FAQ)
- [ ] Accelerator (teaser)
- [ ] FooterCta (final push)

### Phase 5: App Setup (4 tasks)
- [ ] Root layout (fonts, metadata, analytics, JSON-LD)
- [ ] Home page (compose all sections)
- [ ] Dynamic Open Graph image
- [ ] Sitemap & robots.txt

### Phase 6: Polish & Optimization (7 tasks)
- [ ] Placeholder image assets
- [ ] Section view tracking (IntersectionObserver)
- [ ] Dev-only placeholder warnings
- [ ] Mobile optimization (360px, touch targets ≥44px)
- [ ] Accessibility audit (Lighthouse ≥95)
- [ ] Performance optimization (Lighthouse ≥90)
- [ ] SEO audit (Lighthouse ≥95)

### Phase 7: Testing & Documentation (4 tasks)
- [ ] Manual testing (countdown, calendar, UTM, responsive)
- [ ] Unit tests (date helpers, UTM)
- [ ] Final README update
- [ ] Build verification (`pnpm build` with zero errors)

### Phase 8: Deployment (3 tasks)
- [ ] Deploy to Vercel
- [ ] Configure custom domain
- [ ] Post-deployment verification

---

## 🎯 Next Immediate Steps

1. **Wait for `pnpm install` to complete** (slow network)
2. **Install shadcn/ui** (`pnpm dlx shadcn@latest init`)
3. **Install UI components** (Button, Accordion, Tabs, Sheet)
4. **Create shared components** (Phase 3)
5. **Build section components** (Phase 4)
6. **Compose app** (Phase 5)

---

## 💡 Key Design Decisions Made

1. **IST Timezone Everywhere** - All date logic uses IST, never local timezone
2. **Smart Calendar Tab** - Opens current week during Sprint, Week 1 otherwise
3. **Creator Privacy** - Only render if `consentGiven === true`
4. **UTM Passthrough** - SessionStorage captures visit source, appends to Apply URL
5. **Mobile-First** - Design at 360px, all sections stack on mobile
6. **Dark Theme + Gold** - Heist energy with high contrast
7. **No Backend** - Static site, external forms/payment
8. **Placeholder-Friendly** - Dev warnings, never breaks build

---

## 📊 Progress Summary

```
Phase 0: ████████████████████ 100% (5/5 tasks)
Phase 1: ████████████████████ 100% (4/4 tasks)
Phase 2: ████████████████████ 100% (3/3 tasks)
Phase 3: ░░░░░░░░░░░░░░░░░░░░   0% (0/6 tasks)
Phase 4: ░░░░░░░░░░░░░░░░░░░░   0% (0/11 tasks)
Phase 5: ░░░░░░░░░░░░░░░░░░░░   0% (0/4 tasks)
Phase 6: ░░░░░░░░░░░░░░░░░░░░   0% (0/7 tasks)
Phase 7: ░░░░░░░░░░░░░░░░░░░░   0% (0/4 tasks)
Phase 8: ░░░░░░░░░░░░░░░░░░░░   0% (0/3 tasks)

Overall: ████▒░░░░░░░░░░░░░░░  24% (12/45 tasks)
```

---

## ⚠️ Important Notes

### Sprint Start Date
**15 January 2027 is ASSUMED** (45 days before 28 Feb Gala).  
**ACTION NEEDED:** Confirm with Sellixa/Shwetansh ASAP.  
**Impact:** Affects calendar default tab logic.

### Missing Content
See `CONTENT_TODO.md` for full list. Key items:
- Application form URL
- Razorpay payment link
- WhatsApp number
- Creator photo consents (all currently `false`)
- Masterclass guest names (6 TBAs)
- Campus photos
- Logos (Sellixa, Rishihood)

### Dev Warnings
When running `pnpm dev`, console will show warnings for:
- Missing environment variables
- Creators with TODO follower counts
- Any placeholders in use

**These are intentional** - site will work, just with placeholders.

---

## 🚀 Estimated Time Remaining

- **Phase 3-4 (Components):** 1-2 days
- **Phase 5 (App Setup):** 4-6 hours
- **Phase 6 (Polish):** 6-8 hours
- **Phase 7 (Testing):** 4-6 hours
- **Phase 8 (Deployment):** 2-3 hours

**Total:** 2-3 days for experienced developer

---

## 📝 Commit History

1. `e121d5f` - feat: complete Phase 0-2 (project setup, data layer, utilities)

---

**Ready to proceed to Phase 3 once dependencies install completes.**
