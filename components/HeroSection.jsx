import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import Button from "./Button";
import { ChakdaraStamp, ImmersionSeal } from "./AcademyStickers";
import { site } from "../data/site";

export default function HeroSection() {
  const quickFacts = [
    "Local sessions from Rs. 2,000/mo",
    "24-hour hostel immersion",
    "Online 2, 3 & 6-month packages",
  ];

  return (
    <section
      className="bg-paper-grid relative overflow-hidden border-b border-border"
      aria-labelledby="page-title"
    >
      {/* Subtle geometric accent arc */}
      <svg
        viewBox="0 0 600 600"
        fill="none"
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 -top-32 h-[520px] w-[520px] text-primary/[0.06]"
      >
        <circle cx="300" cy="300" r="240" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="300" cy="300" r="170" stroke="currentColor" strokeWidth="1.5" strokeDasharray="6 8" />
      </svg>

      <div className="relative mx-auto grid max-w-7xl items-center gap-8 px-4 py-7 sm:px-6 md:py-14 lg:grid-cols-[1.08fr_0.92fr] lg:gap-12 lg:px-8 lg:py-16">
        {/* Left column: Strong Editorial Typography & Clear CTA */}
        <motion.div
          initial={{ opacity: 0.9, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <ChakdaraStamp label="Chakdara · Physical, Hostel & Online" />

          <h1
            id="page-title"
            className="mt-4 font-heading text-[32px] font-extrabold leading-[1.06] tracking-[-0.03em] text-navy sm:mt-5 sm:text-[46px] lg:text-[56px]"
          >
            Learn English, Build Confidence, and{" "}
            <span className="relative inline-block text-primary">
              Speak Without Fear.
              <svg
                viewBox="0 0 320 14"
                fill="none"
                aria-hidden="true"
                className="absolute -bottom-1.5 left-0 h-3 w-full text-accent"
                preserveAspectRatio="none"
              >
                <path
                  d="M2 10.5C88 3.5 224 2.5 318 9"
                  stroke="currentColor"
                  strokeWidth="5"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </h1>

          <p className="mt-4 max-w-xl text-base leading-relaxed text-body sm:mt-6 sm:text-lg">
            {site.name} creates a practical English-speaking environment for local students in
            Chakdara, residential hostel learners across Pakistan, and online students worldwide.
          </p>

          <div className="mt-6 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:items-center">
            {site.ui.applyHref && (
              <Button
                id="hero-primary-cta"
                href={site.ui.applyHref}
                size="xl"
                className="min-h-[48px] w-full sm:w-auto"
              >
                <span>{site.ui.apply}</span>
                <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </Button>
            )}
            <Link
              href={site.pages.fees.path}
              className="btn-secondary min-h-[48px] w-full px-6 py-3.5 text-base sm:w-auto"
            >
              {site.ui.heroFees}
            </Link>
          </div>

          <ul className="mt-6 grid gap-2.5 border-t border-border pt-5 sm:mt-8 sm:grid-cols-3 sm:gap-4 sm:pt-6">
            {quickFacts.map((fact) => (
              <li key={fact} className="flex items-start gap-2 text-xs font-medium leading-snug text-navy sm:text-sm">
                <CheckCircle2
                  aria-hidden="true"
                  className="mt-0.5 h-4 w-4 flex-shrink-0 text-primary"
                />
                <span>{fact}</span>
              </li>
            ))}
          </ul>
        </motion.div>

        {/* Right column: Layered Authentic Photography Composition */}
        <motion.div
          initial={{ opacity: 0.92, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto w-full max-w-lg lg:max-w-none"
        >
          <div className="relative pb-6 pl-0 sm:pb-10 sm:pl-10">
            {/* Rotating 24-Hour English Seal positioned cleanly on lower-right corner */}
            <div className="absolute bottom-2 right-3 z-20 hidden sm:block">
              <ImmersionSeal className="h-24 w-24 lg:h-28 lg:w-28" />
            </div>

            {/* Primary Classroom Speaking Photo */}
            <Link
              href="/gallery"
              aria-label="View live classroom speaking practice photos in the academy gallery"
              className="group relative block overflow-hidden rounded-2xl border border-card-border bg-linen shadow-editorial"
            >
              <Image
                src="/images/speaking-practice.webp"
                alt="Instructor handing microphone to a student for live English speaking practice at Al-Nasr"
                width={900}
                height={1200}
                priority
                sizes="(min-width: 1024px) 42vw, (min-width: 640px) 75vw, 100vw"
                className="aspect-[4/4.2] w-full object-cover object-[50%_22%] transition-transform duration-500 ease-editorial group-hover:scale-[1.03]"
              />
            </Link>

            {/* Overlapping Secondary Speaking Circle Frame */}
            <Link
              href="/courses#kids"
              aria-label="Explore the kids English speaking circles and one-year course"
              className="group relative z-10 mt-4 block w-full overflow-hidden rounded-2xl border-4 border-surface bg-white shadow-floating sm:absolute sm:bottom-0 sm:left-0 sm:mt-0 sm:w-[46%]"
            >
              <Image
                src="/images/student-learning.webp"
                alt="Young students seated in speaking circles beneath the academy mural: Your journey to fluency starts here"
                width={900}
                height={1200}
                sizes="(min-width: 1024px) 22vw, (min-width: 640px) 40vw, 100vw"
                className="aspect-[4/3] w-full object-cover object-center transition-transform duration-500 ease-editorial group-hover:scale-[1.03] sm:aspect-[4/4]"
              />
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
