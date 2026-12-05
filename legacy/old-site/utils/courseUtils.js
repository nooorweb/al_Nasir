import { courses as staticCourses } from "../data/courses";

function normalizeText(value) {
  return typeof value === "string" ? value.trim().toLowerCase() : "";
}

export function getCoursesFromApiResponse(data) {
  if (Array.isArray(data)) {
    return data;
  }

  if (Array.isArray(data?.courses)) {
    return data.courses;
  }

  return [];
}

function findStaticCourseImage(course) {
  const courseId = course?.id != null ? String(course.id) : "";
  const courseSlug = normalizeText(course?.slug);
  const courseTitle = normalizeText(course?.title);

  const match = staticCourses.find((staticCourse) => {
    const staticId = staticCourse?.id != null ? String(staticCourse.id) : "";
    const staticSlug = normalizeText(staticCourse?.slug);
    const staticTitle = normalizeText(staticCourse?.title);

    return (
      (courseId && staticId === courseId) ||
      (courseSlug && staticSlug === courseSlug) ||
      (courseTitle && staticTitle === courseTitle)
    );
  });

  return match?.image || null;
}

function normalizeAmount(value) {
  if (value === null || value === undefined || value === "") {
    return null;
  }

  const amount = Number(value);
  return Number.isFinite(amount) ? amount : null;
}

export function normalizeCourse(course) {
  if (!course) {
    return null;
  }

  const description = typeof course.description === "string" ? course.description.trim() : "";
  const shortDescription =
    typeof course.short_description === "string" ? course.short_description.trim() : "";
  const instructorName =
    typeof course.instructor_name === "string" && course.instructor_name.trim()
      ? course.instructor_name.trim()
      : typeof course.teacher === "string" && course.teacher.trim()
        ? course.teacher.trim()
        : null;

  return {
    ...course,
    slug: typeof course.slug === "string" ? course.slug.trim() : "",
    description: description || shortDescription,
    short_description: shortDescription,
    fee: normalizeAmount(course.fee),
    original_fee: normalizeAmount(course.original_fee),
    duration: typeof course.duration === "string" ? course.duration.trim() : "",
    level: typeof course.level === "string" ? course.level.trim().toLowerCase() : "",
    instructor_name: instructorName,
  };
}

export function hydrateCourseWithImage(course) {
  const normalizedCourse = normalizeCourse(course);

  if (!normalizedCourse) {
    return null;
  }

  return {
    ...normalizedCourse,
    image: normalizedCourse?.image || findStaticCourseImage(normalizedCourse) || "/globe.svg",
  };
}

export function hydrateCoursesWithImages(courses = []) {
  return courses.map(hydrateCourseWithImage);
}

export function getCourseIdentifier(course) {
  if (!course) {
    return "";
  }

  if (typeof course.slug === "string" && course.slug.trim()) {
    return course.slug.trim();
  }

  if (course.id != null) {
    return String(course.id);
  }

  return "";
}

export function findCourseByIdentifier(courses = [], identifier) {
  const rawIdentifier = identifier == null ? "" : String(identifier).trim();
  const normalizedIdentifier = normalizeText(rawIdentifier);

  return (
    courses.find((course) => {
      const courseId = course?.id != null ? String(course.id) : "";
      const courseSlug = normalizeText(course?.slug);

      return (
        (courseId && courseId === rawIdentifier) ||
        (courseSlug && courseSlug === normalizedIdentifier)
      );
    }) || null
  );
}
