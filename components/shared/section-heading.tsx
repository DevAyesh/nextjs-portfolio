import { cn } from "@/lib/utils";

export interface SectionHeadingProps {
  id: string;
  eyebrow?: string;
  titleBefore: string;
  titleAccent?: string;
  titleAfter?: string;
  description?: string;
  className?: string;
}

export function SectionHeading({
  id,
  eyebrow,
  titleBefore,
  titleAccent,
  titleAfter,
  description,
  className,
}: SectionHeadingProps) {
  const fullTitle = [titleBefore, titleAccent, titleAfter]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={cn("max-w-2xl", className)}>
      {eyebrow ? (
        <p className="mb-2 font-mono text-xs text-muted-foreground">
          {eyebrow}
        </p>
      ) : null}
      <h2
        id={id}
        className="font-sans text-[clamp(1.75rem,2vw+1rem,2.25rem)] leading-[1.15] font-medium tracking-[-0.02em] text-foreground"
      >
        {fullTitle}
      </h2>
      {description ? (
        <p className="mt-3 max-w-[64ch] text-base leading-relaxed text-muted-foreground">
          {description}
        </p>
      ) : null}
    </div>
  );
}
