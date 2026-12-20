import { JourneyPhase, WeeklyRhythm } from "@/types";

/**
 * The Journey - 4 phases over 6 weeks
 */
export const JOURNEY_PHASES: JourneyPhase[] = [
  {
    weekNumber: 1,
    title: "Basics",
    weekRange: "Week 1",
    description:
      "Learn content fundamentals: hooks, storytelling structure, editing basics, and platform algorithms. Build your foundation with daily ship habits.",
  },
  {
    weekNumber: 2,
    title: "Habit",
    weekRange: "Weeks 2–3",
    description:
      "Ship content every single day. Develop your creator routine, overcome perfectionism, and build momentum through consistent action and feedback loops.",
  },
  {
    weekNumber: 4,
    title: "Level Up",
    weekRange: "Weeks 4–5",
    description:
      "Advanced techniques: viral mechanics, audience psychology, analytics deep-dive, and monetization strategies. Experiment with different content formats.",
  },
  {
    weekNumber: 6,
    title: "Advanced",
    weekRange: "Week 6",
    description:
      "Brand partnerships, media kits, negotiations, and long-term creator sustainability. Ship your best work and prepare for the Getaway Gala showcase.",
  },
];

/**
 * Weekly Rhythm - What happens each day
 */
export const WEEKLY_RHYTHM: WeeklyRhythm[] = [
  {
    day: "Monday",
    activity: "War Room Lab",
    description: "Hands-on content creation workshop with live feedback",
  },
  {
    day: "Tuesday",
    activity: "War Room Lab",
    description: "Deep-dive into specific skills: hooks, editing, storytelling",
  },
  {
    day: "Wednesday",
    activity: "War Room Lab",
    description: "Platform-specific strategies and growth tactics",
  },
  {
    day: "Thursday",
    activity: "War Room Lab",
    description: "Analytics review, A/B testing, and optimization",
  },
  {
    day: "Friday",
    activity: "Masterclass",
    description: "Industry experts share real-world creator insights",
  },
  {
    day: "Saturday",
    activity: "Sprint Podcast",
    description: "Creator interviews, behind-the-scenes stories, and community",
  },
  {
    day: "Sunday",
    activity: "Rest & Rank Refresh",
    description: "Reflect on the week. Weekly ranks reset for new games",
  },
];

/**
 * Journey headline and subheadline
 */
export const JOURNEY_CONTENT = {
  headline: "45 days. 4 phases. One transformation.",
  subheadline:
    "From learning the basics to landing brand deals, every week builds on the last. Here's your path from beginner to paid creator.",
};
