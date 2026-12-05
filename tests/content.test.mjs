import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

async function sourceModule(file) {
  const source = await readFile(new URL(file, import.meta.url), "utf8");
  return import(`data:text/javascript;base64,${Buffer.from(source).toString("base64")}`);
}

const { fees, formatFee } = await sourceModule("../data/fees.js");
const { site } = await sourceModule("../data/site.js");

test("hostel monthly total excludes the one-time admission charge", () => {
  assert.equal(fees.groups.hostel.monthlyTotal, 23000);
  assert.equal(fees.groups.hostel.rows.find((row) => row.label === "Admission").amount, 15000);
  assert.deepEqual(fees.groups.hostel.rows.filter((row) => row.frequency === "Per month").map((row) => row.amount), [3000, 15000, 5000]);
});

test("local study alternatives retain their distinct published monthly fees", () => {
  assert.deepEqual(fees.groups.local.rows.map((row) => row.amount), [15000, 2000, 3000]);
  assert.equal(fees.groups.local.rows[0].frequency, "One-time");
  assert.equal(fees.groups.local.rows[1].detail, "Morning or afternoon");
});

test("online and kids charges never acquire an admission fee or an invented amount", () => {
  assert.deepEqual(fees.groups.online.rows.map((row) => [row.label, row.amount]), [["2 months", 10000], ["3 months", 15000], ["6 months", 25000]]);
  for (const group of [fees.groups.online, fees.groups.kids]) {
    assert.equal(/admission/i.test(JSON.stringify(group)), false);
  }
  assert.deepEqual(fees.groups.kids.rows.map((row) => row.amount), [10000, null, null, null]);
  assert.ok(fees.groups.kids.rows.slice(1).every((row) => row.announcement === "To be announced"));
  assert.throws(() => formatFee(null), TypeError);
  assert.throws(() => formatFee(undefined), TypeError);
  assert.equal(formatFee(23000), "Rs. 23,000");
});

test("all requested routes are in the content source and navigation destinations exist", () => {
  const routes = Object.values(site.pages).map((page) => page.path);
  assert.deepEqual([...routes].sort(), ["/", "/about", "/our-academy", "/hostel", "/courses", "/fees", "/online-classes", "/female-classes", "/ielts", "/success-stories", "/gallery", "/contact", "/admission"].sort());
  const links = site.navigation.flatMap((item) => item.children || [item]);
  for (const link of [...links, ...site.programs, { href: site.ui.applyHref }]) {
    assert.ok(routes.includes(link.href.split("#")[0]), link.href);
  }
  assert.ok(Object.values(site.pages).every((page) => page.title && page.meta && page.description && page.paragraphs.length));
});

test("client-provided contacts are published and unprovided details remain absent", () => {
  assert.equal(site.name, "Al-Nasr English Language Academy, Chakdara");
  assert.equal(site.goal, "Learn English, Build Confidence, and Speak Without Fear.");
  assert.equal(site.contact.whatsapp.replace(/\D/g, ""), "923238005530");
  assert.equal(site.contact.email, "alnasar609@gmail.com");
  assert.ok([site.contact.phone, site.contact.address, site.contact.map].every((value) => value === ""));
  assert.ok(Object.values(site.contact.socials).every((value) => value === ""));
  assert.equal(site.pages.ielts.description, "Launching soon. Start date to be announced.");
  assert.equal(Object.hasOwn(fees.groups, "ielts"), false);
  assert.equal(site.pages.gallery.status, "Coming soon");
  assert.equal(site.pages.stories.status, "Coming soon");
});
