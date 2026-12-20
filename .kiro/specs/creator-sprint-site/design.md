# Design Specification: Sellixa Creator Sprint 2027 Website

## Design Philosophy

**"Your feed is the heist. Are you in?"**

A dark, high-contrast, mobile-first marketing site with heist-movie energy. Gold accents (rings, CTAs) against a dark base create urgency and aspiration. The design prioritizes clarity and performance over flashy effects, since most visitors arrive on a phone from WhatsApp/Instagram links.

## Visual Identity

### Color Palette

```css
/* CSS Variables (in src/styles/globals.css) */
:root {
  /* Base */
  --color-background: #0a0a0a;      /* Almost black */
  --color-surface: #1a1a1a;         /* Slightly lighter cards */
  --color-surface-hover: #2a2a2a;
  
  /* Gold accent */
  --color-gold: #d4af37;            /* Primary accent */
  --color-gold-light: #f4cf57;      /* Hover states */
  --color-gold-dark: #b4941f;       /* Active states */
  
  /* Text */
  --color-text-primary: #ffffff;
  --color-text-secondary: #a0a0a0;
  --color-text-muted: #707070;
  
  /* Semantic */
  --color-success: #10b981;
  --color-error: #ef4444;
  --color-warning: #f59e0b;
  
  /* Borders */
  --color-border: #2a2a2a;
  --color-border-hover: #3a3a3a;
}
```

Tailwind config maps these to utilities:
- `bg-background`, `bg-surface`, `bg-gold`
- `text-primary`, `text-secondary`, `text-muted`
- `border-border`

### Typography

**Display Font (Headings):**
- **Font family:** Inter or Space Grotesk (via next/font)
- **Weights:** 700 (bold), 800 (extra-bold)
- **Usage:** Hero headline, section headings, stat numbers
- **Fallback:** `ui-sans-serif, system-ui, sans-serif`

**Body Font (Text):**
- **Font family:** Inter (via next/font)
- **Weights:** 400 (regular), 500 (medium), 600 (semi-bold)
- **Usage:** Paragraphs, cards, navigation, buttons
- **Fallback:** `ui-sans-serif, system-ui, sans-serif`

**Type Scale (Tailwind classes):**
- `text-7xl` (72px) – Hero headline (mobile: `text-5xl` 48px)
- `text-5xl` (48px) – Section headings (mobile: `text-4xl` 36px)
- `text-3xl` (30px) – Subsection headings
- `text-xl` (20px) – Card titles
- `text-base` (16px) – Body text
- `text-sm` (14px) – Captions, metadata
- `text-xs` (12px) – Tiny labels

**Line Height:**
- Headings: `leading-tight` (1.25)
- Body: `leading-relaxed` (1.625)

### Spacing

