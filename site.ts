/* Single source of truth for site-wide constants.
   Set NEXT_PUBLIC_SITE_URL in Vercel once the domain exists —
   everything (sitemap, robots, OG, JSON-LD) follows automatically. */

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const PERSON = {
  name: "Sanskar Mishra",
  jobTitle: "CS Student, Builder & Founder",
  email: "Sanskarm5837@gmail.com",
  location: "Noida, India",
  sameAs: [
    "https://www.linkedin.com/in/sannskrr",
    "https://github.com/sannskrrr",
    "https://www.instagram.com/sannskrr",
  ],
};
