import { SiteConfig } from "@/types";

/**
 * Site configuration - Single source of truth for dates, links, and contact info
 *
 * IMPORTANT:
 * - All dates are in IST timezone (UTC+5:30) using ISO 8601 format
 * - Sprint start date (15 Jan 2027) is ASSUMED - confirm with Sellixa/Shwetansh
 * - Environment variables are loaded from .env.local (dev) or Vercel (production)
 * - Missing URLs will trigger dev warnings but won't break the build
 */
export const SITE: SiteConfig = {
  /**
   * Event name
   */
  name: "Sellixa Creator Sprint 2027",

  /**
   * Application deadline: 10 January 2027, 11:59 PM IST
   * After this time, countdown shows "Applications closed" and Apply buttons are disabled
   */
  applyDeadline: "2027-01-10T23:59:00+05:30",

  /**
   * Sprint start date: 15 January 2027, 12:00 AM IST
   * ASSUMPTION: 45 days before Gala (28 Feb) - CONFIRM WITH SELLIXA
   * This affects calendar default tab logic
   */
  sprintStart: "2027-01-15T00:00:00+05:30",

  /**
   * Getaway Gala date: 28 February 2027, 12:00 AM IST
   * Final event of the 45-day Sprint
   */
  galaDate: "2027-02-28T00:00:00+05:30",

  /**
   * Sprint registration fee in Indian Rupees
   */
  feeINR: 1499,

  /**
   * Application form URL (Google Form or Tally)
   * Loaded from environment variable
   * If empty, Apply buttons show disabled state with dev warning
   */
  applyUrl: process.env.NEXT_PUBLIC_APPLY_URL || "",

  /**
   * Razorpay payment URL
   * Loaded from environment variable
   * Currently not directly linked (payment happens after form submission)
   */
  paymentUrl: process.env.NEXT_PUBLIC_PAYMENT_URL || "",

  /**
   * WhatsApp contact number (without + symbol)
   * Example: "919876543210" for +91 98765 43210
   * If empty, WhatsApp FAB is hidden
   */
  whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP || "",

  /**
   * Accelerator applications open flag
   * false = "Fees announced at Gala"
   * true = "Applications open" (flip after 28 Feb announcement)
   */
  acceleratorOpen: false,
};

/**
 * Key stats for Hero section
 */
export const KEY_STATS = [
  {
    value: "45",
    label: "Days",
  },
  {
    value: "50",
    label: "Creators",
  },
  {
    value: `₹${SITE.feeINR}`,
    label: "Fee",
  },
  {
    value: "9M+",
    label: "Combined Reach",
  },
];

/**
 * Social links (optional)
 */
export const SOCIAL_LINKS = {
  instagram: "https://instagram.com/sellixa", // Update with real handle
  linkedin: "https://linkedin.com/company/sellixa", // Update with real handle
};
