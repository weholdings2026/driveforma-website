"use strict";
// Resolve only a matching region, model, year and equipment group.
(window.LaneSchedules ||= []).push(function(r,{c,y,b,model,engine,kind,us,ca,s,ev,guide,found,general,minder,basic,manual,hondas}){
  if(ca&&b==="Subaru"){
   // The shared North American owner's manuals cover Canadian models. Only use
   // intervals in the manual itself, independently of the US warranty table.
   const litre=parseFloat(engine);
   const key=!kind&&s==="XV CROSSTREK AWD"&&litre===2&&/^(AV6?|M5)$/.test(r.gear)?"XV":
    kind==="HEV"&&s==="XV CROSSTREK HYBRID AWD"&&litre===2&&r.gear==="AV6"?"XH":
    !kind&&s==="CROSSTREK AWD"&&(litre===2||y===2021&&litre===2.5)&&/^(AV[78]|M6)$/.test(r.gear)?"CT":
    !kind&&s==="ASCENT AWD"&&litre===2.4&&r.gear==="AV8"?"AS":
    kind==="PHEV"&&s==="CROSSTREK HYBRID AWD"?"PH":
    !kind&&s==="BRZ"&&litre===2.4&&/^(M6|AS6)$/.test(r.gear)?"BR":"";
   const doc={
    XV2013:"https://pdfcoffee.com/2013-subaru-xv-crosstrek-88571-pdf-free.html",
    XV2014:"https://manuals.plus/m/3d76b6fbf4a0f3cb398c721dab8f19a77a1c158dc8303b0502addd64160eef7a",
    XH2015:"MSA5M1524CSTIS",
    XV2016:"MSA5M1601AIMPSTIS020116",
    CT2019:"https://viewer.joomag.com/manuels-subaru-crosstrek-manuel-du-propri%C3%A9taire-crosstrek-2019/0100824001532546333/p443",
    CT2020:"MSA5M2007C_STIS-opt",
    CT2021:"MSA5M2107B_STIS-Opt",
    AS2019:"MSA5M1900B_STIS",
    AS2020:"MSA5M2000B_STIS-opt",
    AS2021:"https://manuals.plus/m/665e76e25cd0f8c67d3fc92af71f0b3a14add8de09bf6870aba51a53981c4777",
    AS2023:"MSA5M2300A_STIS-Opt",
    PH2020:"https://www.manualzz.com/doc/53370341/subaru-2020-crosstrek-hybrid-owner-s-manual",
    PH2021:"MSA5M2108A_STIS-OPT",
    PH2023:"MSA5M2308A_STIS-Opt",
    BR2023:"MSA5M2306A_STIS-Opt"
   }[key+y];
   if(doc){
    const url=doc.startsWith("https:")?doc:"https://techinfo.subaru.com/stis/doc/ownerManual/"+doc+".pdf";
    // 2019 Crosstrek still says 12,000 km. Ascent already says 10,000 km that year.
    const spec={cool:[220000,132,0,0],rotate:[key==="XV"||key==="XH"||key+y==="CT2019"?12000:10000,0]};
    const sources=[url];
    if(key+y==="CT2019")sources.push("https://manuals.plus/m/6b84e5d624d539e30257b5c6f1840e755a014ee6a52cc99eee3eb8db0f1d549c");
    sources.push(guide);
    const advice="The first engine coolant change assumes unmixed, factory-filled Subaru Super Coolant. Mixing coolant types can shorten its life. Check the Canadian warranty and service booklet for oil changes and other work.|首次更換引擎冷卻液的週期適用於未混用其他冷卻液的原廠 Subaru Super Coolant。混用可縮短使用壽命。機油更換及其他保養請查閱加拿大保固及保養手冊。|首次更换发动机冷却液的周期适用于未混用其他冷却液的原厂 Subaru Super Coolant。混用可能缩短使用寿命。机油更换及其他保养请查阅加拿大保修及保养手册。|엔진 냉각수의 첫 교환 시기는 출고 시 주입된 Subaru Super Coolant에 다른 냉각수를 섞지 않은 경우에 적용됩니다. 혼합하면 수명이 짧아질 수 있습니다. 엔진 오일 교환과 기타 정비는 캐나다 보증 및 정비 책자를 확인하세요.";
    return found(spec,url,"specific",advice,{sources});
   }
   // Subaru Canada's public BRZ fluid recommendations do not distinguish model years.
   // Keep them at brand scope and never replace a booklet-backed entry.
   if(!kind&&litre===2&&([2013,2014,2015,2016,2017,2019,2020].includes(y)&&s==="BRZ"||y===2020&&s==="BRZ TS")&&/^(M6|AS6)$/.test(r.gear)){
    const spec={rearDiff:[96000,48],cool:[220000,132,120000,72]};
    if(r.gear==="M6")spec.mt=[96000,48];
    else spec.at=[110000,66];
    return found(spec,guide,"brand","Subaru Canada lists these BRZ fluid recommendations without a model year. Confirm the intervals for your year and transmission in the Canadian service booklet. Severe use may call for earlier changes.|加拿大 Subaru 列出的 BRZ 油液更換建議未區分年份。請按年份及變速箱核對加拿大保養手冊。嚴苛用車可能要提早更換。|加拿大斯巴鲁列出的 BRZ 油液更换建议未区分年份。请按年份及变速箱核对加拿大保养手册。严苛用车可能要提前更换。|스바루 캐나다의 BRZ 오일 교환 권장 주기는 연식별로 구분되지 않습니다. 캐나다 정비 책자에서 연식과 변속기에 맞는 주기를 확인하세요. 가혹 조건에서는 더 일찍 교환해야 할 수 있습니다.");
   }
  }

  if(us&&b==="Mazda"&&kind==="HEV"&&r.drive==="4WD"){
   const note="Follow the wrench if it appears sooner. Use the shorter oil interval for prolonged idling or low speeds, or driving mainly on unpaved or mountain roads.|扳手燈提早亮起時請依提示保養。如長時間怠速或低速行駛，或主要行駛於未鋪裝道路或山路，請採用較短的換油週期。|扳手灯提前亮起时请依提示保养。如长时间怠速或低速行驶，或主要行驶于未铺装道路或山路，请采用较短的换油周期。|렌치 표시등이 먼저 켜지면 안내에 따르세요. 장시간 공회전하거나 저속으로 주행하는 경우 또는 주로 비포장도로나 산길을 달리는 경우에는 더 짧은 오일 교환 주기를 적용하세요.";
   const visits={air:4,brakes:1,coolantCheck:1,brakeFluid:2,brakeLines:2,steering:2,suspension:2,boots:2,bolts:2};
   if(y===2027&&s==="CX-90 4WD"&&engine==="3.3 L · 6 cyl · Turbo · HEV"&&r.gear==="Automatic (S8)")
    return found({oil:[10000,12],oilSevere:[5000,6],rotate:[7500,0],tires:[7500,12],cabin:[30000,24],plug:[40000,0],cool:[120000,120,60000,60],kit:[0,12]},
     "https://www.manualzz.com/doc/91521757/mazda-cx-90-2027-owner-s-manual","specific",note,{flexible:true,visits});
  }

  if((us||ca)&&b==="Nissan"&&y===2027&&!kind){
   // Nissan's 2027 North American manuals address both countries in the
   // maintenance chapter. Match each catalogue independently. The factory
   // tables provide both units, starting with the linked normal service.
   const cvt="Automatic (variable gear ratios)",nine="Automatic (S9)";
   const match=ca?[
    ["armada",517,/^ARMADA 4WD(?: PRO-4X)?$/,"3.5 L · 6 cyl","AS9","4WD"],
    ["kicks",487,/^KICKS(?: AWD)?$/,"2.0 L · 4 cyl","AV",s==="KICKS"?"":"AWD"],
    ["murano",450,/^MURANO AWD$/,"2.0 L · 4 cyl","AS9","AWD"],
    ["pathfinder",516,/^PATHFINDER 4WD(?: ROCK CREEK)?$/,"3.5 L · 6 cyl","AS9","4WD"],
    ["rogue",488,/^ROGUE AWD(?: ROCK CREEK)?$/,"1.5 L · 3 cyl","AV8","AWD"],
    ["sentra",450,/^SENTRA (?:S|SL\/SV|SR)$/,"2.0 L · 4 cyl","AV",""]
   ].find(([,,model,motor,gear,drive])=>model.test(s)&&engine===motor&&r.gear===gear&&(r.drive||"")===drive): [
    ["altima",394,/^ALTIMA(?: AWD)?$/,"2.5 L · 4 cyl",cvt],
    ["armada",517,/^ARMADA (?:2WD|4WD(?: PRO-4X)?)$/,"3.5 L · 6 cyl · Turbo",nine],
    ["frontier",411,/^FRONTIER (?:2WD|4WD(?: PRO4X)?)$/,"3.8 L · 6 cyl",nine],
    ["kicks",487,/^KICKS (?:AWD|FWD)$/,"2.0 L · 4 cyl",cvt],
    ["murano",450,/^MURANO AWD$/,"2.0 L · 4 cyl · Turbo",nine],
    ["pathfinder",516,/^PATHFINDER (?:2WD|4WD(?: PLATINUM| ROCK CREEK)?)$/,"3.5 L · 6 cyl",nine],
    ["rogue",488,/^ROGUE (?:AWD(?: ROCK CREEK)?|FWD)$/,"1.5 L · 3 cyl · Turbo","Automatic (AV-S8)"],
    ["sentra",450,/^SENTRA (?:SR|WITH (?:SPORT\/)?NORMAL\/ECO MODES)$/,"2.0 L · 4 cyl",cvt]
   ].find(([,,model,motor,gear])=>model.test(s)&&engine===motor&&r.gear===gear);
   if(match){
    const [name,page]=match,frontier=name==="frontier",short=name==="murano"||name==="rogue";
    const k=ca?(short?12000:16000):frontier?15000:short?7500:10000;
    const q={oil:frontier?[7500,6]:[k,12],rotate:frontier?[7500,6]:[k,12],
     cabin:[k,12],brakes:[k,12],brakeLines:[k,12],brakeFluid:[k*2,24],air:[ca?48000:30000,frontier?24:short?48:36]};
    if(!frontier||r.drive==="4WD")q.boots=[k,12];
    if(frontier||name==="armada"){
     q.atCheck=[k,12];
     q.rearDiffCheck=[k,12];
     if(r.drive==="4WD")q.frontDiffCheck=[k,12];
    }
    if(frontier)q.propService=[k,12];
    const note=ca?
     "Standard intervals from Nissan’s North American manual. Follow an earlier oil reminder. Check the severe-use table for shorter intervals.|依日產北美車主手冊的一般保養週期。如換油提示提早出現，請依提示換油。嚴苛使用時請查閱較短的保養週期。|依日产北美车主手册的一般保养周期。如换油提示提前出现，请依提示换油。严苛使用时请查阅较短的保养周期。|닛산 북미 사용 설명서의 일반 정비 주기입니다. 오일 교환 알림이 먼저 뜨면 그에 따르세요. 가혹 조건에서는 해당 정비표의 더 짧은 주기를 확인하세요.":frontier?
     "Use Nissan’s severe schedule if applicable. Grease the propeller shaft again after immersion in water.|嚴苛使用時請依日產的嚴苛保養表。傳動軸浸水後請重新加注潤滑脂。|严苛使用时请依日产的严苛保养表。传动轴浸水后请重新加注润滑脂。|가혹 조건에서는 닛산의 가혹 조건 정비표를 따르세요. 프로펠러 샤프트가 물에 잠겼다면 그리스를 다시 주입하세요.":
     "Follow an earlier oil reminder and reset it after service. Check Nissan’s severe-use table for shorter intervals.|如換油提示提早出現，請依提示換油並重設提醒。嚴苛使用時請查閱日產的嚴苛保養表。|如换油提示提前出现，请依提示换油并重置提醒。严苛使用时请查阅日产的严苛保养表。|오일 교환 알림이 먼저 뜨면 그에 따라 교환하고 알림을 초기화하세요. 가혹 조건에서는 닛산의 가혹 조건 정비표에 따라 주기를 단축하세요.";
    return found(q,"https://www.nissanusa.com/content/dam/Nissan/us/manuals-and-guides/"+name+"/2027/2027-nissan-"+name+"-owner-manual.pdf#page="+page,"specific",note,{flexible:!frontier});
   }
  }

  if(ca&&b==="Nissan"&&y===2027&&kind==="BEV"&&r.gear==="A1"){
   const leaf=/^LEAF (?:PLATINUM\+|S\+|SV\+|S)$/.test(s)&&engine===(s==="LEAF S"?"BEV · 130 kW":"BEV · 160 kW");
   const ariya=/^ARIYA (?:PLATINUM\+ E-4ORCE|SV\+ E-4ORCE|SV)$/.test(s)&&engine===(s==="ARIYA SV"?"BEV · 160 kW":"BEV · 290 kW");
   if(leaf||ariya)return general({cabin:[24000,12],brakeFluid:[48000,0],keyBattery:[72000,36]},
    "https://www.nissan.ca/service/service-maintenance/electric-vehicles.html",
    "These are Nissan Canada’s general EV intervals for the LEAF and ARIYA. Confirm the schedule in your 2027 manual.|這是日產加拿大為 LEAF 和 ARIYA 列出的一般電動車保養週期。請查閱 2027 年式車主手冊確認。|这是日产加拿大为 LEAF 和 ARIYA 列出的一般电动车保养周期。请查阅 2027 年款车主手册确认。|닛산 캐나다에서 안내하는 LEAF와 ARIYA의 일반 전기차 정비 주기입니다. 2027년형 사용 설명서에서 확인하세요.");
  }

  // Scion Canada C0TCI-WMR15-01, pp. 25–26 and engine air filter explanation. Both alternating visits include oil and filter.
  if(ca&&b==="Scion"&&y===2015&&!kind&&({TC:"2.5",XB:"2.4",IQ:"1.3","FR-S":"2.0"})[s]===engine.split(" ")[0]){
   const fr=s==="FR-S",spec={oil:[8000,6],air:[48000,0],brakeService:[32000,24],brakeFluid:[48000,36],cool:[160000,120,80000,60],plug:fr?[96000,72]:[192000,144]};
   if(s!=="IQ")spec.cabin=[16000,12];
   if(fr){
    spec.fuelFilter=[96000,72];
    if(r.gear==="AS6")spec.at=[96000,72];
   }
   const note=s==="IQ"?"Clean the cabin filter mesh every 16,000 km or 12 months. Scion Canada includes oil and filter changes in both types of visit. See pages 25–26 for special driving conditions.|每 16,000 公里或 12 個月清潔車廂濾網。加拿大 Scion 的兩種保養均包括更換機油和濾芯。特殊駕駛情況請參閱第 25 至 26 頁。|每 16,000 公里或 12 个月清洁座舱滤网。加拿大 Scion 的两种保养均包括更换机油和滤芯。特殊驾驶情况请参阅第 25 至 26 页。|16,000km 또는 12개월마다 실내 공기 필터의 망을 청소하세요. 사이언 캐나다는 두 가지 정비 방문 모두에 엔진 오일과 필터 교환을 포함합니다. 특수 운행 조건은 25~26쪽을 확인하세요.":"Scion Canada includes oil and filter changes in both types of visit. The more extensive service starts at 32,000 km or 24 months and repeats every 16,000 km or 12 months. See pages 25–26 for special driving conditions.|加拿大 Scion 的兩種保養均包括更換機油和濾芯。較全面的保養從 32,000 公里或 24 個月開始，之後每 16,000 公里或 12 個月一次。特殊駕駛情況請參閱第 25 至 26 頁。|加拿大 Scion 的两种保养均包括更换机油和滤芯。较全面的保养从 32,000 公里或 24 个月开始，之后每 16,000 公里或 12 个月一次。特殊驾驶情况请参阅第 25 至 26 页。|사이언 캐나다는 두 가지 정비 방문 모두에 엔진 오일과 필터 교환을 포함합니다. 종합 정비는 32,000km 또는 24개월에 시작하고 이후 16,000km 또는 12개월마다 반복합니다. 특수 운행 조건은 25~26쪽을 확인하세요.";
   return found(spec,"https://usersmanualguide.com/scion/automobile/2015-series/operating-manual/1vtbw?page=27","specific",note,{sources:["https://usersmanualguide.com/scion/automobile/2015-series/operating-manual/1vtbw?page=27","https://www.toyota.ca/en/owners/manuals/"]});
  }

  // Verified Nissan and Infiniti model-year service tables. Each row stores
  // source host, URL parameters, interval profile and any severe brake fluid limits.
  if((us||ca)&&(b==="Nissan"||b==="Infiniti")&&(!kind||kind==="Diesel")&&!/TAXI|HYBRID|FLEX|FFV|E85|NISMO|PHEV|PLUG.IN|ROGUE SELECT|KICKS PLAY/i.test(s+" "+engine)){
    const family=(b==="Nissan"?/^(TITAN XD|ROGUE SPORT|VERSA NOTE|FRONTIER|TITAN|ROGUE|VERSA|MAXIMA|ALTIMA|KICKS|QUEST|MURANO|PATHFINDER|SENTRA|JUKE|XTERRA|MICRA|ARMADA)\b/:/^(QX60|QX50|QX55|QX30|QX70|QX80|QX56|Q50|G37|FX35|FX45|EX35|M35|M45)\b/).exec(s)?.[1];
    const slug=family?.toLowerCase().replaceAll(" ","-");
    const table={"US":{"frontier":{"2007":[0,0,0],"2020":[1,1,1,10000,12],"2021":[0,0,2,10000,12],"2022":[0,2,2,10000,12],"2023":[0,3,2,10000,12],"2026":[1,4,3,10000,12]},
      "pathfinder":{"2006":[1,4,15],"2007":[0,0,16],"2024":[0,0,17,10000,12],"2026":[1,4,4,10000,12]},
      "rogue":{"2026":[1,4,5,7500,12]},
      "sentra":{"2006":[0,0,6],"2007":[1,0,0]},
      "altima":{"2005":[0,0,7],"2007":[0,0,8],"2017":[0,5,9,10000,12]},
      "murano":{"2005":[1,6,7],"2006":[1,4,10],"2007":[1,4,6],"2021":[1,4,11,10000,12],"2022":[0,0,12,10000,12],"2024":[1,0,13,10000,12],"2026":[1,4,14,7500,12]},
      "titan":{"2005":[0,0,6],"2006":[0,0,18],"2007":[0,0,19],"2017":[0,4,20],"2018":[1,4,22,10000,12],"2019":[0,0,23,10000,12],"2021":[1,4,24,10000,12],"2022":[0,0,26,10000,12],"2023":[0,0,27,10000,12],"2024":[1,6,12,10000,12]},
      "titan-xd":{"2017":[0,4,21,10000,12],"2018":[1,7,20],"2019":[0,0,21,10000,12],"2020":[0,8,25]},
      "maxima":{"2005":[1,4,28],"2006":[0,0,29],"2007":[0,0,7],"2022":[0,0,12,10000,12]},
      "armada":{"2006":[1,4,30],"2007":[0,0,31],"2021":[0,4,12,10000,12],"2024":[1,4,32,10000,12],"2026":[1,1,33,10000,12]},
      "kicks":{"2020":[0,4,35,10000,12],"2021":[1,4,12,10000,12],"2023":[1,0,34]},
      "quest":{"2005":[0,0,19],"2006":[1,4,29],"2007":[1,6,19]},
      "xterra":{"2005":[0,9,29],"2006":[0,0,19],"2007":[0,0,7]},
      "juke":{"2017":[0,0,36,10000,12]},
      "qx60":{"2017":[2,10,37],"2023":[2,0,38,10000,12],"2024":[3,0,38,10000,12],"2026":[3,10,14,7500,12]},
      "qx80":{"2017":[2,0,39],"2020":[2,0,40,10000,12]},
      "qx50":{"2021":[2,0,41,7500,12],"2022":[2,0,41,7500,12]},
      "qx70":{"2017":[3,0,42,10000,12]},
      "qx30":{"2019":[2,0,43]},
      "q50":{"2016":[3,10,44,10000,12]},
      "g37":{"2008":[2,0,45]},
      "fx35":{"2005":[2,0,7],"2006":[2,0,7],"2007":[2,0,46],"2008":[2,0,47],"2009":[3,10,48]},
      "fx45":{"2006":[2,0,7],"2007":[2,0,49]},
      "m35":{"2006":[2,0,7],"2007":[3,10,50],"2008":[2,0,47]},
      "m45":{"2006":[2,0,7],"2009":[2,0,29]},
      "qx56":{"2005":[2,0,15],"2007":[2,0,6],"2009":[2,0,18]},
      "rogue-sport":{"2021":[1,1,12,10000,12]}},
      "CA":{"armada":{"2012":[4,11,51],"2017":[4,12,71,16000,12],"2022":[4,12,73,16000,12],"2025":[4,12,96,16000,12],"2026":[4,12,97,16000,12]},
      "frontier":{"2008":[4,11,51],"2013":[4,12,84],"2017":[4,12,52],"2019":[4,12,52],"2024":[4,12,85]},
      "rogue":{"2008":[4,12,53],"2009":[4,12,57],"2011":[4,12,84],"2012":[4,12,86,24000,12],"2013":[4,12,87],"2014":[4,12,88,16000,12],"2015":[4,12,54,16000,12],"2026":[4,12,56,12000,12]},
      "titan":{"2005":[4,15,58],"2006":[4,12,58],"2007":[4,11,51],"2013":[4,12,55],"2014":[4,11,68,16000,12],"2017":[4,12,71,16000,12],"2018":[4,12,71,16000,12],"2019":[4,11,63]},
      "sentra":{"2005":[4,12,55],"2007":[4,12,51],"2009":[4,13,57],"2010":[4,12,58],"2012":[4,12,55],"2013":[4,12,60,24000,12],"2014":[4,12,59,16000,12],"2020":[4,11,108,16000,12]},
      "altima":{"2005":[4,12,55],"2008":[4,12,61],"2009":[4,12,55],"2010":[4,11,55],"2013":[4,12,62,24000,12],"2014":[4,11,63],"2017":[4,12,64,16000,12],"2019":[4,11,109]},
      "murano":{"2006":[4,12,89],"2007":[4,12,87],"2009":[4,12,90],"2010":[4,11,51],"2011":[4,11,62,24000,12],"2014":[4,12,59,16000,12],"2017":[4,12,91,16000,12],"2018":[4,11,110],"2022":[4,12,66],"2023":[4,12,65,16000,12],"2026":[4,12,92,12000,12]},
      "pathfinder":{"2005":[4,12,51],"2010":[4,12,51],"2014":[4,11,63],"2018":[4,12,93,16000,12],"2019":[4,14,64,16000,12],"2024":[4,12,67,16000,12]},
      "titan-xd":{"2016":[4,12,69,16000,12],"2017":[4,11,70]},
      "maxima":{"2009":[4,12,87],"2017":[4,11,63],"2021":[4,12,73,16000,12],"2023":[4,12,94]},
      "versa-note":{"2015":[4,12,83,16000,12],"2017":[4,12,71,16000,12],"2018":[4,12,71,16000,12]},
      "kicks":{"2023":[4,11,72],"2024":[4,12,73,16000,12],"2026":[4,12,74,16000,12]},
      "micra":{"2015":[4,12,75],"2017":[4,12,76,16000,12],"2019":[4,12,64,16000,12]},
      "quest":{"2012":[4,12,77,24000,12]},
      "xterra":{"2005":[4,12,55],"2007":[4,12,53],"2008":[4,12,87],"2009":[4,12,57],"2012":[4,11,51],"2013":[4,12,98,24000,12],"2015":[4,12,59,16000,12]},
      "qx60":{"2014":[5,16,59,16000,12],"2016":[5,16,101,16000,12],"2023":[5,16,78,16000,12],"2024":[5,16,74,16000,12],"2025":[5,16,102,12000,12]},
      "qx50":{"2016":[5,16,104,16000,12],"2020":[5,16,79],"2021":[5,16,80],"2022":[5,16,105,12000,12],"2024":[5,16,81]},
      "g37":{"2009":[5,16,51],"2010":[5,16,55],"2012":[5,17,82,24000,12],"2013":[5,16,107,24000,12]},
      "m45":{"2006":[5,16,55],"2008":[5,16,51]},
      "versa":{"2007":[4,12,95]},
      "juke":{"2011":[4,12,99],"2014":[4,12,100],"2015":[4,12,59,16000,12],"2017":[4,12,71,16000,12]},
      "qx80":{"2016":[5,16,59,16000,12],"2023":[5,16,103]},
      "qx55":{"2025":[5,16,106,12000,12]},
      "q50":{"2014":[5,16,54,16000,12]},
      "fx35":{"2012":[5,16,99]},
      "m35":{"2006":[5,16,55],"2007":[5,16,51],"2008":[5,11,51]},
      "ex35":{"2012":[5,16,84]}}};
    const entry=table[c]?.[slug]?.[y];
    if(entry){
      const hosts=["https://www.nissanusa.com","https://maintenance-schedules.nissanusa.com","https://www.infinitiusa.com","https://maintenance-schedules.infinitiusa.com","https://maintenance-schedules.nissan.ca","https://maintenance-schedules.infiniti.ca"];
      const tails=["?LocaleID=en_US&RegionID=1","","?LocaleID=en_US&MakeID=67&ModelID=883&RegionID=1&YearID=2022","?LocaleID=en_US&MakeID=67&ModelID=883&RegionID=1&YearID=2023","?LocaleID=en_US&MakeID=67&RegionID=1","?LocaleID=en_US&ModelID=881&YearID=2017","?LocaleID=en_US&MakeID=67","?LocaleID=en_US&MakeID=67&ModelID=25163&YearID=2018","?LocaleID=en_US&ModelID=25163&YearID=2020","?LocaleID=en_US&MakeID=67&ModelID=901&RegionID=1&YearID=2005","?LocaleID=en_US&MakeID=68&RegionID=1","?LocaleID=en_CA&RegionID=2","?LocaleID=en_CA&MakeID=67&RegionID=2","?LocaleID=en_CA&MakeID=67&ModelID=899&RegionID=2&YearID=2009","?LocaleID=en_CA&MakeID=67","?LocaleID=en_CA&MakeID=67&ModelID=2440&RegionID=2&YearID=2005","?LocaleID=en_CA&MakeID=68&RegionID=2","?LocaleID=en_CA&MakeID=68&ModelID=6616&RegionID=2&YearID=2012"];
      const profiles=[{"oil":[7500,6],"oilSevere":[3750,3],"cool":[60000,48,30000,24]},
        {"oil":[7500,6],"oilSevere":[5000,6],"plug":[105000,0],"air":[30000,24],"brakeFluid":[30000,24],"cabin":[15000,12],"cool":[105000,84,75000,60]},
        {"oil":[7500,6],"oilSevere":[5000,6],"plug":[105000,84],"air":[30000,24],"brakeFluid":[30000,24],"cabin":[15000,12],"cool":[105000,84,75000,60]},
        {"oil":[7500,6],"oilSevere":[5000,6],"air":[30000,24],"brakeFluid":[30000,24],"cabin":[15000,12]},
        {"oil":[10000,12],"plug":[105000,126],"air":[30000,36],"brakeFluid":[20000,24],"cabin":[10000,12],"cool":[105000,84,75000,60]},
        {"oil":[7500,12],"plug":[60000,96],"air":[30000,48],"brakeFluid":[15000,24],"cabin":[7500,12],"cool":[105000,84,75000,60]},
        {"oil":[7500,6],"oilSevere":[3750,3]},
        {"oil":[7500,6],"oilSevere":[3750,3],"plug":[105000,84],"air":[30000,24],"cabin":[15000,12],"rotate":[7500,0],"cool":[60000,48,30000,24]},
        {"oil":[7500,6],"oilSevere":[3750,3],"plug":[105000,84],"air":[30000,24],"cabin":[15000,12],"cool":[60000,48,30000,24]},
        {"oil":[5000,6],"plug":[105000,0],"air":[30000,36],"brakeFluid":[20000,24],"rotate":[5000,0],"cool":[105000,84,75000,60]},
        {"oil":[7500,6],"oilSevere":[3750,3],"air":[30000,24],"cabin":[15000,12],"cool":[60000,48,30000,24]},
        {"oil":[7500,6],"oilSevere":[5000,6],"plug":[105000,84],"brakeFluid":[30000,24],"cabin":[15000,12],"cool":[105000,84,75000,60]},
        {"oil":[7500,6],"oilSevere":[5000,6],"plug":[105000,84],"air":[30000,24],"brakeFluid":[30000,24],"cabin":[15000,12],"rotate":[7500,6],"cool":[105000,84,75000,60]},
        {"oil":[7500,6],"oilSevere":[5000,6],"plug":[105000,84],"brakeFluid":[30000,24],"rotate":[7500,6]},
        {"oil":[7500,12],"plug":[105000,168],"air":[30000,48],"brakeFluid":[15000,24],"cabin":[7500,12],"cool":[105000,84,75000,60]},
        {"oil":[7500,6],"oilSevere":[3750,3],"plug":[105000,84],"air":[30000,24]},
        {"oil":[7500,6],"oilSevere":[3750,3],"air":[30000,24],"rotate":[7500,0],"cool":[60000,48,30000,24]},
        {"oil":[10000,12],"plug":[105000,126],"brakeFluid":[20000,24],"rotate":[10000,12],"cool":[105000,84,75000,60]},
        {"oil":[7500,6],"oilSevere":[3750,3],"plug":[105000,84],"cool":[60000,48,30000,24]},
        {"oil":[7500,6],"oilSevere":[3750,3],"plug":[105000,84],"air":[30000,24],"rotate":[7500,0],"cool":[60000,48,30000,24]},
        {"oil":[5000,6]},
        {"oil":[5000,6],"air":[30000,36],"brakeFluid":[20000,24],"cabin":[15000,18],"rotate":[5000,0]},
        {"oil":[5000,6],"plug":[105000,0],"brakeFluid":[20000,24],"rotate":[5000,0],"cool":[105000,84,75000,60]},
        {"oil":[5000,6],"plug":[105000,0],"brakeFluid":[20000,24],"cabin":[15000,18],"cool":[105000,84,75000,60]},
        {"oil":[7500,6],"oilSevere":[5000,6],"plug":[105000,84],"brakeFluid":[30000,24]},
        {"oil":[7500,6],"oilSevere":[5000,6]},
        {"oil":[7500,6],"oilSevere":[5000,6],"plug":[105000,84],"air":[30000,24],"brakeFluid":[30000,24],"cool":[105000,84,75000,60]},
        {"oil":[7500,6],"oilSevere":[5000,6],"plug":[105000,84],"brakeFluid":[30000,24],"cabin":[15000,12],"rotate":[7500,6],"cool":[105000,84,75000,60]},
        {"oil":[7500,6],"oilSevere":[3750,3],"plug":[105000,84],"air":[30000,24],"cool":[60000,48,30000,24]},
        {"oil":[7500,6],"oilSevere":[3750,3],"plug":[105000,84]},
        {"oil":[7500,6],"oilSevere":[3750,3],"air":[30000,24],"cool":[60000,48,30000,24]},
        {"oil":[7500,6],"oilSevere":[3750,3],"plug":[105000,84],"rotate":[7500,0],"cool":[60000,48,30000,24]},
        {"oil":[7500,6],"oilSevere":[5000,6],"plug":[105000,84],"brakeFluid":[30000,24],"rotate":[7500,6],"cool":[105000,84,75000,60]},
        {"oil":[10000,12],"plug":[60000,72],"air":[30000,36],"brakeFluid":[20000,24],"cabin":[10000,12],"cool":[105000,84,75000,60]},
        {"oil":[7500,6],"oilSevere":[5000,6],"plug":[105000,84],"air":[30000,24],"cabin":[15000,12],"cool":[105000,84,75000,60]},
        {"oil":[7500,6],"oilSevere":[5000,6],"brakeFluid":[30000,24]},
        {"oil":[5000,6],"air":[30000,36],"brakeFluid":[20000,24],"cabin":[15000,18],"rotate":[5000,0],"cool":[105000,84,75000,60]},
        {"oil":[5000,6],"air":[30000,36]},
        {"oil":[10000,12],"plug":[105000,126],"air":[30000,36],"brakeFluid":[20000,24],"cabin":[15000,18],"rotate":[10000,12],"cool":[105000,84,75000,60]},
        {"oil":[5000,6],"plug":[105000,0],"cabin":[15000,18],"rotate":[5000,0],"cool":[105000,84,75000,60]},
        {"oil":[7500,6],"oilSevere":[5000,6],"plug":[105000,0],"air":[30000,24],"brakeFluid":[30000,24],"cabin":[15000,12],"rotate":[7500,0],"cool":[105000,84,75000,60]},
        {"oil":[7500,12],"plug":[105000,168],"air":[30000,48],"brakeFluid":[15000,24],"cabin":[11250,18],"rotate":[7500,12],"cool":[105000,84,75000,60]},
        {"oil":[5000,6],"plug":[105000,0],"brakeFluid":[20000,24],"cabin":[15000,18],"rotate":[5000,0],"cool":[105000,84,75000,60]},
        {"oil":[10000,12],"plug":[45000,48],"brakeFluid":[20000,24],"rotate":[5000,6]},
        {"oil":[5000,6],"plug":[105000,126],"brakeFluid":[20000,24],"cool":[105000,84,75000,60]},
        {"oil":[7500,6],"oilSevere":[3750,3],"plug":[105000,84],"cabin":[15000,12]},
        {"oil":[7500,6],"oilSevere":[3750,3],"rotate":[7500,0]},
        {"oil":[7500,6],"oilSevere":[3750,3],"plug":[105000,84],"air":[30000,24],"cabin":[15000,12],"rotate":[7500,0]},
        {"oil":[7500,6],"oilSevere":[3750,3],"plug":[105000,84],"cabin":[15000,12],"rotate":[7500,0],"cool":[60000,48,30000,24]},
        {"oil":[7500,6],"oilSevere":[3750,3],"air":[30000,24],"cabin":[15000,12],"rotate":[7500,0]},
        {"oil":[7500,6],"oilSevere":[3750,3],"air":[30000,24],"rotate":[7500,0]},
        {"oil":[12000,6],"oilSevere":[6000,3]},
        {"oil":[8000,6],"plug":[168000,0],"cool":[168000,84,120000,60]},
        {"oil":[12000,6],"oilSevere":[6000,3],"plug":[168000,84],"cool":[96000,48,48000,24]},
        {"oil":[8000,6],"plug":[168000,126],"brakeFluid":[32000,24],"cabin":[24000,18],"cool":[168000,84,120000,60]},
        {"oil":[12000,6],"oilSevere":[6000,3],"plug":[168000,84]},
        {"oil":[12000,12],"plug":[96000,96],"air":[48000,48],"brakeFluid":[24000,24],"cool":[168000,84,120000,60]},
        {"oil":[12000,6],"oilSevere":[6000,3],"cool":[96000,48,48000,24]},
        {"oil":[12000,6],"oilSevere":[6000,3],"plug":[168000,84],"air":[48000,24],"rotate":[12000,0],"cool":[96000,48,48000,24]},
        {"oil":[8000,6],"plug":[168000,126],"air":[48000,36],"brakeFluid":[32000,24],"cabin":[24000,18],"rotate":[8000,0],"cool":[168000,84,120000,60]},
        {"oil":[12000,6],"oilSevere":[6000,3],"air":[48000,24],"brakeFluid":[48000,24],"cool":[168000,84,120000,60]},
        {"oil":[12000,6],"oilSevere":[6000,3],"plug":[168000,84],"air":[48000,24],"cabin":[24000,12],"rotate":[12000,0],"cool":[96000,48,48000,24]},
        {"oil":[12000,6],"oilSevere":[6000,3],"plug":[168000,84],"air":[48000,24],"brakeFluid":[48000,24],"cabin":[24000,12],"rotate":[12000,0],"cool":[168000,84,120000,60]},
        {"oil":[8000,6]},
        {"oil":[8000,6],"plug":[168000,0],"air":[48000,36],"brakeFluid":[32000,24],"rotate":[8000,0],"cool":[168000,84,120000,60]},
        {"oil":[12000,6],"oilSevere":[8000,6],"air":[48000,24],"brakeFluid":[48000,24]},
        {"oil":[12000,6],"oilSevere":[8000,6],"air":[48000,24]},
        {"oil":[16000,12],"plug":[168000,126],"brakeFluid":[32000,24],"cabin":[24000,18],"rotate":[16000,12],"cool":[168000,84,120000,60]},
        {"oil":[8000,6],"plug":[168000,126],"air":[48000,36],"brakeFluid":[32000,24],"rotate":[8000,0],"cool":[168000,84,120000,60]},
        {"oil":[8000,6],"air":[48000,36],"brakeFluid":[32000,24],"cabin":[24000,18],"rotate":[8000,0]},
        {"oil":[8000,6],"air":[48000,36],"cabin":[24000,18]},
        {"oil":[8000,6],"plug":[168000,0],"air":[48000,36],"brakeFluid":[32000,24],"cabin":[24000,18],"rotate":[8000,0],"cool":[168000,84,120000,60]},
        {"oil":[12000,6],"oilSevere":[8000,6],"air":[48000,24],"rotate":[12000,6],"cool":[168000,84,120000,60]},
        {"oil":[12000,6],"oilSevere":[8000,6],"plug":[168000,84],"air":[48000,24],"brakeFluid":[48000,24],"cabin":[24000,12],"rotate":[12000,6],"cool":[168000,84,120000,60]},
        {"oil":[16000,12],"plug":[168000,126],"air":[48000,36],"brakeFluid":[32000,24],"cabin":[24000,18],"rotate":[16000,12],"cool":[168000,84,120000,60]},
        {"oil":[8000,6],"air":[48000,36],"cabin":[24000,18],"rotate":[8000,0],"cool":[168000,84,120000,60]},
        {"oil":[8000,6],"plug":[168000,0],"brakeFluid":[32000,24],"rotate":[8000,0],"cool":[168000,84,120000,60]},
        {"oil":[12000,6],"oilSevere":[6000,3],"plug":[168000,84],"air":[48000,24],"brakeFluid":[48000,24],"rotate":[12000,0],"cool":[168000,84,120000,60]},
        {"oil":[16000,12],"plug":[168000,126],"brakeFluid":[32000,24],"cool":[168000,84,120000,60]},
        {"oil":[12000,12],"plug":[168000,0],"cabin":[18000,18]},
        {"oil":[12000,12],"plug":[168000,168],"air":[48000,48],"cool":[168000,84,120000,60]},
        {"oil":[12000,12],"cool":[168000,84,120000,60]},
        {"oil":[12000,6],"oilSevere":[6000,3],"plug":[168000,84],"brakeFluid":[48000,24],"cool":[168000,84,120000,60]},
        {"oil":[8000,6],"air":[48000,36],"brakeFluid":[32000,24],"rotate":[8000,0],"cool":[168000,84,120000,60]},
        {"oil":[12000,6],"oilSevere":[6000,3],"cool":[168000,84,120000,60]},
        {"oil":[12000,6],"oilSevere":[8000,6],"air":[48000,24],"cool":[168000,84,120000,60]},
        {"oil":[12000,6],"oilSevere":[6000,3],"plug":[168000,84],"air":[48000,24],"brakeFluid":[48000,24],"cool":[168000,84,120000,60]},
        {"oil":[12000,6],"oilSevere":[6000,3],"plug":[168000,84],"air":[48000,24]},
        {"oil":[8000,6],"plug":[168000,126],"brakeFluid":[32000,24]},
        {"oil":[12000,6],"oilSevere":[6000,3],"plug":[168000,84],"rotate":[12000,0]},
        {"oil":[12000,6],"oilSevere":[6000,3],"plug":[168000,84],"air":[48000,24],"cool":[96000,48,48000,24]},
        {"oil":[8000,6],"plug":[168000,0],"air":[48000,36],"brakeFluid":[32000,24],"cabin":[24000,18],"cool":[168000,84,120000,60]},
        {"oil":[12000,12],"plug":[168000,168],"air":[48000,48],"brakeFluid":[24000,24],"cabin":[12000,12],"cool":[168000,84,120000,60]},
        {"oil":[8000,6],"plug":[168000,0],"brakeFluid":[32000,24],"cabin":[24000,18]},
        {"oil":[12000,6],"oilSevere":[8000,6],"plug":[168000,84],"air":[48000,24],"cabin":[24000,12],"rotate":[12000,6],"cool":[168000,84,120000,60]},
        {"oil":[12000,6],"oilSevere":[6000,3],"air":[48000,24]},
        {"oil":[16000,12],"air":[48000,36],"brakeFluid":[32000,24],"cabin":[24000,18],"rotate":[8000,6],"cool":[168000,84,120000,60]},
        {"oil":[16000,12],"plug":[96000,72],"air":[48000,36],"brakeFluid":[32000,24],"cabin":[16000,12],"cool":[168000,84,120000,60]},
        {"oil":[12000,6],"oilSevere":[6000,3],"plug":[168000,84],"air":[48000,24],"brakeFluid":[48000,24]},
        {"oil":[12000,6],"oilSevere":[6000,3],"plug":[168000,84],"cool":[168000,84,120000,60]},
        {"oil":[8000,6],"cool":[168000,84,120000,60]},
        {"oil":[8000,6],"plug":[168000,126],"brakeFluid":[32000,24],"cabin":[24000,18]},
        {"oil":[12000,12],"plug":[168000,168],"air":[48000,48],"brakeFluid":[24000,24],"cabin":[18000,18],"rotate":[12000,12],"cool":[168000,84,120000,60]},
        {"oil":[12000,6],"oilSevere":[8000,6]},
        {"oil":[8000,6],"brakeFluid":[32000,24]},
        {"oil":[12000,12],"air":[48000,48],"brakeFluid":[24000,24],"cool":[168000,84,120000,60]},
        {"oil":[12000,12],"brakeFluid":[24000,24]},
        {"oil":[12000,6],"oilSevere":[6000,3],"brakeFluid":[48000,24],"cabin":[24000,12],"cool":[168000,84,120000,60]},
        {"oil":[16000,12],"brakeFluid":[32000,24],"cool":[168000,84,120000,60]},
        {"oil":[16000,12]},
        {"oil":[8000,6],"plug":[168000,0]}];
      const [h,t,i,severe,months]=entry;
      const spec=profiles[i];
      const base=hosts[h]+"/maintenance-schedules/"+y+"/"+slug+"/components/";
      const url=base+(Object.keys(spec).some(id=>!id.startsWith("oil"))?"":"engine-oil-and-filter/")+tails[t];
      if(kind==="Diesel"||/DIESEL/i.test(s+" "+engine)){
        if(slug==="titan-xd"&&parseFloat(engine)===5&&(us&&[2017,2018,2019].includes(y)||ca&&[2016,2017].includes(y)))
          return found({oil:[us?10000:16000,12],oilSevere:[us?5000:8000,0]},base+"engine-oil-and-filter/"+tails[t],"specific","5.0 L turbo diesel. Check the severe service conditions and follow any earlier oil reminder.|5.0 公升渦輪增壓柴油引擎。請核對嚴苛行車條件，並按較早出現的換油提示保養。|5.0 升涡轮增压柴油发动机。请核对严苛工况，并按较早出现的换油提示保养。|5.0L 터보 디젤 엔진 기준입니다. 가혹 운행 조건을 확인하고 오일 교환 알림이 먼저 표시되면 그에 따르세요.");
      }else if(slug!=="titan-xd"||parseFloat(engine)===5.6){
        const note=["Check the manufacturer’s chart for severe driving and follow any earlier service reminders.","請查閱原廠的嚴苛行車保養表，並按較早出現的保養提示安排服務。","请查阅原厂的严苛工况保养表，并按较早出现的保养提示安排服务。","제조사의 가혹 운행 정비표를 확인하세요. 정비 알림이 먼저 뜨면 그에 따르세요."];
        if(y<=2014&&/^(TITAN|ARMADA)$/.test(family)){
          note[0]+=" These figures apply to gasoline models. Flex-fuel models have a separate schedule.";
          note[1]+=" 此表適用於汽油車。彈性燃料車另有保養表。";
          note[2]+=" 此表适用于汽油车。灵活燃料车另有保养表。";
          note[3]+=" 이 기준은 가솔린 모델에 적용됩니다. 혼합 연료 차량에는 별도 정비표가 있습니다.";
        }
        if(severe){
          const dist=severe.toLocaleString("en-US")+(us?" mi":" km");
          note[0]+=" Under severe conditions, change brake fluid every "+dist+" or "+months+" months, whichever comes first.";
          note[1]+=" 嚴苛行車時，每 "+dist+" 或 "+months+" 個月更換煞車油，以較早者為準。";
          note[2]+=" 严苛工况下，每 "+dist+" 或 "+months+" 个月更换制动液，以先到者为准。";
          note[3]+=" 가혹 운행 시에는 "+dist+" 또는 "+months+"개월 중 먼저 도래하는 시점마다 브레이크액을 교환하세요.";
        }
        return found(spec,url,"specific",note.join("|"));
      }
    }
  }
  // These North American factory manuals identify vehicles for Canada
  // separately in the model tables and share the service chapter.
  if(ca&&b==="Mitsubishi"&&!kind){
   const galant=(y===2007||y===2009)&&/^GALANT(?: #)?$/.test(s)&&/^(2\.4|3\.8) L/.test(engine);
   const lancer=y===2008&&s==="LANCER"&&/^2\.0 L/.test(engine)&&/^(AV|M5)$/.test(r.gear);
   if(galant||lancer){
    const book=lancer?"https://www.scribd.com/document/947269752/archivetempManual-Mitsubishi-Lancer-08-10-Vol-1":
     y===2007?"https://jdmfsm.info/Auto/Japan/Mitsubishi/Galant/Manuals/2007%20Galant%20Workshop/Workshop%20manual/CPSE07E1CD/GR00000200-00.pdf#page=47":
     "https://mmc-manuals.ru/manuals/galant/maintenance/Galant_2009_MMNA_Service_Manual_BRM/GR00005900-00.pdf#page=47";
    const spec={oil:[12000,6],oilSevere:[6000,3],rotate:[12000,0],brakes:[24000,12],brakeLines:[24000,12],boots:[24000,12],
     air:[48000,24],steering:[48000,24],suspension:[48000,24],beltCheck:[48000,24],fuelLines:[48000,24],exhaust:[48000,24],
     cooling:[48000,24],plug:[168000,84]};
    if(galant)Object.assign(spec,{cool:[96000,48,48000,24],timingBelt:[168000,0]});
    if(lancer&&r.gear==="M5")spec.mtCheck=[48000,24];
    return found(spec,book,"specific",
     "North American factory service manual, section 00. The plug interval is for iridium plugs. Under severe use, inspect the disc brakes every 12,000 km or six months. Check the severe table for transmission and other changes.|北美原廠維修手冊第 00 節。火嘴週期適用於銥金火嘴。嚴苛行駛時，每 12,000 公里或六個月檢查碟式煞車。變速箱及其他項目請參閱嚴苛保養表。|北美原厂维修手册第 00 节。火花塞周期适用于铱金火花塞。严苛行驶时，每 12,000 公里或六个月检查盘式制动器。变速箱及其他项目请参阅严苛保养表。|북미 공장 정비 매뉴얼 00장 기준입니다. 점화 플러그 주기는 이리듐 플러그에 적용됩니다. 가혹 조건에서는 12,000km 또는 6개월마다 디스크 브레이크를 점검하세요. 변속기 등 다른 항목은 가혹 조건 정비표를 확인하세요.");
   }
  }
  if(us&&b==="Isuzu"&&y===2008&&!kind&&s==="ASCENDER 5-PASSENGER 4WD"&&parseFloat(engine)===4.2){
   const book="https://gm.saturn.team/Isuzu/Ascender___4WD/2008/88/";
   return found({oilLimit:[0,12],fuelLines:[25000,0],exhaust:[25000,0],air:[50000,0],at:[100000,0,0,0],plug:[100000,0,0,0],
    cool:[150000,60],beltCheck:[150000,0,0,0]},book+"14/6759/74155","monitor",
    "Service within 600 miles of the oil alert and at least annually. Rotate tires and check brakes, tire pressure, coolant and washer fluid at both services I and II. Do the mileage items at the first service after each mark. Severe use shortens transmission service to 50,000 miles. Automatic transfer case fluid is also due every 50,000 miles if fitted.|換油提示後 600 英里內保養，每年至少一次。I 及 II 級均包括輪胎換位和檢查煞車、胎壓、冷卻液及洗窗液。里程項目在達標後首次保養時進行。嚴苛行駛時每 50,000 英里保養變速箱。如有自動分動箱，也每 50,000 英里換油。|换油提示后 600 英里内保养，每年至少一次。I 及 II 级均包括轮胎换位和检查制动器、胎压、冷却液及玻璃水。里程项目在达标后首次保养时进行。严苛行驶时每 50,000 英里保养变速箱。如有自动分动箱，也每 50,000 英里换油。|오일 경고 후 600마일 이내에, 최소 연 1회 정비하세요. I과 II 정비 모두 타이어 위치 교환, 브레이크, 공기압, 냉각수 및 워셔액 점검을 포함합니다. 거리별 작업은 기준을 지난 첫 정비 때 시행하세요. 가혹 조건에서는 50,000마일마다 변속기를 정비하세요. 자동 트랜스퍼 케이스 장착 시 오일 교환도 50,000마일마다 하세요.",
    {sources:[book+"14/6759/74155",book+"24/6743/122187"]});
  }
  // Mitsubishi booklet editions. Turbo and non-turbo vehicles use separate schedules.
  if(b==="Mitsubishi"&&(ca||us)){
    if(ca&&y===2025&&(!kind&&/^(RVR|ECLIPSE CROSS)\b/.test(s)||kind==="PHEV"&&/^OUTLANDER\b/.test(s)))
      return general({oil:[8000,5],rotate:[8000,5],cabinCheck:[8000,5],brakes:[24000,15],suspension:[24000,15],
       airCheck:[24000,15],atCheck:[48000,30],brakeLines:[48000,30],boots:[48000,30],tires:[0,1],washer:[0,1],lights:[0,1]},
       "https://www.mitsubishi-motors.ca/en/milife/maintaining-your-mitsubishi--understanding-what-is-needed--when","Mitsubishi Canada’s general maintenance guidance. Check your vehicle’s service booklet for the exact engine and driving conditions.|這是三菱加拿大的一般保養建議。請按引擎和行車情況核對隨車保養手冊。|这是三菱加拿大的一般保养建议。请按发动机和驾驶情况核对随车保养手册。|미쓰비시 캐나다의 일반 정비 안내입니다. 엔진 사양과 운행 조건에 맞는 기준은 차량 정비 수첩에서 확인하세요.");
    if(us&&y===2012&&kind==="BEV"&&/^I[- ]?MIEV\b/.test(s))
      return found({brakeFluid:[45000,36],coolEV:[0,240]},"https://www.mitsubishicars.com/content/dam/mitsubishi-motors-us/images/siteimages/pdf/what-drives-us/warranty/2012-Mitsubishi-Warranty-iMiEV%20.pdf","specific","The 240-month coolant interval covers the electric motor and heater circuits.|240 個月的冷卻液更換週期適用於電動馬達和暖氣系統。|240 个月的冷却液更换周期适用于驱动电机和暖风系统。|240개월 냉각수 교환 주기는 전기 모터와 히터의 냉각 회로에 적용됩니다.");
    if(us&&y===2023&&!kind&&/^OUTLANDER\b/.test(s)&&!/PHEV|PLUG.IN|SPORT/.test(s))
      return found({oil:[10000,12],rotate:[7500,0],cool:[105000,84,75000,60],plug:[105000,0],beltCheck:[40000,48,10000,12],brakes:[10000,12],brakeLines:[10000,12],boots:[10000,12],kit:[0,12]},"https://www.mitsubishicars.com/content/dam/mitsubishi-motors-us/images/siteimages/pdf/what-drives-us/warranty/2023%20Outlander.pdf#page=47","specific","After an oil change reminder, arrange service within two weeks or 500 miles, whichever comes first. Check the severe schedule for towing or dusty roads.|收到換油提示後，請在兩星期或 500 英里內保養，以較早者為準。拖車或經常行駛於多塵路面，請參閱嚴苛行車保養表。|收到换油提醒后，请在两周或 500 英里内保养，以先到者为准。牵引拖车或经常行驶在多尘路面，请参阅严苛工况保养表。|오일 교환 알림이 표시되면 2주 이내 또는 추가 주행 500마일 이내 중 먼저 도달하는 시점까지 정비받으세요. 견인하거나 먼지가 많은 도로를 주행한다면 가혹 조건 정비표를 확인하세요.");
    if(us&&y>=2012&&y<=2014&&!kind&&!/PHEV|PLUG.IN/i.test(s+" "+engine)){
      const turbo=/EVOLUTION|RALLIART|TURBO/i.test(s+" "+engine);
      if(turbo&&/^LANCER\b/.test(s)&&(y===2012||y===2014))
        return found({oilLimit:[3000,6],oilFilter:[9000,18],rotate:[6000,12],air:[15000,30],plug:[60000,120]},y===2012?"https://www.mitsubishicars.com/content/dam/mitsubishi-motors-us/images/siteimages/pdf/what-drives-us/warranty/2012-Mitsubishi-Warranty-Turbos%20.pdf":"https://www.mitsubishicars.com/content/dam/mitsubishi-motors-us/images/siteimages/pdf/what-drives-us/warranty/2014MY_MMC_Turbo_Models_Warranty_Booklet_Complete.pdf","specific","For severe driving, change engine oil every 3,000 miles or 3 months, whichever comes first. See the severe schedule for earlier filter changes and tire rotations.|嚴苛行車時，每 3,000 英里或 3 個月更換偈油，以較早者為準。請參閱嚴苛行車保養表，提早更換濾芯及調換輪胎位置。|严苛工况下，每 3,000 英里或 3 个月更换机油，以先到者为准。请参阅严苛工况保养表，提前更换滤芯和进行轮胎换位。|가혹 운행 시에는 3,000마일 또는 3개월 중 먼저 도달하는 시점마다 엔진 오일을 교환하세요. 필터 교환과 타이어 위치 교환 시기가 앞당겨지는지 가혹 조건 정비표에서 확인하세요.");
      if(!turbo&&(/^(LANCER|OUTLANDER)\b/.test(s)||y===2012&&/^(ECLIPSE|GALANT)\b/.test(s)||y===2014&&/^MIRAGE\b/.test(s)&&!/G4/.test(s))){
        const book={"2012":"https://www.mitsubishicars.com/content/dam/mitsubishi-motors-us/images/siteimages/pdf/what-drives-us/warranty/2012-Mitsubishi-Warranty-Non-Turbos%20.pdf","2013":"https://www.mitsubishicars.com/content/dam/mitsubishi-motors-us/images/siteimages/pdf/what-drives-us/warranty/2013-Mitsubishi-Warranty-Non-turbo.pdf","2014":"https://www.mitsubishicars.com/content/dam/mitsubishi-motors-us/images/siteimages/pdf/what-drives-us/warranty/2014_pass_car_and_suv_booklet_complete.pdf"}[y];
        const data={oil:[7500,6],oilSevere:[3750,3],air:[30000,24],beltCheck:[30000,24],plug:[105000,84]};
        if(!/^LANCER\b/.test(s))data.rotate=[7500,0];
        if(y===2014){
          data.cool=[120000,96,90000,72];
          if(/^(OUTLANDER|MIRAGE)\b/.test(s)&&!/SPORT/.test(s))data.brakeFluid=[45000,36];
        }
        return found(data,book,"specific","The plug interval applies to iridium plugs. Check the booklet for severe conditions and the tire rotation schedule for your wheel size.|火咀週期適用於銥合金火咀。請參閱手冊，核對嚴苛行車的保養要求及相應輪圈尺寸的輪胎換位週期。|火花塞周期适用于铱金火花塞。请参阅手册，核对严苛工况的保养要求和相应轮毂尺寸的轮胎换位周期。|표시된 교환 주기는 이리듐 점화 플러그에 적용됩니다. 정비 수첩에서 가혹 운행 조건과 휠 크기별 타이어 위치 교환 주기를 확인하세요.");
      }
    }
  }


  // Early North American service tables and US Maintenance Minder editions.
  if((us||ca)&&(b==="Honda"||b==="Acura")&&y>=2005&&y<=2017&&(!kind||kind==="HEV"||kind==="CNG")){
   const base=(b==="Honda"?/^(?:ACCORD )?(CROSSTOUR)\b|^(CIVIC|ACCORD|CR-V|FIT|PILOT|ODYSSEY|CR-Z)\b/:/^(MDX|RDX|TSX|TL|ZDX)\b/).exec(s);
   const family=base&&(base[1]||base[2]);
   const type=family==="CIVIC"||family==="ACCORD";
   const cng=/\b(GX|CNG)\b|NATURAL GAS/i.test(s+" "+engine+" "+kind);
   const hybrid=kind==="HEV"||/\bHYBRID\b/.test(s);
   const coupe=/COUPE|2[ -]?D/.test(s);
   if(family&&!/HATCH|5[ -]?D|TYPE[ -]?R\b|PLUG[ -]?IN/.test(s)&&(!cng||family==="CIVIC")&&(!hybrid||type||family==="CR-Z")&&(!coupe||!type||!hybrid&&!cng)){
    const name=family+(type?(cng?" CNG":hybrid?" HEV":coupe?" COUPE":""):"");
    const root="https://techinfo.honda.com/rjanisis/pubs/";
    if(y===2005){
     if(us&&name==="CIVIC CNG"&&parseFloat(engine)===1.7){
      const ref=root+"OM/AH/ANF0505OM/enu/CV0505OM.pdf#page=23";
      // The CNG tank's production date can differ from the car's first-on-road date.
      return found({oilLimit:[10000,12],oilFilter:[20000,12],rotate:[10000,0],tires:[0,1],air:[30000,0],cabin:[30000,24],
       brakeFluid:[0,36],brakes:[20000,12],parking:[20000,12],brakeLines:[20000,12],boots:[20000,12],steering:[20000,12],
       suspension:[20000,12],fuelLines:[20000,12],exhaust:[20000,12],beltCheck:[30000,24],plug:[110000,0],
       timingBelt:[110000,84],at:[60000,36,40000,24],cool:[120000,120,60000,60]},ref,"specific",
       "Civic GX, normal use. Inspect the gas tank every 36,000 miles or 3 years and replace it at 15 years, measured from tank manufacture. Check the two fuel filter schedules on page 22. Severe use shortens oil changes to 5,000 miles or 6 months and filter changes to 10,000 miles or 1 year.|Civic GX 一般用車。由氣瓶製造日起，每 36,000 英里或 3 年檢查，滿 15 年更換。兩個燃料濾芯的保養週期請看第 22 頁。嚴苛用車每 5,000 英里或 6 個月換機油，每 10,000 英里或 1 年換機油濾芯。|Civic GX 常规用车。自气瓶制造日起，每 36,000 英里或 3 年检查，满 15 年更换。两个燃料滤芯的保养周期请看第 22 页。严苛用车每 5,000 英里或 6 个月换机油，每 10,000 英里或 1 年换机油滤芯。|Civic GX 일반 운행 기준입니다. 가스 탱크는 제조일부터 36,000마일 또는 3년마다 점검하고 15년이 되면 교환하세요. 연료 필터 두 종류의 주기는 22쪽을 확인하세요. 가혹 운행 시 엔진 오일은 5,000마일 또는 6개월마다, 오일 필터는 10,000마일 또는 1년마다 교환하세요.");
     }
     const path={CIVIC:"OM/AH/ACV0505OM/enu/CV0505OM.PDF#page=150",TSX:"om/ah/bts0505om/enu/ts0505om.pdf#page=194",PILOT:"OM/AH/A9V0505OM/enu/KV0505OM.pdf#page=194","ACCORD HEV":"OM/AH/ADR0505OM/enu/DR0505OM.pdf#page=195"}[name];
     if(path){
      const four=name==="CIVIC"||name==="TSX";
      const spec={oilLimit:four?(ca?[8000,6]:[10000,12]):(ca?[6000,6]:[7500,12]),rotate:[four?(ca?16000:10000):(ca?12000:7500),0],brakeFluid:[0,36],cool:ca?[192000,120,96000,60]:[120000,120,60000,60]};
      if(four){
       Object.assign(spec,{oilFilter:[ca?16000:20000,12],plug:[ca?176000:110000,0],air:[ca?48000:30000,0],cabin:[ca?48000:30000,24],beltCheck:[ca?48000:30000,24]});
       if(/^(M\d|Manual)/i.test(r.gear))spec.mt=ca?[96000,36]:[120000,72];
       if(/^(A\d|Auto)/i.test(r.gear)&&!/CVT/i.test(r.gear))spec.at=ca?[96000,36,48000,24]:[120000,72,90000,60];
       if(name==="CIVIC")spec.timingBelt=[ca?176000:110000,84];
      }else if(name==="ACCORD HEV"){
       spec.timingBelt=[ca?168000:105000,84];
       spec.oilFilter=ca?[6000,6]:[15000,12];
       spec.cabin=[ca?48000:30000,24];
       spec.beltCheck=[ca?48000:30000,24];
      }
      const advice=ca?"The manual directs Canadian owners to the severe schedule. Check the special instructions for dusty roads, extreme temperatures and towing.|手冊指示加拿大車主按嚴苛環境保養。經常行駛塵土路面、氣溫極端或拖車時，請參閱特別指示。|手册要求加拿大车主按严苛工况保养。经常行驶在多尘路面、气温极端或拖车时，请参阅特别说明。|사용 설명서는 캐나다 차량에 가혹 조건 정비표를 적용하도록 안내합니다. 먼지가 많은 도로, 극한 기온 및 견인에 관한 특별 지침을 확인하세요.":
       four?"Normal driving. For mainly severe use, change oil every 5,000 miles or 6 months and the oil filter every 10,000 miles or 12 months. Check the severe table for other earlier work.|這是一般行駛週期。主要在嚴苛環境行駛，每 5,000 英里或 6 個月換機油，每 10,000 英里或 12 個月換機油濾芯。其他提早保養項目請查閱手冊。|这是常规驾驶周期。主要在严苛工况行驶时，每 5,000 英里或 6 个月换机油，每 10,000 英里或 12 个月换机油滤芯。其他提前保养项目请查阅手册。|일반 운행 기준입니다. 주로 가혹 조건에서 운행한다면 엔진 오일은 5,000마일 또는 6개월마다, 오일 필터는 10,000마일 또는 12개월마다 교환하세요. 주기가 더 짧아지는 다른 항목은 가혹 조건 정비표에서 확인하세요.":
       "Normal driving. For mainly severe use, change oil and filter every 3,750 miles or 6 months. Check the severe table for other earlier work.|這是一般行駛週期。主要在嚴苛環境行駛，每 3,750 英里或 6 個月更換機油及濾芯。其他提早保養項目請查閱手冊。|这是常规驾驶周期。主要在严苛工况行驶时，每 3,750 英里或 6 个月更换机油及滤芯。其他提前保养项目请查阅手册。|일반 운행 기준입니다. 주로 가혹 조건에서 운행한다면 엔진 오일과 필터를 3,750마일 또는 6개월마다 교환하세요. 주기가 더 짧아지는 다른 항목은 가혹 조건 정비표에서 확인하세요.";
      return found(spec,root+path,"specific",advice);
     }
    }else if(us){
     const timed={
      "CIVIC CNG":{"2006":"OM/AH/ANF0606OM/enu/NV0606OM.pdf","2007":"om/CN0707/CN0707OM.pdf","2008":"OM/NF0808/NF0808OM.PDF","2009":"OM/NF0909/NF0909OM.pdf","2010":"OM/NF1010/NF1010OM.pdf","2011":"OM/NF1111/NF1111OM.PDF","2012":"OM/R51212/R51212OM.pdf","2013":"om/r51313/r51313.pdf","2014":"om/ah/ar51414om/enu/r51414om.pdf"},
      "CIVIC HEV":{"2006":"OM/AH/ANC0606OM/enu/NC0606OM.pdf","2009":"OM/NC0909/NC0909OM.pdf"},
      "CIVIC COUPE":{"2006":"OM/AH/ANA0606OM/enu/NA0606OM.pdf","2014":"OM/R0142D/R0142DOM.pdf"},
      "CIVIC":{"2008":"om/acv080/acv0808om.pdf","2010":"om/na1010/na1010om.pdf","2014":"OM/R0144D/R0144DOM.pdf"},
      "ACCORD HEV":{"2006":"OM/AH/ADR0606OM/enu/DR0606OM.pdf","2014":"OM/3W1414/3W1414OM.PDF"},
      "ACCORD":{"2006":"OM/AH/AAC0606OM/enu/AC0606OM.pdf","2008":"OM/A50808/A50808OM.pdf","2009":"OM/A50909/A50909OM.pdf","2014":"OM/2A14SE/2A14SEOM.pdf","2016":"OM/AH/AT2A1616OM/enu/AT2A1616OM.pdf","2017":"QS/AH/AT2A1717OG/enu/AT2A1717OG.PDF"},
      "CROSSTOUR":{"2010":"OM/AH/AP61010OM/enu/AP61010OM.pdf","2012":"OM/AH/AP61212OM/enu/AP61212OM.pdf"},
      "CR-V":{"2010":"OM/WA1010/WA1010OM.pdf"},
      "PILOT":{"2009":"OM/ZA0909/ZA0909OM.pdf","2010":"om/ASZA20/ASZA2010OM.pdf","2011":"om/ZA1111/ZA1111OM.pdf"},
      "ODYSSEY":{"2006":"om/HJ0606/HJ0606.pdf","2007":"om/HH0707/HH0707OM.pdf","2011":"OM/AH/AK81111OM/enu/K81111OM.pdf"},
      "FIT":{"2008":"OM/AAA080/AAA0808OM.pdf","2012":"OM/TK6121/TK61212OM.PDF","2013":"OM/K61313/K61313OM.pdf"},
      "MDX":{"2014":"OM/Z51414/Z51414OM.pdf"},
      "RDX":{"2009":"om/BTK090/BTK0909OM.pdf"},
      "TL":{"2007":"om/BEQ070/BEQ0707OM.pdf"},
      "ZDX":{"2011":"OM/ZN1111/ZN1111OM.pdf"}
     }[name]?.[y];
     if(timed)return found({oilLimit:[0,12],brakeFluid:[0,36]},root+timed,"monitor",minder,{code:"US"});
     // Dashboard confirmed, no fixed intervals inferred from a different manual.
     const display={
      "CIVIC COUPE":{"2008":"OM/VA0808/VA0808OM.pdf","2010":"OM/VA1010/VA1010OM.PDF","2012":"OM/VA1212/VA1212OM.PDF"},
      "CIVIC HEV":{"2010":"om/ASNC20/ASNC2010OM.pdf","2013":"OM/R21313/R21313OM.PDF"},
      "CIVIC":{"2012":"OM/R01212/R01212OM.pdf","2013":"om/r31313/r31313om.pdf"},
      "ACCORD COUPE":{"2006":"om/ah/aad0606om/enu/ad0606om.pdf","2008":"om/AAD080/AAD0808OM.pdf","2017":"OM/AH/AT3L1717OM/enu/AT3L1717OM.PDF"},
      "ACCORD":{"2010":"OM/A51010/A51010OM.pdf"},
      "CR-V":{"2007":"om/AWA070/AWA0707OM.pdf","2008":"OM/WA0808/WA0808OM.PDF","2011":"OM/WA1111/WA1111OM.PDF","2012":"OM/0A1212/0A1212OM.PDF","2013":"OM/0A1313/0A1313OM.PDF"},
      "PILOT":{"2006":"om/ah/a9v0606om/enu/9v0606om.pdf","2008":"om/ATW080/ATW0808OM.pdf","2012":"om/ZA1212/ZA1212OM.pdf","2013":"OM/ZA1313/ZA1313OM.PDF","2014":"om/za1414/za1414om.pdf"},
      "ODYSSEY":{"2009":"om/AHH090/AHH0909OM.pdf","2012":"OM/K81212/K81212OM.pdf","2013":"OM/K81313/K81313OM.pdf","2014":"OM/K81414/K81414OM.pdf"},
      "FIT":{"2009":"OM/K60909/K60909OM.pdf","2015":"OM/AH/A5A1515OM/enu/A5A1515OM.pdf"},
      "RDX":{"2008":"om/BTK080/BTK0808OM.pdf","2011":"OM/TK1111/TK1111OM.PDF","2012":"OM/TK1212/TK1212OM.PDF","2013":"om/X41313/X41313OM.pdf"},
      "CR-Z":{"2011":"OM/AH/AZT1111OM/enu/AZT1111OM.pdf","2012":"OM/ZT1212/ZT1212OM.pdf"},
      "CROSSTOUR":{"2013":"OM/P61313/P61313.pdf"}
     }[name]?.[y];
     if(display)return found({},root+display,"monitor","Look for Maintenance Minder in the instrument panel. Check the oil life and match the displayed service codes with the manual. Lane has verified the reminder system for this edition. Check calendar limits in the manual.|請在儀錶板查看保養提示和機油剩餘壽命，按手冊核對保養代碼。Lane 已核實這款車配備提示系統。請查閱手冊確認保養時限。|请在仪表盘查看保养提示和机油剩余寿命，按手册核对保养代码。Lane 已核实这款车配备提示系统。请查阅手册确认保养时限。|계기판에서 Maintenance Minder를 찾아 오일 잔여 수명을 확인하고 표시된 정비 코드를 사용 설명서와 대조하세요. 이 차량 사양에 해당 알림 시스템이 적용됨을 Lane에서 확인했습니다. 기간 기준은 사용 설명서를 참고하세요.");
    }
   }
  }
  // The 2026 Canadian booklet supersedes the A/B/C/D poster. Never apply
  // the poster to hybrids, EVs or the newer inspection-based fluid table.
  if(ca&&b==="Subaru"&&y>=2012&&y<2026){
   const xv=kind==="HEV"&&s==="XV CROSSTREK HYBRID AWD"&&(y===2014||y===2016);
   const named=!kind&&/^(FORESTER|IMPREZA|LEGACY|OUTBACK|TRIBECA|WRX)\b/.test(s);
   const printed=!kind&&y===2018&&/^(BRZ|CROSSTREK|FORESTER|IMPREZA|LEGACY|OUTBACK|WRX)\b/.test(s);
   const digital=xv||(!kind&&/^(ASCENT|BRZ|CROSSTREK|FORESTER|IMPREZA|LEGACY|OUTBACK|WRX)\b/.test(s)||y===2022&&kind==="PHEV"&&/^CROSSTREK\b/.test(s))&&[2022,2024,2025].includes(y);
   if(named||printed||digital){
    const poster="https://www.subaru.ca/content/7907/media/general/webimage/500k/2012_maintenanceposter_en.pdf";
    const book=digital?{
     2014:"subaru-crosstrek-manuals-2014-xv-crosstrek-hybrid-warranty-maintenance-book/0144789001389210518",
     2016:"subaru-crosstrek-manuals-2016-crosstrek-hybrid-warranty-maintenance-booklet/0427655001444139037",
     2022:"2022-warranty-maintenance-roadside-assistance/0711234001636407405",
     2024:"2024-warranty-maintenance-roadside-assistance/0552868001697835497",
     2025:"2025-subaru-warranty-maintenance-roadside-assistance/0870173001761231050"
    }[y]:null;
    const pages=book?Array.from({length:4},(_,i)=>"https://viewer.joomag.com/"+book+"/p"+((y===2025?26:25)+i)):null;
    const sources=pages||[printed?"https://www.subaru.ca/content/7907/Media/General/webimage/whybuy/Subaru_Warranty_Booklet_EN.pdf#page=24":poster];
    sources.push(guide);
    const spec={visit:[10000,6],oil:[10000,6],tires:[10000,6],lights:[10000,6],beltCheck:[10000,6],batteryCheck:[10000,6],
     boots:[10000,6],hinges:[10000,6],locks:[10000,6],steering:[10000,6],suspension:[10000,6],
     rotate:[20000,12],brakeService:[20000,12],cooling:[20000,12],airCheck:[20000,12],cabinCheck:[20000,12],
     brakeFluid:[60000,36],emissions:[60000,36],pcvCheck:[60000,36],plug:[100000,60]};
    const marks={};
    if(!digital&&!printed){
     // The last service C is at 220,000 km, not 240,000. No repeat
     // interval is printed for the first coolant change on this chart.
     for(const key of ["brakeFluid","emissions","pcvCheck"])marks[key]=[[60000,36],[120000,72],[180000,108],[220000,132]];
     spec.cool=[220000,132,0,0];
     if(/^M\d/i.test(r.gear))spec.mt=[100000,60];
     if(/^A\d/i.test(r.gear))spec.at=[100000,60];
     if(r.drive==="AWD")spec.rearDiff=[100000,60];
    }else{
     // The booklet identifies C and D once, then directs owners to the
     // maintenance guide. Do not extrapolate those milestones to later visits.
     if(/^M\d/i.test(r.gear))spec.mt=[100000,60];
     if(/^A/.test(r.gear))spec.at=[100000,60];
     if(r.drive==="AWD")spec.frontDiff=[100000,60];
     if(r.drive==="AWD"||s==="BRZ")spec.rearDiff=[100000,60];
     for(const key of ["brakeFluid","emissions","pcvCheck","plug","mt","at","frontDiff","rearDiff"])if(spec[key])marks[key]=[spec[key]];
     if(xv){
      delete spec.cooling;
      delete spec.airCheck;
      delete spec.cabinCheck;
     }
    }
    const advice="Subaru lists injector service at C and transmission and differential fluid changes at D. Replace air filters only as needed. Check your model’s guide for fluid exceptions, severe use and later visits.|Subaru 的 C 級保養包括噴油嘴保養，D 級包括更換變速箱油及差速器油。空氣濾芯按需要更換。油液例外、嚴苛用車及後續保養請核對車款手冊。|斯巴鲁的 C 级保养包括喷油嘴保养，D 级包括更换变速箱油及差速器油。空气滤芯按需更换。油液例外、严苛用车及后续保养请核对车型手册。|스바루 C 정비에는 인젝터 정비, D 정비에는 변속기 오일과 디퍼렌셜 오일 교환이 포함됩니다. 에어 필터는 필요할 때만 교환하세요. 오일 관련 예외, 가혹 운행과 이후 일정은 차량 정비 안내서를 확인하세요.";
    return found(spec,sources[0],digital||printed||y===2012?"specific":"brand",advice,{marks,sources});
   }
  }


  // North American Nissan owner manuals, chapter 9. A 5k, B 10k with reminder, C 7.5k (mi).
  // Flags for individual chart entries: b brake fluid, c coolant, f cabin filter, r rotation, s severe oil.
  if((ca||us)&&b==="Nissan"&&y>=2017&&y<=2024&&!/NISMO|TAXI|FLEX|E85|DIESEL/i.test(s+" "+engine)){
   const m=s.match(/^(370Z (?:COUPE|ROADSTER)|ROGUE SPORT|ROGUE HYBRID|ROGUE|VERSA NOTE|VERSA|FRONTIER|PATHFINDER|SENTRA|ALTIMA|QASHQAI|KICKS|MAXIMA|MURANO|ARMADA|LEAF)\b/)?.[1];
   const ok=m==="LEAF"?kind==="BEV":m==="ROGUE HYBRID"?kind==="HEV":!kind&&!/HYBRID|PHEV|PLUG.IN/.test(s);
   const rec=ok&&{"CA2018 SENTRA":["Abf","manuals-and-guides/sentra/2018/2018-Nissan-Sentra.pdf"],"CA2017 ROGUE":["Abf","manuals-and-guides/rogue/2017/2017-Nissan-Rogue.pdf"],"CA2020 ROGUE":["Ccfrbs","manuals-and-guides/rogue/2020/2020-Nissan-Rogue-en.pdf"],"CA2020 PATHFINDER":["Ccfrbs","manuals-and-guides/pathfinder/2020/2020-Nissan-Pathfinder-en.pdf"],"CA2020 MURANO":["Ccfrbs","manuals-and-guides/murano/2020/2020-Nissan-Murano-en.pdf"],"CA2019 MURANO":["Abfr","manuals-and-guides/murano/2019/2019-Nissan-Murano-en.pdf"],"CA2020 KICKS":["Ccfrbs","manuals-and-guides/kicks/2020/2020-Nissan-Kicks-en.pdf"],"CA2018 KICKS":["Abf","manuals-and-guides/kicks/2018/2018-Nissan-Kicks.pdf"],"CA2018 QASHQAI":["Abfr","manuals-and-guides/qashqai/2018/2018-Nissan-Qashqai.pdf"],"US2019 SENTRA":["Abfr","manuals-and-guides/sentra/2019/2019-Nissan-Sentra-owner-manual.pdf"],"US2019 ROGUE":["Abf","manuals-and-guides/rogue/2019/2019-nissan-rogue-owner-manual.pdf"],"US2020 ROGUE":["Cfrbs","manuals-and-guides/rogue/2020/2020-nissan-rogue-owner-manual.pdf"],"US2017 ROGUE":["Abfr","manuals-and-guides/rogue/2017/2017-Nissan-Rogue-owner-manual.pdf"],"US2018 ROGUE SPORT":["Abfr","manuals-and-guides/rogue_sport/2018/2018-Nissan-RogueSport-owner-manual.pdf"],"US2019 PATHFINDER":["Abfr","manuals-and-guides/pathfinder/2019/2019-nissan-pathfinder-owner-manual.pdf"],"US2017 PATHFINDER":["Abf","manuals-and-guides/pathfinder/2017/2017-Nissan-Pathfinder-owner-manual.pdf"],"US2018 PATHFINDER":["Abfr","manuals-and-guides/pathfinder/2018/2018-Nissan-Pathfinder-owner-manual.pdf"],"US2018 FRONTIER":["Abfr","manuals-and-guides/frontier/2018/2018-Nissan-Frontier-owner-manual.pdf"],"US2019 FRONTIER":["Abfr","Nissan_Commercial_Vehicles/ncv_owners/manuals-guides/pdfs/2019/2019-Frontier-owner-manual.pdf"],"US2017 FRONTIER":["Abfr","Nissan_Commercial_Vehicles/shopping-tools/warranty/pdfs/2017-Frontier-owner-manual.pdf"],"US2018 VERSA":["Ab","manuals-and-guides/versasedan/2018/2018-Nissan-VersaSedan-owner-manual.pdf"],"US2020 VERSA":["Ccfrbs","manuals-and-guides/versasedan/2020/2020-nissan-VersaSedan-owner-manual.pdf"],"US2019 VERSA":["Abr","manuals-and-guides/versasedan/2019/2019-Nissan-VersaSedan-owner-manual.pdf"],"US2019 VERSA NOTE":["Ab","manuals-and-guides/versanote/2019/2019-Nissan-VersaNote-owner-manual.pdf"],"US2019 MURANO":["Abfr","manuals-and-guides/murano/2019/2019-nissan-murano-owner-manual.pdf"],"US2017 MURANO":["Abf","manuals-and-guides/murano/2017/2017-Nissan-Murano-owner-manual.pdf"],"US2018 MAXIMA":["Abf","manuals-and-guides/maxima/2018/2018-Nissan-Maxima-owner-manual.pdf"],"US2020 MAXIMA":["Ccfrbs","manuals-and-guides/maxima/2020/2020-nissan-maxima-owner-manual.pdf"],"US2017 MAXIMA":["Abr","manuals-and-guides/maxima/2017/2017-Nissan-Maxima-owner-manual.pdf"],"US2019 MAXIMA":["Abfr","manuals-and-guides/maxima/2019/2019-nissan-maxima-owner-manual.pdf"],"US2018 ARMADA":["Abfr","manuals-and-guides/armada/2018/2018-Nissan-Armada-owner-manual.pdf"],"US2020 ARMADA":["Ccfrbs","manuals-and-guides/armada/2020/2020-Nissan-Armada-owner-manual.pdf"],"US2018 KICKS":["Abfr","manuals-and-guides/kicks/2018/2018-Nissan-Kicks-owner-manual.pdf"],"US2020 ROGUE SPORT":["Ccrbs","manuals-and-guides/rogue_sport/2020/2020-nissan-rogue-sport-owner-manual.pdf"],"US2018 370Z COUPE":["Abf","manuals-and-guides/zcoupe/2018/2018-Nissan-ZCoupe-owner-manual.pdf"],"US2017 370Z ROADSTER":["Abf","manuals-and-guides/zroadster/2017/2017-Nissan-ZRoadster-owner-manual.pdf"],"US2020 370Z COUPE":["Ccfbs","manuals-and-guides/zcoupe/2020/2020-nissan-z-coupe-owner-manual.pdf"],"CA2019 SENTRA":["Abf","manuals-and-guides/sentra/2019/2019-Nissan-Sentra-en.pdf"],"CA2018 ROGUE":["Abf","manuals-and-guides/rogue/2018/2018-Nissan-Rogue-en.pdf"],"CA2019 ROGUE":["Abf","manuals-and-guides/rogue/2019/2019-Nissan-Rogue-en.pdf"],"CA2019 KICKS":["Abfr","manuals-and-guides/kicks/2019/2019-Nissan-Kicks-en.pdf"],"US2018 SENTRA":["Abf","manuals-and-guides/sentra/2018/2018-Nissan-Sentra-owner-manual.pdf"],"US2017 SENTRA":["Abf","manuals-and-guides/sentra/2017/2017-Nissan-Sentra-owner-manual.pdf"],"US2018 ROGUE":["Abf","manuals-and-guides/rogue/2018/2018-Nissan-Rogue-owner-manual.pdf"],"US2019 ROGUE SPORT":["Abfr","manuals-and-guides/rogue_sport/2019/2019-Nissan-RogueSport-owner-manual.pdf"],"US2019 ROGUE HYBRID":["Abf","manuals-and-guides/rogue_hybrid/2019/2019-Nissan-RogueHybrid-owner-manual.pdf"],"US2017 VERSA":["Abfr","manuals-and-guides/versasedan/2017/2017-Nissan-VersaSedan-owner-manual.pdf"],"US2017 VERSA NOTE":["Abf","manuals-and-guides/versanote/2017/2017-Nissan-VersaNote-owner-manual.pdf"],"US2018 VERSA NOTE":["Ab","manuals-and-guides/versanote/2018/2018-Nissan-VersaNote-owner-manual.pdf"],"US2018 MURANO":["Abf","manuals-and-guides/murano/2018/2018-Nissan-Murano-owner-manual.pdf"],"US2019 ARMADA":["Abfr","manuals-and-guides/armada/2019/2019-nissan-armada-owner-manual.pdf"],"US2017 ARMADA":["Abfr","manuals-and-guides/armada/2017/2017-Nissan-Armada-owner-manual.pdf"],"US2017 ROGUE SPORT":["Abfr","manuals-and-guides/rogue_sport/2017/2017-Nissan-RogueSport-owner-manual.pdf"],"CA2021 SENTRA":["B","manuals-and-guides/sentra/2021/2021-nissan-Sentra-en.pdf"],"CA2022 PATHFINDER":["B","manuals-and-guides/pathfinder/2022/2022-Nissan-Pathfinder.pdf"],"CA2022 FRONTIER":["C","manuals-and-guides/frontier/2022/2022-Nissan-Frontier-en.pdf"],"CA2022 VERSA":["C","manuals-and-guides/versa/2022/2022-nissan-versa-en.pdf"],"CA2024 MURANO":["C","manuals-and-guides/murano/2024/2024-Nissan-Murano.pdf"],"CA2021 KICKS":["C","manuals-and-guides/kicks/2021/2021-nissan-Kicks-en.pdf"],"CA2022 KICKS":["C","manuals-and-guides/kicks/2022/2022-Nissan-Kicks-en.pdf"],"CA2021 QASHQAI":["C","manuals-and-guides/qashqai/2021/2021-nissan-Qashqai-en.pdf"],"US2021 LEAF":["EV","manuals-and-guides/leaf/2021/2021-nissan-leaf-owner-manual.pdf"],"CA2023 PATHFINDER":["B","manuals-and-guides/pathfinder/2023/2023-Nissan-Pathfinder-Owners%20Manual.pdf"],"CA2023 FRONTIER":["C","manuals-and-guides/frontier/2023/2023-Nissan-Frontier-en.pdf"],"CA2023 ALTIMA":["B","manuals-and-guides/altima/2023/2023-nissan-altima-en.pdf"]}[c+y+" "+m];
   if(rec&&(m!=="ALTIMA"||parseFloat(engine)===2.5)){
    const [p,path]=rec,dist=n=>ca?n*1.6:n;
    let q;
    if(p==="EV")q={rotate:[7500,6],cabin:[15000,12],brakeFluid:[30000,24]};
    else if(p[0]==="B"){
     const alt=m==="ALTIMA";
     q={oil:[16000,12],brakeFluid:[32000,24],cabin:alt?[16000,12]:[24000,18],air:[48000,36],rotate:m==="PATHFINDER"?[16000,12]:[8000,6]};
    }else{
     const first=p[0]==="A";
     q={oil:[dist(first?5000:7500),6],air:[dist(30000),first?36:24]};
     if(y<=2020)q.plug=[dist(105000),0];
     if(first||p.includes("c"))q.cool=[dist(105000),84,dist(75000),60];
     if(y>2020||p.includes("b"))q.brakeFluid=[dist(first?20000:30000),24];
     if(y>2020||p.includes("f"))q.cabin=[dist(15000),first?18:12];
     if(y>2020||p.includes("s"))q.oilSevere=[dist(5000),6];
     if(y>2020||p.includes("r"))q.rotate=[q.oil[0],y>2020?6:0];
    }
    const link=(ca?"https://www.nissan.ca/content/dam/Nissan/Canada/":"https://www.nissanusa.com/content/dam/Nissan/us/")+path;
    return found(q,link,"specific","Use the standard schedule unless the manual calls for more frequent service. Follow an earlier dashboard reminder. Check the severe-use table if you tow, drive on dusty roads or make frequent short trips.|一般行車按標準保養表安排，如儀錶提早提示，請提早保養。經常拖車、行駛多塵道路或短途行車時，請核對手冊的嚴苛使用保養表。|日常驾驶按标准保养表安排，如仪表提前提醒，请提前保养。经常拖车、在多尘道路行驶或频繁短途驾驶时，请核对手册中的严苛使用保养表。|사용 설명서에서 더 짧은 주기를 요구하지 않는 경우 일반 정비표를 따르세요. 계기판 정비 알림이 먼저 표시되면 그에 따르세요. 견인, 먼지 많은 도로 주행 또는 잦은 단거리 주행 시에는 가혹 조건 정비표를 확인하세요.");
   }
  }


  if(ca&&b==="Toyota"){
   const caMenu=window.LaneToyotaCA.match(r,found,guide);
   if(caMenu)return caMenu;
  }
  if(ca&&b==="Lexus"){
   const ux=b==="Lexus"&&y===2025&&/^UX\s*300H\b/.test(s);
   if(ux){
    const q={visit:[8000,6],oil:[16000,0],rotate:[8000,0],brakeFluid:[48000,0]};
    return found(q,"https://www.lexus.ca/content/lexus/en/maintain-your-lexus/maintenance-schedule.generate.maintenance.series-UXH.year-2025.model-UCJDHC.maintenance-id-2638.type-milage.count-90.average-1000.pdf","specific","This chart shows one limit for individual jobs. Check the other limit in the Canadian service menu. Rotate only matching wheel and tire sizes.|個別項目只列出時間或里程其中一項，請在加拿大原廠保養表核對另一項上限。前後輪胎及輪圈尺寸相同才可換位。|个别项目只列出时间或里程其中一项，请在加拿大原厂保养表核对另一项上限。前后轮胎和轮毂尺寸相同才可换位。|이 표에는 항목별로 주행거리와 기간 중 한 가지 기준만 표시됩니다. 나머지 기준은 캐나다 정비표에서 확인하세요. 앞뒤 휠과 타이어의 크기가 같을 때만 위치를 교환하세요.");
   }
  }
  if(us&&b==="Lexus"&&!ev&&kind!=="PHEV"){
   const v=s.replace(/[ -]/g,"").replace(/(?:AWD|4WD|2WD|RWD|FWD)$/,"");
   const older={
    2006:[8,"ES330 GS300 GS430 IS250 IS350 LS430 SC430"],
    2007:[3,"ES350 GS350 GS430 IS250 IS350 LS460 LS460L SC430"],
    2008:[0,"ES350 GS350 GS460 IS250 IS350 LS460 LS460L SC430"],
    2010:[2,"ES350 GS350 GS460 IS250 IS350 ISF LS460 LS460L SC430"],
    2011:[1,"ES350 GS350 GS460 LS460 LS460L"]
   }[y];
   const idx=older&&older[1].split(" ").includes(v)&&kind!=="HEV"?older[0]:
    y===2011&&v==="RX450H"?7:y===2022&&v==="ES300H"?4:y===2020&&v==="LC500"?5:y===2020&&v==="LX570"?6:-1;
   if(idx!==-1){
    const link="https://assets.sia.toyota.com/publications/en/omms-s/"+["L-MMS-08LS460/pdf/L-MMS-08LS460.pdf","L-MMS-11ESGSLS/pdf/11ESGSLS.pdf","T-MMS-10ISESGSLSSC/pdf/10EsGsIsLsSc.pdf","07LexSMG/pdf/2007%20Lexus%20sedans%20WSG%20revised%2010-9-12.pdf","L-MMS-22ES300H/pdf/L-MMS-22ES300h.pdf","L-MMS-20LC500/pdf/L-MMS-20LC500.pdf","L-MMS-20LX570/pdf/L-MMS-20LX570.pdf","L-MMS-11RX450H/pdf/L-MMS-11RX450H.pdf","06LexSCHU_MS0009/pdf/06LexSCHU_MS0009f.pdf"][idx];
    const annual=[4,6,7].includes(idx),shortCabin=/^(LS|SC)/.test(v)||y===2006&&/^(GS|IS350)/.test(v)||idx===4||idx===5;
    const q={oil:annual?[10000,12]:[5000,6],air:[30000,36],cabin:shortCabin?[10000,12]:[30000,36],brakeFluid:[30000,36],cool:[100000,120,50000,60]};
    if(idx!==5&&v!=="ISF")q.rotate=[5000,6];
    if(annual)q.oilSevere=[5000,6];
    if(idx!==6)q.plug=/^(GS300|GS350|GS460|IS|LS460|LC500)/.test(v)?[60000,72]:[120000,144];
    if(v==="ISF")q.rearDiff=[60000,72];
    if(/^(GS430|SC430|LS430|ES330)$/.test(v))q.timingBelt=[90000,108];
    if(idx===4||idx===7)q.inverter=[150000,180,50000,60];
    return found(q,link,"specific","Rotate tires only when front and rear wheel and tire sizes match. Follow the extra service steps in the guide if you regularly tow or drive on dirt roads.|前後輪胎及輪圈尺寸相同才可換位。經常拖車或行駛泥路時，請按手冊加做相應保養。|前后轮胎和轮毂尺寸相同才可换位。经常拖车或在土路行驶时，请按手册增加相应保养。|앞뒤 휠과 타이어의 크기가 같을 때만 위치를 교환하세요. 견인이나 비포장도로 주행을 자주 한다면 정비 지침의 추가 정비 절차를 따르세요.");
   }
  }
  // Honda and Acura. Exact body, powertrain and year references, no inferred mileage.
  if((us||ca)&&(b==="Honda"||b==="Acura")&&(!kind||kind==="HEV"||kind==="PHEV")){
   const family=(b==="Honda"?/^(CR-V|ACCORD|CIVIC|ODYSSEY|INSIGHT|RIDGELINE|PILOT|PASSPORT|HR-V|FIT|CLARITY|ELEMENT|S2000)\b/:/^(RL|RDX|MDX|TL|TSX|ILX|TLX|RLX|ADX|NSX|INTEGRA)\b/).exec(s)?.[1];
   const variant=family==="CIVIC"&&/TYPE[ -]?R\b/.test(s)?" TYPE R":family==="CIVIC"&&/HATCH|5[ -]?D/.test(s)?" HATCH":(family==="CIVIC"||family==="ACCORD")&&/COUPE|2[ -]?D/.test(s)?" COUPE":"";
   const power=kind==="PHEV"?" PHEV":kind==="HEV"?" HEV":"";
   // Canadian tables below already cover most models. Only fill independently checked gaps.
   if(family&&!/CROSSTOUR|\bGX\b|\bCNG\b|NATURAL GAS/.test(s)&&(us||family==="TL"||family==="CLARITY"||family==="RIDGELINE"&&(y===2023||y===2025))){
    const roots=["https://techinfo.honda.com/rjanisis/pubs/","https://owners.honda.com/utility/download?path=%2Fstatic%2Fpdfs%2F","https://owners.acura.com/utility/download?path=%2Fstatic%2Fpdfs%2F","https://"];
    const docs={
    "CR-V":{"2009":"0om/WA0909/WA0909OM.pdf","2014":"0OM/0A1414/0A1414.pdf","2017":"12017%2FCR-V%2F2017_CR-V_Maintenance_Minder_System.pdf","2018":"12018%2FCR-V%2F2018_CR-V_Maintenance_Minder_System.pdf","2019":"12019%2FCR-V%2F2019_CR-V_Maintenance_Minder_System.pdf","2020":"12020%2FCR-V%2F2020_CR-V_Maintenance_Minder_System.pdf","2021":"12021%2FCR-V%2F2021_CR-V_Maintenance_Minder_System.PDF","2022":"12022%2FCR-V%2F2022_CR-V_Maintenance_Minder_System.pdf","2023":"0om/ah/a3a02323iom/enu/details/131240047-391987.html","2024":"0OM/AH/A3A02424IOM/enu/details/131240047-391987.html","2025":"0OM/AH/A3A02525IOM/enu/details/131240047-391987.html","2026":"0OM/AH/A3A02626IOM/enu/details/131287047-391987.html"},
    "CR-V HEV":{"2023":"0om/ah/a3d42323iom/enu/details/131229047-12935.html","2024":"0OM/AH/A3D42424IOM/enu/details/131229047-12935.html","2025":"0om/ah/a3d42525iom/enu/details/131229047-12935.html","2026":"0OM/AH/A3D42626IOM/enu/details/131288047-407905.html"},
    "ACCORD":{"2007":"3www.acura.com/assets/OWNERLINK/Model/own_man/honda/2007_Accord_Sedan.pdf","2011":"0om/ta1111/ta1111om.pdf","2012":"0om/A51212/A51212OM.pdf","2013":"0OM/AH/A2A1313OM/enu/2A1313OM.pdf","2018":"12018%2FAccord+Sedan%2F2018_ACCORD_4D_Maintenance_Minder.pdf","2019":"12019%2FAccord+Sedan%2F2019_Accord_4D_Maintenance_Minder.pdf","2020":"12020%2FAccord+Sedan%2F2020_Accord_4D_Maintenance_Minder.pdf","2022":"12022%2FAccord+Sedan%2F2022_Accord_4D_Maintenance_Minder.pdf","2023":"0OM/AH/A30A2323IOM/enu/details/131236047-12935.html","2024":"0OM/AH/A30A2424IOM/enu/details/131236047-12935.html","2025":"0OM/AH/A30A2525IOM/enu/details/131236047-12935.html","2026":"0OM/AH/A30A2626IOM/enu/details/65fa3f1994ee98-73174027.html"},
    "ACCORD COUPE":{"2007":"3www.acura.com/assets/OWNERLINK-Temp/OWNERLINK/Model/own_man/honda/2007_Accord_Coupe.pdf","2011":"0om/a51111/a51111om.pdf"},
    "ACCORD HEV":{"2017":"12017%2FAccord+Hybrid%2F2017_AccordHybrid_Maintenance_Minder_System.pdf","2018":"12018%2FAccord+Sedan%2F2018_ACCORD_FHEV_Maintenance_Minder.pdf","2019":"12019%2FAccord+Sedan%2F2019_Accord_FHEV_Maintenance_Minder.pdf","2021":"12021%2FAccord+Sedan%2F2021_Accord_FHEV_Maintenance_Minder.pdf","2022":"12022%2FAccord+Sedan%2F2022_Accord_FHEV_Maintenance_Minder.pdf","2023":"0OM/AH/A30B2323IOM/enu/details/131245047-522621.html","2024":"0om/ah/a30b2424iom/enu/details/131245047-522621.html","2025":"0OM/AH/A30B2525IOM/enu/details/131245047-522621.html","2026":"0OM/AH/A30B2626IOM/enu/details/6847bdc43fde97-25530563.html"},
    "CIVIC":{"2009":"0OM/NA0909/NA0909OM.pdf","2016":"12016%2FCivic+Sedan%2F2016_CIVIC_4D_Maintenance_Minder.pdf","2017":"12017%2FCivic+Sedan%2F2017_CIVIC_4D_Maintenance_Minder.pdf","2018":"12018%2FCivic+Sedan%2F2018_Civic_4D_Maintenance_Minder.pdf","2019":"12019%2FCivic+Sedan%2F2019_Civic_4D_Maintenance_Minder.pdf","2020":"12020%2FCivic+Sedan%2F2020_Civic_4D_Maintenance_Minder_System.pdf","2021":"12021%2FCivic+Sedan%2F2021_Civic_4D_Maintenance_Minder_System.pdf","2022":"0om/ah/at202222iom/enu/details/131229047-12935.html","2023":"0OM/AH/AT202323IOM/enu/details/131229047-12935.html","2024":"0om/ah/at202424iom/enu/details/131229047-12935.html","2025":"0OM/AH/AT202525IOM/enu/details/131265047-12935.html","2026":"0OM/AH/AT202626IOM/enu/details/131265047-12935.html","2027":"0OM/AH/AT202727IOM/enu/details/131265047-12935.html"},
    "CIVIC HEV":{"2007":"0OM/ANC070/ANC0707OM.pdf","2025":"0OM/AH/AT542525IOM/enu/details/131266047-12935.html","2026":"0OM/ah/AT542626IOM/enu/details/131266047-12935.html","2027":"0OM/AH/AT542727IOM/enu/details/131266047-12935.html"},
    "CIVIC COUPE":{"2017":"12017%2FCivic+Coupe%2F2017_Civic_2D_Maintenance_Minder_System.pdf","2019":"12019%2FCivic+Si+Coupe%2F2019_Civic_2D_Maintenance_Minder_System.pdf","2020":"12020%2FCivic+Coupe%2F2020_Civic_2D_Maintenance_Minder_System.pdf"},
    "CIVIC HATCH":{"2017":"0QS/AH/ATGG1717OG/enu/ATGG1717OG.pdf","2018":"0QS/AH/ATGG1818OG/enu/ATGG1818OG.PDF","2019":"12019%2FCivic+Hatchback%2F2019_Civic_5D_Maintenance_Minder.pdf","2020":"12020%2FCivic+Hatchback%2F2020_Civic_5D_Maintenance_Minder.pdf","2021":"12021%2FCivic+Hatchback%2F2021_Civic_5D_Maintenance_Minder.pdf","2022":"12022%2FCivic+Hatchback%2F2022_Civic_5D_Maintenance_Minder.pdf","2025":"0OM/AH/AT402525IOM/enu/details/131271047-12935.html","2026":"0om/ah/at402626iom/enu/details/131271047-12935.html","2027":"0OM/AH/AT402727IOM/enu/details/131271047-12935.html"},
    "CIVIC HATCH HEV":{"2025":"0OM/AH/AT502525IOM/enu/details/131272047-12935.html","2026":"0OM/AH/AT502626IOM/enu/details/131272047-12935.html"},
    "CIVIC TYPE R":{"2017":"12017%2FCivic+Type+R%2FMY17_Civic_Type_R_Maintenance_Minder_System.pdf","2018":"12018%2FCivic+Type+R%2FMY18_Civic_Type_R_Maintenance_Minder_System.pdf","2019":"12019%2FCivic+Type+R%2F2019_Civic_Type_R_Maintenance_Minder.pdf","2021":"12021%2FCivic+Type+R%2F2021_Civic_Type_R_Maintenance_Minder_System.pdf"},
    "ODYSSEY":{"2005":"0OM/AH/AHJ0505OM/enu/HJ0505OM.pdf","2008":"0om/AHH080/AHH0808OM.pdf","2010":"0om/hh1010/hh1010om.pdf","2018":"12018%2FOdyssey%2FMY18_Odyssey_Maintenance_Minder_System.pdf","2019":"12019%2FOdyssey%2F2019_Odyssey_Maintenance_Minder_System.pdf","2020":"12020%2FOdyssey%2F2020_Odyssey_Maintenance_Minder_System.pdf","2021":"12021%2FOdyssey%2F2021_Odyssey_Maintenance_Minder_System.PDF","2022":"12022%2FOdyssey%2F2022_Odyssey_Maintenance_Minder_System.pdf","2023":"12023%2FOdyssey%2F2023_Odyssey_Maintenance_Minder_System.PDF","2025":"12025%2FOdyssey%2F2025_Odyssey_Maintenance_Minder_System.pdf"},
    "INSIGHT HEV":{"2019":"12019%2FInsight%2F2019_Insight_Maintenance_Minder_System.pdf","2020":"12020%2FInsight%2F2020_Insight_Maintenance_Minder_System.pdf","2021":"12021%2FInsight%2F2021_Insight_Maintenance_Minder_System.pdf","2022":"12022%2FInsight%2F2022_Insight_Maintenance_Minder_System.pdf"},
    "RIDGELINE":{"2006":"0om/ah/ajc0606om/enu/jc0606om.pdf","2007":"3www.acura.com/assets/OWNERLINK-Temp/OWNERLINK/Model/own_man/honda/2007_Ridgeline.pdf","2009":"0OM/JC0909/JC0909OM.pdf","2010":"0OM/JC1010/JC1010OM.pdf","2011":"0OM/JP1111/JP1111OM.pdf","2012":"0om/jc1212/jc1212om.pdf","2019":"12019%2FRidgeline%2FMY19_Ridgeline_Maintenance_Minder_System.pdf","2020":"12020%2FRidgeline%2FMY20_Ridgeline_Maintenance_Minder_System.pdf","2021":"12021%2FRidgeline%2FMY21_Ridgeline_Maintenance_Minder_System.pdf","2022":"12022%2FRidgeline%2FMY22_Ridgeline_Maintenance_Minder_System.pdf","2023":"12023%2FRidgeline%2FMY23_Ridgeline_Maintenance_Minder_System.pdf","2025":"12025%2FRidgeline%2F2025_Ridgeline_Maintenance_Minder_System.pdf"},
    "PILOT":{"2007":"3www.acura.com/assets/OWNERLINK-Temp/OWNERLINK/Model/own_man/honda/2007_Pilot.pdf","2019":"12019%2FPilot%2F2019_Pilot_Maintenance_Minder_System.pdf","2020":"12020%2FPilot%2F2020_Pilot_Maintenance_Minder_System.pdf","2021":"12021%2FPilot%2F2021_Pilot_Maintenance_Minder_System.pdf","2022":"12022%2FPilot%2F2022_Pilot_Maintenance_Minder_System.pdf","2023":"0om/AH/AT902323IOM/enu/details/131247047-576841.html","2025":"0OM/AH/at902525iom/enu/details/131247047-576841.html","2026":"0om/ah/at902626iom/enu/details/131293047-576841.html"},
    "PASSPORT":{"2019":"12019%2FPassport%2F2019_Passport_Maintenance_Minder.pdf","2020":"12020%2FPassport%2F2020_Passport_Maintenance_Minder.pdf","2021":"12021%2FPassport%2F2021_Passport_Maintenance_Minder.pdf","2022":"12022%2FPassport%2F2022_Passport_Maintenance_Minder.pdf","2023":"12023%2FPassport%2F2023_Passport_Maintenance_Minder.PDF","2026":"0OM/AH/A3BM2626IOM/enu/details/66446bed1da344-01432298.html","2027":"0OM/AH/A3BM2727IOM/enu/details/66446bed1da344-01432298.html"},
    "HR-V":{"2019":"12019%2FHR-V%2F2019_HR-V_Maintenance_Minder_System.pdf","2020":"12020%2FHR-V%2F2020_HR-V_Maintenance_Minder_System.pdf","2022":"12022%2FHR-V%2F2022_HR-V_Maintenance_Minder_System.pdf","2023":"0OM/AH/A3V02323IOM/enu/details/131237047-192706.html","2024":"0om/ah/a3v02424iom/enu/details/131237047-192706.html","2025":"0OM/AH/A3V02525IOM/enu/details/131237047-192706.html","2026":"0om/ah/a3v02626iom/enu/details/131237047-192706.html","2027":"0om/ah/a3v02727iom/enu/details/131237047-192706.html"},
    "FIT":{"2007":"3owners.honda.com/assets/OWNERLINK/Model/own_man/honda/2007_Fit.pdf","2019":"12019%2FFit%2F2019_Fit_Maintenance_Minder_System.pdf","2020":"12020%2FFit%2F2020_Fit_Maintenance_Minder_System.pdf"},
    "CLARITY PHEV":{"2019":"12019%2FClarity+Plug-In+Hybrid%2F2019_Clarity_PHEV_Maintenance_Minder_System.pdf","2021":"12021%2FClarity+Plug-In+Hybrid%2F2021_Clarity_PHEV_Maintenance_Minder_System.pdf"},
    "ELEMENT":{"2007":"3www.acura.com/assets/OWNERLINK-Temp/OWNERLINK/Model/own_man/honda/2007_Element.pdf","2008":"0OM/CV0808/CV0808OM.pdf","2011":"0OM/CW1111/CW1111OM.PDF"},
    "S2000":{"2006":"0OM/AH/AS20606OM/enu/S20606OM.pdf#page=141","2009":"0OM/2A0909/2A0909OM.pdf"},
    "RL":{"2006":"3www.acura.com/assets/OWNERLINK/Model/own_man/acura/2006_RL.pdf","2008":"0OM/AH/BJA0808OM/enu/BJA0808OM.pdf"},
    "RDX":{"2007":"3www.acura.com/assets/OWNERLINK/Model/own_man/acura/2007_RDX.pdf","2014":"0OM/X41414/X41414OM.pdf","2019":"22019%2FRDX%2F2019_RDX_Maintenance_Minder_System.pdf","2020":"22020%2FRDX%2F2020_RDX_Maintenance_Minder_System.pdf","2021":"22021%2FRDX%2F2021_RDX_Maintenance_Minder_System.pdf","2022":"22022%2FRDX%2F2022_RDX_Maintenance_Minder_System.pdf","2023":"22023%2FRDX%2F2023_RDX_Maintenance_Minder_System.pdf","2025":"22025%2FRDX%2F2025_RDX_Maintenance_Minder_System.pdf"},
    "MDX":{"2019":"22019%2FMDX%2F2019_MDX_Maintenance_Minder.pdf","2020":"22020%2FMDX%2F2020_MDX_Maintenance_Minder.pdf","2022":"22022%2FMDX%2F2022_MDX_Maintenance_Minder_System.pdf","2025":"22025%2FMDX%2F2025_MDX_Maintenance_Minder_System.pdf"},
    "TL":{"2006":"0om/ah/bep0606om/enu/tl0606om.pdf","2010":"0om/BTK201/BTK2010OM.pdf","2012":"0OM/K41212/K41212OM.pdf"},
    "TSX":{"2014":"0OM/L11414/L11414.pdf#page=230","2006":"0om/ah/bts0606om/enu/ts0606om.pdf"},
    "ILX":{"2020":"22020%2FILX%2F2020_ILX_Maintenance_Minder.pdf","2021":"22021%2FILX%2F2021_ILX_Maintenance_Minder.pdf","2022":"22022%2FILX%2F2022_ILX_Maintenance_Minder.PDF"},
    "TLX":{"2019":"22019%2FTLX%2F2019_TLX_Lane_Maintenance_Minder.pdf","2020":"22020%2FTLX%2F2020_TLX_Maintenance_Minder.pdf","2021":"22021%2FTLX%2F2021_TLX_Maintenance_Minder_System.pdf","2022":"22022%2FTLX%2F2022_TLX_Maintenance_Minder_System.pdf"},
    "RLX":{"2019":"22019%2FRLX%2F2019_RLX_Maintenance_Minder.pdf","2020":"22020%2FRLX%2F2020_RLX_Maintenance_Minder.pdf"},
    "ADX":{"2025":"0OM/AH/B3BH2525IOM/enu/details/65fa3f1994ee98-73174027.html"},
    "NSX HEV":{"2021":"22021%2FNSX%2F2021_NSX_Maintenance_Minder.pdf","2022":"22022%2FNSX%2F2022_NSX_Maintenance_Minder.pdf"},
    "INTEGRA":{"2023":"0om/ah/b3s52323iom/enu/details/131236047-12935.html","2024":"0OM/AH/B3S52424IOM/enu/details/131236047-12935.html","2025":"0om/ah/b3s52525iom/enu/details/131236047-12935.html","2026":"0OM/AH/B3S52626IOM/enu/details/131236047-12935.html"}
    };
    const source=docs[family+variant+power]?.[y];
    if(source){
     const link=roots[Number(source[0])]+source.slice(1);
     const code=us?"US":family==="CLARITY"||family==="RIDGELINE"&&y===2025?"A0":"AB";
     return found({oilLimit:[0,12],brakeFluid:[0,36]},link,"monitor",minder,family==="NSX"?{}:{code});
    }
   }
  }
  if(c==="MX"&&b==="Honda"&&(y===2025||y===2026)&&!/\bTYPE[ -]?R\b/.test(s)){
   const name=s.replace(/^(CR|HR|BR)[ -]?V\b/,(_,base)=>base+"-V");
   const hybrid=kind==="HEV"&&(/^CIVIC\b|^CR-V\b/.test(name)||y===2025&&/^ACCORD\b/.test(name));
   const gas=!kind&&(/^(CIVIC|CR-V|HR-V|BR-V|CITY|ODYSSEY)\b/.test(name)||y===2025&&/^(ACCORD|PILOT)\b/.test(name));
   if(gas||hybrid){
    const spec={oil:[10000,12],brakeService:[10000,12]};
    if(!(gas&&name.startsWith("CIVIC")))spec.rotate=[10000,12];
    return found(spec,"https://www.honda.mx/web/pdf/maintenance/MenuServicioHonda.pdf","specific","Normal driving. Follow an earlier dashboard reminder. For severe use, Honda México lists an extra oil change every 5,000 km. The oil filter follows the regular service table.|這是一般行駛的保養周期。如儀錶提早提示，請按提示保養。墨西哥本田建議在嚴苛環境下每 5,000 公里換機油，機油濾芯則按正常保養表更換。|这是常规驾驶的保养周期。如仪表提前提示，请按提示保养。墨西哥本田建议在严苛工况下每 5,000 公里换机油，机油滤芯仍按常规保养表更换。|일반 운행 기준입니다. 계기판 알림이 먼저 표시되면 그에 따르세요. 혼다 멕시코는 가혹 운행 시 5,000km마다 엔진 오일을 추가로 교환하도록 안내합니다. 오일 필터는 일반 정비표를 따르세요.");
   }
  }
  if(b==="Subaru"&&/^(ASCENT|B9 TRIBECA|BAJA|BRZ|CROSSTREK|FORESTER|IMPREZA|LEGACY|OUTBACK|TRIBECA|WRX|XV CROSSTREK)\b/.test(s)){
   if(us&&(!kind||kind==="HEV"&&y>=2025&&y<=2026&&/^(FORESTER|CROSSTREK)\b/.test(s))){
    // Published US warranty booklets. Hybrid models have their own volumes.
    const books={"2005":"2005_war_and_maint.pdf#page=43","2006":"2006_war_and_maint.pdf#page=43","2007":"2007_war_and_maint.pdf#page=43","2008":"2008_war_and_maint.pdf#page=44","2010":"2010_war_and_maint.pdf#page=30","2011":"2011_war_and_maint.pdf#page=30","2012":"2012_war_and_maint.pdf#page=30","2013":"2013_war_and_maint.pdf#page=34","2014":"2014_war_and_maint.pdf#page=33","2015":"2015_war_and_maint.pdf#page=30","2016":"2016_war_and_maint_101915.pdf#page=17","2017":"2017_war_and_maint_112216.pdf#page=30","2018":"2018_war_and_maint_120717.pdf#page=30","2019":"2019_war_and_maint_032019_S209_wHybridSup-2.pdf#page=29","2020":"2020_war_and_maint__020720.pdf#page=28","2021":"2021_war_and_maint__081120.pdf#page=28","2022":"2022_war_and_maint_120721.PDF#page=28","2023":"2023_war_and_maint_060822.PDF#page=28","2024":"2024_war_and_maint_041723.pdf#page=28","2025":"2025_war-_and_maint_112823b.pdf#page=28","2026":"6680519_26a_Subaru_Warranty_and_Maintenance_TEXT_HR_051925.pdf#page=28","2525":"6692719_25b_Subaru_HYBRID_Warranty_and_Maintenance_TEXT_040225_HR.pdf#page=28","2626":"6710079_26a_Subaru_HYBRID_Warranty_and_Maintenance_TEXT_060625.pdf#page=28"};
    const book=books[kind==="HEV"?y===2025?2525:2626:y];
    if(book){
     const spec={air:[30000,30],brakeFluid:[30000,30],brakeFluidSevere:[15000,15]};
     const meta={brakeHumidity:true};
     const six=/\b6 cyl\b/i.test(engine), turbo=/\bTurbo\b/i.test(engine)||/\b(WRX|STI|XT)\b/.test(s);
     const brz=/^BRZ\b/.test(s),manualGear=/^Manual/i.test(r.gear);
     const chassis=y<2015?[15000,15]:[12000,12];
     for(const id of ["brakes","brakeLines","parking","boots","steering","suspension"])spec[id]=chassis;
     spec.cooling=[30000,30];
     if(y>=2010)spec.fuelLines=[30000,30];
     if(!brz){
      spec.frontDiffCheck=[30000,30];spec.rearDiffCheck=[30000,30];
      if(manualGear)spec.mtCheck=[30000,30];
      else if(y<=2014&&/^Automatic/i.test(r.gear))spec.atCheck=[30000,30];
     }
     if(y<2009)spec.cool=[30000,30];
     else spec.cool=[137500,132,75000,72];
     if(y>=2012||six||turbo||y===2011&&!/^IMPREZA\b/.test(s)||y===2010&&/^(LEGACY|OUTBACK)\b/.test(s))spec.plug=[60000,60];
     if(y>=2010&&y<=2012)spec.fuelFilter=[60000,60];
     if(y===2013||y===2014){
      if(/^(LEGACY|OUTBACK|TRIBECA)\b|\b(WRX|STI)\b/.test(s)||y===2013&&/^FORESTER\b/.test(s))spec.fuelFilter=[60000,60];
      if(y===2014&&/^FORESTER\b/.test(s))spec.fuelFilter=[75000,75,0,0];
     }
     if(y<=2014){
      // The early 3,000-mile oil service is additional. Do not shift
      // the 7,500-mile grid forward by 3,000 miles.
      const early=six||y===2011&&/^FORESTER\b/.test(s)&&!turbo;
      const turboShort=(y===2008||y===2010)&&turbo;
      if(early){
       // Common printed sequence through 120,000 miles. Later columns
       // differ between editions and do not extend the same sequence.
       const oil=[[3000,3],...Array.from({length:16},(_,i)=>[(i+1)*7500,(i+1)*7.5])];
       spec.oil=oil[0];
       meta.marks={oil};
      }else spec.oil=turboShort?[3750,3.75]:[7500,7.5];
      if(!turboShort)spec.oilSevere=[3750,3.75];
      spec.rotate=[7500,7.5];
      if(manualGear)spec.clutchCheck=chassis;
      if(!spec.plug&&/4 cyl/i.test(engine))spec.plug=[30000,30];
      if(y===2007)spec.cabinCheck=[7500,12];
      if(y>=2008&&/^(?:IMPREZA|FORESTER|WRX|XV CROSSTREK)\b/.test(s))spec.cabin=[7500,12];
      if(y===2008&&/^LEGACY\b/.test(s)||y===2010&&/^(?:LEGACY|OUTBACK)\b/.test(s))spec.cabin=[9300,12];
      if(y>=2011&&/^(?:LEGACY|OUTBACK)\b/.test(s)||brz)spec.cabin=[15000,15];
      if(y>=2008&&/^TRIBECA\b/.test(s))spec.cabin=[15000,y>=2013?16:15];
      if(brz&&/^Automatic/i.test(r.gear))spec.at=[60000,60];
      if(!six&&/4 cyl/i.test(engine)&&(y<=2010||y<=2012&&/^(?:LEGACY|OUTBACK)\b/.test(s)||y===2011&&/^IMPREZA\b/.test(s)||y<=2013&&turbo&&/^FORESTER\b/.test(s)||y<=2014&&/\b(?:WRX|STI)\b/.test(s)))spec.timingBelt=[105000,105];
     }
     if(y>=2015){
      const limited=y===2019&&/\bS209\b/.test(s);
      Object.assign(spec,{oil:limited?[3000,3]:[6000,6],rotate:[6000,6],brakes:[12000,12],cabin:[12000,12],beltCheck:[30000,30],fuelFilter:[72000,72]});
      if(!limited)spec.oilSevere=[3000,3];
      if(/^BRZ\b/.test(s)){
       spec.rearDiff=[60000,48];
       if(y<=2019&&/^Auto/i.test(r.gear))spec.at=[60000,60];
      }
     }
     const advice=meta.marks?
       "The first oil and filter change is at 3,000 miles or 3 months. Then follow the 7,500-mile or 7.5-month marks from new. Severe use calls for oil changes every 3,750 miles or 3.75 months. Check other exceptions in the booklet.|首次於 3,000 英里或 3 個月更換機油及濾芯。其後按新車起每 7,500 英里或 7.5 個月的節點保養。嚴苛用車每 3,750 英里或 3.75 個月換油。其他例外請查閱手冊。|首次于 3,000 英里或 3 个月更换机油及滤芯。其后按新车起每 7,500 英里或 7.5 个月的节点保养。严苛用车每 3,750 英里或 3.75 个月换油。其他例外请查阅手册。|엔진 오일과 필터는 3,000마일 또는 3개월에 처음 교환합니다. 이후 신차 기준으로 7,500마일 또는 7.5개월 단위로 교환하세요. 가혹 조건에서는 3,750마일 또는 3.75개월마다 교환합니다. 다른 예외는 정비 수첩을 확인하세요.":y>=2015?
       "For mountain driving or high humidity, change brake fluid every 15,000 miles or 15 months. Repeated short trips, extreme cold or frequent towing can shorten oil service to 3,000 miles or 3 months. Check the booklet for other severe-use items.|多山或高濕度地區每 15,000 英里或 15 個月換煞車油。經常短途行駛、極寒或經常拖車時，機油保養可縮短至 3,000 英里或 3 個月。其他嚴苛使用項目請參閱手冊。|多山或高湿度地区每 15,000 英里或 15 个月换刹车油。频繁短途行驶、极寒天气或经常拖车时，机油保养可缩短至 3,000 英里或 3 个月。其他严苛工况项目请查手册。|산길을 주행하거나 습도가 높으면 15,000마일 또는 15개월마다 브레이크액을 교환하세요. 잦은 단거리 운행, 혹한 또는 잦은 견인 시 오일 교환 주기가 3,000마일 또는 3개월로 짧아질 수 있습니다. 그 밖의 가혹 조건 항목은 정비 수첩을 확인하세요.":
       "Selected items only. Check the booklet for earlier oil changes, tire rotation and engine-specific work. In mountainous or humid areas, change brake fluid every 15,000 miles or 15 months. Match the coolant type to the booklet.|只列部分項目。請按手冊核對較早到期的機油保養、輪胎換位及個別引擎項目。多山或潮濕地區每 15,000 英里或 15 個月更換煞車油。請按手冊核實冷卻液類型。|仅列部分项目。请按手册核对更早到期的机油保养、轮胎换位及不同发动机的保养项目。多山或潮湿地区每 15,000 英里或 15 个月更换刹车油。请按手册核实冷却液类型。|일부 항목만 표시합니다. 오일 조기 교환, 타이어 위치 교환과 엔진별 정비 항목은 정비 수첩에서 확인하세요. 산악 지역이나 습도가 높은 곳에서는 15,000마일 또는 15개월마다 브레이크액을 교환하세요. 냉각수 종류가 정비 수첩의 규격에 맞는지도 확인하세요.";
     const page=y===2013||y===2014?brz?30:/^FORESTER\b/.test(s)?31:/\b(?:WRX|STI)\b/.test(s)?33:/^IMPREZA\b/.test(s)?32:/^TRIBECA\b/.test(s)?35:/CROSSTREK/.test(s)?36:34:null;
     return found(spec,"https://techinfo.subaru.com/stis/doc/warrantyBooklet/"+(page?book.replace(/#page=\d+$/,"#page="+page):book),"specific",advice,meta);
    }
   }
   if(ca&&!kind&&y>=2006&&y<=2011&&/^(LEGACY|OUTBACK|IMPREZA|FORESTER|(?:B9 )?TRIBECA|BAJA)\b/.test(s)){
    const spec={oil:[6000,6],air:[24000,24],rotate:[24000,24],brakeService:[24000,24],brakeFluid:[48000,48]};
    if(/\b6 cyl\b|\bTurbo\b/i.test(engine)||/\bWRX\b/.test(s))spec.plug=[96000,96];
    if(/^(A\d|M\d)/i.test(r.gear)){
     spec.rearDiff=[72000,72];
     if(/^M/i.test(r.gear))spec.mt=[72000,72];
     else spec.at=spec.frontDiff=[72000,72];
    }
    return general(spec,"https://www.subaru.ca/Content/7907/media/en-ca/download/MaintenaceGuide.pdf","Subaru Canada lists transmission and differential fluid changes at 48,000 km in severe use. Check the owner’s booklet for your exact transmission, coolant and spark plugs.|加拿大 Subaru 建議在嚴苛環境下於 48,000 公里更換變速箱及差速器油。請按車主手冊核對變速箱、冷卻液及火花塞規格。|加拿大斯巴鲁建议在严苛工况下于 48,000 公里更换变速箱和差速器油。请按车主手册核对变速箱、冷却液及火花塞规格。|스바루 캐나다는 가혹 운행 시 48,000km에 변속기 오일과 디퍼렌셜 오일을 교환하도록 안내합니다. 해당 차량의 변속기, 냉각수와 점화 플러그 사양은 사용 설명서에서 확인하세요.");
   }
   if(c==="MX"&&!kind&&(y===2025||y===2026)&&/^(CROSSTREK|FORESTER|OUTBACK|WRX|BRZ)\b/.test(s)){
    return general({visit:[12000,12]},"https://subaru.com.mx/ServicioMantenimiento/");
   }
  }

  // US whole-line annual service guides. Keep GT-R, fleet, flex-fuel, EV and separately scheduled powertrains out.
  if(us&&(b==="Nissan"||b==="Infiniti")&&y>=2008&&y<=2016&&(!kind||kind==="HEV")){
   const book={
 "nissan2008": "https://owners.nissanusa.com/content/techpub/common/2008/2008-nissan-service-maintenance-guide.pdf",
 "nissan2009": "https://owners.nissanusa.com/content/techpub/common/2009/2009-nissan-service-maintenance-guide.pdf",
 "nissan2010": "https://owners.nissanusa.com/content/techpub/common/2010/2010_N_SMG.pdf",
 "nissan2011": "https://owners.nissanusa.com/content/techpub/common/2011/2011-nissan-service-maintenance-guide.pdf",
 "nissan2012": "https://owners.nissanusa.com/content/techpub/common/2012/2012-nissan-service-maintenance-guide.pdf",
 "nissan2013": "https://www.nissanusa.com/content/dam/Nissan/us/manuals-and-guides/shared/2013/2013-nissan-service-maintenance-guide.pdf",
 "nissan2014": "https://www.nissanusa.com/content/dam/Nissan/us/manuals-and-guides/shared/2014/2014-nissan-service-maintenance-guide.pdf",
 "nissan2015": "https://www.nissanusa.com/content/dam/Nissan/us/manuals-and-guides/shared/2015/2015-nissan-service-maintenance-guide.pdf",
 "nissan2016": "https://www.nissanusa.com/content/dam/Nissan/us/manuals-and-guides/shared/2016/2016-nissan-service-maintenance-guide.pdf",
 "infiniti2010": "https://admin.owners.infinitiusa.com/content/manualsandguides/G-Convertible/2010/2010_I_SMG.pdf",
 "infiniti2011": "https://admin.owners.infinitiusa.com/content/manualsandguides/IPL_G_Coupe/2011/2011_I_SMG.pdf",
 "infiniti2012": "https://admin.owners.infinitiusa.com/content/manualsandguides/IPL_G_Coupe/2012/2012-infiniti-service-maintenance-guide.pdf",
 "infiniti2013": "https://www.infinitiusa.com/content/dam/Infiniti/US/manuals_guides/shared/2013/2013-infiniti-service-maintenance-guide.pdf",
 "infiniti2014": "https://www.infinitiusa.com/content/dam/Infiniti/US/manuals_guides/shared/2014/2014-infiniti-service-maintenance-guide.pdf",
 "infiniti2015": "https://admin.owners.infinitiusa.com/content/manualsandguides/common/2015/2015-infiniti-service-maintenance-guide.pdf",
 "infiniti2016": "https://www.infinitiusa.com/content/dam/Infiniti/US/manuals_guides/shared/2016/2016-infiniti-service-maintenance-guide.pdf"
}[b.toLowerCase()+y];
   const applicable=b==="Nissan"?/^(?:ALTIMA|MAXIMA|SENTRA|VERSA|350Z|370Z|JUKE|CUBE|MURANO|PATHFINDER|FRONTIER|ROGUE|QUEST|XTERRA|TITAN|ARMADA|NV200)\b/.test(s):
     /^(?:G25|G37|EX35|EX37|FX35|FX37|FX50|M35|M37|M45|M56|JX35|Q50|Q60|Q70|QX50|QX56|QX60|QX70|QX80)/.test(s)&&!(y===2016&&s.startsWith("Q50")&&kind!=="HEV");
   if(book&&applicable&&!/TAXI|FFV|FLEX|E85|TITAN XD/i.test(s+" "+engine)){
    const newer=y>=2014;
    const rules=newer?
     {oil:[5000,6],rotate:[5000,6],air:[30000,36],cabin:[15000,18],brakes:[10000,12],brakeLines:[10000,12],plug:[105000,126]}:
     {oil:[7500,6],oilSevere:[3750,3],rotate:[7500,6],air:[30000,24],cabin:[15000,12],brakes:[15000,12],brakeLines:[15000,12],plug:[105000,84]};
    if(y>=2011){
     rules.cool=[105000,84,75000,60];
     rules.brakeFluid=newer?[20000,24]:[30000,24];
    }
    if(/^(?:350Z|370Z|G37|Q50|Q60)/.test(s))delete rules.rotate;
    if(/^(?:370Z|G37|Q60)/.test(s))delete rules.plug;
    const note=y<2011?
     "Standard schedule. Check the severe-use chart for earlier service. Cabin filters apply where fitted.|一般保養週期。嚴苛駕駛時請查閱原廠保養表，部分項目需提早處理。冷氣濾芯只適用於配備此零件的車款。|常规保养周期。严苛驾驶时请查阅厂家保养表，部分项目需提前处理。空调滤芯仅适用于配备该部件的车型。|일반 정비표 기준입니다. 더 이른 정비가 필요하면 가혹 조건 정비표를 확인하세요. 에어컨 필터 정비는 장착 차량에만 적용됩니다.":
     "Standard schedule. Coolant timing is for factory blue coolant. Cabin filters apply where fitted. Under severe use, change brake fluid every "+(newer?"10,000 miles or 12 months":"15,000 miles or 12 months")+". Check the guide for other changes.|一般週期。冷卻液週期適用於原廠藍色冷卻液。冷氣濾芯視乎配備。嚴苛駕駛時，每 "+(newer?"10,000":"15,000")+" 英里或 12 個月更換煞車油，並查看原廠保養表的其他要求。|常规周期。冷却液周期适用于原厂蓝色冷却液。空调滤芯视配置而定。严苛驾驶时，每 "+(newer?"10,000":"15,000")+" 英里或 12 个月更换制动液，并查看厂家保养表的其他要求。|일반 정비 기준입니다. 냉각수 교환 주기는 출고 시 주입된 파란색 냉각수 기준입니다. 에어컨 필터 정비는 장착 차량에만 적용됩니다. 가혹 운행 시에는 "+(newer?"10,000":"15,000")+"마일 또는 12개월마다 브레이크액을 교환하세요. 그 밖에 달라지는 항목은 안내서를 확인하세요.";
    return found(rules,book,"specific",note);
   }
  }

  if(b==="Mitsubishi"){
   if(ca&&!kind&&/^OUTLANDER\b/.test(s)&&!/PHEV|PLUG.IN|SPORT/.test(s)&&y>=2022&&y<=2026){
    const link="https://www.mitsubishi-motors.ca/en/owners/maintenance-service/service-schedules";
    if(y===2026)return found({oil:[8000,5],rotate:[8000,0],brakes:[8000,5],brakeLines:[8000,5],atCheck:[8000,5],boots:[8000,5],
     airCheck:[16000,10],cabinCheck:[16000,10],brakeService:[24000,15],beltCheck:[24000,15],steering:[24000,15],suspension:[24000,15],
     fuelLines:[24000,15],exhaust:[24000,15],kit:[24000,15],cooling:[24000,15],valveCheck:[24000,15]},link,"specific",
     "A seasonal tire swap can replace rotation. Confirm these additional items by VIN first. Brake fluid at 48,000 km or 30 months, rear differential and transfer case at 64,000 km or 40 months, transmission at 104,000 km or 65 months, coolant at 168,000 km or 85 months and iridium plugs at 168,000 km or 105 months.|換季換胎可代替輪胎換位。以下項目請先按車身號碼核對。煞車油 48,000 公里或 30 個月，後差速器油及分動箱油 64,000 公里或 40 個月，變速箱油 104,000 公里或 65 個月，冷卻液 168,000 公里或 85 個月，銥金火嘴 168,000 公里或 105 個月。|换季换胎可代替轮胎换位。以下项目请先按车辆识别码核对。制动液 48,000 公里或 30 个月，后差速器油及分动箱油 64,000 公里或 40 个月，变速箱油 104,000 公里或 65 个月，冷却液 168,000 公里或 85 个月，铱金火花塞 168,000 公里或 105 个月。|계절용 타이어 교체로 위치 교환을 대신할 수 있습니다. 다음 항목은 차대번호로 적용 여부를 먼저 확인하세요. 브레이크액 48,000km 또는 30개월, 뒤 디퍼렌셜과 트랜스퍼 케이스 오일 64,000km 또는 40개월, 변속기 오일 104,000km 또는 65개월, 냉각수 168,000km 또는 85개월, 이리듐 점화 플러그 168,000km 또는 105개월입니다.");
    const spec={oil:[16000,10],rotate:[8000,0],air:[48000,30],brakeFluid:[48000,30],beltCheck:[48000,30],
     brakeService:[24000,0],cabin:[24000,0],brakes:[16000,10],brakeLines:[16000,10],atCheck:[16000,10],boots:[16000,10],
     kit:[16000,10],plug:[168000,105,0,0],cool:[168000,105,0,0],exhaust:[32000,20],fuelLines:[32000,20],steering:[32000,20],suspension:[32000,20]};
    if(["AWD","4WD"].includes(r.drive))spec.rearDiffCheck=[16000,10];
    return found(spec,link,"specific",
     "Services B and D also include the key fob battery and evaporative emissions system. The spark plug interval applies to iridium plugs. Confirm subsequent plug and coolant changes in the warranty booklet.|B 及 D 保養亦檢查遙控鑰匙電池及燃油蒸氣排放系統。火嘴週期適用於銥金火嘴。其後更換火嘴及冷卻液的時間請核對保養手冊。|B 和 D 保养还检查遥控钥匙电池及燃油蒸发排放系统。火花塞周期适用于铱金火花塞。后续火花塞及冷却液更换时间请核对保养手册。|B 및 D 정비에는 스마트키 배터리와 증발가스 제어 시스템 점검도 포함됩니다. 점화 플러그 주기는 이리듐 제품 기준입니다. 이후 점화 플러그와 냉각수 교환 시기는 보증 수첩을 확인하세요.");
   }
   if(us&&y>=2014&&y<=2023){
    const book=i=>"https://www.mitsubishicars.com/content/dam/mitsubishi-motors-us/images/siteimages/pdf/what-drives-us/warranty/"+["2015%20Warranty%20Non-Turbos%20Complete.pdf","2014-Mitsubishi-Warranty-iMiEV.pdf","2016MY%20Warranty%20Booklet-Non-Turbo%20Complete.pdf","2016MY%20Warranty%20Manual%20-%20IMIEV%20Complete.pdf","2017MY%20Warranty%20Non%20Turbo%20Complete.pdf","2017-Mitsubishi-Warranty-iMiEV.pdf","2018MY%20Waranty%20Manual%20Complete.pdf","2018-Mitsubishi-Warranty-Outlander%20PHEV.pdf","2019MY%20Waranty%20Manual%20Complete.pdf","20WM_GAS_Complete.pdf","20WM_PHEV_Complete.pdf","2021-Mitsubishi-Warranty-Outlander-PHEV.pdf","21WM_Warranty.pdf","22WM_Warranty.pdf","22WM_GAS_Eclipse%20Cross%2C%20Outlander%20Sport%2C%20Mirage%2C%20Mirage%20G4.pdf","2023%20Outlander%20PHEV.pdf","2023%20Outlander%20Sport_Eclipse%20Cross_Mirage_Mirage%20G4.pdf","2022-Mitsubishi-Warranty-Outlander.pdf"][i];
    const sport=/^OUTLANDER SPORT\b/.test(s),out=/^OUTLANDER\b/.test(s)&&!sport;
    const electricBook={2014:1,2016:3,2017:5}[y];
    if(kind==="BEV"&&/^I[- ]?MIEV\b/.test(s)&&electricBook)return found({coolEV:[0,240],brakeFluid:[45000,36]},book(electricBook),"specific",
     "These are the brake fluid and motor coolant milestones. Check the guide for heater fluid and high-voltage battery inspections.|此處列出煞車油及摩打冷卻液的更換週期。暖氣系統液體及高壓電池檢查請參閱原廠保養表。|此处列出制动液和电机冷却液的更换周期。暖风系统液体和高压电池检查请参阅厂家保养表。|브레이크액과 모터 냉각수의 정비 시점입니다. 히터용 냉각수와 고전압 배터리 점검은 정비 지침을 확인하세요.");
    if(out&&y===2022&&!kind&&!/PHEV|PLUG.IN/.test(s))return found({oil:[10000,12],rotate:[7500,0],cool:[105000,84,75000,60],beltCheck:[40000,48,10000,12],brakes:[10000,12],brakeLines:[10000,12],boots:[10000,12],atCheck:[10000,12],kit:[0,12],fuelLines:[20000,24],exhaust:[20000,24]},book(17),"specific",
     "If the oil reminder appears earlier, change the oil and filter within two weeks and before another 500 miles. Check the manual for towing and dusty conditions.|如換油提示提早亮起，請在兩星期內及再行駛 500 英里前更換機油和機油濾芯。拖車及多塵路況請參閱手冊。|如换油提醒提前亮起，请在两周内且再行驶 500 英里前更换机油和机油滤芯。拖车和多尘路况请参阅手册。|오일 교환 알림이 먼저 표시되면 2주 이내에, 추가 주행거리가 500마일에 이르기 전에 오일과 필터를 교환하세요. 견인과 먼지가 많은 환경의 정비 기준은 사용 설명서를 확인하세요.");
    const phev=out&&kind==="PHEV";
    const lancer=/^LANCER\b/.test(s)&&y<=2017&&!/EVOLUTION|RALLIART|TURBO/i.test(s+" "+engine);
    const gas=!kind&&!/PHEV|PLUG.IN/.test(s)&&(lancer||sport||out&&y<=2021||/^MIRAGE\b/.test(s)||y>=2018&&/^ECLIPSE CROSS\b/.test(s));
    const i=phev?{2018:7,2020:10,2021:11,2023:15}[y]:gas?{2015:0,2016:2,2017:4,2018:6,2019:8,2020:9,2021:12,2022:14,2023:16}[y]:undefined;
    if(i!==undefined){
     const rules={oil:[7500,6],oilSevere:[3750,3],air:[30000,24],beltCheck:[30000,24],plug:[105000,phev?0:84],cool:[120000,96,90000,72]};
     if(!lancer&&!sport)rules.brakeFluid=[phev&&y===2023?30000:45000,36];
     if(!lancer&&(!phev||y>=2021))rules.rotate=[7500,0];
     return found(rules,book(i),"specific","The plug interval is for iridium plugs. Check the severe-use chart for earlier service, especially on dusty roads. Engine and electric motor coolant have separate schedules.|火嘴週期適用於銥金火嘴。多塵路況等嚴苛環境可能需提早保養，請查閱原廠保養表。引擎與電動摩打的冷卻液週期各異。|火花塞周期适用于铱金火花塞。多尘路况等严苛环境可能需要提前保养，请查阅厂家保养表。发动机与电机的冷却液周期各不相同。|점화 플러그 교환 주기는 이리듐 플러그 기준입니다. 특히 먼지가 많은 도로를 주행한다면 가혹 조건 정비표에서 앞당겨지는 정비 항목을 확인하세요. 엔진 냉각수와 전기 모터 냉각수의 정비 주기는 서로 다릅니다.");
    }
   }
  }
  if(ca&&b==="Suzuki"&&!kind&&y<=2013){
   const pdf=/^SX[- ]?4\b/.test(s)&&y>=2010?"SX4-1":/^KIZASHI\b/.test(s)&&y>=2011?"Kizashi-1":/^GRAND VITARA\b/.test(s)&&y>=2009?"Grand-Vitara":"";
   if(pdf){
    const rules={air:[50000,30],cabin:[50000,30],beltCheck:[50000,30],exhaust:[50000,30],fuelLines:[50000,30],brakeFluid:[100000,60],plug:[100000,60]};
    if(pdf==="Grand-Vitara"){rules.brakes=[25000,15];rules.brakeLines=[25000,15];rules.suspension=[25000,15]}
    return found(rules,"https://www.suzuki.ca/wp-content/uploads/"+pdf+".pdf","specific",
     "For normal use, change engine oil and filter and rotate tires every 12,500 km or 7½ months, whichever comes first. Filter intervals assume paved roads and a fitted cabin filter. Use the severe schedule when applicable.|一般使用下，每 12,500 公里或 7 個半月更換機油及機油濾芯並將輪胎換位，以先到者為準。濾芯週期適用於鋪裝路面及配備冷氣濾芯的車款。嚴苛駕駛請參閱相應保養表。|常规使用时，每 12,500 公里或 7 个半月更换机油和机油滤芯并将轮胎换位，以先到者为准。滤芯周期适用于铺装路面和配有空调滤芯的车型。严苛驾驶请参阅相应保养表。|일반 운행 시에는 12,500km 또는 7.5개월 중 먼저 도달하는 시점마다 엔진 오일과 필터를 교환하고 타이어 위치를 바꾸세요. 필터 주기는 포장도로 주행 및 에어컨 필터 장착 차량 기준입니다. 가혹 조건에 해당하면 해당 정비표를 따르세요.");
   }
  }
  if(c==="MX"&&[2025,2026].includes(y)&&!ev){
   if(b==="Nissan")return general({visit:[10000,6]},"https://www.nissan.com.mx/duenos-nissan.html");
   if(b==="Mitsubishi"&&/^(?:OUTLANDER|XPANDER|L200|MIRAGE G4)\b/.test(s))return general({visit:[10000,6]},"https://www.mitsubishi-motors.mx/propietarios/mantenimiento");
   if(b==="Infiniti"&&y===2025&&/^QX(50|55|60|80)\b/.test(s))return general({visit:/^QX5/.test(s)?[12000,6]:[15000,12]},"https://www.infiniti.mx/content/dam/Infiniti/infinitilatam/IME-Mx/Manuales/2025_manual_beneficios_IME.pdf#page=18",
    "These are the service visits under the 2025 maintenance programme. Check your booklet for work at each visit and for service after the programme ends.|此週期適用於 2025 保養計劃。各次保養項目及計劃結束後的安排，請參閱車主手冊。|此周期适用于 2025 保养计划。各次保养项目和计划结束后的安排，请参阅车主手册。|2025년 정비 프로그램의 방문 주기입니다. 각 방문에 필요한 작업과 프로그램 종료 후의 정비는 정비 수첩을 확인하세요.");
  }

  // Each entry represents a separate OEM model-year lookup. Never fill missing years from neighbours.
  // MB16EC NALLCO, Canadian standard maintenance log, pp. 15–53.
  if(ca&&y===2016&&b==="Nissan"&&!kind&&/^(ALTIMA|MAXIMA|SENTRA|MICRA|VERSA|JUKE|MURANO|PATHFINDER|FRONTIER|ROGUE|QUEST|370Z|NV200)\b/.test(s)&&!/TAXI|HYBRID|DIESEL|E85|FLEX|FFV/i.test(s+" "+engine)){
   const q={oil:[8000,6],brakeFluid:[16000,12],air:[48000,36],cool:[168000,84,120000,60]};
   if(!s.startsWith("370Z")){q.rotate=[8000,6];q.plug=[168000,126]}
   else if(s.includes("NISMO"))q.plug=[96000,72];
   if(/^(ALTIMA|MAXIMA|SENTRA|MICRA|MURANO|PATHFINDER|ROGUE|QUEST)\b/.test(s))q.cabin=[24000,18];
   if(s.startsWith("FRONTIER")&&/^(M\d|Manual)/i.test(r.gear))q.mt=[64000,48];
   return found(q,"https://www.nissan.ca/content/dam/Nissan/Canada/vehicle-brochures/nv-passenger/passenger_maintenance.pdf","specific","These are Nissan Canada’s standard service visits. Check the extra work for severe driving. Coolant timing assumes factory fill followed by the specified blue long-life coolant.|以上依據日產加拿大的標準保養表。嚴苛行車情況需核對額外項目。冷卻液週期以原裝及其後指定的藍色長效冷卻液為準。|以上依据日产加拿大的标准保养表。严苛行驶条件需核对额外项目。冷却液周期以原装及后续指定的蓝色长效冷却液为准。|닛산 캐나다의 일반 정기 점검 일정입니다. 가혹 운행 시 추가 정비 항목을 확인하세요. 냉각수 주기는 출고 시 주입된 냉각수를 사용한 뒤 지정된 청색 장수명 냉각수로 교환하는 경우에 적용됩니다.");
  }
  if((ca||us)&&(b==="Nissan"||b==="Infiniti")&&(!kind||kind==="HEV"||kind==="PHEV")&&!/TAXI|FFV|FLEX|E85|DIESEL/i.test(s+" "+engine)){
   const origins=["https://maintenance-schedules.infiniti.ca","https://maintenance-schedules.infinitiusa.com","https://www.infinitiusa.com","https://maintenance-schedules.nissan.ca","https://www.nissanusa.com","https://maintenance-schedules.nissanusa.com"];
   const tails=["?LocaleID=en_CA&MakeID=68&RegionID=2","?LocaleID=en_CA&MakeID=68&ModelID=6820&RegionID=2&YearID=2009","?LocaleID=en_CA&RegionID=2","?LocaleID=en_CA&MakeID=68&ModelID=23488&YearID=2017","?LocaleID=en_CA&MakeID=68&ModelID=23487&YearID=2017","?LocaleID=en_CA&ModelID=23460&YearID=2025","?LocaleID=en_US&MakeID=68&RegionID=1","?LocaleID=en_US&MakeID=68&ModelID=6639&RegionID=1&YearID=2009","","?LocaleID=en_US&RegionID=1","?LocaleID=en_US&MakeID=68&ModelID=23459&RegionID=1&YearID=2020","?LocaleID=en_US&MakeID=68","?LocaleID=en_US&MakeID=68&ModelID=23486&RegionID=1&YearID=2018","?LocaleID=en_CA&MakeID=67&RegionID=2","?LocaleID=en_CA&MakeID=67","?LocaleID=en_CA&MakeID=67&ModelID=25863&RegionID=2&YearID=2020","?LocaleID=en_CA&MakeID=67&ModelID=33836&RegionID=2&YearID=2025","?LocaleID=en_CA&MakeID=67&ModelID=899&RegionID=2&YearID=2019","?LocaleID=en_CA&MakeID=67&ModelID=899&RegionID=2&YearID=2022","?LocaleID=en_CA&MakeID=67&ModelID=2862&RegionID=2&YearID=2009","?LocaleID=en_CA&MakeID=67&ModelID=2862&RegionID=2&YearID=2012","?LocaleID=en_CA&ModelID=23448&YearID=2019","?LocaleID=en_US&MakeID=67","?LocaleID=en_US&MakeID=67&RegionID=1","?LocaleID=en_US&MakeID=67&ModelID=2656&RegionID=1&YearID=2020","?RegionID=1","?LocaleID=en_US&MakeID=67&ModelID=891&RegionID=1&YearID=2017","?LocaleID=en_US&MakeID=67&ModelID=892&YearID=2020","?LocaleID=en_US&ModelID=892&YearID=2023","?LocaleID=en_US&MakeID=67&ModelID=21505&RegionID=1&YearID=2019","?LocaleID=en_US&MakeID=67&ModelID=22935&RegionID=1&YearID=2019","?LocaleID=en_US&MakeID=67&ModelID=893&RegionID=1&YearID=2018","?LocaleID=en_US&MakeID=67&ModelID=6615&RegionID=1&YearID=2020","?LocaleID=en_US&ModelID=899&YearID=2023","?LocaleID=en_US"];
   const rows={"Ic":{"ex35":{"2008":[0,0,12000,6,6000,3],"2010":[0,0,12000,6,6000,3]},"fx50":{"2009":[0,1,12000,6,6000,3]},"g25":{"2011":[0,0,12000,6,6000,3]},"g35":{"2007":[0,0,12000,6,6000,3]},"g37":{"2011":[0,2,12000,6,6000,3]},"jx35":{"2013":[0,0,12000,6,6000,3]},"q50":{"2015":[0,0,8000,6],"2016":[0,0,8000,6],"2017":[0,0,16000,12],"2018":[0,0,16000,12],"2019":[0,0,16000,12],"2020":[0,0,16000,12],"2023":[0,0,16000,12],"2024":[0,0,16000,12]},"q60":{"2017":[0,3,16000,12],"2018":[0,0,16000,12],"2021":[0,0,16000,12]},"q70":{"2016":[0,0,8000,6]},"qx30":{"2017":[0,0,16000,12],"2018":[0,2,16000,12]},"qx50":{"2019":[0,0,12000,12],"2023":[0,0,12000,12],"2025":[0,0,12000,12]},"qx55":{"2022":[0,0,12000,12]},"qx60":{"2015":[0,2,8000,6],"2018":[0,0,8000,6],"2019":[0,0,8000,6],"2020":[0,0,12000,6,8000,6],"2022":[0,0,16000,12]},"qx70":{"2017":[0,4,8000,6]},"qx80":{"2014":[0,2,8000,6],"2020":[0,0,12000,6,8000,6],"2024":[0,0,12000,6,8000,6],"2025":[0,5,16000,12],"2026":[0,0,16000,12]}},"Iu":{"ex35":{"2008":[1,6,7500,6,3750,3],"2009":[2,7,7500,6,3750,3]},"fx45":{"2008":[1,8,7500,6,3750,3]},"g35":{"2005":[2,9,7500,6,3750,3],"2006":[1,6,7500,6,3750,3],"2007":[2,9,7500,6,3750,3],"2008":[1,8,7500,6,3750,3]},"g37":{"2009":[1,6,7500,6,3750,3]},"m35":{"2009":[1,6,7500,6,3750,3]},"q50":{"2017":[2,9,10000,12],"2018":[2,9,10000,12],"2019":[2,6,10000,12],"2020":[2,10,10000,12],"2021":[2,9,10000,12],"2022":[2,6,10000,12],"2023":[2,9,10000,12],"2024":[1,6,10000,12]},"q60":{"2017":[2,9,10000,12],"2018":[2,9,10000,12],"2019":[2,9,10000,12],"2020":[2,9,10000,12],"2021":[1,9,10000,12],"2022":[1,6,10000,12]},"q70":{"2019":[2,9,5000,6]},"q70l":{"2019":[1,6,5000,6]},"qx30":{"2017":[2,9,10000,12],"2018":[2,6,10000,12]},"qx50":{"2017":[1,9,5000,6],"2019":[1,6,7500,12],"2020":[1,6,7500,12],"2023":[2,6,7500,12],"2024":[2,9,7500,12],"2025":[1,11,7500,12]},"qx55":{"2022":[2,9,7500,12],"2023":[1,6,7500,12],"2024":[2,9,7500,12],"2025":[1,9,7500,12]},"qx56":{"2006":[2,9,7500,6,3750,3],"2008":[2,9,7500,6,3750,3]},"qx60":{"2018":[2,12,5000,6],"2019":[2,11,5000,6],"2020":[2,9,7500,6,5000,6],"2022":[2,9,10000,12],"2025":[1,6,7500,12]},"qx80":{"2018":[1,6,5000,6],"2019":[1,9,5000,6],"2021":[2,9,7500,6,5000,6],"2022":[2,9,7500,6,5000,6],"2023":[2,6,7500,6,5000,6],"2024":[1,6,7500,6,5000,6],"2025":[1,6,10000,12],"2026":[1,6,10000,12]}},"Nc":{"350z":{"2006":[3,13,12000,6,6000,3]},"altima":{"2011":[3,13,12000,6,6000,3],"2012":[3,2,12000,6,6000,3],"2015":[3,2,8000,6],"2016":[3,13,8000,6],"2020":[3,13,16000,12],"2021":[3,13,16000,12],"2024":[3,2,16000,12],"2025":[3,13,16000,12]},"armada":{"2021":[3,2,12000,6,8000,6]},"frontier":{"2005":[3,13,12000,6,6000,3],"2009":[3,13,12000,6,6000,3],"2010":[3,13,12000,6,6000,3],"2022":[3,14,12000,6,8000,6],"2025":[3,13,12000,6,8000,6]},"juke":{"2013":[3,2,12000,6,6000,3],"2016":[3,13,8000,6]},"kicks":{"2020":[3,15,12000,6,8000,6],"2025":[3,2,16000,12]},"kicks-play":{"2025":[3,16,12000,6,8000,6]},"maxima":{"2011":[3,13,12000,6,6000,3],"2020":[3,13,12000,6,8000,6]},"micra":{"2018":[3,2,8000,6]},"murano":{"2012":[3,13,12000,6,6000,3],"2020":[3,13,12000,6,8000,6],"2021":[3,13,12000,6,8000,6],"2025":[3,14,12000,12]},"pathfinder":{"2006":[3,13,12000,6,6000,3],"2013":[3,13,12000,6,6000,3],"2015":[3,13,8000,6],"2020":[3,14,12000,6,8000,6],"2022":[3,13,16000,12],"2025":[3,2,16000,12],"2026":[3,13,16000,12]},"qashqai":{"2017":[3,13,8000,6],"2019":[3,13,8000,6],"2020":[3,2,12000,6,8000,6],"2023":[3,14,12000,6,8000,6]},"rogue":{"2010":[3,13,12000,6,6000,3],"2020":[3,13,12000,6,8000,6],"2021":[3,13,16000,12],"2022":[3,2,16000,12],"2023":[3,2,12000,12],"2024":[3,14,12000,12],"2025":[3,13,12000,12]},"sentra":{"2008":[3,2,12000,6,6000,3],"2011":[3,13,12000,6,6000,3],"2016":[3,13,8000,6],"2017":[3,2,8000,6],"2018":[3,2,8000,6],"2019":[3,17,8000,6],"2022":[3,18,16000,12],"2023":[3,13,16000,12],"2024":[3,13,16000,12],"2025":[3,13,16000,12]},"titan":{"2020":[3,13,12000,6,8000,6]},"versa":{"2008":[3,2,12000,6,6000,3],"2009":[3,19,12000,6,6000,3],"2010":[3,13,12000,6,6000,3],"2011":[3,2,12000,6,6000,3],"2012":[3,20,12000,6,6000,3],"2014":[3,13,8000,6],"2021":[3,13,12000,6,8000,6],"2022":[3,2,12000,6,8000,6],"2023":[3,2,12000,6,8000,6],"2024":[3,13,12000,6,8000,6],"2025":[3,2,12000,6,8000,6]},"versa-note":{"2014":[3,13,8000,6],"2016":[3,13,8000,6],"2019":[3,21,8000,6]},"xterra":{"2010":[3,13,12000,6,6000,3]}},"Nu":{"altima":{"2006":[4,9,7500,6,3750,3],"2018":[4,9,5000,6],"2019":[4,8,10000,12],"2020":[5,22,10000,12],"2021":[5,23,10000,12],"2022":[5,22,10000,12],"2023":[4,9,10000,12],"2024":[4,9,10000,12],"2025":[5,9,10000,12]},"armada":{"2005":[4,9,7500,6,3750,3],"2020":[5,24,7500,6,5000,6],"2022":[5,9,7500,6,5000,6],"2023":[4,9,7500,6,5000,6],"2025":[5,23,10000,12]},"frontier":{"2005":[4,9,7500,6,3750,3],"2006":[5,23,7500,6,3750,3],"2024":[4,9,7500,6,5000,6],"2025":[5,23,7500,6,5000,6]},"kicks":{"2022":[5,9,7500,6,5000,6],"2024":[4,25,7500,6,5000,6],"2025":[5,23,10000,12],"2026":[5,23,10000,12]},"maxima":{"2017":[4,26,5000,6],"2021":[5,9,7500,6,5000,6],"2023":[4,23,7500,6,5000,6]},"murano":{"2020":[5,27,7500,6,5000,6],"2023":[4,28,7500,6,5000,6],"2025":[5,23,7500,12]},"nv1500":{"2019":[4,29,5000,6]},"nv200":{"2017":[5,8,5000,6],"2018":[5,22,5000,6],"2019":[4,30,5000,6]},"pathfinder":{"2005":[4,9,7500,6,3750,3],"2018":[5,31,5000,6],"2020":[4,8,7500,6,5000,6],"2022":[5,9,10000,12],"2023":[4,9,10000,12],"2025":[5,9,10000,12]},"rogue":{"2017":[4,8,5000,6],"2020":[5,32,7500,6,5000,6],"2021":[4,9,10000,12],"2022":[4,9,7500,12],"2023":[4,9,7500,12],"2024":[5,9,7500,12],"2025":[5,14,7500,12]},"rogue-plug-in-hybrid":{"2026":[5,23,7500,6,3750,3]},"rogue-sport":{"2018":[4,9,5000,6]},"sentra":{"2005":[4,9,7500,6,3750,3],"2019":[5,8,5000,6],"2020":[5,8,10000,12],"2021":[4,8,10000,12],"2022":[4,8,10000,12],"2023":[4,33,10000,12],"2024":[4,9,10000,12],"2025":[5,23,10000,12],"2026":[5,23,10000,12]},"titan":{"2020":[4,9,7500,6,5000,6]},"versa":{"2007":[4,9,7500,6,3750,3],"2017":[5,9,5000,6],"2018":[5,8,5000,6],"2021":[4,23,7500,6,5000,6],"2022":[4,9,7500,6,5000,6],"2023":[5,34,7500,6,5000,6],"2024":[4,9,7500,6,5000,6],"2025":[5,9,7500,6,5000,6]},"z":{"2024":[4,23,10000,12],"2025":[5,9,10000,12]}}}[b[0]+(ca?"c":"u")];
   let slug=s.trim().toLowerCase().replace(/\s+/g,"-").replace(/-(?:awd|fwd|4wd|2wd|4x4|4x2|rwd)\b.*$/,"");
   if(kind==="PHEV"&&/^rogue(?:-plug-in-hybrid|-phev)?$/.test(slug))slug="rogue-plug-in-hybrid";
   if(kind==="HEV"&&s.startsWith("Q50"))slug="q50";
   const spec=rows?.[slug]?.[y];
   if(spec&&((!kind&&slug!=="rogue-plug-in-hybrid")||(kind==="HEV"&&slug==="q50"&&[2017,2018].includes(y))||(kind==="PHEV"&&slug==="rogue-plug-in-hybrid"))){
    const [host,tail,d,m,sd,sm]=spec;
    const link=origins[host]+"/maintenance-schedules/"+y+"/"+slug+"/components/engine-oil-and-filter/"+tails[tail];
    const rules={oil:[d,m]};
    if(sd)rules.oilSevere=[sd,sm];
    if(us&&slug==="altima"&&y>=2019&&y<=2024||slug==="rogue"&&(ca?y>=2021&&y<=2023:y===2021)){
     const size=parseFloat(engine);
     if(size===2.5)rules.oil=[ca?16000:10000,12];
     else if(size===(slug==="rogue"?1.5:2))rules.oil=[ca?12000:7500,12];
     else return found({},null,"manual");
    }
    return found(rules,link,"specific","This entry covers the engine oil and filter. Follow an earlier oil reminder and check the full schedule for other work.|此處列出機油及機油濾芯的更換週期。如車輛提早提示，請按提示保養。其他項目請參閱完整保養表。|此处列出机油和机油滤芯的更换周期。如车辆提前提醒，请按提示保养。其他项目请参阅完整保养表。|이 항목은 엔진 오일과 오일 필터에 해당합니다. 오일 교환 알림이 먼저 뜨면 그에 따르고, 그 밖의 작업은 전체 정비표를 확인하세요.");
   }
  }

  if(ca&&b==="Lexus"){
   const v=s.replace(/[\s-]/g,""),six=/\b6 cyl/.test(engine);
   // Canadian generated schedules show either distance or age. Do not infer the other axis from sample dates.
   const id=(
    y===2022&&/^NX350H/.test(v)?2316:
    y===2022&&/^RX450H(?:AWD)?$/.test(v)?2201:
    y===2023&&/^IS300/.test(v)&&r.drive==="AWD"&&six?2381:
    y===2025&&/^RX450H\+/.test(v)?2735:
    y===2015&&/^RX350(?:AWD|4WD|FWD)?$/.test(v)?1320:0
   );
   if(id){
    const chart={"1320":"https://www.lexus.ca/content/lexus/en/maintain-your-lexus/maintenance-schedule.generate.maintenance.series-RX.year-2015.model-BK1BAT.maintenance-id-1320.type-age.count-120.pdf","2201":"https://www.lexus.ca/content/lexus/en/maintain-your-lexus/maintenance-schedule.generate.maintenance.series-RXH.year-2022.model-BGMCAC.maintenance-id-2201.type-milage.count-560.average-1333.pdf","2316":"https://www.lexus.ca/content/lexus/en/maintain-your-lexus/maintenance-schedule.generate.maintenance.series-NXH.year-2022.model-BKCEZC.maintenance-id-2316.type-milage.count-0.average-1000.pdf","2381":"https://www.lexus.ca/content/lexus/en/maintain-your-lexus/maintenance-schedule.generate.maintenance.series-IS.year-2023.model-A81F2T.maintenance-id-2381.type-milage.count-1000.average-1333.pdf","2735":"https://www.lexus.ca/content/lexus/en/maintain-your-lexus/maintenance-schedule.generate.maintenance.series-RXP.year-2025.model-CJMGAC.maintenance-id-2735.type-milage.count-30.average-1333.pdf"};
    const q={visit:[8000,6]};
    if(id===1320)Object.assign(q,{oil:[0,6],cabin:[0,12],air:[0,24],brakeService:[0,24],brakeFluid:[0,24]});
    else{
     q.brakeFluid=[48000,0];
     q.oil=[16000,0];
     if(![2381].includes(id))q.rotate=[8000,0];
     if([2201,2381].includes(id))q.plug=[96000,0];
    }
    return found(q,chart[id],"specific","Use the intervals in the Canadian chart. Its example dates are estimates. Check the other time or distance limit in the manufacturer’s planner. Rotate only compatible wheels and tires.|按加拿大保養表的週期安排，表內日期只屬示例。請在原廠保養計劃核對另一項時間或里數上限。只為規格相容的輪胎及輪圈換位。|按加拿大保养表的周期安排，表内日期仅为示例。请在原厂保养计划中核对另一项时间或里程上限。只对规格相容的轮胎和轮毂进行换位。|캐나다 정비표의 주기를 따르세요. 표의 예시 날짜는 예상치입니다. 주행거리와 기간 중 표시되지 않은 기준은 제조사의 정비 일정 조회에서 확인하세요. 휠과 타이어 규격이 서로 맞을 때만 위치를 교환하세요.");
   }
  }
  // Only editions individually checked against the US warranty and maintenance guides.
  if(us&&["Toyota","Scion","Lexus"].includes(b)&&y>=2005&&y<=2026){
   const yy=String(y).slice(-2),v=s.replace(/[-\s]/g,""),six=/\b6 cyl/.test(engine),four=/\b4 cyl/.test(engine),eight=/\b8 cyl/.test(engine);
   const ph=kind==="PHEV"||/PRIME|PLUGIN|PHEV/.test(v),hv=kind==="HEV"||/HYBRID/.test(s);
   const editions={"S13xD":1,"S13tC":1,"S13iQ":1,"T09Corolla":"09%20Corolla%20SMG%20123138%20Eng%201st%20Print.pdf","T10Corolla":"2010_Corolla_WMG_lr.pdf","T11Corolla":1,"T20CorollaHV":1,"T21CorollaHV":1,"T23CorollaHV":1,"T24CorollaHV":1,"T25CorollaHV":1,"T19CorollaHatchback":1,"T21CorollaHatchback":"T-MMS-21CorollaHB.pdf","T20CorollaHB":1,"T22CorollaHB":1,"T23CorollaHB":1,"T22CorollaCross":1,"T23CorollaCross":1,"T24CorollaCross":1,"T23CorollaCrossHV":1,"T24CorollaCrossHV":1,"T10Camry":"2010_Camry_WMG_0W20_lr.pdf","T11Camry":"2011_Camry_WMG_lr.pdf","T20Camry":1,"T09CamryHV":"09%20Camry%20Hybrid%20SMG%20125060%20Eng%201stPrint.pdf","T10CamryHV":"2010_Camry%20Hybrid_WMG_lr.pdf","T11CamryHV":1,"T14CamryHV":"2014_Toyota_CamryHV_WMG_lr.pdf","T15CamryHV":"2015_Toyota_Camry%20Hybrid_WMG_lr.pdf","T17CamryHV":1,"T18CamryHV":1,"T19CamryHV":1,"T22CamryHV":1,"T23CamryHV":1,"T24CamryHV":1,"T09RAV4":"09%20Rav4%20SMG_166944_EN_2ndprint.pdf","T10RAV4":"2010_RAV4_WMG_lr.pdf","T11RAV4":1,"T17RAV4":1,"T17RAV4HV":1,"T18RAV4HV":1,"T19RAV4HV":1,"T20RAV4HV":1,"T21RAV4HV":1,"T22RAV4HV":1,"T24RAV4HV":1,"T21RAV4Prime":1,"T23RAV4Prime":1,"T08Prius":1,"T09Prius":"09%20Prius%20SMG%20127073%20EN%201st%20Print.pdf","T11Prius":1,"T12Prius":"2012_Toyota_Prius_WMG.pdf","T13Prius":"2013_Toyota_Prius_WMG.pdf","T14Prius":"2014_Toyota_Prius_WMG_lr.pdf","T15Prius":"2015_Toyota_Prius_WMG.pdf","T17Prius":1,"T18Prius":1,"T20Prius":1,"T21Prius":1,"T24Prius":1,"T25Prius":1,"T12PriusC":"2012_Toyota_Prius_C_WMG.pdf","T14PriusC":"2014_Toyota_Prius%20c_WMG_lr.pdf","T15PriusC":"2015_Toyota_Prius%20c_WMG_lr.pdf","T17Priusc":1,"T18Priusc":1,"T19Priusc":1,"T12PriusV":"2012_Toyota_Prius-V_WMG.pdf","T13PriusV":"2013_Toyota_Prius%20v_WMG_lr.pdf","T17PriusV":1,"T12PriusPHV":"2012_Toyota_Prius_PHV_WMG_lr.pdf","T22PriusPHV":1,"T25PriusPHV":1,"T17PriusPrime":1,"T18PriusPrime":1,"T19PriusPrime":1,"T20PriusPrime":1,"T23PriusPrime":1,"T24PriusPrime":1,"T094Runner":"09%204Runner%20SMG%20127072.pdf","T104Runner":"2010_4Runner_WMG_0W20_lr.pdf","T174Runner":1,"T184Runner":1,"T194Runner":1,"T204Runner":1,"T214Runner":1,"T224Runner":1,"T244Runner":1,"T254Runner":1,"T08Highlander":1,"T10Highlander":"2010_Highlander_WMG_lr_7_10.pdf","T12Highlander":"2012_Toyota_Highlander_WMG_lr.pdf","T13Highlander":"2013_Toyota_Highlander_WMG.pdf","T15Highlander":"2015_Toyota_Highlander_WMG.pdf","T16Highlander":1,"T17Highlander":1,"T18Highlander":1,"T19Highlander":1,"T20Highlander":1,"T23Highlander":1,"T25Highlander":1,"T08HighlanderHV":1,"T10HighlanderHV":"2010_Highlander%20Hybrid_WMG_lr.pdf","T12HighlanderHV":"2012_Toyota_HighlanderHybrid_WMG_lr2.pdf","T16HighlanderHV":1,"T17HighlanderHV":1,"T18HighlanderHV":1,"T19HighlanderHV":1,"T20HighlanderHV":1,"T24HighlanderHV":1,"T25HighlanderHV":1,"T24GrandHighlanderHV":1,"T23Crown":1,"T25Crown":1,"T11Avalon":1,"T14Avalon":"2014_Toyota_Avalon_WMG_lr.pdf","T17Avalon":"2017_Toyota_Avalon_WMG_lr.pdf","T18Avalon":1,"T19Avalon":1,"T20Avalon":1,"T15AvalonHV":"2015_Toyota_Avalon%20Hybrid_WMG_lr.pdf","T20AvalonHV":1,"T08Sienna":1,"T10Sienna":"2010_Sienna_WMG_lr.pdf","T11Sienna":1,"T12Sienna":"2012_Toyota_Sienna_WMG_LR2.pdf","T13Sienna":"2013_Toyota_Sienna_WMG.pdf","T14Sienna":"2014_Toyota_Sienna_WMG_lr.pdf","T15Sienna":"2015_Toyota_Sienna_WMG.pdf","T16Sienna":"2016_Toyota_Sienna_WMG.pdf","T17Sienna":1,"T18Sienna":1,"T19Sienna":1,"T20Sienna":1,"T21SiennaHV":1,"T22SiennaHV":1,"T23SiennaHV":1,"T09Venza":"09%20Venza%20WMG%20V1%2011-08%20165903.pdf","T11Venza":1,"T12Venza":"2012_Toyota_Venza_WMG.pdf","T13Venza":"2013_Toyota_Venza_WMG.pdf","T24Venza":1,"T21VenzaHV":1,"T22VenzaHV":1,"T08Tacoma":1,"T09Tacoma":"09%20Tacoma%20SMG%20149507_2nd%20print.pdf","T12Tacoma":"2012_Toyota_Tacoma_WMG.pdf","T13Tacoma":"2013_Toyota_Tacoma_WMG.pdf","T14Tacoma":"2014_Toyota_Tacoma_WMG_lr.pdf","T15Tacoma":"2015_Toyota_Tacoma_WMG.pdf","T16Tacoma":1,"T17Tacoma":1,"T18Tacoma":1,"T19Tacoma":1,"T20Tacoma":1,"T21Tacoma":1,"T22Tacoma":1,"T23Tacoma":1,"T24Tacoma":1,"T24TacomaHV":1,"T25TacomaHV":1,"T08Tundra":1,"T22Tundra":1,"T24Tundra":1,"T25Tundra":1,"T22TundraHV":1,"T23TundraHV":1,"T24TundraHV":1,"T24LandCruiser":1,"T25LandCruiser":1,"T24SequoiaHV":1,"T26SequoiaHV":1,"T22Sequoia":1,"T09Yaris":"09%20Yaris%20SMG%20127067%20EN%201st%20Print.pdf","T10Yaris":"2010_Yaris_WMG_lr.pdf","T12Yaris":"2012_Toyota_Yaris_WMG.pdf","T13Yaris":"2013_Toyota_Yaris_WMG.pdf","T14Yaris":"2014_Toyota_Yaris_WMG_lr.pdf","T15Yaris":"2015_Toyota_Yaris_WMG.pdf","T16Yaris":"T-MMS-Yaris.pdf","T18Yaris":1,"T19Yaris":1,"T08Matrix":1,"T09Matrix":"09%20Matrix%20SMG%20123137%20Eng%201st%20ptg.pdf","T10Matrix":"2010_Matrix_WMG_lr.pdf","T11Matrix":1,"T18CHR":"T-MMS-18C-HR.pdf","T19CHR":1,"T20CHR":1,"T21CHR":1,"T24bZ4X":1,"T23_bZ4X":1,"T22Mirai":1,"T23Mirai":1,"L14RX350":"MY14_Lexus%20RX%20350_WSG_lr.pdf","L16RX350":1,"L17RX350":1,"L18RX350":1,"L19RX350":1,"L20RX350":1,"L21RX350":1,"L22RX350":1,"L23RX350":1,"L24RX350":1,"L22RX450h":1,"L24RX450h":1,"L23RX350H":1,"L24RX500H":1,"L15CT200H":1,"L15RC350":1,"L16IS300350":1,"L18IS300350":"L-MMS-18IS300AWDIS350.pdf","L21IS300350":1,"L18IS300":1,"L19IS300":1,"L22IS300":1,"L17NX200T":"L-MMS-17NX20TH.pdf","L19NX300":1,"L20NX300":1,"L21NX300":1,"L22NX350h":1,"L23NX350H":1,"L24NX450h":1,"L24NX250NX350":1,"L19UX250h":1,"L22UX200":1,"L18ES350":1,"L19ES350":1,"L20ES350":1,"L21ES350":1,"L23ES350":1,"L24ES250ES350":1,"L21ES300h":1,"L23ES300H":"L-MMS-23ES300h.pdf","L22GX460":1,"L23GX460":1,"L22LX600":1,"L23X600":1,"L23RZ450e":1,"L18LC500H":1,"S10tC":"2010_Scion_tC_WMG_lr.pdf","S11tC":"2011_Scion_tC_WMG.pdf","S12tC":"2012_Scion_tC_WMG.pdf","S16tC":1,"S10xB":"2010_Scion_xB_WMG_lr.pdf","S11xB":"2011_Scion_xB_WMG_lr.pdf","S12xB":"2012_Scion_%20xB_WMG.pdf","S13xB":1,"S14xB":"2014_Scion_xB_WMG_lr.pdf","S15XB":"2015_Scion_xB_WMG_lr.pdf","S10xD":"2010_Scion_xD_WMG_0W20_lr.pdf","S11xD":"2011_Scion_xD_WMG.pdf","S14xD":"2014_Scion_xD_WMG_lr.pdf","S12iQ":"2012_Scion_iQ_WMG.pdf","S14iQ":"2014_Scion_iQ_WMG_lr.pdf","S15IQ":"2015_Scion_iQ_WMG.pdf","S16iM":1,"S07tC":"T-MMS-07SCIONtC/tc_maintenanceguide_07.pdf","S08tC":"T-MMS-08SCIONtC/T-MMS-08SCIONtC_0001.pdf","S08xD":"T-MMS-08SCIONxD/T-MMS-08SCIONxD_0001.pdf","S09tC":"T-MMS-09SCIONtC/09%20Scion%20tC%20SMG%20143460%202ndPrint%20Eng.pdf","S09xB":"T-MMS-09SCIONxB/09%20Scion%20xB%20SMG%20125249%20EN%201st%20Print.pdf","T05All":"05ToyAllMS_MS0018/51n1smt.pdf","T05Prius":"05ToyAllMS_MS0012/51w1smt.pdf","S05All":"05ToyAllMS_MS0015/5142smt.pdf","T06RAV4":"06ToyALLMS_MS0005/61v1smt.pdf","T06Corolla":"06ToyALLMS_MS0008/61e1smt.pdf","T06Camry":"06ToyALLMS_MS0007/61k1smt.pdf","T06Highlander":"06ToyALLMS_MS0009/61u2smt.pdf","T06HighlanderHV":"06ToyALLMS_MS0018/61u3smt.pdf","T06Tundra":"06ToyALLMS_MS0017/6111smt.pdf","T07Tacoma":"07ToyMS_MS0004/07ToyMS_MS0004.pdf","T07Prius":"07ToyMS_MS0003/07ToyMS_MS0003.pdf","T07Matrix":"07ToyMS_MS0020/07ToyMS_MS0020.pdf","T07RAV4":"07ToyMS_MS0014/07ToyMS_MS0014.pdf","T07Corolla":"07ToyMS_MS0019f/07ToyMS_MS0019f.pdf","T07Camry":"07ToyMS_MS0005f/07ToyMS_MS0005f.pdf","T074Runner":"07ToyMS_MS0016/07ToyMS_MS0016.pdf","T07Highlander":"07ToyMS_MS0012/07ToyMS_MS0012.pdf","T07Sienna":"07ToyMS_MS0017/07ToyMS_MS0017.pdf"};
   const sourced=(k,q,emissions=false)=>{
    const file=editions[k],alt=file!==1&&file.split("/"),dir=alt&&alt.length===2?alt[0]:k[0]+"-MMS-"+k.slice(1);
    if(emissions)delete q.plug;
    return found(q,"https://assets.sia.toyota.com/publications/en/omms-s/"+dir+"/pdf/"+(alt?alt.at(-1):dir+".pdf"),"specific",
     "Use the US guide for your engine and equipment. Check its special driving conditions for extra work or shorter intervals. Only rotate tires if the wheels and tires can swap positions.|請按引擎和配備查閱美國版手冊，核對特殊行車情況所需的額外保養或較短週期。輪圈及輪胎規格容許才可換位。|请按发动机和配置查阅美国版手册，核对特殊行驶条件下的额外保养或较短周期。轮毂和轮胎规格允许时才可换位。|엔진과 장착 사양에 맞는 미국용 정비 지침을 따르세요. 특수 운행 조건에 따른 추가 작업이나 주기 단축 여부를 확인하세요. 휠과 타이어를 서로 바꿔 장착할 수 있을 때만 위치를 교환하세요.",{emissions});
   };
   const standard=(short=false)=>({
    oil:short?[5000,6]:[10000,12],...(short?{}:{oilSevere:[5000,6]}),
    rotate:[5000,6],air:[30000,36],cabin:[30000,36],plug:[120000,144],cool:[100000,120,50000,60]
   });
   if(b==="Lexus"){
    const part=s.match(/^([A-Z]{2})\s*(\d{3})([HTE]?)(\+?)(L?)(?:\s|$)/);
    if(part){
     const m=part[1]+part[2]+part[3],plus=!!part[4]||ph;
     const suffix=({
      RX350:"RX350",RX450H:(y===2024)===plus?"RX450h":"",RX350H:"RX350H",RX500H:"RX500H",CT200H:"CT200H",RC350:"RC350",
      IS300:six&&r.drive==="AWD"?"IS300350":four&&r.drive!=="AWD"?"IS300":"",IS350:"IS300350",
      NX200T:"NX200T",NX300:"NX300",NX350H:y===2022?"NX350h":"NX350H",NX450H:plus?"NX450h":"",NX250:"NX250NX350",NX350:"NX250NX350",
      UX250H:"UX250h",UX200:"UX200",ES350:y===2024?"ES250ES350":"ES350",ES250:y===2024?"ES250ES350":y===2023?"ES350":"",
      ES300H:y===2021?"ES300h":"ES300H",GX460:"GX460",LX600:y===2023?"X600":"LX600",RZ450E:"RZ450e",LC500H:"LC500H"
     })[m];
     const k="L"+yy+suffix;
     if(editions[k]){
      const q=standard();
      q.brakeFluid=[30000,36];
      if(m==="RZ450E")return sourced(k,{visit:[5000,6],brakeFluid:q.brakeFluid,cabin:[30000,36]});
      if(!/^(GX|LX|CT)/.test(m)&&k!=="L14RX350")q.cabin=[10000,12];
      if(/^(IS|RC|LC)/.test(m))delete q.rotate;
      if(m.endsWith("H"))q.inverter=[150000,180,50000,60];
      if(/^(NX200T|NX300|RX500H|LX600)$/.test(m)||m==="RX350"&&y>=2023||suffix==="IS300")q.plug=[40000,48];
      else if(/^(IS|RC|LC)/.test(m)||m==="RX350"&&y>=2016||m==="RX350H"||m==="RX450H"&&!plus||m==="ES350"&&y>=2020)q.plug=[60000,72];
      if(m==="ES250"||k==="L19ES350"||m==="NX350")delete q.plug;
      return sourced(k,q);
     }
    }
   }else if(!ev&&!ph&&!hv&&(b==="Scion"||/^SCION\b/.test(s))&&y<=2016){
    const m=v.replace(/^SCION/,"").match(/^(XA|XB|XD|TC|IQ|IM)$/)?.[1];
    const suffix=({XB:y===2015?"XB":"xB",XD:"xD",TC:"tC",IQ:y===2015?"IQ":"iQ",IM:"iM"})[m];
    const k=y<=2006&&["XA","XB","TC"].includes(m)?"S05All":"S"+yy+suffix;
    if(editions[k]){
     const q=standard(y<2010||m==="XB"||m==="TC"&&y===2010);
     if(y<=2006&&m!=="TC")q.plug=[30000,36];
     if(!(m==="XB"&&y>=2009||m==="TC"&&[2009,2010,2016].includes(y)||m==="IM"))delete q.cabin;
     return sourced(k,q);
    }
   }else if(b==="Toyota"){
    const hy=ph||hv||/^(PRIUS|CROWN)/.test(v)||y>=2021&&/^(SIENNA|VENZA)/.test(v)||y>=2023&&/^(SEQUOIA|LANDCRUISER)/.test(v);
    const m=/^(?:COROLLA)?MATRIX/.test(v)?"Matrix":/^COROLLA/.test(v)?/GR|IM\b/.test(s)?"":v.includes("CROSS")?"CorollaCross":v.includes("HATCH")?[2019,2021].includes(y)?"CorollaHatchback":"CorollaHB":"Corolla":
     /^CAMRY/.test(v)&&!v.includes("SOLARA")?"Camry":/^RAV4/.test(v)?"RAV4":/^PRIUS/.test(v)?ph?([2012,2022,2025].includes(y)?"PriusPHV":"PriusPrime"):/^PRIUS C\b/.test(s)?(y<2016?"PriusC":"Priusc"):/^PRIUS V\b/.test(s)?"PriusV":"Prius":
     /^YARIS/.test(v)?(/IA\b|SEDAN/.test(s)||y===2019&&!/HATCH|LIFTBACK/.test(s)?"":"Yaris"):
     /^BZ4X/.test(v)?(y===2023?"_bZ4X":"bZ4X"):
     ["4Runner","Highlander","GrandHighlander","Crown","Avalon","Sienna","Venza","Tacoma","Tundra","LandCruiser","Sequoia","CHR","Mirai","Echo","MR2","Solara"].find(n=>v.startsWith(n.toUpperCase()))||(/^CAMRYSOLARA/.test(v)?"Solara":"");
    const dual=["Corolla","CorollaCross","Camry","RAV4","Highlander","GrandHighlander","Avalon","Sienna","Tacoma","Tundra","Sequoia"].includes(m)||m==="Venza"&&y!==2024;
    const k=y===2005&&!hy&&["Camry","Corolla","RAV4","4Runner","Highlander","Matrix","MR2","Sienna","Solara","Echo","Tacoma","Tundra","Sequoia","LandCruiser"].includes(m)?"T05All":"T"+yy+m+(m==="RAV4"&&ph?"Prime":hy&&dual?"HV":"");
    if(editions[k]&&/^(?:_?bZ4X|Mirai)$/.test(m))return sourced(k,{visit:[5000,6],rotate:[5000,6],cabin:m==="Mirai"?[10000,12]:[30000,36]});
    if(editions[k]&&!ev&&!(m==="4Runner"&&hy)&&(!ph||m==="RAV4"||m.startsWith("Prius"))){
     const legacy=y<=2009||m==="Yaris"||m==="RAV4"&&y<=2011||m==="Tacoma"&&y<=2015||m==="Avalon"&&y===2011||m==="Highlander"&&(y===2010||[2012,2013].includes(y)&&!hy&&four)||m==="Venza"&&(y<=2011||y===2012&&four)||m==="Sienna"&&y===2010||m==="4Runner"&&y===2010&&four||m==="Camry"&&y<=2011&&(six||hy)||["Corolla","Matrix"].includes(m)&&(y===2010||y===2011&&/2\.4 L/.test(engine));
     const q=standard(legacy);
     if(hy&&y>=2011)q.inverter=[150000,180,50000,60];
     if(m==="MR2")delete q.rotate;
     if(m==="Tacoma"&&y<=2023||["Corolla","Matrix"].includes(m)&&y<=2008)q.cabin=[20000,24];
     if(m==="Prius"&&y>=2011&&y<=2015)q.cabin=[15000,18];
     if(["Camry","Avalon"].includes(m)&&y>=2017||m==="Highlander"&&[2018,2019].includes(y)||m==="Crown")q.cabin=[10000,12];
     if(m==="Yaris"&&y<2013||["Echo","MR2"].includes(m)||m==="Camry"&&[2006,2007].includes(y)||m==="Prius"&&y===2007||y===2005&&!["Camry","Solara","Corolla","Matrix","Prius"].includes(m))delete q.cabin;
     if(m==="Echo"||six&&(m==="Tacoma"&&y<=2015||m==="Tundra"&&y<=2008||m==="4Runner"&&y<=2009))q.plug=[30000,36];
     if(m==="Tacoma"&&y>=2016&&six||m==="Camry"&&y===2020&&six||m==="Highlander"&&y>=2017&&six||m==="Sienna"&&y>=2017&&!hy||m==="Avalon"&&y>=2019&&!hy)q.plug=[60000,72];
     if(m==="Tacoma"&&y>=2024||m==="Tundra"&&y>=2022||m==="Sequoia"&&hy||m==="LandCruiser"&&y>=2024||m==="4Runner"&&y===2025||m==="Highlander"&&y===2025&&!hy||["Crown","GrandHighlander"].includes(m)&&/2\.4 L/.test(engine))q.plug=[40000,48];
     if(y===2005&&(m==="Sienna"||["Camry","Solara","Highlander"].includes(m)&&six||["Tundra","4Runner","Sequoia","LandCruiser"].includes(m)&&eight))q.timingBelt=[90000,108];
     if(["T10RAV4","T23Highlander","T22SiennaHV","T23SiennaHV","T06Camry","T07Camry"].includes(k))delete q.plug;
     if(["T17RAV4","T13Venza"].includes(k))delete q.cool;
     if(k==="T22SiennaHV"){delete q.air;delete q.cabin;delete q.inverter}
     if(k==="T20Camry"||m==="Tacoma"&&y>=2018&&y<=2021)delete q.air;
     if(/^(?:Crown|GrandHighlander)$/.test(m)&&!/2\.[45] L/.test(engine))delete q.plug;
     if(y>=2025)for(const id of ["air","cabin","plug"])if(q[id])q[id][1]=0;
     const emissions=m==="Camry"&&(hy&&y<=2015||four&&[2005,2010,2011].includes(y))||["Prius","PriusPrime","PriusPHV"].includes(m)&&y<=2022;
     return sourced(k,q,emissions);
    }
   }
  }
  // Each key links to the US schedule in that model year's owner manual.
  if(us&&b==="Mazda"&&kind!=="Diesel"&&!/DIESEL|HYDROGEN/.test(s)){
   const v=s.replace(/^MAZDA\s*(?=\d|CX|MX|RX)/,"").replace(/^(MAZDA)?SPEED\s*-?\s*/,"MAZDASPEED");
   let m=v.match(/^(CX-?(?:3|5|7|9|30|50|70|90)|[2356]|RX-?8|MX-?5|MX-?30|MPV|TRIBUTE|MAZDASPEED[36]|B[234]\d00)\b/)?.[0];
   if(m){
    m=m.replace(/^([CMR]X)-?/,"$1-").replace(/^B\d+$/,"B-SERIES");
    const mx30=m==="MX-30",large=m==="CX-70"||m==="CX-90",hyb=kind==="HEV"||s.includes("HYBRID");
    const spec=large?/3\.3 L/.test(engine)?"-M":/2\.5 L/.test(engine)?"-P":"?":m==="CX-50"&&hyb?"-H":"";
    const base=["https://www.mazda.ca/en/digital-owners-manual/","https://www.mazdausa.com/static/manuals/","https://www.mazda.ca/globalassets/mazda-canada/en/pdf/manuals/vehicles/"];
    const books={
   "CX-9-2021":[36,"https://www.mazdausa.com/static/manuals/2021/cx-9/contents/07020301.html"],
   "CX-5-2018":[35,"https://www.mazdausa.com/siteassets/global-resources/vehicle-resources/owner-manuals/2018/cx-5/2018-cx-5-scheduled-maintenance.pdf#page=2"],
   "CX-3-2017":[11,"https://www.mazdausa.com/siteassets/pdf/owners-optimized/2017/cx3/2017-cx-3-scheduled-maintenance.pdf#page=2"],
   "CX-9-2017":[36,"https://www.mazdausa.com/siteassets/pdf/owners-optimized/2017/cx9/2017-cx-9-scheduled-maintenance.pdf#page=2"],
   "3-2017":[35,"https://www.mazdausa.com/siteassets/pdf/owners-optimized/2017/mazda3-5door/2017-mazda3-scheduled-maintenance.pdf#page=4"],
   "CX-5-2016":[11,"https://www.mazdausa.com/siteassets/pdf/owners-optimized/2016/cx5/2016-cx-5-owners-manual.pdf#page=437"],
   "6-2016":[11,"https://www.mazdausa.com/siteassets/pdf/owners-optimized/2016/mzd6/2016-mazda6-maintenance-schedule.pdf#page=4"],
   "6-2014":[11,"https://www.mazdausa.com/siteassets/pdf/owners-optimized/2014/mzd6/2014-mazda6-owners-manual.pdf#page=397"],
   "6-2013":[11,"https://www.mazdausa.com/siteassets/pdf/owners-optimized/2013/mzd6/2013-mazda6-owners-manual.pdf#page=402"],
   "CX-9-2012":[34,"https://www.mazdausa.com/siteassets/pdf/owners-optimized/2012/cx9/2012-cx-9-owners-manual.pdf#page=486"],
   "CX-9-2011":[34,"https://www.mazdausa.com/siteassets/pdf/owners-optimized/2011/cx9/2011-cx-9-owners-manual.pdf#page=484"],
   "CX-5-2027":[0,base[1]+"2027/cx-5/contents/8452589067.html"],
   "3-2027":[1,base[1]+"2027/mazda3/contents/8092941835.html"],
   "CX-30-2026":[1,base[0]+"2026/cx-30/contents/4802679435.html"],
   "CX-5-2026":[0,base[0]+"2026/cx-5/contents/3815020043.html"],
   "CX-70-2026-M":[2,base[0]+"2026/cx-70-mhev/contents/1654955531.html"],
   "CX-70-2026-P":[3,base[0]+"2026/cx-70-phev/contents/2574186123.html"],
   "CX-90-2026-M":[2,base[0]+"2026/cx-90-mhev/contents/69031000.html"],
   "CX-90-2026-P":[3,base[0]+"2026/cx-90-phev/contents/2219037707.html"],
   "3-2026":[1,base[1]+"2026/mazda3/contents/69031000.html"],
   "MX-5-2026":[4,base[1]+"2026/mx-5/contents/4367349643.html"],
   "CX-30-2025":[1,base[0]+"2025/cx-30/contents/69031000.html"],
   "CX-5-2025":[5,base[1]+"2025/cx-5/contents/07020202.html"],
   "CX-50-2025":[1,base[1]+"2025/cx-50/contents/69031000.html"],
   "CX-50-2025-H":[6,base[0]+"2025/cx-50/contents/69031000.html"],
   "CX-70-2025-M":[2,"https://www.mazdausa.com/siteassets/global-resources/vehicle-resources/owner-manuals/2025/cx-70/2025-cx-70-schedule-maintenance.pdf"],
   "CX-70-2025-P":[3,base[0]+"2025/cx-70-phev/contents/69031000.html"],
   "CX-90-2025-M":[2,base[0]+"2025/cx-90-inline6/contents/69031000.html"],
   "CX-90-2025-P":[3,base[1]+"2025/cx-90-phev/contents/69031000.html"],
   "3-2025":[1,base[0]+"2025/mazda3/contents/69031000.html"],
   "3 SPORT-2025":[1,base[0]+"2025/mazda3-sport/contents/69031000.html"],
   "MX-5-2025":[7,base[1]+"2025/mx-5/contents/69031000.html"],
   "CX-30-2024":[1,base[0]+"2024/cx-30/contents/69031000.html"],
   "CX-5-2024":[8,base[0]+"2024/cx-5/contents/07020202.html"],
   "CX-50-2024":[1,base[0]+"2024/cx-50/contents/07020601.html"],
   "CX-90-2024-M":[2,base[0]+"2024/cx-90-inline6/contents/69031000.html"],
   "CX-90-2024-P":[3,base[0]+"2024/cx-90-phev/contents/69031000.html"],
   "3-2024":[1,base[0]+"2024/mazda3/contents/69031000.html"],
   "3 SPORT-2024":[1,base[0]+"2024/mazda3-sport/contents/69031000.html"],
   "MX-30-2024":[9,base[0]+"2024/mx-30/contents/07020601.html"],
   "MX-5-2024":[7,base[0]+"2024/mx-5/contents/69031000.html"],
   "CX-30-2023":[1,base[0]+"2023/cx-30/contents/07020601.html"],
   "CX-5-2023":[7,base[0]+"2023/cx-5/contents/07020201.html"],
   "CX-50-2023":[1,base[0]+"2023/cx-50/contents/07020601.html"],
   "CX-9-2023":[10,base[0]+"2023/cx-9/contents/07020202.html"],
   "3-2023":[1,base[0]+"2023/mazda3/contents/07020601.html"],
   "MX-30-2023":[9,base[0]+"2023/mx-30/contents/07020601.html"],
   "MX-5-2023":[7,base[2]+"mx-5/mx-5_2023my_8le7ea22k_edition1_web.pdf#page=302"],
   "CX-3-2022":[11,base[0]+"2022/cx-3/contents/07020202.html"],
   "CX-30-2022":[1,base[0]+"2022/cx-30/contents/07020601.html"],
   "CX-5-2022":[7,base[0]+"2022/cx-5/contents/07020201.html"],
   "CX-9-2022":[12,base[0]+"2022/cx-9/contents/07020201.html"],
   "3-2022":[1,base[0]+"2022/mazda3/contents/07020601.html"],
   "MX-30-2022":[9,base[0]+"2022/mx-30/contents/07020601.html"],
   "MX-5-2022":[13,base[0]+"2022/mx-5/contents/07020202.html"],
   "CX-3-2021":[11,base[2]+"cx-3/2021_cx-3_manual_en_optimized.pdf#page=379"],
   "CX-30-2021":[1,base[0]+"2021/cx-30/contents/07020601.html"],
   "CX-5-2021":[7,base[0]+"2021/cx-5/contents/07020201.html"],
   "3-2021":[1,base[0]+"2021/mazda3/contents/07020601.html"],
   "6-2021":[7,base[2]+"mazda6/2021_mazda6_manual_en_optimized.pdf#page=443"],
   "MX-5-2021":[7,base[2]+"mx-5/2021_mx-5_manual_en_optimized.pdf#page=302"],
   "CX-3-2020":[7,base[2]+"cx-3/2020_cx-3_manual_en_optimized.pdf#page=432"],
   "CX-30-2020":[1,base[0]+"2020/cx-30/contents/07020601.html"],
   "CX-5-2020":[8,base[0]+"2020/cx-5/contents/07020202.html"],
   "CX-9-2020":[12,"https://www.mazdausa.com/siteassets/global-resources/vehicle-resources/owner-manuals/2020/cx-9/2020-cx9-scheduled-maintenance.pdf#page=5"],
   "3-2020":[1,base[0]+"2020/mazda3/contents/07020601.html"],
   "6-2020":[13,base[0]+"2020/mazda6/contents/07020202.html"],
   "MX-5-2020":[7,base[1]+"2020/mx5/contents/07020202.html"],
   "CX-3-2019":[7,base[2]+"cx-3/2019_cx-3_manual_en_optimized.pdf#page=426"],
   "CX-5-2019":[7,base[0]+"2019/cx-5/contents/07020201.html"],
   "CX-9-2019":[12,base[0]+"2019/cx-9/contents/07020201.html"],
   "3-2019":[1,base[0]+"2019/mazda3/contents/07020601.html"],
   "6-2019":[7,base[0]+"2019/mazda6/contents/07020201.html"],
   "MX-5-2019":[13,base[0]+"2019/mx-5/contents/07020202.html"],
   "CX-3-2018":[14,base[0]+"2018/cx-3/contents/07020201.html"],
   "CX-9-2018":[15,base[0]+"2018/cx-9/contents/07020201.html"],
   "3-2018":[14,base[0]+"2018/mazda3/contents/07020201.html"],
   "6-2018":[7,base[2]+"mazda6/2018_mazda6_manual_en_optimized.pdf#page=470"],
   "MX-5-2018":[4,base[1]+"2018/mx5/contents/07020202.html"],
   "CX-5-2017":[16,base[0]+"2017/cx-5/contents/07020202.html"],
   "5-2017":[11,base[2]+"mazda5/2017_mazda5_manual_en_optimized.pdf#page=339"],
   "6-2017":[14,base[2]+"mazda6/2017_mazda6_manual_en_optimized.pdf#page=390"],
   "MX-5-2017":[17,base[2]+"mx-5/2017_mx-5_manual_en_optimized.pdf#page=364"],
   "CX-3-2016":[17,base[2]+"cx-3/2016_cx-3_manual_en_optimized.pdf#page=403"],
   "CX-9-2016":[18,base[2]+"cx-9/2016_cx-9_manual_en_optimized.pdf#page=422"],
   "3-2016":[17,base[2]+"mazda3/2016_mazda3_manual_en_optimized.pdf#page=415"],
   "5-2016":[11,base[2]+"mazda5/2016_mazda5_manual_en_optimized.pdf#page=337"],
   "MX-5-2016":[17,base[2]+"mx-5/2016_mx-5_manual_en_optimized.pdf#page=349"],
   "CX-5-2015":[19,base[2]+"cx-5/2015_cx-5_manual_en_optimized.pdf#page=368"],
   "CX-9-2015":[20,base[2]+"cx-9/2015_cx-9_manual_en_optimized.pdf#page=483"],
   "3-2015":[21,base[2]+"mazda3/2015_mazda3_manual_en_optimized.pdf#page=411"],
   "5-2015":[19,base[2]+"mazda5/2015_mazda5_manual_en_optimized.pdf#page=339"],
   "6-2015":[19,base[2]+"mazda6/2015_mazda6_manual_en_optimized.pdf#page=401"],
   "MX-5-2015":[22,base[2]+"mx-5/2015_mx-5_manual_en_optimized.pdf#page=333"],
   "CX-5-2014":[19,base[2]+"cx-5/2014_cx-5_manual_en_optimized.pdf#page=368"],
   "CX-9-2014":[20,base[2]+"cx-9/2014_cx-9_manual_en_optimized.pdf#page=482"],
   "2-2014":[19,base[2]+"mazda2/2014_mazda2_manual_en_optimized.pdf#page=252"],
   "3-2014":[21,base[2]+"mazda3/2014_mazda3_manual_en_optimized.pdf#page=408"],
   "5-2014":[19,base[2]+"mazda5/2014_mazda5_manual_en_optimized.pdf#page=338"],
   "MX-5-2014":[22,base[2]+"mx-5/2014_mx-5_manual_en_optimized.pdf#page=338"],
   "CX-5-2013":[19,base[2]+"cx-5/2013_cx-5_manual_en_optimized.pdf#page=322"],
   "CX-9-2013":[20,base[2]+"cx-9/2013_cx-9_manual_en_optimized.pdf#page=474"],
   "2-2013":[19,base[2]+"mazda2/2013_mazda2_manual_en_optimized.pdf#page=253"],
   "3-2013":[19,base[2]+"mazda3/2013_mazda3_manual_en_optimized.pdf#page=472"],
   "5-2013":[19,base[2]+"mazda5/2013_mazda5_manual_en_optimized.pdf#page=337"],
   "MAZDASPEED3-2013":[19,base[2]+"mazdaspeed3/2013_mazdaspeed3_manual_en_optimized.pdf#page=472"],
   "MX-5-2013":[22,base[2]+"mx-5/2013_mx-5_manual_en_optimized.pdf#page=335"],
   "CX-7-2012":[19,base[2]+"cx-7/2012_cx-7_manual_en_optimized.pdf#page=399"],
   "2-2012":[19,base[2]+"mazda2/2012_mazda2_manual_en_optimized.pdf#page=241"],
   "3-2012":[19,base[2]+"mazda3/2012_mazda3_manual_en_optimized.pdf#page=389"],
   "5-2012":[19,base[2]+"mazda5/2012_mazda5_manual_en_optimized.pdf#page=325"],
   "6-2012":[19,base[2]+"mazda6/2012_mazda6_manual_en_optimized.pdf#page=405"],
   "MX-5-2012":[22,base[2]+"mx-5/2012_mx-5_manual_en_optimized.pdf#page=343"],
   "CX-7-2011":[19,base[2]+"cx-7/2011_cx-7_manual_en_optimized.pdf#page=399"],
   "2-2011":[19,base[2]+"mazda2/2011_mazda2_manual_en_optimized.pdf#page=239"],
   "3-2011":[19,base[2]+"mazda3/2011_mazda3_manual_en_optimized.pdf#page=379"],
   "6-2011":[19,base[2]+"mazda6/2011_mazda6_manual_en_optimized.pdf#page=406"],
   "MAZDASPEED3-2011":[19,base[2]+"mazdaspeed3/2011_mazdaspeed3_manual_en_optimized.pdf#page=379"],
   "MX-5-2011":[22,base[2]+"mx-5/2011_mx-5_manual_en_optimized.pdf#page=339"],
   "RX-8-2011":[23,base[2]+"rx-8/2011_rx-8_manual_en_optimized.pdf#page=339"],
   "TRIBUTE-2011":[24,base[2]+"tribute/2011_tribute_manual_en_optimized.pdf#page=267"],
   "B-SERIES-2010":[25,base[2]+"b-series/2010_b-series_manual_en_optimized.pdf#page=239"],
   "CX-7-2010":[19,base[2]+"cx-7/2010_cx-7_manual_en_optimized.pdf#page=388"],
   "CX-9-2010":[20,base[2]+"cx-9/2010_cx-9_manual_en_optimized.pdf#page=466"],
   "3-2010":[19,base[2]+"mazda3/2010_mazda3_manual_en_optimized.pdf#page=368"],
   "5-2010":[19,base[2]+"mazda5/2010_mazda5_manual_en_optimized.pdf#page=274"],
   "6-2010":[19,base[2]+"mazda6/2010_mazda6_manual_en_optimized.pdf#page=402"],
   "MAZDASPEED3-2010":[19,"https://www.mazdausa.com/siteassets/pdf/owners-optimized/2010/mazdaspeed3/2010-mazdaspeed3-maintenance-schedule.pdf#page=4"],
   "MX-5-2010":[22,base[2]+"mx-5/2010_mx-5_manual_en_optimized.pdf#page=334"],
   "RX-8-2010":[23,base[2]+"rx-8/2010_rx-8_manual_en_optimized.pdf#page=333"],
   "TRIBUTE-2010":[24,base[2]+"tribute/2010_tribute_manual_en_optimized.pdf#page=271"],
   "B-SERIES-2009":[25,base[2]+"b-series/2009_b-series_manual_en_optimized.pdf#page=228"],
   "CX-7-2009":[19,base[2]+"cx-7/2009_cx-7_manual_en_optimized.pdf#page=342"],
   "CX-9-2009":[20,base[2]+"cx-9/2009_cx-9_manual_en_optimized.pdf#page=420"],
   "3-2009":[19,base[2]+"mazda3/2009_mazda3_manual_en_optimized.pdf#page=292"],
   "5-2009":[19,base[2]+"mazda5/2009_mazda5_manual_en_optimized.pdf#page=268"],
   "6-2009":[19,base[2]+"mazda6/2009_mazda6_manual_en_optimized.pdf#page=348"],
   "MAZDASPEED3-2009":[19,base[2]+"mazdaspeed3/2009_mazdaspeed3_manual_en_optimized.pdf#page=292"],
   "MX-5-2009":[22,base[2]+"mx-5/2009_mx-5_manual_en_optimized.pdf#page=332"],
   "RX-8-2009":[23,base[2]+"rx-8/2009_rx-8_manual_en_optimized.pdf#page=328"],
   "TRIBUTE-2009":[24,base[2]+"tribute/2009_tribute_manual_en_optimized.pdf#page=256"],
   "B-SERIES-2008":[25,base[2]+"b-series/2008_b-series_manual_en_optimized.pdf#page=213"],
   "CX-7-2008":[19,base[2]+"cx-7/2008_cx-7_manual_en_optimized.pdf#page=298"],
   "CX-9-2008":[20,"https://www.mazdausa.com/siteassets/global-resources/vehicle-resources/owner-manuals/2008/cx-9/2008-cx-9-schedule-maintenance.pdf#page=4"],
   "3-2008":[19,base[2]+"mazda3-sport/2008_mazda3_manual_en_optimized.pdf#page=274"],
   "5-2008":[19,base[2]+"mazda5/2008_mazda5_manual_en_optimized.pdf#page=268"],
   "6-2008":[26,"https://www.mazdausa.com/siteassets/pdf/owners-optimized/2008/mzd6/2008-mazda6-maintenance-schedule.pdf#page=4"],
   "MX-5-2008":[22,base[2]+"mx-5/2008_mx-5_manual_en_optimized.pdf#page=288"],
   "RX-8-2008":[23,base[2]+"rx-8/2008_rx-8_manual_en_optimized.pdf#page=276"],
   "TRIBUTE-2008":[27,base[2]+"tribute/2008_tribute_manual_en_optimized.pdf#page=235"],
   "B-SERIES-2007":[25,base[2]+"b-series/2007_b-series_manual_en_optimized.pdf#page=208"],
   "CX-7-2007":[19,base[2]+"cx-7/2007_cx-7_manual_en_optimized.pdf#page=302"],
   "CX-9-2007":[20,base[2]+"cx-9/2007_cx-9_manual_en_optimized.pdf#page=378"],
   "3-2007":[19,base[2]+"mazda3/2007_mazda3_manual_en_optimized.pdf#page=280"],
   "5-2007":[19,base[2]+"mazda5/2007_mazda5_manual_en_optimized.pdf#page=254"],
   "6-2007":[26,base[2]+"mazda6/2007_mazda6_manual_en_optimized.pdf#page=270"],
   "MAZDASPEED3-2007":[19,base[2]+"mazdaspeed3/2007_mazdaspeed3_manual_en_optimized.pdf#page=280"],
   "MAZDASPEED6-2007":[19,"https://www.mazdausa.com/siteassets/pdf/owners-optimized/2007/mzdspeed6/2007-mazdaspeed6-owners-manual.pdf#page=260"],
   "MX-5-2007":[22,base[2]+"mx-5/2007_mx-5_manual_en_optimized.pdf#page=294"],
   "RX-8-2007":[23,base[2]+"rx-8/2007_rx-8_manual_en_optimized.pdf#page=288"],
   "B-SERIES-2006":[28,base[2]+"b-series/2006_b-series_manual_en_optimized.pdf#page=204"],
   "3-2006":[19,base[2]+"mazda3/2006_mazda3_manual_en_optimized.pdf#page=254"],
   "5-2006":[19,base[2]+"mazda5/2006_mazda5_manual_en_optimized.pdf#page=252"],
   "6-2006":[26,base[2]+"mazda6/2006_mazda6_manual_en_optimized.pdf#page=272"],
   "MAZDASPEED6-2006":[19,"https://www.mazdausa.com/siteassets/pdf/owners-optimized/2006/mazdaspeed6/2006-mazdaspeed6-owners-manual.pdf#page=258"],
   "MPV-2006":[20,base[2]+"mpv/2006_mpv_manual_en_optimized.pdf#page=266"],
   "MX-5-2006":[22,base[2]+"mx-5/2006_mx-5_manual_en_optimized.pdf#page=274"],
   "RX-8-2006":[23,base[2]+"rx-8/2006_rx-8_manual_en_optimized.pdf#page=280"],
   "TRIBUTE-2006":[27,base[2]+"tribute/2006_tribute_manual_en_optimized.pdf#page=220"],
   "B-SERIES-2005":[29,base[2]+"b-series/2005_b-series_manual_en_optimized.pdf#page=194"],
   "3-2005":[30,base[2]+"mazda3/2005_mazda3_manual_en_optimized.pdf#page=235"],
   "6-2005":[31,base[2]+"mazda6/2005_mazda6_manual_en_optimized.pdf#page=255"],
   "MPV-2005":[20,base[2]+"mpv/2005_mpv_manual_en_optimized.pdf#page=262"],
   "MX-5-2005":[32,base[2]+"mx-5/2005_mx-5_manual_en_optimized.pdf#page=222"],
   "RX-8-2005":[33,base[2]+"rx-8/2005_rx-8_manual_en_optimized.pdf#page=240"],
   "TRIBUTE-2005":[27,base[2]+"tribute/2005_tribute_manual_en_optimized.pdf#page=217"]
    };
    const table=[
    {"oil":[10000,12],"oilSevere":[5000,6],"plug":[70000,0],"cool":[120000,120,60000,60],"cabin":[30000,24],"rotate":[10000,0]},
    {"oil":[10000,12],"oilSevere":[5000,6],"plug":[75000,0],"cool":[120000,120,60000,60],"cabin":[30000,24],"rotate":[10000,0]},
    {"oil":[10000,12],"oilSevere":[5000,6],"plug":[40000,0],"cool":[120000,120,60000,60],"cabin":[30000,24],"rotate":[7500,0],"coolEV":[120000,180,60000,60]},
    {"oil":[10000,12],"oilSevere":[5000,6],"plug":[75000,0],"cool":[120000,120,60000,60],"cabin":[30000,24],"rotate":[7500,0],"coolEV":[120000,180,60000,60]},
    {"oil":[7500,12],"plug":[75000,0],"cool":[120000,120,60000,60],"rotate":[7500,0],"air":[37500,36]},
    {"oil":[7500,12],"plug":[75000,0],"cool":[120000,120,60000,60],"rotate":[7500,0],"cabin":[30000,24]},
    {"oil":[10000,12],"oilSevere":[5000,6],"plug":[120000,0],"cool":[100000,0,50000,0],"cabin":[30000,24],"rotate":[10000,0],"inverter":[150000,0,50000,0]},
    {"oil":[7500,12],"plug":[75000,0],"cool":[120000,120,60000,60],"rotate":[7500,0]},
    {"oil":[7500,12],"plug":[75000,0],"cool":[120000,120,60000,60],"cabin":[30000,24]},
    {"visit":[10000,12],"rotate":[10000,0],"coolEV":[120000,180,60000,60],"cabin":[30000,24]},
    {"oil":[7500,12],"plug":[40000,0],"cool":[120000,120,60000,60]},
    {"plug":[75000,0]},
    {"oil":[7500,12],"plug":[40000,0],"cool":[120000,120,60000,60],"rotate":[7500,0]},
    {"oil":[7500,12],"plug":[75000,0],"cool":[120000,120,60000,60]},
    {"oil":[7500,12],"plug":[75000,0],"cool":[120000,120,60000,60],"rotate":[7500,0],"air":[37500,36],"cabin":[30000,24]},
    {"oil":[7500,12],"plug":[40000,0],"cool":[120000,120,60000,60],"rotate":[7500,0],"air":[37500,36],"cabin":[30000,24]},
    {"oil":[7500,12],"plug":[75000,0],"cool":[120000,120,60000,60],"air":[37500,36],"cabin":[30000,24]},
    {"oil":[10000,12],"plug":[75000,0],"cool":[120000,120,60000,60],"rotate":[5000,0],"air":[37500,36]},
    {"oil":[7500,12],"plug":[40000,0],"cool":[120000,120,60000,60],"rotate":[7500,0],"air":[37500,36]},
    {"oil":[7500,6],"rotate":[7500,0],"plug":[75000,0],"cool":[120000,120,60000,60],"coolOther":[60000,48,0,24],"cabin":[25000,24]},
    {"oil":[7500,6],"rotate":[7500,0],"plug":[100000,0],"cool":[120000,120,60000,60],"coolOther":[60000,48,0,24],"cabin":[25000,24]},
    {"oil":[10000,12],"plug":[75000,0],"cool":[120000,120,60000,60],"rotate":[5000,0],"coolOther":[60000,48,0,24],"air":[37500,36]},
    {"oil":[7500,6],"rotate":[7500,0],"plug":[75000,0],"cool":[120000,120,60000,60],"coolOther":[60000,48,0,24]},
    {"oil":[7500,6],"rotate":[7500,0],"cool":[120000,120,60000,60],"coolOther":[60000,48,0,24],"cabin":[25000,24]},
    {"oil":[7500,6],"plug":[75000,0],"cool":[100000,72,50000,36]},
    {"oil":[5000,4],"cool":[100000,72,50000,36]},
    {"oil":[7500,6],"rotate":[7500,0],"plug":[75000,0],"cool":[120000,120,60000,60],"coolOther":[105000,60,30000,24],"cabin":[25000,24]},
    {"oil":[7500,6],"plug":[75000,0]},
    {"oil":[5000,4],"cool":[100000,60,50000,36]},
    {"visit":[5000,4]},
    {"oil":[7500,6],"rotate":[7500,0],"plug":[75000,0],"cool":[60000,48,0,24],"cabin":[25000,24]},
    {"oil":[7500,6],"rotate":[7500,0],"plug":[75000,0],"cool":[105000,60,30000,24],"cabin":[25000,24]},
    {"oil":[7500,6],"rotate":[7500,0],"timingBelt":[60000,0],"cool":[60000,48,0,24]},
    {"oil":[7500,6],"rotate":[7500,0],"cool":[60000,48,0,24],"cabin":[25000,24]},
    {plug:[100000,0]},{oil:[7500,12],plug:[75000,0],cool:[120000,120,60000,60]},{oil:[7500,12],plug:[40000,0],cool:[120000,120,60000,60]}
   ];
    const ref=books[(m==="3"&&/5-?D|HATCH/.test(v)&&books["3 SPORT-"+y]?"3 SPORT":m)+"-"+y+spec];
    if(ref&&ev===mx30&&(large||m==="CX-50"||!hyb&&kind!=="PHEV")){
     const q={...table[ref[0]]},manualGear=/^(Manual|M\d)/i.test(r.gear);
     if(y>=2018&&/2\.5 L/.test(engine)&&/TURBO|2\.5T/.test((engine+" "+s).toUpperCase())&&q.plug?.[0]===75000)q.plug=[40000,0];
     if(m==="6"&&y>=2009&&y<=2013&&/3\.7 L/.test(engine))q.plug=[100000,0];
     if(m==="TRIBUTE"&&y>=2009){
      if(/3\.0 L/.test(engine))q.plug=[90000,0];
      if(manualGear)q.mt=[100000,0];
     }
     if(m==="MX-5"&&manualGear&&[2016,2017,2018,2020,2021,2023,2024,2025,2026].includes(y))q.mt=[60000,48];
     if(m==="MX-5"&&y===2005&&/SPEED|TURBO/i.test(s+" "+engine)){q.oil=[5000,5];q.plug=[100000,0]}
     // US flexible Schedule 1 has its own filter, rotation and inspection rows.
     const flexBooks={"CX-9-2019":"https://www.mazda.ca/en/digital-owners-manual/2019/cx-9/contents/07020201.html",
       "CX-5-2019":"https://www.mazda.ca/en/digital-owners-manual/2019/cx-5/contents/07020201.html",
       "CX-9-2020":"https://www.mazdausa.com/static/manuals/2020/cx-9/contents/07020201.html",
       "CX-5-2020":"https://www.mazdausa.com/static/manuals/2020/cx-5/contents/07020201.html",
       "CX-9-2021":"https://www.mazdausa.com/static/manuals/2021/cx-9/contents/07020201.html",
       "CX-5-2021":"https://www.mazdausa.com/static/manuals/2021/cx-5/contents/07020201.html",
       "CX-9-2022":"https://www.mazdausa.com/static/manuals/2022/cx-9/contents/07020201.html",
       "CX-5-2022":"https://www.mazdausa.com/static/manuals/2022/cx-5/contents/07020201.html",
       "CX-9-2023":"https://www.mazdausa.com/static/manuals/2023/cx-9/contents/07020201.html",
       "CX-5-2023":"https://www.mazdausa.com/static/manuals/2023/cx-5/contents/07020201.html",
       "CX-5-2024":"https://www.mazdausa.com/static/manuals/2024/cx-5/contents/07020201.html",
       "CX-5-2025":"https://www.mazdausa.com/static/manuals/2025/cx-5/contents/07020201.html"};
     const flex=flexBooks[m+"-"+y];
     if(flex&&!kind&&/2\.5 L/.test(engine)){
      Object.assign(q,{oil:[7500,12],rotate:[7500,0],air:[22500,36],cabin:[15000,24],beltCheck:[22500,36]});
      const info="US Schedule 1 applies to normal driving with flexible oil maintenance. Change the oil when prompted or by the limit shown. Check Schedule 2 for frequent short trips, prolonged cold, heavy idling or dusty roads. Canadian vehicles use the Canada table in Schedule 2.|美國一般行車及彈性換油使用保養表一。按儀錶提示或所列上限換油，以較早者為準。經常短途行駛、長期低溫、長時間怠速或多塵路段請查表二。加拿大車輛按表二的加拿大部分保養。|美国正常驾驶及灵活换油使用保养表一。按仪表提示或所列上限换油，以较早者为准。经常短途行驶、长期低温、长时间怠速或多尘路段请查表二。加拿大车辆按表二的加拿大部分保养。|미국 정비표 1은 오일 교환 시기가 운행 상태에 따라 달라지는 일반 운행 차량에 적용됩니다. 알림이 표시되면 오일을 교환하고, 알림이 없어도 표시된 한도를 넘기지 마세요. 잦은 단거리 주행, 장기간의 추위, 잦은 공회전이나 먼지가 많은 도로 주행 시에는 정비표 2를 확인하세요. 캐나다 차량은 정비표 2의 캐나다 항목을 따르세요.";
      return found(q,flex,"specific",info,{flexible:true,sources:[...new Set([flex,ref[1],guide].filter(Boolean))]});
     }
     const notes="Use the U.S. normal driving table. Follow earlier maintenance reminders and check the severe-use table for short trips, cold weather or heavy loads. Confirm coolant type before using its interval.|請參閱美國一般行車保養表。如儀錶提早提示，請按提示保養。經常短途、寒冷或重負荷行車請核對嚴苛條件保養表。先確認冷卻液種類。|请参照美国正常行驶保养表。仪表提前提示时请按提示保养。经常短途、寒冷或重负荷行驶请核对严苛条件保养表。先确认冷却液类型。|미국 일반 운행 정비표를 따르세요. 정비 알림이 먼저 표시되면 그에 따르고 단거리 운행, 추운 날씨 또는 무거운 짐을 싣는 경우 가혹 조건 정비표를 확인하세요. 냉각수 주기를 적용하기 전에 냉각수 종류를 확인하세요.";
     return found(q,ref[1],"specific",notes,q.oilSevere&&spec!=="-H"?{visits:{air:3}}:{});
    }
   }
  }
  if(c==="MX"&&b==="Mazda"&&!ev&&y>=2025&&y<=2026)return general({visit:[10000,12]},"https://www.mazda.mx/servicio-mazda/mantenimiento-mazda/mantenimiento");
  if(ca&&b==="Mazda"&&y>=2005&&y<=2010&&!kind&&/^B[- ]?(?:2300|3000|4000)\b/.test(s)){
   const code=s.replace(/[- ]/g,"").slice(0,5);
   const a=window.LaneMazda,record=a?.rows.find(x=>x.year===y&&x.trim===code&&x.verified&&x.model==="B-Series"&&/^[AM]/.test(r.gear)&&x.gear.endsWith(/^M/.test(r.gear)?"MT":"AT")&&x.drive===r.drive);
   if(record)return found(a.profiles[record.profile],record.sources[0],"specific");
   return found({oil:[8000,4],oilSevere:[4800,3]},"https://www.mazda.ca/globalassets/mazda-canada/en/pdf/manuals/vehicles/b-series/"+y+"_b-series_manual_en_optimized.pdf#page="+[194,204,208,213,228,239][y-2005],"specific");
  }


  // Mexican service books apply only to vehicles originally sold in Mexico.
  if(c==="MX"&&y>=2025&&y<=2026){
   if(b==="Build Your Dreams"||b==="BYD"){
    const name=s.replace(/^BYD /,""),book="https://www.byd.com/content/dam/byd-site/mx/support/Tablas_Mtt_Jan_2026_RGB.pdf";
    if(kind==="BEV"&&/^(HAN|DOLPHIN(?: MINI)?|SEAL|SEALION 7|TANG|YUAN PLUS|YUAN PRO)\b/.test(name))
     return found({visit:[5000,3,20000,12]},book,"specific","BYD Mexico lists an early first visit, then regular visits up to 165,000 km or 99 months. Check the table for fluid changes at individual visits and the service book for later work.|比亞迪墨西哥保養表列出首次及其後至 165,000 公里或 99 個月的保養。請按表核對各次換油及換液項目，往後請參閱保養手冊。|比亚迪墨西哥保养表列出首次及其后至 165,000 公里或 99 个月的保养。请按表核对各次油液更换项目，之后请参阅保养手册。|BYD 멕시코는 초기에 한 차례 점검한 뒤 165,000km 또는 99개월까지 정기적으로 점검하도록 안내합니다. 방문별 오일과 액류 교환은 정비표에서, 그 이후의 정비는 정비 수첩에서 확인하세요.");
    if(!ev&&/^(SONG (?:PRO|PLUS) DM-?I|KING|M9|SHARK|ATTO 8)\b/.test(name))
     return found({visit:[15000,12],brakeFluid:[30000,24]},book,"specific","Selected items from BYD Mexico’s hybrid service table through 120,000 km or 96 months. Check the booklet for later work.|所列混能車保養項目摘自比亞迪墨西哥保養表，涵蓋至 120,000 公里或 96 個月。往後請參閱保養手冊。|所列混动车保养项目摘自比亚迪墨西哥保养表，涵盖至 120,000 公里或 96 个月。之后请参阅保养手册。|BYD 멕시코 하이브리드 정비표에서 120,000km 또는 96개월까지의 일부 항목을 표시합니다. 이후 정비는 정비 수첩에서 확인하세요.");
   }
  }


  // Honda / Acura North American owner manuals. Map the body, fuel and edition first.
  // Each archive entry below has both time caps in that book's Maintenance Minder table.
  if((us||ca)&&(b==="Honda"||b==="Acura")&&(!kind||kind==="HEV"||kind==="PHEV")&&!/\bGX\b|CNG|NATURAL GAS|FUEL CELL|\bEV\b/.test(s+" "+engine)){
   const family=(b==="Honda"?/^(?:ACCORD )?(CROSSTOUR)\b|^(ACCORD|CIVIC|CR-V|HR-V|PILOT|ODYSSEY|ELEMENT|RIDGELINE|FIT|INSIGHT|S2000|PASSPORT|CR-Z|CLARITY)\b/:/^(MDX|RDX|TSX|TL|TLX|RL|RLX|ILX|ZDX|NSX|ADX)\b/).exec(s);
   const f=family&&(family[1]||family[2]);
   if(f&&!/WAGON|TYPE[ -]?R\b/.test(s)){
    const coupe=/COUPE|2[ -]?D/.test(s),hatch=/HATCH|5[ -]?D/.test(s);
    const plug=kind==="PHEV"||/PLUG[ -]?IN/.test(s);
    const hybrid=kind==="HEV"||/\bHYBRID\b/.test(s);
    const name=f+(plug?" PLUG-IN HYBRID":hybrid&&!["INSIGHT","NSX","CR-Z"].includes(f)?(/^(MDX|RLX)$/.test(f)?" SPORT HYBRID":" HYBRID"):coupe?" COUPE":hatch?" HATCHBACK":"");
    const archive="See the archived owner’s manual for this model year. The manufacturer’s lookup is also linked.|請查閱此年份的車主手冊存檔，也可使用原廠手冊查詢連結。|请查阅此年份的车主手册存档，也可通过链接查询原厂手册。|해당 연식의 보관된 사용 설명서를 참고하세요. 제조사의 차량 조회 링크도 함께 제공합니다.";
    const annotated=msg=>msg.split("|").map((line,i)=>line+" "+archive.split("|")[i]).join("|");
    const early={"ACCORD 2005":"https://www.manualslib.com/manual/848447/Honda-2005-Accord.html","INSIGHT 2005":"https://www.carmanualsonline.info/honda-insight-2005-1-g-owners-manual/?srch=oil","INSIGHT 2006":"https://www.carmanualsonline.info/honda-insight-2006-1-g-owners-manual/?srch=service+schedule","MDX 2005":"https://www.carmanualsonline.info/acura-mdx-2005-owner-s-manual/24","MDX 2006":"https://www.carmanualsonline.info/acura-mdx-2006-owner-s-manual/24","S2000 2005":"https://www.carmanualsonline.info/honda-s2000-2005-2-g-owners-manual/?srch=manual+transmission","CIVIC HYBRID 2005":"https://www.carmanualsonline.info/honda-civic-hybrid-2005-7-g-owners-manual/15","ELEMENT 2006":"https://www.manualslib.com/manual/1373529/Honda-Element-2006.html?page=196","CR-V 2005":"https://techinfo.honda.com/rjanisis/pubs/om/ah/a9b0505om/enu/9b0505om.pdf#page=190","CR-V 2006":"https://techinfo.honda.com/rjanisis/pubs/OM/AH/A9B0606OM/enu/9B0606OM.pdf#page=190","ELEMENT 2005":"https://techinfo.honda.com/rjanisis/pubs/om/ah/ael0505om/enu/el0505om.pdf#page=167"}[name+" "+y];
    if(early&&!(ca&&name==="CR-V"&&y===2005)&&(name!=="ACCORD"||/\b[46] cyl\b/i.test(engine))){
     const short=name==="MDX"||name==="INSIGHT"||name==="S2000"||name==="ACCORD"&&/\b6 cyl\b/i.test(engine);
     const spec={brakeFluid:[0,36],cool:ca?[192000,120,96000,60]:[120000,120,60000,60]};
     if(ca||name!=="ELEMENT"||y!==2006)spec.oilLimit=ca?[short?6000:8000,6]:[short?7500:10000,12];
     if(name==="CR-V"||name==="ELEMENT"&&y===2005&&us){
      Object.assign(spec,{oilFilter:[ca?16000:20000,12],rotate:[ca?16000:10000,0],air:[ca?48000:30000,0],beltCheck:[ca?48000:30000,24],cabin:[ca?48000:30000,24],plug:[ca?176000:110000,0]});
      if(/^M/i.test(r.gear))spec.mt=ca?[96000,36]:[120000,72];
      if(/^A/i.test(r.gear))spec.at=ca?[96000,36,48000,24]:[120000,72,90000,60];
      if(["AWD","4WD"].includes(r.drive))spec.rearDiff=ca?[96000,48]:[90000,60];
     }
     const mi=short?"3,750":"5,000";
     const note=ca?"The Canadian schedule uses the severe driving table. Check that table for additional work and the oil filter interval.|加拿大採用嚴苛行駛保養表。請按該表核對其他項目及機油濾芯週期。|加拿大采用严苛工况保养表。请按该表核对其他项目及机油滤芯周期。|캐나다에서는 가혹 조건 정비표를 적용합니다. 이 표에서 추가 정비 항목과 오일 필터 교환 주기를 확인하세요.":
      "Selected items for normal driving. For mainly severe use, change engine oil every "+mi+" miles or six months, whichever comes first. Check the table for filter changes and other work.|以下為一般行駛的部分項目。主要在嚴苛環境行駛，每 "+mi+" 英里或六個月換機油，以先到者為準。請查閱保養表核對濾芯及其他項目。|以下为常规驾驶的部分项目。主要在严苛工况下行驶，每 "+mi+" 英里或六个月换机油，以先到者为准。请查阅保养表核对滤芯及其他项目。|일반 운행 시의 주요 정비 항목입니다. 주로 가혹 조건에서 운행한다면 "+mi+"마일 또는 6개월 중 먼저 도래하는 시점마다 엔진 오일을 교환하세요. 필터 교환과 그 밖의 작업은 정비표를 확인하세요.";
     return found(spec,early,"specific",early.includes("techinfo.honda.com")?note:annotated(note));
    }
    if(us||f==="TL"||f==="NSX"||f==="CLARITY"||f==="TSX"&&y===2014||f==="ELEMENT"&&y===2011||f==="RL"&&y===2012||f==="RIDGELINE"&&y===2024){
     const docs={"MDX":{"2007":"https://www.carmanualsonline.info/acura-mdx-2007-owner-s-manual/?srch=water+pump","2008":"https://www.carmanualsonline.info/acura-mdx-2008-owner-s-manual/?srch=water+pump","2009":"https://www.carmanualsonline.info/acura-mdx-2009-owner-s-manual/40","2010":"https://www.notice-facile.com/en/manual/1971275/acura%2Bmdx-2010","2011":"https://www.carmanualsonline.info/acura-mdx-2011-owner-s-manual/52","2012":"https://www.carmanualsonline.info/amp/acura-mdx-2012-owner-s-manual/?srch=boot","2013":"https://www.carmanualsonline.info/acura-mdx-2013-owner-s-manual/3/?srch=maintenance","2015":"https://manualzz.com/doc/52179464/acura-2015-mdx-owner-s-guide","2016":"https://www.carmanualsonline.info/acura-mdx-2016-owner-s-manual/?srch=brake+fluid","2017":"https://www.carmanualsonline.info/acura-mdx-2017-owner-s-manual/47","2018":"https://www.carmanualsonline.info/acura-mdx-2018-owner-s-manual/?srch=oil+change","2024":"https://www.manualslib.com/manual/3225942/Acura-Mdx-2024.html?page=602","2026":"https://manualzz.com/doc/84735500/acura-mdx-2026-owner-manual"},
      "MDX SPORT HYBRID":{"2017":"https://www.manualslib.com/manual/1256682/Acura-Mdx-Sport-Hybrid-2017.html?page=338","2018":"https://www.manualslib.com/manual/1743175/Acura-Mdx-Sport-Hybrid-2018.html?page=71","2020":"https://www.manualslib.com/manual/3227522/Acura-Mdx-Sport-Hybrid-2020.html?page=569"},
      "TL":{"2007":"https://www.carmanualsonline.info/acura-tl-2007-owner-s-manual/?srch=water+pump","2008":"https://www.carmanualsonline.info/acura-tl-2008-owner-s-manual/?srch=spark+plugs+replace","2009":"https://www.carmanualsonline.info/acura-tl-2009-owner-s-manual/?srch=timing+belt","2011":"https://www.carmanualsonline.info/acura-tl-2011-owner-s-manual/51","2013":"https://www.carmanualsonline.info/acura-tl-2013-owner-s-manual/?srch=engine+coolant","2014":"https://www.carmanualsonline.info/acura-tl-2014-owner-s-manual/?srch=brake+fluid"},
      "TSX":{"2007":"https://www.carmanualsonline.info/acura-tsx-2007-owner-s-manual//?srch=maintenance+reset","2008":"https://www.carmanualsonline.info/acura-tsx-2008-owner-s-manual/2/?srch=Brakes","2009":"https://www.carmanualsonline.info/acura-tsx-2009-owner-s-manual/?srch=oil+level","2010":"https://www.carmanualsonline.info/acura-tsx-2010-owner-s-manual/?srch=Brake+fluid","2011":"https://www.carmanualsonline.info/acura-tsx-2011-owner-s-manual/?srch=brake+fluid","2012":"https://www.carmanualsonline.info/acura-tsx-2012-owner-s-manual/?srch=transmission+fluid","2013":"https://www.carmanualsonline.info/amp/acura-tsx-2013-owner-s-manual/2/?srch=oil","2014":"https://www.carmanualsonline.info/acura-tsx-2014-owner-s-manual/?srch=coolant+level"},
      "TLX":{"2015":"https://www.carmanualsonline.info/acura-tlx-2015-owner-s-manual/?srch=Brake+fluid","2016":"https://www.carmanualsonline.info/amp/acura-tlx-2016-owner-s-manual/?srch=suspension","2017":"https://www.carmanualsonline.info/acura-tlx-2017-owner-s-manual/?srch=maintenance+reset","2018":"https://www.carmanualsonline.info/acura-tlx-2018-owner-s-manual/4/?srch=service","2023":"https://www.carmanualsonline.info/acura-tlx-2023-owners-manual/?srch=coolant","2024":"https://manuals.plus/m/13d6e9ff26de15c283bb2c28548c232c42925643c382eaeb90f6c4ff296b4ac3","2025":"https://device.report/m/2b9f6f70ee3164ce82498a4315b34a5371959abe53e09812d141b587b2f240eb_optim.pdf#page=543"},
      "RL":{"2005":"https://www.carmanualsonline.info/acura-rl-2005-owner-s-manual/?srch=fuel+filter","2007":"https://www.carmanualsonline.info/acura-rl-2007-owner-s-manual/?srch=fluid","2009":"https://www.carmanualsonline.info/acura-rl-2009-owner-s-manual/3/?srch=maintenance","2010":"https://www.carmanualsonline.info/acura-rl-2010-owner-s-manual/?srch=suspension","2011":"https://www.carmanualsonline.info/acura-rl-2011-owners-manual/?srch=fuel+filter","2012":"https://www.carmanualsonline.info/acura-rl-2012-owners-manual/?srch=fuel+filter"},
      "RLX":{"2014":"https://www.carmanualsonline.info/acura-rlx-2014-owner-s-manual/?srch=service+reset","2016":"https://www.carmanualsonline.info/acura-rlx-2016-owner-s-manual/48","2017":"https://www.manualslib.com/manual/1237365/Acura-Rlx-2017.html?page=449","2018":"https://www.manualzz.com/doc/61124101/acura-2018-rlx-owner-manual"},
      "ILX":{"2013":"https://www.carmanualsonline.info/acura-ilx-2013-owner-s-manual/2/?srch=service","2014":"https://www.carmanualsonline.info/amp/acura-ilx-2014-owner-s-manual/?srch=Brake+fluid","2015":"https://www.carmanualsonline.info/acura-ilx-2015-owner-s-manual/26","2016":"https://www.carmanualsonline.info/acura-ilx-2016-owner-s-manual/?srch=transmission+oil","2017":"https://www.carmanualsonline.info/acura-ilx-2017-owner-s-manual/?srch=brake+fluid","2018":"https://manualzz.com/doc/52179397/acura-2018-ilx-guide","2019":"https://www.carmanualsonline.info/acura-ilx-2019-owner-s-manual/?srch=Front+suspension"},
      "ILX HYBRID":{"2013":"https://www.manualslib.com/manual/4505134/Acura-Ilx-Hybrid-2013.html?page=267","2014":"https://www.manualsdir.com/manuals/659153/acura-2014-ilx-hybrid-owners-manual.html?page=267"},
      "ZDX":{"2010":"https://www.carmanualsonline.info/acura-zdx-2010-owners-manual/4/?srch=parking","2012":"https://www.carmanualsonline.info/acura-zdx-2012-owner-s-manual/28","2013":"https://www.carmanualsonline.info/acura-zdx-2013-owner-s-manual/?srch=differential"},
      "RDX":{"2010":"https://www.carmanualsonline.info/acura-rdx-2010-owners-manual/5/?srch=park","2015":"https://www.manualslib.com/manual/979966/Acura-2015-Rdx.html?page=274","2016":"https://www.carmanualsonline.info/acura-rdx-2016-owner-s-manual/?srch=power+steering+fluid","2017":"https://www.carmanualsonline.info/acura-rdx-2017-owner-s-manual/?srch=power+steering+fluid","2018":"https://www.carmanualsonline.info/amp/acura-rdx-2018-owner-s-manual/?srch=fluids"},
      "NSX":{"2017":"https://www.carmanualsonline.info/acura-nsx-2017-owner-s-manual/?srch=brake+fluid","2018":"https://www.carmanualsonline.info/acura-nsx-2018-owner-s-manual/?srch=check+oil","2019":"https://www.carmanualsonline.info/acura-nsx-2019-owner-s-manual/?srch=air+suspension","2020":"https://www.carmanualsonline.info/amp/acura-nsx-2020-owners-manual/?srch=spark+plugs+replace","2021":"https://www.carmanualsonline.info/acura-nsx-2021-owners-manual/?srch=air+suspension","2022":"https://www.carmanualsonline.info/acura-nsx-2022-owners-manual/2/?srch=engine+oil"},
      "CIVIC":{"2006":"https://www.carmanualsonline.info/honda-civic-2006-8-g-owners-manual/18","2007":"https://www.carmanualsonline.info/honda-civic-2007-8-g-owners-manual/22","2011":"https://www.carmanualsonline.info/amp/honda-civic-2011-8-g-owners-manual/30","2015":"https://www.manualslib.com/manual/1051827/honda-civic-2015.html"},
      "CIVIC COUPE":{"2007":"https://www.carmanualsonline.info/honda-civic-coupe-2007-8-g-owners-manual/?srch=maintenance+reset","2009":"https://www.carmanualsonline.info/honda-civic-coupe-2009-8-g-owners-manual/?srch=maintenance+reset","2011":"https://www.carmanualsonline.info/honda-civic-coupe-2011-8-g-owners-manual/31","2013":"https://manuals.plus/m/07e87d81ad06bfca822a08e9eaf2ba01fd437d1dfb342a638db7d103926dc581","2015":"https://www.carmanualsonline.info/honda-civic-coupe-2015-9-g-owners-manual/35/","2016":"https://www.manualzz.com/doc/48523649/honda-civic-coupe-2016-car-owner%E2%80%99s-guide?lang=ja","2018":"https://www.carmanualsonline.info/honda-civic-coupe-2018-owner-s-manual-in-english/?srch=brake+fluid"},
      "CIVIC HYBRID":{"2008":"https://www.carmanualsonline.info/honda-civic-hybrid-2008-8-g-owners-manual/?srch=suspension","2011":"https://www.manualzz.com/doc/22409103/honda-civic-hybrid-2011-owner-manual","2012":"https://www.carmanualsonline.info/amp/honda-civic-hybrid-2012-9-g-owners-manual/?srch=brake+fluid","2014":"https://www.carmanualsonline.info/honda-civic-hybrid-2014-9-g-owners-manual/?srch=check+oil","2015":"https://www.carmanualsonline.info/honda-civic-hybrid-2015-9-g-owners-manual/?srch=suspension"},
      "CIVIC TYPE R":{"2020":"https://www.manualzz.com/doc/53398875/honda-civic-type-r-2020-owner-manual?lang=id"},
      "CR-V":{"2015":"https://www.carmanualsonline.info/honda-cr-v-2015-rm1-rm3-rm4-4-g-owners-manual/44","2016":"https://www.carmanualsonline.info/honda-cr-v-2016-rm1-rm3-rm4-4-g-owners-manual/44"},
      "ACCORD":{"2015":"https://www.carmanualsonline.info/honda-accord-2015-9-g-owners-manual/?srch=coolant+level","2021":"https://www.manualzz.com/doc/54430357/honda-accord-sedan-2021-owner-manual"},
      "ACCORD HYBRID":{"2007":"https://www.manualslib.com/manual/839595/Honda-Accord-Hybrid-2007.html?page=202","2015":"https://www.manualslib.com/manual/1042905/Honda-Accord-Hybrid-2015.html?page=474","2020":"https://www.manualslib.com/manual/3588786/Honda-Accord-Hybrid-2020.html?page=580"},
      "ACCORD COUPE":{"2008":"https://www.carmanualsonline.info/honda-accord-coupe-2008-8-g-owners-manual/?srch=oil+change","2009":"https://www.carmanualsonline.info/honda-accord-coupe-2009-8-g-owners-manual/?srch=coolant","2010":"https://www.carmanualsonline.info/honda-accord-coupe-2010-8-g-owners-manual/32","2012":"https://www.carmanualsonline.info/honda-accord-coupe-2012-8-g-owners-manual/?srch=coolant","2013":"https://www.manualzz.com/doc/65245819/honda-accord-coupe-2013-owner-s-manual","2014":"https://www.carmanualsonline.info/honda-accord-coupe-2014-9-g-owners-manual/50","2015":"https://www.carmanualsonline.info/honda-accord-coupe-2015-9-g-owners-manual/?srch=spark+plugs","2016":"https://www.carmanualsonline.info/honda-accord-coupe-2016-9-g-owners-manual/51"},
      "ELEMENT":{"2009":"https://www.carmanualsonline.info/honda-element-2009-1-g-owners-manual/?srch=brake+fluid","2010":"https://www.carmanualsonline.info/honda-element-2010-1-g-owners-manual/27","2011":"https://www.carmanualsonline.info/honda-element-2011-1-g-owners-manual/?srch=brake+fluid"},
      "HR-V":{"2016":"https://www.carmanualsonline.info/honda-hr-v-2016-2-g-owners-manual/?srch=air+suspension","2017":"https://www.carmanualsonline.info/honda-hr-v-2017-2-g-owners-manual/?srch=brake+fluid","2018":"https://www.carmanualsonline.info/honda-hr-v-2018-owner-s-manual-in-english/?srch=oil+temperature","2021":"https://www.manualslib.com/manual/2531123/Honda-Hr-V-2021.html?page=533"},
      "S2000":{"2007":"https://www.manualzz.com/doc/60197705/honda-s2000-2007-owner-manual","2008":"https://www.carmanualsonline.info/honda-s2000-2008-2-g-owners-manual/3/?srch=change"},
      "ODYSSEY":{"2015":"https://www.carmanualsonline.info/honda-odyssey-2015-rc1-rc2-5-g-quick-guide/?srch=brake+fluid","2016":"https://www.manualzz.com/doc/o/1hto3w/honda-odyssey-2016-owner-manual-maintenance","2017":"https://www.carmanualsonline.info/honda-odyssey-2017-rc1-rc2-5-g-owners-manual/4/?srch=Brake+system","2024":"https://www.manualslib.com/manual/3304048/Honda-Odyssey-2024.html?page=590","2026":"https://www.manualzz.com/doc/86736482/honda-odyssey-2026-owner-manual"},
      "PILOT":{"2015":"https://www.carmanualsonline.info/honda-pilot-2015-2-g-owners-manual/3/?srch=maintenance","2016":"https://www.carmanualsonline.info/honda-pilot-2016-3-g-owners-manual/5/?srch=transmission","2017":"https://www.carmanualsonline.info/honda-pilot-2017-3-g-owners-manual/?srch=suspension","2018":"https://www.carmanualsonline.info/honda-pilot-2018-owner-s-manual-in-english/60"},
      "RIDGELINE":{"2008":"https://www.carmanualsonline.info/honda-ridgeline-2008-1-g-owners-manual/25","2013":"https://www.carmanualsonline.info/honda-ridgeline-2013-1-g-owners-manual/33","2014":"https://www.carmanualsonline.info/honda-ridgeline-2014-1-g-owners-manual/?srch=power+steering","2017":"https://www.carmanualsonline.info/honda-ridgeline-2017-2-g-owners-manual/51","2018":"https://www.manualzz.com/doc/53399002/honda-ridgeline-2018-owner-manual","2024":"https://www.manualslib.com/manual/3301256/Honda-Ridgeline-2024.html?page=474"},
      "FIT":{"2010":"https://www.carmanualsonline.info/honda-fit-2010-2-g-owners-manual/?srch=suspension","2011":"https://www.carmanualsonline.info/honda-fit-2011-2-g-owners-manual/26","2016":"https://www.carmanualsonline.info/honda-fit-2016-3-g-owners-manual/?srch=transmission+oil","2017":"https://www.manualslib.com/manual/3115957/Honda-Fit-2017.html?page=361","2018":"https://www.carmanualsonline.info/honda-fit-2018-owner-s-manual-in-english/50"},
      "INSIGHT":{"2010":"https://www.carmanualsonline.info/honda-insight-2010-2-g-owners-manual/?srch=maintenance+reset","2011":"https://www.carmanualsonline.info/honda-insight-2011-2-g-owners-manual/32","2012":"https://www.manualzz.com/doc/60197662/honda-insight-2012-owner-s-manual","2013":"https://www.carmanualsonline.info/honda-insight-2013-2-g-owners-manual/3/?srch=oil","2014":"https://www.manualzz.com/doc/o/1f6hwp/honda-insight-2014-owner-manual-maintenance","2022":"https://www.carmanualsonline.info/honda-insight-2022-owners-manual/4/?srch=power+steering"},
      "CR-Z":{"2013":"https://manuals.plus/m/24658bc443a91a40e1238a545580e85bd5d29f30fd53c02a1e3d3b3219ea869c","2014":"https://www.carmanualsonline.info/honda-cr-z-2014-1-g-owners-manual/?srch=spark+plugs+replace","2015":"https://www.carmanualsonline.info/honda-cr-z-2015-1-g-owners-manual/?srch=oil+filter","2016":"https://www.carmanualsonline.info/honda-cr-z-2016-1-g-owners-manual/?srch=power+steering+fluid"},
      "CROSSTOUR":{"2011":"https://www.carmanualsonline.info/honda-crosstour-2011-owner-s-manual-in-english/3/?srch=maintenance","2014":"https://www.manualslib.com/manual/693295/Honda-Crosstour-2014.html?page=469","2015":"https://www.carmanualsonline.info/honda-crosstour-2015-1-g-owners-manual/?srch=power+steering+fluid"},
      "CLARITY PLUG-IN HYBRID":{"2018":"https://www.manualslib.com/manual/3602000/Honda-Clarity-Plug-In-Hybrid-2018.html?page=479","2020":"https://www.manualzz.com/doc/o/1htj9i/honda-clarity-plug-in-hybrid-2020-owner-manual-maintenance"},
      "ADX":{"2026":"https://www.notice-facile.com/en/manual/1629112/acura%2Badx-2026"},
      "CR-V HYBRID":{"2020":"https://www.carmanualsonline.info/honda-cr-v-hybrid-2020-owner-s-manual-in-english/?srch=coolant+temperature","2021":"https://manuals.plus/m/8f8e7b2cee2b0cc92446b90d790d741b0e74bf8d1e48aa3f01d2753be1f26426_optim.pdf#page=595","2022":"https://device.report/m/f3070303d9351a0d6bb1d430f10280b489a9b5fa886535b9b73738d7c97c9ce3"},
      "PASSPORT":{"2024":"https://manuals.plus/m/46586a8caa919dbd2aca14bbc073a46488706b2997d4a3115ca3eff93a3b5454_optim.pdf#page=499"}};
     const link=docs[name]?.[y];
     if(link)return found({oilLimit:[0,12],brakeFluid:[0,36]},link,"monitor",annotated(minder),us&&f!=="NSX"?{code:"US"}:{});
    }
   }
  }
  // Subaru Canada's extended maintenance charts are distance-based. These common
  // mileage items apply to all three groups. Turbo models rotate more frequently.
  if(ca&&b==="Subaru"&&y===2005&&!kind&&/^(BAJA|FORESTER|IMPREZA|LEGACY|OUTBACK)\b/.test(s)&&/\b[46] cyl\b/.test(engine)){
   const turbo=/\bXT\b|\bWRX\b|2\.5GT|\bTURBO\b/.test(s+" "+engine.toUpperCase());
   const book=turbo?"Turbo_2002-2011":/\b6 cyl\b/.test(engine)?"NA_2000-2009_H6":"NA_1990-2009_H4";
   const spec={oil:[6000,0],rotate:[turbo?12000:24000,0],brakeService:[24000,0]};
   return found(spec,"https://www.subaru.ca/content/7907/Media/General/webimage/500k/500K_"+book+"_MaintGuide_EN.pdf","specific","Distance milestones from Subaru Canada’s extended chart through 504,000 km. Follow any earlier time limit in the warranty booklet. Check the chart for belt, fluid and spark plug work.|里程取自加拿大 Subaru 延長保養表，列至 504,000 公里。保養手冊的時間期限如較早到達，請以該期限為準。請按表核對皮帶、油液和火花塞。|里程取自加拿大斯巴鲁延长保养表，列至 504,000 公里。保养手册的时间期限如较早到达，请以该期限为准。请按表核对皮带、油液和火花塞。|스바루 캐나다의 장기 정비표에 나온 504,000km까지의 주행거리 기준입니다. 보증 수첩의 기간 기준이 더 빠르면 그에 따르세요. 벨트, 각종 오일과 액류, 점화 플러그 정비는 정비표를 확인하세요.");
  }
  if(c==="MX"&&b==="Acura"&&y===2026&&!kind&&/^(ADX|INTEGRA|RDX|MDX)\b/.test(s)){
   const source="https://rp.honda.mx/wp-content/documentos/Acura_incluye_mantenimiento_sin_costo_por_dos_aos_en_sus_modelos_2026.pdf";
   return found({visit:[10000,6]},source,"brand",
    "The first four visits include oil and filters, tire rotation, brake service and checks of steering, suspension, lines and fluids. Work varies by visit and model. Check Acura México’s menu for each visit and the booklet after 40,000 km or two years.|首四次保養包括機油及濾芯、輪胎換位、煞車保養，以及轉向、懸吊、管路和油液檢查。項目因次數及車款而異。請核對 Acura México 的保養清單，40,000 公里或兩年後請查閱手冊。|前四次保养包括机油及滤芯、轮胎换位、制动保养，以及转向、悬架、管路和油液检查。项目因次数及车型而异。请核对 Acura México 的保养清单，40,000 公里或两年后请查阅手册。|최초 네 번의 정비에는 오일과 필터 교환, 타이어 위치 교환, 브레이크 정비, 조향 장치와 서스펜션, 배관 및 오일류 점검이 포함됩니다. 회차와 모델에 따라 작업이 다릅니다. 회차별 작업은 Acura México 정비표에서, 40,000km 또는 2년 이후는 정비 수첩에서 확인하세요.",
    {marks:{visit:[[10000,6],[20000,12],[30000,18],[40000,24]]},sources:[source,"https://www.honda.mx/acura/mantenimiento"]});
  }


  // Nissan / INFINITI North American component tables. An exact catalogue
  // identity points to year -> [interval profile, source pattern, model slug].
  // Only listed powertrains and fuel types are covered. No year interpolation.
  if((ca||us)&&(b==="Nissan"||b==="Infiniti")){
   const labels=["FX35 AWD","3.5 L · 6 cyl","FX45 AWD","4.5 L · 8 cyl","G35 #","G35 AWD","G35 COUPE","G35 SEDAN","QX56 4X4","5.6 L · 8 cyl","350Z","350Z #","350Z ROADSTER","ARMADA 4X4","FRONTIER V6","4.0 L · 6 cyl","FRONTIER V6 4X4","MAXIMA","MURANO","MURANO AWD","QUEST","X-TRAIL","2.5 L · 4 cyl","X-TRAIL AWD","G35","G35 COUPE #","350Z ROADSTER #","ALTIMA","FRONTIER","SENTRA","1.8 L · 4 cyl","XTERRA 4X4","G35X","M35X","ALTIMA HYBRID","2.5 L · 4 cyl · HEV","PATHFINDER 4X4","G37 COUPE","3.7 L · 6 cyl","M45X","TITAN","TITAN 4X4","EX35 AWD","M35","QX56 4WD","370Z COUPE","FX50 AWD","5.0 L · 8 cyl","G37X","G37X COUPE","370Z","370Z ROADSTER","ARMADA 4WD","CUBE","TITAN 4WD","G25X","2.5 L · 6 cyl","G37 CONVERTIBLE","M37","M37X","M56","M56X","ALTIMA COUPE","FRONTIER 4WD","GT-R","3.8 L · 6 cyl","PATHFINDER 4WD","XTERRA 4WD","G25","M35H","JUKE","1.6 L · 4 cyl","JUKE AWD","LEAF","BEV · 80 kW","EX37","FX37 AWD","NV200 CARGO VAN","2.0 L · 4 cyl","VERSA","Q50 HYBRID","3.5 L · 6 cyl · HEV","Q50 HYBRID AWD","Q60 AWD COUPE","Q60 CONVERTIBLE","Q60 COUPE","Q70","Q70 AWD","Q70 HYBRID","QX50 AWD","QX70 AWD","PATHFINDER HYBRID 4WD","Q60","Q60 AWD","QX80 4WD","JUKE NISMO RS","JUKE NISMO RS AWD","Q50S AWD","3.0 L · 6 cyl","Q50S RED SPORT","Q50S RED SPORT AWD","LEAF (24 KWH)","LEAF (30 KWH)","QX60","QX60 AWD","PATHFINDER","PATHFINDER 4WD PLATINUM","SENTRA (TURBO)","1.6 L · 4 cyl · Turbo","SENTRA NISMO","ALTIMA SR","BEV · 110 kW","Q60 AWD RED SPORT","LEAF (40 KWH)","LEAF S PLUS","BEV · 160 kW","LEAF SV/SL PLUS","Q50 AWD","Q50 AWD RED SPORT","TITAN 4WD PRO-4X","ALTIMA AWD","ALTIMA AWD SR/PLATINUM","QASHQAI","QASHQAI AWD","SENTRA SR","QX55 AWD","Z","ARIYA ENGAGE","ARIYA EVOLVE E-4ORCE","BEV · 250 kW","ARIYA EVOLVE+","BEV · 178 kW","ARIYA EVOLVE+ E-4ORCE","BEV · 290 kW","ARIYA PLATINUM+ E-4ORCE","LEAF SV","LEAF SV PLUS","Z NISMO","ARIYA EVOLVE+ PLATINUM E-4ORCE","ARIYA EVOLVE+ PREMIERE E-4ORCE","ARIYA SL E-4ORCE","ARIYA SL+","ARIYA SL+ E-4ORCE","ARIYA SV","FRONTIER 4WD PRO-4X","LEAF PLATINUM PLUS","SENTRA S","SENTRA SL/SR","SENTRA SV","Q45","FRONTIER V6 2WD","FRONTIER V6 4WD","Q45 SPORT","M45","3.8 L · 6 cyl · Turbo","TITAN FE 2WD FFV","ARMADA 2WD FFV","ARMADA 4WD FFV","TITAN 2WD FFV","TITAN 4WD FFV","BEV · 80 kW DCPM","Q40","Q40 AWD","NV200 NYC TAXI","Q50S","3.0 L · 6 cyl · Turbo","LEAF (24 KW-HR BATTERY PACK)","LEAF (30 KW-HR BATTERY PACK)","Q60S RED SPORT","Q60S RED SPORT AWD","ROGUE HYBRID AWD","2.0 L · 4 cyl · HEV","ROGUE HYBRID FWD","Q50 RED SPORT","Q50 RED SPORT AWD","Q60 RED SPORT","Q60 RED SPORT AWD","BEV · 110 kW DCPM","ALTIMA SR/PLATINUM","2.0 L · 4 cyl · Turbo","KICKS","LEAF (40 KW-HR BATTERY PACK)","LEAF (62 KW-HR BATTERY PACK)","BEV · 160 kW DCPM","LEAF SV/SL (62 KW-HR BATTERY PACK)","ALTIMA SV/SL","ROGUE SPORT","ROGUE SPORT AWD","ARIYA ENG PLUS/EVO PLUS E-4ORCE 87KWH","BEV · 160 and 160 AC 3-phase","ARIYA ENGAGE FWD 63KWH","BEV · TBD","ARIYA ENGAGE E-4ORCE 63KWH","ARIYA EVO PLUS/EMP PLUS/PRM FWD 87KWH","ARIYA PLAT PLUS E-4ORCE 87KWH 19","ARIYA PLAT PLUS E-4ORCE 87KWH 20","ARIYA VENTURE PLUS FWD 87KWH","ALTIMA SL/SR","BEV · 160 kW AC 3-phase","BEV · 160 and 160 kW AC 3-phase","ARIYA ENGAGE+/EVOLVE+ E-4ORCE 87KWH","ARIYA EVOLVE+/EMPOWER+ FWD 87KWH","BEV · 178 kW AC 3-phase","ARIYA PLATINUM+ E-4ORCE 87KWH 19IN. WHEELS","ARIYA PLATINUM+ E-4ORCE 87KWH 20IN. WHEELS","ARIYA EVOLVE+ FWD 87KWH","BEV · 178 and 160 kW AC 3-phase","ARIYA FWD 63KWH","ARIYA E-4ORCE 63KWH","KICKS PLAY","LEAF 75KWH (18 INCH ALLOY WHEELS)","LEAF 75KWH (18 INCH STEEL WHEELS)","LEAF 75KWH (19 INCH WHEELS)","SENTRA (2-MODE)","SENTRA (3-MODE)","QX60 FWD","QX65 AWD","QX80 2WD","3.5 L · 6 cyl · Turbo"];
   const table={"CAI0-1-":{"2005":[0,0,"fx35"],"2007":[1,0,"fx35"],"2008":[2,0,"fx35"],"2009":[19,0,"fx35"],"2010":[4,0,"fx35"],"2011":[20,0,"fx35"]},
    "CAI2-3-":{"2008":[3,0,"fx45"]},
    "CAI4-1-":{"2005":[4,0,"g35"]},
    "CAI5-1-":{"2005":[4,0,"g35"],"2006":[5,0,"g35"]},
    "CAI6-1-":{"2005":[4,0,"g35"],"2006":[5,0,"g35"]},
    "CAI7-1-":{"2005":[4,0,"g35"]},
    "CAI8-9-":{"2005":[6,0,"qx56"],"2006":[7,0,"qx56"],"2007":[8,0,"qx56"],"2008":[3,0,"qx56"]},
    "CAN10-1-":{"2005":[9,1,"350z"],"2008":[5,2,"350z"]},
    "CAN11-1-":{"2005":[9,1,"350z"],"2006":[5,2,"350z"]},
    "CAN12-1-":{"2005":[9,1,"350z"],"2006":[5,2,"350z"],"2008":[5,2,"350z"],"2009":[5,2,"350z"]},
    "CAN13-9-":{"2006":[10,2,"armada"],"2007":[10,2,"armada"],"2009":[10,2,"armada"]},
    "CAN14-15-":{"2005":[4,2,"frontier"],"2006":[11,2,"frontier"],"2007":[11,2,"frontier"]},
    "CAN16-15-":{"2005":[4,2,"frontier"],"2006":[11,2,"frontier"],"2007":[11,2,"frontier"]},
    "CAN17-1-":{"2005":[10,2,"maxima"],"2006":[0,2,"maxima"],"2007":[10,4,"maxima"],"2008":[10,2,"maxima"],"2010":[10,2,"maxima"],"2012":[12,2,"maxima"],"2013":[12,2,"maxima"],"2014":[13,2,"maxima"],"2018":[14,4,"maxima"],"2019":[14,4,"maxima"],"2022":[49,7,"maxima"]},
    "CAN18-1-":{"2005":[10,3,"murano"],"2015":[13,2,"murano"]},
    "CAN19-1-":{"2005":[10,3,"murano"],"2013":[12,2,"murano"],"2015":[13,2,"murano"]},
    "CAN20-1-":{"2006":[11,2,"quest"],"2007":[11,2,"quest"],"2008":[10,2,"quest"],"2013":[12,2,"quest"],"2014":[13,2,"quest"]},
    "CAN21-22-":{"2005":[10,2,"x-trail"],"2006":[10,2,"x-trail"]},
    "CAN23-22-":{"2005":[10,2,"x-trail"],"2006":[10,2,"x-trail"]},
    "CAI24-1-":{"2006":[5,0,"g35"],"2008":[3,0,"g35"]},
    "CAI25-1-":{"2006":[5,0,"g35"]},
    "CAN26-1-":{"2006":[5,2,"350z"]},
    "CAN27-22-":{"2006":[10,2,"altima"],"2007":[10,2,"altima"],"2018":[14,2,"altima"]},
    "CAN27-1-":{"2006":[10,2,"altima"],"2007":[10,2,"altima"],"2018":[14,2,"altima"]},
    "CAN28-22-":{"2006":[10,2,"frontier"],"2007":[10,2,"frontier"],"2011":[12,2,"frontier"],"2012":[12,2,"frontier"],"2014":[13,2,"frontier"],"2015":[13,2,"frontier"],"2018":[14,2,"frontier"]},
    "CAN29-30-":{"2006":[10,2,"sentra"],"2015":[13,2,"sentra"]},
    "CAN29-22-":{"2006":[10,2,"sentra"]},
    "CAN31-15-":{"2006":[10,2,"xterra"]},
    "CAI32-1-":{"2008":[3,0,"g35"]},
    "CAI33-1-":{"2007":[15,0,"m35"],"2009":[4,0,"m35"]},
    "CAN34-35-HEV":{"2007":[10,2,"altima"],"2008":[10,2,"altima"],"2009":[10,2,"altima"],"2010":[10,2,"altima"],"2011":[12,2,"altima"]},
    "CAN36-15-":{"2007":[10,2,"pathfinder"],"2008":[10,2,"pathfinder"],"2009":[10,2,"pathfinder"]},
    "CAI37-38-":{"2008":[1,0,"g37"],"2011":[16,5,"g37"]},
    "CAI39-3-":{"2008":[17,0,"m45"]},
    "CAN36-9-":{"2008":[10,2,"pathfinder"],"2009":[10,2,"pathfinder"]},
    "CAN40-9-":{"2008":[11,4,"titan"],"2010":[10,2,"titan"],"2011":[12,2,"titan"],"2012":[12,2,"titan"],"2015":[13,2,"titan"]},
    "CAN41-9-":{"2008":[11,4,"titan"]},
    "CAI42-1-":{"2009":[18,0,"ex35"],"2011":[23,0,"ex35"]},
    "CAI43-1-":{"2009":[4,0,"m35"]},
    "CAI44-9-":{"2009":[18,0,"qx56"],"2010":[18,0,"qx56"],"2011":[23,0,"qx56"],"2012":[23,0,"qx56"]},
    "CAN45-38-":{"2009":[21,2,"370z"],"2015":[22,2,"370z"]},
    "CAI46-47-":{"2010":[19,0,"fx50"],"2011":[23,0,"fx50"],"2012":[20,0,"fx50"],"2013":[20,0,"fx50"]},
    "CAI48-38-":{"2010":[24,0,"g37"],"2011":[16,5,"g37"],"2012":[25,0,"g37"]},
    "CAI49-38-":{"2010":[24,0,"g37"],"2011":[16,5,"g37"],"2012":[25,0,"g37"]},
    "CAN50-38-":{"2010":[21,2,"370z"],"2011":[26,2,"370z"],"2012":[26,2,"370z"],"2014":[22,2,"370z"],"2017":[27,2,"370z"],"2018":[27,2,"370z"],"2019":[27,2,"370z"],"2020":[28,2,"370z"]},
    "CAN51-38-":{"2010":[21,2,"370z"],"2011":[26,2,"370z"],"2012":[26,2,"370z"],"2014":[22,2,"370z"],"2015":[22,2,"370z"],"2017":[27,2,"370z"],"2018":[27,2,"370z"],"2019":[27,2,"370z"],"2020":[28,2,"370z"]},
    "CAN52-9-":{"2011":[20,2,"armada"],"2013":[12,2,"armada"],"2014":[13,2,"armada"],"2015":[29,2,"armada"],"2018":[14,2,"armada"],"2019":[14,2,"armada"],"2020":[51,2,"armada"],"2023":[49,2,"armada"],"2024":[49,2,"armada"]},
    "CAN53-30-":{"2011":[12,2,"cube"],"2012":[12,4,"cube"],"2013":[9,1,"cube"]},
    "CAN54-9-":{"2010":[10,2,"titan"],"2011":[12,2,"titan"],"2012":[12,2,"titan"],"2015":[13,2,"titan"],"2021":[49,2,"titan"]},
    "CAI55-56-":{"2011":[20,0,"g25"],"2012":[12,0,"g25"]},
    "CAI57-38-":{"2011":[16,5,"g37"]},
    "CAI58-38-":{"2011":[30,0,"m37"],"2012":[31,0,"m37"],"2013":[20,0,"m37"]},
    "CAI59-38-":{"2011":[30,0,"m37"],"2012":[31,0,"m37"],"2013":[20,0,"m37"]},
    "CAI60-9-":{"2011":[32,0,"m56"]},
    "CAI61-9-":{"2011":[32,0,"m56"]},
    "CAN62-22-":{"2011":[12,2,"altima"],"2012":[12,2,"altima"]},
    "CAN62-1-":{"2011":[12,2,"altima"],"2012":[12,2,"altima"]},
    "CAN28-15-":{"2011":[12,2,"frontier"],"2012":[12,2,"frontier"],"2014":[13,2,"frontier"],"2015":[13,2,"frontier"],"2018":[14,2,"frontier"]},
    "CAN63-15-":{"2011":[12,2,"frontier"],"2012":[12,2,"frontier"],"2014":[13,2,"frontier"],"2015":[13,2,"frontier"],"2018":[14,2,"frontier"]},
    "CAN64-65-":{"2011":[33,4,"gt-r"],"2013":[33,2,"gt-r"],"2015":[34,2,"gt-r"],"2016":[34,2,"gt-r"],"2017":[34,2,"gt-r"],"2018":[34,2,"gt-r"],"2019":[34,2,"gt-r"],"2020":[34,2,"gt-r"],"2021":[34,2,"gt-r"],"2023":[35,2,"gt-r"],"2024":[34,2,"gt-r"]},
    "CAN66-15-":{"2011":[12,2,"pathfinder"],"2012":[20,4,"pathfinder"]},
    "CAN67-15-":{"2011":[12,2,"xterra"],"2014":[13,2,"xterra"]},
    "CAI68-56-":{"2012":[12,0,"g25"]},
    "CAI69-1-":{"2012":[12,0,"m35h"],"2013":[12,0,"m35h"]},
    "CAN70-71-":{"2012":[12,2,"juke"]},
    "CAN72-71-":{"2012":[12,2,"juke"]},
    "CAN73-74-BEV":{"2013":[36,2,"leaf"],"2014":[36,2,"leaf"],"2015":[36,2,"leaf"],"2017":[36,2,"leaf"]},
    "CAI75-38-":{"2013":[20,0,"ex37"]},
    "CAI76-38-":{"2013":[20,0,"fx37"]},
    "CAN77-78-":{"2013":[37,2,"nv200"],"2014":[13,2,"nv200"],"2015":[29,2,"nv200"],"2017":[14,2,"nv200"],"2018":[14,2,"nv200"],"2019":[14,2,"nv200"],"2020":[38,2,"nv200"],"2021":[39,2,"nv200"]},
    "CAN79-71-":{"2013":[37,4,"versa"]},
    "CAI80-81-HEV":{"2014":[40,0,"q50"],"2015":[40,0,"q50"],"2016":[40,0,"q50"]},
    "CAI82-81-HEV":{"2014":[40,0,"q50"],"2015":[40,0,"q50"],"2016":[40,0,"q50"]},
    "CAI83-38-":{"2014":[22,0,"q60"]},
    "CAI84-38-":{"2014":[22,0,"q60"],"2015":[41,0,"q60"]},
    "CAI85-38-":{"2014":[22,0,"q60"]},
    "CAI86-38-":{"2015":[29,0,"q70"]},
    "CAI86-9-":{"2015":[29,0,"q70"]},
    "CAI87-38-":{"2015":[29,0,"q70"],"2017":[42,0,"q70"],"2019":[43,6,"q70"]},
    "CAI87-9-":{"2015":[29,0,"q70"],"2017":[42,0,"q70"],"2019":[43,6,"q70"]},
    "CAI88-81-HEV":{"2015":[29,0,"q70"],"2016":[44,5,"q70"]},
    "CAI89-38-":{"2014":[13,0,"qx50"],"2015":[13,0,"qx50"],"2017":[14,0,"qx50"]},
    "CAI90-38-":{"2014":[45,0,"qx70"],"2015":[46,0,"qx70"],"2016":[29,0,"qx70"]},
    "CAI90-47-":{"2014":[45,0,"qx70"]},
    "CAN91-35-HEV":{"2014":[47,2,"pathfinder"],"2015":[47,2,"pathfinder"]},
    "CAI92-38-":{"2015":[41,0,"q60"]},
    "CAI93-38-":{"2015":[41,0,"q60"]},
    "CAI94-9-":{"2015":[29,0,"qx80"],"2017":[27,0,"qx80"],"2019":[27,0,"qx80"],"2021":[48,0,"qx80"],"2022":[49,0,"qx80"]},
    "CAN95-71-":{"2015":[50,2,"juke"],"2017":[50,2,"juke"]},
    "CAN96-71-":{"2015":[50,2,"juke"],"2017":[50,2,"juke"]},
    "CAI97-98-":{"2016":[29,0,"q50"]},
    "CAI99-98-":{"2016":[29,0,"q50"]},
    "CAI100-98-":{"2016":[29,0,"q50"]},
    "CAN101-74-BEV":{"2016":[36,2,"leaf"]},
    "CAN102-74-BEV":{"2016":[36,2,"leaf"]},
    "CAI103-1-":{"2017":[14,0,"qx60"]},
    "CAI104-1-":{"2017":[14,0,"qx60"]},
    "CAN105-1-":{"2017":[14,2,"pathfinder"]},
    "CAN66-1-":{"2017":[14,2,"pathfinder"]},
    "CAN106-1-":{"2017":[14,2,"pathfinder"]},
    "CAN107-108-":{"2017":[14,2,"sentra"]},
    "CAN109-71-":{"2017":[50,2,"sentra"],"2018":[50,2,"sentra"],"2019":[22,2,"sentra"]},
    "CAN110-22-":{"2018":[14,2,"altima"]},
    "CAN73-111-BEV":{"2018":[36,4,"leaf"]},
    "CAI93-78-":{"2019":[52,0,"q60"]},
    "CAI93-98-":{"2019":[53,0,"q60"],"2020":[53,0,"q60"],"2022":[54,0,"q60"]},
    "CAI112-98-":{"2019":[53,0,"q60"],"2020":[53,0,"q60"],"2022":[54,0,"q60"]},
    "CAN113-111-BEV":{"2019":[36,2,"leaf"],"2020":[36,2,"leaf"],"2021":[36,2,"leaf"],"2022":[36,2,"leaf"]},
    "CAN114-115-BEV":{"2019":[36,2,"leaf"],"2020":[36,2,"leaf"],"2021":[36,2,"leaf"],"2022":[36,2,"leaf"],"2026":[55,2,"leaf"]},
    "CAN116-115-BEV":{"2019":[36,2,"leaf"],"2020":[36,2,"leaf"],"2021":[36,2,"leaf"],"2022":[36,2,"leaf"]},
    "CAN28-65-":{"2026":[49,2,"frontier"]},
    "CAN63-65-":{"2026":[49,2,"frontier"],"2027":[49,2,"frontier"]},
    "CAI117-98-":{"2021":[54,0,"q50"],"2022":[54,0,"q50"]},
    "CAI118-98-":{"2021":[54,0,"q50"],"2022":[54,0,"q50"]},
    "CAN119-9-":{"2021":[49,2,"titan"]},
    "CAN120-22-":{"2022":[56,2,"altima"]},
    "CAN121-22-":{"2022":[56,2,"altima"]},
    "CAN122-78-":{"2022":[49,2,"qashqai"]},
    "CAN123-78-":{"2022":[49,2,"qashqai"]},
    "CAN124-78-":{"2022":[57,2,"sentra"],"2023":[58,2,"sentra"],"2024":[57,2,"sentra"],"2025":[57,2,"sentra"]},
    "CAI125-78-":{"2023":[59,0,"qx55"],"2024":[60,0,"qx55"]},
    "CAN126-98-":{"2023":[61,2,"z"],"2024":[62,2,"z"],"2025":[62,2,"z"],"2026":[62,2,"z"]},
    "CAN127-115-BEV":{"2024":[55,2,"ariya"],"2025":[55,2,"ariya"]},
    "CAN128-129-BEV":{"2024":[55,2,"ariya"],"2025":[55,2,"ariya"]},
    "CAN130-131-BEV":{"2024":[55,2,"ariya"],"2025":[55,2,"ariya"]},
    "CAN132-133-BEV":{"2024":[55,2,"ariya"],"2025":[55,2,"ariya"]},
    "CAN134-133-BEV":{"2024":[55,2,"ariya"],"2026":[55,2,"ariya"]},
    "CAN135-111-BEV":{"2024":[36,2,"leaf"],"2025":[36,2,"leaf"]},
    "CAN136-115-BEV":{"2024":[36,2,"leaf"],"2025":[36,2,"leaf"],"2026":[55,2,"leaf"]},
    "CAN137-98-":{"2024":[63,2,"z"],"2025":[63,2,"z"],"2026":[63,2,"z"]},
    "CAN138-133-BEV":{"2025":[55,2,"ariya"]},
    "CAN139-133-BEV":{"2025":[55,2,"ariya"]},
    "CAI104-78-":{"2026":[64,0,"qx60"]},
    "CAN140-129-BEV":{"2026":[55,2,"ariya"]},
    "CAN141-131-BEV":{"2026":[55,2,"ariya"]},
    "CAN142-133-BEV":{"2026":[55,2,"ariya"]},
    "CAN143-115-BEV":{"2026":[55,2,"ariya"]},
    "CAN144-65-":{"2026":[49,2,"frontier"]},
    "CAN145-115-BEV":{"2026":[55,2,"leaf"]},
    "CAN146-78-":{"2026":[65,2,"sentra"]},
    "CAN147-78-":{"2026":[65,2,"sentra"]},
    "CAN148-78-":{"2026":[65,2,"sentra"]},
    "USI2-3-":{"2005":[66,8,"fx45"]},
    "USI149-3-":{"2005":[67,9,"q45"],"2006":[67,8,"q45"]},
    "USN10-1-":{"2005":[66,10,"350z"],"2006":[66,10,"350z"],"2007":[66,10,"350z"]},
    "USN12-1-":{"2005":[66,10,"350z"],"2006":[66,10,"350z"],"2007":[66,10,"350z"]},
    "USN150-15-":{"2005":[67,10,"frontier"],"2006":[68,10,"frontier"]},
    "USN151-15-":{"2005":[67,10,"frontier"],"2006":[68,10,"frontier"]},
    "USI152-3-":{"2006":[67,8,"q45"]},
    "USI6-1-":{"2007":[69,9,"g35"]},
    "USI32-1-":{"2007":[69,9,"g35"],"2008":[70,9,"g35"]},
    "USI33-1-":{"2007":[71,9,"m35"],"2008":[72,9,"m35"],"2009":[73,8,"m35"]},
    "USI153-3-":{"2007":[71,11,"m45"],"2008":[72,9,"m45"]},
    "USN34-35-HEV":{"2007":[66,10,"altima"]},
    "USI39-3-":{"2008":[72,9,"m45"],"2009":[73,8,"m45"]},
    "USI46-47-":{"2009":[74,11,"fx50"]},
    "USI57-38-":{"2009":[75,9,"g37"]},
    "USI37-38-":{"2009":[75,9,"g37"]},
    "USI48-38-":{"2009":[75,9,"g37"]},
    "USI49-38-":{"2009":[75,9,"g37"]},
    "USN64-154-":{"2009":[76,10,"gt-r"],"2010":[79,12,"gt-r"],"2011":[79,12,"gt-r"],"2012":[79,10,"gt-r"],"2013":[79,12,"gt-r"],"2014":[79,12,"gt-r"],"2015":[81,10,"gt-r"],"2016":[81,10,"gt-r"],"2017":[81,10,"gt-r"],"2018":[81,10,"gt-r"],"2019":[81,13,"gt-r"],"2020":[81,10,"gt-r"],"2021":[81,10,"gt-r"],"2023":[81,12,"gt-r"],"2024":[81,10,"gt-r"]},
    "USN155-9-":{"2009":[77,10,"titan"]},
    "USN156-9-":{"2010":[77,10,"armada"],"2011":[78,10,"armada"]},
    "USN157-9-":{"2010":[77,10,"armada"],"2011":[78,10,"armada"]},
    "USN158-9-":{"2010":[77,10,"titan"],"2011":[80,10,"titan"]},
    "USN159-9-":{"2010":[77,10,"titan"],"2011":[80,10,"titan"]},
    "USN73-160-BEV":{"2011":[82,10,"leaf"],"2012":[82,12,"leaf"],"2013":[82,10,"leaf"],"2014":[82,10,"leaf"],"2015":[82,10,"leaf"],"2017":[82,10,"leaf"]},
    "USI161-38-":{"2015":[83,9,"q40"]},
    "USI162-38-":{"2015":[83,9,"q40"]},
    "USN163-78-":{"2015":[84,10,"nv200"],"2016":[84,12,"nv200"],"2017":[85,10,"nv200"],"2018":[85,10,"nv200"],"2019":[85,10,"nv200"]},
    "USI164-165-":{"2016":[86,9,"q50"]},
    "USI97-165-":{"2016":[86,9,"q50"]},
    "USI99-165-":{"2016":[86,9,"q50"],"2017":[87,9,"q50"]},
    "USI100-165-":{"2016":[86,9,"q50"],"2017":[87,9,"q50"]},
    "USN166-160-BEV":{"2016":[82,10,"leaf"]},
    "USN167-160-BEV":{"2016":[82,10,"leaf"]},
    "USI168-165-":{"2017":[87,9,"q60"]},
    "USI169-165-":{"2017":[87,9,"q60"]},
    "USI86-38-":{"2017":[88,9,"q70"],"2018":[88,8,"q70"]},
    "USI86-9-":{"2017":[88,9,"q70"],"2018":[88,8,"q70"]},
    "USI87-38-":{"2017":[88,9,"q70"],"2018":[88,8,"q70"]},
    "USI87-9-":{"2017":[88,9,"q70"],"2018":[88,8,"q70"]},
    "USI88-81-HEV":{"2017":[89,9,"q70"],"2018":[89,8,"q70"]},
    "USN50-38-":{"2017":[88,10,"370z"],"2018":[90,10,"370z"],"2019":[88,10,"370z"],"2020":[91,10,"370z"]},
    "USN95-108-":{"2017":[92,10,"juke"]},
    "USN96-108-":{"2017":[92,10,"juke"]},
    "USN77-78-":{"2017":[93,10,"nv200"],"2018":[93,10,"nv200"],"2019":[93,10,"nv200"],"2020":[94,12,"nv200"],"2021":[95,10,"nv200"]},
    "USN20-1-":{"2017":[93,10,"quest"]},
    "USN170-171-HEV":{"2017":[96,10,"rogue"],"2018":[96,10,"rogue"]},
    "USN172-171-HEV":{"2017":[96,10,"rogue"],"2018":[96,10,"rogue"]},
    "USN109-108-":{"2017":[92,10,"sentra"],"2018":[97,10,"sentra"],"2019":[97,10,"sentra"]},
    "USI173-165-":{"2018":[87,9,"q50"],"2019":[87,9,"q50"],"2020":[87,9,"q50"],"2021":[98,8,"q50"],"2022":[98,9,"q50"],"2023":[98,9,"q50"],"2024":[98,11,"q50"]},
    "USI174-165-":{"2018":[87,9,"q50"],"2019":[87,9,"q50"],"2020":[87,9,"q50"],"2021":[98,8,"q50"],"2022":[98,9,"q50"],"2023":[98,9,"q50"],"2024":[98,11,"q50"]},
    "USI175-165-":{"2018":[87,9,"q60"],"2019":[87,9,"q60"],"2020":[87,9,"q60"],"2021":[98,9,"q60"],"2022":[98,9,"q60"]},
    "USI176-165-":{"2018":[87,9,"q60"],"2019":[87,9,"q60"],"2020":[87,9,"q60"],"2021":[98,9,"q60"],"2022":[98,9,"q60"]},
    "USN51-38-":{"2018":[90,10,"370z"],"2019":[88,10,"370z"],"2020":[91,10,"370z"]},
    "USN110-22-":{"2018":[93,10,"altima"],"2021":[107,10,"altima"],"2022":[107,10,"altima"]},
    "USN73-177-BEV":{"2018":[82,10,"leaf"],"2024":[82,10,"leaf"],"2025":[82,10,"leaf"]},
    "USN178-179-":{"2019":[99,10,"altima"],"2020":[99,10,"altima"],"2021":[100,10,"altima"]},
    "USN178-22-":{"2019":[101,10,"altima"],"2020":[102,10,"altima"]},
    "USN180-71-":{"2019":[103,10,"kicks"]},
    "USN181-177-BEV":{"2019":[82,10,"leaf"],"2020":[104,10,"leaf"],"2022":[82,10,"leaf"]},
    "USN182-183-BEV":{"2019":[82,10,"leaf"],"2020":[104,10,"leaf"],"2022":[82,10,"leaf"]},
    "USN184-183-BEV":{"2019":[82,10,"leaf"],"2020":[104,10,"leaf"],"2022":[82,10,"leaf"]},
    "USN124-78-":{"2020":[105,10,"sentra"],"2021":[106,10,"sentra"],"2022":[106,10,"sentra"],"2023":[106,10,"sentra"],"2024":[106,10,"sentra"],"2025":[106,14,"sentra"]},
    "USN185-22-":{"2021":[107,10,"altima"],"2022":[107,10,"altima"]},
    "USN110-179-":{"2022":[100,10,"altima"],"2023":[100,10,"altima"],"2024":[108,10,"altima"]},
    "USN186-78-":{"2022":[109,10,"rogue-sport"]},
    "USN187-78-":{"2022":[109,10,"rogue-sport"]},
    "USN188-189-BEV":{"2023":[110,10,"ariya"]},
    "USN190-191-BEV":{"2023":[110,10,"ariya"]},
    "USN192-189-BEV":{"2023":[110,10,"ariya"]},
    "USN193-191-BEV":{"2023":[110,10,"ariya"]},
    "USN194-189-BEV":{"2023":[110,10,"ariya"]},
    "USN195-189-BEV":{"2023":[110,10,"ariya"]},
    "USN196-191-BEV":{"2023":[110,10,"ariya"]},
    "USN197-22-":{"2023":[107,10,"altima"],"2024":[111,10,"altima"],"2025":[106,14,"altima"]},
    "USN73-191-BEV":{"2023":[82,10,"leaf"]},
    "USN135-191-BEV":{"2023":[82,10,"leaf"]},
    "USN126-165-":{"2023":[112,10,"z"],"2026":[113,14,"z"]},
    "USN190-198-BEV":{"2024":[110,14,"ariya"]},
    "USN192-199-BEV":{"2024":[110,14,"ariya"]},
    "USN200-199-BEV":{"2024":[110,14,"ariya"],"2025":[110,14,"ariya"]},
    "USN201-202-BEV":{"2024":[110,14,"ariya"]},
    "USN203-199-BEV":{"2024":[110,14,"ariya"],"2025":[110,14,"ariya"]},
    "USN204-199-BEV":{"2024":[110,14,"ariya"],"2025":[110,14,"ariya"]},
    "USN196-202-BEV":{"2024":[110,14,"ariya"]},
    "USN135-183-BEV":{"2024":[82,10,"leaf"],"2025":[82,10,"leaf"]},
    "USN137-165-":{"2024":[114,10,"z"],"2026":[114,14,"z"]},
    "USN205-206-BEV":{"2025":[110,14,"ariya"]},
    "USN207-198-BEV":{"2025":[110,14,"ariya"]},
    "USN208-199-BEV":{"2025":[110,14,"ariya"]},
    "USN209-71-":{"2025":[115,14,"kicks-play"]},
    "USN27-22-":{"2026":[116,14,"altima"]},
    "USN120-22-":{"2026":[116,14,"altima"]},
    "USN210-198-BEV":{"2026":[110,14,"leaf"]},
    "USN211-198-BEV":{"2026":[110,14,"leaf"]},
    "USN212-198-BEV":{"2026":[110,14,"leaf"]},
    "USN213-78-":{"2026":[117,14,"sentra"]},
    "USN214-78-":{"2026":[117,14,"sentra"]},
    "USN147-78-":{"2026":[117,14,"sentra"]},
    "USI104-179-":{"2027":[100,11,"qx60"]},
    "USI215-179-":{"2027":[100,11,"qx60"]},
    "USI216-179-":{"2027":[100,11,"qx65"]},
    "USI217-218-":{"2027":[118,11,"qx80"]},
    "USI94-218-":{"2027":[118,11,"qx80"]}};
   const lookup=table[c+b[0]+labels.indexOf(s)+"-"+labels.indexOf(engine)+"-"+(kind||"")]?.[y];
   if(lookup){
    const [i,j,slug]=lookup;
    const [q,severe]=[[{"air":[48000,24],"beltCheck":[96000,48,24000,12],"cabin":[24000,12],"cool":[96000,48,48000,24],"oil":[12000,6],"oilSevere":[6000,3],"plug":[168000,84]},null],
     [{"air":[48000,24],"cabin":[24000,12],"oil":[12000,6],"oilSevere":[6000,3]},null],
     [{"air":[48000,24],"cabin":[24000,12],"oil":[12000,6],"oilSevere":[6000,3],"plug":[168000,84]},null],
     [{"air":[48000,24],"brakes":[24000,12],"cabin":[24000,12],"oil":[12000,6],"oilSevere":[6000,3],"plug":[168000,84]},null],
     [{"air":[48000,24],"cabin":[24000,12],"cool":[96000,48,48000,24],"oil":[12000,6],"oilSevere":[6000,3],"plug":[168000,84]},null],
     [{"air":[48000,24],"beltCheck":[96000,48,24000,12],"brakes":[24000,12],"cabin":[24000,12],"cool":[96000,48,48000,24],"oil":[12000,6],"oilSevere":[6000,3],"plug":[168000,84]},null],
     [{"air":[48000,24],"cabin":[24000,12],"cool":[96000,48,48000,24],"oil":[12000,6],"oilSevere":[6000,3],"plug":[168000,84],"rotate":[12000,0]},null],
     [{"air":[48000,24],"beltCheck":[96000,48,24000,12],"cabin":[24000,12],"cool":[96000,48,48000,24],"oil":[12000,6],"oilSevere":[6000,3],"plug":[168000,84],"rotate":[12000,0]},null],
     [{"air":[48000,24],"cabin":[24000,12],"oil":[12000,6],"oilSevere":[6000,3],"rotate":[12000,0]},null],
     [{"oil":[12000,6],"oilSevere":[6000,3]},null],
     [{"air":[48000,24],"beltCheck":[96000,48,24000,12],"brakes":[24000,12],"cabin":[24000,12],"cool":[96000,48,48000,24],"oil":[12000,6],"oilSevere":[6000,3],"plug":[168000,84],"rotate":[12000,0]},null],
     [{"air":[48000,24],"beltCheck":[96000,48,24000,12],"brakes":[24000,12],"cool":[96000,48,48000,24],"oil":[12000,6],"oilSevere":[6000,3],"plug":[168000,84],"rotate":[12000,0]},null],
     [{"air":[48000,24],"beltCheck":[96000,48,24000,12],"brakeFluid":[48000,24],"brakes":[24000,12],"cabin":[24000,12],"cool":[168000,84,120000,60],"oil":[12000,6],"oilSevere":[6000,3],"plug":[168000,84],"rotate":[12000,0]},[24000,12]],
     [{"air":[48000,36],"beltCheck":[64000,48,16000,12],"brakeFluid":[32000,24],"brakes":[16000,12],"cabin":[24000,18],"cool":[168000,84,120000,60],"oil":[8000,6],"plug":[168000,126],"rotate":[8000,0]},[16000,12]],
     [{"air":[48000,36],"beltCheck":[64000,48,16000,12],"brakeFluid":[32000,24],"brakes":[16000,12],"cabin":[24000,18],"cool":[168000,84,120000,60],"oil":[8000,6],"plug":[168000,0],"rotate":[8000,0]},[16000,12]],
     [{"air":[48000,24],"brakes":[24000,12],"cabin":[24000,12],"oil":[12000,6],"oilSevere":[6000,3],"rotate":[12000,0]},null],
     [{"cabin":[24000,12],"cool":[168000,84,120000,60],"oil":[12000,6],"oilSevere":[6000,3]},null],
     [{"air":[48000,24],"brakes":[24000,12],"cabin":[24000,12],"oil":[12000,6],"oilSevere":[6000,3],"plug":[168000,84],"rotate":[12000,0]},null],
     [{"air":[48000,24],"brakes":[24000,12],"cabin":[24000,12],"cool":[96000,48,48000,24],"oil":[12000,6],"oilSevere":[6000,3],"plug":[168000,84],"rotate":[12000,0]},null],
     [{"air":[48000,24],"brakes":[24000,12],"cabin":[24000,12],"cool":[96000,48,48000,24],"oil":[12000,6],"oilSevere":[6000,3],"plug":[168000,84]},null],
     [{"air":[48000,24],"beltCheck":[96000,48,24000,12],"brakeFluid":[48000,24],"brakes":[24000,12],"cabin":[24000,12],"cool":[168000,84,120000,60],"oil":[12000,6],"oilSevere":[6000,3],"plug":[168000,84]},[24000,12]],
     [{"air":[48000,24],"beltCheck":[96000,48,24000,12],"brakes":[24000,12],"cabin":[24000,12],"cool":[96000,48,48000,24],"oil":[12000,6],"oilSevere":[6000,3]},null],
     [{"air":[48000,36],"beltCheck":[64000,48,16000,12],"brakeFluid":[32000,24],"brakes":[16000,12],"cabin":[24000,18],"cool":[168000,84,120000,60],"oil":[8000,6]},[16000,12]],
     [{"air":[48000,24],"brakeFluid":[48000,24],"brakes":[24000,12],"cabin":[24000,12],"cool":[168000,84,120000,60],"oil":[12000,6],"oilSevere":[6000,3],"plug":[168000,84]},[24000,12]],
     [{"cabin":[24000,12],"cool":[96000,48,48000,24],"oil":[12000,6],"oilSevere":[6000,3]},null],
     [{"air":[48000,24],"cool":[168000,84,120000,60],"oil":[12000,6],"oilSevere":[6000,3]},null],
     [{"air":[48000,24],"beltCheck":[96000,48,24000,12],"brakeFluid":[48000,24],"brakes":[24000,12],"cabin":[24000,12],"cool":[168000,84,120000,60],"oil":[12000,6],"oilSevere":[6000,3]},[24000,12]],
     [{"air":[48000,36],"beltCheck":[64000,48,16000,12],"brakeFluid":[32000,24],"brakes":[16000,12],"cabin":[24000,18],"cool":[168000,84,120000,60],"oil":[8000,6],"plug":[168000,0]},[16000,12]],
     [{"air":[48000,24],"beltCheck":[96000,48,24000,12],"brakeFluid":[48000,24],"brakes":[24000,12],"cabin":[24000,12],"cool":[168000,84,120000,60],"oil":[12000,6],"oilSevere":[8000,6],"plug":[168000,0]},[16000,12]],
     [{"air":[48000,36],"beltCheck":[64000,48,16000,12],"brakeFluid":[32000,24],"brakes":[16000,12],"cabin":[24000,18],"cool":[168000,84,120000,60],"oil":[8000,6],"plug":[168000,126]},[16000,12]],
     [{"air":[48000,24],"brakeFluid":[48000,24],"cabin":[24000,12],"cool":[168000,84,120000,60],"oil":[12000,6],"oilSevere":[6000,3],"plug":[168000,84]},[24000,12]],
     [{"air":[48000,24],"beltCheck":[96000,48,24000,12],"brakeFluid":[48000,24],"cabin":[24000,12],"cool":[168000,84,120000,60],"oil":[12000,6],"oilSevere":[6000,3],"plug":[168000,84],"rotate":[12000,0]},[24000,12]],
     [{"air":[48000,24],"brakeFluid":[48000,24],"brakes":[24000,12],"cabin":[24000,12],"cool":[168000,84,120000,60],"oil":[12000,6],"oilSevere":[6000,3],"plug":[168000,84],"rotate":[12000,0]},[24000,12]],
     [{"air":[50000,0],"beltCheck":[40000,24,20000,12],"brakeFluid":[0,24],"brakes":[20000,12],"cabin":[20000,12],"cool":[40000,24],"oil":[10000,6],"plug":[100000,0]},null],
     [{"air":[50000,0],"beltCheck":[40000,24,20000,12],"brakeFluid":[0,24],"brakes":[20000,12],"cabin":[20000,12],"cool":[40000,24],"oil":[10000,6]},null],
     [{"air":[50000,0],"beltCheck":[40000,24,20000,12],"brakes":[20000,12],"cabin":[20000,12],"cool":[40000,24],"oil":[10000,6]},null],
     [{"brakeFluid":[48000,24],"brakes":[24000,12],"cabin":[24000,12],"inverter":[200000,180,120000,60],"rotate":[12000,6]},[24000,12]],
     [{"air":[48000,24],"beltCheck":[96000,48,24000,12],"brakeFluid":[48000,24],"brakes":[24000,12],"cool":[168000,84,120000,60],"oil":[12000,6],"oilSevere":[6000,3],"plug":[168000,84],"rotate":[12000,0]},[24000,12]],
     [{"air":[48000,24],"beltCheck":[96000,48,24000,12],"brakeFluid":[48000,24],"brakes":[24000,12],"cool":[168000,84,120000,60],"oil":[12000,6],"oilSevere":[8000,6],"plug":[168000,0],"rotate":[12000,0]},[16000,12]],
     [{"air":[48000,24],"beltCheck":[96000,48,24000,12],"brakeFluid":[48000,24],"brakes":[24000,12],"cool":[168000,84,120000,60],"oil":[12000,6],"oilSevere":[8000,6],"plug":[168000,84]},[16000,12]],
     [{"air":[48000,36],"beltCheck":[64000,48,16000,12],"brakeFluid":[32000,24],"brakes":[16000,12],"cabin":[24000,18],"cool":[168000,84,120000,60],"inverter":[200000,180,120000,60],"oil":[8000,6],"plug":[168000,126]},[16000,12]],
     [{"air":[48000,36],"brakeFluid":[32000,24],"brakes":[16000,12],"cabin":[24000,18],"cool":[168000,84,120000,60],"oil":[8000,6]},[16000,12]],
     [{"air":[48000,36],"beltCheck":[64000,48,16000,12],"brakeFluid":[32000,24],"cabin":[24000,18],"cool":[168000,84,120000,60],"oil":[8000,6],"plug":[168000,0]},[16000,12]],
     [{"oil":[8000,6]},null],
     [{"air":[48000,36],"brakeFluid":[32000,24],"cabin":[24000,18],"cool":[168000,84,120000,60],"oil":[8000,6],"plug":[168000,126]},[16000,12]],
     [{"air":[48000,36],"brakeFluid":[32000,24],"brakes":[16000,12],"cabin":[24000,18],"cool":[168000,84,120000,60],"oil":[8000,6],"plug":[168000,126]},[16000,12]],
     [{"air":[48000,36],"beltCheck":[64000,48,16000,12],"brakeFluid":[32000,24],"cabin":[24000,18],"cool":[168000,84,120000,60],"oil":[8000,6],"plug":[168000,126]},[16000,12]],
     [{"air":[48000,36],"beltCheck":[64000,48,16000,12],"brakeFluid":[32000,24],"brakes":[16000,12],"cabin":[24000,18],"cool":[168000,84,120000,60],"inverter":[200000,180,120000,60],"oil":[8000,6],"plug":[168000,126],"rotate":[8000,0]},[16000,12]],
     [{"air":[48000,24],"beltCheck":[96000,48,24000,12],"brakeFluid":[48000,24],"brakes":[24000,12],"cabin":[24000,12],"cool":[168000,84,120000,60],"oil":[12000,6],"oilSevere":[8000,6],"plug":[168000,84]},[16000,12]],
     [{"air":[48000,24],"beltCheck":[96000,48,24000,12],"brakeFluid":[48000,24],"brakes":[24000,12],"cabin":[24000,12],"cool":[168000,84,120000,60],"oil":[12000,6],"oilSevere":[8000,6],"plug":[168000,84],"rotate":[12000,6]},[16000,12]],
     [{"air":[48000,36],"beltCheck":[64000,48,16000,12],"brakeFluid":[32000,24],"brakes":[16000,12],"cabin":[24000,18],"cool":[168000,84,120000,60],"oil":[8000,6],"rotate":[8000,0]},[16000,12]],
     [{"air":[48000,24],"beltCheck":[96000,48,24000,12],"brakeFluid":[48000,24],"brakes":[24000,12],"cabin":[24000,12],"cool":[168000,84,120000,60],"oil":[12000,6],"oilSevere":[8000,6],"plug":[168000,0],"rotate":[12000,0]},[16000,12]],
     [{"beltCheck":[64000,48,16000,12],"brakeFluid":[32000,24],"brakes":[16000,12],"cabin":[24000,18],"oil":[16000,12]},[16000,12]],
     [{"air":[48000,36],"beltCheck":[64000,48,16000,12],"brakeFluid":[32000,24],"brakes":[16000,12],"cabin":[24000,18],"cool":[168000,84,120000,60],"oil":[16000,12],"plug":[168000,0]},[16000,12]],
     [{"air":[48000,36],"beltCheck":[64000,48,16000,12],"brakeFluid":[32000,24],"brakes":[16000,12],"cabin":[24000,18],"cool":[168000,84,120000,60],"oil":[16000,12],"plug":[168000,126]},[16000,12]],
     [{"brakeFluid":[48000,24],"brakes":[24000,12],"cabin":[24000,12],"rotate":[12000,6]},[24000,12]],
     [{"air":[48000,36],"beltCheck":[64000,48,16000,12],"brakeFluid":[32000,24],"brakes":[16000,12],"cabin":[16000,12],"cool":[168000,84,120000,60],"oil":[16000,12],"plug":[168000,126],"rotate":[8000,6]},[16000,12]],
     [{"air":[48000,36],"beltCheck":[64000,48,16000,12],"brakeFluid":[32000,24],"brakes":[16000,12],"cabin":[24000,18],"cool":[168000,84,120000,60],"oil":[16000,12],"plug":[168000,126],"rotate":[8000,6]},[16000,12]],
     [{"air":[48000,36],"beltCheck":[64000,48,16000,12],"brakes":[16000,12],"cabin":[24000,18],"cool":[168000,84,120000,60],"oil":[16000,12],"plug":[168000,126],"rotate":[8000,6]},null],
     [{"air":[48000,48],"beltCheck":[48000,48,12000,12],"brakeFluid":[24000,24],"brakes":[12000,12],"cabin":[18000,18],"cool":[168000,84,120000,60],"oil":[12000,12],"plug":[168000,168]},[12000,12]],
     [{"air":[48000,48],"brakeFluid":[24000,24],"brakes":[12000,12],"cabin":[18000,18],"cool":[168000,84,120000,60],"oil":[12000,12],"plug":[168000,168],"rotate":[12000,12]},[12000,12]],
     [{"beltCheck":[64000,48,16000,12],"brakeFluid":[32000,24],"brakes":[16000,12],"cabin":[24000,18],"cool":[168000,84,120000,60],"oil":[16000,12],"plug":[168000,126]},[16000,12]],
     [{"air":[48000,36],"beltCheck":[96000,72,16000,12],"brakeFluid":[32000,24],"brakes":[16000,12],"cabin":[24000,18],"cool":[168000,84,120000,60],"oil":[16000,12],"plug":[168000,126]},[16000,12]],
     [{"air":[48000,36],"beltCheck":[96000,72,16000,12],"brakeFluid":[32000,24],"brakes":[16000,12],"cabin":[24000,18],"cool":[168000,84,120000,60],"oil":[16000,12]},[16000,12]],
     [{"air":[48000,48],"brakeFluid":[24000,24],"brakes":[12000,12],"cabin":[12000,12],"cool":[168000,84,120000,60],"oil":[12000,12],"plug":[168000,168]},[12000,12]],
     [{"air":[48000,36],"beltCheck":[64000,48,16000,12],"brakeFluid":[32000,24],"brakes":[16000,12],"cabin":[16000,12],"cool":[168000,126,120000,60],"oil":[16000,12],"plug":[168000,126],"rotate":[16000,12]},[16000,12]],
     [{"air":[30000,24],"beltCheck":[60000,48,15000,12],"brakes":[15000,12],"cabin":[15000,12],"cool":[60000,48,30000,24],"oil":[7500,6],"oilSevere":[3750,3],"plug":[105000,84]},null],
     [{"air":[30000,24],"beltCheck":[60000,48,15000,12],"brakes":[15000,12],"cabin":[15000,12],"cool":[60000,48,30000,24],"oil":[7500,6],"oilSevere":[3750,3],"plug":[105000,84],"rotate":[7500,0]},null],
     [{"air":[30000,24],"beltCheck":[60000,48,15000,12],"brakes":[15000,12],"cool":[60000,48,30000,24],"oil":[7500,6],"oilSevere":[3750,3],"plug":[105000,84]},null],
     [{"brakes":[15000,12],"cabin":[15000,12],"oil":[7500,6],"oilSevere":[3750,3]},null],
     [{"air":[30000,24],"brakes":[15000,12],"cabin":[15000,12],"oil":[7500,6],"oilSevere":[3750,3],"plug":[105000,84]},null],
     [{"air":[30000,24],"brakes":[15000,12],"cabin":[15000,12],"oil":[7500,6],"oilSevere":[3750,3],"rotate":[7500,0]},null],
     [{"air":[30000,24],"brakes":[15000,12],"cabin":[15000,12],"oil":[7500,6],"oilSevere":[3750,3],"plug":[105000,84],"rotate":[7500,0]},null],
     [{"air":[30000,24],"brakes":[15000,12],"cabin":[15000,12],"cool":[60000,48,30000,24],"oil":[7500,6],"oilSevere":[3750,3],"plug":[105000,84],"rotate":[7500,0]},null],
     [{"air":[30000,24],"brakes":[15000,12],"cabin":[15000,12],"cool":[60000,48,30000,24],"oil":[7500,6],"oilSevere":[3750,3],"plug":[105000,84]},null],
     [{"air":[30000,24],"cabin":[15000,12],"cool":[60000,48,30000,24],"oil":[7500,6],"oilSevere":[3750,3]},null],
     [{"air":[30000,0],"beltCheck":[24000,24,12000,12],"brakeFluid":[0,36,0,24],"brakes":[12000,12],"cabin":[12000,12],"cool":[24000,24],"oil":[6000,6],"plug":[60000,0]},null],
     [{"air":[30000,24],"beltCheck":[60000,48,15000,12],"brakes":[15000,12],"cabin":[15000,12],"cool":[60000,48,30000,24],"oil":[3750,3],"plug":[105000,84],"rotate":[7500,0]},null],
     [{"air":[30000,24],"beltCheck":[60000,48,15000,12],"brakeFluid":[30000,24],"brakes":[15000,12],"cool":[105000,84,75000,60],"oil":[3750,3],"plug":[105000,84],"rotate":[7500,0]},[15000,12]],
     [{"air":[30000,0],"beltCheck":[24000,24,12000,12],"brakeFluid":[0,24],"brakes":[12000,12],"cabin":[12000,12],"cool":[24000,24],"oil":[6000,6],"plug":[60000,0]},null],
     [{"air":[30000,24],"beltCheck":[60000,48,15000,12],"brakeFluid":[30000,24],"brakes":[15000,12],"cabin":[15000,12],"cool":[105000,84,75000,60],"oil":[3750,3],"plug":[105000,84],"rotate":[7500,0]},[15000,12]],
     [{"air":[30000,0],"beltCheck":[24000,24,12000,12],"brakeFluid":[0,24],"brakes":[12000,12],"cabin":[12000,12],"cool":[24000,24],"oil":[6000,6]},null],
     [{"brakeFluid":[30000,24],"brakes":[15000,12],"cabin":[15000,12],"inverter":[125000,180,75000,60],"rotate":[7500,6]},[15000,12]],
     [{"air":[30000,36],"beltCheck":[40000,48,10000,12],"brakeFluid":[20000,24],"brakes":[10000,12],"cabin":[15000,18],"cool":[105000,84,75000,60],"oil":[5000,6],"plug":[105000,126],"rotate":[5000,0]},[10000,12]],
     [{"air":[30000,36],"beltCheck":[40000,48,10000,12],"brakeFluid":[20000,24],"brakes":[10000,12],"cabin":[15000,18],"cool":[105000,84,75000,60],"oil":[3750,3],"plug":[105000,126],"rotate":[5000,0]},[10000,12]],
     [{"air":[30000,36],"beltCheck":[40000,48,10000,12],"brakeFluid":[20000,24],"brakes":[10000,12],"cabin":[15000,18],"cool":[105000,84,75000,60],"oil":[3750,3],"plug":[105000,0],"rotate":[5000,0]},[10000,12]],
     [{"air":[30000,36],"beltCheck":[40000,48,10000,12],"brakeFluid":[20000,24],"brakes":[10000,12],"cabin":[15000,18],"cool":[105000,84,75000,60],"oil":[5000,6],"plug":[105000,126]},[10000,12]],
     [{"air":[30000,36],"brakeFluid":[20000,24],"cabin":[15000,18],"cool":[105000,84,75000,60],"oil":[10000,12],"plug":[105000,0]},[10000,12]],
     [{"air":[30000,36],"beltCheck":[40000,48,10000,12],"brakeFluid":[20000,24],"brakes":[10000,12],"cabin":[15000,18],"cool":[105000,84,75000,60],"oil":[5000,6],"plug":[105000,0]},[10000,12]],
     [{"air":[30000,36],"beltCheck":[40000,48,10000,12],"brakeFluid":[20000,24],"brakes":[10000,12],"cabin":[15000,18],"cool":[105000,84,75000,60],"inverter":[125000,180,75000,60],"oil":[5000,6],"plug":[105000,0]},[10000,12]],
     [{"beltCheck":[40000,48,10000,12],"brakeFluid":[20000,24],"brakes":[10000,12],"cabin":[15000,18],"cool":[105000,84,75000,60],"oil":[5000,6],"plug":[105000,0]},[10000,12]],
     [{"air":[30000,24],"beltCheck":[60000,48,15000,12],"brakeFluid":[30000,24],"brakes":[15000,12],"cabin":[15000,12],"cool":[105000,84,75000,60],"oil":[7500,6],"oilSevere":[5000,6],"plug":[105000,0]},[10000,12]],
     [{"air":[30000,36],"beltCheck":[40000,48,10000,12],"brakeFluid":[20000,24],"brakes":[10000,12],"cabin":[15000,18],"cool":[105000,84,75000,60],"oil":[5000,6],"rotate":[5000,0]},[10000,12]],
     [{"air":[30000,36],"beltCheck":[40000,48,10000,12],"brakeFluid":[20000,24],"brakes":[10000,12],"cabin":[15000,18],"cool":[105000,84,75000,60],"oil":[5000,6],"plug":[105000,0],"rotate":[5000,0]},[10000,12]],
     [{"air":[30000,24],"beltCheck":[60000,48,15000,12],"brakeFluid":[30000,24],"brakes":[15000,12],"cool":[105000,84,75000,60],"oil":[7500,6],"oilSevere":[5000,6],"plug":[105000,0],"rotate":[7500,0]},[10000,12]],
     [{"air":[30000,24],"beltCheck":[60000,48,15000,12],"brakeFluid":[30000,24],"brakes":[15000,12],"cool":[105000,84,75000,60],"oil":[7500,6],"oilSevere":[5000,6],"plug":[105000,84]},[10000,12]],
     [{"air":[30000,36],"beltCheck":[40000,48,10000,12],"brakeFluid":[20000,24],"brakes":[10000,12],"cabin":[15000,18],"cool":[105000,84,75000,60],"inverter":[125000,180,75000,60],"oil":[5000,6],"plug":[105000,0],"rotate":[5000,0]},[10000,12]],
     [{"air":[30000,36],"beltCheck":[40000,48,10000,12],"brakeFluid":[20000,24],"brakes":[10000,12],"cabin":[15000,18],"cool":[105000,84,75000,60],"oil":[5000,6]},[10000,12]],
     [{"air":[30000,36],"brakeFluid":[20000,24],"cabin":[15000,18],"cool":[105000,84,75000,60],"oil":[10000,12],"plug":[105000,126]},[10000,12]],
     [{"air":[30000,48],"beltCheck":[30000,48,7500,12],"brakeFluid":[15000,24],"brakes":[7500,12],"cabin":[11250,18],"cool":[105000,84,75000,60],"oil":[7500,12],"plug":[105000,0],"rotate":[7500,0]},[7500,12]],
     [{"air":[30000,48],"beltCheck":[30000,48,7500,12],"brakeFluid":[15000,24],"brakes":[7500,12],"cabin":[7500,12],"cool":[105000,84,75000,60],"oil":[7500,12],"plug":[105000,168],"rotate":[7500,12]},[7500,12]],
     [{"air":[30000,36],"beltCheck":[40000,48,10000,12],"brakeFluid":[20000,24],"brakes":[10000,12],"cabin":[15000,18],"cool":[105000,84,75000,60],"oil":[10000,12],"plug":[105000,0],"rotate":[5000,0]},[10000,12]],
     [{"air":[30000,36],"beltCheck":[30000,48,7500,12],"brakeFluid":[20000,24],"brakes":[10000,12],"cabin":[15000,18],"cool":[105000,84,75000,60],"oil":[10000,12],"plug":[105000,0],"rotate":[5000,0]},[10000,12]],
     [{"air":[30000,36],"brakeFluid":[20000,24],"cabin":[15000,18],"cool":[105000,84,75000,60],"oil":[5000,6],"plug":[105000,0],"rotate":[5000,0]},[10000,12]],
     [{"brakeFluid":[30000,24],"brakes":[15000,12],"cabin":[15000,12],"inverter":[125000,180,75000,60]},[15000,12]],
     [{"air":[30000,36],"beltCheck":[40000,48,10000,12],"cool":[105000,84,75000,60],"oil":[10000,12],"plug":[105000,0]},null],
     [{"air":[30000,36],"beltCheck":[40000,48,10000,12],"brakeFluid":[20000,24],"brakes":[10000,12],"cabin":[15000,18],"cool":[105000,84,75000,60],"oil":[10000,12],"plug":[105000,126],"rotate":[5000,6]},[10000,12]],
     [{"air":[30000,36],"beltCheck":[40000,48,10000,12],"brakeFluid":[20000,24],"brakes":[10000,12],"cabin":[10000,12],"cool":[105000,84,75000,60],"oil":[10000,12],"plug":[105000,126],"rotate":[5000,6]},[10000,12]],
     [{"air":[30000,48],"beltCheck":[30000,48,7500,12],"brakeFluid":[15000,24],"brakes":[7500,12],"cabin":[11250,18],"cool":[105000,84,75000,60],"oil":[7500,12],"plug":[105000,168],"rotate":[7500,12]},[7500,12]],
     [{"air":[30000,24],"beltCheck":[60000,48,15000,12],"brakeFluid":[30000,24],"brakes":[15000,12],"cabin":[15000,12],"cool":[105000,84,75000,60],"oil":[7500,6],"oilSevere":[5000,6],"plug":[105000,84],"rotate":[7500,6]},[10000,12]],
     [{"brakeFluid":[30000,24],"brakes":[15000,12],"cabin":[15000,12],"rotate":[7500,6]},[15000,12]],
     [{"air":[30000,36],"beltCheck":[30000,48,7500,12],"brakeFluid":[20000,24],"brakes":[10000,12],"cabin":[15000,18,5000,6],"cool":[105000,84,75000,60],"oil":[10000,12],"plug":[105000,126],"rotate":[5000,6]},[10000,12]],
     [{"air":[30000,36],"beltCheck":[40000,48,10000,12],"brakeFluid":[20000,24],"brakes":[10000,12],"cabin":[15000,18],"cool":[105000,84,75000,60],"oil":[10000,12],"plug":[105000,126]},[10000,12]],
     [{"air":[30000,36],"beltCheck":[60000,72,10000,12],"brakeFluid":[20000,24],"brakes":[10000,12],"cabin":[15000,18],"cool":[105000,84,75000,60],"oil":[10000,12],"plug":[105000,126]},[10000,12]],
     [{"air":[30000,36],"beltCheck":[60000,72,10000,12],"brakeFluid":[20000,24],"brakes":[10000,12],"cabin":[15000,18],"cool":[105000,84,75000,60],"oil":[10000,12]},[10000,12]],
     [{"air":[30000,24],"cabin":[15000,12],"oil":[7500,6],"oilSevere":[5000,6]},null],
     [{"air":[30000,36],"brakeFluid":[20000,24],"cabin":[10000,12],"oil":[10000,12],"plug":[105000,126],"rotate":[10000,12]},[10000,12]],
     [{"air":[30000,36],"beltCheck":[40000,48,10000,12],"brakeFluid":[20000,24],"brakes":[10000,12],"cabin":[10000,12],"cool":[105000,126,75000,60],"oil":[10000,12],"plug":[105000,126],"rotate":[10000,12]},[10000,12]],
     [{"air":[30000,36],"beltCheck":[60000,72,10000,12],"brakeFluid":[20000,24],"brakes":[10000,12],"cabin":[10000,12],"cool":[105000,84,75000,60],"oil":[10000,12],"plug":[60000,72],"rotate":[10000,12]},[10000,12]]][i];
    const link=["https://maintenance-schedules.infiniti.ca/maintenance-schedules/{year}/{slug}/components/?LocaleID=en_CA&MakeID=68&RegionID=2","https://maintenance-schedules.nissan.ca/maintenance-schedules/{year}/{slug}/components/engine-oil-and-filter/?LocaleID=en_CA&MakeID=67&RegionID=2","https://maintenance-schedules.nissan.ca/maintenance-schedules/{year}/{slug}/components/?LocaleID=en_CA&MakeID=67&RegionID=2","https://maintenance-schedules.nissan.ca/maintenance-schedules/{year}/{slug}/components/?LocaleID=en_CA&MakeID=67&ModelID=892&RegionID=2&YearID=2005","https://maintenance-schedules.nissan.ca/maintenance-schedules/{year}/{slug}/components/?LocaleID=en_CA&RegionID=2","https://maintenance-schedules.infiniti.ca/maintenance-schedules/{year}/{slug}/components/?LocaleID=en_CA&RegionID=2","https://maintenance-schedules.infiniti.ca/maintenance-schedules/{year}/{slug}/components/engine-oil-and-filter/?LocaleID=en_CA&MakeID=68&RegionID=2","https://maintenance-schedules.nissan.ca/maintenance-schedules/{year}/{slug}/components/?LocaleID=en_CA&MakeID=67&ModelID=891&RegionID=2&YearID=2022","https://www.infinitiusa.com/maintenance-schedules/{year}/{slug}/components/?LocaleID=en_US&RegionID=1","https://www.infinitiusa.com/maintenance-schedules/{year}/{slug}/components/?LocaleID=en_US&MakeID=68&RegionID=1","https://www.nissanusa.com/maintenance-schedules/{year}/{slug}/components/?LocaleID=en_US&MakeID=67&RegionID=1","https://maintenance-schedules.infinitiusa.com/maintenance-schedules/{year}/{slug}/components/?LocaleID=en_US&MakeID=68&RegionID=1","https://www.nissanusa.com/maintenance-schedules/{year}/{slug}/components/?LocaleID=en_US&RegionID=1","https://www.nissanusa.com/maintenance-schedules/{year}/{slug}/components/?LocaleID=en_US&MakeID=67&ModelID=6807&RegionID=1&YearID=2019","https://maintenance-schedules.nissanusa.com/maintenance-schedules/{year}/{slug}/components/?LocaleID=en_US&MakeID=67&RegionID=1"][j].replace("{year}",y).replace("{slug}",slug);
    const note=["These are selected service intervals. Check the full schedule for your trim, equipment and driving conditions. Follow any earlier reminder.","以下列出部分保養週期。請依車型、配備及行車情況查閱完整保養表，並遵從較早出現的保養提示。","以下列出部分保养周期。请按车型、配置及驾驶情况查阅完整保养表，并遵循较早出现的保养提示。","일부 정비 주기만 표시됩니다. 트림, 장착 사양 및 운행 조건에 맞는 전체 정비표를 확인하세요. 정비 알림이 먼저 뜨면 그에 따르세요."];
    if(severe){
     const d=severe[0].toLocaleString("en-US")+(ca?" km":" mi"),m=severe[1];
     note[0]+=" Under severe use, change brake fluid every "+d+" or "+m+" months, whichever comes first.";
     note[1]+=" 嚴苛使用時，每 "+d+" 或 "+m+" 個月更換煞車油，以先到者為準。";
     note[2]+=" 严苛使用时，每 "+d+" 或 "+m+" 个月更换制动液，以先到者为准。";
     note[3]+=" 가혹 운행 시에는 "+d+" 또는 "+m+"개월 중 먼저 도래하는 시점마다 브레이크액을 교환하세요.";
    }
    if(slug==="gt-r"){
     note[0]+=" Track use and high fluid temperatures can require extra service. See the GT-R performance instructions.";
     note[1]+=" 賽道駕駛或油液溫度過高時，請參考 GT-R 高性能駕駛的額外保養要求。";
     note[2]+=" 赛道驾驶或油液温度过高时，请参考 GT-R 高性能驾驶的额外保养要求。";
     note[3]+=" 서킷을 주행하거나 오일·소모액의 온도가 높아지면 추가 정비가 필요할 수 있습니다. GT-R 고성능 주행 지침을 확인하세요.";
    }
    return found(q,link,"specific",note.join("|"));
   }
  }


  // Mitsubishi Canada service charts, 2024 edition. VIN-dependent work has no fixed rule here.
  if(ca&&b==="Mitsubishi"&&y<=2024){
   const book=page=>"https://img1.d2cmedia.ca/globalpages/cb65d6db6b06d17/Mitsubishi/4d57c337-c77e-6298-dcc2-1ba674b4523e/2024-Mitsubishi-Service-Packages-EN.pdf#page="+page;
   const out=/^OUTLANDER\b/.test(s)&&!/SPORT/.test(s);
   if(out&&y>=2018&&kind==="PHEV"){
    const rules={oil:[8000,5],rotate:[8000,5],brakeFluid:y<2023?[56000,35]:[48000,30]};
    if(y>=2023)Object.assign(rules,{cabin:[16000,10],air:[32000,20],brakes:[16000,10],brakeLines:[16000,10],boots:[16000,10],kit:[16000,10],beltCheck:[32000,20],exhaust:[32000,20],suspension:[32000,20],steering:[32000,20],fuelLines:[32000,20]});
    const note=y<2023?
     "Service 3 includes both air filters and brake service. Use the chart’s individual distances, including 74,000 km at 45 months.|第 3 項保養包括更換引擎及車廂空氣濾芯和保養煞車。請按表中各次里數安排，包括 45 個月或 74,000 公里。|第 3 项保养包括更换发动机及车厢空气滤芯和保养制动系统。请按表中各次里程安排，包括 45 个月或 74,000 公里。|서비스 3에는 엔진 에어 필터와 에어컨 필터, 브레이크 정비가 포함됩니다. 45개월의 74,000km 기준을 비롯해 정비표에 명시된 각 주행거리를 따르세요.":
     "Replace the keyless remote battery every 24,000 km or 15 months. The longer inspection includes the high-voltage wiring.|每 24,000 公里或 15 個月更換遙控鑰匙電池。詳細檢查包括高壓電線。|每 24,000 公里或 15 个月更换遥控钥匙电池。详细检查包括高压电线。|24,000km 또는 15개월마다 리모컨 키의 배터리를 교환하세요. 주기가 더 긴 점검에는 고전압 배선도 포함됩니다.";
    const first=["First engine coolant change at 192,000 km or 96 months. Iridium plugs at 168,000 km or 105 months. Use the earlier limit for each.","首次更換引擎冷卻液為 192,000 公里或 96 個月，銥金火嘴為 168,000 公里或 105 個月，各以先到者為準。","首次更换发动机冷却液为 192,000 公里或 96 个月，铱金火花塞为 168,000 公里或 105 个月，各以先到者为准。","엔진 냉각수는 192,000km 또는 96개월에 처음 교환하세요. 이리듐 점화 플러그는 168,000km 또는 105개월에 교환하세요. 각 항목은 주행거리와 기간 중 먼저 도래하는 시점을 따르세요."];
    return found(rules,book(y<2023?5:6),"specific",note.split("|").map((v,i)=>v+" "+first[i]).join("|"));
   }
   if(!kind&&!/PHEV|PLUG.IN|HYBRID/.test(s)){
    const lancer=/^LANCER\b/.test(s),sport=/\b(?:EVO(?:LUTION)?|RALLIART|TURBO)\b/i.test(s+" "+engine);
    if(lancer&&sport&&y>=2008&&y<=2015&&/^2(?:\.0)?\s*L\b/i.test(engine)){
     const spec={oil:[5000,3],brakeService:[25000,15]},marks={};
     // Packages B, C and D follow a nonuniform series. Keep all three
     // schedules anchored to the printed vehicle milestones.
     for(const key of ["brakes","brakeLines","boots","beltCheck","rearDiffCheck",...(/^M5$/.test(r.gear)?["mtCheck"]:[]),
      "steering","suspension","cooling","exhaust","valveCheck"]){
      const major=["steering","suspension","cooling","exhaust","valveCheck"].includes(key);
      const distances=major?[20000,25000]:[10000,20000,25000];
      marks[key]=Array.from({length:6},(_,i)=>distances.map(d=>d+i*25000)).flat().map(d=>[d,3*d/5000]);
      spec[key]=marks[key][0];
     }
     return found(spec,book(3),"specific",
      "At C and D, check the all-wheel control pump reservoir. If equipped, check the twin-clutch transmission for leaks and fluid level. The inspection table covers 150,000 km or 90 months.|C 及 D 級保養時，檢查四輪控制泵儲液罐。如配備雙離合器變速箱，檢查漏油及油位。檢查表涵蓋 150,000 公里或 90 個月。|C 和 D 级保养时，检查四轮控制泵储液罐。如配备双离合器变速箱，检查漏油及油位。检查表涵盖 150,000 公里或 90 个月。|C 및 D 정비 시 사륜 구동 제어 펌프의 저장 탱크를 점검하세요. 듀얼 클러치 변속기 차량은 오일 누유와 유량을 점검하세요. 표의 점검 범위는 150,000km 또는 90개월입니다.",{marks});
    }
    const page=(out&&y>=2010&&y<=2020||lancer&&!sport&&y>=2010&&y<=2017&&/^(?:M5|AV6?)$/.test(r.gear))?1:
      (/^RVR\b/.test(s)&&y>=2011||/^MIRAGE$/.test(s)&&y>=2014||/^ECLIPSE CROSS\b/.test(s)&&y>=2018)?2:0;
    if(page){
     const spec={oil:[8000,5],brakes:[8000,5],brakeLines:[8000,5],boots:[8000,5],beltCheck:[8000,5],airCheck:[16000,10],
      cabinCheck:[16000,10],brakeService:[24000,15],steering:[24000,15],suspension:[24000,15],cooling:[24000,15],
      exhaust:[24000,15],valveCheck:[24000,15],drumCheck:[24000,15]};
     if(/^M\d/.test(r.gear))spec.mtCheck=[8000,5];
     if(["AWD","4WD"].includes(r.drive))spec.rearDiffCheck=[8000,5];
     return found(spec,book(page),"specific",
      "Packages B and D also include a cabin filter check. Fluid changes, spark plugs and belt replacement depend on your vehicle’s identification number. Check the service booklet for those items.|B 及 D 套餐亦包括檢查車廂空氣濾芯。油液、火嘴及皮帶的更換週期視車身號碼而定，請核對保養手冊。|B 及 D 套餐也包括检查车厢空气滤芯。油液、火花塞及皮带的更换周期视车辆识别码而定，请核对保养手册。|B와 D 패키지에는 에어컨 필터 점검도 포함됩니다. 오일과 액류, 점화 플러그 및 벨트의 교환 시기는 차대번호에 따라 다릅니다. 해당 항목은 정비 수첩에서 확인하세요.");
    }
   }
  }
  // Preserve Suzuki’s fractional month limits in the service clock.
  if((us||ca)&&b==="Suzuki"&&!kind){
   const archive=path=>"https://www.carmanualsonline.info/suzuki-"+path;
   const manualBox=/^M(?:anual|5|6)/i.test(r.gear);
   const auto=/^(?:A[45]|Automatic [45]-spd)$/i.test(r.gear);
   if(us&&((y===2007||y===2008)&&/^FORENZA\b/.test(s)||y===2008&&/^RENO\b/.test(s))&&/^2\.0 L/.test(engine)){
    const path=y===2007?"forenza-2007":s.startsWith("RENO")?"reno-2008-1-g":"forenza-2008-1-g";
    const rules={oil:[7500,6],oilSevere:[3750,3],rotate:[7500,0],air:[30000,24],beltCheck:[7500,6]};
    if(y===2008)rules.cool=[150000,60];
    return found(rules,archive(path+"-owners-manual/21/"),"specific",
     "Follow section 6 for the timing belt and transmission. Check the coolant type before service. Short trips and heavy use can require earlier oil changes.|正時皮帶和變速箱保養請參閱第 6 節。請先核對冷卻液規格。經常短途或高負荷行駛可能需要提早換油。|正时皮带和变速箱保养请参阅第 6 节。请先核对冷却液规格。经常短途或高负荷行驶可能需要提前换油。|타이밍 벨트와 변속기는 6장의 지침을 따르세요. 정비 전에 냉각수 종류를 확인하세요. 단거리 주행과 가혹 운행 시에는 오일을 더 일찍 교환해야 할 수 있습니다.");
   }
   if((y===2007||y===2008)&&/^XL-?7\b/.test(s)&&/^3\.6 L/.test(engine)){
    const url=y===2007?archive("xl7-2007-2-g-owners-manual/25/"):"https://www.manualowl.com/am/Suzuki/2008-XL7/Manual/1246?page="+(ca?233:228);
    return found({oil:[0,ca?10:12],fuelLines:[ca?40000:25000,0],exhaust:[ca?40000:25000,0]},url,"monitor",ca?
     "Follow the oil reminder if earlier. Rotate tires every 8,000 to 13,000 km. Check fuel and exhaust systems at the first service after each listed distance.|如換油提示提早亮起，請依提示保養。每 8,000 至 13,000 公里將輪胎換位。每次達到所列里數後，於首次保養時檢查燃油和排氣系統。|如换油提示提前亮起，请按提示保养。每 8,000 至 13,000 公里将轮胎换位。每次达到所列里程后，在首次保养时检查燃油和排气系统。|오일 교환 알림이 먼저 뜨면 그에 따르세요. 8,000~13,000km마다 타이어 위치를 교환하세요. 표시된 각 거리를 지난 후 처음으로 정비를 받을 때 연료 및 배기 계통을 점검하세요.":
     "Follow the oil reminder if earlier. Rotate tires every 5,000 to 8,000 miles. Check fuel and exhaust systems at the first service after each listed distance.|如換油提示提早亮起，請依提示保養。每 5,000 至 8,000 英里將輪胎換位。每次達到所列里數後，於首次保養時檢查燃油和排氣系統。|如换油提示提前亮起，请按提示保养。每 5,000 至 8,000 英里将轮胎换位。每次达到所列里程后，在首次保养时检查燃油和排气系统。|오일 교환 알림이 먼저 뜨면 그에 따르세요. 5,000~8,000마일마다 타이어 위치를 교환하세요. 표시된 각 거리를 지난 후 처음으로 정비를 받을 때 연료 및 배기 계통을 점검하세요.");
   }
   const aerio=y===2007&&/^AERIO\b/.test(s)&&/^2\.3 L/.test(engine);
   const vitara=/^GRAND VITARA(?: 4WD| AWD| 4X4)?$/.test(s);
   const gv=vitara&&/^2\.7 L/.test(engine)&&(y===2007||y===2008);
   if(us&&vitara&&y===2009&&/^(2\.4|3\.2) L/.test(engine)){
    const rules={oil:[7500,7.5],air:[30000,30],beltCheck:[30000,30],cooling:[30000,30],exhaust:[30000,30],fuelLines:[30000,30],plug:[60000,60]};
    if(auto)rules.at=[105000,0];
    return found(rules,"https://www.manualowl.com/am/Suzuki/2009-Grand%20Vitara/Manual/1247?page=224","specific","Normal use. Change oil and filter every 7,500 miles or 7½ months, whichever comes first. Check the coolant type and severe driving table for other work.|一般使用時每 7,500 英里或 7 個半月更換機油及機油濾芯，以先到者為準。其他保養請按冷卻液規格及嚴苛行車保養表核對。|一般使用时每 7,500 英里或 7 个半月更换机油及机油滤芯，以先到者为准。其他保养请按冷却液规格及严苛工况保养表核对。|일반 운행 기준입니다. 7,500마일 또는 7.5개월 중 먼저 도달하는 시점마다 오일과 필터를 교환하세요. 기타 작업은 냉각수 종류와 가혹 조건 정비표를 확인하세요.");
   }
   const sx=/^SX-?4\b/.test(s)&&/^2\.0 L/.test(engine)&&(y===2008||y===2009||us&&y===2010);
   const kiz=us&&y===2010&&/^KIZASHI\b/.test(s)&&/^2\.4 L/.test(engine);
   if(aerio||gv||sx||kiz){
    const source=aerio?archive("aerio-2007-1-g-owners-manual/16/"):
     gv?archive(y===2007?"grand-vitara-2007-3-g-owners-manual/15":"grand-vitara-2008-3-g-owners-manual/21/"):
     kiz?archive("kizashi-2010-1-g-owners-manual/29/"):
     y===2008?archive("sx4-2008-1-g-owners-manual/?srch=maintenance+schedule"):
     y===2009?"https://www.manualslib.com/manual/232353/Suzuki-2009-Sx4-Sedan.html?page=194":
     archive("sx4-2010-1-g-owners-manual/21/");
    const d=ca?50000:30000;
    const rules={oil:[ca?12500:7500,7.5],air:[d,30],beltCheck:[d,30],cooling:[d,30],exhaust:[d,30],fuelLines:[d,30],plug:[d*2,60]};
    if(y<=2008)rules.cool=[d,30];
    if(y!==2009){
     rules.brakeFluid=[d*2,60];
     if(!aerio)rules.cabin=[d,30];
    }
    if(gv)rules.belt=[d*2,60];
    if((gv||aerio)&&manualBox)rules.mt=[d,30];
    if(auto&&y<=2009)rules.at=[ca?175000:105000,0];
    const unit=ca?["12,500 km","12,500 公里","12,500 公里","12,500km"]:["7,500 miles","7,500 英里","7,500 英里","7,500마일"];
    const note=["Normal use on paved roads. Change engine oil and filter every "+unit[0]+" or 7½ months, whichever comes first. Check the severe-use table for shorter intervals.","一般鋪裝道路行駛時，每 "+unit[1]+" 或 7 個半月更換機油和濾芯，以先到者為準。嚴苛行駛請查閱手冊中的較短週期。","一般铺装道路行驶时，每 "+unit[2]+" 或 7 个半月更换机油和滤芯，以先到者为准。严苛工况请查阅手册中的较短周期。","포장도로에서 일반 운행 시 "+unit[3]+" 또는 7.5개월 중 먼저 도래하는 시점마다 엔진 오일과 필터를 교환하세요. 단축된 정비 주기는 가혹 운행 정비표를 확인하세요."];
    if(y>=2009){
     note[0]+=" Check Suzuki’s blue and green coolant schedules separately.";
     note[1]+="請按鈴木藍色或綠色冷卻液的相應週期保養。";
     note[2]+="请按铃木蓝色或绿色冷却液的相应周期保养。";
     note[3]+=" 스즈키의 파란색 냉각수와 녹색 냉각수는 교환 주기를 각각 확인하세요.";
    }
    return found(rules,source,"specific",note.join("|"));
   }
  }

  // NRCan's Canadian variants sometimes carry body, emissions or shift-indicator
  // suffixes. Reuse a verified Canadian profile only when the configuration matches.
  if(ca&&b==="Mazda"&&window.LaneMazda&&y>=2005&&y<=2026){
   const names={"MX-5 MIATA":"MX-5","MAZDASPEED MX-5 TURBO":"MX-5","TRIBUTE 4X4":"Tribute","TRIBUTE FFV":"Tribute","TRIBUTE 4X4 FFV":"Tribute","MAZDA5 WAGON":"Mazda5","CX-7 4X4 TURBO":"CX-7","CX-9 4X4":"CX-9","MAZDA3 DI 4-DOOR":"Mazda3","MAZDA3 DI 5-DOOR":"Mazda3","MAZDA3 L5X":"Mazda3","MAZDA3 LFX":"Mazda3","MAZDA6 (I-ELOOP)":"Mazda6","MAZDA6 (SIL)":"Mazda6","CX-5 (SIL)":"CX-5","MX-5 (SIL)":"MX-5","CX-3 (SIL)":"CX-3","CX-5 (CYLINDER DEACTIVATION)":"CX-5","CX-5 DIESEL 4WD":"CX-5","CX-70 SC PHEV 4WD":"CX-70"};
   const name=names[s],box=/^(A|AS|M)(\d+)$/.exec(r.gear),size=engine.match(/^(\d+\.\d) L/)?.[1];
   if(name&&box&&size){
    const matches=window.LaneMazda.rows.filter(a=>a.year===y&&a.model===name&&a.verified&&
     a.gear===box[2]+(box[1]==="M"?"MT":"AT")&&a.engine.startsWith(size+"L")&&
     (!r.drive||a.drive===r.drive||r.drive==="4WD"&&a.drive==="AWD")&&
     (s!=="TRIBUTE FFV"||a.drive==="FWD")&&
     /Turbo/.test(a.engine)===(/TURBO|DIESEL/.test(s))&&
     /Diesel/.test(a.engine)===(kind==="Diesel")&&/PHEV/.test(a.engine)===(kind==="PHEV")&&
     (!/^MAZDA3 /.test(s)||/SKYACTIV/.test(a.engine)===s.startsWith("MAZDA3 DI")));
    const a=matches[0];
    if(a&&matches.every(o=>o.profile===a.profile&&o.sources[0]===a.sources[0]))
     return found(window.LaneMazda.profiles[a.profile],a.sources[0],"specific","",{visits:a.visits,water:matches.every(o=>o.water===a.water)&&a.water,plugReview:a.plugReview});
   }
  }

  if((ca||us)&&b==="Mazda"&&y===2026&&/^CX-50 4WD$|^CX-50 (?:TURBO|HYBRID) 4WD$/.test(s)&&/^2\.5 L · 4 cyl/.test(engine)){
   const k=ca?16000:10000;
   const note="Follow the wrench if it comes on sooner. The shorter oil interval applies to extended idling or low speeds, driving mainly on unpaved roads or frequent mountain driving.|扳手提示較早出現時，請提前保養。經常長時間怠速、低速行駛，或主要行駛於未鋪裝道路或山路，應採用較短的換油週期。|扳手提示较早出现时，请提前保养。经常长时间怠速、低速行驶，或主要行驶于未铺装道路或山路，应采用较短的换油周期。|렌치 모양의 정비 표시등이 먼저 켜지면 그에 따르세요. 장시간 공회전이나 저속 주행, 주로 비포장도로를 달리거나 산길 운행이 잦은 경우에는 더 짧은 오일 교환 주기를 적용하세요.";
   // The US catalogue identifies the hybrid by engine and eCVT.
   if(kind==="HEV"&&(s==="CX-50 HYBRID 4WD"||us&&s==="CX-50 4WD"&&r.drive==="4WD"&&
      engine==="2.5 L · 4 cyl · HEV"&&r.gear==="Automatic (variable gear ratios)")){
    const m=(km,mi)=>ca?km:mi;
    const q={oil:[k,12],oilSevere:[k/2,6],rotate:[k,0],cabin:[3*k,24],plug:[m(192000,120000),0],
     cool:[m(160000,100000),0,m(80000,50000),0],coolEV:[m(240000,150000),0,m(80000,50000),0]};
    const visits={brakes:1,coolantCheck:1,brakeLines:2,brakeFluid:2,steering:2,suspension:2,boots:2,bolts:2,fuelLines:2,air:4,exhaust:4,emissions:4};
    if(ca)visits.body=1;
    return found(q,"https://manualzz.com/doc/87599854/mazda-cx-50-hybrid-2026-owner-s-manual","specific",note,{flexible:true,visits});
   }
   if(!kind&&/^(?:AS6|Automatic \(S6\))$/.test(r.gear)){
    const turbo=/TURBO/i.test(s+" "+engine);
    return found({oil:[k,12],oilSevere:[k/2,6],plug:turbo?[4*k,0]:[ca?120000:75000,0],cool:[12*k,120,6*k,60],cabin:[3*k,24],rotate:[k,0]},
     "https://www.mazdausa.com/siteassets/global-resources/vehicle-resources/owner-manuals/2026/cx-50/2026-cx-50-schedule-maintenance.pdf","specific",note,{flexible:true,visits:{air:3}});
   }
  }
  if(us&&b==="Mazda"&&s==="SPEED 3"&&!kind&&/^2\.3 L/.test(engine)&&/^Manual 6/.test(r.gear)&&[2008,2012].includes(y)){
   const path=y===2008?"2008/mazdaspeed3/2008-mazdaspeed3-maintenance-schedule.pdf":"2012/mazdaspeed3/2012-mazda-speed-3-owners-manual.pdf#page=376";
   const annual=[15000,12],twoYears=[30000,24],service=[7500,6],short=[5000,4];
   const rules={oil:service,oilSevere:short,rotate:[7500,0],plug:[75000,0],cabin:[y===2008?25000:30000,24],
    air:[37500,30],cool:[120000,120,60000,60],coolOther:[60000,48,0,24],valveCheck:[75000,0],
    brakes:annual,brakeLines:twoYears,steering:twoYears,suspension:twoYears,boots:twoYears,bolts:twoYears,
    fuelLines:twoYears,emissions:[60000,48],exhaust:[45000,60],beltCheck:[37500,30],locks:service,hinges:service};
   // US 2.3 turbo, Schedule 2. Keep all dependent tasks on the same selection.
   const schedule2={rotate:[5000,0],plug:[60000,0],air:twoYears,cabin:[25000,24],beltCheck:twoYears,
    coolantCheck:short,lights:short,tires:short,locks:short,hinges:short};
   return found(rules,"https://www.mazdausa.com/siteassets/pdf/owners-optimized/"+path,"specific",
    "Use Schedule 2 for repeated short trips, extended idling or other conditions listed in the manual. Check the radiator cap or nearby label for FL22 before selecting a coolant interval.|經常短程行駛、長時間怠速或符合手冊其他條件時，請用保養表 2。選擇冷卻液週期前，請查看水箱蓋或附近是否有 FL22 標記。|经常短途行驶、长时间怠速或符合手册其他条件时，请用保养表 2。选择冷却液周期前，请查看散热器盖或附近是否有 FL22 标记。|잦은 단거리 운행, 장시간 공회전 등 설명서의 조건에 해당하면 정비표 2를 따르세요. 냉각수 주기를 선택하기 전에 라디에이터 캡이나 주변에 FL22 표시가 있는지 확인하세요.",{schedule2});
  }
  if(us&&b==="Mazda"&&y===2019&&/^CX-5 [24]WD$/.test(s)&&kind==="Diesel"&&/^2\.2 L/.test(engine))
   return found({oil:[7500,12],oilSevere:[5000,6],cool:[120000,120,60000,60],rotate:[7500,0]},
    "https://www.mazdausa.com/siteassets/global-resources/vehicle-resources/owner-manuals/2019/cx-5d/2019-cx-5-diesel-scheduled-maintenance.pdf","specific","Follow the wrench if it appears earlier. Use the fixed schedule for dusty conditions or extended idling or low-speed driving. The diesel engine also has fuel filter and exhaust fluid requirements.|扳手提示較早出現時，請提前保養。多塵環境、長時間怠速或低速行駛請用固定週期。柴油引擎另有燃油濾芯及排氣處理液要求。|扳手提示较早出现时，请提前保养。多尘环境、长时间怠速或低速行驶请用固定周期。柴油发动机另有燃油滤芯及尾气处理液要求。|렌치 모양의 정비 표시등이 먼저 켜지면 그에 따르세요. 먼지가 많거나 장시간 공회전 또는 저속 주행을 하는 경우 고정 주기 정비표를 적용하세요. 디젤 엔진에는 연료 필터와 요소수 관련 정비 기준도 있습니다.",{flexible:true});
  if(us&&!kind&&(b==="Toyota"||b==="Scion")){
   const guideFor=id=>"https://assets.sia.toyota.com/publications/en/omms-s/"+id+"/pdf/"+id+".pdf";
   if(b==="Toyota"&&s==="GR SUPRA"&&y>=2020&&y<=2024&&(/^3\.0 L · 6 cyl/.test(engine)||y>=2021&&/^2\.0 L · 4 cyl/.test(engine))&&(/^Automatic \(S8\)/.test(r.gear)||y>=2023&&/^3\.0 L/.test(engine)&&/^Manual 6/.test(r.gear)))
    return found({oil:[10000,12],cabin:[20000,24],air:[40000,48],plug:[40000,48],brakeFluid:[30000,36,20000,24]},
     y===2024?"https://www.toyota.com/content/dam/toyota/brochures/pdf/2024/T-MMS-24Supra.pdf":guideFor("T-MMS-"+(y%100)+"Supra"),"specific",
     "The oil reminder can call for service sooner. The first brake fluid change has a longer interval than the ones that follow. Check the log for additional work and the separate track-use guidance.|請依較早出現的換油提示保養。首次更換煞車油的週期較長。其他項目和賽道使用要求請查閱手冊。|请依较早出现的换油提示保养。首次更换制动液的周期较长。其他项目和赛道使用要求请查阅手册。|오일 교환 알림에 따라 정비 시기가 앞당겨질 수 있습니다. 브레이크액은 최초 교환 주기가 이후 주기보다 깁니다. 추가 작업은 정비 기록표를 확인하고 서킷 주행 전용 지침도 확인하세요.",{flexible:true});
   if(b==="Toyota"&&s==="YARIS IA"&&/^1\.5 L/.test(engine)&&[2017,2018].includes(y))
    return found({oil:[7500,6],rotate:[7500,6],...(y===2018?{oilSevere:[5000,4]}:{})},guideFor("T-MMS-"+(y%100)+"iA"),"specific","The oil and tire intervals follow the maintenance log. Check the special operating conditions in the guide for earlier service.|換油及輪胎換位週期按保養記錄表列出。特殊行車條件下可能要提前保養，請參閱手冊。|换油及轮胎换位周期按保养记录表列出。特殊行车条件下可能要提前保养，请参阅手册。|엔진 오일 교환 및 타이어 정비 주기는 정비 기록표를 따릅니다. 안내서의 특수 운행 조건에 해당하면 정비 시기가 앞당겨질 수 있습니다.");
   const fr=b==="Scion"&&s==="FR-S"&&/^2\.0 L/.test(engine)&&[2014,2015,2016].includes(y);
   const gt=b==="Toyota"&&(s==="86"&&/^2\.0 L/.test(engine)&&[2017,2018,2019,2020].includes(y)||s==="GR 86"&&/^2\.4 L/.test(engine)&&[2022,2023,2027].includes(y));
   if((fr||gt)&&r.drive==="RWD"&&/^(Manual 6|Automatic \(S6\))/.test(r.gear)){
    const links={2014:"https://www.billswebspace.com/frs%20warranty-maintenance.pdf",2015:"https://assets.sia.toyota.com/publications/en/omms-s/S-MMS-15FR-S/pdf/2015_Scion_FRS_WMG_lr.pdf",2016:guideFor("S-MMS-16FR-S"),2019:"https://di-uploads-pod14.s3.us-east-1.amazonaws.com/maplewoodtoyota/uploads/2018/08/2019-86-Warranty-Maintenance-Guide.pdf#page=38",2023:"https://www.toyota.com/content/dam/toyota/brochures/pdf/2023/T-MMS-23_86.pdf",2027:"https://assets.sipb.toyota.com/publications/en/omms-s/T-MMS-2786/pdf/T-MMS-2786.pdf"};
    const jobs={oil:[7500,y===2027?6:7.5],cool:[fr?137500:135000,132,75000,72]};
    if(y!==2015)jobs.oilSevere=[3750,y===2022?7.5:y===2027?3:3.75];
    if(y===2027)jobs.plug=[60000,60];
    if([2014,2015,2016,2017,2018,2019].includes(y))Object.assign(jobs,{brakeFluid:[30000,30],brakeFluidSevere:[15000,15]});
    if(y===2019)Object.assign(jobs,{cabin:[15000,15],air:[30000,30],fuelFilter:[75000,75],plug:[60000,60],rotate:[7500,7.5],brakes:[15000,15],brakeLines:[15000,15],steering:[15000,15],suspension:[15000,15],rearDiffCheck:[15000,15]});
    const note=["Frequent short trips or extreme cold can shorten the oil interval. Check the guide for the exact conditions and time limit.","經常短途行車或嚴寒天氣可能縮短換油週期。適用條件及期限請查閱手冊。","经常短途行车或严寒天气可能缩短换油周期。适用条件及期限请查阅手册。","단거리 주행을 반복하거나 혹한에서 운행하면 엔진 오일 교환 주기가 짧아질 수 있습니다. 정확한 조건과 기한은 안내서를 확인하세요."];
    if(jobs.brakeFluidSevere){
     note[0]+=" The shorter brake fluid interval applies in high humidity or mountain areas.";
     note[1]+=" 高濕度或山區行車請用較短的煞車油週期。";
     note[2]+=" 高湿度或山区行车请用较短的制动液周期。";
     note[3]+=" 습도가 높은 환경이나 산악 지역에서는 단축된 브레이크액 교환 주기를 따르세요.";
    }
    return found(jobs,links[y]||guideFor("T-MMS-"+(y%100)+"86"),"specific",note.join("|"),{brakeHumidity:true});
   }
  }


  // MMNA warranty and maintenance booklets. Archived U.S. editions, each by model year.
  if(us&&b==="Mitsubishi"&&!kind&&y>=2005&&y<=2011){
    if(/^RAIDER PICKUP (2WD|4WD)$/.test(s)&&[2007,2009].includes(y)){
      if(y===2007)return found({oil:[6000,6],oilSevere:[3000,3],rotate:[6000,6]},"https://manuals.plus/m/0333950ccf3bdb1fa43bc45c2a0aa7604bd64fb1ca682bc3180fb202b7407320.pdf#page=35","specific",
        "Raider has its own schedule. Check the severe-use list before choosing an oil interval.|Raider 有獨立的保養表，請先核對嚴苛使用條件，再選擇換油週期。|Raider 有独立的保养表，请先核对严苛使用条件，再选择换油周期。|Raider에는 별도 정비 일정이 있습니다. 엔진 오일 교환 주기를 정하기 전에 가혹 운행 조건 목록을 확인하세요.");
      return found({oil:[6000,6],rotate:[6000,6],air:[30000,30],...(/^3\.7/.test(engine)?{plug:[30000,30]}:{})},"https://manuals.plus/m/e8044821ab74a5a382cce6cbcb125b094512f6925d7cba58d91b2a4ec8a9dfb0","specific",
        "Change oil and filter sooner if the oil reminder comes on. The 4.7 L engine uses two different spark plug schedules.|如換油提示提早亮起，請提早更換機油和濾芯。4.7 公升引擎有兩組火花塞，各有不同更換週期。|如换油提示提前亮起，请提前更换机油和滤芯。4.7 升发动机有两组火花塞，各有不同更换周期。|엔진 오일 교환 알림이 먼저 뜨면 오일과 필터를 일찍 교환하세요. 4.7 L 엔진은 점화 플러그 종류에 따라 두 가지 교환 주기를 적용합니다.");
    }
    if(y===2006&&s==="LANCER EVOLUTION"&&/^2\.0/.test(engine))return found({oil:[5000,5],oilSevere:[3750,4],air:[15000,15],cool:[30000,30],transfer:[30000,30],mt:[30000,30]},"https://manuals.plus/m/c18725b7eb55b8048099a6e81e6cd96e629bbc7dbdad53bcf839099f75a1af45.pdf#page=41","specific",
      "Evolution has its own schedule. For severe use, check the separate fluid and filter table starting on page 51.|Evolution 採用獨立保養表。嚴苛使用時，請查閱第 51 頁起的油液及濾芯週期。|Evolution 采用独立保养表。严苛使用时，请查阅第 51 页起的油液及滤芯周期。|Evolution에는 별도 정비 일정이 있습니다. 가혹 운행 시에는 51쪽부터 나오는 오일·소모액 및 필터 전용 정비표를 확인하세요.");
    if(/^(ECLIPSE( SPYDER)?|ENDEAVOR (2WD|4WD|AWD)|GALANT|LANCER( SPORTBACK)?|MONTERO|OUTLANDER( SPORT)? (2WD|4WD))$/.test(s)&&!/TURBO/i.test(engine)&&!(y>=2009&&s.startsWith("LANCER")&&r.drive==="AWD")){
      const books={
          "2005": "https://manuals.plus/m/e84b1997b8454c8e354466a5d06a04572f1b822d5d81cd2005ba26e19d9ae9d4.pdf#page=41",
          "2006": "https://manuals.plus/m/f4cb2304b7609d7e45b5d1d9f98a4fe516953e0be0dca67dbe145196ad621a76.pdf#page=41",
          "2007": "https://manuals.plus/m/6adc093eba0182bd1d0da541a49a22aeebe3aeba22e8602955305bba707f7fee.pdf#page=50",
          "2008": "https://www.manualslib.com/manual/882105/Mitsubishi-2008-Passenger-Car.html?page=40",
          "2009": "https://manuals.plus/m/4e0ee3bf740cdaaefa0e46dc6e15f8c050335ee7f0ade20c22c62dde23630219.pdf#page=40",
          "2010": "https://manuals.plus/m/54a015f58eb63e4ddbd419a3e4d6d326a55ad1ab4dd7b8ee506e8c8b6b9033cb.pdf#page=42",
          "2011": "https://manuals.plus/m/cb370753869e5a9f2d5334d61be88767b06cc1a5237635494397c882b403f3eb.pdf#page=41"
    };
      const data={oil:[7500,6],oilSevere:[3750,3],air:[30000,24],beltCheck:[30000,24]};
      if(y!==2008)data.cool=y===2011&&/^(LANCER|OUTLANDER)/.test(s)?[120000,96,90000,72]:[60000,48,30000,24];
      if(y>=2009)data.plug=[105000,84];
      return found(data,books[y],"specific","These are the regular non-turbo intervals. Plug timing, where shown, is for iridium plugs. Severe use brings the engine air filter forward to 15,000 miles or 12 months. Check the severe schedule for additional work.|這是非渦輪車型的一般保養週期。若列有火花塞週期，僅適用於銥合金火花塞。嚴苛使用時，引擎空氣濾芯需提早至每 15,000 英里或 12 個月更換，其他項目見嚴苛使用保養表。|这是非涡轮车型的一般保养周期。若列有火花塞周期，仅适用于铱合金火花塞。严苛使用时，发动机空气滤芯需提前至每 15,000 英里或 12 个月更换，其他项目见严苛使用保养表。|비터보 모델의 일반 운행 기준입니다. 점화 플러그 교환 주기가 표시된 경우 이리듐 플러그 기준입니다. 가혹 운행 시에는 엔진 에어 필터를 15,000마일 또는 12개월마다 교환하세요. 추가 작업은 가혹 운행 정비표를 확인하세요.");
    }
  }


  // Nissan / INFINITI North American component tables. An exact catalogue
  // identity points to year -> [interval profile, source pattern, model slug].
  // Only listed powertrains and fuel types are covered. No year interpolation.
  if((ca||us)&&(b==="Nissan"||b==="Infiniti")){
   const labels=["FX45 AWD","4.5 L · 8 cyl","G35 COUPE","3.5 L · 6 cyl","Q45","ARMADA 4X4","5.6 L · 8 cyl","G35X","M35X","M45","M45X","G37X AWD","3.7 L · 6 cyl","G37X AWD COUPE","G37X","370Z","ARMADA 4WD","M56","M56X","QX56 4WD","LEAF","BEV · 80 kW","QUEST","Q70","Q70 AWD","Q70 HYBRID","3.5 L · 6 cyl · HEV","QX60 HYBRID AWD","2.5 L · 4 cyl · HEV","Q50S RED SPORT AWD","3.0 L · 6 cyl","Q60S RED SPORT AWD","2.5 L · 4 cyl · Supercharged · HEV","QX60 HYBRID FWD"];
   const table={"CAI0-1-":{"2005":[0,0,"fx45"],"2007":[0,1,"fx45"]},
    "CAI2-3-":{"2007":[1,2,"g35"]},
    "CAI4-1-":{"2005":[0,3,"q45"]},
    "CAN5-6-":{"2005":[0,4,"armada"]},
    "CAI7-3-":{"2007":[1,2,"g35"]},
    "CAI8-3-":{"2008":[1,5,"m35"]},
    "CAI9-1-":{"2007":[0,6,"m45"],"2009":[0,7,"m45"]},
    "CAI10-1-":{"2009":[0,7,"m45"]},
    "CAI11-12-":{"2009":[1,2,"g37"]},
    "CAI13-12-":{"2009":[1,2,"g37"]},
    "CAI14-12-":{"2013":[2,8,"g37"]},
    "CAN15-12-":{"2013":[3,9,"370z"]},
    "CAN16-6-":{"2010":[4,10,"armada"]},
    "CAI17-6-":{"2012":[5,11,"m56"],"2013":[5,12,"m56"]},
    "CAI18-6-":{"2012":[5,11,"m56"],"2013":[5,12,"m56"]},
    "CAI19-6-":{"2013":[5,13,"qx56"]},
    "CAN20-21-BEV":{"2012":[6,14,"leaf"]},
    "CAN22-3-":{"2015":[7,15,"quest"]},
    "CAI23-12-":{"2014":[7,16,"q70"]},
    "CAI23-6-":{"2014":[7,16,"q70"]},
    "CAI24-12-":{"2014":[7,16,"q70"]},
    "CAI24-6-":{"2014":[7,16,"q70"]},
    "CAI25-26-HEV":{"2017":[8,17,"q70-hybrid"]},
    "CAI27-28-HEV":{"2015":[9,18,"qx60"],"2017":[11,19,"qx60-hybrid"]},
    "CAI29-30-":{"2017":[10,2,"q50"]},
    "CAI31-30-":{"2017":[12,20,"q60"]},
    "USI27-32-HEV":{"2017":[13,19,"qx60-hybrid"]},
    "USI33-32-HEV":{"2017":[13,19,"qx60-hybrid"]}};
   const lookup=table[c+b[0]+labels.indexOf(s)+"-"+labels.indexOf(engine)+"-"+(kind||"")]?.[y];
   if(lookup){
    const [i,j,slug]=lookup;
    const [q,severe]=[[{"oil":[12000,6],"oilSevere":[6000,3],"air":[48000,24],"cabin":[24000,12],"beltCheck":[96000,48,24000,12],"cool":[96000,48,48000,24],"plug":[169000,0]},null],
     [{"oil":[12000,6],"oilSevere":[6000,3]},null],
     [{"oil":[12000,6],"oilSevere":[6000,3],"air":[48000,24],"cabin":[24000,12],"beltCheck":[96000,48,24000,12],"plug":[168000,0],"brakeFluid":[48000,24]},[24000,12]],
     [{"oil":[12000,6],"oilSevere":[6000,3],"air":[48000,24],"cabin":[24000,12],"beltCheck":[96000,48,24000,12],"cool":[168000,84,120000,60],"brakeFluid":[48000,24]},[24000,12]],
     [{"oil":[12000,6],"oilSevere":[6000,3],"plug":[169000,0]},null],
     [{"oil":[12000,6],"oilSevere":[6000,3],"air":[48000,24],"cabin":[24000,12],"beltCheck":[96000,48,24000,12],"cool":[168000,84,120000,60],"plug":[168000,0],"brakeFluid":[48000,24]},[24000,12]],
     [{"brakeFluid":[48000,24],"cabin":[24000,12],"brakes":[24000,12]},[24000,12]],
     [{"oil":[8000,6],"air":[48000,36],"plug":[168000,0],"cool":[168000,84,120000,60]},null],
     [{"oil":[8000,6],"air":[48000,36],"plug":[168000,0],"rotate":[8000,0],"cool":[168000,84,120000,60],"inverter":[200000,180,120000,60],"brakeFluid":[16000,12],"brakes":[8000,6],"cabin":[24000,18]},null],
     [{"air":[48000,36],"beltCheck":[64000,48,16000,12],"cabin":[24000,18],"inverter":[200000,180,120000,60],"oil":[8000,6],"plug":[168000,126],"rotate":[8000,0]},null],
     [{"oil":[16000,12]},null],
     [{"oil":[8000,6],"air":[48000,36],"plug":[168000,0],"rotate":[8000,0],"cool":[168000,84,120000,60],"inverter":[200000,180,120000,60],"brakeFluid":[16000,12],"brakes":[8000,6],"cabin":[24000,18],"beltCheck":[64000,48,16000,12]},null],
     [{"air":[48000,36],"brakeFluid":[32000,24],"cabin":[24000,18],"cool":[168000,84,120000,60],"oil":[16000,12],"plug":[168000,0]},[16000,12]],
     [{"oil":[5000,6],"air":[30000,36],"plug":[105000,0],"rotate":[5000,0],"cool":[105000,84,75000,60],"inverter":[125000,180,75000,60],"brakeFluid":[20000,24],"brakes":[10000,12],"cabin":[15000,18],"beltCheck":[40000,48,10000,12]},[10000,12]]][i];
    const link=["https://www.nicoclub.com/service-manual?fsm_download=FX%2F2005+FX45-35%2Fma.pdf","https://www.nicoclub.com/service-manual?fsm_download=FX%2F2007+FX45-35%2Fma.pdf","https://maintenance-schedules.infiniti.ca/maintenance-schedules/{year}/{slug}/components/engine-oil-and-filter/?LocaleID=en_CA&MakeID=68&RegionID=2","https://www.nicoclub.com/service-manual?fsm_download=Q45%2F2005%2Fma.pdf","https://www.nicoclub.com/service-manual?fsm_download=Armada%2F2005%2Fma.pdf","https://maintenance-schedules.infiniti.ca/maintenance-schedules/{year}/{slug}/components/engine-oil-and-filter/?LocaleID=en_CA&RegionID=2","https://www.nicoclub.com/service-manual?fsm_download=M35+M37+M45+M56%2F2007+M45-M35%2Fma.pdf","https://www.nicoclub.com/service-manual?fsm_download=M35+M37+M45+M56%2F2009%2FMA.pdf","https://www.nicoclub.com/service-manual?fsm_download=G35+G37+Q40%2FG37%2FSedan%2F2013%2FMA.pdf","https://www.nicoclub.com/service-manual?fsm_download=370Z%2FCoupe%2F2013%2FMA.pdf","https://www.nicoclub.com/service-manual?fsm_download=Armada%2F2010%2FMA.pdf","https://www.nicoclub.com/service-manual?fsm_download=M35+M37+M45+M56%2F2012%2FMA.pdf","https://www.nicoclub.com/service-manual?fsm_download=M35+M37+M45+M56%2F2013%2FMA.pdf","https://www.nicoclub.com/service-manual?fsm_download=QX56%2F2013%2FMA.pdf","https://www.nicoclub.com/service-manual?fsm_download=Leaf%2F2012%2Fma.pdf","https://www.nicoclub.com/service-manual?fsm_download=Quest%2F2015%2Fma.pdf","https://www.nicoclub.com/service-manual?fsm_download=Q70%2F2014%2FMA.pdf","https://www.infinitiusa.com/content/dam/Infiniti/US/manuals_guides/q70_hybrid/2017/2017-infiniti-q70-hybrid-owner-manual.pdf","https://maintenance-schedules.infiniti.ca/maintenance-schedules/{year}/{slug}/components/?LocaleID=en_CA&RegionID=2","https://www.infinitiusa.com/content/dam/Infiniti/US/manuals_guides/qx60_hybrid/2017/2017-infiniti-qx60-hybrid-owner-manual.pdf","https://maintenance-schedules.infiniti.ca/maintenance-schedules/{year}/{slug}/components/?LocaleID=en_CA&MakeID=68&RegionID=2"][j].replace("{year}",y).replace("{slug}",slug);
    const note=["These are selected service intervals. Check the full schedule for your trim, equipment and driving conditions. Follow any earlier reminder.","以下列出部分保養週期。請依車型、配備及行車情況查閱完整保養表，並遵從較早出現的保養提示。","以下列出部分保养周期。请按车型、配置及驾驶情况查阅完整保养表，并遵循较早出现的保养提示。","일부 정비 주기만 표시됩니다. 트림, 장착 사양 및 운행 조건에 맞는 전체 정비표를 확인하세요. 정비 알림이 먼저 뜨면 그에 따르세요."];
    if(severe){
     const d=severe[0].toLocaleString("en-US")+(ca?" km":" mi"),m=severe[1];
     note[0]+=" Under severe use, change brake fluid every "+d+" or "+m+" months, whichever comes first.";
     note[1]+=" 嚴苛使用時，每 "+d+" 或 "+m+" 個月更換煞車油，以先到者為準。";
     note[2]+=" 严苛使用时，每 "+d+" 或 "+m+" 个月更换制动液，以先到者为准。";
     note[3]+=" 가혹 운행 시에는 "+d+" 또는 "+m+"개월 중 먼저 도래하는 시점마다 브레이크액을 교환하세요.";
    }
    if(ca&&(slug==="qx60-hybrid"||slug==="q70-hybrid")){
     note[0]+=" The Canadian schedule includes the severe-use brake checks and fluid interval.";
     note[1]+=" 加拿大保養表已包括嚴苛使用時的煞車檢查及煞車油更換週期。";
     note[2]+=" 加拿大保养表已包括严苛使用时的制动检查及制动液更换周期。";
     note[3]+=" 캐나다 정비표에는 가혹 운행 시의 브레이크 점검 및 브레이크액 교환 주기가 포함되어 있습니다.";
    }
    if(slug==="gt-r"){
     note[0]+=" Track use and high fluid temperatures can require extra service. See the GT-R performance instructions.";
     note[1]+=" 賽道駕駛或油液溫度過高時，請參考 GT-R 高性能駕駛的額外保養要求。";
     note[2]+=" 赛道驾驶或油液温度过高时，请参考 GT-R 高性能驾驶的额外保养要求。";
     note[3]+=" 서킷을 주행하거나 오일·소모액의 온도가 높아지면 추가 정비가 필요할 수 있습니다. GT-R 고성능 주행 지침을 확인하세요.";
    }
    return found(q,link,"specific",note.join("|"));
   }
  }


  if((ca||us)&&(b==="Acura"||b==="Honda")){
   const archive=note=>note.split("|").map((t,i)=>t+" "+["Source includes an archived owner’s manual.","資料包括車主手冊存檔。","资料包括车主手册存档。","출처에는 보관된 차량 사용 설명서가 포함되어 있습니다."][i]).join("|");
   if(kind==="BEV"){
    const document=b==="Acura"&&/^ZDX\b/.test(s)&&y===2024?"https://carmanuals2.com/acura/zdx-2024-owner-s-manual-125370/page-315/":b==="Honda"&&/^PROLOGUE\b/.test(s)?{"2024":"https://www.manual.nz/honda/prologue-2024/manual?p=290","2025":"https://carmanuals2.com/honda/prologue-2025-owner-s-manual-133113/page-293/","2026":"https://www.hmanuals.com/wp-content/uploads/pdf/2026-prologue.pdf#page=292"}[y]:null;
    if(document)return found({rotate:[ca?12000:7500,0],cabin:[ca?36000:22500,24],coolEV:[ca?240000:150000,60],brakeFluid:[0,60]},document,"specific",archive("In severe use, such as frequent towing or mostly driving in the mountains, the electric drive unit needs fresh fluid every 72,000 km (45,000 mi). See the manual for all conditions.|如經常拖載或主要在山區行駛，電動驅動單元油液每 72,000 公里（45,000 英里）更換一次。其他嚴苛條件請參閱手冊。|如经常拖载或主要在山区行驶，电动驱动单元油液每 72,000 公里（45,000 英里）更换一次。其他严苛条件请参阅手册。|견인을 자주 하거나 주로 산악 지역을 주행하는 등 가혹 운행 조건에서는 전기 구동 장치 오일을 72,000km(45,000마일)마다 교환해야 합니다. 전체 조건은 사용 설명서를 확인하세요."));
   }
   // Canada describes these A/0 model families with an open-ended “Current” range.
   if(ca&&y===2027&&(!kind||kind==="HEV")&&(b==="Honda"?/^(CIVIC|CR-V|PILOT|PASSPORT|HR-V|ODYSSEY)\b/:/^INTEGRA\b/).test(s))
    return found({oilLimit:[0,12],brakeFluid:[0,36]},"https://www."+b.toLowerCase()+".ca/-/media/Brands/"+b+"/Maintenance-Schedule/PDF/Maintenance-Minder-A0-Schedule---ENG.pdf","monitor",minder,{code:"A0"});
   if(us&&!kind){
    const link=b==="Honda"?(/^PILOT\b/.test(s)&&y===2024?"https://serra-honda-grandville.s3.amazonaws.com/brochures/2024/2024_pilot_owners_manual.pdf#page=691":/^PASSPORT\b/.test(s)&&y===2025?"https://serra-honda-grandville.s3.amazonaws.com/brochures/2025/2025_honda_passport_owners_manual.pdf#page=500":s==="CIVIC 5DR"?{2023:"https://cdn.dealereprocess.org/cdn/servicemanuals/honda/2023-civichatchback.pdf#page=704",2024:"https://device.report/m/e341cdc500d3d6771e4d7f5378f1749cc8605e0e4ed8095ef221c896b033a791"}[y]:null)
     :(/^RDX\b/.test(s)&&y===2024?"https://cdn.dealereprocess.org/cdn/servicemanuals/acura/2024-rdx.pdf#page=585":s==="TSX WAGON"?{2012:"https://manualzz.com/doc/52179543/acura-2012-tsx-sport-wagon-owner-s-manual",2013:"https://www.manualzz.com/doc/o/1x8pga/acura-tsx-2013-owner-s-manual-maintenance"}[y]:null);
    if(link)return found({oilLimit:[0,12],brakeFluid:[0,36]},link,"monitor",archive(minder),{code:"US"});
   }
   if(b==="Acura"){
    if(us&&s==="RLX HYBRID"&&kind==="HEV"){
     const ref={2016:"https://www.notice-facile.com/en/manual/1532686/acura%2Brlx-sport-hybrid-2016",2017:"https://www.manualslib.com/manual/3183883/Acura-Rlx-Sport-Hybrid-2017.html",2020:"https://www.manualslib.com/manual/1638775/Acura-Rlx-Sport-Hybrid-2020.html?page=70"}[y];
     if(ref)return found({brakeFluid:[0,36]},ref,"monitor",archive("Follow the dashboard for oil and other services. The interval below applies to brake fluid only.|機油及其他保養請按儀錶提示。以下期限只適用於煞車油。|机油及其他保养请按仪表提示。以下期限只适用于刹车油。|엔진 오일 교환을 비롯한 정비는 계기판 알림을 따르세요. 아래 주기는 브레이크액에만 적용됩니다."));
    }
    if(!kind&&((s==="NSX"&&y===2005&&/^3\.[02] L/.test(engine))||(s==="RSX"&&[2005,2006].includes(y)&&/^2\.0 L/.test(engine)))){
     const nsx=s==="NSX",ref=nsx?"https://techinfo.honda.com/rjanisis/pubs/OM/AH/BNS0505OM/enu/NS0505OM.pdf#page=145":y===2005?"https://techinfo.honda.com/rjanisis/pubs/OM/AH/BRS0505OM/enu/RS0505OM.pdf#page=158":"https://owners.honda.com/assets/ownerlink/model/own_man/acura/2006_RSX.pdf#page=173";
     const spec={oilLimit:ca?[nsx?6000:8000,6]:[nsx?7500:10000,12],brakeFluid:[0,36],cool:ca?[192000,120,96000,60]:[120000,120,60000,60]};
     if(!nsx)spec.rotate=[ca?16000:10000,0];
     if(/^M/.test(r.gear))spec.mt=ca?[96000,36]:[120000,72];
     if(/^A/.test(r.gear))spec.at=ca?[96000,36,48000,24]:[120000,72,90000,60];
     return found(spec,ref,"specific",ca?"Canada uses the severe schedule. See the manual for filter changes and special operating conditions.|加拿大採用嚴苛使用保養表。濾芯和特殊用車條件請參閱手冊。|加拿大采用严苛使用保养表。滤芯和特殊用车条件请参阅手册。|캐나다에서는 가혹 운행 정비표를 적용합니다. 필터 교환 및 특수 운행 조건은 사용 설명서를 확인하세요.":"These are normal U.S. intervals. Use the severe schedule for frequent short trips or other demanding conditions.|以下為美國正常使用週期。經常短途行車或其他嚴苛情況請按嚴苛使用表。|以下为美国正常使用周期。经常短途行车或其他严苛情况请按严苛使用表。|미국의 일반 운행 기준입니다. 단거리 주행을 자주 하거나 그 밖의 가혹 운행 조건에 해당하면 가혹 운행 정비표를 따르세요.");
    }
    if(ca&&y===2005&&s==="1.7EL"&&!kind)return found({oilLimit:[8000,6],rotate:[16000,0]},"https://www.manualzz.com/doc/38817301/acura-el-2005-car-owner%E2%80%99s-manual?lang=pt","specific",archive("Canadian service schedule. Check your booklet for the separate filter and fluid limits.|加拿大保養表。其他濾芯及油液週期請查看手冊。|加拿大保养表。其他滤芯及油液周期请查看手册。|캐나다 정비 일정입니다. 필터와 각종 오일·소모액의 개별 교환 기준은 정비 수첩을 확인하세요."));
   }
  }
  if(b==="Subaru"){
   if(ca){
    const gasBook=(y===2026||y===2027)&&!kind&&/^(BRZ|ASCENT|CROSSTREK|FORESTER|IMPREZA|OUTBACK|WRX)\b/.test(s)&&!/HYBRID|E-BOXER|PHEV/.test(s);
    const ref=gasBook?(y===2027?"https://viewer.joomag.com/2027-subaru-warranty-maintenance-roadside-assistance/0311301001781032671/p26":
     "https://viewer.joomag.com/2026-subaru-warranty-maintenance-roadside-assistance/0253326001761239794/p26"):
     y===2024&&s==="SOLTERRA AWD"&&kind==="BEV"?"https://viewer.joomag.com/2024-solterra-warranty-maintenance-warranty-maintenance-roadside-assistance/0613080001712947337/p24":null;
    if(ref){
     if(gasBook){
      const spec={visit:[10000,6],oil:[10000,6],oilSevere:[5000,3],air:[50000,30],brakeFluid:[50000,30],cabin:[20000,12],plug:[100000,60],cool:[220000,132,120000,72],brakes:[20000,12],rotate:[10000,6]};
      const sources=[ref.replace(/p26$/,"p27"),ref,ref.replace(/p26$/,"p28"),guide];
      Object.assign(spec,{brakeFluidSevere:[20000,15],brakeLines:[20000,12],parking:[20000,12],boots:[20000,12],
       steering:[20000,12],suspension:[20000,12],beltCheck:[50000,30],cooling:[50000,30],fuelLines:[50000,30],
       fuelFilter:[110000,66,0,0]});
      if(/^M/.test(r.gear))spec.clutchCheck=[20000,12];
      if(s!=="BRZ"){
       spec.frontDiffCheck=[50000,30];
       spec.rearDiffCheck=[50000,30];
       if(/^M/.test(r.gear))spec.mtCheck=[50000,30];
       if(/^A/.test(r.gear))spec.atCheck=[50000,30];
      }
      if(s==="BRZ"){
       spec.rearDiff=[96000,48];
       if(y===2026&&/^M/.test(r.gear))spec.mt=[96000,48];
       if(y===2026&&/^A/.test(r.gear))spec.at=[110000,66];
       sources.push("https://www.subaru.ca/WebPage.aspx?WebPageID=23036&WebSiteID=282");
      }
      return found(spec,ref,"specific","For mountain driving or high humidity, change brake fluid every 20,000 km or 15 months, whichever comes first. See the booklet for other severe conditions.|在山區或高濕度地區行駛，每 20,000 公里或 15 個月更換煞車油，以先到者為準。其他嚴苛條件請參閱手冊。|在山区或高湿度地区行驶，每 20,000 公里或 15 个月更换制动液，以先到者为准。其他严苛条件请参阅手册。|산악 지역을 주행하거나 습도가 높은 환경에서는 20,000km 또는 15개월 중 먼저 도래하는 시점마다 브레이크액을 교환하세요. 그 밖의 가혹 운행 조건은 정비 수첩을 확인하세요.",{sources,brakeHumidity:true});
     }

     if(y===2024){
      const table=ref.replace(/p24$/,"p25");
      return found({visit:[10000,6],rotate:[8000,6],brakes:[8000,6],cabin:[48000,0],coolEV:[192000,0,80000,0]},table,"specific","The Solterra EV table calls for tire rotation and a visual brake check at 8,000 km or 6 months, ahead of the general 10,000 km visit. Measure disc thickness and runout every 48,000 km.|Solterra 電動車保養表列明每 8,000 公里或 6 個月輪換輪胎並目視檢查煞車，早於一般的 10,000 公里保養。每 48,000 公里量度煞車碟厚度及偏擺。|Solterra 电动车保养表列明每 8,000 公里或 6 个月轮换轮胎并目视检查制动系统，早于一般的 10,000 公里保养。每 48,000 公里测量制动盘厚度及跳动。|Solterra 전기차 정비표에 따르면 일반 정비 시점인 10,000km보다 이른 8,000km 또는 6개월에 타이어 위치 교환과 브레이크 육안 점검이 필요합니다. 48,000km마다 브레이크 디스크 두께와 흔들림을 측정하세요.",{sources:[table,ref,guide]});
     }
    }
   }
   if(us&&/^SOLTERRA\b/.test(s)&&kind==="BEV"&&(y===2023||y===2024)){
    const spec={rotate:[5000,6],brakes:[5000,6],cabin:[30000,36]};
    if(y===2023)spec.coolEV=[120000,0,50000,0];
    return found(spec,y===2023?"https://techinfo.subaru.com/stis/doc/warrantyBooklet/5125115-Subaru_MSA5M2301M-text.PDF#page=17":"https://manuals.plus/m/da0ad45097f7faa02c54fca428f3617ec32408beb165887ad94d46f1e3c63f2a","specific","Subaru’s U.S. battery electric service chart shows routine visits through 60,000 miles. Check the booklet for dusty roads and heavy loads.|美國 Subaru 純電車保養表列出首 60,000 英里定期項目。多塵路面或重載請查閱手冊。|美国斯巴鲁纯电车保养表列出前 60,000 英里定期项目。多尘路面或重载请查阅手册。|스바루 미국 전기차 정비표에는 60,000마일까지의 정기 방문 일정이 나와 있습니다. 먼지가 많은 도로를 달리거나 무거운 짐을 싣고 운행하는 경우 정비 수첩을 확인하세요.");
   }
   if(us&&((s==="XV CROSSTREK HYBRID AWD"&&kind==="HEV"&&[2015,2016].includes(y))||(s==="CROSSTREK HYBRID AWD"&&kind==="PHEV"&&[2019,2020,2021,2023].includes(y)))){
    const ref={"2015":"https://techinfo.subaru.com/stis/doc/warrantyBooklet/2015_war_and_maint.pdf","2016":"https://techinfo.subaru.com/stis/doc/warrantyBooklet/2016_war_and_maint_101915.pdf","2019":"https://techinfo.subaru.com/stis/doc/warrantyBooklet/2019_war_and_maint_032019_S209_wHybridSup-2.pdf","2020":"https://techinfo.subaru.com/stis/doc/warrantyBooklet/2020_war_and_maint__020720.pdf","2021":"https://techinfo.subaru.com/stis/doc/warrantyBooklet/2021_war_and_maint__081120.pdf","2023":"https://techinfo.subaru.com/stis/doc/warrantyBooklet/2023_war_and_maint_060822.PDF"};
    return found({oil:[6000,6],oilSevere:[3000,3],rotate:[6000,6],brakes:[12000,12],air:[30000,30],brakeFluid:[30000,30],plug:[60000,60],cabin:[12000,12],fuelFilter:[72000,72],cool:[137500,132,75000,72],beltCheck:[30000,30]},ref[y],"specific","For mountain driving or high humidity, Subaru shortens the brake fluid interval to 15,000 miles or 15 months. See the notes on severe use and transmission fluid.|山區行駛或濕度高時，煞車油週期縮短至 15,000 英里或 15 個月。請參閱手冊的嚴苛使用及變速箱油註釋。|山区行驶或湿度高时，刹车油周期缩短至 15,000 英里或 15 个月。请参阅手册的严苛使用及变速箱油注释。|산악 지역을 주행하거나 습도가 높은 환경에서는 스바루의 브레이크액 교환 주기가 15,000마일 또는 15개월로 단축됩니다. 가혹 운행 및 변속기 오일 관련 주의 사항을 확인하세요.");
   }
  }

  if(us&&b==="Mazda"&&/^TRIBUTE HYBRID (?:2WD|4WD)$/.test(s)&&kind==="HEV"&&
     ((y===2008&&/^2\.3 L/.test(engine))||(y===2009&&/^2\.5 L/.test(engine)))){
    const book=y===2008?"https://www.mazdausa.com/siteassets/pdf/owners-optimized/2008/tribute-hev/2008-tribute-hybrid-owners-manual.pdf":"https://www.mazdausa.com/siteassets/global-resources/vehicle-resources/owner-manuals/2009/tribute-hev/2009-tribute-hybrid-owners-manual.pdf";
    return found({oilLimit:[10000,12]},book,"monitor","These are approximate limits for the standard oil life setting. Follow the display if it calls for service sooner. Check the shorter schedule for towing and other special conditions.|此為標準機油壽命設定的約略上限。若儀錶提前提示，請儘早保養。拖曳及其他特殊行駛情況請查看較短的保養周期。|这是标准机油寿命设置的大致上限。如仪表提前提示，请及时保养。拖曳及其他特殊工况请查看较短的保养周期。|오일 수명을 표준으로 설정한 경우의 대략적인 기준입니다. 차량에 정비 알림이 먼저 뜨면 그에 따르세요. 견인 등 특수 운행 조건에서는 단축된 정비 주기를 확인하세요.");
  }
  if(ca&&b==="Scion"&&y===2016&&!kind&&((s==="FR-S"&&/^2\.0 L/.test(engine))||(s==="TC"&&/^2\.5 L/.test(engine))||(s==="IM"&&/^1\.8 L/.test(engine)))){
   const spec={visit:[8000,6],oil:[16000,12],brakeFluid:[48000,36],cool:[160000,120,80000,60],plug:s==="FR-S"?[96000,72]:[192000,144]};
   if(s==="FR-S"){
    spec.fuelFilter=[96000,72];
    if(/^A/.test(r.gear))spec.at=[96000,72];
   }
   return found(spec,"https://s3.amazonaws.com/toyota.site.toyota-v5/tci-prod/toyota/media/pdf/2016_scion_manual_fr.pdf?ck=01272017115158","specific","The first visit includes an inspection. Oil and filter changes start with Service 2 under normal conditions. See pages 24–26 of the Canadian guide in French for the full list.|首次保養包括檢查。一般情況下，從第 2 級保養起更換機油和濾芯。詳見加拿大法文手冊第 24 至 26 頁。|首次保养包括检查。一般情况下，从第 2 级保养起更换机油和滤芯。详见加拿大法文手册第 24 至 26 页。|첫 방문에는 점검이 포함됩니다. 일반 운행 시 엔진 오일과 필터 교환은 서비스 2부터 시작합니다. 전체 항목은 프랑스어판 캐나다 안내서 24~26쪽을 확인하세요.");
  }
  // CONUEE sometimes lists only the trim. Match a published combination of trim,
  // engine and CVT. Return only the common schedule if names overlap.
  if(c==="MX"&&b==="Honda"&&(y===2025||y===2026)&&!kind&&r.gear==="Cvt"){
   const family=/^1\.5 L/.test(engine)&&/^(?:PRIME(?: CVT)?|SPORT CVT|TOURING CVT)$/.test(s)?"CITY":
     /^2\.0 L/.test(engine)&&/^(?:SPORT|UNIQ|TOURING)$/.test(s)?"HR-V":
     /^1\.5 L/.test(engine)&&/^(?:TURBO|TURBO PLUS)$/.test(s)?"CR-V":
     /^1\.5 L/.test(engine)&&y===2025&&s==="UNIQ"?"BR-V":"";
   const brochure={"CITY2025":"https://www.honda.mx/web/pdf/brochure/honda/Brochure_CITY_2025.pdf","CITY2026":"https://www.honda.mx/web/pdf/brochure/honda/Brochure_CITY_2026.pdf","BR-V2025":"https://www.honda.mx/web/pdf/brochure/honda/Brochure_BRV_2025.pdf","HR-V2025":"https://www.honda.mx/web/pdf/brochure/honda/Brochure_HRV_2025.pdf","HR-V2026":"https://www.honda.mx/web/pdf/brochure/honda/Brochure_HRV_2026.pdf","CR-V2025":"https://www.honda.mx/web/pdf/brochure/honda/Brochure_CRV_2025.pdf","CR-V2026":"https://rp.honda.mx/wp-content/documentos/531C_Honda_CR-V_2026_llega_con_mayor_seguridad.pdf"}[family+y];
   if(brochure){
    const link="https://www.honda.mx/web/pdf/maintenance/MenuServicioHonda.pdf";
    const note="The vehicle list shows a trim only. Confirm "+family+" in Honda México’s guide. Follow an earlier service message. Severe use adds an oil change at each 5,000 km.|車輛清單只列出版本名稱。請在墨西哥本田手冊核對 "+family+"。若較早收到保養提示，請依提示保養。嚴苛使用時每 5,000 公里加換機油。|车辆清单只列出版本名称。请在墨西哥本田手册核对 "+family+"。如提前收到保养提示，请按提示保养。严苛使用时每 5,000 公里加换机油。|차량 목록에는 트림명만 나와 있습니다. 혼다 멕시코 안내서에서 "+family+" 모델을 확인하세요. 정비 알림이 먼저 뜨면 그에 따르세요. 가혹 운행 시에는 5,000km마다 엔진 오일을 추가로 교환하세요.";
    return found({visit:[10000,12],oil:[10000,12]},link,"specific",note,{sources:[link,brochure]});
   }
  }

  // US workshop schedule extracts. Bind the archive to the engine, drive layout
  // and aspiration it names, and keep maintenance reminders separate.
  
  if((ca||us)&&b==="Suzuki"&&y===2010&&!kind&&/^EQUATOR (2WD|4WD|4X4)$/.test(s)&&[2.5,4].includes(parseFloat(engine))){
   const book=parseFloat(engine)===4?"https://charm.li/Suzuki/2010/Equator%202WD%20V6-4.0L/Repair%20and%20Diagnosis/Maintenance/Description%20and%20Operation/Periodic%20Maintenance/":"https://charm.li/Suzuki/2010/Equator%202WD%20L4-2.5L/Repair%20and%20Diagnosis/Maintenance/Description%20and%20Operation/Periodic%20Maintenance/";
   const annual=[us?15000:24000,12],half=[us?7500:12000,6];
   return found({oil:half,oilSevere:[us?3750:6000,3],plug:[us?105000:169000,0],air:[us?30000:48000,0],cool:[us?60000:96000,48,us?30000:48000,24],beltCheck:[us?60000:96000,48,...annual],cabin:annual,brakes:annual,brakeLines:annual},book,"specific","The North American chart covers both engines and includes 4WD. Use Schedule 1 for frequent short trips, prolonged idling, towing or dusty, muddy or salted roads. Check the severe-use chassis table as well. Service the cabin filter if fitted.|北美保養表涵蓋兩款引擎及四輪驅動。經常短途、長時間怠速、拖車或行駛於多塵、泥濘或撒鹽道路，請按保養表 1 並核對嚴苛環境下的底盤保養項目。冷氣濾芯項目只適用於配備該濾芯的車輛。|北美保养表涵盖两款发动机及四轮驱动。经常短途、长时间怠速、拖车或在多尘、泥泞或撒盐路面行驶，请按保养表 1 并核对严苛环境下的底盘保养项目。空调滤芯项目仅适用于配备该滤芯的车辆。|북미 정비표는 두 엔진 모두에 적용되며 4WD도 포함합니다. 잦은 단거리 주행, 장시간 공회전, 견인 또는 먼지나 진흙이 많거나 제설용 소금이 뿌려진 도로에서 운행할 때는 정비표 1을 따르세요. 가혹 운행용 섀시 정비표도 확인하세요. 실내 공기 필터가 장착된 차량은 해당 필터도 정비하세요.");
  }
  if(us&&!kind&&y<=2013&&["Mitsubishi","Suzuki","Isuzu","Subaru"].includes(b)){
   const sheet={
    "Mitsubishi|2005|Lancer Evolution|2.0|1|AWD":["Lancer Evolution L4-2.0L DOHC Turbo",{"oil":[5000,0]}],
    "Suzuki|2005|Forenza|2.0|0|FWD":["Forenza L4-2.0L",{"oil":[7500,0],"rotate":[7500,7.5]}],
    "Suzuki|2005|Forenza Wagon|2.0|0|FWD":["Forenza L4-2.0L",{"oil":[7500,0],"rotate":[7500,7.5]}],
    "Suzuki|2005|Grand Vitara 4WD|2.5|0|AWD":["Grand Vitara 4WD V6-2.5L",{"oil":[7500,0],"rotate":[7500,7.5]}],
    "Suzuki|2006|Aerio|2.3|0|FWD":["Aerio L4-2.3L",{"oil":[7500,0],"rotate":[7500,7.5]}],
    "Suzuki|2006|Aerio AWD|2.3|0|AWD":["Aerio L4-2.3L",{"oil":[7500,0],"rotate":[7500,7.5]}],
    "Suzuki|2006|Aerio SX|2.3|0|FWD":["Aerio L4-2.3L",{"oil":[7500,0],"rotate":[7500,7.5]}],
    "Suzuki|2006|Aerio SX AWD|2.3|0|AWD":["Aerio L4-2.3L",{"oil":[7500,0],"rotate":[7500,7.5]}],
    "Suzuki|2006|Reno|2.0|0|FWD":["Reno L4-2.0L",{"oil":[7500,0],"rotate":[7500,7.5]}],
    "Suzuki|2006|Grand Vitara|2.7|0|RWD":["Grand Vitara 2WD V6-2.7L",{"oil":[7500,0],"rotate":[7500,7.5]}],
    "Suzuki|2006|Forenza|2.0|0|FWD":["Forenza L4-2.0L",{"oil":[7500,0],"rotate":[7500,7.5]}],
    "Suzuki|2006|Forenza Wagon|2.0|0|FWD":["Forenza L4-2.0L",{"oil":[7500,0],"rotate":[7500,7.5]}],
    "Suzuki|2005|Grand Vitara|2.5|0|RWD":["Grand Vitara 2WD V6-2.5L",{"oil":[7500,0],"rotate":[7500,7.5]}],
    "Suzuki|2006|Grand Vitara AWD|2.7|0|AWD":["Grand Vitara 4WD V6-2.7L",{"oil":[7500,0],"rotate":[7500,7.5]}],
    "Suzuki|2006|Verona|2.5|0|FWD":["Verona L6-2.5L",{"oil":[7500,0],"rotate":[7500,7.5]}],
    "Isuzu|2008|i-370 Crew Cab 4WD|3.7|0|AWD":["i-370 4WD L5-3.7L",{"oilLimit":[7500,12]}],
    "Isuzu|2008|i-370 Crew Cab 2WD|3.7|0|RWD":["i-370 2WD L5-3.7L",{"oilLimit":[7500,12]}],
    "Isuzu|2008|i-370 Extended Cab 2WD|3.7|0|RWD":["i-370 2WD L5-3.7L",{"oilLimit":[7500,12]}],
    "Subaru|2009|Impreza AWD|2.5|0|AWD":["Impreza F4-2.5L SOHC",{"oil":[7500,7.5],"rotate":[7500,7.5]}],
    "Subaru|2009|Impreza Wagon/Outback SPT AWD|2.5|0|AWD":["Impreza F4-2.5L SOHC",{"oil":[7500,7.5],"rotate":[7500,7.5]}],
    "Subaru|2009|Outback Wagon AWD|2.5|0|AWD":["Outback F4-2.5L SOHC",{"oil":[7500,7.5],"rotate":[7500,7.5]}],
    "Subaru|2009|Forester AWD|2.5|1|AWD":["Forester F4-2.5L DOHC Turbo",{"oil":[3750,3.75]}],
    "Subaru|2009|Legacy AWD|2.5|0|AWD":["Legacy F4-2.5L SOHC",{"oil":[7500,7.5],"rotate":[7500,7.5]}],
    "Subaru|2009|Outback Wagon AWD|3.0|0|AWD":["Outback F6-3.0L DOHC",{"oil":[7500,7.5],"rotate":[7500,7.5]}],
    "Suzuki|2009|Equator 2WD|2.5|0|RWD":["Equator 2WD L4-2.5L",{"oil":[7500,6],"rotate":[7500,7.5]}],
    "Suzuki|2009|Equator 2WD|4.0|0|RWD":["Equator 2WD V6-4.0L",{"oil":[7500,6],"rotate":[7500,7.5]}],
    "Suzuki|2011|Kizashi|2.4|0|FWD":["Kizashi FWD L4-2.4L",{"oil":[7500,7.5],"rotate":[7500,7.5]}],
    "Suzuki|2011|Kizashi S|2.4|0|FWD":["Kizashi FWD L4-2.4L",{"oil":[7500,7.5],"rotate":[7500,7.5]}],
    "Suzuki|2012|Equator 2WD|2.5|0|RWD":["Equator 2WD L4-2.5L",{"oil":[7500,6],"rotate":[7500,7.5]}],
    "Suzuki|2012|Kizashi AWD|2.4|0|AWD":["Kizashi AWD L4-2.4L",{"oil":[7500,7.5],"rotate":[7500,7.5]}],
    "Suzuki|2012|Kizashi S AWD|2.4|0|AWD":["Kizashi AWD L4-2.4L",{"oil":[7500,7.5],"rotate":[7500,7.5]}],
    "Suzuki|2011|Equator 4WD|4.0|0|4WD":["Equator 4WD V6-4.0L",{"oil":[7500,6],"rotate":[7500,7.5]}],
    "Suzuki|2012|Equator 2WD|4.0|0|RWD":["Equator 2WD V6-4.0L",{"oil":[7500,6],"rotate":[7500,7.5]}],
    "Suzuki|2012|Equator 4WD|4.0|0|4WD":["Equator 4WD V6-4.0L",{"oil":[7500,6],"rotate":[7500,7.5]}],
    "Suzuki|2011|Grand Vitara|2.4|0|RWD":["Grand Vitara 2WD L4-2.4L",{"oil":[7500,7.5],"rotate":[7500,7.5]}],
    "Suzuki|2011|Kizashi AWD|2.4|0|AWD":["Kizashi AWD L4-2.4L",{"oil":[7500,7.5],"rotate":[7500,7.5]}],
    "Suzuki|2011|Kizashi S AWD|2.4|0|AWD":["Kizashi AWD L4-2.4L",{"oil":[7500,7.5],"rotate":[7500,7.5]}],
    "Suzuki|2011|Grand Vitara 4WD|2.4|0|4WD":["Grand Vitara 4WD L4-2.4L",{"oil":[7500,7.5],"rotate":[7500,7.5]}],
    "Suzuki|2012|Grand Vitara 4WD|2.4|0|4WD":["Grand Vitara 4WD L4-2.4L",{"oil":[7500,7.5],"rotate":[7500,7.5]}],
    "Suzuki|2012|Grand Vitara|2.4|0|RWD":["Grand Vitara 2WD L4-2.4L",{"oil":[7500,7.5],"rotate":[7500,7.5]}],
    "Suzuki|2010|Grand Vitara 4WD|3.2|0|4WD":["Grand Vitara 4WD V6-3.2L",{"oil":[7500,7.5],"rotate":[7500,7.5]}],
    "Suzuki|2010|Grand Vitara|3.2|0|RWD":["Grand Vitara 2WD V6-3.2L",{"oil":[7500,7.5],"rotate":[7500,7.5]}],
    "Suzuki|2012|Kizashi|2.4|0|FWD":["Kizashi FWD L4-2.4L",{"oil":[7500,7.5],"rotate":[7500,7.5]}],
    "Suzuki|2012|Kizashi S|2.4|0|FWD":["Kizashi FWD L4-2.4L",{"oil":[7500,7.5],"rotate":[7500,7.5]}],
    "Suzuki|2013|Kizashi AWD|2.4|0|AWD":["Kizashi AWD L4-2.4L",{"oil":[7500,7.5],"rotate":[7500,7.5]}],
    "Suzuki|2013|Kizashi S AWD|2.4|0|AWD":["Kizashi AWD L4-2.4L",{"oil":[7500,7.5],"rotate":[7500,7.5]}],
    "Suzuki|2011|SX4 AWD|2.0|0|AWD":["SX4 4WD L4-2.0L",{"oil":[7500,7.5],"rotate":[7500,7.5]}],
    "Suzuki|2011|SX4|2.0|0|FWD":["SX4 2WD L4-2.0L",{"oil":[7500,7.5],"rotate":[7500,7.5]}],
    "Suzuki|2011|SX4 Sedan|2.0|0|FWD":["SX4 2WD L4-2.0L",{"oil":[7500,7.5],"rotate":[7500,7.5]}],
    "Suzuki|2011|SX4 Sport/Anniversary Edition|2.0|0|FWD":["SX4 2WD L4-2.0L",{"oil":[7500,7.5],"rotate":[7500,7.5]}],
    "Suzuki|2012|SX4|2.0|0|FWD":["SX4 2WD L4-2.0L",{"oil":[7500,7.5],"rotate":[7500,7.5]}],
    "Suzuki|2012|SX4 Sedan|2.0|0|FWD":["SX4 2WD L4-2.0L",{"oil":[7500,7.5],"rotate":[7500,7.5]}],
    "Suzuki|2012|SX4 Sport|2.0|0|FWD":["SX4 2WD L4-2.0L",{"oil":[7500,7.5],"rotate":[7500,7.5]}],
    "Suzuki|2012|SX4 AWD|2.0|0|AWD":["SX4 4WD L4-2.0L",{"oil":[7500,7.5],"rotate":[7500,7.5]}],
    "Suzuki|2013|SX4 AWD|2.0|0|AWD":["SX4 4WD L4-2.0L",{"oil":[7500,7.5],"rotate":[7500,7.5]}],
    "Isuzu|2008|i-290 Extended Cab 2WD|2.9|0|RWD":["i-290 2WD L4-2.9L",{"oilLimit":[7500,12]}]
   }[[b,y,model,engine.split(" ")[0],Number(/Turbo/.test(engine)),r.drive].join("|")];
   if(sheet){
    const [car,rules]=sheet;
    const miles=(rules.oil||rules.oilLimit)[0];
    const base="https://charm.li/"+b+"/"+y+"/"+encodeURIComponent(car)+"/Repair%20and%20Diagnosis/Maintenance/Service%20Intervals/Normal%20Service/";
    const url=base+miles+"%20MI%20or%20"+(miles*1.6)+"%20KM/";
    const note="These normal-use items come from the U.S. workshop schedule archived by Operation CHARM. Follow earlier limits in your owner’s booklet or oil reminder. Severe use can shorten the interval.|以上為 Operation CHARM 收錄的美國維修手冊中一般行駛狀況的部分項目。車主手冊或機油提示如有更早期限，請以較早者為準。嚴苛行駛可能需提前保養。|以上为 Operation CHARM 收录的美国维修手册中一般行驶状况的部分项目。车主手册或机油提示如有更早期限，请以较早者为准。严苛行驶可能需提前保养。|일반 운행 항목은 Operation CHARM에 보관된 미국 정비소용 정비표에서 가져왔습니다. 차량 정비 수첩이나 오일 교환 알림이 더 이른 시점을 안내하면 그에 따르세요. 가혹 운행 시 주기가 짧아질 수 있습니다.";
    return found(rules,url,rules.oilLimit?"monitor":"specific",note);
   }
  }


  // Mexico. The federal catalogue sometimes supplies only the trim, not the model name.
  // Use the shared check points only when the listed powertrains agree.
  if(c==="MX"&&(y===2025||y===2026)&&!ev){
    if(b==="Suzuki"&&/^(BALENO|ERTIGA|FRONX|GRAND VITARA|JIMNY|SWIFT|DZIRE)\b/.test(s)){
      const link="https://autos.suzuki.com.mx/pages/pasos-para-el-mantenimiento-y-la-revision-periodica-de-los-automoviles-suzuki";
      return found({brakes:[10000,0],rotate:[20000,0]},link,"brand","Suzuki México’s general care guide recommends brake checks and tire rotation at the distances shown. Your service booklet may call for earlier care. Main service visits vary between 5,000 and 10,000 km by model and use. Confirm the exact interval in the booklet.|墨西哥 Suzuki 的一般保養指南按所示里程建議檢查煞車和輪胎換位。請以保養手冊所列較早期限為準。定期保養依車型及用途而異，可能是每 5,000 或 10,000 公里。請查閱手冊確認。|墨西哥 Suzuki 的日常保养指南按所示里程建议检查刹车和轮胎换位。请以保养手册所列较早期限为准。定期保养依车型及用途而异，可能是每 5,000 或 10,000 公里。请查阅手册确认。|스즈키 멕시코 일반 관리 안내서는 표시된 주행거리에서 브레이크 점검과 타이어 위치 교환을 권장합니다. 정비 수첩에 더 이른 시점이 명시돼 있을 수 있습니다. 주요 정비 방문 주기는 모델과 운행 조건에 따라 5,000~10,000km입니다. 정확한 주기는 수첩을 확인하세요.",{sources:[link,"https://www.suzuki.com.mx/autos/costos-de-mantenimiento"]});
    }
    if(b==="Mitsubishi"&&!kind){
      const montero=y===2025&&s.startsWith("MONTERO SPORT ")&&parseFloat(engine)===3;
      const trim=y===2026&&/^(SE PLUS|LIMITED)$/.test(s)&&r.gear==="Cvt"&&parseFloat(engine)===2.5;
      if(montero||trim){
        const link="https://www.mitsubishi-motors.mx/propietarios/mantenimiento";
        const spec=trim?"https://mitsubishi-motors.mx/assets/Ficha-Tecnica-Mitsubishi-Outlander-2026_3375_sBIEZGDcrF.pdf#page=2":"https://mitsubishi-motors.mx/assets/MMDM-Manteleta-Precios-Mantenimiento-abril-2026_2357_u9ut6dfk36.pdf#page=1";
        const note=trim?"Confirm the Outlander 2.5 CVT trim in the attached specifications. This is Mitsubishi México’s current-range service visit, with individual tasks in the service booklet.|請用規格表核對 Outlander 2.5 CVT 車型。這是墨西哥 Mitsubishi 現售車款的保養週期，個別項目請查閱保養手冊。|请用规格表核对 Outlander 2.5 CVT 车型。这是墨西哥 Mitsubishi 在售车型的保养周期，个别项目请查阅保养手册。|첨부된 제원표에서 Outlander 2.5 CVT 트림을 확인하세요. 미쓰비시 멕시코의 현행 판매 모델에 적용되는 정비 방문 일정이며 개별 작업은 정비 수첩에 나와 있습니다.":"Applies to Mitsubishi México’s seven-year service programme. If your booklet lists the separate FCA programme, follow its own schedule instead.|適用於墨西哥 Mitsubishi 七年保養計劃。若您的手冊列明 FCA 計劃，請依該計劃的保養表。|适用于墨西哥 Mitsubishi 七年保养计划。若您的手册列明 FCA 计划，请依该计划的保养表。|미쓰비시 멕시코의 7년 정비 프로그램에 적용됩니다. 정비 수첩에 별도의 FCA 프로그램이 명시된 경우 해당 프로그램의 일정을 따르세요.";
        return found({visit:[10000,6]},link,"brand",note,{sources:[link,spec]});
      }
    }
    if(b==="Honda"){
      const L=parseFloat(engine);
      const gas=!kind&&r.gear==="Cvt"&&((s==="I STYLE"&&L===2)||(L===1.5&&/^(TOURING|UNIQ)$/.test(s)));
      const hybrid=kind==="HEV"&&L===2&&(s==="SPORT HEV"||(y===2026&&s==="SPORT TOURING HEV")||(y===2025&&s==="TOURING HEV"));
      const van=!kind&&y===2025&&L===3.5&&r.gear==="10At"&&/^(TOURING|BLACK EDITION)$/.test(s);
      if(gas||hybrid||van){
        const link="https://www.honda.mx/web/pdf/maintenance/MenuServicioHonda.pdf";
        const spec=van?"https://www.honda.mx/web/pdf/brochure/honda/Brochure_ODYSSEY_2025.pdf#page=8":hybrid?(s==="SPORT HEV"?(y===2025?"https://www.honda.mx/web/pdf/brochure/honda/Brochure_CIVIC_HYB_2025.pdf#page=8":"https://admatnclte.honda.mx/web/pdf/brochure/honda/Brochure_CIVIC_Hybrid_2026.pdf#page=8"):s==="SPORT TOURING HEV"&&y===2026?"https://www.honda.mx/web/pdf/brochure/honda/Brochure_CRV_Hybrid_2026.pdf#page=8":null):L===2?"https://www.honda.mx/web/pdf/brochure/honda/Brochure_CIVIC_"+y+".pdf#page=8":"https://www.honda.mx/autos/br-v";
        return found({visit:[10000,12]},link,"brand","The catalogue supplies a trim name. This is the normal service visit shared by the matching Honda México schedules. Use the exact model page for each task and follow any earlier reminder or severe-use requirement.|目錄只提供版本名稱。此為墨西哥 Honda 相符車型共用的一般保養週期。請依車型查閱各項目，並遵守較早的提醒或嚴苛使用要求。|目录只提供版本名称。此为墨西哥 Honda 相符车型共用的一般保养周期。请按车型查阅各项目，并遵守较早的提醒或严苛使用要求。|카탈로그에 트림명이 나와 있습니다. 해당 혼다 멕시코 정비표에 공통으로 적용되는 일반 정비 방문 일정입니다. 개별 작업은 해당 모델 페이지를 확인하고, 정비 알림이나 가혹 운행 기준이 더 이른 시점을 안내하면 그에 따르세요.",{sources:[link,spec].filter(Boolean)});
      }
    }
  }


  if(us&&b==="Honda"){
   if(y===2014&&s==="FIT EV"&&kind==="BEV")return found({rotate:[7500,0],cabin:[30000,24],brakeFluid:[0,36],brakes:[15000,12]},"https://techinfo.honda.com/rjanisis/pubs/OM/AH/AX91414OM/enu/X91414OM.PDF","specific","In severe conditions, have the brakes inspected every 7,500 miles or 6 months. The filter may also need attention sooner.|嚴苛行駛時，每 7,500 英里或 6 個月檢查煞車，濾網也可能要提早更換。|严苛行驶时，每 7,500 英里或 6 个月检查制动系统，滤芯也可能要提早更换。|가혹 운행 시에는 7,500마일 또는 6개월마다 브레이크를 점검받으세요. 필터 정비도 더 일찍 필요할 수 있습니다.");
   if((s==="CLARITY EV"&&kind==="BEV")||(s==="CLARITY FCV"&&kind==="FCEV")){
    const ref={"E2017":"https://owners.honda.com/utility/download?path=%2Fstatic%2Fpdfs%2F2017%2FClarity+Electric%2F2017_Clarity_BEV_Maintenance_Minder_System.pdf","E2018":"https://owners.honda.com/utility/download?path=%2Fstatic%2Fpdfs%2F2018%2FClarity+Electric%2F2018_Clarity_BEV_Maintenance_Minder_System.pdf","E2019":"https://owners.honda.com/utility/download?path=%2Fstatic%2Fpdfs%2F2019%2FClarity+Electric%2F2019_Clarity_BEV_Maintenance_Minder_System.pdf","F2017":"https://owners.honda.com/utility/download?path=%2Fstatic%2Fpdfs%2F2017%2FClarity+Fuel+Cell%2F2017_Clarity_FCEV_Maintenance_Minder_System.pdf","F2018":"https://owners.honda.com/utility/download?path=%2Fstatic%2Fpdfs%2F2018%2FClarity+Fuel+Cell%2F2018_Clarity_FCEV_Maintenance_Minder_System.pdf","F2019":"https://owners.honda.com/utility/download?path=%2Fstatic%2Fpdfs%2F2019%2FClarity+Fuel+Cell%2F2019_Clarity_FCEV_Maintenance_Minder_System.pdf","F2020":"https://owners.honda.com/utility/download?path=%2Fstatic%2Fpdfs%2F2020%2FClarity+Fuel+Cell%2F2020_Clarity_FCEV_Maintenance_Minder_System.pdf","F2021":"https://owners.honda.com/utility/download?path=%2Fstatic%2Fpdfs%2F2021%2FClarity+Fuel+Cell%2F2021_Clarity_FCEV_Maintenance_Minder_System.pdf"}[(kind==="BEV"?"E":"F")+y];
    if(ref){
     if(y===2017&&kind==="FCEV")return found({},ref,"monitor","Use the service codes on the driver display. Check the fuel cell insulating fluid at each visit. Honda specifies a 15-year replacement for the hydrogen tank, ventilation drain and duct. Check the tank’s expiry label with a qualified technician.|依儀錶保養代碼安排保養。每次檢查燃料電池絕緣液。Honda 指定每 15 年更換儲氫罐、通風排水管和導管。請技師確認罐上的有效日期。|依仪表保养代码安排保养。每次检查燃料电池绝缘液。Honda 指定每 15 年更换储氢罐、通风排水管和导管。请技师确认罐上的有效日期。|계기판에 표시되는 정비 코드를 따르세요. 방문할 때마다 연료전지 절연액을 점검하세요. 혼다는 수소 탱크, 환기용 배수관 및 덕트의 교환 주기를 15년으로 정했습니다. 자격을 갖춘 정비사와 함께 탱크의 사용 기한 라벨을 확인하세요.");
     return found({brakeFluid:[0,36]},ref,"monitor","Follow the Maintenance Minder. If code 7 has not appeared three years after its last reset, the brake fluid is due. Check the manual for the other items under that code.|請依保養提示安排保養。若上次重設代碼 7 已滿三年仍未出現提示，請更換煞車油。此代碼的其他項目請查閱手冊。|请依保养提示安排保养。若上次重置代码 7 已满三年仍未出现提示，请更换制动液。此代码的其他项目请查阅手册。|Maintenance Minder 알림을 따르세요. 마지막 초기화 후 3년이 지나도 코드 7이 표시되지 않았다면 브레이크액을 교환할 때입니다. 이 코드에 해당하는 다른 항목은 사용 설명서를 확인하세요.");
    }
   }
   if(s==="CIVIC NATURAL GAS"&&y===2015&&engine.startsWith("1.8 L"))return found({oilLimit:[0,12],brakeFluid:[0,36]},"https://techinfo.honda.com/rjanisis/pubs/QS/AH/ATR01515OG/enu/ATR01515OG.PDF","monitor","Follow the Maintenance Minder first. Check the separate expiration date on the natural gas tank. Honda bases its 15-year limit on the tank’s manufacture date.|以保養提示為先。請另外核對天然氣罐的有效日期，15 年期限自製造日起算。|以保养提示为先。请另外核对天然气罐的有效日期，15 年期限自制造日起算。|Maintenance Minder 알림을 우선 따르세요. 천연가스 탱크에 별도로 표시된 사용 기한도 확인하세요. 혼다의 15년 사용 기한은 탱크 제조일을 기준으로 합니다.");
  }
  if(us&&b==="Acura"&&s==="RLX HYBRID"&&kind==="HEV"&&(y===2018||y===2019)){
   if(y===2018)return found({oilLimit:[0,12],brakeFluid:[0,36]},"https://owners.acura.com/utility/download?path=%2Fstatic%2Fpdfs%2F2018%2FRLX%2F2018_RLX_Hybrid_Maintenance_Minder.pdf","monitor",minder);
   return found({brakeFluid:[0,36]},"https://owners.acura.com/utility/download?path=%2Fstatic%2Fpdfs%2F2019%2FRLX%2F2019_RLX_Hybrid_Maintenance_Minder.pdf","monitor","Use the Maintenance Minder for engine oil. Change brake fluid every three years even if you haven’t seen a reminder.|機油保養請依儀錶提示。即使沒有提示，也要每三年更換煞車油。|机油保养请依仪表提示。即使没有提示，也要每三年更换制动液。|엔진 오일은 Maintenance Minder 알림을 따르세요. 브레이크액은 알림이 없어도 3년마다 교환하세요.");
  }
  if(us&&b==="Toyota"&&y===2024&&s==="GR 86"&&engine.startsWith("2.4 L")&&r.drive==="RWD"){
   return found({oil:[7500,7.5],oilSevere:[3750,3.75],air:[30000,30],cabin:[7500,7.5,15000,15],cool:[135000,132,75000,72],brakeFluid:[30000,30],brakeFluidSevere:[15000,15]},"https://www.toyota.com/content/dam/toyota/brochures/pdf/2024/T-MMS-24_86.pdf#page=37","specific","Repeated short trips or extreme cold shorten the oil interval. In high humidity or mountain driving, change brake fluid every 15,000 miles or 15 months.|經常短途行駛或極寒天氣需提早換機油。高濕度或山區行駛每 15,000 英里或 15 個月更換煞車油。|经常短途行驶或极寒天气需提早换机油。高湿度或山区行驶每 15,000 英里或 15 个月更换制动液。|잦은 단거리 주행이나 혹한에서는 엔진 오일 교환 주기가 짧아집니다. 습도가 높은 환경이나 산악 지역에서 운행할 때는 15,000마일 또는 15개월마다 브레이크액을 교환하세요.");
  }

  if(ca&&(b==="Nissan"||b==="Infiniti"||b==="Acura")){
   const book=(rules,ref,note,extra=[])=>found(rules,ref,"specific",note,extra.length?{sources:[ref,...extra]}:{});
   const item="The Canadian maintenance chart gives these limits for the selected items. Check the service booklet for other work and shorter intervals under severe conditions.|以下為加拿大保養表所列項目的週期。其他項目及嚴苛使用下較短的週期請查閱保養手冊。|以下为加拿大保养表所列项目的周期。其他项目及严苛使用下较短的周期请查阅保养手册。|선택한 항목에 대한 캐나다 정비표 기준입니다. 그 밖의 작업과 가혹 운행 시 단축되는 주기는 정비 수첩을 확인하세요.";
   const both="The North American manual calls for both standard and severe maintenance in Canada. These intervals use the earlier limit, including a brake fluid change every 16,000 km or 12 months.|北美手冊要求在加拿大同時執行一般及嚴苛使用的保養。此處採用較早的上限，包括每 16,000 公里或 12 個月更換煞車油。|北美手册要求在加拿大同时执行常规及严苛使用的保养。此处采用较早的上限，包括每 16,000 公里或 12 个月更换刹车油。|북미 사용 설명서는 캐나다에서 일반 운행과 가혹 운행 정비 기준을 모두 적용하도록 안내합니다. 여기에 표시된 주기는 두 기준 중 더 이른 시점을 적용하며, 브레이크액은 16,000km 또는 12개월마다 교환합니다.";
   const north={oil:[8000,6],brakeFluid:[16000,12],brakes:[8000,6],plug:[168000,0],cool:[168000,84,120000,60]};
   if(b==="Acura"&&!kind){
    if(y===2006&&s==="CSX"&&/^2\.0 L · 4 cyl/.test(engine))return found({oilLimit:[0,12],brakeFluid:[0,36]},"https://jelloslug.com/stuff/civic/service%20manual/Manual_Shop_Acura_CSX_06-09.pdf#page=46","monitor",minder);
    if(y===2005&&s==="TL"&&/^3\.2 L · 6 cyl/.test(engine))return found({},"https://hondanews.ca/en-CA/releases/release-519a23469582d80780152ae42314fbaf-2005-tl-press-kit","monitor","Acura Canada lists Maintenance Minder for this TL. Follow the service codes shown in the car and check the maintenance section of your booklet for additional time limits.|Acura 加拿大列明此款 TL 配備保養提示系統。請按儀錶上的保養代碼安排服務，並查閱手冊中另列的時間限制。|Acura 加拿大列明此款 TL 配备保养提示系统。请按仪表上的保养代码安排服务，并查阅手册中另列的时间限制。|아큐라 캐나다는 이 TL에 Maintenance Minder를 적용합니다. 차량에 표시되는 정비 코드를 따르고, 별도 기한은 수첩의 정비 항목을 확인하세요.");
   }
   if(b==="Infiniti"){
    if(y===2013&&s==="G37X COUPE"&&/^3\.7 L · 6 cyl/.test(engine)&&r.gear==="AS7")return book({plug:[168000,84],cool:[168000,84,120000,60],brakeFluid:[48000,24]},"https://maintenance-schedules.infiniti.ca/maintenance-schedules/2013/g37/components/spark-plugs/?LocaleID=en_CA&MakeID=68&RegionID=2","These are standard-use limits for the AWD automatic. For severe use, brake fluid is due every 24,000 km or 12 months. Check the Canadian chart for your driving conditions.|以下為四輪驅動自排車的一般保養週期。嚴苛使用下，需每 24,000 公里或 12 個月更換煞車油。請按行車情況核對加拿大保養表。|以下为四轮驱动自动挡车的常规保养周期。严苛使用下，需每 24,000 公里或 12 个月更换刹车油。请按行车情况核对加拿大保养表。|AWD 자동변속기 모델의 일반 운행 기준입니다. 가혹 운행 시 브레이크액은 24,000km 또는 12개월마다 교환하세요. 운행 조건별 기준은 캐나다 정비표를 확인하세요.",["https://maintenance-schedules.infiniti.ca/maintenance-schedules/2013/g37/components/engine-coolant/?LocaleID=en_CA&MakeID=68&RegionID=2","https://maintenance-schedules.infiniti.ca/maintenance-schedules/2013/g37/components/brake-fluid/?LocaleID=en_CA&MakeID=68&RegionID=2"]);
    if(kind==="HEV"&&s==="QX60 HYBRID AWD"&&/^2\.5 L · 4 cyl/.test(engine)){
     if(y===2014)return book({coolEV:[200000,180,120000,60]},"https://maintenance-schedules.infiniti.ca/maintenance-schedules/2014/qx60/components/inverter-coolant/?LocaleID=en_CA&MakeID=68&RegionID=2","This interval covers coolant for the hybrid inverter. The engine uses a separate cooling circuit with its own service limits.|此週期適用於混合動力系統的逆變器冷卻液。引擎有獨立冷卻迴路及保養週期。|此周期适用于混合动力系统的逆变器冷却液。发动机有独立冷却回路及保养周期。|이 주기는 하이브리드 인버터 냉각수에 적용됩니다. 엔진은 별도 냉각 회로를 사용하며 정비 주기도 다릅니다.");
     if(y===2016)return book({plug:[168000,126],cabin:[24000,18]},"https://maintenance-schedules.infiniti.ca/maintenance-schedules/2016/qx60/components/spark-plugs/?LocaleID=en_CA&MakeID=68&RegionID=2",item,["https://maintenance-schedules.infiniti.ca/maintenance-schedules/2016/qx60/components/in-cabin-microfilter/?LocaleID=en_CA&MakeID=68&RegionID=2"]);
    }
    if(y===2018&&!kind){
     if(s==="Q70 AWD"&&/^(?:3\.7 L · 6|5\.6 L · 8) cyl/.test(engine))return book(north,"https://www.infinitiusa.com/content/dam/Infiniti/US/manuals_guides/q70/2018/2018-infiniti-Q70-owner-manual.pdf",both);
     if(s==="QX80 4WD"&&/^5\.6 L · 8 cyl/.test(engine))return book(north,"https://www.infinitiusa.com/content/dam/Infiniti/US/manuals_guides/qx80/2018/2018-infiniti-qx80-owner-manual.pdf",both);
    }
   }
   if(b==="Nissan"&&!kind){
    if(y===2013&&s==="370Z ROADSTER"&&/^3\.7 L · 6 cyl/.test(engine))return book({air:[48000,24]},"https://maintenance-schedules.nissan.ca/maintenance-schedules/2013/370z/components/engine-air-filter-2-filters/?LocaleID=en_CA&MakeID=67&RegionID=2",item);
    if(/^GT-R(?: TURBO)?$/.test(s)&&/^3\.8 L · 6 cyl/.test(engine)){
     if(y===2014)return book({plug:[100000,0]},"https://maintenance-schedules.nissan.ca/maintenance-schedules/2014/gt-r/components/spark-plugs/?LocaleID=en_CA&MakeID=67&RegionID=2",item);
     const perf={2009:"https://owners.nissanusa.com/content/techpub/ManualsAndGuides/GTR/2009/2009-GTR-owner-manual.pdf",2010:"https://owners.nissanusa.com/content/techpub/ManualsAndGuides/GTR/2010/2010-GTR-owner-manual.pdf",2012:"https://manualzz.com/doc/37280980/nissan-gt-r-car-owner-s-manual"}[y];
     if(perf)return book({visit:[0,12]},perf,"This visit covers GT-R alignment, airflow and transmission checks in addition to regular maintenance. Nissan lists a first inspection at 1,000 miles (about 1,610 km), then at 12, 24 and 36 months. After that, use 12 months or 12,000 miles (about 19,300 km), whichever comes first.|此保養為 GT-R 定期保養以外的車輪定位、進氣平衡和變速箱檢查。首次於 1,000 英里（約 1,610 公里），其後為第 12、24 及 36 個月。之後每 12 個月或 12,000 英里（約 19,300 公里），以先到者為準。|此保养为 GT-R 定期保养以外的车轮定位、进气平衡和变速箱检查。首次于 1,000 英里（约 1,610 公里），其后为第 12、24 及 36 个月。之后每 12 个月或 12,000 英里（约 19,300 公里），以先到者为准。|이번 방문에는 정기 정비 외에 GT-R의 휠 얼라인먼트, 흡기량 및 변속기 점검이 포함됩니다. 닛산은 1,000마일(약 1,610km)에 첫 점검을 하고 이후 12개월, 24개월, 36개월에 점검하도록 안내합니다. 그다음부터는 12개월 또는 12,000마일(약 19,300km) 중 먼저 도래하는 시점마다 점검하세요.");
    }
    if(s==="VERSA"&&/^1\.6 L · 4 cyl/.test(engine)&&y>=2017&&y<=2020){
     const src={2017:"https://owners.nissanusa.com/content/techpub/ManualsAndGuides/VersaSedan/2017/2017-VersaSedan-owner-manual.pdf",2018:"https://www.nissanusa.com/content/dam/Nissan/us/manuals-and-guides/versasedan/2018/2018-Nissan-VersaSedan-owner-manual.pdf",2019:"https://owners.nissanusa.com/content/techpub/ManualsAndGuides/VersaSedan/2019/2019-VersaSedan-owner-manual.pdf",2020:"https://www.nissanusa.com/content/dam/Nissan/us/manuals-and-guides/versasedan/2020/2020-nissan-VersaSedan-owner-manual.pdf"}[y];
     const note={2017:"https://www.nissan-cdn.net/content/dam/Nissan/pr/Owners-manuals/versa-note/2017-VersaNote-owner-manual.pdf",2018:"https://www.nissan-cdn.net/content/dam/Nissan/pr/Owners-manuals/versa-note/2018-VersaNote-owner-manual.pdf",2019:"https://www.nissan-cdn.net/content/dam/Nissan/pr/Owners-manuals/versa-note/2019-VersaNote-owner-manual.pdf"}[y];
     return book(north,src,both,note?[note]:[]);
    }
    if(y===2020&&/^FRONTIER(?: 4WD)?$/.test(s)&&/^3\.8 L · 6 cyl/.test(engine)&&r.gear==="AS9")return book({...north,rotate:[12000,0]},"https://manuals.plus/m/1660c4821e60c0d2a59382bcfea9a7187d6e8cccc06293cc527b9cd591383676",both);
   }
   if(b==="Nissan"&&y===2026&&kind==="PHEV"&&s==="ROGUE PLUG-IN HYBRID"&&/^2\.4 L · 4 cyl/.test(engine)){
    return book({oil:[12000,6],oilSevere:[6000,3],rotate:[12000,6],air:[48000,24],cabin:[24000,12],brakeFluid:[48000,24],cool:[192000,96,144000,72]},"https://device.report/m/03a34d47968d5979084bb5a587de4b41d0deb21b41fb147daf9172b8bda945a5","These are normal-use intervals. For severe use, change oil and rotate tires every 6,000 km or 3 months. Replace the cabin filter every 12,000 km or 6 months and the engine air filter every 24,000 km or 12 months. Check the manual for transaxle service.|此為一般使用週期。嚴苛使用時，每 6,000 公里或 3 個月換機油並調換輪胎。每 12,000 公里或 6 個月換冷氣濾芯，每 24,000 公里或 12 個月換引擎空氣濾芯。驅動橋保養請查閱手冊。|此为常规使用周期。严苛使用时，每 6,000 公里或 3 个月换机油并调换轮胎。每 12,000 公里或 6 个月换空调滤芯，每 24,000 公里或 12 个月换发动机空气滤芯。驱动桥保养请查阅手册。|일반 운행 기준입니다. 가혹 운행 시에는 6,000km 또는 3개월마다 엔진 오일을 교환하고 타이어 위치를 바꾸세요. 실내 공기 필터는 12,000km 또는 6개월마다, 엔진 에어 필터는 24,000km 또는 12개월마다 교환하세요. 트랜스액슬 정비는 사용 설명서를 확인하세요.",["https://maintenance-schedules.nissan.ca/maintenance-schedules/2026/rogue-plug-in-hybrid/components/liquide-de-refroidissement-moteur/?LocaleID=fr_CA&MakeID=67&RegionID=2"]);
   }
  }
  if(ca&&b==="Honda"&&y===2026&&!kind&&/^RIDGELINE AWD(?: TRAILSPORT)?$/.test(s)&&/^3\.5 L · 6 cyl/.test(engine)&&r.gear==="AS9"){
   return found({},"https://serra-honda-grandville.s3.amazonaws.com/brochures/2026/2026_honda_ridgeline_owners_manual.pdf#page=467","monitor","Open the Maintenance Minder screen to see oil life and service codes. The Canadian service code table in the manual lists what each code covers.|打開保養提示畫面即可查看機油壽命和保養代碼。手冊中的加拿大保養代碼表列明各代碼對應的工作。|打开保养提示画面即可查看机油寿命和保养代码。手册中的加拿大保养代码表列明各代码对应的工作。|Maintenance Minder 화면에서 엔진 오일 잔여 수명과 정비 코드를 확인하세요. 코드별 작업은 사용 설명서의 캐나다 정비 코드표에 나와 있습니다.");
  }
  if(ca&&(b==="Nissan"||b==="Infiniti")){
   const tire=(distance,src,warranty)=>found({rotate:[distance,0]},src,"specific","This item applies to matching tire sizes front and rear. Follow the rotation pattern in your manual. Uneven wear needs an earlier inspection. See the service booklet for other intervals.|此項適用於前後輪胎尺寸相同的車輛。請按手冊指定方向調換輪胎。磨耗不均需提早檢查。其他週期請查閱保養手冊。|此项适用于前后轮胎尺寸相同的车辆。请按手册指定方向调换轮胎。磨损不均需提前检查。其他周期请查阅保养手册。|앞뒤 타이어 규격이 같은 차량에 적용됩니다. 사용 설명서의 타이어 위치 교환 순서를 따르세요. 편마모가 있으면 더 일찍 점검해야 합니다. 다른 정비 주기는 정비 수첩을 확인하세요.",warranty?{sources:[src,warranty]}:{});
   if(b==="Nissan"&&!kind){
    if(y===2005&&s==="QUEST"&&/^3\.5 L · 6 cyl/.test(engine))return tire(12000,"https://media.manuals.plus/m/714eb98813502c80751b47e201ae75f39b55d47c4b5dff3ae3d5d751e6fb585c");
    if(y===2008&&s==="ARMADA 4X4"&&/^5\.6 L · 8 cyl/.test(engine))return tire(12000,"https://owners.nissanusa.com/content/techpub/ManualsAndGuides/Armada/2008/2008-Armada-owner-manual.pdf#page=371","https://www.nissan.ca/content/dam/Nissan/Canada/owners/warranties/2008.pdf");
    if(y===2009){
     if(s==="QUEST"&&/^3\.5 L · 6 cyl/.test(engine))return tire(12000,"https://www.manualzz.com/doc/2078850/nissan-quest-2009-quest-car-owners-manual","https://www.nissan.ca/content/dam/Nissan/Canada/owners/warranties/2009_Nissan_Warranty_Booklet.pdf");
     if(/^TITAN(?: 4X4)?$/.test(s)&&/^5\.6 L · 8 cyl/.test(engine))return tire(12000,"https://www.manualsdir.com/manuals/746597/nissan-2009-titan.html?page=343","https://www.nissan.ca/content/dam/Nissan/Canada/owners/warranties/2009_Nissan_Warranty_Booklet.pdf");
    }
    if(y===2010&&s==="CUBE"&&/^1\.8 L · 4 cyl/.test(engine))return tire(12000,"https://www.carmanualsonline.info/nissan-cube-2010-3-g-owners-manual/27","https://www.nissan.ca/content/dam/Nissan/Canada/owners/warranties/2010_Nissan_Warranty_Manual.pdf");
    if(y===2015&&s==="VERSA"&&/^1\.6 L · 4 cyl/.test(engine))return tire(12000,"https://manualzz.com/doc/53326700/nissan-versa-sedan-2015-owner-s-manual","https://www.nissan.ca/content/dam/Nissan/Canada/owners/warranties/2015_All_Models_Nissan_EN.pdf");
   }
   if(b==="Infiniti"){
    if(y===2010&&!kind&&(/^M35X?$/.test(s)&&/^3\.5 L · 6 cyl/.test(engine)||/^M45X?$/.test(s)&&/^4\.5 L · 8 cyl/.test(engine)))return tire(12000,"https://manuals.plus/m/9db2e8103270d04eb0042e96695803b1066e4b2fa3776afafec66f8ced63bcde","https://www.infiniti.ca/content/dam/Infiniti/Canada/Owners/vehicle-resources/warranty/2010-infiniti-wib-english.pdf");
    if(y===2014&&kind==="HEV"&&s==="Q70 HYBRID"&&/^3\.5 L · 6 cyl/.test(engine))return tire(8000,"https://www.infinitiusa.com/content/dam/Infiniti/US/manuals_guides/q70_hybrid/2014/2014-infiniti-q70-hybrid-owner-manual.pdf#page=450");
   }
  }
  if(us&&b==="Acura"&&!kind&&(s==="TL"&&y===2005&&engine.startsWith("3.2 L")||s==="TSX WAGON"&&y===2011&&engine.startsWith("2.4 L"))){
    return found({oilLimit:[7500,12]},y===2005?"https://charm.li/Acura/2005/TL%20V6-3.2L/Repair%20and%20Diagnosis/Maintenance/Service%20Intervals/Normal%20Service/7500%20MI%20or%2012000%20KM/":"https://charm.li/Acura/2011/TSX%20Sport%20Wagon%20L4-2.4L/Repair%20and%20Diagnosis/Maintenance/Service%20Intervals/Normal%20Service/7500%20MI%20or%2012000%20KM/","monitor","Acura’s normal service chart lists oil at 7,500 miles or 12 months. Follow an earlier Maintenance Minder message and its codes for other work.|Acura 一般保養表列明每 7,500 英里或 12 個月更換機油。如保養提示較早出現，請按提示及代碼安排其他項目。|Acura 常规保养表列明每 7,500 英里或 12 个月更换机油。如保养提示较早出现，请按提示及代码安排其他项目。|아큐라 일반 정비표에 따르면 엔진 오일 교환 주기는 7,500마일 또는 12개월입니다. Maintenance Minder 알림이 먼저 뜨면 그에 따르고, 다른 작업은 표시된 정비 코드를 따르세요.");
  }
  if(us&&b==="Honda"&&y===2014&&kind==="PHEV"&&s==="ACCORD PLUG-IN HYBRID")return found({},"https://techinfo.honda.com/rjanisis/pubs/OM/AH/A3V1414OM/enu/3V1414OM.PDF#page=370","monitor","Use the Maintenance Minder menu to check remaining oil life and the service codes for your plug-in hybrid. The maintenance section starts on page 369.|打開保養提示選單，查看插電式混合動力車的機油剩餘壽命和保養代碼。詳見手冊第 369 頁。|打开保养提示菜单，查看插电式混合动力车的机油剩余寿命和保养代码。详见手册第 369 页。|Maintenance Minder 메뉴에서 플러그인 하이브리드의 엔진 오일 잔여 수명과 정비 코드를 확인하세요. 정비 안내는 369쪽부터 시작합니다.");
  if(us&&b==="Honda"&&kind==="HEV"&&s==="CIVIC 5DR"&&y===2027)return found({oilLimit:[0,12],brakeFluid:[0,36]},"https://techinfo.honda.com/rjanisis/pubs/OM/AH/AT502727IOM/enu/details/131272047-12935.html","monitor",minder);
  if(us&&b==="Toyota"&&s==="GR 86"&&y===2025&&!kind&&engine.startsWith("2.4 L")&&r.drive==="RWD"){
   return found({oil:[7500,7.5],oilSevere:[3750,3],cabin:[15000,15],air:[30000,30],brakeFluid:[30000,30],plug:[60000,60],brakes:[15000,15],cool:[135000,132,75000,72]},"https://assets.sipb.toyota.com/publications/en/omms-s/T-MMS-25_86/pdf/T-MMS-25_86.pdf#page=38","specific","The shorter oil interval applies to repeated short trips below freezing and the special conditions in the guide. Follow the earlier of the mileage or time shown.|低溫結冰時頻繁短程行駛，或符合手冊列出的特殊工況，請使用較短的換油週期。以里程或時間先到者為準。|气温低于冰点时频繁短途行驶，或符合手册列出的特殊工况，请使用较短的换油周期。以里程或时间先到者为准。|영하에서 단거리 주행을 반복하거나 안내서의 특수 운행 조건에 해당하면 엔진 오일 교환 주기가 짧아집니다. 표시된 주행거리와 기간 중 먼저 도래하는 시점을 따르세요.");
  }
  // US Toyota T-MMS-25Supra and T-MMS-26Supra pp. 36, 38–39. The charts give distance only for filters and plugs.
  if(us&&b==="Toyota"&&s==="GR SUPRA"&&(y===2025||y===2026)&&!kind&&r.drive==="RWD"&&/^3\.0 L · 6 cyl · Turbo$/.test(engine)&&/^(Automatic \(S8\)|Manual 6-spd)$/.test(r.gear)){
    const pdf="https://manuals.plus/m/"+(y===2025?"258d173468409bd03359faaad3cc5fa648465240f189fb5379456a1b1f948abc":"acebe69ed9844de9c357ebb38293af5939eea5b0f75511dcf477a3981cc9038d")+".pdf#page=39";
    const visit=[10000,12],ten=[10000,0],forty=[40000,0];
    return found({visit,oil:visit,oilSevere:[5000,6],brakes:ten,fluidCheck:ten,coolantCheck:ten,cabin:[20000,0],
      brakeFluid:[30000,36,20000,24],plug:forty,air:forty,brakeLines:forty,steering:forty,lights:forty,tires:forty,wiperCheck:forty},
      pdf,"monitor","Follow earlier service alerts. Use the shorter oil interval for mainly dirt or dusty roads or repeated trips under five miles below freezing. At each visit check fluid levels and wiper blades. See pages 38–39 for the full chart through 150,000 miles.|如保養提示較早出現，請按提示保養。主要行駛泥路或多塵道路，或經常在冰點以下行駛不足 5 英里，請採用較短換油週期。每次保養均檢查油液及雨刷膠條。第 38–39 頁列出至 150,000 英里的完整保養表。|如保养提示提前出现，请按提示保养。主要行驶土路或多尘道路，或经常在冰点以下行驶不足 5 英里，请采用较短的换油周期。每次保养均检查油液和雨刷胶条。第 38–39 页列出至 150,000 英里的完整保养表。|정비 알림이 더 이르면 알림을 따르세요. 주로 비포장도로나 먼지가 많은 도로를 달리거나 영하에서 5마일 미만의 주행을 반복하면 짧은 오일 교환 주기를 적용하세요. 정비 때마다 오일과 각종 액체 수위, 와이퍼 블레이드를 점검하세요. 150,000마일까지의 전체 정비표는 38~39쪽을 참조하세요.",
      {sources:[pdf,"https://www.toyota.com/owners/warranty-owners-manuals/vehicle/gr-supra/"+y]});
  }

  // North American handbook service displays count down to the inspection, not oil life.
  if((ca||us)&&b==="Mitsubishi"){
    const path=["eclipse-cross/26_Eclipse_Cross_English_T00UMW758P.pdf","rvr/26_RVR_english_T00UMW781P.pdf","mirage-g4/17_Mirage_G4_English.pdf","mirage-g4/18_Mirage_G4_English.pdf","mirage-g4/19_Mirage_G4_English.pdf","i-miev/16_i-MiEV_English.pdf","i-miev/17_i-MiEV_English.pdf"];
    const idx=y===2026&&!kind&&/^ECLIPSE CROSS\b/.test(s)&&parseFloat(engine)===1.5?0:
      y===2026&&!kind&&(ca?/^RVR\b/:/^OUTLANDER SPORT\b/).test(s)&&[2,2.4].includes(parseFloat(engine))?1:
      ca&&s==="MIRAGE G4"&&!kind&&parseFloat(engine)===1.2&&y>=2017&&y<=2019?y-2015:
      ca&&s==="I-MIEV"&&ev&&(y===2016||y===2017)?y-2011:-1;
    if(idx>=0)return found({},"https://www.mitsubishi-motors.ca/content/dam/mitsubishi-motors-ca/en/manuals/"+path[idx],"monitor","Look for the wrench in the instrument display. It shows how much distance or time is left until your next inspection. Dashes mean it’s time to arrange service. Check the service booklet for the work due and any shorter intervals for your driving conditions. Reset the reminder only after service.|儀錶板的扳手圖示會顯示距離下次檢查尚餘的里數或時間。若出現橫線，請安排保養。請參閱保養手冊，確認應做的項目及駕駛環境是否需要縮短週期。完成保養後才重設提示。|仪表盘的扳手图标会显示距离下次检查还剩多少里程或时间。出现横线时请安排保养。请查看保养手册，确认应做的项目以及驾驶环境是否需要缩短周期。完成保养后再重置提醒。|계기판에서 스패너 모양 아이콘을 찾으세요. 다음 점검까지 남은 거리나 기간이 표시됩니다. 대시 기호가 보이면 정비를 예약할 때입니다. 필요한 작업과 운행 조건에 따라 단축되는 주기는 정비 수첩을 확인하세요. 알림은 정비를 마친 후에만 초기화하세요.");
  }

  if(us&&b==="Mitsubishi"&&y===2025&&!kind&&/^OUTLANDER (2WD|4WD)$/.test(s)&&parseFloat(engine)===2.5){
   return found({oilLimit:[10000,12]},"https://www.mitsubishi-motors.ca/content/dam/mitsubishi-motors-ca/en/manuals/outlander/25_Outlander_English.pdf","monitor","The 2.5 L handbook sets an upper limit. If equipped, the Oil Control System can call for an earlier change based on driving conditions. When it says service is due, change the oil within two weeks and before driving another 500 miles. A manually set reminder cannot calculate oil life.|2.5 公升車款手冊列有換油上限。若配備機油監測系統，系統會按行車狀況提早提示。提示到期時，請於兩週內並在再行駛 500 英里前換油。手動設定的提示不能計算機油壽命。|2.5 升车型手册列有换油上限。如配备机油监测系统，系统会根据驾驶情况提前提醒。提示到期时，请在两周内并在再行驶 500 英里前换油。手动设置的提醒不能计算机油寿命。|2.5 L 모델 안내서에는 최대 교환 주기가 나와 있습니다. 오일 관리 시스템(Oil Control System)이 장착된 경우 운행 조건에 따라 더 일찍 교환 알림이 뜰 수 있습니다. 정비 시기 알림이 뜨면 2주 이내이면서 추가로 500마일을 주행하기 전에 엔진 오일을 교환하세요. 수동으로 설정한 알림은 오일 수명을 계산할 수 없습니다.");
  }

  if(ca&&b==="Mitsubishi"&&y===2007&&!kind&&/^OUTLANDER( 4X4)?$/.test(s)&&/^3\.0 L/.test(engine)&&r.gear==="AS6"){
   return found({oil:[12000,6],oilSevere:[6000,3],plug:[168000,84]},"https://manualzilla.com/doc/6023788/p.00-15---outlander-forum?page=5","specific","The North American workshop manual lists Canadian 3.0 L models on page 00-20. The shorter oil interval applies to use such as salted roads, towing, prolonged idling or frequent short trips in freezing weather. The plug interval is for iridium plugs. Follow an earlier requirement in your Canadian service booklet.|北美維修手冊第 00-20 頁列出加拿大 3.0 公升車款。經常行駛於撒鹽道路、拖車、長時間怠速或在冰點以下頻繁短途行駛等情況，請採用較短的換油週期。火嘴週期適用於銥金火嘴。若加拿大保養手冊列明更早的期限，請以較早者為準。|北美维修手册第 00-20 页列出加拿大 3.0 升车型。经常在撒盐路面行驶、拖车、长时间怠速或在冰点以下频繁短途行驶等情况，请采用较短的换油周期。火花塞周期适用于铱金火花塞。若加拿大保养手册列明更早的期限，请以较早者为准。|북미 정비 지침서 00-20쪽에 캐나다 3.0 L 모델이 나와 있습니다. 제설용 소금이 뿌려진 도로 주행, 견인, 장시간 공회전, 영하에서의 잦은 단거리 운행 등에는 단축된 엔진 오일 교환 주기가 적용됩니다. 점화 플러그 교환 주기는 이리듐 플러그 기준입니다. 캐나다 정비 수첩에 더 이른 시점이 명시돼 있다면 그에 따르세요.");
  }

  if(b==="Subaru"&&!kind){
   // The tire section specifies the rotation itself. No oil or warranty-book interval is inferred.
   const usa=us&&y===2009?{"FORESTER":"https://manuals.plus/m/097e705bad1e287a5a312362199a7d5e5d0cff56d30c78f11e1a224984624e81","IMPREZA":"https://www.manualowl.com/am/Subaru/2009-Impreza/Manual/1220?page=352","LEGACY":"https://www.manualowl.com/am/Subaru/2009-Legacy/Manual/1221?page=389","OUTBACK":"https://www.manualowl.com/am/Subaru/2009-Outback/Manual/1222?page=387","TRIBECA":"https://www.manualowl.com/am/Subaru/2009-Tribeca/Manual/1223?page=353"}[s.split(" ")[0]]:null;
   const can=ca&&/^(XV )?CROSSTREK\b/.test(s)?{"2015":"https://viewer.joomag.com/subaru-crosstrek-manuals-2015-xv-crosstrek-owners-manual/0407216001417557006/p580","2017":"https://viewer.joomag.com/subaru-crosstrek-manuals-2017-crosstrek-owners-manual/0437156001476992594/p548","2023":"https://viewer.joomag.com/subaru-crosstrek-manuals-2023-crosstrek-owners-manual/0780296001658240658/p486"}[y]:null;
   if(usa||can)return found({rotate:[us?7500:y===2023?10000:12000,0]},usa||can,"specific","Only the tire rotation interval has been verified here. Rotating the tires helps them wear evenly. Check the warranty and maintenance booklet for the other services, including oil changes. Follow the rotation pattern for your tires.|這裡只核實了輪胎換位週期。定期換位有助輪胎均勻磨損。請按輪胎規格選用換位方式，並查閱保固及保養手冊，確認更換機油等其他項目。|这里只核实了轮胎换位周期。定期换位有助轮胎均匀磨损。请按轮胎规格选用换位方式，并查看保修及保养手册，确认更换机油等其他项目。|여기서는 타이어 위치 교환 주기만 확인했습니다. 위치를 교환하면 타이어가 고르게 마모되는 데 도움이 됩니다. 엔진 오일 교환 등 다른 작업은 보증 및 정비 수첩을 확인하세요. 장착한 타이어에 맞는 위치 교환 순서를 따르세요.");
  }

  if(us&&b==="Honda"){
    const page=y===2027&&!kind&&s==="ODYSSEY"&&parseFloat(engine)===3.5?"Odyssey":
      y===2027&&/^CR-V\b/.test(s)&&(kind==="HEV"&&parseFloat(engine)===2||!kind&&parseFloat(engine)===1.5)?"CR-V":
      y===2026&&!kind&&/^RIDGELINE AWD\b/.test(s)&&parseFloat(engine)===3.5?"Ridgeline":
      [2026,2027].includes(y)&&kind==="HEV"&&s==="PRELUDE"&&parseFloat(engine)===2?"Prelude":null;
    if(page){
      const ref="https://www.hondainfocenter.com/"+y+"/"+page+"/Feature-Guide/Feature-Highlights/";
      return found({},ref,"monitor","Check the Maintenance Minder on your dash. It uses your driving conditions to time service and can call for work sooner in demanding use. Match its codes to your owner’s manual and follow any earlier calendar limits.|請查看儀錶板的 Maintenance Minder。系統會按行車狀況提示保養時間，嚴苛使用下可能提早提示。請按車主手冊核對代碼，並遵守任何較早的時間上限。|请查看仪表盘上的 Maintenance Minder。系统会根据驾驶情况提示保养时间，严苛使用时可能提前提醒。请按车主手册核对代码，并遵守任何更早的时间上限。|계기판의 Maintenance Minder를 확인하세요. 운행 조건에 따라 정비 시기를 계산하며 가혹 운행 시 더 일찍 정비를 안내할 수 있습니다. 사용 설명서에서 코드별 작업을 확인하고, 기간 기준으로 정비 시기가 더 이르다면 그에 따르세요.",{sources:[ref,"https://www.hondainfocenter.com/Shared-Technologies/Comfort-and-Convenience/Maintenance-Minder-System-All/"]});
    }
  }
  if(us&&b==="Acura"){
    if(y===2015&&s==="RLX"&&!kind&&parseFloat(engine)===3.5)
      return found({oilLimit:[0,12],brakeFluid:[0,36]},"https://www.manualslib.com/manual/933267/Acura-2015-Rlx.html?page=417","monitor",minder);
    if(y===2019&&s==="MDX HYBRID AWD"&&kind==="HEV"&&parseFloat(engine)===3)
      return found({brakeFluid:[0,36]},"https://www.manualslib.com/manual/1551452/Acura-Mdx-Sport-Hybrid-2019.html?page=67","monitor","Follow the Maintenance Minder for the oil change and other service codes. Change the brake fluid every three years even if there’s no message.|請按 Maintenance Minder 的提示更換機油及進行其他保養。即使沒有提示，也應每三年更換煞車油。|请按 Maintenance Minder 的提示更换机油及进行其他保养。即使没有提示，也应每三年更换制动液。|엔진 오일 교환과 그 밖의 정비는 Maintenance Minder에 표시되는 코드를 따르세요. 브레이크액은 알림이 없어도 3년마다 교환하세요.");
    if(y===2014&&s==="RLX HYBRID"&&kind==="HEV"&&parseFloat(engine)===3.5)
      return found({},"https://owners.acura.com/utility/download?path=%2Fstatic%2Fpdfs%2F2014%2FRLX%2F2014_RLX_Hybrid_AcuraLink.pdf","monitor","The U.S. RLX Hybrid guide lists Maintenance Minder messages. Check the service codes in the car and use your hybrid owner’s manual for the work and time limits that apply.|美國版 RLX Hybrid 指南列有 Maintenance Minder 提示。請查看車內保養代碼，按混能版車主手冊確認所需項目及時間上限。|美国版 RLX Hybrid 指南列有 Maintenance Minder 提示。请查看车内保养代码，按混动版车主手册确认所需项目和时间上限。|미국 RLX 하이브리드 안내서에는 Maintenance Minder 알림이 나와 있습니다. 차량의 정비 코드를 확인하고, 해당 작업과 기한은 하이브리드 차량 사용 설명서를 참조하세요.");
  }
  // The Mexican distributor publishes one manual per model. EU5 display resets are configurable.
  if(c==="MX"&&b==="Baic"&&[2025,2026].includes(y)){
   const hub="https://motornation.com.mx/manuales-de-propietario";
   if(s==="EU5"&&kind==="BEV"){
    const book="https://www.motornation.com.mx/static/agency-go-virtual/Motornation/Manuales_de_Propietario/Manuales_de_Propietario_BAIC/Manual_del_propietario_BAIC_EU5_compressed.pdf";
    return found({},book,"monitor","On the EU5, select vehicle maintenance on the driver display to see the distance to the next visit. The counter can be set by the workshop. Check the service booklet for time limits and the work due.|在 EU5 儀錶選擇車輛保養，查看距下次保養的里程。維修廠可設定倒數里程，請查閱手冊確認時間期限和保養項目。|在 EU5 仪表选择车辆保养，查看距下次保养的里程。维修厂可设置倒数里程，请查阅手册确认时间期限和保养项目。|EU5는 계기판에서 차량 정비 메뉴를 선택하면 다음 방문까지 남은 거리를 확인할 수 있습니다. 이 거리는 정비소에서 설정할 수 있습니다. 정비 기한과 필요한 작업은 정비 수첩을 확인하세요.",{sources:[book,hub]});
   }
   if(s==="X55"&&engine==="1.5 L"&&r.gear==="Dct"&&!kind&&y===2025){
    const book="https://www.motornation.com.mx/static/agency-go-virtual/Motornation/Manuales_de_Propietario/Manuales_de_Propietario_BAIC/Manuel_propietario_X55.pdf";
    return found({visit:[5000,0,10000,0]},book,"specific","For the X55 with the A156T2H engine, the dashboard counts down to 5,000 km for the first visit, then 10,000 km between visits. Check the Mexican service booklet for earlier dates or severe use.|搭載 A156T2H 引擎的 X55 首次保養提示為 5,000 公里，之後每隔 10,000 公里保養。請查閱墨西哥保養手冊確認較早的日期或嚴苛使用要求。|搭载 A156T2H 发动机的 X55 首次保养提示为 5,000 公里，之后每隔 10,000 公里保养。请查阅墨西哥保养手册确认较早的日期或严苛使用要求。|A156T2H 엔진을 장착한 X55는 계기판에 첫 방문까지 5,000km, 이후에는 방문 주기 10,000km를 기준으로 남은 거리가 표시됩니다. 더 이른 정비 기한이나 가혹 운행 기준은 멕시코 정비 수첩을 확인하세요.",{sources:[book,"https://www.baicmexico.com/static/agency-go-virtual/Motornation/Baic/X55/2025/Ficha_Tecnica_X55_2025.pdf",hub]});
   }
  }
  if(ca&&b==="Subaru"&&kind==="HEV"&&(y===2025&&s==="FORESTER E-BOXER HYBRID AWD"||y===2026&&engine.startsWith("2.5 ")&&r.gear==="AV6"&&/^(CROSSTREK|FORESTER) HYBRID AWD$/.test(s))){
   const booklet=y===2025?"https://viewer.joomag.com/2025-subaru-hybrid-warranty-maintenance-roadside-assistance/0579410001761233453/p":
    "https://viewer.joomag.com/2026-subaru-hybride-livret-de-garantie/0226668001761240872/p";
   const spec={visit:[10000,6],oil:[10000,6],oilSevere:[5000,3],rotate:[10000,6],brakes:[20000,12],brakeLines:[20000,12],
    parking:[20000,12],boots:[20000,12],steering:[20000,12],suspension:[20000,12],cabin:[20000,12],beltCheck:[50000,30],
    fuelLines:[50000,30],air:[50000,30],cooling:[50000,30],atCheck:[50000,30],plug:[100000,60],
    cool:[220000,132,120000,72],inverter:[220000,132,120000,72]};
   if(y===2026)Object.assign(spec,{frontDiffCheck:[50000,30],rearDiffCheck:[50000,30]});
   return found(spec,booklet+"27","specific",
    "For frequent severe use, change transmission fluid every 40,000 km where applicable. For high humidity or mountain driving, change brake fluid every 20,000 km or 15 months. See notes 1, 4 and 5 in the hybrid booklet.|經常在嚴苛條件下使用時，適用車款每 40,000 公里換變速箱油。高濕度或山區行車時，每 20,000 公里或 15 個月換煞車油。請參閱混能版手冊註 1、4、5。|经常在严苛条件下使用时，适用车型每 40,000 公里换变速箱油。高湿度或山区行车时，每 20,000 公里或 15 个月换制动液。请参阅混动版手册注 1、4、5。|가혹 조건에서 자주 운행하는 해당 차량은 40,000km마다 변속기 오일을 교환하세요. 고습 지역 또는 산악 지역에서는 20,000km 또는 15개월마다 브레이크액을 교환하세요. 하이브리드 정비 수첩의 주석 1, 4, 5를 참조하세요.",
    {sources:[booklet+"27",booklet+"26",booklet+"28",booklet+"29",guide].filter(Boolean)});
  }
  // North American handbooks, Mobility > Maintenance system. Use CBS only
  // for the covered engine years. Do not import US warranty limits to Canada.
  if(b==="Toyota"&&!kind&&y>=2020&&y<=2026){
   const six=/^3\.0 L · 6 cyl/.test(engine),four=/^2\.0 L · 4 cyl/.test(engine);
   const na=ca&&(r.gear==="AS8"||y>=2023&&six&&r.gear==="M6")&&
     (y===2020&&six&&s==="GR SUPRA"||y>=2021&&six&&s==="GR SUPRA 3.0"||y>=2021&&y<=2024&&four&&s==="GR SUPRA 2.0");
   if(na){
    const book=[
     "https://manuals.plus/m/e845db51a268c0ab1faf9115c42196cb0f8c24829c666d563abc9e7d5bfa8693",
     "https://manuals.plus/m/9967dd4d2d61aaa4df5ca85439d1b05d250d9a027497fc0a2572e40b2e702fbc",
     "https://manuals.plus/m/3818257136bcaa9c031d06076e4924d0b9c4fc215eb5c5651d4e97536afb4280",
     "https://manuals.plus/m/b811a61199fe90368a00b1c17739f641c77133601ba8a31d4320351e71bdcf27",
     "https://manuals.plus/m/8fb592ff49062fabc819cce950c3bdfed183a233814d8c91fc8f46253471723a",
     "https://manualzz.com/doc/79638231/toyota-supra-2025-owner-manual",
     "https://manuals.plus/m/48e8e40962bae16ebdfd9558485743725b5ccd62d5bcbc139ad6714b3ceee095"
][y-2020];
    return found({},book,"monitor","GR Supra uses Condition Based Service (CBS). Open Vehicle status in Toyota Supra Command and check each service due. CBS accounts for how you drive. Check the maintenance booklet for time limits and other work that the display may omit.|GR Supra 的 CBS 系統會依行車狀況計算保養需求。在 Toyota Supra Command 的「車輛狀態」查看各項保養期限。另請查看保養冊中的時間上限和螢幕未列出的項目。|GR Supra 的 CBS 系统会按行驶状况计算保养需求。在 Toyota Supra Command 的“车辆状态”查看各项保养期限。另请查看保养册中的时间上限和屏幕未列出的项目。|GR Supra는 차량 상태 기반 정비 시스템(CBS)을 사용합니다. Toyota Supra Command에서 차량 상태(Vehicle status)를 열어 항목별 정비 시기를 확인하세요. CBS는 운전 습관을 반영합니다. 화면에 표시되지 않을 수 있는 기한과 다른 작업은 정비 수첩을 확인하세요.",{sources:[book,guide].filter(Boolean)});
   }
  }
  // MMNA Warranty & Maintenance Manuals. Schedule 1 covers severe operation.
  if(us&&b==="Mitsubishi"){
   const size=parseFloat(engine);
   if(kind==="PHEV"&&s==="OUTLANDER PHEV"&&(y===2019&&size===2||y===2022&&size===2.4)&&r.drive==="AWD"){
    const link=y===2019?"https://www.mitsubishicars.com/content/dam/mitsubishi-motors-us/images/siteimages/pdf/what-drives-us/road-assistance/2019MY%20Waranty%20Manual%20Complete%20PHEV%20only.pdf#page=38":"https://www.mitsubishicars.com/content/dam/mitsubishi-motors-us/images/siteimages/pdf/what-drives-us/warranty/2022-Mitsubishi-Warranty-Outlander-PHEV.pdf#page=37";
    return found({oil:[7500,6],oilSevere:[3750,3],air:[30000,24],cabin:[15000,12],rotate:[7500,0],brakes:[15000,12],brakeLines:[15000,12],brakeFluid:[45000,36],boots:[15000,12],beltCheck:[30000,24],suspension:[30000,24],exhaust:[30000,24],kit:[0,12],plug:[105000,0],cool:[120000,96,90000,72],coolEV:[0,240]},link,"specific","Schedule 2 covers normal use. Use Schedule 1 for frequent driving on salted roads, winter short trips, towing or extended idling. It shortens the oil and filter interval and changes other checks. The electric drive coolant interval applies to the rear motor.|表二適用於一般行駛。經常在撒鹽路面行駛、冬季短途行車、拖車或長時間怠速時請用表一，機油和濾芯的週期較短，其他檢查也有變化。電驅冷卻液週期適用於後馬達。|表二适用于一般行驶。经常在撒盐路面行驶、冬季短途行车、拖车或长时间怠速时请用表一，机油和滤芯的周期较短，其他检查也有变化。电驱冷却液周期适用于后电机。|일반 운행은 정비표 2를 따르세요. 제설용 소금이 뿌려진 도로를 자주 달리거나 겨울철 단거리 주행, 견인, 장시간 공회전을 하는 경우 정비표 1을 따르세요. 엔진 오일과 필터 교환 주기가 짧아지며 다른 점검 항목도 달라집니다. 전기 구동 장치 냉각수 교환 주기는 후륜 모터에 적용됩니다.");
   }
   if(y===2013&&!kind&&/^LANCER( EVOLUTION)?$/.test(s)&&size===2&&/Turbo/i.test(engine)&&r.drive==="AWD"&&/^(Manual 5-spd|Automatic \(AM6\))$/.test(r.gear)){
    const sst=r.gear.startsWith("Automatic");
    return found({oilLimit:[3000,6],oilFilter:[9000,18],rotate:[6000,12],air:[15000,30],cabin:[15000,30],brakes:[15000,30],brakeLines:[15000,30],suspension:[15000,30],boots:[15000,30],transfer:[30000,60],rearDiff:[30000,60],belt:[30000,60],plug:[60000,120],...(sst?{at:[60000,120]}:{mt:[30000,60]})},"https://www.mitsubishicars.com/content/dam/mitsubishi-motors-us/images/siteimages/pdf/what-drives-us/warranty/2013-Mitsubishi-Warranty-Turbo%20.pdf","specific","The US Evolution and Ralliart booklet lists separate oil and filter intervals. With frequent salted roads, extended idling or short trips in freezing weather, use its severe schedule, starting with oil every 3,000 miles or 3 months. For the twin-clutch gearbox, replace the filter with the fluid.|美規 Evolution 和 Ralliart 手冊列出不同的機油和濾芯週期。常在撒鹽路面行駛、長時間怠速或冰點以下短途行車時，請參閱嚴苛行駛保養表，每 3,000 英里或 3 個月換機油。雙離合器變速箱換油時一併換濾芯。|美规 Evolution 和 Ralliart 手册列出不同的机油和滤芯周期。常在撒盐路面行驶、长时间怠速或冰点以下短途行车时，请参阅严苛行驶保养表，每 3,000 英里或 3 个月换机油。双离合器变速箱换油时一并换滤芯。|미국 Evolution 및 Ralliart 정비 수첩은 엔진 오일과 필터의 교환 주기를 각각 안내합니다. 제설용 소금이 뿌려진 도로를 자주 달리거나 장시간 공회전, 영하에서 단거리 주행을 하는 경우 가혹 운행 정비표에 따라 엔진 오일을 3,000마일 또는 3개월마다 교환하세요. 듀얼 클러치 변속기의 오일을 교환할 때는 필터도 함께 교환하세요.");
   }
   if(y===2024&&!kind&&/^OUTLANDER (2WD|4WD)$/.test(s)&&size===2.5){
    const doc="https://www.mitsubishi-motors.ca/content/dam/mitsubishi-motors-ca/en/manuals/outlander/23_Outlander_English.pdf#page=120";
    return found({oilLimit:[10000,12],rotate:[7500,0]},doc,"specific","The 2024 US 2.5 L oil change limit is one year or 10,000 miles, whichever comes first. If equipped, the oil monitor may call for service earlier. When the display says service is due, have it done within two weeks and before driving another 500 miles.|美規 2024 年款 2.5 公升引擎最遲每年或每 10,000 英里換機油，以較早者為準。若配備機油監測系統，提示可能提前。顯示到期時請於兩週內及再行駛 500 英里前完成。|美规 2024 年款 2.5 升发动机最迟每年或每 10,000 英里换机油，以较早者为准。若配备机油监测系统，提示可能提前。显示到期时请于两周内及再行驶 500 英里前完成。|2024년형 미국 2.5 L 모델은 1년 또는 10,000마일 중 먼저 도래하는 시점까지 엔진 오일을 교환해야 합니다. 오일 모니터가 장착된 경우 알림이 더 일찍 뜰 수 있습니다. 정비 시기 알림이 뜨면 2주 이내이면서 추가로 500마일을 주행하기 전에 정비를 받으세요.",{sources:[doc,doc.replace("#page=120","#page=507"),"https://www.mitsubishi-motors.ca/en/owners/know-your-mitsubishi/owners-manuals",guide].filter(Boolean)});
   }
   if(y===2027&&ev&&s==="ECLIPSE SPORTBACK"&&/160 kW/.test(engine)){
    const doc="https://www.mitsubishi-motors.ca/content/dam/mitsubishi-motors-ca/en/manuals/eclipse-sportback/27-Eclipse-Sportback-EN.pdf#page=514";
    return found({rotate:[7500,6],brakeFluid:[30000,24],brakeFluidSevere:[15000,12],cabin:[15000,12],coolEV:[125000,180,75000,60],brakes:[15000,12],brakeLines:[15000,12],boots:[15000,12],cooling:[15000,12],steering:[30000,24],suspension:[30000,24]},doc,"specific","For the YM52 electric motor, inspect the charge port and rubber cap at each tire rotation. Under severe use such as frequent short trips, salt or rough roads, follow the shorter brake fluid interval and inspect brakes, suspension, steering and axle boots at each rotation. The key battery is a 24-month recommendation.|YM52 電動車每次輪胎換位時請檢查充電口和橡膠蓋。經常短途行車、在撒鹽或崎嶇路面行駛，應依較短週期換煞車油，每次輪胎換位時檢查煞車、懸掛、轉向及傳動軸防塵套。建議每 24 個月換遙控鑰匙電池。|YM52 电动车每次轮胎换位时请检查充电口和橡胶盖。经常短途行车、在撒盐或崎岖路面行驶，应依较短周期换制动液，每次轮胎换位时检查制动、悬架、转向及传动轴防尘套。建议每 24 个月换遥控钥匙电池。|YM52 전기 모터 모델은 타이어 위치를 교환할 때마다 충전구와 고무 캡을 점검하세요. 잦은 단거리 주행, 제설용 소금이 뿌려진 도로나 험로 주행 등 가혹 운행 시에는 브레이크액 교환 주기를 단축하고 타이어 위치를 교환할 때마다 브레이크, 서스펜션, 조향 장치와 차축 부트를 점검하세요. 차량 키 배터리의 권장 교환 주기는 24개월입니다.",{sources:[doc,"https://www.mitsubishicars.com/cars-and-suvs/eclipse-sportback-ev/specs",guide].filter(Boolean)});
   }
  }

  // Scion Canada C0TCI-WMR13-01, pp. 25–26. Both alternating visits include oil and filter.
  if(ca&&b==="Scion"&&y===2013&&!kind&&({TC:"2.5",XB:"2.4",XD:"1.8",IQ:"1.3","FR-S":"2.0"})[s]===engine.split(" ")[0]){
   const fr=s==="FR-S",spec={oil:[8000,6],air:[48000,0],brakeService:[32000,24],brakeFluid:[48000,36],cool:[160000,120,80000,60],plug:fr?[96000,72]:[192000,144]};
   if(s!=="IQ")spec.cabin=[16000,12];
   if(fr){
    spec.fuelFilter=[96000,72];
    if(r.gear==="AS6")spec.at=[96000,72];
   }
   const note=s==="IQ"?"Clean the cabin filter mesh every 16,000 km or 12 months. Scion Canada includes oil and filter changes in both types of visit. See pages 25–26 for special driving conditions.|每 16,000 公里或 12 個月清潔車廂濾網。加拿大 Scion 的兩種保養均包括更換機油和濾芯。特殊駕駛情況請參閱第 25 至 26 頁。|每 16,000 公里或 12 个月清洁座舱滤网。加拿大 Scion 的两种保养均包括更换机油和滤芯。特殊驾驶情况请参阅第 25 至 26 页。|16,000km 또는 12개월마다 실내 공기 필터의 망을 청소하세요. 사이언 캐나다는 두 가지 정비 방문 모두에 엔진 오일과 필터 교환을 포함합니다. 특수 운행 조건은 25~26쪽을 확인하세요.":"Scion Canada includes oil and filter changes in both types of visit. The more extensive service starts at 32,000 km or 24 months and repeats every 16,000 km or 12 months. See pages 25–26 for special driving conditions.|加拿大 Scion 的兩種保養均包括更換機油和濾芯。較全面的保養從 32,000 公里或 24 個月開始，之後每 16,000 公里或 12 個月一次。特殊駕駛情況請參閱第 25 至 26 頁。|加拿大 Scion 的两种保养均包括更换机油和滤芯。较全面的保养从 32,000 公里或 24 个月开始，之后每 16,000 公里或 12 个月一次。特殊驾驶情况请参阅第 25 至 26 页。|사이언 캐나다는 두 가지 정비 방문 모두에 엔진 오일과 필터 교환을 포함합니다. 종합 정비는 32,000km 또는 24개월에 시작하고 이후 16,000km 또는 12개월마다 반복합니다. 특수 운행 조건은 25~26쪽을 확인하세요.";
   return found(spec,"https://s3.amazonaws.com/toyota.site.p01/toyota/manuals/OMS3013U/OMS3013U.pdf#page=27","specific",note);
  }

  // Raider. CHARM's North American factory tables by engine, drivetrain and year.
  if(us&&b==="Mitsubishi"&&!kind&&/^RAIDER PICKUP (2WD|4WD)$/.test(s)){
   const v6=parseFloat(engine)===3.7,early=y===2006;
   if(early&&(v6||parseFloat(engine)===4.7)||y===2008&&v6){
    const car=early?(v6?"Raider V6-3.7L SOHC":"Raider V8-4.7L SOHC"):"Raider "+s.slice(-3)+" V6-3.7L";
    const root="https://charm.li/Mitsubishi/"+y+"/"+encodeURIComponent(car)+"/Repair%20and%20Diagnosis/Maintenance/Service%20Intervals/";
    const normal=root+"Normal%20Service/";
    const first=normal+"6000%20MI%20or%209600%20KM/";
    const links=[first,normal+"30000%20MI%20or%2048000%20KM/",normal+"60000%20MI%20or%2096000%20KM/"];
    const schedule={oil:[6000,0],rotate:[6000,0],plug:[30000,0]};
    if(early){
     links.push(root+"Severe%20Service/3000%20MI%20or%204800%20KM/");
     Object.assign(schedule,{oilSevere:[3000,0],airCheck:[30000,0],suspension:[6000,0],brakeLines:[6000,0],cooling:[6000,0],boots:[6000,0],exhaust:[6000,0]});
    }else schedule.air=[30000,0];
    return found(schedule,first,"specific","These are mileage checkpoints from the "+y+" Raider service tables. Follow any earlier calendar limit or oil warning in your booklet. Check the severe-use schedule for extra inspections and fluid changes.|以下為 "+y+" 年款 Raider 保養表的里程節點。若手冊列出的時間限制或換油提示較早，請以較早者為準。嚴苛行駛的額外檢查及換油項目請查閱手冊。|以下为 "+y+" 年款 Raider 保养表的里程节点。若手册列出的时间限制或换油提示较早，请以较早者为准。严苛行驶的额外检查及换油项目请查阅手册。|"+y+"년형 Raider 정비표의 주행거리별 정비 시점입니다. 정비 수첩의 기한이나 오일 교환 알림이 더 이르면 그에 따르세요. 추가 점검과 오일·소모액 교환 항목은 가혹 운행 정비표를 확인하세요.",{sources:links});
   }
  }
  // Acura's service-plan expiry is a benefit limit, not an oil change interval.
  if(us&&b==="Acura"&&!kind&&r.gear==="Automatic (S10)"){
   const mdx=y===2023&&(/^MDX (AWD|FWD)$/.test(s)&&engine.startsWith("3.5 L")||s==="MDX AWD TYPE-S"&&engine.startsWith("3.0 L")&&engine.includes("Turbo"));
   const rdx=y===2026&&/^RDX AWD(?: A-SPEC)?$/.test(s)&&engine.startsWith("2.0 L")&&engine.includes("Turbo");
   if(mdx||rdx){
    const page=mdx?"https://acuranews.com/en-US/releases/release-db2492147c55da663fd32edfea1c288a-award-winning-acura-mdx-adds-complimentary-services-for-2023-model-year":"https://www.acurainfocenter.com/2026/RDX/Feature-Guide/Acura-Maintenance-Program/";
    const book=mdx?"https://www.manua.ls/acura/mdx-2023/manual?p=601":"https://www.usermanuals.au/acura/rdx-2026/manual?p=584";
    return found({},page,"monitor","Use the Maintenance Minder codes to plan your visit. They identify which jobs are due based on how you drive. Check time limits in your manual separately. Acura’s complimentary service period only tells you how long the plan covers eligible work.|請按儀錶板上的 Maintenance Minder 代碼安排保養。系統會根據行駛情況提示到期項目，另請核對手冊中的時間上限。Acura 免費保養期只代表合資格項目的保障期限。|请按仪表上的 Maintenance Minder 代码安排保养。系统会根据行驶情况提示到期项目，另请核对手册中的时间上限。Acura 免费保养期仅代表符合条件项目的保障期限。|Maintenance Minder 코드로 정비 방문을 계획하세요. 운전 습관에 따라 필요한 작업이 코드로 표시됩니다. 기간 기준은 사용 설명서를 별도로 확인하세요. 아큐라의 무상 정비 기간은 대상 작업을 무상으로 받을 수 있는 기간만을 의미합니다.",{sources:[page,book,guide].filter(Boolean)});
   }
  }
  if(ca&&b==="Honda"&&y===2027&&s==="PRELUDE"&&engine.startsWith("2.0 L")&&(!kind||kind==="HEV")&&r.gear==="AV"){
   const page="https://www.manuals.co.uk/honda/prelude-2027/manual?p=326";
   return found({},page,"monitor","The Prelude hybrid displays a Maintenance Minder message when the estimated oil life falls below 15%. Check its codes for the work due and use the Canadian section of the manual for calendar limits.|Prelude 油電車估計的機油壽命低於 15% 時，儀錶會顯示 Maintenance Minder 提示。請按代碼核對到期項目，另查手冊加拿大版的時間上限。|Prelude 混动车估计的机油寿命低于 15% 时，仪表会显示 Maintenance Minder 提示。请按代码核对到期项目，另查手册加拿大版的时间上限。|Prelude 하이브리드는 엔진 오일 예상 잔여 수명이 15% 미만으로 떨어지면 Maintenance Minder 알림이 뜹니다. 코드로 필요한 작업을 확인하고 기간 기준은 사용 설명서의 캐나다 항목을 확인하세요.",{sources:[page,"https://www.honda.ca/en/prelude/2027","https://www.honda.ca/en/service-parts/maintenance-schedules"]});
  }

  if(us&&b==="Subaru"&&y===2014&&s==="XV CROSSTREK HYBRID AWD"&&kind==="HEV"&&/^2\.0 L/.test(engine)&&/variable/i.test(r.gear)){
   // The 2014 U.S. booklet covers the HEV on pp. 10, 12 and 16. The XV schedule on p. 36 is shared.
   const spec={oil:[7500,7.5],oilSevere:[3750,3.75],plug:[60000,60],air:[30000,30],rotate:[7500,7.5],fuelFilter:[75000,75],brakeFluid:[30000,30],brakeFluidSevere:[15000,15],cabin:[7500,12],brakes:[15000,15],cool:[137500,132,75000,72]};
   return found(spec,"https://techinfo.subaru.com/stis/doc/warrantyBooklet/2014_war_and_maint.pdf#page=36","specific","The U.S. XV Crosstrek chart covers both powertrains. Repeated short trips or extreme cold shorten oil service. High humidity or mountain driving shortens the brake fluid interval. See pages 36–37 for severe-use CVT and differential fluid requirements.|美國 XV Crosstrek 保養表涵蓋兩種動力。經常短途或嚴寒行車須提早換機油。高濕度或山區行車須提早換煞車油。嚴苛使用時的無段變速箱油及差速器油要求請參閱第 36 至 37 頁。|美国 XV Crosstrek 保养表涵盖两种动力。经常短途或严寒行车须提早换机油。高湿度或山区行车须提早换制动液。严苛使用时的无级变速箱油及差速器油要求请参阅第 36 至 37 页。|미국 XV Crosstrek 정비표는 두 가지 파워트레인에 모두 적용됩니다. 단거리 주행을 반복하거나 혹한에서 운행하면 엔진 오일 교환 주기가 짧아집니다. 습도가 높은 환경이나 산악 지역에서는 브레이크액 교환 주기가 짧아집니다. 가혹 운행 시 CVT 및 디퍼렌셜 오일 정비 기준은 36~37쪽을 확인하세요.");
  }

  if(ca&&b==="Subaru"){
   if(kind==="BEV"&&r.gear==="A1"&&(y===2023&&s==="SOLTERRA AWD"||(y===2026||y===2027)&&/^(SOLTERRA AWD|TRAILSEEKER AWD|UNCHARTED(?: AWD| LONG RANGE)?)$/.test(s))){
    const ref=y===2027?"https://viewer.joomag.com/2027-subaru-ev-warranty-maintenance-warranty-maintenance-roadside-assistance/0221433001782826781/p26":
     y===2023?"https://viewer.joomag.com/livret-garantie-et-entretien-solterra-2023/0551210001668795671/p25":"https://viewer.joomag.com/2026-subaru-ev-warranty-maintenance-warranty-maintenance-roadside-assistance/0221677001765289388/p26";
    const spec={visit:[10000,6],rotate:[8000,6],brakes:[8000,6],cabin:[48000,0]};
    if(y>=2026)spec.coolEV=[192000,0,80000,0];
    if(y===2027)Object.assign(spec,{brakeMeasure:[48000,0],brakeLines:[24000,12],steering:[24000,12],suspension:[24000,12],
     boots:[24000,12],evCoolCheck:[24000,0],evGearCheck:[48000,24],cabinCheck:[8000,0]});
    return found(spec,ref,"specific","The booklet lists a general visit at 10,000 km or 6 months. Its EV table calls for earlier tire rotation and a visual brake check at 8,000 km or 6 months. Measure disc thickness and runout every 48,000 km.|手冊列出一般保養週期為 10,000 公里或 6 個月。電動車表格要求較早在 8,000 公里或 6 個月輪換輪胎及目視檢查煞車。每 48,000 公里量度煞車碟厚度及偏擺。|手册列出一般保养周期为 10,000 公里或 6 个月。电动车表格要求较早在 8,000 公里或 6 个月轮换轮胎及目视检查制动系统。每 48,000 公里测量制动盘厚度及偏摆。|정비 수첩의 일반 방문 기준은 10,000km 또는 6개월입니다. 전기차 정비표에는 이보다 이른 8,000km 또는 6개월에 타이어 위치 교환과 브레이크 육안 점검을 하도록 나와 있습니다. 48,000km마다 브레이크 디스크 두께와 흔들림을 측정하세요.",{sources:[ref,ref.replace(/\d+$/,y===2023?"24":"25"),guide]});
   }
  }

  if ((us || ca) && b==="Mitsubishi" && y===2026) {
    const plug=kind==="PHEV" && parseFloat(engine)===2.4 && (us ? s==="OUTLANDER PHEV" : s==="OUTLANDER PHEV AWD");
    if (plug || (us && /^OUTLANDER [24]WD$/.test(s) && kind==="HEV" && parseFloat(engine)===1.5 && /turbo/i.test(engine))) {
      const doc=plug ? "https://www.mitsubishi-motors.ca/content/dam/mitsubishi-motors-ca/en/manuals/outlander-phev/26_Outlander_PHEV_T00UMW793P-A_English.pdf#page=517" : "https://www.mitsubishi-motors.ca/content/dam/mitsubishi-motors-ca/en/manuals/outlander/26_Outlander_Owner_Manual.pdf#page=451";
      return found({rotate:[us?7500:12000,0]},doc,"specific","The 2026 owner’s manual lists this tire rotation under General maintenance. Use the Warranty and Maintenance Manual for the other service intervals. The distance you can set on the dash is a reminder you choose.|2026 年款車主手冊在一般保養中列出此輪胎換位週期。其他項目請依保固及保養手冊。儀表板上可自行設定的里程只是個人提醒。|2026 年款车主手册在一般保养中列出此轮胎换位周期。其他项目请依保修及保养手册。仪表板上可自行设置的里程只是个人提醒。|2026년형 사용 설명서의 일반 정비 항목에 이 타이어 위치 교환 주기가 나와 있습니다. 다른 정비 주기는 보증 및 정비 설명서를 확인하세요. 계기판에서 설정할 수 있는 주행거리는 운전자가 정하는 알림 기준입니다.",{sources:[doc,"https://www.mitsubishi-motors.ca/en/owners/know-your-mitsubishi/owners-manuals",guide].filter(Boolean)});
    }
  }
  if (us && b==="Mitsubishi" && parseFloat(engine)===2 && /Turbo/i.test(engine)) {
    const spec={
      "2008 LANCER EVOLUTION":"https://charm.li/Mitsubishi/2008/Lancer%20Evolution%20L4-2.0L%20Turbo%20%284B11T%2FC%29/Repair%20and%20Diagnosis/",
      "2010 LANCER EVOLUTION":"https://charm.li/Mitsubishi/2010/Lancer%20Evolution%20L4-2.0L%20Turbo%20%284B11T%2FC%29/Repair%20and%20Diagnosis/",
      "2010 LANCER":"https://charm.li/Mitsubishi/2010/Lancer%20Ralliart%20L4-2.0L%20Turbo%20%284B11T%29/Repair%20and%20Diagnosis/",
      "2010 LANCER SPORTBACK":"https://charm.li/Mitsubishi/2010/Lancer%20Sportback%20Ralliart%20L4-2.0L%20Turbo%20%284B11T%29/Repair%20and%20Diagnosis/",
      "2011 LANCER":"https://charm.li/Mitsubishi/2011/Lancer%20L4-2.0L%20Turbo%20%284B11T%29/Repair%20and%20Diagnosis/",
      "2011 LANCER SPORTBACK":"https://charm.li/Mitsubishi/2011/Lancer%20Sportback%20L4-2.0L%20Turbo%20%284B11T%29/Repair%20and%20Diagnosis/"
    }[y+" "+s];
    if(spec)return found({visit:[5000,0]},spec,"specific","The US turbo service schedule lists normal visits every 5,000 miles. Under severe use the visits come every 3,000 miles instead. Check the Warranty and Maintenance Manual for time limits and the work at each visit. Use an earlier deadline if one applies.|美規渦輪車款一般每 5,000 英里保養一次。嚴苛用車時改為每 3,000 英里一次。請查閱保固及保養手冊，核對時間限制及每次保養項目，以較早到期者為準。|美规涡轮车型一般每 5,000 英里保养一次。严苛用车时改为每 3,000 英里一次。请查阅保修及保养手册，核对时间限制及每次保养项目，以较早到期者为准。|미국 터보 모델 정비표에 따르면 일반 운행 시 5,000마일마다, 가혹 운행 시 3,000마일마다 정비를 받습니다. 정비 기한과 방문 시기별 작업은 보증 및 정비 설명서를 확인하세요. 더 이른 기한이 적용된다면 그에 따르세요.",{sources:[spec,guide].filter(Boolean)});
  }

  // Only the general monthly owner checks are independent of the service
  // package. Do not export the 2025 oil and filter schedule to other years.
  if(ca&&b==="Mitsubishi"&&y>=2005&&y<=2027&&/^(ECLIPSE|ENDEAVOR|GALANT|LANCER|MONTERO|OUTLANDER|RVR|I-MIEV)\b/.test(s)){
    const monthly="https://www.mitsubishi-motors.ca/en/milife/maintaining-your-mitsubishi--understanding-what-is-needed--when";
    const sources=[monthly];
    if(y===2011&&/^ECLIPSE(?: SPYDER)?$/.test(s))sources.push("https://www.carmanualsonline.info/mitsubishi-eclipse-2011-4-g-owners-manual/42");
    if(y===2012&&/^ECLIPSE(?: SPYDER)?$/.test(s))sources.push("https://www.autoguidegalaxy.com/2012-mitsubishi-eclipse-owners-manual/3/?srch=spare");
    sources.push(guide);
    return found({tires:[0,1],lights:[0,1],washer:[0,1]},monthly,"brand",
     "Monthly home checks from Mitsubishi Canada only. We could not verify a service schedule for this model and year. Check your warranty and maintenance booklet for required service intervals.|僅列三菱加拿大的每月自行檢查項目。此年款的保養週期尚未核實。請查閱隨車保固及保養手冊確認所需的保養週期。|仅列三菱加拿大的每月自行检查项目。此年款的保养周期尚未核实。请查阅随车保修及保养手册确认所需的保养周期。|미쓰비시 캐나다의 월간 자가 점검 항목만 표시합니다. 해당 모델 및 연식의 정비 주기는 확인되지 않았습니다. 필요한 정비 주기는 보증 및 정비 수첩을 확인하세요.",
     {sources,ownerChecksOnly:true});
  }

  // U.S. Scion schedule booklets. Archive hosts carry the original Scion editions.
  if(us&&b==="Scion"&&!kind&&({XB:"2.4",XD:"1.8","FR-S":"2.0",TC:"2.5",IA:"1.5"})[s]===engine.split(" ")[0]){
   const source={
    "2008XB": "https://www.carmanualsonline.info/toyota-xb-2008-warranties-maintenance-guides-in-english",
    "2009XD": "https://manuals.plus/m/fa3a4ff83b9fd81a0a4919af2bc82e102e80498951c53fad1f7854f58cd56e0e.pdf#page=6",
    "2012XD": "https://www.carmanualsonline.info/toyota-xd-2012-warranties-maintenance-guides-in-english/4",
    "2013FR-S": "https://manuals.plus/m/23e699a0d5616e1ee3c759f3838f9de744360c2b1681118f2446946048195442.pdf#page=37",
    "2014TC": "https://www.carmanualsonline.info/toyota-tc-2014-warranties-maintenance-guides-in-english-2/4",
    "2015TC": "https://www.carmanualsonline.info/toyota-tc-2015-warranties-maintenance-guides-in-english/4",
    "2016IA": "https://manuals.plus/m/3d0abccbcb37ebe4cc731037d43338508518cc3fb3cb6385e6a3c8fd34bd0342.pdf#page=36"
   }[y+s];
   if(source){
    const copy={sources:[source,"https://www.toyota.com/owners/warranty-owners-manuals"]};
    if(s==="FR-S"){
     const spec={oil:[7500,7.5],oilSevere:[3750,3.75],rotate:[7500,7.5],air:[30000,30],cabin:[15000,15],plug:[60000,60],brakeFluid:[30000,30],brakeFluidSevere:[15000,15],fuelFilter:[75000,75],cool:[137500,132,75000,72]};
     if(/^Automatic/.test(r.gear))spec.at=[60000,60];
     return found(spec,source,"specific","Scion’s US guide lists shorter oil intervals for repeated short trips or extreme cold. Use the shorter brake fluid interval in high humidity or mountainous areas. See pages 36–40.|Scion 美國版手冊列明，經常短途行駛或在嚴寒下用車應提早換機油。潮濕或山區行駛應縮短煞車油更換週期。詳見第 36 至 40 頁。|Scion 美国版手册说明，经常短途行驶或在严寒下用车应提前换机油。在高湿度或山区行驶应缩短制动液更换周期。详见第 36 至 40 页。|사이언 미국 안내서에 따르면 단거리 주행을 반복하거나 혹한에서 운행하면 엔진 오일 교환 주기가 짧아집니다. 습도가 높은 환경이나 산악 지역에서는 단축된 브레이크액 교환 주기를 따르세요. 36~40쪽을 확인하세요.",copy);
    }
    if(s==="IA"){
     // The flexible oil monitor has a separate ceiling. The tire log uses uneven month steps.
     return found({oilLimit:[10000,12],rotate:[7500,0],air:[30000,36],cabin:[30000,36],plug:[75000,90],cool:[120000,120,60000,72]},source,"specific","Follow the flexible oil monitor if it calls for service sooner. With monitoring off, change oil and filter every 7,500 miles or 6 months. The first tire rotation is at 7,500 miles or 6 months. Check the log for later dates. Coolant timing uses the earlier limit in footnote 3 on page 51.|若機油監測系統提早提示，請按提示保養。關閉監測時，每 7,500 英里或 6 個月更換機油和濾芯。首次輪胎換位為 7,500 英里或 6 個月，之後的日期請查保養表。冷卻液按第 51 頁註 3 的較早期限。|若机油监测系统提前提示，请按提示保养。关闭监测时，每 7,500 英里或 6 个月更换机油和滤芯。首次轮胎换位为 7,500 英里或 6 个月，之后的日期请查保养表。冷却液按第 51 页注 3 的较早期限。|운행 조건을 반영한 오일 모니터에 더 이른 정비 알림이 뜨면 그에 따르세요. 모니터를 끈 경우에는 7,500마일 또는 6개월마다 엔진 오일과 필터를 교환하세요. 첫 타이어 위치 교환은 7,500마일 또는 6개월에 하세요. 이후 일정은 정비 기록표를 확인하세요. 냉각수 교환 시기는 51쪽 주석 3의 기준 중 더 이른 시점을 적용합니다.",copy);
    }
    const spec={oil:y<2010?[5000,6]:[10000,12],rotate:[5000,6],air:[30000,36],plug:[120000,144],cool:[100000,120,50000,60]};
    if(s==="XB")spec.cabin=[30000,36];
    if(y>=2010)spec.oilSevere=[5000,6];
    const note=y<2010?"Use the Scion US maintenance log for inspections and extra service in dusty conditions.|在多塵環境行駛，請按 Scion 美國版保養表檢查和進行額外保養。|在多尘环境行驶，请按 Scion 美国版保养表检查和进行额外保养。|점검 항목과 먼지가 많은 환경에서 필요한 추가 정비는 사이언 미국 정비 기록표를 확인하세요.":"The longer oil interval requires 0W-20. Use 5,000 miles or 6 months if another oil was used or the driving conditions listed in the US guide apply.|較長的機油週期須使用 0W-20。若上次使用其他機油，或符合美國版手冊所列的特殊行車條件，請每 5,000 英里或 6 個月更換。|较长的机油周期须使用 0W-20。若上次使用其他机油，或符合美国版手册所列的特殊行驶条件，请每 5,000 英里或 6 个月更换。|더 긴 엔진 오일 교환 주기를 적용하려면 0W-20을 사용해야 합니다. 다른 오일을 사용했거나 미국 안내서에 명시된 운행 조건에 해당하면 5,000마일 또는 6개월마다 교환하세요.";
    return found(spec,source,"specific",note,copy);
   }
  }

  if (us && b==="Suzuki") {
    const doc={
      "2005 AERIO 2.3":"https://alloemmanuals.com/manual/Suzuki/2005/Aerio%20L4-2.3L/Repair%20and%20Diagnosis",
      "2005 AERIO SX 2.3":"https://alloemmanuals.com/manual/Suzuki/2005/Aerio%20L4-2.3L/Repair%20and%20Diagnosis",
      "2005 GRAND VITARA XL7 2.7":"https://charm.li/Suzuki/2005/XL-7%202WD%20V6-2.7L/Repair%20and%20Diagnosis/",
      "2005 GRAND VITARA XL7 4WD 2.7":"https://charm.li/Suzuki/2005/XL-7%204WD%20V6-2.7L/Repair%20and%20Diagnosis/",
      "2006 GRAND VITARA XL7 2.7":"https://charm.li/Suzuki/2006/XL-7%202WD%20V6-2.7L/Repair%20and%20Diagnosis/",
      "2006 GRAND VITARA XL7 4WD 2.7":"https://lemon.dogeware.me/Suzuki/2006/XL-7%204WD%20V6-2.7L/Repair%20and%20Diagnosis/",
      "2007 SX4 2":"https://charm.li/Suzuki/2007/SX4%202WD%20L4-2.0L/Repair%20and%20Diagnosis/",
      "2007 SX4 AWD 2":"https://charm.li/Suzuki/2007/SX4%204WD%20L4-2.0L/Repair%20and%20Diagnosis/",
      "2009 XL7 FWD 3.6":"https://charm.li/Suzuki/2009/XL-7%202WD%20V6-3.6L/Repair%20and%20Diagnosis/",
      "2009 XL7 AWD 3.6":"https://charm.li/Suzuki/2009/XL-7%204WD%20V6-3.6L/Repair%20and%20Diagnosis/",
      "2010 GRAND VITARA 2.4":"https://charm.li/Suzuki/2010/Grand%20Vitara%202WD%20L4-2.4L/Repair%20and%20Diagnosis/",
      "2010 GRAND VITARA 4WD 2.4":"https://charm.li/Suzuki/2010/Grand%20Vitara%204WD%20L4-2.4L/Repair%20and%20Diagnosis/"
    }[y+" "+s+" "+parseFloat(engine)];
    if (doc) return found({visit:[7500,0]},doc,"specific","The US normal service table lists a visit every 7,500 miles. Items vary from visit to visit. Severe use can bring work forward. Check the maintenance booklet for calendar limits and the tasks at each visit.|美規一般保養表列出每 7,500 英里保養一次。每次項目不同，嚴苛用車時可能要提早保養。請查閱保養手冊，核對時間限制及各次保養項目。|美规常规保养表列出每 7,500 英里保养一次。每次项目不同，严苛用车时可能要提前保养。请查阅保养手册，核对时间限制及各次保养项目。|미국 일반 정비표에 따르면 7,500마일마다 정비를 받으며 방문 시기별로 작업이 다릅니다. 가혹 운행 시 정비 시기가 앞당겨질 수 있습니다. 정비 기한과 방문 시기별 작업은 정비 수첩을 확인하세요.",{sources:[doc,guide].filter(Boolean)});
  }
});
