import { useState } from "react";
import { AlertCircle, ArrowRight } from "lucide-react";
import WhatsAppIcon from "./WhatsAppIcon";
import Button from "./Button";
import { site } from "../data/site";
import { createAdmissionUrl, studyOptions } from "../utils/admission";

const fieldClass =
  "mt-2 min-h-[48px] w-full rounded-xl border border-border bg-surface/60 px-4 py-3 text-base text-navy placeholder:text-mutedText/75 transition-colors focus:border-primary focus:bg-white";

export default function AdmissionForm() {
  const [error, setError] = useState("");
  const [messageLength, setMessageLength] = useState(0);

  function submit(event) {
    event.preventDefault();
    setError("");
    try {
      const values = Object.fromEntries(new FormData(event.currentTarget));
      window.location.assign(createAdmissionUrl(values, site.contact.whatsapp));
    } catch (cause) {
      setError(cause.message);
    }
  }

  return (
    <section
      className="theme-card p-6 sm:p-8"
      aria-labelledby="admission-form-heading"
    >
      <div className="border-b border-card-border pb-5">
        <h2 id="admission-form-heading" className="font-heading text-2xl font-bold text-navy">
          Online admission / registration enquiry
        </h2>
        <p id="admission-help" className="mt-2.5 text-sm leading-relaxed text-body sm:text-base">
          For a child, a parent or guardian can complete this form. Your details are only sent to
          the academy when you send the prepared message in WhatsApp. This form does not reserve a
          place or take payment.
        </p>
      </div>

      <form onSubmit={submit} aria-describedby="admission-help" className="mt-6 space-y-5">
        <div className="grid gap-5 sm:grid-cols-2">
          <label className="block text-sm font-semibold text-navy">
            Student full name (required)
            <input
              name="fullName"
              autoComplete="name"
              required
              minLength={2}
              maxLength={100}
              placeholder="e.g. Muhammad Bilal"
              className={fieldClass}
            />
          </label>
          <label className="block text-sm font-semibold text-navy">
            Contact number (required)
            <input
              name="phone"
              type="tel"
              autoComplete="tel"
              required
              minLength={7}
              maxLength={25}
              className={fieldClass}
              placeholder="Include country code (+92...)"
            />
          </label>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <label className="block text-sm font-semibold text-navy">
            City / country (required)
            <input
              name="city"
              autoComplete="address-level2"
              required
              minLength={2}
              maxLength={100}
              placeholder="e.g. Chakdara, Lower Dir"
              className={fieldClass}
            />
          </label>

          <label className="block text-sm font-semibold text-navy">
            Study option (required)
            <select name="studyOption" required defaultValue="" className={fieldClass}>
              <option value="" disabled>
                Choose physical or online learning
              </option>
              {studyOptions.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </label>
        </div>

        <label className="block text-sm font-semibold text-navy">
          <span className="flex items-center justify-between">
            <span>Message (optional)</span>
            <span className="font-mono text-xs font-normal text-mutedText tabular-nums">
              {messageLength}/1000
            </span>
          </span>
          <textarea
            name="message"
            maxLength={1000}
            rows={4}
            onChange={(e) => setMessageLength(e.target.value.length)}
            className={fieldClass}
            placeholder="Ask about classes, hostel arrangements, female classes, or admission dates."
          />
        </label>

        {error && (
          <div
            role="alert"
            className="flex items-start gap-2.5 rounded-xl border border-error-red/35 bg-error-surface p-3.5 text-sm font-medium text-error-strong"
          >
            <AlertCircle aria-hidden="true" className="mt-0.5 h-4 w-4 flex-shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center sm:justify-between">
          <Button
            type="submit"
            size="lg"
            className="min-h-[48px] w-full whitespace-normal px-6 py-3 sm:w-auto"
          >
            <WhatsAppIcon className="h-4 w-4 flex-shrink-0" />
            <span>Review enquiry in WhatsApp</span>
            <ArrowRight aria-hidden="true" className="h-4 w-4 flex-shrink-0" />
          </Button>
          <p className="text-xs text-mutedText">
            Opens WhatsApp with your pre-filled enquiry to {site.contact.whatsapp}
          </p>
        </div>
      </form>
    </section>
  );
}
