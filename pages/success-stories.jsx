import SitePage from "../components/SitePage";
import { site } from "../data/site";

export default function SuccessStoriesPage() {
  return <SitePage page={site.pages.stories} />;
}
