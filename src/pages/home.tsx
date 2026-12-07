import ExperienceList from "../components/experience-list";
import Introduction from "../components/introduction";
import ProjectIndex from "../components/project-index";
import QuickLinks from "../components/quick-links";
import SiteFooter from "../components/site-footer";
import { useVersion } from "../version";
import LegacyHome from "../versions/v1/home";

function CurrentHome() {
  return (
    <div className="page" id="content">
      <Introduction />
      <QuickLinks />
      <ExperienceList />
      <ProjectIndex />
      <SiteFooter />
    </div>
  );
}

function Home() {
  const { version } = useVersion();
  return version === "v1" ? <LegacyHome /> : <CurrentHome />;
}

export default Home;
