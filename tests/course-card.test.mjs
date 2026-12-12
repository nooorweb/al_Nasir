import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const source = await readFile(new URL("../utils/course-card.js", import.meta.url), "utf8");
const { courseCardDetails, courseMoney, courseMode, hostelTotal } = await import("data:text/javascript;base64," + Buffer.from(source).toString("base64"));

test("reference cards show the published full-day schedule and hostel charges", () => {
  const fullDay = courseCardDetails({ slug: "full-day-english", name: "Local English classes — full day", schedule: "Morning to night", fee: "3000", billing_basis: "monthly" });
  assert.equal(fullDay.bannerTitle, "Full-Day English");
  assert.equal(fullDay.bannerSubtitle, "Intensive Program");
  assert.equal(fullDay.metadataLabel, "Schedule");
  assert.equal(fullDay.metadataValue, "Full day");
  assert.equal(fullDay.timing, "Morning to night");
  assert.equal(fullDay.priceSuffix, "/mo");
  assert.equal(courseMoney(3000), "Rs. 3,000");
  const hostel = courseCardDetails({ is_hostel: true, fee: "5000", food_fee: "15000", rent_fee: "3000", schedule: "24-hour hostel study environment" });
  assert.equal(hostel.bannerTitle, "Hostel English Study");
  assert.equal(hostel.bannerSubtitle, "24/7 Immersion • Chakdara");
  assert.equal(hostel.metadataLabel, "Monthly Total");
  assert.equal(hostel.metadataValue, "Rs. 23,000");
  assert.equal(hostel.timing, "24-hour hostel environment");
});

test("unknown fees and schedules stay unannounced and hostel totals require every charge", () => {
  const unknown = courseCardDetails({ name: "Unannounced course", fee: null, billing_basis: "unannounced" });
  assert.equal(courseMoney(null), "To be announced");
  assert.equal(unknown.metadataValue, "To be announced");
  assert.equal(unknown.priceSuffix, "");
  assert.equal(hostelTotal({ fee: "5000", rent_fee: "3000", food_fee: null }), null);
  assert.equal(hostelTotal({ fee: "5000", rent_fee: "3000", food_fee: "" }), null);
  assert.equal(hostelTotal({ fee: "5000", rent_fee: "invalid", food_fee: "1000" }), null);
  assert.equal(hostelTotal({ fee: "1234.56", rent_fee: "3.14", food_fee: "23.55" }), 1261.25);
  assert.equal(courseCardDetails({ is_hostel: true, fee: null }).metadataValue, "To be announced");
});

test("new and edited courses retain their names, duration, billing basis and delivery mode", () => {
  const course = { name: "An edited practical course", duration: "5 weeks", fee: "11500.50", billing_basis: "package" };
  const details = courseCardDetails(course);
  assert.equal(details.bannerTitle, course.name);
  assert.equal(details.bannerSubtitle, "5 weeks");
  assert.equal(details.metadataLabel, "Duration");
  assert.equal(details.metadataValue, "5 weeks");
  assert.equal(details.priceSuffix, "/package");
  assert.equal(courseCardDetails({ ...course, billing_basis: "phase" }).priceSuffix, "/phase");
  assert.equal(courseCardDetails({ ...course, fee: "0", billing_basis: "monthly" }).priceSuffix, "/mo");
  assert.equal(courseMode("physical"), "Physical");
  assert.equal(courseMode("online"), "Online");
  assert.equal(courseMode("both"), "Online and physical");
});
