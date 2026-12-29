"use strict";
// Usage: node lane/audit.cjs public/lane/vehicles.js coverage.csv
// This temporary report contains public catalogue configurations only.
// Never execute a downloaded vehicle directory as JavaScript.
const fs = require("node:fs");
const assert = require("node:assert/strict");
const prefix = "window.LaneVehicles=";
const raw = fs.readFileSync(process.argv[2], "utf8");
assert(raw.startsWith(prefix));
const fleet = JSON.parse(raw.slice(prefix.length).trim().replace(/;$/, ""));
global.window = {};
for (const name of ["mazda","toyota-ca","schedule-jp","schedule-eu","schedule-us","schedule-kr","market"]) {
  require("./public/" + name + ".js");
}
const {LaneMazda, LaneMarket, LaneToyotaCA} = window;
const byModel = q => q.replace(/ (PHEV|Hybrid|RF)$/i,"").replace(/[^a-z0-9]/gi,"").toLowerCase();
const clean = q => byModel(q.replace(/^Mazda(?=\d)/i,""));
const covered = (year, name) => LaneMazda.rows.some(r => r.year === year &&
  clean(name.replace(/ (?:4WD|AWD|2WD|FWD|RWD|GT|Turbo|4-Door|5-Door|4DR|5DR|Sport)\b.*$/i,"")) === clean(r.model));
const byMake = new Map(), totals = new Map();
const columns = ["market","year","make","model","engine","transmission","drive","fuel","coverage","individual services","grade options","source","rules","finite milestones","visit counts","other sources"];
const quote = v => '"' + String(v ?? "").replace(/^[=+@-]/,"'$&").replace(/"/g,'""') + '"';
const csv = [columns.join(",")];
function add(map,key,bucket) {
  if (!map.has(key)) map.set(key,{total:0,multiple:0,single:0,visit:0,monitorLimits:0,monitorOnly:0,general:0,manual:0});
  const counts=map.get(key);
  counts.total++;
  counts[bucket]++;
}
function record(r, match) {
  const {scope,sources,rules={},visits,marks} = match;
  if(r.market==="CA"&&r.make==="Mazda"&&scope==="manual")console.log("Canadian Mazda pending",r.year,r.model,r.engine,r.gear,r.drive,r.kind);
  const ids = new Set([...Object.keys(rules),...Object.keys(visits||{})]
    .filter(k=>k!=="visit" && !/(Other|Green|Electric|E85|Load|Severe)$/.test(k)));
  const bucket = scope==="manual"?"manual":scope==="brand"?"general":scope==="monitor"?
    (Object.keys(rules).length?"monitorLimits":"monitorOnly"):ids.size>1?"multiple":ids.size?"single":"visit";
  if(scope!=="manual")assert(sources[0]?.startsWith("https://"));
  add(totals,r.market,bucket);
  add(byMake,r.market+" "+r.make,bucket);
  const options=LaneToyotaCA.grades(r);
  csv.push([r.market,r.year,r.make,r.model,r.engine,r.gear,r.drive,r.kind,bucket,ids.size,options.join(" / "),sources[0],
    JSON.stringify(rules),JSON.stringify(marks||{}),JSON.stringify(visits||{}),sources.slice(1).join(" ")].map(quote).join(","));
}
for(const r of LaneMazda.rows){
  const car={...r,market:"CA",make:"Mazda",kind:r.engine.includes("PHEV")?"PHEV":r.engine.includes("MHEV")?"HEV":""};
  record(car,r.verified?{rules:LaneMazda.profiles[r.profile],scope:"specific",sources:r.sources,visits:r.visits}:LaneMarket.match(car));
}
for (const [market, years] of Object.entries(fleet)) {
  for (const [y, makes] of Object.entries(years)) for (const [make, rows] of Object.entries(makes)){
    for(const [model,engine,gear,drive,kind] of rows) {
      if(market==="CA" && make==="Mazda" && covered(+y,model))continue;
      const r = {market,year:+y,make,model,engine,gear,drive,kind};
      record(r,LaneMarket.match(r));
    }
  }
}
fs.writeFileSync(process.argv[3],csv.join("\r\n")+"\r\n");
const summary=["## Lane coverage by public catalogue configuration","",
  "Multiple means two or more individual service types in a specific profile. It does not imply an exhaustive service booklet. Single-service and visit-only profiles, monitor-driven schedules, general reminders and manual-only entries are counted separately. Optional grades do not inflate row totals.","",
  "|Market / make|Total|Multiple|Single|Visit only|Monitor with limits|Monitor only|General|Manual only|",
  "|:--|--:|--:|--:|--:|--:|--:|--:|--:|"];
const table=(key,c)=>summary.push("|"+key.replace(/\|/g," ")+"|"+Object.values(c).join("|")+"|");
const labels=[];
for (const [region,c] of [...totals].sort()) {
  assert.equal(c.total,Object.values(c).slice(1).reduce((a,b)=>a+b,0));
  table(region,c);
  labels.push(region+" "+Object.values(c).join("-"));
  for (const [key,row] of [...byMake].sort())if(key.startsWith(region+" "))table(key,row);
}
console.log(summary.join("\n"));
if(process.env.GITHUB_STEP_SUMMARY)fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY,summary.join("\n")+"\n");
if(process.env.GITHUB_OUTPUT)fs.appendFileSync(process.env.GITHUB_OUTPUT,"counts="+labels.join(" / ")+"\n");
