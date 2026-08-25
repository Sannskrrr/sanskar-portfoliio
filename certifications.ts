/* CREDENTIALS — programs, hackathons and standing recognitions.
 *
 * SOURCING NOTE: no formal issued certifications (Coursera, AWS exams, etc.)
 * were confirmed, so none are invented here, printing an invented
 * credential ID would be a false credential claim, not a design detail.
 * What's listed instead are real, current program affiliations and
 * hackathon participation. `year`/`credentialId` stay null and render as
 * "to confirm" wherever a specific detail isn't available yet. */

export type Cert = {
  no: string;
  issuer: string | null;
  logo?: { src: string; aspect: number };
  title: string;
  year: string | null;
  credentialId: string | null;
  credentialUrl?: string;
  verified: boolean;
  skills: string[];
  metric?: { value: string; label: string };
  fr?: { title?: string; skills?: string[]; metricLabel?: string };
};

export const CERTS: Cert[] = [
  {
    no: "2.1",
    issuer: "Google",
    logo: { src: "/images/issuers/google.png", aspect: 10000 / 3382 },
    title: "Google Student Ambassador Program",
    year: "2026",
    credentialId: null,
    verified: false,
    skills: ["Developer Relations", "Community Building", "Program Advocacy"],
    metric: { value: "Ambassador", label: "Current status" },
  },
  {
    no: "2.2",
    issuer: "Amazon Web Services",
    title: "AWS Student Builder Group: Captain & Technical Lead",
    year: "2026",
    credentialId: null,
    verified: false,
    skills: ["AWS", "Cloud Fundamentals", "Technical Leadership"],
    metric: { value: "Captain", label: "Chapter role" },
  },
  {
    no: "2.3",
    issuer: null,
    title: "Brewing Codes 4.0: AI for Healthcare Track",
    year: "2025",
    credentialId: null,
    verified: false,
    skills: ["Hardware Prototyping", "Applied ML", "Flask"],
    metric: { value: "THRONE", label: "Project built" },
  },
];
