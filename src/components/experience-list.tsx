import { EXPERIENCES } from "../content/experience";

function ExperienceEntry({
  company,
  logo,
  position,
  dates,
  location,
}: (typeof EXPERIENCES)[number]) {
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
