import { ThemeAccentControls } from "@/components/layout/theme-accent-controls";
import { Icon } from "@/components/shared/icon";
import { Button } from "@/components/ui/button";
import { projects } from "@/content/projects";
import { site } from "@/content/site";
import { coreSkills, skills } from "@/content/skills";

const SURFACE_SWATCHES = [
  { name: "Background", token: "--background", bgClass: "bg-background", radiusClass: "rounded-sm" },
  { name: "Card", token: "--card", bgClass: "bg-card", radiusClass: "rounded-md" },
  { name: "Elevated", token: "--surface-elevated", bgClass: "bg-surface-elevated", radiusClass: "rounded-lg" },
  { name: "Muted", token: "--muted", bgClass: "bg-muted", radiusClass: "rounded-sm" },
  { name: "Accent soft", token: "--accent-soft", bgClass: "bg-accent-soft", radiusClass: "rounded-xl" },
  { name: "Accent solid", token: "--accent", bgClass: "bg-accent", radiusClass: "rounded-sm" },
] as const;

const RADIUS_STOPS = [
  { label: "8px", role: "Controls & inputs", className: "rounded-sm" },
  { label: "12px", role: "Compact frames", className: "rounded-md" },
  { label: "20px", role: "Section cards", className: "rounded-lg" },
  { label: "28px", role: "Showcase pills", className: "rounded-xl" },
] as const;

export default function HomePage() {
  const year = new Date().getFullYear();

  return (
    <div className="flex min-h-screen flex-col">
      <header className="sticky top-0 z-40 border-b border-border bg-background/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
          <div className="flex items-center gap-3">
            <span className="inline-flex size-9 items-center justify-center rounded-sm border border-border-strong bg-surface-elevated font-mono text-xs font-semibold tracking-tight text-accent-text shadow-card">
              {site.shortName}
            </span>
            <div>
              <p className="text-sm font-medium text-foreground">{site.name}</p>
              <p className="font-mono text-xs text-muted-foreground">
                {site.title}
              </p>
            </div>
          </div>
          <ThemeAccentControls />
        </div>
      </header>

      <main
        id="main-content"
        className="mx-auto w-full max-w-6xl flex-1 px-5 py-14 sm:px-8 sm:py-20"
      >
        <section aria-labelledby="hero-heading" className="max-w-3xl">
          {site.availability ? (
            <div className="mb-6 inline-flex items-center gap-2 rounded-xl border border-border bg-accent-soft px-3.5 py-1.5 text-xs font-medium text-accent-text">
              <span
                className="size-1.5 rounded-full bg-accent"
                aria-hidden="true"
              />
              <span>{site.availability}</span>
            </div>
          ) : null}

          <h1
            id="hero-heading"
            className="font-sans text-[clamp(2.25rem,4.5vw+1rem,4rem)] leading-[1.08] font-semibold tracking-tight text-foreground"
          >
            {site.hero.headline.before}{" "}
            <span className="font-serif text-[1.08em] font-normal italic text-accent-text">
              {site.hero.headline.accent}
            </span>{" "}
            {site.hero.headline.after}
          </h1>

          <p className="mt-5 max-w-[68ch] text-base leading-relaxed text-muted-foreground sm:text-lg">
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
              <a href={site.emailHref}>
                <Icon name="mail" size={16} />
                <span>{site.email}</span>
              </a>
            </Button>
          </div>
        </section>

        <section
          aria-labelledby="content-verify-heading"
          className="mt-16 grid grid-cols-1 gap-6 lg:grid-cols-12"
        >
          <div className="rounded-lg border border-border bg-card p-6 shadow-card lg:col-span-7 sm:p-7">
            <div className="flex items-baseline justify-between gap-4">
              <h2
                id="content-verify-heading"
                className="text-lg font-semibold text-card-foreground"
              >
                Surface and radius tokens
              </h2>
              <span className="font-mono text-xs text-muted-foreground">
                {projects.length} projects validated
              </span>
            </div>
            <p className="mt-2 max-w-[68ch] text-sm leading-relaxed text-muted-foreground">
              {site.about.bio}
            </p>

            <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
              {SURFACE_SWATCHES.map((swatch) => (
                <div
                  key={swatch.name}
                  className="rounded-md border border-border bg-surface-elevated p-3"
                >
                  <div
                    className={`h-11 w-full border border-border-strong ${swatch.bgClass} ${swatch.radiusClass}`}
                  />
                  <p className="mt-2.5 text-xs font-medium text-foreground">
                    {swatch.name}
                  </p>
                  <p className="font-mono text-[11px] text-muted-foreground">
                    {swatch.token}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-6 grid grid-cols-2 gap-3 border-t border-border pt-5 sm:grid-cols-4">
              {RADIUS_STOPS.map((stop) => (
                <div
                  key={stop.label}
                  className={`border border-border-strong bg-background px-3 py-2.5 ${stop.className}`}
                >
                  <p className="font-mono text-xs font-medium text-accent-text">
                    {stop.label}
                  </p>
                  <p className="mt-0.5 text-xs text-muted-foreground">
                    {stop.role}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-lg border border-border bg-card p-6 shadow-card lg:col-span-5 sm:p-7">
            <div>
              <div className="flex items-baseline justify-between gap-4">
                <h2 className="text-lg font-semibold text-card-foreground">
                  Core stack preview
                </h2>
                <span className="font-mono text-xs text-muted-foreground">
                  {skills.length} skills seeded
                </span>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                Typed content layer loaded from Zod-validated modules with zero
                inline copy.
              </p>

              <ul className="mt-6 grid grid-cols-2 gap-2.5">
                {coreSkills.map((item) => (
                  <li key={item.name}>
                    <div className="group flex items-center gap-3 rounded-md border border-border bg-surface-elevated px-3.5 py-2.5 text-sm text-muted-foreground transition-colors hover:border-border-strong hover:bg-surface-hover hover:text-foreground">
                      <Icon name={item.icon} size={18} />
                      <span>{item.name}</span>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 rounded-md border border-border bg-surface-elevated p-4">
              <p className="font-mono text-xs text-muted-foreground">
                $ {site.terminal.command}
              </p>
              <p className="mt-1.5 text-sm text-foreground">
                {site.location.label} — {site.socials.length} verified social
                channels connected.
              </p>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-border bg-surface-elevated/50">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-5 py-6 text-xs text-muted-foreground sm:px-8">
          <p>
            © {year} {site.footer.copyrightHolder}. All rights reserved.
          </p>
          <p className="font-mono">{site.footer.builtWith}</p>
        </div>
      </footer>
    </div>
  );
}
