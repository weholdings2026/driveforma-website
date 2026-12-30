"use strict";
// Cross-market, model year, powertrain and first-service regressions.
// Runs against the same loaded resolver as the catalogue validator.
module.exports=({LaneMarket})=>{
 const assert=require("node:assert/strict");
 const get=(market,year,make,model,engine="",gear="",kind="",drive="")=>
  LaneMarket.match({market,year,make,model,engine,gear,kind,drive});
 const forester=y=>get("CA",y,"Subaru","Forester AWD","2.5 L · 4 cyl","AV8","","AWD");
 const newer=forester(2026),older=forester(2025);
 assert.deepEqual(newer.rules.rotate,[10000,6]);
 assert.deepEqual(newer.rules.oilSevere,[5000,3]);
 assert.deepEqual(newer.rules.brakeFluid,[50000,30]);
 assert.deepEqual(older.rules.rotate,[20000,12]);
 assert.deepEqual(older.marks.brakeFluid,[[60000,36]]);
 assert.notEqual(older.sources[0],newer.sources[0]);
 const hybrid=get("CA",2026,"Subaru","Forester Hybrid AWD","2.5 L · 4 cyl","AV6","HEV","AWD");
 assert.deepEqual(hybrid.rules.inverter,[220000,132,120000,72]);
 assert(!hybrid.rules.brakeFluid);
 const lex=get("CA",2025,"Lexus","NX 350 AWD","2.4 L · 4 cyl","AS8","","AWD");
 assert.equal(lex.scope,"brand");
 assert.deepEqual(lex.rules.brakes,[8000,6,0,0]);
 const mazda=get("MX",2025,"Mazda","MAZDA3 SEDAN","2.5 L · 4 cyl","Automática");
 assert.deepEqual(mazda.rules.oil,[10000,6]);
 assert.deepEqual(mazda.rules.oilSevere,[5000,3]);
 assert.deepEqual(mazda.rules.fuelFilter,[60000,0]);
 assert.equal(mazda.visits.brakeFluid,4);
 assert.equal(mazda.visits.air,2);
 assert(!mazda.rules.plug);
 const onix=gear=>get("MX",2026,"Chevrolet","ONIX B","1.0 L",gear);
 assert.deepEqual(onix("Automática").rules.at,[72000,0]);
 assert(!onix("Manual").rules.at);
 assert.deepEqual(onix("Manual").rules.rotate,[10000,12]);
 assert.deepEqual(onix("Manual").rules.visit,[6000,6]);
 const aveo=(y,gear)=>get("MX",y,"Chevrolet","AVEO C","1.5 L",gear);
 assert.deepEqual(aveo(2025,"Cvt").rules.brakeFluid,[0,36]);
 assert.deepEqual(aveo(2025,"Cvt").rules.at,[60000,0]);
 assert.deepEqual(aveo(2025,"Manual").rules.mt,[6000,0,24000,0]);
 assert.deepEqual(aveo(2025,"Manual").rules.oil,[6000,6,12000,12]);
 assert.deepEqual(aveo(2026,"Manual").rules.oil,[6000,6,0,0]);
 assert(!aveo(2026,"Manual").rules.mt);
 const ev=get("US",2025,"Kia","EV9 AWD","BEV","Automatic","BEV","AWD");
 assert.deepEqual(ev.rules.brakeFluid,[48000,48]);
 assert.deepEqual(ev.rules.coolEV,[120000,120,24000,24]);
 assert(!ev.rules.oil&&!ev.rules.plug);
 for(const row of window.LaneMazda.rows.filter(r=>!r.verified&&r.year===2027)){
  const r=LaneMarket.match({...row,market:"CA",make:"Mazda",kind:row.engine.includes("PHEV")?"PHEV":row.engine.includes("MHEV")?"HEV":""});
  if(["CX-70","CX-90"].includes(row.model)){
   assert.equal(r.scope,"specific");
   assert.deepEqual(r.rules.plug,[row.engine.includes("PHEV")?120000:64000,0]);
   assert.deepEqual(r.rules.coolEV,[192000,180,96000,60]);
   assert.deepEqual(r.rules.cool,[192000,120,96000,60]);
   assert.equal(r.visits.brakeFluid,2);
  }else if(["MX-5","MX-5 RF","CX-30"].includes(row.model)){
   assert.equal(r.scope,"brand");assert(!r.rules.oil);
  }
 }
 const cx=get("CA",2026,"Mazda","CX-50 Hybrid 4WD","2.5 L · 4 cyl · HEV","AV","HEV","4WD");
 assert.deepEqual(cx.rules.plug,[192000,0]);
 assert.deepEqual(cx.rules.coolEV,[240000,0,80000,0]);
 assert.deepEqual(cx.rules.cool,[160000,0,80000,0]);
 assert.deepEqual(get("CA",2011,"BMW","335is","3.0 L · 6 cyl","M6").rules.plug,[75000,0]);
 assert.deepEqual(get("CA",2011,"BMW","328i","3.0 L · 6 cyl","M6").rules.plug,[100000,0]);
 assert(!get("CA",2011,"BMW","528i","3.0 L · 6 cyl","M6").rules.plug);
 for(const market of ["CA","US"]){
  const ram=(engine,drive)=>get(market,2027,"Ram","1500 "+(drive==="RWD"?"2WD":"4WD"),engine,"A8",drive==="RWD"?"HEV":"",drive);
  const turbo=ram("3.0 L · 6 cyl · Turbo","4WD"),six=ram("3.6 L · 6 cyl · HEV","RWD");
  assert.deepEqual(turbo.rules.plug,[market==="CA"?96000:60000,0]);
  assert.deepEqual(six.rules.plug,[market==="CA"?160000:100000,0]);
  assert(!six.rules.transfer);
  const diesel=get(market,2020,"Jeep","Wrangler Unlimited 4WD","3.0 L · 6 cyl · Diesel","A8","Diesel","4WD");
  assert.deepEqual(diesel.rules.fuelFilter,[market==="CA"?32000:20000,0]);
  assert(!diesel.rules.plug);
 }
 // Ferrari. Differentiate confirmed predictive plans, older owner manuals and special editions.
 const ferrari=(c,y,m)=>get(c,y,"Ferrari",m,"3.9 L · 8 cyl","AM7");
 for(const [market,d] of [["CA",20000],["US",12500]]){
  const f8=ferrari(market,2020,"F8 Tributo");
  assert.deepEqual(f8.rules.visit,[d,12]);
  assert.deepEqual(f8.rules.oil,[d,24]);
  assert(!f8.predictive);
  const gtb=ferrari(market,2017,"488 GTB");
  assert.deepEqual(gtb.rules.visit,[d,12]);
  assert.deepEqual(gtb.predictive,[d,24]);
  assert(!gtb.rules.oil);
  assert.deepEqual(ferrari(market,2015,"F12 Berlinetta").rules.cabin,[0,12]);
  assert.deepEqual(ferrari(market,2011,"458 Italia").rules.visit,[0,12]);
  assert(!ferrari(market,2021,"F8 Spider").rules.oil);
  assert.deepEqual(ferrari(market,2017,"LaFerrari Aperta").rules.visit,[0,12]);
  assert(!ferrari(market,2018,"Unknown").rules.visit);
 }
 assert.deepEqual(ferrari("US",2023,"Monza SP2").rules,{oil:[12500,24]});
 assert.deepEqual(ferrari("CA",2008,"F430 Coupe").rules.cabin,[0,12]);
 assert.deepEqual(ferrari("MX",2026,"Amalfi").rules.visit,[20000,12]);
 assert.deepEqual(ferrari("US",2023,"F175 AHA").rules.visit,[12500,12]);
 const elise=get("US",2006,"Lotus","Elise/Exige","1.8 L · 4 cyl","Manual 6-spd");
 assert.deepEqual(elise.rules.oilSevere,[4000,6]);
 assert.deepEqual(elise.rules.mt,[45000,72]);
 assert(!elise.rules.brakeFluid);
 // Check the printed North American columns separately from market equipment.
 const rogueCA=get("CA",2027,"Nissan","Rogue AWD","1.5 L · 3 cyl","AV8","","AWD");
 const rogueUS=get("US",2027,"Nissan","Rogue AWD","1.5 L · 3 cyl · Turbo","Automatic (AV-S8)","","AWD");
 assert.deepEqual(rogueCA.rules.oil,[12000,12]);
 assert.deepEqual(rogueUS.rules.oil,[7500,12]);
 assert.deepEqual(rogueCA.rules.air,[48000,48]);
 assert.deepEqual(rogueUS.rules.air,[30000,48]);
 assert.equal(rogueCA.sources[0],rogueUS.sources[0]);
 assert(!get("CA",2027,"Nissan","Rogue Hybrid","1.5 L · 3 cyl · HEV","A1","HEV").rules.oil);
 const frontier=drive=>get("US",2027,"Nissan",drive==="RWD"?"Frontier 2WD":"Frontier 4WD","3.8 L · 6 cyl","Automatic (S9)","",drive);
 assert.deepEqual(frontier("4WD").rules.oil,[7500,6]);
 assert.deepEqual(frontier("4WD").rules.frontDiffCheck,[15000,12]);
 assert(!frontier("RWD").rules.frontDiffCheck);
 assert(!frontier("4WD").rules.frontDiff);
 const leaf=get("CA",2027,"Nissan","LEAF SV+","BEV · 160 kW","A1","BEV");
 assert.equal(leaf.scope,"brand");
 assert.deepEqual(leaf.rules.keyBattery,[72000,36]);
 assert(!leaf.rules.oil&&!leaf.rules.plug);
 const cx50=get("US",2026,"Mazda","CX-50 4WD","2.5 L · 4 cyl · HEV","Automatic (variable gear ratios)","HEV","4WD");
 assert.deepEqual(cx50.rules.coolEV,[150000,0,50000,0]);
 assert.deepEqual(cx50.rules.plug,[120000,0]);
 assert.equal(cx50.visits.brakes,1);
 assert(!get("US",2026,"Mazda","CX-50 4WD","2.5 L · 4 cyl","Automatic (S6)","","4WD").rules.coolEV);
 assert.deepEqual(get("US",2027,"Mazda","CX-90 4WD","3.3 L · 6 cyl · Turbo · HEV","Automatic (S8)","HEV","4WD").rules.plug,[40000,0]);
 for(const year of [2008,2012]){
  const speed=get("US",year,"Mazda","Speed 3","2.3 L · 4 cyl · Turbo","Manual 6-spd","","FWD");
  assert.deepEqual(speed.rules.plug,[75000,0]);
  assert.deepEqual(speed.schedule2.plug,[60000,0]);
  assert.deepEqual(speed.schedule2.rotate,[5000,0]);
  assert.deepEqual(speed.rules.cabin,[year===2008?25000:30000,24]);
  assert.deepEqual(speed.rules.coolOther,[60000,48,0,24]);
 }
 const crosstrek=y=>get("CA",y,"Subaru","Crosstrek AWD","2.0 L · 4 cyl","M6","","AWD");
 assert.deepEqual(crosstrek(2019).rules.rotate,[12000,0]);
 assert.deepEqual(crosstrek(2020).rules.rotate,[10000,0]);
 assert.deepEqual(crosstrek(2020).rules.cool,[220000,132,0,0]);
 assert(!crosstrek(2020).rules.oil);
 const brz=gear=>get("CA",2017,"Subaru","BRZ","2.0 L · 4 cyl",gear);
 assert.equal(brz("M6").scope,"brand");
 assert.deepEqual(brz("M6").rules.mt,[96000,48]);
 assert.deepEqual(brz("AS6").rules.at,[110000,66]);
 assert(!brz("AS6").rules.mt&&!brz("M6").rules.at);
 const rs=get("US",2024,"Porsche","718 Spyder RS","4.0 L · 6 cyl","Automatic (AM-S7)","","RWD");
 assert.deepEqual(rs.rules.oil,[12000,12]);
 assert.deepEqual(rs.rules.plug,[12000,24]);
 assert.deepEqual(rs.rules.belt,[24000,48]);
 assert.deepEqual(rs.rules.radiatorCheck,[12000,24]);
 assert.deepEqual(rs.rules.pdkClutch,[48000,72]);
 assert.deepEqual(rs.rules.pdkOil,[96000,144]);
 assert(!get("CA",2024,"Porsche","718 Spyder RS","4.0 L · 6 cyl","AM7").sources.includes(rs.sources[0]));
 const db11=get("CA",2022,"Aston Martin","DB11 V8","4.0 L · 8 cyl","A8");
 assert.equal(db11.scope,"brand");
 assert.deepEqual(db11.rules.plug,[64000,0]);
 assert(!db11.rules.oil);
 const xc90=get("CA",2016,"Volvo","XC90 T6 AWD","2.0 L · 4 cyl","AS8","","AWD");
 assert.equal(xc90.scope,"brand");
 assert.equal(xc90.marks.oil.length,6);
 assert.deepEqual(xc90.marks.oil.at(-1),[96000,0]);
};
