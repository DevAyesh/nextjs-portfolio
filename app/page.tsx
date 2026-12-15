import { BackToTop } from "@/components/layout/back-to-top";
import { ScrollProgress } from "@/components/layout/scroll-progress";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { AboutSection } from "@/components/sections/about-section";
import { ContactSection } from "@/components/sections/contact-section";
import { ExperienceSection } from "@/components/sections/experience-section";
import { HeroSection } from "@/components/sections/hero-section";
import { SelectedWorkSection } from "@/components/sections/selected-work-section";
import { SkillsSection } from "@/components/sections/skills-section";
import { WritingSection } from "@/components/sections/writing-section";
import {
  educationEntries,
  workExperienceEntries,
} from "@/content/experience";
import { writingConfig } from "@/content/posts";
import { processSteps } from "@/content/process";
import { projects } from "@/content/projects";
import { skillsData } from "@/content/skills";
import { hasResumePdf, RESUME_PDF_PATH } from "@/lib/resume";

export default function HomePage() {
  const resumeHref = hasResumePdf() ? RESUME_PDF_PATH : undefined;

  const hasExperienceSection =
    educationEntries.length > 0 || workExperienceEntries.length > 0;
  const hasWritingSection = writingConfig.posts.length > 0;

  const visibleSectionIds = [
    "work",
    "about",
    "skills",
    ...(hasExperienceSection ? ["experience"] : []),
    ...(hasWritingSection ? ["writing"] : []),
    "contact",
  ];

  const labelOverrides: Record<string, string> | undefined =
    workExperienceEntries.length === 0
      ? { experience: "Education" }
      : undefined;

  return (
    <div className="flex min-h-screen flex-col">
      <ScrollProgress />
      <SiteHeader
        visibleSectionIds={visibleSectionIds}
        labelOverrides={labelOverrides}
        resumeHref={resumeHref}
      />

      <main id="main-content" className="flex-1">
        <HeroSection resumeHref={resumeHref} />
        <SelectedWorkSection
          projects={projects}
          caseStudyRoutesEnabled={false}
        />
        <AboutSection processSteps={processSteps} />
        <SkillsSection data={skillsData} />
        <ExperienceSection
          education={educationEntries}
          work={workExperienceEntries}
        />
        <WritingSection writing={writingConfig} />
        <ContactSection />
      </main>

      <SiteFooter
        visibleSectionIds={visibleSectionIds}
        labelOverrides={labelOverrides}
      />
      <BackToTop />
    </div>
  );
}
