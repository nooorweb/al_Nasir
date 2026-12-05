import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const source = await readFile(new URL("../utils/admission.js", import.meta.url), "utf8");
const { createAdmissionUrl, studyOptions } = await import(`data:text/javascript;base64,${Buffer.from(source).toString("base64")}`);
const values = { fullName: "Student Name", phone: "+92 300 1234567", city: "Chakdara, Pakistan", studyOption: "Online — 3 months", message: "Fees & schedule? اردو" };

test("admission prepares an encoded enquiry addressed to the academy for each offered option", () => {
  for (const studyOption of studyOptions) {
    const url = new URL(createAdmissionUrl({ ...values, studyOption }, "+92 323 8005530"));
    assert.equal(url.origin, "https://wa.me");
    assert.equal(url.pathname, "/923238005530");
    assert.equal(url.searchParams.size, 1);
    const message = url.searchParams.get("text");
    assert.ok(message.includes(`Study option: ${studyOption}`));
    assert.ok(message.includes("Student name: Student Name"));
    assert.ok(message.includes("Contact number: +92 300 1234567"));
    assert.ok(message.includes("City / country: Chakdara, Pakistan"));
    assert.ok(message.includes("Message: Fees & schedule? اردو"));
  }
});

test("admission rejects missing or invalid required fields and overly long messages", () => {
  for (const changes of [{ fullName: " " }, { city: " " }, { phone: "abcdefghi" }, { phone: "+++1234" }, { studyOption: "Made-up course" }, { message: "a".repeat(1001) }]) {
    assert.throws(() => createAdmissionUrl({ ...values, ...changes }, "+92 323 8005530"), Error);
  }
  assert.throws(() => createAdmissionUrl(values, ""), /unavailable/);
  assert.ok(!new URL(createAdmissionUrl({ ...values, message: "" }, "+92 323 8005530")).searchParams.get("text").includes("Message:"));
});
