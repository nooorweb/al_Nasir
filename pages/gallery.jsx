import SitePage from "../components/SitePage";
import { site } from "../data/site";

export default function GalleryPage() {
  return <SitePage page={site.pages.gallery} />;
}
