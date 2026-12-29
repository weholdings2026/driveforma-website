"use strict";
// North American schedule planner. Inputs live only in the current tab's memory.
// Each pair is distance in the market’s units, age (months). Zero means no cap on that axis.
// A second pair supersedes the first after a documented service.
window.LanePlanner=(()=>{
 const terms={
 "oil": [
  "Change engine oil and filter",
  "更換引擎機油及濾芯",
  "更换机油和机滤","oc"
 ],
 "plug": [
  "Replace spark plugs",
  "更換火花塞",
  "更换火花塞",
  "sp"
 ],
 "cool": [
  "Replace engine coolant",
  "更換引擎冷卻液",
  "更换发动机冷却液",
  "co"
 ],
 "coolEV": [
  "Replace electric drive coolant",
  "更換電動系統冷卻液",
  "更换电驱系统冷却液"
 ],
 "air": [
  "Replace engine air filter",
  "更換引擎空氣濾芯",
  "更换发动机空气滤芯",
  "ef"
 ],
 "cabin": [
  "Replace cabin air filter",
  "更換冷氣隔塵網",
  "更换空调滤芯",
  "cf"
 ],
 "brakeFluid": [
  "Replace brake fluid",
  "更換煞車油",
  "更换制动液",
  "bf"
 ],
 "mt": [
  "Change manual transmission oil",
  "更換手排變速箱油",
  "更换手动变速箱油","mt"
 ],
 "at": [
  "Change automatic transmission fluid",
  "更換自動變速箱油",
  "更换自动变速箱油","at"
 ],
 "rearDiff": [
  "Change rear differential oil",
  "更換後差速器油",
  "更换后差速器油",
  "rd"
 ],
 "frontDiff": [
  "Change front differential oil",
  "更換前差速器油",
  "更换前差速器油",
  "fd"
 ],
 "transfer": [
  "Change transfer case oil",
  "更換分動箱油",
  "更换分动箱油"
 ],
 "fuelFilter": [
  "Replace fuel filter",
  "更換燃油濾芯",
  "更换燃油滤芯"
 ],
 "timingBelt": [
  "Replace timing belt",
  "更換正時皮帶",
  "更换正时皮带"
 ],
 "rotate": [
  "Rotate tires",
  "輪胎換位",
  "轮胎换位","ro"
 ],
 "brakes": [
  "Inspect disc brakes",
  "檢查碟式煞車",
  "检查盘式制动器",
  "bs"
 ],
 "drumCheck": [
  "Inspect drum brakes where fitted",
  "檢查鼓式煞車（如有）",
  "检查鼓式制动器（如有）"
 ],
 "brakeService": [
  "Clean and service disc brakes",
  "清潔保養煞車碟及煞車皮",
  "清洁保养制动盘及制动片",
  "bs"
 ],
 "fluidCheck": [
  "Check brake fluid level",
  "檢查煞車油液位",
  "检查制动液液位",
  "bf"
 ],
 "beltCheck": [
  "Inspect drive belts",
  "檢查傳動皮帶",
  "检查传动皮带",
  "db,bt"
 ],
 "belt": [
  "Replace drive belts",
  "更換傳動皮帶",
  "更换传动皮带",
  "db"
 ],
 "batteryCheck": [
  "Inspect 12 V battery",
  "檢查 12 V 電池",
  "检查 12 V 蓄电池",
  "ba"
 ],
 "steering": [
  "Inspect steering and linkage",
  "檢查轉向系統及連桿",
  "检查转向系统及连杆"
 ],
 "suspension": [
  "Inspect suspension and joints",
  "檢查懸掛及球接頭",
  "检查悬架及球头"
 ],
 "brakeLines": [
  "Inspect brake pipes and hoses",
  "檢查煞車喉管",
  "检查制动管路"
 ],
 "boots": [
  "Inspect driveshaft boots",
  "檢查傳動軸防塵套",
  "检查传动轴防尘套"
 ],
 "exhaust": [
  "Inspect exhaust and heat shields",
  "檢查排氣系統及隔熱板",
  "检查排气系统和隔热板"
 ],
 "emissions": [
  "Inspect emissions hoses",
  "檢查排放系統管路",
  "检查排放系统管路"
 ],
 "fuelLines": [
  "Inspect fuel lines and hoses",
  "檢查燃油管路",
  "检查燃油管路"
 ],
 "hinges": [
  "Lubricate hinges",
  "潤滑鉸鏈",
  "润滑铰链"
 ],
 "body": [
  "Check body for corrosion",
  "檢查車身鏽蝕",
  "检查车身锈蚀"
 ],
 "locks": [
  "Lubricate locks",
  "潤滑門鎖",
  "润滑门锁"
 ],
 "tires": [
  "Check tire pressure and wear",
  "檢查胎壓及磨損",
  "检查胎压和磨损",
  "ti,tr"
 ],
 "airCheck": [
  "Inspect engine air filter",
  "檢查引擎空氣濾芯",
  "检查发动机空气滤芯",
  "ef"
 ],
 "airClean": [
  "Clean engine air filter",
  "清潔引擎空氣濾芯",
  "清洁发动机空气滤芯",
  "ef"
 ],
 "coolantCheck": [
  "Check coolant level",
  "檢查冷卻液液位",
  "检查冷却液液位",
  "co"
 ],
 "lights": [
  "Check lights",
  "檢查車燈",
  "检查车灯",
  "lb"
 ],
 "kit": [
  "Check tire kit expiry if fitted",
  "檢查補胎劑有效期（如有）",
  "检查补胎剂有效期（如有）"
 ],
 "bolts": [
  "Check chassis and body fasteners",
  "檢查底盤及車身螺栓",
  "检查底盘和车身螺栓"
 ],
 "washer": [
  "Check washer fluid",
  "檢查洗窗水",
  "检查玻璃水"
 ],
 "booster": [
  "Inspect brake booster",
  "檢查煞車助力器",
  "检查制动助力器"
 ],
 "atCheck": [
  "Inspect automatic transmission fluid",
  "檢查自動變速箱油",
  "检查自动变速箱油"
 ],
 "frontDiffCheck": [
  "Inspect front differential oil",
  "檢查前差速器油",
  "检查前差速器油",
  "fd"
 ],
 "rearDiffCheck": [
  "Inspect rear differential oil",
  "檢查後差速器油",
  "检查后差速器油",
  "rd"
 ],
 "hvFilter": [
  "Clean traction battery air filter",
  "清潔動力電池濾網",
  "清洁动力电池滤网"
 ],
 "valveCheck": [
  "Check valve clearance for noise",
  "檢查氣門間隙異響",
  "检查气门间隙异响"
 ],
 "powerLevel": [
  "Check power steering fluid",
  "檢查動力轉向油",
  "检查动力转向液"
 ],
 "cooling": [
  "Inspect cooling system and hoses",
  "檢查冷卻系統及喉管",
  "检查冷却系统和软管"
 ],
 "slides": [
  "Lubricate caliper slides",
  "潤滑煞車卡鉗滑軌",
  "润滑制动卡钳滑轨",
  "bs"
 ],
 "parking": [
  "Inspect parking brake",
  "檢查駐車煞車",
  "检查驻车制动"
 ],
 "lugs": [
  "Check wheel nut torque",
  "檢查輪圈螺帽扭力",
  "检查车轮螺母扭矩"
 ],
 "joints": [
  "Lubricate greasable U-joints",
  "潤滑可加油萬向節",
  "润滑可加油万向节"
 ],
 "bearing": [
  "Lubricate front wheel bearings",
  "潤滑前輪軸承",
  "润滑前轮轴承"
 ],
 "pcv": [
  "Replace PCV valve",
  "更換曲軸箱通風閥",
  "更换曲轴箱通风阀"
 ],
 "pcvCheck": [
  "Inspect PCV valve",
  "檢查曲軸箱通風閥",
  "检查曲轴箱通风阀"
 ],
 "shield": [
  "Inspect exhaust heat shields",
  "檢查排氣隔熱板",
  "检查排气隔热板"
 ]
};
 const studies={
 "battery": [
  "",
  [
   [
    "Virginia Tech · Kerley",
    "https://vtechworks.lib.vt.edu/bitstream/handle/10919/64870/Kerley_RA_T_2014.pdf#page=14"
   ]
  ]
 ],
 "fd": [
  "Abrasive particles can damage loaded bearings. The right oil, correct level and intact seals work together. A leak, water entry or metal flakes call for inspection even at low mileage. Confirm the actual gear case. Some front differentials share transmission fluid.|磨粒會損傷承受負荷的軸承。油液規格、油量和密封都很重要。即使里數低，如有漏油、進水或金屬碎片也應檢查。部分前差速器與變速箱共用油液，須核對結構。|磨粒会损伤承受载荷的轴承。油液规格、油量和密封都很重要。即使里程低，如有漏油、进水或金属碎片也应检查。部分前差速器与变速箱共用油液，须核对结构。",
  [
   [
    "NASA · 2014-218071",
    "https://ntrs.nasa.gov/api/citations/20150002748/downloads/20150002748.pdf#page=6"
   ]
  ]
 ],
 "rd": [
  "Abrasive particles can damage loaded bearings. The right oil, correct level and intact seals work together. A leak, water entry or metal flakes call for inspection even at low mileage. Confirm the actual gear case. Some front differentials share transmission fluid.|磨粒會損傷承受負荷的軸承。油液規格、油量和密封都很重要。即使里數低，如有漏油、進水或金屬碎片也應檢查。部分前差速器與變速箱共用油液，須核對結構。|磨粒会损伤承受载荷的轴承。油液规格、油量和密封都很重要。即使里程低，如有漏油、进水或金属碎片也应检查。部分前差速器与变速箱共用油液，须核对结构。",
  [
   [
    "NASA · 2014-218071",
    "https://ntrs.nasa.gov/api/citations/20150002748/downloads/20150002748.pdf#page=6"
   ]
  ]
 ],
 "ma": [
  "A contaminated hot-film sensor can underreport airflow and change engine performance. The test is whether sensor data agrees with actual airflow. Only clean a sensor if the repair procedure permits it. A damaged element needs a different repair.|熱膜感應器受污染，可能低估進氣量，影響引擎表現。須比較實際進氣量與讀數，只在維修程序容許時清潔。元件損壞則要另行處理。|热膜传感器受污染可能低估进气量，影响发动机表现。应比较实际进气量与读数，仅在维修程序允许时清洁。元件损坏时需要另行处理。",
  [
   [
    "Energy · Wang et al. (2026)",
    "https://www.sciencedirect.com/science/article/abs/pii/S0360544226015252"
   ]
  ],
  "Mass airflow sensor|空氣流量感應器|空气流量传感器"
 ],
 "tb": [
  "At idle, air passes through a narrow gap around the throttle plate. Deposits can restrict that gap and make the idle uneven. If an inspection confirms buildup is the cause, cleaning can restore airflow and may save the cost of a new throttle body.|引擎怠速時，空氣會流經節氣門邊緣的狹縫。積垢令縫隙變窄，可能造成怠速不穩。若檢查確認是積垢所致，清潔有助恢復正常進氣，亦可能省下更換節氣門的費用。|发动机怠速时，空气会通过节气门边缘的窄缝。积垢让缝隙变窄，可能导致怠速不稳。如果检查确认是积垢所致，清洁有助于恢复正常进气，还可能省下更换节气门的费用。",
  [
   [
    "International Journal of Engine Research",
    "https://journals.sagepub.com/doi/10.1177/1468087414561273"
   ]
  ],
  "Throttle body|節氣門|节气门"
 ],
 "me": [
  "In engines that use direct injection alone, fuel goes straight into the cylinders. It never washes the backs of the intake valves. Carbon can build up there and make a valve stick, causing the engine to run roughly. If an inspection confirms the cause, cleaning the valves can help the engine run smoothly again. Heavy deposits may require mechanical removal. Timing depends on what the inspection shows.|只採用缸內直噴的引擎會將汽油直接噴入汽缸，汽油不會沖洗進氣門背面。積碳可能令氣門卡住，導致引擎運轉不穩。若檢查確認是積碳所致，清潔氣門有助恢復順暢運轉。嚴重積碳可能需要用機械方式清除。清潔時機視乎檢查結果。|只采用缸内直喷的发动机会将汽油直接喷入气缸，汽油不会冲洗进气门背面。积碳可能使气门卡滞，导致发动机运转不稳。如果检查确认是积碳所致，清洁气门有助于恢复平稳运转。严重积碳可能需要用机械方式清除。清洁时机取决于检查结果。",
  [
   [
    "SAE · 2016-01-2252",
    "https://saemobilus.sae.org/articles/formation-intake-valve-deposits-gasoline-direct-injection-engines-2016-01-2252"
   ]
  ],
  "Intake valve deposits · GDI|直噴引擎進氣門積碳|直喷发动机进气门积碳"
 ],
 "ac": [
  "Researchers found bacterial and fungal films on automotive A/C components in cars selected mostly for odour complaints. Check for a damp evaporator, trapped debris or a drainage problem. Cleaning the affected surfaces can address the smell at its source.|研究在多輛主要因異味而送檢的汽車冷氣系統中發現細菌及真菌生物膜。檢查潮濕的蒸發器、污垢及排水狀況，針對源頭清潔有助減少異味。|研究在多辆主要因异味而送检的汽车空调系统中发现细菌及真菌生物膜。检查潮湿的蒸发器、污垢及排水情况，针对源头清洁有助于减少异味。",
  [
   [
    "PubMed · 10441727",
    "https://pubmed.ncbi.nlm.nih.gov/10441727/"
   ]
  ],
  "Climate control service|冷氣系統清潔|空调系统清洁"
 ],
 "of": [
  "Repeated short trips can leave fuel and moisture in the oil. Change the oil and filter on time, even at low mileage. If there’s sludge, have the oil pickup and oil flow checked before considering any cleaning. Routine engine flushes aren’t recommended.|經常短途行駛，機油中可能積聚燃油和水分。即使里數低，亦要按時更換機油及濾芯。如發現油泥，應先檢查吸油口及機油循環，再決定如何處理。不建議定期沖洗引擎油路。|经常短途行驶，机油中可能积聚燃油和水分。即使里程低，也要按时更换机油和机滤。如果发现油泥，应先检查吸油口和机油循环，再决定如何处理。不建议定期冲洗发动机油路。",
  [
   [
    "SAE · 912387",
    "https://saemobilus.sae.org/papers/observations-a-transparent-oil-pan-cold-start-short-trip-service-912387"
   ],
   [
    "Mazda · Oil pressure",
    "https://www.mazda.ca/en/digital-owners-manual/2025/cx-50/contents/68140800.html"
   ]
  ],
  "Hot oil flush and sludge|熱機油清洗與油泥|热机油清洗与油泥"
 ]
};
 Object.assign(terms,{
  mtCheck:["Inspect manual transmission oil","檢查手排變速箱油","检查手动变速箱油","mt"],
  cvNuts:["Tighten rear inboard CV joint nuts","緊固後傳動軸內側等速接頭螺帽","紧固后传动轴内侧等速万向节螺母"],
  propService:["Tighten or lubricate the propeller shaft as specified","按規定緊固或潤滑傳動軸","按规定紧固或润滑传动轴"],
  brakeMaintenance:["Service brakes","保養煞車系統","保养制动系统","bs"],
  clutchCheck:["Inspect clutch fluid and operation","檢查離合器油液及操作","检查离合器油液和操作"],
  shiftCheck:["Inspect shift lever","檢查排檔桿","检查换挡杆"],
  shaftBolts:["Tighten propeller shaft bolts","緊固傳動軸螺栓","紧固传动轴螺栓"],
  cabinIfFitted:["Replace cabin air filter if fitted","更換冷氣隔塵網（如有）","更换空调滤芯（如有）","cf"],
  cabinCheck:["Inspect cabin air filter","檢查冷氣隔塵網","检查空调滤芯","cf"],
  brakeMeasure:["Measure brakes for wear","量度煞車部件磨損","测量制动部件磨损","bs"],
  hvCheck:["Inspect hybrid battery intake filter if fitted","檢查混能電池進氣濾網（如有）","检查混动电池进气滤网（如有）"],
  heaterCheck:["Inspect engine block heater if fitted","檢查引擎預熱器（如有）","检查发动机预热器（如有）"],
  evCoolCheck:["Check heater and traction battery coolant for leaks","檢查暖氣及動力電池冷卻液有否滲漏","检查暖风及动力电池冷却液有无泄漏"],
  evGearCheck:["Check electric transaxle for leaks","檢查電動驅動橋有否漏油","检查电驱动桥有无漏油"],
  visit:["Scheduled visit","定期保養","定期保养"],
  oilLimit:["Engine oil change","更換機油","更换机油","oc"],
  oilFilter:["Replace oil filter","更換機油濾芯","更换机油滤芯"],
  testBrake:["Test brake fluid condition","測試煞車油狀況","检测制动液状况","bf"],
  wipers:["Replace wiper blades","更換雨刷","更换雨刷","wi"],
  hepa:["Replace HEPA filter, if equipped","更換 HEPA 濾芯（如有）","更换 HEPA 滤芯（如有）"],
  inverter:["Replace inverter coolant","更換逆變器冷卻液","更换逆变器冷却液"]
 });
 const regions={CA:"Canada|加拿大|加拿大",US:"United States|美國|美国",MX:"Mexico|墨西哥|墨西哥"};
 const state={market:"CA",make:"",manual:{},year:"",model:"",trim:"",engine:"",gear:"",drive:"",km:"",start:"",records:{},flags:{},focus:"",show:false};
 let data,root,lang=0,row,profile,rows,ready=false,comparisons={};
 const t=s=>s.split("|")[lang]||s.split("|")[0];
 const el=(tag,txt="",cls="")=>{const n=document.createElement(tag);n.className=cls;n.textContent=txt;return n};
 const note=s=>el("p",s,"mx-copy");
 function link(text,url,out=false){
  const a=el("a",text);a.href=url;
  if(out){a.target="_blank";a.rel="noopener noreferrer";a.referrerPolicy="no-referrer"}
  return a;
 }
 const suffix=l=>["","-tc","-sc"][l];
 const unit=()=>state.market==="US"?"mi":"km";
 const horizon=()=>state.market==="US"?5000:8000;
 const fmt=x=>x.toLocaleString("en-CA")+" "+unit();
 const electric=()=>row?.kind==="BEV"||row?.kind==="FCEV"||row?.model==="MX-30";
 const month=x=>{const [y,m]=String(x).split("-").map(Number);return /^\d{4}-(0[1-9]|1[012])$/.test(x)?12*y+m-1:null};
 const calendar=x=>String(Math.floor(x/12))+"-"+String(x%12+1).padStart(2,"0");
 // Drivers enter a month, without a day. Show both possible months for a partial interval.
 const date=x=>Number.isInteger(x)?calendar(x):calendar(Math.floor(x))+" – "+calendar(Math.ceil(x));
 const today=()=>{let d=new Date();return d.getFullYear()*12+d.getMonth()};
 const months=x=>x+t(" months| 個月| 个月");
 const or=()=>t(" or | 或 | 或 ");
 const pair=(k,m,u=unit())=>[k?k.toLocaleString("en-CA")+" "+u:"",m?months(m):""].filter(Boolean).join(or());
 const firstVisitOnly=rule=>rule[2]===0&&rule[3]===0;
 const interval=([k,m,x,y],u=unit())=>firstVisitOnly([k,m,x,y])?t("First milestone shown · |僅列首次里程碑 · |仅列首次里程碑 · ")+pair(k,m,u):(x==null?t("Every |每 |每 "):t("First |首次 |首次 "))+pair(k,m,u)+(x==null?"":t(", then every |，之後每 |，之后每 ")+pair(x,y,u));
 function axis(value,first,repeat){
  if(!first)return {};
  if(value==null||value<first)return {next:first};
  const last=repeat?first+Math.floor((value-first)/repeat)*repeat:first;
  return {last,next:repeat?last+repeat:null};
 }
 // Independent reference grids are never combined into a guessed service record.
 function calc(rule,odo,start,now,rec,marks){
  // Finite factory tables are anchored to the vehicle, never extrapolated or shifted.
  if(marks){
   const age=start==null?null:now-start;
   const i=marks.findIndex(([km,mo])=>(!km||odo<km)&&(!mo||age==null||age<mo));
   const [lastKm,lastMo]=marks[(i<0?marks.length:i)-1]||[];
   const [km,mo]=marks[i]||[],dueKm=km||null,dueDate=mo&&start!=null?start+mo:null;
   const kmLeft=dueKm==null?Infinity:dueKm-odo,moLeft=dueDate==null?Infinity:dueDate-now;
   return {due:false,done:false,review:i!==0,soon:kmLeft<=horizon()||moLeft<=6,kmLeft,moLeft,dueKm,dueDate,
    lastKm:lastKm||null,lastMonth:lastMo&&start!=null?start+lastMo:null,tableEnd:i===-1};
  }
  const [k,m,x=k,y=m]=rule;
  const age=start==null?null:now-start;
  const known=rec!=null;
  const dist=known?{next:x?rec.km+x:null}:axis(odo,k,x);
  const time=known?{next:y?rec.month+y:null}:axis(age,m,y);
  // Once either limit has passed, a one-time visit has no second due date.
  const review=!known&&(dist.last!=null||time.last!=null);
  const done=known&&firstVisitOnly(rule);
  const end=firstVisitOnly(rule)&&(review||done);
  const dueKm=end?null:dist.next??null,dueDate=end?null:time.next!=null?(known?time.next:start==null?null:start+time.next):null;
  const kmLeft=dueKm==null?Infinity:dueKm-odo,moLeft=dueDate==null?Infinity:dueDate-now;
  const due=known&&(kmLeft<=0||moLeft<=0);
  const soon=!due&&(kmLeft<=horizon()||moLeft<=6);
  return {due,review,soon,done,dueKm,dueDate,lastKm:dist.last,lastMonth:time.last==null?null:start+time.last,kmLeft,moLeft};
 }
 function cite(wrap,refs){
  if(!refs?.length)return;
  const p=el("div","","mx-cites");
  for(const [name,url] of refs)p.append(link(name,url,true));
  wrap.append(p);
 }
 function byModel(q){return q.replace(/ (PHEV|Hybrid|RF)$/i,"").replace(/[^a-z0-9]/gi,"").toLowerCase()}
 const same=(year,model)=>row&&(!year||+year===+row.year)&&(!model||byModel(row.model)===byModel(model)&&(!/PHEV|Hybrid/.test(model)||row.engine.includes(model.split(" ").pop())));
 const gearTitle=id=>id==="auto"?t("Automatic|自動波|自动挡"):id==="manual"?t("Manual|手波|手动挡"):id?t("Unspecified|未註明|未注明"):"";
 const gearName=raw=>gearTitle(window.LaneMarket.transmission(raw));
 // Multiple automatic gearboxes can share a listing. Preserve only the
 // same maintenance operations and limits, never pick a different gearbox
 // on the driver's behalf. Trim conflicts are still resolved by the trim field.
 function sharedTransmission(cars){
  if(cars.length<2||!state.gear||!cars.every(r=>r.market&&r.kind===cars[0].kind&&r.engine===cars[0].engine&&r.drive===cars[0].drive)||
     unique(cars.map(r=>r.gear)).length!==cars.length)return null;
  const menus=cars.map(r=>window.LaneMarket.match(r));
  const first=menus[0],item={...cars[0],grouped:true};
  if(menus.every(m=>JSON.stringify(m)===JSON.stringify(first)))return Object.assign(item,first);
  const same=(m,key)=>JSON.stringify(m.rules[key])===JSON.stringify(first.rules[key])&&
    JSON.stringify(m.marks?.[key])===JSON.stringify(first.marks?.[key])&&
    JSON.stringify(m.visits?.[key])===JSON.stringify(first.visits?.[key]);
  const rules={},marks={},visits={};
  for(const key of Object.keys(first.rules)){
   if(!menus.every(m=>same(m,key)))continue;
   rules[key]=first.rules[key];
   if(first.marks?.[key])marks[key]=first.marks[key];
   if(first.visits?.[key])visits[key]=first.visits[key];
  }
  const scope=Object.keys(rules).length?menus.every(m=>m.scope==="specific")?"specific":"brand":"manual";
  return Object.assign(item,{scope,rules,marks,visits:Object.keys(visits).length?visits:null,
    sources:unique(menus.flatMap(m=>m.sources)),advice:"Only items shared by the matching transmissions are shown. Check the vehicle manual for transmission-specific work.|只列出各相符變速箱共有的保養項目。請查閱車主手冊以核對個別要求。|只列出各匹配变速箱共有的保养项目。请查阅车主手册以核对个别要求。"});
 }
 const ttl=()=>[row.year,row.make||"Mazda",row.model,row.engine,gearName(row.gear),row.drive].filter(Boolean).join(" · ");
 // A local preventive suggestion stays out of the factory schedule and due-date engine.
 function localDiffApplies(){
  return row&&!row.market&&!electric()&&profile&&row.drive!=="FWD"&&!profile.rearDiff&&!profile.rearDiffSevere&&!profile.rearDiffLoad;
 }
 function localDiff(){
  const box=el("div","","mx-local");
  box.append(el("strong",t("Advisor recommendation · Vancouver|保養顧問建議 · 溫哥華|服务顾问建议 · 温哥华")),
    note(t("For driving in humid or coastal areas such as Vancouver, our advisor suggests changing differential oil every 50,000–60,000 km when the unit has its own oil and the manufacturer gives no regular change interval. Follow your vehicle’s schedule first. If the unit was submerged, have it checked promptly without waiting for this mileage.|在溫哥華等潮濕或沿海地區行駛，如差速器使用獨立油液，而原廠沒有訂明定期換油週期，保養顧問建議每 50,000–60,000 公里更換差速器油。以車主手冊為先。若差速器曾浸水，應盡快檢查，毋須等到上述里數。|在温哥华等潮湿或沿海地区行驶，如果差速器使用独立油液，且厂家没有规定定期换油周期，服务顾问建议每 50,000–60,000 公里更换差速器油。以车主手册为准。如果差速器曾被水淹，应尽快检查，无需等到上述里程。")));
  return box;
 }
 function plugReview(x){
  return t("Mazda’s manual specifies |Mazda 車主手冊列明每 |马自达车主手册列明每 ")+fmt(x.rule[0])+
   t(". The Canadian service menu also lists plugs at the four-year visit. Review them then if you drive less.| 更換。加拿大保養表亦把火花塞列入第四年的保養項目，里數較少也請在四年時核對。| 更换。加拿大保养表也将火花塞列入第四年的保养项目，里程较少也请在四年时核对。");
 }
 function researchRefs(key){
  const sources=studies[key][1];
  return key==="of"&&(!row||row.market)?sources.slice(0,1):sources;
 }
 const serviceSources={
  at:[["SAE · Shift clutch friction","https://saemobilus.sae.org/papers/fluid-effects-shifting-clutch-friction-2016-01-2206"],["FTC · Transmission diagnosis","https://consumer.ftc.gov/sites/default/files/articles/pdf/pdf-0078-auto-repair.pdf#page=14"]],
  mt:[["SAE · Manual transmission synchronizers","https://saemobilus.sae.org/papers/evaluating-tribology-synchronizers-todays-manual-transmissions-2004-01-2022"]],
  st:[["FTC · Starting and charging checks","https://consumer.ftc.gov/articles/0211-auto-repair-basics"]],
  kf:[["CPSC · Coin cell safety","https://www.cpsc.gov/Safety-Education/Safety-Education-Centers/Button-Cell-Coin-Battery-Information-Center"]],
  bc:[["Canadian Centre for Occupational Health and Safety · Lead-acid batteries","https://www.ccohs.ca/oshanswers/safety_haz/garages/batteries.pdf#page=3"]],
  oc:[["SAE · Short trips and engine oil","https://saemobilus.sae.org/papers/observations-a-transparent-oil-pan-cold-start-short-trip-service-912387"]],
  wb:[["NHTSA · Tire care","https://www.nhtsa.gov/vehicle-safety/tires"]],
  wi:[["NHTSA · Wiper blades","https://www.nhtsa.gov/summer-driving-tips"]],
  cf:[["Journal of Aerosol Science · Cabin filter loading","https://doi.org/10.1016/j.jaerosci.2022.105972"],["Cabin filters and mould · PubMed Central","https://pmc.ncbi.nlm.nih.gov/articles/PMC10611836/"]],
  ef:[["Oak Ridge National Laboratory · Engine airflow","https://tedb.ornl.gov/fotw/568/"],["Engine filters and abrasive wear · PubMed Central","https://pmc.ncbi.nlm.nih.gov/articles/PMC11242612/"]],
  fd:[["Materials · Gear oil contamination and wear","https://www.mdpi.com/1996-1944/14/22/7086"],["SAE · Water in automotive lubricants","https://saemobilus.sae.org/papers/monitoring-water-automotive-lubricants-fourier-transform-infrared-spectroscopy-2004-01-3050"]],
  bf:[["SAE · Water in brake fluid","https://saemobilus.sae.org/papers/analysis-water-content-brake-fluid-part-i-method-comparison-karl-fisher-titration-versus-refractive-index-973023"]],
  sp:[["SAE · Spark plug wear and misfires","https://saemobilus.sae.org/papers/high-fidelity-numerical-modeling-spark-plug-erosion-2019-01-0215"],["California Air Resources Board · Flashing check engine light","https://ww2.arb.ca.gov/resources/fact-sheets/board-diagnostic-ii-obd-ii-systems-fact-sheet/printable/print"]],
  co:[["SAE · Engine coolant protection","https://saemobilus.sae.org/standards/j814_201307-coolants-internal-combustion-engines"]],
  lb:[["NHTSA · Belts, batteries and lights","https://www.nhtsa.gov/summer-driving-tips"]],
  ti:[["Transport Canada · Riding on Air","https://tc.canada.ca/sites/default/files/migrated/tp2823e_2011.pdf#page=6"]],
  tr:[["USTMA · Tire repair basics","https://www.ustires.org/tire-care-safety/tire-repair-basics"]],
  bs:[["B.C. Vehicle Inspection Manual · Disc brakes","https://www.bclaws.gov.bc.ca/civix/document/id/mo/mo/m0214_2025#page=94"]],
  fm:[["B.C. Vehicle Inspection Manual · Disc brakes","https://www.bclaws.gov.bc.ca/civix/document/id/mo/mo/m0214_2025#page=94"],["Vermont DMV · Surface rust and pitting","https://legislature.vermont.gov/Documents/2026/Workgroups/House%20Transportation/Department%20of%20Motor%20Vehicles/W~Nick%20Hendry~Vermont%20Periodic%20Inspection%20Manual%20%28VPIM%29%202025%20Inspection%20Station%20Rusted%20Rotor%20Amendment~4-10-2025.pdf#page=1"],["Automotive Brake Systems · Rotor thickness","https://jameshalderman.com/wp-content/uploads/2020/09/brakes7_short_answer_ch_15.pdf#page=2"]]
 };
 serviceSources.al=serviceSources.st;
 serviceSources.ro=serviceSources.wa=serviceSources.wb;
 serviceSources.rd=serviceSources.fd;
 serviceSources.fb=serviceSources.rb=serviceSources.bs;
 serviceSources.fr=serviceSources.rm=serviceSources.rr=serviceSources.fm;
 function topic(target,key,l,year,model,library){
  lang=l;target.replaceChildren();
  const matches=ready&&library&&same(year,model);
  if(matches){
   const list=rules().filter(x=>terms[x.id]?.[3]?.split(",").includes(key));
   if(list.length){
    target.append(el("strong",ttl()));
    for(const x of list){
     target.append(note(terms[x.id][l]+" · "+cadence(x)));
     showComparison(target,x);
     if(x.id==="plug"&&row.plugReview)target.append(note(plugReview(x)));
    }
    cite(target,refs(row).slice(0,key==="sp"&&row.plugReview?2:1));
   }
  }
  if((key==="fd"||key==="rd")&&(!matches||localDiffApplies()))target.append(localDiff());
  if(key==="db"||key==="bt"){
   const box=el("details","","mx-evidence");
   box.append(el("summary",t("Drive belt inspection|傳動皮帶檢查|传动皮带检查")),note(beltNote()));
   cite(box,[["NHTSA · "+t("Belts and hoses|皮帶及喉管|皮带与软管"),"https://www.nhtsa.gov/sites/nhtsa.gov/files/documents/13631-summer_driving_tips_2018_050818_v2_tag.pdf#page=2"]]);
   target.append(box);
  }
  if(key==="ba"){
   const box=el("details","","mx-evidence");
   box.append(el("summary",t("How battery testing works|電池測試原理|蓄电池测试原理")),
    note(t("Compare the same test standard on the label and tester. CCA applies to a starting battery with a CCA rating. It does not measure the condition of a hybrid or EV traction battery.|標籤及測試儀須採用相同標準。CCA 適用於標有該額定值的起動電池，不能用來判斷混能車或電動車的動力電池狀況。|标签和测试仪须使用相同标准。CCA 适用于有该额定值的启动电池，不能用来判断混动或电动汽车的动力电池状况。")));
   cite(box,[["Virginia Tech · Kerley",studies.battery[1][0][1].replace("#page=14","#page=22")]]);target.append(box);
  }
  if(serviceSources[key]&&!studies[key]){
   const box=el("details","","mx-evidence");
   box.append(el("summary",t("Sources|參考資料|参考资料")));
   cite(box,serviceSources[key]);target.append(box);
  }
  if(studies[key]){
   const box=el("details","","mx-evidence");
   box.append(el("summary",t("Research and technical notes|研究及技術資料|研究和技术资料")),note(t(studies[key][0])));
   cite(box,researchRefs(key));target.append(box);
  }
  if(matches){
   const a=link(t("Return to my schedule|返回保養計劃|返回保养计划"),"#maintenance"+suffix(l));
   a.onclick=()=>{state.focus=key};
   target.append(a);
  }
 }
 function reset(){
  state.market="CA";
  for(const k of ["year","make","model","trim","engine","gear","drive","grade","km","start","focus"])state[k]="";
  clearRecords();state.show=false;row=null;
 }
 function clearRecords(){state.manual={};state.records={};state.flags={};ready=false}
 const unique=a=>[...new Set(a)];
 function pick(label,key,options,blank){
  const n=el("label",t(label)),s=el("select");
  s.setAttribute("aria-label",t(label));s.name=key;
  if(blank||!options.length){const a=el("option",blank||"—");a.value="";s.append(a)}
  for(const value of options){const a=el("option",key==="market"?t(regions[value]):key==="gear"?gearTitle(value):value);a.value=value;s.append(a)}
  s.value=state[key];s.disabled=options.length<1||(options.length===1&&!blank);
  s.onchange=()=>{
   const previous=state[key];state[key]=s.value;
   const keys=["market","year","make","model","trim","engine","gear","drive","grade"];
   for(const k of keys.slice(keys.indexOf(key)+1))state[k]="";
   if(key==="market"||key==="year"||(key==="make"||key==="model")&&previous){state.start="";state.km=""}
   clearRecords();state.show=false;
   build();root.querySelector?.('select[name="'+key+'"]')?.focus({preventScroll:true});
  };n.append(s);return n;
 }
 function field(label,key,val=""){
  const n=el("label",t(label)),input=el("input");
  input.type=key==="km"?"text":"month";input.value=val;input.autocomplete="off";
  if(key==="km"){input.placeholder=unit()==="mi"?t("Enter mi|輸入英里數|输入英里数"):t("Enter km|輸入公里數|输入公里数")}
  else{input.max=date(today());input.placeholder="YYYY-MM"}
  n.append(input);return [n,input];
 }
 // Native month pickers can still display decades outside their min/max.
 // Limit only the in-service date. A service record may be many years later.
 function firstOnRoad(){
  const year=el("select"),mo=el("select");
  const yLabel=t("Year|年份|年份"),mLabel=t("Month|月份|月份");
  const yBox=el("label",yLabel),mBox=el("label",mLabel);
  yBox.append(year);mBox.append(mo);
  year.name="roadYear";mo.name="roadMonth";
  year.setAttribute("aria-label",t("First on road · year (optional)|首次上路年份（選填）|首次上路年份（选填）"));mo.setAttribute("aria-label",t("First on road · month|首次上路月份|首次上路月份"));
  const add=(n,value,text)=>{const opt=el("option",text);opt.value=value;n.append(opt)};
  const [y0,m0]=state.start.split("-"),y=+state.year,now=today();
  const years=y?[y-1,y,y+1].filter(v=>v*12<=now).map(String):[];
  const choose=t("Select|請選擇|请选择");
  add(year,"",choose);for(const yr of years)add(year,yr,yr);
  year.disabled=!years.length;year.value=years.includes(y0)?y0:"";
  function fillMonths(preferred){
   mo.replaceChildren();add(mo,"",choose);mo.disabled=!year.value;
   const count=year.value?Math.min(12,now-12*Number(year.value)+1):0;
   const names=["January","February","March","April","May","June","July","August","September","October","November","December"];
   for(let i=1;i<=count;i++)add(mo,String(i).padStart(2,"0"),lang?i+"月":names[i-1]);
   mo.value=preferred&&+preferred<=count?preferred:"";
  }
  fillMonths(m0);
  const input={get value(){return year.value?year.value+(mo.value?"-"+mo.value:""):""}};
  year.onchange=()=>{fillMonths(mo.value);input.oninput()};
  mo.onchange=()=>input.oninput();
  return [yBox,mBox,input];
 }
 function read(k,d,rec=false){
  const raw=k.value,m=d.value;
  if(!/^\d{1,7}$/.test(raw))return null;
  const v=Number(raw),a=month(m);
  if(v>9999999||(rec&&v>+state.km)||((rec||m)&&(a==null||a>today()||a<(+row.year-1)*12||!rec&&a>=(+row.year+2)*12||rec&&state.start&&a<month(state.start))))return null;
  return {km:v,month:a};
 }
 const errors=()=>unit()==="mi"?t("Enter whole miles and a valid month within the vehicle’s history.|請輸入整數英里和有效年月。|请输入整数英里和有效年月。"):t("Enter whole kilometres and a valid month, no later than today. Check that the record fits the vehicle’s age and current mileage.|請輸入整數公里數和不晚於本月的有效月份，並核對車齡和目前里數。|请输入整数公里数和不晚于本月的有效月份，并核对车龄和当前里程。");
 function btn(txt,fn,cls=""){const b=el("button",t(txt),cls);b.type="button";b.onclick=fn;return b}
 const subhead=title=>el("h2",t(title));
 function refs(r){
  if(r.market)return r.sources.map((url,i)=>{
   let label=t("Service schedule|保養表|保养表");
   if(url===window.LaneMarket.manual(r.market,r.make))label=r.make==="Toyota"&&r.market==="CA"?
    t("Look up your exact schedule|查閱對應車型保養表|查阅对应车型保养表"):t("Owner resources|車主資料|车主资料");
   else if(r.chartNames?.[i])label=r.chartNames[i];
   else if(r.dealerGuide&&i===0)label=t("Dealer guidance|經銷商指引|经销商指引");
   else if(r.toyotaCycle==="general"&&i===1)label=t("Oil and brake fluid|機油和煞車油|机油和制动液");
   else if(r.scope==="brand")label=t("Service guidance|保養指引|保养指引");
   return [r.make+" · "+label,url];
  });
  return r.sources.map((url,i)=>[i?t("Additional source|補充資料|补充资料")+" "+i+" · "+url.split("/")[2]:(r.verified?t("Mazda schedule|Mazda 保養表|马自达保养表"):t("Mazda announcement|Mazda 公告|马自达公告"))+" · "+r.year+" "+r.model+(/#page=/.test(url)?" · PDF "+url.split("#page=")[1]:""),url])}
 function open(node,l,db){root=node;lang=l;data=db;rows=db.rows;build()}
 function coverageTitle(){
  if(row?.scope==="brand"&&row.make==="Toyota"&&profile?.visit&&Object.keys(profile).length===1)return "Visit timing only. Individual services are unverified.|僅有保養時間，尚未核實個別項目。|仅有保养时间，尚未核实个别项目。";
  if(row?.scope!=="specific"||!profile)return "";
  const services=new Set(Object.keys(profile).map(k=>k.replace(/Severe$/,"")));
  if(services.size!==1)return "";
  if(services.has("rotate"))return "Tire rotation only|僅限輪胎換位|仅限轮胎换位";
  if(services.has("visit"))return firstVisitOnly(profile.visit)?"First service only|僅限首次保養|仅限首次保养":"Service visits only|僅列保養到期時間|仅列保养到期时间";
  return "One verified service interval|已核實一項保養週期|已核实一项保养周期";
 }
 function scopeTitle(){
  if(!profile||row.scope==="manual")return "Use your owner’s manual|按車主手冊規劃|按车主手册规划";
  if(row.scope==="monitor")return "Follow your dashboard reminder|依照儀錶保養提示|按仪表保养提示";
  if(row.scope==="brand")return coverageTitle()||"General service reminders|一般保養提示|常规保养提醒";
  return coverageTitle()||"Time or distance, whichever comes first.|時間或里數，以先到者為準。|时间或里程，以先到者为准。";
 }
 function scopeNote(){
  if(!profile)return t("We’re still checking this schedule. Refer to the manual for your vehicle.|保養表仍在核對中，請查看車主手冊。|保养表仍在核对中，请查看车主手册。");
  if(row.scope==="manual")return t("Lane lists this vehicle but hasn’t verified its factory intervals. Enter your odometer and choose See my schedule to calculate dates and mileage using the intervals in your manual.|已找到車輛，但尚未核實原廠週期。請輸入里數並選「查看保養計劃」，便可按車主手冊的週期計算日期及里數。|已找到车辆，但尚未核实原厂周期。请输入里程并选“查看保养计划”，即可按车主手册的周期计算日期和里程。");
  if(row.advice)return t(row.advice);
  if(electric())return t("Some items depend on time, even when you rarely drive. Check your manual for equipment and driving conditions that affect service.|即使很少開車，也有按時間保養的項目。請核對手冊中的配備和使用條件。|即使很少开车，也有按时间保养的项目。请核对手册中的配置和使用条件。");
  return t("Short trips can leave fuel and moisture in engine oil. Even if you rarely drive, the calendar can reach a service limit before the odometer does.|經常短途行車，燃油和水分容易留在機油中。即使很少開車，也可能先到保養期限。|经常短途行驶，燃油和水分容易留在机油中。即使很少开车，也可能先到保养期限。");
 }
 function sourceInfo(wrap){
  const labels={manual:"Intervals from your manual|手冊週期|手册周期",brand:"General guidance from the manufacturer|車廠一般指引|厂家一般指引",specific:"Selected items from the manufacturer’s schedule|原廠保養表部分項目|原厂保养表部分项目",monitor:!Object.keys(profile).length||!["Honda","Acura"].includes(row.make)?"Dashboard service reminders|儀錶保養提示|仪表保养提示":"Maintenance Minder · time limits|保養提示系統 · 時間上限|保养提示系统 · 时间上限"};
  wrap.append(el("strong",t(row.dealerGuide?"General dealer guidance|經銷商一般指引|经销商一般指引":coverageTitle()||labels[row.scope])));
  if(row.pumpCheck)wrap.append(note(t("Only with the 2ZR-FAE engine, replace the brake booster vacuum pump at 200,000 km or 150 months. Confirm the engine code first.|僅配備 2ZR-FAE 引擎的車輛需在 200,000 公里或 150 個月更換煞車助力真空泵。請先核對引擎編號。|仅配备 2ZR-FAE 发动机的车辆需在 200,000 公里或 150 个月更换制动助力真空泵。请先核对发动机型号。")));
  if(row.scope==="manual")wrap.append(note(t("Lane hasn’t verified factory intervals for this vehicle. Add a repeating interval from your manual below.|Lane 尚未核實此車的原廠週期，請在下方加入手冊列明的定期保養項目。|Lane 尚未核实此车的原厂周期，请在下方添加手册列明的定期保养项目。")));
  else if(row.advice)wrap.append(note(t(row.advice)));
  if(row.emissions)wrap.append(note(t("Spark plugs depend on the emissions label. Check the guide for PZEV eligibility before using 150,000 mi instead of the regular 120,000 mi or 144 months.|火花塞週期視乎排放標籤。一般為 120,000 英里或 144 個月，使用 150,000 英里前請查證手冊的 PZEV 資格。|火花塞周期取决于排放标签。一般为 120,000 英里或 144 个月，使用 150,000 英里前请核对手册的 PZEV 资格。")));
  if(row.code){
   const help=el("details","","mx-edit");
   help.append(el("summary",t("What do the service codes mean?|保養代碼代表甚麼？|保养代码是什么意思？")),
    note(row.code==="A0"?t("A means change the oil. 0 adds the oil filter. 7 is brake fluid and 9 calls for brake service and inspections.|A 是更換機油，0 是更換機油及濾芯。7 是煞車油，9 是煞車保養及檢查。|A 是更换机油，0 是更换机油及滤芯。7 是制动液，9 是刹车保养和检查。"):t("A means change the oil. B includes the oil filter and checks such as the brakes.|A 是更換機油，B 另包括濾芯及煞車等檢查。|A 是更换机油，B 还包括滤芯和制动等检查。")),
    note(t("1 is tire rotation. 2 covers the engine and cabin filters and a belt check where fitted. 3 is transmission fluid. 4 covers spark plugs and related engine work. 5 is coolant and 6 is rear differential fluid where fitted. Check your exact codes in the manual.|1 是輪胎換位，2 為引擎及冷氣濾芯，以及皮帶檢查（如有）。3 為變速箱油，4 為火花塞等引擎保養，5 為冷卻液，6 為後差速器油（如有）。請按手冊核對。|1 是轮胎换位，2 为发动机及空调滤芯，以及皮带检查（如有）。3 为变速箱油，4 为火花塞等发动机保养，5 为冷却液，6 为后差速器油（如有）。请按手册核对。")));
   wrap.append(help);
  }
 }
 function custom(host){
  const box=el("details","","mx-edit mx-manual");
  const candidates=["visit","brakeService","brakeFluid","cabin","rotate","wipers","testBrake",...(electric()?["coolEV","hepa"]:["oil","air","cool","at","mt","transfer","rearDiff","frontDiff","timingBelt","fuelFilter",...(row.kind==="Diesel"?[]:["plug"])])];
  const ids=candidates.filter(id=>!profile[id]&&!state.manual[id]&&!(id==="oil"&&profile.oilLimit)).sort((a,b)=>terms[a][lang].localeCompare(terms[b][lang]));
  if(!ids.length)return;
  box.open=!Object.keys(profile).length&&!Object.keys(state.manual).length;
  const grid=el("div","","mx-fields"),pickService=el("label",t("Service|保養項目|保养项目"),"mx-wide"),sel=el("select");
  sel.name="extraService";pickService.append(sel);
  for(const id of ids){const opt=el("option",terms[id][lang]);opt.value=id;sel.append(opt)}
  sel.value=ids[0];
  const input=(title,name)=>{
   const label=el("label",title),v=el("input");
   v.name=name;label.append(v);wholeNumber(v,name==="extraMonths"?3:7,lang);grid.append(label);return v;
  };
  grid.append(pickService);
  const k=input(t("Distance|里數|里程")+" · "+unit(),"extraDistance"),m=input(t("Months|月數|月数"),"extraMonths");
  const alert=note("");alert.setAttribute("role","alert");
  grid.append(btn("Add interval|加入週期|添加周期",()=>{
   const raw=k.value,distance=Number(raw),age=Number(m.value);
   if(!ids.includes(sel.value)||!/^\d{0,7}$/.test(raw)||!/^\d{0,3}$/.test(m.value)||raw!==""&&!distance||m.value!==""&&!age||!(age||distance)){
    alert.textContent=t("Enter a positive distance or number of months.|請輸入有效里數或月數。|请输入有效里程或月数。");return;
   }
   const id=sel.value;state.manual[id]=[distance,age];paint(host);
   root.querySelector?.("#mx-"+id)?.focus();
  },"mx-run mx-wide"));
  box.append(el("summary",t("Add an interval from your manual|加入手冊的保養週期|添加手册中的保养周期")),
   note(t("Use a repeating interval. Fill in distance, months or both. Leave any limit your manual doesn’t specify blank.|請輸入重複保養的里數、月數或兩者。手冊沒有列明的限期請留空。|请输入重复保养的里程、月数或两者。手册没有列明的期限请留空。")),grid,alert);
  host.append(box);
 }
 // A VIN stays in the input until lookup. Only the vehicle pattern can
 // cross the network boundary. Never keep the serial, even in planner state.
 let version=0;
 const normalized=s=>String(s||"").toUpperCase().replace(/[^A-Z0-9]/g,"");
 const only=a=>a.length===1?a[0]:"";
 function vehiclePattern(raw){
  const vin=raw.trim().toUpperCase().replace(/[\s-]/g,"");
  if(!/^[A-HJ-NPR-Z0-9]{8}[0-9X][A-HJ-NPR-Z0-9]{8}$/.test(vin))return "";
  // 49 CFR 565.15, tables III and IV. Catch transcription errors locally.
  const weights=[8,7,6,5,4,3,2,10,0,9,8,7,6,5,4,3,2];
  const value=c=>/\d/.test(c)?c:"12345678123457923456789"["ABCDEFGHJKLMNPRSTUVWXYZ".indexOf(c)];
  const remainder=[...vin].reduce((sum,c,i)=>sum+Number(value(c))*weights[i],0)%11;
  return vin[8]===String(remainder===10?"X":remainder)?vin.slice(0,8)+"*"+vin.slice(9,11):"";
 }
 async function decodePattern(pattern){
  if(!/^[A-HJ-NPR-Z0-9]{8}\*[A-HJ-NPR-Z0-9]{2}$/.test(pattern))return null;
  const index="ABCDEFGHJKLMNPRSTVWXY123456789".indexOf(pattern[9]);
  if(index<0)return null;
  const yearCode=(/\d/.test(pattern[6])?1980:2010)+index;
  const response=await window.fetch("https://vpic.nhtsa.dot.gov/api/vehicles/decodevinvalues/"+pattern+"?format=json&modelyear="+yearCode,{
   credentials:"omit",referrerPolicy:"no-referrer",cache:"no-store",redirect:"error",
   signal:window.AbortSignal?.timeout?.(12000)
  });
  if(!response.ok)throw new Error("lookup");
  const v=(await response.json()).Results?.[0];
  const read=k=>typeof v?.[k]==="string"?v[k].trim().slice(0,90):"";
  const year=read("ModelYear"),make=read("Make"),model=read("Model");
  if(+year!==yearCode||!/^\d{4}$/.test(year)||!normalized(make)||!normalized(model)||
     !read("ErrorCode").split(/,\s*/).every(c=>["0","6"].includes(c)))return null;
  const drive=read("DriveType").match(/\b(AWD|4WD|FWD|RWD)\b/i)?.[1].toUpperCase();
  const electrification=read("ElectrificationLevel");
  const kind=/PHEV|plug.in hybrid/i.test(electrification)?"PHEV":/BEV|battery electric/i.test(electrification)?"BEV":/HEV|hybrid/i.test(electrification)?"HEV":"";
  return {year,make,model,trim:read("Trim"),drive,kind,speeds:Number(read("TransmissionSpeeds")),litres:Number(read("DisplacementL")),
   gear:window.LaneMarket.transmission(read("TransmissionStyle")),body:read("BodyClass")};
 }
 function matchTrim(options,v){
  if(!v?.trim||/[/,;|]|\bor\b/i.test(v.trim))return "";
  return only(options.filter(x=>normalized(x)===normalized(v.trim)||
   (v.drive&&normalized(x)===normalized(v.trim+" "+v.drive))));
 }
 function matchModel(pool,v){
  const base=s=>normalized(s.replace(/^Mazda(?=\s*\d)/i,""));
  const model=base(v.model),trim=normalized(v.trim);
  // Limit suffixes to known equipment descriptors. Never match a model
  // by prefix alone (Corolla vs Corolla Cross, CX-5 vs CX-50).
  const descriptor=/\b(?:AWD|4WD|2WD|FWD|RWD|4X4|[245]-?Door|[245]DR|Hybrid|HEV|PHEV|Plug-in Hybrid|Hatchback|Sedan|Stop\/Start)\b/gi;
  const candidates=pool.filter(r=>{
   const m=base(r.model.replace(descriptor,"").replace(/\(Prime\)/i,""));
   if(base(r.model)!==model&&m!==model&&!(trim&&m===model+trim))return false;
   if(v.drive&&r.drive&&r.drive!=="—"&&r.drive!==v.drive&&!([v.drive,r.drive].every(d=>["4WD","AWD"].includes(d))))return false;
   const canadaHybrid=r.market==="CA"&&r.make==="Toyota"&&!r.kind&&
    (/^Prius\b/.test(r.model)||r.year===2026&&/^RAV4 AWD\b/.test(r.model)&&r.gear==="AV");
   if(v.kind&&r.market&&(canadaHybrid?"HEV":r.kind||"")!==v.kind)return false;
   if(["auto","manual"].includes(v.gear)&&["auto","manual"].includes(window.LaneMarket.transmission(r.gear))&&window.LaneMarket.transmission(r.gear)!==v.gear)return false;
   if(/sedan/i.test(v.body)&&/5-door|hatchback/i.test(r.model))return false;
   if(/hatchback/i.test(v.body)&&/4-door|sedan/i.test(r.model))return false;
   const l=parseFloat(r.engine);
   return !v.litres||!l||Math.abs(l-v.litres)<0.11;
  });
  const models=unique(candidates.map(r=>r.model));
  // Some Canadian RAV4 rows differ only by stop/start equipment.
  // Select the base AWD row only when the decoded transmission and
  // trim resolve to the same Toyota chart for every such listing.
  if(model==="RAV4"&&v.speeds===8&&!v.kind&&["AWD","4WD"].includes(v.drive)){
   const awd=candidates.filter(r=>r.market==="CA"&&r.make==="Toyota"&&r.gear==="AS8"&&
    r.drive==="AWD"&&/^RAV4 AWD(?: \(Stop\/Start\))?$/.test(r.model));
   const ids=awd.map(r=>{
    const grade=matchTrim(window.LaneToyotaCA.grades(r),v);
    return grade&&window.LaneMarket.match({...r,grade}).toyotaMenu;
   });
   if(ids[0]&&unique(ids).length===1&&awd.some(r=>r.model==="RAV4 AWD")&&!(trim==="LE"&&models.includes("RAV4 AWD LE")))return "RAV4 AWD";
  }
  const explicit=trim&&!/[/,;|]/.test(v.trim)?models.filter(m=>base(m.replace(descriptor,""))===model+trim):[];
  return only(explicit)||only(models);
 }
 function vinPanel(fields,regional,years,v){
  const box=el("div","","mx-vin mx-wide"),label=el("label",t("VIN (optional)|車身號碼 VIN（選填）|车架号 VIN（选填）"));
  const input=el("input"),status=note(""),help=note(t("Look up a vehicle or enter it below. Only a partial VIN goes to NHTSA. The last six characters stay on your device.|可查詢車輛或在下方手動選擇。查詢只向美國 NHTSA 傳送部分車身號碼，末六位留在裝置上。|可查询车辆或在下方手动选择。查询只向美国 NHTSA 发送部分车架号，末六位留在设备上。"));
  input.name="vin";input.type="text";input.autocomplete="off";input.spellcheck=false;
  input.setAttribute("autocapitalize","characters");input.setAttribute("autocorrect","off");
  input.placeholder=t("17 characters|17 位英文字母及數字|17 位字母和数字");
  help.id="mx-vin-help";input.setAttribute("aria-describedby",help.id);
  label.append(input);status.setAttribute("role","status");status.tabIndex=-1;
  const lookup=btn("Look up VIN|查詢 VIN|查询 VIN",async()=>{
   if(lookup.disabled)return;
   const pattern=vehiclePattern(input.value);
   if(!pattern){
    status.textContent=t("Check all 17 characters. VINs don’t use I, O or Q. You can also choose your car below.|請核對全部 17 位，車身號碼不含 I、O 或 Q。也可在下方手動選擇。|请核对全部 17 位，车架号不含 I、O 或 Q。也可在下方手动选择。");
    input.focus();return;
   }
   const request=++version;
   input.value="";lookup.disabled=true;
   status.textContent=t("Looking up your vehicle…|正在查詢車輛…|正在查询车辆…");
   let result;
   try{result=await decodePattern(pattern)}
   catch{
    if(request===version)status.textContent=t("VIN lookup is unavailable. Try again or choose your vehicle below.|查詢暫時未能使用，請重試或在下方手動選擇。|查询暂时不可用，请重试或在下方手动选择。");
    return;
   }finally{if(request===version)lookup.disabled=false}
   if(request!==version)return;
   const year=result?.year,brands=Object.keys(regional[year]||{});
   if(state.market==="CA"&&rows.some(r=>String(r.year)===year))brands.push("Mazda");
   const make=only(unique(brands).filter(m=>normalized(m)===normalized(result?.make)));
   if(!result||!years.includes(year)||!make){
    status.textContent=(result?vinSummary(result)+" · ":"")+t("No match for this market. Check the original market or choose your vehicle below.|此市場找不到相符車輛，請核對原銷售市場或手動選擇。|此市场找不到匹配车辆，请核对原销售市场或手动选择。");
    return;
   }
   const market=state.market;
   reset();Object.assign(state,{market,year,make});build(result);
  },"mx-lookup");
  input.onkeydown=e=>{if(e.key==="Enter"){e.preventDefault();lookup.onclick()}};
  input.oninput=()=>{version++;lookup.disabled=false;status.textContent=""};
  box.append(label,lookup,help,status);fields.append(box);
  if(v){
   status.textContent=vinSummary(v)+" · "+(v.trim?t("Check the suggested trim and vehicle details below.|請核對建議版本及下方車輛資料。|请核对建议配置及下方车辆信息。"):t("Trim unavailable. Confirm your vehicle details below.|未能識別版本，請核對下方車輛資料。|无法识别配置，请核对下方车辆信息。"));
   status.focus();
  }
  return status;
 }
 function vinSummary(v){return [v.year,v.make,v.model,v.trim].filter(Boolean).join(" ")}
 function build(v=null){
  version++;
  const head=el("div","","mx-top"),title=el("h1",t("Your |你的|您的"));
  title.append(el("span",t("maintenance plan.|保養計劃|保养计划"),"accent"));
  head.append(el("p",t("North America  /  Maintenance planner|北美  /  保養計劃|北美  /  保养计划"),"lane-kicker"),title,note(t("Find the service milestones for your car. Add the month it first went on the road to check time as well as distance.|找出愛車的保養里程碑。填寫首次上路的年月，就能一併計算車齡和里數。|查看爱车的保养节点。填写首次上路的年月，就能同时计算车龄和里程。")));
  const layout=el("div","","mx-layout"),side=el("div","","mx-side"),fields=el("div","","mx-fields"),results=el("div","","mx-results");
  results.tabIndex=-1;results.id="mx-results";
  root.replaceChildren(head,layout);layout.append(side,results);
  const tools=el("div","","mx-tools");
  tools.append(subhead("Your vehicle|車輛資料|车辆信息"),btn("Reset|重設|重置",()=>{reset();build()},"mx-clear"));
  side.append(tools,fields);
  const directory=window.LaneVehicles||{};
  const markets=Object.keys(regions).filter(m=>m==="CA"||Object.keys(directory[m]||{}).length);
  const origin=pick("Original market|原銷售市場|原销售市场","market",markets,"");
  origin.className="mx-wide";fields.append(origin);
  const regional=directory[state.market]||{};
  const years=unique([...Object.keys(regional),...(state.market==="CA"?rows.map(r=>String(r.year)):[])]).sort().reverse();
  const vinStatus=vinPanel(fields,regional,years,v);
  const choose=t("Select|請選擇|请选择");
  if(!years.includes(state.year))state.year="";
  fields.append(pick("Model year|年份|年份","year",years,choose));
  const curated=state.market==="CA"?rows.filter(r=>String(r.year)===state.year):[];
  const makes=regional[state.year]||{},brands=unique([...Object.keys(makes),...(curated.length?["Mazda"]:[])]).sort((a,b)=>a.localeCompare(b,"en"));
  if(!brands.includes(state.make))state.make="";
  fields.append(pick("Make|品牌|品牌","make",brands,choose));
  const covered=state.make==="Mazda"?curated:[];
  const matchesCurated=m=>covered.some(r=>byModel(m.replace(/ (?:4WD|AWD|2WD|FWD|RWD|GT|Turbo|4-Door|5-Door|4DR|5DR|Sport)\b.*$/i,"").replace(/^Mazda(?=\d)/i,""))===byModel(r.model.replace(/^Mazda(?=\d)/i,"")));
  const imported=(makes[state.make]||[]).filter(([name])=>!matchesCurated(name)).map(([model,engine,gear,drive,kind])=>({
    market:state.market,make:state.make,year:Number(state.year),model,engine,gear,drive,kind,trim:""
  }));
  let pool=[...covered,...imported];
  const models=unique(pool.map(r=>r.model)).sort();
  if(v){
   state.model=matchModel(pool,v);
   if(!state.model)vinStatus.textContent=vinSummary(v)+" · "+t("Choose the matching model below. Confirm the trim before using the schedule.|請在下方選擇相符型號，並核對版本。|请在下方选择匹配车型，并核对配置。");
  }
  if(!models.includes(state.model)){
   const desired=state.model;
   state.model=models.find(m=>byModel(m)===byModel(desired))||"";
   if(state.make==="Mazda"&&/PHEV|Hybrid/.test(desired)){
    const target=pool.find(r=>r.model===state.model&&r.engine.includes(desired.split(" ").pop()));
    if(target)state.engine=target.engine;else state.model="";
   }
  }
  const modelChoice=pick("Model|型號|车型","model",models,choose);fields.append(modelChoice);
  pool=pool.filter(r=>r.model===state.model);
  const grades=r=>r.trim?r.trim.split(/,\s*(?![^()]*\))/).map(x=>x.trim()).filter(Boolean):[];
  const trims=unique(pool.flatMap(grades)).sort();
  if(v)state.trim=matchTrim(trims,v);
  if(trims.length)fields.append(pick("Trim|版本|配置","trim",trims,t("All trims|全部版本|全部配置")));else modelChoice.className="mx-wide";
  if(state.trim)pool=pool.filter(r=>grades(r).includes(state.trim));
  for(const [key,label] of [["engine","Engine / motor|引擎或電動機|发动机或电机"],["gear","Transmission|變速箱|变速箱"],["drive","Drivetrain|驅動方式|驱动方式"]]){
   const option=r=>(key==="gear"?window.LaneMarket.transmission(r.gear):r[key])||"—";
   const opts=pool.some(r=>r[key])?unique(pool.map(option)).sort():[];
   if(v)state[key]=key==="engine"?only(opts.filter(x=>Math.abs(parseFloat(x)-v.litres)<0.11)):v[key]||"";
   if(!opts.includes(state[key]))state[key]=opts.length===1?opts[0]:"";
   const n=pick(label,key,opts,opts.length>1?choose:"");
   if(key==="engine")n.className="mx-wide";
   if(opts.length||!state.model)fields.append(n);if(opts.length)pool=pool.filter(r=>option(r)===state[key]);
  }
  row=pool.length===1?pool[0]:sharedTransmission(pool);
  if(row?.market&&!row.grouped){
   const options=window.LaneToyotaCA?.grades(row)||[];
   if(v)state.grade=matchTrim(options,v);
   if(!options.includes(state.grade))state.grade="";
   if(options.length){
    const field=pick("Confirm trim (optional)|確認版本（選填）|确认配置（选填）","grade",options,t("Other or unsure|其他或不確定|其他或不确定"));
    field.className="mx-wide";fields.append(field);row.grade=state.grade;
   }
   Object.assign(row,window.LaneMarket.match(row));
  }
  profile=row?.rules||(row?.verified?data.profiles[row.profile]:null);
  comparisons=profile&&!row.grouped?window.LaneMarket.comparisons(row):{};
  const [odo,k]=field(unit()==="mi"?"Odometer · mi|里數 · mi|里程 · mi":"Odometer · km|里數 · km|里程 · km","km",state.km),[roadYear,roadMonth,d]=firstOnRoad();
  const road=el("div","","mx-road mx-wide");
  road.append(el("strong",t("First on road (optional)|首次上路日期（選填）|首次上路日期（选填）")),note(t("Leave both blank to plan by distance. Time-based service may be due sooner.|留空則只按里數規劃。按時間計算的保養可能更早到期。|留空则仅按里程规划。按时间计算的保养可能更早到期。")));
  odo.className="mx-wide";fields.append(odo,road,roadYear,roadMonth);
  const alert=note("");alert.setAttribute("role","alert");
  const show=()=>{
   if(!profile)return;
   if(d.value&&d.value.length===4){alert.textContent=t("Choose the month the vehicle first went on the road, or clear the year.|請選擇首次上路的月份，或清除年份。|请选择首次上路的月份，或清除年份。");return}
   const values=read(k,d);
   if(!values){alert.textContent=errors();return}
   state.km=String(values.km);state.start=d.value;state.show=ready=true;
   alert.textContent="";paint(results);results.focus({preventScroll:true});results.scrollIntoView?.({block:"start"});
  };
  const go=btn("See my schedule|查看保養計劃|查看保养计划",show,"mx-run");go.disabled=!profile;
  const edited=()=>{alert.textContent="";state.km=k.value;state.start=d.value;state.show=ready=false;state.records={};intro()};
  k.oninput=d.oninput=edited;
  wholeNumber(k,7,lang);
  k.onkeydown=ev=>{if(ev.key==="Enter")show()};
  if(profile)options(side);
  side.append(alert,go,note(t("Check the engine, transmission and drivetrain. Reloading clears this plan.|請核對引擎、變速箱和驅動方式。重新載入即清除計劃。|请核对发动机、变速箱和驱动方式。重新加载即清除计划。")));
  function intro(){
   const hero=el("div","","mx-note");
   hero.append(el("div",row?ttl():t(regions[state.market])+" · "+years.at(-1)+" – "+years[0],"mx-tag"),
    subhead(row?scopeTitle():"Time or distance, whichever comes first.|時間或里數，以先到者為準。|时间或里程，以先到者为准。"),
    note(row?scopeNote():t("Choose where your car was first sold, then its year and make. Even a car that’s rarely driven can reach a service date before it reaches the mileage limit.|請先選擇愛車最初銷售的市場，再選年份和品牌。即使很少開車，也可能先到保養期限。|请先选择爱车最初销售的市场，再选年份和品牌。即使很少开车，也可能先到保养期限。")));
   if(!row&&pool.length>1&&state.drive&&state.gear&&state.engine)hero.append(note(t("Choose a trim to match the brake equipment.|請選擇版本以核對煞車配備。|请选择配置以核对制动设备。")));
   results.replaceChildren(hero);
   if(row)cite(results,refs(row));
   results.append(note(t("Vehicle listings and service schedules come from different sources. Coverage varies by year and configuration. Check your manual for the full list of work.|車型資料與保養表來自不同來源，涵蓋範圍視年份及配置而定。完整保養項目請參閱車主手冊。|车型数据与保养表来自不同来源，覆盖范围取决于年份和配置。完整保养项目请查看车主手册。")));
   if(directory[state.market])cite(results,[[t("Vehicle data · |車型資料 · |车型数据 · ")+window.LaneMarket.sources[state.market][0],window.LaneMarket.sources[state.market][1]]]);
   extras(results);
  }
  if(state.show&&profile){ready=true;paint(results)}else intro();
 }
 function options(side){
  const flags=state.flags;
  function check(name,label){
   const lab=el("label","","mx-check"),c=el("input");c.type="checkbox";c.checked=!!flags[name];c.name=name;
   c.onchange=()=>{flags[name]=c.checked;build();root.querySelector?.('input[name="'+name+'"]')?.focus({preventScroll:true})};
   lab.append(c,el("span",t(label)));side.append(lab);
  }
  if(row.tesla==="cybertruck")check("hepaSevere","Driving off-road or on dirt roads|越野或泥路行駛|越野或土路行驶");
  if(profile.oilSevere)check("oilSevere",!row.market&&row.visits?
   ("Long idling, low speeds, mostly unpaved "+(profile.brakeFluidSevere?"or dusty ":"")+"roads, or mountain / uphill driving|長時間怠速、低速、主要行駛未鋪裝路面"+(profile.brakeFluidSevere?"或多塵路段":"")+"、山路或上坡|长时间怠速、低速、主要行驶未铺装路面"+(profile.brakeFluidSevere?"或多尘路段":"")+"、山路或上坡") : row.model==="B-Series"?
   "Special use such as frequent cold trips under 16 km below freezing, towing, off-road, heavy dust, hot stop-and-go traffic or long idling. Check Schedule 2 for other items.|特殊用途，例如冰點下經常行駛不足 16 公里、拖車、越野、多塵、炎熱塞車或長時間怠速。其他項目請參閱表二。|特殊用途，例如冰点下经常行驶不足 16 公里、拖车、越野、多尘、炎热拥堵或长时间怠速。其他项目请查表二。":
   "My driving meets the severe oil service conditions in the linked manual.|我的用車情況符合手冊所列的嚴苛換油條件。|我的用车情况符合手册所列的严苛换油条件。");
  if(profile.brakeFluidSevere&&row.market&&row.make!=="Mazda"){
   check("brakeFluidSevere",row.brakeHumidity?
    "High humidity or mountain driving|高濕度或山區行駛|高湿度或山区行驶":
    "My driving meets the shorter brake fluid interval in the linked manual.|行車情況符合手冊列出的較短煞車油週期。|行车情况符合手册列出的较短制动液周期。");
  }else if(profile.brakeFluidSevere){
   check("brakeFluidSevere","Heavy brake use or extremely humid climate|頻繁重煞或氣候極潮濕|频繁重刹或气候极潮湿");
   check("beltSevere","Belt inspection under severe driving, including short trips, extreme heat, prolonged cold or heavy rain|嚴苛行車皮帶檢查，包括短途、酷熱、長期寒冷或大雨|严苛驾驶皮带检查，包括短途、酷热、长期寒冷或大雨");
   check("airSevere","Mainly dusty or unpaved roads|主要駛經多塵或未鋪裝路面|主要驶经多尘或未铺装路面");
   if(row.year===2027)check("short","Regular trips too short for engine warm-up|經常在引擎暖機前結束行程|行程经常短到发动机未充分预热");
  }
  if(profile.atLoad)check("load","Heavy loads such as a trailer, camper or roof carrier|經常拖車、拖露營車或用車頂行李架載重|经常拖车、拖房车或用车顶行李架载重");
  if(profile.plugSevere)check("plugSevere",row.model==="MPV"?"Towing, frequent short trips, long idling, low speeds, prolonged cold or high humidity|拖車、經常短途、長時間怠速、低速、長期寒冷或極潮濕|拖车、经常短途、长时间怠速、低速、长期寒冷或极潮湿":"Frequent short trips, extended idling or low speeds, prolonged cold or very humid driving|經常短途、長時間怠速或低速、長期寒冷或非常潮濕的環境|经常短途、长时间怠速或低速、长期寒冷或非常潮湿的环境");
  if(profile.rearDiffSevere)check("rearDiffSevere",/speed6/i.test(row.model)?
   "Mainly dusty, sandy or wet roads, long idling or low speeds, or repeated trips under 16 km|主要在多塵、沙地或潮濕路面行駛，長時間怠速、低速或經常行駛不足 16 公里|主要在多尘、沙地或潮湿路面行驶，长时间怠速、低速或经常行驶不足 16 公里":
   "Mainly towing or roof loads, dust, sand, wet roads, long idling or low speeds, or repeated trips under 16 km|經常拖車或車頂載物、多塵、沙地、濕路、長時間怠速或低速、重複短途不足 16 公里|经常拖车或车顶载物、多尘、沙地、湿路、长时间怠速或低速、重复短途不足 16 公里");
  if(profile.oilE85)check("oilE85","E85 at least half the time|最少一半時間用 E85|至少一半时间用 E85");
  if(profile.brakeFluidElectric)check("brakeFluidElectric","Electric brake booster confirmed|已確認配備電動煞車助力器|已确认配备电动制动助力器");
  if(profile.coolOther||profile.coolGreen){
   const lab=el("label",t("Coolant specification · check cap / manual|冷卻液規格 · 核對水箱蓋及手冊|冷却液规格 · 核对水箱盖及手册"),"mx-cool"),sel=el("select");
   for(const [value,label] of [["",t("Check specification|待確認|待确认")],["cool",profile.coolGreen?t("Yellow|黃色|黄色"):"FL-22"],["other",profile.coolGreen?t("Green|綠色|绿色"):t("Other|其他|其他")]]){let opt=el("option",label);opt.value=value;sel.append(opt)}
   sel.value=flags.cool||"";sel.onchange=()=>{flags.cool=sel.value;delete state.records.cool;build()};lab.append(sel);side.append(lab);
  }
 }
 function rules(){
  const f={...state.flags},p=profile,all=[];
  if(f.short||f.airSevere)f.oilSevere=true;
  if(!row||!p)return all;
  for(const [id,val] of Object.entries(p)){
   if(!terms[id]||id==="cool"&&(p.coolOther||p.coolGreen)&&!f.cool)continue;
   if(id==="air"&&f.airSevere)continue;
   let interval=val,visits=row.visits?.[id];
   if(id==="beltCheck"&&(!row.market||row.make==="Mazda")&&p.brakeFluidSevere&&(f.beltSevere||f.oilSevere)){interval=[16000,12];visits=1}
   if(id==="brakeFluid"&&f.brakeFluidSevere||id==="oil"&&f.oilSevere)visits=0;
   if(id==="cool"&&f.cool==="other")interval=p.coolOther||p.coolGreen;
   if(f[id+"Severe"]&&p[id+"Severe"])interval=p[id+"Severe"];
   if(id==="oil"&&f.oilE85)interval=p.oilE85;
   all.push({id,rule:interval,visits,marks:interval===val?row.marks?.[id]:undefined});
  }
  if(f.load)for(const id of ["at","frontDiff","rearDiff"])if(p[id+"Load"])all.push({id,rule:p[id+"Load"]});
  if(p.brakeFluidElectric&&f.brakeFluidElectric)all.push({id:"brakeFluid",rule:p.brakeFluidElectric});
  if(p.rearDiffSevere&&!p.rearDiff&&f.rearDiffSevere)all.push({id:"rearDiff",rule:p.rearDiffSevere});
  for(const [id,v] of Object.entries(row.visits||{}))if(!p[id]&&terms[id])all.push({id,rule:[0,0],visits:v});
  for(const [id,rule] of Object.entries(state.manual))if(!p[id])all.push({id,rule,manual:true});
  return all;
 }
 function beltNote(){
  return t("Rubber ages even when the car sits. Have the belt checked for cracks, fraying and worn ribs, even at low mileage. Replace it if inspection shows damage or excessive wear.|即使車輛停放不用，皮帶橡膠仍會老化。里數少也應檢查皮帶有否龜裂、起毛或凸紋磨損。如有損壞或過度磨損，便應更換。|即使车辆停放不用，皮带橡胶仍会老化。里程少也应检查皮带是否开裂、起毛或凸筋磨损。如有损坏或过度磨损，就应更换。");
 }
 // Comparative values are informational only. Never feed them into calc or history.
 function comparison(x){
  if(x.manual||x.visits||profile[x.id]!==x.rule||state.flags[x.id+"Severe"]||
    x.id==="oil"&&(state.flags.short||state.flags.airSevere||state.flags.oilE85))return;
  return comparisons[x.id];
 }
 function regionLabel(country,flex){
  return t(regions[country])+(flex?t(" (Schedule 1)|（表一）|（表一）"):"");
 }
 function showComparison(parent,x){
  const other=comparison(x);if(!other)return;
  const wrap=el("div","","mx-regional");
  const title=regionLabel(other.market,other.flex);
  const u=other.market==="US"?"mi":"km";
  const alt=other.marks?tableLabel(other.marks,u):interval(other.rule,u);
  wrap.append(link(title,other.source,true),el("span",alt));
  if(x.id==="oil"&&(other.flex||row.flexible)){
   wrap.append(el("small",t("Mazda lists Canada under Schedule 2. In the US, frequent short trips or prolonged cold can also call for Schedule 2. Follow an earlier oil reminder.|Mazda 指定加拿大車輛使用表二。在美國，經常短途行駛或長期處於低溫亦可能需要按表二保養。如換油提示較早出現，請提早換油。|马自达指定加拿大车辆使用表二。在美国，经常短途行驶或长期处于低温也可能需要按表二保养。如果换油提示提前出现，请提前换油。")));
  }
  parent.append(wrap);
 }
 function tableLabel(marks,u=unit()){
  return t("From new · |新車起計 · |从新车起算 · ")+marks.map(([km,mo])=>pair(km,mo,u)).join(" · ");
 }
 function cadence(x){
  if(x.marks)return (comparison(x)?regionLabel(state.market,row.flexible)+" · ":"")+tableLabel(x.marks);
  const count=x.visits;
  const info=count?(lang?t("Every |每 |每 ")+count+t(" visits| 次定期保養| 次定期保养"):count===1?"Each scheduled visit":"Every "+(count===2?"second":count===3?"third":"fourth")+" scheduled visit"):"";
  let schedule=interval(x.rule);
  if(x.id==="beltCheck"){
   const [km,mo]=x.rule;
   if(mo&&km&&x.rule.length===2)schedule=t("Every |每 |每 ")+months(mo)+or()+fmt(km)+t(", whichever comes first.|，以先到者為準。|，以先到者为准。");
   else if(km&&!row.market)schedule=t("Mazda inspection interval · |Mazda 檢查週期 · |马自达检查周期 · ")+schedule;
  }
  return (comparison(x)?regionLabel(state.market,row.flexible)+" · ":"")+[info,x.rule[0]||x.rule[1]?(info?t("Limit · |上限 · |上限 · "):"")+schedule:""].filter(Boolean).join("  ·  ");
 }
 const formatted=(km,when)=>[km!=null?fmt(km):"",when!=null?date(when):""].filter(Boolean).join(or());
 function history(x,host){
  const box=el("details","","mx-edit"),id=x.id,rec=state.records[id];
  const action=id==="beltCheck"?(rec?t("Edit last inspection|更新上次檢查|更新上次检查"):t("Add last inspection|加入上次檢查|添加上次检查")):
   rec?t("Edit last service|更新上次保養|更新上次保养"):t("Add last service|加入上次保養|添加上次保养");
  box.append(el("summary",action));
  const grid=el("div","","mx-fields"),[a,k]=field(unit()==="mi"?"Miles|英里|英里":"Kilometres|公里|公里","km",rec?String(rec.km):""),[b,d]=field("Month|年月|年月","start",rec?date(rec.month):"");
  const alert=note("");alert.setAttribute("role","alert");
  wholeNumber(k,7,lang);
  d.min=state.start||(+row.year-1)+"-01";
  const change=v=>{if(!v)delete state.records[id];else state.records[id]=v;paint(host);root.querySelector?.("#mx-"+id)?.focus({preventScroll:true})};
  grid.append(a,b,btn("Apply|套用|应用",()=>{const v=read(k,d,true);if(!v){alert.textContent=errors();return}change(v)},"mx-run"));
  if(rec)grid.append(btn("Remove|移除|移除",()=>change(null)));
  box.append(grid,alert);return box;
 }
 // Fold routine checks into the visit without giving them all the oil interval.
 const inspections=new Set(["brakes","drumCheck","fluidCheck","beltCheck","batteryCheck","steering","suspension",
  "brakeLines","boots","exhaust","emissions","fuelLines","hinges","body","locks","tires","airCheck","coolantCheck",
  "lights","kit","bolts","washer","booster","atCheck","frontDiffCheck","rearDiffCheck","valveCheck","powerLevel",
  "cabinCheck","hvCheck","heaterCheck","clutchCheck","shiftCheck","evCoolCheck","evGearCheck","brakeMeasure","mtCheck","cooling","parking","lugs","pcvCheck","shield"]);
 function included(checks,host,rotation){
  const wrap=el("div","","mx-included"),details=el("details");
  const belt=checks.find(x=>x.id==="beltCheck");
  const title=t("What’s included|保養包括哪些項目|保养包含哪些项目");
  const groups=new Map(),different=[];
  const frequencyOf=x=>x.rule[1]||Infinity;
  for(const x of checks.slice().sort((a,b)=>frequencyOf(a)-frequencyOf(b)||a.rule[0]-b.rule[0])){
   if(x===belt)continue;
   if(comparison(x)){different.push(x);continue}
   const group=cadence(x);
   if(!groups.has(group))groups.set(group,[]);
   const name=terms[x.id][lang].replace(/^(?:Inspect |Check |檢查|检查)/,"");
   groups.get(group).push(lang?name:name[0].toUpperCase()+name.slice(1));
  }
  const focus=checks.some(x=>terms[x.id][3]?.split(",").includes(state.focus));
  details.open=Boolean(focus||state.records.beltCheck);
  details.append(el("summary",title));
  for(const [frequency,names] of groups){
   const block=el("div","","mx-checks");
   block.append(el("strong",frequency),note(names.join(lang?"、":" · ")));details.append(block);
  }
  for(const x of different){
   const block=el("div","","mx-checks");
   block.append(el("strong",terms[x.id][lang]),note(cadence(x)));
   showComparison(block,x);details.append(block);
  }
  if(!rotation&&!row.code)details.append(note(t("Tire rotation depends on wear and whether the tire setup allows it.|視乎輪胎磨損及輪胎配置是否適合，決定是否換位。|根据轮胎磨损情况及轮胎配置是否合适，决定是否换位。")));
  if(belt){
   const b=el("div","","mx-checks");b.id="mx-beltCheck";b.tabIndex=-1;
   const mark=(when,km)=>[when!=null?date(when):"",km!=null?fmt(km):""].filter(Boolean).join(or());
   const when=belt.review?mark(belt.lastMonth,belt.lastKm):mark(belt.dueDate,belt.dueKm);
   const name=t("Drive belt|傳動皮帶|传动皮带");
   const status=belt.review?t("Verify the last inspection|核對上次檢查|核对上次检查"):
    belt.due?t("Inspection due|到期檢查|到期检查"):t("Next inspection|下次檢查|下次检查");
   const timing=name+" · "+status+" · "+when;
   if(when&&(belt.review||belt.due||belt.soon))wrap.append(el("p",timing,belt.due?"mx-alert":"mx-reminder"));
   b.append(el("strong",name+" · "+cadence(belt)));
   showComparison(b,belt);b.append(note(beltNote()));
   if(when&&!belt.review&&!belt.due&&!belt.soon)b.append(note(timing));
   if(belt.rule[0]||belt.rule[1])b.append(history(belt,host));
   b.append(link(t("How the belt works|傳動皮帶原理|传动皮带原理"),"#services-"+(state.focus==="bt"?"bt":"db")+suffix(lang)));
   details.append(b);
  }
  wrap.append(details);return wrap;
 }
 // Reference points from new. Do not treat an odometer reading as evidence
 // that any work was completed. A recorded job uses its own clock below.
 function toyotaVisits(host,reading,start,now){
  const mode=row.toyotaCycle;
  if(!mode)return;
  const ageOnly=mode==="age",ev=mode==="electric",classic=mode==="classic";
  const block=el("section","","mx-visits");
  block.id="mx-toyota-visits";
  block.append(subhead(mode==="general"?"Typical visits by mileage|一般里數保養項目|一般里程保养项目":ageOnly?"Service by vehicle age|按車齡保養|按车龄保养":"Visits by mileage|按里數保養|按里程保养"));
  if(ageOnly&&start==null){
   block.append(note(t("Enter the first month on the road to locate your visit. Toyota lists these jobs by month.|請輸入首次上路年月以查看按月計算的保養項目。|请输入首次上路年月以查看按月计算的保养项目。")));
   host.append(block);return;
  }
  const recorded=Object.keys(state.records).some(k=>profile[k]);
  block.append(note(t(recorded?
    "Original schedule for reference. Your recorded work changes the individual dates and distances below.|以下為新車起的參考保養表。你已記錄的項目按下方個別期限計算。|以下是从新车起算的参考保养表。已记录的项目按下方各自的期限计算。":
    "Compare these milestones from new with your receipts. A service can come earlier by time or distance.|以下由新車起計，請核對單據。時間或里數先到便應保養。|以下从新车起算，请核对单据。时间或里程先到即应保养。")));
  const axis=ageOnly?1:0,step=profile.visit[axis],value=ageOnly?now-start:reading;
  const before=Math.floor(value/step),first=Math.max(1,before);
  const rowAt=(n,calendarMode=false,typical=false)=>{
   const idx=calendarMode?1:axis,mark=n*profile.visit[idx];
   const includes=id=>{
    if(typical&&!["rotate","oil","steering","brakeMeasure"].includes(id))return false;
    if(row.marks?.[id])return row.marks[id].some(p=>p[idx]===mark);
    const rule=profile[id],limit=rule?.[idx],again=rule?.[idx+2]??limit;
    return !!limit&&(mark===limit||mark>limit&&!!again&&(mark-limit)%again===0);
   };
   const wrap=el("div","","mx-visit");
   const exact=mark===(idx?now-start:reading);
   const status=exact?t("At this milestone|本次里程碑|当前节点"):calendarMode?t("By age|按車齡|按车龄"):mark<value?t("Check records|核對紀錄|核对记录"):n===before+1?t("Next|下一次|下一次"):t("Later|之後|之后");
   const heading=el("div","","mx-visit-head");
   const when=idx?months(mark)+" · "+date(start+mark):fmt(mark);
   const type=classic||mode==="ce"||mode==="yaris"?(n>=4&&n%2===0?t("Maintenance service|全面保養|全面保养"):t("Oil service|換油保養|换油保养")):
    (ev?t("e-Maintenance #|電動車保養 #|电动车保养 #"):mode==="gr86"||mode==="grCorolla"||mode==="yaris20"?t("Maintenance #|保養 #|保养 #"):t("Service #|保養 #|保养 #"))+(n%2?1:mode==="grCorolla"||n%4?2:3);
   heading.append(el("span",status,"mx-tag"),el("strong",when),el("span",type));
   const body=el("div"),jobs=[];
   for(const key of ["oil","rotate","cabin","air","brakeService","brakeMaintenance","brakeFluid","propService","shaftBolts","transfer","cvNuts","hvFilter","plug","fuelFilter","cool","inverter","at","mt","rearDiff","frontDiff","timingBelt"]){
    if(!includes(key))continue;
    jobs.push(key==="rotate"?t("Rotate compatible tires|為相容輪胎換位|为相容轮胎换位"):key==="hvFilter"?t("Clean battery intake filter if fitted|清潔電池進氣濾網（如有）|清洁电池进气滤网（如有）"):terms[key][lang]);
   }
   if(jobs.length)body.append(el("strong",jobs.join(" · ")));
   const tasks=[];
   if(mode==="ce"||mode==="yaris"){
    if(includes("heaterCheck"))tasks.push(terms.heaterCheck[lang]+(lang?"。":"."));
    if(n>=4&&n%2===0)tasks.push(t("Check Toyota’s list of inspections for this visit.|請核對 Toyota 本次保養的檢查項目。|请核对 Toyota 本次保养的检查项目。"));
   }else if(classic){
    tasks.push(t("Check fluids, lights, tires and the engine air filter. Rotate tires as needed.|檢查油液、車燈、輪胎及引擎空氣濾芯，按需換位。|检查油液、车灯、轮胎和发动机空气滤芯，按需换位。"));
    if(includes("brakes"))tasks.push(t("Inspect brakes, steering, suspension, belts and exhaust.|檢查煞車、轉向、懸掛、皮帶和排氣系統。|检查制动、转向、悬架、皮带和排气系统。"));
   }else{
    tasks.push(t("Check brakes, tire wear and fluid levels.|檢查煞車、輪胎磨損及油液量。|检查制动、轮胎磨损和油液量。"));
    if(!ev)tasks.push(t("Inspect engine and cabin air filters.|檢查引擎及冷氣濾芯。|检查发动机和空调滤芯。"));
    else if(!includes("cabin"))tasks.push(t("Inspect the cabin filter.|檢查冷氣濾芯。|检查空调滤芯。"));
    if(includes("hvCheck")&&!includes("hvFilter"))tasks.push(t("Check the battery intake filter if fitted. Clean as needed.|如有電池進氣濾網，檢查並按需清潔。|如有电池进气滤网，检查并按需清洁。"));
    if(includes("steering"))tasks.push(t("Inspect steering and suspension.|檢查轉向及懸掛。|检查转向和悬架。"));
    if(includes("brakeMeasure"))tasks.push(t("Measure brake wear and test the 12 V battery.|量度煞車部件磨損並測試 12 V 電池。|测量制动部件磨损并测试 12 V 电池。"));
    for(const key of ["evCoolCheck","evGearCheck","clutchCheck","shiftCheck","heaterCheck"]){
     if(includes(key))tasks.push(terms[key][lang]+(lang?"。":"."));
    }
   }
   if(!typical&&row.toyotaMenu===2155&&mark===200000)tasks.push(t("Inspect the vacuum pump.|檢查真空泵。|检查真空泵。"));
   if(tasks.length)body.append(note(tasks.join(lang?"":" ")));
   wrap.append(heading,body);return wrap;
  };
  const limit=row.toyotaEnd?Math.floor(row.toyotaEnd/step):Infinity;
  if(first<=limit)block.append(rowAt(first));
  if(first+1<=limit)block.append(rowAt(first+1));
  if(first+3>limit)block.append(note(t("This menu ends at |此保養表截至 |此保养表截至 ")+(ageOnly?months(row.toyotaEnd):fmt(row.toyotaEnd))+t(". Check Toyota’s current menu for later visits.|。後續保養請查閱 Toyota 最新保養表。|。后续保养请查阅 Toyota 最新保养表。")));
  if(row.rav&&first+1>limit){
   block.append(subhead("Typical visits beyond this chart|此表以後的一般保養|此表之后的常规保养"),
    note(t("These are general Toyota Canada reminders. Confirm extra work for your trim, including fluid changes, in the official schedule.|以下為加拿大 Toyota 一般提示。請在原廠保養表核對版本相關的額外工作，包括油液更換。|以下为加拿大 Toyota 一般提示。请在原厂保养表核对配置相关的额外工作，包括油液更换。")));
   if(first>limit)block.append(rowAt(first,false,true));
   block.append(rowAt(first+1,false,true),link(t("Toyota Canada · Service overview|加拿大 Toyota · 保養簡介|加拿大 Toyota · 保养简介"),"https://www.toyota.ca/en/connect/2020/schedule-service-appointment/",true));
  }
  // Time and distance are independent. Do not pretend that the distance in
  // a generated PDF implies the same number of months for a low-mileage car.
  if(!ageOnly&&start!=null&&(classic||mode==="general")){
   const n=Math.floor((now-start)/6);
   if(n>0&&n!==first&&n!==first+1)block.append(rowAt(n,true));
  }
  const more=el("details");
  if(first+2<=limit){
   more.append(el("summary",t("Show the following visits|查看後續保養|查看后续保养")),rowAt(first+2));
   if(first+3<=limit)more.append(rowAt(first+3));
   block.append(more);
  }
  host.append(block);
 }
 function paint(host){
  const list=rules(),now=today(),start=month(state.start),km=+state.km;
  const all=list.map(x=>({...x,...calc(x.rule,km,start,now,state.records[x.id],x.marks)}));
  const core=all.find(x=>!x.manual&&["visit","oil","oilLimit"].includes(x.id))||all.find(x=>x.id==="brakes");
  const plugs=all.find(x=>x.id==="plug");
  if(plugs&&row.plugReview&&start!=null&&!state.records.plug&&!plugs.review&&
     now>=start+row.plugReview-6)plugs.soon=true;
  const cleanBrakes=row.note?.startsWith("Mazda Canada also lists cleaning")&&!profile.brakeService;
  const checks=all.filter(x=>inspections.has(x.id)&&!(cleanBrakes&&x.id==="brakes"));
  const entries=all.filter(x=>x===core||!checks.includes(x));
  const top=el("div","","mx-report"),bar=el("div","","mx-tabs");
  top.append(el("p",fmt(km)+"  ·  "+date(now),"mx-tag"),el("h2",[row.year,row.make,row.model].filter(Boolean).join(" ")),note([row.engine,gearName(row.gear),row.drive,state.trim||row.trim,row.grade].filter(Boolean).join(" · ")));
  const notice=el("aside","","mx-disclaimer");
  notice.append(el("strong",t("For reference only|僅供參考|仅供参考")),note(t("This plan is based on the information you provided. Confirm the intervals for your vehicle and driving conditions in the manufacturer’s maintenance guide or with an authorized dealer. If they differ, follow the manufacturer’s instructions.|本計劃按你提供的資料編製。請查閱原廠保養手冊或向授權經銷商核對適用於你的車輛及駕駛環境的保養週期。如有差異，以原廠指引為準。|本计划根据您提供的信息编制。请查阅厂家保养手册或向授权经销商核对适用于您的车辆及驾驶环境的保养周期。如有差异，以厂家指引为准。")));
  if(start==null)notice.append(note(t("No first-on-road date was entered. This plan can’t calculate deadlines from the vehicle’s age. Time-based service may be due sooner.|未填首次上路日期，無法按車齡計算期限。按時間計算的保養可能更早到期。|未填首次上路日期，无法按车龄计算期限。按时间计算的保养可能更早到期。")));
  top.append(notice);
  if(row.market)sourceInfo(top);
  toyotaVisits(top,km,start,now);
  cite(top,refs(row));
  if(list.some(x=>x.marks))top.append(note(t("These milestones are measured from new. Check your records at each distance or date, whichever comes first. Follow an earlier service reminder.|以下里程碑從新車起計。里數或日期以先到者為準，請核對紀錄。如車輛提早提示保養，請依提示處理。|以下里程碑从新车起算。里程或日期以先到者为准，请核对记录。如车辆提前提示保养，请按提示处理。")));
  else if(list.length)top.append(note(t("Use the earlier limit and follow an earlier service reminder. Compare past milestones with receipts. Add a completed service below to calculate from that visit.|以先到的期限為準，若車輛提早提示請遵照提示。請用單據核對過往里程碑，填入已完成的保養以重新計算。|以先到的期限为准，若车辆提前提示请遵照提示。请用单据核对以往的保养节点，填入已完成的保养重新计算。")));
  if(row.note)top.append(note(localNote(row.note)));
  if(row.visits)top.append(note(t("Count scheduled visits on your service records. The distance and date limits are the latest points. The visit may come sooner.|請按保養紀錄核對次數。里數和時間是上限，指定保養次數可能更早到達。|请按保养记录核对次数。里程和时间是上限，指定保养次数可能更早到达。")));
  if(row.model==="B-Series")top.append(note(t("For special use, check the truck’s Schedule 2 grid for item-specific changes and the 200-hour idling rule. Only the oil mileage and time override is applied here.|特殊用途請核對表二的各項要求及長時間怠速的 200 小時限制。本頁只調整機油里數及時間。|特殊用途请核对表二的各项要求及长时间怠速的 200 小时限制。本页只调整机油里程和时间。")));
  const special=el("div","","mx-special"),flag=s=>special.append(note(s)),p=profile;
  if((p.coolOther||p.coolGreen)&&!state.flags.cool)flag(t("Confirm coolant first. |請先確認冷卻液。|请先确认冷却液。")+(p.coolGreen?t("Yellow · |黃色 · |黄色 · "):"FL-22 · ")+interval(p.cool)+" / "+(p.coolGreen?t("Green · |綠色 · |绿色 · "):t("Other · |其他 · |其他 · "))+interval(p.coolOther||p.coolGreen));
  if(state.flags.airSevere)flag(t("Dust or unpaved roads · Clean the engine air filter and replace as needed.|多塵或未鋪裝路面 · 清潔引擎空氣濾芯，按需要更換。|多尘或未铺装路面 · 清洁发动机空气滤芯，按需更换。"));
  if(p.brakeFluidElectric&&!state.flags.brakeFluidElectric)flag(t("Brake fluid replacement applies only with a confirmed electric brake booster. |僅電動煞車助力器適用的煞車油更換週期 · |仅电动制动助力器适用的制动液更换周期 · ")+interval(p.brakeFluidElectric));
  if(p.rearDiffSevere&&!state.flags.rearDiffSevere)flag(t("Rear differential oil under the listed driving conditions · |指定行車條件下的後差速器油 · |指定行驶条件下的后差速器油 · ")+interval(p.rearDiffSevere));
  if(row.water)flag((row.water==="rear"?t("Rear differential|後差速器|后差速器"):t("Rear differential or transfer case, if fitted|後差速器或分動箱（如有）|后差速器或分动箱（如有）"))+t(" · Replace the affected unit’s oil after submersion. This trigger applies at any mileage.| · 部件浸水後須更換相應油液，不限里數。| · 部件浸水后须更换相应油液，不限里程。"));
  if(row.water||p.rearDiff||p.rearDiffCheck)special.append(link(t("How gear oil protects the differential|齒輪油如何保護差速器|齿轮油如何保护差速器"),"#services-rd"+suffix(lang)));
  if(special.children.length)top.append(special);
  host.replaceChildren(top);
  if(row.market)custom(host);
  const priority=x=>state.focus&&terms[x.id][3]?.split(",").includes(state.focus);
  const groups=[["recorded","Service recorded|已記錄保養|已记录保养",x=>x.done],
    ["scheduled","Scheduled maintenance|定期保養|定期保养",x=>x===core],
    ["focus","From your guide|剛才查看的項目|刚才查看的项目",priority],
    ["due","At the recorded service limit|已達保養期限|已达保养期限",x=>x.due],
    ["near","Coming up|即將到期|即将到期",x=>x.soon],
    ["past","Check past records|核對保養紀錄|核对保养记录",x=>x.review],
    ["later","Further ahead|日後保養|日后保养",()=>true]];
  const rank=x=>Math.min(x.kmLeft/horizon(),x.moLeft/6);
  entries.sort((a,b)=>rank(a)-rank(b)||terms[a.id][lang].localeCompare(terms[b.id][lang]));
  const selected=new Set();
  host.append(bar);
  for(const [key,title,pick] of groups){
   const cards=entries.filter(x=>!selected.has(x)&&pick(x));if(!cards.length)continue;
   const section=el("section","","mx-block"),h=subhead(title);section.append(h);
   bar.append(btn(t(title)+(key==="scheduled"?"":" · "+cards.length),()=>section.scrollIntoView?.({block:"start"})));
   if(key==="near")section.append(note(unit()==="mi"?t("Within 5,000 mi or six months. This is Lane’s planning window.|未來 5,000 英里或六個月內，這是 Lane 的預覽範圍。|未来 5,000 英里或六个月内，这是 Lane 的预览范围。"):t("Within 8,000 km or six months. This is Lane’s planning window. It doesn’t change the factory limit.|未來 8,000 公里或六個月內。這是 Lane 的預覽範圍，原廠週期不變。|未来 8,000 公里或六个月内。这是 Lane 的预览范围，原厂周期不变。")));
   if(key==="past"||key==="near")section.append(note(t("Without a service record, mileage and calendar marks are separate reference points from new. They cannot tell us which work was completed.|缺少紀錄時，里數與日期由新車起分開估算，不能代表實際保養情況。|缺少记录时，里程与日期从新车起分别估算，不能代表实际保养情况。")));
   for(const x of cards){
    selected.add(x);const c=el("article","","mx-line"),id=x.id,rec=state.records[id],label=terms[id];
    c.id="mx-"+id;c.tabIndex=-1;
    const left=el("div"),right=el("div","","mx-right");
    const serviceName=row.market?label[lang]:id==="brakes"&&cleanBrakes?terms.brakeService[lang]:
     x===core&&id!=="oil"?t("Electric vehicle service|電動車保養|电动车保养"):
     x===core&&x.rule[1]===12?t("Annual service · engine oil and filter|年度保養 · 更換引擎機油及濾芯|年度保养 · 更换机油和机滤"):
     x===core?t("Engine oil, filter and routine checks|更換機油及濾芯、例行檢查|更换机油和机滤、例行检查"):label[lang];
    left.append(el("h3",serviceName));
    if(x.manual){
     left.append(el("strong",t("Entered by you|由你輸入|由您输入"),"mx-flag"),btn("Remove interval|移除週期|移除周期",()=>{delete state.manual[id];delete state.records[id];paint(host)},"mx-remove"));
    }
    if(id==="belt")left.append(note(t("Replace a damaged belt earlier, even if the car has covered very little distance.|如皮帶已損壞，即使里數少也應提早更換。|如皮带已损坏，即使里程很少也应提前更换。")));
    left.append(note(cadence(x)));
    showComparison(left,x);
    if(id==="rotate"&&!row.market)left.append(note(t("Mazda specifies this interval. Tire wear and wheel fitment determine the rotation pattern.|以上為 Mazda 指定的週期，換位方式視乎輪胎磨損及輪圈配置。|以上为马自达指定的周期，换位方式取决于轮胎磨损和轮圈配置。")));
    if(id==="plug"&&row.plugReview)left.append(note(plugReview(x)));
    if(id==="oil"&&p.oilSevere&&x.rule!==p.oilSevere)left.append(note(t("Severe use · |嚴苛使用 · |严苛使用 · ")+interval(p.oilSevere)));
    if(id==="plug"&&p.plugSevere)left.append(note(t("Short trips or other listed conditions · |短途等指定情況 · |短途等指定情况 · ")+fmt(p.plugSevere[0])+t(" or sooner| 或更早| 或更早")));
    if(rec)left.append(note(t("Last visit · |上次 · |上次 · ")+fmt(rec.km)+" · "+date(rec.month)));
    if(x.review)left.append(note(t("Previous marks · |已到里程碑 · |已到节点 · ")+[x.lastKm?fmt(x.lastKm):"",x.lastMonth?date(x.lastMonth):""].filter(Boolean).join(" / ")));
    const next=formatted(x.dueKm,x.dueDate);
    if(x.due)right.append(el("strong",t("Limit reached|已達期限|已达期限"),"mx-alert"));
    if(id==="plug"&&row.plugReview&&start!=null&&!rec&&!x.review)right.append(el("div",t("Review · |核對 · |核对 · ")+date(start+row.plugReview),"mx-flag"));
    const marker=rec?t("From last visit|由上次起計|从上次起算"):t("Next markers|下個里程碑|下个节点");
    if(next)right.append(el("div",marker,"mx-tag"),el("b",next));
    if(x.review)right.append(el("div",t("Check history|核對紀錄|核对记录"),"mx-flag"));
    if(x.done)right.append(note(t("Recorded · |已記錄 · |已记录 · ")+fmt(rec.km)+" · "+date(rec.month)));
    if(x.tableEnd)right.append(note(t("See your service booklet for later visits.|後續保養請查閱保養手冊。|后续保养请查阅保养手册。")));
    else if(!next&&!x.due&&!firstVisitOnly(x.rule))right.append(note(t("Check visit count or enter service dates.|請核對保養次數或填寫日期。|请核对保养次数或填写日期。")));
    if(!x.marks&&(x.rule[0]||x.rule[1]))left.append(history(x,host));
    const code=label[3]?.split(",")[0];
    if(code)right.append(link(t("How it works|服務解說|服务说明"),"#services-"+code+suffix(lang)));
    c.append(left,right);
    if(x===core&&(checks.length||!row.market))c.append(included(checks,host,p.rotate));
    section.append(c);
   }host.append(section);
  }
  extras(host);
 }
 function extras(host){
  const panel=el("section","","mx-more");
  panel.append(subhead("Beyond the calendar|按車況保養|按车况保养"),note(t("These checks depend on symptoms, tests and equipment. A mileage reading alone can’t confirm a fault.|這些項目要按症狀、測試和配備判斷。單靠里數不能確診。|这些项目要按症状、检测和配置判断。仅靠里程不能确诊。")));
  const battery=el("details");battery.append(el("summary",t("12 V battery|12 V 電池|12 V 蓄电池")),note(t("Many conventional starting batteries last about three to five years. Repeated short trips can leave them undercharged. Have the battery and charging system tested before replacing parts. A charging light can point to a system fault.|一般起動電池壽命約三至五年。經常短途駕駛可能充電不足。換件前應測試電池及充電系統，充電燈亮起也可能是系統故障。|常规启动蓄电池寿命约三到五年。经常短途驾驶可能充电不足。换件前应测试蓄电池和充电系统，充电灯亮起也可能是系统故障。")));
  battery.append(link(t("Battery replacement and CCA|更換電池與冷啟動電流|更换蓄电池与冷启动电流"),"#services-ba"+suffix(lang)));
  cite(battery,studies.battery[1]);if(!electric())panel.append(battery);
  if((!row&&state.market==="CA"&&(!state.make||state.make==="Mazda"))||localDiffApplies()){
   const diff=el("details");
   diff.open=state.focus==="fd"||state.focus==="rd";
   diff.append(el("summary",t("Differential oil|差速器油|差速器油")),localDiff(),
    link(t("See the illustration|查看動畫|查看动画"),"#services-"+(state.focus==="fd"?"fd":"rd")+suffix(lang)));
   panel.append(diff);
  }
  const ev=electric();
  for(const id of ev?["ac"]:["ac","me","ma","tb","of"]){
   if(id==="me"&&/diesel|2\.2D/i.test(row?.engine||""))continue;
   const d=el("details");d.open=state.focus===id;const name=studies[id][2];
   d.append(el("summary",t(name)),note(t(studies[id][0])),link(t("See the illustration|查看動畫|查看动画"),"#services-"+id+suffix(lang)));
   cite(d,researchRefs(id));panel.append(d);
  }host.append(panel);
 }
 const translated={
 "Canadian configuration announced.": [
  "已公佈加拿大配置。",
  "已公布加拿大配置。"
 ],
 "A Canadian maintenance schedule has not yet been verified.": [
  "尚未確認加拿大保養週期。",
  "尚未确认加拿大保养周期。"
 ],
 "Follow the monitor if earlier.": [
  "如車輛提早提示，請依提示保養。",
  "如车辆提前提示，请按提示保养。"
 ],
 "Severe oil intervals apply to prolonged idling or low speeds, dusty or unpaved roads and mountain or uphill driving.": [
  "長時間怠速或低速、多塵或未鋪裝路面、山路或上坡適用嚴苛機油週期。",
  "长时间怠速或低速、多尘或未铺装路面、山路或上坡适用严苛机油周期。"
 ],
 "Replace brake fluid annually with heavy brake use or extremely humid conditions.": [
  "頻繁重煞或氣候極潮濕時每年更換煞車油。",
  "频繁重刹或气候极潮湿时每年更换制动液。"
 ],
 "See the manual for belt and air filter exceptions.": [
  "傳動皮帶及空氣濾芯的特殊要求見手冊。",
  "传动皮带和空气滤芯的特殊要求见手册。"
 ],
 "Severe oil intervals apply to prolonged idling or low speeds, mainly unpaved roads or mountain and uphill driving.": [
  "長時間怠速或低速、常行未鋪裝路面、山路或上坡適用嚴苛機油週期。",
  "长时间怠速或低速、常走未铺装路面、山路或上坡适用严苛机油周期。"
 ],
 "Count every second severe oil change as one scheduled visit.": [
  "嚴苛情況下每換兩次機油計作一次定期保養。",
  "严苛情况下每换两次机油计作一次定期保养。"
 ],
 "Check whether the separate EV coolant circuit in the manual applies to your vehicle.": [
  "請核對手冊中的獨立電動系統冷卻迴路是否適用。",
  "请核对手册中的独立电驱系统冷却回路是否适用。"
 ],
 "Mazda Canada also lists cleaning the front and rear discs and pads at the brake inspection.": [
  "加拿大保養表亦列出檢查時清潔前後煞車碟及煞車皮。",
  "加拿大保养表还列出检查时清洁前后制动盘及制动片。"
 ],
 "Inspect the parking brake every 24,000 km or 18 months.": [
  "每 24,000 公里或 18 個月檢查駐車煞車。",
  "每 24,000 公里或 18 个月检查驻车制动。"
 ],
 "Under heavy loads such as towing or carrying a roof box, the severe schedule lists transmission and both differential fluid inspections at 32,000 km or 24 months and replacement at 64,000 km or 48 months.": [
  "拖車或車頂載重等重載情況下，變速箱油及前後差速器油每 32,000 公里或 24 個月檢查，每 64,000 公里或 48 個月更換。",
  "拖车或车顶载重等重载情况下，变速箱油及前后差速器油每 32,000 公里或 24 个月检查，每 64,000 公里或 48 个月更换。"
 ],
 "Mazda Canada lists cleaning the front and rear discs and pads every 24,000 km or 18 months.": [
  "每 24,000 公里或 18 個月清潔前後煞車碟及煞車皮。",
  "每 24,000 公里或 18 个月清洁前后制动盘及制动片。"
 ],
 "Follow the oil monitor sooner if indicated.": [
  "若提早出現換油提示，請依提示換油。",
  "若提前出现换油提示，请按提示换油。"
 ],
 "Severe oil intervals apply to prolonged idling or low speeds, dust, long cold drives, frequent short trips, extreme heat or continuous mountain driving.": [
  "嚴苛機油週期適用於長時間怠速或低速、多塵、長期寒冷、經常短途、酷熱或持續山路行駛。",
  "严苛机油周期适用于长时间怠速或低速、多尘、长期寒冷、经常短途、酷热或持续山路行驶。"
 ],
 "Keep the 8,000 km or 6-month inspections.": [
  "仍須每 8,000 公里或六個月檢查。",
  "仍须每 8,000 公里或六个月检查。"
 ],
 "Change oil when the maintenance indicator appears, even before the listed maximum.": [
  "若提早出現換油提示，請依提示換油。",
  "若提前出现换油提示，请按提示换油。"
 ],
 "Includes MX-5 RF with the same powertrain.": [
  "包括相同動力配置的 MX-5 RF。",
  "包括相同动力配置的 MX-5 RF。"
 ],
 "The rear differential interval applies mainly to towing or roof loads, dust, sand, wet conditions, prolonged idling or low speeds, or repeated trips under 16 km.": [
  "後差速器週期適用於經常拖車或車頂載物、多塵、沙地或濕路、長時間怠速或低速、重複短途不足 16 公里。",
  "后差速器周期适用于经常拖车或车顶载物、多尘、沙地或湿路、长时间怠速或低速、重复短途不足 16 公里。"
 ],
 "Top up diesel exhaust fluid annually.": [
  "每年補充柴油排氣處理液。",
  "每年补充柴油尾气处理液。"
 ],
 "At each three-year check, replace it if you drove less than 19,200 km in those three years.": [
  "每三年檢查，如三年內不足 19,200 公里則更換。",
  "每三年检查，如三年内不足 19,200 公里则更换。"
 ],
 "Otherwise top up.": [
  "否則補充。",
  "否则补充。"
 ],
 "A steady glow indicator calls for glow plug service.": [
  "預熱燈常亮應檢修預熱塞。",
  "预热灯常亮应检修预热塞。"
 ],
 "Check valve clearance by sound every 120,000 km.": [
  "每 120,000 公里聽診氣門間隙。",
  "每 120,000 公里听诊气门间隙。"
 ],
 "Adjust if noisy.": [
  "有異響則調整。",
  "有异响则调整。"
 ],
 "Short trips, prolonged idling or low speeds, or extended cold or very humid driving can bring plug replacement forward to 96,000 km or sooner.": [
  "短途、長時間怠速或低速、長期寒冷或極潮濕可能要在 96,000 公里或更早更換火花塞。",
  "短途、长时间怠速或低速、长期寒冷或极潮湿可能要在 96,000 公里或更早更换火花塞。"
 ],
 "Mazda also lists engine air filter cleaning at 24,000, 48,000 and 80,000 km.": [
  "在 24,000、48,000 和 80,000 公里清潔引擎空氣濾芯。",
  "在 24,000、48,000 和 80,000 公里清洁发动机空气滤芯。"
 ],
 "The Canadian chart also lists engine air filter cleaning at 32,000 km/16 months and 88,000 km/44 months.": [
  "引擎空氣濾芯清潔 · 32,000 公里或 16 個月、88,000 公里或 44 個月。",
  "发动机空气滤芯清洁 · 32,000 公里或 16 个月、88,000 公里或 44 个月。"
 ],
 "The Canadian chart also lists engine air filter cleaning at 24,000 km/12 months, 48,000 km/24 months and 80,000 km/40 months.": [
  "引擎空氣濾芯清潔 · 24,000 公里或 12 個月、48,000 公里或 24 個月、80,000 公里或 40 個月。",
  "发动机空气滤芯清洁 · 24,000 公里或 12 个月、48,000 公里或 24 个月、80,000 公里或 40 个月。"
 ],
 "The cabin filter interval applies only if fitted.": [
  "只適用於配備冷氣隔塵網的車輛。",
  "仅适用于配备空调滤芯的车辆。"
 ],
 "Idle speed is also checked every 48,000 km or 24 months.": [
  "每 48,000 公里或 24 個月檢查怠速。",
  "每 48,000 公里或 24 个月检查怠速。"
 ],
 "Canadian specifications vary.": [
  "加拿大規格有差異。",
  "加拿大规格有差异。"
 ],
 "Verify the 4WD manual gearbox on the vehicle.": [
  "請確認車輛屬四驅手排。",
  "请确认车辆为四驱手动挡。"
 ]
};
 function localNote(s){return lang?s.split(/(?<=\.) /).map(x=>translated[x]?.[lang-1]||x).join(""):s}
 return Object.freeze({open,topic,calc});
})();
