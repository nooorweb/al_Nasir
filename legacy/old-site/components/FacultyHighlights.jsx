import SectionTitle from "./SectionTitle";
import Image from "next/image";
import { motion } from "framer-motion";

export const defaultFacultyHighlights = [
  {
    name: "Sherman Ullah",
    role: "Managing Director",
    image: "/images/sir-shermanullah.jpeg",
    accent: "from-primary-light via-primary to-navy",
  },
  {
    name: "Wajeeh Ullah Shah",
    role: "Safety Instructor",
    image: "/images/sir-wajhullah.jpeg",
    accent: "from-primary-light via-primary to-navy",
  },
  {
    name: "Muhammad Essa",
    role: "Computer Instructor",
    image: "/images/sir-yesa.jpeg",
    accent: "from-primary-light via-primary to-navy",
  },
  {
    name: "Noman Khan",
    role: "Academic Supervisor",
    image: "/images/noman-khan.jpeg",
    imagePosition: "center 18%",
    accent: "from-primary-light via-primary to-navy",
  },
];

export default function FacultyHighlights({
  className = "",
  teachers = defaultFacultyHighlights,
  gridClassName = "sm:grid-cols-2 xl:grid-cols-3",
  imageSizes = "(max-width: 639px) 100vw, (max-width: 1279px) 50vw, 25vw",
}) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
      className={className}
    >
      <SectionTitle
        label="Our Faculty"
        title="Meet The Team Guiding Our Students"
        description="Experienced leadership and instructors helping students build language, safety, and computer skills with confidence."
      />

      <div className={`grid grid-cols-1 ${gridClassName} gap-6`}>
        {teachers.filter((teacher) => teacher.name !== "Arslan").map((teacher, index) => (
          <motion.div
            key={teacher.name}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.08 }}
            viewport={{ once: true }}
            className="group"
          >
            <div className="theme-card relative h-full overflow-hidden transition-all duration-300 group-hover:-translate-y-2 group-hover:shadow-2xl">
              <div className={`absolute inset-x-0 top-0 h-32 bg-gradient-to-r ${teacher.accent}`}></div>

              <div className="relative p-5 pt-6">
                <div className="relative mx-auto mb-6 h-56 w-full max-w-[240px] overflow-hidden rounded-[24px] border border-white/60 shadow-xl">
                  <Image
                    src={teacher.image}
                    alt={teacher.name}
                    style={{ objectPosition: teacher.imagePosition }}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes={imageSizes}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy/25 via-transparent to-white/10"></div>
                </div>

                <div className="text-center">
                  <h3 className="text-xl font-bold text-navy font-heading">
                    {teacher.name}
                  </h3>
                  <p className="mt-2 text-base font-semibold text-primary">
                    {teacher.role}
                  </p>
                  {teacher.subtitle && (
                    <p className="mt-2 text-sm leading-relaxed text-body">
                      {teacher.subtitle}
                    </p>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.section>
  );
}
