import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { applyTheme, readTheme } from "./theme";

export type PortfolioVersion = "v1" | "v2";

/** Visits always open here. The version switch lasts only for the current page session. */
const CURRENT_VERSION: PortfolioVersion = "v2";

const LEGACY_STORAGE_KEY = "portfolio-version";

type VersionContextValue = {
  version: PortfolioVersion;
  setVersion: (version: PortfolioVersion) => void;
};

const VersionContext = createContext<VersionContextValue | null>(null);

function themeColor(version: PortfolioVersion) {
  if (version === "v1") return "#171717";
  const theme = document.documentElement.dataset.theme;
  const dark =
    theme === "dark" ||
    (theme !== "light" && window.matchMedia("(prefers-color-scheme: dark)").matches);
  return dark ? "#141312" : "#f2f0ef";
}

export function syncChrome() {
  const version = document.documentElement.dataset.version === "v1" ? "v1" : "v2";
  applyVersion(version);
}

function applyVersion(version: PortfolioVersion) {
  document.documentElement.dataset.version = version;
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute("content", themeColor(version));
}

export function VersionProvider({ children }: { children: ReactNode }) {
  const [version, setVersionState] = useState<PortfolioVersion>(() => {
    applyTheme(readTheme());
    applyVersion(CURRENT_VERSION);
    return CURRENT_VERSION;
  });

  useEffect(() => {
    try {
      localStorage.removeItem(LEGACY_STORAGE_KEY);
    } catch {
      /* storage can be blocked */
    }
  }, []);

  useEffect(() => {
    applyVersion(version);

    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const onChange = () => applyVersion(version);
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, [version]);

  return (
    <VersionContext.Provider value={{ version, setVersion: setVersionState }}>
      {children}
    </VersionContext.Provider>
  );
}

export function useVersion() {
  const value = useContext(VersionContext);
  if (!value) {
    throw new Error("useVersion must be used within VersionProvider");
  }
  return value;
}
