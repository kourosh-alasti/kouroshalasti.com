import { ArrowUpRightIcon } from "@phosphor-icons/react";
import { event } from "onedollarstats";
import { PROJECTS } from "../content/projects";
import ProjectFolder from "./project-folder";

function ProjectIndex() {
  return (
    <section className="projects" id="projects" aria-labelledby="projects-heading">
      <ProjectFolder />
      <div className="project-index">
        {PROJECTS.map((project) => (
          <div className="project-row-wrap" key={project.name}>
            <div className="project-hairline" />
            <a
              className="project-row"
              href={project.href}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => event(`Project Click: ${project.name}`)}
            >
              <img className="project-preview" src={project.image} alt="" />
              <span className="project-name">{project.name}</span>
              <span className="project-desc">{project.description}</span>
              <ArrowUpRightIcon className="ext-arrow" size={14} weight="bold" aria-hidden="true" />
            </a>
          </div>
        ))}
        <div className="project-hairline" />
      </div>
    </section>
  );
}

export default ProjectIndex;
