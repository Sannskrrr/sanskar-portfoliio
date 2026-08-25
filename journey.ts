/* THE JOURNEY — the chapters the light tunnel travels through.
 *
 * Every fact here traces back to what Sanskar has actually built and
 * done at MUIT (mirrored in content/experience.ts): clubs, hackathons,
 * ventures and shipped projects. Nothing biographical is invented beyond
 * that; where an exact date wasn't available, the chapter uses the year
 * only rather than guessing a month.
 *
 * Shape per chapter:
 *   year   - shown large, the anchor
 *   title  - what the chapter is about, in his voice
 *   place  - where it happened (context line)
 *   story  - what was actually happening, 2-3 sentences
 *   bridge - how it handed over to the next chapter (the transition line)
 *
 * `fr` is intentionally omitted throughout - the i18n layer (lib/i18n.tsx,
 * function L()) falls back to the English original automatically, so the
 * EN/FR toggle keeps working with no half-translated content on screen. */

export type Chapter = {
  id: string;
  year: string;
  title: string;
  place: string;
  story: string;
  bridge: string;
  fr?: { title?: string; place?: string; story?: string; bridge?: string };
};

export const CHAPTERS: Chapter[] = [
  {
    id: "landing",
    year: "2025",
    title: "Landing at MUIT",
    place: "Maharishi University of Information Technology, Noida",
    story:
      "Started my B.Tech in Computer Science at MUIT. I'd already spent a couple of years doing scrappy stuff before this, running ad budgets, helping build an edtech platform. College mostly became a place to keep building things.",
    bridge: "The first real build came fast: a hardware hack for a healthcare hackathon.",
  },
  {
    id: "throne",
    year: "2025",
    title: "Building THRONE",
    place: "Brewing Codes 4.0 Hackathon · AI for Healthcare",
    story:
      "THRONE: an AI-powered smart-commode health monitoring system built around a TCS34725 colour sensor, a Raspberry Pi Zero 2W and a Flask backend, a complete sensor-to-classification-to-dashboard pipeline built in one hackathon sprint.",
    bridge: "Hardware taught me how to think about a pipeline end to end. Next I wanted to try that solo, in software.",
  },
  {
    id: "shipping-solo",
    year: "2026",
    title: "Shipping solo",
    place: "MUIT hostel",
    story:
      "LogicOS, an offline, rule-based goal-to-plan app, went from a tangle of TDZ bugs to a live GitHub Pages deploy. FocusForge, an ADHD productivity app on Next.js, Tailwind and Supabase, followed with a full code audit. In between, Fable & Co, a hyperlocal try-before-you-buy fashion idea, turned into a real pitch deck and business plan.",
    bridge: "After three solo builds, I got interested in building the room other people build in, not just another product.",
  },
  {
    id: "captain",
    year: "2026",
    title: "Captaining the cloud",
    place: "AWS Student Builder Group, MUIT",
    story:
      "Took on Captain and Technical Lead of the AWS Student Builder Group chapter and became a Google Student Ambassador. Organised the chapter's launch and welcome session and hosted Zero to Cloud, MUIT's cloud and AWS-themed tech event, end to end: deck, run of show, sponsor outreach.",
    bridge: "Right now I've got two things running at once: a client build and a healthcare pitch.",
  },
  {
    id: "now",
    year: "2026",
    title: "Right now",
    place: "MUIT hostel, Noida",
    story:
      "Finishing a Forward Deployed Engineer take-home (FastAPI, the Claude Agent SDK, Postgres, a RAG pipeline, Docker Compose) against a tight two-day plan, while shaping VitalGuard, an AI health-companion pitch for Smart India Hackathon 2026, off the back of everything THRONE taught me.",
    bridge: "Pretty much the same pattern every time: find something real, then go build it.",
  },
];
