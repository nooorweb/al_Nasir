import CourseCatalog from "./CourseCatalog";
export default function FeeStructure({ groups }) {
  function included(course) {
    return groups.includes("hostel") && course.is_hostel ||
      groups.includes("local") && course.billing_basis === "monthly" && !course.is_hostel ||
      groups.includes("online") && course.mode === "online" ||
      groups.includes("kids") && course.billing_basis === "phase";
  }
  return <CourseCatalog filter={included} feesOnly/>;
}
