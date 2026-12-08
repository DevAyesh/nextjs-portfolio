import type { ComponentType, CSSProperties, SVGAttributes } from "react";
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  BookOpen,
  Briefcase,
  Calendar,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Clock,
  Code2,
  Command,
  Copy,
  Cpu,
  Database,
  Download,
  ExternalLink,
  FileText,
  FolderGit2,
  GraduationCap,
  Layers,
  Loader2,
  Mail,
  MapPin,
  Maximize2,
  Menu,
  Moon,
  Monitor,
  Palette,
  Printer,
  Search,
  Send,
  Server,
  Sparkles,
  Sun,
  Terminal,
  Wrench,
  X,
} from "lucide-react";
import { FaJava, FaLinkedin, FaMedium } from "react-icons/fa6";
import {
  SiAmazonwebservices,
  SiAndroid,
  SiAndroidstudio,
  SiCss3,
  SiDjango,
  SiDocker,
  SiExpress,
  SiFastapi,
  SiFirebase,
  SiGithub,
  SiGithubactions,
  SiGraphql,
  SiHtml5,
  SiJavascript,
  SiJupyter,
  SiKubernetes,
  SiMongodb,
  SiMysql,
  SiNextdotjs,
  SiNodedotjs,
  SiNumpy,
  SiPandas,
  SiPostman,
  SiPython,
  SiPytorch,
  SiReact,
  SiScikitlearn,
  SiSpringboot,
  SiTailwindcss,
  SiTensorflow,
  SiTypescript,
  SiVscodium,
} from "react-icons/si";

export type IconSvgComponent = ComponentType<
  SVGAttributes<SVGElement> & {
    size?: number | string;
    strokeWidth?: number | string;
    style?: CSSProperties;
  }
>;

export interface IconEntry {
  component: IconSvgComponent;
  kind: "ui" | "brand";
  label: string;
  brandColorVar?: string;
}

function ui(component: IconSvgComponent, label: string): IconEntry {
  return { component, kind: "ui", label };
}

function brand(
  component: IconSvgComponent,
  label: string,
  brandColorVar: string
): IconEntry {
  return { component, kind: "brand", label, brandColorVar };
}

