"use client";

import { ArrowRight, Download, Mail } from "lucide-react";
import { portfolio } from "@/data/portfolio";
import { usePreferences } from "./PreferencesProvider";
import { SocialLinks } from "./SocialLinks";

export function Hero() {
  const { lang, t } = usePreferences();
  const ui = portfolio.ui[lang].hero;
  const { identity, heroCard } = portfolio;

  return (
    <section id="top" className="relative overflow-hidden pb-20 pt-32 sm:pt-40">
      <div
        aria-hidden="true"
        className="bg-grid pointer-events-none absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_at_top,black,transparent_70%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-1/2 h-72 w-[40rem] -translate-x-1/2 rounded-full bg-accent/10 blur-3xl"
      />

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-[1.25fr_1fr]">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-3 py-1.5 font-mono text-xs font-medium text-accent-strong">
            <span className="relative flex h-2 w-2" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
            </span>
            {ui.badge}
          </span>

          <p className="mt-8 font-mono text-sm text-muted">{ui.greeting}</p>
          <h1 className="mt-2 text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
            {identity.fullName}
          </h1>
          <p className="mt-4 text-lg font-semibold leading-snug text-accent-strong sm:text-xl">
            {t(identity.title)}
          </p>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
            {ui.tagline}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-xl bg-accent-strong px-5 py-3 text-sm font-semibold text-on-accent transition-opacity hover:opacity-90"
            >
              {ui.ctaProjects}
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-xl border border-border bg-card px-5 py-3 text-sm font-semibold transition-colors hover:border-accent/50"
            >
              <Mail className="h-4 w-4" />
              {ui.ctaContact}
            </a>
            <a
              href={identity.cvPath}
              download
              className="inline-flex items-center gap-2 rounded-xl border border-border bg-card px-5 py-3 text-sm font-semibold transition-colors hover:border-accent/50"
            >
              <Download className="h-4 w-4" />
              {ui.ctaCv}
            </a>
          </div>

          <SocialLinks className="mt-8" />
        </div>

        {/* Carte de profil façon terminal */}
        <div
          aria-hidden="true"
          className="rounded-2xl border border-border bg-card shadow-2xl shadow-black/10"
        >
          <div className="flex items-center gap-1.5 border-b border-border px-4 py-3">
            <span className="h-2.5 w-2.5 rounded-full bg-border" />
            <span className="h-2.5 w-2.5 rounded-full bg-border" />
            <span className="h-2.5 w-2.5 rounded-full bg-accent/70" />
            <span className="ml-3 font-mono text-xs text-muted">profile.config</span>
          </div>
          <dl className="space-y-3 p-5 font-mono text-[13px] leading-relaxed">
            {heroCard.map((row) => (
              <div key={row.key} className="flex flex-col gap-0.5 sm:flex-row sm:gap-3">
                <dt className="shrink-0 text-accent-strong sm:w-36">{row.key}:</dt>
                <dd className="text-fg">{t(row.value)}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
