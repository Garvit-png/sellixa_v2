# Sellixa Creator Sprint 2027 Website

A single-page marketing website for the Sellixa Creator Sprint 2027, a 45-day creator bootcamp for Rishihood University students.

## 🎯 Project Goal

Maximize applications before the deadline: **10 January 2027, 11:59 pm IST**

## 🚀 Tech Stack

- **Framework:** Next.js 15 (App Router)
- **Language:** TypeScript (strict mode)
- **Styling:** Tailwind CSS v4 + shadcn/ui
- **Animation:** Framer Motion
- **Icons:** lucide-react
- **Analytics:** Vercel Analytics + Google Analytics 4
- **Deployment:** Vercel
- **Package Manager:** pnpm

## 📦 Installation

```bash
# Install dependencies
pnpm install

# Run development server
pnpm dev

# Build for production
pnpm build

# Run production build locally
pnpm start

# Lint code
pnpm lint

# Type check
pnpm type-check
```

## 🔑 Environment Variables

Create a `.env.local` file in the root directory:

```env
# Application form URL (Google Form or Tally)
NEXT_PUBLIC_APPLY_URL=

# Payment URL (Razorpay)
NEXT_PUBLIC_PAYMENT_URL=

# WhatsApp contact number (without + symbol)
NEXT_PUBLIC_WHATSAPP=

# Google Analytics 4 Measurement ID
NEXT_PUBLIC_GA_ID=
```

See `.env.example` for the template.

## 📝 Content Editing

All content lives in `src/data/` files. No need to edit components for content changes.

### Common Edits

**Change dates or fee:**
```typescript
// src/data/site.ts
export const SITE = {
  applyDeadline: "2027-01-10T23:59:00+05:30",
  sprintStart: "2027-01-15T00:00:00+05:30",
  feeINR: 1499,
  // ...
}
```

**Add/edit creators:**
```typescript
// src/data/creators.ts
export const CREATORS: Creator[] = [
  {
    name: "Creator Name",
    handle: "creatorhandle",
    niche: "Tech",
    followers: "120K",
    photo: "/creators/creatorhandle.webp",
    consentGiven: true, // Set to true once consent received
  },
  // ...
]
```

**Update FAQ:**
```typescript
// src/data/faq.ts
export const FAQ: FAQItem[] = [
  {
    question: "Who can join?",
    answer: "All Rishihood University students...",
  },
  // ...
]
```

**Modify calendar:**
```typescript
// src/data/calendar.ts
export const CALENDAR: CalendarWeek[] = [
  {
    weekNumber: 1,
    title: "Days 1–3",
    days: [
      {
        date: "15 Jan",
        day: "Wed",
        activities: ["Kickoff", "Basics Workshop"],
        guest: null,
      },
      // ...
    ],
  },
  // ...
]
```

After editing, rebuild and redeploy:
```bash
pnpm build
# Then push to trigger Vercel deployment
```

## 🎨 Project Structure

```
src/
├── app/                      # Next.js App Router
│   ├── layout.tsx           # Root layout (fonts, metadata, analytics)
│   ├── page.tsx             # Home page (composes all sections)
│   ├── opengraph-image.tsx  # Dynamic OG image
│   ├── sitemap.ts           # XML sitemap
│   └── robots.ts            # robots.txt
├── components/
│   ├── sections/            # Page sections (Hero, Pitch, Circle, etc.)
│   ├── shared/              # Reusable components (ApplyButton, Countdown, etc.)
│   └── ui/                  # shadcn/ui primitives
├── data/                    # All content (single source of truth)
│   ├── site.ts             # Dates, links, fee, contact
│   ├── creators.ts         # Creator profiles
│   ├── calendar.ts         # Week-by-week schedule
│   └── ...                 # Other content files
├── lib/                     # Utilities
│   ├── dates.ts            # IST date helpers
│   ├── analytics.ts        # Event tracking
│   └── utm.ts              # UTM parameter handling
├── types/                   # TypeScript types
└── styles/                  # Global styles
```

## 🚢 Deployment

### Deploy to Vercel

1. **Push to GitHub/GitLab:**
   ```bash
   git push origin main
   ```

2. **Connect to Vercel:**
   - Go to [vercel.com](https://vercel.com)
   - Import your repository
   - Vercel auto-detects Next.js

3. **Set Environment Variables:**
   - Go to Project Settings → Environment Variables
   - Add all variables from `.env.local`

4. **Deploy:**
   - Vercel deploys automatically on push to main

### Custom Domain

1. In Vercel project settings, go to **Domains**
2. Add your domain (e.g., `sprint.sellixa.in`)
3. Update DNS records as instructed by Vercel
4. HTTPS is automatic

## 📊 Performance Targets

Lighthouse mobile scores:
- **Performance:** ≥ 90
- **Accessibility:** ≥ 95
- **SEO:** ≥ 95
- **Best Practices:** ≥ 90

## ✅ Key Features

- **Countdown Timer:** Live countdown to application deadline (IST timezone)
- **Smart Calendar:** Opens current week's tab during Sprint
- **UTM Tracking:** Captures visit source and appends to Apply URL
- **Creator Privacy:** Only renders creators with consent
- **Mobile-First:** Optimized for WhatsApp/Instagram traffic
- **Analytics:** Tracks apply clicks, section views, FAQ opens

## 📱 Responsive Design

- **Mobile:** 360px–767px (priority)
- **Tablet:** 768px–1023px
- **Desktop:** 1024px+

Tested at: 360px, 390px, 768px, 1280px widths

## 🔗 Important Links

- **Specs:** `.kiro/specs/creator-sprint-site/`
- **Missing Content Tracker:** `CONTENT_TODO.md`
- **Checkpoints:** `CHECKPOINTS.md`

## ⚠️ Missing Content

See `CONTENT_TODO.md` for items that need to be provided before launch. The site will work with placeholders in development mode.

## 🤝 Contributing

This project follows strict TypeScript and uses conventional commits:

```bash
feat: add new feature
fix: fix a bug
style: styling changes
docs: documentation update
chore: maintenance tasks
```

## 📄 License

Built by Sellixa for Rishihood University.

---

**Questions?** Check `CONTENT_TODO.md` or the specs in `.kiro/specs/creator-sprint-site/`
