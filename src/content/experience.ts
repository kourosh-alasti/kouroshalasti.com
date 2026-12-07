import pbxflexLogo from "../assets/logos/pbxflex.png";
import schottmdLogo from "../assets/logos/schottmd.svg";
import northBlueLogo from "../assets/logos/north-blue.png";
import iwvysLogo from "../assets/logos/iwvys.png";

export type Experience = {
  id: string;
  company: string;
  logo?: string;
  position: string;
  dates: string;
  location: string;
  details: string[];
  /** Original portfolio title, when it differs from `position`. */
  listedAs?: string;
  /** Original portfolio date label, when it differs from `dates`. */
  listedDates?: string;
  tools: string[];
};

export const EXPERIENCES: Experience[] = [
  {
    id: "pbxflex-engineer",
    company: "PBXFlex",
    logo: pbxflexLogo,
    position: "Software Engineer",
    dates: "July 2025 - Present",
    location: "Remote",
    details: [
      "Architected and led the decomposition of a monolithic backend into 6 independently deployable microservices, reducing deployment time by 84% (25 to 4 minutes) and request failure rates by 50% during peak traffic.",
      "Led a 3-engineer modernization of a JavaScript backend to TypeScript, introducing reusable packages and targeted CI testing to reduce feature lead time by 60% (2.5 weeks to 1 week).",
      "Optimized GKE resource allocation by right-sizing Kubernetes pod CPU and memory requests and limits, improving infrastructure efficiency while maintaining 99.98% uptime.",
    ],
    tools: [
      "TypeScript",
      "JavaScript",
      "Next.js",
      "Vitest",
      "React",
      "Redis",
      "Postgres",
      "RabbitMQ",
      "GCS",
      "GKE",
      "Docker",
      "Sentry",
      "PostHog",
      "Github Actions",
      "SOAP",
      "SIP",
      "WebRTC",
    ],
  },
  {
    id: "schottmd",
    company: "SchottMD",
    logo: schottmdLogo,
    position: "Software Engineer",
    dates: "July 2025 - February 2026",
    listedDates: "July 2025 - Feb 2026",
    location: "Remote Contractor",
    details: [],
    tools: [
      "TypeScript",
      "React",
      "Next.js",
      "Sentry",
      "PostgreSQL",
      "Redis",
      "AWS SES",
      "AWS S3",
      "AWS RDS",
    ],
  },
  {
    id: "pbxflex-intern",
    company: "PBXFlex",
    logo: pbxflexLogo,
    position: "Software Engineering Intern",
    listedAs: "Fullstack Development Intern",
    dates: "November 2023 - February 2024",
    listedDates: "Nov 2023 - Feb 2024",
    location: "Fullerton, CA",
    details: [
      "Owned full-stack development of user and organization management dashboards using TypeScript and Next.js, implementing billing, membership, resource management, and user settings.",
      "Migrated authentication infrastructure from Keycloak to Auth.js, transferring existing user accounts from Keycloak's PostgreSQL database to an application-managed database.",
    ],
    tools: ["TypeScript", "React", "Next.js", "TailwindCSS"],
  },
  {
    id: "north-blue",
    company: "North Blue Networks",
    logo: northBlueLogo,
    position: "Project Management Intern",
    dates: "June 2023 - April 2024",
    listedDates: "June 2023 - Apr 2024",
    location: "Fullerton, CA",
    details: [
      "Improved on-time sprint completion from 75% to 90% for a 5-engineer team by introducing sprint planning, biweekly stand-ups, and Kanban-based workflow tracking.",
    ],
    tools: ["Jira", "Trello", "ClicUp", "Slack"],
  },
  {
    id: "iwvys",
    company: "Indian Wells Valley Youth Softball",
    logo: iwvysLogo,
    position: "Frontend Developer",
    dates: "October 2022 - June 2024",
    listedDates: "Oct 2022 - June 2024",
    location: "Ridgecrest, CA",
    details: [
      "Architected and launched a league website using React and Next.js, increasing daily active users 5× through SEO improvements and streamlined registration.",
      "Integrated Square's payment API to digitize seasonal registration, eliminating paper forms and securely processing 120+ transactions.",
    ],
    tools: [
      "TypeScript",
      "React",
      "Next.js",
      "PostgreSQL",
      "Square API",
      "Figma",
      "AWS S3",
      "AWS SES",
    ],
  },
];
