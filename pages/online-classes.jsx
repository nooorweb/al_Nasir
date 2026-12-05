import SitePage from "../components/SitePage";
import { site } from "../data/site";

export default function OnlinePage() {
  return <SitePage page={site.pages.online} />;
}
