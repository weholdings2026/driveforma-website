"use strict";
const fs = require("node:fs");
const assert = require("node:assert/strict");
const files = fs.readdirSync("public").sort();
assert.deepEqual(files, ["advisor.html", "index.html", "moved.js", "robots.txt"]);
const read = name => fs.readFileSync("public/"+name,"utf8");
assert(read("advisor.html").includes("This link has been retired."));
assert(!read("advisor.html").includes("<script"));
assert(read("index.html").includes('src="/moved.js"'));
const run=new Function("window","document",read("moved.js"));
for (const hash of ["#2E25M9FRK3","#2T23M5KT2","#2S25M9FRK3",""]) {
  let to;
  const a = {};
  run({location:{hash,replace:url=>{to=url}}},{getElementById:id=>a});
  assert.equal(to,"https://driveforma.ai/lane"+hash);
  assert.equal(a.href,to);
}
console.log("Customer bookmarks and retired advisor URL verified.");
