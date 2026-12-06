"use client";

import { useSyncExternalStore } from "react";
import { useTheme } from "next-themes";
import {
  ACCENTS,
  type Accent,
  useAccent,
} from "@/components/layout/theme-provider";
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

const ACCENT_META: Record<Accent, { label: string }> = {
  amber: { label: "Amber" },
  violet: { label: "Violet" },
  emerald: { label: "Emerald" },
  sky: { label: "Sky" },
};

export function ThemeAccentControls() {
  const hydrated = useIsHydrated();
  const { theme, setTheme } = useTheme();
  const { accent, setAccent } = useAccent();

  const activeTheme = hydrated ? (theme ?? "dark") : "dark";
  const activeAccent = hydrated ? accent : "amber";

  return (
    <div className="flex flex-wrap items-center gap-3">
      <div
        role="group"
        aria-label="Color theme"
        className="inline-flex items-center gap-1 rounded-sm border border-border bg-surface-elevated p-1 shadow-card"
      >
        {THEME_OPTIONS.map((option) => {
          const isActive = activeTheme === option.id;
          return (
            <Button
              key={option.id}
              type="button"
              variant={isActive ? "default" : "ghost"}
              size="sm"
              aria-pressed={isActive}
              onClick={() => setTheme(option.id)}
              className={cn(
                "h-7 gap-1.5 px-2.5 text-xs",
                !isActive && "text-muted-foreground"
              )}
            >
              <Icon name={option.icon} size={14} />
              <span>{option.label}</span>
            </Button>
          );
        })}
      </div>

      <div
        role="group"
        aria-label="Accent color preset"
        className="inline-flex items-center gap-1 rounded-sm border border-border bg-surface-elevated p-1 shadow-card"
      >
        {ACCENTS.map((item) => {
          const isActive = activeAccent === item;
          return (
            <button
              key={item}
              type="button"
              data-accent-option={item}
              aria-pressed={isActive}
              onClick={() => setAccent(item)}
              className={cn(
                "inline-flex h-7 cursor-pointer items-center gap-1.5 rounded-sm px-2.5 text-xs font-medium transition-colors",
                isActive
                  ? "bg-accent text-accent-foreground"
                  : "text-muted-foreground hover:bg-surface-hover hover:text-foreground"
              )}
            >
              <span>{ACCENT_META[item].label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
