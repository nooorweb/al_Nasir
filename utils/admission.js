export function admissionPayload(values, course) {
  const full_name = String(values.full_name || "").trim();
  const phone = String(values.phone || "").trim();
  const city = String(values.city || "").trim();
  const notes = String(values.notes || "").trim();
  if (full_name.length < 2 || full_name.length > 100 || city.length < 2 || city.length > 100) throw new Error("Enter your name and city or country (2–100 characters each).");
  if (!/^[+\d ()-]{7,30}$/.test(phone) || !/^\d{7,15}$/.test(phone.replace(/\D/g, ""))) throw new Error("Enter a valid contact number with 7–15 digits.");
  if (!course || !course.is_active || course.available_seats === 0) throw new Error("Choose an active course with available seats.");
  if (!["online","physical"].includes(values.mode) || course.mode !== "both" && course.mode !== values.mode) throw new Error("Choose a delivery mode offered by this course.");
  if (notes.length > 2000) throw new Error("Keep your message within 2,000 characters.");
  return { full_name, phone, city, notes, course_id: course.id, mode: values.mode, email: String(values.email || "").trim() || null };
}
