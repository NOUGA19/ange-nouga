"use client";

import { portfolio } from "@/data/portfolio";
import { usePreferences } from "./PreferencesProvider";

export function SkipLink() {
  const { lang } = usePreferences();
  return (
    <a
      href="#content"
      className="sr-only rounded-lg bg-accent-strong px-4 py-2 font-medium text-on-accent focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100]"
    >
      {portfolio.ui[lang].skipToContent}
    </a>
  );
}
