import { useState, useEffect, useCallback } from "react";
import { useRouter } from "next/router";
import EnrollmentForm from "./EnrollmentForm";

export default function AdmissionButton() {
  const [visible, setVisible] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const router = useRouter();

  const isContactPage = router.pathname === "/contact";

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 1400);
    return () => clearTimeout(timer);
  }, []);

  const openModal = useCallback(() => setModalOpen(true), []);
  const closeModal = useCallback(() => setModalOpen(false), []);

  if (isContactPage) return null;

  return (
    <>
      <div
        className={`fixed bottom-6 right-5 z-50 transition-all duration-700 ease-out ${
          visible ? "translate-y-0 opacity-100" : "translate-y-20 opacity-0"
        }`}
      >
        <span
          className="absolute inset-0 rounded-full bg-primary/35 animate-admission-ping"
          aria-hidden="true"
        />

        <button
          id="admission-open-btn"
          onClick={openModal}
          aria-label="Open Admission Enrollment Form"
          className="relative flex items-center gap-2.5 rounded-full bg-primary pl-4 pr-3 py-3 text-sm font-bold text-white shadow-card transition-all duration-300 hover:scale-105 hover:bg-navy active:scale-95"
        >
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white/20">
            <i className="fas fa-graduation-cap text-xs" aria-hidden="true" />
          </span>
          <span className="leading-none pr-0.5">Admission Open</span>
          <span className="rounded-md bg-accent px-1.5 py-0.5 text-[10px] font-bold uppercase leading-none tracking-wide text-navy animate-admission-badge-pulse">
            2026
          </span>
        </button>
      </div>

      <EnrollmentForm
        isOpen={modalOpen}
        onClose={closeModal}
        showSideImage={false}
        allowCourseSelection
        headerSubtitle="Admissions Open - Batch 2026"
      />
    </>
  );
}
