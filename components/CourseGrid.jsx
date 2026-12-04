"use client";

import { useEffect, useState } from "react";
import CourseCard from "./CourseCard";
import CourseSkeleton from "./CourseSkeleton";
import { coursesAPI } from "../utils/api";
import {
  getCoursesFromApiResponse,
  hydrateCoursesWithImages,
} from "../utils/courseUtils";

export default function CourseGrid({ courses: initialCourses }) {
  const [courses, setCourses] = useState(initialCourses || []);
  const [loading, setLoading] = useState(!initialCourses);
  const [error, setError] = useState("");

  useEffect(() => {
    if (initialCourses) {
      setCourses(initialCourses);
      setLoading(false);
      return;
    }

    async function fetchCourses() {
      try {
        setLoading(true);
        const data = await coursesAPI.getAll();
        setCourses(hydrateCoursesWithImages(getCoursesFromApiResponse(data)));
      } catch (err) {
        console.error(err);
        setError("Failed to load courses.");
      } finally {
        setLoading(false);
      }
    }

    fetchCourses();
  }, [initialCourses]);

  if (loading) return (
    <div className="grid gap-6 sm:gap-8 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
      {[1, 2, 3, 4].map((n) => (
        <CourseSkeleton key={n} />
      ))}
    </div>
  );

  if (error) return <p className="text-center text-red-500 py-10">{error}</p>;

  return (
    <div className="grid gap-6 sm:gap-8 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
      {courses.length > 0 ? (
        courses.map((course, index) => (
          <CourseCard key={course.id || `${course.title}-${index}`} course={course} index={index} />
        ))
      ) : (
        <p className="text-center text-body col-span-full">
          No courses available.
        </p>
      )}
    </div>
  );
}
