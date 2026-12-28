"use strict";
// Check the built data against the same rules the customer receives.
const fs=require("node:fs"),assert=require("node:assert/strict");
const data=fs.readFileSync(process.argv[2],"utf8"),prefix="window.LaneVehicles=";
assert(data.startsWith(prefix));
const directory=JSON.parse(data.slice(prefix.length).trim().replace(/;$/,""));
global.window={};
require("./public/market.js");
const {match}=window.LaneMarket;
for(const [market,years] of Object.entries(directory)){
 const count={specific:0,monitor:0,brand:0,manual:0};
 const seen=new Set(),makes=new Set();
 for(const [year,brands] of Object.entries(years))for(const [make,rows] of Object.entries(brands)){
  for(const [model,engine,gear,drive,kind] of rows){
   const key=JSON.stringify([year,make,model,engine,gear,drive]);
   assert(!seen.has(key),"Ambiguous configuration "+key);seen.add(key);
   const result=match({market,year:+year,make,model,engine,gear,drive,kind});
   const {rules,sources,scope}=result;
   assert(Object.hasOwn(count,scope));
   count[scope]++;
   if(scope!=="manual"){
    makes.add(make);assert(sources.length>0&&Object.keys(rules).length>0);
   }else assert.equal(Object.keys(rules).length,0);
   assert(sources.every(url=>url.startsWith("https://")));
   if(kind==="BEV"||kind==="FCEV")assert(!rules.oil&&!rules.oilLimit&&!rules.plug&&!rules.air,"Unexpected engine rule "+key);
   for(const pair of Object.values(rules))assert([2,4].includes(pair.length)&&pair.every(n=>Number.isInteger(n)&&n>=0)&&pair.some(Boolean));
  }
 }
 console.log("Lane catalogue scopes",market,JSON.stringify(count),Array.from(makes).sort().join("/"));
}
