export const courseMoney = value => value == null ? "To be announced" : "Rs. " + Number(value).toLocaleString("en-PK", { maximumFractionDigits: 2 });
export const courseMode = mode => mode === "both" ? "Online and physical" : mode === "online" ? "Online" : "Physical";

export function hostelTotal(course) {
  const amounts = [course.fee, course.food_fee, course.rent_fee];
  return amounts.every(value => value != null && value !== "" && Number.isFinite(Number(value)))
    ? amounts.reduce((total, value) => total + Math.round(Number(value) * 100), 0) / 100
    : null;
}

export function courseCardDetails(course) {
  const fullDay = course.slug === "full-day-english";
  const schedule = fullDay && course.schedule?.toLowerCase() === "morning to night" ? "Full day" : course.schedule;
  return {
    bannerTitle: course.is_hostel ? "Hostel English Study" : fullDay ? "Full-Day English" : course.name,
    bannerSubtitle: course.is_hostel ? "24/7 Immersion • Chakdara" : fullDay ? "Intensive Program" : course.duration || "English Language Academy",
    timing: course.schedule?.replace("24-hour hostel study environment", "24-hour hostel environment") || course.duration,
    priceSuffix: course.fee == null ? "" : ({ monthly: "/mo", package: "/package", phase: "/phase" }[course.billing_basis] || ""),
    metadataLabel: course.is_hostel ? "Monthly Total" : schedule ? "Schedule" : course.duration ? "Duration" : "Schedule",
    metadataValue: course.is_hostel ? courseMoney(hostelTotal(course)) : schedule || course.duration || "To be announced",
  };
}
