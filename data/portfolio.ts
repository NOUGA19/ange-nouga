import type {
  CommunityEntry,
  Localized,
  Project,
  SkillGroup,
  TimelineEntry,
  UiStrings,
} from "./types";

/* -------------------------------------------------------------------------- */
/*  Identité & coordonnées                                                    */
/* -------------------------------------------------------------------------- */

const site = {
  /** URL de production. Remplace-la par ton URL Vercel réelle après le déploiement. */
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://vercel.app",
};

const identity = {
  fullName: "Ange Merveille Nouga Mfangnia",
  shortName: "Ange Nouga",
  logo: "AMNM",
  title: {
    fr: "Élève-Ingénieure en 5e année Génie Logiciel | Développeuse Full-Stack Web & Mobile | IA & RAG",
    en: "5th-Year Software Engineering Student | Full-Stack Web & Mobile Developer | AI & RAG",
  } satisfies Localized<string>,
  location: {
    fr: "Maroua, Cameroun (Résidence à Yaoundé)",
    en: "Maroua, Cameroon (Based in Yaoundé)",
  } satisfies Localized<string>,
  availability: {
    fr: "Yaoundé, Maroua ou Remote",
    en: "Yaoundé, Maroua or Remote",
  } satisfies Localized<string>,
  phone: "+237 6 99 50 82 86",
  /** Format international sans "+" ni espaces, requis par wa.me */
  whatsappNumber: "237699508286",
  email: "angemfangnia@gmail.com",
  links: {
    linkedin: "https://www.linkedin.com/in/ange-nouga-mfangnia/",
    github: "https://github.com/MFANGNIA",
    gitlab: "https://gitlab.com/mfangnia",
    portfolio: site.url,
  },
  /** Place ton CV dans /public sous ce nom pour activer le bouton de téléchargement. */
  cvPath: "/cv-ange-mfangnia.pdf",
};

/* -------------------------------------------------------------------------- */
/*  Hero : carte de profil décorative                                         */
/* -------------------------------------------------------------------------- */

const heroCard: { key: string; value: Localized<string> }[] = [
  {
    key: "school",
    value: {
      fr: "ENSPM · Génie Logiciel (5e année)",
      en: "ENSPM · Software Engineering (5th year)",
    },
  },
  {
    key: "focus",
    value: { fr: "Full-Stack · Mobile · IA & RAG", en: "Full-Stack · Mobile · AI & RAG" },
  },
  {
    key: "based_in",
    value: { fr: "Maroua · Yaoundé · Remote", en: "Maroua · Yaoundé · Remote" },
  },
  {
    key: "available_from",
    value: { fr: "2027-01-01", en: "2027-01-01" },
  },
  {
    key: "looking_for",
    value: { fr: "stage PFE · 6 mois", en: "final-year internship · 6 months" },
  },
];

/* -------------------------------------------------------------------------- */
/*  Projets / études de cas                                                   */
/* -------------------------------------------------------------------------- */

