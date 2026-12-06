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

test("local alternatives retain the confirmed monthly fees and separate one-time admission", () => {
  assert.deepEqual(fees.groups.local.rows.map((row) => row.amount), [15000, 2000, 3000]);
  assert.equal(fees.groups.local.rows[0].frequency, "One-time");
  assert.equal(fees.groups.local.rows[1].detail, "Morning or afternoon");
  assert.equal(fees.groups.local.rows[1].frequency, "Per month");
  assert.equal(fees.groups.local.rows[2].frequency, "Per month");
  assert.equal(fees.groups.local.rows[2].detail, "Morning to night");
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
  assert.deepEqual([...routes].sort(), ["/", "/about", "/our-academy", "/hostel", "/courses", "/online-classes", "/female-classes", "/ielts", "/success-stories", "/gallery", "/contact", "/admission"].sort());
  const links = site.navigation.flatMap((item) => item.children || [item]);
  for (const link of [...links, ...site.programs, { href: site.ui.applyHref }, { href: site.ui.feesHref }]) {
    assert.ok(routes.includes(link.href.split("#")[0]), link.href);
  }
  assert.ok(Object.values(site.pages).every((page) => page.title && page.meta && page.description && page.paragraphs.length));
});

test("courses include every published fee category and replace the standalone fees page", () => {
  assert.deepEqual([...site.pages.courses.feeGroups].sort(), Object.keys(fees.groups).sort());
  assert.equal(Object.hasOwn(site.pages, "fees"), false);
  assert.equal(site.ui.feesHref, "/courses#fees");
  assert.ok(site.navigation.flatMap((item) => item.children || [item]).every((link) => link.href !== "/fees"));
});

test("client-provided contacts are published and unprovided details remain absent", () => {
  assert.equal(site.name, "Al-Nasr English Language Academy, Chakdara");
  assert.equal(site.goal, "Learn English, Build Confidence, and Speak Without Fear.");
  assert.equal(site.contact.whatsapp.replace(/\D/g, ""), "923238005530");
  assert.equal(site.contact.email, "alnasar609@gmail.com");
  assert.ok([site.contact.phone, site.contact.address, site.contact.map].every((value) => value === ""));
  assert.ok(Object.values(site.contact.socials).every((value) => value === ""));
  assert.match(site.pages.ielts.description, /launching IELTS preparation classes very soon, InshaAllah/);
  assert.equal(Object.hasOwn(fees.groups, "ielts"), false);
  assert.equal(site.pages.gallery.gallery, true);
  assert.equal(site.pages.stories.status, "Coming soon");
});

test("the supplied facilities, academy vision, female arrangements and IELTS details are all included", () => {
  const facilities = site.pages.hostel.sections.find((section) => section.heading === "Hostel facilities").items;
  assert.equal(facilities.length, 7);
  for (const phrase of ["24-hour English-speaking", "female students", "Comfortable hostel", "Daily English speaking", "Regular classes and activities", "supportive learning", "different cities of Pakistan"]) {
    assert.ok(facilities.some((item) => item.includes(phrase)), phrase);
  }
  assert.ok(site.pages.about.paragraphs.includes(site.vision));
  assert.ok(site.pages.home.paragraphs.includes(site.vision));
  assert.match(site.pages.about.paragraphs.join(" "), /across Pakistan.*physical and online/);
  assert.match(site.pages.female.paragraphs.join(" "), /separate classes.*proper learning arrangements/);
  assert.match(site.pages.female.paragraphs.join(" "), /comfortable, respectful and supportive/);
  assert.match(site.pages.female.paragraphs.join(" "), /Both physical and online/);
  const ielts = site.pages.ielts.sections;
  assert.equal(ielts[0].items.length, 5);
  assert.match(ielts[0].items.join(" "), /Professional guidance.*Speaking practice.*Listening, Reading and Writing.*Complete IELTS preparation support/);
  assert.equal(ielts[1].paragraphs[0], "The confirmed starting date will be announced in December, InshaAllah.");
  assert.match(fees.ieltsAnnouncement, /December, InshaAllah/);
  assert.deepEqual(fees.groups.kids.rows.map((row) => row.frequency), ["First 3 months", "Next 3 months", "Next 3 months", "Final 3 months"]);
  assert.ok(site.pages.online.paragraphs.some((paragraph) => paragraph.includes("different cities and countries")));
  assert.ok(site.pages.admission.sections.some((section) => section.heading === "Physical admissions"));
  assert.ok(site.pages.admission.sections.some((section) => section.heading === "Online admissions"));
  assert.ok(Object.hasOwn(site.contact.socials, "tiktok"));
});
