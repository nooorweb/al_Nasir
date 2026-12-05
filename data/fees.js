const hostelMonthly = [
  { label: "Hostel rent", amount: 3000, frequency: "Per month" },
  { label: "Food charges", amount: 15000, frequency: "Per month" },
  { label: "English classes", amount: 5000, frequency: "Per month" },
];

export const fees = {
  currency: "Rs.",
  totalLabel: "Monthly total",
  monthlyUnit: "/ month",
  labels: {
    oneTimeAdmission: "ONE-TIME ADMISSION",
    monthlyCharges: "MONTHLY CHARGES",
    localOptions: "CLASS OPTIONS (CHOOSE ONE)",
    admissionFee: "Admission fee",
    paidOnce: "is paid once.",
  },
  ieltsAnnouncement: "IELTS preparation classes are launching very soon, InshaAllah. The confirmed starting date will be announced in December, InshaAllah. Fees will be announced.",
  groups: {
    hostel: {
      title: "Hostel fee structure",
      description: "One-time admission and recurring monthly charges.",
      rows: [
        { label: "Admission", amount: 15000, frequency: "One-time" },
        ...hostelMonthly,
      ],
      monthlyTotal: hostelMonthly.reduce((sum, row) => sum + row.amount, 0),
    },
    local: {
      title: "Local students (non-hostel)",
      description: "Choose one daily session or the full-day option.",
      rows: [
        { label: "Admission", amount: 15000, frequency: "One-time" },
        { label: "One daily session", detail: "Morning or afternoon", amount: 2000, frequency: "Billing period: confirm with the academy" },
        { label: "Full day", detail: "Morning to night", amount: 3000, frequency: "Per month" },
      ],
    },
    online: {
      title: "Online course packages",
      description: "Packages by course duration.",
      rows: [
        { label: "2 months", amount: 10000, frequency: "Package" },
        { label: "3 months", amount: 15000, frequency: "Package" },
        { label: "6 months", amount: 25000, frequency: "Package" },
      ],
    },
    kids: {
      id: "kids",
      title: "One-year English course for kids",
      description: "Four phases of three months each. The first three-month fee is Rs. 10,000. Further payment details will be announced.",
      rows: [
        { label: "Phase 1", amount: 10000, frequency: "First 3 months" },
        { label: "Phase 2", amount: null, announcement: "To be announced", frequency: "Next 3 months" },
        { label: "Phase 3", amount: null, announcement: "To be announced", frequency: "Next 3 months" },
        { label: "Phase 4", amount: null, announcement: "To be announced", frequency: "Final 3 months" },
      ],
    },
  },
};

export function formatFee(amount) {
  if (!Number.isFinite(amount)) throw new TypeError("Only published numeric fees can be formatted.");
  return `${fees.currency} ${new Intl.NumberFormat("en-PK").format(amount)}`;
}
