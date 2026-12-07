import { event } from "onedollarstats";
import { PROFILE } from "../content/profile";

function Introduction() {
  return (
    <header className="masthead">
      <p className="site-location">{PROFILE.location}</p>
      <h1 className="site-name">{PROFILE.name}</h1>
      <div className="intro">
        <p>
          I'm a software engineer and independent product builder. I work at{" "}
          <a
            className="inline-link"
            href="https://www.pbxflex.com"
            target="_blank"
            rel="noopener noreferrer"
          >
            PBXFlex
          </a>{" "}
          and contract with SchottMD.
        </p>
        <p>
          I'm building{" "}
          <a
            className="inline-link"
            href="https://useshipd.com"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => event("Project Click: Shipd")}
          >
            Shipd
          </a>{" "}
          and{" "}
          <a
            className="inline-link"
            href="https://wikiflai.com"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => event("Project Click: WikiFlai")}
          >
            WikiFlai
          </a>
          .
        </p>
      </div>
    </header>
  );
}

export default Introduction;
