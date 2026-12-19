import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import useEmblaCarousel from "embla-carousel-react";
import { useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";

const photos = [
  {
    src: "/images/fluency-lesson-landscape.webp",
    caption: "Fluency lesson",
    detail: "An instructor teaching native-speaker listening and fluency at the whiteboard.",
    width: 1440,
    height: 960,
  },
  {
    src: "/images/outdoor-class-landscape.webp",
    caption: "Outdoor study session",
    detail: "Students reading and studying together in the shaded academy courtyard.",
    width: 1440,
    height: 960,
  },
  {
    src: "/images/youth-speaking-circle.webp",
    caption: "Youth speaking circle",
    detail: "Young learners practicing spoken English together outside the classroom.",
    width: 1440,
    height: 1080,
  },
  {
    src: "/images/class-podium-speaking.webp",
    caption: "Speaking from the front of class",
    detail: "Instructors leading a full classroom session from the podium and whiteboard.",
    width: 1440,
    height: 1080,
  },
  {
    src: "/images/full-class-lesson.webp",
    caption: "A full English class",
    detail: "A packed classroom listening as an instructor teaches from the whiteboard.",
    width: 1440,
    height: 1080,
  },
  {
    src: "/images/side-lesson.webp",
    caption: "Lesson beside the class",
    detail: "An instructor explaining a point while students follow with their books.",
    width: 1440,
    height: 1080,
  },
  {
    src: "/images/grammar-practice.webp",
    caption: "Grammar practice",
    detail: "An instructor and a student working through verb forms at the whiteboard.",
    width: 1440,
    height: 1080,
  },
  {
    src: "/images/hero-speaking-landscape.webp",
    caption: "Classroom speaking practice",
    detail: "Students practice speaking directly with a microphone in front of peers.",
    width: 1440,
    height: 960,
  },
  {
    src: "/images/classroom-lesson-landscape.webp",
    caption: "English classes at Al-Nasr",
    detail: "Instructor-led lessons in Chakdara focused on clear spoken expression.",
    width: 1440,
    height: 960,
  },
  {
    src: "/images/kids-speaking-landscape.webp",
    caption: "Students learning together",
    detail: "Small-group speaking exercises for youth and children.",
    width: 1200,
    height: 900,
  },
  {
    src: "/images/courtyard-landscape.webp",
    caption: "Academy activities with students",
    detail: "Courtyard group discussions building everyday speaking fluency.",
    width: 1440,
    height: 960,
  },
  {
    src: "/images/campus-immersion-landscape.webp",
    caption: "Campus dialogue groups",
    detail: "Students gathered in small groups across the open courtyard.",
    width: 1440,
    height: 960,
  },
  {
    src: "/images/instructor-mentoring.webp",
    caption: "Instructor-led coaching",
    detail: "An instructor explaining a lesson beside the whiteboard.",
    width: 1200,
    height: 900,
  },
  {
    src: "/images/whiteboard-session.webp",
    caption: "Speaking at the whiteboard",
    detail: "An instructor using a microphone during a classroom lesson.",
    width: 1200,
    height: 900,
  },
  {
    src: "/images/reading-coaching.webp",
    caption: "Guided classroom practice",
    detail: "An instructor with an open book leading a seated class.",
    width: 1200,
    height: 900,
  },
  {
    src: "/images/online-studio-lesson.webp",
    caption: "Online lesson studio",
    detail: "An instructor recording a spoken English lesson at a microphone.",
    width: 1440,
    height: 1080,
  },
  {
    src: "/images/online-live-class.webp",
    caption: "Live online class setup",
    detail: "An instructor recording a live online lesson with a microphone and two phones.",
    width: 1440,
    height: 1080,
  },
  {
    src: "/images/admissions-milestone.webp",
    caption: "150+ admissions",
    detail: "A celebration cake marking more than 150 admissions at Al-Nasr.",
    width: 1440,
    height: 1080,
  },
  {
    src: "/images/online-lesson-recording.webp",
    caption: "Recording an English lesson",
    detail: "An instructor with a phone, microphone and studio light beside the whiteboard.",
    width: 1200,
    height: 900,
  },
  {
    src: "/images/academy-leadership.webp",
    caption: "Academy photo collection",
    detail: "Two men standing outdoors beneath trees.",
    width: 1200,
    height: 900,
  },
];

export default function AcademyGallery() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [previewOpen, setPreviewOpen] = useState(false);
  const galleryRef = useRef(null);
  const previewRef = useRef(null);
  const reducedMotion = useReducedMotion();
  const [sliderRef, slider] = useEmblaCarousel({
    loop: true,
    duration: reducedMotion ? 0 : 25,
  });

  useEffect(() => {
    if (!slider) return;
    const syncSelection = () => setActiveIndex(slider.selectedScrollSnap());
    syncSelection();
    slider.on("select", syncSelection).on("reInit", syncSelection);
    return () => {
      slider.off("select", syncSelection).off("reInit", syncSelection);
    };
  }, [slider]);

  useEffect(() => {
    if (!previewOpen) return;
    const dialog = previewRef.current;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    dialog.showModal();
    return () => {
      dialog.close();
      document.body.style.overflow = previousOverflow;
      galleryRef.current?.focus({ preventScroll: true });
    };
  }, [previewOpen]);

  const current = photos[activeIndex];
  const onArrowKey = (event) => {
    if (!slider || !["ArrowLeft", "ArrowRight"].includes(event.key)) return;
    event.preventDefault();
    if (!previewOpen) event.currentTarget.focus({ preventScroll: true });
    const jump = previewOpen || Boolean(reducedMotion);
    if (event.key === "ArrowLeft") slider.scrollPrev(jump);
    else slider.scrollNext(jump);
  };

  return (
    <>
      <section
        ref={galleryRef}
        role="region"
        aria-roledescription="carousel"
        aria-label="Academy photo slideshow"
        tabIndex={0}
        onKeyDown={onArrowKey}
        className="mt-10 scroll-mt-24 overflow-hidden rounded-3xl border border-card-border bg-white shadow-card"
      >
        <div className="grid lg:grid-cols-[minmax(0,1.45fr)_20rem] xl:grid-cols-[minmax(0,1.45fr)_22rem]">
          <div ref={sliderRef} className="overflow-hidden bg-navy" style={{ touchAction: "pan-y pinch-zoom" }}>
            <div className="flex">
              {photos.map((photo, index) => (
                <div
                  key={photo.src}
                  role="group"
                  aria-roledescription="slide"
                  aria-label={`${index + 1} of ${photos.length}`}
                  aria-hidden={index !== activeIndex}
                  className="min-w-0 flex-[0_0_100%]"
                >
                  <button
                    type="button"
                    tabIndex={index === activeIndex ? 0 : -1}
                    onClick={() => setPreviewOpen(true)}
                    aria-label={`Open full view: ${photo.caption}`}
                    className="group relative block aspect-[4/3] w-full overflow-hidden"
                  >
                    <Image
                      src={photo.src}
                      alt={photo.detail}
                      fill
                      sizes="(min-width: 1280px) 860px, 100vw"
                      loading={index === 0 ? "eager" : "lazy"}
                      draggable={false}
                      className="object-cover transition-transform duration-500 ease-editorial group-hover:scale-[1.02]"
                    />
                    <span className="absolute bottom-4 right-4 inline-flex h-11 w-11 items-center justify-center rounded-full bg-navy/85 text-white shadow-md transition-colors group-hover:bg-primary">
                      <Expand aria-hidden="true" className="h-5 w-5" />
                    </span>
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col justify-between gap-6 border-t border-card-border p-5 sm:p-6 lg:border-l lg:border-t-0">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-primary">Academy gallery</p>
              <p role="status" aria-live="polite" aria-atomic="true" className="mt-3 text-sm font-semibold tabular-nums text-navy/70">
                <span className="sr-only">Photo </span>
                {activeIndex + 1} / {photos.length}
              </p>
              <h2 className="mt-2 font-heading text-2xl font-bold leading-tight text-navy">{current.caption}</h2>
              <p className="mt-3 text-sm leading-relaxed text-body">{current.detail}</p>
            </div>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                disabled={!slider}
                onClick={() => slider?.scrollPrev(Boolean(reducedMotion))}
                aria-label="Previous photo"
                className="btn-secondary min-h-[44px] px-4 disabled:opacity-40"
              >
                <ChevronLeft aria-hidden="true" className="h-4 w-4" />
                <span>Previous</span>
              </button>
              <button
                type="button"
                disabled={!slider}
                onClick={() => slider?.scrollNext(Boolean(reducedMotion))}
                aria-label="Next photo"
                className="btn-secondary min-h-[44px] px-4 disabled:opacity-40"
              >
                <span>Next</span>
                <ChevronRight aria-hidden="true" className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        <div
          role="group"
          aria-label="Choose a gallery photo"
          className="grid grid-cols-4 gap-2 border-t border-card-border bg-linen/50 p-3 sm:grid-cols-5 md:grid-cols-6 lg:grid-cols-10"
        >
          {photos.map((photo, index) => (
            <button
              key={photo.src}
              type="button"
              disabled={!slider}
              onClick={() => slider?.scrollTo(index, Boolean(reducedMotion))}
              aria-label={`Show photo ${index + 1}: ${photo.caption}`}
              aria-pressed={index === activeIndex}
              className={`relative aspect-[4/3] overflow-hidden rounded-lg transition ${index === activeIndex ? "ring-2 ring-primary ring-offset-2 ring-offset-white" : "opacity-70 hover:opacity-100"}`}
            >
              <Image src={photo.src} alt="" fill sizes="120px" className="object-cover" />
            </button>
          ))}
        </div>
      </section>

      <dialog
        ref={previewRef}
        aria-label={current.caption}
        onCancel={() => setPreviewOpen(false)}
        onKeyDown={onArrowKey}
        onClick={(event) => {
          if (event.target === event.currentTarget) setPreviewOpen(false);
        }}
        className="m-auto max-h-[calc(100dvh-1.5rem)] w-[min(72rem,calc(100%-1.5rem))] overflow-y-auto rounded-2xl border border-white/15 bg-navy p-0 text-white shadow-editorial backdrop:bg-navy-deep/90 backdrop:backdrop-blur-sm"
      >
        {previewOpen && (
          <div>
            <div className="flex items-center justify-between border-b border-white/10 px-5 py-3.5">
              <div>
                <p className="font-heading text-base font-bold text-white">{current.caption}</p>
                <p className="text-xs text-white/70">{current.detail}</p>
              </div>
              <button
                type="button"
                onClick={() => setPreviewOpen(false)}
                aria-label="Close photo preview"
                className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-full border border-white/20 text-white hover:bg-white hover:text-navy"
              >
                <X aria-hidden="true" className="h-5 w-5" />
              </button>
            </div>

            <div className="relative bg-navy-deep">
              <Image
                src={current.src}
                alt={current.detail}
                width={current.width}
                height={current.height}
                className="mx-auto h-auto max-h-[78dvh] w-full object-contain"
              />
            </div>

            <div className="flex items-center justify-between border-t border-white/10 px-5 py-3">
              <button
                type="button"
                onClick={() => slider?.scrollPrev(true)}
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-white/20 px-4 text-sm font-semibold text-white hover:bg-white hover:text-navy"
              >
                <ChevronLeft aria-hidden="true" className="h-4 w-4" />
                <span>Previous</span>
              </button>
              <span role="status" aria-live="polite" className="text-xs tabular-nums text-white/70">
                {activeIndex + 1} / {photos.length}
              </span>
              <button
                type="button"
                onClick={() => slider?.scrollNext(true)}
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-white/20 px-4 text-sm font-semibold text-white hover:bg-white hover:text-navy"
              >
                <span>Next</span>
                <ChevronRight aria-hidden="true" className="h-4 w-4" />
              </button>
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
