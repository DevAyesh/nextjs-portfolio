"use client";

import { useSyncExternalStore } from "react";
import { useTheme } from "next-themes";
import { Icon } from "@/components/shared/icon";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const emptySubscribe = () => () => {};

function useIsHydrated(): boolean {
  return useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
}

const THEME_OPTIONS = [
  { id: "dark", label: "Dark", icon: "moon" as const },
  { id: "light", label: "Light", icon: "sun" as const },
  { id: "system", label: "System", icon: "monitor" as const },
] as const;

export function HeaderThemeAccentControls() {
  const hydrated = useIsHydrated();
  const { resolvedTheme, setTheme } = useTheme();

  const isDark = hydrated ? resolvedTheme !== "light" : true;

  return (
    <Button
      type="button"
      variant="outline"
      size="icon"
      aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
      onClick={() => setTheme(isDark ? "light" : "dark")}
      className="size-8 border-border bg-surface-elevated text-muted-foreground hover:text-foreground"
    >
      <Icon name={isDark ? "sun" : "moon"} size={16} />
    </Button>
  );
}

export function ThemeAccentControls() {
  const hydrated = useIsHydrated();
  const { theme, setTheme } = useTheme();

  const activeTheme = hydrated ? (theme ?? "dark") : "dark";

  return (
    <div
      role="group"
      aria-label="Color theme"
      className="inline-flex w-fit items-center gap-1 rounded-md border border-border bg-surface-elevated p-1"
    >
      {THEME_OPTIONS.map((option) => {
        const isActive = activeTheme === option.id;
        return (
          <Button
            key={option.id}
            type="button"
            variant={isActive ? "secondary" : "ghost"}
            size="sm"
            aria-pressed={isActive}
            onClick={() => setTheme(option.id)}
            className={cn(
              "h-8 gap-2 px-3 text-xs",
              isActive
                ? "border-border-strong bg-card text-foreground"
                : "text-muted-foreground"
            )}
          >
            <Icon name={option.icon} size={16} />
            <span>{option.label}</span>
          </Button>
        );
      })}
    </div>
  );
}
