"use client";

import { useCallback, useId, useRef, useState, type KeyboardEvent } from "react";
import { motion, useReducedMotion } from "motion/react";
import { Icon } from "@/components/shared/icon";
import { SectionHeading } from "@/components/shared/section-heading";
import { SpotlightCard } from "@/components/shared/spotlight-card";
import { TechMarquee } from "@/components/shared/tech-marquee";
import { Badge } from "@/components/ui/badge";
import type {
  Skill,
  SkillCategoryId,
  SkillFilterTabId,
  SkillsContent,
} from "@/content/schemas";
import { MOTION_DURATION, MOTION_EASE } from "@/lib/motion";
import { cn } from "@/lib/utils";

export interface SkillsSectionProps {
  data: SkillsContent;
}

const BENTO_ORDER: SkillCategoryId[] = [
  "frontend",
  "ml",
  "backend",
  "database",
  "devops",
];

function getBentoSpanClasses(
  categoryId: SkillCategoryId,
  isFilteredSingle: boolean
): string {
  if (isFilteredSingle) {
    return "md:col-span-2 lg:col-span-3";
  }

  switch (categoryId) {
    case "frontend":
    case "backend":
      return "md:col-span-2 lg:col-span-2";
    case "ml":
      return "md:col-span-1 lg:col-span-1 lg:row-span-2";
    case "database":
      return "md:col-span-1 lg:col-span-1";
    case "devops":
      return "md:col-span-2 lg:col-span-2";
  }
}

function SkillChip({ skill }: { skill: Skill }) {
  const tooltipId = useId();
  const usedInLabel = `Used in: ${skill.usedIn.join(", ")}`;

  return (
    <li className="relative">
      <button
        type="button"
        aria-describedby={tooltipId}
        className="group peer inline-flex cursor-default items-center gap-2 rounded-sm border border-border bg-surface-elevated px-3 py-1.5 text-sm text-foreground transition-colors hover:border-border-strong hover:bg-surface-hover focus-visible:border-border-strong"
      >
        <Icon name={skill.icon} size={15} className="text-muted-foreground" />
        <span>{skill.name}</span>
      </button>

      <span
        id={tooltipId}
        role="tooltip"
        className="pointer-events-none absolute bottom-full left-0 z-30 mb-2 hidden max-w-[calc(100vw-3rem)] truncate whitespace-nowrap rounded-sm border border-border-strong bg-popover px-2.5 py-1 font-mono text-[11px] text-popover-foreground shadow-elevated peer-hover:block peer-focus-visible:block sm:left-1/2 sm:-translate-x-1/2"
      >
        {usedInLabel}
      </span>
    </li>
  );
}

