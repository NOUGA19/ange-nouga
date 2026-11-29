"use client";

import { ChevronDown, ChevronRight } from "lucide-react";
import { Fragment } from "react";
import type { FlowLane } from "@/data/types";
import { usePreferences } from "./PreferencesProvider";

interface ArchitectureDiagramProps {
  lanes: FlowLane[];
  /** Version réduite pour les cartes de la grille. */
  compact?: boolean;
}

export function ArchitectureDiagram({ lanes, compact = false }: ArchitectureDiagramProps) {
  const { t } = usePreferences();

  return (
    <div className={compact ? "space-y-2.5" : "space-y-5"}>
      {lanes.map((lane, laneIndex) => {
        const steps = t(lane.steps);
        return (
          <div key={laneIndex}>
            <p className="mb-1.5 font-mono text-[10px] uppercase tracking-widest text-muted">
              {t(lane.label)}
            </p>
            <ol className="flex flex-wrap items-center gap-1.5">
              {steps.map((step, stepIndex) => (
                <Fragment key={stepIndex}>
                  <li
                    className={`rounded-lg border font-mono ${
                      stepIndex === steps.length - 1
                        ? "border-accent/50 bg-accent/10 text-accent-strong"
                        : "border-border bg-bg text-fg"
                    } ${compact ? "px-2 py-1 text-[11px]" : "px-3 py-2 text-xs"}`}
                  >
                    {step}
                  </li>
                  {stepIndex < steps.length - 1 ? (
                    <li aria-hidden="true" className="text-muted">
                      <ChevronRight className={`hidden sm:block ${compact ? "h-3 w-3" : "h-4 w-4"}`} />
                      <ChevronDown className={`sm:hidden ${compact ? "h-3 w-3" : "h-4 w-4"}`} />
                    </li>
                  ) : null}
                </Fragment>
              ))}
            </ol>
          </div>
        );
      })}
    </div>
  );
}
