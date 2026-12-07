import { configure } from "onedollarstats";
import { useEffect } from "react";
import { Outlet } from "react-router-dom";
import SiteCursor from "../../components/site-cursor";
import VersionSwitch from "../../components/version-switch";
import { VersionProvider } from "../../version";

function RootLayout() {
  useEffect(() => {
    configure({
      trackLocalhostAs: "kouroshalasti.com",
      collectorUrl: "https://collector.onedollarstats.com/events",
      autocollect: true,
      hashRouting: false,
    });
  }, []);

  return (
    <VersionProvider>
      <a className="skip-link" href="#content">
        Skip to content
      </a>
      <Outlet />
      <VersionSwitch />
      <SiteCursor />
    </VersionProvider>
  );
}

export default RootLayout;
