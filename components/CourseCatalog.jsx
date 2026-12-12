import { createContext, useContext, useEffect, useState } from "react";
import { useRouter } from "next/router";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import Button from "./Button";

const Catalog = createContext({ courses: null, error: false });
export const courseMoney = value => value == null ? "To be announced" : "Rs. " + Number(value).toLocaleString("en-PK", { maximumFractionDigits: 2 });
export const courseMode = mode => mode === "both" ? "Online and physical" : mode === "online" ? "Online" : "Physical";
const courseDate = value => value ? new Date(value+"T00:00:00").toLocaleDateString("en-PK",{day:"numeric",month:"long",year:"numeric"}) : "To be announced";
export function CatalogProvider({ initialCourses, children }) {
  const [courses,setCourses] = useState(initialCourses ?? null), [error,setError] = useState(false);
  const { asPath } = useRouter();
  useEffect(() => {
    let alive = true;
    setError(false);
    if (initialCourses) setCourses(initialCourses);
    fetch("/api/courses", { cache: "no-store" }).then(async response => {
      if (!response.ok) throw new Error("Unavailable");
      const data = await response.json();
      if (!Array.isArray(data)) throw new Error("Unavailable");
      if (alive) setCourses(data);
    }).catch(() => { if (alive) { setCourses(null); setError(true); } });
    return () => { alive = false; };
  }, [asPath, initialCourses]);
  return <Catalog.Provider value={{ courses, error }}>{children}</Catalog.Provider>;
}
export const useCourses = () => useContext(Catalog);
export function CatalogStatus({ error }) {
  return <p role={error ? "alert" : "status"} className="rounded-xl border border-border bg-white p-6 text-sm text-body">{error ? "Course information is temporarily unavailable. Please try again or contact the academy." : "Loading current course information…"}</p>;
}
export function CourseCharges({ course }) {
  return <dl className="mt-5 divide-y divide-card-border text-sm">
    <div className="flex justify-between gap-5 py-3"><dt>{course.is_hostel ? "Monthly English classes" : "Course fee"}</dt><dd className="font-semibold text-navy">{courseMoney(course.fee)}{course.fee != null && " / " + course.billing_basis}</dd></div>
    <div className="flex justify-between gap-5 py-3"><dt>One-time admission</dt><dd className="font-semibold text-navy">{courseMoney(course.admission_fee)}</dd></div>
    {course.is_hostel && <><div className="flex justify-between gap-5 py-3"><dt>Monthly food</dt><dd className="font-semibold text-navy">{courseMoney(course.food_fee)}</dd></div><div className="flex justify-between gap-5 py-3"><dt>Monthly rent</dt><dd className="font-semibold text-navy">{courseMoney(course.rent_fee)}</dd></div><div className="flex justify-between gap-5 py-3"><dt>Monthly total</dt><dd className="font-bold text-navy">{courseMoney(Number(course.fee)+Number(course.food_fee)+Number(course.rent_fee))}</dd></div></>}
    {course.fee_note && <div className="py-3 text-xs leading-relaxed text-mutedText">{course.fee_note}</div>}
  </dl>;
}
export default function CourseCatalog({ filter, feesOnly = false }) {
  const { courses, error } = useCourses();
  if (!courses) return <CatalogStatus error={error}/>;
  const visible = filter ? courses.filter(filter) : courses;
  return visible.length ? <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">{visible.map(course => <article key={course.id} id={course.slug === "kids-english" ? "kids" : undefined} className="theme-card flex scroll-mt-28 flex-col p-6">
    {course.image_url && <Image unoptimized src={course.image_url} alt={course.name} width="600" height="400" loading="lazy" className="mb-5 aspect-[3/2] w-full rounded-lg object-cover"/>}
    <div className="mb-3 flex flex-wrap gap-2 text-xs font-medium text-mutedText"><span>{courseMode(course.mode)}</span>{course.duration && <span>· {course.duration}</span>}</div>
    <h3 className="font-heading text-xl font-bold text-navy">{course.name}</h3>
    {!feesOnly && <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-body">{course.description.split("\n")[0]}</p>}
    {!feesOnly && <dl className="mt-4 space-y-2 text-sm text-body">{course.schedule && <div><dt className="inline font-medium text-navy">Schedule: </dt><dd className="inline">{course.schedule}</dd></div>}<div><dt className="inline font-medium text-navy">Start date: </dt><dd className="inline">{courseDate(course.start_date)}</dd></div></dl>}
    <CourseCharges course={course}/>
    <Link href={"/courses/" + course.slug} className="mt-auto inline-flex min-h-[44px] items-center gap-2 self-start pt-5 text-sm font-semibold text-primary hover:underline">Course details <ArrowRight aria-hidden="true" className="h-4 w-4"/><span className="sr-only">: {course.name}</span></Link>
  </article>)}</div> : <p className="text-sm text-body">No active courses are currently listed for this option.</p>;
}
export function CourseDetail({ course, unavailable = false }) {
  if (!course) return <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8"><CatalogStatus error={unavailable}/></div>;
  return <article className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
    <Link href="/courses" className="inline-flex min-h-[44px] items-center text-sm font-semibold text-primary">← All courses</Link>
    <div className="mt-6 grid items-start gap-10 lg:grid-cols-[1.3fr_0.7fr]"><div>
      <h1 className="font-heading text-3xl font-bold leading-tight text-navy sm:text-5xl">{course.name}</h1>
      {course.image_url && <Image unoptimized src={course.image_url} alt={course.name} width="1200" height="800" className="mt-8 aspect-[3/2] w-full rounded-xl object-cover"/>}
      <div className="mt-8 whitespace-pre-line break-words text-base leading-relaxed text-body">{course.description}</div>
    </div><aside className="theme-card p-6 sm:p-8"><h2 className="font-heading text-xl font-bold text-navy">Course information</h2><dl className="mt-5 space-y-4 text-sm">{[["Duration",course.duration],["Schedule",course.schedule],["Mode",courseMode(course.mode)],["Start date",courseDate(course.start_date)],["Available seats",course.available_seats]].map(([label,value])=><div key={label}><dt className="text-mutedText">{label}</dt><dd className="mt-1 font-medium text-navy">{value ?? "To be announced"}</dd></div>)}</dl><CourseCharges course={course}/>
      {course.available_seats === 0 ? <p className="mt-6 font-semibold text-navy">This course is currently full.</p> : <Button href={"/admission?course="+course.id} className="mt-6 w-full">Apply for this course</Button>}
    </aside></div>
  </article>;
}
