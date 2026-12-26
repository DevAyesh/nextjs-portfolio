"use client";

import { useEffect, useState } from "react";
import { MobileNavSheet } from "@/components/layout/mobile-nav-sheet";
import { HeaderThemeAccentControls } from "@/components/layout/theme-accent-controls";
import { Icon } from "@/components/shared/icon";
import { Button } from "@/components/ui/button";
import { site } from "@/content/site";
import { cn } from "@/lib/utils";

export interface SiteHeaderProps {
  visibleSectionIds: string[];
  labelOverrides?: Record<string, string>;
  resumeHref?: string;
  onOpenCommandPalette?: () => void;
}

export function SiteHeader({
  visibleSectionIds,
  labelOverrides,
  resumeHref,
  onOpenCommandPalette,
}: SiteHeaderProps) {
  const navLinks = site.navLinks
    .filter((item) => visibleSectionIds.includes(item.sectionId))
    .map((item) => ({
      ...item,
      label: labelOverrides?.[item.sectionId] ?? item.label,
    }));

  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("");

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 16);
      if (y < 120) {
        setActiveSection("");
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (visibleSectionIds.length === 0) return;

    const elements = visibleSectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: "-30% 0px -55% 0px", threshold: 0.05 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [visibleSectionIds]);

  return (
    <header
      className={cn(
        "sticky top-0 z-40 transition-[background-color,border-color] duration-150",
        scrolled
          ? "border-b border-border bg-background/90 backdrop-blur-md"
          : "border-b border-transparent bg-background/80 backdrop-blur-xs"
      )}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-6 sm:px-8">
        <a
          href="#top"
          className="inline-flex items-center gap-3 rounded-md text-base font-medium text-foreground"
        >
          <span className="inline-flex size-8 items-center justify-center rounded-sm border border-border-strong bg-surface-elevated font-mono text-xs font-medium text-foreground">
            {site.shortName}
          </span>
          <span className="hidden sm:inline">{site.name}</span>
        </a>

        {navLinks.length > 0 ? (
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-1 md:flex"
          >
            {navLinks.map((link) => {
              const isActive = activeSection === link.sectionId;
              return (
                <a
                  key={link.sectionId}
                  href={link.href}
                  aria-current={isActive ? "location" : undefined}
                  className={cn(
                    "inline-flex h-8 items-center rounded-md px-3 text-sm font-normal transition-colors duration-150",
                    isActive
                      ? "bg-surface-elevated font-medium text-foreground"
                      : "text-muted-foreground hover:bg-surface-elevated/60 hover:text-foreground"
                  )}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>
        ) : null}

        <div className="flex items-center gap-2">
          <div className="hidden md:flex md:items-center md:gap-2">
            <HeaderThemeAccentControls />

            {onOpenCommandPalette ? (
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={onOpenCommandPalette}
                aria-label="Open command palette"
                className="h-8 gap-1.5 border-border bg-surface-elevated px-2 font-mono text-xs text-muted-foreground"
              >
                <Icon name="command" size={16} />
                <span>K</span>
              </Button>
            ) : null}

            {resumeHref ? (
              <Button size="sm" asChild className="h-8 px-3 text-xs">
                <a href={resumeHref} target="_blank" rel="noopener noreferrer">
                  <Icon name="file-text" size={16} />
                  <span>Resume</span>
                </a>
              </Button>
            ) : null}
          </div>

          <MobileNavSheet
            navLinks={navLinks}
            activeSection={activeSection}
            resumeHref={resumeHref}
          />
        </div>
      </div>
    </header>
  );
}
