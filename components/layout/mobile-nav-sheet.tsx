"use client";

import { useState } from "react";
import { ThemeAccentControls } from "@/components/layout/theme-accent-controls";
import { Icon } from "@/components/shared/icon";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import type { NavLink } from "@/content/schemas";
import { site } from "@/content/site";

export interface MobileNavSheetProps {
  navLinks: NavLink[];
  activeSection: string;
  resumeHref?: string;
}

export function MobileNavSheet({
  navLinks,
  activeSection,
  resumeHref,
}: MobileNavSheetProps) {
  const [open, setOpen] = useState(false);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button
          type="button"
          variant="outline"
          size="icon"
          aria-label="Open navigation menu"
          className="size-9 border-border bg-surface-elevated text-muted-foreground hover:text-foreground md:hidden"
        >
          <Icon name="menu" size={18} />
        </Button>
      </SheetTrigger>

      <SheetContent side="right">
        <SheetHeader>
          <SheetTitle>{site.name}</SheetTitle>
          <SheetDescription>{site.title}</SheetDescription>
        </SheetHeader>

        {navLinks.length > 0 ? (
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {navLinks.map((link) => {
              const isActive = activeSection === link.sectionId;
              return (
                <a
                  key={link.sectionId}
                  href={link.href}
                  aria-current={isActive ? "location" : undefined}
                  onClick={() => setOpen(false)}
                  className={
                    isActive
                      ? "rounded-md bg-surface-elevated px-3 py-2 text-sm font-medium text-foreground"
                      : "rounded-md px-3 py-2 text-sm font-normal text-muted-foreground transition-colors duration-150 hover:bg-surface-hover hover:text-foreground"
                  }
                >
                  {link.label}
                </a>
              );
            })}
          </nav>
        ) : null}

        <div className="border-t border-border pt-4">
          <p className="mb-2 text-xs text-muted-foreground">Theme</p>
          <ThemeAccentControls />
        </div>

        <SheetFooter className="border-t border-border">
          {resumeHref ? (
            <Button asChild onClick={() => setOpen(false)}>
              <a href={resumeHref} target="_blank" rel="noopener noreferrer">
                <Icon name="file-text" size={16} />
                <span>Resume</span>
              </a>
            </Button>
          ) : null}

          <Button variant="secondary" asChild onClick={() => setOpen(false)}>
            <a href={site.emailHref}>
              <Icon name="mail" size={16} />
              <span>{site.email}</span>
            </a>
          </Button>

          <div className="mt-2 flex items-center gap-2">
            {site.socials.map((social) => (
              <a
                key={social.id}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${social.label} profile`}
                className="inline-flex size-9 items-center justify-center rounded-md border border-border bg-surface-elevated text-muted-foreground transition-colors duration-150 hover:border-border-strong hover:text-foreground"
              >
                <Icon name={social.icon} size={16} />
              </a>
            ))}
          </div>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
}
