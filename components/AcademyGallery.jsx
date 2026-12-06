import { useEffect, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";

const photos = [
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
  const [activeIdx, setActiveIdx] = useState(null);

  useEffect(() => {
    if (activeIdx === null) return undefined;
    const onKeyDown = (event) => {
      if (event.key === "Escape") setActiveIdx(null);
      if (event.key === "ArrowRight") setActiveIdx((prev) => (prev + 1) % photos.length);
      if (event.key === "ArrowLeft")
        setActiveIdx((prev) => (prev - 1 + photos.length) % photos.length);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeIdx]);

  const current = activeIdx !== null ? photos[activeIdx] : null;

  return (
    <>
      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {photos.map((photo, index) => (
          <figure key={photo.src} className="theme-card card-hover group flex flex-col overflow-hidden">
            <button
              type="button"
              onClick={() => setActiveIdx(index)}
              aria-label={`Open full view: ${photo.caption}`}
              className="relative block overflow-hidden bg-linen text-left"
            >
              <Image
                src={photo.src}
                alt={photo.detail}
                width={photo.width}
                height={photo.height}
                sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                className="aspect-[4/3] w-full object-cover transition-transform duration-500 ease-editorial group-hover:scale-[1.03]"
              />
              <span className="absolute bottom-3 right-3 inline-flex h-9 w-9 items-center justify-center rounded-full bg-navy/85 text-white opacity-90 shadow-sm transition-opacity group-hover:opacity-100">
                <Expand aria-hidden="true" className="h-4 w-4" />
              </span>
            </button>
          </figure>
        ))}
      </div>

      {current && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={current.caption}
          className="fixed inset-0 z-50 flex items-center justify-center bg-navy-deep/90 p-4 backdrop-blur-sm"
          onClick={() => setActiveIdx(null)}
        >
          <div
            className="relative w-full max-w-2xl overflow-hidden rounded-2xl border border-white/15 bg-navy text-white shadow-editorial"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-white/10 px-5 py-3.5">
              <div>
                <p className="font-heading text-base font-bold text-white">{current.caption}</p>
                <p className="text-xs text-white/70">{current.detail}</p>
              </div>
              <button
                type="button"
                onClick={() => setActiveIdx(null)}
                aria-label="Close photo preview"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20 text-white hover:bg-white hover:text-navy"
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
                className="mx-auto max-h-[70vh] w-auto object-contain"
              />
            </div>

            <div className="flex items-center justify-between border-t border-white/10 px-5 py-3">
              <button
                type="button"
                onClick={() => setActiveIdx((activeIdx - 1 + photos.length) % photos.length)}
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-white/20 px-4 text-sm font-semibold text-white hover:bg-white hover:text-navy"
              >
                <ChevronLeft aria-hidden="true" className="h-4 w-4" />
                <span>Previous</span>
              </button>
              <span className="font-mono text-xs text-white/70">
                {activeIdx + 1} / {photos.length}
              </span>
              <button
                type="button"
                onClick={() => setActiveIdx((activeIdx + 1) % photos.length)}
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-white/20 px-4 text-sm font-semibold text-white hover:bg-white hover:text-navy"
              >
                <span>Next</span>
                <ChevronRight aria-hidden="true" className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
