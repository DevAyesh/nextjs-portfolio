import { processStepsSchema, type ProcessStep } from "@/content/schemas";

export const processSteps: ProcessStep[] = processStepsSchema.parse([
  {
    step: "01",
    title: "Research",
    summary:
      "Clarify constraints, data flow, and edge cases before choosing tools or writing code.",
    icon: "search",
  },
  {
    step: "02",
    title: "Design",
    summary:
      "Map API contracts, schemas, and accessible component structure for clear maintainability.",
    icon: "layers",
  },
  {
    step: "03",
    title: "Build",
    summary:
      "Implement modular, strongly typed code with clean validation and focused tests.",
    icon: "code",
  },
  {
    step: "04",
    title: "Deploy",
    summary:
      "Ship with automated checks, security headers, and observable runtime telemetry.",
    icon: "terminal",
  },
]);
