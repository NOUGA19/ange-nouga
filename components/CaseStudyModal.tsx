"use client";

import { ArrowLeft, ArrowRight, ExternalLink, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { portfolio } from "@/data/portfolio";
import type { Project } from "@/data/types";
import { ArchitectureDiagram } from "./ArchitectureDiagram";
import { usePreferences } from "./PreferencesProvider";

interface CaseStudyModalProps {
  project: Project | null;
  onClose: () => void;
}

const FOCUSABLE = 'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';

export function CaseStudyModal({ project, onClose }: CaseStudyModalProps) {
  const { lang, t } = usePreferences();
  const ui = portfolio.ui[lang];
  const [step, setStep] = useState(0);
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const previouslyFocused = useRef<HTMLElement | null>(null);

  const projectId = project?.id ?? null;

  // Revient à l'étape 1 à chaque ouverture.
  useEffect(() => {
    setStep(0);
  }, [projectId]);

  // Accessibilité : verrouillage du scroll, piège à focus, fermeture avec Échap.
  useEffect(() => {
    if (!projectId) return;

    previouslyFocused.current = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }
      if (event.key !== "Tab" || !dialogRef.current) return;

      const focusable = dialogRef.current.querySelectorAll<HTMLElement>(FOCUSABLE);
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
      previouslyFocused.current?.focus();
    };
  }, [projectId, onClose]);

  if (!project) return null;

  const stepTitles = ui.caseStudy.steps;
  const bodies = [project.context, project.analysis, project.implementation, project.results].map(
    (entry) => t(entry),
  );
  const isLast = step === stepTitles.length - 1;

  return (
    <div className="fixed inset-0 z-[60]">
      <div
        className="animate-fade absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />

      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="case-study-title"
        className="animate-drawer absolute inset-y-0 right-0 flex w-full max-w-2xl flex-col border-l border-border bg-bg shadow-2xl"
      >
        {/* En-tête */}
        <div className="flex items-start justify-between gap-4 border-b border-border p-5 sm:p-6">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-widest text-accent-strong">
              {ui.projects.filters[project.category]}
            </p>
            <h3 id="case-study-title" className="mt-1 text-xl font-bold tracking-tight sm:text-2xl">
              {t(project.title)}
            </h3>
            <p className="mt-1 text-sm text-muted">{t(project.tagline)}</p>
          </div>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label={ui.caseStudy.close}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-border bg-card text-muted transition-colors hover:text-fg"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Indicateur d'étapes */}
        <ol className="grid grid-cols-4 gap-2 border-b border-border px-5 py-4 sm:px-6">
          {stepTitles.map((title, index) => {
            const isActive = index === step;
            const isDone = index < step;
            return (
              <li key={title}>
                <button
                  type="button"
                  onClick={() => setStep(index)}
                  aria-current={isActive ? "step" : undefined}
                  className="group w-full text-left"
                >
                  <span
                    className={`block h-1 rounded-full transition-colors ${
                      isActive || isDone ? "bg-accent" : "bg-border"
                    }`}
                  />
                  <span
                    className={`mt-2 block font-mono text-[11px] ${
                      isActive ? "text-accent-strong" : "text-muted"
                    }`}
                  >
                    {index + 1}
                    <span className={isActive ? "" : "hidden sm:inline"}>
                      {" · "}
                      {title}
                    </span>
                  </span>
                </button>
              </li>
            );
          })}
        </ol>

        {/* Contenu de l'étape */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-6">
          <p className="font-mono text-xs text-muted">
            {ui.caseStudy.step} {step + 1}/{stepTitles.length}
          </p>
          <h4 className="mt-1 text-lg font-bold">{stepTitles[step]}</h4>

          <ul className="mt-4 space-y-3">
            {bodies[step].map((line) => (
              <li key={line} className="flex gap-3 text-sm leading-relaxed text-muted">
                <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                <span>{line}</span>
              </li>
            ))}
          </ul>

          {step === 1 ? (
            <div className="mt-6 rounded-xl border border-border bg-card p-4">
              <p className="mb-3 font-mono text-[11px] uppercase tracking-widest text-muted">
                {ui.caseStudy.architecture}
              </p>
              <ArchitectureDiagram lanes={project.lanes} />
            </div>
          ) : null}

          {step === 2 ? (
            <div className="mt-6">
              <p className="mb-2 font-mono text-[11px] uppercase tracking-widest text-muted">
                {ui.caseStudy.stack}
              </p>
              <ul className="flex flex-wrap gap-1.5">
                {project.stack.map((tech) => (
                  <li
                    key={tech}
                    className="rounded-md border border-accent/30 bg-accent/10 px-2.5 py-1 font-mono text-xs text-accent-strong"
                  >
                    {tech}
                  </li>
                ))}
              </ul>
            </div>
          ) : null}

          {isLast && project.video ? (
            <figure className="mt-6">
              <p className="mb-2 font-mono text-[11px] uppercase tracking-widest text-muted">
                {ui.caseStudy.demo}
              </p>
              {project.video.youtubeId ? (
                <div className="aspect-video overflow-hidden rounded-xl border border-border bg-black">
                  <iframe
                    src={`https://www.youtube-nocookie.com/embed/${project.video.youtubeId}`}
                    title={t(project.video.caption)}
                    loading="lazy"
                    allow="accelerometer; encrypted-media; picture-in-picture"
                    allowFullScreen
                    className="h-full w-full"
                  />
                </div>
              ) : project.video.src ? (
                <video
                  key={project.video.src}
                  controls
                  playsInline
                  preload="metadata"
                  poster={project.video.poster}
                  className="w-full rounded-xl border border-border bg-black"
                >
                  <source src={project.video.src} type="video/mp4" />
                </video>
              ) : null}
              <figcaption className="mt-2 text-xs text-muted">{t(project.video.caption)}</figcaption>
            </figure>
          ) : null}

          {isLast ? (
            <div className="mt-6">
              <p className="mb-2 font-mono text-[11px] uppercase tracking-widest text-muted">
                {ui.caseStudy.links}
              </p>
              {project.links.length > 0 ? (
                <ul className="flex flex-wrap gap-2">
                  {project.links.map((link) => (
                    <li key={link.href}>
                      <a
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-lg border border-border bg-card px-3 py-2 text-sm font-medium transition-colors hover:border-accent/50"
                      >
                        {t(link.label)}
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-sm text-muted">{ui.caseStudy.noLinks}</p>
              )}
            </div>
          ) : null}
        </div>

        {/* Navigation entre étapes */}
        <div className="flex items-center justify-between gap-3 border-t border-border p-4 sm:px-6">
          <button
            type="button"
            onClick={() => setStep((s) => Math.max(0, s - 1))}
            disabled={step === 0}
            className="inline-flex items-center gap-2 rounded-lg border border-border bg-card px-4 py-2 text-sm font-medium transition-colors hover:border-accent/50 disabled:cursor-not-allowed disabled:opacity-40"
          >
            <ArrowLeft className="h-4 w-4" />
            {ui.caseStudy.prev}
          </button>

          {isLast ? (
            <button
              type="button"
              onClick={onClose}
              className="inline-flex items-center gap-2 rounded-lg bg-accent-strong px-4 py-2 text-sm font-semibold text-on-accent transition-opacity hover:opacity-90"
            >
              {ui.caseStudy.close}
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setStep((s) => Math.min(stepTitles.length - 1, s + 1))}
              className="inline-flex items-center gap-2 rounded-lg bg-accent-strong px-4 py-2 text-sm font-semibold text-on-accent transition-opacity hover:opacity-90"
            >
              {ui.caseStudy.next}
              <ArrowRight className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
