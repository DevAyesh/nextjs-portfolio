import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { experienceData } from "@/content/experience";
import { writingConfig } from "@/content/posts";
import { processSteps } from "@/content/process";
import { featuredProjects, projects } from "@/content/projects";
import {
  containsTodoMarker,
  experienceCollectionSchema,
  normalizeUrl,
  noTodoText,
  processStepsSchema,
  projectsCollectionSchema,
  safeExternalUrlSchema,
  safeHrefSchema,
  siteSchema,
  skillsCollectionSchema,
  writingConfigSchema,
} from "@/content/schemas";
import { site } from "@/content/site";
import { coreSkills, learningSkills, skills, skillsData } from "@/content/skills";
import { ICONS } from "@/lib/icons";

function collectStrings(value: unknown, trail = "root"): { path: string; value: string }[] {
  if (typeof value === "string") {
    return [{ path: trail, value }];
  }
  if (Array.isArray(value)) {
    return value.flatMap((item, idx) =>
      collectStrings(item, `${trail}[${idx}]`)
    );
  }
  if (value && typeof value === "object") {
    return Object.entries(value).flatMap(([key, val]) =>
      collectStrings(val, `${trail}.${key}`)
    );
  }
  return [];
}

function collectLinkFields(
  value: unknown,
  trail = "root"
): { path: string; value: string }[] {
  const linkKeys = new Set(["href", "emailHref", "repo", "live", "url", "profileUrl"]);
  if (Array.isArray(value)) {
    return value.flatMap((item, idx) =>
      collectLinkFields(item, `${trail}[${idx}]`)
    );
  }
  if (value && typeof value === "object") {
    return Object.entries(value).flatMap(([key, val]) => {
      if (linkKeys.has(key) && typeof val === "string") {
        return [{ path: `${trail}.${key}`, value: val }];
      }
      return collectLinkFields(val, `${trail}.${key}`);
    });
  }
  return [];
}

