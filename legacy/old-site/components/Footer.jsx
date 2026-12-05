import Link from "next/link";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-section">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {/* Academy Info */}
          <div className="lg:col-span-1">
            <div className="font-bold text-xl mb-6 flex items-center gap-3 font-heading">
              <div className="w-32 h-32 flex items-center justify-center bg-transparent">
                <img
                  src="/logo.jpeg"
                  alt="Global English Language & Computer Academy Bannu Logo"
                  className="object-contain w-full h-full"
                />
              </div>
            </div>

            <p className="text-white/80 mb-4 italic text-sm leading-relaxed">"Empowering Minds, Shaping Futures"</p>
            <p className="text-white/80 mb-4 italic text-sm leading-relaxed">"Building Skills, Bridging Futures, Mastering Success."</p>
            <p className="text-white/80 mb-8 text-sm leading-relaxed">We provide affordable, high-quality education using innovative methods and internationally recognized programs.</p>

            {/* Social Icons */}
            <div className="flex gap-3">
              <a
                href="https://www.facebook.com/share/1GrcYL8V7q/"
                className="w-12 h-12 bg-primary hover:bg-navy hover:text-accent rounded-full flex items-center justify-center text-white hover:scale-110 transition-all duration-300 ease-in-out shadow-lg hover:shadow-xl"
                aria-label="Facebook"
              >
                <i className="fab fa-facebook text-lg"></i>
              </a>
              <a
                href="https://linkedin.com"
                className="w-12 h-12 bg-primary hover:bg-navy hover:text-accent rounded-full flex items-center justify-center text-white hover:scale-110 transition-all duration-300 ease-in-out shadow-lg hover:shadow-xl"
                aria-label="LinkedIn"
              >
                <i className="fab fa-linkedin text-lg"></i>
              </a>
              <a
                href="https://twitter.com"
                className="w-12 h-12 bg-primary hover:bg-navy hover:text-accent rounded-full flex items-center justify-center text-white hover:scale-110 transition-all duration-300 ease-in-out shadow-lg hover:shadow-xl"
                aria-label="Twitter"
              >
                <i className="fab fa-twitter text-lg"></i>
              </a>

              <a
                href="https://instagram.com"
                className="w-12 h-12 bg-primary hover:bg-navy hover:text-accent rounded-full flex items-center justify-center text-white hover:scale-110 transition-all duration-300 ease-in-out shadow-lg hover:shadow-xl"
                aria-label="Instagram"
              >
                <i className="fab fa-instagram text-lg"></i>
              </a>
              <a
                href="https://youtube.com/@globalacademy-z9v?si=nfneL89HGEaboH2_"
                className="w-12 h-12 bg-primary hover:bg-navy hover:text-accent rounded-full flex items-center justify-center text-white hover:scale-110 transition-all duration-300 ease-in-out shadow-lg hover:shadow-xl"
                aria-label="YouTube Channel"
              >
                <i className="fab fa-youtube text-lg"></i>
              </a>
            </div>
          </div>

          {/* Explore Section */}
          <div>
            <div className="font-bold text-lg mb-6 font-heading">
              <span className="text-white">Explore</span>
            </div>
            <ul className="space-y-4">
              <li>
                <Link
                  className="text-white/80 hover:text-accent transition-all duration-300 ease-in-out flex items-center gap-2 group"
                  href="/courses"
                >
                  <i className="fas fa-chevron-right text-xs group-hover:translate-x-1 transition-transform duration-300"></i>
                  Courses
                </Link>
              </li>
              <li>
                <Link
                  className="text-white/80 hover:text-accent transition-all duration-300 ease-in-out flex items-center gap-2 group"
                  href="/teachers"
                >
                  <i className="fas fa-chevron-right text-xs group-hover:translate-x-1 transition-transform duration-300"></i>
                  Teachers
                </Link>
              </li>
              <li>
                <Link
                  className="text-white/80 hover:text-accent transition-all duration-300 ease-in-out flex items-center gap-2 group"
                  href="/about"
                >
                  <i className="fas fa-chevron-right text-xs group-hover:translate-x-1 transition-transform duration-300"></i>
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  className="text-white/80 hover:text-accent transition-all duration-300 ease-in-out flex items-center gap-2 group"
                  href="/contact"
                >
                  <i className="fas fa-chevron-right text-xs group-hover:translate-x-1 transition-transform duration-300"></i>
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <div className="font-bold text-lg mb-6 font-heading">
              <span className="text-white">Contact Info</span>
            </div>
            <div className="space-y-4 text-sm">
              <div className="flex items-start gap-3 group">
                <i className="fas fa-map-marker-alt mt-1 text-white text-lg group-hover:text-accent/80 transition-colors duration-300"></i>
                <span className="text-white/80 leading-relaxed">Miryan Tower Opposite Degree One College Bannu City</span>
              </div>
              <div className="flex items-start gap-3 group">
                <i className="fas fa-phone mt-1 text-white text-lg group-hover:text-accent/80 transition-colors duration-300"></i>
                <div className="flex flex-col gap-1">
                  <a href="tel:+923305366199" className="text-white/80 hover:text-accent transition-colors duration-300">
                    0330 5366199
                  </a>
                  <a href="tel:+923361935552" className="text-white/80 hover:text-accent transition-colors duration-300">
                    0336 1935552
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-3 group">
                <i className="fas fa-envelope mt-1 text-white text-lg group-hover:text-accent/80 transition-colors duration-300"></i>
                <div className="min-w-0 flex flex-col gap-1">
                  <a href="mailto:shermanullah318@gmail.com" className="break-words text-white/80 hover:text-accent transition-colors duration-300">
                    shermanullah318@gmail.com
                  </a>
                  <a href="mailto:hamadtuition@gmail.com" className="break-words text-white/80 hover:text-accent transition-colors duration-300">
                    hamadtuition@gmail.com
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Location Section */}
          <div>
            <div className="font-bold text-lg mb-6 font-heading">
              <span className="text-white">Find Us on the Map</span>
            </div>
            <div className="h-40 bg-navy rounded-xl overflow-hidden shadow-lg">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3346.7855315462766!2d70.6053233!3d32.9830597!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38d807d8dcca1c65%3A0xb51d34559ffdd634!2sGlobal%20Academy%20Bannu!5e0!3m2!1sen!2s!4v1767681709140!5m2!1sen!2s"

                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen title="Global Academy Bannu location map"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="rounded-xl"
              ></iframe>
            </div>
          </div>
        </div>
      </div>
      {/* Footer Bottom Bar */}
      <div className="border-t border-white/10 bg-navyer">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="text-sm text-white/80">
              © {new Date().getFullYear()} Global English Language & Computer Academy Bannu. All rights reserved.
            </div>
            <div className="flex flex-col md:flex-row items-center gap-4">
              <div className="text-sm text-white/80">
                Developed & Design by {' '}
                <a
                  href="https://aura-sync-agency-56.vercel.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white hover:text-accent transition-colors duration-300 font-medium"
                >
                  Noor ul Amin
                </a>
              </div>
              <div className="flex gap-6 text-sm">
                <Link
                  href="/privacy"
                  className="text-white/80 hover:text-accent transition-colors duration-300 ease-in-out"
                >
                  Privacy Policy
                </Link>
                <Link
                  href="/terms"
                  className="text-white/80 hover:text-accent transition-colors duration-300 ease-in-out"
                >
                  Terms of Service
                </Link>
                <Link
                  href="/contact"
                  className="text-white/80 hover:text-accent transition-colors duration-300 ease-in-out"
                >
                  Contact Us
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
