const hostelMonthly = [
  { label: "Rent", amount: 3000, frequency: "Per month" },
  { label: "Food", amount: 15000, frequency: "Per month" },
  { label: "Classes", amount: 5000, frequency: "Per month" },
];

export const fees = {
  currency: "Rs.",
  totalLabel: "Monthly total",
  monthlyUnit: "/ month",
  labels: {
    oneTimeAdmission: "ONE-TIME ADMISSION",
    monthlyCharges: "MONTHLY CHARGES",
    monthlyTuition: "MONTHLY TUITION (CHOOSE ONE)",
    noAdmissionFee: "No admission fee",
    admissionFee: "Admission fee",
    paidOnce: "is paid once.",
  },
  ieltsAnnouncement: "IELTS: launching soon. Start date and fee to be announced.",
  groups: {
    hostel: {
      title: "Hostel",
      description: "One-time admission and recurring monthly charges.",
      rows: [
        { label: "Admission", amount: 15000, frequency: "One-time" },
        ...hostelMonthly,
      ],
      monthlyTotal: hostelMonthly.reduce((sum, row) => sum + row.amount, 0),
    },
    local: {
      title: "Local students",
      description: "Choose one daily session or the full-day option.",
      rows: [
        { label: "Admission", amount: 15000, frequency: "One-time" },
        { label: "One daily session", detail: "Morning or afternoon", amount: 2000, frequency: "Per month" },
        { label: "Full day", amount: 3000, frequency: "Per month" },
      ],
    },
    online: {
      title: "Online classes",
      description: "Packages by course duration.",
      rows: [
        { label: "2 months", amount: 10000, frequency: "Package" },
        { label: "3 months", amount: 15000, frequency: "Package" },
        { label: "6 months", amount: 25000, frequency: "Package" },
      ],
    },
    kids: {
      id: "kids",
      title: "Kids English program",
      description: "One year, in four phases of three months each.",
      rows: [
        { label: "Phase 1", amount: 10000, frequency: "3 months" },
        { label: "Phase 2", amount: null, announcement: "To be announced", frequency: "3 months" },
        { label: "Phase 3", amount: null, announcement: "To be announced", frequency: "3 months" },
        { label: "Phase 4", amount: null, announcement: "To be announced", frequency: "3 months" },
      ],
    },
  },
};

export function formatFee(amount) {
  if (!Number.isFinite(amount)) throw new TypeError("Only published numeric fees can be formatted.");
  return `${fees.currency} ${new Intl.NumberFormat("en-PK").format(amount)}`;
}