Follow 4px base grid (Tailwind's default):
- `space-y-16` (64px) between major sections
- `space-y-8` (32px) between subsections
- `space-y-4` (16px) between related items
- `px-4` (16px) horizontal page padding on mobile
- `px-6` (24px) on tablet, `px-8` (32px) on desktop

**Container:**
- Max-width: `max-w-7xl` (1280px)
- Centered: `mx-auto`
- Mobile padding: `px-4`

## Layout System

### Responsive Breakpoints

```typescript
// Tailwind breakpoints
sm: 640px   // Not heavily used
md: 768px   // Mobile → Tablet
lg: 1024px  // Tablet → Desktop
xl: 1280px  // Desktop → Wide
```

### Mobile-First Grid
- **Mobile (< 768px):** Single column, full-width cards
- **Tablet (768px–1023px):** 2-column grids where appropriate
- **Desktop (1024px+):** 3–4 column grids, side-by-side layouts

### Section Anatomy

Each section follows this pattern:

```tsx
<section id="section-name" className="py-16 md:py-24">
  <div className="container mx-auto px-4">
    {/* Section heading */}
    <SectionHeading 
      title="Section Name"
      subtitle="Optional tagline"
    />
    
    {/* Section content */}
    <div className="mt-12">
      {/* Cards, grids, etc. */}
    </div>
    
    {/* Section CTA (if applicable) */}
    <div className="mt-12 flex justify-center">
      <ApplyButton section="section-name" />
    </div>
  </div>
</section>
```

## Component Design Specifications

### 1. Navbar
**Desktop:**
- Full-width, sticky top, `backdrop-blur-md` with dark background
- Left: Sellixa logo + Rishihood logo (separated by ×)
- Center: Section links (Pitch, Circle, Journey, Experiences, Calendar, Rewards, Join)
- Right: Apply button (gold, medium size)

**Mobile:**
- Logos on left (stacked vertically or smaller)
- Hamburger icon on right
- Apply button (small) next to hamburger
- Sheet opens from right with section links

**Styling:**
- Height: `h-16` (64px) on mobile, `h-20` (80px) on desktop
- Border bottom: `border-b border-border`
- Safe area inset: `pt-safe pb-safe` for notched phones

### 2. Hero
**Layout:**
- Full viewport height on desktop (`min-h-screen`), auto height on mobile
- Centered content with dark gradient background

**Elements:**
1. **Event name** (h1): "Sellixa Creator Sprint 2027"
   - `text-5xl md:text-7xl font-bold text-primary`
2. **Tagline**: "45 days. 50 creators. One shot at turning your feed into a career."
   - `text-xl md:text-2xl text-secondary mt-4`
3. **Dates**: "15 Jan – 28 Feb 2027" (computed from `SITE.sprintStart` and `SITE.galaDate`)
   - `text-base text-muted mt-2`
4. **Countdown**: Live countdown component
   - 4 stat boxes (days, hours, minutes, seconds) in a row
   - Each box: dark surface, gold border on hover
5. **Apply button**: Primary CTA
   - Large size, gold background
6. **4 key stats**: Below countdown
   - Grid: 2×2 on mobile, 1×4 on desktop
   - Each stat: number (large, gold) + label (small, secondary)
   - Examples: "45 Days", "50 Creators", "₹1,499 Fee", "9M+ Reach"

### 3. The Pitch
**Headline**: "Everyone scrolls. A few get paid."
- `text-4xl md:text-6xl font-bold text-primary`

**6 Outcome Cards:**
- Grid: 1 col mobile, 2 col tablet, 3 col desktop
- Each card:
  - Icon (lucide-react, gold color)
  - Title (medium, text-xl)
  - Description (text-secondary, text-base)
  - Hover effect: surface lifts, gold border appears

**Examples:**
- "Get paid for brand deals"
- "Build a sustainable creator habit"
- "Learn storytelling from pros"
- "Join a creator community"
- "Ship content daily"
- "Earn ranks, loot & certificates"

**Brand Deal Promise:**
- Callout box at bottom (gold border, slightly larger)
- "Top creators get connected to real brand deals."

### 4. Sellixa Circle
**Headline**: "Learn from creators who've been there."
**Subheadline**: "9M+ combined reach across 10 niches."

**Creator Display:**
- **Component:** `CreatorRing` (circular photo with gold ring border)
  - Photo: `next/image` with blur placeholder
  - Gold ring: CSS border or SVG overlay
  - Niche tag: overlay badge (bottom center)
  - Follower count: below photo (e.g., "120K")
  
- **Layout:**
  - Mobile: Horizontal scroll-snap (`overflow-x-scroll snap-x`)
  - Tablet/Desktop: Grid 4×3

**Hover effect:** Ring glows, photo scales slightly

### 5. The Journey
**4 Phases (Vertical Timeline on Mobile):**
1. **Week 1 – Basics**: Learn fundamentals
2. **Week 2–3 – Habit**: Daily content ship
3. **Week 4–5 – Level Up**: Advanced techniques
4. **Week 6 – Advanced**: Monetization, brand deals

Each phase:
- Timeline dot (gold)
- Phase name (bold, text-xl)
- Week range (text-muted, text-sm)
- Description (text-secondary)

**Weekly Rhythm:**
- Table or card layout
- Mon–Thu: War Room labs
- Fri: Masterclass
- Sat: Sprint Podcast
- Sun: Rest + rank refresh

### 6. Experiences
**9 Signature Experiences:**
- Grid: 1 col mobile, 2 col tablet, 3 col desktop
- Each card:
  - Emoji or icon
  - Experience name (text-xl, bold)
  - Short description (text-secondary)

**Examples:**
- "War Room Labs (Mon–Thu)" – hands-on content creation
- "Friday Masterclasses" – industry guests
- "Sprint Podcast (Sat)" – creator interviews
- "Rank Games" – compete for loot
- "Creator Hall" – showcase your work
- "Captain's Table" – leadership perks
- "Brand Deal Pipeline" – top creators only
- "Getaway Gala" – final celebration
- "Sellixa Network" – lifelong community

**War Room Labs Table:**
- Horizontally scrollable on mobile (`overflow-x-scroll`)
- Columns: Lab Name, Focus, Day
- 20+ labs listed (content, storytelling, editing, hooks, analytics, etc.)

### 7. Calendar
**shadcn Tabs Component:**
- One tab per week: "Days 1–3", "Days 4–10", ..., "Days 36–45"
- **Default tab logic:**
  - Before Sprint: Tab 1 opens
  - During Sprint: Current week's tab opens (computed in `lib/dates.ts`)
  - After Sprint: Tab 1 (or last tab) opens

**Tab Content:**
- Daily schedule (table or stacked cards)
- Columns: Date, Day, Activities, Guest (if applicable)
- Mobile: Stack vertically, each day is a card
- Desktop: Table with 4 columns

**Styling:**
- Active tab: gold underline
- Tab content: fade-in animation

### 8. Rewards
**4 Sections:**

1. **Ranks**: Heist-themed tiers (e.g., Rookie, Scout, Operator, Mastermind)
   - Visual: Badge icons or rank cards
   - Refresh weekly based on engagement + content quality

2. **Games**: Daily/weekly challenges
   - Examples: "Ship 7 days straight", "Hit 1K views", "Win the lab"

3. **Loot**: Physical merch + digital perks
   - Examples: Stickers, t-shirts, shoutouts, feature in Sprint Podcast

4. **Certificates**: Digital + physical
   - Completion certificate for all finishers
   - Special awards for top performers

### 9. How to Join
**6-Step Timeline:**
1. Click Apply
2. Fill the form
3. Pay ₹1,499
4. Join WhatsApp group
5. Attend Kickoff (Day 1)
6. Ship daily for 45 days

**Apply Box (Callout):**
- Gold border, larger card
- "₹1,499 · No followers needed · Phone-only is fine"
- Apply button (large)

**Captain Call-Out:**
- Separate card
- "Bring a crew of 5–10, become a captain, win 100% scholarship"

**FAQ Accordion:**
- 8 questions (shadcn Accordion)
- Examples:
  - "Who can join?" → Rishihood students
  - "What's the deadline?" → 10 Jan 2027, 11:59 pm
  - "Is it refundable?" → Yes, until Day 3
  - "Can I join solo?" → Yes
  - "What devices do I need?" → Phone is enough
  - "Do I need followers?" → No
  - "What do captains get?" → 100% scholarship if best crew
  - "What happens after?" → Accelerator opportunity

### 10. Accelerator Teaser
**Headline**: "The Sprint is the trial. The Accelerator is the career."

**Content:**
- **Program name**: Sellixa Creator Accelerator
- **Duration**: July–December 2027 (6 months)
- **Focus**: Advanced content + brand deal pipeline
- **Scholarship**: Best captain 100%, best crew 50% per member

**CTA:**
- If `SITE.acceleratorOpen === false`:
  - Text: "Fees and applications announced at the Getaway Gala, 28 Feb"
  - Button: Disabled state or no button
- If `SITE.acceleratorOpen === true`:
  - Text: "Applications are open"
  - Button: "Apply for Accelerator" (links to external form)

### 11. Footer CTA
**Headline**: "Your feed is the heist. Are you in?"
- Large, centered, bold

**Apply Button**: Primary CTA (large, gold)

**Footer:**
- Credits: "Built by Sellixa · Hosted at Rishihood University"
- Links: Privacy (if applicable), Terms (if applicable)
- Social: Instagram, LinkedIn (if provided)

## Animation & Interaction

### Scroll Animations (Framer Motion)
- **Reveal component** wraps sections
- Effect: Fade in + slide up 20px
- Trigger: `whileInView`, once only
- Respect `prefers-reduced-motion` (use `useReducedMotion` hook)

### Button Hover States
- Scale: `hover:scale-105` (subtle)
- Background: Lighten gold (`hover:bg-gold-light`)
- Transition: `transition-all duration-200`

### Card Hover States
- Border: Gold border appears (`hover:border-gold`)
- Lift: `hover:shadow-xl`
- Transition: `transition-all duration-300`

### Countdown Animation
- Numbers: Flip or slide transition when value changes
- Urgency: When < 24 hours, change color to `text-warning`

### Navbar Scroll Behavior
- Transparent at top, solid background after scroll (via scroll position state)
- Logo scales down slightly after scroll (optional)

## Image Assets

### Creator Photos
- **Path**: `/public/creators/{handle}.webp`
- **Size**: 400×400px (displayed smaller)
- **Format**: WebP with JPEG fallback
- **Placeholder**: Gradient circle with initials until real photo available

### Campus/Event Photos
- **Path**: `/public/campus/{name}.webp`
- **Size**: Variable (responsive)
- **Format**: WebP with JPEG fallback
- **Placeholder**: Gradient block with "Campus Photo Coming Soon" text

### Logos
- **Sellixa logo**: `/public/logos/sellixa.svg` (SVG preferred)
- **Rishihood logo**: `/public/logos/rishihood.svg`
- **Placeholder**: Text logo ("SELLIXA" / "RISHIHOOD") until real assets

### Favicon
- **Path**: `/public/favicon.ico`
- **Sizes**: 16×16, 32×32, 48×48
- **Also provide**: `/public/apple-touch-icon.png` (180×180)

## Accessibility

### Color Contrast
- All text on background: ≥ 4.5:1
- Gold text (`#d4af37`) on dark (`#0a0a0a`): **9.2:1** ✓
- Secondary text (`#a0a0a0`) on dark: **5.8:1** ✓

### Focus States
- Visible focus ring: `focus-visible:ring-2 ring-gold ring-offset-2 ring-offset-background`
- Apply to all interactive elements (buttons, links, accordion triggers, tabs)

### Touch Targets
- Minimum size: 44×44px
- Buttons: `min-h-11` (44px) on mobile
- Navbar links: Adequate padding

### Semantic HTML
- `<header>` for Navbar
- `<main>` wraps all sections
- `<section>` for each major section with `id` attribute
- `<footer>` for Footer
- Proper heading hierarchy: one `<h1>`, then `<h2>` for sections, `<h3>` for subsections

### Alt Text
- Creator photos: `alt="[Name], [Niche] creator with [Followers] followers"`
- Campus photos: Descriptive alt text
- Decorative images: `alt=""` (empty string)

### Screen Reader Support
- Skip to main content link (visually hidden, keyboard accessible)
- Countdown: `aria-live="polite"` region
- Accordion: Keyboard navigable (shadcn handles this)
- Tabs: Keyboard navigable (arrow keys, shadcn handles this)

## Responsive Design Details

### Mobile (360px–767px)
- Single column layouts
- Horizontal scroll for creators (scroll-snap)
- Hamburger menu for navigation
- Smaller text sizes (`text-5xl` → `text-3xl` for hero)
- Stat cards: 2×2 grid
- Apply button: Full-width in sections, small in navbar

### Tablet (768px–1023px)
- 2-column grids for cards
- Full navbar with section links
- Larger text sizes
- Stat cards: 1×4 horizontal row

### Desktop (1024px+)
- 3–4 column grids
- Side-by-side layouts where appropriate
- Hover states fully enabled
- Maximum container width: 1280px

## Dark Theme Only
- No light mode toggle (single dark theme)
- Could respect `prefers-color-scheme` for future-proofing, but not required

## Example Component: ApplyButton

```tsx
// Pseudo-code for design reference
<button 
  className="
    bg-gold hover:bg-gold-light active:bg-gold-dark
    text-background font-semibold
    px-8 py-3 rounded-lg
    transition-all duration-200
    hover:scale-105 hover:shadow-xl
    focus-visible:ring-2 ring-gold ring-offset-2 ring-offset-background
    min-h-11 md:min-h-12
  "
  onClick={() => trackEvent('apply_click', { section })}
>
  Apply Now
</button>
```

## Example Component: CreatorRing

```tsx
// Pseudo-code for design reference
<div className="flex flex-col items-center space-y-2">
  {/* Photo with gold ring */}
  <div className="relative w-32 h-32 md:w-40 md:h-40">
    <div className="absolute inset-0 rounded-full border-4 border-gold" />
    <Image 
      src={creator.photo}
      alt={`${creator.name}, ${creator.niche} creator`}
      className="rounded-full object-cover"
      fill
    />
    {/* Niche badge */}
    <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 translate-y-1/2 bg-surface border border-gold rounded-full px-3 py-1 text-xs">
      {creator.niche}
    </div>
  </div>
  
  {/* Name & followers */}
  <div className="text-center">
    <p className="font-semibold text-primary">{creator.name}</p>
    <p className="text-sm text-secondary">@{creator.handle}</p>
    <p className="text-xs text-muted">{formatFollowers(creator.followers)}</p>
  </div>
</div>
```

## Design Checklist

- [ ] Color palette defined with CSS variables
- [ ] Typography scale established (display + body fonts via next/font)
- [ ] Spacing system follows 4px grid
- [ ] Mobile-first responsive breakpoints
- [ ] Component hover/focus states specified
- [ ] Accessibility requirements documented (contrast, focus, semantic HTML)
- [ ] Image formats and sizes specified
- [ ] Animation guidelines (Framer Motion + reduced-motion)
- [ ] Dark theme color contrast tested
- [ ] Touch target sizes ≥ 44px on mobile
