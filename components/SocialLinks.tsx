import { portfolio } from "@/data/portfolio";
import { GithubIcon, GitlabIcon, LinkedinIcon } from "./BrandIcons";

export function SocialLinks({ className = "" }: { className?: string }) {
  const { links } = portfolio.identity;
  const items = [
    { label: "GitHub", href: links.github, Icon: GithubIcon },
    { label: "GitLab", href: links.gitlab, Icon: GitlabIcon },
    { label: "LinkedIn", href: links.linkedin, Icon: LinkedinIcon },
  ];

  return (
    <ul className={`flex items-center gap-2 ${className}`}>
      {items.map(({ label, href, Icon }) => (
        <li key={label}>
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={label}
            title={label}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-card text-muted transition-colors hover:border-accent/50 hover:text-accent-strong"
          >
            <Icon className="h-[18px] w-[18px]" />
          </a>
        </li>
      ))}
    </ul>
  );
}
