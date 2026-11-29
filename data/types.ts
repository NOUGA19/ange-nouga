export type Lang = "fr" | "en";

export type Localized<T> = { fr: T; en: T };

export type Category = "fullstack" | "ai" | "mobile";
export type FilterKey = "all" | Category;

/** Une "voie" du schéma d'architecture : une suite d'étapes reliées par des flèches. */
export interface FlowLane {
  label: Localized<string>;
  steps: Localized<string[]>;
}

export interface ProjectLink {
  label: Localized<string>;
  href: string;
}

/** Vidéo de démonstration : soit un fichier dans /public, soit une vidéo YouTube. */
export interface ProjectVideo {
  /** Chemin d'un fichier dans /public, ex. "/videos/dgi-chatbot.mp4" */
  src?: string;
  /** Image affichée avant la lecture, ex. "/videos/dgi-chatbot.jpg" (optionnelle) */
  poster?: string;
  /** Identifiant d'une vidéo YouTube (la partie après "v="), à utiliser à la place de src */
  youtubeId?: string;
  caption: Localized<string>;
}

export interface Project {
  id: string;
  category: Category;
  featured?: boolean;
  title: Localized<string>;
  tagline: Localized<string>;
  summary: Localized<string>;
  stack: string[];
  lanes: FlowLane[];
  links: ProjectLink[];
  video?: ProjectVideo;
  /** Étape 1 — Contexte & Problème */
  context: Localized<string[]>;
  /** Étape 2 — Analyse & Architecture */
  analysis: Localized<string[]>;
  /** Étape 3 — Implémentation & Stack */
  implementation: Localized<string[]>;
  /** Étape 4 — Résultats & Livrables */
  results: Localized<string[]>;
}

export type SkillLevel = "practiced" | "basics";
export type SkillIcon = "server" | "layout" | "database" | "terminal";

export interface SkillGroup {
  id: string;
  icon: SkillIcon;
  title: Localized<string>;
  note: Localized<string>;
  items: { name: string; level: SkillLevel }[];
}

export interface TimelineEntry {
  id: string;
  kind: "experience" | "education";
  period: Localized<string>;
  title: Localized<string>;
  org: string;
  place?: Localized<string>;
  bullets?: Localized<string[]>;
  current?: boolean;
}

export interface CommunityEntry {
  id: string;
  period: Localized<string>;
  title: Localized<string>;
  org: string;
  bullets: Localized<string[]>;
}

export interface UiStrings {
  skipToContent: string;
  nav: {
    about: string;
    projects: string;
    skills: string;
    journey: string;
    contact: string;
  };
  controls: {
    language: string;
    themeToLight: string;
    themeToDark: string;
    openMenu: string;
    closeMenu: string;
  };
  hero: {
    badge: string;
    greeting: string;
    tagline: string;
    ctaProjects: string;
    ctaContact: string;
    ctaCv: string;
  };
  about: {
    eyebrow: string;
    title: string;
    bio: string[];
    location: string;
    availability: string;
    languages: string;
    education: string;
    focus: string;
  };
  projects: {
    eyebrow: string;
    title: string;
    subtitle: string;
    filters: Record<FilterKey, string>;
    viewCase: string;
  };
  caseStudy: {
    steps: [string, string, string, string];
    step: string;
    architecture: string;
    stack: string;
    links: string;
    demo: string;
    prev: string;
    next: string;
    close: string;
    noLinks: string;
  };
  skills: {
    eyebrow: string;
    title: string;
    subtitle: string;
    practiced: string;
    basics: string;
  };
  journey: {
    eyebrow: string;
    title: string;
    tabPath: string;
    tabCommunity: string;
    experience: string;
    education: string;
    community: string;
    present: string;
  };
  contact: {
    eyebrow: string;
    title: string;
    subtitle: string;
    direct: string;
    copy: string;
    copied: string;
    whatsapp: string;
    formTitle: string;
    name: string;
    email: string;
    message: string;
    send: string;
    sentNote: string;
    errRequired: string;
    errEmail: string;
    subjectPrefix: string;
  };
  footer: {
    rights: string;
    builtWith: string;
    backToTop: string;
  };
}
