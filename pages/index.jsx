import SitePage from "../components/SitePage";
import { site } from "../data/site";
import { catalogPageProps } from "../utils/catalog-server";

export default function HomePage() {
  return <SitePage page={site.pages.home} />;
}
export async function getServerSideProps({ res }) {
  res.setHeader("Cache-Control", "no-store");
  return catalogPageProps();
}
