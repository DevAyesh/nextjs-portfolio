import { projectsCollectionSchema, type Project } from "@/content/schemas";

export const projects: Project[] = projectsCollectionSchema.parse([
  {
    slug: "appstruct-ai-blueprint-generator",
    title: "AppStruct - AI-Powered Blueprint Generator",
    shortTitle: "AppStruct",
    summary:
      "Full-stack application that turns product ideas into structured software architecture blueprints using Google Gemini AI.",
    description:
      "A full-stack web application that transforms app ideas into detailed architectural blueprints using Google Gemini AI, featuring real-time streaming, user authentication, and a clean modern UI built with React and Tailwind CSS.",
    featured: true,
    // TODO(user): Add your specific role (e.g., "Sole Full Stack Developer") and timeframe for AppStruct.
    stack: ["react", "tailwind", "nodejs", "mongodb"],
    tags: ["Full Stack", "Generative AI", "Streaming"],
    images: [
      {
        src: "/images/project1.png",
        alt: "AppStruct web application generating software architecture blueprints",
      },
    ],
    repo: "https://github.com/DevAyesh/AppStruct",
    live: "https://app-struct.vercel.app/",
    caseStudy: {
      problem:
        "Early-stage builders and students often move straight into coding without mapping routes, data models, or system boundaries, leading to avoidable rework.",
      approach:
        "Built a full-stack React and Node.js application integrated with Google Gemini AI to stream structured architecture blueprints, component breakdowns, and implementation plans from a single prompt.",
      decisions: [
        "Streamed AI responses incrementally so users can read architectural sections immediately rather than waiting for full generation.",
        "Added user authentication so generated blueprints persist reliably for iterative review.",
      ],
      // TODO(user): Add concrete outcome and measurable metrics (e.g., users, latency, blueprint count) for AppStruct.
    },
  },
  {
    slug: "smartinventory-aws-cloud-deployment",
    title: "SmartInventory - AWS Cloud Deployment",
    shortTitle: "SmartInventory AWS",
    summary:
      "Multi-tier inventory web application deployed on AWS using VPC isolation, EC2, private RDS MySQL, S3, ALB, and CloudWatch.",
    description:
      "Designed and deployed an inventory management web application on AWS using a multi-tier architecture. Built a VPC with public and private subnets, hosted the web server on EC2 with Apache, deployed MySQL on RDS in a private subnet, integrated S3 for static assets, and configured an Application Load Balancer monitored via CloudWatch.",
    featured: true,
    // TODO(user): Add your specific role and timeframe for SmartInventory AWS Cloud Deployment.
    stack: ["aws", "mysql", "docker"],
    tags: ["Cloud Architecture", "AWS VPC", "Infrastructure"],
    images: [
      {
        src: "/images/project6_aws_arch.png",
        alt: "SmartInventory multi-tier AWS VPC architecture diagram",
        caption: "Multi-tier VPC architecture across public and private subnets",
      },
      {
        src: "/images/project6_aws_dashboard.png",
        alt: "SmartInventory web application inventory dashboard",
        caption: "Inventory dashboard hosted behind the Application Load Balancer",
      },
      {
        src: "/images/project6_aws_cloudwatch.png",
        alt: "Amazon CloudWatch metrics dashboard monitoring EC2 and RDS health",
        caption: "CloudWatch telemetry and health monitoring",
      },
    ],
    // TODO(user): Add the real GitHub repository URL for SmartInventory AWS Cloud Deployment, or confirm it should stay omitted (private/architecture-only).
    caseStudy: {
      problem:
        "Deploying a database-backed inventory system on a single public instance exposes the database layer directly to internet traffic and offers poor fault isolation.",
      approach:
        "Architected a segmented AWS VPC placing Apache web servers on EC2 behind an Application Load Balancer in public subnets while isolating the MySQL RDS database inside private subnets and offloading static assets to S3.",
      decisions: [
        "Placed RDS MySQL inside a private subnet with strict security-group rules so only the application tier can query it.",
        "Routed incoming HTTP traffic through an Application Load Balancer and wired CloudWatch dashboards to track EC2 and database telemetry.",
      ],
      // TODO(user): Add concrete outcome and metrics (e.g., uptime, load test results, cost/latency figures) for SmartInventory AWS.
    },
  },
  {
    slug: "credit-risk-prediction-model",
    title: "Credit Risk Prediction Model",
    shortTitle: "Credit Risk ML",
    summary:
      "Machine learning application predicting loan default risk with XGBoost and an interactive real-time assessment interface.",
    description:
      "A machine learning application that predicts loan default risk using customer financial data. Built with Python and XGBoost, achieving 92% accuracy with gradient boosting algorithms, paired with an interactive web interface for real-time risk assessment, model analytics, and data visualization.",
    featured: true,
    // TODO(user): Add your specific role and timeframe for Credit Risk Prediction Model.
    stack: ["python", "fastapi", "pandas", "numpy", "sklearn", "jupyter"],
    tags: ["Machine Learning", "XGBoost", "Python"],
    images: [
      {
        src: "/images/project7.png",
        alt: "Credit Risk Prediction Model interactive assessment interface",
        caption: "Real-time borrower risk assessment interface",
      },
      {
        src: "/images/project7_detail.png",
        alt: "Credit Risk Prediction Model performance analytics and feature visualizations",
        caption: "Model evaluation charts and feature analytics",
      },
    ],
    // TODO(user): Add the real GitHub repository URL for Credit Risk Prediction Model (replacing the incorrect portfolio repo link from V1).
    caseStudy: {
      problem:
        "Evaluating borrower default likelihood manually across financial attributes is slow and inconsistent without structured scoring.",
      approach:
        "Trained an XGBoost gradient-boosted classification pipeline in Python with Pandas, NumPy, and Scikit-learn preprocessing, then exposed predictions through a real-time web interface with diagnostic plots.",
      decisions: [
        "Selected gradient-boosted trees (XGBoost) over linear baselines to capture non-linear feature interactions in tabular financial records.",
        "Surfaced model evaluation visuals alongside single-applicant scoring so reviewers can inspect confidence and drivers.",
      ],
      outcome:
        "Achieved 92% prediction accuracy with XGBoost gradient boosting on customer financial data.",
      metrics: ["92% accuracy (XGBoost)"],
      // TODO(user): Optionally add dataset size, ROC-AUC/F1 scores, or deployment notes for Credit Risk Prediction Model.
    },
  },
  {
    slug: "contact-management-api",
    title: "Contact Management API",
    shortTitle: "Contact API",
    summary:
      "RESTful Node.js and Express API for private contact lists with JWT authentication, bcrypt hashing, and MongoDB persistence.",
    description:
      "A RESTful API built with Node.js and Express for managing personal contacts securely. Features JWT-based authentication with bcrypt password hashing, allowing users to register, sign in, and run full CRUD operations on private contact lists stored in MongoDB.",
    featured: false,
    // TODO(user): Add your specific role and timeframe for Contact Management API.
    stack: ["nodejs", "express", "mongodb", "javascript", "postman"],
    tags: ["REST API", "Authentication", "Backend"],
    images: [
      {
        src: "/images/project2.png",
        alt: "Contact Management API endpoint overview and architecture",
      },
      {
        src: "/images/project2_detail.png",
        alt: "Contact Management API request and response inspection in Postman",
      },
    ],
    repo: "https://github.com/DevAyesh/contact-backend",
    caseStudy: {
      problem:
        "Multi-user contact backends must guarantee strict per-user data ownership and safe credential handling across every CRUD route.",
      approach:
        "Built a modular Express REST API backed by Mongoose/MongoDB schemas with salted bcrypt password hashing, stateless JWT bearer middleware, and user-scoped query filters.",
      decisions: [
        "Enforced JWT middleware ownership checks at the controller level so users can read or mutate only their own contact documents.",
        "Standardized centralized error handling and Postman test collections for repeatable endpoint verification.",
      ],
      // TODO(user): Add concrete outcome and metrics (e.g., endpoint coverage, test suite results) for Contact Management API.
    },
  },
  {
    slug: "vegetable-marketplace-android",
    title: "Vegetable Marketplace - Android App",
    shortTitle: "Vegetable Marketplace",
    summary:
      "Native Android marketplace connecting small vegetable sellers with buyers using Java, Firebase, and PayHere payments.",
    description:
      "A complete Android marketplace application connecting vegetable sellers directly with buyers. Features multi-role authentication, product listings, search and filtering, shopping cart, PayHere payment integration, and order tracking. Built with Java and Firebase to improve market access for small vendors.",
    featured: false,
    // TODO(user): Add your specific role (e.g., team role) and timeframe for Vegetable Marketplace Android App.
    stack: ["java", "android", "android-studio", "firebase"],
    tags: ["Mobile", "Android", "Firebase"],
    images: [
      {
        src: "/images/project4.png",
        alt: "Vegetable Marketplace Android application buyer storefront",
      },
      {
        src: "/images/project4_detail1.png",
        alt: "Vegetable Marketplace product listing and search filtering screens",
      },
      {
        src: "/images/project4_detail2.png",
        alt: "Vegetable Marketplace cart, PayHere checkout, and order tracking screens",
      },
    ],
    repo: "https://github.com/AkilaShashimantha/Mobile-App-Development",
    caseStudy: {
      problem:
        "Small-scale vegetable vendors often rely on intermediaries and lack direct digital storefronts with local payment and order-status workflows.",
      approach:
        "Developed a native Java Android app backed by Firebase Authentication and real-time cloud storage supporting separate buyer and seller workflows, search/filter discovery, cart checkout via PayHere, and order tracking.",
      decisions: [
        "Separated buyer and vendor permissions in Firebase authentication so vendors manage listings and fulfillment while buyers browse and track orders.",
        "Integrated PayHere to support local Sri Lankan digital payments inside the checkout flow.",
      ],
      // TODO(user): Add concrete outcome and metrics (e.g., academic grade, vendor flows tested) for Vegetable Marketplace.
    },
  },
  {
    slug: "personal-portfolio-website",
    title: "Personal Portfolio Website",
    shortTitle: "Portfolio Site",
    summary:
      "Responsive engineering portfolio built with Next.js App Router, TypeScript, Tailwind CSS v4, and accessible SMTP contact flow.",
    description:
      "Modern responsive portfolio website showcasing projects, technical stack, and case studies with clean typography, dark and light themes, optimized Next.js images, and a validated contact workflow.",
    featured: false,
    // TODO(user): Confirm timeframe and role note for Personal Portfolio Website.
    stack: ["nextjs", "react", "typescript", "tailwind"],
    tags: ["Next.js", "TypeScript", "Design System"],
    images: [
      {
        src: "/images/project3.png",
        alt: "Personal Portfolio Website landing preview",
      },
    ],
    repo: "https://github.com/DevAyesh/nextjs-portfolio",
    live: "https://portfolio-six-sand-83.vercel.app",
    caseStudy: {
      problem:
        "Single-file client SPAs with CDN dependencies and monolithic stylesheets accumulate dead code, slower first loads, and broken maintainability.",
      approach:
        "Rebuilt on Next.js App Router with static prerendering, strict TypeScript, Zod-validated content modules, Tailwind CSS v4 OKLCH tokens, and a centralized icon and motion architecture.",
      decisions: [
        "Moved all copy, projects, skills, and timeline entries into Zod-validated TypeScript files so malformed data or broken links fail at test time.",
        "Replaced third-party CDNs and heavy animation loops with next/font, next/image, and reduced-motion-aware Motion primitives.",
      ],
      // TODO(user): Add post-launch Lighthouse / bundle outcome metrics once Phase 7 completes.
    },
  },
]);

export const featuredProjects: Project[] = projects.filter((p) => p.featured);
export const otherProjects: Project[] = projects.filter((p) => !p.featured);

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}
