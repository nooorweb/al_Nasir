import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import HeroSection from "./HeroSection";
import CampusShowcase from "./CampusShowcase";
import CourseCatalog from "./CourseCatalog";
import Button from "./Button";
import SectionTitle from "./SectionTitle";
import { site } from "../data/site";
export default function HomeContent() {
  return <>
    <HeroSection/>
    <section className="border-b border-border bg-linen/70 py-7 md:py-9" aria-label="Academy highlights"><ul className="mx-auto grid max-w-7xl gap-4 px-4 sm:px-6 md:grid-cols-3 lg:px-8">{site.pages.home.highlights.map(highlight=><li key={highlight} className="rounded-xl border border-card-border bg-white px-4 py-4 text-sm font-semibold text-navy">{highlight}</li>)}</ul></section>
    <section className="mx-auto max-w-7xl px-4 py-section sm:px-6 lg:px-8" aria-labelledby="academy-vision"><div className="grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14"><div><SectionTitle title={<span id="academy-vision">Our academy &amp; vision</span>} className="mb-6"/><p className="font-heading text-xl font-semibold leading-snug text-navy sm:text-2xl">{site.pages.home.paragraphs[0]}</p><p className="mt-5 max-w-xl text-base leading-relaxed text-body">{site.pages.home.paragraphs[1]}</p><div className="mt-7 flex flex-wrap items-center gap-4"><Button href="/about" variant="secondary">Read about Al-Nasr <ArrowRight aria-hidden="true" className="h-4 w-4"/></Button><Link href="/our-academy" className="inline-flex min-h-[44px] items-center text-sm font-semibold text-primary hover:underline">Local class information</Link></div></div><div className="overflow-hidden rounded-2xl border border-card-border bg-linen"><Image src="/images/campus-immersion-landscape.webp" alt="Students practicing English together in the Chakdara campus courtyard" width={1440} height={960} sizes="(min-width: 1024px) 42vw, 100vw" className="aspect-[3/2] w-full object-cover"/></div></div></section>
    <section className="border-t border-border bg-white py-section" aria-labelledby="program-heading"><div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"><div className="mb-10 flex flex-wrap items-end justify-between gap-5"><SectionTitle title={<span id="program-heading">Courses at Al-Nasr</span>} description="Explore English learning, IELTS preparation and practical creative skills." className="mb-0"/><Button href="/courses" variant="secondary">View All Courses</Button></div><CourseCatalog carousel/></div></section>
    <CampusShowcase/>
    <section className="mx-auto max-w-7xl px-4 py-section sm:px-6 lg:px-8"><div className="editorial-panel p-6 sm:p-10"><h2 className="font-heading text-2xl font-bold text-navy sm:text-3xl">Choose your course and apply</h2><p className="mt-4 max-w-2xl leading-relaxed text-body">Review current course information and submit an admission application. The academy reviews applications before confirming your place.</p><div className="mt-6 flex flex-wrap gap-3"><Button href="/admission">Apply for admission</Button><Button href="/courses#fees" variant="secondary">View current fees</Button></div></div></section>
  </>;
}