const projects: Project[] = [
  {
    id: "dgi-chatbot",
    category: "ai",
    featured: true,
    title: {
      fr: "Chatbot Fiscal Interne (DGI)",
      en: "Internal Tax Chatbot (DGI)",
    },
    tagline: {
      fr: "Assistant RAG pour interroger la réglementation fiscale camerounaise",
      en: "RAG assistant to query Cameroonian tax regulation",
    },
    summary: {
      fr: "Indexation de documents réglementaires, recherche sémantique vectorielle et génération de réponses sourcées pour réduire le temps de recherche des agents.",
      en: "Regulatory document indexing, vector semantic search and generation of sourced answers to reduce the time agents spend searching.",
    },
    stack: ["Python", "FastAPI", "Qdrant", "Ollama", "RAG", "Linux"],
    lanes: [
      {
        label: { fr: "Indexation", en: "Indexing" },
        steps: {
          fr: ["Documents réglementaires", "Découpage structuré", "Embeddings", "Qdrant"],
          en: ["Regulatory documents", "Structured chunking", "Embeddings", "Qdrant"],
        },
      },
      {
        label: { fr: "Requête", en: "Query" },
        steps: {
          fr: [
            "Question de l'agent",
            "Analyse de la requête",
            "Recherche vectorielle",
            "LLM local (Ollama)",
            "Réponse sourcée",
          ],
          en: [
            "Agent question",
            "Query analysis",
            "Vector search",
            "Local LLM (Ollama)",
            "Sourced answer",
          ],
        },
      },
    ],
    links: [],
    video: {
      youtubeId: "ZecK_kTVGGE",
      caption: {
        fr: "Démonstration : le chatbot interrogeant la doctrine fiscale, avec réponses sourcées.",
        en: "Demo: the chatbot querying the tax doctrine, with sourced answers.",
      },
    },
    context: {
      fr: [
        "Les agents de la Direction Générale des Impôts doivent retrouver des dispositions précises dans une réglementation fiscale volumineuse. La recherche manuelle prend du temps.",
        "Objectif : un assistant interne, utilisable par du personnel non technique, qui répond en s'appuyant sur les textes et cite ses sources.",
      ],
      en: [
        "Agents at the Cameroonian tax authority (DGI) need to find precise provisions in a large body of tax regulation. Manual searching is time-consuming.",
        "Goal: an internal assistant, usable by non-technical staff, that answers from the actual texts and cites its sources.",
      ],
    },
    analysis: {
      fr: [
        "Architecture RAG : indexation des documents, recherche sémantique, puis génération contrainte par les passages retrouvés plutôt que par la seule connaissance du modèle.",
        "Backend en architecture hexagonale : le moteur de génération (Ollama, ou Groq) est isolé derrière une interface commune, ce qui le rend interchangeable.",
        "Contrainte matérielle assumée : exécution sur CPU uniquement. Elle a orienté les choix vers une logique déterministe d'abord, et un appel au LLM seulement quand il apporte un gain mesurable.",
      ],
      en: [
        "RAG architecture: documents are indexed, retrieved semantically, and the answer is generated from the retrieved passages rather than from the model's own knowledge alone.",
        "Hexagonal backend architecture: the generation engine (Ollama, or Groq) sits behind a common interface, so it is interchangeable.",
        "Hardware constraint accepted: CPU-only execution. It pushed the design towards deterministic logic first, calling the LLM only when it brings a measurable gain.",
      ],
    },
    implementation: {
      fr: [
        "API REST en Python (FastAPI) sous Linux, base vectorielle Qdrant, LLM exécuté localement avec Ollama.",
        "Découpage structuré de la doctrine fiscale (536 pages) en 659 segments portant leurs titres comme métadonnées, puis indexation dans Qdrant.",
        "Pipeline de compréhension de la requête hybride (règles déterministes, escalade vers le LLM au-delà d'un seuil) et détection d'ambiguïté calibrée sur 221 cas annotés (F1 = 0,857) pour poser une question de clarification.",
        "Streaming SSE avec un événement de statut pour masquer la latence avant la première réponse ; références juridiques affichées dans l'interface.",
      ],
      en: [
        "REST API in Python (FastAPI) on Linux, Qdrant vector database, LLM run locally with Ollama.",
        "Structure-aware chunking of the tax doctrine (536 pages) into 659 chunks carrying their titles as metadata, then indexing into Qdrant.",
        "Hybrid query-understanding pipeline (deterministic rules, escalation to the LLM above a threshold) and ambiguity detection calibrated on 221 labelled cases (F1 = 0.857) to ask a clarifying question.",
        "SSE streaming with a status event to mask latency before the first answer; legal references displayed in the interface.",
      ],
    },
    results: {
      fr: [
        "Chatbot fiscal interne permettant au personnel d'interroger la réglementation fiscale camerounaise.",
        "Réponses sourcées, avec références juridiques visibles pour vérification par l'agent.",
        "Documentation technique rédigée et accompagnement d'utilisateurs non techniques.",
      ],
      en: [
        "Internal tax chatbot letting staff query Cameroonian tax regulation.",
        "Sourced answers, with legal references visible so the agent can verify them.",
        "Technical documentation written and non-technical users supported.",
      ],
    },
  },
  {
    id: "alumni-enspm",
    category: "fullstack",
    title: {
      fr: "Plateforme d'Information Alumni ENSPM",
      en: "ENSPM Alumni Information Platform",
    },
    tagline: {
      fr: "Backend Laravel co-développé en équipe",
      en: "Laravel backend co-developed in a team",
    },
    summary: {
      fr: "Co-développement en équipe des modules backend : gestion des profils, annuaire des anciens élèves, publication et validation d'offres d'opportunités.",
      en: "Team co-development of the backend modules: profile management, alumni directory, publication and validation of opportunity offers.",
    },
    stack: ["PHP", "Laravel 12", "MySQL", "GitLab"],
    lanes: [
      {
        label: { fr: "Backend", en: "Backend" },
        steps: {
          fr: ["Client", "Routes & contrôleurs", "Modèles Eloquent", "MySQL"],
          en: ["Client", "Routes & controllers", "Eloquent models", "MySQL"],
        },
      },
    ],
    links: [
      {
        label: { fr: "Voir la plateforme Alumni", en: "Visit the Alumni platform" },
        href: "https://alumni.enspm.net/",
      },
    ],
    context: {
      fr: [
        "L'ENSPM a besoin d'une plateforme d'information pour ses anciens élèves : profils, annuaire et opportunités.",
        "Projet académique réalisé en équipe, sous la responsabilité d'un responsable de projet.",
      ],
      en: [
        "ENSPM needs an information platform for its alumni: profiles, directory and opportunities.",
        "Academic project carried out as a team, under a project lead.",
      ],
    },
    analysis: {
      fr: [
        "Architecture MVC avec Laravel 12 et découpage du backend en modules fonctionnels : profils, annuaire, offres d'opportunités, organisations.",
        "Organisation du travail collectif : une branche par fonctionnalité, intégrée par merge request sur GitLab.",
      ],
      en: [
        "MVC architecture with Laravel 12 and the backend split into functional modules: profiles, directory, opportunity offers, organisations.",
        "Team workflow: one branch per feature, integrated through merge requests on GitLab.",
      ],
    },
    implementation: {
      fr: [
        "Gestion des profils et annuaire des anciens élèves.",
        "Offres d'opportunités avec gestion des brouillons, publication et validation.",
        "Module d'organisations et système de « likes » polymorphe.",
        "Stack : PHP (Laravel 12), MySQL, GitLab.",
      ],
      en: [
        "Profile management and alumni directory.",
        "Opportunity offers with draft management, publication and validation.",
        "Organisations module and a polymorphic \"likes\" system.",
        "Stack: PHP (Laravel 12), MySQL, GitLab.",
      ],
    },
    results: {
      fr: [
        "Modules backend (profils, annuaire, offres) développés en équipe et intégrés par merge requests.",
        "Pratique du travail collaboratif en équipe sur Git : branches, revues, intégration.",
      ],
      en: [
        "Backend modules (profiles, directory, offers) developed as a team and integrated via merge requests.",
        "Hands-on experience with collaborative Git workflow: branches, reviews, integration.",
      ],
    },
  },
  {
    id: "time-table",
    category: "fullstack",
    title: {
      fr: "Système de Gestion d'Emplois du Temps",
      en: "Timetable Management System",
    },
    tagline: { fr: "TIME_TABLE · Django & PDF", en: "TIME_TABLE · Django & PDF" },
    summary: {
      fr: "Centralisation des données académiques (cours, salles, enseignants, créneaux) et génération automatisée de plannings officiels au format PDF.",
      en: "Centralisation of academic data (courses, rooms, teachers, time slots) and automated generation of official timetables as PDF.",
    },
    stack: ["Python", "Django", "WeasyPrint", "SQLite / PostgreSQL"],
    lanes: [
      {
        label: { fr: "Génération", en: "Generation" },
        steps: {
          fr: ["Données académiques", "Modèles Django", "Gabarit HTML", "WeasyPrint", "Planning PDF"],
          en: ["Academic data", "Django models", "HTML template", "WeasyPrint", "PDF timetable"],
        },
      },
    ],
    links: [
      {
        label: { fr: "Code source (GitHub)", en: "Source code (GitHub)" },
        href: "https://github.com/TIME_TABLE",
      },
    ],
    context: {
      fr: [
        "Un emploi du temps repose sur plusieurs ensembles de données liés : cours, salles, enseignants, créneaux.",
        "Objectif : les centraliser au même endroit pour produire des plannings officiels de façon automatique.",
      ],
      en: [
        "A timetable relies on several linked sets of data: courses, rooms, teachers, time slots.",
        "Goal: centralise them in one place to produce official timetables automatically.",
      ],
    },
    analysis: {
      fr: [
        "Modélisation relationnelle des entités académiques (cours, salles, enseignants, créneaux) avec l'ORM de Django.",
        "Séparation entre les données (modèles) et leur présentation : le planning est rendu à partir d'un gabarit HTML puis converti en PDF.",
      ],
      en: [
        "Relational modelling of academic entities (courses, rooms, teachers, time slots) with Django's ORM.",
        "Separation of data (models) from presentation: the timetable is rendered from an HTML template, then converted to PDF.",
      ],
    },
    implementation: {
      fr: [
        "Application web Django avec base SQLite ou PostgreSQL.",
        "Génération de PDF avec WeasyPrint à partir de gabarits HTML/CSS.",
      ],
      en: [
        "Django web application with an SQLite or PostgreSQL database.",
        "PDF generation with WeasyPrint from HTML/CSS templates.",
      ],
    },
    results: {
      fr: [
        "Données académiques centralisées dans une seule application.",
        "Plannings officiels générés automatiquement au format PDF.",
      ],
      en: [
        "Academic data centralised in a single application.",
        "Official timetables generated automatically as PDF.",
      ],
    },
  },
  {
    id: "portals",
    category: "fullstack",
    title: {
      fr: "Portails Web SAARE TECH & SAN NO'O",
      en: "SAARE TECH & SAN NO'O Web Portals",
    },
    tagline: {
      fr: "Sites vitrines bilingues pour deux clients",
      en: "Bilingual showcase websites for two clients",
    },
    summary: {
      fr: "Interfaces web responsives et bilingues (FR/EN), formulaires de collecte de données connectés à Supabase et déploiement continu.",
      en: "Responsive bilingual (FR/EN) web interfaces, data-collection forms connected to Supabase and continuous deployment.",
    },
    stack: ["Next.js", "Supabase", "Vercel", "Netlify"],
    lanes: [
      {
        label: { fr: "Application", en: "Application" },
        steps: {
          fr: ["Visiteur", "Next.js (FR / EN)", "Formulaire", "Supabase"],
          en: ["Visitor", "Next.js (FR / EN)", "Form", "Supabase"],
        },
      },
      {
        label: { fr: "Déploiement", en: "Deployment" },
        steps: {
          fr: ["Push Git", "Build automatique", "Vercel / Netlify"],
          en: ["Git push", "Automatic build", "Vercel / Netlify"],
        },
      },
    ],
    links: [
      {
        label: { fr: "Voir le site SAARE TECH", en: "Visit the SAARE TECH site" },
        href: "https://www.saaretech.com/",
      },
      {
        label: { fr: "Voir le site SAN NO'O", en: "Visit the SAN NO'O site" },
        href: "https://www.sannoo.org",
      },
    ],
    context: {
      fr: [
        "SAN NO'O (transport, logistique, BTP et services industriels au Cameroun) avait besoin d'un site vitrine professionnel en production.",
        "SAARE TECH conçoit des solutions technologiques innovantes pour les entreprises et les particuliers, et propose des formations en informatique et en technologie. Son site devait être accessible en français et en anglais.",
      ],
      en: [
        "SAN NO'O (transport, logistics, construction and industrial services in Cameroon) needed a professional showcase website in production.",
        "SAARE TECH designs innovative technology solutions for businesses and individuals, and offers IT and technology training. Its website needed to be available in both French and English.",
      ],
    },
    analysis: {
      fr: [
        "Choix de Next.js pour des pages rapides, un rendu soigné sur mobile et un déploiement simple.",
        "Bilinguisme (FR/EN) pensé dès la structure : textes séparés de l'interface.",
        "Déploiement continu : chaque push sur le dépôt déclenche un build et une mise en ligne.",
      ],
      en: [
        "Next.js chosen for fast pages, polished mobile rendering and simple deployment.",
        "Bilingual support (FR/EN) built into the structure: content separated from the interface.",
        "Continuous deployment: every push to the repository triggers a build and a release.",
      ],
    },
    implementation: {
      fr: [
        "SAN NO'O : conception et développement du site vitrine Next.js, déployé sur Vercel avec un nom de domaine dédié. C'est mon premier site vitrine mis en production.",
        "SAARE TECH : internationalisation du site (français / anglais).",
        "Formulaires de collecte de données connectés à Supabase ; interfaces responsives.",
      ],
      en: [
        "SAN NO'O: design and development of the Next.js showcase site, deployed on Vercel with a dedicated domain name. It is my first showcase site put into production.",
        "SAARE TECH: internationalisation of the site (French / English).",
        "Data-collection forms connected to Supabase; responsive interfaces.",
      ],
    },
    results: {
      fr: [
        "Site SAN NO'O en ligne, avec déploiement automatique à chaque mise à jour du code.",
        "Site SAARE TECH disponible en deux langues.",
      ],
      en: [
        "SAN NO'O site live, with automatic deployment on every code update.",
        "SAARE TECH site available in two languages.",
      ],
    },
  },
  {
    id: "notes-app",
    category: "mobile",
    title: { fr: "Application Mobile NotesApp", en: "NotesApp Mobile Application" },
    tagline: {
      fr: "Android natif · Kotlin & Jetpack Compose",
      en: "Native Android · Kotlin & Jetpack Compose",
    },
    summary: {
      fr: "Application Android native moderne de gestion de notes personnelles, avec persistance locale et interface réactive.",
      en: "Modern native Android app for personal notes, with local persistence and a reactive interface.",
    },
    stack: ["Kotlin", "Jetpack Compose", "Room", "Material 3"],
    lanes: [
      {
        label: { fr: "Application", en: "Application" },
        steps: {
          fr: ["Jetpack Compose", "État de l'interface", "Room", "Stockage local"],
          en: ["Jetpack Compose", "UI state", "Room", "Local storage"],
        },
      },
    ],
    links: [],
    context: {
      fr: [
        "Besoin : prendre et retrouver des notes personnelles sur Android, sans dépendre d'une connexion.",
      ],
      en: [
        "Need: take and find personal notes on Android, without depending on a connection.",
      ],
    },
    analysis: {
      fr: [
        "Application native Android pour profiter pleinement de la plateforme.",
        "Interface déclarative avec Jetpack Compose, et persistance locale avec Room.",
      ],
      en: [
        "Native Android application to make full use of the platform.",
        "Declarative UI with Jetpack Compose, and local persistence with Room.",
      ],
    },
    implementation: {
      fr: [
        "Kotlin et Jetpack Compose pour une interface réactive.",
        "Room Database pour enregistrer les notes sur l'appareil.",
        "Material 3 pour le design et les composants.",
      ],
      en: [
        "Kotlin and Jetpack Compose for a reactive interface.",
        "Room Database to store notes on the device.",
        "Material 3 for design and components.",
      ],
    },
    results: {
      fr: ["Application Android native de gestion de notes, avec persistance locale et interface réactive."],
      en: ["Native Android notes application, with local persistence and a reactive interface."],
    },
  },
];

