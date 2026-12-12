export async function catalogRequest(path = "courses", options = {}) {
  const defaultBase = process.env.NODE_ENV === "production" ? "https://api.alnasrenglishacademy.com/api" : "http://127.0.0.1:8000/api";
  const base = (process.env.ALNASR_API_URL || defaultBase).replace(/\/+$/, "");
  const response = await fetch(base + "/" + path, { ...options, cache: "no-store", signal: AbortSignal.timeout(8000), headers: { Accept: "application/json", ...(options.headers || {}) } });
  const data = await response.json();
  return { status: response.status, data };
}
export async function catalogPageProps() {
  try {
    const { status, data } = await catalogRequest();
    if (status !== 200 || !Array.isArray(data)) throw new Error("Catalog unavailable");
    return { props: { catalog: data } };
  } catch { return { props: { catalog: null, catalogError: true } }; }
}
