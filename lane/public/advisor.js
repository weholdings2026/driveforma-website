"use strict";
const groups=serviceSections.map(({labels,keys})=>[labels[0],[...keys]]);
const display={
 al:"Alternator replacement",
 st:"Starter motor replacement",
 kf:"Key fob battery",
 bc:"Battery terminal service",
 oc:"Engine oil & filter",
 wb:"Wheel balancing",
 sh:"Shock absorber replacement",
 vs:"Tire valve stem replacement",
 be:"Tire bead resealing",
 wa:"Wheel alignment (toe adjustment)",
 ro:"Tire rotation",
 wi:"Wiper blades",
 at:"Transmission fluid (automatic)",
 mt:"Transmission fluid (manual)","ba":"Battery replacement (12 V)","fd":"Differential fluid (front)","rd":"Differential fluid (rear)","cf":"Cabin air filter","ef":"Engine air filter","sp":"Spark plugs","bf":"Brake fluid","db":"Drive belt","bt":"Drive belt & tensioner",...brakeChoices,"ti":"Tire replacement","tr":"Tire repair","ma":"Mass airflow sensor (MAF)","tb":"Throttle body","co":"Coolant service","lb":"Light bulbs","me":"Major emissions service","ac":catalog.find(item=>item.key==="ac").names[0],"of":catalog.find(item=>item.key==="of").names[0]};
for(const item of componentRepairs)if(!item.legacyOnly)display[item.key]=item.names[0];
for(const [,keys] of groups)keys.sort((a,b)=>display[a].localeCompare(display[b],"en"));
const advisorOrder=groups.flatMap(([,keys])=>keys);

