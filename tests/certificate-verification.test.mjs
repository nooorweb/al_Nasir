import assert from "node:assert/strict";
import test from "node:test";
import { lookupCertificate } from "../utils/certificate-verification.mjs";

test("certificate lookup rejects malformed numbers without calling the API", async () => {
  let called = false;
  assert.deepEqual(await lookupCertificate("../admin", async () => { called = true; }), { state: "invalid" });
  assert.equal(called, false);
});

test("certificate lookup returns the verified public record from the API", async () => {
  let requestedPath;
  const certificate = { certificate_number: "AN-CERT-20261212-TEST1234", student_name: "Test Student" };
  const result = await lookupCertificate(certificate.certificate_number, async path => {
    requestedPath = path;
    return { status: 200, data: { valid: true, certificate } };
  });
  assert.equal(requestedPath, `certificates/verify/${certificate.certificate_number}`);
  assert.deepEqual(result, { state: "verified", certificate });
});

test("unknown certificates are not verified and API failures are not misreported as invalid", async () => {
  assert.deepEqual(await lookupCertificate("AN-CERT-UNKNOWN", async () => ({ status: 404, data: { valid: false } })), { state: "invalid" });
  assert.deepEqual(await lookupCertificate("AN-CERT-ERROR", async () => ({ status: 503, data: {} })), { state: "unavailable" });
  assert.deepEqual(await lookupCertificate("AN-CERT-OFFLINE", async () => { throw new Error("offline"); }), { state: "unavailable" });
});
