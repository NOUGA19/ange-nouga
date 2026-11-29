"use client";

import { Database, LayoutDashboard, Server, Terminal, type LucideIcon } from "lucide-react";
import { portfolio } from "@/data/portfolio";
import type { SkillIcon, SkillLevel } from "@/data/types";
import { usePreferences } from "./PreferencesProvider";
import { SectionHeading } from "./SectionHeading";

const ICONS: Record<SkillIcon, LucideIcon> = {
  server: Server,
  layout: LayoutDashboard,
  database: Database,
  terminal: Terminal,
};

function LevelDot({ level }: { level: SkillLevel }) {
  return (
    <span
      aria-hidden="true"
      className={`h-2 w-2 shrink-0 rounded-full ${
        level === "practiced" ? "bg-accent" : "border border-accent bg-transparent"
      }`}
    />
  );
}

export function Skills() {
  const { lang, t } = usePreferences();
  const ui = portfolio.ui[lang].skills;

  return (
    <section id="skills" className="scroll-mt-24 py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading eyebrow={ui.eyebrow} title={ui.title} subtitle={ui.subtitle} />

        <ul className="mb-6 flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-xs text-muted">
          <li className="flex items-center gap-2">
            <LevelDot level="practiced" />
            {ui.practiced}
          </li>
          <li className="flex items-center gap-2">
            <LevelDot level="basics" />
            {ui.basics}
          </li>
        </ul>

        <div className="grid gap-4 md:grid-cols-2">
          {portfolio.skills.map((group) => {
            const Icon = ICONS[group.icon];
            return (
              <article key={group.id} className="rounded-2xl border border-border bg-card p-6">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent/10 text-accent-strong">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="text-lg font-bold tracking-tight">{t(group.title)}</h3>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-muted">{t(group.note)}</p>

                <ul className="mt-5 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <li
                      key={item.name}
                      className="flex items-center gap-2 rounded-lg border border-border bg-bg px-2.5 py-1.5 font-mono text-xs"
                    >
                      <LevelDot level={item.level} />
                      <span>{item.name}</span>
                      <span className="sr-only">
                        ({item.level === "practiced" ? ui.practiced : ui.basics})
                      </span>
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
