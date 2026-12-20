import { CalendarWeek } from "@/types";

/**
 * Full 45-day calendar - Week by week, day by day
 * Sprint: 15 Jan - 28 Feb 2027
 *
 * IMPORTANT:
 * - Masterclass guests marked "TBA" - update when confirmed
 * - Gala panel details marked "TBA" - update when confirmed
 */
export const CALENDAR: CalendarWeek[] = [
  // Week 1: Days 1-7
  {
    weekNumber: 1,
    title: "Days 1–7",
    days: [
      {
        date: "15 Jan",
        day: "Wed",
        activities: ["Kickoff Ceremony", "Sprint Orientation", "Team Formation"],
        guest: null,
      },
      {
        date: "16 Jan",
        day: "Thu",
        activities: ["War Room: Your First Reel", "Platform Setup"],
        guest: null,
      },
      {
        date: "17 Jan",
        day: "Fri",
        activities: ["Masterclass: Content Fundamentals"],
        guest: "TBA",
      },
      {
        date: "18 Jan",
        day: "Sat",
        activities: ["Sprint Podcast Episode 1", "Community Kickoff"],
        guest: null,
      },
      {
        date: "19 Jan",
        day: "Sun",
        activities: ["Rest Day", "Rank Refresh"],
        guest: null,
      },
      {
        date: "20 Jan",
        day: "Mon",
        activities: ["War Room: Content Hooks 101"],
        guest: null,
      },
      {
        date: "21 Jan",
        day: "Tue",
        activities: ["War Room: Mobile Editing Basics"],
        guest: null,
      },
    ],
  },

  // Week 2: Days 8-14
  {
    weekNumber: 2,
    title: "Days 8–14",
    days: [
      {
        date: "22 Jan",
        day: "Wed",
        activities: ["War Room: Platform Algorithms"],
        guest: null,
      },
      {
        date: "23 Jan",
        day: "Thu",
        activities: ["War Room: Thumbnail Psychology"],
        guest: null,
      },
      {
        date: "24 Jan",
        day: "Fri",
        activities: ["Masterclass: Building Your Creator Habit"],
        guest: "TBA",
      },
      {
        date: "25 Jan",
        day: "Sat",
        activities: ["Sprint Podcast Episode 2", "Week 1 Review"],
        guest: null,
      },
      {
        date: "26 Jan",
        day: "Sun",
        activities: ["Republic Day", "Rest Day", "Rank Refresh"],
        guest: null,
      },
      {
        date: "27 Jan",
        day: "Mon",
        activities: ["War Room: Daily Ship Routine"],
        guest: null,
      },
      {
        date: "28 Jan",
        day: "Tue",
        activities: ["War Room: Overcoming Perfectionism"],
        guest: null,
      },
    ],
  },

  // Week 3: Days 15-21
  {
    weekNumber: 3,
    title: "Days 15–21",
    days: [
      {
        date: "29 Jan",
        day: "Wed",
        activities: ["War Room: Caption Writing"],
        guest: null,
      },
      {
        date: "30 Jan",
        day: "Thu",
        activities: ["War Room: Audio & Music Selection"],
        guest: null,
      },
      {
        date: "31 Jan",
        day: "Fri",
        activities: ["Masterclass: Growth Strategies"],
        guest: "TBA",
      },
      {
        date: "1 Feb",
        day: "Sat",
        activities: ["Sprint Podcast Episode 3", "Mid-Sprint Check-in"],
        guest: null,
      },
      {
        date: "2 Feb",
        day: "Sun",
        activities: ["Rest Day", "Rank Refresh"],
        guest: null,
      },
      {
        date: "3 Feb",
        day: "Mon",
        activities: ["War Room: B-Roll Techniques"],
        guest: null,
      },
      {
        date: "4 Feb",
        day: "Tue",
        activities: ["War Room: Engagement Hacks"],
        guest: null,
      },
    ],
  },

  // Week 4: Days 22-28
  {
    weekNumber: 4,
    title: "Days 22–28",
    days: [
      {
        date: "5 Feb",
        day: "Wed",
        activities: ["War Room: Content Repurposing"],
        guest: null,
      },
      {
        date: "6 Feb",
        day: "Thu",
        activities: ["War Room: Viral Mechanics"],
        guest: null,
      },
      {
        date: "7 Feb",
        day: "Fri",
        activities: ["Masterclass: Monetization & Brand Deals"],
        guest: "TBA",
      },
      {
        date: "8 Feb",
        day: "Sat",
        activities: ["Sprint Podcast Episode 4", "Creator Spotlights"],
        guest: null,
      },
      {
        date: "9 Feb",
        day: "Sun",
        activities: ["Rest Day", "Rank Refresh"],
        guest: null,
      },
      {
        date: "10 Feb",
        day: "Mon",
        activities: ["War Room: Audience Psychology"],
        guest: null,
      },
      {
        date: "11 Feb",
        day: "Tue",
        activities: ["War Room: Analytics Deep-Dive"],
        guest: null,
      },
    ],
  },

  // Week 5: Days 29-35
  {
    weekNumber: 5,
    title: "Days 29–35",
    days: [
      {
        date: "12 Feb",
        day: "Wed",
        activities: ["War Room: A/B Testing"],
        guest: null,
      },
      {
        date: "13 Feb",
        day: "Thu",
        activities: ["War Room: Long-Form vs Short-Form"],
        guest: null,
      },
      {
        date: "14 Feb",
        day: "Fri",
        activities: ["Masterclass: Creator Business 101"],
        guest: "TBA",
      },
      {
        date: "15 Feb",
        day: "Sat",
        activities: ["Sprint Podcast Episode 5", "Final Week Prep"],
        guest: null,
      },
      {
        date: "16 Feb",
        day: "Sun",
        activities: ["Rest Day", "Rank Refresh"],
        guest: null,
      },
      {
        date: "17 Feb",
        day: "Mon",
        activities: ["War Room: Collaboration Strategies"],
        guest: null,
      },
      {
        date: "18 Feb",
        day: "Tue",
        activities: ["War Room: Community Building"],
        guest: null,
      },
    ],
  },

  // Week 6: Days 36-45 (Final Week + Gala)
  {
    weekNumber: 6,
    title: "Days 36–45",
    days: [
      {
        date: "19 Feb",
        day: "Wed",
        activities: ["War Room: Content Calendar Planning"],
        guest: null,
      },
      {
        date: "20 Feb",
        day: "Thu",
        activities: ["War Room: Media Kit Creation"],
        guest: null,
      },
      {
        date: "21 Feb",
        day: "Fri",
        activities: ["Masterclass: Long-Term Creator Sustainability"],
        guest: "TBA",
      },
      {
        date: "22 Feb",
        day: "Sat",
        activities: ["Sprint Podcast Finale", "Creator Hall Showcase Prep"],
        guest: null,
      },
      {
        date: "23 Feb",
        day: "Sun",
        activities: ["Rest Day", "Final Rank Standings"],
        guest: null,
      },
      {
        date: "24 Feb",
        day: "Mon",
        activities: ["War Room: Brand Pitch Decks"],
        guest: null,
      },
      {
        date: "25 Feb",
        day: "Tue",
        activities: ["War Room: Negotiation Tactics"],
        guest: null,
      },
      {
        date: "26 Feb",
        day: "Wed",
        activities: ["War Room: Gala Prep"],
        guest: null,
      },
      {
        date: "27 Feb",
        day: "Thu",
        activities: ["Final Submissions", "Creator Hall Showcase"],
        guest: null,
      },
      {
        date: "28 Feb",
        day: "Fri",
        activities: [
          "🎉 Getaway Gala",
          "Awards Ceremony",
          "Panel Discussion (TBA)",
          "Accelerator Announcement",
        ],
        guest: "Panel TBA",
      },
    ],
  },
];

/**
 * Calendar section content
 */
export const CALENDAR_CONTENT = {
  headline: "Every single day, mapped out",
  subheadline:
    "No surprises. Here's exactly what happens from Day 1 to the Getaway Gala on Day 45.",
};
