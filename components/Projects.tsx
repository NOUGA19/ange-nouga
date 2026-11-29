"use client";

import { useCallback, useMemo, useState } from "react";
import { portfolio } from "@/data/portfolio";
import type { FilterKey } from "@/data/types";
import { CaseStudyModal } from "./CaseStudyModal";
import { usePreferences } from "./PreferencesProvider";
import { ProjectCard } from "./ProjectCard";
import { SectionHeading } from "./SectionHeading";

const FILTERS: FilterKey[] = ["all", "fullstack", "ai", "mobile"];

export function Projects() {
  const { lang } = usePreferences();
  const ui = portfolio.ui[lang].projects;
  const [filter, setFilter] = useState<FilterKey>("all");
  const [openId, setOpenId] = useState<string | null>(null);

  const { projects } = portfolio;

  const visible = useMemo(
    () => (filter === "all" ? projects : projects.filter((p) => p.category === filter)),
    [filter, projects],
  );

  const selected = useMemo(
    () => projects.find((p) => p.id === openId) ?? null,
    [openId, projects],
  );

  const closeModal = useCallback(() => setOpenId(null), []);

  const countFor = (key: FilterKey) =>
    key === "all" ? projects.length : projects.filter((p) => p.category === key).length;

  return (
    <section id="projects" className="scroll-mt-24 py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading eyebrow={ui.eyebrow} title={ui.title} subtitle={ui.subtitle} />

        <div
          role="group"
          aria-label={ui.title}
          className="mb-8 flex flex-wrap gap-2"
        >
          {FILTERS.map((key) => (
            <button
              key={key}
              type="button"
              onClick={() => setFilter(key)}
              aria-pressed={filter === key}
              className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
                filter === key
                  ? "border-accent-strong bg-accent-strong text-on-accent"
                  : "border-border bg-card text-muted hover:border-accent/50 hover:text-fg"
              }`}
            >
              {ui.filters[key]}
              <span
                className={`font-mono text-[11px] ${
                  filter === key ? "text-on-accent/80" : "text-muted"
                }`}
              >
                {countFor(key)}
              </span>
            </button>
          ))}
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {visible.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              wide={filter === "all" && Boolean(project.featured)}
              onOpen={setOpenId}
            />
          ))}
        </div>
      </div>

      <CaseStudyModal project={selected} onClose={closeModal} />
    </section>
  );
}
