import { Link } from "react-router-dom";
import {
  ArrowUpRightIcon,
  EnvelopeOpenIcon,
  FilePdfIcon,
  GithubLogoIcon,
  LinkedinLogoIcon,
  WarningCircleIcon,
} from "@phosphor-icons/react";
import { event } from "onedollarstats";
import { EXPERIENCES } from "../../content/experience";
import { PROFILE } from "../../content/profile";
import { PROJECTS } from "../../content/projects";
import logo from "../../assets/logo_main.png";

const TECH = [
  {
    name: "Node.js",
    icon: "https://img.icons8.com/fluency/48/node-js.png",
    homepage: "https://nodejs.org/",
  },
  {
    name: "React",
    icon: "https://reactjs.org/favicon.ico",
    homepage: "https://reactjs.org/",
  },
  {
    name: "Next.js",
    icon: "https://nextjs.org/favicon.ico",
    homepage: "https://nextjs.org/",
  },
  {
    name: "Tailwind CSS",
    icon: "https://tailwindcss.com/favicons/apple-touch-icon.png",
    homepage: "https://tailwindcss.com/",
  },
  {
    name: "React Native",
    icon: "https://reactnative.dev/favicon.ico",
    homepage: "https://reactnative.dev/",
  },
  {
    name: "Express",
    icon: "https://expressjs.com/favicon.ico",
    homepage: "https://expressjs.com/",
  },
  {
    name: "Svelte",
    icon: "https://svelte.dev/favicon.png",
    homepage: "https://svelte.dev/",
  },
  {
    name: "JavaScript",
    icon: "https://img.icons8.com/color/48/javascript--v1.png",
    homepage: "https://developer.mozilla.org/en-US/docs/Web/JavaScript",
  },
  {
    name: "TypeScript",
    icon: "https://www.typescriptlang.org/favicon-32x32.png",
    homepage: "https://www.typescriptlang.org/",
  },
  {
    name: "Astro",
    icon: "https://astro.build/favicon.svg",
    homepage: "https://astro.build/",
  },
  {
    name: "Go",
    icon: "https://go.dev/images/go-logo-blue.svg",
    homepage: "https://go.dev/",
  },
  {
    name: "C++",
    icon: "https://isocpp.org/favicon.ico",
    homepage: "https://isocpp.org/",
  },
  {
    name: "Python",
    icon: "https://www.python.org/static/favicon.ico",
    homepage: "https://www.python.org",
  },
  {
    name: "Rust",
    icon: "https://rust-lang.org/static/images/favicon.svg",
    homepage: "https://rust-lang.org/",
  },
  {
    name: "PostgreSQL",
    icon: "https://www.postgresql.org/favicon.ico",
    homepage: "https://www.postgresql.org/",
  },
];

