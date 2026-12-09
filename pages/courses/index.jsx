import Head from "next/head";
import CourseCatalog from "../../components/CourseCatalog";
import { catalogPageProps } from "../../utils/catalog-server";
export default function CoursesPage() {
  return <><Head><title>Courses &amp; fees | Al-Nasr Academy</title><meta name="description" content="Explore Al-Nasr courses, current fees, duration, schedule, delivery mode and admissions."/></Head><section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8"><h1 className="font-heading text-4xl font-bold text-navy sm:text-5xl">Courses at Al-Nasr</h1><p className="mt-5 max-w-2xl leading-relaxed text-body">Choose your course, review the current charges, and apply online. The academy confirms admission after reviewing your application.</p><div id="fees" className="mt-10 scroll-mt-28"><CourseCatalog/></div></section></>;
}
export async function getServerSideProps({res}) {res.setHeader("Cache-Control","no-store");return catalogPageProps();}
