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
  return (
    <div className={cn("max-w-2xl", className)}>
      {eyebrow ? (
        <p className="mb-2.5 font-mono text-xs text-accent-text">{eyebrow}</p>
      ) : null}
      <h2
        id={id}
        className="font-sans text-[clamp(1.75rem,2.4vw+1rem,2.5rem)] leading-[1.12] font-semibold tracking-tight text-foreground"
      >
        {titleBefore}
        {titleAccent ? (
          <>
            {" "}
            <span className="font-serif text-[1.08em] font-normal italic text-accent-text">
              {titleAccent}
            </span>
          </>
        ) : null}
        {titleAfter ? <> {titleAfter}</> : null}
      </h2>
      {description ? (
        <p className="mt-3 max-w-[68ch] text-base leading-relaxed text-muted-foreground">
          {description}
        </p>
      ) : null}
    </div>
  );
}
