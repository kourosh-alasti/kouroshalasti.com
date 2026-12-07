import { useState } from "react";
import { EXPERIENCES } from "../content/experience";

function ExperienceEntry({
  company,
  logo,
  position,
  dates,
  location,
  details,
}: (typeof EXPERIENCES)[number]) {
  const [open, setOpen] = useState(false);
  const [lead, ...rest] = details;

  return (
    <article className="job-entry">
      <div className="job-header">
        <h3 className="job-company">
          {logo ? (
            <img className="job-logo" src={logo} alt="" width={22} height={22} />
          ) : null}
          {company}
        </h3>
        <p className="job-dates">
          {dates}
          <span className="job-location">, {location}</span>
        </p>
      </div>
      <p className="job-role">{position}</p>
      {lead ? <p className="job-summary">{lead}</p> : null}
      {rest.length > 0 ? (
        <>
          <div className={open ? "job-more is-open" : "job-more"}>
            <div className="job-more-inner" inert={open ? undefined : true}>
              {rest.map((paragraph) => (
                <p key={paragraph} className="job-summary">
                  {paragraph}
                </p>
              ))}
            </div>
          </div>
          <button
            type="button"
            className="job-toggle"
            aria-expanded={open}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? "Less" : "More"}
          </button>
        </>
      ) : null}
    </article>
  );
}

function ExperienceList() {
  return (
    <section className="experience" id="experience" aria-labelledby="experience-heading">
      <h2 className="section-title" id="experience-heading">
        Experience
      </h2>
      <div className="section-hairline" />
      <div className="job-list">
        {EXPERIENCES.map((job) => (
          <ExperienceEntry key={job.id} {...job} />
        ))}
      </div>
    </section>
  );
}

export default ExperienceList;
