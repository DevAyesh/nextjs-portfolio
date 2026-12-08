import { siteSchema, type SiteContent } from "@/content/schemas";

// TODO(user): Supply public/resume.pdf so direct PDF download buttons activate alongside /resume.
// TODO(user): Add verified social profiles (e.g., Stack Overflow, X) to socials below if desired; placeholder links and fake phone numbers were removed.
// TODO(user): Optionally replace /images/profile.png and /images/profile3.png with fresh high-resolution portraits.

export const site: SiteContent = siteSchema.parse({
  name: "Ayesh Madhuranga",
  shortName: "AM",
  handle: "DevAyesh",
  title: "Software Engineer & Full Stack Developer",
  seoDescription:
    "Portfolio of Ayesh Madhuranga, a Software Engineer and Full Stack Developer in Colombo specializing in Next.js, React, Node.js, Python, and AWS Cloud.",
  keywords: [
    "Ayesh Madhuranga",
    "Software Engineer",
    "Full Stack Developer",
    "Next.js Developer",
    "React Developer",
    "Node.js Developer",
    "Python Developer",
    "Machine Learning",
    "AWS Cloud",
    "Web Developer Sri Lanka",
    "DevAyesh",
    "AppStruct",
  ],
  email: "ayeshmaduranga2001@gmail.com",
  emailHref: "mailto:ayeshmaduranga2001@gmail.com",
  // TODO(user): Confirm availability badge text (e.g., "Open to internships & junior roles"). Leaving omitted until confirmed.
  location: {
    city: "Colombo",
    country: "Sri Lanka",
    label: "Colombo, Sri Lanka",
  },
  navLinks: [
    { label: "Work", href: "#work", sectionId: "work" },
    { label: "About", href: "#about", sectionId: "about" },
    { label: "Skills", href: "#skills", sectionId: "skills" },
    { label: "Experience", href: "#experience", sectionId: "experience" },
    { label: "Writing", href: "#writing", sectionId: "writing" },
    { label: "Contact", href: "#contact", sectionId: "contact" },
  ],
  socials: [
    {
      id: "github",
      label: "GitHub",
      handle: "DevAyesh",
      href: "https://github.com/DevAyesh",
      icon: "github",
    },
    {
      id: "linkedin",
      label: "LinkedIn",
      handle: "Ayesh Madhuranga",
      href: "https://www.linkedin.com/in/ayesh-madhuranga-nawarathna-4b2a33217",
      icon: "linkedin",
    },
    {
      id: "medium",
      label: "Medium",
      handle: "@amnlkk2001",
      href: "https://medium.com/@amnlkk2001",
      icon: "medium",
    },
  ],
  hero: {
    greeting: "Hi, I'm Ayesh Madhuranga",
    headline: {
      before: "Engineering",
      accent: "reliable",
      after: "software across web, mobile, and cloud.",
    },
    subheadline:
      "Full stack developer focused on clear architecture, dependable APIs, and practical applications built with Next.js, Node.js, Python, and AWS.",
    roles: [
      "Software Engineer",
      "Full Stack Developer",
      "AI Enthusiast",
      "DevOps Learner",
    ],
    primaryCta: {
      label: "Selected work",
      href: "#work",
      icon: "folder-git",
    },
    secondaryCta: {
      label: "Resume",
      href: "/resume",
      icon: "file-text",
    },
  },
  about: {
    heading: "About",
    bio: "I am an IT undergraduate at HORIZON Campus and a full stack developer who enjoys building practical applications across web, mobile, and cloud. I focus on clear architecture, reliable systems, and straightforward user experiences brought to life through real projects and steady learning.",
    highlights: [
      {
        label: "Degree",
        value: "BSc (Hons) IT",
        detail: "HORIZON Campus, 2022 - Present",
      },
      {
        label: "Focus",
        value: "Full Stack & Cloud",
        detail: "Next.js, Node.js, Python, AWS",
      },
      {
        label: "Location",
        value: "Colombo, LK",
        detail: "Sri Lanka (UTC+5:30)",
      },
    ],
  },
  avatar: {
    hero: {
      src: "/images/profile3.png",
      alt: "Ayesh Madhuranga, Software Engineer and Full Stack Developer",
    },
    about: {
      src: "/images/profile.png",
      alt: "Portrait of Ayesh Madhuranga",
    },
  },
  terminal: {
    command: "whoami --profile",
    lines: [
      { key: "name", value: "Ayesh Madhuranga (DevAyesh)" },
      { key: "education", value: "BSc (Hons) IT, HORIZON Campus" },
      { key: "location", value: "Colombo, Sri Lanka" },
      {
        key: "core_stack",
        value: "TypeScript, Next.js, Node.js, Python, Java, AWS",
      },
      { key: "learning", value: "Spring Boot, GraphQL, Kubernetes" },
    ],
  },
  contact: {
    heading: "Get in touch",
    subheading:
      "Have a project, role, or technical question? Send a message directly or reach out through any of the channels listed here.",
    topics: [
      { value: "general", label: "General Inquiry" },
      { value: "project", label: "Project Inquiry" },
      { value: "collaboration", label: "Collaboration" },
      { value: "other", label: "Other" },
    ],
  },
  footer: {
    copyrightHolder: "Ayesh Madhuranga",
    builtWith: "Built with Next.js, TypeScript, Tailwind CSS, and Motion.",
  },
});
