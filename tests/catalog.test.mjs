import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const source = await readFile(new URL("../utils/catalog-server.js", import.meta.url), "utf8");
const { catalogRequest, catalogPageProps } = await import("data:text/javascript;base64," + Buffer.from(source).toString("base64"));

test("catalog chooses the production backend, respects overrides and never caches course data", async t => {
  const previous = { fetch: globalThis.fetch, environment: process.env.NODE_ENV, base: process.env.ALNASR_API_URL };
  t.after(() => {
    globalThis.fetch = previous.fetch;
    for (const [key, value] of [["NODE_ENV", previous.environment], ["ALNASR_API_URL", previous.base]]) {
      if (value === undefined) delete process.env[key]; else process.env[key] = value;
    }
  });
  let request;
  globalThis.fetch = async (url, options) => { request = { url, ...options }; return Response.json([{ id: 1, name: "Current course" }]); };
  delete process.env.ALNASR_API_URL;
  process.env.NODE_ENV = "production";
  assert.deepEqual(await catalogPageProps(), { props: { catalog: [{ id: 1, name: "Current course" }] } });
  assert.equal(request.url, "https://api.alnasrenglishacademy.com/api/courses");
  assert.equal(request.cache, "no-store");
  assert.equal(request.headers.Accept, "application/json");
  process.env.NODE_ENV = "development";
  await catalogRequest();
  assert.equal(request.url, "http://127.0.0.1:8000/api/courses");
  process.env.ALNASR_API_URL = "https://custom.example/api///";
  await catalogRequest("courses/practice");
  assert.equal(request.url, "https://custom.example/api/courses/practice");
  globalThis.fetch = async () => Response.json({ message: "Unavailable" }, { status: 503 });
  assert.deepEqual(await catalogPageProps(), { props: { catalog: null, catalogError: true } });
  globalThis.fetch = async () => { throw new Error("Connection failed"); };
  assert.deepEqual(await catalogPageProps(), { props: { catalog: null, catalogError: true } });
});
