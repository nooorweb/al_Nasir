import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, Award, BookOpen, Clock, Home, Laptop, ShieldCheck, Users } from "lucide-react";
import Button from "./Button";
import CampusShowcase from "./CampusShowcase";
import HeroSection from "./HeroSection";
import SectionTitle from "./SectionTitle";
import { LaunchNoticeBadge } from "./AcademyStickers";
import { site } from "../data/site";
import { fees, formatFee } from "../data/fees";

const icons = {
  local: Clock,
  hostel: Home,
  online: Laptop,
  kids: BookOpen,
  female: Users,
  ielts: Award,
};

function programTag(id) {
  switch (id) {
    case "local":
      return `${site.ui.from} ${formatFee(
        Math.min(...fees.groups.local.rows.filter((row) => row.frequency !== "One-time").map((row) => row.amount))
      )}${site.ui.monthlySuffix}`;
    case "hostel":
      return `${formatFee(fees.groups.hostel.monthlyTotal)}${site.ui.monthlySuffix}`;
    case "online":
      return `${site.ui.from} ${formatFee(Math.min(...fees.groups.online.rows.map((row) => row.amount)))}`;
    case "kids": {
      const phase = fees.groups.kids.rows[0];
      return `${phase.label}: ${formatFee(phase.amount)}`;
    }
    case "female":
      return "Separate wing";
    case "ielts":
      return site.ui.launchingSoon;
  }
}

