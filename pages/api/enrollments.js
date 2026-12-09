import { catalogRequest } from "../../utils/catalog-server";
export default async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");
  if (req.method !== "POST") return res.status(405).json({ message: "Method not allowed" });
  try {
    const result = await catalogRequest("enrollments", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(req.body) });
    return res.status(result.status).json(result.data);
  } catch { return res.status(503).json({ message: "We could not confirm that your application was received. Please contact the academy before submitting it again." }); }
}
