import type { Metadata, Viewport } from "next";
import { JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import type { ReactNode } from "react";
import { PreferencesProvider } from "@/components/PreferencesProvider";
import { portfolio } from "@/data/portfolio";
import "./globals.css";

const sans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

const { identity, site } = portfolio;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: `${identity.fullName} — Génie Logiciel · Full-Stack · IA & RAG`,
  description:
    "Portfolio d'Ange Merveille Nouga Mfangnia, élève-ingénieure en 5e année de Génie Logiciel : études de cas Full-Stack, Mobile et IA & RAG. Disponible pour un stage PFE de 6 mois dès le 1er janvier 2027.",
  authors: [{ name: identity.fullName }],
  openGraph: {
    title: `${identity.fullName} — Portfolio`,
    description:
      "Élève-ingénieure en Génie Logiciel · Développeuse Full-Stack Web & Mobile · IA & RAG",
    url: site.url,
    siteName: identity.shortName,
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F8FAFC" },
    { media: "(prefers-color-scheme: dark)", color: "#0B0F19" },
  ],
};

/**
 * Exécuté avant le premier rendu : applique le thème et la langue mémorisés
 * pour éviter tout "flash" au chargement. Sombre par défaut.
 */
const initScript = `
(function () {
  try {
    var theme = localStorage.getItem("theme");
    document.documentElement.classList.toggle("dark", theme !== "light");
    var lang = localStorage.getItem("lang");
    if (lang === "fr" || lang === "en") {
      document.documentElement.lang = lang;
    }
  } catch (e) {
    document.documentElement.classList.add("dark");
  }
})();
`;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="fr"
      className={`dark ${sans.variable} ${mono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: initScript }} />
      </head>
      <body className="min-h-screen font-sans antialiased">
        <PreferencesProvider>{children}</PreferencesProvider>
      </body>
    </html>
  );
}
