/* Featured projects — single source of truth for the Work section
   and the /work/[slug] case-study routes. Six real builds, reverse
   chronological by relevance rather than 14 padded entries.

   None of these have a supplied screenshot or verified live/repo URL, so
   every cover uses the typographic `mark` treatment the schema already
   supports for asset-less projects — never a stock image, never a guessed
   link. Add `site` / `repo` once real, checked URLs exist. */

export type Study = {
  role: string;
  timeline: string;
  context: string;
  problem: string;
  process: { title: string; body: string }[];
  decisions: { title: string; why: string }[];
  outcomes: string[];
  reflection: string;
  note?: string;
};

export type StudyFr = Partial<Study>;

export type Cover = {
  bg: string;
  ink: "light" | "dark";
  src?: string;
  aspect?: number;
  variant?: "brand" | "photo";
  focus?: string;
  mark?: string;
};

export type Project = {
  slug: string;
  title: string;
  tags: string[];
  year: string;
  oneLiner: string;
  contribution: string;
  coverLabel: string;
  cover?: Cover;
  site?: { url: string; label: string };
  repo?: string;
  award?: string;
  study: Study;
  fr?: {
    title?: string;
    oneLiner?: string;
    contribution?: string;
    tags?: string[];
    study?: StudyFr;
  };
};

