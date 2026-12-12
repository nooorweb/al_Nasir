import Link from "next/link";
import { Clock3, FileText, House } from "lucide-react";
import CourseImage from "./CourseImage";
import { courseCardDetails, courseMode, courseMoney } from "../utils/course-card";

export default function CourseCard({ course, duplicate = false }) {
  const details = courseCardDetails(course);
  const MetadataIcon = course.is_hostel ? House : Clock3;
  return <article
    id={!duplicate && course.slug === "kids-english" ? "kids" : undefined}
    aria-hidden={duplicate || undefined}
    className="course-card flex min-w-0 scroll-mt-28 flex-col rounded-2xl border border-gray-200 bg-white p-4 shadow-sm"
  >
    <div className={`relative h-[200px] shrink-0 overflow-hidden rounded-xl ${course.is_hostel ? "bg-[linear-gradient(135deg,#0A192F_0%,#0D3B66_65%,#1E3A8A_100%)]" : "bg-[linear-gradient(135deg,#0B132B_0%,#1C2541_50%,#1E1B4B_100%)]"}`}>
      <CourseImage course={course} banner className="opacity-30"/>
      <div className="absolute inset-x-4 top-4 flex items-center justify-between gap-3">
        <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-medium text-white backdrop-blur-sm">{courseMode(course.mode)}</span>
        <span className="text-xs font-bold uppercase tracking-wider text-amber-400">AL-NASR</span>
      </div>
      <div className="absolute inset-x-4 bottom-4">
        <p className={`text-xs leading-4 ${course.is_hostel ? "text-cyan-200" : "text-gray-300"}`}>{details.bannerSubtitle}</p>
        <p className="mt-1 text-xl font-bold leading-snug text-white">{details.bannerTitle}</p>
      </div>
    </div>
    <div className="mt-4 flex flex-1 flex-col">
      <div className="flex items-start justify-between gap-3">
        <h3 title={course.name} className="line-clamp-2 max-w-[65%] min-w-0 flex-1 font-sans text-base font-bold leading-snug tracking-normal text-slate-900">{course.name}</h3>
        <p className="max-w-[45%] shrink-0 text-right leading-snug text-slate-900">
          <span className={course.fee == null ? "text-xs font-semibold" : "text-lg font-bold"}>{courseMoney(course.fee)}</span>
          {details.priceSuffix && <span className="text-xs font-normal text-slate-500">{details.priceSuffix}</span>}
        </p>
      </div>
      <p className="mt-1 text-xs leading-4 text-slate-500">{courseMode(course.mode)}{details.timing && <> • {details.timing}</>}</p>
      <dl className="mt-4 grid grid-cols-2 divide-x divide-slate-200 rounded-xl bg-slate-50 p-3">
        <div className="flex min-w-0 items-center gap-2 pr-3">
          <MetadataIcon aria-hidden="true" className="h-4 w-4 shrink-0 text-slate-400" strokeWidth={1.5}/>
          <div className="min-w-0"><dt className="text-[11px] leading-4 text-slate-400">{details.metadataLabel}</dt><dd className="break-words text-xs font-semibold leading-4 text-slate-800">{details.metadataValue}</dd></div>
        </div>
        <div className="flex min-w-0 items-center gap-2 pl-3">
          <FileText aria-hidden="true" className="h-4 w-4 shrink-0 text-slate-400" strokeWidth={1.5}/>
          <div className="min-w-0"><dt className="text-[11px] leading-4 text-slate-400">Admission</dt><dd className="text-xs font-semibold leading-4 text-slate-800">{courseMoney(course.admission_fee)}</dd></div>
        </div>
      </dl>
      <div className="mt-auto pt-4"><Link href={"/courses/" + course.slug} tabIndex={duplicate ? -1 : undefined} className="flex min-h-[44px] w-full items-center justify-center rounded-full border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 transition-colors hover:bg-slate-50">Course details<span className="sr-only">: {course.name}</span></Link></div>
    </div>
  </article>;
}
