import { Icon } from "@/components/shared/icon";
import type { Skill } from "@/content/schemas";

export interface TechMarqueeProps {
  skills: Skill[];
  label?: string;
}

export function TechMarquee({
  skills,
  label = "Tools and DevOps workflow",
}: TechMarqueeProps) {
  if (skills.length === 0) return null;

  const forwardItems = [...skills, ...skills];
  const reverseItems = [...skills.slice().reverse(), ...skills.slice().reverse()];

  return (
    <div className="mt-10" aria-label={label}>
      <div className="mb-3 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-sm font-medium text-foreground">
          <Icon name="wrench" size={16} className="text-accent-text" />
          <span>Tools &amp; DevOps</span>
        </div>
        <span className="font-mono text-xs text-muted-foreground">
          {skills.length} tools
        </span>
      </div>

      {/* Animated CSS marquee (desktop with motion enabled; hidden on mobile & under prefers-reduced-motion) */}
      <div className="marquee-viewport hidden overflow-hidden py-1 sm:block">
        <ul className="sr-only">
          {skills.map((skill) => (
            <li key={skill.name}>
              {skill.name} — {skill.usedIn.join(", ")}
            </li>
          ))}
        </ul>

        <div className="space-y-3" aria-hidden="true">
          <div className="marquee-track">
            {forwardItems.map((skill, index) => (
              <div
                key={`fwd-${skill.name}-${index}`}
                className="group inline-flex shrink-0 items-center gap-2.5 rounded-md border border-border bg-card px-4 py-2.5 text-sm text-muted-foreground shadow-card transition-colors hover:border-border-strong hover:text-foreground"
              >
                <Icon name={skill.icon} size={17} />
                <span className="font-medium">{skill.name}</span>
              </div>
            ))}
          </div>

          <div className="marquee-track marquee-track-reverse">
            {reverseItems.map((skill, index) => (
              <div
                key={`rev-${skill.name}-${index}`}
                className="group inline-flex shrink-0 items-center gap-2.5 rounded-md border border-border bg-surface-elevated px-4 py-2.5 text-sm text-muted-foreground transition-colors hover:border-border-strong hover:text-foreground"
              >
                <Icon name={skill.icon} size={17} />
                <span className="font-medium">{skill.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Static grid fallback (visible on mobile < sm and automatically shown under prefers-reduced-motion: reduce) */}
      <ul
        aria-label={label}
        className="marquee-static-grid flex flex-wrap gap-2.5 sm:hidden"
      >
        {skills.map((skill) => (
          <li key={skill.name}>
            <div className="group inline-flex items-center gap-2.5 rounded-md border border-border bg-card px-3.5 py-2 text-sm text-muted-foreground shadow-card transition-colors hover:border-border-strong hover:text-foreground">
              <Icon name={skill.icon} size={16} />
              <span className="font-medium">{skill.name}</span>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
