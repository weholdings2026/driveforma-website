"use strict";
// Vehicle identity comes from official listings. Maintenance rules are separate,
// market-specific, and always carry an independent source and scope.
window.LaneMarket=(()=>{
 const manuals={"Alfa Romeo":[null,"https://www.alfaromeoconnect.com/en-us/my-vehicle/vehicle-information.html"],"Maserati":["https://ownerdocumentation.maserati.com/","https://ownerdocumentation.maserati.com/"],
 "Toyota": [
  "https://www.toyota.ca/en/owners/maintenance-schedule/",
  "https://www.toyota.com/owners/warranty-owners-manuals"
 ],
 "Lexus": [
  "https://www.lexus.ca/en/maintain-your-lexus/maintenance-schedule/",
  "https://www.lexus.com/manuals"
 ],
 "Honda": [
  "https://www.honda.ca/en/service-parts/maintenance-schedules",
  "https://mygarage.honda.com/s/manuals-search?brand=honda"
 ],
 "Acura": [
  "https://www.acura.ca/en/service-parts/maintenance-schedules",
  "https://mygarage.honda.com/s/manuals-search?brand=acura"
 ],
 "Nissan": [
  "https://maintenance-schedules.nissan.ca/years/?LocaleID=en_CA",
  "https://www.nissanusa.com/maintenance-schedules/years/?LocaleID=en_US"
 ],
 "Infiniti": [
  "https://maintenance-schedules.infiniti.ca/maintenance-schedules/years/?LocaleID=en_CA&MakeID=68",
  "https://www.infinitiusa.com/maintenance-schedules/years/?LocaleID=en_US&MakeID=68"
 ],
 "Mitsubishi": [
  "https://www.mitsubishi-motors.ca/en/owners/know-your-mitsubishi/owners-manuals",
  "https://owners.mitsubishicars.com/s/vehicle-resources/"
 ],
 "Subaru": [
  "https://www.subaru.ca/WebPage.aspx?WebSiteID=282&WebPageID=18541",
  "https://www.subaru.com/owners/vehicle-resources.html"
 ],
 "Hyundai": [
  "https://www.hyundaicanada.com/en/owners-section/maintenance",
  "https://www.hyundaiusa.com/us/en/maintenance-schedule"
 ],
 "Kia": [
  "https://ownersmanual.kia.com/",
  "https://ownersmanual.kia.com/"
 ],
 "Ford": [
  "https://www.ford.ca/support/owner-manuals",
  "https://www.ford.com/support/owner-manuals"
 ],
 "Lincoln": [
  "https://www.lincolncanada.com/support/owner-manuals",
  "https://www.lincoln.com/support/owner-manuals"
 ],
 "Buick": [
  "https://www.buick.ca/en/support/vehicle/manuals-guides",
  "https://www.buick.com/support/vehicle/manuals-guides"
 ],
 "GMC": [
  "https://www.gmccanada.ca/en/support/vehicle/manuals-guides",
  "https://www.gmc.com/support/vehicle/manuals-guides"
 ],
 "Chevrolet": [
  "https://www.chevrolet.ca/en/support/vehicle/manuals-guides",
  "https://www.chevrolet.com/support/vehicle/manuals-guides"
 ],
 "Cadillac": [
  "https://www.cadillaccanada.ca/en/support/vehicle/manuals-guides",
  "https://www.cadillac.com/support/vehicle/manuals-and-guides"
 ],
 "Mopar": [
  "https://www.mopar.com/en-ca/my-vehicle/vehicle-information.html",
  "https://www.mopar.com/en-us/my-vehicle/vehicle-information.html?redirect=ms"
 ],
 "Jaguar": [
  "https://www.ownerinfo.jaguar.com/",
  "https://www.ownerinfo.jaguar.com/"
 ],
 "Land Rover": [
  "https://www.ownerinfo.landrover.com/",
  "https://www.ownerinfo.landrover.com/"
 ],
 "Porsche": [
  "https://manual.porsche.com/",
  "https://manual.porsche.com/"
 ],
 "Volkswagen": [
  "https://maintenance.vw.ca/",
  "https://maintenance.vw.com/"
 ],
 "Audi": [
  "https://www.audimaintenance.ca/",
  "https://maintenance.audiusa.com/"
 ],
 "BMW": [
  "https://bao.bmwgroup.com/",
  "https://www.bmwusa.com/owners-manuals.html"
 ],
 "Mercedes-Benz": [
  "https://www.mercedes-benz.ca/en/owners/service-warranty-manuals",
  "https://www.mbusa.com/en/owners/manuals"
 ],
 "MINI": [
  "https://www.mini.ca/en/discover/owners-manual",
  "https://www.miniusa.com/owners/tools-support/owner-manuals.html"
 ],
 "Genesis": [
  "https://www.genesis.com/ca/en/owners/owners-resources/download-centre.html",
  "https://ownersmanual.genesis.com/"
 ],
 "Volvo": [
  "https://www.volvocars.com/en-ca/support/",
  "https://www.volvocars.com/us/support/"
 ],
 "Polestar": [
  "https://www.polestar.com/en-ca/manual/",
  "https://www.polestar.com/us/manual/"
 ],
 "Rivian": [
  "https://rivian.com/en-CA/support/vehicle-docs",
  "https://rivian.com/support/vehicle-docs"
 ],
 "Tesla": [
  "https://www.tesla.com/ownersmanual/",
  "https://www.tesla.com/ownersmanual/"
 ],
 "smart": [
  null,
  "https://www.mbusa.com/en/smart/smart-manuals"
 ],
 "Mazda": [
  "https://www.mazda.ca/en/mazda-owners/Overview/owner-manuals/",
  "https://www.mazdausa.com/owners/how-to-use-my-mazda"
 ]
};
 const sources={
   CA:["Natural Resources Canada","https://open.canada.ca/data/en/dataset/98f1a129-f628-4ce4-b24d-6f16bf24dd64"],
   US:["FuelEconomy.gov","https://www.fueleconomy.gov/feg/download.shtml"],
   MX:["CONUEE","https://www.datos.gob.mx/dataset/catalogo_rendimiento_combustible_vehiculos_ligeros_venta_mexico"]
 };

 function manual(country,make){
  if(country==="MX")return ({
   Mazda:"https://www.mazda.mx/servicio-mazda/mantenimiento-mazda/mantenimiento",
   Chevrolet:"https://www.chevrolet.com.mx/servicios-de-asistencia/manual-de-propietario",
   Lexus:"https://www.lexus.mx/servicio",
   Honda:"https://www.honda.mx/web/pdf/maintenance/MenuServicioHonda.pdf",
   Porsche:"https://www.porsche.com/mexico/accessoriesandservice/porscheservice/vehicleinformation/",
   "Land Rover":"https://www.landrover.com.mx/ownership/contact-us/faq.html"
  })[make]||"";
  if(make==="Scion")return manuals.Toyota[country==="CA"?0:1];
  if(make==="Aston Martin")return "https://www.astonmartin.com/en/owners/owners-guides";
  if(make==="Rolls-Royce")return "https://www.rolls-roycemotorcars.com/en_US/ownership/your-motor-car.html";
  const name=["Ram","Chrysler","Dodge","Jeep","FIAT"].includes(make)?"Mopar":make;
  return manuals[name]?.[{CA:0,US:1}[country]]||"";
 }
 // Model matching uses boundaries so that a CX-5 cannot match a CX-50.
 const hondas={
  Honda:{"CIVIC":[2006,2016],"PILOT":[2006,2019],"CR-V":[2007,2017],"ACCORD":[2006,2018],"RIDGELINE":[2006,2023,2022],"ODYSSEY":[2005,2018],"FIT":[2007,2021,2020],"HR-V":[2016,2023],"ELEMENT":[2007,2011,2010],"INSIGHT":[2010,2019,2021],"CR-Z":[2011,2017,2016],"CROSSTOUR":[2012,2016,2015],"S2000":[2006,2010,2009],"PASSPORT":[2019,2019],"PRELUDE":[2026,2026]},
  Acura:{TSX:[2006,2014,2013],CSX:[2007,2012,2011],ILX:[2013,2023,2022],TLX:[2015,2021,2025],MDX:[2007,2022],RDX:[2007,2019],RLX:[2014,2021,2020],RL:[2005,2012,2011],ZDX:[2010,2014,2013],INTEGRA:[2023,2023],ADX:[2025,2025]}
 };
 const minder="Follow the codes on the dashboard first. The car tracks how you drive. Change the oil at least once a year and the brake fluid at least every three years. The numbers below are time limits. Your car may call for service sooner.|請先遵從儀錶提示，系統會按駕駛情況計算。機油最少每年更換一次，煞車油最少每三年更換一次。以下為時間上限，車輛可能提早提示。|请优先遵循仪表提示，系统会根据驾驶情况计算。机油至少每年更换一次，刹车油至少每三年更换一次。以下是时间上限，车辆可能提前提示。|계기판 코드를 먼저 확인하세요. 차가 운전 패턴에 따라 정비 시기를 알려 줍니다. 엔진 오일은 적어도 1년에 한 번, 브레이크액은 3년에 한 번 교환하세요. 아래는 최대 기간이며 차량이 더 일찍 정비를 요청할 수 있습니다.";
 const basic="Use this as a reminder to check the service list for your exact model. Each visit can include different work. Follow the manual and any earlier dashboard reminder.|這是查看該車型保養清單的提示。每次保養內容或有不同，請以手冊和較早出現的儀錶提示為準。|这是查看该车型保养清单的提醒。每次保养内容可能不同，请以手册和较早出现的仪表提示为准。|내 차의 정확한 정비 목록을 확인하기 위한 참고용입니다. 방문할 때마다 작업이 다를 수 있습니다. 사용 설명서를 따르고 계기판에 더 이른 알림이 뜨면 그에 맞춰 정비하세요.";
 // Keep intervals specific to the original sales market. A market-wide
 // service menu does not override a vehicle's own maintenance chapter.
 function mazdaMexico(r,found){
  const service="https://www.mazda.mx/servicio-mazda/mantenimiento-mazda/mantenimiento";
  const name=r.model.toUpperCase().replace(/^MAZDA\s*/,"").replace(/[^A-Z0-9]/g,"");
  if(/^BT50/.test(name))return found({},"https://www.mazda.mx/","manual");
  const three=/^3(?:SEDAN|HB|HATCHBACK|I|S|TURBO|$)/.test(name);
  const small=name.startsWith("CX30");
  const fifty=name.startsWith("CX50");
  const pdf="https://www.mazda.ca/globalassets/mazda-canada/en/pdf/manuals/vehicles/cx-50/2025_cx-50_manual_en_optimized.pdf#page=499";
  const book=small||three&&r.year===2025?
   "https://www.mazda.ca/en/digital-owners-manual/"+r.year+"/"+(small?"cx-30":"mazda3")+"/contents/"+(r.year===2026?"4802673803":"69031100")+".html":
   fifty&&r.year===2025&&/TURBO|2[.]5T/i.test(r.model+" "+r.engine)?pdf:"";
  if(book&&!/HYBRID|HIBRIDO|PHEV/.test(name)&&!r.kind){
   const rules={visit:[10000,6],oil:[10000,6],oilSevere:[5000,3],rotate:[10000,0],
    fuelFilter:[60000,0],cabin:[40000,24],cool:[192000,120,96000,60]};
   // A 2.5 L listing alone does not establish whether the engine is turbocharged.
   if(/TURBO|2[.]5T/i.test(r.model+" "+r.engine))rules.plug=[64000,0];
   else if(/^2\.0 L/.test(r.engine))rules.plug=[120000,0];
   if(three)rules.kit=[0,12];
   const visits={air:2,brakeFluid:4,beltCheck:1,brakes:1,steering:1,tires:1,lights:1,coolantCheck:1,
    suspension:2,boots:2,brakeLines:2,exhaust:2,fuelLines:4,emissions:4};
   return found(rules,book,"specific",
    "The Mexico chapter sets a six-month maximum. Follow an earlier wrench light. Count full services for filter and brake fluid changes. An extra oil change does not count as a full service.|墨西哥版手冊列明最長六個月，扳手燈提早亮起時請跟從提示。按完整保養次數計算濾芯及煞車油更換，額外換機油不計在內。|墨西哥版手册规定最长六个月，扳手灯提前亮起时请遵照提示。按完整保养次数计算滤芯和制动液更换，额外换机油不计在内。|멕시코용 설명서에 따르면 최장 주기는 6개월입니다. 렌치 표시등이 먼저 켜지면 안내를 따르세요. 필터와 브레이크액 교환은 정기 점검 횟수를 기준으로 하며 추가 오일 교환은 제외합니다.",
    {visits});
  }
  if(!/^(?:2|3|CX3|CX5|CX7|CX9|MX5)/.test(name))return;
  // The national service menu covers S1 to S12. Keep it bounded.
  const rules={},marks={};
  function group(keys,first,step){
   for(const id of keys){
    const values=[];
    for(let i=first;i<=12;i+=step)values.push([10000*i,12*i]);
    rules[id]=values[0];marks[id]=values;
   }
  }
  group(["visit","oil","rotate","brakes","tires","locks","hinges"],1,1);
  group(["airClean"],1,2);
  group(["air","boots","suspension","fuelLines","exhaust"],2,2);
  group(["brakeFluid","brakeLines","emissions","steering","beltCheck"],4,4);
  return found(rules,service,"brand",
   "Mazda Mexico’s general service packages S1 to S12. A vehicle manual or the wrench indicator may call for earlier work. Check the model-specific interval before waiting a year.|墨西哥 Mazda 一般保養套餐 S1 至 S12。車主手冊或扳手提示可能要求提早保養，請先核對車型週期，切勿直接等到一年。|墨西哥 Mazda 常规保养套餐 S1 至 S12。车主手册或扳手提示可能要求提前保养，请先核对车型周期，切勿直接等到一年。|멕시코 마쓰다의 일반 정비 패키지 S1부터 S12까지입니다. 사용 설명서나 렌치 표시등에 따라 더 일찍 정비해야 할 수 있습니다. 1년을 기다리기 전에 해당 모델 주기를 확인하세요.",{marks});
 }
 function match(r){
  const {market:c,year:y,make:b,model,engine,kind}=r;
  const us=c==="US",ca=c==="CA",s=model.toUpperCase(),ev=kind==="BEV"||kind==="FCEV";
  const guide=manual(c,b);
  const found=(rules,link,scope="specific",note="",more={})=>({rules,sources:[...new Set([link,guide].filter(Boolean))],scope,advice:note,...more});
  const general=(rules,link,note=basic)=>found(rules,link,"brand",note);
  if(ca&&b==="Mazda"&&y===2027&&(r.verified===false||s==="MX-5 (SIL)")){
   const turbo=engine.startsWith("3.3L I6 Turbo MHEV"),phev=engine==="2.5L I4 PHEV";
   if((s==="CX-70"||s==="CX-90")&&(turbo||phev)&&r.gear==="8AT"&&r.drive==="AWD"){
    const manual="https://www.manualzz.com/doc/"+(s==="CX-70"?"91521756":"91521757")+"/mazda-cx-90-2027-owner-s-manual";
    const rules={oil:[16000,12],oilSevere:[8000,6],plug:[turbo?64000:120000,0],cool:[192000,120,96000,60],
     coolEV:[192000,180,96000,60],cabin:[48000,24],rotate:[12000,0],tires:[12000,12]};
    return found(rules,manual,"specific",
     "Follow an earlier wrench light. Use the shorter oil interval for prolonged idling or low speeds, or driving mainly on unpaved or mountain roads. Count full maintenance visits for the other items.|如扳手燈提早亮起，請依提示。長時間怠速或低速行駛、主要行駛於未鋪裝道路或山路，請用較短換油週期。其他項目按完整保養次數計算。|如扳手灯提前亮起，请遵照提示。长时间怠速或低速行驶、主要行驶于未铺装道路或山路，请用较短换油周期。其他项目按完整保养次数计算。|렌치 표시등이 먼저 나오면 안내를 따르세요. 장시간 공회전이나 저속 주행, 주로 비포장도로나 산길을 달릴 때는 더 짧은 교환 주기를 적용하세요. 나머지 항목은 정기 점검 횟수로 계산합니다.",
     {flexible:true,visits:{air:4,brakeFluid:2,brakes:1,coolantCheck:1,brakeLines:2,steering:2,suspension:2,boots:2,bolts:2,body:1}});
   }
   if(["CX-30","MX-5","MX-5 RF","MX-5 (SIL)"].includes(s))return general({visit:[8000,6],tires:[8000,6],compatibleRotation:[8000,6]},
    "https://www.mazda.ca/en/mazda-owners/parts-service/service/",
    "Mazda Canada’s general service reminder. This model’s schedule is unverified. If equipped with condition-based maintenance, follow the wrench light and check the manual for the applicable oil limit.|這是 Mazda 加拿大的一般保養提示，此車型週期尚未核實。如配備車況保養監測，請依扳手燈提示並查閱手冊的換油上限。|这是 Mazda 加拿大的一般保养提示，此车型周期尚未核实。如配备车况保养监测，请按扳手灯提示并查阅手册的换油上限。|마쓰다 캐나다의 일반 정비 안내입니다. 해당 모델의 주기는 아직 확인되지 않았습니다. 상태 기반 정비 시스템이 있으면 렌치 표시를 따르고 설명서의 오일 교환 한도를 확인하세요.");
  }
  if(c==="MX"&&b==="Mazda"&&!ev&&[2025,2026].includes(y)){
   const result=mazdaMexico(r,found);
   if(result)return result;
  }
  for(const rule of window.LaneSchedules||[]){
   const result=rule(r,{c,y,b,model,engine,kind,us,ca,s,ev,guide,found,general,minder,basic,manual,hondas});
   if(result)return result;
  }
  if(c==="MX"&&b==="Land Rover"&&!ev)return general({visit:[21000,24]},guide,
   "Land Rover Mexico gives a general service interval. Driving conditions can shorten it. Follow your vehicle and InControl alerts first.|這是墨西哥 Land Rover 的一般週期。駕駛狀況可能令週期縮短，請優先遵從車輛及 InControl 提示。|这是墨西哥 Land Rover 的一般周期。驾驶状况可能使周期缩短，请优先遵循车辆及 InControl 提示。|멕시코 Land Rover의 일반 점검 주기입니다. 운행 조건에 따라 더 짧아질 수 있으니 차량 및 InControl 알림을 우선하세요.");
  if(!us&&!ca)return found({},null,"manual");
  if(us&&b==="Roush Performance"&&!kind&&/\bSupercharged\b/i.test(engine))return general({oilLimit:[3000,0]},
   "https://www.roushperformance.com/blogs/news/under-the-hood-the-importance-of-regular-oil-changes",
   "Roush suggests changing oil at 3,000 to 5,000 miles in normal use. The reminder marks the start of this range. Consider an oil change after track days and before and after extended storage.|Roush 建議一般行駛每 3,000 至 5,000 英里換機油。提示設於此範圍的起點。賽道駕駛後、長期存放前後亦可考慮換油。|Roush 建议正常行驶每 3,000 至 5,000 英里换机油。提示设在此范围的起点。赛道驾驶后、长期存放前后也可考虑换油。|Roush는 일반 주행 시 3,000~5,000마일마다 오일 교환을 권장합니다. 알림은 범위의 시작점입니다. 서킷 주행 후와 장기 보관 전후에도 오일 교환을 고려하세요.");
  if(b==="Bentley"){
   const id=/^BENTAYGA\b/.test(s)?"bentayga":/^CONTINENTAL (?:GT|GTC)\b/.test(s)?"continental":/^FLYING SPUR\b/.test(s)?"flying-spur":"";
   if(id)return found({},"https://support.bentleymotors.com/"+(id==="flying-spur"?"content/brandmaster/bentleymotors-mybentley-regions/":"")+"na/en/support-bentley/services/"+id+"-services.html","manual",
    "If connected, open My Bentley and check My car status for your service interval and warnings.|如已連線，請在 My Bentley 的 My car status 查看保養週期及警示。|如已连接，请在 My Bentley 的 My car status 查看保养周期及警示。|연결되어 있으면 My Bentley 앱의 My car status에서 정비 주기와 경고를 확인하세요.");
  }
  if(b==="Rolls-Royce")return found({},"https://www.rolls-roycemotorcars.com/en_US/ownership/technology-and-car-data.html","manual",
   "If your vehicle has active TeleServices, your authorized dealer can receive service alerts. Ask for the current list of work due for your VIN.|如已啟用 TeleServices，授權經銷商可收到保養提示。請提供車身號碼索取到期項目清單。|如已启用 TeleServices，授权经销商可收到保养提示。请提供车辆识别码索取到期项目清单。|TeleServices를 사용 중이면 공식 딜러가 정비 알림을 받을 수 있습니다. 차대번호로 필요한 정비 목록을 확인하세요.");
  if(ca&&hondas[b]&&!ev){
   const base=Object.keys(hondas[b]).find(k=>s===k||s.startsWith(k+" ")||s.startsWith(k+"("));
   if(base){
    const [from,zero,end=2026]=hondas[b][base];
    if(y>=from&&y<=end&&!(base==="MDX"&&y===2021)&&!(base==="INSIGHT"&&y>2014&&y<2019)){
     const code=y>=zero?"A0":"AB";
     return found({oilLimit:[0,12],brakeFluid:[0,36]},"https://www."+b.toLowerCase()+".ca/-/media/Brands/"+b+"/Maintenance-Schedule/PDF/Maintenance-Minder-"+code+"-Schedule---ENG.pdf","monitor",minder,{code});
    }
   }
   if(y===2005&&/^CR-V\b/.test(s)){
    const spec={oilLimit:[8000,6],oilFilter:[16000,12],rotate:[16000,0],beltCheck:[48000,24],cabin:[48000,24],plug:[176000,0],brakeFluid:[0,36],cool:[192000,120,96000,60]};
    if(/^[AM]/.test(r.gear))Object.assign(spec,r.gear.startsWith("M")?{mt:[96000,36]}:{at:[96000,36,48000,24]});
    if(["AWD","4WD"].includes(r.drive))spec.rearDiff=[96000,48];
    return found(spec,"https://techinfo.honda.com/rjanisis/pubs/om/ah/a9b0505om/enu/9b0505om.pdf#page=191");
   }
  }
  if(us&&b==="Honda"&&!ev){
   const path=y===2025&&/^CIVIC\b/.test(s)&&!/HATCH|TYPE R/.test(s)?"AT202525IOM/enu/details/131265047-12935":y===2024&&/^CR-V\b/.test(s)?"A3A02424IOM/enu/details/131240047-391987":y===2025&&/^ACCORD\b/.test(s)?"A30A2525IOM/enu/details/131236047-12935":"";
   if(path)return found({oilLimit:[0,12],brakeFluid:[0,36]},"https://techinfo.honda.com/rjanisis/pubs/OM/AH/"+path+".html","monitor",minder,{code:"US"});
  }
  if(b==="Tesla"&&/^MODEL [3YSX]\b|^CYBERTRUCK\b/.test(s)){
   const id=s.startsWith("CYBERTRUCK")?"cybertruck":"model"+s[6].toLowerCase();
   const folder=({model3:y<=2023?"2017_2023_model3":"model3",modely:y<=2024?"2020_2024_modely":"modely",models:y<=2020?"2012_2020_models":"models",modelx:y<=2020?"2015_2020_modelx":"modelx"})[id]||id;
   const spec={testBrake:[0,48],wipers:[0,12],rotate:[us?6250:10000,0]};
   if(id==="cybertruck")Object.assign(spec,{hepa:[0,24],hepaSevere:[0,12]});
   else{
    spec.cabin=[0,24];
    if(id!=="model3")spec.hepa=[0,36];
   }
   const note="Rotate earlier if the tread differs by 1.5 mm (2/32 in). Check that the wheels can swap positions. With salted winter roads, service the brake calipers every year or "+(us?"12,500 mi":"20,000 km")+", whichever comes first. Test the brake fluid sooner under heavy braking.|胎紋深度相差 1.5 毫米便提早換位，先確認輪胎能否互換。冬季常在灑鹽路上行車，每年或 "+(us?"12,500 mi":"20,000 km")+" 保養煞車卡鉗，以先到者為準。經常重煞須提早測試煞車油。|胎纹深度相差 1.5 毫米时需提前换位，先确认轮胎能否互换。冬季常在撒盐路面行车，每年或 "+(us?"12,500 mi":"20,000 km")+" 保养制动卡钳，以先到者为准。经常重刹应提前检测刹车油。|트레드 깊이 차이가 1.5mm(2/32인치)이면 위치 교환을 앞당기세요. 휠 호환성을 먼저 확인하세요. 겨울철 제설제 살포 도로를 주행하면 1년 또는 "+(us?"12,500 mi":"20,000 km")+" 중 먼저 도달할 때 브레이크 캘리퍼를 정비하세요. 급제동이 잦으면 브레이크액을 더 일찍 검사하세요.";
   return found(spec,"https://www.tesla.com/ownersmanual/"+folder+"/en_"+(us||id==="modelx"?"us":"ca")+"/GUID-E95DAAD9-646E-4249-9930-B109ED7B1D91.html","specific",note,{tesla:id});
  }
  if(ca&&b==="Subaru"&&y>=2012&&y<=2026&&!ev&&!kind&&(/^(FORESTER|IMPREZA|LEGACY|OUTBACK|TRIBECA|WRX)\b/.test(s)||y===2018&&/^(BRZ|CROSSTREK)\b/.test(s))){
   const spec={oil:[10000,6],rotate:[20000,12],brakeService:[20000,12]};
   if(y===2012||y===2018)Object.assign(spec,{brakeFluid:[60000,36],plug:[100000,60]});
   return general(spec,y===2018?"https://www.subaru.ca/content/7907/Media/General/webimage/whybuy/Subaru_Warranty_Booklet_EN.pdf#page=24":"https://www.subaru.ca/content/7907/Media/General/webimage/500k/2012_MaintenancePoster_EN.pdf");
  }
  if(us&&b==="Toyota"){
   const m=/^COROLLA\b/.test(s)&&!/HATCH|CROSS|IM\b|GR |MATRIX/.test(s)?"Corolla":/^RAV4\b/.test(s)?"RAV4":/^CAMRY\b/.test(s)?"Camry":null;
   const ok=m==="Corolla"&&(y===2008||y>=2012&&y<=2025)||m==="RAV4"&&[2008,2013,2014,2015,2016,2018,2019,2021,2023,2024].includes(y)||m==="Camry"&&[2012,2013,2014,2015,2017,2018,2021,2022,2023,2024,2025].includes(y);
   const hybrid=kind==="HEV"&&m==="Camry"&&y===2025;
   if(ok&&(!kind&&y!==2025||m==="Corolla"&&!kind||hybrid)&&(!/PRIME|HYBRID|PHEV/.test(s)||hybrid)&&(!/CAMRY/.test(s)||/\b[46] cyl/.test(engine))){
    const key=String(y).slice(2)+m,early=y<=2015&&y>2008,v6=m==="Camry"&&y>=2018&&/6 cyl/.test(engine);
    const file=early?y+"_Toyota_"+m+"_WMG"+(["15Camry","14Camry","14RAV4","13RAV4","13Corolla"].includes(key)?"_lr":""):"T-MMS-"+key;
    const spec={oil:y===2008?[5000,6]:[10000,12],rotate:[5000,6],air:[30000,36],cabin:m==="Camry"&&y>=2017?[10000,12]:key==="08Corolla"?[20000,24]:[30000,36],plug:v6?[60000,72]:[120000,144],cool:[100000,120,50000,60]};
    if(y!==2008)spec.oilSevere=[5000,6];
    if(y===2025)for(const key of ["air","cabin","plug"])spec[key][1]=0;
    const emissions=m==="Camry"&&y>=2012&&y<=2014&&/4 cyl/.test(engine);
    if(emissions)delete spec.plug;
    if(hybrid)spec.inverter=[150000,180,50000,60];
    return found(spec,"https://assets.sia.toyota.com/publications/en/omms-s/T-MMS-"+key+"/pdf/"+file+".pdf","specific","Use the specified oil. Check the guide for special driving conditions and extra inspections. Some trips call for earlier oil service.|請用指定機油，依手冊核對特殊行車條件及額外檢查，部分情況需提早換油。|请使用指定机油，按手册核对特殊驾驶条件及额外检查，部分情况需提前换油。|지정된 오일을 사용하세요. 특수 운행 조건과 추가 점검은 안내서를 확인하세요. 운행 방식에 따라 오일 교환을 앞당겨야 할 수 있습니다.",{emissions});
   }
  }
  // Only after year-specific US maintenance guides. T-TT-0262-13 Rev 3,
  // pp. 2–3 gives historical normal-use mileage, not calendar limits.
  if(us&&b==="Toyota"&&!ev&&!/SUPRA|\b(?:GR\s*)?86\b|FR-S|YARIS IA|^GR COROLLA/.test(s)){
   const link="https://www.toyota.com/owners/maintenance-schedule";
   if(y>=2010&&y<=2015&&!/FLEX|E85|FFV/.test(s)&&["","HEV","PHEV"].includes(kind||"")){
    const l=Number.parseFloat(engine);
    const four=engine.includes("4 cyl"),six=engine.includes("6 cyl"),eight=engine.includes("8 cyl");
    let miles=0;
    if(/^4RUNNER\b/.test(s)&&six&&l===4||/^FJ CRUISER\b/.test(s)&&six&&l===4)miles=10000;
    if(/^4RUNNER\b/.test(s)&&four&&l===2.7&&y===2010)miles=5000;
    if(/^HIGHLANDER\b/.test(s)){
     if(four&&l===2.7)miles=y<=2013?5000:10000;
     if(six&&(l===3.5||y===2010&&l===3.3))miles=y===2010?5000:10000;
    }
    if(/^LAND CRUISER\b/.test(s)&&eight&&l===5.7&&y!==2012)miles=y<=2011?5000:10000;
    if(/^RAV4\b/.test(s)&&(l===2.5&&four||y<=2012&&l===3.5&&six))miles=y<=2012?5000:10000;
    if(/^SIENNA\b/.test(s)&&(four&&l===2.7&&y>=2011&&y<=2013||six&&l===3.5))miles=y===2010?5000:10000;
    if(/^TACOMA\b/.test(s)&&(six&&l===4||four&&l===2.7))miles=5000;
    if(/^TUNDRA\b/.test(s)&&six&&l===4)miles=y===2010?5000:10000;
    if((/^TUNDRA\b/.test(s)||/^SEQUOIA\b/.test(s)&&y<=2013)&&eight&&l===4.6)miles=10000;
    // The catalogue does not consistently identify 5.7 L flex fuel trucks.
    if(/^AVALON\b/.test(s)&&(six&&l===3.5||four&&l===2.5&&y>=2013))miles=y>=2013?10000:5000;
    if(/^CAMRY\b/.test(s)&&(four&&l===2.5||six&&l===3.5||four&&l===2.4&&y<=2011))miles=y<=2011&&l!==2.5?5000:10000;
    if(/^MATRIX\b/.test(s)&&four&&y<=2013&&[1.8,2.4].includes(l))miles=y===2010||l===2.4?5000:10000;
    if(/^PRIUS\b/.test(s)&&four&&(l===1.8||l===1.5&&y>=2012))miles=10000;
    if(/^VENZA\b/.test(s)&&(six&&l===3.5||four&&l===2.7))miles=y<(six?2012:2013)?5000:10000;
    if(/^YARIS\b/.test(s)&&four&&l===1.5)miles=5000;
    if(miles)return found({oil:[miles,0]},"https://static.nhtsa.gov/odi/tsbs/2015/MC-10111400-9999.pdf#page=2","specific",
     "Toyota’s historical U.S. bulletin covers normal-use oil mileage with the specified oil. Verify time limits, severe use and other work in the model-year guide.|此美國 Toyota 舊版通告僅列正常行車使用指定機油的換油里數。請從當年手冊核對時間上限、嚴苛用車和其他項目。|此美国 Toyota 旧版通告仅列正常行驶使用指定机油的换油里程。请在该年款手册中核对时间上限、严苛用车和其他项目。|미국 Toyota의 과거 공지는 지정 오일을 사용한 일반 운행의 교환 거리를 다룹니다. 기간 한도와 가혹 조건, 그 외 작업은 해당 연식 안내서를 확인하세요.");
   }
   return general({visit:[5000,6],rotate:[5000,6]},link,
    "Many U.S. Toyotas have inspections and tire rotation at these visits. Confirm wheel compatibility and look up the oil interval separately. Lane has not verified your exact model’s schedule.|不少美國 Toyota 會於此週期檢查及輪胎換位。請確認輪胎相容，另查換油週期。尚未核實此型號的完整保養表。|不少美国 Toyota 在该周期检查及轮胎换位。请确认轮胎相容，另查换油周期。尚未核实该车型的完整保养表。|미국 사양 Toyota 차량은 이 시기에 점검과 타이어 위치 교환을 하는 경우가 많습니다. 휠 호환성과 오일 교환 주기는 따로 확인하세요. Lane에서 이 모델의 정확한 일정을 확인하지 못했습니다.");
  }
  if(ca&&b==="Lexus"&&!ev){
   // The check-in list applies to the first visit only. Lexus does not
   // promise identical checks at every subsequent visit or a universal oil mileage.
   const initial=[8000,6,0,0];
   return found({visit:[8000,6],tires:[8000,0],airCheck:[8000,6],brakes:initial,
    brakeLines:initial,cabinCheck:initial,compatibleRotation:initial,wiperCheck:initial},guide,"brand",
    "Check cold tire pressure monthly. At the first 8,000 km check, inspect brakes, wipers and filters. Rotate compatible wheels only. Confirm which oil interval applies, 8,000 km or 6 months, or 16,000 km or 12 months.|每月檢查冷胎胎壓。首次 8,000 公里保養包括檢查煞車、雨刷和濾芯。僅為相容輪胎換位。請確認換油週期為 8,000 公里或 6 個月，還是 16,000 公里或 12 個月。|每月检查冷胎胎压。首次 8,000 公里保养包括检查制动系统、雨刷和滤芯。仅为兼容轮胎换位。请确认换油周期为 8,000 公里或 6 个月，还是 16,000 公里或 12 个月。|매월 냉간 타이어 공기압을 확인하세요. 첫 8,000 km 점검에는 브레이크, 와이퍼, 필터 점검이 포함됩니다. 호환되는 타이어만 위치를 바꾸세요. 오일 교환 주기가 8,000 km 또는 6개월인지, 16,000 km 또는 12개월인지 확인하세요.",
    {sources:[guide,"https://www.lexus.ca/en/maintain-your-lexus/genuine-parts/air-filters/","https://www.lexus.ca/content/dam/lexus/documents/manuals/en/OM33333U/OM33333U.pdf#page=34","https://www.lexus.ca/en/know-your-lexus/coverage/extra-care-protection/"]});
  }
  if(["Toyota","Lexus"].includes(b)&&!/SUPRA|\b(?:GR\s*)?86\b|FR-S|YARIS IA/.test(s)){
   const url=b==="Toyota"?(ca?"https://www.toyota.ca/en/connect/2026/simple-ways-to-keep-your-car-feeling-new/":"https://www.toyota.com/owners/maintenance-schedule"):(ca?"https://www.lexus.ca/en/electrified/electric-vehicle-ownership/":"https://www.lexus.com/maintenance");
   return general({visit:[us?5000:8000,6]},url);
  }
  if(us&&b==="Volvo"&&y>=2022&&y<=2027)return general({visit:ev?[y===2027&&/^EX60\b/.test(s)?25000:20000,24]:[10000,12]},"https://www.volvocars.com/us/support/topic/10525/");
  if(us&&["GMC","Chevrolet"].includes(b)&&!ev&&!kind&&!/CORVETTE|2500|3500|HD\b|VOLT|EV\b/.test(s))return general({visit:[7500,0]},"https://www."+b.toLowerCase()+".com/support/vehicle/maintenance/schedule/about-ice");
  if(us&&b==="Nissan"&&y>=2014&&y<=2016&&!kind&&/^(ALTIMA|MAXIMA|SENTRA|VERSA|370Z|JUKE)\b/.test(s)){
   const spec={oil:[5000,6],cool:[105000,84,75000,60]};
   if(!s.startsWith("370Z"))spec.rotate=[5000,6];
   return found(spec,y===2015?"https://www.nissanusa.com/content/dam/Nissan/us/manuals-and-guides/shared/2015/2015-nissan-service-maintenance-guide.pdf#page=12":"https://owners.nissanusa.com/content/techpub/common/"+y+"/"+y+"-nissan-service-maintenance-guide.pdf#page="+(y===2016?11:12));
  }
  return found({},null,"manual");
 }
 // Join two independent schedules, never apply the second one to the service clock.
 // Match catalogue entries only. Do not synthesize the other market by flipping a flag.
 function comparisons(r,dir=window.LaneVehicles){
  const here=r.market||"CA",there=here==="CA"?"US":"CA",make=r.make||"Mazda",y=+r.year;
  const scope=r.market?r.scope:r.verified?"specific":"manual";
  if(!dir||!["CA","US"].includes(here)||scope==="manual"||!scope)return {};
  const mazda=window.LaneMazda,profile=r.rules||mazda?.profiles[r.profile];
  if(!profile||!Object.keys(profile).length)return {};
  function key(a){
   const text=a.model.toUpperCase(),motor=a.engine.toUpperCase(),gear=(a.gear||"").toUpperCase();
   const name=text.replace(/\b(?:FWD|AWD|RWD|4WD|2WD|4X4|4X2)\b/g,"").replace(/^MAZDA[ -]?(?=\d)/,"").replace(/[^A-Z0-9]/g,"");
   const type=a.kind||(/PHEV/.test(motor)?"PHEV":/HYBRID|MHEV/.test(motor)?"HEV":/DIESEL/.test(motor)?"Diesel":"");
   const size=motor.match(/(\d+(?:\.\d+)?)\s*L\b/)?.[1],cyl=motor.match(/\b(\d+)\s*CYL\b/)?.[1]||motor.match(/\b[IVH](\d+)\b/)?.[1];
   const boost=/SUPERCHARG/.test(motor+text)?"S":/TURBO/.test(motor+text)?"T":"";
   const box=/CVT|VARIABLE|^AV/.test(gear)?"CVT":/DCT|DUAL|^AM\d|AUTO\(AM|AUTOMATED MANUAL/.test(gear)?"D":/^M|MT$/.test(gear)?"M":/^A|AT$/.test(gear)?"A":"";
   const speeds=box==="CVT"?"":gear.match(/\d+/)?.[0]||"";
   const drive=a.drive||"";
   if(!name||!size||!cyl||!box||type==="BEV"||type==="FCEV")return;
   return {id:[name,type,+size,cyl,box].join(":"),boost,speeds,drive};
  }
  const base=key(r);
  if(!base)return {};
  const other=(dir[there]?.[y]?.[make]||[]).map(([model,engine,gear,drive,kind])=>({market:there,make,year:y,model,engine,gear,drive,kind}));
  if(make==="Mazda"&&there==="CA"&&mazda){
   const local=mazda.rows.filter(a=>a.year===y&&key(a)?.id===base.id);
   if(local.length)other.splice(0,other.length,...local);
  }
  const candidates=[];
  for(const a of other){
   const f=key(a);
   if(!f||f.id!==base.id||f.boost!==base.boost)continue;
   if(f.speeds&&base.speeds&&f.speeds!==base.speeds)continue;
   if(f.drive&&base.drive&&f.drive!==base.drive)continue;
   const peer=a.market?match(a):{rules:mazda.profiles[a.profile],sources:a.sources,scope:a.verified?"specific":"manual",visits:a.visits};
   if(peer.scope==="manual"||!peer.sources?.[0]||(peer.scope==="brand")!==(scope==="brand"))return {};
   candidates.push({peer,f});
  }
  if(!candidates.length)return {};
  const result={};
  for(const [id,rule] of Object.entries(profile)){
   const {peer}=candidates[0],alt=peer.rules[id];
   if(!alt||!Array.isArray(rule)||r.visits?.[id]||/Severe$|Load$|Other$|Green$|E85$/.test(id))continue;
   if(id==="cool"&&(profile.coolGreen||profile.coolOther))continue;
   if(candidates.some(({peer:p,f})=>p.visits?.[id]||JSON.stringify(peer.marks?.[id])!==JSON.stringify(p.marks?.[id])||JSON.stringify(alt)!==JSON.stringify(p.rules[id])||
     id==="cool"&&(p.rules.coolGreen||p.rules.coolOther)||
     /^(at|mt|cvt|dct|trans)/i.test(id)&&(!f.speeds||!base.speeds)||
     /diff|transfer/i.test(id)&&(!f.drive||!base.drive)))continue;
   const km=here==="CA"?rule:alt,mi=here==="CA"?alt:rule;
   // Printed metric/imperial equivalents are rounded by manufacturers.
   const same=(k,m)=>k===m*1.6||Math.abs(k-m*1.609344)<=Math.min(500,k*.02);
   const repeat=v=>v.length===2?[...v,...v]:v;
   const caTable=(here==="CA"?r:peer).marks?.[id],usTable=(here==="CA"?peer:r).marks?.[id];
   if(caTable||usTable){
    if(caTable&&caTable.length===usTable?.length&&caTable.every(([d,m],i)=>m===usTable[i][1]&&same(d,usTable[i][0])))continue;
   }else if(repeat(km).every((n,i)=>i%2?n===repeat(mi)[i]:same(n,repeat(mi)[i])))continue;
   result[id]={market:there,rule:alt,marks:peer.marks?.[id],source:peer.sources[0],flex:peer.flexible,scope:peer.scope};
  }
  return result;
 }
 // The selector describes how the driver shifts. The underlying rows keep
 // their original transmission codes for matching and cross-market checks.
 function transmission(value){
  const raw=String(value||"").trim().toUpperCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"");
  if(!raw||raw==="—")return "";
  if(/AUTOMAT|AUTO\b|CVT|VARIABLE|DCT|DUAL.CLUTCH|DIRECT.DRIVE|SINGLE.SPEED|^A(?:M|S|V)?\d*$|^\d+AT$|^AT\b|^AMT\b|TIPTRONIC|DSG|UNICA|REDUCTOR|ELECTRIC|^(?:DHT|DIRECTA|IVT|T\/A|AUT0MATICA)$/.test(raw))return "auto";
  if(/^M(?:T)?\s*\d*$|^\d+MT$|MANUAL|STANDARD|ESTANDAR|MECANICA/.test(raw))return "manual";
  return "unknown";
 }
 return {sources,manual,match,comparisons,transmission};
})();
