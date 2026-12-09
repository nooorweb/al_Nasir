import { useEffect, useState } from "react";
import { useRouter } from "next/router";
import Button from "./Button";
import { CatalogStatus, CourseCharges, useCourses } from "./CourseCatalog";
import { admissionPayload } from "../utils/admission";
const fieldClass = "mt-2 min-h-[48px] w-full rounded-xl border border-border bg-surface px-4 py-3 text-base font-normal text-navy focus:border-primary";
export default function AdmissionForm() {
  const {courses,error:catalogError}=useCourses(),router=useRouter();
  const [selected,setSelected]=useState(""),[error,setError]=useState(""),[errors,setErrors]=useState({}),[busy,setBusy]=useState(false),[reference,setReference]=useState("");
  const course=courses?.find(c=>String(c.id)===selected);
  useEffect(()=>{if(router.query.course && courses?.some(c=>String(c.id)===String(router.query.course)))setSelected(String(router.query.course));},[router.query.course,courses]);
  async function submit(event) {
    event.preventDefault();setBusy(true);setError("");setErrors({});
    try {
      const payload=admissionPayload(Object.fromEntries(new FormData(event.currentTarget)),course);
      const response=await fetch("/api/enrollments",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(payload)});
      const data=await response.json();
      if(!response.ok){setErrors(data.errors || {});throw new Error(data.message || "Application could not be saved.");}
      setReference(data.reference);
    }catch(cause){setError(cause.message);}finally{setBusy(false);}
  }
  if(!courses)return <CatalogStatus error={catalogError}/>;
  if(reference)return <section className="theme-card p-6 sm:p-8" role="status"><h2 className="font-heading text-2xl font-bold text-navy">Application received</h2><p className="mt-4 leading-relaxed text-body">Your reference is <strong className="text-navy">{reference}</strong>. Keep it for your records. The academy will review your application before confirming admission.</p></section>;
  const input=(label,name,type="text",required=false)=><label className="block text-sm font-semibold text-navy">{label}<input name={name} type={type} required={required} maxLength={name==="full_name"?100:255} className={fieldClass} aria-invalid={!!errors[name]}/>{errors[name]&&<span className="mt-2 block text-xs text-error-strong">{errors[name][0]}</span>}</label>;
  return <section className="theme-card p-6 sm:p-8" aria-labelledby="admission-form-heading"><h2 id="admission-form-heading" className="font-heading text-2xl font-bold text-navy">Apply for admission</h2><p className="mt-3 text-sm leading-relaxed text-body">Choose an active course and send your details to the academy. This form does not take payment or confirm a place.</p>
    {error&&<p className="mt-5 rounded-lg border border-error-strong bg-error-surface p-4 text-sm text-error-strong" role="alert">{error}</p>}
    <form onSubmit={submit} className="mt-6 space-y-5">
      {input("Student full name (required)","full_name","text",true)}
      <div className="grid gap-5 sm:grid-cols-2">{input("Contact number (required)","phone","tel",true)}{input("City / country (required)","city","text",true)}</div>
      {input("Email (optional)","email","email")}
      <label className="block text-sm font-semibold text-navy">Course (required)<select name="course_id" aria-label="Course (required)" required value={selected} onChange={e=>setSelected(e.target.value)} className={fieldClass}><option value="">Choose your course</option>{courses.map(c=><option key={c.id} value={c.id} disabled={c.available_seats===0}>{c.name}{c.available_seats===0?" — Full":""}</option>)}</select>{errors.course_id&&<span className="mt-2 block text-xs text-error-strong">{errors.course_id[0]}</span>}</label>
      {course&&<><label className="block text-sm font-semibold text-navy">Delivery mode<select name="mode" aria-label="Delivery mode" className={fieldClass} key={selected} defaultValue={course.mode==="online"?"online":"physical"}>{course.mode!=="online"&&<option value="physical">Physical classes</option>}{course.mode!=="physical"&&<option value="online">Online classes</option>}</select></label><div className="rounded-xl border border-totalBorder bg-surfaceTotal p-4"><h3 className="font-heading font-bold text-navy">Current course charges</h3><CourseCharges course={course}/></div></>}
      <label className="block text-sm font-semibold text-navy">Message (optional)<textarea name="notes" maxLength={2000} rows={4} className={fieldClass}/></label>
      <Button type="submit" disabled={busy || !course} className="min-h-[48px] w-full">{busy?"Sending application…":"Submit application"}</Button>
    </form>
  </section>;
}
