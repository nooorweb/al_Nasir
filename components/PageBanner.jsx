import Link from "next/link";
import { motion } from "framer-motion";
import { ChevronRight } from "lucide-react";
import { site } from "../data/site";

export default function PageBanner({ page }) {
  return (
    <section
      className="relative overflow-hidden bg-navy-architectural px-4 py-10 text-white sm:px-6 md:py-16 lg:px-8"
      aria-labelledby="page-title"
    >
      {/* Architectural corner geometry */}
      <svg
        viewBox="0 0 360 220"
        fill="none"
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-0 h-full w-auto opacity-20"
      >
        <circle cx="290" cy="40" r="140" stroke="#FEC961" strokeWidth="1" />
        <circle cx="290" cy="40" r="95" stroke="#FAF9F5" strokeWidth="1" strokeDasharray="4 6" />
        <path d="M110 220L360 20" stroke="#FAF9F5" strokeWidth="1" strokeOpacity="0.45" />
      </svg>

      <div className="relative mx-auto max-w-7xl">
        <nav aria-label={site.ui.home} className="mb-5 flex flex-wrap items-center gap-2 text-sm text-white/75">
          <Link href="/" className="rounded-sm underline-offset-4 hover:text-accent hover:underline">
            {site.ui.home}
          </Link>
          <ChevronRight aria-hidden="true" className="h-3.5 w-3.5 text-white/45" />
          <span aria-current="page" className="font-medium text-accent">
            {page.title}
          </span>
        </nav>

        <motion.div
          initial={{ opacity: 0.85, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center rounded-md bg-accent px-3 py-1 text-xs font-bold uppercase tracking-wider text-navy">
              {page.label}
            </span>
            {page.status && (
              <span className="inline-flex items-center rounded-full border border-white/25 bg-white/10 px-3 py-1 text-xs font-semibold text-white">
                {page.status}
              </span>
            )}
          </div>
          <h1
            id="page-title"
            className="mt-4 max-w-4xl font-heading text-3xl font-bold leading-[1.12] text-white sm:text-4xl lg:text-[48px]"
          >
            {page.title}
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/85 sm:text-lg">
            {page.description}
          </p>
        </motion.div>
      </div>
    </section>
  );
}
