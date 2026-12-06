import Head from "next/head";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BookOpen, ShieldCheck, Sparkles } from "lucide-react";
import WhatsAppIcon from "./WhatsAppIcon";
import AcademyGallery from "./AcademyGallery";
import AdmissionForm from "./AdmissionForm";
import Button from "./Button";
import ContactDetails from "./ContactDetails";
import ContentSections from "./ContentSections";
import FeeStructure from "./FeeStructure";
import HomeContent from "./HomeContent";
import PageBanner from "./PageBanner";
import SectionTitle from "./SectionTitle";
import {
  HostelRhythmDiagram,
  IeltsSkillCompass,
  KidsPhaseRoadmap,
  OnlineReachDiagram,
} from "./ProgramDiagrams";
import { ChakdaraStamp, LaunchNoticeBadge } from "./AcademyStickers";
import { site } from "../data/site";
import { fees } from "../data/fees";

export default function SitePage({ page }) {
  const title = page.path === "/" ? site.name : `${page.title} | ${site.name}`;
  const isHome = page.path === site.pages.home.path;

  const isAbout = page.path === site.pages.about.path;
  const isAcademy = page.path === site.pages.academy.path;
  const isHostel = page.path === site.pages.hostel.path;
  const isCourses = page.path === site.pages.courses.path;
  const isOnline = page.path === site.pages.online.path;
  const isFemale = page.path === site.pages.female.path;
  const isIelts = page.path === site.pages.ielts.path;
  const isStories = page.path === site.pages.stories.path;
  const isContact = page.path === site.pages.contact.path;
  const isAdmission = page.path === site.pages.admission.path;

  return (
    <>
      <Head>
        <title>{title}</title>
        <meta name="description" content={page.meta} key="description" />
      </Head>

      {isHome ? (
        <HomeContent />
      ) : (
        <>
          <PageBanner page={page} />

          <div className="mx-auto max-w-7xl px-4 py-section sm:px-6 lg:px-8">
            {/* Lead Editorial Intro Block (customized per page role) */}
            {isAdmission ? (
              <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
                <div>
                  <SectionTitle title={page.heading} className="mb-5" />
                  <div className="space-y-4 text-base leading-relaxed text-body">
                    {page.paragraphs.map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                  </div>
                  <div className="mt-6 flex flex-wrap gap-3">
                    <Button href={site.pages.courses.path}>{site.ui.explorePrograms}</Button>
                    <Button href={site.ui.feesHref} variant="secondary">
                      {site.ui.viewFees}
                    </Button>
                  </div>
                  <div className="mt-8 space-y-4">
                    {page.sections?.map((section) => (
                      <div
                        key={section.heading}
                        className="editorial-panel p-5"
                      >
                        <h2 className="font-heading text-lg font-bold text-navy">
                          {section.heading}
                        </h2>
                        {section.paragraphs?.map((p) => (
                          <p key={p} className="mt-2 text-sm leading-relaxed text-body">
                            {p}
                          </p>
                        ))}
                      </div>
                    ))}
                  </div>
                </div>
                <AdmissionForm />
              </div>
            ) : (
              <>
                <div
                  className={
                    isAbout || isAcademy || isOnline
                      ? "grid items-start gap-10 lg:grid-cols-[1.15fr_0.85fr]"
                      : "max-w-3xl"
                  }
                >
                  <div>
                    <SectionTitle title={page.heading} className="mb-5" />
                    <div className="space-y-4 text-base leading-relaxed text-body">
                      {page.paragraphs.map((paragraph) => (
                        <p key={paragraph}>{paragraph}</p>
                      ))}
                    </div>

                    {page.status && (
                      <div className="mt-6 inline-flex items-center gap-2.5 rounded-full border border-totalBorder bg-surfaceTotal px-4 py-2 text-sm font-semibold text-navy">
                        <Sparkles aria-hidden="true" className="h-4 w-4 text-accent-deep" />
                        <span>{page.status}</span>
                      </div>
                    )}

                    {isAbout && (
                      <div className="mt-6 space-y-5">
                        {page.sections?.map((section) => (
                          <div
                            key={section.heading}
                            className="rounded-xl border border-totalBorder bg-surfaceTotal/65 p-5"
                          >
                            <h2 className="font-heading text-lg font-bold text-navy">
                              {section.heading}
                            </h2>
                            {section.paragraphs?.map((p) => (
                              <p key={p} className="mt-1.5 font-heading text-lg font-semibold text-navy">
                                {p}
                              </p>
                            ))}
                          </div>
                        ))}
                        <ChakdaraStamp label="Chakdara · Physical & Online Learning" />
                      </div>
                    )}

                    {isFemale && (
                      <div className="mt-8 grid gap-4 sm:grid-cols-2">
                        <div className="theme-card p-5">
                          <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-navy text-accent">
                            <ShieldCheck aria-hidden="true" className="h-5 w-5" />
                          </span>
                          <h2 className="mt-3 font-heading text-lg font-bold text-navy">
                            Physical Campus Classes
                          </h2>
                          <p className="mt-1.5 text-sm leading-relaxed text-body">
                            Separate classes and proper learning arrangements in Chakdara.
                          </p>
                        </div>
                        <div className="theme-card p-5">
                          <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
                            <BookOpen aria-hidden="true" className="h-5 w-5" />
                          </span>
                          <h2 className="mt-3 font-heading text-lg font-bold text-navy">
                            Online Course Access
                          </h2>
                          <p className="mt-1.5 text-sm leading-relaxed text-body">
                            Flexible 2-month, 3-month, and 6-month online courses from home.
                          </p>
                        </div>
                      </div>
                    )}
                  </div>

                  {isAbout && (
                    <div className="overflow-hidden rounded-2xl border border-card-border bg-linen shadow-card">
                      <Image
                        src="/images/academy-leadership.webp"
                        alt="Two men standing outdoors beneath trees in the academy photo collection"
                        width={1200}
                        height={900}
                        sizes="(min-width: 1024px) 38vw, 100vw"
                        className="aspect-[4/3] w-full object-cover"
                      />
                    </div>
                  )}

                  {isAcademy && (
                    <div className="overflow-hidden rounded-2xl border border-card-border bg-linen shadow-card">
                      <Image
                        src="/images/instructor-mentoring.webp"
                        alt="Instructor explaining a lesson to students beside the classroom whiteboard"
                        width={1200}
                        height={900}
                        sizes="(min-width: 1024px) 38vw, 100vw"
                        className="aspect-[4/3] w-full object-cover"
                      />
                    </div>
                  )}
                  {isOnline && (
                    <div className="overflow-hidden rounded-2xl border border-card-border bg-linen shadow-card">
                      <Image
                        src="/images/online-lesson-recording.webp"
                        alt="Instructor recording an English lesson with a phone, microphone and studio light"
                        width={1200}
                        height={900}
                        sizes="(min-width: 1024px) 38vw, 100vw"
                        className="aspect-[4/3] w-full object-cover"
                      />
                    </div>
                  )}
                </div>

                {/* Contact cards when on /contact */}
                {isContact && (
                  <div className="mt-8">
                    <ContactDetails />
                  </div>
                )}

                {/* Specialized interactive diagrams per route */}
                {isHostel && (
                  <div className="mt-10">
                    <HostelRhythmDiagram />
                  </div>
                )}

                {isOnline && (
                  <div className="mt-10">
                    <OnlineReachDiagram />
                  </div>
                )}

                {isIelts && (
                  <div className="mt-10 space-y-6">
                    <LaunchNoticeBadge text="Starting date announcement in December, InshaAllah" />
                    <IeltsSkillCompass />
                  </div>
                )}

                {isStories && (
                  <div className="mt-10 editorial-panel flex flex-col justify-between gap-6 p-6 sm:flex-row sm:items-center sm:p-8">
                    <div>
                      <h2 className="font-heading text-xl font-bold text-navy">
                        Explore active classrooms while stories are being prepared
                      </h2>
                      <p className="mt-2 max-w-xl text-sm leading-relaxed text-body">
                        View authentic classroom photographs in our gallery or choose a study option.
                      </p>
                    </div>
                    <div className="flex flex-wrap gap-3">
                      <Button href="/gallery">View Photo Gallery</Button>
                      <Button href="/courses" variant="secondary">
                        Explore Courses
                      </Button>
                    </div>
                  </div>
                )}

                {page.gallery && <AcademyGallery />}

                {!isAdmission && !isAbout && <ContentSections sections={page.sections} />}

                {isCourses && (
                  <div className="mt-10">
                    <KidsPhaseRoadmap />
                  </div>
                )}

                {page.programs && (
                  <section className="mt-14" aria-labelledby="program-heading">
                    <SectionTitle
                      title={<span id="program-heading">{site.ui.programTitle}</span>}
                      description={site.ui.programDescription}
                      className="mb-8"
                    />
                    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                      {site.programs.map((program) => (
                        <article
                          key={program.href}
                          className={`theme-card card-hover flex flex-col justify-between p-6 ${
                            program.notice ? "border-dashed border-totalBorder bg-surfaceTotal/45" : ""
                          }`}
                        >
                          <div>
                            <h3 className="font-heading text-xl font-bold text-navy">
                              {program.title}
                            </h3>
                            <p className="mt-3 text-sm leading-relaxed text-body">
                              {program.description}
                            </p>
                          </div>
                          {program.href && (
                            <Link
                              href={program.href}
                              className="mt-6 inline-flex min-h-[44px] items-center gap-2 self-start rounded-full text-sm font-semibold text-primary underline-offset-4 hover:text-navy hover:underline"
                            >
                              <span>{site.ui.learnMore}</span>
                              <ArrowRight aria-hidden="true" className="h-4 w-4" />
                              <span className="sr-only">: {program.title}</span>
                            </Link>
                          )}
                        </article>
                      ))}
                    </div>
                    <div className="mt-8 flex flex-wrap gap-3">
                      <Button href={site.ui.feesHref} variant="secondary">
                        {site.ui.viewFees}
                      </Button>
                      <Button href={site.ui.applyHref}>{site.ui.apply}</Button>
                    </div>
                  </section>
                )}

                {page.feeGroups && (
                  <section id="fees" className="mt-12 scroll-mt-28" aria-label={site.ui.feeLabel}>
                    <h2 className="mb-6 font-heading text-2xl font-bold text-navy sm:text-3xl">
                      {isCourses ? "Course fees" : "Fee structure"}
                    </h2>
                    {isCourses && (
                      <>
                        <p className="mb-5 max-w-3xl text-base leading-relaxed text-body">
                          Compare one-time admission charges, monthly fees and course packages.
                          Unannounced fees are marked below.
                        </p>
                        <nav
                          aria-label="Fee categories"
                          className="mb-6 flex flex-wrap items-center gap-2.5 border-y border-border py-4"
                        >
                          {page.feeGroups.map((key) => (
                            <a
                              key={key}
                              href={`#${fees.groups[key].id || `fee-card-${key}`}`}
                              className="inline-flex min-h-[44px] items-center rounded-full border border-card-border bg-white px-4 py-2 text-sm font-semibold text-primary transition-colors hover:border-primary hover:text-navy"
                            >
                              {fees.groups[key].title}
                            </a>
                          ))}
                        </nav>
                      </>
                    )}
                    <FeeStructure groups={page.feeGroups} showAnnouncement={isCourses} />
                  </section>
                )}

                {isFemale && (
                  <div className="mt-10 flex flex-col justify-between gap-5 rounded-2xl border border-card-border bg-white p-6 shadow-card sm:flex-row sm:items-center sm:p-8">
                    <div>
                      <h2 className="font-heading text-xl font-bold text-navy sm:text-2xl">
                        Enquire about female students&apos; classes
                      </h2>
                      <p className="mt-1.5 text-sm text-body">
                        Ask on WhatsApp or prepare a registration enquiry for physical or online classes.
                      </p>
                    </div>
                    <div className="flex flex-wrap gap-3">
                      <Button href={site.ui.applyHref} className="min-h-[48px]">
                        <span>{site.ui.apply}</span>
                        <ArrowRight aria-hidden="true" className="h-4 w-4" />
                      </Button>
                      {site.contact.whatsapp && (
                        <Button
                          href={`https://wa.me/${site.contact.whatsapp.replace(/\D/g, "")}`}
                          variant="secondary"
                          className="min-h-[48px]"
                        >
                          <WhatsAppIcon className="h-4 w-4" />
                          <span>{site.ui.whatsapp}</span>
                        </Button>
                      )}
                    </div>
                  </div>
                )}
              </>
            )}
          </div>
        </>
      )}
    </>
  );
}
