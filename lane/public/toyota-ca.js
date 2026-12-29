"use strict";
// Toyota Canada. Treat a government vehicle listing as a configuration, never as
// proof of a trim. Only a matching menu can supply trim-specific operations.
window.LaneToyotaCA=(()=>{
 const menus={
   "2074": "COR.year-2021.model-BPRBLC.maintenance-id-2074.type-milage.count-2050.average-38.pdf",
   "2162": "CP4.year-2021.model-DZ5BNT.maintenance-id-2162.type-milage.count-5000.average-1.pdf",
   "2550": "RNR.year-2024.model-BU5JRA.maintenance-id-2550.type-milage.count-0.average-1600.pdf",
   "2577": "RAH.year-2024.model-RWRFVC.maintenance-id-2577.type-milage.count-16.average-1333.pdf",
   "2579": "RAH.year-2024.model-BWRFVC.maintenance-id-2579.type-milage.count-39800.average-1333.pdf",
   "2591": "RAP.year-2024.model-GB4FVT.maintenance-id-2591.type-milage.count-7.average-1333.pdf",
   "2657": "COH.year-2025.model-BCMFEC.maintenance-id-2657.type-milage.count-24000.average-1333.pdf",
   "2663": "COR.year-2025.model-BPRBLC.maintenance-id-2663.type-milage.count-8400.average-1333.pdf",
   "2707": "RAV.year-2025.model-B1RFVT.maintenance-id-2707.type-milage.count-10.average-1333.pdf",
   "2736": "BZ4.year-2025.model-BZABAE.maintenance-id-2736.type-milage.count-50.average-1333.pdf",
   "2800": "BZ4.year-2026.model-BZFXLE.maintenance-id-2800.type-milage.count-0.average-1000.pdf",
   "2851": "SIH.year-2026.model-JRKE4C.maintenance-id-2851.type-age.count-35.pdf"
 };
 const supplements={
   "2008": "https://www.toyota.ca/content/dam/toyota/documents/manuals/en/OMS1008U/OMS1008U.pdf",
   "2009": "https://s3.amazonaws.com/toyota.site.p01/toyota/manuals/OMS1009U/OMS1009U.pdf",
   "2010": "https://attachments.priuschat.com/attachment-files/2019/03/163437_2010_Prius_Owners_Manual_Supplement_Canadian.pdf",
   "2011": "https://manualzz.com/doc/60426807/toyota-2011-automobile--prius-2011-owner-s-manual-supplement",
   "2012": "https://s3.amazonaws.com/toyota.site.p01/toyota/manuals/OMS1012U/OMS1012U.pdf",
   "2013": "https://s3.amazonaws.com/toyota.site.p01/toyota/manuals/OMS1013U/OMS1013U.pdf",
   "2014": "https://s3.amazonaws.com/toyota.site.p01/toyota/manuals/OMS1014U/OMS1014U.pdf",
   "2015": "https://www.toyota.ca/content/dam/toyota/documents/manuals/en/OMS1015U/OMS1015U.pdf"
 };
 const cycle="https://www.toyota.ca/en/connect/2020/schedule-service-appointment/";
 const fluids="https://media.toyota.ca/en/releases/2017/top-10-tips-to-make-your-drive-greener-and-save-on-gas.html";
 const menuBase="https://www.toyota.ca/content/toyota/en/owners/maintenance-schedule.generate.maintenance.series-";
 // NRCan may group trims under a transmission, drive, or drive-mode count.
 // Empty choice retains general guidance. Never select a trim by default.
 function menu(r){
  const {year:y,engine:e,gear:g,kind:k,drive:d}=r;
  const v=r.model.toUpperCase().replace(/[\s-]/g,"");
  const awd=d==="AWD",fwd=!d||d==="FWD";
  if((y===2006||y===2007)&&v==="COROLLA"&&!k&&fwd&&e==="1.8 L · 4 cyl"){
   if(g==="A4")return {"CE 4A":y===2006?390:481};
   if(g==="M5")return {"CE 5M":y===2006?389:480};
  }
  if(y===2021&&!k){
   if(e.startsWith("1.8 L · 4 cyl")&&g==="AV"&&fwd){
    if(v==="COROLLA")return {"LE CVT":2074};
    if(v==="COROLLALE")return 2074;
   }
   if(e.startsWith("3.5 L · 6 cyl")&&g==="AS6"&&d==="4WD"){
    if(v==="TACOMA4WD")return {"Double Cab":2162};
    if(/^TACOMA.*(?:DOUBLECAB|DCAB)/.test(v))return 2162;
   }
  }
  if(y===2024){
   if(/^4RUNNER/.test(v)&&!k&&e.startsWith("4.0 L · 6 cyl")&&/^A\w?5$/.test(g))return 2550;
   if(e.startsWith("2.5 L · 4 cyl")&&g==="AV"){
    if(k==="HEV"&&awd){
     if(v==="RAV4HYBRIDAWD")return {LE:2579,XLE:2577};
     if(/^RAV4HYBRID(?:LEAWD|AWDLE)$/.test(v))return 2579;
     if(/^RAV4HYBRID(?:XLEAWD|AWDXLE)$/.test(v))return 2577;
    }
    if(k==="PHEV"&&(!d||awd)){
     if(["RAV4PLUGINHYBRID(PRIME)","RAV4PRIME","RAV4PRIMEAWD"].includes(v))return {"XSE AWD":2591};
     if(/^RAV4(?:PRIME|PLUGINHYBRID)(?:XSEAWD|AWDXSE)$/.test(v))return 2591;
    }
   }
  }
  if(y===2025){
   if(!k&&e.startsWith("2.5 L · 4 cyl")&&g==="AS8"&&awd&&/^RAV4(?:AWDLE|LEAWD)$/.test(v))return 2707;
   if(k==="HEV"&&fwd&&e.startsWith("1.8 L · 4 cyl")&&g==="AV"){
    if(v==="COROLLAHYBRID")return {LE:2657};
    if(v==="COROLLAHYBRIDLE")return 2657;
   }
   if(!k&&fwd&&e.startsWith("2.0 L · 4 cyl")&&g==="AV"){
    if(v==="COROLLA"||v==="COROLLA(1MODE)")return {"LE CVT":2663};
    if(v==="COROLLALE")return 2663;
   }
   if(k==="BEV"&&awd&&g==="A1"&&e.includes("160 kW")){
    if(v==='BZ4XAWD(18"WHEELS)'||v==="BZ4XAWD")return {XLE:2736};
    if(v==="BZ4XXLEAWD")return 2736;
   }
  }
  if(y===2026){
   if(k==="BEV"&&fwd&&g==="A1"&&e.includes("125 kW")){
    if(v==="BZ"||v==="BZFWD")return {"XLE FWD":2800};
    if(v==="BZXLEFWD")return 2800;
   }
   if(awd&&e.startsWith("2.5 L · 4 cyl")&&g==="AV"&&(!k||k==="HEV")){
    if(v==="SIENNAAWD")return {"Limited AWD 7-Pass":2851};
    if(/^SIENNA.*LIMITED.*7PASS/.test(v))return 2851;
   }
  }
 }
 function grades(r){
  if(r.market!=="CA"||r.make!=="Toyota")return [];
  const m=menu(r);
  return m&&typeof m==="object"?Object.keys(m):[];
 }
 function serviceAdvantage(r,found){
  const {model,drive:d,gear:g,engine:e}=r;
  const full=[32000,24,16000,12],four=d==="4WD",truck=/^(Tacoma|Tundra|4Runner)/.test(model);
  const v6=e.includes("6 cyl"),v8=e.includes("8 cyl"),standard=truck&&v6||model.startsWith("Echo");
  const q={visit:[8000,6],oil:[8000,6],tires:[8000,6],fluidCheck:[8000,6],lights:[8000,6],
   locks:[8000,6],airCheck:[8000,6],rotate:[16000,12],brakes:full,brakeLines:full,steering:full,
   suspension:full,exhaust:full,fuelLines:[32000,24],valveCheck:[64000,48],cool:[128000,96,64000,48],
   plug:standard?[48000,36]:[192000,144]};
  if(model==="Prius")q.inverter=q.cool.slice();
  if(/^(Avalon|Corolla|Celica|Matrix|Prius|Camry|Solara|RAV4|Highlander|Sienna)/.test(model))q.cabin=[16000,12];
  if(g.startsWith("M"))q.mt=[64000,48];else if(g.startsWith("A"))q.at=[96000,72];
  if(four||d==="RWD"||truck)q.rearDiff=[64000,48];
  if(four){
   q.transfer=[64000,48];
   if(truck||/^(Sequoia|Sienna)/.test(model))q.propService=[16000,12];
  }
  if(v8||v6&&!truck)q.timingBelt=[144000,72];
  return found(q,"https://toyotaspace.com/wp-content/uploads/2025/06/2004-05-Schedule-E.pdf","specific",
   "Archived Toyota Service Advantage+ chart for 2005. Both visit types include oil and filter. Check the supplement for severe driving.|2005 年 Toyota Service Advantage+ 存檔保養表。兩類保養均包括換機油和濾芯。嚴苛行車請核對手冊附錄。|2005 年 Toyota Service Advantage+ 存档保养表。两类保养均包括更换机油和机滤。严苛行驶请核对手册附录。",
   {toyotaCycle:"classic"});
 }
 function corollaCE(r,id,found,guide){
  const auto=r.gear==="A4",prefix=menuBase+"COR.year-"+r.year+".model-BR32E"+(auto?"P":"M")+".maintenance-id-"+id+".type-milage.count-";
  const sources=[1,80001].map(n=>prefix+n+".average-1333.pdf");
  const q={visit:[8000,0],oil:[8000,0],cabin:[16000,0],heaterCheck:[16000,0],cool:[128000,0,0,0]};
  if(auto)q.at=[96000,0,0,0];else q.mt=[64000,0,0,0];
  const marks={cabin:Array.from({length:9},(_,i)=>[(i+1)*16000,0])};
  return found(q,sources[0],"specific",
   "Corolla CE sedan. Both visits include oil and filter. Check the Canadian menu for age limits and the full inspection list.|Corolla CE 房車。兩類保養均包括換機油和濾芯。請查加拿大原廠保養表的時間上限及完整檢查項目。|Corolla CE 轿车。两类保养均包括更换机油和机滤。请查加拿大原厂保养表的时间上限及完整检查项目。",
   {toyotaCycle:"ce",toyotaEnd:144000,toyotaMenu:id,marks,sources:[...sources,guide].filter(Boolean)});
 }
 function classic(r,found){
  const {year:y,engine:e,gear:g,kind:k,drive:d}=r;
  const v=r.model.toUpperCase().replace(/[\s-]/g,"");
  const early=y<=2009,compact=/^(COROLLA|MATRIX)/.test(v);
  const fleet10=y===2010&&/^(CAMRY|SEQUOIA|SIENNA|TUNDRA)/.test(v);
  const hybrid=/HYBRID|PRIUS/.test(v)||k==="HEV"||k==="PHEV";
  const fourWD=d==="4WD"||/4WD|4X4/.test(v),pickup=/^(TACOMA|TUNDRA|4RUNNER|FJCRUISER|SEQUOIA)/.test(v);
  const six=e.includes("6 cyl"),v8=e.includes("8 cyl"),manual=/^M/.test(g);
  const full=[32000,24,16000,12];
  const q={visit:[8000,6],oil:[8000,6],tires:[8000,6],fluidCheck:[8000,6],coolantCheck:[8000,6],
   lights:[8000,6],airCheck:[8000,6],locks:[8000,6],cabin:[16000,12],air:[48000,0],
   brakes:full,steering:full,suspension:full,exhaust:full,brakeLines:full,
   cool:early&&!(y===2009&&compact)||fleet10?[128000,96,64000,48]:[160000,120,80000,60]};
  if(hybrid)q.inverter=q.cool.slice();
  if(!early||!v.startsWith("VENZA")){
   const standard=v.startsWith("TACOMA")&&six||early&&(/FJCRUISER/.test(v)||v.startsWith("4RUNNER")&&six);
   q.plug=standard?[48000,36]:[192000,early?0:144];
  }
  if(early){
   q.fuelLines=[32000,24];
   if(y===2008)q.rotate=[16000,12];
   if(y===2009&&compact){
    q.brakeService=[32000,24];
    if(manual)q.mtCheck=[48000,36];else q.atCheck=[32000,24];
    if(d==="AWD")q.rearDiffCheck=[32000,24];
   }else{
    if(manual)q.mt=[64000,48];else if(/^A/.test(g)||hybrid)q.at=[96000,72];
    if(pickup){
     q.rearDiff=[64000,48];
     if(fourWD)Object.assign(q,{frontDiff:[64000,48],transfer:[64000,48]});
    }
   }
   if(/HIGHLANDERHYBRID/.test(v)||y===2008&&/SOLARA/.test(v)&&six||
      /4RUNNER|TUNDRA/.test(v)&&/^4\.7 L/.test(e)||y===2009&&v.startsWith("SEQUOIA")&&/^4\.7 L/.test(e))q.timingBelt=[144000,72];
  }else{
   q.fuelLines=full;
   if(!hybrid)q.batteryCheck=full;
   if(fleet10){
    q.at=[96000,72];
    if(/^(TUNDRA|SEQUOIA)/.test(v)||v.startsWith("SIENNA")&&d==="AWD")q.rearDiff=[64000,48];
    if(v.startsWith("SEQUOIA")||v.startsWith("TUNDRA")&&fourWD||v.startsWith("SIENNA")&&d==="AWD")q.transfer=[64000,48];
   }else if(y===2010&&compact)q.brakeService=[32000,24,64000,48];
   else{
    // In 2011–12 the combined brake and fluid service alternates with brake-only visits.
    q.brakeService=[32000,24];
    q.brakeFluid=y<=2012?[64000,48]:[48000,36];
   }
   if(y===2010&&/^HIGHLANDERHYBRID/.test(v))q.timingBelt=[144000,72];
   if(y>=2011&&(/^SIENNA/.test(v)&&d==="AWD"||/^HIGHLANDERHYBRID/.test(v)))q.cvNuts=[16000,12];
   if(!hybrid&&(pickup||d==="AWD"||fourWD||d==="RWD")&&
      (y>=2011||/^(TACOMA|TUNDRA|SEQUOIA|SIENNA|4RUNNER|FJCRUISER|HIGHLANDER|COROLLAMATRIX|VENZA)/.test(v)))q.propService=[16000,12];
  }
  const book=supplements[y]+(y===2011?"":early?"#page=25":"#page=27");
  return found(q,book,"specific",
   "Oil and filter changes are included at both types of visit. Check the supplement for towing, short trips, dust or mountain driving.|兩類保養都包括換機油和濾芯。拖車、短途、多塵或山路行車另有要求，請核對保養手冊。|两类保养都包括换机油和机滤。拖车、短途、多尘或山区行驶另有要求，请核对保养手册。",
   {toyotaCycle:"classic",pumpCheck:y>=2014&&/^COROLLA(?!MATRIX)/.test(v)&&e.startsWith("1.8 L")});
 }

 // Toyota Canada lookup, mileage from new. Pairs are model code and
 // Toyota maintenance ID for the manual, then the automatic. The grade used
 // for each comparison is shown because the catalogue can group several.
 const coupe={
  2017:["ZNAA1M",1554,"ZNAA1T",1555],
  2018:["ZNAA1M",1807,"ZNAA1T",1810],
  2019:["ZNAA1M",1831,"ZNAA1T",1834],
  2020:["ZNAA1M",1966,"ZNAA3T",1969],
  2022:["ZNBB6M",2272,"ZNBC6T",2273],
  2023:["ZNBB6M",2331,"ZNBC6T",2330],
  2024:["ZNBB6M",2622,"ZNBC6T",2623],
  2025:["ZNBB6M",2719,"ZNBF6T",2717],
  2026:["ZNBB6M",2847,"ZNBF6T",2844],
  2027:["ZNBB6M",2904,"ZNBF6T",2902]
 };
 const hatch={
  2023:["ABAAEM",2413],2024:["ABAAEM",2546],
  2025:["ABAAEM",2664,"ABAAET",2690],2026:["ADADEM",2878,"ADADET",2879]
 };
 function sports(r,found,guide){
  const {year:y,kind:k,gear:g,engine:e,drive:d,model}=r;
  const gr=model==="GR86",cor=model==="GR Corolla",manual=g==="M6";
  if(k||!manual&&g!==(cor?"AS8":"AS6")||d&&d!==(cor?"AWD":"RWD"))return;
  if(cor?!hatch[y]||e!=="1.6 L · 3 cyl":
    !coupe[y]||model!==(y>=2022?"GR86":"86")||e!==(gr?"2.4":"2.0")+" L · 4 cyl")return;
  const [code,id]=(cor?hatch:coupe)[y].slice(manual?0:2);
  if(!id)return;
  const edition=cor?manual?y<2025?"GR Corolla":"GR Corolla MT":"GR Corolla Premium AT":
   gr?manual?"GR86 MT":y>=2025?"GR86 Premium AT":"GR86 AT":manual?"86 6M":y===2020?"86 6A GT":"86 6A";
  const url=menuBase+(cor?"GRA":"T86")+".year-"+y+".model-"+code+".maintenance-id-"+id+".type-";
  const sources=[url+"milage.count-1.average-1333.pdf"];
  // The mileage chart contains projected dates. Use months only from
  // the separate age chart or an applicable Canadian supplement.
  const timed=id===2719;
  if(timed)sources.push(url+"age.count-1.pdf");
  const step=gr?12000:8000,end=step*10,measure=cor?2:4;
  const every=n=>[step*n,timed?6*n:0];
  const q={visit:[step,!gr||timed?6:0],oil:every(gr||cor?1:2),rotate:every(1),
   tires:every(1),brakes:every(1),fluidCheck:every(1),airCheck:every(1),cabinCheck:every(1),
   brakeMeasure:every(measure),batteryCheck:every(measure),brakeFluid:every(cor?(y<2025?4:5):gr?4:6)};
  if(gr){
   if(manual&&y>=2023)q.clutchCheck=every(2);
   if(!manual&&[2022,2024,2025,2027].includes(y))q.at=[96000,0,0,0];
   q.plug=[96000,timed?60:0,0,0];
   q.fuelFilter=[120000,0,0,0];
  }else if(cor){
   Object.assign(q,{steering:every(2),suspension:every(2),shaftBolts:every(2),transfer:every(4)});
   if(id!==2664)q.rearDiff=every(4);
   if(y<2025)q.shiftCheck=every(3);
   if(id===2664)q.shiftCheck=[48000,0,0,0];
  }else q.heaterCheck=every(2);
  const marks={};
  for(const key of ["brakeFluid","transfer","rearDiff","shiftCheck","shaftBolts","clutchCheck"]){
   if(q[key])marks[key]=Array.from({length:Math.floor(end/q[key][0])},(_,i)=>q[key].slice(0,2).map(a=>a*(i+1)));
  }
  const label=y+" "+edition;
  return found(q,sources[0],"specific",
   "Toyota Canada chart for "+label+". Confirm your trim and any time limits with Toyota. Rotate only matching tires.|依據加拿大 Toyota "+label+" 保養表。請向原廠確認車型和時間上限，只為規格相容的輪胎換位。|依据加拿大 Toyota "+label+" 保养表。请向原厂确认车型和时间上限，仅为规格相容的轮胎换位。",
   {toyotaCycle:gr?"gr86":cor?"grCorolla":"coupe",toyotaMenu:id,toyotaEnd:end,marks,sources:[...sources,guide].filter(Boolean)});
 }

 function match(r,found,guide){
  const {year:y,kind:k,gear:g,engine:e}=r;
  const name=r.model.toUpperCase();
  const ev=k==="BEV"||k==="FCEV";
  if(y===2005&&!ev&&/^(?:4RUNNER|AVALON|CAMRY|CELICA|COROLLA|ECHO|HIGHLANDER|MATRIX|PRIUS|RAV4|SEQUOIA|SIENNA|TACOMA|TUNDRA)\b/.test(name))return serviceAdvantage(r,found);
  if(!ev&&supplements[y]&&/^(?:4RUNNER|AVALON|CAMRY|COROLLA|FJ CRUISER|HIGHLANDER|MATRIX|PRIUS|RAV4|SEQUOIA|SIENNA|SOLARA|TACOMA|TUNDRA|VENZA|YARIS)\b/.test(name))return classic(r,found);
  if(["86","GR86","GR COROLLA"].includes(name))return sports(r,found,guide);
  const m=menu(r);
  const id=typeof m==="number"?m:m&&Object.hasOwn(m,r.grade)?m[r.grade]:0;
  if([389,390,480,481].includes(id))return corollaCE(r,id,found,guide);
  if(id){
   // Generated PDFs use a single axis. Ignore example dates calculated from
   // average driving. Do not invent a monthly limit for distance-only jobs.
   const byAge=id===2851;
   const every=n=>byAge?[0,6*n]:[8000*n,0];
   const q={visit:[8000,6],rotate:every(1),brakes:every(1),tires:every(1),fluidCheck:every(1),
     steering:every(2),suspension:every(2),brakeMeasure:every(4),batteryCheck:every(4),brakeFluid:every(6)};
   if(ev)Object.assign(q,{cabin:every(2),evCoolCheck:every(4),evGearCheck:every(6)});
   else{
    Object.assign(q,{oil:every(2),airCheck:every(1),cabinCheck:every(1),heaterCheck:every(2),
     exhaust:every(2),fuelLines:every(4),valveCheck:every(4)});
    if([2577,2579,2591,2657,2851].includes(id))Object.assign(q,{hvCheck:every(1),hvFilter:every(4)});
    if(id===2707)Object.assign(q,{shaftBolts:every(2),transfer:every(6)});
    if(id===2162||id===2550)q.propService=every(2);
    if(id===2162)q.plug=[96000,0,0,0];
    if(id===2851)q.cool=[0,120,0,0];
   }
   // The generated menu is a window into a longer schedule. Never project
   // vehicle-specific additions past its final printed visit.
   const end=({2579:152000,2657:136000,2663:128000,2851:120})[id]||120000;
   const marks={};
   for(const key of ["brakeFluid","transfer","propService","shaftBolts","hvFilter","cabin","evGearCheck"]){
    if(!q[key])continue;
    const step=q[key][byAge?1:0];
    marks[key]=Array.from({length:Math.floor(end/step)},(_,i)=>byAge?[0,(i+1)*step]:[(i+1)*step,0]);
   }
   return found(q,menuBase+menus[id],"specific",byAge?
    "This Toyota menu lists jobs by age. Add the first month on the road for dates. Check the distance limits separately.|這份 Toyota 保養表按車齡列出項目。請填寫首次上路年月，另核對里數上限。|这份 Toyota 保养表按车龄列出项目。请填写首次上路年月，另核对里程上限。":
    "These jobs follow Toyota’s distance chart. Check time limits separately. Rotate only compatible tires.|項目依 Toyota 里數表列出，請另核對時間上限。只為規格相容的輪胎換位。|项目按 Toyota 里程表列出，请另核对时间上限。仅为规格相容的轮胎换位。",
    {toyotaCycle:byAge?"age":ev?"electric":"menu",toyotaMenu:id,toyotaEnd:end,marks});
  }
  if(!ev&&y>=2016&&y<=2027&&(!k||k==="HEV"||k==="PHEV")&&/^(?:4RUNNER|AVALON|C-HR|CAMRY|COROLLA|CROWN|(?:GRAND )?HIGHLANDER|LAND CRUISER|PRIUS|RAV4|SEQUOIA|SIENNA|TACOMA|TUNDRA|VENZA)\b/.test(name)){
   // Published general cycle only, never credited as an exact vehicle match.
   const q={visit:[8000,6],rotate:[8000,6],brakes:[8000,6],tires:[8000,6],fluidCheck:[8000,6],
    airCheck:[8000,6],cabinCheck:[8000,6],oil:[16000,12],brakeMeasure:[32000,24],
    batteryCheck:[32000,24],valveCheck:[32000,24],steering:[32000,24],suspension:[32000,24],brakeFluid:[48000,0]};
   return found(q,cycle,"brand",
    "Typical Toyota Canada cycle for normal use. Lane hasn’t verified this exact configuration. Confirm the oil specification, brake fluid timing and any extra work for towing, dust or short trips in Toyota’s menu.|加拿大 Toyota 一般行車週期，尚未核實此具體配置。請查原廠保養表，確認機油規格、煞車油週期及拖車、多塵或短程行駛的額外要求。|加拿大 Toyota 一般行驶周期，尚未核实此具体配置。请查原厂保养表，确认机油规格、制动液周期及拖车、多尘或短途行驶的额外要求。",
    {toyotaCycle:"general",sources:[cycle,fluids,guide]});
  }
  if(!ev&&y>=2006&&y<=2007){
   const dealer="https://www.newmarkettoyota.ca/oil-changes/",service="https://www.toyota.ca/en/owners/service/";
   return found({visit:[8000,6],oil:[8000,6],tires:[8000,6],airCheck:[8000,0],cabinIfFitted:[16000,12]},dealer,"brand",
    "Oil timing comes from a Canadian dealer. Tire and filter guidance is from Toyota Canada. Lane hasn’t verified the complete factory menu for this vehicle.|換油週期來自加拿大經銷商。輪胎及濾芯指引來自加拿大 Toyota，尚未核實此車的完整原廠保養表。|换油周期来自加拿大经销商。轮胎及滤芯指引来自加拿大 Toyota，尚未核实此车的完整原厂保养表。",
    {dealerGuide:true,sources:[dealer,service,guide].filter(Boolean)});
  }
 }
 return {match,grades};
})();
