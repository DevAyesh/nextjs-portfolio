import Image from "next/image";
import { Icon } from "@/components/shared/icon";
import { Badge } from "@/components/ui/badge";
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

  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="relative overflow-x-clip border-b border-border"
    >
      <div
        aria-hidden="true"
        className="hero-backdrop-grid pointer-events-none absolute inset-0"
      />
      <div
        aria-hidden="true"
        className="hero-backdrop-glow pointer-events-none absolute inset-0"
      />

      <div className="relative mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-5 pt-10 pb-16 sm:px-8 sm:pt-14 sm:pb-20 lg:grid-cols-12 lg:gap-12 lg:py-24">
        <div className="order-2 lg:order-1 lg:col-span-7">
          {site.availability ? (
            <div className="mb-5 inline-flex items-center gap-2 rounded-xl border border-border bg-accent-soft px-3.5 py-1.5 text-xs font-medium text-accent-text">
              <span
                className="size-1.5 rounded-full bg-accent"
                aria-hidden="true"
              />
              <span>{site.availability}</span>
            </div>
          ) : null}

          <p className="mb-3 font-mono text-xs font-medium text-accent-text sm:text-sm">
            {site.hero.greeting}
          </p>

          <h1
            id="hero-heading"
            className="font-sans text-[clamp(2.25rem,4.5vw+0.85rem,3.9rem)] leading-[1.06] font-semibold tracking-tight text-foreground"
          >
            {site.hero.headline.before}{" "}
            <span className="font-serif text-[1.08em] font-normal italic text-accent-text">
              {site.hero.headline.accent}
            </span>{" "}
            {site.hero.headline.after}
          </h1>

          <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2">
            <h2 className="text-base font-medium text-foreground sm:text-lg">
              {site.title}
            </h2>
            <Badge variant="outline" className="gap-1.5 font-normal">
              <Icon name="map-pin" size={13} />
              <span>{site.location.label}</span>
            </Badge>
          </div>

          <p className="mt-4 max-w-[58ch] text-base leading-relaxed text-muted-foreground sm:text-lg">
            {site.hero.subheadline}
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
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

          <div className="mt-8 flex flex-wrap items-center gap-2.5">
            {site.socials.map((social) => (
              <a
                key={social.id}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${social.label} profile`}
                className="group inline-flex items-center gap-2 rounded-sm border border-border bg-card px-3 py-1.5 text-xs font-medium text-muted-foreground shadow-card transition-colors hover:border-border-strong hover:bg-surface-hover hover:text-foreground"
              >
                <Icon name={social.icon} size={15} />
                <span>{social.label}</span>
              </a>
            ))}
          </div>
        </div>

        <div className="order-1 flex justify-center lg:order-2 lg:col-span-5 lg:justify-end">
          <div className="relative aspect-[4/5] w-full max-w-[270px] overflow-hidden rounded-xl border border-border-strong bg-surface-elevated shadow-elevated sm:max-w-[320px] lg:max-w-[380px]">
            <Image
              src={site.avatar.hero.src}
              alt={site.avatar.hero.alt}
              fill
              priority
              sizes="(max-width: 640px) 270px, (max-width: 1024px) 320px, 380px"
              className="object-cover object-top"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-background/55 via-background/10 to-transparent"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
