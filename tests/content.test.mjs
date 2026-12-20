import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
const source = await readFile(new URL("../data/site.js",import.meta.url),"utf8");
const {site}=await import("data:text/javascript;base64,"+Buffer.from(source).toString("base64"));
test("navigation destinations remain valid and the retired fees URL stays consolidated",()=>{
  const routes=Object.values(site.pages).map(p=>p.path);
  for(const link of [...site.navigation.flatMap(i=>i.children || [i]),...site.programs,{href:site.ui.applyHref},{href:site.ui.feesHref}])assert.ok(routes.includes(link.href.split("#")[0]),link.href);
  assert.equal(site.ui.feesHref,"/courses#fees");
  assert.ok(site.pages.home.highlights.length);
});
test("academy contact information and unconfirmed address remain intact",()=>{
  assert.equal(site.contact.whatsapp.replace(/\D/g,""),"923238005530");
  assert.equal(site.contact.email,"alnasar609@gmail.com");
  assert.equal(site.contact.address,"");
  assert.equal(site.contact.phone,"");
  const socials=site.contact.socials.map(item=>item.href);
  assert.deepEqual(socials,[
    "https://www.facebook.com/profile.php?id=61595069795141",
    "https://www.youtube.com/@Al-Nasr-eng7tn",
    "https://www.tiktok.com/@alnasr453",
    "https://www.tiktok.com/@alnasrvlogs",
  ]);
});
test("admission copy describes saved applications and IELTS has no stale launch announcement",()=>{
  assert.match(site.pages.admission.paragraphs.join(" "),/saved.*review/);
  assert.doesNotMatch(JSON.stringify(site.pages.ielts),/December|launching.*soon/i);
  assert.equal(site.pages.stories.status,"Coming soon");
});
