import Link from "next/link";
import { ArrowRight, Award, BookOpen, Clock, Home, Laptop, Users } from "lucide-react";
import Button from "./Button";
import SectionTitle from "./SectionTitle";
import { site } from "../data/site";
import { fees, formatFee } from "../data/fees";

const icons = { local: Clock, hostel: Home, online: Laptop, kids: BookOpen, female: Users, ielts: Award };

function programTag(id) {
  switch (id) {
    case "local":
      return `${site.ui.from} ${formatFee(Math.min(...fees.groups.local.rows.filter((row) => row.frequency !== "One-time").map((row) => row.amount)))}${site.ui.monthlySuffix}`;
    case "hostel":
      return `${formatFee(fees.groups.hostel.monthlyTotal)}${site.ui.monthlySuffix}`;
    case "online":
      return `${site.ui.from} ${formatFee(Math.min(...fees.groups.online.rows.map((row) => row.amount)))}`;
    case "kids": {
      const phase = fees.groups.kids.rows[0];
      return `${phase.label}: ${formatFee(phase.amount)}`;
    }
    case "female":
      return site.ui.info;
    case "ielts":
      return site.ui.launchingSoon;
  }
}

export default function HomeContent() {
  return (
    <>
      <div className="border-y border-card-border bg-white py-8 md:py-10">
        <ul className="mx-auto grid max-w-7xl gap-4 px-4 text-sm font-medium text-navy sm:px-6 md:grid-cols-3 lg:px-8">
          {site.pages.home.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
        </ul>
      </div>

      <section className="mx-auto max-w-7xl px-4 pt-section sm:px-6 lg:px-8" aria-labelledby="academy-vision">
        <SectionTitle title={<span id="academy-vision">Our academy & vision</span>} align="left" className="mb-6" />
        <div className="max-w-3xl space-y-4 leading-relaxed text-body">{site.pages.home.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-section sm:px-6 lg:px-8" aria-labelledby="program-heading">
        <SectionTitle label={site.ui.programLabel} title={<span id="program-heading">{site.ui.programTitle}</span>} description={site.ui.programDescription} align="left" />
        <div className="grid gap-3.5 md:grid-cols-2 md:gap-6 lg:grid-cols-3">
          {site.programs.map((program) => {
            const Icon = icons[program.id];
            return (
              <article key={program.href} className={`theme-card flex flex-col p-4 md:p-6 ${program.notice ? "border-dashed border-[#CBD5E1]" : ""}`}>
                <div className="flex items-start justify-between gap-3">
                  <span className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg bg-[#EFF6FF] text-primary"><Icon aria-hidden="true" className="h-5 w-5" /></span>
                  <span className="rounded-md bg-surface px-2 py-1 text-xs font-semibold text-navy">{programTag(program.id)}</span>
                </div>
                <h3 className="mt-3 text-xl font-semibold text-navy">{program.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-body">{program.homeDescription}</p>
                {program.href && <Link href={program.href} className="mt-3 inline-flex min-h-[44px] items-center gap-2 self-start rounded-full text-sm font-semibold text-primary underline-offset-4 hover:text-navy hover:underline">
                  {program.notice ? site.ui.viewUpdate : site.ui.programDetails}<ArrowRight aria-hidden="true" className="h-4 w-4" /><span className="sr-only">: {program.title}</span>
                </Link>}
              </article>
            );
          })}
        </div>
        <div className="mt-6 flex flex-wrap items-center gap-4 md:mt-8">
          <Button href={site.pages.fees.path} variant="secondary" className="min-h-[44px]">{site.ui.viewFees}</Button>
          {site.contact.whatsapp && <a href={`https://wa.me/${site.contact.whatsapp.replace(/\D/g, "")}`} className="inline-flex min-h-[44px] items-center rounded-full text-sm font-semibold text-primary underline-offset-4 hover:text-navy hover:underline">{site.ui.askWhatsApp}</a>}
        </div>
      </section>
    </>
  );
}