/* -------------------------------------------------------------------------- */
/*  Compétences                                                               */
/* -------------------------------------------------------------------------- */

const skills: SkillGroup[] = [
  {
    id: "backend",
    icon: "server",
    title: { fr: "Backend & APIs", en: "Backend & APIs" },
    note: {
      fr: "Pratiqué en stage (FastAPI) et dans des projets académiques (Laravel, Django).",
      en: "Used during my internship (FastAPI) and in academic projects (Laravel, Django).",
    },
    items: [
      { name: "PHP · Laravel 12", level: "practiced" },
      { name: "Python · FastAPI", level: "practiced" },
      { name: "Python · Django", level: "practiced" },
      { name: "Architecture MVC", level: "practiced" },
      { name: "UML", level: "practiced" },
      { name: "REST APIs", level: "practiced" },
    ],
  },
  {
    id: "frontend",
    icon: "layout",
    title: { fr: "Frontend & Mobile", en: "Frontend & Mobile" },
    note: {
      fr: "Next.js sur des sites clients ; Kotlin et Jetpack Compose sur l'application NotesApp.",
      en: "Next.js on client websites; Kotlin and Jetpack Compose on the NotesApp application.",
    },
    items: [
      { name: "JavaScript / TypeScript", level: "practiced" },
      { name: "Next.js · React", level: "practiced" },
      { name: "Tailwind CSS", level: "practiced" },
      { name: "HTML5 / CSS3", level: "practiced" },
      { name: "Kotlin · Jetpack Compose", level: "practiced" },
    ],
  },
  {
    id: "data-ai",
    icon: "database",
    title: { fr: "Bases de Données & IA", en: "Databases & AI" },
    note: {
      fr: "RAG, Qdrant et Ollama mis en œuvre pendant le stage à la DGI.",
      en: "RAG, Qdrant and Ollama implemented during my DGI internship.",
    },
    items: [
      { name: "SQL", level: "practiced" },
      { name: "MySQL", level: "practiced" },
      { name: "PostgreSQL", level: "practiced" },
      { name: "Supabase", level: "practiced" },
      { name: "Qdrant", level: "practiced" },
      { name: "Architectures RAG", level: "practiced" },
      { name: "Ollama", level: "practiced" },
    ],
  },
  {
    id: "systems",
    icon: "terminal",
    title: { fr: "Systèmes, Réseaux & DevOps", en: "Systems, Networks & DevOps" },
    note: {
      fr: "Linux utilisé pour le backend du stage ; réseaux : bases LAN/IP en simulation.",
      en: "Linux used for the internship backend; networking: LAN/IP basics in simulation.",
    },
    items: [
      { name: "Linux", level: "practiced" },
      { name: "Windows", level: "practiced" },
      { name: "Git · GitHub · GitLab", level: "practiced" },
      { name: "Vercel · Netlify", level: "practiced" },
      { name: "LAN / IP · Cisco Packet Tracer", level: "basics" },
    ],
  },
];

