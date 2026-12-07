import { useState } from "react";
import { applyTheme, readTheme, type ThemeChoice } from "../theme";
import { syncChrome } from "../version";

const CHOICES: ThemeChoice[] = ["system", "light", "dark"];

function ThemeSwitch() {
  const [choice, setChoice] = useState<ThemeChoice>(readTheme);

  function choose(next: ThemeChoice) {
    applyTheme(next);
    syncChrome();
    setChoice(next);
  }

  return (
    <div className="version-switch-track" role="group" aria-label="Color theme">
      {CHOICES.map((option) => (
        <button
          key={option}
          type="button"
          aria-pressed={choice === option}
          onClick={() => choose(option)}
        >
          {option}
        </button>
      ))}
    </div>
  );
}

export default import.meta.env.DEV ? ThemeSwitch : function ThemeSwitch() {
  return null;
};