export default function HomeContent() {
  const visionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: visionRef,
    offset: ["start end", "center center"],
  });
  const quoteOpacity = useTransform(scrollYProgress, [0, 0.85], [0.55, 1]);

  return (
    <>
      <HeroSection />

      {/* Section 2: Factual Highlights Strip */}
      <section className="border-b border-border bg-linen/70 py-7 md:py-9" aria-label="Academy highlights">
        <ul className="mx-auto grid max-w-7xl gap-4 px-4 sm:px-6 md:grid-cols-3 lg:px-8">
          {site.pages.home.highlights.map((highlight, idx) => (
            <li
              key={highlight}
              className="flex items-center gap-3.5 rounded-xl border border-card-border bg-white/85 px-4 py-3.5 text-sm font-semibold text-navy"
            >
              <span className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg bg-primary/10 font-mono text-xs font-bold text-primary">
                0{idx + 1}
              </span>
              <span>{highlight}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* Section 3: Our Academy & Vision */}
      <section
        ref={visionRef}
        className="mx-auto max-w-7xl px-4 py-section sm:px-6 lg:px-8"
        aria-labelledby="academy-vision"
      >
        <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14">
          <div>
            <SectionTitle title={<span id="academy-vision">Our academy &amp; vision</span>} className="mb-6" />
            <motion.p
              style={{ opacity: quoteOpacity }}
              className="font-heading text-xl font-semibold leading-snug text-navy sm:text-2xl lg:text-[26px]"
            >
              {site.pages.home.paragraphs[0]}
            </motion.p>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-body">
              {site.pages.home.paragraphs[1]}
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-4">
              <Button href="/about" variant="secondary">
                <span>Read about Al-Nasr</span>
                <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </Button>
              <Link
                href="/our-academy"
                className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-primary underline-offset-4 hover:text-navy hover:underline"
              >
                <span>Local class schedule options</span>
                <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <div className="relative overflow-hidden rounded-2xl border border-card-border bg-linen shadow-card">
            <Image
              src="/images/academy-activities.webp"
              alt="Students practicing English speaking together in the Chakdara campus courtyard"
              width={900}
              height={1200}
              sizes="(min-width: 1024px) 42vw, 100vw"
              className="aspect-[4/4] w-full object-cover object-center"
            />
          </div>
        </div>
      </section>

      {/* Section 4: Differentiated Study Options Grid */}
      <section
        className="border-t border-border bg-white py-section"
        aria-labelledby="program-heading"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionTitle
              title={<span id="program-heading">{site.ui.programTitle}</span>}
              description={site.ui.programDescription}
              className="mb-0"
            />
            <div className="flex flex-shrink-0 items-center gap-3">
              <Button href={site.pages.fees.path} variant="secondary" className="min-h-[44px]">
                {site.ui.viewFees}
              </Button>
            </div>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {site.programs.map((program) => {
              const Icon = icons[program.id];
              const isHostel = program.id === "hostel";
              const isOnline = program.id === "online";
              const isIelts = program.id === "ielts";
              const isKids = program.id === "kids";
              const isFemale = program.id === "female";

              if (isHostel) {
                return (
                  <article
                    key={program.href}
                    className="card-hover flex flex-col justify-between rounded-2xl bg-navy p-6 text-white shadow-editorial md:order-first md:col-span-2 md:p-8 lg:order-none"
                  >
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-accent text-navy">
                          <Icon aria-hidden="true" className="h-5 w-5" />
                        </span>
                        <span className="rounded-full bg-white/10 px-3.5 py-1 text-xs font-semibold text-accent tabular-nums">
                          {programTag(program.id)} · Admission {formatFee(15000)}
                        </span>
                      </div>
                      <h3 className="mt-5 font-heading text-2xl font-bold text-white">
                        {program.title}
                      </h3>
                      <p className="mt-2.5 max-w-xl text-sm leading-relaxed text-white/85 sm:text-base">
                        {program.description}
                      </p>
                      <dl className="mt-5 grid gap-3 border-y border-white/15 py-3.5 sm:grid-cols-3 sm:divide-x sm:divide-white/15">
                        {[
                          { label: "Hostel rent", val: "Rs. 3,000/mo" },
                          { label: "Food charges", val: "Rs. 15,000/mo" },
                          { label: "English classes", val: "Rs. 5,000/mo" },
                        ].map((item, idx) => (
                          <div key={item.label} className={idx > 0 ? "sm:pl-4" : ""}>
                            <dt className="text-xs text-white/65">{item.label}</dt>
                            <dd className="mt-0.5 text-sm font-semibold text-white tabular-nums">
                              {item.val}
                            </dd>
                          </div>
                        ))}
                      </dl>
                    </div>
                    <Link
                      href={program.href}
                      className="mt-6 inline-flex min-h-[44px] items-center gap-2 self-start rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-navy transition-colors hover:bg-white"
                    >
                      <span>{site.ui.programDetails}</span>
                      <ArrowRight aria-hidden="true" className="h-4 w-4" />
                      <span className="sr-only">: {program.title}</span>
                    </Link>
                  </article>
                );
              }

              if (isIelts) {
                return (
                  <article
                    key={program.href}
                    className="card-hover flex flex-col justify-between gap-6 rounded-2xl border border-dashed border-totalBorder bg-surfaceTotal/65 p-6 md:col-span-2 lg:col-span-3 lg:flex-row lg:items-center"
                  >
                    <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
                      <span className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl bg-accent text-navy">
                        <Icon aria-hidden="true" className="h-5 w-5" />
                      </span>
                      <div>
                        <div className="flex flex-wrap items-center gap-3">
                          <h3 className="font-heading text-xl font-bold text-navy">
                            {program.title}
                          </h3>
                          <LaunchNoticeBadge text={programTag(program.id)} />
                        </div>
                        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-body">
                          {program.description}
                        </p>
                      </div>
                    </div>
                    {program.href && (
                      <Link
                        href={program.href}
                        className="inline-flex min-h-[44px] flex-shrink-0 items-center gap-2 self-start rounded-full border border-navy/20 bg-white px-5 py-2.5 text-sm font-semibold text-navy transition-colors hover:border-navy hover:bg-navy hover:text-white lg:self-center"
                      >
                        <span>{site.ui.viewUpdate}</span>
                        <ArrowRight aria-hidden="true" className="h-4 w-4" />
                        <span className="sr-only">: {program.title}</span>
                      </Link>
                    )}
                  </article>
                );
              }

              return (
                <article
                  key={program.href}
                  className={`card-hover flex flex-col justify-between rounded-2xl border p-6 ${
                    isOnline
                      ? "border-border bg-linen/60"
                      : "border-card-border bg-surface/65"
                  }`}
                >
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <span
                        className={`flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl ${
                          isFemale ? "bg-navy text-accent" : "bg-primary/10 text-primary"
                        }`}
                      >
                        {isFemale ? (
                          <ShieldCheck aria-hidden="true" className="h-5 w-5" />
                        ) : (
                          <Icon aria-hidden="true" className="h-5 w-5" />
                        )}
                      </span>
                      <span className="rounded-full border border-card-border bg-white px-3 py-1 text-xs font-semibold text-navy tabular-nums">
                        {programTag(program.id)}
                      </span>
                    </div>

                    <h3 className="mt-5 font-heading text-xl font-bold text-navy">
                      {program.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-body">
                      {program.homeDescription}
                    </p>

                    {isKids && (
                      <div className="mt-4 flex items-center gap-1.5" aria-hidden="true">
                        <span className="h-2 flex-1 rounded-full bg-primary" />
                        <span className="h-2 flex-1 rounded-full bg-navy/15" />
                        <span className="h-2 flex-1 rounded-full bg-navy/15" />
                        <span className="h-2 flex-1 rounded-full bg-navy/15" />
                      </div>
                    )}

                    {isOnline && (
                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {["2 mo", "3 mo", "6 mo"].map((duration) => (
                          <span
                            key={duration}
                            className="rounded-md border border-card-border bg-white px-2.5 py-1 text-xs font-medium text-navy"
                          >
                            {duration}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>

                  {program.href && (
                    <Link
                      href={program.href}
                      className="mt-6 inline-flex min-h-[44px] items-center gap-2 self-start rounded-full text-sm font-semibold text-primary underline-offset-4 hover:text-navy hover:underline"
                    >
                      <span>{site.ui.programDetails}</span>
                      <ArrowRight aria-hidden="true" className="h-4 w-4" />
                      <span className="sr-only">: {program.title}</span>
                    </Link>
                  )}
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 5: Interactive Campus Photo Chapters */}
      <CampusShowcase />

      {/* Section 6: Fee Transparency & Direct Enquiry Bridge */}
      <section className="mx-auto max-w-7xl px-4 py-section sm:px-6 lg:px-8" aria-labelledby="admission-bridge">
        <div className="editorial-panel grid items-center gap-8 p-6 sm:p-10 lg:grid-cols-[1.2fr_0.8fr]">
          <div>
            <h2
              id="admission-bridge"
              className="font-heading text-2xl font-bold leading-tight text-navy sm:text-3xl"
            >
              Clear published fees and direct admission guidance
            </h2>
            <p className="mt-3 max-w-2xl text-base leading-relaxed text-body">
              Review one-time admission fees, monthly local or hostel charges, and online package
              rates before submitting an admission enquiry through WhatsApp.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              {site.ui.applyHref && (
                <Button href={site.ui.applyHref} className="min-h-[48px]">
                  <span>{site.ui.apply}</span>
                  <ArrowRight aria-hidden="true" className="h-4 w-4" />
                </Button>
              )}
              <Button href={site.pages.fees.path} variant="secondary" className="min-h-[48px]">
                {site.ui.viewFees}
              </Button>
              {site.contact.whatsapp && (
                <a
                  href={`https://wa.me/${site.contact.whatsapp.replace(/\D/g, "")}`}
                  className="inline-flex min-h-[48px] items-center px-3 text-sm font-semibold text-primary underline-offset-4 hover:text-navy hover:underline"
                >
                  {site.ui.askWhatsApp}
                </a>
              )}
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
            <div className="rounded-xl border border-card-border bg-white p-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-mutedText">
                Local daily session
              </p>
              <p className="mt-1 font-heading text-xl font-bold text-navy tabular-nums">
                {formatFee(2000)} <span className="text-sm font-normal text-body">/ month</span>
              </p>
            </div>
            <div className="rounded-xl border border-card-border bg-white p-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-mutedText">
                Hostel full monthly total
              </p>
              <p className="mt-1 font-heading text-xl font-bold text-navy tabular-nums">
                {formatFee(fees.groups.hostel.monthlyTotal)}{" "}
                <span className="text-sm font-normal text-body">/ month</span>
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
