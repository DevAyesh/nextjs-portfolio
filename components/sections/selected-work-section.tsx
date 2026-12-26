"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { Icon } from "@/components/shared/icon";
import { SectionHeading } from "@/components/shared/section-heading";
import { SpotlightCard } from "@/components/shared/spotlight-card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type { Project } from "@/content/schemas";
import { getIconLabel } from "@/lib/icons";
import { MOTION_DURATION, MOTION_EASE } from "@/lib/motion";

export interface SelectedWorkSectionProps {
  projects: Project[];
  caseStudyRoutesEnabled?: boolean;
}

interface ProjectActionsProps {
  project: Project;
  caseStudyRoutesEnabled: boolean;
}

function ProjectActions({
  project,
  caseStudyRoutesEnabled,
}: ProjectActionsProps) {
  const hasLinks =
    caseStudyRoutesEnabled || Boolean(project.live) || Boolean(project.repo);
  if (!hasLinks) return null;

  return (
    <div className="mt-6 flex flex-wrap items-center gap-2 border-t border-border pt-4">
      {caseStudyRoutesEnabled ? (
        <Button size="sm" asChild>
          <Link href={`/projects/${project.slug}`}>
            <span>Case study</span>
            <Icon name="arrow-right" size={16} />
          </Link>
        </Button>
      ) : null}

      {project.live ? (
        <Button
          variant={caseStudyRoutesEnabled ? "secondary" : "default"}
          size="sm"
          asChild
        >
          <a href={project.live} target="_blank" rel="noopener noreferrer">
            <Icon name="external-link" size={16} />
            <span>Live demo</span>
          </a>
        </Button>
      ) : null}

      {project.repo ? (
        <Button variant="outline" size="sm" asChild>
          <a href={project.repo} target="_blank" rel="noopener noreferrer">
            <Icon name="github" size={16} />
            <span>Source code</span>
          </a>
        </Button>
      ) : null}
    </div>
  );
}

