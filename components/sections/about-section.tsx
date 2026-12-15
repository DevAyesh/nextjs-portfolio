import Image from "next/image";
import { Icon } from "@/components/shared/icon";
import { SectionHeading } from "@/components/shared/section-heading";
import { SpotlightCard } from "@/components/shared/spotlight-card";
import type { ProcessStep } from "@/content/schemas";
import { site } from "@/content/site";

export interface AboutSectionProps {
  processSteps: ProcessStep[];
}

export function AboutSection({ processSteps }: AboutSectionProps) {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="border-t border-border bg-surface-elevated/35"
    >
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
        <SectionHeading
          id="about-heading"
          eyebrow={site.about.heading}
          titleBefore="Practical engineering,"
          titleAccent="clear"
          titleAfter="architecture"
        />

        <div className="mt-10 grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          <div className="flex justify-center lg:col-span-4 lg:justify-start">
            <div className="relative aspect-[4/5] w-full max-w-[260px] overflow-hidden rounded-xl border border-border-strong bg-card shadow-elevated sm:max-w-[300px] lg:max-w-none">
              <Image
                src={site.avatar.about.src}
                alt={site.avatar.about.alt}
                fill
                sizes="(max-width: 640px) 260px, (max-width: 1024px) 300px, 340px"
                className="object-cover object-top"
              />
            </div>
          </div>

          <div className="space-y-5 lg:col-span-8">
            <SpotlightCard className="p-6 sm:p-8">
              <p className="max-w-[68ch] text-base leading-relaxed text-foreground sm:text-lg">
                {site.about.bio}
              </p>
            </SpotlightCard>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              {site.about.highlights.map((item) => (
                <div
                  key={item.label}
                  className="rounded-lg border border-border bg-card p-5 shadow-card"
                >
                  <p className="font-mono text-xs text-muted-foreground">
                    {item.label}
                  </p>
                  <p className="mt-2 text-lg font-semibold text-card-foreground">
                    {item.value}
                  </p>
                  {item.detail ? (
                    <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                      {item.detail}
                    </p>
                  ) : null}
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-14">
          <div className="mb-5 flex items-baseline justify-between gap-4">
            <h3 className="text-base font-semibold text-foreground sm:text-lg">
              How I build
            </h3>
            <span className="font-mono text-xs text-muted-foreground">
              4-stage workflow
            </span>
          </div>

          <ol className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {processSteps.map((step) => (
              <li key={step.step} className="h-full">
                <SpotlightCard className="h-full p-5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs font-medium text-accent-text">
                      {step.step}
                    </span>
                    <span className="inline-flex size-8 items-center justify-center rounded-sm border border-border bg-surface-elevated text-muted-foreground">
                      <Icon name={step.icon} size={15} />
                    </span>
                  </div>
                  <h4 className="mt-4 text-base font-semibold text-card-foreground">
                    {step.title}
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {step.summary}
                  </p>
                </SpotlightCard>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