/* -------------------------------------------------------------------------- */
/*  Parcours : expériences & formation (ordre antéchronologique)              */
/* -------------------------------------------------------------------------- */

const timeline: TimelineEntry[] = [
  {
    id: "dgi",
    kind: "experience",
    period: { fr: "Juillet 2026 – Août 2026", en: "July 2026 – August 2026" },
    title: {
      fr: "Stagiaire en Génie Logiciel & Intelligence Artificielle",
      en: "Software Engineering & Artificial Intelligence Intern",
    },
    org: "Direction Générale des Impôts (DGI)",
    place: { fr: "Yaoundé, Cameroun", en: "Yaoundé, Cameroon" },
    bullets: {
      fr: [
        "Conception et développement d'un chatbot fiscal interne (architecture RAG) permettant au personnel d'interroger la réglementation fiscale camerounaise.",
        "Développement de l'API backend sous Linux avec Python (FastAPI), Qdrant (base vectorielle) et Ollama (LLM local).",
        "Rédaction de la documentation technique et accompagnement des utilisateurs non techniques.",
      ],
      en: [
        "Design and development of an internal tax chatbot (RAG architecture) letting staff query Cameroonian tax regulation.",
        "Backend API development on Linux with Python (FastAPI), Qdrant (vector database) and Ollama (local LLM).",
        "Technical documentation and support for non-technical users.",
      ],
    },
  },
  {
    id: "enspm",
    kind: "education",
    period: { fr: "Nov. 2024 – Présent", en: "Nov. 2024 – Present" },
    title: {
      fr: "Diplôme d'Ingénieur de Conception en Génie Logiciel (5e année)",
      en: "Software Engineering Design Engineer Degree (5th year)",
    },
    org: "École Nationale Supérieure Polytechnique de Maroua (ENSPM)",
    current: true,
  },
  {
    id: "licence",
    kind: "education",
    period: { fr: "Oct. 2023 – Juillet 2024", en: "Oct. 2023 – July 2024" },
    title: {
      fr: "Licence Technologique en Génie Informatique – Option Conception et Développement des Réseaux et Internet (CDRI)",
      en: "Bachelor of Technology in Computer Engineering – Network and Internet Design and Development (CDRI) track",
    },
    org: "Institut Universitaire de Technologie Fotso Victor (IUT-FV Bandjoun)",
  },
  {
    id: "further-market",
    kind: "experience",
    period: { fr: "Avril 2023 – Juin 2023", en: "April 2023 – June 2023" },
    title: {
      fr: "Stagiaire en Développement Logiciel",
      en: "Software Development Intern",
    },
    org: "Further Market",
    place: { fr: "Bafoussam, Cameroun", en: "Bafoussam, Cameroon" },
    bullets: {
      fr: [
        "Participation à l'analyse des besoins, la conception et le développement d'une application métier de réservation et de gestion hôtelière.",
      ],
      en: [
        "Contributed to requirements analysis, design and development of a business application for hotel booking and management.",
      ],
    },
  },
  {
    id: "dut",
    kind: "education",
    period: { fr: "Sept. 2021 – Juillet 2023", en: "Sept. 2021 – July 2023" },
    title: {
      fr: "Diplôme Universitaire de Technologie (DUT) en Génie Logiciel",
      en: "University Diploma of Technology (DUT) in Software Engineering",
    },
    org: "Institut Universitaire de Technologie Fotso Victor (IUT-FV Bandjoun)",
  },
];