export function SelectedWorkSection({
  projects,
  caseStudyRoutesEnabled = false,
}: SelectedWorkSectionProps) {
  const [showAll, setShowAll] = useState(false);
  const prefersReduced = useReducedMotion();

  const featured = projects.filter((project) => project.featured);
  const rest = projects.filter((project) => !project.featured);
  const leadProject = featured[0];
  const secondaryFeatured = featured.slice(1);

  return (
    <section
      id="work"
      aria-labelledby="work-heading"
      className="mx-auto max-w-6xl px-6 py-20 sm:px-8 sm:py-24"
    >
      <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <SectionHeading
          id="work-heading"
          eyebrow="Selected work"
          titleBefore="Selected engineering work"
          description="Full-stack web apps, AWS cloud deployments, backend APIs, and machine learning systems."
        />

        {rest.length > 0 ? (
          <Button
            type="button"
            variant="outline"
            size="sm"
            aria-expanded={showAll}
            aria-controls="more-projects-grid"
            onClick={() => setShowAll((prev) => !prev)}
            className="w-fit shrink-0 tabular-nums"
          >
            <span>
              {showAll
                ? "Show featured only"
                : `View all projects (${projects.length})`}
            </span>
            <Icon
              name={showAll ? "chevron-up" : "chevron-down"}
              size={16}
            />
          </Button>
        ) : null}
      </div>

      <div className="mt-12 space-y-6">
        {leadProject ? (
          <motion.article
            initial={prefersReduced ? false : { opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{
              duration: prefersReduced ? 0 : MOTION_DURATION.normal,
              ease: MOTION_EASE,
            }}
          >
            <SpotlightCard>
              <div className="grid grid-cols-1 lg:grid-cols-12">
                <div className="flex items-center justify-center border-b border-border bg-surface-elevated p-3 lg:col-span-7 lg:border-r lg:border-b-0">
                  <div className="relative aspect-[16/9] w-full overflow-hidden rounded-sm border border-border bg-background">
                    {leadProject.images[0] ? (
                      <Image
                        src={leadProject.images[0].src}
                        alt={leadProject.images[0].alt}
                        fill
                        sizes="(max-width: 1024px) 100vw, 640px"
                        className="object-contain"
                      />
                    ) : null}
                  </div>
                </div>

                <div className="flex flex-col justify-between p-6 lg:col-span-5">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <Badge variant="accent">Featured</Badge>
                      {leadProject.tags.map((tag) => (
                        <Badge key={tag} variant="outline">
                          {tag}
                        </Badge>
                      ))}
                    </div>

                    <h3 className="mt-4 text-xl font-medium text-card-foreground">
                      {leadProject.title}
                    </h3>

                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
                      {leadProject.description}
                    </p>

                    <ul
                      aria-label="Technologies used"
                      className="mt-6 flex flex-wrap gap-2"
                    >
                      {leadProject.stack.map((iconKey) => (
                        <li
                          key={iconKey}
                          className="inline-flex items-center gap-2 rounded-sm border border-border bg-surface-elevated px-2.5 py-1 text-xs text-muted-foreground"
                        >
                          <Icon name={iconKey} size={16} />
                          <span>{getIconLabel(iconKey)}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <ProjectActions
                    project={leadProject}
                    caseStudyRoutesEnabled={caseStudyRoutesEnabled}
                  />
                </div>
              </div>
            </SpotlightCard>
          </motion.article>
        ) : null}

        {secondaryFeatured.length > 0 ? (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {secondaryFeatured.map((project, index) => {
              const primaryImage = project.images[0];
              const highlightMetric = project.caseStudy.metrics?.[0];

              return (
                <motion.article
                  key={project.slug}
                  initial={prefersReduced ? false : { opacity: 0, y: 8 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: "some" }}
                  transition={{
                    duration: prefersReduced ? 0 : MOTION_DURATION.normal,
                    delay: prefersReduced ? 0 : index * 0.05,
                    ease: MOTION_EASE,
                  }}
                >
                  <SpotlightCard className="h-full">
                    <div className="flex h-full flex-col">
                      <div className="border-b border-border bg-surface-elevated p-3">
                        <div className="relative aspect-[16/9] w-full overflow-hidden rounded-sm border border-border bg-background">
                          {primaryImage ? (
                            <Image
                              src={primaryImage.src}
                              alt={primaryImage.alt}
                              fill
                              sizes="(max-width: 768px) 100vw, 540px"
                              className="object-contain"
                            />
                          ) : null}
                        </div>
                      </div>

                      <div className="flex flex-1 flex-col justify-between p-6">
                        <div>
                          <div className="flex flex-wrap items-center gap-2">
                            {highlightMetric ? (
                              <Badge variant="accent" className="tabular-nums">
                                {highlightMetric}
                              </Badge>
                            ) : null}
                            {project.tags.map((tag) => (
                              <Badge key={tag} variant="outline">
                                {tag}
                              </Badge>
                            ))}
                          </div>

                          <h3 className="mt-4 text-lg font-medium text-card-foreground">
                            {project.title}
                          </h3>

                          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                            {project.summary}
                          </p>

                          <ul
                            aria-label="Technologies used"
                            className="mt-5 flex flex-wrap gap-2"
                          >
                            {project.stack.map((iconKey) => (
                              <li
                                key={iconKey}
                                className="inline-flex items-center gap-2 rounded-sm border border-border bg-surface-elevated px-2.5 py-1 text-xs text-muted-foreground"
                              >
                                <Icon name={iconKey} size={16} />
                                <span>{getIconLabel(iconKey)}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <ProjectActions
                          project={project}
                          caseStudyRoutesEnabled={caseStudyRoutesEnabled}
                        />
                      </div>
                    </div>
                  </SpotlightCard>
                </motion.article>
              );
            })}
          </div>
        ) : null}
      </div>

      {rest.length > 0 && showAll ? (
        <div
          id="more-projects-grid"
          className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          {rest.map((project, index) => {
            const primaryImage = project.images[0];
            return (
              <motion.article
                key={project.slug}
                initial={prefersReduced ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: prefersReduced ? 0 : MOTION_DURATION.normal,
                  delay: prefersReduced ? 0 : index * 0.05,
                  ease: MOTION_EASE,
                }}
              >
                <SpotlightCard className="h-full">
                  <div className="flex h-full flex-col">
                    <div className="border-b border-border bg-surface-elevated p-3">
                      <div className="relative aspect-[16/9] w-full overflow-hidden rounded-sm border border-border bg-background">
                        {primaryImage ? (
                          <Image
                            src={primaryImage.src}
                            alt={primaryImage.alt}
                            fill
                            sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 350px"
                            className="object-contain"
                          />
                        ) : null}
                      </div>
                    </div>

                    <div className="flex flex-1 flex-col justify-between p-6">
                      <div>
                        <div className="flex flex-wrap gap-2">
                          {project.tags.slice(0, 2).map((tag) => (
                            <Badge key={tag} variant="outline">
                              {tag}
                            </Badge>
                          ))}
                        </div>

                        <h3 className="mt-4 text-lg font-medium text-card-foreground">
                          {project.title}
                        </h3>

                        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                          {project.summary}
                        </p>

                        <ul
                          aria-label="Technologies used"
                          className="mt-5 flex flex-wrap gap-2"
                        >
                          {project.stack.map((iconKey) => (
                            <li
                              key={iconKey}
                              className="inline-flex items-center gap-2 rounded-sm border border-border bg-surface-elevated px-2.5 py-1 text-xs text-muted-foreground"
                            >
                              <Icon name={iconKey} size={16} />
                              <span>{getIconLabel(iconKey)}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <ProjectActions
                        project={project}
                        caseStudyRoutesEnabled={caseStudyRoutesEnabled}
                      />
                    </div>
                  </div>
                </SpotlightCard>
              </motion.article>
            );
          })}
        </div>
      ) : null}
    </section>
  );
}
