import { useRouter } from "next/router";
import Head from "next/head";
import Link from "next/link";
import { teachers } from "../../data/teachers";
import { courses } from "../../data/courses";
import { motion } from "framer-motion";

export default function TeacherDetailPage() {
  const router = useRouter();
  const { id } = router.query;

  // Handle loading state
  if (!id) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-section text-center">
        <div className="animate-pulse">
          <div className="h-8 bg-border rounded w-1/2 mx-auto mb-4"></div>
          <div className="h-4 bg-border rounded w-3/4 mx-auto"></div>
        </div>
      </div>
    );
  }

  let teacher;
  let teacherCourses = [];
  let error = null;

  try {
    teacher = teachers.find((t) => t.id === id);
    if (!teacher) {
      error = "not_found";
    } else {
      teacherCourses = courses.filter(
        (c) => c.teacher.toLowerCase().replace(/\s+/g, "-") === teacher.id
      );
    }
  } catch (err) {
    error = "error";
    console.error("Error loading teacher:", err);
  }

  // Error state with icon
  if (error) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-section">
        <Head>
          <title>Teacher Not Found | Global English Language & Computer Academy Bannu</title>
        </Head>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center"
        >
          {/* Error Icon */}
          <div className="mb-6 flex justify-center">
            <div className="w-24 h-24 bg-red-100 rounded-full flex items-center justify-center">
              <svg className="w-12 h-12 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
            </div>
          </div>

          <h1 className="text-3xl font-bold text-navy mb-4">
            {error === "not_found" ? "Teacher Not Found" : "Something Went Wrong"}
          </h1>

          <p className="text-body mb-8 text-lg">
            {error === "not_found"
              ? "We couldn't find the teacher you're looking for. They may have been removed or the link might be incorrect."
              : "We encountered an error while loading this teacher's profile. Please try again later."}
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/teachers"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-primary text-white rounded-full hover:bg-navy transition-colors font-medium"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
              Back to Teachers
            </Link>

            <Link
              href="/"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-white text-primary border-2 border-primary rounded-full hover:bg-primary hover:text-white transition-colors font-medium"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
              </svg>
              Go Home
            </Link>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-section">
      <Head>
        <title>{teacher.name} | Global English Language & Computer Academy Bannu</title>
      </Head>
      <div className="mb-6">
        <Link href="/teachers" className="text-sm text-primary hover:underline">← Back to Teachers</Link>
      </div>
      <div className="theme-card p-6">
        <div className="flex items-start gap-4">
          <img src={teacher.avatar || "/globe.svg"} alt={teacher.name} className="h-16 w-16 rounded-full object-cover" />
          <div>
            <h1 className="text-3xl font-bold">{teacher.name}</h1>
            {teacher.title && <div className="text-body">{teacher.title}</div>}
          </div>
        </div>
        {teacher.bio && <p className="mt-4 text-body">{teacher.bio}</p>}
        <div className="mt-6">
          <div className="font-semibold mb-2">Courses by {teacher.name}</div>
          <ul className="list-disc pl-5 text-sm text-body">
            {teacherCourses.length === 0 && <li>No courses yet.</li>}
            {teacherCourses.map((c) => (
              <li key={c.id}>
                <Link className="text-primary" href={`/courses/${c.id}`}>{c.title}</Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
