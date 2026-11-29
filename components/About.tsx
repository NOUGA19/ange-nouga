"use client";

import { Compass, GraduationCap, Languages, MapPin, Radar } from "lucide-react";
import type { ReactNode } from "react";
import { portfolio } from "@/data/portfolio";
import { usePreferences } from "./PreferencesProvider";
import { SectionHeading } from "./SectionHeading";

function BentoCard({
  icon,
  label,
  children,
  className = "",
}: {
  icon: ReactNode;
  label: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`rounded-2xl border border-border bg-card p-5 ${className}`}>
      <div className="mb-3 flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-muted">
        <span className="text-accent-strong">{icon}</span>
        {label}
      </div>
      <div className="text-sm leading-relaxed">{children}</div>
    </div>
  );
}

export function About() {
  const { lang, t } = usePreferences();
  const ui = portfolio.ui[lang].about;
  const { identity } = portfolio;

  const focus = ["Full-Stack", "Mobile", lang === "fr" ? "IA & RAG" : "AI & RAG"];

  return (
    <section id="about" className="scroll-mt-24 py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading eyebrow={ui.eyebrow} title={ui.title} />

        <div className="grid gap-4 md:grid-cols-6">
          <div className="rounded-2xl border border-border bg-card p-6 md:col-span-4 md:row-span-2">
            <div className="space-y-4 text-base leading-relaxed text-muted">
              {ui.bio.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>

          <BentoCard
            className="md:col-span-2"
            icon={<MapPin className="h-4 w-4" />}
            label={ui.location}
          >
            {t(identity.location)}
          </BentoCard>

          <BentoCard
            className="md:col-span-2"
            icon={<Radar className="h-4 w-4" />}
            label={ui.availability}
          >
            {t(identity.availability)}
          </BentoCard>

          <BentoCard
            className="md:col-span-3"
            icon={<GraduationCap className="h-4 w-4" />}
            label={ui.education}
          >
            ENSPM ·{" "}
            {lang === "fr"
              ? "Diplôme d'Ingénieur de Conception en Génie Logiciel"
              : "Software Engineering Design Engineer Degree"}
          </BentoCard>

          <BentoCard
            className="md:col-span-3"
            icon={<Languages className="h-4 w-4" />}
            label={ui.languages}
          >
            <ul className="space-y-1">
              <li>{lang === "fr" ? "Français — langue maternelle" : "French — native"}</li>
              <li>
                {lang === "fr"
                  ? "Anglais — intermédiaire (lecture et anglais technique)"
                  : "English — intermediate (reading and technical English)"}
              </li>
            </ul>
          </BentoCard>

          <BentoCard
            className="md:col-span-6"
            icon={<Compass className="h-4 w-4" />}
            label={ui.focus}
          >
            <ul className="flex flex-wrap gap-2">
              {focus.map((item) => (
                <li
                  key={item}
                  className="rounded-md border border-accent/30 bg-accent/10 px-2.5 py-1 font-mono text-xs text-accent-strong"
                >
                  {item}
                </li>
              ))}
            </ul>
          </BentoCard>
        </div>
      </div>
    </section>
  );
}
