"use client";

/*
 * Centralised EN/FR store for every user-facing string on the site.
 *
 * Switching is pure React state: scroll position, the active section and all
 * pinned ScrollTriggers survive, with no reload. The choice persists in
 * localStorage and is mirrored onto <html lang> for assistive tech.
 *
 * Proper nouns (companies, products, tools, place names) are deliberately
 * NOT translated. French runs longer than English, so copy here is written
 * to fit the same layout rather than translated literally.
 */

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

export type Lang = "en" | "fr";

type Entry = { en: string; fr: string };

export const DICT: Record<string, Entry> = {
  /* ---------------- nav ---------------- */
  "nav.home": { en: "Home", fr: "Accueil" },
  "nav.about": { en: "About", fr: "À propos" },
  "nav.work": { en: "Work", fr: "Projets" },
  "nav.contact": { en: "Contact", fr: "Contact" },
  "nav.resume": { en: "Resume", fr: "CV" },
  "nav.menu": { en: "Open menu", fr: "Ouvrir le menu" },
  "nav.close": { en: "Close menu", fr: "Fermer le menu" },

  /* ---------------- intro ---------------- */
  "intro.scroll": { en: "Scroll to enter", fr: "Faites défiler pour entrer" },

  /* ---------------- hero ---------------- */
  "hero.kicker": {
    en: "CS Student, Builder & Founder",
    fr: "Étudiant en informatique, builder et fondateur",
  },
  "hero.h1a": { en: "Ideas that feel", fr: "Des idées qui semblent" },
  "hero.h1aEm": { en: "simple.", fr: "simples." },
  "hero.h1b": { en: "Execution that", fr: "Une exécution qui ne l’" },
  "hero.h1bEm": { en: "isn’t.", fr: "est pas." },
  "hero.sub": {
    en: "I build things end to end, hardware, web apps, pitch decks, whatever the problem needs. I'd rather ship something than just talk about it.",
    fr: "Je construis les choses de bout en bout, matériel, applications web, présentations, tout ce que le problème demande. Je préfère livrer quelque chose que d'en parler.",
  },
  "hero.cta1": { en: "View My Work", fr: "Voir mes projets" },
  "hero.cta2": { en: "See How I Work", fr: "Ma façon de travailler" },
  "hero.scroll": { en: "Scroll to Explore", fr: "Faites défiler" },
  "stat.projects": { en: "Projects Built", fr: "Projets réalisés" },
  "stat.years": { en: "Leadership Roles", fr: "Rôles de leadership" },
  "stat.countries": { en: "Startups Co-Founded", fr: "Startups co-fondées" },
  "stat.satisfaction": { en: "Flagship Events Hosted", fr: "Événements phares organisés" },

  /* ---------------- about ---------------- */
  "about.eyebrow": { en: "About", fr: "À propos" },
  "about.h2a": { en: "Code is how I think.", fr: "Le code, c’est ma façon de penser." },
  "about.h2b": { en: "Community is how I", fr: "La communauté, ma façon de la" },
  "about.h2Em": { en: "scale", fr: "développer" },
  "about.h2c": { en: " it.", fr: "." },
  "about.m1": {
    en: "Year, B.Tech Computer Science Engineering, MUIT Noida",
    fr: "année de B.Tech en informatique, MUIT Noida",
  },
  "about.m2": {
    en: "Products shipped, from hardware to web apps",
    fr: "Projets livrés, du matériel aux applications web",
  },
  "about.m3": {
    en: "Average order value target, Fable & Co",
    fr: "Valeur moyenne visée par commande, Fable & Co",
  },
  "about.m4": {
    en: "Building VitalGuard for Smart India Hackathon",
    fr: "VitalGuard en préparation pour le Smart India Hackathon",
  },
  "about.edu": {
    en: "B.Tech Computer Science Engineering · Maharishi University of Information Technology (MUIT), Noida · 2025–2029 · AWS Student Builder Group Captain · Google Student Ambassador",
    fr: "B.Tech en informatique · Maharishi University of Information Technology (MUIT), Noida · 2025–2029 · Capitaine, AWS Student Builder Group · Ambassadeur étudiant Google",
  },
  "about.cta": { en: "Explore My Work", fr: "Découvrir mes projets" },

  /* ---------------- journey ----------------
     Chapter copy lives in content/journey.ts; only the chrome is here. */
  "journey.eyebrow": { en: "My Journey", fr: "Mon parcours" },
  "journey.enter": { en: "Scroll to travel", fr: "Faites défiler pour avancer" },
  "journey.chapter": { en: "Chapter", fr: "Chapitre" },
  "journey.lede": {
    en: "A few chapters from a hostel room at MUIT to running the AWS Student Builder Group stage.",
    fr: "Quelques chapitres, d’une chambre d’internat à MUIT jusqu’à la scène de l’AWS Student Builder Group.",
  },

  /* ---------------- design stack ---------------- */
  "stack.eyebrow": { en: "Toolkit", fr: "Outils" },
  "stack.h2": { en: "My", fr: "Ma boîte à" },
  "stack.h2Em": { en: "Stack.", fr: "outils." },
  "stack.lede": {
    en: "The tools I actually use, from a breadboard circuit to a pitch deck.",
    fr: "Les outils que j’utilise vraiment, d’un circuit sur breadboard à une présentation.",
  },
  "stack.count": { en: "tools", fr: "outils" },
  "stack.disciplines": { en: "disciplines", fr: "disciplines" },

  /* ---------------- work ---------------- */
  "work.eyebrow": { en: "Featured Work", fr: "Projets sélectionnés" },
  "work.h2a": { en: "Selected projects,", fr: "Des projets choisis," },
  "work.h2b": { en: "designed to", fr: "conçus pour être" },
  "work.h2Em": { en: "ship.", fr: "livrés." },
  "work.lede": {
    en: "Hardware, web apps, pitch decks, campus events. Different problems, but I always end up shipping something.",
    fr: "Matériel, applications web, présentations, événements de campus. Des problèmes différents, mais je finis toujours par livrer quelque chose.",
  },
  "work.open": { en: "Open case study", fr: "Voir l’étude de cas" },
  "work.hint": { en: "SCROLL TO BROWSE", fr: "FAITES DÉFILER" },

  /* ---------------- experience ---------------- */
  "exp.eyebrow": { en: "Experience", fr: "Expérience" },
  "exp.h2": { en: "Where I built my", fr: "Là où j’ai forgé mon" },
  "exp.h2Em": { en: "judgment.", fr: "jugement." },
  "exp.worked": { en: "What I worked on", fr: "Ce sur quoi j’ai travaillé" },
  "exp.impact": { en: "Impact", fr: "Impact" },
  "exp.tools": { en: "Tools & skills", fr: "Outils & compétences" },
  "exp.hint": { en: "SCROLL · CLICK TO JUMP", fr: "DÉFILER · CLIQUER POUR NAVIGUER" },
  "type.Internship": { en: "Internship", fr: "Stage" },
  "type.Full-time": { en: "Full-time", fr: "Temps plein" },
  "type.Hackathon": { en: "Hackathon", fr: "Hackathon" },
  "type.Freelance": { en: "Freelance", fr: "Freelance" },
  "type.Leadership": { en: "Leadership", fr: "Leadership" },
  "type.Founder": { en: "Founder", fr: "Fondateur" },

  /* ---------------- credentials ----------------
     Note: this DICT previously carried cert.introLabel / introTitle1-2 /
     introBody / introNote / brandRole for an "introduction" and "brand
     wordmark" panel type. Certifications.tsx's own header comment confirms
     those panel kinds were already removed from the component ("the
     introduction and wordmark slides were removed, since the section
     header states both") and `Panel` only ever carries `kind: "cert"` now
     — so those six keys were dead strings with no call site. Dropped
     rather than carried forward with stale copy. */
  "cert.eyebrow": { en: "Recognition", fr: "Programmes & reconnaissance" },
  "cert.h2": { en: "Recognition", fr: "Reconnaissance" },
  "cert.lede": {
    en: "Programs, leadership roles and hackathon recognitions from my time at MUIT so far.",
    fr: "Programmes, rôles de leadership et reconnaissances de hackathons depuis mon arrivée à MUIT.",
  },
  "cert.certified": { en: "Recognized", fr: "Reconnu" },
  "cert.issuerTBC": { en: "Issuer to confirm", fr: "Organisme à confirmer" },
  "cert.certification": { en: "Credential", fr: "Justificatif" },
  "cert.verified": { en: "✓ Verified", fr: "✓ Vérifié" },
  "cert.onRequest": { en: "Credential on request", fr: "Justificatif sur demande" },
  "cert.issuedBy": { en: "Issued by", fr: "Délivré par" },
  "cert.year": { en: "Year", fr: "Année" },
  "cert.id": { en: "Credential ID", fr: "N° de justificatif" },
  "cert.tbc": { en: "To confirm", fr: "À confirmer" },
  "cert.skills": { en: "Skills", fr: "Compétences" },
  "cert.verify": { en: "Verify credential ↗", fr: "Vérifier le justificatif ↗" },
  "cert.foot": { en: "Recognition", fr: "Reconnaissance" },

  /* ---------------- connect ---------------- */
  "connect.eyebrow": { en: "Let’s Connect", fr: "Restons en contact" },
  "connect.h2a": { en: "Let’s create what’s", fr: "Créons ce qui" },
  "connect.h2Em": { en: "next.", fr: "vient." },
  "connect.lede": {
    en: "I’m open to internships, hackathon teams and good collaborations. If you’re building something real, I’d like to hear about it.",
    fr: "Je suis ouvert aux stages, aux équipes de hackathon et aux bonnes collaborations. Si vous construisez quelque chose de réel, j’aimerais en entendre parler.",
  },
  "connect.cta": { en: "Start a Conversation", fr: "Démarrer la conversation" },
  "connect.credit": { en: "Designed & Developed by", fr: "Conçu & développé par" },
  "connect.top": { en: "Back to top ↑", fr: "Haut de page ↑" },

  /* ---------------- case study (/work/[slug]) ---------------- */
  "case.back": { en: "← Back to work", fr: "← Retour aux projets" },
  "case.kicker": { en: "Case Study", fr: "Étude de cas" },
  "case.role": { en: "Role", fr: "Rôle" },
  "case.timeline": { en: "Timeline", fr: "Période" },
  "case.focus": { en: "Focus", fr: "Focus" },
  "case.site": { en: "Live product", fr: "Produit en ligne" },
  "case.repo": { en: "Source", fr: "Code source" },
  "case.cover": { en: "COVER", fr: "VISUEL" },
  "case.context": { en: "Context", fr: "Contexte" },
  "case.problem": { en: "The Problem", fr: "Le problème" },
  "case.process": { en: "Process", fr: "Démarche" },
  "case.decisions": { en: "Design Decisions", fr: "Décisions de design" },
  "case.outcome": { en: "Outcome", fr: "Résultats" },
  "case.reflection": { en: "Reflection", fr: "Ce que j’en retire" },
  "case.all": { en: "← All projects", fr: "← Tous les projets" },
  "case.next": { en: "Next project", fr: "Projet suivant" },

  /* ---------------- lab (/tunnel) ---------------- */
  "lab.back": { en: "← PORTFOLIO", fr: "← PORTFOLIO" },
  "lab.hint": {
    en: "LAB · TUNNEL TYPE — SCROLL TO TRAVEL · MOVE THE MOUSE",
    fr: "LAB · TUNNEL TYPE — FAITES DÉFILER POUR AVANCER · BOUGEZ LA SOURIS",
  },

  /* ---------------- 404 ---------------- */
  "nf.label": { en: "404 — NOT FOUND", fr: "404 — PAGE INTROUVABLE" },
  "nf.h1": { en: "This page went", fr: "Cette page a quitté" },
  "nf.h1Em": { en: "off the grid.", fr: "les radars." },
  "nf.cta": { en: "Back to the portfolio →", fr: "Retour au portfolio →" },
};

