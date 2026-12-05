import SectionTitle from "../components/SectionTitle";
import ImageCarousel from "../components/ImageCarousel";
import MOUSection from "../components/MOUSection";
import CourseGrid from "../components/CourseGrid";
import CounterSection from "../components/CounterSection";
import FacultyHighlights, { defaultFacultyHighlights } from "../components/FacultyHighlights";
import Button from "../components/Button";
import { motion } from "framer-motion";
import { homepageCarouselSlides } from "../data/homepageCarousel";
import { coursesAPI } from "../utils/api";
import {
  getCoursesFromApiResponse,
  hydrateCoursesWithImages,
} from "../utils/courseUtils";

const homeFacultyHighlights = [
  ...defaultFacultyHighlights,
  {
    name: "Arslan",
    role: "Academy Supervisor",
    image: "/images/sir-arslan.jpeg",
    accent: "from-navy via-surface to-surface",
  },
];

export default function Home({ courses }) {

  return (
    <>
      {/* Image Carousel Section */}
      <section className="bg-gradient-to-br from-surface to-white">
        <ImageCarousel slides={homepageCarouselSlides} />
      </section>

      {/* MOU Signing Section */}
      <MOUSection />


      {/* Counter Section */}
      <CounterSection />

      {/* Mission, Vision, Values Section */}
      <section className="py-section bg-gradient-to-br from-surface to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <SectionTitle title="Our Foundation" description="We are built on strong values that shape everything we do at The Global English Language & Computer Academy, Bannu." className="mb-0" />
          </motion.div>

          <div className="grid md:grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              viewport={{ once: true }}
              className="theme-card p-6 transition-all duration-300 card-hover h-full flex flex-col"
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="w-14 h-14 bg-surface rounded-lg flex items-center justify-center transform rotate-3 group-hover:rotate-6 transition-transform">
                  <i className="fas fa-eye text-primary text-2xl"></i>
                </div>
                <h3 className="text-xl font-bold text-navy font-heading">Vision</h3>
              </div>
              <p className="text-body leading-relaxed text-base flex-grow">
                To be a center of excellence that empowers learners with practical skills, strong knowledge, and professional confidence to succeed in a global environment.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              viewport={{ once: true }}
              className="theme-card p-6 transition-all duration-300 card-hover h-full flex flex-col"
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="w-14 h-14 bg-surface rounded-lg flex items-center justify-center transform -rotate-2 group-hover:-rotate-4 transition-transform">
                  <i className="fas fa-bullseye text-primary text-2xl"></i>
                </div>
                <h3 className="text-xl font-bold text-navy font-heading">Mission</h3>
              </div>
              <p className="text-body leading-relaxed text-base flex-grow">
                To deliver affordable, high-quality education in English language, Computer Skills, and Professional development through innovative teaching methods and internationally recognized programs.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              viewport={{ once: true }}
              className="theme-card p-6 transition-all duration-300 card-hover h-full flex flex-col"
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="w-14 h-14 bg-surface rounded-lg flex items-center justify-center transform rotate-2 group-hover:rotate-4 transition-transform">
                  <i className="fas fa-heart text-primary text-2xl"></i>
                </div>
                <h3 className="text-xl font-bold text-navy font-heading">Core Values</h3>
              </div>
              <ul className="space-y-3 text-body flex-grow text-sm">
                <li className="flex items-start gap-3">
                  <i className="fas fa-check text-primary mt-1 font-bold"></i>
                  <span><strong>Excellence</strong> – Highest standards.</span>
                </li>
                <li className="flex items-start gap-3">
                  <i className="fas fa-check text-primary mt-1 font-bold"></i>
                  <span><strong>Integrity</strong> – Ethical practices.</span>
                </li>
                <li className="flex items-start gap-3">
                  <i className="fas fa-check text-primary mt-1 font-bold"></i>
                  <span><strong>Innovation</strong> – Modern methods.</span>
                </li>
                <li className="flex items-start gap-3">
                  <i className="fas fa-check text-primary mt-1 font-bold"></i>
                  <span><strong>Inclusiveness</strong> – For all.</span>
                </li>
              </ul>
            </motion.div>
          </div>
        </div>
      </section>
      <section className="py-section bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <SectionTitle title="Featured Courses" description="Start your journey with our most popular courses designed for career growth." className="mb-0" />
          </motion.div>
          <CourseGrid courses={courses} />
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <Button
              href="/courses"
              variant="primary"
              size="md"
              icon="fas fa-arrow-right"
            >
              View All Courses
            </Button>
          </motion.div>

          <FacultyHighlights
            className="mt-20"
            teachers={homeFacultyHighlights}
            gridClassName="sm:grid-cols-2 lg:grid-cols-3"
            imageSizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw"
          />
        </div>
      </section>

      {/* Features Section */}
      <section className="py-section bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <SectionTitle title="Why Choose Us?" description="We provide the tools, knowledge, and support you need to succeed." className="mb-0" />
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: "fas fa-user-graduate",
                title: "Certified Trainers",
                description: "Learn from industry experts with proven track records."
              },
              {
                icon: "fas fa-tools",
                title: "Practical Learning",
                description: "Hands-on training with real-world projects and scenarios."
              },
              {
                icon: "fas fa-laptop",
                title: "Modern Methods",
                description: "Latest technology and updated curriculum for reliable growth."
              },
              {
                icon: "fas fa-medal",
                title: "Recognized Certs",
                description: "Industry-recognized certificates to boost your profile."
              }
            ].map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                viewport={{ once: true }}
                className="theme-card text-center p-6 transition-all duration-300 transform hover:-translate-y-1"
              >
                <div className="w-14 h-14 rounded-lg flex items-center justify-center mx-auto mb-4 bg-surface text-primary">
                  <i className={`${feature.icon} text-2xl`}></i>
                </div>
                <h3 className="text-lg font-bold mb-2 text-navy font-heading">{feature.title}</h3>
                <p className="text-body leading-relaxed text-sm">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>


      <section className="py-section bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <SectionTitle title="What Our Students Say" description="Success stories from our graduates who have transformed their careers." className="mb-0" />
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 justify-center">
            {[
              {
                name: "Ahmed Ali Khan",
                role: "Frontend Developer",
                company: "TechSol Pakistan",
                content: "Global English Language & Computer Academy Bannu helped me transition from a non-tech background to a successful developer role. The practical approach and expert guidance were invaluable.",
                avatar: "/images/testimonial1.jpeg"
              },
              {
                name: "Fatima Noor",
                role: "Full Stack Developer",
                company: "Digital Solutions Karachi",
                content: "The courses are well-structured and the instructors are industry experts. I landed my dream job within 3 months of completing the program.",
                avatar: "/images/testimonial2.jpeg"
              },
              {
                name: "Hassan Shah",
                role: "UI/UX Designer",
                company: "Creative Studio Lahore",
                content: "The hands-on projects and real-world scenarios made learning engaging and practical. Highly recommend for anyone serious about their career.",
                avatar: "/images/testimonial3.jpeg"
              }
            ].map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                viewport={{ once: true }}
                className="theme-card p-6 transition-all duration-300"
              >
                <div className="flex items-center mb-6">
                  <img
                    src={testimonial.avatar}
                    alt={testimonial.name}
                    className="w-14 h-14 rounded-full object-cover mr-4 border-2 border-white shadow-sm"
                  />
                  <div>
                    <div className="font-bold text-navy font-heading text-lg">{testimonial.name}</div>
                    <div className="text-sm text-primary font-medium">{testimonial.role}</div>
                    <div className="text-xs text-body">{testimonial.company}</div>
                  </div>
                </div>
                <p className="text-body italic leading-relaxed mb-4">"{testimonial.content}"</p>
                <div className="flex text-navy">
                  {[...Array(5)].map((_, i) => (
                    <i key={i} className="fas fa-star text-sm"></i>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-section bg-gradient-to-r from-primary via-navy to-navy relative overflow-hidden">
        <div className="max-w-5xl mx-auto px-6 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            viewport={{ once: true }}
          >
            <h2 className="text-xl sm:text-4xl md:text-5xl font-bold text-white mb-6 leading-tight font-heading">
              Ready to Transform Your Career?
            </h2>
            <p className="text-white/90 text-lg sm:text-xl mb-10 max-w-2xl mx-auto leading-relaxed">
              Join thousands of students who have already taken the first step towards
              their dream career with <span className="font-semibold">Global English Language & Computer Academy, Bannu</span>.
            </p>

            <div className="flex flex-col sm:flex-row gap-5 justify-center">
              <Button
                href="/courses"
                variant="secondary"
                size="lg"
                icon="fas fa-rocket"
              >
                Get Started
              </Button>

              <Button
                href="/contact"
                variant="outline"
                size="lg"
                icon="fas fa-phone"
              >
                Talk to an Advisor
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

    </>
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
    console.error("Failed to load homepage courses for SSR:", error);

    return {
      props: {
        courses: [],
      },
    };
  }
}

