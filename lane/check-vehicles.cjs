"use strict";
// Check the built data against the same rules the customer receives.
const fs=require("node:fs"),assert=require("node:assert/strict");
const data=fs.readFileSync(process.argv[2],"utf8"),prefix="window.LaneVehicles=";
assert(data.startsWith(prefix));
const directory=JSON.parse(data.slice(prefix.length).trim().replace(/;$/,""));
global.window={};
require("./public/mazda.js");
for(const name of ["toyota-ca.js","schedule-jp.js","schedule-eu.js","schedule-us.js","schedule-kr.js"])require("./public/"+name);
require("./public/market.js");
const byModel=q=>q.replace(/ (PHEV|Hybrid|RF)$/i,"").replace(/[^a-z0-9]/gi,"").toLowerCase();
const {match}=window.LaneMarket;
require("./check-intervals.cjs")(window);
// Independent, immutable inventory of the 14,496 manual-only entries at 99f266f.
// Missing listings and generic brand links both count against that original total.
const inventory=fs.readFileSync(require("node:path").join(__dirname,"unverified-v17.psv"),"utf8").trimEnd().split("\n").map(l=>l.split("|"));
const pool=new Map();
let total=0;
for(const [market,make,model,engine,gear,drive,kind,years] of inventory){
 if(!pool.has(market))pool.set(market,new Set());
 const keys=pool.get(market);
 for(const yy of years.split(",")){
  keys.add([make,model,engine,gear,drive,kind,2000+Number(yy)].join("|"));total++;
 }
}
assert.equal(total,14496);
assert.deepEqual(["CA","US","MX"].map(m=>pool.get(m).size),[6755,6882,859]);
for(const m of pool.keys())assert(directory[m],"Missing market "+m);
for(const [market,years] of Object.entries(directory)){
 const pending=new Set(pool.get(market)),outcomes=new Map(),limited=new Map();
 const progress={specific:0,monitorWithLimit:0,monitorOnly:0,brand:0,manual:0};
 function report(make,model,engine,gear,drive,kind,year,scope,rules){
  // Match corrected catalogue fields to the original identifiers for counting only.
  if(market==="CA"&&make==="Mercedes-Benz"&&model==="CL 65 AMG"&&+year===2005&&gear==="A5"){
   assert.equal(engine,"6.0 L · 12 cyl");
   engine="5.5 L · 12 cyl";
  }
  if(market==="US"&&make==="Bugatti"&&model==="Veyron"&&[2006,2008].includes(+year)){
   assert(/7/.test(gear),"Veyron requires a seven-speed transmission");
   gear="Automatic (S6)";
  }
  // The pre-fix PHEV import placed motor kW and cylinder count in the
  // displacement and gearbox columns. Compare using the old identity only here.
  if(market==="CA"&&kind==="PHEV"&&engine.endsWith(" kW")){
   gear=engine.match(/(\d+) cyl/)?.[1]||"";
   engine=engine.match(/(\d+) kW$/)[1]+" L · "+(/Turbo/.test(engine)?"Turbo · ":"")+"PHEV";
  }
  // Original CONUEE records omitted numeric engine fields. Require every newly
  // distinguished variant to be covered before retiring the original listing.
  if(market==="MX"){
   // Only the original snapshot misidentified the Honda PRIME trim as a plug-in.
   if(make==="Honda"&&/^PRIME(?: CVT)?$/.test(model))kind="PHEV";
   if(+year===2025&&(make==="Jaguar"||make==="Land Rover")&&kind==="HEV"&&/MHEV$/.test(model)&&!model.startsWith("NEW "))kind="BEV";
   engine=kind;
  }
  const id=[make,model,engine,gear,drive,kind,year].join("|");
  if(!pool.get(market).has(id))return;
  pending.delete(id);
  const type=scope==="monitor"?(Object.values(rules).some(x=>x.some(Boolean))?"monitorWithLimit":"monitorOnly"):scope;
  const rank=["specific","monitorWithLimit","monitorOnly","brand","manual"];
  if(scope==="specific"){
   // A normal and severe interval for the same task still count as one service.
   const items=new Set(Object.keys(rules).filter(k=>Array.isArray(rules[k])&&rules[k].some(Boolean)).map(k=>k.replace(/Severe$/,"")));
   if(items.size===1)limited.set(id,items.values().next().value);
  }
  const old=outcomes.get(id);
  if(!old||rank.indexOf(old)<rank.indexOf(type))outcomes.set(id,type);
 }
 // Track all Toyota configurations, including the brand-only reminders
 // that predate the original manual-only inventory. No user data involved.
 const toyota={total:0,specific:0,monitor:0,brand:0,manual:0,visitOnly:0,oilOnly:0,checklists:0,specificChecklists:0,generalChecklists:0,dealerGuidance:0,trimOptions:0};
 const toyotaModels={},transmissions=new Set();
 const count={specific:0,monitor:0,brand:0,manual:0};
 // Count actual interval availability separately from the source classification.
 const numeric={specific:0,monitor:0,brand:0};
 function recordIntervals(scope,rules){
  if(scope==="manual")return;
  if(Object.values(rules).some(a=>Array.isArray(a)&&a.some(t=>t>0)))numeric[scope]++;
 }
 const seen=new Set(),makes=new Set(),gaps={};
 const families=new Map(),byBrand=new Map();
 // Only government catalogue data. Never reads a driver's selections or service history.

 function missing(make,model,year,kind,engine,gear,drive){
  gaps[make]=(gaps[make]||0)+1;
  const name=model.toUpperCase().replace(/\b(?:AWD|4WD|2WD|RWD|FWD|4X4|4X2)\b/g,"").replace(/\s+/g," ").trim();
  const id=make+" "+name+(kind?" "+kind:"");
  const item=families.get(id)||{years:new Set(),n:0};
  item.years.add(+year);item.n++;families.set(id,item);
  if(!byBrand.has(make))byBrand.set(make,new Map());
  const byYear=byBrand.get(make);byYear.set(+year,(byYear.get(+year)||0)+1);
 }
 const pairs={};let paired=0;
 function checkComparisons(r){
  const compared=window.LaneMarket.comparisons(r,directory);
  if(Object.keys(compared).length)paired++;
  for(const [id,peer] of Object.entries(compared)){
   assert(market!=="MX"&&peer.market===(market==="CA"?"US":"CA"));
   assert(peer.source.startsWith("https://")&&peer.rule.some(Boolean));
   pairs[id]=(pairs[id]||0)+1;
  }
 }
 const curated=market==="CA"?window.LaneMazda.rows:[];
 for(const r of curated){
  const car={...r,market:"CA",make:"Mazda",kind:r.engine.includes("PHEV")?"PHEV":r.engine.includes("MHEV")?"HEV":""};
  const result=r.verified?{rules:window.LaneMazda.profiles[r.profile],scope:"specific",sources:r.sources}:match(car);
  const {rules,scope,sources}=result;
  report("Mazda",r.model,r.engine,r.gear,r.drive,"",r.year,scope,rules);
  if(scope!=="manual"){
   assert(sources[0].startsWith("https://")&&Object.keys(rules).length);
   checkComparisons(r.verified?r:{...car,...result});
   recordIntervals(scope,rules);
  }else missing("Mazda",r.model,r.year,"",r.engine,r.gear,r.drive);
  count[scope]++;
 }
 for(const [year,brands] of Object.entries(years))for(const [make,rows] of Object.entries(brands)){
  for(const [model,engine,gear,drive,kind] of rows){
   const key=JSON.stringify([year,make,model,engine,gear,drive]);
   assert(!seen.has(key),"Ambiguous configuration "+key);seen.add(key);
   if(make==="Mazda"&&curated.some(r=>r.year===+year&&byModel(model.replace(/ (?:4WD|AWD|2WD|FWD|RWD|GT|Turbo|4-Door|5-Door|4DR|5DR|Sport)\b.*$/i,"").replace(/^Mazda(?=\d)/i,""))===byModel(r.model.replace(/^Mazda(?=\d)/i,""))))continue;
   if(gear&&window.LaneMarket.transmission(gear)==="unknown")transmissions.add(gear);
   const result=match({market,year:+year,make,model,engine,gear,drive,kind});
   const {rules,sources,scope}=result;
   if(make==="Toyota"){
    toyota.total++;toyota[scope]++;
    const ids=Object.keys(rules);
    if(ids.length===1&&ids[0]==="visit")toyota.visitOnly++;
    if(rules.oil&&ids.every(k=>["visit","oil","oilSevere"].includes(k)))toyota.oilOnly++;
    if(result.dealerGuide)toyota.dealerGuidance++;
    if(result.toyotaCycle){
     toyota.checklists++;
     if(scope==="specific")toyota.specificChecklists++;else toyota.generalChecklists++;
     assert(rules.visit?.[0]>0&&ids.some(k=>!["visit","oil","oilSevere"].includes(k)),"Empty Toyota checklist "+key);
     if(result.toyotaMenu)assert(result.sources[0].includes("maintenance-id-"+result.toyotaMenu+"."),"Menu source "+key);
     if(kind==="BEV")assert(!rules.oil&&!rules.air&&!rules.plug,"EV with engine work "+key);
    }
    if(market==="CA"){
     const vehicle={market,year:+year,make,model,engine,gear,drive,kind};
     for(const grade of window.LaneToyotaCA.grades(vehicle)){
      const exact=match({...vehicle,grade});
      assert(exact.toyotaMenu&&exact.scope==="specific"&&exact.sources[0].includes("maintenance-id-"+exact.toyotaMenu+"."),"Trim source "+key);
      if(kind==="BEV")assert(!exact.rules.oil&&!exact.rules.air&&!exact.rules.plug);
      toyota.trimOptions++;
     }
    }
    if(market==="CA"&&!result.toyotaCycle&&scope!=="monitor"){
     (toyotaModels[year]||=[]).push([model,engine,gear,drive,kind]);
    }
   }
   for(const [id,marks] of Object.entries(result.marks||{})){
    assert(marks.length&&rules[id]&&marks[0].every((v,i)=>v===rules[id][i]),"First mark "+key+" "+id);
    assert(marks.every((p,i)=>p.length===2&&p.some(Boolean)&&p.every((v,j)=>Number.isInteger(j?v*4:v)&&v>=0&&(!i||v>marks[i-1][j]||v===0&&marks[i-1][j]===0))),"Invalid milestones "+key+" "+id);
   }
   if(scope!=="manual")checkComparisons({market,year:+year,make,model,engine,gear,drive,kind,...result});
   assert(Object.hasOwn(count,scope));
   report(make,model,engine,gear,drive,kind,year,scope,rules);
   // Keep both original audit IDs. The duplicate can only be satisfied
   // by an actual matching Buick schedule, never by dropping a BAIC row.
   if(market==="MX"&&+year===2026&&make==="Buick"&&/^(?:ENCLAVE [BP]|ENCORE GX [FG]|ENVISION [FG]|ENVISTA [DU])$/.test(model)){
    report("Baic",model,engine,gear,drive,kind,year,scope,rules);
   }
   count[scope]++;
   recordIntervals(scope,rules);
   if(scope!=="manual"){
    makes.add(make);assert(sources.length>0&&(Object.keys(rules).length>0||scope==="monitor"&&result.advice),"Schedule details "+key);
   }else{assert.equal(Object.keys(rules).length,0);missing(make,model,year,kind,engine,gear,drive)}
   assert(sources.every(url=>url.startsWith("https://")),"Source "+key+JSON.stringify(sources));
   if(kind==="BEV"||kind==="FCEV")assert(!rules.oil&&!rules.oilLimit&&!rules.plug&&!rules.air,"Unexpected engine rule "+key);
   for(const pair of Object.values(rules))assert([2,4].includes(pair.length)&&pair.every((n,i)=>Number.isFinite(n)&&n>=0&&Number.isInteger(i%2?n*4:n))&&pair.some(Boolean),"Invalid interval "+key+" "+JSON.stringify(pair));
  }
 }
 assert.equal(Object.values(gaps).reduce((a,b)=>a+b,0),count.manual);
 const sorted=Object.entries(gaps).sort((a,b)=>b[1]-a[1]);
 for(const type of outcomes.values())progress[type]++;
 assert.equal(Object.values(progress).reduce((a,b)=>a+b,0)+pending.size,pool.get(market).size);
 const single={};
 for(const [id,item] of limited)if(outcomes.get(id)==="specific")single[item]=(single[item]||0)+1;
 const oneService=Object.values(single).reduce((total,n)=>total+n,0);
 assert(oneService<=progress.specific);
 console.log("Lane transmission review",market,JSON.stringify([...transmissions]));
 console.log("Lane Toyota coverage",market,JSON.stringify(toyota));
 for(const [year,models] of Object.entries(toyotaModels))console.log("Lane Toyota review",year,JSON.stringify(models));
 console.log("Lane single item",market,JSON.stringify(single));
 console.log("Lane original backlog",market,JSON.stringify({...progress,oneService,rotationOnly:single.rotate||0,absent:pending.size,remaining:progress.brand+progress.manual+pending.size}));
 console.log("Lane outstanding",market,JSON.stringify(sorted));
 for(const [brand,n] of sorted)if(n>=25){
  const row=byBrand.get(brand);
  console.log("Lane missing years",market,brand,Array.from(row).sort(([a],[b])=>a-b).map(([y,v])=>y%100+"="+v).join(","));
 }
 for(let i=0,top=[...families].sort((a,b)=>b[1].n-a[1].n).slice(0,120);i<top.length;i+=15){
  console.log("Lane gap groups",market,i,JSON.stringify(top.slice(i,i+15).map(([k,v])=>[k,v.n,[...v.years].sort().map(y=>y%100).join(",")])));
 }
 console.log("Lane intervals by scope",market,JSON.stringify(numeric));
 console.log("Lane market comparisons",market,paired,JSON.stringify(pairs));
 console.log("Lane planner coverage",market,JSON.stringify(count),Array.from(makes).sort().join("/"));
}
