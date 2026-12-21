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
    name: "adios.lifts",
    handle: "adios.lifts",
    niche: "Fitness",
    followers: "1.9M",
    photo: "/creators/adios.lifts.webp",
    consentGiven: false,
  },
  {
    name: "Nirbhik Datta",
    handle: "nirbhikdatta",
    niche: "Magic · TEDx speaker",
    followers: "587K",
    photo: "/creators/nirbhikdatta.webp",
    consentGiven: false,
  },
  {
    name: "Yashveer Pathsala",
    handle: "yashveerpathsala",
    niche: "Self-improvement",
    followers: "672K",
    photo: "/creators/yashveerpathsala.webp",
    consentGiven: false,
  },
  {
    name: "Ishad Hankhar",
    handle: "ishadhankhar21",
    niche: "Lifestyle",
    followers: "621K",
    photo: "/creators/ishadhankhar21.webp",
    consentGiven: false,
  },
  {
    name: "Dr. Sunny Garg",
    handle: "drsunnygarg",
    niche: "Doctor · Life & money",
    followers: "535K",
    photo: "/creators/drsunnygarg.webp",
    consentGiven: false,
  },
  {
    name: "Rohit Fitpreneur",
    handle: "rohitfitpreneur",
    niche: "Fitness · Entrepreneur",
    followers: "624K",
    photo: "/creators/rohitfitpreneur.webp",
    consentGiven: false,
  },
  {
    name: "Poonam Chaudhary",
    handle: "poonamchaudharyofficial",
    niche: "Astrology · Numerology",
    followers: "156K",
    photo: "/creators/poonamchaudharyofficial.webp",
    consentGiven: false,
  },
  {
    name: "Dr. Varti",
    handle: "doctorvarti",
    niche: "Health · Oncosurgeon",
    followers: "235K",
    photo: "/creators/doctorvarti.webp",
    consentGiven: false,
  },
  {
    name: "Vansh Bhatixa",
    handle: "vanshbhatixa",
    niche: "Relatable comedy",
    followers: "214K",
    photo: "/creators/vanshbhatixa.webp",
    consentGiven: false,
  },
  {
    name: "Build by Prashi",
    handle: "buildbyprashi",
    niche: "Business · Mindset",
    followers: "124K",
    photo: "/creators/buildbyprashi.webp",
    consentGiven: false,
  },
  {
    name: "DJ Suitup",
    handle: "djsuitup",
    niche: "Music · DJ",
    followers: "95.1K",
    photo: "/creators/djsuitup.webp",
    consentGiven: false,
  },
  {
    name: "Moh Frames",
    handle: "mohframes",
    niche: "AI & tech visuals",
    followers: "24.8K",
    photo: "/creators/mohframes.webp",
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
