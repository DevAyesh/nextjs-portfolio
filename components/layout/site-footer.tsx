import { Icon } from "@/components/shared/icon";
import { site } from "@/content/site";

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-surface-elevated/45">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <div>
          <p className="text-sm font-medium text-foreground">
            © {year} {site.footer.copyrightHolder}. All rights reserved.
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
                className="group inline-flex size-9 items-center justify-center rounded-sm border border-border bg-card text-muted-foreground transition-colors hover:border-border-strong hover:text-foreground"
              >
                <Icon name={social.icon} size={17} />
              </a>
            ))}
            <a
              href={site.emailHref}
              aria-label={`Email ${site.name}`}
              className="inline-flex size-9 items-center justify-center rounded-sm border border-border bg-card text-muted-foreground transition-colors hover:border-border-strong hover:text-foreground"
            >
              <Icon name="mail" size={17} />
            </a>
          </div>

          <a
            href="#top"
            className="inline-flex h-9 items-center gap-1.5 rounded-sm border border-border bg-card px-3 text-xs font-medium text-muted-foreground transition-colors hover:border-border-strong hover:text-foreground"
          >
            <Icon name="arrow-up" size={14} />
            <span>Back to top</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
