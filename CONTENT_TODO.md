# Missing Content Tracker

This file tracks content that needs to be provided before production launch.

**Status:** 🔴 Placeholders in use (dev mode shows warnings)

---

## 🔗 External Links

- [ ] **Application form URL** (Google Form or Tally)
  - **Owner:** Sellixa team
  - **Deadline:** Before 10 Jan 2027
  - **Current:** Placeholder (empty)
  - **Location:** `.env.local` → `NEXT_PUBLIC_APPLY_URL`

- [ ] **Razorpay payment link**
  - **Owner:** Sellixa team / Finance
  - **Deadline:** Before 10 Jan 2027
  - **Current:** Placeholder (empty)
  - **Location:** `.env.local` → `NEXT_PUBLIC_PAYMENT_URL`

- [ ] **WhatsApp contact number**
  - **Owner:** Sellixa team
  - **Deadline:** Before 10 Jan 2027
  - **Current:** Placeholder (empty)
  - **Location:** `.env.local` → `NEXT_PUBLIC_WHATSAPP`

---

## 👤 Creator Content

- [ ] **Creator photo consents** (12 creators)
  - **Owner:** Sellixa team / Legal
  - **Deadline:** Before launch
  - **Current:** All set to `consentGiven: false` in `src/data/creators.ts`
  - **Action:** Once consent received, update `consentGiven: true` and add real photo to `public/creators/`

- [ ] **Creator follower counts**
  - **Owner:** Sellixa team
  - **Deadline:** Before launch
  - **Current:** Placeholder values marked with "TODO" (e.g., "TODO: 120K")
  - **Action:** Replace with real verified follower counts in `src/data/creators.ts`

- [ ] **Creator profile photos**
  - **Owner:** Creators / Sellixa team
  - **Deadline:** Before launch
  - **Current:** Placeholder gradient circles
  - **Location:** `public/creators/{handle}.webp` (400×400px, WebP format)

---

## 🎓 Rishihood University

- [ ] **Written permission for name/logo usage**
  - **Owner:** Rishihood University / Legal
  - **Deadline:** Before launch
  - **Current:** Using name and expecting logo
  - **Action:** Get formal approval, receive logo files

- [ ] **Rishihood University logo**
  - **Owner:** Rishihood University
  - **Deadline:** Before launch
  - **Current:** Text placeholder "RISHIHOOD"
  - **Location:** `public/logos/rishihood.svg` (SVG preferred)

---

## 🎤 Event Details

- [ ] **6 Masterclass guest names**
  - **Owner:** Sellixa team
  - **Deadline:** 2 weeks before Sprint start
  - **Current:** "To be announced" in `src/data/calendar.ts`
  - **Action:** Update guest names for Fridays in calendar data

- [ ] **Getaway Gala panel details**
  - **Owner:** Sellixa team
  - **Deadline:** 2 weeks before Gala
  - **Current:** "Panel discussion (guests TBA)" in `src/data/calendar.ts`
  - **Action:** Add panel guest names and topics

---

## 📸 Visual Assets

- [ ] **Campus/event photos**
  - **Owner:** Sellixa team / Rishihood University
  - **Deadline:** Before launch
  - **Current:** Gradient placeholder blocks
  - **Location:** `public/campus/*.webp` (responsive sizes, WebP format)
  - **Needed for:** Hero background, section backgrounds (optional)

- [ ] **Sellixa logo**
  - **Owner:** Sellixa team
  - **Deadline:** Before launch
  - **Current:** Text placeholder "SELLIXA"
  - **Location:** `public/logos/sellixa.svg` (SVG preferred)

- [ ] **Favicon & app icons**
  - **Owner:** Sellixa team / Design
  - **Deadline:** Before launch
  - **Current:** Default Next.js favicon
  - **Location:** `public/favicon.ico`, `public/apple-touch-icon.png`

---

## 🌐 Domain & Deployment

- [ ] **Final production domain**
  - **Owner:** Sellixa team / DevOps
  - **Deadline:** Before launch
  - **Current:** Assumed `sprint.sellixa.in`
  - **Action:** Confirm domain, update Vercel settings, update metadata in `src/app/layout.tsx`

- [ ] **Google Analytics 4 Measurement ID**
  - **Owner:** Sellixa team / Marketing
  - **Deadline:** Before launch
  - **Current:** Placeholder (empty)
  - **Location:** `.env.local` → `NEXT_PUBLIC_GA_ID`

---

## 📅 Accelerator Program

- [ ] **Accelerator fee amount**
  - **Owner:** Sellixa team
  - **Deadline:** Announced at Gala (28 Feb 2027)
  - **Current:** Not listed
  - **Action:** Update `src/data/accelerator.ts` after announcement

- [ ] **Accelerator application date**
  - **Owner:** Sellixa team
  - **Deadline:** Announced at Gala (28 Feb 2027)
  - **Current:** `SITE.acceleratorOpen = false`
  - **Action:** Flip flag to `true` in `src/data/site.ts` when applications open

---

## ⚠️ Critical Confirmation Needed

- [ ] **Sprint start date: 15 January 2027**
  - **Owner:** Sellixa team / Shwetansh
  - **Deadline:** ASAP (affects calendar default tab logic)
  - **Current:** Assumed (45 days before 28 Feb Gala)
  - **Action:** Confirm or correct in `src/data/site.ts` → `SITE.sprintStart`

---

## 🔍 How to Check Placeholder Status

**In development mode** (`pnpm dev`), open browser console. You'll see warnings like:

```
⚠️ [Dev Warning] NEXT_PUBLIC_APPLY_URL is not set
⚠️ [Dev Warning] Creator follower count contains TODO placeholder: Priya Sharma
```

These warnings are automatically disabled in production builds.

---

## ✅ Content Editing Workflow

1. **Update data files** in `src/data/` (see locations above)
2. **Add images** to `public/` folders
3. **Set environment variables** in `.env.local` (local) and Vercel dashboard (production)
4. **Rebuild:** `pnpm build`
5. **Redeploy:** Push to main branch (Vercel auto-deploys)

---

**Last Updated:** December 2024  
**Next Review:** Before production launch
