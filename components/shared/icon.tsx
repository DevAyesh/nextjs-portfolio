import { ICONS, type IconKey } from "@/lib/icons";
import { cn } from "@/lib/utils";

export interface IconProps {
  name: IconKey;
  size?: number;
  className?: string;
  decorative?: boolean;
  label?: string;
  /** Kept for API compatibility; icons remain monochrome in their text role color. */
  colorizeOnHover?: boolean;
}

export function Icon({
  name,
  size = 16,
  className,
  decorative = true,
  label,
}: IconProps) {
  const entry = ICONS[name];
  const Component = entry.component;

  return (
    <Component
      size={size}
      strokeWidth={entry.kind === "ui" ? 1.5 : undefined}
      aria-hidden={decorative ? true : undefined}
      aria-label={!decorative ? (label ?? entry.label) : undefined}
      className={cn("shrink-0 transition-colors duration-150", className)}
    />
  );
}
