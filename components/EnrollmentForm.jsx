import { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { coursesAPI, enrollmentAPI, handleAPIError, prepareEnrollmentData } from "../utils/api";
import { getCoursesFromApiResponse, normalizeCourse } from "../utils/courseUtils";

const INPUT_CLASS_NAME =
  "h-[38px] w-full rounded-[8px] border-[0.5px] border-border bg-white px-3 text-sm text-navy outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/15 placeholder:text-body";
const TEXTAREA_CLASS_NAME =
  "min-h-[96px] w-full rounded-[8px] border-[0.5px] border-border bg-white px-3 py-2.5 text-sm text-navy outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/15 placeholder:text-body";
const LABEL_CLASS_NAME = "mb-1.5 block text-sm font-medium text-body";
const ERROR_CLASS_NAME = "mt-1 text-xs text-error-strong";

function formatDisplayPrice(price, currency) {
  if (!price || price === "Free") {
    return "Free";
  }

  const amount = Number(String(price).replace(/,/g, ""));

  if (!Number.isFinite(amount)) {
    return `${price} ${currency}`;
  }

  return `${amount.toLocaleString()} ${currency}`;
}

function FieldLabel({ children, required = false }) {
  return (
    <label className={LABEL_CLASS_NAME}>
      {children}
      {required && <span className="ml-1 text-error-strong">*</span>}
    </label>
  );
}

export default function EnrollmentForm({
  isOpen,
  onClose,
  courseTitle = "",
  coursePrice = "",
  courseCurrency = "PKR",
  courseId = null,
  showSideImage = true,
  allowCourseSelection = false,
  headerSubtitle = "",
}) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [errors, setErrors] = useState({});
  const [availableCourses, setAvailableCourses] = useState([]);
  const [isCoursesLoading, setIsCoursesLoading] = useState(false);
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    fatherName: "",
    email: "",
    phone: "",
    cnic: "",
    address: "",
    preferredSchedule: "",
    preferredStartDate: "",
    selectedCourseId: courseId ? String(courseId) : "",
    additionalRequirements: "no addition",
  });

  const selectedCourse = useMemo(() => {
    if (!allowCourseSelection) {
      return null;
    }

    return (
      availableCourses.find((course) => String(course.id) === String(formData.selectedCourseId)) || null
    );
  }, [allowCourseSelection, availableCourses, formData.selectedCourseId]);

  const resolvedCourseTitle = allowCourseSelection
    ? selectedCourse?.title || headerSubtitle || "Admissions Open - Batch 2026"
    : courseTitle || "Selected course";
  const resolvedCoursePrice = allowCourseSelection
    ? selectedCourse?.fee != null
      ? String(selectedCourse.fee)
      : ""
    : coursePrice;
  const resolvedCourseCurrency = allowCourseSelection
    ? selectedCourse?.currency || courseCurrency
    : courseCurrency;
  const displayPrice = useMemo(() => {
    if (allowCourseSelection && !selectedCourse) {
      return "Select course";
    }

    return formatDisplayPrice(resolvedCoursePrice, resolvedCourseCurrency);
  }, [allowCourseSelection, resolvedCourseCurrency, resolvedCoursePrice, selectedCourse]);

  useEffect(() => {
    if (!isOpen) {
      return undefined;
    }

    const previousOverflow = document.body.style.overflow;
    const previousFocus = document.activeElement;
    const dialog = document.getElementById("enrollment-dialog");
    document.body.style.overflow = "hidden";

    const focusableElements = () => Array.from(dialog.querySelectorAll(
      'button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), a[href]'
    )).filter((element) => element.getClientRects().length > 0);
    const focusFrame = requestAnimationFrame(() => focusableElements()[0]?.focus());
    const handleKeyDown = (event) => {
      if (event.key === "Escape") onClose();
      if (event.key !== "Tab") return;
      const elements = focusableElements();
      const first = elements[0];
      const last = elements[elements.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last?.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first?.focus();
      }
    };
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      cancelAnimationFrame(focusFrame);
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
      previousFocus?.focus();
    };
  }, [isOpen, onClose]);

  useEffect(() => {
    if (!allowCourseSelection || !isOpen) {
      return;
    }

    let isMounted = true;

    async function loadCourses() {
      try {
        setIsCoursesLoading(true);
        const data = await coursesAPI.getAll();
        const normalizedCourses = getCoursesFromApiResponse(data)
          .map(normalizeCourse)
          .filter(Boolean);

        if (isMounted) {
          setAvailableCourses(normalizedCourses);
        }
      } catch (error) {
        console.error("Failed to load courses for enrollment form:", error);
        if (isMounted) {
          setSubmitError("Unable to load course list right now. Please try again.");
        }
      } finally {
        if (isMounted) {
          setIsCoursesLoading(false);
        }
      }
    }

    loadCourses();

    return () => {
      isMounted = false;
    };
  }, [allowCourseSelection, isOpen]);

  useEffect(() => {
    if (!allowCourseSelection) {
      return;
    }

    setFormData((prev) => ({
      ...prev,
      selectedCourseId: courseId ? String(courseId) : prev.selectedCourseId,
    }));
  }, [allowCourseSelection, courseId]);

  const validateField = (field, value) => {
    switch (field) {
      case "firstName":
        return value.trim() ? "" : "First name is required.";
      case "lastName":
        return value.trim() ? "" : "Last name is required.";
      case "fatherName":
        return value.trim() ? "" : "Father's name is required.";
      case "phone":
        return value.trim() ? "" : "Phone number is required.";
      case "email":
        if (!value.trim()) return "Email address is required.";
        return /\S+@\S+\.\S+/.test(value) ? "" : "Enter a valid email address.";
      case "cnic":
        return value.length === 13 ? "" : "CNIC must be exactly 13 digits.";
      case "preferredSchedule":
        return value ? "" : "Preferred schedule is required.";
      case "selectedCourseId":
        if (!allowCourseSelection) return "";
        return value ? "" : "Please select a course.";
      default:
        return "";
    }
  };

  const validateForm = () => {
    const nextErrors = {
      firstName: validateField("firstName", formData.firstName),
      lastName: validateField("lastName", formData.lastName),
      fatherName: validateField("fatherName", formData.fatherName),
      phone: validateField("phone", formData.phone),
      email: validateField("email", formData.email),
      cnic: validateField("cnic", formData.cnic),
      preferredSchedule: validateField("preferredSchedule", formData.preferredSchedule),
      selectedCourseId: validateField("selectedCourseId", formData.selectedCourseId),
    };

    return Object.fromEntries(Object.entries(nextErrors).filter(([, message]) => message));
  };

  const handleInputChange = (field, value) => {
    let nextValue = value;

    if (field === "cnic") {
      nextValue = value.replace(/\D/g, "").slice(0, 13);
    }

    setFormData((prev) => ({
      ...prev,
      [field]: nextValue,
    }));

    setErrors((prev) => ({
      ...prev,
      [field]: validateField(field, nextValue),
    }));
  };

  const resetForm = () => {
    setFormData({
      firstName: "",
      lastName: "",
      fatherName: "",
      email: "",
      phone: "",
      cnic: "",
      address: "",
      preferredSchedule: "",
      preferredStartDate: "",
      selectedCourseId: courseId ? String(courseId) : "",
      additionalRequirements: "no addition",
    });
    setErrors({});
    setSubmitError("");
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    const nextErrors = validateForm();
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    const submissionCourse = allowCourseSelection
      ? selectedCourse
      : {
          id: courseId,
          title: courseTitle,
          fee: coursePrice,
          currency: courseCurrency,
        };

    if (!submissionCourse?.id) {
      setSubmitError("Course information is missing. Please try again.");
      return;
    }

    setIsSubmitting(true);
    setSubmitError("");

    try {
      const enrollmentData = prepareEnrollmentData(formData, submissionCourse);
      const response = await enrollmentAPI.submitEnrollment(enrollmentData);

      if (response.success) {
        alert(
          `Thank you ${formData.firstName}! Your enrollment request has been submitted successfully. Your enrollment number is: ${response.data.enrollment_number}. We'll contact you soon.`
        );
        resetForm();
        onClose();
      } else {
        setSubmitError(response.message || "Failed to submit enrollment. Please try again.");
      }
    } catch (error) {
      console.error("Enrollment submission error:", error);
      setSubmitError(handleAPIError(error));
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="absolute inset-0 bg-navy/60 backdrop-blur-sm"
          onClick={onClose}
        />

        <div className="relative flex min-h-full items-end justify-center sm:items-center sm:p-4">
          <motion.div
            id="enrollment-dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby="enrollment-title"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 40 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className={`relative flex w-full max-w-5xl overflow-hidden border border-card-border bg-white shadow-card
              rounded-t-card sm:rounded-card
              h-[92dvh] sm:h-auto sm:max-h-[92vh]
              ${showSideImage ? "lg:flex-row" : "flex-col"}`}
            onClick={(event) => event.stopPropagation()}
            
          >
            {showSideImage && (
              <div className="relative hidden lg:block lg:w-[38%]">
                <img
                  src="/images/form image.jpeg"
                  alt="Students learning"
                  className="absolute inset-0 h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-br from-navy/80 via-primary/55 to-navy/35" />
                <div className="relative z-10 flex h-full flex-col justify-between p-8 text-white">
                  <div className="rounded-[24px] border border-white/15 bg-white/10 p-5 backdrop-blur-sm">
                    <p className="text-xs font-semibold uppercase tracking-[0.22em] text-white/75">
                      Global Academy
                    </p>
                    <h3 className="mt-3 text-3xl font-bold leading-tight">
                      Start your next step with guided admissions support.
                    </h3>
                    <p className="mt-4 text-sm leading-7 text-white/85">
                      Submit your details once and our team will follow up with schedule, fee, and class guidance.
                    </p>
                  </div>

                  <div className="rounded-[20px] border border-white/15 bg-black/20 p-5 backdrop-blur-sm">
                    <div className="flex items-center gap-2 text-sm font-medium text-white/90">
                      <svg viewBox="0 0 20 20" fill="currentColor" className="h-4 w-4">
                        <path
                          fillRule="evenodd"
                          d="M10 1l6 3v4c0 4.418-2.865 8.418-6 10-3.135-1.582-6-5.582-6-10V4l6-3zm2.707 6.293a1 1 0 00-1.414-1.414L9 8.172 8.207 7.38a1 1 0 10-1.414 1.414l1.5 1.5a1 1 0 001.414 0l3-3z"
                          clipRule="evenodd"
                        />
                      </svg>
                      Enrollment handled securely
                    </div>
                    <p className="mt-2 text-sm leading-6 text-white/75">
                      Your information is reviewed only by the academy admissions team.
                    </p>
                  </div>
                </div>
              </div>
            )}

            <div className={`flex min-h-0 flex-1 flex-col ${showSideImage ? "lg:w-[62%]" : ""}`}>
              {/* ── Header: clean white, no blue gradient ── */}
              <div className="sticky top-0 z-10 flex items-center justify-between gap-2 bg-white border-b border-border px-4 py-3 sm:px-6 sm:py-4">
                <div className="flex min-w-0 items-center gap-3">
                  <div className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full bg-surface">
                    <svg viewBox="0 0 20 20" fill="currentColor" className="h-4 w-4 text-primary">
                      <path
                        fillRule="evenodd"
                        d="M10 2a4 4 0 100 8 4 4 0 000-8zM4 15a6 6 0 1112 0v1H4v-1z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </div>
                  <div className="min-w-0">
                    <h2 id="enrollment-title" className="text-base font-semibold leading-5 text-navy sm:text-lg">Course Enrollment</h2>
                    <p className="mt-0.5 truncate text-xs text-body sm:text-sm">{resolvedCourseTitle}</p>
                  </div>
                </div>

                <div className="flex flex-shrink-0 items-center gap-2">
                  <div className="hidden rounded-full bg-surface px-3 py-1.5 text-xs font-semibold text-primary  sm:flex">
                    {displayPrice}
                  </div>
                  <button
                    onClick={onClose}
                    className="rounded-full p-1.5 text-body transition hover:bg-surface hover:text-body"
                    aria-label="Close"
                  >
                    <svg viewBox="0 0 20 20" fill="currentColor" className="h-5 w-5">
                      <path
                        fillRule="evenodd"
                        d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </button>
                </div>
              </div>

              <form onSubmit={handleSubmit} noValidate className="flex min-h-0 flex-1 flex-col">
                <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 py-5 sm:px-6">
                  <div className="mb-5 flex items-center gap-3">
                    <h3 className="text-sm font-semibold uppercase tracking-[0.18em] text-body">
                      Personal information
                    </h3>
                    <div className="h-px flex-1 bg-border" />
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <FieldLabel required>First Name</FieldLabel>
                      <input
                        type="text"
                        value={formData.firstName}
                        onChange={(e) => handleInputChange("firstName", e.target.value)}
                        className={INPUT_CLASS_NAME}
                        placeholder="Enter your first name"
                      />
                      {errors.firstName && <p className={ERROR_CLASS_NAME}>{errors.firstName}</p>}
                    </div>

                    <div>
                      <FieldLabel required>Last Name</FieldLabel>
                      <input
                        type="text"
                        value={formData.lastName}
                        onChange={(e) => handleInputChange("lastName", e.target.value)}
                        className={INPUT_CLASS_NAME}
                        placeholder="Enter your last name"
                      />
                      {errors.lastName && <p className={ERROR_CLASS_NAME}>{errors.lastName}</p>}
                    </div>

                    <div>
                      <FieldLabel required>Father&apos;s Name</FieldLabel>
                      <input
                        type="text"
                        value={formData.fatherName}
                        onChange={(e) => handleInputChange("fatherName", e.target.value)}
                        className={INPUT_CLASS_NAME}
                        placeholder="Enter your father's name"
                      />
                      {errors.fatherName && <p className={ERROR_CLASS_NAME}>{errors.fatherName}</p>}
                    </div>

                    <div>
                      <FieldLabel required>Phone Number</FieldLabel>
                      <input
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => handleInputChange("phone", e.target.value)}
                        className={INPUT_CLASS_NAME}
                        placeholder="+92 300 1234567"
                      />
                      {errors.phone && <p className={ERROR_CLASS_NAME}>{errors.phone}</p>}
                    </div>

                    <div className="sm:col-span-2">
                      <FieldLabel required>Email Address</FieldLabel>
                      <input
                        type="email"
                        value={formData.email}
                        onChange={(e) => handleInputChange("email", e.target.value)}
                        className={INPUT_CLASS_NAME}
                        placeholder="example@email.com"
                      />
                      {errors.email && <p className={ERROR_CLASS_NAME}>{errors.email}</p>}
                    </div>

                    <div className="sm:col-span-2">
                      <FieldLabel required>CNIC</FieldLabel>
                      <input
                        type="text"
                        value={formData.cnic}
                        onChange={(e) => handleInputChange("cnic", e.target.value)}
                        className={INPUT_CLASS_NAME}
                        placeholder="XXXXX-XXXXXXX-X"
                        inputMode="numeric"
                      />
                      {errors.cnic && <p className={ERROR_CLASS_NAME}>{errors.cnic}</p>}
                    </div>

                    <div className="sm:col-span-2">
                      <FieldLabel>Address</FieldLabel>
                      <textarea
                        value={formData.address}
                        onChange={(e) => handleInputChange("address", e.target.value)}
                        className={TEXTAREA_CLASS_NAME}
                        placeholder="Enter your address (optional)"
                      />
                    </div>
                  </div>

                  <div className="mb-5 mt-8 flex items-center gap-3">
                    <h3 className="text-sm font-semibold uppercase tracking-[0.18em] text-body">
                      Course preferences
                    </h3>
                    <div className="h-px flex-1 bg-border" />
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    {allowCourseSelection && (
                      <div className="sm:col-span-2">
                        <FieldLabel required>Select Course</FieldLabel>
                        <select
                          value={formData.selectedCourseId}
                          onChange={(e) => handleInputChange("selectedCourseId", e.target.value)}
                          className={INPUT_CLASS_NAME}
                          disabled={isCoursesLoading}
                        >
                          <option value="">
                            {isCoursesLoading ? "Loading courses..." : "Select a course"}
                          </option>
                          {availableCourses.map((course) => (
                            <option key={course.id} value={course.id}>
                              {course.title}
                            </option>
                          ))}
                        </select>
                        {errors.selectedCourseId && (
                          <p className={ERROR_CLASS_NAME}>{errors.selectedCourseId}</p>
                        )}
                      </div>
                    )}

                    <div>
                      <FieldLabel required>Preferred Schedule</FieldLabel>
                      <select
                        value={formData.preferredSchedule}
                        onChange={(e) => handleInputChange("preferredSchedule", e.target.value)}
                        className={INPUT_CLASS_NAME}
                      >
                        <option value="">Select preferred schedule</option>
                        <option value="morning">Morning Shift</option>
                        <option value="second">Second Shift</option>
                      </select>
                      {errors.preferredSchedule && (
                        <p className={ERROR_CLASS_NAME}>{errors.preferredSchedule}</p>
                      )}
                    </div>

                    <div>
                      <FieldLabel>Preferred Start Date</FieldLabel>
                      <input
                        type="date"
                        value={formData.preferredStartDate}
                        onChange={(e) => handleInputChange("preferredStartDate", e.target.value)}
                        className={INPUT_CLASS_NAME}
                        min={new Date().toISOString().split("T")[0]}
                      />
                    </div>
                  </div>
                </div>

                <div className="sticky bottom-0 z-10 border-t border-border bg-white px-4 py-4 sm:px-6">
                  {submitError && (
                    <div className="mb-3 rounded-[10px] border border-error-strong/15 bg-error-surface px-3 py-2 text-sm text-error-strong">
                      {submitError}
                    </div>
                  )}

                  <div className="mb-3 flex items-center gap-2 rounded-[10px] bg-surface px-3 py-2.5 text-sm text-body">
                    <svg viewBox="0 0 20 20" fill="currentColor" className="h-4 w-4 flex-shrink-0 text-primary">
                      <path
                        fillRule="evenodd"
                        d="M10 1l6 3v4c0 4.418-2.865 8.418-6 10-3.135-1.582-6-5.582-6-10V4l6-3zm2.707 6.293a1 1 0 00-1.414-1.414L9 8.172 8.207 7.38a1 1 0 10-1.414 1.414l1.5 1.5a1 1 0 001.414 0l3-3z"
                        clipRule="evenodd"
                      />
                    </svg>
                    <span>Your information is encrypted and kept private</span>
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="flex h-[44px] w-full items-center justify-center gap-2 rounded-full bg-primary px-4 text-sm font-semibold text-white transition hover:bg-navy active:scale-[0.98] disabled:cursor-not-allowed disabled:bg-primary/40"
                  >
                    {isSubmitting ? (
                      <>
                        <svg className="h-4 w-4 animate-spin" viewBox="0 0 24 24" fill="none">
                          <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" className="opacity-25" />
                          <path d="M4 12a8 8 0 018-8v8H4z" fill="currentColor" className="opacity-75" />
                        </svg>
                        Submitting...
                      </>
                    ) : (
                      <>
                        <svg viewBox="0 0 20 20" fill="currentColor" className="h-4 w-4">
                          <path
                            fillRule="evenodd"
                            d="M16.704 5.29a1 1 0 010 1.42l-7.2 7.2a1 1 0 01-1.415 0l-3.2-3.2a1 1 0 111.414-1.42l2.493 2.494 6.493-6.494a1 1 0 011.415 0z"
                            clipRule="evenodd"
                          />
                        </svg>
                        Submit Enrollment
                      </>
                    )}
                  </button>
                </div>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </AnimatePresence>
  );
}
