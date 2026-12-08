"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { Icon } from "@/components/shared/icon";
import { SectionHeading } from "@/components/shared/section-heading";
import { SpotlightCard } from "@/components/shared/spotlight-card";
import { TiltCard } from "@/components/shared/tilt-card";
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
  const hasLinks = caseStudyRoutesEnabled || Boolean(project.live) || Boolean(project.repo);
  if (!hasLinks) return null;

  return (
    <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-border pt-4">
      {caseStudyRoutesEnabled ? (
        <Button size="sm" asChild>
          <Link href={`/projects/${project.slug}`}>
            <span>Case study</span>
            <Icon name="arrow-right" size={14} />
          </Link>
        </Button>
      ) : null}

      {project.live ? (
        <Button variant={caseStudyRoutesEnabled ? "secondary" : "default"} size="sm" asChild>
          <a href={project.live} target="_blank" rel="noopener noreferrer">
            <Icon name="external-link" size={14} />
            <span>Live demo</span>
          </a>
        </Button>
      ) : null}

      {project.repo ? (
        <Button variant="outline" size="sm" asChild>
          <a href={project.repo} target="_blank" rel="noopener noreferrer">
            <Icon name="github" size={14} colorizeOnHover={false} />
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
      className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24"
    >
      <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <SectionHeading
          id="work-heading"
          eyebrow="Selected work"
          titleBefore="Projects built for"
          titleAccent="production"
          titleAfter="and scale"
          description="Full-stack web apps, cloud infrastructure deployments, backend APIs, and machine learning systems."
        />

        {rest.length > 0 ? (
          <Button
            type="button"
            variant="outline"
            size="sm"
            aria-expanded={showAll}
            aria-controls="more-projects-grid"
            onClick={() => setShowAll((prev) => !prev)}
            className="w-fit shrink-0"
          >
            <span>
              {showAll
                ? "Show featured only"
                : `View all projects (${projects.length})`}
            </span>
            <Icon
              name={showAll ? "chevron-up" : "chevron-down"}
              size={15}
            />
          </Button>
        ) : null}
      </div>

      <div className="mt-10 space-y-6">
        {leadProject ? (
          <motion.article
            initial={prefersReduced ? false : { y: 14 }}
            whileInView={{ y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{
              duration: prefersReduced ? 0 : MOTION_DURATION.normal,
              ease: MOTION_EASE,
            }}
          >
            <TiltCard>
              <SpotlightCard className="group/card">
                <div className="grid grid-cols-1 lg:grid-cols-12">
                  <div className="flex items-center justify-center border-b border-border bg-surface-elevated p-4 sm:p-5 lg:col-span-7 lg:border-r lg:border-b-0">
                    <div className="relative aspect-[16/9] w-full overflow-hidden rounded-md border border-border bg-background/60">
                      {leadProject.images[0] ? (
                        <Image
                          src={leadProject.images[0].src}
                          alt={leadProject.images[0].alt}
                          fill
                          sizes="(max-width: 1024px) 100vw, 640px"
                          className="object-contain transition-transform duration-500 group-hover/card:scale-[1.015] motion-reduce:transform-none"
                        />
                      ) : null}
                    </div>
                  </div>

                  <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-5">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <Badge variant="accent">Featured</Badge>
                        {leadProject.tags.map((tag) => (
                          <Badge key={tag} variant="outline">
                            {tag}
                          </Badge>
                        ))}
                      </div>

                      <h3 className="mt-4 text-xl font-semibold text-card-foreground sm:text-2xl">
                        {leadProject.title}
                      </h3>

                      <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
                        {leadProject.description}
                      </p>

                      <ul
                        aria-label="Technologies used"
                        className="mt-5 flex flex-wrap gap-2"
                      >
                        {leadProject.stack.map((iconKey) => (
                          <li
                            key={iconKey}
                            className="group inline-flex items-center gap-1.5 rounded-sm border border-border bg-surface-elevated px-2.5 py-1 text-xs text-muted-foreground transition-colors hover:border-border-strong hover:text-foreground"
                          >
                            <Icon name={iconKey} size={14} />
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
            </TiltCard>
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
                  initial={prefersReduced ? false : { y: 14 }}
                  whileInView={{ y: 0 }}
                  viewport={{ once: true, amount: "some" }}
                  transition={{
                    duration: prefersReduced ? 0 : MOTION_DURATION.normal,
                    delay: prefersReduced ? 0 : index * 0.08,
                    ease: MOTION_EASE,
                  }}
                >
                  <TiltCard>
                    <SpotlightCard className="group/card h-full">
                      <div className="flex h-full flex-col">
                        <div className="border-b border-border bg-surface-elevated p-3">
                          <div className="relative aspect-[16/9] w-full overflow-hidden rounded-sm border border-border bg-background/60">
                            {primaryImage ? (
                              <Image
                                src={primaryImage.src}
                                alt={primaryImage.alt}
                                fill
                                sizes="(max-width: 768px) 100vw, 540px"
                                className="object-contain transition-transform duration-500 group-hover/card:scale-[1.015] motion-reduce:transform-none"
                              />
                            ) : null}
                          </div>
                        </div>

                        <div className="flex flex-1 flex-col justify-between p-6">
                          <div>
                            <div className="flex flex-wrap items-center gap-2">
                              {highlightMetric ? (
                                <Badge variant="accent">
                                  {highlightMetric}
                                </Badge>
                              ) : null}
                              {project.tags.map((tag) => (
                                <Badge key={tag} variant="outline">
                                  {tag}
                                </Badge>
                              ))}
                            </div>

                            <h3 className="mt-4 text-xl font-semibold text-card-foreground">
                              {project.title}
                            </h3>

                            <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                              {project.summary}
                            </p>

                            <ul
                              aria-label="Technologies used"
                              className="mt-5 flex flex-wrap gap-2"
                            >
                              {project.stack.map((iconKey) => (
                                <li
                                  key={iconKey}
                                  className="group inline-flex items-center gap-1.5 rounded-sm border border-border bg-surface-elevated px-2.5 py-1 text-xs text-muted-foreground transition-colors hover:border-border-strong hover:text-foreground"
                                >
                                  <Icon name={iconKey} size={14} />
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
                  </TiltCard>
                </motion.article>
              );
            })}
          </div>
        ) : null}
      </div>

      {rest.length > 0 && showAll ? (
        <div
          id="more-projects-grid"
          className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3"
        >
          {rest.map((project, index) => {
            const primaryImage = project.images[0];
            return (
              <motion.article
                key={project.slug}
                initial={prefersReduced ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: prefersReduced ? 0 : MOTION_DURATION.fast,
                  delay: prefersReduced ? 0 : index * 0.05,
                  ease: MOTION_EASE,
                }}
              >
                <SpotlightCard className="group/card h-full">
                  <div className="flex h-full flex-col">
                    <div className="border-b border-border bg-surface-elevated p-2.5">
                      <div className="relative aspect-[16/9] w-full overflow-hidden rounded-sm border border-border bg-background/60">
                        {primaryImage ? (
                          <Image
                            src={primaryImage.src}
                            alt={primaryImage.alt}
                            fill
                            sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 350px"
                            className="object-contain transition-transform duration-500 group-hover/card:scale-[1.015] motion-reduce:transform-none"
                          />
                        ) : null}
                      </div>
                    </div>

                    <div className="flex flex-1 flex-col justify-between p-5">
                      <div>
                        <div className="flex flex-wrap gap-1.5">
                          {project.tags.slice(0, 2).map((tag) => (
                            <Badge key={tag} variant="outline">
                              {tag}
                            </Badge>
                          ))}
                        </div>

                        <h3 className="mt-3 text-lg font-semibold text-card-foreground">
                          {project.title}
                        </h3>

                        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                          {project.summary}
                        </p>

                        <ul
                          aria-label="Technologies used"
                          className="mt-4 flex flex-wrap gap-1.5"
                        >
                          {project.stack.map((iconKey) => (
                            <li
                              key={iconKey}
                              className="group inline-flex items-center gap-1 rounded-sm border border-border bg-surface-elevated px-2 py-1 text-xs text-muted-foreground transition-colors hover:border-border-strong hover:text-foreground"
                            >
                              <Icon name={iconKey} size={13} />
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
