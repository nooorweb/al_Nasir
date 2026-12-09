import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
const source = await readFile(new URL("../utils/admission.js",import.meta.url),"utf8");
const { admissionPayload } = await import("data:text/javascript;base64,"+Buffer.from(source).toString("base64"));
const course = { id:9,mode:"both",is_active:true,available_seats:null,fee:"10000.00" };
const values = { full_name:"Student Name",phone:"+92 300 1234567",city:"Chakdara",mode:"online",notes:"A question & اردو",fee:"1",discount:"99999" };
test("admission submits the selected course and mode without accepting client prices",()=>{
  assert.deepEqual(admissionPayload(values,course),{full_name:"Student Name",phone:"+92 300 1234567",city:"Chakdara",mode:"online",notes:"A question & اردو",course_id:9,email:null});
  assert.equal(admissionPayload({...values,mode:"physical"},course).mode,"physical");
});
test("admission rejects unavailable courses, unsupported modes and invalid applicant details",()=>{
  for(const changes of [{full_name:" "},{city:" "},{phone:"+++++++"},{phone:"1234567890123456"},{mode:"unknown"},{notes:"x".repeat(2001)}])assert.throws(()=>admissionPayload({...values,...changes},course));
  assert.throws(()=>admissionPayload(values,{...course,is_active:false}));
  assert.throws(()=>admissionPayload(values,{...course,available_seats:0}));
  assert.throws(()=>admissionPayload(values,{...course,mode:"physical"}));
  assert.throws(()=>admissionPayload(values,null));
});
