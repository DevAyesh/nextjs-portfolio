import { z } from "zod";
import { ICON_KEYS } from "@/lib/icons";

const PLACEHOLDER_BARE_HOSTS = new Set([
  "stackoverflow.com",
  "www.stackoverflow.com",
  "instagram.com",
  "www.instagram.com",
]);

const FORBIDDEN_HOSTS = new Set(["example.com", "www.example.com"]);

const FORBIDDEN_HREFS = new Set(["#", "tel:+94771234567"]);

export function normalizeUrl(raw: string): string {
  const parsed = new URL(raw.trim());
  const protocol = parsed.protocol.toLowerCase();
  const host = parsed.host.toLowerCase();
  const pathname = parsed.pathname
    .replace(/\/+$/, "")
    .replace(/\.git$/i, "")
    .replace(/\/+$/, "");
  return `${protocol}//${host}${pathname}${parsed.search}`;
}

export function containsTodoMarker(value: string): boolean {
  return /\bTODO\s*\(/i.test(value) || /\bTODO\s*:/i.test(value);
}

export function noTodoText(min = 1, max = 500) {
  return z
    .string()
    .trim()
    .min(min)
    .max(max)
    .refine(
      (val) => !containsTodoMarker(val),
      "TODO markers must stay in source comments as optional fields, never in rendered copy"
    );
}

function validateExternalUrl(val: string): boolean {
  if (!val || val === "#" || /\s/.test(val) || containsTodoMarker(val)) {
    return false;
  }
  try {
    const parsed = new URL(val);
    if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
      return false;
    }
    const host = parsed.hostname.toLowerCase();
    if (FORBIDDEN_HOSTS.has(host)) {
      return false;
    }
    const cleanPath = parsed.pathname.replace(/\/+$/, "");
    if (PLACEHOLDER_BARE_HOSTS.has(host) && cleanPath === "") {
      return false;
    }
    return true;
  } catch {
    return false;
  }
}

export const safeExternalUrlSchema = z
  .string()
  .trim()
  .min(1, "URL cannot be empty")
  .refine((val) => val !== "#", 'URL cannot be placeholder "#"')
  .refine(
    validateExternalUrl,
    "Must be a valid http/https URL and not a placeholder domain"
  );

export const safeHrefSchema = z
  .string()
  .trim()
  .min(1, "Href cannot be empty")
  .refine((val) => val !== "#" && !FORBIDDEN_HREFS.has(val.toLowerCase()), {
    message: 'Href cannot be "#" or a placeholder value',
  })
  .refine((val) => !/\s/.test(val) && !containsTodoMarker(val), {
    message: "Href cannot contain whitespace or TODO markers",
  })
  .refine((val) => {
    const lower = val.toLowerCase();
    if (
      lower.startsWith("javascript:") ||
      lower.startsWith("data:") ||
      lower.startsWith("vbscript:")
    ) {
      return false;
    }
    if (lower.startsWith("http://") || lower.startsWith("https://")) {
      return validateExternalUrl(val);
    }
    if (lower.startsWith("mailto:")) {
      return /^mailto:[^\s@]+@[^\s@]+\.[^\s@]+$/i.test(val);
    }
    if (val.startsWith("/")) {
      return !val.startsWith("//");
    }
    if (val.startsWith("#")) {
      return /^#[a-z][a-z0-9-]*$/i.test(val);
    }
    return false;
  }, "Must be a valid URL, mailto, internal route, or section anchor");

export const iconKeySchema = z.enum(ICON_KEYS);

export const publicImagePathSchema = z
  .string()
  .trim()
  .regex(
    /^\/images\/[a-zA-Z0-9._-]+\.(png|webp|avif|jpg|jpeg)$/i,
    "Image path must point to a valid asset inside /images/"
  );

export const navLinkSchema = z.object({
  label: noTodoText(1, 40),
  href: safeHrefSchema,
  sectionId: noTodoText(1, 40),
});

export type NavLink = z.infer<typeof navLinkSchema>;

export const socialLinkSchema = z.object({
  id: noTodoText(1, 30),
  label: noTodoText(1, 40),
  handle: noTodoText(1, 80),
  href: safeExternalUrlSchema,
  icon: iconKeySchema,
});

export const imageAssetSchema = z.object({
  src: publicImagePathSchema,
  alt: noTodoText(4, 180),
  caption: noTodoText(2, 180).optional(),
});

export const highlightStatSchema = z.object({
  label: noTodoText(2, 60),
  value: noTodoText(1, 60),
  detail: noTodoText(2, 120).optional(),
});

export const terminalLineSchema = z.object({
  key: noTodoText(1, 40),
  value: noTodoText(1, 160),
});

