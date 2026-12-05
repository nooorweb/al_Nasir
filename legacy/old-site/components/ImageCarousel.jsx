"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import Button from "./Button";
import Link from "next/link";

export default function ImageCarousel({
  slides = [],
  height = "h-[70vh] lg:h-[85vh]",
  showBadge = false,
  showProgressBar = true,
  autoPlay = true
}) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const reducedMotion = useReducedMotion();

  const goToSlide = (index) => setCurrentSlide(index);
  const goToPrevious = () =>
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  const goToNext = () =>
    setCurrentSlide((prev) => (prev + 1) % slides.length);

  return (
    <div className={`relative w-full min-h-[620px] ${height} overflow-hidden bg-hero-gradient`}>
      {/* Slides stack */}
      <div className="relative w-full h-full">
        {slides.map((slide, index) => (
          <motion.div
            key={slide.id}
            className={`absolute inset-0 ${index === currentSlide ? "z-10" : "pointer-events-none"}`}
            aria-hidden={index !== currentSlide}
            initial={{ opacity: 0 }}
            animate={{ opacity: index === currentSlide ? 1 : 0 }}
            transition={{ duration: 1 }}
          >
            {/* Image */}
            {slide.image && (
              <Image
                src={slide.image}
                alt={slide.title}
                fill
                className="object-cover object-center"
                priority={index === 0}
              />
            )}
            {/* Overlay */}
            <div className="absolute inset-0 bg-gradient-to-r from-navy/90 via-navy/60 to-navy/30"></div>
            <div className="absolute inset-0 bg-gradient-to-t from-navy/80 via-transparent to-transparent"></div>

            {/* Content */}
            {index === currentSlide && (
              <div className="absolute inset-0 flex items-center">
                <div className="max-w-7xl mx-auto px-6 lg:px-8 w-full pt-8 pb-32 sm:pb-28">
                  <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                    className="space-y-6 max-w-2xl"
                  >
                    {/* Badge */}
                    {showBadge && slide.badge && (
                      <span className={`inline-flex items-center px-4 py-1.5 rounded-full text-white text-xs sm:text-sm font-semibold shadow-lg ${slide.badgeColor || 'bg-gradient-to-r from-primary-light to-primary'}`}>
                        <i className="fas fa-star mr-1.5 text-xs"></i>
                        {slide.badge}
                      </span>
                    )}

                    {/* Title */}
                    <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight">
                      {slide.title}
                      <span className="block text-accent text-lg sm:text-xl lg:text-2xl">
                        {slide.subtitle}
                      </span>
                    </h1>

                    {/* Description */}
                    <p className="text-white/90 text-sm sm:text-base lg:text-lg leading-relaxed max-w-lg">
                      {slide.description}
                    </p>

                    {/* Buttons */}
                    <div className="flex flex-col sm:flex-row gap-3">
                      {slide.cta && slide.ctaLink && (
                        <Button
                          href={slide.ctaLink}
                          variant="primary"
                          size="md"
                          icon="fas fa-arrow-right"
                        >
                          {slide.cta}
                        </Button>
                      )}
                      <Link
                        href="/contact"
                        className="inline-flex items-center justify-center gap-2 px-6 py-3 border-2 border-white text-white font-medium rounded-full hover:bg-white hover:text-navy transition-all duration-300"
                      >
                        <i className="fas fa-play text-sm"></i> Contact Us
                      </Link>
                    </div>
                  </motion.div>
                </div>
              </div>
            )}
          </motion.div>
        ))}
      </div>


      <div className="absolute bottom-24 left-6 right-6 z-20 sm:left-auto">
        <Link
          href="/register"
          className="inline-flex max-w-full items-center gap-2 bg-primary text-white text-xs sm:text-sm font-medium px-4 py-2 rounded-full transition-colors duration-300 hover:bg-navy border border-white/20 shadow-sm"
        >
          <i className="fas fa-certificate text-navy"></i>
          <span className="text-xs lg:text-base">Registered from Skill Development Council Peshawar</span>
        </Link>
      </div>

      {/* Navigation Arrows */}
      <div className="absolute bottom-6 right-6 flex gap-3 z-20">
        <button
          onClick={goToPrevious}
          className="bg-white/10 backdrop-blur-sm hover:bg-white/20 text-white p-4 rounded-full transition-all duration-300 hover:scale-110 border border-white/20 hover:border-white/40 shadow-lg hover:shadow-xl"
          aria-label="Previous slide"
        >
          <i className="fas fa-chevron-left text-lg"></i>
        </button>
        <button
          onClick={goToNext}
          className="bg-white/10 backdrop-blur-sm hover:bg-white/20 text-white p-4 rounded-full transition-all duration-300 hover:scale-110 border border-white/20 hover:border-white/40 shadow-lg hover:shadow-xl"
          aria-label="Next slide"
        >
          <i className="fas fa-chevron-right text-lg"></i>
        </button>
      </div>

      {/* Dots */}
      <div className="absolute bottom-6 left-6 flex gap-3 z-20">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            aria-label={`Go to slide ${index + 1}`}
            aria-current={index === currentSlide ? "true" : undefined}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${index === currentSlide
              ? "bg-white scale-125"
              : "bg-white/40 hover:bg-white/60"
              }`}
          />
        ))}
      </div>

      {/* Progress Bar */}
      {showProgressBar && (
        <motion.div
          key={currentSlide}
          className="absolute bottom-0 left-0 z-20 h-1 bg-primary-light"
          initial={{ width: reducedMotion ? "100%" : "0%" }}
          animate={{ width: "100%" }}
          transition={{ duration: reducedMotion ? 0 : 5, ease: "linear" }}
          onAnimationComplete={autoPlay && !reducedMotion ? goToNext : undefined}
        />
      )}
    </div>
  );
}
