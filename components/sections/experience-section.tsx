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
              "absolute top-6 -left-[31px] size-3 rounded-full border-2 border-background sm:-left-[39px]",
              entry.current
                ? "bg-accent ring-4 ring-accent-soft"
                : "bg-border-strong"
            )}
          />

          <SpotlightCard className="p-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-mono text-xs font-medium text-accent-text">
                {entry.period}
              </span>
              {entry.current ? (
                <Badge variant="accent">Current</Badge>
              ) : null}
            </div>

            <h3 className="mt-2 text-lg font-semibold text-card-foreground">
              {entry.title}
            </h3>

            <p className="mt-1 text-sm font-medium text-muted-foreground">
              {entry.organization}
              {entry.location ? `, ${entry.location}` : ""}
            </p>

            {entry.description ? (
              <p className="mt-3 max-w-[68ch] text-sm leading-relaxed text-muted-foreground">
                {entry.description}
              </p>
            ) : null}

            {entry.highlights && entry.highlights.length > 0 ? (
              <ul className="mt-3 space-y-1.5 text-sm text-muted-foreground">
                {entry.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span
                      aria-hidden="true"
                      className="mt-2 size-1.5 shrink-0 rounded-full bg-accent"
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
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
        <SectionHeading
          id="experience-heading"
          eyebrow={hasWork ? "Background" : "Education"}
          titleBefore={hasWork ? "Experience and" : "Academic"}
          titleAccent={hasWork ? "education" : "foundation"}
          description={
            hasWork
              ? "Engineering roles alongside formal information technology studies."
              : "Academic background in information technology and engineering fundamentals."
          }
        />

        <div
          className={cn(
            "mt-10 grid grid-cols-1 gap-10",
            hasWork && hasEducation ? "lg:grid-cols-2" : "max-w-3xl"
          )}
        >
          {hasWork ? (
            <div>
              <div className="mb-5 flex items-center gap-2 text-sm font-semibold text-foreground">
                <Icon
                  name="briefcase"
                  size={16}
                  className="text-accent-text"
                />
                <span>Work experience</span>
              </div>
              <TimelineList entries={work} label="Work experience timeline" />
            </div>
          ) : null}

          {hasEducation ? (
            <div>
              <div className="mb-5 flex items-center gap-2 text-sm font-semibold text-foreground">
                <Icon
                  name="graduation-cap"
                  size={16}
                  className="text-accent-text"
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
