"use strict";
// Resolve only a matching region, model, year and equipment group.
(window.LaneSchedules ||= []).push(function(r,{c,y,b,model,engine,kind,us,ca,s,ev,guide,found,general,minder,basic,manual,hondas}){
  if((us||ca)&&!kind&&["Volvo","Porsche","Aston Martin"].includes(b)){
   // PCNA PNA 000 162 QG and matching inspection sheet, MY22 onward.
   // US only. The Canadian model page uses a different service limit.
   if(us&&b==="Porsche"&&engine==="4.0 L · 6 cyl"&&r.gear==="Automatic (AM-S7)"&&
      y<=2025&&((s==="718 GT4 RS"&&y>=2023)||(s==="718 SPYDER RS"&&y>=2024))){
     const oil="https://static.nhtsa.gov/odi/tsbs/2023/MC-10245042-0001.pdf";
     const inspection="https://static.nhtsa.gov/odi/tsbs/2023/MC-10245044-0001.pdf";
     const limit=[12000,12],check=[12000,24],major=[24000,48];
     return found({oil:limit,brakeLines:limit,cabin:check,boots:check,plug:check,tires:limit,wiperCheck:check,
       radiatorCheck:check,pdkClutch:[48000,72],pdkOil:[96000,144],
       brakes:check,coolantCheck:check,belt:major,fuelLines:major,air:major,exhaust:major,steering:major,brakeFluid:[0,24]},oil,"specific",
       "Porsche lists separate limits for oil service and inspection. Follow an earlier reminder or local service booklet. Ask about extra checks before track use.|Porsche 的機油保養與車輛檢查期限不同。請依車內提示或當地手冊中較早的期限保養。上賽道前請確認額外檢查項目。|保时捷的机油保养与车辆检查期限不同。请按车内提示或当地手册中较早的期限保养。上赛道前请确认额外检查项目。|포르쉐는 엔진 오일 교환과 차량 점검 주기가 다릅니다. 차량 알림이나 현지 정비 책자에 더 이른 시기가 나오면 그에 따르세요. 서킷 주행 전에는 추가 점검 항목을 확인하세요.",
       {sources:[oil,inspection,guide].filter(Boolean)});
   }

   // SPL-30-1135 appendices 2 and 4. Model guidance only. Do not infer oil
   // changes from the labour chart or include the optional pollen filter.
   if(b==="Aston Martin"&&y>=2020&&y<=2023&&/^(A8|Automatic \(S8\)|Automatic 8-spd)$/.test(r.gear)){
     const db11=y>=2022&&/^DB11 V(8|12)$/.test(s);
     const dbs=ca?(y<=2021?s==="DBS SUPERLEGGERA":s==="DBS V12"):s==="DBS";
     const v8=db11&&s==="DB11 V8"&&/^4\.0 L · 8 cyl(?: · Turbo)?$/.test(engine);
     const v12=(dbs||(db11&&s==="DB11 V12"))&&/^5\.2 L · 12 cyl(?: · Turbo)?$/.test(engine);
     if(v8||v12){
       const source="https://static.nhtsa.gov/odi/tsbs/2018/MC-10154240-9999.pdf#page="+(db11?3:5);
       return general({air:[us?30000:48000,0],plug:[v8?(us?40000:64000):(us?80000:128000),0],
         rearDiff:[us?60000:96000,0],brakeFluid:[0,24]},source,
         "Aston Martin’s 2018 checklists give these model guidelines. Check your VIN-specific booklet for revisions and engine oil limits. Clean the differential filter with each differential oil change.|依據 Aston Martin 2018 年車型保養表。請按車身號碼查閱手冊，確認修訂及機油期限。更換差速器油時要清潔濾網。|依据阿斯顿·马丁 2018 年车型保养表。请按车架号查阅手册，确认修订和机油期限。更换差速器油时要清洁滤网。|애스턴마틴의 2018년 차종별 점검표 기준입니다. 차대번호에 맞는 책자에서 변경 사항과 엔진 오일 교환 주기를 확인하세요. 차동 기어 오일 교환 시 필터도 청소하세요.");
     }
   }

   // Volvo Canada describes only the first six visits as an estimate.
   if(ca&&b==="Volvo"&&engine==="2.0 L · 4 cyl"&&r.gear==="AS8"&&
      ((y===2016&&/^XC90 T[56]( AWD)?$/.test(s))||(y===2017&&/^(XC90|S90|V90(?: CC)?) T[56]( AWD)?$/.test(s)))){
     const marks={},rules={};
     for(const [key,visits] of Object.entries({oil:[1,2,3,4,5,6],cabin:[4,6],air:[4],plug:[6]})){
       marks[key]=visits.map(n=>[16000*n,0]);
       rules[key]=marks[key][0];
     }
     return found(rules,"https://www.volvocars.com/en-ca/l/scheduled-maintenance/","brand",
       "Volvo Canada estimates the first six visits for gasoline cars. Check your model-year booklet for earlier time limits, brake fluid and visits after 96,000 km.|這是 Volvo 加拿大汽油車前六次保養的估算。請查閱年款手冊，確認較早的時間上限、煞車油及 96,000 公里後的保養。|这是沃尔沃加拿大汽油车前六次保养的估算。请查阅年款手册，确认较早的时间上限、刹车油和 96,000 公里后的保养。|볼보 캐나다의 가솔린 차량 첫 여섯 번 정비 예상표입니다. 연식별 책자에서 더 이른 기한, 브레이크액 교환 및 96,000km 이후 정비를 확인하세요.",{marks});
   }
  }

  // Lotus Service Notes OI, North America, LSL462d. Track editions use another sheet.
  if(us&&b==="Lotus"&&!kind&&y>=2005&&y<=2011&&s==="ELISE/EXIGE"&&/^1\.8 L .*4 cyl/.test(engine)&&/^Manual 6-spd$/i.test(r.gear)){
    const sheet="https://c1042593.r93.cf3.rackcdn.com/8717_1761_LSL462d_Elise-Exige_maintenance_schedule_USA.pdf#page=1";
    const handbook="https://manuals.plus/m/e35317e78d35dc3d4e493c6a93e6a96cbcbf8009e1a22cd4aa8b449ff91d4d23.pdf#page=114";
    const step=[7500,6];
    const rules={visit:step,oil:step,oilSevere:[4000,6],air:[30000,0],plug:[30000,72],mt:[45000,72],cool:[0,48],
      brakes:step,brakeLines:step,fluidCheck:step,beltCheck:step,coolantCheck:step,steering:step,suspension:step,
      boots:step,tires:step,batteryCheck:step,wiperCheck:step};
    // Do not choose between the early handbook and the revised sheet for combined Elise/Exige trims.
    if(y===2005)rules.brakeFluid=[0,12];
    return found(rules,sheet,"specific",
      "For road cars, the initial service is at 1,000–1,500 miles or 12 months, whichever comes first. Check your booklet for brake fluid. The early Elise handbook says yearly and sheet LSL462d says every two years. Track use and special editions have separate requirements.|一般公路版首次保養為 1,000–1,500 英里或 12 個月，以先到者為準。請核對原車手冊的煞車油週期。早期 Elise 手冊列明每年更換，LSL462d 則為每兩年。賽道行駛和特別版另有要求。|普通公路版首次保养为 1,000–1,500 英里或 12 个月，以先到者为准。请核对原车手册的制动液周期。早期 Elise 手册要求每年更换，LSL462d 则为每两年。赛道驾驶和特别版另有要求。|일반 도로용 차량은 1,000~1,500마일 또는 12개월 중 먼저 도달할 때 첫 정비를 받으세요. 초기 Elise 설명서는 브레이크액 교환 주기를 1년, LSL462d는 2년으로 명시하므로 해당 차량의 책자를 확인하세요. 트랙 주행과 특별 사양은 별도 기준을 따릅니다.",
      {sources:[sheet,handbook,"https://www.manualzz.com/doc/44417524/lotus-elise-2004-service-notes"]});
  }
  // Rolls-Royce Aftersales Bulletins of 8 April and 29 July 2014. The latter covers only MY15 cars built from August.
  if((us||ca)&&b==="Rolls-Royce"&&!kind&&/^6\.6 L .*12 cyl/.test(engine)&&
    ((y>=2010&&y<=2020&&/^GHOST(?: EWB| BLACK BADGE)?$/.test(s))||(y>=2014&&y<=2021&&/^WRAITH(?: BLACK BADGE)?$/.test(s)))){
    const checks="https://static.nhtsa.gov/odi/tsbs/2014/MC-10148292-9999.pdf";
    const data="https://www.rolls-roycemotorcars.com/content/dam/rrmc/marketUK/rollsroycemotorcars_com/downloads/Rolls-Royce_CarData_Data_Catalogue.pdf";
    if(y===2015){
      const policy="https://static.nhtsa.gov/odi/tsbs/2014/MC-10148143-9999.pdf";
      return found({visit:[us?9321:15000,12]},policy,"monitor",
        "Only for 2015 cars built from August 1, 2014. The factory specifies 15,000 km (about 9,321 miles) or one year. For earlier builds, use the original booklet. Follow the service display for earlier work and the items due at each visit.|此週期僅限 2014 年 8 月 1 日起生產的 2015 年款。原廠規定 15,000 公里（約 9,321 英里）或一年。較早生產的車請依原車手冊。每次保養項目及提前保養請依車內提示。|此周期仅适用于 2014 年 8 月 1 日起生产的 2015 年款。原厂规定 15,000 公里（约 9,321 英里）或一年。更早生产的车辆请按原车手册执行。每次保养项目及提前保养请按车内提示执行。|2014년 8월 1일 이후 생산된 2015년형에만 적용됩니다. 제조사 기준은 15,000km(약 9,321마일) 또는 1년입니다. 그 전에 생산된 차량은 원본 책자를 따르세요. 조기 정비와 방문별 작업은 차량 정비 화면을 확인하세요.",
        {sources:[policy,checks,guide].filter(Boolean)});
    }
    return found({},checks,"monitor",
      "Check the service display or ask for the Condition Based Service report from your key. Oil and filter, vehicle checks, brake fluid, cabin and engine air filters, spark plugs and brake pads can be due separately. The display or key report determines which are due.|請查看車內保養提示，或要求讀取車匙中的 CBS 保養報告。機油及濾芯、車輛檢查、煞車油、冷氣及引擎空氣濾芯、火咀和煞車皮可分別到期。請按提示或報告確認項目。|请查看车内保养提示，或要求读取钥匙中的 CBS 保养报告。机油和机滤、车辆检查、制动液、空调和发动机空气滤芯、火花塞及刹车片可分别到期。请按提示或报告确认项目。|차량 정비 화면을 확인하거나 차량 키에서 상태 기반 정비(CBS) 보고서를 읽어 달라고 요청하세요. 엔진 오일과 필터, 차량 점검, 브레이크액, 실내 및 엔진 공기 필터, 점화 플러그, 브레이크 패드는 정비 시기가 다를 수 있습니다. 화면이나 보고서에서 필요한 작업을 확인하세요.",
      {sources:[checks,data,guide].filter(Boolean)});
  }

  // Bentley Motors, Power unit (07.2019), section 9, pp. 77–79. These are
  // engine limits. Do not infer a gearbox service from the catalogue's transmission.
  if((us||ca)&&b==="Bentley"&&!kind){
    const book="https://fr.scribd.com/document/642254489/Continental-GT-2004-2010";
    const d=us?10000:16000,oil=[d,0],cool=[5*d,60];
    if(y>=2011&&y<=2020&&/^MULSANNE(?: EWB)?$/.test(s)&&/^6\.8 L · 8 cyl/.test(engine)){
      return found({oil,cool},book,"specific",
        "Bentley’s engine table lists the oil mileage and a separate coolant limit for the 6.75 L V8. Check the service book for the oil time limit even if you drive very little.|賓利引擎表列出 6.75 升 V8 的換油里程及冷卻液更換週期。即使行駛里程很少，也請查閱保養手冊的換油期限。|宾利发动机表列出 6.75 升 V8 的换油里程和冷却液更换周期。即使行驶里程很少，也请查阅保养手册的换油期限。|벤틀리 6.75L V8 엔진 표에 명시된 오일 교환 거리와 냉각수 교환 주기입니다. 주행거리가 짧아도 정비 수첩에서 오일 교환 기한을 확인하세요.");
    }
    const w12=/^6\.0 L · 12 cyl/.test(engine);
    const first=w12&&(ca&&((y===2005&&s==="CONTINENTAL GT"&&r.gear==="AS5")||(y===2013&&s==="CONTINENTAL FLYING SPUR"&&r.gear==="AM6"))||
      (y>=2010&&y<=2012&&s==="CONTINENTAL SUPERSPORTS")||(y===2011&&/^CONTINENTAL SUPERSPORTS CONV(?:ERTIBLE)?$/.test(s)));
    if(first){
      const sheet="https://www.scribd.com/document/561917345/D3E8034EED3-Maintenance";
      return found({oil:[d,12],cabin:[d,12],brakeFluid:[2*d,24],air:[4*d,48],plug:[4*d,48]},sheet,"specific",
        "The W12 checklist covers the first 20 years. Check the original service book for the initial inspection, additional work and later years.|W12 檢查表涵蓋首 20 年。首次檢查、額外項目及其後的保養請查閱原車保養手冊。|W12 检查表涵盖前 20 年。首次检查、额外项目和以后的保养请查阅原车保养手册。|W12 점검표는 처음 20년을 다룹니다. 최초 점검과 추가 작업 및 이후 일정은 차량 정비 수첩을 확인하세요.",
        {sources:[sheet,book]});
    }
    const second=y===2015&&s==="CONTINENTAL GT3-R"&&/^4\.0 L · 8 cyl/.test(engine)||
      w12&&(ca&&y===2013&&s==="CONTINENTAL GTC"&&r.gear==="AM6"||[2017,2018].includes(y)&&/^CONTINENTAL SUPERSPORTS(?: CONVERTIBLE)?$/.test(s));
    if(second){
      const sheet="https://www.scribd.com/document/992184512/D3E804320C4-Maintenance";
      return found({oil:[d,12],cool},book,"specific",
        "Bentley lists oil and filter service at the regular visit. Coolant has a separate five-year or mileage limit. Check the service book for other work on your version.|賓利定期保養包括更換機油與濾芯。冷卻液按五年或指定里程更換，以先到者為準。其他項目請核對該版本保養手冊。|宾利定期保养包括更换机油和滤芯。冷却液按五年或指定里程更换，以先到者为准。其他项目请核对该版本保养手册。|벤틀리 정기 정비에는 엔진 오일과 필터 교환이 포함됩니다. 냉각수는 5년 또는 지정 거리 중 먼저 도달할 때 교환하세요. 다른 항목은 해당 모델 정비 수첩에서 확인하세요.",
        {sources:[book,sheet]});
    }
  }
  // North American My Bentley setup and service status instructions.
  // Do not apply Bentley UK's mileage plans to North America.
  if((ca||us)&&b==="Bentley"&&y>=2019&&y<=2026&&(!kind||kind==="PHEV")){
    const family=/^BENTAYGA(?: EWB| HYBRID| SPEED)?$/.test(s)?"bentayga":
      y>=2020&&/^FLYING SPUR(?: HYBRID| SPEED)?$/.test(s)?"flying-spur":
      y>=2020&&/^CONTINENTAL GTC?(?: (?:V8 |SPEED )?CONVERTIBLE(?: SPEED)?| SPEED)?$/.test(s)?"continental":"";
    if(family){
      const base="https://support.bentleymotors.com/na/en/support-bentley/";
      const status=base+"services/"+family+"-services.html",setup=base+"set-up-guide/"+family+"-set-up-guide.html";
      return found({},status,"monitor",
        "Check the car’s service indicator. With active My Bentley remote services, scroll down on the app dashboard to My car status and pull down to refresh the interval. Check your service book if the app is unavailable or out of date.|請查看車上保養提示。如已啟用 My Bentley 遙距服務，在應用程式主頁往下捲至 My car status，再下拉更新保養週期。如無法使用或資料過時，請核對保養手冊。|请查看车上保养提示。如已启用 My Bentley 远程服务，在应用首页向下滚动至 My car status，再下拉刷新保养周期。如无法使用或数据过期，请核对保养手册。|차량의 정비 알림을 확인하세요. My Bentley 원격 서비스를 사용하면 앱 대시보드에서 My car status까지 스크롤한 뒤 아래로 당겨 정비 주기를 새로 고치세요. 앱을 쓸 수 없거나 정보가 오래되었다면 정비 수첩을 확인하세요.",
        {sources:[status,setup,base+"service-availability.html"]});
    }
  }
  // The BMW Group ISTA/P instructions for RR1/2/3 refer to the preparation
  // and follow-up checklist (pp. 14–15). No fixed oil mileage is inferred.
  if((ca||us)&&b==="Rolls-Royce"&&y>=2005&&y<=2009&&!kind&&/^PHANTOM(?: EWB| COUPE| DROPHEAD COUPE)?$/.test(s)){
    const doc="https://pdfcoffee.com/bmw-ista-p-userx27s-manual-pdf-pdf-free.html";
    return found({},doc,"monitor",
      "Check the Phantom’s service display and make sure the car’s date and time are correct. The workshop can read the Condition Based Service data and confirm what is due. Check the service booklet for extra work.|請查看 Phantom 的保養顯示，並確認車上日期和時間正確。維修廠可讀取 CBS 車況保養資料，核對到期項目。額外項目請查閱保養手冊。|请查看 Phantom 的保养显示，并确认车上日期和时间正确。维修厂可读取 CBS 车况保养数据，核对到期项目。额外项目请查阅保养手册。|Phantom의 정비 화면과 차량 날짜 및 시간이 정확한지 확인하세요. 정비소에서 상태 기반 정비(CBS) 데이터를 읽어 필요한 작업을 확인할 수 있습니다. 추가 작업은 정비 수첩을 참고하세요.",
      {sources:[doc,"https://www.amtgarageforum.nl/public/file/pdf/20120614-rolls_royce_technical_specifications_updated_oct_10.pdf#page=2",guide].filter(Boolean)});
  }
  // Aventador handbook pp. 3–6. Printed mile columns are rounded individually.
  // Show the initial mileage-only visit separately so it cannot mask age limits.
  if((us||ca)&&b==="Lamborghini"&&!kind&&y>=2012&&y<=2021&&/^6\.5 L · 12 cyl/.test(engine)&&
      /^AVENTADOR (?:S )?(?:COUPE|ROADSTER)(?: S| SVJ| LP ?740(?:-4)?)?$/.test(s)){
    const book="https://www.lamborghini.com/original/DAM/lamborghini/service/accordion_cinese_terzo_blocco/Aventador%C2%A0%E4%BF%9D%E5%85%BB%E6%89%8B%E5%86%8C.pdf#page=3";
    const miles=[0,9000,18500,28000,37000,46500,56000,65000,74500,84000,93000,102500];
    const rules={visit:[us?1500:2500,0,0,0],cool:[0,24]},marks={};
    function aventadorWork(keys,years){
      for(const id of keys){
        marks[id]=years.map(n=>[us?miles[n]:15000*n,n*12]);
        rules[id]=marks[id][0];
      }
    }
    aventadorWork(["oil","steering","suspension","tires","brakes","brakeLines"],[1,2,3,4,5,6,7,8,9,10,11]);
    aventadorWork(["air","cabin","plug","frontDiff","rearDiff","brakeFluid","fuelLines"],[2,4,6,8,10]);
    aventadorWork(["belt"],[5,10]);
    return found(rules,book,"brand",
      "Lamborghini’s Chinese-language Aventador chart covers 11 years. Confirm your local booklet before using it. The separate 1,500 mi (2,500 km) visit includes engine oil and filter, gearbox oil and filter, both differential oils and checks of clutch wear, steering, suspension, tires and brakes. Check the gearbox oil schedule separately. Coolant changes are time-based.|林寶堅尼中文版 Aventador 保養表涵蓋首 11 年，請先核對當地手冊。另於 2,500 公里（1,500 英里）更換機油及濾芯、變速箱油及濾芯、前後差速器油，並檢查離合器磨損、轉向、懸掛、輪胎及煞車。其後的變速箱油週期請另查手冊。冷卻液按時間更換。|兰博基尼中文版 Aventador 保养表涵盖前 11 年，请先核对当地手册。另于 2,500 公里（1,500 英里）更换机油和机滤、变速箱油和滤芯、前后差速器油，并检查离合器磨损、转向、悬架、轮胎和制动系统。后续变速箱油周期请另查手册。冷却液按时间更换。|람보르기니의 중국어 Aventador 정비표는 처음 11년을 다룹니다. 먼저 현지 정비 수첩과 대조하세요. 별도의 2,500km(1,500마일) 정비 때는 엔진 오일과 필터, 변속기 오일과 필터, 앞뒤 디퍼렌셜 오일을 교환하고 클러치 마모, 조향 장치, 서스펜션, 타이어 및 브레이크를 점검합니다. 이후 변속기 오일 주기는 별도로 확인하세요. 냉각수는 기간 기준으로 교환합니다.",
      {marks});
  }

  // Porsche Centre Cancun publishes this general interval for gasoline cars only.
  if(c==="MX"&&b==="Porsche"&&(y===2025||y===2026)&&!kind&&!/HYBRID|TAYCAN|ELECTRIC|3\.6 LTS 541/.test(s)&&/cyl/.test(engine)){
   return found({visit:[10000,12]},"https://dealer.porsche.com/mx/cancun/es-MX/Noticias-y-eventos/Porsche-Tips","brand",
    "Porsche Centre Cancún’s general gasoline service includes an annual oil change. Check the maintenance booklet for this model and any earlier or track-use requirements.|Porsche Centre Cancún 的一般汽油車指引包括每年更換機油。請核對車型手冊及較早或賽道用途的要求。|Porsche Centre Cancún 的一般汽油车指引包括每年更换机油。请核对车型手册及更早或赛道用途的要求。|포르쉐 센터 칸쿤의 일반 가솔린 차량 안내에는 매년 오일 교환이 포함됩니다. 해당 차량의 정비 책자와 더 이른 주기 및 트랙 주행 조건을 확인하세요.",{dealerGuide:true});
  }
  if(us&&b==="Porsche"&&y===2005&&!kind&&s==="TURBO 2 911 GT2"&&/^3\.6 L .*6 cyl/.test(engine)&&r.gear==="Manual 6-spd"){
   return found({plug:[30000,0],mt:[90000,0],belt:[60000,0],brakeFluid:[0,24],fuelFilter:[60000,0]},
    "https://rennkit.com/wp-content/uploads/2016/07/Turbo-996-Maintenance-MY01-to-MY05-USA.pdf#page=13","specific",
    "The 996 GT2 US supplement covers additional work. The fuel filter is a recommendation. Check the main service record for oil, inspections and earlier limits.|996 GT2 美規補充表列出額外項目，燃油濾芯屬建議更換。機油、檢查及較早期限請核對主保養手冊。|996 GT2 美规补充表列出额外项目，燃油滤芯属建议更换。机油、检查及较早期限请核对主保养手册。|미국형 996 GT2의 추가 정비표입니다. 연료 필터 교체는 권장 사항입니다. 오일과 점검 및 더 이른 주기는 기본 정비 수첩을 확인하세요.");
  }

    // North American New Range Rover Passport to Service tables, separate from the outgoing models.
  if((us||ca)&&b==="Land Rover"&&[2022,2023].includes(y)&&/^NEW RANGE ROVER\b/.test(s)){
   const sport=s.startsWith("NEW RANGE ROVER SPORT");
   const v8=!kind&&/^4\.4 L.*8 cyl/.test(engine)&&(us?/^NEW RANGE ROVER( LWB| SPORT)?$/.test(s):y===2022&&/^NEW RANGE ROVER P530( LWB)?$/.test(s));
   const six=/^3\.0 L.*6 cyl/.test(engine);
   const mild=six&&(us?kind==="HEV"&&/^NEW RANGE ROVER( SPORT)? P(360|400)( LWB)? MHEV$/.test(s):y===2022&&!kind&&/^NEW RANGE ROVER P400( LWB)?$/.test(s));
   const plug=six&&us&&y===2023&&kind==="PHEV"&&/^NEW RANGE ROVER( SPORT)? P440 PHEV$/.test(s);
   if((v8||mild||plug)&&(!sport||y===2023)){
    const doc=y===2022?"https://manual.dot.report/land-rover/new-range-rover/2022-land-rover-new-range-rover-passport-to-service-owners-manual/":sport?"https://manual.dot.report/land-rover/new-range-rover-sport/2023-land-rover-new-range-rover-sport-passport-to-service-owner-manual/":"https://manual.dot.report/land-rover/new-range-rover/2023-land-rover-new-range-rover-passport-to-service-owner-manual/";
    const source=us?"https://www.landroverusa.com/ownership/servicing/index.html":"https://www.landrover.ca/en/ownership/servicing/index.html";
    const d=ca?(v8?26000:34000):(v8?16000:21000),months=v8?12:24;
    const every=n=>[n*d,n*months],once=n=>[...every(n),0,0];
    // The archive repeats 84,000 miles at years 8 and 10 on the 2023 non-Sport I6.
    // Do not derive the final distance or a repeating rule from this transcription.
    const uncertain=us&&y===2023&&!sport&&!v8;
    let rules;
    if(v8)rules={oil:every(1),air:every(sport?5:2),cabin:every(sport?2:1),plug:every(2),at:once(9),transfer:sport?every(5):once(9),frontDiff:once(9),cool:once(10)};
    else if(uncertain)rules={oil:once(1),cabin:once(1),air:once(plug?4:2),plug:once(3),...(plug?{at:once(4),transfer:once(3)}:{})};
    else rules={oil:every(1),air:sport?once(4):every(1),cabin:every(1),plug:once(3),at:once(plug?4:5),transfer:once(sport?3:5),frontDiff:once(5),cool:once(5)};
    const note=uncertain?"The 2023 six-cylinder checklist lists oil and cabin filters at 21,000, 42,000, 63,000 and 84,000 miles or years 2, 4, 6 and 8. The archived final distance is inconsistent, so use your original booklet for later visits. Severe use requires earlier service.|2023 年款六缸車型在 21,000、42,000、63,000、84,000 英里或第 2、4、6、8 年更換機油和冷氣濾芯。存檔末次里程有矛盾，後續請查閱原車手冊。嚴苛使用需提早保養。|2023 年款六缸车型在 21,000、42,000、63,000、84,000 英里或第 2、4、6、8 年更换机油和空调滤芯。存档末次里程有矛盾，后续请查阅原车手册。严苛使用需提早保养。|2023년형 6기통 점검표에는 오일 및 실내 공기 필터가 21,000·42,000·63,000·84,000마일 또는 2·4·6·8년 차에 표시됩니다. 보관된 표의 마지막 거리가 일치하지 않아 이후 주기는 원본 책자를 확인하세요. 가혹 조건에서는 더 일찍 정비하세요.":
     "For the "+y+" New Range Rover"+(sport?" Sport":"")+", use the earlier time or distance shown. The dashboard may miss extra work for short trips, towing and off-road driving. Check the Passport to Service for brake fluid and the type of rear differential fitted.|"+y+" 年款新一代 Range Rover"+(sport?" Sport":"")+" 以時間或里程先到者為準。短途、拖車或越野所需的額外保養未必顯示於儀錶。煞車油和後差速器類型請查閱《Passport to Service》。|"+y+" 年款新一代揽胜"+(sport?"运动版":"")+" 以时间或里程先到者为准。短途、拖车或越野所需的额外保养未必显示在仪表上。制动液和后差速器类型请查阅《Passport to Service》。|"+y+"년형 New Range Rover"+(sport?" Sport":"")+"는 기간과 거리 중 먼저 도달하는 기준을 따르세요. 단거리, 견인, 오프로드 주행에 따른 추가 작업은 계기판에 표시되지 않을 수 있습니다. 브레이크액과 뒤 디퍼렌셜 유형은 Passport to Service를 확인하세요.";
    const marks=uncertain?{oil:[1,2,3,4].map(every),cabin:[1,2,3,4].map(every)}:{};
    return found(rules,doc,"specific",note,{marks,sources:[doc,source,guide].filter(Boolean)});
   }
  }
  if(b==="Volkswagen"||b==="Audi"){
   const vw=b==="Volkswagen";
   const mi=(miles,km,months=0)=>[us?miles:km,months];
   const publisher="https://ownersliterature.vw.com/owners-literature-service/v1/document/";
   const normal="These are normal-use intervals. Check the linked booklet for the exact engine and gearbox, extra work in severe conditions and any earlier reminder.|以下為一般行駛周期。請參閱手冊核對引擎和變速箱、嚴苛行車環境下的額外保養，並留意較早出現的保養提示。|以下为常规驾驶周期。请查阅手册核对发动机和变速箱、严苛工况下的额外保养，并留意提前出现的保养提示。|일반 운행 기준입니다. 해당 엔진과 변속기, 가혹 조건 추가 작업과 더 이른 알림은 연결된 책자를 확인하세요.";
   if(c==="MX"&&(y===2025||y===2026)&&!ev){
    return general({visit:[15000,12]},vw?"https://www.vw.com.mx/es/experiencia/tips/mantenimiento-preventivo-autos.html":"https://www.audi.com.mx/es/servicios-al-cliente/Audi_plus/servicios_mantenimiento/");
   }
   if((us||ca)&&vw&&kind!=="FCEV"){
    if(ca&&y===2016&&!kind&&/^(BEETLE|CC|GOLF|JETTA|PASSAT|TIGUAN|TOUAREG)\b/.test(s)){
     const step=[15000,12];
     const plan="https://www.vw.ca/idhub/content/dam/onehub_pkw/importers/ca/2023/en/general/ppm-brochures-may-20223/VWPP-POPPM.pdf#page=2";
     return found({oil:step,brakes:step,rotate:step},plan,"brand",
      "VW Canada’s pre-owned plan gives a general minor service interval. Rotate compatible tires only. Use the VIN schedule to confirm the work for your car, including brake fluid, filters and transmission service.|加拿大福士二手車保養計劃列出一般小保養週期。僅可對調相容的輪胎。請按車身號碼核對煞車油、濾芯、變速箱等保養項目。|加拿大大众二手车保养计划列出一般小保养周期。仅可换位使用相容的轮胎。请按车架号核对制动液、滤芯、变速箱等保养项目。|폭스바겐 캐나다 중고차 플랜의 기본 정비 주기입니다. 호환되는 타이어만 위치를 바꾸세요. 차대번호로 브레이크액, 필터 및 변속기 정비 등 차량별 항목을 확인하세요.",
      {sources:[plan,"https://maintenance.vw.ca/"]});
    }
    const docs={"2006":"12fc5fd7-9a91-4f05-adaa-bf311ecb9267","2007":"875e5377-46c8-4d46-8f16-0d1365769220","2008":"50a00bd3-879d-46a4-a440-3d66a3906ae7","2009":"ea009979-8dd7-47d4-819d-667563faa101","2010":"de8b259f-8d11-4511-8754-d2a1cda75fc1","2011":"ce283b19-b48b-41b2-baab-a1f04c81af4f","2012":"903e84e8-1ae4-4437-9640-90a1a8a31586","2013":"8db4252c-5991-4f79-a654-5c725d09bdf8","2014":"033ff2d5-58e3-4663-97cf-1bbdb864258d","2015":"e6d745d2-dc65-41eb-89b8-843fdeacb5ab","2016":"5789467f-1689-492a-9c45-152bcb849b79","2017":"79833ead-258d-4acf-ba6a-5be91876f4d2","2018":"ceacbe76-21f0-44a9-977e-74ce3a9ff0b3","2019":"dc4d245a-d485-4782-9408-e67bb42236e2","2020":"3d28a878-048b-4a7c-8afe-faa81cea6919","2021":"b84f4eef-af10-494e-9115-309968da22d7","2022":"7902c126-ce9f-44ea-842e-754effc6d27c","2023":"7f3ce02f-ee20-4e97-8747-fb18f14b9b66","2024":"2721b3eb-0228-4be4-94d6-0b8e24dbf74c","2025":"760f5f9a-0290-4dfe-adf0-30d03981a9ad","2026":"d063309f-f793-4d23-8799-a4ff5ffb3850","2027":"4c46edcd-bc91-4fa5-83e5-0f4775b80a39"};
    const url=publisher+docs[y];
    if(docs[y]&&!/^ROUTAN\b/.test(s)&&!(ca&&(y===2016||y===2027))){
     const golfR=/^GOLF R(?:\b|4M)/.test(s);
     if(y<=2008&&!ev){
      const spec={cabin:y===2006?mi(20000,32000,24):[0,24]};
      if(y<=2007||/NEW BEETLE|CITY/.test(s))spec.brakeFluid=[0,24];
      if(y===2006&&/^1\.8 L\b/.test(engine)&&/Turbo/i.test(engine))spec.oil=mi(5000,8000);
      return found(spec,url,"specific","Selected items only. Your engine's mileage table may call for a cabin filter sooner. Follow the booklet for the first oil service and later changes.|只列部分項目。引擎保養里數表可能要求提早更換冷氣濾芯。請按手冊安排首次及其後的機油保養。|仅列部分项目。发动机保养里程表可能要求提早更换空调滤芯。请按手册安排首次及以后的机油保养。|주요 항목만 표시합니다. 엔진별 주행거리 표에 따라 실내 공기 필터를 더 일찍 교환할 수 있습니다. 처음과 이후의 오일 교환은 책자를 따르세요.");
     }
     if(y===2009&&!ev){
      const spec={oil:mi(10000,15000,12),cabin:[0,24]};
      if(/NEW BEETLE/.test(s))spec.brakeFluid=[0,24];
      else if(/^(TOUAREG|EOS|PASSAT|JETTA|GTI|RABBIT|GOLF|TIGUAN)\b/.test(s))spec.brakeFluid=[0,36,0,24];
      return found(spec,url,"specific",normal);
     }
     if(y>=2010){
      const brakeFluid=ca?[0,24]:[0,36,0,24],cabin=mi(40000,60000,24);
      if(kind==="BEV"&&y>=2015&&y!==2016&&y<=2026){
       const spec={visit:mi(10000,15000,12)};
       if(us||y>=2019)spec.brakeFluid=brakeFluid;
       if(us&&y===2015)spec.cabin=[20000,24];
       if(y===2017&&us||y>=2018)spec.cabin=y>=2023||y===2021?[0,24]:cabin;
       return found(spec,url,"specific",normal);
      }
      if(!ev){
       const spec={oil:mi(10000,15000,12),brakeFluid,cabin};
       spec.air=golfR&&y<2015?mi(40000,60000,48):mi(60000,90000,72);
       if(kind==="Diesel"&&y<=2015){
        if(/^TOUAREG\b/.test(s)||y===2012&&/^PASSAT\b/.test(s))spec.fuelFilter=mi(40000,60000);
        else if(/^(?:NEW )?(BEETLE|JETTA|GOLF)\b/.test(s)||y>=2013&&/^PASSAT\b/.test(s))spec.fuelFilter=mi(60000,90000);
       }else if(!kind){
        if(y!==2016&&(golfR||y>=2019&&y<=2024&&/^ARTEON\b/.test(s)||y>=2020&&y<=2022&&/^PASSAT\b/.test(s)||y>=2018&&y<=2021&&/^GOLF\b/.test(s)&&/^1\.8 L\b/.test(engine))){
         spec.plug=mi(40000,60000,y>=2026?72:48);
        }else if(y>=2018&&/^(ATLAS|GTI|GOLF GTI|TAOS)\b/.test(s)||y>=2019&&/^(JETTA|GLI|TIGUAN)\b/.test(s)&&!(y>=2025&&/^JETTA\b/.test(s)&&!/\bGLI\b/.test(s))&&!/\bLIMITED\b/.test(s)||y>=2018&&y<=2021&&/^GOLF\b/.test(s)&&/^1\.4 L\b/.test(engine)){
         spec.plug=mi(80000,120000,72);
        }else if(y<=2017&&y!==2016&&/^(TIGUAN|TOUAREG|EOS)\b/.test(s)){
         spec.plug=mi(60000,90000,72);
        }
       }
       return found(spec,url,"specific",normal);
      }
     }
    }
    if(/^ROUTAN\b/.test(s)&&y>=2010&&y<=2014&&!ev){
     const oil=y===2010?mi(6000,9600):y<=2012?mi(8000,13000):mi(10000,16000,12);
     return found({oil,rotate:oil},url,"specific",normal);
    }
   }
   if((us||ca)&&!vw&&kind!=="FCEV"){
    const docs={"2009":"91bff00e-1c29-48ec-a2b7-05415f74568b","2010":"ef0564b3-d00b-4772-8e2c-da5af1286f1d","2011":"555b51f2-9ae3-4d7f-8515-846bf752a68f","2012":"d3189446-f50e-41b5-ac73-9320c7c2a5a6","2013":"82351e10-fbc4-4808-9f2b-1733d38780a6","2014":"1528447a-ebed-44a0-8753-f1a9d185f7c9","2017":"b869b84b-4b5c-41cd-a248-552e187511f7","2018":"87926a0a-6b66-4e0a-ae49-917b53b29e12","2019":"15eeee43-1570-44af-8be7-add9f2eee99d","2020":"7d9f2a5f-b059-4e60-a495-346faa3e6f2e","2021":"39380391-c9a5-4eb6-9a87-d210a24fb8ab","2022":"e2efa6cd-1160-4c01-b60d-72d45b1cc61d","2023":"d6fb3a36-4c6e-45c1-9cf9-ce828b9a44d8","2024":"5f8087f1-8581-4d69-82f1-694e072daf15","2025":"1ac1b327-7f16-4943-b2f9-fea42fcc5a50","2026":"48f34af1-bcd3-497e-9722-2f07ce2a1ee6","2027":"5d5f4fa1-3065-48a3-b89a-7ab49a9ee08e"};
    const electricDocs={"2019":"735a39af-1388-49b0-96eb-10088ed5d5e7","2020":"cf97f63b-bf88-4814-8261-982f3911f4ef","2021":"39380391-c9a5-4eb6-9a87-d210a24fb8ab","2022":"20fe6e07-0447-43f4-9a85-a98f254e154c","2023":"dd194685-d547-4d44-9a52-1ba677586cbf","2025":"1ac1b327-7f16-4943-b2f9-fea42fcc5a50","2026":"48f34af1-bcd3-497e-9722-2f07ce2a1ee6","2027":"3917287e-6f5f-4521-82b2-e2e38fc9aea9"};
    const shared=[2017,2018,2021,2025,2026].includes(y);
    const short=s.replace(/^(RS|SQ|TT)\s+(?=[Q0-9]|RS)/,"$1").replace(/^RSQ /,"RSQ");
    if(ev&&electricDocs[y]&&(us||shared)){
     return found({visit:mi(10000,15000,12),brakeFluid:[0,24],cabin:mi(20000,30000,24)},publisher+electricDocs[y],"specific",normal);
    }
    if(!ev&&y===2009){
     const spec=us?{oil:[5000,0,10000,0]}:{};
     if(kind!=="Diesel"&&!/^A4\b|^A8\b/.test(s)){
      if(/^TTS\b/.test(s)||/^(A3|TT)\b/.test(s)&&/^3\.2 L\b/.test(engine))spec.plug=us?[35000,36,40000,36]:[55000,36,60000,36];
      else spec.plug=us?[55000,72,60000,72]:[85000,72,90000,72];
     }
     if(Object.keys(spec).length)return found(spec,publisher+docs[y],"specific","Check the service table for all other time limits and earlier visits.|其他時限及較早到期的項目請參閱保養表。|其他时限和更早到期的项目请查阅保养表。|나머지 기간 한도와 조기 정비 시기는 정비표를 확인하세요.");
    }
    if(!ev&&ca&&y>=2013&&y<=2016){
     const canada="https://www.audi.ca/content/dam/nemo/ca/NoMo/care-and-maintenance/Service-schedule-pdfs/EN/Model-Year-"+y+"-English.pdf";
     return found({oil:[8000,12,15000,12],brakeFluid:[0,24],cabin:[25000,24,30000,24]},canada,"specific","The first visit is at 8,000 km or one year. Audi’s text gives a 15,000 km or one-year interval after that. Its mileage chart marks the next major service at 25,000 km.|首次保養為 8,000 公里或一年。Audi 的文字說明為之後每 15,000 公里或一年，里數表則列明下一次大保養為 25,000 公里。|首次保养为 8,000 公里或一年。奥迪的文字说明为之后每 15,000 公里或一年，里程表则列明下次大保养为 25,000 公里。|첫 정비는 8,000km 또는 1년입니다. Audi는 이후 주기를 15,000km 또는 1년으로 설명하지만, 주행거리 표에서 다음 주요 정비는 25,000km입니다.");
    }
    if(!ev&&us&&y>=2010&&y<=2014){
     const spec={oil:[5000,12,10000,12],brakeFluid:[0,24],cabin:[15000,24,20000,24]};
     if(y===2010&&kind!=="Diesel")spec.plug=/^A[45]\b/.test(s)&&/^2\.0 L\b/.test(engine)?[35000,36,40000,36]:[55000,72,60000,72];
     return found(spec,publisher+docs[y],"specific",normal);
    }
    if(!ev&&docs[y]&&y>=2017&&(us||shared)){
     const spec={oil:mi(10000,15000,12),brakeFluid:[0,24],cabin:mi(20000,30000,24)};
     if(y===2018&&!/^A8\b/.test(short))spec.air=/^RS7\b/.test(short)?mi(40000,60000):mi(60000,90000);
     if(y>=2019&&!(y===2025&&/^SQ5\b/.test(short)||y===2026&&/^S?Q5\b/.test(short))){
      spec.air=y>=2021&&/^RS[67]\b/.test(short)?mi(20000,30000):y===2027&&/^SQ5\b/.test(short)?mi(40000,60000):mi(60000,90000);
     }
     if(kind!=="Diesel"){
      const fast=mi(30000,45000,36),std=mi(40000,60000,72),long=mi(60000,90000,72),extended=mi(80000,120000,72);
      if(y===2017){
       if(/^RS3\b/.test(short))spec.plug=fast;
       else if(/^Q3\b|^SQ5\b|^R8\b/.test(short))spec.plug=long;
       else if(/^A3\b/.test(short)&&kind==="PHEV")spec.plug=std;
      }else if(y===2018){
       if(/^(RS3|RS5|TTRS)\b/.test(short))spec.plug=fast;
       else if(/^(Q3|R8)\b/.test(short)||/^(A6|A7|Q7)\b/.test(short)&&/^3\.0 L\b/.test(engine))spec.plug=long;
       else if(/^(A3|S3|A4|S4|A5|S5|Q5|SQ5|TT|TTS)\b/.test(short)||/^(A6|Q7)\b/.test(short)&&/^2\.0 L\b/.test(engine))spec.plug=std;
      }else{
       if(y===2019&&/^(RS3|RS5|TTRS)\b/.test(short)||y===2020&&/^(RS3|S6|S7|S8|SQ7|SQ8|RSQ8|TTRS)\b/.test(short)||y>=2021&&y<=2025&&/^(RS3|RS5|S6|RS6|S7|RS7|S8|SQ7|SQ8|RSQ8|TTRS)\b/.test(short)||y>=2026&&/^(RS3|RS6|RS7|S8|SQ7|SQ8|RSQ8|SQ9)\b/.test(short)){
        spec.plug=fast;
       }else if(/^(A3|Q3|TT)\b/.test(short)&&y<=2025||y>=2026&&/^A3\b/.test(short)){
        spec.plug=extended;
       }else if(y>=2020&&y<=2023&&/^R8\b/.test(short)||y===2019&&/^Q7\b/.test(short)&&/^3\.0 L\b/.test(engine)){
        spec.plug=long;
       }else if(/^(S3|A4|S4|A5|S5|A6|A7|Q5|SQ5|Q7|Q8|TTS)\b/.test(short)||y>=2026&&/^(A8|Q9)\b/.test(short)||y===2027&&/^Q3\b/.test(short)){
        spec.plug=std;
       }
      }
     }
     return found(spec,publisher+docs[y],"specific",normal);
    }
    // Audi Canada describes the 15,000 km annual interval for model years 2017 and newer.
    // Never import the item list from a US-only publication.
    if(ca&&y>=2017&&y<=2027)return general({visit:[15000,12]},"https://www.audi.ca/en/customer-area/maintenance-service/audi-care/layer/drawer-audi-care/",
     "Audi Canada lists a yearly visit or 15,000 km, whichever comes first. Use the maintenance booklet for the work at each visit. The prepaid plan covers only part of the vehicle’s life.|Audi 加拿大列明每年或每 15,000 公里保養一次，以先到者為準。各次項目請參閱保養手冊。預付保養計劃只涵蓋部分年期。|奥迪加拿大列明每年或每 15,000 公里保养一次，以先到者为准。各次项目请参阅保养手册。预付保养计划只涵盖部分年限。|아우디 캐나다는 1년 또는 15,000km 중 먼저 도래하는 시점에 정비하도록 안내합니다. 방문별 작업은 정비 수첩을 확인하세요. 선불 정비 상품에는 기간 제한이 있습니다.");
   }
  }

  // BMW Group. Count actual engine oil services, never multiply a CBS estimate by an assumed mileage.
  if((us||ca)&&(b==="BMW"||b==="MINI")){
   const docs={
 "0": "https://www.bmwusa.com/content/dam/bmw/marketUS/common/warranty-books/2026/BMW_MY26_All_Models_Maintenance_with_BEVs_2025-09-25_ADA.pdf",
 "1": "https://www.bmwusa.com/content/dam/bmw/marketUS/common/warranty-books/2025/BMW_MY25_Maintenance_with_BEVs.pdf",
 "2": "https://www.bmwusa.com/content/dam/bmw/common/warranty-books/2022/BMW_2022_All_Models_Maintenance_ADA.pdf",
 "3": "https://www.miniusa.com/content/dam/mini/PDF/warranties/2024_mini_maintenance.pdf",
 "4": "https://www.bmwusa.com/content/dam/bmw/common/warranty-books/2018/2018-BMW-Maintenance.pdf",
 "5": "https://www.bmwusa.com/content/dam/bmw/common/warranty-books/2020/5A0BC07_20MY_BMW_Maintenance_FINAL_Print_withCover_042220.pdf",
 "6": "https://www.miniusa.com/content/dam/mini/PDF/warranties/2018_MINI_Maintenance.pdf",
 "7": "https://www.bmwusa.com/content/dam/bmw/marketUS/common/warranty-books/2007/2007-BMW-3Series-Service-Warranty-Information.pdf",
 "12": "https://www.bmwusa.com/content/dam/bmw/marketUS/common/warranty-books/2017/2017-BMW-Maintenance.pdf",
 "14": "https://www.bmwusa.com/content/dam/bmw/common/warranty-books/2021/5A1BC92_21MY_BMW_Maintenance_FINAL_Print_withCover_111220.pdf",
 "16": "https://www.bmwusa.com/content/dam/bmw/common/warranty-books/2023/BMW-MY-2023-All-Models-Maintenance-%28On-line%29.pdf",
 "18": "https://www.miniusa.com/content/dam/mini/PDF/warranties/2017_MINI_Maintenance.pdf",
 "19": "https://www.miniusa.com/content/dam/mini/PDF/warranties/2019_MINI_Maintenance.pdf",
 "21": "https://www.miniusa.com/content/dam/mini/PDF/warranties/2020_MINI_Maintenance.pdf",
 "22": "https://www.miniusa.com/content/dam/mini/PDF/warranties/2021_MINI_Maintenance.pdf",
 "23": "https://www.miniusa.com/content/dam/mini/PDF/warranties/2022_MINI_Maintenance.pdf",
 "25": "https://www.miniusa.com/content/dam/mini/PDF/warranties/2023_MINI_Maintenance.pdf",
 "29": "https://www.bmwusa.com/content/dam/bmw/marketUS/common/warranty-books/2008/2008-BMW-3Series-Service-Warranty-Information.pdf",
 "32": "https://www.bmwusa.com/content/dam/bmw/marketUS/common/warranty-books/2010/2010-BMW-1Series-3Series-5Series-6Series-Service-Warranty-Information.pdf",
 "33": "https://www.bmwusa.com/content/dam/bmw/marketUS/common/warranty-books/2010/2010-BMW-335d-Service-Warranty-Information.pdf",
 "34": "https://www.bmwusa.com/content/dam/bmw/marketUS/common/warranty-books/2012/2012-BMW-1Series-3Series-5Series-6Series-Z4-Service-Warranty-Information.pdf",
 "35": "https://www.bmwusa.com/content/dam/bmw/marketUS/common/warranty-books/2013/2013-BMW-X1-X3-X5-X6-Service-Warranty-Information.pdf",
 "36": "https://www.bmwusa.com/content/dam/bmw/marketUS/common/warranty-books/2014/2014-BMW-3Series-5Series-7Series-Service-Warranty-Information.pdf",
 "37": "https://www.bmwusa.com/content/dam/bmw/marketUS/common/warranty-books/2013/2013-BMW-M3-Service-Warranty-Information.pdf",
 "38": "https://www.bmwusa.com/content/dam/bmw/marketUS/common/warranty-books/2015/2015-BMW-3Series-5Series-7Series-Service-Warranty-Information.pdf",
 "39": "https://www.bmwusa.com/content/dam/bmw/marketUS/common/warranty-books/2016/2016-BMW-3Series-5Series-7Series-Service-Warranty-Information.pdf",
 "41": "https://www.bmw.ca/en/service-portal/service-inclusive.html",
 "50": "https://mini.ca/en/owners/mini-service",
 "56": "https://www.miniusa.com/content/dam/mini/PDF/warranties/MINI_MY2025_All_Models_Maintenance_2025-03-07_1K.pdf",
 "68": "https://www.miniusa.com/content/dam/mini/PDF/warranties/2016_MINI_Clubman_Convertible_and_Hardtop_Service_Warranty_Information.pdf",
 "69": "https://www.miniusa.com/content/dam/mini/PDF/warranties/2016_MINI_Countryman_and_Paceman_Service_Warranty_Information.pdf",
 "71": "https://www.miniusa.com/content/dam/mini/PDF/warranties/2014_MINI_Service_Warranty_Information.pdf",
 "72": "https://www.miniusa.com/content/dam/mini/PDF/warranties/2014_MINI_Cooper_Service_Warranty_Information.pdf",
 "74": "https://www.miniusa.com/content/dam/mini/PDF/warranties/2011_MINI_Service_Warranty_Information.pdf",
 "75": "https://www.bmwusa.com/content/dam/bmw/marketUS/common/warranty-books/2009/2009-BMW-1Series-3Series-5Series-6Series-Service-Warranty-Information.pdf",
 "76": "https://www.bmwusa.com/content/dam/bmw/marketUS/common/warranty-books/2010/2010-BMW-M3-M5-M6-Service-Warranty-Information.pdf",
 "77": "https://www.bmwusa.com/content/dam/bmw/marketUS/common/warranty-books/2011/2011-BMW-X5-X6-Service-Warranty-Information.pdf",
 "78": "https://www.bmwusa.com/content/dam/bmw/marketUS/common/warranty-books/2008/2008-BMW-1Series-Service-Warranty-Information.pdf",
 "79": "https://www.bmwusa.com/content/dam/bmw/marketUS/common/warranty-books/2010/2010-BMW-X5-X6-Service-Warranty-Information.pdf",
 "80": "https://www.bmwusa.com/content/dam/bmw/marketUS/common/warranty-books/2012/2012-BMW-X3-X5-X6-Service-Warranty-Information.pdf",
 "81": "https://www.bmwusa.com/content/dam/bmw/marketUS/common/warranty-books/2014/2014-BMW-X3-X5-X6-Service-Warranty-Information.pdf",
 "82": "https://www.bmwusa.com/content/dam/bmw/marketUS/common/warranty-books/2015/2015-BMW-X3-X4-X5-X6-Service-Warranty-Information.pdf",
 "83": "https://www.bmwusa.com/content/dam/bmw/marketUS/common/warranty-books/2016/2016-BMW-X1-X3-X4-X5-X6-Service-Warranty-Information.pdf",
 "85": "https://www.bmwusa.com/content/dam/bmw/marketUS/common/warranty-books/2011/2011-BMW-7Series-Service-Warranty-Information.pdf",
 "86": "https://www.bmwusa.com/content/dam/bmw/marketUS/common/warranty-books/2011/2011-BMW-X5M-X6M-Service-Warranty-Information.pdf",
 "87": "https://www.bmwusa.com/content/dam/bmw/marketUS/common/warranty-books/2014/2014-BMW-2Series-4Series-6Series-Z4-Service-Warranty-Information.pdf",
 "88": "https://www.bmwusa.com/content/dam/bmw/marketUS/common/warranty-books/2013/2013-BMW-7Series-Service-Warranty-Information.pdf",
 "89": "https://www.bmwusa.com/content/dam/bmw/marketUS/common/warranty-books/2015/2015-BMW-2Series-4Series-6Series-Z4-Service-Warranty-Information.pdf",
 "90": "https://www.bmwusa.com/content/dam/bmw/marketUS/common/warranty-books/2016/2016-BMW-2Series-4Series-6Series-Z4-Service-Warranty-Information.pdf",
 "91": "https://www.bmwusa.com/content/dam/bmw/marketUS/common/warranty-books/2013/2013-BMW-X5M-X6M-Service-Warranty-Information.pdf",
 "92": "https://www.bmwusa.com/content/dam/bmw/marketUS/common/warranty-books/2010/2010-BMW-Z4-Service-Warranty-Information.pdf",
 "93": "https://www.miniusa.com/content/dam/mini/PDF/warranties/2010_MINI_Service_Warranty_Information.pdf",
 "96": "https://www.miniusa.com/content/dam/mini/PDF/warranties/2012_All_Models.pdf",
 "97": "https://www.miniusa.com/content/dam/mini/PDF/warranties/2013_All_Models.pdf",
 "98": "https://www.miniusa.com/content/dam/mini/PDF/warranties/2015_MINI_Service_Warranty_Information.pdf",
 "99": "https://www.bmwusa.com/content/dam/bmw/marketUS/common/warranty-books/2015/2015-BMW-M3-M4-M5-M6-Service-Warranty-Information.pdf",
 "113": "https://www.bmwusa.com/content/dam/bmw/marketUS/common/warranty-books/2019/2019-BMW-Maintenance.pdf"
};
   const mini=b==="MINI",diesel=kind==="Diesel",mcar=/^(?:M[234568]\b|X[3456]\s*M\b|XM\b)/.test(s);
   const advice=(...parts)=>[0,1,2,3].map(i=>parts.filter(Boolean).map(t=>t.split("|")[i]).join(i===1||i===2?"":" ")).join("|");
   const cbs="Check the service display for the next date or remaining distance. Follow an earlier reminder.|請在車內保養畫面查看下次保養日期或剩餘里數。如有較早提示，請按提示保養。|请在车内保养界面查看下次保养日期或剩余里程。如有更早提醒，请按提醒保养。|차량 정비 화면에서 다음 날짜 또는 남은 거리를 확인하고 더 이른 알림을 따르세요.";
   const oil="Count scheduled engine oil services in your records. Some jobs may have no separate dashboard reminder.|請按紀錄計算定期換機油的次數。部分項目未必另有儀錶提示。|请按记录计算定期更换机油的次数。有些项目可能没有单独的仪表提醒。|기록에서 정기 엔진 오일 교환 횟수를 확인하세요. 일부 작업에는 별도 계기판 알림이 없을 수 있습니다.";
   const production="The brake fluid clock starts at production. Check the car’s date if it entered service later.|煞車油週期從出廠日期起計。若較遲才首次上路，請核對車內顯示的日期。|制动液周期从出厂日期算起。如果首次上路较晚，请核对车内显示的日期。|브레이크액 교환 기간은 생산일 기준입니다. 출고가 늦었다면 차량 생산일을 확인하세요.";
   const cabin="Replace the cabin filter every second oil service.|每換兩次機油，更換冷氣濾芯。|每换两次机油，更换空调滤芯。|오일을 두 번 교환할 때마다 실내 공기 필터를 교환하세요.";
   const freq=["","","second","third","fourth","fifth","sixth"];
   const air=n=>n?"Replace the engine air filter every "+freq[n]+" oil service, sooner in dust.|每換 "+n+" 次機油，更換引擎空氣濾芯，多塵路況需提早處理。|每换 "+n+" 次机油，更换发动机空气滤芯，多尘路况需提前处理。|오일을 "+n+"회 교환할 때마다 엔진 에어 필터를 교환하세요. 먼지가 많으면 더 일찍 교환하세요.":"";
   const plug=n=>n&&!diesel?"Replace spark plugs every "+freq[n]+" oil service.|每換 "+n+" 次機油，更換火嘴。|每换 "+n+" 次机油，更换火花塞。|오일을 "+n+"회 교환할 때마다 점화 플러그를 교환하세요.":"";
   const fuel="Replace the diesel fuel filter every fourth oil service.|每換四次機油，更換柴油濾芯。|每换四次机油，更换柴油滤芯。|오일을 네 번 교환할 때마다 디젤 연료 필터를 교환하세요.";
   const forBook=(id,rules,...notes)=>found(rules,docs[id],"monitor",advice(cbs,...notes));
   if(ca&&y>=(mini?2023:2022)&&y<=2027){
    return forBook(mini?50:41,{},ev?
     "On an electric car, use the on-board service list. Check your manual for the brake fluid, cabin filter and vehicle inspection requirements.|電動車請依照車內保養清單，並在手冊核對煞車油、冷氣濾芯及車輛檢查要求。|电动车请依照车内保养清单，并在手册核对制动液、空调滤芯和车辆检查要求。|전기차는 차량 내 정비 목록을 이용하세요. 브레이크액, 실내 공기 필터 및 차량 점검 기준은 사용 설명서를 확인하세요.":
     "The car calculates when service is due. Check the oil service and brake fluid entries separately in your vehicle’s service menu.|車輛會計算保養時間。請在車內保養選單分別查看機油保養和煞車油的提示。|车辆会计算保养时间。请在车内保养菜单中分别查看机油保养和制动液提醒。|차량이 정비 시기를 계산합니다. 차량 정비 메뉴에서 오일과 브레이크액 항목을 따로 확인하세요.");
   }
   if(us&&mini&&y>=2010&&y<=2025&&!diesel){
    const jcw=/JOHN COOPER WORKS|JCW/.test(s),large=/COUNTRYMAN|PACEMAN/.test(s);
    const id={2010:93,2011:74,2012:96,2013:97,2014:/HARDTOP/.test(s)?72:71,2015:98,2016:large?69:68,2017:18,2018:6,2019:19,2020:21,2021:22,2022:23,2023:25,2024:3,2025:56}[y];
    if(ev&&y>=2020)return forBook(id,{},"Check vehicle inspections and brake fluid in the service menu. Confirm the cabin filter timing in the booklet for the electric model.|請在車內保養選單查看車輛檢查及煞車油提示，並按電動版手冊核對冷氣濾芯的週期。|请在车内保养菜单查看车辆检查及制动液提醒，并按电动版手册核对空调滤芯周期。|정비 메뉴에서 차량 점검과 브레이크액 항목을 확인하세요. 실내 공기 필터 주기는 전기차용 안내서를 확인하세요.");
    if(!ev&&y<=2013){
     const rules={brakeFluid:[0,24],cabin:[0,24]};
     if(y<=2011)rules.oil=[0,12];
     if(y<=2012)rules.plug=[jcw?30000:60000,0];
     return forBook(id,rules,production,y===2013&&oil,y===2013&&plug(jcw?3:6));
    }
    if(!ev)return forBook(id,{},oil,cabin,air(y<2016||id===69?5:4),plug(jcw&&(y===2015||id===69)?3:6));
   }
   if(us&&!mini){
    // BMW NA service bulletins give reference dates for CBS, not unconditional oil mileages.
    const serviceInfo="https://bmwtechinfo.bmwgroup.com/sib_attachments/";
    if(y===2022&&kind==="BEV"&&/^I(?:4|X)\b/.test(s)){
     const next=[0,24];
     return found({visit:next,cabin:next,brakeFluid:next,brakeLines:next,tires:next,steering:next,lights:next},
      serviceInfo+"B000222%20Attachment%202%20BMW%20i4%2C%20iX%20CBS%20intervals%20and%20maintenance%203_22.pdf","monitor",
      advice(cbs,"BMW also lists a key battery replacement and checks of the charging cable and port. The cabin filter may have no separate reminder. It follows the production date or brake fluid service.|BMW 亦列出更換車匙電池及檢查充電線和充電口。冷氣濾芯可能不會另行提示，請按出廠日期或更換煞車油的時間安排。|BMW 还列出更换车钥匙电池及检查充电线和充电口。空调滤芯可能没有单独提示，请按出厂日期或更换制动液的时间安排。|BMW는 키 배터리 교환과 충전 케이블 및 충전구 점검도 안내합니다. 실내 공기 필터는 별도 알림이 없을 수 있으며 생산일 또는 브레이크액 교환 시기에 맞춰 교환합니다."));
    }
    if(y===2018&&/^I3S?\b/.test(s)&&(kind==="BEV"||kind==="PHEV"&&/RANGE EXTENDER/.test(s))){
     const q={visit:[0,ev?24:12],brakeFluid:[0,24],cabin:[0,24]};
     if(!ev)q.oil=[0,12];
     return found(q,serviceInfo+"B000917%20Attachment%202%202018%20BMW%20i3%20CBS%20and%20maintenance.pdf","monitor",
      "BMW rates the i3 by elapsed time, not mileage. These are reference dates. Check the service display. Only the range extender needs engine oil.|BMW i3 按時間安排保養，不按里數。日期只供參考，請查看車內提示。只有增程版需要機油。|BMW i3 按时间安排保养，不按里程。日期仅供参考，请查看车内提示。只有增程版需要机油。|BMW i3는 주행거리 대신 기간을 기준으로 정비합니다. 표시 날짜는 참고용이며 차량 알림을 확인하세요. 주행거리 연장형만 엔진 오일이 필요합니다.");
    }
    if(y===2024&&!kind&&/^M[2348]\b/.test(s)){
     return found({oil:[1200,0,0,0],rearDiff:[1200,0,0,0]},serviceInfo+"B000223%20Attachment%204%20MY24%20maintenance%20M%20models%207_23.pdf","monitor",
      advice("The 1,200-mile service is for break-in. After that, follow the dashboard for oil changes. At every fifth scheduled oil service, change rear differential oil and check whether the transfer case service applies.|1,200 英里為磨合保養。其後請按儀錶提示換機油。每五次定期機油保養更換後差速器油，並核對是否需要保養分動箱。|1,200 英里为磨合保养。其后按仪表提示换机油。每五次定期机油保养更换后差速器油，并核对是否需要保养分动箱。|1,200마일에 길들이기 정비를 받으세요. 이후 엔진 오일은 계기판 알림을 따르세요. 정기 오일 교환 5회마다 뒤 디퍼렌셜 오일을 교환하고 트랜스퍼 케이스 정비 대상인지 확인하세요.",cabin,air(3),plug(3)));
    }
    const book={2017:12,2018:4,2019:113,2020:5,2021:14,2022:2,2023:16,2025:1,2026:0}[y];
    if(ev&&((y===2025&&/^I(?:4|5|7|X)\b/.test(s))||(y===2026&&/^I(?:5|X)\b/.test(s)))){
     const rules={visit:[0,24]};
     if(!/^I4\b/.test(s)){rules.steering=[0,y===2026?48:24];rules.kit=[0,y===2026?48:24]}
     return forBook(book,rules,"Check the vehicle inspection and brake fluid dates. Extra steering and tire kit checks depend on the model and equipment.|請查看車輛檢查及煞車油的到期日。額外轉向系統及補胎套裝檢查視乎車型及配備。|请查看车辆检查和制动液的到期日。额外转向系统和补胎套装检查视车型和配置而定。|차량 점검 및 브레이크액 교환 날짜를 확인하세요. 조향 장치와 타이어 키트 추가 점검은 모델과 장비에 따라 다릅니다.");
    }
    if(!ev&&book!==undefined&&/^(?:M?[2345678]\d|M[234568]\b|X[1234567M]|Z4)/.test(s)){
     let a=0,p=0;
     if(y>=2025){a=mcar||/^M?[357]\d/.test(s)?3:4;p=mcar?3:6}
     else if(y>=2020){
      a=mcar||/^M760/.test(s)&&y<=2022?3:4;
      if(y===2020)a=mcar||/^(?:M550|750|M760)/.test(s)?3:/^(?:230|M240|430|440|530E|640|740|745)/.test(s)?4:0;
      if(y===2023)a=/^XM/.test(s)?4:mcar?3:s.startsWith("X")?4:0;
      p=mcar&&!(y===2023&&/^XM/.test(s))?3:6;
     }
     const x=/^X[1-7]\b/.test(s);
     const sheet=x?{2021:"https://x3.xbimmers.com/forums/attachment.php?attachmentid=3516842",2019:"B000218%20Attachment%202%20CBS%20intervals%20REV4",2020:"B000419%20Attachment%202%20CBS%20intervals%2010_2021",2022:"B000221%20Attachment%202%20CBS%20intervals%2012-21"}[y]:
      {2018:"B000217%20Attachment%202%20CBS%20intervals%20Rev5%207_20",2019:"B000118%20Attachment%202%20CBS%20intervals%20Rev4%207_20",2020:"B000319%20Attachment%202%20CBS%20intervals%207_20",2022:"B000121%20Attachment%202%20CBS%20intervals%208_21"}[y];
     const included=x?(y!==2022||/^X2\b/.test(s)||mcar||kind==="PHEV"):
      (y===2018?/^(?:M?[234567]\d|M[23456]\b)/:y===2019?/^(?:M?[2345678]\d|M[2456]\b|Z4)/:/^(?:M?[234578]\d|M[23458]\b|Z4)/).test(s);
     if(sheet&&included&&!(diesel&&y!==2018)){
      const fast=/^X2 M35I\b/.test(s)||y===2020&&/^M235I\b/.test(s);
      const brakeFluid=fast?[0,24]:[0,36,0,24];
      if(!mcar&&!diesel){
       if(y===2018||y===2019)a=x?(/^X6\b/.test(s)?5:4):/^(M550|750|M760)/.test(s)?3:/^640I/.test(s)?(/GRAN TURISMO|\bGT\b/.test(s)?4:/GRAN COUPE|CONVERTIBLE|COUPE/.test(s)?5:0):/^(6|320I)/.test(s)?5:4;
       if(y===2021)a=0; // SI B000320 lists the 4th and 6th oil services, not a recurring 4th.
       if(y===2020)a=x?0:/^M760/.test(s)?3:4;
       if(y===2022)a=x&&kind!=="PHEV"?0:/^M760/.test(s)?3:4;
       p=6;
      }
      const reference="BMW’s approximate oil service reference is 10,000 miles or 12 months. Driving conditions change this estimate. Use the car’s actual oil service count for related work.|BMW 換機油參考週期約為 10,000 英里或 12 個月，因行車環境而異。相關保養請按實際定期換機油次數安排。|BMW 换机油参考周期约为 10,000 英里或 12 个月，因驾驶条件而异。相关保养请按实际定期换机油次数安排。|BMW 엔진 오일 교환 참고 주기는 약 10,000마일 또는 12개월이며 운행 조건에 따라 달라집니다. 연계 작업은 실제 정기 오일 교환 횟수로 확인하세요.";
      const source=sheet.startsWith("https:")?sheet:serviceInfo+sheet+".pdf";
      return found({brakeFluid},source,"monitor",advice(cbs,production,reference,!mcar&&cabin,air(a),plug(p),diesel&&fuel),
       {sources:[source,docs[book],guide].filter(Boolean)});
     }
     return forBook(book,{},oil,cabin,air(a),plug(p));
    }
    if(!ev&&y>=2007&&y<=2016){
     const suv=/^X(\d)/.exec(s)?.[1],series=/^(?:ACTIVEHYBRID\s*|M)?([1-7])/.exec(s)?.[1],z=/^Z4/.test(s);
     const set=x=>series&&x.includes(series),xset=x=>suv&&x.includes(suv);
     if(y>=2014){
      const id=mcar?y===2015&&/^M[3456]\b/.test(s)&&99:
       set("357")?[36,38,39][y-2014]:z||set("246")?[87,89,90][y-2014]:xset(["356","3456","13456"][y-2014])?[81,82,83][y-2014]:0;
      if(id){
       let a=5,p=6;
       if(mcar){a=3;p=0}
       if(z&&/35I/.test(s))p=4;
       if(id===81&&suv==="6")p=0;
       if(id===39&&set("7"))a=0;
       if(id===83&&suv==="4"&&/M40I/.test(s)){a=3;p=3}
       if(id===83&&suv==="1")a=4;
       if(y===2016&&diesel)a=3;
       if(id===39&&/^750I XDRIVE/.test(s))a=3;
       else if(id===39&&/^(?:340I|740I|750I)/.test(s))a=4;
       return forBook(id,{},oil,cabin,air(a),plug(p),diesel&&fuel);
      }
     }else{
      let id=0,n=0,p=0;
      if(mcar){
       if(y===2010&&/^M[356]\b/.test(s)){id=76;n=37000}
       if(y===2011&&xset("56")){id=86;n=30000;p=2}
       if(y===2013&&xset("56")){id=91;n=30000;p=2}
       if(y===2013&&/^M[356]\b/.test(s)){id=37;p=/^M3/.test(s)?3:4}
      }else if((y===2007&&set("3"))||(y===2008&&set("13"))){
       id=y===2007?7:set("1")?78:29;
       if(y===2008)n=/^[13]28/.test(s)?100000:/^[13]35/.test(s)?45000:0;
      }else if((y===2009||y===2010)&&set("1356")){
       if(diesel){if(y===2010&&/^335D/.test(s))id=33}
       else{
        id=y===2009?75:32;
        if(/^(?:135|335|535)/.test(s)){n=45000;p=3}
        if(/^(?:128|328|528|550|6)/.test(s)){n=y===2009?100000:60000;p=y===2009?6:4}
       }
      }else if(y===2010&&z){id=92;n=/30I/.test(s)?60000:/35I/.test(s)?45000:0}
      else if(y===2011&&set("7")){id=85;n=/^740/.test(s)?45000:60000;p=n/15000}
      else if(y===2012&&(set("1356")||z)){
       id=34;
       if(/^(?:128|135|328|335|535|550|650|528)|^Z4.*(?:35|28)I/.test(s)){
        n=/^335IS|^Z4.*35I/.test(s)?45000:/^528|^Z4.*28I/.test(s)?30000:60000;p=n/15000;
       }
      }else if(y===2013&&set("7")){id=88;p=4}
      else if(y>=2010&&xset(["56","56","356","1356"][y-2010])){
       id=[79,77,80,35][y-2010];
       p=y===2010&&suv==="6"&&/35I/.test(s)?3:4;
       if(y<=2012)n=p*15000;
      }
      if(id){
       const rules={brakeFluid:[0,24]};
       if(y<=2011&&id!==86)rules.oil=[0,12];
       if(n&&!diesel)rules.plug=[n,0];
       return forBook(id,rules,production,p&&!diesel&&plug(p));
      }
     }
    }
   }
  }

  if((us||ca)&&b==="Volvo"&&y>=2018&&y<=2027){
   const older={2018:kind==="PHEV"||/T8|HYBRID/.test(s)?"https://www.volvocars.com/images/cs/v3/assets/bltccbab8edae0354cd/blt80f26c7e3156af2d/684189e6ead0f6a3f33536e1/2018_US_Hybrid_Wty_Manual_CC_02-09-17.pdf?branch=prod_alias":"https://www.volvocars.com/images/cs/v3/assets/bltccbab8edae0354cd/blt3adb02be8afa18ca/684189e68fb0320c24550dac/VCUSAwk_1717non-hybrid_warranty_CC_02-09-17.pdf?branch=prod_alias",2019:"https://www.volvocars.com/images/cs/v3/assets/bltccbab8edae0354cd/blt2ad4609db7f7435c/684189f1ead0f60f003536e7/2019_Volvo_Warranty_Manual_01-23-18.pdf?branch=prod_alias",2020:"https://www.volvocars.com/images/cs/v3/assets/bltccbab8edae0354cd/bltc23eea22432e621d/684189fcbbad491c7df90f7e/Volvo_Wty_Manual_2020_CC_05-14-19.pdf?branch=prod_alias",2021:"https://www.volvocars.com/images/cs/v3/assets/bltccbab8edae0354cd/blt90b030f1159d2e0a/68418a060635ffb21a0a2172/Volvo_Wty_Manual_2021_CC_05-29-2020.pdf?branch=prod_alias"};
   if(ev){
    const src=(us?{2022:"https://azure-eu-assets.contentstack.com/v3/assets/bltccbab8edae0354cd/blt8b0d82150602fe7b/6a29cb65ffc12327f53c5333/2022_FSM_Maintenance_Sheets_Fully_Electric_6.8.26.pdf",2023:"https://azure-eu-assets.contentstack.com/v3/assets/bltccbab8edae0354cd/blt275d891a9bbef110/6a29cb60b9a3ec73b21288c0/2023_FSM_Maintenance_Sheets_Fully_Electric_6.8.26.pdf",2024:"https://azure-eu-assets.contentstack.com/v3/assets/bltccbab8edae0354cd/bltc53f99933d6c0543/6a29cb56dcb18db094ce6647/2024_FSM_Maintenance_Sheets_Fully_Electric_6.8.26.pdf",2025:"https://azure-eu-assets.contentstack.com/v3/assets/bltccbab8edae0354cd/blt5f5eeaa792dafc9f/6a29cb51e3ad016c620efb4b/2025_FSM_Maintenance_Sheets_Fully_Electric_6.8.26.pdf",2026:"https://azure-eu-assets.contentstack.com/v3/assets/bltccbab8edae0354cd/blt22bd517b635ffca9/6a29cb4cdae7b4bc40b05b92/2026_FSM_Maintenance_Sheets_Fully_Electric_6.8.26.pdf",2027:"https://azure-eu-assets.contentstack.com/v3/assets/bltccbab8edae0354cd/blt35f61a57efd3876e/6a29cb38dcb18de509ce6643/2027_FSM_Maintenance_Sheets_Fully_Electric_6.8.26.pdf"}:{2024:"https://www.volvocars.com/images/cs/v3/assets/bltccbab8edae0354cd/blt4f19a914b40839f4/68418a38c0bac2e8c68bb704/WTY572.04.23_Volvo_MY2024_Recharge_PE_Wty_Manual_CC_02-07-23.pdf?branch=prod_alias",2025:"https://www.volvocars.com/images/cs/v3/assets/bltccbab8edae0354cd/blt25bc3c9dacdc12e9/68418a43ead0f6d3093536f7/Volvo_MY2025_Fully_Elec_Wty_Manual.pdf?branch=prod_alias"})[y];
    if(src){
     const dist=ca?32000:y===2027&&/^EX60\b/.test(s)?25000:20000;
     const q={visit:[dist,24],cabin:[dist,ca?12:24]};
     if(us&&y<=2025)q.brakeFluid=[40000,24];
     if(ca&&y===2024)q.brakeFluid=[0,24];
     return found(q,src,"specific","Replace the cabin filter sooner in heavy traffic or dust. Check the chart for additional work on your electric drive unit.|經常在繁忙或多塵路段行車，可提早更換冷氣隔塵網。請查閱保養表，確認電驅動系統的額外保養項目。|经常在拥堵或多尘路段行驶，可提前更换空调滤芯。请查阅保养表，确认电驱动系统的额外保养项目。|교통량이 많거나 먼지가 많으면 실내 공기 필터를 일찍 교환하세요. 전기 구동 장치의 추가 작업은 정비표를 확인하세요.");
    }
   }else if(kind!=="Diesel"){
    const src=older[y]||(us?{2022:"https://azure-eu-assets.contentstack.com/v3/assets/bltccbab8edae0354cd/bltb47d7a5aea734683/6a29cb631bba922d61aadaa4/2022_FSM_Maintenance_Sheets_ICE_PHEV_MHEV_6.8.26.pdf",2023:"https://azure-eu-assets.contentstack.com/v3/assets/bltccbab8edae0354cd/blt81f15f82d8a8280f/6a29cb5edcb18dc4dbce664b/2023_FSM_Maintenance_Sheets_ICE_PHEV_MHEV_6.8.26_%281%29.pdf",2024:"https://azure-eu-assets.contentstack.com/v3/assets/bltccbab8edae0354cd/blte903c4602d5671e9/6a29cb536b589f3053b06110/2024_FSM_Maintenance_Sheets_ICE_PHEV_MHEV_6.8.26.pdf",2025:"https://azure-eu-assets.contentstack.com/v3/assets/bltccbab8edae0354cd/blt1f1676a16c88494e/6a29cb4fc1351a105b5ed89d/2025_FSM_Maintenance_Sheets_PHEV_MHEV_6.8.26.pdf",2026:"https://azure-eu-assets.contentstack.com/v3/assets/bltccbab8edae0354cd/bltba75f77fb5bd8706/6a29cb47b9a3ec74c61288bc/2026_FSM_Maintenance_Sheets_PHEV_MHEV_6.8.26.pdf",2027:"https://azure-eu-assets.contentstack.com/v3/assets/bltccbab8edae0354cd/bltc8bc9110f1a915ec/6a29ca706b589f6324b0610c/2027_FSM_Maintenance_Sheets_PHEV_MHEV_6.8.26.pdf"}:{2023:"https://www.volvocars.com/images/cs/v3/assets/bltccbab8edae0354cd/blt9457ec6b00ce52fa/68418a2bf08427878c2c38ac/Volvo_MY2023_Wty_Manual_WTY570_WEB_06-02-22.pdf?branch=prod_alias",2024:"https://www.volvocars.com/images/cs/v3/assets/bltccbab8edae0354cd/bltc4b32369182e59fc/68418a38bbad493e1af90f8d/WTY570.04.23_Volvo_Warranty_Manual_2024_CC_02-16-23.pdf?branch=prod_alias",2025:"https://www.volvocars.com/images/cs/v3/assets/bltccbab8edae0354cd/bltb96fb3caac38ca35/68418a43c0bac265288bb708/Volvo_Wty_Manual_2025.pdf?branch=prod_alias",2026:"https://www.volvocars.com/images/cs/v3/assets/bltccbab8edae0354cd/blt64f63922801365b3/68befcff77695bc622621aea/MY2026_WTY570.02.25_Hybrid_Wty_Manual_WEB_03-04-25.pdf?branch=prod_alias"})[y];
    if(src){
     const q={oil:[us?10000:16000,12],cabin:[us?20000:32000,12],air:[us?40000:64000,0],plug:[us?60000:96000,0]};
     if(y<=2021)q.brakeFluid=[us?40000:64000,36];
     else if(y<=(us?2025:2024))q.brakeFluid=[0,36];
     if(us&&y>=2022)q.timingBelt=[150000,120];
     const note=q.brakeFluid?"Volvo recommends yearly brake fluid changes in humid climates or mountainous areas. Heavy traffic or dust may call for earlier filter service.|在潮濕氣候或山區行車，Volvo 建議每年更換煞車油。經常塞車或多塵時可提早更換濾芯。|在潮湿气候或山区行驶，沃尔沃建议每年更换制动液。经常堵车或多尘时可提前更换滤芯。|Volvo는 습한 기후나 산악 지역에서는 매년 브레이크액 교환을 권장합니다. 교통량이 많거나 먼지가 많으면 필터 정비를 앞당겨야 할 수 있습니다.":"Check brake fluid condition at service. Heavy traffic or dust can shorten cabin filter life.|保養時檢查煞車油狀況。經常塞車或多塵會縮短冷氣隔塵網的壽命。|保养时检查制动液状况。经常堵车或多尘会缩短空调滤芯的寿命。|정비 시 브레이크액 상태를 확인하세요. 교통량이나 먼지가 많으면 실내 공기 필터 수명이 짧아질 수 있습니다.";
     return found(q,src,"specific",note);
    }
    if(ca)return general({visit:[16000,0]},"https://www.volvocars.com/en-ca/l/scheduled-maintenance/","Volvo Canada shows an example of the first six service visits. Check your model’s booklet for the time limit and exact work.|Volvo 加拿大以首六次保養作例子。請查閱所屬車款的手冊，核對時間上限及項目。|沃尔沃加拿大以前六次保养为例。请查阅相应车型的手册，核对时间上限和项目。|Volvo Canada는 처음 여섯 번의 정비 예시를 제시합니다. 기간 한도와 정확한 작업은 해당 모델의 책자를 확인하세요.");
   }
  }
  if((us||ca)&&b==="Polestar"&&ev){
   const n=s.match(/^(?:POLESTAR\s*)?([234])\b/)?.[1];
   if(n)return general({visit:[us?20000:30000,24]},"https://www.polestar.com/"+(us?"us":"en-ca")+"/polestar-"+(n==="4"?"4-models/polestar-4-coupe":n)+"/specifications"+(n==="3"?"":"/"),"Polestar gives this as a general service limit for the model. Follow an earlier in-car alert or the schedule in your vehicle’s booklet.|這是 Polestar 公布的車款一般保養上限。請按車內較早的提示或隨車手冊安排保養。|这是极星公布的车型一般保养上限。请按车内较早的提示或随车手册安排保养。|Polestar가 이 모델에 제시하는 일반적인 정비 한도입니다. 차량에 알림이 먼저 뜨면 그에 따르거나 차량 책자의 일정을 따르세요.");
  }
  
  // Porsche Cars North America checklists. Select by generation and model-year scope.
  if((us||ca)&&b==="Porsche"&&y>=2005&&y<=2025){
    const docs={
      "p2": "https://pictures.dealer.com/porscheofarlington/a46fd4420a0e09a7404529c250dcf63c.pdf",
      "p34": "https://pictures.dealer.com/porscheofarlington/a4fe21ba0a0e09a7404529c236bb8451.pdf",
      "p37": "https://pictures.dealer.com/porscheofarlington/a4fd617e0a0e09a7404529c2f6b47d52.pdf",
      "p40": "https://pictures.dealer.com/porscheofarlington/a47138ac0a0e09a7404529c29bb3e917.pdf",
      "p59": "https://pictures.dealer.com/porscheofarlington/a4f96c8e0a0e09a7404529c2e23c75d5.pdf",
      "h18": "https://houseautogroup.com/wp-content/uploads/2009-997.2-Turbo-Intermediate-Maintenance-Checklist.pdf",
      "h24": "https://houseautogroup.com/wp-content/uploads/2010-997.2-Turbo-Maintenance-Checklist.pdf",
      "h28": "https://houseautogroup.com/wp-content/uploads/2014-991.1-GT3-Maintenance-Checklist.pdf",
      "h32": "https://houseautogroup.com/wp-content/uploads/2015-2016-991.1-GT3-Maintenance-Checklist.pdf",
      "h36": "https://houseautogroup.com/wp-content/uploads/2018-991.2-GT3-Inspection-Sheet.pdf",
      "h38": "https://houseautogroup.com/wp-content/uploads/2018-991.2-Inspection-Sheet.pdf",
      "h39": "https://houseautogroup.com/wp-content/uploads/2020-992-Inspection-Sheet.pdf",
      "h40": "https://houseautogroup.com/wp-content/uploads/2020-992-Oil-Service-Checklist.pdf",
      "h56": "https://houseautogroup.com/wp-content/uploads/2003-2006-9PA-Cayenne-Major-Maintenance-Checklist.pdf",
      "h58": "https://houseautogroup.com/wp-content/uploads/2008-957-Cayenne-Minor-Maintenance-Checklist.pdf",
      "h67": "https://houseautogroup.com/wp-content/uploads/2011-2012-958.1-Cayenne-Maintenance-Checklist.pdf",
      "h69": "https://houseautogroup.com/wp-content/uploads/2013-958.1-Cayenne-Maintenance-Checklist.pdf",
      "h72": "https://houseautogroup.com/wp-content/uploads/2019-Cayenne-Inspection-Sheet.pdf",
      "h73": "https://houseautogroup.com/wp-content/uploads/2019-Cayenne-Oil-Service-Checklist.pdf",
      "h83": "https://houseautogroup.com/wp-content/uploads/2019-Macan-Maintenance.pdf",
      "h92": "https://houseautogroup.com/wp-content/uploads/2017-971-Panamera-Maintenance-Checklist.pdf",
      "h93": "https://houseautogroup.com/wp-content/uploads/2017-971-Panamera-Oil-Service-Checklist.pdf",
      "h94": "https://houseautogroup.com/wp-content/uploads/2020-Y1A-Taycan-Inspection-Sheet.pdf",
      "h96": "https://pictures.dealer.com/porscheofarlington/a4677e9b0a0e09a7404529c2f9a7555e.pdf",
      "box": "https://www.pcarwise.com/wp-content/uploads/2020/08/987-boxster-cayman-service-schedule.pdf",
      "cg": "https://houseautogroup.com/wp-content/uploads/Carrera-GT-Minor-Maintenance-Checklist.pdf",
      "mac": "https://files.porsche.com/filestore/download/usa/none/porscheservice-macan-maintenance-2015/default/bd91c5c2-263a-11e9-80c4-005056bbdc38/Macan-2015-on-Maintenance.pdf"
    };
    const limit=(mi,km,months)=>[(us?mi:km)*1000,months];
    const oil=limit(10,15,12),visit=limit(20,30,24),plug=limit(30,45,48),longPlug=limit(40,60,48),belt=limit(60,90,72);
    const standard="These are selected Porsche North America intervals. Check your maintenance booklet for additional work and follow earlier reminders. Track driving can shorten intervals.|以下為北美保時捷的部分保養週期。其他項目請查閱保養手冊，並依照較早出現的提示安排保養。賽道駕駛可能縮短週期。|以下为北美保时捷的部分保养周期。其他项目请查阅保养手册，并按照较早出现的提示安排保养。赛道驾驶可能缩短周期。|Porsche 북미 기준 일부 항목입니다. 추가 작업은 정비 책자를 확인하고 더 이른 알림을 따르세요. 트랙 주행 시 주기가 짧아질 수 있습니다.";
    const sheet=(id,rules,extra,note=standard)=>found({brakeFluid:[0,24],...rules},docs[id],"specific",note,{sources:[docs[id],docs[extra],guide].filter(Boolean)});
    const gearbox=interval=>/^(Manual |M\d)/i.test(r.gear)?{mt:interval}:/^(Automatic|A)/i.test(r.gear)?{at:interval}:{};
    const petrol=!kind&&!/DIESEL|ELECTRIC|HYBRID/.test(s+" "+String(engine||"").toUpperCase());
    if(y===2020&&ev&&/^TAYCAN (?:4S|TURBO)\b/.test(s))return sheet("h94",{visit});
    if(y>=2019&&petrol&&/^MACAN(?: S| TURBO| GTS| T)?$/.test(s)&&/^(?:2\.0|2\.9|3\.0) L/.test(engine)){
      const q={visit,plug,at:longPlug,rearDiff:limit(160,240,192)};
      if(s==="MACAN T")return sheet("h83",q);
      return sheet("h83",{oil,...q,air:limit(80,120,48)},"mac");
    }
    if(y>=2017&&y<=2021&&/^PANAMERA\b/.test(s)&&!ev&&kind!=="Diesel"){
      // KK identifies the 971 inspection table as applying to all models.
      const q={visit,plug,air:limit(80,120,48)};
      if(/GTS/.test(s))return sheet("h92",q);
      return sheet("h92",{oil,...q},"h93");
    }
    if(/^CAYENNE\b/.test(s)&&!ev){
      if(y>=2019&&y<=2021&&/^(?:CAYENNE(?: S| TURBO)? COUPE|CAYENNE TURBO S E-HYBRID)$/.test(s))
        return sheet("h72",{oil,visit,plug,air:limit(80,120,48)},"h73");
      if((y<=2006&&/^CAYENNE(?: S| TURBO(?: KIT)?)?$/.test(s)||y===2008&&/^CAYENNE (S|TURBO)$/.test(s))&&petrol){
        const v8=s==="CAYENNE S",early=y!==2008,drive=limit(early?160:144,240,192);
        return sheet(early?"h56":"h58",{
          plug:early?(v8?limit(60,90,48):longPlug):(v8?limit(36,60,48):limit(24,40,48)),
          air:limit(early?80:72,120,48),frontDiff:drive,rearDiff:drive,transfer:drive,...gearbox(drive)
        });
      }
      if((y===2013||y===2012&&!/GTS|DIESEL/.test(s)&&kind!=="Diesel")&&/^CAYENNE(?: S| TURBO| S HYBRID| DIESEL(?: \(MODIFIED\))?| GTS)?$/.test(s)){
        const diesel=kind==="Diesel"||s.includes("DIESEL"),drive=limit(160,240,192);
        const q={frontDiff:drive,rearDiff:drive,...gearbox(drive)};
        if(diesel||s==="CAYENNE"||s==="CAYENNE S HYBRID")q.transfer=drive;
        if(diesel){
          if(us)q.oil=[5000,12];
          q.air=belt;
        }else{
          q.oil=oil;q.air=limit(80,120,48);
          if(s!=="CAYENNE GTS")q.plug=s==="CAYENNE TURBO"?plug:longPlug;
        }
        return sheet(y===2012?"h67":"h69",q);
      }
    }
    if(petrol){
      const gearbox12=gearbox(limit(120,180,144));
      const series997={oil,plug:longPlug,air:longPlug,belt,...gearbox12};
      if(y<=2006&&s==="CARRERA GT")return sheet("cg",{visit:[us?15000:24000,0,us?30000:48000,0]},null,
        "The minor service alternates with the major service. Porsche also specifies annual maintenance below 10,000 miles (15,000 km) per year. Check the separate major service list.|小保養和大保養交替進行。每年少於 15,000 公里（10,000 英里）亦需進行年度保養。請另查大保養清單。|小保养和大保养交替进行。每年少于 15,000 公里（10,000 英里）也需进行年度保养。请另查大保养清单。|기본 정비와 주요 정비가 번갈아 진행됩니다. Porsche는 연간 10,000마일(15,000km) 미만 주행 시에도 연 1회 정비를 지정합니다. 주요 정비 목록은 별도로 확인하세요.");
      const oldCarrera=/^(?:911 )?CARRERA(?: [24](?: ?S)?| S)?(?: CABRIOLET| COUPE| TARGA)?(?: 997)?$/.test(s);
      if(y<=2007&&(oldCarrera&&(y>2005||s.endsWith(" 997")||/^3\.8 L/.test(engine))||y===2007&&s==="TURBO 4 911 TURBO"))
        return sheet("p2",{plug:s.startsWith("TURBO")?longPlug:limit(60,90,48),air:longPlug,belt,...gearbox12});
      if(y===2008&&oldCarrera)return sheet("p40",{plug:limit(36,60,48),belt:limit(48,80,72),...gearbox(limit(108,180,144))});
      if(y===2009&&(oldCarrera||/^(BOXSTER|CAYMAN)( S)?$/.test(s)))return sheet("box",series997);
      if(y>=2009&&y<=2013&&/^911 TURBO(?: S)?(?: COUPE| CABRIOLET| SPECIAL EDITION(?: CABRIOLET)?)?$/.test(s))
        return sheet(y===2009?"h18":"h24",{oil,plug,belt,...gearbox12});
      if(y>=2010&&y<=2012&&/^(?:911 (?:CARRERA 4S? TARGA|TARGA 4S?|CARRERA BLACK EDITION(?: CABRIOLET)?)|BOXSTER (?:SPYDER|S BLACK EDITION)|CAYMAN (?:R|S BLACK EDITION))$/.test(s))
        return sheet("p37",series997);
      if(y===2012&&/^NEW 911 CARRERA(?: S)?(?: CABRIOLET)?$/.test(s))return sheet("p34",series997);
      if(y>=2014&&y<=2016&&/^911 TARGA 4S?$/.test(s))return sheet("p59",{oil,plug:longPlug,belt,...gearbox12});
      if(y>=2014&&y<=2016&&/^911 GT3(?: ?RS)?$/.test(s)){
        const gtPlug=limit(12,20,24);
        if(y===2014)return sheet("h28",{plug:gtPlug,oil:limit(12,20,12)});
        const q={plug:gtPlug};
        if(y===2016)q.oil=limit(6,10,12);
        if(s.endsWith("RS"))q.air=limit(6,10,0);
        return sheet("h32",q,null,"The build date sets the oil and filter limit. Through week 44 of 2014 it is 12,000 miles (20,000 km) or one year. From week 45 it is 6,000 miles (10,000 km) or one year.|機油和濾芯週期按生產日期而定。2014 年第 44 週或之前為 20,000 公里或一年，第 45 週起為 10,000 公里或一年。|机油和滤芯周期按生产日期而定。2014 年第 44 周或之前为 20,000 公里或一年，第 45 周起为 10,000 公里或一年。|오일과 필터의 교환 한도는 생산일 기준입니다. 2014년 44주 차까지는 12,000마일(20,000km) 또는 1년, 45주 차부터는 6,000마일(10,000km) 또는 1년입니다.");
      }
      if(y>=2018&&y<=2019&&ca&&/^911 GT(?:3(?: RS| TOURING)?|2 RS)$/.test(s))
        return sheet("h36",{visit:limit(12,20,24),plug:limit(12,20,24),air:limit(24,40,48),belt:limit(24,40,48),...gearbox(limit(96,160,144))});
      const regular911=/^911 (?:CARRERA(?: 4S?| S| T)?(?: GTS)?(?: CABRIOLET)?|TARGA 4S?(?: GTS)?|TURBO(?: S)?(?: EXCLUSIVE)?(?: CABRIOLET)?)$/.test(s);
      const four718=/^(?:718 )?(?:CAYMAN|BOXSTER)(?: S| T| GTS)?$/.test(s)&&/^2\.[05] L/.test(engine);
      if(y===2017&&(regular911||four718)&&!(ca&&/^(?:911 (CARRERA|TURBO)( S)?( CABRIOLET| COUPE)?|718 (BOXSTER|CAYMAN)( S)?)$/.test(s)))return found({oil},docs.h96,"specific",standard);
      if(y>=2018&&(regular911&&y<=2019||four718)){
        return sheet("h38",{visit,oil,plug,air:longPlug,belt,...gearbox12},"h96");
      }
      if(y>=2020&&y<=2021&&regular911)return sheet("h39",{visit,oil,plug,belt,...gearbox12},"h40");
    }
  }

  if((us||ca)&&b==="Porsche"){
   if(ca&&y===2026&&!kind&&/^MACAN(?: T| S| GTS)?(?: AWD)?$/.test(s)){
    const trim=s.replace(/ AWD$/,"").toLowerCase().replace(" ","-");
    if((trim==="macan"||trim==="macan-t")?/^2(?:\.0)? L\b/.test(engine):/^2\.9 L\b/.test(engine))
     return found({visit:[15000,12]},"https://www.porsche.com/canada/en/models/macan/macan-models/"+trim+"/","specific","Porsche Canada lists this main service interval under Service and Warranty. Check the service display and maintenance booklet for the work due at each visit.|保時捷加拿大在保養及保用資料列明此主要保養週期。每次應做的項目以車內提示和保養手冊為準。|保时捷加拿大在保养及保修资料中列明此主要保养周期。每次应做的项目以车内提示和保养手册为准。|Porsche Canada의 서비스 및 보증 항목에 나온 주요 정비 주기입니다. 방문별 작업은 차량 정비 화면과 책자를 확인하세요.");
   }
   const mac=/^MACAN\b/.test(s),cay=/^CAYENNE\b/.test(s),diesel=kind==="Diesel"||/DIESEL/.test(s);
   if(!ev&&y>=2015&&y<=2018&&(mac&&!diesel||cay&&(!diesel||us))){
    const q={oil:[diesel?5000:us?10000:15000,12],brakeFluid:[0,24],air:diesel?[60000,72]:[us?80000:120000,48],rearDiff:[us?160000:240000,192]};
    if(mac){
     q.plug=[us?30000:45000,48];q.at=[us?40000:60000,48];
    }else{
     q.frontDiff=q.at=[us?160000:240000,192];
     const hy=kind==="PHEV"||/HYBRID/.test(s),sport=/^CAYENNE S\b/.test(s);
     if(diesel||hy||sport)q.transfer=q.at.slice();
     if(!diesel&&!/GTS/.test(s))q.plug=hy||!sport&&!/TURBO/.test(s)?[us?40000:60000,48]:[us?30000:45000,48];
    }
    return found(q,mac?"https://files.porsche.com/filestore/download/usa/none/porscheservice-macan-maintenance-2015/default/bd91c5c2-263a-11e9-80c4-005056bbdc38/Macan-2015-on-Maintenance.pdf":"https://files.porsche.com/filestore/download/usa/none/porscheservice-cayenne-intermediatemaintenance-2015-2018/default/3f9e0ff1-263d-11e9-80c4-005056bbdc38/Cayenne-S-GTS-S-E-Hybrid-Turbo-Diesel-2015-2018-Intermediate-Maintenance.pdf","specific","Use the checklist for your engine and transmission. Dusty driving can shorten air filter life. The brake fluid change is time based.|按引擎及波箱型號核對保養清單。多塵路面會縮短風隔壽命，煞車油則按時間更換。|按发动机和变速箱型号核对保养清单。多尘路面会缩短空气滤芯寿命，制动液按时间更换。|엔진과 변속기에 맞는 점검표를 사용하세요. 먼지가 많은 곳에서는 에어 필터 수명이 짧아질 수 있습니다. 브레이크액은 기간 기준으로 교환합니다.");
   }
   if(us&&y>=2018&&y<=2026&&!diesel&&!/GT[234]|SPYDER|DAKAR|S\/T|SPEEDSTER/.test(s)&&(!ev||y===2026))return general({visit:ev?[20000,24]:[10000,12]},y===2026?"https://files.porsche.com/f/332100/324e94c3a8/2026-porsche-scheduled-maintenance-plan-options.pdf":"https://files.porsche.com/filestore/download/usa/none/porscheservice-psmp-customerbrochure-my2018andlater/default/aaa8ebf6-a864-11e9-80c4-005056bbdc38/Model-Year-2018-and-Later.pdf","This is Porsche USA’s general visit pattern. Model and equipment can change it. Check your vehicle’s booklet and service display.|這是保時捷美國的一般保養安排，車款和配備可能影響週期。請核對隨車手冊及車內提示。|这是保时捷美国的一般保养安排，车型和配置可能影响周期。请核对随车手册和车内提示。|미국 Porsche의 일반적인 정비 주기이며 모델과 장비에 따라 달라질 수 있습니다. 차량 책자와 정비 화면을 확인하세요.");
  }
  if((us||ca)&&b==="Jaguar"){
   const diesel=kind==="Diesel"||/DIESEL/.test(s),m=s.replace(/[- ]/g,"");
   if(us&&y===2019&&/^IPACE/.test(m))return found({visit:[21000,24]},"https://topix.jaguar.jlrext.com/topix/service/document/922377?baseUrl=%2Fcontent%2Fdocument%2Fview%3Fid%3D922377");
   if(!ev&&us&&[2015,2016].includes(y)&&/^(FTYPE|XF|XJ|XK)/.test(m)){
    const small=/^XF/.test(m)&&/4 cyl/.test(engine);
    if(y===2015&&m.startsWith("XK"))return found({visit:[15000,12]},"https://topix.landrover.jlrext.com/topix/service/document/486227?baseUrl=%2Fcontent%2Fdocument%2Fview%3Fid%3D486227");
    const q={oil:[small?10000:16000,12],oilSevere:[small?10000:16000,6],brakeFluid:[0,36]};
    if(y===2015||/^FTYPE/.test(m))q.plug=small?[90000,108]:[96000,72];
    if(/^FTYPE/.test(m)||small)q.cool=[160000,120];
    return found(q,y===2015?"https://topix.landrover.jlrext.com/topix/service/document/486227?baseUrl=%2Fcontent%2Fdocument%2Fview%3Fid%3D486227":"https://topix.landrover.jlrext.com/topix/service/document/605373?baseUrl=%2Fcontent%2Fdocument%2Fview%3Fid%3D605373","specific","Frequent short trips or severe use call for maintenance at least every six months.|經常短途行車或在嚴苛環境使用，最少每半年保養一次。|经常短途行驶或在严苛环境使用，至少每半年保养一次。|단거리 운행이 잦거나 가혹 조건이라면 최소 6개월마다 정비하세요.");
   }
   if(!ev&&(us&&y===2018||ca&&y===2019)&&/^(XE|XF|XJ|FTYPE|FPACE|EPACE)/.test(m)){
    const d=diesel?(us?10000:16000):(us?16000:26000);
    return found({oil:[d,12],oilSevere:[d,6]},us?"https://topix.landrover.jlrext.com/topix/service/document/853113":"https://topix.landrover.jlrext.com/topix/service/document/922574","specific","Frequent short trips or severe use call for maintenance at least every six months. See the matching engine chart for filters and fluids.|經常短途行車或在嚴苛環境使用，最少每半年保養一次。請按引擎型號核對濾芯及油液項目。|经常短途行驶或在严苛环境使用，至少每半年保养一次。请按发动机型号核对滤芯及油液项目。|단거리 운행이 잦거나 가혹 조건이라면 최소 6개월마다 정비하세요. 필터와 오일·액류는 해당 엔진의 정비표를 확인하세요.");
   }
  }
  if((us||ca)&&b==="Land Rover"&&!ev){
   if(y===2016&&/^(LR4|RANGE ROVER|DISCOVERY SPORT)/.test(s)){
    const small=/EVOQUE|DISCOVERY SPORT/.test(s),d=small?(us?10000:16000):(us?16000:26000);
    return found({oil:[d,12],oilSevere:[d/2,6],brakeFluid:[0,36],cool:[0,120]},us?"https://topix.jaguar.jlrext.com/topix/service/document/598222":"https://topix.jaguar.jlrext.com/topix/service/document/598224?baseUrl=%2Fcontent%2Fdocument%2Fview%3Fid%3D598224","specific","For frequent short trips or severe conditions Land Rover recommends halving maintenance intervals. Check the severe-use requirements for each item.|如經常短途行車或在嚴苛環境使用，Land Rover 建議將保養週期減半。請逐項查閱手冊。|如经常短途行驶或在严苛环境使用，路虎建议将保养周期减半。请逐项查阅手册。|단거리 운행이 잦거나 가혹 조건일 때 Land Rover는 정비 주기를 절반으로 줄이도록 권장합니다. 항목별 가혹 조건 기준을 확인하세요.");
   }
   if(us&&y===2022&&kind!=="Diesel"&&/^(RANGE ROVER|DEFENDER|DISCOVERY)/.test(s)&&/[468] cyl/.test(engine)){
    const v8=/8 cyl/.test(engine);
    if(!v8||!/(VELAR|EVOQUE|DISCOVERY)/.test(s))return general({visit:v8?[16000,12]:[21000,24]},"https://www.landroverusa.com/content/dam/lrdx/pdfs/us/22_01_387_LR_Maint_Plan_Bro_v8.pdf","This US service plan groups petrol engines by cylinder count. Follow an earlier service reminder. The interval can change with use.|美國保養計劃按汽油引擎的汽缸數目分組。使用情況會影響週期，請按較早的車內提示保養。|美国保养计划按汽油发动机的气缸数量分组。使用情况会影响周期，请按较早的车内提示保养。|미국 정비표는 가솔린 엔진을 실린더 수에 따라 분류합니다. 운행에 따라 주기가 달라질 수 있으므로 더 이른 정비 알림을 따르세요.");
   }
  }
  // Mercedes-Benz Canada publishes different schedules for different model groups.
  // Show the plan as general guidance. Do not equate a covered visit with a universal requirement.
  if(ca&&b==="Mercedes-Benz"&&y>=2022&&y<=2027){
    const name=s.replace(/^MERCEDES[- ]BENZ\s+/,"").replace(/^(?:(?:AMG|MAYBACH)[ -]+)+/,"");
    if(kind==="BEV"&&/^(?:EQ[BES](?:[\s-]|\d)|G[ -]?580\b)/.test(name)){
      const annual=/^(?:EQB|G[ -]?580)/.test(name);
      const visit=annual?[20000,12]:[30000,24];
      const url="https://www.mercedes-benz.ca/content/dam/mb-nafta/ca/owners/prepaid-maintenance/MBCAN_ELECTRIC_PPM_Brochure_EN.pdf#page="+(annual?4:6);
      const note=annual?
       "The Canadian plan includes a charcoal filter and key battery at each visit. Rotate tires only if compatible. Check the panoramic roof, if fitted, every three years. Follow earlier reminders.|加拿大計劃每次保養包括更換活性碳濾芯及車匙電池。只為相容的輪胎換位。如有全景天窗，每三年檢查一次。請遵從較早的保養提示。|加拿大计划每次保养包括更换活性炭滤芯及钥匙电池。仅为兼容的轮胎换位。如有全景天窗，每三年检查一次。请遵从较早的保养提示。|캐나다 정비 상품은 방문마다 활성탄 필터와 키 배터리 교환을 포함합니다. 호환되는 타이어만 위치를 바꾸세요. 파노라마 루프가 있다면 3년마다 점검하세요. 차량 알림이 먼저 나오면 따르세요.":
       "The Canadian plan includes a dust filter and key battery at each visit. Replace the charcoal filter every two years and the fine particle filter every four. Rotate tires only if compatible. Follow earlier reminders.|加拿大計劃每次保養包括更換防塵濾芯及車匙電池。每兩年更換活性碳濾芯，每四年更換微粒濾芯。只為相容的輪胎換位。請遵從較早的保養提示。|加拿大计划每次保养包括更换防尘滤芯及钥匙电池。每两年更换活性炭滤芯，每四年更换微粒滤芯。仅为兼容的轮胎换位。请遵从较早的保养提示。|캐나다 정비 상품은 방문마다 먼지 필터와 키 배터리 교환을 포함합니다. 활성탄 필터는 2년마다, 미세 입자 필터는 4년마다 교환하세요. 호환되는 타이어만 위치를 바꾸고, 차량 알림이 먼저 나오면 따르세요.";
      return general({visit,cabin:visit,brakes:visit,fluidCheck:visit,brakeFluid:[0,24]},url,note);
    }
    const badge=/^(CLA|GLA|GLB|GLC|GLE|GLS|CLS|SL|GT|C|E|G|S)[ -]?(\d{2,3})(?:\b|E\b)/.exec(name);
    if(y>=2025&&badge&&(!kind||kind==="HEV"||kind==="PHEV")&&!/MAYBACH|BLACK SERIES|ELECTRIC|EQ TECH/.test(s)){
      const [,series,id]=badge;
      const g=series==="G"&&/^(550|63)$/.test(id);
      const sport=/\bAMG\b/.test(s)&&/^(45|55|63)$/.test(id);
      const standard=series!=="GT"&&series!=="G"&&(!/\bAMG\b/.test(s)||/^(35|43|53)$/.test(id));
      // Do not classify performance hybrids where the two plan headings overlap.
      if((standard||g||sport)&&!(sport&&(kind==="PHEV"||/E PERFORMANCE/.test(s)))){
        const short=g||sport,km=short?15000:20000,oil=[km,12];
        const q={oil,cabin:[km*2,24],air:[km*4,48,0,0],brakeFluid:[0,24],brakes:oil,fluidCheck:oil};
        if(short&&/^(CLA|SL|GT|G)$/.test(series))q.at=[60000,48,0,0];
        if(short&&/^(S|SL)$/.test(series))q.cool=[45000,36,0,0];
        if(g)q.transfer=[60000,48,0,0];
        return general(q,"https://www.mercedes-benz.ca/content/dam/mb-nafta/ca/owners/prepaid-maintenance/MBCAN-PPM-Brochure-EN.pdf#page="+(short?6:4),
         "The Canadian plan alternates A and B service. It includes a key battery at each visit and panoramic roof maintenance every three years if fitted. Confirm any early differential service and later intervals in your booklet.|加拿大計劃交替進行 A、B 保養，每次更換車匙電池。如有全景天窗，每三年保養一次。請按手冊核對早期差速器保養及其後週期。|加拿大计划交替进行 A、B 保养，每次更换钥匙电池。如有全景天窗，每三年保养一次。请按手册核对早期差速器保养及后续周期。|캐나다 상품은 A와 B 정비를 번갈아 진행합니다. 방문마다 키 배터리를 교환하고 파노라마 루프가 있으면 3년마다 정비합니다. 초기 디퍼렌셜 정비 여부와 이후 주기는 정비 수첩을 확인하세요.");
      }
    }
  }
  if((us||ca)&&b==="Mercedes-Benz"&&y>=2005&&y<=2027){
    const books={"0":"https://www.mbusa.com/en/owners/service-maintenance","1":"https://www.mbusa.com/mercedesme/vcm/MB/DigitalAssets/pdfmb/maintenancebooklets/MY10-Maintenance-Booklet.pdf","2":"https://www.mbusa.com/mercedesme/vcm/MB/DigitalAssets/pdfmb/maintenancebooklets/MY17_C_Coupe_GLC_SLC_E_SL_GLS_MM.pdf","3":"https://www.mbusa.com/mercedesme/vcm/MB/DigitalAssets/pdfmb/maintenancebooklets/MY12-Maintenance-Booklet.pdf","4":"https://www.mercedes-benz.ca/en/owners/service-maintenance","12":"https://www.mbusa.com/vcm/MB/DigitalAssets/pdfmb/ownersmanual/2005_sl500_sl600_sl5565amg.pdf","13":"https://www.mbusa.com/mercedesme/vcm/MB/DigitalAssets/pdfmb/maintenancebooklets/MY13_Maintenance_Booklet.pdf","39":"https://www.mercedes-benz.ca/content/dam/mb-nafta/ca/owners/operators-manual/2012/service-booklets/MY2012SERVICECCLCLSEGLKSSLK-LZP-3101-2012-ALL-B12-11EdC.pdf","40":"https://www.mercedes-benz.ca/content/dam/mb-nafta/ca/owners/operators-manual/2014/service-booklets/C-CL-CLA-CLS-E-GLK-S-SL-SLKP-31-14-PC-ALL-B1Ed.D.pdf","41":"https://www.mercedes-benz.ca/content/dam/mb-nafta/ca/owners/operators-manual/2012/service-booklets/MY2012SERVICEGLMLR-LZP-3101-2012-LT-B12-11EdB.pdf","45":"https://www.mercedes-benz.ca/content/dam/mb-nafta/ca/owners/operators-manual/2015/service-booklets/2015SBPCEdE__3115PCALLB1_Bilingual.pdf","49":"https://www.mercedes-benz.ca/content/dam/mb-nafta/ca/owners/prepaid-maintenance/MB_Prepaid_Maintenance_brochure_2024_EN.pdf","50":"https://www.mercedes-benz.ca/content/dam/mb-nafta/ca/owners/operators-manual/2014/service-booklets/MBCAN_MY14_Service-Booklet_GL_ML_EN.pdf","51":"https://www.mercedes-benz.ca/content/dam/mb-nafta/ca/owners/operators-manual/2014/service-booklets/G-ClassP-31-14-G-BEdAEN.pdf","52":"https://www.mercedes-benz.ca/content/dam/mb-nafta/ca/owners/operators-manual/2016/service-booklets/MY16_SERVICE_BOOK_C_CLS_E_GLE_GLS_S_ENG_6515866213_EDB12016.pdf","53":"https://www.mercedes-benz.ca/content/dam/mb-nafta/ca/owners/operators-manual/2016/service-booklets/MY16_SERVICE_BOOK_B_C_CAL_CLS_E_GLA_GLE_GLS_S_ENG_6515868813_ED.C.pdf","56":"https://www.mbusa.com/content/dam/mb-nafta/us/shop/warranty-maintenance/20_MBFS.STAR.PPM.11.30_FINAL.pdf","57":"https://www.mbusa.com/content/dam/mb-nafta/us/mbfs/brochures/24_MBFS%20PPM%200306.pdf","78":"https://www.mercedes-benz.ca/content/dam/mb-nafta/ca/owners/operators-manual/2013/service-booklets/2013_Passender-Cars_Service.pdf","83":"https://www.mercedes-benz.ca/content/dam/mb-nafta/ca/owners/operators-manual/2013/service-booklets/2013_B-Class_Service.pdf","86":"https://www.mercedes-benz.ca/content/dam/mb-nafta/ca/owners/operators-manual/2016/service-booklets/MY16_SERVICE_BOOK_GLC_253_ENG_6515867513_EdA1.pdf","95":"https://www.mercedes-benz.ca/content/dam/mb-nafta/ca/owners/prepaid-maintenance/MBCAN_PPM_LIGHT_Brochure_EN.pdf","111":"https://www.mercedes-benz.ca/content/dam/mb-nafta/ca/owners/prepaid-maintenance/MBCAN_ELECTRIC_PPM_Brochure_EN.pdf"};
    const id=s.replace(/^MERCEDES[- ]BENZ\s+/,"").match(/^(EQS|EQE|EQB|CLA|CLE|CLS|SLC|SLK|GL[ABCEKS]?|ML|SL|CL|[ABCESGR])[- ]?(\d{3})(?=$|[ +\-]|4MATIC|D\b)/);
    const type=id&&id[1],badge=id&&Number(id[2]);
    const electric=ca&&kind==="BEV"&&y>=2022&&/^(EQB|EQE|EQS)(?:\s|[-0-9])/.test(s);
    if(electric&&!/AMG|MAYBACH/.test(s)){
      const eqb=s.startsWith("EQB");
      const rules={visit:eqb?[20000,12]:[30000,24],brakeFluid:[0,24]};
      const note=eqb?"EQB visits alternate between A and B. Brake fluid follows a separate two-year schedule. Check the service display for your next visit.|EQB 交替進行 A 和 B 保養，煞車油則每兩年更換一次。請查看儀錶板的保養提示。|EQB 交替进行 A 和 B 保养，制动液则每两年更换一次。请查看仪表盘的保养提示。|EQB는 A와 B 정비를 번갈아 받습니다. 브레이크액은 별도로 2년마다 교환합니다. 다음 정비는 차량 화면을 확인하세요.":"EQE and EQS sedans and SUVs alternate between A and B. The charcoal filter has a two-year interval and the fine particle filter has a four-year interval. Follow the service display if earlier.|EQE 和 EQS 房車及 SUV 交替進行 A 和 B 保養。活性碳濾芯每兩年更換，微粒濾芯每四年更換。如車上提示較早，請提早保養。|EQE 和 EQS 轿车及 SUV 交替进行 A 和 B 保养。活性炭滤芯每两年更换，微粒滤芯每四年更换。如车上提示较早，请提前保养。|EQE와 EQS 세단 및 SUV는 A와 B 정비를 번갈아 받습니다. 활성탄 필터는 2년, 미세먼지 필터는 4년 주기입니다. 차량 알림이 더 이르면 그에 따르세요.";
      return found(rules,books[111],"brand",note);
    }
    const normal=id&&!ev&&!/AMG|MAYBACH|SLR|SLS|V12|BLACK SERIES|ELECTRIC|HYBRID|SPRINTER|METRIS/.test(s)&&!/12 cyl|V12/i.test(engine)&&!/^EQ/.test(type)&&badge<600;
    const note="Service A and B alternate. Follow the earlier time or distance and any earlier ASSYST reminder. Confirm the interval in your service booklet, especially if you have a performance model.|A 和 B 保養交替進行，以時間或里數先到者為準。如 ASSYST 提早提示，請提早保養。請按保養手冊核對週期，尤其是高性能車款。|A 和 B 保养交替进行，以时间或里程先到者为准。如 ASSYST 提前提示，请提前保养。请按保养手册核对周期，尤其是高性能车型。|A와 B 정비가 번갈아 진행됩니다. 기간과 거리 중 먼저 도달하는 기준을 따르고 ASSYST 알림이 더 이르면 그에 따르세요. 특히 고성능 모델은 정비 책자에서 주기를 확인하세요.";
    if(us&&y===2005&&type==="SL"&&badge===500&&!kind)return found({brakeFluid:[0,24]},books[12],"specific","Follow the dashboard reminder for the rest of the service.|其他保養項目請按儀錶板的提示安排。|其他保养项目请按仪表盘的提示安排。|나머지 정비는 계기판 알림을 따르세요.");
    if(normal&&us&&!kind&&y>=2009){
      const specific=({2010:1,2012:3,2013:13})[y];
      const family=/^(C|CL|CLS|E|G|GL|GLK|ML|R|S|SL|SLK)$/.test(type)&&!(y===2012&&type==="SL")&&!(y===2013&&type==="R");
      const ref=family&&specific?books[specific]:(y===2017&&/^(GLC|SLC|E|SL|GLS)$/.test(type)?books[2]:null);
      const rules={oil:[10000,12],cabin:[20000,24],brakeFluid:[20000,24],brakes:[10000,12],fluidCheck:[10000,12]};
      if(specific&&family)rules.air=[40000,48];
      return found(rules,ref||books[0],ref?"specific":"brand",note,{sources:[ref,books[0],books[y<2015?56:57],guide].filter(Boolean)});
    }
    if(normal&&ca){
      const car=({2012:39,2013:78,2014:40,2015:45})[y];
      const matches=car&&({2012:/^(C|CL|CLS|E|GLK|S|SLK)$/,2013:/^(C|CL|CLS|E|GLK|S|SL|SLK)$/,2014:/^(C|CL|CLA|CLS|E|GLK|S|SL|SLK)$/,2015:/^(C|CLA|CLS|E|GLA|GLK|S|SL|SLK)$/})[y].test(type);
      const truck=(y===2012&&/^(GL|ML|R)$/.test(type))?41:(y===2014&&/^(GL|ML)$/.test(type))?50:null;
      const early=matches?car:truck;
      if(early&&(!kind||kind==="Diesel")){
        const diesel=kind==="Diesel";
        const rules={oil:[diesel?15000:20000,12],brakeFluid:[0,24],air:[diesel&&early!==50?60000:80000,48]};
        if(diesel)rules.fuelFilter=[45000,36];
        else rules.plug=[100000,y<=2013?48:60];
        if(y<=2014)rules.cool=[240000,180];
        if(early===41)rules.cabin=[diesel?30000:40000,24];
        return found(rules,books[early],"specific",note);
      }
      if(!kind&&type==="B"&&y===2013&&badge===250)return found({oil:[20000,12],air:[80000,48],plug:[100000,60],cool:[200000,120],brakeFluid:[0,24]},books[83],"specific",note);
      if(!kind&&type==="G"&&y===2014&&badge===550)return found({oil:[20000,12],air:[80000,48],plug:[100000,60],cool:[250000,180],brakeFluid:[0,24]},books[51],"specific",note);
      if(!kind&&y>=2014&&/^(A|B|C|CLA|CLE|CLS|E|GLA|GLB|GLC|GLE|GLS|S|SL|SLC)$/.test(type)){
        const rules={oil:[20000,12],cabin:[40000,24],brakeFluid:[0,24]};
        const glc=y===2016&&type==="GLC"&&badge===300;
        const ref=glc?books[86]:y===2016&&/^(B|C|CLA|E|GLA|GLE|GLS|CLS|SL|S)$/.test(type)?books[53]:null;
        if(ref)rules.plug=[100000,60];
        if(glc)Object.assign(rules,{cool:[200000,120],air:[80000,48]});
        return found(rules,books[4],"brand",note,{sources:[ref,books[4],books[95],books[49],guide].filter(Boolean)});
      }
    }
  }
  // Saab Cars North America manuals (archived copies). SID service types and limits vary by model year.
  if((ca||us)&&b==="Saab"&&!kind){
    const series=s.split(" ")[0],book=({
 "9-2X": {
  "2005": "https://www.notice-facile.com/en/manual/944372/saab%2B9-2x-2005",
  "2006": "https://www.carmanualsonline.info/saab-9-2x-2006-owners-manual/?srch=mileage"
 },
 "9-3": {
  "2005": "https://www.carmanualsonline.info/saab-9-3-2005-owners-manual/?srch=service+interval",
  "2006": "https://www.vintagesaabmanuals.org/uploads/1/9/1/5/19154273/2006_saab_9-3.pdf",
  "2007": "https://www.vintagesaabmanuals.org/uploads/1/9/1/5/19154273/2007_saab_9-3.pdf",
  "2008": "https://www.carmanualsonline.info/saab-9-3-2008-owners-manual/?srch=maintenance+schedule",
  "2009": "https://www.carmanualsonline.info/saab-9-3-2009-owners-manual/?srch=service+interval"
 },
 "9-4X": {
  "2011": "https://9-5sc2012.com/wp-content/uploads/2019/06/Saab-9-4X-US-Maintenance-Schedule.pdf"
 },
 "9-5": {
  "2005": "https://www.vintagesaabmanuals.org/uploads/1/9/1/5/19154273/2005_saab_9-5.pdf",
  "2006": "https://www.vintagesaabmanuals.org/uploads/1/9/1/5/19154273/2006_saab_9-5.pdf",
  "2007": "https://www.vintagesaabmanuals.org/uploads/1/9/1/5/19154273/2007_saab_9-5.pdf",
  "2008": "https://www.carmanualsonline.info/saab-9-5-2008-owners-manual/26",
  "2009": "https://www.vintagesaabmanuals.org/uploads/1/9/1/5/19154273/2009_saab_9-5.pdf"
 },
 "9-7X": {
  "2005": "https://www.vintagesaabmanuals.org/uploads/1/9/1/5/19154273/2005_saab_9-7x.pdf",
  "2006": "https://www.manualslib.com/manual/232266/Saab-2006-9-7x.html?page=301",
  "2007": "https://www.carmanualsonline.info/amp/saab-9-7x-2007-owners-manual/34",
  "2008": "https://www.carmanualsonline.info/saab-9-7x-2008-owners-manual/?srch=mileage",
  "2009": "https://www.carmanualsonline.info/saab-9-7x-2009-owners-manual/38"
 }
})[series]?.[y];
    if(book){
      if(series==="9-2X")return found({cabin:[us?15000:24000,12]},book,"specific","The filter behind the glove box cleans air entering the cabin. The owner’s manual lists this replacement separately from engine maintenance.|手套箱後的濾網可過濾進入車廂的空氣。車主手冊將它與引擎保養分開列出。|手套箱后的滤网可以过滤进入车内的空气。车主手册将它与发动机保养分开列出。|글러브 박스 뒤의 필터는 실내로 들어오는 공기를 정화합니다. 사용 설명서에 이 필터 교환은 엔진 정비와 별도로 표시됩니다.");
      if(series==="9-4X"||series==="9-7X"){
        const plan={oilLimit:[0,12]};
        if(series==="9-4X")Object.assign(plan,{visit:[us?10000:16000,12],cabin:[us?25000:40000,24]});
        return found(plan,book,"monitor","Follow the oil life display. Change the engine oil and filter at the reminder or once a year, whichever comes first. Reset the monitor after the change.|依照機油壽命提示更換機油與濾芯，最遲每年一次。換好後重設提示。|按照机油寿命提示更换机油和滤芯，最迟每年一次。更换后重置提示。|오일 수명 표시를 따르세요. 알림이 뜨거나 1년이 지나면 먼저 도달한 시점에 엔진 오일과 필터를 교환하고 모니터를 초기화하세요.");
      }
      if(series==="9-5"&&y===2005)return found({oil:[us?15000:24000,0]},book,"specific","Change oil and filter at each scheduled service. Frequent cold short trips, extended idling, dust or towing call for earlier oil changes. See Service intervals in the owner’s manual.|每次定期保養都要更換機油與濾芯。經常冷車短途行駛、長時間怠速、在多塵環境行駛或拖曳時須提早換油。請參閱手冊。|每次定期保养都要更换机油和滤芯。经常冷车短途行驶、长时间怠速、在多尘环境行驶或拖曳时须提前换油。请参阅手册。|정기 정비 때마다 오일과 필터를 교환하세요. 추운 날 잦은 단거리 주행, 긴 공회전, 먼지 또는 견인 시 더 일찍 교환해야 합니다. 사용 설명서의 정비 주기 항목을 확인하세요.");
      if(series==="9-3"&&y<=2008)return found({oilLimit:[0,y<=2006?24:12]},book,"monitor","Follow the Saab display for intermediate or combined service. Both include an oil and filter change. Cold starts and driving conditions can bring the message forward. The time limit applies even if the car sits.|依照儀表的中期或合併保養提示更換機油與濾芯。冷啟動和行車環境可能令提示提早出現，停駛也有時間上限。|按照仪表的中期或合并保养提示更换机油和滤芯。冷启动和行驶环境可能让提示提前出现，停驶也有时间上限。|Saab 화면의 중간 또는 종합 정비 알림을 따르세요. 둘 다 오일과 필터 교환을 포함합니다. 냉간 시동과 운행 조건에 따라 알림이 빨라질 수 있습니다. 운행하지 않아도 기간 한도는 적용됩니다.");
      return found({},book,"monitor","When the Saab display shows “Time for service”, the manual calls for an oil and filter change as part of the visit. Check the service booklet for the other work due. Frequent short trips in cold weather can call for earlier oil changes.|當儀表顯示「Time for service」時，手冊要求保養時更換機油與濾芯。其他項目見保養手冊。寒冷天氣經常短途行駛可能須提早換油。|当仪表显示“Time for service”时，手册要求保养时更换机油和滤芯。其他项目见保养手册。寒冷天气经常短途行驶可能须提前换油。|Saab 화면에 “Time for service”가 뜨면 설명서에 따라 오일과 필터를 교환하세요. 다른 작업은 정비 책자를 확인하세요. 추운 날 잦은 단거리 주행 시 오일을 더 일찍 교환해야 할 수 있습니다.");
    }
  }
  if(us&&b==="Rolls-Royce"&&y>=2022&&y<=2026){
    const book={
 "2022": "https://www.rolls-roycemotorcars.com/content/dam/rrmc/marketUK/rollsroycemotorcars_com/5-5-ownership-services/your-motor-car/components/RR_MY2022_MaintenanceAndWarranty_Final.pdf",
 "2023": "https://www.rolls-roycemotorcars.com/content/dam/rrmc/marketUK/rollsroycemotorcars_com/5-5-ownership-services/your-motor-car/components/RR_MY2023%20MaintenanceAndWarranty_Final.pdf",
 "2024": "https://www.rolls-roycemotorcars.com/content/dam/rrmc/marketUK/rollsroycemotorcars_com/5-5-ownership-services/your-motor-car/components/RR_MY2024_MaintenanceAndWarranty_Final.pdf",
 "2025": "https://www.rolls-roycemotorcars.com/content/dam/rrmc/marketUK/rollsroycemotorcars_com/5-5-ownership-services/your-motor-car/components/RR_MY2025_MaintenanceAndWarranty_2024-10-31_final.pdf",
 "2026": "https://www.rolls-roycemotorcars.com/content/dam/rrmc/marketUK/rollsroycemotorcars_com/5-5-ownership-services/your-motor-car/components/RR_MY26_MaintenanceAndWarranty_2025-10-02_Print.pdf"
}[y];
    if(!ev&&!kind&&/GHOST|CULLINAN|PHANTOM/.test(s))return found({oil:[10000,12],air:[50000,0],plug:[60000,0],brakeFluid:[0,36,0,24]},book,"monitor","Use the production month for the start date. These are planning estimates. Follow the car’s Condition Based Service display if it calls for earlier work. Dust can shorten air filter life.|請以生產月份為起點。以上為預估值，若車內保養提示較早出現，請按提示保養。多塵環境可能縮短空氣濾芯壽命。|请以生产月份为起点。以上为估计值，若车内保养提示较早出现，请按提示保养。多尘环境可能缩短空气滤芯寿命。|생산 연월을 시작일로 입력하세요. 일정은 계획용 추정치입니다. 차량의 상태 기반 정비(CBS) 알림이 더 이르면 그에 따르세요. 먼지가 많으면 에어 필터 수명이 짧아질 수 있습니다.");
    if(ev&&y>=2024&&s.includes("SPECTRE")&&(y===2026||!s.includes("BLACK BADGE")))return found({visit:[0,12],cabin:[0,12]},book,"monitor","Use the production month for the start date. The Spectre schedule lists a yearly vehicle check and ventilation filter change. Follow the service display for brake fluid and brake wear.|請以生產月份為起點。Spectre 每年檢查車輛及更換通風濾芯。煞車油及煞車磨損請依照車內提示。|请以生产月份为起点。Spectre 每年检查车辆并更换通风滤芯。制动液及刹车磨损请按照车内提示。|생산 연월을 시작일로 입력하세요. Spectre는 매년 차량 점검과 환기 필터 교환을 지정합니다. 브레이크액과 브레이크 마모는 차량 정비 화면을 따르세요.");
  }
  // The North American booklet uses 12,500 miles, not the conversion of 20,000 km.
  // Keep Daytona's own model publication and finite marks below.
  if((us||ca||c==="MX")&&b==="Ferrari"&&y>=2005&&y<=2027&&s!=="DAYTONA SP3"){
   const year=[0,12],d=us?12500:20000;
   const technical="https://static.nhtsa.gov/odi/tsbs/";
   const north=technical+"2016/MC-10195125-9999.pdf#page=1";
   const predictive=technical+"2020/MC-10171114-0001.pdf#page=1";
   const limits=technical+"2020/MC-10172053-0001.pdf#page=2";
   const news="https://cdn.ferrari.com/cms/network/media/pdf/";
   const handbooks="https://di-uploads-development.s3.us-east-1.amazonaws.com/ferrarioffortlauderdale/uploads/2020/05/";
   const manuals="https://manualzz.com/doc/";
   const extra=(...list)=>({sources:[...new Set([...list,guide].filter(Boolean))]});
   const join=(...parts)=>[0,1,2,3].map(i=>parts.filter(Boolean).map(p=>p.split("|")[i]).join(i===0||i===3?" ":"")).join("|");
   const annual="Check the car at least yearly, even at low mileage. Follow earlier mileage limits and the individual service items in the warranty booklet.|即使里數很少，也應至少每年檢查一次。如先達里數上限，請提早保養，並按保用手冊逐項核對。|即使里程很少，也应至少每年检查一次。如先达里程上限，请提前保养，并按保修手册逐项核对。|주행거리가 짧아도 매년 점검하세요. 주행거리 기준이 먼저 되면 앞당기고 보증서의 세부 항목을 확인하세요.";
   const option="Only select predictive maintenance if Ferrari confirms enrollment. Then the oil and filter interval is an upper limit. Follow an earlier prompt. Otherwise use the oil schedule in your booklet.|僅在 Ferrari 確認已加入預測性保養計劃後才勾選。機油及濾芯週期為上限，請依較早提示更換。未加入請查閱手冊。|仅在 Ferrari 确认已加入预测性保养计划后才勾选。机油和滤芯周期为上限，请按较早提示更换。未加入请查阅手册。|페라리에서 예측 정비 가입을 확인한 경우에만 선택하세요. 오일과 필터는 표시된 한도보다 알림이 빠르면 먼저 교환하세요. 미가입 차량은 보증서 주기를 따르세요.";
   if(us&&((y===2011&&s==="599 SA APERTA")||(y===2016&&s==="F60 AMERICA"))){
    return found({visit:year},"https://www.ferrarilakeforest.com/whats-the-true-cost-of-owning-a-ferrari/","brand",
     "Ferrari Lake Forest recommends an annual visit as a general guide. Lane has not verified this limited edition’s factory schedule. Ask Ferrari to check the VIN for earlier mileage limits and specific work.|Ferrari Lake Forest 經銷商一般建議每年檢查。Lane 尚未核實此限量版的原廠週期。請向 Ferrari 提供車身號碼核對較早的里數上限及具體項目。|Ferrari Lake Forest 经销商一般建议每年检查。Lane 尚未核实此限量版的原厂周期。请向 Ferrari 提供车架号核对较早的里程上限及具体项目。|Ferrari Lake Forest 딜러의 일반 권장 기준은 연 1회입니다. 이 한정판의 제조사 주기는 확인되지 않았습니다. 더 이른 주행거리 기준과 세부 항목은 차대번호로 페라리에 문의하세요.",
     {dealerGuide:true});
   }
   if((us||ca)&&y<=2011){
    const scud=/^430 SCUDERI/.test(s),f430=/^F430/.test(s),gtb=/^599 GTB|^F141$/.test(s);
    const spider="https://porschecarshistory.com/wp-content/old/biblio2/52/Ferrari360TechManual.pdf#page=178";
    const modena=manuals+"en/58870542/ferrari-360-modena-f1-owner-manual";
    if(/^360 /.test(s)){
     if(s==="360 SPIDER")return found({visit:year,oil:year,cabin:year,brakeFluid:year},spider,"specific",annual);
     if(s==="360 MODENA")return found({visit:year},modena,"specific",annual);
     if(us&&s==="360 MODENA/SPIDER/CHALLENGE")return found({visit:year},modena,"brand",
      join(annual,"This listing combines several 360 versions. The US Spider and Challenge Stradale specify annual oil, brake fluid and cabin filter changes and timing belts at 30,000 mi or 36 months. Confirm your version before using those limits.|此選項包括多款 360。美規 Spider 和 Challenge Stradale 每年換機油、煞車油和冷氣濾芯，正時皮帶為 30,000 英里或 36 個月。請先確認版本。|此选项包括多款 360。美规 Spider 和 Challenge Stradale 每年换机油、制动液和空调滤芯，正时皮带为 30,000 英里或 36 个月。请先确认版本。|여러 360 모델이 함께 표시됩니다. 미국형 Spider와 Challenge Stradale의 오일, 브레이크액과 실내 필터는 매년, 타이밍 벨트는 30,000마일 또는 36개월입니다. 적용 모델을 먼저 확인하세요."),
      extra(modena,spider,"https://iacpfa.org/wp-content/uploads/2021/08/Owners-Manual-360-Challenge-Stradale-2003-US.pdf#page=160"));
    }
    const eligible=/^(CALIFORNIA|458 ITALIA)$/.test(s);
    const book=scud?"https://iacpfa.org/wp-content/uploads/2021/08/Owners-Manual-430-Scuderia-ENG.pdf#page=118":
     s==="F430 SPIDER"?"https://manuals.plus/m/3f8c7a0c44c4ce108c02d892210922afbe5654ffd2894bb4dac05602402ee304.pdf#page=110":
     f430?manuals+"65244369/ferrari-f430-2008-owner-s-manual":
     /^575 ?M /.test(s)?manuals+"5863810/ferrari-575m-maranello-car-owner-s-manual":
     s==="612 SCAGLIETTI"?manuals+"35590447/ferrari-612-scaglietti-owner-s-manual":
     s==="599 GTO"?handbooks+"599gto.pdf#page=137":
     gtb?"https://device.report/m/1861d25c143b8d1e7e2c701e8a877b96c1423708803b0b3e026abbdfa3e3ec82.pdf#page=160":
     s==="CALIFORNIA"?manuals+"65244338/ferrari-california-2009-owner-s-manual":
     s==="458 ITALIA"?manuals+"65244320/ferrari-458-2010-owner-s-manual":"";
    if(book){
     const grouped=s.includes(" AND ")||s==="F141";
     const rules=grouped?{visit:year}:{visit:year,cabin:year};
     return found(rules,book,grouped?"brand":"specific",join(annual,eligible&&option),
      eligible?{...extra(book,predictive,limits),predictive:[d,24]}:extra(book));
    }
   }
   if(us&&/^MONZA SP[12]$/.test(s)){
    return found({oil:[12500,24]},technical+"2019/MC-10168605-0001.pdf","specific",
     "This is the Monza oil and filter limit. The standard seven-year and predictive programs exclude these cars. Check the Monza booklet for other work.|這是 Monza 機油及濾芯上限，不適用一般七年或預測性計劃。其他項目請查 Monza 手冊。|这是 Monza 机油和滤芯上限，不适用一般七年或预测性计划。其他项目请查 Monza 手册。|몬자 오일 및 필터 교환 한도입니다. 일반 7년 및 예측 정비 프로그램 대상이 아닙니다. 나머지는 몬자 책자를 확인하세요.");
   }
   if(/^LAFERRARI( HYBRID| APERTA)?$/.test(s)){
    return found({visit:year},news+"CS_Ferrari_Aftersales_2022_gbr_final.pdf#page=2","brand",
     "LaFerrari Power includes an annual inspection for enrolled cars. If you do not have this extended warranty, check your individual service record with Ferrari.|LaFerrari Power 延保計劃包括每年檢查。未有此延保請向 Ferrari 核對個別保養記錄。|LaFerrari Power 延保计划包括每年检查。没有此延保请向 Ferrari 核对个人保养记录。|LaFerrari Power 연장 보증 가입 차량은 매년 점검합니다. 미가입 차량은 페라리에 해당 차량의 정비 기록을 확인하세요.");
   }
   if(y>=2012&&/^(458|488|812|296|F12|F8 |SF90|FF$|GTC4|CALIFORNIA|PORTOFINO|ROMA|PUROSANGUE|12CILINDRI|AMALFI|849 |F167 A[BD]A$|F175 AHA$|F80$)/.test(s)){
    const programme="Ferrari’s seven-year program sets visits by time or distance, whichever comes first. Check the service booklet for individual work and the schedule after year seven.|Ferrari 七年保養計劃按時間或里數先到者安排保養。個別項目及七年後的週期請查閱保養手冊。|Ferrari 七年保养计划按时间或里程先到者安排保养。单项服务和七年后的周期请查看保养手册。|페라리 7년 정비 프로그램은 기간과 주행거리 중 먼저 도달한 기준을 따릅니다. 세부 항목과 7년 이후 주기는 정비 책자를 확인하세요.";
    const automatic=(us||ca)&&s==="F8 TRIBUTO";
    const eligible=(us||ca)&&/^(?:458 |488 |F12(?: |$)|FF$|GTC4|CALIFORNIA|812 SUPERFAST$|PORTOFINO$)/.test(s);
    const berlinetta=/^F12(?: BERLINETTA)?$/.test(s);
    const modelDoc=s==="F80"?news+"CS_F80_gbr_v2.pdf#page=15":
     /^296/.test(s)?news+"CS_296_GTB_final_gbr.pdf#page=14":
     /^AMALFI/.test(s)?news+"CS_Ferrari_Amalfi_gbr.pdf#page=7":
     /^(PUROSANGUE|F175)/.test(s)?news+"CS_Ferrari_Purosangue_GBR_final.pdf#page=14":
     /^(12CILINDRI|F167)/.test(s)?news+"CS_Ferrari_12Cilindri_Spider_def_gbr.pdf#page=10":
     s==="ROMA SPIDER"?"https://www.ferrari.com/content/dam/ferrari-fcom/old/pdf/CS_Ferrari_Roma_Spider_final_GBR_rev.pdf#page=9":null;
    const detail=automatic?"F8 Tributo uses predictive oil service. Change the oil and filter when prompted, no later than the limit shown.|F8 Tributo 採用預測性保養，請依提示更換機油及濾芯，最遲不得超過所列上限。|F8 Tributo 采用预测性保养，请按提示更换机油和滤芯，最迟不得超过所列上限。|F8 Tributo는 예측 정비 대상입니다. 표시된 한도를 넘기지 말고 알림 시 오일과 필터를 교환하세요.":eligible&&option;
    const facts=extra(c==="MX"?modelDoc:north,modelDoc,(automatic||eligible)&&predictive,(automatic||eligible)&&limits,berlinetta&&handbooks+"f12berlinetta.pdf#page=189");
    if(!facts.sources.length||c==="MX"&&!modelDoc)return;
    if(eligible)facts.predictive=[d,24];
    const rules={visit:[d,12]};
    if(automatic)rules.oil=[d,24];
    if(berlinetta)rules.cabin=year;
    return found(rules,facts.sources[0],automatic?"monitor":berlinetta?"specific":"brand",join(programme,detail),facts);
   }
  }

  if((us||ca)&&y>=2005&&y<=2027&&(b==="BMW"||b==="MINI")){
    const mini=b==="MINI", tech="https://bmwtechinfo.bmwgroup.com/tech_training_manual/ST1451%20Maintenance%20Technician.pdf";
    if(mini&&(y<=2006||y<=2008&&/CONVERTIBLE|CABRIO/.test(s))&&!kind){
      const book=({2005:"https://www.miniusa.com/content/dam/mini/PDF/archiveownermanuals/MY02-07/2005_Owners_Manual_All_Models.pdf",2006:"https://www.miniusa.com/content/dam/mini/PDF/archiveownermanuals/MY02-07/2006_Owners_Manual_All_Models.pdf",2007:"https://www.miniusa.com/content/dam/mini/PDF/archiveownermanuals/MY02-07/2007_Owners_Manual_Convertible.pdf",2008:"https://www.miniusa.com/content/dam/mini/PDF/archiveownermanuals/MY08/01410014845_r505253_0907_ue_0907__2008.pdf"})[y];
      return found(y===2005?{brakeFluid:[0,24]}:{},book,"monitor","Check the service interval display for your next oil service or inspection. If you drive much less than 6,000 mi (10,000 km) a year, MINI says to change the oil at least every two years. Follow an earlier reminder.|請查看儀錶板的保養提示，了解下次換機油或檢查的時間。如每年行駛遠少於 10,000 公里（6,000 英里），MINI 建議最少每兩年換一次機油。如提示較早，請提早保養。|请查看仪表盘的保养提示，了解下次换机油或检查的时间。如果每年行驶远少于 10,000 公里（6,000 英里），MINI 建议至少每两年换一次机油。如有更早的提醒，请提前保养。|다음 오일 교환 및 점검은 차량 정비 화면을 확인하세요. MINI는 연간 주행거리가 6,000마일(10,000km)에 크게 못 미치면 적어도 2년마다 오일을 교환하도록 권장합니다. 알림이 더 이르면 그에 따르세요.");
    }
    if(mini&&y>=2007&&kind!=="Diesel"){
      const book=ca&&y>=2014?"https://mini.ca/Public/pdf/2014_MINI_SIEW_Brochure_EN_Low.pdf":y===2007?"https://minipub-prod.bmwgroup.com/content/dam/mini/PDF/archiveownermanuals/MY02-07/2007_Owners_Manual_Hardtop.pdf":y===2008?"https://www.miniusa.com/content/dam/mini/PDF/archiveownermanuals/MY08/01410014701_basis_r5556_1207_ue_1107__2008.pdf":y===2009?(/CLUBMAN/.test(s)?"https://minipub-prod.bmwgroup.com/content/dam/mini/PDF/archiveownermanuals/MY09/01412602066_navi_r55_0309_ue_0209__2009.pdf":"https://minipub-prod.bmwgroup.com/content/dam/mini/PDF/archiveownermanuals/MY09/01412602030_basis_r5657_0309_ue_0209__2009.pdf"):tech;
      return found({},book,"monitor","Open the service requirements display in your MINI. Condition Based Service shows the date or distance for each item. Check the brake fluid and vehicle inspection entries separately, even if you drive very little.|請打開 MINI 的保養需求畫面。車況保養系統會按項目列出日期或剩餘里數。即使平時少開車，也要分別查看煞車油及車輛檢查的到期日。|请打开 MINI 的保养需求界面。车况保养系统会分别列出各个项目的日期或剩余里程。即使平时很少开车，也要分别查看制动液和车辆检查的到期日。|MINI의 정비 필요 항목 화면을 여세요. 상태 기반 정비(CBS)에서 항목별 날짜나 거리를 볼 수 있습니다. 주행거리가 짧아도 브레이크액과 차량 점검은 각각 확인하세요.");
    }
    if(ca&&!mini&&y===2011&&!ev){
      const bulletin="https://f30.bimmerpost.com/forums/attachment.php?attachmentid=616382#page=15";
      const smallM=/^1 SERIES M(?: COUP[EÉ])?$/.test(s);
      const m3=/^M3\b/.test(s);
      const short=/^(335IS|Z4 SDRIVE35IS?)\b/.test(s);
      const regular=/^(128I|328I|135I|335I|535I|550I|750I|760LI|ACTIVEHYBRID 7|Z4 SDRIVE30I)\b/.test(s);
      if(smallM||m3||short||regular){
        const km=smallM?50000:m3?60000:short?75000:100000;
        const q={plug:[km,0]};
        if(m3||smallM)q.oil=[2000,0,0,0];
        if(smallM){
          // The service counter is authoritative. Do not repeat break-in work every 2,000 km.
          Object.assign(q,{brakeFluid:[0,24],cabin:[0,24],rearDiff:[2000,0,0,0],plug:[50000,0,72000,0]});
          if(/^M6$/.test(r.gear))q.mt=[2000,0,0,0];
        }
        const note=regular?
         "Use the CBS display. BMW Canada pairs spark plugs with every fourth scheduled oil service. The distance is a guide.|請依 CBS 顯示。BMW 加拿大把火花塞更換安排於每第四次定期換油，里數僅供參考。|请依照 CBS 显示。BMW 加拿大将火花塞更换安排在每第四次定期换油，里程仅供参考。|CBS 표시를 따르세요. BMW 캐나다는 정기 오일 교환 네 번마다 점화 플러그를 교환하도록 안내합니다. 거리는 참고용입니다.":
         "Use the CBS display. Spark plugs follow every third scheduled oil service. Where shown, 2,000 km is the running-in service. Later oil and driveline work follows the service counter.|請依 CBS 顯示。每第三次定期換油需更換火花塞。如列有 2,000 公里，這是磨合期保養，往後換油及傳動系統保養請按保養次數。|请依照 CBS 显示。每第三次定期换油需更换火花塞。如列有 2,000 公里，这是磨合期保养，后续换油及传动系统保养请按保养次数。|CBS 표시를 따르세요. 정기 오일 교환 세 번마다 점화 플러그를 교환하세요. 2,000 km가 표시된 경우 길들이기 정비입니다. 이후 오일과 구동계 정비는 점검 횟수에 따르세요.";
        return found(q,bulletin,"monitor",note,{visits:{plug:regular?4:3}});
      }
    }
    if(!mini&&!ev){
      return found({},tech,"monitor","Check the service display at startup. Older BMW indicators use fuel consumption to estimate the next oil service. With Condition Based Service, open the service requirements list and check oil, brake fluid and vehicle checks separately.|啟動車輛時請查看保養提示。較早期的 BMW 會按耗油量估算換機油時間。配備車況保養系統的車款可打開保養需求清單，分別查看機油、煞車油及車輛檢查的剩餘里數和日期。|启动车辆时请查看保养提示。较早期的宝马会按耗油量估算换机油时间。配备车况保养系统的车型可打开保养需求清单，分别查看机油、制动液和车辆检查的剩余里程及日期。|시동 시 정비 화면을 확인하세요. 구형 BMW는 연료 소비량으로 다음 오일 교환 시기를 추정합니다. 상태 기반 정비(CBS)는 정비 목록에서 오일, 브레이크액, 차량 점검을 따로 확인하세요.");
    }
    if(!mini&&ev&&kind==="BEV"&&/^I[3457X]/.test(s)){
      return found({},ca?"https://www.bmw.ca/en/shop/ls/dp/Service_Inclusive_ca":tech,"monitor","Open the service requirements list and check the brake fluid and vehicle inspection dates. These can come due even with very low mileage. Check the electric model’s booklet for filter service.|請打開保養需求清單，查看煞車油及車輛檢查的到期日。即使行車里數很少，也可能已到期。濾芯保養請參閱電動版車主手冊。|请打开保养需求清单，查看制动液和车辆检查的到期日。即使行驶里程很少，也可能已经到期。滤芯保养请参阅电动版车主手册。|정비 목록에서 브레이크액과 차량 점검 날짜를 확인하세요. 주행거리가 짧아도 기한이 될 수 있습니다. 필터 정비는 전기차용 책자를 확인하세요.");
    }
  }


  if((ca||us)&&b==="Mercedes-Benz"){
    const mb=s.replace(/^MERCEDES[- ](?:BENZ|AMG)\s+/,"").replace(/^(?:AMG|MAYBACH)[ -]+/,"");
    if(kind==="BEV"){
      const eq=/^EQ[ES](?:\b|\d)/.test(mb);
      if(us&&((eq&&y>=2022&&y<=2025)||(/^B[ -]?(?:CLASS ELECTRIC|ELECTRIC|250E)/.test(mb)&&y>=2014&&y<=2017))){
        const src=eq?"https://www.mbusa.com/content/dam/mb-nafta/us/owners/prepaid-maintenance/25_Star%20PPM%200513.pdf":"https://www.mbusa.com/content/dam/mb-nafta/us/shop/warranty-maintenance/20_MBFS.STAR.PPM.11.30_FINAL.pdf";
        return general({brakeFluid:[20000,24],cabin:[20000,24]},src,"The Mercedes-Benz US electric service chart lists brake fluid and the cabin filter at every second 10,000-mile or annual service step. Check the car’s display for other work or earlier reminders.|美國平治電動車保養表以每年或每 10,000 英里為一個週期，每兩個週期更換煞車油和冷氣濾芯。其他項目或較早的保養提示請查看儀錶板。|美国奔驰电动车保养表以每年或每 10,000 英里为一个周期，每两个周期更换制动液和空调滤芯。其他项目或更早的保养提醒请查看仪表盘。|미국 Mercedes-Benz 전기차 정비표는 10,000마일 또는 1년마다 진행하는 정비 두 번에 한 번씩 브레이크액과 실내 공기 필터 교환을 지정합니다. 그 밖의 작업과 조기 알림은 차량 화면을 확인하세요.");
      }
      if(ca&&eq&&y>=2022&&y<=2026)return general({visit:[30000,24],brakeFluid:[0,24],cabin:[30000,24]},"https://www.mercedes-benz.ca/content/dam/mb-nafta/ca/owners/prepaid-maintenance/MBCAN_ELECTRIC_PPM_Brochure_EN.pdf","The dust filter is due at each visit. Replace the charcoal filter and brake fluid every two years. Follow earlier reminders on the instrument panel.|每次保養更換隔塵濾芯，每兩年更換活性碳濾芯及煞車油。如儀錶板較早提示，請提前保養。|每次保养更换防尘滤芯，每两年更换活性炭滤芯和制动液。如仪表盘提前提醒，请提早保养。|매번 먼지 필터를 교환하세요. 활성탄 필터와 브레이크액은 2년마다 교환하세요. 계기판 알림이 더 이르면 그에 따르세요.");
    }
    if(!kind&&/^G[ -]?(?:550|55|63)\b/.test(mb)){
      const glog="Follow the alternating A and B service reminders. Check the G-Class booklet for axle and transfer case service, especially after off-road driving.|請按提示交替進行 A 和 B 保養。車橋及分動箱的保養請參照 G-Class 手冊，尤其是越野行駛後。|请按提示交替进行 A 和 B 保养。车桥及分动箱的保养请参阅 G 级手册，尤其是越野驾驶后。|A와 B 정비 알림을 번갈아 따르세요. 특히 오프로드 주행 후에는 G-Class 책자에서 차축과 트랜스퍼 케이스 정비를 확인하세요.";
      if(us&&[2010,2012,2013].includes(y))return found({oil:[10000,12]},({2010:"https://www.mbusa.com/mercedesme/vcm/MB/DigitalAssets/pdfmb/maintenancebooklets/MY10-Maintenance-Booklet.pdf",2012:"https://www.mbusa.com/mercedesme/vcm/MB/DigitalAssets/pdfmb/maintenancebooklets/MY12-Maintenance-Booklet.pdf",2013:"https://www.mbusa.com/mercedesme/vcm/MB/DigitalAssets/pdfmb/maintenancebooklets/MY13_Maintenance_Booklet.pdf"}[y]),"specific",glog);
      const g63=/^G[ -]?63\b/.test(mb);
      if(ca&&y>=2012&&y<=2015&&(g63?y>=2013:/^G[ -]?550\b/.test(mb))){
        const spec={oil:[g63?15000:20000,12],cabin:[g63?30000:40000,24]};
        if(y===2015)Object.assign(spec,{air:[g63?60000:80000,48],plug:[100000,60],brakeFluid:[0,12],frontDiff:[80000,48],rearDiff:[80000,48],transfer:[120000,48]});
        if(y===2013)spec.brakeFluid=[0,24];
        return found(spec,["https://www.mercedes-benz.ca/content/dam/mb-nafta/ca/owners/operators-manual/2012/service-booklets/MY2012SERVICEGSL-LPQ-31-12-SLG-B08-11EdA.pdf","https://www.mercedes-benz.ca/content/dam/mb-nafta/ca/owners/operators-manual/2013/service-booklets/2013_G-Class_Service.pdf","https://www.mercedes-benz.ca/content/dam/mb-nafta/ca/owners/operators-manual/2014/service-booklets/G-ClassP-31-14-G-BEdAEN.pdf","https://www.mercedes-benz.ca/content/dam/mb-nafta/ca/owners/operators-manual/2015/service-booklets/FINAL_ENGLISH_MY2015SERVICEG-P-31-15-G-B08-14EdA-.pdf"][y-2012],"specific",glog);
      }
    }
  }
  if((us||ca)&&b==="Mercedes-Benz"&&y>=2005&&y<=2027&&!ev&&!/SPRINTER|METRIS|VITO|SLR|BLACK SERIES|BLACK-SERIES|ELECTRIC|F-CELL|HYDROGEN/.test(s)){
    const name=s.replace(/^MERCEDES[- ](?:BENZ|AMG)\s+/,"").replace(/^(?:AMG|MAYBACH)[ -]+/,"");
    const family=(name.match(/^(CLK|CLA|CLE|CLS|SLC|SLK|SLS|GL[ABCEKS]?|ML|SL|CL|GT|[ABCESGR])(?=[- \d]|$)/)||[])[1];
    const note="Services A and B alternate. Check the service display for an earlier visit and your booklet for model-specific work, including any running-in service.|A、B 保養交替進行。請留意車上是否提示提早保養，並查閱手冊，核對個別車型的項目，包括磨合期保養。|A、B 保养交替进行。请留意车辆是否提示提前保养，并查阅手册，核对具体车型的项目，包括磨合期保养。|A와 B 정비가 번갈아 진행됩니다. 조기 정비는 차량 화면, 길들이기 정비 등 모델별 작업은 책자를 확인하세요.";
    const fluid="Check the next service on the dashboard and the brake fluid date in your service records. Brake fluid can come due even if you drive very little.|請查看儀錶板上的保養提示及保養紀錄中的煞車油更換日期。即使平日少開車，煞車油也可能已到期。|请查看仪表盘上的保养提示和保养记录中的制动液更换日期。即使平时很少开车，制动液也可能已到期。|계기판의 다음 정비 시기와 정비 기록의 브레이크액 날짜를 확인하세요. 주행거리가 짧아도 브레이크액 교환 시기가 될 수 있습니다.";
    if(us&&y===2005&&family==="SL"&&/^SL[ -]?(500|600|55|65)\b/.test(name))return found({brakeFluid:[0,24]},"https://www.mbusa.com/vcm/MB/DigitalAssets/pdfmb/ownersmanual/2005_sl500_sl600_sl5565amg.pdf","specific",fluid);
    if(ca&&y===2012&&family==="SLS")return found({brakeFluid:[0,24]},"https://www.mercedes-benz.ca/content/dam/mb-nafta/ca/owners/operators-manual/2012/service-booklets/MY2012SERVICESLS-LZP-3101-2012-197-B05-11EdA-GUTS-ENG.pdf","specific",fluid);
    if(ca&&y===2013&&family==="G")return found({brakeFluid:[0,24]},"https://www.mercedes-benz.ca/content/dam/mb-nafta/ca/owners/operators-manual/2013/service-booklets/2013_G-Class_Service.pdf","specific",fluid);
    if(family&&family!=="SLS"){
      if(us&&y>=2009&&family!=="G"){
        return general({oil:[10000,12],cabin:[20000,24],brakeFluid:[20000,24]},y>=2021?"https://www.mbusa.com/content/dam/mb-nafta/us/mbfs/brochures/24_MBFS%20PPM%200306.pdf":"https://www.mbusa.com/content/dam/mb-nafta/us/shop/warranty-maintenance/20_MBFS.STAR.PPM.11.30_FINAL.pdf",note);
      }
      if(ca&&y>=2012){
        const older="https://www.mercedes-benz.ca/content/dam/mb-nafta/ca/owners/maintenance-landing/Prepaid_Maintenance_Select_2019_EN.pdf",recent="https://www.mercedes-benz.ca/content/dam/mb-nafta/ca/owners/prepaid-maintenance/MBCAN-PPM-Brochure-EN.pdf",light="https://www.mercedes-benz.ca/content/dam/mb-nafta/ca/owners/prepaid-maintenance/MBCAN_PPM_LIGHT_Brochure_EN.pdf";
        const diesel=kind==="Diesel"||/BLUETEC|CDI/.test(s);
        const badge=(name.match(/^[A-Z]+[- ]?(\d{2,3})/)||[])[1];
        if(diesel&&family!=="G"&&/[46] cyl/.test(engine))return general({oil:[15000,12],brakeFluid:[0,24],cabin:[30000,24],fuelFilter:[45000,36],air:[60000,48]},older,note);
        if(!diesel&&family==="G"&&y>=2019)return general({oil:[15000,12],brakeFluid:[0,24]},y>=2025?recent:light,note);
        if(!diesel&&family!=="G"&&badge){
          if(badge==="43")return general({brakeFluid:[0,24]},y>=2025?recent:light,fluid);
          const perf=/^(45|55|63|65|600|650)$/.test(badge)||/12 cyl/i.test(engine);
          const std=/^(35|53)$/.test(badge)||badge.length===3&&!/AMG/.test(s);
          if(perf||std)return general({oil:[perf?15000:20000,12],brakeFluid:[0,24]},y>=2025?recent:y>=2018?light:older,note);
        }
      }
      if(y<=2011&&(/^(B|C|CLK|E|CLS|SL|SLK)$/.test(family)||y>=2006&&/^(ML|R)$/.test(family)||y>=2007&&/^(GL|S|CL)$/.test(family)||y>=2010&&family==="GLK")){
        return found({},us&&y===2008&&family==="CLK"?"https://www.mbusa.com/vcm/MB/DigitalAssets/pdfmb/ownersmanual/2008_clk350_clk550_clk63amg.pdf":"https://www.mercedes-benz.ca/content/dam/mb-nafta/ca/owners/technical-information/Reset_Service_Indicator_08_2012.pdf","monitor","Check the maintenance indicator in the instrument cluster while parked. Read the next service message in the service menu or ASSYST PLUS, where fitted. Match it to your car’s maintenance booklet. Leave the indicator unchanged until the work is complete.|停車後查看儀錶板的保養提示，從保養選單或 ASSYST PLUS（如配備）讀取下次保養訊息，再對照隨車保養手冊。完成保養前請勿重設提示。|停车后查看仪表盘的保养提示，从保养菜单或 ASSYST PLUS（如配备）读取下次保养信息，再对照随车保养手册。完成保养前请勿重置提示。|주차한 상태에서 계기판 정비 표시를 확인하세요. 정비 메뉴 또는 ASSYST PLUS가 있으면 다음 정비 알림을 읽고 정비 책자와 대조하세요. 작업이 끝나기 전에는 표시를 초기화하지 마세요.");
      }
    }
  }

  if((us||ca)&&b==="Porsche"&&y>=2017&&y<=2027){
    if(us&&!kind&&y>=2018&&y<=2019&&/^911\s+GT(?:3|2 RS)\b/.test(s))return found({oil:[12000,12]},"https://files.porsche.com/filestore/download/usa/none/porscheservice-911-gt3oilmaintenance/default/62b67e72-263c-11e9-80c4-005056bbdc38/GT3-Oil-Maintenance.pdf","specific","This is the oil and filter limit for the listed GT models. Follow an earlier service indication. Track use can require additional work.|這是指定 GT 型號更換機油和油隔的上限。如車上較早提示，請提早保養。賽道行駛可能需要額外檢查。|这是指定 GT 车型更换机油和机滤的上限。如有更早的保养提醒，请提前保养。赛道驾驶可能需要额外检查。|표시된 GT 모델의 오일과 필터 교환 한도입니다. 더 이른 정비 표시를 따르세요. 트랙 주행 시 추가 작업이 필요할 수 있습니다.");
    if(ca&&!ev&&kind!=="Diesel"&&/^CAYENNE(?: S| TURBO| S E-HYBRID| E-HYBRID)?(?: AWD)?$/.test(s)&&y>=2019&&y<=2023)
      return found({oil:[15000,12]},"https://files.porsche.com/filestore/download/canada/fr/porscheservice-cayenne-oilmaintenance2018-bmarkets/default/1c03de3e-af46-11e8-8f14-0019999cd470/Vidange-d%E2%80%99huile-Cayenne-S-Turbo-S-E-Hybrid-%C3%A0-partir-des-mod%C3%A8les-2018.pdf","specific","Porsche Canada’s oil service sheet gives the maximum time and distance for these Cayenne models. Follow the oil reminder sooner if it appears.|保時捷加拿大的保養表列出這些 Cayenne 車型換機油的最長時間及里數。如提示較早，請提早更換。|保时捷加拿大的保养表列出这些 Cayenne 车型换机油的最长时间和里程。如有更早的提醒，请提前更换。|Porsche Canada의 오일 정비표에 해당 Cayenne 모델의 최대 기간과 거리가 표시되어 있습니다. 오일 알림이 더 이르면 그에 따르세요.");
    const gen991=y<=2019&&/^911 (?:CARRERA|TURBO)(?: S)?(?: CABRIOLET| COUPE)?$/.test(s),gen982=y<=2025&&/^718 (?:BOXSTER|CAYMAN)(?: S)?$/.test(s);
    if(ca&&!kind&&(gen991||gen982)){
      const inspection="https://files.porsche.com/filestore/download/canada/fr/revision911carrera-s-911turbo-s-apartirdesmodeles2017/default/fc147126-20ea-11e6-9225-0019999cd470/R%C3%A9vision-911-Carrera-S-911-Turbo-S-%28%C3%A0-partir-des-mod%C3%A8les-2017%29.pdf",oil="https://files.porsche.com/filestore/download/middle-east/none/porscheservice-oilmaintenance-bmarkets-911-991-718boxster-cayman-982-2017/default/f2a3e2c6-fc35-11e7-bbc5-0019999cd470/Oil-maintenance-%28B-markets-%29-911-%28991%29-718-Boxster-Cayman-%28982%29-as-of-2017-model.pdf";
      return found({oil:[15000,12],visit:[30000,24],brakeFluid:[0,24]},inspection,"specific","The inspection and brake fluid change have a separate schedule from the oil and filter change. Check your service reminder for any earlier work.|車輛檢查和更換煞車油的週期與機油及油隔不同。請留意車內是否有較早的保養提示。|车辆检查和制动液更换的周期与机油和机滤不同。请留意车内是否有更早的保养提醒。|점검과 브레이크액 교환은 오일 및 필터 교환과 주기가 다릅니다. 조기 정비는 차량 알림을 확인하세요.",{sources:[inspection,oil,guide].filter(Boolean)});
    }
    if(y>=2022&&/^(911|PANAMERA|CAYENNE)\b/.test(s)&&!ev||ev&&(y>=2021&&/^TAYCAN\b/.test(s)||y>=2024&&/^MACAN\b/.test(s)||y>=2026&&/^CAYENNE\b/.test(s)))
      return found({},us?"https://ask.porsche.com/us/en-US/smart-service/":"https://ask.porsche.com/ca/en-CA/smart-service/","monitor","If Porsche Connect includes Smart Service and it is active, select Smart Service on the car’s home screen or in My Porsche under Vehicle details. It shows selected components. Check your booklet for the full schedule, especially if the feature is inactive.|如 Porsche Connect 已啟用 Smart Service，可在車內主畫面或 My Porsche 的車輛詳情選取 Smart Service，查看部分零件的保養提示。完整週期請查閱隨車手冊，尤其在功能未啟用時。|如果 Porsche Connect 已启用 Smart Service，可在车内主屏幕或 My Porsche 的车辆详情中选择 Smart Service，查看部分零件的保养提醒。完整周期请查阅随车手册，尤其在功能未启用时。|Porsche Connect의 Smart Service가 활성화되어 있으면 차량 홈 화면이나 My Porsche의 차량 세부 정보에서 선택하세요. 일부 부품을 보여 줍니다. 특히 기능이 비활성화되어 있다면 전체 일정을 책자에서 확인하세요.");
  }


  if((ca||us)&&b==="Volvo"&&y>=2005&&y<2018&&!ev&&kind!=="Diesel"){
   const family=(s.match(/^(XC\d\d|S\d\d|V\d\d|C\d\d)/)||[])[1];
   const book="Check the service reminder and your vehicle’s booklet. Driving time can bring service forward even when the odometer changes very little.|請核對車內提示和保養手冊。即使里數增加不多，引擎運行時間長也可能要提早保養。|请核对车内提醒和保养手册。即使里程增加不多，发动机运行时间长也可能需要提前保养。|정비 알림과 차량 책자를 확인하세요. 주행거리 변화가 작아도 운행 시간이 길면 정비 시기가 빨라질 수 있습니다.";
   if(us&&[2012,2013].includes(y)){
    const src=({C30:"https://www.volvocars.com/us/media/press-releases/0975833FB595B90F/",C70:"https://www.volvocars.com/us/media/press-releases/4448D256548FF3A9/",XC60:"https://www.volvocars.com/us/media/press-releases/B7BC3563C50363A7/",XC90:"https://www.volvocars.com/us/media/press-releases/00C399D8C86BE607/"})[family];
    if(src||y===2013){
     const time=src&&family!=="XC90"&&y===2013?12:0;
     return general({visit:[y===2012?7500:10000,time]},src||"https://www.volvocars.com/us/media/press-releases/00C399D8C86BE607/","Volvo USA changed the service distance with the switch to full synthetic oil for the 2013 model year. Check your service booklet for time limits and individual items.|Volvo 美國由 2013 年款起改用全合成機油，保養里數也隨之調整。請核對手冊中的時間上限及各項目週期。|沃尔沃美国自 2013 年款起改用全合成机油，保养里程也随之调整。请核对手册中的时间上限和各项目周期。|미국 Volvo는 2013년형부터 완전 합성유로 바꾸면서 정비 거리도 변경했습니다. 기간 한도와 개별 항목은 정비 책자를 확인하세요.");
    }
   }
   if(us&&(y===2014||y===2015))return found({},y===2014?"https://www.volvocars.com/us/media/press-releases/E5C219DE8FCB78DE/":"https://www.volvocars.com/us/media/press-releases/0D44F4B00A86F5A1/","monitor","Volvo USA lists the first three visits at 10,000, 20,000 and 30,000 miles. Check your service booklet for time limits, later visits and the work at each one.|Volvo 美國列出的首三次保養為 10,000、20,000 及 30,000 英里。請查閱手冊，核對時間上限、其後的保養週期及每次項目。|沃尔沃美国列出的前三次保养为 10,000、20,000 和 30,000 英里。请查阅手册，核对时间上限、后续保养周期和每次项目。|미국 Volvo는 처음 세 번의 정비를 10,000·20,000·30,000마일로 안내합니다. 기간 한도와 이후 정비 및 방문별 작업은 책자를 확인하세요.");
   if(us&&y>=2016){
    const q={oil:[10000,0],air:[40000,0],fuelLines:[40000,0]};
    if(/4 cyl/.test(engine))q.plug=[60000,0];
    return general(q,"https://www.volvocars.com/files/cs/v3/assets/blt84e01a6904dbd2e8/blt11e9bebbd0d8ad49/66e02fafd6b0fb793be6d61f/volvo-prepaid-maintenance-digital-brochure.pdf?branch=prod_alias","Volvo’s U.S. chart covers the first 100,000 miles. Check the service reminder and your booklet for time limits and any earlier work for your engine.|Volvo 美國的保養表列出首 100,000 英里的項目。請按車內提示及手冊，核對時間上限及所用引擎是否須提早保養。|沃尔沃美国的保养表列出前 100,000 英里的项目。请按车内提醒和手册核对时间上限以及所用发动机是否需要提前保养。|미국 Volvo 정비표는 첫 100,000마일까지 다룹니다. 기간 한도와 엔진별 조기 작업은 정비 알림과 책자를 확인하세요.");
   }
   if(y===2009&&family==="S80")return found({},"https://www.volvocars.com/images/cs/v3/assets/bltccbab8edae0354cd/blt8e3c1c175362a784/68596631c4877563e5612dfb/S80_OM_US_MY09-web.pdf?branch=prod_alias","monitor",book);
   if(ca&&y>=2014){
    const src=({S60:y===2014?"https://www.volvocars.com/en-ca/support/car/s60/13w46/article/75435787c4f53741c0a801e801f1dd6f/":/CROSS COUNTRY/.test(s)?"https://www.volvocars.com/en-ca/support/car/s60-cross-country/15w17/article/e127ae4dbfecd06fc0a801e800edb88e/":"https://www.volvocars.com/en-ca/support/car/s60/2015/article/e127ae4dbfecd06fc0a801e800edb88e/",V60:/CROSS COUNTRY/.test(s)?"https://www.volvocars.com/en-ca/support/car/v60-cross-country/14w46/article/e127ae4dbfecd06fc0a801e800edb88e/":y===2015?"https://www.volvocars.com/en-ca/support/car/v60/2015/article/e127ae4dbfecd06fc0a801e800edb88e/":"https://www.volvocars.com/en-ca/support/car/v60/2016/article/e127ae4dbfecd06fc0a801e800edb88e/",S80:y===2015?"https://www.volvocars.com/en-ca/support/car/s80/2015/article/e127ae4dbfecd06fc0a801e800edb88e/":"https://www.volvocars.com/en-ca/support/car/s80/15w46/article/9444ed03aa3a7737c0a801e80007847b/161672e5aa3c940cc0a801e800eb79cd/e127ae4dbfecd06fc0a801e800edb88e/",XC60:"https://www.volvocars.com/en-ca/support/car/xc60/2016/article/e127ae4dbfecd06fc0a801e800edb88e/",XC70:"https://www.volvocars.com/en-ca/support/car/xc70/15w17/article/e127ae4dbfecd06fc0a801e800edb88e/"})[family];
    if(src&&(y>=2015||family==="S60"))return found({},src,"monitor",book);
   }
  }

  if((us||ca||c==="MX")&&b==="Land Rover"&&!ev&&!(c==="MX"&&/MHEV$/.test(s))&&y>=2012&&y<=2027&&/^(RANGE ROVER|DEFENDER|DISCOVERY|LR[24])/.test(s)){
    const current=y>=2023&&!/VELAR.*SV|SVR|V8|PHEV|DIESEL/.test(s)&&!kind&&/[46] cyl/.test(engine);
    const url=us?"https://www.landroverusa.com/ownership/contact-us/faq.html":ca?"https://www.landrover.ca/en/ownership/contact-us/faq.html":"https://www.landrover.com.mx/ownership/contact-us/faq.html";
    if(current)return found({visit:[21000,24]},url,"brand","This is Land Rover’s general estimate for your market. The vehicle and InControl app can show an earlier date based on use. Follow your engine’s booklet and service indicator first. Some engines need shorter intervals.|這是 Land Rover 在當地提供的一般估算。按使用情況，車內及 InControl 應用程式可能會提早提示。請優先遵從所用引擎的保養手冊及車內提示，部分引擎的週期較短。|这是路虎在当地提供的一般估算。根据使用情况，车内和 InControl 应用可能会提前提醒。请优先遵循所用发动机的保养手册和车内提醒，部分发动机的周期较短。|해당 시장의 Land Rover 일반 예상치입니다. 운행 방식에 따라 차량과 InControl 앱이 더 이른 날짜를 표시할 수 있습니다. 엔진별 정비 책자와 차량 표시를 우선하세요. 일부 엔진은 주기가 더 짧습니다.");
    const flexible=us?"https://www.landroverusa.com/ownership/servicing/index.html":ca?"https://www.landrover.ca/en/ownership/servicing/index.html":"https://www.landrover.com.mx/ownership/servicing/index.html";
    return found({},flexible,"monitor","Check the service indicator when you start your vehicle. Where fitted, Flexible Service adjusts the reminder to your driving conditions. Use the schedule in your service booklet for the individual tasks and any shorter severe-use intervals.|啟動車輛時查看保養提示。配備彈性保養系統的車款會按行車情況調整提示。請查閱保養手冊，核對各項保養及嚴苛行車環境下較短的週期。|启动车辆时查看保养提醒。配备灵活保养系统的车型会根据驾驶情况调整提醒。请查阅保养手册，核对各项保养和严苛工况下较短的周期。|시동 시 정비 표시를 확인하세요. Flexible Service가 있으면 운행 조건에 따라 알림이 조정됩니다. 항목별 작업과 가혹 조건 단축 주기는 정비 책자를 따르세요.");
  }
  if((us||ca)&&b==="Jaguar"&&!ev){
    const group=s.replace(/[- ]/g,"");
    if(us&&y===2017&&/^(XE|XF|XJ|FTYPE|FPACE)/.test(group)){
      const small=/^2(?:\.0)? L\b/.test(engine),big=/^[35](?:\.0)? L\b/.test(engine);
      if(small||big&&!kind)return found({visit:[small?10000:16000,12]},"https://topix.jaguar.jlrext.com/topix/service/procedure/656867/PDF/dc96d409-9bf1-438e-bfff-3b0b71490180/en_GB?page=1&uid=dc96d409-9bf1-438e-bfff-3b0b71490180","specific","Jaguar limits the time between services to six months for frequent short trips or severe conditions. Check the engine chart for individual tasks.|經常短途行車或在嚴苛環境下使用時，Jaguar 要求保養相隔不超過六個月。請按引擎型號查閱保養項目。|经常短途行驶或在严苛环境下使用时，捷豹要求保养间隔不超过六个月。请按发动机型号查阅保养项目。|단거리 운행이 잦거나 가혹 조건이면 Jaguar의 최대 정비 간격은 6개월입니다. 개별 작업은 엔진별 정비표를 확인하세요.");
    }
    if(y>=2011&&y<=2015&&/^(XJ|XF|XK)/.test(group)){
      return found({},y<2013?"https://topix.jaguar.jlrext.com/topix/service/procedure/495471/PDF/ca4cd1db-3c4d-4e5a-9feb-e71cec870f66/en_GB?page=1&uid=ca4cd1db-3c4d-4e5a-9feb-e71cec870f66":"https://topix.jaguar.jlrext.com/topix/service/procedure/216796/PDF/d46b34e6-7586-43ed-920e-e8619438c5db/en_GB?page=1&uid=d46b34e6-7586-43ed-920e-e8619438c5db","monitor","On cars with the service indicator, look for SERVICE REQUIRED at startup. Heavy use may require earlier work than the display shows. Use your local Passport to Service for the timing. The regional charts in this international guide do not apply to your market.|如車款配備保養提示，啟動時留意 SERVICE REQUIRED。嚴苛使用可能需要提早保養。國際指引的地區週期表未涵蓋北美，請以當地 Passport to Service 手冊為準。|如车辆配有保养提醒，启动时留意 SERVICE REQUIRED。严苛使用可能需要提前保养。国际指南的地区周期表未涵盖北美，请以当地 Passport to Service 手册为准。|정비 표시가 있는 차량은 시동 시 SERVICE REQUIRED를 확인하세요. 가혹 조건에서는 표시보다 일찍 정비해야 할 수 있습니다. 현지 Passport to Service를 따르세요. 이 국제 안내서의 지역별 표는 해당 시장에 적용되지 않습니다.");
    }
  }

  if((us||ca||c==="MX")&&b==="Aston Martin"){
   if(y===2019&&/^DB11/.test(s))return found({visit:[us?10000:16000,12],cool:[0,60]},"https://www.astonmartin.com/guides/KY53-19A321-HA.pdf","specific","Check the service tables in the owner’s guide for additional work by gearbox and equipment.|請查閱車主手冊的保養表，按波箱及配備核對其他保養項目。|请查阅车主手册的保养表，按变速箱和配置核对其他保养项目。|변속기와 장비별 추가 작업은 사용 설명서의 정비표를 확인하세요.");
   if(y===2021&&/VANTAGE/.test(s)&&/8 cyl/.test(engine))return found({oil:[us?10000:16000,12],brakeFluid:[0,24],cool:[0,72],air:[us?30000:48000,0]},"https://www.astonmartin.com/guides/MY63-19A321-AA.pdf","specific","Check the service tables in the owner’s guide for additional work by gearbox and equipment.|請查閱車主手冊的保養表，按波箱及配備核對其他保養項目。|请查阅车主手册的保养表，按变速箱和配置核对其他保养项目。|변속기와 장비별 추가 작업은 사용 설명서의 정비표를 확인하세요.");
   if(y===2024&&/^DB12/.test(s))return found({oil:[us?9300:16000,0],air:[us?30000:48000,0],brakeFluid:[0,24],plug:[us?40000:64000,0],rearDiff:[us?40000:64000,0],cool:[0,72]},"https://www.astonmartin.com/guides/RY53-19A321-HB-EnUS-B6.pdf","specific","The oil limit follows the country table in the DB12 handbook. Check the service display and booklet for any earlier time limit.|機油里數按 DB12 手冊的國家列表顯示。如有較早的時間上限，請依照保養提示和手冊安排。|机油里程按 DB12 手册的国家列表显示。如有更早的时间上限，请遵循保养提醒和手册。|오일 한도는 DB12 설명서의 국가별 표를 따릅니다. 더 이른 기간 한도는 정비 화면과 책자를 확인하세요.");
  }
  // Printed service packages end at five years. Do not extrapolate their milestones.
  if((us||ca||c==="MX")&&b==="Lamborghini"&&!ev){
    const hybrid="https://www.lamborghini.com/original/DAM/lamborghini/0_facelift_2025/after_sales/original_maintenance/brochure/2026/11_02/2026_Brochure_Manutenzione_WCAG_ENG.pdf";
    const chart="https://www.lamborghini.com/original/DAM/lamborghini/face_react/after_sales/brochure/After_Sales_ING.pdf";
    const note="Lamborghini’s international plan shows selected work in the first five years. Check the local booklet for earlier work, brake fluid and later visits. Converted mileages are approximate.|林寶堅尼國際計劃列出首五年的部分保養項目。較早的項目、煞車油和其後保養請核對當地手冊。換算英里數為約數。|兰博基尼国际计划列出前五年的部分保养项目。较早的项目、制动液和后续保养请核对当地手册。换算英里数为约数。|람보르기니 국제 정비 상품의 첫 5년 일부 항목입니다. 조기 정비, 브레이크액과 이후 일정은 현지 정비 수첩을 확인하세요. 환산한 마일은 근삿값입니다.";
    const urus=/^URUS(?: S| PERFORMANTE)?$/.test(s)&&y>=2019&&y<=2024&&parseFloat(engine)===4;
    const huracan=/^HURAC[AÁ]N\b/.test(s)&&y>=2015&&y<=2024&&parseFloat(engine)===5.2&&!/STO|STERRATO|TECNICA|PERFORMANTE/.test(s);
    if(!kind&&(urus||huracan)){
      const groups={oil:[1,2,3,4,5],brakes:[1,2,3,4,5],tires:[1,2,3,4,5],air:urus?[4]:[2,4],cabin:urus?[2,4]:[2,4,5],plug:urus?[3]:[2,4]};
      if(urus)Object.assign(groups,{brakeFluid:[2,4],batteryCheck:[2,4],lights:[2,4],exhaust:[2,4]});
      else Object.assign(groups,{steering:[1,2,3,4,5],suspension:[1,2,3,4,5],cool:[2,4],at:[3],beltCheck:[2,4],batteryCheck:[1,3,5]});
      const rules={},marks={};
      for(const [item,times] of Object.entries(groups)){
        marks[item]=times.map(n=>[us?Math.round(n*15000/1.609344):n*15000,n*12]);
        rules[item]=marks[item][0];
      }
      const source=chart+"#page="+(urus?48:49);
      return found(rules,source,"brand",note,{marks,sources:[source,hybrid+"#page=6",guide].filter(Boolean)});
    }
    // The detailed replacement chart explicitly stops at MY26.
    if(y===2027&&/^(REVUELTO|TEMERARIO|URUS SE)\b/.test(s)){
    return general({visit:[us?9321:15000,12]},"https://www.lamborghini.com/original/DAM/lamborghini/0_facelift_2025/after_sales/defeat_time/brochure/2026/11_04/2026_Brochure_After_Sales_WCAG_ENG.pdf","Lamborghini’s worldwide hybrid service plan shows 15,000 km per year for the first five years. Follow an earlier reminder or booklet limit for your car.|林寶堅尼全球混能車保養計劃首五年列出每年 15,000 公里。如車內提示或手冊列明較早的期限，請提早保養。|兰博基尼全球混动车保养计划前五年列出每年 15,000 公里。如车内提醒或手册列明更早的期限，请提前保养。|Lamborghini의 전 세계 하이브리드 정비 계획은 처음 5년간 연 15,000km입니다. 차량 알림이나 책자의 기준이 더 이르면 그에 따르세요.");
    }
    if(y>=2024&&y<=2026&&/^(REVUELTO|TEMERARIO|URUS SE)\b/.test(s)){
      const se=s.startsWith("URUS SE"),tem=s.startsWith("TEMERARIO");
      const d=us?[0,9000,18500,28000,37000]:[0,15000,30000,45000,60000];
      const q={visit:[us?9321:15000,12],oil:[d[1],se?12:24],brakeFluid:[d[tem?1:2],24],air:[d[se?4:tem?3:2],se||tem?48:36,0,0]};
      if(se)Object.assign(q,{cabin:[d[2],24],plug:[d[3],36,0,0]});
      else Object.assign(q,{cabin:[d[2],36,0,0],at:tem&&y===2026?[0,12,0,0]:[d[2],60,0,0]});
      return general(q,hybrid+"#page=5",
       "Lamborghini lists annual visits in the first five years. The engine oil and brake fluid have separate limits. Confirm gearbox fluid and filter timing by model year, especially for the 2026 Temerario.|林寶堅尼首五年每年保養一次。機油和煞車油各有期限。變速箱油和濾芯請按年份核對，尤其是 2026 年款 Temerario。|兰博基尼前五年每年保养一次。机油和制动液各有期限。变速箱油和滤芯请按年份核对，尤其是 2026 年款 Temerario。|람보르기니는 첫 5년간 매년 정비를 안내합니다. 엔진 오일과 브레이크액은 별도 교환 기준이 있습니다. 특히 2026년형 Temerario는 연식별 변속기 오일과 필터 교환 시기를 확인하세요.");
    }
  }



  if(c==="MX"&&b==="Seat"&&y===2025&&!kind)
   return found({visit:[10000,12],oil:[10000,12],cabin:[20000,24],air:[30000,24],brakeFluid:[0,36,0,24]},"https://www.seat.mx/content/dam/countries/mx/seat-website/descargas/Mantenimiento/Programa_Mantenimiento_SEAT_modelo_2025-service-guide-brochure-all-NA-08-2025.pdf#page=8","specific","The 2025 Mexican service book includes additional work by engine and transmission. The first expanded inspection is at 30,000 km or two years, then every 20,000 km or two years.|2025 年墨西哥保養手冊另按引擎和波箱列明保養項目。首次詳細檢查為 30,000 公里或兩年，其後每 20,000 公里或兩年。|2025 年墨西哥保养手册另按发动机和变速箱列明保养项目。首次详细检查为 30,000 公里或两年，其后每 20,000 公里或两年。|2025년 멕시코 정비 책자에는 엔진과 변속기별 추가 작업이 있습니다. 첫 확대 점검은 30,000km 또는 2년이며 이후에는 20,000km 또는 2년마다 진행합니다.");
  if((ca||us)&&b==="Maserati"&&y>=2018&&y<=2026&&!ev&&/^(GHIBLI|LEVANTE|GRECALE|QUATTROPORTE)\b/.test(s))
   return found({},us?"https://www.maserati.com/us/en/ownership/service-assistance/maintenance/maserati-pre-paid-maintenance-programs":"https://www.maserati.com/ca/en/ownership/service-assistance/maintenance/maserati-pre-paid-maintenance","monitor","Look for the next service reminder on your instrument panel. Check the Scheduled Service Plan in your owner’s manual for the work due by time or distance, whichever comes first.|留意儀錶板的下次保養提示。請按車主手冊中的定期保養表，以時間或里數先到者為準。|留意仪表盘的下次保养提醒。请按车主手册中的定期保养表，以时间或里程先到者为准。|계기판의 다음 정비 알림과 사용 설명서의 정기 정비표를 확인하세요. 기간과 주행거리 중 먼저 도달하는 기준을 따르세요.");


  // Original Porsche Cars North America checklists, archived PDF copies.
  if((ca||us)&&b==="Porsche"&&y>=2005&&y<=2016&&!ev&&kind!=="Diesel"&&!/DIESEL|GT2|GT4|SPEEDSTER|SPYDER|GTS EXCLUSIVE/.test(s)){
    const car=s.replace(/\s+(AWD|RWD)$/,""),turbo=/TURBO/.test(car);
    const pdf={"2":"a46fd4420a0e09a7404529c250dcf63c.pdf","34":"a4fe21ba0a0e09a7404529c236bb8451.pdf","37":"a4fd617e0a0e09a7404529c2f6b47d52.pdf","40":"a47138ac0a0e09a7404529c29bb3e917.pdf","42":"a4fc3cfb0a0e09a7404529c2f598b3e9.pdf","44":"a492b2460a0e09a7404529c257ec758d.pdf","47":"a4d553c00a0e09a7404529c2fbd5e4f1.pdf","48":"a4d644e80a0e09a7404529c2f63ce112.pdf","50":"a545cdc60a0e09a7404529c2f4a423e0.pdf","51":"a54d915d0a0e09a7404529c23d0dfe7c.pdf","53":"a54c248e0a0e09a7404529c2e503b81a.pdf","54":"a544b61b0a0e09a7404529c26eb68b06.pdf","56":"a53cba4d0a0e09a7404529c2fd74a6c1.pdf","57":"a53de24a0a0e09a7404529c20b984644.pdf","58":"a4de116a0a0e09a7404529c2d51584d4.pdf","59":"a4f96c8e0a0e09a7404529c2e23c75d5.pdf","63":"a4dc2d5d0a0e09a7404529c219cc15f8.pdf"};
    const sheet=(id,plugs,oil=true)=>{
      const rules={brakeFluid:[0,24]};
      if(oil)rules.oil=[us?10000:15000,12];
      if(plugs)rules.plug=[(us?plugs[0]:plugs[1])*1000,48];
      return found(rules,"https://pictures.dealer.com/porscheofarlington/"+pdf[id],"specific","These milestones come from an archived Porsche Cars North America checklist. Check your car’s maintenance booklet for the exact variant and any additional work. Track use may require earlier service.|這些保養週期來自北美保時捷的歷年保養表。請查閱隨車保養手冊，核對車型和其他項目。賽道駕駛可能需要提早保養。|这些保养周期来自北美保时捷的历年保养表。请查阅随车保养手册，核对车型和其他项目。赛道驾驶可能需要提早保养。|Porsche Cars North America의 보관된 점검표를 기준으로 합니다. 정확한 사양과 추가 작업은 차량 정비 책자를 확인하세요. 트랙 주행 시 조기 정비가 필요할 수 있습니다.");
    };
    const regular=[40,60],short=[30,45],gt=[24,40],mk08=[36,60];
    if(!kind){
      const box=/^(BOXSTER|CAYMAN)(?: S)?(?: (?:COUPE|CONVERTIBLE))?$/.test(car);
      const carrera=/^911 CARRERA(?: ?4S?| S)?(?: (?:CABRIOLET|COUPE))?$/.test(car),boost=/^911 TURBO(?: S)?(?: (?:CABRIOLET|COUPE))?$/.test(car);
      if(y<=2007&&(box||carrera&&!(y===2005&&/4/.test(car))||y===2007&&boost))return sheet(2,boost?regular:[60,90],false);
      if(y===2008&&(box||carrera||boost))return sheet(40,boost?gt:mk08,false);
      if(/^911 GT3$/.test(car)&&[2007,2008,2010].includes(y))return sheet(y===2010?57:56,gt,false);
      if(y===2009&&carrera)return sheet(42,regular);
      if(y>=2010&&y<=2012&&box||y>=2010&&y<=2011&&carrera)return sheet(37,regular);
      if(y>=2012&&y<=2013&&carrera)return sheet(34,regular);
      if(y>=2013&&box)return sheet(44,regular);
      if(y>=2014&&(carrera||boost))return sheet(59,boost?short:regular);
      if(y===2008&&/^CAYENNE(?: V6)?$/.test(car)&&/6 cyl/i.test(engine))return sheet(54,mk08,false);
    }
    if(/^CAYENNE(?: V6| S| GTS| TURBO(?: S)?| S HYBRID)?$/.test(car)&&y>=2009&&y<=2011&&(y<2011?!kind&&!/HYBRID/.test(car):!/GTS|TURBO S/.test(car)))return sheet(y===2009?53:y===2010?50:51,turbo?short:regular);
    if(/^PANAMERA(?: 4?S?| TURBO(?: S)?| GTS| S (?:E-)?HYBRID)?$/.test(car)&&y>=2010&&y<=2014){
      if(!(y===2010&&!/^PANAMERA (?:S|4S|TURBO)$/.test(car)||y<2012&&/HYBRID|GTS/.test(car)||y===2014&&/GTS/.test(car))){
      const plug=turbo||y===2014&&/ 4?S$/.test(car)?short:regular;
      return sheet(y===2010?47:y===2011?48:y===2014?58:63,plug);
      }
    }
  }


  // North American Audi service charts. Use chart years explicitly and keep
  // Canadian km and US mile columns independent, including the first visit.
  if((ca||us)&&b==="Audi"){
    const cc=parseFloat(engine);
    const archive="https://manuals.plus/m/fbcf8008f46088e54994f8086b7ab5635a477898fb25a29104b1624b106c651d.pdf#page=";
    const normal="Selected normal-use intervals. Check the full chart for equipment-specific work and follow earlier service reminders.|以下列出一般使用時的部分保養週期。請查閱完整保養表核對配備相關項目，並遵從較早的保養提示。|以下列出一般使用时的部分保养周期。请查阅完整保养表核对配置相关项目，并遵循较早的保养提示。|일반 운행 기준 일부 항목입니다. 장비별 작업은 전체 표를 확인하고 더 이른 정비 알림을 따르세요.";
    if(!ev&&!kind&&y>=2005&&y<=2008&&/^(?:A[34568]|A8L|S[4568]|RS ?4|Q7|R8|TT|ALLROAD)\b/.test(s)){
      // The Canadian table lists 8k, 25k, 40k, then 15k steps. It cannot
      // be represented as a single first + recurring distance from 8k.
      const spec={brakeFluid:[0,24],cabin:us?[15000,0,20000,0]:[25000,0,30000,0]};
      if(us)spec.oil=[5000,12,10000,12];
      const fast=us?[35000,36,40000,36]:[55000,36,60000,36],slow=us?[55000,72,60000,72]:[85000,72,90000,72];
      if(y===2005){
        if(/^S4\b/.test(s)||cc===4.2&&/^(?:ALLROAD|A8)/.test(s))spec.plug=slow;
        else if(/^(?:TT|ALLROAD|A8)/.test(s))spec.plug=fast;
      }else{
        const vr6=cc===3.2&&/^(?:A3|TT)\b/.test(s);
        spec.plug=vr6||cc===6||y===2006&&(cc===1.8||cc===3)?fast:slow;
      }
      const doc=y===2008?"https://pictures.dealer.com/aoa/ScheduledMaintFlipChart_2008.pdf":archive+({2005:113,2006:100,2007:87}[y]+(ca?6:0));
      const note="Change engine oil and filter at 8,000 km, then 25,000 km, then every 15,000 km. Allow no more than one year between services and follow earlier reminders.|於 8,000 公里及 25,000 公里更換機油和機油濾芯，之後每 15,000 公里更換一次。每次保養相隔最多一年，車上如有較早提示則提前保養。|在 8,000 公里及 25,000 公里更换机油和机油滤芯，之后每 15,000 公里更换一次。保养间隔最长一年，车上如有较早提示则提前保养。|엔진 오일과 필터는 8,000km, 25,000km에서 교환하고 이후 15,000km마다 교환하세요. 정비 간격이 1년을 넘지 않게 하고 더 이른 알림을 따르세요.";
      return found(spec,doc,"specific",ca?note:normal);
    }
    if(ca&&!ev&&(!kind||kind==="Diesel")&&y>=2009&&y<=2012&&/^(?:A[345678]|A8L|S[4568]|Q[57]|R8|TTS?)\b/.test(s)){
      const doc={2009:archive+68,2010:archive+63,2011:"https://d3m4j2d63n1b0r.cloudfront.net/wp-content/uploads/2019/12/03042514/Model-Year-2011-English.pdf",2012:"https://d3m4j2d63n1b0r.cloudfront.net/wp-content/uploads/2019/12/03042556/Model-Year-2012-English.pdf"}[y];
      const spec={oil:[8000,12,15000,12],brakeFluid:[0,24],cabin:[25000,24,30000,24]};
      if(!kind){
        const quick=[55000,36,60000,36],standard=[85000,72,90000,72];
        if(y===2009){
          // The short A4 interval is specific to CAEB, absent from the listing.
          if(!(cc===2&&/^A4\b/.test(s)))spec.plug=cc===6||/^TTS\b/.test(s)||cc===3.2&&/^(?:A3|TT)\b/.test(s)?quick:standard;
        }else if(y<=2011)spec.plug=cc===2&&/^A[45]\b/.test(s)||y===2010&&/^TTS\b/.test(s)?quick:standard;
        else if(/^TT RS\b/.test(s))spec.plug=[55000,72,45000,72];
        else spec.plug=/^TTS?\b/.test(s)||cc===2&&/^(?:A[456]|Q5)\b/.test(s)||cc===6.3&&/^A8/.test(s)?[55000,72,60000,72]:standard;
      }
      return found(spec,doc,"specific","The first oil service is at 8,000 km or one year. Audi lists a 15,000 km or one-year interval thereafter. The chart marks the first major visit at 25,000 km.|首次機油保養為 8,000 公里或一年。之後每 15,000 公里或一年，保養表標示首次大保養為 25,000 公里。|首次机油保养为 8,000 公里或一年。之后每 15,000 公里或一年，保养表标示首次大保养为 25,000 公里。|첫 오일 교환은 8,000km 또는 1년입니다. Audi는 이후 15,000km 또는 1년 주기를 제시하고 첫 주요 정비는 표에 25,000km로 표시합니다.");
    }
    if(us&&!ev&&(y===2015||y===2016)&&/^(?:A[345678]|A8L|S[345678]|RS ?[57]|Q[357]|SQ5|R8|TTS?|ALLROAD)\b/.test(s)&&(!kind||kind==="Diesel"||kind==="HEV"&&/^Q5\b/.test(s)||kind==="PHEV"&&y===2016&&/^A3 E-TRON\b/.test(s))){
      const spec={oil:[5000,12,10000,12],brakeFluid:[0,24],cabin:[15000,24,20000,24]};
      if(kind==="Diesel")spec.fuelFilter=[15000,0,20000,0];
      else if(cc===1.4&&kind==="PHEV"||cc===6.3||cc===4&&!(y===2016&&/^(?:RS ?7|S8)/.test(s)))spec.plug=[35000,72,40000,72];
      else if(cc===1.8&&/^A3\b/.test(s)||cc===2&&/^Q3\b/.test(s)||cc===3||cc===5.2||cc===4.2&&y===2015)spec.plug=[55000,72,60000,72];
      // 2.0 L flex fuel and other 2.0 L models have different repeat intervals.
      return found(spec,y===2015?"https://di-uploads-development.s3.us-east-1.amazonaws.com/fletcherjonesaudiservice/uploads/2020/01/MY-2015-Audi-USA-Scheduled-Maintenance_NEW-FORMAT-APRIL-2018.pdf":archive+13,"specific",normal);
    }
    if(us&&y===2024&&kind==="BEV"&&/^(?:Q4|Q8|SQ8|RS E-TRON GT|E-TRON GT)\b/.test(s)){
      return found({visit:[10000,12]},"https://lemon-manuals.org.ua/Audi/2024/Q4%20e-tron%20Premium%20Plus%2C%20AWD/Repair%20and%20Diagnosis/General%20Information/OEM%20General%20Information/2024%20AUDI%20Service/Ms%20Maintenance%20Supplements/Maintenance%20Schedules/Maintenance%20Schedule%20%28Battery%20Electric%20Vehicles%29/Notes/","specific","The electric-vehicle schedule alternates minor and standard visits. Check the manual for work specific to your model.|電動車保養表交替安排小保養和標準保養。請查閱手冊確認車型專屬項目。|电动车保养表交替安排小保养和标准保养。请查阅手册确认车型专属项目。|전기차는 기본 정비와 표준 정비가 번갈아 진행됩니다. 모델별 작업은 설명서를 확인하세요.");
    }
  }
  if((ca||us)&&b==="Volkswagen"){
    const miles=(mi,km)=>us?mi:km;
    const note="Selected maintenance items. Use the chart for other engine and transmission work. Follow earlier service reminders.|只列部分保養項目。其他引擎和變速箱保養請參閱保養表，並遵從較早的保養提示。|只列部分保养项目。其他发动机和变速箱保养请参阅保养表，并遵循较早的保养提示。|주요 정비 항목입니다. 기타 엔진과 변속기 작업은 표를 확인하고 더 이른 정비 알림을 따르세요.";
    if(y===2005&&(!kind||kind==="Diesel")&&/^(GTI|GOLF|JETTA|NEW BEETLE|PASSAT|PHAETON|TOUAREG)\b/.test(s)){
      const cc=parseFloat(engine),v10=cc===5&&/^TOUAREG\b/.test(s)&&kind==="Diesel";
      if([1.8,1.9,2,2.5,2.8,3.2,4,4.2,6].includes(cc)||v10){
        const spec={brakeFluid:[0,24],cabin:[miles(20000,32000),24],brakes:[miles(10000,16000),0]};
        if(!v10){
          spec.air=[miles(40000,64000),72];
          spec.rotate=[miles(10000,16000),0];
          if(cc===1.8||cc===2.8&&/^PASSAT\b/.test(s))spec.oil=[miles(5000,8000),0];
          if(!kind&&[1.8,2.5,2.8,3.2,4].includes(cc))spec.plug=[miles(40000,64000),48];
          if(cc===6&&/^PHAETON\b/.test(s))spec.at=[miles(40000,64000),0];
        }
        if(kind==="Diesel")spec.fuelFilter=[miles(20000,32000),0];
        return found(spec,v10?"https://billswebspace.com/touaregms2005.pdf":"https://www.beachhouseimports.com/wp-content/uploads/sites/12/2019/10/VW-2005.pdf","specific",note);
      }
    }
    if(y===2009&&!kind&&/^ROUTAN\b/.test(s)){
      const oil=[miles(6000,10000),12];
      return found({oil,rotate:oil},"https://ownersliterature.vw.com/owners-literature-service/v1/document/ea009979-8dd7-47d4-819d-667563faa101#page=17","specific",note);
    }
    if(ca&&y===2027&&!ev&&!kind){
      const id=s.replace(/ 4MOTION(?: \(TURBO\))?$/,"").toLowerCase().replaceAll(" ","-");
      if(["atlas","atlas-cross-sport","golf-gti","golf-r","jetta","jetta-gli","taos","tiguan"].includes(id)){
        return found({visit:[15000,0]},"https://www.vw.ca/en/models/new-vehicles/2027-"+id+".html","specific","The Canadian model page lists the distance between visits. Follow any earlier time limit in the service booklet or vehicle display.|加拿大車型頁面列出保養里程。若手冊或車上提示較早到期，請提前保養。|加拿大车型页面列出保养里程。若手册或车上提示较早到期，请提前保养。|캐나다 모델 페이지에 정비 간 주행거리가 표시됩니다. 정비 책자나 차량 화면의 기간 한도가 더 이르면 그에 따르세요.");
      }
    }
  }

  // Mercedes-Benz passenger car and van service booklets have separate
  // distance limits. The dashboard can call for service before the limit.
  if((ca||us)&&b==="Mercedes-Benz"&&!ev){
    const advice="These are selected limits. Service A and B alternate. Follow the dashboard if it calls for earlier service. Check the booklet for running-in service, special equipment and track use.|以下為部分保養期限。A、B 保養交替進行，儀錶板如有較早提示便要提前保養。磨合期、特殊配備及賽道使用的要求請參閱手冊。|以下为部分保养期限。A、B 保养交替进行，仪表盘如有较早提示则提前保养。磨合期、特殊配置及赛道使用的要求请参阅手册。|일부 항목의 한도입니다. A와 B 정비가 번갈아 진행됩니다. 계기판 알림이 더 이르면 그에 따르세요. 길들이기 정비, 특수 장비 및 트랙 주행은 책자를 확인하세요.";
    if(/^METRIS\b/.test(s)&&!kind&&parseFloat(engine)===2&&y>=2016&&y<=2023&&!/POSTAL/.test(s)){
      if(ca){
        const src={2017:"https://www.mercedes-benz-vans.ca/content/dam/mb-vans/ca/brochures/en/2017_Mercedes_Benz_Metris_Service_Booklet.pdf",2018:"https://www.mercedes-benz-vans.ca/content/dam/mb-vans/ca/owners/2018_Mercedes_Benz_Metris_Service_Booklet.pdf",2020:"https://www.mercedes-benz-vans.ca/content/dam/mb-vans/ca/brochures/en/2020_Mercedes_Benz_Metris_Service_Booklet.pdf",2021:"https://www.mercedes-benz-vans.ca/content/dam/mb-vans/ca/brochures/en/2021_Mercedes_Benz_Metris_Service_Booklet.pdf",2023:"https://assets.eu.ctfassets.net/46scwhgq4jey/5ZW16J2o9i7bGDS8tGlH6V/3402f3e38aa01a0ae58eaaf113ebda76/MY23_Metris_ServiceBooklet_447_584_97_11_EN_ss.pdf"}[y];
        if(src){
          const spec={visit:[25000,12]};
          if(y===2017||y===2018)Object.assign(spec,{brakeFluid:[0,24],cabin:[0,24],plug:[75000,36],fuelFilter:[250000,120],air:[80000,48]});
          return found(spec,src,"specific",advice);
        }
      }
      if(us&&y===2016)return found({brakeFluid:[0,24],cabin:[0,24],plug:[45000,36],fuelFilter:[150000,120]},"https://assets.mbvans.com/Mercedes-Benz-Vans/Manuals/2016/2016-Metris-Maintenance-Booklet.pdf","specific",advice);
      const metrisBook={2016:"https://www.mbvans.com/content/dam/mb-vans/us/cloudinary/mercedes-benz-vans/manuals/2016/2016-Metris-Owners-Manual.pdf",2017:"https://www.mbvans.com/content/dam/mb-vans/us/cloudinary/mercedes-benz-vans/manuals/2017/2017-Metris-Operators-Manual.pdf",2018:"https://www.mbvans.com/content/dam/mb-vans/us/cloudinary/mercedes-benz-vans/manuals/2018/2018-Metris-Operators-Manual.pdf",2019:"https://www.mbvans.com/content/dam/mb-vans/us/cloudinary/mercedes-benz-vans/manuals/2019/2019-Metris-Operators-Manual.pdf",2020:"https://www.mbvans.com/content/dam/mb-vans/us/cloudinary/mercedes-benz-vans/manuals/2020/2020-Metris-Operators-Manual.pdf",2022:"https://www.mbvans.com/content/dam/mb-vans/us/owner-manuals/MY22_OM_Metris_w.pdf",2023:"https://www.mbvans.com/content/dam/mb-vans/us/manuals/2023/metris/owners.pdf"}[y];
      if(metrisBook){
        const brake=y>=2020;
        const overview=ca?"https://www.mercedes-benz-vans.ca/en/innovations":"https://www.mbvans.com/content/mb-vans/en_us/metris.html";
        const km=ca?"25,000 km":"15,000 mi";
        return found(brake?{brakeFluid:[0,24]}:{},metrisBook,"monitor",`With the van parked, use ASSYST PLUS to check the next service date. A time or distance message can bring service forward. Check the maintenance booklet for the work due. Mercedes quotes up to ${km} for the Metris range. Your display takes priority.|停車後在 ASSYST PLUS 查看下次保養日期。儀錶提示可能按時間或里程提前保養。請查閱保養手冊確認當次項目。Metris 車系一般最長里程為 ${km}，請以儀錶提示為準。|停车后在 ASSYST PLUS 查看下次保养日期。仪表提示可能按时间或里程提前保养。请查阅保养手册确认当次项目。Metris 车系一般最长里程为 ${km}，请以仪表提示为准。|주차 후 ASSYST PLUS에서 다음 정비 날짜를 확인하세요. 기간이나 거리 알림에 따라 정비가 빨라질 수 있습니다. 작업은 정비 책자를 확인하세요. Mercedes가 안내하는 Metris의 최대 주기는 ${km}이며 차량 표시를 우선하세요.`,{sources:[metrisBook,overview]});
      }
      const max="This is the maximum distance between Metris visits. Use the earlier date or distance on the service display. Frequent stops and heavy use may shorten the interval.|這是 Metris 兩次保養之間的最長里程，請依儀錶板上較早的日期或里程保養。頻繁停車或高負荷使用可能縮短週期。|这是 Metris 两次保养之间的最长里程，请按仪表盘上较早的日期或里程保养。频繁停车或高负荷使用可能缩短周期。|Metris 정비 간 최대 주행거리입니다. 정비 화면에 표시된 날짜와 거리 중 더 이른 시점을 따르세요. 잦은 정차 및 가혹 조건에서는 주기가 짧아질 수 있습니다.";
      return general({visit:[ca?25000:15000,0]},ca?"https://www.mercedes-benz-vans.ca/en/innovations":"https://www.mbvans.com/content/mb-vans/en_us/metris.html",max);
    }
    if(ca&&y===2012&&/^M (?:350|550|63)\b/.test(s)){
      const spec={brakeFluid:[0,24]};
      if(s==="M 350 4MATIC")spec.oil=[20000,12];
      if(s==="M 350 BLUETEC 4MATIC"||s==="M 63 AMG")spec.oil=[15000,12];
      return found(spec,"https://www.mercedes-benz.ca/content/dam/mb-nafta/ca/owners/operators-manual/2012/service-booklets/MY2012SERVICEGLMLR-LZP-3101-2012-LT-B12-11EdB.pdf#page=22","specific",advice);
    }
    if(ca&&!kind&&y===2015&&/^SLS AMG GT (?:COUPE|ROADSTER)$/.test(s)){
      return found({oil:[15000,12],brakeFluid:[0,24],air:[60000,48],fuelFilter:[240000,180],plug:[80000,60],cool:[240000,180]},"https://www.mercedes-benz.ca/content/dam/mb-nafta/ca/owners/operators-manual/2015/service-booklets/FINAL_ENGLISH_MY15SERVICESLS-PQP-31-15-197-B03-14EdA..pdf#page=16","specific",advice);
    }
    if(ca&&!kind&&y===2016){
      if(/^AMG G (?:63|65)$|^G 550$/.test(s))return found({visit:[0,12],brakeFluid:[0,12],plug:[100000,60],air:s==="G 550"?[40000,24]:[60000,48]},"https://www.mercedes-benz.ca/content/dam/mb-nafta/ca/owners/operators-manual/2016/service-booklets/MY16_SERVICE_BOOK_G-CLASS_463_ENG_6515869413_ED12016.pdf#page=13","specific",advice);
      if(s==="AMG GT S")return found({oil:[15000,12],brakeFluid:[0,24]},"https://www.mercedes-benz.ca/content/dam/mb-nafta/ca/owners/operators-manual/2016/service-booklets/MY16_SERVICE_BOOK_190_AMGGTS_Bilingual_P3116190B__EdA.pdf","specific",advice);
      if(s==="C 450 AMG SPORT 4MATIC")return found({visit:[0,12]},"https://www.mercedes-benz.ca/content/dam/mb-nafta/ca/owners/operators-manual/2016/service-booklets/MY16_SERVICE_BOOK_B_C_CAL_CLS_E_GLA_GLE_GLS_S_ENG_6515868813_EDC.pdf","specific",advice);
      if(s==="GLE 450 AMG SPORT 4MATIC COUPE")return found({visit:[0,12],brakeFluid:[0,24]},"https://www.mercedes-benz.ca/content/dam/mb-nafta/ca/owners/operators-manual/2016/service-booklets/MY16_SERVICE_BOOK_GLE_COUPE_ENG_6515865013_EDA.pdf","specific",advice);
    }
    if(ca&&!kind&&y===2017&&/^(?:AMG G (?:63|65)|G 550)$/.test(s))return found({visit:[0,12]},"https://www.mercedes-benz.ca/content/dam/mb-nafta/ca/owners/operators-manual/2017/service-booklets/MY17_SB_G-Class_463013513_EdA_English.pdf","specific",advice);
    if(ca&&!kind&&y>=2017&&y<=2020&&/^AMG GT(?: [CSR])? (?:COUPE|ROADSTER)$/.test(s)){
      const books={2017:"https://www.mercedes-benz.ca/content/dam/mb-nafta/ca/owners/operators-manual/2017/service-booklets/MY17_SB_many_models__000_0055_13__Ed_B__ENG.pdf",2018:"https://www.mercedes-benz.ca/content/dam/mb-nafta/ca/owners/operators-manual/2018/service-booklets/MY18_SB_X156_246_117_190_EdC_P000013313_ENG.pdf",2019:"https://www.mercedes-benz.ca/content/dam/mb-nafta/ca/owners/service-booklet/MY2019_DSB_PC_2135842613_EN.pdf",2020:"https://www.mercedes-benz.ca/content/dam/mb-nafta/ca/owners/service-booklet/MY2020_DSB_PC_2135843816_EN.pdf"};
      return found({visit:[0,12]},books[y],"specific",advice);
    }
  }


  if((ca||us)&&b==="Volvo"){
   const family=s.split(" ")[0];
   const local=(mi,km)=>us?mi:km;
   if(y===2021&&family==="XC40"&&kind==="BEV")
    return found({visit:[local(20000,32000),24],cabin:[local(20000,32000),12]},"https://www.carmanualsonline.info/volvo-xc40-recharge-pure-electric-2021-warranty-and-maintenance-records-information/?srch=air+filter","specific","Volvo’s archived electric vehicle booklet gives the cabin filter a shorter time limit than the regular service visit. Dust and heavy traffic can shorten it further.|Volvo 純電車手冊存檔列出的冷氣濾芯時限比定期保養短。多塵或交通繁忙時可能更早需要更換。|沃尔沃纯电车手册存档列出的空调滤芯时限比定期保养短。多尘或交通繁忙时可能更早需要更换。|Volvo 전기차의 보관된 안내서에서는 실내 공기 필터의 기간 한도가 일반 정비 주기보다 짧습니다. 먼지나 교통량이 많으면 더 짧아질 수 있습니다.");
   if(y===2005&&!kind){
    const ref={"S60":"https://www.carmanualsonline.info/volvo-s60-2005-owners-manual/?srch=air+filter","XC70":"https://device.report/m/04bffabc9fd79ae727358ebaad1550973c6c3cc977895e89c420ce0493e5db4a.pdf#page=211","XC90":"https://www.carmanualsonline.info/volvo-xc90-2005-owners-manual/?srch=air+filter"}[family];
    if(ref)return found({air:[local(37500,60000),0]},ref,"specific","This archived manual confirms the engine air filter under normal use. Replace it sooner on dusty roads. Refer to the warranty booklet for oil and other limits.|手冊存檔確認正常使用下的引擎空氣濾芯週期。常走多塵道路要提早更換。機油等其他項目請查閱保養手冊。|手册存档确认正常使用下的发动机空气滤芯周期。常走多尘道路要提前更换。机油等其他项目请查阅保养手册。|이 보관 설명서에는 일반 운행 기준 엔진 에어 필터 주기가 나옵니다. 먼지가 많은 도로에서는 더 일찍 교환하세요. 오일 및 기타 항목의 한도는 보증 책자를 확인하세요.");
   }
   if((!kind&&((us&&y===2006&&/^(S40|S60|S80|V50|V70|XC70|XC90)$/.test(family))||(y>=2007&&y<=2014&&/^(C30|C70|S40|S60|S80|V50|V70|XC60|XC70|XC90)$/.test(family))))||(ca&&y===2017&&kind==="PHEV"&&/^XC90 T8\b/.test(s))){
    const publications={"2006":"https://manuals.plus/m/da026abe90aeaacc6ef8b4f7b6ee0fabb47a3f3ae6ccee6b4f4e74ab4f4c7ea4","2007":"https://personalizeyourvolvo.com/PDF_Brochures/2007_Volvo_Models/2007%20Volvo%20Maintenance%20Chart.pdf","2008":"https://personalizeyourvolvo.com/PDF_Brochures/View_Misc/2008_Volvo_Warranty_Info.pdf#page=56","2009":"https://manualzz.com/doc/25201215/volvo-c70-2009-service-and-warranty-booklet","2010":"https://device.report/m/fe0a425523bd5676ab99d7632c1aa210a54991a104f135ce4a6dec974fec5642","2011":"https://www.manualzz.com/doc/60037543/volvo-2011-warranty-and-maintenance-records-information","2012":"https://manualzz.com/doc/814239/volvo-c30-2012-service-and-warranty-booklet","2013":"https://pictures.dealer.com/volvooflislevcna/2013-Volvo-Warranty-Manual.pdf#page=10","2014":"https://manuzoid.com/manuals/dADeY-Volvo%20S60%20Service%20and%20warranty%20booklet","2017":"https://device.report/m/ee2e350213d5f7c39607a801fd59f639c71d72db796ecd3683cb4c6c2af2fee3.pdf#page=16"};
    const newer=y>=2013,d=newer?local(10000,16000):local(7500,12000);
    const q={oil:[d,y===2007?0:12],cabin:[2*d,12],brakeFluid:[newer?local(40000,64000):local(37500,60000),y===2011||y===2012?24:36]};
    if(y<=2007)Object.assign(q,{air:[d*5,0],brakes:q.oil.slice()});
    const mileage=y===2007?[" The oil chart shows distance. Follow an earlier date in your booklet."," 機油表列里程，手冊若有較早的日期請以該日期為準。"," 机油表列里程，手册若有较早的日期请以该日期为准。"," 오일 표는 거리 기준입니다. 책자에 더 이른 날짜가 있다면 따르세요."]:["","","",""];
    const note=["Volvo recommends yearly brake fluid changes in humid climates or mountainous areas. Dust or heavy traffic can shorten cabin filter life. See the archived chart for engine code exceptions.","在潮濕氣候或山區，Volvo 建議每年更換煞車油。多塵及繁忙交通會縮短冷氣濾芯壽命。引擎代碼例外請查閱原廠保養表存檔。","在潮湿气候或山区，沃尔沃建议每年更换刹车油。多尘及繁忙交通会缩短空调滤芯寿命。发动机代码例外请查阅原厂保养表存档。","Volvo는 습한 기후나 산악 지역에서 매년 브레이크액 교환을 권장합니다. 먼지나 교통량이 많으면 실내 공기 필터 수명이 단축될 수 있습니다. 엔진 코드별 예외는 보관된 정비표를 확인하세요."].map((t,i)=>t+mileage[i]).join("|");
    return found(q,publications[y],"specific",note);
   }
  }
  if((ca||us)&&b==="Land Rover"){
   const local=(mi,km)=>us?mi:km;
   if(!kind&&y>=2005&&y<=2011){
    const rr=/^RANGE ROVER\b/.test(s),sport=/^RANGE ROVER SPORT\b/.test(s);
    const lr2=/^LR2\b/.test(s)&&/^3\.2 L/.test(engine),lr3=/^LR3\b/.test(s)&&/^4\.[04] L/.test(engine),lr4=/^LR4\b/.test(s)&&/^5\.0 L/.test(engine);
    if(y===2005&&lr3)return found({oil:[local(7500,12000),6]},"https://landroverforums.com/forum/attachments/lr3-28/what-maintenance-manual-123201/maint-pdi-57890d1725485541#page=2","specific","Archived LR3 normal-use chart. Full inspections alternate with oil services. Check the severe-use chart for shorter intervals.|LR3 正常使用保養表存檔。全面檢查與換油保養交替進行。嚴苛使用時請查閱較短的週期。|LR3 正常使用保养表存档。全面检查与换油保养交替进行。严苛使用时请查阅较短的周期。|LR3의 일반 운행 기준 보관 정비표입니다. 종합 점검과 오일 정비가 번갈아 진행됩니다. 단축 주기는 가혹 조건용 표를 확인하세요.");
    const early=lr2&&y>=2008?"https://pdf.niello.com/lr-08up-lr2-serv-sched.pdf":y>=2006&&y<=2009?(lr3?"https://pdf.niello.com/lr-06-09-lr3-serv-sched.pdf":rr&&/^4\.[24] L/.test(engine)?(sport?"https://pdf.niello.com/lr-06-09-rrsport-serv-sched.pdf":y<=2008?"https://www.baydiagnostic.com/wp-content/uploads/2022/07/2006-2008RangeRover.pdf":null):null):null;
    if(early){
     const spec={oil:[local(7500,12000),6],brakeFluid:[0,36],cool:[0,120],at:[lr2||rr&&!sport?local(150000,240000):0,120]};
     if(!rr||sport)spec.oilSevere=[local(3750,6000),0];
     if(lr2)spec.plug=[local(75000,120000),0];
     else{
      spec.plug=[lr3&&/^4\.0 L/.test(engine)?local(90000,144000):local(105000,168000),0];
      spec.transfer=[local(75000,120000),0];
     }
     return found(spec,early,"specific","These archived North American charts separate oil visits and full inspections. Short trips and severe off-road use may shorten intervals. Check differential type before changing its oil.|北美原廠保養表存檔分開列明換油與全面檢查。短途或嚴苛越野使用可能須提早保養。更換差速器油前要確認差速器類型。|北美原厂保养表存档分开列明换油与全面检查。短途或严苛越野使用可能须提前保养。更换差速器油前要确认差速器类型。|북미 보관 정비표는 오일 정비와 종합 점검을 구분합니다. 단거리나 험한 오프로드 운행 시 주기가 짧아질 수 있습니다. 디퍼렌셜 오일 교환 전 종류를 확인하세요.");
    }
    if(y>=2010&&rr&&/^5\.0 L/.test(engine)||y===2010&&lr4){
     const ref=lr4?"https://topix.landrover.jlrext.com/topix/service/procedure/64084/PDF/f874080c-7135-4865-b96a-1083cecebc51/en_GB?page=1&uid=f874080c-7135-4865-b96a-1083cecebc51":sport?"https://pdf.niello.com/lr-10up-rrsport-serv-sched.pdf":"https://pdf.niello.com/lr-10up-rr-serv-sched.pdf";
     const spec={oil:[local(15000,24000),12],oilSevere:[local(7500,12000),6],cabin:[local(15000,24000),12],brakeFluid:[0,36],cool:[0,120],plug:[local(105000,168000),0],air:[/\bSC\b|SUPERCHARGED/i.test(s+" "+engine)?local(60000,96000):local(75000,120000),0],beltCheck:[local(15000,24000),12]};
     if(rr)Object.assign(spec,{transfer:[local(75000,120000),60],at:[local(150000,240000),120],fuelFilter:[local(150000,240000),120]});
     return found(spec,ref,"specific","Land Rover shortens the service intervals by half for frequent short trips or severe use. Check the maintenance sheet for off-road care and additional equipment.|經常短途行駛或嚴苛使用時，Land Rover 要求將保養週期縮短一半。越野及其他配備請查看原廠表。|经常短途行驶或严苛使用时，路虎要求将保养周期缩短一半。越野及其他配置请查看原厂表。|Land Rover는 단거리 운행이 잦거나 가혹 조건일 때 정비 주기를 절반으로 줄입니다. 오프로드 관리와 추가 장비는 정비표를 확인하세요.");
    }
   }

  }

  // Separately indexed owner books. Follow an earlier message before the fixed ceiling.
  if((us||ca)&&(b==="FIAT"||b==="Alfa Romeo")){
   const monitor="Follow the oil reminder if it appears sooner. Check the manual for severe use and extra work.|如換油提示提早亮起，請依提示保養。嚴苛環境及其他項目請參閱手冊。|如换油提示提前亮起，请按提示保养。严苛环境及其他项目请参阅手册。|오일 알림이 먼저 뜨면 그에 따르세요. 가혹 조건과 추가 작업은 설명서를 확인하세요.";
   const hours="Follow the oil reminder or the earliest limit, including 350 engine hours. Idling counts. Check the book for severe use.|請按換油提示或最先達到的上限保養，包括引擎運轉 350 小時。怠速亦計算在內。嚴苛環境請參閱手冊。|请按换油提示或最先达到的上限保养，包括发动机运转 350 小时。怠速也计算在内。严苛环境请参阅手册。|오일 알림 또는 엔진 가동 350시간을 포함한 각 한도 중 가장 이른 시점을 따르세요. 공회전도 포함됩니다. 가혹 조건은 책자를 확인하세요.";
   const cap={oilLimit:[us?10000:16000,12]};
   if(b==="Alfa Romeo"&&!ev){
    if(/^4C\b/.test(s)&&/^1\.8\b/.test(engine)){
     const ref=(s.includes("SPIDER")||us&&y>=2019?{"2017":"https://vehicleinfo.mopar.com/assets/publications/en-us/Alfa_Romeo/2017/4C_Coupe/2017-Alfa_Romeo-4C-UG-2nd.pdf","2018":"https://vehicleinfo.mopar.com/assets/publications/en-us/Alfa_Romeo/2018/4C_Spider/2018-Alfa_Romeo-4C_Spider-UG-3rd.pdf","2019":"https://vehicleinfo.mopar.com/assets/publications/en-us/Alfa_Romeo/2019/4C_Spider/2019-Alfa_Romeo-4C_Spider-UG-1st.pdf","2020":"https://vehicleinfo.mopar.com/assets/publications/en-us/Alfa_Romeo/2020/4C_Spider/P116392_20_4C_OM_EN_USC_t_DIGITAL.pdf"}:{"2015":"https://vehicleinfo.mopar.com/assets/publications/en-us/Alfa_Romeo/2015/4C_Coupe/2015-Alfa_Romeo_4C-UG-4th.pdf","2016":"https://vehicleinfo.mopar.com/assets/publications/en-us/Alfa_Romeo/2016/4C_Coupe/2016-Alfa_Romeo_4C-UG-2nd_R3.pdf","2017":"https://vehicleinfo.mopar.com/assets/publications/en-us/Alfa_Romeo/2017/4C_Coupe/2017-Alfa_Romeo-4C-UG-2nd.pdf","2018":"https://vehicleinfo.mopar.com/assets/publications/en-us/Alfa_Romeo/2018/4C_Coupe/2018-Alfa_Romeo-4C-UG-2nd.pdf"})[y];
     if(ref)return found({oilLimit:[0,12],brakeFluid:[0,24]},ref,"monitor",monitor);
    }
    const family=s.split(" ")[0];
    const ref=({GIULIA:{"2017":"https://vehicleinfo.mopar.com/assets/publications/en-us/Alfa_Romeo/2017/Giulia/2017-Alfa_Romeo-Giulia-UG_4th.pdf","2018":"https://vehicleinfo.mopar.com/assets/publications/en-us/Alfa_Romeo/2018/Giulia/2018-Alfa_Romeo-Giulia-UG-3rd.pdf","2019":"https://www.dezosmanuals.com/wp-content/uploads/2021/09/2019-Alfa-Romeo-Giulia-UG.pdf","2020":"https://vehicleinfo.mopar.com/assets/publications/en-us/Alfa_Romeo/2020/Giulia/P132134_20_GA_OM_EN_USC_DIGITAL.pdf","2021":"https://manualsfile.com/product/p1u3xdkwmo.html","2022":"https://device.report/m/7e85c06a5c03f2b5f7c0bd10cb53643256c5814cb34d2f4a1592b2f8d688ce75","2023":"https://vehicleinfo.mopar.com/assets/publications/en-us/Alfa_Romeo/2023/Giulia/P133215_23_GA_OM_EN_USC_DIGITAL.pdf","2024":"https://doksi.net/en/get.php?lid=42262","2025":"https://vehicleinfo.mopar.com/assets/publications/en-us/Alfa_Romeo/2025/Giulia/104077_25_GA_OM_EN_USC_DIGITAL_E1_V1.pdf","2026":"https://vehicleinfo.mopar.com/assets/publications/en-us-ca/2026/Alfa_Romeo/Giulia/103333_26_GA_OM_EN_USC_DIGITAL_E1.pdf"},STELVIO:{"2018":"https://vehicleinfo.mopar.com/assets/publications/en-us/Alfa_Romeo/2018/Stelvio/2018-Alfa_Romeo-Stelvio-UG-4th.pdf","2019":"https://vehicleinfo.mopar.com/assets/publications/en-us/Alfa_Romeo/2019/Stelvio/2019-Alfa_Romeo-Stelvio-UG-2nd.pdf","2020":"https://manualzz.com/doc/60196063/alfa-romeo-stelvio-2020-owner-s-manual","2021":"https://www.manualzz.com/doc/67221680/alfa-romeo-stelvio-2021-owner-s-manual","2022":"https://www.manualzz.com/doc/64428902/alfa-romeo-stelvio--2022--owner-s-manual?lang=de","2023":"https://vehicleinfo.mopar.com/assets/publications/en-us/Alfa_Romeo/2023/Stelvio/P136325_23_GU_OM_EN_USC_DIGITAL.pdf","2024":"https://vehicleinfo.mopar.com/assets/publications/en-us/Alfa_Romeo/2024/Stelvio/5538902-24_GU_OM_EN_USC_DIGITAL_E1.pdf","2025":"https://vehicleinfo.mopar.com/assets/publications/en-us/Alfa_Romeo/2025/Stelvio/104092_25_GU_OH_EN_USC_DIGITAL_E2_V1.pdf"},TONALE:{"2024":"https://cdn.dealereprocess.org/cdn/servicemanuals/alfaromeo/2024-tonale.pdf","2025":"https://cdn.dealereprocess.org/cdn/servicemanuals/alfaromeo/2025-tonale.pdf"}})[family]?.[y];
    if(ref&&family==="TONALE"&&(/^2\.0\b/.test(engine)||kind==="PHEV"&&/^1\.3\b/.test(engine)))return found(cap,ref,"monitor",hours);
    if(ref&&family!=="TONALE"&&(/^2\.0\b/.test(engine)||y<=2024&&/^2\.9\b/.test(engine))){
     if(family!=="STELVIO"||y!==2025)cap.brakeFluid=[0,24];
     return found(cap,ref,"monitor",monitor);
    }
   }
   if(b==="FIAT"){
    if(/^500E\b/.test(s)&&kind==="BEV"){
     const ref={"2013":"https://vehicleinfo.mopar.com/assets/publications/en-us/Fiat/2013/500e/305.pdf","2014":"https://vehicleinfo.mopar.com/assets/publications/en-us/Fiat/2014/500e/205.pdf","2015":"https://vehicleinfo.mopar.com/assets/publications/en-us/Fiat/2015/500e/238.pdf","2016":"https://vehicleinfo.mopar.com/assets/publications/en-us/Fiat/2016/500e/56.pdf","2017":"https://cdn.dealereprocess.org/cdn/servicemanuals/fiat/2017-500e.pdf","2018":"https://vehicleinfo.mopar.com/assets/publications/en-us/Fiat/2018/500e/9764.pdf","2019":"https://vehicleinfo.mopar.com/assets/publications/en-us/Fiat/2019/500e/3566117-2019-FIAT-500E-OM-1st.pdf","2024":"https://vehicleinfo.mopar.com/assets/publications/en-us/Fiat/2024/500e/101419_24_FG_B_OH_EN_USC_DIGITAL_E3.pdf","2025":"https://vehicleinfo.mopar.com/assets/publications/en-us/Fiat/2025/500e/102640_25_FG_OH_EN_USC_DIGITAL_E1_V1.pdf","2026":"https://vehicleinfo.mopar.com/assets/publications/en-us-ca/2026/Fiat/500e/103573_26_FG_OM_EN_USC_DIGITAL_E1.pdf"}[y];
     if(ref)return found(y<=2019?{coolEV:[150000,120],...y===2014?{}:{cabin:[20000,24]}}:{brakeFluid:[0,24]},ref,"specific","Selected electric model maintenance. See the book for the other inspections and fluids.|此為純電動車的部分保養項目。其他檢查及油液請參閱手冊。|此为纯电动车的部分保养项目。其他检查及油液请参阅手册。|전기차의 주요 정비 항목입니다. 다른 점검과 오일·액류는 책자를 확인하세요.");
    }
    if(/^500(?: ABARTH(?: CABRIO)?)?$/.test(s)&&/^1\.4\b/.test(engine)&&!ev){
     const ref=(s.includes("ABARTH")?{"2012":"https://vehicleinfo.mopar.com/assets/publications/en-us/Fiat/2012/500_Abarth/331.pdf","2013":"https://www.fcacanada.ca/owners/en/manuals/2013/2013-Abarth-UG-3rd.pdf","2019":"https://manualscar.com/uploads/posts/6/1/0/abarth.pdf"}:{"2012":"https://vehicleinfo.mopar.com/assets/publications/en-us/Fiat/2012/500c/4464.pdf","2019":"https://vehicleinfo.mopar.com/assets/publications/en-us/Fiat/2019/500/2019-FIAT-500-UG-1st.pdf"})[y];
     if(ref)return found(y===2012?{oilLimit:[us?8000:13000,6]}:cap,ref,"monitor",y===2019?hours:monitor);
    }
    if(y===2019&&/^500X\b/.test(s)&&/^1\.3\b/.test(engine)&&!ev)return found(cap,"https://vehicleinfo.mopar.com/assets/publications/en-us/Fiat/2019/500X/3553108-2019-FIAT-500X-UG-V1.pdf","monitor",hours);
   }
  }
  if((us||ca)&&b==="Maserati"&&!ev){
   const modelBook={"GRANTURISMO":{"2009":"https://manualzz.com/doc/65246875/maserati-granturismo-2009-owner-s-manual","2012":"https://www.notice-facile.com/en/manual/2763623/maserati%2Bgranturismo-s-automatic-2012","2014":"https://pdfcoffee.com/2014-maserati-granturismo-sport-workshop-manual-pdf-free.html","2017":"https://www.notice-facile.com/en/manual/2763629/maserati%2Bgranturismo-mc-special-edition-2017","2018":"https://www.notice-facile.com/en/manual/2835495/maserati%2Bgranturismo-2018","2019":"https://www.carmanualsonline.info/maserati-granturismo-2019-owners-manual/3/?srch=maintenance","2024":"https://device.report/manuals/2024-maserati-granturismo-owner-manual"},"QUATTROPORTE":{"2008":"https://www.notice-facile.com/en/manual/2449200/maserati%2Bquattroporte-2008","2009":"https://www.notice-facile.com/en/manual/1314996/maserati%2Bquattroporte-2009","2011":"https://www.notice-facile.com/en/manual/2528424/maserati%2Bquattroporte-2011","2015":"https://www.notice-facile.com/en/manual/2764279/maserati%2Bquattroporte-2015","2016":"https://www.notice-facile.com/en/manual/2764323/maserati%2Bquattroporte-2016"},"GHIBLI":{"2014":"https://manualzz.com/doc/66982518/maserati-2014-ghibli-owner-manual","2015":"https://manualzz.com/doc/66982517/maserati-2015-ghibli-owner-manual","2016":"https://manualzz.com/doc/66982516/maserati-2016-ghibli-owner-manual","2017":"https://manualzz.com/doc/66982515/maserati-2017-ghibli-owner-manual"}};
   const family=s.split(" ")[0],ref=modelBook[family]?.[y];
   if(ref){
    const gt=family==="GRANTURISMO",classic=y<2014||gt&&y<=2019;
    const note="Selected items from an archived owner’s manual. Follow an earlier service message and the schedule for your driving conditions.|以下為車主手冊存檔中的部分項目。請依較早出現的保養提示及適合行車環境的時間表進行保養。|以下为车主手册存档中的部分项目。请按较早出现的保养提示及适合驾驶环境的时间表进行保养。|보관된 사용 설명서의 일부 항목입니다. 더 이른 정비 알림과 운행 조건에 맞는 일정을 따르세요.";
    if(gt&&y===2024&&/^3\.0\b/.test(engine))return found({plug:[us?37282:60000,0],brakeFluid:[0,24]},ref,"specific",note);
    if(classic?/^4\.[27]\b/.test(engine):!gt&&/^3\.[08]\b/.test(engine)){
     const visit=[us?12500:20000,classic?24:12];
     return found({visit},ref,"specific",note);
    }
   }
  }

  // Jaguar North America maintenance check sheets, plus Passport to Service.
  if((ca||us)&&b==="Jaguar"&&!kind){
    const local=(mi,km)=>us?mi:km;
    const sheet=(rules,src)=>found(rules,src,"specific","Jaguar recommends service at least every six months for frequent short trips or severe use. See the linked factory chart for the other checks.|經常短途行車或嚴苛使用時，Jaguar 建議最少每半年保養一次。其他檢查請參閱原廠保養表。|经常短途行驶或严苛使用时，捷豹建议至少每半年保养一次。其他检查请参阅原厂保养表。|단거리 운행이 잦거나 가혹 조건이면 Jaguar는 적어도 6개월마다 정비하도록 권장합니다. 다른 점검은 연결된 제조사 표를 확인하세요.");
    if(y>=2005&&y<=2009&&/^(?:XJ(?:R|8L?)?|VDP|VANDEN PLAS|SUPER V8)\b/.test(s)&&/^4\.2 L/.test(engine)){
      const d=local(10000,16000);
      const spec={oil:[d,12],oilSevere:[d,6]};
      if(y===2005)return sheet(spec,"https://www.jaguarforums.com/forum/attachments/xj-xj6-xj8-xjr-x350-x358-28/2006-all-model-maintenance-schedule-215016/2005my-xj-217755d1552575977");
      return sheet({...spec,cabin:[2*d,24],brakeFluid:[0,24],plug:[10*d,0],fuelFilter:[6*d,0],cool:[local(150000,240000),120]},"https://www.jaguarforums.com/forum/attachments/xj-xj6-xj8-xjr-x350-x358-28/2006-all-model-maintenance-schedule-215016/2006-2009my-xj-217756d1552575979");
    }
    if(y===2010&&/^XF\b/.test(s)&&/^5\.0 L/.test(engine)){
      const d=local(15000,24000);
      return sheet({oil:[d,12],oilSevere:[d,6],brakeFluid:[0,36],plug:[local(105000,168000),0],cool:[local(150000,240000),120]},"https://www.jaguarforums.com/forum/attachments/xf-xfr-x250-44/need-suggestion-reg-maitanence-service-jaguar-xf-149038/xf-maint-check-list-118033d1441076726");
    }
    if((y===2014||ca&&[2015,2016].includes(y))&&/^F-TYPE\b/.test(s)&&/^[35]\.0 L/.test(engine)&&!s.includes("PROJECT")){
      const d=local(16000,26000);
      const spec={oil:[d,12],oilSevere:[d,6],brakeFluid:[0,36]};
      if(y!==2016)spec.cool=[10*d,120];
      if(y!==2014||!/^F-TYPE S\b/.test(s))spec.plug=[6*d,72];
      return sheet(spec,y===2014?(ca?"https://www.jaguarforums.com/forum/attachments/f-type-x152-72/maint-high-mileage-ftype-221984/f-type-service-schedule-218455d1566056062":"https://topix.jlrext.com/topix/service/procedure/244373/PDF/3cfc4c98-fe78-48ce-8f8f-7ab6b5fc67d6/en_GB?baseUrl=%2Fcontent%2Fdocument%2Fview%3Fid%3D244373&page=1&uid=3cfc4c98-fe78-48ce-8f8f-7ab6b5fc67d6"):(y===2015?"https://topix.jaguar.jlrext.com/topix/service/document/526674#page=22":"https://www.jaguarforums.com/forum/attachments/f-type-x152-72/f-type-maintenance-schedule-245234/16ftypemaint-220983d1618092000"));
    }
  }

  if(us&&b==="Mercedes-Benz"&&/^METRIS \(US POSTAL/.test(s)&&[2022,2023].includes(y))
    return found({brakeFluid:[0,24]},y===2022?"https://www.mbvans.com/content/dam/mb-vans/us/owner-manuals/MY22_OM_Metris_w.pdf":"https://www.mbvans.com/content/dam/mb-vans/us/manuals/2023/metris/owners.pdf","specific","The technical data section sets this brake fluid interval. See ASSYST PLUS for your next maintenance visit.|技術資料列出此煞車油周期。下次保養日期請參閱 ASSYST PLUS。|技术资料列出此制动液周期。下次保养日期请查看 ASSYST PLUS。|이 브레이크액 주기는 기술 자료에 명시되어 있습니다. 다음 정비는 ASSYST PLUS를 확인하세요.");
  if(ca&&b==="Mercedes-Benz"&&y===2013&&/^SLS AMG\b/.test(s)&&!s.includes("BLACK")&&!ev)
    return found({visit:[15000,12],brakeFluid:[0,24]},"https://www.mercedes-benz.ca/content/dam/mb-nafta/ca/owners/operators-manual/2013/service-booklets/2013_SLS-AMG_Service.pdf","specific","Service A and B alternate. The manual lists brake fluid under Service 4. Track use requires different care.|A 和 B 保養交替進行。手冊將煞車油列在第 4 項。賽道使用另有要求。|A 和 B 保养交替进行。手册将制动液列在第 4 项。赛道使用另有要求。|A와 B 정비가 번갈아 진행됩니다. 설명서에서 브레이크액은 서비스 4 항목입니다. 트랙 주행에는 별도의 관리가 필요합니다.");

  if((ca||us)&&b==="Aston Martin"&&!kind){
    const d=us?10000:16000;
    if(y===2021&&/^DBX V8$/.test(s)&&/^4\.0 L/.test(engine)){
      return found({oil:[us?9300:16000,12],brakeFluid:[0,24],rearDiff:[us?37500:60000,0]},"https://www.astonmartin.com/guides/MY83-19A321-HA.pdf","specific","DBX handbook, Service A.6. Canada uses 16,000 km and the U.S. uses 9,300 miles for the oil service. Both have a one-year limit. Sustained high speed or track driving can shorten rear differential oil life.|DBX 手冊 A.6 的換油上限為加拿大 16,000 公里、美國 9,300 英里，兩地均最遲每年一次。持續高速或賽道行駛會縮短後差速器油的壽命。|DBX 手册 A.6 的换油上限为加拿大 16,000 公里、美国 9,300 英里，两地均最迟每年一次。持续高速或赛道行驶会缩短后差速器油的寿命。|DBX 설명서 정비 A.6 기준입니다. 오일 교환 한도는 캐나다 16,000km, 미국 9,300마일이며 모두 1년 이내입니다. 지속적인 고속 또는 트랙 주행은 뒤 디퍼렌셜 오일의 수명을 단축할 수 있습니다.");
    }
    const family=/^DB9\b/.test(s)&&/^5\.9 L/.test(engine)?"db9":/^DB11\b/.test(s)&&/^[45]\.[02] L/.test(engine)?"db11":/^(?:V8 VANTAGE|VANTAGE V8)$/.test(s)&&/8 cyl/.test(engine)?"vantage":"";
    const src={
      db9:{2006:"https://manualzz.com/doc/68803384/aston-martin-2006-db9-owner-manual",2007:"https://www.scribd.com/document/644475933/Aston-Martin-DB9-2007-Owner-s-and-Maintenance-Manual-pdf",2008:"https://manualzz.com/doc/68803383/aston-martin-2008-db9-owner-manual",2009:"https://www.manualslib.com/manual/2957289/Aston-Martin-Db9-2009.html?page=294",2010:"https://www.astonmartin.com/guides/AG43-19A321-HA.pdf#page=275",2011:"https://manualzz.com/doc/68803382/aston-martin-2011-db9-owner-manual",2013:us&&"https://manualzz.com/doc/68803389/aston-martin-2013-db9-owner-manual",2014:us&&"https://www.astonmartin.com/guides/EG43-19A321-HA.pdf#page=216"},
      db11:{2017:us&&"https://manualzz.com/doc/65625318/aston-martin-2017-db11-owner-manual",2018:"https://manualzz.com/doc/65625317/aston-martin-2018-db11-owner-manual",2020:"https://manualzz.com/doc/65625314/aston-martin-2020-db11-owner-manual",2021:"https://manualzz.com/doc/65625312/aston-martin-2021-db11-owner-manual"},
      vantage:{2006:"https://db9s.com/wp-content/uploads/2023/04/Aston-Martin-V8-Vantage-2006-Owners-Manual.pdf#page=238",2008:"https://www.manualslib.com/manual/4585659/Aston-Martin-V8-Vantage-2008.html?page=296",2009:"https://manualzz.com/doc/53328608/aston-martin-v8-vantage-owners-manual",2019:"https://www.astonmartin.com/guides/KY63-19A321-AA.pdf#page=254",2020:"https://manualzz.com/doc/o/2e8f3a/aston-martin-2020-vantage-owner-manual-maintenance-and-technical-data"}
    }[family]?.[y];
    if(src){
      let spec={visit:[d,12]};
      if(family==="vantage"&&[2006,2008,2019].includes(y)||family==="db9"&&[2007,2010,2011,2013,2014].includes(y))spec={oil:[d,12]};
      if(family==="vantage"&&y===2008)spec.air=[d*3,36];
      if(family==="db9"&&y===2010)spec.air=[d*2,24];
      if(family==="db9"&&y===2014)Object.assign(spec,{cool:[0,60],plug:[70000,0]});
      return found(spec,src,"specific","Regular visits after any initial service. Check the handbook’s service tables for first checks, equipment differences and shorter intervals for demanding use.|以下是首次保養後的定期項目。首次檢查、不同配備及嚴苛使用的較短週期，請查閱手冊保養表。|以下是首次保养后的定期项目。首次检查、不同配置及严苛使用的较短周期，请查阅手册保养表。|초기 정비 후의 정기 방문 기준입니다. 최초 점검, 장비별 차이와 가혹 조건 단축 주기는 설명서의 정비표를 확인하세요.");
    }
  }

  if((ca||us)&&!kind&&y>=2005&&y<=2011&&(b==="Jaguar"||b==="Land Rover")){
    const miles=(mi,km)=>us?mi:km;
    const archived=(rules,link,extra={})=>found(rules,link,"specific","These items come from an archived maintenance chart for normal driving. Check your service booklet for other work, shorter severe-use intervals and any earlier date limit.|以下項目取自一般行駛的原廠保養表存檔。其他項目、嚴苛使用所需的較短週期及較早的日期限制請查閱隨車保養手冊。|以下项目取自常规驾驶的原厂保养表存档。其他项目、严苛使用所需的较短周期及较早的日期限制请查阅随车保养手册。|보관된 일반 운행용 정비표의 항목입니다. 기타 작업, 가혹 조건 단축 주기와 더 이른 기간 제한은 정비 책자를 확인하세요.",extra);
    const v6=/^3\.0 L · 6 cyl/.test(engine),v8=/^4\.2 L · 8 cyl/.test(engine),five=/^5\.0 L · 8 cyl/.test(engine);
    const sc=/^S-TYPE R\b|^XK-?R\b|\bSC\b|SUPERCHARGED/i.test(s+" "+engine);
    const two={brakeFluid:[0,24]},three={brakeFluid:[0,36]},oil=[miles(10000,16000),0];
    if(b==="Jaguar"){
     if(y<=2008&&/^X-TYPE\b/.test(s)&&(v6||y===2005&&/^2\.5 L · 6 cyl/.test(engine))){
      return archived({oil:[oil[0],12],cabin:[2*oil[0],0],...two},"https://www.jaguarforums.com/forum/attachments/x-type-x400-14/2009-x-type-spark-plug-change-interval-216361/vehiclemaintenancesheetx-typepetrol-217901d1555229239");
     }
     if(/^S-TYPE\b/.test(s)){
      if(y===2005&&(v6||v8)&&us)return archived({visit:[10000,12],...two,cool:[150000,60]},"https://www.scribd.com/document/825540713/stype-maintenancesheet");
      if(y===2005&&v6)return archived(two,"https://charm.li/Jaguar/2005/S-Type%20%28X200%29%20V6-3.0L/Repair%20and%20Diagnosis/Maintenance/Service%20Intervals/Normal%20Service/70000%20MI%20or%20112000%20KM/");
      if(y===2005&&v8&&sc)return archived(two,"https://charm.li/Jaguar/2005/S-Type%20%28X200%29%20V8-4.2L%20SC/Repair%20and%20Diagnosis/Maintenance/Service%20Intervals/Normal%20Service/120000%20MI%20or%20192000%20KM/");
      if(v8&&!sc&&(y===2006||y===2008))return archived({oil,...two},y===2006?"https://charm.li/Jaguar/2006/S-Type%20%28X200%29%20V8-4.2L/Repair%20and%20Diagnosis/Maintenance/Service%20Intervals/Normal%20Service/10000%20MI%20or%2016000%20KM/":"https://charm.li/Jaguar/2008/S-Type%20%28X200%29%20V8-4.2L/Repair%20and%20Diagnosis/Maintenance/Service%20Intervals/Normal%20Service/10000%20MI%20or%2016000%20KM/");
      if(v8&&sc&&y===2006)return archived(us?{...two,cool:[150000,60]}:two,"https://charm.li/Jaguar/2006/S-Type%20%28X200%29%20V8-4.2L%20SC/Parts%20and%20Labor/Maintenance/Labor%20Times/");
      if(v8&&sc&&y===2007)return archived(two,"https://charm.li/Jaguar/2007/S-Type%20%28X200%29%20V8-4.2L%20SC/Repair%20and%20Diagnosis/Maintenance/Service%20Intervals/Normal%20Service/30000%20MI%20or%2048000%20KM/");
     }
     if(/^XK(?:8|-?R)?\b/.test(s)){
      if(v8&&!sc&&y===2006)return archived(two,"https://charm.li/Jaguar/2006/XK%20%28X100%29%20V8-4.2L/Repair%20and%20Diagnosis/Maintenance/Service%20Intervals/Normal%20Service/80000%20MI%20or%20128000%20KM/");
      if(v8&&sc&&y===2007)return archived(two,"https://charm.li/Jaguar/2007/XK%20%28X150%29%20V8-4.2L%20SC/Repair%20and%20Diagnosis/Maintenance/Service%20Intervals/Normal%20Service/20000%20MI%20or%2032000%20KM/");
      if(v8&&!sc&&y===2008)return archived({oil,...two},"https://charm.li/Jaguar/2008/XK%20%28X150%29%20V8-4.2L/Repair%20and%20Diagnosis/Maintenance/Service%20Intervals/Normal%20Service/10000%20MI%20or%2016000%20KM/");
      if(v8&&!sc&&y===2009)return archived({oil,cool:[miles(150000,240000),120]},"https://charm.li/Jaguar/2009/XK%20%28X150%29%20V8-4.2L/Repair%20and%20Diagnosis/Maintenance/Service%20Intervals/Normal%20Service/10000%20MI%20or%2016000%20KM/",{sources:["https://charm.li/Jaguar/2009/XK%20%28X150%29%20V8-4.2L/Repair%20and%20Diagnosis/Maintenance/Service%20Intervals/Normal%20Service/10000%20MI%20or%2016000%20KM/","https://charm.li/Jaguar/2009/XK%20%28X150%29%20V8-4.2L/Repair%20and%20Diagnosis/Maintenance/Service%20Intervals/Normal%20Service/150000%20MI%20or%20240000%20KM/"]});
      if(five&&y===2010)return archived(us&&!sc?{...two,cool:[150000,120],fuelFilter:[150000,120]}:two,sc?"https://charm.li/Jaguar/2010/XK%20%28X150%29%20V8-5.0L%20SC/Repair%20and%20Diagnosis/Maintenance/Service%20Intervals/Supplemental%20Service%20Items/Supplemental%20Service%20Items%20Based%20on%20Time%20or%20Mileage/Every%202%20Years/":"https://charm.li/Jaguar/2010/XK%20%28X150%29%20V8-5.0L/Parts%20and%20Labor/Maintenance/Labor%20Times/");
     }
     if(/^XF\b/.test(s)&&v8&&sc&&y===2009)return archived(three,"https://charm.li/Jaguar/2009/XF%20%28X250%29%20V8-4.2L%20SC/Repair%20and%20Diagnosis/Maintenance/Service%20Intervals/Supplemental%20Service%20Items/Supplemental%20Service%20Items%20Based%20on%20Time%20or%20Mileage/Every%203%20Years/");
     if(us&&s==="XJ"&&five&&y===2010)return archived(sc?two:three,sc?"https://charm.li/Jaguar/2010/XJ%20%28X351%29%20V8-5.0L%20SC/Repair%20and%20Diagnosis/Maintenance/Service%20Intervals/Supplemental%20Service%20Items/Supplemental%20Service%20Items%20Based%20on%20Time%20or%20Mileage/Every%202%20Years/":"https://charm.li/Jaguar/2010/XJ%20%28X351%29%20V8-5.0L/Repair%20and%20Diagnosis/Maintenance/Service%20Intervals/Supplemental%20Service%20Items/Supplemental%20Service%20Items%20Based%20on%20Time%20or%20Mileage/Every%203%20Years/");
    }else{
     if(y===2009&&/^RANGE ROVER\b/.test(s)&&!/^RANGE ROVER SPORT/.test(s)&&v8&&sc)return archived(three,"https://charm.li/Land%20Rover/2009/Range%20Rover%20%28LM%29%20V8-4.2L%20SC/Repair%20and%20Diagnosis/Maintenance/Service%20Intervals/Normal%20Service/45000%20MI%20or%2072000%20KM/");
     if(y===2011&&/^LR4\b/.test(s)&&five)return archived({visit:[miles(15000,24000),12],...three,plug:[miles(105000,168000),0],cool:[0,120],fuelFilter:[miles(150000,240000),120],at:[miles(150000,240000),120]},"https://www.jcbritish.com/Content/Service%20Intervals/LR4.pdf");
    }
  }

  // The North American smart books describe a countdown. They do not give a
  // universal oil interval. Keep the electric editions separate from petrol.
  if((us||ca)&&b==="smart"&&/^FORTWO\b/.test(s)&&(kind==="BEV"||(!kind&&/^(?:0\.9|1\.0) L/.test(engine)))){
   const book={"G2008":"owners_manual.pdf","G2009":"owners_manual.pdf","G2010":"owners_manual.pdf","G2012":"owners_manual.pdf","G2013":"owners_manual.pdf","G2014":"owners_manual.pdf","G2015":"owners_manual.pdf","G2016":"owners_manual.pdf","G2017":"smart_owners_manual.pdf","E2013":"ev_owners_manual.pdf","E2014":"ev_owners_manual.pdf","E2018":"eq_smart_owners_manual.pdf","E2015":"ev_owners_manual.pdf","E2017":"MY17%20Smart%20Fortwo%20electric.pdf"}[(kind==="BEV"?"E":"G")+y];
   if(book){
    const note=kind==="BEV"||y>=2016?"The service display shows when your next visit is due. Check the wrench symbol or the next service entry in the instrument cluster. Use the type of service shown and the maintenance booklet to see what work is due.|儀錶板的扳手符號或下次保養欄會顯示保養時間。請按顯示的保養類別，對照保養手冊查看項目。|仪表盘的扳手符号或下次保养栏会显示保养时间。请按显示的保养类别，对照保养手册查看项目。|차량 정비 화면이 다음 방문 시기를 알려 줍니다. 계기판의 스패너 표시나 다음 정비 항목을 확인하세요. 작업은 표시된 정비 유형과 정비 책자를 대조하세요.":"Around a month before service, look for the wrench symbol at start-up. The display counts down to the next visit. Use the maintenance booklet for the work due at that visit.|保養前約一個月，啟動時請留意儀錶板上的扳手符號及保養倒數。對照保養手冊查看該次項目。|保养前约一个月，启动时请留意仪表盘上的扳手符号及保养倒计时。对照保养手册查看该次项目。|정비 약 한 달 전부터 시동 시 스패너 표시를 확인하세요. 화면에 다음 방문까지 남은 기간이 표시됩니다. 해당 작업은 정비 책자를 확인하세요.";
    return found({},"https://www.mbusa.com/content/dam/mb-nafta/us/smart/manuals/"+y+"/"+book,"monitor",note);
   }
  }
  if(ca&&b==="Volvo"&&!kind&&(y===2005||y===2006)){
   const series=s.split(" ")[0];
   if(y===2005&&series==="S80")return found({plug:[96000,0]},"https://www.manualslib.com/manual/533775/Volvo-S80.html?page=176#manual","specific","Volvo lists this spark plug interval for normal use. City traffic or frequent high-speed driving may mean earlier replacement. See page 176 of the archived manual.|Volvo 將此火星塞週期列為一般使用的標準。經常在市區或高速行駛可能需要提早更換。見手冊存檔第 176 頁。|沃尔沃将此火花塞周期列为常规使用的标准。经常在市区或高速行驶可能需要提前更换。见手册存档第 176 页。|Volvo의 일반 운행 기준 점화 플러그 주기입니다. 시내 주행이나 잦은 고속 주행 시 조기 교환이 필요할 수 있습니다. 보관 설명서 176쪽을 확인하세요.");
   const reminder={
    2005:{S40:"https://www.carmanual.org/OwnersManual/volvo/2005_volvo_s40.pdf",V50:"https://manualzz.com/doc/13389182/volvo-v50-2005-car-user-manual"},
    2006:{S40:"https://www.carmanual.org/OwnersManual/volvo/2006_volvo_s40.pdf",V50:"https://manuals.plus/m/39027f32241c1be2f096db169f5bc126f1119b7816605933403c8277185a1021.pdf"}
   }[y][series];
   if(reminder)return found({},reminder,"monitor","The regular service reminder counts distance, months and engine hours since the last reset. Follow the message when it appears. The warranty booklet lists the work for each visit.|定期保養提示會計算上次重設後的里程、月數及引擎運轉時數。收到提示時請安排保養。每次保養的項目請查閱保固手冊。|定期保养提示会计算上次重置后的里程、月数及发动机运转小时数。收到提示时请安排保养。每次保养的项目请查阅保修手册。|정기 정비 알림은 마지막 초기화 후의 거리, 개월 수, 엔진 가동 시간을 계산합니다. 알림이 뜨면 따르세요. 방문별 작업은 보증 책자에 나옵니다.");
   const chart={
    2005:{V70:"https://manuals.plus/m/f99c3bde46d00735becb675883497afab850cef5d3b03c4c498df8886a51a892.pdf#page=26"},
    2006:{V70:"https://manuals.plus/m/630b3973265443c648ae677ee74fb45d72dcc46267fb5f39217d3a7f595bb864.pdf#page=23",S60:"https://www.carmanual.org/OwnersManual/volvo/2006_volvo_s60.pdf",XC90:"https://manuals.plus/m/a7dd84c8123a85bde9b5d2d621f406af68e9f8f0aaa4ab2aa891bff75ec7a7a1.pdf",S80:"https://manualzz.com/doc/9169385/volvo-s80-2006-owner-s-manual"}
   }[y][series];
   if(chart)return found({visit:[12000,12]},chart,"specific","The reminder also comes on at 750 hours of driving. Book service at the first limit reached. The warranty booklet lists what each visit includes.|行車達 750 小時亦會觸發保養提示。任一上限先到即要安排保養。每次保養的項目請查閱保固手冊。|行车达 750 小时也会触发保养提示。任一上限先到就要安排保养。每次保养的项目请查阅保修手册。|운행 시간이 750시간이 되어도 알림이 뜹니다. 먼저 도달하는 한도에 맞춰 정비를 예약하세요. 방문별 항목은 보증 책자를 확인하세요.");
  }
  // Volvo Mexico lists the service visits only up through 60,000 km, no implied repeat.
  if(c==="MX"&&b==="Volvo"&&[2025,2026].includes(y)){
   const electric=kind==="BEV"&&["EC40","EX40","EX90","EX30"].includes(s);
   const mild=kind==="HEV"&&/^2\.0 L/.test(engine)&&["XC60","XC90"].includes(s);
   if(electric||mild){
    const table="https://www.volvocars.com/mx/l/mantenimiento/precios-de-servicio/";
    const kms=electric?[30000,60000]:[15000,30000,45000,60000];
    const extra=s==="XC90"?"https://www.volvocars.com/mx/support/car/xc90/23w46/article/47d2c97fd33effd3c0a8cc3718c999b7-cf578f17ce837790c0a8b04a1abf9aaa-8664b2fa77a7e089c0a8296870d1a409/47d2c97fd33effd3c0a8cc3718c999b7-5c34e51e554e050ec0a8b09759a1bda7-8664b2fa77a7e089c0a8296870d1a409/0ed816eed33d98cac0a8cc377bc12bc7-6bfdac4b4abcdd12c0a8b08066d6eafa-8664b2fa77a7e089c0a8296870d1a409/":"https://www.volvocars.com/mx/support/car/"+s.toLowerCase()+"/";
    const version=({EX302025:"24w17",EC402025:"24w46",EX402025:"2025",EC402026:"25w46",EX402026:"25w17",EX902026:"25w46"})[s+y];
    const source=version?"https://www.volvocars.com/mx/support/car/"+s.toLowerCase()+"/"+version+"/article/47d2c97fd33effd3c0a8cc3718c999b7-e1fce96acdfd4ac1c0a8b04a2efd5bbc-8664b2fa77a7e089c0a8296870d1a409/47d2c97fd33effd3c0a8cc3718c999b7-78dc049ace167626c0a8b04a76a3614f-8664b2fa77a7e089c0a8296870d1a409/":extra;
    const note=s==="XC90"?"Volvo Mexico lists these distances for the XC90 B6 mild hybrid. Check the B6 designation and follow any earlier time limit or dashboard message. See the service booklet for later visits.|Volvo 墨西哥列明這些里數適用於 XC90 B6 輕混能版。請確認 B6 型號，並遵循較早的時間期限或儀錶提示。後續保養請查閱手冊。|沃尔沃墨西哥列明这些里程适用于 XC90 B6 轻混版。请确认 B6 型号，并遵循较早的时间期限或仪表提示。后续保养请查阅手册。|Volvo Mexico가 XC90 B6 마일드 하이브리드에 제시한 거리입니다. B6 표기를 확인하고 더 이른 기간 한도나 계기판 알림을 따르세요. 이후 일정은 정비 책자를 확인하세요.":
      "Volvo Mexico lists scheduled visits through 60,000 km. Follow an earlier reminder on the vehicle status screen. See your service booklet for time limits, individual items and later visits.|Volvo 墨西哥列出首 60,000 公里的保養里數。如車況畫面提早提示，請按提示保養。時間限制、具體項目及後續保養請查閱手冊。|沃尔沃墨西哥列出前 60,000 公里的保养里程。如车况界面提前提示，请按提示保养。时间限制、具体项目及后续保养请查阅手册。|Volvo Mexico의 정기 정비표는 60,000km까지입니다. 차량 상태 화면의 조기 알림을 따르세요. 기간 한도와 개별 항목, 이후 방문은 정비 책자를 확인하세요.";
    return found({visit:[kms[0],0]},table,"specific",note,{marks:{visit:kms.map(k=>[k,0])},sources:[table,source]});
   }
  }

  if(us&&b==="Saab"&&!kind){
    if((y===2011||y===2012)&&/^9-3X?\b/.test(s)&&engine.startsWith("2.0 L")){
      const limits={oil:[0,12],cabin:[20000,24],brakeFluid:[0,48]};
      if(y===2011){
        limits.air=[40000,48];
        limits.plug=[80000,96];
      }
      if(r.gear==="Automatic (S6)"||y===2011&&r.gear==="Automatic (S5)")limits.at=[60000,72];
      return found(limits,"https://saabwisonline.com/9-3-9440/"+y+"/1-service/saab-service-us-ca/service/annual-service","specific","Use Saab’s service message if it comes on before the annual visit. The cabin filter service also includes clearing its drain. See the US and Canada annual checklist for engine-specific items.|如 Saab 提早顯示保養提示，請提前保養。更換車廂濾網時也要清理排水管。引擎專屬項目請查閱美加年度保養表。|如 Saab 提前显示保养提示，请提前保养。更换空调滤芯时也要清理排水管。发动机专属项目请查阅美加年度保养表。|연간 방문 전에 Saab 정비 알림이 뜨면 알림을 따르세요. 실내 공기 필터 정비에는 배수구 청소도 포함됩니다. 엔진별 작업은 미국·캐나다 연간 점검표를 확인하세요.");
    }
    if(y===2011&&/^9-5 SEDAN/.test(s)&&/^(2\.0|2\.8) L/.test(engine))return found({oil:[10000,12],plug:engine.startsWith("2.8 L")?[80000,96]:[100000,120],...(/^Automatic/.test(r.gear)?{at:[80000,72]}:{})},"https://saabwisonline.com/9-5-9650/2011/1-service/service-us-ca/service/saab-9-5-service-plan-us-ca","specific","This is the maximum time or distance between visits. Follow any earlier oil life message. Use the 9-5 service plan for the work at each visit.|這是兩次保養之間的最長時間或里程。機油壽命提示若提早出現，請依提示保養。各次項目請查閱 9-5 保養表。|这是两次保养之间的最长时间或里程。机油寿命提示若提前出现，请依提示保养。各次项目请查阅 9-5 保养表。|정비 간 최대 기간 또는 거리입니다. 오일 수명 알림이 더 이르면 그에 따르세요. 방문별 작업은 9-5 정비 계획을 확인하세요.",{sources:["https://saabwisonline.com/9-5-9650/2011/1-service/service-us-ca/service/saab-9-5-service-plan-us-ca","https://saabnet.ee/el/Owners_Manual-2011_Saab_9-5.pdf"]});
  }  if((us||ca)&&b==="Mercedes-Benz"){
    const indicator="Check the maintenance indicator in the instrument cluster for the next service. The service booklet lists the work for each visit and may set earlier limits for individual items.|在儀錶板查看下次保養提示。請查閱保養手冊列出的工作，部分項目可能有較早的期限。|在仪表盘查看下次保养提示。请查阅保养手册列出的工作，部分项目可能有较早的期限。|다음 정비는 계기판의 정비 표시를 확인하세요. 정비 책자에는 방문별 작업과 일부 항목의 더 이른 한도가 나올 수 있습니다.";
    const assist="Look for ASSYST PLUS in the Service menu. Use the remaining time or distance displayed for the next visit. Check the service booklet for separate fluid or filter deadlines.|請在保養選單查看 ASSYST PLUS，按顯示的剩餘時間或里程安排下次保養。油液及濾芯的個別期限請查閱保養手冊。|请在保养菜单查看 ASSYST PLUS，按显示的剩余时间或里程安排下次保养。油液及滤芯的单独期限请查阅保养手册。|정비 메뉴의 ASSYST PLUS에서 다음 방문까지 남은 기간이나 거리를 확인하세요. 오일·액류나 필터의 별도 기한은 정비 책자를 확인하세요.";
    if(us&&y===2024&&/^EQB\b/.test(s)&&ev)return found({},"https://www.mbusa.com/content/dam/mb-nafta/us/owners/manuals/2024/2024-owners-manuals/MY24_EQB%20Owners%20Manual.pdf#page=300","monitor",assist);
    if(!kind&&((us&&/^ML(350|500)$/.test(s))||(ca&&/^ML (350|500)$/.test(s)))&&y===2005)return found({},"https://www.mbusa.com/vcm/MB/DigitalAssets/pdfmb/ownersmanual/2005_ml350_ml500.pdf","monitor",indicator);
    if(us&&y===2007&&/^(G500|G55 AMG)$/.test(s))return found({},"https://www.mbusa.com/vcm/MB/DigitalAssets/pdfmb/ownersmanual/2007_gclass.pdf","monitor",indicator);
    if(!kind&&(us&&/^(?:AMG G6[35]|G63 AMG)$/.test(s)||ca&&y===2018&&/^(?:AMG G 6[35]|G 550)$/.test(s))){
      const handbook={2014:"https://www.mbusa.com/content/dam/mb-nafta/us/owners/manuals/2014/operators/MY14_G-Class_Operator.pdf",2015:"https://www.mbusa.com/content/dam/mb-nafta/us/owners/manuals/2015/operators/MY15_G-Class_Operator.pdf",2016:"https://www.mbusa.com/content/dam/mb-nafta/us/owners/manuals/2016/operators/MY16_G-Class_Operator.pdf",2017:"https://www.mbusa.com/content/dam/mb-nafta/us/owners/manuals/2017/operators/MY17_G-Class_Operator.pdf",2018:"https://www.mbusa.com/content/dam/mb-nafta/us/owners/manuals/2018/operators/MY18_G-Class_Operator.pdf"}[y];
      if(handbook)return found({},handbook,"monitor",indicator);
    }
    if(y===2021&&s==="AMG GT BLACK SERIES"&&us)return found({},"https://www.mbusa.com/content/dam/mb-nafta/us/owners/manuals/2021/Operators/MY21_AMG_GT_BS_Copue_Omanual.pdf#page=259","monitor",assist);
    if(y===2021&&ca&&/^AMG GT (?:BLACK SERIES|C|R) (?:COUPE|ROADSTER)$/.test(s))return found({},"https://www.mercedes-benz.ca/content/dam/mb-nafta/ca/owners/operators-manual/2023/SB_MY21-23_PC%20except%20463_ENG_2135842421_ALL.pdf","monitor",assist);
  }

  // Porsche Cars North America. 996, 997.2, 981/991.1, E1/E2 and 970.
  if((ca||us)&&b==="Porsche"&&y>=2005&&y<=2016&&!ev){
    const source={
      "gen996": "https://pictures.dealer.com/porscheofarlington/a4593ca00a0e09a7404529c2591a65d1.pdf",
      "sport15": "https://di-uploads-pod15.s3.us-east-1.amazonaws.com/porschecharleston/uploads/2022/04/WKD-902-05-23-15_GuW15Spo_9X1_23B_low-res.pdf",
      "sport16": "https://di-uploads-pod15.s3.us-east-1.amazonaws.com/porschecharleston/uploads/2022/04/16_GuW_Sportwagen_9x1_23_B_WKD-902-05-23-16_KW22.15_LowRes.pdf",
      "pan16": "https://di-uploads-pod15.s3.us-east-1.amazonaws.com/porschecharleston/uploads/2022/04/16_Panamera_970II_GuW_21_WKD-901-01-23-16_KW22.15-44.15_B_LowRes.pdf",
      "pan14spec": "https://newsroom.porsche.com/dam/jcr%3Aad6534c5-76ae-4458-b2e0-5b8525d22e74/2014_Panamera_Spec_Sheet_All_Variants.pdf.PDF",
      "gts997": "https://newsroom.porsche.com/dam/jcr%3A928354fb-31e2-4b4c-af93-2c22d6de07b4/US%20911%20Carrera%20and%20Carrera%20GTS%20Press%20Kit.pdf",
      "trans": "https://newsroom.porsche.com/en_US/2022/products/porsche-classic-restoration-challenge-2022-entries-29805.html",
      "diesel": "https://pictures.dealer.com/porscheofarlington/a5425ab90a0e09a7404529c2c7546caf.pdf",
      "gen997": "https://pictures.dealer.com/porscheofarlington/a46fd4420a0e09a7404529c250dcf63c.pdf",
      "gts991": "https://pictures.dealer.com/porscheofarlington/a4f96c8e0a0e09a7404529c2e23c75d5.pdf",
      "box981": "https://pictures.dealer.com/porscheofarlington/a492b2460a0e09a7404529c257ec758d.pdf",
      "cay09": "https://pictures.dealer.com/porscheofarlington/a54c248e0a0e09a7404529c2e503b81a.pdf",
      "cay10": "https://pictures.dealer.com/porscheofarlington/a545cdc60a0e09a7404529c2f4a423e0.pdf",
      "pan14": "https://pictures.dealer.com/porscheofarlington/a4de116a0a0e09a7404529c2d51584d4.pdf",
      "gen997b": "https://pictures.dealer.com/porscheofarlington/a4fd617e0a0e09a7404529c2f6b47d52.pdf",
      "cay14": "https://houseautogroup.com/wp-content/uploads/2013-958.1-Cayenne-Maintenance-Checklist.pdf",
      "cay08": "https://houseautogroup.com/wp-content/uploads/2008-957-Cayenne-Minor-Maintenance-Checklist.pdf",
      "gt07": "https://pictures.dealer.com/porscheofarlington/a53cba4d0a0e09a7404529c2fd74a6c1.pdf",
      "gt10": "https://pictures.dealer.com/porscheofarlington/a53de24a0a0e09a7404529c20b984644.pdf"
    };
    const atLimit=(mi,km,months=0)=>[(us?mi:km)*1000,months];
    const gearbox=interval=>/^(M\d|Manual )/i.test(r.gear)?{mt:interval}:/^A/i.test(r.gear)?{at:interval}:{};
    const standard="Selected Porsche maintenance items. Follow any earlier service alert and check the booklet for additional work, especially after track use.|以下為保時捷的部分保養項目。請留意較早的保養提示，並查閱手冊中的額外項目，特別是賽道行駛後。|以下为保时捷的部分保养项目。请留意较早的保养提示，并查阅手册中的额外项目，特别是赛道行驶后。|Porsche의 주요 정비 항목입니다. 조기 정비 알림을 따르고 특히 트랙 주행 후에는 책자에서 추가 작업을 확인하세요.";
    const list=(id,data,also,note=standard)=>found({brakeFluid:[0,24],...data},source[id],"specific",note,{sources:[source[id],source[also],guide].filter(Boolean)});
    const l=parseFloat(engine),oil=atLimit(10,15,12),plug=atLimit(40,60,48),short=atLimit(30,45,48),drive=atLimit(120,180,144),long=atLimit(160,240,192),air=atLimit(80,120,48);
    if(y===2005&&!kind&&l===3.6&&/^(?:CARRERA (?:2|4 ?S?)(?: ?CABRIOLET| ?COUPE)?(?: KIT)?|TARGA(?: KIT)?|911 TURBO(?: CABRIOLET)?(?: S| KIT)?|TURBO 4 911 (?:TURBO(?: CAB S)?|CAB(?: KIT)?|KIT|S))$/.test(s)){
      // Both US 3.6 RWD body styles can be indistinguishable across the 996/997 transition.
      if(/^CARRERA 2 (CABRIOLET|COUPE)$/.test(s))return list("gen996",{},"gen997",
        "Both 996 and 997 Carrera schedules call for a brake fluid change every two years. Check the generation in your booklet for the oil and mileage limits, which differ.|996 和 997 Carrera 均需每兩年更換煞車油。機油及里數週期不同，請查閱手冊確認車型代號。|996 和 997 Carrera 均需每两年更换制动液。机油及里程周期不同，请查阅手册确认车型代号。|996과 997 Carrera 모두 브레이크액을 2년마다 교환합니다. 오일과 주행거리 한도는 세대마다 다르므로 책자에서 세대를 확인하세요.");
      const minor=atLimit(15,24),major=atLimit(30,48),gear=atLimit(90,144);
      return list("gen996",{visit:minor,cabin:minor,air:major,belt:atLimit(60,96),fuelFilter:atLimit(60,96),...gearbox(gear)},null,
        "For the 996, minor and major visits alternate. Change the oil at both and the oil filter at the major visit. Below 9,000 miles a year, Porsche also lists an annual inspection and a two-year limit for oil and filter.|996 的小保養及大保養交替進行。每次更換機油，大保養時更換油隔。每年少於 9,000 英里亦需每年檢查，機油及油隔最遲每兩年更換。|996 的小保养及大保养交替进行。每次更换机油，大保养时更换机滤。每年少于 9,000 英里也需每年检查，机油及机滤最迟每两年更换。|996은 기본 정비와 주요 정비가 번갈아 진행됩니다. 오일은 두 정비 때 모두, 오일 필터는 주요 정비 때 교환하세요. 연간 9,000마일 미만이면 Porsche는 연 1회 점검과 오일 및 필터의 2년 한도도 지정합니다.");
    }
    if(!kind&&l===4.8&&(s==="CAYENNE TURBO KIT"&&(y===2009||y===2010)||s==="CAYENNE TRANSSIBERIA"&&y===2010)){
      const kit=s.includes("KIT");
      return list(y===2009?"cay09":"cay10",{oil,air,plug:kit?short:plug,frontDiff:long,rearDiff:long,transfer:long,...gearbox(long)},kit?null:"trans");
    }
    // PCNA's checklist index maps the early printings of FA to MY07–08, FC to MY10–12,
    // JH to MY13–14 and KJ to MY14–16. The 4.0 GT3 RS has its own FE/FF forms.
    if(!kind&&/^911 GT3(?: ?RS)?$/.test(s)&&/^(M6|Manual 6-spd)$/.test(r.gear)&&
      ((y===2007||y===2008)&&l===3.6||(y>=2010&&y<=2011)&&l===3.8)){
      const gt={plug:atLimit(24,40,48),mt:atLimit(96,160,144)};
      if(y<=2008)gt.belt=gt.fuelFilter=atLimit(48,80,72);
      return list(y<=2008?"gt07":"gt10",gt);
    }
    if(y===2008&&s==="CAYENNE GTS"&&l===4.8&&!kind){
      const v8=atLimit(144,240,192);
      return list("cay08",{air:atLimit(72,120,48),frontDiff:v8,rearDiff:v8,transfer:v8,...gearbox(v8)});
    }
    if(y===2014&&(s==="CAYENNE"&&l===3.6&&!kind||/^CAYENNE (?:S|TURBO(?: S)?|GTS)$/.test(s)&&l===4.8&&!kind||s==="CAYENNE S HYBRID"&&l===3&&kind==="HEV"||/^CAYENNE DIESEL(?: \(MODIFIED\))?$/.test(s)&&l===3&&kind==="Diesel")){
      const q={frontDiff:long,rearDiff:long,...gearbox(long)};
      if(kind||s==="CAYENNE")q.transfer=long;
      if(kind==="Diesel"){
        q.air=atLimit(60,90,72);
        if(us)q.oil=[5000,12];
      }else{
        q.oil=oil;
        q.air=air;
        if(s!=="CAYENNE GTS")q.plug=s.includes("TURBO")?short:plug;
      }
      return list("cay14",q);
    }
    if(ca&&kind==="Diesel"&&(y===2015||y===2016)&&s==="CAYENNE DIESEL (MODIFIED)"&&l===3)
      return list("diesel",{air:atLimit(60,90,72),frontDiff:long,rearDiff:long,transfer:long,...gearbox(long)},null,
        "This list covers the air filter, brake fluid and driveline. The diesel oil interval marked USA only does not apply here. Follow your Canadian diesel supplement and any updated instructions for the vehicle.|此清單涵蓋空氣濾芯、煞車油及傳動系統。標明僅適用於美國的柴油引擎換油週期不適用，請依加拿大柴油版補充手冊及車輛最新指示。|此清单涵盖空气滤芯、制动液及传动系统。标明仅适用于美国的柴油发动机换油周期不适用，请依加拿大柴油版补充手册及车辆最新指示。|에어 필터, 브레이크액 및 구동 계통 항목입니다. 미국 전용으로 표시된 디젤 오일 주기는 적용되지 않습니다. 캐나다 디젤 추가 안내서와 차량별 최신 지침을 따르세요.");
    if(!kind){
      const gen997=y>=2011&&y<=2012&&/^911 (?:C4 )?GTS(?: 4)?(?: CABRIOLET)?$/.test(s)&&l===3.8;
      const gen991=y>=2015&&/^911 (?:CARRERA(?: 4)?|TARGA 4) GTS(?: CABRIOLET)?$/.test(s)&&l===3.8;
      const gen981=y>=2015&&/^(?:BOXSTER|CAYMAN) GTS$/.test(s)&&l===3.4;
      if(gen997||gen991||gen981){
        const q={oil,plug,belt:atLimit(60,90,72),...gearbox(drive)};
        return list(gen997?"gen997b":gen991?"gts991":"box981",q,gen997?"gts997":y===2015?"sport15":"sport16");
      }
      if(y===2016&&s==="BOXSTER SPYDER"&&l===3.8&&/^(M6|Manual 6-spd)$/.test(r.gear))
        return list("box981",{oil,plug,belt:atLimit(60,90,72),mt:drive},"sport16");
      if(us&&y===2016&&l===3.8&&s==="CAYMAN GT4")
        return list("sport16",{oil:[12000,12],plug:[40000,48],belt:[48000,72],air:[48000,72]});
    }
    if(y>=2014&&/^PANAMERA\b/.test(s)){
      const base=!kind&&l===3.6&&/^PANAMERA(?: 4)?$/.test(s);
      const v8=!kind&&l===4.8&&/^PANAMERA (GTS|TURBO(?: S)?(?: EXECUTIVE)?)$/.test(s);
      const v6t=!kind&&l===3&&/^PANAMERA (?:4?S|4S EXECUTIVE)$/.test(s);
      const phev=kind==="PHEV"&&l===3&&s==="PANAMERA S E-HYBRID";
      if(y===2016&&us&&(base||v8||v6t||phev)){
        const q={air,rearDiff:drive,plug:base||s.endsWith("GTS")||phev?plug:short};
        if(phev)return list("pan16",{...q,at:long},null,
          "The S E-Hybrid display tells you when to change engine oil and filter. Its automatic transmission has a separate fluid and filter interval.|S E-Hybrid 的儀表會提示何時更換機油及油隔。自動變速箱油及濾芯另有週期。|S E-Hybrid 的仪表会提示何时更换机油及机滤。自动变速箱油及滤芯另有周期。|S E-Hybrid 화면에서 엔진 오일과 필터 교환 시기를 알려 줍니다. 자동 변속기 오일과 필터는 별도의 교환 주기가 있습니다.");
        return list("pan16",{...q,oil,at:[60000,48]});
      }
      // The 970.2 S and 4S use the 3.0 twin turbo. The older 970.1 S interval differs.
      // The KJ sheet and 2016 booklet differ on PDK timing; use the latter only for its year/market.
      if(base||v8||v6t||phev){
        const q={air,rearDiff:drive};
        if(!phev)q.oil=oil;
        if(!s.endsWith("GTS"))q.plug=base||phev?plug:short;
        if(y===2014&&!phev&&!s.endsWith("GTS"))q.at=atLimit(60,90,72);
        return list("pan14",q,y===2014?"pan14spec":null);
      }
    }
  }

  if(ca&&b==="Porsche"&&y===2025&&!kind&&parseFloat(engine)===4&&/6 cyl/i.test(engine)){
   const page={"718 BOXSTER GTS":"https://www.porsche.com/canada/en/models/718/718-models/718-boxster-gts-4/","718 CAYMAN GTS":"https://www.porsche.com/canada/en/models/718/718-models/718-cayman-gts-4/","718 GT4 RS":"https://www.porsche.com/canada/en/models/718/718-cayman-gt4-rs/718-cayman-gt4-rs/","718 SPYDER RS":"https://www.porsche.com/canada/en/models/718/718-spyder-rs/718-spyder-rs/"}[s];
   if(page)return found({visit:[15000,12]},page,"specific","Porsche Canada lists the main service at 15,000 km or one year, whichever comes first. Follow any earlier reminder and check the maintenance booklet for work specific to your car and how you drive it.|加拿大保時捷列出的主要保養週期為每 15,000 公里或一年，以先到者為準。如車上提早發出提示，請按提示保養，並查閱保養手冊了解適用於車型和駕駛方式的項目。|加拿大保时捷列出的主要保养周期为每 15,000 公里或一年，以先到者为准。若车辆提前发出提示，请按提示保养，并查阅保养手册了解适用于车型和驾驶方式的项目。|Porsche Canada는 15,000km 또는 1년 중 먼저 도달할 때 주요 정비를 지정합니다. 더 이른 알림을 따르고 차량과 운행 방식별 작업은 정비 책자를 확인하세요.");
  }
  if((ca||us)&&b==="Bentley"&&!kind){
   const litres=parseFloat(engine);
   if(s==="CONTINENTAL GT"&&y>=2005&&y<=2010&&litres===6&&/12 cyl/i.test(engine)&&/^(AS6|Automatic \(S6\))$/.test(r.gear)){
    const book="https://www.slideshare.net/slideshow/bentley-continental-gt-2004-fuse-manualpdf/267403700",workshop="https://www.scribd.com/document/561917345/D3E8034EED3-Maintenance",index="https://bentleymotors-us.erwin-store.com/erwin/showArticleProperties.do?articleId=165857";
    return found({oil:[us?10000:16000,12],cabin:[us?10000:16000,12],brakeFluid:[us?20000:32000,24],air:[us?40000:64000,48],plug:[us?40000:64000,48]},book,"specific","Bentley’s first-generation Continental GT handbook lists an oil and filter change at every A service and a brake fluid change at each B service. Check the original service book for the first running-in visit and the other checks on each visit.|賓利第一代 Continental GT 手冊列明，每次 A 保養更換機油和機油濾芯，每次 B 保養更換煞車油。磨合期首次保養及其他檢查項目請查閱原車保養手冊。|宾利第一代 Continental GT 手册列明，每次 A 保养更换机油和机油滤芯，每次 B 保养更换刹车油。磨合期首次保养及其他检查项目请查阅原车保养手册。|Bentley 1세대 Continental GT 설명서는 A 정비 때마다 오일과 필터, B 정비 때마다 브레이크액 교환을 지정합니다. 최초 길들이기 정비와 방문별 기타 점검은 원본 정비 책자를 확인하세요.",{sources:[book,workshop,index,guide].filter(Boolean)});
   }
   if((litres===6.7||litres===6.8)&&/8 cyl/i.test(engine)){
    const page=y>=2007&&y<=2009&&/^ARNAGE(?: RL| LWB)?$/.test(s)?"https://www.auto-brochures.com/makes/Bentley/arnage/Bentley_int%20Arnage_2007.pdf":y>=2007&&y<=2009&&s==="AZURE"?"https://www.auto-brochures.com/makes/Bentley/azure/Bentley_int%20Azure_2007.pdf":y>=2009&&y<=2010&&s==="BROOKLANDS"?"https://www.auto-brochures.com/makes/Bentley/brookland/Bentley_int%20Brookland_2007.pdf":"";
    if(page)return found({visit:[us?10000:16093,12]},page,"specific","Bentley’s international model brochure lists a service every 10,000 miles or 12 months. The kilometre figure is approximate. Check your service book for any local differences and the work due at each visit.|賓利國際版車型資料列明，每 10,000 英里或 12 個月保養一次。公里數為換算約數。請查閱原車保養手冊，核對當地要求及每次保養的項目。|宾利国际版车型资料列明，每 10,000 英里或 12 个月保养一次。公里数为换算约数。请查阅原车保养手册，核对当地要求及每次保养的项目。|Bentley의 국제 모델 안내서는 10,000마일 또는 12개월마다 정비를 지정합니다. km 수치는 근삿값입니다. 지역별 차이와 방문별 작업은 정비 책자를 확인하세요.");
   }
  }
    // North American Passport to Service, maintenance checklist. Run before general USA instrument advice.
  if((ca||us)&&b==="Jaguar"&&!kind&&(y===2022||y===2023)){
   const ft=/^F-TYPE\b/.test(s)&&/^5\.0 L.*8 cyl/.test(engine),xf=y===2022&&/^XF P(250|300)\b/.test(s)&&/^2\.0 L.*4 cyl/.test(engine);
   if(ft||xf){
    const doc=xf?"https://manual.dot.report/jaguar/xf/2022-jaguar-xf-passport-to-service-owners-manual/":y===2023?"https://manual.dot.report/?p=39844":"https://manual.dot.report/jaguar/f-type/2022-jaguar-f-type-passport-to-service-owners-manual/";
    const awd=r.drive==="AWD"||/\bAWD\b/.test(s);
    const uneven=ft&&ca&&y===2022;
    const d=xf?(ca?34000:21000):(ca?26000:16000);
    const m=xf?24:12;
    const clock=n=>[uneven?[0,26000,51000,77000,103000,129000,154000,180000,206000,232000,257000][n]:d*n,m*n];
    const first=n=>[...clock(n),0,0];
    const rules={oil:uneven?first(1):clock(1),air:clock(xf?2:4),cabin:uneven?first(2):clock(xf?1:2),plug:first(xf?3:6),at:first(xf?5:9),cool:first(xf?5:10)};
    if(!xf)rules.brakeFluid=uneven?first(2):clock(2);
    if(awd){
     rules.transfer=xf?first(5):uneven?first(3):clock(3);
     rules.frontDiff=first(xf?5:9);
    }
    const note=uneven?"For the 2022 F-TYPE, change oil every year or at 26, 51, 77, 103, 129, 154, 180, 206, 232 and 257 thousand km. Replace the cabin filter and brake fluid every second visit, and AWD transfer oil every third. For severe use, Jaguar says to halve the intervals.|2022 年款 F-TYPE 每年或在 2.6、5.1、7.7、10.3、12.9、15.4、18、20.6、23.2 及 25.7 萬公里換機油。每兩次保養換冷氣濾芯及煞車油，四輪驅動車每三次換分動箱油。嚴苛使用時，Jaguar 指示將週期減半。|2022 年款 F-TYPE 每年或在 2.6、5.1、7.7、10.3、12.9、15.4、18、20.6、23.2 及 25.7 万公里换机油。每两次保养换空调滤芯及制动液，四轮驱动车每三次换分动箱油。严苛使用时，捷豹指示将周期减半。|2022년형 F-TYPE 오일은 매년 또는 26·51·77·103·129·154·180·206·232·257천 km에 교환하세요. 실내 공기 필터와 브레이크액은 정비 두 번마다, AWD 트랜스퍼 오일은 세 번마다 교환합니다. 가혹 조건에서는 Jaguar 지침에 따라 주기를 절반으로 줄이세요.":
     xf?"The 2022 XF checklist also lists brake fluid at visits 1, 2, 4 and 5. Transmission service includes the filter. For severe use such as frequent short trips, Jaguar says to halve the intervals. Follow an earlier dashboard reminder.|2022 年款 XF 另列第 1、2、4、5 次保養更換煞車油，變速箱保養包括濾芯。嚴苛使用（例如經常短途駕駛）時，Jaguar 指示將週期減半。若儀錶較早提示，請依照提示。|2022 年款 XF 另列第 1、2、4、5 次保养更换制动液，变速箱保养包括滤芯。严苛使用（例如经常短途驾驶）时，捷豹指示将周期减半。若仪表较早提示，请按照提示。|2022년형 XF 점검표에는 1·2·4·5회 차에 브레이크액도 있습니다. 변속기 정비에 필터가 포함됩니다. 잦은 단거리 주행 등 가혹 조건에서는 Jaguar 지침에 따라 주기를 절반으로 줄이세요. 더 이른 계기판 알림을 따르세요.":
     y===2022?"The 2022 F-TYPE checklist includes a filter with transmission fluid. For severe use such as frequent short trips, Jaguar says to halve the intervals. Follow an earlier service reminder.|2022 年款 F-TYPE 更換變速箱油時也需更換濾芯。嚴苛使用（例如經常短途駕駛）時，Jaguar 指示將週期減半。若儀錶較早提示，請依照提示。|2022 年款 F-TYPE 更换变速箱油时也需更换滤芯。严苛使用（例如经常短途驾驶）时，捷豹指示将周期减半。若仪表较早提示，请按照提示。|2022년형 F-TYPE은 변속기 오일과 함께 필터도 교환합니다. 잦은 단거리 주행 등 가혹 조건에서는 Jaguar 지침에 따라 주기를 절반으로 줄이세요. 더 이른 알림을 따르세요.":
     "The 2023 F-TYPE checklist includes the transmission filter with the fluid. Follow any earlier reminder. Heavy use may call for earlier work that the dashboard does not show.|2023 年款 F-TYPE 更換變速箱油時也需更換濾芯。若儀錶較早提示，請依照提示。嚴苛使用時可能需要提早保養，儀錶未必顯示。|2023 年款 F-TYPE 更换变速箱油时也需更换滤芯。若仪表较早提示，请按照提示。严苛使用时可能需要提早保养，仪表未必显示。|2023년형 F-TYPE은 변속기 오일과 함께 필터도 교환합니다. 더 이른 알림을 따르세요. 가혹 조건에서는 계기판에 표시되지 않는 조기 정비가 필요할 수 있습니다.";
    const marks={};
    // The Canadian F-Type's rounded distances differ from visit to visit.
    if(uneven){
     const atVisits=(...positions)=>positions.map(clock);
     Object.assign(marks,{oil:atVisits(1,2,3,4,5,6,7,8,9,10),air:atVisits(4,8),cabin:atVisits(2,4,6,8,10),brakeFluid:atVisits(2,4,6,8,10)});
     if(awd)marks.transfer=atVisits(3,6,9);
    }
    return found(rules,doc,"specific",note,{marks});
   }
  }
  // Jaguar USA directs owners to the dashboard and the local Passport to Service.
  // The year-specific launch materials establish applicability. No coverage term is a service interval.
  if(us&&b==="Jaguar"&&y>=2019&&y<=2026){
   const name=s.split(" ")[0],litres=parseFloat(engine);
   const vehicle=name==="E-PACE"&&y<=2024&&litres===2||
    name==="F-PACE"&&[2,3,5].includes(litres)||
    name==="F-TYPE"&&y<=2024&&(litres===5||y<=2021&&[2,3].includes(litres))||
    name==="XE"&&(y===2019&&[2,3,5].includes(litres)||y===2020&&litres===2)||
    name==="XF"&&y<=2024&&(litres===2||y<=2020&&litres===3)||
    (name==="XJ"||name==="XJL")&&y===2019&&[3,5].includes(litres);
   const electric=name==="I-PACE"&&ev&&[2020,2023,2024].includes(y);
   if(electric||vehicle&&!ev&&(!kind||kind==="Diesel"&&y===2019&&litres===2&&["F-PACE","XE","XF"].includes(name)||kind==="HEV"&&y>=2021&&(name==="E-PACE"&&y<=2022||name==="F-PACE"&&litres===3))){
    const service="https://www.jaguar.com/en-us/jdx/ownership/service-warranties/servicing.html";
    const yearDoc=y===2019&&/^XJ/.test(name)?"https://media.jlr.com/jaguar/en-us/news/2018/10/technical-press-kit-2019-jaguar-xj":y<=2020?"https://media.jlr.com/corporate/en-us/news/2019/10/whats-new-jaguar-2019-2020-model-year-highlights":y===2021?"https://media.jlr.com/archive-jaguar/en-us/news/2020/10/jaguar-updates-2021-model-lineup-meet-evolving-us-market-demands":y===2022?"https://media.jlr.com/corporate/en-us/news/2021/06/2022-jaguar-f-type-lineup-doubles-down-thrill-supercharged-v8":y===2023?"https://media.jlr.com/jaguar/en-us/news/2022/08/whats-new-jaguar-2023-model-year-highlights":y===2024?"https://media.jlr.com/archive-jaguar/en-us/news/2023/06/whats-new-jaguar-2024-model-year-highlights":"https://www.jaguar.com/en-us/jdx/comparison-tool/index.html";
    return found({},service,"monitor","Jaguar USA uses a service indicator to tell you when to book maintenance. Follow the dashboard message and the mileage or time limits in your U.S. Passport to Service, whichever comes first. The booklet lists the work due at each visit.|美國 Jaguar 的保養提示會告訴您何時預約保養。請依照儀錶提示或美國版《Passport to Service》的里程或時間上限，以先到者為準。手冊列出每次所需的項目。|美国捷豹的保养提示会告诉您何时预约保养。请按照仪表提示或美国版《Passport to Service》的里程或时间上限，以先到者为准。手册列出每次所需的项目。|Jaguar USA는 차량 정비 표시로 예약 시기를 알립니다. 계기판 메시지 또는 미국 Passport to Service의 주행거리와 기간 한도 중 먼저 도달하는 기준을 따르세요. 방문별 작업은 책자에 나옵니다.",{sources:[service,yearDoc,y>=2025?"https://www.jaguar.com/en-us/jdx/ownership/your-next-jaguar/index.html":"",guide].filter(Boolean)});
   }
  }
  // Market editions printed by Jaguar Canada. MY17 is in the colophons, not the archive dates.
  if(ca&&b==="Jaguar"&&!kind){
    const litres=parseFloat(engine);
    const recurring=y===2017&&/^XJ(?:L|R)?\b/.test(s)&&[3,5].includes(litres)?"https://manuals.plus/m/a7e70bf05cbc884e3a7d80a2232b60813c1848991a955a6379ad900fa88918f2":y===2017&&/^XE 35T\b/.test(s)&&litres===3?"https://manualzz.com/doc/28216026/jaguar-xe-sedan-manual":y===2018&&/^F-TYPE\b/.test(s)&&[2,3,5].includes(litres)?"https://autocatalogarchive.com/wp-content/uploads/2017/05/Jaguar-F-Type-2018-CA.pdf":"";
    if(recurring)return found({visit:[26000,12]},recurring,"specific","For "+y+" models, Jaguar Canada lists a service reminder every 26,000 km or 12 months. Follow an earlier dashboard message and check the Canadian Passport to Service for the work due at each visit.|Jaguar 加拿大為 "+y+" 年款列出的保養提示週期為每 26,000 公里或 12 個月。若儀錶提早提示，請依照提示保養。各次保養項目請查閱加拿大版《Passport to Service》。|捷豹加拿大为 "+y+" 年款列出的保养提示周期为每 26,000 公里或 12 个月。若仪表提前提示，请按照提示保养。各次保养项目请查阅加拿大版《Passport to Service》。|Jaguar Canada는 "+y+"년형의 정비 주기를 26,000km 또는 12개월로 안내합니다. 차량 알림이 더 이르면 그에 따르고 방문별 작업은 캐나다 Passport to Service를 확인하세요.");
    if(y===2017&&/^XF 35T\b/.test(s)&&litres===3)return found({visit:[26000,12,0,0]},"https://autocatalogarchive.com/wp-content/uploads/2017/05/Jaguar-XF-2016-CA.pdf","specific","Jaguar Canada lists the first scheduled visit for the 2017 XF at 26,000 km or 12 months. This is the first visit only. Use the Canadian Passport to Service for later visits.|Jaguar 加拿大列明 2017 年款 XF 在 26,000 公里或 12 個月時首次保養。此處僅列首次保養，後續週期請查閱加拿大版《Passport to Service》。|捷豹加拿大列明 2017 年款 XF 在 26,000 公里或 12 个月时首次保养。此处仅列首次保养，后续周期请查阅加拿大版《Passport to Service》。|Jaguar Canada는 2017년형 XF 첫 정비를 26,000km 또는 12개월로 안내합니다. 첫 방문에만 적용되며 이후는 캐나다 Passport to Service를 따르세요.");
    if(y===2020&&/^XF\b/.test(s)&&[2,3].includes(litres))return found({},"https://www.jaguar.com.tr/uploads/XF_20MY_MB_CA-EN_V4_DX.pdf","monitor","Jaguar Canada confirms that the 2020 XF displays a reminder for its first service. For later service dates and the checks due, follow your Canadian Passport to Service.|Jaguar 加拿大確認 2020 年款 XF 會顯示首次保養提示。後續保養日期和檢查項目請查閱加拿大版《Passport to Service》。|捷豹加拿大确认 2020 年款 XF 会显示首次保养提示。后续保养日期和检查项目请查阅加拿大版《Passport to Service》。|Jaguar Canada에 따르면 2020년형 XF는 첫 정비 알림을 표시합니다. 이후 정비 날짜와 점검 항목은 캐나다 Passport to Service를 따르세요.");
  }
  // Jaguar Land Rover Canada, 2018 F-PACE print edition 1X7611810CC0BCAFR01P, p.104.
  if(ca&&b==="Jaguar"&&y===2018&&!kind&&((s==="F-PACE 25T"&&parseFloat(engine)===2)||(s==="F-PACE 35T"&&parseFloat(engine)===3))){
   return found({visit:[26000,12]},"https://fr.scribd.com/document/610190450/Jaguar-Fpace-2018","specific","For the 2018 F-PACE, Jaguar Canada lists a service reminder every 26,000 km or 12 months, whichever comes first. Follow any earlier message and use the Canadian Passport to Service for the work due.|Jaguar 加拿大列明 2018 年款 F-PACE 每 26,000 公里或 12 個月會提示保養，以先到者為準。若儀錶提早提示，請依照提示保養，各項工作請查閱加拿大版《Passport to Service》。|捷豹加拿大列明 2018 年款 F-PACE 每 26,000 公里或 12 个月会提示保养，以先到者为准。若仪表提前提示，请按照提示保养，各项工作请查阅加拿大版《Passport to Service》。|Jaguar Canada는 2018년형 F-PACE의 알림 주기를 26,000km 또는 12개월 중 먼저 도달하는 시점으로 안내합니다. 조기 알림을 따르고 작업은 캐나다 Passport to Service를 확인하세요.");
  }
  // Fleet-wide service indicator, including North American launch names missing from the earlier model matcher.
  if((ca||us)&&b==="Land Rover"){
   const litres=parseFloat(engine);
   const evoque=us&&litres===2&&((s==="EVOQUE"&&!kind&&[2020,2021].includes(y))||(s==="EVOQUE MHEV"&&kind==="HEV"&&y===2020));
   const plug=us&&y===2023&&litres===3&&kind==="PHEV"&&/^NEW RANGE ROVER( SPORT)? P440 PHEV$/.test(s);
   const launch=ca&&y===2022&&!kind&&(litres===3&&/^NEW RANGE ROVER P400( LWB)?$/.test(s)||litres===4.4&&/^NEW RANGE ROVER P530( LWB)?$/.test(s));
   if(evoque||plug||launch){
    const service=ca?"https://www.landrover.ca/en/ownership/servicing/index.html":"https://www.landroverusa.com/ownership/servicing/index.html";
    const doc=evoque?(y===2020?"https://media.jlr.com/jaguar/en-us/news/2018/11/technical-press-kit-2020-range-rover-evoque":"https://media.jlr.com/range-rover/en-us/news/2020/11/land-rover-announces-2021-range-rover-evoque-featuring-enhanced-technology-and"):plug?(s.includes("SPORT")?"https://media.jlr.com/corporate/en-us/news/2022/05/introducing-new-range-rover-sport-1":"https://media.jlr.com/range-rover/en-us/news/2022/01/new-range-rover-orders-open-flagship-sv-model-and-extended-range-plug-hybrid-48-miles"):"https://media.jlr.com/range-rover/news/2021/10/introducing-new-range-rover-breathtaking-modernity-peerless-refinement-and-unmatched";
    return found({},service,"monitor","Land Rover calculates when to book service from driving conditions and how you use your vehicle. Follow the dashboard service reminder or any earlier limit in the maintenance booklet for your model.|Land Rover 會根據行車狀況和駕駛方式計算保養時間。請依照儀錶上的保養提示或車款保養手冊所列的期限，以較早者為準。|路虎会根据行车状况和驾驶方式计算保养时间。请按照仪表上的保养提示或车型保养手册所列的期限，以较早者为准。|Land Rover는 운행 조건과 차량 사용 방식으로 정비 시기를 계산합니다. 계기판 정비 알림이나 모델별 정비 책자에 적힌 더 이른 한도를 따르세요.",{sources:[service,doc,guide].filter(Boolean)});
   }
  }
  // INEOS publishes the same mileage in both markets, including the English Canadian service FAQ.
  if(!kind&&parseFloat(engine)===3&&/^GRENADIER(?: |$)/.test(s)&&
     ((ca&&b==="Ineos"&&r.gear==="A8"&&[2025,2026].includes(y))||
      (us&&b==="Ineos Automotive"&&r.gear==="Automatic (S8)"&&y>=2024&&y<=2026))){
    const faq="https://ineosgrenadier.com/en/"+(ca?"ca":"us")+"/servicing-your-grenadier";
    const release=s.includes("QUARTERMASTER")?"https://media.ineosgrenadier.com/en/news-articles/order-books-open-in-us-and-canada-for-ineos-grenadier-quartermaster-pick-up.html":ca?"https://media.ineosgrenadier.com/en/news-articles/ineos-automotive-names-canadian-dealers-in-preparation-for-first-grenadier-deliveries.html":"https://media.ineosgrenadier.com/en/news-articles/ineos-automotive-begins-production-of-grenadier-4x4s-for-north-america.html";
    return found({visit:[ca?19312:12000,12]},faq,"specific","INEOS gives the service interval as 12,000 miles (about 19,312 km) or 12 months, whichever comes first. Regular off-road use calls for more frequent checks. Follow any earlier limit in your service booklet.|INEOS 建議每 12,000 英里（約 19,312 公里）或 12 個月保養，以先到者為準。經常越野需更頻密檢查。若保養手冊列明更早的期限，請以手冊為準。|INEOS 建议每 12,000 英里（约 19,312 公里）或 12 个月保养，以先到者为准。经常越野需更频繁检查。若保养手册列明更早的期限，请以手册为准。|INEOS의 정비 주기는 12,000마일(약 19,312km) 또는 12개월 중 먼저 도달할 때입니다. 오프로드 주행이 잦으면 더 자주 점검하세요. 정비 책자의 한도가 더 이르면 그에 따르세요.",{sources:[faq,release]});
  }
  if((ca||us)&&b==="Land Rover"&&!kind){
   // LRNA 6/6/2005, 2003–05 Range Rover maintenance schedule. Only the visit header is unambiguous.
   if(y===2005&&/^RANGE ROVER( 4X4)?$/.test(s)&&/^4\.4 L.*8 cyl/.test(engine))return found({visit:[us?15000:24000,12]},"https://www.scribd.com/document/661286705/l322-Maintenance-Schedule","specific","The 2005 Range Rover checklist shows nominal visits for normal driving. Follow an earlier service indicator. Tasks alternate by visit, so check the Passport to Service for details.|2005 年款 Range Rover 保養表列出一般行駛的參考週期。若儀錶提早提示，請依照提示保養。每次保養的項目不同，請查閱《Passport to Service》。|2005 年款揽胜保养表列出正常驾驶的参考周期。若仪表提前提示，请按照提示保养。每次保养的项目不同，请查阅《Passport to Service》。|2005년형 Range Rover의 일반 운행 기준 예상 일정입니다. 더 이른 정비 표시를 따르세요. 방문마다 작업이 달라지므로 Passport to Service를 확인하세요.");
   if(y===2009&&/^RANGE ROVER( 4X4)?$/.test(s)&&/^4\.4 L.*8 cyl/.test(engine)){
    const doc="https://lemon-manuals.la/Land%20Rover/2009/Range%20Rover%20HSE/Repair%20and%20Diagnosis%20%28Single%20Page%29/Accessories%20%26%20Equipment/Warning%20Systems/Information%20And%20Message%20Center/Information%20And%20Message%20Center/Description%20%26%20Operation/Information%20And%20Message%20Center/Service%20Interval%20Indicator/";
    return found({},doc,"monitor","The 2009 Range Rover HSE estimates oil service from fuel used. A separate clock can bring the inspection forward even if you drive very little. Follow the first OILSERVICE or INSPECTION message.|2009 年款 Range Rover HSE 根據燃油用量估算換油時間。即使行駛不多，也可能先到定期檢查時間。請依照先出現的 OILSERVICE 或 INSPECTION 提示保養。|2009 年款揽胜 HSE 根据燃油用量估算换油时间。即使行驶不多，也可能先到定期检查时间。请按照先出现的 OILSERVICE 或 INSPECTION 提示保养。|2009년형 Range Rover HSE는 연료 사용량으로 오일 교환 시기를 추정합니다. 주행거리가 짧아도 별도의 시간 기준으로 점검이 앞당겨질 수 있습니다. OILSERVICE와 INSPECTION 중 먼저 뜨는 알림을 따르세요.",{sources:[doc,"https://autocatalogarchive.com/wp-content/uploads/2017/05/Land-Rover-Range-2009-USA.pdf",ca?"https://www.landrover.ca/en/ownership/servicing/index.html":"https://www.landroverusa.com/ownership/servicing/index.html"]});
   }
   // LRL162ENG (8), all first-generation Freelanders from 02MY, item 47. LRL0672NAS supplies the local equivalents.
   if(y===2005&&/^FREELANDER( 4X4)?$/.test(s)&&/^2\.5 L.*6 cyl/.test(engine)){
    const sheet="https://workshop-manuals.com/landrover/service-check-sheets/freelander/freelander_maintenance_check_sheet/freelander_maintenance_check_sheet_2002_model_year_on_page_1/",na="https://topix.landrover.jlrext.com/topix/service/archive/71329/owner%20maintenance.pdf";
    return found({brakeFluid:[us?36000:60000,36]},na,"specific","The 2005 Freelander falls under Land Rover’s first-generation checklist from model year 2002 onward. The North American handbook gives the brake fluid limit in miles, kilometres and months. Check the service booklet for other work.|2005 年款 Freelander 適用於 Land Rover 自 2002 年款起的第一代保養表。北美手冊按英里、公里及月數列明煞車油期限。其他項目請查閱保養手冊。|2005 年款神行者适用路虎自 2002 年款起的第一代保养表。北美手册按英里、公里及月数列明制动液期限。其他项目请查阅保养手册。|2005년형 Freelander에는 Land Rover의 2002년형 이후 1세대 점검표가 적용됩니다. 북미 설명서에 브레이크액 한도가 마일, km, 개월로 표시됩니다. 다른 작업은 정비 책자를 확인하세요.",{sources:[na,sheet,guide].filter(Boolean)});
   }
  }
  // Jaguar Canada, Intelligent Servicing. The workshop index verifies which model years
  // have the service interval display. It is not used as evidence for fixed distances.
  if(ca&&b==="Jaguar"&&y>=2016&&y<=2025&&(!kind||kind==="Diesel")){
   const name=s.split(" ")[0],litres=parseFloat(engine);
   const gas=!kind;
   const supported=name==="F-TYPE"&&gas&&[2017,2020,2021,2024].includes(y)&&(litres===5||y<=2021&&litres===3||[2020,2021].includes(y)&&litres===2)||
     name==="F-PACE"&&((gas&&[2017,2020,2021,2022,2023,2024,2025].includes(y)&&[2,3,5].includes(litres))||(!gas&&y===2018&&litres===2))||
     name==="E-PACE"&&gas&&y>=2020&&y<=2024&&litres===2||
     name==="XE"&&[2017,2018].includes(y)&&(litres===2||gas&&litres===3);
   if(supported){
    const service="https://www.jaguar.com/en-ca/jdx/ownership/servicing/index.html";
    const equipment="https://lemon-manuals.la/Jaguar/2020/XE%20R-Dynamic%20S/Repair%20and%20Diagnosis%20%28Single%20Page%29/Maintenance/Maintenance%20Reminder%20Light%20%28Reset%20Procedures%29/Maintenance%20Service%20Reminder/Notes/";
    const handbook=name==="F-TYPE"&&y<=2021?(y===2017?"https://lemon-manuals.la/Jaguar/2021/E-Pace%20300%20Sport/Repair%20and%20Diagnosis/External%20Pages/Different%20car/Section%2096%20%28Information%20%26%20Message%20Center%20--%20F-Type%2FX152%29/Information%20And%20Message%20Center/Description%20And%20Operation/Description/Service%20Interval%20Indicator/":"https://lemon-manuals.la/Jaguar/2021/E-Pace%20300%20Sport/Repair%20and%20Diagnosis/External%20Pages/Different%20car/Section%20140%20%28Information%20And%20Message%20Center%20--%20F-Type%2FX152%29/"):"";
    const car=y+" "+model;
    return found({},service,"monitor",car+" · Look for the service reminder on the instrument panel. Follow the message and any earlier limit in your Canadian Passport to Service. The service indicator can account for driving conditions. The booklet lists what needs doing at each visit.|"+car+" 的儀錶會提示保養。請按照提示或加拿大版《Passport to Service》列出的期限保養，以較早者為準。提示可反映行車狀況，手冊列出每次的保養項目。|"+car+" 的仪表会提示保养。请按照提示或加拿大版《Passport to Service》列出的期限保养，以较早者为准。提示可反映行车状况，手册列出每次的保养项目。|"+car+" · 계기판 정비 알림과 캐나다 Passport to Service의 한도 중 더 이른 시점을 따르세요. 알림에는 주행 조건이 반영될 수 있습니다. 방문별 작업은 책자를 확인하세요.",{sources:[service,handbook,equipment,guide].filter(Boolean)});
   }
  }
  if((ca||us)&&b==="Maserati"&&!kind&&parseFloat(engine)===3&&((y===2022&&s==="MC20")||(y===2023&&/^MC20(?: SPYDER)?$/.test(s)))){
   const d=ca?15000:9320;
   return found({visit:[d,12]},y===2023?"https://www.manualslib.com/manual/3677379/Maserati-Mc20-2023.html#page=240":"https://www.manualslib.com/manual/2728366/Maserati-Mc20-2022.html#page=234","specific","The MC20 service plan lists 12 visits. Track the annual date even if the distance reminder stays off. Follow any earlier oil change request.|MC20 保養表列出 12 次保養。即使未達指定里程，也請記下每年的保養日期。若提早出現換機油提示，請依提示更換。|MC20 保养表列出 12 次保养。即使未达指定里程，也请记下每年的保养日期。若提前出现换机油提示，请按提示更换。|MC20의 정비 계획에는 12회 방문이 나옵니다. 주행거리 알림이 없어도 연간 정비 날짜를 확인하고 더 이른 오일 교환 요청을 따르세요.",{marks:{visit:Array.from({length:12},(_,i)=>[d*(i+1),12*(i+1)])}});
  }
  // American editions of the Aston Martin Owner’s Guide, Service / Service periods.
  // Use the printed metric interval when available. Later editions give only miles.
  if((us||ca)&&b==="Aston Martin"&&!kind){
   const v8=/8 cyl/.test(engine),v12=/12 cyl/.test(engine),size=parseFloat(engine);
   if(y===2007&&v8&&size===4.3&&/^V8 VANTAGE(?: ASM)?$/.test(s)){
    return found({visit:[us?1000:1500,3,0,0],oil:[us?10000:16000,12],air:[us?30000:48000,36]},"https://manuals.plus/m/3f6a0e694895b202088e4a97d97b010dcdca0591337012458d920a612ecab63c","specific","The first inspection is a separate visit. For extreme environments, the engine air filters are due at 20,000 miles (32,000 km) or two years, whichever comes first.|首次檢查另計。極端環境下，引擎空氣濾芯每 32,000 公里（20,000 英里）或兩年更換，以先到者為準。|首次检查另计。极端环境下，发动机空气滤芯每 32,000 公里（20,000 英里）或两年更换，以先到者为准。|첫 점검은 별도로 방문합니다. 극한 환경에서는 20,000마일(32,000km) 또는 2년 중 먼저 도달할 때 엔진 에어 필터를 교환하세요.");
   }
   const printed=(v12&&size===5.9&&s==="DBS"&&y===2011)?"https://manuals.plus/m/157bdccdf7dc53cfc1391d403f3e12d045cb4dd052f88818c54ce42463179fd8":
      v8&&size===4.7&&s==="V8 VANTAGE"&&y===2011?"https://manuals.plus/m/fa839694884e2f105b804d19b8dae4cf06868583a39745aa50af26e6d2aa7458":
      v12&&size===5.9&&s==="RAPIDE"&&y===2010?"https://manuals.plus/m/7a2034ec32d6ab00d5906e5e752d8eadc309b55cf9393b874c80af62c5ee198e":"";
   const miles=v12&&size===5.9&&s==="RAPIDE"&&y===2011?"https://manuals.plus/m/d3c64236d25584d10bb7ce28ae9c0c7460e4b969268edec92b1d96b4082e2652":
      v12&&size===5.9&&s==="VIRAGE"&&y===2012?"https://manuals.plus/m/711c76901ff4509cd25c025b3fda281b643d086bce5525c87be8408566ca7cd9":
      v12&&size===5.9&&s==="DB9"?({2013:"https://manuals.plus/m/11d99056f85ac5e31abf91a29943c4a9f0c04ed817b4d9ffe3b77ebd233ffa65",2014:"https://manuals.plus/m/11fd384a19385c8523fe53a926cf021182ec96685b033ee156bb799bcbba7951",2015:"https://manuals.plus/m/54f3c30fc869ba7deb6d6e046543a25d481221c89fe229cd8f73aff0ddea19d9"})[y]:
      v8&&size===4.7&&/^V8 VANTAGE(?: S)?$/.test(s)?({2013:"https://manuals.plus/m/c61b046a6bf0571a80dc9bf68b3f01798011f5f98882ba9a54da6e806b49e322",2015:"https://manuals.plus/m/dd585e97b87ac1f5a3a14713814bbc946d6122d7edc27f2cf5c8ad67c3f8b295",2016:"https://manuals.plus/m/25a54ac6afdb360d913ee738137c0d589efc02b87129e33bd6018faacb11bbca"})[y]:
      v12&&size===5.2&&s==="DB11 V12"&&y===2017?"https://manuals.plus/m/a748e6434433d2e1412f0e934d8504b5128fabd26da019bef6922ee387a5f0ca":
      v12&&size===6&&s==="VANQUISH"&&y===2017?"https://manuals.plus/m/bf6ad007758780acca2c904f9ab881c4f03c53dba96e7d89c888049ab98a2655":"";
   if(printed||miles){
    const message=ca&&miles?"The North American guide lists 10,000 miles, approximately 16,093 km. Use any earlier limit printed in your service booklet. Each visit has its own checklist.|北美版手冊列出 10,000 英里，約 16,093 公里。若保養冊列出更早期限，請以該期限為準。每次保養的項目不同。|北美版手册列出 10,000 英里，约 16,093 公里。若保养册列出更早期限，请以该期限为准。每次保养的项目不同。|북미 안내서에는 10,000마일(약 16,093km)로 표시됩니다. 정비 책자에 더 이른 한도가 있으면 따르세요. 방문마다 점검표가 다릅니다.":"The Service section of the North American owner’s guide lists the work for each visit. Track the annual date even if you drive very little.|北美版車主手冊的保養章節列出各次保養項目。行車里程少也請留意每年的到期日。|北美版车主手册的保养章节列出各次保养项目。行驶里程少也请留意每年的到期日。|북미 사용 설명서의 정비 항목에 방문별 작업이 나옵니다. 주행거리가 짧아도 연간 정비 날짜를 확인하세요.";
    return found({visit:[us?10000:printed?16000:16093,12]},printed||miles,"specific",message);
   }
  }
  // MY2010 US sales manual Service & Assurance: first required maintenance AT separate V8 limits.
  if(us&&b==="Jaguar"&&y===2010&&s==="XF"&&!kind&&parseFloat(engine)===4.2){
    return found({visit:[10000,12,0,0]},"https://www.auto-brochures.com/makes/Jaguar/XF/Jaguar_US%20XF_2010.pdf","specific","For the US 2010 XF 4.2, Jaguar specifies the first required visit at 10,000 miles or 12 months. This covers the first visit only. Check the US Passport to Service for later visits.|美規 2010 年款 XF 4.2 的首次保養為 10,000 英里或 12 個月，以較早者為準。此處僅列首次保養，後續請查閱美國版《Passport to Service》。|美规 2010 年款 XF 4.2 的首次保养为 10,000 英里或 12 个月，以较早者为准。此处仅列首次保养，后续请查阅美国版《Passport to Service》。|미국 사양 2010년형 XF 4.2의 첫 필수 정비는 Jaguar 기준 10,000마일 또는 12개월입니다. 첫 방문에만 적용되며 이후 일정은 미국 Passport to Service를 확인하세요.");
  }
  // The archive links from an E-Pace index to the 2014–2018 F-Type X152 manual.
  if(ca&&b==="Jaguar"&&y===2016&&s==="F-TYPE PROJECT 7 CONVERTIBLE"&&!kind&&parseFloat(engine)===5&&r.gear==="AS8"){
   const service="https://www.jaguar.com/en-ca/jdx/ownership/servicing/index.html";
   return found({},service,"monitor","On the 2016 F-TYPE Project 7, look for the service countdown when you start the car. Arrange service when prompted or at an earlier limit in your Canadian Passport to Service.|2016 年款 F-TYPE Project 7 啟動時可查看保養倒數提示。請依提示或加拿大版《Passport to Service》列出的期限安排保養，以較早者為準。|2016 年款 F-TYPE Project 7 启动时可查看保养倒数提示。请依提示或加拿大版《Passport to Service》列出的期限安排保养，以较早者为准。|2016년형 F-TYPE Project 7은 시동 시 다음 정비까지 남은 기간을 확인하세요. 알림이 뜨거나 캐나다 Passport to Service의 한도가 더 이르면 그에 맞춰 예약하세요.",{sources:[service,"https://lemon-manuals.la/Jaguar/2021/E-Pace%20300%20Sport/Repair%20and%20Diagnosis/External%20Pages/Different%20car/Section%2096%20%28Information%20%26%20Message%20Center%20--%20F-Type%2FX152%29/Information%20And%20Message%20Center/Description%20And%20Operation/Description/Service%20Interval%20Indicator/","https://lemon-manuals.la/Jaguar/2016/F-Type%20Project%207/Repair%20and%20Diagnosis%20%28Single%20Page%29/Electrical/Component%20Locations%20-%20F-Type/",guide].filter(Boolean)});
  }
  if((us||ca)&&b==="Ferrari"&&s==="DAYTONA SP3"&&!kind&&parseFloat(engine)===6.5&&/AM7/.test(r.gear)&&y>=(ca?2024:2023)&&y<=2025){
    const d=i=>us?Math.round(i*20000/1.609344):i*20000;
    const doc="https://iacpfa.org/wp-content/uploads/2023/01/Ferrari-Daytona-SP3-Product-Communication.pdf#page=72";
    return found({visit:[d(1),12]},doc,"specific","Ferrari’s seven-year programme calls for a visit every 20,000 km (about 12,427 miles) or once a year, whichever comes first. These are planning milestones from new. Check your service record for the next visit.|Ferrari 首七年的保養計劃為每 20,000 公里（約 12,427 英里）或一年一次，以先到者為準。下列里程與日期從新車起計，請依保養紀錄確認下次日期。|Ferrari 前七年的保养计划为每 20,000 公里（约 12,427 英里）或一年一次，以先到者为准。下列里程与日期从新车起算，请根据保养记录确认下次日期。|Ferrari 7년 프로그램은 20,000km(약 12,427마일) 또는 1년 중 먼저 도달할 때마다 정비를 지정합니다. 신차 기준 참고 일정입니다. 다음 방문은 실제 정비 기록과 대조하세요.",{marks:{visit:Array.from({length:7},(_,i)=>[d(i+1),12*(i+1)])}});
  }
  // Use the SLS handbook only when the year-specific service booklet was not matched above.
  if((ca||us)&&b==="Mercedes-Benz"&&y>=2011&&y<=2015&&!kind&&parseFloat(engine)===6.2&&/^(?:AS7|Automatic \(AM7\))$/.test(r.gear)&&/^SLS AMG(?: (?:GT |BLACK SERIES )?(?:COUPE|ROADSTER))?$/.test(s)){
    const black=s.includes("BLACK");
    if(black&&y!==2014)return;
    const ref=y===2011?"https://static.oneweb.mercedes-benz.com/css-oom-assets/en-ca/pdf/mercedes-amg-sls-coupe-2011-c197-operators-manual-1.pdf":black?"https://www.mbusa.com/content/dam/mb-nafta/us/owners/manuals/2014/operators/MY14_SLS_Black_Series_Operator.pdf":"https://www.mbusa.com/content/dam/mb-nafta/us/owners/manuals/"+y+"/operators/MY"+(y-2000)+"_SLS_Operator.pdf";
    const page=black?206:y===2013?218:222;
    return found({},ref,"monitor","Open Service on the steering-wheel menu and select ASSYST PLUS to see the due date. A means a minor service and B a major one. Use the Maintenance Booklet for extra work and time limits. See the service display on page "+page+".|在方向盤選單開啟 Service，選擇 ASSYST PLUS 查看到期日。A 代表小保養，B 代表大保養。額外項目及期限請查保養手冊。顯示方式見第 "+page+" 頁。|在方向盘菜单中打开 Service，选择 ASSYST PLUS 查看到期日。A 表示小保养，B 表示大保养。额外项目与期限请查保养手册。显示方式见第 "+page+" 页。|운전대 메뉴의 Service에서 ASSYST PLUS를 선택해 기한을 확인하세요. A는 기본 정비, B는 주요 정비입니다. 추가 작업과 기한은 정비 책자를 확인하세요. 화면 설명은 "+page+"쪽을 참고하세요.");
  }
  if((ca||us)&&b==="Mercedes-Benz"&&y>=2005&&y<=2009&&!kind&&parseFloat(engine)===5.4&&/^SLR(?: MCLAREN)?(?: #)?$/.test(s)&&/^(?:AS?5|Automatic \(S5\))$/.test(r.gear)){
    const doc={
      2005:"https://manualzz.com/doc/60198590/mercedes-benz-slr-class-2005-operators-manual",
      2006:"https://manualzz.com/doc/1887690/mercedes-benz-2006-slr-class-automobile-operator-s-manual",
      2007:"https://manualzz.com/doc/932207/mercedes-benz-slr-class-2007-operator-s-manual",
      2009:"https://manualzz.com/doc/2004672/mercedes-benz-2009-slr-class-automobile-operator-s-manual"
    }[y];
    if(us&&y>=2008){
      const book=y===2008?"https://cdn.dealereprocess.org/cdn/servicemanuals/mercedesbenz/2008-slrclass.pdf":"https://manualzz.com/doc/62044638/mercedes-benz-2009-slr-mclaren-roadster-maintenance-booklet";
      const spec={visit:[10000,12],oil:[10000,12],rearDiff:[10000,12,0,0],at:[40000,0,0,0],cabin:[20000,24],air:[20000,24],plug:[60000,48],fuelFilter:[60000,48],cool:[0,48],brakeFluid:[0,24]};
      return found(spec,book,"specific","The US booklet lists rear differential oil at the first service and transmission oil and filter once at 40,000 miles. Both coolant circuits need attention every four years. See the booklet for belts, wheel bolts and further checks.|美規手冊列明首次保養更換後差速器油，40,000 英里時更換一次變速箱油及濾芯。兩組冷卻迴路每四年更換冷卻液。皮帶、輪圈螺栓及其他檢查請查閱手冊。|美规手册列明首次保养更换后差速器油，40,000 英里时更换一次变速箱油及滤芯。两组冷却回路每四年更换冷却液。皮带、车轮螺栓及其他检查请查阅手册。|미국 책자에 따르면 첫 정비 때 뒤 디퍼렌셜 오일을 교환하고 40,000마일에 한 번 변속기 오일과 필터를 교환합니다. 두 냉각 회로 모두 4년마다 관리해야 합니다. 벨트, 휠 볼트 및 추가 점검은 책자를 확인하세요.",{sources:[book,doc,guide].filter(Boolean)});
    }
    if(doc)return found({visit:[us?10000:15000,12],...(y===2005?{brakeFluid:[0,24]}:{})},doc,"specific","The SLR service reminder uses a one-year limit even for a car kept in storage. Check the Maintenance Booklet for the work due at that visit.|即使長期停放，SLR 的保養提醒也以一年為限。每次的保養項目請查閱保養手冊。|即使长期停放，SLR 的保养提醒也以一年为限。每次的保养项目请查阅保养手册。|SLR 정비 알림의 1년 한도는 보관 중인 차에도 적용됩니다. 해당 방문의 작업은 정비 책자를 확인하세요.");
  }
  // W220 and C215. The Canadian Flexible Service System uses the local service booklet.
  if((ca||us)&&b==="Mercedes-Benz"&&(y===2005||y===2006)&&!kind){
    const id=s.replace(/ #$/,"").replace(/ /g,"").replace(/TURBO$/,"");
    const badge=id.match(/^(?:CL|S|G)(350|430|500|55|600|65)(?:V|W|K)?(?:4MATIC|AMG)?$/)?.[1];
    const sizes={350:3.7,430:4.3,500:5,55:5.4,600:5.5,65:6};
    if(badge&&parseFloat(engine)===sizes[badge]&&/^(?:AS?[57]|Automatic (?:[57]-spd|\(S5\)))$/.test(r.gear)){
      const g=id.startsWith("G"),cl=id.startsWith("CL"),v12=badge==="600"||badge==="65",special=v12||badge==="55";
      const operator=g?(y===2005?"https://fourbyfourclub.com/Manuals/g500_g55amg.pdf":"https://www.manualslib.com/manual/895416/Mercedes-Benz-G-55-Amg.html"):cl?(y===2005?"https://cdn.dealereprocess.org/cdn/servicemanuals/mercedesbenz/2005-clclass.pdf":"https://www.manualslib.com/manual/102099/Mercedes-Benz-2006-Cl-500.html"):(y===2005?"https://www.notice-facile.com/en/manual/1312357/mercedes-benz%2Bs-class-2005":"https://manualzz.com/doc/60198539/mercedes-benz-s-class-2006-operator-s-manual");
      if(us&&!g&&!special){
        const book=y===2005?"https://benzbits.com/manuals/MM/2004_2005_cclass_clkclass_sclass_clclass_slclass.pdf":"https://manuals.plus/m/581f9d4f505c1d5e47aa86bf8eec9ce0be4489795096df357818a7bd91541d38";
        return found({visit:[13000,12],oil:[13000,12],brakeFluid:[0,24],cool:[143000,180],air:[52000,48],fuelFilter:[65000,60],plug:[91000,60]},book,"specific","Alternate Service A and B, starting with A. The activated charcoal filter, if fitted, has a separate 52,000 mile or five-year limit. For other work see the CL or S table on pages 54–57.|先做 A 級保養，再交替進行 B 級及 A 級保養。如配有活性碳濾芯，請每 52,000 英里或五年更換。其他項目見第 54 至 57 頁的 CL 或 S 級表格。|先做 A 级保养，再交替进行 B 级及 A 级保养。如配有活性炭滤芯，请每 52,000 英里或五年更换。其他项目见第 54 至 57 页的 CL 或 S 级表格。|A부터 시작해 A와 B 정비를 번갈아 받으세요. 장착된 경우 활성탄 필터는 별도로 52,000마일 또는 5년 한도입니다. 그 외 작업은 54~57쪽 CL 또는 S 표를 확인하세요.",{sources:[book,operator]});
      }
      if(us&&!g&&y===2006&&special){
        const book="https://manuals.plus/m/0f74ddd2300866b9f259beca1a439f72c79aa15fbe3216f2297cfafe52d43926";
        const spec={visit:[10000,12],oil:[10000,12],brakeFluid:[0,24],fuelFilter:[60000,60],air:v12?[60000,48]:[40000,48],cool:v12?[0,36]:[150000,180]};
        const note=v12?"The main coolant circuit has a three-year limit. The separate low-temperature circuit is due at 150,000 miles or 15 years. The engine 275 belt tensioner is listed at 40,000 miles or four years.|主冷卻迴路每三年換冷卻液。獨立低溫迴路為 150,000 英里或 15 年。275 型引擎皮帶張緊器的週期為 40,000 英里或四年。|主冷却回路每三年换冷却液。独立低温回路为 150,000 英里或 15 年。275 型发动机皮带张紧器的周期为 40,000 英里或四年。|주 냉각 회로는 3년 한도입니다. 별도 저온 회로는 150,000마일 또는 15년입니다. 275 엔진의 벨트 텐셔너는 40,000마일 또는 4년입니다.":"The supercharger drive belt has a separate replacement interval of 40,000 miles or four years. Check the AMG booklet for the full A and B service lists.|機械增壓器皮帶另有更換週期，每 40,000 英里或四年一次。A 級及 B 級保養的完整清單請參閱 AMG 手冊。|机械增压器皮带另有更换周期，每 40,000 英里或四年一次。A 级及 B 级保养的完整清单请参阅 AMG 手册。|슈퍼차저 구동 벨트는 별도로 40,000마일 또는 4년마다 교환합니다. A와 B 전체 작업 목록은 AMG 책자를 확인하세요.";
        return found(spec,book,"specific",note,{sources:[book,operator]});
      }
      if(us&&y===2005){
        const doc=g?"https://www.auto-brochures.com/makes/Mercedes_Benz/G-Class/Mercedes%20Benz_US%20G-Class_2005.pdf":cl?"https://www.auto-brochures.com/makes/Mercedes_Benz/CL-Class/Mercedes%20Benz_US%20CL-Class_2005.pdf":"https://benzbits.com/manuals/PG/2005/05_Tech_SPG.pdf";
        return found({visit:[special?10000:13000,12],brakeFluid:[0,24]},doc,"specific","Use the US Maintenance System for the visit. Brake fluid has its own two-year interval in the operator’s manual. Check the service booklet for additional items.|請依美規保養系統的提示安排保養。車主手冊另列煞車油每兩年更換。其他項目請查保養手冊。|请依美规保养系统的提示安排保养。车主手册另列制动液每两年更换。其他项目请查保养手册。|미국 Maintenance System에 따라 정비하세요. 운전자 설명서에서 브레이크액은 별도로 2년 주기입니다. 추가 항목은 정비 책자를 확인하세요.",{sources:[doc,operator]});
      }
      const note="Use the maintenance indicator for the next service. Confirm additional time limits and the work due in the service booklet for the original market.|下次保養請依儀表板提示。其他時限及保養項目請查閱原銷售市場的保養手冊。|下次保养请依仪表盘提示。其他时限及保养项目请查阅原销售市场的保养手册。|다음 정비는 차량 정비 표시를 따르세요. 추가 기간 한도와 작업은 최초 판매 시장의 정비 책자를 확인하세요.";
      if(cl&&y===2006)return found({},operator,"monitor",note);
      return found({brakeFluid:[0,24]},operator,"specific",note);
    }
  }
  if((us||ca)&&b==="Bugatti"&&!kind&&parseFloat(engine)===8&&/16 cyl/.test(engine)&&(ca?/^A[SM]7$/.test(r.gear):r.drive==="AWD"&&/^Automatic \((?:AM-)?S7\)$/.test(r.gear))){
    const veyron=s==="VEYRON"&&y>=(us?2006:2010)&&y<=(us?2015:2012);
    const chiron=s==="CHIRON"&&y>=2018&&y<=2023;
    if(s==="CHIRON PUR SPORT"&&y>=2021&&y<=2023||s==="CHIRON SUPER SPORT"&&y>=2022&&y<=2024){
      return general({visit:[0,12]},"https://newsroom.bugatti.com/en/press-releases/passeport-tranquillite-for-the-bugatti-ownership-journey-that-offers-total-peace-of-mind",
       "Bugatti’s Chiron plan lists annual service and a major service every four years. Confirm any earlier work for your specific version with a Bugatti service partner.|布加迪 Chiron 保養計劃列出每年保養及每四年大保養。請向布加迪服務中心確認此版本是否有較早到期的項目。|布加迪 Chiron 保养计划列出每年保养及每四年大保养。请向布加迪服务中心确认此版本是否有较早到期的项目。|부가티 시론 정비 프로그램에는 매년 정기 점검과 4년마다 주요 정비가 있습니다. 해당 모델에 더 이른 작업이 필요한지 부가티 서비스 센터에 확인하세요.");
    }
    if(veyron||chiron){
      const service="https://newsroom.bugatti.com/press-releases/passeport-tranquillite-for-the-bugatti-ownership-journey-that-offers-total-peace-of-mind";
      const note=veyron?"Bugatti describes an annual visit with alternating service scopes, even for a rarely driven Veyron. The Collector plan covers up to 200 km per year. Check the service record for the next scope and any mileage limits.|Bugatti 說明 Veyron 即使很少行駛也需每年保養，兩種保養內容交替進行。Collector 計劃限每年行駛 200 公里以內。請查閱保養紀錄確認下次項目及里程限制。|Bugatti 说明 Veyron 即使很少行驶也需每年保养，两种保养内容交替进行。Collector 计划限每年行驶 200 公里以内。请查阅保养记录确认下次项目及里程限制。|Bugatti는 거의 운행하지 않는 Veyron도 매년 방문하되 정비 범위를 번갈아 적용하도록 안내합니다. Collector 플랜은 연간 최대 200km를 보장합니다. 다음 정비 범위와 주행거리 한도는 기록을 확인하세요.":"Bugatti specifies annual service with a major service every four years for the Chiron. This is the visit schedule. Check the vehicle’s own records for individual parts and earlier mileage limits.|Bugatti 列明 Chiron 每年保養一次，每四年進行一次大保養。個別零件的週期及提早到期的里程限制請查閱車輛保養紀錄。|Bugatti 列明 Chiron 每年保养一次，每四年进行一次大保养。个别零件的周期及提前到期的里程限制请查阅车辆保养记录。|Bugatti Chiron은 매년 정비하고 4년마다 주요 정비를 받습니다. 방문 일정 기준이며 개별 부품과 더 이른 거리 한도는 차량의 정비 기록을 확인하세요.";
      return found({visit:[0,12]},service,"specific",note,{sources:[service,veyron?"https://newsroom.bugatti.com/en/press-releases/the-engineering-genius-behind-the-bugatti-veyron":"https://newsroom.bugatti.com/press-releases/record-breaking-demand-sees-chiron-production-enter-its-final-era"]});
    }
  }
  // McLaren USA. The service sheet separates combined milestones from age-only and mileage-only work.
  if(us&&b==="Mclaren Automotive"&&r.drive==="RWD"){
    if(y===2023&&s==="ARTURA"&&engine==="3.0 L · 6 cyl · Turbo · PHEV"&&kind==="PHEV"&&r.gear==="Automatic (AM-S8)"){
      const book="https://manuals.plus/m/b89ab6e511f93cd978f57df8147992f62bcb7ac08bb164e2a4a58d619dbcf026.pdf#page=83";
      return found({oil:[9000,12],cabin:[0,12,18000,24],air:[18000,24],brakeFluid:[18000,24],at:[36000,0],plug:[54000,0],fuelFilter:[72000,96],cool:[0,60]},book,"specific",
        "Artura US guide, pp. 80–86. Replace the motor fan filter with the engine air filters. In dusty climates, change those filters and the cabin filter every 9,000 mi or year. Salt, sand or extreme temperatures may call for earlier service. Clean the transmission filter with the oil change and replace the charcoal filter with the fuel filter. Replace key batteries every 2 years, tires 5 years from manufacture, and seat belts, buckles and airbags every 15 years.|美規 Artura 手冊第 80–86 頁。電動馬達風扇濾芯與引擎空氣濾芯一同更換。多塵地區每 9,000 英里或每年更換上述濾芯及冷氣濾芯。路鹽、沙塵或極端氣溫下可能須提早保養。更換變速箱油時清潔濾芯，更換燃油濾芯時一併更換碳罐濾芯。鑰匙電池每 2 年更換，輪胎自製造起 5 年更換，安全帶、帶扣及氣囊每 15 年更換。|美规 Artura 手册第 80–86 页。电机风扇滤芯与发动机空气滤芯一同更换。多尘地区每 9,000 英里或每年更换上述滤芯及空调滤芯。路盐、沙尘或极端气温下可能须提早保养。更换变速箱油时清洁滤芯，更换燃油滤芯时一并更换碳罐滤芯。钥匙电池每 2 年更换，轮胎自制造起 5 年更换，安全带、带扣及气囊每 15 年更换。|미국 Artura 안내서 80~86쪽 기준입니다. 모터 팬 필터는 엔진 에어 필터와 함께 교환하세요. 먼지가 많으면 이 필터들과 실내 공기 필터를 9,000마일 또는 1년마다 교환하세요. 염분, 모래, 극한 기온에서는 조기 정비가 필요할 수 있습니다. 변속기 오일 교환 시 필터를 청소하고 연료 필터와 활성탄 필터를 함께 교환하세요. 키 배터리는 2년마다, 타이어는 제조 후 5년에, 안전벨트와 버클 및 에어백은 15년마다 교환하세요.",
        {sources:[book,"https://cms-assets-production.mclaren.com/1209/Global_Artura_Product_Brochure.pdf#page=15"]});
    }
    const series=(s==="720S COUPE"&&y>=2018&&y<=2022)||(s==="720S SPIDER"&&y>=2019&&y<=2022)||(y===2021&&s==="765LT COUPE")||(y===2022&&s==="765LT SPIDER");
    if(series&&engine==="4.0 L · 8 cyl · Turbo"&&!kind&&["Automatic 7-spd","Automatic (AM-S7)"].includes(r.gear)){
      const sheet="https://720smanual.com/pdf/3176.pdf#page=5";
      const timeline=step=>Array.from({length:Math.floor(15/step)},(_,i)=>[(i+1)*step*9000,(i+1)*step*12]);
      return found({oil:[9000,12],cabin:[18000,24],air:[18000,24],fuelFilter:[54000,72],brakeFluid:[0,24],cool:[0,60],at:[36000,0],plug:[36000,0]},sheet,"specific",
        "McLaren service form v3.5, p. 5. Replace clutch oil and filter every 18,000 mi. The gearbox uses separate oil. Clean its filter at each gearbox oil change. Replace the charcoal filter with the fuel filter. Change key batteries every 2 years, check tire age every 5 years and replace airbags and seat belts at 15 years. Check the service book for track use and milestones beyond this table.|McLaren 保養表第 3.5 版第 5 頁。每 18,000 英里更換離合器油及濾芯。變速箱另用獨立油液，換油時清潔濾芯。更換燃油濾芯時一併更換碳罐濾芯。每 2 年更換鑰匙電池，每 5 年檢查輪胎年齡，第 15 年更換氣囊及安全帶。賽道用途及超出表列期限的保養請查閱手冊。|McLaren 保养表第 3.5 版第 5 页。每 18,000 英里更换离合器油及滤芯。变速箱另用独立油液，换油时清洁滤芯。更换燃油滤芯时一并更换碳罐滤芯。每 2 年更换钥匙电池，每 5 年检查轮胎年龄，第 15 年更换气囊及安全带。赛道用途及超出表列期限的保养请查阅手册。|McLaren 정비 양식 v3.5 5쪽 기준입니다. 클러치 오일과 필터는 18,000마일마다 교환하세요. 변속기 오일은 별도이며 교환할 때마다 필터를 청소하세요. 연료 필터와 활성탄 필터를 함께 교환하세요. 키 배터리는 2년마다 교환하고 타이어 연식은 5년마다 확인하며 15년에 에어백과 안전벨트를 교환하세요. 트랙 주행과 표 이후의 일정은 정비 책자를 확인하세요.",
        {marks:{oil:timeline(1),cabin:timeline(2),air:timeline(2),fuelFilter:timeline(6)}});
    }
  }
  // Bentley workshop schedules D3E8034EED3 §13 and D3E804320C4 pp. 59–60.
  if(b==="Bentley"&&(ca||us)&&!kind){
    const six=/^(AS6|Automatic \(S6\))$/.test(r.gear),eight=/^(AS8|Automatic \(S8\))$/.test(r.gear);
    const w12=/^6\.0 L · 12 cyl/.test(engine),v8=/^4\.0 L · 8 cyl/.test(engine),d=us?10000:16000;
    const first=(s==="CONTINENTAL GTC"&&y>=2007&&y<=2011)||(s==="CONTINENTAL FLYING SPUR"&&y>=2006&&y<=2013);
    if(first&&w12&&six){
      const sheet="https://www.scribd.com/document/561917345/D3E8034EED3-Maintenance";
      return found({oil:[d,12],cabin:[d,12],brakeFluid:[2*d,24],air:[4*d,48],plug:[4*d,48]},sheet,"specific",
        "Bentley’s W12 checklist lists oil and cabin filters at each regular service. Check the service book for the initial inspection, extra work by year and service after year 20.|賓利 W12 每次定期保養均列有機油及車廂濾芯項目。首次檢查、各年度附加項目及第 20 年後的保養請查閱保養手冊。|宾利 W12 每次定期保养均列有机油及空调滤芯项目。首次检查、各年度附加项目及第 20 年后的保养请查阅保养手册。|Bentley W12 점검표는 정기 정비 때마다 오일 필터와 실내 공기 필터를 지정합니다. 초기 점검, 연도별 추가 작업과 20년 이후 일정은 정비 책자를 확인하세요.",
        {sources:[sheet,"https://bentleymotors-us.erwin-store.com/erwin/showArticleProperties.do?articleId=165857"]});
    }
    const second=(s==="CONTINENTAL GT"&&y>=2012&&y<=2017)||(["CONTINENTAL GTC","CONTINENTAL GT CONVERTIBLE","CONTINENTAL GT SPEED CONVERTIBLE"].includes(s)&&y>=2012&&y<=2018)||(s==="FLYING SPUR"&&y>=2014&&y<=2018);
    if(second&&(w12||v8)&&(eight||(six&&w12&&y<=2013)))return found({visit:[d,12]},"https://www.scribd.com/document/992184512/D3E804320C4-Maintenance","specific",
      "This is the regular Bentley service visit. The table on pages 59–60 lists additional work at two, three and five years or the corresponding mileage, whichever comes first.|這是賓利定期保養週期。手冊第 59–60 頁另列每兩年、三年及五年或相應里程的附加項目，以先到者為準。|这是宾利定期保养周期。手册第 59–60 页另列每两年、三年及五年或相应里程的附加项目，以先到者为准。|Bentley 기본 정기 방문 일정입니다. 59~60쪽 표에는 2·3·5년 또는 그에 해당하는 주행거리 중 먼저 도달할 때의 추가 작업이 나옵니다.");
  }
  if((ca||us)&&b==="Lamborghini"&&!kind){
    // Dated North American STO handbook, pp. 306 and 317.
    if(ca&&y===2021&&s==="HURACAN STO"&&engine==="5.2 L · 10 cyl"&&r.gear==="AM7"){
      const handbook="https://www.scribd.com/document/716919085/STO-Owners-Manual";
      return found({visit:[Math.round(9320*1.609344),12],brakeFluid:[0,24]},handbook,"specific",
        "The North American STO handbook lists service every 9,320 mi (about 15,000 km) or one year, whichever comes first. Change brake fluid at least every two years.|北美版 STO 手冊列明每 9,320 英里（約 15,000 公里）或一年保養一次，以先到者為準。煞車油至少每兩年更換一次。|北美版 STO 手册列明每 9,320 英里（约 15,000 公里）或一年保养一次，以先到者为准。制动液至少每两年更换一次。|북미 STO 설명서에 따르면 9,320마일(약 15,000km) 또는 1년 중 먼저 도달할 때마다 정비하세요. 브레이크액은 적어도 2년마다 교환하세요.",
        {sources:[handbook,"https://www.manualslib.com/manual/3723878/Lamborghini-Huracan-Sto-2021.html"]});
    }
    // The L147/148 schedule from MY06 includes a separate running-in visit before the regular grid.
    const murci=/^(?:L-147\/148 )?MURCIELAR?GO(?: ROADSTER)?$/.test(s);
    const six=ca?/^(AS6|M6)$/.test(r.gear):r.drive==="AWD"&&/^(Automatic \(S6\)|Manual 6-spd)$/.test(r.gear);
    if(murci&&six&&y>=2006&&y<=2010&&parseFloat(engine)===(y===2006?6.2:6.5)&&/12 cyl/.test(engine)){
      const d=us?7500:12000,manual=/^M/.test(r.gear);
      const sheet="https://manuals.plus/m/25495922c0a4e7d6ff71a6623e2f2f9bdae58b42c7e75cb5bbff9d5d9d2de3df";
      const spec={oil:[d,12],brakeFluid:[0,12],cabin:[2*d,24],frontDiff:[2*d,24],rearDiff:[2*d,24],air:[4*d,48],fuelFilter:[4*d,48],plug:[4*d,48]};
      if(manual)spec.mt=[2*d,24];
      // Only the brake fluid instruction is an uncapped age-only rule. Keep the ten-year table anchored to delivery.
      const marks={};
      for(const [key,[distance,months]] of Object.entries(spec))if(distance){
        marks[key]=Array.from({length:Math.floor(120/months)},(_,i)=>[(i+1)*distance,(i+1)*months]);
      }
      return found(spec,sheet,"specific",
        "Check for a separate first oil and filter change at 1,500 mi (2,500 km) or 0.2 years, about 10 weeks. From new, change oil at least annually and the cabin filter at least every two years. Change gearbox oil with the differential oils, including on e-gear cars. On dusty roads or in difficult traffic, check the earlier two-year air filter and spark plug recommendations. Consult the service booklet after year 10.|先核對磨合期首次更換機油及濾芯的紀錄，期限為 2,500 公里（1,500 英里）或約 10 星期。從新車起計，機油至少每年更換，車廂濾芯至少每兩年更換。變速箱油與差速器油一同更換，亦適用於 e-gear 車型。多塵或交通環境惡劣時，請查閱每兩年提早更換空氣濾芯和火星塞的建議。第 10 年後請核對保養手冊。|先核对磨合期首次更换机油及滤芯的记录，期限为 2,500 公里（1,500 英里）或约 10 周。从新车起算，机油至少每年更换，空调滤芯至少每两年更换。变速箱油与差速器油一同更换，也适用于 e-gear 车型。多尘或交通环境恶劣时，请查阅每两年提早更换空气滤芯和火花塞的建议。第 10 年后请核对保养手册。|1,500마일(2,500km) 또는 0.2년(약 10주) 시점에 별도 첫 오일 및 필터 교환이 있는지 확인하세요. 신차부터 오일은 최소 매년, 실내 공기 필터는 최소 2년마다 교환하세요. e-gear 차량도 디퍼렌셜 오일과 변속기 오일을 함께 교환합니다. 먼지가 많거나 교통 상황이 나쁘면 에어 필터와 점화 플러그의 2년 조기 교환 권장 사항을 확인하세요. 10년 이후는 정비 책자를 참고하세요.",
        {marks,sources:[sheet,"https://www.carmanualsonline.info/lamborghini-murci%C3%A9lago-2009-service-repair-manual/16"]});
    }
  }

  // Aston Martin After Sales, Issue 3 (July 2012) and Standard Service Check Sheet, Issue 3 (August 2016).
  if((ca||us)&&b==="Aston Martin"&&!kind){
    const step=(n,m=0)=>[n*(us?10000:16000),m];
    const eight=/^4\.7 L · 8 cyl$/.test(engine),twelve=/^(5\.9|6\.0) L · 12 cyl$/.test(engine);
    const earlier=(y===2005&&/^DB9(?: COUPE MANUAL| VOLANTE(?: MANUAL)?)?$/.test(s)||y===2012&&/^(DB9|RAPIDE)$/.test(s)||[2009,2010,2012].includes(y)&&/^DBS(?: #| COUPE)?$/.test(s)||[2011,2012].includes(y)&&s==="V12 VANTAGE")&&twelve||eight&&(y===2010&&s==="V8 VANTAGE"||[2011,2012].includes(y)&&/^V8 VANTAGE(?: S)?$/.test(s));
    const later=y>=2014&&y<=2016&&(eight&&/^(V8 VANTAGE(?: S)?|VANTAGE GT)$/.test(s)||twelve&&/^(DB9(?: GT)?|V12 VANTAGE S|RAPIDE(?: S)?|VANQUISH)$/.test(s));
    if(earlier||later){
      const sheet=earlier?"https://aston1936.com/wp-content/uploads/2016/01/aston-martin-vehicle-maintenance-checklist.pdf#page=1":"https://www.m-auto.co.jp/blog/astonmartin/wp-content/uploads/sites/2/2017/03/aml-vehicle-maintenance-check-sheet-iss-3-08-2016.pdf#page=1";
      const book=y===2009?"https://manuals.plus/m/6abab7f0e88319e57ce04dd04a17aa19eeffcc97795fce4afcddcbb7d8536550":y===2012&&eight?"https://www.astonmartin.com/guides/CG33-19A321-HA.pdf":y===2015&&s==="VANQUISH"?"https://www.manualslib.com/manual/3562705/Aston-Martin-Vanquish-2015.html":"";
      const spec={oil:step(1,12),plug:step(7),brakeFluid:earlier?[0,twelve?12:24]:step(2,24)};
      if(earlier)Object.assign(spec,{cool:step(5,60),cabin:step(2,24),air:eight?step(3,36):step(2,24)});
      else spec.cool=[0,60];
      if(/^M/.test(r.gear))spec.mt=step(4,earlier?48:0);
      if(/^AS?\d|^Automatic \(S/.test(r.gear))spec.rearDiff=step(4,earlier?48:0);
      return found(spec,sheet,"specific","These recurring services come from an archived Aston Martin checklist. Check your handbook for a separate first inspection, earlier limits and any extra work for your gearbox.|定期保養項目來自 Aston Martin 原廠保養表存檔。請查閱車主手冊，確認首次檢查、較早的期限及變速箱的額外保養項目。|定期保养项目来自 Aston Martin 原厂保养表存档。请查阅车主手册，确认首次检查、较早的期限及变速箱的额外保养项目。|보관된 Aston Martin 점검표의 반복 정비 항목입니다. 별도 최초 점검, 더 이른 한도와 변속기 추가 작업은 설명서를 확인하세요.",book?{sources:[sheet,book]}:{});
    }
    const dbs=/^DBS(?: SUPERLEGGERA)?$/.test(s)&&/^5\.2 L · 12 cyl/.test(engine);
    if(y===2019&&(dbs||ca&&s==="RAPIDE AMR"&&twelve)&&/^(A8|Automatic \(S8\))$/.test(r.gear)){
      const book=dbs?"https://manuals.plus/m/a5361c1b21cc0cc8106b9736116e994170e2afb0b42631655dce94770730ecf5":"https://manuals.plus/m/67bc5f0f72f1defa55d8b5a3dfbf6f302fbcb6711dad40d13a17003df727bb66";
      return found({oil:step(1,12),brakeFluid:step(2,24),rearDiff:step(6),plug:step(dbs?8:7),cool:[0,60]},book,"specific","See the Service tables in the archived North American owner’s guide. The differential oil has its own schedule, separate from the gearbox fluid.|請參閱北美版車主手冊存檔的保養表。差速器油與變速箱油有各自的保養周期。|请参阅北美版车主手册存档的保养表。差速器油与变速箱油有各自的保养周期。|보관된 북미 사용 설명서의 정비표를 확인하세요. 디퍼렌셜 오일은 변속기 오일과 교환 주기가 다릅니다.");
    }
  }

  // US Sports Series handbook §3.9. The alert lead time is not a service interval.
  if(us&&b==="Mclaren Automotive"&&r.drive==="RWD"&&!kind&&engine==="3.8 L · 8 cyl · Turbo"&&["Automatic 7-spd","Automatic (AM-S7)"].includes(r.gear)){
    const sports=(s==="570S COUPE"&&y>=2016&&y<=2020)||(s==="570GT"&&y>=2017&&y<=2019)||(s==="570S SPIDER"&&y>=2018&&y<=2020)||(s==="540C COUPE"&&y===2018);
    if(sports)return found({},"https://mclaren-web.s3.eu-west-2.amazonaws.com/files/Owner%20Manual%20-%20Sports%20Series%20-%20US%20-%20English.pdf#page=188","monitor",
      "Open Vehicle Info and select Service Interval. Use the earlier of the time and distance shown. The display starts reminding you about 30 days or 625 miles before service. This is advance notice. Your Service and Warranty Guide lists the work for that visit.|開啟 Vehicle Info，選擇 Service Interval，按畫面上的剩餘時間或里程，以先到者為準。系統會提前約 30 天或 625 英里提示。這是預告時間。該次保養項目請查閱保養及保固手冊。|打开 Vehicle Info，选择 Service Interval，按画面上的剩余时间或里程，以先到者为准。系统会提前约 30 天或 625 英里提示。这是预告时间。该次保养项目请查阅保养及保修手册。|Vehicle Info에서 Service Interval을 선택하세요. 표시되는 기간 또는 거리 중 먼저 도달하는 기준을 따르세요. 약 30일 또는 625마일 전부터 나오는 표시는 사전 알림입니다. 해당 작업은 서비스 및 보증 안내서를 확인하세요.");
  }
});
