import { useState } from "react";
import Button from "./Button";
import { site } from "../data/site";
import { createAdmissionUrl, studyOptions } from "../utils/admission";

const fieldClass = "mt-2 w-full rounded-lg border border-border bg-white px-3 py-3 text-base text-navy";

export default function AdmissionForm() {
  const [error, setError] = useState("");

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
    <section className="theme-card mt-10 max-w-3xl p-5 sm:p-8" aria-labelledby="admission-form-heading">
      <h2 id="admission-form-heading" className="text-2xl font-bold text-navy">Online admission / registration enquiry</h2>
      <p id="admission-help" className="mt-3 leading-relaxed text-body">For a child, a parent or guardian can complete this form. Your details are only sent to the academy when you send the prepared message in WhatsApp. This form does not reserve a place or take payment.</p>
      <form onSubmit={submit} aria-describedby="admission-help" className="mt-6 space-y-5">
        <div className="grid gap-5 sm:grid-cols-2">
          <label className="block font-medium text-navy">Student full name (required)<input name="fullName" autoComplete="name" required minLength={2} maxLength={100} className={fieldClass} /></label>
          <label className="block font-medium text-navy">Contact number (required)<input name="phone" type="tel" autoComplete="tel" required minLength={7} maxLength={25} className={fieldClass} placeholder="Include country code" /></label>
        </div>
        <label className="block font-medium text-navy">City / country (required)<input name="city" autoComplete="address-level2" required minLength={2} maxLength={100} className={fieldClass} /></label>
        <label className="block font-medium text-navy">Study option (required)<select name="studyOption" required defaultValue="" className={fieldClass}><option value="" disabled>Choose physical or online learning</option>{studyOptions.map((option) => <option key={option}>{option}</option>)}</select></label>
        <label className="block font-medium text-navy">Message (optional)<textarea name="message" maxLength={1000} rows={4} className={fieldClass} placeholder="Ask about classes, hostel arrangements or admission." /></label>
        {error && <p role="alert" className="text-error-strong">{error}</p>}
        <Button type="submit" className="min-h-[44px] w-full whitespace-normal sm:w-auto">Review enquiry in WhatsApp</Button>
      </form>
    </section>
  );
}
