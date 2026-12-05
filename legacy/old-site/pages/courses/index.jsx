import SectionTitle from "../../components/SectionTitle";
import Head from "next/head";
import CourseGrid from "../../components/CourseGrid";
import FacultyHighlights from "../../components/FacultyHighlights";
import { motion, useReducedMotion } from "framer-motion";
import { coursesAPI } from "../../utils/api";
import {
  getCoursesFromApiResponse,
  hydrateCoursesWithImages,
} from "../../utils/courseUtils";

export default function CoursesPage({ courses }) {
  const reducedMotion = useReducedMotion();
  return (
    <div className="mx-auto max-w-6xl px-4 py-section">
      <Head>
        <title>Our Courses | Global English Language & Computer Academy Bannu</title>
      </Head>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center mb-12"
      >
        <motion.div
          animate={reducedMotion ? { opacity: 1, scale: 1 } : { opacity: [1, 0.45, 1], scale: [1, 1.03, 1] }}
          transition={{ duration: 1.2, repeat: reducedMotion ? 0 : Infinity, ease: "easeInOut" }}
          className="mb-5 inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2 text-sm font-bold uppercase tracking-[0.15em] text-navy"
        >
          <span className="h-2.5 w-2.5 rounded-full bg-navy"></span>
          Limited Seats Apply Now
        </motion.div>

        <SectionTitle as="h1" title="Our Courses" description="Master essential computer skills and advance your career with our comprehensive courses designed for the digital age." />
        <p className="text-primary font-semibold italic">"Building Skills, Bridging Futures, Mastering Success."</p>
      </motion.div>

      <CourseGrid courses={courses} />

      <FacultyHighlights className="mt-16" />

      {/* Why Choose Us Section */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="mt-16 bg-surface rounded-xl p-8"
      >
        <SectionTitle title="Why Choose Us?" />
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            {
              icon: "fas fa-certificate",
              title: "Professional & Certified Trainers",
              description: "Learn from industry experts with proven track records"
            },
            {
              icon: "fas fa-hands-helping",
              title: "Practical Learning Approach",
              description: "Hands-on training with real-world projects and scenarios"
            },
            {
              icon: "fas fa-laptop-code",
              title: "Modern Teaching Methods",
              description: "Latest technology and updated curriculum for current market needs"
            },
            {
              icon: "fas fa-award",
              title: "Certificate Upon Completion",
              description: "Industry-recognized certificates to boost your career prospects"
            }
          ].map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="text-center p-4"
            >
              <div className="w-16 h-16 bg-surface rounded-full flex items-center justify-center mx-auto mb-4">
                <i className={`${feature.icon} text-2xl text-primary`}></i>
              </div>
              <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
              <p className="text-body text-sm">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* Contact Info */}
    </div>
  );
}

export async function getServerSideProps() {
  try {
    const data = await coursesAPI.getAll();

    return {
      props: {
        courses: hydrateCoursesWithImages(getCoursesFromApiResponse(data)),
      },
    };
  } catch (error) {
    console.error("Failed to load courses for SSR:", error);

    return {
      props: {
        courses: [],
      },
    };
  }
}
