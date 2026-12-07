import { useState, type MouseEvent } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRightIcon } from "@phosphor-icons/react";
import { event } from "onedollarstats";
import { PROFILE } from "../content/profile";

function QuickLinks() {
  const [copied, setCopied] = useState(false);

  async function copyEmail(eventClick: MouseEvent<HTMLAnchorElement>) {
    if (eventClick.metaKey || eventClick.ctrlKey || eventClick.shiftKey || eventClick.altKey) {
      return;
    }
    eventClick.preventDefault();
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      event("Email Visit");
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  }

  return (
    <nav className="quick-links" aria-label="Quick links">
      <Link className="quick-link" to={PROFILE.resumePath} onClick={() => event("Resume View")}>
        Résumé
      </Link>
      <a className="quick-link" href={`mailto:${PROFILE.email}`} onClick={copyEmail}>
        <span aria-live="polite">{copied ? "Copied" : "Email"}</span>
      </a>
      <a
        className="quick-link"
        href={PROFILE.github}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => event("Github Visit")}
      >
        GitHub
        <ArrowUpRightIcon className="ext-arrow" size={12} weight="bold" aria-hidden="true" />
      </a>
      <a
        className="quick-link"
        href={PROFILE.linkedin}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => event("Linkedin Visit")}
      >
        LinkedIn
        <ArrowUpRightIcon className="ext-arrow" size={12} weight="bold" aria-hidden="true" />
      </a>
    </nav>
  );
}

export default QuickLinks;
