import Image from "next/image";
import { Icon } from "@/components/shared/icon";
import { Button } from "@/components/ui/button";
import { site } from "@/content/site";

export interface HeroSectionProps {
  resumeHref?: string;
}

export function HeroSection({ resumeHref }: HeroSectionProps) {
  const secondaryAction = resumeHref
    ? {
        href: resumeHref,
        label: site.hero.secondaryCta.label,
        icon: site.hero.secondaryCta.icon,
        external: resumeHref.endsWith(".pdf"),
      }
    : {
        href: site.emailHref,
        label: "Email me",
        icon: "mail" as const,
        external: false,
      };

  const fullHeadline = [
    site.hero.headline.before,
    site.hero.headline.accent,
    site.hero.headline.after,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="border-b border-border"
    >
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-6 pt-12 pb-20 sm:px-8 sm:pt-16 sm:pb-24 lg:grid-cols-12 lg:gap-12 lg:py-28">
        <div className="order-2 lg:order-1 lg:col-span-7">
          {site.availability ? (
            <div className="mb-4 inline-flex items-center gap-2 rounded-sm border border-border bg-surface-elevated px-3 py-1 text-xs text-muted-foreground">
              <span
                className="size-1.5 rounded-full bg-accent"
                aria-hidden="true"
              />
              <span>{site.availability}</span>
            </div>
          ) : null}

          <p className="mb-4 font-mono text-xs text-muted-foreground">
            {site.hero.greeting} · {site.location.label}
          </p>

          <h1
            id="hero-heading"
            className="font-sans text-[clamp(2.25rem,4.5vw+0.75rem,4rem)] leading-[1.06] font-medium tracking-[-0.03em] text-foreground"
          >
            {fullHeadline}
          </h1>

          <p className="mt-6 max-w-[36rem] text-lg leading-[1.55] text-muted-foreground">
            {site.hero.subheadline}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Button size="lg" asChild>
              <a href={site.hero.primaryCta.href}>
                <Icon name={site.hero.primaryCta.icon} size={16} />
                <span>{site.hero.primaryCta.label}</span>
              </a>
            </Button>

            <Button variant="secondary" size="lg" asChild>
              <a
                href={secondaryAction.href}
                target={secondaryAction.external ? "_blank" : undefined}
                rel={
                  secondaryAction.external ? "noopener noreferrer" : undefined
                }
              >
                <Icon name={secondaryAction.icon} size={16} />
                <span>{secondaryAction.label}</span>
              </a>
            </Button>
          </div>
        </div>

        <div className="order-1 flex justify-center lg:order-2 lg:col-span-5 lg:justify-end">
          <div className="relative aspect-[4/5] w-full max-w-[272px] overflow-hidden rounded-xl border border-border bg-surface-elevated shadow-card sm:max-w-[320px] lg:max-w-[384px]">
            <Image
              src={site.avatar.hero.src}
              alt={site.avatar.hero.alt}
              fill
              priority
              sizes="(max-width: 640px) 272px, (max-width: 1024px) 320px, 384px"
              className="object-cover object-top"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
