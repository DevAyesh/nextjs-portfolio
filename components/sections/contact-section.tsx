"use client";

import { useCallback, useState, type ReactNode } from "react";
import { Icon } from "@/components/shared/icon";
import { SectionHeading } from "@/components/shared/section-heading";
import { SpotlightCard } from "@/components/shared/spotlight-card";
import { Button } from "@/components/ui/button";
import { site } from "@/content/site";
import { cn } from "@/lib/utils";

export interface ContactSectionProps {
  /** Wired in Phase 5 with the Zod Server Action form; omitted in Phase 3b. */
  formSlot?: ReactNode;
}

export function ContactSection({ formSlot }: ContactSectionProps) {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      // Fallback: open mail client if clipboard permission is denied
      window.location.href = site.emailHref;
    }
  }, []);

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="border-t border-border"
    >
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
        <SectionHeading
          id="contact-heading"
          eyebrow="Contact"
          titleBefore="Let's start a"
          titleAccent="conversation"
          description={site.contact.subheading}
        />

        <div
          className={cn(
            "mt-10 grid grid-cols-1 gap-6",
            formSlot ? "lg:grid-cols-12" : "lg:grid-cols-12"
          )}
        >
          {formSlot ? (
            <div className="lg:col-span-7">{formSlot}</div>
          ) : (
            <SpotlightCard className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-6">
              <div>
                <span className="inline-flex size-10 items-center justify-center rounded-sm border border-border bg-accent-soft text-accent-text">
                  <Icon name="mail" size={18} />
                </span>
                <h3 className="mt-5 text-xl font-semibold text-card-foreground">
                  Direct email
                </h3>
                <p className="mt-2 max-w-[52ch] text-sm leading-relaxed text-muted-foreground">
                  The fastest way to reach me for engineering roles, freelance
                  builds, or technical collaborations.
                </p>
                <p className="mt-4 font-mono text-sm font-medium break-all text-foreground">
                  {site.email}
                </p>
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <Button size="lg" asChild>
                  <a href={site.emailHref}>
                    <Icon name="send" size={15} />
                    <span>Send an email</span>
                  </a>
                </Button>

                <Button
                  type="button"
                  variant="secondary"
                  size="lg"
                  onClick={handleCopyEmail}
                >
                  <Icon name={copied ? "check" : "copy"} size={15} />
                  <span>{copied ? "Email copied" : "Copy email"}</span>
                </Button>

                <span className="sr-only" aria-live="polite">
                  {copied ? "Email address copied to clipboard." : ""}
                </span>
              </div>

              <div className="mt-7 flex items-center gap-2 border-t border-border pt-5 text-xs text-muted-foreground">
                <Icon
                  name="map-pin"
                  size={14}
                  className="text-accent-text"
                />
                <span>Based in {site.location.label}</span>
              </div>
            </SpotlightCard>
          )}

          <div
            className={cn(
              "flex flex-col gap-4",
              formSlot ? "lg:col-span-5" : "lg:col-span-6"
            )}
          >
            {formSlot ? (
              <SpotlightCard className="p-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="text-xs font-medium text-muted-foreground">
                      Email
                    </p>
                    <a
                      href={site.emailHref}
                      className="mt-1 block font-mono text-sm font-medium break-all text-foreground hover:text-accent-text"
                    >
                      {site.email}
                    </a>
                  </div>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={handleCopyEmail}
                  >
                    <Icon name={copied ? "check" : "copy"} size={14} />
                    <span>{copied ? "Copied" : "Copy"}</span>
                  </Button>
                </div>
              </SpotlightCard>
            ) : null}

            <div className="grid grid-cols-1 gap-4">
              {site.socials.map((social) => (
                <a
                  key={social.id}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group block rounded-lg"
                >
                  <SpotlightCard className="p-5">
                    <div className="flex items-center justify-between gap-4">
                      <div className="flex items-center gap-4">
                        <span className="inline-flex size-10 items-center justify-center rounded-sm border border-border bg-surface-elevated text-muted-foreground">
                          <Icon name={social.icon} size={18} />
                        </span>
                        <div>
                          <p className="text-sm font-semibold text-card-foreground">
                            {social.label}
                          </p>
                          <p className="font-mono text-xs text-muted-foreground">
                            {social.handle}
                          </p>
                        </div>
                      </div>
                      <Icon
                        name="arrow-up-right"
                        size={17}
                        className="text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent-text motion-reduce:transform-none"
                      />
                    </div>
                  </SpotlightCard>
                </a>
              ))}
            </div>

            {formSlot ? (
              <div className="flex items-center gap-2 rounded-lg border border-border bg-surface-elevated/60 px-5 py-3.5 text-xs text-muted-foreground">
                <Icon
                  name="map-pin"
                  size={14}
                  className="text-accent-text"
                />
                <span>Based in {site.location.label}</span>
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}
