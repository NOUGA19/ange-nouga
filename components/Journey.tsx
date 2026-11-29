"use client";

import { Briefcase, GraduationCap, Users, type LucideIcon } from "lucide-react";
import { useState } from "react";
import { portfolio } from "@/data/portfolio";
import { usePreferences } from "./PreferencesProvider";
import { SectionHeading } from "./SectionHeading";

type TabKey = "path" | "community";

interface TimelineItemProps {
  icon: LucideIcon;
  badge: string;
  period: string;
  title: string;
  org: string;
  place?: string;
  bullets?: string[];
  current?: boolean;
  presentLabel: string;
}

function TimelineItem({
  icon: Icon,
  badge,
  period,
  title,
  org,
  place,
  bullets,
  current,
  presentLabel,
}: TimelineItemProps) {
  return (
    <li className="relative pl-10">
      <span
        aria-hidden="true"
        className="absolute left-0 top-1 flex h-7 w-7 items-center justify-center rounded-full border border-border bg-card text-accent-strong"
      >
        <Icon className="h-3.5 w-3.5" />
      </span>

      <div className="rounded-2xl border border-border bg-card p-5">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-md border border-border px-2 py-0.5 font-mono text-[11px] uppercase tracking-wider text-muted">
            {badge}
          </span>
          <span className="font-mono text-xs text-muted">{period}</span>
          {current ? (
            <span className="rounded-md bg-accent/10 px-2 py-0.5 font-mono text-[11px] text-accent-strong">
              {presentLabel}
            </span>
          ) : null}
        </div>

        <h3 className="mt-3 text-base font-bold leading-snug">{title}</h3>
        <p className="mt-1 text-sm font-medium text-accent-strong">
          {org}
          {place ? <span className="font-normal text-muted"> — {place}</span> : null}
        </p>

        {bullets && bullets.length > 0 ? (
          <ul className="mt-4 space-y-2">
            {bullets.map((line) => (
              <li key={line} className="flex gap-3 text-sm leading-relaxed text-muted">
                <span
                  aria-hidden="true"
                  className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                />
                <span>{line}</span>
              </li>
            ))}
          </ul>
        ) : null}
      </div>
    </li>
  );
}

export function Journey() {
  const { lang, t } = usePreferences();
  const ui = portfolio.ui[lang].journey;
  const [tab, setTab] = useState<TabKey>("path");

  const tabs: { key: TabKey; label: string }[] = [
    { key: "path", label: ui.tabPath },
    { key: "community", label: ui.tabCommunity },
  ];

  return (
    <section id="journey" className="scroll-mt-24 py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading eyebrow={ui.eyebrow} title={ui.title} />

        <div
          role="tablist"
          aria-label={ui.title}
          className="mb-8 inline-flex flex-wrap gap-1 rounded-xl border border-border bg-card p-1"
        >
          {tabs.map(({ key, label }) => (
            <button
              key={key}
              type="button"
              role="tab"
              id={`tab-${key}`}
              aria-selected={tab === key}
              aria-controls={`panel-${key}`}
              onClick={() => setTab(key)}
              className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
                tab === key ? "bg-accent-strong text-on-accent" : "text-muted hover:text-fg"
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        {tab === "path" ? (
          <div role="tabpanel" id="panel-path" aria-labelledby="tab-path">
            <ol className="relative space-y-4 before:absolute before:bottom-4 before:left-[13px] before:top-4 before:w-px before:bg-border">
              {portfolio.timeline.map((entry) => (
                <TimelineItem
                  key={entry.id}
                  icon={entry.kind === "experience" ? Briefcase : GraduationCap}
                  badge={entry.kind === "experience" ? ui.experience : ui.education}
                  period={t(entry.period)}
                  title={t(entry.title)}
                  org={entry.org}
                  place={entry.place ? t(entry.place) : undefined}
                  bullets={entry.bullets ? t(entry.bullets) : undefined}
                  current={entry.current}
                  presentLabel={ui.present}
                />
              ))}
            </ol>
          </div>
        ) : (
          <div role="tabpanel" id="panel-community" aria-labelledby="tab-community">
            <ol className="relative space-y-4 before:absolute before:bottom-4 before:left-[13px] before:top-4 before:w-px before:bg-border">
              {portfolio.community.map((entry) => (
                <TimelineItem
                  key={entry.id}
                  icon={Users}
                  badge={ui.community}
                  period={t(entry.period)}
                  title={t(entry.title)}
                  org={entry.org}
                  bullets={t(entry.bullets)}
                  presentLabel={ui.present}
                />
              ))}
            </ol>
          </div>
        )}
      </div>
    </section>
  );
}
