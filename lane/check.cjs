// Build-time smoke tests for the static site. No dependencies or customer data.
const fs = require('node:fs');
const files = Object.fromEntries(fs.readdirSync('public').filter(name=>name!=='gle53-suv.webp').map(name=>[name,fs.readFileSync('public/'+name,'utf8')]));
async function tests(files,origin="https://preview.example"){
 const guideURL="https://driveforma.ai/lane";
 let checks=0;const ok=(v,msg)=>{if(!v)throw Error(msg);checks++};
 const regions=["toyota-ca.js","schedule-jp.js","schedule-eu.js","schedule-us.js","schedule-kr.js"];
 // Registry fixtures, including variant-specific intervals and exclusions.
 const probe={};
 for(const name of ["mazda.js",...regions,"market.js"])new Function("window",files[name])(probe);
 // A mismatched gearbox, an unrelated trim or a different market must not inherit a schedule.
 for (const [source,change] of [
   [{market:"CA",make:"Bentley",model:"Continental GT",year:2006,engine:"6.0 L · 12 cyl",gear:"AS6"},{gear:"AS5"}],
   [{market:"US",make:"Lamborghini",model:"Murcielago",year:2009,engine:"6.5 L · 12 cyl",drive:"AWD",gear:"Manual 6-spd"},{gear:"Manual 7-spd"}],
   [{market:"US",make:"Mclaren Automotive",model:"720S Coupe",year:2021,engine:"4.0 L · 8 cyl · Turbo",drive:"RWD",gear:"Automatic (AM-S7)"},{model:"720S Coupe LM"}],
   [{market:"US",make:"Roush Performance",model:"Stage 3 Mustang",year:2017,engine:"5.0 L · 8 cyl · Supercharged",drive:"RWD",gear:"Manual 6-spd"},{market:"CA"}]
 ]){
   const original=probe.LaneMarket.match({...source,kind:""}),other=probe.LaneMarket.match({...source,...change,kind:""});
   ok(original.scope==="specific"&&original.sources.length>0,"configured schedule "+source.model);
   ok(!other.sources.includes(original.sources[0]),"cross-configuration source "+source.model);
 }
 for(const {row,rules,scope} of [
 {"row":{"market":"CA","make":"Hyundai","model":"Elantra Hybrid","engine":"1.6 L · 4 cyl · HEV","gear":"AM6","drive":"","kind":"HEV","year":2024},"rules":{"visit":[8000,6],"cool":[200000,120,40000,24],"inverter":[200000,120,40000,24],"oil":null},"scope":"specific"},
 {"row":{"market":"CA","make":"Hyundai","model":"IONIQ Electric Plus","engine":"1.6 L · 4 cyl · PHEV · 45 kW","gear":"AM6","drive":"","kind":"PHEV","year":2020},"rules":{"oil":[12000,12],"oilSevere":[6000,6],"plug":[168000,84],"cool":[192000,120,48000,24],"inverter":[192000,120,48000,24],"air":[48000,24],"rotate":[12000,6],"cabin":[24000,12]},"scope":"specific"},
 {"row":{"market":"CA","make":"Hyundai","model":"Santa Fe AWD","engine":"3.3 L · 6 cyl","gear":"AS6","drive":"AWD","kind":"","year":2015},"rules":{"visit":[12000,6],"oil":[12000,12],"oilSevere":[6000,6],"rotate":[12000,6],"batteryCheck":[12000,6],"brakes":[24000,12],"brakeLines":[24000,12],"steering":[24000,12],"exhaust":[24000,12],"cabin":[24000,12],"air":[48000,24],"beltCheck":[96000,72,24000,24],"plug":[160000,120]},"scope":"specific"},
 {"row":{"market":"CA","make":"Hyundai","model":"Santa Fe Ultimate AWD","engine":"3.3 L · 6 cyl","gear":"AS6","drive":"AWD","kind":"","year":2015},"rules":{"visit":[12000,6],"oil":[12000,12],"oilSevere":[6000,6],"rotate":[12000,6],"batteryCheck":[12000,6],"brakes":[24000,12],"brakeLines":[24000,12],"steering":[24000,12],"exhaust":[24000,12],"cabin":[24000,12],"air":[48000,24],"beltCheck":[96000,72,24000,24],"plug":[160000,120]},"scope":"specific"},
 {"row":{"market":"CA","make":"Hyundai","model":"Santa Fe","engine":"3.3 L · 6 cyl","gear":"AS6","drive":"","kind":"","year":2015},"rules":{"visit":[12000,6],"oil":[12000,12],"oilSevere":[6000,6],"rotate":[12000,6],"batteryCheck":[12000,6],"brakes":[24000,12],"brakeLines":[24000,12],"steering":[24000,12],"exhaust":[24000,12],"cabin":[24000,12],"air":[48000,24],"beltCheck":[96000,72,24000,24],"plug":[160000,120]},"scope":"specific"},
 {"row":{"market":"CA","make":"Hyundai","model":"Sonata Hybrid SE","engine":"2.0 L · 4 cyl · HEV","gear":"AM6","drive":"","kind":"HEV","year":2018},"rules":{"oil":[12000,12],"oilSevere":[6000,6],"plug":[168000,84],"cool":[192000,120,48000,24],"inverter":[192000,120,48000,24],"cabin":[24000,12],"brakes":[24000,12],"brakeLines":[24000,12],"steering":[24000,12],"exhaust":[24000,12]},"scope":"specific"},
 {"row":{"market":"CA","make":"Hyundai","model":"Sonata Hybrid","engine":"2.0 L · 4 cyl · HEV","gear":"AM6","drive":"","kind":"HEV","year":2018},"rules":{"oil":[12000,12],"oilSevere":[6000,6],"plug":[168000,84],"cool":[192000,120,48000,24],"inverter":[192000,120,48000,24],"cabin":[24000,12],"brakes":[24000,12],"brakeLines":[24000,12],"steering":[24000,12],"exhaust":[24000,12]},"scope":"specific"},
 {"row":{"market":"US","make":"Hyundai","model":"Accent","engine":"1.6 L · 4 cyl","gear":"Automatic 6-spd","drive":"FWD","kind":"","year":2013},"rules":{"visit":[7500,6],"rotate":[7500,6],"brakes":[15000,12],"brakeLines":[15000,12],"cabin":[15000,12],"air":[30000,24],"plug":[105000,84],"oil":null},"scope":"specific"},
 {"row":{"market":"US","make":"Hyundai","model":"Accent","engine":"1.6 L · 4 cyl","gear":"Manual 6-spd","drive":"FWD","kind":"","year":2013},"rules":{"visit":[7500,6],"rotate":[7500,6],"brakes":[15000,12],"brakeLines":[15000,12],"cabin":[15000,12],"air":[30000,24],"plug":[105000,84],"oil":null},"scope":"specific"},
 {"row":{"market":"US","make":"Hyundai","model":"Elantra Hybrid Blue","engine":"1.6 L · 4 cyl · HEV","gear":"Automatic (AM-S6)","drive":"FWD","kind":"HEV","year":2024},"rules":{"oil":[8000,12],"oilSevere":[3750,6],"rotate":[8000,12],"plug":[96000,0],"cool":[120000,120,24000,24],"inverter":[120000,120,24000,24]},"scope":"specific"},
 {"row":{"market":"US","make":"Hyundai","model":"Elantra Hybrid","engine":"1.6 L · 4 cyl · HEV","gear":"Automatic (AM-S6)","drive":"FWD","kind":"HEV","year":2024},"rules":{"oil":[8000,12],"oilSevere":[3750,6],"rotate":[8000,12],"plug":[96000,0],"cool":[120000,120,24000,24],"inverter":[120000,120,24000,24]},"scope":"specific"},
 {"row":{"market":"US","make":"Hyundai","model":"Santa Fe Plug-in Hybrid","engine":"1.6 L · 4 cyl · Turbo · PHEV","gear":"Automatic (AM-S6)","drive":"AWD","kind":"PHEV","year":2023},"rules":{"visit":[8000,12],"rotate":[8000,12],"cabin":[16000,12],"cool":[120000,120,24000,24],"inverter":[32000,36],"oil":null},"scope":"specific"},
 {"row":{"market":"US","make":"Hyundai","model":"Santa Fe Sport 2WD","engine":"2.0 L · 4 cyl · Turbo","gear":"Automatic 6-spd","drive":"FWD","kind":"","year":2013},"rules":{"visit":[7500,6],"rotate":[7500,6],"brakes":[15000,12],"brakeLines":[15000,12],"cabin":[15000,12],"air":[30000,24],"plug":[45000,36],"oil":null},"scope":"specific"},
 {"row":{"market":"US","make":"Hyundai","model":"Santa Fe Sport 2WD","engine":"2.4 L · 4 cyl","gear":"Automatic 6-spd","drive":"FWD","kind":"","year":2013},"rules":{"visit":[7500,6],"rotate":[7500,6],"brakes":[15000,12],"brakeLines":[15000,12],"cabin":[15000,12],"air":[30000,24],"plug":[105000,84],"oil":[7500,12],"oilSevere":[3750,6]},"scope":"specific"},
 {"row":{"market":"US","make":"Hyundai","model":"Santa Fe Sport 4WD","engine":"2.0 L · 4 cyl · Turbo","gear":"Automatic 6-spd","drive":"4WD","kind":"","year":2013},"rules":{"visit":[7500,6],"rotate":[7500,6],"brakes":[15000,12],"brakeLines":[15000,12],"cabin":[15000,12],"air":[30000,24],"plug":[45000,36],"oil":null},"scope":"specific"},
 {"row":{"market":"US","make":"Hyundai","model":"Santa Fe Sport 4WD","engine":"2.4 L · 4 cyl","gear":"Automatic 6-spd","drive":"4WD","kind":"","year":2013},"rules":{"visit":[7500,6],"rotate":[7500,6],"brakes":[15000,12],"brakeLines":[15000,12],"cabin":[15000,12],"air":[30000,24],"plug":[105000,84],"oil":[7500,12],"oilSevere":[3750,6]},"scope":"specific"},
 {"row":{"market":"US","make":"Hyundai","model":"Tucson Hybrid Blue","engine":"1.6 L · 4 cyl · Turbo · HEV","gear":"Automatic (AM-S6)","drive":"AWD","kind":"HEV","year":2024},"rules":{"oil":[8000,12],"oilSevere":[5000,6],"brakeFluid":[48000,48],"inverter":[120000,120,24000,24]},"scope":"specific"},
 {"row":{"market":"US","make":"Hyundai","model":"Tucson Hybrid","engine":"1.6 L · 4 cyl · Turbo · HEV","gear":"Automatic (AM-S6)","drive":"AWD","kind":"HEV","year":2024},"rules":{"oil":[8000,12],"oilSevere":[5000,6],"brakeFluid":[48000,48],"inverter":[120000,120,24000,24]},"scope":"specific"},
 {"row":{"market":"US","make":"Mclaren Automotive","model":"570S Spider","engine":"3.8 L · 8 cyl · Turbo","gear":"Automatic (AM-S7)","drive":"RWD","kind":"","year":2020},"rules":{}},

 {"row":{"market":"CA","make":"Aston Martin","model":"Rapide","engine":"5.9 L · 12 cyl","gear":"AS6","drive":"","kind":"","year":2012},"rules":{"oil":[16000,12],"plug":[112000,0],"brakeFluid":[0,12],"cool":[80000,60],"cabin":[32000,24],"air":[32000,24],"rearDiff":[64000,48]}},
 {"row":{"market":"CA","make":"Aston Martin","model":"V12 Vantage","engine":"5.9 L · 12 cyl","gear":"M6","drive":"","kind":"","year":2012},"rules":{"oil":[16000,12],"plug":[112000,0],"brakeFluid":[0,12],"cool":[80000,60],"cabin":[32000,24],"air":[32000,24],"mt":[64000,48]}},
 {"row":{"market":"CA","make":"Aston Martin","model":"V8 Vantage S","engine":"4.7 L · 8 cyl","gear":"AM7","drive":"","kind":"","year":2012},"rules":{"oil":[16000,12],"plug":[112000,0],"brakeFluid":[0,24],"cool":[80000,60],"cabin":[32000,24],"air":[48000,36]}},
 {"row":{"market":"CA","make":"Aston Martin","model":"V8 Vantage","engine":"4.7 L · 8 cyl","gear":"M6","drive":"","kind":"","year":2012},"rules":{"oil":[16000,12],"plug":[112000,0],"brakeFluid":[0,24],"cool":[80000,60],"cabin":[32000,24],"air":[48000,36],"mt":[64000,48]}},
 {"row":{"market":"CA","make":"Aston Martin","model":"Vantage GT","engine":"4.7 L · 8 cyl","gear":"M6","drive":"","kind":"","year":2016},"rules":{"oil":[16000,12],"plug":[112000,0],"brakeFluid":[32000,24],"cool":[0,60],"mt":[64000,0]}},
 {"row":{"market":"CA","make":"Aston Martin","model":"Vantage GT","engine":"4.7 L · 8 cyl","gear":"AM7","drive":"","kind":"","year":2016},"rules":{"oil":[16000,12],"plug":[112000,0],"brakeFluid":[32000,24],"cool":[0,60]}},
 {"row":{"market":"CA","make":"Aston Martin","model":"DB9 GT","engine":"5.9 L · 12 cyl","gear":"A6","drive":"","kind":"","year":2016},"rules":{"oil":[16000,12],"plug":[112000,0],"brakeFluid":[32000,24],"cool":[0,60],"rearDiff":[64000,0]}},
 {"row":{"market":"CA","make":"Aston Martin","model":"DBS Superleggera","engine":"5.2 L · 12 cyl","gear":"A8","drive":"","kind":"","year":2019},"rules":{"oil":[16000,12],"brakeFluid":[32000,24],"rearDiff":[96000,0],"plug":[128000,0],"cool":[0,60]}},
 {"row":{"market":"CA","make":"Aston Martin","model":"Rapide AMR","engine":"6.0 L · 12 cyl","gear":"A8","drive":"","kind":"","year":2019},"rules":{"oil":[16000,12],"brakeFluid":[32000,24],"rearDiff":[96000,0],"plug":[112000,0],"cool":[0,60]}},
 {"row":{"market":"US","make":"Aston Martin","model":"Rapide","engine":"5.9 L · 12 cyl","gear":"Automatic (S6)","drive":"RWD","kind":"","year":2012},"rules":{"oil":[10000,12],"plug":[70000,0],"brakeFluid":[0,12],"cool":[50000,60],"cabin":[20000,24],"air":[20000,24],"rearDiff":[40000,48]}},
 {"row":{"market":"US","make":"Aston Martin","model":"Vanquish","engine":"6.0 L · 12 cyl","gear":"Automatic (S8)","drive":"RWD","kind":"","year":2016},"rules":{"oil":[10000,12],"plug":[70000,0],"brakeFluid":[20000,24],"cool":[0,60],"rearDiff":[40000,0]}},
 {"row":{"market":"US","make":"Aston Martin","model":"V12 Vantage","engine":"5.9 L · 12 cyl","gear":"Manual 6-spd","drive":"RWD","kind":"","year":2012},"rules":{"oil":[10000,12],"plug":[70000,0],"brakeFluid":[0,12],"cool":[50000,60],"cabin":[20000,24],"air":[20000,24],"mt":[40000,48]}},
 {"row":{"market":"US","make":"Aston Martin","model":"V8 Vantage","engine":"4.7 L · 8 cyl","gear":"Manual 6-spd","drive":"RWD","kind":"","year":2012},"rules":{"oil":[10000,12],"plug":[70000,0],"brakeFluid":[0,24],"cool":[50000,60],"cabin":[20000,24],"air":[30000,36],"mt":[40000,48]}},
 {"row":{"market":"US","make":"Aston Martin","model":"Vantage GT","engine":"4.7 L · 8 cyl","gear":"Manual 6-spd","drive":"RWD","kind":"","year":2016},"rules":{"oil":[10000,12],"plug":[70000,0],"brakeFluid":[20000,24],"cool":[0,60],"mt":[40000,0]}},
 {"row":{"market":"US","make":"Aston Martin","model":"V8 Vantage","engine":"4.7 L · 8 cyl","gear":"Automatic (AM7)","drive":"RWD","kind":"","year":2012},"rules":{"oil":[10000,12],"plug":[70000,0],"brakeFluid":[0,24],"cool":[50000,60],"cabin":[20000,24],"air":[30000,36]}},
 {"row":{"market":"US","make":"Aston Martin","model":"Vantage GT","engine":"4.7 L · 8 cyl","gear":"Automatic (AM7)","drive":"RWD","kind":"","year":2016},"rules":{"oil":[10000,12],"plug":[70000,0],"brakeFluid":[20000,24],"cool":[0,60]}},
 {"row":{"market":"US","make":"Aston Martin","model":"DBS","engine":"5.2 L · 12 cyl · Turbo","gear":"Automatic (S8)","drive":"RWD","kind":"","year":2019},"rules":{"oil":[10000,12],"brakeFluid":[20000,24],"rearDiff":[60000,0],"plug":[80000,0],"cool":[0,60]}},

 {"row":{"market":"US","make":"Roush Performance","model":"Stage 3 Mustang","engine":"5.0 L · 8 cyl · Supercharged","gear":"Automatic (S6)","drive":"RWD","kind":"","year":2017},"rules":{"oil":[3000,6]}},

 {"row":{"market":"CA","make":"Lamborghini","model":"Murcielago Roadster","engine":"6.5 L · 12 cyl","gear":"AS6","drive":"","kind":"","year":2010},"rules":{"oil":[12000,12],"brakeFluid":[0,12],"cabin":[24000,24],"frontDiff":[24000,24],"rearDiff":[24000,24],"air":[48000,48],"fuelFilter":[48000,48],"plug":[48000,48]}},
 {"row":{"market":"CA","make":"Lamborghini","model":"Murcielago Roadster","engine":"6.5 L · 12 cyl","gear":"M6","drive":"","kind":"","year":2010},"rules":{"oil":[12000,12],"brakeFluid":[0,12],"cabin":[24000,24],"frontDiff":[24000,24],"rearDiff":[24000,24],"air":[48000,48],"fuelFilter":[48000,48],"plug":[48000,48],"mt":[24000,24]}},
 {"row":{"market":"CA","make":"Lamborghini","model":"Huracan STO","engine":"5.2 L · 10 cyl","gear":"AM7","drive":"","kind":"","year":2021},"rules":{"visit":[14999,12],"brakeFluid":[0,24]}},
 {"row":{"market":"US","make":"Lamborghini","model":"Murcielago Roadster","engine":"6.5 L · 12 cyl","gear":"Automatic (S6)","drive":"AWD","kind":"","year":2009},"rules":{"oil":[7500,12],"brakeFluid":[0,12],"cabin":[15000,24],"frontDiff":[15000,24],"rearDiff":[15000,24],"air":[30000,48],"fuelFilter":[30000,48],"plug":[30000,48]}},
 {"row":{"market":"US","make":"Lamborghini","model":"Murcielago Roadster","engine":"6.5 L · 12 cyl","gear":"Manual 6-spd","drive":"AWD","kind":"","year":2009},"rules":{"oil":[7500,12],"brakeFluid":[0,12],"cabin":[15000,24],"frontDiff":[15000,24],"rearDiff":[15000,24],"air":[30000,48],"fuelFilter":[30000,48],"plug":[30000,48],"mt":[15000,24]}},

 {"row":{"market":"CA","make":"Bentley","model":"Continental GTC","engine":"6.0 L · 12 cyl","gear":"AS6","drive":"","kind":"","year":2011},"rules":{"oil":[16000,12],"cabin":[16000,12],"brakeFluid":[32000,24],"air":[64000,48],"plug":[64000,48]}},
 {"row":{"market":"CA","make":"Bentley","model":"Flying Spur","engine":"4.0 L · 8 cyl","gear":"AS8","drive":"","kind":"","year":2018},"rules":{"visit":[16000,12]}},
 {"row":{"market":"US","make":"Bentley","model":"Flying Spur","engine":"4.0 L · 8 cyl · Turbo","gear":"Automatic (S8)","drive":"AWD","kind":"","year":2018},"rules":{"visit":[10000,12]}},
 {"row":{"market":"US","make":"Bentley","model":"Continental GTC","engine":"6.0 L · 12 cyl · Turbo","gear":"Automatic (S6)","drive":"AWD","kind":"","year":2011},"rules":{"oil":[10000,12],"cabin":[10000,12],"brakeFluid":[20000,24],"air":[40000,48],"plug":[40000,48]}},

 {"row":{"market":"US","make":"Mclaren Automotive","model":"765LT Spider","engine":"4.0 L · 8 cyl · Turbo","gear":"Automatic (AM-S7)","drive":"RWD","kind":"","year":2022},"rules":{"oil":[9000,12],"cabin":[18000,24],"air":[18000,24],"fuelFilter":[54000,72],"brakeFluid":[0,24],"cool":[0,60],"at":[36000,0],"plug":[36000,0]}},
 {"row":{"market":"US","make":"Mclaren Automotive","model":"Artura","engine":"3.0 L · 6 cyl · Turbo · PHEV","gear":"Automatic (AM-S8)","drive":"RWD","kind":"PHEV","year":2023},"rules":{"oil":[9000,12],"cabin":[0,12,18000,24],"air":[18000,24],"brakeFluid":[18000,24],"at":[36000,0],"plug":[54000,0],"fuelFilter":[72000,96],"cool":[0,60]}},

 {"row":{"market":"CA","make":"Mercedes-Benz","model":"CL 65 AMG","engine":"6.0 L · 12 cyl","gear":"A5","drive":"","kind":"","year":2005},"rules":{"brakeFluid":[0,24]}},
 {"row":{"market":"US","make":"Bugatti","model":"Veyron","engine":"8.0 L · 16 cyl · Turbo","gear":"Automatic (AM-S7)","drive":"AWD","kind":"","year":2006},"rules":{"visit":[0,12]}},
 {"row":{"market":"CA","make":"Bugatti","model":"Chiron","engine":"8.0 L · 16 cyl","gear":"AM7","drive":"","kind":"","year":2023},"rules":{"visit":[0,12]}},
 {"row":{"market":"US","make":"Bugatti","model":"Chiron","engine":"8.0 L · 16 cyl · Turbo","gear":"Automatic (AM-S7)","drive":"AWD","kind":"","year":2023},"rules":{"visit":[0,12]}},

 {"row":{"market":"CA","make":"Mercedes-Benz","model":"S 65 AMG Turbo","engine":"6.0 L · 12 cyl · Turbo","gear":"AS5","drive":"","kind":"","year":2006},"rules":{"brakeFluid":[0,24]}},
 {"row":{"market":"CA","make":"Mercedes-Benz","model":"CL 65 AMG Turbo","engine":"6.0 L · 12 cyl · Turbo","gear":"AS5","drive":"","kind":"","year":2006},"rules":{}},
 {"row":{"market":"US","make":"Mercedes-Benz","model":"S350","engine":"3.7 L · 6 cyl","gear":"Automatic 5-spd","drive":"RWD","kind":"","year":2006},"rules":{"visit":[13000,12],"oil":[13000,12],"brakeFluid":[0,24],"cool":[143000,180],"air":[52000,48],"fuelFilter":[65000,60],"plug":[91000,60]}},
 {"row":{"market":"US","make":"Mercedes-Benz","model":"S600","engine":"5.5 L · 12 cyl · Turbo","gear":"Automatic 5-spd","drive":"RWD","kind":"","year":2005},"rules":{"visit":[10000,12],"brakeFluid":[0,24]}},
 {"row":{"market":"US","make":"Mercedes-Benz","model":"S55 AMG","engine":"5.4 L · 8 cyl · Supercharged","gear":"Automatic (S5)","drive":"RWD","kind":"","year":2006},"rules":{"visit":[10000,12],"oil":[10000,12],"brakeFluid":[0,24],"fuelFilter":[60000,60],"air":[40000,48],"cool":[150000,180]}},
 {"row":{"market":"US","make":"Mercedes-Benz","model":"S65 AMG","engine":"6.0 L · 12 cyl · Turbo","gear":"Automatic (S5)","drive":"RWD","kind":"","year":2006},"rules":{"visit":[10000,12],"oil":[10000,12],"brakeFluid":[0,24],"fuelFilter":[60000,60],"air":[60000,48],"cool":[0,36]}},
 {"row":{"market":"US","make":"Mercedes-Benz","model":"G500","engine":"5.0 L · 8 cyl","gear":"Automatic 5-spd","drive":"AWD","kind":"","year":2005},"rules":{"visit":[13000,12],"brakeFluid":[0,24]}},
 {"row":{"market":"US","make":"Mercedes-Benz","model":"G55 AMG","engine":"5.4 L · 8 cyl · Supercharged","gear":"Automatic 5-spd","drive":"AWD","kind":"","year":2006},"rules":{"brakeFluid":[0,24]}},

 {"row":{"market":"CA","year":2022,"make":"Subaru","model":"Ascent AWD","engine":"2.4 L · 4 cyl","gear":"AV8","kind":"","drive":"AWD"},"rules":{"brakeFluid":[60000,36]}},
 {"row":{"market":"CA","year":2022,"make":"Subaru","model":"Crosstrek Hybrid AWD","engine":"2.0 L · 4 cyl","gear":"AV","kind":"PHEV","drive":"AWD"},"rules":{"oil":[10000,6]}},
 {"row":{"market":"CA","year":2024,"make":"Subaru","model":"Solterra AWD","engine":"BEV","gear":"A1","kind":"BEV","drive":"AWD"},"rules":{"rotate":[8000,6]}},
 {"row":{"market":"CA","year":2025,"make":"Subaru","model":"Forester e-BOXER Hybrid AWD","engine":"2.5 L · 4 cyl","gear":"AV6","kind":"HEV","drive":"AWD"},"rules":{"oilSevere":[5000,3]}},
 {"row":{"market":"CA","make":"Mercedes-Benz","model":"SLR","engine":"5.4 L · 8 cyl","gear":"A5","drive":"","kind":"","year":2005},"rules":{"visit":[15000,12],"brakeFluid":[0,24]}},
 {"row":{"market":"CA","make":"Mercedes-Benz","model":"SLR McLaren #","engine":"5.4 L · 8 cyl","gear":"AS5","drive":"","kind":"","year":2009},"rules":{"visit":[15000,12]}},
 {"row":{"market":"US","make":"Mercedes-Benz","model":"SLR","engine":"5.4 L · 8 cyl · Supercharged","gear":"Automatic (S5)","drive":"RWD","kind":"","year":2005},"rules":{"visit":[10000,12],"brakeFluid":[0,24]}},
 {"row":{"market":"US","make":"Mercedes-Benz","model":"SLR","engine":"5.4 L · 8 cyl · Supercharged","gear":"Automatic (S5)","drive":"RWD","kind":"","year":2007},"rules":{"visit":[10000,12]}},
 {"row":{"market":"US","make":"Mercedes-Benz","model":"SLR","engine":"5.4 L · 8 cyl · Supercharged","gear":"Automatic (S5)","drive":"RWD","kind":"","year":2009},"rules":{"visit":[10000,12],"oil":[10000,12],"rearDiff":[10000,12,0,0],"at":[40000,0,0,0],"cabin":[20000,24],"air":[20000,24],"plug":[60000,48],"fuelFilter":[60000,48],"cool":[0,48],"brakeFluid":[0,24]}},

 {"row":{"market":"CA","make":"Mercedes-Benz","model":"SLS AMG GT Coupe","engine":"6.2 L · 8 cyl","gear":"AS7","drive":"","kind":"","year":2014},"rules":{}},
 {"row":{"market":"US","make":"Mercedes-Benz","model":"SLS AMG Black Series Coupe","engine":"6.2 L · 8 cyl","gear":"Automatic (AM7)","drive":"RWD","kind":"","year":2014},"rules":{}},

 {"row":{"market":"US","make":"Suzuki","model":"Aerio","engine":"2.3 L · 4 cyl","gear":"Automatic 4-spd","drive":"FWD","kind":"","year":2005},"rules":{"visit":[7500,0]}},
 {"row":{"market":"US","make":"Suzuki","model":"Aerio SX","engine":"2.3 L · 4 cyl","gear":"Automatic 4-spd","drive":"FWD","kind":"","year":2005},"rules":{"visit":[7500,0]}},
 {"row":{"market":"US","make":"Suzuki","model":"Grand Vitara XL7","engine":"2.7 L · 6 cyl","gear":"Automatic 5-spd","drive":"RWD","kind":"","year":2005},"rules":{"visit":[7500,0]}},
 {"row":{"market":"US","make":"Suzuki","model":"Grand Vitara XL7 4WD","engine":"2.7 L · 6 cyl","gear":"Automatic 5-spd","drive":"AWD","kind":"","year":2005},"rules":{"visit":[7500,0]}},
 {"row":{"market":"US","make":"Suzuki","model":"Grand Vitara XL7","engine":"2.7 L · 6 cyl","gear":"Automatic 5-spd","drive":"RWD","kind":"","year":2006},"rules":{"visit":[7500,0]}},
 {"row":{"market":"US","make":"Suzuki","model":"Grand Vitara XL7 4WD","engine":"2.7 L · 6 cyl","gear":"Automatic 5-spd","drive":"AWD","kind":"","year":2006},"rules":{"visit":[7500,0]}},
 {"row":{"market":"US","make":"Suzuki","model":"SX4","engine":"2.0 L · 4 cyl","gear":"Automatic 4-spd","drive":"FWD","kind":"","year":2007},"rules":{"visit":[7500,0]}},
 {"row":{"market":"US","make":"Suzuki","model":"SX4 AWD","engine":"2.0 L · 4 cyl","gear":"Automatic 4-spd","drive":"AWD","kind":"","year":2007},"rules":{"visit":[7500,0]}},
 {"row":{"market":"US","make":"Suzuki","model":"XL7 FWD","engine":"3.6 L · 6 cyl","gear":"Automatic (S6)","drive":"FWD","kind":"","year":2009},"rules":{"visit":[7500,0]}},
 {"row":{"market":"US","make":"Suzuki","model":"XL7 AWD","engine":"3.6 L · 6 cyl","gear":"Automatic (S6)","drive":"AWD","kind":"","year":2009},"rules":{"visit":[7500,0]}},
 {"row":{"market":"US","make":"Suzuki","model":"Grand Vitara","engine":"2.4 L · 4 cyl","gear":"Automatic 4-spd","drive":"RWD","kind":"","year":2010},"rules":{"visit":[7500,0]}},
 {"row":{"market":"US","make":"Suzuki","model":"Grand Vitara 4WD","engine":"2.4 L · 4 cyl","gear":"Automatic 4-spd","drive":"4WD","kind":"","year":2010},"rules":{"visit":[7500,0]}},
 {"row":{"market":"US","make":"Scion","model":"xB","engine":"2.4 L · 4 cyl","gear":"Automatic (S4)","drive":"FWD","kind":"","year":2008},"rules":{"oil":[5000,6],"cabin":[30000,36]}},
 {"row":{"market":"US","make":"Scion","model":"xD","engine":"1.8 L · 4 cyl","gear":"Automatic 4-spd","drive":"FWD","kind":"","year":2009},"rules":{"oil":[5000,6]}},
 {"row":{"market":"US","make":"Scion","model":"xD","engine":"1.8 L · 4 cyl","gear":"Automatic 4-spd","drive":"FWD","kind":"","year":2012},"rules":{"oil":[10000,12]}},
 {"row":{"market":"US","make":"Scion","model":"FR-S","engine":"2.0 L · 4 cyl","gear":"Automatic (S6)","drive":"RWD","kind":"","year":2013},"rules":{"fuelFilter":[75000,75],"at":[60000,60]}},
 {"row":{"market":"US","make":"Scion","model":"tC","engine":"2.5 L · 4 cyl","gear":"Automatic (S6)","drive":"FWD","kind":"","year":2014},"rules":{"air":[30000,36]}},
 {"row":{"market":"US","make":"Scion","model":"tC","engine":"2.5 L · 4 cyl","gear":"Automatic (S6)","drive":"FWD","kind":"","year":2015},"rules":{"oil":[10000,12]}},
 {"row":{"market":"US","make":"Scion","model":"iA","engine":"1.5 L · 4 cyl","gear":"Automatic (S6)","drive":"FWD","kind":"","year":2016},"rules":{"plug":[75000,90]}},
 {"row":{"market":"US","make":"Mitsubishi","model":"Lancer Evolution","engine":"2.0 L · 4 cyl · Turbo","gear":"Manual 5-spd","drive":"AWD","kind":"","year":2008},"rules":{"visit":[5000,0]}},
 {"row":{"market":"US","make":"Mitsubishi","model":"Lancer Evolution","engine":"2.0 L · 4 cyl · Turbo","gear":"Manual 5-spd","drive":"AWD","kind":"","year":2010},"rules":{"visit":[5000,0]}},
 {"row":{"market":"US","make":"Mitsubishi","model":"Lancer","engine":"2.0 L · 4 cyl · Turbo","gear":"Automatic (AM6)","drive":"AWD","kind":"","year":2010},"rules":{"visit":[5000,0]}},
 {"row":{"market":"US","make":"Mitsubishi","model":"Lancer Sportback","engine":"2.0 L · 4 cyl · Turbo","gear":"Automatic (AM6)","drive":"AWD","kind":"","year":2010},"rules":{"visit":[5000,0]}},
 {"row":{"market":"US","make":"Mitsubishi","model":"Lancer","engine":"2.0 L · 4 cyl · Turbo","gear":"Automatic (AM6)","drive":"AWD","kind":"","year":2011},"rules":{"visit":[5000,0]}},
 {"row":{"market":"US","make":"Mitsubishi","model":"Lancer Sportback","engine":"2.0 L · 4 cyl · Turbo","gear":"Automatic (AM6)","drive":"AWD","kind":"","year":2011},"rules":{"visit":[5000,0]}},
 {"row":{"market":"US","make":"Hyundai","model":"Genesis","engine":"3.8 L · 6 cyl","gear":"Automatic 6-spd","drive":"RWD","kind":"","year":2009},"rules":{"oil":[7500,12],"oilSevere":[3000,3],"air":[30000,0],"cabin":[10000,12],"cool":[60000,60,30000,24],"plug":[100000,120],"beltCheck":[30000,0]}},
 {"row":{"market":"US","make":"Genesis","model":"Electrified GV70","engine":"BEV · 160 kW PMSM","gear":"Automatic (A1)","drive":"AWD","kind":"BEV","year":2024},"rules":{"rotate":[8000,12],"cabin":[16000,24],"coolEV":[120000,120,24000,24],"brakeFluid":[48000,48]}},
 {"row":{"market":"US","make":"Hyundai","model":"Genesis Coupe","engine":"3.8 L · 6 cyl","gear":"Automatic 6-spd","drive":"RWD","kind":"","year":2011},"rules":{"oil":[7500,12],"oilSevere":[3750,6],"air":[30000,0],"cabin":[15000,0],"beltCheck":[60000,48,15000,12],"cool":[120000,120,30000,24]}},
 {"row":{"market":"CA","make":"Ferrari","model":"Daytona SP3","engine":"6.5 L · 12 cyl","gear":"AM7","drive":"","kind":"","year":2025},"rules":{"visit":[20000,12]}},
 {"row":{"market":"US","make":"Ferrari","model":"Daytona SP3","engine":"6.5 L · 12 cyl","gear":"Automatic (AM7)","drive":"RWD","kind":"","year":2025},"rules":{"visit":[12427,12]}},

 {"row":{"market":"US","make":"Hyundai","model":"Genesis Coupe","engine":"2.0 L · 4 cyl · Turbo","gear":"Manual 6-spd","drive":"RWD","kind":"","year":2013},"rules":{"oil":[3000,6,5000,6],"oilSevere":[3000,3],"air":[30000,0],"cabin":[15000,0],"rotate":[7500,0],"beltCheck":[60000,48,15000,12],"plug":[45000,36],"cool":[120000,120,30000,24]}},
 {"row":{"market":"US","make":"Hyundai","model":"Equus","engine":"5.0 L · 8 cyl","gear":"Automatic 8-spd","drive":"RWD","kind":"","year":2014},"rules":{"oil":[7500,12],"oilSevere":[3750,6],"air":[30000,0],"cabin":[15000,0],"rotate":[7500,0],"beltCheck":[60000,48,15000,12],"plug":[105000,0]}},
 {"row":{"market":"CA","make":"Mitsubishi","model":"Outlander PHEV AWD","engine":"2.4 L · 4 cyl · PHEV · 100 kW","gear":"A1","drive":"AWD","kind":"PHEV","year":2026},"rules":{"rotate":[12000,0]}},
 {"row":{"market":"US","make":"Mitsubishi","model":"Outlander PHEV","engine":"2.4 L · 4 cyl · PHEV","gear":"Automatic (A1)","drive":"AWD","kind":"PHEV","year":2026},"rules":{"rotate":[7500,0]}},
 {"row":{"market":"US","make":"Mitsubishi","model":"Outlander 4WD","engine":"1.5 L · 4 cyl · Turbo · HEV","gear":"Automatic (AV-S8)","drive":"4WD","kind":"HEV","year":2026},"rules":{"rotate":[7500,0]}},
 {"row":{"market":"CA","make":"Subaru","model":"BRZ","engine":"2.4 L · 4 cyl","gear":"AS6","drive":"","kind":"","year":2024},"rules":{"oil":[10000,6],"brakeService":[20000,12]}},
 {"row":{"market":"CA","make":"Subaru","model":"Crosstrek Wilderness AWD","engine":"2.5 L · 4 cyl","gear":"AV8","drive":"AWD","kind":"","year":2025},"rules":{"plug":[100000,60],"brakeFluid":[60000,36]}},
 {"row":{"market":"CA","make":"Subaru","model":"Ascent AWD","engine":"2.4 L · 4 cyl","gear":"AV8","drive":"AWD","kind":"","year":2025},"rules":{"rotate":[20000,12]}},
 {"row":{"market":"CA","make":"Subaru","model":"XV Crosstrek Hybrid AWD","engine":"2.0 L · 4 cyl · HEV","gear":"AV6","drive":"AWD","kind":"HEV","year":2016},"rules":{"visit":[10000,6]}},
 {"row":{"market":"CA","make":"Subaru","model":"Trailseeker AWD","engine":"BEV · 334 kW","gear":"A1","drive":"AWD","kind":"BEV","year":2026},"rules":{"coolEV":[192000,0,80000,0]}},
 {"row":{"market":"CA","make":"Subaru","model":"Solterra AWD","engine":"BEV · 160 kW","gear":"A1","drive":"AWD","kind":"BEV","year":2023},"rules":{"cabin":[48000,0]}},
 {"row":{"market":"CA","make":"Toyota","model":"86","engine":"2.0 L · 4 cyl","gear":"M6","drive":"","kind":"","year":2020},"rules":{"visit":[8000,6]}},

 {"row":{"market":"US","make":"Subaru","model":"XV Crosstrek Hybrid AWD","engine":"2.0 L · 4 cyl · HEV","gear":"Automatic (variable gear ratios)","drive":"AWD","kind":"HEV","year":2014},"rules":{"oil":[7500,7.5],"rotate":[7500,7.5],"cabin":[7500,12],"brakeFluid":[30000,30]}},
 {"row":{"market":"CA","make":"Honda","model":"Prelude","engine":"2.0 L · 4 cyl","gear":"AV","drive":"","kind":"","year":2027},"rules":{}},
 {"row":{"market":"US","make":"Acura","model":"RDX AWD A-SPEC","engine":"2.0 L · 4 cyl · Turbo","gear":"Automatic (S10)","drive":"AWD","kind":"","year":2026},"rules":{}},

 {"row":{"market":"US","make":"Hyundai","model":"Venue","engine":"1.6 L · 4 cyl","gear":"Automatic (AV-S1)","drive":"FWD","kind":"","year":2024},"rules":{"oil":[8000,12],"oilSevere":[5000,6],"air":[32000,48],"beltCheck":[48000,72,8000,12],"plug":[96000,0],"cool":[120000,120,24000,24],"rotate":[8000,12],"brakeFluid":[60000,48]}},
 {"row":{"market":"US","make":"Mitsubishi","model":"Raider Pickup 2WD","engine":"3.7 L · 6 cyl","gear":"Automatic 4-spd","drive":"RWD","kind":"","year":2006},"rules":{"oilSevere":[3000,0]}},
 {"row":{"market":"US","make":"Mitsubishi","model":"Raider Pickup 4WD","engine":"4.7 L · 8 cyl","gear":"Automatic 5-spd","drive":"AWD","kind":"","year":2006},"rules":{"airCheck":[30000,0]}},
 {"row":{"market":"US","make":"Mitsubishi","model":"Raider Pickup 2WD","engine":"3.7 L · 6 cyl","gear":"Manual 6-spd","drive":"RWD","kind":"","year":2008},"rules":{"air":[30000,0]}},
 {"row":{"market":"US","make":"Mitsubishi","model":"Raider Pickup 4WD","engine":"3.7 L · 6 cyl","gear":"Automatic 4-spd","drive":"AWD","kind":"","year":2008},"rules":{"plug":[30000,0]}},
 {"row":{"market":"CA","make":"Scion","model":"FR-S","engine":"2.0 L · 4 cyl","gear":"AS6","drive":"","kind":"","year":2013},"rules":{"oil":[8000,6],"plug":[96000,72],"at":[96000,72]}},
 {"row":{"market":"CA","make":"Scion","model":"tC","engine":"2.5 L · 4 cyl","gear":"AS6","drive":"","kind":"","year":2013},"rules":{"cabin":[16000,12],"plug":[192000,144]}},
 {"row":{"market":"CA","make":"Scion","model":"iQ","engine":"1.3 L · 4 cyl","gear":"AV","drive":"","kind":"","year":2013},"rules":{"brakeService":[32000,24],"brakeFluid":[48000,36]}},
 {"row":{"market":"CA","make":"Genesis","model":"Electrified GV70","engine":"BEV · 320 kW","gear":"A1","drive":"","kind":"BEV","year":2027},"rules":{"visit":[12000,12],"rotate":[12000,12],"brakeService":[24000,24],"brakeFluid":[48000,48],"coolEV":[200000,120,40000,24]},"scope":"brand"},
 {"row":{"market":"CA","make":"Genesis","model":"G80 AWD","engine":"2.5 L · 4 cyl","gear":"AS8","drive":"AWD","kind":"","year":2027},"rules":{"oil":[10000,12],"rotate":[10000,12],"air":[40000,48],"brakeService":[40000,48],"plug":[70000,84],"cabin":[10000,12]},"scope":"brand"},
 {"row":{"market":"CA","make":"Genesis","model":"GV70 AWD","engine":"2.5 L · 4 cyl","gear":"AS8","drive":"AWD","kind":"","year":2027},"rules":{"oil":[10000,12],"rotate":[10000,12],"air":[40000,48],"brakeService":[40000,48],"plug":[70000,84]},"scope":"brand"},
 {"row":{"market":"US","make":"Mitsubishi","model":"Outlander PHEV","engine":"2.0 L · 4 cyl · PHEV","gear":"Automatic (A1)","drive":"AWD","kind":"PHEV","year":2019},"rules":{"oil":[7500,6],"plug":[105000,0]}},
 {"row":{"market":"US","make":"Mitsubishi","model":"Outlander PHEV","engine":"2.4 L · 4 cyl · PHEV","gear":"Automatic (A1)","drive":"AWD","kind":"PHEV","year":2022},"rules":{"brakeFluid":[45000,36],"coolEV":[0,240]}},
 {"row":{"market":"US","make":"Mitsubishi","model":"Lancer Evolution","engine":"2.0 L · 4 cyl · Turbo","gear":"Manual 5-spd","drive":"AWD","kind":"","year":2013},"rules":{"mt":[30000,60]}},
 {"row":{"market":"US","make":"Mitsubishi","model":"Lancer","engine":"2.0 L · 4 cyl · Turbo","gear":"Automatic (AM6)","drive":"AWD","kind":"","year":2013},"rules":{"at":[60000,120]}},
 {"row":{"market":"US","make":"Mitsubishi","model":"Outlander 2WD","engine":"2.5 L · 4 cyl","gear":"Automatic (AV-S8)","drive":"FWD","kind":"","year":2024},"rules":{"oilLimit":[10000,12],"rotate":[7500,0]},"scope":"specific"},
 {"row":{"market":"US","make":"Mitsubishi","model":"Eclipse Sportback","engine":"BEV · 160 kW AC 3-phase","gear":"Automatic (A1)","drive":"FWD","kind":"BEV","year":2027},"rules":{"brakeFluidSevere":[15000,12],"coolEV":[125000,180,75000,60]}},
 {"row":{"market":"CA","make":"Toyota","model":"GR Supra 3.0","engine":"3.0 L · 6 cyl","gear":"M6","drive":"","kind":"","year":2026},"rules":{}},
 {"row":{"market":"US","make":"Toyota","model":"GR Supra","engine":"3.0 L · 6 cyl · Turbo","gear":"Manual 6-spd","drive":"RWD","kind":"","year":2025},"scope":"monitor","scope":"monitor","rules":{"oil":[10000,12],"oilSevere":[5000,6],"brakeFluid":[30000,36,20000,24],"air":[40000,0],"plug":[40000,0]}},

 {"row":{"market":"CA","make":"Subaru","model":"Forester Hybrid AWD","engine":"2.5 L · 4 cyl · HEV","gear":"AV6","drive":"AWD","kind":"HEV","year":2026},"rules":{"visit":[10000,6],"oil":[10000,6],"oilSevere":[5000,3],"rotate":[10000,6]}},

 {"row":{"market":"CA","make":"Kia","model":"Rio","engine":"1.6 L · 4 cyl","gear":"A4","drive":"","kind":"","year":2007},"rules":{"oil":[6000,6],"at":[32000,16]}},
 {"row":{"market":"CA","make":"Kia","model":"Rio","engine":"1.6 L · 4 cyl","gear":"A4","drive":"","kind":"","year":2008},"rules":{"rotate":[12000,0],"brakeFluid":[64000,32]}},
 {"row":{"market":"CA","make":"Kia","model":"Magentis","engine":"2.4 L · 4 cyl","gear":"A4","drive":"","kind":"","year":2006},"rules":{"oil":[8000,4],"at":[56000,28]}},
 {"row":{"market":"US","make":"Hyundai","model":"Elantra","engine":"1.4 L · 4 cyl · Turbo","gear":"Automatic (AM7)","drive":"FWD","kind":"","year":2018},"rules":{"oil":[6000,12],"oilSevere":[3000,6],"air":[18000,36],"cabin":[6000,12],"rotate":[6000,0],"plug":[42000,0],"beltCheck":[60000,72,12000,24],"cool":[120000,120,30000,24]}},
 {"row":{"market":"US","make":"Jaguar","model":"XF","engine":"4.2 L · 8 cyl","gear":"Automatic (S6)","drive":"RWD","kind":"","year":2010},"rules":{"visit":[10000,12,0,0]}},
 {"row":{"market":"CA","make":"Jaguar","model":"F-TYPE Project 7 Convertible","engine":"5.0 L · 8 cyl","gear":"AS8","drive":"","kind":"","year":2016},"rules":{},"scope":"monitor"},
 {"row":{"market":"CA","make":"Aston Martin","model":"V8 Vantage","engine":"4.3 L · 8 cyl","gear":"M6","drive":"","kind":"","year":2007},"rules":{"visit":[1500,3,0,0],"oil":[16000,12],"air":[48000,36]}},
 {"row":{"market":"CA","make":"Aston Martin","model":"DBS","engine":"5.9 L · 12 cyl","gear":"M6","drive":"","kind":"","year":2011},"rules":{"visit":[16000,12]}},
 {"row":{"market":"CA","make":"Aston Martin","model":"DB11 V12","engine":"5.2 L · 12 cyl","gear":"A8","drive":"","kind":"","year":2017},"rules":{"visit":[16093,12]}},
 {"row":{"market":"US","make":"Aston Martin","model":"V8 Vantage S","engine":"4.7 L · 8 cyl","gear":"Manual 6-spd","drive":"RWD","kind":"","year":2016},"rules":{"visit":[10000,12]}},
 {"row":{"market":"US","make":"Aston Martin","model":"V8 Vantage ASM","engine":"4.3 L · 8 cyl","gear":"Automatic (S6)","drive":"RWD","kind":"","year":2007},"rules":{"visit":[1000,3,0,0],"oil":[10000,12],"air":[30000,36]}},

 {"row":{"market":"CA","make":"Maserati","model":"MC20 Spyder","engine":"3.0 L · 6 cyl","gear":"AS8","drive":"","kind":"","year":2023},"rules":{"visit":[15000,12]}},
 {"row":{"market":"US","make":"Maserati","model":"MC20 Spyder","engine":"3.0 L · 6 cyl · Turbo","gear":"Automatic (S8)","drive":"RWD","kind":"","year":2023},"rules":{"visit":[9320,12]}},

 {"row":{"market":"CA","make":"Kia","model":"Carnival Hybrid","engine":"1.6 L · 4 cyl · HEV","gear":"AM6","drive":"","kind":"HEV","year":2025},"rules":{"oil":[13000,12],"plug":[78000,0]}},
 {"row":{"market":"CA","make":"Kia","model":"Niro FE","engine":"1.6 L · 4 cyl","gear":"AM6","drive":"","kind":"","year":2024},"rules":{"plug":[156000,0]}},
 {"row":{"market":"CA","make":"Kia","model":"Sorento Hybrid AWD","engine":"1.6 L · 4 cyl · HEV","gear":"AM6","drive":"AWD","kind":"HEV","year":2026},"rules":{"rotate":[13000,12]}},
 {"row":{"market":"CA","make":"Kia","model":"Sorento Plug-in Hybrid","engine":"1.6 L · 4 cyl · PHEV · 67 kW","gear":"AM6","drive":"","kind":"PHEV","year":2026},"rules":{"oilSevere":[8000,6]}},
 {"row":{"market":"CA","make":"Kia","model":"Sportage","engine":"2.4 L · 4 cyl","gear":"AS6","drive":"","kind":"","year":2022},"rules":{"oil":[12000,12]}},
 {"row":{"market":"CA","make":"Kia","model":"Sportage AWD","engine":"2.0 L · 4 cyl","gear":"AS6","drive":"AWD","kind":"","year":2022},"rules":{"oil":[10000,12]}},
 {"row":{"market":"CA","make":"Kia","model":"Sportage AWD","engine":"2.5 L · 4 cyl","gear":"AS8","drive":"AWD","kind":"","year":2027},"rules":{"plug":[156000,0]}},
 {"row":{"market":"CA","make":"Kia","model":"Optima Hybrid","engine":"2.0 L · 4 cyl · HEV","gear":"AM6","drive":"","kind":"HEV","year":2019},"rules":{"oil":[12000,12]}},
 {"row":{"market":"CA","make":"Kia","model":"Optima Plug-in Hybrid","engine":"2.0 L · 4 cyl · PHEV · 50 kW","gear":"AM6","drive":"","kind":"PHEV","year":2019},"rules":{"air":[48000,48]}},
 {"row":{"market":"CA","make":"Hyundai","model":"Sonata","engine":"2.0 L · 4 cyl","gear":"AS6","drive":"","kind":"","year":2016},"rules":{"oil":[5000,6,8000,6],"oilSevere":[5000,3],"beltCheck":[96000,72,24000,24],"air":[48000,24],"cool":[192000,120,48000,24]}},
 {"row":{"market":"CA","make":"Hyundai","model":"Santa Fe Sport","engine":"2.4 L · 4 cyl","gear":"AS6","drive":"","kind":"","year":2016},"rules":{"oil":[12000,12],"oilSevere":[6000,6],"beltCheck":[96000,72,24000,24],"air":[48000,24],"cabin":[24000,12],"rotate":[12000,6],"cool":[96000,60,48000,24],"plug":[168000,84]}},
 {"row":{"market":"CA","make":"Jaguar","model":"F-TYPE Convertible","engine":"3.0 L · 6 cyl","gear":"AS8","drive":"","kind":"","year":2017},"rules":{},"scope":"monitor"},
 {"row":{"market":"CA","make":"Jaguar","model":"F-TYPE Convertible","engine":"3.0 L · 6 cyl","gear":"AS8","drive":"","kind":"","year":2020},"rules":{},"scope":"monitor"},
 {"row":{"market":"CA","make":"Jaguar","model":"F-PACE 35t","engine":"3.0 L · 6 cyl","gear":"AS8","drive":"","kind":"","year":2017},"rules":{},"scope":"monitor"},
 {"row":{"market":"CA","make":"Jaguar","model":"F-TYPE R Convertible AWD","engine":"5.0 L · 8 cyl","gear":"AS8","drive":"AWD","kind":"","year":2021},"rules":{},"scope":"monitor"},
 {"row":{"market":"CA","make":"Jaguar","model":"XE 20d AWD","engine":"2.0 L · 4 cyl · Diesel","gear":"AS8","drive":"AWD","kind":"Diesel","year":2017},"rules":{},"scope":"monitor"},
 {"row":{"market":"CA","make":"Jaguar","model":"XE 20d AWD","engine":"2.0 L · 4 cyl · Diesel","gear":"AS8","drive":"AWD","kind":"Diesel","year":2018},"rules":{},"scope":"monitor"},
 {"row":{"market":"CA","make":"Jaguar","model":"XE 35t AWD","engine":"3.0 L · 6 cyl","gear":"AS8","drive":"AWD","kind":"","year":2018},"rules":{},"scope":"monitor"},
 {"row":{"market":"CA","make":"Jaguar","model":"F-PACE 20d","engine":"2.0 L · 4 cyl · Diesel","gear":"AS8","drive":"","kind":"Diesel","year":2018},"rules":{},"scope":"monitor"},
 {"row":{"market":"CA","make":"Jaguar","model":"F-PACE 25t","engine":"2.0 L · 4 cyl","gear":"AS8","drive":"","kind":"","year":2020},"rules":{},"scope":"monitor"},
 {"row":{"market":"CA","make":"Jaguar","model":"E-PACE P250","engine":"2.0 L · 4 cyl","gear":"AS9","drive":"","kind":"","year":2020},"rules":{},"scope":"monitor"},
 {"row":{"market":"CA","make":"Jaguar","model":"E-PACE P250","engine":"2.0 L · 4 cyl","gear":"AS9","drive":"","kind":"","year":2021},"rules":{},"scope":"monitor"},
 {"row":{"market":"CA","make":"Jaguar","model":"E-PACE P250","engine":"2.0 L · 4 cyl","gear":"AS9","drive":"","kind":"","year":2022},"rules":{},"scope":"monitor"},
 {"row":{"market":"CA","make":"Jaguar","model":"E-PACE P250","engine":"2.0 L · 4 cyl","gear":"AS9","drive":"","kind":"","year":2023},"rules":{},"scope":"monitor"},
 {"row":{"market":"CA","make":"Jaguar","model":"E-PACE P250","engine":"2.0 L · 4 cyl","gear":"AS9","drive":"","kind":"","year":2024},"rules":{},"scope":"monitor"},
 {"row":{"market":"CA","make":"Jaguar","model":"F-PACE SVR","engine":"5.0 L · 8 cyl","gear":"AS8","drive":"","kind":"","year":2021},"rules":{},"scope":"monitor"},
 {"row":{"market":"CA","make":"Jaguar","model":"F-PACE SVR","engine":"5.0 L · 8 cyl","gear":"AS8","drive":"","kind":"","year":2022},"rules":{},"scope":"monitor"},
 {"row":{"market":"CA","make":"Jaguar","model":"F-PACE P250","engine":"2.0 L · 4 cyl","gear":"AS8","drive":"","kind":"","year":2023},"rules":{},"scope":"monitor"},
 {"row":{"market":"CA","make":"Jaguar","model":"F-PACE P250","engine":"2.0 L · 4 cyl","gear":"AS8","drive":"","kind":"","year":2024},"rules":{},"scope":"monitor"},
 {"row":{"market":"CA","make":"Jaguar","model":"F-TYPE P450 Convertible","engine":"5.0 L · 8 cyl","gear":"AS8","drive":"","kind":"","year":2024},"rules":{},"scope":"monitor"},
 {"row":{"market":"CA","make":"Jaguar","model":"F-Pace P250","engine":"2.0 L · 4 cyl","gear":"AS8","drive":"","kind":"","year":2025},"rules":{},"scope":"monitor"},
 {"row":{"market":"CA","make":"Hyundai","model":"Palisade","engine":"3.8 L · 6 cyl","gear":"AS8","drive":"","kind":"","year":2021},"rules":{"oil":[12000,12],"air":[36000,36],"cabin":[12000,12],"rotate":[12000,0],"plug":[156000,0],"beltCheck":[96000,72,24000,24],"cool":[192000,120,48000,24],"brakeFluid":[48000,48]}},
 {"row":{"market":"CA","make":"Land Rover","model":"Freelander 4X4","engine":"2.5 L · 6 cyl","gear":"AS5","drive":"4WD","kind":"","year":2005},"rules":{"brakeFluid":[60000,36]},"scope":"specific"},
 {"row":{"market":"CA","make":"Land Rover","model":"Range Rover 4X4","engine":"4.4 L · 8 cyl","gear":"AS5","drive":"4WD","kind":"","year":2005},"rules":{"visit":[24000,12]},"scope":"specific"},
 {"row":{"market":"CA","make":"Land Rover","model":"Range Rover 4X4","engine":"4.4 L · 8 cyl","gear":"AS6","drive":"4WD","kind":"","year":2009},"rules":{},"scope":"monitor"},
 {"row":{"market":"US","make":"Land Rover","model":"Freelander","engine":"2.5 L · 6 cyl","gear":"Automatic (S5)","drive":"AWD","kind":"","year":2005},"rules":{"brakeFluid":[36000,36]},"scope":"specific"},
 {"row":{"market":"US","make":"Land Rover","model":"Range Rover","engine":"4.4 L · 8 cyl","gear":"Automatic (S5)","drive":"AWD","kind":"","year":2005},"rules":{"visit":[15000,12]},"scope":"specific"},
 {"row":{"market":"US","make":"Land Rover","model":"Range Rover","engine":"4.4 L · 8 cyl","gear":"Automatic (S6)","drive":"AWD","kind":"","year":2009},"rules":{},"scope":"monitor"},
 {"row":{"market":"US","make":"Kia","model":"Optima","engine":"2.4 L · 4 cyl","gear":"Manual 5-spd","drive":"FWD","kind":"","year":2007},"rules":{"oil":[7500,6]}},
 {"row":{"market":"CA","make":"Kia","model":"Borrego","engine":"3.8 L · 6 cyl","gear":"AS5","drive":"","kind":"","year":2011},"rules":{"air":[48000,24]}},
 {"row":{"market":"CA","make":"Kia","model":"Rondo","engine":"2.0 L · 4 cyl","gear":"A6","drive":"","kind":"","year":2014},"rules":{"oil":[12000,12]}},
 {"row":{"market":"CA","make":"Kia","model":"Optima Hybrid","engine":"2.4 L · 4 cyl · HEV","gear":"AS6","drive":"","kind":"HEV","year":2012},"rules":{"cabin":[24000,12]}},
 {"row":{"market":"CA","make":"Kia","model":"Niro Plug-in Hybrid","engine":"1.6 L · 4 cyl · PHEV · 45 kW","gear":"AM6","drive":"","kind":"PHEV","year":2022},"rules":{"oilSevere":[8000,6]}},
 {"row":{"market":"CA","make":"Kia","model":"Niro Plug-in Hybrid","engine":"1.6 L · 4 cyl · PHEV · 45 kW","gear":"AM6","drive":"","kind":"PHEV","year":2019},"rules":{"rotate":[12000,0]}},
 {"row":{"market":"US","make":"Kia","model":"K900","engine":"3.8 L · 6 cyl","gear":"Automatic (S8)","drive":"RWD","kind":"","year":2018},"rules":{"oil":[7500,12]}},
 {"row":{"market":"US","make":"Kia","model":"Niro FE","engine":"1.6 L · 4 cyl · HEV","gear":"Automatic (AM6)","drive":"FWD","kind":"HEV","year":2018},"rules":{"cool":[120000,120,30000,24]}},
 {"row":{"market":"US","make":"Kia","model":"Optima Plug-in Hybrid","engine":"2.0 L · 4 cyl · PHEV","gear":"Automatic (AM6)","drive":"FWD","kind":"PHEV","year":2018},"rules":{"plug":[105000,84]}},
 {"row":{"market":"US","make":"Kia","model":"Sedona SXL","engine":"3.3 L · 6 cyl","gear":"Automatic (S6)","drive":"FWD","kind":"","year":2017},"rules":{"oil":[7500,0]}},
 {"row":{"market":"US","make":"Kia","model":"Seltos FWD","engine":"2.0 L · 4 cyl","gear":"Automatic (AV-S8)","drive":"FWD","kind":"","year":2022},"rules":{"air":[30000,0]}},
 {"row":{"market":"US","make":"Kia","model":"Sorento Hybrid","engine":"1.6 L · 4 cyl · Turbo · HEV","gear":"Automatic (AM-S6)","drive":"FWD","kind":"HEV","year":2021},"rules":{"oil":[6000,0]}},
 {"row":{"market":"US","make":"Kia","model":"Sorento Plug-in Hybrid","engine":"1.6 L · 4 cyl · Turbo · PHEV","gear":"Automatic (AM-S6)","drive":"AWD","kind":"PHEV","year":2022},"rules":{"oil":[8000,0]}},
 {"row":{"market":"MX","make":"Baic","model":"EU5","engine":"BEV","gear":"At","drive":"","kind":"BEV","year":2026},"rules":{}},
 {"row":{"market":"MX","make":"Baic","model":"X55","engine":"1.5 L","gear":"Dct","drive":"","kind":"","year":2025},"rules":{"visit":[5000,0,10000,0]}},

 {"row":{"market":"MX","make":"Volvo","model":"EX90","engine":"BEV","gear":"Automática","drive":"","kind":"BEV","year":2025},"rules":{"visit":[30000,0]}},
 {"row":{"market":"MX","make":"Volvo","model":"EX30","engine":"BEV","gear":"Automática","drive":"","kind":"BEV","year":2026},"rules":{"visit":[30000,0]}},
 {"row":{"market":"MX","make":"Volvo","model":"XC60","engine":"2.0 L · 4 cyl · HEV","gear":"Automática","drive":"","kind":"HEV","year":2025},"rules":{"visit":[15000,0]}},
 {"row":{"market":"MX","make":"Volvo","model":"XC90","engine":"2.0 L · 4 cyl · HEV","gear":"Automática","drive":"","kind":"HEV","year":2026},"rules":{"visit":[15000,0]}},
 {"row":{"market":"CA","make":"Genesis","model":"GV60 Performance AWD","engine":"BEV · 320 kW","gear":"A1","drive":"AWD","kind":"BEV","year":2027},"rules":{"visit":[12000,12],"rotate":[12000,12],"brakeFluid":[48000,48],"cabin":[24000,24],"cool":[200000,120,40000,24]}},
 {"row":{"market":"US","make":"Land Rover","model":"New Range Rover","engine":"4.4 L · 8 cyl · Turbo","gear":"Automatic (S8)","drive":"4WD","kind":"","year":2022},"rules":{"oil":[16000,12],"transfer":[144000,108,0,0]}},
 {"row":{"market":"US","make":"Land Rover","model":"New Range Rover","engine":"4.4 L · 8 cyl · Turbo","gear":"Automatic (S8)","drive":"4WD","kind":"","year":2023},"rules":{"plug":[32000,24]}},
 {"row":{"market":"US","make":"Land Rover","model":"New Range Rover P360 LWB MHEV","engine":"3.0 L · 6 cyl · Turbo · HEV","gear":"Automatic (S8)","drive":"4WD","kind":"HEV","year":2022},"rules":{"oil":[21000,24],"air":[21000,24]}},
 {"row":{"market":"US","make":"Land Rover","model":"New Range Rover P360 LWB MHEV","engine":"3.0 L · 6 cyl · Turbo · HEV","gear":"Automatic (S8)","drive":"4WD","kind":"HEV","year":2023},"rules":{"oil":[21000,24,0,0],"air":[42000,48,0,0]}},
 {"row":{"market":"US","make":"Land Rover","model":"New Range Rover Sport","engine":"4.4 L · 8 cyl · Turbo","gear":"Automatic (S8)","drive":"4WD","kind":"","year":2023},"rules":{"oil":[16000,12],"air":[80000,60],"cabin":[32000,24]}},
 {"row":{"market":"US","make":"Land Rover","model":"New Range Rover Sport P360 MHEV","engine":"3.0 L · 6 cyl · Turbo · HEV","gear":"Automatic (S8)","drive":"4WD","kind":"HEV","year":2023},"rules":{"transfer":[63000,72,0,0],"at":[105000,120,0,0]}},
 {"row":{"market":"CA","make":"Land Rover","model":"New Range Rover P400","engine":"3.0 L · 6 cyl","gear":"AS8","drive":"","kind":"","year":2022},"rules":{"oil":[34000,24],"cool":[170000,120,0,0]}},
 {"row":{"market":"CA","make":"Land Rover","model":"New Range Rover P530","engine":"4.4 L · 8 cyl","gear":"AS8","drive":"","kind":"","year":2022},"rules":{"oil":[26000,12],"plug":[52000,24]}},
 {"row":{"market":"US","make":"Land Rover","model":"New Range Rover P440 PHEV","engine":"3.0 L · 6 cyl · Turbo · PHEV","gear":"Automatic (S8)","drive":"4WD","kind":"PHEV","year":2023},"rules":{"oil":[21000,24,0,0],"at":[84000,96,0,0]}},
 {"row":{"market":"US","make":"Land Rover","model":"New Range Rover Sport P440 PHEV","engine":"3.0 L · 6 cyl · Turbo · PHEV","gear":"Automatic (S8)","drive":"4WD","kind":"PHEV","year":2023},"rules":{"at":[84000,96,0,0],"transfer":[63000,72,0,0]}},
 {"row":{"market":"CA","make":"Jaguar","model":"F-TYPE R Convertible AWD","engine":"5.0 L · 8 cyl","gear":"AS8","drive":"AWD","kind":"","year":2022},"rules":{"oil":[26000,12,0,0],"at":[232000,108,0,0],"transfer":[77000,36,0,0]}},
 {"row":{"market":"US","make":"Jaguar","model":"F-Type R AWD Coupe","engine":"5.0 L · 8 cyl · Supercharged","gear":"Automatic (S8)","drive":"AWD","kind":"","year":2022},"rules":{"oil":[16000,12],"air":[64000,48]}},
 {"row":{"market":"US","make":"Jaguar","model":"F-Type P450 RWD Coupe","engine":"5.0 L · 8 cyl · Supercharged","gear":"Automatic (S8)","drive":"RWD","kind":"","year":2023},"rules":{"brakeFluid":[32000,24],"cool":[160000,120,0,0]}},
 {"row":{"market":"CA","make":"Jaguar","model":"F-TYPE P450 Coupe AWD","engine":"5.0 L · 8 cyl","gear":"AS8","drive":"AWD","kind":"","year":2023},"rules":{"oil":[26000,12],"at":[234000,108,0,0],"plug":[156000,72,0,0],"frontDiff":[234000,108,0,0]}},
 {"row":{"market":"CA","make":"Jaguar","model":"XF P300 AWD","engine":"2.0 L · 4 cyl","gear":"AS8","drive":"AWD","kind":"","year":2022},"rules":{"oil":[34000,24],"cabin":[34000,24],"at":[170000,120,0,0]}},
 {"row":{"market":"US","make":"Jaguar","model":"XF P250","engine":"2.0 L · 4 cyl · Turbo","gear":"Automatic (S8)","drive":"RWD","kind":"","year":2022},"rules":{"oil":[21000,24],"plug":[63000,72,0,0]}},
 {"row":{"market":"CA","make":"Kia","model":"Magentis","engine":"2.4 L · 4 cyl","gear":"A5","drive":"","kind":"","year":2008},"rules":{"oil":[8000,4],"at":[32000,16]}},
 {"row":{"market":"CA","make":"Kia","model":"Spectra","engine":"2.0 L · 4 cyl","gear":"A4","drive":"","kind":"","year":2008},"rules":{"oil":[6000,6]}},
 {"row":{"market":"US","make":"Kia","model":"Niro","engine":"1.6 L · 4 cyl · HEV","gear":"Automatic (AM-S6)","drive":"FWD","kind":"HEV","year":2022},"rules":{"plug":[96000,0]}},
 {"row":{"market":"US","make":"Kia","model":"Niro Plug-in Hybrid","engine":"1.6 L · 4 cyl · PHEV","gear":"Automatic (AM-S6)","drive":"FWD","kind":"PHEV","year":2022},"rules":{"oil":[8000,12]}},
 {"row":{"market":"CA","make":"Ineos","model":"Grenadier Quartermaster Black","engine":"3.0 L · 6 cyl","gear":"A8","drive":"","kind":"","year":2026},"rules":{"visit":[19312,12]}},
 {"row":{"market":"US","make":"Ineos Automotive","model":"Grenadier Trialmaster Edition","engine":"3.0 L · 6 cyl · Turbo","gear":"Automatic (S8)","drive":"4WD","kind":"","year":2026},"rules":{"visit":[12000,12]}},

 {"row":{"market":"CA","make":"Jaguar","model":"F-PACE 35t","engine":"3.0 L · 6 cyl","gear":"AS8","drive":"","kind":"","year":2018},"rules":{"visit":[26000,12]},"scope":"specific"},
 {"row":{"market":"CA","make":"Jaguar","model":"F-PACE 25t","engine":"2.0 L · 4 cyl","gear":"AS8","drive":"","kind":"","year":2018},"rules":{"visit":[26000,12]},"scope":"specific"},
 {"row":{"market":"CA","make":"Land Rover","model":"New Range Rover P400","engine":"3.0 L · 6 cyl","gear":"AS8","drive":"","kind":"","year":2022},"rules":{"oil":[34000,24],"air":[34000,24],"cabin":[34000,24],"plug":[102000,72,0,0],"at":[170000,120,0,0],"transfer":[170000,120,0,0],"frontDiff":[170000,120,0,0],"cool":[170000,120,0,0]},"scope":"specific"},
 {"row":{"market":"CA","make":"Land Rover","model":"New Range Rover P530","engine":"4.4 L · 8 cyl","gear":"AS8","drive":"","kind":"","year":2022},"rules":{"oil":[26000,12],"air":[52000,24],"cabin":[26000,12],"plug":[52000,24],"at":[234000,108,0,0],"transfer":[234000,108,0,0],"frontDiff":[234000,108,0,0],"cool":[260000,120,0,0]},"scope":"specific"},
 {"row":{"market":"US","make":"Land Rover","model":"Evoque","engine":"2.0 L · 4 cyl · Turbo","gear":"Automatic (S9)","drive":"AWD","kind":"","year":2020},"rules":{},"scope":"monitor"},
 {"row":{"market":"US","make":"Land Rover","model":"Evoque","engine":"2.0 L · 4 cyl · Turbo","gear":"Automatic (S9)","drive":"AWD","kind":"","year":2021},"rules":{},"scope":"monitor"},
 {"row":{"market":"US","make":"Land Rover","model":"Evoque MHEV","engine":"2.0 L · 4 cyl · Turbo · HEV","gear":"Automatic (S9)","drive":"AWD","kind":"HEV","year":2020},"rules":{},"scope":"monitor"},
 {"row":{"market":"US","make":"Land Rover","model":"New Range Rover P440 PHEV","engine":"3.0 L · 6 cyl · Turbo · PHEV","gear":"Automatic (S8)","drive":"4WD","kind":"PHEV","year":2023},"rules":{"oil":[21000,24,0,0],"cabin":[21000,24,0,0],"air":[84000,96,0,0],"plug":[63000,72,0,0],"at":[84000,96,0,0],"transfer":[63000,72,0,0]},"scope":"specific"},
 {"row":{"market":"US","make":"Land Rover","model":"New Range Rover Sport P440 PHEV","engine":"3.0 L · 6 cyl · Turbo · PHEV","gear":"Automatic (S8)","drive":"4WD","kind":"PHEV","year":2023},"rules":{"oil":[21000,24],"air":[84000,96,0,0],"cabin":[21000,24],"plug":[63000,72,0,0],"at":[84000,96,0,0],"transfer":[63000,72,0,0],"frontDiff":[105000,120,0,0],"cool":[105000,120,0,0]},"scope":"specific"},
 {"row":{"market":"CA","make":"Hyundai","model":"Kona Electric","engine":"BEV · 150 kW","gear":"A1","drive":"","kind":"BEV","year":2026},"rules":{"visit":[12000,12],"rotate":[12000,12],"cabin":[24000,24],"brakeFluid":[48000,48],"cool":[200000,120,40000,24]}},
 {"row":{"market":"CA","make":"Hyundai","model":"IONIQ 9","engine":"BEV · 160 kW","gear":"A1","drive":"","kind":"BEV","year":2026},"rules":{"visit":[12000,12],"rotate":[12000,12],"cabin":[24000,24],"brakeFluid":[48000,48],"cool":[192000,120,36000,24]}},
 {"row":{"market":"US","make":"Hyundai","model":"Elantra","engine":"1.6 L · 4 cyl · Turbo","gear":"Automatic (AM-S7)","drive":"FWD","kind":"","year":2026},"rules":{"oil":[8000,12],"rotate":[8000,12],"cabin":[16000,24],"air":[24000,36],"plug":[48000,0],"brakeFluid":[48000,48],"cool":[120000,120,24000,24],"beltCheck":[48000,72,8000,12]}},
 {"row":{"market":"US","make":"Hyundai","model":"Kona Electric Long Range","engine":"BEV · 150 kW PMSM","gear":"Automatic (A1)","drive":"FWD","kind":"BEV","year":2024},"rules":{"rotate":[8000,12],"cabin":[16000,24],"brakeFluid":[48000,48],"cool":[120000,120,24000,24]}},
 {"row":{"market":"US","make":"Hyundai","model":"Sonata AWD","engine":"2.5 L · 4 cyl","gear":"Automatic (S8)","drive":"AWD","kind":"","year":2024},"rules":{"oil":[8000,12],"rotate":[8000,12],"cabin":[16000,24],"air":[24000,36],"plug":[96000,0],"brakeFluid":[48000,48],"cool":[120000,120,24000,24],"beltCheck":[48000,72,8000,12]}},
 {"row":{"market":"US","make":"Hyundai","model":"Ioniq 5 N","engine":"BEV · 166 and 282 kW PMSM","gear":"Automatic (A1)","drive":"AWD","kind":"BEV","year":2026},"rules":{"rotate":[8000,12],"cabin":[16000,24],"brakeFluid":[48000,48],"cool":[120000,120,24000,24]}},
 {"row":{"market":"US","make":"Kia","model":"Forte","engine":"2.0 L · 4 cyl","gear":"Manual 6-spd","drive":"FWD","kind":"","year":2017},"rules":{"oil":[7500,12],"oilSevere":[3750,6]}},
 {"row":{"market":"US","make":"Kia","model":"Forte 5","engine":"1.6 L · 4 cyl · Turbo","gear":"Manual 6-spd","drive":"FWD","kind":"","year":2017},"rules":{"oil":[6500,6],"rotate":[7500,12]}},
 {"row":{"market":"US","make":"Kia","model":"Sportage FE AWD","engine":"2.4 L · 4 cyl","gear":"Automatic (S6)","drive":"AWD","kind":"","year":2017},"rules":{"oil":[7500,0],"air":[30000,0]}},
 {"row":{"market":"US","make":"Kia","model":"Seltos AWD","engine":"1.6 L · 4 cyl · Turbo","gear":"Automatic (AM-S7)","drive":"AWD","kind":"","year":2021},"rules":{"oil":[6000,0]}},
 {"row":{"market":"US","make":"Kia","model":"Seltos FWD","engine":"2.0 L · 4 cyl","gear":"Automatic (AV-S8)","drive":"FWD","kind":"","year":2021},"rules":{"oil":[7500,0]}},
 {"row":{"market":"US","make":"Acura","model":"RLX","engine":"3.5 L · 6 cyl","gear":"Automatic (S6)","drive":"FWD","kind":"","year":2015},"rules":{"oilLimit":[0,12],"brakeFluid":[0,36]}},
 {"row":{"market":"US","make":"Acura","model":"RLX Hybrid","engine":"3.5 L · 6 cyl · HEV","gear":"Automatic (S7)","drive":"AWD","kind":"HEV","year":2014},"rules":{}},
 {"row":{"market":"US","make":"Acura","model":"MDX Hybrid AWD","engine":"3.0 L · 6 cyl · HEV","gear":"Automatic (AM-S7)","drive":"AWD","kind":"HEV","year":2019},"rules":{"brakeFluid":[0,36]}},
 {"row":{"market":"US","make":"Honda","model":"CR-V FWD","engine":"2.0 L · 4 cyl · HEV","gear":"Automatic (variable gear ratios)","drive":"FWD","kind":"HEV","year":2027},"rules":{}},

 {"row":{"market":"CA","make":"Hyundai","model":"Genesis AWD","engine":"3.8 L · 6 cyl","gear":"AS8","drive":"AWD","kind":"","year":2016},"rules":{"air":[48000,24],"oilSevere":[6000,6]}},
 {"row":{"market":"CA","make":"Hyundai","model":"Kona AWD","engine":"1.6 L · 4 cyl","gear":"AM7","drive":"AWD","kind":"","year":2023},"rules":{}},
 {"row":{"market":"US","make":"Hyundai","model":"Venue","engine":"1.6 L · 4 cyl","gear":"Automatic (AV-S1)","drive":"FWD","kind":"","year":2027},"rules":{"oil":[8000,12]}},
 {"row":{"market":"CA","make":"Jaguar","model":"XJ R-Sport 3.0 AWD","engine":"3.0 L · 6 cyl","gear":"AS8","drive":"AWD","kind":"","year":2017},"rules":{"visit":[26000,12]}},
 {"row":{"market":"CA","make":"Jaguar","model":"XJR LWB","engine":"5.0 L · 8 cyl","gear":"AS8","drive":"","kind":"","year":2017},"rules":{"visit":[26000,12]}},
 {"row":{"market":"CA","make":"Jaguar","model":"XE 35t AWD","engine":"3.0 L · 6 cyl","gear":"AS8","drive":"AWD","kind":"","year":2017},"rules":{"visit":[26000,12]}},
 {"row":{"market":"CA","make":"Jaguar","model":"XF 35t AWD","engine":"3.0 L · 6 cyl","gear":"AS8","drive":"AWD","kind":"","year":2017},"rules":{"visit":[26000,12,0,0]}},
 {"row":{"market":"CA","make":"Jaguar","model":"F-TYPE Convertible","engine":"3.0 L · 6 cyl","gear":"AS8","drive":"","kind":"","year":2018},"rules":{"visit":[26000,12]}},
 {"row":{"market":"CA","make":"Jaguar","model":"XF 30t AWD","engine":"2.0 L · 4 cyl","gear":"AS8","drive":"AWD","kind":"","year":2020},"rules":{},"scope":"monitor"},
 {"row":{"market":"CA","make":"Subaru","model":"Crosstrek AWD","engine":"2.0 L · 4 cyl","gear":"M5","drive":"AWD","kind":"","year":2017},"rules":{"rotate":[12000,0]}},
 {"row":{"market":"CA","make":"Subaru","model":"Crosstrek AWD","engine":"2.5 L · 4 cyl","gear":"AV8","drive":"AWD","kind":"","year":2023},"rules":{"rotate":[10000,0]}},
 {"row":{"market":"US","make":"Subaru","model":"Tribeca AWD","engine":"3.6 L · 6 cyl","gear":"Automatic (S5)","drive":"AWD","kind":"","year":2009},"rules":{"rotate":[7500,0]}},

 {"row":{"market":"CA","make":"Kia","model":"Seltos","engine":"2.0 L · 4 cyl","gear":"AV1","drive":"","kind":"","year":2027},"rules":{"plug":[156000,0]}},
 {"row":{"market":"CA","make":"Kia","model":"Seltos Hybrid AWD","engine":"1.6 L · 4 cyl · HEV","gear":"AM6","drive":"AWD","kind":"HEV","year":2027},"rules":{"oil":[13000,12]}},
 {"row":{"market":"CA","make":"Kia","model":"Niro FE","engine":"1.6 L · 4 cyl","gear":"AM6","drive":"","kind":"","year":2026},"rules":{"oil":[13000,12]}},
 {"row":{"market":"CA","make":"Kia","model":"Soul","engine":"2.0 L · 4 cyl","gear":"AV","drive":"","kind":"","year":2025},"rules":{"oil":[12000,12]}},
 {"row":{"market":"CA","make":"Kia","model":"Sorento AWD","engine":"2.5 L · 4 cyl","gear":"AM8","drive":"AWD","kind":"","year":2025},"rules":{"oilSevere":[8000,6],"plug":[78000,0]}},
 {"row":{"market":"CA","make":"Kia","model":"PV5","engine":"BEV · 120 kW","gear":"A1","drive":"","kind":"BEV","year":2027},"rules":{"rotate":[10000,0]}},
 {"row":{"market":"CA","make":"Kia","model":"EV4 Light","engine":"BEV · 150 kW","gear":"A1","drive":"","kind":"BEV","year":2026},"rules":{"rotate":[13000,0]}},
 {"row":{"market":"CA","make":"Kia","model":"EV3 Light","engine":"BEV · 150 kW","gear":"A1","drive":"","kind":"BEV","year":2027},"rules":{"rotate":[13000,0]}},
 {"row":{"market":"CA","make":"Kia","model":"EV5 Land AWD","engine":"BEV · 195 kW","gear":"A1","drive":"AWD","kind":"BEV","year":2027},"rules":{"rotate":[13000,0]}},
 {"row":{"market":"US","make":"Kia","model":"Sorento Plug-in Hybrid","engine":"1.6 L · 4 cyl · Turbo · PHEV","gear":"Automatic (AM-S6)","drive":"AWD","kind":"PHEV","year":2024},"rules":{"rotate":[8000,0]}},
 {"row":{"market":"CA","make":"Hyundai","model":"Elantra Hybrid Blue","engine":"1.6 L · 4 cyl · HEV","gear":"AM6","drive":"","kind":"HEV","year":2022},"rules":{"oil":[8000,6],"cabin":[16000,12],"air":[32000,24],"plug":[160000,84]}},
 {"row":{"market":"CA","make":"Hyundai","model":"Sonata","engine":"2.5 L · 4 cyl","gear":"AM8","drive":"","kind":"","year":2023},"rules":{"oil":[8000,6],"rotate":[16000,12],"cabin":[16000,12],"air":[32000,24],"brakeFluid":[48000,36],"plug":[160000,84],"cool":[192000,120,48000,24]}},
 {"row":{"market":"US","make":"Hyundai","model":"Genesis Coupe","engine":"2.0 L · 4 cyl · Turbo","gear":"Automatic 5-spd","drive":"RWD","kind":"","year":2011},"rules":{"oil":[3000,6,4800,6]}},
 {"row":{"market":"US","make":"Hyundai","model":"Santa Fe Hybrid","engine":"1.6 L · 4 cyl · Turbo · HEV","gear":"Automatic (AM-S6)","drive":"AWD","kind":"HEV","year":2022},"rules":{"oil":[8000,12],"oilSevere":[5000,6],"air":[24000,36],"plug":[96000,0],"rotate":[8000,0],"cabin":[16000,12],"cool":[80000,120,24000,24],"brakeFluid":[48000,48]}},
 {"row":{"market":"US","make":"Jaguar","model":"XJ","engine":"3.0 L · 6 cyl · Supercharged","gear":"Automatic (S8)","drive":"RWD","kind":"","year":2019},"rules":{},"scope":"monitor"},
 {"row":{"market":"US","make":"Jaguar","model":"F-Pace","engine":"2.0 L · 4 cyl · Turbo · Diesel","gear":"Automatic (S8)","drive":"AWD","kind":"Diesel","year":2019},"rules":{},"scope":"monitor"},
 {"row":{"market":"US","make":"Jaguar","model":"XE AWD","engine":"2.0 L · 4 cyl · Turbo","gear":"Automatic (S8)","drive":"AWD","kind":"","year":2020},"rules":{},"scope":"monitor"},
 {"row":{"market":"US","make":"Jaguar","model":"I-Pace","engine":"BEV · 147 and 147 kW AC 3-Phase","gear":"Automatic (A1)","drive":"4WD","kind":"BEV","year":2020},"rules":{},"scope":"monitor"},
 {"row":{"market":"US","make":"Jaguar","model":"E-Pace MHEV","engine":"2.0 L · 4 cyl · Turbo · HEV","gear":"Automatic (S9)","drive":"AWD","kind":"HEV","year":2021},"rules":{},"scope":"monitor"},
 {"row":{"market":"US","make":"Jaguar","model":"F-Type R AWD Convertible","engine":"5.0 L · 8 cyl · Supercharged","gear":"Automatic (S8)","drive":"AWD","kind":"","year":2022},"rules":{"oil":[16000,12],"air":[64000,48],"cabin":[32000,24],"plug":[96000,72,0,0],"at":[144000,108,0,0],"cool":[160000,120,0,0],"brakeFluid":[32000,24],"transfer":[48000,36],"frontDiff":[144000,108,0,0]},"scope":"specific"},
 {"row":{"market":"US","make":"Jaguar","model":"XF P250","engine":"2.0 L · 4 cyl · Turbo","gear":"Automatic (S8)","drive":"RWD","kind":"","year":2023},"rules":{},"scope":"monitor"},
 {"row":{"market":"US","make":"Jaguar","model":"I-Pace EV400 (20 inch tires)","engine":"BEV · 147 kW PMSM","gear":"Automatic (A1)","drive":"4WD","kind":"BEV","year":2024},"rules":{},"scope":"monitor"},
 {"row":{"market":"US","make":"Jaguar","model":"F-Pace MHEV","engine":"3.0 L · 6 cyl · Turbo · HEV","gear":"Automatic (S8)","drive":"4WD","kind":"HEV","year":2025},"rules":{},"scope":"monitor"},
 {"row":{"market":"US","make":"Jaguar","model":"F-Pace SVR","engine":"5.0 L · 8 cyl · Supercharged","gear":"Automatic (S8)","drive":"AWD","kind":"","year":2026},"rules":{},"scope":"monitor"},
 {"row":{"market":"CA","make":"Suzuki","model":"Equator 4X4","engine":"4.0 L · 6 cyl","gear":"A5","drive":"4WD","kind":"","year":2010},"rules":{"oil":[12000,6],"plug":[169000,0]}},
 {"row":{"market":"US","make":"Suzuki","model":"Equator 2WD","engine":"2.5 L · 4 cyl","gear":"Automatic 5-spd","drive":"RWD","kind":"","year":2010},"rules":{"oil":[7500,6],"plug":[105000,0]}},
 {"row":{"market":"US","make":"Suzuki","model":"Equator 2WD","engine":"2.5 L · 4 cyl","gear":"Manual 5-spd","drive":"RWD","kind":"","year":2010},"rules":{"oil":[7500,6],"plug":[105000,0]}},
 {"row":{"market":"CA","make":"Kia","model":"Seltos","engine":"2.0 L · 4 cyl","gear":"AV8","drive":"","kind":"","year":2021},"rules":{"oil":[12000,12],"plug":[156000,0]}},
 {"row":{"market":"CA","make":"Kia","model":"Seltos AWD","engine":"1.6 L · 4 cyl","gear":"AM7","drive":"AWD","kind":"","year":2021},"rules":{"oil":[10000,12],"plug":[70000,0]}},
 {"row":{"market":"CA","make":"Kia","model":"Niro Plug-in Hybrid","engine":"1.6 L · 4 cyl · PHEV · 45 kW","gear":"AM6","drive":"","kind":"PHEV","year":2021},"rules":{"oil":[12000,12],"plug":[150000,120]}},
 {"row":{"market":"US","make":"Kia","model":"Forte","engine":"2.0 L · 4 cyl","gear":"Manual 6-spd","drive":"FWD","kind":"","year":2018},"rules":{"oil":[7500,0]}},
 {"row":{"market":"US","make":"Kia","model":"Cadenza","engine":"3.3 L · 6 cyl","gear":"Automatic 6-spd","drive":"FWD","kind":"","year":2014},"rules":{"oil":[7500,6]}},
 {"row":{"market":"US","make":"Kia","model":"Sportage SX AWD","engine":"2.0 L · 4 cyl · Turbo","gear":"Automatic (S6)","drive":"AWD","kind":"","year":2016},"rules":{"oil":[3000,0,5000,0]}},
 {"row":{"market":"US","make":"Kia","model":"Niro Electric","engine":"BEV · 150 kW AC PMSM","gear":"Automatic (A1)","drive":"FWD","kind":"BEV","year":2021},"rules":{"cabin":[15000,0]}},
 {"row":{"market":"US","make":"Hyundai","model":"Entourage","engine":"3.8 L · 6 cyl","gear":"Automatic 5-spd","drive":"FWD","kind":"","year":2009},"rules":{"oil":[7500,6],"oilSevere":[3000,3],"cool":[60000,60,30000,24]}},
 {"row":{"market":"US","make":"Hyundai","model":"Elantra Touring","engine":"2.0 L · 4 cyl","gear":"Automatic 4-spd","drive":"FWD","kind":"","year":2011},"rules":{"oil":[7500,12],"oilSevere":[3750,6],"plug":[100000,120],"cool":[120000,120,30000,24]}},
 {"row":{"market":"US","make":"Hyundai","model":"Genesis Coupe","engine":"2.0 L · 4 cyl · Turbo","gear":"Automatic 5-spd","drive":"RWD","kind":"","year":2010},"rules":{"oil":[3000,6,4800,6],"oilSevere":[3000,3],"cool":[60000,60,25000,24],"plug":[100000,120]}},
 {"row":{"market":"US","make":"Hyundai","model":"Sonata","engine":"2.4 L · 4 cyl","gear":"Automatic 5-spd","drive":"FWD","kind":"","year":2010},"rules":{"oil":[7500,6],"oilSevere":[3000,3]}},
 {"row":{"market":"US","make":"Hyundai","model":"Nexo","engine":"FCEV","gear":"Automatic (A1)","drive":"FWD","kind":"FCEV","year":2021},"rules":{"visit":[6000,24],"cool":[120000,120,30000,24],"cabin":[6000,12]}},
 {"row":{"market":"US","make":"Hyundai","model":"Nexo","engine":"FCEV","gear":"Automatic (A1)","drive":"FWD","kind":"FCEV","year":2022},"rules":{"visit":[6000,24],"cool":[120000,120,30000,24],"cabin":[6000,12]}},
 {"row":{"market":"US","make":"Hyundai","model":"Veloster N","engine":"2.0 L · 4 cyl · Turbo","gear":"Manual 6-spd","drive":"FWD","kind":"","year":2021},"rules":{"oil":[6000,12],"oilSevere":[3000,6],"rotate":[6000,0],"cabin":[12000,12],"plug":[42000,0],"beltCheck":[60000,72,15000,24]}},
 {"row":{"market":"US","make":"Hyundai","model":"Santa Fe Plug-in Hybrid","engine":"1.6 L · 4 cyl · Turbo · PHEV","gear":"Automatic (AM-S6)","drive":"AWD","kind":"PHEV","year":2022},"rules":{"oil":[8000,12],"oilSevere":[5000,6],"air":[24000,36],"plug":[96000,0],"rotate":[8000,0],"cabin":[16000,12],"cool":[80000,120,24000,24],"brakeFluid":[48000,48]}},
 {"row":{"market":"US","make":"Genesis","model":"GV80 AWD","engine":"2.5 L · 4 cyl · Turbo","gear":"Automatic (S8)","drive":"AWD","kind":"","year":2024},"rules":{"oil":[8000,12],"air":[24000,36],"rotate":[8000,12],"cool":[120000,120,24000,24],"brakeFluid":[48000,48],"beltCheck":[48000,72,8000,12]}},
 {"row":{"market":"US","make":"Hyundai","model":"Palisade Hybrid AWD","engine":"2.5 L · 4 cyl · Turbo · HEV","gear":"Automatic (AM-S6)","drive":"AWD","kind":"HEV","year":2027},"rules":{"oil":[8000,12],"air":[24000,36],"plug":[48000,0],"rotate":[8000,12],"cool":[120000,120,24000,24]}},
 {"row":{"market":"CA","make":"Mitsubishi","model":"Outlander 4X4","engine":"3.0 L · 6 cyl","gear":"AS6","drive":"4WD","kind":"","year":2007},"rules":{"oil":[12000,6],"oilSevere":[6000,3],"plug":[168000,84]}},

 {"row":{"market":"US","make":"Mitsubishi","model":"Outlander 4WD","engine":"2.5 L · 4 cyl","gear":"Automatic (AV-S8)","drive":"4WD","kind":"","year":2025},"rules":{"oilLimit":[10000,12]}},

 {"row":{"market":"US","make":"Mitsubishi","model":"Outlander Sport 4WD","engine":"2.0 L · 4 cyl","gear":"Automatic (AV-S6)","drive":"4WD","kind":"","year":2026},"rules":{}},
 {"row":{"market":"US","make":"Mitsubishi","model":"Eclipse Cross 4WD","engine":"1.5 L · 4 cyl · Turbo","gear":"Automatic (AV-S8)","drive":"4WD","kind":"","year":2026},"rules":{}},
 {"row":{"market":"US","make":"Mitsubishi","model":"Outlander Sport 4WD","engine":"2.4 L · 4 cyl","gear":"Automatic (AV-S6)","drive":"4WD","kind":"","year":2026},"rules":{}},
 {"row":{"market":"US","make":"Hyundai","model":"Santa Fe Hybrid AWD","engine":"1.6 L · 4 cyl · Turbo · HEV","gear":"Automatic (AM-S6)","drive":"AWD","kind":"HEV","year":2027},"rules":{"oil":[8000,12],"air":[24000,36],"plug":[48000,0],"rotate":[8000,12],"cool":[120000,120,24000,24],"brakeFluid":[48000,48]}},
 {"row":{"market":"US","make":"Hyundai","model":"Ioniq 5 AWD XRT","engine":"BEV · 74 and 165 kW PMSM","gear":"Automatic (A1)","drive":"AWD","kind":"BEV","year":2026},"rules":{"rotate":[8000,12],"cool":[120000,120,24000,24],"brakeFluid":[48000,48]}},
 {"row":{"market":"US","make":"Hyundai","model":"Tucson Plug-in Hybrid","engine":"1.6 L · 4 cyl · Turbo · PHEV","gear":"Automatic (AM-S6)","drive":"AWD","kind":"PHEV","year":2026},"rules":{"oil":[8000,12],"oilSevere":[5000,6],"air":[24000,36],"rotate":[8000,12],"plug":[48000,0],"cool":[120000,120,24000,24],"cabin":[16000,24],"brakeFluid":[48000,48]}},
 {"row":{"market":"US","make":"Genesis","model":"GV80 AWD","engine":"2.5 L · 4 cyl · Turbo","gear":"Automatic (S8)","drive":"AWD","kind":"","year":2027},"rules":{"oil":[8000,12],"air":[24000,36],"rotate":[8000,12],"brakeFluid":[48000,48],"cool":[120000,120,24000,24],"beltCheck":[48000,72,8000,12]}},
 {"row":{"market":"US","make":"Hyundai","model":"Ioniq 5 AWD XRT","engine":"BEV · 74 and 165 kW PMSM","gear":"Automatic (A1)","drive":"AWD","kind":"BEV","year":2027},"rules":{"cool":[120000,120,24000,24],"brakeFluid":[48000,48],"rotate":[8000,12]}},
 {"row":{"market":"US","make":"Genesis","model":"G80 AWD","engine":"2.5 L · 4 cyl · Turbo","gear":"Automatic (S8)","drive":"AWD","kind":"","year":2026},"rules":{"oil":[8000,12],"air":[24000,36],"rotate":[8000,12],"brakeFluid":[48000,48],"cool":[120000,120,24000,24],"beltCheck":[48000,72,8000,12],"oilSevere":[5000,6]}},
 {"row":{"market":"US","make":"Hyundai","model":"Palisade AWD","engine":"3.5 L · 6 cyl","gear":"Automatic (S8)","drive":"AWD","kind":"","year":2027},"rules":{"brakeFluid":[48000,48]}},
 {"row":{"market":"CA","make":"Mitsubishi","model":"Eclipse Cross 4WD","engine":"1.5 L · 4 cyl","gear":"AV8","drive":"4WD","kind":"","year":2026},"rules":{}},

 {"row":{"market":"CA","make":"Kia","model":"K5 AWD","engine":"1.6 L · 4 cyl","gear":"AS8","drive":"AWD","kind":"","year":2021},"rules":{"oil":[10000,12],"plug":[70000,0]}},
 {"row":{"market":"CA","make":"Kia","model":"K5","engine":"2.5 L · 4 cyl","gear":"AM8","drive":"","kind":"","year":2024},"rules":{"oil":[13000,12],"plug":[78000,0]}},
 {"row":{"market":"CA","make":"Kia","model":"Stinger AWD","engine":"3.3 L · 6 cyl","gear":"AS8","drive":"AWD","kind":"","year":2021},"rules":{"cabin":[24000,24]}},
 {"row":{"market":"CA","make":"Kia","model":"Carnival","engine":"3.5 L · 6 cyl","gear":"AS8","drive":"","kind":"","year":2022},"rules":{"plug":[156000,0]}},
 {"row":{"market":"CA","make":"Kia","model":"Telluride Hybrid AWD","engine":"2.5 L · 4 cyl · HEV","gear":"AM6","drive":"AWD","kind":"HEV","year":2027},"rules":{"oilSevere":[8000,6]}},
 {"row":{"market":"US","make":"Kia","model":"K4 Hatchback","engine":"1.6 L · 4 cyl · Turbo","gear":"Automatic (S8)","drive":"FWD","kind":"","year":2027},"rules":{"plug":[48000,0]}},
 {"row":{"market":"US","make":"Kia","model":"K4 without DMS","engine":"2.0 L · 4 cyl","gear":"Automatic (AV-S1)","drive":"FWD","kind":"","year":2027},"rules":{"plug":[96000,0]}},
 {"row":{"market":"CA","make":"Bentley","model":"Continental GT","engine":"6.0 L · 12 cyl","gear":"AS6","drive":"","kind":"","year":2006},"rules":{"oil":[16000,12],"brakeFluid":[32000,24],"cabin":[16000,12],"air":[64000,48],"plug":[64000,48]}},
 {"row":{"market":"US","make":"Bentley","model":"Continental GT","engine":"6.0 L · 12 cyl · Turbo","gear":"Automatic (S6)","drive":"AWD","kind":"","year":2010},"rules":{"oil":[10000,12],"brakeFluid":[20000,24],"cabin":[10000,12],"air":[40000,48],"plug":[40000,48]}},
 {"row":{"market":"CA","make":"Bentley","model":"Arnage","engine":"6.7 L · 8 cyl","gear":"AS6","drive":"","kind":"","year":2007},"rules":{"visit":[16093,12]}},
 {"row":{"market":"US","make":"Bentley","model":"Arnage RL","engine":"6.7 L · 8 cyl · Turbo","gear":"Automatic (S6)","drive":"RWD","kind":"","year":2009},"rules":{"visit":[10000,12]}},
 {"row":{"market":"CA","make":"Bentley","model":"Azure","engine":"6.8 L · 8 cyl","gear":"AS6","drive":"","kind":"","year":2009},"rules":{"visit":[16093,12]}},
 {"row":{"market":"US","make":"Bentley","model":"Brooklands","engine":"6.8 L · 8 cyl · Turbo","gear":"Automatic 6-spd","drive":"RWD","kind":"","year":2010},"rules":{"visit":[10000,12]}},
 {"row":{"market":"CA","make":"Porsche","model":"718 Boxster GTS","engine":"4.0 L · 6 cyl","gear":"AM7","drive":"","kind":"","year":2025},"rules":{"visit":[15000,12]}},
 {"row":{"market":"CA","make":"Porsche","model":"718 Cayman GTS","engine":"4.0 L · 6 cyl","gear":"AM7","drive":"","kind":"","year":2025},"rules":{"visit":[15000,12]}},
 {"row":{"market":"CA","make":"Porsche","model":"718 GT4 RS","engine":"4.0 L · 6 cyl","gear":"AM7","drive":"","kind":"","year":2025},"rules":{"visit":[15000,12]}},
 {"row":{"market":"CA","make":"Porsche","model":"718 Spyder RS","engine":"4.0 L · 6 cyl","gear":"AM7","drive":"","kind":"","year":2025},"rules":{"visit":[15000,12]}},
 {"row":{"market":"US","make":"Hyundai","model":"Sonata","engine":"2.0 L · 4 cyl · Turbo","gear":"Automatic 6-spd","drive":"FWD","kind":"","year":2011},"rules":{"oil":[3000,6,4800,6]}},
 {"row":{"market":"US","make":"Hyundai","model":"Tucson Fuel Cell","engine":"FCEV","gear":"Automatic (A1)","drive":"FWD","kind":"FCEV","year":2016},"rules":{"visit":[6500,12],"cool":[130000,120,26000,24],"cabin":[13000,12]}},
 {"row":{"market":"US","make":"Hyundai","model":"Tucson Fuel Cell","engine":"FCEV","gear":"Automatic (A1)","drive":"FWD","kind":"FCEV","year":2017},"rules":{"visit":[6500,12],"cool":[130000,120,26000,24],"cabin":[13000,12]}},
 {"row":{"market":"US","make":"Hyundai","model":"Ioniq Electric","engine":"BEV · 88 kW AC PMSM","gear":"Automatic (A1)","drive":"FWD","kind":"BEV","year":2019},"rules":{"rotate":[5000,4],"cool":[120000,96,30000,24],"cabin":[15000,12]}},
 {"row":{"market":"US","make":"Hyundai","model":"Elantra","engine":"1.6 L · 4 cyl · Turbo","gear":"Automatic (AM-S7)","drive":"FWD","kind":"","year":2025},"rules":{"oil":[8000,12],"air":[24000,36],"rotate":[8000,12],"beltCheck":[48000,72,8000,12],"plug":[48000,0],"cool":[120000,120,24000,24],"brakeFluid":[48000,48]}},
 {"row":{"market":"US","make":"Hyundai","model":"Sonata","engine":"2.5 L · 4 cyl · Turbo","gear":"Automatic (AM-S8)","drive":"FWD","kind":"","year":2022},"rules":{"oil":[8000,12],"air":[24000,36],"rotate":[8000,0],"plug":[96000,0],"cool":[120000,120,30000,24],"beltCheck":[48000,72,8000,12]}},
 {"row":{"market":"US","make":"Hyundai","model":"Tucson Plug-in Hybrid","engine":"1.6 L · 4 cyl · Turbo · PHEV","gear":"Automatic (AM-S6)","drive":"AWD","kind":"PHEV","year":2023},"rules":{"oil":[8000,12],"air":[24000,36],"rotate":[8000,12],"plug":[48000,0],"cool":[120000,120,24000,24],"cabin":[16000,24]}},
 {"row":{"market":"CA","make":"Subaru","model":"XV Crosstrek Hybrid AWD","engine":"2.0 L · 4 cyl · HEV","gear":"AV","drive":"AWD","kind":"HEV","year":2014},"rules":{"visit":[10000,6]}},
 {"row":{"market":"US","make":"Toyota","model":"GR Supra","engine":"3.0 L · 6 cyl · Turbo","gear":"Manual 6-spd","drive":"RWD","kind":"","year":2026},"scope":"monitor","scope":"monitor","rules":{"oil":[10000,12],"oilSevere":[5000,6],"brakeFluid":[30000,36,20000,24],"air":[40000,0],"plug":[40000,0]}},
 {"row":{"market":"US","make":"Toyota","model":"GR 86","engine":"2.4 L · 4 cyl","gear":"Manual 6-spd","drive":"RWD","kind":"","year":2025},"rules":{"oil":[7500,7.5],"oilSevere":[3750,3],"cabin":[15000,15],"air":[30000,30],"brakeFluid":[30000,30],"plug":[60000,60],"brakes":[15000,15],"cool":[135000,132,75000,72]}},

 {"row":{"market":"US","make":"Kia","model":"Optima","engine":"2.4 L · 4 cyl","gear":"Automatic 4-spd","drive":"FWD","kind":"","year":2006},"rules":{"oil":[7500,12]}},
 {"row":{"market":"US","make":"Kia","model":"Optima (2006 New Model)","engine":"2.4 L · 4 cyl","gear":"Automatic 5-spd","drive":"FWD","kind":"","year":2006},"rules":{"oil":[7500,6]}},
 {"row":{"market":"US","make":"Kia","model":"Optima Hybrid","engine":"2.4 L · 4 cyl · HEV","gear":"Automatic 6-spd","drive":"FWD","kind":"HEV","year":2011},"rules":{"oil":[7500,12],"cabin":[15000,12]}},
 {"row":{"market":"US","make":"Kia","model":"Sportage 2WD","engine":"2.0 L · 4 cyl · Turbo","gear":"Automatic 6-spd","drive":"FWD","kind":"","year":2012},"rules":{"cabin":[15000,12]}},
 {"row":{"market":"US","make":"Kia","model":"Soul","engine":"1.6 L · 4 cyl","gear":"Automatic 6-spd","drive":"FWD","kind":"","year":2013},"rules":{"oil":[7500,6]}},
 {"row":{"market":"US","make":"Kia","model":"Rio","engine":"1.6 L · 4 cyl","gear":"Automatic 4-spd","drive":"FWD","kind":"","year":2006},"rules":{"rotate":[7500,7.5],"oil":[7500,7.5]}},
 {"row":{"market":"US","make":"Kia","model":"Seltos Hybrid AWD","engine":"1.6 L · 4 cyl · HEV","gear":"Automatic (AM-S6)","drive":"AWD","kind":"HEV","year":2027},"rules":{"plug":[48000,0]}},
 {"row":{"market":"CA","make":"Hyundai","model":"IONIQ Electric","engine":"BEV · 88 kW","gear":"A1","drive":"","kind":"BEV","year":2019},"rules":{"visit":[12000,12],"brakeFluid":[48000,48],"cabin":[24000,24],"cool":[200000,120,40000,24]}},
 {"row":{"market":"CA","make":"Hyundai","model":"Kona Electric","engine":"BEV · 150 kW","gear":"A1","drive":"","kind":"BEV","year":2020},"rules":{"rotate":[8000,0],"cool":[60000,36]}},
 {"row":{"market":"CA","make":"Hyundai","model":"Kona Electric","engine":"BEV · 150 kW","gear":"A1","drive":"","kind":"BEV","year":2021},"rules":{"visit":[12000,12],"brakeFluid":[48000,48],"cabin":[24000,24],"cool":[60000,36]}},
 {"row":{"market":"CA","make":"Hyundai","model":"IONIQ 5 Long Range","engine":"BEV · 168 kW","gear":"A1","drive":"","kind":"BEV","year":2024},"rules":{"visit":[12000,12],"cool":[200000,120,40000,24]}},
 {"row":{"market":"CA","make":"Hyundai","model":"Kona","engine":"2.0 L · 4 cyl","gear":"AV1","drive":"","kind":"","year":2025},"rules":{"oil":[8000,6],"beltCheck":[96000,72,32000,24],"cabin":[16000,12],"plug":[160000,0]}},
 {"row":{"market":"US","make":"Hyundai","model":"Tiburon","engine":"2.0 L · 4 cyl","gear":"Automatic 4-spd","drive":"FWD","kind":"","year":2007},"rules":{"oil":[7500,6],"oilSevere":[3000,3]}},
 {"row":{"market":"US","make":"Hyundai","model":"XG350","engine":"3.5 L · 6 cyl","gear":"Automatic 5-spd","drive":"FWD","kind":"","year":2005},"rules":{"oil":[7500,6]}},
 {"row":{"market":"US","make":"Hyundai","model":"Accent","engine":"1.6 L · 4 cyl","gear":"Automatic 4-spd","drive":"FWD","kind":"","year":2009},"rules":{"oil":[7500,6]}},
 {"row":{"market":"US","make":"Hyundai","model":"Accent","engine":"1.6 L · 4 cyl","gear":"Automatic 4-spd","drive":"FWD","kind":"","year":2010},"rules":{"oil":[7500,12]}},
 {"row":{"market":"US","make":"Hyundai","model":"Tucson AWD","engine":"1.6 L · 4 cyl · Turbo","gear":"Automatic (AM7)","drive":"AWD","kind":"","year":2017},"rules":{"oil":[3000,6,5000,6]}},
 {"row":{"market":"US","make":"Hyundai","model":"Elantra N","engine":"2.0 L · 4 cyl · Turbo","gear":"Automatic (AM-S8)","drive":"FWD","kind":"","year":2025},"rules":{"oil":[6000,12],"oilSevere":[3000,6],"rotate":[6000,12],"plug":[42000,0]}},
 {"row":{"market":"US","make":"Hyundai","model":"Kona Electric","engine":"BEV · TBD","gear":"Automatic (A1)","drive":"FWD","kind":"BEV","year":2023},"rules":{"rotate":[5000,0],"cool":[35000,36]}},
 {"row":{"market":"CA","make":"Kia","model":"Soul Turbo","engine":"1.6 L · 4 cyl · Turbo","gear":"AM7","drive":"","kind":"","year":2017},"rules":{"oil":[10000,6]}},
 {"row":{"market":"CA","make":"Kia","model":"Soul","engine":"1.6 L · 4 cyl","gear":"AS6","drive":"","kind":"","year":2017},"rules":{"oil":[12000,12]}},
 {"row":{"market":"CA","make":"Kia","model":"Niro Plug-in Hybrid","engine":"1.6 L · 4 cyl · PHEV · 45 kW","gear":"AM6","drive":"","kind":"PHEV","year":2020},"rules":{"oil":[12000,12],"plug":[150000,120]}},
 {"row":{"market":"US","make":"Kia","model":"Niro","engine":"1.6 L · 4 cyl · HEV","gear":"Automatic (AM6)","drive":"FWD","kind":"HEV","year":2019},"rules":{"plug":[100000,120]}},
 {"row":{"market":"US","make":"Kia","model":"Optima","engine":"2.0 L · 4 cyl · Turbo","gear":"Automatic (S6)","drive":"FWD","kind":"","year":2020},"rules":{"oil":[6000,12]}},
 {"row":{"market":"US","make":"Kia","model":"EV6 AWD GT","engine":"BEV · 175 and 303 kW PMSM","gear":"Automatic (A1)","drive":"AWD","kind":"BEV","year":2025},"rules":{"coolEV":[120000,120,24000,24]}},
 {"row":{"market":"US","make":"Kia","model":"Sportage AWD","engine":"2.5 L · 4 cyl","gear":"Automatic (S8)","drive":"AWD","kind":"","year":2026},"rules":{"air":[24000,0]}},
 {"row":{"market":"US","make":"Kia","model":"Sorento AWD","engine":"2.4 L · 4 cyl","gear":"Automatic (S6)","drive":"AWD","kind":"","year":2019},"rules":{"plug":[97500,0]}},
 {"row":{"market":"US","make":"Porsche","model":"Turbo 4 911 S","engine":"3.6 L · 6 cyl · Turbo","gear":"Manual 6-spd","drive":"AWD","kind":"","year":2005},"rules":{"mt":[90000,0],"brakeFluid":[0,24]}},
 {"row":{"market":"CA","make":"Porsche","model":"Carrera 4S Coupe","engine":"3.6 L · 6 cyl","gear":"AS5","drive":"","kind":"","year":2005},"rules":{"at":[144000,0],"air":[48000,0]}},
 {"row":{"market":"US","make":"Porsche","model":"Carrera 2 Coupe","engine":"3.6 L · 6 cyl","gear":"Automatic 5-spd","drive":"RWD","kind":"","year":2005},"rules":{"brakeFluid":[0,24]}},
 {"row":{"market":"CA","make":"Porsche","model":"Cayenne Turbo Kit","engine":"4.8 L · 8 cyl · Turbo","gear":"AS6","drive":"","kind":"","year":2009},"rules":{"plug":[45000,48]}},
 {"row":{"market":"US","make":"Porsche","model":"Cayenne TransSiberia","engine":"4.8 L · 8 cyl","gear":"Manual 6-spd","drive":"AWD","kind":"","year":2010},"rules":{"mt":[160000,192]}},
 {"row":{"market":"CA","make":"Porsche","model":"911 GTS 4","engine":"3.8 L · 6 cyl","gear":"AS7","drive":"","kind":"","year":2012},"rules":{"oil":[15000,12]}},
 {"row":{"market":"US","make":"Porsche","model":"911 C4 GTS","engine":"3.8 L · 6 cyl","gear":"Manual 6-spd","drive":"4WD","kind":"","year":2012},"rules":{"mt":[120000,144]}},
 {"row":{"market":"CA","make":"Porsche","model":"Boxster GTS","engine":"3.4 L · 6 cyl","gear":"AM7","drive":"","kind":"","year":2015},"rules":{"belt":[90000,72]}},
 {"row":{"market":"US","make":"Porsche","model":"Cayman GT4","engine":"3.8 L · 6 cyl","gear":"Manual 6-spd","drive":"RWD","kind":"","year":2016},"rules":{"belt":[48000,72],"oil":[12000,12]}},
 {"row":{"market":"CA","make":"Porsche","model":"Cayenne Diesel (modified)","engine":"3.0 L · 6 cyl · Diesel","gear":"A8","drive":"","kind":"Diesel","year":2015},"rules":{"air":[90000,72]}},
 {"row":{"market":"CA","make":"Porsche","model":"911 Carrera GTS","engine":"3.8 L · 6 cyl","gear":"AM7","drive":"","kind":"","year":2016},"rules":{"oil":[15000,12]}},
 {"row":{"market":"CA","make":"Porsche","model":"Panamera 4S Executive","engine":"3.0 L · 6 cyl","gear":"AM7","drive":"","kind":"","year":2014},"rules":{"plug":[45000,48]}},
 {"row":{"market":"US","make":"Porsche","model":"Panamera GTS","engine":"4.8 L · 8 cyl","gear":"Automatic (AM-S7)","drive":"AWD","kind":"","year":2016},"rules":{"at":[60000,48]}},
 {"row":{"market":"US","make":"Porsche","model":"Panamera S E-Hybrid","engine":"3.0 L · 6 cyl · Supercharged · PHEV","gear":"Automatic (AM-S8)","drive":"RWD","kind":"PHEV","year":2016},"rules":{"at":[160000,192],"plug":[40000,48]}},
 {"row":{"market":"US","make":"Porsche","model":"Cayenne Diesel","engine":"3.0 L · 6 cyl · Turbo · Diesel","gear":"Automatic (S8)","drive":"AWD","kind":"Diesel","year":2014},"rules":{"oil":[5000,12],"air":[60000,72]}},
 {"row":{"market":"CA","make":"Porsche","model":"Cayenne Turbo","engine":"4.8 L · 8 cyl · Turbo","gear":"A8","drive":"","kind":"","year":2014},"rules":{"oil":[15000,12],"plug":[45000,48]}},
 {"row":{"market":"CA","make":"Porsche","model":"Panamera S","engine":"3.0 L · 6 cyl","gear":"AM7","drive":"","kind":"","year":2015},"rules":{"plug":[45000,48],"oil":[15000,12]}},
 {"row":{"market":"US","make":"Porsche","model":"Panamera 4S Executive","engine":"3.0 L · 6 cyl · Turbo","gear":"Automatic (AM-S7)","drive":"AWD","kind":"","year":2015},"rules":{"plug":[30000,48]}},
 {"row":{"market":"CA","make":"Porsche","model":"911 GT3RS","engine":"3.8 L · 6 cyl","gear":"M6","drive":"","kind":"","year":2011},"rules":{"mt":[160000,144]}},
 {"row":{"market":"US","make":"Porsche","model":"911 GT3 RS","engine":"3.6 L · 6 cyl","gear":"Manual 6-spd","drive":"RWD","kind":"","year":2007},"rules":{"plug":[24000,48]}},
 {"row":{"market":"US","make":"Porsche","model":"Boxster Spyder","engine":"3.8 L · 6 cyl","gear":"Manual 6-spd","drive":"RWD","kind":"","year":2016},"rules":{"mt":[120000,144]}},
 {"row":{"market":"CA","make":"Mercedes-Benz","model":"Metris Cargo","engine":"2.0 L · 4 cyl","gear":"AS7","drive":"","kind":"","year":2016},"rules":{}},
 {"row":{"market":"CA","make":"Mercedes-Benz","model":"Metris Passenger","engine":"2.0 L · 4 cyl","gear":"AS7","drive":"","kind":"","year":2016},"rules":{}},
 {"row":{"market":"CA","make":"Mercedes-Benz","model":"Metris Cargo","engine":"2.0 L · 4 cyl","gear":"A7","drive":"","kind":"","year":2019},"rules":{}},
 {"row":{"market":"CA","make":"Mercedes-Benz","model":"Metris Passenger","engine":"2.0 L · 4 cyl","gear":"A7","drive":"","kind":"","year":2019},"rules":{}},
 {"row":{"market":"CA","make":"Mercedes-Benz","model":"Metris Cargo LWB","engine":"2.0 L · 4 cyl","gear":"A7","drive":"","kind":"","year":2019},"rules":{}},
 {"row":{"market":"CA","make":"Mercedes-Benz","model":"Metris Cargo Van","engine":"2.0 L · 4 cyl","gear":"A9","drive":"","kind":"","year":2022},"rules":{"brakeFluid":[0,24]}},
 {"row":{"market":"CA","make":"Mercedes-Benz","model":"Metris Cargo Van LWB","engine":"2.0 L · 4 cyl","gear":"A9","drive":"","kind":"","year":2022},"rules":{"brakeFluid":[0,24]}},
 {"row":{"market":"CA","make":"Mercedes-Benz","model":"Metris Passenger Van","engine":"2.0 L · 4 cyl","gear":"A9","drive":"","kind":"","year":2022},"rules":{"brakeFluid":[0,24]}},
 {"row":{"market":"US","make":"Mercedes-Benz","model":"Metris (Cargo Van)","engine":"2.0 L · 4 cyl · Turbo","gear":"Automatic 7-spd","drive":"RWD","kind":"","year":2017},"rules":{}},
 {"row":{"market":"US","make":"Mercedes-Benz","model":"Metris (Cargo Van)","engine":"2.0 L · 4 cyl · Turbo","gear":"Automatic 7-spd","drive":"RWD","kind":"","year":2018},"rules":{}},
 {"row":{"market":"US","make":"Mercedes-Benz","model":"Metris (Cargo Van)","engine":"2.0 L · 4 cyl · Turbo","gear":"Automatic 7-spd","drive":"RWD","kind":"","year":2019},"rules":{}},
 {"row":{"market":"US","make":"Mercedes-Benz","model":"Metris (Cargo Van)","engine":"2.0 L · 4 cyl · Turbo","gear":"Automatic 7-spd","drive":"RWD","kind":"","year":2020},"rules":{"brakeFluid":[0,24]}},
 {"row":{"market":"US","make":"Mercedes-Benz","model":"Metris (Passenger Van)","engine":"2.0 L · 4 cyl · Turbo","gear":"Automatic 7-spd","drive":"RWD","kind":"","year":2017},"rules":{}},
 {"row":{"market":"US","make":"Mercedes-Benz","model":"Metris (Passenger Van)","engine":"2.0 L · 4 cyl · Turbo","gear":"Automatic 7-spd","drive":"RWD","kind":"","year":2018},"rules":{}},
 {"row":{"market":"US","make":"Mercedes-Benz","model":"Metris (Passenger Van)","engine":"2.0 L · 4 cyl · Turbo","gear":"Automatic 7-spd","drive":"RWD","kind":"","year":2019},"rules":{}},
 {"row":{"market":"US","make":"Mercedes-Benz","model":"Metris (Passenger Van)","engine":"2.0 L · 4 cyl · Turbo","gear":"Automatic 7-spd","drive":"RWD","kind":"","year":2020},"rules":{"brakeFluid":[0,24]}},
 {"row":{"market":"US","make":"Mercedes-Benz","model":"Metris (Cargo Van, LWB)","engine":"2.0 L · 4 cyl · Turbo","gear":"Automatic 7-spd","drive":"RWD","kind":"","year":2018},"rules":{}},
 {"row":{"market":"US","make":"Mercedes-Benz","model":"Metris (Cargo Van, LWB)","engine":"2.0 L · 4 cyl · Turbo","gear":"Automatic 7-spd","drive":"RWD","kind":"","year":2019},"rules":{}},
 {"row":{"market":"US","make":"Mercedes-Benz","model":"Metris (Cargo Van, LWB)","engine":"2.0 L · 4 cyl · Turbo","gear":"Automatic 7-spd","drive":"RWD","kind":"","year":2020},"rules":{"brakeFluid":[0,24]}},
 {"row":{"market":"US","make":"Mercedes-Benz","model":"Metris (Cargo Van)","engine":"2.0 L · 4 cyl · Turbo","gear":"Automatic 9-spd","drive":"RWD","kind":"","year":2022},"rules":{"brakeFluid":[0,24]}},
 {"row":{"market":"US","make":"Mercedes-Benz","model":"Metris (Cargo Van)","engine":"2.0 L · 4 cyl · Turbo","gear":"Automatic 9-spd","drive":"RWD","kind":"","year":2023},"rules":{"brakeFluid":[0,24]}},
 {"row":{"market":"US","make":"Mercedes-Benz","model":"Metris (Cargo Van, LWB)","engine":"2.0 L · 4 cyl · Turbo","gear":"Automatic 9-spd","drive":"RWD","kind":"","year":2022},"rules":{"brakeFluid":[0,24]}},
 {"row":{"market":"US","make":"Mercedes-Benz","model":"Metris (Cargo Van, LWB)","engine":"2.0 L · 4 cyl · Turbo","gear":"Automatic 9-spd","drive":"RWD","kind":"","year":2023},"rules":{"brakeFluid":[0,24]}},
 {"row":{"market":"US","make":"Mercedes-Benz","model":"Metris (Passenger Van)","engine":"2.0 L · 4 cyl · Turbo","gear":"Automatic 9-spd","drive":"RWD","kind":"","year":2022},"rules":{"brakeFluid":[0,24]}},
 {"row":{"market":"US","make":"Mercedes-Benz","model":"Metris (Passenger Van)","engine":"2.0 L · 4 cyl · Turbo","gear":"Automatic 9-spd","drive":"RWD","kind":"","year":2023},"rules":{"brakeFluid":[0,24]}},
 {"row":{"market":"CA","make":"Mercedes-Benz","model":"AMG GT Black Series Coupe","engine":"4.0 L · 8 cyl","gear":"AM7","drive":"","kind":"","year":2021},"rules":{}},
 {"row":{"market":"US","make":"Mercedes-Benz","model":"EQB 350 4matic","engine":"BEV · 72 and 96 kW ACPM 3-Phase","gear":"Automatic (A1)","drive":"AWD","kind":"BEV","year":2024},"rules":{}},

 {"row":{"market":"CA","make":"Hyundai","model":"Accent","engine":"1.6 L · 4 cyl","gear":"A4","drive":"","kind":"","year":2011},"rules":{"oil":[6000,6]}},
 {"row":{"market":"CA","make":"Hyundai","model":"Tucson","engine":"2.0 L · 4 cyl","gear":"M5","drive":"","kind":"","year":2011},"rules":{"oil":[6000,6]}},
 {"row":{"market":"CA","make":"Hyundai","model":"Tucson","engine":"2.0 L · 4 cyl","gear":"M5","drive":"","kind":"","year":2013},"rules":{"visit":[12000,6],"rotate":[12000,6],"oilSevere":[6000,6]}},
 {"row":{"market":"CA","make":"Hyundai","model":"Elantra Touring","engine":"2.0 L · 4 cyl","gear":"A4","drive":"","kind":"","year":2011},"rules":{"oil":[6000,6]}},
 {"row":{"market":"CA","make":"Hyundai","model":"Genesis","engine":"3.8 L · 6 cyl","gear":"AS6","drive":"","kind":"","year":2011},"rules":{"oil":[6000,6]}},
 {"row":{"market":"CA","make":"Hyundai","model":"Veracruz","engine":"3.8 L · 6 cyl","gear":"AS6","drive":"","kind":"","year":2011},"rules":{"oil":[6000,6]}},
 {"row":{"market":"CA","make":"Hyundai","model":"Santa Fe","engine":"2.4 L · 4 cyl","gear":"AS6","drive":"","kind":"","year":2011},"rules":{"oil":[6000,6]}},
 {"row":{"market":"CA","make":"Hyundai","model":"Equus","engine":"4.6 L · 8 cyl","gear":"AS6","drive":"","kind":"","year":2011},"rules":{"oil":[6000,6]}},
 {"row":{"market":"CA","make":"Hyundai","model":"Tucson","engine":"2.0 L · 4 cyl","gear":"AS6","drive":"","kind":"","year":2016},"rules":{"oil":[12000,6],"oilSevere":[6000,6],"rotate":[12000,6]}},
 {"row":{"market":"CA","make":"Hyundai","model":"Tucson","engine":"2.0 L · 4 cyl","gear":"AS6","drive":"","kind":"","year":2021},"rules":{"oil":[12000,12],"oilSevere":[6000,6],"beltCheck":[96000,72,24000,24]}},
 {"row":{"market":"CA","make":"Hyundai","model":"Santa Fe","engine":"3.3 L · 6 cyl","gear":"AS6","drive":"","kind":"","year":2016},"rules":{"oil":[12000,12],"oilSevere":[6000,6],"plug":[160000,120]}},
 {"row":{"market":"CA","make":"Hyundai","model":"Tucson AWD","engine":"2.5 L · 4 cyl","gear":"AS8","drive":"AWD","kind":"","year":2025},"rules":{"oil":[8000,6],"plug":[160000,0],"beltCheck":[96000,72,32000,24]}},
 {"row":{"market":"US","make":"Ford","model":"Shelby GT350 Mustang","engine":"5.2 L · 8 cyl","gear":"Manual 6-spd","drive":"RWD","kind":"","year":2020},"rules":{"oilLimit":[10000,12],"cabin":[20000,0],"air":[30000,0],"plug":[100000,0]}},
 {"row":{"market":"US","make":"Ford","model":"Shelby GT350 Mustang","engine":"5.2 L · 8 cyl","gear":"Manual 6-spd","drive":"RWD","kind":"","year":2018},"rules":{"oilLimit":[7500,12],"cabin":[20000,0],"air":[30000,0],"plug":[100000,0]}},
 {"row":{"market":"US","make":"Ford","model":"Shelby GT500 Mustang","engine":"5.2 L · 8 cyl · Supercharged","gear":"Automatic (AM7)","drive":"RWD","kind":"","year":2021},"rules":{"oilLimit":[10000,12],"cabin":[20000,0],"air":[30000,0],"plug":[100000,0],"at":[40000,0],"fuelFilter":[50000,0]}},

 {"row":{"market":"US","make":"Honda","model":"Civic 5Dr","engine":"2.0 L · 4 cyl · HEV","gear":"Automatic (variable gear ratios)","drive":"FWD","kind":"HEV","year":2027},"rules":{"oilLimit":[0,12],"brakeFluid":[0,36]}},

 {"row":{"market":"US","make":"Acura","model":"TSX Wagon","engine":"2.4 L · 4 cyl","gear":"Automatic (S5)","drive":"FWD","kind":"","year":2011},"rules":{"oilLimit":[7500,12]}},
 {"row":{"market":"US","make":"Honda","model":"Accord Plug-in Hybrid","engine":"2.0 L · 4 cyl · PHEV","gear":"Automatic (variable gear ratios)","drive":"FWD","kind":"PHEV","year":2014},"rules":{}},

 {"row":{"market":"US","make":"Saab","model":"9-3X SportCombi AWD","engine":"2.0 L · 4 cyl · Turbo","gear":"Automatic (S6)","drive":"AWD","kind":"","year":2011},"rules":{"oil":[0,12],"cabin":[20000,24],"brakeFluid":[0,48],"air":[40000,48],"plug":[80000,96],"at":[60000,72]}},
 {"row":{"market":"US","make":"Saab","model":"9-3X SportCombi AWD","engine":"2.0 L · 4 cyl · Turbo","gear":"Manual 6-spd","drive":"AWD","kind":"","year":2011},"rules":{"oil":[0,12],"cabin":[20000,24],"brakeFluid":[0,48],"air":[40000,48],"plug":[80000,96]}},
 {"row":{"market":"US","make":"Saab","model":"9-3X SportCombi AWD","engine":"2.0 L · 4 cyl · Turbo","gear":"Manual 6-spd","drive":"AWD","kind":"","year":2012},"rules":{"oil":[0,12],"cabin":[20000,24],"brakeFluid":[0,48]}},
 {"row":{"market":"US","make":"Saab","model":"9-3 SportCombi","engine":"2.0 L · 4 cyl · Turbo","gear":"Automatic (S6)","drive":"FWD","kind":"","year":2012},"rules":{"oil":[0,12],"cabin":[20000,24],"brakeFluid":[0,48],"at":[60000,72]}},
 {"row":{"market":"US","make":"Saab","model":"9-5 Sedan","engine":"2.0 L · 4 cyl · Turbo","gear":"Manual 6-spd","drive":"FWD","kind":"","year":2011},"rules":{"oil":[10000,12]}},

 {"row":{"market":"MX","make":"Volvo","model":"EC40","engine":"BEV","gear":"Automática","drive":"","kind":"BEV","year":2025},"rules":{"visit":[30000,0]},"scope":"specific"},
 {"row":{"market":"MX","make":"Volvo","model":"EC40","engine":"BEV","gear":"Automática","drive":"","kind":"BEV","year":2026},"rules":{"visit":[30000,0]},"scope":"specific"},
 {"row":{"market":"MX","make":"Volvo","model":"EX30","engine":"BEV","gear":"Automática","drive":"","kind":"BEV","year":2025},"rules":{"visit":[30000,0]},"scope":"specific"},
 {"row":{"market":"MX","make":"Volvo","model":"EX40","engine":"BEV","gear":"Automática","drive":"","kind":"BEV","year":2025},"rules":{"visit":[30000,0]},"scope":"specific"},
 {"row":{"market":"MX","make":"Volvo","model":"EX40","engine":"BEV","gear":"Automática","drive":"","kind":"BEV","year":2026},"rules":{"visit":[30000,0]},"scope":"specific"},
 {"row":{"market":"MX","make":"Volvo","model":"EX90","engine":"BEV","gear":"Automática","drive":"","kind":"BEV","year":2026},"rules":{"visit":[30000,0]},"scope":"specific"},
 {"row":{"market":"MX","make":"Chevrolet","model":"SILVERADO A","engine":"2.7 L · 4 cyl","gear":"Automática","drive":"","kind":"","year":2025},"rules":{"plug":[96000,0],"oil":[12000,12]}},
 {"row":{"market":"MX","make":"Chevrolet","model":"SILVERADO K","engine":"5.3 L · 8 cyl","gear":"Automática","drive":"","kind":"","year":2025},"rules":{"plug":[156000,0]}},
 {"row":{"market":"MX","make":"Cadillac","model":"ESCALADE ESV L","engine":"6.2 L · 8 cyl","gear":"Automática","drive":"","kind":"","year":2026},"rules":{"at":[72000,0],"brakeFluid":[0,60]}},
 {"row":{"market":"MX","make":"Changan","model":"ALSVIN 1.4 MT","engine":"1.4 L","gear":"Manual","drive":"","kind":"","year":2025},"rules":{"visit":[10000,6],"cool":[60000,36],"mt":[60000,36]}},
 {"row":{"market":"MX","make":"Changan","model":"CS35 PLUS","engine":"1.4 L","gear":"Automática","drive":"","kind":"","year":2025},"rules":{"visit":[10000,6],"cool":[60000,36],"at":[60000,36]}},
 {"row":{"market":"MX","make":"Changan","model":"CS35 PLUS","engine":"1.4 L","gear":"Automática","drive":"","kind":"","year":2026},"rules":{"visit":[10000,6],"cool":[60000,36],"at":[60000,36]}},
 {"row":{"market":"MX","make":"Changan","model":"CS55 PLUS","engine":"1.5 L","gear":"Automática","drive":"","kind":"","year":2025},"rules":{"visit":[10000,6],"cool":[60000,36],"at":[60000,36]}},
 {"row":{"market":"MX","make":"Changan","model":"CS75 PLUS 1.5 2WD","engine":"1.5 L","gear":"Automática","drive":"","kind":"","year":2025},"rules":{"visit":[10000,6],"cool":[60000,36],"at":[60000,36]}},
 {"row":{"market":"MX","make":"Changan","model":"CS75 PLUS 1.5 2WD","engine":"1.5 L","gear":"Automática","drive":"","kind":"","year":2026},"rules":{"visit":[10000,6],"cool":[60000,36],"at":[60000,36]}},
 {"row":{"market":"MX","make":"Changan","model":"EADO PLUS","engine":"1.5 L","gear":"Automática","drive":"","kind":"","year":2025},"rules":{"visit":[10000,6],"cool":[60000,36],"at":[60000,36]}},
 {"row":{"market":"MX","make":"Changan","model":"EADO PLUS","engine":"1.5 L","gear":"Automática","drive":"","kind":"","year":2026},"rules":{"visit":[10000,6],"cool":[60000,36],"at":[60000,36]}},
 {"row":{"market":"MX","make":"Changan","model":"HONOR S","engine":"1.5 L","gear":"Manual","drive":"","kind":"","year":2025},"rules":{"visit":[5000,3,10000,6],"mt":[5000,3,20000,6]}},
 {"row":{"market":"MX","make":"Changan","model":"HONOR S","engine":"1.5 L","gear":"Manual","drive":"","kind":"","year":2026},"rules":{"visit":[5000,3,10000,6],"mt":[5000,3,20000,6]}},
 {"row":{"market":"MX","make":"Changan","model":"HUNTER E REEV 4X2","engine":"2.0 L · HEV","gear":"Automática","drive":"","kind":"HEV","year":2025},"rules":{"cool":[60000,0]}},
 {"row":{"market":"MX","make":"Changan","model":"HUNTER E REEV 4X2","engine":"2.0 L · HEV","gear":"Automática","drive":"","kind":"HEV","year":2026},"rules":{"cool":[60000,0]}},
 {"row":{"market":"MX","make":"Changan","model":"NEW STAR TRUCK","engine":"1.5 L","gear":"Mt","drive":"","kind":"","year":2025},"rules":{"visit":[5000,3,10000,6],"mt":[5000,3,20000,6]}},
 {"row":{"market":"MX","make":"Changan","model":"NEW STAR TRUCK","engine":"1.5 L","gear":"Mt","drive":"","kind":"","year":2026},"rules":{"visit":[5000,3,10000,6],"mt":[5000,3,20000,6]}},
 {"row":{"market":"MX","make":"Changan","model":"UNI-K","engine":"2.0 L","gear":"Automatico","drive":"","kind":"","year":2025},"rules":{"visit":[10000,6],"cool":[60000,36],"at":[60000,36]}},
 {"row":{"market":"MX","make":"Changan","model":"UNI-K 2WD","engine":"2.0 L","gear":"Automática","drive":"","kind":"","year":2026},"rules":{"visit":[10000,6],"cool":[60000,36],"at":[60000,36]}},
 {"row":{"market":"MX","make":"Deepal","model":"G318 REEV AWD","engine":"1.5 L · HEV","gear":"Automática","drive":"AWD","kind":"HEV","year":2025},"rules":{"cool":[60000,0]}},
 {"row":{"market":"MX","make":"Deepal","model":"G318 REEV AWD","engine":"1.5 L · HEV","gear":"Automática","drive":"AWD","kind":"HEV","year":2026},"rules":{"cool":[60000,0]}},
 {"row":{"market":"MX","make":"Deepal","model":"S05 REEV","engine":"1.5 L · HEV","gear":"Mecánica","drive":"","kind":"HEV","year":2025},"rules":{"cool":[60000,0]}},
 {"row":{"market":"MX","make":"Deepal","model":"S05 REEV","engine":"1.5 L · HEV","gear":"Mecánica","drive":"","kind":"HEV","year":2026},"rules":{"cool":[60000,0]}},
 {"row":{"market":"MX","make":"Deepal","model":"S07 BEV","engine":"BEV","gear":"Automática","drive":"","kind":"BEV","year":2025},"rules":{"cool":[60000,0]}},
 {"row":{"market":"MX","make":"Deepal","model":"S07 BEV","engine":"BEV","gear":"Automática","drive":"","kind":"BEV","year":2026},"rules":{"cool":[60000,0]}},
 {"row":{"market":"MX","make":"Jeep","model":"COMPASS (HIGH ALTITUDE)","engine":"2.0 L","gear":"Automatico","drive":"","kind":"","year":2025},"rules":{"oilLimit":[0,12]}},
 {"row":{"market":"MX","make":"Jeep","model":"GRAND CHEROKEE 4X2 (LIMITED)","engine":"3.6 L","gear":"Automatico","drive":"","kind":"","year":2025},"rules":{"oilLimit":[0,12]}},
 {"row":{"market":"MX","make":"Jeep","model":"JT (MOJAVE, RUBICON)","engine":"3.6 L","gear":"Automatico","drive":"","kind":"","year":2025},"rules":{"oilLimit":[0,12]}},
 {"row":{"market":"MX","make":"Jeep","model":"RENEGADE (LATITUDE)","engine":"1.3 L","gear":"Automatico","drive":"","kind":"","year":2025},"rules":{"oilLimit":[0,12]}},
 {"row":{"market":"MX","make":"Jeep","model":"WRANGLER (RUBICON XTREME)","engine":"3.6 L","gear":"Automatico","drive":"","kind":"","year":2025},"rules":{"oilLimit":[0,12]}},
 {"row":{"market":"MX","make":"Changan","model":"ALSVIN 1.4","engine":"1.4 L","gear":"Manual","drive":"","kind":"","year":2026},"rules":{"visit":[10000,6],"cool":[60000,36],"mt":[60000,36]}},
 {"row":{"market":"MX","make":"Changan","model":"CS55 PLUS","engine":"1.5 L","gear":"Dct","drive":"","kind":"","year":2026},"rules":{"visit":[10000,6],"cool":[60000,36],"at":[60000,36]}},
 {"row":{"market":"CA","make":"Acura","model":"CSX","engine":"2.0 L · 4 cyl","gear":"AS5","drive":"","kind":"","year":2006},"rules":{"oilLimit":[0,12],"brakeFluid":[0,36]}},
 {"row":{"market":"CA","make":"Nissan","model":"370Z Roadster","engine":"3.7 L · 6 cyl","gear":"AS7","drive":"","kind":"","year":2013},"rules":{"air":[48000,24]}},
 {"row":{"market":"CA","make":"Infiniti","model":"G37x Coupe","engine":"3.7 L · 6 cyl","gear":"AS7","drive":"","kind":"","year":2013},"rules":{"cool":[168000,84,120000,60]}},
 {"row":{"market":"CA","make":"Infiniti","model":"QX60 Hybrid AWD","engine":"2.5 L · 4 cyl · HEV","gear":"AV","drive":"AWD","kind":"HEV","year":2014},"rules":{"coolEV":[200000,180,120000,60]}},
 {"row":{"market":"CA","make":"Infiniti","model":"QX60 Hybrid AWD","engine":"2.5 L · 4 cyl · HEV","gear":"AV7","drive":"AWD","kind":"HEV","year":2016},"rules":{"cabin":[24000,18]}},
 {"row":{"market":"CA","make":"Infiniti","model":"Q70 AWD","engine":"3.7 L · 6 cyl","gear":"AS7","drive":"AWD","kind":"","year":2018},"rules":{"oil":[8000,6],"brakeFluid":[16000,12]}},
 {"row":{"market":"CA","make":"Infiniti","model":"QX80 4WD","engine":"5.6 L · 8 cyl","gear":"AS7","drive":"4WD","kind":"","year":2018},"rules":{"plug":[168000,0]}},
 {"row":{"market":"CA","make":"Nissan","model":"Versa","engine":"1.6 L · 4 cyl","gear":"AV","drive":"","kind":"","year":2020},"rules":{"oil":[8000,6]}},
 {"row":{"market":"CA","make":"Nissan","model":"Versa","engine":"1.6 L · 4 cyl","gear":"AV","drive":"","kind":"","year":2017},"rules":{"brakeFluid":[16000,12]}},
 {"row":{"market":"CA","make":"Nissan","model":"Frontier 4WD","engine":"3.8 L · 6 cyl","gear":"AS9","drive":"4WD","kind":"","year":2020},"rules":{"oil":[8000,6]}},
 {"row":{"market":"CA","make":"Nissan","model":"GT-R","engine":"3.8 L · 6 cyl","gear":"AM6","drive":"","kind":"","year":2014},"rules":{"plug":[100000,0]}},
 {"row":{"market":"CA","make":"Nissan","model":"GT-R Turbo","engine":"3.8 L · 6 cyl · Turbo","gear":"AS6","drive":"","kind":"","year":2009},"rules":{"visit":[0,12]}},
 {"row":{"market":"CA","make":"Nissan","model":"Rogue Plug-in Hybrid","engine":"2.4 L · 4 cyl · PHEV · 100 kW","gear":"A1","drive":"","kind":"PHEV","year":2026},"rules":{"oil":[12000,6],"oilSevere":[6000,3],"cool":[192000,96,144000,72]}},
 {"row":{"market":"CA","make":"Infiniti","model":"Q70 Hybrid","engine":"3.5 L · 6 cyl · HEV","gear":"AS7","drive":"","kind":"HEV","year":2014},"rules":{"rotate":[8000,0]}},
 {"row":{"market":"CA","make":"Infiniti","model":"M35x","engine":"3.5 L · 6 cyl","gear":"AS5","drive":"","kind":"","year":2010},"rules":{"rotate":[12000,0]}},
 {"row":{"market":"CA","make":"Nissan","model":"Armada 4X4","engine":"5.6 L · 8 cyl","gear":"A5","drive":"4WD","kind":"","year":2008},"rules":{"rotate":[12000,0]}},
 {"row":{"market":"MX","make":"Buick","model":"ENCLAVE B","engine":"2.5 L · 4 cyl","gear":"Automática","drive":"","kind":"","year":2025},"rules":{"plug":[96000,0],"at":[72000,0],"brakeFluid":[0,60]}},
 {"row":{"market":"MX","make":"Chevrolet","model":"AVEO A","engine":"1.5 L · 4 cyl","gear":"Manual","drive":"","kind":"","year":2025},"rules":{"mt":[6000,0,24000,0],"oil":[6000,6,12000,12]}},
 {"row":{"market":"MX","make":"Chevrolet","model":"BLAZER EV A","engine":"BEV","gear":"Electrica","drive":"","kind":"BEV","year":2025},"rules":{"coolEV":[240000,60],"brakeFluid":[0,60]}},
 {"row":{"market":"MX","make":"Chevrolet","model":"EXPRESS MAX A","engine":"2.0 L · 4 cyl · Diesel","gear":"Manual","drive":"","kind":"Diesel","year":2025},"rules":{"mt":[5000,0,80000,0],"oil":[5000,0,20000,0]}},
 {"row":{"market":"MX","make":"Chevrolet","model":"ONIX A","engine":"1.3 L · 3 cyl","gear":"Manual","drive":"","kind":"","year":2026},"rules":{"oil":[6000,6],"plug":[36000,0]}},
 {"row":{"market":"MX","make":"GMC","model":"ACADIA C","engine":"2.5 L · 4 cyl","gear":"Automática","drive":"","kind":"","year":2025},"rules":{"visit":[12000,12]}},
 {"row":{"market":"MX","make":"Chevrolet","model":"CAPTIVA PHEV A","engine":"1.5 L · 4 cyl · PHEV","gear":"Eléctrica","drive":"","kind":"PHEV","year":2026},"rules":{"plug":[64000,0]}},
 {"row":{"market":"MX","make":"GMC","model":"TERRAIN A","engine":"1.5 L · 4 cyl","gear":"Cvt","drive":"","kind":"","year":2026},"rules":{"at":[72000,0],"airCheck":[24000,0]}},
 {"row":{"market":"MX","make":"Chevrolet","model":"TAHOE A","engine":"5.3 L · 8 cyl","gear":"Automática","drive":"","kind":"","year":2025},"rules":{"plug":[156000,0]}},
 {"row":{"market":"MX","make":"Baic","model":"U5 PLUS","engine":"1.5 L","gear":"Cvt","drive":"","kind":"","year":2025},"rules":{"oil":[5000,6,7500,6],"oilSevere":[2500,0]}},
 {"row":{"market":"MX","make":"Baic","model":"U5 PLUS","engine":"1.5 L","gear":"Cvt","drive":"","kind":"","year":2026},"rules":{"oil":[5000,6,7500,6],"oilSevere":[2500,0]}},
 {"row":{"market":"MX","make":"Dodge","model":"ATTITUDE (GT)","engine":"1.5 L","gear":"Dct","drive":"","kind":"","year":2025},"rules":{"visit":[10000,12]}},
 {"row":{"market":"MX","make":"Dodge","model":"DURANGO (GT, GT PLUS)","engine":"3.6 L","gear":"Automatico","drive":"","kind":"","year":2025},"rules":{"oilLimit":[0,12]}},
 {"row":{"market":"MX","make":"Dodge","model":"JOURNEY (GT)","engine":"1.5 L","gear":"Automatico","drive":"","kind":"","year":2025},"rules":{"visit":[10000,12]}},
 {"row":{"market":"MX","make":"FIAT","model":"ARGO (DRIVE PLUS, DRIVE PLUS S-DESIGN)","engine":"1.3 L","gear":"Cvt","drive":"","kind":"","year":2025},"rules":{"visit":[15000,12]}},
 {"row":{"market":"MX","make":"FIAT","model":"PULSE (ABARTH)","engine":"1.3 L","gear":"Automatico","drive":"","kind":"","year":2025},"rules":{"visit":[15000,12]}},
 {"row":{"market":"MX","make":"Geely","model":"CITYRAY GC","engine":"1.5 L · 4 cyl","gear":"Dct","drive":"","kind":"","year":2025},"rules":{"visit":[10000,6]}},
 {"row":{"market":"MX","make":"Geely","model":"EMGRAND GC","engine":"1.5 L · 4 cyl","gear":"Mt","drive":"","kind":"","year":2025},"rules":{"visit":[10000,6]}},
 {"row":{"market":"MX","make":"Jetour","model":"JETOUR DASHING 1.5T + 6DCT","engine":"1.5 L","gear":"Dct","drive":"","kind":"","year":2025},"rules":{"visit":[10000,12]}},
 {"row":{"market":"MX","make":"Jetour","model":"JETOUR DASHING 1.5T + 6DCT","engine":"1.5 L","gear":"Dct","drive":"","kind":"","year":2026},"rules":{"visit":[10000,12]}},
 {"row":{"market":"MX","make":"MG","model":"MG 3 COOL MT","engine":"1.5 L","gear":"Mt","drive":"","kind":"","year":2025},"rules":{"visit":[10000,6]}},
 {"row":{"market":"MX","make":"Peugeot","model":"2008 (ACTIVE, ALLURE, GT)","engine":"1.2 L","gear":"Automatico","drive":"","kind":"","year":2025},"rules":{"visit":[10000,0]}},
 {"row":{"market":"MX","make":"Peugeot","model":"3008 (ACTIVE, ALLURE, GT)","engine":"1.6 L","gear":"Automatico","drive":"","kind":"","year":2025},"rules":{"visit":[10000,0]}},
 {"row":{"market":"MX","make":"Peugeot","model":"PARTNER (MAXI)","engine":"1.2 L","gear":"Manual","drive":"","kind":"","year":2025},"rules":{"visit":[10000,0]}},
 {"row":{"market":"MX","make":"Peugeot","model":"RIFTER (ALLURE, GT)","engine":"1.2 L","gear":"Automatico","drive":"","kind":"","year":2025},"rules":{"visit":[10000,0]}},
 {"row":{"market":"MX","make":"Ram","model":"1500 (TRADESMAN, BIG HORN) CREW CAB 3.6L 4X4","engine":"3.6 L","gear":"Automatico","drive":"4WD","kind":"","year":2025},"rules":{"oilLimit":[0,12]}},
 {"row":{"market":"MX","make":"Ram","model":"700 (BIGHORN, LARAMIE) CREW CAB","engine":"1.3 L","gear":"Cvt","drive":"","kind":"","year":2025},"rules":{"visit":[15000,12]}},
 {"row":{"market":"MX","make":"Renault","model":"ARKANA DCT","engine":"1.3 L","gear":"Dct","drive":"","kind":"","year":2025},"rules":{"visit":[10000,12]}},
 {"row":{"market":"MX","make":"Renault","model":"DUSTER CVT","engine":"1.3 L","gear":"Cvt","drive":"","kind":"","year":2025},"rules":{"visit":[10000,12]}},
 {"row":{"market":"MX","make":"Renault","model":"KANGOO MT 5","engine":"1.6 L","gear":"Manual","drive":"","kind":"","year":2025},"rules":{"visit":[10000,12]}},
 {"row":{"market":"MX","make":"Renault","model":"KARDIAN DCT","engine":"1.0 L","gear":"Dct","drive":"","kind":"","year":2025},"rules":{"visit":[10000,12]}},
 {"row":{"market":"MX","make":"Renault","model":"KOLEOS CVT","engine":"2.5 L","gear":"Cvt","drive":"","kind":"","year":2025},"rules":{"visit":[10000,12]}},
 {"row":{"market":"MX","make":"Renault","model":"KWID MT 5","engine":"1.0 L","gear":"Manual","drive":"","kind":"","year":2025},"rules":{"visit":[10000,12]}},
 {"row":{"market":"MX","make":"Renault","model":"LOGAN CVT","engine":"1.6 L","gear":"Cvt","drive":"","kind":"","year":2025},"rules":{"visit":[10000,12]}},
 {"row":{"market":"MX","make":"Renault","model":"MASTER DIESEL L2H2 MT 6","engine":"2.3 L · Diesel","gear":"Manual","drive":"","kind":"Diesel","year":2025},"rules":{"visit":[20000,12]}},
 {"row":{"market":"MX","make":"Renault","model":"OROCH CVT","engine":"1.3 L","gear":"Cvt","drive":"","kind":"","year":2025},"rules":{"visit":[10000,12]}},
 {"row":{"market":"MX","make":"Renault","model":"STEPWAY CVT","engine":"1.6 L","gear":"Cvt","drive":"","kind":"","year":2025},"rules":{"visit":[10000,12]}},
 {"row":{"market":"MX","make":"Seat","model":"CUPRA FORMENTOR 1.5 TSI 150HP MHEV DSG 7 VEL. FRONT","engine":"1.5 L · HEV","gear":"Automatica","drive":"","kind":"HEV","year":2025},"rules":{"visit":[10000,12]}},
 {"row":{"market":"MX","make":"Soueast","model":"SOUEAST S06 DM 1.5T PHEV","engine":"1.5 L · PHEV","gear":"Automática","drive":"","kind":"PHEV","year":2025},"rules":{"visit":[10000,12]}},
 {"row":{"market":"MX","make":"Soueast","model":"SOUEAST S06 DM 1.5T PHEV","engine":"1.5 L · PHEV","gear":"Automática","drive":"","kind":"PHEV","year":2026},"rules":{"visit":[10000,12]}},
 {"row":{"market":"MX","make":"Geely","model":"COOLRAY DCT","engine":"1.5 L","gear":"Dct","drive":"","kind":"","year":2026},"rules":{"visit":[10000,6]}},
 {"row":{"market":"MX","make":"Geely","model":"EMGRAND AT","engine":"1.5 L","gear":"At","drive":"","kind":"","year":2026},"rules":{"visit":[10000,6]}},
 {"row":{"market":"MX","make":"Geely","model":"EX2 AT","engine":"BEV","gear":"At","drive":"","kind":"BEV","year":2026},"rules":{"visit":[20000,12]}},
 {"row":{"market":"MX","make":"Geely","model":"EX5 EM I PHEV","engine":"1.5 L · PHEV","gear":"Dht","drive":"","kind":"PHEV","year":2026},"rules":{"visit":[15000,12]}},
 {"row":{"market":"MX","make":"Seat","model":"CUPRA ATECA 2.0 TSI 300HP DSG TRACCION 4DRIVE","engine":"2.0 L · 4 cyl","gear":"Automatica","drive":"","kind":"","year":2026},"rules":{"visit":[10000,12]}},
 {"row":{"market":"MX","make":"Seat","model":"SEAT ARONA 1.6 MPI 110 HP AUT TRACCION DELANTERA","engine":"1.6 L · 4 cyl","gear":"Automatica","drive":"","kind":"","year":2026},"rules":{"visit":[10000,12]}},
 {"row":{"market":"MX","make":"Volkswagen Comerciales","model":"CADDY CARGO VAN 2,0L TDI 102HP MANUAL 6 VEL","engine":"2.0 L · 4 cyl · Diesel","gear":"Manual","drive":"","kind":"Diesel","year":2026},"rules":{"visit":[15000,12]}},
 {"row":{"market":"MX","make":"Volkswagen Comerciales","model":"CRAFTER 3.5TON LWB CARGO VAN 140HP MANUAL 6 VEL","engine":"2.0 L · 4 cyl · Diesel","gear":"Manual","drive":"","kind":"Diesel","year":2026},"rules":{"visit":[15000,12]}},
 {"row":{"market":"MX","make":"Xpeng","model":"XPENG G6 AWD PERFORMANCE PRO","engine":"BEV","gear":"Mecanica","drive":"AWD","kind":"BEV","year":2026},"rules":{"visit":[20000,12]}},
 {"row":{"market":"CA","make":"Kia","model":"Niro","engine":"1.6 L · 4 cyl","gear":"AM6","drive":"","kind":"","year":2023},"rules":{"oil":[13000,12],"rotate":[13000,0],"air":[39000,36],"cabin":[26000,24],"brakeFluid":[78000,48],"plug":[156000,0],"cool":[195000,120,39000,24]}},
 {"row":{"market":"CA","make":"Kia","model":"Niro","engine":"1.6 L · 4 cyl","gear":"AM6","drive":"","kind":"","year":2025},"rules":{"oil":[13000,12],"rotate":[13000,12],"air":[39000,36],"cabin":[26000,24],"brakeFluid":[78000,48],"plug":[156000,0],"cool":[195000,120,39000,24]}},
 {"row":{"market":"CA","make":"Kia","model":"Niro FE","engine":"1.6 L · 4 cyl","gear":"AM6","drive":"","kind":"","year":2023},"rules":{"oil":[13000,12],"rotate":[13000,0],"air":[39000,36],"cabin":[26000,24],"brakeFluid":[78000,48],"plug":[156000,0],"cool":[195000,120,39000,24]}},
 {"row":{"market":"CA","make":"Kia","model":"Niro FE","engine":"1.6 L · 4 cyl","gear":"AM6","drive":"","kind":"","year":2025},"rules":{"oil":[13000,12],"rotate":[13000,12],"air":[39000,36],"cabin":[26000,24],"brakeFluid":[78000,48],"plug":[156000,0],"cool":[195000,120,39000,24]}},
 {"row":{"market":"US","make":"Honda","model":"Fit EV","engine":"BEV · 92 kW DCPM","gear":"Automatic (A1)","drive":"FWD","kind":"BEV","year":2014},"rules":{"rotate":[7500,0],"cabin":[30000,24],"brakeFluid":[0,36],"brakes":[15000,12]}},
 {"row":{"market":"US","make":"Honda","model":"Civic Natural Gas","engine":"1.8 L · 4 cyl","gear":"Automatic 5-spd","drive":"FWD","kind":"","year":2015},"rules":{"oilLimit":[0,12],"brakeFluid":[0,36]}},
 {"row":{"market":"US","make":"Acura","model":"RLX Hybrid","engine":"3.5 L · 6 cyl · HEV","gear":"Automatic (AM-S7)","drive":"AWD","kind":"HEV","year":2018},"rules":{"oilLimit":[0,12],"brakeFluid":[0,36]}},
 {"row":{"market":"US","make":"Acura","model":"RLX Hybrid","engine":"3.5 L · 6 cyl · HEV","gear":"Automatic (AM-S7)","drive":"AWD","kind":"HEV","year":2019},"rules":{"brakeFluid":[0,36]}},
 {"row":{"market":"US","make":"Honda","model":"Clarity FCV","engine":"FCEV","gear":"Automatic (A1)","drive":"FWD","kind":"FCEV","year":2021},"rules":{"brakeFluid":[0,36]}},
 {"row":{"market":"US","make":"Honda","model":"Clarity FCV","engine":"FCEV","gear":"Automatic (A1)","drive":"FWD","kind":"FCEV","year":2017},"rules":{}},
 {"row":{"market":"US","make":"Toyota","model":"GR 86","engine":"2.4 L · 4 cyl","gear":"Manual 6-spd","drive":"RWD","kind":"","year":2024},"rules":{"oil":[7500,7.5],"oilSevere":[3750,3.75],"air":[30000,30],"cabin":[7500,7.5,15000,15],"cool":[135000,132,75000,72],"brakeFluid":[30000,30],"brakeFluidSevere":[15000,15]}},

 {"row":{"market":"MX","make":"Mitsubishi","model":"MONTERO SPORT SE","engine":"3.0 L · 6 cyl","gear":"8At","drive":"","kind":"","year":2025},"rules":{"visit":[10000,6]}},
 {"row":{"market":"MX","make":"Mitsubishi","model":"LIMITED","engine":"2.5 L · 4 cyl","gear":"Cvt","drive":"","kind":"","year":2026},"rules":{"visit":[10000,6]}},
 {"row":{"market":"MX","make":"Suzuki","model":"BALENO 1.5L AT","engine":"1.5 L · 4 cyl","gear":"Automatica","drive":"","kind":"","year":2025},"rules":{"brakes":[10000,0],"rotate":[20000,0]}},
 {"row":{"market":"MX","make":"Honda","model":"I STYLE","engine":"2.0 L · 4 cyl","gear":"Cvt","drive":"","kind":"","year":2026},"rules":{"visit":[10000,12]}},
 {"row":{"market":"MX","make":"Honda","model":"SPORT HEV","engine":"2.0 L · 4 cyl · HEV","gear":"E-Cvt","drive":"","kind":"HEV","year":2025},"rules":{"visit":[10000,12]}},
 {"row":{"market":"CA","make":"Hyundai","model":"Accent","engine":"1.6 L · 4 cyl","gear":"M6","drive":"","kind":"","year":2014},"rules":{"oil":[12000,12]}},
 {"row":{"market":"CA","make":"Hyundai","model":"Sonata Plug-in Hybrid","engine":"2.0 L · 4 cyl · PHEV · 50 kW","gear":"AM6","drive":"","kind":"PHEV","year":2017},"rules":{"oil":[6000,6]}},
 {"row":{"market":"CA","make":"Hyundai","model":"Elantra","engine":"1.6 L · 4 cyl","gear":"AM7","drive":"","kind":"","year":2022},"rules":{"oil":[8000,6]}},
 {"row":{"market":"CA","make":"Hyundai","model":"Tucson","engine":"2.5 L · 4 cyl","gear":"AS8","drive":"","kind":"","year":2023},"rules":{"visit":[8000,6]}},
 {"row":{"market":"CA","make":"Hyundai","model":"Kona Electric (17\" Wheels)","engine":"BEV · 150 kW","gear":"A1","drive":"","kind":"BEV","year":2025},"rules":{"visit":[12000,12]}},
 {"row":{"market":"US","make":"Hyundai","model":"Elantra Touring","engine":"2.0 L · 4 cyl","gear":"Automatic 4-spd","drive":"FWD","kind":"","year":2010},"rules":{"oil":[7500,12],"oilSevere":[3750,6]}},
 {"row":{"market":"US","make":"Hyundai","model":"Elantra Touring","engine":"2.0 L · 4 cyl","gear":"Automatic 4-spd","drive":"FWD","kind":"","year":2012},"rules":{"oil":[7500,12]}},
 {"row":{"market":"US","make":"Hyundai","model":"Sonata","engine":"2.0 L · 4 cyl · Turbo","gear":"Automatic 6-spd","drive":"FWD","kind":"","year":2014},"rules":{"oil":[3000,6,5000,6]}},
 {"row":{"market":"US","make":"Hyundai","model":"Tucson Fuel Cell","engine":"FCEV","gear":"Automatic (A1)","drive":"FWD","kind":"FCEV","year":2015},"rules":{"visit":[6500,6]}},
 {"row":{"market":"US","make":"Hyundai","model":"Sonata Hybrid","engine":"2.0 L · 4 cyl · HEV","gear":"Automatic (AM6)","drive":"FWD","kind":"HEV","year":2017},"rules":{"oil":[7500,12]}},
 {"row":{"market":"US","make":"Hyundai","model":"Tucson AWD","engine":"1.6 L · 4 cyl · Turbo","gear":"Automatic (AM7)","drive":"AWD","kind":"","year":2018},"rules":{"oil":[6000,12],"rotate":[6000,0]}},
 {"row":{"market":"US","make":"Hyundai","model":"Tucson Plug-in Hybrid","engine":"1.6 L · 4 cyl · Turbo · PHEV","gear":"Automatic (AM-S6)","drive":"AWD","kind":"PHEV","year":2024},"rules":{"oil":[8000,12],"rotate":[8000,0],"brakeFluid":[48000,0],"plug":[48000,0]}},
 {"row":{"market":"US","make":"Hyundai","model":"Kona AWD","engine":"2.0 L · 4 cyl","gear":"Automatic (AV-S1)","drive":"AWD","kind":"","year":2026},"rules":{"oil":[8000,12]}},
 {"row":{"market":"MX","make":"Hyundai","model":"IONIQ 5 LIMITED TECH","engine":"BEV","gear":"Automatica Secuencial","drive":"","kind":"BEV","year":2025},"rules":{"visit":[15000,12],"cool":[195000,120,30000,24]}},
 {"row":{"market":"US","make":"Mitsubishi","model":"Lancer Evolution","engine":"2.0 L · 4 cyl · Turbo","gear":"Manual 6-spd","drive":"AWD","kind":"","year":2005},"rules":{"oil":[5000,0]}},
 {"row":{"market":"US","make":"Suzuki","model":"Grand Vitara AWD","engine":"2.7 L · 6 cyl","gear":"Manual 5-spd","drive":"AWD","kind":"","year":2006},"rules":{"oil":[7500,0],"rotate":[7500,7.5]}},
 {"row":{"market":"US","make":"Isuzu","model":"i-370 Extended Cab 2WD","engine":"3.7 L · 5 cyl","gear":"Automatic 4-spd","drive":"RWD","kind":"","year":2008},"rules":{"oilLimit":[7500,12]}},
 {"row":{"market":"US","make":"Subaru","model":"Forester AWD","engine":"2.5 L · 4 cyl · Turbo","gear":"Automatic (S4)","drive":"AWD","kind":"","year":2009},"rules":{"oil":[3750,3.75]}},
 {"row":{"market":"US","make":"Subaru","model":"Outback Wagon AWD","engine":"3.0 L · 6 cyl","gear":"Automatic (S5)","drive":"AWD","kind":"","year":2009},"rules":{"oil":[7500,7.5],"rotate":[7500,7.5]}},
 {"row":{"market":"US","make":"Suzuki","model":"Equator 4WD","engine":"4.0 L · 6 cyl","gear":"Automatic 5-spd","drive":"4WD","kind":"","year":2012},"rules":{"oil":[7500,6],"rotate":[7500,7.5]}},
 {"row":{"market":"US","make":"Suzuki","model":"SX4 Sport/Anniversary Edition","engine":"2.0 L · 4 cyl","gear":"Manual 6-spd","drive":"FWD","kind":"","year":2011},"rules":{"oil":[7500,7.5],"rotate":[7500,7.5]}},

 {"row":{"market":"CA","make":"Ford","model":"F-150","engine":"3.5 L · 6 cyl","gear":"AS10","drive":"","kind":"","year":2027},"rules":{"oil":[16000,12],"brakeFluid":[0,36],"cabin":[32000,0],"air":[48000,0],"plug":[160000,0],"at":[240000,0],"cool":[320000,120,160000,60]}},
 {"row":{"market":"US","make":"Ford","model":"F150 Pickup 2WD","engine":"3.5 L · 6 cyl · Turbo","gear":"Automatic (S10)","drive":"RWD","kind":"","year":2027},"rules":{"oil":[10000,12],"brakeFluid":[0,36],"cabin":[20000,0],"air":[30000,0],"plug":[100000,0],"at":[150000,0],"cool":[200000,120,100000,60]}},
 {"row":{"market":"CA","make":"Ford","model":"Transit Connect Van FFV","engine":"2.5 L · 4 cyl","gear":"AS6","drive":"","kind":"","year":2017},"rules":{"air":[48000,0]}},
 {"row":{"market":"US","make":"Ford","model":"Transit Connect Van 2WD","engine":"2.5 L · 4 cyl","gear":"Automatic (S6)","drive":"FWD","kind":"","year":2017},"rules":{"air":[30000,0]}},
 {"row":{"market":"CA","make":"Ford","model":"Bronco Sport 4WD","engine":"1.5 L · 3 cyl","gear":"A8","drive":"4WD","kind":"","year":2026},"rules":{"oil":[16000,12],"brakeFluid":[0,36],"cabin":[32000,0],"air":[48000,0],"plug":[160000,0],"at":[240000,0],"cool":[320000,120,160000,60]}},
 {"row":{"market":"US","make":"Ford","model":"Bronco Sport 4WD","engine":"1.5 L · 3 cyl · Turbo","gear":"Automatic 8-spd","drive":"4WD","kind":"","year":2026},"rules":{"oil":[10000,12],"brakeFluid":[0,36],"cabin":[20000,0],"air":[30000,0],"plug":[100000,0],"at":[150000,0],"cool":[200000,120,100000,60]}},
 {"row":{"market":"CA","make":"Ford","model":"Ranger 4WD","engine":"2.3 L · 4 cyl","gear":"AS10","drive":"4WD","kind":"","year":2024},"rules":{"oil":[16000,12]}},
 {"row":{"market":"US","make":"Ford","model":"Ranger RAPTOR 4WD","engine":"3.0 L · 6 cyl · Turbo","gear":"Automatic (S10)","drive":"4WD","kind":"","year":2024},"rules":{"oil":[10000,12]}},
 {"row":{"market":"CA","make":"Ford","model":"Five Hundred","engine":"3.0 L · 6 cyl","gear":"A6","drive":"","kind":"","year":2005},"rules":{"oil":[8000,6]}},
 {"row":{"market":"US","make":"Lincoln","model":"Navigator 4WD","engine":"3.5 L · 6 cyl · Turbo","gear":"Automatic (S10)","drive":"4WD","kind":"","year":2027},"rules":{"oil":[10000,12]}},
 {"row":{"market":"CA","make":"Ford","model":"Bronco Raptor 4WD","engine":"3.0 L · 6 cyl","gear":"AS10","drive":"4WD","kind":"","year":2025},"rules":{"oil":[16000,12]}},
 {"row":{"market":"US","make":"Ford","model":"Bronco Raptor 4WD","engine":"3.0 L · 6 cyl · Turbo","gear":"Automatic (S10)","drive":"4WD","kind":"","year":2025},"rules":{"oil":[10000,12]}},
 {"row":{"market":"CA","make":"Lincoln","model":"Navigator 4WD","engine":"3.5 L · 6 cyl","gear":"AS10","drive":"4WD","kind":"","year":2024},"rules":{"oil":[16000,12]}},
 {"row":{"market":"US","make":"Lincoln","model":"Navigator 4WD","engine":"3.5 L · 6 cyl · Turbo","gear":"Automatic (S10)","drive":"4WD","kind":"","year":2024},"rules":{"oil":[10000,12]}},
 {"row":{"market":"CA","make":"Ford","model":"Grand Marquis","engine":"4.6 L · 8 cyl","gear":"A4","drive":"","kind":"","year":2007},"rules":{"oil":[8000,6]}},
 {"row":{"market":"CA","make":"Volvo","model":"S80 T6 Turbo","engine":"2.9 L · 6 cyl · Turbo","gear":"AS4","drive":"","kind":"","year":2005},"rules":{"plug":[96000,0]}},
 {"row":{"market":"CA","make":"Volvo","model":"S60 2.5T AWD Turbo","engine":"2.5 L · 5 cyl · Turbo","gear":"AS5","drive":"AWD","kind":"","year":2006},"rules":{"visit":[12000,12]}},
 {"row":{"market":"CA","make":"Volvo","model":"V70","engine":"2.4 L · 5 cyl","gear":"A5","drive":"","kind":"","year":2005},"rules":{"visit":[12000,12]}},
 {"row":{"market":"CA","make":"Volvo","model":"V70 R AWD Wagon Turbo","engine":"2.5 L · 5 cyl · Turbo","gear":"AS6","drive":"AWD","kind":"","year":2006},"rules":{"visit":[12000,12]}},
 {"row":{"market":"CA","make":"Volvo","model":"XC90 V8 AWD","engine":"4.4 L · 8 cyl","gear":"AS6","drive":"AWD","kind":"","year":2006},"rules":{"visit":[12000,12]}},
 {"row":{"market":"CA","make":"Volvo","model":"S80 2.5T AWD Turbo","engine":"2.5 L · 5 cyl · Turbo","gear":"A5","drive":"AWD","kind":"","year":2006},"rules":{"visit":[12000,12]}},
 {"row":{"market":"CA","make":"Volvo","model":"S40","engine":"2.4 L · 5 cyl","gear":"AS5","drive":"","kind":"","year":2005},"rules":{}},
 {"row":{"market":"CA","make":"Volvo","model":"V50 T5 AWD Wagon Turbo","engine":"2.5 L · 5 cyl · Turbo","gear":"AS5","drive":"AWD","kind":"","year":2006},"rules":{}},
 {"row":{"market":"CA","make":"Kia","model":"Magentis","engine":"2.4 L · 4 cyl","gear":"M5","drive":"","kind":"","year":2010},"rules":{"oil":[8000,4]}},
 {"row":{"market":"CA","make":"Kia","model":"Rio","engine":"1.6 L · 4 cyl","gear":"AS6","drive":"","kind":"","year":2017},"rules":{"oil":[12000,6]}},
 {"row":{"market":"CA","make":"Kia","model":"Soul EV","engine":"BEV · 81 kW","gear":"A1","drive":"","kind":"BEV","year":2015},"rules":{"rotate":[6000,6]}},
 {"row":{"market":"US","make":"Kia","model":"Optima","engine":"2.0 L · 4 cyl · Turbo","gear":"Automatic (S6)","drive":"FWD","kind":"","year":2017},"rules":{"oil":[6500,6]}},
 {"row":{"market":"CA","make":"Kia","model":"Optima Plug-in Hybrid","engine":"2.0 L · 4 cyl · PHEV · 50 kW","gear":"AM6","drive":"","kind":"PHEV","year":2020},"rules":{"oil":[12000,12]}},
 {"row":{"market":"US","make":"Kia","model":"EV3 Long Range AWD","engine":"BEV · 70 and 125 kW PMSM","gear":"Automatic (A1)","drive":"AWD","kind":"BEV","year":2027},"rules":{"brakeFluid":[48000,0],"cabin":[16000,0]}},
 {"row":{"market":"CA","make":"smart","model":"fortwo electric drive coupe","engine":"BEV · 60 kW","gear":"A1","drive":"","kind":"BEV","year":2018},"rules":{}},
 {"row":{"market":"US","make":"smart","model":"fortwo electric drive coupe","engine":"BEV · 60 KW AC Synchronous","gear":"Automatic (A1)","drive":"RWD","kind":"BEV","year":2018},"rules":{}},

 {"row":{"market":"US","make":"Jaguar","model":"X-Type","engine":"3.0 L · 6 cyl","gear":"Automatic 5-spd","drive":"AWD","kind":"","year":2006},"rules":{"oil":[10000,12],"cabin":[20000,0]}},
 {"row":{"market":"CA","make":"Jaguar","model":"X-TYPE Sportwagon","engine":"2.5 L · 6 cyl","gear":"A5","drive":"","kind":"","year":2005},"rules":{"oil":[16000,12],"brakeFluid":[0,24]}},
 {"row":{"market":"CA","make":"Jaguar","model":"S-TYPE 4.2","engine":"4.2 L · 8 cyl","gear":"A6","drive":"","kind":"","year":2008},"rules":{"oil":[16000,0]}},
 {"row":{"market":"US","make":"Jaguar","model":"XK","engine":"4.2 L · 8 cyl","gear":"Automatic 6-spd","drive":"RWD","kind":"","year":2009},"rules":{"oil":[10000,0],"cool":[150000,120]}},
 {"row":{"market":"US","make":"Jaguar","model":"XF Supercharged","engine":"4.2 L · 8 cyl · Supercharged","gear":"Automatic 6-spd","drive":"RWD","kind":"","year":2009},"rules":{"brakeFluid":[0,36]}},
 {"row":{"market":"CA","make":"Jaguar","model":"XK-R 5.0 Coupe","engine":"5.0 L · 8 cyl","gear":"A6","drive":"","kind":"","year":2010},"rules":{"brakeFluid":[0,24]}},
 {"row":{"market":"CA","make":"Land Rover","model":"LR4","engine":"5.0 L · 8 cyl","gear":"A6","drive":"","kind":"","year":2011},"rules":{"visit":[24000,12],"at":[240000,120],"brakeFluid":[0,36]}},
 {"row":{"market":"CA","make":"Land Rover","model":"Range Rover SC 4X4 #","engine":"4.2 L · 8 cyl","gear":"AS6","drive":"4WD","kind":"","year":2009},"rules":{"brakeFluid":[0,36]}},
 {"row":{"market":"US","make":"Kia","model":"Forte","engine":"2.4 L · 4 cyl","gear":"Manual 6-spd","drive":"FWD","kind":"","year":2012},"rules":{"oil":[7500,6],"oilSevere":[3750,6]}},
 {"row":{"market":"US","make":"Kia","model":"Forte Eco","engine":"2.0 L · 4 cyl","gear":"Automatic 6-spd","drive":"FWD","kind":"","year":2012},"rules":{"cabin":[15000,12]}},
 {"row":{"market":"US","make":"Kia","model":"Sedona","engine":"3.8 L · 6 cyl","gear":"Automatic 5-spd","drive":"FWD","kind":"","year":2007},"rules":{"rotate":[7500,6]}},
 {"row":{"market":"US","make":"Kia","model":"Rio","engine":"1.6 L · 4 cyl","gear":"Automatic 6-spd","drive":"FWD","kind":"","year":2013},"rules":{"oilSevere":[3750,6]}},
 {"row":{"market":"US","make":"Kia","model":"Rio","engine":"1.6 L · 4 cyl","gear":"Automatic 4-spd","drive":"FWD","kind":"","year":2007},"rules":{"oil":[7500,6]}},
 {"row":{"market":"CA","make":"Subaru","model":"Crosstrek Hybrid AWD","engine":"2.0 L · 4 cyl · PHEV · 100 kW","gear":"AV","drive":"AWD","kind":"PHEV","year":2022},"rules":{"visit":[10000,6]}},
 {"row":{"market":"CA","make":"Subaru","model":"Crosstrek Wilderness AWD","engine":"2.5 L · 4 cyl","gear":"AV8","drive":"AWD","kind":"","year":2026},"rules":{"visit":[10000,6],"oil":[10000,6],"oilSevere":[5000,3],"air":[50000,30],"brakeFluid":[50000,30],"cabin":[20000,12],"plug":[100000,60],"cool":[220000,132,120000,72],"brakes":[20000,12],"rotate":[10000,6]}},
 {"row":{"market":"CA","make":"Subaru","model":"BRZ","engine":"2.4 L · 4 cyl","gear":"AS6","drive":"","kind":"","year":2026},"rules":{"visit":[10000,6],"oil":[10000,6],"oilSevere":[5000,3],"air":[50000,30],"brakeFluid":[50000,30],"cabin":[20000,12],"plug":[100000,60],"cool":[220000,132,120000,72],"brakes":[20000,12],"rotate":[10000,6],"rearDiff":[96000,48],"at":[110000,66]}},
 {"row":{"market":"CA","make":"Subaru","model":"BRZ","engine":"2.4 L · 4 cyl","gear":"M6","drive":"","kind":"","year":2026},"rules":{"visit":[10000,6],"oil":[10000,6],"oilSevere":[5000,3],"air":[50000,30],"brakeFluid":[50000,30],"cabin":[20000,12],"plug":[100000,60],"cool":[220000,132,120000,72],"brakes":[20000,12],"rotate":[10000,6],"rearDiff":[96000,48],"mt":[96000,48]}},
 {"row":{"market":"CA","make":"Subaru","model":"Solterra AWD","engine":"BEV · 160 kW","gear":"A1","drive":"AWD","kind":"BEV","year":2024},"rules":{"visit":[10000,6]}},
 {"row":{"market":"CA","make":"Subaru","model":"Forester e-BOXER Hybrid AWD","engine":"2.5 L · 4 cyl · HEV","gear":"AV6","drive":"AWD","kind":"HEV","year":2025},"rules":{"visit":[10000,6]}},
 {"row":{"market":"CA","make":"Hyundai","model":"Veloster","engine":"1.6 L · 4 cyl","gear":"AM6","drive":"","kind":"","year":2016},"rules":{"rotate":[12000,6]}},
 {"row":{"market":"CA","make":"Hyundai","model":"Santa Fe Sport","engine":"2.0 L · 4 cyl","gear":"AS6","drive":"","kind":"","year":2013},"rules":{"visit":[12000,6],"oil":[5000,6,8000,6]}},
 {"row":{"market":"CA","make":"Hyundai","model":"Sonata Hybrid","engine":"2.0 L · 4 cyl · HEV","gear":"AM6","drive":"","kind":"HEV","year":2023},"rules":{"oil":[8000,6]}},
 {"row":{"market":"CA","make":"Hyundai","model":"IONIQ Electric","engine":"BEV · 100 kW","gear":"A1","drive":"","kind":"BEV","year":2021},"rules":{"visit":[12000,6]}},
 {"row":{"market":"CA","make":"Hyundai","model":"Kona AWD","engine":"1.6 L · 4 cyl","gear":"AM7","drive":"AWD","kind":"","year":2022},"rules":{"oil":[8000,6]}},
 {"row":{"market":"CA","make":"Hyundai","model":"Santa Fe AWD","engine":"2.5 L · 4 cyl","gear":"AM8","drive":"AWD","kind":"","year":2024},"rules":{"oil":[8000,6]}},
 {"row":{"market":"CA","make":"Hyundai","model":"Santa Fe AWD","engine":"2.5 L · 4 cyl","gear":"AS8","drive":"AWD","kind":"","year":2026},"rules":{"oil":[8000,6]}},
 {"row":{"market":"CA","make":"Hyundai","model":"Sonata","engine":"2.5 L · 4 cyl","gear":"AM8","drive":"","kind":"","year":2025},"rules":{"oil":[8000,6]}},
 {"row":{"market":"US","make":"Hyundai","model":"Accent","engine":"1.6 L · 4 cyl","gear":"Automatic 4-spd","drive":"FWD","kind":"","year":2006},"rules":{"oil":[7500,6]}},
 {"row":{"market":"US","make":"Hyundai","model":"Accent","engine":"1.6 L · 4 cyl","gear":"Automatic 4-spd","drive":"FWD","kind":"","year":2007},"rules":{"oil":[7500,6]}},
 {"row":{"market":"US","make":"Hyundai","model":"Elantra","engine":"2.0 L · 4 cyl","gear":"Automatic 4-spd","drive":"FWD","kind":"","year":2009},"rules":{"oil":[7500,12]}},
 {"row":{"market":"US","make":"Hyundai","model":"Genesis","engine":"3.8 L · 6 cyl","gear":"Automatic 6-spd","drive":"RWD","kind":"","year":2010},"rules":{"oil":[7500,12]}},
 {"row":{"market":"US","make":"Hyundai","model":"Veracruz 2WD","engine":"3.8 L · 6 cyl","gear":"Automatic 6-spd","drive":"FWD","kind":"","year":2012},"rules":{"oil":[7500,12],"oilSevere":[3750,6]}},
 {"row":{"market":"US","make":"Hyundai","model":"Equus","engine":"5.0 L · 8 cyl","gear":"Automatic 8-spd","drive":"RWD","kind":"","year":2015},"rules":{"oil":[7500,12]}},
 {"row":{"market":"US","make":"Hyundai","model":"Santa Fe 2WD","engine":"3.3 L · 6 cyl","gear":"Automatic 6-spd","drive":"FWD","kind":"","year":2013},"rules":{"oil":[7500,12]}},
 {"row":{"market":"US","make":"Hyundai","model":"Veloster","engine":"1.6 L · 4 cyl · Turbo","gear":"Automatic 6-spd","drive":"FWD","kind":"","year":2014},"rules":{"rotate":[7500,6]}},
 {"row":{"market":"US","make":"Hyundai","model":"Veloster","engine":"1.6 L · 4 cyl · Turbo","gear":"Manual 6-spd","drive":"FWD","kind":"","year":2017},"rules":{"rotate":[7500,6]}},
 {"row":{"market":"US","make":"Hyundai","model":"Ioniq Plug-in Hybrid","engine":"1.6 L · 4 cyl · PHEV","gear":"Automatic (AM6)","drive":"FWD","kind":"PHEV","year":2019},"rules":{"visit":[7500,12]}},
 {"row":{"market":"US","make":"Hyundai","model":"Nexo","engine":"FCEV","gear":"Automatic (A1)","drive":"FWD","kind":"FCEV","year":2020},"rules":{"visit":[6000,12]}},
 {"row":{"market":"US","make":"Hyundai","model":"Nexo","engine":"FCEV","gear":"Automatic (A1)","drive":"FWD","kind":"FCEV","year":2023},"rules":{"visit":[6000,12]}},
 {"row":{"market":"US","make":"Hyundai","model":"Nexo","engine":"FCEV","gear":"Automatic (A1)","drive":"FWD","kind":"FCEV","year":2024},"rules":{"visit":[6000,12]}},
 {"row":{"market":"US","make":"Hyundai","model":"Santa Fe Hybrid","engine":"1.6 L · 4 cyl · Turbo · HEV","gear":"Automatic (AM-S6)","drive":"AWD","kind":"HEV","year":2021},"rules":{"oil":[8000,12]}},
 {"row":{"market":"US","make":"Hyundai","model":"Elantra N","engine":"2.0 L · 4 cyl · Turbo","gear":"Automatic (AM-S8)","drive":"FWD","kind":"","year":2022},"rules":{"oil":[6000,12]}},
 {"row":{"market":"US","make":"Hyundai","model":"Elantra Hybrid","engine":"1.6 L · 4 cyl · HEV","gear":"Automatic (AM-S6)","drive":"FWD","kind":"HEV","year":2026},"rules":{"visit":[8000,12]}},
 {"row":{"market":"US","make":"Hyundai","model":"Santa Fe Hybrid AWD","engine":"1.6 L · 4 cyl · Turbo · HEV","gear":"Automatic (AM-S6)","drive":"AWD","kind":"HEV","year":2025},"rules":{"oil":[8000,12]}},
 {"row":{"market":"US","make":"Hyundai","model":"Sonata AWD","engine":"2.5 L · 4 cyl","gear":"Automatic (S8)","drive":"AWD","kind":"","year":2027},"rules":{"oil":[8000,12]}},
 {"row":{"market":"US","make":"Genesis","model":"GV70 AWD","engine":"2.5 L · 4 cyl · Turbo","gear":"Automatic (S8)","drive":"AWD","kind":"","year":2025},"rules":{"oil":[8000,12]}},
 {"row":{"market":"US","make":"Genesis","model":"G90 AWD","engine":"3.5 L · 6 cyl · Turbo","gear":"Automatic (S8)","drive":"AWD","kind":"","year":2026},"rules":{"oil":[8000,12]}},
 {"row":{"market":"US","make":"Kia","model":"Sorento AWD","engine":"2.0 L · 4 cyl · Turbo","gear":"Automatic (S6)","drive":"AWD","kind":"","year":2017},"rules":{"oil":[6500,6]}},
 {"row":{"market":"US","make":"Kia","model":"Optima","engine":"2.0 L · 4 cyl · Turbo","gear":"Automatic (S6)","drive":"FWD","kind":"","year":2018},"rules":{"oil":[6500,12]}},
 {"row":{"market":"US","make":"Kia","model":"Forte","engine":"1.8 L · 4 cyl","gear":"Manual 6-spd","drive":"FWD","kind":"","year":2016},"rules":{"oil":[7500,12]}},
 {"row":{"market":"US","make":"Kia","model":"Rio","engine":"1.6 L · 4 cyl","gear":"Manual 6-spd","drive":"FWD","kind":"","year":2017},"rules":{"plug":[100000,120]}},
 {"row":{"market":"US","make":"Kia","model":"Stinger AWD","engine":"2.0 L · 4 cyl · Turbo","gear":"Automatic (S8)","drive":"AWD","kind":"","year":2018},"rules":{"oil":[6000,12]}},
 {"row":{"market":"US","make":"Kia","model":"Niro Plug-in Hybrid","engine":"1.6 L · 4 cyl · PHEV","gear":"Automatic (AM-S6)","drive":"FWD","kind":"PHEV","year":2021},"rules":{"oil":[7500,12]}},
 {"row":{"market":"US","make":"Kia","model":"Soul Electric","engine":"BEV · 81 kW AC PMSM","gear":"Automatic (A1)","drive":"FWD","kind":"BEV","year":2019},"rules":{"coolEV":[120000,0,30000,0]}},
 {"row":{"market":"US","make":"Kia","model":"Sedona","engine":"3.3 L · 6 cyl","gear":"Automatic (S6)","drive":"FWD","kind":"","year":2015},"rules":{"cool":[120000,120,30000,24]}},
 {"row":{"market":"CA","make":"Aston Martin","model":"DB9 Coupe","engine":"5.9 L · 12 cyl","gear":"M6","drive":"","kind":"","year":2007},"rules":{"oil":[16000,12]}},
 {"row":{"market":"US","make":"Aston Martin","model":"DB11 V8","engine":"4.0 L · 8 cyl · Turbo","gear":"Automatic (S8)","drive":"RWD","kind":"","year":2021},"rules":{"visit":[10000,12]}},
 {"row":{"market":"US","make":"Aston Martin","model":"DBX V8","engine":"4.0 L · 8 cyl · Turbo","gear":"Automatic 9-spd","drive":"4WD","kind":"","year":2021},"rules":{"oil":[9300,12]}},
 {"row":{"market":"CA","make":"Aston Martin","model":"DBX V8","engine":"4.0 L · 8 cyl","gear":"A9","drive":"","kind":"","year":2021},"rules":{"oil":[16000,12]}},
 {"row":{"market":"US","make":"Aston Martin","model":"Vantage V8","engine":"4.0 L · 8 cyl · Turbo","gear":"Automatic (S8)","drive":"RWD","kind":"","year":2019},"rules":{"oil":[10000,12]}},
 {"row":{"market":"CA","make":"Mercedes-Benz","model":"SLS AMG Roadster","engine":"6.2 L · 8 cyl","gear":"AS7","drive":"","kind":"","year":2013},"rules":{"visit":[15000,12],"brakeFluid":[0,24]}},
 {"row":{"market":"US","make":"Mercedes-Benz","model":"Metris (US Postal)","engine":"2.0 L · 4 cyl · Turbo","gear":"Automatic 9-spd","drive":"RWD","kind":"","year":2023},"rules":{"brakeFluid":[0,24]}},

 {"row":{"market":"CA","make":"Scion","model":"iM","engine":"1.8 L · 4 cyl","gear":"M6","drive":"","kind":"","year":2016},"rules":{"visit":[8000,6],"oil":[16000,12],"brakeFluid":[48000,36],"cool":[160000,120,80000,60],"plug":[192000,144]}},
 {"row":{"market":"CA","make":"Scion","model":"FR-S","engine":"2.0 L · 4 cyl","gear":"AS6","drive":"","kind":"","year":2016},"rules":{"visit":[8000,6],"oil":[16000,12],"brakeFluid":[48000,36],"cool":[160000,120,80000,60],"plug":[96000,72],"fuelFilter":[96000,72],"at":[96000,72]}},
 {"row":{"market":"CA","make":"Scion","model":"FR-S","engine":"2.0 L · 4 cyl","gear":"M6","drive":"","kind":"","year":2016},"rules":{"visit":[8000,6],"oil":[16000,12],"brakeFluid":[48000,36],"cool":[160000,120,80000,60],"plug":[96000,72],"fuelFilter":[96000,72]}},
 {"row":{"market":"MX","make":"Honda","model":"UNIQ","engine":"2.0 L · 4 cyl","gear":"Cvt","drive":"","kind":"","year":2026},"rules":{"visit":[10000,12],"oil":[10000,12]}},

 {"row":{"market":"CA","make":"Hyundai","model":"Tucson","engine":"2.0 L · 4 cyl","gear":"M5","drive":"","kind":"","year":2012},"rules":{"oil":[6000,6]}},
 {"row":{"market":"CA","make":"Hyundai","model":"Tucson","engine":"2.4 L · 4 cyl","gear":"AS6","drive":"","kind":"","year":2015},"rules":{"oil":[6000,6]}},
 {"row":{"market":"CA","make":"Hyundai","model":"Sonata Hybrid","engine":"2.4 L · 4 cyl · HEV","gear":"AS6","drive":"","kind":"HEV","year":2011},"rules":{"oil":[6000,6]}},
 {"row":{"market":"CA","make":"Hyundai","model":"Elantra GT","engine":"2.0 L · 4 cyl","gear":"M6","drive":"","kind":"","year":2016},"rules":{"oil":[12000,12]}},
 {"row":{"market":"CA","make":"Hyundai","model":"Sonata Hybrid","engine":"2.0 L · 4 cyl · HEV","gear":"A6","drive":"","kind":"HEV","year":2018},"rules":{"oil":[6000,6]}},
 {"row":{"market":"CA","make":"Hyundai","model":"Sonata Hybrid","engine":"2.0 L · 4 cyl · HEV","gear":"AM6","drive":"","kind":"HEV","year":2019},"rules":{"oil":[6000,6]}},
 {"row":{"market":"CA","make":"Hyundai","model":"Sonata Hybrid","engine":"2.0 L · 4 cyl · HEV","gear":"AM6","drive":"","kind":"HEV","year":2020},"rules":{"oil":[6000,6]}},
 {"row":{"market":"CA","make":"Hyundai","model":"Kona Electric","engine":"BEV · 150 kW","gear":"A1","drive":"","kind":"BEV","year":2022},"rules":{"rotate":[10000,0]}},
 {"row":{"market":"CA","make":"Hyundai","model":"Santa Fe Hybrid","engine":"1.6 L · 4 cyl · HEV","gear":"AM6","drive":"","kind":"HEV","year":2023},"rules":{"oil":[8000,6]}},
 {"row":{"market":"CA","make":"Hyundai","model":"Tucson Hybrid","engine":"1.6 L · 4 cyl · HEV","gear":"AM6","drive":"","kind":"HEV","year":2025},"rules":{"oil":[8000,6]}},
 {"row":{"market":"CA","make":"Hyundai","model":"Elantra N","engine":"2.0 L · 4 cyl","gear":"AM8","drive":"","kind":"","year":2024},"rules":{"oil":[5000,6]}},
 {"row":{"market":"CA","make":"Hyundai","model":"Elantra N","engine":"2.0 L · 4 cyl","gear":"AM8","drive":"","kind":"","year":2026},"rules":{"oil":[5000,6]}},
 {"row":{"market":"US","make":"Hyundai","model":"Accent/Brio","engine":"1.5 L · 4 cyl","gear":"Automatic 4-spd","drive":"FWD","kind":"","year":2005},"rules":{"oil":[7500,0],"oilSevere":[3000,0]}},
 {"row":{"market":"US","make":"Hyundai","model":"Tiburon","engine":"2.0 L · 4 cyl","gear":"Automatic 4-spd","drive":"FWD","kind":"","year":2006},"rules":{"oil":[7500,0],"oilSevere":[3000,0]}},
 {"row":{"market":"US","make":"Hyundai","model":"Tiburon","engine":"2.0 L · 4 cyl","gear":"Automatic 4-spd","drive":"FWD","kind":"","year":2008},"rules":{"oil":[7500,0],"oilSevere":[3000,0],"rotate":[7500,0]}},
 {"row":{"market":"US","make":"Hyundai","model":"Santa Fe 2WD","engine":"2.7 L · 6 cyl","gear":"Automatic 4-spd","drive":"FWD","kind":"","year":2009},"rules":{"oil":[7500,0],"oilSevere":[3000,0],"plug":[97500,0]}},
 {"row":{"market":"US","make":"Hyundai","model":"Genesis Coupe","engine":"2.0 L · 4 cyl · Turbo","gear":"Manual 6-spd","drive":"RWD","kind":"","year":2014},"rules":{"oil":[3000,6,5000,6],"oilSevere":[3000,3],"plug":[45000,36]}},
 {"row":{"market":"US","make":"Hyundai","model":"Genesis Coupe","engine":"3.8 L · 6 cyl","gear":"Manual 6-spd","drive":"RWD","kind":"","year":2015},"rules":{"oil":[7500,12],"oilSevere":[3750,6],"rotate":[7500,0],"air":[30000,0]}},
 {"row":{"market":"US","make":"Hyundai","model":"Genesis Coupe","engine":"3.8 L · 6 cyl","gear":"Manual 6-spd","drive":"RWD","kind":"","year":2016},"rules":{"oil":[7500,12],"oilSevere":[3750,6],"rotate":[7500,0]}},
 {"row":{"market":"US","make":"Hyundai","model":"Veracruz 2WD","engine":"3.8 L · 6 cyl","gear":"Automatic 6-spd","drive":"FWD","kind":"","year":2011},"rules":{"oil":[7500,12]}},
 {"row":{"market":"US","make":"Hyundai","model":"Azera","engine":"3.3 L · 6 cyl","gear":"Automatic 6-spd","drive":"FWD","kind":"","year":2013},"rules":{"oil":[7500,12],"oilSevere":[3750,6]}},
 {"row":{"market":"US","make":"Hyundai","model":"Sonata Hybrid","engine":"2.4 L · 4 cyl · HEV","gear":"Automatic 6-spd","drive":"FWD","kind":"HEV","year":2012},"rules":{"oil":[7500,12],"oilSevere":[3750,6],"rotate":[7500,0]}},
 {"row":{"market":"US","make":"Hyundai","model":"Veloster","engine":"1.6 L · 4 cyl","gear":"Automatic (AM6)","drive":"FWD","kind":"","year":2017},"rules":{"oil":[7500,12]}},
 {"row":{"market":"US","make":"Hyundai","model":"Veloster","engine":"1.6 L · 4 cyl · Turbo","gear":"Manual 6-spd","drive":"FWD","kind":"","year":2021},"rules":{"oil":[6000,12],"rotate":[6000,0]}},
 {"row":{"market":"US","make":"Hyundai","model":"Santa Fe Sport AWD","engine":"2.0 L · 4 cyl · Turbo","gear":"Automatic (S6)","drive":"AWD","kind":"","year":2018},"rules":{"oil":[6000,6],"oilSevere":[3000,3],"plug":[45000,0],"air":[30000,0],"rotate":[7500,0]}},
 {"row":{"market":"US","make":"Hyundai","model":"Sonata Hybrid","engine":"2.0 L · 4 cyl · HEV","gear":"Automatic (AM6)","drive":"FWD","kind":"HEV","year":2019},"rules":{"oil":[7500,12],"oilSevere":[3750,6],"rotate":[7500,0],"air":[30000,0]}},
 {"row":{"market":"US","make":"Hyundai","model":"Elantra","engine":"1.4 L · 4 cyl · Turbo","gear":"Automatic (AM7)","drive":"FWD","kind":"","year":2020},"rules":{"oil":[6000,12],"rotate":[6000,0],"plug":[42000,0]}},
 {"row":{"market":"US","make":"Hyundai","model":"Veloster N","engine":"2.0 L · 4 cyl · Turbo","gear":"Manual 6-spd","drive":"FWD","kind":"","year":2022},"rules":{"oil":[6000,12],"oilSevere":[3000,6],"plug":[42000,0]}},
 {"row":{"market":"US","make":"Hyundai","model":"Sonata","engine":"2.5 L · 4 cyl","gear":"Automatic (S8)","drive":"FWD","kind":"","year":2023},"rules":{"oil":[8000,12],"oilSevere":[5000,6]}},
 {"row":{"market":"US","make":"Hyundai","model":"Sonata Hybrid","engine":"2.0 L · 4 cyl · HEV","gear":"Automatic (AM-S6)","drive":"FWD","kind":"HEV","year":2024},"rules":{"rotate":[8000,12]}},
 {"row":{"market":"US","make":"Hyundai","model":"Sonata Hybrid","engine":"2.0 L · 4 cyl · HEV","gear":"Automatic (AM-S6)","drive":"FWD","kind":"HEV","year":2026},"rules":{"rotate":[8000,12]}},
 {"row":{"market":"US","make":"Hyundai","model":"Sonata Hybrid","engine":"2.0 L · 4 cyl · HEV","gear":"Automatic (AM-S6)","drive":"FWD","kind":"HEV","year":2027},"rules":{"rotate":[8000,12]}},
 {"row":{"market":"US","make":"Hyundai","model":"Venue","engine":"1.6 L · 4 cyl","gear":"Automatic (AV-S1)","drive":"FWD","kind":"","year":2025},"rules":{"oil":[8000,12],"oilSevere":[5000,6],"rotate":[8000,12],"plug":[96000,0]}},
 {"row":{"market":"US","make":"Genesis","model":"GV60 AWD (19 inch Wheels)","engine":"BEV · 74 and 160 kW PMSM","gear":"Automatic (A1)","drive":"AWD","kind":"BEV","year":2025},"rules":{"rotate":[5000,4]}},
 {"row":{"market":"MX","make":"Hyundai","model":"CRETA GL TM","engine":"","gear":"Manual","drive":"","kind":"","year":2025},"rules":{"visit":[10000,6]}},
 {"row":{"market":"CA","make":"Kia","model":"Sportage","engine":"2.4 L · 4 cyl","gear":"A6","drive":"","kind":"","year":2014},"rules":{"oil":[12000,12]}},
 {"row":{"market":"US","make":"Kia","model":"Forte","engine":"2.0 L · 4 cyl","gear":"Manual 6-spd","drive":"FWD","kind":"","year":2021},"rules":{"oil":[7500,12]}},
 {"row":{"market":"CA","make":"Kia","model":"Forte 5","engine":"1.6 L · 4 cyl","gear":"M6","drive":"","kind":"","year":2021},"rules":{"oil":[10000,12]}},
 {"row":{"market":"US","make":"Kia","model":"Sorento AWD","engine":"2.4 L · 4 cyl","gear":"Automatic (S6)","drive":"AWD","kind":"","year":2020},"rules":{"plug":[97500,0]}},
 {"row":{"market":"CA","make":"Kia","model":"Sportage Plug-in Hybrid","engine":"67 L · PHEV","gear":"4","drive":"","kind":"PHEV","year":2025},"rules":{"oil":[13000,12]}},
 {"row":{"market":"CA","make":"Kia","model":"EV9 Wind","engine":"BEV · 149 kW","gear":"A1","drive":"","kind":"BEV","year":2025},"rules":{"coolEV":[195000,120,39000,24]}},
 {"row":{"market":"CA","make":"Kia","model":"Optima Hybrid","engine":"2.4 L · 4 cyl · HEV","gear":"AS6","drive":"","kind":"HEV","year":2014},"rules":{"oil":[12000,12]}},
 {"row":{"market":"CA","make":"Kia","model":"Niro","engine":"1.6 L · 4 cyl","gear":"AM6","drive":"","kind":"","year":2022},"rules":{"plug":[150000,120]}},
 {"row":{"market":"CA","make":"Kia","model":"Niro Touring","engine":"1.6 L · 4 cyl","gear":"AM6","drive":"","kind":"","year":2019},"rules":{"oilSevere":[6000,6]}},
 {"row":{"market":"CA","make":"Kia","model":"Sorento AWD","engine":"2.0 L · 4 cyl","gear":"AS6","drive":"AWD","kind":"","year":2016},"rules":{"oil":[5000,6,8000,6]}},
 {"row":{"market":"CA","make":"Jaguar","model":"Super V8 #","engine":"4.2 L · 8 cyl","gear":"A6","drive":"","kind":"","year":2005},"rules":{"oil":[16000,12]}},
 {"row":{"market":"US","make":"Jaguar","model":"Vdp","engine":"4.2 L · 8 cyl","gear":"Automatic 6-spd","drive":"RWD","kind":"","year":2009},"rules":{"plug":[100000,0]}},
 {"row":{"market":"US","make":"Jaguar","model":"F-Type Convertible","engine":"3.0 L · 6 cyl · Supercharged","gear":"Automatic (S8)","drive":"RWD","kind":"","year":2014},"rules":{"brakeFluid":[0,36],"plug":[96000,72]}},
 {"row":{"market":"CA","make":"Jaguar","model":"F-TYPE Coupe","engine":"3.0 L · 6 cyl","gear":"AS8","drive":"","kind":"","year":2016},"rules":{"plug":[156000,72]}},
 {"row":{"market":"CA","make":"Jaguar","model":"XF 5.0","engine":"5.0 L · 8 cyl","gear":"A6","drive":"","kind":"","year":2010},"rules":{"oil":[24000,12]}},
 {"row":{"market":"US","make":"Mazda","model":"Tribute Hybrid 4WD","engine":"2.5 L · 4 cyl · HEV","gear":"Automatic (variable gear ratios)","drive":"AWD","kind":"HEV","year":2009},"rules":{"oilLimit":[10000,12]}},

 {"row":{"market":"CA","make":"Chevrolet","model":"Bolt EV","engine":"BEV · 150 kW","gear":"A1","drive":"","kind":"BEV","year":2017},"rules":{"rotate":[12000,0],"brakeFluid":[0,60]}},
 {"row":{"market":"CA","make":"Cadillac","model":"CELESTIQ","engine":"BEV · 375 kW","gear":"A1","drive":"","kind":"BEV","year":2025},"rules":{"cabin":[12000,12]}},
 {"row":{"market":"CA","make":"Chevrolet","model":"Blazer EV","engine":"BEV · 180 kW","gear":"A1","drive":"","kind":"BEV","year":2025},"rules":{"coolEV":[240000,60]}},
 {"row":{"market":"CA","make":"Cadillac","model":"CT5-V Blackwing","engine":"6.2 L · 8 cyl","gear":"AS10","drive":"","kind":"","year":2022},"rules":{"oil":[0,12]}},
 {"row":{"market":"US","make":"Chevrolet","model":"Corvette E-RAY","engine":"6.2 L · 8 cyl · HEV","gear":"Automatic (S8)","drive":"AWD","kind":"HEV","year":2024},"rules":{"oil":[0,12]}},
 {"row":{"market":"CA","make":"Chevrolet","model":"Volt","engine":"1.5 L · 4 cyl · PHEV · 111 kW","gear":"AV","drive":"","kind":"PHEV","year":2018},"rules":{"oil":[0,24]}},
 {"row":{"market":"CA","make":"Chevrolet","model":"Tahoe Hybrid","engine":"6.0 L · 8 cyl · HEV","gear":"AV","drive":"","kind":"HEV","year":2011},"rules":{"oil":[0,12]}},
 {"row":{"market":"US","make":"Buick","model":"Regal eAssist","engine":"2.4 L · 4 cyl · HEV","gear":"Automatic (S6)","drive":"FWD","kind":"HEV","year":2014},"rules":{"oil":[0,12]}},
 {"row":{"market":"US","make":"Buick","model":"LaCrosse eAssist","engine":"2.4 L · 4 cyl · HEV","gear":"Automatic (S6)","drive":"FWD","kind":"HEV","year":2015},"rules":{"oil":[0,12]}},
 {"row":{"market":"US","make":"GMC","model":"Sierra 15 Hybrid 4WD","engine":"5.3 L · 8 cyl · HEV","gear":"Automatic 8-spd","drive":"4WD","kind":"HEV","year":2017},"rules":{"oil":[0,12]}},
 {"row":{"market":"US","make":"Chevrolet","model":"Malibu Hybrid","engine":"1.8 L · 4 cyl · HEV","gear":"Automatic (variable gear ratios)","drive":"FWD","kind":"HEV","year":2017},"rules":{"oil":[0,12]}},
 {"row":{"market":"CA","make":"Ford","model":"Mustang Mach 1","engine":"5.0 L · 8 cyl","gear":"AS10","drive":"","kind":"","year":2023},"rules":{"cabin":[32000,0],"air":[48000,0],"brakeFluid":[0,36]}},
 {"row":{"market":"US","make":"Ford","model":"Mustang Mach 1","engine":"5.0 L · 8 cyl","gear":"Automatic (S10)","drive":"RWD","kind":"","year":2023},"rules":{"cabin":[20000,0],"air":[30000,0],"brakeFluid":[0,36]}},
 {"row":{"market":"CA","make":"Ford","model":"Bronco 4WD","engine":"2.3 L · 4 cyl","gear":"AS10","drive":"4WD","kind":"","year":2022},"rules":{"cabin":[32000,0],"air":[48000,0],"brakeFluid":[0,36],"oil":[16000,12],"plug":[160000,0],"cool":[322000,120,160000,60]}},
 {"row":{"market":"US","make":"Ford","model":"Bronco 4WD","engine":"2.3 L · 4 cyl · Turbo","gear":"Automatic (S10)","drive":"4WD","kind":"","year":2022},"rules":{"cabin":[20000,0],"air":[30000,0],"brakeFluid":[0,36],"oil":[10000,12],"plug":[100000,0],"cool":[200000,120,100000,60]}},
 {"row":{"market":"CA","make":"Ford","model":"Escape","engine":"1.5 L · 3 cyl","gear":"A8","drive":"","kind":"","year":2024},"rules":{"brakeFluid":[0,36],"oil":[16000,12],"plug":[160000,0],"cool":[322000,120,160000,60],"at":[240000,0]}},
 {"row":{"market":"US","make":"Ford","model":"Escape AWD","engine":"1.5 L · 3 cyl · Turbo","gear":"Automatic 8-spd","drive":"AWD","kind":"","year":2024},"rules":{"brakeFluid":[0,36],"oil":[10000,12],"plug":[100000,0],"cool":[200000,120,100000,60],"at":[150000,0]}},
 {"row":{"market":"CA","make":"Ford","model":"Explorer AWD","engine":"2.3 L · 4 cyl","gear":"A10","drive":"AWD","kind":"","year":2026},"rules":{"cabin":[32000,0],"air":[48000,0],"brakeFluid":[0,36],"oil":[16000,12],"plug":[160000,0],"cool":[322000,120,160000,60],"at":[240000,0]}},
 {"row":{"market":"US","make":"Ford","model":"Explorer AWD","engine":"2.3 L · 4 cyl · Turbo","gear":"Automatic 10-spd","drive":"4WD","kind":"","year":2026},"rules":{"cabin":[20000,0],"air":[30000,0],"brakeFluid":[0,36],"oil":[10000,12],"plug":[100000,0],"cool":[200000,120,100000,60],"at":[150000,0]}},
 {"row":{"market":"CA","make":"Ford","model":"E150 Club Wagon","engine":"4.6 L · 8 cyl","gear":"A4","drive":"","kind":"","year":2005},"rules":{"oil":[10000,6]}},
 {"row":{"market":"US","make":"Ford","model":"E150 Club Wagon","engine":"4.6 L · 8 cyl","gear":"Automatic 4-spd","drive":"RWD","kind":"","year":2005},"rules":{"oil":[5000,6],"oilSevere":[3000,3]}},
 {"row":{"market":"MX","make":"Lincoln","model":"AVIATOR 3.0L AWD","engine":"","gear":"Automatica","drive":"AWD","kind":"","year":2026},"rules":{"visit":[15000,12],"air":[30000,24],"cabin":[30000,24]}},
 {"row":{"market":"CA","make":"Ford","model":"E150 Club Wagon","engine":"4.6 L · 8 cyl","gear":"A4","drive":"","kind":"","year":2006},"rules":{"oil":[10000,6]}},
 {"row":{"market":"US","make":"Ford","model":"E150 Club Wagon","engine":"4.6 L · 8 cyl","gear":"Automatic 4-spd","drive":"RWD","kind":"","year":2006},"rules":{"oil":[5000,6],"oilSevere":[3000,3]}},
 {"row":{"market":"CA","make":"Lincoln","model":"Continental AWD","engine":"2.7 L · 6 cyl","gear":"AS6","drive":"AWD","kind":"","year":2017},"rules":{"cabin":[32000,0],"air":[48000,0],"oil":[16000,12],"plug":[160000,0],"cool":[160000,72,80000,36],"at":[240000,0]}},
 {"row":{"market":"US","make":"Lincoln","model":"Continental AWD","engine":"2.7 L · 6 cyl · Turbo","gear":"Automatic (S6)","drive":"AWD","kind":"","year":2017},"rules":{"cabin":[20000,0],"air":[30000,0],"oil":[10000,12],"plug":[100000,0],"cool":[100000,72,50000,36],"at":[150000,0]}},
 {"row":{"market":"CA","make":"Lincoln","model":"Continental AWD","engine":"2.7 L · 6 cyl","gear":"AS6","drive":"AWD","kind":"","year":2018},"rules":{"cabin":[32000,0],"air":[48000,0],"oil":[16000,12],"plug":[160000,0],"at":[240000,0]}},
 {"row":{"market":"US","make":"Lincoln","model":"Continental AWD","engine":"2.7 L · 6 cyl · Turbo","gear":"Automatic (S6)","drive":"AWD","kind":"","year":2018},"rules":{"cabin":[20000,0],"air":[30000,0],"oil":[10000,12],"plug":[100000,0],"at":[150000,0]}},
 {"row":{"market":"MX","make":"Lincoln","model":"AVIATOR 3.0L AWD","engine":"","gear":"Automatica","drive":"AWD","kind":"","year":2025},"rules":{"visit":[15000,12],"air":[30000,24],"cabin":[30000,24]}},
 {"row":{"market":"CA","make":"Lincoln","model":"Corsair Grand Touring","engine":"2.5 L · 4 cyl · PHEV · 62 kW","gear":"AV","drive":"","kind":"PHEV","year":2025},"rules":{"brakeFluid":[0,36]}},
 {"row":{"market":"US","make":"Lincoln","model":"Corsair AWD PHEV","engine":"2.5 L · 4 cyl · PHEV","gear":"Automatic (variable gear ratios)","drive":"4WD","kind":"PHEV","year":2025},"rules":{"brakeFluid":[0,36]}},
 {"row":{"market":"CA","make":"Ford","model":"EcoSport","engine":"1.0 L · 3 cyl","gear":"AS6","drive":"","kind":"","year":2019},"rules":{"cabin":[32000,0],"air":[48000,0],"oil":[16000,12],"plug":[160000,0]}},
 {"row":{"market":"US","make":"Ford","model":"EcoSport AWD","engine":"2.0 L · 4 cyl","gear":"Automatic (S6)","drive":"AWD","kind":"","year":2019},"rules":{"cabin":[20000,0],"air":[30000,0],"oil":[10000,12],"plug":[100000,0]}},
 {"row":{"market":"CA","make":"Ford","model":"Mustang Mach 1","engine":"5.0 L · 8 cyl","gear":"AS10","drive":"","kind":"","year":2021},"rules":{"cabin":[32000,0],"air":[48000,0]}},
 {"row":{"market":"US","make":"Ford","model":"Mustang Mach 1","engine":"5.0 L · 8 cyl","gear":"Automatic (S10)","drive":"RWD","kind":"","year":2021},"rules":{"cabin":[20000,0],"air":[30000,0]}},
 {"row":{"market":"CA","make":"Lincoln","model":"Aviator AWD","engine":"3.0 L · 6 cyl","gear":"AS10","drive":"AWD","kind":"","year":2026},"rules":{"cabin":[32000,0],"air":[48000,0],"brakeFluid":[0,36],"oil":[16000,12],"cool":[322000,120,160000,60],"at":[240000,0]}},
 {"row":{"market":"US","make":"Lincoln","model":"Aviator AWD","engine":"3.0 L · 6 cyl · Turbo","gear":"Automatic (S10)","drive":"4WD","kind":"","year":2026},"rules":{"cabin":[20000,0],"air":[30000,0],"brakeFluid":[0,36],"oil":[10000,12],"cool":[200000,120,100000,60],"at":[150000,0]}},
 {"row":{"market":"CA","make":"Lincoln","model":"Aviator AWD","engine":"3.0 L · 6 cyl","gear":"AS10","drive":"AWD","kind":"","year":2027},"rules":{"cabin":[32000,0],"air":[48000,0],"brakeFluid":[0,36],"oil":[16000,12],"cool":[322000,120,160000,60],"at":[240000,0]}},
 {"row":{"market":"US","make":"Lincoln","model":"Aviator AWD","engine":"3.0 L · 6 cyl · Turbo","gear":"Automatic (S10)","drive":"4WD","kind":"","year":2027},"rules":{"cabin":[20000,0],"air":[30000,0],"brakeFluid":[0,36],"oil":[10000,12],"cool":[200000,120,100000,60],"at":[150000,0]}},
 {"row":{"market":"CA","make":"Lincoln","model":"Grand Marquis","engine":"4.6 L · 8 cyl","gear":"A4","drive":"","kind":"","year":2011},"rules":{"plug":[168000,0]}},
 {"row":{"market":"US","make":"Mercury","model":"Grand Marquis FFV","engine":"4.6 L · 8 cyl","gear":"Automatic 4-spd","drive":"RWD","kind":"","year":2011},"rules":{"plug":[105000,0]}},
 {"row":{"market":"US","make":"Lincoln","model":"MKZ Hybrid FWD","engine":"2.5 L · 4 cyl · HEV","gear":"Automatic (variable gear ratios)","drive":"FWD","kind":"HEV","year":2011},"rules":{"cabin":[20000,0],"cool":[100000,72,50000,36]}},
 {"row":{"market":"CA","make":"Lincoln","model":"MKZ Hybrid","engine":"2.5 L · 4 cyl · HEV","gear":"AV","drive":"","kind":"HEV","year":2012},"rules":{"cool":[160000,72,80000,36]}},
 {"row":{"market":"US","make":"Lincoln","model":"MKZ Hybrid FWD","engine":"2.5 L · 4 cyl · HEV","gear":"Automatic (variable gear ratios)","drive":"FWD","kind":"HEV","year":2012},"rules":{"cool":[100000,72,50000,36]}},
 {"row":{"market":"CA","make":"Ford","model":"Focus Electric","engine":"BEV · 107 kW","gear":"A1","drive":"","kind":"BEV","year":2018},"rules":{"cabin":[32000,0],"visit":[16000,12]}},
 {"row":{"market":"US","make":"Ford","model":"Focus Electric","engine":"BEV · 107 kW AC PMSM","gear":"Automatic (A1)","drive":"FWD","kind":"BEV","year":2018},"rules":{"cabin":[20000,0],"visit":[10000,12]}},
 {"row":{"market":"CA","make":"Ford","model":"T-150 Wagon","engine":"3.5 L · 6 cyl","gear":"AS6","drive":"","kind":"","year":2017},"rules":{"oil":[16000,12],"plug":[160000,0],"cool":[160000,72,80000,36],"at":[240000,0]}},
 {"row":{"market":"CA","make":"Lincoln","model":"MKT Livery","engine":"2.0 L · 4 cyl","gear":"AS6","drive":"","kind":"","year":2016},"rules":{"plug":[96000,0],"at":[48000,0],"oil":[16000,12]}},
 {"row":{"market":"CA","make":"Ford","model":"Shelby GT500 Mustang","engine":"5.2 L · 8 cyl","gear":"AM7","drive":"","kind":"","year":2020},"rules":{"cabin":[32000,0],"air":[48000,0],"plug":[160000,0]}},
 {"row":{"market":"US","make":"Ford","model":"Shelby GT500 Mustang","engine":"5.2 L · 8 cyl · Supercharged","gear":"Automatic (AM7)","drive":"RWD","kind":"","year":2020},"rules":{"cabin":[20000,0],"air":[30000,0],"plug":[100000,0]}},
 {"row":{"market":"CA","make":"Ford","model":"Mustang GTD","engine":"5.2 L · 8 cyl","gear":"AM8","drive":"","kind":"","year":2025},"rules":{"air":[48000,0],"plug":[160000,0],"cool":[322000,120,160000,60]}},
 {"row":{"market":"US","make":"Ford","model":"Mustang GTD","engine":"5.2 L · 8 cyl · Supercharged","gear":"Automatic (AM-S8)","drive":"RWD","kind":"","year":2025},"rules":{"air":[30000,0],"plug":[100000,0],"cool":[200000,120,100000,60]}},
 {"row":{"market":"US","make":"Ford","model":"Focus Station Wagon","engine":"2.0 L · 4 cyl","gear":"Automatic 4-spd","drive":"FWD","kind":"","year":2007},"rules":{"oil":[5000,6],"oilSevere":[3000,3]}},
 {"row":{"market":"US","make":"Lincoln","model":"Aviator 2WD","engine":"4.6 L · 8 cyl","gear":"Automatic 5-spd","drive":"RWD","kind":"","year":2005},"rules":{"oil":[5000,6],"oilSevere":[3000,3]}},
 {"row":{"market":"US","make":"Lincoln","model":"MKX AWD","engine":"3.5 L · 6 cyl","gear":"Automatic 6-spd","drive":"AWD","kind":"","year":2007},"rules":{"oil":[7500,6],"oilSevere":[5000,6]}},
 {"row":{"market":"US","make":"Mercury","model":"Mariner Hybrid 4WD","engine":"2.5 L · 4 cyl · HEV","gear":"Automatic (variable gear ratios)","drive":"AWD","kind":"HEV","year":2009},"rules":{"oil":[10000,12]}},
 {"row":{"market":"US","make":"Mercury","model":"Mariner Hybrid FWD","engine":"2.5 L · 4 cyl · HEV","gear":"Automatic (variable gear ratios)","drive":"FWD","kind":"HEV","year":2010},"rules":{"oil":[10000,12]}},
 {"row":{"market":"CA","make":"Ford","model":"Transit Connect Taxi","engine":"1.6 L · 4 cyl","gear":"AS6","drive":"","kind":"","year":2014},"rules":{"plug":[96000,0],"at":[48000,0],"oil":[16000,12]}},
 {"row":{"market":"CA","make":"Ford","model":"Transit Connect Wagon Taxi","engine":"2.5 L · 4 cyl","gear":"AS6","drive":"","kind":"","year":2015},"rules":{"plug":[96000,0],"at":[48000,0],"oil":[16000,12]}},
 {"row":{"market":"CA","make":"Lincoln","model":"MKT Livery AWD","engine":"3.7 L · 6 cyl","gear":"A6","drive":"AWD","kind":"","year":2019},"rules":{"plug":[96000,0],"at":[48000,0],"oil":[16000,12]}},
 {"row":{"market":"US","make":"Mercury","model":"Mariner Hybrid 4WD","engine":"2.3 L · 4 cyl · HEV","gear":"Automatic (variable gear ratios)","drive":"AWD","kind":"HEV","year":2006},"rules":{"oil":[10000,12]}},
 {"row":{"market":"US","make":"Mercury","model":"Mariner Hybrid 4WD","engine":"2.3 L · 4 cyl · HEV","gear":"Automatic (variable gear ratios)","drive":"AWD","kind":"HEV","year":2007},"rules":{"oil":[10000,12]}},
 {"row":{"market":"US","make":"Ford","model":"Crown Victoria FFV","engine":"4.6 L · 8 cyl","gear":"Automatic 4-spd","drive":"RWD","kind":"","year":2011},"rules":{"plug":[105000,0]}},
 {"row":{"market":"CA","make":"Maserati","model":"Granturismo Convertible","engine":"4.7 L · 8 cyl","gear":"AS6","drive":"","kind":"","year":2018},"rules":{"visit":[20000,24]}},
 {"row":{"market":"CA","make":"FIAT","model":"500 Abarth","engine":"1.4 L · 4 cyl","gear":"M5","drive":"","kind":"","year":2012},"rules":{"oilLimit":[13000,6]}},
 {"row":{"market":"CA","make":"FIAT","model":"500X AWD","engine":"1.3 L · 4 cyl","gear":"A9","drive":"AWD","kind":"","year":2019},"rules":{"oilLimit":[16000,12]}},
 {"row":{"market":"CA","make":"Alfa Romeo","model":"4C Coupe","engine":"1.8 L · 4 cyl","gear":"AM6","drive":"","kind":"","year":2018},"rules":{"oilLimit":[0,12],"brakeFluid":[0,24]}},
 {"row":{"market":"CA","make":"Maserati","model":"Quattroporte S","engine":"3.0 L · 6 cyl","gear":"AS8","drive":"AWD","kind":"","year":2016},"rules":{"visit":[20000,12]}},
 {"row":{"market":"CA","make":"Alfa Romeo","model":"Stelvio AWD Quadrifoglio","engine":"2.9 L · 6 cyl","gear":"A8","drive":"AWD","kind":"","year":2024},"rules":{"oilLimit":[16000,12],"brakeFluid":[0,24]}},
 {"row":{"market":"CA","make":"Alfa Romeo","model":"Tonale AWD","engine":"2.0 L · 4 cyl","gear":"A9","drive":"AWD","kind":"","year":2025},"rules":{"oilLimit":[16000,12]}},
 {"row":{"market":"CA","make":"FIAT","model":"500e","engine":"BEV · 87 kW","gear":"A1","drive":"","kind":"BEV","year":2026},"rules":{"brakeFluid":[0,24]}},
 {"row":{"market":"CA","make":"Maserati","model":"Granturismo Trofeo","engine":"3.0 L · 6 cyl","gear":"A8","drive":"","kind":"","year":2024},"rules":{"plug":[60000,0],"brakeFluid":[0,24]}},
 {"row":{"market":"US","make":"Maserati","model":"Quattroporte","engine":"4.7 L · 8 cyl","gear":"Automatic 6-spd","drive":"RWD","kind":"","year":2011},"rules":{"visit":[12500,24]}},
 {"row":{"market":"US","make":"FIAT","model":"500 Abarth","engine":"1.4 L · 4 cyl · Turbo","gear":"Manual 5-spd","drive":"FWD","kind":"","year":2012},"rules":{"oilLimit":[8000,6]}},
 {"row":{"market":"US","make":"FIAT","model":"500 Abarth","engine":"1.4 L · 4 cyl · Turbo","gear":"Automatic 6-spd","drive":"FWD","kind":"","year":2019},"rules":{"oilLimit":[10000,12]}},
 {"row":{"market":"US","make":"FIAT","model":"500e","engine":"BEV · 82 kW AC Induction","gear":"Automatic (A1)","drive":"FWD","kind":"BEV","year":2019},"rules":{"cabin":[20000,24]}},
 {"row":{"market":"US","make":"Maserati","model":"Ghibli V6 SQ4 AWD","engine":"3.0 L · 6 cyl · Turbo","gear":"Automatic 8-spd","drive":"AWD","kind":"","year":2017},"rules":{"visit":[12500,12]}},
 {"row":{"market":"US","make":"Alfa Romeo","model":"4C","engine":"1.8 L · 4 cyl · Turbo","gear":"Automatic (AM6)","drive":"RWD","kind":"","year":2020},"rules":{"oilLimit":[0,12],"brakeFluid":[0,24]}},
 {"row":{"market":"US","make":"Alfa Romeo","model":"Stelvio AWD","engine":"2.0 L · 4 cyl · Turbo","gear":"Automatic 8-spd","drive":"AWD","kind":"","year":2023},"rules":{"oilLimit":[10000,12],"brakeFluid":[0,24]}},
 {"row":{"market":"US","make":"Alfa Romeo","model":"Tonale AWD","engine":"2.0 L · 4 cyl · Turbo","gear":"Automatic 9-spd","drive":"AWD","kind":"","year":2025},"rules":{"oilLimit":[10000,12]}},
 {"row":{"market":"US","make":"FIAT","model":"500e All Season","engine":"BEV · 87 kW DCPM","gear":"Automatic (A1)","drive":"FWD","kind":"BEV","year":2026},"rules":{"brakeFluid":[0,24]}},
 {"row":{"market":"US","make":"Maserati","model":"GranTurismo Trofeo","engine":"3.0 L · 6 cyl · Turbo","gear":"Automatic 8-spd","drive":"AWD","kind":"","year":2024},"rules":{"plug":[37282,0],"brakeFluid":[0,24]}},

 {"row":{"market":"CA","make":"Dodge","model":"Challenger","engine":"5.7 L · 8 cyl","gear":"M6","drive":"","kind":"","year":2021},"rules":{"oil":[16000,12]}},
 {"row":{"market":"CA","make":"Dodge","model":"Durango AWD","engine":"3.6 L · 6 cyl","gear":"A8","drive":"AWD","kind":"","year":2027},"rules":{"oil":[12000,12]}},
 {"row":{"market":"CA","make":"Dodge","model":"Durango AWD SRT","engine":"6.4 L · 8 cyl","gear":"A8","drive":"AWD","kind":"","year":2022},"rules":{"oil":[10000,6]}},
 {"row":{"market":"CA","make":"Dodge","model":"Durango AWD SRT","engine":"6.4 L · 8 cyl","gear":"A8","drive":"AWD","kind":"","year":2027},"rules":{"oil":[10000,6]}},
 {"row":{"market":"CA","make":"Chrysler","model":"Grand Caravan","engine":"3.6 L · 6 cyl","gear":"A9","drive":"","kind":"","year":2023},"rules":{"oil":[16000,12]}},
 {"row":{"market":"CA","make":"Jeep","model":"Gladiator 4X4","engine":"3.6 L · 6 cyl","gear":"A8","drive":"4WD","kind":"","year":2027},"rules":{"oil":[16000,12]}},
 {"row":{"market":"CA","make":"Dodge","model":"Charger Daytona R/T AWD 245/55ZR18","engine":"BEV · 370 kW","gear":"A1","drive":"AWD","kind":"BEV","year":2027},"rules":{"rotate":[16000,0],"brakeFluid":[0,24]}},
 {"row":{"market":"CA","make":"Dodge","model":"Charger Scat Pack","engine":"3.0 L · 6 cyl","gear":"A8","drive":"","kind":"","year":2027},"rules":{"oil":[16000,12],"brakeFluid":[0,24]}},
 {"row":{"market":"CA","make":"Chevrolet","model":"Express 3500 Passenger","engine":"6.0 L · 8 cyl","gear":"A6","drive":"","kind":"","year":2015},"rules":{"oil":[0,12]}},
 {"row":{"market":"US","make":"Hummer","model":"H3 4WD","engine":"3.7 L · 5 cyl","gear":"Automatic 4-spd","drive":"AWD","kind":"","year":2009},"rules":{"oil":[0,12]}},
 {"row":{"market":"US","make":"Pontiac","model":"Vibe","engine":"1.8 L · 4 cyl","gear":"Automatic 4-spd","drive":"FWD","kind":"","year":2010},"rules":{"oil":[5000,3],"rotate":[5000,0]}},
 {"row":{"market":"CA","make":"Pontiac","model":"Vibe","engine":"1.8 L · 4 cyl","gear":"A4","drive":"","kind":"","year":2006},"rules":{"oil":[8000,3]}},
 {"row":{"market":"CA","make":"GMC","model":"Savana 2500 Passenger","engine":"4.8 L · 8 cyl","gear":"A6","drive":"","kind":"","year":2014},"rules":{"oil":[0,12]}},
 {"row":{"market":"CA","make":"Saturn","model":"Aura Hybrid","engine":"2.4 L · 4 cyl · HEV","gear":"A4","drive":"","kind":"HEV","year":2008},"rules":{"oil":[0,12]}},
 {"row":{"market":"CA","make":"Pontiac","model":"Wave","engine":"1.6 L · 4 cyl","gear":"A4","drive":"","kind":"","year":2008},"rules":{"oil":[5000,3],"timingBelt":[100000,0]}},
 {"row":{"market":"US","make":"Pontiac","model":"GTO","engine":"6.0 L · 8 cyl","gear":"Automatic 4-spd","drive":"RWD","kind":"","year":2006},"rules":{"oil":[0,12]}},
 {"row":{"market":"CA","make":"Jeep","model":"Liberty 4X4","engine":"3.7 L · 6 cyl","gear":"A4","drive":"4WD","kind":"","year":2011},"rules":{"oil":[13000,6]}},
 {"row":{"market":"CA","make":"Dodge","model":"Caliber","engine":"2.0 L · 4 cyl","gear":"AV","drive":"","kind":"","year":2012},"rules":{"oil":[13000,6]}},
 {"row":{"market":"CA","make":"Jeep","model":"Compass","engine":"2.0 L · 4 cyl","gear":"AV","drive":"","kind":"","year":2011},"rules":{"oil":[13000,6]}},
 {"row":{"market":"CA","make":"Dodge","model":"Journey","engine":"2.4 L · 4 cyl","gear":"A4","drive":"","kind":"","year":2011},"rules":{"oil":[13000,6]}},
 {"row":{"market":"CA","make":"Chrysler","model":"300 FFV","engine":"3.6 L · 6 cyl","gear":"A5","drive":"","kind":"","year":2011},"rules":{"oil":[13000,6]}},
 {"row":{"market":"CA","make":"Chrysler","model":"300 FFV","engine":"3.6 L · 6 cyl","gear":"A5","drive":"","kind":"","year":2012},"rules":{"oil":[13000,6]}},
 {"row":{"market":"CA","make":"Dodge","model":"Challenger","engine":"3.6 L · 6 cyl","gear":"A5","drive":"","kind":"","year":2011},"rules":{"oil":[13000,6]}},
 {"row":{"market":"CA","make":"Dodge","model":"Challenger SRT8 392","engine":"6.4 L · 8 cyl","gear":"M6","drive":"","kind":"","year":2011},"rules":{"oil":[10000,6]}},
 {"row":{"market":"CA","make":"Dodge","model":"Challenger SRT8 392","engine":"6.4 L · 8 cyl","gear":"M6","drive":"","kind":"","year":2012},"rules":{"oil":[10000,6]}},
 {"row":{"market":"CA","make":"Dodge","model":"Durango AWD (FuelSaver MDS)","engine":"5.7 L · 8 cyl","gear":"A5","drive":"AWD","kind":"","year":2011},"rules":{"oil":[13000,6]}},
 {"row":{"market":"CA","make":"Chrysler","model":"200","engine":"2.4 L · 4 cyl","gear":"A4","drive":"","kind":"","year":2012},"rules":{"oil":[13000,6]}},
 {"row":{"market":"CA","make":"Chrysler","model":"200 Convertible","engine":"2.4 L · 4 cyl","gear":"A4","drive":"","kind":"","year":2012},"rules":{"oil":[13000,6]}},
 {"row":{"market":"CA","make":"Chrysler","model":"Town & Country FFV","engine":"3.6 L · 6 cyl","gear":"AS6","drive":"","kind":"","year":2012},"rules":{"oil":[13000,12]}},
 {"row":{"market":"CA","make":"Dodge","model":"Charger","engine":"3.6 L · 6 cyl","gear":"A8","drive":"","kind":"","year":2012},"rules":{"oil":[13000,6]}},
 {"row":{"market":"CA","make":"Dodge","model":"Charger","engine":"3.6 L · 6 cyl","gear":"A8","drive":"","kind":"","year":2016},"rules":{"oil":[16000,12]}},
 {"row":{"market":"CA","make":"Dodge","model":"Charger","engine":"3.6 L · 6 cyl","gear":"A8","drive":"","kind":"","year":2021},"rules":{"oil":[16000,12]}},
 {"row":{"market":"CA","make":"Dodge","model":"Charger","engine":"3.6 L · 6 cyl","gear":"A8","drive":"","kind":"","year":2022},"rules":{"oil":[16000,12]}},
 {"row":{"market":"CA","make":"Dodge","model":"Charger SRT8 (FuelSaver MDS)","engine":"6.4 L · 8 cyl","gear":"AS5","drive":"","kind":"","year":2012},"rules":{"oil":[10000,6]}},
 {"row":{"market":"CA","make":"Dodge","model":"Grand Caravan FFV","engine":"3.6 L · 6 cyl","gear":"AS6","drive":"","kind":"","year":2012},"rules":{"oil":[13000,6]}},
 {"row":{"market":"CA","make":"Jeep","model":"Grand Cherokee 4X4 SRT8 (FuelSaver MDS)","engine":"6.4 L · 8 cyl","gear":"A5","drive":"4WD","kind":"","year":2012},"rules":{"oil":[10000,6]}},
 {"row":{"market":"CA","make":"Jeep","model":"Wrangler 4X4","engine":"3.6 L · 6 cyl","gear":"A5","drive":"4WD","kind":"","year":2012},"rules":{"oil":[13000,6]}},
 {"row":{"market":"CA","make":"Jeep","model":"Wrangler 4X4","engine":"3.6 L · 6 cyl","gear":"A5","drive":"4WD","kind":"","year":2017},"rules":{"oil":[16000,12]}},
 {"row":{"market":"CA","make":"Jeep","model":"Wrangler 4X4","engine":"3.6 L · 6 cyl","gear":"M6","drive":"4WD","kind":"","year":2020},"rules":{"oil":[16000,12]}},
 {"row":{"market":"CA","make":"Ram","model":"1500","engine":"3.7 L · 6 cyl","gear":"A4","drive":"","kind":"","year":2012},"rules":{"oil":[13000,6]}},
 {"row":{"market":"CA","make":"Ram","model":"Cargo Van FFV","engine":"3.6 L · 6 cyl","gear":"AS6","drive":"","kind":"","year":2012},"rules":{"oil":[13000,6]}},
 {"row":{"market":"CA","make":"Chrysler","model":"300 SRT (FuelSaver MDS)","engine":"6.4 L · 8 cyl","gear":"A5","drive":"","kind":"","year":2013},"rules":{"oil":[10000,6]}},
 {"row":{"market":"CA","make":"Ram","model":"Cargo Van FFV","engine":"3.6 L · 6 cyl","gear":"A6","drive":"","kind":"","year":2013},"rules":{"oil":[16000,12]}},
 {"row":{"market":"CA","make":"Ram","model":"Cargo Van FFV","engine":"3.6 L · 6 cyl","gear":"A6","drive":"","kind":"","year":2014},"rules":{"oil":[16000,12]}},
 {"row":{"market":"CA","make":"Ram","model":"Cargo Van FFV","engine":"3.6 L · 6 cyl","gear":"A6","drive":"","kind":"","year":2015},"rules":{"oil":[16000,12]}},
 {"row":{"market":"CA","make":"Chrysler","model":"300 SRT (MDS)","engine":"6.4 L · 8 cyl","gear":"A5","drive":"","kind":"","year":2014},"rules":{"oil":[10000,6]}},
 {"row":{"market":"CA","make":"Chrysler","model":"Town & Country FFV","engine":"3.6 L · 6 cyl","gear":"A6","drive":"","kind":"","year":2014},"rules":{"oil":[16000,12]}},
 {"row":{"market":"CA","make":"Dodge","model":"Challenger SRT","engine":"6.4 L · 8 cyl","gear":"M6","drive":"","kind":"","year":2014},"rules":{"oil":[10000,6]}},
 {"row":{"market":"CA","make":"Ram","model":"1500 (MDS)","engine":"5.7 L · 8 cyl","gear":"A6","drive":"","kind":"","year":2014},"rules":{"oil":[16000,12]}},
 {"row":{"market":"CA","make":"Ram","model":"1500 (MDS)","engine":"5.7 L · 8 cyl","gear":"A6","drive":"","kind":"","year":2016},"rules":{"oil":[16000,12]}},
 {"row":{"market":"CA","make":"Ram","model":"1500 4X4 FFV","engine":"3.6 L · 6 cyl","gear":"A8","drive":"4WD","kind":"","year":2018},"rules":{"oil":[16000,12]}},
 {"row":{"market":"CA","make":"Dodge","model":"Charger SRT 392 Hemi","engine":"6.4 L · 8 cyl","gear":"A8","drive":"","kind":"","year":2015},"rules":{"oil":[10000,6]}},
 {"row":{"market":"CA","make":"Dodge","model":"Dart","engine":"2.0 L · 4 cyl","gear":"M6","drive":"","kind":"","year":2015},"rules":{"oil":[16000,12]}},
 {"row":{"market":"CA","make":"Dodge","model":"Dart","engine":"2.0 L · 4 cyl","gear":"M6","drive":"","kind":"","year":2016},"rules":{"oil":[16000,12]}},
 {"row":{"market":"CA","make":"Dodge","model":"Viper SRT Coupe","engine":"8.4 L · 10 cyl","gear":"M6","drive":"","kind":"","year":2015},"rules":{"oil":[10000,6]}},
 {"row":{"market":"CA","make":"Dodge","model":"Viper SRT","engine":"8.4 L · 10 cyl","gear":"M6","drive":"","kind":"","year":2016},"rules":{"oil":[10000,6]}},
 {"row":{"market":"CA","make":"Jeep","model":"Cherokee","engine":"2.4 L · 4 cyl","gear":"A9","drive":"","kind":"","year":2016},"rules":{"oil":[16000,12]}},
 {"row":{"market":"CA","make":"Jeep","model":"Cherokee","engine":"2.4 L · 4 cyl","gear":"A9","drive":"","kind":"","year":2021},"rules":{"oil":[16000,12]}},
 {"row":{"market":"CA","make":"Jeep","model":"Renegade","engine":"1.4 L · 4 cyl","gear":"M6","drive":"","kind":"","year":2016},"rules":{"oil":[16000,12]}},
 {"row":{"market":"CA","make":"Jeep","model":"Renegade","engine":"1.4 L · 4 cyl","gear":"M6","drive":"","kind":"","year":2017},"rules":{"oil":[16000,12]}},
 {"row":{"market":"CA","make":"Jeep","model":"Renegade","engine":"1.4 L · 4 cyl","gear":"M6","drive":"","kind":"","year":2018},"rules":{"oil":[16000,12]}},
 {"row":{"market":"CA","make":"Jeep","model":"Renegade 4X4","engine":"2.4 L · 4 cyl","gear":"A9","drive":"4WD","kind":"","year":2021},"rules":{"oil":[16000,12]}},
 {"row":{"market":"CA","make":"Chrysler","model":"Pacifica","engine":"3.6 L · 6 cyl","gear":"A9","drive":"","kind":"","year":2017},"rules":{"oil":[16000,12]}},
 {"row":{"market":"CA","make":"Chrysler","model":"Pacifica","engine":"3.6 L · 6 cyl","gear":"A9","drive":"","kind":"","year":2018},"rules":{"oil":[16000,12]}},
 {"row":{"market":"CA","make":"Chrysler","model":"Pacifica","engine":"3.6 L · 6 cyl","gear":"A9","drive":"","kind":"","year":2021},"rules":{"oil":[16000,12]}},
 {"row":{"market":"CA","make":"Chrysler","model":"Pacifica","engine":"3.6 L · 6 cyl","gear":"A9","drive":"","kind":"","year":2023},"rules":{"oil":[16000,12]}},
 {"row":{"market":"CA","make":"Dodge","model":"Viper","engine":"8.4 L · 10 cyl","gear":"M6","drive":"","kind":"","year":2017},"rules":{"oil":[10000,6]}},
 {"row":{"market":"CA","make":"Jeep","model":"New Compass","engine":"2.4 L · 4 cyl","gear":"A6","drive":"","kind":"","year":2017},"rules":{"oil":[16000,12]}},
 {"row":{"market":"CA","make":"Ram","model":"1500 4X4 EcoDiesel","engine":"3.0 L · 6 cyl · Diesel","gear":"A8","drive":"4WD","kind":"Diesel","year":2017},"rules":{"oil":[16000,12]}},
 {"row":{"market":"CA","make":"Ram","model":"1500 4X4 EcoDiesel","engine":"3.0 L · 6 cyl · Diesel","gear":"A8","drive":"4WD","kind":"Diesel","year":2018},"rules":{"oil":[16000,12]}},
 {"row":{"market":"CA","make":"Ram","model":"1500 4X4 EcoDiesel","engine":"3.0 L · 6 cyl · Diesel","gear":"A8","drive":"4WD","kind":"Diesel","year":2020},"rules":{"oil":[16000,12]}},
 {"row":{"market":"CA","make":"Ram","model":"1500 4X4 EcoDiesel","engine":"3.0 L · 6 cyl · Diesel","gear":"A8","drive":"4WD","kind":"Diesel","year":2021},"rules":{"oil":[16000,12]}},
 {"row":{"market":"CA","make":"Ram","model":"1500 4X4 EcoDiesel","engine":"3.0 L · 6 cyl · Diesel","gear":"A8","drive":"4WD","kind":"Diesel","year":2022},"rules":{"oil":[16000,12]}},
 {"row":{"market":"CA","make":"Ram","model":"1500 4X4 EcoDiesel","engine":"3.0 L · 6 cyl · Diesel","gear":"A8","drive":"4WD","kind":"Diesel","year":2023},"rules":{"oil":[16000,12]}},
 {"row":{"market":"CA","make":"Dodge","model":"Durango AWD","engine":"3.6 L · 6 cyl","gear":"A8","drive":"AWD","kind":"","year":2018},"rules":{"oil":[16000,12]}},
 {"row":{"market":"CA","make":"Dodge","model":"Durango AWD SRT","engine":"6.4 L · 8 cyl","gear":"A8","drive":"AWD","kind":"","year":2018},"rules":{"oil":[10000,6]}},
 {"row":{"market":"CA","make":"Dodge","model":"Durango AWD SRT","engine":"6.4 L · 8 cyl","gear":"A8","drive":"AWD","kind":"","year":2021},"rules":{"oil":[10000,6]}},
 {"row":{"market":"CA","make":"Dodge","model":"Durango AWD SRT","engine":"6.4 L · 8 cyl","gear":"A8","drive":"AWD","kind":"","year":2023},"rules":{"oil":[10000,6]}},
 {"row":{"market":"CA","make":"Dodge","model":"Grand Caravan FFV","engine":"3.6 L · 6 cyl","gear":"A6","drive":"","kind":"","year":2018},"rules":{"oil":[16000,12]}},
 {"row":{"market":"CA","make":"Jeep","model":"Grand Cherokee 4X4","engine":"3.0 L · 6 cyl · Diesel","gear":"A8","drive":"4WD","kind":"Diesel","year":2018},"rules":{"oil":[16000,12]}},
 {"row":{"market":"CA","make":"Jeep","model":"New Wrangler 4X4","engine":"2.0 L · 4 cyl","gear":"A8","drive":"4WD","kind":"","year":2018},"rules":{"oil":[16000,12]}},
 {"row":{"market":"CA","make":"Ram","model":"1500","engine":"5.7 L · 8 cyl","gear":"A8","drive":"","kind":"","year":2027},"rules":{"oil":[12000,12]}},
 {"row":{"market":"CA","make":"Ram","model":"ProMaster City","engine":"2.4 L · 4 cyl","gear":"A9","drive":"","kind":"","year":2018},"rules":{"oil":[16000,12]}},
 {"row":{"market":"CA","make":"Ram","model":"ProMaster City","engine":"2.4 L · 4 cyl","gear":"A9","drive":"","kind":"","year":2020},"rules":{"oil":[16000,12]}},
 {"row":{"market":"CA","make":"Ram","model":"ProMaster City","engine":"2.4 L · 4 cyl","gear":"A9","drive":"","kind":"","year":2021},"rules":{"oil":[16000,12]}},
 {"row":{"market":"CA","make":"Jeep","model":"Wrangler JL 4X4","engine":"2.0 L · 4 cyl","gear":"A8","drive":"4WD","kind":"","year":2019},"rules":{"oil":[16000,12]}},
 {"row":{"market":"CA","make":"Jeep","model":"Wrangler JL 4X4","engine":"2.0 L · 4 cyl","gear":"A8","drive":"4WD","kind":"","year":2027},"rules":{"oil":[16000,12]}},
 {"row":{"market":"CA","make":"Jeep","model":"Wrangler JL 4X4","engine":"3.6 L · 6 cyl","gear":"M6","drive":"4WD","kind":"","year":2027},"rules":{"oil":[12000,12]}},
 {"row":{"market":"CA","make":"Ram","model":"1500 Classic","engine":"5.7 L · 8 cyl","gear":"A6","drive":"","kind":"","year":2019},"rules":{"oil":[16000,12]}},
 {"row":{"market":"CA","make":"Ram","model":"1500 Classic 4X4 EcoDiesel","engine":"3.0 L · 6 cyl · Diesel","gear":"A8","drive":"4WD","kind":"Diesel","year":2019},"rules":{"oil":[16000,12]}},
 {"row":{"market":"CA","make":"Chrysler","model":"Voyager (Stop-Start)","engine":"3.6 L · 6 cyl","gear":"A9","drive":"","kind":"","year":2020},"rules":{"oil":[16000,12]}},
 {"row":{"market":"CA","make":"Jeep","model":"Wrangler Unlimited 4X4 EcoDiesel","engine":"3.0 L · 6 cyl · Diesel","gear":"A8","drive":"4WD","kind":"Diesel","year":2020},"rules":{"oil":[16000,12]}},
 {"row":{"market":"CA","make":"Chrysler","model":"Grand Caravan","engine":"3.6 L · 6 cyl","gear":"A9","drive":"","kind":"","year":2024},"rules":{"oil":[16000,12]}},
 {"row":{"market":"CA","make":"Chrysler","model":"Grand Caravan","engine":"3.6 L · 6 cyl","gear":"A9","drive":"","kind":"","year":2026},"rules":{"oil":[16000,12]}},
 {"row":{"market":"CA","make":"Jeep","model":"Gladiator 4X4 EcoDiesel","engine":"3.0 L · 6 cyl · Diesel","gear":"A8","drive":"4WD","kind":"Diesel","year":2021},"rules":{"oil":[16000,12]}},
 {"row":{"market":"CA","make":"Jeep","model":"Gladiator 4X4 EcoDiesel","engine":"3.0 L · 6 cyl · Diesel","gear":"A8","drive":"4WD","kind":"Diesel","year":2022},"rules":{"oil":[16000,12]}},
 {"row":{"market":"CA","make":"Jeep","model":"Gladiator 4X4 EcoDiesel","engine":"3.0 L · 6 cyl · Diesel","gear":"A8","drive":"4WD","kind":"Diesel","year":2023},"rules":{"oil":[16000,12]}},
 {"row":{"market":"CA","make":"Jeep","model":"Grand Cherokee 4X4","engine":"3.6 L · 6 cyl","gear":"A8","drive":"4WD","kind":"","year":2021},"rules":{"oil":[16000,12]}},
 {"row":{"market":"CA","make":"Jeep","model":"Grand Cherokee 4X4","engine":"3.6 L · 6 cyl","gear":"A8","drive":"4WD","kind":"","year":2022},"rules":{"oil":[16000,12]}},
 {"row":{"market":"CA","make":"Jeep","model":"Renegade","engine":"1.3 L · 4 cyl","gear":"A9","drive":"","kind":"","year":2022},"rules":{"oil":[16000,12]}},
 {"row":{"market":"CA","make":"Jeep","model":"Wrangler JL Unlimited 4X4 EcoDiesel","engine":"3.0 L · 6 cyl · Diesel","gear":"A8","drive":"4WD","kind":"Diesel","year":2021},"rules":{"oil":[16000,12]}},
 {"row":{"market":"CA","make":"Jeep","model":"Wrangler JL Unlimited 4X4 EcoDiesel","engine":"3.0 L · 6 cyl · Diesel","gear":"A8","drive":"4WD","kind":"Diesel","year":2022},"rules":{"oil":[16000,12]}},
 {"row":{"market":"CA","make":"Jeep","model":"Wrangler JL Unlimited 4X4 EcoDiesel","engine":"3.0 L · 6 cyl · Diesel","gear":"A8","drive":"4WD","kind":"Diesel","year":2023},"rules":{"oil":[16000,12]}},
 {"row":{"market":"CA","make":"Ram","model":"1500 4X4 TRX","engine":"6.2 L · 8 cyl","gear":"A8","drive":"4WD","kind":"","year":2021},"rules":{"oil":[10000,6]}},
 {"row":{"market":"CA","make":"Ram","model":"1500 4X4 TRX","engine":"6.2 L · 8 cyl","gear":"A8","drive":"4WD","kind":"","year":2022},"rules":{"oil":[10000,6]}},
 {"row":{"market":"CA","make":"Ram","model":"1500 4X4 TRX","engine":"6.2 L · 8 cyl","gear":"A8","drive":"4WD","kind":"","year":2023},"rules":{"oil":[10000,6]}},
 {"row":{"market":"CA","make":"Dodge","model":"Challenger","engine":"6.4 L · 8 cyl","gear":"M6","drive":"","kind":"","year":2022},"rules":{"oil":[10000,6]}},
 {"row":{"market":"CA","make":"Dodge","model":"Challenger","engine":"6.4 L · 8 cyl","gear":"M6","drive":"","kind":"","year":2023},"rules":{"oil":[10000,6]}},
 {"row":{"market":"CA","make":"Jeep","model":"Gladiator 4X4","engine":"3.6 L · 6 cyl","gear":"A8","drive":"4WD","kind":"","year":2022},"rules":{"oil":[16000,12]}},
 {"row":{"market":"CA","make":"Jeep","model":"Grand Wagoneer 4X4","engine":"3.0 L · 6 cyl","gear":"A8","drive":"4WD","kind":"","year":2022},"rules":{"oil":[0,12]}},
 {"row":{"market":"CA","make":"Jeep","model":"Grand Wagoneer 4X4","engine":"3.0 L · 6 cyl","gear":"A8","drive":"4WD","kind":"","year":2026},"rules":{"oil":[16000,12]}},
 {"row":{"market":"CA","make":"Jeep","model":"Grand Wagoneer 4X4","engine":"3.0 L · 6 cyl","gear":"A8","drive":"4WD","kind":"","year":2027},"rules":{"oil":[16000,12]}},
 {"row":{"market":"CA","make":"Jeep","model":"Grand Wagoneer 4X4","engine":"6.4 L · 8 cyl","gear":"A8","drive":"4WD","kind":"","year":2022},"rules":{"oil":[16000,12]}},
 {"row":{"market":"CA","make":"Jeep","model":"Grand Wagoneer 4X4","engine":"6.4 L · 8 cyl","gear":"A8","drive":"4WD","kind":"","year":2023},"rules":{"oil":[10000,6]}},
 {"row":{"market":"CA","make":"Jeep","model":"Wagoneer 4X4","engine":"5.7 L · 8 cyl","gear":"A8","drive":"4WD","kind":"","year":2023},"rules":{"oil":[16000,12]}},
 {"row":{"market":"CA","make":"Jeep","model":"Wrangler JL Unlimited 4X4","engine":"6.4 L · 8 cyl","gear":"A8","drive":"4WD","kind":"","year":2022},"rules":{"oil":[10000,6]}},
 {"row":{"market":"CA","make":"Chrysler","model":"300C","engine":"6.4 L · 8 cyl","gear":"A8","drive":"","kind":"","year":2023},"rules":{"oil":[16000,12]}},
 {"row":{"market":"CA","make":"Dodge","model":"Challenger SRT Demon 170","engine":"6.2 L · 8 cyl","gear":"A8","drive":"","kind":"","year":2023},"rules":{"oil":[5000,6]}},
 {"row":{"market":"CA","make":"Dodge","model":"Charger (MDS)","engine":"6.4 L · 8 cyl","gear":"A8","drive":"","kind":"","year":2023},"rules":{"oil":[10000,6]}},
 {"row":{"market":"CA","make":"Dodge","model":"Hornet AWD","engine":"2.0 L · 4 cyl","gear":"A9","drive":"AWD","kind":"","year":2023},"rules":{"oil":[16000,12]}},
 {"row":{"market":"CA","make":"Jeep","model":"Wrangler JL Unlimited 4X4 392","engine":"6.4 L · 8 cyl","gear":"A8","drive":"4WD","kind":"","year":2023},"rules":{"oil":[10000,6]}},
 {"row":{"market":"CA","make":"Jeep","model":"Wrangler JL Unlimited 4X4 392","engine":"6.4 L · 8 cyl","gear":"A8","drive":"4WD","kind":"","year":2027},"rules":{"oil":[10000,6]}},
 {"row":{"market":"CA","make":"Dodge","model":"Charger Daytona R/T AWD 2Dr (18\" Nexen Tire)","engine":"BEV · 370 kW","gear":"A1","drive":"AWD","kind":"BEV","year":2024},"rules":{"rotate":[16000,0],"brakeFluid":[0,24]}},
 {"row":{"market":"CA","make":"Dodge","model":"Charger Daytona R/T AWD 2Dr (18\" Nexen Tire)","engine":"BEV · 370 kW","gear":"A1","drive":"AWD","kind":"BEV","year":2025},"rules":{"rotate":[16000,0]}},
 {"row":{"market":"CA","make":"Jeep","model":"Compass 4X4","engine":"2.0 L · 4 cyl","gear":"A8","drive":"4WD","kind":"","year":2024},"rules":{"oil":[16000,12]}},
 {"row":{"market":"CA","make":"Jeep","model":"Compass 4X4","engine":"2.0 L · 4 cyl","gear":"A8","drive":"4WD","kind":"","year":2027},"rules":{"oil":[16000,12]}},
 {"row":{"market":"CA","make":"Jeep","model":"Wagoneer S AWD (Falken Tire)","engine":"BEV · 500 kW","gear":"A1","drive":"AWD","kind":"BEV","year":2024},"rules":{"rotate":[16000,0],"brakeFluid":[0,24]}},
 {"row":{"market":"CA","make":"Jeep","model":"Wagoneer S AWD (Falken Tire)","engine":"BEV · 500 kW","gear":"A1","drive":"AWD","kind":"BEV","year":2025},"rules":{"rotate":[16000,0],"brakeFluid":[0,24]}},
 {"row":{"market":"CA","make":"Jeep","model":"Wagoneer S AWD (Falken Tire)","engine":"BEV · 500 kW","gear":"A1","drive":"AWD","kind":"BEV","year":2026},"rules":{"rotate":[16000,0],"brakeFluid":[0,24]}},
 {"row":{"market":"CA","make":"Ram","model":"1500","engine":"3.0 L · 6 cyl","gear":"A8","drive":"","kind":"","year":2025},"rules":{"oil":[16000,12]}},
 {"row":{"market":"CA","make":"Ram","model":"1500","engine":"3.0 L · 6 cyl","gear":"A8","drive":"","kind":"","year":2026},"rules":{"oil":[16000,12]}},
 {"row":{"market":"CA","make":"Ram","model":"1500","engine":"3.0 L · 6 cyl","gear":"A8","drive":"","kind":"","year":2027},"rules":{"oil":[16000,12]}},
 {"row":{"market":"CA","make":"Dodge","model":"Charger Daytona R/T AWD 245/55ZR18","engine":"BEV · 370 kW","gear":"A1","drive":"AWD","kind":"BEV","year":2026},"rules":{"rotate":[16000,0],"brakeFluid":[0,24]}},
 {"row":{"market":"CA","make":"Dodge","model":"Charger Scat Pack","engine":"3.0 L · 6 cyl","gear":"A8","drive":"","kind":"","year":2026},"rules":{"oil":[16000,12]}},
 {"row":{"market":"CA","make":"Jeep","model":"Cherokee Hybrid","engine":"1.6 L · 4 cyl · HEV","gear":"AV","drive":"","kind":"HEV","year":2026},"rules":{"rotate":[16000,0]}},
 {"row":{"market":"CA","make":"Jeep","model":"Cherokee Hybrid","engine":"1.6 L · 4 cyl · HEV","gear":"AV","drive":"","kind":"HEV","year":2027},"rules":{"oil":[16000,12]}},
 {"row":{"market":"CA","make":"Jeep","model":"Grand Cherokee 4X4","engine":"2.0 L · 4 cyl","gear":"A8","drive":"4WD","kind":"","year":2026},"rules":{"oil":[16000,12]}},
 {"row":{"market":"CA","make":"Jeep","model":"Grand Cherokee 4X4","engine":"2.0 L · 4 cyl","gear":"A8","drive":"4WD","kind":"","year":2027},"rules":{"oil":[16000,12]}},
 {"row":{"market":"CA","make":"Jeep","model":"Recon MOAB 4X4","engine":"BEV · 500 kW","gear":"A1","drive":"4WD","kind":"BEV","year":2026},"rules":{"rotate":[16000,0],"brakeFluid":[0,24]}},
 {"row":{"market":"US","make":"Jeep","model":"Grand Cherokee 2WD","engine":"3.0 L · 6 cyl · Turbo · Diesel","gear":"Automatic 8-spd","drive":"RWD","kind":"Diesel","year":2014},"rules":{"oil":[10000,12]}},
 {"row":{"market":"US","make":"Jeep","model":"Grand Cherokee 2WD","engine":"3.0 L · 6 cyl · Turbo · Diesel","gear":"Automatic 8-spd","drive":"RWD","kind":"Diesel","year":2015},"rules":{"oil":[10000,12]}},
 {"row":{"market":"US","make":"Jeep","model":"Grand Cherokee 2WD","engine":"3.0 L · 6 cyl · Turbo · Diesel","gear":"Automatic 8-spd","drive":"RWD","kind":"Diesel","year":2016},"rules":{"oil":[10000,12]}},
 {"row":{"market":"US","make":"Ram","model":"1500 2WD","engine":"3.0 L · 6 cyl · Turbo · Diesel","gear":"Automatic 8-spd","drive":"RWD","kind":"Diesel","year":2014},"rules":{"oil":[10000,12]}},
 {"row":{"market":"US","make":"Ram","model":"1500 2WD","engine":"3.0 L · 6 cyl · Turbo · Diesel","gear":"Automatic 8-spd","drive":"RWD","kind":"Diesel","year":2015},"rules":{"oil":[10000,12]}},
 {"row":{"market":"US","make":"Ram","model":"1500 2WD","engine":"3.0 L · 6 cyl · Turbo · Diesel","gear":"Automatic 8-spd","drive":"RWD","kind":"Diesel","year":2016},"rules":{"oil":[10000,12]}},
 {"row":{"market":"US","make":"Chrysler","model":"Pacifica Hybrid","engine":"3.6 L · 6 cyl · PHEV","gear":"Automatic (variable gear ratios)","drive":"FWD","kind":"PHEV","year":2017},"rules":{"oil":[10000,12]}},
 {"row":{"market":"US","make":"Chrysler","model":"Pacifica Hybrid","engine":"3.6 L · 6 cyl · PHEV","gear":"Automatic (variable gear ratios)","drive":"FWD","kind":"PHEV","year":2018},"rules":{"oil":[10000,12]}},
 {"row":{"market":"US","make":"Chrysler","model":"Pacifica Hybrid","engine":"3.6 L · 6 cyl · PHEV","gear":"Automatic (variable gear ratios)","drive":"FWD","kind":"PHEV","year":2019},"rules":{"oil":[10000,12]}},
 {"row":{"market":"US","make":"Chrysler","model":"Pacifica Hybrid","engine":"3.6 L · 6 cyl · PHEV","gear":"Automatic (variable gear ratios)","drive":"FWD","kind":"PHEV","year":2020},"rules":{"oil":[0,12]}},
 {"row":{"market":"US","make":"Chrysler","model":"Pacifica Hybrid","engine":"3.6 L · 6 cyl · PHEV","gear":"Automatic (variable gear ratios)","drive":"FWD","kind":"PHEV","year":2021},"rules":{"oil":[0,12]}},
 {"row":{"market":"US","make":"Chrysler","model":"Pacifica Hybrid","engine":"3.6 L · 6 cyl · PHEV","gear":"Automatic (variable gear ratios)","drive":"FWD","kind":"PHEV","year":2022},"rules":{"oil":[0,12]}},
 {"row":{"market":"US","make":"Chrysler","model":"Pacifica Hybrid","engine":"3.6 L · 6 cyl · PHEV","gear":"Automatic (variable gear ratios)","drive":"FWD","kind":"PHEV","year":2023},"rules":{"oil":[0,12]}},
 {"row":{"market":"US","make":"Chrysler","model":"Pacifica Hybrid","engine":"3.6 L · 6 cyl · PHEV","gear":"Automatic (variable gear ratios)","drive":"FWD","kind":"PHEV","year":2024},"rules":{"oil":[10000,12]}},
 {"row":{"market":"US","make":"Chrysler","model":"Pacifica Hybrid","engine":"3.6 L · 6 cyl · PHEV","gear":"Automatic (variable gear ratios)","drive":"FWD","kind":"PHEV","year":2025},"rules":{"oil":[10000,12]}},
 {"row":{"market":"US","make":"Chrysler","model":"Pacifica Hybrid","engine":"3.6 L · 6 cyl · PHEV","gear":"Automatic (variable gear ratios)","drive":"FWD","kind":"PHEV","year":2026},"rules":{"oil":[10000,12]}},
 {"row":{"market":"US","make":"Jeep","model":"Grand Cherokee 4WD","engine":"3.0 L · 6 cyl · Turbo · Diesel","gear":"Automatic 8-spd","drive":"AWD","kind":"Diesel","year":2019},"rules":{"oil":[10000,12]}},
 {"row":{"market":"US","make":"Jeep","model":"Wrangler 4WD","engine":"3.6 L · 6 cyl","gear":"Automatic 5-spd","drive":"4WD","kind":"","year":2018},"rules":{"oil":[10000,12]}},
 {"row":{"market":"US","make":"Chrysler","model":"Voyager","engine":"3.6 L · 6 cyl","gear":"Automatic 9-spd","drive":"FWD","kind":"","year":2021},"rules":{"oil":[10000,12]}},
 {"row":{"market":"US","make":"Chrysler","model":"Voyager","engine":"3.6 L · 6 cyl","gear":"Automatic 9-spd","drive":"FWD","kind":"","year":2022},"rules":{"oil":[10000,12]}},
 {"row":{"market":"US","make":"Chrysler","model":"Voyager","engine":"3.6 L · 6 cyl","gear":"Automatic 9-spd","drive":"FWD","kind":"","year":2023},"rules":{"oil":[10000,12]}},
 {"row":{"market":"US","make":"Jeep","model":"Wrangler 4dr 4WD","engine":"6.4 L · 8 cyl","gear":"Automatic 8-spd","drive":"4WD","kind":"","year":2021},"rules":{"oil":[6000,6]}},
 {"row":{"market":"US","make":"Jeep","model":"Wrangler 4dr 4WD","engine":"6.4 L · 8 cyl","gear":"Automatic 8-spd","drive":"4WD","kind":"","year":2025},"rules":{"oil":[6000,6]}},
 {"row":{"market":"US","make":"Jeep","model":"Wrangler 4dr 4xe","engine":"2.0 L · 4 cyl · Turbo · PHEV","gear":"Automatic 8-spd","drive":"4WD","kind":"PHEV","year":2021},"rules":{"oil":[10000,12]}},
 {"row":{"market":"US","make":"Jeep","model":"Wrangler 4dr 4xe","engine":"2.0 L · 4 cyl · Turbo · PHEV","gear":"Automatic 8-spd","drive":"4WD","kind":"PHEV","year":2022},"rules":{"oil":[10000,12]}},
 {"row":{"market":"US","make":"Jeep","model":"Wrangler 4dr 4xe","engine":"2.0 L · 4 cyl · Turbo · PHEV","gear":"Automatic 8-spd","drive":"4WD","kind":"PHEV","year":2023},"rules":{"oil":[10000,12]}},
 {"row":{"market":"US","make":"Jeep","model":"Wrangler 4dr 4xe","engine":"2.0 L · 4 cyl · Turbo · PHEV","gear":"Automatic 8-spd","drive":"4WD","kind":"PHEV","year":2024},"rules":{"oil":[10000,12]}},
 {"row":{"market":"US","make":"Jeep","model":"Grand Cherokee 4xe","engine":"2.0 L · 4 cyl · Turbo · PHEV","gear":"Automatic 8-spd","drive":"4WD","kind":"PHEV","year":2022},"rules":{"oil":[10000,12]}},
 {"row":{"market":"US","make":"Jeep","model":"Grand Cherokee 4xe","engine":"2.0 L · 4 cyl · Turbo · PHEV","gear":"Automatic 8-spd","drive":"4WD","kind":"PHEV","year":2023},"rules":{"oil":[10000,12]}},
 {"row":{"market":"US","make":"Jeep","model":"Grand Cherokee 4xe","engine":"2.0 L · 4 cyl · Turbo · PHEV","gear":"Automatic 8-spd","drive":"4WD","kind":"PHEV","year":2026},"rules":{"oil":[10000,12]}},
 {"row":{"market":"US","make":"Dodge","model":"Hornet PHEV AWD","engine":"1.3 L · 4 cyl · Turbo · PHEV","gear":"Automatic 6-spd","drive":"AWD","kind":"PHEV","year":2024},"rules":{"oil":[10000,12]}},
 {"row":{"market":"CA","make":"Chrysler","model":"Sebring FFV","engine":"2.7 L · 6 cyl","gear":"AS4","drive":"","kind":"","year":2007},"rules":{"oil":[10000,6],"oilSevere":[5000,3]}},
 {"row":{"market":"CA","make":"Chrysler","model":"Town & Country","engine":"4.0 L · 6 cyl","gear":"A6","drive":"","kind":"","year":2010},"rules":{"oilLimit":[10000,6]}},
 {"row":{"market":"CA","make":"Chrysler","model":"300C SRT8","engine":"6.1 L · 8 cyl","gear":"AS5","drive":"","kind":"","year":2008},"rules":{"oil":[10000,6],"oilSevere":[5000,3]}},
 {"row":{"market":"CA","make":"Chrysler","model":"300C SRT8","engine":"6.1 L · 8 cyl","gear":"AS5","drive":"","kind":"","year":2010},"rules":{"oilLimit":[10000,6]}},
 {"row":{"market":"CA","make":"Chrysler","model":"Crossfire Roadster","engine":"3.2 L · 6 cyl","gear":"M6","drive":"","kind":"","year":2008},"rules":{"oilLimit":[0,12],"air":[96000,48],"fuelFilter":[96000,48]}},
 {"row":{"market":"CA","make":"Chrysler","model":"Town & Country","engine":"3.8 L · 6 cyl","gear":"A4","drive":"","kind":"","year":2007},"rules":{"oil":[10000,6],"oilSevere":[4800,3]}},
 {"row":{"market":"CA","make":"Dodge","model":"Grand Caravan FFV C/V","engine":"3.3 L · 6 cyl","gear":"A4","drive":"","kind":"","year":2006},"rules":{"oil":[10000,6]}},
 {"row":{"market":"CA","make":"Dodge","model":"Dakota 4X4 FFV","engine":"4.7 L · 8 cyl","gear":"A5","drive":"4WD","kind":"","year":2008},"rules":{"oil":[10000,6],"oilSevere":[5000,3]}},
 {"row":{"market":"CA","make":"Dodge","model":"Caliber","engine":"2.0 L · 4 cyl","gear":"M5","drive":"","kind":"","year":2010},"rules":{"oilLimit":[10000,6]}},
 {"row":{"market":"CA","make":"Dodge","model":"Viper SRT10 Coupe","engine":"8.4 L · 10 cyl","gear":"M6","drive":"","kind":"","year":2010},"rules":{"oil":[10000,6],"oilSevere":[5000,3]}},
 {"row":{"market":"CA","make":"Jeep","model":"Wrangler Unlimited 4X4","engine":"3.8 L · 6 cyl","gear":"M6","drive":"4WD","kind":"","year":2007},"rules":{"oil":[10000,6],"oilSevere":[5000,3]}},
 {"row":{"market":"CA","make":"Jeep","model":"Patriot","engine":"2.0 L · 4 cyl","gear":"M5","drive":"","kind":"","year":2010},"rules":{"oilLimit":[10000,6]}},
 {"row":{"market":"CA","make":"Jeep","model":"Grand Cherokee 4X4 CRD Turbo Diesel","engine":"3.0 L · 6 cyl · Turbo · Diesel","gear":"A5","drive":"4WD","kind":"Diesel","year":2007},"rules":{"oil":[20000,0],"oilSevere":[10000,0]}},
 {"row":{"market":"CA","make":"Jeep","model":"Grand Cherokee 4X4 SRT8","engine":"6.1 L · 8 cyl","gear":"A5","drive":"4WD","kind":"","year":2008},"rules":{"oil":[10000,6],"oilSevere":[5000,3]}},
 {"row":{"market":"CA","make":"Jeep","model":"Grand Cherokee 4X4 SRT8","engine":"6.1 L · 8 cyl","gear":"A5","drive":"4WD","kind":"","year":2010},"rules":{"oilLimit":[10000,6]}},
 {"row":{"market":"CA","make":"Dodge","model":"Challenger SRT8","engine":"6.1 L · 8 cyl","gear":"M6","drive":"","kind":"","year":2010},"rules":{"oilLimit":[10000,6]}},
 {"row":{"market":"CA","make":"Jeep","model":"Grand Cherokee 4X4 Turbo Diesel","engine":"3.0 L · 6 cyl · Turbo · Diesel","gear":"A5","drive":"4WD","kind":"Diesel","year":2008},"rules":{"oil":[20000,12],"oilSevere":[10000,12]}},
 {"row":{"market":"CA","make":"Chrysler","model":"Aspen 4X4 Hybrid","engine":"5.7 L · 8 cyl · HEV","gear":"A4","drive":"4WD","kind":"HEV","year":2009},"rules":{"oilLimit":[10000,6]}},
 {"row":{"market":"US","make":"Chrysler","model":"Town and Country/Voyager/Grand Voy. 2WD","engine":"3.8 L · 6 cyl","gear":"Automatic 4-spd","drive":"FWD","kind":"","year":2007},"rules":{"oil":[6000,6],"oilSevere":[3000,3]}},
 {"row":{"market":"US","make":"Chrysler","model":"300/SRT-8","engine":"6.1 L · 8 cyl","gear":"Automatic 5-spd","drive":"RWD","kind":"","year":2008},"rules":{"oil":[6000,6],"oilSevere":[3000,3]}},
 {"row":{"market":"US","make":"Chrysler","model":"Crossfire Roadster","engine":"3.2 L · 6 cyl","gear":"Manual 6-spd","drive":"RWD","kind":"","year":2008},"rules":{"oilLimit":[0,12],"air":[60000,48],"fuelFilter":[60000,48]}},
 {"row":{"market":"US","make":"Chrysler","model":"Sebring Convertible","engine":"3.5 L · 6 cyl","gear":"Automatic 6-spd","drive":"FWD","kind":"","year":2009},"rules":{"oilLimit":[6000,6]}},
 {"row":{"market":"US","make":"Dodge","model":"Caravan/Grand Caravan 2WD","engine":"3.8 L · 6 cyl","gear":"Automatic 4-spd","drive":"FWD","kind":"","year":2006},"rules":{"oil":[6000,6]}},
 {"row":{"market":"US","make":"Dodge","model":"Charger","engine":"3.5 L · 6 cyl","gear":"Automatic 4-spd","drive":"RWD","kind":"","year":2010},"rules":{"oilLimit":[6000,6]}},
 {"row":{"market":"US","make":"Dodge","model":"Viper Coupe","engine":"8.4 L · 10 cyl","gear":"Manual 6-spd","drive":"RWD","kind":"","year":2010},"rules":{"oil":[6000,6],"oilSevere":[3000,3]}},
 {"row":{"market":"US","make":"Dodge","model":"Neon/SRT-4/SX 2.0","engine":"2.0 L · 4 cyl","gear":"Manual 5-spd","drive":"FWD","kind":"","year":2005},"rules":{"oil":[6000,6],"oilSevere":[3000,3]}},
 {"row":{"market":"US","make":"Jeep","model":"Wrangler 4WD","engine":"3.8 L · 6 cyl","gear":"Manual 6-spd","drive":"AWD","kind":"","year":2007},"rules":{"oil":[6000,6],"oilSevere":[3000,3]}},
 {"row":{"market":"US","make":"Jeep","model":"Wrangler 4WD","engine":"3.8 L · 6 cyl","gear":"Manual 6-spd","drive":"4WD","kind":"","year":2010},"rules":{"oilLimit":[6000,6]}},
 {"row":{"market":"US","make":"Jeep","model":"Grand Cherokee 4WD","engine":"3.0 L · 6 cyl · Diesel","gear":"Automatic 5-spd","drive":"AWD","kind":"Diesel","year":2007},"rules":{"oil":[12500,0],"oilSevere":[6250,0]}},
 {"row":{"market":"US","make":"Chrysler","model":"300/SRT-8","engine":"3.5 L · 6 cyl","gear":"Automatic 4-spd","drive":"RWD","kind":"","year":2010},"rules":{"oilLimit":[6000,6]}},
 {"row":{"market":"US","make":"Jeep","model":"Grand Cherokee 4WD","engine":"3.0 L · 6 cyl · Diesel","gear":"Automatic 5-spd","drive":"AWD","kind":"Diesel","year":2008},"rules":{"oil":[12500,12],"oilSevere":[6250,12]}},
 {"row":{"market":"US","make":"Chrysler","model":"Aspen HEV","engine":"5.7 L · 8 cyl · HEV","gear":"Automatic 4-spd","drive":"AWD","kind":"HEV","year":2009},"rules":{"oilLimit":[6000,6]}},
 {"row":{"market":"US","make":"Jeep","model":"Grand Cherokee SRT8 AWD","engine":"6.1 L · 8 cyl","gear":"Automatic 5-spd","drive":"4WD","kind":"","year":2010},"rules":{"oilLimit":[6000,6]}},

 {"row":{"market":"CA","make":"Ford","model":"E150 Van FFV","engine":"4.6 L · 8 cyl","gear":"A4","drive":"","kind":"","year":2011},"rules":{"oil":[12000,6],"plug":[168000,0],"air":[48000,0],"at":[240000,0]}},
 {"row":{"market":"CA","make":"Ford","model":"E150 Van FFV","engine":"4.6 L · 8 cyl","gear":"A4","drive":"","kind":"","year":2012},"rules":{"oil":[12000,6],"plug":[156000,0],"air":[48000,0],"cool":[168000,72,72000,36],"at":[240000,0]}},
 {"row":{"market":"CA","make":"Ford","model":"E150 Van FFV","engine":"4.6 L · 8 cyl","gear":"A4","drive":"","kind":"","year":2013},"rules":{"oil":[12000,6],"plug":[156000,0],"air":[48000,0],"cool":[168000,72,72000,36],"at":[240000,0]}},
 {"row":{"market":"CA","make":"Ford","model":"E150 Van FFV","engine":"4.6 L · 8 cyl","gear":"A4","drive":"","kind":"","year":2014},"rules":{"oil":[12000,6],"plug":[156000,0],"air":[48000,0],"cool":[168000,72,72000,36],"at":[240000,0]}},
 {"row":{"market":"CA","make":"Ford","model":"Fusion Energi","engine":"2.0 L · 4 cyl · PHEV · 35 kW","gear":"AV","drive":"","kind":"PHEV","year":2015},"rules":{"cabin":[32000,0],"air":[48000,0],"oil":[32000,24],"plug":[160000,0],"cool":[160000,72,80000,36]}},
 {"row":{"market":"CA","make":"Ford","model":"Fusion Energi","engine":"2.0 L · 4 cyl · PHEV · 35 kW","gear":"AV","drive":"","kind":"PHEV","year":2016},"rules":{"cabin":[32000,0],"air":[48000,0],"oil":[32000,24],"plug":[160000,0],"cool":[160000,72,80000,36]}},
 {"row":{"market":"CA","make":"Ford","model":"Fusion Energi","engine":"2.0 L · 4 cyl · PHEV · 35 kW","gear":"AV","drive":"","kind":"PHEV","year":2017},"rules":{"cabin":[32000,0],"air":[48000,0],"oil":[32000,24],"plug":[160000,0],"cool":[160000,72,80000,36]}},
 {"row":{"market":"CA","make":"Ford","model":"Fusion Energi","engine":"2.0 L · 4 cyl · PHEV · 35 kW","gear":"AV","drive":"","kind":"PHEV","year":2018},"rules":{"cabin":[32000,0],"air":[48000,0],"oil":[32000,24],"plug":[160000,0],"cool":[160000,72,80000,36]}},
 {"row":{"market":"CA","make":"Ford","model":"Fusion Energi","engine":"2.0 L · 4 cyl · PHEV · 35 kW","gear":"AV","drive":"","kind":"PHEV","year":2019},"rules":{"cabin":[32000,0],"air":[48000,0],"oil":[32000,24],"plug":[160000,0],"cool":[160000,72,80000,36]}},
 {"row":{"market":"CA","make":"Lincoln","model":"MKZ Hybrid","engine":"2.0 L · 4 cyl · HEV","gear":"AV","drive":"","kind":"HEV","year":2013},"rules":{"cabin":[32000,0],"air":[48000,0],"oil":[16000,12],"plug":[160000,0],"cool":[160000,72,80000,36]}},
 {"row":{"market":"CA","make":"Lincoln","model":"MKZ Hybrid","engine":"2.0 L · 4 cyl · HEV","gear":"AV","drive":"","kind":"HEV","year":2014},"rules":{"cabin":[32000,0],"air":[48000,0],"oil":[16000,12],"plug":[160000,0],"cool":[160000,72,80000,36]}},
 {"row":{"market":"CA","make":"Lincoln","model":"MKZ Hybrid","engine":"2.0 L · 4 cyl · HEV","gear":"AV","drive":"","kind":"HEV","year":2015},"rules":{"cabin":[32000,0],"air":[48000,0],"oil":[16000,12],"plug":[160000,0],"cool":[160000,72,80000,36]}},
 {"row":{"market":"CA","make":"Lincoln","model":"MKZ Hybrid","engine":"2.0 L · 4 cyl · HEV","gear":"AV","drive":"","kind":"HEV","year":2016},"rules":{"cabin":[32000,0],"air":[48000,0],"oil":[16000,12],"plug":[160000,0],"cool":[160000,72,80000,36]}},
 {"row":{"market":"CA","make":"Lincoln","model":"MKZ Hybrid","engine":"2.0 L · 4 cyl · HEV","gear":"AV","drive":"","kind":"HEV","year":2017},"rules":{"cabin":[32000,0],"air":[48000,0],"oil":[16000,12],"plug":[160000,0],"cool":[160000,72,80000,36]}},
 {"row":{"market":"CA","make":"Lincoln","model":"MKZ Hybrid","engine":"2.0 L · 4 cyl · HEV","gear":"AV","drive":"","kind":"HEV","year":2018},"rules":{"cabin":[32000,0],"air":[48000,0],"oil":[16000,12],"plug":[160000,0]}},
 {"row":{"market":"CA","make":"Lincoln","model":"MKZ Hybrid","engine":"2.0 L · 4 cyl · HEV","gear":"AV","drive":"","kind":"HEV","year":2019},"rules":{"cabin":[32000,0],"air":[48000,0],"oil":[16000,12],"plug":[160000,0]}},
 {"row":{"market":"CA","make":"Lincoln","model":"MKZ Hybrid","engine":"2.0 L · 4 cyl · HEV","gear":"AV","drive":"","kind":"HEV","year":2020},"rules":{"cabin":[32000,0],"air":[48000,0],"brakeFluid":[0,36],"oil":[0,12],"plug":[160000,0],"cool":[322000,120,160000,60]}},
 {"row":{"market":"CA","make":"Ford","model":"F-150","engine":"3.5 L · 6 cyl","gear":"AS10","drive":"","kind":"","year":2025},"rules":{"cabin":[32000,0],"air":[48000,0],"brakeFluid":[0,36],"oil":[16000,12],"plug":[160000,0],"cool":[320000,120,160000,60],"at":[240000,0]}},
 {"row":{"market":"CA","make":"Ford","model":"F-150 Raptor 4X4","engine":"3.5 L · 6 cyl","gear":"AS10","drive":"4WD","kind":"","year":2020},"rules":{"cabin":[32000,0],"air":[48000,0]}},
 {"row":{"market":"CA","make":"Ford","model":"F-150 Raptor 4X4","engine":"3.5 L · 6 cyl","gear":"AS10","drive":"4WD","kind":"","year":2021},"rules":{"cabin":[32000,0],"air":[48000,0],"brakeFluid":[0,36]}},
 {"row":{"market":"CA","make":"Ford","model":"F-150 Raptor 4X4","engine":"3.5 L · 6 cyl","gear":"AS10","drive":"4WD","kind":"","year":2022},"rules":{"cabin":[32000,0],"air":[48000,0],"brakeFluid":[0,36]}},
 {"row":{"market":"CA","make":"Ford","model":"F-150 Raptor 4X4","engine":"3.5 L · 6 cyl","gear":"AS10","drive":"4WD","kind":"","year":2023},"rules":{"cabin":[32000,0],"air":[48000,0],"brakeFluid":[0,36]}},
 {"row":{"market":"CA","make":"Ford","model":"F-150 Raptor 4X4","engine":"3.5 L · 6 cyl","gear":"AS10","drive":"4WD","kind":"","year":2024},"rules":{"cabin":[32000,0],"air":[48000,0],"brakeFluid":[0,36]}},
 {"row":{"market":"CA","make":"Ford","model":"F-150 Raptor 4X4","engine":"3.5 L · 6 cyl","gear":"AS10","drive":"4WD","kind":"","year":2026},"rules":{"cabin":[32000,0],"air":[48000,0],"brakeFluid":[0,36]}},
 {"row":{"market":"CA","make":"Lincoln","model":"Aviator Grand Touring","engine":"3.0 L · 6 cyl · PHEV · 62 kW","gear":"AS10","drive":"","kind":"PHEV","year":2021},"rules":{"brakeFluid":[0,36],"cabin":[32186,0],"air":[48280,0],"plug":[160000,0],"cool":[322000,120,160000,60]}},
 {"row":{"market":"CA","make":"Lincoln","model":"Aviator Grand Touring","engine":"3.0 L · 6 cyl · PHEV · 62 kW","gear":"AS10","drive":"","kind":"PHEV","year":2023},"rules":{"cabin":[32000,0],"air":[48000,0],"brakeFluid":[0,36],"plug":[160000,0],"cool":[322000,120,160000,60]}},
 {"row":{"market":"CA","make":"Lincoln","model":"Aviator AWD","engine":"3.0 L · 6 cyl","gear":"AS10","drive":"AWD","kind":"","year":2024},"rules":{"cabin":[32000,0],"air":[48000,0],"brakeFluid":[0,36],"oil":[16000,12],"plug":[160000,0],"cool":[322000,120,160000,60],"at":[240000,0]}},
 {"row":{"market":"CA","make":"Lincoln","model":"Corsair Grand Touring","engine":"2.5 L · 4 cyl · PHEV · 62 kW","gear":"AV","drive":"","kind":"PHEV","year":2022},"rules":{"cabin":[32000,0],"air":[48000,0],"brakeFluid":[0,36],"plug":[160000,0],"cool":[320000,120,160000,60]}},
 {"row":{"market":"CA","make":"Ford","model":"Bronco Sport 4WD","engine":"1.5 L · 3 cyl","gear":"A8","drive":"4WD","kind":"","year":2027},"rules":{"cabin":[32000,0],"air":[48000,0],"brakeFluid":[0,36],"oil":[16000,12],"plug":[160000,0],"cool":[320000,120,160000,60],"at":[240000,0]}},
 {"row":{"market":"CA","make":"Lincoln","model":"Nautilus AWD","engine":"2.0 L · 4 cyl","gear":"A8","drive":"AWD","kind":"","year":2025},"rules":{"cabin":[32000,0],"air":[48000,0],"brakeFluid":[0,36],"oil":[16000,12],"plug":[160000,0],"cool":[320000,120,160000,60],"at":[240000,0]}},
 {"row":{"market":"CA","make":"Lincoln","model":"Nautilus AWD","engine":"2.0 L · 4 cyl","gear":"A8","drive":"AWD","kind":"","year":2027},"rules":{"cabin":[32000,0],"air":[48000,0],"brakeFluid":[0,36],"oil":[16000,12],"plug":[160000,0],"cool":[320000,120,160000,60],"at":[240000,0]}},
 {"row":{"market":"US","make":"Mercury","model":"Mariner Hybrid FWD","engine":"2.5 L · 4 cyl · HEV","gear":"Automatic (variable gear ratios)","drive":"FWD","kind":"HEV","year":2011},"rules":{"cabin":[20000,0],"air":[30000,0],"oil":[10000,12],"plug":[100000,0],"cool":[100000,72,50000,36]}},
 {"row":{"market":"US","make":"Ford","model":"E150 Van FFV","engine":"4.6 L · 8 cyl","gear":"Automatic 4-spd","drive":"RWD","kind":"","year":2011},"rules":{"oil":[7500,6],"plug":[105000,0],"air":[30000,0],"at":[150000,0]}},
 {"row":{"market":"US","make":"Ford","model":"E150 Van FFV","engine":"4.6 L · 8 cyl","gear":"Automatic 4-spd","drive":"RWD","kind":"","year":2012},"rules":{"oil":[7500,6],"plug":[97500,0],"air":[30000,0],"cool":[105000,72,45000,36],"at":[150000,0]}},
 {"row":{"market":"US","make":"Ford","model":"E150 Van FFV","engine":"4.6 L · 8 cyl","gear":"Automatic 4-spd","drive":"RWD","kind":"","year":2013},"rules":{"oil":[7500,6],"plug":[97500,0],"air":[30000,0],"cool":[105000,72,45000,36],"at":[150000,0]}},
 {"row":{"market":"US","make":"Ford","model":"E150 Van FFV","engine":"4.6 L · 8 cyl","gear":"Automatic 4-spd","drive":"RWD","kind":"","year":2014},"rules":{"oil":[7500,6],"plug":[97500,0],"air":[30000,0],"cool":[105000,72,45000,36],"at":[150000,0]}},
 {"row":{"market":"US","make":"Ford","model":"Fusion Energi Plug-in Hybrid","engine":"2.0 L · 4 cyl · PHEV","gear":"Automatic (variable gear ratios)","drive":"FWD","kind":"PHEV","year":2015},"rules":{"cabin":[20000,0],"air":[30000,0],"oil":[20000,24],"plug":[100000,0],"cool":[100000,72,50000,36],"at":[150000,0]}},
 {"row":{"market":"US","make":"Ford","model":"Fusion Energi Plug-in Hybrid","engine":"2.0 L · 4 cyl · PHEV","gear":"Automatic (variable gear ratios)","drive":"FWD","kind":"PHEV","year":2016},"rules":{"cabin":[20000,0],"air":[30000,0],"oil":[20000,24],"plug":[100000,0],"cool":[100000,72,50000,36],"at":[150000,0]}},
 {"row":{"market":"US","make":"Ford","model":"Fusion Energi Plug-in Hybrid","engine":"2.0 L · 4 cyl · PHEV","gear":"Automatic (variable gear ratios)","drive":"FWD","kind":"PHEV","year":2017},"rules":{"cabin":[20000,0],"air":[30000,0],"oil":[20000,24],"plug":[100000,0],"cool":[100000,72,50000,36],"at":[150000,0]}},
 {"row":{"market":"US","make":"Ford","model":"Fusion Energi Plug-in Hybrid","engine":"2.0 L · 4 cyl · PHEV","gear":"Automatic (variable gear ratios)","drive":"FWD","kind":"PHEV","year":2018},"rules":{"cabin":[20000,0],"air":[30000,0],"oil":[20000,24],"plug":[100000,0],"cool":[100000,72,50000,36],"at":[150000,0]}},
 {"row":{"market":"US","make":"Ford","model":"Fusion Energi Plug-in Hybrid","engine":"2.0 L · 4 cyl · PHEV","gear":"Automatic (variable gear ratios)","drive":"FWD","kind":"PHEV","year":2019},"rules":{"cabin":[20000,0],"air":[30000,0],"oil":[20000,24],"plug":[100000,0],"cool":[100000,72,50000,36],"at":[150000,0]}},
 {"row":{"market":"US","make":"Lincoln","model":"MKZ Hybrid FWD","engine":"2.0 L · 4 cyl · HEV","gear":"Automatic (variable gear ratios)","drive":"FWD","kind":"HEV","year":2013},"rules":{"cabin":[20000,0],"air":[30000,0],"oil":[10000,12],"plug":[100000,0],"cool":[100000,72,50000,36],"at":[150000,0]}},
 {"row":{"market":"US","make":"Lincoln","model":"MKZ Hybrid FWD","engine":"2.0 L · 4 cyl · HEV","gear":"Automatic (variable gear ratios)","drive":"FWD","kind":"HEV","year":2014},"rules":{"cabin":[20000,0],"air":[30000,0],"oil":[10000,12],"plug":[100000,0],"cool":[100000,72,50000,36],"at":[150000,0]}},
 {"row":{"market":"US","make":"Lincoln","model":"MKZ Hybrid FWD","engine":"2.0 L · 4 cyl · HEV","gear":"Automatic (variable gear ratios)","drive":"FWD","kind":"HEV","year":2015},"rules":{"cabin":[20000,0],"air":[30000,0],"oil":[10000,12],"plug":[100000,0],"cool":[100000,72,50000,36],"at":[150000,0]}},
 {"row":{"market":"US","make":"Lincoln","model":"MKZ Hybrid FWD","engine":"2.0 L · 4 cyl · HEV","gear":"Automatic (variable gear ratios)","drive":"FWD","kind":"HEV","year":2016},"rules":{"cabin":[20000,0],"air":[30000,0],"oil":[10000,12],"plug":[100000,0],"cool":[100000,72,50000,36],"at":[150000,0]}},
 {"row":{"market":"US","make":"Lincoln","model":"MKZ Hybrid FWD","engine":"2.0 L · 4 cyl · HEV","gear":"Automatic (variable gear ratios)","drive":"FWD","kind":"HEV","year":2017},"rules":{"cabin":[20000,0],"air":[30000,0],"oil":[10000,12],"plug":[100000,0],"cool":[100000,72,50000,36],"at":[150000,0]}},
 {"row":{"market":"US","make":"Lincoln","model":"MKZ Hybrid FWD","engine":"2.0 L · 4 cyl · HEV","gear":"Automatic (variable gear ratios)","drive":"FWD","kind":"HEV","year":2018},"rules":{"cabin":[20000,0],"air":[30000,0],"oil":[10000,12],"plug":[100000,0],"at":[150000,0]}},
 {"row":{"market":"US","make":"Lincoln","model":"MKZ Hybrid FWD","engine":"2.0 L · 4 cyl · HEV","gear":"Automatic (variable gear ratios)","drive":"FWD","kind":"HEV","year":2019},"rules":{"cabin":[20000,0],"air":[30000,0],"oil":[10000,12],"plug":[100000,0],"at":[150000,0]}},
 {"row":{"market":"US","make":"Lincoln","model":"MKZ Hybrid FWD","engine":"2.0 L · 4 cyl · HEV","gear":"Automatic (variable gear ratios)","drive":"FWD","kind":"HEV","year":2020},"rules":{"cabin":[20000,0],"air":[30000,0],"brakeFluid":[0,36],"oil":[0,12],"plug":[100000,0],"cool":[200000,120,100000,60],"at":[150000,0]}},
 {"row":{"market":"US","make":"Ford","model":"F150 Pickup 2WD","engine":"3.5 L · 6 cyl · Turbo","gear":"Automatic (S10)","drive":"RWD","kind":"","year":2025},"rules":{"cabin":[20000,0],"air":[30000,0],"brakeFluid":[0,36],"oil":[10000,12],"plug":[100000,0],"cool":[200000,120,100000,60],"at":[150000,0]}},
 {"row":{"market":"US","make":"Ford","model":"F150 RAPTOR 4WD","engine":"3.5 L · 6 cyl · Turbo","gear":"Automatic (S10)","drive":"4WD","kind":"","year":2020},"rules":{"cabin":[20000,0],"air":[30000,0]}},
 {"row":{"market":"US","make":"Ford","model":"F150 RAPTOR 4WD","engine":"3.5 L · 6 cyl · Turbo","gear":"Automatic (S10)","drive":"4WD","kind":"","year":2021},"rules":{"cabin":[20000,0],"air":[30000,0],"brakeFluid":[0,36]}},
 {"row":{"market":"US","make":"Ford","model":"F150 RAPTOR 4WD","engine":"3.5 L · 6 cyl · Turbo","gear":"Automatic (S10)","drive":"4WD","kind":"","year":2022},"rules":{"cabin":[20000,0],"air":[30000,0],"brakeFluid":[0,36]}},
 {"row":{"market":"US","make":"Ford","model":"F150 RAPTOR 4WD","engine":"3.5 L · 6 cyl · Turbo","gear":"Automatic (S10)","drive":"4WD","kind":"","year":2023},"rules":{"cabin":[20000,0],"air":[30000,0],"brakeFluid":[0,36]}},
 {"row":{"market":"US","make":"Ford","model":"F150 RAPTOR 4WD","engine":"3.5 L · 6 cyl · Turbo","gear":"Automatic (S10)","drive":"4WD","kind":"","year":2024},"rules":{"cabin":[20000,0],"air":[30000,0],"brakeFluid":[0,36]}},
 {"row":{"market":"US","make":"Ford","model":"F150 RAPTOR 4WD","engine":"3.5 L · 6 cyl · Turbo","gear":"Automatic (S10)","drive":"4WD","kind":"","year":2026},"rules":{"cabin":[20000,0],"air":[30000,0],"brakeFluid":[0,36]}},
 {"row":{"market":"US","make":"Lincoln","model":"Aviator PHEV AWD","engine":"3.0 L · 6 cyl · Turbo · PHEV","gear":"Automatic (S10)","drive":"4WD","kind":"PHEV","year":2021},"rules":{"brakeFluid":[0,36],"cabin":[20000,0],"air":[30000,0],"plug":[100000,0],"cool":[200000,120,100000,60],"at":[150000,0]}},
 {"row":{"market":"US","make":"Lincoln","model":"Aviator PHEV AWD","engine":"3.0 L · 6 cyl · Turbo · PHEV","gear":"Automatic (S10)","drive":"4WD","kind":"PHEV","year":2023},"rules":{"cabin":[20000,0],"air":[30000,0],"brakeFluid":[0,36],"plug":[100000,0],"cool":[200000,120,100000,60],"at":[150000,0]}},
 {"row":{"market":"US","make":"Lincoln","model":"Corsair AWD PHEV","engine":"2.5 L · 4 cyl · PHEV","gear":"Automatic (variable gear ratios)","drive":"4WD","kind":"PHEV","year":2022},"rules":{"cabin":[20000,0],"air":[30000,0],"brakeFluid":[0,36],"plug":[100000,0],"cool":[200000,120,100000,60],"at":[150000,0]}},
 {"row":{"market":"US","make":"Lincoln","model":"Nautilus AWD","engine":"2.0 L · 4 cyl · Turbo","gear":"Automatic 8-spd","drive":"AWD","kind":"","year":2025},"rules":{"cabin":[20000,0],"air":[30000,0],"brakeFluid":[0,36],"oil":[10000,12],"plug":[100000,0],"cool":[200000,120,100000,60],"at":[150000,0]}},
 {"row":{"market":"US","make":"Ford","model":"Bronco Sport 4WD","engine":"1.5 L · 3 cyl · Turbo","gear":"Automatic 8-spd","drive":"4WD","kind":"","year":2027},"rules":{"cabin":[20000,0],"air":[30000,0],"brakeFluid":[0,36],"oil":[10000,12],"plug":[100000,0],"cool":[200000,120,100000,60],"at":[150000,0]}},
 {"row":{"market":"US","make":"Lincoln","model":"Corsair HEV AWD","engine":"2.0 L · 4 cyl · Turbo · HEV","gear":"Automatic (variable gear ratios)","drive":"4WD","kind":"HEV","year":2027},"rules":{"cabin":[20000,0],"air":[30000,0],"brakeFluid":[0,36],"oil":[0,12],"plug":[100000,0],"cool":[200000,120,100000,60],"at":[150000,0]}},
 {"row":{"market":"US","make":"GMC","model":"Sierra 4WD","engine":"3.0 L · 6 cyl · Turbo · Diesel","gear":"Automatic 10-spd","drive":"4WD","kind":"Diesel","year":2021},"rules":{"oil":[0,12],"fuelFilter":[30000,24],"cool":[150000,60]}},
 {"row":{"market":"CA","make":"Chevrolet","model":"Silverado","engine":"3.0 L · 6 cyl · Diesel","gear":"A10","drive":"","kind":"Diesel","year":2025},"rules":{"cool":[240000,72],"fuelFilter":[48000,24]}},
 {"row":{"market":"US","make":"Cadillac","model":"Escalade 4WD","engine":"3.0 L · 6 cyl · Turbo · Diesel","gear":"Automatic 10-spd","drive":"4WD","kind":"Diesel","year":2023},"rules":{"cool":[150000,72]}},
 {"row":{"market":"CA","make":"GMC","model":"Canyon","engine":"2.8 L · 4 cyl · Diesel","gear":"A6","drive":"","kind":"Diesel","year":2020},"rules":{"timingBelt":[240000,0],"fuelFilter":[60000,24]}},
 {"row":{"market":"CA","make":"Chevrolet","model":"Cruze Diesel","engine":"2.0 L · 4 cyl · Diesel","gear":"AS6","drive":"","kind":"Diesel","year":2014},"rules":{"timingBelt":[156000,120]}},
 {"row":{"market":"CA","make":"Chevrolet","model":"Cruze Diesel","engine":"1.6 L · 4 cyl · Diesel","gear":"M6","drive":"","kind":"Diesel","year":2018},"rules":{"fuelFilter":[48000,24]}},
 {"row":{"market":"US","make":"Chevrolet","model":"Equinox AWD","engine":"1.6 L · 4 cyl · Turbo · Diesel","gear":"Automatic 6-spd","drive":"AWD","kind":"Diesel","year":2019},"rules":{"brakeFluid":[0,60],"air":[45000,48]}},
 {"row":{"market":"US","make":"Volvo","model":"S60 AWD","engine":"2.5 L · 5 cyl · Turbo","gear":"Automatic (S5)","drive":"AWD","kind":"","year":2006},"rules":{"oil":[7500,12]}},
 {"row":{"market":"CA","make":"Volvo","model":"S40 2.4i","engine":"2.4 L · 5 cyl","gear":"AS5","drive":"","kind":"","year":2007},"rules":{"oil":[12000,0]}},
 {"row":{"market":"CA","make":"Volvo","model":"C30","engine":"2.5 L · 5 cyl","gear":"AS5","drive":"","kind":"","year":2013},"rules":{"brakeFluid":[64000,36]}},
 {"row":{"market":"US","make":"Volvo","model":"S80 AWD","engine":"3.0 L · 6 cyl · Turbo","gear":"Automatic (S6)","drive":"AWD","kind":"","year":2012},"rules":{"brakeFluid":[37500,24]}},
 {"row":{"market":"CA","make":"Land Rover","model":"LR3 4X4","engine":"4.0 L · 6 cyl","gear":"AS6","drive":"4WD","kind":"","year":2006},"rules":{"oil":[12000,6]}},
 {"row":{"market":"US","make":"Land Rover","model":"Range Rover","engine":"5.0 L · 8 cyl","gear":"Automatic (S6)","drive":"4WD","kind":"","year":2010},"rules":{"oil":[15000,12],"cool":[0,120]}},
 {"row":{"market":"US","make":"Land Rover","model":"New Range Rover","engine":"4.4 L · 8 cyl · Turbo","gear":"Automatic (S8)","drive":"4WD","kind":"","year":2023},"rules":{"oil":[16000,12],"air":[32000,24],"at":[144000,108,0,0]}},
 {"row":{"market":"CA","make":"Audi","model":"A4","engine":"1.8 L · 4 cyl","gear":"AV","drive":"","kind":"","year":2005},"rules":{"brakeFluid":[0,24],"cabin":[25000,0,30000,0]}},
 {"row":{"market":"CA","make":"Audi","model":"A4 Avant quattro","engine":"3.1 L · 6 cyl","gear":"AS6","drive":"AWD","kind":"","year":2006},"rules":{"brakeFluid":[0,24],"cabin":[25000,0,30000,0],"plug":[85000,72,90000,72]}},
 {"row":{"market":"CA","make":"Audi","model":"A4 Avant quattro","engine":"3.1 L · 6 cyl","gear":"AS6","drive":"AWD","kind":"","year":2007},"rules":{"brakeFluid":[0,24],"cabin":[25000,0,30000,0],"plug":[85000,72,90000,72]}},
 {"row":{"market":"CA","make":"Audi","model":"A4 Avant quattro","engine":"3.1 L · 6 cyl","gear":"AS6","drive":"AWD","kind":"","year":2008},"rules":{"brakeFluid":[0,24],"cabin":[25000,0,30000,0],"plug":[85000,72,90000,72]}},
 {"row":{"market":"CA","make":"Audi","model":"A6 quattro","engine":"4.2 L · 8 cyl","gear":"AS6","drive":"AWD","kind":"","year":2010},"rules":{"oil":[8000,12,15000,12],"brakeFluid":[0,24],"cabin":[25000,24,30000,24],"plug":[85000,72,90000,72]}},
 {"row":{"market":"CA","make":"Audi","model":"A8","engine":"4.2 L · 8 cyl","gear":"AS6","drive":"","kind":"","year":2009},"rules":{"oil":[8000,12,15000,12],"brakeFluid":[0,24],"cabin":[25000,24,30000,24],"plug":[85000,72,90000,72]}},
 {"row":{"market":"CA","make":"Volkswagen","model":"GTI","engine":"1.8 L · 4 cyl","gear":"AS5","drive":"","kind":"","year":2005},"rules":{"brakeFluid":[0,24],"cabin":[32000,24],"brakes":[16000,0],"air":[64000,72],"rotate":[16000,0],"oil":[8000,0],"plug":[64000,48]}},
 {"row":{"market":"CA","make":"Audi","model":"A3","engine":"2.0 L · 4 cyl","gear":"AS6","drive":"","kind":"","year":2011},"rules":{"oil":[8000,12,15000,12],"brakeFluid":[0,24],"cabin":[25000,24,30000,24],"plug":[85000,72,90000,72]}},
 {"row":{"market":"CA","make":"Audi","model":"A3","engine":"2.0 L · 4 cyl","gear":"AS6","drive":"","kind":"","year":2012},"rules":{"oil":[8000,12,15000,12],"brakeFluid":[0,24],"cabin":[25000,24,30000,24],"plug":[85000,72,90000,72]}},
 {"row":{"market":"CA","make":"Volkswagen","model":"Routan","engine":"4.0 L · 6 cyl","gear":"A6","drive":"","kind":"","year":2009},"rules":{"oil":[10000,12],"rotate":[10000,12]}},
 {"row":{"market":"CA","make":"Mercedes-Benz","model":"M 350 4MATIC","engine":"3.5 L · 6 cyl","gear":"A7","drive":"AWD","kind":"","year":2012},"rules":{"brakeFluid":[0,24],"oil":[20000,12]}},
 {"row":{"market":"CA","make":"Mercedes-Benz","model":"SLS AMG GT Coupe","engine":"6.2 L · 8 cyl","gear":"AM7","drive":"","kind":"","year":2015},"rules":{"oil":[15000,12],"brakeFluid":[0,24],"air":[60000,48],"fuelFilter":[240000,180],"plug":[80000,60],"cool":[240000,180]}},
 {"row":{"market":"CA","make":"Mercedes-Benz","model":"AMG G 63","engine":"5.5 L · 8 cyl","gear":"AS7","drive":"","kind":"","year":2016},"rules":{"visit":[0,12],"brakeFluid":[0,12],"plug":[100000,60],"air":[60000,48]}},
 {"row":{"market":"CA","make":"Mercedes-Benz","model":"AMG G 63","engine":"5.5 L · 8 cyl","gear":"AS7","drive":"","kind":"","year":2017},"rules":{"visit":[0,12]}},
 {"row":{"market":"CA","make":"Mercedes-Benz","model":"AMG GT C Coupe","engine":"4.0 L · 8 cyl","gear":"AM7","drive":"","kind":"","year":2018},"rules":{"visit":[0,12]}},
 {"row":{"market":"CA","make":"Mercedes-Benz","model":"AMG GT C Coupe","engine":"4.0 L · 8 cyl","gear":"AM7","drive":"","kind":"","year":2019},"rules":{"visit":[0,12]}},
 {"row":{"market":"CA","make":"Mercedes-Benz","model":"AMG GT C Coupe","engine":"4.0 L · 8 cyl","gear":"AM7","drive":"","kind":"","year":2020},"rules":{"visit":[0,12]}},
 {"row":{"market":"CA","make":"Mercedes-Benz","model":"Metris Cargo Van","engine":"2.0 L · 4 cyl","gear":"A9","drive":"","kind":"","year":2021},"rules":{"visit":[25000,12]}},
 {"row":{"market":"CA","make":"Mercedes-Benz","model":"Metris Cargo Van","engine":"2.0 L · 4 cyl","gear":"A9","drive":"","kind":"","year":2022},"rules":{"brakeFluid":[0,24]}},
 {"row":{"market":"CA","make":"Mercedes-Benz","model":"Metris Cargo Van","engine":"2.0 L · 4 cyl","gear":"A9","drive":"","kind":"","year":2023},"rules":{"visit":[25000,12]}},
 {"row":{"market":"CA","make":"Volkswagen","model":"Atlas 4MOTION","engine":"2.0 L · 4 cyl","gear":"AS8","drive":"AWD","kind":"","year":2027},"rules":{"visit":[15000,0]}},
 {"row":{"market":"US","make":"Audi","model":"A4","engine":"1.8 L · 4 cyl · Turbo","gear":"Automatic (variable gear ratios)","drive":"FWD","kind":"","year":2005},"rules":{"brakeFluid":[0,24],"cabin":[15000,0,20000,0],"oil":[5000,12,10000,12]}},
 {"row":{"market":"US","make":"Audi","model":"A4","engine":"2.0 L · 4 cyl · Turbo","gear":"Automatic (variable gear ratios)","drive":"FWD","kind":"","year":2006},"rules":{"brakeFluid":[0,24],"cabin":[15000,0,20000,0],"oil":[5000,12,10000,12],"plug":[55000,72,60000,72]}},
 {"row":{"market":"US","make":"Audi","model":"A4","engine":"2.0 L · 4 cyl · Turbo","gear":"Automatic (variable gear ratios)","drive":"FWD","kind":"","year":2007},"rules":{"brakeFluid":[0,24],"cabin":[15000,0,20000,0],"oil":[5000,12,10000,12],"plug":[55000,72,60000,72]}},
 {"row":{"market":"US","make":"Audi","model":"A4","engine":"2.0 L · 4 cyl · Turbo","gear":"Automatic (variable gear ratios)","drive":"FWD","kind":"","year":2008},"rules":{"brakeFluid":[0,24],"cabin":[15000,0,20000,0],"oil":[5000,12,10000,12],"plug":[55000,72,60000,72]}},
 {"row":{"market":"US","make":"Audi","model":"A4 quattro","engine":"2.0 L · 4 cyl · Turbo","gear":"Manual 6-spd","drive":"AWD","kind":"","year":2015},"rules":{"oil":[5000,12,10000,12],"brakeFluid":[0,24],"cabin":[15000,24,20000,24]}},
 {"row":{"market":"US","make":"Audi","model":"A4 quattro","engine":"2.0 L · 4 cyl · Turbo","gear":"Manual 6-spd","drive":"AWD","kind":"","year":2016},"rules":{"oil":[5000,12,10000,12],"brakeFluid":[0,24],"cabin":[15000,24,20000,24]}},
 {"row":{"market":"US","make":"Volkswagen","model":"GTI","engine":"1.8 L · 4 cyl · Turbo","gear":"Automatic (S5)","drive":"FWD","kind":"","year":2005},"rules":{"brakeFluid":[0,24],"cabin":[20000,24],"brakes":[10000,0],"air":[40000,72],"rotate":[10000,0],"oil":[5000,0],"plug":[40000,48]}},
 {"row":{"market":"US","make":"Volkswagen","model":"Routan FWD","engine":"3.8 L · 6 cyl","gear":"Automatic 6-spd","drive":"FWD","kind":"","year":2009},"rules":{"oil":[6000,12],"rotate":[6000,12]}},
 {"row":{"market":"US","make":"Mercedes-Benz","model":"Metris (Cargo Van)","engine":"2.0 L · 4 cyl · Turbo","gear":"Automatic 7-spd","drive":"RWD","kind":"","year":2016},"rules":{"brakeFluid":[0,24],"cabin":[0,24],"plug":[45000,36],"fuelFilter":[150000,120]}},
 {"row":{"market":"US","make":"Mercedes-Benz","model":"Metris (Cargo Van)","engine":"2.0 L · 4 cyl · Turbo","gear":"Automatic 7-spd","drive":"RWD","kind":"","year":2017},"rules":{}},
 {"row":{"market":"US","make":"Mercedes-Benz","model":"Metris (Cargo Van)","engine":"2.0 L · 4 cyl · Turbo","gear":"Automatic 7-spd","drive":"RWD","kind":"","year":2018},"rules":{}},
 {"row":{"market":"US","make":"Mercedes-Benz","model":"Metris (Cargo Van)","engine":"2.0 L · 4 cyl · Turbo","gear":"Automatic 7-spd","drive":"RWD","kind":"","year":2019},"rules":{}},
 {"row":{"market":"US","make":"Mercedes-Benz","model":"Metris (Cargo Van)","engine":"2.0 L · 4 cyl · Turbo","gear":"Automatic 7-spd","drive":"RWD","kind":"","year":2020},"rules":{"brakeFluid":[0,24]}},
 {"row":{"market":"US","make":"Mercedes-Benz","model":"Metris (Cargo Van)","engine":"2.0 L · 4 cyl · Turbo","gear":"Automatic 9-spd","drive":"RWD","kind":"","year":2021},"rules":{"visit":[15000,0]}},
 {"row":{"market":"US","make":"Mercedes-Benz","model":"Metris (Cargo Van)","engine":"2.0 L · 4 cyl · Turbo","gear":"Automatic 9-spd","drive":"RWD","kind":"","year":2022},"rules":{"brakeFluid":[0,24]}},
 {"row":{"market":"US","make":"Mercedes-Benz","model":"Metris (Cargo Van)","engine":"2.0 L · 4 cyl · Turbo","gear":"Automatic 9-spd","drive":"RWD","kind":"","year":2023},"rules":{"brakeFluid":[0,24]}},
 {"row":{"market":"US","make":"Audi","model":"Q4 40 e-tron","engine":"BEV · 150 kW PMSM 3-Phase","gear":"Automatic (A1)","drive":"RWD","kind":"BEV","year":2024},"rules":{"visit":[10000,12]}},
 {"row":{"market":"CA","make":"Saab","model":"9-2X Wagon AWD","engine":"2.5 L · 4 cyl","gear":"M5","drive":"AWD","kind":"","year":2006},"rules":{"cabin":[24000,12]}},
 {"row":{"market":"US","make":"Saab","model":"9-3 SportCombi","engine":"2.8 L · 6 cyl · Turbo","gear":"Manual 6-spd","drive":"FWD","kind":"","year":2006},"rules":{"oilLimit":[0,24]}},
 {"row":{"market":"CA","make":"Saab","model":"9-5 Linear Wagon Turbo","engine":"2.3 L · 4 cyl · Turbo","gear":"M5","drive":"","kind":"","year":2005},"rules":{"oil":[24000,0]}},
 {"row":{"market":"US","make":"Saab","model":"9-7X AWD","engine":"6.0 L · 8 cyl","gear":"Automatic 4-spd","drive":"AWD","kind":"","year":2009},"rules":{"oilLimit":[0,12]}},
 {"row":{"market":"US","make":"Saab","model":"9-2x Wagon AWD","engine":"2.5 L · 4 cyl · Turbo","gear":"Manual 5-spd","drive":"AWD","kind":"","year":2006},"rules":{"cabin":[15000,12]}},
 {"row":{"market":"US","make":"Saab","model":"9-5 Wagon","engine":"2.3 L · 4 cyl · Turbo","gear":"Manual 5-spd","drive":"FWD","kind":"","year":2005},"rules":{"oil":[15000,0]}},
 {"row":{"market":"US","make":"Saab","model":"9-4X FWD","engine":"3.0 L · 6 cyl","gear":"Automatic (S6)","drive":"FWD","kind":"","year":2011},"rules":{"oilLimit":[0,12],"visit":[10000,12],"cabin":[25000,24]}},
 {"row":{"market":"US","make":"Rolls-Royce","model":"Phantom Extended","engine":"6.7 L · 12 cyl · Turbo","gear":"Automatic (S8)","drive":"RWD","kind":"","year":2026},"rules":{"oil":[10000,12],"air":[50000,0],"plug":[60000,0],"brakeFluid":[0,36,0,24]}},
 {"row":{"market":"US","make":"Rolls-Royce","model":"Spectre Black Badge (23 inch Wheels)","engine":"BEV · 190 and 360 kW EESM","gear":"Automatic (A1)","drive":"AWD","kind":"BEV","year":2026},"rules":{"visit":[0,12],"cabin":[0,12]}},
 {"row":{"market":"CA","make":"Porsche","model":"911 Carrera 2 Coupe 997","engine":"3.6 L · 6 cyl","gear":"M6","drive":"","kind":"","year":2005},"rules":{"plug":[90000,48],"mt":[180000,144]}},
 {"row":{"market":"US","make":"Porsche","model":"Carrera 2 S Cabriolet","engine":"3.8 L · 6 cyl","gear":"Automatic 5-spd","drive":"RWD","kind":"","year":2008},"rules":{"plug":[36000,48]}},
 {"row":{"market":"US","make":"Porsche","model":"Boxster","engine":"2.9 L · 6 cyl","gear":"Automatic 7-spd","drive":"RWD","kind":"","year":2009},"rules":{"oil":[10000,12],"plug":[40000,48]}},
 {"row":{"market":"US","make":"Porsche","model":"New 911 Carrera","engine":"3.4 L · 6 cyl","gear":"Automatic (AM-S7)","drive":"RWD","kind":"","year":2012},"rules":{"plug":[40000,48]}},
 {"row":{"market":"US","make":"Porsche","model":"911 Turbo S","engine":"3.8 L · 6 cyl · Turbo","gear":"Automatic 7-spd","drive":"RWD","kind":"","year":2013},"rules":{"plug":[30000,48]}},
 {"row":{"market":"CA","make":"Porsche","model":"911 Targa 4","engine":"3.4 L · 6 cyl","gear":"AM7","drive":"","kind":"","year":2015},"rules":{"plug":[60000,48]}},
 {"row":{"market":"CA","make":"Porsche","model":"911 Targa 4","engine":"3.0 L · 6 cyl","gear":"AM7","drive":"","kind":"","year":2019},"rules":{"plug":[45000,48]}},
 {"row":{"market":"CA","make":"Porsche","model":"911 GT3RS","engine":"4.0 L · 6 cyl","gear":"AM7","drive":"","kind":"","year":2016},"rules":{"air":[10000,0]}},
 {"row":{"market":"CA","make":"Porsche","model":"911 GT3","engine":"4.0 L · 6 cyl","gear":"AM7","drive":"","kind":"","year":2018},"rules":{"plug":[20000,24]}},
 {"row":{"market":"US","make":"Porsche","model":"911 GT3","engine":"3.8 L · 6 cyl","gear":"Automatic (AM-S7)","drive":"RWD","kind":"","year":2015},"rules":{"plug":[12000,24]}},
 {"row":{"market":"CA","make":"Porsche","model":"911 Carrera 4S","engine":"3.0 L · 6 cyl","gear":"M7","drive":"","kind":"","year":2021},"rules":{"oil":[15000,12]}},
 {"row":{"market":"CA","make":"Porsche","model":"718 Cayman T","engine":"2.0 L · 4 cyl","gear":"AM7","drive":"","kind":"","year":2022},"rules":{"air":[60000,48]}},
 {"row":{"market":"US","make":"Porsche","model":"Cayenne Turbo","engine":"4.5 L · 8 cyl · Turbo","gear":"Automatic 5-spd","drive":"AWD","kind":"","year":2006},"rules":{"plug":[40000,48]}},
 {"row":{"market":"US","make":"Porsche","model":"Cayenne Turbo","engine":"4.8 L · 8 cyl · Turbo","gear":"Automatic 6-spd","drive":"AWD","kind":"","year":2008},"rules":{"plug":[24000,48]}},
 {"row":{"market":"US","make":"Porsche","model":"Cayenne Diesel","engine":"3.0 L · 6 cyl · Turbo · Diesel","gear":"Automatic (S8)","drive":"AWD","kind":"Diesel","year":2013},"rules":{"oil":[5000,12]}},
 {"row":{"market":"CA","make":"Porsche","model":"Cayenne Turbo","engine":"4.8 L · 8 cyl · Turbo","gear":"AS8","drive":"","kind":"","year":2012},"rules":{"oil":[15000,12],"plug":[45000,48]}},
 {"row":{"market":"CA","make":"Porsche","model":"Macan S","engine":"2.9 L · 6 cyl","gear":"AM7","drive":"","kind":"","year":2024},"rules":{"plug":[45000,48],"at":[60000,48]}},
 {"row":{"market":"CA","make":"Porsche","model":"Panamera GTS ST","engine":"4.0 L · 8 cyl","gear":"AM8","drive":"","kind":"","year":2021},"rules":{"air":[120000,48]}},
 {"row":{"market":"US","make":"Porsche","model":"Taycan Turbo S","engine":"BEV · 120 and 170 kW ACPM","gear":"Automatic (A2)","drive":"AWD","kind":"BEV","year":2020},"rules":{"visit":[20000,24]}},
 {"row":{"market":"US","make":"Honda","model":"Prologue FWD","engine":"BEV · 180 kW ACPM","gear":"Automatic (A1)","drive":"FWD","kind":"BEV","year":2025},"rules":{"brakeFluid":[0,60],"rotate":[7500,0]}},
 {"row":{"market":"CA","make":"Acura","model":"ZDX Type S AWD","engine":"BEV · 375 kW","gear":"A1","drive":"AWD","kind":"BEV","year":2024},"rules":{"coolEV":[240000,60]}},
 {"row":{"market":"US","make":"Acura","model":"RSX","engine":"2.0 L · 4 cyl","gear":"Automatic (S5)","drive":"FWD","kind":"","year":2005},"rules":{"oilLimit":[10000,12]}},
 {"row":{"market":"CA","make":"Acura","model":"RSX","engine":"2.0 L · 4 cyl","gear":"AS5","drive":"","kind":"","year":2006},"rules":{"oilLimit":[8000,6]}},
 {"row":{"market":"US","make":"Acura","model":"NSX","engine":"3.0 L · 6 cyl","gear":"Automatic (S4)","drive":"RWD","kind":"","year":2005},"rules":{"oilLimit":[7500,12]}},
 {"row":{"market":"US","make":"Honda","model":"Civic 5Dr","engine":"1.5 L · 4 cyl · Turbo","gear":"Automatic (AV-S7)","drive":"FWD","kind":"","year":2024},"rules":{"oilLimit":[0,12]}},
 {"row":{"market":"CA","make":"Honda","model":"CR-V","engine":"1.5 L · 4 cyl","gear":"AV","drive":"","kind":"","year":2027},"rules":{"brakeFluid":[0,36]}},
 {"row":{"market":"CA","make":"Subaru","model":"BRZ","engine":"2.4 L · 4 cyl","gear":"AS6","drive":"","kind":"","year":2026},"rules":{"rearDiff":[96000,48]}},
 {"row":{"market":"US","make":"Subaru","model":"Crosstrek Hybrid AWD","engine":"2.0 L · 4 cyl · PHEV","gear":"Automatic (variable gear ratios)","drive":"AWD","kind":"PHEV","year":2023},"rules":{"brakeFluid":[30000,30]}},
 {"row":{"market":"US","make":"Subaru","model":"Solterra AWD","engine":"BEV · TBD","gear":"Automatic (A1)","drive":"AWD","kind":"BEV","year":2023},"rules":{"coolEV":[120000,0,50000,0]}},
 {"row":{"market":"CA","make":"Infiniti","model":"FX45 AWD","engine":"4.5 L · 8 cyl","gear":"AS5","drive":"AWD","kind":"","year":2005},"rules":{"oil":[12000,6],"oilSevere":[6000,3],"air":[48000,24],"cabin":[24000,12],"beltCheck":[96000,48,24000,12],"cool":[96000,48,48000,24],"plug":[169000,0]}},
 {"row":{"market":"CA","make":"Infiniti","model":"FX45 AWD","engine":"4.5 L · 8 cyl","gear":"AS5","drive":"AWD","kind":"","year":2007},"rules":{"oil":[12000,6],"oilSevere":[6000,3],"air":[48000,24],"cabin":[24000,12],"beltCheck":[96000,48,24000,12],"cool":[96000,48,48000,24],"plug":[169000,0]}},
 {"row":{"market":"CA","make":"Infiniti","model":"G35 Coupe","engine":"3.5 L · 6 cyl","gear":"AS5","drive":"","kind":"","year":2007},"rules":{"oil":[12000,6],"oilSevere":[6000,3]}},
 {"row":{"market":"CA","make":"Infiniti","model":"Q45","engine":"4.5 L · 8 cyl","gear":"AS5","drive":"","kind":"","year":2005},"rules":{"oil":[12000,6],"oilSevere":[6000,3],"air":[48000,24],"cabin":[24000,12],"beltCheck":[96000,48,24000,12],"cool":[96000,48,48000,24],"plug":[169000,0]}},
 {"row":{"market":"CA","make":"Nissan","model":"Armada 4X4","engine":"5.6 L · 8 cyl","gear":"A5","drive":"4WD","kind":"","year":2005},"rules":{"oil":[12000,6],"oilSevere":[6000,3],"air":[48000,24],"cabin":[24000,12],"beltCheck":[96000,48,24000,12],"cool":[96000,48,48000,24],"plug":[169000,0]}},
 {"row":{"market":"CA","make":"Infiniti","model":"G35 Coupe","engine":"3.5 L · 6 cyl","gear":"M6","drive":"","kind":"","year":2007},"rules":{"oil":[12000,6],"oilSevere":[6000,3]}},
 {"row":{"market":"CA","make":"Infiniti","model":"G35x","engine":"3.5 L · 6 cyl","gear":"AS5","drive":"","kind":"","year":2007},"rules":{"oil":[12000,6],"oilSevere":[6000,3]}},
 {"row":{"market":"CA","make":"Infiniti","model":"M35x","engine":"3.5 L · 6 cyl","gear":"AS5","drive":"","kind":"","year":2008},"rules":{"oil":[12000,6],"oilSevere":[6000,3]}},
 {"row":{"market":"CA","make":"Infiniti","model":"M45","engine":"4.5 L · 8 cyl","gear":"AS5","drive":"","kind":"","year":2007},"rules":{"oil":[12000,6],"oilSevere":[6000,3],"air":[48000,24],"cabin":[24000,12],"beltCheck":[96000,48,24000,12],"cool":[96000,48,48000,24],"plug":[169000,0]}},
 {"row":{"market":"CA","make":"Infiniti","model":"M45","engine":"4.5 L · 8 cyl","gear":"AS5","drive":"","kind":"","year":2009},"rules":{"oil":[12000,6],"oilSevere":[6000,3],"air":[48000,24],"cabin":[24000,12],"beltCheck":[96000,48,24000,12],"cool":[96000,48,48000,24],"plug":[169000,0]}},
 {"row":{"market":"CA","make":"Infiniti","model":"M45x","engine":"4.5 L · 8 cyl","gear":"AS5","drive":"","kind":"","year":2009},"rules":{"oil":[12000,6],"oilSevere":[6000,3],"air":[48000,24],"cabin":[24000,12],"beltCheck":[96000,48,24000,12],"cool":[96000,48,48000,24],"plug":[169000,0]}},
 {"row":{"market":"CA","make":"Infiniti","model":"G37x AWD","engine":"3.7 L · 6 cyl","gear":"AS7","drive":"AWD","kind":"","year":2009},"rules":{"oil":[12000,6],"oilSevere":[6000,3]}},
 {"row":{"market":"CA","make":"Infiniti","model":"G37x AWD Coupe","engine":"3.7 L · 6 cyl","gear":"AS7","drive":"AWD","kind":"","year":2009},"rules":{"oil":[12000,6],"oilSevere":[6000,3]}},
 {"row":{"market":"CA","make":"Infiniti","model":"G37x","engine":"3.7 L · 6 cyl","gear":"AS7","drive":"","kind":"","year":2013},"rules":{"oil":[12000,6],"oilSevere":[6000,3],"air":[48000,24],"cabin":[24000,12],"beltCheck":[96000,48,24000,12],"plug":[168000,0],"brakeFluid":[48000,24]}},
 {"row":{"market":"CA","make":"Nissan","model":"370Z","engine":"3.7 L · 6 cyl","gear":"AS7","drive":"","kind":"","year":2013},"rules":{"oil":[12000,6],"oilSevere":[6000,3],"air":[48000,24],"cabin":[24000,12],"beltCheck":[96000,48,24000,12],"cool":[168000,84,120000,60],"brakeFluid":[48000,24]}},
 {"row":{"market":"CA","make":"Nissan","model":"370Z","engine":"3.7 L · 6 cyl","gear":"M6","drive":"","kind":"","year":2013},"rules":{"oil":[12000,6],"oilSevere":[6000,3],"air":[48000,24],"cabin":[24000,12],"beltCheck":[96000,48,24000,12],"cool":[168000,84,120000,60],"brakeFluid":[48000,24]}},
 {"row":{"market":"CA","make":"Nissan","model":"Armada 4WD","engine":"5.6 L · 8 cyl","gear":"A5","drive":"4WD","kind":"","year":2010},"rules":{"oil":[12000,6],"oilSevere":[6000,3],"plug":[169000,0]}},
 {"row":{"market":"CA","make":"Infiniti","model":"M56","engine":"5.6 L · 8 cyl","gear":"AS7","drive":"","kind":"","year":2012},"rules":{"oil":[12000,6],"oilSevere":[6000,3],"air":[48000,24],"cabin":[24000,12],"beltCheck":[96000,48,24000,12],"cool":[168000,84,120000,60],"plug":[168000,0],"brakeFluid":[48000,24]}},
 {"row":{"market":"CA","make":"Infiniti","model":"M56","engine":"5.6 L · 8 cyl","gear":"AS7","drive":"","kind":"","year":2013},"rules":{"oil":[12000,6],"oilSevere":[6000,3],"air":[48000,24],"cabin":[24000,12],"beltCheck":[96000,48,24000,12],"cool":[168000,84,120000,60],"plug":[168000,0],"brakeFluid":[48000,24]}},
 {"row":{"market":"CA","make":"Infiniti","model":"M56x","engine":"5.6 L · 8 cyl","gear":"AS7","drive":"","kind":"","year":2012},"rules":{"oil":[12000,6],"oilSevere":[6000,3],"air":[48000,24],"cabin":[24000,12],"beltCheck":[96000,48,24000,12],"cool":[168000,84,120000,60],"plug":[168000,0],"brakeFluid":[48000,24]}},
 {"row":{"market":"CA","make":"Infiniti","model":"M56x","engine":"5.6 L · 8 cyl","gear":"AS7","drive":"","kind":"","year":2013},"rules":{"oil":[12000,6],"oilSevere":[6000,3],"air":[48000,24],"cabin":[24000,12],"beltCheck":[96000,48,24000,12],"cool":[168000,84,120000,60],"plug":[168000,0],"brakeFluid":[48000,24]}},
 {"row":{"market":"CA","make":"Infiniti","model":"QX56 4WD","engine":"5.6 L · 8 cyl","gear":"AS7","drive":"4WD","kind":"","year":2013},"rules":{"oil":[12000,6],"oilSevere":[6000,3],"air":[48000,24],"cabin":[24000,12],"beltCheck":[96000,48,24000,12],"cool":[168000,84,120000,60],"plug":[168000,0],"brakeFluid":[48000,24]}},
 {"row":{"market":"CA","make":"Nissan","model":"LEAF","engine":"BEV · 80 kW","gear":"A1","drive":"","kind":"BEV","year":2012},"rules":{"brakeFluid":[48000,24],"cabin":[24000,12],"brakes":[24000,12]}},
 {"row":{"market":"CA","make":"Nissan","model":"Quest","engine":"3.5 L · 6 cyl","gear":"AV","drive":"","kind":"","year":2015},"rules":{"oil":[8000,6],"air":[48000,36],"plug":[168000,0],"cool":[168000,84,120000,60]}},
 {"row":{"market":"CA","make":"Infiniti","model":"Q70","engine":"3.7 L · 6 cyl","gear":"AS7","drive":"","kind":"","year":2014},"rules":{"oil":[8000,6],"air":[48000,36],"plug":[168000,0],"cool":[168000,84,120000,60]}},
 {"row":{"market":"CA","make":"Infiniti","model":"Q70","engine":"5.6 L · 8 cyl","gear":"AS7","drive":"","kind":"","year":2014},"rules":{"oil":[8000,6],"air":[48000,36],"plug":[168000,0],"cool":[168000,84,120000,60]}},
 {"row":{"market":"CA","make":"Infiniti","model":"Q70 AWD","engine":"3.7 L · 6 cyl","gear":"AS7","drive":"AWD","kind":"","year":2014},"rules":{"oil":[8000,6],"air":[48000,36],"plug":[168000,0],"cool":[168000,84,120000,60]}},
 {"row":{"market":"CA","make":"Infiniti","model":"Q70 AWD","engine":"5.6 L · 8 cyl","gear":"AS7","drive":"AWD","kind":"","year":2014},"rules":{"oil":[8000,6],"air":[48000,36],"plug":[168000,0],"cool":[168000,84,120000,60]}},
 {"row":{"market":"CA","make":"Infiniti","model":"Q70 Hybrid","engine":"3.5 L · 6 cyl · HEV","gear":"AS7","drive":"","kind":"HEV","year":2017},"rules":{"oil":[8000,6],"air":[48000,36],"plug":[168000,0],"rotate":[8000,0],"cool":[168000,84,120000,60],"inverter":[200000,180,120000,60],"brakeFluid":[16000,12],"brakes":[8000,6],"cabin":[24000,18]}},
 {"row":{"market":"CA","make":"Infiniti","model":"QX60 Hybrid AWD","engine":"2.5 L · 4 cyl · HEV","gear":"AV","drive":"AWD","kind":"HEV","year":2015},"rules":{"air":[48000,36],"beltCheck":[64000,48,16000,12],"cabin":[24000,18],"inverter":[200000,180,120000,60],"oil":[8000,6],"plug":[168000,126],"rotate":[8000,0]}},
 {"row":{"market":"CA","make":"Infiniti","model":"Q50S Red Sport AWD","engine":"3.0 L · 6 cyl","gear":"AS7","drive":"AWD","kind":"","year":2017},"rules":{"oil":[16000,12]}},
 {"row":{"market":"CA","make":"Infiniti","model":"QX60 Hybrid AWD","engine":"2.5 L · 4 cyl · HEV","gear":"AV7","drive":"AWD","kind":"HEV","year":2017},"rules":{"oil":[8000,6],"air":[48000,36],"plug":[168000,0],"rotate":[8000,0],"cool":[168000,84,120000,60],"inverter":[200000,180,120000,60],"brakeFluid":[16000,12],"brakes":[8000,6],"cabin":[24000,18],"beltCheck":[64000,48,16000,12]}},
 {"row":{"market":"CA","make":"Infiniti","model":"Q60S Red Sport AWD","engine":"3.0 L · 6 cyl","gear":"AS7","drive":"AWD","kind":"","year":2017},"rules":{"air":[48000,36],"brakeFluid":[32000,24],"cabin":[24000,18],"cool":[168000,84,120000,60],"oil":[16000,12],"plug":[168000,0]}},
 {"row":{"market":"US","make":"Infiniti","model":"QX60 Hybrid AWD","engine":"2.5 L · 4 cyl · Supercharged · HEV","gear":"Automatic (AV-S7)","drive":"AWD","kind":"HEV","year":2017},"rules":{"oil":[5000,6],"air":[30000,36],"plug":[105000,0],"rotate":[5000,0],"cool":[105000,84,75000,60],"inverter":[125000,180,75000,60],"brakeFluid":[20000,24],"brakes":[10000,12],"cabin":[15000,18],"beltCheck":[40000,48,10000,12]}},
 {"row":{"market":"US","make":"Infiniti","model":"QX60 Hybrid FWD","engine":"2.5 L · 4 cyl · Supercharged · HEV","gear":"Automatic (AV-S7)","drive":"FWD","kind":"HEV","year":2017},"rules":{"oil":[5000,6],"air":[30000,36],"plug":[105000,0],"rotate":[5000,0],"cool":[105000,84,75000,60],"inverter":[125000,180,75000,60],"brakeFluid":[20000,24],"brakes":[10000,12],"cabin":[15000,18],"beltCheck":[40000,48,10000,12]}},
 {"row":{"market":"US","make":"Mitsubishi","model":"Eclipse","engine":"2.4 L · 4 cyl","gear":"Automatic (S4)","drive":"FWD","kind":"","year":2005},"rules":{"oil":[7500,6],"cool":[60000,48,30000,24]}},
 {"row":{"market":"US","make":"Mitsubishi","model":"Montero","engine":"3.8 L · 6 cyl","gear":"Automatic (S5)","drive":"RWD","kind":"","year":2006},"rules":{"oil":[7500,6]}},
 {"row":{"market":"US","make":"Mitsubishi","model":"Eclipse Spyder","engine":"2.4 L · 4 cyl","gear":"Automatic (S4)","drive":"FWD","kind":"","year":2007},"rules":{"oilSevere":[3750,3]}},
 {"row":{"market":"US","make":"Mitsubishi","model":"Lancer","engine":"2.0 L · 4 cyl","gear":"Manual 5-spd","drive":"FWD","kind":"","year":2008},"rules":{"oil":[7500,6]}},
 {"row":{"market":"US","make":"Mitsubishi","model":"Raider Pickup 2WD","engine":"3.7 L · 6 cyl","gear":"Automatic 4-spd","drive":"RWD","kind":"","year":2009},"rules":{"air":[30000,30]}},
 {"row":{"market":"US","make":"Mitsubishi","model":"Raider Pickup 4WD","engine":"3.7 L · 6 cyl","gear":"Automatic 4-spd","drive":"AWD","kind":"","year":2007},"rules":{"oil":[6000,6]}},
 {"row":{"market":"US","make":"Mitsubishi","model":"Lancer Evolution","engine":"2.0 L · 4 cyl · Turbo","gear":"Manual 5-spd","drive":"AWD","kind":"","year":2006},"rules":{"mt":[30000,30],"oilSevere":[3750,4]}},
 {"row":{"market":"US","make":"Mitsubishi","model":"Outlander Sport 4WD","engine":"2.0 L · 4 cyl","gear":"Automatic (AV-S6)","drive":"4WD","kind":"","year":2011},"rules":{"cool":[120000,96,90000,72]}},
 {"row":{"market":"US","make":"Mitsubishi","model":"Eclipse","engine":"2.4 L · 4 cyl","gear":"Automatic (S4)","drive":"FWD","kind":"","year":2011},"rules":{"cool":[60000,48,30000,24]}},
 {"row":{"market":"US","make":"Mitsubishi","model":"Eclipse","engine":"2.4 L · 4 cyl","gear":"Automatic (S4)","drive":"FWD","kind":"","year":2010},"rules":{"plug":[105000,84]}},
 {"row":{"market":"CA","make":"Mazda","model":"MX-5 Miata","engine":"1.8 L · 4 cyl","gear":"A4","drive":"","kind":"","year":2005},"rules":{"oil":[8000,4],"plug":[48000,24],"cool":[96000,48,0,24]}},
 {"row":{"market":"CA","make":"Mazda","model":"Mazdaspeed MX-5 Turbo","engine":"1.8 L · 4 cyl · Turbo","gear":"M6","drive":"","kind":"","year":2005},"rules":{"oil":[5000,3],"plug":[160000,0],"cool":[96000,48,0,24]}},
 {"row":{"market":"CA","make":"Mazda","model":"Tribute 4X4","engine":"2.3 L · 4 cyl","gear":"A4","drive":"4WD","kind":"","year":2005},"rules":{"oil":[8000,4],"plug":[120000,0],"cool":[160000,60,80000,36]}},
 {"row":{"market":"CA","make":"Suzuki","model":"Aerio","engine":"2.3 L · 4 cyl","gear":"A4","drive":"","kind":"","year":2007},"rules":{"oil":[12500,7.5],"plug":[100000,60],"cool":[50000,30],"brakeFluid":[100000,60]}},
 {"row":{"market":"CA","make":"Mazda","model":"Mazda5 Wagon","engine":"2.3 L · 4 cyl","gear":"AS4","drive":"","kind":"","year":2006},"rules":{"oil":[8000,4],"plug":[120000,0],"cool":[192000,120,96000,60]}},
 {"row":{"market":"CA","make":"Suzuki","model":"Grand Vitara 4X4","engine":"2.7 L · 6 cyl","gear":"A5","drive":"4WD","kind":"","year":2007},"rules":{"oil":[12500,7.5],"plug":[100000,60],"cool":[50000,30],"brakeFluid":[100000,60]}},
 {"row":{"market":"CA","make":"Suzuki","model":"Grand Vitara 4X4","engine":"2.7 L · 6 cyl","gear":"A5","drive":"4WD","kind":"","year":2008},"rules":{"oil":[12500,7.5],"plug":[100000,60],"cool":[50000,30],"brakeFluid":[100000,60]}},
 {"row":{"market":"CA","make":"Suzuki","model":"SX4","engine":"2.0 L · 4 cyl","gear":"A4","drive":"","kind":"","year":2008},"rules":{"oil":[12500,7.5],"plug":[100000,60],"cool":[50000,30],"brakeFluid":[100000,60]}},
 {"row":{"market":"CA","make":"Suzuki","model":"SX4","engine":"2.0 L · 4 cyl","gear":"A4","drive":"","kind":"","year":2009},"rules":{"oil":[12500,7.5],"plug":[100000,60]}},
 {"row":{"market":"CA","make":"Suzuki","model":"SX4 JX","engine":"2.0 L · 4 cyl","gear":"A4","drive":"","kind":"","year":2008},"rules":{"oil":[12500,7.5],"plug":[100000,60],"cool":[50000,30],"brakeFluid":[100000,60]}},
 {"row":{"market":"CA","make":"Suzuki","model":"SX4 JX","engine":"2.0 L · 4 cyl","gear":"A4","drive":"","kind":"","year":2009},"rules":{"oil":[12500,7.5],"plug":[100000,60]}},
 {"row":{"market":"CA","make":"Suzuki","model":"SX4 JX/JLX AWD","engine":"2.0 L · 4 cyl","gear":"A4","drive":"AWD","kind":"","year":2008},"rules":{"oil":[12500,7.5],"plug":[100000,60],"cool":[50000,30],"brakeFluid":[100000,60]}},
 {"row":{"market":"CA","make":"Mazda","model":"CX-7 4X4 Turbo","engine":"2.3 L · 4 cyl · Turbo","gear":"AS6","drive":"4WD","kind":"","year":2008},"rules":{"oil":[8000,4],"plug":[120000,0],"cool":[192000,120,96000,60]}},
 {"row":{"market":"CA","make":"Mazda","model":"CX-9 4X4","engine":"3.7 L · 6 cyl","gear":"AS6","drive":"4WD","kind":"","year":2008},"rules":{"oil":[8000,4],"plug":[160000,0],"cool":[192000,120,96000,60]}},
 {"row":{"market":"CA","make":"Suzuki","model":"SX4 Sedan","engine":"2.0 L · 4 cyl","gear":"A4","drive":"","kind":"","year":2008},"rules":{"oil":[12500,7.5],"plug":[100000,60],"cool":[50000,30],"brakeFluid":[100000,60]}},
 {"row":{"market":"CA","make":"Suzuki","model":"SX4 Sedan","engine":"2.0 L · 4 cyl","gear":"A4","drive":"","kind":"","year":2009},"rules":{"oil":[12500,7.5],"plug":[100000,60]}},
 {"row":{"market":"CA","make":"Suzuki","model":"SX4 Sedan Sport","engine":"2.0 L · 4 cyl","gear":"A4","drive":"","kind":"","year":2008},"rules":{"oil":[12500,7.5],"plug":[100000,60],"cool":[50000,30],"brakeFluid":[100000,60]}},
 {"row":{"market":"CA","make":"Suzuki","model":"SX4 Sedan Sport","engine":"2.0 L · 4 cyl","gear":"A4","drive":"","kind":"","year":2009},"rules":{"oil":[12500,7.5],"plug":[100000,60]}},
 {"row":{"market":"CA","make":"Suzuki","model":"SX4 AWD","engine":"2.0 L · 4 cyl","gear":"A4","drive":"AWD","kind":"","year":2009},"rules":{"oil":[12500,7.5],"plug":[100000,60]}},
 {"row":{"market":"CA","make":"Mazda","model":"Tribute 4X4 FFV","engine":"3.0 L · 6 cyl","gear":"A6","drive":"4WD","kind":"","year":2010},"rules":{"oil":[8000,4],"plug":[120000,0],"cool":[160000,72,80000,36]}},
 {"row":{"market":"CA","make":"Mazda","model":"Tribute FFV","engine":"3.0 L · 6 cyl","gear":"A6","drive":"","kind":"","year":2010},"rules":{"oil":[8000,4],"plug":[120000,0],"cool":[160000,72,80000,36]}},
 {"row":{"market":"CA","make":"Mazda","model":"Mazda3 DI 4-Door","engine":"2.0 L · 4 cyl","gear":"AS6","drive":"","kind":"","year":2012},"rules":{"oil":[8000,4],"plug":[120000,0],"cool":[192000,120,96000,60]}},
 {"row":{"market":"CA","make":"Mazda","model":"Mazda3 DI 5-Door","engine":"2.0 L · 4 cyl","gear":"AS6","drive":"","kind":"","year":2012},"rules":{"oil":[8000,4],"plug":[120000,0],"cool":[192000,120,96000,60]}},
 {"row":{"market":"CA","make":"Mazda","model":"Mazda3 L5X","engine":"2.5 L · 4 cyl","gear":"AS5","drive":"","kind":"","year":2013},"rules":{"oil":[8000,4],"plug":[120000,0],"cool":[192000,120,96000,60]}},
 {"row":{"market":"CA","make":"Mazda","model":"Mazda3 LFX","engine":"2.0 L · 4 cyl","gear":"AS5","drive":"","kind":"","year":2013},"rules":{"oil":[8000,4],"plug":[120000,0],"cool":[192000,120,96000,60]}},
 {"row":{"market":"CA","make":"Mazda","model":"Mazda6 (i-ELOOP)","engine":"2.5 L · 4 cyl","gear":"AS6","drive":"","kind":"","year":2014},"rules":{"oil":[8000,4],"plug":[120000,0],"cool":[192000,120,96000,60]}},
 {"row":{"market":"CA","make":"Mazda","model":"CX-5 (SIL)","engine":"2.0 L · 4 cyl","gear":"M6","drive":"","kind":"","year":2016},"rules":{"oil":[8000,4],"plug":[120000,0],"cool":[192000,120,96000,60]}},
 {"row":{"market":"CA","make":"Mazda","model":"MX-5 (SIL)","engine":"2.0 L · 4 cyl","gear":"M6","drive":"","kind":"","year":2016},"rules":{"oil":[8000,4],"plug":[120000,0],"cool":[192000,120,96000,60]}},
 {"row":{"market":"CA","make":"Mazda","model":"MX-5 (SIL)","engine":"2.0 L · 4 cyl","gear":"M6","drive":"","kind":"","year":2026},"rules":{"cool":[192000,120,96000,60],"plug":[120000,0],"oil":[8000,6]}},
 {"row":{"market":"CA","make":"Mazda","model":"Mazda6 (SIL)","engine":"2.5 L · 4 cyl","gear":"M6","drive":"","kind":"","year":2016},"rules":{"oil":[8000,4],"plug":[120000,0],"cool":[192000,120,96000,60]}},
 {"row":{"market":"CA","make":"Mazda","model":"CX-5 (Cylinder Deactivation)","engine":"2.5 L · 4 cyl","gear":"AS6","drive":"","kind":"","year":2018},"rules":{"oil":[8000,6],"plug":[120000,0],"cool":[192000,120,96000,60]}},
 {"row":{"market":"CA","make":"Mazda","model":"CX-5 Diesel 4WD","engine":"2.2 L · 4 cyl · Diesel","gear":"AS6","drive":"4WD","kind":"Diesel","year":2019},"rules":{"oil":[8000,6],"cool":[192000,120,96000,60]}},
 {"row":{"market":"CA","make":"Mazda","model":"CX-3 (SIL)","engine":"2.0 L · 4 cyl","gear":"M6","drive":"","kind":"","year":2020},"rules":{"oil":[8000,6],"plug":[120000,0],"cool":[192000,120,96000,60]}},
 {"row":{"market":"CA","make":"Mazda","model":"CX-50 4WD","engine":"2.5 L · 4 cyl","gear":"AS6","drive":"4WD","kind":"","year":2026},"rules":{"oil":[16000,12],"oilSevere":[8000,6],"plug":[120000,0],"cool":[192000,120,96000,60]}},
 {"row":{"market":"CA","make":"Mazda","model":"CX-50 Turbo 4WD","engine":"2.5 L · 4 cyl · Turbo","gear":"AS6","drive":"4WD","kind":"","year":2026},"rules":{"oil":[16000,12],"oilSevere":[8000,6],"plug":[64000,0],"cool":[192000,120,96000,60]}},
 {"row":{"market":"US","make":"Suzuki","model":"Aerio","engine":"2.3 L · 4 cyl","gear":"Automatic 4-spd","drive":"FWD","kind":"","year":2007},"rules":{"oil":[7500,7.5],"plug":[60000,60],"cool":[30000,30],"brakeFluid":[60000,60]}},
 {"row":{"market":"US","make":"Suzuki","model":"Aerio AWD","engine":"2.3 L · 4 cyl","gear":"Automatic 4-spd","drive":"AWD","kind":"","year":2007},"rules":{"oil":[7500,7.5],"plug":[60000,60],"cool":[30000,30],"brakeFluid":[60000,60]}},
 {"row":{"market":"US","make":"Suzuki","model":"Grand Vitara","engine":"2.7 L · 6 cyl","gear":"Automatic 5-spd","drive":"RWD","kind":"","year":2007},"rules":{"oil":[7500,7.5],"plug":[60000,60],"cool":[30000,30],"brakeFluid":[60000,60]}},
 {"row":{"market":"US","make":"Suzuki","model":"Grand Vitara","engine":"2.7 L · 6 cyl","gear":"Automatic 5-spd","drive":"RWD","kind":"","year":2008},"rules":{"oil":[7500,7.5],"plug":[60000,60],"cool":[30000,30],"brakeFluid":[60000,60]}},
 {"row":{"market":"US","make":"Suzuki","model":"Grand Vitara AWD","engine":"2.7 L · 6 cyl","gear":"Automatic 5-spd","drive":"AWD","kind":"","year":2008},"rules":{"oil":[7500,7.5],"plug":[60000,60],"cool":[30000,30],"brakeFluid":[60000,60]}},
 {"row":{"market":"US","make":"Suzuki","model":"Grand Vitara 4WD","engine":"2.7 L · 6 cyl","gear":"Automatic 5-spd","drive":"AWD","kind":"","year":2007},"rules":{"oil":[7500,7.5],"plug":[60000,60],"cool":[30000,30],"brakeFluid":[60000,60]}},
 {"row":{"market":"US","make":"Suzuki","model":"SX4","engine":"2.0 L · 4 cyl","gear":"Automatic 4-spd","drive":"FWD","kind":"","year":2008},"rules":{"oil":[7500,7.5],"plug":[60000,60],"cool":[30000,30],"brakeFluid":[60000,60]}},
 {"row":{"market":"US","make":"Suzuki","model":"SX4","engine":"2.0 L · 4 cyl","gear":"Automatic 4-spd","drive":"FWD","kind":"","year":2009},"rules":{"oil":[7500,7.5],"plug":[60000,60]}},
 {"row":{"market":"US","make":"Suzuki","model":"SX4 AWD","engine":"2.0 L · 4 cyl","gear":"Automatic 4-spd","drive":"AWD","kind":"","year":2008},"rules":{"oil":[7500,7.5],"plug":[60000,60],"cool":[30000,30],"brakeFluid":[60000,60]}},
 {"row":{"market":"US","make":"Suzuki","model":"SX4 AWD","engine":"2.0 L · 4 cyl","gear":"Automatic 4-spd","drive":"AWD","kind":"","year":2009},"rules":{"oil":[7500,7.5],"plug":[60000,60]}},
 {"row":{"market":"US","make":"Mazda","model":"Speed 3","engine":"2.3 L · 4 cyl · Turbo","gear":"Manual 6-spd","drive":"FWD","kind":"","year":2008},"rules":{"oil":[7500,6],"oilSevere":[5000,4]}},
 {"row":{"market":"US","make":"Suzuki","model":"SX4 Sedan","engine":"2.0 L · 4 cyl","gear":"Automatic 4-spd","drive":"FWD","kind":"","year":2008},"rules":{"oil":[7500,7.5],"plug":[60000,60],"cool":[30000,30],"brakeFluid":[60000,60]}},
 {"row":{"market":"US","make":"Suzuki","model":"SX4 Sedan","engine":"2.0 L · 4 cyl","gear":"Automatic 4-spd","drive":"FWD","kind":"","year":2009},"rules":{"oil":[7500,7.5],"plug":[60000,60]}},
 {"row":{"market":"US","make":"Scion","model":"xD","engine":"1.8 L · 4 cyl","gear":"Automatic 4-spd","drive":"FWD","kind":"","year":2013},"rules":{"oil":[10000,12],"oilSevere":[5000,6],"plug":[120000,144],"cool":[100000,120,50000,60]}},
 {"row":{"market":"US","make":"Suzuki","model":"Grand Vitara","engine":"2.4 L · 4 cyl","gear":"Automatic 4-spd","drive":"RWD","kind":"","year":2009},"rules":{"oil":[7500,7.5],"plug":[60000,60]}},
 {"row":{"market":"US","make":"Suzuki","model":"Grand Vitara","engine":"3.2 L · 6 cyl","gear":"Automatic 5-spd","drive":"RWD","kind":"","year":2009},"rules":{"oil":[7500,7.5],"plug":[60000,60]}},
 {"row":{"market":"US","make":"Suzuki","model":"Grand Vitara 4WD","engine":"2.4 L · 4 cyl","gear":"Automatic 4-spd","drive":"AWD","kind":"","year":2009},"rules":{"oil":[7500,7.5],"plug":[60000,60]}},
 {"row":{"market":"US","make":"Suzuki","model":"Grand Vitara 4WD","engine":"3.2 L · 6 cyl","gear":"Automatic 5-spd","drive":"AWD","kind":"","year":2009},"rules":{"oil":[7500,7.5],"plug":[60000,60]}},
 {"row":{"market":"US","make":"Suzuki","model":"SX4 Sport","engine":"2.0 L · 4 cyl","gear":"Automatic 4-spd","drive":"FWD","kind":"","year":2009},"rules":{"oil":[7500,7.5],"plug":[60000,60]}},
 {"row":{"market":"US","make":"Suzuki","model":"Kizashi","engine":"2.4 L · 4 cyl","gear":"Automatic (variable gear ratios)","drive":"FWD","kind":"","year":2010},"rules":{"oil":[7500,7.5],"plug":[60000,60],"brakeFluid":[60000,60]}},
 {"row":{"market":"US","make":"Suzuki","model":"Kizashi AWD","engine":"2.4 L · 4 cyl","gear":"Automatic (variable gear ratios)","drive":"AWD","kind":"","year":2010},"rules":{"oil":[7500,7.5],"plug":[60000,60],"brakeFluid":[60000,60]}},
 {"row":{"market":"US","make":"Suzuki","model":"Kizashi S","engine":"2.4 L · 4 cyl","gear":"Automatic (variable gear ratios)","drive":"FWD","kind":"","year":2010},"rules":{"oil":[7500,7.5],"plug":[60000,60],"brakeFluid":[60000,60]}},
 {"row":{"market":"US","make":"Suzuki","model":"Kizashi S AWD","engine":"2.4 L · 4 cyl","gear":"Automatic (variable gear ratios)","drive":"AWD","kind":"","year":2010},"rules":{"oil":[7500,7.5],"plug":[60000,60],"brakeFluid":[60000,60]}},
 {"row":{"market":"US","make":"Suzuki","model":"SX4","engine":"2.0 L · 4 cyl","gear":"Automatic (variable gear ratios)","drive":"FWD","kind":"","year":2010},"rules":{"oil":[7500,7.5],"plug":[60000,60],"brakeFluid":[60000,60]}},
 {"row":{"market":"US","make":"Suzuki","model":"SX4 AWD","engine":"2.0 L · 4 cyl","gear":"Automatic (variable gear ratios)","drive":"AWD","kind":"","year":2010},"rules":{"oil":[7500,7.5],"plug":[60000,60],"brakeFluid":[60000,60]}},
 {"row":{"market":"US","make":"Suzuki","model":"SX4 Sedan","engine":"2.0 L · 4 cyl","gear":"Automatic (variable gear ratios)","drive":"FWD","kind":"","year":2010},"rules":{"oil":[7500,7.5],"plug":[60000,60],"brakeFluid":[60000,60]}},
 {"row":{"market":"US","make":"Suzuki","model":"SX4 Sport","engine":"2.0 L · 4 cyl","gear":"Automatic (variable gear ratios)","drive":"FWD","kind":"","year":2010},"rules":{"oil":[7500,7.5],"plug":[60000,60],"brakeFluid":[60000,60]}},
 {"row":{"market":"US","make":"Scion","model":"iQ","engine":"1.3 L · 4 cyl","gear":"Automatic (variable gear ratios)","drive":"FWD","kind":"","year":2013},"rules":{"oil":[10000,12],"oilSevere":[5000,6],"plug":[120000,144],"cool":[100000,120,50000,60]}},
 {"row":{"market":"US","make":"Scion","model":"FR-S","engine":"2.0 L · 4 cyl","gear":"Automatic (S6)","drive":"RWD","kind":"","year":2014},"rules":{"oil":[7500,7.5],"cool":[137500,132,75000,72],"oilSevere":[3750,3.75],"brakeFluid":[30000,30]}},
 {"row":{"market":"US","make":"Scion","model":"FR-S","engine":"2.0 L · 4 cyl","gear":"Automatic (S6)","drive":"RWD","kind":"","year":2015},"rules":{"oil":[7500,7.5],"cool":[137500,132,75000,72],"brakeFluid":[30000,30]}},
 {"row":{"market":"US","make":"Scion","model":"FR-S","engine":"2.0 L · 4 cyl","gear":"Automatic (S6)","drive":"RWD","kind":"","year":2016},"rules":{"oil":[7500,7.5],"cool":[137500,132,75000,72],"oilSevere":[3750,3.75],"brakeFluid":[30000,30]}},
 {"row":{"market":"US","make":"Scion","model":"tC","engine":"2.5 L · 4 cyl","gear":"Automatic (S6)","drive":"FWD","kind":"","year":2013},"rules":{"oil":[10000,12],"oilSevere":[5000,6],"plug":[120000,144],"cool":[100000,120,50000,60]}},
 {"row":{"market":"US","make":"Toyota","model":"86","engine":"2.0 L · 4 cyl","gear":"Automatic (S6)","drive":"RWD","kind":"","year":2017},"rules":{"oil":[7500,7.5],"cool":[135000,132,75000,72],"oilSevere":[3750,3.75],"brakeFluid":[30000,30]}},
 {"row":{"market":"US","make":"Toyota","model":"86","engine":"2.0 L · 4 cyl","gear":"Automatic (S6)","drive":"RWD","kind":"","year":2018},"rules":{"oil":[7500,7.5],"cool":[135000,132,75000,72],"oilSevere":[3750,3.75],"brakeFluid":[30000,30]}},
 {"row":{"market":"US","make":"Toyota","model":"86","engine":"2.0 L · 4 cyl","gear":"Automatic (S6)","drive":"RWD","kind":"","year":2020},"rules":{"oil":[7500,7.5],"cool":[135000,132,75000,72],"oilSevere":[3750,3.75]}},
 {"row":{"market":"US","make":"Toyota","model":"Yaris iA","engine":"1.5 L · 4 cyl","gear":"Automatic (S6)","drive":"FWD","kind":"","year":2017},"rules":{"oil":[7500,6]}},
 {"row":{"market":"US","make":"Toyota","model":"Yaris iA","engine":"1.5 L · 4 cyl","gear":"Automatic (S6)","drive":"FWD","kind":"","year":2018},"rules":{"oil":[7500,6],"oilSevere":[5000,4]}},
 {"row":{"market":"US","make":"Mazda","model":"CX-5 2WD","engine":"2.2 L · 4 cyl · Turbo · Diesel","gear":"Automatic (S6)","drive":"FWD","kind":"Diesel","year":2019},"rules":{"oil":[7500,12],"oilSevere":[5000,6],"cool":[120000,120,60000,60]}},
 {"row":{"market":"US","make":"Mazda","model":"CX-5 4WD","engine":"2.2 L · 4 cyl · Turbo · Diesel","gear":"Automatic (S6)","drive":"4WD","kind":"Diesel","year":2019},"rules":{"oil":[7500,12],"oilSevere":[5000,6],"cool":[120000,120,60000,60]}},
 {"row":{"market":"US","make":"Toyota","model":"GR Supra","engine":"3.0 L · 6 cyl · Turbo","gear":"Automatic (S8)","drive":"RWD","kind":"","year":2020},"rules":{"oil":[10000,12],"plug":[40000,48],"brakeFluid":[30000,36,20000,24]}},
 {"row":{"market":"US","make":"Toyota","model":"GR Supra","engine":"3.0 L · 6 cyl · Turbo","gear":"Automatic (S8)","drive":"RWD","kind":"","year":2021},"rules":{"oil":[10000,12],"plug":[40000,48],"brakeFluid":[30000,36,20000,24]}},
 {"row":{"market":"US","make":"Toyota","model":"GR Supra","engine":"3.0 L · 6 cyl · Turbo","gear":"Automatic (S8)","drive":"RWD","kind":"","year":2022},"rules":{"oil":[10000,12],"plug":[40000,48],"brakeFluid":[30000,36,20000,24]}},
 {"row":{"market":"US","make":"Toyota","model":"GR Supra","engine":"3.0 L · 6 cyl · Turbo","gear":"Automatic (S8)","drive":"RWD","kind":"","year":2023},"rules":{"oil":[10000,12],"plug":[40000,48],"brakeFluid":[30000,36,20000,24]}},
 {"row":{"market":"US","make":"Toyota","model":"GR Supra","engine":"3.0 L · 6 cyl · Turbo","gear":"Automatic (S8)","drive":"RWD","kind":"","year":2024},"rules":{"oil":[10000,12],"plug":[40000,48],"brakeFluid":[30000,36,20000,24]}},
 {"row":{"market":"US","make":"Toyota","model":"GR Supra","engine":"2.0 L · 4 cyl · Turbo","gear":"Automatic (S8)","drive":"RWD","kind":"","year":2021},"rules":{"oil":[10000,12],"plug":[40000,48],"brakeFluid":[30000,36,20000,24]}},
 {"row":{"market":"US","make":"Toyota","model":"GR Supra","engine":"2.0 L · 4 cyl · Turbo","gear":"Automatic (S8)","drive":"RWD","kind":"","year":2022},"rules":{"oil":[10000,12],"plug":[40000,48],"brakeFluid":[30000,36,20000,24]}},
 {"row":{"market":"US","make":"Toyota","model":"GR Supra","engine":"2.0 L · 4 cyl · Turbo","gear":"Automatic (S8)","drive":"RWD","kind":"","year":2023},"rules":{"oil":[10000,12],"plug":[40000,48],"brakeFluid":[30000,36,20000,24]}},
 {"row":{"market":"US","make":"Toyota","model":"GR Supra","engine":"2.0 L · 4 cyl · Turbo","gear":"Automatic (S8)","drive":"RWD","kind":"","year":2024},"rules":{"oil":[10000,12],"plug":[40000,48],"brakeFluid":[30000,36,20000,24]}},
 {"row":{"market":"US","make":"Toyota","model":"GR 86","engine":"2.4 L · 4 cyl","gear":"Automatic (S6)","drive":"RWD","kind":"","year":2022},"rules":{"oil":[7500,7.5],"cool":[135000,132,75000,72],"oilSevere":[3750,7.5]}},
 {"row":{"market":"US","make":"Toyota","model":"GR 86","engine":"2.4 L · 4 cyl","gear":"Automatic (S6)","drive":"RWD","kind":"","year":2023},"rules":{"oil":[7500,7.5],"cool":[135000,132,75000,72],"oilSevere":[3750,3.75]}},
 {"row":{"market":"US","make":"Toyota","model":"GR 86","engine":"2.4 L · 4 cyl","gear":"Automatic (S6)","drive":"RWD","kind":"","year":2027},"rules":{"oil":[7500,6],"cool":[135000,132,75000,72],"oilSevere":[3750,3],"plug":[60000,60]}},
 {"row":{"market":"US","make":"Mazda","model":"CX-50 4WD","engine":"2.5 L · 4 cyl","gear":"Automatic (S6)","drive":"4WD","kind":"","year":2026},"rules":{"oil":[10000,12],"oilSevere":[5000,6],"plug":[75000,0],"cool":[120000,120,60000,60]}},
 {"row":{"market":"US","make":"Mazda","model":"CX-50 4WD","engine":"2.5 L · 4 cyl · Turbo","gear":"Automatic (S6)","drive":"4WD","kind":"","year":2026},"rules":{"oil":[10000,12],"oilSevere":[5000,6],"plug":[40000,0],"cool":[120000,120,60000,60]}},
 {"row":{"market":"CA","make":"Mitsubishi","model":"Outlander 4WD","engine":"2.4 L · 4 cyl","gear":"AV6","drive":"4WD","kind":"","year":2020},"rules":{"oil":[8000,5],"brakeService":[24000,15]}},
 {"row":{"market":"CA","make":"Mitsubishi","model":"Lancer","engine":"2.0 L · 4 cyl","gear":"M5","drive":"","kind":"","year":2011},"rules":{"beltCheck":[8000,5]}},
 {"row":{"market":"CA","make":"Mitsubishi","model":"Lancer Evolution","engine":"2.0 L · 4 cyl","gear":"AM6","drive":"","kind":"","year":2013},"rules":{"oil":[5000,3],"brakeService":[25000,15]}},
 {"row":{"market":"CA","make":"Mitsubishi","model":"RVR","engine":"2.0 L · 4 cyl","gear":"M5","drive":"","kind":"","year":2015},"rules":{"oil":[8000,5]}},
 {"row":{"market":"CA","make":"Mitsubishi","model":"Mirage","engine":"1.2 L · 3 cyl","gear":"AV","drive":"","kind":"","year":2016},"rules":{"airCheck":[16000,10]}},
 {"row":{"market":"CA","make":"Mitsubishi","model":"Eclipse Cross 4WD","engine":"1.5 L · 4 cyl","gear":"AV8","drive":"4WD","kind":"","year":2024},"rules":{"oil":[8000,5]}},
 {"row":{"market":"CA","make":"Mitsubishi","model":"Outlander PHEV AWD","engine":"2.0 L · 4 cyl · PHEV · 60 kW","gear":"A1","drive":"AWD","kind":"PHEV","year":2020},"rules":{"brakeFluid":[56000,35]}},
 {"row":{"market":"CA","make":"Mitsubishi","model":"Outlander PHEV AWD","engine":"2.4 L · 4 cyl · PHEV · 100 kW","gear":"A1","drive":"AWD","kind":"PHEV","year":2023},"rules":{"brakeFluid":[48000,30],"air":[32000,20]}},
 {"row":{"market":"US","make":"Suzuki","model":"Forenza","engine":"2.0 L · 4 cyl","gear":"Automatic 4-spd","drive":"FWD","kind":"","year":2007},"rules":{"oil":[7500,6]}},
 {"row":{"market":"US","make":"Suzuki","model":"Reno","engine":"2.0 L · 4 cyl","gear":"Automatic 4-spd","drive":"FWD","kind":"","year":2008},"rules":{"oilSevere":[3750,3],"cool":[150000,60]}},
 {"row":{"market":"CA","make":"Suzuki","model":"XL7","engine":"3.6 L · 6 cyl","gear":"AS5","drive":"","kind":"","year":2007},"rules":{"oil":[0,10]}},
 {"row":{"market":"US","make":"Suzuki","model":"XL7 AWD","engine":"3.6 L · 6 cyl","gear":"Automatic (S5)","drive":"AWD","kind":"","year":2008},"rules":{"oil":[0,12]}},
 {"row":{"market":"CA","make":"Suzuki","model":"Grand Vitara 4X4","engine":"2.7 L · 6 cyl","gear":"M5","drive":"4WD","kind":"","year":2007},"rules":{"plug":[100000,60],"mt":[50000,30]}},
 {"row":{"market":"US","make":"Suzuki","model":"Grand Vitara AWD","engine":"2.7 L · 6 cyl","gear":"Automatic 5-spd","drive":"AWD","kind":"","year":2008},"rules":{"at":[105000,0]}},
 {"row":{"market":"US","make":"Suzuki","model":"Aerio","engine":"2.3 L · 4 cyl","gear":"Manual 5-spd","drive":"FWD","kind":"","year":2007},"rules":{"cool":[30000,30]}},
 {"row":{"market":"CA","make":"Suzuki","model":"SX4","engine":"2.0 L · 4 cyl","gear":"A4","drive":"","kind":"","year":2008},"rules":{"at":[175000,0]}},
 {"row":{"market":"US","make":"Suzuki","model":"SX4 Sport","engine":"2.0 L · 4 cyl","gear":"Automatic 4-spd","drive":"FWD","kind":"","year":2009},"rules":{"plug":[60000,60]}},
 {"row":{"market":"US","make":"Suzuki","model":"SX4","engine":"2.0 L · 4 cyl","gear":"Automatic (variable gear ratios)","drive":"FWD","kind":"","year":2010},"rules":{"air":[30000,30]}},
 {"row":{"market":"US","make":"Suzuki","model":"Kizashi","engine":"2.4 L · 4 cyl","gear":"Automatic (variable gear ratios)","drive":"FWD","kind":"","year":2010},"rules":{"brakeFluid":[60000,60]}},
 {"row":{"market":"US","make":"Suzuki","model":"Grand Vitara 4WD","engine":"3.2 L · 6 cyl","gear":"Automatic 5-spd","drive":"AWD","kind":"","year":2009},"rules":{"at":[105000,0]}},
 {"row":{"market":"CA","make":"Nissan","model":"Frontier","engine":"2.5 L · 4 cyl","gear":"A5","drive":"","kind":"","year":2012},"rules":{"air":[48000,24],"beltCheck":[96000,48,24000,12],"brakeFluid":[48000,24],"brakes":[24000,12],"cabin":[24000,12],"cool":[168000,84,120000,60],"oil":[12000,6],"oilSevere":[6000,3],"plug":[168000,84],"rotate":[12000,0]}},
 {"row":{"market":"CA","make":"Nissan","model":"Titan","engine":"5.6 L · 8 cyl","gear":"A5","drive":"","kind":"","year":2010},"rules":{"air":[48000,24],"beltCheck":[96000,48,24000,12],"brakes":[24000,12],"cabin":[24000,12],"cool":[96000,48,48000,24],"oil":[12000,6],"oilSevere":[6000,3],"plug":[168000,84],"rotate":[12000,0]}},
 {"row":{"market":"CA","make":"Nissan","model":"370Z","engine":"3.7 L · 6 cyl","gear":"AS7","drive":"","kind":"","year":2017},"rules":{"air":[48000,36],"beltCheck":[64000,48,16000,12],"brakeFluid":[32000,24],"brakes":[16000,12],"cabin":[24000,18],"cool":[168000,84,120000,60],"oil":[8000,6],"plug":[168000,0]}},
 {"row":{"market":"CA","make":"Nissan","model":"Frontier","engine":"4.0 L · 6 cyl","gear":"A5","drive":"","kind":"","year":2012},"rules":{"air":[48000,24],"beltCheck":[96000,48,24000,12],"brakeFluid":[48000,24],"brakes":[24000,12],"cabin":[24000,12],"cool":[168000,84,120000,60],"oil":[12000,6],"oilSevere":[6000,3],"plug":[168000,84],"rotate":[12000,0]}},
 {"row":{"market":"CA","make":"Nissan","model":"GT-R","engine":"3.8 L · 6 cyl","gear":"AM6","drive":"","kind":"","year":2024},"rules":{"air":[50000,0],"beltCheck":[40000,24,20000,12],"brakeFluid":[0,24],"brakes":[20000,12],"cabin":[20000,12],"cool":[40000,24],"oil":[10000,6]}},
 {"row":{"market":"CA","make":"Nissan","model":"NV200 Cargo Van","engine":"2.0 L · 4 cyl","gear":"AV","drive":"","kind":"","year":2018},"rules":{"air":[48000,36],"beltCheck":[64000,48,16000,12],"brakeFluid":[32000,24],"brakes":[16000,12],"cabin":[24000,18],"cool":[168000,84,120000,60],"oil":[8000,6],"plug":[168000,0],"rotate":[8000,0]}},
 {"row":{"market":"US","make":"Nissan","model":"Titan 2WD FFV","engine":"5.6 L · 8 cyl","gear":"Automatic 5-spd","drive":"RWD","kind":"","year":2010},"rules":{"air":[30000,24],"beltCheck":[60000,48,15000,12],"brakes":[15000,12],"cabin":[15000,12],"cool":[60000,48,30000,24],"oil":[3750,3],"plug":[105000,84],"rotate":[7500,0]}},
 {"row":{"market":"US","make":"Nissan","model":"NV200 NYC Taxi","engine":"2.0 L · 4 cyl","gear":"Automatic (variable gear ratios)","drive":"FWD","kind":"","year":2018},"rules":{"air":[30000,36],"beltCheck":[40000,48,10000,12],"brakeFluid":[20000,24],"brakes":[10000,12],"cabin":[15000,18],"cool":[105000,84,75000,60],"oil":[3750,3],"plug":[105000,0],"rotate":[5000,0]}},
 {"row":{"market":"US","make":"Nissan","model":"370Z","engine":"3.7 L · 6 cyl","gear":"Automatic (S7)","drive":"RWD","kind":"","year":2017},"rules":{"air":[30000,36],"beltCheck":[40000,48,10000,12],"brakeFluid":[20000,24],"brakes":[10000,12],"cabin":[15000,18],"cool":[105000,84,75000,60],"oil":[5000,6],"plug":[105000,0]}},
 {"row":{"market":"US","make":"Nissan","model":"NV200 Cargo Van","engine":"2.0 L · 4 cyl","gear":"Automatic (variable gear ratios)","drive":"FWD","kind":"","year":2018},"rules":{"air":[30000,36],"beltCheck":[40000,48,10000,12],"brakeFluid":[20000,24],"brakes":[10000,12],"cabin":[15000,18],"cool":[105000,84,75000,60],"oil":[5000,6],"plug":[105000,0],"rotate":[5000,0]}},
 {"row":{"market":"US","make":"Nissan","model":"Rogue Hybrid AWD","engine":"2.0 L · 4 cyl · HEV","gear":"Automatic (AV-S7)","drive":"AWD","kind":"HEV","year":2018},"rules":{"air":[30000,36],"beltCheck":[40000,48,10000,12],"brakeFluid":[20000,24],"brakes":[10000,12],"cabin":[15000,18],"cool":[105000,84,75000,60],"inverter":[125000,180,75000,60],"oil":[5000,6],"plug":[105000,0],"rotate":[5000,0]}},
 {"row":{"market":"US","make":"Infiniti","model":"Q50 Red Sport","engine":"3.0 L · 6 cyl · Turbo","gear":"Automatic (S7)","drive":"RWD","kind":"","year":2023},"rules":{"air":[30000,36],"brakeFluid":[20000,24],"cabin":[15000,18],"cool":[105000,84,75000,60],"oil":[10000,12],"plug":[105000,126]}},
 {"row":{"market":"US","make":"Nissan","model":"GT-R","engine":"3.8 L · 6 cyl · Turbo","gear":"Automatic (AM-S6)","drive":"AWD","kind":"","year":2024},"rules":{"air":[30000,0],"beltCheck":[24000,24,12000,12],"brakeFluid":[0,24],"brakes":[12000,12],"cabin":[12000,12],"cool":[24000,24],"oil":[6000,6]}},
 {"row":{"market":"US","make":"Nissan","model":"Altima SR","engine":"2.0 L · 4 cyl · Turbo","gear":"Automatic (AV-S8)","drive":"FWD","kind":"","year":2024},"rules":{"air":[30000,48],"beltCheck":[30000,48,7500,12],"brakeFluid":[15000,24],"brakes":[7500,12],"cabin":[11250,18],"cool":[105000,84,75000,60],"oil":[7500,12],"plug":[105000,168],"rotate":[7500,12]}},
 {"row":{"market":"US","make":"Nissan","model":"ARIYA ENG Plus/EVO Plus e-4ORCE 87kWh","engine":"BEV · 160 and 160 AC 3-phase","gear":"Automatic (A1)","drive":"AWD","kind":"BEV","year":2023},"rules":{"brakeFluid":[30000,24],"brakes":[15000,12],"cabin":[15000,12],"rotate":[7500,6]}},
 {"row":{"market":"US","make":"Nissan","model":"ARIYA ENGAGE FWD 63kWh","engine":"BEV · TBD","gear":"Automatic (A1)","drive":"FWD","kind":"BEV","year":2023},"rules":{"brakeFluid":[30000,24],"brakes":[15000,12],"cabin":[15000,12],"rotate":[7500,6]}},
 {"row":{"market":"US","make":"Nissan","model":"Altima SL/SR","engine":"2.5 L · 4 cyl","gear":"Automatic (variable gear ratios)","drive":"FWD","kind":"","year":2024},"rules":{"air":[30000,36],"beltCheck":[30000,48,7500,12],"brakeFluid":[20000,24],"brakes":[10000,12],"cabin":[15000,18,5000,6],"cool":[105000,84,75000,60],"oil":[10000,12],"plug":[105000,126],"rotate":[5000,6]}},
 {"row":{"market":"US","make":"Acura","model":"MDX 4WD","engine":"3.7 L · 6 cyl","gear":"Automatic (S5)","drive":"AWD","kind":"","year":2007},"rules":{"oilLimit":[0,12],"brakeFluid":[0,36]}},
 {"row":{"market":"US","make":"Honda","model":"CR-V 4WD","engine":"2.4 L · 4 cyl","gear":"Automatic 5-spd","drive":"AWD","kind":"","year":2005},"rules":{"oilLimit":[10000,12],"at":[120000,72,90000,60]}},
 {"row":{"market":"CA","make":"Honda","model":"CR-V 4X4","engine":"2.4 L · 4 cyl","gear":"A5","drive":"4WD","kind":"","year":2006},"rules":{"oilLimit":[8000,6]}},
 {"row":{"market":"US","make":"Honda","model":"Civic Hybrid","engine":"1.3 L · 4 cyl · HEV","gear":"Automatic (variable gear ratios)","drive":"FWD","kind":"HEV","year":2005},"rules":{"oilLimit":[10000,12]}},
 {"row":{"market":"CA","make":"Subaru","model":"Forester XT AWD","engine":"2.5 L · 4 cyl","gear":"A4","drive":"AWD","kind":"","year":2005},"rules":{"rotate":[12000,0]}},
 {"row":{"market":"US","make":"Honda","model":"Fit","engine":"1.5 L · 4 cyl","gear":"Automatic (AV-S7)","drive":"FWD","kind":"","year":2017},"rules":{"oilLimit":[0,12]}},
 {"row":{"market":"MX","make":"Acura","model":"RDX ADVANCE","engine":"","gear":"At","drive":"","kind":"","year":2026},"rules":{"visit":[10000,6]}},
 {"row":{"market":"CA","make":"Chevrolet","year":2005,"model":"Corvette","engine":"6.0 L","gear":"M6","drive":"RWD","kind":""},"rules":{"oil":[0,12]}},
 {"row":{"market":"US","make":"Chevrolet","year":2005,"model":"Corvette","engine":"6.0 L","gear":"M6","drive":"RWD","kind":""},"rules":{"oil":[0,12]}},
 {"row":{"market":"CA","make":"Chevrolet","year":2006,"model":"Corvette","engine":"6.0 L","gear":"M6","drive":"RWD","kind":""},"rules":{"oil":[0,12]}},
 {"row":{"market":"US","make":"Chevrolet","year":2006,"model":"Corvette","engine":"6.0 L","gear":"M6","drive":"RWD","kind":""},"rules":{"oil":[0,12]}},
 {"row":{"market":"CA","make":"Chevrolet","year":2007,"model":"Corvette","engine":"6.0 L","gear":"M6","drive":"RWD","kind":""},"rules":{"oil":[0,12]}},
 {"row":{"market":"US","make":"Chevrolet","year":2007,"model":"Corvette","engine":"6.0 L","gear":"M6","drive":"RWD","kind":""},"rules":{"oil":[0,12]}},
 {"row":{"market":"CA","make":"Chevrolet","year":2008,"model":"Corvette","engine":"6.2 L","gear":"M6","drive":"RWD","kind":""},"rules":{"oil":[0,12]}},
 {"row":{"market":"US","make":"Chevrolet","year":2008,"model":"Corvette","engine":"6.2 L","gear":"M6","drive":"RWD","kind":""},"rules":{"oil":[0,12]}},
 {"row":{"market":"CA","make":"Chevrolet","year":2009,"model":"Corvette","engine":"6.2 L","gear":"M6","drive":"RWD","kind":""},"rules":{"oil":[0,12]}},
 {"row":{"market":"US","make":"Chevrolet","year":2009,"model":"Corvette","engine":"6.2 L","gear":"M6","drive":"RWD","kind":""},"rules":{"oil":[0,12]}},
 {"row":{"market":"CA","make":"Chevrolet","year":2010,"model":"Corvette","engine":"6.2 L","gear":"M6","drive":"RWD","kind":""},"rules":{"oil":[0,12]}},
 {"row":{"market":"US","make":"Chevrolet","year":2010,"model":"Corvette","engine":"6.2 L","gear":"M6","drive":"RWD","kind":""},"rules":{"oil":[0,12]}},
 {"row":{"market":"CA","make":"Chevrolet","year":2011,"model":"Corvette","engine":"6.2 L","gear":"M6","drive":"RWD","kind":""},"rules":{"oil":[0,12]}},
 {"row":{"market":"US","make":"Chevrolet","year":2011,"model":"Corvette","engine":"6.2 L","gear":"M6","drive":"RWD","kind":""},"rules":{"oil":[0,12]}},
 {"row":{"market":"CA","make":"Chevrolet","year":2012,"model":"Corvette","engine":"6.2 L","gear":"M6","drive":"RWD","kind":""},"rules":{"oil":[0,12]}},
 {"row":{"market":"US","make":"Chevrolet","year":2012,"model":"Corvette","engine":"6.2 L","gear":"M6","drive":"RWD","kind":""},"rules":{"oil":[0,12]}},
 {"row":{"market":"CA","make":"Chevrolet","year":2013,"model":"Corvette","engine":"6.2 L","gear":"M6","drive":"RWD","kind":""},"rules":{"oil":[0,12]}},
 {"row":{"market":"US","make":"Chevrolet","year":2013,"model":"Corvette","engine":"6.2 L","gear":"M6","drive":"RWD","kind":""},"rules":{"oil":[0,12]}},
 {"row":{"market":"CA","make":"Chevrolet","year":2014,"model":"Corvette","engine":"6.2 L","gear":"M6","drive":"RWD","kind":""},"rules":{"oil":[0,12]}},
 {"row":{"market":"US","make":"Chevrolet","year":2014,"model":"Corvette","engine":"6.2 L","gear":"M6","drive":"RWD","kind":""},"rules":{"oil":[0,12]}},
 {"row":{"market":"CA","make":"Chevrolet","year":2015,"model":"Corvette","engine":"6.2 L","gear":"M6","drive":"RWD","kind":""},"rules":{"oil":[0,12]}},
 {"row":{"market":"US","make":"Chevrolet","year":2015,"model":"Corvette","engine":"6.2 L","gear":"M6","drive":"RWD","kind":""},"rules":{"oil":[0,12]}},
 {"row":{"market":"CA","make":"Chevrolet","year":2016,"model":"Corvette","engine":"6.2 L","gear":"M6","drive":"RWD","kind":""},"rules":{"oil":[0,12]}},
 {"row":{"market":"US","make":"Chevrolet","year":2016,"model":"Corvette","engine":"6.2 L","gear":"M6","drive":"RWD","kind":""},"rules":{"oil":[0,12]}},
 {"row":{"market":"CA","make":"Chevrolet","year":2017,"model":"Corvette","engine":"6.2 L","gear":"M6","drive":"RWD","kind":""},"rules":{"oil":[0,12]}},
 {"row":{"market":"US","make":"Chevrolet","year":2017,"model":"Corvette","engine":"6.2 L","gear":"M6","drive":"RWD","kind":""},"rules":{"oil":[0,12]}},
 {"row":{"market":"CA","make":"Chevrolet","year":2018,"model":"Corvette","engine":"6.2 L","gear":"M6","drive":"RWD","kind":""},"rules":{"oil":[0,12]}},
 {"row":{"market":"US","make":"Chevrolet","year":2018,"model":"Corvette","engine":"6.2 L","gear":"M6","drive":"RWD","kind":""},"rules":{"oil":[0,12]}},
 {"row":{"market":"CA","make":"Chevrolet","year":2019,"model":"Corvette","engine":"6.2 L","gear":"M6","drive":"RWD","kind":""},"rules":{"oil":[0,12],"brakeFluid":[0,36]}},
 {"row":{"market":"US","make":"Chevrolet","year":2019,"model":"Corvette","engine":"6.2 L","gear":"M6","drive":"RWD","kind":""},"rules":{"oil":[0,12],"brakeFluid":[0,36]}},
 {"row":{"market":"CA","make":"Chevrolet","year":2020,"model":"Corvette","engine":"6.2 L","gear":"AM8","drive":"RWD","kind":""},"rules":{"oil":[0,12]}},
 {"row":{"market":"US","make":"Chevrolet","year":2020,"model":"Corvette","engine":"6.2 L","gear":"AM8","drive":"RWD","kind":""},"rules":{"oil":[0,12]}},
 {"row":{"market":"CA","make":"Chevrolet","year":2021,"model":"Corvette","engine":"6.2 L","gear":"AM8","drive":"RWD","kind":""},"rules":{"oil":[0,12]}},
 {"row":{"market":"US","make":"Chevrolet","year":2021,"model":"Corvette","engine":"6.2 L","gear":"AM8","drive":"RWD","kind":""},"rules":{"oil":[0,12]}},
 {"row":{"market":"CA","make":"Chevrolet","year":2022,"model":"Corvette","engine":"6.2 L","gear":"AM8","drive":"RWD","kind":""},"rules":{"oil":[0,12]}},
 {"row":{"market":"US","make":"Chevrolet","year":2022,"model":"Corvette","engine":"6.2 L","gear":"AM8","drive":"RWD","kind":""},"rules":{"oil":[0,12]}},
 {"row":{"market":"CA","make":"Chevrolet","year":2023,"model":"Corvette","engine":"6.2 L","gear":"AM8","drive":"RWD","kind":""},"rules":{"oil":[0,12]}},
 {"row":{"market":"US","make":"Chevrolet","year":2023,"model":"Corvette","engine":"6.2 L","gear":"AM8","drive":"RWD","kind":""},"rules":{"oil":[0,12]}},
 {"row":{"market":"CA","make":"Chevrolet","year":2025,"model":"Corvette","engine":"6.2 L","gear":"AM8","drive":"RWD","kind":""},"rules":{"oil":[0,12],"at":[0,36],"brakeFluid":[0,60]}},
 {"row":{"market":"US","make":"Chevrolet","year":2025,"model":"Corvette","engine":"6.2 L","gear":"AM8","drive":"RWD","kind":""},"rules":{"oil":[0,12],"at":[0,36],"brakeFluid":[0,60]}},
 {"row":{"market":"US","make":"Kia","year":2011,"model":"Sorento","engine":"2.4 L","gear":"Automatic","drive":"FWD","kind":""},"rules":{"oil":[7500,12],"oilSevere":[3750,6],"plug":[100000,120],"cool":[120000,120,30000,24]}},
 {"row":{"market":"US","make":"Kia","year":2011,"model":"Sorento","engine":"3.5 L","gear":"Automatic","drive":"FWD","kind":""},"rules":{"oil":[7500,12],"oilSevere":[3750,6],"plug":[100000,120],"cool":[120000,120,30000,24]}},
 {"row":{"market":"US","make":"Kia","year":2013,"model":"Sorento","engine":"2.4 L","gear":"Automatic","drive":"FWD","kind":""},"rules":{"oil":[7500,12],"oilSevere":[3750,6],"plug":[100000,120],"cool":[120000,120,30000,24]}},
 {"row":{"market":"US","make":"Kia","year":2013,"model":"Sorento","engine":"3.5 L","gear":"Automatic","drive":"FWD","kind":""},"rules":{"oil":[7500,12],"oilSevere":[3750,6],"plug":[100000,120],"cool":[120000,120,30000,24]}},
 {"row":{"market":"US","make":"Kia","year":2016,"model":"Sorento","engine":"2.0 L","gear":"Automatic","drive":"FWD","kind":""},"rules":{"oil":[3000,6,5000,6],"oilSevere":[3000,3]}},
 {"row":{"market":"US","make":"Kia","year":2016,"model":"Sorento","engine":"2.4 L","gear":"Automatic","drive":"FWD","kind":""},"rules":{"oil":[7500,12],"oilSevere":[3750,6]}},
 {"row":{"market":"US","make":"Kia","year":2016,"model":"Sorento","engine":"3.3 L","gear":"Automatic","drive":"FWD","kind":""},"rules":{"oil":[7500,12],"oilSevere":[3750,6]}},
 {"row":{"market":"US","make":"Kia","year":2016,"model":"Soul","engine":"2.0 L","gear":"Automatic","drive":"FWD","kind":""},"rules":{"oil":[7500,12],"oilSevere":[3750,6]}},
 {"row":{"market":"US","make":"Kia","year":2016,"model":"Soul","engine":"1.6 L","gear":"Automatic","drive":"FWD","kind":""},"rules":{"oil":[7500,12],"oilSevere":[3750,6]}},
 {"row":{"market":"CA","make":"Kia","year":2017,"model":"Soul","engine":"2.0 L","gear":"Automatic","drive":"FWD","kind":""},"rules":{"oil":[12000,12],"oilSevere":[6000,6]}},
 {"row":{"market":"US","make":"Kia","year":2020,"model":"Soul","engine":"2.0 L","gear":"Automatic","drive":"FWD","kind":""},"rules":{"oil":[7500,12],"oilSevere":[3750,6],"cool":[120000,120,30000,24],"air":[30000,48],"plug":[97500,0]}},
 {"row":{"market":"US","make":"Kia","year":2020,"model":"Soul","engine":"1.6 L","gear":"Automatic","drive":"FWD","kind":""},"rules":{"oil":[6000,12],"oilSevere":[3750,6],"plug":[42000,0]}},
 {"row":{"market":"US","make":"Kia","year":2023,"model":"Forte","engine":"2.0 L","gear":"Automatic","drive":"FWD","kind":""},"rules":{"oil":[8000,12],"oilSevere":[5000,6],"rotate":[8000,0]}},
 {"row":{"market":"US","make":"Kia","year":2023,"model":"Forte","engine":"1.6 L","gear":"Automatic","drive":"FWD","kind":""},"rules":{"oil":[6000,12],"oilSevere":[3000,6],"rotate":[6000,0],"air":[24000,48],"cabin":[12000,24],"plug":[42000,0],"brakeFluid":[48000,48]}},
 {"row":{"market":"US","make":"Kia","year":2023,"model":"Rio","engine":"1.6 L","gear":"Automatic","drive":"FWD","kind":""},"rules":{"oil":[8000,12],"oilSevere":[5000,6],"rotate":[8000,0],"air":[24000,36],"cabin":[16000,24],"plug":[96000,0],"brakeFluid":[48000,48],"cool":[120000,120,24000,24]}},
 {"row":{"market":"US","make":"Kia","year":2014,"model":"Optima","engine":"2.0 L","gear":"Automatic","drive":"FWD","kind":""},"rules":{"oil":[3000,6,5000,6],"oilSevere":[3000,3]}},
 {"row":{"market":"US","make":"Kia","year":2014,"model":"Optima","engine":"2.4 L","gear":"Automatic","drive":"FWD","kind":""},"rules":{"oil":[7500,12],"oilSevere":[3750,6]}},
 {"row":{"market":"US","make":"Kia","year":2016,"model":"Optima","engine":"2.0 L","gear":"Automatic","drive":"FWD","kind":""},"rules":{"oil":[3000,6,5000,6],"oilSevere":[3000,3]}},
 {"row":{"market":"US","make":"Kia","year":2016,"model":"Optima","engine":"2.4 L","gear":"Automatic","drive":"FWD","kind":""},"rules":{"oil":[7500,12],"oilSevere":[3750,6]}},
 {"row":{"market":"US","make":"Kia","year":2016,"model":"Optima","engine":"1.6 L","gear":"Automatic","drive":"FWD","kind":""},"rules":{"oil":[3000,6,5000,6],"oilSevere":[3000,3]}},
 {"row":{"market":"CA","make":"Kia","year":2014,"model":"Cadenza","engine":"3.3 L","gear":"Automatic","drive":"FWD","kind":""},"rules":{"oil":[12000,12],"oilSevere":[6000,6]}},
 {"row":{"market":"US","make":"Kia","year":2016,"model":"Cadenza","engine":"3.3 L","gear":"Automatic","drive":"FWD","kind":""},"rules":{"oil":[7500,12],"oilSevere":[3750,6]}},
 {"row":{"market":"US","make":"Kia","year":2023,"model":"Stinger","engine":"2.5 L","gear":"Automatic","drive":"FWD","kind":""},"rules":{"oil":[8000,12],"oilSevere":[5000,6],"rotate":[8000,0],"air":[24000,36],"cabin":[16000,24],"plug":[48000,0],"brakeFluid":[48000,48],"cool":[120000,120,24000,24]}},
 {"row":{"market":"US","make":"Kia","year":2023,"model":"Stinger","engine":"3.3 L","gear":"Automatic","drive":"FWD","kind":""},"rules":{"oil":[6000,12],"oilSevere":[3000,6]}},
 {"row":{"market":"US","make":"Kia","year":2020,"model":"Telluride","engine":"3.8 L","gear":"Automatic","drive":"FWD","kind":""},"rules":{"oil":[7500,12],"oilSevere":[3750,6],"cool":[120000,120,30000,24],"air":[30000,48],"plug":[97500,0]}},
 {"row":{"market":"US","make":"Kia","year":2021,"model":"Telluride","engine":"3.8 L","gear":"Automatic","drive":"FWD","kind":""},"rules":{"oil":[7500,12],"oilSevere":[3750,6],"cool":[120000,120,30000,24],"air":[30000,48],"plug":[97500,0],"cabin":[15000,24]}},
 {"row":{"market":"US","make":"Kia","year":2021,"model":"K5","engine":"1.6 L","gear":"Automatic","drive":"FWD","kind":""},"rules":{"oil":[6000,12],"oilSevere":[3000,6],"air":[24000,48],"plug":[42000,0],"cabin":[15000,24],"rotate":[6000,0],"cool":[120000,120,30000,24]}},
 {"row":{"market":"US","make":"Kia","year":2021,"model":"K5","engine":"2.5 L","gear":"Automatic","drive":"FWD","kind":""},"rules":{"oil":[6000,12],"oilSevere":[3000,6],"air":[24000,48],"plug":[42000,0],"cabin":[15000,24],"rotate":[6000,0],"cool":[120000,120,30000,24]}},
 {"row":{"market":"US","make":"Kia","year":2023,"model":"K5","engine":"1.6 L","gear":"Automatic","drive":"FWD","kind":""},"rules":{"oil":[8000,12],"oilSevere":[5000,6],"rotate":[8000,0],"air":[24000,36],"cabin":[16000,24],"plug":[48000,0],"brakeFluid":[48000,48],"cool":[120000,120,24000,24]}},
 {"row":{"market":"US","make":"Kia","year":2023,"model":"K5","engine":"2.5 L","gear":"Automatic","drive":"FWD","kind":""},"rules":{"oil":[8000,12],"oilSevere":[5000,6],"rotate":[8000,0],"air":[24000,36],"cabin":[16000,24],"plug":[48000,0],"brakeFluid":[48000,48],"cool":[120000,120,24000,24]}},
 {"row":{"market":"US","make":"Kia","year":2024,"model":"K5","engine":"1.6 L","gear":"Automatic","drive":"FWD","kind":""},"rules":{"oil":[8000,12],"oilSevere":[5000,6],"rotate":[8000,0],"air":[24000,36],"cabin":[16000,24],"plug":[48000,0],"brakeFluid":[48000,48],"cool":[120000,120,24000,24]}},
 {"row":{"market":"US","make":"Kia","year":2024,"model":"K5","engine":"2.5 L","gear":"Automatic","drive":"FWD","kind":""},"rules":{"oil":[8000,12],"oilSevere":[5000,6],"rotate":[8000,0],"air":[24000,36],"cabin":[16000,24],"plug":[48000,0],"brakeFluid":[48000,48],"cool":[120000,120,24000,24]}},
 {"row":{"market":"US","make":"Kia","year":2015,"model":"K900","engine":"5.0 L","gear":"Automatic","drive":"FWD","kind":""},"rules":{"oil":[7500,12],"oilSevere":[3750,6]}},
 {"row":{"market":"US","make":"Kia","year":2016,"model":"K900","engine":"5.0 L","gear":"Automatic","drive":"FWD","kind":""},"rules":{"oil":[7500,12],"oilSevere":[3750,6]}},
 {"row":{"market":"US","make":"Kia","year":2016,"model":"K900","engine":"3.8 L","gear":"Automatic","drive":"FWD","kind":""},"rules":{"oil":[7500,12],"oilSevere":[3750,6]}},
 {"row":{"market":"US","make":"Hyundai","year":2017,"model":"Elantra","engine":"2.0 L","gear":"Automatic","drive":"FWD","kind":""},"rules":{"oil":[7500,12]}},
 {"row":{"market":"CA","make":"Hyundai","year":2024,"model":"Elantra","engine":"2.0 L","gear":"Automatic","drive":"FWD","kind":""},"rules":{"oil":[8000,6],"cool":[192000,120,40000,24],"plug":[160000,0]}},
 {"row":{"market":"CA","make":"Hyundai","year":2024,"model":"Elantra","engine":"1.6 L","gear":"Automatic","drive":"FWD","kind":""},"rules":{"oil":[8000,6],"cool":[192000,120,40000,24],"plug":[72000,0]}},
 {"row":{"market":"US","make":"Hyundai","year":2024,"model":"Elantra","engine":"2.0 L","gear":"Automatic","drive":"FWD","kind":""},"rules":{"oil":[8000,12],"oilSevere":[5000,6]}},
 {"row":{"market":"US","make":"Hyundai","year":2024,"model":"Elantra","engine":"1.6 L","gear":"Automatic","drive":"FWD","kind":""},"rules":{"oil":[8000,12],"oilSevere":[5000,6]}},
 {"row":{"market":"US","make":"Hyundai","year":2011,"model":"Accent","engine":"1.6 L","gear":"Automatic","drive":"FWD","kind":""},"rules":{"oil":[7500,12],"oilSevere":[3750,6]}},
 {"row":{"market":"US","make":"Hyundai","year":2009,"model":"Sonata","engine":"2.4 L","gear":"Automatic","drive":"FWD","kind":""},"rules":{"oil":[7500,6],"oilSevere":[3000,3],"cool":[60000,60,25000,24]}},
 {"row":{"market":"US","make":"Hyundai","year":2009,"model":"Sonata","engine":"3.3 L","gear":"Automatic","drive":"FWD","kind":""},"rules":{"oil":[7500,6],"oilSevere":[3000,3],"cool":[60000,60,25000,24]}},
 {"row":{"market":"CA","make":"Hyundai","year":2024,"model":"Sonata","engine":"2.5 L","gear":"Automatic","drive":"FWD","kind":""},"rules":{"oil":[8000,6]}},
 {"row":{"market":"US","make":"Hyundai","year":2010,"model":"Santa Fe","engine":"2.4 L","gear":"Automatic","drive":"FWD","kind":""},"rules":{"oil":[7500,12],"oilSevere":[3750,6],"plug":[100000,120]}},
 {"row":{"market":"US","make":"Hyundai","year":2010,"model":"Santa Fe","engine":"3.5 L","gear":"Automatic","drive":"FWD","kind":""},"rules":{"oil":[7500,12],"oilSevere":[3750,6],"plug":[100000,120]}},
 {"row":{"market":"US","make":"Hyundai","year":2011,"model":"Genesis","engine":"3.8 L","gear":"Automatic","drive":"FWD","kind":""},"rules":{"oil":[7500,12],"oilSevere":[3750,6],"plug":[100000,120]}},
 {"row":{"market":"US","make":"Hyundai","year":2011,"model":"Genesis","engine":"4.6 L","gear":"Automatic","drive":"FWD","kind":""},"rules":{"oil":[7500,12],"oilSevere":[3750,6],"plug":[100000,120]}},
 {"row":{"market":"US","make":"Hyundai","year":2012,"model":"Genesis","engine":"5.0 L","gear":"Automatic","drive":"FWD","kind":""},"rules":{"oil":[7500,12],"oilSevere":[3750,6]}},
 {"row":{"market":"US","make":"Hyundai","year":2012,"model":"Genesis","engine":"3.8 L","gear":"Automatic","drive":"FWD","kind":""},"rules":{"oil":[7500,12],"oilSevere":[3750,6]}},
 {"row":{"market":"US","make":"Hyundai","year":2012,"model":"Genesis","engine":"4.6 L","gear":"Automatic","drive":"FWD","kind":""},"rules":{"oil":[7500,12],"oilSevere":[3750,6]}},
 {"row":{"market":"US","make":"Hyundai","year":2013,"model":"Genesis","engine":"5.0 L","gear":"Automatic","drive":"FWD","kind":""},"rules":{"oil":[7500,12],"oilSevere":[3750,6]}},
 {"row":{"market":"US","make":"Hyundai","year":2013,"model":"Genesis","engine":"3.8 L","gear":"Automatic","drive":"FWD","kind":""},"rules":{"oil":[7500,12],"oilSevere":[3750,6]}},
 {"row":{"market":"US","make":"Hyundai","year":2007,"model":"Entourage","engine":"3.8 L","gear":"Automatic","drive":"FWD","kind":""},"rules":{"oil":[7500,6],"oilSevere":[3000,3]}},
 {"row":{"market":"US","make":"Hyundai","year":2023,"model":"Kona","engine":"2.0 L","gear":"Automatic","drive":"FWD","kind":""},"rules":{"oil":[8000,12],"oilSevere":[5000,6]}},
 {"row":{"market":"US","make":"Hyundai","year":2023,"model":"Kona","engine":"1.6 L","gear":"Automatic","drive":"FWD","kind":""},"rules":{"oil":[8000,12],"oilSevere":[5000,6]}},
 {"row":{"market":"US","make":"Hyundai","year":2025,"model":"Kona","engine":"2.0 L","gear":"Automatic","drive":"FWD","kind":""},"rules":{"oil":[8000,12],"oilSevere":[5000,6]}},
 {"row":{"market":"US","make":"Hyundai","year":2025,"model":"Kona","engine":"1.6 L","gear":"Automatic","drive":"FWD","kind":""},"rules":{"oil":[8000,12],"oilSevere":[5000,6]}},
 {"row":{"market":"US","make":"Hyundai","year":2021,"model":"Palisade","engine":"3.8 L","gear":"Automatic","drive":"FWD","kind":""},"rules":{"oil":[7500,12],"oilSevere":[3750,6],"cool":[120000,120,30000,24],"air":[22500,36],"plug":[97500,0]}},
 {"row":{"market":"CA","make":"Hyundai","year":2022,"model":"Palisade","engine":"3.8 L","gear":"Automatic","drive":"FWD","kind":""},"rules":{"oil":[12000,12],"oilSevere":[8000,6],"plug":[156000,0],"rotate":[12000,0],"cool":[192000,120,48000,24]}},
 {"row":{"market":"CA","make":"Hyundai","year":2023,"model":"Palisade","engine":"3.8 L","gear":"Automatic","drive":"FWD","kind":""},"rules":{"oil":[8000,6]}},
 {"row":{"market":"US","make":"Dodge","year":2011,"model":"DAKOTA","engine":"4.7 L","gear":"A5","drive":"","kind":""},"rules":{"oil":[8000,6]}},
 {"row":{"market":"CA","make":"Dodge","year":2011,"model":"DAKOTA","engine":"4.7 L","gear":"A5","drive":"","kind":""},"rules":{"oil":[13000,6]}},
 {"row":{"market":"US","make":"Dodge","year":2010,"model":"DAKOTA","engine":"4.7 L","gear":"A5","drive":"","kind":""},"rules":{"oil":[6000,6]}},
 {"row":{"market":"US","make":"Dodge","year":2013,"model":"CHARGER SRT8","engine":"6.4 L","gear":"A5","drive":"","kind":""},"rules":{"oil":[6000,6]}},
 {"row":{"market":"CA","make":"Dodge","year":2013,"model":"CHARGER SRT8","engine":"6.4 L","gear":"A5","drive":"","kind":""},"rules":{"oil":[10000,6]}},
 {"row":{"market":"US","make":"Dodge","year":2013,"model":"CHALLENGER SRT8","engine":"6.4 L","gear":"A5","drive":"","kind":""},"rules":{"oil":[6000,6]}},
 {"row":{"market":"CA","make":"Dodge","year":2013,"model":"CHALLENGER SRT8","engine":"6.4 L","gear":"A5","drive":"","kind":""},"rules":{"oil":[10000,6]}},
 {"row":{"market":"US","make":"Dodge","year":2010,"model":"AVENGER","engine":"2.4 L","gear":"A5","drive":"","kind":""},"rules":{"oil":[6000,6]}},
 {"row":{"market":"US","make":"Dodge","year":2011,"model":"AVENGER","engine":"2.4 L","gear":"A5","drive":"","kind":""},"rules":{"oil":[8000,6]}},
 {"row":{"market":"CA","make":"Dodge","year":2011,"model":"AVENGER","engine":"2.4 L","gear":"A5","drive":"","kind":""},"rules":{"oil":[13000,6]}},
 {"row":{"market":"US","make":"Dodge","year":2013,"model":"AVENGER","engine":"2.4 L","gear":"A5","drive":"","kind":""},"rules":{"oil":[10000,12]}},
 {"row":{"market":"CA","make":"Dodge","year":2013,"model":"AVENGER","engine":"2.4 L","gear":"A5","drive":"","kind":""},"rules":{"oil":[16000,12]}},
 {"row":{"market":"US","make":"Dodge","year":2009,"model":"RAM 1500 PICKUP","engine":"4.7 L","gear":"A5","drive":"","kind":""},"rules":{"oil":[6000,6]}},
 {"row":{"market":"CA","make":"Dodge","year":2009,"model":"RAM 1500 PICKUP","engine":"4.7 L","gear":"A5","drive":"","kind":""},"rules":{"oil":[10000,6]}},
 {"row":{"market":"US","make":"Dodge","year":2010,"model":"RAM 1500 PICKUP","engine":"4.7 L","gear":"A5","drive":"","kind":""},"rules":{"oil":[6000,6]}},
 {"row":{"market":"CA","make":"Dodge","year":2010,"model":"RAM 1500 PICKUP","engine":"4.7 L","gear":"A5","drive":"","kind":""},"rules":{"oil":[10000,6]}},
 {"row":{"market":"US","make":"Dodge","year":2009,"model":"CHARGER","engine":"5.7 L","gear":"A5","drive":"","kind":""},"rules":{"oil":[6000,6]}},
 {"row":{"market":"CA","make":"Dodge","year":2009,"model":"CHARGER","engine":"5.7 L","gear":"A5","drive":"","kind":""},"rules":{"oil":[10000,6]}},
 {"row":{"market":"US","make":"Porsche","model":"Boxster","year":2005,"engine":"","gear":"","drive":"","kind":""},"rules":{"plug":[60000,48]}},
 {"row":{"market":"CA","make":"Porsche","model":"911 Turbo","year":2007,"engine":"","gear":"","drive":"","kind":""},"rules":{"plug":[60000,48]}},
 {"row":{"market":"US","make":"Porsche","model":"911 Turbo","year":2008,"engine":"","gear":"","drive":"","kind":""},"rules":{"plug":[24000,48]}},
 {"row":{"market":"CA","make":"Porsche","model":"911 Carrera 4S","year":2014,"engine":"","gear":"","drive":"","kind":""},"rules":{"oil":[15000,12],"plug":[60000,48]}},
 {"row":{"market":"CA","make":"Porsche","model":"Cayenne S Hybrid","year":2011,"engine":"","gear":"","drive":"","kind":"HEV"},"rules":{"oil":[15000,12],"plug":[60000,48]}},
 {"row":{"market":"US","make":"Porsche","model":"Panamera S","year":2014,"engine":"","gear":"","drive":"","kind":""},"rules":{"plug":[30000,48]}},
 {"row":{"market":"CA","make":"Porsche","model":"Panamera S E-Hybrid","engine":"3.0 L · 6 cyl · PHEV · 71 kW","gear":"A8","drive":"","kind":"PHEV","year":2014},"rules":{"plug":[60000,48]}},
 {"row":{"market":"US","make":"Porsche","model":"Cayman","year":2013,"engine":"","gear":"","drive":"","kind":""},"rules":{"oil":[10000,12]}},
 {"row":{"market":"CA","make":"Porsche","model":"911 GT3","year":2010,"engine":"","gear":"","drive":"","kind":""},"rules":{"plug":[40000,48]}},
 {"row":{"market":"US","make":"Mercedes-Benz","model":"EQS 450+","year":2024,"engine":"","gear":"","drive":"","kind":"BEV"},"rules":{"brakeFluid":[20000,24]}},
 {"row":{"market":"US","make":"Mercedes-Benz","model":"B250e","year":2016,"engine":"","gear":"","drive":"","kind":"BEV"},"rules":{"cabin":[20000,24]}},
 {"row":{"market":"CA","make":"Mercedes-Benz","model":"AMG EQE 53 4MATIC+","year":2025,"engine":"","gear":"","drive":"","kind":"BEV"},"rules":{"visit":[30000,24]}},
 {"row":{"market":"CA","make":"Mercedes-Benz","model":"G 63 AMG","year":2015,"engine":"","gear":"","drive":"","kind":""},"rules":{"brakeFluid":[0,12],"air":[60000,48]}},
 {"row":{"market":"CA","make":"Mercedes-Benz","model":"G550","year":2012,"engine":"","gear":"","drive":"","kind":""},"rules":{"oil":[20000,12]}},
 {"row":{"market":"US","make":"Mercedes-Benz","model":"G63 AMG","year":2013,"engine":"","gear":"","drive":"","kind":""},"rules":{"oil":[10000,12]}},
 {"row":{"market":"CA","make":"Nissan","model":"Frontier","year":2019,"engine":"4.0 L · 6 cyl","kind":"","gear":"A5","drive":"4WD"},"rules":{"oil":[8000,6],"plug":[168000,0],"cool":[168000,84,120000,60]}},
 {"row":{"market":"US","make":"Nissan","model":"Frontier","year":2021,"engine":"3.8 L · 6 cyl","kind":"","gear":"A9","drive":"4WD"},"rules":{"oil":[7500,6],"oilSevere":[5000,6],"plug":[105000,84],"air":[30000,24],"brakeFluid":[30000,24],"cabin":[15000,12],"cool":[105000,84,75000,60]}},
 {"row":{"market":"CA","make":"Nissan","model":"Rogue","year":2015,"engine":"2.5 L · 4 cyl","kind":"","gear":"CVT","drive":"AWD"},"rules":{"oil":[8000,6],"plug":[168000,126],"brakeFluid":[32000,24],"cabin":[24000,18],"cool":[168000,84,120000,60]}},
 {"row":{"market":"US","make":"Infiniti","model":"QX60","year":2024,"engine":"3.5 L · 6 cyl","kind":"","gear":"A9","drive":"AWD"},"rules":{"oil":[10000,12],"plug":[105000,126],"air":[30000,36],"brakeFluid":[20000,24],"cabin":[15000,18],"rotate":[10000,12],"cool":[105000,84,75000,60]}},
 {"row":{"market":"CA","make":"Infiniti","model":"QX80","year":2023,"engine":"5.6 L · 8 cyl","kind":"","gear":"A7","drive":"4WD"},"rules":{"oil":[12000,6],"oilSevere":[8000,6]}},
 {"row":{"market":"US","make":"Nissan","model":"Titan XD","year":2019,"engine":"5.6 L · 8 cyl","kind":"","gear":"A7","drive":"4WD"},"rules":{"oil":[5000,6],"air":[30000,36],"brakeFluid":[20000,24],"cabin":[15000,18],"rotate":[5000,0]}},
 {"row":{"market":"US","make":"Nissan","model":"Frontier","year":2007,"engine":"2.5 L · 4 cyl","kind":"","gear":"M5","drive":"RWD"},"rules":{"oil":[7500,6],"oilSevere":[3750,3],"cool":[60000,48,30000,24]}},
 {"row":{"market":"US","make":"Nissan","model":"Titan XD","year":2017,"engine":"5.0 L · 8 cyl","kind":"Diesel","gear":"A6","drive":"4WD"},"rules":{"oil":[10000,12],"oilSevere":[5000,0]}},
 {"row":{"market":"US","make":"Nissan","model":"Titan XD","year":2019,"engine":"5.0 L · 8 cyl","kind":"Diesel","gear":"A6","drive":"4WD"},"rules":{"oil":[10000,12],"oilSevere":[5000,0]}},
 {"row":{"market":"CA","make":"Nissan","model":"Titan XD","year":2016,"engine":"5.0 L · 8 cyl","kind":"Diesel","gear":"A6","drive":"4WD"},"rules":{"oil":[16000,12],"oilSevere":[8000,0]}},
 {"row":{"market":"US","make":"Mitsubishi","model":"i-MiEV","year":2012,"engine":"Electric","kind":"BEV","gear":"A1","drive":"RWD"},"rules":{"brakeFluid":[45000,36],"coolEV":[0,240]}},
 {"row":{"market":"US","make":"Mitsubishi","model":"Outlander","year":2023,"engine":"2.5 L · 4 cyl","kind":"","gear":"CVT","drive":"AWD"},"rules":{"oil":[10000,12],"rotate":[7500,0],"cool":[105000,84,75000,60],"plug":[105000,0],"beltCheck":[40000,48,10000,12],"brakes":[10000,12],"brakeLines":[10000,12],"boots":[10000,12],"kit":[0,12]}},
 {"row":{"market":"US","make":"Mitsubishi","model":"Lancer Evolution","year":2012,"engine":"2.0 L · 4 cyl","kind":"","gear":"M5","drive":"AWD"},"rules":{"oilLimit":[3000,6],"oilFilter":[9000,18],"rotate":[6000,12],"air":[15000,30],"plug":[60000,120]}},
 {"row":{"market":"US","make":"Mitsubishi","model":"Lancer Ralliart","year":2014,"engine":"2.0 L · 4 cyl","kind":"","gear":"A6","drive":"AWD"},"rules":{"oilLimit":[3000,6],"oilFilter":[9000,18],"rotate":[6000,12],"air":[15000,30],"plug":[60000,120]}},
 {"row":{"market":"US","make":"Mitsubishi","model":"Galant","year":2012,"engine":"2.4 L · 4 cyl","kind":"","gear":"A4","drive":"FWD"},"rules":{"oil":[7500,6],"oilSevere":[3750,3],"air":[30000,24],"beltCheck":[30000,24],"plug":[105000,84],"rotate":[7500,0]}},
 {"row":{"market":"US","make":"Mitsubishi","model":"Outlander Sport","year":2013,"engine":"2.0 L · 4 cyl","kind":"","gear":"CVT","drive":"AWD"},"rules":{"oil":[7500,6],"oilSevere":[3750,3],"air":[30000,24],"beltCheck":[30000,24],"plug":[105000,84],"rotate":[7500,0]}},
 {"row":{"market":"US","make":"Mitsubishi","model":"Lancer","year":2014,"engine":"2.0 L · 4 cyl","kind":"","gear":"M5","drive":"FWD"},"rules":{"oil":[7500,6],"oilSevere":[3750,3],"air":[30000,24],"beltCheck":[30000,24],"plug":[105000,84],"cool":[120000,96,90000,72]}},
 {"row":{"market":"US","make":"Mitsubishi","model":"Mirage","year":2014,"engine":"1.2 L · 3 cyl","kind":"","gear":"CVT","drive":"FWD"},"rules":{"oil":[7500,6],"oilSevere":[3750,3],"air":[30000,24],"beltCheck":[30000,24],"plug":[105000,84],"rotate":[7500,0],"cool":[120000,96,90000,72],"brakeFluid":[45000,36]}},
 {"row":{"market":"CA","make":"Mitsubishi","model":"RVR","year":2025,"engine":"2.4 L · 4 cyl","kind":"","gear":"CVT","drive":"AWD"},"rules":{"oil":[8000,5],"rotate":[8000,5]}},
 {"row":{"market":"CA","make":"Mitsubishi","model":"Outlander PHEV","year":2025,"engine":"2.4 L · 4 cyl","kind":"PHEV","gear":"A1","drive":"AWD"},"rules":{"oil":[8000,5],"rotate":[8000,5]}},
 {"row":{"market":"MX","make":"Seat","year":2025,"model":"IBIZA","engine":"1.6 L","gear":"","drive":"","kind":""},"rules":{"oil":[10000,12],"brakeFluid":[0,36,0,24]}},
 {"row":{"market":"MX","make":"Honda","year":2026,"model":"CR-V HYBRID","engine":"2.0 L","gear":"","drive":"","kind":"HEV"},"rules":{"oil":[10000,12]}},
 {"row":{"market":"MX","make":"Build Your Dreams","year":2025,"model":"BYD DOLPHIN MINI 4 ASIENTOS","engine":"","gear":"","drive":"","kind":"BEV"},"rules":{"visit":[5000,3,20000,12]}},
 {"row":{"market":"MX","make":"Build Your Dreams","year":2026,"model":"SONG PRO DM-I","engine":"1.5 L","gear":"","drive":"","kind":"HEV"},"rules":{"visit":[15000,12],"brakeFluid":[30000,24]}},
 {"row":{"market":"US","make":"Maserati","year":2022,"model":"Ghibli","engine":"3.0 L","gear":"","drive":"","kind":""},"rules":{}},
 {"row":{"market":"US","make":"Ford","model":"F-150","year":2014,"engine":"3.5 L","gear":"Automatic","drive":"4WD","kind":""},"rules":{"oil":[10000,12],"plug":[100000,0],"air":[30000,0],"cool":[100000,72,50000,36],"at":[150000,0]}},
 {"row":{"market":"US","make":"Ford","model":"F-150","year":2014,"engine":"6.2 L","gear":"Automatic","drive":"4WD","kind":""},"rules":{"oil":[7500,6],"plug":[97500,0],"air":[30000,0],"cool":[105000,72,45000,36],"at":[150000,0]}},
 {"row":{"market":"CA","make":"Ford","model":"F-150","year":2014,"engine":"3.5 L","gear":"Automatic","drive":"4WD","kind":""},"rules":{"oil":[16000,12],"plug":[160000,0],"air":[48000,0],"cool":[160000,72,80000,36],"at":[240000,0]}},
 {"row":{"market":"CA","make":"Ford","model":"F-150","year":2014,"engine":"6.2 L","gear":"Automatic","drive":"4WD","kind":""},"rules":{"oil":[12000,6],"plug":[156000,0],"air":[48000,0],"cool":[168000,72,72000,36],"at":[240000,0]}},
 {"row":{"market":"US","make":"Ford","model":"F-150","year":2018,"engine":"3.5 L","gear":"Automatic","drive":"4WD","kind":""},"rules":{"oil":[10000,12]}},
 {"row":{"market":"CA","make":"Ford","model":"F-150","year":2018,"engine":"3.5 L","gear":"Automatic","drive":"4WD","kind":""},"rules":{"oil":[16000,12]}},
 {"row":{"market":"US","make":"Ford","model":"F-150","year":2023,"engine":"3.5 L","gear":"Automatic","drive":"4WD","kind":""},"rules":{"oil":[10000,12],"plug":[100000,0],"cabin":[20000,0],"air":[30000,0],"brakeFluid":[0,36],"cool":[200000,120,100000,60],"at":[150000,0]}},
 {"row":{"market":"CA","make":"Ford","model":"F-150","year":2023,"engine":"3.5 L","gear":"Automatic","drive":"4WD","kind":""},"rules":{"oil":[16000,12],"plug":[160000,0],"cabin":[32000,0],"air":[48000,0],"brakeFluid":[0,36],"cool":[320000,120,160000,60],"at":[240000,0]}},
 {"row":{"market":"US","make":"Ford","model":"F-150","year":2026,"engine":"3.5 L","gear":"Automatic","drive":"4WD","kind":""},"rules":{"oil":[10000,12],"plug":[100000,0],"cabin":[20000,0],"air":[30000,0],"brakeFluid":[0,36],"cool":[200000,120,100000,60],"at":[150000,0]}},
 {"row":{"market":"CA","make":"Ford","model":"F-150","year":2026,"engine":"3.5 L","gear":"Automatic","drive":"4WD","kind":""},"rules":{"oil":[16000,12],"plug":[160000,0],"cabin":[32000,0],"air":[48000,0],"brakeFluid":[0,36],"cool":[320000,120,160000,60],"at":[240000,0]}},
 {"row":{"market":"US","make":"Ford","model":"Escape","year":2014,"engine":"1.6 L","gear":"Automatic","drive":"4WD","kind":""},"rules":{"oil":[10000,12],"plug":[100000,0],"cabin":[20000,0],"air":[30000,0],"cool":[100000,72,50000,36],"at":[150000,0]}},
 {"row":{"market":"US","make":"Ford","model":"Escape","year":2015,"engine":"1.6 L","gear":"Automatic","drive":"4WD","kind":""},"rules":{"oil":[10000,12],"plug":[100000,0],"cabin":[20000,0],"air":[30000,0],"cool":[100000,72,50000,36],"at":[150000,0]}},
 {"row":{"market":"CA","make":"Ford","model":"Escape","year":2015,"engine":"1.6 L","gear":"Automatic","drive":"4WD","kind":""},"rules":{"oil":[16000,12],"plug":[160000,0],"cabin":[32000,0],"air":[48000,0],"cool":[160000,72,80000,36],"at":[240000,0]}},
 {"row":{"market":"US","make":"Ford","model":"Escape","year":2016,"engine":"1.6 L","gear":"Automatic","drive":"4WD","kind":""},"rules":{"oil":[10000,12],"plug":[100000,0],"cabin":[20000,0],"air":[30000,0],"cool":[100000,72,50000,36],"at":[150000,0]}},
 {"row":{"market":"CA","make":"Ford","model":"Escape","year":2016,"engine":"1.6 L","gear":"Automatic","drive":"4WD","kind":""},"rules":{"oil":[16000,12],"plug":[160000,0],"cabin":[32000,0],"air":[48000,0],"cool":[160000,72,80000,36],"at":[240000,0]}},
 {"row":{"market":"US","make":"Ford","model":"Escape","year":2017,"engine":"1.5 L","gear":"Automatic","drive":"4WD","kind":""},"rules":{"oil":[10000,12],"plug":[100000,0],"cabin":[20000,0],"air":[30000,0],"cool":[100000,72,50000,36],"at":[150000,0]}},
 {"row":{"market":"US","make":"Ford","model":"Escape","year":2018,"engine":"1.5 L","gear":"Automatic","drive":"4WD","kind":""},"rules":{"oil":[10000,12],"plug":[100000,0],"cabin":[20000,0],"air":[30000,0],"cool":[100000,72,50000,36],"at":[150000,0]}},
 {"row":{"market":"CA","make":"Ford","model":"Escape","year":2018,"engine":"1.5 L","gear":"Automatic","drive":"4WD","kind":""},"rules":{"oil":[16000,12],"plug":[160000,0],"cabin":[32000,0],"air":[48000,0],"cool":[160000,72,80000,36],"at":[240000,0]}},
 {"row":{"market":"US","make":"Ford","model":"Escape","year":2019,"engine":"1.5 L","gear":"Automatic","drive":"4WD","kind":""},"rules":{"oil":[10000,12],"plug":[100000,0],"cabin":[20000,0],"air":[30000,0],"cool":[100000,72,50000,36],"at":[150000,0]}},
 {"row":{"market":"US","make":"Ford","model":"Escape","year":2025,"engine":"1.5 L","gear":"Automatic","drive":"4WD","kind":""},"rules":{"oil":[10000,12],"plug":[100000,0],"cabin":[20000,0],"air":[30000,0],"brakeFluid":[0,36],"cool":[200000,120,100000,60],"at":[150000,0]}},
 {"row":{"market":"CA","make":"Ford","model":"Escape","year":2025,"engine":"1.5 L","gear":"Automatic","drive":"4WD","kind":""},"rules":{"oil":[16000,12],"plug":[160000,0],"cabin":[32000,0],"air":[48000,0],"brakeFluid":[0,36],"cool":[322000,120,160000,60],"at":[240000,0]}},
 {"row":{"market":"US","make":"Ford","model":"Escape","year":2026,"engine":"1.5 L","gear":"Automatic","drive":"4WD","kind":""},"rules":{"oil":[10000,12],"plug":[100000,0],"cabin":[20000,0],"air":[30000,0],"brakeFluid":[0,36],"cool":[200000,120,100000,60],"at":[150000,0]}},
 {"row":{"market":"CA","make":"Ford","model":"Escape","year":2026,"engine":"1.5 L","gear":"Automatic","drive":"4WD","kind":""},"rules":{"oil":[16000,12],"plug":[160000,0],"cabin":[32000,0],"air":[48000,0],"brakeFluid":[0,36],"cool":[322000,120,160000,60],"at":[240000,0]}},
 {"row":{"market":"US","make":"Ford","model":"Explorer","year":2016,"engine":"3.5 L","gear":"Automatic","drive":"4WD","kind":""},"rules":{"oil":[10000,12],"plug":[100000,0],"cabin":[20000,0],"air":[30000,0],"cool":[100000,72,50000,36],"at":[150000,0]}},
 {"row":{"market":"CA","make":"Ford","model":"Explorer","year":2016,"engine":"3.5 L","gear":"Automatic","drive":"4WD","kind":""},"rules":{"oil":[16000,12],"plug":[160000,0],"cabin":[32000,0],"air":[48000,0],"cool":[160000,72,80000,36],"at":[240000,0]}},
 {"row":{"market":"US","make":"Ford","model":"Explorer","year":2019,"engine":"3.5 L","gear":"Automatic","drive":"4WD","kind":""},"rules":{"oil":[10000,12],"plug":[100000,0],"cabin":[20000,0],"air":[30000,0],"cool":[100000,72,50000,36]}},
 {"row":{"market":"CA","make":"Ford","model":"Explorer","year":2019,"engine":"3.5 L","gear":"Automatic","drive":"4WD","kind":""},"rules":{"oil":[16000,12],"plug":[160000,0],"cabin":[32000,0],"air":[48000,0],"cool":[160000,72,80000,36]}},
 {"row":{"market":"US","make":"Ford","model":"Explorer","year":2020,"engine":"2.3 L","gear":"Automatic","drive":"4WD","kind":""},"rules":{"oil":[10000,12],"plug":[100000,0],"cabin":[20000,0],"air":[30000,0],"brakeFluid":[0,36],"cool":[200000,120,100000,60],"at":[150000,0]}},
 {"row":{"market":"CA","make":"Ford","model":"Explorer","year":2020,"engine":"2.3 L","gear":"Automatic","drive":"4WD","kind":""},"rules":{"oil":[16000,12],"plug":[160000,0],"cabin":[32000,0],"air":[48000,0],"brakeFluid":[0,36],"cool":[322000,120,160000,60],"at":[240000,0]}},
 {"row":{"market":"US","make":"Ford","model":"Explorer","year":2021,"engine":"2.3 L","gear":"Automatic","drive":"4WD","kind":""},"rules":{"oil":[10000,12],"plug":[100000,0],"cabin":[20000,0],"air":[30000,0],"brakeFluid":[0,36],"cool":[200000,120,100000,60],"at":[150000,0]}},
 {"row":{"market":"CA","make":"Ford","model":"Explorer","year":2021,"engine":"2.3 L","gear":"Automatic","drive":"4WD","kind":""},"rules":{"oil":[16000,12],"plug":[160000,0],"cabin":[32000,0],"air":[48000,0],"brakeFluid":[0,36],"cool":[322000,120,160000,60],"at":[240000,0]}},
 {"row":{"market":"US","make":"Ford","model":"Explorer","year":2024,"engine":"2.3 L","gear":"Automatic","drive":"4WD","kind":""},"rules":{"oil":[10000,12],"plug":[100000,0],"cabin":[20000,0],"air":[30000,0],"brakeFluid":[0,36],"cool":[200000,120,100000,60],"at":[150000,0]}},
 {"row":{"market":"CA","make":"Ford","model":"Explorer","year":2024,"engine":"2.3 L","gear":"Automatic","drive":"4WD","kind":""},"rules":{"oil":[16000,12],"plug":[160000,0],"cabin":[32000,0],"air":[48000,0],"brakeFluid":[0,36],"cool":[322000,120,160000,60],"at":[240000,0]}},
 {"row":{"market":"US","make":"Ford","model":"Explorer","year":2025,"engine":"2.3 L","gear":"Automatic","drive":"4WD","kind":""},"rules":{"oil":[10000,12],"plug":[100000,0],"cabin":[20000,0],"air":[30000,0],"brakeFluid":[0,36],"cool":[200000,120,100000,60],"at":[150000,0]}},
 {"row":{"market":"US","make":"Ford","model":"Expedition","year":2019,"engine":"3.5 L","gear":"Automatic","drive":"4WD","kind":""},"rules":{"oil":[10000,12],"plug":[100000,0],"cabin":[20000,0],"air":[30000,0],"cool":[200000,120,100000,60],"at":[150000,0]}},
 {"row":{"market":"CA","make":"Ford","model":"Expedition","year":2019,"engine":"3.5 L","gear":"Automatic","drive":"4WD","kind":""},"rules":{"oil":[16000,12],"plug":[160000,0],"cabin":[32000,0],"air":[48000,0],"cool":[320000,120,160000,60],"at":[240000,0]}},
 {"row":{"market":"US","make":"Ford","model":"Expedition","year":2020,"engine":"3.5 L","gear":"Automatic","drive":"4WD","kind":""},"rules":{"oil":[10000,12],"plug":[100000,0],"cabin":[20000,0],"air":[30000,0],"brakeFluid":[0,36],"cool":[200000,120,100000,60],"at":[150000,0]}},
 {"row":{"market":"CA","make":"Ford","model":"Expedition","year":2020,"engine":"3.5 L","gear":"Automatic","drive":"4WD","kind":""},"rules":{"oil":[16000,12],"plug":[160000,0],"cabin":[32000,0],"air":[48000,0],"brakeFluid":[0,36],"cool":[320000,120,160000,60],"at":[240000,0]}},
 {"row":{"market":"US","make":"Ford","model":"Expedition","year":2021,"engine":"3.5 L","gear":"Automatic","drive":"4WD","kind":""},"rules":{"oil":[10000,12],"plug":[100000,0],"cabin":[20000,0],"air":[30000,0],"brakeFluid":[0,36],"cool":[200000,120,100000,60],"at":[150000,0]}},
 {"row":{"market":"CA","make":"Ford","model":"Expedition","year":2021,"engine":"3.5 L","gear":"Automatic","drive":"4WD","kind":""},"rules":{"oil":[16000,12],"plug":[160000,0],"cabin":[32000,0],"air":[48000,0],"brakeFluid":[0,36],"cool":[320000,120,160000,60],"at":[240000,0]}},
 {"row":{"market":"US","make":"Ford","model":"Expedition","year":2023,"engine":"3.5 L","gear":"Automatic","drive":"4WD","kind":""},"rules":{"oil":[10000,12],"plug":[100000,0],"cabin":[20000,0],"air":[30000,0],"brakeFluid":[0,36],"cool":[200000,120,100000,60],"at":[150000,0]}},
 {"row":{"market":"US","make":"Ford","model":"Expedition","year":2024,"engine":"3.5 L","gear":"Automatic","drive":"4WD","kind":""},"rules":{"oil":[10000,12],"plug":[100000,0],"cabin":[20000,0],"air":[30000,0],"brakeFluid":[0,36],"cool":[200000,120,100000,60],"at":[150000,0]}},
 {"row":{"market":"CA","make":"Ford","model":"Expedition","year":2024,"engine":"3.5 L","gear":"Automatic","drive":"4WD","kind":""},"rules":{"oil":[16000,12],"plug":[160000,0],"cabin":[32000,0],"air":[48000,0],"brakeFluid":[0,36],"cool":[320000,120,160000,60],"at":[240000,0]}},
 {"row":{"market":"US","make":"Ford","model":"Fusion","year":2015,"engine":"2.5 L","gear":"Automatic","drive":"4WD","kind":""},"rules":{"oil":[10000,12],"plug":[100000,0],"cabin":[20000,0],"air":[30000,0],"cool":[100000,72,50000,36],"at":[150000,0]}},
 {"row":{"market":"CA","make":"Ford","model":"Fusion","year":2015,"engine":"2.5 L","gear":"Automatic","drive":"4WD","kind":""},"rules":{"oil":[16000,12],"plug":[160000,0],"cabin":[32000,0],"air":[48000,0],"cool":[160000,72,80000,36],"at":[240000,0]}},
 {"row":{"market":"US","make":"Ford","model":"Fusion","year":2016,"engine":"2.5 L","gear":"Automatic","drive":"4WD","kind":""},"rules":{"oil":[10000,12],"plug":[100000,0],"cabin":[20000,0],"air":[30000,0],"cool":[100000,72,50000,36],"at":[150000,0]}},
 {"row":{"market":"CA","make":"Ford","model":"Fusion","year":2016,"engine":"2.5 L","gear":"Automatic","drive":"4WD","kind":""},"rules":{"oil":[16000,12],"plug":[160000,0],"cabin":[32000,0],"air":[48000,0],"cool":[160000,72,80000,36],"at":[240000,0]}},
 {"row":{"market":"US","make":"Ford","model":"Fusion","year":2019,"engine":"2.5 L","gear":"Automatic","drive":"4WD","kind":""},"rules":{"oil":[10000,12],"plug":[100000,0],"cabin":[20000,0],"air":[30000,0],"cool":[100000,72,50000,36],"at":[150000,0]}},
 {"row":{"market":"CA","make":"Ford","model":"Fusion","year":2019,"engine":"2.5 L","gear":"Automatic","drive":"4WD","kind":""},"rules":{"oil":[16000,12],"plug":[160000,0],"cabin":[32000,0],"air":[48000,0],"cool":[160000,72,80000,36],"at":[240000,0]}},
 {"row":{"market":"US","make":"Ford","model":"Fusion","year":2020,"engine":"2.5 L","gear":"Automatic","drive":"4WD","kind":""},"rules":{"oil":[10000,12],"plug":[100000,0],"cabin":[20000,0],"air":[30000,0],"brakeFluid":[0,36],"cool":[200000,120,100000,60],"at":[150000,0]}},
 {"row":{"market":"CA","make":"Ford","model":"Fusion","year":2020,"engine":"2.5 L","gear":"Automatic","drive":"4WD","kind":""},"rules":{"oil":[16000,12],"plug":[160000,0],"cabin":[32000,0],"air":[48000,0],"brakeFluid":[0,36],"cool":[322000,120,160000,60],"at":[240000,0]}},
 {"row":{"market":"US","make":"Ford","model":"Edge","year":2015,"engine":"2.0 L","gear":"Automatic","drive":"4WD","kind":""},"rules":{"oil":[10000,12],"plug":[100000,0],"cabin":[20000,0],"air":[30000,0],"cool":[100000,72,50000,36],"at":[150000,0]}},
 {"row":{"market":"CA","make":"Ford","model":"Edge","year":2015,"engine":"2.0 L","gear":"Automatic","drive":"4WD","kind":""},"rules":{"oil":[16000,12],"plug":[160000,0],"cabin":[32000,0],"air":[48000,0],"cool":[160000,72,80000,36],"at":[240000,0]}},
 {"row":{"market":"US","make":"Ford","model":"Edge","year":2017,"engine":"2.0 L","gear":"Automatic","drive":"4WD","kind":""},"rules":{"oil":[10000,12],"plug":[100000,0],"cabin":[20000,0],"air":[30000,0],"cool":[100000,72,50000,36],"at":[150000,0]}},
 {"row":{"market":"CA","make":"Ford","model":"Edge","year":2017,"engine":"2.0 L","gear":"Automatic","drive":"4WD","kind":""},"rules":{"oil":[16000,12],"plug":[160000,0],"cabin":[32000,0],"air":[48000,0],"cool":[160000,72,80000,36],"at":[240000,0]}},
 {"row":{"market":"US","make":"Ford","model":"Edge","year":2019,"engine":"2.0 L","gear":"Automatic","drive":"4WD","kind":""},"rules":{"oil":[10000,12],"plug":[100000,0],"cabin":[20000,0],"air":[30000,0],"cool":[200000,120,100000,60],"at":[150000,0]}},
 {"row":{"market":"CA","make":"Ford","model":"Edge","year":2019,"engine":"2.0 L","gear":"Automatic","drive":"4WD","kind":""},"rules":{"oil":[16000,12],"plug":[160000,0],"cabin":[32000,0],"air":[48000,0],"cool":[322000,120,160000,60],"at":[240000,0]}},
 {"row":{"market":"US","make":"Ford","model":"Edge","year":2020,"engine":"2.0 L","gear":"Automatic","drive":"4WD","kind":""},"rules":{"oil":[10000,12],"plug":[100000,0],"cabin":[20000,0],"air":[30000,0],"brakeFluid":[0,36],"cool":[200000,120,100000,60],"at":[150000,0]}},
 {"row":{"market":"CA","make":"Ford","model":"Edge","year":2020,"engine":"2.0 L","gear":"Automatic","drive":"4WD","kind":""},"rules":{"oil":[16000,12],"plug":[160000,0],"cabin":[32000,0],"air":[48000,0],"brakeFluid":[0,36],"cool":[320000,120,160000,60],"at":[240000,0]}},
 {"row":{"market":"US","make":"Ford","model":"Edge","year":2022,"engine":"2.0 L","gear":"Automatic","drive":"4WD","kind":""},"rules":{"oil":[10000,12],"plug":[100000,0],"cabin":[20000,0],"air":[30000,0],"cool":[200000,120,100000,60],"at":[150000,0]}},
 {"row":{"market":"CA","make":"Ford","model":"Edge","year":2022,"engine":"2.0 L","gear":"Automatic","drive":"4WD","kind":""},"rules":{"oil":[16000,12],"plug":[160000,0],"cabin":[32000,0],"air":[48000,0],"cool":[322000,120,160000,60],"at":[240000,0]}},
 {"row":{"market":"US","make":"Ford","model":"Edge","year":2023,"engine":"2.0 L","gear":"Automatic","drive":"4WD","kind":""},"rules":{"oil":[10000,12],"plug":[100000,0],"cabin":[20000,0],"air":[30000,0],"cool":[200000,120,100000,60],"at":[150000,0]}},
 {"row":{"market":"CA","make":"Ford","model":"Edge","year":2023,"engine":"2.0 L","gear":"Automatic","drive":"4WD","kind":""},"rules":{"oil":[16000,12],"plug":[160000,0],"cabin":[32000,0],"air":[48000,0],"cool":[322000,120,160000,60],"at":[240000,0]}},
 {"row":{"market":"US","make":"Ford","model":"Edge","year":2024,"engine":"2.0 L","gear":"Automatic","drive":"4WD","kind":""},"rules":{"oil":[10000,12],"plug":[100000,0],"cabin":[20000,0],"air":[30000,0],"brakeFluid":[0,36],"cool":[200000,120,100000,60],"at":[150000,0]}},
 {"row":{"market":"CA","make":"Ford","model":"Edge","year":2024,"engine":"2.0 L","gear":"Automatic","drive":"4WD","kind":""},"rules":{"oil":[16000,12],"plug":[160000,0],"cabin":[32000,0],"air":[48000,0],"brakeFluid":[0,36],"cool":[320000,120,160000,60],"at":[240000,0]}},
 {"row":{"market":"US","make":"Ford","model":"Mustang","year":2015,"engine":"5.0 L","gear":"Automatic","drive":"4WD","kind":""},"rules":{"oil":[10000,12],"plug":[100000,0],"cabin":[20000,0],"air":[30000,0],"cool":[100000,72,50000,36],"at":[150000,0]}},
 {"row":{"market":"CA","make":"Ford","model":"Mustang","year":2015,"engine":"5.0 L","gear":"Automatic","drive":"4WD","kind":""},"rules":{"oil":[16000,12],"plug":[160000,0],"cabin":[32000,0],"air":[48000,0],"cool":[160000,72,80000,36],"at":[240000,0]}},
 {"row":{"market":"US","make":"Ford","model":"Mustang","year":2018,"engine":"5.0 L","gear":"Automatic","drive":"4WD","kind":""},"rules":{"oil":[10000,12],"plug":[100000,0],"cabin":[20000,0],"air":[30000,0],"cool":[100000,72,50000,36]}},
 {"row":{"market":"CA","make":"Ford","model":"Mustang","year":2018,"engine":"5.0 L","gear":"Automatic","drive":"4WD","kind":""},"rules":{"oil":[16000,12],"plug":[160000,0],"cabin":[32000,0],"air":[48000,0],"cool":[160000,72,80000,36]}},
 {"row":{"market":"US","make":"Ford","model":"Mustang","year":2024,"engine":"5.0 L","gear":"Automatic","drive":"4WD","kind":""},"rules":{"oil":[10000,12],"plug":[100000,0],"cabin":[20000,0],"air":[30000,0],"brakeFluid":[0,36],"cool":[200000,120,100000,60],"at":[150000,0]}},
 {"row":{"market":"US","make":"Ford","model":"Mustang","year":2026,"engine":"5.0 L","gear":"Automatic","drive":"4WD","kind":""},"rules":{"oil":[10000,12],"plug":[100000,0],"cabin":[20000,0],"air":[30000,0],"brakeFluid":[0,36],"cool":[200000,120,100000,60],"at":[150000,0]}},
 {"row":{"market":"CA","make":"Ford","model":"Mustang","year":2026,"engine":"5.0 L","gear":"Automatic","drive":"4WD","kind":""},"rules":{"oil":[16000,12],"plug":[160000,0],"cabin":[32000,0],"air":[48000,0],"brakeFluid":[0,36],"cool":[320000,120,160000,60],"at":[240000,0]}},
 {"row":{"market":"US","make":"Ford","model":"Bronco","year":2023,"engine":"2.3 L","gear":"Automatic","drive":"4WD","kind":""},"rules":{"oil":[10000,12],"plug":[100000,0],"cabin":[20000,0],"air":[30000,0],"brakeFluid":[0,36],"cool":[200000,120,100000,60],"at":[150000,0]}},
 {"row":{"market":"CA","make":"Ford","model":"Bronco","year":2023,"engine":"2.3 L","gear":"Automatic","drive":"4WD","kind":""},"rules":{"oil":[16000,12],"plug":[160000,0],"cabin":[32000,0],"air":[48000,0],"brakeFluid":[0,36],"cool":[322000,120,160000,60],"at":[240000,0]}},
 {"row":{"market":"US","make":"Ford","model":"Bronco","year":2026,"engine":"2.3 L","gear":"Automatic","drive":"4WD","kind":""},"rules":{"oil":[10000,12],"plug":[100000,0],"cabin":[20000,0],"air":[30000,0],"brakeFluid":[0,36],"cool":[200000,120,100000,60],"at":[150000,0]}},
 {"row":{"market":"CA","make":"Ford","model":"Bronco","year":2026,"engine":"2.3 L","gear":"Automatic","drive":"4WD","kind":""},"rules":{"oil":[16000,12],"plug":[160000,0],"cabin":[32000,0],"air":[48000,0],"brakeFluid":[0,36],"cool":[322000,120,160000,60],"at":[240000,0]}},
 {"row":{"market":"US","make":"Ford","model":"Bronco Sport","year":2021,"engine":"1.5 L","gear":"Automatic","drive":"4WD","kind":""},"rules":{"oil":[10000,12],"plug":[100000,0],"cabin":[20000,0],"air":[30000,0],"brakeFluid":[0,36],"cool":[200000,120,100000,60],"at":[150000,0]}},
 {"row":{"market":"CA","make":"Ford","model":"Bronco Sport","year":2021,"engine":"1.5 L","gear":"Automatic","drive":"4WD","kind":""},"rules":{"oil":[16000,12],"plug":[160000,0],"cabin":[32000,0],"air":[48000,0],"brakeFluid":[0,36],"cool":[322000,120,160000,60],"at":[240000,0]}},
 {"row":{"market":"US","make":"Ford","model":"Bronco Sport","year":2024,"engine":"1.5 L","gear":"Automatic","drive":"4WD","kind":""},"rules":{"oil":[10000,12],"plug":[100000,0],"cabin":[20000,0],"air":[30000,0],"brakeFluid":[0,36],"cool":[200000,120,100000,60],"at":[150000,0]}},
 {"row":{"market":"CA","make":"Ford","model":"Bronco Sport","year":2024,"engine":"1.5 L","gear":"Automatic","drive":"4WD","kind":""},"rules":{"oil":[16000,12],"plug":[160000,0],"cabin":[32000,0],"air":[48000,0],"brakeFluid":[0,36],"cool":[320000,120,160000,60],"at":[240000,0]}},
 {"row":{"market":"US","make":"Ford","model":"Bronco Sport","year":2025,"engine":"1.5 L","gear":"Automatic","drive":"4WD","kind":""},"rules":{"oil":[10000,12],"plug":[100000,0],"cabin":[20000,0],"air":[30000,0],"brakeFluid":[0,36],"cool":[200000,120,100000,60],"at":[150000,0]}},
 {"row":{"market":"CA","make":"Ford","model":"Bronco Sport","year":2025,"engine":"1.5 L","gear":"Automatic","drive":"4WD","kind":""},"rules":{"oil":[16000,12],"plug":[160000,0],"cabin":[32000,0],"air":[48000,0],"brakeFluid":[0,36],"cool":[320000,120,160000,60],"at":[240000,0]}},
 {"row":{"market":"US","make":"Ford","model":"Maverick","year":2022,"engine":"2.0 L","gear":"Automatic","drive":"4WD","kind":""},"rules":{"oil":[10000,12],"plug":[100000,0],"cabin":[20000,0],"air":[30000,0],"brakeFluid":[0,36],"cool":[200000,120,100000,60],"at":[150000,0]}},
 {"row":{"market":"CA","make":"Ford","model":"Maverick","year":2022,"engine":"2.0 L","gear":"Automatic","drive":"4WD","kind":""},"rules":{"oil":[16000,12],"plug":[160000,0],"cabin":[32000,0],"air":[48000,0],"brakeFluid":[0,36],"cool":[322000,120,160000,60],"at":[240000,0]}},
 {"row":{"market":"US","make":"Ford","model":"Maverick","year":2024,"engine":"2.0 L","gear":"Automatic","drive":"4WD","kind":""},"rules":{"oil":[10000,12],"plug":[100000,0],"cabin":[20000,0],"air":[30000,0],"brakeFluid":[0,36],"cool":[200000,120,100000,60],"at":[150000,0]}},
 {"row":{"market":"US","make":"Ford","model":"Maverick","year":2026,"engine":"2.0 L","gear":"Automatic","drive":"4WD","kind":""},"rules":{"oil":[10000,12],"plug":[100000,0],"cabin":[20000,0],"air":[30000,0],"brakeFluid":[0,36],"cool":[200000,120,100000,60],"at":[150000,0]}},
 {"row":{"market":"CA","make":"Ford","model":"Maverick","year":2026,"engine":"2.0 L","gear":"Automatic","drive":"4WD","kind":""},"rules":{"oil":[16000,12],"plug":[160000,0],"cabin":[32000,0],"air":[48000,0],"brakeFluid":[0,36],"cool":[320000,120,160000,60],"at":[240000,0]}},
 {"row":{"market":"US","make":"Ford","model":"Ranger","year":2025,"engine":"2.3 L","gear":"Automatic","drive":"4WD","kind":""},"rules":{"oil":[10000,12],"plug":[100000,0],"cabin":[20000,0],"air":[30000,0],"brakeFluid":[0,36],"cool":[200000,120,100000,60],"at":[150000,0]}},
 {"row":{"market":"US","make":"Ford","model":"Transit","year":2015,"engine":"3.5 L","gear":"Automatic","drive":"4WD","kind":""},"rules":{"oil":[10000,12],"plug":[100000,0],"air":[30000,0],"cool":[100000,72,50000,36],"at":[150000,0]}},
 {"row":{"market":"CA","make":"Ford","model":"Transit","year":2015,"engine":"3.5 L","gear":"Automatic","drive":"4WD","kind":""},"rules":{"oil":[16000,12],"plug":[160000,0],"air":[48000,0],"cool":[160000,72,80000,36],"at":[240000,0]}},
 {"row":{"market":"US","make":"Ford","model":"Transit","year":2016,"engine":"3.5 L","gear":"Automatic","drive":"4WD","kind":""},"rules":{"oil":[10000,12],"plug":[100000,0],"air":[30000,0],"cool":[100000,72,50000,36],"at":[150000,0]}},
 {"row":{"market":"US","make":"Ford","model":"Transit","year":2020,"engine":"3.5 L","gear":"Automatic","drive":"4WD","kind":""},"rules":{"oil":[10000,12],"plug":[100000,0],"cabin":[20000,0],"air":[30000,0],"brakeFluid":[0,36],"cool":[200000,120,100000,60],"at":[150000,0]}},
 {"row":{"market":"CA","make":"Ford","model":"Transit","year":2020,"engine":"3.5 L","gear":"Automatic","drive":"4WD","kind":""},"rules":{"oil":[16000,12],"plug":[160000,0],"cabin":[32000,0],"air":[48000,0],"brakeFluid":[0,36],"cool":[320000,120,160000,60],"at":[240000,0]}},
 {"row":{"market":"US","make":"Ford","model":"Transit","year":2022,"engine":"3.5 L","gear":"Automatic","drive":"4WD","kind":""},"rules":{"oil":[10000,12],"plug":[100000,0],"cabin":[20000,0],"air":[30000,0],"brakeFluid":[0,36],"cool":[200000,120,100000,60],"at":[150000,0]}},
 {"row":{"market":"CA","make":"Ford","model":"Transit","year":2022,"engine":"3.5 L","gear":"Automatic","drive":"4WD","kind":""},"rules":{"oil":[16000,12],"plug":[160000,0],"cabin":[32000,0],"air":[48000,0],"brakeFluid":[0,36],"cool":[320000,120,160000,60],"at":[240000,0]}},
 {"row":{"market":"US","make":"Ford","model":"Transit","year":2023,"engine":"3.5 L","gear":"Automatic","drive":"4WD","kind":""},"rules":{"oil":[10000,12],"plug":[100000,0],"cabin":[20000,0],"air":[30000,0],"brakeFluid":[0,36],"cool":[200000,120,100000,60],"at":[150000,0]}},
 {"row":{"market":"US","make":"Ford","model":"Transit Connect","year":2014,"engine":"2.5 L","gear":"Automatic","drive":"4WD","kind":""},"rules":{"oil":[10000,12],"plug":[100000,0],"cabin":[20000,0],"air":[30000,0],"brakeFluid":[0,36],"cool":[100000,72,50000,36],"at":[150000,0]}},
 {"row":{"market":"US","make":"Ford","model":"Transit Connect","year":2016,"engine":"2.5 L","gear":"Automatic","drive":"4WD","kind":""},"rules":{"oil":[10000,12],"plug":[100000,0],"cabin":[20000,0],"air":[30000,0],"brakeFluid":[0,36],"cool":[100000,72,50000,36],"at":[150000,0]}},
 {"row":{"market":"US","make":"Ford","model":"Transit Connect","year":2021,"engine":"2.0 L","gear":"Automatic","drive":"4WD","kind":""},"rules":{"oil":[10000,12],"plug":[100000,0],"cabin":[20000,0],"air":[30000,0],"brakeFluid":[0,36],"cool":[100000,72,50000,36],"at":[150000,0]}},
 {"row":{"market":"CA","make":"Ford","model":"Transit Connect","year":2021,"engine":"2.0 L","gear":"Automatic","drive":"4WD","kind":""},"rules":{"oil":[16000,12],"plug":[160000,0],"cabin":[32000,0],"air":[48000,0],"brakeFluid":[0,36],"cool":[160000,72,80000,36],"at":[240000,0]}},
 {"row":{"market":"US","make":"Ford","model":"Transit Connect","year":2022,"engine":"2.0 L","gear":"Automatic","drive":"4WD","kind":""},"rules":{"oil":[10000,12],"plug":[100000,0],"cabin":[20000,0],"air":[30000,0],"brakeFluid":[0,36],"cool":[100000,72,50000,36],"at":[150000,0]}},
 {"row":{"market":"CA","make":"Ford","model":"Transit Connect","year":2022,"engine":"2.0 L","gear":"Automatic","drive":"4WD","kind":""},"rules":{"oil":[16000,12],"plug":[160000,0],"cabin":[32000,0],"air":[48000,0],"brakeFluid":[0,36],"cool":[160000,72,80000,36],"at":[240000,0]}},
 {"row":{"market":"US","make":"Ford","model":"Transit Connect","year":2023,"engine":"2.0 L","gear":"Automatic","drive":"4WD","kind":""},"rules":{"oil":[10000,12],"plug":[100000,0],"cabin":[20000,0],"air":[30000,0],"brakeFluid":[0,36],"cool":[100000,72,50000,36],"at":[150000,0]}},
 {"row":{"market":"CA","make":"Ford","model":"Transit Connect","year":2023,"engine":"2.0 L","gear":"Automatic","drive":"4WD","kind":""},"rules":{"oil":[16000,12],"plug":[160000,0],"cabin":[32000,0],"air":[48000,0],"brakeFluid":[0,36],"cool":[160000,72,80000,36],"at":[240000,0]}},
 {"row":{"market":"US","make":"Ford","model":"Fiesta","year":2015,"engine":"1.6 L","gear":"Automatic","drive":"4WD","kind":""},"rules":{"oil":[10000,12],"plug":[100000,0],"cabin":[20000,0],"air":[30000,0],"cool":[100000,72,50000,36]}},
 {"row":{"market":"CA","make":"Ford","model":"Fiesta","year":2015,"engine":"1.6 L","gear":"Automatic","drive":"4WD","kind":""},"rules":{"oil":[16000,12],"plug":[160000,0],"cabin":[32000,0],"air":[48000,0],"cool":[160000,72,80000,36]}},
 {"row":{"market":"US","make":"Ford","model":"Fiesta","year":2016,"engine":"1.6 L","gear":"Automatic","drive":"4WD","kind":""},"rules":{"oil":[10000,12],"plug":[100000,0],"cabin":[20000,0],"air":[30000,0],"cool":[100000,72,50000,36]}},
 {"row":{"market":"CA","make":"Ford","model":"Fiesta","year":2016,"engine":"1.6 L","gear":"Automatic","drive":"4WD","kind":""},"rules":{"oil":[16000,12],"plug":[160000,0],"cabin":[32000,0],"air":[48000,0],"cool":[160000,72,80000,36]}},
 {"row":{"market":"US","make":"Ford","model":"Fiesta","year":2018,"engine":"1.6 L","gear":"Automatic","drive":"4WD","kind":""},"rules":{"oil":[10000,12],"plug":[100000,0],"cabin":[20000,0],"air":[30000,0],"cool":[100000,72,50000,36]}},
 {"row":{"market":"CA","make":"Ford","model":"Fiesta","year":2018,"engine":"1.6 L","gear":"Automatic","drive":"4WD","kind":""},"rules":{"oil":[16000,12],"plug":[160000,0],"cabin":[32000,0],"air":[48000,0],"cool":[160000,72,80000,36]}},
 {"row":{"market":"US","make":"Ford","model":"Focus","year":2015,"engine":"2.0 L","gear":"Automatic","drive":"4WD","kind":""},"rules":{"oil":[10000,12],"plug":[100000,0],"cabin":[20000,0],"air":[30000,0],"cool":[100000,72,50000,36],"at":[150000,0]}},
 {"row":{"market":"CA","make":"Ford","model":"Focus","year":2015,"engine":"2.0 L","gear":"Automatic","drive":"4WD","kind":""},"rules":{"oil":[16000,12],"plug":[160000,0],"cabin":[32000,0],"air":[48000,0],"cool":[160000,72,80000,36],"at":[240000,0]}},
 {"row":{"market":"US","make":"Ford","model":"Flex","year":2016,"engine":"3.5 L","gear":"Automatic","drive":"4WD","kind":""},"rules":{"oil":[10000,12],"plug":[100000,0],"cabin":[20000,0],"air":[30000,0],"cool":[100000,72,50000,36],"at":[150000,0]}},
 {"row":{"market":"CA","make":"Ford","model":"Flex","year":2016,"engine":"3.5 L","gear":"Automatic","drive":"4WD","kind":""},"rules":{"oil":[16000,12],"plug":[160000,0],"cabin":[32000,0],"air":[48000,0],"cool":[160000,72,80000,36],"at":[240000,0]}},
 {"row":{"market":"US","make":"Ford","model":"Flex","year":2018,"engine":"3.5 L","gear":"Automatic","drive":"4WD","kind":""},"rules":{"oil":[10000,12],"plug":[100000,0],"cabin":[20000,0],"air":[30000,0],"cool":[100000,72,50000,36],"at":[150000,0]}},
 {"row":{"market":"CA","make":"Ford","model":"Flex","year":2018,"engine":"3.5 L","gear":"Automatic","drive":"4WD","kind":""},"rules":{"oil":[16000,12],"plug":[160000,0],"cabin":[32000,0],"air":[48000,0],"cool":[160000,72,80000,36],"at":[240000,0]}},
 {"row":{"market":"US","make":"Ford","model":"Taurus","year":2017,"engine":"3.5 L","gear":"Automatic","drive":"4WD","kind":""},"rules":{"oil":[10000,12],"plug":[100000,0],"cabin":[20000,0],"air":[30000,0],"cool":[100000,72,50000,36],"at":[150000,0]}},
 {"row":{"market":"CA","make":"Ford","model":"Taurus","year":2017,"engine":"3.5 L","gear":"Automatic","drive":"4WD","kind":""},"rules":{"oil":[16000,12],"plug":[160000,0],"cabin":[32000,0],"air":[48000,0],"cool":[160000,72,80000,36],"at":[240000,0]}},
 {"row":{"market":"US","make":"Ford","model":"Taurus","year":2018,"engine":"3.5 L","gear":"Automatic","drive":"4WD","kind":""},"rules":{"oil":[10000,12],"plug":[100000,0],"cabin":[20000,0],"air":[30000,0],"cool":[100000,72,50000,36],"at":[150000,0]}},
 {"row":{"market":"US","make":"Ford","model":"Taurus","year":2019,"engine":"3.5 L","gear":"Automatic","drive":"4WD","kind":""},"rules":{"oil":[10000,12],"plug":[100000,0],"cabin":[20000,0],"air":[30000,0],"cool":[100000,72,50000,36],"at":[150000,0]}},
 {"row":{"market":"CA","make":"Ford","model":"Taurus","year":2019,"engine":"3.5 L","gear":"Automatic","drive":"4WD","kind":""},"rules":{"oil":[16000,12],"plug":[160000,0],"cabin":[32000,0],"air":[48000,0],"cool":[160000,72,80000,36],"at":[240000,0]}},
 {"row":{"market":"US","make":"Lincoln","model":"MKX","year":2016,"engine":"3.7 L","gear":"Automatic","drive":"4WD","kind":""},"rules":{"oil":[10000,12],"plug":[100000,0],"cabin":[20000,0],"air":[30000,0],"cool":[100000,72,50000,36],"at":[150000,0]}},
 {"row":{"market":"CA","make":"Lincoln","model":"MKX","year":2016,"engine":"3.7 L","gear":"Automatic","drive":"4WD","kind":""},"rules":{"oil":[16000,12],"plug":[160000,0],"cabin":[32000,0],"air":[48000,0],"cool":[160000,72,80000,36],"at":[240000,0]}},
 {"row":{"market":"US","make":"Lincoln","model":"MKX","year":2017,"engine":"3.7 L","gear":"Automatic","drive":"4WD","kind":""},"rules":{"oil":[10000,12],"plug":[100000,0],"cabin":[20000,0],"air":[30000,0],"cool":[100000,72,50000,36],"at":[150000,0]}},
 {"row":{"market":"CA","make":"Lincoln","model":"MKX","year":2017,"engine":"3.7 L","gear":"Automatic","drive":"4WD","kind":""},"rules":{"oil":[16000,12],"plug":[160000,0],"cabin":[32000,0],"air":[48000,0],"cool":[160000,72,80000,36],"at":[240000,0]}},
 {"row":{"market":"US","make":"Lincoln","model":"MKT","year":2016,"engine":"3.5 L","gear":"Automatic","drive":"4WD","kind":""},"rules":{"oil":[10000,12],"plug":[100000,0],"cabin":[20000,0],"air":[30000,0],"cool":[100000,72,50000,36],"at":[150000,0]}},
 {"row":{"market":"US","make":"Lincoln","model":"MKT","year":2017,"engine":"3.5 L","gear":"Automatic","drive":"4WD","kind":""},"rules":{"oil":[10000,12],"plug":[100000,0],"cabin":[20000,0],"air":[30000,0],"cool":[100000,72,50000,36],"at":[150000,0]}},
 {"row":{"market":"US","make":"Lincoln","model":"MKT","year":2018,"engine":"3.5 L","gear":"Automatic","drive":"4WD","kind":""},"rules":{"oil":[10000,12],"plug":[100000,0],"cabin":[20000,0],"air":[30000,0],"cool":[100000,72,50000,36],"at":[150000,0]}},
 {"row":{"market":"US","make":"Lincoln","model":"MKT","year":2019,"engine":"3.5 L","gear":"Automatic","drive":"4WD","kind":""},"rules":{"oil":[10000,12],"plug":[100000,0],"cabin":[20000,0],"air":[30000,0],"cool":[100000,72,50000,36],"at":[150000,0]}},
 {"row":{"market":"US","make":"Lincoln","model":"MKZ","year":2015,"engine":"2.0 L","gear":"Automatic","drive":"4WD","kind":""},"rules":{"oil":[10000,12],"plug":[100000,0],"cabin":[20000,0],"air":[30000,0],"cool":[100000,72,50000,36],"at":[150000,0]}},
 {"row":{"market":"CA","make":"Lincoln","model":"MKZ","year":2015,"engine":"2.0 L","gear":"Automatic","drive":"4WD","kind":""},"rules":{"oil":[16000,12],"plug":[160000,0],"cabin":[32000,0],"air":[48000,0],"cool":[160000,72,80000,36],"at":[240000,0]}},
 {"row":{"market":"US","make":"Lincoln","model":"MKZ","year":2016,"engine":"2.0 L","gear":"Automatic","drive":"4WD","kind":""},"rules":{"oil":[10000,12],"plug":[100000,0],"cabin":[20000,0],"air":[30000,0],"cool":[100000,72,50000,36],"at":[150000,0]}},
 {"row":{"market":"US","make":"Lincoln","model":"MKZ","year":2017,"engine":"2.0 L","gear":"Automatic","drive":"4WD","kind":""},"rules":{"oil":[10000,12],"plug":[100000,0],"cabin":[20000,0],"air":[30000,0],"cool":[100000,72,50000,36],"at":[150000,0]}},
 {"row":{"market":"US","make":"Lincoln","model":"MKZ","year":2019,"engine":"2.0 L","gear":"Automatic","drive":"4WD","kind":""},"rules":{"oil":[10000,12],"plug":[100000,0],"cabin":[20000,0],"air":[30000,0],"cool":[100000,72,50000,36],"at":[150000,0]}},
 {"row":{"market":"US","make":"Lincoln","model":"MKZ","year":2020,"engine":"2.0 L","gear":"Automatic","drive":"4WD","kind":""},"rules":{"oil":[10000,12],"plug":[100000,0],"cabin":[20000,0],"air":[30000,0],"brakeFluid":[0,36],"cool":[200000,120,100000,60],"at":[150000,0]}},
 {"row":{"market":"US","make":"Lincoln","model":"MKC","year":2015,"engine":"2.0 L","gear":"Automatic","drive":"4WD","kind":""},"rules":{"oil":[10000,12],"plug":[100000,0],"cabin":[20000,0],"air":[30000,0],"cool":[100000,72,50000,36],"at":[150000,0]}},
 {"row":{"market":"CA","make":"Lincoln","model":"MKC","year":2015,"engine":"2.0 L","gear":"Automatic","drive":"4WD","kind":""},"rules":{"oil":[16000,12],"plug":[160000,0],"cabin":[32000,0],"air":[48000,0],"brakeFluid":[0,36],"cool":[160000,72,80000,36],"at":[240000,0]}},
 {"row":{"market":"US","make":"Lincoln","model":"MKC","year":2018,"engine":"2.0 L","gear":"Automatic","drive":"4WD","kind":""},"rules":{"oil":[10000,12],"plug":[100000,0],"cabin":[20000,0],"air":[30000,0],"cool":[100000,72,50000,36],"at":[150000,0]}},
 {"row":{"market":"CA","make":"Lincoln","model":"MKC","year":2018,"engine":"2.0 L","gear":"Automatic","drive":"4WD","kind":""},"rules":{"oil":[16000,12],"plug":[160000,0],"cabin":[32000,0],"air":[48000,0],"cool":[160000,72,80000,36],"at":[240000,0]}},
 {"row":{"market":"US","make":"Lincoln","model":"MKC","year":2019,"engine":"2.0 L","gear":"Automatic","drive":"4WD","kind":""},"rules":{"oil":[10000,12],"plug":[100000,0],"cabin":[20000,0],"air":[30000,0],"cool":[100000,72,50000,36],"at":[150000,0]}},
 {"row":{"market":"CA","make":"Lincoln","model":"MKC","year":2019,"engine":"2.0 L","gear":"Automatic","drive":"4WD","kind":""},"rules":{"oil":[16000,12],"plug":[160000,0],"cabin":[32000,0],"air":[48000,0],"cool":[160000,72,80000,36],"at":[240000,0]}},
 {"row":{"market":"US","make":"Lincoln","model":"MKS","year":2015,"engine":"3.7 L","gear":"Automatic","drive":"4WD","kind":""},"rules":{"oil":[10000,12],"plug":[100000,0],"cabin":[20000,0],"air":[30000,0],"cool":[100000,72,50000,36],"at":[150000,0]}},
 {"row":{"market":"US","make":"Lincoln","model":"MKS","year":2016,"engine":"3.7 L","gear":"Automatic","drive":"4WD","kind":""},"rules":{"oil":[10000,12],"plug":[100000,0],"cabin":[20000,0],"air":[30000,0],"cool":[100000,72,50000,36],"at":[150000,0]}},
 {"row":{"market":"US","make":"Lincoln","model":"Navigator","year":2016,"engine":"3.5 L","gear":"Automatic","drive":"4WD","kind":""},"rules":{"oil":[10000,12],"plug":[100000,0],"cabin":[20000,0],"air":[30000,0],"cool":[100000,72,50000,36],"at":[150000,0]}},
 {"row":{"market":"US","make":"Lincoln","model":"Navigator","year":2018,"engine":"3.5 L","gear":"Automatic","drive":"4WD","kind":""},"rules":{"oil":[10000,12],"plug":[100000,0],"cabin":[20000,0],"air":[30000,0],"cool":[200000,120,100000,60],"at":[150000,0]}},
 {"row":{"market":"CA","make":"Lincoln","model":"Navigator","year":2018,"engine":"3.5 L","gear":"Automatic","drive":"4WD","kind":""},"rules":{"oil":[16000,12],"plug":[160000,0],"cabin":[32000,0],"air":[48000,0],"cool":[320000,120,160000,60],"at":[240000,0]}},
 {"row":{"market":"US","make":"Lincoln","model":"Navigator","year":2019,"engine":"3.5 L","gear":"Automatic","drive":"4WD","kind":""},"rules":{"oil":[10000,12],"plug":[100000,0],"cabin":[20000,0],"air":[30000,0],"cool":[200000,120,100000,60],"at":[150000,0]}},
 {"row":{"market":"CA","make":"Lincoln","model":"Navigator","year":2019,"engine":"3.5 L","gear":"Automatic","drive":"4WD","kind":""},"rules":{"oil":[16000,12],"plug":[160000,0],"cabin":[32000,0],"air":[48000,0],"cool":[320000,120,160000,60],"at":[240000,0]}},
 {"row":{"market":"US","make":"Lincoln","model":"Navigator","year":2020,"engine":"3.5 L","gear":"Automatic","drive":"4WD","kind":""},"rules":{"oil":[10000,12],"plug":[100000,0],"cabin":[20000,0],"air":[30000,0],"brakeFluid":[0,36],"cool":[200000,120,100000,60],"at":[150000,0]}},
 {"row":{"market":"CA","make":"Lincoln","model":"Navigator","year":2020,"engine":"3.5 L","gear":"Automatic","drive":"4WD","kind":""},"rules":{"oil":[16000,12],"plug":[160000,0],"cabin":[32000,0],"air":[48000,0],"brakeFluid":[0,36],"cool":[320000,120,160000,60],"at":[240000,0]}},
 {"row":{"market":"US","make":"Lincoln","model":"Navigator","year":2021,"engine":"3.5 L","gear":"Automatic","drive":"4WD","kind":""},"rules":{"oil":[10000,12],"plug":[100000,0],"cabin":[20000,0],"air":[30000,0],"brakeFluid":[0,36],"cool":[200000,120,100000,60],"at":[150000,0]}},
 {"row":{"market":"CA","make":"Lincoln","model":"Navigator","year":2021,"engine":"3.5 L","gear":"Automatic","drive":"4WD","kind":""},"rules":{"oil":[16000,12],"plug":[160000,0],"cabin":[32000,0],"air":[48000,0],"brakeFluid":[0,36],"cool":[320000,120,160000,60],"at":[240000,0]}},
 {"row":{"market":"US","make":"Lincoln","model":"Navigator","year":2023,"engine":"3.5 L","gear":"Automatic","drive":"4WD","kind":""},"rules":{"oil":[10000,12],"plug":[100000,0],"cabin":[20000,0],"air":[30000,0],"brakeFluid":[0,36],"cool":[200000,120,100000,60],"at":[150000,0]}},
 {"row":{"market":"CA","make":"Lincoln","model":"Navigator","year":2023,"engine":"3.5 L","gear":"Automatic","drive":"4WD","kind":""},"rules":{"oil":[16000,12],"plug":[160000,0],"cabin":[32000,0],"air":[48000,0],"brakeFluid":[0,36],"cool":[320000,120,160000,60],"at":[240000,0]}},
 {"row":{"market":"US","make":"Lincoln","model":"Navigator","year":2025,"engine":"3.5 L","gear":"Automatic","drive":"4WD","kind":""},"rules":{"oil":[10000,12],"plug":[100000,0],"cabin":[20000,0],"air":[30000,0],"brakeFluid":[0,36],"cool":[200000,120,100000,60],"at":[150000,0]}},
 {"row":{"market":"CA","make":"Lincoln","model":"Navigator","year":2025,"engine":"3.5 L","gear":"Automatic","drive":"4WD","kind":""},"rules":{"oil":[16000,12],"plug":[160000,0],"cabin":[32000,0],"air":[48000,0],"brakeFluid":[0,36],"cool":[320000,120,160000,60],"at":[240000,0]}},
 {"row":{"market":"US","make":"Lincoln","model":"Corsair","year":2020,"engine":"2.0 L","gear":"Automatic","drive":"4WD","kind":""},"rules":{"oil":[10000,12],"plug":[100000,0],"cabin":[20000,0],"air":[30000,0],"brakeFluid":[0,36],"cool":[200000,120,100000,60],"at":[150000,0]}},
 {"row":{"market":"CA","make":"Lincoln","model":"Corsair","year":2020,"engine":"2.0 L","gear":"Automatic","drive":"4WD","kind":""},"rules":{"oil":[16000,12],"plug":[160000,0],"cabin":[32000,0],"air":[48000,0],"brakeFluid":[0,36],"cool":[320000,120,160000,60],"at":[240000,0]}},
 {"row":{"market":"US","make":"Lincoln","model":"Corsair","year":2021,"engine":"2.0 L","gear":"Automatic","drive":"4WD","kind":""},"rules":{"oil":[10000,12],"plug":[100000,0],"cabin":[20000,0],"air":[30000,0],"brakeFluid":[0,36],"cool":[200000,120,100000,60],"at":[150000,0]}},
 {"row":{"market":"CA","make":"Lincoln","model":"Corsair","year":2021,"engine":"2.0 L","gear":"Automatic","drive":"4WD","kind":""},"rules":{"oil":[16000,12],"plug":[160000,0],"cabin":[32000,0],"air":[48000,0],"brakeFluid":[0,36],"cool":[320000,120,160000,60],"at":[240000,0]}},
 {"row":{"market":"US","make":"Lincoln","model":"Corsair","year":2022,"engine":"2.0 L","gear":"Automatic","drive":"4WD","kind":""},"rules":{"oil":[10000,12],"plug":[100000,0],"cabin":[20000,0],"air":[30000,0],"brakeFluid":[0,36],"cool":[200000,120,100000,60],"at":[150000,0]}},
 {"row":{"market":"CA","make":"Lincoln","model":"Corsair","year":2022,"engine":"2.0 L","gear":"Automatic","drive":"4WD","kind":""},"rules":{"oil":[16000,12],"plug":[160000,0],"cabin":[32000,0],"air":[48000,0],"brakeFluid":[0,36],"cool":[320000,120,160000,60],"at":[240000,0]}},
 {"row":{"market":"US","make":"Lincoln","model":"Corsair","year":2023,"engine":"2.0 L","gear":"Automatic","drive":"4WD","kind":""},"rules":{"oil":[10000,12],"plug":[100000,0],"cabin":[20000,0],"air":[30000,0],"brakeFluid":[0,36],"cool":[200000,120,100000,60],"at":[150000,0]}},
 {"row":{"market":"CA","make":"Lincoln","model":"Corsair","year":2023,"engine":"2.0 L","gear":"Automatic","drive":"4WD","kind":""},"rules":{"oil":[16000,12],"plug":[160000,0],"cabin":[32000,0],"air":[48000,0],"brakeFluid":[0,36],"cool":[320000,120,160000,60],"at":[240000,0]}},
 {"row":{"market":"US","make":"Lincoln","model":"Corsair","year":2024,"engine":"2.0 L","gear":"Automatic","drive":"4WD","kind":""},"rules":{"oil":[10000,12],"plug":[100000,0],"cabin":[20000,0],"air":[30000,0],"brakeFluid":[0,36],"cool":[200000,120,100000,60],"at":[150000,0]}},
 {"row":{"market":"CA","make":"Lincoln","model":"Corsair","year":2024,"engine":"2.0 L","gear":"Automatic","drive":"4WD","kind":""},"rules":{"oil":[16000,12],"plug":[160000,0],"cabin":[32000,0],"air":[48000,0],"brakeFluid":[0,36],"cool":[320000,120,160000,60],"at":[240000,0]}},
 {"row":{"market":"US","make":"Lincoln","model":"Aviator","year":2021,"engine":"3.0 L","gear":"Automatic","drive":"4WD","kind":""},"rules":{"oil":[10000,12],"plug":[100000,0],"cabin":[20000,0],"air":[30000,0],"brakeFluid":[0,36],"cool":[200000,120,100000,60],"at":[150000,0]}},
 {"row":{"market":"US","make":"Lincoln","model":"Aviator","year":2023,"engine":"3.0 L","gear":"Automatic","drive":"4WD","kind":""},"rules":{"oil":[10000,12],"plug":[100000,0],"cabin":[20000,0],"air":[30000,0],"brakeFluid":[0,36],"cool":[200000,120,100000,60],"at":[150000,0]}},
 {"row":{"market":"US","make":"Lincoln","model":"Aviator","year":2024,"engine":"3.0 L","gear":"Automatic","drive":"4WD","kind":""},"rules":{"oil":[10000,12],"plug":[100000,0],"cabin":[20000,0],"air":[30000,0],"brakeFluid":[0,36],"cool":[200000,120,100000,60],"at":[150000,0]}},
 {"row":{"market":"US","make":"Lincoln","model":"Aviator","year":2025,"engine":"3.0 L","gear":"Automatic","drive":"4WD","kind":""},"rules":{"oil":[10000,12],"plug":[100000,0],"cabin":[20000,0],"air":[30000,0],"brakeFluid":[0,36],"cool":[200000,120,100000,60],"at":[150000,0]}},
 {"row":{"market":"CA","make":"Lincoln","model":"Aviator","year":2025,"engine":"3.0 L","gear":"Automatic","drive":"4WD","kind":""},"rules":{"oil":[16000,12],"plug":[160000,0],"cabin":[32000,0],"air":[48000,0],"brakeFluid":[0,36],"cool":[322000,120,160000,60],"at":[240000,0]}},
 {"row":{"market":"US","make":"Lincoln","model":"Nautilus","year":2019,"engine":"2.0 L","gear":"Automatic","drive":"4WD","kind":""},"rules":{"oil":[10000,12],"plug":[100000,0],"cabin":[20000,0],"air":[30000,0],"cool":[200000,120,100000,60],"at":[150000,0]}},
 {"row":{"market":"CA","make":"Lincoln","model":"Nautilus","year":2019,"engine":"2.0 L","gear":"Automatic","drive":"4WD","kind":""},"rules":{"oil":[16000,12],"plug":[160000,0],"cabin":[32000,0],"air":[48000,0],"cool":[322000,120,160000,60],"at":[240000,0]}},
 {"row":{"market":"US","make":"Lincoln","model":"Nautilus","year":2020,"engine":"2.0 L","gear":"Automatic","drive":"4WD","kind":""},"rules":{"oil":[10000,12],"plug":[100000,0],"cabin":[20000,0],"air":[30000,0],"brakeFluid":[0,36],"cool":[200000,120,100000,60],"at":[150000,0]}},
 {"row":{"market":"CA","make":"Lincoln","model":"Nautilus","year":2020,"engine":"2.0 L","gear":"Automatic","drive":"4WD","kind":""},"rules":{"oil":[16000,12],"plug":[160000,0],"cabin":[32000,0],"air":[48000,0],"brakeFluid":[0,36],"cool":[320000,120,160000,60],"at":[240000,0]}},
 {"row":{"market":"US","make":"Lincoln","model":"Nautilus","year":2021,"engine":"2.0 L","gear":"Automatic","drive":"4WD","kind":""},"rules":{"oil":[10000,12],"plug":[100000,0],"cabin":[20000,0],"air":[30000,0],"brakeFluid":[0,36],"cool":[200000,120,100000,60],"at":[150000,0]}},
 {"row":{"market":"CA","make":"Lincoln","model":"Nautilus","year":2021,"engine":"2.0 L","gear":"Automatic","drive":"4WD","kind":""},"rules":{"oil":[16000,12],"plug":[160000,0],"cabin":[32000,0],"air":[48000,0],"brakeFluid":[0,36],"cool":[320000,120,160000,60],"at":[240000,0]}},
 {"row":{"market":"US","make":"Lincoln","model":"Nautilus","year":2026,"engine":"2.0 L","gear":"Automatic","drive":"4WD","kind":""},"rules":{"oil":[10000,12],"plug":[100000,0],"cabin":[20000,0],"air":[30000,0],"brakeFluid":[0,36],"cool":[200000,120,100000,60],"at":[150000,0]}},
 {"row":{"market":"US","make":"Lincoln","model":"Continental","year":2019,"engine":"3.0 L","gear":"Automatic","drive":"4WD","kind":""},"rules":{"oil":[10000,12],"plug":[100000,0],"cabin":[20000,0],"air":[30000,0],"cool":[100000,72,50000,36],"at":[150000,0]}},
 {"row":{"market":"CA","make":"Lincoln","model":"Continental","year":2019,"engine":"3.0 L","gear":"Automatic","drive":"4WD","kind":""},"rules":{"oil":[16000,12],"plug":[160000,0],"cabin":[32000,0],"air":[48000,0],"cool":[160000,72,80000,36],"at":[240000,0]}},
 {"row":{"market":"US","make":"Lincoln","model":"Continental","year":2020,"engine":"3.0 L","gear":"Automatic","drive":"4WD","kind":""},"rules":{"oil":[10000,12],"plug":[100000,0],"cabin":[20000,0],"air":[30000,0],"brakeFluid":[0,36],"cool":[200000,120,100000,60],"at":[150000,0]}},
 {"row":{"market":"CA","make":"Lincoln","model":"Continental","year":2020,"engine":"3.0 L","gear":"Automatic","drive":"4WD","kind":""},"rules":{"oil":[16000,12],"plug":[160000,0],"cabin":[32000,0],"air":[48000,0],"brakeFluid":[0,36],"cool":[322000,120,160000,60],"at":[240000,0]}},
 {"row":{"market":"US","make":"Ford","model":"F-150","year":2019,"engine":"3.5 L","gear":"Automatic","drive":"4WD","kind":""},"rules":{"oil":[10000,12]}},
 {"row":{"market":"CA","make":"Ford","model":"F-150","year":2019,"engine":"3.5 L","gear":"Automatic","drive":"4WD","kind":""},"rules":{"oil":[16000,12]}},
 {"row":{"market":"US","make":"Ford","model":"Explorer","year":2023,"engine":"2.3 L","gear":"Automatic","drive":"4WD","kind":""},"rules":{"oil":[10000,12]}},
 {"row":{"market":"CA","make":"Ford","model":"Explorer","year":2023,"engine":"2.3 L","gear":"Automatic","drive":"4WD","kind":""},"rules":{"oil":[16000,12]}},
 {"row":{"market":"US","make":"Ford","model":"Expedition","year":2026,"engine":"3.5 L","gear":"Automatic","drive":"4WD","kind":""},"rules":{"oil":[10000,12]}},
 {"row":{"market":"CA","make":"Ford","model":"Expedition","year":2026,"engine":"3.5 L","gear":"Automatic","drive":"4WD","kind":""},"rules":{"oil":[16000,12]}},
 {"row":{"market":"US","make":"Ford","model":"Bronco","year":2025,"engine":"2.3 L","gear":"Automatic","drive":"4WD","kind":""},"rules":{"oil":[10000,12]}},
 {"row":{"market":"CA","make":"Ford","model":"Bronco","year":2025,"engine":"2.3 L","gear":"Automatic","drive":"4WD","kind":""},"rules":{"oil":[16000,12]}},
 {"row":{"market":"US","make":"Ford","model":"Bronco Sport","year":2023,"engine":"1.5 L","gear":"Automatic","drive":"4WD","kind":""},"rules":{"oil":[10000,12]}},
 {"row":{"market":"US","make":"Ford","model":"Ranger","year":2024,"engine":"2.3 L","gear":"Automatic","drive":"4WD","kind":""},"rules":{"oil":[10000,12]}},
 {"row":{"market":"US","make":"Ford","model":"Transit","year":2017,"engine":"3.5 L","gear":"Automatic","drive":"4WD","kind":""},"rules":{"oil":[10000,12]}},
 {"row":{"market":"CA","make":"Ford","model":"Transit","year":2017,"engine":"3.5 L","gear":"Automatic","drive":"4WD","kind":""},"rules":{"oil":[16000,12]}},
 {"row":{"market":"US","make":"Lincoln","model":"MKC","year":2016,"engine":"2.0 L","gear":"Automatic","drive":"4WD","kind":""},"rules":{"oil":[10000,12]}},
 {"row":{"market":"US","make":"Lincoln","model":"Navigator","year":2026,"engine":"3.5 L","gear":"Automatic","drive":"4WD","kind":""},"rules":{"oil":[10000,12]}},
 {"row":{"market":"CA","make":"Lincoln","model":"Navigator","year":2026,"engine":"3.5 L","gear":"Automatic","drive":"4WD","kind":""},"rules":{"oil":[16000,12]}},
 {"row":{"market":"US","make":"Ford","model":"Transit Connect","year":2011,"engine":"2.0 L","gear":"Automatic","drive":"4WD","kind":""},"rules":{"oil":[7500,6],"plug":[105000,0],"air":[30000,0],"cabin":[15000,0],"cool":[105000,72,45000,36],"at":[150000,0]}},
 {"row":{"market":"CA","make":"Ford","model":"Transit Connect","year":2011,"engine":"2.0 L","gear":"Automatic","drive":"4WD","kind":""},"rules":{"oil":[12000,6],"plug":[168000,0],"air":[48000,0],"cabin":[24000,0],"cool":[168000,72,72000,36],"at":[240000,0]}},
 {"row":{"market":"US","make":"Ford","model":"Fiesta","year":2011,"engine":"1.6 L","gear":"Automatic","drive":"4WD","kind":""},"rules":{"oil":[10000,12],"plug":[100000,0],"cabin":[20000,0],"air":[30000,0],"cool":[100000,72,50000,36],"at":[150000,0]}},
 {"row":{"market":"CA","make":"Ford","model":"Fiesta","year":2011,"engine":"1.6 L","gear":"Automatic","drive":"4WD","kind":""},"rules":{"oil":[16000,12],"plug":[160000,0],"cabin":[32000,0],"air":[48000,0],"cool":[160000,72,80000,36],"at":[240000,0]}},
 {"row":{"market":"US","make":"Ford","model":"Flex","year":2015,"engine":"3.5 L","gear":"Automatic","drive":"4WD","kind":""},"rules":{"oil":[10000,12],"plug":[100000,0],"cabin":[20000,0],"air":[30000,0],"cool":[100000,72,50000,36],"at":[150000,0]}},
 {"row":{"market":"CA","make":"Ford","model":"Flex","year":2015,"engine":"3.5 L","gear":"Automatic","drive":"4WD","kind":""},"rules":{"oil":[16000,12],"plug":[160000,0],"cabin":[32000,0],"air":[48000,0],"cool":[160000,72,80000,36],"at":[240000,0]}},
 {"row":{"market":"US","make":"Ford","model":"Taurus","year":2015,"engine":"3.5 L","gear":"Automatic","drive":"4WD","kind":""},"rules":{"oil":[10000,12],"plug":[100000,0],"cabin":[20000,0],"air":[30000,0],"cool":[100000,72,50000,36],"at":[150000,0]}},
 {"row":{"market":"CA","make":"Ford","model":"Taurus","year":2015,"engine":"3.5 L","gear":"Automatic","drive":"4WD","kind":""},"rules":{"oil":[16000,12],"plug":[160000,0],"cabin":[32000,0],"air":[48000,0],"cool":[160000,72,80000,36],"at":[240000,0]}},
 {"row":{"market":"US","make":"Lincoln","model":"MKX","year":2014,"engine":"3.7 L","gear":"Automatic","drive":"4WD","kind":""},"rules":{"oil":[10000,12],"plug":[100000,0],"cabin":[20000,0],"air":[30000,0],"cool":[100000,72,50000,36],"at":[150000,0]}},
 {"row":{"market":"CA","make":"Lincoln","model":"MKX","year":2014,"engine":"3.7 L","gear":"Automatic","drive":"4WD","kind":""},"rules":{"oil":[16000,12],"plug":[160000,0],"cabin":[32000,0],"air":[48000,0],"cool":[160000,72,80000,36],"at":[240000,0]}},
 {"row":{"market":"US","make":"Lincoln","model":"Navigator","year":2015,"engine":"3.5 L","gear":"Automatic","drive":"4WD","kind":""},"rules":{"oil":[10000,12],"plug":[100000,0],"air":[30000,0],"cool":[100000,72,50000,36],"at":[150000,0]}},
 {"row":{"market":"CA","make":"Lincoln","model":"Navigator","year":2015,"engine":"3.5 L","gear":"Automatic","drive":"4WD","kind":""},"rules":{"oil":[16000,12],"plug":[160000,0],"air":[48000,0],"cool":[160000,72,80000,36],"at":[240000,0]}},
 {"row":{"market":"CA","make":"Volvo","year":2015,"model":"S60","engine":"2.5 L · 5 cyl","kind":"","gear":"AS8","drive":"AWD"},"rules":{}},
 {"row":{"market":"US","make":"Volvo","year":2012,"model":"XC60","engine":"3.2 L · 6 cyl","kind":"","gear":"AS8","drive":"AWD"},"rules":{"visit":[7500,0]}},
 {"row":{"market":"US","make":"Volvo","year":2013,"model":"XC60","engine":"3.2 L · 6 cyl","kind":"","gear":"AS8","drive":"AWD"},"rules":{"visit":[10000,12]}},
 {"row":{"market":"US","make":"Volvo","year":2015,"model":"V60","engine":"2.5 L · 5 cyl","kind":"","gear":"AS8","drive":"AWD"},"rules":{}},
 {"row":{"market":"US","make":"Volvo","year":2016,"model":"XC90","engine":"2.0 L · 4 cyl","kind":"","gear":"AS8","drive":"AWD"},"rules":{"oil":[10000,0],"air":[40000,0],"plug":[60000,0]}},
 {"row":{"market":"CA","make":"Land Rover","year":2024,"model":"Discovery Sport","engine":"2.0 L · 4 cyl","kind":"","gear":"AS8","drive":"AWD"},"rules":{"visit":[21000,24]}},
 {"row":{"market":"US","make":"Land Rover","year":2024,"model":"Range Rover Sport","engine":"4.4 L · 8 cyl","kind":"","gear":"AS8","drive":"AWD"},"rules":{}},
 {"row":{"market":"US","make":"Land Rover","year":2023,"model":"Range Rover Evoque","engine":"2.0 L · 4 cyl","kind":"","gear":"AS8","drive":"AWD"},"rules":{"visit":[21000,24]}},
 {"row":{"market":"US","make":"Jaguar","year":2017,"model":"XE","engine":"2.0 L · 4 cyl","kind":"Diesel","gear":"AS8","drive":"AWD"},"rules":{"visit":[10000,12]}},
 {"row":{"market":"US","make":"Jaguar","year":2017,"model":"F-Pace","engine":"3.0 L · 6 cyl","kind":"","gear":"AS8","drive":"AWD"},"rules":{"visit":[16000,12]}},
 {"row":{"market":"CA","make":"Jaguar","year":2013,"model":"XF","engine":"3.0 L · 6 cyl","kind":"","gear":"AS8","drive":"AWD"},"rules":{}},
 {"row":{"market":"US","make":"Aston Martin","year":2024,"model":"DB12","engine":"4.0 L · 8 cyl","kind":"","gear":"AS8","drive":"AWD"},"rules":{"oil":[9300,0],"rearDiff":[40000,0]}},
 {"row":{"market":"CA","make":"Aston Martin","year":2019,"model":"DB11","engine":"5.2 L · 12 cyl","kind":"","gear":"AS8","drive":"AWD"},"rules":{"visit":[16000,12]}},
 {"row":{"market":"US","make":"Ferrari","year":2017,"model":"488 GTB","engine":"3.9 L · 8 cyl","kind":"","gear":"AS8","drive":"AWD"},"rules":{"visit":[12500,12]}},
 {"row":{"market":"CA","make":"Lamborghini","year":2025,"model":"Revuelto","engine":"6.5 L · 12 cyl","kind":"PHEV","gear":"AS8","drive":"AWD"},"rules":{"visit":[15000,12]}},
 {"row":{"market":"US","make":"Honda","model":"CIVIC CNG","year":2006,"engine":"2.4 L · 4 cyl","gear":"A5","drive":"FWD","kind":""},"rules":{"oilLimit":[0,12],"brakeFluid":[0,36]}},
 {"row":{"market":"US","make":"Honda","model":"CIVIC Hybrid","year":2009,"engine":"2.4 L · 4 cyl","gear":"A5","drive":"FWD","kind":"HEV"},"rules":{"oilLimit":[0,12],"brakeFluid":[0,36]}},
 {"row":{"market":"US","make":"Honda","model":"CIVIC COUPE","year":2006,"engine":"2.4 L · 4 cyl","gear":"A5","drive":"FWD","kind":""},"rules":{"oilLimit":[0,12],"brakeFluid":[0,36]}},
 {"row":{"market":"US","make":"Honda","model":"CIVIC","year":2008,"engine":"2.4 L · 4 cyl","gear":"A5","drive":"FWD","kind":""},"rules":{"oilLimit":[0,12],"brakeFluid":[0,36]}},
 {"row":{"market":"US","make":"Honda","model":"ACCORD Hybrid","year":2006,"engine":"2.4 L · 4 cyl","gear":"A5","drive":"FWD","kind":"HEV"},"rules":{"oilLimit":[0,12],"brakeFluid":[0,36]}},
 {"row":{"market":"US","make":"Honda","model":"ACCORD","year":2006,"engine":"2.4 L · 4 cyl","gear":"A5","drive":"FWD","kind":""},"rules":{"oilLimit":[0,12],"brakeFluid":[0,36]}},
 {"row":{"market":"US","make":"Honda","model":"CROSSTOUR","year":2010,"engine":"2.4 L · 4 cyl","gear":"A5","drive":"FWD","kind":""},"rules":{"oilLimit":[0,12],"brakeFluid":[0,36]}},
 {"row":{"market":"US","make":"Honda","model":"PILOT","year":2009,"engine":"2.4 L · 4 cyl","gear":"A5","drive":"FWD","kind":""},"rules":{"oilLimit":[0,12],"brakeFluid":[0,36]}},
 {"row":{"market":"US","make":"Honda","model":"ODYSSEY","year":2011,"engine":"2.4 L · 4 cyl","gear":"A5","drive":"FWD","kind":""},"rules":{"oilLimit":[0,12],"brakeFluid":[0,36]}},
 {"row":{"market":"US","make":"Acura","model":"MDX","year":2014,"engine":"2.4 L · 4 cyl","gear":"A5","drive":"FWD","kind":""},"rules":{"oilLimit":[0,12],"brakeFluid":[0,36]}},
 {"row":{"market":"US","make":"Acura","model":"ZDX","year":2011,"engine":"2.4 L · 4 cyl","gear":"A5","drive":"FWD","kind":""},"rules":{"oilLimit":[0,12],"brakeFluid":[0,36]}},
 {"row":{"market":"US","make":"Honda","model":"Civic","year":2005,"engine":"1.7 L · 4 cyl","gear":"A5","drive":"FWD","kind":""},"rules":{"oilLimit":[10000,12],"rotate":[10000,0],"brakeFluid":[0,36],"cool":[120000,120,60000,60],"oilFilter":[20000,12],"plug":[110000,0],"air":[30000,0],"cabin":[30000,24],"beltCheck":[30000,24],"at":[120000,72,90000,60],"timingBelt":[110000,84]}},
 {"row":{"market":"US","make":"Acura","model":"TSX","year":2005,"engine":"1.7 L · 4 cyl","gear":"A5","drive":"FWD","kind":""},"rules":{"oilLimit":[10000,12],"rotate":[10000,0],"brakeFluid":[0,36],"cool":[120000,120,60000,60],"oilFilter":[20000,12],"plug":[110000,0],"air":[30000,0],"cabin":[30000,24],"beltCheck":[30000,24],"at":[120000,72,90000,60]}},
 {"row":{"market":"US","make":"Honda","model":"Accord Hybrid","year":2005,"engine":"3.0 L · 6 cyl","gear":"A5","drive":"FWD","kind":"HEV"},"rules":{"oilLimit":[7500,12],"rotate":[7500,0],"brakeFluid":[0,36],"cool":[120000,120,60000,60],"timingBelt":[105000,84],"oilFilter":[15000,12],"cabin":[30000,24],"beltCheck":[30000,24]}},
 {"row":{"market":"CA","make":"Honda","model":"Civic","year":2005,"engine":"1.7 L · 4 cyl","gear":"A5","drive":"FWD","kind":""},"rules":{"oilLimit":[8000,6],"rotate":[16000,0],"brakeFluid":[0,36],"cool":[192000,120,96000,60],"oilFilter":[16000,12],"plug":[176000,0],"air":[48000,0],"cabin":[48000,24],"beltCheck":[48000,24],"at":[96000,36,48000,24],"timingBelt":[176000,84]}},
 {"row":{"market":"CA","make":"Acura","model":"TSX","year":2005,"engine":"1.7 L · 4 cyl","gear":"A5","drive":"FWD","kind":""},"rules":{"oilLimit":[8000,6],"rotate":[16000,0],"brakeFluid":[0,36],"cool":[192000,120,96000,60],"oilFilter":[16000,12],"plug":[176000,0],"air":[48000,0],"cabin":[48000,24],"beltCheck":[48000,24],"at":[96000,36,48000,24]}},
 {"row":{"market":"CA","make":"Honda","model":"Pilot","year":2005,"engine":"3.0 L · 6 cyl","gear":"A5","drive":"FWD","kind":""},"rules":{"oilLimit":[6000,6],"rotate":[12000,0],"brakeFluid":[0,36],"cool":[192000,120,96000,60]}},
 {"row":{"market":"CA","make":"Honda","model":"Accord Hybrid","year":2005,"engine":"3.0 L · 6 cyl","gear":"A5","drive":"FWD","kind":"HEV"},"rules":{"oilLimit":[6000,6],"rotate":[12000,0],"brakeFluid":[0,36],"cool":[192000,120,96000,60],"timingBelt":[168000,84],"oilFilter":[6000,6],"cabin":[48000,24],"beltCheck":[48000,24]}},
 {"row":{"market":"CA","year":2017,"make":"Subaru","model":"Forester","engine":"2.5 L · 4 cyl","gear":"M6","drive":"AWD","kind":""},"rules":{"mt":[100000,60],"plug":[100000,60],"brakeFluid":[60000,36]}},
 {"row":{"market":"CA","make":"Pontiac","year":2008,"model":"G6","engine":"2.4 L · 4 cyl","gear":"","drive":"","kind":""},"rules":{"oil":[0,12]}},
 {"row":{"market":"US","make":"Saturn","year":2007,"model":"Vue AWD","engine":"3.5 L · 6 cyl","gear":"","drive":"","kind":""},"rules":{"oil":[0,12]}},
 {"row":{"market":"CA","make":"Hummer","year":2009,"model":"H2 4WD","engine":"6.2 L · 8 cyl","gear":"","drive":"","kind":""},"rules":{"oil":[0,12]}},
 {"row":{"market":"CA","make":"Kia","model":"Sportage","year":2005,"kind":"","engine":"2.0 L · 4 cyl","gear":"Automatic","drive":"FWD"},"rules":{"oil":[8000,4]}},
 {"row":{"market":"CA","make":"Kia","model":"Rio","year":2012,"kind":"","engine":"1.6 L · 4 cyl","gear":"Automatic","drive":"FWD"},"rules":{"oil":[12000,12],"rotate":[12000,12],"oilSevere":[6000,6]}},
 {"row":{"market":"CA","make":"Kia","model":"Sportage","year":2012,"kind":"","engine":"2.4 L · 4 cyl","gear":"Automatic","drive":"FWD"},"rules":{"oil":[12000,12],"oilSevere":[6000,6],"cool":[192000,120,48000,24]}},
 {"row":{"market":"CA","make":"Kia","model":"Sportage","year":2012,"kind":"","engine":"2.0 L · 4 cyl","gear":"Automatic","drive":"FWD"},"rules":{"oil":[5000,6,8000,6],"oilSevere":[5000,3],"cool":[192000,120,48000,24]}},
 {"row":{"market":"CA","make":"Kia","model":"Sorento","year":2014,"kind":"","engine":"2.4 L · 4 cyl","gear":"Automatic","drive":"FWD"},"rules":{"oil":[12000,12],"oilSevere":[6000,6]}},
 {"row":{"market":"US","make":"Kia","model":"Stinger","year":2020,"kind":"","engine":"2.0 L · 4 cyl","gear":"Automatic","drive":"FWD"},"rules":{"oil":[6000,12],"oilSevere":[3000,6],"air":[24000,48],"rotate":[6000,0],"plug":[42000,0]}},
 {"row":{"market":"CA","make":"Hyundai","model":"Accent","year":2012,"kind":"","engine":"1.6 L · 4 cyl","gear":"Automatic","drive":"FWD"},"rules":{"oil":[12000,12],"oilSevere":[6000,6],"plug":[168000,0]}},
 {"row":{"market":"CA","make":"Hyundai","model":"Sonata","year":2014,"kind":"","engine":"2.4 L · 4 cyl","gear":"Automatic","drive":"FWD"},"rules":{"oil":[12000,12],"oilSevere":[6000,6]}},
 {"row":{"market":"CA","make":"Hyundai","model":"Sonata","year":2014,"kind":"","engine":"2.0 L · 4 cyl","gear":"Automatic","drive":"FWD"},"rules":{"oil":[5000,6,8000,6]}},
 {"row":{"market":"CA","make":"Hyundai","model":"Genesis","year":2015,"kind":"","engine":"3.8 L · 6 cyl","gear":"Automatic","drive":"FWD"},"rules":{"oil":[12000,12],"oilSevere":[6000,6]}},
 {"row":{"market":"CA","make":"Hyundai","model":"Sonata","year":2014,"kind":"HEV","engine":"2.0 L · 4 cyl","gear":"Automatic","drive":"FWD"},"rules":{"oil":[12000,12],"oilSevere":[6000,6],"cool":[192000,120,48000,24]}},
 {"row":{"market":"CA","make":"Hyundai","model":"Santa Fe","year":2021,"kind":"","engine":"2.5 L · 4 cyl","gear":"Automatic","drive":"FWD"},"rules":{"oil":[8000,6]}},
 {"row":{"market":"CA","make":"Hyundai","model":"Ioniq 6","year":2025,"kind":"BEV","engine":"Electric","gear":"Automatic","drive":"FWD"},"rules":{"visit":[12000,12],"rotate":[12000,12],"brakeService":[24000,24],"brakeFluid":[48000,48],"coolEV":[200000,120,40000,24]}},
 {"row":{"market":"US","make":"Hyundai","model":"Kona","year":2022,"kind":"BEV","engine":"Electric","gear":"Automatic","drive":"FWD"},"rules":{"rotate":[5000,0],"cabin":[15000,0]}},
 {"row":{"market":"CA","make":"Kia","model":"Optima","year":2017,"kind":"","engine":"2.4 L · 4 cyl","gear":"Automatic","drive":"FWD"},"rules":{"oil":[12000,12]}},
 {"row":{"market":"CA","make":"Kia","model":"Optima","year":2017,"kind":"","engine":"1.6 L · 4 cyl","gear":"Automatic","drive":"FWD"},"rules":{"oil":[10000,6]}},
 {"row":{"market":"CA","make":"Kia","model":"Soul","year":2019,"kind":"","engine":"2.0 L · 4 cyl","gear":"Automatic","drive":"FWD"},"rules":{"oil":[12000,12],"plug":[168000,84]}},
 {"row":{"market":"US","make":"Kia","model":"Sportage","year":2021,"kind":"","engine":"2.0 L · 4 cyl","gear":"Automatic","drive":"FWD"},"rules":{"oil":[6000,12],"plug":[45000,36]}},
 {"row":{"market":"US","make":"Hyundai","model":"Elantra","year":2023,"kind":"","engine":"2.0 L · 4 cyl","gear":"Automatic","drive":"FWD"},"rules":{"oil":[8000,12],"plug":[96000,0]}},
 {"row":{"market":"US","make":"Hyundai","model":"Elantra","year":2023,"kind":"","engine":"1.6 L · 4 cyl","gear":"Automatic","drive":"FWD"},"rules":{"oil":[8000,12],"plug":[48000,0]}},
 {"row":{"market":"US","make":"Hyundai","model":"Sonata","year":2012,"kind":"","engine":"2.4 L · 4 cyl","gear":"Automatic","drive":"FWD"},"rules":{"oil":[7500,12]}},
 {"row":{"market":"US","make":"Hyundai","model":"Sonata","year":2012,"kind":"","engine":"2.0 L · 4 cyl","gear":"Automatic","drive":"FWD"},"rules":{"oil":[3000,6,5000,6]}},
 {"row":{"market":"US","make":"Hyundai","model":"Tucson","year":2016,"kind":"","engine":"2.0 L · 4 cyl","gear":"Automatic","drive":"FWD"},"rules":{"oil":[7500,12]}},
 {"row":{"market":"US","make":"Hyundai","model":"Tucson","year":2016,"kind":"","engine":"1.6 L · 4 cyl","gear":"Automatic","drive":"FWD"},"rules":{"oil":[3000,6,5000,6]}},
 {"row":{"market":"US","make":"Hyundai","model":"Kona","year":2019,"kind":"","engine":"2.0 L · 4 cyl","gear":"Automatic","drive":"FWD"},"rules":{"oil":[7500,12],"plug":[97500,0]}},
 {"row":{"market":"US","make":"Hyundai","model":"Kona","year":2019,"kind":"","engine":"1.6 L · 4 cyl","gear":"Automatic","drive":"FWD"},"rules":{"oil":[6000,12],"plug":[42000,0]}},
 {"row":{"market":"US","make":"Hyundai","model":"Elantra","year":2005,"kind":"","engine":"2.0 L · 4 cyl","gear":"Automatic","drive":"FWD"},"rules":{"oil":[7500,6]}},
 {"row":{"market":"US","make":"Hyundai","model":"Elantra","year":2008,"kind":"","engine":"2.0 L · 4 cyl","gear":"Automatic","drive":"FWD"},"rules":{"oil":[7500,12]}},
 {"row":{"market":"CA","make":"BMW","year":2012,"model":"328i","engine":"2.0 L · 4 cyl","kind":"","gear":"AS8","drive":"RWD"},"rules":{}},
 {"row":{"market":"CA","make":"MINI","year":2005,"model":"Cooper","engine":"1.6 L · 4 cyl","kind":"","gear":"M5","drive":"FWD"},"rules":{"brakeFluid":[0,24]}},
 {"row":{"market":"US","make":"MINI","year":2008,"model":"Cooper Convertible","engine":"1.6 L · 4 cyl","kind":"","gear":"M5","drive":"FWD"},"rules":{}},
 {"row":{"market":"CA","make":"MINI","year":2016,"model":"Cooper S","engine":"2.0 L · 4 cyl","kind":"","gear":"M6","drive":"FWD"},"rules":{}},
 {"row":{"market":"CA","make":"Mercedes-Benz","year":2011,"model":"C 300 4MATIC","engine":"3.0 L · 6 cyl","kind":"","gear":"AS7","drive":"AWD"},"rules":{}},
 {"row":{"market":"CA","make":"Mercedes-Benz","year":2013,"model":"ML 350 Bluetec 4MATIC","engine":"3.0 L · 6 cyl","kind":"Diesel","gear":"AS7","drive":"AWD"},"rules":{"oil":[15000,12],"brakeFluid":[0,24],"fuelFilter":[45000,36]}},
 {"row":{"market":"CA","make":"Mercedes-Benz","year":2019,"model":"AMG C 63 S","engine":"4.0 L · 8 cyl","kind":"","gear":"AS9","drive":"RWD"},"rules":{"oil":[15000,12],"brakeFluid":[0,24]}},
 {"row":{"market":"US","make":"Mercedes-Benz","year":2014,"model":"E350 4matic (wagon)","engine":"3.5 L · 6 cyl","kind":"","gear":"Automatic (S7)","drive":"AWD"},"rules":{"oil":[10000,12]}},
 {"row":{"market":"US","make":"Mercedes-Benz","year":2015,"model":"E250 BlueTEC","engine":"2.1 L · 4 cyl","kind":"Diesel","gear":"Automatic (S7)","drive":"RWD"},"rules":{"oil":[10000,12],"brakeFluid":[20000,24]}},
 {"row":{"market":"US","make":"Mercedes-Benz","year":2005,"model":"SL600","engine":"5.5 L · 12 cyl","kind":"","gear":"Automatic (S5)","drive":"RWD"},"rules":{"brakeFluid":[0,24]}},
 {"row":{"market":"US","make":"Porsche","year":2018,"model":"911 GT3","engine":"4.0 L · 6 cyl","kind":"","gear":"Manual 6-spd","drive":"RWD"},"rules":{"oil":[12000,12]}},
 {"row":{"market":"CA","make":"Porsche","year":2020,"model":"Cayenne S","engine":"2.9 L · 6 cyl","kind":"","gear":"AS8","drive":"AWD"},"rules":{"oil":[15000,12]}},
 {"row":{"market":"CA","make":"Porsche","year":2017,"model":"911 Carrera S","engine":"3.0 L · 6 cyl","kind":"","gear":"M7","drive":"RWD"},"rules":{"oil":[15000,12],"visit":[30000,24],"brakeFluid":[0,24]}},
 {"row":{"market":"CA","make":"Porsche","year":2022,"model":"718 Cayman","engine":"2.0 L · 4 cyl","kind":"","gear":"M6","drive":"RWD"},"rules":{"oil":[15000,12],"visit":[30000,24],"brakeFluid":[0,24]}},
 {"row":{"market":"CA","make":"Porsche","year":2022,"model":"Taycan 4S","engine":"Electric","kind":"BEV","gear":"A2","drive":"AWD"},"rules":{}},
 {"row":{"market":"CA","make":"Nissan","year":2018,"model":"SENTRA","engine":"1.8 L · 4 cyl","kind":"","gear":"A6","drive":"RWD"},"rules":{"oil":[8000,6],"plug":[168000,0]}},
 {"row":{"market":"CA","make":"Nissan","year":2017,"model":"ROGUE","engine":"2.5 L · 4 cyl","kind":"","gear":"A6","drive":"RWD"},"rules":{"oil":[8000,6],"plug":[168000,0]}},
 {"row":{"market":"CA","make":"Nissan","year":2020,"model":"ROGUE","engine":"2.5 L · 4 cyl","kind":"","gear":"A6","drive":"RWD"},"rules":{"oil":[12000,6],"air":[48000,24]}},
 {"row":{"market":"CA","make":"Nissan","year":2020,"model":"PATHFINDER","engine":"3.5 L · 6 cyl","kind":"","gear":"A6","drive":"RWD"},"rules":{"oil":[12000,6],"air":[48000,24]}},
 {"row":{"market":"CA","make":"Nissan","year":2020,"model":"MURANO","engine":"3.5 L · 6 cyl","kind":"","gear":"A6","drive":"RWD"},"rules":{"oil":[12000,6],"air":[48000,24]}},
 {"row":{"market":"CA","make":"Nissan","year":2019,"model":"MURANO","engine":"3.5 L · 6 cyl","kind":"","gear":"A6","drive":"RWD"},"rules":{"oil":[8000,6],"plug":[168000,0]}},
 {"row":{"market":"CA","make":"Nissan","year":2020,"model":"KICKS","engine":"1.6 L · 4 cyl","kind":"","gear":"A6","drive":"RWD"},"rules":{"oil":[12000,6],"air":[48000,24]}},
 {"row":{"market":"CA","make":"Nissan","year":2018,"model":"KICKS","engine":"1.6 L · 4 cyl","kind":"","gear":"A6","drive":"RWD"},"rules":{"oil":[8000,6],"plug":[168000,0]}},
 {"row":{"market":"CA","make":"Nissan","year":2018,"model":"QASHQAI","engine":"2.0 L · 4 cyl","kind":"","gear":"A6","drive":"RWD"},"rules":{"oil":[8000,6],"plug":[168000,0]}},
 {"row":{"market":"US","make":"Nissan","year":2019,"model":"SENTRA","engine":"1.8 L · 4 cyl","kind":"","gear":"A6","drive":"RWD"},"rules":{"oil":[5000,6],"plug":[105000,0]}},
 {"row":{"market":"US","make":"Nissan","year":2019,"model":"ROGUE","engine":"2.5 L · 4 cyl","kind":"","gear":"A6","drive":"RWD"},"rules":{"oil":[5000,6],"plug":[105000,0]}},
 {"row":{"market":"US","make":"Nissan","year":2020,"model":"ROGUE","engine":"2.5 L · 4 cyl","kind":"","gear":"A6","drive":"RWD"},"rules":{"oil":[7500,6],"air":[30000,24]}},
 {"row":{"market":"US","make":"Nissan","year":2017,"model":"ROGUE","engine":"2.5 L · 4 cyl","kind":"","gear":"A6","drive":"RWD"},"rules":{"oil":[5000,6],"plug":[105000,0]}},
 {"row":{"market":"US","make":"Nissan","year":2018,"model":"ROGUE SPORT","engine":"2.0 L · 4 cyl","kind":"","gear":"A6","drive":"RWD"},"rules":{"oil":[5000,6],"plug":[105000,0]}},
 {"row":{"market":"US","make":"Nissan","year":2019,"model":"PATHFINDER","engine":"3.5 L · 6 cyl","kind":"","gear":"A6","drive":"RWD"},"rules":{"oil":[5000,6],"plug":[105000,0]}},
 {"row":{"market":"US","make":"Nissan","year":2017,"model":"PATHFINDER","engine":"3.5 L · 6 cyl","kind":"","gear":"A6","drive":"RWD"},"rules":{"oil":[5000,6],"plug":[105000,0]}},
 {"row":{"market":"US","make":"Nissan","year":2018,"model":"PATHFINDER","engine":"3.5 L · 6 cyl","kind":"","gear":"A6","drive":"RWD"},"rules":{"oil":[5000,6],"plug":[105000,0]}},
 {"row":{"market":"US","make":"Nissan","year":2018,"model":"FRONTIER","engine":"4.0 L · 6 cyl","kind":"","gear":"A6","drive":"RWD"},"rules":{"oil":[5000,6],"plug":[105000,0]}},
 {"row":{"market":"US","make":"Nissan","year":2019,"model":"FRONTIER","engine":"4.0 L · 6 cyl","kind":"","gear":"A6","drive":"RWD"},"rules":{"oil":[5000,6],"plug":[105000,0]}},
 {"row":{"market":"US","make":"Nissan","year":2017,"model":"FRONTIER","engine":"4.0 L · 6 cyl","kind":"","gear":"A6","drive":"RWD"},"rules":{"oil":[5000,6],"plug":[105000,0]}},
 {"row":{"market":"US","make":"Nissan","year":2018,"model":"VERSA","engine":"1.6 L · 4 cyl","kind":"","gear":"A6","drive":"RWD"},"rules":{"oil":[5000,6],"plug":[105000,0]}},
 {"row":{"market":"US","make":"Nissan","year":2020,"model":"VERSA","engine":"1.6 L · 4 cyl","kind":"","gear":"A6","drive":"RWD"},"rules":{"oil":[7500,6],"air":[30000,24]}},
 {"row":{"market":"US","make":"Nissan","year":2019,"model":"VERSA","engine":"1.6 L · 4 cyl","kind":"","gear":"A6","drive":"RWD"},"rules":{"oil":[5000,6],"plug":[105000,0]}},
 {"row":{"market":"US","make":"Nissan","year":2019,"model":"VERSA NOTE","engine":"1.6 L · 4 cyl","kind":"","gear":"A6","drive":"RWD"},"rules":{"oil":[5000,6],"plug":[105000,0]}},
 {"row":{"market":"US","make":"Nissan","year":2019,"model":"MURANO","engine":"3.5 L · 6 cyl","kind":"","gear":"A6","drive":"RWD"},"rules":{"oil":[5000,6],"plug":[105000,0]}},
 {"row":{"market":"US","make":"Nissan","year":2017,"model":"MURANO","engine":"3.5 L · 6 cyl","kind":"","gear":"A6","drive":"RWD"},"rules":{"oil":[5000,6],"plug":[105000,0]}},
 {"row":{"market":"US","make":"Nissan","year":2018,"model":"MAXIMA","engine":"3.5 L · 6 cyl","kind":"","gear":"A6","drive":"RWD"},"rules":{"oil":[5000,6],"plug":[105000,0]}},
 {"row":{"market":"US","make":"Nissan","year":2020,"model":"MAXIMA","engine":"3.5 L · 6 cyl","kind":"","gear":"A6","drive":"RWD"},"rules":{"oil":[7500,6],"air":[30000,24]}},
 {"row":{"market":"US","make":"Nissan","year":2017,"model":"MAXIMA","engine":"3.5 L · 6 cyl","kind":"","gear":"A6","drive":"RWD"},"rules":{"oil":[5000,6],"plug":[105000,0]}},
 {"row":{"market":"US","make":"Nissan","year":2019,"model":"MAXIMA","engine":"3.5 L · 6 cyl","kind":"","gear":"A6","drive":"RWD"},"rules":{"oil":[5000,6],"plug":[105000,0]}},
 {"row":{"market":"US","make":"Nissan","year":2018,"model":"ARMADA","engine":"5.6 L · 8 cyl","kind":"","gear":"A6","drive":"RWD"},"rules":{"oil":[5000,6],"plug":[105000,0]}},
 {"row":{"market":"US","make":"Nissan","year":2020,"model":"ARMADA","engine":"5.6 L · 8 cyl","kind":"","gear":"A6","drive":"RWD"},"rules":{"oil":[7500,6],"air":[30000,24]}},
 {"row":{"market":"US","make":"Nissan","year":2018,"model":"KICKS","engine":"1.6 L · 4 cyl","kind":"","gear":"A6","drive":"RWD"},"rules":{"oil":[5000,6],"plug":[105000,0]}},
 {"row":{"market":"US","make":"Nissan","year":2020,"model":"ROGUE SPORT","engine":"2.0 L · 4 cyl","kind":"","gear":"A6","drive":"RWD"},"rules":{"oil":[7500,6],"air":[30000,24]}},
 {"row":{"market":"US","make":"Nissan","year":2018,"model":"370Z COUPE","engine":"3.7 L · 6 cyl","kind":"","gear":"A6","drive":"RWD"},"rules":{"oil":[5000,6],"plug":[105000,0]}},
 {"row":{"market":"US","make":"Nissan","year":2017,"model":"370Z ROADSTER","engine":"3.7 L · 6 cyl","kind":"","gear":"A6","drive":"RWD"},"rules":{"oil":[5000,6],"plug":[105000,0]}},
 {"row":{"market":"US","make":"Nissan","year":2020,"model":"370Z COUPE","engine":"3.7 L · 6 cyl","kind":"","gear":"A6","drive":"RWD"},"rules":{"oil":[7500,6],"air":[30000,24]}},
 {"row":{"market":"CA","make":"Nissan","year":2019,"model":"SENTRA","engine":"1.8 L · 4 cyl","kind":"","gear":"A6","drive":"RWD"},"rules":{"oil":[8000,6],"plug":[168000,0]}},
 {"row":{"market":"CA","make":"Nissan","year":2018,"model":"ROGUE","engine":"2.5 L · 4 cyl","kind":"","gear":"A6","drive":"RWD"},"rules":{"oil":[8000,6],"plug":[168000,0]}},
 {"row":{"market":"CA","make":"Nissan","year":2019,"model":"ROGUE","engine":"2.5 L · 4 cyl","kind":"","gear":"A6","drive":"RWD"},"rules":{"oil":[8000,6],"plug":[168000,0]}},
 {"row":{"market":"CA","make":"Nissan","year":2019,"model":"KICKS","engine":"1.6 L · 4 cyl","kind":"","gear":"A6","drive":"RWD"},"rules":{"oil":[8000,6],"plug":[168000,0]}},
 {"row":{"market":"US","make":"Nissan","year":2018,"model":"SENTRA","engine":"1.8 L · 4 cyl","kind":"","gear":"A6","drive":"RWD"},"rules":{"oil":[5000,6],"plug":[105000,0]}},
 {"row":{"market":"US","make":"Nissan","year":2017,"model":"SENTRA","engine":"1.8 L · 4 cyl","kind":"","gear":"A6","drive":"RWD"},"rules":{"oil":[5000,6],"plug":[105000,0]}},
 {"row":{"market":"US","make":"Nissan","year":2018,"model":"ROGUE","engine":"2.5 L · 4 cyl","kind":"","gear":"A6","drive":"RWD"},"rules":{"oil":[5000,6],"plug":[105000,0]}},
 {"row":{"market":"US","make":"Nissan","year":2019,"model":"ROGUE SPORT","engine":"2.0 L · 4 cyl","kind":"","gear":"A6","drive":"RWD"},"rules":{"oil":[5000,6],"plug":[105000,0]}},
 {"row":{"market":"US","make":"Nissan","year":2019,"model":"ROGUE HYBRID","engine":"2.0 L · 4 cyl","kind":"HEV","gear":"A6","drive":"RWD"},"rules":{"oil":[5000,6],"plug":[105000,0]}},
 {"row":{"market":"US","make":"Nissan","year":2017,"model":"VERSA","engine":"1.6 L · 4 cyl","kind":"","gear":"A6","drive":"RWD"},"rules":{"oil":[5000,6],"plug":[105000,0]}},
 {"row":{"market":"US","make":"Nissan","year":2017,"model":"VERSA NOTE","engine":"1.6 L · 4 cyl","kind":"","gear":"A6","drive":"RWD"},"rules":{"oil":[5000,6],"plug":[105000,0]}},
 {"row":{"market":"US","make":"Nissan","year":2018,"model":"VERSA NOTE","engine":"1.6 L · 4 cyl","kind":"","gear":"A6","drive":"RWD"},"rules":{"oil":[5000,6],"plug":[105000,0]}},
 {"row":{"market":"US","make":"Nissan","year":2018,"model":"MURANO","engine":"3.5 L · 6 cyl","kind":"","gear":"A6","drive":"RWD"},"rules":{"oil":[5000,6],"plug":[105000,0]}},
 {"row":{"market":"US","make":"Nissan","year":2019,"model":"ARMADA","engine":"5.6 L · 8 cyl","kind":"","gear":"A6","drive":"RWD"},"rules":{"oil":[5000,6],"plug":[105000,0]}},
 {"row":{"market":"US","make":"Nissan","year":2017,"model":"ARMADA","engine":"5.6 L · 8 cyl","kind":"","gear":"A6","drive":"RWD"},"rules":{"oil":[5000,6],"plug":[105000,0]}},
 {"row":{"market":"US","make":"Nissan","year":2017,"model":"ROGUE SPORT","engine":"2.0 L · 4 cyl","kind":"","gear":"A6","drive":"RWD"},"rules":{"oil":[5000,6],"plug":[105000,0]}},
 {"row":{"market":"CA","make":"Nissan","year":2021,"model":"SENTRA","engine":"2.0 L · 4 cyl","kind":"","gear":"A6","drive":"RWD"},"rules":{"oil":[16000,12],"brakeFluid":[32000,24]}},
 {"row":{"market":"CA","make":"Nissan","year":2022,"model":"PATHFINDER","engine":"3.5 L · 6 cyl","kind":"","gear":"A6","drive":"RWD"},"rules":{"oil":[16000,12],"brakeFluid":[32000,24]}},
 {"row":{"market":"CA","make":"Nissan","year":2022,"model":"FRONTIER","engine":"3.8 L · 6 cyl","kind":"","gear":"A6","drive":"RWD"},"rules":{"oil":[12000,6],"air":[48000,24]}},
 {"row":{"market":"CA","make":"Nissan","year":2022,"model":"VERSA","engine":"1.6 L · 4 cyl","kind":"","gear":"A6","drive":"RWD"},"rules":{"oil":[12000,6],"air":[48000,24]}},
 {"row":{"market":"CA","make":"Nissan","year":2024,"model":"MURANO","engine":"3.5 L · 6 cyl","kind":"","gear":"A6","drive":"RWD"},"rules":{"oil":[12000,6],"air":[48000,24]}},
 {"row":{"market":"CA","make":"Nissan","year":2021,"model":"KICKS","engine":"1.6 L · 4 cyl","kind":"","gear":"A6","drive":"RWD"},"rules":{"oil":[12000,6],"air":[48000,24]}},
 {"row":{"market":"CA","make":"Nissan","year":2022,"model":"KICKS","engine":"1.6 L · 4 cyl","kind":"","gear":"A6","drive":"RWD"},"rules":{"oil":[12000,6],"air":[48000,24]}},
 {"row":{"market":"CA","make":"Nissan","year":2021,"model":"QASHQAI","engine":"2.0 L · 4 cyl","kind":"","gear":"A6","drive":"RWD"},"rules":{"oil":[12000,6],"air":[48000,24]}},
 {"row":{"market":"US","make":"Nissan","year":2021,"model":"LEAF","engine":"Electric","kind":"BEV","gear":"A6","drive":"RWD"},"rules":{"rotate":[7500,6],"brakeFluid":[30000,24]}},
 {"row":{"market":"CA","make":"Nissan","year":2023,"model":"PATHFINDER","engine":"3.5 L · 6 cyl","kind":"","gear":"A6","drive":"RWD"},"rules":{"oil":[16000,12],"brakeFluid":[32000,24]}},
 {"row":{"market":"CA","make":"Nissan","year":2023,"model":"FRONTIER","engine":"3.8 L · 6 cyl","kind":"","gear":"A6","drive":"RWD"},"rules":{"oil":[12000,6],"air":[48000,24]}},
 {"row":{"market":"CA","make":"Nissan","year":2023,"model":"ALTIMA","engine":"2.5 L · 4 cyl","kind":"","gear":"A6","drive":"RWD"},"rules":{"oil":[16000,12],"brakeFluid":[32000,24]}},
 {"row":{"market":"CA","make":"Ford","year":2008,"model":"Escape","engine":"3.0 L · 6 cyl","gear":"","drive":"","kind":""},"rules":{"oil":[12000,6],"air":[48000,0]}},
 {"row":{"market":"CA","make":"Ford","year":2005,"model":"F-150 4WD","engine":"5.4 L · 8 cyl","gear":"","drive":"","kind":""},"rules":{"oil":[10000,6],"oilSevere":[5000,3]}},
 {"row":{"market":"CA","make":"Lincoln","year":2009,"model":"Navigator","engine":"5.4 L · 8 cyl","gear":"","drive":"","kind":""},"rules":{"oil":[12000,6]}},
 {"row":{"market":"CA","make":"Dodge","year":2017,"model":"Charger","engine":"3.6 L · 6 cyl","gear":"","drive":"","kind":""},"rules":{"oil":[16000,12]}},
 {"row":{"market":"CA","make":"Jeep","year":2011,"model":"Grand Cherokee 4WD","engine":"3.6 L · 6 cyl","gear":"","drive":"","kind":""},"rules":{"oil":[13000,6]}},
 {"row":{"market":"CA","make":"Mazda","year":2009,"model":"B4000 4WD","engine":"4.0 L · 6 cyl","gear":"","drive":"","kind":""},"rules":{"oil":[8000,4]}},
 {"row":{"market":"CA","make":"Rivian","year":2024,"model":"R1T","engine":"BEV","gear":"A1","drive":"AWD","kind":"BEV"},"rules":{"rotate":[12000,0],"brakeFluid":[0,36]}},
 {"row":{"market":"US","make":"Lucid","year":2025,"model":"Air Touring","engine":"BEV","gear":"A1","drive":"AWD","kind":"BEV"},"rules":{"visit":[12000,12]}},
 {"row":{"market":"MX","make":"Mazda","year":2026,"model":"CX-5","engine":"2.5 L · 4 cyl","gear":"","drive":"","kind":""},"rules":{"visit":[10000,12]}},
 {"row":{"market":"CA","make":"Nissan","model":"Frontier 4WD","year":2016,"engine":"4.0 L · 6 cyl","gear":"M6","drive":"4WD","kind":""},"rules":{"mt":[64000,48],"cool":[168000,84,120000,60],"brakeFluid":[16000,12]}},
 {"row":{"market":"CA","make":"Nissan","model":"Sentra","year":2016,"engine":"1.8 L · 4 cyl","gear":"AV","drive":"FWD","kind":""},"rules":{"oil":[8000,6],"air":[48000,36],"cabin":[24000,18],"plug":[168000,126]}},
 {"row":{"market":"CA","make":"Porsche","model":"Macan S","year":2026,"engine":"2.9 L · 6 cyl","gear":"AM7","drive":"AWD","kind":""},"rules":{"visit":[15000,12]}},
 {"row":{"market":"CA","make":"Lexus","year":2025,"model":"UX 300h AWD","engine":"2.0 L · 4 cyl","kind":"HEV","gear":"A6","drive":"AWD"},"rules":{"oil":[16000,0],"brakeFluid":[48000,0]}},
 {"row":{"market":"CA","make":"Toyota","year":2026,"model":"Sienna Limited AWD 7-Pass","engine":"2.5 L · 4 cyl","kind":"HEV","gear":"AV","drive":"AWD"},"rules":{"oil":[0,12],"rotate":[0,6]}},
 {"row":{"market":"US","make":"Lexus","year":2006,"model":"ES 330","engine":"3.3 L · 6 cyl","kind":"","gear":"A6","drive":"RWD"},"rules":{"oil":[5000,6],"timingBelt":[90000,108]}},
 {"row":{"market":"US","make":"Lexus","year":2007,"model":"GS 430","engine":"4.3 L · 8 cyl","kind":"","gear":"A6","drive":"RWD"},"rules":{"plug":[120000,144],"cabin":[30000,36]}},
 {"row":{"market":"US","make":"Lexus","year":2008,"model":"LS 460 L","engine":"4.6 L · 8 cyl","kind":"","gear":"A6","drive":"RWD"},"rules":{"plug":[60000,72],"cabin":[10000,12]}},
 {"row":{"market":"US","make":"Lexus","year":2010,"model":"IS F","engine":"5.0 L · 8 cyl","kind":"","gear":"A6","drive":"RWD"},"rules":{"rearDiff":[60000,72]}},
 {"row":{"market":"US","make":"Lexus","year":2011,"model":"GS 350 AWD","engine":"3.5 L · 6 cyl","kind":"","gear":"A6","drive":"AWD"},"rules":{"oil":[5000,6],"plug":[60000,72]}},
 {"row":{"market":"US","make":"Lexus","year":2011,"model":"RX 450h AWD","engine":"3.5 L · 6 cyl","kind":"HEV","gear":"A6","drive":"AWD"},"rules":{"oil":[10000,12],"inverter":[150000,180,50000,60]}},
 {"row":{"market":"US","make":"Lexus","year":2020,"model":"LC 500","engine":"5.0 L · 8 cyl","kind":"","gear":"A6","drive":"RWD"},"rules":{"oil":[5000,6],"plug":[60000,72]}},
 {"row":{"market":"US","make":"Lexus","year":2020,"model":"LX 570 4WD","engine":"5.7 L · 8 cyl","kind":"","gear":"A6","drive":"4WD"},"rules":{"oil":[10000,12],"cabin":[30000,36]}},
 {"row":{"market":"US","make":"Lexus","year":2022,"model":"ES 300h","engine":"2.5 L · 4 cyl","kind":"HEV","gear":"A6","drive":"RWD"},"rules":{"oil":[10000,12],"plug":[120000,144]}},
 {"row":{"market":"US","make":"Honda","model":"Civic 4Dr","year":2018,"engine":"2.0 L · 4 cyl","gear":"Automatic 6-spd","drive":"","kind":""},"rules":{"oilLimit":[0,12],"brakeFluid":[0,36]}},
 {"row":{"market":"US","make":"Honda","model":"Civic Hatchback Hybrid","year":2026,"engine":"2.0 L · 4 cyl","gear":"Automatic 6-spd","drive":"","kind":"HEV"},"rules":{"oilLimit":[0,12],"brakeFluid":[0,36]}},
 {"row":{"market":"US","make":"Honda","model":"Odyssey","year":2005,"engine":"2.0 L · 4 cyl","gear":"Automatic 6-spd","drive":"","kind":""},"rules":{"oilLimit":[0,12],"brakeFluid":[0,36]}},
 {"row":{"market":"CA","make":"Honda","model":"Ridgeline AWD","year":2025,"engine":"2.0 L · 4 cyl","gear":"Automatic 6-spd","drive":"AWD","kind":""},"rules":{"oilLimit":[0,12],"brakeFluid":[0,36]}},
 {"row":{"market":"CA","make":"Acura","model":"TL","year":2012,"engine":"2.0 L · 4 cyl","gear":"Automatic 6-spd","drive":"","kind":""},"rules":{"oilLimit":[0,12],"brakeFluid":[0,36]}},
 {"row":{"market":"US","make":"Acura","model":"RDX AWD","year":2023,"engine":"2.0 L · 4 cyl","gear":"Automatic 6-spd","drive":"AWD","kind":""},"rules":{"oilLimit":[0,12],"brakeFluid":[0,36]}},
 {"row":{"market":"MX","make":"Honda","model":"CR-V Hybrid","year":2025,"engine":"2.0 L · 4 cyl","gear":"Automatic 6-spd","drive":"","kind":"HEV"},"rules":{"oil":[10000,12],"brakeService":[10000,12],"rotate":[10000,12]}},
 {"row":{"market":"US","make":"Subaru","model":"Forester AWD","year":2010,"engine":"2.0 L · 4 cyl","gear":"Automatic 6-spd","drive":"AWD","kind":""},"rules":{"air":[30000,30],"brakeFluid":[30000,30],"cool":[137500,132,75000,72],"fuelFilter":[60000,60]}},
 {"row":{"market":"US","make":"Subaru","model":"Outback AWD","year":2025,"engine":"2.0 L · 4 cyl","gear":"Automatic 6-spd","drive":"AWD","kind":""},"rules":{"air":[30000,30],"brakeFluid":[30000,30],"cool":[137500,132,75000,72],"plug":[60000,60],"oil":[6000,6],"rotate":[6000,6],"brakes":[12000,12],"cabin":[12000,12],"beltCheck":[30000,30],"fuelFilter":[72000,72],"oilSevere":[3000,3]}},
 {"row":{"market":"US","make":"Subaru","model":"BRZ","year":2018,"engine":"2.0 L · 4 cyl","gear":"Automatic 6-spd","drive":"","kind":""},"rules":{"air":[30000,30],"brakeFluid":[30000,30],"cool":[137500,132,75000,72],"plug":[60000,60],"oil":[6000,6],"rotate":[6000,6],"brakes":[12000,12],"cabin":[12000,12],"beltCheck":[30000,30],"fuelFilter":[72000,72],"oilSevere":[3000,3],"rearDiff":[60000,48],"at":[60000,60]}},
 {"row":{"market":"US","make":"Subaru","model":"Forester Hybrid AWD","year":2025,"engine":"2.0 L · 4 cyl","gear":"Automatic 6-spd","drive":"AWD","kind":"HEV"},"rules":{"air":[30000,30],"brakeFluid":[30000,30],"cool":[137500,132,75000,72],"plug":[60000,60],"oil":[6000,6],"rotate":[6000,6],"brakes":[12000,12],"cabin":[12000,12],"beltCheck":[30000,30],"fuelFilter":[72000,72],"oilSevere":[3000,3]}},
 {"row":{"market":"CA","make":"Subaru","model":"Outback AWD","year":2008,"engine":"2.5 L · 4 cyl","gear":"A4","drive":"AWD","kind":""},"rules":{"oil":[6000,6],"air":[24000,24],"rotate":[24000,24],"brakeService":[24000,24],"brakeFluid":[48000,48],"rearDiff":[72000,72],"frontDiff":[72000,72],"at":[72000,72]}},
 {"row":{"market":"MX","make":"Subaru","model":"Crosstrek","year":2025,"engine":"2.0 L · 4 cyl","gear":"Automatic 6-spd","drive":"","kind":""},"rules":{"visit":[12000,12]}},
 {"row":{"market":"US","make":"Infiniti","model":"QX60 AWD","year":2016,"engine":"3.5 L · 6 cyl","gear":"","drive":"","kind":""},"rules":{"oil":[5000,6],"cool":[105000,84,75000,60]}},
 {"row":{"market":"US","make":"Nissan","model":"Sentra","year":2012,"engine":"2.0 L · 4 cyl","gear":"","drive":"","kind":""},"rules":{"oil":[7500,6],"oilSevere":[3750,3],"brakeFluid":[30000,24]}},
 {"row":{"market":"US","make":"Nissan","model":"Altima","year":2020,"engine":"2.0 L · 4 cyl · Turbo","gear":"","drive":"","kind":""},"rules":{"oil":[7500,12]}},
 {"row":{"market":"CA","make":"Nissan","model":"Rogue AWD","year":2023,"engine":"2.5 L · 4 cyl","gear":"","drive":"","kind":""},"rules":{"oil":[16000,12]}},
 {"row":{"market":"CA","make":"Nissan","model":"Rogue AWD","year":2023,"engine":"1.5 L · 3 cyl","gear":"","drive":"","kind":""},"rules":{"oil":[12000,12]}},
 {"row":{"market":"US","make":"Mitsubishi","model":"Outlander Sport 4WD","year":2022,"engine":"2 L · 4 cyl","gear":"","drive":"","kind":""},"rules":{"oil":[7500,6],"oilSevere":[3750,3]}},
 {"row":{"market":"US","make":"Mitsubishi","model":"Outlander 4WD","year":2022,"engine":"2.5 L · 4 cyl","gear":"","drive":"","kind":""},"rules":{"oil":[10000,12],"cool":[105000,84,75000,60]}},
 {"row":{"market":"CA","make":"Mitsubishi","model":"Outlander AWD","year":2025,"engine":"2.5 L · 4 cyl","gear":"","drive":"","kind":""},"rules":{"oil":[16000,10],"brakeFluid":[48000,30]}},
 {"row":{"market":"CA","make":"Suzuki","model":"SX4 AWD","year":2013,"engine":"2 L · 4 cyl","gear":"","drive":"","kind":""},"rules":{"plug":[100000,60]}},
 {"row":{"market":"MX","make":"Nissan","model":"Versa","year":2025,"engine":"1.6 L · 4 cyl","gear":"","drive":"","kind":""},"rules":{"visit":[10000,6]}},
 {"row":{"market":"US","make":"Lexus","year":2023,"model":"RX 350 AWD","engine":"2.4 L · 4 cyl · Turbo","kind":"","gear":"A6","drive":"AWD"},"rules":{"plug":[40000,48],"brakeFluid":[30000,36]}},
 {"row":{"market":"US","make":"Lexus","year":2018,"model":"IS 300 AWD","engine":"3.5 L · 6 cyl","kind":"","gear":"A6","drive":"AWD"},"rules":{"plug":[60000,72]}},
 {"row":{"market":"US","make":"Lexus","year":2018,"model":"IS 300","engine":"2.0 L · 4 cyl · Turbo","kind":"","gear":"A6","drive":"RWD"},"rules":{"plug":[40000,48]}},
 {"row":{"market":"US","make":"Toyota","year":2024,"model":"RAV4 Hybrid AWD","engine":"2.5 L · 4 cyl · HEV","kind":"HEV","gear":"A6","drive":"AWD"},"rules":{"oil":[10000,12],"inverter":[150000,180,50000,60]}},
 {"row":{"market":"US","make":"Toyota","year":2024,"model":"Grand Highlander Hybrid MAX AWD","engine":"2.4 L · 4 cyl · HEV","kind":"HEV","gear":"A6","drive":"AWD"},"rules":{"plug":[40000,48]}},
 {"row":{"market":"US","make":"Toyota","year":2024,"model":"Grand Highlander Hybrid AWD","engine":"2.5 L · 4 cyl · HEV","kind":"HEV","gear":"A6","drive":"AWD"},"rules":{"plug":[120000,144]}},
 {"row":{"market":"US","make":"Toyota","year":2023,"model":"Tacoma 4WD","engine":"3.5 L · 6 cyl","kind":"","gear":"A6","drive":"4WD"},"rules":{"plug":[60000,72],"cabin":[20000,24]}},
 {"row":{"market":"US","make":"Toyota","year":2025,"model":"Highlander AWD","engine":"2.4 L · 4 cyl · Turbo","kind":"","gear":"A6","drive":"AWD"},"rules":{"plug":[40000,0],"air":[30000,0]}},
 {"row":{"market":"US","make":"Toyota","year":2005,"model":"Camry","engine":"3.0 L · 6 cyl","kind":"","gear":"A6","drive":"RWD"},"rules":{"oil":[5000,6],"timingBelt":[90000,108]}},
 {"row":{"market":"US","make":"Toyota","year":2023,"model":"bZ4X AWD","engine":"BEV","kind":"BEV","gear":"A6","drive":"AWD"},"rules":{"cabin":[30000,36]}},
 {"row":{"market":"US","make":"Scion","year":2015,"model":"xB","engine":"2.4 L · 4 cyl","kind":"","gear":"A6","drive":"RWD"},"rules":{"oil":[5000,6]}},
 {"row":{"market":"US","make":"Toyota","year":2016,"model":"Scion tC","engine":"2.5 L · 4 cyl","kind":"","gear":"A6","drive":"RWD"},"rules":{"oil":[10000,12]}},
 {"row":{"market":"CA","make":"Toyota","year":2008,"model":"4Runner 4WD","engine":"4.0 L · 6 cyl","kind":"","gear":"A6","drive":"4WD"},"rules":{"plug":[48000,36],"air":[48000,0]}},
 {"row":{"market":"CA","make":"Toyota","year":2015,"model":"Tacoma 4WD","engine":"4.0 L · 6 cyl","kind":"","gear":"A6","drive":"4WD"},"rules":{"plug":[48000,36],"brakeFluid":[48000,36]}},
 {"row":{"market":"CA","make":"Lexus","year":2022,"model":"RX 450h AWD","engine":"3.5 L · 6 cyl · HEV","kind":"HEV","gear":"A6","drive":"AWD"},"rules":{"oil":[16000,0],"brakeFluid":[48000,0]}},
 {"row":{"year":2025,"model":"CX-5 4WD","engine":"2.5 L · 4 cyl · Turbo","kind":"","market":"US","make":"Mazda","gear":"Automatic","drive":""},"rules":{"plug":[40000,0]}},
 {"row":{"year":2026,"model":"CX-5 AWD","engine":"2.5 L · 4 cyl","kind":"","market":"US","make":"Mazda","gear":"Automatic","drive":""},"rules":{"plug":[70000,0]}},
 {"row":{"year":2025,"model":"CX-50 Hybrid AWD","engine":"2.5 L · 4 cyl · HEV","kind":"HEV","market":"US","make":"Mazda","gear":"Automatic","drive":""},"rules":{"plug":[120000,0]}},
 {"row":{"year":2023,"model":"MX-30","engine":"BEV","kind":"BEV","market":"US","make":"Mazda","gear":"Automatic","drive":""},"rules":{"coolEV":[120000,180,60000,60]}},
 {"row":{"year":2024,"model":"CX-90 4WD","engine":"3.3 L · 6 cyl · Turbo","kind":"HEV","market":"US","make":"Mazda","gear":"Automatic","drive":""},"rules":{"plug":[40000,0]}},
 {"row":{"year":2011,"model":"6","engine":"3.7 L · 6 cyl","kind":"","market":"US","make":"Mazda","gear":"Automatic","drive":""},"rules":{"plug":[100000,0]}},
 {"row":{"year":2017,"model":"MX-5 Miata","engine":"2.0 L · 4 cyl","kind":"","market":"US","make":"Mazda","gear":"Manual 6-spd","drive":""},"rules":{"mt":[60000,48]}},
 {"row":{"year":2013,"model":"3 5-Door","engine":"2.0 L · 4 cyl","kind":"","market":"US","make":"Mazda","gear":"Automatic","drive":""},"rules":{"oil":[7500,6]}},
 {"row":{"market":"US","make":"Volkswagen","model":"Jetta","year":2023,"engine":"2.0 L · 4 cyl","gear":"Automatic 6-spd","drive":"","kind":""},"rules":{"oil":[10000,12],"brakeFluid":[0,36,0,24],"cabin":[40000,24],"air":[60000,72],"plug":[80000,72]}},
 {"row":{"market":"CA","make":"Volkswagen","model":"Golf R","year":2026,"engine":"2.0 L · 4 cyl","gear":"Automatic 6-spd","drive":"","kind":""},"rules":{"oil":[15000,12],"brakeFluid":[0,24],"cabin":[60000,24],"air":[90000,72],"plug":[60000,72]}},
 {"row":{"market":"US","make":"Volkswagen","model":"ID.4","year":2025,"engine":"2.0 L · 4 cyl","gear":"Automatic 6-spd","drive":"","kind":"BEV"},"rules":{"visit":[10000,12],"brakeFluid":[0,36,0,24],"cabin":[0,24]}},
 {"row":{"market":"CA","make":"Volkswagen","model":"e-Golf","year":2019,"engine":"2.0 L · 4 cyl","gear":"Automatic 6-spd","drive":"","kind":"BEV"},"rules":{"visit":[15000,12],"brakeFluid":[0,24],"cabin":[60000,24]}},
 {"row":{"market":"US","make":"Volkswagen","model":"Passat","year":2012,"engine":"2.0 L · 4 cyl","gear":"Automatic 6-spd","drive":"","kind":"Diesel"},"rules":{"oil":[10000,12],"brakeFluid":[0,36,0,24],"cabin":[40000,24],"air":[60000,72],"fuelFilter":[40000,0]}},
 {"row":{"market":"US","make":"Volkswagen","model":"Jetta","year":2016,"engine":"2.0 L · 4 cyl","gear":"Automatic 6-spd","drive":"","kind":""},"rules":{"oil":[10000,12],"brakeFluid":[0,36,0,24],"cabin":[40000,24],"air":[60000,72]}},
 {"row":{"market":"MX","make":"Audi","model":"Q5","year":2025,"engine":"2.0 L · 4 cyl","gear":"Automatic 6-spd","drive":"","kind":""},"rules":{"visit":[15000,12]}},
 {"row":{"market":"US","make":"Audi","model":"S5 quattro","year":2014,"engine":"2.0 L · 4 cyl","gear":"Automatic 6-spd","drive":"","kind":""},"rules":{"oil":[5000,12,10000,12],"brakeFluid":[0,24],"cabin":[15000,24,20000,24]}},
 {"row":{"market":"CA","make":"Audi","model":"Q5 quattro","year":2014,"engine":"2.0 L · 4 cyl","gear":"Automatic 6-spd","drive":"","kind":""},"rules":{"oil":[8000,12,15000,12],"brakeFluid":[0,24],"cabin":[25000,24,30000,24]}},
 {"row":{"market":"US","make":"Audi","model":"A4 quattro","year":2023,"engine":"2.0 L · 4 cyl","gear":"Automatic 6-spd","drive":"","kind":""},"rules":{"oil":[10000,12],"brakeFluid":[0,24],"cabin":[20000,24],"air":[60000,0],"plug":[40000,72]}},
 {"row":{"market":"US","make":"Audi","model":"e-tron","year":2022,"engine":"2.0 L · 4 cyl","gear":"Automatic 6-spd","drive":"","kind":"BEV"},"rules":{"visit":[10000,12],"brakeFluid":[0,24],"cabin":[20000,24]}},
 {"row":{"market":"CA","make":"Audi","model":"RS 3","year":2025,"engine":"2.0 L · 4 cyl","gear":"Automatic 6-spd","drive":"","kind":""},"rules":{"oil":[15000,12],"brakeFluid":[0,24],"cabin":[30000,24],"air":[90000,0],"plug":[45000,36]}},
 {"row":{"market":"CA","make":"Audi","model":"Q5","year":2020,"engine":"2.0 L · 4 cyl","gear":"Automatic 6-spd","drive":"","kind":""},"rules":{"visit":[15000,12]}},
 {"row":{"market":"US","make":"Audi","model":"TTS","year":2009,"engine":"2.0 L · 4 cyl","gear":"Automatic 6-spd","drive":"","kind":""},"rules":{"oil":[5000,0,10000,0],"plug":[35000,36,40000,36]}},
 {"row":{"market":"US","make":"MINI","model":"Cooper S","year":2010,"engine":"","gear":"","drive":"","kind":""},"rules":{"oil":[0,12],"brakeFluid":[0,24],"cabin":[0,24],"plug":[60000,0]}},
 {"row":{"market":"US","make":"MINI","model":"John Cooper Works","year":2012,"engine":"","gear":"","drive":"","kind":""},"rules":{"plug":[30000,0]}},
 {"row":{"market":"US","make":"BMW","model":"X5 xDrive35i","year":2012,"engine":"","gear":"","drive":"","kind":""},"rules":{"brakeFluid":[0,24],"plug":[60000,0]}},
 {"row":{"market":"US","make":"BMW","model":"335d","year":2010,"engine":"","gear":"","drive":"","kind":"Diesel"},"rules":{"oil":[0,12],"brakeFluid":[0,24]}},
 {"row":{"market":"US","make":"BMW","model":"335i","year":2010,"engine":"","gear":"","drive":"","kind":""},"rules":{"plug":[45000,0]}},
 {"row":{"market":"US","make":"BMW","model":"i5 eDrive40","year":2026,"engine":"","gear":"","drive":"","kind":"BEV"},"rules":{"visit":[0,24],"steering":[0,48]}},
 {"row":{"market":"US","make":"BMW","model":"iX xDrive50","year":2025,"engine":"","gear":"","drive":"","kind":"BEV"},"rules":{"visit":[0,24],"steering":[0,24]}},
 {"row":{"market":"US","make":"Volvo","year":2024,"model":"XC60","engine":"2.0 L · 4 cyl","kind":"HEV","gear":"A6","drive":"RWD"},"rules":{"oil":[10000,12],"brakeFluid":[0,36],"timingBelt":[150000,120]}},
 {"row":{"market":"CA","make":"Volvo","year":2024,"model":"XC90 T8 AWD","engine":"2.0 L · 4 cyl","kind":"PHEV","gear":"A6","drive":"AWD"},"rules":{"oil":[16000,12],"air":[64000,0],"plug":[96000,0]}},
 {"row":{"market":"US","make":"Volvo","year":2027,"model":"EX60 AWD","engine":"BEV","kind":"BEV","gear":"A6","drive":"AWD"},"rules":{"visit":[25000,24],"cabin":[25000,24]}},
 {"row":{"market":"CA","make":"Volvo","year":2024,"model":"XC40 Recharge","engine":"BEV","kind":"BEV","gear":"A6","drive":"RWD"},"rules":{"visit":[32000,24],"brakeFluid":[0,24]}},
 {"row":{"market":"CA","make":"Polestar","year":2024,"model":"2 Long Range","engine":"BEV","kind":"BEV","gear":"A6","drive":"RWD"},"rules":{"visit":[30000,24]}},
 {"row":{"market":"US","make":"Polestar","year":2025,"model":"Polestar 3","engine":"BEV","kind":"BEV","gear":"A6","drive":"RWD"},"rules":{"visit":[20000,24]}},
 {"row":{"market":"US","make":"Porsche","year":2017,"model":"Macan S","engine":"3 L · 6 cyl","kind":"","gear":"A6","drive":"RWD"},"rules":{"plug":[30000,48],"air":[80000,48],"at":[40000,48]}},
 {"row":{"market":"CA","make":"Porsche","year":2018,"model":"Cayenne S E-Hybrid","engine":"3 L · 6 cyl","kind":"PHEV","gear":"A6","drive":"RWD"},"rules":{"oil":[15000,12],"plug":[60000,48]}},
 {"row":{"market":"US","make":"Jaguar","year":2019,"model":"I-PACE","engine":"BEV","kind":"BEV","gear":"A6","drive":"RWD"},"rules":{"visit":[21000,24]}},
 {"row":{"market":"US","make":"Jaguar","year":2015,"model":"XF","engine":"2 L · 4 cyl","kind":"","gear":"A6","drive":"RWD"},"rules":{"oil":[10000,12],"plug":[90000,108]}},
 {"row":{"market":"CA","make":"Jaguar","year":2019,"model":"XE AWD","engine":"2.0 L · 4 cyl · Diesel","kind":"Diesel","gear":"A6","drive":"AWD"},"rules":{"oil":[16000,12],"oilSevere":[16000,6]}},
 {"row":{"market":"US","make":"Land Rover","year":2016,"model":"Range Rover Evoque","engine":"2 L · 4 cyl","kind":"","gear":"A6","drive":"RWD"},"rules":{"oil":[10000,12],"cool":[0,120]}},
 {"row":{"market":"CA","make":"Land Rover","year":2016,"model":"LR4","engine":"3 L · 6 cyl","kind":"","gear":"A6","drive":"RWD"},"rules":{"oil":[26000,12],"brakeFluid":[0,36]}},
 {"row":{"market":"CA","make":"Mercedes-Benz","model":"C 300 4MATIC","year":2024,"engine":"","gear":"","drive":"","kind":""},"rules":{"oil":[20000,12],"brakeFluid":[0,24]}},
 {"row":{"market":"US","make":"Mercedes-Benz","model":"GLC300 4matic","year":2023,"engine":"","gear":"","drive":"","kind":""},"rules":{"oil":[10000,12],"brakeFluid":[20000,24]}},
 {"row":{"market":"CA","make":"Mercedes-Benz","model":"GLK 250 BlueTEC 4MATIC","year":2014,"engine":"","gear":"","drive":"","kind":"Diesel"},"rules":{"oil":[15000,12],"air":[60000,48],"fuelFilter":[45000,36]}},
 {"row":{"market":"CA","make":"Mercedes-Benz","model":"C350","year":2012,"engine":"","gear":"","drive":"","kind":""},"rules":{"oil":[20000,12],"plug":[100000,48]}},
 {"row":{"market":"CA","make":"Mercedes-Benz","model":"EQB 350 4MATIC","year":2023,"engine":"Electric","gear":"","drive":"","kind":"BEV"},"rules":{"visit":[20000,12]}},
 {"row":{"market":"CA","make":"Mercedes-Benz","model":"EQS 580 4MATIC SUV","year":2024,"engine":"Electric","gear":"","drive":"","kind":"BEV"},"rules":{"visit":[30000,24]}},
 {"row":{"market":"CA","make":"Mercedes-Benz","model":"GLC 300 4MATIC","year":2016,"engine":"","gear":"","drive":"","kind":""},"rules":{"air":[80000,48],"plug":[100000,60],"cool":[200000,120]}},
 {"row":{"market":"US","make":"Mercedes-Benz","model":"SL500","year":2005,"engine":"","gear":"","drive":"","kind":""},"rules":{"brakeFluid":[0,24]}},
 {"row":{"market":"US","make":"Mercedes-Benz","model":"ML 350 4matic","year":2013,"engine":"","gear":"","drive":"","kind":""},"rules":{"oil":[10000,12],"air":[40000,48]}},
 {"row":{"market":"US","make":"Rolls-Royce","year":2024,"engine":"6.7 L","kind":"","model":"Ghost"},"rules":{"plug":[60000,0],"oil":[10000,12]}},
 {"row":{"market":"CA","make":"Ferrari","year":2025,"model":"Roma","engine":"3.9 L","kind":""},"rules":{"visit":[20000,12]}},
 {"row":{"market":"US","make":"Ford","model":"Fusion","year":2009,"engine":"2.0 L · 4 cyl","gear":"Automatic 6-spd","drive":"","kind":""},"rules":{"oil":[7500,6],"oilSevere":[5000,6],"rotate":[7500,0],"plug":[90000,0],"cabin":[15000,0],"air":[30000,0]}},
 {"row":{"market":"US","make":"Mercury","model":"Grand Marquis","year":2006,"engine":"2.0 L · 4 cyl","gear":"Automatic 6-spd","drive":"","kind":""},"rules":{"oil":[5000,6],"oilSevere":[3000,3],"rotate":[5000,0],"plug":[100000,0],"cabin":[15000,0],"air":[30000,0]}},
 {"row":{"market":"US","make":"Lincoln","model":"Town Car","year":2007,"engine":"2.0 L · 4 cyl","gear":"Automatic 6-spd","drive":"","kind":""},"rules":{"oil":[5000,6],"oilSevere":[3000,3],"rotate":[5000,0],"plug":[100000,0],"cabin":[15000,0],"air":[30000,0]}},
 {"row":{"market":"US","make":"Ford","model":"F150 Pickup 4WD","year":2013,"engine":"6.2 L · 8 cyl","gear":"Automatic 6-spd","drive":"","kind":""},"rules":{"oil":[7500,6],"air":[30000,0],"plug":[97500,0],"cool":[105000,72,45000,36]}},
 {"row":{"market":"CA","make":"Ford","model":"F-150 4WD","year":2021,"engine":"2.0 L · 4 cyl","gear":"Automatic 6-spd","drive":"","kind":""},"rules":{"oil":[16000,12],"air":[48000,0],"cabin":[32000,0],"brakeFluid":[0,36],"cool":[322000,120,160000,60],"at":[240000,0]}},
 {"row":{"market":"US","make":"Ford","model":"Escape Hybrid","year":2008,"engine":"2.0 L · 4 cyl","gear":"Automatic 6-spd","drive":"","kind":"HEV"},"rules":{"oil":[10000,12],"cool":[100000,72,50000,36],"plug":[100000,0]}},
 {"row":{"market":"CA","make":"Ford","model":"Mustang Mach-E AWD","year":2022,"engine":"2.0 L · 4 cyl","gear":"Automatic 6-spd","drive":"","kind":"BEV"},"rules":{"visit":[16000,12],"rotate":[16000,12],"cabin":[32000,0],"brakeFluid":[0,36]}},
 {"row":{"market":"US","make":"Lincoln","model":"Navigator","year":2017,"engine":"2.0 L · 4 cyl","gear":"Automatic 6-spd","drive":"","kind":""},"rules":{"oil":[10000,12],"plug":[100000,0],"air":[30000,0],"cabin":[20000,0],"at":[150000,0]}},
 {"row":{"market":"US","make":"Lincoln","model":"MKX","year":2018,"engine":"2.0 L · 4 cyl","gear":"Automatic 6-spd","drive":"","kind":""},"rules":{"oil":[10000,12],"plug":[100000,0],"air":[30000,0],"cabin":[20000,0],"cool":[100000,72,50000,36],"at":[150000,0]}},
 {"row":{"market":"CA","make":"Lincoln","model":"Nautilus AWD","year":2023,"engine":"2.0 L · 4 cyl","gear":"Automatic 6-spd","drive":"","kind":""},"rules":{"oil":[16000,12],"plug":[160000,0],"air":[48000,0],"cabin":[32000,0],"brakeFluid":[0,36],"cool":[320000,120,160000,60],"at":[240000,0]}},
 {"row":{"market":"CA","make":"Ford","model":"Edge AWD","year":2021,"engine":"2.0 L · 4 cyl","gear":"Automatic 6-spd","drive":"","kind":""},"rules":{"oil":[16000,12],"plug":[160000,0],"air":[48000,0],"cabin":[32000,0],"brakeFluid":[0,36],"cool":[320000,120,160000,60],"at":[240000,0]}},
 {"row":{"market":"US","make":"Mercury","model":"Milan","year":2011,"engine":"2.0 L · 4 cyl","gear":"Automatic 6-spd","drive":"","kind":""},"rules":{"oil":[10000,12],"plug":[100000,0],"air":[30000,0],"cabin":[20000,0],"cool":[100000,72,50000,36],"at":[150000,0]}},
 {"row":{"market":"US","make":"Ford","model":"C-MAX Energi","year":2013,"engine":"2.0 L · 4 cyl","gear":"Automatic 6-spd","drive":"","kind":"PHEV"},"rules":{"oil":[20000,24],"plug":[100000,0],"air":[30000,0],"cabin":[20000,0],"cool":[100000,72,50000,36],"at":[150000,0]}},
 {"row":{"market":"CA","make":"Ford","model":"Maverick Hybrid","year":2025,"engine":"2.0 L · 4 cyl","gear":"Automatic 6-spd","drive":"","kind":"HEV"},"rules":{"oil":[0,12],"plug":[160000,0],"air":[48000,0],"cabin":[32000,0],"brakeFluid":[0,36],"cool":[320000,120,160000,60],"at":[240000,0]}},
 {"row":{"market":"CA","make":"Cadillac","model":"CT5 AWD","year":2023,"engine":"3.0 L · 6 cyl · Turbo","drive":"AWD","gear":"AS10","kind":""},"rules":{"oil":[0,12],"plug":[96000,0],"transfer":[156000,0],"frontDiff":[240000,0],"brakeFluid":[0,60],"cool":[240000,72]}},
 {"row":{"market":"US","make":"Cadillac","model":"CT5","year":2024,"engine":"2.0 L · 4 cyl · Turbo","drive":"AWD","gear":"AS10","kind":""},"rules":{"plug":[60000,0],"cool":[150000,72],"cabin":[22500,24]}},
 {"row":{"market":"CA","make":"Chevrolet","model":"Bolt EV","year":2023,"engine":"Electric","drive":"AWD","gear":"AS10","kind":"BEV"},"rules":{"coolEV":[240000,60],"rotate":[12000,0]}},
 {"row":{"market":"US","make":"GMC","model":"Terrain AWD","year":2023,"engine":"1.5 L","drive":"AWD","gear":"AS10","kind":""},"rules":{"plug":[60000,0]}},
 {"row":{"market":"CA","make":"Buick","model":"Envision","year":2024,"engine":"2.0 L","drive":"AWD","gear":"AS10","kind":""},"rules":{"oil":[0,12]}},
 {"row":{"market":"US","make":"Jeep","year":2023,"model":"Wrangler 4WD","engine":"3.6 L · 6 cyl","kind":"","gear":"A6","drive":"4WD"},"rules":{"oil":[10000,12],"cabin":[12000,0]}},
 {"row":{"market":"CA","make":"Jeep","year":2025,"model":"Compass 4WD","engine":"2 L · 4 cyl","kind":"","gear":"A6","drive":"4WD"},"rules":{"oil":[16000,12],"cabin":[19000,0],"plug":[96000,0],"air":[48000,0],"cool":[240000,120]}},
 {"row":{"market":"CA","make":"Jeep","year":2023,"model":"Grand Cherokee 4WD","engine":"3.6 L · 6 cyl","kind":"","gear":"A6","drive":"4WD"},"rules":{"oil":[16000,12],"cabin":[19000,0]}},
 {"row":{"market":"US","make":"Jeep","year":2025,"model":"Wrangler 4xe","engine":"2 L · 4 cyl","kind":"PHEV","gear":"A6","drive":"RWD"},"rules":{"oil":[10000,12]}},
 {"row":{"market":"US","make":"Dodge","year":2019,"model":"Charger","engine":"6.4 L · 8 cyl","kind":"","gear":"A6","drive":"RWD"},"rules":{"oil":[6000,6]}},
 {"row":{"market":"US","make":"Dodge","year":2019,"model":"Charger","engine":"3.6 L · 6 cyl","kind":"","gear":"A6","drive":"RWD"},"rules":{"oil":[10000,12]}},
 {"row":{"market":"US","make":"Chrysler","year":2011,"model":"Town and Country","engine":"3.6 L · 6 cyl","kind":"","gear":"A6","drive":"RWD"},"rules":{"oil":[8000,6]}},
 {"row":{"market":"CA","make":"Dodge","year":2025,"model":"Hornet AWD","engine":"1.3 L · 4 cyl","kind":"PHEV","gear":"A6","drive":"AWD"},"rules":{"oil":[16000,12],"brakeFluid":[0,24]}},
 {"row":{"market":"US","make":"FIAT","year":2023,"model":"500X AWD","engine":"1.3 L · 4 cyl","kind":"","gear":"A6","drive":"AWD"},"rules":{"oil":[10000,12],"brakeFluid":[0,24]}},
 {"row":{"market":"CA","make":"Alfa Romeo","year":2026,"model":"Giulia AWD","engine":"2 L · 4 cyl","kind":"","gear":"A6","drive":"AWD"},"rules":{"oil":[16000,12],"brakeFluid":[0,24],"plug":[96000,0]}},
 {"row":{"market":"CA","make":"Ram","year":2026,"model":"2500 4WD","engine":"6.4 L · 8 cyl","kind":"","gear":"A6","drive":"4WD"},"rules":{"oil":[13000,12],"plug":[160000,0],"air":[48000,0]}},
 {"row":{"market":"CA","make":"Ram","year":2025,"model":"1500 4WD","engine":"3.6 L · 6 cyl","kind":"","gear":"A6","drive":"4WD"},"rules":{"oil":[16000,12]}},
 {"row":{"market":"CA","make":"Ram","year":2024,"model":"1500 Classic 4WD","engine":"5.7 L · 8 cyl","kind":"","gear":"A6","drive":"4WD"},"rules":{"oil":[16000,12]}},
 {"row":{"market":"US","make":"Jeep","year":2008,"model":"Wrangler 4WD","engine":"3.8 L · 6 cyl","kind":"","gear":"A6","drive":"4WD"},"rules":{"oil":[6000,6]}},
 {"row":{"market":"US","make":"Kia","model":"Sorento AWD","year":2025,"engine":"2.5 L · 4 cyl · Turbo","gear":"Automatic 6-spd","drive":"","kind":""},"rules":{"oil":[8000,12],"rotate":[8000,12],"air":[24000,36],"cabin":[16000,24],"brakeFluid":[48000,48],"plug":[48000,0],"cool":[120000,120,24000,24]}},
 {"row":{"market":"CA","make":"Kia","model":"Sorento AWD","year":2023,"engine":"2.5 L · 4 cyl","gear":"Automatic 6-spd","drive":"","kind":""},"rules":{"oil":[13000,12],"rotate":[13000,0],"air":[39000,36],"cabin":[26000,24],"brakeFluid":[48000,48],"cool":[195000,120,39000,24]}},
 {"row":{"market":"CA","make":"Kia","model":"Sorento Hybrid","year":2023,"engine":"1.6 L","gear":"Automatic 6-spd","drive":"","kind":"HEV"},"rules":{"oil":[13000,12],"rotate":[13000,0],"air":[39000,36],"cabin":[26000,24],"brakeFluid":[78000,48],"plug":[78000,0],"cool":[195000,120,39000,24]}},
 {"row":{"market":"US","make":"Kia","model":"Sportage Plug-in Hybrid","year":2025,"engine":"1.6 L","gear":"Automatic 6-spd","drive":"","kind":"PHEV"},"rules":{"oil":[8000,12],"rotate":[8000,12],"air":[24000,36],"cabin":[16000,24],"brakeFluid":[48000,48],"plug":[48000,0],"cool":[120000,120,24000,24]}},
 {"row":{"market":"US","make":"Kia","model":"Telluride","year":2024,"engine":"3.8 L","gear":"Automatic 6-spd","drive":"","kind":""},"rules":{"oil":[8000,12],"oilSevere":[5000,6],"rotate":[8000,0],"air":[24000,36],"cabin":[16000,24],"brakeFluid":[48000,48],"plug":[96000,0],"cool":[120000,120,24000,24]}},
 {"row":{"market":"CA","make":"Kia","model":"Telluride","year":2024,"engine":"3.8 L","gear":"Automatic 6-spd","drive":"","kind":""},"rules":{"oil":[12000,12],"oilSevere":[6000,6],"rotate":[12000,0],"air":[48000,48],"cabin":[24000,24],"plug":[156000,0],"cool":[192000,120,36000,24]}},
 {"row":{"market":"US","make":"Kia","model":"Forte","year":2022,"engine":"1.6 L","gear":"Automatic 6-spd","drive":"","kind":""},"rules":{"oil":[6000,12],"oilSevere":[3000,6],"rotate":[6000,0],"air":[24000,48],"cabin":[12000,24],"brakeFluid":[48000,48],"plug":[42000,0],"cool":[120000,120,24000,24]}},
 {"row":{"market":"CA","make":"Kia","model":"Forte","year":2017,"engine":"2.0 L","gear":"Automatic 6-spd","drive":"","kind":""},"rules":{"oil":[12000,12],"rotate":[12000,12]}},
 {"row":{"market":"CA","make":"Kia","model":"Seltos","year":2024,"engine":"1.6 L","gear":"Automatic 6-spd","drive":"","kind":""},"rules":{"oil":[13000,12],"rotate":[13000,0],"air":[39000,36],"cabin":[26000,24],"brakeFluid":[48000,48],"plug":[78000,0],"cool":[195000,120,39000,24]}},
 {"row":{"market":"CA","make":"Kia","model":"Seltos","year":2024,"engine":"2.0 L","gear":"Automatic 6-spd","drive":"","kind":""},"rules":{"oil":[12000,12],"rotate":[12000,0],"air":[48000,48],"cabin":[24000,24],"brakeFluid":[48000,48],"plug":[156000,0],"cool":[192000,120,36000,24]}},
 {"row":{"market":"US","make":"Kia","model":"EV6 AWD","year":2024,"engine":"BEV","gear":"Automatic 6-spd","drive":"","kind":"BEV"},"rules":{"visit":[8000,12],"rotate":[8000,0],"cabin":[16000,24],"brakeFluid":[48000,48],"coolEV":[120000,120,24000,24]}},
 {"row":{"market":"CA","make":"Kia","model":"EV9 AWD","year":2024,"engine":"BEV","gear":"Automatic 6-spd","drive":"","kind":"BEV"},"rules":{"visit":[13000,12],"rotate":[13000,12],"cabin":[26000,24],"brakeFluid":[78000,48],"coolEV":[195000,120,39000,24]}},
 {"row":{"market":"CA","make":"Kia","model":"Niro EV","year":2024,"engine":"BEV","gear":"Automatic 6-spd","drive":"","kind":"BEV"},"rules":{"visit":[13000,12],"rotate":[13000,0],"cabin":[26000,24],"brakeFluid":[78000,48],"coolEV":[195000,120,39000,24]}},
 {"row":{"market":"CA","make":"Kia","model":"Niro","year":2025,"engine":"1.6 L","gear":"Automatic 6-spd","drive":"","kind":"HEV"},"rules":{"oil":[13000,12],"rotate":[13000,12],"air":[39000,36],"cabin":[26000,24],"brakeFluid":[78000,48],"plug":[156000,0],"cool":[195000,120,39000,24]}},
 {"row":{"market":"US","make":"Kia","model":"K4","year":2025,"engine":"1.6 L","gear":"Automatic 6-spd","drive":"","kind":""},"rules":{"oil":[8000,12],"rotate":[8000,12],"air":[24000,36],"cabin":[16000,24],"brakeFluid":[48000,48],"plug":[48000,0],"cool":[120000,120,24000,24]}},
 {"row":{"market":"US","make":"Kia","model":"Stinger","year":2022,"engine":"3.3 L","gear":"Automatic 6-spd","drive":"","kind":""},"rules":{"oil":[6000,12],"oilSevere":[3000,6],"rotate":[6000,0],"cabin":[12000,24],"brakeFluid":[48000,48],"plug":[42000,0],"cool":[120000,120,30000,24]}},
 {"row":{"market":"CA","make":"Hyundai","model":"Tucson AWD","year":2024,"engine":"2.5 L","kind":"","gear":"AS6","drive":"AWD"},"rules":{"oil":[8000,6],"plug":[160000,0],"brakeService":[32000,24]}},
 {"row":{"market":"US","make":"Hyundai","model":"Sonata","year":2025,"engine":"2.5 L · 4 cyl · Turbo","kind":"","gear":"AS6","drive":"AWD"},"rules":{"oil":[8000,12],"plug":[48000,0]}},
 {"row":{"market":"US","make":"Hyundai","model":"Santa Fe Hybrid","year":2023,"engine":"1.6 L","kind":"HEV","gear":"AS6","drive":"AWD"},"rules":{"oil":[8000,12],"cool":[80000,120,24000,24]}},
 {"row":{"market":"US","make":"Hyundai","model":"Elantra GT","year":2018,"engine":"1.6 L · 4 cyl · Turbo","kind":"","gear":"AS6","drive":"AWD"},"rules":{"oil":[6000,12],"plug":[42000,0]}},
 {"row":{"market":"CA","make":"Hyundai","model":"IONIQ 5 AWD","year":2022,"engine":"Electric","kind":"BEV","gear":"AS6","drive":"AWD"},"rules":{"visit":[12000,12],"coolEV":[200000,120,40000,24]}},
 {"row":{"market":"CA","make":"Hyundai","model":"Elantra","year":2018,"engine":"2.0 L","kind":"","gear":"AS6","drive":"AWD"},"rules":{"oil":[6000,6]}},
 {"row":{"market":"US","make":"Hyundai","model":"Accent","year":2005,"engine":"1.6 L","kind":"","gear":"AS6","drive":"AWD"},"rules":{"plug":[30000,0]}},
 {"row":{"market":"CA","make":"Hyundai","model":"Palisade","year":2026,"engine":"3.5 L","kind":"","gear":"AS6","drive":"AWD"},"rules":{"oil":[8000,6],"plug":[160000,0]}},
 {"row":{"market":"CA","make":"Hyundai","model":"Kona","year":2024,"engine":"1.6 L","kind":"","gear":"AS6","drive":"AWD"},"rules":{"oil":[8000,6],"plug":[72000,0]}},
 {"row":{"market":"US","make":"Genesis","year":2017,"model":"G80 AWD","engine":"3.8 L · 6 cyl","kind":"","gear":"A6","drive":"AWD"},"rules":{"oil":[7500,12],"plug":[97500,156]}},
 {"row":{"market":"US","make":"Genesis","year":2023,"model":"G70 AWD","engine":"3.3 L · 6 cyl","kind":"","gear":"A6","drive":"AWD"},"rules":{"oil":[6000,12],"plug":[42000,0]}},
 {"row":{"market":"US","make":"Genesis","year":2026,"model":"G70","engine":"2.5 L · 4 cyl","kind":"","gear":"A6","drive":"RWD"},"rules":{"oil":[8000,12],"oilSevere":[5000,6],"plug":[48000,72]}},
 {"row":{"market":"US","make":"Genesis","year":2026,"model":"G70","engine":"3.3 L · 6 cyl","kind":"","gear":"A6","drive":"RWD"},"rules":{"oil":[6000,12],"oilSevere":[3000,6],"plug":[42000,0]}},
 {"row":{"market":"US","make":"Genesis","year":2025,"model":"GV80 Coupe AWD","engine":"3.5 L · 6 cyl","kind":"","gear":"A6","drive":"AWD"},"rules":{"oil":[8000,12],"air":[24000,36]}},
 {"row":{"market":"US","make":"Genesis","year":2026,"model":"Electrified GV70 AWD","engine":"BEV","kind":"BEV","gear":"A6","drive":"AWD"},"rules":{"visit":[8000,12],"coolEV":[120000,120,24000,24]}},
 {"row":{"market":"US","make":"Genesis","year":2024,"model":"Electrified G80","engine":"BEV","kind":"BEV","gear":"A6","drive":"RWD"},"rules":{"cabin":[15000,12],"coolEV":[120000,120,25000,24]}},
 {"row":{"market":"US","make":"Genesis","year":2021,"model":"G80","engine":"2.5 L · 4 cyl","kind":"","gear":"A6","drive":"RWD"},"rules":{"oil":[8000,12],"cool":[80000,120,24000,24]}},
 {"row":{"market":"CA","make":"Genesis","year":2023,"model":"GV80 AWD","engine":"3.5 L · 6 cyl","kind":"","gear":"A6","drive":"AWD"},"rules":{"oil":[10000,12],"air":[40000,48],"plug":[70000,84]}},
 {"row":{"market":"CA","make":"Genesis","year":2024,"model":"G90 AWD","engine":"3.5 L · 6 cyl","kind":"","gear":"A6","drive":"AWD"},"rules":{"oil":[10000,12],"brakeFluid":[40000,48],"plug":[70000,0]}},
 {"row":{"market":"CA","make":"Genesis","year":2025,"model":"GV60 AWD","engine":"BEV","kind":"BEV","gear":"A6","drive":"AWD"},"rules":{"visit":[12000,12],"brakeFluid":[48000,48],"coolEV":[200000,120,40000,24]}},
 {"row":{"market":"CA","make":"Genesis","year":2022,"model":"G70 AWD","engine":"2.0 L · 4 cyl","kind":"","gear":"A6","drive":"AWD"},"rules":{"oil":[10000,12],"plug":[70000,84]}}
 ]){
   const result=probe.LaneMarket.match(row);
   if(scope||!Object.keys(rules).length)ok(result.scope===(scope||"monitor"),"trigger "+JSON.stringify(row)+" "+result.scope);
   ok(result.sources.length>0,"no source "+JSON.stringify(row));
   for(const [key,pair] of Object.entries(rules)){
     ok(JSON.stringify(result.rules[key]??null)===JSON.stringify(pair),"schedule "+JSON.stringify(row)+" "+key+" "+JSON.stringify(result.rules[key]));
   }
   ok(result.sources.every(u=>u.startsWith("https://")),"source "+row.make);
 }
 // The same nameplate can change service frequency across years and gearboxes.
 const canadianToyota=(year,model,engine,gear,drive="",grade="")=>probe.LaneMarket.match({market:"CA",make:"Toyota",year,model,engine,gear,drive,kind:"",grade});
 for(const year of [2017,2018,2019,2020,2022,2023,2024,2025,2026,2027]){
  for(const gear of ["M6","AS6"]){
   const gr=year>=2022;
   const x=canadianToyota(year,gr?"GR86":"86",(gr?"2.4":"2.0")+" L · 4 cyl",gear);
   ok(x.rules.visit[0]===(gr?12000:8000)&&x.rules.oil[0]===(gr?12000:16000),"Coupe visit and oil "+year+gear);
   ok(x.toyotaEnd===10*x.rules.visit[0]&&x.sources[0].includes("T86.year-"+year+"."),"Coupe mileage chart "+year+gear);
   ok(gear==="M6"?!x.rules.at:!x.rules.clutchCheck,"Coupe transmission "+year+gear);
  }
 }
 for(const year of [2023,2024,2025,2026]){
  for(const gear of year<2025?["M6"]:["M6","AS8"]){
   const x=canadianToyota(year,"GR Corolla","1.6 L · 3 cyl",gear);
   ok(x.rules.brakeFluid[0]===(year<2025?32000:40000)&&x.rules.transfer[0]===32000&&x.rules.oil[0]===8000,"GR Corolla year "+year+gear);
   ok(!!x.rules.shiftCheck===(gear==="M6"&&year<2026),"GR shift inspection "+year+gear);
  }
 }
 for(const year of [2006,2007]){
  for(const gear of ["A4","M5"]){
   const x=canadianToyota(year,"Corolla","1.8 L · 4 cyl",gear);
   ok(x.dealerGuide&&!x.toyotaMenu&&x.scope==="brand","Do not assume CE");
   const ce=canadianToyota(year,"Corolla","1.8 L · 4 cyl",gear,"",gear==="A4"?"CE 4A":"CE 5M");
   ok(ce.toyotaMenu&&ce.rules.cool[0]===128000&&(gear==="A4"?ce.rules.at[0]===96000&&!ce.rules.mt:ce.rules.mt[0]===64000&&!ce.rules.at),"Corolla CE powertrain "+year+gear);
  }
 }
 const hatchIDs=new Set();
 for(const y of [2016,2017,2018,2019]){
  for(const gear of ["A4","M5"]){
   const car={year:y,make:"Toyota",market:"CA",model:"Yaris Hatchback",kind:"",engine:"1.5 L · 4 cyl",gear,drive:""};
   const common=probe.LaneMarket.match(car);
   ok(common.sources.length===4&&!common.toyotaMenu&&common.rules.cabin[0]===16000&&common.rules.brakeMaintenance[0]===32000,"Yaris common "+y+gear);
   for(const grade of probe.LaneToyotaCA.grades(car)){
    const x=probe.LaneMarket.match({...car,grade});hatchIDs.add(x.toyotaMenu);
    ok(x.sources[0].includes("YAH.year-"+y+".model-"+({"3-door CE":"JTUD3","5-door LE":"KTUD3","5-door SE":"KTUS3"}[grade])+(gear==="M5"?"M":"P")+"."),"Yaris source "+y+grade+gear);
    ok(Object.keys(common.rules).every(key=>JSON.stringify(common.rules[key])===JSON.stringify(x.rules[key])),"Shared trim items only");
   }
  }
 }
 ok(hatchIDs.size===24,"Separate CE, LE, SE charts for both gearboxes over four years");
 {
  const ravIds=new Set();
  for(let y=2016;y<=2026;y++){
   const cars=y<2026?[["RAV4 AWD",y<2019?"AS6":"AS8","AWD","","RAV"],["RAV4 Hybrid AWD",y<=2019?"AV6":"AV","AWD","HEV","RAH"]]:
    ["LE","XLE","XSE/Limited","Woodland Edition"].map(grade=>["RAV4 AWD "+grade,"AV","AWD","","RAH"]);
   if(y<=2022)cars.push(["RAV4",y<2019?"AS6":"AS8","","","RAV"]);
   if(y>=2021&&y<=2025)cars.push(["RAV4 Prime","AV","","PHEV","RAP"]);
   if(y===2026)for(const grade of ["SE","XSE","GR SPORT"])cars.push(["RAV4 Plug-in Hybrid AWD "+grade,"AV","AWD","PHEV","RAP"]);
   for(const [model,gear,drive,kind,series] of cars){
    const car={year:y,make:"Toyota",market:"CA",model,kind,engine:"2.5 L · 4 cyl"+(kind?" · "+kind:""),gear,drive};
    const common=probe.LaneMarket.match(car),grades=probe.LaneToyotaCA.grades(car);
    for(const grade of grades.length?grades:[""]){
     const x=probe.LaneMarket.match({...car,grade});
     ok(x.toyotaMenu&&!ravIds.has(x.toyotaMenu)&&x.sources[0].includes(series+".year-"+y+".model-")&&x.sources[0].includes(".maintenance-id-"+x.toyotaMenu+"."),"Canadian RAV4 chart "+y+model+grade);
     for(const plan of [x,common])for(const [key,points] of Object.entries(plan.marks)){
      ok(points.length&&points[0].every((v,i)=>v===plan.rules[key][i]),"First displayed milestone "+y+model+grade+key);
     }
     ravIds.add(x.toyotaMenu);
     ok(x.rules.oil[0]===16000&&x.rules.visit[0]===8000&&x.rules.brakeMeasure[0]===32000,"RAV4 cycle");
     ok(!x.rules.transfer||series==="RAV"&&drive==="AWD","No gasoline transfer service for hybrid or FWD");
     ok(Object.keys(common.rules).every(k=>x.rules[k]&&JSON.stringify(common.rules[k])===JSON.stringify(x.rules[k])),"Shared RAV4 work only");
     for(const [key,points] of Object.entries(common.marks))ok(points.length&&points.every(([km])=>km<=common.toyotaEnd&&x.marks[key].some(p=>p[0]===km)),"No hidden or projected work "+key);
    }
   }
  }
  ok(ravIds.size===108,"108 distinct Toyota Canada RAV4 schedules");
 }
 const six05=canadianToyota(2005,"4Runner 4X4","4.0 L · 6 cyl","A5","4WD");
 const eight05=canadianToyota(2005,"4Runner 4X4","4.7 L · 8 cyl","A5","4WD");
 ok(!six05.rules.timingBelt&&six05.rules.plug[0]===48000&&!six05.rules.cabin&&six05.rules.transfer[0]===64000,"2005 4Runner V6");
 ok(eight05.rules.timingBelt[1]===72&&eight05.rules.plug[0]===192000,"2005 4Runner V8");
 const languageChoice=(select,i)=>{
   const value=["en","tc","sc","ko"][i];
   ok(select.children[i]?.value===value,"available language "+value);
   select.value=value;select.onchange();
 };
 class El{
  constructor(n){this.name=n;this.children=[];this.attrs={};this.textContent="";this.value="";this.hidden=false;this.disabled=false}
  append(...n){this.children.push(...n)} replaceChildren(...n){this.children=n}
  focus(){}select(){} setAttribute(n,v){this.attrs[n]=v}removeAttribute(n){delete this[n]}
 }
 const advisorVehicles={
  "40500C72312A":["Subaru","Impreza","171819"],
  "59B3FD1B27D9":["Honda","Civic","0001"],
  "28A72550DC57":["Mazda","Protege","0001"],
  "F376A4E81F1D":["Oldsmobile","Alero","0001020304"],
  "DC7BB62327AE":["Pontiac","Grand Am","0102"],
  "5E96C8B62A6C":["Ferrari","F8 Tributo","20"]
 };
 function run(page,hash="",pathname="/lane"){
  const dom={},src=files[page];
  for(const m of src.matchAll(/ id="([^"]+)"/g)){ok(!dom[m[1]],"Duplicate ID "+m[1]);dom[m[1]]=new El(m[1])}
  const get=id=>{ok(!!dom[id],id);return dom[id]};
  const doc={documentElement:{},createElement:t=>new El(t),getElementById:get};
  const window={history:{replaceState:(_,title,path)=>{window.normalized=path}},location:{hash,origin,pathname,search:"?source=QR",replace:url=>{window.redirect=url}},addEventListener:(n,f)=>window[n]=f,scrollTo(){}};
  const nav={clipboard:{writeText:async t=>{nav.text=t}}};
  const js=[...src.matchAll(/<script defer src="\/lane\/([^"]+)"/g)].map(m=>files[m[1].replace(/^__WORKSPACE__\//,"")]).join("\n");
  if(page==="advisor.html")window.LaneAdvisorVehicles=advisorVehicles;
  doc.head={append:script=>{
   if(script.src==="/lane/advisor-vehicles.js"){window.LaneAdvisorVehicles=advisorVehicles;script.onload();return}
   if(script.src==="/lane/schedules.js"){for(const n of regions)new Function("window",files[n])(window);script.onload();return}
   if(script.src==="/lane/vehicles.js"){window.LaneVehicles={"CA":{"2018":{"Subaru":[["Impreza 4-Door AWD","2.0 L · 4 cyl","AV7","AWD",""],["Impreza 4-Door AWD","2.0 L · 4 cyl","M5","AWD",""]],"Test make":[["Grouped","2.0 L · 4 cyl","AS6","AWD",""],["Grouped","2.0 L · 4 cyl","AV7","AWD",""],["Grouped","2.0 L · 4 cyl","M5","AWD",""]]},"2019":{"Toyota":[["Yaris Hatchback","1.5 L · 4 cyl","M5","",""],["Yaris","1.5 L · 4 cyl","AS6","",""]]},"2020":{"Toyota":[["Yaris (SIL)","1.5 L · 4 cyl","M6","",""]]},"2027":{"Toyota":[["bZ Woodland AWD (All-Terrain Tire)","BEV · 280 kW","A1","AWD","BEV"],["GR Corolla","1.6 L · 3 cyl","M6","",""]]},"2012":{"Toyota":[["Corolla","1.8 L · 4 cyl","A4","",""],["Highlander Hybrid 4WD","3.5 L · 6 cyl · HEV","AV","4WD","HEV"]]},"2013":{"Toyota":[["RAV4","2.5 L · 4 cyl","AS6","",""]]},"2021":{"Toyota":[["RAV4 AWD","2.5 L · 4 cyl","AS8","AWD",""],["Tacoma 4WD","3.5 L · 6 cyl","AS6","4WD",""]]},"2024":{"Toyota":[["RAV4 Hybrid AWD","2.5 L · 4 cyl · HEV","AV","AWD","HEV"],["RAV4 Plug-in Hybrid (Prime)","2.5 L · 4 cyl · PHEV · 134 kW","AV","","PHEV"]]},"2026":{"Toyota":[["Sienna AWD","2.5 L · 4 cyl","AV","AWD",""]]},"2023":{"Toyota":[["RAV4","2.5 L · 4 cyl","AS8","",""],["RAV4 AWD","2.5 L · 4 cyl","AS8","AWD",""],["RAV4 AWD (Stop/Start)","2.5 L · 4 cyl","AS8","AWD",""],["RAV4 Hybrid AWD","2.5 L · 4 cyl · HEV","AV","AWD","HEV"]],"Cadillac":[["CT5","3.0 L · 6 cyl","AS10","",""]],"Tesla":[["Model 3","BEV","A1","","BEV"]]},"2025":{"Honda":[["Civic","2.0 L · 4 cyl","AV","",""]],"Tesla":[["Model Y AWD","BEV · 280 kW","A1","AWD","BEV"]],"Toyota":[["Corolla","2.0 L · 4 cyl","AV","",""],["Corolla (1-mode)","2.0 L · 4 cyl","AV","",""],["Corolla Hybrid","1.8 L · 4 cyl · HEV","AV","","HEV"],["RAV4 AWD LE","2.5 L · 4 cyl","AS8","AWD",""],["bZ4X AWD (18\" Wheels)","BEV · 160 kW","A1","AWD","BEV"],["GR Corolla","1.6 L · 3 cyl","AS8","",""],["GR86","2.4 L · 4 cyl","M6","",""]],"Volkswagen":[["Golf GTI","2.0 L · 4 cyl","AM7","",""]]}},"US":{"2023":{"Mazda":[["CX-9 4WD","2.5 L · 4 cyl · Turbo","Automatic (S6)","AWD",""]]},"2025":{"Mazda":[["CX-5 AWD","2.5 L · 4 cyl · Turbo","Automatic (S6)","AWD",""]]},"2024":{"Toyota":[["Camry","2.5 L · 4 cyl","Automatic 8-spd","FWD",""],["Camry","3.5 L · 6 cyl","Automatic 8-spd","FWD",""]],"Honda":[["CR-V AWD","1.5 L · 4 cyl · Turbo","CVT","AWD",""]]}},"MX":{"2025":{"Ford":[["Ranger","2.3 L · 4 cyl","Automática","",""]],"Test make":[["No schedule","2.0 L · 4 cyl","M6","",""]]}}};script.onload();return}
   if(script.src==="/lane/mazda.js"){new Function("window",files["mazda.js"])(window);script.onload();return}
   ok(script.src==="/lane/lights.js","fixed catalogue URL");
   new Function("window","document","navigator",files["lights.js"])(window,doc,nav);script.onload();
  }};
  new Function('window','document','navigator',js)(window,doc,nav);
  return {get,window,nav,click:id=>{ok(!get(id).disabled,id+" disabled");return get(id).onclick()},sel:(id,v)=>{get(id).value=v;get(id).onchange()}};
 }
 ok(files["index.html"].includes('href="/lane/footer.css"')&&files["footer.css"].includes(".ln-fgrid"),"shared product footer");
 const layout=files["index.html"];
 const readingOrder=["ln-what","ln-why","ln-benefit","ln-wait","ln-signs","ln-symptoms"].map(i=>layout.indexOf('id="'+i+'"'));
 ok(readingOrder.every((ix,n)=>ix>0&&(!n||ix>readingOrder[n-1]))&&layout.includes('<details class="ln-signs" id="ln-signs">'),"reason, value and risk before optional symptoms");
 const footer=files["index.html"].split('<footer class="ln-footer" id="site-footer">')[1].split("</footer>")[0];
 const slots=["ln-fbrand","ln-sibling","ln-explore","ln-bottom"].map(n=>footer.indexOf('class="'+n+'"'));
 ok(slots.every((idx,i)=>idx>=0&&(!i||idx>slots[i-1])),"brand, companion in same column, navigation, legal");
 const home=run("index.html"),h=id=>home.get("ln-"+id);
 const serviceButtons=(list=h("list"))=>list.children.flatMap(group=>group.children.slice(1));
 const sectionTitles=()=>h("list").children.map(group=>group.children[0].textContent).join("|");
 const active=()=>serviceButtons().find(b=>b.attrs["aria-current"]==="true")?.value;
 const filter=q=>{h("search").value=q;h("search").oninput();return serviceButtons().map(b=>b.value).join(",")};
 const apiNames=new Function(files["catalogue.js"]+";return new Map(catalog.map(s=>[s.key,s.names]))")();
 ok(!files["index.html"].replace(/<select id="ln-langs"[^>]*>/,"").includes("<select")&&files["index.html"].includes('<select id="ln-langs"'),"native language control, service directory stays searchable");
 ok(!h("home").hidden&&h("client").hidden&&h("incomplete").hidden,"bare link opens landing");
 ok(h("tagline").textContent==="Car service, explained.","Lane footer tagline");
 const links=[...files["index.html"].matchAll(/<a [^>]*>([\s\S]*?)<\/a>/g)].map(m=>m[1]);
 ok(links.every(body=>!/[→↗]/.test(body)&&!/(?:Browse services<\/span>|driveforma\.ai)<svg/.test(body)),"no decorative link arrows");
 ok(h("demo").href==="#services"&&h("demo-art").innerHTML.includes("lc-lift"),"preventive maintenance first");
 ok(!home.window.LaneLights,"landing avoids loading the warning catalogue");
 ok(!footer.includes("ln-privacy-top")&&footer.split('href="/privacy.html#lane"').length===2,"one legal link");
 ok(h("e2").textContent.includes("caliper slide pin")&&h("a2").textContent.includes("expensive"),"benefit precedes brake servicing example");
 const gle=fs.readFileSync("public/gle53-suv.webp");
 ok(gle.toString("ascii",0,4)==="RIFF"&&gle.toString("ascii",8,12)==="WEBP"&&(gle[20]&16)&&gle.length<160000,"transparent GLE web asset");
 const motionFiles=["guide.css","care.css"].map(f=>files[f]);
 for(const css of motionFiles){
  const declarations=[...css.matchAll(/\banimation:\s*([^;}]+)/g)];
  ok(css.includes("@media(prefers-reduced-motion:no-preference)")&&declarations.length,"motion preference");
  for(const [,value] of declarations){
   ok(/\binfinite\b/.test(value)&&css.includes("@keyframes "+value.split(" ")[0]+"{"),"continuous motion "+value);
  }
 }
 ok(files["guide.css"].includes("animation-play-state:paused")&&files["guide.css"].includes("prefers-reduced-motion:reduce"),"motion controls");
 home.click("ln-demo-motion");
 ok(h("shell").attrs["data-paused"]==="true"&&h("demo-motion").attrs["aria-label"]==="Resume animation","pause story");
 home.click("ln-demo-motion");
 const stories=[["Catch wear early","及早發現磨損","及早发现磨损"],["Keep grit out","隔走油中雜質","滤掉油中杂质"],["Go the distance","讓愛車走得更遠","让爱车跑得更远"]];
 for(let l=0;l<3;l++){
  languageChoice(h("langs"),l);
  const cn=["Know what you’re","保養費，","保养费，"][l];
  ok(h("title-start").textContent.includes(cn),"localised headline");
  ok(h("try").textContent===["Browse services","查看保養項目","查看保养项目"][l]&&h("browse").textContent===h("try").textContent,"CTA");
  ok(!h("note").hidden&&!h("browse").hidden&&h("home-link").hidden,"footer on landing");
  ok(h("copyright").textContent.includes("2027")||new Date().getFullYear()>2027,"2027 brand year");
  ok(h("q1").textContent===["Help parts last longer","延長零件壽命","延长零件寿命"][l]&&!files["index.html"].includes("ln-topic1"),"benefit headings without unrelated links");
  const suffix=["","-tc","-sc"][l];
  for(const [id,route] of [["browse","#services"],["lights","#lights"],["plan","#maintenance"]])ok(h("quick-"+id).href===route+suffix,"quick menu "+id);
  for(const i of [1,2,3])ok(h("a"+i).textContent.length>10&&h("e"+i).textContent.length>25,"benefit and example "+i);
  ok(h("lights-cta").href==="#lights"+suffix&&h("lights-link").href===h("lights-cta").href,"lights CTA and footer");
  for(const [i,name] of stories.entries()){
   ok(h("demo-title").textContent===name[l]&&h("story-text").textContent.length>12,"story translation");
   const art=h("demo-art").innerHTML;
   if(i===1)ok(!art.includes("lc-gle53"),"oil cutaway remains independent");
   else {
    ok(art.includes('href="/lane/gle53-suv.webp"')&&art.includes('GLE 53 SUV')&&art.match(/class="lc-wheel"/g)?.length===2,"both SUV wheels and localized description");
    ok(art.match(/class="lc-fender-badge"/g)?.length===1&&art.includes("4MATIC+"),"one AMG fender badge");
    ok(i===2?art.includes('class="lc-car"'):art.includes('class="lc-parked"')&&art.includes('class="lc-lens"'),"only road wheels turn");
   }
   ok(art.includes('role="img"')&&art.includes(["lc-lift","lc-piston","lc-road"][i])&&!art.includes("undefined"),"story illustration");
   ok(h("demo").href==="#services"+suffix,"browse link independent of story");
   const sampleHash=h("demo").href;home.window.location.hash=sampleHash;home.window.hashchange();
   ok(!h("client").hidden&&h("home").hidden&&h("person").hidden&&h("foot").hidden,"example without customer");
   ok(active()===serviceButtons()[0].value&&h("count").textContent==="1 / 51"&&h("art").innerHTML.includes(apiNames.get(active())[l])&&!h("pager").hidden,"library opens at first menu item");
   ok(h("guide").textContent===["Service library","保養項目一覽","保养项目一览"][l],"library labelled");
   home.window.location.hash="";home.window.hashchange();
   ok(!h("home").hidden&&h("client").hidden&&h("title-start").textContent.includes(cn),"return from sample");
   home.click("ln-demo-next");
  }
 }
 home.click("ln-demo-prev");ok(h("demo-title").textContent===stories[2][2],"carousel wraps");
 const go=hash=>{home.window.location.hash=hash;home.window.hashchange()};
 home.click("ln-wl-motion");ok(h("shell").attrs["data-paused"]==="true","pause gauge");
 home.click("ln-wl-motion");
 const cards=()=>h("wl-grid").children;
 const symbolCount=112;
 const lightSearch=q=>{h("wl-query").value=q;h("wl-query").oninput();return cards().map(c=>c.attrs["data-light"])};
 for(const [l,suffix] of ["","-tc","-sc","-ko"].entries()){
  go("#lights"+suffix);
  ok(!h("lights").hidden&&!h("wl-body").hidden&&h("home").hidden&&h("client").hidden&&h("incomplete").hidden,"dashboard route");
  ok(h("langs").value===["en","tc","sc","ko"][l]&&h("browse").href==="#services"+suffix,"dashboard locale");
  const symbolHeading=["Dashboard symbols","儀錶板符號","仪表盘符号","계기판 경고등"][l];
  for(const key of ["quick-lights","lights-link","lights-cta","wl-kicker"])ok(h(key).textContent===(key==="quick-lights"?["Dashboard lights","儀錶板燈號","仪表盘灯号","계기판 경고등"][l]:symbolHeading),"symbol navigation "+key);
  ok(h("wl-query").attrs["aria-label"].includes(l?symbolHeading:"dashboard symbols"),"symbol search in each language");
  const all=[...cards()];
  ok(all.length===symbolCount&&new Set(all.map(c=>c.attrs["data-light"])).size===symbolCount,"distinct dashboard symbols");
  const artwork=new Set();
  for(const card of all){
   const id=card.attrs["data-light"],[face,action,detail]=card.children;
   const svg=face.children[0].innerHTML;
   ok(svg.includes("<svg")&&!/undefined|NaN|<script|<animate/i.test(svg),"steady symbol "+id);
   const other=detail.children.find(c=>c.className==="wl-markings");
   if(other){
    ok(other.children[0].textContent&&other.children[1].children.length>0,"dashboard variations "+id);
    for(const sample of other.children[1].children){
     if(sample.className==="wl-variant")ok(sample.innerHTML.includes("<svg")&&!/undefined|NaN|<script|<animate/i.test(sample.innerHTML),"alternate symbol "+id);
     else ok(!!sample.textContent,"instrument wording "+id);
    }
   }
   if(["sbs","sbs-off","bsm-off","fuel-door"].includes(id)){
    ok(svg.includes(">OFF<")===id.endsWith("-off"),"match OFF marking "+id);
    ok(svg.includes(id==="fuel-door"?"wl-white":"wl-amber"),"default lamp colour "+id);
   }
   artwork.add(svg);
   const title=face.children[1].children[0].textContent;
   ok(title.length>1&&action.textContent.length>=10&&detail.children[1].textContent.length>=12,"action and meaning "+id);
   ok(l===0||[title,action.textContent,detail.children[1].textContent].every(t=>(l===3?/[가-힣]/:/[\u3400-\u9fff]/).test(t)),"locale "+id);
   if(["cruise","adaptive","distance","steering","sbs"].includes(id)){
    const pair=detail.children[2].children;
    ok(pair.length===2&&pair[0].children[0].innerHTML!==pair[1].children[0].innerHTML,"distinct examples "+id);
    if(id==="sbs")ok(pair[0].children[0].innerHTML.includes("wl-amber")&&pair[1].children[0].innerHTML.includes("wl-red"),"brake support colours");
    ok(pair.every(c=>!c.children[0].innerHTML.includes("undefined")&&(l===0||(l===3?/[가-힣]/:/[\u3400-\u9fff]/).test(c.children[2].textContent))),"translated examples "+id);
   }
   await detail.children[detail.children.length-2].onclick();
   const route="#lights-"+id+suffix;
   ok(home.nav.text===guideURL+route,"copy clean URL "+route);
   go(route);
   ok(cards().length===1&&cards()[0].attrs["data-light"]===id&&cards()[0].children[2].open,"individual light "+route);
   ok(cards()[0].children[0].children[1].children[0].textContent===title&&h("wl-all").href==="#lights"+suffix,"shared locale "+id);
  }
  for(const card of all)ok(card.children[2].children[1].textContent.length>=(l?25:95),"plain-language detail "+card.attrs["data-light"]);
  ok(artwork.size===all.length,"distinct artwork");
 }
 go("#lights");
 for(const [q,id] of [["yellow light with the exclamation mark","tpms"],["黃燈感嘆號","master"],["胎压","tpms"],["紅色圓圈","brake"],["!","master"],["tpm","tpms"],["CEL","cel"],["misfire","cel"],["check engine flashing","cel"],["ABS","abs"],["SRS","srs"],["battery","charge"],["blue thermometer","cold"],["squiggly","traction"],["turtle","turtle"],["ABS light","abs"],["blinking horseshoe","tpms"]]){
  ok(lightSearch(q).includes(id),"light lookup "+q);
 }
 for(const color of ["white","green"]){
  const items=lightSearch(color+" cruise");
  for(const key of ["cruise","adaptive","distance","steering"]){
   ok(items.includes(key)&&cards().find(x=>x.attrs["data-light"]===key).children[0].children[0].innerHTML.includes("wl-"+color),"cruise state "+key+" "+color);
  }
 }
 for(const [q,id] of [["distance setting","distance"],["white steering wheel","steering"],["intelligent cruise control","adaptive"],["車距","distance"],["巡航 方向盘","steering"]])ok(lightSearch(q).includes(id),"assist search "+q);
 for(const [q,ids] of [
  ["Mazda yellow",["service","sbs","sbs-off","bsm-off"]],["Mazda seatbelt",["belt"]],["white cruise main",["cruise"]],
  ["SBS/SCBS",["sbs","sbs-off"]],["Smart City Brake Support OFF",["sbs-off"]],["red flashing SBS",["sbs"]],
  ["amber two cars star arrow",["sbs","sbs-off"]],["BSM OFF",["bsm-off"]],["blind spot off",["bsm-off"]],
  ["white gas pump arrow",["fuel-door"]],["yellow fuel pump",["fuel","fuel-sensor","hydrogen","diesel-water"]],
  ["盲點監察關閉",["bsm-off"]],["智能制动辅助关闭",["sbs-off"]],["주유구 방향",["fuel-door"]]
 ])ok(lightSearch(q).join()===ids.join(),"match cluster symbols "+q);
 // Same artwork in a different state can require a different action.
 for(const [q,id] of [
  ["FLAT TIRE","flat"],["amber brake system","brake-assist"],["ABS ACTIVE","abs-active"],["ABS 4x4","abs"],
  ["DTC","dtc"],["LOW TRAC","traction"],["ESP OFF","esc-off"],["EPB","epb-fault"],["red P","park"],
  ["white brake override","brake-override"],["press brake pedal","shift-lock"],["rear seat belts","rear-belt"],
  ["sunroof","sunroof"],["power top","roof"],["A/T OIL TEMP","trans-hot"],["AT CHECK","trans"],
  ["A/T P","at-park"],["powertrain","powertrain"],["4LO","low-range"],["4x4 LOW","low-range"],
  ["DIFF LOCK","diff-lock"],["4WD LOCK","four-lock"],["SERV AWD","awd"],["CLOSE GAS CAP","gas-cap"],
  ["yellow pump !","fuel-sensor"],["LOW WASHER FLUID","washer"],["low hydrogen","hydrogen"],["hydrogen leak","hydrogen-leak"],
  ["MAINT REQD","service"],["PS","eps"],["KEY SYSTEM FAULT","key-fault"],["key battery low","key-battery"],
  ["green key","key-ready"],["PCS OFF","fcw-off"],["LDW OFF","lane-off"],["red lane departure","lane"],
  ["CHECK BSM","blind-fault"],["i-ACTIVSENSE","assist-fault"],["yellow AUTO HOLD","hold-fault"],["green AUTO HOLD","hold"],
  ["park lamp","lamps"],["AFLS","afs"],["automatic high beam warning","auto-fault"],["ACC OFF","acc-off"],
  ["ACC unavailable","acc-fault"],["LIM","limiter"],["Tow Haul","tow"],["snow mode","snow"],["SPORT","sport"],
  ["ECON","eco"],["custom mode","custom"],["EV MODE","ev-mode"],["变速箱油温","trans-hot"]
 ])ok(lightSearch(q)[0]===id,"first symbol for "+q);
 for(const [q,id] of [
  ["EPC","epc"],["Audi EPC","epc"],["diesel drops","diesel-water"],["flashing steering wheel","steering-lock"],
  ["DCC","dampers"],["RPM","rpm-limit"],["wiper fault","wiper-fault"],["rain sensor","rain-sensor"],
  ["AVAS","ev-sound"],["STOP","stop"],["auto stop start","start"],["air suspension","air-suspension"],
  ["coffee cup","fatigue"],["Attention Assist","fatigue"],["SOS NOT READY","sos"],["slippery road ahead","slippery"],
  ["Volvo hazard","hazard-ahead"],["speed limit sign","speed-sign"],["HDC","descent"],["information message","info"],
  ["GPF","dpf"],["OPF","dpf"],["AdBlue","def"],["咖啡杯","fatigue"],["空气悬架","air-suspension"],["레인 센서","rain-sensor"]
 ])ok(lightSearch(q)[0]===id,"European symbol lookup "+q);
 for(const phrase of ["BSM OFF","BLINDSPOT MONITOR OFF","blind spot monitoring off","盲點監察關閉","盲区监测关闭","사각지대 감지 꺼짐"]){
  ok(lightSearch(phrase).join()==="bsm-off","disabled blind spot system "+phrase);
 }
 ok(lightSearch("blind spot").join()==="blind,bsm-off,blind-fault","mirror alert, OFF and unavailable remain distinct");
 ok(!lightSearch("qqzz").length&&!h("wl-empty").hidden,"dashboard empty state");
 home.click("ln-wl-clear");ok(cards().length===symbolCount,"restore lamps");
 h("wl-filters").children[1].onclick();ok(cards().length<symbolCount&&cards().every(c=>c.children[0].children[0].innerHTML.includes("wl-red")),"colour filter");
 lightSearch("triangle");languageChoice(h("langs"),1);
 ok(cards().length===1&&cards()[0].attrs["data-light"]==="master"&&h("wl-query").value==="triangle","retain search and colour on translation");
 go("#lights");
 home.click("ln-wl-mode");
 ok(cards().length===symbolCount&&cards()[0].href==="#lights-cel","shape gallery");
 ok(lightSearch("blindspot monitor off").length===1&&cards()[0].href==="#lights-bsm-off","blind spot OFF shape deep link");
 ok(lightSearch("SCBS OFF").length===1&&cards()[0].href==="#lights-sbs-off","match OFF by shape");
 lightSearch("tpm");ok(cards().length===1&&cards()[0].href==="#lights-tpms","filter symbols by shape");
 languageChoice(h("langs"),1);
 ok(cards()[0].href==="#lights-tpms-tc","localized shape link");
 go(cards()[0].href);ok(cards()[0].attrs["data-light"]==="tpms"&&cards()[0].children[2].open,"shape opens detail");
 go(h("wl-all").href);ok(cards().length===symbolCount&&cards()[0].href==="#lights-cel-tc","back to all symbols");
 home.click("ln-wl-mode");ok(cards()[0].attrs["data-light"]==="cel","back to actions");
 go("#lights-cel");
 ok(cards()[0].children[1].textContent.includes("Flashing")&&cards()[0].children[2].children[1].textContent.includes("catalytic converter"),"flashing CEL is actionable");
 go("#lights-tpms");
 ok(cards()[0].children[2].children[1].textContent.includes("monitor fault"),"TPMS states");
 go("#lights-srs");ok(/pretensioner/i.test(cards()[0].children[2].children[1].textContent)&&/airbag OFF/i.test(cards()[0].children[2].children[1].textContent),"SRS system, startup and OFF explained");
 go("#lights-unknown");ok(h("shell").hidden&&!h("incomplete").hidden,"unknown light");
 go("");ok(!h("home").hidden&&h("lights").hidden,"leave dashboard");
 const direct=run("index.html","#2E25M9FRK3");
 ok(!direct.window.LaneLights&&!direct.get("ln-client").hidden,"customer links skip dashboard JavaScript");
 for(const hash of ["#sample","#sample-sp-tc","#sample-cf-sc","#services","#services-sc","#services-tc"]){
  home.window.location.hash=hash;home.window.hashchange();
  ok(h("shell").className==="client lane-library"&&h("person").hidden&&serviceButtons().length===51,"compatible "+hash);
  const names=new Set();
  for(const option of serviceButtons()){
   option.onclick();
   ok(active()===option.value&&apiNames.get(option.value).some(n=>h("art").innerHTML.includes(n)),"selected library entry");
   for(const id of ["what","why","benefit","wait"])ok(h(id).textContent.length>=15,"service explanation "+id+" "+option.value);
   names.add(option.textContent);
  }
  ok(names.size===51,"unique library items");
 }
 home.window.location.hash="#services";home.window.hashchange();
 ok(active()===serviceButtons()[0].value,"plain service URL starts at first menu item");
 home.window.history={replaceState:(state,title,hash)=>{home.window.location.hash=hash}};
 serviceButtons().find(b=>b.value==="fd").onclick();
 ok(home.window.location.hash==="#services-fd","front differential has an explicit URL");
 home.window.hashchange();ok(active()==="fd","front differential survives reload");
 go("#services");
 ok(sectionTitles()==="A/C & cabin air|Battery & electrical|Brakes|Cooling system|Driveline|Engine|Intake & emissions|Lights & wipers|Suspension & steering|Tires & wheels","ten service sections");
 h("signs").open=true;
 serviceButtons().find(x=>x.value==="at").onclick();
 ok(active()==="at"&&!h("signs").open&&!h("shift").hidden&&h("shift-text").textContent.includes("filter"),"AT explanation and signs reset");
 home.click("ln-next");ok(active()==="mt"&&h("shift-text").textContent.includes("synchronizer"),"next follows grouped order");
 home.click("ln-next");ok(active()==="db"&&h("shift").hidden&&!h("shift-text").textContent,"no transmission carryover");
 go("#services");
 ok(filter("driveline")==="bo,ax,cj,fd,rd,at,mt"&&sectionTitles()==="Driveline","filter by category");
 const bulgeLine="*MOUNT AND BALANCE TIRES: MOUNT AND BALANCE 1 TIRE - BULGE ON DRIVER REAR TIRE -TOYO PROXES A37 205/60R16 92H";
 for(const q of ["bulge","Tire bubble","Sidewall bulge","Bubble in tire","胎側鼓包","轮胎鼓包","타이어 혹",bulgeLine])ok(filter(q)==="bulge","tire bulge search "+q);
 for(const q of ["Sidewall damage","tire side wall cut","Sidewall scuff","胎側割傷","胎侧裂纹","타이어 옆면 손상"])ok(filter(q)==="sidewall","sidewall search "+q);
 ok(filter("sidewall")==="bulge,sidewall","find both sidewall guides");
 for(const q of ["PSF","power steering fluid","P/S fluid flush","steering fluid","軚油","转向助力油","파워 스티어링 오일"])ok(filter(q)==="psf","steering fluid search "+q);
 for(const [q,items] of [["A/C","acr,cf,ac"],["A/C service","acr,ac"],["AC recharge","acr"],["A/C recharge","acr"],["refrigerant","acr"],["evaporator","ac"],["Climate control service","ac"],["cooling system","co,rad"],["radiator flush","co"],["rad","rad"],["冷卻系統","co,rad"],["냉매 충전","acr"]])ok(filter(q)===items,"service search "+q+" returned "+filter(q));
 for(const q of ["A/C evaporator cleaning","AC cleaning","Climate control","冷氣蒸發器清潔","空调蒸发器清洁","에어컨 증발기 세척"]){
  ok(filter(q)==="ac"&&serviceButtons()[0].textContent==="Climate control service","climate service label for "+q);
 }
 const climate=run("index.html","#2EXXXXQ1").get;
 ok(climate("ln-what").textContent.includes("A/C evaporator cleaning")&&climate("ln-art").innerHTML.includes("Climate control service"),"original climate link retains cleaning explanation");
 ok(filter("變速箱")==="at,mt","transmission search");
 for(const q of ["Hot Oil Flush","Engine Oil Flush","oil galleries","oil feed holes","HOF","油泥","供油孔","오일 통로","熱機油清洗","열간 오일 플러싱"]){
  ok(filter(q)==="of","find the oil flush guide by "+q);
  ok(serviceButtons()[0].textContent==="Engine Oil Flush","consistent result for "+q);
 }
 ok(filter("")==="acr,cf,ac,al,ba,bc,kf,st,bf,fm,rm,fr,rr,bs,co,rad,bo,ax,cj,fd,rd,at,mt,db,bt,oc,of,sp,ef,me,ma,tb,lb,wi,bj,lc,psf,sh,sl,te,uc,be,bulge,tr,ti,ro,sidewall,vs,wa,wb,wh","component order");
 for(const [q,keys] of [["cca","ba"],["br","bf,fm,rm,fr,rr,bs"],["BR f","bf,fm,fr,bs"],["br fr","fm,fr"],["br rear mach","rm"],["front pad replace","fr"],["車削","fm,rm"],["brake fl","bf"],["sp","sp"],["spark pl","sp"],["diff","fd,rd"],["rear   diff","rd"],["Diff re","rd"],["diff fluid","fd,rd"],["MAF","ma"],["ti re","te,be,bulge,tr,ti,sidewall,vs,wh"],["tyre repai","be,tr"],["rear shocks","sh"],["front shocks","sh"],["shock absorber replacement","sh"],["suspension shock","sh"],["前避震器","sh"],["后减振器","sh"],["앞 쇼크","sh"],["valve stems","vs"],["bead seal","be"],["adjust toe","wa"],["胎唇","be"],["气门嘴","vs"],["뒤 쇼크","sh"],["迫力","bf,fm,rm,fr,rr,bs"],["煞車","bf,fm,rm,fr,rr,bs"],["刹车","bf,fm,rm,fr,rr,bs"],["火花塞","sp"],["差速器","fd,rd"],["LCA","lc"],["upper control arm","uc"],["rear lower control arm","lc"],["control arms","lc,uc"],["control arm bushing","lc,uc"],["suspension bushings","lc,uc"],["bushing","lc,uc"],["torn bushing","lc,uc"],["lower control arm bushings","lc"],["upper arm bushing","uc"],["LCA bushing","lc"],["UCA bushing","uc"],["襯套","lc,uc"],["衬套","lc,uc"],["부싱","lc,uc"],["sway bar bushing",""],["sway bar links","sl"],["upper ball joint","bj"],["tie rod ends","te"],["CV axle","ax"],["axles","ax"],["axle boots","bo"],["outer CV joint","cj"],["hub bearing","wh"],["下擺臂","lc"],["上摆臂","uc"],["등속조인트 부트","bo"],["radiator","rad"],["rad","rad"],["radiator flush","co"],["散熱器","rad"],["水箱","rad"],["散热器","rad"],["라디에이터","rad"],["unlikely",""]]){
  ok(filter(q)===keys,"search "+q+" returned "+filter(q));
 }
 ok(!h("empty").hidden,"no results");
 home.click("ln-clear");ok(serviceButtons().length===51&&h("empty").hidden,"restore directory");
 filter("sp");h("search").onkeydown({key:"Enter",isComposing:true,preventDefault(){}});
 ok(h("art").innerHTML.includes(apiNames.get("acr")[0]),"ignore IME composition");
 h("search").onkeydown({key:"Enter",preventDefault(){}});
 ok(active()==="sp"&&h("art").innerHTML.includes("Spark plug"),"enter selects first result");
 languageChoice(h("langs"),1);ok(active()==="sp"&&serviceButtons()[0].textContent==="火花塞","language keeps search and choice");
 h("search").onkeydown({key:"Escape",preventDefault(){}});
 ok(serviceButtons().length===51,"escape clears search");
 for(const code of apiNames.keys()){
  home.window.location.hash="#services-"+code+"-sc";home.window.hashchange();
  const target=["fb","rb"].includes(code)?"bs":code;
  ok((code==="bu"?h("directory").hidden&&serviceButtons().length===0:active()===target)&&h("art").innerHTML.includes(apiNames.get(target)[2]),"public service deep link "+code);
 }
 home.window.location.hash="#services-zz";home.window.hashchange();ok(h("shell").hidden,"invalid library code");
 home.window.location.hash="#sample-alan";home.window.hashchange();ok(h("shell").hidden&&!h("incomplete").hidden,"invalid sample");
 home.window.location.hash="#2E25M9FRK3";home.window.hashchange();ok(!h("client").hidden&&!h("foot").hidden&&h("home").hidden&&h("person").textContent==="Your 2025 CX-90","customer link takes priority");
 ok(h("shell").className==="client"&&serviceButtons().length===3&&h("browse").hidden&&h("note").hidden,"only selected services");
 ok(sectionTitles()==="A/C & cabin air|Driveline","selected headings only");
 ok(filter("br")===""&&filter("rear")==="rd"&&filter("英雄")==="","search stays within customer selection");
 home.window.matchMedia=()=>({matches:true});
 filter("cab");serviceButtons()[0].onclick();
 ok(active()==="cf"&&h("directory").attrs["data-open"]==="false"&&serviceButtons().length===3&&!h("search").value,"compact reader closes after selection");
 ok(!/explore a sample|ask your advisor|先問服務顧問|先问服务顾问/i.test(files["index.html"]+files["guide.js"]+files["catalogue.js"]),"no sample CTA or advisor checklist");
 ok(files["index.html"].includes('href="https://driveforma.ai/"')&&files["index.html"].includes('class="ln-product"')&&files["index.html"].includes('href="/terms.html"'),"Drive and legal links");
 const {get:g,nav,click,sel,window:win}=run("advisor.html");
 ok(g("copy").disabled,"empty");
 ok(!files["advisor.html"].includes('id="example"')&&!g("year").disabled,"year available before model");
 const options=()=>g("model").children.map(o=>o.value);
 const full=options();
 ok(full.includes("R7")&&full.includes("M9")&&full[0]==="","all models on Any");
 for(const year of g("year").children.slice(1)){
   sel("year",year.value);
   const values=options();
   ok(values.length>1&&values.length<full.length&&new Set(values).size===values.length,"year shortlist "+year.value);
 }
 sel("year","2006");
 ok(options().includes("S6")&&!options().includes("S3")&&!options().includes("M9"),"2006 model filter");
 sel("year","2017");
 ok(options().includes("X5")&&options().includes("AS"),"older grouped body styles");
 sel("year","2024");
 ok(options().includes("P9")&&!options().includes("P7")&&!options().includes("H5"),"2024 powertrains");
 sel("year","2025");
 ok(options().includes("P7")&&options().includes("H5")&&!options().includes("G9"),"2025 model variants");
 const check=key=>{
   const pick=g("choices").children.flatMap(group=>group.children[1].children).map(l=>l.children[0]).find(b=>b.value===key);
   pick.checked=true;pick.onchange();
 };
 for(const k of ["fd","rd","cf"])check(k);
 ok(g("copy").disabled&&g("preview").hidden&&g("subject").textContent==="Service guide","no year-only links");
 sel("model","M9");
 sel("year","2024");
 ok(g("model").value==="M9"&&g("preview").href.endsWith("24M9FRK3"),"compatible model retained");
 sel("year","2023");
 ok(!g("model").value&&!options().includes("M9")&&g("link").disabled&&g("preview").hidden&&g("total").textContent==="3","clear invalid model only");
 sel("year","");
 ok(options().join()===full.join()&&g("preview").href.endsWith("XXXXFRK3"),"Any restores generic guide");
 sel("year","2025");sel("model","M9");await click("copy");
 for(let mask=0;mask<16;mask++){
  const path="/"+[..."lane"].map((c,i)=>mask&(1<<i)?c.toUpperCase():c).join("");
  for(const slash of ["","/"]){
   const alias=run("index.html","#2E25M9FRK3",path+slash);
   ok(alias.window.normalized===(path+slash==="/lane"?undefined:"/lane?source=QR#2E25M9FRK3"),"public path "+path+slash);
  }
 }
 const live=nav.text.split('\n').pop();ok(live===guideURL+"#2E25M9FRK3","example "+live);
 const sample=nav.text;
 ok(!files["index.html"].includes("__WORKSPACE__")&&!files["index.html"].includes("advisor.js"),"public guide isolation");
 ok(/<header>[^]*?<div class="brand"><a class="ln-brandlink" href="\/lane" aria-label="Lane home" referrerpolicy="no-referrer"><svg[^>]*class="ln-logo"[^]*?<\/svg><\/a>/.test(files["advisor.html"]),"Advisor wordmark links to public Lane home");
 ok(files["advisor.html"].split("__WORKSPACE__").length===3,"private assets");
 ok(run("index.html","#2E25M9FRK3","/service").window.redirect===live,"legacy link");
 const c=run("index.html",live.slice(guideURL.length)),el=id=>c.get('ln-'+id);
 ok(!el("client").hidden&&el("person").textContent==="Your 2025 CX-90","vehicle");
 ok(el("art").innerHTML.includes("Cabin air filter")&&el("services").children.length===3,"art");
 const frontArt=el("art").innerHTML;
 c.click("ln-replay");
 ok(el("shell").attrs["data-paused"]==="true"&&el("replay").textContent==="Resume"&&el("art").innerHTML===frontArt,"pause without repaint");
 c.click("ln-next");ok(el("art").innerHTML.includes("Front differential"),"next");
 ok(el("shell").attrs["data-paused"]==="true","respect pause on next topic");
 c.click("ln-replay");ok(el("shell").attrs["data-paused"]==="false"&&el("replay").textContent==="Pause","resume");
 languageChoice(el("langs"),1);ok(el("art").innerHTML.includes("前差速器"),"TC");
 languageChoice(el("langs"),2);ok(el("art").innerHTML.includes("前差速器"),"SC");
 c.click("ln-continue");ok(el("art").innerHTML.includes("后差速器"),"next3");
 c.window.location.hash="#2E25M9FRK";c.window.hashchange();ok(el("client").hidden&&!el("incomplete").hidden,"truncated");
 click("new");ok(g("name").value===""&&g("year").value===""&&!g("text").value&&g("copy").disabled,"reset");
 check("db");check("bt");ok(g("total").textContent==="1"&&g("preview").href.endsWith("XXT1"),"conflicting belts");
 g("name").value="陳小明";g("name").oninput();
 ok(g("name").value==="陳小明","CJK names");g("name").value="陳小明789";g("name").oninput();ok(g("name").value==="陳小明","invalid name edit");
 g("name").value="Alan";g("name").oninput();sel("model","M5");sel("year","2023");check("cf");languageChoice(g("langs"),1);await click("link");ok(nav.text===guideURL+"#2T23M5KT2",nav.text);await click("copy");ok(nav.text.startsWith("Alan")&&nav.text.endsWith("M5KT2"),"greeting");
 click("paste-open");click("two");click("import");ok(!g("review").hidden&&g("copy").disabled&&g("preview").href===live,"review first");
 sel("status","ready");await click("link");ok(nav.text===live,"first");
 g("rows").children.at(-1).onclick();ok(g("copy").disabled&&g("name").value==="Alex","batch");
 ok(!options().includes("M9")&&g("model").value==="M5"&&g("year").value==="2023","batch uses draft year");
 g("rows").children.at(-2).onclick();
 ok(options().includes("M9")&&g("model").value==="M9"&&g("year").value==="2025","restore draft filter");
 g("rows").children.at(-1).onclick();
 sel("status","waiting");ok(g("copy").disabled,"waiting");
 click("excerpt");click("import");ok(g("total").textContent==="3","excerpt");
 g("paste").value="front diff\nrear diff, cabin filter\nunmatched text";click("import");ok(g("total").textContent==="3"&&!g("matching").hidden,"list");
 sel("status","ready");nav.clipboard=null;await click("copy");ok(!g("fallback").hidden&&g("fallback").value.endsWith('XXFRK3'),"fallback");
 g("paste").value="Lee | 2014 | CX-90 | cabin filter";click("import");
 ok(!g("model").value&&!g("matching").hidden&&g("preview").hidden&&g("link").disabled,"invalid year/model never carried into link");
 click("reset");ok(!g("year").value&&options().join()===full.join()&&g("total").textContent==="1","reset restores options and keeps services");
 win.pagehide();ok(g("fallback").hidden&&!g("fallback").value&&!g("text").value,"tab clear");
 const api=new Function(files["catalogue.js"]+";return {decodeGuide,encodeGuide,models,catalog,batteryTest}")();
 const measure=(rated,tested)=>api.batteryTest({items:new Map([["ba",""]]),cca:[rated,tested]});
 for(const [rated,tested,trigger] of [[600,500,true],[600,501,false],[300,210,false],[300,209,true],[600,600,false],[600,635,false],[600,0,true]]){
  ok(measure(rated,tested).review===trigger,"CCA boundary "+rated+" "+tested);
 }
 for(const invalid of [[0,10],[600,""],["",300],[500,-1],[500,1.5],[500,10000]])ok(measure(...invalid).error,"invalid CCA "+invalid);
 function rejectInvalid(input,limit){
  const last=input.value;
  ok(input.inputMode==="numeric"&&input.pattern==="[0-9]{1,"+limit+"}","whole number field");
  for(const value of ["78789gjh","-5","+9","123.4","1e3","12,34"," ".repeat(2),"9".repeat(limit+1)]){
   let blocked=false;
   input.onpaste({clipboardData:{getData:()=>value},preventDefault(){blocked=true}});
   ok(blocked&&input.value===last,"reject paste "+value);
   input.value=value;input.oninput();ok(input.value===last,"restore invalid edit "+value);
   blocked=false;input.ondrop({dataTransfer:{getData:()=>value},preventDefault(){blocked=true}});
   ok(blocked&&input.value===last,"reject dropped "+value);
  }
  let blocked=false;
  input.onbeforeinput({inputType:"insertText",data:"g",preventDefault(){blocked=true}});
  ok(blocked,"reject letter before insert");
 }
 const fillCCA=(key,value)=>{const input=g("cca-"+key);input.value=value;input.oninput()};
 check("ba");ok(!g("battery-test").hidden&&!g("copy").disabled&&g("preview").href.endsWith("#2EXXXXV1"),"generic battery");
 rejectInvalid(g("cca-rated"),4);rejectInvalid(g("cca-tested"),4);
  fillCCA("rated","600");ok(g("copy").disabled&&g("preview").hidden&&!g("text").value,"partial battery test");
 fillCCA("tested","400");ok(!g("copy").disabled&&g("preview").href===guideURL+"#2EXXXXV1c06000400"&&g("cca-summary").textContent.includes("66.67%"),"advisor CCA preview");
 languageChoice(g("langs"),3);
 ok(g("preview").href===guideURL+"#2KXXXXV1c06000400"&&g("text").value.includes("안녕하세요"),"Korean advisor message and link");
 languageChoice(g("langs"),0);
 const batteryHash="#2E25M5V1c06000400",reader=run("index.html",batteryHash),result=reader.get("ln-battery");
 ok(!result.hidden&&reader.get("ln-person").textContent==="Your 2025 CX-5"&&result.children[2].textContent.includes("replacement review"),"test results with vehicle");
 for(const l of [0,1,2,3]){
  languageChoice(reader.get("ln-langs"),l);
  ok(result.children[0].children.map(c=>c.children[1].textContent).join()==="600,400,66.67%"&&result.children[1].textContent.includes("200 CCA"),"translated readings "+l);
  const hash=batteryHash.replace("#2E","#2"+"ETSK"[l]);
  ok(api.encodeGuide(api.decodeGuide(hash))===hash,"CCA link translation "+l);
 }
 for(const bad of [batteryHash.slice(0,-1),batteryHash+"1","#2E25M5V1c00000400","#2E25M5K1c06000400"])ok(!api.decodeGuide(bad),"bad readings "+bad);
 reader.window.location.hash="#services-ba";reader.window.hashchange();
 ok(result.hidden&&!result.children.length,"no readings in public library");
 click("new");ok(!g("cca-rated").value&&!g("cca-tested").value&&g("battery-test").hidden,"new guide resets readings");
 g("rows").children[0].onclick();ok(g("cca-tested").value==="400","restore draft CCA");
 click("clear");check("ba");ok(!g("cca-tested").value&&!g("cca-rated").value,"clear services resets both readings");
 g("paste").value="12V battery replacement";click("import");
 ok(!g("battery-test").hidden&&g("copy").disabled,"pasted battery needs review");
 sel("status","ready");fillCCA("rated","650");fillCCA("tested","600");
 ok(g("copy").disabled&&g("status").value==="check","readings invalidate earlier review");
 for(const group of g("choices").children){
   const titles=group.children[1].children.map(label=>label.children[1]);
   ok(titles.every((t,i)=>!i||titles[i-1].localeCompare(t,"en")<=0),"alphabetical services in "+group.children[0].textContent);
 }
 const suspension=g("choices").children.find(group=>group.children[0].textContent==="Suspension & steering");
 ok(suspension.children[1].children.filter(label=>label.children[1].includes("Shock")).length===1,"one shock option for either axle");
 const brakeGroup=g("choices").children.find(group=>group.children[0].textContent==="Brakes");
 ok(brakeGroup.children[1].children.map(x=>x.children[0].value).join()==="bf,fm,rm,fr,rr,bs","fluid, combined service and four repairs");
 const byGroup=Object.fromEntries(g("choices").children.map(block=>[block.children[0].textContent,block.children[1].children.map(n=>n.children[0].value).sort().join()]));
 for(const [name,ids] of [["A/C & cabin air",["ac","acr","cf"]],["Battery & electrical",["al","ba","bc","kf","st"]],["Brakes",["bs","fm","rm","fr","rr","bf"]],["Cooling system",["co","rad"]],["Driveline",["fd","rd","at","mt","ax","bo","cj"]],["Engine",["db","bt","oc","of","sp"]],["Intake & emissions",["ef","ma","me","tb"]],["Lights & wipers",["lb","wi"]],["Suspension & steering",["sh","lc","uc","bj","sl","te","psf"]],["Tires & wheels",["ti","tr","ro","wb","wa","vs","be","wh","bulge","sidewall"]]])ok(byGroup[name]===ids.sort().join(),"service group "+name);
 click("new");check("at");check("mt");ok(g("preview").href.endsWith("#2EXXXXzM1"),"one transmission type per guide");
 g("paste").value="ATF, MTF, cabin air filter";click("import");
 ok(g("total").textContent==="1"&&!g("matching").hidden&&g("preview").href.endsWith("#2EXXXXK1"),"conflicting transmissions require review");
 ok(!api.decodeGuide("#2EXXXXzTzM2")&&!api.decodeGuide("#2EXXXXzZ1")&&!api.decodeGuide("#2EXXXXyZ1"),"reject conflicts and undefined codes");
 click("new");check("bs");
 ok(g("preview").href.endsWith("#2EXXXXU1")&&api.decodeGuide("#2EXXXXU1").items.has("bs"),"combined service");
 const both=run("index.html","#2EXXXXU1");
 ok(both.get("ln-what").textContent.includes("all four")&&both.get("ln-caption").textContent==="All four wheels","four wheel service content");
 const oldGuide=run("index.html","#2EXXXXAZ2");
 ok(api.decodeGuide("#2EXXXXAZ2").items.size===2&&serviceButtons(oldGuide.get("ln-list")).map(c=>c.value).join()==="fb,rb","legacy axle codes");
 for(const [key,side] of [["A","Front"],["Z","Rear"]])ok(run("index.html","#2EXXXX"+key+"1").get("ln-art").innerHTML.includes(side+" brake service"),"legacy scope "+side);
 click("new");
 check("fr");check("rm");
 ok(g("preview").href.endsWith("#2EXXXXJN2"),"independent front replacement and rear resurfacing");
 check("fm");check("rr");
 ok(g("total").textContent==="2"&&g("preview").href.endsWith("#2EXXXXGY2"),"one repair per axle");
 for(const suffix of ["GN","JY","AG","ZY"])ok(!api.decodeGuide("#2EXXXX"+suffix+"2"),"reject conflicting axle codes "+suffix);
 g("paste").value="Replace front brake pads and machine rotors\nRear pads + new rotors";click("import");
 ok(g("copy").disabled&&g("preview").href.endsWith("#2EXXXXGY2"),"pasted mixed brake repairs need review");
 g("paste").value="Lee | 2023 | CX-5 | Front brake pads & rotors, resurface rear discs and replace pads";click("import");
 ok(g("preview").href.endsWith("#2E23M5JN2"),"batch matches axle and repair");
 g("paste").value="Vehicle: 2023 CX-5\nAdditional Service Recommendations\nFront pads + machine rotors\nFront brake pads and new rotors\nBrake service";click("import");
 ok(g("total").textContent==="1"&&!g("matching").hidden&&g("preview").href.endsWith("#2E23M5U1"),"pasted conflicting repairs skipped for review");
 for(const [label,key] of [["f brake pads replacement with machine rotors","G"],["r brake pads replacement with machine rotors","J"],["f brake pads and rotors replacement","N"],["r brake pads and rotors replacement","Y"],["4 wheel brake service","U"],["Brake service","U"],["front brake service, rear brake service","U"],["brake fluid","B"],["starter","zS"],["alternator","zA"],["key fob battery","zK"],["battery terminal service","zC"],["engine oil change","zO"],["ATF","zT"],["automatic transmission fluid","zT"],["M/T fluid","zM"],["MTF","zM"],["wipers","zV"],["wheel balance","zB"],["alignment","zW"],["rotate tires","zR"]]){
  g("paste").value=label;click("import");ok(g("preview").href.endsWith("#2EXXXX"+key+"1"),"paste variant "+label);
 }
 g("paste").value="Brake service, rear pads and rotors replacement, replace front pads and machine rotors";click("import");
 ok(g("preview").href.endsWith("#2EXXXXGYU3"),"four wheel service can accompany a repair on each axle");
 g("paste").value="Rear brake service, Cabin air filter";click("import");
 ok(g("total").textContent==="1"&&!g("matching").hidden&&g("preview").href.endsWith("#2EXXXXK1"),"single-axle text is not silently expanded");
 const findService=q=>{
  g("service-search").value=q;g("service-search").oninput();
  return g("choices").children.filter(s=>!s.hidden).flatMap(s=>s.children[1].children.filter(label=>!label.hidden));
 };
 for(const label of ["HOF","hof","Hot Oil Flush","Engine Oil Flush","Hot engine oil flush","熱機油清洗","热机油清洗","엔진 오일 플러싱","열간 오일 플러싱","Perform HOF"]){
  const matches=findService(label);
  ok(matches.length===1&&matches[0].children[0].value==="of"&&matches[0].children[1]==="Engine Oil Flush","one advisor search result for "+label);
  g("paste").value=label;click("import");
  ok(!g("service-search").value&&g("preview").href.endsWith("#2EXXXXO1"),"reset search and preserve oil flush code for "+label);
 }
 g("paste").value="HOF, Hot Oil Flush, Engine Oil Flush";click("import");sel("status","ready");
 ok(g("total").textContent==="1"&&g("matching").hidden,"all oil flush aliases resolve to one service");
 ok(!findService("unmatched service").length&&!g("search-empty").hidden,"no search result");
 g("service-search").onkeydown({key:"Escape",preventDefault(){}});
 ok(!g("service-search").value&&g("search-empty").hidden&&g("choices").children.every(group=>!group.hidden),"clear search");
 ok(findService("HOF")[0].children[0].checked&&g("status").value==="ready"&&g("total").textContent==="1"&&g("preview").href.endsWith("#2EXXXXO1"),"filtering preserves a reviewed draft");
 for(const [l,code] of [..."ETSK"].entries()){
  const oil=run("index.html","#2"+code+"XXXXO1"),field=s=>oil.get("ln-"+s);
  const picture=()=>field("art").innerHTML;
  const note=()=>field("oil-note").textContent;
  const flushText=note();
  ok(field("first").textContent===["Oil feed holes","供油孔","供油孔","오일 공급 구멍"][l]&&field("second").textContent===["Sludge buildup","積聚的油泥","堆积的油泥","쌓인 슬러지"][l],"oil cutaway labels "+code);
  const name=["Engine Oil Flush","引擎機油系統清洗","发动机油路清洗","엔진 오일 플러싱"][l];
  ok(field("oil-flush").textContent===name&&picture().includes(name),"consistent oil flush comparison title "+code);
  ok(!field("oil-compare").hidden&&!field("oil-note").hidden&&picture().includes("ln-gallery")&&picture().includes("ln-lift")&&field("oil-flush").attrs["aria-pressed"]==="true","open oil comparison "+code);
  oil.click("ln-replay");oil.click("ln-oil-change");
  ok(note()&&note()!==flushText&&!picture().includes("ln-lift")&&picture().includes("ln-carry")&&field("oil-change").attrs["aria-pressed"]==="true","oil change retains wall deposits "+code);
  ok(field("shell").attrs["data-paused"]==="true"&&field("oil-flush").attrs["aria-pressed"]==="false","comparison preserves pause "+code);
  oil.click("ln-oil-flush");
  ok(note()===flushText&&picture().includes("ln-lift"),"return to partial cleaning example "+code);
  oil.window.location.hash="#2"+code+"XXXXzO1";oil.window.hashchange();
  ok(field("oil-compare").hidden&&field("oil-note").hidden&&!picture().includes("ln-gallery"),"regular oil service stays separate "+code);
 }
 // A puncture, a leaking valve and a leaking bead require different explanations.
 const repairs=[
  "MEMO: REPLACE BOTH REAR SHOCKS. LR SHOCK IS LEAKING.",
  "Valve Stems: REPLACE 2 VALVE STEMS ON FRONT WHEELS",
  "*Tire Repair: APPLY BEAD SEAL ON BOTH FRONT TIRES. AIR IS LEAKING FORM BEAD",
  "ADJUST TOE: PERFORM WHEEL ALIGNMENT AFTER SHOCKS REPLACEMENT"
 ];
 const fourRepairs="zWzHzIzE4";
 for(const [prefix,head] of [["","#2EXXXX"],["VEHICLE: 2021 CX-5\nAdditional Service Recommendations\n","#2E21M5"]]){
  g("paste").value=prefix+repairs.join("\n");click("import");
  ok(g("total").textContent==="4"&&g("preview").href.endsWith(head+fourRepairs),"match four recommendations "+g("preview").href);
 }
 for(const l of "ETSK"){
  const guide=run("index.html","#2"+l+"XXXX"+fourRepairs);
  ok(serviceButtons(guide.get("ln-list")).map(x=>x.value).join()==="sh,be,vs,wa","four repair guides "+l);
 }
 for(const [name,code] of [["Rear shocks","zH"],["Tire repair","P"],["Valve stems","zI"],["Apply bead seal","zE"],["Adjust toe","zW"]]){
  g("paste").value=name;click("import");ok(g("preview").href.endsWith("#2EXXXX"+code+"1"),"distinct work "+name);
 }
 for(const note of ["Replace front shocks","Replace both front shocks. LF shock is leaking.","Replacement of shocks","Suspension shock replacement","R&R front left shock","Rear shock replacement (both)","Shock absorber replacement","Replace front and rear shocks","Replace front shocks\nReplace rear shocks","更換前避震器","更换后减振器","뒤 쇼크 업소버 교환"]){
  g("paste").value=note;click("import");
  ok(g("total").textContent==="1"&&g("preview").href.endsWith("#2EXXXXzH1"),"same guide for "+note);
 }
 g("paste").value="Alignment after front shock replacement";click("import");
 ok(g("preview").href.endsWith("#2EXXXXzW1"),"alignment after shock work is a separate recommendation");
 g("paste").value="Tire leak, Front shock is leaking, Declined rear shocks, Replace shock mounts, Valve stem seals, Declined bead seal, Cabin air filter";click("import");
 ok(!g("matching").hidden&&g("preview").href.endsWith("#2EXXXXK1"),"do not infer an ambiguous or declined repair");
 // One explanation per repair. Different parts on different corners can coexist.
 g("paste").value="Radiator hose, radiator cap, radiator fan, inspect radiator, radiator leaking, declined radiator replacement, radiator flush";click("import");
 ok(!g("matching").hidden&&g("preview").href.endsWith("#2EXXXXC1"),"no automatic radiator repair for related parts, findings or flushes");
 for(const [q,keys] of [["A/C","acr,cf,ac"],["AC service","acr,ac"],["Cooling system","co,rad"],["A/C cleaning","ac"]]){
  ok(findService(q).map(label=>label.children[0].value).join()===keys,"advisor choices for "+q);
 }
 // A symptom or a diagnostic request cannot authorize refrigerant work.
 for(const v of ["A/C not cold","A/C inspection","AC","Low refrigerant","A/C service","A/C leak test","Declined A/C recharge","Recharge battery","Do not recharge A/C","A/C compressor replacement"]){
  g("paste").value=v+", coolant service";click("import");
  ok(!g("matching").hidden&&g("preview").href.endsWith("#2EXXXXC1"),"review unclear A/C work "+v);
 }
 for(const s of ["Climate control service","A/C evaporator cleaning","A/C cleaning","AC cleaning","Evaporator cleaning","冷氣蒸發器清潔","空调蒸发器清洁","에어컨 증발기 세척"]){
  const found=findService(s);
  ok(found.length===1&&found[0].children[1]==="Climate control service","advisor climate title "+s);
  g("paste").value=s+", A/C recharge";click("import");
  ok(g("matching").hidden&&g("preview").href.endsWith("#2EXXXXQI2"),"cleaning and recharge are distinct "+s);
 }
 for(const note of ["Low power steering fluid","Check power steering fluid level","Power steering pump replacement","EPS warning","Declined PSF service","Power steering fluid leak","Power steering rack replacement","Check PSF"]){
  g("paste").value=note+", HOF";click("import");
  ok(!g("matching").hidden&&g("preview").href.endsWith("#2EXXXXO1"),"no assumed steering fluid service "+note);
 }
 for(const [prefix,head] of [["","#2EXXXX"],["VEHICLE: 2021 CX-5\nAdditional Service Recommendations\n","#2E21M5"]]){
  g("paste").value=prefix+bulgeLine;click("import");
  ok(g("matching").hidden&&g("total").textContent==="1"&&g("preview").href.endsWith(head+"yB1"),"mount and balance with bulge opens just the bulge guide");
 }
 for(const q of ["Mount and balance tires","Possible sidewall bulge","No tire bulge","Sidewall damage?","Declined tire bulge","Check sidewall","Hose bulge","Bubble","sidewall","Sidewall scuff resolved","Tire bulge declined 205/60R16 92H"]){
  g("paste").value=q+", HOF";click("import");
  ok(!g("matching").hidden&&g("preview").href.endsWith("#2EXXXXO1"),"avoid guessing tire findings "+q);
 }
 for(const [l,lang] of [..."ETSK"].entries()){
  const suffix=["","-tc","-sc","-ko"][l];
  for(const [key,other] of [["bulge","sidewall"],["sidewall","bulge"]]){
   const topic=run("index.html","#services-"+key+suffix);
   const item=api.catalog.find(c=>c.key===key);
   ok(!topic.get("ln-safety").hidden&&topic.get("ln-safety").textContent===item.safety[l]&&topic.get("ln-benefit-title").textContent===item.remedy[l],"warning and remedy "+key+" "+lang);
   ok(topic.get("ln-timing").children.some(a=>a.href==="#services-"+other+suffix),"related tire topic "+lang);
  }
  const bundled=run("index.html","#2"+lang+"XXXXIyByS3"),read=id=>bundled.get("ln-"+id);
  ok(read("art").innerHTML.includes(apiNames.get("bulge")[l])&&!read("safety").hidden,"bulge first in customer guide "+lang);
  bundled.click("ln-next");
  ok(read("safety").hidden&&!read("safety").textContent&&read("art").innerHTML.includes(apiNames.get("acr")[l]),"no warning on unrelated work "+lang);
  bundled.click("ln-next");
  ok(!read("safety").hidden&&read("art").innerHTML.includes(apiNames.get("sidewall")[l]),"sidewall remains distinct "+lang);
 }
 const chassisCases=[
  ["bulge","yB","Tire bubble","Tyre bulge","Bulge on driver rear tire","Replace LF tire due to a sidewall bulge","Passenger front tyre has a bubble","Sidewall blister","RR tire bulge","Tire bubble 205/60R16 92H","MOUNT & BALANCE 1 TIRE - BULGE ON DRIVER REAR TIRE","胎側鼓包","轮胎起包","타이어 옆면 혹"],
  ["sidewall","yS","Sidewall damage","Side wall crack","Sidewall cut","Cut on right rear tire sidewall","LF tire sidewall torn","Tire sidewall damage 205/60R16 92H","Replace tire due to sidewall damage","Tire sidewall puncture","胎側損傷","胎侧割伤","타이어 옆면 손상"],
  ["psf","yP","PSF","power steering fluid","Power steering flush","P/S fluid flush","P/S flush","PSF exchange","replace power steering fluid","perform power steering fluid service","更換軚油","转向助力油","파워 스티어링 오일 교환"],
  ["acr","I","A/C recharge","AC recharge","Refrigerant recharge","Recharge A/C","Evacuate and recharge the A/C system","A/C evac & recharge","AC re-gas","air conditioning recharge","perform a/c recharge","evac & recharge","加雪種","空调加氟","에어컨 가스 충전"],
  ["lc","zL","Replace left rear lower control arm assembly","Replace both front lower control arms","R&R RR LCA","Replace LF lower control arm due to a torn bushing","Rear lower control arm","LF and RF LCAs","lower wishbone"],
  ["uc","zU","Front upper control arms","UCA","LR upper arm replacement","R&R right rear upper control arm","Replace both upper arms for torn bushings"],
  ["bj","zJ","Replace RF lower ball joint","upper ball joints","LBJ","balljoint"],
  ["sl","zN","sway bar end links","rear stabilizer links","front swaybar links","end links"],
  ["te","zY","outer tie rod ends","Replace left inner tie rod","RH outer tie rod end"],
  ["ax","zX","CV axles","Replace RF CV axle assembly","halfshaft","R&R left front CV shaft"],
  ["bo","zF","axle boots","R&R RF outer CV boot","Replace left rear inner CV axle boot","CV axle outer boot","CV joint boot"],
  ["cj","zQ","outer CV joint","Replace LF inner CV joint","CV joints"],
  ["rad","zP","rad","radiator","radiator assembly","Replace leaking radiator","R&R engine radiator","Replace the radiator due to leak"],
  ["wh","zG","wheel hub bearing","LR wheel bearing","front wheel bearings","Replace right rear wheel hub assembly"]
 ];
 for(const [id,code,...names] of chassisCases){
  const item=api.catalog.find(c=>c.key===id);
  ok(item.sources.length>0&&item.sources.every(ref=>ref[1].startsWith("https://")),"technical references "+id);
  for(const q of [...names,...item.names]){
   const results=findService(q);
   ok(results.length===1&&results[0].children[0].value===id,"advisor finds "+q);
   g("paste").value=q;click("import");
   ok(g("matching").hidden&&g("preview").href.endsWith("#2EXXXX"+code+"1"),"corner independent "+q);
  }
  g("paste").value=names.join(", ");click("import");
  ok(g("total").textContent==="1"&&g("matching").hidden,"one guide across all positions "+id);
 }
 g("paste").value="VEHICLE: 2022 CX-5\nAdditional Service Recommendations\nMEMO: REPLACE LF LOWER CONTROL ARM\nREPLACE RR LOWER CONTROL ARM\nREPLACE RIGHT OUTER CV BOOT\nDECLINED CV AXLE REPLACEMENT\nInspection Form";
 click("import");
 ok(!g("matching").hidden&&g("preview").href.endsWith("#2E22M5zLzF2"),"combine positions and exclude declined parts");
 g("paste").value="Control arms, axle seal, rear axle assembly, boot, bushings, inspect ball joints, tie rod boot, torn CV boot, CV axle or boot, wheel bearing noise, oil change";click("import");
 ok(!g("matching").hidden&&g("preview").href.endsWith("#2EXXXXzO1"),"ambiguous parts and findings require review");
 // A bushing can guide a search without authorizing a larger repair on import.
 for(const [q,ids] of [["bushing","lc,uc"],["suspension bushings","lc,uc"],["torn LCA bushing","lc"],["front lower control arm rear bushing","lc"],["upper control arm bushings","uc"],["sway bar bushings",""],["襯套","lc,uc"],["衬套","lc,uc"],["부싱","lc,uc"]]){
  ok(findService(q).map(l=>l.children[0].value).join()===ids,"search bushing in arm guides "+q);
  g("paste").value=q;click("import");
  ok(g("total").textContent==="0"&&!g("matching").hidden&&g("copy").disabled,"bushing note alone needs review "+q);
 }
 for(const note of ["Replace LF LCA bushing","Replace upper control arm bushing","Torn bushing","Suspension bushing replacement","Replace sway bar bushings","Replace lower control arm bushing due to a torn bushing","更換懸掛襯套","更换悬架衬套","서스펜션 부싱 교환"]){
  g("paste").value=note+", HOF";click("import");
  ok(!g("matching").hidden&&g("preview").href.endsWith("#2EXXXXO1"),"do not infer an arm "+note);
 }
 g("paste").value="LF LCA, RR UCA, CV axle, axle boot, CV joint, HOF, front shocks";click("import");
 ok(g("matching").hidden&&g("preview").href.endsWith("#2EXXXXOzHzLzUzXzFzQ7"),"distinct repairs coexist with older codes");
 for(const lang of "ETSK"){
  const legacy=run("index.html","#services-bu"+["","-tc","-sc","-ko"]["ETSK".indexOf(lang)]);
  ok(legacy.get("ln-directory").hidden&&legacy.get("ln-pager").hidden&&legacy.get("ln-count").textContent==="1 / 1","retired page is informational "+lang);
  const selectedRepairs=run("index.html","#2"+lang+"XXXXzLzUzDzXzFzQ6");
  ok(serviceButtons(selectedRepairs.get("ln-list")).map(b=>b.value).join()==="bo,ax,cj,lc,bu,uc","shared repair guides "+lang);
 }
 g("paste").value="PSF, A/C recharge";click("import");
 ok(g("matching").hidden&&g("preview").href.endsWith("#2EXXXXIyP2"),"PSF customer link alongside existing service");
 for(const [l,lang] of [..."ETSK"].entries()){
  const item=api.catalog.find(c=>c.key==="psf");
  const library=run("index.html","#services-psf"+["","-tc","-sc","-ko"][l]);
  const client=run("index.html","#2"+lang+"XXXXIyP2");
  client.click("ln-next");
  for(const page of [client,library]){
   ok(page.get("ln-art").innerHTML.includes(item.names[l])&&page.get("ln-what").textContent.includes("EPS"),"steering guide and electric exclusion "+lang);
   ok(page.get("ln-why").textContent===item.why[l]&&page.get("ln-benefit").textContent===item.benefit[l],"inspection and exchange explained "+lang);
  }
 }
 const allJobs={lang:0,year:"",model:"",items:new Map(api.catalog.filter(c=>!["bt","fb","rb","fm","rm","mt"].includes(c.key)).map(c=>[c.key,"i"]))};
 ok(api.decodeGuide(api.encodeGuide(allJobs))?.items.size===48,"full guide including extra brake service");
 let n=0;for(const lang of [0,1,2,3])for(const model of ["",...Object.keys(api.models)])for(const c of api.catalog)for(const reason of ["","i","t","k"]){
   const input={year:model?"2025":"",model,lang,items:new Map([[c.key,reason]])};
   const hash=api.encodeGuide(input);
   const output=api.decodeGuide(hash);
   ok(output&&output.lang===lang&&output.model===model&&output.year===input.year&&output.items.get(c.key)===reason,"roundtrip "+hash);
   ok(!api.decodeGuide(hash.slice(0,-1)),"reject truncated");n++;
   if(!model&&!reason){
     const test=run("index.html",hash),art=test.get("ln-art").innerHTML;
     const text=id=>test.get("ln-"+id).textContent;
     ok(!test.get("ln-signs").open&&!text("symptoms-title").includes("What you might notice"),"symptoms are secondary "+c.key);
     if(["al","bf","oc","of","co","ti","wb","rad","psf","bulge","sidewall"].includes(c.key))ok(/stop safely|pull over|停車|停车|정차|멈추|세우/i.test(text("wait")),"visible safety "+c.key+" "+lang);
     ok(text("symptoms").length>=(lang?20:60)&&!text("symptoms").includes("undefined"),"symptoms "+c.key+" "+lang);
     ok(test.get("ln-shift").hidden===!["at","mt"].includes(c.key),"shift advice only on transmissions");
     if(c.key==="at"||c.key==="mt")ok(text("shift-text").includes(["flush","沖洗","冲洗","세척"][lang])&&text("shift-text").includes(c.key==="at"?["filter","濾芯","滤芯","필터"][lang]:["synchronizer","同步環","同步环","동기화 링"][lang]),"what a fluid service can fix");
     ok(test.get("ln-damper").hidden===(c.key!=="bt"),"hydraulic damper only for tensioner");
     if(c.brief){
      ok(c.names[lang].includes(c.cut[lang])&&c.tags.every(tag=>art.includes(tag[lang]))&&!/NaN|undefined/.test(art),"localized schematic "+c.key+" "+lang);
      ok(test.get("ln-timing").children.some(box=>box.children.some(el=>el.name==="summary")),"source list "+c.key);
     }
     if(["lc","uc"].includes(c.key)){
      ok(c.tags[1][lang]===["Torn bushing","撕裂的襯套","撕裂的衬套","찢어진 부싱"][lang]&&art.includes(c.tags[1][lang]),"torn bushing callout "+c.key);
      ok(text("why").includes(["surface crack","表面","表面","잔금"][lang])&&text("benefit").includes(["pressing","壓","压","압입"][lang]),"bushing condition and assembly labour "+c.key+" "+lang);
     }
     if(c.key==="sh"){
      ok(c.names[lang]===["Shock absorber replacement","更換避震器","更换减振器","쇼크 업소버 교환"][lang],"general shock title "+lang);
      ok(text("caption")===["Front or rear","前輪或後輪","前轮或后轮","앞쪽 또는 뒤쪽"][lang],"shock diagram applies to either axle "+lang);
      ok([24,84].every(x=>art.includes("translate("+x+" 4) rotate(90)")),"shock diagram shows both possible locations "+lang);
     }
     if(c.key==="bt")ok(text("damper-text").includes(["seal","油封","油封","밀봉"][lang]),"explain tensioner oil seal");
     if(["fm","fr","rm","rr","bs"].includes(c.key))ok(/vibrat|震動|振动|진동|떨/.test(text("symptoms")),"brake vibration "+c.key);
     ok(text("why-title").endsWith(lang===1||lang===2?"？":"?")&&text("why-title").length>5,"customer question "+c.key);
     for(const id of ["why","benefit","wait"])ok(text(id).length>=(lang?24:105)&&!text(id).includes("undefined"),"detail "+c.key+" "+lang+" "+id);
     if(["fr","rr"].includes(c.key)){
      ok(text("why").includes(["surface rust","浮鏽","浮锈","생긴 녹"][lang])&&text("why").includes(["minimum thickness after machining","車削後最低厚度","车削后最低厚度","연마 후 최소 두께"][lang]),"machining and rust limits "+c.key);
      ok(text("benefit").includes(["discard limit","報廢極限","报废极限","사용 한계 두께"][lang]),"discard limit "+c.key);
     }
     ok(art.includes(c.names[lang]),"single art");
     if(c.key==="me"){
      ok(art.includes("PFI")&&art.includes("GDI")&&(art.match(/<svg /g)||[]).length===2,"compare both injectors");
      ok(art.includes("ln-mist")&&art.includes(["Carbon","積碳","积碳","탄소 퇴적물"][lang])&&!/undefined|NaN/.test(art),"show fuel path and deposits");
     }
     if(c.key==="ma"&&!lang)ok(text("what").includes("too little fuel")&&text("wait").includes("fill-up"),"MAF correction and cost");
     const actors=[...art.matchAll(/class="(ln-[a-z]+)"/g)].map(m=>m[1]).filter(k=>k!=="ln-mechanism"&&k!=="ln-bob");
     ok(actors.length&&actors.every(k=>files["guide.css"].includes("."+k+"{")||files["guide.css"].includes("."+k+",")),"animated parts for "+c.key);
   }
 }
 for(const i of ["","#2E25M9ZZ1","#2E25M9FF2","#2E25M9FRK4","#2E25M9DT2","#1-en-fd","#2E25M9F~Alan","#2E25M9F1?name=X"])ok(!api.decodeGuide(i),"bad "+i);
 for(const page of ["index.html","advisor.html"]){
  const social=["https://www.instagram.com/drive.bydriveforma/","https://www.facebook.com/1527896543720871/"];
  const anchors=[...files[page].split('class="df-links">').pop().split('</nav>')[0].matchAll(/<a href="([^"]+)"([^>]+)>/g)];
  ok(anchors.length===2 && anchors.every(([tag,url,attrs],i)=>url===social[i] && attrs.includes('rel="noopener noreferrer"') && attrs.includes('target="_blank"')),"DriveForma social links and order");
  ok(!files[page].includes('>driveforma.ai<')&&/<a [^>]*href="https:\/\/driveforma\.ai\/"[^>]*><img src="\/brand-assets\/driveforma-wordmark-dark\.svg"/.test(files[page]),"DriveForma wordmark is the home link");
  ok(files[page].includes('href="/privacy.html#lane"'),"Lane privacy link");
  for(const m of files[page].matchAll(/(?:src|href)="([^"]+)"/g))ok(["https://driveforma.ai/","/lane","/privacy.html#lane","https://driveforma.ai/lane","#services","#lights","#maintenance","/lane#maintenance","/terms.html","/brand-assets/drive-product-dark.svg","/brand-assets/driveforma-wordmark-dark.svg"].includes(m[1])||page==="advisor.html"&&m[1]==="/lane/advisor-vehicles.js"||social.includes(m[1])||m[1].startsWith("/lane/")&&!!files[m[1].slice(6).replace(/^__WORKSPACE__\//,"")],m[1]);
 }
 const vinOrigin="https://vpic.nhtsa.dot.gov/api/vehicles/decodevinvalues/";
 {
  // Synthetic VINs. Typing alone must not send a request.
  const {get:f,window:w,nav,sel,click}=run("advisor.html");
  const mazda="JM3KFBCD4S0000000",subaru="4S3GKAB69J3000000";
  const cx={ErrorCode:"6",Make:"MAZDA",ModelYear:"2025",Model:"CX-5"};
  const imp={ErrorCode:"6,14",Make:"SUBARU",ModelYear:"2018",Model:"Impreza"};
  const reply=data=>({ok:true,json:async()=>({Results:[data]})});
  const type=(id,value)=>{f(id).value=value;f(id).oninput()};
  const blur=vin=>{type("vin",vin);return f("vin").onblur()};
  const hits=[];
  w.fetch=async(url,opts)=>{hits.push([url,opts]);return reply(cx)};
  for(const invalid of ["","123","IIIIIIIIIIIIIIIII","4S3GKAB60J3000000"])await blur(invalid);
  ok(!hits.length&&f("vin-status").textContent,"advisor rejects bad VIN before lookup");
  click("reset");type("name","Sam");sel("langs","tc");
  const cabin=f("choices").children.flatMap(g=>g.children[1].children).map(l=>l.children[0]).find(b=>b.value==="cf");
  cabin.checked=true;cabin.onchange();
  type("vin"," jm3kfbcd4 s0000000 ");
  ok(!hits.length,"advisor waits for blur");
  await f("vin").onblur();
  const [url,opts]=hits[0];
  ok(hits.length===1&&url===vinOrigin+"JM3KFBCD*S0?format=json&modelyear=2025"&&opts.credentials==="omit"&&opts.referrerPolicy==="no-referrer"&&opts.cache==="no-store"&&opts.redirect==="error"&&!opts.body,"advisor sends only a masked pattern");
  ok(f("year").value==="2025"&&/^mazda$/i.test(f("make").value)&&f("model").value==="M5","advisor Mazda fields");
  ok(f("name").value==="Sam"&&f("langs").value==="tc"&&f("preview").href===guideURL+"#2T25M5K1","advisor preserves language, service, name and legacy link");
  await click("link");ok(nav.text===f("preview").href,"advisor Mazda clipboard");
  sel("langs","en");w.fetch=async()=>reply(imp);await blur(subaru);
  ok(f("year").value==="2018"&&/^subaru$/i.test(f("make").value)&&f("model-other").value==="Impreza"&&!f("model").value,"advisor replaces Mazda selection");
  await click("copy");
  ok(/2018 Subaru Impreza/i.test(nav.text)&&nav.text.endsWith(guideURL+"#3E1840500C72312AK1")&&!/JM3KFBCD|4S3GKAB6|000000/.test(nav.text),"non-Mazda message and directory service link");
  await click("link");ok(nav.text===guideURL+"#3E1840500C72312AK1"&&f("preview").href===nav.text,"no VIN or free text in link");
  const publicGuide=run("index.html",nav.text.slice(guideURL.length));
  ok(publicGuide.get("ln-person").textContent==="Your 2018 Subaru Impreza","directory vehicle on customer view");
  languageChoice(publicGuide.get("ln-langs"),3);
  ok(publicGuide.window.normalized==="#3K1840500C72312AK1","keep car on language change");
  for(const code of "ETSK"){
   const battery="#3"+code+"0059B3FD1B27D9V1c06000400";
   ok(api.encodeGuide(api.decodeGuide(battery))===battery,"year 2000 vehicle and battery round trip");
   ok(run("index.html",battery).get("ln-person").textContent.includes("2000 Honda Civic"),"localized vehicle label");
  }
  for(const bad of ["#3E0040500C72312A","#3E00NAME40500CCCZZ1","#3E1840500C72312AK2","#3E1840500C72312AK1?bad"])ok(!api.decodeGuide(bad),"invalid directory link");
  const outdated=run("index.html","#3E0040500C72312AK1");
  ok(outdated.get("ln-person").hidden&&!outdated.get("ln-client").hidden,"missing year never mislabels a vehicle");
  type("model-other","Legacy");
  ok(f("preview").href===guideURL+"#2EXXXXK1","unlisted free-form model stays in text only");
  type("model-other","Impreza+");
  ok(f("preview").href===guideURL+"#2EXXXXK1","different model suffix never mislabelled");
  type("model-other","Impreza AWD / Sport");
  ok(!f("copy").disabled,"safe model punctuation accepted");
  for(const [sample,year,brand,model] of [
   ["JM1NB3539Y0000000","2000","MAZDA","MX-5 Miata"],
   ["1G2NF52E01C000000","2001","Pontiac","Grand Am"],
   ["1G3NL52EX4C000000","2004","Oldsmobile","Alero"],
   ["1FTWW33P84E000000","2004","Ford","F-350"]
  ]){
   w.fetch=async url=>{ok(url.endsWith("modelyear="+year),"early VIN lookup year");return reply({...cx,Make:brand,Model:model,ModelYear:year})};
   await blur(sample);
   ok(f("year").value===year&&f("make").value.toLowerCase()===brand.toLowerCase(),"2000-04 VIN make and year");
   ok(brand==="MAZDA"?f("model").value==="T5":f("model-other").value===model,"early VIN model");
  }
  sel("year","2000");type("make","Honda");type("model-other","Civic");
  ok(f("preview").href===guideURL+"#3E0059B3FD1B27D9K1","2000 manual selection");
  sel("year","2020");type("make","Ferrari");type("model-other","F8 Tributo");
  ok(f("preview").href===guideURL+"#3E205E96C8B62A6CK1","Ferrari manual selection");
  w.fetch=async()=>reply(imp);await blur(subaru);
  type("model-other","Legacy");ok(/Subaru Legacy/i.test(f("text").value),"manual model correction");
  click("reset");w.fetch=async()=>reply({...imp,Model:"N/A"});await blur(subaru);
  ok(f("year").value==="2018"&&/^subaru$/i.test(f("make").value)&&!f("model-other").value&&f("vin-status").textContent,"partial decode leaves missing model editable");
  w.fetch=async()=>reply({...imp,Make:""});await blur(subaru);
  type("make","Subaru");f("make").onchange();
  ok(f("model-other").value==="Impreza","retain partial model when entering the missing make");
  type("model-other",mazda);
  ok(f("copy").disabled&&!f("text").value,"reject VIN pasted into model");
  w.fetch=async()=>reply({...cx,Model:"3"});await blur(mazda);
  ok(f("model").value==="A3"&&!f("vin").value,"Mazda 3 name and transient input");
  w.fetch=async()=>reply({...cx,Model:"MX-5 Miata"});await blur(mazda);
  ok(f("model").value==="T5","Canadian MX-5 name");
  for(const result of [{...cx,ModelYear:"2024"},{...cx,ErrorCode:"6,11,14"},{...cx,SuggestedVIN:"JM3KFBCD*S0"}]){
   click("reset");w.fetch=async()=>reply(result);await blur(mazda);
   ok(!f("model").value&&!f("model-other").value&&f("vin-status").textContent,"reject conflicting advisor decode");
  }
  click("reset");w.fetch=async()=>{throw Error("offline")};await blur(subaru);
  ok(!f("model").value&&!f("model-other").value&&f("vin-status").textContent,"network failure allows manual entry");
  const delay=()=>{
   let release;
   w.fetch=()=>new Promise(resolve=>{release=resolve});
   const pending=blur(mazda);
   ok(f("copy").disabled&&f("link").disabled&&!f("text").value,"pending VIN blocks stale copy");
   return async()=>{release(reply(cx));await pending};
  };
  click("reset");let finish=delay();
  w.fetch=async()=>reply(imp);await blur(subaru);await finish();
  ok(f("year").value==="2018"&&f("model-other").value==="Impreza","second VIN wins");
  finish=delay();
  ok(f("year").value==="2025"&&!f("make").value&&!f("model-other").value,"stale fields cleared for fresh VIN");
  type("make","Honda");type("model-other","Civic");await finish();
  ok(f("make").value==="Honda"&&f("model-other").value==="Civic","manual vehicle edit wins");
  for(const action of ["reset","new","pagehide"]){
   finish=delay();if(action==="pagehide")w.pagehide();else click(action);await finish();
   ok(!f("year").value&&!f("model").value&&!f("model-other").value&&!f("vin").value,"no stale VIN after "+action);
  }
 }

 const vinCall='window.fetch("'+vinOrigin+'"+pattern+"?format=json&modelyear="+yearCode,';
 ok(files["vin.js"].includes(vinCall)&&["index.html","advisor.html"].every(page=>files[page].includes("connect-src "+vinOrigin+";")&&files[page].includes('src="/lane/vin.js"')),"Only allow the NHTSA pattern endpoint");
 for(const [name,file] of Object.entries(files)){
 const f=name==="vin.js"?file.replace(vinCall,""):file;
 ok(!/fetch\s*\(|localStorage|sessionStorage|\.cookie|indexedDB|XMLHttpRequest|WebSocket|setWidgetState|openai\.|SMZWS|Signature Mazda|Walter Lam|\.com\/service#|onrender\.com/.test(f),"unexpected content in "+name);
 }
 // Canadian maintenance catalogue, calculations and language routing.
 const guidance=files["planner.js"]+files["catalogue.js"];
 ok(!/\/tsbs\/|\bbulletin\b|service alert|技術通告|技术通告|01-020\/15/i.test(guidance),"customer guidance excludes bulletin links and case notes");
 ok(guidance.includes("2016-01-2252")&&guidance.includes("1468087414561273")&&guidance.includes("Routine engine flushes aren’t recommended."),"independent studies and flush caution");
 const planner=run("index.html","#maintenance");
 const mw=planner.window,mp=mw.LanePlanner,db=mw.LaneMazda;
 const month0=2020*12;
 const intro=[26000,12,0,0];
 const oneTime=mp.calc(intro,6000,month0,month0+12);
 ok(oneTime.review&&!oneTime.soon&&oneTime.dueKm===null&&oneTime.dueDate===null,"first service reached by time");
 const fastFirst=mp.calc(intro,26500,month0,month0+1);
 ok(fastFirst.review&&!fastFirst.soon&&fastFirst.dueDate===null,"first service reached by distance");
 const atTable=(km,mo)=>mp.calc([26000,12,0,0],km,month0,month0+mo,null,[[26000,12],[51000,24],[77000,36]]);
 ok(atTable(26000,6).dueKm===51000&&atTable(26000,6).lastKm===26000,"fixed factory distances");
 ok(atTable(50,24).dueKm===77000&&atTable(50,24).dueDate===month0+36,"calendar can reach an earlier table entry");
 ok(atTable(77000,10).tableEnd&&atTable(77000,10).dueKm===null&&atTable(77000,10).dueDate===null,"no extrapolation beyond the final mark");
 const firstDone=mp.calc(intro,51000,month0,month0+24,{km:12500,month:month0+10});
 ok(firstDone.done&&!firstDone.due&&!firstDone.review&&!firstDone.soon&&firstDone.dueKm===null&&firstDone.dueDate===null,"no second first visit");
 ok(mp.calc(intro,1000,month0,month0+7).soon,"first service approaching");
 ok(mp&&db&&db.rows.length>500&&db.profiles.length>80,"planner data");
 const findRow=(yr,name,predicate=()=>true)=>db.rows.find(v=>v.year===yr&&v.model===name&&v.verified&&predicate(v));
 const spec=(...args)=>db.profiles[findRow(...args).profile];
 for(const [y,m] of [[2005,"Tribute"],[2006,"MPV"],[2005,"Mazda3"],[2013,"Mazda3"],[2015,"Mazda5"],[2013,"Mazda6"],[2015,"CX-9"],[2012,"CX-7"],[2015,"MX-5"],[2013,"Mazdaspeed3"],[2007,"Mazdaspeed6"]]){
  ok(spec(y,m).powerLevel?.join()==="8000,4","Canadian steering fluid check "+y+" "+m);
 }
 for(const y of [2005,2006,2007,2008,2009,2010])ok(spec(y,"B-Series").powerLevel?.join()==="0,6","semiannual steering fluid level "+y);
 for(const [y,m] of [[2008,"Tribute"],[2009,"Tribute"],[2010,"Tribute"],[2011,"Tribute"],[2013,"CX-5"],[2014,"Mazda3"],[2016,"MX-5"],[2016,"CX-9"]]){
  ok(!spec(y,m).powerLevel,"electric steering has no fluid "+y+" "+m);
 }
 const fractional=mp.calc([7500,7.5],12000,month0,month0+9);
 ok(fractional.lastMonth===month0+7.5&&fractional.dueDate===month0+15&&fractional.dueKm===15000,"preserve 7.5-month service cycles");
 const early=mp.calc([3750,3.75],100,month0,month0+3,{km:50,month:month0});
 ok(early.dueDate===month0+3.75&&!early.due&&early.soon,"fractional severe service limit");
 const late=mp.calc([192000,120,96000,60],116000,month0,month0+120);
 ok(late.review&&!late.due&&late.lastMonth===month0+120&&late.dueKm===192000,"time before mileage");
 const recent=mp.calc([192000,120,96000,60],116000,month0,month0+130,{km:115000,month:month0+129});
 ok(!recent.review&&!recent.soon&&recent.dueKm===211000&&recent.dueDate===month0+189,"documented coolant reset");
 ok(mp.calc([8000,6],7500,null,month0+6,{km:500,month:month0}).due,"time equality");
 ok(mp.calc([8000,6],8500,null,month0+1,{km:500,month:month0}).due,"distance equality");
 ok(mp.calc([120000,0],116000,null,month0).soon,"plugs approaching");
 ok(mp.calc([96000,48,0,24],116000,null,month0,{km:88000,month:month0-24}).dueKm===null,"coolant time only");
 ok(!findRow(2006,"Mazdaspeed3")&&!!findRow(2007,"Mazdaspeed3"),"no spurious turbo");
 ok(spec(2025,"CX-5",v=>v.engine.includes("Turbo")).plug[0]===64000&&spec(2025,"CX-5",v=>!v.engine.includes("Turbo")).plug[0]===120000,"turbo split");
 ok(spec(2026,"CX-5").plug[0]===112000&&spec(2026,"CX-5").brakeFluidSevere[1]===12,"2026 changes");
 ok(spec(2025,"CX-50",v=>v.gear==="eCVT").rearDiffLoad[0]===64000,"hybrid towing");
 ok(spec(2025,"CX-70",v=>v.engine.includes("PHEV")).coolEV[1]===180,"PHEV circuit");
 ok(!spec(2024,"MX-30").oil&&!spec(2024,"MX-30").plug&&spec(2024,"MX-30").brakeFluid[0]===32000,"EV only");
 ok(spec(2021,"CX-30").brakeFluidElectric[1]===24,"booster variant");
 ok(!/bgprod|frigi[- ]|bgproducts|dealereprocess|autotrader|centuryu/i.test(files["mazda.js"]+files["planner.js"]),"source policy");
 const commonTurbo=spec(2025,"CX-5",r=>r.engine.includes("Turbo")).plug;
 ok(commonTurbo[0]===64000&&spec(2025,"CX-90",r=>r.engine.includes("Turbo")).plug===commonTurbo,"shared 2.5 and 3.3 turbo interval");
 ok(spec(2013,"Mazdaspeed3").plug[0]===120000&&spec(2013,"Mazdaspeed3").plugSevere[0]===96000,"DISI schedule preserved");
 ok(spec(2025,"CX-90",r=>r.engine.includes("Turbo")).rotate[0]===12000&&spec(2023,"CX-9").rotate[0]===8000,"vehicle-specific tire rotation");
 const seen=new Set();
 for(const v of db.rows){
  const id=[v.year,v.model,v.engine,v.gear,v.drive,v.trim].join(":");
  ok(!seen.has(id),"duplicate vehicle "+id);seen.add(id);
  ok(v.sources.length&&v.sources.every(a=>a.startsWith("https://")),"source "+id);
  if(!v.verified){ok(v.profile<0,"no fallback "+id);continue}
  const profile=db.profiles[v.profile];
  ok(profile&&profile.brakes,"profile "+id);
  if(v.year===2012&&v.model==="Mazda3")ok(profile.powerLevel?.join()==="8000,4","including SKYACTIV "+id);
  if(v.model==="Tribute"&&v.year>=2008||v.model==="CX-5")ok(!profile.powerLevel,"no fluid reminder "+id);
  if(/^(?:2\.5|3\.3)L .*Turbo/.test(v.engine))ok(profile.plug===commonTurbo,"shared plug rule "+id);
  if(v.plugReview)ok(profile.plug===commonTurbo&&v.plugReview===48&&v.sources.some(s=>/maintenance.*pdf/.test(s)),"service menu "+id);
  if(profile.beltCheck){
   const b=profile.beltCheck;
   if(b[1])ok(mp.calc(b,100,month0,month0+b[1]).review,"inspect by age "+id);
   if(b[0])ok(mp.calc(b,b[0],month0,month0+1).review,"inspect by distance "+id);
  }
  for(const [key,value] of Object.entries(profile)){
   ok([2,4].includes(value.length)&&value.every((n,i)=>Number.isFinite(n)&&n>=0&&Number.isInteger(i%2?n*4:n))&&value.some(Boolean),"interval "+key+" "+id);
  }
 }
 const walk=n=>n&&typeof n==="object"?[n,...n.children.flatMap(walk)]:[];
 const tree=()=>walk(planner.get("ln-planner")),query=f=>tree().find(f);
 ok(!files["planner.js"].includes("116,000")&&query(n=>n.placeholder==="Enter km"),"neutral odometer hint");
 ok(!query(n=>n.href==="#services-bu"),"no standalone bushing job in planner");
 for(const id of ["sh","vs","be","wa","lc","uc","bj","te","sl","ax","bo","cj","wh","rad","acr","bulge","sidewall"])ok(query(n=>n.href==="#services-"+id),"condition-based item "+id);
 const control=name=>query(n=>n.name===name);
 const choose=(key,val)=>{const n=control(key);ok(n&&!n.disabled&&n.children.some(o=>o.value===val),"select "+key+" "+val);n.value=val;n.onchange()};
 const roadOptions=()=>control("roadYear").children.slice(1).map(x=>x.value);
 ok(control("roadYear").disabled&&control("roadMonth").disabled,"select model year first");
 choose("year","2023");ok(roadOptions().join()==="2022,2023,2024","three years around 2023");
 choose("make","Mazda");choose("model","CX-9");choose("trim","GT");choose("roadYear","2023");choose("roadMonth","06");
 const odo=query(n=>n.placeholder==="Enter km");
 rejectInvalid(odo,7);odo.value="78789";odo.oninput();rejectInvalid(odo,7);
 odo.value="１２３";odo.oninput();ok(odo.value==="123","full-width keyboard");
 odo.value="1,200";odo.oninput();ok(odo.value==="1200","digits only after grouped input");
 const schedule=()=>query(n=>n.textContent==="See my schedule").onclick();
 schedule();
 const crossText=id=>walk(query(n=>n.id==="mx-"+id)).map(n=>n.textContent).join(" ");
 ok(/Canada · Every 8,000 km or 6 months.*United States \(Schedule 1\).*7,500 mi or 12 months/.test(crossText("oil")),"Canada first with US flexible limit");
 ok(!crossText("plug").includes("United States")&&!crossText("cool").includes("United States"),"suppress rounded unit equivalents and repeating limits");
 const ca9=db.rows.find(r=>r.model==="CX-9"&&r.year===2023);
 for(const alt of [["CX-9","2.5 L · 4 cyl","Automatic (S6)","AWD",""],["CX-9","2.5 L · 4 cyl · Turbo","Manual 6-spd","AWD",""],["CX-9","2.5 L · 4 cyl · Turbo","Automatic (S6)","FWD",""],["CX-9","2.5 L · 4 cyl · Turbo","Automatic (S6)","AWD","PHEV"]]){
  ok(!Object.keys(mw.LaneMarket.comparisons(ca9,{US:{2023:{Mazda:[alt]}}})).length,"no unsupported peer "+alt);
 }
 const bundle=query(n=>n.className==="mx-included");
 ok(bundle&&walk(bundle).some(n=>n.textContent==="What’s included")&&walk(bundle).some(n=>n.textContent.includes("Lubricate hinges")),"grouped inspections");
 ok(!query(n=>["mx-hinges","mx-locks","mx-washer","mx-lights","mx-fluidCheck"].includes(n.id)),"no routine inspection cards");
 ok(query(n=>n.id==="mx-rotate")&&query(n=>n.textContent.includes("four-year visit")),"menu review and scheduled rotation");
 const beltLine=()=>walk(query(n=>n.id==="mx-beltCheck")).map(x=>x.textContent).join(" ");
 ok(beltLine().includes("ages even when")&&beltLine().includes("36 months or 48,000 km"),"age before distance on belt inspection");
 ok(mp.calc(spec(2023,"CX-9").beltCheck,1200,month0,month0+36).review,"low mileage inspection by time");
 ok(mp.calc(spec(2023,"CX-9").beltCheck,48000,month0,month0+12).review,"early OEM mileage inspection");
 ok(tree().some(x=>x.textContent.includes("50,000–60,000 km"))&&!spec(2023,"CX-9").rearDiff,"advisor guidance separate from schedule");
 direct.click("ln-next");
 ok(walk(direct.get("ln-timing")).some(n=>n.textContent.includes("Vancouver")),"customer diff guidance");
 for(const key of ["db","bt"]){
  const guide=run("index.html","#services-"+key);
  ok(guide.get("ln-why").textContent.includes("even when your car sits"),"all drive belt topics mention aging");
 }
 const savedBelt=walk(query(n=>n.id==="mx-beltCheck"));
 const beltInputs=savedBelt.filter(n=>n.name==="input");
 beltInputs[0].value="1000";beltInputs[1].value="2025-04";
 savedBelt.find(n=>n.textContent==="Apply").onclick();
 ok(query(n=>n.textContent==="Edit last inspection")&&beltLine().includes("2028-04"),"belt history may follow model year window");
 const current=new Date(),currentYear=current.getFullYear();
 if(control("year").children.some(o=>+o.value===currentYear)){
  choose("year",String(currentYear));ok(!control("roadYear").value&&control("roadMonth").disabled,"discard stale month");
  ok(roadOptions().every(v=>+v<=currentYear),"no future year");
  choose("roadYear",String(currentYear));ok(control("roadMonth").children.length===current.getMonth()+2,"no future months");
 }
 query(n=>n.textContent==="Reset").onclick();
 choose("year","2025");choose("make","Mazda");choose("model","CX-5");choose("engine","2.5L I4 Turbo");
 const setOdo=(v,u="km")=>{const n=query(n=>n.placeholder==="Enter "+u);n.value=v;n.oninput()};
 setOdo("61500");choose("roadYear","2025");choose("roadMonth","03");schedule();
 ok(tree().some(n=>n.textContent==="2025 CX-5"),"CX-5 renders");
 const record=query(n=>n.id==="mx-plug");
 ok(record&&walk(record).some(n=>n.textContent.includes("64,000")),"real service timeline");
 const recInput=walk(record).filter(n=>n.name==="input");
 rejectInvalid(recInput[0],7);
 recInput[0].value="61501";recInput[1].value="2025-04";
 walk(record).find(n=>n.textContent==="Apply").onclick();
 ok(walk(record).some(n=>n.attrs.role==="alert"&&n.textContent),"reject prior mileage over current mileage");
 recInput[0].value="60,000";recInput[0].oninput();recInput[1].value="2025-04";
 walk(record).find(n=>n.textContent==="Apply").onclick();
 ok(tree().some(n=>n.textContent.includes("124,000")),"record adjusts timeline");
 languageChoice(planner.get("ln-langs"),1);
 ok(tree().some(n=>n.textContent==="更換火花塞")&&query(n=>n.textContent==="保養包括哪些項目"),"TC plan");
 mw.location.hash="#services-sp-sc";mw.hashchange();
 ok(planner.get("ln-timing").children.some(n=>n.textContent.includes("64,000")),"linked plug interval");
 mw.location.hash="#maintenance-sc";mw.hashchange();
 ok(tree().some(n=>n.textContent==="更换火花塞")&&query(n=>n.textContent==="保养包含哪些项目"),"SC plan");
 ok(tree().every(n=>!String(n.textContent).includes("undefined")),"defined labels");
 languageChoice(planner.get("ln-langs"),0);
 const hasText=s=>walk(query(n=>n.id==="mx-results")).some(n=>n.textContent.includes(s));
 for(const c of api.catalog)for(const langSuffix of ["","-tc","-sc"]){
  const detail=run("index.html","#services-"+c.key+langSuffix);
  ok(!walk(detail.get("ln-timing")).some(n=>n.href?.startsWith("#maintenance")),"no standalone interval link "+c.key+langSuffix);
 }
 {
 // Synthetic numbers with valid check digits. No external calls in CI.
 const look=async vin=>{
  const n=control("vin");n.value=vin;n.oninput();
  await query(b=>b.textContent==="Look up VIN").onclick();
 };
 const reply=value=>({ok:true,json:async()=>({Results:[value]})});
 const sample={ErrorCode:"6",Make:"SUBARU",ModelYear:"2018",Model:"Impreza",BodyClass:"Sedan",DisplacementL:"2.0",DriveType:"AWD",TransmissionStyle:"Manual/Standard"};
 let hits=[];
 mw.fetch=async(url,opts)=>{hits.push([url,opts]);return reply(sample)};
 await look("IIIIIIIIIIIIIIIII");await look("4S3GKAB60J3000000");await look("123");
 ok(!hits.length&&query(n=>n.textContent.includes("Check all 17")),"validate before network");
 await look(" 4s3gkab69 j3000000 ");
 const [address,settings]=hits[0];
 ok(address===vinOrigin+"4S3GKAB6*J3?format=json&modelyear=2018"&&settings.credentials==="omit"&&settings.cache==="no-store"&&settings.referrerPolicy==="no-referrer"&&settings.redirect==="error"&&!control("vin").value,"pattern only, no serial or check digit");
 ok(control("make").value==="Subaru"&&control("model").value==="Impreza 4-Door AWD"&&control("gear").value==="manual"&&query(n=>n.textContent.includes("Trim unavailable")),"VIN partial match without guessing trim");
 setOdo("98327");schedule();
 ok(hasText("For reference only")&&hasText("No first-on-road date")&&hasText("100,000 km"),"mileage plan without in-service date");
 choose("roadYear","2017");choose("roadMonth","04");schedule();
 ok(hasText("For reference only")&&!hasText("No first-on-road date"),"date supplied");
 mw.fetch=async()=>reply({ErrorCode:"6",Make:"MAZDA",ModelYear:"2018",Model:"Mazda3",Trim:"Touring",DisplacementL:"2.5",DriveType:"FWD"});
 await look("JM1BN1V30J1000000");
 ok(control("model").value==="Mazda3"&&control("engine").value==="2.5L I4"&&control("drive").value==="FWD"&&!control("gear").value&&!control("trim").value&&query(n=>n.textContent.includes("Choose below · Trim / Transmission")),"retain known Mazda fields when only US trim is decoded");
 choose("trim","GT");choose("gear","manual");
 ok(query(n=>n.textContent.startsWith("2018 Mazda3 GT · Confirm"))&&!query(n=>n.textContent.includes("Mazda3 Touring"))&&control("engine").value==="2.5L I4"&&control("gear").value==="manual","show local trim after the driver completes a VIN match");
 const cx={ErrorCode:"6",Make:"MAZDA",ModelYear:"2025",Model:"CX-5",Trim:"GT",DriveType:"AWD"};
 mw.fetch=async()=>reply(cx);
 await look("JM3KFBCD4S0000000");
 ok(control("trim").value==="GT"&&control("engine").value==="2.5L I4"&&!control("roadYear").value&&!query(n=>n.placeholder==="Enter km").value,"clear previous car and match a single exact trim");
 mw.fetch=async()=>reply({...cx,Trim:"GT / Sport Design"});
 await look("JM3KFBCD4S0000000");
 ok(!control("trim").value&&!control("engine").value,"ambiguous trim");
 mw.fetch=async()=>reply({...cx,Model:"CX-50",ModelYear:"2022"});
 await look("JM3KFBCD4S0000000");
 ok(control("model").value==="CX-5"&&query(n=>n.textContent.includes("No match")),"reject conflicting model year");
 mw.fetch=async()=>reply({...sample,ErrorCode:"6,11,14"});
 await look("4S3GKAB69J3000000");ok(control("make").value==="Mazda","reject decoder errors");
 mw.fetch=async()=>{throw Error("offline")};
 await look("4S3GKAB69J3000000");ok(query(n=>n.textContent.includes("lookup is unavailable"))&&control("make").value==="Mazda","manual fallback");
 query(n=>n.textContent==="Reset").onclick();
 await look("4S3GKAB69J3000000");
 ok(control("year").value==="2018"&&!control("make").value&&query(n=>n.textContent.includes("Model year only")),"offline year from a validated VIN");
 mw.fetch=async()=>reply({...sample,ErrorCode:"6,14",Model:"",Trim:"N/A"});
 await look("4S3GKAB69J3000000");
 ok(control("year").value==="2018"&&control("make").value==="Subaru"&&!control("model").value&&control("gear").value==="manual"&&control("drive").value==="AWD","partial VIN with known make and transmission");
 ok(query(n=>n.className?.includes("mx-needed")&&n.textContent==="Model"),"highlight missing model");
 choose("model","Impreza 4-Door AWD");
 ok(control("gear").value==="manual"&&control("engine").value==="2.0 L · 4 cyl","keep decoded gear when driver fills model");
 choose("gear","auto");languageChoice(planner.get("ln-langs"),3);
 ok(control("gear").value==="auto"&&control("model").value==="Impreza 4-Door AWD","manual override survives a language switch");
 languageChoice(planner.get("ln-langs"),0);
 mw.fetch=async()=>reply({...sample,ModelYear:"",Make:"",TransmissionStyle:""});
 await look("4S3GKAB69J3000000");
 ok(control("year").value==="2018"&&!control("make").value,"retain validated model year");
 choose("make","Subaru");
 ok(control("model").value==="Impreza 4-Door AWD"&&!control("gear").value&&query(n=>n.className?.includes("mx-needed")&&n.textContent==="Transmission"),"complete only unknown transmission");
 let release;
 mw.fetch=()=>new Promise(r=>{release=r});
 const delayed=look("4S3GKAB69J3000000");choose("year","2024");release(reply(sample));await delayed;
 ok(control("year").value==="2024","late VIN response ignored");
 query(n=>n.textContent==="Reset").onclick();choose("market","US");
 mw.fetch=async()=>reply({ErrorCode:"6",Make:"TOYOTA",Model:"Camry",ModelYear:"2024",DisplacementL:"2.5"});
 await look("4T1G11AK5RU000000");
 ok(control("market").value==="US"&&control("engine").value==="2.5 L · 4 cyl"&&query(n=>n.placeholder==="Enter mi"),"VIN matches engine and respects original market");
 query(n=>n.textContent==="Reset").onclick();
 mw.fetch=async()=>reply({ErrorCode:"6",Make:"TOYOTA",Model:"RAV4",ModelYear:"2024",Trim:"XLE",ElectrificationLevel:"Strong HEV (Hybrid Electric Vehicle)"});
 await look("2T3P1RFV2RC000000");
 ok(control("grade").value==="XLE"&&control("model").value==="RAV4 Hybrid AWD","matched Canadian Toyota grade");
 mw.fetch=async()=>reply({ErrorCode:"6",Make:"TOYOTA",Model:"RAV4",ModelYear:"2023",Trim:"XLE",TransmissionSpeeds:"8",DriveType:"4WD/4-Wheel Drive/4x4"});
 await look("2T3P1RFV6PC000000");
 ok(control("model").value==="RAV4 AWD"&&control("grade").value==="XLE","VIN resolves matching trim across stop/start versions");
 delete mw.fetch;
 }
 {
  const ko=run("index.html","#ko"),getKo=id=>ko.get("ln-"+id);
  ok(getKo("shell").lang==="ko-KR"&&getKo("language-code").textContent==="KO"&&getKo("langs").children.length===4,"Korean landing menu");
  ok(getKo("quick-plan").href==="#maintenance-ko"&&getKo("quick-plan").textContent==="내 차 정비 일정","Korean schedule link");
  ko.window.location.hash="#services-sp-ko";ko.window.hashchange();
  getKo("search").value="점화";getKo("search").oninput();
  ok(getKo("list").children.length>0&&getKo("what").textContent.match(/[가-힣]/),"Korean search and article");
  ko.window.location.hash="#lights-ko";ko.window.hashchange();getKo("wl-query").value="공기압";getKo("wl-query").oninput();
  ok(getKo("wl-grid").children.some(card=>card.attrs["data-light"]==="tpms"),"Korean dashboard search");
 }
 const startPlan=(market,year,brand,model)=>{
  query(n=>n.textContent==="Reset").onclick();
  if(market!=="CA")choose("market",market);
  choose("year",year);choose("make",brand);choose("model",model);
 };
 for(const [y,m,fluid] of [["2011","Mazda3",true],["2008","Tribute",false]]){
  startPlan("CA",y,"Mazda",m);choose("trim","GX");
  for(const k of ["engine","gear","drive"]){
   const n=control(k);
   if(n&&!n.value)choose(k,n.children.find(o=>o.value).value);
  }
  setOdo("23500");schedule();
  ok(hasText(y+" "+m)&&hasText("Power steering fluid level")===fluid,"steering inspection shown only where specified "+y+" "+m);
  ok(Boolean(query(n=>n.href==="#services-psf"))===fluid&&!query(n=>n.id==="mx-psf"),"explain the level check without scheduling an exchange "+m);
 }
 startPlan("US","2023","Mazda","CX-9 4WD");setOdo("1000","mi");schedule();
 ok(/United States \(Schedule 1\) · Every 7,500 mi or 12 months.*Canada.*8,000 km or 6 months/.test(crossText("oil")),"US first and Canadian comparison");
 ok(crossText("oil").includes("7,500 mi")&&!crossText("oil").includes("16,000 km"),"US clock keeps miles");
 ok(crossText("cabin").includes("15,000 mi")&&crossText("cabin").includes("32,000 km"),"correct US normal cabin chart");
 startPlan("CA","2025","Toyota","Corolla");setOdo("7900");schedule();
 const milestones=()=>query(n=>n.id==="mx-toyota-visits")?.children.filter(n=>n.className==="mx-visit").map(n=>walk(n).map(el=>el.textContent).join(" "))||[];
 const at=km=>{setOdo(String(km));schedule();return milestones()};
 ok(hasText("General guidance")&&crossText("visit").includes("8,000 km")&&crossText("oil").includes("16,000 km or 12 months"),"Visit and oil are different");
 const [first,second]=milestones();
 ok(first.includes("8,000 km")&&first.includes("Service #1")&&first.includes("Inspect engine")&&!first.includes("Change engine oil")&&second.includes("Change engine oil"),"First 2 Canadian visits");
 for(const [reading,km,service,oil,fluid] of [[0,8000,1,false,false],[8000,8000,1,false,false],[16000,16000,2,true,false],[24000,24000,1,false,false],[32000,32000,3,true,false],[48000,48000,2,true,true],[96873,96000,3,true,true],[238421,232000,1,false,false]]){
  const line=at(reading)[0];
  ok(line.includes(km.toLocaleString("en-CA")+" km")&&line.includes("Service #"+service)&&line.includes("Change engine oil")===oil&&line.includes("Replace brake fluid")===fluid,"Milestone "+reading);
 }
 ok(at(31247)[1].includes("Measure brake wear"),"Next service beyond a random odometer");
 startPlan("CA","2021","Toyota","RAV4 AWD");choose("grade","XLE");
 setOdo("98327");schedule();languageChoice(planner.get("ln-langs"),3);
 ok(hasText("참고용 안내")&&hasText("최초 운행 연월")&&hasText("98,327 km")&&!tree().some(n=>String(n.textContent).includes("undefined")),"Korean schedule retains inputs");
 languageChoice(planner.get("ln-langs"),0);
 ok(at(159700)[1].includes("coolant")&&hasText("160,000 km"),"XLE coolant milestone");
 ok(at(192000)[0].includes("Replace spark plugs")&&milestones()[0].includes("Change transfer case oil")&&milestones()[1].includes("vacuum pump"),"XLE 192k and 200k");
 ok(at(240000).length===2&&hasText("Typical visits beyond this chart")&&!milestones()[0].includes("transfer case"),"General reminders after final chart, no unverified additions");
 startPlan("CA","2025","Toyota","RAV4 AWD LE");
 ok(at(48000)[0].includes("Change transfer case oil")&&hasText("Tighten propeller shaft bolts")&&query(n=>String(n.href).includes("maintenance-id-2707")),"Canadian LE gas AWD jobs");
 ok(!at(155000).length&&hasText("This menu ends at")&&!crossText("transfer").includes("144,000 km"),"No extrapolated transfer service");
 startPlan("CA","2024","Toyota","RAV4 Hybrid AWD");
 ok(at(31888)[1].includes("Service #3")&&hasText("Items shared by the listed trims")&&!query(n=>n.id==="mx-transfer"),"Hybrid shared work before trim confirmation");
 choose("grade","XLE");schedule();
 ok(query(n=>String(n.href).includes("maintenance-id-2577"))&&milestones()[1].includes("Clean battery intake")&&!query(n=>n.id==="mx-transfer"),"Hybrid XLE chart, no gas transfer case");
 choose("grade","LE");schedule();
 ok(query(n=>String(n.href).includes("maintenance-id-2579"))&&!query(n=>String(n.href).includes("maintenance-id-2577")),"LE chart instead of XLE");
 choose("grade","");schedule();ok(hasText("Items shared by the listed trims")&&!query(n=>n.id==="mx-hvFilter"),"clear grade");
 startPlan("CA","2024","Toyota","RAV4 Plug-in Hybrid (Prime)");choose("grade","XSE AWD");at(96573);
 ok(query(n=>String(n.href).includes("maintenance-id-2591"))&&!query(n=>n.id==="mx-transfer"),"Prime XSE only");
 startPlan("CA","2021","Toyota","Tacoma 4WD");choose("grade","Double Cab");
 ok(at(96000)[0].includes("Replace spark plugs")&&query(n=>n.id==="mx-propService"),"Truck shaft and plug service");
 startPlan("CA","2025","Toyota","Corolla (1-mode)");choose("grade","LE CVT");at(48010);
 ok(query(n=>String(n.href).includes("maintenance-id-2663"))&&hasText("Replace brake fluid")&&!query(n=>n.id==="mx-cabin"),"Inspect, do not assume cabin replacement");
 startPlan("CA","2019","Toyota","Yaris Hatchback");
 ok(at(31811)[1].includes("Service brakes")&&milestones()[1].includes("Replace cabin air filter")&&hasText("Items shared"),"Yaris shared jobs before choosing trim");
 choose("grade","5-door LE");ok(at(63999)[1].includes("Service brakes")&&query(n=>String(n.href).includes("maintenance-id-1828")),"5-door LE menu");
 choose("grade","5-door SE");ok(!at(63999)[1].includes("Service brakes")&&query(n=>String(n.href).includes("maintenance-id-1826")),"Unconfirmed SE item stays out");
 startPlan("CA","2019","Toyota","Yaris");
 ok(!at(15917)[1].includes("Replace cabin air filter")&&at(31811)[1].includes("Replace cabin air filter")&&at(47100)[1].includes("Replace engine air filter"),"Sedan and hatchback differ");
 startPlan("CA","2020","Toyota","Yaris (SIL)");
 ok(at(7800)[0].includes("Maintenance #1")&&milestones()[0].includes("Change engine oil"),"Six-speed 2020 Yaris");
 startPlan("CA","2027","Toyota","bZ Woodland AWD (All-Terrain Tire)");
 ok(at(31955)[1].includes("e-Maintenance #3")&&hasText("Check heater and traction battery")&&!query(n=>n.id==="mx-oil")&&query(n=>String(n.href).includes("maintenance-id-2896")),"Woodland Premium all-terrain EV");
 startPlan("CA","2027","Toyota","GR Corolla");at(50000);
 ok(!milestones().length&&!query(n=>n.id==="mx-oil")&&hasText("Visit timing only"),"No carryover of 2026 chart without evidence");
 startPlan("CA","2025","Toyota","GR Corolla");
 ok(at(7999)[0].includes("Change engine oil")&&crossText("oil").includes("8,000 km"),"GR Corolla oil at the first visit");
 ok(at(31847)[1].includes("Maintenance #2")&&milestones()[1].includes("Change transfer case oil")&&!milestones()[1].includes("Replace brake fluid"),"GR Corolla has no third service");
 ok(at(40000)[0].includes("Replace brake fluid")&&!query(n=>n.id==="mx-shiftCheck"),"GR Corolla AT brake fluid");
 startPlan("CA","2025","Toyota","GR86");
 ok(at(7792)[0].includes("12,000 km")&&milestones()[0].includes("Change engine oil")&&crossText("oil").includes("12,000 km or 6 months"),"GR86 mileage and separate age chart");
 ok(at(95123)[1].includes("96,000 km")&&milestones()[1].includes("Replace spark plugs")&&milestones()[1].includes("Inspect clutch fluid")&&!query(n=>n.id==="mx-at"),"GR86 manual jobs at 96k");
 ok(at(118906)[1].includes("Replace fuel filter")&&!at(140000).length,"GR86 last published visit");
 startPlan("CA","2025","Toyota",'bZ4X AWD (18" Wheels)');choose("grade","XLE");
 ok(at(47999)[1].includes("Replace cabin air filter")&&hasText("Check electric transaxle")&&!hasText("engine oil")&&!query(n=>n.id==="mx-air"),"EV service");
 startPlan("CA","2012","Toyota","Corolla");at(64000);
 ok(crossText("oil").includes("8,000 km or 6 months")&&crossText("brakeFluid").includes("64,000 km")&&query(n=>n.id==="mx-cabin"),"Earlier Canadian schedule");
 startPlan("CA","2012","Toyota","Highlander Hybrid 4WD");
 ok(at(160000)[0].includes("Replace inverter coolant")&&query(n=>n.id==="mx-cvNuts"),"Hybrid 160k service");
 startPlan("CA","2013","Toyota","RAV4");
 ok(at(48400)[0].includes("Replace brake fluid")&&crossText("air").includes("48,000 km"),"2013 change in brake fluid interval");
 startPlan("CA","2026","Toyota","Sienna AWD");choose("grade","Limited AWD 7-Pass");at(35100);
 ok(hasText("Enter the first month")&&crossText("oil").includes("12 months")&&!crossText("oil").includes("16,000 km"),"Age menu does not infer mileage");

 startPlan("CA","2025","Honda","Civic");setOdo("24000");choose("roadYear","2025");choose("roadMonth","04");schedule();
 ok(hasText("Maintenance Minder")&&hasText("36 months")&&hasText("12 months")&&hasText("2028-04")&&!hasText("Mazda"),"time limits and no Mazda overlay");
 startPlan("CA","2025","Tesla","Model Y AWD");setOdo("9990");schedule();
 ok(hasText("Test brake fluid")&&hasText("10,000 km")&&!hasText("engine oil")&&!hasText("Intake valve"),"EV results");
 startPlan("US","2024","Toyota","Camry");choose("engine","3.5 L · 6 cyl");setOdo("58000","mi");schedule();
 ok(hasText("60,000 mi")&&hasText("5,000 mi")&&!hasText("60,000 km"),"USA V6 and miles");
 choose("engine","2.5 L · 4 cyl");schedule();
 ok(walk(query(n=>n.id==="mx-plug")).some(n=>n.textContent.includes("120,000 mi")),"I4 plug rule");
 startPlan("MX","2025","Ford","Ranger");setOdo("50900");schedule();
 ok(hasText("12 months")&&!query(n=>n.id==="mx-oil"),"Mexico Ford time limit only");
 startPlan("MX","2025","Test make","No schedule");setOdo("50900");schedule();
 ok(hasText("Intervals from your manual")&&!query(n=>n.id==="mx-oil"),"Mexico no assumed schedule");
 rejectInvalid(control("extraDistance"),7);rejectInvalid(control("extraMonths"),3);
 control("extraService").value="oil";control("extraDistance").value="8,000";control("extraDistance").oninput();control("extraMonths").value="6";
 query(n=>n.textContent==="Add interval").onclick();
 ok(hasText("Entered by you")&&hasText("48,000 km")&&hasText("56,000 km"),"manual recurring rule");
 query(n=>n.textContent==="Remove interval").onclick();
 ok(!hasText("56,000 km")&&!hasText("Entered by you"),"manual recurring rule removed");
 for(const value of ["AV7","AV","AS6","AM7","A10","6AT","eCVT","Automatic (S6)","Automatic (AM-S7)","Automatic (variable gear ratios)","Automática","Single-speed"]){
  ok(probe.LaneMarket.transmission(value)==="auto","Automatic for "+value);
 }
 for(const value of ["M5","M6","6MT","Manual 6-spd","Estándar"])ok(probe.LaneMarket.transmission(value)==="manual","Manual for "+value);
 startPlan("CA","2018","Subaru","Impreza 4-Door AWD");
 const displayedGears=()=>control("gear").children.map(n=>n.textContent).join("/");
 ok(displayedGears()==="Select/Automatic/Manual"&&query(n=>n.textContent==="See my schedule").disabled,"Impreza requires a transmission");
 for(const [val,label] of [["manual","Manual"],["auto","Automatic"]]){
  choose("gear",val);setOdo("98327");schedule();
  ok(hasText("2.0 L · 4 cyl · "+label+" · AWD")&&!hasText("AV7")&&!hasText("M5"),"Plain transmission name on results "+val);
 }
 startPlan("CA","2018","Test make","Grouped");
 ok(displayedGears()==="Select/Automatic/Manual","Two automatic codes share one choice");
 choose("gear","auto");setOdo("31200");schedule();ok(hasText("2.0 L · 4 cyl · Automatic · AWD"),"Identical auto rows still produce results");
 startPlan("CA","2023","Cadillac","CT5");setOdo("98778");schedule();
 ok(hasText("96,000 km")&&hasText("16500419")&&!!query(n=>n.id==="mx-plug")&&!hasText("Intervals from your manual"),"Canadian CT5 automatic");
 startPlan("CA","2025","Volkswagen","Golf GTI");setOdo("18000");schedule();
 ok(query(n=>String(n.href).startsWith("https://maintenance.vw.ca/"))&&!hasText("Mazda"),"brand owner portal");
 choose("market","US");ok(!control("year").value&&!control("make").value&&!control("model").value,"market resets dependent fields");
 return {checks,roundtrips:n,sample};
}
tests(files).then(({checks,roundtrips}) => console.log(checks+' checks passed, including '+roundtrips+' link round trips')).catch(error=>{console.error(error);process.exitCode=1});
