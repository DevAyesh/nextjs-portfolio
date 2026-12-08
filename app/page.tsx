import { BackToTop } from "@/components/layout/back-to-top";
import { ScrollProgress } from "@/components/layout/scroll-progress";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { HeroSection } from "@/components/sections/hero-section";
import { SelectedWorkSection } from "@/components/sections/selected-work-section";
import { projects } from "@/content/projects";
import { hasResumePdf, RESUME_PDF_PATH } from "@/lib/resume";

export default function HomePage() {
  const resumeHref = hasResumePdf() ? RESUME_PDF_PATH : undefined;

  return (
    <div className="flex min-h-screen flex-col">
      <ScrollProgress />
      <SiteHeader visibleSectionIds={["work"]} resumeHref={resumeHref} />

      <main id="main-content" className="flex-1">
        <HeroSection resumeHref={resumeHref} />
        <SelectedWorkSection
          projects={projects}
          caseStudyRoutesEnabled={false}
        />
      </main>

      <SiteFooter />
      <BackToTop />
    </div>
  );
}
