"use client";

import { ArrowUp } from "lucide-react";
import { portfolio } from "@/data/portfolio";
import { usePreferences } from "./PreferencesProvider";
import { SocialLinks } from "./SocialLinks";

export function Footer() {
  const { lang, t } = usePreferences();
  const ui = portfolio.ui[lang].footer;
  const { identity } = portfolio;

  return (
    <footer className="border-t border-border py-10">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 sm:px-6 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="font-mono text-sm font-bold">{identity.fullName}</p>
          <p className="mt-1 max-w-md text-xs leading-relaxed text-muted">
            {t(identity.title)}
          </p>
          <p className="mt-3 text-xs text-muted">
            © {new Date().getFullYear()} {identity.shortName}. {ui.rights} {ui.builtWith}
          </p>
        </div>

        <div className="flex items-center gap-4">
          <SocialLinks />
          <a
            href="#top"
            className="inline-flex items-center gap-2 rounded-xl border border-border bg-card px-4 py-2.5 text-sm font-medium transition-colors hover:border-accent/50"
          >
            <ArrowUp className="h-4 w-4" />
            {ui.backToTop}
          </a>
        </div>
      </div>
    </footer>
  );
}
