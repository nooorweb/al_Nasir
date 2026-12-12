const CERTIFICATE_NUMBER_PATTERN = /^[A-Za-z0-9-]{1,40}$/;

export async function lookupCertificate(certificateNumber, request) {
  if (typeof certificateNumber !== "string" || !CERTIFICATE_NUMBER_PATTERN.test(certificateNumber)) {
    return { state: "invalid" };
  }

  try {
    const response = await request(`certificates/verify/${encodeURIComponent(certificateNumber)}`);
    if (response.status === 200 && response.data?.valid === true && response.data.certificate) {
      return { state: "verified", certificate: response.data.certificate };
    }
    if (response.status === 404) return { state: "invalid" };
  } catch {
    return { state: "unavailable" };
  }

  return { state: "unavailable" };
}
