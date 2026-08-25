/* My Stack — tools shown in the spiral orbit.
   `src` uses a real logo from /public/images/logos when we have one;
   otherwise a brand-tinted monogram mark keeps the set visually uniform.
   To upgrade a monogram: drop an SVG/PNG in that folder and swap in `src`. */

export type Tool = {
  name: string;
  group: "AI" | "Design" | "Build" | "Creative";
  src?: string;
  mono?: string;
  color?: string;
};

export const TOOLS: Tool[] = [
  /* — AI — */
  { name: "Claude", group: "AI", src: "/images/logos/claude.png" },
  { name: "ChatGPT", group: "AI", src: "/images/logos/chatgpt.png" },
  { name: "Claude Agent SDK", group: "AI", mono: "SDK", color: "#D97757" },
  { name: "Ollama", group: "AI", mono: "Ol", color: "#141414" },

  /* — Design / Decks — */
  { name: "Canva", group: "Design", mono: "Cv", color: "#00C4CC" },
  { name: "PowerPoint", group: "Design", mono: "PP", color: "#B7472A" },

  /* — Build — */
  { name: "Next.js", group: "Build", mono: "N", color: "#141414" },
  { name: "React", group: "Build", mono: "Re", color: "#0E7C99" },
  { name: "Tailwind", group: "Build", mono: "TW", color: "#0891A6" },
  { name: "FastAPI", group: "Build", mono: "FA", color: "#059669" },
  { name: "Flask", group: "Build", mono: "Fl", color: "#333333" },
  { name: "PostgreSQL", group: "Build", mono: "Pg", color: "#336791" },
  { name: "Supabase", group: "Build", mono: "Sb", color: "#3ECF8E" },
  { name: "Docker", group: "Build", mono: "Do", color: "#2496ED" },
  { name: "Python", group: "Build", mono: "Py", color: "#3776AB" },
  { name: "GitHub", group: "Build", mono: "GH", color: "#181717" },
  { name: "VS Code", group: "Build", mono: "VS", color: "#0065A9" },
  { name: "AWS", group: "Build", mono: "AWS", color: "#FF9900" },
  { name: "Raspberry Pi", group: "Build", mono: "Pi", color: "#C51A4A" },
  { name: "HTML", group: "Build", mono: "H5", color: "#D6431C" },
  { name: "CSS", group: "Build", mono: "C3", color: "#1572B6" },
];