export const contactTopicSchema = z.object({
  value: z.enum(["general", "project", "collaboration", "other"]),
  label: noTodoText(2, 60),
});

export const siteSchema = z.object({
  name: noTodoText(2, 80),
  shortName: noTodoText(1, 10),
  handle: noTodoText(2, 40),
  title: noTodoText(2, 120),
  seoDescription: noTodoText(20, 260),
  keywords: z.array(noTodoText(2, 60)).min(3),
  email: z.string().trim().pipe(z.email().max(254)),
  emailHref: safeHrefSchema,
  availability: noTodoText(2, 120).optional(),
  location: z.object({
    city: noTodoText(2, 60),
    country: noTodoText(2, 60),
    label: noTodoText(2, 100),
  }),
  navLinks: z.array(navLinkSchema).min(3),
  socials: z.array(socialLinkSchema).min(1),
  hero: z.object({
    greeting: noTodoText(2, 60),
    headline: z.object({
      before: noTodoText(2, 80),
      accent: noTodoText(2, 40),
      after: noTodoText(2, 100),
    }),
    subheadline: noTodoText(10, 260),
    roles: z.array(noTodoText(2, 60)).min(1),
    primaryCta: z.object({
      label: noTodoText(2, 40),
      href: safeHrefSchema,
      icon: iconKeySchema,
    }),
    secondaryCta: z.object({
      label: noTodoText(2, 40),
      href: safeHrefSchema,
      icon: iconKeySchema,
    }),
  }),
  about: z.object({
    heading: noTodoText(2, 60),
    bio: noTodoText(20, 600),
    highlights: z.array(highlightStatSchema).min(3).max(4),
  }),
  avatar: z.object({
    hero: imageAssetSchema,
    about: imageAssetSchema,
  }),
  terminal: z.object({
    command: noTodoText(2, 80),
    lines: z.array(terminalLineSchema).min(2),
  }),
  contact: z.object({
    heading: noTodoText(2, 60),
    subheading: noTodoText(10, 240),
    topics: z.array(contactTopicSchema).min(2),
  }),
  footer: z.object({
    copyrightHolder: noTodoText(2, 80),
    builtWith: noTodoText(4, 140),
  }),
});

export type SiteContent = z.infer<typeof siteSchema>;

export const projectSchema = z.object({
  slug: z
    .string()
    .trim()
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Slug must be lowercase kebab-case"),
  title: noTodoText(3, 100),
  shortTitle: noTodoText(2, 50),
  summary: noTodoText(10, 220),
  description: noTodoText(20, 600),
  featured: z.boolean(),
  role: noTodoText(2, 80).optional(),
  timeframe: noTodoText(2, 60).optional(),
  stack: z.array(iconKeySchema).min(1),
  tags: z.array(noTodoText(2, 40)).min(1),
  images: z.array(imageAssetSchema).min(1),
  repo: safeExternalUrlSchema.optional(),
  live: safeExternalUrlSchema.optional(),
  caseStudy: z.object({
    problem: noTodoText(20, 600),
    approach: noTodoText(20, 700),
    decisions: z.array(noTodoText(10, 260)).min(2),
    outcome: noTodoText(10, 400).optional(),
    metrics: z.array(noTodoText(2, 80)).min(1).optional(),
  }),
});

export type Project = z.infer<typeof projectSchema>;

export const projectsCollectionSchema = z
  .array(projectSchema)
  .min(1)
  .superRefine((projects, ctx) => {
    const seenSlugs = new Set<string>();
    const seenAnyProjectUrl = new Map<string, { idx: number; slug: string }>();

    projects.forEach((project, idx) => {
      if (seenSlugs.has(project.slug)) {
        ctx.addIssue({
          code: "custom",
          path: [idx, "slug"],
          message: `Duplicate project slug "${project.slug}"`,
        });
      }
      seenSlugs.add(project.slug);

      if (project.repo) {
        const normalizedRepo = normalizeUrl(project.repo);
        const existing = seenAnyProjectUrl.get(normalizedRepo);
        if (existing && existing.idx !== idx) {
          ctx.addIssue({
            code: "custom",
            path: [idx, "repo"],
            message: `Duplicate repo URL "${project.repo}" already used by "${existing.slug}"`,
          });
        } else {
          seenAnyProjectUrl.set(normalizedRepo, { idx, slug: project.slug });
        }
      }

      if (project.live) {
        const normalizedLive = normalizeUrl(project.live);
        const existing = seenAnyProjectUrl.get(normalizedLive);
        if (existing && existing.idx !== idx) {
          ctx.addIssue({
            code: "custom",
            path: [idx, "live"],
            message: `Duplicate live URL "${project.live}" already used by "${existing.slug}"`,
          });
        } else {
          seenAnyProjectUrl.set(normalizedLive, { idx, slug: project.slug });
        }
      }
    });
  });