const community: CommunityEntry[] = [
  {
    id: "wtm-gdg",
    period: { fr: "2025 – Présent", en: "2025 – Present" },
    title: { fr: "Contributrice active", en: "Active contributor" },
    org: "Women Techmakers (WTM) Maroua & Google Developer Groups (GDG) Maroua",
    bullets: {
      fr: [
        "Appui à l'organisation d'événements technologiques : Journée Internationale des Droits des Femmes, défis d'innovation.",
        "Gestion des plateformes d'inscription.",
        "Partage de compétences numériques auprès des jeunes et des femmes.",
      ],
      en: [
        "Support in organising tech events: International Women's Day, innovation challenges.",
        "Management of registration platforms.",
        "Sharing digital skills with young people and women.",
      ],
    },
  },
];

/* -------------------------------------------------------------------------- */
/*  Textes de l'interface                                                     */
/* -------------------------------------------------------------------------- */

const fr: UiStrings = {
  skipToContent: "Aller au contenu",
  nav: {
    about: "À propos",
    projects: "Projets",
    skills: "Compétences",
    journey: "Parcours",
    contact: "Contact",
  },
  controls: {
    language: "Langue",
    themeToLight: "Passer en mode clair",
    themeToDark: "Passer en mode sombre",
    openMenu: "Ouvrir le menu",
    closeMenu: "Fermer le menu",
  },
  hero: {
    badge: "Disponible pour un stage PFE (6 mois) dès le 1er janvier 2027",
    greeting: "Bonjour, je suis",
    tagline:
      "Je conçois et développe des applications web, mobiles et des solutions d'IA de type RAG, de l'analyse des besoins jusqu'au déploiement.",
    ctaProjects: "Voir mes projets",
    ctaContact: "Me contacter",
    ctaCv: "Télécharger mon CV",
  },
  about: {
    eyebrow: "À propos",
    title: "Une démarche d'ingénieure, du besoin jusqu'à la mise en ligne",
    bio: [
      "Élève-ingénieure en 5e année de Génie Logiciel à l'ENSPM, je conçois et développe des applications web, des applications mobiles et des solutions d'IA basées sur le RAG.",
      "Mon stage à la DGI m'a permis de concevoir un chatbot fiscal interne et d'accompagner des utilisateurs non techniques. En parallèle de mes études, je réalise des sites web pour des clients et je m'investis dans les communautés WTM et GDG Maroua.",
    ],
    location: "Localisation",
    availability: "Disponibilité",
    languages: "Langues",
    education: "Formation",
    focus: "Domaines",
  },
  projects: {
    eyebrow: "Études de cas",
    title: "Projets & études de cas",
    subtitle:
      "Chaque projet détaille la démarche : contexte, architecture, implémentation et résultats.",
    filters: {
      all: "Tous",
      fullstack: "Web Full-Stack",
      ai: "IA & RAG",
      mobile: "Mobile",
    },
    viewCase: "Voir l'étude de cas",
  },
  caseStudy: {
    steps: [
      "Contexte & Problème",
      "Analyse & Architecture",
      "Implémentation & Stack",
      "Résultats & Livrables",
    ],
    step: "Étape",
    architecture: "Schéma d'architecture",
    stack: "Stack technique",
    links: "Liens",
    demo: "Démonstration",
    prev: "Précédent",
    next: "Suivant",
    close: "Fermer",
    noLinks: "Pas de lien public pour ce projet.",
  },
  skills: {
    eyebrow: "Compétences",
    title: "Compétences techniques",
    subtitle:
      "Pas de pourcentages : chaque compétence indique si je l'ai pratiquée en projet ou si j'en maîtrise les bases.",
    practiced: "Pratiqué en projet",
    basics: "Bases",
  },
  journey: {
    eyebrow: "Parcours",
    title: "Formation, expériences & engagement",
    tabPath: "Expériences & Formation",
    tabCommunity: "Engagement communautaire",
    experience: "Expérience",
    education: "Formation",
    community: "Communauté",
    present: "En cours",
  },
  contact: {
    eyebrow: "Contact",
    title: "Construisons quelque chose de solide",
    subtitle:
      "Stage PFE, mission freelance ou simple échange : écrivez-moi, je serai ravie de vous répondre.",
    direct: "Contact direct",
    copy: "Copier l'adresse e-mail",
    copied: "Copié !",
    whatsapp: "Écrire sur WhatsApp",
    formTitle: "Envoyer un message",
    name: "Nom",
    email: "E-mail",
    message: "Message",
    send: "Envoyer le message",
    sentNote:
      "Votre application de messagerie s'est ouverte avec le message prêt à être envoyé.",
    errRequired: "Ce champ est obligatoire.",
    errEmail: "Adresse e-mail invalide.",
    subjectPrefix: "Contact depuis le portfolio —",
  },
  footer: {
    rights: "Tous droits réservés.",
    builtWith: "Conçu avec Next.js, TypeScript et Tailwind CSS.",
    backToTop: "Haut de page",
  },
};

