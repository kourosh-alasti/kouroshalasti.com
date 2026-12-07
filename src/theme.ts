export type ThemeChoice = "system" | "light" | "dark";

const STORAGE_KEY = "portfolio-theme";

export function readTheme(): ThemeChoice {
  if (!import.meta.env.DEV) return "system";
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored === "light" || stored === "dark") return stored;
  } catch {
    /* storage can be blocked */
  }
  return "system";
}

export function applyTheme(choice: ThemeChoice) {
  if (!import.meta.env.DEV || choice === "system") {
    delete document.documentElement.dataset.theme;
  } else {
    document.documentElement.dataset.theme = choice;
  }

  if (!import.meta.env.DEV) return;
  try {
    if (choice === "system") localStorage.removeItem(STORAGE_KEY);
    else localStorage.setItem(STORAGE_KEY, choice);
  } catch {
    /* storage can be blocked */
  }
}
