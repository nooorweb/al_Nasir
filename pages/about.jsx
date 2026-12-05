import SitePage from "../components/SitePage";
import { site } from "../data/site";

export default function AboutPage() {
  return <SitePage page={site.pages.about} />;
}
