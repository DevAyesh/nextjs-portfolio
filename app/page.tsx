import { ThemeAccentControls } from "@/components/layout/theme-accent-controls";
import { Icon } from "@/components/shared/icon";
import { Button } from "@/components/ui/button";
import type { IconKey } from "@/lib/icons";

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

const TECH_SAMPLE: { key: IconKey; label: string }[] = [
  { key: "react", label: "React" },
  { key: "nextjs", label: "Next.js" },
  { key: "typescript", label: "TypeScript" },
  { key: "nodejs", label: "Node.js" },
  { key: "python", label: "Python" },
  { key: "mongodb", label: "MongoDB" },
  { key: "docker", label: "Docker" },
  { key: "aws", label: "AWS" },
];

export default function HomePage() {
  const year = new Date().getFullYear();

  return (
    <div className="flex min-h-screen flex-col">
      <header className="sticky top-0 z-40 border-b border-border bg-background/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
          <div className="flex items-center gap-3">
            <span className="inline-flex size-9 items-center justify-center rounded-sm border border-border-strong bg-surface-elevated font-mono text-xs font-semibold tracking-tight text-accent-text shadow-card">
              AM
            </span>
            <div>
              <p className="text-sm font-medium text-foreground">
                Ayesh Madhuranga
              </p>
              <p className="font-mono text-xs text-muted-foreground">
                Portfolio V2 shell
              </p>
            </div>
          </div>
          <ThemeAccentControls />
        </div>
      </header>

      <main id="main-content" className="mx-auto w-full max-w-6xl flex-1 px-5 py-14 sm:px-8 sm:py-20">
        <section aria-labelledby="foundation-heading" className="max-w-3xl">
          <div className="mb-6 inline-flex items-center gap-2 rounded-xl border border-border bg-accent-soft px-3.5 py-1.5 text-xs font-medium text-accent-text">
            <span className="size-1.5 rounded-full bg-accent" aria-hidden="true" />
            <span>Phase 1 foundation ready</span>
          </div>

          <h1
            id="foundation-heading"
            className="font-sans text-[clamp(2.25rem,4.5vw+1rem,4rem)] leading-[1.08] font-semibold tracking-tight text-foreground"
          >
            Engineering{" "}
            <span className="font-serif text-[1.08em] font-normal italic text-accent-text">
              reliable
            </span>{" "}
            systems across web, mobile, and cloud.
          </h1>

          <p className="mt-5 max-w-[68ch] text-base leading-relaxed text-muted-foreground sm:text-lg">
            This foundation shell verifies strict TypeScript, Tailwind CSS v4 OKLCH color tokens,
            zero-flash dark and light themes, four accessible accent presets, local Geist and
            Instrument Serif fonts, and centralized icon resolution.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Button size="lg">
              <Icon name="folder-git" size={16} />
              <span>Primary surface</span>
            </Button>
            <Button variant="secondary" size="lg">
              <Icon name="file-text" size={16} />
              <span>Secondary surface</span>
            </Button>
            <Button variant="outline" size="lg">
              <Icon name="terminal" size={16} />
              <span>Outline control</span>
            </Button>
          </div>
        </section>

        <section
          aria-labelledby="tokens-heading"
          className="mt-16 grid grid-cols-1 gap-6 lg:grid-cols-12"
        >
          <div className="rounded-lg border border-border bg-card p-6 shadow-card lg:col-span-7 sm:p-7">
            <div className="flex items-baseline justify-between gap-4">
              <h2 id="tokens-heading" className="text-lg font-semibold text-card-foreground">
                Surface and radius tokens
              </h2>
              <span className="font-mono text-xs text-muted-foreground">
                OKLCH scale
              </span>
            </div>
            <p className="mt-2 max-w-[68ch] text-sm leading-relaxed text-muted-foreground">
              Layered tonal steps with hairline borders and 1px inner highlights keep cards legible
              across dark and warm light surfaces without heavy drop shadows.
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
                  Central icon registry
                </h2>
                <span className="font-mono text-xs text-muted-foreground">
                  lib/icons.ts
                </span>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                Tech logos start monochrome and reveal their calibrated brand tint on hover.
              </p>

              <ul className="mt-6 grid grid-cols-2 gap-2.5">
                {TECH_SAMPLE.map((item) => (
                  <li key={item.key}>
                    <div className="group flex items-center gap-3 rounded-md border border-border bg-surface-elevated px-3.5 py-2.5 text-sm text-muted-foreground transition-colors hover:border-border-strong hover:bg-surface-hover hover:text-foreground">
                      <Icon name={item.key} size={18} />
                      <span>{item.label}</span>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 rounded-md border border-border bg-surface-elevated p-4">
              <p className="font-mono text-xs text-muted-foreground">
                $ next build --turbopack
              </p>
              <p className="mt-1.5 text-sm text-foreground">
                Static prerendering active, React Compiler enabled, zero external CDNs.
              </p>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-border bg-surface-elevated/50">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-5 py-6 text-xs text-muted-foreground sm:px-8">
          <p>© {year} Ayesh Madhuranga. Foundation phase.</p>
          <p className="font-mono">Geist, Geist Mono, Instrument Serif</p>
        </div>
      </footer>
    </div>
  );
}
