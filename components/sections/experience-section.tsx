import { Icon } from "@/components/shared/icon";
import { SectionHeading } from "@/components/shared/section-heading";
import { SpotlightCard } from "@/components/shared/spotlight-card";
import { Badge } from "@/components/ui/badge";
import type { ExperienceEntry } from "@/content/schemas";
import { cn } from "@/lib/utils";

export interface ExperienceSectionProps {
  education: ExperienceEntry[];
  work: ExperienceEntry[];
}

function TimelineList({
  entries,
  label,
}: {
  entries: ExperienceEntry[];
  label: string;
}) {
  return (
    <ol
      aria-label={label}
      className="relative space-y-6 border-l border-border-strong pl-6 sm:pl-8"
    >
      {entries.map((entry) => (
        <li key={entry.id} className="relative">
          <span
            aria-hidden="true"
            className={cn(
              "absolute top-6 -left-[30px] size-2.5 rounded-full border-2 border-background sm:-left-[38px]",
              entry.current ? "bg-accent" : "bg-border-strong"
            )}
          />

          <SpotlightCard className="p-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-mono text-xs text-muted-foreground tabular-nums">
                {entry.period}
              </span>
              {entry.current ? (
                <Badge variant="accent">Current</Badge>
              ) : null}
            </div>

            <h3 className="mt-2 text-lg font-medium text-card-foreground">
              {entry.title}
            </h3>

            <p className="mt-1 text-sm text-muted-foreground">
              {entry.organization}
              {entry.location ? `, ${entry.location}` : ""}
            </p>

            {entry.description ? (
              <p className="mt-3 max-w-[68ch] text-sm leading-relaxed text-muted-foreground">
                {entry.description}
              </p>
            ) : null}

            {entry.highlights && entry.highlights.length > 0 ? (
              <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
                {entry.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span
                      aria-hidden="true"
                      className="mt-2 size-1.5 shrink-0 rounded-full bg-muted-foreground"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            ) : null}
          </SpotlightCard>
        </li>
      ))}
    </ol>
  );
}

export function ExperienceSection({
  education,
  work,
}: ExperienceSectionProps) {
  const hasWork = work.length > 0;
  const hasEducation = education.length > 0;

  if (!hasWork && !hasEducation) {
    return null;
  }

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="border-t border-border bg-surface-elevated/35"
    >
      <div className="mx-auto max-w-6xl px-6 py-20 sm:px-8 sm:py-24">
        <SectionHeading
          id="experience-heading"
          eyebrow={hasWork ? "Background" : "Education"}
          titleBefore={
            hasWork ? "Experience and education" : "Academic foundation"
          }
          description={
            hasWork
              ? "Engineering roles alongside formal information technology studies."
              : "Academic background in information technology and engineering fundamentals."
          }
        />

        <div
          className={cn(
            "mt-12 grid grid-cols-1 gap-10",
            hasWork && hasEducation ? "lg:grid-cols-2" : "max-w-3xl"
          )}
        >
          {hasWork ? (
            <div>
              <div className="mb-6 flex items-center gap-2 text-sm font-medium text-foreground">
                <Icon
                  name="briefcase"
                  size={16}
                  className="text-muted-foreground"
                />
                <span>Work experience</span>
              </div>
              <TimelineList entries={work} label="Work experience timeline" />
            </div>
          ) : null}

          {hasEducation ? (
            <div>
              <div className="mb-6 flex items-center gap-2 text-sm font-medium text-foreground">
                <Icon
                  name="graduation-cap"
                  size={16}
                  className="text-muted-foreground"
                />
                <span>Academic background</span>
              </div>
              <TimelineList entries={education} label="Education timeline" />
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
