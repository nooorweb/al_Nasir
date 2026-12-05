import SitePage from "../components/SitePage";
import { site } from "../data/site";

export default function HomePage() {
  return <SitePage page={site.pages.home} />;
}
