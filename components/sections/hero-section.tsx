import Image from "next/image";
import { Button } from "@/components/ui/button";
import type { Project } from "@/content/schemas";
import { site } from "@/content/site";

export interface HeroSectionProps {
  resumeHref?: string;
  leadProject?: Project;
}

export function HeroSection({ resumeHref, leadProject }: HeroSectionProps) {
  const secondaryAction = resumeHref
    ? {
        href: resumeHref,
        label: site.hero.secondaryCta.label,
        external: resumeHref.endsWith(".pdf"),
      }
    : {
        href: site.emailHref,
        label: "Email me",
        external: false,
      };

  const fullHeadline = [
    site.hero.headline.before,
    site.hero.headline.accent,
    site.hero.headline.after,
  ]
    .filter(Boolean)
    .join(" ");

  const leadImage = leadProject?.images[0];

  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="border-b border-border"
    >
      <div className="mx-auto max-w-5xl px-6 pt-16 pb-20 sm:px-8 sm:pt-24 sm:pb-24">
        <div className="max-w-2xl">
          <p className="text-base text-muted-foreground">{site.name}</p>

          <h1
            id="hero-heading"
            className="mt-3 font-heading text-[clamp(2.25rem,4.5vw+0.75rem,3.75rem)] leading-[1.06] font-medium tracking-[-0.03em] text-foreground"
          >
            {fullHeadline}
          </h1>

          <p className="mt-5 max-w-[38rem] text-lg leading-relaxed text-muted-foreground">
            {site.hero.subheadline}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Button size="lg" asChild>
              <a href={site.hero.primaryCta.href}>
                {site.hero.primaryCta.label}
              </a>
            </Button>

            <Button variant="outline" size="lg" asChild>
              <a
                href={secondaryAction.href}
                target={secondaryAction.external ? "_blank" : undefined}
                rel={
                  secondaryAction.external ? "noopener noreferrer" : undefined
                }
              >
                {secondaryAction.label}
              </a>
            </Button>
          </div>
        </div>

        {leadProject && leadImage ? (
          <figure className="mt-12 sm:mt-16">
            <div className="relative aspect-[16/9] w-full overflow-hidden rounded-lg border border-border bg-surface-elevated">
              <Image
                src={leadImage.src}
                alt={leadImage.alt}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 960px"
                className="object-cover object-top"
              />
            </div>
            <figcaption className="mt-3 flex flex-wrap items-baseline justify-between gap-4 text-sm text-muted-foreground">
              <span>{leadProject.title}</span>
              <span className="flex items-center gap-5">
                {leadProject.live ? (
                  <a
                    href={leadProject.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-accent-text underline-offset-4 hover:underline"
                  >
                    Live demo
                  </a>
                ) : null}
                {leadProject.repo ? (
                  <a
                    href={leadProject.repo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-foreground underline-offset-4 hover:underline"
                  >
                    Source code
                  </a>
                ) : null}
              </span>
            </figcaption>
          </figure>
        ) : null}
      </div>
    </section>
  );
}
