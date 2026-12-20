import { Rewards } from "@/types";

/**
 * Rewards System - Ranks, Games, Loot, Certificates
 */
export const REWARDS: Rewards = {
  /**
   * Heist-themed ranks (refresh weekly)
   */
  ranks: [
    {
      name: "Rookie",
      description: "Just starting the heist. Learning the ropes.",
      icon: "🔰",
    },
    {
      name: "Scout",
      description: "Shipping consistently. Building momentum.",
      icon: "🔍",
    },
    {
      name: "Operator",
      description: "Advanced skills unlocked. Getting results.",
      icon: "⚡",
    },
    {
      name: "Mastermind",
      description: "Top performer. Leading the heist.",
      icon: "👑",
    },
  ],

  /**
   * Weekly challenges and competitions
   */
  games: [
    {
      title: "7-Day Ship Streak",
      description: "Ship content every day for 7 days straight",
      reward: "Streak badge + 100 loot points",
    },
    {
      title: "1K Views Challenge",
      description: "Hit 1,000+ views on a single piece of content",
      reward: "Views milestone badge",
    },
    {
      title: "Lab Champion",
      description: "Win best submission in a War Room lab",
      reward: "Champion badge + feature in Sprint Podcast",
    },
    {
      title: "Engagement King/Queen",
      description: "Highest engagement rate in your niche for the week",
      reward: "Crown badge + community shoutout",
    },
    {
      title: "Collab Master",
      description: "Create a collab with 3+ other Sprint creators",
      reward: "Collab badge + cross-promotion",
    },
    {
      title: "Best Captain",
      description: "Lead your crew to the highest combined rank",
      reward: "100% fee refund + exclusive merch",
    },
  ],

  /**
   * Physical and digital loot
   */
  loot: [
    {
      name: "Sprint Sticker Pack",
      description: "Limited-edition heist-themed stickers",
      earnedBy: "Complete Week 1",
    },
    {
      name: "Creator T-Shirt",
      description: "Exclusive Sellixa Creator Sprint merch",
      earnedBy: "Reach Operator rank or above",
    },
    {
      name: "Sprint Podcast Feature",
      description: "Get interviewed on the Sprint Podcast",
      earnedBy: "Win Lab Champion 3+ times",
    },
    {
      name: "Brand Deal Intro",
      description: "Connect with real brands for partnerships",
      earnedBy: "Top 10 performers overall",
    },
    {
      name: "Accelerator Scholarship",
      description: "50-100% off 6-month Creator Accelerator",
      earnedBy: "Best captain or best crew member",
    },
    {
      name: "Lifetime Network Access",
      description: "Alumni community + future Sellixa events",
      earnedBy: "Complete the Sprint",
    },
  ],

  /**
   * Certificates (digital + physical)
   */
  certificates: [
    {
      type: "Sprint Completion",
      criteria: "Ship content for 35+ days out of 45",
      format: "Digital + Physical",
    },
    {
      type: "Top Performer",
      criteria: "Finish in top 10 overall rank",
      format: "Digital + Physical + Trophy",
    },
    {
      type: "Best Captain",
      criteria: "Lead the highest-performing crew",
      format: "Digital + Physical + 100% refund",
    },
    {
      type: "Niche Leader",
      criteria: "Highest performer in your niche",
      format: "Digital + Badge",
    },
  ],
};

/**
 * Rewards section content
 */
export const REWARDS_CONTENT = {
  headline: "Win ranks, loot, and real opportunities",
  subheadline:
    "This isn't just learning. Compete weekly, earn physical merch, get featured, and unlock brand deals.",
};
