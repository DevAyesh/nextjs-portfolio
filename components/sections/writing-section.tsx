import { Icon } from "@/components/shared/icon";
import { SectionHeading } from "@/components/shared/section-heading";
import { SpotlightCard } from "@/components/shared/spotlight-card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type { WritingContent } from "@/content/schemas";

export interface WritingSectionProps {
  writing: WritingContent;
}

export function WritingSection({ writing }: WritingSectionProps) {
  if (writing.posts.length === 0) {
    return null;
  }

  return (
    <section
      id="writing"
      aria-labelledby="writing-heading"
      className="border-t border-border"
    >
      <div className="mx-auto max-w-6xl px-6 py-20 sm:px-8 sm:py-24">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            id="writing-heading"
            eyebrow={writing.heading}
            titleBefore="Notes on engineering"
            description={writing.summary}
          />

          <Button variant="outline" size="sm" asChild className="w-fit shrink-0">
            <a
              href={writing.profileUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Icon name="medium" size={16} />
              <span>All posts on {writing.publicationName}</span>
              <Icon name="arrow-up-right" size={16} />
            </a>
          </Button>
        </div>

        <ul className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {writing.posts.map((post) => (
            <li key={post.slug} className="h-full">
              <a
                href={post.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group block h-full rounded-lg"
              >
                <SpotlightCard className="flex h-full flex-col justify-between p-6">
                  <div>
                    <div className="flex items-center justify-between gap-2 font-mono text-xs text-muted-foreground tabular-nums">
                      <span>{post.publishedAt}</span>
                      {post.readingTime ? <span>{post.readingTime}</span> : null}
                    </div>

                    <h3 className="mt-3 text-lg font-medium text-card-foreground transition-colors duration-150 group-hover:text-accent-text">
                      {post.title}
                    </h3>

                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      {post.summary}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-between gap-2 border-t border-border pt-4">
                    <div className="flex flex-wrap gap-2">
                      {post.tags.slice(0, 2).map((tag) => (
                        <Badge key={tag} variant="outline">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                    <Icon
                      name="arrow-up-right"
                      size={16}
                      className="text-muted-foreground transition-colors duration-150 group-hover:text-foreground"
                    />
                  </div>
                </SpotlightCard>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