describe("Content schemas & seeded data integrity", () => {
  it("parses all content exports cleanly with Zod schemas", () => {
    expect(() => siteSchema.parse(site)).not.toThrow();
    expect(() => projectsCollectionSchema.parse(projects)).not.toThrow();
    expect(() => skillsCollectionSchema.parse(skillsData)).not.toThrow();
    expect(() => experienceCollectionSchema.parse(experienceData)).not.toThrow();
    expect(() => processStepsSchema.parse(processSteps)).not.toThrow();
    expect(() => writingConfigSchema.parse(writingConfig)).not.toThrow();
  });

  it("matches expected counts from the seeded portfolio dataset", () => {
    expect(projects).toHaveLength(6);
    expect(featuredProjects).toHaveLength(3);
    expect(skills).toHaveLength(28);
    expect(coreSkills).toHaveLength(6);
    expect(learningSkills).toHaveLength(3);
    expect(experienceData.education).toHaveLength(3);
    expect(processSteps).toHaveLength(4);
    expect(site.socials).toHaveLength(3);
  });

  it("resolves every icon key referenced in content inside lib/icons.ts", () => {
    const iconKeys = [
      ...site.socials.map((s) => s.icon),
      site.hero.primaryCta.icon,
      site.hero.secondaryCta.icon,
      ...projects.flatMap((p) => p.stack),
      ...skills.map((s) => s.icon),
      ...learningSkills.map((s) => s.icon),
      ...skillsData.categories.map((c) => c.icon),
      ...processSteps.map((s) => s.icon),
    ];

    for (const key of iconKeys) {
      expect(ICONS).toHaveProperty(key);
    }
  });

  it("never leaks TODO markers or placeholder phone/social strings into rendered content", () => {
    const allStrings = [
      ...collectStrings(site, "site"),
      ...collectStrings(projects, "projects"),
      ...collectStrings(skillsData, "skillsData"),
      ...collectStrings(experienceData, "experienceData"),
      ...collectStrings(processSteps, "processSteps"),
      ...collectStrings(writingConfig, "writingConfig"),
    ];

    for (const entry of allStrings) {
      expect(containsTodoMarker(entry.value), entry.path).toBe(false);
      expect(entry.value, entry.path).not.toContain("+94 77 123 4567");
      expect(entry.value, entry.path).not.toContain("stackoverflow.com");
      expect(entry.value, entry.path).not.toContain("instagram.com");
    }
  });

  it("has zero '#', empty, or placeholder link values across all content", () => {
    const links = [
      ...collectLinkFields(site, "site"),
      ...collectLinkFields(projects, "projects"),
      ...collectLinkFields(writingConfig, "writingConfig"),
    ];

    expect(links.length).toBeGreaterThan(0);

    for (const link of links) {
      expect(link.value.trim(), link.path).not.toBe("");
      expect(link.value.trim(), link.path).not.toBe("#");
      expect(() => safeHrefSchema.parse(link.value)).not.toThrow();
    }
  });

  it("has zero duplicate external URLs across projects", () => {
    const seen = new Map<string, string>();
    for (const project of projects) {
      for (const field of ["repo", "live"] as const) {
        const raw = project[field];
        if (!raw) continue;
        const normalized = normalizeUrl(raw);
        expect(seen.has(normalized), `${project.slug}.${field} duplicates ${seen.get(normalized)}`).toBe(false);
        seen.set(normalized, `${project.slug}.${field}`);
      }
    }
  });

  it("verifies every referenced public image asset exists on disk", () => {
    const imagePaths = [
      site.avatar.hero.src,
      site.avatar.about.src,
      ...projects.flatMap((p) => p.images.map((img) => img.src)),
    ];

    for (const src of imagePaths) {
      const fullPath = path.join(process.cwd(), "public", src.replace(/^\//, ""));
      expect(fs.existsSync(fullPath), `Missing image asset: ${src}`).toBe(true);
    }
  });

  it("keeps the 92% accuracy claim only on Credit Risk and omits other project outcomes", () => {
    const creditRisk = projects.find(
      (p) => p.slug === "credit-risk-prediction-model"
    );
    expect(creditRisk).toBeDefined();
    expect(creditRisk?.caseStudy.outcome).toContain("92%");
    expect(creditRisk?.caseStudy.metrics).toEqual(["92% accuracy (XGBoost)"]);
    expect(creditRisk?.repo).toBeUndefined();

    const otherProjects = projects.filter(
      (p) => p.slug !== "credit-risk-prediction-model"
    );
    for (const project of otherProjects) {
      expect(project.caseStudy.outcome, project.slug).toBeUndefined();
      expect(project.caseStudy.metrics, project.slug).toBeUndefined();
    }
  });

  it("fixes the SmartInventory AWS skill mismatch and omits unverified repo URL", () => {
    const smartInventory = projects.find(
      (p) => p.slug === "smartinventory-aws-cloud-deployment"
    );
    expect(smartInventory?.stack).toContain("aws");
    expect(smartInventory?.repo).toBeUndefined();

    const awsSkill = skills.find((s) => s.name === "AWS");
    expect(awsSkill).toBeDefined();
    expect(awsSkill?.usedIn).toContain("SmartInventory AWS");
    expect(skills.find((s) => s.name === "Google Cloud")).toBeUndefined();
  });
});

describe("Negative validation rules", () => {
  it("fails if any href or external URL is '#' or empty", () => {
    expect(safeHrefSchema.safeParse("#").success).toBe(false);
    expect(safeHrefSchema.safeParse("").success).toBe(false);
    expect(safeHrefSchema.safeParse("   ").success).toBe(false);
    expect(safeHrefSchema.safeParse("javascript:alert(1)").success).toBe(false);

    expect(safeExternalUrlSchema.safeParse("#").success).toBe(false);
    expect(safeExternalUrlSchema.safeParse("").success).toBe(false);
    expect(safeExternalUrlSchema.safeParse("https://stackoverflow.com").success).toBe(false);
    expect(safeExternalUrlSchema.safeParse("https://instagram.com/").success).toBe(false);
  });

  it("fails if any repo or live URL is duplicated across projects", () => {
    const [first, second] = projects;
    expect(first).toBeDefined();
    expect(second).toBeDefined();
    if (!first || !second) return;

    const dupRepo = [
      first,
      { ...second, repo: "https://github.com/DevAyesh/AppStruct.git/" },
    ];
    expect(projectsCollectionSchema.safeParse(dupRepo).success).toBe(false);

    const dupLive = [
      first,
      { ...second, live: "https://app-struct.vercel.app" },
    ];
    expect(projectsCollectionSchema.safeParse(dupLive).success).toBe(false);

    const crossFieldDup = [
      first,
      { ...second, repo: first.live },
    ];
    expect(projectsCollectionSchema.safeParse(crossFieldDup).success).toBe(false);
  });

  it("fails if a rendered text field contains TODO(user)", () => {
    expect(noTodoText().safeParse("TODO(user): add role").success).toBe(false);
    expect(noTodoText().safeParse("TODO: pending").success).toBe(false);
  });
});
