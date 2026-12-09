import { catalogRequest } from "../../utils/catalog-server";
export default async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");
  if (req.method !== "GET") return res.status(405).json({ message: "Method not allowed" });
  try { const result = await catalogRequest(); return res.status(result.status).json(result.data); }
  catch { return res.status(503).json({ message: "Course information is temporarily unavailable. Please try again." }); }
}
