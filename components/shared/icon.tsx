import type { CSSProperties } from "react";
import { ICONS, type IconKey } from "@/lib/icons";
import { cn } from "@/lib/utils";

export interface IconProps {
  name: IconKey;
  size?: number;
  className?: string;
  decorative?: boolean;
  label?: string;
  /** Keep tech brand icons monochrome by default and colorize on parent .group hover */
  colorizeOnHover?: boolean;
}

export function Icon({
  name,
  size = 20,
  className,
  decorative = true,
  label,
  colorizeOnHover = true,
}: IconProps) {
  const entry = ICONS[name];
  const Component = entry.component;

  const style: CSSProperties | undefined =
    entry.kind === "brand" && entry.brandColorVar
      ? ({ "--brand-color": entry.brandColorVar } as CSSProperties)
      : undefined;

  return (
    <Component
      size={size}
      strokeWidth={entry.kind === "ui" ? 1.75 : undefined}
      style={style}
      aria-hidden={decorative ? true : undefined}
      aria-label={!decorative ? (label ?? entry.label) : undefined}
      className={cn(
        "shrink-0 transition-colors duration-200",
        entry.kind === "brand" && colorizeOnHover && "tech-brand-icon",
        className
      )}
    />
  );
}