// A pasted conflict needs review. Never guess between repairs on the same axle.
function removeConflicts(items){
 // A single pasted axle service is ambiguous. Do not enlarge its scope.
 let missed=0;
 if(items.has("fb")&&items.has("rb"))items.set("bs","");
 else if(items.has("fb")||items.has("rb"))missed++;
 items.delete("fb");items.delete("rb");
 const rejected=new Set();
 for(const group of serviceAlternatives){
  const found=group.filter(k=>items.has(k));
  if(found.length>1)for(const k of found)rejected.add(k);
 }
 for(const k of rejected)items.delete(k);
 return missed+rejected.size;
}
function clean(value){return String(value??"").normalize("NFC").replace(/[ \u3000]+/g," ").trim()}
function modelText(value){
 return clean(value).replace(/\b(CX|MX|RX)\s*[-–]?\s*(\d{1,2})(?=\b)/ig,(_,m,n)=>m.toUpperCase()+"-"+n);
}
function validatePerson(d){
 const name=clean(d.name),year=clean(d.year),model=modelText(d.model);
 if(name&&(!/^[\p{L}][\p{L}\p{M} '’·.-]{0,47}$/u.test(name)||/https?|www\./i.test(name)))return "Use a first name of up to 48 characters, without contact details.";
 if(year&&!/^(?:19|20)\d{2}$/.test(year))return "Enter a four-digit model year or leave it blank.";
 if(d.custom){
   if(!safeVehicleText(d.make)||!safeVehicleText(d.other))return "Enter a make and model without a VIN or contact details, or reset the vehicle.";
   return "";
 }
 if(year&&!model)return "Choose a model for "+year+" or set Year to Any.";
 if(model&&(!/^[\p{L}\p{N}][\p{L}\p{M}\p{N} .+\-]{0,39}$/u.test(model)||!/\p{L}/u.test(model)||/https?|www\.|[a-z0-9]{17}|\d{5}|(?:\d[\s.-]*){7}/i.test(model)))return "Use a short vehicle model only. Leave out VINs, order numbers and contact details.";
 return "";
}
function parseExcerpt(input,catalog){
 const lineList=input.split("\n").map(s=>s.trim()).filter(Boolean);
 const fields={};let inItems=false,seen=false,items=new Map(),missed=0;
 for(const line of lineList){
   const key=line.match(/^(FIRST NAME|LAST NAME|VEHICLE)\s*[:：\t]\s*(.+)$/i);
   if(key){
     const label=key[1].toUpperCase();
     if(fields[label]||seen)throw Error("Use one vehicle per excerpt. For several customers, use one spreadsheet row per customer.");
     fields[label]=key[2].trim();continue;
   }
   if(/^additional service recommendations\s*[:：]?$/i.test(line)){
     if(seen)throw Error("Paste one recommendations section at a time.");
     seen=inItems=true;continue;
   }
   if(/^(inspection form|service summary|customer initial concerns|chat|service details)\b/i.test(line)){inItems=false;continue}
   if(!inItems||/^(?:DMS\b|Name\t|Color\t|Hours\t|Total\t|Labou?r Type\t|Actions$)/i.test(line))continue;
   const cells=line.split("\t").map(clean);
   const raw=cells.map(s=>s.replace(/^(?:[-•*]\s*|(?:MEMO|RECOMMENDED)\s*:\s*)/i,"")).filter(s=>s&&/[a-z\p{L}]/iu.test(s));
   if(!raw.length)continue;
   const found=[...new Set(raw.map(s=>matchItem(s,catalog)).filter(Boolean))];
   if(found.length===1&&!/\b(?:declined|completed|approved|cancelled|canceled|rejected|not needed)\b/i.test(line))items.set(found[0],"");
   else missed++;
 }
 const name=clean(fields["FIRST NAME"]);
 const vehicle=fields.VEHICLE?.match(/^((?:19|20)\d\d)\s+(.+)$/);
 if(!vehicle||!seen||(!items.size&&!missed))throw Error("Include a vehicle with its year, then Additional Service Recommendations with one service per line.");
 const year=vehicle[1],model=modelText(vehicle[2].replace(/^mazda\s+(?=cx|mx|rx|mpv|tribute|b-series)/i,"").replace(/^mazda\s+([2356])\b/i,"Mazda$1"));
 const issue=validatePerson({name,year,model});
 if(issue)throw Error(issue);
 missed+=removeConflicts(items);
 return [{name,year,model,items,missed,share:false,lang:0,state:"check",origin:"Pasted"}];
}
function normalizeItem(value){
 return clean(value).toLowerCase().replace(/^[-•*]\s*/,"").replace(/^(?:memo|recommended)\s*:\s*/,"").replace(/[,.:()（）·\-/]/g," ").replace(/\s+/g," ").trim();
}
// A repair order may include a heading and a finding in the same cell.
// Require an explicit repair and match the entire cell. A generic tire repair
// remains a puncture repair unless the note specifically calls for a bead seal.
function suspensionOrWheel(q){
 // Position and quantity stay on the estimate. All shocks share one guide.
 if(/^(?:更換[前後]避震器|更换[前后]减振器|(?:앞|뒤) 쇼크 업소버 교환)$/.test(q))return "sh";
 const shocks=q.replace(/^(?:replace|replacement of|change|r&r) (?:the )?/,"")
   .replace(/^(?:both|two|2|all four|all 4|four|4) /,"")
   .replace(/^(?:front (?:(?:and|&) )?rear|(?:left |right )?(?:front|rear)(?: left| right)?|lf|rf|lr|rr|fl|fr|rl) /,"");
 if(/^(?:suspension )?(?:shocks?|shock absorbers?)(?: replacement(?: both)?| pair)?(?: (?:lf|rf|lr|rr|fl|fr|rl|(?:left|right) (?:front|rear)) shock (?:is )?leaking)?$/.test(shocks))return "sh";
 const stems=q.replace(/^valve stems? (?:replace|change) /,"").replace(/^(?:replace|change|r&r) /,"");
 if(/^(?:(?:both|two|2|four|4) )?(?:(?:front|rear) )?(?:(?:tires?|tyres?|wheel) )?valve stems?(?: replacement)?(?: on (?:both )?(?:front|rear) (?:wheels?|tires?|tyres?))?$/.test(stems))return "vs";
 const bead=q.replace(/^(?:tire|tyre) repair /,"");
 if(/^(?:(?:apply )?(?:(?:tire|tyre|wheel) )?bead (?:seal|sealing|reseal|resealing|leak repair)|reseal (?:both )?(?:(?:tire|tyre|wheel) )?beads?)(?: on (?:both )?(?:front|rear) (?:tires?|tyres?|wheels?))?(?: air (?:is )?leaking (?:from|form) (?:the )?bead)?$/.test(bead))return "be";
 if(/^(?:adjust toe|toe adjustment|(?:adjust toe )?(?:perform )?(?:(?:4|four) )?(?:wheel )?alignment(?: (?:and )?toe adjustment)?(?: after (?:(?:front|rear) )?(?:suspension )?(?:shocks?|shock absorbers?) replacement)?)$/.test(q))return "wa";
 return "";
}
// Match only explicit axle repairs. Generic service covers all four wheels.
function brakeRepair(q){
 const detail=q.replace(/^r&r /,"replace ").replace(/\s*(?:[+&]|\band\b)\s*/g," ").replace(/\s+/g," ");
 if(/^(?:(?:perform )?(?:all |both )?(?:4 wheels?|four wheels?|front rear|f r|both axles?)? ?brakes? service|brakes? service (?:all )?(?:4|four)(?: wheels?)?)$/.test(detail))return "bs";
 const axle=detail.match(/\b(front|rear|f|r)\b/g);
 if(!axle||axle.length!==1)return "";
 const side=axle[0][0];
 if(/^(?:brakes?|brake service) (?:front|rear|f|r)$/.test(detail))return side+"b";
 const task=detail.replace(/\bpads? replacement(?: with)?\b/,"replace pads").replace(/\bwith\b/g," ").replace(/\b(front|rear|f|r|brakes?)\b/g,"").replace(/\s+/g," ").trim();
 if(/^(?:(?:replace |new )?pads? (?:machine|resurface|turn) (?:rotors?|discs?)|(?:machine|resurface|turn) (?:rotors?|discs?) (?:replace |new )?pads?|(?:replace |new )?pads? (?:rotors?|discs?) (?:machining|resurfacing|resurfaced|machined))$/.test(task))return side+"m";
 if(/^(?:(?:replace |new )?pads? (?:replace |new )?(?:rotors?|discs?)(?: replacement)?|(?:replace |new )(?:rotors?|discs?) (?:replace |new )?pads?)$/.test(task))return side+"r";
 return "";
}
function serviceNames(item){
 return [display[item.key],item.short,...item.names,...(item.aliases||[])].filter(Boolean);
}
function matchItem(line,catalog){
 const q=normalizeItem(line);
 if(!q)return "";
 const normalized=q.replace(/^(?:replace|change|renew|perform|service|r&r) /,"");
 const exact=catalog.find(s=>!componentKeys.has(s.key)&&serviceNames(s).some(n=>normalizeItem(n)===(s.aliases?normalized:q)));
 if(exact)return exact.key;
 const repair=componentRepair(q)||brakeRepair(q)||suspensionOrWheel(q);
 if(repair)return repair;
 const aliases=[
 ["al",/^(?:replace )?alternator(?: assembly)?(?: replacement)?$/],
 ["st",/^(?:replace )?starter(?: motor)?(?: replacement)?$/],
 ["kf",/^(?:replace )?(?:key ?fob|fob|remote|smart key|keyless remote|key) battery(?: replacement)?$/],
 ["bc",/^(?:clean )?(?:12 ?v )?battery (?:terminals?|posts?)(?: service| cleaning| clean| corrosion)?$/],
 ["oc",/^(?:engine )?oil(?:(?: and| &| \+)? filter)?(?: change| service| replacement)$|^lof$|^(?:engine )?oil (?:and |& |\+ )?filter$/],
 ["wb",/^(?:wheel|tire|tyre) balanc(?:e|ing)$|^balance (?:wheels|tires)$/],
 ["wa",/^(?:(?:4|four) )?(?:wheel )?alignment$/],
 ["ro",/^(?:rotate tires|tire rotation|tyre rotation|rotate tyres)$/],
 ["wi",/^(?:replace )?(?:windshield )?wiper(?:s| blades?)?(?: replacement)?$/],
 ["at",/^(?:atf|(?:a ?t|auto|automatic)(?: trans(?:mission)?| gearbox)? (?:oil|fluid))(?: change| service| replacement| exchange| drain and fill)?$/],
 ["mt",/^(?:mtf|(?:m ?t|manual|standard)(?: trans(?:mission)?| gearbox)? (?:oil|fluid))(?: change| service| replacement| exchange| drain and fill)?$/],
 ["ba",/^(?:(?:12 ?v|starter|starting|car) )?battery(?: replacement| replace| test and replace)?$/],
 ["fd",/^(?:f|front) (?:diff|differential)(?: (?:fluid|oil|gear oil))?(?: (?:service|replacement|change|flush))?$/],
 ["rd",/^(?:r|rear) (?:diff|differential)(?: (?:fluid|oil|gear oil))?(?: (?:service|replacement|change|flush))?$/],
 ["bf",/^brake fluid(?: (?:change|service|flush|replacement|exchange))?$/],
 ["cf",/^(?:cabin|pollen)(?: air)? filter(?: replacement)?$/],
 ["ef",/^engine air filter(?: replacement)?$/],
 ["fb",/^(?:f|front) brake service$/],
 ["rb",/^(?:r|rear) brake service$/],
 ["ma",/^(?:maf|mass air ?flow)(?: sensor)?(?: service| cleaning| clean)?$/],
 ["tb",/^throttle body(?: service| cleaning| clean)?$/],
 ["bt",/^(?:drive |serpentine )?belts? (?:w |with |and |\+ |& )?tensioner$/],
 ["db",/^(?:drive|serpentine) belts?(?: only| replacement| without tensioner)?$/],
 ["sp",/^spark ?plugs?(?: replacement)?$/],["co",/^radiator (?:flush|coolant (?:change|exchange))$|^(?:coolant|cooling system) (?:flush|replacement|change|exchange|service)$/],
 ["ac",/^(?:climate control(?: service)?|(?:a\s?c )?evaporator clean(?:ing)?)$/],
 ["me",/^(?:mes|major emissions service)$/],["tr",/^(?:flat )?tires? (?:puncture )?repair$/],
 ["ti",/^(?:\d+ )?(?:new )?tires?(?: replacement)?$/],
 ["lb",/^(?:light |headlight |headlamp |brake light )?bulbs?(?: replacement)?$/]
 ];
 return aliases.find(a=>a[1].test(normalized))?.[0]||"";
}
function parseBatch(text,catalog){
 const input=text.replace(/\r/g,"").trimEnd();
 if(!input.trim()||input.length>12000)throw Error("Use 1–30 short rows.");
 if(/^\s*(?:FIRST NAME|LAST NAME|VEHICLE)\s*[:：\t]/im.test(input))return parseExcerpt(input,catalog);
 const rows=input.split("\n").filter(s=>s.trim());
 if(rows.length>30)throw Error("Paste up to 30 rows at a time.");
 return rows.map((row,i)=>{
  const cells=row.split(row.includes("\t")?"\t":"|").map(clean);
  const id="Row "+(i+1)+" — ";
  if(cells.length!==4||!cells[3])throw Error(id+"use name, year, model and services in four columns.");
  const [name,year,raw,services]=cells,model=modelText(raw);
  const issue=validatePerson({name,year,model});
  if(issue)throw Error(id+issue);
  if(!model&&!name)throw Error(id+"add a model or a first name so you can identify this draft.");
  const items=new Map();let missed=0;
  const parts=services.split(/[;,，；]/).map(clean).filter(Boolean);
  if(!parts.length)throw Error(id+"add at least one recommendation.");
  for(const line of parts){
   const k=matchItem(line,catalog);
   if(k)items.set(k,"");else missed++;
  }
  missed+=removeConflicts(items);
  return {name,year,model,items,missed,share:false,lang:0,state:"check",origin:"Pasted"};
 });
}
function parsePasted(text){
 const val=text.trimEnd();
 if(!val.trim())throw Error("Paste at least one service.");
 if(val.length>12000)throw Error("Paste a shorter excerpt.");
 if(/^\s*(?:first name|last name|vehicle)\s*[:：\t]/im.test(val)||val.includes("|")||val.includes("\t"))return parseBatch(val,catalog);
 const lines=val.split(/[\n,;；，]+/).map(s=>clean(s).replace(/^[-•*]\s*/,"")).filter(Boolean);
 if(!lines.length)throw Error("Paste at least one service.");
 const items=new Map();let missed=0;
 for(const line of lines){const k=matchItem(line,catalog);if(k)items.set(k,"");else missed++}
 missed+=removeConflicts(items);
 return [{name:"",year:"",model:"",items,missed,state:"check",lang:0}];
}
function normalizeModel(raw){
 const s=modelText(raw).replace(/^mazda\s+(?=(?:cx|mx|rx|mpv|tribute|b-series))/i,"").replace(/^mazda\s+([2356])\b/i,"Mazda$1").toUpperCase();
 return Object.keys(models).find(k=>models[k].toUpperCase()===s)||"";
}
function draftFrom(data){
 const model=normalizeModel(data.model);
 const missing=!!data.model&&!model||!!data.year&&!/^20\d{2}$/.test(data.year);
 return {lang:0,model,year:model&&!missing?data.year:"",name:data.name,items:data.items,missed:data.missed,missing,state:"check"};
}
function safeVehicleText(raw){
 const value=clean(raw);
 return /^[\p{L}\p{N}][\p{L}\p{M}\p{N} .+'’()&,/\-]{0,89}$/u.test(value)&&
   !/https?|www\.|\/\/|[a-z0-9]{17}|\d{5}|(?:\d[ .-]*){7}/i.test(value)&&
   !/[a-hj-npr-z0-9]{8}[0-9x][a-hj-npr-z0-9]{4}\d{4}/i.test(value.replace(/[ .-]/g,""))?value:"";
}
function advisorVehicle(d){
 if(!d.custom)return vehicle(d);
 return [d.year,safeVehicleText(d.make),safeVehicleText(d.other)].filter(Boolean).join(" ");
}
// Only directory matches and established Mazda codes can identify a car in a link.
function shareable(d){
 return encodeGuide(d.custom&&!d.ref?{...d,year:"",model:""}:d);
}
function sms(d,href){
 const first=clean(d.name).split(" ")[0],car=advisorVehicle(d);
 const text=[(first?"Hi "+first+", here":"Here")+"'s a closer look at the services we recommend for your "+(car||"vehicle")+" and how each one helps.",
 (first?first+"，":"")+"您好！請按以下連結，了解"+(car?"您的 "+car+" ":"")+"今次建議的保養項目、原因及好處。",
 (first?first+"，":"")+"您好！请点击以下链接，了解"+(car?"您的 "+car+" ":"")+"本次建议的保养项目、原因和好处。",
 (first?first+" 님, ":"")+"안녕하세요. 아래 링크에서 "+(car?car+" 차량에 ":"고객님 차량에 ")+"권장하는 정비 항목과 각 작업이 필요한 이유를 확인해 주세요."];
 return text[d.lang]+"\n"+href;
}
(function advisor(){
 const $=id=>document.getElementById(id);
 const create=(tag,cls,text)=>{const node=document.createElement(tag);if(cls)node.className=cls;if(text)node.textContent=text;return node};
 const button=(text,handler)=>{const b=create("button","",text);b.type="button";b.onclick=handler;return b};
 const option=(text,value)=>{const o=create("option","",text);o.value=value;return o};
 const blank=()=>({name:"",year:"",model:"",items:new Map(),lang:0,state:"manual",missed:0});
 let d=blank(),rows=[d],revision=0;
 const boxes=new Map(),eligible=new Set(["sp","bf","cf","ef","fd","rd","co","me"]);
 const guideURL="https://driveforma.ai/lane";
 // The planner groups some body styles and powertrains under their base model.
 // Use its Canadian vehicle rows for the picker, independently of interval coverage.
 const allKeys=Object.keys(models).sort((a,b)=>models[a].localeCompare(models[b],"en",{numeric:true}));
 const byYear=new Map();
 function include(year,name){
   if(!byYear.has(year))byYear.set(year,new Set());
   byYear.get(year).add(name);
 }
 for(const {year,model,engine} of window.LaneMazda?.rows||[]){
   include(year,model);
   if(model==="Mazda3")include(year,"Mazda3 Sport");
   if(model==="MX-5"&&year>=2017)include(year,"MX-5 RF");
   if(/\bPHEV\b/.test(engine))include(year,model+" PHEV");
   if(/\bHybrid\b/.test(engine))include(year,model+" Hybrid");
 }
 const latest=Math.max(0,...byYear.keys());
 // Preserve the pre-planner years offered by the advisor.
 for(let year=2000;year<=2004;year++){
   for(const name of ["B-Series","MPV","MX-5"])include(year,name);
   if(year>=2001)include(year,"Tribute");
   if(year>=2003)include(year,"Mazda6");
   if(year>=2004)for(const name of ["Mazda3","Mazda3 Sport","RX-8"])include(year,name);
 }
 const vin=$("vin"),make=$("make"),other=$("model-other"),picker=$("model");
 const {vehiclePattern,patternYear,decodePattern}=window.LaneVin;
 const normalized=s=>clean(s).toLowerCase().replace(/[^a-z0-9]/g,"");
 // Match case, spacing and hyphens without conflating, for example, a plus model with its base.
 const modelKey=value=>clean(value).toLowerCase().replace(/[ -]/g,"");
 const makes=new Map([["mazda","Mazda"]]),directory=new Map();
 for(const [ref,[brand,model]] of Object.entries(window.LaneAdvisorVehicles||{})){
   const makeKey=normalized(brand);
   makes.set(makeKey,brand);
   if(!directory.has(makeKey))directory.set(makeKey,[]);
   directory.get(makeKey).push({ref,model});
 }
 $("makes").replaceChildren(...[...makes.values()].sort().map(v=>option(v,v)));
 function availableModels(brand,year){
   const options=new Map();
   for(const {ref,model} of directory.get(normalized(brand))||[]){
     if(!guideVehicle(ref,year))continue;
     const key=modelKey(model);
     if(!options.has(key)||/[a-z]/.test(model))options.set(key,{ref,model});
   }
   return options;
 }
 let suggested=new Map();
 function suggestModels(){
   suggested=availableModels(d.make,d.year);
   const names=d.custom?[...suggested.values()].map(x=>x.model).sort():[];
   $("model-list").replaceChildren(...names.map(v=>option(v,v)));
 }
 function matchGuide(){
   d.ref=d.custom?suggested.get(modelKey(d.other))?.ref:"";
   if(d.custom)$("model-note").textContent=d.ref?"The vehicle will appear in the message and service guide.":
     d.other?"This model isn’t listed for that make and year. It appears in the message only.":
     "Choose a suggested model or enter one manually.";
 }
 function modelOptions(year){
   const names=byYear.get(latest&&year>latest?latest:year);
   return names?allKeys.filter(k=>names.has(models[k])):allKeys;
 }
 function vehicleFields(){
   const year=Number(d.year),keys=modelOptions(year);
   if(d.model&&!keys.includes(d.model)){
     d.model="";
     d.missing=true;
   }
   $("year").value=d.year;
   make.value=d.make??(d.model?"Mazda":"");
   $("model-picker").hidden=!!d.custom;
   $("model-entry").hidden=!d.custom;
   const extras=d.year?[...availableModels("Mazda",d.year).values()].filter(x=>!normalizeModel(x.model)).sort((a,b)=>a.model.localeCompare(b.model)):[];
   picker.replaceChildren(option(d.year?"Select model":"Generic",""),...keys.map(k=>option(models[k],k)),
     ...extras.map(x=>option(x.model,x.ref)),option("Other model","other"));
   picker.value=d.model;
   other.value=d.other||"";
   suggestModels();
   matchGuide();
   if(!d.custom)$("model-note").textContent=
     !make.value?"Choose a Mazda model or enter another make. Leave all three fields blank for a general guide.":
     !year?"Choose a year to filter Mazda models.":
     latest&&year>latest?"Showing "+latest+" models as suggestions. Confirm the "+year+" model.":
     "Showing Mazda models for "+year+". Choose Any to clear the year.";
 }
 // A pending response belongs to exactly one edit of one draft.
 let lookup=null;
 function vinMessage(text="",warning=false){
   const status=$("vin-status");
   status.textContent=text;
   status.hidden=!text;
   status.setAttribute("data-tone",warning?"warning":"normal");
   $("vin-help").hidden=!!text;
 }
 function cancelLookup(clear=true){
   lookup?.controller?.abort();
   lookup=null;
   if(clear)vin.value="";
   vin.removeAttribute("aria-invalid");
   vinMessage();
 }
 vin.oninput=()=>{cancelLookup(false);dirty();refresh(false)};
 vin.onblur=async()=>{
   if(!vin.value.trim())return;
   const pattern=vehiclePattern(vin.value),year=patternYear(pattern);
   if(!pattern||!year||Number(year)<2000||Number(year)>lastYear){
     vin.setAttribute("aria-invalid","true");
     vinMessage(!pattern||!year?"Check the 17 characters, or clear the VIN and enter the vehicle manually.":"This year is outside the guide range. Clear the VIN to enter manually.",true);
     refresh(false);
     return;
   }
   cancelLookup();
   const controller=window.AbortController?new window.AbortController():null;
   const request=lookup={controller};
   const timer=controller&&setTimeout(()=>controller.abort(),12000);
   // A correction made during lookup must not inherit a previous vehicle.
   d.year=year;
   d.make=d.model=d.other="";
   d.custom=d.missing=d.partialMake=false;
   vehicleFields();
   vinMessage("Looking up the make and model.");
   dirty();refresh(false);
   let result;
   try{result=await decodePattern(pattern,controller?.signal)}
   catch{/* Keep manual entry available when the service is unavailable. */}
   finally{if(timer)clearTimeout(timer)}
   if(lookup!==request)return;
   lookup=null;
   const brand=safeVehicleText(result?.make),model=safeVehicleText(result?.model);
   d.make=makes.get(normalized(brand))||brand;
   const mazda=d.make==="Mazda";
   const name=model.replace(/^MX-5 Miata( RF)?$/i,"MX-5$1");
   const code=mazda&&(normalizeModel(name)||normalizeModel("Mazda "+name));
   d.model=code&&modelOptions(+year).includes(code)?code:"";
   d.custom=!!((brand&&!mazda)||(model&&!d.model));
   d.other=d.custom?model:"";
   d.partialMake=!!model&&!brand;
   d.missing=false;
   vehicleFields();
   const complete=!!(brand&&model);
   vinMessage(complete?"Vehicle filled. Confirm the year, make and model.":result?
     "Partial match. Check the year and complete any missing fields.":
     "Only the year could be read from the VIN. Confirm it and enter the make and model.",!complete);
   dirty();refresh(false);
 };
 function manualChange(){
   cancelLookup();d.missing=false;dirty();
 }
 make.oninput=()=>{
   manualChange();
   if(normalized(make.value)!==normalized(d.make??(d.model?"Mazda":""))){
     // Preserve a model-only partial result when completing an unknown make.
     if(!d.custom||d.make&&!d.partialMake)d.other="";
     d.model="";
     d.custom=!!make.value.trim()&&(normalized(make.value)!=="mazda"||!!d.other);
   }
   d.make=make.value;
   vehicleFields();refresh(false);
 };
 make.onchange=()=>{
   d.partialMake=false;
   d.make=makes.get(normalized(make.value))||clean(make.value);
   vehicleFields();refresh(false);
 };
 other.oninput=()=>{manualChange();d.other=other.value;matchGuide();refresh(false)};
 picker.onchange=()=>{
   manualChange();
   const extra=guideVehicle(picker.value,d.year);
   d.custom=!!extra||picker.value==="other";
   d.model=d.custom?"":picker.value;
   d.make=picker.value?"Mazda":"";
   d.other=extra?.[1]||"";
   vehicleFields();refresh(false);
   if(d.custom)other.focus();
 };
 $("year").onchange=()=>{manualChange();d.year=$("year").value;vehicleFields();refresh(false)};
 function resetCopy(){
   revision++;$("fallback").value="";$("fallback").hidden=true;
 }
 function dirty(){
   if(d.state==="ready")d.state="check";
 }
 function queue(){
  $("queue").hidden=rows.length===1&&d.state==="manual";
  $("rows").replaceChildren(...rows.map((r,i)=>{
    const head=[clean(r.name),advisorVehicle(r)].filter(Boolean).join(" · ")||"Guide "+(i+1);
    const node=button(head,()=>select(r));
    node.setAttribute("aria-pressed",String(r===d));
    const caption={manual:"Draft",waiting:"Waiting for parts",check:"Needs review",ready:"Reviewed"}[r.state];
    node.append(create("small","",caption+" · "+r.items.size+" selected"));
    return node;
  }));
 }
 function select(row){
   cancelLookup();
   d=row;
   search.value="";
   filterChoices();
   $("name").value=d.name;
   $("cca-rated").value=d.cca?.[0]??"";
   $("cca-tested").value=d.cca?.[1]??"";
   for(const reset of remember)reset();
   vehicleFields();
   refresh();
 }
 function add(incoming){
   if(d.state==="manual"&&!d.name&&!d.items.size&&!d.model&&!d.make&&!d.other&&!d.year)rows=rows.filter(r=>r!==d);
   for(const row of incoming){
     if(+row.year>lastYear){row.year="";row.missing=true}
   }
   rows.push(...incoming);select(incoming[0]);
 }
 function picked(){
   const fragments=[];
   for(const key of advisorOrder){
     if(!d.items.has(key))continue;
     const group=create("label","service",display[key]),reason=create("select");
     reason.setAttribute("aria-label","Why recommend "+display[key]+"?");
     const reasons=[["","General"],["i","Inspection"]];
     if(eligible.has(key))reasons.push(["k","Shop mileage"],["t","Shop interval"]);
     for(const [value,text] of reasons)reason.append(option(text,value));
     reason.value=d.items.get(key);
     reason.onchange=()=>{d.items.set(key,reason.value);dirty();refresh(false)};
     group.append(reason);fragments.push(group);
   }
   $("picked").replaceChildren(...fragments);
 }
 function refresh(rebuild=true){
   resetCopy();queue();
   for(const [key,input] of boxes)input.checked=d.items.has(key);
   $("total").textContent=String(d.items.size);
   $("clear").disabled=!d.items.size;
   $("language").textContent=labels.buttons[d.lang];
   $("subject").textContent=d.model||d.ref?vehicleHeading(d,d.lang):labels.guide[d.lang];
   $("subject").lang=labels.locale[d.lang];
   $("empty").hidden=!!d.items.size;
   $("langs").value=labels.langs[d.lang];
   if(rebuild)picked();
   const warn=[];
   if(d.missing)warn.push(d.year?"The previous model isn’t listed for "+d.year+". Choose a model or set Year to Any.":"Vehicle not recognized. Choose a model or use a generic guide.");
   if(d.missed)warn.push(`${d.missed} unmatched or conflicting item${d.missed===1?"":"s"} omitted. Compare with the original list before copying.`);
   $("matching").hidden=!warn.length;$("matching").textContent=warn.join(" ");
   $("review").hidden=d.state==="manual";$("status").value=d.state;
   const test=batteryTest(d);
   $("battery-test").hidden=!d.items.has("ba");
   $("cca-summary").setAttribute("data-review",String(!!(test?.review||test?.error)));
   $("cca-summary").textContent=!test?"Optional. Use the same CCA standard for both readings, or leave both blank.":test.error||
     (test.percent+"% of rated CCA · "+(!test.gap?"Matches rating. ":Math.abs(test.gap)+" CCA "+(test.gap<0?"above":"below")+" rating. ")+
       (test.review?"Review for replacement. Confirm the tester result and retest if undercharged.":"No shop threshold reached. Check the tester result."));
   const pending=!!lookup||!!vin.value.trim();
   const problem=pending?"Finish the VIN lookup or clear the VIN.":
     validatePerson(d)||test?.error,hash=pending?"":shareable(d);
   const allowed=!!hash&&!problem&&["ready","manual"].includes(d.state);
   const link=hash?guideURL+hash:"";
   $("copy").disabled=$("link").disabled=!allowed;
   $("text").lang=labels.locale[d.lang];
   $("text").value=allowed?sms(d,link):"";
   $("preview").hidden=!link;
   if(link)$("preview").href=link;else $("preview").removeAttribute("href");
   $("tip").textContent=problem||(d.state==="waiting"?"Preview only while parts pricing is pending.":!hash?"":d.state==="check"?"Check the services, then select “Checked against estimate” to copy.":"Copy into TruVideo. Confirm the recipient before sending.");
 }
 async function copy(linkOnly){
   if($(linkOnly?"link":"copy").disabled)return;
   resetCopy();const current=revision,value=linkOnly?guideURL+shareable(d):$("text").value;
   try{
    await navigator.clipboard.writeText(value);
    if(revision===current)$("tip").textContent=linkOnly?"Link copied.":"Message and link copied. Paste into TruVideo.";
   }catch{
    if(revision!==current)return;
    const f=$("fallback");f.hidden=false;f.value=value;f.focus();f.select();
    $("tip").textContent="Copy the selected text manually.";
   }
 }
 $("year").append(option("Any",""));
 const lastYear=Math.max(latest,new Date().getFullYear()+2);
 for(let y=lastYear;y>=2000;y--)$("year").append(option(String(y),String(y)));
 labels.buttons.forEach((name,i)=>{
   const item=option(name,labels.langs[i]);item.lang=labels.locale[i];$("langs").append(item);
 });
 $("langs").onchange=()=>{
   const i=labels.langs.indexOf($("langs").value);
   if(i>=0){d.lang=i;refresh(false)}
 };
 // Filter the existing checkboxes without changing a draft or its review status.
 const search=$("service-search"),sections=[];
 function filterChoices(){
   const q=normalizeItem(search.value).replace(/\ba c\b/g,"ac"),terms=q.split(" ");
   const exact=q&&matchItem(q,catalog),specific=componentKeys.has(exact);
   let found=0;
   for(const {group,entries} of sections){
     let visible=0;
     for(const {key,label,words} of entries){
       label.hidden=key!==exact&&(specific||!terms.every(term=>term==="ac"?words.split(" ").includes(term):words.includes(term)));
       if(!label.hidden)visible++;
     }
     group.hidden=!visible;
     found+=visible;
   }
   $("search-empty").hidden=found>0;
 }
 search.oninput=filterChoices;
 search.onkeydown=e=>{
   if(e.key==="Escape"&&!e.isComposing){e.preventDefault();search.value="";filterChoices()}
 };
 for(const [title,items] of groups){
   const group=create("fieldset"),grid=create("div","grid");
   const entries=[];
   sections.push({group,entries});
   group.append(create("legend","",title),grid);
   for(const key of items){
    const label=create("label","pick"),input=create("input");input.type="checkbox";input.value=key;input.autocomplete="off";
    input.onchange=()=>{
      dirty();
      if(input.checked){
       for(const choices of serviceAlternatives)if(choices.includes(key))for(const other of choices)if(other!==key)d.items.delete(other);
       d.items.set(key,"");
      }else{d.items.delete(key);if(key==="ba")clearBattery()}
      refresh();
    };
    label.append(input,display[key]);boxes.set(key,input);grid.append(label);
    const item=catalog.find(s=>s.key===key);
    entries.push({key,label,words:normalizeItem([title,...serviceNames(item),...(item.brief||[]),item.keywords||""].join(" ")).replace(/\ba c\b/g,"ac")});
   }
   $("choices").append(group);
 }
 $("copy").onclick=()=>copy(false);$("link").onclick=()=>copy(true);
 $("status").onchange=()=>{d.state=$("status").value;refresh(false)};
 $("name").oninput=()=>{d.name=$("name").value;refresh(false)};
 function clearBattery(){
  delete d.cca;
  $("cca-rated").value=$("cca-tested").value="";
  for(const reset of remember)reset();
 }
 $("cca-rated").oninput=$("cca-tested").oninput=()=>{
  d.cca=[$("cca-rated").value,$("cca-tested").value];
  dirty();refresh(false);
 };
 const remember=[
  wholeNumber($("cca-rated"),4),wholeNumber($("cca-tested"),4),
  guardEntry($("name"),s=>s.length<=48&&/^[\p{L}\p{M} '’·.\-　]*$/u.test(s)?s:null,
   "Use letters, spaces and name punctuation only.")
 ];
 $("clear").onclick=()=>{d.items.clear();clearBattery();dirty();refresh()};
 $("reset").onclick=()=>{d.make=d.other=d.model=d.name=d.year="";d.custom=d.partialMake=false;d.missing=false;clearBattery();dirty();select(d)};
 const pasteClose=()=>{$("paste-box").hidden=true;$("paste").value="";$("notice").textContent=""};
 $("new").onclick=()=>{pasteClose();add([blank()]);vin.focus()};
 $("remove").onclick=()=>{rows=rows.filter(r=>r!==d);if(!rows.length)rows=[blank()];select(rows[0])};
 $("paste-open").onclick=()=>{$("paste-box").hidden=false;$("paste").focus()};
 $("paste-close").onclick=pasteClose;
 $("two").onclick=()=>{$("paste").value="Sam | 2025 | CX-90 | Front diff, rear diff, cabin filter\nAlex | 2023 | CX-5 | Brake fluid, spark plugs";$("notice").textContent=""};
 $("excerpt").onclick=()=>{$("paste").value="FIRST NAME: Alex\nVEHICLE: 2023 MAZDA CX-5\nAdditional Service Recommendations\nCabin filter\nSpark plugs\nBrake fluid";$("notice").textContent=""};
 $("import").onclick=()=>{
   try{
    const incoming=parsePasted($("paste").value).map(draftFrom);
    pasteClose();add(incoming);
   }catch(e){$("notice").textContent=e.message}
 };
 window.addEventListener("pagehide",()=>{pasteClose();rows=[blank()];select(rows[0])});
 select(d);
})();
