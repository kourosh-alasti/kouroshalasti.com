import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { applyTheme, readTheme } from "./theme";

export type PortfolioVersion = "v1" | "v2";

const STORAGE_KEY = "portfolio-version";

type VersionContextValue = {
  version: PortfolioVersion;
  setVersion: (version: PortfolioVersion) => void;
};

const VersionContext = createContext<VersionContextValue | null>(null);

function readVersion(): PortfolioVersion {
  try {
    return localStorage.getItem(STORAGE_KEY) === "v1" ? "v1" : "v2";
  } catch {
    return "v2";
  }
}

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
    const initial = readVersion();
    applyVersion(initial);
    return initial;
  });

  useEffect(() => {
    applyVersion(version);
    try {
      localStorage.setItem(STORAGE_KEY, version);
    } catch {
      /* storage can be blocked */
    }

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
