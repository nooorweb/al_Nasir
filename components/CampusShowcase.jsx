import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const chapters = [
  {
    id: "speaking",
    title: "Live Speaking Practice",
    summary:
      "Students take the microphone in front of peers to build stage confidence and eliminate hesitation.",
    src: "/images/whiteboard-session.webp",
    alt: "Instructor speaking into a microphone beside the classroom whiteboard",
    width: 1200,
    height: 900,
  },
  {
    id: "classroom",
    title: "Structured Classroom Coaching",
    summary:
      "Guided daily instruction in Chakdara focused on clear spoken structure, vocabulary, and everyday expression.",
    src: "/images/class-podium-speaking.webp",
    alt: "Two instructors leading a speaking session from the front of a full Al-Nasr classroom",
    width: 1440,
    height: 1080,
  },
  {
    id: "kids",
    title: "Youth & Kids Speaking Circles",
    summary:
      "Dedicated small-group speaking sessions for children in our four-phase one-year English program.",
    src: "/images/youth-speaking-circle.webp",
    alt: "Young learners practicing spoken English together in an outdoor speaking circle",
    width: 1440,
    height: 1080,
  },
  {
    id: "courtyard",
    title: "Campus Immersion Activities",
    summary:
      "Peer-to-peer dialogue circles across the Chakdara campus where English is practiced outside textbooks.",
    src: "/images/courtyard-landscape.webp",
    alt: "Students gathered in speaking circles across the Al-Nasr courtyard",
    width: 1440,
    height: 960,
  },
];

export default function CampusShowcase() {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = chapters[activeIndex];

  return (
    <section
      className="bg-navy-architectural py-section text-white"
      aria-labelledby="campus-showcase-heading"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 border-b border-white/15 pb-8 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <h2
              id="campus-showcase-heading"
              className="font-heading text-3xl font-bold leading-tight text-white sm:text-4xl"
            >
              Inside the Chakdara Campus
            </h2>
            <p className="mt-3 text-base leading-relaxed text-white/80">
              Real classrooms, microphone speaking practice, and courtyard dialogue groups where
              confidence grows daily.
            </p>
          </div>
          <Link
            href="/gallery"
            className="inline-flex min-h-[44px] items-center gap-2 self-start rounded-full border border-white/25 bg-white/5 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:border-accent hover:bg-accent hover:text-navy md:self-auto"
          >
            <span>Open full gallery</span>
            <ArrowRight aria-hidden="true" className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-10 grid items-center gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:gap-12">
          {/* Interactive chapter selector */}
          <div className="space-y-3" role="tablist" aria-label="Campus scenes">
            {chapters.map((chapter, idx) => {
              const selected = idx === activeIndex;
              return (
                <button
                  key={chapter.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveIndex(idx)}
                  className={`group flex min-h-[68px] w-full flex-col rounded-xl border p-4 text-left transition-all duration-200 sm:p-5 ${
                    selected
                      ? "border-accent bg-white/[0.09] shadow-sm"
                      : "border-white/10 bg-white/[0.02] hover:border-white/25 hover:bg-white/[0.05]"
                  }`}
                >
                  <div className="flex w-full items-center justify-between gap-3">
                    <span
                      className={`font-heading text-lg font-bold ${
                        selected ? "text-accent" : "text-white"
                      }`}
                    >
                      {chapter.title}
                    </span>
                    <span
                      className={`font-mono text-xs font-semibold ${
                        selected ? "text-accent" : "text-white/50"
                      }`}
                    >
                      0{idx + 1}
                    </span>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-white/75">{chapter.summary}</p>
                </button>
              );
            })}
          </div>

          {/* Active Photograph Frame */}
          <div className="relative overflow-hidden rounded-2xl border border-white/15 bg-navy shadow-editorial">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0.75, scale: 1.02 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0.75 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              >
                <Image
                  src={current.src}
                  alt={current.alt}
                  width={current.width}
                  height={current.height}
                  sizes="(min-width: 1024px) 48vw, 100vw"
                  className="aspect-[4/3] w-full object-cover"
                />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
