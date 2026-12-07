import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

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

function applyVersion(version: PortfolioVersion) {
  document.documentElement.dataset.version = version;
}

export function VersionProvider({ children }: { children: ReactNode }) {
  const [version, setVersionState] = useState<PortfolioVersion>(() => {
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
