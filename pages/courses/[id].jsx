import Head from "next/head";
import Link from "next/link";
import { useMemo, useState } from "react";
import EnrollmentForm from "../../components/EnrollmentForm";
import { motion } from "framer-motion";
import { coursesAPI } from "../../utils/api";
import {
  findCourseByIdentifier,
  getCourseIdentifier,
  getCoursesFromApiResponse,
  hydrateCourseWithImage,
  hydrateCoursesWithImages,
} from "../../utils/courseUtils";

function hasCourseFee(course) {
  return course?.fee !== undefined && course?.fee !== null && course?.fee !== "";
}

function stripMarkdown(value = "") {
  return value
    .replace(/\*\*(.*?)\*\*/g, "$1")
    .replace(/\r/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

function renderInlineMarkdown(text = "") {
  const normalized = text.replace(/\r/g, "").trim();

  if (!normalized) {
    return null;
  }

  return normalized.split(/(\*\*.*?\*\*)/g).map((segment, index) => {
    if (!segment) {
      return null;
    }

    if (segment.startsWith("**") && segment.endsWith("**")) {
      return <strong key={index}>{segment.slice(2, -2)}</strong>;
    }

    return <span key={index}>{segment}</span>;
  });
}

function renderDescriptionBlocks(text = "") {
  return text
    .replace(/\r/g, "")
    .split(/\n{2,}/)
    .map((block) => block.trim())
    .filter(Boolean)
    .map((block, index) => (
      <p key={`${block.slice(0, 20)}-${index}`} className="whitespace-pre-line">
        {renderInlineMarkdown(block)}
      </p>
    ));
}

function extractShortDescription(course) {
  const source = course?.short_description || course?.description || "";
  const firstLine = source.split(/\n+/).find((line) => stripMarkdown(line));
  const cleaned = stripMarkdown(firstLine || source);

  if (!cleaned) {
    return "Build practical, career-ready skills through hands-on instruction and guided learning.";
  }

  return cleaned;
}

function extractLearningPoints(course) {
  const description = course?.description || "";
  const boldMatches = [...description.matchAll(/\*\*(.*?)\*\*/g)]
    .map((match) => stripMarkdown(match[1]))
    .filter(Boolean);

  const keywordSegments = [];
  const keywordPatterns = [
    /including\s+([^.]*)/i,
    /covers\s+([^.]*)/i,
    /topics including\s+([^.]*)/i,
  ];

  keywordPatterns.forEach((pattern) => {
    const match = description.match(pattern);
    if (match?.[1]) {
      keywordSegments.push(
        ...match[1]
          .split(/,| and /i)
          .map((item) => stripMarkdown(item))
          .filter((item) => item.length > 2)
      );
    }
  });

  const lineSegments = description
    .split(/\n|\. /)
    .map((item) => stripMarkdown(item))
    .filter((item) => item.length > 12);

  const uniqueItems = [...boldMatches, ...keywordSegments, ...lineSegments].filter(
    (item, index, items) =>
      item &&
      item.toLowerCase() !== stripMarkdown(course?.title || "").toLowerCase() &&
      items.findIndex((candidate) => candidate.toLowerCase() === item.toLowerCase()) === index
  );

  return uniqueItems.slice(0, 6);
}

function getRecognitionBadge(course) {
  const content = `${course?.description || ""} ${course?.short_description || ""}`.toLowerCase();

  if (
    content.includes("internationally registered") ||
    content.includes("globally recognized") ||
    content.includes("international safety standards")
  ) {
    return "Intl. Registered";
  }

  if (content.includes("certificate") || content.includes("certified")) {
    return "Certified Track";
  }

  return "Career Focused";
}

function getStatLabel(course) {
  const content = `${course?.description || ""} ${course?.short_description || ""}`.toLowerCase();

  if (
    content.includes("internationally registered") ||
    content.includes("globally recognized") ||
    content.includes("international")
  ) {
    return "Intl. Certified";
  }

  return "Skill Based";
}

function CheckIcon() {
  return (
    <span className="flex h-7 w-7 items-center justify-center rounded-full bg-success-surface text-success-text">
      <svg viewBox="0 0 20 20" fill="currentColor" className="h-4 w-4">
        <path
          fillRule="evenodd"
          d="M16.704 5.29a1 1 0 010 1.42l-7.2 7.2a1 1 0 01-1.415 0l-3.2-3.2a1 1 0 111.414-1.42l2.493 2.494 6.493-6.494a1 1 0 011.415 0z"
          clipRule="evenodd"
        />
      </svg>
    </span>
  );
}

export default function CourseDetailPage({ course, error, suggestedCourses = [] }) {
  const [isEnrollmentOpen, setIsEnrollmentOpen] = useState(false);

  const shortDescription = useMemo(() => extractShortDescription(course), [course]);
  const learnItems = useMemo(() => extractLearningPoints(course), [course]);
  const recognitionBadge = useMemo(() => getRecognitionBadge(course), [course]);
  const courseLevel = course?.level
    ? `${course.level.charAt(0).toUpperCase()}${course.level.slice(1)}`
    : "Beginner";
  const courseDuration = course?.duration || "Flexible";
  const statLabel = useMemo(() => getStatLabel(course), [course]);
  const topicsCount = learnItems.length > 0 ? `${learnItems.length}+ Topics` : "Guided Learning";

  if (error || !course) {
    return (
      <div className="bg-surface min-h-screen">
        <Head>
          <title>Course Not Found | Global English Language & Computer Academy Bannu</title>
        </Head>

        <div className="mx-auto max-w-3xl px-4 py-section">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="theme-card text-center p-12"
          >
            <div className="mb-6 flex justify-center">
              <div className="w-24 h-24 bg-accent rounded-full flex items-center justify-center">
                <svg className="w-12 h-12 text-navy" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
              </div>
            </div>

            <h1 className="text-3xl md:text-4xl font-bold text-navy mb-4">
              {error === "not_found" ? "Course Not Found" : "Something Went Wrong"}
            </h1>

            <p className="text-body mb-8 text-lg max-w-xl mx-auto">
              {error === "not_found"
                ? "We couldn't find the course you're looking for. It may have been removed or the link might be incorrect."
                : "We encountered an error while loading this course. Please try again later."}
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/courses"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-primary text-white rounded-full hover:bg-navy transition-colors font-medium shadow-md hover:shadow-lg"
              >
                Browse All Courses
              </Link>

              <Link
                href="/"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-white text-primary border-2 border-primary rounded-full hover:bg-primary hover:text-white transition-colors font-medium"
              >
                Go Home
              </Link>
            </div>

            {suggestedCourses.length > 0 && (
              <div className="mt-12 pt-8 border-t border-border">
                <h3 className="text-lg font-semibold text-navy mb-4">Explore Our Popular Courses</h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {suggestedCourses.map((suggestedCourse) => (
                    <Link
                      key={suggestedCourse.id || suggestedCourse.title}
                      href={`/courses/${getCourseIdentifier(suggestedCourse)}`}
                      className="p-4 bg-surface rounded-lg hover:bg-surface transition-colors text-left"
                    >
                      <div className="font-medium text-navy text-sm mb-1">{suggestedCourse.title}</div>
                      <div className="text-xs text-body">{suggestedCourse.level || "Course"}</div>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    );
  }

  const courseFeeLabel = hasCourseFee(course)
    ? `${Number(course.fee).toLocaleString()} ${course.currency || "PKR"}`
    : "Free";
  const originalFeeLabel =
    course?.original_fee && Number(course.original_fee) > Number(course.fee || 0)
      ? `${Number(course.original_fee).toLocaleString()} ${course.currency || "PKR"}`
      : "";

  return (
    <div className="min-h-screen bg-surface" >
      {/* ── Mobile sticky enroll bar (hidden on lg where sidebar is visible) ── */}
      <div className="fixed bottom-0 inset-x-0 z-40 lg:hidden bg-white border-t border-border px-4 py-3 flex items-center justify-between gap-3 shadow-card">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-primary">Enrollment</p>
          <p className="text-xl font-bold text-navy leading-tight">{courseFeeLabel}</p>
        </div>
        <button
          onClick={() => setIsEnrollmentOpen(true)}
          className="flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-navy active:scale-95 whitespace-nowrap"
        >
          <svg viewBox="0 0 20 20" fill="currentColor" className="h-4 w-4">
            <path fillRule="evenodd" d="M16.704 5.29a1 1 0 010 1.42l-7.2 7.2a1 1 0 01-1.415 0l-3.2-3.2a1 1 0 111.414-1.42l2.493 2.494 6.493-6.494a1 1 0 011.415 0z" clipRule="evenodd" />
          </svg>
          Enroll Now
        </button>
      </div>
      <Head>
        <title>{course.title} | Global English Language & Computer Academy Bannu</title>
      </Head>

      {/* Extra bottom padding on mobile for the sticky bar */}
      <div className="mx-auto max-w-6xl px-4 py-6 pb-28 lg:pb-8 sm:px-6 lg:px-8">
        <Link
          href="/courses"
          className="theme-card mb-6 inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-primary transition-colors hover:bg-navy hover:text-white"
        >
          ← Back to Courses
        </Link>

        <section className="overflow-hidden rounded-[28px] border border-border bg-gradient-to-br from-surface via-white to-success-surface p-6 shadow-card sm:p-8 lg:p-10">
          <div className="flex flex-wrap gap-2">
            {[courseLevel, courseDuration, recognitionBadge].filter(Boolean).map((badge) => (
              <span
                key={badge}
                className="rounded-full border border-white/80 bg-white/80 px-3 py-1 text-xs font-semibold text-primary shadow-sm"
              >
                {badge}
              </span>
            ))}
          </div>

          <div className="mt-6 max-w-4xl">
            <h1 className="text-2xl font-bold tracking-tight text-primary sm:text-3xl lg:text-5xl">
              {course.title}
            </h1>
            <p className="mt-3 max-w-3xl text-sm leading-7 text-body sm:text-base">
              {renderInlineMarkdown(shortDescription)}
            </p>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-3  sm:grid-cols-3">
            {[
              { label: "Duration", value: courseDuration },
              { label: "Topics", value: topicsCount },
              { label: "Track", value: statLabel },
            ].map(({ label, value }) => (
              <div
                key={label}
                className="rounded-2xl border border-white/70 bg-white/75 px-4 py-4 shadow-sm backdrop-blur"
              >
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-body">{label}</p>
                <p className="mt-1.5 text-base font-bold text-navy sm:text-lg">{value}</p>
              </div>
            ))}
          </div>
        </section>

        <div className="mt-8 grid gap-6 lg:grid-cols-[minmax(0,1fr)_320px] lg:items-start">
          <div className="space-y-5">
            <section className="theme-card p-5 sm:p-8">
              <div className="border-b border-border pb-4">
                <h2 className="text-xl font-bold text-navy sm:text-2xl">What you&apos;ll learn</h2>
                <p className="mt-1 text-sm text-body">
                  A focused outline of the practical topics covered in this program.
                </p>
              </div>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                {learnItems.length > 0 ? (
                  learnItems.map((item) => (
                    <div
                      key={item}
                      className="flex items-start gap-3 rounded-2xl border border-border bg-surface p-4"
                    >
                      <CheckIcon />
                      <p className="text-sm leading-6 text-body">{item}</p>
                    </div>
                  ))
                ) : (
                  <div className="rounded-2xl border border-border bg-surface p-5 text-sm leading-6 text-body sm:col-span-2">
                    {renderInlineMarkdown(shortDescription)}
                  </div>
                )}
              </div>
            </section>

            <section className="theme-card p-5 sm:p-8">
              <div className="border-b border-border pb-4">
                <h2 className="text-xl font-bold text-navy sm:text-2xl">Course details</h2>
                <p className="mt-1 text-sm text-body">
                  Full description provided from the course API.
                </p>
              </div>

              <div className="mt-5 space-y-4 text-sm leading-7 text-body">
                {renderDescriptionBlocks(course.description || shortDescription)}
              </div>
            </section>
          </div>

          {/* Sidebar — hidden on mobile (sticky bar at bottom handles it), shown on lg */}
          <aside className="hidden lg:block lg:sticky lg:top-6">
            <div className="theme-card p-6 sm:p-7">
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-primary">
                Enrollment
              </p>
              <div className="mt-3 flex items-end gap-3">
                <p className="text-4xl font-bold tracking-tight text-navy">
                  {courseFeeLabel}
                </p>
                {originalFeeLabel && (
                  <p className="pb-1 text-sm font-medium text-body line-through">
                    {originalFeeLabel}
                  </p>
                )}
              </div>
              <p className="mt-2 text-sm text-body">Seats limited. Admissions are reviewed on a rolling basis.</p>

              <button
                onClick={() => setIsEnrollmentOpen(true)}
                className="mt-6 flex h-[42px] w-full items-center justify-center gap-2 rounded-full bg-primary px-4 text-sm font-semibold text-white transition-colors hover:bg-navy active:scale-95"
              >
                <svg viewBox="0 0 20 20" fill="currentColor" className="h-4 w-4">
                  <path
                    fillRule="evenodd"
                    d="M16.704 5.29a1 1 0 010 1.42l-7.2 7.2a1 1 0 01-1.415 0l-3.2-3.2a1 1 0 111.414-1.42l2.493 2.494 6.493-6.494a1 1 0 011.415 0z"
                    clipRule="evenodd"
                  />
                </svg>
                Enroll Now
              </button>
            </div>
          </aside>
        </div>
      </div>

      <EnrollmentForm
        isOpen={isEnrollmentOpen}
        onClose={() => setIsEnrollmentOpen(false)}
        courseTitle={course.title}
        coursePrice={course?.fee != null ? String(Number(course.fee)) : "Free"}
        courseCurrency={course.currency || "PKR"}
        courseId={course.id}
      />
    </div>
  );
}

export async function getServerSideProps({ params }) {
  const routeIdentifier = params?.id;
  let apiCourses = [];

  try {
    const data = await coursesAPI.getAll();
    apiCourses = hydrateCoursesWithImages(getCoursesFromApiResponse(data));

    const matchedCourse = findCourseByIdentifier(apiCourses, routeIdentifier);

    if (matchedCourse) {
      return {
        props: {
          course: matchedCourse,
          error: null,
          suggestedCourses: apiCourses
            .filter((candidate) => getCourseIdentifier(candidate) !== getCourseIdentifier(matchedCourse))
            .slice(0, 3),
        },
      };
    }
  } catch (loadError) {
    console.error("Failed to load course list for detail SSR:", loadError);
  }

  if (/^\d+$/.test(String(routeIdentifier || "").trim())) {
    try {
      const data = await coursesAPI.getById(routeIdentifier);
      const matchedCourse = hydrateCourseWithImage(data?.course || data);

      if (matchedCourse?.id != null || matchedCourse?.title) {
        return {
          props: {
            course: matchedCourse,
            error: null,
            suggestedCourses: apiCourses.slice(0, 3),
          },
        };
      }
    } catch (loadError) {
      console.error("Failed to load course detail by ID:", loadError);
    }
  }

  return {
    props: {
      course: null,
      error: apiCourses.length > 0 ? "not_found" : "load_failed",
      suggestedCourses: apiCourses.slice(0, 3),
    },
  };
}
