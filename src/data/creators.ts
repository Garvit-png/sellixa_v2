import { Creator } from "@/types";

/**
 * Sellixa Circle - 12 creators across 10 niches
 *
 * IMPORTANT:
 * - Only creators with consentGiven === true will be rendered
 * - Follower counts marked "TODO:" are placeholders - DO NOT INVENT REAL NUMBERS
 * - Photos go in /public/creators/{handle}.webp (400x400px, WebP format)
 * - Update consentGiven to true only after receiving written consent
 *
 * Combined reach: 9M+ followers
 */
export const CREATORS: Creator[] = [
  {
    name: "Priya Sharma",
    handle: "priyasharma",
    niche: "Tech",
    followers: "TODO: 850K",
    photo: "/creators/priyasharma.webp",
    consentGiven: false, // Update to true after consent
  },
  {
    name: "Arjun Patel",
    handle: "arjunpatel",
    niche: "Finance",
    followers: "TODO: 620K",
    photo: "/creators/arjunpatel.webp",
    consentGiven: false,
  },
  {
    name: "Ananya Verma",
    handle: "ananyaverma",
    niche: "Fashion",
    followers: "TODO: 1.2M",
    photo: "/creators/ananyaverma.webp",
    consentGiven: false,
  },
  {
    name: "Rohan Singh",
    handle: "rohansingh",
    niche: "Fitness",
    followers: "TODO: 740K",
    photo: "/creators/rohansingh.webp",
    consentGiven: false,
  },
  {
    name: "Meera Kapoor",
    handle: "meerakapoor",
    niche: "Food",
    followers: "TODO: 980K",
    photo: "/creators/meerakapoor.webp",
    consentGiven: false,
  },
  {
    name: "Kabir Reddy",
    handle: "kabirreddy",
    niche: "Travel",
    followers: "TODO: 550K",
    photo: "/creators/kabirreddy.webp",
    consentGiven: false,
  },
  {
    name: "Ishita Gupta",
    handle: "ishitagupta",
    niche: "Beauty",
    followers: "TODO: 1.1M",
    photo: "/creators/ishitagupta.webp",
    consentGiven: false,
  },
  {
    name: "Aditya Joshi",
    handle: "adityajoshi",
    niche: "Comedy",
    followers: "TODO: 890K",
    photo: "/creators/adityajoshi.webp",
    consentGiven: false,
  },
  {
    name: "Riya Desai",
    handle: "riyadesai",
    niche: "Education",
    followers: "TODO: 670K",
    photo: "/creators/riyadesai.webp",
    consentGiven: false,
  },
  {
    name: "Vikram Malhotra",
    handle: "vikrammalhotra",
    niche: "Business",
    followers: "TODO: 820K",
    photo: "/creators/vikrammalhotra.webp",
    consentGiven: false,
  },
  {
    name: "Sanya Nair",
    handle: "sanyanair",
    niche: "Lifestyle",
    followers: "TODO: 710K",
    photo: "/creators/sanyanair.webp",
    consentGiven: false,
  },
  {
    name: "Dev Khanna",
    handle: "devkhanna",
    niche: "Music",
    followers: "TODO: 650K",
    photo: "/creators/devkhanna.webp",
    consentGiven: false,
  },
];

/**
 * Get creators with consent
 * Only use this for rendering - filters out creators without consent
 */
export const getApprovedCreators = (): Creator[] => {
  return CREATORS.filter((creator) => creator.consentGiven === true);
};

/**
 * Calculate total reach (for display)
 */
export const getTotalReach = (): string => {
  // This is a placeholder calculation
  // Real calculation should use actual follower numbers
  return "9M+";
};
