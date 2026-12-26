"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import type { Project } from "@/content/schemas";
import { getIconLabel } from "@/lib/icons";

export interface SelectedWorkSectionProps {
  projects: Project[];
  caseStudyRoutesEnabled?: boolean;
}

export function SelectedWorkSection({
  projects,
  caseStudyRoutesEnabled = false,
}: SelectedWorkSectionProps) {
  const [showAll, setShowAll] = useState(false);

  const featured = projects.filter((project) => project.featured);
  const rest = projects.filter((project) => !project.featured);
  const visibleProjects = showAll ? projects : featured;

  return (
    <section
      id="work"
      aria-labelledby="work-heading"
      className="mx-auto max-w-5xl px-6 py-20 sm:px-8 sm:py-24"
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="max-w-2xl">
          <h2
            id="work-heading"
            className="font-heading text-[clamp(1.75rem,2.5vw+0.85rem,2.5rem)] leading-[1.12] font-medium tracking-[-0.025em] text-foreground"
          >
            Projects
          </h2>
          <p className="mt-3 text-base leading-relaxed text-muted-foreground">
            Selected web applications, cloud deployments, APIs, and machine
            learning systems.
          </p>
        </div>

        {rest.length > 0 ? (
          <Button
            type="button"
            variant="outline"
            size="sm"
            aria-expanded={showAll}
            aria-controls="projects-list"
            onClick={() => setShowAll((prev) => !prev)}
            className="w-fit shrink-0"
          >
            {showAll
              ? "Show featured only"
              : `Show all projects (${projects.length})`}
          </Button>
        ) : null}
      </div>

      <ol id="projects-list" className="mt-12 divide-y divide-border border-t border-border">
        {visibleProjects.map((project) => {
          const primaryImage = project.images[0];
          const stackNames = project.stack.map(getIconLabel).join(", ");
          const metric = project.caseStudy.metrics?.[0];

          return (
            <li key={project.slug} className="py-12 first:pt-12 last:pb-0 sm:py-16">
              <article>
                <div className="flex flex-col gap-3 sm:flex-row sm:items-baseline sm:justify-between">
                  <h3 className="font-heading text-2xl leading-snug font-medium text-foreground">
                    {project.title}
                  </h3>

                  <div className="flex flex-wrap items-center gap-5 text-sm">
                    {caseStudyRoutesEnabled ? (
                      <Link
                        href={`/projects/${project.slug}`}
                        className="font-medium text-accent-text underline-offset-4 hover:underline"
                      >
                        Case study
                      </Link>
                    ) : null}

                    {project.live ? (
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-medium text-accent-text underline-offset-4 hover:underline"
                      >
                        Live demo
                      </a>
                    ) : null}

                    {project.repo ? (
                      <a
                        href={project.repo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-medium text-foreground underline-offset-4 hover:underline"
                      >
                        Source code
                      </a>
                    ) : null}
                  </div>
                </div>

                {primaryImage ? (
                  <div className="mt-6 relative aspect-[16/9] w-full overflow-hidden rounded-lg border border-border bg-surface-elevated">
                    <Image
                      src={primaryImage.src}
                      alt={primaryImage.alt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 960px"
                      className="object-contain"
                    />
                  </div>
                ) : null}

                <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-10">
                  <div>
                    <h4 className="text-sm font-medium text-foreground">
                      Problem
                    </h4>
                    <p className="mt-2 text-base leading-relaxed text-muted-foreground">
                      {project.caseStudy.problem}
                    </p>
                  </div>

                  <div>
                    <h4 className="text-sm font-medium text-foreground">
                      What I built
                    </h4>
                    <p className="mt-2 text-base leading-relaxed text-muted-foreground">
                      {project.caseStudy.approach}
                    </p>
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap items-baseline justify-between gap-4 text-sm text-muted-foreground">
                  <p>{stackNames}</p>
                  {metric ? (
                    <p className="font-medium text-foreground">{metric}</p>
                  ) : null}
                </div>
              </article>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
