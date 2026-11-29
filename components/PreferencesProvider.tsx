"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type { Lang, Localized } from "@/data/types";

type Theme = "dark" | "light";

interface PreferencesContextValue {
  lang: Lang;
  theme: Theme;
  setLang: (lang: Lang) => void;
  toggleTheme: () => void;
  /** Sélectionne la valeur correspondant à la langue active. */
  t: <T>(value: Localized<T>) => T;
}

const PreferencesContext = createContext<PreferencesContextValue | null>(null);

function applyTheme(theme: Theme) {
  document.documentElement.classList.toggle("dark", theme === "dark");
}

function safeStore(key: string, value: string) {
  try {
    localStorage.setItem(key, value);
  } catch {
    /* stockage indisponible (navigation privée, etc.) : on ignore */
  }
}

export function PreferencesProvider({ children }: { children: ReactNode }) {
  // Valeurs initiales identiques côté serveur et client (évite les erreurs d'hydratation).
  const [lang, setLangState] = useState<Lang>("fr");
  const [theme, setThemeState] = useState<Theme>("dark");

  // Au montage : on lit les préférences mémorisées, sinon la langue du navigateur.
  useEffect(() => {
    try {
      const storedLang = localStorage.getItem("lang");
      const resolvedLang: Lang =
        storedLang === "fr" || storedLang === "en"
          ? storedLang
          : navigator.language.toLowerCase().startsWith("fr")
            ? "fr"
            : "en";
      setLangState(resolvedLang);
      document.documentElement.lang = resolvedLang;

      const storedTheme = localStorage.getItem("theme");
      const resolvedTheme: Theme = storedTheme === "light" ? "light" : "dark";
      setThemeState(resolvedTheme);
      applyTheme(resolvedTheme);
    } catch {
      /* valeurs par défaut conservées */
    }
  }, []);

  const setLang = useCallback((next: Lang) => {
    setLangState(next);
    document.documentElement.lang = next;
    safeStore("lang", next);
  }, []);

  const toggleTheme = useCallback(() => {
    setThemeState((current) => {
      const next: Theme = current === "dark" ? "light" : "dark";
      applyTheme(next);
      safeStore("theme", next);
      return next;
    });
  }, []);

  const value = useMemo<PreferencesContextValue>(
    () => ({
      lang,
      theme,
      setLang,
      toggleTheme,
      t: <T,>(v: Localized<T>) => v[lang],
    }),
    [lang, theme, setLang, toggleTheme],
  );

  return (
    <PreferencesContext.Provider value={value}>{children}</PreferencesContext.Provider>
  );
}

export function usePreferences(): PreferencesContextValue {
  const ctx = useContext(PreferencesContext);
  if (!ctx) {
    throw new Error("usePreferences doit être utilisé dans <PreferencesProvider>.");
  }
  return ctx;
}
