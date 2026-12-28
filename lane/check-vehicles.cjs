"use strict";
// Check the built data against the same rules the customer receives.
const fs=require("node:fs"),assert=require("node:assert/strict");
const data=fs.readFileSync(process.argv[2],"utf8"),prefix="window.LaneVehicles=";
assert(data.startsWith(prefix));
const directory=JSON.parse(data.slice(prefix.length).trim().replace(/;$/,""));
global.window={};
require("./public/mazda.js");
for(const name of ["schedule-jp.js","schedule-eu.js","schedule-us.js","schedule-kr.js"])require("./public/"+name);
require("./public/market.js");
const byModel=q=>q.replace(/ (PHEV|Hybrid|RF)$/i,"").replace(/[^a-z0-9]/gi,"").toLowerCase();
const {match}=window.LaneMarket;
for(const [market,years] of Object.entries(directory)){
 const count={specific:0,monitor:0,brand:0,manual:0};
 const seen=new Set(),makes=new Set(),gaps={};
 const curated=market==="CA"?window.LaneMazda.rows:[];
 for(const r of curated)count[r.verified?"specific":"manual"]++;
 for(const [year,brands] of Object.entries(years))for(const [make,rows] of Object.entries(brands)){
  for(const [model,engine,gear,drive,kind] of rows){
   const key=JSON.stringify([year,make,model,engine,gear,drive]);
   assert(!seen.has(key),"Ambiguous configuration "+key);seen.add(key);
   if(make==="Mazda"&&curated.some(r=>r.year===+year&&byModel(model.replace(/ (?:4WD|AWD|2WD|FWD|RWD|GT|Turbo|4-Door|5-Door|4DR|5DR|Sport)\b.*$/i,"").replace(/^Mazda(?=\d)/i,""))===byModel(r.model.replace(/^Mazda(?=\d)/i,""))))continue;
   const result=match({market,year:+year,make,model,engine,gear,drive,kind});
   const {rules,sources,scope}=result;
   assert(Object.hasOwn(count,scope));
   count[scope]++;
   if(scope!=="manual"){
    makes.add(make);assert(sources.length>0&&(Object.keys(rules).length>0||scope==="monitor"&&result.advice),"Schedule details "+key);
   }else{assert.equal(Object.keys(rules).length,0);gaps[make]=(gaps[make]||0)+1}
   assert(sources.every(url=>url.startsWith("https://")),"Source "+key+JSON.stringify(sources));
   if(kind==="BEV"||kind==="FCEV")assert(!rules.oil&&!rules.oilLimit&&!rules.plug&&!rules.air,"Unexpected engine rule "+key);
   for(const pair of Object.values(rules))assert([2,4].includes(pair.length)&&pair.every(n=>Number.isInteger(n)&&n>=0)&&pair.some(Boolean),"Invalid interval "+key+" "+JSON.stringify(pair));
  }
 }
 console.log("Lane outstanding",market,JSON.stringify(Object.entries(gaps).sort((a,b)=>b[1]-a[1]).slice(0,15)));
 console.log("Lane planner coverage",market,JSON.stringify(count),Array.from(makes).sort().join("/"));
}