const en: UiStrings = {
  skipToContent: "Skip to content",
  nav: {
    about: "About",
    projects: "Projects",
    skills: "Skills",
    journey: "Journey",
    contact: "Contact",
  },
  controls: {
    language: "Language",
    themeToLight: "Switch to light mode",
    themeToDark: "Switch to dark mode",
    openMenu: "Open menu",
    closeMenu: "Close menu",
  },
  hero: {
    badge: "Available for a 6-month final-year internship (PFE) from January 1, 2027",
    greeting: "Hi, I'm",
    tagline:
      "I design and build web and mobile applications and RAG-based AI solutions, from requirements analysis to deployment.",
    ctaProjects: "View my projects",
    ctaContact: "Contact me",
    ctaCv: "Download my CV",
  },
  about: {
    eyebrow: "About",
    title: "An engineer's approach, from the need to going live",
    bio: [
      "I am a 5th-year Software Engineering student at ENSPM, building web applications, mobile applications and RAG-based AI solutions.",
      "My internship at the DGI let me design an internal tax chatbot and support non-technical users. Alongside my studies, I build websites for clients and I am involved in the WTM and GDG Maroua communities.",
    ],
    location: "Location",
    availability: "Availability",
    languages: "Languages",
    education: "Education",
    focus: "Focus areas",
  },
  projects: {
    eyebrow: "Case studies",
    title: "Projects & case studies",
    subtitle:
      "Each project walks through the approach: context, architecture, implementation and results.",
    filters: {
      all: "All",
      fullstack: "Full-Stack Web",
      ai: "AI & RAG",
      mobile: "Mobile",
    },
    viewCase: "View case study",
  },
  caseStudy: {
    steps: [
      "Context & Problem",
      "Analysis & Architecture",
      "Implementation & Stack",
      "Results & Deliverables",
    ],
    step: "Step",
    architecture: "Architecture diagram",
    stack: "Tech stack",
    links: "Links",
    demo: "Demo",
    prev: "Previous",
    next: "Next",
    close: "Close",
    noLinks: "No public link for this project.",
  },
  skills: {
    eyebrow: "Skills",
    title: "Technical skills",
    subtitle:
      "No percentages: each skill shows whether I have used it in a project or know the basics.",
    practiced: "Used in a project",
    basics: "Basics",
  },
  journey: {
    eyebrow: "Journey",
    title: "Education, experience & community",
    tabPath: "Experience & Education",
    tabCommunity: "Community involvement",
    experience: "Experience",
    education: "Education",
    community: "Community",
    present: "Ongoing",
  },
  contact: {
    eyebrow: "Contact",
    title: "Let's build something solid",
    subtitle:
      "Final-year internship, freelance work or just a chat: write to me, I'll be glad to reply.",
    direct: "Direct contact",
    copy: "Copy email address",
    copied: "Copied!",
    whatsapp: "Message on WhatsApp",
    formTitle: "Send a message",
    name: "Name",
    email: "Email",
    message: "Message",
    send: "Send message",
    sentNote: "Your email app has opened with the message ready to send.",
    errRequired: "This field is required.",
    errEmail: "Invalid email address.",
    subjectPrefix: "Portfolio contact —",
  },
  footer: {
    rights: "All rights reserved.",
    builtWith: "Built with Next.js, TypeScript and Tailwind CSS.",
    backToTop: "Back to top",
  },
};

export const portfolio = {
  site,
  identity,
  heroCard,
  projects,
  skills,
  timeline,
  community,
  ui: { fr, en } satisfies Record<"fr" | "en", UiStrings>,
};
