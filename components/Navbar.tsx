"use client";

import { Menu, Moon, Sun, X } from "lucide-react";
import { useEffect, useState } from "react";
import { portfolio } from "@/data/portfolio";
import type { Lang } from "@/data/types";
import { usePreferences } from "./PreferencesProvider";

const SECTIONS = ["about", "projects", "skills", "journey", "contact"] as const;
type SectionId = (typeof SECTIONS)[number];

function LanguageSwitch() {
  const { lang, setLang } = usePreferences();
  const ui = portfolio.ui[lang];

  const option = (value: Lang, label: string) => (
    <button
      type="button"
      onClick={() => setLang(value)}
      aria-pressed={lang === value}
      className={`rounded-md px-2 py-1 font-mono text-xs font-semibold transition-colors ${
        lang === value ? "bg-accent-strong text-on-accent" : "text-muted hover:text-fg"
      }`}
    >
      {label}
    </button>
  );

  return (
    <div
      role="group"
      aria-label={ui.controls.language}
      className="flex items-center gap-0.5 rounded-lg border border-border bg-card/60 p-0.5"
    >
      {option("fr", "FR")}
      <span aria-hidden="true" className="text-border">
        |
      </span>
      {option("en", "EN")}
    </div>
  );
}

function ThemeToggle() {
  const { lang, theme, toggleTheme } = usePreferences();
  const ui = portfolio.ui[lang];
  const label = theme === "dark" ? ui.controls.themeToLight : ui.controls.themeToDark;

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={label}
      title={label}
      className="flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-card/60 text-muted transition-colors hover:text-fg"
    >
      {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
    </button>
  );
}

export function Navbar() {
  const { lang } = usePreferences();
  const ui = portfolio.ui[lang];
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState<SectionId | null>(null);

  // Met en évidence la section visible.
  useEffect(() => {
    const elements = SECTIONS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => el !== null,
    );
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id as SectionId);
        }
      },
      { rootMargin: "-40% 0px -55% 0px" },
    );
    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  // Fermeture du menu mobile avec Échap.
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 sm:px-4">
      <nav
        aria-label="Navigation principale"
        className="mx-auto mt-3 max-w-6xl rounded-2xl border border-border/70 bg-card/70 backdrop-blur-xl"
      >
        <div className="flex items-center justify-between gap-3 px-4 py-2.5">
          <a
            href="#top"
            className="flex items-center gap-2 font-mono text-sm font-bold tracking-tight"
            aria-label={portfolio.identity.shortName}
          >
            <span aria-hidden="true" className="h-2 w-2 rounded-full bg-accent" />
            {portfolio.identity.logo}
          </a>

          <ul className="hidden items-center gap-1 lg:flex">
            {SECTIONS.map((id) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  aria-current={active === id ? "true" : undefined}
                  className={`rounded-lg px-3 py-1.5 text-sm font-medium transition-colors ${
                    active === id ? "text-accent-strong" : "text-muted hover:text-fg"
                  }`}
                >
                  {ui.nav[id]}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <LanguageSwitch />
            <ThemeToggle />
            <button
              type="button"
              onClick={() => setMenuOpen((open) => !open)}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              aria-label={menuOpen ? ui.controls.closeMenu : ui.controls.openMenu}
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-card/60 text-muted transition-colors hover:text-fg lg:hidden"
            >
              {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {menuOpen ? (
          <ul id="mobile-menu" className="animate-fade border-t border-border/70 p-2 lg:hidden">
            {SECTIONS.map((id) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  onClick={() => setMenuOpen(false)}
                  className={`block rounded-lg px-3 py-3 text-sm font-medium ${
                    active === id ? "text-accent-strong" : "text-fg"
                  }`}
                >
                  {ui.nav[id]}
                </a>
              </li>
            ))}
          </ul>
        ) : null}
      </nav>
    </header>
  );
}
