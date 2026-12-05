import { useState, useEffect } from "react";
import { useRouter } from "next/router";
import { verificationAPI } from "../../utils/api";

export default function StudentVerification() {
  const router = useRouter();
  const { enrollmentNumber: urlEnrollmentNumber } = router.query;
  const [enrollmentNumber, setEnrollmentNumber] = useState("");
  const [studentData, setStudentData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (urlEnrollmentNumber) {
      setEnrollmentNumber(urlEnrollmentNumber);
      verifyStudent(urlEnrollmentNumber);
    }
  }, [urlEnrollmentNumber]);

  const verifyStudent = async (enrollNumber) => {
    setLoading(true);
    setError("");
    setStudentData(null);

    try {
      const response = await verificationAPI.verifyStudent(enrollNumber.trim());

      if (response.data.success && response.data.verified) {
        setStudentData(response.data.data);
      } else {
        setError("Student not found or enrollment is not verified");
      }
    } catch (err) {
      console.error("Verification error:", err);
      if (err.response?.status === 404) {
        setError("Student not found with this enrollment number");
      } else {
        setError("Failed to verify student. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async (e) => {
    e.preventDefault();

    if (!enrollmentNumber.trim()) {
      setError("Please enter an enrollment number");
      return;
    }

    verifyStudent(enrollmentNumber);
  };

  const resetSearch = () => {
    setEnrollmentNumber("");
    setStudentData(null);
    setError("");
    router.push("/verify");
  };

  return (
    <div className="min-h-screen bg-surface">
      <div className="mx-auto max-w-4xl px-3  sm:px-6 lg:px-8 py-8 sm:py-section">
        {/* Header Section */}
        <div className="text-center mb-12">
          <h1 className="text-3xl md:text-4xl font-bold text-navy mb-4">
            Student Verification
          </h1>
          <p className="text-lg text-body max-w-2xl mx-auto">
            Verify your enrollment and course details by entering your enrollment number below
          </p>
          <div className="w-20 h-1 bg-primary rounded-full mx-auto mt-4"></div>
        </div>

        {/* Search Section */}
        <div className="theme-card p-6 sm:p-8 mb-8">
          <form onSubmit={handleSearch} className="space-y-6">
            <div>
              <label htmlFor="enrollmentNumber" className="block text-lg font-semibold text-navy mb-3">
                Enrollment Number
              </label>
              <div className="flex flex-col sm:flex-row gap-4">
                <input
                  type="text"
                  id="enrollmentNumber"
                  value={enrollmentNumber}
                  onChange={(e) => setEnrollmentNumber(e.target.value)}
                  placeholder="Enter your enrollment number (e.g., ENR-20241125-1234)"
                  className="flex-1 px-4 py-3 border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-primary text-navy placeholder:text-body transition-all"
                  disabled={loading}
                />
                <button
                  type="submit"
                  disabled={loading}
                  className="bg-primary hover:bg-navy text-white px-6 py-3 rounded-full font-semibold transition-colors disabled:opacity-50 disabled:cursor-not-allowed min-w-[120px]"
                >
                  {loading ? (
                    <div className="flex items-center justify-center gap-2">
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      <span>Searching...</span>
                    </div>
                  ) : (
                    "Verify"
                  )}
                </button>
              </div>
              {error && (
                <p className="text-red-600 text-sm mt-2 flex items-center gap-2">
                  <i className="fas fa-exclamation-circle"></i>
                  {error}
                </p>
              )}
            </div>
          </form>
        </div>

        {/* Results Section */}
        {studentData && (
          <div className="theme-card p-6 sm:p-8">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-navy">Student Details</h2>
              <div className="flex items-center gap-2 bg-green-100 text-green-800 px-3 py-1 rounded-full">
                <i className="fas fa-check-circle"></i>
                <span className="font-semibold">Verified</span>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {/* Student Information */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-navy border-b pb-2">Personal Information</h3>

                <div className="flex justify-between items-center py-2 border-b border-border">
                  <span className="text-body font-medium">Full Name:</span>
                  <span className="text-navy font-semibold">{studentData.name}</span>
                </div>

                <div className="flex justify-between items-center py-2 border-b border-border">
                  <span className="text-body font-medium">Father's Name:</span>
                  <span className="text-navy font-semibold">{studentData.father}</span>
                </div>

                <div className="flex justify-between items-center py-2 border-b border-border">
                  <span className="text-body font-medium">Enrollment Number:</span>
                  <span className="text-primary font-mono font-semibold">{studentData.enrollmentNumber}</span>
                </div>

                {studentData.batchName && (
                  <div className="flex justify-between items-center py-2 border-b border-border">
                    <span className="text-body font-medium">Batch:</span>
                    <span className="text-navy font-semibold">{studentData.batchName}</span>
                  </div>
                )}
              </div>

              {/* Course Information */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-navy border-b pb-2">Course Information</h3>

                <div className="flex justify-between items-center py-2 border-b border-border">
                  <span className="text-body font-medium">Course:</span>
                  <span className="text-navy font-semibold">{studentData.course}</span>
                </div>

                {studentData.courseDuration && (
                  <div className="flex justify-between items-center py-2 border-b border-border">
                    <span className="text-body font-medium">Duration:</span>
                    <span className="text-navy font-semibold">{studentData.courseDuration}</span>
                  </div>
                )}

                {studentData.courseLevel && (
                  <div className="flex justify-between items-center py-2 border-b border-border">
                    <span className="text-body font-medium">Level:</span>
                    <span className="text-navy font-semibold capitalize">{studentData.courseLevel}</span>
                  </div>
                )}

                <div className="flex justify-between items-center py-2 border-b border-border">
                  <span className="text-body font-medium">Status:</span>
                  <span className="bg-green-100 text-green-800 px-2 py-1 rounded-full text-sm font-semibold">
                    {studentData.status}
                  </span>
                </div>

                {studentData.admissionDate && (
                  <div className="flex justify-between items-center py-2 border-b border-border">
                    <span className="text-body font-medium">Admission Date:</span>
                    <span className="text-navy font-semibold">
                      {new Date(studentData.admissionDate).toLocaleDateString()}
                    </span>
                  </div>
                )}
              </div>
            </div>

            {/* Verification Badge */}
            <div className="mt-8 p-4 bg-surface rounded-lg border border-border">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-surface rounded-full flex items-center justify-center">
                  <i className="fas fa-shield-check text-primary text-xl"></i>
                </div>
                <div>
                  <h4 className="font-semibold text-primary">Officially Verified</h4>
                  <p className="text-primary text-sm">
                    This student is officially verified by The Global English Language & Computer Academy, Bannu.
                    The enrollment and course details are authentic and validated.
                  </p>
                </div>
              </div>
            </div>

            {/* Reset Button */}
            <div className="text-center mt-6">
              <button
                onClick={resetSearch}
                className="text-primary hover:text-primary font-semibold transition-colors flex items-center gap-2 mx-auto"
              >
                <i className="fas fa-search"></i>
                Verify Another Student
              </button>
            </div>
          </div>
        )}

        {/* Help Section */}
        {!studentData && !loading && (
          <div className="theme-card p-6 mt-8">
            <h3 className="text-xl font-semibold text-navy mb-4 flex items-center gap-2">
              <i className="fas fa-question-circle text-primary"></i>
              Need Help?
            </h3>
            <div className="grid sm:grid-cols-2 gap-4 text-sm text-body">
              <div className="flex items-start gap-2">
                <i className="fas fa-envelope text-primary mt-1"></i>
                <span>Contact administration for enrollment number issues</span>
              </div>
              <div className="flex items-start gap-2">
                <i className="fas fa-phone text-green-500 mt-1"></i>
                <span>Call us for verification support</span>
              </div>
              <div className="flex items-start gap-2">
                <i className="fas fa-exclamation-triangle text-navy mt-1"></i>
                <span>Ensure you enter the correct enrollment number format</span>
              </div>
              <div className="flex items-start gap-2">
                <i className="fas fa-clock text-primary mt-1"></i>
                <span>Verification process may take a few seconds</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
