// Core site configuration
export interface SiteConfig {
  name: string;
  applyDeadline: string; // ISO 8601 with timezone
  sprintStart: string;
  galaDate: string;
  feeINR: number;
  applyUrl: string;
  paymentUrl: string;
  whatsappNumber: string;
  acceleratorOpen: boolean;
}

// Creator profile
export interface Creator {
  name: string;
  handle: string; // Instagram/social handle (without @)
  niche: string; // Tech, Fashion, Food, etc.
  followers: string; // e.g., "120K", "1.5M"
  photo: string; // Path to image in /public
  consentGiven: boolean; // Only render if true
}

// Journey phase
export interface JourneyPhase {
  weekNumber: number;
  title: string; // e.g., "Basics"
  weekRange: string; // e.g., "Week 1"
  description: string;
}

// Weekly rhythm
export interface WeeklyRhythm {
  day: string; // "Monday", "Tuesday", etc.
  activity: string;
  description: string;
}

// Experience card
export interface Experience {
  id: string;
  icon: string; // Emoji or lucide icon name
  title: string;
  description: string;
}

// War Room lab
export interface WarRoomLab {
  name: string;
  focus: string; // "Content", "Storytelling", "Editing", etc.
  day: string; // "Mon", "Tue", etc.
}

// Calendar structures
export interface CalendarDay {
  date: string; // "15 Jan"
  day: string; // "Wed"
  activities: string[]; // List of activities for the day
  guest: string | null; // Guest name for masterclasses
}

export interface CalendarWeek {
  weekNumber: number;
  title: string; // e.g., "Days 1–3"
  days: CalendarDay[];
}

// Reward structures
export interface Rank {
  name: string;
  description: string;
  icon: string; // Emoji or lucide icon name
}

export interface Game {
  title: string;
  description: string;
  reward: string;
}

export interface LootItem {
  name: string;
  description: string;
  earnedBy: string; // How to earn it
}

export interface Certificate {
  type: string; // "Completion", "Top Performer", etc.
  criteria: string;
  format: string; // "Digital", "Physical", "Both"
}

export interface Rewards {
  ranks: Rank[];
  games: Game[];
  loot: LootItem[];
  certificates: Certificate[];
}

// FAQ item
export interface FAQItem {
  question: string;
  answer: string;
}

// Join step
export interface JoinStep {
  stepNumber: number;
  title: string;
  description: string;
  icon: string; // Emoji or lucide icon name
}

// Accelerator content
export interface AcceleratorContent {
  headline: string;
  subheadline: string;
  duration: string;
  focus: string[];
  scholarships: {
    type: string; // "Captain", "Crew Member"
    amount: string; // "100%", "50%"
    criteria: string;
  }[];
  ctaText: string;
}

// Analytics event
export type AnalyticsEvent =
  | "apply_click"
  | "whatsapp_click"
  | "faq_open"
  | "calendar_tab_change"
  | "section_view";

export interface AnalyticsParams {
  section?: string;
  question?: string;
  week?: number;
}
