import { writingConfigSchema, type WritingContent } from "@/content/schemas";

// TODO(user): Add specific Medium article titles, URLs, publish dates, and summaries to `posts` below.

export const writingConfig: WritingContent = writingConfigSchema.parse({
  heading: "Writing",
  publicationName: "Medium",
  profileUrl: "https://medium.com/@amnlkk2001",
  summary:
    "Engineering notes, full stack walkthroughs, and cloud experiments published on Medium.",
  posts: [],
});
