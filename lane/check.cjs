// Compatibility site. Only publish the legacy customer guide and a retirement notice.
const fs = require("node:fs");
const keep = new Set(["index.html","guide.js","illustrations.js","catalogue.js","guide.css","mark.svg","robots.txt","advisor.html","new-path.html","new-path.js"]);
for(const name of fs.readdirSync("public")) {
 if (!keep.has(name)) fs.unlinkSync("public/"+name);
}
for(const name of keep) if(!fs.statSync("public/"+name).size) throw new Error("Missing "+name);
if(/advisor\.js|id="paste-open"/.test(fs.readFileSync("public/advisor.html","utf8"))) throw Error("Old advisor route must remain retired");
