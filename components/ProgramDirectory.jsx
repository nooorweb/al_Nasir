import Link from "next/link";
import { useState } from "react";
import { ArrowRight, ArrowUpRight, Award, BookOpen, Clock, House, Laptop, MessageCircle, Users } from "lucide-react";
import SectionTitle from "./SectionTitle";
import { site } from "../data/site";
import { fees, formatFee } from "../data/fees";

const icons = { local: Clock, hostel: House, online: Laptop, kids: BookOpen, female: Users, ielts: Award };
const filters = [
  { value: "all", label: "All options" },
  { value: "fees", label: "Published fees" },
  { value: "updates", label: "Announcements" },
];

function programTag(id) {
  switch (id) {
    case "local":
      return `${site.ui.from} ${formatFee(Math.min(...fees.groups.local.rows.filter((row) => row.frequency === "Per month").map((row) => row.amount)))}${site.ui.monthlySuffix}`;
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

export default function ProgramDirectory() {
  const [filter, setFilter] = useState("all");
  const programs = site.programs.filter((program) => filter === "all" || (filter === "fees" ? Boolean(fees.groups[program.id]) : program.notice));

  return (
    <section id="study-options" className="directory" aria-labelledby="program-heading">
      <SectionTitle label={site.ui.programLabel} title={<span id="program-heading">{site.ui.programTitle}</span>} description={site.ui.programDescription} align="left" />
      <div role="group" aria-label="Filter study options" className="directory-filters">
        {filters.map(({ value, label }) => <button key={value} type="button" aria-pressed={filter === value}
          aria-controls="program-list" onClick={() => setFilter(value)}>{label}</button>)}
      </div>
      <p className="sr-only" role="status">{programs.length} study options shown.</p>
      <ul id="program-list" className="program-grid">
        {programs.map((program) => {
          const Icon = icons[program.id];
          return <li key={program.id}>
            <article className={`program-entry type-${program.id}`}>
              <div className="entry-top"><span className="program-icon"><Icon size={25} strokeWidth={1.6} aria-hidden="true" /></span><span className="entry-fee">{programTag(program.id)}</span></div>
              <h3>{program.title}</h3>
              <p>{program.description}</p>
              {program.href && <Link className="entry-link" href={program.href}>{program.notice ? site.ui.viewUpdate : site.ui.programDetails}<span className="sr-only"> for {program.title}</span><ArrowUpRight size={16} aria-hidden="true" /></Link>}
            </article>
          </li>;
        })}
      </ul>
      <div className="directory-actions">
        <Link className="text-action" href={site.pages.fees.path}>{site.ui.viewFees}<ArrowRight size={16} aria-hidden="true" /></Link>
        {site.contact.whatsapp && <a className="text-action" href={`https://wa.me/${site.contact.whatsapp.replace(/\D/g, "")}`}><MessageCircle size={16} aria-hidden="true" />{site.ui.askWhatsApp}</a>}
      </div>
    </section>
  );
}
