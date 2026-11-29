"use client";

import { ArrowUpRight } from "lucide-react";
import { portfolio } from "@/data/portfolio";
import type { Project } from "@/data/types";
import { ArchitectureDiagram } from "./ArchitectureDiagram";
import { usePreferences } from "./PreferencesProvider";

interface ProjectCardProps {
  project: Project;
  wide: boolean;
  onOpen: (id: string) => void;
}

export function ProjectCard({ project, wide, onOpen }: ProjectCardProps) {
  const { lang, t } = usePreferences();
  const ui = portfolio.ui[lang].projects;

  return (
    <article
      className={`group flex flex-col rounded-2xl border border-border bg-card p-6 transition-colors hover:border-accent/50 ${
        wide ? "lg:col-span-2" : ""
      }`}
    >
      <div className="mb-4 flex items-center justify-between gap-3">
        <span className="rounded-md border border-border px-2 py-0.5 font-mono text-[11px] uppercase tracking-wider text-muted">
          {ui.filters[project.category]}
        </span>
        {project.featured ? (
          <span className="rounded-md bg-accent/10 px-2 py-0.5 font-mono text-[11px] text-accent-strong">
            {lang === "fr" ? "Stage DGI" : "DGI internship"}
          </span>
        ) : null}
      </div>

      <h3 className="text-xl font-bold tracking-tight">{t(project.title)}</h3>
      <p className="mt-1 text-sm font-medium text-accent-strong">{t(project.tagline)}</p>
      <p className="mt-3 text-sm leading-relaxed text-muted">{t(project.summary)}</p>

      <div className="mt-5 rounded-xl border border-border bg-bg/60 p-4">
        <ArchitectureDiagram lanes={project.lanes} compact />
      </div>

      <ul className="mt-5 flex flex-wrap gap-1.5" aria-label="Stack">
        {project.stack.map((tech) => (
          <li
            key={tech}
            className="rounded-md border border-border bg-bg px-2 py-1 font-mono text-[11px] text-muted"
          >
            {tech}
          </li>
        ))}
      </ul>

      <button
        type="button"
        onClick={() => onOpen(project.id)}
        className="mt-6 inline-flex items-center gap-1.5 self-start rounded-lg text-sm font-semibold text-accent-strong"
      >
        {ui.viewCase}
        <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
      </button>
    </article>
  );
}
