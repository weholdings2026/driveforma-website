"use strict";
// Resolve only a matching region, model, year and equipment group.
(window.LaneSchedules ||= []).push(function(r,{c,y,b,model,engine,kind,us,ca,s,ev,guide,found,general,minder,basic,manual,hondas}){
  if((us||ca)&&b==="Kia"&&kind!=="Diesel"&&kind!=="FCEV"){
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
   const hybrid=kind==="HEV"||kind==="PHEV"||/\b(?:HEV|PHEV|HYBRID)\b/.test(s);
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
     let note="Selected items for normal use. A dashboard reminder may call for service sooner. Check Kia’s severe-use table for the conditions that apply to each item.|以下為一般行駛的部分保養項目。儀錶可能會提早提示保養。請查閱 Kia 的嚴苛使用保養表，核對各項目的適用條件。|以下为常规驾驶的部分保养项目。仪表可能会提前提示保养。请查阅起亚的严苛工况保养表，核对各项目的适用条件。";
     if(conditional){
      const n=conditional.toLocaleString("en-US");
      note=note.split("|").map((v,i)=>v+[" Where Kia’s severe oil conditions apply, change oil and filter at "+n+(us?" miles":" km")+" or six months, whichever comes first."," 如符合機油一欄的嚴苛使用條件，請每 "+n+(us?" 英里":" 公里")+" 或六個月更換機油及油隔，以先到者為準。"," 如符合机油一栏的严苛工况条件，请每 "+n+(us?" 英里":" 公里")+" 或六个月更换机油和机滤，以先到者为准。"][i]).join("|");
     }
     if(ambiguous&&turboPlug)note=note.split("|").map((v,i)=>v+[" Check the turbo designation in the manual before setting a spark plug interval."," 火咀更換周期視乎有否配備渦輪增壓，請核對手冊。"," 火花塞更换周期取决于是否配备涡轮增压，请核对手册。"][i]).join("|");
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
    const standard="Use the earlier time or distance and follow any earlier oil alert. Check the full Hyundai schedule for severe use and the oil grade for your engine.|以時間或里數先到者為準。如機油提示提早亮起，請提前保養。嚴苛使用的週期及機油規格請參閱現代的完整保養表。|以时间或里程先到者为准。如机油提示提前亮起，请提前保养。严苛使用的周期和机油规格请参阅现代的完整保养表。";
    const makePlan=(i,rules,advice=standard)=>found(rules,hh[i],"specific",advice);
    if(ca){
      const oil={oil:[8000,6]},cool=[192000,120,40000,24],early=[192000,120,48000,24],long=[200000,120,40000,24];
      if(has("IONIQ 5")&&kind==="BEV"&&(y===2022||y===2023)){
        return makePlan(y===2022?28:27,{visit:[12000,12],coolEV:long},"The coolant interval shown is for standard coolant. Hyundai lists a separate low-conductivity coolant change every 60,000 km or 36 months, whichever comes first.|表內週期適用於普通冷卻液。低導電性冷卻液另須每 60,000 公里或 36 個月更換，以先到者為準。|表内周期适用于普通冷却液。低电导率冷却液另须每 60,000 公里或 36 个月更换，以先到者为准。");
      }
      if(has("TUCSON")){
        if(hy&&y===2024)return makePlan(1,{...oil,cool:long,cabin:[16000,12]});
        if(kind==="PHEV"&&y===2025)return makePlan(22,{...oil,cool:long,cabin:[16000,12],air:[32000,24],plug:[80000,0],brakeFluid:[48000,36]},"The engine coolant and inverter coolant have separate schedules. Change the inverter coolant at 56,000 km or 36 months, whichever comes first.|引擎和逆變器的冷卻液週期不同。逆變器冷卻液每 56,000 公里或 36 個月更換，以先到者為準。|发动机和逆变器的冷却液周期不同。逆变器冷却液每 56,000 公里或 36 个月更换，以先到者为准。");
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
        return found({oil:[6000,6]},hh[[37,39,42,46][y-2017]],"brand","Hyundai Canada’s Service Passport uses this oil and filter interval in its maintenance log. Check the engine-specific manual for differences, especially on turbo models.|此機油和濾芯週期來自加拿大現代保養手冊的記錄表。請按引擎型號核對車主手冊，尤其是渦輪增壓型號。|此机油和滤芯周期来自加拿大现代保养手册的记录表。请按发动机型号核对车主手册，尤其是涡轮增压车型。");
      }
    }
    if(us){
      const classic=[120000,120,30000,24],newer=[120000,120,24000,24];
      if(y===2025){
        const base={oil:[8000,12],air:[24000,36],rotate:[8000,12]};
        if(has("SONATA")&&(gas||hy))return makePlan(hy?20:18,{...base,cool:newer,brakeFluid:[48000,48],plug:[hy?100000:turbo?48000:96000,0]});
        if(has("PALISADE")&&gas)return makePlan(19,{...base,plug:[96000,0]});
        if(has("IONIQ 6")&&kind==="BEV")return makePlan(21,{visit:[8000,12]},"This visit covers checks on the cooling system, brakes, steering and other components.|這次保養包括檢查冷卻系統、煞車和轉向等部件。|这次保养包括检查冷却系统、制动和转向等部件。");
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
   if(ca&&!coupe&&y<=2026){
    const sheet="https://www.genesis.com/content/dam/genesis-p2/ca/assets/owners/owners-resources/documents/Genesis-Service-Maintenance-Schedules-EN.pdf#page=";
    const page=ev?(g80?3:family==="GV60"?7:gv70?8:0):g70?(litres===2?1:litres===3.3?2:0):g90&&litres===3.5?6:(g80||gv70||gv80)&&[2.5,3.5].includes(litres)?(g80?4:gv70?9:11)+(litres===3.5?1:0):0;
    if(page){
     const spec=ev?{visit:[12000,12],brakeService:[24000,24],brakeFluid:[48000,48],rotate:g80?[24000,24]:[12000,12]}:{oil:[10000,12],rotate:[10000,12],air:[40000,48],brakeService:[40000,48],plug:[70000,g90?0:84]};
     if(!ev&&page!==9)spec.cabin=[10000,12];
     if(g90){spec.cool=[200000,120,40000,24];spec.brakeFluid=[40000,48]}
     if(ev&&!g80)spec.coolEV=[200000,120,40000,24];
     const note=["Genesis Canada's chart groups vehicles by model and engine. Its service package covers the first five years or 100,000 km. Check the manual for your year and driving conditions, especially beyond that period.","Genesis 加拿大的保養表按車型和引擎分類。保養計劃涵蓋首五年或 100,000 公里。請按年份及行車情況查閱車主手冊，尤其在計劃期滿後。","Genesis 加拿大的保养表按车型和发动机分类。保养计划涵盖前五年或 100,000 公里。请按年份和驾驶情况查阅车主手册，尤其在计划期满后。"];
     if(page===3){note[0]+=" Check low-conductivity coolant separately, due every 60,000 km or 36 months.";note[1]+=" 低導電度冷卻液須另計，每 60,000 公里或 36 個月更換。";note[2]+=" 低电导率冷却液需另算，每 60,000 公里或 36 个月更换。"}
     if(g70){note[0]+=" Only cars with the limited-slip differential have the specified 60,000 km or 72-month differential oil change.";note[1]+=" 只有配備限滑差速器的車輛才需每 60,000 公里或 72 個月更換該差速器油。";note[2]+=" 只有配备限滑差速器的车辆才需每 60,000 公里或 72 个月更换该差速器油。"}
     return found(spec,sheet+page,"brand",note.join("|"));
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
     const note=ev&&g80?"Standard coolant and low-conductivity coolant have separate schedules. Change low-conductivity coolant every 35,000 miles or 36 months.|標準冷卻液及低導電度冷卻液的更換週期不同。低導電度冷卻液每 35,000 英里或 36 個月更換。|标准冷却液和低电导率冷却液的更换周期不同。低电导率冷却液每 35,000 英里或 36 个月更换。":ev?"":"Use the severe oil interval only when the manual lists your driving conditions for engine oil. The conditions can differ for other parts.|只有在手冊的機油一欄列明你的行車情況時，才使用嚴苛條件下的換油週期。其他零件適用的條件可能不同。|仅当手册的机油一栏列出你的驾驶情况时，才使用严苛条件下的换油周期。其他零件适用的条件可能不同。";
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
    const note=mirror?"Selected items from a third-party archive of the manufacturer’s guide. Check the original for your engine and driving conditions. Severe use may require earlier service.|以下部分保養項目來自第三方存檔的原廠手冊。請核對原廠手冊中適用於您引擎及行車環境的保養表。嚴苛環境下可能需要提早保養。|以下部分保养项目来自第三方存档的原厂手册。请核对原厂手册中适用于您发动机及行车环境的保养表。严苛工况下可能需要提前保养。":"Selected services for normal use. Check your manual for severe driving, engine-specific exceptions and additional inspections.|這裡列出一般行車的部分保養項目。嚴苛行車環境、特定引擎的例外情況及其他檢查項目請查閱原廠手冊。|这里列出正常驾驶的部分保养项目。严苛工况、特定发动机的例外情况及其他检查项目请查阅原厂手册。";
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
    const note="Selected services from an archived copy of the manufacturer’s manual. Follow the specified oil grade. Use the shorter oil interval when your driving matches the severe conditions for engine oil in the manual.|以下保養項目來自第三方存檔的原廠手冊。請使用指定等級的機油。如行車情況符合手冊機油一欄列出的嚴苛條件，請按較短週期換油。|以下保养项目来自第三方存档的原厂手册。请使用指定等级的机油。如驾驶情况符合手册机油一栏列出的严苛条件，请按较短周期换油。";
    return found(schedules[id],book[0],"specific",note);
   }
  }


});
