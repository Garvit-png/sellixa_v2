# Product Requirements

## Project Overview
**Sellixa Creator Sprint 2027** is a 45-day creator bootcamp for Rishihood University students. This is a single-page marketing website to maximize applications before the deadline.

## Primary Goal
**Maximize applications before 10 January 2027, 11:59 pm IST.**

## Target Audience
- Rishihood University students
- Aspiring creators (any follower count, phone-only is acceptable)
- Mobile-first: most visitors arrive from WhatsApp/Instagram on a phone

## Key Dates (IST)
- **Application deadline:** 10 January 2027, 11:59 pm
- **Sprint start:** 15 January 2027 (ASSUMPTION – confirm with Sellixa)
- **Gala:** 28 February 2027
- **Accelerator:** July–December 2027 (mentioned, applications not yet open)

## Business Requirements
- **Fee:** ₹1,499 (single source of truth in `SITE.feeINR`)
- **No backend/database:** Applications via external form (Google Form/Tally), payment via Razorpay
- **UTM tracking:** Capture visit source (Instagram, WhatsApp, poster) and append to Apply URL
- **WhatsApp integration:** Floating contact button (if number provided)

## Brand Voice
- **Heist energy:** "Your feed is the heist. Are you in?"
- Dark theme with gold accents (rings, CTAs)
- Bold, high-contrast design
- Aspirational but accessible (no followers needed)

## User Journey
1. **Land on page** (from Instagram/WhatsApp link with UTM/ref)
2. **See countdown** → urgency
3. **Scan pitch** → "I could get paid for this"
4. **See creators** → "People like me are doing this"
5. **Understand journey** → "I know what to expect"
6. **Check calendar** → "This fits my schedule"
7. **Read FAQ** → objections handled
8. **Apply** → one-click to form with UTM preserved

## Conversion Optimization
- **Apply button always visible** (sticky in navbar)
- **Multiple Apply CTAs** (end of most sections)
- **Countdown urgency** (days/hours/minutes/seconds)
- **Social proof:** 12 creators, 9M+ combined reach
- **Low barrier:** ₹1,499, no followers needed, phone-only OK
- **Captain incentive:** 100% scholarship for best captain

## Content Strategy
- **Outcomes-focused:** "Get paid for content" comes before "Learn video editing"
- **Specific, not vague:** "9 signature experiences" with names, not "great learning"
- **Student-first:** Rishihood campus, student creators, relatable language
- **Transparent:** Show full calendar, rewards system, FAQ with real questions

## Sections (in order)
1. **Navbar** – Logos, section links, sticky Apply
2. **Hero** – Name, dates, countdown, 4 key stats
3. **Pitch** – 6 outcome cards + brand deal promise
4. **Circle** – 12 creators across 10 niches
5. **Journey** – 4 phases + weekly rhythm
6. **Experiences** – 9 experiences + War Room labs
7. **Calendar** – Week-by-week daily schedule (opens current week during Sprint)
8. **Rewards** – Ranks, games, loot, certificates
9. **How to Join** – 6 steps, Apply box, captain call-out, FAQ
10. **Accelerator** – 6-month cohort teaser (applications not yet open)
11. **Footer CTA** – Final push + credits

## Critical Features
### Countdown Timer
- Client-side, updates every second
- **Always IST**, never user's local timezone
- After deadline: "Applications are closed" + disabled Apply buttons
- Avoid hydration mismatch (render after mount)

### Calendar Default Tab
- **Before Sprint:** Tab 1 (Days 1–3) opens by default
- **During Sprint:** Current week's tab opens (computed from `sprintStart` in IST)
- **After Sprint:** Still functional for reference

### Creator Data Privacy
- Only render creators where `consentGiven === true`
- Use placeholder avatars until consent + real photos arrive
- Do NOT invent real follower counts (use `TODO` placeholders)

### UTM Passthrough
- Capture `utm_source`, `utm_medium`, `utm_campaign`, `ref` from URL on first load
- Store in sessionStorage (with try/catch for incognito mode)
- Append to Apply URL: `SITE.applyUrl + "?utm_source=..." + "&ref=..."`
- Support short campaign links like `?utm_source=instagram`

### WhatsApp FAB
- Floating Action Button (bottom-right, above Apply button)
- Link: `https://wa.me/<number>?text=Hi, I have a question about Creator Sprint 2027`
- Hidden if `NEXT_PUBLIC_WHATSAPP` env var is empty

### Sticky Apply Button
- Always visible in navbar on all screen sizes
- Uses `ApplyButton` shared component
- Tracks analytics event with `section: "navbar"`

## Analytics Events
Track these custom events (via `lib/analytics.ts`):
- `apply_click` – param: `section` (which CTA was clicked)
- `whatsapp_click`
- `faq_open` – param: question text
- `calendar_tab_change` – param: week number
- `section_view` – param: section name (via IntersectionObserver)

**Goal:** Learn visit-to-apply rate and best channel (Instagram vs WhatsApp vs poster).

## SEO & Sharing
- **Title:** "Sellixa Creator Sprint 2027 | 45-Day Creator Bootcamp at Rishihood"
- **Description:** "Join 50 Rishihood students in a 45-day creator bootcamp. Learn, build, grow – and get paid. Applications close 10 Jan 2027. Fee: ₹1,499."
- **Open Graph image:** Dynamic (event name + dates + deadline) via `opengraph-image.tsx`
- **JSON-LD schemas:** `Event` + `FAQPage`
- **Sitemap & robots.txt**

## Responsive Breakpoints
- **Mobile:** 360px–767px (priority)
- **Tablet:** 768px–1023px
- **Desktop:** 1024px+

## Performance Targets (Lighthouse Mobile)
- **Performance:** ≥ 90
- **Accessibility:** ≥ 95
- **SEO:** ≥ 95
- **Best Practices:** ≥ 90

## Missing Content (Do Not Block Build)
Create `CONTENT_TODO.md` at repo root with these items:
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

**Dev-only warning:** Log to console when placeholders are in use (NODE_ENV === 'development').

## Definition of Done
- [ ] `pnpm build` passes with zero TypeScript/ESLint errors
- [ ] Lighthouse mobile scores meet targets
- [ ] Works at 360px, 390px, 768px, 1280px widths
- [ ] Countdown shows correct IST time and handles deadline passed state
- [ ] All Apply buttons use `SITE.applyUrl` with UTM passthrough
- [ ] Only creators with `consentGiven === true` are rendered
- [ ] Calendar default tab logic works (before/during/after Sprint)
- [ ] README documents local setup, env vars, content editing, Vercel deployment
- [ ] `.env.example` lists all required variables

## Content Editing Workflow
Non-technical team members should be able to:
1. Edit dates/links → `src/data/site.ts`
2. Add/remove creators → `src/data/creators.ts`
3. Update FAQ → `src/data/faq.ts`
4. Change calendar → `src/data/calendar.ts`

No component editing required. Changes take effect after `pnpm build` and redeploy.

## Approval Gate
**Do not start implementation until Garvit approves the specs.**