export const ICONS = {
  // UI Icons (lucide-react)
  sun: ui(Sun, "Light theme"),
  moon: ui(Moon, "Dark theme"),
  monitor: ui(Monitor, "System theme"),
  palette: ui(Palette, "Accent color"),
  check: ui(Check, "Check"),
  "chevron-down": ui(ChevronDown, "Chevron down"),
  "chevron-left": ui(ChevronLeft, "Chevron left"),
  "chevron-right": ui(ChevronRight, "Chevron right"),
  "chevron-up": ui(ChevronUp, "Chevron up"),
  "arrow-up": ui(ArrowUp, "Arrow up"),
  "arrow-up-right": ui(ArrowUpRight, "Open link"),
  "arrow-right": ui(ArrowRight, "Arrow right"),
  "arrow-left": ui(ArrowLeft, "Arrow left"),
  menu: ui(Menu, "Open menu"),
  x: ui(X, "Close"),
  mail: ui(Mail, "Email"),
  copy: ui(Copy, "Copy"),
  download: ui(Download, "Download"),
  "external-link": ui(ExternalLink, "External link"),
  "file-text": ui(FileText, "Resume"),
  terminal: ui(Terminal, "Terminal"),
  sparkles: ui(Sparkles, "Highlights"),
  code: ui(Code2, "Frontend"),
  server: ui(Server, "Backend"),
  database: ui(Database, "Database"),
  cpu: ui(Cpu, "ML & Data"),
  wrench: ui(Wrench, "Tools & DevOps"),
  "graduation-cap": ui(GraduationCap, "Education"),
  briefcase: ui(Briefcase, "Experience"),
  "book-open": ui(BookOpen, "Writing"),
  "map-pin": ui(MapPin, "Location"),
  send: ui(Send, "Send"),
  command: ui(Command, "Command palette"),
  search: ui(Search, "Search"),
  loader: ui(Loader2, "Loading"),
  "alert-circle": ui(AlertCircle, "Error"),
  "check-circle": ui(CheckCircle2, "Success"),
  "folder-git": ui(FolderGit2, "Projects"),
  layers: ui(Layers, "Architecture"),
  calendar: ui(Calendar, "Timeframe"),
  clock: ui(Clock, "Duration"),
  printer: ui(Printer, "Print"),
  maximize: ui(Maximize2, "Expand"),

  // Frontend Tech
  react: brand(SiReact, "React", "var(--brand-react)"),
  nextjs: brand(SiNextdotjs, "Next.js", "var(--brand-nextjs)"),
  typescript: brand(SiTypescript, "TypeScript", "var(--brand-typescript)"),
  javascript: brand(SiJavascript, "JavaScript", "var(--brand-javascript)"),
  html: brand(SiHtml5, "HTML5", "var(--brand-html)"),
  css: brand(SiCss3, "CSS3", "var(--brand-css)"),
  tailwind: brand(SiTailwindcss, "Tailwind CSS", "var(--brand-tailwind)"),

  // Backend Tech
  nodejs: brand(SiNodedotjs, "Node.js", "var(--brand-nodejs)"),
  express: brand(SiExpress, "Express", "var(--brand-express)"),
  python: brand(SiPython, "Python", "var(--brand-python)"),
  django: brand(SiDjango, "Django", "var(--brand-django)"),
  fastapi: brand(SiFastapi, "FastAPI", "var(--brand-fastapi)"),
  java: brand(FaJava, "Java", "var(--brand-java)"),

  // Database
  mongodb: brand(SiMongodb, "MongoDB", "var(--brand-mongodb)"),
  mysql: brand(SiMysql, "MySQL", "var(--brand-mysql)"),
  firebase: brand(SiFirebase, "Firebase", "var(--brand-firebase)"),

  // ML & Data
  tensorflow: brand(SiTensorflow, "TensorFlow", "var(--brand-tensorflow)"),
  pytorch: brand(SiPytorch, "PyTorch", "var(--brand-pytorch)"),
  numpy: brand(SiNumpy, "NumPy", "var(--brand-numpy)"),
  pandas: brand(SiPandas, "Pandas", "var(--brand-pandas)"),
  sklearn: brand(SiScikitlearn, "Scikit-learn", "var(--brand-sklearn)"),

  // DevOps & Tools
  docker: brand(SiDocker, "Docker", "var(--brand-docker)"),
  github: brand(SiGithub, "GitHub", "var(--brand-github)"),
  "github-actions": brand(
    SiGithubactions,
    "GitHub Actions",
    "var(--brand-actions)"
  ),
  vscode: brand(SiVscodium, "VS Code", "var(--brand-vscode)"),
  postman: brand(SiPostman, "Postman", "var(--brand-postman)"),
  "android-studio": brand(
    SiAndroidstudio,
    "Android Studio",
    "var(--brand-android)"
  ),
  android: brand(SiAndroid, "Android", "var(--brand-android)"),
  jupyter: brand(SiJupyter, "Jupyter", "var(--brand-jupyter)"),
  aws: brand(SiAmazonwebservices, "AWS", "var(--brand-aws)"),

  // Learning
  "spring-boot": brand(SiSpringboot, "Spring Boot", "var(--brand-springboot)"),
  graphql: brand(SiGraphql, "GraphQL", "var(--brand-graphql)"),
  kubernetes: brand(SiKubernetes, "Kubernetes", "var(--brand-kubernetes)"),

  // Socials
  linkedin: brand(FaLinkedin, "LinkedIn", "var(--brand-linkedin)"),
  medium: brand(FaMedium, "Medium", "var(--brand-medium)"),
} as const satisfies Record<string, IconEntry>;

export type IconKey = keyof typeof ICONS;

export const ICON_KEYS = Object.keys(ICONS) as [IconKey, ...IconKey[]];

export function getIconLabel(key: IconKey): string {
  return ICONS[key].label;
}