type Ctx = { lang: Lang; setLang: (l: Lang) => void; t: (k: string) => string };

const LanguageContext = createContext<Ctx>({
  lang: "en",
  setLang: () => {},
  t: (k) => DICT[k]?.en ?? k,
});

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("en");

  useEffect(() => {
    const saved = window.localStorage.getItem("lang") as Lang | null;
    if (saved === "en" || saved === "fr") {
      setLangState(saved);
      document.documentElement.lang = saved;
    }
  }, []);

  const setLang = (l: Lang) => {
    setLangState(l);
    try {
      window.localStorage.setItem("lang", l);
    } catch {
      /* private mode — the choice simply won't persist */
    }
    document.documentElement.lang = l;
  };

  const t = (k: string) => DICT[k]?.[lang] ?? DICT[k]?.en ?? k;

  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export const useLang = () => useContext(LanguageContext);

/** Pick a translated field off a content record: `L(lang, item, "summary")`
 *  returns `item.fr.summary` when available, else the English original. */
export function L<T extends { fr?: Record<string, unknown> }>(
  lang: Lang,
  item: T,
  field: keyof T & string
): string {
  if (lang === "fr" && item.fr && typeof item.fr[field] === "string") {
    return item.fr[field] as string;
  }
  return item[field] as unknown as string;
}