export const skillCategoryIdSchema = z.enum([
  "frontend",
  "backend",
  "database",
  "ml",
  "devops",
]);

export type SkillCategoryId = z.infer<typeof skillCategoryIdSchema>;

export const skillFilterTabIdSchema = z.enum([
  "all",
  "frontend",
  "backend",
  "database",
  "ml",
  "devops",
]);

export type SkillFilterTabId = z.infer<typeof skillFilterTabIdSchema>;

export const skillBentoSpanSchema = z.enum(["wide", "tall", "normal"]);
export type SkillBentoSpan = z.infer<typeof skillBentoSpanSchema>;

export const skillLevelSchema = z.enum(["Daily use", "Core skill", "Strong"]);

export const skillSchema = z.object({
  name: noTodoText(1, 40),
  category: skillCategoryIdSchema,
  icon: iconKeySchema,
  level: skillLevelSchema,
  usedIn: z.array(noTodoText(2, 40)).min(1),
  featured: z.boolean(),
});

export type Skill = z.infer<typeof skillSchema>;

export const learningSkillSchema = z.object({
  name: noTodoText(2, 40),
  icon: iconKeySchema,
});

export type LearningSkill = z.infer<typeof learningSkillSchema>;

export const skillCategoryMetaSchema = z.object({
  id: skillCategoryIdSchema,
  label: noTodoText(2, 40),
  icon: iconKeySchema,
  bentoSpan: skillBentoSpanSchema,
});

export type SkillCategoryMeta = z.infer<typeof skillCategoryMetaSchema>;

export const skillsFilterTabSchema = z.object({
  id: skillFilterTabIdSchema,
  label: noTodoText(2, 40),
});

export type SkillFilterTab = z.infer<typeof skillsFilterTabSchema>;

export const skillsCollectionSchema = z
  .object({
    skills: z.array(skillSchema).min(1),
    learningSkills: z.array(learningSkillSchema).min(1),
    categories: z.array(skillCategoryMetaSchema).min(1),
    filterTabs: z.array(skillsFilterTabSchema).min(1),
  })
  .superRefine((data, ctx) => {
    const names = new Set<string>();
    data.skills.forEach((skill, idx) => {
      const normalized = skill.name.trim().toLowerCase();
      if (names.has(normalized)) {
        ctx.addIssue({
          code: "custom",
          path: ["skills", idx, "name"],
          message: `Duplicate skill name "${skill.name}"`,
        });
      }
      names.add(normalized);

      if (
        normalized === "google cloud" &&
        skill.usedIn.some((u) => /aws/i.test(u))
      ) {
        ctx.addIssue({
          code: "custom",
          path: ["skills", idx, "usedIn"],
          message: "Google Cloud skill cannot reference an AWS project",
        });
      }
    });
  });

export type SkillsContent = z.infer<typeof skillsCollectionSchema>;

export const experienceEntrySchema = z.object({
  id: z.string().trim().min(1),
  kind: z.enum(["education", "experience"]),
  period: noTodoText(4, 40),
  title: noTodoText(2, 120),
  organization: noTodoText(2, 120),
  location: noTodoText(2, 80).optional(),
  description: noTodoText(10, 400).optional(),
  highlights: z.array(noTodoText(4, 200)).min(1).optional(),
  current: z.boolean().optional(),
});

export type ExperienceEntry = z.infer<typeof experienceEntrySchema>;

export const experienceCollectionSchema = z.object({
  education: z.array(experienceEntrySchema).min(1),
  work: z.array(experienceEntrySchema),
});

export type ExperienceContent = z.infer<typeof experienceCollectionSchema>;

export const processStepSchema = z.object({
  step: z.string().trim().regex(/^0[1-9]$/),
  title: noTodoText(2, 40),
  summary: noTodoText(8, 220),
  icon: iconKeySchema,
});

export type ProcessStep = z.infer<typeof processStepSchema>;

export const processStepsSchema = z.array(processStepSchema).length(4);

export const writingPostSchema = z.object({
  slug: z
    .string()
    .trim()
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
  title: noTodoText(4, 140),
  summary: noTodoText(10, 300),
  url: safeExternalUrlSchema,
  publishedAt: noTodoText(4, 40),
  readingTime: noTodoText(2, 30).optional(),
  tags: z.array(noTodoText(2, 30)).min(1),
});

export type WritingPost = z.infer<typeof writingPostSchema>;

export const writingConfigSchema = z.object({
  heading: noTodoText(2, 60),
  publicationName: noTodoText(2, 40),
  profileUrl: safeExternalUrlSchema,
  summary: noTodoText(10, 260),
  posts: z.array(writingPostSchema),
});

export type WritingContent = z.infer<typeof writingConfigSchema>;
