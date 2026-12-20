import { CalendarWeek } from "@/types";
import { toZonedTime, format } from "date-fns-tz";

const IST_TIMEZONE = "Asia/Kolkata";

/**
 * Get current date/time in IST
 * Always use this instead of new Date() for timezone-sensitive logic
 */
export function getCurrentISTDate(): Date {
  return toZonedTime(new Date(), IST_TIMEZONE);
}

/**
 * Convert an ISO string to IST Date object
 */
export function parseISTDate(isoString: string): Date {
  return toZonedTime(new Date(isoString), IST_TIMEZONE);
}

/**
 * Check if current time is past the given deadline (IST)
 */
export function isDeadlinePassed(deadlineISO: string): boolean {
  const now = getCurrentISTDate();
  const deadline = parseISTDate(deadlineISO);
  return now > deadline;
}

/**
 * Check if the Sprint is currently active (between start and end dates)
 */
export function isSprintActive(sprintStartISO: string, galaDateISO: string): boolean {
  const now = getCurrentISTDate();
  const start = parseISTDate(sprintStartISO);
  const end = parseISTDate(galaDateISO);
  return now >= start && now <= end;
}

/**
 * Calculate default calendar tab based on current date
 * - Before Sprint: Tab 0 (Week 1)
 * - During Sprint: Current week's tab (computed by days elapsed)
 * - After Sprint: Tab 0 (or last tab for reference)
 *
 * This is the core logic that makes the calendar "smart"
 */
export function getDefaultCalendarTab(
  sprintStartISO: string,
  galaDateISO: string,
  calendarWeeks: CalendarWeek[]
): number {
  const now = getCurrentISTDate();
  const start = parseISTDate(sprintStartISO);
  const end = parseISTDate(galaDateISO);

  // Before Sprint: open first tab
  if (now < start) {
    return 0;
  }

  // After Sprint: open first tab (or last for reference)
  if (now > end) {
    return 0;
  }

  // During Sprint: calculate current week
  const daysElapsed = Math.floor((now.getTime() - start.getTime()) / (1000 * 60 * 60 * 24));

  // Week calculation: Days 1-7 = Week 1, Days 8-14 = Week 2, etc.
  const currentWeek = Math.floor(daysElapsed / 7) + 1;

  // Find the corresponding tab (weekNumber matches currentWeek)
  const tabIndex = calendarWeeks.findIndex((week) => week.weekNumber === currentWeek);

  // If found, return that tab; otherwise default to first tab
  return tabIndex >= 0 ? tabIndex : 0;
}

/**
 * Format a date for display (IST timezone)
 */
export function formatISTDate(date: Date, formatString: string = "PPP"): string {
  return format(toZonedTime(date, IST_TIMEZONE), formatString, { timeZone: IST_TIMEZONE });
}

/**
 * Calculate time remaining until a deadline (for countdown)
 * Returns { days, hours, minutes, seconds }
 */
export function getTimeRemaining(deadlineISO: string): {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  total: number;
} {
  const now = getCurrentISTDate();
  const deadline = parseISTDate(deadlineISO);
  const total = deadline.getTime() - now.getTime();

  if (total <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, total: 0 };
  }

  const days = Math.floor(total / (1000 * 60 * 60 * 24));
  const hours = Math.floor((total % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((total % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((total % (1000 * 60)) / 1000);

  return { days, hours, minutes, seconds, total };
}
