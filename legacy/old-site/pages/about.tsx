import SectionTitle from "../components/SectionTitle";
import Head from "next/head";
import ImageCarousel from "../components/ImageCarousel";
import { aboutCarouselSlides } from "../data/aboutCarousel";

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-surface">
      {/* Hero Carousel Section - Full Screen */}
      <ImageCarousel 
        slides={aboutCarouselSlides} 
        height="h-[60vh] sm:h-[70vh] md:h-[80vh] lg:h-[85vh]"
        showBadge={true}
        showProgressBar={true}
        autoPlay={true}
      />
      
      <div className="mx-auto max-w-6xl px-3  sm:px-6 lg:px-8 py-section">
        <Head>
          <title>About | Global English Language & Computer Academy Bannu</title>
        </Head>

        {/* Introduction Section */}
        <div className="max-w-4xl mx-auto mb-16">
          <div className="text-left">
            <SectionTitle title="Our Story" align="left" />
            <p className="text-body text-lg leading-relaxed mb-6">
              Global English Language & Computer Academy Bannu is a premier institution dedicated to empowering learners with globally relevant skills in English communication, computer technology, and professional development.
            </p>
            <p className="text-body text-lg leading-relaxed mb-6">
              Since our establishment, we have been committed to providing high-quality education that bridges the gap between traditional learning and modern industry requirements. Our innovative approach combines theoretical knowledge with practical application.
            </p>
            <p className="text-body text-lg leading-relaxed">
              We believe in creating an inclusive learning environment where every student can thrive and achieve their career goals. Our experienced instructors and state-of-the-art facilities ensure that our students receive the best possible education.
            </p>
          </div>
        </div>

        {/* Vision, Mission, Values */}
        <div className="grid md:grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
          <div className="theme-card p-8">
            <div className="flex items-center gap-3 mb-4">
              <div className="theme-card w-16 h-16 flex items-center justify-center">
                <i className="fas fa-eye text-primary text-2xl"></i>
              </div>
              <h2 className="text-2xl font-bold text-navy">Vision</h2>
            </div>
            <p className="text-body leading-relaxed">
              To be a leading center of excellence that empowers learners with knowledge, skills, and values to thrive in a global society and create positive change in the world.
            </p>
          </div>

          <div className="theme-card p-8">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-16 h-16 bg-surface rounded-full flex items-center justify-center shadow-lg">
                <i className="fas fa-bullseye text-primary text-2xl"></i>
              </div>
              <h2 className="text-2xl font-bold text-navy">Mission</h2>
            </div>
            <p className="text-body leading-relaxed">
              Our mission is to provide affordable, high-quality education in English, technology, and professional development, using innovative teaching methods and internationally recognized programs.
            </p>
          </div>

          <div className="theme-card p-8">
            <div className="flex items-center gap-3 mb-4">
              <div className="theme-card w-16 h-16 flex items-center justify-center">
                <i className="fas fa-heart text-primary text-2xl"></i>
              </div>
              <h2 className="text-2xl font-bold text-navy">Core Values</h2>
            </div>
            <ul className="space-y-2 text-body">
              <li className="flex items-start gap-2">
                <i className="fas fa-star text-navy mt-1"></i>
                <span><strong>Excellence</strong> – Highest standards in teaching and learning</span>
              </li>
              <li className="flex items-start gap-2">
                <i className="fas fa-star text-navy mt-1"></i>
                <span><strong>Integrity</strong> – Honesty and ethical practices</span>
              </li>
              <li className="flex items-start gap-2">
                <i className="fas fa-star text-navy mt-1"></i>
                <span><strong>Innovation</strong> – Modern teaching methods</span>
              </li>
              <li className="flex items-start gap-2">
                <i className="fas fa-star text-navy mt-1"></i>
                <span><strong>Inclusiveness</strong> – Equal opportunities for all</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Why Choose Us */}
        <div className="theme-card p-8 mb-16">
          <SectionTitle title="Why Choose Global English Language & Computer Academy Bannu?" />
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-surface rounded-full flex items-center justify-center mx-auto mb-4">
                <i className="fas fa-user-graduate text-primary text-2xl"></i>
              </div>
              <h3 className="text-xl font-bold text-navy mb-3">Expert Instructors</h3>
              <p className="text-body">Learn from industry professionals with years of experience and proven track records.</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-surface rounded-full flex items-center justify-center mx-auto mb-4">
                <i className="fas fa-laptop text-primary text-2xl"></i>
              </div>
              <h3 className="text-xl font-bold text-navy mb-3">Modern Facilities</h3>
              <p className="text-body">State-of-the-art computer labs and learning resources for hands-on experience.</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-surface rounded-full flex items-center justify-center mx-auto mb-4">
                <i className="fas fa-certificate text-primary text-2xl"></i>
              </div>
              <h3 className="text-xl font-bold text-navy mb-3">Certified Programs</h3>
              <p className="text-body">Internationally recognized certificates that boost your career prospects.</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-accent rounded-full flex items-center justify-center mx-auto mb-4">
                <i className="fas fa-handshake text-navy text-2xl"></i>
              </div>
              <h3 className="text-xl font-bold text-navy mb-3">Career Support</h3>
              <p className="text-body">Comprehensive career guidance and job placement assistance for our graduates.</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <i className="fas fa-users text-red-600 text-2xl"></i>
              </div>
              <h3 className="text-xl font-bold text-navy mb-3">Community</h3>
              <p className="text-body">Join a vibrant community of learners and professionals from diverse backgrounds.</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-surface rounded-full flex items-center justify-center mx-auto mb-4">
                <i className="fas fa-clock text-primary text-2xl"></i>
              </div>
              <h3 className="text-xl font-bold text-navy mb-3">Flexible Schedule</h3>
              <p className="text-body">Convenient class timings that fit your busy lifestyle and commitments.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
