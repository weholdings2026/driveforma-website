"use strict";
// Canadian schedule planner. Inputs live only in the current tab's memory.
// Each pair is distance (km), age (months). Zero means no cap on that axis.
// A second pair supersedes the first after a documented service.
window.LanePlanner=(()=>{
 const terms={
 "oil": [
  "Change engine oil and filter",
  "更換引擎機油及濾芯",
  "更换机油和机滤"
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
  "更换手动变速箱油"
 ],
 "at": [
  "Change automatic transmission fluid",
  "更換自動變速箱油",
  "更换自动变速箱油"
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
  "轮胎换位"
 ],
 "brakes": [
  "Inspect disc brakes",
  "檢查碟式煞車",
  "检查盘式制动器",
  "fb,rb"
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
  "fb,rb"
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
  "检查 12 V 蓄电池"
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
  "fb,rb"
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
   ],
   [
    "12 V · Technical bulletin",
    "https://static.nhtsa.gov/odi/tsbs/2025/MC-11024858-0001.pdf#page=2"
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
   ],
   [
    "GM · 04-07-30-013E",
    "https://static.nhtsa.gov/odi/tsbs/2023/MC-10237846-0001.pdf"
   ]
  ],
  "Mass airflow sensor|空氣流量感應器|空气流量传感器"
 ],
 "tb": [
  "A deposit near the throttle plate can change the small amount of air the engine needs at idle. When tests confirm a restriction, cleaning may restore airflow without replacing the unit. The Mazda bulletin covers a specific 2010 Mazda5 concern.|節氣門邊緣的沉積物會改變怠速進氣量。確認阻塞後清潔，有機會恢復氣流，省下換件費用。通告針對 2010 Mazda5 的特定問題。|节气门边缘的沉积物会改变怠速进气量。确认堵塞后清洁，有机会恢复气流，省下换件费用。通告针对 2010 Mazda5 的特定问题。",
  [
   [
    "International Journal of Engine Research",
    "https://journals.sagepub.com/doi/10.1177/1468087414561273"
   ],
   [
    "Mazda5 · 2010",
    "https://static.nhtsa.gov/odi/tsbs/2013/SB-10059452-0335.pdf"
   ]
  ],
  "Throttle body|節氣門|节气门"
 ],
 "me": [
  "On direct-injection petrol engines without port injection, carbon can interfere with valve movement. Confirm the deposits and their location first. Mazda documents one cold-start misfire case on 2012–13 SKYACTIV Mazda3s. Audi’s bulletin illustrates mechanical cleaning on other engines. Neither sets a routine interval for all Mazdas.|只用缸內直噴的汽油引擎，積碳可影響氣門活動。先確認積碳位置。Mazda 曾記錄 2012–13 年 SKYACTIV Mazda3 的冷車失火案例。Audi 通告示範其他引擎的機械清潔方法。兩者都沒有訂出所有 Mazda 通用的清潔週期。|仅用缸内直喷的汽油发动机，积碳可影响气门活动。先确认积碳位置。马自达曾记录 2012–13 年 SKYACTIV Mazda3 的冷启动失火案例。奥迪通告示范其他发动机的机械清洁方式。两者都没有给出所有马自达通用的清洁周期。",
  [
   [
    "SAE · 2016-01-2252",
    "https://saemobilus.sae.org/articles/formation-intake-valve-deposits-gasoline-direct-injection-engines-2016-01-2252"
   ],
   [
    "Mazda · 01-020/15",
    "https://static.nhtsa.gov/odi/tsbs/2015/SB-10105463-2532.pdf"
   ],
   [
    "Audi · 2024",
    "https://static.nhtsa.gov/odi/tsbs/2024/MC-11009928-0001.pdf"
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
   ],
   [
    "Mazda · A/C",
    "https://static.nhtsa.gov/odi/tsbs/2025/MC-11017699-0001.pdf"
   ]
  ],
  "Climate control service|冷氣系統清潔|空调系统清洁"
 ],
 "of": [
  "Cold starts and short trips can cause fuel and water to accumulate in oil. Use the specified oil and change it on time. With evidence of sludge, check the oil pickup and flow. Mazda’s U.S. guidance advises against routine engine flushes.|冷車起動及短途行駛容易令燃油和水分積聚在機油中。依時更換指定機油，發現油泥須檢查吸油口和油路。Mazda 美國通告不建議定期清洗引擎油路。|冷启动和短途行驶容易让燃油和水分积聚在机油中。按时更换指定机油，发现油泥应检查吸油口和油路。马自达美国通告不建议定期清洗发动机油路。",
  [
   [
    "SAE · 912387",
    "https://saemobilus.sae.org/papers/observations-a-transparent-oil-pan-cold-start-short-trip-service-912387"
   ],
   [
    "Mazda USA · SA-029/26",
    "https://static.nhtsa.gov/odi/tsbs/2026/MC-11032103-0001.pdf#page=2"
   ],
   [
    "GM · 16-NA-222",
    "https://static.nhtsa.gov/odi/tsbs/2019/MC-10163193-9999.pdf#page=3"
   ],
   [
    "Mazda · Oil pressure",
    "https://www.mazda.ca/en/digital-owners-manual/2025/cx-50/contents/68140800.html"
   ]
  ],
  "Hot oil flush and sludge|熱機油清洗與油泥|热机油清洗与油泥"
 ]
};
 const state={year:"",model:"",trim:"",engine:"",gear:"",drive:"",km:"",start:"",records:{},flags:{},focus:"",show:false};
 let data,root,lang=0,row,profile,rows,ready=false;
 const t=s=>s.split("|")[lang]||s.split("|")[0];
 const el=(tag,txt="",cls="")=>{const n=document.createElement(tag);n.className=cls;n.textContent=txt;return n};
 const note=s=>el("p",s,"mx-copy");
 function link(text,url,out=false){
  const a=el("a",text);a.href=url;
  if(out){a.target="_blank";a.rel="noopener noreferrer";a.referrerPolicy="no-referrer"}
  return a;
 }
 const suffix=l=>["","-tc","-sc"][l];
 const fmt=x=>x.toLocaleString("en-CA")+" km";
 const month=x=>{const [y,m]=String(x).split("-").map(Number);return /^\d{4}-(0[1-9]|1[012])$/.test(x)?12*y+m-1:null};
 const date=x=>String(Math.floor(x/12))+"-"+String(x%12+1).padStart(2,"0");
 const today=()=>{let d=new Date();return d.getFullYear()*12+d.getMonth()};
 const months=x=>x+t(" months| 個月| 个月");
 const or=()=>t(" or | 或 | 或 ");
 const pair=(k,m)=>[k?fmt(k):"",m?months(m):""].filter(Boolean).join(or());
 const interval=([k,m,x,y])=>(x==null?t("Every |每 |每 "):t("First |首次 |首次 "))+pair(k,m)+(x==null?"":t(", then every |，之後每 |，之后每 ")+pair(x,y));
 function axis(value,first,repeat){
  if(!first)return {};
  if(value==null||value<first)return {next:first};
  const last=repeat?first+Math.floor((value-first)/repeat)*repeat:first;
  return {last,next:repeat?last+repeat:null};
 }
 // Independent reference grids are never combined into a guessed service record.
 function calc(rule,odo,start,now,rec){
  const [k,m,x=k,y=m]=rule;
  const age=start==null?null:now-start;
  const known=rec!=null;
  const dist=known?{next:x?rec.km+x:null}:axis(odo,k,x);
  const time=known?{next:y?rec.month+y:null}:axis(age,m,y);
  const dueKm=dist.next??null,dueDate=time.next!=null?(known?time.next:start==null?null:start+time.next):null;
  const kmLeft=dueKm==null?Infinity:dueKm-odo,moLeft=dueDate==null?Infinity:dueDate-now;
  const due=known&&(kmLeft<=0||moLeft<=0);
  const review=!known&&(dist.last!=null||time.last!=null);
  const soon=!due&&(kmLeft<=8000||moLeft<=6);
  return {due,review,soon,dueKm,dueDate,lastKm:dist.last,lastMonth:time.last==null?null:start+time.last,kmLeft,moLeft};
 }
 function cite(wrap,refs){
  if(!refs?.length)return;
  const p=el("div","","mx-cites");
  for(const [name,url] of refs)p.append(link(name,url,true));
  wrap.append(p);
 }
 function byModel(q){return q.replace(/ (PHEV|Hybrid|RF)$/i,"").replace(/[^a-z0-9]/gi,"").toLowerCase()}
 const same=(year,model)=>row&&(!year||+year===+row.year)&&(!model||byModel(row.model)===byModel(model)&&(!/PHEV|Hybrid/.test(model)||row.engine.includes(model.split(" ").pop())));
 const ttl=()=>[row.year,row.model,row.engine,row.gear,row.drive].filter(Boolean).join(" · ");
 function topic(target,key,l,year,model,library){
  lang=l;target.replaceChildren();
  const matches=ready&&library&&same(year,model);
  if(matches){
   const list=rules().filter(x=>terms[x.id]?.[3]?.split(",").includes(key));
   if(list.length){
    target.append(el("strong",ttl()));
    for(const x of list)target.append(note(terms[x.id][l]+" · "+cadence(x)));
    cite(target,refs(row).slice(0,1));
   }
  }
  if(studies[key]){
   const box=el("details","","mx-evidence");
   box.append(el("summary",t("Research and technical notes|研究及技術資料|研究和技术资料")),note(t(studies[key][0])));
   cite(box,studies[key][1]);target.append(box);
  }
  const a=link(matches?t("Return to my schedule|返回保養計劃|返回保养计划"):t("Check Mazda service intervals|查看 Mazda 保養週期|查看马自达保养周期"),"#maintenance"+suffix(l));
  a.onclick=()=>{state.focus=key;
   if(!library){
    reset();state.year=year||"";state.model=model||"";state.focus=key;
   }
  };
  target.append(a);
 }
 function reset(){
  for(const k of ["year","model","trim","engine","gear","drive","km","start","focus"])state[k]="";
  clearRecords();state.show=false;row=null;
 }
 function clearRecords(){state.records={};state.flags={};ready=false}
 const unique=a=>[...new Set(a)];
 function pick(label,key,options,blank){
  const n=el("label",t(label)),s=el("select");
  s.setAttribute("aria-label",t(label));s.name=key;
  if(blank||!options.length){const a=el("option",blank||"—");a.value="";s.append(a)}
  for(const value of options){const a=el("option",value);a.value=value;s.append(a)}
  s.value=state[key];s.disabled=options.length<1||(options.length===1&&!blank);
  s.onchange=()=>{
   state[key]=s.value;
   const keys=["year","model","trim","engine","gear","drive"];
   for(const k of keys.slice(keys.indexOf(key)+1))state[k]="";
   if(key==="year"||key==="model"){state.start="";state.km=""}
   clearRecords();state.show=false;
   build();root.querySelector?.('select[name="'+key+'"]')?.focus({preventScroll:true});
  };n.append(s);return n;
 }
 function field(label,key,val=""){
  const n=el("label",t(label)),input=el("input");
  input.type=key==="km"?"text":"month";input.value=val;input.autocomplete="off";
  if(key==="km"){input.inputMode="numeric";input.placeholder="116,000";input.maxLength=9}
  else{input.max=date(today());input.placeholder="YYYY-MM"}
  n.append(input);return [n,input];
 }
 function read(k,d,rec=false){
  const raw=k.value.trim(),m=d.value.trim();
  if(!/^(?:\d{1,7}|\d{1,3}(?:,\d{3}){1,2})$/.test(raw))return null;
  const v=Number(raw.replaceAll(",","")),a=month(m);
  if(v>9999999||(rec&&v>+state.km)||((rec||m)&&(a==null||a>today()||a<(+row.year-2)*12||rec&&state.start&&a<month(state.start))))return null;
  return {km:v,month:a};
 }
 const errors=()=>t("Enter whole kilometres and a valid month, no later than today. Check that the record fits the vehicle’s age and current mileage.|請輸入整數公里數和不晚於本月的有效月份，並核對車齡和目前里數。|请输入整数公里数和不晚于本月的有效月份，并核对车龄和当前里程。");
 function btn(txt,fn,cls=""){const b=el("button",t(txt),cls);b.type="button";b.onclick=fn;return b}
 const subhead=title=>el("h2",t(title));
 function refs(r){return r.sources.map((url,i)=>[i?t("Additional source|補充資料|补充资料")+" "+i+" · "+url.split("/")[2]:(r.verified?t("Mazda schedule|Mazda 保養表|马自达保养表"):t("Mazda announcement|Mazda 公告|马自达公告"))+" · "+r.year+" "+r.model+(/#page=/.test(url)?" · PDF "+url.split("#page=")[1]:""),url])}
 function open(node,l,db){root=node;lang=l;data=db;rows=db.rows;build()}
 function build(){
  const head=el("div","","mx-top"),title=el("h1",t("Your Mazda |你的 Mazda |您的马自达"));
  title.append(el("span",t("maintenance plan.|保養計劃|保养计划"),"accent"));
  head.append(el("p",t("Canada  /  Maintenance planner|加拿大  /  保養計劃|加拿大  /  保养计划"),"lane-kicker"),title,note(t("Find the service milestones for your car. Add the month it first went on the road to check time as well as distance.|找出愛車的保養里程碑。填寫首次上路的年月，就能一併計算車齡和里數。|查看爱车的保养节点。填写首次上路的年月，就能同时计算车龄和里程。")));
  const layout=el("div","","mx-layout"),side=el("div","","mx-side"),fields=el("div","","mx-fields"),results=el("div","","mx-results");
  results.tabIndex=-1;results.id="mx-results";
  root.replaceChildren(head,layout);layout.append(side,results);
  const tools=el("div","","mx-tools");
  tools.append(subhead("Your vehicle|車輛資料|车辆信息"),btn("Reset|重設|重置",()=>{reset();build()},"mx-clear"));
  side.append(tools,fields);
  const make=el("label",t("Make|品牌|品牌")),makeSelect=el("select");makeSelect.append(el("option","Mazda · CA"));makeSelect.disabled=true;make.append(makeSelect);fields.append(make);
  const years=unique(rows.map(r=>String(r.year))).sort().reverse();
  const choose=t("Select|請選擇|请选择");
  if(!years.includes(state.year))state.year="";
  fields.append(pick("Model year|年份|年份","year",years,choose));
  let pool=rows.filter(r=>String(r.year)===state.year);
  const models=unique(pool.map(r=>r.model)).sort();
  if(!models.includes(state.model)){
   const desired=state.model;
   state.model=models.find(m=>byModel(m)===byModel(desired))||"";
   if(/PHEV|Hybrid/.test(desired)){
    const target=pool.find(r=>r.model===state.model&&r.engine.includes(desired.split(" ").pop()));
    if(target)state.engine=target.engine;else state.model="";
   }
  }
  fields.append(pick("Model|型號|车型","model",models,choose));
  pool=pool.filter(r=>r.model===state.model);
  const grades=r=>r.trim?r.trim.split(/,\s*(?![^()]*\))/).map(x=>x.trim()).filter(Boolean):[];
  const trims=unique(pool.flatMap(grades)).sort();
  fields.append(pick("Trim|版本|配置","trim",trims,t("All trims|全部版本|全部配置")));
  if(state.trim)pool=pool.filter(r=>grades(r).includes(state.trim));
  for(const [key,label] of [["engine","Engine / motor|引擎或電動機|发动机或电机"],["gear","Transmission|變速箱|变速箱"],["drive","Drivetrain|驅動方式|驱动方式"]]){
   const opts=unique(pool.map(r=>r[key]||"")).filter(Boolean).sort();
   if(!opts.includes(state[key]))state[key]=opts.length===1?opts[0]:"";
   const n=pick(label,key,opts,opts.length>1?choose:"");
   if(key==="engine")n.className="mx-wide";
   fields.append(n);if(opts.length)pool=pool.filter(r=>r[key]===state[key]);
  }
  row=pool.length===1?pool[0]:null;
  profile=row?.verified?data.profiles[row.profile]:null;
  const [odo,k]=field("Odometer · km|里數 · km|里程 · km","km",state.km),[start,d]=field("First on road|首次上路年月|首次上路年月","start",state.start);
  fields.append(odo,start);
  const alert=note("");alert.setAttribute("role","alert");
  const show=()=>{
   if(!profile)return;
   const values=read(k,d);
   if(!values){alert.textContent=errors();return}
   state.km=String(values.km);state.start=d.value;state.show=ready=true;
   alert.textContent="";paint(results);results.focus({preventScroll:true});results.scrollIntoView?.({block:"start"});
  };
  const go=btn("See my schedule|查看保養計劃|查看保养计划",show,"mx-run");go.disabled=!profile;
  const edited=()=>{state.km=k.value;state.start=d.value;state.show=ready=false;state.records={};intro()};
  k.oninput=d.oninput=edited;
  k.onkeydown=ev=>{if(ev.key==="Enter")show()};
  if(profile)options(side);
  side.append(alert,go,note(t("Only this tab uses your entries. Reloading clears them. Trim names are grouped by powertrain. Match the engine, transmission and drive before using the schedule.|資料只在本分頁使用，重新載入即清除。版本按動力系統分組，請核對引擎、變速箱和驅動方式。|信息仅在当前标签页使用，重新加载即清除。配置按动力系统分组，请核对发动机、变速箱和驱动方式。")));
  function intro(){
   const hero=el("div","","mx-note");
   hero.append(el("div",row?ttl():"Mazda · "+years.at(-1)+" – "+years[0],"mx-tag"),
   subhead(row&&!profile?"Check the manual|請查看手冊|请查看手册":"Time or distance, whichever comes first.|時間或里數，以先到者為準。|时间或里程，以先到者为准。"),
   note(row&&!profile?t("This schedule is still under review. No estimates are calculated.|此保養表仍在核對中，暫不計算。|此保养表仍在核对中，暂不计算。"):t("Short trips can leave fuel and moisture in engine oil. Even if you rarely drive, the calendar can reach a service limit before the odometer does.|經常短途行車，燃油和水分容易留在機油中。即使很少開車，也可能先到保養期限。|经常短途行驶，燃油和水分容易留在机油中。即使很少开车，也可能先到保养期限。")));
   if(pool.length>1&&state.drive&&state.gear&&state.engine)hero.append(note(t("Choose a trim to match the brake equipment.|請選擇版本以核對煞車配備。|请选择配置以核对制动设备。")));
   if(!row)hero.append(btn("Try a 2025 CX-5|試看 2025 CX-5|试用 2025 CX-5",()=>{
    const sample=rows.find(r=>r.verified&&r.year===2025&&r.model==="CX-5"&&/turbo|2\.5T/i.test(r.engine))||rows.find(r=>r.verified&&r.year===2025&&r.model==="CX-5");
    if(!sample)return;
    reset();for(const key of ["year","model","engine","gear","drive"])state[key]=String(sample[key]||"");
    state.km="61500";state.start="2025-03";state.show=true;build();root.querySelector?.("#mx-results")?.scrollIntoView({block:"start"});
   }));
   results.replaceChildren(hero);
   if(row)cite(results,refs(row));
   results.append(note(t("The list covers Canadian models. If your exact setup is missing, use the owner’s manual for that vehicle.|本表適用於加拿大車型。找不到相符的配置時，請參閱該車的車主手冊。|本表适用于加拿大车型。如果找不到准确配置，请查阅该车的车主手册。")));
   cite(results,[["Mazda Canada","https://www.mazda.ca/en/mazda-owners/Overview/owner-manuals/"],...studies.of[1].slice(0,1)]);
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
  if(profile.oilSevere)check("oilSevere",row.visits?
   ("Long idling, low speeds, mostly unpaved "+(profile.brakeFluidSevere?"or dusty ":"")+"roads, or mountain / uphill driving|長時間怠速、低速、主要行駛未鋪裝路面"+(profile.brakeFluidSevere?"或多塵路段":"")+"、山路或上坡|长时间怠速、低速、主要行驶未铺装路面"+(profile.brakeFluidSevere?"或多尘路段":"")+"、山路或上坡") : row.model==="B-Series"?
   "Special use such as frequent cold trips under 16 km below freezing, towing, off-road, heavy dust, hot stop-and-go traffic or long idling. Check Schedule 2 for other items.|特殊用途，例如冰點下經常行駛不足 16 公里、拖車、越野、多塵、炎熱塞車或長時間怠速。其他項目請參閱表二。|特殊用途，例如冰点下经常行驶不足 16 公里、拖车、越野、多尘、炎热拥堵或长时间怠速。其他项目请查表二。":
   "Severe oil service applies, for example frequent short trips or extended idling. Check your manual’s exact conditions.|符合機油嚴苛使用條件，例如經常短途行駛或長時間怠速。以手冊為準。|符合机油严苛使用条件，例如经常短途行驶或长时间怠速。以手册为准。");
  if(profile.brakeFluidSevere){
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
   if(id==="beltCheck"&&p.brakeFluidSevere&&(f.beltSevere||f.oilSevere)){interval=[16000,12];visits=1}
   if(id==="brakeFluid"&&f.brakeFluidSevere||id==="oil"&&f.oilSevere)visits=0;
   if(id==="cool"&&f.cool==="other")interval=p.coolOther||p.coolGreen;
   if(f[id+"Severe"]&&p[id+"Severe"])interval=p[id+"Severe"];
   if(id==="oil"&&f.oilE85)interval=p.oilE85;
   all.push({id,rule:interval,visits});
  }
  if(f.load)for(const id of ["at","frontDiff","rearDiff"])if(p[id+"Load"])all.push({id,rule:p[id+"Load"]});
  if(p.brakeFluidElectric&&f.brakeFluidElectric)all.push({id:"brakeFluid",rule:p.brakeFluidElectric});
  if(p.rearDiffSevere&&!p.rearDiff&&f.rearDiffSevere)all.push({id:"rearDiff",rule:p.rearDiffSevere});
  for(const [id,v] of Object.entries(row.visits||{}))if(!p[id]&&terms[id])all.push({id,rule:[0,0],visits:v});
  return all;
 }
 function cadence(x){
  const count=x.visits;
  const info=count?(lang?t("Every |每 |每 ")+count+t(" visits| 次定期保養| 次定期保养"):count===1?"Each scheduled visit":"Every "+(count===2?"second":count===3?"third":"fourth")+" scheduled visit"):"";
  return [info,x.rule[0]||x.rule[1]?(info?t("Limit · |上限 · |上限 · "):"")+interval(x.rule):""].filter(Boolean).join("  ·  ");
 }
 const formatted=(km,when)=>[km!=null?fmt(km):"",when!=null?date(when):""].filter(Boolean).join(or());
 function history(x,host){
  const box=el("details","","mx-edit"),id=x.id,rec=state.records[id];
  box.append(el("summary",rec?t("Edit last service|更新上次保養|更新上次保养"):t("Add last service|加入上次保養|添加上次保养")));
  const grid=el("div","","mx-fields"),[a,k]=field("Kilometres|公里|公里","km",rec?String(rec.km):""),[b,d]=field("Month|年月|年月","start",rec?date(rec.month):"");
  const alert=note("");alert.setAttribute("role","alert");
  const change=v=>{if(!v)delete state.records[id];else state.records[id]=v;paint(host);root.querySelector?.("#mx-"+id)?.focus({preventScroll:true})};
  grid.append(a,b,btn("Apply|套用|应用",()=>{const v=read(k,d,true);if(!v){alert.textContent=errors();return}change(v)},"mx-run"));
  if(rec)grid.append(btn("Remove|移除|移除",()=>change(null)));
  box.append(grid,alert);return box;
 }
 function paint(host){
  const list=rules(),now=today(),start=month(state.start),km=+state.km;
  const entries=list.map(x=>({...x,...calc(x.rule,km,start,now,state.records[x.id])}));
  const top=el("div","","mx-report"),bar=el("div","","mx-tabs");
  top.append(el("p",fmt(km)+"  ·  "+date(now),"mx-tag"),el("h2",row.year+" "+row.model),note([row.engine,row.gear,row.drive,row.trim].filter(Boolean).join(" · ")));
  cite(top,refs(row));
  top.append(note(t("Use the earlier limit and follow an earlier service reminder. Compare past milestones with receipts. Add a completed service below to calculate from that visit.|以先到的期限為準，若車輛提早提示請遵照提示。請用單據核對過往里程碑，填入已完成的保養以重新計算。|以先到的期限为准，若车辆提前提示请遵照提示。请用单据核对以往的保养节点，填入已完成的保养重新计算。")));
  if(!start)top.append(el("strong",t("Distance only until you enter the first month on the road.|未填首次上路年月，只按里數計算。|未填首次上路年月，仅按里程计算。"),"mx-alert"));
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
  const priority=x=>state.focus&&terms[x.id][3]?.split(",").includes(state.focus);
  const groups=[["focus","From your guide|剛才查看的項目|刚才查看的项目",priority],
    ["due","At the recorded service limit|已達保養期限|已达保养期限",x=>x.due],
    ["near","Coming up|即將到期|即将到期",x=>x.soon],
    ["past","Check past records|核對保養紀錄|核对保养记录",x=>x.review],
    ["later","Further ahead|日後保養|日后保养",()=>true]];
  const rank=x=>Math.min(x.kmLeft/8000,x.moLeft/6);
  entries.sort((a,b)=>rank(a)-rank(b)||terms[a.id][lang].localeCompare(terms[b.id][lang]));
  const selected=new Set();
  host.append(bar);
  for(const [key,title,pick] of groups){
   const cards=entries.filter(x=>!selected.has(x)&&pick(x));if(!cards.length)continue;
   const section=el("section","","mx-block"),h=subhead(title);section.append(h);
   bar.append(btn(t(title)+" · "+cards.length,()=>section.scrollIntoView?.({block:"start"})));
   if(key==="near")section.append(note(t("Within 8,000 km or six months. This is Lane’s planning window. It doesn’t change the factory limit.|未來 8,000 公里或六個月內。這是 Lane 的預覽範圍，原廠週期不變。|未来 8,000 公里或六个月内。这是 Lane 的预览范围，原厂周期不变。")));
   if(key==="past"||key==="near")section.append(note(t("Without a service record, mileage and calendar marks are separate reference points from new. They cannot tell us which work was completed.|缺少紀錄時，里數與日期由新車起分開估算，不能代表實際保養情況。|缺少记录时，里程与日期从新车起分别估算，不能代表实际保养情况。")));
   for(const x of cards){
    selected.add(x);const c=el("article","","mx-line"),id=x.id,rec=state.records[id],label=terms[id];
    c.id="mx-"+id;c.tabIndex=-1;
    const left=el("div"),right=el("div","","mx-right");
    left.append(el("h3",label[lang]),note(cadence(x)));
    if(id==="brakes"&&row.note?.startsWith("Mazda Canada also lists cleaning"))left.append(note(t("Includes cleaning discs and pads.|包括清潔煞車碟和煞車皮。|包括清洁制动盘和制动片。")));
    if(id==="oil"&&p.oilSevere&&x.rule!==p.oilSevere)left.append(note(t("Severe use · |嚴苛使用 · |严苛使用 · ")+interval(p.oilSevere)));
    if(id==="plug"&&p.plugSevere)left.append(note(t("Short trips or other listed conditions · |短途等指定情況 · |短途等指定情况 · ")+fmt(p.plugSevere[0])+t(" or sooner| 或更早| 或更早")));
    if(rec)left.append(note(t("Last visit · |上次 · |上次 · ")+fmt(rec.km)+" · "+date(rec.month)));
    if(x.review)left.append(note(t("Previous marks · |已到里程碑 · |已到节点 · ")+[x.lastKm?fmt(x.lastKm):"",x.lastMonth?date(x.lastMonth):""].filter(Boolean).join(" / ")));
    const next=formatted(x.dueKm,x.dueDate);
    if(x.due)right.append(el("strong",t("Limit reached|已達期限|已达期限"),"mx-alert"));
    if(next)right.append(el("div",rec?t("From last visit|由上次起計|从上次起算"):t("Next markers|下個里程碑|下个节点"),"mx-tag"),el("b",next));
    if(x.review)right.append(el("div",t("Check history|核對紀錄|核对记录"),"mx-flag"));
    if(!next&&!x.due)right.append(note(t("Check visit count or enter service dates.|請核對保養次數或填寫日期。|请核对保养次数或填写日期。")));
    if(x.rule[0]||x.rule[1])left.append(history(x,host));
    const code=id==="coolantCheck"&&row.model==="MX-30"?null:label[3]?.split(",")[0];
    if(code)right.append(link(t("How it works|服務解說|服务说明"),"#services-"+code+suffix(lang)));
    c.append(left,right);section.append(c);
   }host.append(section);
  }
  extras(host);
 }
 function extras(host){
  const panel=el("section","","mx-more");
  panel.append(subhead("Beyond the calendar|按車況保養|按车况保养"),note(t("These checks depend on symptoms, tests and equipment. A mileage reading alone can’t confirm a fault.|這些項目要按症狀、測試和配備判斷。單靠里數不能確診。|这些项目要按症状、检测和配置判断。仅靠里程不能确诊。")));
  const battery=el("details");battery.append(el("summary",t("12 V battery|12 V 電池|12 V 蓄电池")),note(t("Many conventional starting batteries last about three to five years. Repeated short trips can leave them undercharged. Have the battery and charging system tested before replacing parts. A charging light can point to a system fault.|一般起動電池壽命約三至五年。經常短途駕駛可能充電不足。換件前應測試電池及充電系統，充電燈亮起也可能是系統故障。|常规启动蓄电池寿命约三到五年。经常短途驾驶可能充电不足。换件前应测试蓄电池和充电系统，充电灯亮起也可能是系统故障。")));
  cite(battery,studies.battery[1]);panel.append(battery);
  const ev=/MX-30/.test(row?.model||"");
  for(const id of ev?["ac"]:["ac","me","ma","tb","of"]){
   if(id==="me"&&/diesel|2\.2D/i.test(row?.engine||""))continue;
   const d=el("details");d.open=state.focus===id;const name=studies[id][2];
   d.append(el("summary",t(name)),note(t(studies[id][0])),link(t("See the illustration|查看動畫|查看动画"),"#services-"+id+suffix(lang)));
   cite(d,studies[id][1]);panel.append(d);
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
