import SectionTitle from "../components/SectionTitle";
import Head from "next/head";
import { motion } from "framer-motion";
import { useState } from "react";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    subject: "",
    message: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    setTimeout(() => {
      alert("Thank you for your message! We'll get back to you soon.");
      setFormData({
        firstName: "",
        lastName: "",
        email: "",
        phone: "",
        subject: "",
        message: ""
      });
      setIsSubmitting(false);
    }, 1500);
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="min-h-screen bg-surface">
      <div className="mx-auto max-w-6xl px-4 py-section">
        <Head>
          <title>Contact | Global English Language & Computer Academy Bannu</title>
        </Head>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-8 sm:mb-16"
        >
          <SectionTitle as="h1" title="Get in Touch" description="Have questions about our courses or need guidance? We'd love to hear from you. Send us a message and we'll respond as soon as possible." className="mb-0" />
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="theme-card p-6 sm:p-8"
          >
            <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
              <i className="fas fa-envelope text-primary"></i>
              Send us a Message
            </h2>

            <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6">
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2 text-body">
                    <i className="fas fa-user mr-2 text-primary"></i>
                    First Name *
                  </label>
                  <input
                    type="text"
                    name="firstName"
                    required
                    value={formData.firstName}
                    onChange={handleChange}
                    className="w-full rounded-lg border border-border px-3 sm:px-4 py-2.5 sm:py-3 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all duration-200 text-sm sm:text-base"
                    placeholder="Your first name"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2 text-body">
                    <i className="fas fa-user mr-2 text-primary"></i>
                    Last Name *
                  </label>
                  <input
                    type="text"
                    name="lastName"
                    required
                    value={formData.lastName}
                    onChange={handleChange}
                    className="w-full rounded-lg border border-border px-3 sm:px-4 py-2.5 sm:py-3 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all duration-200 text-sm sm:text-base"
                    placeholder="Your last name"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2 text-body">
                  <i className="fas fa-envelope mr-2 text-primary"></i>
                  Email Address *
                </label>
                <input
                  type="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full rounded-lg border border-border px-3 sm:px-4 py-2.5 sm:py-3 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all duration-200 text-sm sm:text-base"
                  placeholder="you@example.com"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2 text-body">
                  <i className="fas fa-phone mr-2 text-primary"></i>
                  Phone Number
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full rounded-lg border border-border px-3 sm:px-4 py-2.5 sm:py-3 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all duration-200 text-sm sm:text-base"
                  placeholder="+92 300 1234567"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2 text-body">
                  <i className="fas fa-tag mr-2 text-primary"></i>
                  Subject *
                </label>
                <select
                  name="subject"
                  required
                  value={formData.subject}
                  onChange={handleChange}
                  className="w-full rounded-lg border border-border px-3 sm:px-4 py-2.5 sm:py-3 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all duration-200 bg-white text-sm sm:text-base"
                >
                  <option value="">Select a subject</option>
                  <option value="course">Course Information</option>
                  <option value="enrollment">Enrollment Questions</option>
                  <option value="support">Technical Support</option>
                  <option value="partnership">Partnership</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2 text-body">
                  <i className="fas fa-comment mr-2 text-primary"></i>
                  Message *
                </label>
                <textarea
                  name="message"
                  required
                  value={formData.message}
                  onChange={handleChange}
                  rows={5}
                  className="w-full rounded-lg border border-border px-3 sm:px-4 py-2.5 sm:py-3 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all duration-200 resize-none text-sm sm:text-base"
                  placeholder="Tell us how we can help you..."
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className={`w-full px-6 py-3 rounded-full font-semibold transition-all duration-300 shadow-lg hover:shadow-xl flex items-center justify-center gap-2 ${isSubmitting
                    ? "bg-body cursor-not-allowed"
                    : "bg-primary hover:bg-navy"
                  } text-white`}
              >
                {isSubmitting ? (
                  <>
                    <i className="fas fa-spinner fa-spin"></i>
                    Sending...
                  </>
                ) : (
                  <>
                    <i className="fas fa-paper-plane"></i>
                    Send Message
                  </>
                )}
              </button>
            </form>
          </motion.div>

          {/* Contact Information */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="space-y-8"
          >
            <div className="theme-card p-6 sm:p-8">
              <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                <i className="fas fa-map-marker-alt text-primary"></i>
                Visit Us
              </h2>

              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 bg-surface rounded-full flex items-center justify-center flex-shrink-0">
                    <i className="fas fa-map-marker-alt text-primary"></i>
                  </div>
                  <div>
                    <h3 className="font-semibold text-navy">Address</h3>
                    <p className="text-body">Miryan Tower<br />Opposite Degree One College Bannu City</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 bg-surface rounded-full flex items-center justify-center flex-shrink-0">
                    <i className="fas fa-envelope text-primary"></i>
                  </div>
                  <div>
                    <h3 className="font-semibold text-navy">Email</h3>
                    <p className="text-body">info@proacademy.com</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 bg-surface rounded-full flex items-center justify-center flex-shrink-0">
                    <i className="fas fa-clock text-primary"></i>
                  </div>
                  <div>
                    <h3 className="font-semibold text-navy">Business Hours</h3>
                    <p className="text-body">Monday - Friday: 9:00 AM - 6:00 PM<br />Saturday: 10:00 AM - 4:00 PM</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="theme-card p-6 sm:p-8">
              <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                <i className="fas fa-share-alt text-primary"></i>
                Follow Us
              </h2>

              <div className="grid grid-cols-2 gap-4">
                <a href="https://facebook.com" className="flex items-center gap-3 p-3 rounded-lg bg-surface hover:bg-surface transition-colors">
                  <i className="fab fa-facebook text-primary text-xl"></i>
                  <span className="font-medium">Facebook</span>
                </a>
                <a href="https://linkedin.com" className="flex items-center gap-3 p-3 rounded-lg bg-surface hover:bg-surface transition-colors">
                  <i className="fab fa-linkedin text-primary text-xl"></i>
                  <span className="font-medium">LinkedIn</span>
                </a>
                <a href="https://twitter.com" className="flex items-center gap-3 p-3 rounded-lg bg-surface hover:bg-surface transition-colors">
                  <i className="fab fa-twitter text-primary text-xl"></i>
                  <span className="font-medium">Twitter</span>
                </a>
                <a href="https://instagram.com" className="flex items-center gap-3 p-3 rounded-lg bg-surface hover:bg-surface transition-colors">
                  <i className="fab fa-instagram text-primary text-xl"></i>
                  <span className="font-medium">Instagram</span>
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

