/**
 * POST /api/enroll
 * Accepts: { firstName, lastName, phone, email, course }
 * Returns: { success: true, message }
 *
 * Extend this handler to send email / save to DB as needed.
 */
export default function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ success: false, message: "Method not allowed" });
  }

  const { firstName, lastName, phone, email, course } = req.body;

  // Basic validation
  if (!firstName || !lastName || !phone || !course) {
    return res.status(400).json({ success: false, message: "Please fill in all required fields." });
  }

  // ─────────────────────────────────────────────────────
  // 👉  Add your email / database logic here.
  // e.g. send an email via Nodemailer, save to MongoDB, etc.
  // ─────────────────────────────────────────────────────

  console.log("New Enrollment:", { firstName, lastName, phone, email, course });

  return res.status(200).json({
    success: true,
    message: `Thank you, ${firstName}! Your enrollment request for "${course}" has been received. We'll contact you shortly.`,
  });
}