export const PROJECTS: Project[] = [
  /* ─────────────── 1 · AWS SBG LAUNCH & ZERO TO CLOUD ─────────────── */
  {
    slug: "aws-sbg-launch",
    title: "AWS Student Builder Group: Launch & Zero to Cloud",
    tags: ["Event Ops", "Public Speaking", "Community"],
    year: "2026",
    oneLiner:
      "Getting MUIT's AWS Student Builder Group chapter off the ground and running its first big campus event.",
    contribution: "Captain & Technical Lead: deck, run of show, sponsor outreach.",
    coverLabel: "AWS SBG",
    cover: { bg: "#FF9900", ink: "dark", mark: "AWS SBG" },
    study: {
      role: "Captain & Technical Lead",
      timeline: "Aug 2026 · ongoing",
      context:
        "We launched MUIT's AWS Student Builder Group chapter with a welcome session, then followed it up with Zero to Cloud, a bigger cloud and AWS event open to the whole campus.",
      problem:
        "A brand new chapter doesn't have anything to point to yet. The first event needed to actually teach people something useful, and also convince them it was worth showing up to the next one.",
      process: [
        {
          title: "Made the deck first",
          body: "Put together a 22-slide deck laying out what the chapter would actually do, then wrote up a proper event report once the launch was over.",
        },
        {
          title: "Picked one thing to teach well",
          body: "Instead of trying to cover everything AWS offers, I scoped Zero to Cloud around one goal: take someone from knowing nothing about cloud to having a working mental model of it.",
        },
        {
          title: "Emailed sponsors directly",
          body: "Skipped generic platform outreach and found real contact emails for a short list of sponsors instead. Got a much better response rate that way.",
        },
      ],
      decisions: [
        {
          title: "Wrote it up properly",
          why: "A real event report means the next sponsor or faculty conversation has something to point to, instead of me trying to remember how it went.",
        },
      ],
      outcomes: [
        "Chapter launched with a full welcome session and a 22-slide deck",
        "Zero to Cloud hosted end to end, including sponsor outreach",
      ],
      reflection:
        "This was the first time I noticed the gap between reciting something and actually explaining it. Running the event made that gap pretty obvious.",
    },
  },

  /* ─────────────── 2 · FABLE & CO ─────────────── */
  {
    slug: "fable-and-co",
    title: "Fable & Co: Try-Before-You-Buy Fashion",
    tags: ["Startup", "Business Strategy", "Pitch Deck"],
    year: "2025",
    oneLiner:
      "A hyperlocal fashion startup that lets people try clothes before they buy, built lean with three co-founders.",
    contribution: "CEO: pitch deck, business plan and the asset-light model.",
    coverLabel: "FABLE & CO",
    cover: { bg: "#C1622D", ink: "light", mark: "FABLE" },
    study: {
      role: "CEO & Co-founder",
      timeline: "2025 · ongoing",
      context:
        "Fable & Co lets local customers try clothing before they buy it. It's hyperlocal and try-before-you-buy on purpose, built to stay asset-light instead of carrying inventory.",
      problem:
        "Buying clothes online means you can't try them on. Physical stores solve that but cost a fortune to run. We wanted to know if a hyperlocal model could give people the confidence of trying things on, without needing a full store to do it.",
      process: [
        {
          title: "Started with the numbers",
          body: "Everything traced back to a ₹2,000 average order value target. If the model didn't work at that number, nothing else about it mattered yet.",
        },
        {
          title: "Kept it asset-light",
          body: "We avoid owning inventory outright, which keeps things simple enough for four co-founders to run this alongside college.",
        },
        {
          title: "Pitched it somewhere it'd get pushback",
          body: "Turned the plan into a full deck and presented it at MUIT Young Sharks 2026, in front of a panel that would actually poke holes in it.",
        },
      ],
      decisions: [
        {
          title: "Hyperlocal instead of going wide",
          why: "Logistics and trust are hard enough to get right in one neighborhood. Staying small first mattered more than trying to cover a lot of ground early.",
        },
      ],
      outcomes: [
        "A complete pitch deck and business plan",
        "Presented at MUIT Young Sharks 2026",
      ],
      reflection:
        "Doing this with three other people made it obvious that a business plan is really just a bet you can explain clearly enough for someone else to bet on too.",
    },
  },

  /* ─────────────── 3 · THRONE ─────────────── */
  {
    slug: "throne-health-monitor",
    title: "THRONE: Smart-Commode Health Monitoring",
    tags: ["Hardware", "AI/ML", "Healthcare"],
    year: "2025",
    oneLiner:
      "An AI-powered smart commode that turns a daily habit into a health signal. Built sensor-to-dashboard in one hackathon.",
    contribution: "Full pipeline, solo: sensor, classifier and dashboard.",
    coverLabel: "THRONE",
    cover: { bg: "#0B1F17", ink: "light", mark: "THRONE" },
    repo: "https://github.com/Sannskrrr/throne-backend",
    study: {
      role: "Hardware & Software Lead, solo",
      timeline: "2025 · Brewing Codes 4.0 Hackathon, AI for Healthcare track",
      context:
        "Brewing Codes 4.0 gave us an AI for Healthcare brief. THRONE turns a completely private, everyday moment into an early-warning health signal, without asking anyone to change what they already do.",
      problem:
        "Most health monitoring needs a device you have to remember to use. I wanted the sensor to basically disappear into something people already do every day, without them thinking about it.",
      process: [
        {
          title: "A sensor that reads colour, not the person",
          body: "Used a TCS34725 colour sensor to read the signal directly. No camera, no image of anyone ever captured.",
        },
        {
          title: "A Raspberry Pi Zero 2W doing everything",
          body: "The Pi handles sensor polling and a lightweight classification step, then sends results to a Flask backend. One small board doing sensor, logic, and networking.",
        },
        {
          title: "A dashboard anyone can actually read",
          body: "Flask serves a simple dashboard where readings show up as plain-language flags, not raw sensor numbers.",
        },
      ],
      decisions: [
        {
          title: "Classify on the device, not in the cloud",
          why: "Keeping classification local kept things fast, and meant health data didn't have to leave the device by default.",
        },
        {
          title: "Colour instead of imaging",
          why: "A colour sensor gets what I needed without ever taking a picture. Privacy built into the hardware, not just a policy.",
        },
      ],
      outcomes: [
        "A complete sensor-to-classification-to-dashboard pipeline, working end to end inside one hackathon",
        "Built and demoed for the AI for Healthcare track at Brewing Codes 4.0",
      ],
      reflection:
        "Still the project I bring up when someone asks what I mean by building the whole pipeline. Sensor, model, interface, not just the part you demo.",
    },
  },

  /* ─────────────── 5 · LOGICOS ─────────────── */
  {
    slug: "logicos",
    title: "LogicOS: Offline Goal-to-Plan App",
    tags: ["Frontend", "Offline-First", "Rule Engine"],
    year: "2026",
    oneLiner:
      "A single HTML file that turns a stated goal into a plan. No backend, no login, no connection needed.",
    contribution: "Solo build: rule engine, UI and deploy, debugged from scratch.",
    coverLabel: "LOGICOS",
    cover: { bg: "#12181F", ink: "light", mark: "LOGIC" },
    study: {
      role: "Design & Engineering, solo",
      timeline: "2026",
      context:
        "LogicOS takes a goal you type in and turns it into an actual plan, using a rule-based engine. Runs entirely offline, shipped as one HTML file with no backend and no account needed.",
      problem:
        "Most planning tools want you to log in, connect to a network, and trust someone else's server. I set myself a constraint: could the whole thing live in one file a browser can just open?",
      process: [
        {
          title: "Rules before UI",
          body: "Built the goal-to-plan logic as an explicit rule engine first, so it stays predictable and easy to inspect instead of hiding inside a model.",
        },
        {
          title: "Debugged it in the open",
          body: "Ran into a bunch of temporal-dead-zone errors and property mismatches as the file grew. Fixed each one before moving on rather than papering over them.",
        },
        {
          title: "Shipped as one file",
          body: "Markup, styles, and logic all compile down into a single HTML file, so it runs anywhere with no build step.",
        },
      ],
      decisions: [
        {
          title: "No backend, on purpose",
          why: "A goal planner shouldn't need an account or a server just to turn a sentence into a checklist.",
        },
      ],
      outcomes: [
        "Deployed and live on GitHub Pages",
        "A rule engine that survived several rounds of real bug-fixing, not a one-shot demo",
      ],
      reflection:
        "Fixing my own TDZ bugs one by one taught me more about how JavaScript actually executes than any tutorial had.",
    },
  },

  /* ─────────────── 6 · FOCUSFORGE ─────────────── */
  {
    slug: "focusforge",
    title: "FocusForge: ADHD Productivity App",
    tags: ["Next.js", "Supabase", "Product"],
    year: "2026",
    oneLiner:
      "A productivity app designed around how ADHD brains actually work, not against them.",
    contribution: "Full-stack build, plus a full code audit before it shipped.",
    coverLabel: "FOCUSFORGE",
    cover: { bg: "#1B1030", ink: "light", mark: "FOCUS" },
    /* repo name on GitHub is "fucusforge" (verbatim, not a typo I introduced) */
    repo: "https://github.com/Sannskrrr/fucusforge",
    study: {
      role: "Full-Stack Developer, solo",
      timeline: "2026",
      context:
        "FocusForge is a productivity app for people with ADHD, built on Next.js 14, Tailwind, and Supabase. It's built around shorter attention spans instead of assuming long, uninterrupted focus.",
      problem:
        "Most productivity tools assume you can already sustain focus, which is exactly what ADHD makes hard. I wanted to design for interruption as the normal case, not the exception.",
      process: [
        {
          title: "Supabase for actual persistence",
          body: "Tasks, streaks, and state live in Supabase, so progress carries across sessions and devices instead of resetting every time you open it.",
        },
        {
          title: "Tailwind to move fast",
          body: "Used a utility-first approach so I could iterate quickly on what actually helped, versus what just looked productive.",
        },
        {
          title: "Went back and audited everything",
          body: "Before calling it done, I went through the whole codebase and cleaned up the rough edges instead of shipping the first working version.",
        },
      ],
      decisions: [
        {
          title: "Small, visible steps",
          why: "If you lose momentum easily, the interface should show you the next small step, not the whole mountain.",
        },
      ],
      outcomes: [
        "A working full-stack app on Next.js 14 / Tailwind / Supabase",
        "Fully audited and packaged as GitHub-ready",
      ],
      reflection:
        "Designing for a way of thinking that isn't my own default meant designing for someone else's brain instead of mine. That's stuck with me more than most things I've built.",
    },
  },

  /* ─────────────── 7 · TEXT-TO-SPEECH ───────────────
     Thinner than the other entries on purpose: the only confirmed source
     here is the repo itself (github.com/Sannskrrr/text-to-speech-using-python,
     description "text to speech module for ai using python"). No invented
     timeline, process narrative, or specific decisions beyond what a small,
     reusable Python module for AI apps reasonably implies. */
  {
    slug: "text-to-speech",
    title: "Text-to-Speech: AI Voice Module",
    tags: ["Python", "AI/ML", "Audio"],
    year: "2025",
    oneLiner:
      "A lightweight Python module that converts text to speech, built as a reusable piece for AI-facing tools.",
    contribution: "Solo build: a standalone, drop-in text-to-speech module.",
    coverLabel: "TTS",
    cover: { bg: "#0D3B3E", ink: "light", mark: "TTS" },
    repo: "https://github.com/Sannskrrr/text-to-speech-using-python",
    study: {
      role: "Solo build",
      timeline: "2025",
      context:
        "A Python module that turns text into spoken audio. Built to plug into other AI projects that need a voice, rather than to be its own app.",
      problem:
        "Text-to-speech is easy to bolt onto one project and annoying to reuse cleanly across several. I wanted a small module I could just drop in, not another one-off script.",
      process: [
        {
          title: "Kept it standalone",
          body: "Built it as its own Python module instead of baking it into one app, so it can be dropped straight into other AI projects.",
        },
      ],
      decisions: [
        {
          title: "Reusable over feature-heavy",
          why: "A small module that does one thing reliably is more useful across projects than something feature-heavy tied to one use case.",
        },
      ],
      outcomes: [
        "A working Python text-to-speech module, built for reuse across AI-facing tools",
      ],
      reflection:
        "Not every project needs to be the biggest thing on the page. This is the kind of small, boring-but-useful module I end up reaching for again later.",
    },
  },
];
