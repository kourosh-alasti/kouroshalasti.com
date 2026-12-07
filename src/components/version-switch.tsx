import ThemeSwitch from "./theme-switch";
import { useVersion, type PortfolioVersion } from "../version";

function VersionSwitch() {
  const { version, setVersion } = useVersion();

  function choose(next: PortfolioVersion) {
    setVersion(next);
  }

  return (
    <div className="version-switch">
      <ThemeSwitch />
      <div className="version-switch-track" role="group" aria-label="Portfolio version">
        <button
          type="button"
          aria-pressed={version === "v1"}
          onClick={() => choose("v1")}
        >
          v1
        </button>
        <button
          type="button"
          aria-pressed={version === "v2"}
          onClick={() => choose("v2")}
        >
          v2
        </button>
      </div>
    </div>
  );
}

export default VersionSwitch;
