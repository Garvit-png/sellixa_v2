# Quick Start Guide

## Current Status
✅ **Phase 0-2 Complete** (27% done)  
🚧 **Dependencies installing** (pnpm install in progress)  
📋 **Next: Phase 3** (Shared Components)

---

## To Continue Building

### 1. Complete Dependency Installation

```bash
cd /Users/garvit/sellixa_v2

# If pnpm install is still running, let it finish
# Or cancel and restart:
pnpm install
```

### 2. Set Up shadcn/ui

```bash
# Initialize shadcn/ui
pnpm dlx shadcn@latest init

# When prompted:
# - Style: Default
# - Base color: Zinc
# - CSS variables: Yes
# - Tailwind config: tailwind.config.ts
# - Components: src/components
# - Utils: src/lib/utils.ts
# - React Server Components: Yes

# Install required components
pnpm dlx shadcn@latest add button accordion tabs sheet
```

### 3. Start Development Server

```bash
pnpm dev
```

Visit http://localhost:3000 (will show 404 until we create pages)

### 4. Set Up Environment Variables

```bash
# Create .env.local from template
cp .env.example .env.local

# Edit .env.local and add your URLs (or leave empty for now)
# - NEXT_PUBLIC_APPLY_URL (Google Form/Tally)
# - NEXT_PUBLIC_PAYMENT_URL (Razorpay)
# - NEXT_PUBLIC_WHATSAPP (contact number)
# - NEXT_PUBLIC_GA_ID (Google Analytics)
```

---

## Next Components to Build

### Phase 3: Shared Components (Priority Order)

1. **SectionHeading** (`src/components/shared/SectionHeading.tsx`)
   - Simple component, no dependencies
   - Props: `title`, `subtitle?`, `align?`

2. **ApplyButton** (`src/components/shared/ApplyButton.tsx`)
   - Uses `lib/utm.ts` for URL manipulation
   - Uses `lib/analytics.ts` for tracking
   - Props: `section`, `size?`, `fullWidth?`

3. **Countdown** (`src/components/shared/Countdown.tsx`)
   - **Client component** (`'use client'`)
   - Uses `lib/dates.ts` for IST timezone
   - Hydration-safe (render after mount)
   - Updates every second

4. **CreatorRing** (`src/components/shared/CreatorRing.tsx`)
   - Uses `next/image`
   - Props: `creator: Creator`
   - Gold ring border effect

5. **Reveal** (`src/components/shared/Reveal.tsx`)
   - Framer Motion wrapper
   - `whileInView`, `once: true`
   - Respect `prefers-reduced-motion`

6. **WhatsAppFab** (`src/components/shared/WhatsAppFab.tsx`)
   - Floating button (bottom-right)
   - Hidden if `SITE.whatsappNumber` is empty
   - Uses `lucide-react` for icon

---

## Example: Building SectionHeading

```tsx
// src/components/shared/SectionHeading.tsx
interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  align?: "left" | "center";
}

export default function SectionHeading({
  title,
  subtitle,
  align = "center",
}: SectionHeadingProps) {
  const alignClass = align === "center" ? "text-center" : "text-left";

  return (
    <div className={`space-y-4 ${alignClass}`}>
      <h2 className="text-4xl md:text-5xl font-bold text-text-primary">
        {title}
      </h2>
      {subtitle && (
        <p className="text-lg md:text-xl text-text-secondary max-w-3xl mx-auto">
          {subtitle}
        </p>
      )}
    </div>
  );
}
```

---

## Useful Commands

```bash
# Development
pnpm dev              # Start dev server
pnpm build            # Build for production
pnpm start            # Run production build
pnpm lint             # Run ESLint
pnpm type-check       # TypeScript type checking (add to package.json)

# Git
git status            # Check what's changed
git add -A            # Stage all changes
git commit -m "..."   # Commit with message
git log --oneline     # View commit history

# Check progress
cat CHECKPOINTS.md    # See task checklist
cat CONTENT_TODO.md   # See missing content
cat PROGRESS_REPORT.md # See detailed progress
```

---

## File Locations Reference

### Content (edit these to change copy)
- `src/data/site.ts` - Dates, links, fee
- `src/data/creators.ts` - 12 creator profiles
- `src/data/calendar.ts` - 45-day schedule
- `src/data/faq.ts` - FAQ items
- `src/data/*` - All other content

### Utilities
- `src/lib/dates.ts` - IST timezone helpers
- `src/lib/analytics.ts` - Event tracking
- `src/lib/utm.ts` - UTM capture/append

### Styles
- `src/styles/globals.css` - Theme colors, global styles
- `tailwind.config.ts` - Tailwind config

---

## Troubleshooting

### "Module not found" errors
```bash
# Re-install dependencies
rm -rf node_modules pnpm-lock.yaml
pnpm install
```

### TypeScript errors
```bash
# Restart TS server in VSCode: Cmd+Shift+P → "TypeScript: Restart TS Server"
# Or check for missing types:
pnpm add -D @types/node @types/react @types/react-dom
```

### Tailwind classes not working
```bash
# Make sure globals.css is imported in layout.tsx
# Check tailwind.config.ts content paths include src/**
```

### Port already in use
```bash
# Kill process on port 3000
lsof -ti:3000 | xargs kill -9
# Or use different port
pnpm dev --port 3001
```

---

## Important Notes

### Sprint Start Date
**15 January 2027 is ASSUMED** - confirm with Sellixa/Shwetansh!  
Update in `src/data/site.ts` → `SITE.sprintStart`

### Creator Consents
All creators have `consentGiven: false` by default.  
Only creators with `true` will render on the site.  
Update in `src/data/creators.ts` as consents arrive.

### Dev Warnings
Console will show warnings for:
- Missing env vars
- Creators with TODO follower counts
- Any placeholders in use

**This is intentional** - helps track what's missing.

---

## Get Help

- Check specs: `.kiro/specs/creator-sprint-site/`
- Check steering: `.kiro/steering/`
- Review types: `src/types/index.ts`
- Read data: `src/data/*` to understand content structure

---

## Ready to Code? 🚀

1. Run `pnpm dev`
2. Open `src/components/shared/SectionHeading.tsx`
3. Build it, test it, commit it
4. Move to next component in Phase 3
5. Repeat until all shared components done
6. Move to Phase 4 (sections)

**Let's ship it!** ⚡
