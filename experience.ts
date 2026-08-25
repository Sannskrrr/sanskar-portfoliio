/* Professional experience — positioned newest/most-current first.
 *
 * `logo` is omitted throughout: none of these organisations' brand marks
 * are available as supplied assets, so every panel falls back to the
 * typographic monogram treatment already built into Experience.tsx rather
 * than pointing at a guessed or missing image file. */

export type Role = {
  company: string;
  role: string;
  type: "Internship" | "Full-time" | "Hackathon" | "Freelance" | "Leadership" | "Founder";
  location: string;
  period: string;
  summary: string;
  achievements: string[];
  outcome: string;
  skills: string[];
  /* panel color — intentional, one vibrant per role (Experience deck) */
  color: string;
  fg: "light" | "dark";
  logo?: {
    src: string;
    variant: "tile" | "plate";
    aspect: number;
    placement?: "right" | "below";
  };
  fr?: { role?: string; summary?: string; outcome?: string; achievements?: string[] };
};

export const ROLES: Role[] = [
  {
    company: "AWS Student Builder Group, MUIT Chapter",
    role: "Captain & Technical Lead",
    type: "Leadership",
    location: "Noida, India",
    period: "2026 – Present",
    summary:
      "Leading MUIT's AWS Student Builder Group chapter: technical direction, event strategy and the community's first flagship launch.",
    achievements: [
      "Organised the chapter's launch and welcome session (Aug 2026): a 22-slide deck and a formal event report, start to finish",
      "Hosted Zero to Cloud, a cloud and AWS-themed tech event, including sponsor outreach and run of show",
      "Set the technical direction for chapter workshops and builder sessions",
    ],
    outcome: "Chapter launched and running its first full event cycle",
    skills: ["AWS", "Cloud", "Public Speaking", "Event Strategy"],
    color: "#FF9900",
    fg: "dark",
  },
  {
    company: "Fable & Co",
    role: "CEO & Co-founder",
    type: "Founder",
    location: "Noida, India",
    period: "2025 – Present",
    summary:
      "A hyperlocal, try-before-you-buy fashion startup, asset-light by design, built and pitched with three other co-founders.",
    achievements: [
      "Built the pitch deck and business plan around a ₹2,000 average order value",
      "Designed an asset-light operating model for a hyperlocal try-before-you-buy flow",
      "Pitched the venture at MUIT Young Sharks 2026",
    ],
    outcome: "Live pitch deck and business plan, presented to a student-investor panel",
    skills: ["Business Strategy", "Pitch Decks", "Ops", "Team Leadership"],
    color: "#C1622D",
    fg: "light",
  },
  {
    company: "Vibelicious",
    role: "Founder & Execution Officer",
    type: "Founder",
    location: "Noida, India",
    /* PLACEHOLDER — exact start date and what Vibelicious does weren't
       available, so this entry is intentionally minimal rather than
       guessed. Send specifics and this can carry the same detail as the
       other entries. */
    period: "2026 – Present",
    summary: "Founding and driving day-to-day execution at Vibelicious.",
    achievements: [
      "Leading execution end to end as founder",
    ],
    outcome: "Active, ongoing",
    skills: ["Execution", "Ownership"],
    color: "#2B2470",
    fg: "light",
  },
  {
    company: "Google Student Ambassador Program",
    role: "Student Ambassador",
    type: "Leadership",
    location: "MUIT, Noida",
    period: "2026 – Present",
    summary:
      "Representing Google's developer programs on campus, helping other students find the right tools and events.",
    achievements: [
      "Bridged Google's student programs into MUIT's builder community",
      "Supported cross-promotion between Google initiatives and AWS SBG events",
    ],
    outcome: "Active ambassador for the current program cycle",
    skills: ["Community Building", "Developer Relations"],
    color: "#4285F4",
    fg: "light",
  },
  {
    company: "Paytm",
    role: "Intern",
    type: "Internship",
    location: "India",
    period: "2025",
    /* PLACEHOLDER — the exact team/domain and dates weren't available; swap
       in the real specifics before this ships */
    summary:
      "Early hands-on experience inside a large fintech product organisation.",
    achievements: [
      "Worked alongside a professional engineering/product team on real, shipped-scale systems",
    ],
    outcome: "Internship completed",
    skills: ["Professional Communication", "Ownership"],
    color: "#00BAF2",
    fg: "dark",
  },
  {
    company: "Step to Success Pvt. Ltd.",
    role: "Intern",
    type: "Internship",
    location: "India",
    period: "2025",
    /* PLACEHOLDER — the exact team/domain and dates weren't available; swap
       in the real specifics before this ships */
    summary:
      "Early internship experience that fed directly into how I approach building and shipping now.",
    achievements: [
      "Took on real deliverables in a professional setting early in my B.Tech",
    ],
    outcome: "Internship completed",
    skills: ["Professional Communication", "Execution"],
    color: "#3D4451",
    fg: "light",
  },
];