function LegacyHome() {
  const featured = PROJECTS.find((project) => project.announcement);

  return (
    <div
      className="v1 mx-auto flex w-full max-w-(--breakpoint-2xl) flex-col items-center"
      id="content"
    >
      <div className="container mx-auto p-4">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          <div className="md:col-span-2 lg:row-span-2">
            <div className="flex w-full flex-col gap-4">
              <section className="flex w-full flex-row self-center rounded-sm border border-slate-500 px-6 py-3">
                <div className="flex items-center justify-center gap-4">
                  <div className="h-[30%] flex-1 self-start md:h-full">
                    <img src={logo} alt="KA" className="h-20 w-20 md:h-44 md:w-44" />
                  </div>
                  <div className="flex flex-col gap-1 md:gap-2">
                    <h1 className="text-[1.5rem] font-extrabold sm:text-[2rem] md:text-[2.5rem] lg:text-[3.5rem] xl:text-[4.5rem]">
                      {PROFILE.name}
                    </h1>
                    <div className="flex flex-col gap-1">
                      <h4 className="text-lg font-semibold antialiased hover:font-[650] sm:text-xl sm:font-[650] sm:hover:font-bold">
                        {PROFILE.headline}
                      </h4>
                      <h6 className="text-base text-indigo-200/80 sm:text-sm">{PROFILE.places}</h6>
                    </div>
                  </div>
                </div>
              </section>
              {featured?.announcement ? (
                <div className="flex w-full flex-row items-center gap-2 rounded-sm border border-slate-500 p-4 shadow-sm">
                  <WarningCircleIcon className="size-6" />
                  <h1>{featured.announcement}</h1>
                </div>
              ) : null}
            </div>
          </div>

          <div className="md:col-span-2 lg:col-span-1">
            <section className="col-span-1 flex w-full flex-row self-center rounded-sm border border-slate-500 px-6 py-3 md:col-span-3">
              <div className="flex flex-row gap-2">
                <div className="rounded-md border border-gray-700 px-3 py-2">
                  <a target="_blank" href={PROFILE.github} onClick={() => event("Github Visit")}>
                    <GithubLogoIcon />
                    <span className="sr-only">GitHub</span>
                  </a>
                </div>
                <div className="rounded-md border border-gray-700 px-3 py-2">
                  <a
                    href={PROFILE.linkedin}
                    target="_blank"
                    onClick={() => event("Linkedin Visit")}
                  >
                    <LinkedinLogoIcon />
                    <span className="sr-only">LinkedIn</span>
                  </a>
                </div>
                <div className="rounded-md border border-gray-700 px-3 py-2">
                  <a href={`mailto:${PROFILE.email}`} onClick={() => event("Email Visit")}>
                    <EnvelopeOpenIcon />
                    <span className="sr-only">Email</span>
                  </a>
                </div>
                <div className="rounded-md border border-gray-700 px-3 py-2">
                  <Link to={PROFILE.resumePath} onClick={() => event("Resume View")}>
                    <FilePdfIcon />
                    <span className="sr-only">Résumé</span>
                  </Link>
                </div>
              </div>
            </section>
          </div>

          <div className="md:col-span-2 lg:col-span-1 lg:row-span-2">
            <div className="col-span-1 rounded-sm border border-slate-500 p-4 shadow-sm">
              <h2 className="mb-2 text-2xl font-semibold">Technologies</h2>
              <div className="flex flex-row flex-wrap gap-1 lg:flex-col lg:flex-nowrap">
                {TECH.map((item) => (
                  <a
                    key={item.name}
                    href={item.homepage}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center space-x-2 rounded-sm border border-slate-500 p-2 transition-colors duration-200"
                  >
                    <img src={item.icon} alt={item.name} className="h-6 w-6" />
                    <span className="text-sm font-medium">{item.name}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="md:col-span-2 lg:col-span-2">
            <div className="col-span-3 rounded-sm border border-slate-500 p-4 shadow-sm">
              <h2 className="mb-4 text-2xl font-semibold">Experience</h2>
              <div className="flex flex-col gap-3">
                {EXPERIENCES.map((item) => (
                  <div
                    className="flex flex-col gap-4 rounded-lg border border-slate-500 px-3 py-2"
                    key={item.id}
                  >
                    <div className="flex justify-between">
                      <div className="flex flex-col gap-1">
                        <h3 className="text-xl font-semibold">{item.listedAs ?? item.position}</h3>
                        <p className="text-base font-light tracking-tighter">{item.company}</p>
                      </div>
                      <div className="flex flex-col items-end gap-2">
                        <p>{item.listedDates ?? item.dates}</p>
                        <p>{item.location}</p>
                      </div>
                    </div>
                    <div className="flex flex-row flex-wrap gap-1">
                      {item.tools.map((tool) => (
                        <div
                          className="rounded-md bg-indigo-600 px-2 text-[12px] font-semibold text-white"
                          key={tool}
                        >
                          {tool}
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="col-span-1 md:col-span-2 lg:col-span-3">
            <div className="col-span-2 rounded-lg border border-slate-500 p-4 shadow-sm">
              <h2 className="mb-2 text-xl font-semibold">Projects</h2>
              <div className="flex w-full flex-col gap-4">
                {PROJECTS.map((item) => (
                  <a
                    key={item.name}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => event(`Project Click: ${item.name}`)}
                    className="group relative flex h-full w-full cursor-pointer flex-col items-center gap-4 justify-self-center rounded-sm border border-slate-500 bg-[#1e1e1e] p-6 text-sm font-medium shadow-xs transition sm:flex-row sm:justify-self-stretch md:p-2"
                  >
                    <ArrowUpRightIcon className="absolute top-5 right-5 h-4 w-4 transition-all group-hover:top-4 group-hover:right-4" />
                    <span className="relative aspect-[1.57142847] w-32 shrink-0 cursor-pointer overflow-hidden rounded-xl sm:rounded-lg">
                      <img
                        src={item.cardImage}
                        alt={item.cardImageAlt}
                        loading="lazy"
                        className="object-contain object-center text-transparent drop-shadow-md"
                      />
                    </span>
                    <div className="flex flex-col gap-2">
                      <div className="flex flex-row items-center gap-1">
                        <h3 className="text-center text-lg font-bold tracking-wide uppercase sm:text-start">
                          {item.name}
                        </h3>
                        {item.award ? (
                          <span className="rounded-sm bg-amber-300 px-1 py-0.5 text-amber-700">
                            {item.award}
                          </span>
                        ) : null}
                      </div>
                      <p className="max-w-full text-center sm:text-start">{item.cardDescription}</p>
                      <div className="flex flex-wrap items-center justify-center gap-1 sm:justify-normal">
                        {item.tech.map((tech) => (
                          <span
                            key={`${item.name}-${tech}`}
                            className="rounded-md bg-indigo-600 px-2 text-[12px] font-semibold text-white"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
      <footer className="gap-1 overflow-hidden">&copy; 2026 {PROFILE.name}</footer>
    </div>
  );
}

export default LegacyHome;
