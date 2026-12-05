export const studyOptions = [
  "Local — Morning or afternoon session",
  "Local — Full-day classes",
  "Hostel study",
  "Online — 2 months",
  "Online — 3 months",
  "Online — 6 months",
  "Kids — One-year course",
  "Female students — Physical classes",
  "Female students — Online classes",
  "IELTS — Launch enquiry",
];

export function createAdmissionUrl(values, whatsapp) {
  const fullName = String(values.fullName || "").trim();
  const phone = String(values.phone || "").trim();
  const city = String(values.city || "").trim();
  const message = String(values.message || "").trim();
  const destination = String(whatsapp || "").replace(/\D/g, "");
  if (!destination || !/^[1-9]\d{6,14}$/.test(destination)) throw new Error("WhatsApp is unavailable. Please contact the academy by email.");
  if (fullName.length < 2 || fullName.length > 100 || city.length < 2 || city.length > 100) throw new Error("Please enter your name and city or country (2–100 characters each).");
  if (!/^[+\d ()-]{7,25}$/.test(phone) || !/^\d{7,15}$/.test(phone.replace(/\D/g, ""))) throw new Error("Please enter a valid contact number with 7–15 digits.");
  if (!studyOptions.includes(values.studyOption)) throw new Error("Please choose a study option.");
  if (message.length > 1000) throw new Error("Please keep your message within 1,000 characters.");
  const text = [
    "Admission enquiry — Al-Nasr English Language Academy",
    `Student name: ${fullName}`,
    `Contact number: ${phone}`,
    `City / country: ${city}`,
    `Study option: ${values.studyOption}`,
    ...(message ? [`Message: ${message}`] : []),
  ].join("\n");
  return `https://wa.me/${destination}?text=${encodeURIComponent(text)}`;
}