export function SkillsSection({ data }: SkillsSectionProps) {
  const [activeTab, setActiveTab] = useState<SkillFilterTabId>("all");
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const prefersReduced = useReducedMotion();

  const coreSkills = data.skills.filter((skill) => skill.featured);
  const devopsSkills = data.skills.filter(
    (skill) => skill.category === "devops"
  );

  const orderedCategories = BENTO_ORDER.map((id) =>
    data.categories.find((cat) => cat.id === id)
  ).filter((cat): cat is NonNullable<typeof cat> => cat !== undefined);

  const visibleCategories =
    activeTab === "all"
      ? orderedCategories
      : orderedCategories.filter((cat) => cat.id === activeTab);

  const handleTabKeyDown = useCallback(
    (event: KeyboardEvent<HTMLButtonElement>, currentIndex: number) => {
      const total = data.filterTabs.length;
      let nextIndex = currentIndex;

      if (event.key === "ArrowRight") {
        nextIndex = (currentIndex + 1) % total;
      } else if (event.key === "ArrowLeft") {
        nextIndex = (currentIndex - 1 + total) % total;
      } else if (event.key === "Home") {
        nextIndex = 0;
      } else if (event.key === "End") {
        nextIndex = total - 1;
      } else {
        return;
      }

      event.preventDefault();
      const nextTab = data.filterTabs[nextIndex];
      if (!nextTab) return;
      setActiveTab(nextTab.id);
      tabRefs.current[nextIndex]?.focus();
    },
    [data.filterTabs]
  );

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="border-t border-border"
    >
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
        <SectionHeading
          id="skills-heading"
          eyebrow="Technical stack"
          titleBefore="Tools I rely on to"
          titleAccent="ship"
          titleAfter="software"
          description="Daily technologies across frontend interfaces, backend APIs, relational and document databases, machine learning, and cloud tooling."
        />

        {/* Core strip */}
        <div className="mt-10" aria-label="Core daily skills">
          <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {coreSkills.map((skill) => (
              <li key={skill.name}>
                <SpotlightCard className="group h-full p-4">
                  <div className="flex flex-col gap-3">
                    <span className="inline-flex size-9 items-center justify-center rounded-sm border border-border bg-surface-elevated text-muted-foreground">
                      <Icon name={skill.icon} size={20} />
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-card-foreground">
                        {skill.name}
                      </p>
                      <p className="mt-0.5 font-mono text-[11px] text-accent-text">
                        {skill.level}
                      </p>
                    </div>
                  </div>
                </SpotlightCard>
              </li>
            ))}
          </ul>
        </div>

        {/* ARIA Filter Tabs */}
        <div className="mt-10 flex flex-wrap items-center justify-between gap-4">
          <div
            role="tablist"
            aria-label="Filter skills by category"
            className="inline-flex flex-wrap items-center gap-1 rounded-md border border-border bg-surface-elevated p-1 shadow-card"
          >
            {data.filterTabs.map((tab, index) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  ref={(el) => {
                    tabRefs.current[index] = el;
                  }}
                  type="button"
                  role="tab"
                  id={`skills-tab-${tab.id}`}
                  aria-selected={isActive}
                  aria-controls="skills-tabpanel"
                  tabIndex={isActive ? 0 : -1}
                  onClick={() => setActiveTab(tab.id)}
                  onKeyDown={(event) => handleTabKeyDown(event, index)}
                  className={cn(
                    "cursor-pointer rounded-sm px-3 py-1.5 text-xs font-medium transition-colors sm:text-sm",
                    isActive
                      ? "bg-accent text-accent-foreground"
                      : "text-muted-foreground hover:bg-surface-hover hover:text-foreground"
                  )}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <p className="font-mono text-xs text-muted-foreground">
            Hover or focus any chip to see project usage
          </p>
        </div>

        {/* Asymmetric Bento Grid */}
        <div
          id="skills-tabpanel"
          role="tabpanel"
          aria-labelledby={`skills-tab-${activeTab}`}
          className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3"
        >
          {visibleCategories.map((category) => {
            const categorySkills = data.skills.filter(
              (skill) => skill.category === category.id
            );
            const isFilteredSingle = activeTab !== "all";

            return (
              <motion.div
                key={category.id}
                layout={!prefersReduced}
                initial={false}
                transition={{
                  duration: prefersReduced ? 0 : MOTION_DURATION.fast,
                  ease: MOTION_EASE,
                }}
                className={getBentoSpanClasses(category.id, isFilteredSingle)}
              >
                <SpotlightCard className="h-full overflow-visible p-6">
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5">
                      <span className="inline-flex size-8 items-center justify-center rounded-sm border border-border bg-surface-elevated text-accent-text">
                        <Icon name={category.icon} size={16} />
                      </span>
                      <h3 className="text-base font-semibold text-card-foreground">
                        {category.label}
                      </h3>
                    </div>
                    <Badge variant="outline" className="font-mono text-[11px]">
                      {categorySkills.length}
                    </Badge>
                  </div>

                  <ul
                    aria-label={`${category.label} skills`}
                    className="mt-5 flex flex-wrap gap-2"
                  >
                    {categorySkills.map((skill) => (
                      <SkillChip key={skill.name} skill={skill} />
                    ))}
                  </ul>
                </SpotlightCard>
              </motion.div>
            );
          })}
        </div>

        {/* Currently learning row */}
        {data.learningSkills.length > 0 ? (
          <div
            aria-label="Currently learning"
            className="mt-6 flex flex-col gap-3 rounded-lg border border-dashed border-border-strong bg-surface-elevated/55 p-5 sm:flex-row sm:items-center sm:justify-between"
          >
            <div className="flex items-center gap-2.5">
              <span
                aria-hidden="true"
                className="size-2 rounded-full bg-accent"
              />
              <span className="text-sm font-medium text-foreground">
                Currently learning
              </span>
            </div>

            <ul className="flex flex-wrap items-center gap-2">
              {data.learningSkills.map((item) => (
                <li
                  key={item.name}
                  className="group inline-flex items-center gap-2 rounded-sm border border-border bg-card px-3 py-1.5 text-sm text-foreground shadow-card"
                >
                  <Icon
                    name={item.icon}
                    size={15}
                    className="text-muted-foreground"
                  />
                  <span>{item.name}</span>
                </li>
              ))}
            </ul>
          </div>
        ) : null}

        {/* Tools & DevOps pure CSS marquee (static grid under reduced motion & mobile) */}
        <TechMarquee skills={devopsSkills} />
      </div>
    </section>
  );
}
