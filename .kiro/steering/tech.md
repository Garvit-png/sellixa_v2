# Technology Stack

## Framework & Core
- **Next.js 15** with App Router (not Pages Router)
- **React 19**
- **TypeScript** in strict mode
- **Node.js** 18+ (for local development)
- **pnpm** as package manager

## Styling & UI
- **Tailwind CSS v4** with CSS variables for theme tokens
- **shadcn/ui** components (install on-demand):
  - Accordion (FAQ)
  - Tabs (Calendar)
  - Sheet (mobile menu)
  - Button
- **Framer Motion** for subtle animations (fade/slide on scroll)
  - Always respect `prefers-reduced-motion`
- **lucide-react** for icons

## Typography & Media
- **next/font** for font optimization
  - One display font (headings)
  - One body font (text)
  - Proper fallback stacks
- **next/image** for all images
  - Format: WebP/AVIF
  - Always provide explicit width/height
  - Lazy load below the fold
  - Blur placeholders

## Analytics & Tracking
- **Vercel Analytics**
- **Google Analytics 4** via `@next/third-parties`
- Environment-variable driven (never hardcode IDs)
- Custom event tracking (see `lib/analytics.ts`)

## Deployment
- **Vercel** hosting
- Domain: `sprint.sellixa.in` (example, actual TBD)
- Environment variables via Vercel dashboard

## Quality Assurance
- **ESLint** with Next.js config
- **Prettier** for formatting
- **TypeScript** type checking (`tsc --noEmit`) in CI
- **Lighthouse** targets (mobile):
  - Performance ≥ 90
  - Accessibility ≥ 95
  - SEO ≥ 95

## Constraints
- **No backend** – this is a static marketing site
- **No database** – all content in TypeScript data files
- **No server actions** – external forms/payment links only
- Applications: external Google Form or Tally
- Payments: external Razorpay link

## Dependencies (approved)
Do not add packages outside this list without asking:
- next, react, react-dom
- typescript, @types/react, @types/node
- tailwindcss, autoprefixer
- framer-motion
- lucide-react
- @radix-ui/react-* (via shadcn/ui)
- @next/third-parties
- @vercel/analytics
- clsx, tailwind-merge (for cn utility)
- date-fns or date-fns-tz (if needed for IST date handling)

## Browser Support
- Modern browsers (last 2 versions)
- Safari iOS 14+
- Chrome Android current
- No IE11 support required
