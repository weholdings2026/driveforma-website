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
 // Distinct current charts for the EV powertrains. Unselected grades
 // show only work shared by every option offered for that configuration.
 const electricCharts={
  2321:["BZ4",2023,"ABZEVE"],2322:["BZ4",2023,"ABZEVL"],2323:["BZ4",2023,"ABZEVM"],
  2630:["BZ4",2024,"BZAAAE"],2631:["BZ4",2024,"BZABAE"],
  2737:["BZ4",2025,"BZAAAE"],2746:["BZ4",2025,"BZBAAE"],
  2801:["BZ4",2026,"BZAXLE"],2802:["BZ4",2026,"BZALTD"],
  2899:["BZ4",2027,"BZFXLE"],2900:["BZ4",2027,"BZAXLE"],2901:["BZ4",2027,"BZALTE"],
  2883:["BZD",2026,"BZWLCE"],2882:["BZD",2026,"BZWLPE"],
  2897:["BZD",2027,"BZWLCE"],2896:["BZD",2027,"BZWLPE"],
  2880:["BZ3",2026,"ABABDE"],2881:["BZ3",2026,"AAAADE"],
  2889:["BZ3",2027,"ABABDE"],2890:["BZ3",2027,"AAAADE"]
 };
 const lookupPath=(series,year,code,id)=>series+".year-"+year+".model-"+code+".maintenance-id-"+id+".type-milage.count-1.average-1333.pdf";
 for(const [id,data] of Object.entries(electricCharts))menus[id]=lookupPath(...data,id);
 function electricMenu(r){
  const {year:y,model:v,engine:e,drive:d,gear:g}=r;
  if(g!=="A1")return;
  const awd=d==="AWD",fwd=!d||d==="FWD",motor=kw=>e==="BEV · "+kw+" kW";
  if(y>=2023&&y<=2025&&v==="bZ4X"&&fwd&&motor(150))return y===2023?{L:2321,LE:2322}:y===2024?2630:2737;
  if(awd&&motor(160)){
   if(v==="bZ4X AWD"&&(y===2023||y===2024))return y===2023?2323:2631;
   if(y===2025){
    if(v==='bZ4X AWD (18" Wheels)'||v==="bZ4X AWD")return {LE:2746,XLE:2736};
    if(v==='bZ4X AWD (20" Wheels)'||v==="bZ4X XLE AWD")return 2736;
   }
  }
  if(y!==2026&&y!==2027)return;
  const newer=y===2027;
  if(fwd&&motor(125)&&["bZ","bZ FWD","bZ XLE FWD"].includes(v))return newer?2899:2800;
  if(fwd&&motor(167)&&v==="C-HR")return newer?2889:2880;
  if(!awd)return;
  if(motor(255)&&/^C-HR AWD \((18|20)" Wheels\)$/.test(v))return newer?2890:2881;
  if(motor(250)&&v==="bZ AWD")return newer?2900:2801;
  if(motor(250)&&v==="bZ Limited AWD")return newer?2901:2802;
  if(motor(280)){
   if(v==="bZ Woodland AWD (All-Terrain Tire)")return newer?2896:2882;
   if(v==="bZ Woodland AWD")return newer?{Woodland:2897,Premium:2896}:{Woodland:2883,Premium:2882};
  }
 }
 // 2016–19 six-speed cars are sedans. The 2020 six-speed was a
 // hatchback. Earlier hatchback IDs are CE, LE, SE pairs (manual, auto).
 const yarisSedan={2016:[1467,1468],2017:[1694,1695],2018:[1749,1748],2019:[1860,1859]};
 const yarisGrades={
  2016:[1455,1456,1457,1458,1459,1460],2017:[1558,1559,1560,1561,1562,1563],
  2018:[1712,1714,1713,1715,1716,1717],2019:[1824,1829,1828,1827,1826,1825]
 };
 function yarisMenu(r){
  const {year:y,engine:e,gear:g,drive:d,model:v}=r;
  if(r.kind||e!=="1.5 L · 4 cyl"||d&&d!=="FWD")return;
  if(v==="Yaris Hatchback"&&yarisGrades[y]&&["M5","A4"].includes(g)){
   const ids=yarisGrades[y],j=+(g==="A4");
   return {"3-door CE":ids[j],"5-door LE":ids[j+2],"5-door SE":ids[j+4]};
  }
  if(v==="Yaris"&&g==="AS6"||v==="Yaris (SIL)"&&g==="M6"){
   return (y===2020?[1971,1972]:yarisSedan[y])?.[+(g==="AS6")];
  }
 }
 function yarisChart(r,id,found){
  const y=r.year,six=y===2020,manual=r.gear.startsWith("M");
  const hatchback=r.model==="Yaris Hatchback",sedan=!hatchback&&!six;
  const grade={"3-door CE":"JTUD3","5-door LE":"KTUD3","5-door SE":"KTUS3"}[r.grade];
  const code=six?"VLBYV"+(manual?"M":"T"):(hatchback?grade:"BT4K3")+(manual?"M":"P");
  const url=menuBase+lookupPath(sedan?"YAS":"YAH",y,code,id);
  const q={visit:[8000,6],oil:[8000,0],heaterCheck:[16000,0]};
  if(six)Object.assign(q,{rotate:[8000,0],brakes:[8000,0],tires:[8000,0],fluidCheck:[8000,0],
    cabinCheck:[8000,0],airCheck:[8000,0],brakeMeasure:[32000,0],batteryCheck:[32000,0]});
  else q.cabin=[hatchback?16000:32000,0];
  if(hatchback)q.brakeMaintenance=[32000,0];
  if(!hatchback||[1457,1713,1824,1825,1826,1827,1828].includes(id))q.brakeFluid=[48000,0,0,0];
  if(sedan&&![1467,1749].includes(id))q.air=[48000,0,0,0];
  const marks={};
  if(q.cabin)marks.cabin=Array.from({length:Math.floor(80000/q.cabin[0])},(_,i)=>[(i+1)*q.cabin[0],0]);
  if(hatchback)marks.brakeMaintenance=[1456,1457,1559,1561,1715,1826,1829].includes(id)?[[32000,0]]:[[32000,0],[64000,0]];
  const label=sedan?"Yaris Sedan":hatchback?"Yaris Hatchback "+r.grade:"Yaris Hatchback";
  return found(q,url,"specific",
   label+" · Toyota Canada lists oil and filter at each visit. Check time limits and any additional work for your trim.|"+label+" · 加拿大 Toyota 每次保養均列出更換機油和濾芯，請另核對時間上限和各版本的額外項目。|"+label+" · 加拿大 Toyota 每次保养均列出更换机油和机滤，请另核对时间上限和各配置的额外项目。|"+label+" · Toyota Canada는 방문할 때마다 오일과 필터 교환을 지정합니다. 기간 한도와 트림별 추가 작업은 따로 확인하세요.",
   {toyotaCycle:six?"yaris20":"yaris",toyotaMenu:id,toyotaEnd:80000,marks});
 }
 // NRCan may group trims under a transmission, drive, or drive-mode count.
 // Empty choice retains general guidance. Never select a trim by default.
 // Toyota Canada's public mileage planner, 1 km at 1,333 km/month.
 // Preserve Toyota's chart identifier and model code for each trim. The
 // first ten visits end at 80,000 km. Next windows are tracked separately.
 const ravCharts={},ravGroups={};
 function registerRav(series,year,code,grades,ids){
  const choices={};
  for(const [i,id] of ids.entries()){
   const [label,prefix]=grades[i];
   choices[label]=id;
   ravCharts[id]={series,year,awd:series==="RAV"&&prefix!=="Z"&&prefix!=="W"};
   if(!menus[id])menus[id]=lookupPath(series,year,prefix+code,id);
  }
  return choices;
 }
 for(const [y,a,b,h] of [
  [2016,[1504,1505,1506,1507],[1509,1508],[1503,1502]],
  [2017,[1595,1596,1597,1598],[1600,1599],[1688,1689,1687]],
  [2018,[1767,1765,1766,1768],[1763,1764],[1760,1762,1761]]
 ])ravGroups[y]={
  awd:registerRav("RAV",y,"FREVT",[["LE","B"],["Limited","D"],["SE","J"],["XLE","R"]],a),
  fwd:registerRav("RAV",y,"FREVT",[["LE","Z"],["XLE","W"]],b),
  hev:registerRav("RAH",y,"JREVC",[["LE+","R"],["Limited","D"],["SE","J"]],h)
 };
 for(const [y,a,b,h,p] of [
  [2019,[1931,1930,1929,1927],[1928,1923],[1925,1926,1924]],
  [2020,[2027,2030,2032,2031],[2028,2029],[2035,2034,2033]],
  [2021,[2156,2157,2152,2155],[2153,2154],[2165,2166,2164],[2088,2087]],
  [2022,[2298,2299,2295,2297],[2296],[2303,2304,2302,2305,2306],[2301,2300]],
  [2023,[2427,2428,2425,2426],[],[2424,2423,2421,2422,2420],[2415,2416]],
  [2024,[2567,2568,2565,2566],[],[2579,2578,2577,2575,2576],[2590,2591]],
  [2025,[2707,2708,2705,2706],[],[2713,2712,2711,2710,2709],[2725,2724]]
 ])ravGroups[y]={
  awd:registerRav("RAV",y,"1RFVT",[["LE","B"],["Limited","D"],["Trail","J"],["XLE","R"]],a),
  fwd:b.length?registerRav("RAV",y,"1RFVT",[["LE","Z"],["XLE","W"]],b):null,
  hev:registerRav("RAH",y,"WRFVC",[["LE","B"],["Limited","D"],["XLE","R"],["SE","S"],["XSE","X"]],h),
  phev:p&&registerRav("RAP",y,"FVT",[["SE AWD","GB3"],["XSE AWD","GB4"]],p)
 };
 ravGroups[2026]={
  hev:registerRav("RAH",2026,"BRAHC",[["LE","B"],["Limited","D"],["Woodland","V"],["XLE","R"],["XSE","X"]],[2872,2873,2875,2874,2876]),
  phev:registerRav("RAP",2026,"RAPC",[["GR SPORT","GR"],["SE","SE"],["XSE","XE"]],[2869,2870,2871])
 };
 // The Canadian listings sometimes combine grades, or omit the word Hybrid.
 // Restrict a match to the observed model, drive, engine and gearbox.
 function ravMenu(r){
  const {year:y,drive:d,kind:k,gear:g,engine:e}=r,group=ravGroups[y];
  if(!group||!e.startsWith("2.5 L · 4 cyl"))return;
  const v=r.model.replace(/ \(Stop\/Start\)$/i,""),awd=d==="AWD",fwd=!d||d==="FWD";
  if(y===2026&&awd&&g==="AV"){
   if(k==="PHEV")return ({"RAV4 Plug-in Hybrid AWD GR SPORT":2869,"RAV4 Plug-in Hybrid AWD SE":2870,"RAV4 Plug-in Hybrid AWD XSE":2871})[v];
   if(!k||k==="HEV")return ({"RAV4 AWD LE":2872,"RAV4 AWD Woodland Edition":2875,"RAV4 AWD XLE":2874,"RAV4 AWD XSE/Limited":{XSE:2876,Limited:2873}})[v];
  }
  if(y>=2026)return;
  if(!k&&g===(y<2019?"AS6":"AS8")){
   if(fwd&&(v==="RAV4"||y<2019&&v==="RAV4 LE/XLE"))return group.fwd;
   if(!awd)return;
   if(v==="RAV4 AWD")return group.awd;
   if(/^RAV4 (?:AWD LE|LE AWD)$/.test(v))return group.awd.LE;
   if(y<2019&&v==="RAV4 Limited/SE AWD")return {Limited:group.awd.Limited,SE:group.awd.SE};
  }
  if(k==="HEV"&&awd&&g===(y<=2019?"AV6":"AV")&&v==="RAV4 Hybrid AWD")return group.hev;
  if(k==="PHEV"&&g==="AV"&&(!d||awd)&&["RAV4 Plug-in Hybrid (Prime)","RAV4 Prime","RAV4 Prime AWD"].includes(v))return group.phev;
 }
 // At busy visits the web cards hide some additional work. Encode only
 // displayed services for each window. b = brake fluid, t = transfer oil.
 // First string: 48k. Second: 96k and 144k (80,001 km lookup).
 const ravExtra={
  1931:["bt","t"],1930:["bt","t"],1929:["t","b"],1927:["bt","bt"],
  2027:["t","bt"],2030:["b","t"],2032:["b","t"],2031:["t","b"],
  2156:["b",""],2157:["bt","bt"],2152:["bt",""],2155:["t",""],
  2298:["bt","b"],2299:["",""],2295:["bt","bt"],2297:["","b"],
  2427:["t","bt"],2428:["t","b"],2425:["","bt"],2426:["",""],
  2567:["bt","bt"],2568:["bt","bt"],2565:["bt","t"],2566:["bt","bt"],
  2706:["bt","b"],2708:["b",""],2705:["",""],
  1923:["b","b"],2029:["b","b"],2154:["b","b"]
 };
 function ravChart(id,found,guide){
  const {year,awd}=ravCharts[id],extra=ravExtra[id],extended=id===2155||id===2427;
  const end=id===2155?224000:id===2427?176000:extra?144000:80000;
  const every=n=>[8000*n,0],marks={};
  const q={visit:[8000,6],rotate:every(1),brakes:every(1),tires:every(1),fluidCheck:every(1),
   oil:every(2),airCheck:every(1),cabinCheck:every(1),steering:every(2),suspension:every(2),
   exhaust:every(2),brakeMeasure:every(4),batteryCheck:every(4),fuelLines:every(4),valveCheck:every(4)};
  if(year<2026)q.heaterCheck=every(2);
  // Only the AWD gasoline charts from 2021 onward show the bolt check.
  if(awd&&year>=2021){
   q.shaftBolts=every(2);
   marks.shaftBolts=Array.from({length:Math.floor(end/16000)},(_,i)=>[(i+1)*16000,0]);
  }
  const path=menuBase+menus[id],sources=[path],chartNames=["8,000 – 80,000 km"];
  if(extra){
   sources.push(path.replace("count-1.","count-80001."));
   chartNames.push("80,000 – 144,000 km");
  }
  for(const [key,code] of [["brakeFluid","b"],["transfer","t"]]){
   const distances=[];
   if((extra?extra[0]:"b").includes(code))distances.push(48000);
   if(extra?.[1].includes(code))distances.push(96000,144000);
   if(id===2155)distances.push(144000,192000);
   if(distances.length){
    marks[key]=distances.map(n=>[n,0]);q[key]=marks[key][0];
   }
  }
  if(extended){
   sources.push(id===2155?"https://www.scribd.com/document/950149040/Maintenance-Schedule-2021-RAV4-Toyota":"https://www.scribd.com/document/1090733882/Maintenance-Schedule-2023-RAV4-Toyota");
   chartNames.push(id===2155?"104,000 – 224,000 km":"56,000 – 176,000 km");
   q.cool=[160000,0,0,0];marks.cool=[[160000,0]];
   if(id===2155){q.plug=[192000,0,0,0];marks.plug=[[192000,0]]}
  }
  if(guide)sources.push(guide);
  return found(q,path,"specific",
   "Selected RAV4 service items by mileage. Check Toyota’s chart for the full list of fluid changes, equipment-specific work and time limits.|以下列出 RAV4 部分里數保養項目。請查閱 Toyota 保養表，核對換油液、配備相關項目和時間上限。|以下列出 RAV4 部分里程保养项目。请查阅 Toyota 保养表，核对油液更换、配置相关项目和时间上限。|RAV4의 주행거리별 주요 정비 항목입니다. 전체 오일·액류 교환 항목, 장비별 작업 및 기간 한도는 Toyota 정비표를 확인하세요.",
   {toyotaCycle:"menu",toyotaMenu:id,toyotaEnd:end,marks,sources,chartNames,rav:true});
 }
 function menu(r){
  const {year:y,engine:e,gear:g,kind:k,drive:d}=r;
  const v=r.model.toUpperCase().replace(/[\s-]/g,"");
  const awd=d==="AWD",fwd=!d||d==="FWD";
  if(k==="BEV")return electricMenu(r);
  if(v.startsWith("RAV4")){
   const chart=ravMenu(r);
   if(chart)return chart;
  }
  if(y>=2016&&v.startsWith("YARIS"))return yarisMenu(r);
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

  }
  if(y===2026){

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
   "Archived Toyota Service Advantage+ chart for 2005. Both visit types include oil and filter. Check the supplement for severe driving.|2005 年 Toyota Service Advantage+ 存檔保養表。兩類保養均包括換機油和濾芯。嚴苛行車請核對手冊附錄。|2005 年 Toyota Service Advantage+ 存档保养表。两类保养均包括更换机油和机滤。严苛行驶请核对手册附录。|2005년 Toyota Service Advantage+ 정비표입니다. 두 종류의 정비 모두 오일과 필터 교환을 포함합니다. 가혹 조건은 추가 안내서를 확인하세요.",
   {toyotaCycle:"classic"});
 }
 function corollaCE(r,id,found,guide){
  const auto=r.gear==="A4",prefix=menuBase+"COR.year-"+r.year+".model-BR32E"+(auto?"P":"M")+".maintenance-id-"+id+".type-milage.count-";
  const sources=[1,80001].map(n=>prefix+n+".average-1333.pdf");
  const q={visit:[8000,0],oil:[8000,0],cabin:[16000,0],heaterCheck:[16000,0],cool:[128000,0,0,0]};
  if(auto)q.at=[96000,0,0,0];else q.mt=[64000,0,0,0];
  const marks={cabin:Array.from({length:9},(_,i)=>[(i+1)*16000,0])};
  return found(q,sources[0],"specific",
   "Corolla CE sedan. Both visits include oil and filter. Check the Canadian menu for age limits and the full inspection list.|Corolla CE 房車。兩類保養均包括換機油和濾芯。請查加拿大原廠保養表的時間上限及完整檢查項目。|Corolla CE 轿车。两类保养均包括更换机油和机滤。请查加拿大原厂保养表的时间上限及完整检查项目。|Corolla CE 세단 기준입니다. 두 종류의 정비 모두 오일과 필터 교환을 포함합니다. 기간 한도와 전체 점검 항목은 캐나다 정비표를 확인하세요.",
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
   "Oil and filter changes are included at both types of visit. Check the supplement for towing, short trips, dust or mountain driving.|兩類保養都包括換機油和濾芯。拖車、短途、多塵或山路行車另有要求，請核對保養手冊。|两类保养都包括换机油和机滤。拖车、短途、多尘或山区行驶另有要求，请核对保养手册。|두 종류의 정비 모두 오일과 필터 교환을 포함합니다. 견인, 단거리, 먼지 또는 산악 주행 시 추가 안내서를 확인하세요.",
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
   "Toyota Canada chart for "+label+". Confirm your trim and any time limits with Toyota. Rotate only matching tires.|依據加拿大 Toyota "+label+" 保養表。請向原廠確認車型和時間上限，只為規格相容的輪胎換位。|依据加拿大 Toyota "+label+" 保养表。请向原厂确认车型和时间上限，仅为规格相容的轮胎换位。|Toyota Canada의 "+label+" 정비표입니다. 트림과 기간 한도를 Toyota에 확인하고 호환되는 타이어끼리만 위치를 바꾸세요.",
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
  const yaris=m&&name.startsWith("YARIS");
  if(yaris&&id)return yarisChart(r,id,found);
  const rav=m&&name.startsWith("RAV4")&&Object.values(typeof m==="number"?[m]:m).every(key=>ravCharts[key]);
  if(rav&&id&&![2707,2577,2579,2591].includes(id))return ravChart(id,found,guide);
  if((ev||yaris||rav)&&m&&!id){
   const charts=Object.keys(m).map(grade=>match({...r,grade},found,guide));
   const q={},marks={},end=Math.min(...charts.map(x=>x.toyotaEnd));
   for(const [key,pair] of Object.entries(charts[0].rules)){
    if(!charts.every(x=>JSON.stringify(x.rules[key])===JSON.stringify(pair)))continue;
    q[key]=pair;
    if(charts[0].marks[key]){
     const shared=charts[0].marks[key].filter(([km])=>km<=end&&charts.every(x=>x.marks[key]?.some(mark=>mark[0]===km)));
     if(shared.length)marks[key]=shared;else delete q[key];
    }
   }
   return found(q,charts[0].sources[0],"specific",
    "Items shared by the listed trims. Choose your trim for its chart. Check time limits separately.|列出各版本共有的項目。選擇版本可查閱相應保養表，另請核對時間上限。|列出各配置共有的项目。选择配置可查阅相应保养表，另请核对时间上限。|표시된 트림에 공통으로 적용되는 항목입니다. 내 차의 트림을 선택해 해당 정비표를 확인하세요. 기간 한도는 따로 확인하세요.",
    {toyotaCycle:yaris?"yaris":rav?"menu":"electric",toyotaEnd:end,marks,rav:!!rav,chartNames:Object.keys(m),sources:[...charts.map(x=>x.sources[0]),guide].filter(Boolean)});
  }
  if([389,390,480,481].includes(id))return corollaCE(r,id,found,guide);
  if(id){
   // Generated PDFs use a single axis. Ignore example dates calculated from
   // average driving. Do not invent a monthly limit for distance-only jobs.
   const byAge=id===2851;
   const every=n=>byAge?[0,6*n]:[8000*n,0];
   const q={visit:[8000,6],rotate:every(1),brakes:every(1),tires:every(1),fluidCheck:every(1),
     steering:every(2),suspension:every(2),brakeMeasure:every(4),batteryCheck:every(4),brakeFluid:every(6)};
   if(ev){
    Object.assign(q,{cabin:every(2),evCoolCheck:every(4),evGearCheck:every(6)});
    // Some 48,000 km cards hid the last item behind a disclosure.
    // Omit unconfirmed brake fluid work rather than infer it from another grade.
    if([2321,2323,2630,2746,2801,2897,2896,2881,2889].includes(id))delete q.brakeFluid;
   }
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
   const end=electricCharts[id]?80000:({2579:152000,2657:136000,2663:128000,2851:120})[id]||120000;
   const marks={};
   for(const key of ["brakeFluid","transfer","propService","shaftBolts","hvFilter","cabin","evGearCheck"]){
    if(!q[key])continue;
    const step=q[key][byAge?1:0];
    marks[key]=Array.from({length:Math.floor(end/step)},(_,i)=>byAge?[0,(i+1)*step]:[(i+1)*step,0]);
   }
   return found(q,menuBase+menus[id],"specific",byAge?
    "This Toyota menu lists jobs by age. Add the first month on the road for dates. Check the distance limits separately.|這份 Toyota 保養表按車齡列出項目。請填寫首次上路年月，另核對里數上限。|这份 Toyota 保养表按车龄列出项目。请填写首次上路年月，另核对里程上限。|차령에 따른 Toyota 정비표입니다. 날짜를 보려면 처음 운행한 연월을 입력하세요. 주행거리 한도는 따로 확인하세요.":
    "These jobs follow Toyota’s distance chart. Check time limits separately. Rotate only compatible tires.|項目依 Toyota 里數表列出，請另核對時間上限。只為規格相容的輪胎換位。|项目按 Toyota 里程表列出，请另核对时间上限。仅为规格相容的轮胎换位。|Toyota의 주행거리별 정비표입니다. 기간 한도는 따로 확인하세요. 호환되는 타이어끼리만 위치를 바꾸세요.",
    {toyotaCycle:byAge?"age":ev?"electric":"menu",toyotaMenu:id,toyotaEnd:end,marks});
  }
  if(!ev&&y>=2016&&y<=2027&&(!k||k==="HEV"||k==="PHEV")&&/^(?:4RUNNER|AVALON|C-HR|CAMRY|COROLLA|CROWN|(?:GRAND )?HIGHLANDER|LAND CRUISER|PRIUS|RAV4|SEQUOIA|SIENNA|TACOMA|TUNDRA|VENZA)\b/.test(name)){
   // Published general cycle only, never credited as an exact vehicle match.
   const q={visit:[8000,6],rotate:[8000,6],brakes:[8000,6],tires:[8000,6],fluidCheck:[8000,6],
    airCheck:[8000,6],cabinCheck:[8000,6],oil:[16000,12],brakeMeasure:[32000,24],
    batteryCheck:[32000,24],valveCheck:[32000,24],steering:[32000,24],suspension:[32000,24],brakeFluid:[48000,0]};
   return found(q,cycle,"brand",
    "Typical Toyota Canada cycle for normal use. Lane hasn’t verified this exact configuration. Confirm the oil specification, brake fluid timing and any extra work for towing, dust or short trips in Toyota’s menu.|加拿大 Toyota 一般行車週期，尚未核實此具體配置。請查原廠保養表，確認機油規格、煞車油週期及拖車、多塵或短程行駛的額外要求。|加拿大 Toyota 一般行驶周期，尚未核实此具体配置。请查原厂保养表，确认机油规格、制动液周期及拖车、多尘或短途行驶的额外要求。|캐나다 Toyota의 일반 운행 기준입니다. Lane에서 이 차량 사양의 정확한 주기는 확인하지 못했습니다. 오일 규격과 브레이크액 교환 시기, 견인·먼지·단거리 운행 시 추가 작업은 Toyota 정비표를 확인하세요.",
    {toyotaCycle:"general",sources:[cycle,fluids,guide]});
  }
  if(!ev&&y>=2006&&y<=2007){
   const dealer="https://www.newmarkettoyota.ca/oil-changes/",service="https://www.toyota.ca/en/owners/service/";
   return found({visit:[8000,6],oil:[8000,6],tires:[8000,6],airCheck:[8000,0],cabinIfFitted:[16000,12]},dealer,"brand",
    "Oil timing comes from a Canadian dealer. Tire and filter guidance is from Toyota Canada. Lane hasn’t verified the complete factory menu for this vehicle.|換油週期來自加拿大經銷商。輪胎及濾芯指引來自加拿大 Toyota，尚未核實此車的完整原廠保養表。|换油周期来自加拿大经销商。轮胎及滤芯指引来自加拿大 Toyota，尚未核实此车的完整原厂保养表。|오일 교환 시기는 캐나다 딜러, 타이어와 필터 안내는 Toyota Canada 자료를 따랐습니다. Lane에서 이 차량의 전체 제조사 정비표를 확인하지 못했습니다.",
    {dealerGuide:true,sources:[dealer,service,guide].filter(Boolean)});
  }
 }
 return {match,grades};
})();
