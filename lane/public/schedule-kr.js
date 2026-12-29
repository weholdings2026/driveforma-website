"use strict";
// Resolve only a matching region, model, year and equipment group.
(window.LaneSchedules ||= []).push(function(r,{c,y,b,model,engine,kind,us,ca,s,ev,guide,found,general,minder,basic,manual,hondas}){
  if(b==="Hyundai"){
   const edition=hyundaiEditions(r,{ca,us,b,s,y,engine,kind,found,guide});
   if(edition)return edition;
  }
  if((us||ca)&&b==="Kia"&&kind!=="Diesel"&&kind!=="FCEV"){
   // Archived Kia US manuals. Keep the mileage-only guide separate from the full EV9 schedule.
   if(us&&!kind&&y===2024&&/^FORTE(?: FE)?$/.test(s)&&r.drive==="FWD"){
    const turbo=parseFloat(engine)===1.6&&/Turbo/i.test(engine)&&s==="FORTE"&&/^(?:Automatic \(AM-S7\)|Manual 6-spd)$/.test(r.gear);
    if(turbo||parseFloat(engine)===2&&!/Turbo/i.test(engine)&&r.gear==="Automatic (variable gear ratios)"){
     const next=[turbo?6000:8000,12];
     const handbook="https://ownersmanuals2.com/kia/forte-2024-owners-manual-95976";
     return found({oil:next,oilSevere:[turbo?3000:5000,6],rotate:next,fluidCheck:next,batteryCheck:next,cabin:[turbo?12000:16000,24],
      air:[24000,turbo?48:36],plug:[turbo?42000:96000,0],brakeFluid:[48000,48],cool:[120000,120,24000,24]},
      handbook,"specific",
      "Use the severe-use oil interval only if your driving conditions qualify. Check the transmission fluid table for your gearbox. Short trips or heavy traffic may also change other service intervals.|只有符合嚴苛行駛條件時才採用較短的機油週期。請按變速箱型號核對油液保養表。短程或擁堵行駛也可能影響其他保養週期。|只有符合严苛驾驶条件时才采用较短的机油周期。请按变速箱型号核对油液保养表。短途或拥堵行驶也可能影响其他保养周期。|가혹 조건에 해당할 때만 짧은 엔진 오일 교환 주기를 적용하세요. 해당 변속기의 오일 정비표를 확인하세요. 단거리 운전이나 교통 정체로 다른 정비 주기도 바뀔 수 있습니다.",
      {sources:[handbook,"https://www.autouserguide.com/kia/2024-kia-forte-schedule-maintenance-guide/",guide].filter(Boolean)});
    }
   }
   if(us&&kind==="BEV"&&y===2025&&/^EV9\b/.test(s)){
    const annual=[8000,12];
    return found({rotate:annual,brakes:annual,fluidCheck:annual,batteryCheck:annual,brakeLines:annual,steering:annual,suspension:annual,
     boots:[16000,24],cabin:[16000,24],brakeFluid:[48000,48],coolEV:[120000,120,24000,24]},
     "https://cdn.dealereprocess.org/cdn/servicemanuals/kia/2025-ev9.pdf#page=556","specific",
     "Rotate compatible tires only. Check Kia’s severe-use table to see if the 72,000-mile reduction gear fluid change applies. Replace this fluid after submersion.|僅可對調相容的輪胎。請查閱 Kia 嚴苛行駛條件表，確認是否須每 72,000 英里更換減速齒輪油。若曾浸水，須更換此油。|仅可换位使用相容的轮胎。请查阅 Kia 严苛驾驶条件表，确认是否须每 72,000 英里更换减速齿轮油。若曾浸水，须更换此油。|호환되는 타이어만 위치를 바꾸세요. 기아 가혹 조건 정비표에서 감속기 오일 72,000마일 교환 주기가 적용되는지 확인하세요. 침수 후에는 이 오일을 교환하세요.");
   }
   if(us&&!kind&&y===2012&&/^SORENTO (?:2WD|4WD)$/.test(s)&&parseFloat(engine)===2.4){
    // The selector cannot reliably distinguish GDI from MPI. Do not assign MPI oil or plugs.
    const q={rotate:[7500,0],cabinIfFitted:[15000,0],air:[30000,0],beltCheck:[60000,0,15000,0],cool:[120000,0,0,0]};
    const marks={};
    for(const [item,[start,,step=start]] of Object.entries(q))
     marks[item]=Array.from({length:step?1+Math.floor((120000-start)/step):1},(_,i)=>[start+i*step,0]);
    return found(q,"https://www.kianbattery.com/wp-content/uploads/2023/10/2012-kia-sorento-Features-Functions-Guide.pdf#page=40","specific",
     "Selected work through 120,000 miles. Check your manual for time limits, engine oil and spark plugs by engine. On 4WD models, change transfer case and rear differential oil after submersion.|以下為首 120,000 英里的部分保養項目。請按引擎型號查閱手冊，核對時間限制、機油及火星塞週期。四輪驅動車輛浸水後須更換分動箱及後差速器油。|以下为前 120,000 英里的部分保养项目。请按发动机型号查阅手册，核对时间限制、机油及火花塞周期。四驱车辆浸水后须更换分动箱及后差速器油。|120,000마일까지의 일부 정비 항목입니다. 설명서에서 기간 기준과 엔진별 오일 및 점화 플러그 교환 주기를 확인하세요. 4륜 구동 차량은 침수 후 트랜스퍼 케이스 및 뒤 차동기어 오일을 교환하세요.",{marks});
   }
   // Keys distinguish the market, powertrain and model year. Each path is a Kia table.
   // The second profile index, where present, is the specified alternate engine.
   const books={"USSorento2023":["MQ4a/2023/en_US/topics/chapter7_4_1.html",0],
    "USSorento2026":["MQ4A/2026/en_US/topics/t00791.html",1],
    "USSorento2024":["MQ4A/2024/en_US/topics/chapter8_4_1.html",1],
    "USSorento2025":["MQ4A/2025/en_US/topics/chapter8_4_1.html",1],
    "CASeltos2023":["SP2/2023/en_CA/topics/chapter7_4.html",2,3],
    "CASeltos2024":["SP2/2024/en_CA/topics/chapter7_4.html",5,4],
    "USSeltos2023":["SP2/2023/en_US/topics/chapter7_4.html",6,7],
    "CASeltos2025":["SP2/2025/en_CA/topics/chapter8_4.html",9,8],
    "USSeltos2024":["SP2/2024/en_US/topics/chapter7_4.html",0],
    "USSeltos2025":["SP2/2025/en_US/topics/chapter8_4.html",1],
    "CASeltos2026":["SP2/2026/en_CA/topics/chapter8_4.html",9,8],
    "USSeltos2026":["SP2/2026/en_US/topics/chapter8_4.html",1],
    "CAK52025":["DL3/2025/en_CA/topics/chapter8_4.html",10],
    "USK52025":["DL3/2025/en_US/topics/chapter8_4.html",1],
    "USK52026":["DL3/2026/en_US/topics/chapter8_4.html",1],
    "CAK42025":["CL4/2025/en_CA/topics/chapter8_4.html",10],
    "CAK42026":["CL4/2026/en_CA/topics/t00651.html",10],
    "CAK42027":["CL4/2027/en_CA/topics/t00651.html",10],
    "USK42026":["CL4/2026/en_US/topics/t00729.html",1],
    "USTelluride2023":["ON/2023/en_US/topics/t00653.html",6],
    "CASportage2023":["NQ5/2023/en_CA/topics/chapter7_4_1.html",11],
    "USTelluride2024":["ON/2024/en_US/topics/t00659.html",6],
    "CATelluride2024":["ON/2024/en_CA/topics/chapter8_4.html",12],
    "CASportageH2024":["NQ5KH/2024/en_CA/topics/chapter9_4_1.html",13],
    "CATelluride2025":["ON/2025/en_CA/topics/chapter8_4.html",12],
    "USTelluride2025":["ON/2025/en_US/topics/chapter8_4.html",6],
    "USSportage2023":["NQ5/2023/en_US/topics/t00638.html",14],
    "CASportage2024":["NQ5/2024/en_CA/topics/chapter8_4_1.html",15],
    "USSportage2024":["NQ5/2024/en_US/topics/t00639.html",16],
    "CASportage2025":["NQ5/2025/en_CA/topics/chapter8_4_1.html",15],
    "USSportage2027":["NQ5A/2027/en_US/topics/t00736.html",16],
    "USCarnival2023":["KA4/2023/en_US/topics/t00666.html",17],
    "CACarnival2024":["KA4/2024/en_CA/topics/chapter8_4_1.html",11],
    "USCarnival2024":["KA4/2024/en_US/topics/t00671.html",17],
    "CACarnival2025":["KA4/2025/en_CA/topics/chapter8_4_1.html",15],
    "USCarnival2025":["KA4/2025/en_US/topics/chapter8_4_1.html",16],
    "CAForte2023":["BD/2023/en_CA/topics/chapter7_4.html",19,18],
    "CAForte2024":["BD/2024/en_CA/topics/chapter8_4.html",21,20],
    "USSoul2023":["SK3/2023/en_US/topics/chapter7_4_1.html",6],
    "CASoul2023":["SK3/2023/en_CA/topics/chapter7_4_1.html",22],
    "USSoul2024":["SK3/2024/en_US/topics/t00530.html",17],
    "CASoul2024":["SK3/2024/en_CA/topics/chapter8_4_1.html",22],
    "USSoul2025":["SK3/2025/en_US/topics/chapter8_4_1.html",23],
    "USNiroH2023":["SG2/2023/en_US/topics/chapter8_4_1.html",14],
    "USNiroH2024":["SG2/2024/en_US/topics/t00722.html",14],
    "CANiroH2025":["SG2/2025/en_CA/topics/chapter9_4_1.html",15],
    "USNiroH2026":["SG2/2026/en_US/topics/chapter9_4_1.html",16],
    "CAEV6E2023":["CV1/2023/en_CA/topics/chapter8_4.html",24],
    "USEV6E2023":["CV1/2023/en_US/topics/t00723.html",25],
    "USEV6E2024":["CV1/2024/en_US/topics/t00727.html",25],
    "USEV6E2026":["CV1/2026/en_US/topics/t00799.html",25],
    "CAEV9E2024":["MV1/2024/en_CA/topics/chapter9_4.html",26],
    "USEV9E2024":["MV1/2024/en_US/topics/t00830.html",27],
    "CAEV9E2026":["MV1/2026/en_CA/topics/chapter9_4.html",26],
    "CASportageH2023":["NQ5KH/2023/en_CA/topics/chapter8_4_1.html",13],
    "USSportageH2023":["NQ5KH/2023/en_US/topics/t00700.html",28],
    "USSportageH2025":["nq5kh/2025/en_us/topics/chapter9_4_1.html",29],
    "USSportageH2026":["NQ5KH/2026/en_US/topics/chapter9_4_1.html",29],
    "USSorentoH2023":["MQ4KH/2023/en_US/topics/chapter8_4_1.html",28],
    "CASorentoH2022":["MQ4KH/2022/en_CA/topics/chapter8_4_1.html",30],
    "USSorentoH2027":["MQ4KH/2027/en_US/topics/t00823.html",29],
    "USSorentoH2026":["MQ4KH/2026/en_US/topics/chapter9_4_1.html",29],
    "CACarnivalH2026":["KA4KH/2026/en_CA/topics/chapter9_4_1.html",31],
    "USCarnivalH2026":["KA4KH/2026/en_US/topics/chapter9_4_1.html",29],
    "USCarnivalH2025":["KA4KH/2025/en_US/topics/chapter9_4_1.html",29],
    "CASorento2022":["MQ4A/2022/en_CA/topics/chapter7_4_1.html",32],
    "USSorento2022":["MQ4A/2022/en_US/topics/chapter7_4_1.html",33],
    "USSorento2021":["MQ4A/2021/en_US/topics/chapter7_5_1.html",34,35],
    "CATelluride2022":["ON/2022/en_CA/topics/chapter7_4_1.html",36],
    "USEV6E2022":["CV1/2022/en_US/topics/chapter8_4.html",25],
    "CASeltos2022":["SP2/2022/en_CA/topics/chapter7_4.html",2,37],
    "CAStinger2022":["CK/2022/en_CA/topics/chapter7_4.html",30,38],
    "USTelluride2022":["ON/2022/en_US/topics/chapter7_4.html",6],
    "USNiroH2027":["SG2/2027/en_US/topics/t00741.html",39],
    "USSeltos2027":["SP3/2027/en_US/topics/t00704.html",40],
    "USK52022":["DL3a/2022/en_US/topics/chapter7_4.html",41],
    "USK52027":["DL3/2027/en_US/topics/t00655.html",1],
    "USTelluride2027":["LQ2/2027/en_US/topics/t00756.html",42],
    "CAEV6E2022":["CV1/2022/en_CA/topics/chapter8_4.html",24],
    "USEV9E2026":["MV1A/2026/en_US/topics/chapter9_4.html",27],
    "CAEV6E2026":["CV1A/2026/en_CA/topics/t00805.html",24],
    "USCarnival2027":["KA4/2027/en_US/topics/t00772.html",39],
    "USSportageH2027":["NQ5KH/2027/en_US/topics/t00828.html",29],
    "USTellurideH2027":["LQ2AH/2027/en_US/topics/t00774.html",42],
    "USCarnival2022":["KA4/2022/en_US/topics/chapter7_4_1.html",6],
    "USStinger2022":["CK/2022/en_US/topics/chapter7_4.html",41,43],
    "USCarnivalH2027":["KA4KH/2027/en_US/topics/t00808.html",42],
    "CAForte2022":["BD/2022/en_CA/topics/chapter7_4.html",12,18],
    "USForte2022":["BDm/2022/en_US/topics/chapter7_4.html",6,44],
    "USSoul2022":["SK3/2022/en_US/topics/chapter7_4.html",6,35],
    "CASoul2022":["SK3/2022/en_CA/topics/chapter7_4.html",45,46],
    "USNiroE2023":["SG2KV/2023/en_US/topics/chapter8_4.html",25],
    "USNiroH2025":["SG2/2025/en_US/topics/chapter9_4_1.html",16],
    "USNiroE2025":["SG2KV/2025/en_US/topics/chapter9_4.html",27],
    "CANiroE2026":["SG2KV/2026/en_CA/topics/chapter9_4.html",26],
    "CAEV9E2027":["MV1/2027/en_CA/topics/t00868.html",26],
    "USNiroE2022":["DEEV/2022/en_US/topics/chapter8_4.html",47],
    "CANiroE2022":["DEEV/2022/en_CA/topics/chapter8_4.html",48],
    "USNiroE2024":["SG2KV/2024/en_US/topics/t00685.html",25],
    "USNiroE2026":["SG2KV/2026/en_US/topics/chapter9_4.html",27],
    "CASoulE2022":["SK3KV/2022/en_CA/topics/chapter8_4.html",48],
    "CASoulE2024":["SK3KV/2024/en_CA/topics/chapter9_4.html",48],
    "CANiroE2024":["SG2KV/2024/en_CA/topics/chapter9_4.html",24],
    "CASoulE2023":["SK3KV/2023/en_CA/topics/chapter8_4.html",48],
    "USSorentoH2025":["MQ4KH/2025/en_US/topics/chapter9_4_1.html",29],
    "USK42025":["CL4/2025/en_US/topics/chapter8_4.html",1],
    "USSportage2025":["NQ5/2025/en_US/topics/chapter8_4_1.html",16],
    "USCarnival2026":["KA4/2026/en_US/topics/chapter8_4_1.html",16],
    "CANiroH2023":["SG2/2023/en_CA/topics/chapter8_4_1.html",11],
    "USSportageH2024":["NQ5KH/2024/en_US/topics/chapter9_4_1.html",28],
    "CANiroE2023":["SG2KV/2023/en_CA/topics/chapter8_4.html",24],
    "CANiroE2025":["SG2KV/2025/en_CA/topics/chapter9_4.html",26],
    "CAForte2017":["https://www.kia.ca/content/dam/marketing/documents/en/owners/2017/17forte.pdf",49,50],
    "CASorentoH2023":["https://www.kia.ca/content/dam/marketing/documents/en/owners/2023/23-sorento-hev-phev.pdf",13],
    "CASorento2023":["https://www.kia.ca/content/dam/marketing/documents/en/owners/2023/23-sorento.pdf",51],
    "CATelluride2023":["https://www.kia.ca/content/dam/marketing/documents/en/owners/2023/23-telluride.pdf",12]};
   const profiles=[{"oil":[8000,12],"rotate":[8000,0],"air":[24000,36],"cabin":[16000,24],"brakeFluid":[48000,48],"plug":[96000,0],"turboPlug":[48000,0],"cool":[120000,120,24000,24],"conditional":5000},
    {"oil":[8000,12],"rotate":[8000,12],"air":[24000,36],"cabin":[16000,24],"brakeFluid":[48000,48],"plug":[96000,0],"turboPlug":[48000,0],"cool":[120000,120,24000,24],"conditional":5000},
    {"oil":[12000,12],"oilSevere":[6000,6],"rotate":[12000,0],"air":[48000,48],"cabin":[24000,24],"brakeFluid":[96000,48],"plug":[156000,0],"cool":[192000,120,48000,24]},
    {"oil":[10000,12],"rotate":[10000,0],"air":[40000,48],"cabin":[20000,24],"brakeFluid":[80000,48],"plug":[70000,0],"cool":[192000,120,40000,24]},
    {"oil":[13000,12],"rotate":[13000,0],"air":[39000,36],"cabin":[26000,24],"brakeFluid":[48000,48],"plug":[78000,0],"cool":[195000,120,39000,24],"conditional":8000},
    {"oil":[12000,12],"rotate":[12000,0],"air":[48000,48],"cabin":[24000,24],"brakeFluid":[48000,48],"plug":[156000,0],"cool":[192000,120,36000,24]},
    {"oil":[8000,12],"oilSevere":[5000,6],"rotate":[8000,0],"air":[24000,36],"cabin":[16000,24],"brakeFluid":[48000,48],"plug":[96000,0],"cool":[120000,120,24000,24]},
    {"oil":[6000,12],"rotate":[6000,0],"air":[24000,48],"cabin":[12000,24],"brakeFluid":[48000,48],"plug":[42000,0],"cool":[120000,120,24000,24]},
    {"oil":[13000,12],"rotate":[13000,12],"air":[39000,36],"cabin":[26000,24],"brakeFluid":[48000,48],"plug":[78000,0],"cool":[195000,120,39000,24],"conditional":8000},
    {"oil":[12000,12],"rotate":[12000,12],"air":[48000,48],"cabin":[24000,24],"brakeFluid":[48000,48],"plug":[156000,0],"cool":[192000,120,36000,24]},
    {"oil":[13000,12],"rotate":[13000,12],"air":[39000,36],"cabin":[26000,24],"brakeFluid":[78000,48],"plug":[156000,0],"turboPlug":[78000,0],"cool":[195000,120,39000,24],"conditional":8000},
    {"oil":[13000,12],"rotate":[13000,0],"air":[39000,36],"cabin":[26000,24],"brakeFluid":[78000,48],"plug":[156000,0],"cool":[195000,120,39000,24],"conditional":8000},
    {"oil":[12000,12],"oilSevere":[6000,6],"rotate":[12000,0],"air":[48000,48],"cabin":[24000,24],"plug":[156000,0],"cool":[192000,120,36000,24]},
    {"oil":[13000,12],"rotate":[13000,0],"air":[39000,36],"cabin":[26000,24],"brakeFluid":[78000,48],"plug":[78000,0],"cool":[195000,120,39000,24],"conditional":8000},
    {"oil":[8000,12],"rotate":[8000,0],"air":[24000,36],"cabin":[16000,24],"brakeFluid":[48000,48],"plug":[96000,0],"cool":[120000,120,24000,24],"conditional":5000},
    {"oil":[13000,12],"rotate":[13000,12],"air":[39000,36],"cabin":[26000,24],"brakeFluid":[78000,48],"plug":[156000,0],"cool":[195000,120,39000,24],"conditional":8000},
    {"oil":[8000,12],"rotate":[8000,12],"air":[24000,36],"cabin":[16000,24],"brakeFluid":[48000,48],"plug":[96000,0],"cool":[120000,120,24000,24],"conditional":5000},
    {"oil":[8000,12],"rotate":[8000,0],"air":[24000,36],"cabin":[16000,24],"brakeFluid":[48000,48],"plug":[96000,0],"cool":[120000,120,24000,24]},
    {"oil":[10000,12],"oilSevere":[5000,6],"rotate":[10000,0],"air":[40000,48],"cabin":[20000,24],"plug":[70000,0],"cool":[200000,120,40000,24]},
    {"oil":[12000,12],"rotate":[12000,0],"air":[48000,48],"cabin":[24000,24],"plug":[156000,0],"cool":[192000,120,36000,24]},
    {"oil":[10000,12],"oilSevere":[5000,6],"rotate":[10000,12],"air":[40000,48],"cabin":[20000,24],"plug":[70000,0],"cool":[200000,120,40000,24]},
    {"oil":[12000,12],"rotate":[12000,12],"air":[48000,48],"cabin":[24000,24],"plug":[156000,0],"cool":[192000,120,36000,24]},
    {"oil":[12000,12],"oilSevere":[6000,6],"rotate":[12000,0],"air":[48000,48],"cabin":[24000,24],"brakeFluid":[48000,48],"plug":[156000,0],"cool":[192000,120,36000,24]},
    {"oil":[8000,12],"oilSevere":[5000,6],"rotate":[8000,12],"air":[24000,36],"cabin":[16000,24],"brakeFluid":[48000,48],"plug":[96000,0],"cool":[120000,120,24000,24]},
    {"visit":[13000,12],"rotate":[13000,0],"cabin":[26000,24],"brakeFluid":[78000,48],"coolEV":[195000,120,39000,24]},
    {"visit":[8000,12],"rotate":[8000,0],"cabin":[16000,24],"brakeFluid":[48000,48],"coolEV":[120000,120,24000,24]},
    {"visit":[13000,12],"rotate":[13000,12],"cabin":[26000,24],"brakeFluid":[78000,48],"coolEV":[195000,120,39000,24]},
    {"visit":[8000,12],"rotate":[8000,12],"cabin":[16000,24],"brakeFluid":[48000,48],"coolEV":[120000,120,24000,24]},
    {"oil":[8000,12],"rotate":[8000,0],"air":[24000,36],"cabin":[16000,24],"brakeFluid":[48000,48],"plug":[48000,0],"cool":[120000,120,24000,24],"conditional":5000},
    {"oil":[8000,12],"rotate":[8000,12],"air":[24000,36],"cabin":[16000,24],"brakeFluid":[48000,48],"plug":[48000,0],"cool":[120000,120,24000,24],"conditional":5000},
    {"oil":[13000,12],"oilSevere":[8000,6],"rotate":[13000,0],"air":[39000,36],"cabin":[26000,24],"brakeFluid":[78000,48],"plug":[78000,0],"cool":[195000,120,39000,24]},
    {"oil":[13000,12],"rotate":[13000,12],"air":[39000,36],"cabin":[26000,24],"brakeFluid":[78000,48],"plug":[78000,0],"cool":[195000,120,39000,24],"conditional":8000},
    {"oil":[13000,12],"oilSevere":[8000,6],"rotate":[13000,0],"air":[39000,36],"cabin":[26000,24],"brakeFluid":[78000,48],"plug":[156000,0],"turboPlug":[78000,0],"cool":[195000,120,39000,24]},
    {"oil":[8000,12],"oilSevere":[5000,6],"rotate":[8000,0],"air":[24000,36],"cabin":[16000,24],"brakeFluid":[48000,48],"plug":[96000,0],"turboPlug":[48000,0],"cool":[120000,120,24000,24]},
    {"oil":[7500,12],"oilSevere":[3750,6],"rotate":[7500,0],"air":[30000,48],"brakeFluid":[60000,48],"plug":[97500,0],"cool":[120000,120,30000,24],"cabin":[15000,24]},
    {"oil":[6000,12],"oilSevere":[3000,6],"rotate":[6000,0],"air":[24000,48],"brakeFluid":[48000,48],"plug":[42000,0],"cool":[120000,120,30000,24],"cabin":[12000,24]},
    {"oil":[12000,12],"rotate":[12000,0],"air":[48000,48],"plug":[156000,0],"cool":[192000,120,48000,24]},
    {"oil":[10000,12],"oilSevere":[5000,6],"rotate":[10000,0],"air":[40000,48],"brakeFluid":[80000,48],"plug":[70000,0],"cool":[192000,120,48000,24]},
    {"oil":[10000,12],"oilSevere":[5000,6],"rotate":[10000,0],"cabin":[20000,24],"brakeFluid":[80000,48],"plug":[70000,0],"cool":[200000,120,50000,24]},
    {"oil":[8000,12],"rotate":[8000,12],"air":[24000,36],"cabin":[16000,24],"brakeFluid":[48000,48],"plug":[96000,0],"cool":[120000,120,24000,24]},
    {"oil":[8000,12],"rotate":[8000,12],"air":[24000,36],"cabin":[16000,24],"brakeFluid":[48000,48],"plug":[96000,0],"cool":[120000,120,24000,24],"turboPlug":[48000,0],"conditional":5000},
    {"oil":[8000,12],"oilSevere":[5000,6],"rotate":[8000,0],"air":[24000,36],"cabin":[16000,24],"brakeFluid":[48000,48],"plug":[48000,0],"cool":[120000,120,24000,24]},
    {"oil":[8000,12],"rotate":[8000,12],"air":[24000,36],"cabin":[16000,24],"brakeFluid":[48000,48],"plug":[48000,0],"cool":[120000,120,24000,24]},
    {"oil":[6000,12],"oilSevere":[3000,6],"rotate":[6000,0],"cabin":[12000,24],"brakeFluid":[48000,48],"plug":[42000,0],"cool":[120000,120,30000,24]},
    {"oil":[6000,12],"oilSevere":[3000,6],"rotate":[6000,0],"air":[24000,48],"cabin":[12000,24],"brakeFluid":[48000,48],"plug":[42000,0],"cool":[120000,120,24000,24]},
    {"oil":[12000,12],"oilSevere":[6000,6],"rotate":[12000,0],"air":[48000,48],"brakeFluid":[48000,48],"plug":[160000,0],"cool":[192000,120,48000,24],"cabin":[24000,24]},
    {"oil":[10000,12],"oilSevere":[5000,6],"rotate":[10000,0],"air":[40000,48],"brakeFluid":[48000,48],"plug":[70000,0],"cool":[192000,120,48000,24],"cabin":[20000,24]},
    {"visit":[7500,12],"rotate":[7500,0],"cabin":[15000,24],"brakeFluid":[60000,48],"coolEV":[37500,36]},
    {"visit":[12000,12],"rotate":[12000,0],"cabin":[24000,24],"brakeFluid":[48000,48],"coolEV":[60000,36]},
    {"oil":[12000,12],"rotate":[12000,12]},
    {"oilLimit":[10000,6],"rotate":[12000,12]},
    {"oil":[13000,12],"rotate":[13000,0],"air":[39000,36],"cabin":[26000,24],"brakeFluid":[48000,48],"plug":[156000,0],"turboPlug":[78000,0],"cool":[195000,120,39000,24],"conditional":8000}];
   const family=model.match(/^(?:Sorento|Seltos|Sportage|Carnival|Soul|Niro|Forte|Stinger|K4|K5|Telluride|EV6|EV9)/i)?.[0];
   const name=family&&family.replace(/^./,v=>v.toUpperCase()).replace(/(.)(.*)/,(_,a,z)=>a+(a==="E"?z.toUpperCase():z.toLowerCase()));
   const niroHEV=ca&&name==="Niro"&&(y===2023||y===2025)&&/^NIRO(?: FE)?$/.test(s)&&engine==="1.6 L · 4 cyl"&&r.gear==="AM6";
   const hybrid=niroHEV||kind==="HEV"||kind==="PHEV"||/\b(?:HEV|PHEV|HYBRID)\b/.test(s);
   const electric=ev||/^EV[69]|^(?:SOUL|NIRO) EV\b/.test(s);
   const record=books[c+name+(electric?"E":hybrid?"H":"")+y];
   if(record&&!(name==="Niro"&&y===2027&&kind==="PHEV")){
    const [path,regular,alternate]=record;
    const size=parseFloat(engine),hot=/TURBO|\bT-GDI\b|\b\d\.\d\s*(?:L\s*)?T\b/i.test(engine+" "+s);
    // 2.5 L alone cannot identify a turbo K5 or Sorento in the Canadian data.
    const sharedSize=name==="Sorento"||name==="K5";
    const ambiguous=ca&&sharedSize&&size===2.5&&!hot;
    const smaller=["Forte","Seltos","Soul","K4"].includes(name);
    const alt=name==="Stinger"?size===3.3:smaller?size===1.6:hot;
    const engineKnown=Number.isFinite(size)&&(!smaller||size===1.6||size===2);
    if(alternate===undefined||engineKnown){
     const {turboPlug,conditional,...rules}=profiles[alt&&alternate!==undefined?alternate:regular];
     if(turboPlug){
      if(ambiguous||!engineKnown)delete rules.plug;
      else if(alt)rules.plug=turboPlug;
     }
     let note="Selected items for normal use. A dashboard reminder may call for service sooner. Check Kia’s severe-use table for the conditions that apply to each item.|以下為一般行駛的部分保養項目。儀錶可能會提早提示保養。請查閱 Kia 的嚴苛使用保養表，核對各項目的適用條件。|以下为常规驾驶的部分保养项目。仪表可能会提前提示保养。请查阅起亚的严苛工况保养表，核对各项目的适用条件。|일반 주행 기준의 일부 정비 항목입니다. 계기판에 정비 알림이 더 일찍 뜰 수 있습니다. 각 항목에 해당하는 조건은 기아의 가혹 조건 정비표를 확인하세요.";
     if(conditional){
      const n=conditional.toLocaleString("en-US");
      note=note.split("|").map((v,i)=>v+[" Where Kia’s severe oil conditions apply, change oil and filter at "+n+(us?" miles":" km")+" or six months, whichever comes first."," 如符合機油一欄的嚴苛使用條件，請每 "+n+(us?" 英里":" 公里")+" 或六個月更換機油及油隔，以先到者為準。"," 如符合机油一栏的严苛工况条件，请每 "+n+(us?" 英里":" 公里")+" 或六个月更换机油和机滤，以先到者为准。"," 기아 정비표의 엔진 오일 항목에 명시된 가혹 조건에 해당하면 "+n+(us?"마일":" km")+" 또는 6개월 중 먼저 도달하는 시점마다 엔진 오일과 필터를 교환하세요."][i]).join("|");
     }
     if(ambiguous&&turboPlug)note=note.split("|").map((v,i)=>v+[" Check the turbo designation in the manual before setting a spark plug interval."," 火咀更換周期視乎有否配備渦輪增壓，請核對手冊。"," 火花塞更换周期取决于是否配备涡轮增压，请核对手册。"," 점화 플러그 교환 주기를 정하기 전에 사용설명서에서 터보 장착 여부를 확인하세요."][i]).join("|");
     return found(rules,path.startsWith("https:")?path:"https://ownersmanual.kia.com/full_webhelp/"+path,"specific",note);
    }
   }
  }
  if(b==="Hyundai"&&(us||ca)){
    const hh={"0":"https://www.hyundaicanada.com/-/media/hyundai/feature/ownerssection/manuals/english/2024/kona/009-maintenance.pdf","1":"https://www.hyundaicanada.com/-/media/hyundai/feature/ownerssection/manuals/english/2024/tuscon-hev/009-maintenance.pdf","2":"https://www.hyundaicanada.com/-/media/hyundai/feature/ownerssection/manuals/english/2024/palisade/009---maintainence.pdf","3":"https://www.hyundaicanada.com/-/media/hyundai/feature/ownerssection/manuals/english/2023/elantra/009_maintenance.pdf","4":"https://www.hyundaicanada.com/-/media/hyundai/feature/ownerssection/manuals/english/2021/elantra/cn7-can-e-9.pdf","5":"https://www.hyundaicanada.com/-/media/hyundai/feature/ownerssection/manuals/english/2023/santa-cruz/009-maintenance.pdf","6":"https://www.hyundaicanada.com/-/media/hyundai/feature/ownerssection/manuals/english/2022/santa-cruz/009_maintenance_nx4-ob.pdf","11":"https://www.hyundaicanada.com/-/media/hyundai/feature/ownerssection/manuals/english/2024/tucson/009-maintenance.pdf","14":"https://www.hyundaicanada.com/-/media/hyundai/feature/ownerssection/manuals/english/2022/kona-n/009-maintenance.pdf","15":"https://www.hyundaicanada.com/-/media/hyundai/feature/ownerssection/manuals/english/2022/santa-fe/009-maintenance-tma_can-e.pdf","18":"https://ownersmanual.hyundai.com/full_webhelp/dn8/2025/en_us/topic_ybb_1yh_lwb.html","19":"https://ownersmanual.hyundai.com/full_webhelp/LX2/2025/en_US/id316950c25a6.html","20":"https://ownersmanual.hyundai.com/full_webhelp/dn8hev/2025/en_us/topic_ybb_1yh_lwb.html","21":"https://ownersmanual.hyundai.com/full_webhelp/ce1/2025/en_us/idc415036e46f.html","22":"https://www.hyundaicanada.com/-/media/hyundai/feature/ownerssection/manuals/english/2025/tucson-phev/009-maintenance.pdf","23":"https://www.hyundaicanada.com/-/media/hyundai/feature/ownerssection/manuals/english/2026/palisade/009-maintenance.pdf","24":"https://www.hyundaicanada.com/-/media/hyundai/feature/ownerssection/manuals/english/2023/elantra-hev/9-maintenance.pdf","27":"https://www.hyundaicanada.com/-/media/hyundai/feature/ownerssection/manuals/english/2023/ioniq5/009-maintenance.pdf","28":"https://www.hyundaicanada.com/-/media/hyundai/feature/ownerssection/manuals/english/2022/ioniq-5/009_maintenance_ioniq5_ne_eng.pdf","30":"https://www.hyundaicanada.com/-/media/hyundai/feature/ownerssection/manuals/english/2014/santa-fe-xl/nc-can-eng-7.pdf","32":"https://www.hyundaicanada.com/-/media/hyundai/feature/ownerssection/manuals/english/2015/santa-fe-xl/nc-can-eng-7.pdf","33":"https://www.hyundaicanada.com/-/media/hyundai/feature/ownerssection/manuals/english/2016/santa-fe-xl/nc-can-eng-7.pdf","34":"https://www.hyundaicanada.com/-/media/hyundai/feature/ownerssection/manuals/english/2017/santa-fe-xl/nc-can-eng-7.pdf","35":"https://www.hyundaicanada.com/-/media/hyundai/feature/ownerssection/manuals/english/2018/santa-fe-xl/nc-can-eng-7.pdf","37":"https://www.hyundaicanada.com/-/media/hyundai/feature/ownerssection/manuals/english/2017/service-passport/2017-service-passport-en.pdf","39":"https://www.hyundaicanada.com/-/media/hyundai/feature/ownerssection/manuals/english/2018/service-passport/2018-service-passport-en-ev.pdf","42":"https://www.hyundaicanada.com/-/media/hyundai/feature/ownerssection/manuals/english/2019/servicepassport/hyundai-canada-all-19.pdf","46":"https://www.hyundaicanada.com/-/media/hyundai/feature/ownerssection/manuals/english/2020/servicepassport/hyundai-canada-all-20myengmain-190319.pdf"};
    const q={"0":"https://sweb-owners.hyundaiusa.com/content/dam/hyundai/us/myhyundai/manuals/glovebox-manual/2016/elantra-gt/2016_Hyundai_Elantra_GT_QRG.pdf","1":"https://sweb-owners.hyundaiusa.com/content/dam/hyundai/us/myhyundai/manuals/glovebox-manual/2015/elantra-gt/2015_Hyundai_Elantra_GT_QRG.pdf","2":"https://sweb2-owners.hyundaiusa.com/content/dam/hyundai/us/myhyundai/manuals/glovebox-manual/2021/elantra-hybrid/2021-Elantra-Hybrid-Quick-Reference-Guide.pdf","3":"https://sweb-owners.hyundaiusa.com/content/dam/hyundai/us/myhyundai/manuals/glovebox-manual/2016/elantra/2016_Hyundai_Elantra_QRG.pdf","4":"https://sweb-owners.hyundaiusa.com/content/dam/hyundai/us/myhyundai/manuals/glovebox-manual/2020/elantra_gt/2020%20Elanta%20GT%20Quick%20Reference%20Guide.pdf","5":"https://sweb-owners.hyundaiusa.com/content/dam/hyundai/us/myhyundai/manuals/glovebox-manual/2018/elantra-gt/2018_Hyundai_Elantra-GT_QRG.pdf","6":"https://sweb2-owners.hyundaiusa.com/content/dam/hyundai/us/myhyundai/manuals/glovebox-manual/2021/tucson/2021-Tuscon-QRG.pdf","8":"https://sweb2-owners.hyundaiusa.com/content/dam/hyundai/us/myhyundai/manuals/glovebox-manual/2022/elantra-hybrid/2022-Elantra-Hybrid-QRG.pdf","15":"https://sweb-owners.hyundaiusa.com/content/dam/hyundai/us/myhyundai/manuals/glovebox-manual/2008/tucson/2008_Hyundai_Tucson_QRG.pdf","16":"https://sweb-owners.hyundaiusa.com/content/dam/hyundai/us/myhyundai/manuals/glovebox-manual/2020/tucson/2020%20Tucson%20Quick%20Reference%20Guide.pdf","17":"https://sweb2-owners.hyundaiusa.com/content/dam/hyundai/us/myhyundai/manuals/glovebox-manual/2022/tucson/2022-Tuscon-NX4-Quick-Reference-Guide.pdf","18":"https://sweb-owners.hyundaiusa.com/content/dam/hyundai/us/myhyundai/manuals/glovebox-manual/2022/tucson-hybrid/2022-Tucson-Hybrid-QRG.pdf","20":"https://sweb-owners.hyundaiusa.com/content/dam/hyundai/us/myhyundai/manuals/glovebox-manual/2014/sonata-hybrid/2014-Sonata-Hybrid-Quick-Reference-Guide.pdf","21":"https://sweb-owners.hyundaiusa.com/content/dam/hyundai/us/myhyundai/manuals/glovebox-manual/2022/sonata-hybrid/2022-Sonata-Hybrid-QRG.pdf","22":"https://sweb-owners.hyundaiusa.com/content/dam/hyundai/us/myhyundai/manuals/glovebox-manual/2020/sonata/2020%20Sonata%20Quick%20Reference%20Guide.pdf","23":"https://sweb-owners.hyundaiusa.com/content/dam/hyundai/us/myhyundai/manuals/glovebox-manual/2018/sonata/2018_Hyundai_Sonata_QRG.pdf","24":"https://sweb-owners.hyundaiusa.com/content/dam/hyundai/us/myhyundai/manuals/glovebox-manual/2020/sonata-hybrid/2020-Sonata-Hybrid-Quick-Reference-Guide.pdf","26":"https://sweb-owners.hyundaiusa.com/content/dam/hyundai/us/myhyundai/manuals/glovebox-manual/2018/santa-fe/2018_Hyundai_SantaFe_QRG.pdf","27":"https://sweb2-owners.hyundaiusa.com/content/dam/hyundai/us/myhyundai/manuals/glovebox-manual/2023/santa-fe-hev/2023-Santa-Fe-Hybrid-QRG.pdf","28":"https://sweb-owners.hyundaiusa.com/content/dam/hyundai/us/myhyundai/manuals/glovebox-manual/2020/santa-fe/2020%20Santa%20Fe%20Quick%20Reference%20Guide.pdf","29":"https://sweb2-owners.hyundaiusa.com/content/dam/hyundai/us/myhyundai/manuals/glovebox-manual/2022/kona-n/2022-Kona-Quick-Reference-Guide.pdf","30":"https://org-us-sweb-owners.hyundaiusa.com/content/dam/hyundai/us/myhyundai/manuals/glovebox-manual/2014/veloster/2014-Veloster-Quick-Reference-Guide.pdf","31":"https://sweb-owners.hyundaiusa.com/content/dam/hyundai/us/myhyundai/manuals/glovebox-manual/2020/veloster/2020%20Veloster%20Quick%20Reference%20Guide.pdf","32":"https://sweb-owners.hyundaiusa.com/content/dam/hyundai/us/myhyundai/manuals/glovebox-manual/2016/veloster/2016_Hyundai_Veloster_Turbo_QRG.pdf","33":"https://sweb-owners.hyundaiusa.com/content/dam/hyundai/us/myhyundai/manuals/glovebox-manual/2008/accent/2008_Hyundai_Accent_QRG.pdf","34":"https://sweb-owners.hyundaiusa.com/content/dam/hyundai/us/myhyundai/manuals/glovebox-manual/2016/accent/2016_Hyundai_Accent_QRG.pdf","35":"https://sweb2-owners.hyundaiusa.com/content/dam/hyundai/us/myhyundai/manuals/glovebox-manual/2021/accent/2021-Accent-QRG.pdf","36":"https://sweb-owners.hyundaiusa.com/content/dam/hyundai/us/myhyundai/manuals/glovebox-manual/2008/azera/2008_Hyundai_Azera_QRG.pdf","37":"https://sweb-owners.hyundaiusa.com/content/dam/hyundai/us/myhyundai/manuals/glovebox-manual/2014/azera/2014-Azera-Quick-Reference-Guide.pdf","38":"https://org-us-sweb-owners.hyundaiusa.com/content/dam/hyundai/us/myhyundai/manuals/glovebox-manual/2022/santa-cruz/2022-Santa-Cruz-Quick-Reference-Guide.pdf","63":"https://sweb-owners.hyundaiusa.com/content/dam/hyundai/us/myhyundai/manuals/glovebox-manual/2015/genesis/2015-Genesis-Quick-Reference-Guide.pdf","67":"https://sweb-owners.hyundaiusa.com/content/dam/hyundai/us/myhyundai/manuals/glovebox-manual/2005/accent/2005_Hyundai_Accent_QRG.pdf","68":"https://sweb-owners.hyundaiusa.com/content/dam/hyundai/us/myhyundai/manuals/glovebox-manual/2016/genesis/2016_Hyundai_Genesis_QRG.pdf","69":"https://sweb-owners.hyundaiusa.com/content/dam/hyundai/us/myhyundai/manuals/glovebox-manual/2019/veloster/2019%20VELOSTER%20%28JS%29%20-%20QRG.pdf"};
    const L=parseFloat(engine),gas=!kind,hy=kind==="HEV";
    const has=(m)=>s===m||s.startsWith(m+" ");
    const turbo=/TURBO|2\.5T\b|1\.6T\b/i.test(engine+" "+s);
    const standard="Use the earlier time or distance and follow any earlier oil alert. Check the full Hyundai schedule for severe use and the oil grade for your engine.|以時間或里數先到者為準。如機油提示提早亮起，請提前保養。嚴苛使用的週期及機油規格請參閱現代的完整保養表。|以时间或里程先到者为准。如机油提示提前亮起，请提前保养。严苛使用的周期和机油规格请参阅现代的完整保养表。|기간과 주행거리 중 먼저 도달하는 기준을 적용하고 엔진 오일 알림이 더 일찍 뜨면 그에 따르세요. 현대자동차 정비표에서 가혹 조건과 해당 엔진에 맞는 오일 등급을 확인하세요.";
    const makePlan=(i,rules,advice=standard)=>found(rules,hh[i],"specific",advice);
    if(ca){
      const oil={oil:[8000,6]},cool=[192000,120,40000,24],early=[192000,120,48000,24],long=[200000,120,40000,24];
      if(has("IONIQ 5")&&kind==="BEV"&&(y===2022||y===2023)){
        return makePlan(y===2022?28:27,{visit:[12000,12],coolEV:long},"The coolant interval shown is for standard coolant. Hyundai lists a separate low-conductivity coolant change every 60,000 km or 36 months, whichever comes first.|表內週期適用於普通冷卻液。低導電性冷卻液另須每 60,000 公里或 36 個月更換，以先到者為準。|表内周期适用于普通冷却液。低电导率冷却液另须每 60,000 公里或 36 个月更换，以先到者为准。|표시된 주기는 일반 냉각수 기준입니다. 현대자동차는 별도의 저전도 냉각수를 60,000 km 또는 36개월 중 먼저 도달하는 시점마다 교환하도록 안내합니다.");
      }
      if(has("TUCSON")){
        if(hy&&y===2024)return makePlan(1,{...oil,cool:long,cabin:[16000,12]});
        if(kind==="PHEV"&&y===2025)return makePlan(22,{...oil,cool:long,cabin:[16000,12],air:[32000,24],plug:[80000,0],brakeFluid:[48000,36]},"The engine coolant and inverter coolant have separate schedules. Change the inverter coolant at 56,000 km or 36 months, whichever comes first.|引擎和逆變器的冷卻液週期不同。逆變器冷卻液每 56,000 公里或 36 個月更換，以先到者為準。|发动机和逆变器的冷却液周期不同。逆变器冷却液每 56,000 公里或 36 个月更换，以先到者为准。|엔진 냉각수와 인버터 냉각수의 정비 주기가 다릅니다. 인버터 냉각수는 56,000 km 또는 36개월 중 먼저 도달하는 시점에 교환하세요.");
        if(gas&&y===2024&&L===2.5)return makePlan(11,{...oil,cool,plug:[160000,0],cabin:[16000,12],brakeService:[32000,24],rotate:[16000,12]});
      }
      if(has("ELANTRA")){
        if(y===2023&&hy)return makePlan(24,oil);
        if(gas&&y===2023&&(L===1.6||L===2&&!turbo&&!/ELANTRA N\b/.test(s)))return makePlan(3,{...oil,cool,plug:[L===1.6?72000:160000,0]});
        if(gas&&y===2021&&L===2)return makePlan(4,{...oil,cool:early,plug:[160000,84]});
      }
      if(has("KONA")&&gas){
        if(y===2024&&(L===2||L===1.6))return makePlan(0,{...oil,cool,plug:[L===1.6?72000:160000,0],cabin:[16000,12]});
        if(y===2022&&L===2&&(turbo||/^KONA N(?! LINE)\b/.test(s)))return makePlan(14,{oil:[5000,6],cool:long,plug:[70000,0]});
      }
      if(has("PALISADE")&&gas){
        if(y===2024)return makePlan(2,{...oil,cool:early,plug:[160000,0]});
        if(y===2026&&L===3.5)return makePlan(23,{...oil,cool:long,plug:[160000,0],cabin:[0,24],air:[32000,24],brakeFluid:[48000,36]});
      }
      if(has("SANTA CRUZ")&&gas){
        if(y===2022)return makePlan(6,{...oil,cool:early,cabin:[24000,12]});
        if(y===2023)return makePlan(5,{...oil,cool,air:[32000,24],...(turbo?{plug:[72000,0]}:{})});
      }
      if(has("SANTA FE")&&gas){
        if(y===2022&&L===2.5)return makePlan(15,{...oil,cool:early,cabin:[24000,12],...(turbo?{plug:[72000,0]}:{})});
        if(y>=2014&&y<=2018&&L===3.3&&has("SANTA FE XL")){
          const extra=y>=2017?{oil:[6000,6]}:{}, idx=[30,32,33,34,35][y-2014];
          return found({plug:[160000,120],...extra},hh[idx],"specific",standard,{sources:[hh[idx],y===2017&&hh[37],y===2018&&hh[39],guide].filter(Boolean)});
        }
      }
      if(gas&&y>=2017&&y<=2020){
        return found({oil:[6000,6]},hh[[37,39,42,46][y-2017]],"brand","Hyundai Canada’s Service Passport uses this oil and filter interval in its maintenance log. Check the engine-specific manual for differences, especially on turbo models.|此機油和濾芯週期來自加拿大現代保養手冊的記錄表。請按引擎型號核對車主手冊，尤其是渦輪增壓型號。|此机油和滤芯周期来自加拿大现代保养手册的记录表。请按发动机型号核对车主手册，尤其是涡轮增压车型。|현대자동차 캐나다의 정비 수첩(Service Passport)에 기재된 엔진 오일과 필터 교환 주기입니다. 특히 터보 모델은 엔진별 사용설명서에서 주기가 다른지 확인하세요.");
      }
    }
    if(us){
      const classic=[120000,120,30000,24],newer=[120000,120,24000,24];
      if(y===2025){
        const base={oil:[8000,12],air:[24000,36],rotate:[8000,12]};
        if(has("SONATA")&&(gas||hy))return makePlan(hy?20:18,{...base,cool:newer,brakeFluid:[48000,48],plug:[hy?100000:turbo?48000:96000,0]});
        if(has("PALISADE")&&gas)return makePlan(19,{...base,plug:[96000,0]});
        if(has("IONIQ 6")&&kind==="BEV")return makePlan(21,{visit:[8000,12]},"This visit covers checks on the cooling system, brakes, steering and other components.|這次保養包括檢查冷卻系統、煞車和轉向等部件。|这次保养包括检查冷却系统、制动和转向等部件。|이번 정비에는 냉각 계통, 브레이크, 조향 장치 등의 점검이 포함됩니다.");
      }
      const quick=(i,oil,plug,rotate,air,extra={})=>found({oil,rotate:[rotate,0],...(plug&&{plug}),...(air&&{air}),...extra},q[i],"specific",standard);
      const normal=[7500,12],severe=[3750,6],a30=[30000,0],a24=[24000,0],a22=[22500,36],a48=[30000,48],std={cool:classic,oilSevere:severe};
      const paired=(i,t,wide=false,skipPlug=false)=>quick(i,t?[6000,12]:normal,t&&skipPlug?null:[t?42000:97500,0],t?6000:7500,wide?(t?[24000,48]:a48):(t?[18000,36]:a22),{cool:classic});
      if(has("ELANTRA")){
        if(hy&&y===2021)return quick(2,[5000,6],[100000,0],8000,a24,std);
        if(hy&&y===2022)return quick(8,normal,[102500,0],8000,a30,std);
        if(gas&&has("ELANTRA GT")){
          if(y===2015||y===2016)return quick(y===2015?1:0,normal,[100000,120],7500,a30,std);
          if((y===2018||y===2020)&&(L===2||L===1.6))return paired(y===2018?5:4,L===1.6);
        }
        if(gas&&y===2016)return quick(3,normal,[100000,120],7500,a30,{oilSevere:severe,cool:[60000,60,30000,24]});
      }
      if(has("TUCSON")){
        if(y===2022&&hy)return quick(18,[8000,12],[100000,0],8000,a24,{oilSevere:[5000,6]});
        if(gas&&y===2022)return quick(17,[8000,12],[97500,0],7500,a22,{cool:classic});
        if(gas&&(y===2020||y===2021))return quick(y===2020?16:6,normal,[97500,0],7500,y===2020?a48:null,{cool:classic});
        if(gas&&y===2008)return quick(15,[7500,0],[60000,0],7500,a30,{oilSevere:[3000,0]});
      }
      if(has("SONATA")){
        if(hy&&[2014,2020,2022].includes(y))return quick(({2014:20,2020:24,2022:21})[y],normal,[y===2022?100000:105000,0],7500,a30,std);
        if(gas&&y===2020&&(L===1.6||L===2.5))return paired(22,L===1.6);
        if(gas&&y===2018&&[1.6,2,2.4].includes(L))return paired(23,L!==2.4);
      }
      if(has("SANTA FE")){
        if(hy&&y===2023)return quick(27,[8000,12],[100000,0],8000,a24,{oilSevere:[5000,6],brakeFluid:[48000,48],cool:[80000,120,24000,24]});
        if(gas&&y===2020&&(L===2||L===2.4))return paired(28,L===2);
        if(gas&&y===2018&&L===3.3)return quick(26,normal,[105000,0],7500,null,{oilSevere:severe,cool:[120000,60,30000,24]});
      }
      if(has("KONA")&&gas&&y===2022&&(L===1.6||L===2&&!turbo&&!/^KONA N\b/.test(s)))return paired(29,L===1.6,true);
      if(has("SANTA CRUZ")&&gas&&y===2022)return quick(38,[8000,12],turbo?[48000,72]:[96000,0],8000,turbo?[24000,12]:[24000,36],{cool:newer});
      if(has("VELOSTER")&&gas){
        if(y===2014&&!turbo)return quick(30,normal,[105000,0],7500,a30,std);
        if(y===2016&&turbo)return quick(32,[3000,6,5000,6],[45000,0],7500,a30,{cool:classic});
        if((y===2019||y===2020)&&(L===1.6||L===2&&!turbo&&!/^VELOSTER N\b/.test(s)))return paired(y===2019?69:31,L===1.6,true,true);
      }
      if(has("ACCENT")&&gas){
        if(y===2005)return found({oil:[7500,0],plug:[30000,0]},q[67],"specific",standard);
        if(y===2008)return quick(33,[7500,0],[30000,0],7500,a30,{oilSevere:[3000,3]});
        if(y===2016)return quick(34,normal,[105000,0],7500,a30,std);
        if(y===2021)return quick(35,normal,[97500,0],7500,[22500,0],{oilSevere:severe});
      }
      if(has("AZERA")&&gas){
        if(y===2008)return quick(36,[7500,0],[97500,0],7500,a30,{oilSevere:[3000,0]});
        if(y===2014)return quick(37,normal,[105000,120],7500,a30,std);
      }
      if(has("GENESIS")&&!has("GENESIS COUPE")&&gas&&(y===2015||y===2016))return quick(y===2015?63:68,normal,[105000,0],7500,a30,std);
    }
  }

  if(b==="Genesis"&&(ca||us)&&y>=2017&&y<=2027&&kind!=="Diesel"){
   const family=s.replace(/[\s-]/g,"").match(/GV(?:60|70|80)|G(?:70|80|90)/)?.[0],litres=Number(engine.match(/^(\d+(?:\.\d+)?)\s*L/i)?.[1]),coupe=/COUP[EÉ]/.test(s);
   const g70=family==="G70",g80=family==="G80",g90=family==="G90",gv70=family==="GV70",gv80=family==="GV80";
   const canadian27=y===2027&&(kind==="BEV"&&s==="ELECTRIFIED GV70"&&/320 kW/.test(engine)&&r.gear==="A1"||!kind&&r.gear==="AS8"&&/^(?:G80|GV70|GV80) AWD$/.test(s)&&[2.5,3.5].includes(litres));
   if(ca&&!coupe&&(y<=2026||canadian27)){
    const sheet="https://www.genesis.com/content/dam/genesis-p2/ca/assets/owners/owners-resources/documents/Genesis-Service-Maintenance-Schedules-EN.pdf#page=";
    const page=ev?(g80?3:family==="GV60"?7:gv70?8:0):g70?(litres===2?1:litres===3.3?2:0):g90&&litres===3.5?6:(g80||gv70||gv80)&&[2.5,3.5].includes(litres)?(g80?4:gv70?9:11)+(litres===3.5?1:0):0;
    if(page){
     const spec=ev?{visit:[12000,12],brakeService:[24000,24],brakeFluid:[48000,48],rotate:g80?[24000,24]:[12000,12]}:{oil:[10000,12],rotate:[10000,12],air:[40000,48],brakeService:[40000,48],plug:[70000,g90?0:84]};
     if(!ev&&page!==9&&page!==10)spec.cabin=[10000,12];
     if(g90){spec.cool=[200000,120,40000,24];spec.brakeFluid=[40000,48]}
     if(ev&&!g80)spec.coolEV=[200000,120,40000,24];
     const note=["Genesis Canada's chart groups vehicles by model and engine. Its service package covers the first five years or 100,000 km. Check the manual for your year and driving conditions, especially beyond that period.","Genesis 加拿大的保養表按車型和引擎分類。保養計劃涵蓋首五年或 100,000 公里。請按年份及行車情況查閱車主手冊，尤其在計劃期滿後。","Genesis 加拿大的保养表按车型和发动机分类。保养计划涵盖前五年或 100,000 公里。请按年份和驾驶情况查阅车主手册，尤其在计划期满后。","제네시스 캐나다 정비표는 차종과 엔진에 따라 구분됩니다. 정비 패키지는 최초 5년 또는 100,000 km까지 적용됩니다. 특히 이 기간이 지난 뒤에는 차량 연식과 주행 조건에 맞는 정비 기준을 사용설명서에서 확인하세요."];
     if(page===3){note[0]+=" Check low-conductivity coolant separately, due every 60,000 km or 36 months.";note[1]+=" 低導電度冷卻液須另計，每 60,000 公里或 36 個月更換。";note[2]+=" 低电导率冷却液需另算，每 60,000 公里或 36 个月更换。";note[3]+=" 저전도 냉각수는 별도로 확인하고 60,000 km 또는 36개월마다 교환하세요."}
     if(g70){note[0]+=" Only cars with the limited-slip differential have the specified 60,000 km or 72-month differential oil change.";note[1]+=" 只有配備限滑差速器的車輛才需每 60,000 公里或 72 個月更換該差速器油。";note[2]+=" 只有配备限滑差速器的车辆才需每 60,000 公里或 72 个月更换该差速器油。";note[3]+=" 60,000 km 또는 72개월마다 디퍼렌셜 오일을 교환하는 주기는 차동 제한 장치(LSD)가 장착된 차량에만 적용됩니다."}
     return found(spec,sheet+page,"brand",note.join("|"),{sources:[sheet+page,"https://www.genesis.com/ca/en/owners/owners-resources/vehicle-manuals.html"]});
    }
   }
   if(us&&family){
    const docs={"g802017":"p2017/G80/Genesis-G80-OM.pdf#page=387","eg902017":"p2017/G90/2017-Genesis-G90-QRG.pdf#page=1","g902017":"p2017/G90/G90-Om.pdf#page=410","eg802018":"p2018/G80/2018-Genesis-G80-QRG.pdf#page=1","eg802019":"p2019/g80/2019-G80-Quick-Reference-Guide.pdf#page=1","eg802020p":"p2020/g80/2020-G80-Quick-Reference-Guide.pdf#page=1","eg902018":"p2018/G90/2018-Genesis-G90-QRG.pdf#page=1","g902018":"p2018/G90/2018-Genesis-G90-Owners-Manual.pdf#page=410","eg902019":"p2019/g90/2019-G90-Quick-Reference-Guide.pdf#page=1","g902019":"p2019/g90/2019-G90-Owner%27s-Manual.pdf#page=410","eg902020":"p2020/g90/2020-G90-Quick-Reference-Guide.pdf#page=1","g902020":"p2020/g90/2020-G90-Owner%27s-Manual.pdf#page=448","eg902021p":"p2021/g90/2021-G90-Quick-Reference-Guide.pdf#page=1","g902022":"p2022/g90/2022%20G90%20OM.pdf#page=462","g702019":"p2019/g70/2019-G70-Owner%27s-Manual.pdf#page=406","g702020":"p2020/g70/2020-G70-User%27s-Manual.pdf#page=432","eg702021p":"p2021/g70/2021-G70-Quick-Reference-Guide.pdf#page=1","g702022":"s2022/G70/2022-G70-Owners-Manual.pdf#page=471","g702023":"p2023/g70/2023-G70-Owner%27s-Manual.pdf#page=465","IK20242":"wIK/2024/en_US/topic_u4q_vjs_2yb.html","IK20242s":"wIK/2024/en_US/topic_ncy_xjs_2yb.html","IK20243":"wIK/2024/en_US/id64bdaa86fff.html","IK20243s":"wIK/2024/en_US/ide7f354e72e0.html","IK20252":"wIK/2025/en_US/topic_u4q_vjs_2yb.html","IK20252s":"wIK/2025/en_US/topic_ncy_xjs_2yb.html","IK20253":"wIK/2025/en_US/id64bdaa86fff.html","IK20253s":"wIK/2025/en_US/ide7f354e72e0.html","IK20262":"wIK/2026/en_US/topic_u4q_vjs_2yb.html","IK20262s":"wIK/2026/en_US/topic_ncy_xjs_2yb.html","IK20263":"wIK/2026/en_US/id64bdaa86fff.html","IK20263s":"wIK/2026/en_US/ide7f354e72e0.html","g802021":"p2021/g80/2021-G80-Owners-Manual.pdf#page=525","g802022":"p2022/g80/2022-G80-Owners-Manual.pdf#page=535","eg802023":"p2023/g80/2023-G80-Quick-Reference-Guide.pdf#page=1","g802024":"p2024/g80/2024%20G80%20OM.pdf#page=569","eg802025":"s2025/G80/2025%20G80%20%28RG3%29%20OM%281%29.pdf#page=498","RG32027":"wRG3/2027/en_US/id23b0667ec95.html","RG32027c":"wRG3/2027/en_US/id5da2285e636.html","g902023":"p2023/g90/2023-G90-Owners-Manual.pdf#page=606","eg902023":"p2023/g90/2023-G90-Quick-Reference-Guide.pdf#page=1","g902024":"p2024/g90/Genesis_2024_G90_OM.pdf#page=605","eg902025":"s2025/g90/FINAL_2025%20GENESIS%20RS4%20G90%20ICE%2002022025%20FOR%20WEB.pdf#page=48","gv702022":"p2022/GV70/2022-GV70-Owners-Manual.pdf#page=569","egv702022p":"p2022/GV70/2022-Genesis-GV70-Quick-Reference-Guide.pdf#page=1","gv702023":"p2023/gv70/2023-GV70-Owners-Manual.pdf#page=571","egv702023p":"p2023/gv70/2023-GV70-Reference-Guide.pdf#page=1","gv702024":"p2024/gv70/JK1_en_US_24MY%20Final%20OM.pdf#page=568","JK2026":"wJK/2026/en_US/id23b0667ec95.html","JK2026c":"wJK/2026/en_US/id5da2285e636.html","egv802021p":"p2021/gv80/2021-GV80-Quick-Reference-Guide.pdf#page=1","gv802022":"p2022/gv80/2022-GV80-OM.pdf#page=570","gv802023":"p2023/gv80/2023-GV80-Owners-Manual.pdf#page=564","egv802023p":"p2023/gv80/2023-GV80-Quick-Reference-Guide.pdf#page=1","gv802025":"p2025/GV80/2025%20GV80%20%28JX1%29%20OM.pdf#page=532","gv80-coupe2025":"s2025/gv80-coupe/2025%20GV80%20%28JX1%29%20OM.pdf#page=536","JX2026":"wJX/2026/en_US/id23b0667ec95.html","JX2026c":"wJX/2026/en_US/id5da2285e636.html","gv602023":"p2023/gv60/2023-GV60-OM.pdf#page=634","gv602024":"p2024/gv60/2024%20GV60%20OM.pdf#page=643","JW2026":"wJW/2026/en_US/idf65ecf8f9d3.html","JW2027":"wJW/2027/en_US/idf65ecf8f9d3.html","egv70-ev2023":"p2023/gv70-ev/2023-Electrified-GV70-QRG.pdf#page=20","JKaEV2026":"wJKaEV/2026/en_US/id23b0667ec95.html","eg80-ev2023":"p2023/g80-ev/2023-G80-EV-Quick-Reference-Guide.pdf#page=1","eg80-ev2024":"s2024/g80-ev/2024%20G80%20EV%20%28RG3%20EV%29%20QRG.pdf#page=44","RG3EV2026":"wRG3EV/2026/en_US/id23b0667ec95.html"},plans={"G8017":[["g802017"],{"oil":[7500,12],"rotate":[7500,12],"cool":[120000,120,30000,24],"oilSevere":[3750,6],"plug":[97500,156],"air":[30000,48],"cabin":[15000,24]}],"G9017T":[["eg902017","g902017"],{"oil":[6000,6],"oilSevere":[3000,6],"plug":[45000,0],"cool":[120000,120,30000,24]}],"G9017N":[["eg902017","g902017"],{"oil":[7500,12],"rotate":[7500,0],"cool":[120000,120,30000,24],"air":[30000,0],"cabin":[15000,0],"oilSevere":[3750,6],"plug":[105000,0]}],"G8018T":[["eg802018"],{"oil":[6000,12],"plug":[42000,0],"rotate":[6000,12],"cool":[120000,120,30000,24]}],"G8018N":[["eg802018"],{"oil":[7500,12],"rotate":[7500,12],"cool":[120000,120,30000,24]}],"G8019T":[["eg802019"],{"oil":[6000,12],"plug":[42000,0],"rotate":[6000,12],"cool":[120000,120,30000,24],"air":[18000,36]}],"G8019N":[["eg802019"],{"oil":[7500,12],"rotate":[7500,12],"cool":[120000,120,30000,24],"air":[22500,36]}],"G8020T":[["eg802020p"],{"oil":[6000,12],"plug":[42000,0],"rotate":[6000,12],"cool":[120000,120,30000,24],"air":[18000,36]}],"G8020N":[["eg802020p"],{"oil":[7500,12],"rotate":[7500,12],"cool":[120000,120,30000,24],"air":[22500,36]}],"G9018T":[["eg902018","g902018"],{"oil":[6000,12],"plug":[42000,0],"rotate":[6000,12],"cool":[120000,120,30000,24],"air":[18000,36],"oilSevere":[3000,6]}],"G9018N":[["eg902018","g902018"],{"oil":[7500,12],"rotate":[7500,12],"cool":[120000,120,30000,24],"air":[22500,36],"plug":[97500,0],"oilSevere":[3750,6]}],"G9019T":[["eg902019","g902019"],{"oil":[6000,12],"plug":[42000,0],"rotate":[6000,12],"cool":[120000,120,30000,24],"air":[18000,36],"oilSevere":[3000,6]}],"G9019N":[["eg902019","g902019"],{"oil":[7500,12],"rotate":[7500,12],"cool":[120000,120,30000,24],"air":[22500,36],"plug":[97500,0],"oilSevere":[3750,6]}],"G9020T":[["eg902020","g902020"],{"oil":[6000,12],"plug":[42000,0],"rotate":[6000,12],"cool":[120000,120,30000,24],"air":[18000,36]}],"G9020N":[["eg902020","g902020"],{"oil":[7500,12],"rotate":[7500,12],"cool":[120000,120,30000,24],"air":[22500,36],"plug":[97500,0],"oilSevere":[3750,6]}],"G9021T":[["eg902021p"],{"oil":[6000,12],"plug":[42000,0],"rotate":[6000,12],"cool":[120000,120,30000,24],"air":[18000,36]}],"G9021N":[["eg902021p"],{"oil":[7500,12],"rotate":[7500,12],"cool":[120000,120,30000,24],"air":[22500,36]}],"G9022T":[["g902022"],{"oil":[6000,12],"plug":[42000,0],"rotate":[6000,0],"cool":[120000,120,30000,24],"oilSevere":[3000,6],"brakeFluid":[48000,48]}],"G9022N":[["g902022"],{"oil":[7500,12],"rotate":[7500,0],"cool":[120000,120,30000,24],"plug":[97500,0],"oilSevere":[3750,6]}],"G7019":[["g702019"],{"oil":[6000,12],"plug":[42000,0],"oilSevere":[3000,6],"rotate":[6000,0],"cabin":[12000,12],"cool":[120000,120,24000,24]}],"G7020":[["g702020"],{"oil":[6000,12],"plug":[42000,0],"oilSevere":[3000,6],"rotate":[6000,0],"cabin":[12000,12],"cool":[120000,120,24000,24]}],"G7021":[["eg702021p"],{"oil":[6000,12],"plug":[42000,0],"rotate":[6000,12],"cool":[120000,120,30000,24],"cabin":[0,12]}],"G7022":[["g702022"],{"oil":[6000,12],"oilSevere":[3000,6],"brakeFluid":[48000,48],"cool":[120000,120,24000,24]}],"G7023":[["g702023"],{"oil":[6000,12],"plug":[42000,0],"oilSevere":[3000,6],"cabin":[16000,0],"rotate":[6000,12],"cool":[120000,120,25000,24]}],"G7024L":[["IK20242","IK20242s"],{"oil":[8000,12],"air":[24000,36],"plug":[48000,72],"rotate":[8000,12],"cool":[120000,120,24000,24],"brakeFluid":[48000,48],"oilSevere":[5000,6]}],"G7024T":[["IK20243","IK20243s"],{"oil":[6000,12],"plug":[42000,0],"oilSevere":[3000,6],"rotate":[6000,12],"air":[24000,48],"cabin":[16000,0],"cool":[120000,120,24000,24],"brakeFluid":[48000,48]}],"G7025L":[["IK20252","IK20252s"],{"oil":[8000,12],"air":[24000,36],"plug":[48000,72],"rotate":[8000,12],"cool":[120000,120,24000,24],"brakeFluid":[48000,48],"oilSevere":[5000,6]}],"G7025T":[["IK20253","IK20253s"],{"oil":[6000,12],"plug":[42000,0],"oilSevere":[3000,6],"rotate":[6000,12],"air":[24000,48],"cabin":[16000,0],"cool":[120000,120,24000,24],"brakeFluid":[48000,48]}],"G7026L":[["IK20262","IK20262s"],{"oil":[8000,12],"air":[24000,36],"plug":[48000,72],"rotate":[8000,12],"cool":[120000,120,24000,24],"brakeFluid":[48000,48],"oilSevere":[5000,6]}],"G7026T":[["IK20263","IK20263s"],{"oil":[6000,12],"plug":[42000,0],"oilSevere":[3000,6],"rotate":[6000,12],"air":[24000,48],"cabin":[16000,0],"cool":[120000,120,24000,24],"brakeFluid":[48000,48]}],"G8021":[["g802021"],{"oil":[8000,12],"oilSevere":[5000,6],"air":[24000,36],"rotate":[8000,0],"cool":[80000,120,24000,24],"brakeFluid":[48000,48]}],"G8022":[["g802022"],{"oil":[8000,12],"oilSevere":[5000,6],"air":[24000,36],"rotate":[8000,0],"cabin":[16000,12],"brakeFluid":[48000,48]}],"G8023":[["eg802023"],{"oil":[8000,12],"plug":[48000,0]}],"G8024":[["g802024"],{"oil":[8000,12],"air":[24000,36],"plug":[48000,72],"rotate":[8000,12],"cool":[120000,120,24000,24],"brakeFluid":[48000,48],"oilSevere":[5000,6]}],"G8025":[["eg802025"],{"oil":[8000,12],"air":[24000,36],"plug":[48000,72],"rotate":[8000,12],"cool":[120000,120,24000,24],"brakeFluid":[48000,48],"oilSevere":[5000,6]}],"G8027":[["RG32027","RG32027c"],{"oil":[8000,12],"air":[24000,36],"plug":[48000,72],"rotate":[8000,12],"cabin":[16000,24],"cool":[120000,120,24000,24],"brakeFluid":[48000,48]}],"G9023":[["g902023","eg902023"],{"oil":[8000,12],"air":[24000,36],"plug":[48000,72],"rotate":[8000,12],"cool":[120000,120,25000,24],"brakeFluid":[48000,48],"oilSevere":[5000,6]}],"G9024":[["g902024"],{"oil":[8000,12],"air":[24000,36],"rotate":[8000,12],"oilSevere":[5000,6],"cool":[120000,120,25000,24]}],"G9025":[["eg902025"],{"oil":[8000,12],"air":[24000,36],"plug":[48000,72],"rotate":[8000,12],"cool":[120000,120,24000,24],"brakeFluid":[48000,48],"oilSevere":[5000,6]}],"GV7022":[["gv702022","egv702022p"],{"oil":[8000,12],"oilSevere":[5000,6],"air":[24000,36],"plug":[48000,0],"cool":[120000,120,24000,24],"brakeFluid":[48000,48]}],"GV7023":[["gv702023","egv702023p"],{"oil":[8000,12],"oilSevere":[5000,6],"plug":[48000,0],"cool":[120000,120,24000,24],"brakeFluid":[48000,48]}],"GV7024":[["gv702024"],{"oil":[8000,12],"air":[24000,36],"plug":[48000,72],"rotate":[8000,12],"cool":[120000,120,24000,24],"brakeFluid":[48000,48],"oilSevere":[5000,6]}],"GV7026":[["JK2026","JK2026c"],{"oil":[8000,12],"air":[24000,36],"plug":[48000,72],"rotate":[8000,12],"cabin":[16000,24],"cool":[120000,120,24000,24],"brakeFluid":[48000,48]}],"GV8021":[["egv802021p"],{"oil":[8000,12],"plug":[48000,0],"cabin":[0,12]}],"GV8022":[["gv802022"],{"oil":[8000,12],"oilSevere":[5000,6],"air":[24000,36],"rotate":[8000,0],"cabin":[0,12],"cool":[120000,120,24000,24]}],"GV8023":[["gv802023","egv802023p"],{"oil":[8000,12],"oilSevere":[5000,6],"air":[24000,36],"plug":[48000,0],"cool":[120000,120,24000,24],"brakeFluid":[48000,48]}],"GV8025":[["gv802025"],{"oil":[8000,12],"air":[24000,36],"plug":[48000,72],"rotate":[8000,12],"cool":[120000,120,24000,24],"brakeFluid":[48000,48],"oilSevere":[5000,6]}],"GV8025C":[["gv80-coupe2025"],{"oil":[8000,12],"air":[24000,36],"plug":[48000,72],"rotate":[8000,12],"cabin":[16000,24],"cool":[120000,120,24000,24]}],"GV8026":[["JX2026","JX2026c"],{"oil":[8000,12],"air":[24000,36],"plug":[48000,72],"rotate":[8000,12],"cabin":[16000,24],"cool":[120000,120,24000,24],"brakeFluid":[48000,48]}],"GV6023E":[["gv602023"],{"coolEV":[120000,120,25000,24],"brakeFluid":[60000,48]}],"GV6024E":[["gv602024"],{"visit":[8000,12],"rotate":[8000,12],"cabin":[16000,24],"brakeFluid":[48000,48]}],"GV6026E":[["JW2026"],{"visit":[8000,12],"rotate":[8000,12],"cabin":[16000,24],"coolEV":[120000,120,24000,24],"brakeFluid":[48000,48]}],"GV6027E":[["JW2027"],{"visit":[8000,12],"rotate":[8000,12],"cabin":[16000,24],"coolEV":[120000,120,24000,24],"brakeFluid":[48000,48]}],"GV7023E":[["egv70-ev2023"],{"rotate":[8000,12],"cabin":[16000,24],"brakeFluid":[48000,48]}],"GV7026E":[["JKaEV2026"],{"visit":[8000,12],"rotate":[8000,12],"cabin":[16000,24],"coolEV":[120000,120,24000,24],"brakeFluid":[48000,48]}],"G8023E":[["eg80-ev2023"],{"rotate":[5000,12],"cabin":[15000,12],"coolEV":[120000,120,25000,24],"brakeFluid":[60000,48]}],"G8024E":[["eg80-ev2024"],{"rotate":[5000,12],"cabin":[15000,12],"coolEV":[120000,120,25000,24],"brakeFluid":[60000,48]}],"G8026E":[["RG3EV2026"],{"visit":[8000,12],"rotate":[8000,12],"cabin":[16000,24],"coolEV":[120000,120,24000,24],"brakeFluid":[48000,48]}]};
    const allowed=ev?g80||gv70||family==="GV60":g70?(y>=2024?[2.5,3.3]:[2,3.3]).includes(litres):g90?(y>=2023?litres===3.5:[3.3,5].includes(litres)):g80&&y<=2020?(y===2017?[3.8,5]:[3.3,3.8,5]).includes(litres):(g80||gv70||gv80)&&[2.5,3.5].includes(litres);
    const variant=ev?"E":coupe?"C":g70&&y>=2024?litres===2.5?"L":"T":g80&&y>=2018&&y<=2020||g90&&y<=2022?litres===3.3?"T":"N":"";
    const plan=plans[family+String(y).slice(-2)+variant];
    if(allowed&&plan){
     const links=plan[0].map(id=>{
      const path=docs[id];
      return (path[0]==="w"?"https://ownersmanual.genesis.com/full_webhelp/":"https://"+(path[0]==="s"?"sweb-":"")+"owners.genesis.com/genesis/us/mygenesis/manuals/glovebox-manual/")+path.slice(1);
     });
     const note=ev&&g80?"Standard coolant and low-conductivity coolant have separate schedules. Change low-conductivity coolant every 35,000 miles or 36 months.|標準冷卻液及低導電度冷卻液的更換週期不同。低導電度冷卻液每 35,000 英里或 36 個月更換。|标准冷却液和低电导率冷却液的更换周期不同。低电导率冷却液每 35,000 英里或 36 个月更换。|일반 냉각수와 저전도 냉각수의 정비 주기가 다릅니다. 저전도 냉각수는 35,000마일 또는 36개월마다 교환하세요.":ev?"":"Use the severe oil interval only when the manual lists your driving conditions for engine oil. The conditions can differ for other parts.|只有在手冊的機油一欄列明你的行車情況時，才使用嚴苛條件下的換油週期。其他零件適用的條件可能不同。|仅当手册的机油一栏列出你的驾驶情况时，才使用严苛条件下的换油周期。其他零件适用的条件可能不同。|사용설명서의 엔진 오일 항목에 명시된 가혹 조건에 해당할 때만 단축 주기를 적용하세요. 다른 부품은 적용 조건이 다를 수 있습니다.";
     return found(plan[1],links[0],"specific",note,{sources:links.concat(guide||[])});
    }
   }
  }

  if((ca||us)&&(b==="Hyundai"||b==="Kia")&&(!kind||kind==="HEV"||kind==="BEV")){
   const name=/^(ELANTRA GT|ELANTRA COUPE|ELANTRA TOURING|ELANTRA N(?! LINE)|GENESIS COUPE|VELOSTER N(?! LINE)|SANTA FE SPORT|SANTA FE XL|SANTA FE|IONIQ 6|IONIQ|STINGER|PALISADE|SORENTO|SPORTAGE|OPTIMA|FORTE|SOUL|RIO|CADENZA|ACCENT|SONATA|ELANTRA|TUCSON|VELOSTER|GENESIS|KONA|SEDONA|RONDO|AZERA|VERACRUZ|SPECTRA|TIBURON|ENTOURAGE|BORREGO|AMANTI|EQUUS|VENUE)\b/.exec(s)?.[1];
   // Legacy factory charts. Index each manual by market, model year, nameplate and powertrain.
   const records={"CAK2005SPORTAGE":[[0,0,0]],
    "CAK2008SORENTO":[[0,0,1]],
    "CAK2008SPORTAGE":[[0,0,2]],
    "CAK2010FORTE":[[0,0,3]],
    "CAK2010SOUL":[[0,0,4]],
    "CAK2011SPORTAGE":[[2.4,0,5]],
    "CAK2011OPTIMA":[[2.4,0,6],[2,1,6]],
    "CAK2012OPTIMA":[[2.4,0,7],[2,1,7]],
    "CAK2013OPTIMA":[[2.4,0,8],[2,1,8]],
    "CAK2012FORTE":[[0,2,9]],
    "CAK2013FORTE":[[0,2,10]],
    "CAK2012RIO":[[0,3,11]],
    "CAK2013RIO":[[0,3,12]],
    "CAK2014RIO":[[0,3,13]],
    "CAK2015RIO":[[0,3,14]],
    "CAK2012SORENTO":[[0,4,15]],
    "CAK2013SORENTO":[[0,4,16]],
    "CAK2012SOUL":[[0,3,17]],
    "CAK2013SOUL":[[0,3,18]],
    "CAK2012SPORTAGE":[[2.4,5,19],[2,6,19]],
    "CAK2013SPORTAGE":[[2.4,5,20],[2,6,20]],
    "CAK2014FORTE":[[[1.8,2],4,21]],
    "CAK2015FORTE":[[[1.8,2],4,22],[1.6,7,22]],
    "CAK2014SORENTO":[[0,8,23]],
    "CAK2015SORENTO":[[0,8,24]],
    "CAK2015CADENZA":[[0,8,25]],
    "USK2020STINGER":[[0,9,26]],
    "USK2015RIO":[[0,10,27]],
    "CAH2012ACCENT":[[0,11,28]],
    "CAH2016ACCENT":[[0,12,29]],
    "CAH2014SONATA":[[2.4,8,30],[2,7,30]],
    "CAH2011ELANTRA":[[2,13,31]],
    "CAH2013ELANTRA COUPE":[[0,8,32]],
    "CAH2014ELANTRA":[[0,8,33]],
    "CAH2015ELANTRA":[[0,8,34]],
    "CAH2022ELANTRA N":[[0,14,35]],
    "USH2015TUCSON":[[0,15,36]],
    "CAH2014TUCSON":[[0,8,37]],
    "CAH2022VELOSTER N":[[0,16,38]],
    "CAH2013SANTA FE":[[2.4,8,39],[2,7,39]],
    "CAH2015SANTA FE":[[2.4,8,40],[2,7,40]],
    "CAH2012SANTA FE":[[0,8,41]],
    "CAH2015GENESIS":[[0,8,42]],
    "CAH2010GENESIS COUPE":[[2,1,43],[3.8,13,43]],
    "CAH2014SONATAHEV":[[0,5,44]],
    "CAH2016ELANTRA":[[0,8,45]],
    "CAH2021SANTA FE":[[2.5,17,46]],
    "CAH2021SONATA":[[0,17,47]],
    "CAH2022SONATA":[[0,17,48]],
    "CAH2011SONATA":[[2.4,13,49],[2,7,49]],
    "CAH2013SONATA":[[2.4,4,50],[2,7,50]],
    "CAH2025IONIQ 6BEV":[[0,18,51]],
    "USH2022KONABEV":[[0,19,52]],
    "USH2021KONABEV":[[0,19,53]],
    "USH2018IONIQBEV":[[0,19,54]],
    "CAK2006SORENTO":[[0,0,55]],
    "CAK2007SORENTO":[[0,0,56]],
    "CAK2009SORENTO":[[0,0,57]],
    "CAK2011SORENTO":[[0,0,58]],
    "CAK2006SPORTAGE":[[0,0,59]],
    "CAK2007SPORTAGE":[[0,0,60]],
    "CAK2009SPORTAGE":[[0,0,61]],
    "CAK2010SPORTAGE":[[0,0,62]],
    "CAK2006OPTIMA":[[0,0,63]],
    "CAK2007OPTIMA":[[0,0,64]],
    "CAK2008OPTIMA":[[0,0,65]],
    "CAK2009OPTIMA":[[0,0,66]],
    "CAK2010OPTIMA":[[0,0,67]],
    "CAK2011FORTE":[[0,0,68]],
    "CAK2011SOUL":[[0,0,69]],
    "CAK2005RIO":[[0,0,70]],
    "CAK2006RIO":[[0,0,71]],
    "CAK2006SEDONA":[[0,0,72]],
    "CAK2007SEDONA":[[0,0,73]],
    "CAK2008SEDONA":[[0,0,74]],
    "CAK2009SEDONA":[[0,0,75]],
    "CAK2010SEDONA":[[0,0,76]],
    "CAK2007RONDO":[[0,0,77]],
    "CAK2008RONDO":[[0,0,78]],
    "CAK2009RONDO":[[0,0,79]],
    "CAK2010RONDO":[[0,0,80]],
    "CAK2011RONDO":[[0,0,81]],
    "CAK2012RONDO":[[0,0,82]],
    "CAK2013RONDO":[[0,0,83]],
    "CAK2006SPECTRA":[[0,0,84]],
    "CAK2016SORENTO":[[[2.4,3.3],4,85]],
    "CAK2017SORENTO":[[[2.4,3.3],4,86],[2,20,86]],
    "CAK2018SORENTO":[[[2.4,3.3],4,87]],
    "CAK2019SORENTO":[[[2.4,3.3],21,88]],
    "CAK2015SPORTAGE":[[2.4,4,89],[2,7,89]],
    "CAK2016SPORTAGE":[[2.4,4,90],[2,7,90]],
    "CAK2017SPORTAGE":[[2.4,4,91],[2,20,91]],
    "CAK2014OPTIMA":[[2.4,4,92]],
    "CAK2015OPTIMA":[[2.4,4,93],[2,7,93]],
    "CAK2016OPTIMA":[[2.4,4,94],[[1.6,2],7,94]],
    "CAK2017OPTIMA":[[2.4,4,95],[[1.6,2],20,95]],
    "CAK2016FORTE":[[[1.8,2],4,96],[1.6,7,96]],
    "CAK2018FORTE":[[[1.8,2],4,97],[1.6,20,97]],
    "CAK2019FORTE":[[2,21,98]],
    "CAK2020FORTE":[[2,21,99]],
    "CAK2014SOUL":[[0,4,100]],
    "CAK2016SOUL":[[0,4,101]],
    "CAK2018RIO":[[0,4,102]],
    "CAK2011SEDONA":[[0,4,103]],
    "CAK2012SEDONA":[[0,4,104]],
    "CAK2014SEDONA":[[0,4,105]],
    "CAK2015SEDONA":[[0,4,106]],
    "CAK2016SEDONA":[[0,4,107]],
    "CAK2017SEDONA":[[0,4,108]],
    "CAK2018SEDONA":[[0,4,109]],
    "CAK2016RONDO":[[0,4,110]],
    "CAK2017RONDO":[[0,4,111]],
    "CAK2019SOUL":[[2,22,112]],
    "CAK2019RIO":[[0,21,113]],
    "CAK2020RIO":[[0,21,114]],
    "CAK2019SEDONA":[[0,21,115]],
    "CAK2020SEDONA":[[0,21,116]],
    "CAK2018STINGER":[[0,23,117]],
    "CAK2019STINGER":[[0,23,118]],
    "CAK2020STINGER":[[0,23,119]],
    "USK2018SPORTAGE":[[2,24,120],[2.4,15,120]],
    "USK2019SPORTAGE":[[2.4,15,121],[2,25,121]],
    "USK2022SPORTAGE":[[2.4,15,122],[2,25,122]],
    "USK2020SPORTAGE":[[2,25,123]],
    "USK2021SPORTAGE":[[2,25,124]],
    "USK2019OPTIMA":[[[2,1.6],26,125]],
    "USK2015SOUL":[[0,15,126]],
    "USK2017CADENZA":[[0,15,127]],
    "USK2018CADENZA":[[0,15,128]],
    "USK2020CADENZA":[[0,15,129]],
    "USK2017SOUL":[[2,15,130]],
    "USK2018SOUL":[[2,15,131]],
    "USK2021RIO":[[0,27,132]],
    "USK2022RIO":[[0,28,133]],
    "USK2021STINGER":[[0,26,134]],
    "USH2011ELANTRA":[[1.8,15,135]],
    "USH2012ELANTRA":[[1.8,15,136]],
    "USH2013ELANTRA":[[1.8,15,137]],
    "USH2014ELANTRA":[[[1.8,2],15,138]],
    "USH2015ELANTRA":[[[1.8,2],15,139]],
    "USH2018ELANTRA":[[2,29,140],[1.6,26,140]],
    "USH2019ELANTRA":[[2,29,141],[1.6,26,141]],
    "USH2020ELANTRA":[[2,29,142],[1.6,26,142]],
    "USH2022ELANTRA":[[2,30,143],[1.6,31,143]],
    "USH2023ELANTRA":[[2,30,144],[1.6,32,144]],
    "USH2011SONATA":[[2.4,15,145]],
    "USH2012SONATA":[[2.4,15,146],[2,33,146]],
    "USH2013SONATA":[[2.4,15,147],[2,33,147]],
    "USH2015SONATA":[[2.4,15,148],[[1.6,2],33,148]],
    "USH2016SONATA":[[2.4,15,149],[[1.6,2],33,149]],
    "USH2017SONATA":[[2.4,15,150],[[1.6,2],33,150]],
    "USH2016SANTA FE SPORT":[[2.4,15,151],[2,33,151]],
    "USH2017SANTA FE SPORT":[[2.4,15,152],[2,33,152]],
    "USH2019SONATA":[[2.4,29,153],[[1.6,2],34,153]],
    "USH2021SONATA":[[1.6,35,154]],
    "USH2022SONATA":[[1.6,35,155]],
    "CAH2023SONATA":[[1.6,36,156]],
    "USH2010TUCSON":[[0,15,157]],
    "USH2011TUCSON":[[0,15,158]],
    "USH2012TUCSON":[[0,15,159]],
    "USH2013TUCSON":[[0,15,160]],
    "USH2014TUCSON":[[0,15,161]],
    "USH2016TUCSON":[[2,15,162],[1.6,33,162]],
    "USH2019TUCSON":[[[2,2.4],29,163]],
    "USH2023TUCSON":[[2.5,30,164]],
    "USH2015SANTA FE":[[3.3,15,165]],
    "USH2016SANTA FE":[[3.3,15,166]],
    "USH2017SANTA FE":[[3.3,15,167]],
    "USH2019SANTA FE":[[2.4,29,168],[2,26,168]],
    "USH2021SANTA FE":[[2.5,35,169]],
    "USH2022SANTA FE":[[2.5,35,170]],
    "USH2023SANTA FE":[[2.5,35,171]],
    "USH2012ACCENT":[[0,15,172]],
    "USH2014ACCENT":[[0,15,173]],
    "USH2015ACCENT":[[0,15,174]],
    "USH2017ACCENT":[[0,15,175]],
    "USH2018ACCENT":[[0,29,176]],
    "USH2019ACCENT":[[0,29,177]],
    "USH2020ACCENT":[[0,29,178]],
    "USH2022ACCENT":[[0,30,179]],
    "USH2019KONA":[[2,29,180],[1.6,26,180]],
    "USH2020KONA":[[2,15,181],[1.6,26,181]],
    "USH2021KONA":[[2,15,182],[1.6,26,182]],
    "USH2012VELOSTER":[[0,15,183]],
    "USH2016AZERA":[[0,15,184]],
    "USH2017AZERA":[[0,15,185]],
    "USH2013ELANTRA GT":[[0,15,186]],
    "USH2014ELANTRA GT":[[0,15,187]],
    "USH2017ELANTRA GT":[[0,15,188]],
    "USH2021VELOSTER":[[2,29,189]],
    "USH2020PALISADE":[[0,27,190]],
    "USH2022PALISADE":[[0,37,191]],
    "USH2023PALISADE":[[0,30,192]],
    "CAH2015SANTA FE SPORT":[[2,7,193],[2.4,4,193]],
    "USH2005ELANTRA":[[2,38,194]],
    "USH2005SONATA":[[0,38,195]],
    "USH2006SONATA":[[0,38,196]],
    "USH2007SONATA":[[0,38,197]],
    "USH2008SONATA":[[0,38,198]],
    "USH2005TUCSON":[[0,38,199]],
    "USH2006TUCSON":[[0,38,200]],
    "USH2007TUCSON":[[0,38,201]],
    "USH2009TUCSON":[[0,38,202]],
    "USH2005SANTA FE":[[0,38,203]],
    "USH2007SANTA FE":[[0,38,204]],
    "USH2006AZERA":[[0,38,205]],
    "USH2007AZERA":[[0,38,206]],
    "USH2009AZERA":[[0,38,207]],
    "USH2010AZERA":[[0,38,208]],
    "USH2007ELANTRA":[[2,15,209]],
    "USH2008ELANTRA":[[2,15,210]],
    "USH2010ELANTRA":[[2,15,211]],
    "USH2011SANTA FE":[[0,15,212]],
    "USH2012SANTA FE":[[0,15,213]],
    "USH2007VERACRUZ":[[0,15,214]],
    "USH2008VERACRUZ":[[0,15,215]],
    "USH2009VERACRUZ":[[0,15,216]]};
   const size=parseFloat(engine);
   const item=records[c+b[0]+y+name+kind]?.find(([litres])=>!litres||([].concat(litres)).includes(size));
   if(item&&(kind||!/\b(?:HYBRID|EV|ELECTRIC|PHEV)\b/.test(s))){
    const profiles=[{"oil":[8000,4]},
     {"oil":[5000,6,8000,6],"oilSevere":[5000,3]},
     {"oil":[12000,12],"rotate":[12000,12]},
     {"oil":[12000,12],"rotate":[12000,12],"oilSevere":[6000,6]},
     {"oil":[12000,12]},
     {"oil":[12000,12],"oilSevere":[6000,6],"cool":[192000,120,48000,24]},
     {"oil":[5000,6,8000,6],"oilSevere":[5000,3],"cool":[192000,120,48000,24]},
     {"oil":[5000,6,8000,6]},
     {"oil":[12000,12],"oilSevere":[6000,6]},
     {"oil":[6000,12],"oilSevere":[3000,6],"air":[24000,48],"rotate":[6000,0],"plug":[42000,0]},
     {"oil":[7500,12],"rotate":[7500,12]},
     {"oil":[12000,12],"oilSevere":[6000,6],"plug":[168000,0]},
     {"oil":[12000,12],"oilSevere":[6000,6],"plug":[156000,0]},
     {"oil":[6000,6]},
     {"rotate":[10000,0],"plug":[70000,0],"cabin":[24000,12]},
     {"oil":[7500,12]},
     {"oil":[10000,12],"oilSevere":[5000,6],"rotate":[10000,0],"cabin":[20000,12],"air":[20000,24],"plug":[70000,0]},
     {"oil":[8000,6]},
     {"visit":[12000,12],"rotate":[12000,12],"brakeService":[24000,24],"brakeFluid":[48000,48],"coolEV":[200000,120,40000,24]},
     {"rotate":[5000,0],"cabin":[15000,0]},
     {"oil":[10000,6]},
     {"oil":[12000,12],"plug":[156000,0]},
     {"oil":[12000,12],"plug":[168000,84]},
     {"oil":[10000,12],"plug":[70000,0]},
     {"oil":[6500,6]},
     {"oil":[6000,12],"plug":[45000,36]},
     {"oil":[6000,12],"plug":[42000,0]},
     {"oil":[7500,12],"plug":[97500,0],"rotate":[7500,0]},
     {"oil":[8000,12],"rotate":[8000,0],"plug":[96000,0]},
     {"oil":[7500,12],"plug":[97500,0]},
     {"oil":[8000,12],"plug":[96000,0]},
     {"oil":[8000,12],"plug":[47000,0]},
     {"oil":[8000,12],"plug":[48000,0]},
     {"oil":[3000,6,5000,6]},
     {"oil":[6000,12]},
     {"oil":[8000,12]},
     {"oil":[8000,6],"plug":[72000,0]},
     {"oil":[7500,12],"plug":[96000,0],"rotate":[7500,0]},
     {"oil":[7500,6]}];
    const refs=["k/2005/2005_Sportage_Owners_Manual_EN.pdf",
     "k/2008/2008_Sorento_Owners_Manual_EN.pdf",
     "k/2008/2008_Sportage_Owners_Manual_EN.pdf",
     "k/2010/MY10_Forte_OM_EN.pdf",
     "k/2010/MY10_Soul_EN.pdf",
     "k/2011/MY11_Sportage_EN.pdf",
     "k/2011/11optima_en.pdf",
     "k/2012/12optima_en.pdf",
     "k/2013/13optima_en.pdf",
     "k/2012/12forte_en.pdf",
     "k/2013/13forte_en.pdf",
     "k/2012/12rio_en.pdf",
     "k/2013/13rio_en.pdf",
     "k/2014/14rio-en.pdf",
     "k/2015/15rio-en.pdf",
     "k/2012/12sorento_en.pdf",
     "k/2013/13sorento_en.pdf",
     "k/2012/12soul_en.pdf",
     "k/2013/13soul_en.pdf",
     "k/2012/12sportage_en.pdf",
     "k/2013/13sportage_en.pdf",
     "k/2014/14forte_en.pdf",
     "k/2015/15forte-en.pdf",
     "k/2014/14sorento_en.pdf",
     "k/2015/15sorento_en.pdf",
     "k/2015/15cadenza-en.pdf",
     "https://ownersmanual.kia.com/full_pdf/CK/2020/en_US",
     "https://ownersmanual.kia.com/full_pdf/UB/2015/en_US",
     "h/english/2012/accent/rb-cane-7.pdf",
     "h/english/2016/accent/rb-cane-7.pdf",
     "h/english/2014/sonata/yf-can-eng-7.pdf",
     "h/english/2011/elantra/hd-cane-7.pdf",
     "h/english/2013/elantra-coupe/md-cane-7.pdf",
     "h/english/2014/elantra/udfl-cane-7.pdf",
     "h/english/2015/elantra/mdfl-cane-7.pdf",
     "h/english/2022/elantra-n/009_maintenance_cn7_n_eng.pdf",
     "h/english/2015/tuscon/lmfl-hma-7.pdf",
     "h/english/2014/tuscon/lmfl-can-eng-7.pdf",
     "h/english/2022/veloster-n/jsn-can_e-7.pdf",
     "h/english/2013/santa-fe/an-can-eng-7.pdf",
     "h/english/2015/santa-fe/an-can-eng-7.pdf",
     "h/english/2012/santa-fe/cm--fl-can-eng-7.pdf",
     "h/english/2015/genesis/dh-can-eng-7.pdf",
     "h/english/2010/genesis-coupe/bk-cane-7.pdf",
     "h/english/2014/sonata-hev/yfa-hybrid-can-eng-7.pdf",
     "h/english/2016/elantra/mdfl-cane-7.pdf",
     "h/english/2021/santa-fe/008_maintenance_tma21_e.pdf",
     "h/english/2021/sonata/dn8a-can-e-8.pdf",
     "h/english/2022/sonata/008_maintenance-dn8a-can-e.pdf",
     "h/french/2011/sonata/yf-can-fre-7.pdf",
     "h/french/2013/sonata/yf-can-fre-7.pdf",
     "https://www.hyundaicanada.com/content/dam/hac/images/Feature/OwnersSection/Manuals/English/2025/IONIQ%206/009%20Maintenance.pdf",
     "https://sweb-owners.hyundaiusa.com/content/dam/hyundai/us/myhyundai/manuals/glovebox-manual/2022/kona-ev/2022-KONA-EV-QRG.pdf",
     "https://sweb-owners.hyundaiusa.com/content/dam/hyundai/us/myhyundai/manuals/glovebox-manual/2021/kona-ev/2021-KonaEV-QRG.pdf",
     "https://sweb-owners.hyundaiusa.com/content/dam/hyundai/us/myhyundai/manuals/glovebox-manual/2018/ioniq-ev/2018%20Ioniq%20EV%20QRG.pdf",
     "m/kia-sorento-2006-1-g-owner-s-manual/26",
     "m/kia-sorento-2007-1-g-owner-s-manual/28",
     "m/kia-sorento-2009-2-g-owner-s-manual/28",
     "m/kia-sorento-2011-2-g-owner-s-manual/31",
     "m/kia-sportage-2006-je-2-g-owner-s-manual/30",
     "m/kia-sportage-2007-je-2-g-owner-s-manual/30",
     "m/kia-sportage-2009-je-2-g-owner-s-manual/?srch=oil+filter",
     "m/kia-sportage-2010-sl-3-g-owner-s-manual/32",
     "m/kia-optima-2006-2-g-owner-s-manual/?srch=maintenance+schedule",
     "m/kia-optima-2007-2-g-owner-s-manual/?srch=maintenance+schedule",
     "m/kia-optima-2008-2-g-owner-s-manual/?srch=maintenance+schedule",
     "m/kia-optima-2009-2-g-owner-s-manual/27",
     "m/kia-optima-2010-3-g-owner-s-manual/28",
     "m/kia-forte-2011-1-g-owner-s-manual/29",
     "m/kia-soul-2011-1-g-owner-s-manual/?srch=oil+filter",
     "m/kia-rio-2005-2-g-owner-s-manual/?srch=maintenance+schedule",
     "m/kia-rio-2006-2-g-owner-s-manual/19",
     "m/kia-sedona-2006-1-g-owner-s-manual//?srch=maintenance+schedule",
     "m/kia-sedona-2007-2-g-owner-s-manual/30",
     "m/kia-sedona-2008-2-g-owner-s-manual/?srch=maintenance",
     "m/kia-sedona-2009-2-g-owner-s-manual/31",
     "m/kia-sedona-2010-2-g-owner-s-manual/?srch=maintenance+schedule",
     "m/kia-rondo-2007-2-g-owner-s-manual/?srch=maintenance+schedule",
     "m/kia-rondo-2008-2-g-owner-s-manual/?srch=maintenance+schedule",
     "m/kia-rondo-2009-2-g-owner-s-manual/?srch=maintenance+schedule",
     "m/kia-rondo-2010-2-g-owner-s-manual/?srch=oil+filter",
     "m/kia-rondo-2011-2-g-owner-s-manual/?srch=fuel+filter",
     "m/kia-rondo-2012-2-g-owner-s-manual/?srch=oil+filter",
     "m/kia-rondo-2013-3-g-owner-s-manual/?srch=fuel+filter",
     "m/kia-spectra-2006-2-g-owner-s-manual/?srch=oil+filter",
     "m/kia-sorento-2016-3-g-owner-s-manual/47",
     "m/kia-sorento-2017-3-g-owner-s-manual/48",
     "m/kia-sorento-2018-owners-manual/44",
     "m/kia-sorento-2019-owners-manual/3/?srch=recommended",
     "m/kia-sportage-2015-ql-4-g-owner-s-manual/?srch=service+interval",
     "m/kia-sportage-2016-ql-4-g-owner-s-manual/?srch=service+interval",
     "m/kia-sportage-2017-ql-4-g-owner-s-manual/?srch=service+schedule",
     "m/kia-optima-2014-3-g-owner-s-manual/38",
     "m/kia-optima-2015-4-g-owner-s-manual/?srch=Miles",
     "m/kia-optima-2016-4-g-owner-s-manual/51",
     "m/kia-optima-2017-owners-manual/53",
     "m/kia-forte-2016-2-g-owner-s-manual/42",
     "m/kia-forte-2018-owners-manual/?srch=service+schedule",
     "m/kia-forte-2019-owners-manual/4/?srch=service",
     "m/kia-forte-2020-owners-manual/45",
     "m/kia-soul-2014-2-g-owner-s-manual/41",
     "m/kia-soul-2016-2-g-owner-s-manual/45",
     "m/kia-rio-2018-owners-manual/37",
     "m/kia-sedona-2011-2-g-owner-s-manual/32",
     "m/kia-sedona-2012-2-g-owner-s-manual/?srch=oil+filter",
     "m/kia-sedona-2014-3-g-owner-s-manual/32",
     "m/kia-sedona-2015-3-g-owner-s-manual/48",
     "m/kia-sedona-2016-3-g-owner-s-manual/55",
     "m/kia-sedona-2017-owners-manual/49",
     "m/kia-sedona-2018-owners-manual/50",
     "m/kia-rondo-2016-3-g-owner-s-manual/50",
     "m/kia-rondo-2017-3-g-owner-s-manual/53",
     "m/kia-soul-2019-owners-manual/45",
     "m/kia-rio-2019-owners-manual/39",
     "m/kia-rio-2020-owners-manual/40",
     "m/amp/kia-sedona-2019-owners-manual/48",
     "m/kia-sedona-2020-owners-manual//?srch=maintenance+schedule",
     "m/kia-stinger-2018-owners-manual/?srch=oil+change",
     "m/kia-stinger-2019-owners-manual/3/?srch=maintenance",
     "m/kia-stinger-2020-owners-manual/45",
     "m/kia-sportage-2018-owners-manual/48",
     "m/amp/kia-sportage-2019-owners-manual/49",
     "m/kia-sportage-2022-owners-manual/4/?srch=service",
     "m/kia-sportage-2020-owners-manual-2/50",
     "m/kia-sportage-2021-owners-manual/51",
     "m/kia-optima-2019-owners-manual/2/?srch=maintenance+schedule",
     "m/kia-soul-2015-owners-manual/44",
     "m/kia-cadenza-2017-owners-manual/39",
     "m/kia-cadenza-2018-owners-manual/39",
     "m/kia-cadenza-2020-owners-manual/46",
     "m/kia-soul-2017-owners-manual/47",
     "m/kia-soul-2018-owners-manual/3/?srch=engine+oil",
     "m/kia-rio-2021-owners-manual/?srch=fuel+additives",
     "m/kia-rio-2022-owners-manual/40",
     "m/kia-stinger-2021-owners-manual/?srch=service+interval",
     "m/hyundai-elantra-2011-owner-s-manual/30",
     "m/hyundai-elantra-2012-owner-s-manual/30",
     "m/hyundai-elantra-2013-owner-s-manual/?srch=oil+filter",
     "m/hyundai-elantra-2014-owner-s-manual/57",
     "m/hyundai-elantra-2015-owner-s-manual/57",
     "m/hyundai-elantra-2018-owner-s-manual/?srch=Oil+change",
     "m/hyundai-elantra-2019-owner-s-manual/?srch=change+oil",
     "m/hyundai-elantra-2020-owner-s-manual/?srch=oil+change",
     "m/hyundai-elantra-2022-owners-manual/7/?srch=check+engine",
     "m/hyundai-elantra-2023-owners-manual/51",
     "m/hyundai-sonata-2011-owner-s-manual/2/?srch=Engine+oil",
     "m/hyundai-sonata-2012-owner-s-manual/33",
     "m/hyundai-sonata-2013-owner-s-manual/34",
     "m/hyundai-sonata-2015-owner-s-manual/51",
     "m/hyundai-sonata-2016-owner-s-manual/50",
     "m/hyundai-sonata-2017-owner-s-manual/47",
     "m/hyundai-santa-fe-sport-2016-owner-s-manual/66",
     "m/hyundai-santa-fe-sport-2017-owner-s-manual/52",
     "m/hyundai-sonata-2019-owner-s-manual/43",
     "m/hyundai-sonata-2021-owners-manual/?srch=oil+additives",
     "m/hyundai-sonata-2022-owners-manual/2/?srch=maintenance+schedule",
     "m/amp/hyundai-sonata-2023-owners-manual/48",
     "m/hyundai-tucson-2010-owners-manual/31",
     "m/hyundai-tucson-2011-owners-manual/30",
     "m/hyundai-tucson-2012-owners-manual/31",
     "m/hyundai-tucson-2013-owners-manual/32",
     "m/hyundai-tucson-2014-owners-manual/45",
     "m/hyundai-tucson-2016-owners-manual/4/?srch=service",
     "m/hyundai-tucson-2019-owner-s-manual/45",
     "m/hyundai-tucson-2023-owners-manual/3/?srch=maintenance",
     "m/hyundai-santa-fe-2015-owner-s-manual/70",
     "m/hyundai-santa-fe-2016-owner-s-manual/66",
     "m/hyundai-santa-fe-2017-owner-s-manual/47",
     "m/hyundai-santa-fe-2019-owner-s-manual/3/?srch=maintenance",
     "m/hyundai-santa-fe-2021-owners-manual/?srch=recommended+oil",
     "m/hyundai-santa-fe-2022-owners-manual/?srch=oil+filter",
     "m/hyundai-santa-fe-2023-owners-manual/56",
     "m/hyundai-accent-2012-owner-s-manual/29",
     "m/amp/hyundai-accent-2014-owner-s-manual/33",
     "m/hyundai-accent-2015-owner-s-manual/?srch=normal+maintenance+schedule",
     "m/hyundai-accent-2017-owner-s-manual/3/?srch=service",
     "m/amp/hyundai-accent-2018-owner-s-manual/35",
     "m/hyundai-accent-2019-owner-s-manual/35",
     "m/hyundai-accent-2020-owner-s-manual/?srch=oil+filter",
     "m/hyundai-accent-2022-owners-manual/?srch=oil+change",
     "m/amp/hyundai-kona-2019-owner-s-manual/?srch=oil+change",
     "m/hyundai-kona-2020-owner-s-manual/41",
     "m/hyundai-kona-2021-owners-manual/41",
     "m/hyundai-veloster-2012-owners-manual/31",
     "m/hyundai-azera-2016-owner-s-manual/?srch=recommended+oil",
     "m/hyundai-azera-2017-owner-s-manual/44",
     "m/hyundai-elantra-gt-2013-owner-s-manual/38",
     "m/hyundai-elantra-gt-2014-owners-manual/38",
     "m/hyundai-elantra-gt-2017-owner-s-manual/40",
     "m/hyundai-veloster-2021-owners-manual/39",
     "m/hyundai-palisade-2020-owner-s-manual//?srch=maintenance+schedule",
     "m/hyundai-palisade-2022-owners-manual/57",
     "m/hyundai-palisade-2023-owners-manual/60",
     "m/hyundai-santa-fe-sport-2015-owner-s-manual/70",
     "m/hyundai-elantra-2005-owner-s-manual/?srch=maintenance+schedule",
     "m/hyundai-sonata-2005-owner-s-manual/?srch=maintenance+schedule",
     "m/hyundai-sonata-2006-owner-s-manual/?srch=maintenance+schedule",
     "m/hyundai-sonata-2007-owner-s-manual/2/?srch=maintenance",
     "m/hyundai-sonata-2008-owner-s-manual/?srch=maintenance+schedule",
     "m/hyundai-tucson-2005-owners-manual/?srch=engine+oil",
     "m/hyundai-tucson-2006-owners-manual-2/22",
     "m/hyundai-tucson-2007-owners-manual/23",
     "m/hyundai-tucson-2009-owners-manual/?srch=oil+filter",
     "m/hyundai-santa-fe-2005-owner-s-manual/21",
     "m/hyundai-santa-fe-2007-owner-s-manual/?srch=oil+filter",
     "m/hyundai-azera-2006-owner-s-manual/24",
     "m/hyundai-azera-2007-owner-s-manual/?srch=maintenance+schedule",
     "m/hyundai-azera-2009-owner-s-manual/26",
     "m/hyundai-azera-2010-owner-s-manual/26",
     "m/hyundai-elantra-2007-owner-s-manual/27",
     "m/hyundai-elantra-2008-owner-s-manual/29",
     "m/hyundai-elantra-2010-owner-s-manual/28",
     "m/hyundai-santa-fe-2011-owner-s-manual/33",
     "m/hyundai-santa-fe-2012-owner-s-manual/?srch=Months",
     "m/hyundai-veracruz-2007-owners-manual/37",
     "m/hyundai-veracruz-2008-owners-manual-2/37",
     "m/hyundai-veracruz-2009-owners-manual/35"];
    const source=refs[item[2]],mirror=source.startsWith("m/");
    const url=source.replace(/^k\//,"https://www.kia.ca/content/dam/marketing/documents/en/owners/").replace(/^h\//,"https://www.hyundaicanada.com/-/media/hyundai/feature/ownerssection/manuals/").replace(/^m\//,"https://www.carmanualsonline.info/");
    const note=mirror?"Selected items from a third-party archive of the manufacturer’s guide. Check the original for your engine and driving conditions. Severe use may require earlier service.|以下部分保養項目來自第三方存檔的原廠手冊。請核對原廠手冊中適用於您引擎及行車環境的保養表。嚴苛環境下可能需要提早保養。|以下部分保养项目来自第三方存档的原厂手册。请核对原厂手册中适用于您发动机及行车环境的保养表。严苛工况下可能需要提前保养。|외부 자료실에 보관된 제조사 안내서에서 일부 항목을 발췌했습니다. 원본에서 해당 엔진과 주행 조건을 확인하세요. 가혹 조건에서는 정비 시기가 앞당겨질 수 있습니다.":"Selected services for normal use. Check your manual for severe driving, engine-specific exceptions and additional inspections.|這裡列出一般行車的部分保養項目。嚴苛行車環境、特定引擎的例外情況及其他檢查項目請查閱原廠手冊。|这里列出正常驾驶的部分保养项目。严苛工况、特定发动机的例外情况及其他检查项目请查阅原厂手册。|일반 주행 기준의 일부 정비 항목입니다. 가혹 조건, 엔진별 예외 사항과 추가 점검 항목은 사용설명서를 확인하세요.";
    return found(profiles[item[1]],url,"specific",note);
   }
  }



  // North American gasoline models, engine-specific owner manual tables.
  // Earlier blocks take precedence. The links below are factory manuals held in public archives.
  if((us||ca)&&(b==="Hyundai"||b==="Kia")&&!kind&&!/\b(?:HYBRID|HEV|PHEV|ELECTRIC|EV|DIESEL|COUPE|TOURING)\b|^ELANTRA (?:GT|N(?! LINE))\b|^KONA N(?! LINE)\b|^SANTA FE (?:XL|SPORT)\b/.test(s)){
   const name=s.match(/^(?:SANTA FE|SORENTO|OPTIMA|SOUL|FORTE|RIO|K900|K5|STINGER|TELLURIDE|CADENZA|ELANTRA|ACCENT|SONATA|TUCSON|GENESIS|ENTOURAGE|KONA|PALISADE)\b/)?.[0].replace(/ /g,"");
   const tables={
    "USK2011SORENTO":["https://cdn.dealereprocess.org/cdn/servicemanuals/kia/2011-sorento.pdf",{"2.4":0,"3.5":0}],
    "USK2013SORENTO":["https://cdn.dealereprocess.org/cdn/servicemanuals/kia/2013-sorento.pdf",{"2.4":0,"3.5":0}],
    "USK2016SORENTO":["https://cdn.dealereprocess.org/cdn/servicemanuals/kia/2016-sorento.pdf",{"2":1,"2.4":2,"3.3":2}],
    "USK2016SOUL":["https://cdn.dealereprocess.org/cdn/servicemanuals/kia/2016-soul.pdf",{"2":2,"1.6":2}],
    "CAK2017SOUL":["https://cdn.dealereprocess.org/cdn/servicemanuals/kia/ca/2017-soul.pdf",{"2":4}],
    "USK2020SOUL":["https://cdn.dealereprocess.org/cdn/servicemanuals/kia/2020-soul.pdf",{"2":5,"1.6":6}],
    "USK2023FORTE":["https://cdn.dealereprocess.org/cdn/servicemanuals/kia/2023-forte.pdf",{"2":7,"1.6":8}],
    "USK2023RIO":["https://cdn.dealereprocess.org/cdn/servicemanuals/kia/2023-rio.pdf",{"1.6":9}],
    "USK2014OPTIMA":["https://cdn.dealereprocess.org/cdn/servicemanuals/kia/2014-optima.pdf",{"2":1,"2.4":2}],
    "USK2016OPTIMA":["https://cdn.dealereprocess.org/cdn/servicemanuals/kia/2016-optima.pdf",{"2":1,"2.4":2,"1.6":1}],
    "CAK2014CADENZA":["https://cdn.dealereprocess.org/cdn/servicemanuals/kia/2014-cadenza.pdf",{"3.3":4}],
    "USK2016CADENZA":["https://cdn.dealereprocess.org/cdn/servicemanuals/kia/2016-cadenza.pdf",{"3.3":2}],
    "USK2023STINGER":["https://cdn.dealereprocess.org/cdn/servicemanuals/kia/2023-stinger.pdf",{"2.5":10,"3.3":11}],
    "USK2020TELLURIDE":["https://cdn.dealereprocess.org/cdn/servicemanuals/kia/2020-telluride.pdf",{"3.8":5}],
    "USK2021TELLURIDE":["https://cdn.dealereprocess.org/cdn/servicemanuals/kia/2021-telluride.pdf",{"3.8":12}],
    "USK2021K5":["https://cdn.dealereprocess.org/cdn/servicemanuals/kia/2021-k5.pdf",{"1.6":13,"2.5":13}],
    "USK2023K5":["https://cdn.dealereprocess.org/cdn/servicemanuals/kia/2023-k5.pdf",{"1.6":10,"2.5":10}],
    "USK2024K5":["https://cdn.dealereprocess.org/cdn/servicemanuals/kia/2024-k5.pdf",{"1.6":10,"2.5":10}],
    "USK2015K900":["https://cdn.dealereprocess.org/cdn/servicemanuals/kia/2015-k900.pdf",{"5":2}],
    "USK2016K900":["https://cdn.dealereprocess.org/cdn/servicemanuals/kia/2016-k900.pdf",{"5":2,"3.8":2}],
    "USH2017ELANTRA":["https://www.manualslib.com/manual/1166543/Hyundai-Elantra-2017.html?page=468",{"2":14}],
    "CAH2024ELANTRA":["https://cdn.dealereprocess.org/cdn/servicemanuals/hyundai/ca/2024-elantra.pdf",{"2":15,"1.6":16}],
    "USH2024ELANTRA":["https://cdn.dealereprocess.org/cdn/servicemanuals/hyundai/2024-elantra.pdf",{"2":17,"1.6":17}],
    "USH2011ACCENT":["https://cdn.dealereprocess.org/cdn/servicemanuals/hyundai/2011-accent.pdf",{"1.6":2}],
    "USH2009SONATA":["https://cdn.dealereprocess.org/cdn/servicemanuals/hyundai/2009-sonata.pdf",{"2.4":18,"3.3":18}],
    "CAH2024SONATA":["https://cdn.dealereprocess.org/cdn/servicemanuals/hyundai/ca/2024-sonata.pdf",{"2.5":19}],
    "USH2010SANTAFE":["https://cdn.dealereprocess.org/cdn/servicemanuals/hyundai/2010-santafe.pdf",{"2.4":21,"3.5":21}],
    "USH2011GENESIS":["https://cdn.dealereprocess.org/cdn/servicemanuals/hyundai/2011-genesis.pdf",{"3.8":21,"4.6":21}],
    "USH2012GENESIS":["https://cdn.dealereprocess.org/cdn/servicemanuals/hyundai/2012-genesis.pdf",{"5":2,"3.8":2,"4.6":2}],
    "USH2013GENESIS":["https://cdn.dealereprocess.org/cdn/servicemanuals/hyundai/2013-genesis.pdf",{"5":2,"3.8":2}],
    "USH2007ENTOURAGE":["https://cdn.dealereprocess.org/cdn/servicemanuals/hyundai/2007-entourage.pdf",{"3.8":22}],
    "USH2023KONA":["https://cdn.dealereprocess.org/cdn/servicemanuals/hyundai/2023-kona.pdf",{"2":17,"1.6":17}],
    "USH2025KONA":["https://cdn.dealereprocess.org/cdn/servicemanuals/hyundai/2025-kona.pdf",{"2":17,"1.6":17}],
    "USH2021PALISADE":["https://cdn.dealereprocess.org/cdn/servicemanuals/hyundai/2021-palisade.pdf",{"3.8":23}],
    "CAH2022PALISADE":["https://cdn.dealereprocess.org/cdn/servicemanuals/hyundai/ca/2022-palisade.pdf",{"3.8":24}],
    "CAH2023PALISADE":["https://cdn.dealereprocess.org/cdn/servicemanuals/hyundai/ca/2023-palisade.pdf",{"3.8":19}]
   };
   const book=name&&tables[c+b[0]+y+name],id=book?.[1][parseFloat(engine)];
   if(id!==undefined){
    const schedules=[
     {"oil":[7500,12],"oilSevere":[3750,6],"plug":[100000,120],"cool":[120000,120,30000,24]},
     {"oil":[3000,6,5000,6],"oilSevere":[3000,3]},
     {"oil":[7500,12],"oilSevere":[3750,6]},
     {"oil":[10000,6],"oilSevere":[5000,3]},
     {"oil":[12000,12],"oilSevere":[6000,6]},
     {"oil":[7500,12],"oilSevere":[3750,6],"cool":[120000,120,30000,24],"air":[30000,48],"plug":[97500,0]},
     {"oil":[6000,12],"oilSevere":[3750,6],"plug":[42000,0]},
     {"oil":[8000,12],"oilSevere":[5000,6],"rotate":[8000,0]},
     {"oil":[6000,12],"oilSevere":[3000,6],"rotate":[6000,0],"air":[24000,48],"cabin":[12000,24],"plug":[42000,0],"brakeFluid":[48000,48]},
     {"oil":[8000,12],"oilSevere":[5000,6],"rotate":[8000,0],"air":[24000,36],"cabin":[16000,24],"plug":[96000,0],"brakeFluid":[48000,48],"cool":[120000,120,24000,24]},
     {"oil":[8000,12],"oilSevere":[5000,6],"rotate":[8000,0],"air":[24000,36],"cabin":[16000,24],"plug":[48000,0],"brakeFluid":[48000,48],"cool":[120000,120,24000,24]},
     {"oil":[6000,12],"oilSevere":[3000,6]},
     {"oil":[7500,12],"oilSevere":[3750,6],"cool":[120000,120,30000,24],"air":[30000,48],"plug":[97500,0],"cabin":[15000,24]},
     {"oil":[6000,12],"oilSevere":[3000,6],"air":[24000,48],"plug":[42000,0],"cabin":[15000,24],"rotate":[6000,0],"cool":[120000,120,30000,24]},
     {"oil":[7500,12]},
     {"oil":[8000,6],"cool":[192000,120,40000,24],"plug":[160000,0]},
     {"oil":[8000,6],"cool":[192000,120,40000,24],"plug":[72000,0]},
     {"oil":[8000,12],"oilSevere":[5000,6]},
     {"oil":[7500,6],"oilSevere":[3000,3],"cool":[60000,60,25000,24]},
     {"oil":[8000,6]},
     {"oil":[8000,6],"cool":[192000,120,40000,24]},
     {"oil":[7500,12],"oilSevere":[3750,6],"plug":[100000,120]},
     {"oil":[7500,6],"oilSevere":[3000,3]},
     {"oil":[7500,12],"oilSevere":[3750,6],"cool":[120000,120,30000,24],"air":[22500,36],"plug":[97500,0]},
     {"oil":[12000,12],"oilSevere":[8000,6],"plug":[156000,0],"rotate":[12000,0],"cool":[192000,120,48000,24]}
    ];
    const note="Selected services from an archived copy of the manufacturer’s manual. Follow the specified oil grade. Use the shorter oil interval when your driving matches the severe conditions for engine oil in the manual.|以下保養項目來自第三方存檔的原廠手冊。請使用指定等級的機油。如行車情況符合手冊機油一欄列出的嚴苛條件，請按較短週期換油。|以下保养项目来自第三方存档的原厂手册。请使用指定等级的机油。如驾驶情况符合手册机油一栏列出的严苛条件，请按较短周期换油。|제조사 사용설명서 보관본에서 일부 정비 항목을 발췌했습니다. 지정된 등급의 오일을 사용하세요. 사용설명서의 엔진 오일 항목에 나온 가혹 조건에 해당하면 단축 교환 주기를 적용하세요.";
    return found(schedules[id],book[0],"specific",note);
   }
  }



  // Kia owner manuals, archived North American editions. Distinguish market, powertrain and model year.
  if((ca||us)&&b==="Kia"&&kind!=="Diesel"&&kind!=="FCEV"){
   const family=model.split(" ")[0],type=/Plug-in/i.test(model)?"P":/Hybrid|^Niro(?: FE| Touring)?$/i.test(model)?"H":ev?"E":"";
   const books={"USForte2021":["https://manualzz.com/doc/60198021/kia-forte-2021-owner-manual",0,1],
    "USSorento2020":["https://manualzz.com/doc/60198072/kia-sorento-2020-owner-manual",2],
    "USSoulE2016":["https://www.manualzz.com/doc/44238087/kia-soul-2016-owner-s-manual",3],
    "USK9002019":["https://www.manualzz.com/doc/54942247/kia-k900-2019-owner-s-manual",4],
    "USSedona2019":["https://www.manualzz.com/doc/61124449/kia-2019-sedona-owner-manual",2],
    "USSoul2017":["https://manualzz.com/doc/61124477/kia-2017-soul-owner-manual",5,6],
    "CAForte2021":["https://manuals.plus/m/35b6184d003fad483a0e0d9a51ae7cd0ae6eef665e961b0d2cfb9d94604c4c24",7,8],
    "CAEV6E2025":["https://manualzz.com/doc/81839210/kia-ev6-2025-owner-manual",9],
    "CASportage2014":["https://www.manualzz.com/doc/7025597/kia-2014-sportage-owner-s-manual?lang=de",10,11],
    "CAOptimaH2018":["https://www.manualzz.com/doc/53858210/kia-2018-optima-owner-s-manual",12],
    "CAEV9E2025":["https://www.manualzz.com/doc/86736497/kia-ev9-2025-owner-manual",13],
    "CAForte2020":["https://www.manualzz.com/doc/53858196/kia-2020-forte-owner-manual",7,14],
    "CASoulE2017":["https://manualzz.com/doc/43067595/kia-2017-soul-ev-owner-manual",15],
    "CARio2016":["https://manualzz.com/doc/60198051/kia-rio-2016-owner-s-manual",16],
    "CANiroH2018":["https://manualzz.com/doc/47675982/kia-niro-2018-owner-s-manual",10],
    "CANiroH2019":["https://www.manualzz.com/doc/61124453/kia-2019-niro-owner-manual",17],
    "CANiroH2022":["https://www.manualzz.com/doc/62967235/kia-niro-hybrid-ev-2022-owner-manual",18],
    "CASorento2020":["https://manualzz.com/doc/53858248/kia-2020-sorento-owner-manual?lang=de",7],
    "CAOptimaH2020":["https://www.manualzz.com/doc/53858213/kia-2020-optima-owner-manual",7],
    "CASportage2020":["https://www.manualzz.com/doc/53858166/kia-2020-sportage-owner-manual?lang=bg",19,20],
    "CASportageH2026":["https://manualzz.com/doc/86736501/kia-sportage-hev-phev-2026-owner-manual",21],
    "CASportageP2026":["https://manualzz.com/doc/86736501/kia-sportage-hev-phev-2026-owner-manual",21],
    "CAOptimaH2013":["https://manualzz.com/doc/54982096/kia-optima-hybrid-2013-owner-s-manual",22],
    "CAOptimaH2014":["https://manualzz.com/doc/6782453/kia-2014-optima-owner-s-manual",22],
    "CAOptimaH2016":["https://manualzz.com/doc/60198045/kia-optima-hybrid-2016-owner-manual",22],
    "CAK9002018":["https://www.notice-facile.com/en/manual/429469/kia%2Bk900-2018",22],
    "CASoul2015":["https://manuals.plus/m/9a648d441e503c9c580cb833015be3de6cca131b377771a980ac13a5c1c1f1a0",10],
    "CASportage2018":["https://www.notice-facile.com/en/manual/2321940/kia%2Bsportage-2018",10,23],
    "CAOptimaH2011":["https://manualzz.com/doc/7176105/kia-2011-optima-owner-s-manual",22],
    "CARondo2015":["https://www.notice-facile.com/en/manual/1321940/kia%2Brondo-2015",22],
    "CASoulE2019":["https://manuals.plus/m/631cc6163b0b4eaecc74e9919f3e13f8e8ddb4cfb7bc1464df3a306290dd2d57",15],
    "CASorento2016":["https://manuals.plus/m/a4b154678f4cf9a0cf85d51228b532f4f412426b95f8da9e1596822d709dadde",19,24],
    "CAOptimaP2017":["https://www.notice-facile.com/en/manual/789801/kia%2Boptima-phev-2017",10],
    "CAOptimaP2018":["https://www.notice-facile.com/en/manual/1321631/kia%2Boptima-phev-2018",10],
    "CACadenza2016":["https://www.manualzz.com/doc/13005462/kia-2016-cadenza-owner-s-manual",22],
    "CATelluride2020":["https://manualzz.com/doc/61124374/kia-2020-telluride-owner-manual",25],
    "CASportageH2025":["https://manualzz.com/doc/86736502/kia-sportage-hev-phev-2025-owner-manual",21],
    "CASportageP2025":["https://manualzz.com/doc/86736502/kia-sportage-hev-phev-2025-owner-manual",21]};
   const book=books[c+family+type+y];
   if(book){
    const profiles=[{"oil":[7500,12],"oilSevere":[3750,6],"rotate":[7500,0]},
     {"oil":[6000,12],"oilSevere":[3000,0],"rotate":[6000,0]},
     {"oil":[7500,12],"oilSevere":[3750,6],"cool":[120000,120,30000,24],"rotate":[7500,0],"plug":[97500,0]},
     {"coolEV":[120000,0,30000,0]},
     {"oil":[6000,12],"oilSevere":[3000,6]},
     {"oil":[7500,12],"oilSevere":[3750,6],"cool":[120000,120,30000,24],"rotate":[7500,12]},
     {"oil":[6500,6],"oilSevere":[3000,6],"cool":[120000,120,30000,24],"rotate":[7500,12]},
     {"oil":[12000,12],"oilSevere":[6000,6],"cool":[192000,120,48000,24],"rotate":[12000,0],"plug":[156000,0]},
     {"oil":[10000,12],"oilSevere":[5000,0],"cool":[200000,120,50000,24]},
     {"rotate":[13000,0],"coolEV":[195000,120,39000,24],"brakeFluid":[78000,48]},
     {"oil":[12000,12],"oilSevere":[6000,6],"cool":[192000,120,48000,24],"rotate":[12000,0]},
     {"oil":[5000,6,8000,6],"oilSevere":[5000,3],"cool":[192000,120,48000,24],"rotate":[12000,0]},
     {"oil":[12000,12],"oilSevere":[6000,6],"rotate":[12000,0]},
     {"rotate":[13000,12],"coolEV":[195000,120,39000,24],"brakeFluid":[78000,48]},
     {"oil":[10000,0],"oilSevere":[5000,0]},
     {"coolEV":[192000,0,48000,0]},
     {"plug":[150000,120],"cool":[192000,120,48000,24],"rotate":[12000,0]},
     {"oil":[12000,12],"oilSevere":[6000,6],"cool":[192000,120,48000,24],"rotate":[12000,0],"plug":[150000,120]},
     {"oil":[12000,12],"oilSevere":[8000,6],"cool":[192000,120,48000,24],"rotate":[12000,0],"plug":[150000,120]},
     {"oil":[12000,12],"oilSevere":[6000,6]},
     {"oil":[10000,12],"oilSevere":[5000,6],"cool":[200000,120,50000,24]},
     {"oil":[13000,12],"oilSevere":[8000,6],"rotate":[13000,12],"brakeFluid":[78000,48],"plug":[78000,0]},
     {"oil":[12000,12],"oilSevere":[6000,6],"cool":[192000,120,48000,24]},
     {"oil":[10000,6],"oilSevere":[5000,3],"cool":[192000,120,48000,24],"rotate":[12000,0]},
     {"oil":[5000,6,8000,6],"oilSevere":[5000,3]},
     {"oil":[12000,12],"oilSevere":[6000,6],"cool":[192000,120,48000,24],"plug":[156000,0]}];
    const alternate=family==="Forte"?/^1\.6 /.test(engine):family==="Soul"?/Turbo/i.test(engine):/^2\.0 /.test(engine);
    const id=book[2]!==undefined&&alternate?book[2]:book[1];
    const note="Selected services from an archived copy of Kia’s owner’s manual. Match your driving conditions and oil grade to the manual. Follow the severe-use schedule where it applies. Only rotate tires between compatible positions.|以下保養項目來自第三方存檔的 Kia 原廠手冊。請核對行車環境及機油規格，符合嚴苛條件時按相應週期保養。輪胎只能在相容的位置之間換位。|以下保养项目来自第三方存档的 Kia 原厂手册。请核对行车环境及机油规格，符合严苛条件时按相应周期保养。轮胎只能在相容的位置之间换位。|기아 사용설명서 보관본에서 일부 정비 항목을 발췌했습니다. 주행 조건과 오일 등급을 사용설명서와 대조하고 해당되는 경우 가혹 조건 정비표를 따르세요. 타이어는 서로 맞는 위치끼리만 교환하세요.";
    return found(profiles[id],book[0],"specific",note);
   }
  }

  // Additional manufacturer tables. Resolve the exact catalogue model and engine.
  if((b==="Hyundai"||b==="Genesis")&&(us||ca)&&kind!=="Diesel"&&kind!=="FCEV"){
   const book={
    "CA2016ELANTRA GT":[0,{"2.0 L · 4 cyl":0}],
    "CA2019KONA ELECTRIC":[1,{"BEV · 150 kW":1}],
    "CA2022KONA ELECTRIC":[2,{"BEV · 150 kW":2}],
    "CA2020IONIQ ELECTRIC":[3,{"BEV · 100 kW":3}],
    "CA2023SANTA FE HYBRID":[4,{"1.6 L · 4 cyl · HEV":4}],
    "CA2023SANTA FE PLUG-IN HYBRID":[4,{"1.6 L · 4 cyl · PHEV · 67 kW":4}],
    "CA2022TUCSON HYBRID":[5,{"1.6 L · 4 cyl · HEV":4}],
    "CA2025TUCSON HYBRID":[6,{"1.6 L · 4 cyl · HEV":4}],
    "CA2022TUCSON PLUG-IN HYBRID":[5,{"1.6 L · 4 cyl · PHEV · 67 kW":4}],
    "CA2024ELANTRA N":[7,{"2.0 L · 4 cyl":5}],
    "CA2026ELANTRA N":[8,{"2.0 L · 4 cyl":5}],
    "CA2023IONIQ 6 LONG RANGE (18\" WHEELS)":[9,{"BEV · 168 kW":6}],
    "CA2024IONIQ 6 LONG RANGE (18\" WHEELS)":[10,{"BEV · 168 kW":6}],
    "CA2023IONIQ 6 LONG RANGE AWD (18\" WHEELS)":[9,{"BEV · 239 kW":6}],
    "CA2024IONIQ 6 LONG RANGE AWD (18\" WHEELS)":[10,{"BEV · 239 kW":6}],
    "CA2023IONIQ 6 LONG RANGE AWD (20\" WHEELS)":[9,{"BEV · 239 kW":6}],
    "CA2024IONIQ 6 LONG RANGE AWD (20\" WHEELS)":[10,{"BEV · 239 kW":6}],
    "CA2023IONIQ 6 STANDARD RANGE":[9,{"BEV · 111 kW":6}],
    "CA2024IONIQ 6 LONG RANGE (20\" WHEELS)":[10,{"BEV · 168 kW":6}],
    "US2005ACCENT/BRIO":[11,{"1.5 L · 4 cyl":7,"1.6 L · 4 cyl":7}],
    "US2005TIBURON":[12,{"2.0 L · 4 cyl":7,"2.7 L · 6 cyl":7}],
    "US2006TIBURON":[13,{"2.0 L · 4 cyl":7,"2.7 L · 6 cyl":7}],
    "US2008TIBURON":[14,{"2.0 L · 4 cyl":8,"2.7 L · 6 cyl":8}],
    "US2006ELANTRA":[15,{"2.0 L · 4 cyl":7}],
    "US2006SANTA FE 2WD":[16,{"2.4 L · 4 cyl":7,"2.7 L · 6 cyl":7,"3.5 L · 6 cyl":7}],
    "US2008SANTA FE 2WD":[17,{"2.7 L · 6 cyl":9,"3.3 L · 6 cyl":9}],
    "US2009SANTA FE 2WD":[18,{"2.7 L · 6 cyl":10,"3.3 L · 6 cyl":10}],
    "US2006SANTA FE 4WD":[16,{"2.7 L · 6 cyl":7,"3.5 L · 6 cyl":7}],
    "US2008SANTA FE 4WD":[17,{"2.7 L · 6 cyl":9,"3.3 L · 6 cyl":9}],
    "US2009SANTA FE 4WD":[18,{"2.7 L · 6 cyl":10,"3.3 L · 6 cyl":10}],
    "US2008ENTOURAGE":[19,{"3.8 L · 6 cyl":10}],
    "US2014GENESIS COUPE":[20,{"2.0 L · 4 cyl · Turbo":11,"3.8 L · 6 cyl":12}],
    "US2015GENESIS COUPE":[21,{"3.8 L · 6 cyl":13}],
    "US2016GENESIS COUPE":[22,{"3.8 L · 6 cyl":14}],
    "US2011VERACRUZ 2WD":[23,{"3.8 L · 6 cyl":15}],
    "US2011VERACRUZ 4WD":[23,{"3.8 L · 6 cyl":15}],
    "US2011AZERA":[24,{"3.3 L · 6 cyl":14,"3.8 L · 6 cyl":14}],
    "US2013AZERA":[25,{"3.3 L · 6 cyl":16}],
    "US2011EQUUS":[26,{"4.6 L · 8 cyl":17}],
    "US2011SONATA HYBRID":[27,{"2.4 L · 4 cyl · HEV":15}],
    "US2012SONATA HYBRID":[28,{"2.4 L · 4 cyl · HEV":14}],
    "US2013EQUUS":[29,{"5.0 L · 8 cyl":16}],
    "US2013ELANTRA COUPE":[30,{"1.8 L · 4 cyl":14}],
    "US2014SANTA FE 2WD":[31,{"3.3 L · 6 cyl":18}],
    "US2014SANTA FE 4WD":[31,{"3.3 L · 6 cyl":18}],
    "US2014SANTA FE SPORT 2WD":[32,{"2.0 L · 4 cyl · Turbo":19,"2.4 L · 4 cyl":13}],
    "US2014SANTA FE SPORT 4WD":[32,{"2.0 L · 4 cyl · Turbo":19,"2.4 L · 4 cyl":13}],
    "US2013SONATA HYBRID":[33,{"2.4 L · 4 cyl · HEV":15}],
    "US2015SONATA HYBRID":[34,{"2.4 L · 4 cyl · HEV":20}],
    "US2013SONATA HYBRID LIMITED":[33,{"2.4 L · 4 cyl · HEV":15}],
    "US2015SONATA HYBRID LIMITED":[34,{"2.4 L · 4 cyl · HEV":20}],
    "US2013VELOSTER":[35,{"1.6 L · 4 cyl":15}],
    "US2015VELOSTER":[36,{"1.6 L · 4 cyl":21}],
    "US2016VELOSTER":[37,{"1.6 L · 4 cyl":15}],
    "US2017VELOSTER":[38,{"1.6 L · 4 cyl":15}],
    "US2021VELOSTER":[39,{"1.6 L · 4 cyl · Turbo":22}],
    "US2014ELANTRA COUPE":[40,{"2.0 L · 4 cyl":15}],
    "US2014GENESIS":[41,{"3.8 L · 6 cyl":23}],
    "US2014GENESIS R SPEC":[41,{"5.0 L · 8 cyl":23}],
    "US2014SANTA FE ULTIMATE 2WD":[31,{"3.3 L · 6 cyl":18}],
    "US2014SANTA FE ULTIMATE 4WD":[31,{"3.3 L · 6 cyl":18}],
    "US2015AZERA":[42,{"3.3 L · 6 cyl":14}],
    "US2015AZERA LIMITED":[42,{"3.3 L · 6 cyl":14}],
    "US2015SANTA FE SPORT AWD":[43,{"2.0 L · 4 cyl · Turbo":19,"2.4 L · 4 cyl":13}],
    "US2018SANTA FE SPORT AWD":[44,{"2.0 L · 4 cyl · Turbo":24,"2.4 L · 4 cyl":21}],
    "US2015SANTA FE SPORT FWD":[43,{"2.0 L · 4 cyl · Turbo":19,"2.4 L · 4 cyl":13}],
    "US2018SANTA FE SPORT FWD":[44,{"2.0 L · 4 cyl · Turbo":24,"2.4 L · 4 cyl":21}],
    "US2015SANTA FE SPORT ULTIMATE FWD":[43,{"2.0 L · 4 cyl · Turbo":19}],
    "US2018SANTA FE SPORT ULTIMATE FWD":[44,{"2.0 L · 4 cyl · Turbo":24}],
    "US2016EQUUS":[45,{"5.0 L · 8 cyl":15}],
    "US2016SONATA HYBRID":[46,{"2.0 L · 4 cyl · HEV":21}],
    "US2018SONATA HYBRID":[47,{"2.0 L · 4 cyl · HEV":13}],
    "US2019SONATA HYBRID":[48,{"2.0 L · 4 cyl · HEV":13}],
    "US2016SONATA HYBRID SE":[46,{"2.0 L · 4 cyl · HEV":21}],
    "US2018SONATA HYBRID SE":[47,{"2.0 L · 4 cyl · HEV":13}],
    "US2019SONATA HYBRID SE":[48,{"2.0 L · 4 cyl · HEV":13}],
    "US2016SONATA PLUG-IN HYBRID":[49,{"2.0 L · 4 cyl · PHEV":13}],
    "US2017SONATA PLUG-IN HYBRID":[50,{"2.0 L · 4 cyl · PHEV":21}],
    "US2018SONATA PLUG-IN HYBRID":[51,{"2.0 L · 4 cyl · PHEV":16}],
    "US2019SONATA PLUG-IN HYBRID":[48,{"2.0 L · 4 cyl · PHEV":13}],
    "US2019ELANTRA":[52,{"1.4 L · 4 cyl · Turbo":22}],
    "US2020ELANTRA":[53,{"1.4 L · 4 cyl · Turbo":25}],
    "US2021ELANTRA":[54,{"1.6 L · 4 cyl · Turbo":25,"2.0 L · 4 cyl":35}],
    "US2017IONIQ":[55,{"1.6 L · 4 cyl · HEV":21}],
    "US2018IONIQ":[56,{"1.6 L · 4 cyl · HEV":16}],
    "US2019IONIQ":[57,{"1.6 L · 4 cyl · HEV":26}],
    "US2020IONIQ":[58,{"1.6 L · 4 cyl · HEV":27}],
    "US2017IONIQ BLUE":[55,{"1.6 L · 4 cyl · HEV":21}],
    "US2018IONIQ BLUE":[56,{"1.6 L · 4 cyl · HEV":16}],
    "US2019IONIQ BLUE":[57,{"1.6 L · 4 cyl · HEV":26}],
    "US2020IONIQ BLUE":[58,{"1.6 L · 4 cyl · HEV":27}],
    "US2017TUCSON AWD":[59,{"2.0 L · 4 cyl":15}],
    "US2017TUCSON FWD":[59,{"2.0 L · 4 cyl":15}],
    "US2018IONIQ PLUG-IN HYBRID":[60,{"1.6 L · 4 cyl · PHEV":28}],
    "US2020IONIQ PLUG-IN HYBRID":[61,{"1.6 L · 4 cyl · PHEV":26}],
    "US2018KONA AWD":[62,{"1.6 L · 4 cyl · Turbo":29,"2.0 L · 4 cyl":15}],
    "US2018KONA FWD":[62,{"1.6 L · 4 cyl · Turbo":29,"2.0 L · 4 cyl":15}],
    "US2018SANTA FE SPORT ULTIMATE AWD":[44,{"2.0 L · 4 cyl · Turbo":24}],
    "US2019KONA ELECTRIC":[63,{"BEV · 150 kW AC PMSM":30}],
    "US2019SANTA FE XL AWD":[64,{"3.3 L · 6 cyl":31}],
    "US2019SANTA FE XL FWD":[64,{"3.3 L · 6 cyl":31}],
    "US2019SANTA FE XL ULTIMATE AWD":[64,{"3.3 L · 6 cyl":31}],
    "US2019SANTA FE XL ULTIMATE FWD":[64,{"3.3 L · 6 cyl":31}],
    "US2022VELOSTER N":[65,{"2.0 L · 4 cyl · Turbo":32}],
    "US2021IONIQ ELECTRIC":[66,{"BEV · 100 kW AC PMSM":33}],
    "US2020VENUE":[67,{"1.6 L · 4 cyl":34}],
    "US2021IONIQ":[68,{"1.6 L · 4 cyl · HEV":20}],
    "US2021IONIQ BLUE":[68,{"1.6 L · 4 cyl · HEV":20}],
    "US2021IONIQ PLUG-IN HYBRID":[69,{"1.6 L · 4 cyl · PHEV":27}],
    "US2021SONATA":[70,{"2.5 L · 4 cyl":36}],
    "US2022SONATA":[71,{"2.5 L · 4 cyl":36}],
    "US2023SONATA":[72,{"2.5 L · 4 cyl":37,"2.5 L · 4 cyl · Turbo":37,"1.6 L · 4 cyl · Turbo":37}],
    "US2021SONATA HYBRID":[73,{"2.0 L · 4 cyl · HEV":28}],
    "US2023SONATA HYBRID":[74,{"2.0 L · 4 cyl · HEV":38}],
    "US2024SONATA HYBRID":[75,{"2.0 L · 4 cyl · HEV":39}],
    "US2026SONATA HYBRID":[76,{"2.0 L · 4 cyl · HEV":39}],
    "US2027SONATA HYBRID":[77,{"2.0 L · 4 cyl · HEV":39}],
    "US2021SONATA HYBRID BLUE":[73,{"2.0 L · 4 cyl · HEV":28}],
    "US2023SONATA HYBRID BLUE":[74,{"2.0 L · 4 cyl · HEV":38}],
    "US2026SONATA HYBRID BLUE":[76,{"2.0 L · 4 cyl · HEV":39}],
    "US2027SONATA HYBRID BLUE":[77,{"2.0 L · 4 cyl · HEV":39}],
    "US2022VENUE":[78,{"1.6 L · 4 cyl":40}],
    "US2023VENUE":[79,{"1.6 L · 4 cyl":41}],
    "US2025VENUE":[80,{"1.6 L · 4 cyl":42}],
    "US2022IONIQ 5 AWD (LONG RANGE)":[81,{"BEV · 74 and 165 kW PMSM":33}],
    "US2022IONIQ 5 RWD (LONG RANGE)":[81,{"BEV · 168 kW PMSM":33}],
    "US2022IONIQ 5 RWD (STANDARD RANGE)":[81,{"BEV · 125 kW PMSM":33}],
    "US2022TUCSON PLUG-IN HYBRID":[82,{"1.6 L · 4 cyl · Turbo · PHEV":43}],
    "US2025TUCSON PLUG-IN HYBRID":[83,{"1.6 L · 4 cyl · Turbo · PHEV":37}],
    "US2023ELANTRA HYBRID":[84,{"1.6 L · 4 cyl · HEV":44}],
    "US2025ELANTRA HYBRID":[85,{"1.6 L · 4 cyl · HEV":44}],
    "US2023ELANTRA HYBRID BLUE":[84,{"1.6 L · 4 cyl · HEV":44}],
    "US2025ELANTRA HYBRID BLUE":[85,{"1.6 L · 4 cyl · HEV":44}],
    "US2023IONIQ 6 LONG RANGE AWD (18 INCH WHEELS)":[86,{"BEV · 74 and 165 kW PMSM":39}],
    "US2023IONIQ 6 LONG RANGE AWD (20 INCH WHEELS)":[86,{"BEV · 74 and 165 kW PMSM":39}],
    "US2023IONIQ 6 LONG RANGE RWD (18 INCH WHEELS)":[86,{"BEV · 168 kW PMSM":39}],
    "US2023IONIQ 6 LONG RANGE RWD (20 INCH WHEELS)":[86,{"BEV · 168 kW PMSM":39}],
    "US2023IONIQ 6 STANDARD RANGE RWD":[86,{"BEV · 111 kW PMSM":39}],
    "US2023SANTA CRUZ AWD":[87,{"2.5 L · 4 cyl":37,"2.5 L · 4 cyl · Turbo":37}],
    "US2024SANTA CRUZ AWD":[88,{"2.5 L · 4 cyl":44,"2.5 L · 4 cyl · Turbo":44}],
    "US2025SANTA CRUZ AWD":[89,{"2.5 L · 4 cyl":37,"2.5 L · 4 cyl · Turbo":37}],
    "US2023SANTA CRUZ FWD":[87,{"2.5 L · 4 cyl":37}],
    "US2024SANTA CRUZ FWD":[88,{"2.5 L · 4 cyl":44}],
    "US2025SANTA CRUZ FWD":[89,{"2.5 L · 4 cyl":37}],
    "US2023TUCSON HYBRID":[90,{"1.6 L · 4 cyl · Turbo · HEV":45}],
    "US2023TUCSON HYBRID BLUE":[90,{"1.6 L · 4 cyl · Turbo · HEV":45}],
    "US2024KONA AWD":[91,{"1.6 L · 4 cyl · Turbo":46,"2.0 L · 4 cyl":48}],
    "US2027KONA AWD":[92,{"1.6 L · 4 cyl · Turbo":47,"2.0 L · 4 cyl":47}],
    "US2024KONA FWD":[91,{"1.6 L · 4 cyl · Turbo":46,"2.0 L · 4 cyl":48}],
    "US2027KONA FWD":[92,{"1.6 L · 4 cyl · Turbo":47,"2.0 L · 4 cyl":47}],
    "US2024PALISADE AWD":[93,{"3.8 L · 6 cyl":37}],
    "US2024PALISADE FWD":[93,{"3.8 L · 6 cyl":37}],
    "US2024SANTA FE AWD":[94,{"2.5 L · 4 cyl · Turbo":49}],
    "US2025SANTA FE AWD":[95,{"2.5 L · 4 cyl · Turbo":44}],
    "US2024SANTA FE AWD XRT":[94,{"2.5 L · 4 cyl · Turbo":49}],
    "US2025SANTA FE AWD XRT":[95,{"2.5 L · 4 cyl · Turbo":44}],
    "US2024SANTA FE FWD":[94,{"2.5 L · 4 cyl · Turbo":49}],
    "US2025SANTA FE FWD":[95,{"2.5 L · 4 cyl · Turbo":44}],
    "US2026SONATA AWD":[96,{"2.5 L · 4 cyl":44}],
    "US2026SONATA FWD":[96,{"2.5 L · 4 cyl":44,"2.5 L · 4 cyl · Turbo":44}],
    "US2024TUCSON AWD":[97,{"2.5 L · 4 cyl":44}],
    "US2024TUCSON FWD":[97,{"2.5 L · 4 cyl":44}],
    "US2025GV60 AWD (19 INCH WHEELS)":[98,{"BEV · 74 and 160 kW PMSM":50}],
    "US2025GV60 AWD ADVANCED (20 INCH WHEELS)":[98,{"BEV · 74 and 160 kW PMSM":50}],
    "US2025GV60 AWD PERFORMANCE":[98,{"BEV · 74 and 160 kW PMSM":50}],
    "US2025GV60 RWD":[98,{"BEV · 168 kW PMSM (IPM)":50}],
    "US2025IONIQ 5 AWD (19 INCH WHEELS)":[99,{"BEV · 74 and 165 kW PMSM":51}],
    "US2025IONIQ 5 AWD (20 INCH WHEELS)":[99,{"BEV · 74 and 165 kW PMSM":51}],
    "US2025IONIQ 5 AWD XRT":[99,{"BEV · 74 and 165 kW PMSM":51}],
    "US2025IONIQ 5 N":[100,{"BEV · 166 and 282 kW PMSM":39}],
    "US2025IONIQ 5 RWD":[99,{"BEV · 168 kW PMSM":51}],
    "US2025IONIQ 5 STANDARD RANGE":[99,{"BEV · 125 kW PMSM":51}],
    "US2025KONA ELECTRIC (17 INCH WHEELS)":[101,{"BEV · 150 kW PMSM (IPM)":39}],
    "US2025KONA ELECTRIC (19 INCH WHEELS)":[101,{"BEV · 150 kW PMSM (IPM)":39}],
    "US2025KONA ELECTRIC STANDARD RANGE":[101,{"BEV · 99 kW PMSM (IPM)":39}],
    "US2025SANTA CRUZ XRT AWD":[89,{"2.5 L · 4 cyl · Turbo":37}],
    "US2026SONATA FWD W/STOP-START":[96,{"2.5 L · 4 cyl":44}]
   }[c+y+s],id=book?.[1][engine];
   if(id!==undefined){
    const plans=[
    {"oil":[12000,12]},
    {"visit":[12000,12],"rotate":[8000,0]},
    {"rotate":[10000,0]},
    {"visit":[12000,12],"rotate":[6000,0]},
    {"oil":[8000,6]},
    {"oil":[5000,6]},
    {"visit":[12000,12]},
    {"oil":[7500,0],"oilSevere":[3000,0]},
    {"oil":[7500,0],"oilSevere":[3000,0],"rotate":[7500,0]},
    {"oil":[7500,0],"oilSevere":[3000,0],"rotate":[7500,0],"air":[30000,0],"cool":[30000,24]},
    {"oil":[7500,0],"oilSevere":[3000,0],"plug":[97500,0]},
    {"oil":[3000,6,5000,6],"oilSevere":[3000,3],"plug":[45000,36]},
    {"oil":[7500,12],"oilSevere":[3750,6],"plug":[105000,84]},
    {"oil":[7500,12],"oilSevere":[3750,6],"rotate":[7500,0],"air":[30000,0]},
    {"oil":[7500,12],"oilSevere":[3750,6],"rotate":[7500,0]},
    {"oil":[7500,12]},
    {"oil":[7500,12],"oilSevere":[3750,6]},
    {"oil":[7500,12],"oilSevere":[3750,6],"plug":[100000,120]},
    {"oil":[7500,12],"oilSevere":[3750,6],"rotate":[7500,0],"plug":[105000,120]},
    {"oil":[3000,6,5000,6],"oilSevere":[3000,3],"rotate":[7500,0],"air":[30000,0]},
    {"oil":[7500,12],"oilSevere":[3750,6],"plug":[105000,0]},
    {"oil":[7500,12],"oilSevere":[3750,6],"rotate":[7500,0],"air":[30000,0],"plug":[105000,0]},
    {"oil":[6000,12],"rotate":[6000,0]},
    {"oil":[7500,12],"plug":[100000,120]},
    {"oil":[6000,6],"oilSevere":[3000,3],"plug":[45000,0],"air":[30000,0],"rotate":[7500,0]},
    {"oil":[6000,12],"rotate":[6000,0],"plug":[42000,0]},
    {"rotate":[7500,0]},
    {"oil":[7500,12],"oilSevere":[3750,6],"rotate":[7500,0],"plug":[105000,0]},
    {"oil":[7500,12],"rotate":[7500,0]},
    {"oil":[6000,12]},
    {"rotate":[5000,0],"cabin":[15000,0]},
    {"oil":[7500,12],"rotate":[7500,6]},
    {"oil":[6000,12],"oilSevere":[3000,6],"plug":[42000,0]},
    {"rotate":[5000,4],"cabin":[15000,12]},
    {"oil":[7500,12],"oilSevere":[3750,6],"rotate":[7500,0],"air":[22500,0],"plug":[97500,0]},
    {"oil":[7500,12],"rotate":[7500,0],"plug":[97500,0]},
    {"oil":[8000,12],"rotate":[8000,0],"plug":[96000,0]},
    {"oil":[8000,12],"oilSevere":[5000,6]},
    {"oil":[7500,12],"oilSevere":[3750,6],"plug":[100000,0]},
    {"rotate":[8000,12]},
    {"rotate":[8000,0],"plug":[96000,144]},
    {"rotate":[8000,12],"plug":[96000,0]},
    {"oil":[8000,12],"oilSevere":[5000,6],"rotate":[8000,12],"plug":[96000,0]},
    {"oil":[8000,12],"oilSevere":[5000,6],"rotate":[8000,0],"air":[24000,0],"plug":[100000,0]},
    {"oil":[8000,12]},
    {"oil":[8000,12],"oilSevere":[5000,6],"plug":[48000,0]},
    {"plug":[48000,0]},
    {"oil":[8000,12],"rotate":[8000,12]},
    {"plug":[96000,0]},
    {"oil":[8000,12],"plug":[48000,0]},
    {"rotate":[5000,4]},
    {"visit":[8000,12]}
    ],sources=[
    "https://www.hyundaicanada.com/-/media/hyundai/feature/ownerssection/manuals/english/2016/elantra-gt/gd-cane-7.pdf",
    "https://www.hyundaicanada.com/-/media/hyundai/feature/ownerssection/manuals/english/2019/kona-ev/os-ev-can-e-7---rev-april-2023.pdf",
    "https://www.hyundaicanada.com/-/media/hyundai/feature/ownerssection/manuals/english/2022/kona-ev/009_os-ev_can-eng-rev-april-2023.pdf",
    "https://www.hyundaicanada.com/-/media/hyundai/feature/ownerssection/manuals/english/2020/ioniq-ev/ae-ev-cane7-20myrev-apr-2023.pdf",
    "https://www.hyundaicanada.com/-/media/hyundai/feature/ownerssection/manuals/english/2023/santa-fe-hev_phev/009_maintenance.pdf",
    "https://www.hyundaicanada.com/-/media/hyundai/feature/ownerssection/manuals/english/2022/tucson-phev/009_nx4_hev_phev_can-e.pdf",
    "https://device.report/m/fb6ae02a2a674a93ed0672649e59da3e0af249fc7de8906ce8c9318a8ca22ce4",
    "https://www.hyundaicanada.com/-/media/hyundai/feature/ownerssection/manuals/english/2024/elantra-n/009-maintenance.pdf",
    "https://www.scribd.com/document/997704880/2026-Elantra-N-Owners-Manual-En",
    "https://www.hyundaicanada.com/-/media/hyundai/feature/ownerssection/manuals/english/2023/ioniq-6/009-maintenance.pdf",
    "https://www.hyundaicanada.com/-/media/hyundai/feature/ownerssection/manuals/english/2024/ioniq6/009-maintenance.pdf",
    "https://manuals.plus/m/512b17fbb14ca56ac233c205e2deefd9f91360bd29cfe8431bf9c363c24c6ce5",
    "https://manuals.plus/m/c945f5e945717dbe6f08acd7bc0315f1313c91f53dd8fa95d4796175290101ce",
    "https://manuals.plus/m/7d1333de2f940e9949fa89867f235dad9fed0b56bf3d0a7c68911cdc46a2c571",
    "https://www.dezosmanuals.com/wp-content/uploads/2021/07/2008-Hyundai-Tiburon-QRG.pdf#page=1",
    "https://manuals.plus/m/09e3d264a7d6a01301a28b3be75b5e61671e4ccc0287df1f8147464cf3db01de",
    "https://manuals.plus/m/d30de0b7517eb97d43c24a768be2d30f8e9b147eeb6006ff25df3ec4a48fdb55",
    "https://www.dezosmanuals.com/wp-content/uploads/2021/07/2008-Hyundai-Santa-Fe-QRG.pdf#page=1",
    "https://manuals.plus/m/742ab17cfe6e1f4142297cd8facd5472543bffbff5b79bb6ddf9b10d7a81334f",
    "https://www.dezosmanuals.com/wp-content/uploads/2021/07/2008-Hyundai-Entourage-QRG.pdf#page=1",
    "https://device.report/m/74e80006373c9ed2b5641ab368a0dbaa01ce2b5c7961822cf2ad906af019d2c2.pdf#page=1",
    "https://www.carmanualsonline.info/hyundai-genesis-coupe-2015-quick-reference-guide/?srch=maintenance+schedule",
    "https://www.dezosmanuals.com/wp-content/uploads/2021/07/2016-Hyundai-Genesis-Coupe-QRG.pdf#page=1",
    "https://www.easymanua.ls/hyundai/2011-veracruz/manual/162220",
    "https://www.easymanua.ls/hyundai/azera-2011/manual",
    "https://manualzz.com/doc/6627930/hyundai-azera-2013-quick-reference-manual",
    "https://manualzz.com/doc/html/2241519/hyundai-2011-equus-quick-reference-manual",
    "https://www.carmanualsonline.info/hyundai-sonata-hybrid-2011-owner-s-manual/32",
    "https://www.easymanua.ls/hyundai/sonata-hybrid-2012/manual",
    "https://www.easymanua.ls/hyundai/equus-2013/manual",
    "https://www.easymanua.ls/hyundai/2013-elantra-coupe/manual",
    "https://dezosmanuals.com/wp-content/uploads/2021/07/2014-Hyundai-Santa-Fe-QRG-1.pdf#page=1",
    "https://www.dezosmanuals.com/wp-content/uploads/2021/07/2014-Hyundai-Santa-Fe-Sport-QRG.pdf#page=1",
    "https://www.carmanualsonline.info/amp/hyundai-sonata-hybrid-2013-owner-s-manual/3/?srch=maintenance",
    "https://www.carmanualsonline.info/hyundai-sonata-hybrid-2015-quick-reference-guide/?srch=maintenance+schedule",
    "https://www.easymanua.ls/hyundai/veloster-2013/manual",
    "https://www.dezosmanuals.com/wp-content/uploads/2021/07/2015-Hyundai-Veloster-QRG.pdf#page=1",
    "https://www.dezosmanuals.com/wp-content/uploads/2021/07/2016-Hyundai-Veloster-QRG.pdf#page=1",
    "https://www.easymanua.ls/hyundai/veloster-2017/manual/277661",
    "https://manuals.plus/m/4309c00e2371e946c45f6d03718a5a6508c0a3b34a1205a0037ad98abbdf53fa",
    "https://www.carmanualsonline.info/hyundai-elantra-coupe-2014-owner-s-manual/45",
    "https://www.dezosmanuals.com/wp-content/uploads/2021/07/2014-Hyundai-Genesis-QRG.pdf#page=1",
    "https://www.carmanualsonline.info/hyundai-azera-2015-quick-reference-guide",
    "https://www.carmanualsonline.info/hyundai-santa-fe-sport-2015-quick-reference-guide/?srch=maintenance+schedule",
    "https://manuals.plus/m/ac3973785e47a4d0f9e933fa885a7f44ecb435f1e648d9bdf64799d7e46556c1",
    "https://www.carmanualsonline.info/hyundai-equus-2016-owner-s-manual/?srch=mileage",
    "https://www.carmanualsonline.info/hyundai-sonata-hybrid-2016-quick-reference-guide/?srch=maintenance+schedule",
    "https://dezosmanuals.com/wp-content/uploads/2021/07/2018-Hyundai-Sonata-Hybrid-QRG.pdf#page=1",
    "https://manuals.plus/m/806e2d7bd4d165e5ff25b276e2ae11963855be20f4b145f9ff31ea287bde912e",
    "https://manuals.plus/m/7a975ac37ac4a1f8c1d4a8b9232c76671e1d1c80a6184b2080de4fbe939c83d2.pdf#page=1",
    "https://www.carmanualsonline.info/amp/hyundai-sonata-plug-in-hybrid-2017-quick-reference-guide/",
    "https://www.dezosmanuals.com/wp-content/uploads/2021/07/2018-Hyundai-Sonata-PHEV-QRG.pdf#page=1",
    "https://dezosmanuals.com/wp-content/uploads/2021/07/2019-Hyundai-Elantra-AD-QRG.pdf#page=1",
    "https://manuals.plus/m/e497f10c198f0ec92957778ca2cc2ea70f3ab360ee79587564b3e7868675e397",
    "https://www.dezosmanuals.com/wp-content/uploads/2021/07/2021-Hyundai-Elantra-QRG.pdf#page=1",
    "https://manuals.plus/m/b193286a16d33df524c1f30fe7b1cdc2d366b4ef2e4fda3da27cda33eeb06c32.pdf#page=1",
    "https://www.scribd.com/document/693653480/2018-Ioniq-Hev-Qrg",
    "https://www.carmanualsonline.info/hyundai-ioniq-hybrid-2019-owner-s-manual/?srch=service+schedule",
    "https://www.dezosmanuals.com/wp-content/uploads/2021/07/2020-Hyundai-Ioniq-HEV-QRG.pdf#page=1",
    "https://www.carmanualsonline.info/hyundai-tucson-limited-2017-owners-manual/3/?srch=maintenance",
    "https://www.manualslib.com/manual/1622352/Hyundai-Ioniq-Plug-In-Hybrid-2018.html",
    "https://www.carmanualsonline.info/hyundai-ioniq-plug-in-hybrid-2020-owner-s-manual/?srch=oil+change",
    "https://www.dezosmanuals.com/wp-content/uploads/2021/07/2018-Hyundai-Kona-QRG.pdf#page=1",
    "https://www.dezosmanuals.com/wp-content/uploads/2021/07/2019-Hyundai-Kona-EV-QRG.pdf#page=1",
    "https://www.carmanualsonline.info/hyundai-santa-fe-xl-2019-owner-s-manual/46",
    "https://www.carmanualsonline.info/hyundai-veloster-n-2022-owners-manual/?srch=oil+change",
    "https://manuals.plus/m/7c8a72febdac8cab6b217cac07e3e2a2f7db9a4dbcd1cfb592e004d20e14e7cf",
    "https://www.dezosmanuals.com/wp-content/uploads/2021/07/2020-Hyundai-Venue-QRG.pdf#page=1",
    "https://manuals.plus/m/16dcf3993d79e19ae5e7c1a8635da9b4061ef7f775070e867c2b3b91d7a6cf11",
    "https://manuals.plus/m/a2888a311baffa98ca40423f3c5dd8704232a3a38521cc564dde82a7537bd7a1",
    "https://device.report/m/ffaaed1c2db38c6cfea3dd38872e4dfbad98ea27ab41f2552322eb8b973850e2.pdf#page=1",
    "https://manuals.plus/m/74a79129bdd0325158a4fcd43a6c466af2a5f7cca4e5a90ec8e599fc7c4d1343.pdf#page=1",
    "https://www.scribd.com/document/754955358/2023-hyundai-sonata-89",
    "https://ownersmanuals2.com/hyundai/sonata-hybrid-2021-owners-manual-86374/page-457",
    "https://manuals.plus/m/b655e3518cfe4e5d51564112daeb0225c4cb8820b95157066ff89bd1009eef5c.pdf#page=21",
    "https://device.report/manuals/2024-hyundai-sonata-hybrid-owners-manual-privacy-policy",
    "https://manualzz.com/doc/86736493/hyundai-sonata-hybrid-2026-owner-manual",
    "https://manuals.plus/m/35eec77067aa75eb8f1aa7c18d3b8835dda39bf76bf1276926f835bbb821ee5a",
    "https://www.carmanualsonline.info/hyundai-venue-2022-owners-manual/?srch=maintenance+schedule",
    "https://device.report/m/81f3ffb8a034f425b6173185522fa27a3c8b5662238d83be7dcfabda86deb6b3",
    "https://manuals.plus/m/200a38a582823b63de8e2c2c5317bc3f7f41e23b39c871adfbd41d89e195acda",
    "https://manuals.plus/m/bd47c732b679c9b80b6ddaf5daebf889992706d85bf35efda15bd28c6b8f9b3c.pdf#page=1",
    "https://manuals.plus/m/80034d955d2f8171aed459e522bacf63328b2c62e767bdc598b26f8b630d9170.pdf#page=1",
    "https://www.manualslib.com/manual/3588581/Hyundai-Tucson-Plug-In-Hybrid-2025.html",
    "https://www.carmanualsonline.info/hyundai-elantra-hybrid-2023-owners-manual/?srch=oil+filter",
    "https://device.report/m/517b18025eadf1254a7b9956a566310c040843e2c400c1bbd93e4331e7167fa3",
    "https://manuals.plus/m/bcd17abac41d455961ff324d8d86aa881a61e9260fc8b226ae2aef0e322b5b21.pdf#page=21",
    "https://www.carmanualsonline.info/hyundai-santa-cruz-2023-owners-manual/2/?srch=maintenance+schedule",
    "https://www.scribd.com/document/692701602/2024-Hyundai-Santa-Cruz",
    "https://manuals.plus/m/91e6ca0372b9c041fb534c98416459e87910e475630bb6ef753e289c1d9c5714",
    "https://www.carmanualsonline.info/hyundai-tucson-hybrid-2023-owners-manual/64",
    "https://manuals.plus/m/230da1b4709dd0ab0a43c99fbdabee4f30718154ac1b9c8f16632452f964aceb.pdf#page=21",
    "https://device.report/m/7477ae4a25fe908669c52abcf8c5e5c6fdffb93c42bdce46ab762e9b2661d47a",
    "https://www.scribd.com/document/939692345/2024-Palisade-Lx2-Qrg",
    "https://device.report/m/68055942ebe08b62f33d28a9b15d9aafd681b6e7cf8dadab9fb35dd36bf6dfc2",
    "https://www.manualslib.com/manual/3586154/Hyundai-Santa-Fe-2025.html",
    "https://manuals.plus/m/fd702c5620a692b1e365bc7dbbd235971bf7b6fd4f04a45a904521ca4df5e039",
    "https://manuals.plus/m/8fd2d1dfa02ad3bc904ad1a0d687e7316c242d3bb425e5b4d87a217de31e051d",
    "https://www.manualslib.com/manual/3499241/Genesis-Gv60-2025.html",
    "https://device.report/m/7ef9745713e6597914da6239044d1adbd8bdcc44ea21e60d1927b2d6c890d1fd",
    "https://device.report/m/e14c972b60b67a898decff466d44dd832034c63c3c6cc064a2a64df82dcfbb8c.pdf#page=64",
    "https://device.report/m/9085217c205a6ddb330782bbf452c69e0de53a1eb7405f05773b970857ffb808"
    ];
    return found(plans[id],sources[book[0]],"specific",ev?"Selected scheduled items. Check the manual for your coolant type and tire configuration.|以下僅列部分保養項目。請按手冊核對冷卻液種類與輪胎配置。|以下仅列部分保养项目。请按手册核对冷却液种类与轮胎配置。|정기 정비 항목 중 일부입니다. 사용설명서에서 냉각수 종류와 타이어 규격 및 배치를 확인하세요.":"Selected intervals from the owner’s manual or quick reference guide. Follow earlier reminders, the specified oil grade and the severe-use schedule when applicable. Check the manual for any time limit omitted in the quick guide.|以下週期摘自車主手冊或快速指南。請依較早的提示、指定機油等級及適用的嚴苛使用週期保養。若快速指南未列時間限制，請查閱手冊。|以下周期摘自车主手册或快速指南。请依较早的提示、指定机油等级及适用的严苛使用周期保养。若快速指南未列时间限制，请查阅手册。|사용설명서 또는 간편 안내서에서 일부 정비 주기를 발췌했습니다. 알림이 더 일찍 뜨면 그에 따르고 지정된 오일 등급을 사용하세요. 가혹 조건에 해당하면 해당 정비표를 따르세요. 간편 안내서에 없는 기간 기준은 사용설명서에서 확인하세요.");
   }
   if(ca&&b==="Hyundai"&&!ev){
    const log={"2011":"https://www.hyundaicanada.com/-/media/hyundai/feature/ownerssection/manuals/english/2011/servicepassport/2011hev-service-passport-eng_text.pdf","2012":"https://www.scribd.com/document/869595985/2012-Service-Passport-En","2015":"https://www.hyundaicanada.com/-/media/hyundai/feature/ownerssection/manuals/english/2015/servicepassport/2015-service-passport-en.pdf","2018":"https://www.hyundaicanada.com/-/media/hyundai/feature/ownerssection/manuals/english/2018/service-passport/2018-service-passport-en-ev.pdf","2019":"https://www.hyundaicanada.com/-/media/hyundai/feature/ownerssection/manuals/english/2019/servicepassport/hyundai-canada-all-19.pdf","2020":"https://www.hyundaicanada.com/-/media/hyundai/feature/ownerssection/manuals/english/2020/servicepassport/hyundai-canada-all-20myengmain-190319.pdf"}[y];
    const hybrid=kind==="HEV"||kind==="PHEV"||/HYBRID/.test(s);
    if(log&&(y===2011?hybrid:y<2018?!hybrid:true))
     return found({oil:[6000,6],visit:[12000,6]},log,"brand","Hyundai Canada’s Service Passport has separate records for oil changes and service visits. Use the earlier of time or distance for each. Check your manual for engine and severe-use requirements.|加拿大現代保養手冊分別記錄換機油與定期保養。各項以時間或里數先到者為準。請按車主手冊核對引擎與嚴苛行駛條件的要求。|加拿大现代保养手册分别记录换机油与定期保养。各项以时间或里程先到者为准。请按车主手册核对发动机与严苛驾驶条件的要求。|현대 캐나다 서비스 패스포트에는 엔진 오일 교환과 정기 점검 기록이 구분되어 있습니다. 각각 기간과 주행거리 중 먼저 도달한 기준을 따르세요. 엔진별 요건 및 가혹 조건은 사용설명서에서 확인하세요.");
   }
  }
  if(c==="MX"&&y===2025&&b==="Hyundai"&&!ev&&/^(?:CRETA|ELANTRA|GRAND I10|HB20|HYUNDAI PALISADE|SANTA FE|TUCSON)\b/.test(s))
   return found({visit:[10000,6]},"https://www.hyundai.com.mx/blog/myhyundaicare-servicio-beneficios","brand","Hyundai Mexico’s general maintenance visit. Your vehicle manual specifies which work applies and any shorter intervals.|墨西哥現代的一般保養週期。實際項目及較短週期請依車主手冊。|墨西哥现代的一般保养周期。实际项目及较短周期请依车主手册。|현대자동차 멕시코의 일반 정기 점검 주기입니다. 해당 정비 항목과 더 짧은 주기가 적용되는 경우는 차량 사용설명서를 확인하세요.");

  // Kia owner manuals, additional U.S. editions. Distinguish market, powertrain and model year.
  if((ca||us)&&b==="Kia"&&kind!=="Diesel"&&kind!=="FCEV"){
   const family=model.split(" ")[0],type=/Plug-in/i.test(model)?"P":/Hybrid|^Niro(?: FE| Touring)?$/i.test(model)?"H":ev?"E":"";
   const books={"USForte2016":["https://manuals.plus/m/ce2068fbbc0be3a5f90599b6e28d5ab8e8293679b93e380de1c029976c2a8962",0,1],
    "USSorento2018":["https://manuals.plus/m/c8f8d542ebff161d5e4827131fb2a3fc37f975a14220b767bf225f07f71d627b",2,3],
    "USOptima2019":["https://manualzz.com/doc/60198035/kia-optima-2019-owner-manual",4,5],
    "USOptimaH2019":["https://www.manualzz.com/doc/60198044/kia-optima-hybrid-2019-owner-manual",4],
    "USOptimaP2019":["https://www.manualzz.com/doc/60198044/kia-optima-hybrid-2019-owner-manual",4],
    "USSorento2017":["https://manuals.plus/m/4f4baddef10db8492c3450aa243b101025c4ac96b4c564bc7860de77726e0d38",2,6],
    "USSoul2019":["https://manuals.plus/m/8c96a914d98fea027b2938d4d5f2f120468124abb811208af224114285c7db8f",7,8],
    "USRio2016":["https://www.notice-facile.com/en/manual/2732427/kia%2Brio-2016",9],
    "USRio2017":["https://manuals.plus/m/c239f07c685bd0f238ef7d2adf3ed3015e7a1ca208d6f6c1bccf0fdeef770191",9],
    "USSportage2014":["https://manuals.plus/m/94b13dd3353159b9a84c86a3fbd8250b3e0aa503027ca6fc969fac25781bfdef",0,10],
    "USSoul2014":["https://manuals.plus/m/43128adaedba30d0d41fd2fead0ea95bd3f0135ee77be9ce1154c7188cf4bd0c",0],
    "USRio2018":["https://manuals.plus/m/342a7773a0f7d0d38d86ece29bec25e6eab39d15176b180ced7470d9d2e57765",11],
    "USSportage2021":["https://manuals.plus/m/a500622c706e80412d81e8b6df07b46f0bda8c22b4a967c48fa4c1670803e245",11,12],
    "USOptimaH2015":["https://manuals.plus/m/c72ddf833363a035533e38a5da8b0a728e02f08a3ea8a4ce822b4e7e5c0c7059",13],
    "USK9002017":["https://www.notice-facile.com/en/manual/1073163/kia%2Bk900-2017",13],
    "USOptimaH2017":["https://manuals.plus/m/ae76a1f27e94a18fd1a0cac5a3b47daf2b819ce2b7725b7facd9ba8d303c5982",11],
    "USOptima2018":["https://manuals.plus/m/b74e3bd38efc0e1cbba26369162004ae973877e94440891623a7d5c6026b4e09",14,15],
    "USStinger2018":["https://www.notice-facile.com/en/manual/1321634/kia%2Bstinger-2018",5],
    "USK9002015":["https://www.notice-facile.com/en/manual/1328101/kia%2Bk900-2015",13],
    "USForte2020":["https://manuals.plus/m/856e144ee2ad64a0b74f4cf9fdcb18662dd84530c2b572d28d53f0303687f4b9",4,16],
    "USRio2014":["https://manuals.plus/m/b0a9ccf062937c33737078a883e9455a2a9fd826003f67040175f1e2a3f21ce0",9],
    "USSedona2016":["https://www.notice-facile.com/en/manual/1268360/kia%2Bsedona-2016",13],
    "USSedona2015":["https://manuals.plus/m/57e512e4ec20aa46aeeb335d7af8e43831d402b248d89c5cab448e1c9c825033",13],
    "USSedona2018":["https://www.notice-facile.com/en/manual/1321633/kia%2Bsedona-2018",13],
    "USCadenza2019":["https://manuals.plus/m/eada0dc38cf155a3c8ae846698feb3b235c016b3dc73c8a330123cf78f6aa763",4],
    "USOptimaH2018":["https://manuals.plus/m/9e0c473308a89a7ca4f6b95ff791d4f5ea3bd48f3b1886d8baa8e28cfb618bd0",11],
    "USOptimaH2020":["https://manuals.plus/m/edf1d1e0c8028dadb653476913c5abe36201d41072c4c3ed0c26a63fa8ce4ee9",4],
    "USOptimaP2020":["https://manuals.plus/m/edf1d1e0c8028dadb653476913c5abe36201d41072c4c3ed0c26a63fa8ce4ee9",4],
    "USNiroH2021":["https://manuals.plus/m/b40631518e2ff11eb3ad404400be0ad1933e997ba4bf739d1bebfb27dd4c9338",17],
    "USNiroP2021":["https://www.notice-facile.com/en/manual/2731087/kia%2Bniro-plug-in-hybrid-2021",17],
    "USRio2019":["https://manuals.plus/m/9eb2b888ccc419fdc1d4b14d8cd14d0029951bcad232c201ddffc4d1e3c45d83",18],
    "USRio2020":["https://manuals.plus/m/c452e4476ecc2470e133c688220c061279dbd5fd220c83061979e48239ccf49a",4],
    "USCadenza2015":["https://www.notice-facile.com/en/manual/925505/kia%2Bcadenza-2015",13],
    "USSedona2021":["https://manuals.plus/m/230088b6678f4c9bd5b2a026aeca5bfb0fcda0d06848d41df462810ed1dabb5c",4],
    "USSoul2018":["https://www.carmanualsonline.info/kia-soul-2018-owners-manual/49",19,20],
    "USNiroH2017":["https://www.carmanualsonline.info/kia-niro-2017-owners-manual/45",21],
    "USSoulE2018":["https://www.carmanualsonline.info/kia-soul-ev-2018-owners-manual/41",22],
    "USSoulE2019":["https://www.carmanualsonline.info/kia-soul-ev-2019-owners-manual/37",23],
    "USOptimaP2017":["https://www.carmanualsonline.info/kia-optima-phev-2017-owners-manual/48",24],
    "USNiroP2018":["https://www.carmanualsonline.info/kia-niro-plug-in-hybrid-2018-owners-manual/49",21],
    "USK9002020":["https://www.carmanualsonline.info/kia-k900-2020-owners-manual/49",25]};
   const book=books[c+family+type+y];
   if(book){
    const profiles=[{"oil":[7500,12],"oilSevere":[3750,6],"cool":[120000,120,30000,24],"rotate":[7500,12]},
     {"oil":[3000,6,5000,6],"oilSevere":[3000,6],"cool":[120000,120,30000,24],"rotate":[7500,12]},
     {"oil":[7500,12],"oilSevere":[3750,6],"cool":[60000,60,30000,24]},
     {"cool":[60000,60,30000,24]},
     {"oil":[7500,12],"oilSevere":[3750,6],"cool":[120000,120,30000,24],"rotate":[7500,0],"plug":[97500,0]},
     {"oil":[6000,12],"oilSevere":[3000,6],"cool":[120000,120,30000,24],"plug":[42000,0]},
     {"oil":[6500,6],"oilSevere":[3000,3],"cool":[60000,60,30000,24]},
     {"oil":[7500,12],"oilSevere":[3750,6],"cool":[120000,120,30000,24],"plug":[105000,84]},
     {"oil":[6500,12],"oilSevere":[3000,6],"cool":[120000,120,30000,24],"rotate":[6500,12]},
     {"oil":[7500,12],"oilSevere":[3750,6],"cool":[120000,120,30000,24],"rotate":[7500,12],"plug":[100000,120]},
     {"oil":[3000,6,5000,6],"oilSevere":[3000,3],"cool":[120000,120,30000,24],"rotate":[7500,12]},
     {"oil":[7500,12],"oilSevere":[3750,6],"cool":[120000,120,30000,24],"rotate":[7500,0]},
     {"oil":[6000,12],"oilSevere":[3000,6],"cool":[120000,120,30000,24],"plug":[45000,36]},
     {"oil":[7500,12],"oilSevere":[3750,6],"cool":[120000,120,30000,24]},
     {"oil":[7500,12],"oilSevere":[3750,6],"cool":[120000,60,25000,24],"rotate":[7500,0]},
     {"oil":[6500,12],"oilSevere":[3000,6],"cool":[120000,60,25000,24],"rotate":[7500,0]},
     {"oil":[6000,0],"oilSevere":[3100,0],"rotate":[6000,0]},
     {"oil":[7500,12],"oilSevere":[3750,6],"cool":[120000,120,30000,24],"rotate":[7500,0],"plug":[100000,120]},
     {"oil":[7500,12],"oilSevere":[3750,6],"cool":[120000,120,30000,24],"plug":[97500,0]},
     {"oil":[7500,12]},
     {"oil":[6500,12],"rotate":[6500,12]},
     {"cool":[120000,120,30000,24],"rotate":[7500,0]},
     {"rotate":[3750,6]},
     {"rotate":[6500,6],"coolEV":[120000,0,30000,0]},
     {"rotate":[7500,0]},
     {"oil":[6000,12],"cool":[120000,120,30000,24]}];
    const alternate=/Turbo/i.test(engine);
    const id=book[2]!==undefined&&alternate?book[2]:book[1];
    const note="Selected services from an archived copy of Kia’s owner’s manual. Match your driving conditions and oil grade to the manual. Follow the severe-use schedule where it applies. Only rotate tires between compatible positions.|以下保養項目來自第三方存檔的 Kia 原廠手冊。請核對行車環境及機油規格，符合嚴苛條件時按相應週期保養。輪胎只能在相容的位置之間換位。|以下保养项目来自第三方存档的 Kia 原厂手册。请核对行车环境及机油规格，符合严苛条件时按相应周期保养。轮胎只能在相容的位置之间换位。|기아 사용설명서 보관본에서 일부 정비 항목을 발췌했습니다. 주행 조건과 오일 등급을 사용설명서와 대조하고 해당되는 경우 가혹 조건 정비표를 따르세요. 타이어는 서로 맞는 위치끼리만 교환하세요.";
    return found(profiles[id],book[0],"specific",note);
   }
  }

  // Additional manufacturer tables. Resolve the exact catalogue model and engine.
  if((b==="Hyundai"||b==="Genesis")&&(us||ca)&&kind!=="Diesel"){
   const book={
    "CA2016VELOSTER":[0,{"1.6 L · 4 cyl":0}],
    "CA2013SANTA FE SPORT":[1,{"2.0 L · 4 cyl":1,"2.4 L · 4 cyl":2}],
    "CA2013SANTA FE SPORT 4WD":[1,{"2.0 L · 4 cyl":1,"2.4 L · 4 cyl":2}],
    "CA2016VELOSTER TURBO":[0,{"1.6 L · 4 cyl · Turbo":0}],
    "CA2023SONATA HYBRID":[2,{"2.0 L · 4 cyl · HEV":3}],
    "CA2021IONIQ ELECTRIC":[3,{"BEV · 100 kW":4}],
    "CA2022KONA AWD":[4,{"1.6 L · 4 cyl":3,"2.0 L · 4 cyl":3}],
    "CA2022SANTA FE HYBRID":[5,{"1.6 L · 4 cyl · HEV":3}],
    "CA2021VELOSTER N":[6,{"2.0 L · 4 cyl":5}],
    "CA2021VENUE":[7,{"1.6 L · 4 cyl":3}],
    "CA2022KONA":[4,{"1.6 L · 4 cyl":3,"2.0 L · 4 cyl":3}],
    "CA2022SANTA FE PLUG-IN HYBRID":[5,{"1.6 L · 4 cyl · PHEV · 67 kW":3}],
    "CA2024SANTA FE AWD":[8,{"2.5 L · 4 cyl":3}],
    "CA2026SANTA FE AWD":[9,{"2.5 L · 4 cyl":3}],
    "CA2025SONATA":[10,{"2.5 L · 4 cyl":3}],
    "CA2025IONIQ 5 LONG RANGE":[11,{"BEV · 168 kW":6}],
    "CA2024KONA ELECTRIC LONG RANGE":[12,{"BEV · 150 kW":6}],
    "CA2024SANTA FE AWD XRT":[8,{"2.5 L · 4 cyl":3}],
    "CA2025IONIQ 5 LONG RANGE AWD (19\" WHEELS)":[11,{"BEV · 239 kW":6}],
    "CA2025IONIQ 5 LONG RANGE AWD (20\" WHEELS)":[11,{"BEV · 239 kW":6}],
    "CA2025IONIQ 5 LONG RANGE AWD XRT":[11,{"BEV · 239 kW":6}],
    "CA2025IONIQ 5 STANDARD RANGE":[11,{"BEV · 125 kW":6}],
    "CA2025SONATA AWD":[10,{"2.5 L · 4 cyl":3}],
    "CA2026SANTA FE AWD XRT":[9,{"2.5 L · 4 cyl":3}],
    "US2006ACCENT":[13,{"1.6 L · 4 cyl":7}],
    "US2007ACCENT":[14,{"1.6 L · 4 cyl":7}],
    "US2009ELANTRA":[15,{"2.0 L · 4 cyl":8}],
    "US2009ELANTRA TOURING":[16,{"2.0 L · 4 cyl":8}],
    "US2010GENESIS":[17,{"3.8 L · 6 cyl":8,"4.6 L · 8 cyl":8}],
    "US2010VERACRUZ 2WD":[18,{"3.8 L · 6 cyl":8}],
    "US2012VERACRUZ 2WD":[19,{"3.8 L · 6 cyl":9}],
    "US2010VERACRUZ 4WD":[18,{"3.8 L · 6 cyl":8}],
    "US2012VERACRUZ 4WD":[19,{"3.8 L · 6 cyl":9}],
    "US2012AZERA":[20,{"3.3 L · 6 cyl":8}],
    "US2012EQUUS":[21,{"5.0 L · 8 cyl":8}],
    "US2015EQUUS":[22,{"5.0 L · 8 cyl":8}],
    "US2013SANTA FE 2WD":[23,{"3.3 L · 6 cyl":8}],
    "US2013SANTA FE 4WD":[23,{"3.3 L · 6 cyl":8}],
    "US2013VELOSTER":[24,{"1.6 L · 4 cyl · Turbo":10}],
    "US2014VELOSTER":[25,{"1.6 L · 4 cyl · Turbo":10}],
    "US2015VELOSTER":[26,{"1.6 L · 4 cyl · Turbo":10}],
    "US2017VELOSTER":[27,{"1.6 L · 4 cyl · Turbo":10}],
    "US2014SONATA":[28,{"2.4 L · 4 cyl":8}],
    "US2019IONIQ PLUG-IN HYBRID":[29,{"1.6 L · 4 cyl · PHEV":11}],
    "US2019NEXO":[30,{"FCEV":12}],
    "US2020NEXO":[31,{"FCEV":12}],
    "US2023NEXO":[32,{"FCEV":12}],
    "US2024NEXO":[33,{"FCEV":12}],
    "US2019NEXO BLUE":[30,{"FCEV":12}],
    "US2020NEXO BLUE":[31,{"FCEV":12}],
    "US2023NEXO BLUE":[32,{"FCEV":12}],
    "US2024NEXO BLUE":[33,{"FCEV":12}],
    "US2020VELOSTER N":[34,{"2.0 L · 4 cyl · Turbo":13}],
    "US2020IONIQ ELECTRIC":[35,{"BEV · 100 kW AC PMSM":14}],
    "US2021SANTA FE HYBRID":[36,{"1.6 L · 4 cyl · Turbo · HEV":15}],
    "US2021SANTA FE HYBRID BLUE":[36,{"1.6 L · 4 cyl · Turbo · HEV":15}],
    "US2021SONATA":[37,{"2.5 L · 4 cyl · Turbo":16}],
    "US2021VENUE":[38,{"1.6 L · 4 cyl":16}],
    "US2022ELANTRA N":[39,{"2.0 L · 4 cyl · Turbo":13}],
    "US2023ELANTRA N":[40,{"2.0 L · 4 cyl · Turbo":13}],
    "US2022KONA N":[41,{"2.0 L · 4 cyl · Turbo":13}],
    "US2023KONA N":[42,{"2.0 L · 4 cyl · Turbo":13}],
    "US2026ELANTRA HYBRID":[43,{"1.6 L · 4 cyl · HEV":16}],
    "US2026ELANTRA HYBRID BLUE":[43,{"1.6 L · 4 cyl · HEV":16}],
    "US2024IONIQ 6 LONG RANGE RWD (18 INCH WHEELS)":[44,{"BEV · 168 kW PMSM":16}],
    "US2024IONIQ 6 LONG RANGE RWD (20 INCH WHEELS)":[44,{"BEV · 168 kW PMSM":16}],
    "US2024IONIQ 6 STANDARD RANGE RWD":[44,{"BEV · 111 kW PMSM":16}],
    "US2026SANTA CRUZ FWD":[45,{"2.5 L · 4 cyl":17}],
    "US2024IONIQ 5 LONG RANGE AWD":[46,{"BEV · 165 kW PMSM":18}],
    "US2024IONIQ 5 LONG RANGE RWD":[46,{"BEV · 168 kW PMSM":18}],
    "US2024IONIQ 5 STANDARD RANGE RWD":[46,{"BEV · 125 kW PMSM":18}],
    "US2024IONIQ 6 LONG RANGE AWD (18 INCH WHEELS)":[44,{"BEV · 165 kW PMSM":16}],
    "US2024IONIQ 6 LONG RANGE AWD (20 INCH WHEELS)":[44,{"BEV · 165 kW PMSM":16}],
    "US2024SANTA FE HYBRID AWD":[47,{"1.6 L · 4 cyl · Turbo · HEV":16}],
    "US2025SANTA FE HYBRID AWD":[48,{"1.6 L · 4 cyl · Turbo · HEV":15}],
    "US2026SANTA FE HYBRID AWD":[49,{"1.6 L · 4 cyl · Turbo · HEV":16}],
    "US2024SANTA FE HYBRID FWD":[47,{"1.6 L · 4 cyl · Turbo · HEV":16}],
    "US2025SANTA FE HYBRID FWD":[48,{"1.6 L · 4 cyl · Turbo · HEV":15}],
    "US2026SANTA FE HYBRID FWD":[49,{"1.6 L · 4 cyl · Turbo · HEV":16}],
    "US2027SONATA AWD":[50,{"2.5 L · 4 cyl":15}],
    "US2027SONATA FWD":[50,{"2.5 L · 4 cyl":15,"2.5 L · 4 cyl · Turbo":15}],
    "US2025TUCSON AWD":[51,{"2.5 L · 4 cyl":15}],
    "US2026TUCSON AWD":[52,{"2.5 L · 4 cyl":15}],
    "US2025TUCSON FWD":[51,{"2.5 L · 4 cyl":15}],
    "US2026TUCSON FWD":[52,{"2.5 L · 4 cyl":15}],
    "US2025GV70 AWD":[53,{"2.5 L · 4 cyl · Turbo":15,"3.5 L · 6 cyl · Turbo":15}],
    "US2026G90 AWD":[54,{"3.5 L · 6 cyl · Turbo":15}],
    "US2026G90 MHEV":[54,{"3.5 L · 6 cyl · Turbo · HEV":15}],
    "US2026PALISADE AWD":[55,{"3.5 L · 6 cyl":17}],
    "US2026PALISADE FWD":[55,{"3.5 L · 6 cyl":17}],
    "US2026PALISADE XRT PRO":[55,{"3.5 L · 6 cyl":17}],
    "US2026SANTA CRUZ AWD NX4 OB 2.5 AWD 8AT":[45,{"2.5 L · 4 cyl":17}],
    "US2026SANTA CRUZ AWD NX4 OB 2.5T AWD 8AT":[45,{"2.5 L · 4 cyl · Turbo":17}],
    "US2026SANTA CRUZ XRT AWD":[45,{"2.5 L · 4 cyl · Turbo":17}],
    "US2026SANTA FE AWD":[56,{"2.5 L · 4 cyl · Turbo":15}],
    "US2027SANTA FE AWD":[57,{"2.5 L · 4 cyl · Turbo":15}],
    "US2026SANTA FE AWD XRT":[56,{"2.5 L · 4 cyl · Turbo":15}],
    "US2027SANTA FE AWD XRT":[57,{"2.5 L · 4 cyl · Turbo":15}],
    "US2026SANTA FE FWD":[56,{"2.5 L · 4 cyl · Turbo":15}],
    "US2027SANTA FE FWD":[57,{"2.5 L · 4 cyl · Turbo":15}],
    "US2027SONATA FWD W/STOP-START":[50,{"2.5 L · 4 cyl":15}]
   }[c+y+s],id=book?.[1][engine];
   if(id!==undefined){
    const plans=[
    {"rotate":[12000,6]},
    {"visit":[12000,6],"oil":[5000,6,8000,6]},
    {"visit":[12000,6],"oil":[12000,12]},
    {"oil":[8000,6]},
    {"visit":[12000,6]},
    {"oil":[10000,12]},
    {"visit":[12000,12]},
    {"oil":[7500,6]},
    {"oil":[7500,12]},
    {"oil":[7500,12],"oilSevere":[3750,6]},
    {"rotate":[7500,6]},
    {"visit":[7500,12]},
    {"visit":[6000,12]},
    {"oil":[6000,12]},
    {"rotate":[5000,0]},
    {"oil":[8000,12]},
    {"visit":[8000,12]},
    {"rotate":[8000,12]},
    {"visit":[8000,12],"rotate":[8000,0]}
    ],sources=[
    "https://manuals.plus/m/74658ae7c6ff36778137c0571392528ddeee8a6b609716a7fff9de8c64373740",
    "https://www.hyundaicanada.com/-/media/hyundai/feature/ownerssection/manuals/english/2013/santa-fe/an-can-eng-7.pdf",
    "https://device.report/m/4a97685342cf945092b972c29ec00af2af0d97c68f44c63233615986ae95781f",
    "https://manuals.plus/m/e0c4c9866a0028d3234e2226ec1b6acbeb065e2aae3780afbbc8f5e6fbebb38e",
    "https://manuals.plus/m/7ac25de6ac6a583c81f0464a7d7b147b4d35b357a62ce95cb43bd4a7742f8404",
    "https://www.carmanualsonline.info/hyundai-santa-fe-hybrid-2022-owners-manual/?srch=service+schedule",
    "https://manuals.plus/m/0176b93a936260d1a92204ce1e06453405c5706d4903079e5de82d2c7c3d45ab",
    "https://device.report/m/58e8876eb705eaa9c2e49cd5b7e60d73a5ec57f0290578f83d996dbd1b1422e1",
    "https://device.report/m/7f00ed55baae0f5bc4feb36bd7355f57cdabfa658444749bb4a35f7089b26643",
    "https://device.report/m/800c7bea44d3a4d0e2b9340260382656bba5052d5e31ad6fa9cfee1d4d872b73",
    "https://device.report/m/81185896e3c4e4239befcd7445313f863c3c7e2e6a117b23e4697020381fe9de",
    "https://www.scribd.com/document/1007775889/2025-IONIQ-5-Owners-Manual-En",
    "https://device.report/m/46d9fdd5d0cf1d91138585d420d63aff7ff60f752a312fba7cf8ed8f3abe85a5",
    "https://manuals.plus/m/289deea69084cb3d6443b2b13e5688a3457a8f7d1c19c40065f9ef6bedaeed3d",
    "https://media.manuals.plus/m/f922ca71f7cecb0aa0f74c0affdba4b532f8dc01e3f0c4f63f417c4e4eb0458b",
    "https://manualzz.com/doc/60197752/hyundai-elantra-2009-owner-s-manual",
    "https://manualzz.com/doc/33701084/hyundai-elantra-touring-car-owner-s-manual",
    "https://www.manualslib.com/manual/1191691/Hyundai-2010-Genesis.html",
    "https://manuals.plus/m/3be961440df850e5f9614fcc1e786ac8697f53884a97cf0d0ca51aaa3e71d886",
    "https://device.report/m/5fa761d1080e4066418a3a92219f21d72236949985b1777656f9d2feb505627b",
    "https://manualzz.com/doc/53858021/hyundai-2012-azera-owner-manual",
    "https://www.manualslib.com/manual/1542395/Hyundai-Equus-2012.html?page=326",
    "https://manualzz.com/doc/22849212/hyundai-equus-2015-owner-s-manual?lang=de",
    "https://www.scribd.com/document/1069182233/Hyundai-2013-Santa-Fe",
    "https://www.carmanualsonline.info/hyundai-veloster-2013-owners-manual/4/?srch=service",
    "https://www.dezosmanuals.com/wp-content/uploads/2021/07/2014-Hyundai-Veloster-OM.pdf#page=300",
    "https://www.dezosmanuals.com/wp-content/uploads/2021/07/2015-Hyundai-Veloster-OM.pdf#page=297",
    "https://www.dezosmanuals.com/wp-content/uploads/2021/07/2017-Hyundai-Veloster-OM.pdf#page=325",
    "https://manuals.plus/m/cd4daa72c7a6991915e898607609d2a7152b4d92b81e0397cb779a16be4d541f",
    "https://device.report/m/f2be8bab65c16e8d777ce1ea47babf3b9b5dda0fb7eaf353e59a5e3e206a3e88",
    "https://manuals.plus/m/a88b80b262d50beac1b9e4caa359a9cc8942aeb4f23e97195574eb7b2c9abe54",
    "https://manuals.plus/m/10683c31ad42b21ea8bdff14f8527040a47606a0eb1a4ed229b0d6c2978660e8",
    "https://manuals.plus/m/3e69b5f0f33ac349c0d80f07e9a6e2b3679ae1cf0b24bf125cd2afc0dbbed378",
    "https://manuals.plus/m/3ea5a55129e30a6647561bdf8b27541d911ad9973e96ae67c9cca208011278f3",
    "https://www.manualslib.com/manual/2116151/Hyundai-Veloster-N-2020.html",
    "https://carmanuals2.com/hyundai/ioniq-electric-2020-owner-s-manual-115080",
    "https://www.carmanualsonline.info/hyundai-santa-fe-hybrid-2021-owners-manual/?srch=recommended+oil",
    "https://dezosmanuals.com/wp-content/uploads/2021/07/2021-Hyundai-Sonata-N-Line-OM.pdf#page=510",
    "https://manuals.plus/m/3181b884ef6b31ad7502a3de419c7463114da618612672a06f818efe5e9120cf",
    "https://www.carmanualsonline.info/amp/hyundai-elantra-n-2022-owners-manual/43",
    "https://manuals.plus/m/9155720f80e5e6f2da2df51e5a0bf74568d093c36dad8cb3b2f53ec4a419fa43",
    "https://manuals.plus/m/35f40e2854eebf189d1a9c586fbba7ce4d92646894ecdc2d9a2c9555088a1939",
    "https://manuals.plus/m/49685a32fd3defe4a29a42909abfb5273a677cb45a972c349af3b10faf743583",
    "https://ownersman.com/manuals/5ddd3520-8954-11f0-854f-55153530f892/download#page=475",
    "https://manuals.plus/m/99f62eef70e67ca034ef0f06a0e05253be4276a11350ca1a301969ab66955578",
    "https://carmanuals2.com/hyundai/santa-cruz-2026-owner-s-manual-141453",
    "https://manuals.plus/m/799569ad87d1011151f06f106aa1864f91dc86e42af79bc25266fa24b756669a_optim.pdf#page=610",
    "https://manuals.plus/m/6b4aaf4925e4d099a7b0a2246a9a164c06a9d6dd9881b692a6f3de5c34edafc4_optim.pdf#page=578",
    "https://manualzz.com/doc/79638216/hyundai-santa-fe-hybrid-2025-owner-manual",
    "https://manualzz.com/doc/86736491/hyundai-santa-fe-hybrid-2026-owner-manual",
    "https://manuals.plus/m/724878d97480a11ac887dffb10ae01fe4deeac9a02a91c0b04342a769bd8b081",
    "https://manualzz.com/doc/77914781/hyundai-tucson-2025-owner-manual",
    "https://manualzz.com/doc/87128656/hyundai-tucson-2026-owner-manual",
    "https://ownersman.com/manuals/819ef8a0-f646-11ee-8ad7-8da1e790eff7/download#page=578",
    "https://manuals.plus/m/e437a1d4be176c0377c67e36d1e5be5721a58175bb18cb0250ad46efa60efaa4",
    "https://manualzz.com/doc/86736489/hyundai-palisade-2026-owner-manual",
    "https://manualzz.com/doc/86736490/hyundai-santa-fe-2026-owner-manual",
    "https://device.report/m/8a49053de9ae1f0d05c12b3c7911c7bafd8550669bdd3f1f8d2227fe88422b01"
    ];
    return found(plans[id],sources[book[0]],"specific",ev?"Selected scheduled items. Check the manual for your coolant type and tire configuration.|以下僅列部分保養項目。請按手冊核對冷卻液種類與輪胎配置。|以下仅列部分保养项目。请按手册核对冷却液种类与轮胎配置。|정기 정비 항목 중 일부입니다. 사용설명서에서 냉각수 종류와 타이어 규격 및 배치를 확인하세요.":"Selected intervals from the owner’s manual or quick reference guide. Follow earlier reminders, the specified oil grade and the severe-use schedule when applicable. Check the manual for any time limit omitted in the quick guide.|以下週期摘自車主手冊或快速指南。請依較早的提示、指定機油等級及適用的嚴苛使用週期保養。若快速指南未列時間限制，請查閱手冊。|以下周期摘自车主手册或快速指南。请依较早的提示、指定机油等级及适用的严苛使用周期保养。若快速指南未列时间限制，请查阅手册。|사용설명서 또는 간편 안내서에서 일부 정비 주기를 발췌했습니다. 알림이 더 일찍 뜨면 그에 따르고 지정된 오일 등급을 사용하세요. 가혹 조건에 해당하면 해당 정비표를 따르세요. 간편 안내서에 없는 기간 기준은 사용설명서에서 확인하세요.");
   }
  }

  // U.S. workshop archive. Exact year, model, named drive layout and engine.
  if(us&&b==="Kia"&&y>=2005&&y<=2013&&!kind&&!/Turbo|Hybrid/i.test(engine)){
   const books={"2005 Optima 2.7":["Optima V6-2.7L",0,0,0,0],
    "2007 Rio 1.6":["Rio L4-1.6L",6,0,0,1],
    "2007 Rondo 2.4":["Rondo L4-2.4L",6,0,0,0],
    "2007 Sedona 3.8":["Sedona V6-3.8L",6,0,0,0],
    "2007 Spectra 2.0":["Spectra L4-2.0L",6,0,0,0],
    "2007 Sportage 2WD 2.7":["Sportage 2WD V6-2.7L",6,0,0,0],
    "2008 Optima 2.7":["Optima V6-2.7L",6,1,0,0],
    "2008 Rio 1.6":["Rio L4-1.6L",6,0,0,0],
    "2008 Rondo 2.7":["Rondo V6-2.7L",6,0,0,0],
    "2008 Sorento 2WD 3.3":["Sorento 2WD V6-3.3L",6,0,0,0],
    "2008 Spectra 2.0":["Spectra L4-2.0L",6,0,0,0],
    "2008 Sportage 4WD 2.0":["Sportage 4WD L4-2.0L",6,0,0,0],
    "2009 Amanti 3.8":["Amanti V6-3.8L",6,0,0,0],
    "2009 Borrego 2WD 3.8":["Borrego 2WD V6-3.8L",0,0,0,0],
    "2009 Optima 2.7":["Optima V6-2.7L",12,0,0,0],
    "2009 Rio 1.6":["Rio L4-1.6L",6,0,0,0],
    "2009 Rondo 2.7":["Rondo V6-2.7L",6,0,0,1],
    "2009 Sportage 2WD 2.7":["Sportage 2WD V6-2.7L",6,0,0,0],
    "2010 Rondo 2.4":["Rondo L4-2.4L",0,0,0,1],
    "2011 Optima 2.4":["Optima L4-2.4L",12,1,1,0],
    "2011 Soul 1.6":["Soul L4-1.6L",6,1,1,0],
    "2011 Sportage 4WD 2.4":["Sportage 4WD L4-2.4L",12,0,0,0],
    "2012 Forte 2.0":["Forte L4-2.0L",6,1,1,0],
    "2012 Forte 2.4":["Forte L4-2.4L",6,0,1,0],
    "2012 Soul 2.0":["Soul L4-2.0L",6,1,0,0],
    "2012 Sportage 4WD 2.4":["Sportage 4WD L4-2.4L",12,1,0,0],
    "2013 Rio 1.6":["Rio L4-1.6L",6,1,1,0],
    "2013 Soul 2.0":["Soul L4-2.0L",6,1,1,0],
    "2013 Sportage 2WD 2.4":["Sportage 2WD L4-2.4L",12,1,0,0]};
   const family=model.replace(/ (?:Koup|5|ECO dynamics|Eco|Eco dynamics)$/i,"");
   const book=books[y+" "+family+" "+engine.split(" ")[0]];
   if(book){
    const [name,rotation,cabin,severe,pair]=book;
    const base="https://charm.li/Kia/"+y+"/"+encodeURIComponent(name)+"/Repair%20and%20Diagnosis/Maintenance/Service%20Intervals/";
    const link=(mi,km,mode="Normal")=>base+mode+"%20Service/"+mi+"%20MI%20or%20"+km+"%20KM/";
    const sources=pair?[link(15000,24000),link(22500,36000)]:[link(7500,12000)];
    const rules={oil:[7500,y===2005?12:6]};
    if(rotation)rules.rotate=[7500,rotation];
    if(cabin){rules.cabin=[15000,12];sources.push(link(15000,24000));}
    if(severe){rules.oilSevere=[3750,6];sources.push(link(3750,6000,"Severe"));}
    sources.push(guide);
    const note="Selected U.S. workshop schedule entries from the Operation CHARM archive. Check the original owner’s manual for severe driving and equipment differences.|資料節錄自 Operation CHARM 存檔的美國維修手冊。請查閱原廠車主手冊，核對嚴苛駕駛條件和配備差異。|资料节录自 Operation CHARM 存档的美国维修手册。请查阅原厂车主手册，核对严苛驾驶条件和配备差异。|Operation CHARM 자료실의 미국 정비 지침서에서 일부 항목을 발췌했습니다. 가혹 조건 및 장비별 차이는 차량 사용설명서 원본을 확인하세요.";
    return found(rules,sources[0],"specific",note,{sources});
   }
  }


  // Kia owner manuals, additional Canadian and U.S. manuals. Distinguish market, powertrain and model year.
  if((ca||us)&&b==="Kia"&&kind!=="Diesel"&&kind!=="FCEV"){
   const family=model.split(" ")[0],type=/Plug-in/i.test(model)?"P":/Hybrid|^Niro(?: FE| Touring)?$/i.test(model)?"H":ev?"E":"";
   const books={"CABorrego2010":["https://manuals.plus/m/515956cabdcf7658d29e8f2784c060d92c147b087ce1d6da08826719913de956",0],
    "CASorento2018":["https://manuals.plus/m/ac4f592b4fcbe8275e4748279ffa078c01b8770424f50c17ae389ca2b4f8c806",1],
    "CAOptima2018":["https://manuals.plus/m/3d3423ac992afec375147d1293581bc684b040fc1e4e9dfe0339975ae47f831d",2,3],
    "CASoulE2018":["https://manuals.plus/m/14e75f8d124e9eb029568239c3326d19d6a2398dea36d9f3fed08792812e9957",4],
    "CASoul2018":["https://manuals.plus/m/f5ec86ff2bfbe834d1130e481fffbaaf032580062faa17c65a4e483ade858fd4",5,6],
    "CAOptima2020":["https://manuals.plus/m/807e3f91f1fbed3a210eeb31c5cba45772e0034b386781d719a3a4b21ab598f8",7],
    "CAOptimaP2020":["https://manuals.plus/m/6433e673dacd33a6d0b96efb72013275f9a296c0024f7b9378f44382589cf393",7],
    "USSportage2020":["https://manuals.plus/m/9ef406396ead126671f49ae01afc41b32be60650adbbfd6c1971381274a9259b",8,9],
    "CASportage2021":["https://manuals.plus/m/c5c7a22a85f66303027ddaacd3f91a603982db2825194509a10da9da8443d4fe",10,11],
    "USSorento2014":["https://manuals.plus/m/0be3d5627841840da8b205fb3b2b42c48179e591f4ac6416fd07765916c468b6",12],
    "CASpectra2007":["https://manuals.plus/m/25fd6ef9356060898f268125bc199b6eda99d18f866fd9b1cbc4f1b94a02e969",13],
    "CASpectra2009":["https://manuals.plus/m/fd8dbbee0767893d42e60c3f6f87c03a1920e8b62a158c27502a983553b971c7",13],
    "CARio2010":["https://manuals.plus/m/98803b7d8bdf61b2d4d348196f3fe24a35fbf328821a7203cbb521afbb85226d",14],
    "CARio2011":["https://manuals.plus/m/4293198edebdf8667cfd16dbfab141628f9b613fb62f1033cbba550ecdd62c58",14],
    "USOptima2017":["https://manuals.plus/m/e9133280aa7f7c1b56e655ac94dbc53f907d0b0f39cb1b6633dd2fa6a5ae28a7",15,16],
    "USSorento2015":["https://manuals.plus/m/1d6b537566a69a056594d71663ea2a946ebabad06ba411350c1b2ff96cd52700",12],
    "CASportage2019":["https://manuals.plus/m/678ab9c79664e02e7a03c88d6c462754d5c85fbce05a19b87033fc92a2322516",17,18],
    "CARio2021":["https://manuals.plus/m/312aae655ccdbf2b6bda0cc7bef9c252178087c712860aecfe8d1636d16f9a53",7],
    "CAOptima2014":["https://manuals.plus/m/86287cddf16d8bb45cfaea5010efadf6661fd219e8666dc53f0ad0d674c9bce9",19,20],
    "CACadenza2017":["https://manuals.plus/m/a0fc6395c00026a5f86ad634f4ee73c421963d87d53cea3fa061b515ba2f6605",10],
    "CACadenza2018":["https://manuals.plus/m/24dd234b1b6d59818b1dac420a406236fab83c11882be09dd2eea1e5f7a90e6e",10],
    "CAMagentis2009":["https://www.manualzz.com/doc/11230910/kia-magentis-2009-owner-s-manual?lang=el",0],
    "CAMagentis2010":["https://www.manualzz.com/doc/9053715/kia-magentis-2010-owner-s-manual",0],
    "CABorrego2009":["https://www.manualzz.com/doc/6602221/kia-borrego-2009-owner-s-manual",14],
    "CARio2009":["https://www.manualzz.com/doc/14081556/kia-2009-rio-owner-manual?lang=ml",14],
    "CASoulE2015":["https://www.carmanualsonline.info/kia-soul-ev-2015-2-g-owner-s-manual/28",21],
    "CASoulE2016":["https://www.carmanualsonline.info/kia-soul-ev-2016-2-g-owner-s-manual/39",21],
    "CAK9002015":["https://www.carmanualsonline.info/kia-k900-2015-1-g-owner-s-manual/43",22],
    "CARio2017":["https://www.carmanualsonline.info/kia-rio-2017-owners-manual/35",23],
    "CASoul2019":["https://www.carmanualsonline.info/kia-soul-2019-owners-manual/46",24]};
   const book=books[c+family+type+y];
   if(book){
    const profiles=[{"oil":[8000,4],"rotate":[12000,0]},
     {"cool":[100000,60,48000,24],"rotate":[12000,0]},
     {"oil":[12000,12],"oilSevere":[6000,6],"cool":[200000,60,40000,24],"rotate":[12000,0]},
     {"oil":[10000,12],"oilSevere":[5000,6],"cool":[200000,60,40000,24],"rotate":[12000,0]},
     {"coolEV":[192000,0,48000,0],"rotate":[6000,6]},
     {"oil":[12000,12],"oilSevere":[6000,6],"cool":[192000,120,48000,24],"rotate":[10000,12]},
     {"oil":[10000,12],"oilSevere":[5000,6],"cool":[192000,120,48000,24],"rotate":[10000,12]},
     {"oil":[12000,12],"oilSevere":[6000,6],"cool":[192000,120,48000,24],"rotate":[12000,0],"plug":[156000,0]},
     {"oil":[7500,12],"oilSevere":[3750,6],"cool":[120000,120,30000,24]},
     {"oil":[6000,12],"oilSevere":[3000,6],"plug":[45000,36]},
     {"oil":[12000,12],"oilSevere":[6000,6],"cool":[192000,120,48000,24],"rotate":[12000,0]},
     {"oil":[10000,12],"oilSevere":[5000,6],"plug":[72000,36],"cool":[200000,120,50000,24],"rotate":[10000,0]},
     {"oil":[7500,12],"oilSevere":[3750,6],"cool":[60000,60,30000,24],"rotate":[7500,0]},
     {"oil":[6000,6],"rotate":[12000,0]},
     {"rotate":[12000,0]},
     {"oil":[7500,12],"oilSevere":[3750,6],"cool":[120000,120,30000,24],"rotate":[7500,0]},
     {"oil":[6500,6],"oilSevere":[3000,3],"cool":[120000,120,30000,24],"rotate":[7500,0]},
     {"oil":[12000,12],"oilSevere":[6000,6],"rotate":[12000,0]},
     {"oil":[10000,12],"oilSevere":[5000,6],"plug":[70000,0],"rotate":[10000,0],"cool":[200000,120,50000,24]},
     {"oil":[12000,12],"oilSevere":[6000,6],"cool":[192000,120,48000,24]},
     {"oil":[5000,6,8000,6],"oilSevere":[5000,3],"cool":[192000,120,48000,24]},
     {"rotate":[6000,6],"cabin":[12000,6]},
     {"oil":[12000,12],"rotate":[12000,6]},
     {"oil":[12000,6],"rotate":[12000,6]},
     {"rotate":[10000,12],"cool":[192000,120,48000,24]}];
    const alternate=family==="Soul"?r.gear==="AM7"||/Turbo/i.test(engine):family==="Optima"?[1.6,2].includes(parseFloat(engine)):parseFloat(engine)===2;
    const id=book[2]!==undefined&&alternate?book[2]:book[1];
    const note="Selected services from an archived copy of Kia’s owner’s manual. Match your driving conditions and oil grade to the manual. Follow the severe-use schedule where it applies. Only rotate tires between compatible positions.|以下保養項目來自第三方存檔的 Kia 原廠手冊。請核對行車環境及機油規格，符合嚴苛條件時按相應週期保養。輪胎只能在相容的位置之間換位。|以下保养项目来自第三方存档的 Kia 原厂手册。请核对行车环境及机油规格，符合严苛条件时按相应周期保养。轮胎只能在相容的位置之间换位。|기아 사용설명서 보관본에서 일부 정비 항목을 발췌했습니다. 주행 조건과 오일 등급을 사용설명서와 대조하고 해당되는 경우 가혹 조건 정비표를 따르세요. 타이어는 서로 맞는 위치끼리만 교환하세요.";
    return found(profiles[id],book[0],"specific",note);
   }
  }

  if(us&&b==="Kia"&&ev&&/^EV3 /.test(model)&&y===2027)
   return found({rotate:[8000,0],cabin:[16000,0],brakeFluid:[48000,0]},"https://dealervideos.kia.com/ffg/guide/2027/2027_ev3_ffg.pdf#page=145","specific","Kia’s US EV3 quick guide lists these normal-use services through 64,000 miles. For later visits, follow the owner’s manual.|Kia 美國 EV3 快速指南列出 64,000 英里內的正常使用保養項目。之後請按車主手冊保養。|Kia 美国 EV3 快速指南列出 64,000 英里内的正常使用保养项目。之后请按车主手册保养。|기아 미국 EV3 간편 안내서에 나온 64,000마일까지의 일반 주행 정비 항목입니다. 이후 정비는 사용설명서를 따르세요.");

  // Additional manufacturer tables. Resolve the exact catalogue model and engine.
  if((b==="Hyundai"||b==="Genesis")&&(us||ca)&&kind!=="Diesel"){
   const book={
    "CA2014ACCENT":[0,{"1.6 L · 4 cyl":0}],
    "CA2014SANTA FE":[1,{"3.3 L · 6 cyl":0}],
    "CA2014SANTA FE 4WD":[1,{"3.3 L · 6 cyl":0}],
    "CA2017SONATA PLUG-IN HYBRID":[2,{"2.0 L · 4 cyl · PHEV · 50 kW":1}],
    "CA2017SONATA HYBRID":[2,{"2.0 L · 4 cyl · HEV":1}],
    "CA2017SONATA HYBRID SE":[2,{"2.0 L · 4 cyl · HEV":1}],
    "CA2022ELANTRA":[3,{"1.6 L · 4 cyl":2,"2.0 L · 4 cyl":2}],
    "CA2022ELANTRA (ISG)":[3,{"2.0 L · 4 cyl":2}],
    "CA2023TUCSON":[4,{"2.5 L · 4 cyl":3}],
    "CA2023TUCSON AWD":[4,{"2.5 L · 4 cyl":3}],
    "CA2025KONA ELECTRIC (17\" WHEELS)":[5,{"BEV · 150 kW":4}],
    "CA2025KONA ELECTRIC (19\" WHEELS)":[5,{"BEV · 150 kW":4}],
    "US2010ELANTRA TOURING":[6,{"2.0 L · 4 cyl":5}],
    "US2012ELANTRA TOURING":[7,{"2.0 L · 4 cyl":6}],
    "US2012GENESIS COUPE":[8,{"2.0 L · 4 cyl · Turbo":7,"3.8 L · 6 cyl":6}],
    "US2014SONATA":[9,{"2.0 L · 4 cyl · Turbo":8}],
    "US2015TUCSON FUEL CELL":[10,{"FCEV":9}],
    "US2017SONATA HYBRID":[11,{"2.0 L · 4 cyl · HEV":6}],
    "US2017SONATA HYBRID SE":[11,{"2.0 L · 4 cyl · HEV":6}],
    "US2018TUCSON AWD":[12,{"1.6 L · 4 cyl · Turbo":10,"2.0 L · 4 cyl":11,"2.4 L · 4 cyl":11}],
    "US2018TUCSON FWD":[12,{"1.6 L · 4 cyl · Turbo":10,"2.0 L · 4 cyl":11,"2.4 L · 4 cyl":11}],
    "US2024TUCSON PLUG-IN HYBRID":[13,{"1.6 L · 4 cyl · Turbo · PHEV":12}],
    "US2026KONA AWD":[14,{"2.0 L · 4 cyl":13}],
    "US2026KONA FWD":[14,{"2.0 L · 4 cyl":13}],
    "US2026KONA AWD SX2 1.6T 8AT AWD":[14,{"1.6 L · 4 cyl · Turbo":13}],
    "US2026KONA AWD W/STOP-START":[14,{"2.0 L · 4 cyl":13}],
    "US2026KONA FWD SX2 1.6T 8AT FWD":[14,{"1.6 L · 4 cyl · Turbo":13}],
    "US2026KONA FWD W/STOP-START":[14,{"2.0 L · 4 cyl":13}],
    "US2026PALISADE HYBRID AWD":[15,{"2.5 L · 4 cyl · Turbo · HEV":14}],
    "US2026PALISADE HYBRID FWD":[15,{"2.5 L · 4 cyl · Turbo · HEV":14}],
    "US2026PALISADE HYBRID FWD BLUE":[15,{"2.5 L · 4 cyl · Turbo · HEV":14}]
   }[c+y+s],id=book?.[1][engine];
   if(id!==undefined){
    const plans=[
    {"oil":[12000,12]},
    {"oil":[6000,6]},
    {"oil":[8000,6]},
    {"visit":[8000,6]},
    {"visit":[12000,12]},
    {"oil":[7500,12],"oilSevere":[3750,6]},
    {"oil":[7500,12]},
    {"oil":[3000,6,4800,6]},
    {"oil":[3000,6,5000,6]},
    {"visit":[6500,6]},
    {"oil":[6000,12],"rotate":[6000,0]},
    {"oil":[7500,12],"rotate":[7500,0]},
    {"oil":[8000,12],"rotate":[8000,0],"brakeFluid":[48000,0],"plug":[48000,0]},
    {"oil":[8000,12]},
    {"oil":[8000,12],"plug":[48000,0]}
    ],sources=[
    "https://www.hyundaicanada.com/-/media/hyundai/feature/ownerssection/manuals/english/2014/accent/rb-cane-7.pdf",
    "https://www.hyundaicanada.com/-/media/hyundai/feature/ownerssection/manuals/english/2014/santa-fe-xl/nc-can-eng-7.pdf",
    "https://www.hyundaicanada.com/-/media/hyundai/feature/ownerssection/manuals/english/2017/service-passport/2017-service-passport-en.pdf",
    "https://manuals.plus/m/a30b220ed2228d3dcd1e59ab32490e07bd3fa67b7b6b067ad5dd8e1f17a9f40f",
    "https://manuals.plus/m/72623d4efc797a14bfc542556193beda178e1a5fabe81fa33802e835450cbada_optim.pdf#page=1",
    "https://device.report/m/0a260ddc6fe629f971e68e77013817e4e4ab6c46b41ca84ce846f3d86eb326c1",
    "https://manualzz.com/doc/2241554/hyundai-elantra-touring-quick-reference-guide",
    "https://manuals.plus/m/fd4c43a0ef1fe60dda68269a70d43dc5dead999d43d191413e37e130302a1595",
    "https://device.report/m/86ae48636c56932c12d36f1daf6a818c2eef632f9edf28f1e4ba4dd93b8ededa",
    "https://manuals.plus/m/cd4daa72c7a6991915e898607609d2a7152b4d92b81e0397cb779a16be4d541f",
    "https://device.report/m/7df16c390afa009fd91c1eaf79bae0cc93a1b86b9b994f07b8b4d83bf8a15fb1",
    "https://manuals.plus/m/1527124213f6e1e98dde1485be857103d384549683cc5d180c08215a97ec1090",
    "https://manualzz.com/doc/53857996/hyundai-2018-tucson-owner-manual",
    "https://carmanuals2.com/hyundai/tucson-plug-in-hybrid-2024-owner-s-manual-123909",
    "https://carmanuals2.com/hyundai/kona-2026-owner-s-manual-134818",
    "https://manuals.plus/m/0146413a2c2092d3904ede83e922087fe5ce722c56a126dce1b051b4ff4cb43a"
    ];
    return found(plans[id],sources[book[0]],"specific",ev?"Selected scheduled items. Check the manual for your coolant type and tire configuration.|以下僅列部分保養項目。請按手冊核對冷卻液種類與輪胎配置。|以下仅列部分保养项目。请按手册核对冷却液种类与轮胎配置。|정기 정비 항목 중 일부입니다. 사용설명서에서 냉각수 종류와 타이어 규격 및 배치를 확인하세요.":"Selected intervals from the owner’s manual or quick reference guide. Follow earlier reminders, the specified oil grade and the severe-use schedule when applicable. Check the manual for any time limit omitted in the quick guide.|以下週期摘自車主手冊或快速指南。請依較早的提示、指定機油等級及適用的嚴苛使用週期保養。若快速指南未列時間限制，請查閱手冊。|以下周期摘自车主手册或快速指南。请依较早的提示、指定机油等级及适用的严苛使用周期保养。若快速指南未列时间限制，请查阅手册。|사용설명서 또는 간편 안내서에서 일부 정비 주기를 발췌했습니다. 알림이 더 일찍 뜨면 그에 따르고 지정된 오일 등급을 사용하세요. 가혹 조건에 해당하면 해당 정비표를 따르세요. 간편 안내서에 없는 기간 기준은 사용설명서에서 확인하세요.");
   }
  }
  if(c==="MX"&&y===2025&&b==="Hyundai"&&kind==="BEV"&&/^IONIQ 5(?: |$)/.test(s)){
   const n=/^IONIQ 5 N\b/.test(s);
   return found(n?{visit:[15000,12]}:{visit:[15000,12],cool:[195000,120,30000,24]},n?"https://www.hyundai.com.mx/resources/images/manual-de-propietario/ioniq5n/manual-de-usuario-ioniq5n.pdf#page=546":"https://www.hyundai.com.mx/resources/images/manual-de-propietario/IONIQ5.pdf#page=620","specific","Selected items from the Mexican EV schedule. Confirm the coolant type in your manual.|以下為墨西哥版電動車的部分保養項目。冷卻液種類請參閱車主手冊。|以下为墨西哥版电动车的部分保养项目。冷却液种类请参阅车主手册。|멕시코 전기차 정비표에서 일부 항목을 발췌했습니다. 사용설명서에서 냉각수 종류를 확인하세요.");
  }

  if(ca&&b==="Hyundai"&&!ev&&!kind){
    const litre=parseFloat(engine);
    if(y===2011&&/^(ACCENT|ELANTRA|TUCSON|GENESIS|VERACRUZ|SANTA FE|EQUUS)\b/.test(s))return found({oil:[6000,6]},"https://www.hyundaicanada.com/-/media/hyundai/feature/ownerssection/manuals/french/2011/servicepassport/2011-service-passport-fr.pdf"+"#page=18","brand","The 2011 Hyundai Canada Service Passport gives this oil and filter interval in its service log. Check the engine-specific manual for your driving conditions.|此機油和濾芯週期來自加拿大現代 2011 年保養手冊的紀錄表。請依引擎及用車條件核對車主手冊。|此机油和滤芯周期来自加拿大现代 2011 年保养手册的记录表。请依发动机及用车条件核对车主手册。|현대자동차 캐나다의 2011년 정비 수첩(Service Passport)에 기재된 엔진 오일과 필터 교환 주기입니다. 엔진별 사용설명서에서 해당 주행 조건을 확인하세요.");
    if(/^TUCSON\b/.test(s)){
      if(y===2013&&[2,2.4].includes(litre))return found({visit:[12000,6],rotate:[12000,6],oilSevere:[6000,6]},"https://www.hyundaicanada.com/-/media/hyundai/feature/ownerssection/manuals/french/2013/tuscon/lm-can-fre-7.pdf"+"#page=8","specific","The scheduled inspections and tire rotation have their own timing. The shorter oil interval is for severe use only.|定期檢查和輪胎換位有各自的保養時限。較短的換油週期只適用於嚴苛使用條件。|定期检查和轮胎换位有各自的保养时限。较短的换油周期只适用于严苛使用条件。|정기 점검과 타이어 위치 교환에는 각각 별도 주기가 있습니다. 엔진 오일 단축 교환 주기는 가혹 조건에만 적용됩니다.");
      if(y===2016&&[1.6,2].includes(litre))return found(litre===1.6?{oil:[5000,6,8000,6],oilSevere:[5000,6],rotate:[12000,6]}:{oil:[12000,6],oilSevere:[6000,6],rotate:[12000,6]},"https://www.hyundaicanada.com/-/media/hyundai/feature/ownerssection/manuals/french/2016/tuscon/tl-can-f-7.pdf"+"#page=10","specific",basic);
      if(y===2021&&[2,2.4].includes(litre))return found({oil:[12000,12],oilSevere:[6000,6],beltCheck:[96000,72,24000,24]},"https://www.hyundaicanada.com/-/media/hyundai/feature/ownerssection/manuals/french/2021/tuscon/tl-can-f-7.pdf"+"#page=8","specific",basic);
      if(y===2025&&litre===2.5)return found({oil:[8000,6],plug:[160000,0],beltCheck:[96000,72,32000,24]},"https://cdn.dealereprocess.org/cdn/servicemanuals/hyundai/ca/2025-tucson.pdf"+"#page=530","specific",basic);
    }
    if(y===2016&&/^SANTA FE(?: ULTIMATE)?(?: AWD)?$/.test(s)&&litre===3.3)return found({oil:[12000,12],oilSevere:[6000,6],plug:[160000,120]},"https://www.hyundaicanada.com/-/media/hyundai/feature/ownerssection/manuals/english/2016/santa-fe-xl/nc-can-eng-7.pdf"+"#page=8","specific","This is the Canadian 3.3 L Santa Fe XL schedule. The Santa Fe Sport has a separate manual.|適用於加拿大版 3.3 公升 Santa Fe XL。Santa Fe Sport 使用另一本手冊。|适用于加拿大版 3.3 升 Santa Fe XL。Santa Fe Sport 使用另一本手册。|캐나다 사양 3.3 L 싼타페 XL의 정비표입니다. 싼타페 스포츠는 별도의 사용설명서를 확인하세요.");
  }


  // Kia owner manuals, additional Dealer eProcess manual archive. Distinguish market, powertrain and model year.
  if((ca||us)&&b==="Kia"&&kind!=="Diesel"&&kind!=="FCEV"){
   const family=model.split(" ")[0],type=/Plug-in/i.test(model)?"P":/Hybrid|^Niro(?: FE| Touring)?$/i.test(model)?"H":ev?"E":"";
   const books={"USSedona2020":["https://cdn.dealereprocess.org/cdn/servicemanuals/kia/2020-sedona.pdf",0],
    "CASoul2017":["https://cdn.dealereprocess.org/cdn/servicemanuals/kia/ca/2017-soul.pdf",1,2],
    "CANiroH2020":["https://cdn.dealereprocess.org/cdn/servicemanuals/kia/ca/2020-niro.pdf",3],
    "CANiroP2020":["https://cdn.dealereprocess.org/cdn/servicemanuals/kia/ca/2020-niro.pdf",3],
    "USNiroH2019":["https://cdn.dealereprocess.org/cdn/servicemanuals/kia/2019-niro.pdf",4],
    "USNiroP2019":["https://cdn.dealereprocess.org/cdn/servicemanuals/kia/2019-niro.pdf",4],
    "USOptima2020":["https://cdn.dealereprocess.org/cdn/servicemanuals/kia/2020-optima.pdf",5,6],
    "USEV6E2025":["https://cdn.dealereprocess.org/cdn/servicemanuals/kia/2025-ev6.pdf",7],
    "USNiroP2020":["https://cdn.dealereprocess.org/cdn/servicemanuals/kia/2020-nirophev.pdf",8],
    "USSorento2019":["https://cdn.dealereprocess.org/cdn/servicemanuals/kia/2019-sorento.pdf",0],
    "USStinger2019":["https://cdn.dealereprocess.org/cdn/servicemanuals/kia/2019-stinger.pdf",9]};
   const book=books[c+family+type+y];
   if(book){
    const profiles=[{"oil":[7500,12],"rotate":[7500,0],"air":[30000,48],"cabin":[7500,12],"plug":[97500,0]},
     {"oil":[12000,12],"rotate":[12000,12]},
     {"oil":[10000,6],"rotate":[12000,12]},
     {"oil":[12000,12],"rotate":[12000,0],"air":[48000,48],"cabin":[12000,12],"plug":[150000,120],"oilSevere":[6000,6]},
     {"oil":[7500,12],"rotate":[7500,0],"air":[30000,48],"cabin":[7500,12],"plug":[100000,120],"oilSevere":[3750,6]},
     {"oil":[7500,12],"rotate":[7500,0],"air":[30000,48],"cabin":[7500,12],"plug":[97500,0],"oilSevere":[3750,6]},
     {"oil":[6000,12],"rotate":[6000,0],"plug":[42000,0],"oilSevere":[3000,6]},
     {"rotate":[8000,0],"cabin":[16000,24],"brakeFluid":[48000,48],"coolEV":[120000,120,24000,24]},
     {"oil":[7500,12],"rotate":[7500,0],"air":[30000,48],"cabin":[7500,12],"plug":[100000,120]},
     {"oil":[6000,12],"cabin":[6000,12],"rotate":[6000,0],"plug":[42000,0]}];
    const alternate=/Turbo/i.test(engine);
    const id=book[2]!==undefined&&alternate?book[2]:book[1];
    const note="Selected services from an archived copy of Kia’s owner’s manual. Match your driving conditions and oil grade to the manual. Follow the severe-use schedule where it applies. Only rotate tires between compatible positions.|以下保養項目來自第三方存檔的 Kia 原廠手冊。請核對行車環境及機油規格，符合嚴苛條件時按相應週期保養。輪胎只能在相容的位置之間換位。|以下保养项目来自第三方存档的 Kia 原厂手册。请核对行车环境及机油规格，符合严苛条件时按相应周期保养。轮胎只能在相容的位置之间换位。|기아 사용설명서 보관본에서 일부 정비 항목을 발췌했습니다. 주행 조건과 오일 등급을 사용설명서와 대조하고 해당되는 경우 가혹 조건 정비표를 따르세요. 타이어는 서로 맞는 위치끼리만 교환하세요.";
    return found(profiles[id],book[0],"specific",note);
   }
  }
  if(us&&b==="Kia"&&!kind&&/^Sportage /.test(model)&&y===2026)
   return found({rotate:[8000,0],air:[24000,0],cabin:[16000,0],brakeFluid:[48000,0]},"https://dealervideos.kia.com/ffg/nq13/2026/2026_sportage_ffg.pdf#page=119","specific","Kia’s US Sportage quick guide lists these normal-use services through 64,000 miles. For later visits, follow the owner’s manual.|Kia 美國 Sportage 快速指南列出 64,000 英里內的正常使用保養項目。之後請按車主手冊保養。|Kia 美国 Sportage 快速指南列出 64,000 英里内的正常使用保养项目。之后请按车主手册保养。|기아 미국 스포티지 간편 안내서에 나온 64,000마일까지의 일반 주행 정비 항목입니다. 이후 정비는 사용설명서를 따르세요.");


  if(b==="Hyundai"&&(ca||us)){
    const L=parseFloat(engine);
    if(ca&&kind==="BEV"){
     const annualCA={visit:[12000,12],brakeFluid:[48000,48],cabin:[24000,24]},initialCA=[200000,120,40000,24];
     if(y===2019&&s==="IONIQ ELECTRIC")return found({...annualCA,cool:initialCA},"https://www.hyundaicanada.com/-/media/hyundai/feature/ownerssection/manuals/french/2019/ioniq-ev/ae-ev-canf-7-19myrev-apr-2023.pdf"+"#page=8","specific",basic);
     if(s==="KONA ELECTRIC"){
      const note="Use the coolant specified for the electric drive system. Check the reservoir label before service.|請用電動驅動系統指定的冷卻液。保養前請核對儲液罐上的標籤。|请用电动驱动系统指定的冷却液。保养前请核对储液罐上的标签。|전기 구동 계통에 지정된 냉각수를 사용하세요. 정비 전에 냉각수 보조 탱크의 라벨을 확인하세요.";
      if(y===2020)return found({rotate:[8000,0],cool:[60000,36]},"https://www.hyundaicanada.com/-/media/hyundai/feature/ownerssection/manuals/french/2020/kona-ev/os-ev-can-f-7.pdf"+"#page=8","specific",note);
      if(y===2021)return found({...annualCA,cool:[60000,36]},"https://www.hyundaicanada.com/-/media/hyundai/feature/ownerssection/manuals/french/2021/kona-ev/os-ev-can-f-7_rev-april-2023.pdf"+"#page=8","specific",note);
     }
     if(y===2024&&/^IONIQ 5 LONG RANGE\b/.test(s))return found({visit:[12000,12],cool:initialCA},"https://www.hyundaicanada.com/-/media/hyundai/feature/ownerssection/manuals/french/2024/ioniq5/009-entretien.pdf"+"#page=7","specific","The interval shown is for standard coolant. The separate low-conductivity coolant is due at 60,000 km or 36 months, whichever comes first.|表內為一般冷卻液的週期。另一套低導電度冷卻液每 60,000 公里或 36 個月更換，以先到者為準。|表内为一般冷却液的周期。另一套低电导率冷却液每 60,000 公里或 36 个月更换，以先到者为准。|표시된 주기는 일반 냉각수 기준입니다. 별도의 저전도 냉각수는 60,000 km 또는 36개월 중 먼저 도달하는 시점에 교환하세요.");
    }
    if(ca&&y===2025&&/^KONA(?: AWD)?(?: \(STOP\/START\))?$/.test(s)&&!kind&&[1.6,2].includes(L)){
     return found({oil:[8000,6],beltCheck:[96000,72,32000,24],cabin:[16000,12],plug:[L===1.6?72000:160000,0],...(L===1.6?{at:[96000,0]}:{})},"https://www.hyundaicanada.com/-/media/hyundai/feature/ownerssection/manuals/french/2025/kona/009-entretien.pdf"+"#page=10","specific",basic);
    }
    if(us){
     if(y===2007&&s==="TIBURON"&&[2,2.7].includes(L))return found({oil:[7500,6],oilSevere:[3000,3]},"https://www.manualzz.com/doc/53858013/hyundai-2007-tiburon-owner-s-manual","specific",basic);
     if(y===2005&&s==="XG350"&&L===3.5)return found({oil:[7500,6]},"https://www.manualslib.com/manual/870953/Hyundai-Xg350-2005.html?page=175","specific",basic);
     if((s==="ACCENT"||s==="ACCENT BLUE")&&L===1.6){
      if(y===2009)return found({oil:[7500,6]},"https://www.carmanualsonline.info/hyundai-accent-2009-owner-s-manual/?srch=mileage","specific",basic);
      if(y===2010)return found({oil:[7500,12]},"https://www.manualslib.com/manual/231884/Hyundai-2010-Accent.html?page=201","specific",basic);
     }
     if(y===2017&&/^TUCSON\b/.test(s)&&L===1.6&&/Turbo/i.test(engine))return found({oil:[3000,6,5000,6]},"https://www.carmanualsonline.info/hyundai-tucson-limited-2017-owners-manual/?srch=oil+change","specific",basic);
     if(y===2023&&s==="KONA ELECTRIC"&&kind==="BEV")return found({rotate:[5000,0],cool:[35000,36]},"https://cdn.dealereprocess.org/cdn/servicemanuals/hyundai/2023-konaelectric.pdf#page=512","specific",basic);
     if(y===2025&&s==="ELANTRA N"&&L===2)return found({oil:[6000,12],oilSevere:[3000,6],rotate:[6000,12],plug:[42000,0]},"https://cdn.dealereprocess.org/cdn/servicemanuals/hyundai/2025-elantran.pdf#page=418","specific",basic);
    }
  }


  // Exact US workshop books. Separate the model-year 2006 Optima generations by VIN.
  if(us&&b==="Kia"&&y>=2005&&y<=2013&&(!kind||kind==="HEV")){
   const books={"2005 Amanti 3.5":["Amanti V6-3.5L",0,[7500],
    "oil"],
    "2005 Optima 2.4":["Optima L4-2.4L",1,[7500]],
    "2012 Optima 2.4":["Optima L4-2.4L",2,[7500,15000]],
    "2009 Optima 2.4":["Optima L4-2.4L",3,[7500]],
    "2006 Optima 2.4":["Optima L4-2.4L VIN 6",4,[7500]],
    "2008 Optima 2.4":["Optima L4-2.4L",5,[7500,15000]],
    "2006 Optima (2006 New Model) 2.4":["Optima L4-2.4L VIN 3",6,[7500]],
    "2012 Optima Hybrid 2.4":["Optima L4-2.4L Hybrid",7,[7500,15000]],
    "2006 Optima (2006 New Model) 2.7":["Optima V6-2.7L VIN 4",6,[7500]],
    "2006 Optima 2.7":["Optima V6-2.7L VIN 8",4,[7500]],
    "2010 Optima 2.7":["Optima V6-2.7L",3,[7500]],
    "2006 Rio 1.6":["Rio L4-1.6L",8,[7500],
    "both"],
    "2012 Rio 1.6":["Rio L4-1.6L",5,[7500,15000]],
    "2010 Rio 1.6":["Rio L4-1.6L",6,[7500]],
    "2011 Rio 1.6":["Rio L4-1.6L",6,[7500]],
    "2012 Sorento 2WD 3.5":["Sorento 2WD V6-3.5L",5,[7500,15000]],
    "2005 Sorento 4WD 3.5":["Sorento 4WD V6-3.5L",0,[7500]],
    "2006 Sorento 4WD 3.5":["Sorento 4WD V6-3.5L",9,[7500]],
    "2006 Spectra 2.0":["Spectra L4-2.0L",10,[7500],
    "rotate"],
    "2007 Sportage 2WD 2.0":["Sportage 2WD L4-2.0L",6,[7500]],
    "2008 Sportage 2WD 2.0":["Sportage 2WD L4-2.0L",6,[7500]],
    "2011 Sportage 2WD 2.0":["Sportage 2WD L4-2.0L Turbo",11,[7500]],
    "2005 Sportage 2WD 2.7":["Sportage 2WD V6-2.7L",0,[7500]],
    "2008 Sportage 2WD 2.7":["Sportage 2WD V6-2.7L",6,[7500]],
    "2007 Sportage 4WD 2.0":["Sportage 4WD L4-2.0L",6,[7500]],
    "2010 Sportage 4WD 2.0":["Sportage 4WD L4-2.0L",6,[7500]],
    "2005 Sportage 4WD 2.7":["Sportage 4WD V6-2.7L",0,[7500]],
    "2006 Sportage 4WD 2.7":["Sportage 4WD V6-2.7L",9,[7500]],
    "2010 Sportage 4WD 2.7":["Sportage 4WD V6-2.7L",6,[7500]],
    "2009 Sportage 4WD 2.7":["Sportage 4WD V6-2.7L",6,[7500]],
    "2008 Sportage 4WD 2.7":["Sportage 4WD V6-2.7L",6,[7500]],
    "2006 Sedona 3.8":["Sedona V6-3.8L",12,[7500]],
    "2008 Sedona 3.8":["Sedona V6-3.8L",6,[7500]],
    "2010 Sedona 3.8":["Sedona V6-3.8L",13,[7500],
    "rotate"],
    "2008 Rondo 2.4":["Rondo L4-2.4L",6,[7500]],
    "2009 Rondo 2.4":["Rondo L4-2.4L",6,[7500]],
    "2007 Sorento 2WD 3.8":["Sorento 2WD V6-3.8L",6,[7500]],
    "2008 Sorento 2WD 3.8":["Sorento 2WD V6-3.8L",6,[7500]],
    "2008 Sorento 4WD 3.8":["Sorento 4WD V6-3.8L",6,[7500]],
    "2009 Borrego 4WD 3.8":["Borrego 4WD V6-3.8L",14,[7500]],
    "2009 Borrego 4WD 4.6":["Borrego 4WD V8-4.6L",15,[7500,15000]],
    "2010 Forte 2.0":["Forte L4-2.0L",6,[7500]],
    "2011 Forte 2.4":["Forte L4-2.4L",6,[7500]],
    "2010 Soul 1.6":["Soul L4-1.6L",5,[7500,15000]],
    "2012 Soul 1.6":["Soul L4-1.6L",5,[7500,15000]],
    "2011 Optima 2.0":["Optima L4-2.0L Turbo",11,[7500]],
    "2012 Optima 2.0":["Optima L4-2.0L Turbo",16,[7500,15000]],
    "2011 Sportage 2WD 2.4":["Sportage 2WD L4-2.4L",3,[7500]],
    "2012 Sportage 2WD 2.4":["Sportage 2WD L4-2.4L",2,[7500,15000]],
    "2013 Sportage 4WD 2.4":["Sportage 4WD L4-2.4L",3,[7500]],
    "2012 Sorento 4WD 3.5":["Sorento 4WD V6-3.5L",5,[7500,15000]],
    "2006 Amanti 3.5":["Amanti V6-3.5L",9,[7500],
    "oil"],
    "2006 Sportage 2WD 2.7":["Sportage 2WD V6-2.7L",9,[7500]],
    "2007 Rondo 2.7":["Rondo V6-2.7L",6,[7500]],
    "2009 Sportage 4WD 2.0":["Sportage 4WD L4-2.0L",6,[7500]],
    "2010 Optima 2.4":["Optima L4-2.4L",3,[7500]],
    "2010 Rondo 2.7":["Rondo V6-2.7L",14,[7500]],
    "2010 Soul 2.0":["Soul L4-2.0L",5,[7500,15000]],
    "2010 Sportage 2WD 2.7":["Sportage 2WD V6-2.7L",6,[7500]],
    "2011 Forte 2.0":["Forte L4-2.0L",6,[7500]],
    "2011 Optima Hybrid 2.4":["Optima L4-2.4L Hybrid",7,[7500,15000]],
    "2011 Sedona 3.5":["Sedona V6-3.5L",5,[7500,15000]],
    "2012 Sedona 3.5":["Sedona V6-3.5L",5,[7500,15000]],
    "2013 Forte 2.0":["Forte L4-2.0L",6,[7500]],
    "2013 Forte 2.4":["Forte L4-2.4L",5,[7500,15000]],
    "2013 Soul 1.6":["Soul L4-1.6L",5,[7500,15000]],
    "2013 Sportage 2WD 2.0":["Sportage 2WD L4-2.0L Turbo",16,[7500,15000]],
    "2005 Sedona 3.5":["Sedona V6-3.5L",8,[22500,30000]],
    "2006 Sorento 2WD 3.5":["Sorento 2WD V6-3.5L",9,[22500,30000]],
    "2009 Sportage 2WD 2.0":["Sportage 2WD L4-2.0L",6,[15000,22500]],
    "2011 Sportage 4WD 2.0":["Sportage 4WD L4-2.0L Turbo",16,[22500,30000,45000]],
    "2012 Sportage 4WD 2.0":["Sportage 4WD L4-2.0L Turbo",16,[15000,52500,60000]],
    "2007 Sportage 4WD 2.7":["Sportage 4WD V6-2.7L",6,[22500,30000]],
    "2009 Sedona 3.8":["Sedona V6-3.8L",6,[22500,30000]],
    "2008 Sorento 4WD 3.3":["Sorento 4WD V6-3.3L",6,[22500,30000]],
    "2007 Sorento 4WD 3.8":["Sorento 4WD V6-3.8L",6,[15000,22500]],
    "2010 Forte 2.4":["Forte L4-2.4L",5,[15000,45000,52500]],
    "2005 Sorento 2WD 3.5":["Sorento 2WD V6-3.5L",0,[30000,37500]],
    "2005 Sportage 4WD 2.0":["Sportage 4WD L4-2.0L",0,[22500,30000]],
    "2007 Amanti 3.8":["Amanti V6-3.8L",6,[45000,52500]],
    "2007 Optima 2.7":["Optima V6-2.7L VIN 4",6,[22500,30000]],
    "2009 Sorento 2WD 3.3":["Sorento 2WD V6-3.3L",14,[22500,30000]],
    "2009 Sorento 4WD 3.3":["Sorento 4WD V6-3.3L",14,[22500,30000]],
    "2009 Spectra 2.0":["Spectra L4-2.0L",6,[30000,37500]],
    "2010 Sportage 2WD 2.0":["Sportage 2WD L4-2.0L",6,[30000,37500]],
    "2011 Soul 2.0":["Soul L4-2.0L",5,[15000,30000,37500]],
    "2012 Sportage 2WD 2.0":["Sportage 2WD L4-2.0L Turbo",17,[15000]],
    "2013 Optima 2.4":["Optima L4-2.4L",2,[30000,37500,45000]],
    "2013 Sportage 4WD 2.0":["Sportage 4WD L4-2.0L Turbo",16,[30000,37500,45000]]};
   const family=model.replace(/ (?:Koup|5|Eco dynamics|Eco)$/i,"");
   const book=books[y+" "+family+" "+engine.split(" ")[0]];
   if(book){
    const [name,id,marks,half]=book;
    const profiles=[{"oil":[7500,0]},
     {"oil":[7500,12]},
     {"oil":[7500,6],"rotate":[7500,12],"cabin":[15000,12]},
     {"oil":[7500,6],"rotate":[7500,12]},
     {"oil":[7500,12],"rotate":[7500,6]},
     {"oil":[7500,6],"rotate":[7500,6],"cabin":[15000,12]},
     {"oil":[7500,6],"rotate":[7500,6]},
     {"oil":[7500,12],"rotate":[7500,12],"cabin":[15000,12]},
     {"oil":[7500,0],"rotate":[7500,0]},
     {"oil":[7500,0],"rotate":[7500,6]},
     {"oil":[7500,12],"rotate":[7500,0]},
     {"rotate":[7500,12]},
     {"rotate":[7500,6]},
     {"oil":[7500,6],"rotate":[7500,0]},
     {"oil":[7500,6]},
     {"oil":[7500,6],"cabin":[15000,12]},
     {"rotate":[7500,12],"cabin":[15000,12]},
     {"cabin":[15000,12]}];
    const root="https://charm.li/Kia/"+y+"/"+encodeURIComponent(name)+"/Repair%20and%20Diagnosis/Maintenance/Service%20Intervals/Normal%20Service/";
    const sources=marks.map(mi=>root+mi+"%20MI%20or%20"+Math.round(mi*1.6)+"%20KM/");
    sources.push(guide);
    const note="Selected U.S. Kia service intervals from the Operation CHARM workshop manual archive. Check your owner’s manual for severe use, earlier limits and equipment differences.|資料節錄自 Operation CHARM 存檔的美國 Kia 維修手冊。請查閱原廠車主手冊，核對嚴苛使用條件、較早的保養期限和配備差異。|资料节录自 Operation CHARM 存档的美国 Kia 维修手册。请查阅原厂车主手册，核对严苛使用条件、较早的保养期限和配备差异。|Operation CHARM 정비 지침서 자료실에서 미국 사양 기아 차량의 정비 주기 일부를 발췌했습니다. 가혹 조건, 더 이른 정비 시점과 장비별 차이는 차량 사용설명서를 확인하세요.";
    const limits=half==="both"?["Change oil and rotate tires by 7½ months even at low mileage.","即使里程較低，也應在 7 個半月內更換機油及調換輪胎。","即使里程较低，也应在 7 个半月内更换机油及调换轮胎。","주행거리가 짧아도 7개월 반 이내에 엔진 오일을 교환하고 타이어 위치를 바꾸세요."]:half==="oil"?["Change oil by 7½ months even at low mileage.","即使里程較低，也應在 7 個半月內更換機油。","即使里程较低，也应在 7 个半月内更换机油。","주행거리가 짧아도 7개월 반 이내에 엔진 오일을 교환하세요."]:half==="rotate"?["Rotate tires by 7½ months even at low mileage.","即使里程較低，也應在 7 個半月內調換輪胎。","即使里程较低，也应在 7 个半月内调换轮胎。","주행거리가 짧아도 7개월 반 이내에 타이어 위치를 바꾸세요."]:null;
    const intervals=profiles[id];
    if(half==="both"||half==="oil")intervals.oil[1]=7.5;
    if(half==="both"||half==="rotate")intervals.rotate[1]=7.5;
    return found(intervals,sources[0],"specific",limits?note.split("|").map((x,i)=>limits[i]+" "+x).join("|"):note,{sources});
   }
  }
  if(us&&b==="Kia"&&kind==="HEV"&&/^Seltos Hybrid /.test(model)&&y===2027)
   return found({rotate:[8000,0],air:[24000,0],cabin:[16000,0],brakeFluid:[48000,0],plug:[48000,0]},"https://dealervideos.kia.com/ffg/guide/2027/2027_seltoshev_ffg.pdf#page=115","specific","Kia’s US Seltos Hybrid quick guide lists these normal-use services through 64,000 miles. For later visits, follow the owner’s manual.|Kia 美國 Seltos Hybrid 快速指南列出 64,000 英里內的正常使用保養項目。之後請按車主手冊保養。|Kia 美国 Seltos Hybrid 快速指南列出 64,000 英里内的正常使用保养项目。之后请按车主手册保养。|기아 미국 셀토스 하이브리드 간편 안내서에 나온 64,000마일까지의 일반 주행 정비 항목입니다. 이후 정비는 사용설명서를 따르세요.");


  if(us&&b==="Hyundai"){
    const litre=parseFloat(engine);
    if(y===2011&&s==="SONATA"&&litre===2&&/Turbo/i.test(engine))return found({oil:[3000,6,4800,6]},"https://manuals.plus/m/4f28748548a579da684c708c90f00a36809dd11f17794e70f7054ff39528d8c3","specific",basic);
    if(y===2022&&s==="SONATA"&&litre===2.5&&/Turbo/i.test(engine))return found({oil:[8000,12],air:[24000,36],rotate:[8000,0],plug:[96000,0],cool:[120000,120,30000,24],beltCheck:[48000,72,8000,12]},"https://manuals.plus/m/105891293384ad3d6f22cdc49a5319f855ba14a61eaf645ada40cde779c341eb","specific",basic);
    if(y===2023&&s==="TUCSON PLUG-IN HYBRID"&&kind==="PHEV"&&litre===1.6)return found({oil:[8000,12],air:[24000,36],rotate:[8000,12],plug:[48000,0],cool:[120000,120,24000,24],cabin:[16000,24]},"https://manuals.plus/m/f2e17fdea7e225449418d9998b8aef5d91dc227fdfcc1845e517dcfafb4b0cd4","specific","The coolant row covers the engine. The plug-in hybrid’s separate inverter coolant needs replacement every 35,000 miles or 36 months. Replace the hybrid starter-generator belt every 64,000 miles or 48 months.|冷卻液項目指引擎。插電式混合動力車的逆變器冷卻液每 35,000 英里或 36 個月更換一次。混合動力啟動發電機皮帶每 64,000 英里或 48 個月更換一次。|冷却液项目指发动机。插电式混合动力车的逆变器冷却液每 35,000 英里或 36 个月更换一次。混合动力启动发电机皮带每 64,000 英里或 48 个月更换一次。|냉각수 항목은 엔진 기준입니다. 플러그인 하이브리드의 인버터 냉각수는 별도로 35,000마일 또는 36개월마다 교환하세요. 하이브리드 시동 발전기 벨트는 64,000마일 또는 48개월마다 교환하세요.");
    if(y===2025&&s==="ELANTRA"&&!kind&&[1.6,2].includes(litre))return found({oil:[8000,12],...(litre===2?{oilSevere:[5000,6]}:{}),air:[24000,36],rotate:[8000,12],beltCheck:[48000,72,8000,12],plug:[litre===1.6?48000:96000,0],cool:[120000,120,24000,24],brakeFluid:[48000,48]},"https://cdn.dealereprocess.org/cdn/servicemanuals/hyundai/2025-elantra.pdf#page=435","specific",basic);
    if(y===2019&&s==="IONIQ ELECTRIC"&&kind==="BEV")return found({rotate:[5000,4],cool:[120000,96,30000,24],cabin:[15000,12]},"https://www.carmanualsonline.info/amp/hyundai-ioniq-electric-2019-owner-s-manual/41","specific",basic);
    if(s==="TUCSON FUEL CELL"&&kind==="FCEV"&&(y===2016||y===2017))return found({visit:[6500,12],cool:[130000,120,26000,24],cabin:[13000,12]},y===2016?"https://zinref.ru/avtomobili/Hyundai/291_Hyundai%20Tucson%20Fuel%20Cell_2016_en_4600_raznie_11/016.htm":"https://www.notice-facile.com/en/manual/2239047/hyundai%2Btucson-2017","specific","Check for hydrogen leaks at the scheduled visit. The coolant row covers the drive motor. Replace fuel cell stack coolant every 38,000 miles or 36 months and the ion and fuel cell air filters every 6,500 miles.|按保養週期檢查有無氫氣洩漏。冷卻液項目指驅動馬達。燃料電池堆冷卻液每 38,000 英里或 36 個月更換，離子及燃料電池空氣濾芯每 6,500 英里更換。|按保养周期检查有无氢气泄漏。冷却液项目指驱动电机。燃料电池堆冷却液每 38,000 英里或 36 个月更换，离子及燃料电池空气滤芯每 6,500 英里更换。|정기 점검 시 수소 누출 여부를 확인하세요. 냉각수 항목은 구동 모터 기준입니다. 연료전지 스택 냉각수는 38,000마일 또는 36개월마다, 이온 필터와 연료전지 에어 필터는 6,500마일마다 교환하세요.");
  }

  // Kia owner manuals, official Canadian and U.S. editions. Distinguish market, powertrain and model year.
  if((ca||us)&&b==="Kia"&&kind!=="Diesel"&&kind!=="FCEV"){
   const family=model.split(" ")[0],type=/Plug-in/i.test(model)?"P":/Hybrid|^Niro(?: FE| Touring)?$/i.test(model)?"H":ev?"E":"";
   const books={"CAK52021":["https://www.kia.ca/content/dam/marketing/documents/en/owners/2021/21k5.pdf",0],
    "CAK52024":["https://www.kia.ca/content/dam/marketing/documents/en/owners/2024/24-k5.pdf",1],
    "CAStinger2021":["https://www.kia.ca/content/dam/marketing/documents/en/owners/2021/21stinger.pdf",2],
    "CAEV6E2024":["https://www.kia.ca/content/dam/marketing/documents/en/owners/2024/24-ev6.pdf",3],
    "CACarnival2022":["https://ownersmanual.kia.com/full_webhelp/KA4/2022/en_CA/topics/chapter7_4_1.html",4,5],
    "CATelluride2027":["https://ownersmanual.kia.com/full_webhelp/LQ2/2027/en_CA/topics/t00754.html",6,5],
    "CATellurideH2027":["https://ownersmanual.kia.com/full_webhelp/LQ2AH/2027/en_CA/topics/t00774.html",6,5],
    "USK42027":["https://ownersmanual.kia.com/full_webhelp/CL4/2027/en_US/topics/t00660.html",7,8]};
   const book=books[c+family+type+y];
   if(book){
    const profiles=[{"oil":[10000,12],"air":[40000,48],"cabin":[24000,0],"plug":[70000,0],"rotate":[10000,0],"cool":[192000,120,48000,24]},
     {"oil":[13000,12],"air":[39000,36],"cabin":[26000,24],"plug":[78000,0],"rotate":[13000,0],"brakeFluid":[78000,48],"cool":[195000,120,39000,24]},
     {"oil":[10000,12],"air":[40000,48],"cabin":[24000,24],"plug":[70000,0],"rotate":[10000,0],"oilSevere":[5000,6]},
     {"rotate":[13000,0],"cabin":[26000,24],"brakeFluid":[78000,48],"coolEV":[195000,120,39000,24]},
     {"oil":[13000,12],"air":[39000,36],"cabin":[26000,24],"plug":[156000,0],"rotate":[13000,0],"brakeFluid":[78000,48],"cool":[195000,120,39000,24]},
     null,
     {"oil":[13000,12],"air":[39000,36],"cabin":[26000,24],"plug":[78000,0],"rotate":[13000,12],"brakeFluid":[78000,48],"cool":[195000,120,39000,24],"oilSevere":[8000,6]},
     {"oil":[8000,12],"oilSevere":[5000,6],"air":[24000,36],"cabin":[16000,24],"plug":[96000,0],"rotate":[8000,12],"brakeFluid":[48000,48],"cool":[120000,120,24000,24]},
     {"oil":[8000,12],"oilSevere":[5000,6],"air":[24000,36],"cabin":[16000,24],"plug":[48000,0],"rotate":[8000,12],"brakeFluid":[48000,48],"cool":[120000,120,24000,24]}];
    const alternate=parseFloat(engine)===1.6;
    const id=book[2]!==undefined&&alternate?book[2]:book[1];
    const note="Selected services from Kia’s owner’s manual. Match your driving conditions and oil grade to the manual. Follow the severe-use schedule where it applies. Only rotate tires between compatible positions.|以下保養項目來自 Kia 原廠手冊。請核對行車環境及機油規格，符合嚴苛條件時按相應週期保養。輪胎只能在相容的位置之間換位。|以下保养项目来自 Kia 原厂手册。请核对行车环境及机油规格，符合严苛条件时按相应周期保养。轮胎只能在相容的位置之间换位。|기아 사용설명서에서 일부 정비 항목을 발췌했습니다. 주행 조건과 오일 등급을 사용설명서와 대조하고 해당되는 경우 가혹 조건 정비표를 따르세요. 타이어는 서로 맞는 위치끼리만 교환하세요.";
    const links=[book[0]];
    if(family==="Telluride")links.push(book[0].replace(/4\.html$/,"5.html"));
    links.push(guide);
    const oilKey=family==="Telluride"||family==="K4";
    const context=["For the shorter oil interval, check conditions D, H and I in Kia’s severe-use table.","縮短換油週期前，請核對 Kia 嚴苛使用表中的 D、H 和 I 項。","缩短换油周期前，请核对 Kia 严苛使用表中的 D、H 和 I 项。","엔진 오일 단축 교환 주기는 기아 가혹 조건 정비표의 D, H, I 항목을 확인하세요."];
    return found(profiles[id],book[0],"specific",oilKey?note.split("|").map((v,i)=>v+" "+context[i]).join("|"):note,{sources:links});
   }
  }


  if(us&&(y===2026||y===2027)){
   const L=parseFloat(engine);
   const brakeUS=[48000,48],coolUS=[120000,120,24000,24];
   if(b==="Genesis"&&[2.5,3.5].includes(L)&&/turbo/i.test(engine)){
    const commonUS={oil:[8000,12],air:[24000,36],rotate:[8000,12],brakeFluid:brakeUS,cool:coolUS,beltCheck:[48000,72,8000,12]};
    if(y===2026&&s==="G80 AWD"&&!kind)return found({...commonUS,oilSevere:[5000,6]},"https://www.manuals.ca/genesis/g80-2026/manual?p=482","specific",basic);
    if(y===2027&&((/^GV80 (AWD|RWD)$/.test(s)&&!kind)||(s==="GV80 MHEV"&&kind==="HEV"&&L===3.5)))return found(commonUS,"https://www.manualpdf.es/genesis/gv80-2027/manual?p=686","specific",kind?"The 3.5L mild hybrid also needs a separate belt inspection every 6,000 miles or 12 months and replacement every 60,000 miles or 48 months. Follow an earlier oil life alert.|3.5 升輕油電車另需每 6,000 英里或 12 個月檢查輕油電皮帶，每 60,000 英里或 48 個月更換。若機油提醒提早出現，請依提醒保養。|3.5 升轻混车型另需每 6,000 英里或 12 个月检查轻混皮带，每 60,000 英里或 48 个月更换。若机油提醒提前出现，请按提醒保养。|3.5L 마일드 하이브리드는 별도의 벨트를 6,000마일 또는 12개월마다 점검하고 60,000마일 또는 48개월마다 교환해야 합니다. 엔진 오일 수명 알림이 더 일찍 뜨면 그에 따르세요.":basic);
   }
   if(b==="Hyundai"){
    if(y===2026&&s==="TUCSON PLUG-IN HYBRID"&&kind==="PHEV"&&L===1.6)return found({oil:[8000,12],oilSevere:[5000,6],air:[24000,36],rotate:[8000,12],plug:[48000,0],cool:coolUS,cabin:[16000,24],brakeFluid:brakeUS},"https://www.manuals.ca/hyundai/tucson-plug-in-hybrid-2026/manual?p=577","specific","The engine and inverter use separate coolants. Replace the plug-in hybrid’s inverter coolant every 35,000 miles or 36 months. Replace the starter-generator belt every 64,000 miles or 48 months. See the severe-use chart for shorter intervals.|引擎與逆變器使用不同的冷卻液。插電式混合動力車的逆變器冷卻液每 35,000 英里或 36 個月更換，啟動發電機皮帶每 64,000 英里或 48 個月更換。嚴苛使用狀況請查閱專用保養表。|发动机与逆变器使用不同的冷却液。插电式混合动力车的逆变器冷却液每 35,000 英里或 36 个月更换，启动发电机皮带每 64,000 英里或 48 个月更换。严苛工况请查阅专用保养表。|엔진과 인버터는 서로 다른 냉각수를 사용합니다. 플러그인 하이브리드의 인버터 냉각수는 35,000마일 또는 36개월마다, 시동 발전기 벨트는 64,000마일 또는 48개월마다 교환하세요. 단축 주기는 가혹 조건 정비표를 확인하세요.");
    if(y===2027&&kind==="BEV"){
     if(/^IONIQ 5 (?:AWD|RWD|STANDARD RANGE)\b/.test(s))return found({cool:coolUS,brakeFluid:brakeUS,rotate:[8000,12]},"https://www.manuals.ca/hyundai/ioniq-5-2027/manual?p=746","specific",basic);
     if(/^IONIQ 9 (?:AWD|RWD)\b/.test(s))return found({visit:[8000,12],brakeFluid:brakeUS,cool:coolUS},"https://www.manuals.ca/hyundai/ioniq-9-2027/manual?p=607","specific","The scheduled visit includes checks of the high-voltage battery and cables. Low mileage does not extend the brake fluid or coolant time limits.|定期保養包括檢查高壓電池和線纜。里程少也要依時更換煞車油和冷卻液。|定期保养包括检查高压电池和线缆。里程少也要按时更换制动液和冷却液。|정기 점검에는 고전압 배터리와 케이블 점검이 포함됩니다. 주행거리가 짧아도 브레이크액과 냉각수의 교환 기한은 연장되지 않습니다.");
    }
    if(y===2027&&!kind&&/^PALISADE (AWD|FWD|XRT PRO)$/.test(s)&&L===3.5)return found({brakeFluid:brakeUS},"https://www.manuals.ca/hyundai/palisade-2027/manual?p=582","specific","Inspect brake fluid every 8,000 miles or 12 months. The replacement interval is shown below. On AWD models, replace the rear differential and transfer case oils after submersion.|每 8,000 英里或 12 個月檢查煞車油，下方列出更換週期。四輪驅動車型的後差速器與分動箱如曾浸水，應更換齒輪油。|每 8,000 英里或 12 个月检查制动液，下方列出更换周期。四轮驱动车型的后差速器与分动箱如曾浸水，应更换齿轮油。|브레이크액은 8,000마일 또는 12개월마다 점검하세요. 교환 주기는 아래에 표시됩니다. AWD 차량이 침수되면 뒤 디퍼렌셜 오일과 트랜스퍼 케이스 오일을 교환하세요.");
   }
  }

   if(us&&b==="Hyundai"){
    if(y===2026&&kind==="BEV"&&/^IONIQ 5 (?:AWD|RWD|STANDARD RANGE)\b/.test(s))return found({rotate:[8000,12],cool:[120000,120,24000,24],brakeFluid:[48000,48]},"https://www.manuals.co.uk/hyundai/ioniq-5-2026/manual?p=742","specific",basic);
    if(y===2027&&kind==="HEV"&&/^SANTA FE HYBRID (?:AWD|FWD)$/.test(s)&&parseFloat(engine)===1.6)return found({oil:[8000,12],air:[24000,36],plug:[48000,0],rotate:[8000,12],cool:[120000,120,24000,24],brakeFluid:[48000,48]},"https://www.manuals.co.uk/hyundai/santa-fe-hybrid-2027/manual?p=730","specific","The inverter and engine have the same coolant change intervals. Inspect the hybrid starter-generator belt every 8,000 miles or 12 months and replace it every 64,000 miles or 48 months.|逆變器與引擎冷卻液的更換週期相同。混合動力啟動發電機皮帶每 8,000 英里或 12 個月檢查，每 64,000 英里或 48 個月更換。|逆变器与发动机冷却液的更换周期相同。混合动力启动发电机皮带每 8,000 英里或 12 个月检查，每 64,000 英里或 48 个月更换。|인버터와 엔진의 냉각수 교환 주기는 같습니다. 하이브리드 시동 발전기 벨트는 8,000마일 또는 12개월마다 점검하고 64,000마일 또는 48개월마다 교환하세요.");
   }

  if(us&&b==="Hyundai"){
    const L=parseFloat(engine);
    if(y===2009&&s==="ENTOURAGE"&&L===3.8)return found({oil:[7500,6],oilSevere:[3000,3],cool:[60000,60,30000,24]},"https://www.carmanualsonline.info/hyundai-entourage-2009-owners-manual/33","specific",basic);
    if(y===2010&&s==="SONATA"&&[2.4,3.3].includes(L))return found({oil:[7500,6],oilSevere:[3000,3]},"https://www.carmanualsonline.info/hyundai-sonata-2010-owner-s-manual/?srch=oil+filter","specific",basic);
    if(y===2010&&s==="GENESIS COUPE"&&[2,3.8].includes(L))return found({oil:L===2?[3000,6,4800,6]:[7500,12],oilSevere:L===2?[3000,3]:[3750,6],cool:[60000,60,25000,24],plug:[100000,120]},"https://www.manualzz.com/doc/54550693/hyundai-genesis-coupe--genesis-coupe-2010-owner-s-manual","specific",basic);
    if(y===2011&&s==="ELANTRA TOURING"&&L===2)return found({oil:[7500,12],oilSevere:[3750,6],plug:[100000,120],cool:[120000,120,30000,24]},"https://www.carmanualsonline.info/hyundai-elantra-touring-2011-owner-s-manual/33","specific",basic);
    if(y===2021&&s==="VELOSTER N"&&L===2)return found({oil:[6000,12],oilSevere:[3000,6],rotate:[6000,0],cabin:[12000,12],plug:[42000,0],beltCheck:[60000,72,15000,24]},"https://www.manualslib.com/manual/2037860/Hyundai-Veloster-N-2021.html?page=360","specific",basic);
    if((y===2021||y===2022)&&/^NEXO(?: BLUE)?$/.test(s)&&kind==="FCEV")return found({visit:[6000,24],cool:[120000,120,30000,24],cabin:[6000,12]},y===2021?"https://www.carmanualsonline.info/hyundai-nexo-2021-owners-manual/44":"https://www.carmanualsonline.info/hyundai-nexo-2022-owners-manual/44","specific","Check for hydrogen leaks at the scheduled visit. The coolant row covers the device cooling circuit. The fuel cell stack coolant and ion filter have a shorter interval of 36,000 miles or 36 months. Replace the fuel cell air filter every 12,000 miles.|按保養週期檢查是否洩漏氫氣。冷卻液項目指設備冷卻迴路。燃料電池堆冷卻液和離子濾芯每 36,000 英里或 36 個月更換，燃料電池空氣濾芯每 12,000 英里更換。|按保养周期检查是否泄漏氢气。冷却液项目指设备冷却回路。燃料电池堆冷却液和离子滤芯每 36,000 英里或 36 个月更换，燃料电池空气滤芯每 12,000 英里更换。|정기 점검 시 수소 누출 여부를 확인하세요. 냉각수 항목은 장치 냉각 회로 기준입니다. 연료전지 스택 냉각수와 이온 필터에는 36,000마일 또는 36개월의 더 짧은 주기가 적용됩니다. 연료전지 에어 필터는 12,000마일마다 교환하세요.");
    if(y===2022&&kind==="PHEV"&&s==="SANTA FE PLUG-IN HYBRID"&&L===1.6)return found({oil:[8000,12],oilSevere:[5000,6],air:[24000,36],plug:[96000,0],rotate:[8000,0],cabin:[16000,12],cool:[80000,120,24000,24],brakeFluid:[48000,48]},"https://www.notice-facile.com/en/manual/2237241/hyundai%2Bsanta-fe-plugin-hybrid-limited-2022","specific","Inspect the hybrid starter-generator belt every 8,000 miles or 12 months and replace it every 64,000 miles or 48 months under normal conditions.|正常行駛時，每 8,000 英里或 12 個月檢查混合動力啟動發電機皮帶，每 64,000 英里或 48 個月更換。|正常行驶时，每 8,000 英里或 12 个月检查混合动力启动发电机皮带，每 64,000 英里或 48 个月更换。|일반 주행 시 하이브리드 시동 발전기 벨트는 8,000마일 또는 12개월마다 점검하고 64,000마일 또는 48개월마다 교환하세요.");
    if(y===2027&&kind==="HEV"&&/^PALISADE HYBRID (?:AWD|FWD)(?: BLUE)?$/.test(s)&&L===2.5)return found({oil:[8000,12],air:[24000,36],plug:[48000,0],rotate:[8000,12],cool:[120000,120,24000,24]},"https://www.manualpdf.in/hyundai/palisade-hybrid-2027/manual?p=578","specific","The coolant row covers the engine. Replace the inverter coolant first at 120,000 miles or 120 months, then every 20,000 miles or 24 months. The water pump belt needs its first inspection at 48,000 miles or 72 months, then every 8,000 miles or 12 months.|冷卻液項目指引擎。逆變器冷卻液首次在 120,000 英里或 120 個月更換，其後每 20,000 英里或 24 個月更換。水泵皮帶首次在 48,000 英里或 72 個月檢查，其後每 8,000 英里或 12 個月檢查。|冷却液项目指发动机。逆变器冷却液首次在 120,000 英里或 120 个月更换，其后每 20,000 英里或 24 个月更换。水泵皮带首次在 48,000 英里或 72 个月检查，其后每 8,000 英里或 12 个月检查。|냉각수 항목은 엔진 기준입니다. 인버터 냉각수는 처음 120,000마일 또는 120개월에 교환하고 이후 20,000마일 또는 24개월마다 교환하세요. 워터 펌프 벨트는 처음 48,000마일 또는 72개월에 점검하고 이후 8,000마일 또는 12개월마다 점검하세요.");
  }
  if(us&&b==="Genesis"&&y===2024&&s==="GV80 AWD"&&[2.5,3.5].includes(parseFloat(engine))&&!kind)return found({oil:[8000,12],air:[24000,36],rotate:[8000,12],cool:[120000,120,24000,24],brakeFluid:[48000,48],beltCheck:[48000,72,8000,12]},"https://www.notice-facile.com/en/manual/851538/hyundai%2Bgenesis-gv80-2024","specific",basic);


  // Kia owner manuals, Canadian normal and severe-use tables. Distinguish market, powertrain and model year.
  if((ca||us)&&b==="Kia"&&kind!=="Diesel"&&kind!=="FCEV"){
   const family=model.split(" ")[0],type=/Plug-in/i.test(model)?"P":/Hybrid|^Niro(?: FE| Touring)?$/i.test(model)?"H":ev?"E":"";
   const books={"CASeltos2021":["https://ownersmanuals2.com/kia/seltos-2021-owners-manual-86292/page-480",0,1],
    "CANiroH2021":["https://ownersmanuals2.com/kia/niro-hybrid-plug-in-hybrid-2021-owners-manual-86296/page-536",2],
    "CANiroP2021":["https://ownersmanuals2.com/kia/niro-hybrid-plug-in-hybrid-2021-owners-manual-86296/page-536",2]};
   const book=books[c+family+type+y];
   if(book){
    const profiles=[{"oil":[12000,12],"oilSevere":[6000,6],"rotate":[12000,0],"air":[48000,48],"cabin":[12000,12],"plug":[156000,0],"cool":[192000,120,48000,24]},
     {"oil":[10000,12],"oilSevere":[5000,6],"rotate":[10000,0],"air":[40000,48],"cabin":[10000,12],"plug":[70000,0],"cool":[192000,120,48000,24]},
     {"oil":[12000,12],"air":[48000,48],"plug":[150000,120],"rotate":[12000,0],"cabin":[24000,24]}];
    const alternate=family==="Seltos"?parseFloat(engine)===1.6:/Turbo/i.test(engine);
    const id=book[2]!==undefined&&alternate?book[2]:book[1];
    const note="Selected services from an archived copy of Kia’s owner’s manual. Match your driving conditions and oil grade to the manual. Follow the severe-use schedule where it applies. Only rotate tires between compatible positions.|以下保養項目來自第三方存檔的 Kia 原廠手冊。請核對行車環境及機油規格，符合嚴苛條件時按相應週期保養。輪胎只能在相容的位置之間換位。|以下保养项目来自第三方存档的 Kia 原厂手册。请核对行车环境及机油规格，符合严苛条件时按相应周期保养。轮胎只能在相容的位置之间换位。|기아 사용설명서 보관본에서 일부 정비 항목을 발췌했습니다. 주행 조건과 오일 등급을 사용설명서와 대조하고 해당되는 경우 가혹 조건 정비표를 따르세요. 타이어는 서로 맞는 위치끼리만 교환하세요.";
    if(family==="Seltos"){
     const page=n=>book[0].replace("page-480","page-"+n);
     return found(profiles[id],page(alternate?484:480),"specific",note,{sources:[page(alternate?484:480),page(alternate?486:482),guide]});
    }
    return found(profiles[id],book[0],"specific",note);
   }
  }

  // Kia owner manuals, U.S. Features & Functions guides. Distinguish market, powertrain and model year.
  if((ca||us)&&b==="Kia"&&kind!=="Diesel"&&kind!=="FCEV"){
   const family=model.split(" ")[0],type=/Plug-in/i.test(model)?"P":/Hybrid|^Niro(?: FE| Touring)?$/i.test(model)?"H":ev?"E":"";
   const books={"USForte2018":["https://manualmachine.com/kia/forte2018/2305629-owners-manual/",0,1],
    "USSoul2021":["https://www.carmanualsonline.info/kia-soul-2021-features-and-functions-guide/4/?srch=check",2,3],
    "USOptimaH2014":["https://www.carmanualsonline.info/kia-optima-hybrid-2014-features-and-functions-guide/?srch=tires",4],
    "USCadenza2014":["https://manuals.plus/m/b67b9f8926321241652dfa735f7b862dcfb240a01194ac0b741fa11ed5c5dba9",5],
    "USOptima2015":["https://www.carmanualsonline.info/kia-optima-2015-features-and-functions-guide/?srch=maintenance+schedule",4,6],
    "USSoulE2015":["https://www.carmanualsonline.info/kia-soul-ev-2015-features-and-functions-guide/?srch=maintenance",7],
    "USSoulE2017":["https://www.carmanualsonline.info/kia-soul-ev-2017-features-and-functions-guide/2/?srch=service",8],
    "USSportage2015":["https://www.carmanualsonline.info/kia-sportage-2015-features-and-functions-guide/?srch=service+schedule",9,10],
    "USSportage2016":["https://www.carmanualsonline.info/kia-sportage-2016-features-and-functions-guide/?srch=maintenance+schedule",0,11],
    "USNiroH2020":["https://manuals.plus/m/e7ca8ac8ae6925ad01da0a43bb82d5085c8137282516ec2dd84c23db48252c35",4],
    "USNiroE2020":["https://www.carmanualsonline.info/kia-niro-ev-2020-features-and-functions-guide/?srch=maintenance",12],
    "USNiroE2019":["https://www.carmanualsonline.info/kia-niro-ev-2019-features-and-functions-guide/?srch=maintenance+schedule",13],
    "USNiroE2021":["https://www.carmanualsonline.info/kia-niro-ev-2021-features-and-functions-guide/2/?srch=battery",12]};
   const book=books[c+family+type+y];
   if(book){
    const profiles=[{"oil":[7500,0],"rotate":[7500,0]},
     {"oil":[6500,0],"rotate":[7500,0]},
     {"oil":[7500,0],"rotate":[7500,0],"cabin":[7500,0],"air":[30000,0],"brakeFluid":[30000,0]},
     {"oil":[6000,0],"rotate":[6000,0],"cabin":[6000,0],"air":[24000,0]},
     {"oil":[7500,0],"rotate":[7500,0],"cabin":[15000,0]},
     {"oil":[7500,6],"rotate":[7500,6],"cabin":[15000,12],"air":[30000,24]},
     {"oil":[3000,6,5000,6],"rotate":[7500,0],"cabin":[15000,0]},
     {"rotate":[3750,6]},
     {"rotate":[3750,0],"cabin":[7500,0]},
     {"oil":[7500,12],"rotate":[7500,0],"air":[30000,0],"cabin":[15000,0]},
     {"oil":[3000,6,5000,6],"rotate":[7500,0],"air":[30000,0],"cabin":[15000,0]},
     {"oil":[3000,0,5000,0],"rotate":[7500,0]},
     {"rotate":[7500,0],"cabin":[15000,0]},
     {"cabin":[30000,0]}];
    const alternate=family==="Seltos"?parseFloat(engine)===1.6:/Turbo/i.test(engine);
    const id=book[2]!==undefined&&alternate?book[2]:book[1];
    const note="Selected milestones from an archived U.S. Kia Features & Functions Guide. Follow the owner’s manual for time limits, later visits and severe use. Only rotate tires between compatible positions.|資料來自第三方存檔的美國 Kia 功能指南，僅列部分項目。請按車主手冊確認時間限制、後續保養及嚴苛使用週期。輪胎只能在相容的位置之間換位。|数据来自第三方存档的美国 Kia 功能指南，仅列部分项目。请按车主手册确认时间限制、后续保养及严苛使用周期。轮胎只能在相容的位置之间换位。|기아 미국 사양 기능 안내서(Features & Functions Guide) 보관본에서 일부 정비 시점을 발췌했습니다. 기간 기준, 이후 정비 및 가혹 조건은 사용설명서를 따르세요. 타이어는 서로 맞는 위치끼리만 교환하세요.";
    return found(profiles[id],book[0],"specific",note);
   }
  }


  if(b==="Hyundai"){
    const L=parseFloat(engine);
    if(ca&&y===2022&&s==="ELANTRA HYBRID BLUE"&&kind==="HEV"&&L===1.6)return found({oil:[8000,6],cabin:[16000,12],air:[32000,24],plug:[160000,84]},"https://www.carmanualsonline.info/hyundai-elantra-hybrid-2022-owners-manual/?srch=oil+additives","specific","Inspect the hybrid starter-generator belt every 8,000 km or 6 months and replace it every 48,000 km or 24 months.|每 8,000 公里或 6 個月檢查混合動力啟動發電機皮帶，每 48,000 公里或 24 個月更換。|每 8,000 公里或 6 个月检查混合动力启动发电机皮带，每 48,000 公里或 24 个月更换。|하이브리드 시동 발전기 벨트는 8,000 km 또는 6개월마다 점검하고 48,000 km 또는 24개월마다 교환하세요.");
    if(ca&&y===2023&&s==="SONATA"&&!kind&&L===2.5&&["AS8","AM8"].includes(r.gear))return found({oil:[8000,6],rotate:[16000,12],cabin:[16000,12],air:[32000,24],brakeFluid:[48000,36],plug:[160000,84],cool:[192000,120,48000,24],...(r.gear==="AS8"?{at:[96000,0]}:{})},"https://www.carmanualsonline.info/amp/hyundai-sonata-2023-owners-manual/49","specific",r.gear==="AM8"?"Inspect dual-clutch transmission fluid every 60,000 km. The 96,000 km change applies to the conventional automatic.|雙離合變速箱油每 60,000 公里檢查一次。96,000 公里的換油週期適用於傳統自動變速箱。|双离合变速箱油每 60,000 公里检查一次。96,000 公里的换油周期适用于传统自动变速箱。|듀얼 클러치 변속기 오일은 60,000 km마다 점검하세요. 96,000 km 교환 주기는 일반 자동변속기에 적용됩니다.":basic);
    if(us&&y===2011&&s==="GENESIS COUPE"&&L===2)return found({oil:[3000,6,4800,6]},"https://charm.li/Hyundai/2011/Genesis%20Coupe%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Maintenance/Service%20Intervals/Normal%20Service%20Defined/","specific",basic);
    if(us&&y===2022&&kind==="HEV"&&/^SANTA FE HYBRID(?: BLUE)?$/.test(s)&&L===1.6)return found({oil:[8000,12],oilSevere:[5000,6],air:[24000,36],plug:[96000,0],rotate:[8000,0],cabin:[16000,12],cool:[80000,120,24000,24],brakeFluid:[48000,48]},"https://www.notice-facile.com/en/manual/2237241/hyundai%2Bsanta-fe-plugin-hybrid-limited-2022","specific","Inspect the hybrid starter-generator belt every 8,000 miles or 12 months and replace it every 64,000 miles or 48 months under normal conditions.|正常行駛時，每 8,000 英里或 12 個月檢查混合動力啟動發電機皮帶，每 64,000 英里或 48 個月更換。|正常行驶时，每 8,000 英里或 12 个月检查混合动力启动发电机皮带，每 64,000 英里或 48 个月更换。|일반 주행 시 하이브리드 시동 발전기 벨트는 8,000마일 또는 12개월마다 점검하고 64,000마일 또는 48개월마다 교환하세요.");
  }


  // Kia North America. Only the named chart or tire chapter applies.
  if((ca||us)&&b==="Kia"&&kind!=="Diesel"&&kind!=="FCEV"){
   const books={"CASoul2025":["SK3/2025/en_CA/topics/chapter8_4_1.html",1],
    "CASorento2025":["MQ4A/2025/en_CA/topics/chapter8_4_1.html",2],
    "CASorentoH2025":["MQ4KH/2025/en_CA/topics/chapter9_4_1.html",3],
    "CASorentoP2025":["MQ4KH/2025/en_CA/topics/chapter9_4_1.html",3],
    "CANiroH2026":["SG2/2026/en_CA/topics/chapter9_4_1.html",4],
    "CANiroP2026":["SG2/2026/en_CA/topics/chapter9_4_1.html",4],
    "CACarnival2026":["KA4/2026/en_CA/topics/chapter8_4_1.html",4],
    "CASeltos2027":["SP3K/2027/en_CA/topics/SP3-ICE-HEV-en_CA-2027-t0712.html",5],
    "CASeltosH2027":["SP3K/2027/en_CA/topics/SP3-ICE-HEV-en_CA-2027-t0712.html",6],
    "CAEV32027":["SV1M/2027/en_CA/topics/t00805.html",0],
    "CAEV42026":["CT1/2026/en_CA/topics/t00786.html",0],
    "CAEV42027":["CT1/2027/en_CA/topics/t00796.html",0],
    "CAEV52027":["OV1K/2027/en_CA/topics/t00819.html",0],
    "CAPV52027":["SW1K/2027/en_CA/topics/t00655.html",0],
    "CACarnival2027":["KA4/2027/en_CA/topics/t00816.html",0],
    "CASorentoH2027":["MQ4KH/2027/en_CA/topics/t00856.html",0],
    "CASorentoP2027":["MQ4KH/2027/en_CA/topics/t00856.html",0],
    "CACarnivalH2027":["KA4KH/2027/en_CA/topics/t00857.html",0],
    "CASportageH2027":["NQ5KH/2027/en_CA/topics/t00882.html",0],
    "CASportageP2027":["NQ5KH/2027/en_CA/topics/t00882.html",0],
    "USSorento2027":["MQ4A/2027/en_US/topics/MQ4a-ICE-en_US-2027-t0835.html",0],
    "CASorento2024":["MQ4A/2024/en_CA/topics/chapter8_16_2.html",0],
    "USSorentoH2024":["MQ4KH/2024/en_US/topics/t00821.html",0],
    "USSorentoP2024":["MQ4KH/2024/en_US/topics/t00821.html",0]};
   const family=model.split(" ")[0],type=/Plug-in/i.test(model)?"P":/Hybrid|^Niro(?: FE| Touring)?$/i.test(model)?"H":"";
   const book=books[c+family+type+y];
   if(book&&ev===/^(?:EV[345]|PV5)$/.test(family)){
    const [path,id]=book,url="https://ownersmanual.kia.com/full_webhelp/"+path;
    if(!id){
     const note="Only tire rotation has been verified here. Check Kia’s full schedule for all other services. Rotate only between compatible wheel positions and check uneven wear sooner.|目前僅核實輪胎換位週期。其他保養請參閱 Kia 完整時間表。只可在相容的車輪位置間換位，如磨損不均應提早檢查。|目前仅核实轮胎换位周期。其他保养请参阅 Kia 完整时间表。只可在相容的车轮位置间换位，如磨损不均应提早检查。|여기서는 타이어 위치 교환 주기만 확인했습니다. 그 밖의 정비 항목은 기아 정비표 전체를 확인하세요. 서로 호환되는 위치끼리만 타이어를 바꾸고, 편마모가 보이면 주기보다 일찍 점검하세요.";
     return found({rotate:[us?8000:family==="PV5"?10000:13000,0]},url,"specific",note);
    }
    const rules=id===1?{oil:[12000,12],rotate:[12000,12],cabin:[24000,24],air:[48000,48],brakeFluid:[48000,48],plug:[156000,0],cool:[192000,120,36000,24]}:
     {oil:[13000,12],rotate:[13000,12],cabin:[26000,24],air:[39000,36],brakeFluid:[78000,48],cool:[195000,120,39000,24]};
    if(id>=2&&id<=4)rules.oilSevere=[8000,6];
    if(id===3||(id===5&&parseFloat(engine)===1.6)||(id===2&&r.gear==="AM8"))rules.plug=[78000,0];
    if(id===4||(id===5&&parseFloat(engine)===2)||(id===2&&r.gear==="AS8"))rules.plug=[156000,0];
    const note="Selected items from Kia Canada’s maintenance chart. Follow earlier oil reminders and check which severe-use conditions apply to each row. Coolant here refers to the engine. Hybrids can have a separate inverter schedule.|以下為 Kia 加拿大保養表中的部分項目。請遵從較早出現的機油提示，並按每項規定核對嚴苛使用條件。所列為引擎冷卻液，混合動力車的逆變器可能另有保養週期。|以下为 Kia 加拿大保养表中的部分项目。请遵从较早出现的机油提示，并按每项规定核对严苛使用条件。所列为发动机冷却液，混合动力车的逆变器可能另有保养周期。|기아 캐나다 정비표의 일부 항목입니다. 엔진 오일 교환 알림이 먼저 뜨면 그에 따르고 각 항목에 해당하는 가혹 조건을 확인하세요. 여기서 냉각수는 엔진 냉각수를 뜻합니다. 하이브리드 차량은 인버터 냉각수 교환 주기가 별도로 정해져 있을 수 있습니다.";
    return found(rules,url,"specific",note,id===2?{sources:[url,"https://www.kia.ca/content/dam/marketing/content/vehicles/brochures/2025/sorento/MY25_Sorento_AUG26_ENG.pdf#page=7",guide]}:{});
   }
  }


  if(b==="Hyundai"&&!kind){
    const L=parseFloat(engine);
    if(ca&&s==="GENESIS AWD"&&y===2016&&[3.8,5].includes(L))return found({air:[48000,24],oilSevere:[6000,6]},"https://www.notice-facile.com/notice/1274851/hyundai%2Bgenesis-2016","specific","Check front and rear differential oil at 60,000 km or 48 months. Replace it after submersion. The shorter oil and filter interval is for severe driving.|每 60,000 公里或 48 個月檢查前後差速器油，浸水後更換。較短的機油和濾芯週期適用於嚴苛行駛條件。|每 60,000 公里或 48 个月检查前后差速器油，浸水后更换。较短的机油和滤芯周期适用于严苛行驶条件。|60,000 km 또는 48개월에 앞뒤 디퍼렌셜 오일을 점검하세요. 디퍼렌셜이 물에 잠겼다면 오일을 교환하세요. 엔진 오일과 필터의 단축 교환 주기는 가혹 조건에서 운행할 때 적용됩니다.");
    if(ca&&/^KONA(?: AWD)?$/.test(s)&&y===2023&&[1.6,2].includes(L))return found({},"https://www.manualslib.com/manual/3759584/Hyundai-Kona-2023.html?page=500","monitor","Follow the engine oil life alert or the maintenance limit in chapter 9, whichever comes first. Use the 1.6 turbo or 2.0 table for your engine even if the alert stays off.|按機油壽命提示或第 9 章保養期限更換機油，以先到者為準。即使沒有提示，仍要按 1.6 渦輪或 2.0 引擎的保養表進行。|按机油寿命提示或第 9 章保养期限更换机油，以先到者为准。即使没有提示，仍要按 1.6 涡轮或 2.0 发动机的保养表进行。|엔진 오일 수명 알림과 사용설명서 9장의 정비 기한 중 먼저 도래하는 시점에 정비하세요. 알림이 뜨지 않아도 차량의 엔진에 맞는 1.6 터보 또는 2.0 정비표를 따르세요.");
    if(us&&y===2027&&s==="VENUE"&&L===1.6)return found({oil:[8000,12]},"https://www.hyundaiusa.com/us/en/vehicles/venue","specific",basic);
  }


  // U.S. manuals and Features & Functions Guides, exact editions only.
  if(us&&b==="Kia"&&!kind){
   const turbo=/Turbo/i.test(engine);
   if(y===2017&&(s==="FORTE"||s==="FORTE 5")){
    const stem="https://www.easymanua.ls/kia/forte/manual?p=";
    const rules={oil:turbo?[6500,6]:[7500,12],oilSevere:turbo?[3000,6]:[3750,6],rotate:[7500,12],cabin:[15000,12]};
    return found(rules,stem+473,"specific","Selected items from the archived U.S. Forte manual, pages 473 and 486. Check the severe-use list before choosing your oil interval.|節錄自第三方存檔的美國 Forte 車主手冊第 473 及 486 頁。請先核對嚴苛使用條件，再選擇換油週期。|节录自第三方存档的美国 Forte 车主手册第 473 及 486 页。请先核对严苛使用条件，再选择换油周期。|미국용 포르테 사용설명서 보관본 473쪽과 486쪽의 일부 항목입니다. 엔진 오일 교환 주기를 정하기 전에 가혹 조건 목록을 확인하세요.",{sources:[stem+473,stem+486,"https://ownersmanual.kia.com/full_webhelp/YD/2017/en_US/manual/2017%20Forte%20OM.pdf",guide]});
   }
   const sport=y===2017&&/^SPORTAGE\b/.test(s),seltos=y===2021&&/^SELTOS\b/.test(s);
   if(sport||seltos){
    const url="https://www.dezosmanuals.com/wp-content/uploads/2021/09/"+(sport?"2017-Kia-Sportage-FFG.pdf#page=42":"2021-Kia-Seltos-FFG.pdf#page="+(turbo?58:62));
    const rules=sport?{oil:[turbo?6500:7500,0],rotate:[7500,0],cabin:[15000,0],air:[30000,0]}:
      turbo?{oil:[6000,0],rotate:[6000,0],cabin:[6000,0],air:[24000,0]}:{oil:[7500,0],rotate:[7500,0],cabin:[7500,0],air:[30000,0]};
    return found(rules,url,"specific","Selected mileage intervals from Kia’s archived U.S. Features & Functions Guide through 60,000 miles. Use the owner’s manual for calendar limits, severe driving and later visits.|以下里程週期節錄自第三方存檔的 Kia 美國功能指南，涵蓋首 60,000 英里。請查閱車主手冊確認時間限制、嚴苛使用及後續保養。|以下里程周期节录自第三方存档的 Kia 美国功能指南，涵盖首 60,000 英里。请查阅车主手册确认时间限制、严苛使用及后续保养。|미국용 기아 주요 기능 안내서(Features & Functions Guide) 보관본에서 60,000마일까지의 주행거리별 정비 주기 일부를 발췌했습니다. 기간 기준, 가혹 조건 및 이후 정비 일정은 사용설명서를 확인하세요.");
   }
  }


  if(b==="Hyundai"&&(ca||us)){
    const L=parseFloat(engine), nine=/^IONIQ 9(?: AWD(?: PERFORMANCE)?| RWD)?$/.test(s);
    if(kind==="BEV"&&((y===2026&&(nine||(ca&&s==="KONA ELECTRIC")||(us&&s==="IONIQ 5 N")))||(us&&y===2024&&/^KONA ELECTRIC (LONG|STANDARD) RANGE$/.test(s)))){
      const note=nine?"Use the original market. Canada lists tire rotation at 12,000 km or 12 months and first coolant replacement at 192,000 km or 120 months. The US lists 8,000 miles or 12 months and 120,000 miles or 120 months respectively.|按原銷售市場查閱。加拿大每 12,000 公里或 12 個月換位，首次更換冷卻液為 192,000 公里或 120 個月。美國則分別為 8,000 英里或 12 個月，以及 120,000 英里或 120 個月。|按原销售市场查阅。加拿大每 12,000 公里或 12 个月换位，首次更换冷却液为 192,000 公里或 120 个月。美国则分别为 8,000 英里或 12 个月，以及 120,000 英里或 120 个月。|차량이 처음 판매된 시장의 기준을 따르세요. 캐나다의 타이어 위치 교환 주기는 12,000 km 또는 12개월이며, 최초 냉각수 교환 시점은 192,000 km 또는 120개월입니다. 미국은 각각 8,000마일 또는 12개월, 120,000마일 또는 120개월입니다.":basic;
      if(ca)return found({visit:[12000,12],rotate:[12000,12],cabin:[24000,24],brakeFluid:[48000,48],cool:nine?[192000,120,36000,24]:[200000,120,40000,24]},nine?"https://ownersmanual.hyundai.com/full_webhelp/ME/2026/en_CA/ide5a68be4678.html":"https://ownersmanual.hyundai.com/full_webhelp/SX2EV/2026/en_CA/ide5a68be4678.html","specific",note);
      return found({rotate:[8000,12],cabin:[16000,24],brakeFluid:[48000,48],cool:[120000,120,24000,24]},nine?"https://ownersmanual.hyundai.com/full_webhelp/MEa/2026/en_US/zbl_t3k_ndc.html":y===2024?"https://ownersmanual.hyundai.com/full_webhelp/SX2EV/2024/en_US/idc415036e46f.html":"https://ownersmanual.hyundai.com/full_webhelp/NE1N/2026/en_US/idc415036e46f.html","specific",note);
    }
    const dn8=y===2024&&/^SONATA (AWD|FWD)$/.test(s)&&L===2.5;
    const cn7=y===2026&&/^ELANTRA(?: NON-ISG| W\/STOP-START)?$/.test(s)&&[1.6,2].includes(L);
    if(us&&!kind&&(dn8||cn7))return found({oil:[8000,12],rotate:[8000,12],cabin:[16000,24],air:[24000,36],plug:[/turbo/i.test(engine)?48000:96000,0],brakeFluid:[48000,48],cool:[120000,120,24000,24],beltCheck:[48000,72,8000,12]},dn8?"https://ownersmanual.hyundai.com/full_webhelp/DN8/2024/en_US/topic_ybb_1yh_lwb.html":"https://ownersmanual.hyundai.com/full_webhelp/CN7/2026/en_US/id65c760da87c.html","specific","These limits assume the specified full synthetic oil. Use the severe schedule for a lower oil grade or severe driving.|以上週期以指定的全合成機油為準。使用較低等級機油或用車環境嚴苛時，請參照嚴苛保養表。|以上周期以指定的全合成机油为准。使用较低等级机油或用车环境严苛时，请参照严苛保养表。|이 주기는 지정된 완전 합성 엔진 오일을 사용할 때 적용됩니다. 등급이 낮은 오일을 사용하거나 가혹 조건에서 운행하면 가혹 조건 정비표를 따르세요.");
  }


  // Exact Canadian 2008 and U.S. 2022 owner manual editions, archived by Notice Facile.
  if(b==="Kia"){
   if(ca&&y===2008&&!kind&&(s==="MAGENTIS"||s==="SPECTRA")){
    const magentis=s==="MAGENTIS";
    const rules={oil:magentis?[8000,4]:[6000,6],cool:[48000,24],air:[48000,24],brakeFluid:[64000,32],rotate:[12000,0],[r.gear.startsWith("M")?"mt":"at"]:[32000,16]};
    if(magentis)rules.plug=[160000,0];
    return found(rules,magentis?"https://www.notice-facile.com/en/manual/1683955/kia%2Bmagentis-2008":"https://www.notice-facile.com/en/manual/2309423/kia%2Bspectra-2008","specific","Selected Canadian maintenance items from an archived Kia owner’s manual. Check the original manual for your spark plug type, timing belt and any severe-use limits.|節錄自第三方存檔的加拿大 Kia 車主手冊。請核對原廠手冊中的火咀種類、正時皮帶及嚴苛使用規定。|节录自第三方存档的加拿大 Kia 车主手册。请核对原厂手册中的火花塞种类、正时皮带及严苛使用规定。|기아 사용설명서 보관본에 수록된 캐나다용 정비 항목 중 일부입니다. 점화 플러그 종류, 타이밍 벨트 및 가혹 조건별 정비 기한은 차량의 원본 사용설명서를 확인하세요.");
   }
   if(us&&y===2022&&/^NIRO(?: FE| TOURING| PLUG-IN HYBRID)?$/.test(s)&&["HEV","PHEV"].includes(kind)&&engine.startsWith("1.6 ")){
    return found({oil:[8000,12],oilSevere:[5000,6],rotate:[8000,0],plug:[96000,0],brakeFluid:[48000,48],air:[24000,36],cool:[120000,120,24000,24]},"https://www.notice-facile.com/en/manual/1652282/kia%2Bniro-2022","specific","Selected services from an archived U.S. Kia Niro hybrid and plug-in hybrid manual. Use the shorter oil interval for severe driving or oil that does not meet Kia’s specification.|節錄自第三方存檔的美國 Kia Niro 混能及插電式混能車手冊。嚴苛行車或機油不符合原廠規格時，請按較短週期換油。|节录自第三方存档的美国 Kia Niro 混动及插电式混动车手册。严苛驾驶或机油不符合原厂规格时，请按较短周期换油。|미국용 기아 니로 하이브리드 및 플러그인 하이브리드 사용설명서 보관본의 일부 정비 항목입니다. 가혹 조건에서 운행하거나 기아 규격에 맞지 않는 오일을 사용하면 엔진 오일 교환 주기를 단축하세요.");
   }
  }


  if(ca&&b==="Genesis"&&s==="GV60 PERFORMANCE AWD"&&y===2027&&kind==="BEV")return found({visit:[12000,12],rotate:[12000,12],brakeFluid:[48000,48],cabin:[24000,24],cool:[200000,120,40000,24]},"https://ownersmanual.genesis.com/full_webhelp/JW/2027/en_CA/idf65ecf8f9d3.html","specific",basic);


  // Selected items from exact Kia owner manuals and abbreviated U.S. Features & Functions Guides.
  if(b==="Kia"&&(ca||us)){
   function manualItems(rules,...urls){
    return found(rules,urls[0],"specific","Selected services from an archived copy of the Kia owner’s manual. Check the severe-use schedule, fluid grades and equipment for your vehicle before planning a visit.|節錄自第三方存檔的 Kia 車主手冊。請按車輛配備核對嚴苛使用週期和油液規格。|节录自第三方存档的 Kia 车主手册。请按车辆配置核对严苛使用周期和油液规格。|기아 사용설명서 보관본의 일부 정비 항목입니다. 정비 일정을 잡기 전에 차량에 해당하는 가혹 조건 정비표와 각종 오일·냉각수 등의 규격, 장착 사양을 확인하세요.",{sources:[...urls,guide]});
   }
   function mileageItems(rules,url){
    return found(rules,url,"specific","Selected early mileage intervals from an archived U.S. Kia Features & Functions Guide. The owner’s manual sets calendar limits, shorter severe-use intervals and later visits.|里程節錄自第三方存檔的美國 Kia 功能指南，僅涵蓋初期保養。請查閱車主手冊的時間限制、嚴苛使用週期及後續保養。|里程节录自第三方存档的美国 Kia 功能指南，仅涵盖初期保养。请查阅车主手册的时间限制、严苛使用周期及后续保养。|미국용 기아 주요 기능 안내서(Features & Functions Guide) 보관본에서 초기 주행거리별 정비 주기 일부를 발췌했습니다. 기간 기준, 가혹 조건에서의 단축 주기 및 이후 정비 일정은 사용설명서를 따르세요.");
   }
   if(us&&y===2007&&s==="OPTIMA"&&!kind&&engine.startsWith("2.4 ")){
    const root="https://charm.li/Kia/2007/Optima%20L4-2.4L%20VIN%203/Repair%20and%20Diagnosis/Maintenance/Service%20Intervals/Normal%20Service/";
    const sources=[root+"15000%20MI%20or%2024000%20KM/",root+"22500%20MI%20or%2036000%20KM/",root+"37500%20MI%20or%2060000%20KM/",guide];
    return found({oil:[7500,6],rotate:[7500,6]},sources[0],"specific","U.S. 2.4 L VIN 3 normal-use items from the Operation CHARM workshop manual archive. Check the owner’s manual for severe driving.|節錄自 Operation CHARM 存檔的美國 2.4 公升 VIN 3 維修手冊。嚴苛行車請核對原廠手冊。|节录自 Operation CHARM 存档的美国 2.4 升 VIN 3 维修手册。严苛驾驶请核对原厂手册。|Operation CHARM 정비 매뉴얼 자료실에 수록된 미국 사양 2.4 L 엔진(VIN 코드 3)의 일반 주행 기준 항목입니다. 가혹 조건에서의 정비 주기는 사용설명서를 확인하세요.",{sources});
   }
   if(ca&&y===2011&&/^BORREGO(?: 4WD)?$/.test(s)&&!kind)return manualItems({oil:[8000,4],air:[48000,24],cool:[48000,24],plug:[160000,0]},"https://www.carmanualsonline.info/kia-borrego-2011-1-g-owner-s-manual/?srch=fuel+filter","https://www.carmanualsonline.info/amp/kia-borrego-2011-1-g-owner-s-manual/");
   if(ca&&y===2012&&s==="OPTIMA HYBRID"&&kind==="HEV")return manualItems({oil:[12000,12],air:[48000,24],cabin:[24000,12]},"https://www.carmanualsonline.info/kia-optima-hybrid-2012-3-g-owner-s-manual/31","https://www.carmanualsonline.info/kia-optima-hybrid-2012-3-g-owner-s-manual/?srch=fuel+pump","https://www.carmanualsonline.info/amp/kia-optima-hybrid-2012-3-g-owner-s-manual/");
   if(ca&&y===2014&&s==="RONDO"&&engine.startsWith("2.0 ")&&!kind)return manualItems({oil:[12000,12],rotate:[12000,12],cabin:[24000,12],cool:[192000,120,48000,24]},"https://www.carmanualsonline.info/kia-rondo-2014-3-g-owner-s-manual/43","https://www.carmanualsonline.info/kia-rondo-2014-3-g-owner-s-manual/44","https://www.carmanualsonline.info/kia-rondo-2014-3-g-owner-s-manual/");
   if(ca&&s==="NIRO PLUG-IN HYBRID"&&kind==="PHEV"&&[2019,2022].includes(y)){
    const rules={oil:[12000,12],rotate:[12000,0],plug:[150000,120],cool:[192000,120,48000,24]};
    if(y===2022)Object.assign(rules,{oilSevere:[8000,6],brakeFluid:[48000,48]});
    return manualItems(rules,y===2019?"https://manualzz.com/doc/61124454/kia-2019-niro-owner-manual":"https://www.manualzz.com/doc/62967235/kia-niro-hybrid-ev-2022-owner-manual");
   }
   if(us&&y===2018&&s==="K900"&&!kind)return manualItems({oil:[7500,12],rotate:[7500,6],cabin:[15000,12],cool:[120000,120,30000,24]},"https://www.carmanualsonline.info/kia-k900-2018-owners-manual/?srch=maintenance+schedule","https://www.carmanualsonline.info/kia-k900-2018-owners-manual/44");
   if(us&&y===2018&&/^NIRO(?: FE| TOURING)?$/.test(s)&&kind==="HEV")return manualItems({oil:[7500,12],rotate:[7500,0],cabin:[15000,12],air:[30000,24],plug:[105000,84],cool:[120000,120,30000,24]},"https://www.carmanualsonline.info/kia-niro-2018-owners-manual/?srch=service+schedule","https://www.carmanualsonline.info/amp/kia-niro-2018-owners-manual/49","https://www.carmanualsonline.info/kia-niro-2018-owners-manual/1");
   if(us&&y===2018&&s==="OPTIMA PLUG-IN HYBRID"&&kind==="PHEV")return manualItems({oil:[7500,12],rotate:[7500,0],cabin:[15000,12],air:[30000,24],plug:[105000,84]},"https://www.carmanualsonline.info/kia-optima-hybrid-2018-owners-manual/43","https://www.carmanualsonline.info/kia-optima-hybrid-2018-owners-manual/","https://www.carmanualsonline.info/kia-optima-phev-2018-features-and-functions-guide/?srch=maintenance+schedule");
   if(us&&y===2017&&/^SEDONA(?: SX| SXL)?$/.test(s)&&!kind)return mileageItems({oil:[7500,0],rotate:[7500,0],cabin:[15000,0],air:[30000,0]},"https://www.carmanualsonline.info/kia-sedona-2017-features-and-functions-guide/?srch=maintenance+schedule");
   if(us&&y===2022&&/^SELTOS (AWD|FWD)$/.test(s)&&!kind){
    const turbo=/Turbo/i.test(engine);
    const rules={oil:[turbo?6000:7500,0],rotate:[turbo?6000:7500,0],cabin:[15000,0],air:[turbo?24000:30000,0]};
    if(turbo)rules.plug=[42000,0];
    return mileageItems(rules,"https://www.carmanualsonline.info/kia-seltos-2022-features-and-functions-guide/?srch=maintenance");
   }
   if(us&&y===2021&&s==="SORENTO HYBRID"&&kind==="HEV")return mileageItems({oil:[6000,0],rotate:[6000,0],air:[24000,0],plug:[42000,0]},"https://www.carmanualsonline.info/kia-sorento-hybrid-2021-features-and-functions-guide/7");
   if(us&&y===2022&&(/^SORENTO HYBRID (AWD|FWD)$/.test(s)&&kind==="HEV"||s==="SORENTO PLUG-IN HYBRID"&&kind==="PHEV"))return mileageItems({oil:[8000,0],rotate:[8000,0],air:[24000,0],cabin:[16000,0],plug:[48000,0],brakeFluid:[48000,0]},kind==="PHEV"?"https://www.carmanualsonline.info/kia-sorento-phev-2022-features-and-functions-guide/?srch=power+steering+fluid":"https://www.carmanualsonline.info/kia-sorento-hybrid-2022-features-and-functions-guide/2/?srch=park+assist");
  }

  if(ca&&b==="Hyundai"&&y===2021&&/^PALISADE(?: AWD)?$/.test(s)&&parseFloat(engine)===3.8&&!kind)return found({oil:[12000,12],air:[36000,36],cabin:[12000,12],rotate:[12000,0],plug:[156000,0],beltCheck:[96000,72,24000,24],cool:[192000,120,48000,24],brakeFluid:[48000,48]},"https://device.report/m/67159761eb566c40bb4790255b7a61524edd01d41b3d8575ef9bc327b65ed09c","specific","Hyundai Canada, pages 7-7 to 7-11, normal use. Frequent short trips, road salt, heavy traffic and towing can require earlier service. On AWD models, replace oil in any submerged transfer case or rear differential.|加拿大 Hyundai 車主手冊第 7-7 至 7-11 頁所列為一般使用週期。經常短途行駛、路面撒鹽、塞車或拖曳可能需要提早保養。四輪驅動車型的分動箱或後差速器若浸水，應更換該部件的油液。|加拿大 Hyundai 车主手册第 7-7 至 7-11 页所列为一般使用周期。经常短途行驶、路面撒盐、堵车或拖曳可能需要提前保养。四轮驱动车型的分动箱或后差速器若浸水，应更换该部件的油液。|현대자동차 캐나다 사용설명서 7-7~7-11쪽의 일반 주행 기준입니다. 잦은 단거리 주행, 제설염이 뿌려진 도로, 심한 교통 체증 또는 견인 시에는 정비 시기를 앞당겨야 할 수 있습니다. AWD 차량에서 트랜스퍼 케이스나 뒤 디퍼렌셜이 물에 잠겼다면 해당 부품의 오일을 교환하세요.");
  if(ca&&b==="Hyundai"&&y===2016&&!kind&&[2,2.4].includes(parseFloat(engine))){
    const turbo=parseFloat(engine)===2;
    const shared=turbo?{oil:[5000,6,8000,6],oilSevere:[5000,3]}:{oil:[12000,12],oilSevere:[6000,6]};
    const beltCheck=[96000,72,24000,24],air=[48000,24];
    if(/^SONATA(?: SPORT\/LIMITED)?$/.test(s))return found({...shared,beltCheck,air,cool:[192000,120,48000,24]},"https://www.carmanualsonline.info/hyundai-sonata-2016-manuel-du-propri%C3%A9taire-in-french/62","specific",basic);
    if(/^SANTA FE SPORT(?: AWD)?$/.test(s))return found({...shared,beltCheck,air,cabin:[24000,12],rotate:[12000,6],cool:[96000,60,48000,24],plug:turbo?[72000,36]:[168000,84]},"https://www.carmanualsonline.info/hyundai-santa-fe-sport-2016-manuel-du-propri%C3%A9taire-in-french/75","specific","Hyundai Canada, pp. 7-9 to 7-34. For towing, replace automatic transmission fluid every 96,000 km and AWD transfer case and rear axle oils every 120,000 km. Change the affected AWD oil after submersion at any mileage.|加拿大 Hyundai 手冊第 7-9 至 7-34 頁。拖曳時，自排變速箱油每 96,000 公里更換，四輪驅動分動箱和後軸油每 120,000 公里更換。若分動箱或後軸浸水，應立即更換相關油液。|加拿大 Hyundai 手册第 7-9 至 7-34 页。拖曳时，自动变速箱油每 96,000 公里更换，四轮驱动分动箱和后轴油每 120,000 公里更换。若分动箱或后轴浸水，应立即更换相关油液。|현대자동차 캐나다 사용설명서 7-9~7-34쪽 기준입니다. 견인 시 자동변속기 오일은 96,000 km마다, AWD 트랜스퍼 케이스와 뒤 차축 오일은 120,000 km마다 교환하세요. AWD 부품이 물에 잠겼다면 주행거리와 관계없이 해당 부품의 오일을 교환하세요.");
  }

  // Kia Canada. Keep HEV and PHEV inverter limits separate from engine coolant.
  if(ca&&b==="Kia"){
   const carnival=y===2025&&s==="CARNIVAL HYBRID"&&kind==="HEV";
   const sorento=y===2026&&(s==="SORENTO HYBRID AWD"&&kind==="HEV"||s==="SORENTO PLUG-IN HYBRID"&&kind==="PHEV");
   const niro=y===2024&&(/^NIRO(?: FE)?$/.test(s)&&(!kind||kind==="HEV")||s==="NIRO PLUG-IN HYBRID"&&kind==="PHEV");
   const sportage=y===2027&&/^SPORTAGE(?: AWD)?$/.test(s)&&!kind&&engine.startsWith("2.5 ");
   const note="Selected items from a third-party archive of Kia Canada’s owner’s manual. Match the engine and severe-use conditions before using the intervals.|以下項目節錄自第三方存檔的加拿大 Kia 車主手冊。請先核對引擎及嚴苛行車條件。|以下项目节录自第三方存档的加拿大 Kia 车主手册。请先核对发动机及严苛驾驶条件。|외부 자료실에 보관된 기아 캐나다 사용설명서의 일부 항목입니다. 정비 주기를 적용하기 전에 엔진과 가혹 조건이 차량에 맞는지 확인하세요.";
   if((carnival||sorento||niro)&&engine.startsWith("1.6 ")||sportage){
    const url=niro?"https://manuals.plus/m/466cad442cbc910257646ca6471259b90f060886c76780b8b2287bdd55a71a57_optim.pdf#page=506":sportage?"https://device.report/m/e4e9349eccd7be0894ec7cc1ea014221ca4d991f6eb1ab0f14be0a99d6a5e5a3":"https://ownersmanual.kia.com/full_webhelp/"+(carnival?"KA4KH/2025":"MQ4KH/2026")+"/en_CA/topics/chapter9_4_1.html";
    const rules={oil:[13000,12],oilSevere:[8000,6],rotate:[13000,niro?0:12],air:[39000,36],cabin:[26000,24],brakeFluid:[78000,48],plug:[niro||sportage?156000:78000,0],cool:[195000,120,39000,24]};
    const cooling=kind==="PHEV"?"The coolant interval shown is for the engine. The inverter coolant has a separate limit of 52,000 km or 36 months.|此處列出引擎冷卻液週期。逆變器冷卻液須每 52,000 公里或 36 個月更換。|此处列出发动机冷却液周期。逆变器冷却液须每 52,000 公里或 36 个月更换。|표시된 냉각수 교환 주기는 엔진에 적용됩니다. 인버터 냉각수는 별도로 52,000 km 또는 36개월마다 교환하세요.":"The coolant interval shown covers the engine. Check the manual separately for inverter coolant where fitted.|此處列出引擎冷卻液週期。如配備逆變器，請另查其冷卻液週期。|此处列出发动机冷却液周期。如配备逆变器，请另查其冷却液周期。|표시된 냉각수 교환 주기는 엔진에 적용됩니다. 인버터 냉각수를 사용하는 차량은 사용설명서에서 해당 주기를 별도로 확인하세요.";
    const label=niro||sportage?note:"Selected services from Kia Canada’s manual. Check which severe-use conditions apply.|資料節錄自加拿大 Kia 手冊。請核對適用的嚴苛行車條件。|资料节录自加拿大 Kia 手册。请核对适用的严苛驾驶条件。|기아 캐나다 사용설명서의 일부 정비 항목입니다. 어떤 가혹 조건에 해당하는지 확인하세요.";
    return found(rules,url,"specific",sportage?label:label.split("|").map((t,i)=>t+" "+cooling.split("|")[i]).join("|"));
   }
   if(y===2022&&!kind&&/^SPORTAGE(?: AWD)?$/.test(s)&&/^2\.[04] /.test(engine)){
    const turbo=engine.startsWith("2.0 "),km=turbo?10000:12000;
    return found({oil:[km,12],oilSevere:[turbo?5000:6000,6],rotate:[km,0],air:[4*km,48],cabin:[2*km,24],plug:[turbo?70000:156000,0],cool:turbo?[200000,120,50000,24]:[192000,120,48000,24]},"https://device.report/m/4967dc965b40b7bf4527c7b730e2275c55f4d6accd0e82f5260a95e6ac8d4d0d","specific",note);
   }
   if(y===2019&&engine.startsWith("2.0 ")&&(s==="OPTIMA HYBRID"&&kind==="HEV"||s==="OPTIMA PLUG-IN HYBRID"&&kind==="PHEV")){
    return found({oil:[12000,12],oilSevere:[6000,6],rotate:[12000,0],air:[48000,48],cabin:[12000,12],plug:[156000,0],cool:[192000,120,48000,24]},"https://device.report/m/dd36147eaac11b0fd5276a0c63767bab174d5938d93a062ee22d78c14fad88ec","specific",note);
   }
  }

  if(us&&b==="Hyundai"&&y===2018&&s==="ELANTRA"&&parseFloat(engine)===1.4&&!kind&&/AM7/.test(r.gear))return found({oil:[6000,12],oilSevere:[3000,6],air:[18000,36],cabin:[6000,12],rotate:[6000,0],plug:[42000,0],beltCheck:[60000,72,12000,24],cool:[120000,120,30000,24]},"https://www.dezosmanuals.com/wp-content/uploads/2021/07/2018-Hyundai-Elantra-ADA-OM.pdf#page=487","specific","Kappa 1.4 T-GDI, pp. 7-14 to 7-18. Under specified severe conditions such as towing or driving on salted roads, replace dual-clutch transmission fluid every 72,000 miles.|Kappa 1.4 T-GDI，第 7-14 至 7-18 頁。在拖曳或行駛於撒鹽道路等指定的嚴苛條件下，每 72,000 英里更換雙離合器變速箱油。|Kappa 1.4 T-GDI，第 7-14 至 7-18 页。在拖曳或行驶于撒盐道路等指定的严苛条件下，每 72,000 英里更换双离合器变速箱油。|카파 1.4 T-GDI, 7-14~7-18쪽 기준입니다. 견인이나 제설염이 뿌려진 도로 주행 등 지정된 가혹 조건에서는 듀얼 클러치 변속기 오일을 72,000마일마다 교환하세요.");

  if(ca&&b==="Kia"&&!kind){
   const rio=s==="RIO"&&(y===2007||y===2008)&&/^1\.6\b/.test(engine)&&/^(A4|M5)$/.test(r.gear);
   const mag=s==="MAGENTIS"&&y===2006&&/^2\.[47]\b/.test(engine)&&r.gear==="A4";
   if(rio||mag){
    const url=mag?"https://manuals.plus/m/9e201d3ee498c89488cd79fee7bd4861cac2d653aef9bab807f9d53ae65b75d2.pdf#page=179":y===2007?"https://manuals.plus/m/2ad8cbad64093810fdcc7891e6f9ba7c8d162a7ce9aa2f00ef7bf52f1f52fc8f.pdf#page=181":"https://manuals.plus/m/50736ccc539640004e06b83eb262d0f43ced8d964748baaf68b68a536d53a81e.pdf#page=179";
    const q={oil:mag?[8000,4]:[6000,6],air:[48000,24],cool:[48000,24],brakeFluid:[64000,32],rotate:[12000,0],plug:mag?[96000,48]:[48000,24]};
    if(r.gear==="M5")q.mt=[32000,16];
    else q.at=mag?[56000,28]:[32000,16];
    return found(q,url,"specific","Selected items from the archived Canadian Kia manual. The chart also marks timing belt replacement at 96,000 km or 48 months, whichever comes first. Check the manual for inspections and dusty conditions.|節錄自存檔的加拿大 Kia 車主手冊。正時皮帶列於 96,000 公里或 48 個月更換，以先到者為準。檢查項目及多塵環境的保養請參閱手冊。|节录自存档的加拿大 Kia 车主手册。正时皮带列于 96,000 公里或 48 个月更换，以先到者为准。检查项目及多尘环境的保养请参阅手册。|캐나다용 기아 사용설명서 보관본의 일부 항목입니다. 정비표에는 타이밍 벨트도 96,000 km 또는 48개월 중 먼저 도달하는 시점에 교환하도록 명시되어 있습니다. 점검 항목과 먼지가 많은 환경에서의 정비 기준은 사용설명서를 확인하세요.");
   }
  }

  if(us&&b==="Hyundai"&&y===2024&&s==="VENUE"&&parseFloat(engine)===1.6&&!kind)return found({oil:[8000,12],oilSevere:[5000,6],air:[32000,48],beltCheck:[48000,72,8000,12],plug:[96000,0],cool:[120000,120,24000,24],rotate:[8000,12],brakeFluid:[60000,48]},"https://ownersmanual.hyundai.com/full_pdf/QX/2024/en_US#page=332","specific","Replace IVT fluid at 60,000-mile intervals under the listed severe conditions, including towing. See the severe-use table in the manual.|在指定的嚴苛條件下（包括拖曳），每 60,000 英里更換一次 IVT 變速箱油。請參閱車主手冊的嚴苛使用表。|在指定的严苛条件下（包括拖曳），每 60,000 英里更换一次 IVT 变速箱油。请参阅车主手册的严苛使用表。|견인을 포함해 사용설명서에 명시된 가혹 조건에서는 IVT 오일을 60,000마일마다 교환하세요. 사용설명서의 가혹 조건 정비표를 참고하세요.");

  if(us&&b==="Hyundai"&&!kind&&(y===2013&&s==="GENESIS COUPE"&&[2,3.8].includes(parseFloat(engine))||y===2014&&s==="EQUUS"&&parseFloat(engine)===5)){
    const coupe=y===2013,turbo=coupe&&parseFloat(engine)===2;
    const schedule={oil:turbo?[3000,6,5000,6]:[7500,12],oilSevere:turbo?[3000,3]:[3750,6],air:[30000,0],cabin:[15000,0],rotate:[7500,0],beltCheck:[60000,48,15000,12],plug:turbo?[45000,36]:[105000,coupe?84:0]};
    if(coupe)schedule.cool=[120000,120,30000,24];
    const note=/^Manual/.test(r.gear)?"For severe use, Hyundai lists manual transmission and rear differential fluid every 80,000 miles. Confirm the applicable conditions in your manual.|在嚴苛條件下，現代列出每 80,000 英里更換手排變速箱油與後差速器油。詳情請參閱車主手冊。|在严苛条件下，现代列出每 80,000 英里更换手动变速箱油与后差速器油。详情请参阅车主手册。|현대자동차의 가혹 조건 정비표에 따르면 수동변속기와 뒤 디퍼렌셜 오일은 80,000마일마다 교환합니다. 해당 조건은 차량 사용설명서에서 확인하세요.":"For severe use, Hyundai lists automatic transmission fluid every 60,000 miles. Confirm the applicable conditions in your manual.|在嚴苛條件下，現代列出每 60,000 英里更換自排變速箱油。詳情請參閱車主手冊。|在严苛条件下，现代列出每 60,000 英里更换自动变速箱油。详情请参阅车主手册。|현대자동차의 가혹 조건 정비표에 따르면 자동변속기 오일은 60,000마일마다 교환합니다. 해당 조건은 차량 사용설명서에서 확인하세요.";
    return found(schedule,coupe?"https://manualzz.com/doc/23684040/hyundai-genesis-coupe-quick-reference-manual":"https://www.manualslib.com/manual/779784/Hyundai-Equus.html","specific",note);
  }

  if(us&&b==="Hyundai"&&y===2011&&s==="GENESIS COUPE"&&parseFloat(engine)===3.8&&!kind){
    const manualGear=/^Manual/.test(r.gear);
    return found({oil:[7500,12],oilSevere:[3750,6],air:[30000,0],cabin:[15000,0],beltCheck:[60000,48,15000,12],cool:[120000,120,30000,24]},"https://www.manualslib.com/manual/1252459/Hyundai-Genesis-Coupe-2011.html","specific",manualGear?"For severe use, Hyundai lists manual transmission fluid every 80,000 miles and rear axle oil every 60,000 miles. Confirm the conditions in your manual.|在嚴苛條件下，現代列出每 80,000 英里更換手排變速箱油，每 60,000 英里更換後軸油。請核對車主手冊。|在严苛条件下，现代列出每 80,000 英里更换手动变速箱油，每 60,000 英里更换后轴油。请核对车主手册。|현대자동차의 가혹 조건 정비표에 따르면 수동변속기 오일은 80,000마일마다, 뒤 차축 오일은 60,000마일마다 교환합니다. 해당 조건은 차량 사용설명서에서 확인하세요.":"For severe use, Hyundai lists automatic transmission fluid every 62,500 miles and rear axle oil every 60,000 miles. Confirm the conditions in your manual.|在嚴苛條件下，現代列出每 62,500 英里更換自排變速箱油，每 60,000 英里更換後軸油。請核對車主手冊。|在严苛条件下，现代列出每 62,500 英里更换自动变速箱油，每 60,000 英里更换后轴油。请核对车主手册。|현대자동차의 가혹 조건 정비표에 따르면 자동변속기 오일은 62,500마일마다, 뒤 차축 오일은 60,000마일마다 교환합니다. 해당 조건은 차량 사용설명서에서 확인하세요.");
  }

  if(us&&b==="Hyundai"&&s==="GENESIS"&&y===2009&&!kind&&[3.8,4.6].includes(parseFloat(engine)))return found({oil:[7500,12],oilSevere:[3000,3],air:[30000,0],cabin:[10000,12],cool:[60000,60,30000,24],plug:[100000,120],beltCheck:[30000,0]},"https://www.manualslib.com/manual/1035167/Hyundai-Genesis-2009.html","specific",basic);
  if(us&&b==="Genesis"&&s==="ELECTRIFIED GV70"&&y===2024&&kind==="BEV"&&r.drive==="AWD"&&engine==="BEV · 160 kW PMSM")return found({rotate:[8000,12],cabin:[16000,24],coolEV:[120000,120,24000,24],brakeFluid:[48000,48]},"https://www.manualslib.com/manual/3499187/Genesis-Electrified-Gv70-2024.html?page=40","specific","For the all-wheel-drive electric model with a 160 kW motor at each axle. The severe-use table lists reduction gear fluid at 80,000 miles.|適用於前後軸各配一台 160 kW 馬達的四輪驅動純電車型。嚴苛使用表列明每 80,000 英里更換減速齒輪油。|适用于前后轴各配一台 160 kW 电机的四轮驱动纯电车型。严苛使用表列明每 80,000 英里更换减速齿轮油。|앞뒤 차축에 각각 160 kW 모터가 장착된 사륜구동 전기차에 해당합니다. 가혹 조건 정비표의 감속기 오일 교환 시점은 80,000마일입니다.");


  // Last-resort owner guidance only. Keep model, powertrain and edition rules above.
  if(ca&&b==="Kia"&&y>=2005&&y<=2027&&(!kind||["HEV","PHEV","BEV"].includes(kind))){
    const tips="https://www.kia.ca/en/owners/maintenance-and-service/maintenance";
    return found({tires:[0,1],wiperCheck:[0,6]},tips,"brand",
     "These are Kia Canada’s general checks. Check tire pressure when cold and before long trips. Check wiper blades each season and replace them if they streak. Use your manual for service visits and fluid intervals.|以下是 Kia 加拿大的一般檢查。請在冷胎時及長途出發前檢查胎壓。換季時檢查雨刷，如留下水痕請更換。到店保養及油液週期請依車主手冊。|以下是 Kia 加拿大的一般检查。请在冷胎时及长途出发前检查胎压。换季时检查雨刷，如留下水痕请更换。到店保养及油液周期请按车主手册执行。|기아 캐나다의 일반 점검 항목입니다. 타이어가 식었을 때와 장거리 운행 전에 공기압을 확인하세요. 환절기에 와이퍼를 점검하고 물자국이 남으면 교환하세요. 정비 방문과 오일 및 액체류 교환 주기는 사용설명서에서 확인하세요.",
     {ownerChecksOnly:true,sources:[tips,"https://www.kia.ca/en/shopping-tools/kia-research/fall-vehicle-maintenance-guide-canada",guide].filter(Boolean)});
  }

  // Hyundai Canada, FAQ > Maintenance and Genuine Parts > Windshield Wipers.
  // These are owner checks between services. Keep this after all edition-specific matches.
  if(ca&&b==="Hyundai"&&y>=2005&&y<=2027&&(!kind||["HEV","PHEV","BEV"].includes(kind))){
    const faq="https://www.hyundaicanada.com/en/about/faq";
    const parts="https://www.hyundaicanada.com/en/parts-and-accessories/parts";
    const monthly=[0,1],q={tires:monthly,lights:monthly,washer:monthly,wipers:[0,12]};
    if(!ev){
      q.coolantCheck=monthly;
      // Conventional automatic only. Do not apply to DCT, CVT or manual gearboxes.
      if(!kind&&/^AS?[45678]$/.test(r.gear))q.atCheck=[0,12];
    }
    // Calgary Hyundai's archived factory charts have separate dealer recommendations.
    // Use only the vehicle-specific entries, with explicit equipment matches and brand scope.
    if(!kind&&y<=2010&&q.atCheck){
      const a4=/^AS?4$/.test(r.gear),a5=/^AS?5$/.test(r.gear),a6=/^AS?6$/.test(r.gear);
      const litres=parseFloat(engine),two=!r.drive||r.drive==="FWD",four=/^(?:4WD|AWD|4X4)$/.test(r.drive);
      const chart=
       s==="ACCENT"&&litres===1.6&&y===2005&&a4&&two?
        ["9bd58cb30deedfd7810061ce59023929e07ffaf26fb3b15c5fe8235552059979",{plug:[48000,24],fuelFilter:[84000,42],timingBelt:[96000,48]}]:
       s==="ELANTRA"&&litres===2&&y>=2007&&a4&&two?
        ["6fb6800e73ed0b07a171c242bc085cb228a2b238d844e885f2928f55084dc096",{fuelFilter:[84000,42],plug:[96000,48],valveCheck:[96000,48],timingBelt:[144000,72]}]:
       /^TUCSON(?: WAGON)?$/.test(s)&&litres===2&&y<=2009&&a4&&two?
        ["c435c8114c4ac0c136c9718cc6065baa4799ff9cdf4600b4fc8ffb028f5a036a",{fuelFilter:[84000,42],plug:[96000,48],timingBelt:[96000,48],valveCheck:[96000,48]}]:
       /^TUCSON(?: WAGON)? (?:AWD|4X4)$/.test(s)&&litres===2.7&&y<=2009&&a4&&four?
        ["8da7f15746ea6aa0349fd85666b5850ce89a418de43f7c94e192d42280da131e",{fuelFilter:[84000,42],timingBelt:[96000,48],plug:[156000,78],transfer:[96000,0]}]:
       s==="SANTA FE 4X4"&&litres===3.3&&y>=2007&&y<=2009&&a5&&four?
        ["1da5433d9ee67ddc8e9120920ae5a139a0770cf3c562938fd03ff8883bf4dc47",{valveCheck:[96000,48],transfer:[120000,60],plug:[156000,78]}]:
       s==="SONATA"&&litres===3.3&&y>=2006&&a5&&two?
        ["ea32df07c0f5ecf9310a523383642727a63a2012e62a5e9e17c091a2d2202cb3",{fuelFilter:[60000,30],valveCheck:[96000,48],plug:[156000,78]}]:
       /^VERACRUZ (?:4X4|4WD)$/.test(s)&&litres===3.8&&y>=2007&&a6&&four?
        ["ad420bc4524c3530c1ccc94cd7af7805d94b46ac62f7149648265f469b3f3696.pdf#page=1",{visit:[6000,6],rotate:[12000,12],boots:[12000,12],brakes:[12000,12],beltCheck:[12000,12],brakeLines:[24000,24],fuelFilter:[60000,30],valveCheck:[96000,48],transfer:[120000,60],plug:[156000,78]}]:null;
      if(chart){
        const src="https://manuals.plus/m/"+chart[0];
        return found({...q,cabin:[0,12],...chart[1]},src,"brand",
         "These checks combine Hyundai Canada’s general guidance with selected factory intervals reproduced by Calgary Hyundai. Confirm the listed limits and your oil interval in the Canadian manual, including any severe-use requirements.|以下結合現代加拿大的一般檢查建議與 Calgary Hyundai 轉載的部分原廠週期。請在加拿大版手冊核對所列週期、換機油時間及嚴苛使用規定。|以下结合现代加拿大的一般检查建议与 Calgary Hyundai 转载的部分原厂周期。请在加拿大版手册核对所列周期、换机油时间及严苛使用规定。|현대 캐나다의 일반 점검 지침과 Calgary Hyundai가 옮긴 제조사 정비 주기 일부입니다. 캐나다판 사용설명서에서 표시된 주기, 엔진 오일 교환 시기와 가혹 조건 요건을 확인하세요.",
         {sources:[src,faq,parts,guide].filter(Boolean)});
      }
    }
    const note=ev?
     "These are Hyundai Canada’s general owner checks between services. Check the spare tire if fitted. Replace worn blades sooner. Use your manual for service visits and electric coolant requirements.|以下是現代加拿大建議車主在定期保養之間進行的一般檢查。如有後備輪胎也要檢查。雨刷磨損須提早更換。到店保養及電動系統冷卻液要求請依車主手冊。|以下是现代加拿大建议车主在定期保养之间进行的一般检查。如有备胎也要检查。雨刷磨损须提早更换。到店保养及电动系统冷却液要求请按车主手册执行。|현대 캐나다가 정기 정비 사이에 권장하는 일반 점검입니다. 예비 타이어가 있다면 함께 확인하세요. 마모된 와이퍼는 더 일찍 교환하세요. 정비 방문과 전기 구동계 냉각수 기준은 사용설명서에서 확인하세요.":
     "These are Hyundai Canada’s general checks between services. Check oil and washer fluid at each fill-up. Replace worn blades sooner. Use your manual’s severe-use table for oil changes and service visits.|以下是現代加拿大建議在定期保養之間進行的一般檢查。每次加油時檢查機油與洗窗水。雨刷磨損須提早更換。換機油與到店保養請核對車主手冊的嚴苛使用保養表。|以下是现代加拿大建议在定期保养之间进行的一般检查。每次加油时检查机油与玻璃水。雨刷磨损须提早更换。换机油与到店保养请核对车主手册的严苛使用保养表。|현대 캐나다가 정기 정비 사이에 권장하는 일반 점검입니다. 주유할 때마다 엔진 오일과 워셔액을 확인하세요. 마모된 와이퍼는 더 일찍 교환하세요. 엔진 오일 교환과 정비 방문 주기는 사용설명서의 가혹 조건 정비표에서 확인하세요.";
    return found(q,faq,"brand",note,{ownerChecksOnly:true,sources:[faq,parts,guide,"https://www.hyundaicanada.com/en/owners-section/manuals"].filter(Boolean)});
  }

// Resolve these editions before the generic Canadian Service Passport fallback.
// Do not transfer one market's oil or coolant limits to another market.
function hyundaiEditions(r,{ca,us,b,s,y,engine,kind,found,guide}){
 if(b!=="Hyundai"||(!ca&&!us))return;
 const {gear,drive}=r;
 const canadian="https://www.hyundaicanada.com/-/media/hyundai/feature/ownerssection/manuals/english/";
 const archive="https://cdn.dealereprocess.org/cdn/servicemanuals/hyundai/";
 const normal="Check the severe-use chart for short trips, prolonged idling and salted roads. Rotate only compatible tires.|短途、長時間怠速或常走灑鹽道路，請核對嚴苛使用保養表。只為規格相容的輪胎換位。|短途、长时间怠速或常走撒盐道路，请核对严苛使用保养表。只为规格相容的轮胎换位。|단거리 주행, 장시간 공회전 및 제설염이 뿌려진 도로 주행에 관한 가혹 조건 정비표를 확인하세요. 서로 호환되는 타이어끼리만 위치를 바꾸세요.";
 const oldHybrid={oil:[12000,12],oilSevere:[6000,6],plug:[168000,84],cool:[192000,120,48000,24],inverter:[192000,120,48000,24]};
 if(ca){
  // The Canadian catalogue omits "XL" on the 3.3 L V6, including Ultimate AWD.
  // https://www.xr793.com/wp-content/uploads/2022/07/2015-Hyundai-Santa-Fe-XL-CN.pdf
  if(y===2015&&!kind&&engine==="3.3 L · 6 cyl"&&gear==="AS6"&&
    ((s==="SANTA FE"&&(!drive||drive==="FWD"))||(/^SANTA FE(?: ULTIMATE)? AWD$/.test(s)&&drive==="AWD"))){
   return found({visit:[12000,6],oil:[12000,12],oilSevere:[6000,6],rotate:[12000,6],batteryCheck:[12000,6],
    brakes:[24000,12],brakeLines:[24000,12],steering:[24000,12],exhaust:[24000,12],cabin:[24000,12],
    air:[48000,24],beltCheck:[96000,72,24000,24],plug:[160000,120]},
    canadian+"2015/santa-fe-xl/nc-can-eng-7.pdf#page=8","specific",
    "For the Canadian Santa Fe XL V6. The six-month visit includes tire rotation and checks. Severe use shortens the oil interval. Confirm coolant timing in your own booklet.|適用於加拿大 Santa Fe XL V6。每六個月的保養包括輪胎換位及檢查。嚴苛使用須提早換油。冷卻液週期請核對隨車手冊。|适用于加拿大 Santa Fe XL V6。每六个月的保养包括轮胎换位及检查。严苛使用须提早换油。冷却液周期请核对随车手册。|캐나다 사양 싼타페 XL V6에 해당합니다. 6개월 정비에는 타이어 위치 교환과 점검이 포함됩니다. 가혹 조건에서는 엔진 오일 교환 주기가 짧아집니다. 냉각수 교환 시기는 차량의 정비 안내서에서 확인하세요.");
  }
  // Both HEV and plug-in are covered by this Canadian chapter. No transmission rule.
  if(y===2018&&/^SONATA HYBRID(?: SE)?$/.test(s)&&kind==="HEV"&&engine==="2.0 L · 4 cyl · HEV"&&gear==="AM6"&&!drive)
   return found({...oldHybrid,cabin:[24000,12],brakes:[24000,12],brakeLines:[24000,12],steering:[24000,12],exhaust:[24000,12]},
    canadian+"2018/sonata-hev/lf-phev-can-e-7.pdf#page=8","specific",normal);
  // https://www.hyundaicanada.com/-/media/hyundai/showroom/2020/ioniq-hybrid/brochure/english/2020-hyundai-ioniq-product-card-en.pdf
  if(y===2020&&s==="IONIQ ELECTRIC PLUS"&&kind==="PHEV"&&engine==="1.6 L · 4 cyl · PHEV · 45 kW"&&gear==="AM6"&&!drive)
   return found({...oldHybrid,air:[48000,24],rotate:[12000,6],cabin:[24000,12]},canadian+"2020/ioniq-hev-phev/ae-hev-phev-cane-7.pdf#page=9","specific",
    "For the plug-in hybrid. In normal use, inspect the hybrid starter-generator belt every 12,000 km or 12 months and replace it at 96,000 km or 48 months. Check the severe-use table for earlier limits.|插電混能版一般使用時，每 12,000 公里或 12 個月檢查起動發電機皮帶，每 96,000 公里或 48 個月更換。嚴苛使用請核對較短週期。|插电混动版一般使用时，每 12,000 公里或 12 个月检查起动发电机皮带，每 96,000 公里或 48 个月更换。严苛使用请核对较短周期。|플러그인 하이브리드에 해당합니다. 일반 주행 시 하이브리드 시동 발전기 벨트는 12,000 km 또는 12개월마다 점검하고 96,000 km 또는 48개월에 교환하세요. 단축 주기는 가혹 조건 정비표를 확인하세요.");
  if(y===2024&&s==="ELANTRA HYBRID"&&engine==="1.6 L · 4 cyl · HEV"&&kind==="HEV"&&gear==="AM6"&&!drive)
   return found({visit:[8000,6],cool:[200000,120,40000,24],inverter:[200000,120,40000,24]},archive+"ca/2024-elantrahybrid.pdf#page=465","specific",
    "Only the service visits and two coolant circuits are shown. Check the Canadian chart for oil, filters, brakes and the hybrid starter-generator belt.|只列出保養時間和兩個冷卻系統的週期。請在加拿大版手冊核對機油、濾芯、煞車和起動發電機皮帶。|只列出保养时间和两个冷却系统的周期。请在加拿大版手册核对机油、滤芯、刹车和起动发电机皮带。|정비 방문 일정과 두 냉각 계통의 냉각수 주기만 표시됩니다. 엔진 오일, 필터, 브레이크 및 하이브리드 시동 발전기 벨트는 캐나다용 정비표를 확인하세요.");
  return;
 }
 if(y===2013&&!kind){
  const accent=s==="ACCENT"&&engine==="1.6 L · 4 cyl"&&drive==="FWD"&&/^(?:Automatic|Manual) 6-spd$/.test(gear);
  const sport=gear==="Automatic 6-spd"&&((s==="SANTA FE SPORT 2WD"&&drive==="FWD")||(s==="SANTA FE SPORT 4WD"&&drive==="4WD"));
  const turbo=engine==="2.0 L · 4 cyl · Turbo";
  if(!accent&&!(sport&&(turbo||engine==="2.4 L · 4 cyl")))return;
  const name=accent?"Accent L4-1.6L":"Santa Fe "+(drive==="4WD"?"AWD":"FWD")+(turbo?" L4-2.0L Turbo":" L4-2.4L");
  const base="https://charm.li/Hyundai/2013/"+encodeURIComponent(name)+"/Repair%20and%20Diagnosis/Maintenance/Service%20Intervals/";
  const page=(m,severe=false)=>base+(severe?"Severe":"Normal")+"%20Service/"+m+"%20MI%20or%20"+(m*1.6)+"%20KM/";
  const plugs=turbo?45000:105000;
  const rules={visit:[7500,6],rotate:[7500,6],brakes:[15000,12],brakeLines:[15000,12],cabin:[15000,12],air:[30000,24],plug:[plugs,turbo?36:84]};
  // The Accent summary conflicts with its individual oil rows, and the turbo's
  // recurring text conflicts with the mileage grid. Keep only unambiguous tasks.
  const includeOil=sport&&!turbo;
  if(includeOil)Object.assign(rules,{oil:[7500,12],oilSevere:[3750,6]});
  const sources=[page(7500),page(15000),page(30000),page(plugs),...(includeOil?[page(3750,true)]:[]),guide];
  return found(rules,sources[0],"specific",includeOil?normal:
   "The archived US service manual gives conflicting oil intervals. Check the oil and filter schedule in your own booklet before planning this visit.|美國維修手冊存檔列出的換油週期不一致。安排保養前請核對隨車手冊的機油及濾芯週期。|美国维修手册存档列出的换油周期不一致。安排保养前请核对随车手册的机油及滤芯周期。|미국용 정비 매뉴얼 보관본에 기재된 엔진 오일 교환 주기가 서로 다릅니다. 이번 정비 일정을 잡기 전에 차량의 정비 안내서에서 엔진 오일과 필터 교환 주기를 확인하세요.",{sources});
 }
 if(gear!=="Automatic (AM-S6)")return;
 if(y===2024&&/^ELANTRA HYBRID(?: BLUE)?$/.test(s)&&kind==="HEV"&&drive==="FWD"&&engine==="1.6 L · 4 cyl · HEV")
  return found({oil:[8000,12],oilSevere:[3750,6],rotate:[8000,12],plug:[96000,0],cool:[120000,120,24000,24],inverter:[120000,120,24000,24]},
   archive+"2024-elantrahybrid.pdf#page=478","specific",
   "In normal use, inspect the hybrid starter-generator belt every 8,000 mi or 12 months and replace it every 64,000 mi or 48 months. Check the severe-use table for earlier limits.|一般使用時，每 8,000 英里或 12 個月檢查起動發電機皮帶，每 64,000 英里或 48 個月更換。嚴苛使用請核對較短週期。|一般使用时，每 8,000 英里或 12 个月检查起动发电机皮带，每 64,000 英里或 48 个月更换。严苛使用请核对较短周期。|일반 주행 시 하이브리드 시동 발전기 벨트는 8,000마일 또는 12개월마다 점검하고 64,000마일 또는 48개월마다 교환하세요. 단축 주기는 가혹 조건 정비표를 확인하세요.");
 if(drive!=="AWD")return;
 if(y===2024&&/^TUCSON HYBRID(?: BLUE)?$/.test(s)&&kind==="HEV"&&engine==="1.6 L · 4 cyl · Turbo · HEV")
  return found({oil:[8000,12],oilSevere:[5000,6],brakeFluid:[48000,48],inverter:[120000,120,24000,24]},
   archive+"2024-tucsonpluginhybrid.pdf#page=633","specific",
   "Use the HEV row of the combined guide for inverter coolant. Follow an earlier oil alert. After 100,000 miles or 10 years, use the severe schedule.|逆變器冷卻液請依合併手冊的 HEV 欄。若提早出現換油提示，請依提示處理。超過 100,000 英里或 10 年後請使用嚴苛保養表。|逆变器冷却液请按合并手册的 HEV 栏。若提前出现换油提示，请按提示处理。超过 100,000 英里或 10 年后请使用严苛保养表。|인버터 냉각수는 통합 안내서의 HEV 항목을 따르세요. 엔진 오일 교환 알림이 먼저 뜨면 그에 따르세요. 100,000마일 또는 10년이 지나면 가혹 조건 정비표를 따르세요.");
 if(y===2023&&s==="SANTA FE PLUG-IN HYBRID"&&kind==="PHEV"&&engine==="1.6 L · 4 cyl · Turbo · PHEV")
  return found({visit:[8000,12],rotate:[8000,12],cabin:[16000,12],cool:[120000,120,24000,24],inverter:[32000,36]},
   archive+"2023-santafepluginhybrid.pdf#page=582","specific",
   "The oil footnote differs from the mileage grid. Confirm the oil interval separately and follow earlier reminders. Check the severe schedule after 100,000 miles or 10 years.|機油註腳與里數表不符，請另行確認換油週期並依較早的提示保養。超過 100,000 英里或 10 年後請核對嚴苛保養表。|机油脚注与里程表不符，请另行确认换油周期并按较早的提示保养。超过 100,000 英里或 10 年后请核对严苛保养表。|엔진 오일 교환 주기가 각주와 주행거리별 정비표에 서로 다르게 표시되어 있습니다. 교환 주기를 별도로 확인하고 알림이 먼저 뜨면 그에 따르세요. 100,000마일 또는 10년이 지나면 가혹 조건 정비표를 확인하세요.");
}
});
