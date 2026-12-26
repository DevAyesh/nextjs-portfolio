import { Icon } from "@/components/shared/icon";
import { site } from "@/content/site";

export interface SiteFooterProps {
  visibleSectionIds?: string[];
  labelOverrides?: Record<string, string>;
}

export function SiteFooter({
  visibleSectionIds = [],
  labelOverrides,
}: SiteFooterProps) {
  const year = new Date().getFullYear();

  const footerLinks = site.navLinks
    .filter((item) => visibleSectionIds.includes(item.sectionId))
    .map((item) => ({
      ...item,
      label: labelOverrides?.[item.sectionId] ?? item.label,
    }));

  return (
    <footer className="border-t border-border bg-surface-elevated/40">
      <div className="mx-auto max-w-6xl px-6 py-12 sm:px-8">
        {footerLinks.length > 0 ? (
          <nav
            aria-label="Footer navigation"
            className="mb-8 flex flex-wrap items-center gap-x-6 gap-y-2 border-b border-border pb-6"
          >
            {footerLinks.map((link) => (
              <a
                key={link.sectionId}
                href={link.href}
                className="text-sm text-muted-foreground transition-colors duration-150 hover:text-foreground"
              >
                {link.label}
              </a>
            ))}
          </nav>
        ) : null}

        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-medium text-foreground tabular-nums">
              © {year} {site.footer.copyrightHolder}
            </p>
            <p className="mt-1 text-xs text-muted-foreground">
              {site.footer.builtWith}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-2">
              {site.socials.map((social) => (
                <a
                  key={social.id}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${social.label} profile`}
                  className="inline-flex size-9 items-center justify-center rounded-md border border-border bg-card text-muted-foreground transition-colors duration-150 hover:border-border-strong hover:text-foreground"
                >
                  <Icon name={social.icon} size={16} />
                </a>
              ))}
              <a
                href={site.emailHref}
                aria-label={`Email ${site.name}`}
                className="inline-flex size-9 items-center justify-center rounded-md border border-border bg-card text-muted-foreground transition-colors duration-150 hover:border-border-strong hover:text-foreground"
              >
                <Icon name="mail" size={16} />
              </a>
            </div>

            <a
              href="#top"
              className="inline-flex h-9 items-center gap-2 rounded-md border border-border bg-card px-3 text-xs font-medium text-muted-foreground transition-colors duration-150 hover:border-border-strong hover:text-foreground"
            >
              <Icon name="arrow-up" size={16} />
              <span>Back to top</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
