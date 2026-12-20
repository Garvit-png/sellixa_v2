import { JoinStep } from "@/types";

/**
 * How to Join - 6-step process
 */
export const JOIN_STEPS: JoinStep[] = [
  {
    stepNumber: 1,
    title: "Click Apply",
    description: "Hit the Apply button and fill out the quick form (2 minutes max)",
    icon: "📝",
  },
  {
    stepNumber: 2,
    title: "Pay ₹1,499",
    description: "Secure your spot with the registration fee (refundable until Day 3)",
    icon: "💳",
  },
  {
    stepNumber: 3,
    title: "Join WhatsApp Group",
    description: "Get added to the Sprint community group for updates and connections",
    icon: "💬",
  },
  {
    stepNumber: 4,
    title: "Attend Kickoff",
    description: "Show up on Day 1 (15 Jan) for orientation and team formation",
    icon: "🚀",
  },
  {
    stepNumber: 5,
    title: "Ship Daily",
    description: "Create and publish content every day for 45 days. Build the habit.",
    icon: "📲",
  },
  {
    stepNumber: 6,
    title: "Reach the Gala",
    description: "Celebrate at the Getaway Gala (28 Feb), showcase your work, win awards",
    icon: "🎉",
  },
];

/**
 * Join section content
 */
export const JOIN_CONTENT = {
  headline: "How to join",
  subheadline: "Six steps from application to the Getaway Gala. Let's go.",
  applyBox: {
    title: "Ready to start?",
    details: ["₹1,499 registration fee", "No followers needed", "Phone-only is fine"],
    note: "Refundable until Day 3. Limited to 50 creators.",
  },
  captainCallout: {
    title: "Bring a crew. Become a captain.",
    description:
      "Rally 5-10 friends to join with you. As captain, you get exclusive perks, leadership recognition, and if your crew ranks #1, you win 100% fee refund. Crew members get 50% each.",
  },
};
