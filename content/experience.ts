import {
  experienceCollectionSchema,
  type ExperienceContent,
  type ExperienceEntry,
} from "@/content/schemas";

// TODO(user): Add internship, freelance, or software engineering work experience entries to `work` below.

export const experienceData: ExperienceContent =
  experienceCollectionSchema.parse({
    education: [
      {
        id: "horizon-bsc-it",
        kind: "education",
        period: "2022 - Present",
        title: "BSc (Hons) in Information Technology",
        organization: "HORIZON Campus",
        description:
          "Reading for an honors degree specializing in Information Technology with a focus on Full Stack Development.",
        current: true,
      },
      {
        id: "rajasinghe-al",
        kind: "education",
        period: "2018 - 2020",
        title: "G.C.E. Advanced Level (Technology Stream)",
        organization: "Rajasinghe Central College, Hanwella",
      },
      {
        id: "rajasinghe-ol",
        kind: "education",
        period: "2012 - 2017",
        title: "G.C.E. Ordinary Level",
        organization: "Rajasinghe Central College, Hanwella",
      },
    ],
    work: [],
  });

export const educationEntries: ExperienceEntry[] = experienceData.education;
export const workExperienceEntries: ExperienceEntry[] = experienceData.work;
