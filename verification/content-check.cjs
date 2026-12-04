const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const crypto = require("node:crypto");
const babel = require("next/dist/compiled/babel/core");

const root = path.resolve(__dirname, "..");
const baselinePath = path.join(__dirname, "content-baseline.json");
const contentKeys = new Set([
  "title", "label", "description", "subtitle", "placeholder", "alt", "content",
  "name", "role", "bio", "company", "quote", "position", "education", "badge", "text",
]);
const normalize = (value) => value.replace(/&amp;/g, "&").replace(/&apos;|&#39;/g, "'")
  .replace(/&quot;/g, '"').replace(/\s+/g, " ").trim();

function files(folder) {
  return fs.readdirSync(folder, { withFileTypes: true }).flatMap((entry) => {
    const filename = path.join(folder, entry.name);
    return entry.isDirectory() ? files(filename) : /\.(js|jsx|tsx)$/.test(filename) ? [filename] : [];
  });
}

function snapshot() {
  const phrases = {};
  for (const folder of ["pages", "components", "data"]) {
    for (const filename of files(path.join(root, folder))) {
      const source = fs.readFileSync(filename, "utf8");
      const ast = babel.parseSync(source, {
        babelrc: false, configFile: false, sourceType: "unambiguous",
        parserOpts: { plugins: ["jsx", ...(filename.endsWith(".tsx") ? ["typescript"] : [])] },
      });
      const add = (value) => {
        const phrase = normalize(value);
        if (phrase) phrases[phrase] = (phrases[phrase] || 0) + 1;
      };
      babel.traverse(ast, {
        JSXText(p) { add(p.node.value); },
        StringLiteral(p) {
          const parent = p.parent;
          if (parent.type === "JSXAttribute" && contentKeys.has(parent.name.name)) add(p.node.value);
          if (parent.type === "ObjectProperty" && parent.value === p.node && contentKeys.has(parent.key.name)) add(p.node.value);
        },
      });
    }
  }
  return {
    phrases,
    routes: files(path.join(root, "pages")).map((f) => path.relative(root, f)).sort(),
    courseDataSha256: crypto.createHash("sha256").update(fs.readFileSync(path.join(root, "data/courses.js"))).digest("hex"),
  };
}

const current = snapshot();
if (process.argv.includes("--record")) {
  fs.writeFileSync(baselinePath, JSON.stringify(current, null, 2));
  console.log("Recorded existing content, page files, and course/fee data.");
} else {
  const baseline = JSON.parse(fs.readFileSync(baselinePath, "utf8"));
  assert.deepEqual(current.routes, baseline.routes, "Page/route files changed");
  assert.equal(current.courseDataSha256, baseline.courseDataSha256, "Course/fee data changed");
  const missing = Object.entries(baseline.phrases).filter(([phrase, count]) => (current.phrases[phrase] || 0) < count);
  assert.deepEqual(missing, [], "Existing content was removed or changed");
  console.log("PASS: existing content phrases, route files, and course/fee data are preserved.");
}
