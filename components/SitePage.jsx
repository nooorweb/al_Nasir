import Head from "next/head";
import Link from "next/link";
import AcademyGallery from "./AcademyGallery";
import AdmissionForm from "./AdmissionForm";
import Button from "./Button";
import ContactDetails from "./ContactDetails";
import ContentSections from "./ContentSections";
import FeeStructure from "./FeeStructure";
import HomeContent from "./HomeContent";
import PageBanner from "./PageBanner";
import SectionTitle from "./SectionTitle";
import { site } from "../data/site";

export default function SitePage({ page }) {
  const title = page.path === "/" ? site.name : `${page.title} | ${site.name}`;

  return (
    <>
      <Head><title>{title}</title><meta name="description" content={page.meta} key="description" /></Head>
      <PageBanner page={page} />
      {page.path === site.pages.home.path ? <HomeContent /> : <section className="mx-auto max-w-7xl px-4 py-section sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <SectionTitle title={page.heading} align="left" className="mb-6" />
          <div className="space-y-4 leading-relaxed text-body">{page.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</div>
          {page.status && <p className="mt-6 inline-flex rounded-full bg-surface px-5 py-2 font-semibold text-navy">{page.status}</p>}
          {page.contact && <ContactDetails className="theme-card mt-6 p-6 text-primary" />}
          {page.admission && <div className="mt-7 flex flex-wrap gap-3"><Button href={site.pages.courses.path}>{site.ui.explorePrograms}</Button><Button href={site.pages.fees.path} variant="secondary">{site.ui.viewFees}</Button></div>}
        </div>

        {page.gallery && <AcademyGallery />}
        <ContentSections sections={page.sections} />
        {page.admission && <AdmissionForm />}

        {page.programs && <section className="mt-12" aria-labelledby="program-heading"><SectionTitle label={site.ui.programLabel} title={<span id="program-heading">{site.ui.programTitle}</span>} description={site.ui.programDescription} align="left" /><div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">{site.programs.map((program) => <article key={program.href} className="theme-card flex flex-col p-6"><h3 className="text-xl font-semibold text-navy">{program.title}</h3><p className="mb-6 mt-3 flex-1 text-sm leading-relaxed text-body">{program.description}</p>{program.href && <Link href={program.href} className="self-start rounded-full text-sm font-semibold text-primary underline-offset-4 hover:text-navy hover:underline">{site.ui.learnMore}<span className="sr-only">: {program.title}</span></Link>}</article>)}</div><div className="mt-8"><Button href={site.pages.fees.path} variant="secondary">{site.ui.viewFees}</Button></div></section>}

        {page.feeGroups && <section className="mt-10" aria-label={site.ui.feeLabel}>
          {page.path !== site.pages.fees.path && <h2 className="mb-6 text-2xl font-bold text-navy">Fee structure</h2>}
          <FeeStructure groups={page.feeGroups} showAnnouncement={page.path === site.pages.fees.path} />
        </section>}
      </section>}
    </>
  );
}
