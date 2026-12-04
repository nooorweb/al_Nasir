import { motion } from "framer-motion";
import Link from "next/link";
import { getCourseIdentifier } from "../utils/courseUtils";

export default function CourseCard({ course, index = 0 }) {
  // Safe defaults
  const imageSrc = course?.image || "/globe.svg";
  const title = course?.title || "Untitled Course";
  const level = course?.level || "beginner";
  const duration = course?.duration || "Flexible";
  const summary =
    course?.short_description ||
    course?.description ||
    "Build your skills with this professional course designed for career growth.";
  const courseIdentifier = getCourseIdentifier(course);
  const courseHref = courseIdentifier ? `/courses/${courseIdentifier}` : "/courses";

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      viewport={{ once: true }}
      className="group h-full"
    >
      {/* Card — matches detail page border & shadow palette */}
      <div className="theme-card transition-all duration-300 overflow-hidden h-full flex flex-col transform hover:-translate-y-1">

        {/* Image */}
        <div className="relative h-48 overflow-hidden bg-surface/30">
          <img
            src={imageSrc}
            alt={title}
            onError={(e) => (e.target.src = "/globe.svg")}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
          {/* Subtle brand tint on hover */}
          <div className="absolute inset-0 bg-gradient-to-t from-navy/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        </div>

        {/* Content uses the shared card surface. */}
        <div className="p-5 flex flex-col flex-grow bg-white">

          {/* Badge pills — same style as detail page */}
          <div className="flex flex-wrap items-center gap-2 mb-3">
            <span className="rounded-full border border-white/80 bg-white px-3 py-1 text-xs font-semibold text-primary shadow-sm">
              {level.charAt(0).toUpperCase() + level.slice(1)}
            </span>
            <span className="rounded-full border border-white/80 bg-white px-3 py-1 text-xs font-semibold text-primary shadow-sm">
              {duration}
            </span>
          </div>

          {/* Title */}
          <h3 className="font-bold text-lg text-navy mb-2 line-clamp-2 leading-snug font-heading group-hover:text-primary transition-colors duration-200">
            {title}
          </h3>

          {/* Description */}
          <p className="text-body text-sm line-clamp-2 mb-4 flex-grow leading-relaxed">
            {summary}
          </p>

          {/* Footer: price + CTA */}
          <div className="mt-auto pt-4 border-t border-border flex items-center justify-between gap-3">
            <span className="text-primary font-bold text-base">
              {course?.fee
                ? `${course?.currency || "PKR"} ${Number(course.fee).toLocaleString()}`
                : "Contact for Fee"}
            </span>
            <Link
              href={courseHref}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary border border-primary bg-white hover:bg-navy hover:text-white px-3 py-1.5 rounded-full transition-all duration-200 whitespace-nowrap"
            >
              View Details
              <svg viewBox="0 0 16 16" fill="currentColor" className="w-3 h-3 transition-transform duration-200 group-hover:translate-x-0.5">
                <path fillRule="evenodd" d="M1 8a.5.5 0 0 1 .5-.5h11.793l-3.147-3.146a.5.5 0 0 1 .708-.708l4 4a.5.5 0 0 1 0 .708l-4 4a.5.5 0 0 1-.708-.708L13.293 8.5H1.5A.5.5 0 0 1 1 8z" clipRule="evenodd" />
              </svg>
            </Link>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
