import Head from "next/head";
import Button from "./Button";
import ContactDetails from "./ContactDetails";
import FeeStructure from "./FeeStructure";
import HomeContent from "./HomeContent";
import PageBanner from "./PageBanner";
import ProgramDirectory from "./ProgramDirectory";
import { site } from "../data/site";

export default function SitePage({ page }) {
  const home = page.path === "/";
  const title = home ? site.name : `${page.title} | ${site.name}`;

  return (
    <>
      <Head><title>{title}</title><meta name="description" content={page.meta} key="description" /></Head>
      <PageBanner page={page} />
      {home ? <HomeContent /> : <div className="editorial-wrap inner-body">
        <section className="reading-grid" aria-labelledby="content-heading">
          <h2 id="content-heading">{page.heading}</h2>
          <div className="reading-copy">
            {page.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            {page.status && <p className="notice-label">{page.status}</p>}
            {page.contact && <ContactDetails withIcons className="contact-panel" />}
            {page.admission && <div className="flex flex-wrap gap-3"><Button href={site.pages.courses.path}>{site.ui.explorePrograms}</Button><Button href={site.pages.fees.path} variant="secondary">{site.ui.viewFees}</Button></div>}
          </div>
        </section>
        {page.programs && <ProgramDirectory />}
        {page.feeGroups && <section className="fee-section" aria-label={site.ui.feeLabel}>
          <FeeStructure groups={page.feeGroups} showAnnouncement={page.path === site.pages.fees.path} />
        </section>}
      </div>}
    </>
  );
}
