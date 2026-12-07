import shipd from "../assets/previews/shipd.webp";
import wikiflai from "../assets/previews/wikiflai.webp";
import healthzkit from "../assets/previews/healthzkit.webp";
import tenancy from "../assets/previews/tenancy.webp";
import futdrafts from "../assets/previews/futdrafts.webp";
import constellations from "../assets/previews/constellations.webp";
import fraudit from "../assets/previews/fraudit.webp";
import shipdCard from "../assets/shipd.png";
import wikiflaiCard from "../assets/wikiflai.png";
import healthzkitCard from "../assets/healthzkit.png";
import tenancyCard from "../assets/better-auth-tenancy.png";
import futdraftsCard from "../assets/futdrafts.png";
import constellationsCard from "../assets/constellation.png";
import frauditCard from "../assets/fraudit.png";

export type Project = {
  name: string;
  href: string;
  description: string;
  image: string;
  imageAlt: string;
  /** Original portfolio card copy. */
  cardDescription: string;
  /** Original portfolio screenshot. */
  cardImage: string;
  cardImageAlt: string;
  tech: string[];
  award?: string;
  announcement?: string;
};

export const PROJECTS: Project[] = [
  {
    name: "Shipd",
    href: "https://useshipd.com",
    description:
      "Config-as-code feature flags with local evaluation, targeting rules, and type-safe SDKs.",
    cardDescription:
      "Config-as-code feature flags with local evaluation, targeting rules, and type-safe SDKs",
    image: shipd,
    imageAlt: "Shipd product page",
    cardImage: shipdCard,
    cardImageAlt: "Shipd Image",
    tech: [
      "TypeScript",
      "React",
      "Hono",
      "Drizzle",
      "Postgres",
      "Redis",
      "S3",
      "Sentry",
      "Axiom",
      "Docker",
      "Cloudflare",
      "GitHub Actions",
    ],
  },
  {
    name: "WikiFlai",
    href: "https://wikiflai.com",
    description:
      "Collaborative knowledge bases and public wikis with real-time editing, version history, and MCP integration for AI agents.",
    cardDescription:
      "Collaborative knowledge bases and public wikis with real-time editing, version history, and MCP integration for AI agents",
    image: wikiflai,
    imageAlt: "WikiFlai workspace",
    cardImage: wikiflaiCard,
    cardImageAlt: "WikiFlai Image",
    tech: [
      "TypeScript",
      "React",
      "Next.js",
      "Convex",
      "Clerk",
      "Stripe",
      "Sentry",
      "GitHub Actions",
      "Vercel",
    ],
  },
  {
    name: "Healthzkit",
    href: "https://github.com/alasti-company/healthzkit.dev",
    description:
      "Framework agnostic health checks with parallel runs, status rollup, and background scheduling.",
    cardDescription:
      "Framework agnostic health checks with parallel runs, status rollup, and background scheduling",
    image: healthzkit,
    imageAlt: "Healthzkit homepage",
    cardImage: healthzkitCard,
    cardImageAlt: "Healthzkit Image",
    tech: ["TypeScript", "Vite+"],
  },
  {
    name: "@better-auth/tenancy",
    href: "https://github.com/kourosh-alasti/better-auth-tenancy",
    description: "Multi-tenancy plugin for the Better Auth framework.",
    cardDescription: "Multi-tenancy plugin for the Better Auth framework.",
    image: tenancy,
    imageAlt: "better-auth tenancy repository",
    cardImage: tenancyCard,
    cardImageAlt: "Better-Auth Tenancy Image",
    tech: ["TypeScript", "Better-Auth"],
  },
  {
    name: "FutDrafts",
    href: "https://github.com/futdrafts/futdrafts.com",
    description:
      "Full stack fantasy soccer application, with AI predictions and draft suggestions. 3rd place at CSU Fullerton's first Computer Science Showcase.",
    cardDescription:
      "Full Stack Fantasy Soccer Application, enhanced with AI predictions and draft suggestions",
    image: futdrafts,
    imageAlt: "FutDrafts league dashboard",
    cardImage: futdraftsCard,
    cardImageAlt: "FutDrafts Project Image",
    tech: [
      "TypeScript",
      "Next.JS",
      "Python",
      "FastAPI",
      "Docker",
      "TailwindCSS",
      "React",
      "Redis",
    ],
    award: "3rd Place",
    announcement:
      "FutDrafts won 3rd Place at CSU Fullerton's first ever Computer Science Showcase.",
  },
  {
    name: "Constellations",
    href: "https://github.com/kourosh-alasti/constellations",
    description: "Facial recognition social platform for dementia patients.",
    cardDescription: "Facial Recognition Social Platform for Dementia Patients",
    image: constellations,
    imageAlt: "Constellations connection map",
    cardImage: constellationsCard,
    cardImageAlt: "Constellations Project Image",
    tech: ["TypeScript", "Next.JS", "Python", "FastAPI", "PostgreSQL Vector"],
  },
  {
    name: "Fraudit",
    href: "https://github.com/kourosh-alasti/fraudit",
    description: "Open source Reddit clone to bootstrap social platform development.",
    cardDescription: "Open Source Reddit Clone to bootstrap social platform development",
    image: fraudit,
    imageAlt: "Fraudit homepage",
    cardImage: frauditCard,
    cardImageAlt: "Fraudit Project Image",
    tech: [
      "Next.JS",
      "TypeScript",
      "TailwindCSS",
      "Drizzle",
      "Clerk",
      "Neon DB",
      "PostgreSQL",
    ],
  },
];
