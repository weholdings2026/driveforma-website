"use strict";
// Resolve only a matching region, model, year and equipment group.
// The same model name can use different maintenance plans in one year.
// Match the exact manual edition. Columns are checklist, PDF page, power steering fluid check.
const laneMoparChecks={
     "en-us/Dodge/2007/Dakota/827.pdf":["legacy",352],
     "en-us/Dodge/2006/Magnum/856.pdf":["legacy",338],
     "en-us/Dodge/2007/Nitro/823.pdf":["legacy",388],
     "en-us/Chrysler/2006/300/848.pdf":["legacy",352],
     "en-us/Dodge/2007/Caliber/1575.pdf":["legacy",321],
     "en-us/Dodge/2007/Charger/824.pdf":["legacy",344],
     "en-us/Jeep/2007/Patriot/836.pdf":["legacy",395],
     "en-us/Chrysler/2005/300/1753.pdf":["legacy",337],
     "en-us/Chrysler/2007/300/817.pdf":["legacy",388],
     "en-us/Jeep/2007/Compass/832.pdf":["legacy",368],
     "en-us/Chrysler/2007/Sebring_Sedan/816.pdf":["legacy",333],
     "en-us/Jeep/2007/Wrangler/837.pdf":["legacy",418],
     "en-us/Dodge/2007/Durango/822.pdf":["legacy",424],
     "en-us/Chrysler/2005/Pacifica/1606.pdf":["legacy",374],
     "en-us/Chrysler/2005/Sebring_Sedan/1601.pdf":["legacy",248],
     "en-us/Chrysler/2006/Sebring_Sedan/847.pdf":["legacy",262],
     "en-us/Chrysler/2007/Pacifica/1577.pdf":["legacy",418],
     "en-us/Chrysler/2007/Aspen/815.pdf":["legacy",420],
     "en-us/Dodge/2005/Neon/1596.pdf":["legacy",207,true],
     "en-us/Chrysler/2007/Town_Country/1751.pdf":["legacy",462,true],
     "en-us/Chrysler/2008/PT_Cruiser/781.pdf":["legacy",438],
     "en-us/Dodge/2007/Magnum_SRT/829.pdf":["legacy",339],
     "en-us/Chrysler/2009/PT_Cruiser/750.pdf":["legacy",358],
     "en-us/Dodge/2006/Stratus_Sedan/1578.pdf":["legacy",252],
     "en-us/Chrysler/2010/PT_Cruiser/720.pdf":["legacy",323],
     "en-us/Jeep/2007/Grand_Cherokee/1018.pdf":["legacySUV",414],
     "en-us/Jeep/2006/Commander/865.pdf":["legacySUV",394],
     "en-us/Jeep/2007/Commander/835.pdf":["legacySUV",408],
     "en-us/Jeep/2007/Liberty/1019.pdf":["legacySUV",372],
     "en-us/Jeep/2008/Grand_Cherokee/800.pdf":["legacyHoses",445,true],
     "en-us/Jeep/2008/Commander/798.pdf":["legacyHoses",441,true],
     "en-us/Chrysler/2008/300/776.pdf":["legacyHoses",479,true],
     "en-us/Dodge/2008/Durango/792.pdf":["legacyHoses",446,true],
     "en-us/Dodge/2008/Charger/789.pdf":["legacyHoses",427,true],
     "en-us/Dodge/2008/Nitro/796.pdf":["legacyHoses",400,true],
     "en-us/Jeep/2010/Compass/736.pdf":["legacyHoses",429,true],
     "en-us/Dodge/2008/Avenger/785.pdf":["legacyHoses",429,true],
     "en-us/Dodge/2012/Challenger_SRT/324.pdf":["legacyHoses",422,true],
     "en-us/Chrysler/2008/Sebring_Convertible/782.pdf":["legacyHoses",416,true],
     "en-us/Dodge/2008/Grand_Caravan/1743.pdf":["legacyHoses",493,true],
     "en-us/Chrysler/2009/300/747.pdf":["legacyHoses",477,true],
     "en-us/Dodge/2010/Avenger/724.pdf":["legacyHoses",403,true],
     "en-us/Jeep/2010/Commander/735.pdf":["legacyHoses",413,true],
     "en-us/Jeep/2010/Grand_Cherokee/738.pdf":["legacyHoses",420,true],
     "en-us/Jeep/2010/Grand_Cherokee_SRT/737.pdf":["legacyHoses",362,true],
     "en-us/Jeep/2010/Liberty/739.pdf":["legacyHoses",473,true],
     "en-us/Dodge/2011/Journey/707.pdf":["legacyHoses",512],
     "en-us/Dodge/2021/Durango/P111948_21_WD_S_SU_EN_USC_t_DIGITAL.pdf":["legacyHoses",48],
     "en-us/Jeep/2022/Wrangler/P121624_22_JL_RUB_SU_EN_USC_DIGITAL.pdf":["legacyHoses",20],
     "en-us/Ram/2022/1500_DT/P131284_22_DT_TRX_SU_EN_USC_Digital.pdf":["legacyHoses",76],
     "en-us/Jeep/2023/Wrangler/P132100_23_JL_RUB_SU_EN_USC_DIGITAL.pdf":["legacyHoses",21],
     "en-us/Dodge/2010/Viper/734.pdf":["viper",270,true],
     "en-us/Dodge/2006/Viper/860.pdf":["viper",228,true],
     "en-us/Dodge/2005/Viper/1592.pdf":["viper",220,true],
     "en-us/Dodge/2015/Viper/507.pdf":["viper",362,true],
     "en-us/Dodge/2016/Viper/72.pdf":["viper",392,true],
     "en-us/Dodge/2017/Viper/1954.pdf":["viper",318,true],
     "en-us/Dodge/2016/Dart/50.pdf":["service",649],
     "en-us/Ram/2014/1500/100285_14_DSDJD2_UG_EN_USC_E8_V3_DIGITAL.pdf":["service",234],
     "en-us/Jeep/2018/Wrangler_JL/9510.pdf":["service",432,true],
     "en-us/Ram/2018/1500/P127381_18_DSDJD2_OM_EN_USC_DIGITAL.pdf":["service",531],
     "en-us/Jeep/2016/Cherokee/48.pdf":["service",749],
     "en-us/Ram/2019/1500/9854.pdf":["service",427],
     "en-us/Dodge/2015/Dart/233.pdf":["service",629],
     "en-us/Ram/2013/Cargo_Van/367.pdf":["service",121,true],
     "en-us/Chrysler/2014/Town_Country/220.pdf":["service",133,true],
     "en-us/Ram/2014/Cargo_Van/283.pdf":["service",628,true],
     "en-us/Ram/2015/Cargo_Van/182.pdf":["service",106,true],
     "en-us/Dodge/2018/Durango/8598.pdf":["service",411],
     "en-us/Jeep/2024/Wrangler/5538906_24_JL_OM_EN_USC_DIGITAL_E2.pdf":["service",284,true],
     "en-us/Dodge/2018/Grand_Caravan/9600.pdf":["service",154,true],
     "en-us/Jeep/2018/Wrangler_JK/9517.pdf":["service",366,true],
     "en-us/Dodge/2016/Charger_SRT/1040.pdf":["serviceNoExhaust",206],
     "en-us/Wagoneer/2022/Wagoneer/5633299-22_WS_OM_EN_USC_DIGITAL_E6.pdf":["serviceChecks",280],
     "en-us/Jeep/2022/Grand_Cherokee_L/5617643_22_WL_OM_EN_USC_DIGITAL_E5.pdf":["serviceChecks",268],
     "en-us/Jeep/2022/Gladiator/5690666_22_JT_OM_EN_USC_DIGITAL_E4.pdf":["serviceChecks",302],
     "en-us/Chrysler/2017/Pacifica_Hybrid/4275.pdf":["serviceChecks",443],
     "en-us/Chrysler/2018/Pacifica/9213.pdf":["serviceChecks",216],
     "en-us/Chrysler/2019/Pacifica_Hybrid/10465.pdf":["serviceChecks",193],
     "en-us/Chrysler/2020/Pacifica_Hybrid/P101188_20_RU_H_SU_EN_USC_DIGITAL.pdf":["serviceChecks",87],
     "en-us/Ram/2020/ProMaster_City/P100891_20_VM_UG_EN_USC_DIGITAL.pdf":["serviceChecks",111],
     "en-us/Chrysler/2021/Pacifica_Hybrid/P112730_21_RU2_H_SU_EN_USC_DIGITAL.pdf":["serviceChecks",74],
     "en-us/Chrysler/2023/300/P5580851_23_LXLXC_OM_EN_USC_DIGITAL_V2.pdf":["serviceChecks",196],
     "en-us/Chrysler/2024/Pacifica/5538911_24_RUP_OM_EN_USC_DIGITAL_E1.pdf":["serviceChecks",266],
     "en-us/Ram/2018/ProMaster_City/9161.pdf":["serviceChecks",237],
     "en-us/Jeep/2018/Renegade/9638.pdf":["serviceNoPark",355],
     "en-us/Jeep/2016/Renegade/70.pdf":["serviceNoPark",516],
     "en-us/Jeep/2017/Renegade/4261.pdf":["serviceNoPark",381],
     "en-us/Dodge/2024/Hornet/5766307_24_GG_GH_OM_EN_USC_DIGITAL_E3.pdf":["serviceNoPark",233],
     "en-ca/Jeep/2024/Compass/5654629_24_MP_OM_EN_USC_DIGITAL_E1.pdf":["serviceNoPark",212],
     "en-us/Jeep/2017/Compass/2017-Compass_Next_Gen-OM-2nd_R1.pdf":["compass",235],
     "en-us/Ram/2017/1500/100330_17_DS_D_SU_EN_USA_E6_V1.pdf":["diesel",84,true],
     "en-us/Ram/2018/1500/100333_18_DS_D_SU_EN_USA_E5_V1.pdf":["diesel",56,true],
     "en-us/Ram/2019/1500/100336_19_DS_D_SU_EN_USA_E2_V1.pdf":["diesel",50,true],
     "en-us/Ram/2015/1500/100324_15_DS_D_SU_EN_USA_E6_V1.pdf":["diesel",134,true],
     "en-us/Ram/2016/1500/100327_16_DS_D_SU_EN_USA_E6_V1.pdf":["diesel",124,true],
     "en-us/Jeep/2019/Grand_Cherokee/100354_19_WK_D_SU_EN_USA_E1_V1_DIGITAL.pdf":["diesel",50,true],
     "en-us/Ram/2021/1500_DT/5633293_21_DT_OM_EN_USC_DIGITAL_E4.pdf":["diesel21",303,true],
     "en-us-ca/2027/Jeep/Grand_Cherokee/105700_27_WL_OH_EN_USC_DIGITAL_E2.pdf":["newChecks",65],
     "en-us-ca/2027/Jeep/Wrangler/106444_27_JL_OH_EN_USC_DIGITAL_E2.pdf":["newChecks",58],
     "en-us-ca/2027/Jeep/Grand_Wagoneer/106615_27_WS_OH_EN_USC_DIGITAL_E3.pdf":["newChecks",57],
     "en-us/Chrysler/2025/Pacifica_Hybrid/101095_25_RUP_OH_EN_USC_DIGITAL_E1.pdf":["newChecks",72],
     "en-us-ca/2026/Chrysler/Pacifica/103744_26_RUP_OH_EN_USC_DIGITAL_E2.pdf":["newChecks",76],
     "en-us/Jeep/2025/Wrangler/102946_25_JL_OH_EN_USC_DIGITAL_E3.pdf":["newChecks",76],
     "en-us-ca/2027/Jeep/KM74/106381_27_KM74_OH_EN_USC_DIGITAL_E2V1.pdf":["newChecks",59],
     "en-us/Jeep/2024/Wagoneer_S/103378_24_KM49_B_OH_EN_USC_DIGITAL_E2_V3.pdf":["evService",61],
     "en-us/Jeep/2025/Wagoneer_S/103384_25_KM49_OH_EN_USC_DIGITAL_E1_V2.pdf":["evService",60],
     "en-us-ca/2026/Dodge/Charger_2D4D/104023_26_LB_OH_EN_USC_DIGITAL_E2_V2.pdf":["evService",77],
     "en-us/Dodge/2024/Charger/101191_24_LB_B_OH_EN_USC_DIGITAL_E2.pdf":["evService",60],
     "en-us/Jeep/2017/Wrangler/2049.pdf":["wrangler",368,true],
};
(window.LaneSchedules ||= []).push(function(r,{c,y,b,model,engine,kind,us,ca,s,ev,guide,found:resolve,general,minder,basic,manual,hondas}){
  function found(...args){
    const result=resolve(...args);
    const url=args[1]?.split("#")[0],path=url?.split("vehicleinfo.mopar.com/assets/publications/")[1];
    const plan=laneMoparChecks[path];
    if(!plan)return result;
    const [type,page,power]=plan;
    const diesel=type.startsWith("diesel"),electric=type==="evService",latest=type==="newChecks";
    if(ev!==electric||diesel!==(kind==="Diesel")||kind==="FCEV")return result;
    const cc=parseFloat(engine);
    if(latest&&b==="Jeep"&&/^WRANGLER/.test(s)&&cc!==2&&cc!==3.6)return result;
    const ref=url+"#page="+page;
    if(!result.sources.includes(ref))result.sources.splice(1,0,ref);
    const q=result.rules,limit=(m,k,t=0)=>[us?m:k,t];
    const monthly=(...ids)=>{for(const id of ids)q[id]??=[0,1]};
    const old=type.startsWith("legacy")||type==="viper";
    monthly("coolantCheck","fluidCheck","lights");
    if(power)monthly("powerLevel");
    if(!latest&&!electric)monthly("tires");
    if(old)monthly("batteryCheck");
    else monthly("washer");
    if(latest||electric)monthly("batteryCheck","brakes","steering","suspension","boots","wiperCheck");
    function append(note){
     const extra=note.split("|");
     result.advice=extra.map((text,i)=>[result.advice?.split("|")[i],text].filter(Boolean).join(" ")).join("|");
    }
    if(electric){
     q.cabin=limit(12000,19000);
     q.coolEV=limit(150000,240000,120);
     append("Repeat monthly checks before long trips. Check tire pressure too. See the manual for electric drive module fluid service at 10 years or 150,000 mi (240,000 km).|長途駕駛前也要做每月檢查並檢查胎壓。電力驅動模組油液保養請參閱手冊，週期為 10 年或 240,000 公里（150,000 英里）。|长途驾驶前也要做每月检查并检查胎压。电驱动模块油液保养请参阅手册，周期为 10 年或 240,000 公里（150,000 英里）。|장거리 운전 전에도 월간 점검을 하고 타이어 공기압을 확인하세요. 전기 구동 모듈 오일 정비는 10년 또는 150,000마일(240,000 km) 기준으로 설명서를 확인하세요.");
     return result;
    }
    const visits=result.visits={...result.visits,brakeLines:1};
    if(old){
     if(type!=="legacyHoses")Object.assign(visits,{exhaust:1,cooling:1});
     if(type==="legacy"||type==="viper")visits.suspension=1;
     if(type==="viper")visits.hinges=1;
     append("Count each oil change as a visit. Check the manual for transmission inspections specific to your gearbox.|每次換油算作一次保養。請查閱手冊中適用於該變速箱的檢查要求。|每次换油算作一次保养。请查阅手册中适用于该变速箱的检查要求。|오일 교환 시점을 정기 점검으로 계산하세요. 사용 설명서에서 해당 변속기의 점검 항목을 확인하세요.");
     return result;
    }
    append("Count each oil change as a visit. Repeat monthly checks before long trips and check the oil level.|每次換油算作一次保養。長途駕駛前也要做每月檢查並檢查機油量。|每次换油算作一次保养。长途驾驶前也要做每月检查并检查机油量。|오일 교환 시점을 정기 점검으로 계산하세요. 장거리 운전 전에도 월간 점검을 하고 엔진 오일량을 확인하세요.");
    visits.drumCheck=1;
    if(!latest)Object.assign(visits,{brakes:1,batteryCheck:1});
    if(type!=="wrangler")visits.cooling=1;
    if(!["serviceNoExhaust","compass","wrangler"].includes(type))visits.exhaust=1;
    if(!["serviceNoPark","wrangler"].includes(type)&&!latest)visits.parking=1;
    if(["service","serviceNoExhaust","compass","diesel","wrangler"].includes(type)&&!q.rotate)visits.rotate=1;
    if(diesel){
     visits.fuelFilter=1;
     append("At each oil change, refill DEF and drain water from the fuel filter. Check biodiesel limits separately.|每次換油時請加滿尿素液並排出燃油濾芯積水。生質柴油的保養上限請另行查閱。|每次换油时请加满尿素液并排出燃油滤芯积水。生物柴油的保养上限请另行查阅。|오일 교환 시 요소수를 채우고 연료 필터의 물을 빼세요. 바이오디젤 사용 시 별도 주기 기준을 확인하세요.");
    }
    if(latest){
     const wrangler=/^WRANGLER/.test(s),grand=/^GRAND CHEROKEE/.test(s),cherokee=/^CHEROKEE/.test(s);
     q.cabin=limit(12000,wrangler?20000:19000);
     q.cool=limit(150000,240000,120);
     if(wrangler||grand||cherokee||b==="Chrysler")q.air=limit(30000,48000);
     if(wrangler||cherokee)q.rotate=limit(10000,16000);
     if(grand||cherokee){
      q.brakeFluid=[0,24];q.belt=limit(150000,240000,120);
      if(r.drive==="4WD"||r.drive==="AWD")q.frontDiffCheck=limit(30000,48000);
      if(r.drive==="4WD"||r.drive==="AWD"||r.drive==="RWD")q.rearDiffCheck=limit(30000,48000);
      if(grand&&r.drive==="4WD")q.transfer=limit(120000,192000);
     }
     if(cherokee||b==="Chrysler")q.pcv=limit(100000,160000);
     if(wrangler&&cc===2||cherokee&&cc===1.6)q.plug=limit(60000,96000);
     if(grand&&cc===2)q.plug=limit(50000,80000);
     if((grand||wrangler||b==="Chrysler")&&cc===3.6)q.plug=limit(100000,160000);
     if(wrangler&&y===2027&&r.drive==="4WD"){
      q.frontDiffCheck=[us?20000:32000,0,us?40000:64000,0];q.rearDiffCheck=q.frontDiffCheck;
     }
    }
    return result;
  }
  if((us||ca)&&["Ford","Lincoln","Mercury"].includes(b)&&!/(?:SHELBY|GT350|GT500|DARK HORSE|MACH 1|FOCUS (?:RS|ST)|FIESTA ST|RAPTOR|F-?150 (?:LIGHTNING|POLICE)|POLICE|SPECIAL SERVICE|SUPER DUTY|CNG)/.test(s)&&kind!=="FCEV"){
   const pdf="https://www.fordservicecontent.com/",classic=pdf+"Ford_Content/catalog/owner_guides/";
   const mi=(a,z,m=0)=>[us?a:z,m];
   const normal="Selected items for normal use. Follow the earlier dashboard reminder. Check the linked guide for towing, long idling, severe conditions and equipment differences. Cabin filters apply only where fitted.|以下為一般行駛的部分保養項目。如儀錶提早提示，請按提示保養。拖車、長時間怠速、嚴苛環境及不同裝備的要求請查閱手冊。冷氣濾芯只適用於有此配備的車輛。|以下为常规驾驶的部分保养项目。如仪表提前提示，请按提示保养。拖车、长时间怠速、严苛工况和不同配置的要求请查阅手册。空调滤芯仅适用于有此配置的车辆。|일반 주행 기준의 일부 정비 항목입니다. 계기판에 알림이 먼저 뜨면 그에 따르세요. 견인, 장시간 공회전, 가혹한 주행 환경 및 장비별 차이는 연결된 안내서에서 확인하세요. 에어컨 필터는 장착 차량에만 해당합니다.";
   const hybrid=kind==="HEV"||kind==="PHEV"||/\b(?:ENERGI|HYBRID|HEV|PHEV)\b/.test(s);
   const name=s.replace(/[^A-Z0-9]/g,"");
   const modelKey=name.match(/^(?:MUSTANGMACHE|MUSTANG|F150|TRANSITCONNECT|TRANSIT|ESCAPE|EXPEDITION|EXPLORER|RANGER|FUSION|FOCUS|FIESTA|BRONCOSPORT|BRONCO|ECOSPORT|FLEX|TAURUS|EDGE|MAVERICK|CMAX|MKZ|MKT|MKS|MKX|MKC|NAVIGATOR|NAUTILUS|AVIATOR|CORSAIR|TOWNCAR|MILAN|MARINER)/)?.[0];
   const gas=!hybrid&&!ev&&!kind;
   // The Canadian booklets separate car and truck publications before 2007.
   if(ca&&gas&&y>=2005&&y<=2010&&(b==="Lincoln"||b==="Ford")){
    const truck=/^(?:F150|ESCAPE|EXPEDITION|EXPLORER|RANGER|FREESTAR|FREESTYLE|E150|E250|E350)/.test(name);
    const car=/^(?:MUSTANG|CROWNVIC|FIVEHUNDRED|FOCUS|FUSION|TAURUS|THUNDERBIRD)/.test(name);
    const file=b==="Lincoln"?["05lciig1e","06lciig1e","07lciig1e","08lciig2e","09lciig1e","10lciig2e"][y-2005]:
      y===2005?(truck?"05tciig3e":null):y===2006?(truck?"06tciig2e":car?"06cciig1e":null):
      truck||car||/^(?:EDGE|FLEX|TRANSITCONNECT)/.test(name)?["07fciig2e","08fciig4e","09fciig2e","10fciig2e"][y-2007]:null;
    if(file&&!/^E[123]50/.test(name)&&(y>=2007||!/^FREE(?:STAR|STYLE)/.test(name))){
     const prior=y<=2007;
     const q={oil:prior?[10000,6]:[12000,6]};
     if(!(y===2006&&(truck||b==="Lincoln")))q.oilSevere=prior?[5000,3]:[8000,6];
     if(/FFV/.test(name)&&q.oilSevere)q.oilE85=q.oilSevere;
     if(y===2008&&b==="Ford"){
      q.cabin=[24000,0];q.plug=[144000,0];
      if(!name.startsWith("FOCUS"))q.air=[48000,0];
     }
     return found(q,classic+file+".pdf","specific","Canadian gasoline schedule. Check the special operating conditions in the booklet for frequent towing, idling, heavy loads or E85 use. Filters apply where fitted.|加拿大汽油車保養表。經常拖車、怠速、重載或使用 E85 時，請查看手冊的特殊用車條件。濾芯項目只適用於裝有該配備的車輛。|加拿大汽油车保养表。经常拖车、怠速、重载或使用 E85 时，请查看手册的特殊用车条件。滤芯项目仅适用于配备该部件的车辆。|캐나다 가솔린 차량 정비 기준입니다. 견인이나 공회전이 잦거나 무거운 짐을 싣거나 E85 연료를 사용한다면 안내서의 특수 운행 조건을 확인하세요. 필터는 해당 부품이 장착된 차량에만 적용됩니다.");
    }
   }
   if(us&&gas&&y>=2005&&y<=2010&&/^(?:F150|ESCAPE|EXPEDITION|EXPLORER|RANGER|MUSTANG|CROWNVIC|FIVEHUNDRED|FOCUS|FREESTAR|FREESTYLE|FUSION|TAURUS|THUNDERBIRD|MILAN|GRANDMARQUIS|MONTEGO|MONTEREY|MARINER|MOUNTAINEER|MARKLT|NAVIGATOR|LS|TOWNCAR|ZEPHYR|SABLE|FLEX|EDGE|MKZ|MKX|MKS|MKT|TRANSITCONNECT)/.test(name)&&!(y===2007&&/^(?:EDGE|MKX|MKZ)/.test(name))){
    const file=["05frdmg4e","06frdmg3e","07linmg1e","08frdmg3e","09frdmg1e","10frdmg2e"][y-2005],early=y<=2007;
    const rules={oil:early?[5000,6]:[7500,6],oilSevere:early?[3000,3]:[5000,6],rotate:[early?5000:7500,0],plug:[early?100000:90000,0],cabin:[15000,0]};
    if(!/^FOCUS/.test(name))rules.air=[30000,0];
    if(y===2010)rules.cool=[105000,72,45000,36];
    const extra=y===2010?"":" For factory Premium Gold coolant, check the separate calendar limits in the booklet.";
    const note=normal.split("|").map((v,i)=>v+[" Under special conditions, change oil sooner if you reach 200 engine hours."+extra," 特殊情況下，引擎運作滿 200 小時便要換油。如使用原廠 Premium Gold 冷卻液，請查看手冊的更換期限。"," 特殊情况下，发动机运行满 200 小时就要换油。如使用原厂 Premium Gold 冷却液，请查看手册的更换期限。"," 특수 운행 조건에서는 엔진 가동 시간이 200시간에 먼저 도달하면 오일을 교환하세요."+(y===2010?"":" 순정 Premium Gold 냉각수를 사용한다면 사용 설명서에서 별도의 교환 기한을 확인하세요.")][i]).join("|");
    return found(rules,classic+file+".pdf","specific",note);
   }
   if(b==="Ford"&&kind==="HEV"&&(modelKey==="ESCAPE"&&y>=2005&&y<=2012||modelKey==="FUSION"&&y>=2010&&y<=2012)){
    const esc=modelKey==="ESCAPE",file=String(y).slice(-2)+(esc?"hevog":"fhyog")+((esc?(y===2006||y===2009):y===2010)?2:1)+"e.pdf";
    const rules={oil:mi(10000,16000,12),cool:[us?100000:160000,y<=2006?60:72,us?50000:80000,36]};
    if(y>=2006&&y<=2010)rules.plug=mi(100000,160000);
    return found(rules,classic+file,"monitor",y<=2010?"Change oil earlier if the engine reaches 200 hours or the dashboard calls for service. The guide covers extra work in severe conditions.|引擎運作滿 200 小時或儀錶提早提示時，請提早更換機油。嚴苛行車環境下的額外保養請參閱手冊。|发动机运行满 200 小时或仪表提前提示时，请提前更换机油。严苛工况下的额外保养请查阅手册。|엔진 가동 시간이 200시간에 먼저 도달하거나 계기판에 정비 알림이 먼저 뜨면 오일을 일찍 교환하세요. 가혹 조건에서 필요한 추가 작업은 안내서에 나와 있습니다.":normal);
   }
   // Per-model schedules. Omitted flags leave unverified items to the linked manual.
   const books={"F1502011":["11f12og2e.pdf","pcaxt"],
    "F1502012":["12f12og3e.pdf","x"],
    "F1502013":["13f12om2e.pdf","paxt"],
    "F1502016":["2016-F150-Owner-Manual-version-3_om_EN-US_02_2017.pdf","pcaxt"],
    "F1502020":["2020-Ford-F-150-Owners-Manual-version-2_om_EN-US_12_2019.pdf","pcaybt"],
    "F1502021":["2021-Ford-F-150-Owners-Manual-version-1_om_EN-US_09_2020.pdf","caybt"],
    "F1502022":["2022-Ford-F-150-Owners-Manual-version-1_om_EN-US_10_2021.pdf","caybt"],
    "F1502024":["2024_Ford_F-150_Owners_Manual_version_1_om_EN-US.pdf",""],
    "ESCAPE2011":["11204og4e.pdf","pcaxt"],
    "ESCAPE2012":["12204og1e.pdf","x"],
    "ESCAPE2020":["2020-Ford-Escape-Gas-HEV-PHEV-Owners-Manual-version-3_om_EN_08_2020.pdf","pcaybt"],
    "ESCAPE2021":["2021-Ford-Escape-Owners-Manual-version-1_om_EN-US_11_2020.pdf","pcaybt"],
    "EXPLORER2011":["11expog3e.pdf","pcaxt"],
    "EXPLORER2012":["12expog1e.pdf","x"],
    "EXPLORER2013":["13expom1e.pdf","x"],
    "EXPLORER2014":["2014-Explorer-Owners-Manual-version-3_om_EN-US_02_2014.pdf","pcaxt"],
    "EXPLORER2015":["~2015-explorer-owners-manual-version-2_om_en-us_09_2014.pdf","pcaxt"],
    "EXPLORER2017":["2017-Ford-Explorer-Owners-Manual-version-1_om_EN-US_04_2016.pdf","pcaxt"],
    "EXPLORER2018":["2018-Ford-Explorer-Owners-Manual-version-3_om_EN-US-EN-CA_04_2018.pdf","pcaxbt"],
    "EXPLORER2022":["2022-Ford-Explorer-Owners-Manual-version-1_om_EN-US_09_2021.pdf","pcaybt"],
    "FUSION2011":["11fsnog3e.pdf","pcaxt"],
    "FUSION2012":["12fsnog1e.pdf","x"],
    "FUSION2017":["2017-Fusion-Owner-Manual-version-2_OM_EN-US_4_2017.pdf","pcaxt"],
    "FUSIONHYBRID2020":["2020-Ford-Fusion-Hybrid-Energi-Owners-Manual-version-2_om_EN-US_12_2019.pdf","pcaybt"],
    "FOCUS2011":["11focog1e.pdf","f"],
    "FOCUS2012":["12focog3e.pdf","x"],
    "FOCUS2013":["13focom1e.pdf","pcaxt"],
    "FOCUSELECTRIC2013":["13fevom1e.pdf","e"],
    "FOCUS2014":["2014-Focus-Owners-Manual-version-3_om_EN-US_03_2014.pdf","pcaxt"],
    "FOCUS2016":["2016-Focus-Owners-Manual-version-2_om_EN-US_11_2015.pdf","pcaxt"],
    "MKT2015":["2015-MKT-Owners-Manual-version-1_om_EN-US_10_2014.pdf","pcaxt"],
    "FOCUS2017":["2017-Ford-Focus-Owners-Manual-version-1_om_EN-US_EN-CA_10_2016.pdf","pcaxt"],
    "FOCUS2018":["2018-Ford-Focus-Owner-Manual-version-1_om_EN-US_09_2017.pdf","pcaxt"],
    "NAUTILUS2023":["2023_Nautilus_Owners_Manual_version_1_om_EN-US.pdf","pcavbt"],
    "TRANSIT2024":["2024_Ford_Transit_Owners_Manual_version_1_om_EN-US.pdf","pavbt"],
    "MUSTANG2011":["11musog3e.pdf","pcaxt"],
    "MUSTANG2012":["12musog2e.pdf","x"],
    "MUSTANG2013":["13musom1e.pdf","cx"],
    "MUSTANG2014":["2014-Mustang-Owners-Manual-version-3_om_EN-US_02_2014.pdf","pcaxt"],
    "MUSTANG2016":["2016-Mustang-Owners-Manual-version-1_om_EN-US_07_2015.pdf","pcaxt"],
    "MUSTANG2017":["2017-Ford-Mustang-Owners-Manual-version-2_om_EN-US_EN-CA_12_2016.pdf","pcaxt"],
    "MUSTANG2019":["2019-Ford-Mustang-Owners-Manual-version-1_om_EN-US_05_2018.pdf","pcaxt"],
    "MUSTANG2020":["2020-Ford-Mustang-Owners-Manual-version-2_om_EN-US_12_2019.pdf","pcaybt"],
    "MUSTANG2021":["2021-Ford-Mustang-Owners-Manual-version-1_om_EN-US_11_2020.pdf","pcaybt"],
    "MUSTANGMACHE2021":["2021-Ford-Mustang-Mach-E-Owners-Manual-Job-2_version-1_om_EN-US_05_2021.pdf","e"],
    "MUSTANG2022":["2022-Ford-Mustang-Owners-Manual-version-1_om_EN-US_11_2021.pdf","pcavbt"],
    "MUSTANGMACHE2022":["2022-Ford-Mustang-Mach-E-Owners-Manual_version-1_om_EN-US_10_2021.pdf","e"],
    "MUSTANGMACHE2023":["2023_Ford_Mustang_Mach-E_Owners_Manual_version_1_om_EN-US.pdf","e"],
    "MUSTANG2027":["2027-Mustang-OM-enUSA-V1.pdf",""],
    "EDGE2011":["11edgog3e.pdf","pcaxt"],
    "EDGE2012":["12edgog1e.pdf","x"],
    "EDGE2013":["13edgom1e.pdf","x"],
    "EDGE2014":["2014-Edge-Owners-Manual-version-2_om_EN-US_03_2014.pdf","pcaxt"],
    "EDGE2016":["2016-Ford-Edge-Owners-Manual-version-2_om_EN-US_EN-CA_04_2016.pdf","pcaxt"],
    "EDGE2018":["2018-Ford-Edge-Owners-Manual-version-1_om_EN-US_EN-CA_08_2017.pdf","pcat"],
    "EDGE2021":["2021-Ford-Edge-Owners-Manual-version-1_om_EN-US_12_2020.pdf","pcavbt"],
    "BRONCO2021":["2021-Ford-Bronco-Owners-Manual-version-1B_om_EN-US_03_2021.pdf","pcaybt"],
    "BRONCOSPORT2022":["2022-Ford-Bronco-Sport-Owners-Manual-version-1_om_EN-US_09_2021.pdf","pcaybt"],
    "BRONCO2024":["2024_Ford_Bronco_Owners_Manual_version_1_om_EN-US.pdf",""],
    "NAVIGATOR2017":["2017-Lincoln-Navigator-Owners-Manual-version-2_om_EN-US-EN-CA_01_2017.pdf","pcat"],
    "MKX2018":["~2018-lincoln-mkx-owner-manual-version-2_om_en-us_02_2018.pdf","pcaxt"],
    "RANGER2020":["2020-Ford-Ranger-Owners-Manual-version-2_om_EN-US_03_2020.pdf","pcavbt"],
    "RANGER2022":["2022-Ford-Ranger-Owners-Manual-version-1_om_EN-US_11_2021.pdf","pcavbt"],
    "EXPEDITION2011":["11exdog1e.pdf","f"],
    "EXPEDITION2013":["13exdom1e.pdf","f"],
    "EXPEDITION2017":["2017-Expedition-Owners-Manual-version-1_om_EN-US_04_2016.pdf","paxt"],
    "EXPEDITION2018":["2018-Ford-Expedition-Owners-Manual-version-1_om_EN-US_08_2017.pdf","pcat"],
    "EXPEDITION2025":["25_U717_Expedition_OM_ENG_V1.pdf","pcavbt"],
    "EXPEDITION2022":["2022-Ford-Expedition-Owners-Manual-version-1_om_EN-US_11_2021.pdf","pcavbt"],
    "TRANSITCONNECT2013":["13trcom1e.pdf","f"],
    "TRANSIT2018":["2018-Ford-Transit-Owners-Manual-verison-3_om_EN-US-EN-CA_05_2018.pdf","paxt"],
    "TRANSIT2019":["2019-Ford-Transit-Owner-Manual-version-1_om_EN-US_En-CA_08_2018.pdf","paxt"],
    "TRANSITCONNECT2019":["2019-Ford-Transit-Connect-Owners-Manual-version-1_om_EN-US_05_2018.pdf","pcaxt"],
    "TRANSIT2021":["2021-Ford-Transit-Owners-Manual-version-2_om_EN-US_04_2021.pdf","pcavbt"],
    "ECOSPORT2018":["2018-Ford-EcoSport-Owners-Manual-version-1_om_EN_US.pdf","pcax"],
    "ECOSPORT2020":["2020-Ford-Ecosport-Owners-Manual-version-1_EN_US.pdf","xb"],
    "MAVERICK2025":["2025_P758_Maverick_OM_USCAN_enUSA.pdf","pcavbt"],
    "FLEX2011":["11flxog1e.pdf","pcaxt"],
    "FIESTA2013":["13fstom1e.pdf","pcat"],
    "FIESTA2014":["2014-Fiesta-Owners-Manual-Third-Print_om_en-us_10_2013.pdf","pca"],
    "FIESTA2017":["2017-Ford-Fiesta-Owners-Manual-version-2_om_EN-US-EN-CA_05_2017.pdf","pcax"],
    "FIESTA2019":["2019-Ford-Fiesta-Owner-Manual-version-2_om_EN-US_11_2018.pdf","pcax"],
    "MKZ2011":["11378og2e.pdf","pcaxt"],
    "MKT2011":["11mktog1e.pdf","pcaxt"],
    "MKT2013":["13mktom2e.pdf","pcaxt"],
    "MKX2011":["11mkxog2e.pdf","pcaxt"],
    "MKX2013":["13mkxom3e.pdf","pcaxt"],
    "MKS2013":["13mksom1e.pdf","x"],
    "MKS2011":["11mksog2e.pdf","pcaxt"],
    "MKC2017":["2017-MKC-Owners-Manual-version-1_om_EN-US_02_2016.pdf","pcaxt"],
    "FLEX2013":["13flxom2e.pdf","pcaxt"],
    "FLEX2019":["2019_Ford_Flex_Owner_Manual_version_2_om_EN-US_072108.pdf","pcaxt"],
    "TRANSITCONNECT2020":["2020-Ford-Transit-Connect-Owners-Manual-version-1_om_EN-US_07_2019.pdf","pcaxbt"],
    "TAURUS2011":["11tauog3e.pdf","pcaxt"],
    "TAURUS2013":["13tauom3e.pdf","pcaxt"],
    "TAURUS2016":["2016-Taurus-Owners-Manual-version-2_om_EN-US-EN-CA_05_2016.pdf","pcaxt"],
    "CMAX2013":["13cmhom2e.pdf","pcaxt"],
    "NAVIGATOR2013":["13navom1e.pdf","f"],
    "NAVIGATOR2014":["14navom1e.pdf","f"],
    "NAVIGATOR2022":["2022-Lincoln-Navigator-Owners-Manual-version-1_om_EN-US_11_2021.pdf","pcavbt"],
    "NAUTILUS2022":["2022-Lincoln-Nautilus-Owners-Manual-version-1_om_EN_USA_09_2021.pdf","pcavbt"],
    "NAUTILUS2024":["2024_Lincoln_Nautilus_Owners_Manual_version_1.2_EN-US.pdf",""],
    "AVIATOR2022":["2022-Lincoln-Aviator-Owners-Manual-version-1_om_EN-US_04_2021.pdf","pcaybt"],
    "TRANSITCONNECT2018":["2018-Ford-Transit-Connect-Owners-Manual-version-1_OM_EN-US_04_2017.pdf","pcaxt"],
    "ESCAPE2013":["13204om1e.pdf",""],
    "MKZ2012":["12378og1e.pdf","cx"],
    "MKZ2013":["13378om1e.pdf","x"],
    "MKZ2014":["14378om1e.pdf","cax"],
    "EXPEDITION2012":["12exdog1e.pdf","f"],
    "EXPEDITION2014":["14exdom1e.pdf","f"],
    "NAVIGATOR2011":["11navog1e.pdf","f"],
    "NAVIGATOR2012":["12navog1e.pdf","f"],
    "TRANSITCONNECT2012":["12trcog1e.pdf","f"],
    "MKT2012":["12mktog1e.pdf","cx"],
    "MKT2014":["14mktom1e.pdf","pcaxt"],
    "MKS2012":["12mksog1e.pdf","cx"],
    "MKS2014":["14mksom1e.pdf","pcaxt"],
    "MKX2012":["12mkxog1e.pdf","cx"],
    "TAURUS2012":["12tauog1e.pdf","cx"],
    "TAURUS2014":["14tauom1e.pdf","pcaxt"],
    "FLEX2012":["12flxog1e.pdf","cx"],
    "FLEX2014":["14flxom1e.pdf","pcaxt"],
    "MILAN2011":["11mlnog1e.pdf","pcaxt"],
    "MARINER2011":["11mrnog1e.pdf","pcaxt"],
    "TOWNCAR2011":["11towog1e.pdf","f"],
    "FUSION2013":["13fsnom1e.pdf","ca"],
    "FUSION2014":["14fsnom1e.pdf","cax"],
    "FUSIONHYBRID2014":["14fhyom1e.pdf","pcax"],
    "FIESTA2012":["12fstog1e.pdf","cx"]};
   const key=ev&&modelKey==="FOCUS"?"FOCUSELECTRIC":hybrid&&modelKey==="FUSION"?"FUSIONHYBRID":modelKey;
   const record=key&&books[key+y];
   if(record){
    let [file,flags]=record;
    const root=/^1\d\w+\.pdf$/.test(file)?classic:pdf+(file.startsWith("~")?"ford_content/catalog/owner_information/":"Ford_Content/Catalog/owner_information/");
    const link=root+file.replace(/^~/,""),has=f=>flags.includes(f);
    if(ev&&flags==="e"){
     const rules={visit:mi(10000,16000,12),rotate:mi(10000,16000,12),cabin:mi(20000,32000)};
     if(key==="MUSTANGMACHE")rules.brakeFluid=[0,36];
     return found(rules,link,"specific",normal);
    }
    const electrified=hybrid&&/^(?:CMAX2013|FUSIONHYBRID(?:2014|2020)|MAVERICK2025|F150202[124]|ESCAPE202[01]|EXPLORER2022|AVIATOR2022|NAUTILUS2024)$/.test(key+y);
    if(gas||electrified){
     const sixTwo=key==="F150"&&y<=2013&&/^6\.2 L\b/.test(engine);
     if(flags==="f"||sixTwo){
      const rules={oil:mi(7500,12000,6),air:mi(30000,48000)};
      if(y>=2012)rules.plug=mi(97500,156000);
      else rules.plug=mi(105000,168000);
      if(y>=2012)rules.cool=[us?105000:168000,72,us?45000:72000,36];
      return found(rules,link,"specific",normal);
     }
     const rules={oil:mi(10000,16000,12)};
     if(electrified){
      rules.oil=[0,12];
      if(key==="FUSIONHYBRID"&&kind==="HEV")rules.oil=mi(10000,16000,12);
      if((key==="CMAX"||key==="FUSIONHYBRID"&&y===2020)&&(kind==="PHEV"||/ENERGI/.test(s)))rules.oil=mi(20000,32000,24);
      if(key==="FUSIONHYBRID"&&y===2014&&kind==="PHEV")delete rules.oil;
     }
     if(has("p"))rules.plug=mi(100000,160000);
     if(has("a"))rules.air=mi(30000,48000);
     if(has("c")&&!(key==="F150"&&y===2011))rules.cabin=mi(20000,32000);
     if(has("b"))rules.brakeFluid=[0,36];
     if(has("x"))rules.cool=[us?100000:160000,72,us?50000:80000,36];
     if(has("y")||has("v"))rules.cool=[us?200000:has("v")?320000:322000,120,us?100000:160000,60];
     if(has("t")&&/^(?:A(?:uto|[MSV]?\d)|CVT)/i.test(r.gear)&&!/5-spd/i.test(r.gear))rules.at=mi(150000,240000);
     if(key==="ECOSPORT"&&y===2020)Object.assign(rules,{oil:mi(12500,20000,12),cabin:mi(12500,20000),air:mi(18500,30000),plug:mi(25000,40000)});
     if(key==="TRANSIT"&&y===2024&&!/Turbo/i.test(engine))rules.oil=[0,12];
     return found(rules,link,"monitor",normal);
    }
   }
  }
  if((us||ca)&&["Buick","Cadillac","Chevrolet","GMC"].includes(b)){
    const fuel=!ev&&!kind, mi=(m,k)=>us?m:k;
    if(b==="Chevrolet"&&y===2027&&/^CORVETTE\b/.test(s)&&(!kind||kind==="HEV")){
      const book="https://device.report/m/214af9e52024013f7fde20d1e19bfe531f851ecd4dd64e1cd8079ab3d34762c0";
      const visit=[mi(7500,12000),0],long=mi(150000,240000);
      const rules={visit,oil:[0,12],rotate:visit,brakes:visit,coolantCheck:visit,cabin:[mi(22500,36000),24],
        atCheck:[mi(22500,36000),0],at:[mi(45000,72000),36],plug:[mi(97500,156000),0],cool:[long,72],brakeFluid:[0,60]};
      if(/GRAND SPORT X|ZR1X/.test(s))rules.coolEV=[long,60];
      return found(rules,book,"specific",
       "Change the dual-clutch external filter at the 7,500 mi (12,000 km) break-in service, then at each 22,500 mi (36,000 km) milestone and with fluid changes. Follow earlier oil and transmission alerts. Keep different tire sizes on their own axles. See the archived manual for track use.|雙離合器變速箱外置濾芯須在磨合期 12,000 公里（7,500 英里）保養時更換，之後在每個 36,000 公里（22,500 英里）里程點以及換液時更換。機油及變速箱如提早提示，請依提示保養。不同尺寸輪胎不可前後換位。賽道使用請查看手冊存檔。|双离合变速箱外置滤芯须在磨合期 12,000 公里（7,500 英里）保养时更换，之后在每个 36,000 公里（22,500 英里）里程点以及换液时更换。机油及变速箱如提前提示，请按提示保养。不同尺寸轮胎不可前后换位。赛道使用请查看手册存档。|듀얼 클러치 변속기 외부 필터는 길들이기 정비 시 7,500마일(12,000 km)에 교환하고 이후 22,500마일(36,000 km)의 배수마다, 변속기 오일 교환 때마다 교환하세요. 엔진 및 변속기 오일 알림이 먼저 뜨면 따르세요. 크기가 다른 타이어는 앞뒤를 바꾸지 마세요. 트랙 주행 시 보관된 설명서를 확인하세요.");
    }
    if(us&&y===2005&&b==="GMC"&&/^SIERRA 2500 HD\b/.test(s)&&!s.includes("CNG")&&fuel){
      return found({oil:[0,12],cool:[150000,60],beltCheck:[150000,0]},
       "https://experience.gm.com/ownercenter/content/dam/gmownercenter/gmna/dynamic/manuals/2005/gmc/sierra_2500HD/2005_gmc_sierra_owners.pdf#page=532","monitor",
       "Follow the oil life reminder earlier. Use the Maintenance I and II checks in the gasoline manual, including brake and steering inspections.|如機油壽命提示提早出現，請提早換油。請按汽油版手冊保養 I 和 II 的要求檢查煞車及轉向系統等項目。|如机油寿命提示提前出现，请提前换油。请按汽油版手册保养 I 和 II 的要求检查制动及转向系统等项目。|오일 수명 알림이 먼저 뜨면 일찍 교환하세요. 가솔린용 설명서의 정비 I 및 II에 따라 브레이크와 조향 장치 등을 점검하세요.");
    }
    // Gasoline 1500 trucks. The EPA names can omit the series or start with C/K.
    // Avoid applying the light-duty book to diesel, electrified, HD or fleet variants.
    const truck=(b==="Chevrolet"&&/^(?:[CK]1500 )?SILVERADO\b/.test(s))||(b==="GMC"&&/^(?:[CK]1500 )?SIERRA\b/.test(s));
    if(truck&&fuel&&!/2500|3500|HEAVY DUTY|\bHD\b|HYBRID|DIESEL|POLICE|SPECIAL SERVICE|CNG|\bEV\b/.test(s)){
      const books={
        Chevrolet:{
          2014:"https://www.chevrolet.ca/en/ownercenter/content/dam/gmownercenter/gmna/GMCC/dynamic/2014/chevrolet/silverado/en/2014_Chevrolet_Silverado_2nd_Print_Manual_en_CA.pdf#page=485",
          2017:"https://www.chevrolet.ca/en/ownercenter/content/dam/gmownercenter/gmna/GMCC/dynamic/2017/chevrolet/Silverado/en/2017_chevrolet_silverado_manual_en_ca.pdf#page=454",
          2020:"https://www.chevrolet.ca/en/ownercenter/content/dam/gmownercenter/gmna/GMCC/dynamic/2020/chevrolet/Silverado-1500/en/2020-chevrolet-silverado-1500-2500hd-3500hd-owners-manual-english.pdf#page=441"
        },
        GMC:{
          2018:"https://www.gmccanada.ca/en/ownercenter/content/dam/gmownercenter/gmna/GMCC/dynamic/2018/gmc/Sierra/en/18_GMC_Sierra_OM_U_en_US_84016542A_2017MAY11.pdf#page=433",
          2020:"https://www.gmccanada.ca/en/ownercenter/content/dam/gmownercenter/gmna/GMCC/dynamic/2020/gmc/Sierra-1500/en/2020-gmc-sierra-denali-owners-manual-english.pdf#page=443",
          2021:"https://www.gmc.com/ownercenter/content/dam/gmownercenter/gmna/dynamic/manuals/2021/gmc/sierra-1500/2021-gmc-sierra-1500-owners-manual.pdf#page=411"
        }
      };
      const chart=books[b]?.[y],litres=parseFloat(engine);
      if(chart&&[4.3,5.3,6.2,...(y>=2020?[2.7]:[])].includes(litres)){
        const visit=[mi(7500,12000),0],long=mi(150000,240000);
        const rules={visit,oil:[0,12],rotate:visit,brakes:visit,coolantCheck:visit,
          cabin:[mi(22500,36000),24],cool:[long,60],beltCheck:[long,120],
          brakeFluid:y===2014?[long,120]:[0,60]};
        if(y!==2021){
          rules.plug=[litres===2.7?mi(60000,96000):mi(97500,156000),0];
          rules.emissions=[mi(45000,72000),0];
        }
        if(y<=2018)Object.assign(rules,{air:[mi(45000,72000),48],airCheck:visit});
        if(y===2014){
          if(/^A/i.test(r.gear))rules.at=[mi(97500,156000),0];
          if(r.drive==="4WD")rules.transfer=[mi(97500,156000),0];
        }
        if(y>=2020)Object.assign(rules,{wipers:[mi(15000,24000),12]});
        if(y!==2017){
          const steering=[visit[0],y===2014?0:12];
          Object.assign(rules,{steering,suspension:steering,exhaust:visit});
        }
        const note=["Normal use. Follow the oil life display sooner. Rotate tires only where permitted. Towing or off-road use may require earlier service.",
          "適用於一般行駛。請遵從較早出現的機油壽命提示。輪胎配置允許時才對調。拖車或越野可能需提早保養。",
          "适用于常规驾驶。请遵从较早出现的机油寿命提示。轮胎配置允许时才换位。拖车或越野可能需提早保养。",
          "일반 주행 기준입니다. 오일 수명 알림이 먼저 뜨면 그에 따르세요. 허용되는 경우에만 타이어 위치를 교환하세요. 견인이나 험로 주행 시 정비 시기가 앞당겨질 수 있습니다."];
        if(y>=2020){
          Object.assign(rules,{boots:visit,parking:visit});
          const air=["Check the engine air filter life display or inspect the filter at each visit. Replace the A/C desiccant every seven years.",
            "每次保養時查看引擎空氣濾芯壽命提示或檢查濾芯。每七年更換冷氣乾燥劑。",
            "每次保养时查看发动机空气滤芯寿命提示或检查滤芯。每七年更换空调干燥剂。",
            "매번 엔진 에어 필터 잔여 수명을 확인하거나 필터를 점검하세요. 에어컨 건조제는 7년마다 교환하세요."];
          note.forEach((v,i)=>note[i]=v+" "+air[i]);
        }
        return found(rules,chart,"specific",note.join("|"));
      }
    }
    const models={ "CHEVROLET 2021 COLORADO": [ "https://www.chevrolet.ca/en/ownercenter/content/dam/gmownercenter/gmna/GMCC/dynamic/2021/chevrolet/colorado/en/2021-chevrolet-colorado-owners-manual-english.pdf", 1 ], "CHEVROLET 2023 EQUINOX": [ "https://www.chevrolet.ca/en/ownercenter/content/dam/gmownercenter/gmna/GMCC/dynamic/2023/chevrolet/equinox/en/2023-chevrolet-equinox-owners-manual-english.pdf", 1 ], "CHEVROLET 2023 TRAVERSE": [ "https://www.chevrolet.ca/en/ownercenter/content/dam/gmownercenter/gmna/GMCC/dynamic/2023/chevrolet/traverse/en/2023-chevrolet-traverse-owners-manual-2-english.pdf", 1 ], "CHEVROLET 2018 EQUINOX": [ "https://www.chevrolet.ca/en/ownercenter/content/dam/gmownercenter/gmna/GMCC/dynamic/2018/chevrolet/Equinox/en/18_CHEV_Equinox_OM_U_en_US_23143657D_2017AUG18_4P.pdf", 1 ], "CHEVROLET 2021 EQUINOX": [ "https://www.chevrolet.ca/en/ownercenter/content/dam/gmownercenter/gmna/GMCC/dynamic/2021/chevrolet/equinox/en/2021-chevrolet-equinox-owners-manual-english.pdf", 1 ], "CADILLAC 2023 ESCALADE": [ "https://www.cadillaccanada.ca/en/ownercenter/content/dam/gmownercenter/gmna/GMCC/dynamic/2023/cadillac/escalade/en/2023-cadillac-escalade-owners-manual-english.pdf", 1 ], "CADILLAC 2018 XTS": [ "https://www.cadillaccanada.ca/en/ownercenter/content/dam/gmownercenter/gmna/GMCC/dynamic/2018/cadillac/XTS/en/18_CAD_XTS_OM_U_en_US_23395456A_2017JUNE30.pdf", 1 ], "CADILLAC 2018 ESCALADE": [ "https://www.cadillaccanada.ca/en/ownercenter/content/dam/gmownercenter/gmna/GMCC/dynamic/2018/cadillac/Escalade/en/18_CAD_Escalade_OM_U_en_US_84016525A_2017JUN23.pdf", 1 ], "CADILLAC 2018 XT5": [ "https://www.cadillaccanada.ca/en/ownercenter/content/dam/gmownercenter/gmna/GMCC/dynamic/2018/cadillac/XT5/en/18_CAD_XT5_OM_U_en_US_23275408B_2017OCT03_2P.pdf", 1 ], "BUICK 2019 ENCORE": [ "https://www.buick.ca/en/ownercenter/content/dam/gmownercenter/gmna/GMCC/dynamic/2019/buick/Encore/en/19_BUI_Encore_OM_en_US_U_84180408B_2018SEP24_2P.pdf", 0 ], "BUICK 2019 REGAL": [ "https://www.buick.ca/en/ownercenter/content/dam/gmownercenter/gmna/GMCC/dynamic/2019/buick/Regal/en/2019-buick-regal-owners-manual-english.pdf", 0 ], "BUICK 2014 ENCLAVE": [ "https://www.buick.ca/en/ownercenter/content/dam/gmownercenter/gmna/GMCC/dynamic/2014/buick/enclave/en/2014_Buick_Enclave_en_CA.pdf", 0 ], "BUICK 2017 ENCLAVE": [ "https://www.buick.ca/en/ownercenter/content/dam/gmownercenter/gmna/GMCC/dynamic/2017/buick/enclave/en/2017_buick_enclave_manual_en_ca.pdf", 1 ], "BUICK 2019 ENCLAVE": [ "https://www.buick.ca/en/ownercenter/content/dam/gmownercenter/gmna/GMCC/dynamic/2019/buick/Enclave/en/19_BUI_Enclave_OM_en_US_U_84149412B_2018SEP12_2P.pdf", 1 ], "CADILLAC 2018 ATS": [ "https://www.cadillaccanada.ca/en/ownercenter/content/dam/gmownercenter/gmna/GMCC/dynamic/2018/cadillac/ATS/en/18_CAD_ATS_OM_U_en_US_23396040A_2017MAY11.pdf", 1 ], "CADILLAC 2016 ATS": [ "https://www.cadillaccanada.ca/en/ownercenter/content/dam/gmownercenter/gmna/GMCC/dynamic/2016/cadillac/ats/en/2016_Cadillac_ATS_2nd_Print_Manual_en_CA.pdf", 1 ], "CADILLAC 2023 XT6": [ "https://www.cadillaccanada.ca/en/ownercenter/content/dam/gmownercenter/gmna/GMCC/dynamic/2023/cadillac/xt6/en/2023-cadillac-xt6-owners-manual-english.pdf", 1 ], "CADILLAC 2015 SRX": [ "https://www.cadillaccanada.ca/en/ownercenter/content/dam/gmownercenter/gmna/GMCC/dynamic/2015/cadillac/srx/en/2015_Cadillac_SRX_2nd_Print_Manual_en_CA.pdf", 0 ], "CHEVROLET 2020 BOLT EV": [ "https://www.chevrolet.ca/en/ownercenter/content/dam/gmownercenter/gmna/GMCC/dynamic/2020/chevrolet/bolt-ev/en/2020-chevrolet-bolt-ev-owners-manual-english.pdf", 1 ], "CHEVROLET 2019 BOLT EV": [ "https://www.chevrolet.ca/en/ownercenter/content/dam/gmownercenter/gmna/GMCC/dynamic/2019/chevrolet/Bolt/en/2019-chevrolet-bolt-ev-owners-manual-english.pdf", 1 ], "CHEVROLET 2023 BOLT EV": [ "https://www.chevrolet.ca/en/ownercenter/content/dam/gmownercenter/gmna/GMCC/dynamic/2023/chevrolet/bolt-ev/en/2023-chevrolet-bolt-ev-owners-manual-english.pdf", 1 ], "CHEVROLET 2022 BOLT EV": [ "https://www.chevrolet.ca/en/ownercenter/content/dam/gmownercenter/gmna/GMCC/dynamic/2022/chevrolet/bolt-ev/en/2022-chevrolet-bolt-ev-owners-manual-english.pdf", 1 ], "CHEVROLET 2018 BOLT EV": [ "https://www.chevrolet.ca/en/ownercenter/content/dam/gmownercenter/gmna/GMCC/dynamic/2018/chevrolet/Bolt/en/18i_CHEV_BoltEV_OM_en_US_U_84486646B_2018FEB19_2P.pdf", 1 ], "CHEVROLET 2023 CAMARO": [ "https://www.chevrolet.ca/en/ownercenter/content/dam/gmownercenter/gmna/GMCC/dynamic/2023/chevrolet/camaro/en/2023-chevrolet-camaro-owners-manual-english.pdf", 1 ], "CHEVROLET 2019 IMPALA": [ "https://www.chevrolet.ca/en/ownercenter/content/dam/gmownercenter/gmna/GMCC/dynamic/2019/chevrolet/Impala/en/19_CHEV_Impala_OM_en_US_U_84136724B_2018SEP05_2P.pdf", 1 ], "CHEVROLET 2023 BOLT EUV": [ "https://www.chevrolet.ca/en/ownercenter/content/dam/gmownercenter/gmna/GMCC/dynamic/2023/chevrolet/bolt-euv/en/2023-chevrolet-bolt-euv-owners-manual-english.pdf", 1 ], "CHEVROLET 2023 SILVERADO 2500": [ "https://www.chevrolet.ca/en/ownercenter/content/dam/gmownercenter/gmna/GMCC/dynamic/2023/chevrolet/silverado-2500/en/2023-chevrolet-silverado-2500-hd-3500-hd-owners-manual-english.pdf", 1 ], "BUICK 2017 ENVISION": [ "https://www.buick.ca/en/ownercenter/content/dam/gmownercenter/gmna/GMCC/dynamic/2017/buick/envision/en/2017_buick_envision_manual_en_ca.pdf", 0 ], "GMC 2021 ACADIA": [ "https://www.gmccanada.ca/en/ownercenter/content/dam/gmownercenter/gmna/GMCC/dynamic/2021/gmc/acadia/en/2021-gmc-acadia-denali-owners-manual-english.pdf", 1 ], "GMC 2020 SIERRA 1500": [ "https://www.gmccanada.ca/en/ownercenter/content/dam/gmownercenter/gmna/GMCC/dynamic/2020/gmc/Sierra-1500/en/2020-gmc-sierra-denali-owners-manual-english.pdf", 1 ], "GMC 2019 CANYON": [ "https://www.gmccanada.ca/en/ownercenter/content/dam/gmownercenter/gmna/GMCC/dynamic/2019/gmc/Canyon/en/2019-gmc-canyon-denali-owners-manual-english.pdf", 1 ], "GMC 2019 SIERRA": [ "https://www.gmccanada.ca/en/ownercenter/content/dam/gmownercenter/gmna/GMCC/dynamic/2019/gmc/Sierra/en/19_GMC_Sierra_Lim_1500_Sierra_Sierra_Denali_2500_3500_OM_en_US_U_84161701A_2018APR13.pdf", 1 ], "GMC 2023 TERRAIN": [ "https://www.gmccanada.ca/en/ownercenter/content/dam/gmownercenter/gmna/GMCC/dynamic/2023/gmc/terrain/en/2023-gmc-terrain-terrain-denali-owners-manual-english.pdf", 1 ], "GMC 2021 SIERRA 3500": [ "https://www.gmccanada.ca/en/ownercenter/content/dam/gmownercenter/gmna/GMCC/dynamic/2021/gmc/sierra-3500/en/2021-gmc-sierra-sierra-denali-2500hd3500hd-owners-manual-english.pdf", 1 ], "CADILLAC 2017 CT6": [ "https://www.cadillaccanada.ca/en/ownercenter/content/dam/gmownercenter/gmna/GMCC/dynamic/2017/cadillac/ct6/en/2017_cadillac_ct6_manual_en_ca.pdf", 1 ], "CADILLAC 2017 ESCALADE": [ "https://www.cadillaccanada.ca/en/ownercenter/content/dam/gmownercenter/gmna/GMCC/dynamic/2017/cadillac/Escalade/en/17_CAD_Escalade_Manual_en.pdf", 1 ], "CADILLAC 2017 ATS": [ "https://www.cadillaccanada.ca/en/ownercenter/content/dam/gmownercenter/gmna/GMCC/dynamic/2017/cadillac/ats/en/2017_Cadillac_ats_manual_en_ca.pdf", 1 ], "CHEVROLET 2021 TRAILBLAZER": [ "https://www.chevrolet.ca/en/ownercenter/content/dam/gmownercenter/gmna/GMCC/dynamic/2021/chevrolet/trailblazer/en/2021-chevrolet-trailblazer-owners-manual-english.pdf", 1 ], "CHEVROLET 2017 TRAVERSE": [ "https://www.chevrolet.ca/en/ownercenter/content/dam/gmownercenter/gmna/GMCC/dynamic/2017/chevrolet/traverse/en/2017_Chevrolet_traverse_V2_manual_en_ca.pdf", 1 ], "CHEVROLET 2014 EXPRESS": [ "https://www.chevrolet.ca/en/ownercenter/content/dam/gmownercenter/gmna/GMCC/dynamic/2014/chevrolet/express/en/2014_Chevrolet_Express_Manual_en_CA.pdf", 0 ], "GMC 2018 SIERRA": [ "https://www.gmccanada.ca/en/ownercenter/content/dam/gmownercenter/gmna/GMCC/dynamic/2018/gmc/Sierra/en/18_GMC_Sierra_OM_U_en_US_84016542A_2017MAY11.pdf", 1 ], "GMC 2021 TERRAIN": [ "https://www.gmccanada.ca/en/ownercenter/content/dam/gmownercenter/gmna/GMCC/dynamic/2021/gmc/terrain/en/2021-gmc-terrain-denali-owners-manual-english.pdf", 1 ], "GMC 2022 TERRAIN": [ "https://www.gmccanada.ca/en/ownercenter/content/dam/gmownercenter/gmna/GMCC/dynamic/2022/gmc/terrain/en/2022-gmc-terrain-terrain-denali-owners-manual-english.pdf", 1 ], "CHEVROLET 2022 BOLT EUV": [ "https://www.chevrolet.ca/en/ownercenter/content/dam/gmownercenter/gmna/GMCC/dynamic/2022/chevrolet/bolt-euv/en/2022-chevrolet-bolt-euv-owners-manual-english.pdf", 1 ], "CHEVROLET 2016 SONIC": [ "https://www.chevrolet.ca/en/ownercenter/content/dam/gmownercenter/gmna/GMCC/dynamic/2016/chevrolet/sonic/en/2016_Chevrolet_Sonic_Manual_en_CA.pdf", 0 ], "CHEVROLET 2018 CRUZE": [ "https://www.chevrolet.ca/en/ownercenter/content/dam/gmownercenter/gmna/GMCC/dynamic/2018/chevrolet/Cruze/en/18_CHEV_Cruze_OM_U_en_US_84042073A_2017MAY19.pdf", 1 ], "BUICK 2019 ENVISION": [ "https://www.buick.ca/en/ownercenter/content/dam/gmownercenter/gmna/GMCC/dynamic/2019/buick/Envision/en/2019-buick-envision-owners-manual-english.pdf", 0 ], "CADILLAC 2023 CT5": [ "", 1 ], "CADILLAC 2024 CT5": [ "https://contentdelivery.ext.gm.com/bypass/gma-content-api/resources/sites/GMA/content/staging/MANUALS/8000/MA8840/en_US/2.0/24_CAD_CT5_OM_en_US_U_85525237B_2023SEP25_2P.pdf", 1 ], "CADILLAC 2025 CT5": [ "https://contentdelivery.ext.gm.com/bypass/gma-content-api/resources/sites/GMA/content/staging/MANUALS/9000/MA9182/en_US/2.0/25_CAD_CT5_OM_en_US_U_17986895B_2024OCT28_2P.pdf", 1 ]
};
    const name=s.replace(/\b(?:AWD|FWD|RWD|4WD|2WD|4X4|4X2|ESV|DENALI|SEDAN|COUPE|WAGON|HATCHBACK)\b/g,"").replace(/-/g," ").replace(/\s+/g," ").trim().replace(/^BOLT$/,"BOLT EV").replace(/^CT5 V$/,"CT5");
    const entry=models[b.toUpperCase()+" "+y+" "+name], bolt=/^BOLT (?:EUV|EV)$/.test(name);
    const auto=/^A/i.test(r.gear||"");
    const note="Follow the oil life reminder as soon as it appears. Change the oil and filter at least annually on vehicles with this system. Your manual may call for earlier service for towing or severe use.|如配備機油壽命監測系統，提示亮起時便要安排保養，機油和濾芯最少每年更換一次。拖車或嚴苛使用時，請按手冊較短的週期保養。|如配备机油寿命监测系统，提示亮起时就应安排保养，机油和滤芯至少每年更换一次。拖车或严苛使用时，请按手册较短的周期保养。|오일 수명 알림이 뜨면 바로 정비하세요. 이 기능이 있는 차량은 늦어도 1년에 한 번은 오일과 필터를 교환해야 합니다. 견인이나 가혹한 운행 조건에서는 사용 설명서에 따라 더 일찍 정비해야 할 수 있습니다.";
    const eNote="Rotate tyres only if the wheel and tyre sizes allow it. Check your manual for the rotation pattern.|只在輪圈和輪胎尺寸合適時才調位，調位方式請參閱手冊。|仅在轮圈和轮胎尺寸合适时才换位，换位方式请参阅手册。|휠과 타이어 규격상 위치 교환이 가능한 경우에만 실시하세요. 교환 순서는 사용 설명서에서 확인하세요.";
    if(entry&&((fuel&&!bolt)||(bolt&&ev))){
      const rules={visit:[mi(7500,12000),0]},ct5=name==="CT5";
      if(fuel)rules.oil=[0,12];
      if(!/EXPRESS/.test(name))rules.cabin=[mi(22500,36000),24];
      if(entry[1]&&auto||bolt)rules.brakeFluid=[0,60];
      if(!bolt)rules.cool=[mi(150000,240000),y>=2023?72:60];
      else {
        rules.rotate=[mi(7500,12000),0];
        if(y!==2022)rules.coolEV=[mi(150000,240000),60];
      }
      if(y>=2023&&fuel){
        const e=engine||"";
        if((ct5&&/^(2(?:\.0)?|3(?:\.0)?)\s*L/.test(e))||/^(EQUINOX|TERRAIN)$/.test(name)||name==="XT6"&&/^2(?:\.0)?\s*L/.test(e)||name==="CAMARO"&&/^2(?:\.0)?\s*L/.test(e))rules.plug=[mi(60000,96000),0];
        if(/^(TRAVERSE|SILVERADO 2500)$/.test(name)||/^(XT6|CAMARO)$/.test(name)&&/^3\.6\b/.test(e))rules.plug=[mi(97500,156000),0];
        if(ct5&&r.drive==="AWD"){
          rules.transfer=[mi(97500,156000),0];
          rules.frontDiff=[mi(150000,240000),0];
        }
      }
      const add=ct5&&y===2023?"2023 CT5 · GMNA 16500419, pp. 471–474. ":"";
      return found(rules,entry[0]||guide,"specific",bolt?eNote:note.split("|").map(t=>add+t).join("|"));
    }
  }

  if((us||ca)&&b==="Chrysler"&&y===2005&&/^CROSSFIRE\b/.test(s)&&/SRT|SUPERCHARG/i.test(s+" "+engine)){
   return found({oil:[0,12],cool:[us?100000:161000,60],cabin:[us?18500:30000,0]},
    "https://www.manualshelf.com/manual/chrysler/2005-chrysler-crossfire-srt/owner-s-manual-english/page-248.html","monitor",
    "Change oil sooner if the Flexible Service System calls for it. Replace the cabin filter at Schedule B service if earlier. See the archived SRT manual.|如彈性保養系統提早提示，請提早換油。若保養 B 較早到期，請同時更換冷氣濾芯。詳見 SRT 手冊存檔。|如灵活保养系统提前提示，请提前换油。若保养 B 较早到期，请同时更换空调滤芯。详见 SRT 手册存档。|가변 정비 시스템 알림이 먼저 뜨면 오일을 일찍 교환하세요. 정비 B 시점이 더 이르면 실내 필터도 그때 교환하세요. 보관된 SRT 설명서를 확인하세요.");
  }
  if((us||ca)&&b==="Dodge"&&y===2007&&/^(?:GRAND )?CARAVAN\b/.test(s)&&!ev&&!/diesel/i.test(engine)){
   const archive="https://www.manualowl.com/am/Dodge/2007-Caravan/Manual/556?page=";
   const rules={oil:[us?6000:10000,6],oilSevere:[us?3000:5000,6],tires:[0,1],batteryCheck:[0,1],coolantCheck:[0,1],fluidCheck:[0,1],powerLevel:[0,1],atCheck:[0,1],lights:[0,1]};
   if(/\bFFV\b/.test(s))rules.oilE85=rules.oilSevere;
   return found(rules,archive+421,"specific",
    "Use Schedule B for cold weather, short trips, frequent stops, towing or E85. Each visit here means an oil change. See the archived manual for all conditions.|寒冷天氣、短途、頻繁停車、拖車或使用 E85 時請按保養表 B。此處的每次保養指每次換油。所有適用條件請查閱手冊存檔。|寒冷天气、短途、频繁停车、拖车或使用 E85 时请按保养表 B。此处的每次保养指每次换油。所有适用条件请查阅手册存档。|추운 날씨, 단거리 주행, 잦은 정차, 견인 또는 E85 사용 시 정비표 B를 따르세요. 여기서 정기 점검은 오일 교환 시점을 뜻합니다. 전체 조건은 보관된 설명서를 확인하세요.",
    {visits:{exhaust:1,brakeLines:1,suspension:1,cooling:1},sources:[archive+421,archive+468,archive+470,guide].filter(Boolean)});
  }
  if((us||ca)&&!ev&&["Jeep","Wagoneer","Ram","Chrysler","Dodge","Alfa Romeo","FIAT"].includes(b)&&!/(?:DIESEL|ECODIESEL|CNG|POLICE|PURSUIT|CHASSIS CAB)/i.test([s,engine,kind].join(" "))){
   // Mopar North America. Keys identify an individual publication, variant and model year.
   // Flags C Canada, H engine hours, F cabin, L coolant, B brake fluid, A air, P/T plugs 60k/100k mi.
   const pubs={"D11DAKOTA":[8,13,6,"C","en-us/Ram/2011/Dakota/704.pdf#page=408"],"D10DAKOTA":[6,10,6,"","en-us/Ram/2010/Dakota/730.pdf#page=406"],"D13CHARGERSRT":[6,10,6,"C","en-us/Dodge/2013/Charger/296.pdf#page=553"],"D13CHALLENGERSRT":[6,10,6,"C","en-us/Dodge/2013/Challenger/294.pdf#page=462"],"D10AVENGER":[6,10,6,"","en-us/Dodge/2010/Avenger/724.pdf#page=402"],"D11AVENGER":[8,13,6,"C","en-us/Dodge/2011/Avenger/699.pdf#page=449"],"D13AVENGER":[10,16,12,"C","en-us/Dodge/2013/Avenger/293.pdf#page=478"],"R091500":[6,10,6,"C","en-us/Ram/2009/1500/772.pdf#page=495"],"R101500":[6,10,6,"C","en-us/Ram/2010/1500/743.pdf#page=567"],"D09CHARGER":[6,10,6,"C","en-us/Dodge/2009/Charger/757.pdf#page=435"],"J25WRANGLER":[10,16,12,"CH","en-ca/Jeep/2025/Wrangler/100051_25_JL_OM_EN_USC_DIGITAL_E1.pdf#page=299"],"J25GRANDWAGONEER":[10,16,12,"CHFL","en-ca/Jeep/2025/Grand_Wagoneer/100261_25_WS_OM_EN_USC_DIGITAL_E1.pdf#page=303"],"J25GLADIATOR":[10,16,12,"CHFL","en-ca/Jeep/2025/Gladiator/100033_25_JT_OM_EN_USC_DIGITAL_E1.pdf#page=245"],"J24GRANDCHEROKEEL":[10,16,12,"CHFL","en-ca/Jeep/2024/Grand_Cherokee_L/100459_24_JEEP_WL_OM_EN_DIGITAL.pdf#page=307"],"J26WRANGLERSRT":[6,10,6,"C","en-us-ca/2026/Jeep/Wrangler/102316_26_JL_OM_EN_USC_DIGITAL_E1.pdf#page=277"],"J26WRANGLER":[10,16,12,"CHF","en-us-ca/2026/Jeep/Wrangler/102316_26_JL_OM_EN_USC_DIGITAL_E1.pdf#page=277"],"R261500SRT":[6,10,6,"C","en-us-ca/2026/Ram/1500/103960_26_DT_OM_EN_USC_DIGITAL_E1_V1.pdf#page=307"],"R261500":[10,16,12,"CH","en-us-ca/2026/Ram/1500/103960_26_DT_OM_EN_USC_DIGITAL_E1_V1.pdf#page=307"],"R251500DTSRT":[6,10,6,"C","en-us/Ram/2025/1500_DT/101293_25_DT_OM_EN_USC_DIGITAL_E3.pdf#page=349"],"R251500DT":[10,16,12,"CHFL","en-us/Ram/2025/1500_DT/101293_25_DT_OM_EN_USC_DIGITAL_E3.pdf#page=349"],"R2625003500":[8,13,12,"CHFAT","en-us-ca/2026/Ram/2500_3500/104749_67_DJD2_OH_EN_USC_DIGITAL_E3.pdf#page=65"],"J20GRANDCHEROKEESRT":[6,10,6,"C","en-us/Jeep/2020/Grand_Cherokee/P136192_20_WK_OM_EN_USC_DIGITAL.pdf#page=292"],"J20GRANDCHEROKEE":[10,16,12,"CHL","en-us/Jeep/2020/Grand_Cherokee/P136192_20_WK_OM_EN_USC_DIGITAL.pdf#page=292"],"J09GRANDCHEROKEE":[6,10,6,"","en-us/Jeep/2009/Grand_Cherokee/767.pdf#page=465"],"J08WRANGLER":[6,10,6,"","en-us/Jeep/2008/Wrangler/628.pdf#page=3"],"J10GRANDCHEROKEE":[6,10,6,"","en-us/Jeep/2010/Grand_Cherokee/738.pdf#page=420"],"J10COMMANDER":[6,10,6,"","en-us/Jeep/2010/Commander/735.pdf#page=413"],"D20CHARGERSRT":[6,10,6,"C","en-us/Dodge/2020/Charger/P136143_20_LD_OM_EN_USC_DIGITAL.pdf#page=214"],"D20CHARGER":[10,16,12,"CH","en-us/Dodge/2020/Charger/P136143_20_LD_OM_EN_USC_DIGITAL.pdf#page=214"],"D20CHALLENGERSRT":[6,10,6,"C","en-us/Dodge/2020/Challenger/P136135_20_LA_OM_EN_USC_DIGITAL.pdf#page=194"],"D20CHALLENGER":[10,16,12,"CH","en-us/Dodge/2020/Challenger/P136135_20_LA_OM_EN_USC_DIGITAL.pdf#page=194"],"D08CHARGER":[6,10,6,"","en-us/Dodge/2008/Charger/789.pdf#page=427"],"D26CHARGER2D4D":[10,16,12,"CHFL","en-us-ca/2026/Dodge/Charger_2D4D/105085_26_LB_OM_EN_USC_DIGITAL_E2_V2.pdf#page=234"],"D24DURANGOSRT":[6,10,6,"C","en-ca/Dodge/2024/Durango/5538915_24_WD_OM_EN_USC_DIGITAL_E1.pdf#page=255"],"D24DURANGO":[10,16,12,"CHFL","en-ca/Dodge/2024/Durango/5538915_24_WD_OM_EN_USC_DIGITAL_E1.pdf#page=255"],"D19CHARGERSRT":[6,10,6,"C","en-us/Dodge/2019/Charger/10061.pdf#page=163"],"D19CHARGER":[10,16,12,"CH","en-us/Dodge/2019/Charger/10061.pdf#page=163"],"D23CHALLENGER":[10,16,12,"CHFL","en-us/Dodge/2023/Challenger/5548538_23_LA_OM_EN_USC_DIGITAL_E2.pdf#page=196"],"D23CHARGER":[10,16,12,"CHFL","en-us/Dodge/2023/Charger/5735565_23_LD_OM_EN_USC_DIGITAL_E3.pdf#page=209"],"D19CHALLENGERSRT":[6,10,6,"C","en-us/Dodge/2019/Challenger_SRT/P123844_19_LA_SRT_OM_EN_USC_DIGITAL.pdf#page=342"],"D19CHALLENGER":[10,16,12,"CHL","en-us/Dodge/2019/Challenger/P123836_19_LA_OM_EN_USC_DIGITAL.pdf#page=353"],"D22CHALLENGER":[10,16,12,"CHFL","en-us/Dodge/2022/Challenger/P138917_22_LA_OM_EN_USC_DIGITAL.pdf#page=223"],"C26PACIFICA":[10,16,12,"CH","en-us-ca/2026/Chrysler/Pacifica/103420_26_RUP_OM_EN_USC_DIGITAL_E1.pdf#page=256"],"C23300":[10,16,12,"CHFL","en-us/Chrysler/2023/300/P5580851_23_LXLXC_OM_EN_USC_DIGITAL_V2.pdf#page=196"],"C24PACIFICA":[10,16,12,"CHF","en-ca/Chrysler/2024/Pacifica/5538911_24_RUP_OM_EN_USC_DIGITAL_E1.pdf#page=266"],"C19300":[10,16,12,"HL","en-us/Chrysler/2019/300/10117.pdf#page=355"],"C08PTCRUISER":[6,10,6,"","en-us/Chrysler/2008/PT_Cruiser/781.pdf#page=388"],"C08300":[6,10,6,"","en-us/Chrysler/2008/300/776.pdf#page=423"],"F23500X":[10,16,12,"CHFLB","en-us/Fiat/2023/500X/P133058_23_FD_OM_EN_USC_DIGITAL.pdf#page=218"],"F21500X":[10,16,12,"CHLB","en-us/Fiat/2021/500X/P135608_21_FD_OM_EN_USC_DIGITAL.pdf#page=236"],"F20500L":[10,16,12,"CH","en-us/Fiat/2020/500L/P116384_20_BG_OM_EN_USC_DIGITAL.pdf#page=168"],"F20500X":[10,16,12,"CH","en-us/Fiat/2020/500X/P136168_20_FD_OM_EN_USC_DIGITAL.pdf#page=190"],"F12500C":[8,13,6,"C","en-us/Fiat/2012/500c/4464.pdf#page=354"],"W24WAGONEERSRT":[6,10,6,"C","en-us/Wagoneer/2024/Wagoneer/100954_24_WS_OM_EN_USC_DIGITAL_E2_V1.pdf#page=302"],"W24WAGONEER":[10,16,12,"CHFL","en-us/Wagoneer/2024/Wagoneer/100954_24_WS_OM_EN_USC_DIGITAL_E2_V1.pdf#page=302"],"C27PACIFICA":[10,16,12,"CHFL","en-us-ca/2027/Chrysler/Pacifica/105928_27_RUP_OH_EN_USC_DIGITAL_E2.pdf#page=50"],"R201500":[10,16,12,"CH","en-us/Ram/2020/1500/P125880_20_DS_OM_EN_USC_DIGITAL.pdf#page=243"],"R211500CLASSIC":[10,16,12,"CHL","en-us/Ram/2021/1500_Classic/P135665_21_DS_OM_EN_USC_DIGITAL.pdf#page=250"],"J09GRANDCHEROKEESRT":[6,10,6,"","en-us/Jeep/2009/Grand_Cherokee_SRT/768.pdf#page=355"],"J10COMPASS":[6,10,6,"","en-us/Jeep/2010/Compass/736.pdf#page=385"],"J12COMPASS":[8,13,6,"","en-us/Jeep/2012/Compass/334.pdf#page=412"],"J12GRANDCHEROKEE":[8,13,6,"","en-us/Jeep/2012/Grand_Cherokee/335.pdf#page=582"],"J12LIBERTY":[8,13,6,"","en-us/Jeep/2012/Liberty/337.pdf#page=465"],"J12GRANDCHEROKEESRT":[6,10,6,"","en-us/Jeep/2012/Grand_Cherokee_SRT/336.pdf#page=523"],"J12WRANGLER":[8,13,6,"","en-us/Jeep/2012/Wrangler/339.pdf#page=520"],"J11GRANDCHEROKEE":[8,13,6,"","en-us/Jeep/2011/Grand_Cherokee/710.pdf#page=540"],"J11WRANGLER":[8,13,6,"","en-us/Jeep/2011/Wrangler/713.pdf#page=556"],"J11PATRIOT":[8,13,6,"","en-us/Jeep/2011/Patriot/712.pdf#page=408"],"J13COMPASS":[10,16,12,"L","en-us/Jeep/2013/Compass/359.pdf#page=92"],"J13GRANDCHEROKEE":[10,16,12,"L","en-us/Jeep/2013/Grand_Cherokee/360.pdf#page=124"],"J13GRANDCHEROKEESRT":[6,10,6,"","en-us/Jeep/2013/Grand_Cherokee_SRT/8124.pdf#page=559"],"J10LIBERTY":[6,10,6,"","en-us/Jeep/2010/Liberty/739.pdf#page=426"],"J19COMPASS":[10,16,12,"CHL","en-us/Jeep/2019/Compass/P123885_19_MP_OM_EN_USC_t_DIGITAL.pdf#page=391"],"J19GRANDCHEROKEESRT":[6,10,6,"","en-us/Jeep/2019/Grand_Cherokee_SRT/10139.pdf#page=401"],"J19GRANDCHEROKEE":[10,16,12,"CHL","en-us/Jeep/2019/Grand_Cherokee/100318_19_WK_UG_EN_USC_E2_V1_DIGITAL.pdf#page=230"],"J19CHEROKEE":[10,16,12,"CH","en-us/Jeep/2019/Cherokee/104950_19KL_926_AA_DIGITAL.pdf#page=217"],"J18CHEROKEE":[10,16,12,"HL","en-us/Jeep/2018/Cherokee/9785.pdf#page=421"],"J18GRANDCHEROKEESRT":[6,10,6,"","en-us/Jeep/2018/Grand_Cherokee_SRT/8544.pdf#page=393"],"J18GRANDCHEROKEE":[10,16,12,"CHL","en-us/Jeep/2018/Grand_Cherokee/100315_18_WK_UG_EN_USC_E7_V1_DIGITAL.pdf#page=235"],"J18COMPASS":[10,16,12,"CHL","en-us/Jeep/2018/Compass/P123786_18_MP_OM_EN_USC_DIGITAL.pdf#page=365"],"J17COMPASS":[10,16,12,"CHL","en-us/Jeep/2017/Compass/2017-Compass_Next_Gen-OM-2nd_R1.pdf#page=240"],"J17CHEROKEE":[10,16,12,"HL","en-us/Jeep/2017/Cherokee/9115.pdf#page=441"],"J17GRANDCHEROKEESRT":[6,10,6,"C","en-us/Jeep/2017/Grand_Cherokee/100312_17_WK_UG_EN_USC_E5_V3_DIGITAL.pdf#page=234"],"J17GRANDCHEROKEE":[10,16,12,"CHL","en-us/Jeep/2017/Grand_Cherokee/100312_17_WK_UG_EN_USC_E5_V3_DIGITAL.pdf#page=234"],"J14GRANDCHEROKEESRT":[6,10,6,"C","en-us/Jeep/2014/Grand_Cherokee/100303_14_WK_UG_EN_USC_E11_V1_DIGITAL.pdf#page=204"],"J14GRANDCHEROKEE":[10,16,12,"CL","en-us/Jeep/2014/Grand_Cherokee/100303_14_WK_UG_EN_USC_E11_V1_DIGITAL.pdf#page=204"],"J14COMPASS":[10,16,12,"","en-us/Jeep/2014/Compass/266.pdf#page=524"],"J14CHEROKEE":[10,16,12,"","en-us/Jeep/2014/Cherokee/198.pdf#page=171"],"J15GRANDCHEROKEESRT":[6,10,6,"C","en-us/Jeep/2015/Grand_Cherokee/100306_15_WK_UG_EN_USC_E10_V2_DIGITAL.pdf#page=240"],"J15GRANDCHEROKEE":[10,16,12,"C","en-us/Jeep/2015/Grand_Cherokee/100306_15_WK_UG_EN_USC_E10_V2_DIGITAL.pdf#page=240"],"J15CHEROKEE":[10,16,12,"","en-us/Jeep/2015/Cherokee/166.pdf#page=202"],"J15COMPASS":[10,16,12,"","en-us/Jeep/2015/Compass/232.pdf#page=490"],"J16GRANDCHEROKEESRT":[6,10,6,"C","en-us/Jeep/2016/Grand_Cherokee/100309_16_WK_UG_EN_USC_E7_V3_DIGITAL.pdf#page=255"],"J16GRANDCHEROKEE":[10,16,12,"CHL","en-us/Jeep/2016/Grand_Cherokee/100309_16_WK_UG_EN_USC_E7_V3_DIGITAL.pdf#page=255"],"J16CHEROKEE":[10,16,12,"HL","en-us/Jeep/2016/Cherokee/17.pdf#page=197"],"J16RENEGADE":[10,16,12,"H","en-us/Jeep/2016/Renegade/38.pdf#page=198"],"J22COMPASS":[10,16,12,"CHL","en-us/Jeep/2022/Compass/P134296_22_MP_OM_EN_USC_DIGITAL.pdf#page=259"],"J22WRANGLER":[10,16,12,"CHF","en-us/Jeep/2022/Wrangler/5690672_22_JL_OM_EN_USC_DIGITAL_E3.pdf#page=293"],"J22GRANDCHEROKEEL":[10,16,12,"CHFL","en-us/Jeep/2022/Grand_Cherokee_L/5617643_22_WL_OM_EN_USC_DIGITAL_E5.pdf#page=268"],"J22CHEROKEE":[10,16,12,"CHL","en-us/Jeep/2022/Cherokee/P136739_22_KL_OM_EN_USC_DIGITAL.pdf#page=262"],"J21COMPASS":[10,16,12,"CHL","en-us/Jeep/2021/Compass/P135624_21_MP_OM_EN_USC_DIGITAL.pdf#page=291"],"J21GLADIATOR":[10,16,12,"CHL","en-us/Jeep/2021/Gladiator/P138347_21_JT_OM_EN_USC_DIGITAL.pdf#page=331"],"J21GRANDCHEROKEESRT":[6,10,6,"C","en-us/Jeep/2021/Grand_Cherokee/P130005_21_WK_S_SU_EN_USC_DIGITAL.pdf#page=51"],"J21WRANGLER":[10,16,12,"CH","en-us/Jeep/2021/Wrangler/P138313_21_JL_OM_EN_USC_DIGITAL.pdf#page=311"],"J20COMPASS":[10,16,12,"CHL","en-us/Jeep/2020/Compass/P136184_20_MP_OM_EN_USC_DIGITAL.pdf#page=223"],"J20GLADIATOR":[10,16,12,"CH","en-us/Jeep/2020/Gladiator/P138339_20_JT_OM_EN_USC_DIGITAL.pdf#page=246"],"J23COMPASS":[10,16,12,"CHFL","en-us/Jeep/2023/Compass/P141879_23_MP_OM_EN_USC_DIGITAL.pdf#page=221"],"J23WRANGLER":[10,16,12,"CHF","en-us/Jeep/2023/Wrangler/5690673_23_JL_OM_EN_USC_DIGITAL_E3.pdf#page=297"],"J23GRANDCHEROKEEL":[10,16,12,"CHFL","en-us/Jeep/2023/Grand_Cherokee_L/5754794_23_WL_OM_EN_USC_DIGITAL_E5.pdf#page=272"],"J23GLADIATOR":[10,16,12,"CHFL","en-us/Jeep/2023/Gladiator/5690668_23_JT_OM_EN_USC_DIGITAL_E2.pdf#page=305"],"J23RENEGADE":[10,16,12,"CHFLB","en-us/Jeep/2023/Renegade/P131730_23_BV_OM_EN_USC_DIGITAL.pdf#page=251"],"J24GLADIATOR":[10,16,12,"CHFL","en-us/Jeep/2024/Gladiator/101083_24_JT_OH_EN_USC_DIGITAL_E2.pdf#page=56"],"J24WRANGLERSRT":[6,10,6,"C","en-us/Jeep/2024/Wrangler/5538906_24_JL_OM_EN_USC_DIGITAL_E2.pdf#page=284"],"J24WRANGLER":[10,16,12,"CHF","en-us/Jeep/2024/Wrangler/5538906_24_JL_OM_EN_USC_DIGITAL_E2.pdf#page=284"],"J25COMPASS":[10,16,12,"CHFLAP","en-us/Jeep/2025/Compass/103153_25_MP_OH_EN_USC_DIGITAL_E4.pdf#page=52"],"J25GRANDCHEROKEE":[10,16,12,"CHFLAT","en-us/Jeep/2025/Grand_Cherokee/103714_45_WL_OH_EN_USC_DIGITAL_E4.pdf#page=84"],"R111500":[8,13,6,"","en-us/Ram/2011/1500/714.pdf#page=588"],"R131500":[10,16,12,"C","en-us/Ram/2013/1500/P130039_13_DSDJD2_OM_EN_USC_E10_V3.pdf#page=644"],"R171500":[10,16,12,"CHL","en-us/Ram/2017/1500/P127399_17_DJD2_OM_EN_USC_DIGITAL.pdf#page=626"],"R151500":[10,16,12,"C","en-us/Ram/2015/1500/P127431_15_DJD2_OM_EN_USC_DIGITAL.pdf#page=772"],"R221500DT":[10,16,12,"CHFL","en-us/Ram/2022/1500_DT/5586882_22_DT_OM_EN_USC_DIGITAL_V4.pdf#page=307"],"R222500":[8,13,12,"CHF","en-us/Ram/2022/2500/5586877-22_DJD2_OM_EN_USC_DIGITAL_E4.pdf#page=338"],"R231500DT":[10,16,12,"CHFL","en-us/Ram/2023/1500_DT/5690659_23_DT_OM_EN_USC_DIGITAL_E6.pdf#page=318"],"R23PROMASTER":[10,16,12,"CHL","en-us/Ram/2023/ProMaster/104356_23_VF_OM_EN_USC_DIGITAL_E4_V1.pdf#page=180"],"R241500CLASSIC":[10,16,12,"CHFL","en-us/Ram/2024/1500_Classic/100000_24_DS_OM_EN_USC_DIGITAL.pdf#page=217"],"R202500":[8,13,12,"CH","en-us/Ram/2020/2500/5633294_20_DJD2_OM_EN_USC_DIGITAL_E4.pdf#page=285"],"R20PROMASTER":[10,16,12,"CHL","en-us/Ram/2020/ProMaster/104365_20_VF_OM_EN_USC_DIGITAL_E2_V2.pdf#page=161"],"R201500DT":[10,16,12,"CHL","en-us/Ram/2020/1500_DT/P136218_20_DT_OM_EN_USC_DIGITAL.pdf#page=280"],"R211500DT":[10,16,12,"CHL","en-us/Ram/2021/1500_DT/5633293_21_DT_OM_EN_USC_DIGITAL_E4.pdf#page=301"],"R212500":[8,13,12,"CH","en-us/Ram/2021/2500/5633295_21_DJD2_OM_EN_USC_DIGITAL_E5.pdf#page=299"],"R191500DT":[10,16,12,"CHL","en-us/Ram/2019/1500_DT/P128702_19_DT_OM_EN_USC_E7_V1.pdf#page=471"],"R241500DTSRT":[6,10,6,"C","en-us/Ram/2024/1500_DT/5538888_24_DT_OM_EN_USC_DIGITAL_E1.pdf#page=336"],"R241500DT":[10,16,12,"CHFL","en-us/Ram/2024/1500_DT/5538888_24_DT_OM_EN_USC_DIGITAL_E1.pdf#page=336"],"R24PROMASTER":[10,16,12,"CHL","en-us/Ram/2024/ProMaster/103645_24_VF_OH_EN_USC_DIGITAL_E2_V1.pdf#page=75"],"D11CALIBER":[8,13,6,"","en-us/Dodge/2011/Caliber/700.pdf#page=402"],"D11CHALLENGER":[8,13,6,"","en-us/Dodge/2011/Challenger/702.pdf#page=441"],"D11NITRO":[8,13,6,"","en-us/Dodge/2011/Nitro/708.pdf#page=411"],"D11GRANDCARAVAN":[8,13,6,"","en-us/Dodge/2011/Grand_Caravan/706.pdf#page=475"],"D10CALIBER":[6,10,6,"","en-us/Dodge/2010/Caliber/725.pdf#page=399"],"D10CHALLENGER":[6,10,6,"","en-us/Dodge/2010/Challenger/727.pdf#page=429"],"D10NITRO":[6,10,6,"","en-us/Dodge/2010/Nitro/733.pdf#page=409"],"D10GRANDCARAVAN":[6,10,6,"","en-us/Dodge/2010/Grand_Caravan/731.pdf#page=439"],"D09CHALLENGER":[6,10,6,"","en-us/Dodge/2009/Challenger/1572.pdf#page=375"],"D09CHARGERSRT":[6,10,6,"","en-us/Dodge/2009/Charger_SRT/758.pdf#page=350"],"D09DURANGO":[6,10,6,"C","en-us/Dodge/2009/Durango/761.pdf#page=451"],"D09AVENGER":[6,10,6,"","en-us/Dodge/2009/Avenger/1573.pdf#page=376"],"D08CHALLENGERSRT":[6,10,6,"","en-us/Dodge/2008/Challenger_SRT/788.pdf#page=349"],"D08AVENGER":[6,10,6,"","en-us/Dodge/2008/Avenger/785.pdf#page=429"],"D08NITRO":[6,10,6,"","en-us/Dodge/2008/Nitro/796.pdf#page=399"],"R252500":[8,13,12,"CH","en-us/Ram/2025/2500/103357_25_DJD2_OM_EN_USC_DIGITAL_E1_V3.pdf#page=317"],"D16CHALLENGERSRT":[6,10,6,"","en-us/Dodge/2016/Challenger/15.pdf#page=213"],"D16CHALLENGER":[10,16,12,"HL","en-us/Dodge/2016/Challenger/15.pdf#page=213"],"D13CHARGER":[10,16,12,"L","en-us/Dodge/2013/Charger/349.pdf#page=114"],"D13CHALLENGER":[10,16,12,"L","en-us/Dodge/2013/Challenger/347.pdf#page=114"],"D13GRANDCARAVAN":[10,16,12,"","en-us/Dodge/2013/Grand_Caravan/300.pdf#page=607"],"D13DART":[10,16,12,"L","en-us/Dodge/2013/Dart/351.pdf#page=112"],"D14CHALLENGER":[10,16,12,"L","en-us/Dodge/2014/Challenger/195.pdf#page=126"],"D14AVENGER":[10,16,12,"","en-us/Dodge/2014/Avenger/260.pdf#page=438"],"D14DART":[10,16,12,"L","en-us/Dodge/2014/Dart/200.pdf#page=119"],"D14GRANDCARAVAN":[10,16,12,"","en-us/Dodge/2014/Grand_Caravan/274.pdf#page=595"],"D14CHARGERSRT":[6,10,6,"","en-us/Dodge/2014/Charger/196.pdf#page=123"],"D14CHARGER":[10,16,12,"","en-us/Dodge/2014/Charger/196.pdf#page=123"],"D12CHALLENGER":[8,13,6,"","en-us/Dodge/2012/Challenger/323.pdf#page=445"],"D12AVENGER":[8,13,6,"","en-us/Dodge/2012/Avenger/321.pdf#page=471"],"D12GRANDCARAVAN":[8,13,6,"","en-us/Dodge/2012/Grand_Caravan/328.pdf#page=554"],"D12DURANGO":[8,13,6,"","en-us/Dodge/2012/Durango/327.pdf#page=590"],"D15CHALLENGERSRT":[6,10,6,"","en-us/Dodge/2015/Challenger/1037.pdf#page=558"],"D15CHALLENGER":[10,16,12,"","en-us/Dodge/2015/Challenger/1037.pdf#page=558"],"D15GRANDCARAVAN":[10,16,12,"","en-us/Dodge/2015/Grand_Caravan/240.pdf#page=603"],"D15DART":[10,16,12,"L","en-us/Dodge/2015/Dart/233.pdf#page=628"],"D17CHALLENGERSRT":[6,10,6,"","en-us/Dodge/2017/Challenger_SRT/2121.pdf#page=458"],"D17CHALLENGER":[10,16,12,"HL","en-us/Dodge/2017/Challenger/4265.pdf#page=233"],"D17CHARGERSRT":[6,10,6,"","en-us/Dodge/2017/Charger/2126.pdf#page=513"],"D17CHARGER":[10,16,12,"H","en-us/Dodge/2017/Charger/2126.pdf#page=513"],"D19DURANGOSRT":[6,10,6,"C","en-us/Dodge/2019/Durango/10195.pdf#page=196"],"D19DURANGO":[10,16,12,"CHL","en-us/Dodge/2019/Durango/10195.pdf#page=196"],"D18CHALLENGERSRT":[6,10,6,"","en-us/Dodge/2018/Challenger_SRT/8594.pdf#page=317"],"D18CHALLENGER":[10,16,12,"CH","en-us/Dodge/2018/Challenger/P123778_18_LA_OM_EN_USC_DIGITAL.pdf#page=327"],"D18CHARGERSRT":[6,10,6,"","en-us/Dodge/2018/Charger/8633.pdf#page=360"],"D18CHARGER":[10,16,12,"H","en-us/Dodge/2018/Charger/8633.pdf#page=360"],"D18DURANGOSRT":[6,10,6,"","en-us/Dodge/2018/Durango/8523.pdf#page=203"],"D23DURANGO":[10,16,12,"CHFL","en-us/Dodge/2023/Durango/5622870_23_WD_OM_EN_USC_DIGITAL_E3.pdf#page=210"],"D21CHALLENGERSRT":[6,10,6,"C","en-us/Dodge/2021/Challenger/P128900_21_LALD_SU_EN_USC_DIGITAL.pdf#page=68"],"D21DURANGO":[10,16,12,"CHL","en-us/Dodge/2021/Durango/P135590_21_WD_OM_EN_USC_DIGITAL.pdf#page=276"],"D20JOURNEY":[10,16,12,"CHL","en-us/Dodge/2020/Journey/P116400_20_JC_OM_EN_USC_DIGITAL.pdf#page=225"],"D20GRANDCARAVAN":[10,16,12,"CHL","en-us/Dodge/2020/Grand_Caravan/P136127_20_RT_OM_EN_USC_DIGITAL.pdf#page=182"],"D20DURANGOSRT":[6,10,6,"C","en-us/Dodge/2020/Durango/P136150_20_WD_OM_EN_USC_DIGITAL.pdf#page=226"],"D20DURANGO":[10,16,12,"CHL","en-us/Dodge/2020/Durango/P136150_20_WD_OM_EN_USC_DIGITAL.pdf#page=226"],"D22DURANGO":[10,16,12,"CHFL","en-us/Dodge/2022/Durango/P138362_22_WD_OM_EN_USC_DIGITAL.pdf#page=218"],"F13500":[10,16,12,"L","en-us/Fiat/2013/500/355.pdf#page=80"],"F14500":[10,16,12,"L","en-us/Fiat/2014/500/202.pdf#page=82"],"F14500L":[10,16,12,"LB","en-us/Fiat/2014/500L/207.pdf#page=102"],"F15500":[10,16,12,"H","en-us/Fiat/2015/500/235.pdf#page=406"],"D24HORNET":[10,16,12,"CHFB","en-us/Dodge/2024/Hornet/100705_24_GG_OH_EN_USC_E3_DIGITAL.pdf#page=60"],"D25DURANGOSRT":[6,10,6,"C","en-us/Dodge/2025/Durango/102253_25_WD_OM_EN_USC_DIGITAL_E2.pdf#page=280"],"D25DURANGO":[10,16,12,"CHFL","en-us/Dodge/2025/Durango/102253_25_WD_OM_EN_USC_DIGITAL_E2.pdf#page=280"],"D25HORNET":[10,16,12,"CHFB","en-us/Dodge/2025/Hornet/105016_25_GG_GH_OM_EN_USC_DIGITAL_E2_V1.pdf#page=244"],"F15500ABARTH":[10,16,12,"HL","en-us/Fiat/2015/500_Abarth/172.pdf#page=78"],"F14500ABARTH":[10,16,12,"L","en-us/Fiat/2014/500_Abarth/204.pdf#page=73"],"F20124SPIDER":[10,16,12,"C","en-us/Fiat/2020/124_Spider/P116418_20_BA_OM_EN_USC_DIGITAL.pdf#page=242"],"F19500":[10,16,12,"HL","en-us/Fiat/2019/500/2019-FIAT-500-UG-1st.pdf#page=110"],"F19500L":[10,16,12,"HLB","en-us/Fiat/2019/500L/9795.pdf#page=241"],"F19124SPIDER":[10,16,12,"C","en-us/Fiat/2019/124_Spider/9799.pdf#page=178"],"F19500X":[10,16,12,"HLB","en-us/Fiat/2019/500X/3553108-2019-FIAT-500X-UG-V1.pdf#page=146"],"F18500":[10,16,12,"CH","en-us/Fiat/2018/500/9733.pdf#page=122"],"F18500L":[10,16,12,"HLB","en-us/Fiat/2018/500L/8505.pdf#page=245"],"F18124SPIDER":[10,16,12,"C","en-us/Fiat/2018/124_Spider/9237.pdf#page=230"],"F18ABARTH":[10,16,12,"CHL","en-us/Fiat/2018/Abarth/9766.pdf#page=120"],"F16500":[10,16,12,"HL","en-us/Fiat/2016/500/21.pdf#page=116"],"F16500X":[10,16,12,"HL","en-us/Fiat/2016/500X/27.pdf#page=176"],"F16ABARTH":[10,16,12,"H","en-us/Fiat/2016/Abarth/4384.pdf#page=109"],"R21PROMASTER":[10,16,12,"CHL","en-us/Ram/2021/ProMaster/P124180_21_VF_OM_EN_USC_DIGITAL.pdf#page=187"],"F17500":[10,16,12,"HL","en-us/Fiat/2017/500/1973.pdf#page=290"],"F17124SPIDER":[10,16,12,"C","en-us/Fiat/2017/124_Spider/2134.pdf#page=172"],"F17500X":[10,16,12,"H","en-us/Fiat/2017/500X/2054.pdf#page=347"],"F17ABARTH":[10,16,12,"HL","en-us/Fiat/2017/Abarth/4456.pdf#page=129"],"C09300":[6,10,6,"","en-us/Chrysler/2009/300/747.pdf#page=477"],"C09TOWNCOUNTRY":[6,10,6,"","en-us/Chrysler/2009/Town_Country/753.pdf#page=448"],"C09PTCRUISER":[6,10,6,"","en-us/Chrysler/2009/PT_Cruiser/750.pdf#page=316"],"D09CHALLENGERSRT":[6,10,6,"","en-us/Dodge/2009/Challenger_SRT/756.pdf#page=345"],"F22500X":[10,16,12,"CHFLB","en-us/Fiat/2022/500X/P135475_22_FD_OM_EN_USC_DIGITAL.pdf#page=257"],"R22PROMASTER":[10,16,12,"CHL","en-us/Ram/2022/ProMaster/P5580858-22_VF_OM_EN_USC_DIGITAL_V3.pdf#page=165"],"R22PROMASTERCITY":[10,16,12,"CHL","en-us/Ram/2022/ProMaster_City/P133819_22_VM_OM_EN_USC_DIGITAL.pdf#page=188"],"C08TOWNCOUNTRY":[6,10,6,"","en-us/Chrysler/2008/Town_Country/784.pdf#page=442"],"C08SEBRINGCONVERTIBLE":[6,10,6,"","en-us/Chrysler/2008/Sebring_Convertible/782.pdf#page=415"],"C10300":[6,10,6,"","en-us/Chrysler/2010/300/719.pdf#page=488"],"C10TOWNCOUNTRY":[6,10,6,"","en-us/Chrysler/2010/Town_Country/723.pdf#page=444"],"C10PTCRUISER":[6,10,6,"","en-us/Chrysler/2010/PT_Cruiser/720.pdf#page=284"],"C10SEBRINGCONVERTIBLE":[6,10,6,"","en-us/Chrysler/2010/Sebring_Convertible/721.pdf#page=358"],"C12300SRT":[6,10,6,"","en-us/Chrysler/2012/300/4465.pdf#page=460"],"C13300":[10,16,12,"L","en-us/Chrysler/2013/300/223.pdf#page=107"],"C11200":[8,13,6,"","en-us/Chrysler/2011/200/696.pdf#page=445"],"C13200":[10,16,12,"","en-us/Chrysler/2013/200/8138.pdf#page=430"],"C13TOWNCOUNTRY":[10,16,12,"","en-us/Chrysler/2013/Town_Country/292.pdf#page=601"],"C14300":[10,16,12,"","en-us/Chrysler/2014/300/258.pdf#page=510"],"C15300":[10,16,12,"H","en-us/Chrysler/2015/300/161.pdf#page=150"],"C15200":[10,16,12,"H","en-us/Chrysler/2015/200/160.pdf#page=194"],"C15TOWNCOUNTRY":[10,16,12,"","en-us/Chrysler/2015/Town_Country/254.pdf#page=623"],"C14200":[10,16,12,"L","en-us/Chrysler/2014/200/190.pdf#page=98"],"C16300":[10,16,12,"H","en-us/Chrysler/2016/300/9.pdf#page=513"],"C11TOWNCOUNTRY":[8,13,6,"","en-us/Chrysler/2011/Town_Country/698.pdf#page=484"],"C21300":[10,16,12,"CHL","en-us/Chrysler/2021/300/P135566_21_LX_OM_EN_USC_DIGITAL.pdf#page=195"],"C20300":[10,16,12,"CHL","en-us/Chrysler/2020/300/P136119_20_LX_OM_EN_USC_DIGITAL.pdf#page=216"],"C19PACIFICA":[10,16,12,"CH","en-us/Chrysler/2019/Pacifica/10461.pdf#page=204"],"C20PACIFICA":[10,16,12,"CHL","en-us/Chrysler/2020/Pacifica/P124008_20_RU_OM_EN_USC_DIGITAL.pdf#page=353"],"C17300":[10,16,12,"HL","en-us/Chrysler/2017/300/2205.pdf#page=189"],"C17200":[10,16,12,"HL","en-us/Chrysler/2017/200/1935.pdf#page=477"],"C18300":[10,16,12,"CHL","en-us/Chrysler/2018/300/8648.pdf#page=148"],"C18PACIFICA":[10,16,12,"HL","en-us/Chrysler/2018/Pacifica/9213.pdf#page=216"],"C16200":[10,16,12,"HL","en-us/Chrysler/2016/200/7.pdf#page=184"],"C16TOWNCOUNTRY":[10,16,12,"CHL","en-us/Chrysler/2016/Town_Country/39.pdf#page=124"],"A26TONALE":[10,16,12,"CHFB","en-us-ca/2026/Alfa_Romeo/Tonale/103441_26_GC_OM_EN_USC_DIGITAL_E1.pdf#page=207"],"C24VOYAGER":[10,16,12,"CHFL","en-us/Chrysler/2024/Voyager/100717_24_RUV_OH_EN_USC_DIGITAL_E3.pdf#page=52"],"C25PACIFICA":[10,16,12,"CHF","en-us/Chrysler/2025/Pacifica/102250_25_RUP_OM_EN_USC_DIGITAL_E2.pdf#page=286"],"C25VOYAGER":[10,16,12,"HFL","en-us/Chrysler/2025/Voyager/106054_25_RUV_OM_EN_US_DIGITAL_E2.pdf#page=191"],"C22300":[10,16,12,"CHL","en-us/Chrysler/2022/300/P138925_22_LX_OM_EN_USC_DIGITAL.pdf#page=182"],"R221500CLASSIC":[10,16,12,"CHFL","en-us/Ram/2022/1500_Classic/P136747_22_DS_OM_EN_USC_DIGITAL.pdf#page=284"],"D26DURANGOSRT":[6,10,6,"C","en-us-ca/2026/Dodge/Durango/102469_26_WD_OM_EN_USC_DIGITAL_E1.pdf#page=220"],"D26DURANGO":[10,16,12,"CHFL","en-us-ca/2026/Dodge/Durango/102469_26_WD_OM_EN_USC_DIGITAL_E1.pdf#page=220"],"J26COMPASS":[10,16,12,"CH","en-us-ca/2026/Jeep/Compass/102916_26_MP_OM_EN_USC_DIGITAL_E1.pdf#page=193"],"J26GLADIATOR":[10,16,12,"CH","en-us-ca/2026/Jeep/Gladiator/105199_26_JT_OM_EN_USC_DIGITAL_E1_V1.pdf#page=234"],"C26VOYAGER":[10,16,12,"HFL","en-us/Chrysler/2026/Voyager/104638_26_RUV_OH_EN_US_DIGITAL_E2.pdf#page=53"],"A26STELVIO":[10,16,12,"CPA","en-us-ca/2026/Alfa_Romeo/Stelvio/104008_26_GU_OH_EN_USC_DIGITAL_E1.pdf#page=51"],"A26GIULIA":[10,16,12,"CBP","en-us-ca/2026/Alfa_Romeo/Giulia/103333_26_GA_OM_EN_USC_DIGITAL_E1.pdf#page=237"],"J15WRANGLER":[10,16,12,"L","en-us/Jeep/2015/Wrangler/255.pdf#page=653"],"J16WRANGLER":[10,16,12,"HL","en-us/Jeep/2016/Wrangler/41.pdf#page=135"],"J13WRANGLER":[10,16,12,"","en-us/Jeep/2013/Wrangler/310.pdf#page=624"],"J14WRANGLER":[10,16,12,"HL","en-us/Jeep/2014/Wrangler/221.pdf#page=124"],"J17WRANGLER":[10,16,12,"HL","en-us/Jeep/2017/Wrangler/2051.pdf#page=178"],"J19WRANGLER":[10,16,12,"H","en-us/Jeep/2019/Wrangler/10390.pdf#page=464"],"J18WRANGLERJL":[10,16,12,"H","en-us/Jeep/2018/Wrangler_JL/9508.pdf#page=218"],"J18WRANGLERJK":[10,16,12,"H","en-us/Jeep/2018/Wrangler_JK/9517.pdf#page=374"],"J20CHEROKEE":[10,16,12,"CHL","en-us/Jeep/2020/Cherokee/P136176_20_KL_OM_EN_USC_DIGITAL.pdf#page=236"],"J23CHEROKEE":[10,16,12,"CHFL","en-us/Jeep/2023/Cherokee/P133074_23_KL_OM_EN_USC_DIGITAL.pdf#page=210"],"J16COMPASS":[10,16,12,"HL","en-us/Jeep/2016/Compass/49.pdf#page=497"],"J21GRANDCHEROKEEL":[10,16,12,"CHL","en-us/Jeep/2021/Grand_Cherokee_L/P135640_21_WL_OM_EN_USC_DIGITAL.pdf#page=308"],"J22GRANDCHEROKEEWK":[10,16,12,"CHL","en-us/Jeep/2022/Grand_Cherokee_WK/P135509_22_WK_OM_EN_USC_DIGITAL.pdf#page=252"],"J15RENEGADE":[10,16,12,"H","en-us/Jeep/2015/Renegade/186.pdf#page=196"],"J17RENEGADE":[10,16,12,"HLB","en-us/Jeep/2017/Renegade/4259.pdf#page=196"],"J18RENEGADE":[10,16,12,"HLB","en-us/Jeep/2018/Renegade/9634.pdf#page=185"],"J20RENEGADE":[10,16,12,"CH","en-us/Jeep/2020/Renegade/P136200_20_BV_OM_EN_USC_DIGITAL.pdf#page=224"],"J19RENEGADE":[10,16,12,"CHL","en-us/Jeep/2019/Renegade/P123828_19_BV_OM_EN_USC_DIGITAL.pdf#page=445"],"J12PATRIOT":[8,13,6,"C","en-us/Jeep/2012/Patriot/338.pdf#page=463"],"J13PATRIOT":[10,16,12,"","en-us/Jeep/2013/Patriot/309.pdf#page=452"],"J15PATRIOT":[10,16,12,"L","en-us/Jeep/2015/Patriot/178.pdf#page=113"],"J16PATRIOT":[10,16,12,"HL","en-us/Jeep/2016/Patriot/31.pdf#page=123"],"J14PATRIOT":[10,16,12,"","en-us/Jeep/2014/Patriot/278.pdf#page=476"],"D08GRANDCARAVAN":[6,10,6,"C","en-us/Dodge/2008/Grand_Caravan/1743.pdf#page=495"],"J17PATRIOT":[10,16,12,"HL","en-us/Jeep/2017/Patriot/1993.pdf#page=292"],"D16GRANDCARAVAN":[10,16,12,"HL","en-us/Dodge/2016/Grand_Caravan/4424.pdf#page=131"],"D17GRANDCARAVAN":[10,16,12,"HL","en-us/Dodge/2017/Grand_Caravan/1939.pdf#page=156"],"D10JOURNEY":[6,10,6,"C","en-us/Dodge/2010/Journey/732.pdf#page=468"],"D12JOURNEY":[8,13,6,"C","en-us/Dodge/2012/Journey/329.pdf#page=560"],"D19GRANDCARAVAN":[10,16,12,"CHL","en-us/Dodge/2019/Grand_Caravan/10455.pdf#page=344"],"D18GRANDCARAVAN":[10,16,12,"H","en-us/Dodge/2018/Grand_Caravan/9600.pdf#page=154"],"D17JOURNEY":[10,16,12,"HL","en-us/Dodge/2017/Journey/1942.pdf#page=449"],"D16JOURNEY":[10,16,12,"HL","en-us/Dodge/2016/Journey/62.pdf#page=561"],"D18JOURNEY":[10,16,12,"CHL","en-us/Dodge/2018/Journey/9184.pdf#page=311"],"D15JOURNEY":[10,16,12,"H","en-us/Dodge/2015/Journey/1002.pdf#page=116"],"D14JOURNEY":[10,16,12,"","en-us/Dodge/2014/Journey/277.pdf#page=554"],"D13JOURNEY":[10,16,12,"L","en-us/Dodge/2013/Journey/354.pdf#page=95"],"D19JOURNEY":[10,16,12,"HL","en-us/Dodge/2019/Journey/10457.pdf#page=324"],"D16DURANGO":[10,16,12,"H","en-us/Dodge/2016/Durango/51.pdf#page=688"],"D15DURANGO":[10,16,12,"L","en-us/Dodge/2015/Durango/169.pdf#page=205"],"D18DURANGO":[10,16,12,"HL","en-us/Dodge/2018/Durango/8523.pdf#page=203"],"D13DURANGO":[10,16,12,"","en-us/Dodge/2013/Durango/299.pdf#page=622"],"D14DURANGO":[10,16,12,"","en-us/Dodge/2014/Durango/268.pdf#page=566"],"D11CHARGER":[8,13,6,"C","en-us/Dodge/2011/Charger/703.pdf#page=521"],"D10CHARGERSRT":[6,10,6,"C","en-us/Dodge/2010/Charger_SRT/728.pdf#page=402"],"D17DURANGO":[10,16,12,"H","en-us/Dodge/2017/Durango/1951.pdf#page=245"],"D16CHARGERSRT":[6,10,6,"L","en-us/Dodge/2016/Charger_SRT/1040.pdf#page=212"],"D15CHARGER":[10,16,12,"","en-us/Dodge/2015/Charger/229.pdf#page=536"],"D21CHARGERSRT":[6,10,6,"C","en-us/Dodge/2021/Charger/P128900_21_LALD_SU_EN_USC_DIGITAL.pdf#page=69"],"D22CHARGERSRT":[6,10,6,"C","en-us/Dodge/2022/Charger/P126631_22_LALD_S_SU_EN_USC_DIGITAL.pdf#page=66"],"A18STELVIO":[10,16,12,"C","en-us/Alfa_Romeo/2018/Stelvio/P124461_18_GU_OM_EN_USC_DIGITAL_2nd_V2.pdf#page=216"],"A25STELVIO":[10,16,12,"CPA","en-us/Alfa_Romeo/2025/Stelvio/104092_25_GU_OH_EN_USC_DIGITAL_E2_V1.pdf#page=52"],"A24STELVIO":[10,16,12,"CB","en-us/Alfa_Romeo/2024/Stelvio/5538902-24_GU_OM_EN_USC_DIGITAL_E1.pdf#page=266"],"C22PACIFICA":[10,16,12,"CHFL","en-us/Chrysler/2022/Pacifica/P139956_22_RUP_OM_EN_USC_DIGITAL.pdf#page=275"],"F15500L":[10,16,12,"H","en-us/Fiat/2015/500L/174.pdf#page=126"],"F16500L":[10,16,12,"HLB","en-us/Fiat/2016/500L/26.pdf#page=134"],"F18500X":[10,16,12,"CH","en-us/Fiat/2018/500X/9612.pdf#page=140"],"F17500L":[10,16,12,"HB","en-us/Fiat/2017/500L/1979.pdf#page=158"],"R16PROMASTERCITY":[10,16,12,"HL","en-us/Ram/2016/ProMaster_City/36.pdf#page=109"],"R16PROMASTER":[10,16,12,"HLB","en-us/Ram/2016/ProMaster/37.pdf#page=137"],"R17PROMASTER":[10,16,12,"HLB","en-us/Ram/2017/ProMaster/2007.pdf#page=149"],"R17PROMASTERCITY":[10,16,12,"CHL","en-us/Ram/2017/ProMaster_City/2010.pdf#page=133"],"R231500CLASSIC":[10,16,12,"CHFL","en-us/Ram/2023/1500_Classic/5653305_23_DS_OM_EN_USC_DIGITAL_E3.pdf#page=217"],"R18PROMASTER":[10,16,12,"CH","en-us/Ram/2018/ProMaster/104377_18_VF_UG_EN_USC_DIGITAL_E4_V1.pdf#page=104"],"R18PROMASTERCITY":[10,16,12,"HL","en-us/Ram/2018/ProMaster_City/9156.pdf#page=115"],"R15PROMASTER":[10,16,12,"HLB","en-us/Ram/2015/ProMaster/185.pdf#page=120"],"R15PROMASTERCITY":[10,16,12,"HL","en-us/Ram/2015/ProMaster_City/184.pdf#page=103"],"R19PROMASTER":[10,16,12,"CHL","en-us/Ram/2019/ProMaster/104374_19_VF_UG_EN_USC_DIGITAL_E1_V1.pdf#page=104"],"R19PROMASTERCITY":[10,16,12,"CH","en-us/Ram/2019/ProMaster_City/102483_19_VM_UG_EN_USC_DIGITAL.pdf#page=107"]};
   let brand=b[0],v=s.replace(/[^A-Z0-9]/g,""),trim="",ph=kind==="PHEV"||/4XE|PLUG.IN/.test(s);
   if(b==="Dodge"&&/^RAM1500/.test(v)){brand="R";v=v.slice(3)}
   if(/^GRANDWAGONEER|^WAGONEER/.test(v)&&["J","W"].includes(brand)){
    brand=y===2025?"J":"W";v=y===2025?"GRANDWAGONEER":"WAGONEER";
    if(/6\.4 L/.test(engine))trim="SRT";
   }else if(brand==="R"){
    if(/^1500/.test(v)){
     v=/CLASSIC/.test(v)?(y===2020?"1500":"1500CLASSIC"):y>=2019&&y<=2025?"1500DT":"1500";
     if(/RHO|TRX/.test(s)||/6\.2 L/.test(engine))trim="SRT";
     else if(/3(?:\.0)? L/.test(engine))v=""; // package can change the limit
    }else if(/^2500|^3500/.test(v))v=y===2026?"25003500":v.slice(0,4);
    else if(/^PROMASTER/.test(v))v=v.includes("CITY")?"PROMASTERCITY":"PROMASTER";
   }else if(brand==="F"){
    if(/^500E|^500CE/.test(v))v="";
    else if(/ABARTH/.test(v)&&!v.startsWith("124"))v=y<2016?"500ABARTH":"ABARTH";
    else if(/^500/.test(v))v=v.startsWith("500X")?"500X":v.startsWith("500L")?"500L":y===2012&&v.startsWith("500C")?"500C":"500";
    else if(/^124/.test(v))v="124SPIDER";
   }else{
    if(brand==="C"&&/^TOWN/.test(v))v="TOWNCOUNTRY";
    if(brand==="A"&&!/^TONALE/.test(v)&&!/^2(?:\.0)? L/.test(engine))v="";
    const name=["GRANDCHEROKEE","WRANGLER","GLADIATOR","COMPASS","CHEROKEE","COMMANDER","LIBERTY","PATRIOT","RENEGADE","CHALLENGER","CHARGER","DAKOTA","DURANGO","CALIBER","NITRO","GRANDCARAVAN","AVENGER","DART","JOURNEY","HORNET","PACIFICA","VOYAGER","200","300","TOWNCOUNTRY","PTCRUISER","SEBRINGCONVERTIBLE","GIULIA","STELVIO","TONALE"].find(n=>v.startsWith(n));
    if(name){
     v=name;
     if(name==="GRANDCHEROKEE"){
      if(y===2022&&/\bWK\b/.test(s))v+="WK";
      else if(y>=2022&&y<=2024||y===2021&&/\bL\b/.test(s))v+="L";
     }
     if(name==="WRANGLER"&&y===2018)v+=/\bJK\b/.test(s)?"JK":/\bJL\b/.test(s)?"JL":"";
     if(name==="CHARGER"&&y===2026)v+="2D4D";
     if(/SRT|HELLCAT|TRACKHAWK|392|DEMON|SCAT PACK/.test(s)||/6\.[124] L/.test(engine))trim="SRT";
    }
   }
   const key=brand+String(y).slice(-2)+v+trim,p=pubs[key];
   const plugInPlan=["J25WRANGLER","J26WRANGLER","J24GRANDCHEROKEEL","J25GRANDCHEROKEE","D25HORNET","A26TONALE"].includes(key);
   // Shared US/Canadian editions. The front matter explicitly covers Canada.
   // Only the published metric oil limit was checked for this subset.
   const crossBorder=ca&&["D13CHARGER","C19300","J09GRANDCHEROKEESRT","J12COMPASS","J12GRANDCHEROKEE","J12LIBERTY","J11GRANDCHEROKEE","J11WRANGLER","J11PATRIOT","J13COMPASS","J13GRANDCHEROKEE","J13GRANDCHEROKEESRT","J19GRANDCHEROKEESRT","J18CHEROKEE","J18GRANDCHEROKEESRT","J17CHEROKEE","J14COMPASS","J14CHEROKEE","J15CHEROKEE","J15COMPASS","R111500","D11CALIBER","D11NITRO","D11GRANDCARAVAN","D10CHALLENGER","D09CHALLENGER","D09CHARGERSRT","D09AVENGER","D16CHALLENGERSRT","D16CHALLENGER","D13CHALLENGER","D13GRANDCARAVAN","D13DART","D14CHALLENGER","D14AVENGER","D14DART","D14GRANDCARAVAN","D14CHARGERSRT","D14CHARGER","D12CHALLENGER","D12AVENGER","D12DURANGO","D15CHALLENGERSRT","D15CHALLENGER","D15GRANDCARAVAN","D17CHALLENGERSRT","D17CHALLENGER","D17CHARGERSRT","D17CHARGER","D18CHALLENGERSRT","D18CHARGERSRT","D18CHARGER","F13500","F14500","F14500L","F15500","F15500ABARTH","F14500ABARTH","F19500L","F18500L","F16500","F16500X","F16ABARTH","F17500","F17500X","F17ABARTH","C09300","C09TOWNCOUNTRY","D09CHALLENGERSRT","C08TOWNCOUNTRY","C12300SRT","C13300","C11200","C13200","C13TOWNCOUNTRY","C14300","C15300","C15200","C15TOWNCOUNTRY","C14200","C16300","C11TOWNCOUNTRY","C17300","C17200","C16200","C26VOYAGER","J15WRANGLER","J16WRANGLER","J13WRANGLER","J14WRANGLER","J18WRANGLERJK","J16COMPASS","J15RENEGADE","J13PATRIOT","J15PATRIOT","J16PATRIOT","J14PATRIOT","J17PATRIOT","D16GRANDCARAVAN","D17GRANDCARAVAN","D17JOURNEY","D16JOURNEY","D15JOURNEY","D14JOURNEY","D13JOURNEY","D19JOURNEY","D16DURANGO","D15DURANGO","D13DURANGO","D14DURANGO","D17DURANGO","D16CHARGERSRT","D15CHARGER","F15500L","F16500L","F17500L","R16PROMASTERCITY","R16PROMASTER","R17PROMASTER","R15PROMASTER","R15PROMASTERCITY"].includes(key);
   if(y>=2008&&y<=2027&&p&&(us||p[3].includes("C")||crossBorder)&&(!ph||plugInPlan)&&!(key==="J22GRANDCHEROKEEL"&&!/\bL\b|\bWL\b/.test(s))){
    const [mi,km,months,f,path]=p,q={oil:[1000*(us?mi:km),months]};
    if(f.includes("F"))q.cabin=[us?12000:19000,0];
    if(f.includes("L")&&!ph)q.cool=[us?150000:240000,120];
    if(f.includes("B"))q.brakeFluid=[0,24];
    if(f.includes("A")&&!ph)q.air=[us?30000:48000,0];
    if(f.includes("P"))q.plug=[us?60000:96000,0];
    if(f.includes("T")&&!ph&&(brand==="R"||/3\.6 L/.test(engine)))q.plug=[us?100000:160000,0];
    const hours=f.includes("H")?[" The 350 engine-hour limit includes idling."," 引擎運轉上限為 350 小時，包括怠速時間。"," 发动机运行上限为 350 小时，包括怠速时间。"," 엔진 가동 시간 상한인 350시간에는 공회전 시간도 포함됩니다."]:["","","",""];
    const note=["The oil interval is a maximum. Follow an earlier oil change reminder. Check the manual for shorter intervals in demanding conditions.","換油週期是上限。如換油提示較早亮起，請按提示換油。嚴苛用車環境下，請查閱手冊列明的較短週期。","换油周期是上限。如果换油提示提前亮起，请按提示换油。严苛用车环境下，请查阅手册列出的较短周期。","오일 교환 주기는 최대 허용 간격입니다. 오일 교환 알림이 먼저 뜨면 그에 따르세요. 가혹 조건에서는 사용 설명서에 나온 더 짧은 교환 주기를 확인하세요."].map((t,i)=>t+hours[i]).join("|");
    const direct="https://vehicleinfo.mopar.com/assets/publications/"+path;
    if(crossBorder)return found({oil:q.oil},direct,"specific",note);
    return found(q,direct,"specific",note);
   }
  }

  if(c==="MX"&&b==="Ford"&&y>=2025&&y<=2026&&!ev&&!/RAPTOR|SHELBY|SUPER DUTY/.test(s)){
   return general({visit:[0,12]},"https://www.ford.mx/propietarios/programa-mantenimiento/2020-posteriores/","Ford México gives a twelve-month limit. Use the earlier mileage limit from your model’s service table. The distance varies by vehicle.|福特墨西哥列出的時間上限為十二個月。各車款里程上限不同，若提前達到手冊列出的里程，請提早保養。|福特墨西哥列出的时间上限为十二个月。各车型里程上限不同，如提前达到手册列出的里程，请提早保养。|포드 멕시코는 정비 기한을 12개월로 정합니다. 해당 모델의 정비표에 나온 주행거리에 먼저 도달하면 그때 정비하세요. 기준 거리는 차량마다 다릅니다.");
  }
  if((ca||us)&&b==="Rivian"&&y>=2022&&y<=2027&&/^R(?:1[ST]|2)/.test(s)){
   const q={brakeFluid:[0,36]},common="https://rivian.com/stories/do-electric-cars-need-oil-changes",tires="https://assets.rivian.com/2md5qhoeajym/5HOJlFn8au2jEOws2LDCtu/c87fa20deb700e11d0403b1c3dcd9a24/R1-tire-service-guide-en-us-20240304.pdf#page=27";
   if(/^R1[ST]/.test(s))q.rotate=[us?7500:12000,0];
   const sources=q.rotate?[tires,common]:[common];
   return found(q,sources[0],q.rotate?"specific":"brand","Check that your wheel and tire sizes allow rotation. The 2022–2024 R1 Quad also has a drive unit fluid service. Check the motor configuration in your guide.|先確認輪圈及輪胎尺寸是否適合換位。2022 至 2024 年 R1 四摩打版另有驅動單元換油項目，請按手冊核對摩打配置。|先确认轮毂和轮胎尺寸是否适合换位。2022 至 2024 年 R1 四电机版另有驱动单元换油项目，请按手册核对电机配置。|휠과 타이어 규격상 위치 교환이 가능한지 확인하세요. 2022~2024년형 R1 쿼드에는 구동 장치 오일 정비도 포함됩니다. 안내서에서 모터 구성을 확인하세요.",{sources});
  }
  if((ca||us)&&b==="Lucid"&&/^(AIR|GRAVITY)/.test(s)&&y>=2022&&y<=2027){
   const annual=[us?12000:19300,12],q={visit:annual,cabin:annual,wipers:annual,brakeFluid:[us?24000:38600,24]};
   return general(q,"https://lucidmotors.com/knowledge/ownership/maintenance-and-warranty/service-and-maintenance","Lucid’s general schedule also includes an annual key fob battery change. Check tire sizes before rotation. Some wheel sets have different front and rear sizes.|Lucid 的一般保養包括每年更換車匙電池。前後輪胎尺寸可能不同，換位前請先確認。|Lucid 的一般保养包括每年更换钥匙电池。前后轮胎尺寸可能不同，换位前请先确认。|루시드의 일반 정비표에는 매년 스마트키 배터리를 교환하는 작업도 포함됩니다. 앞뒤 바퀴 규격이 다른 경우가 있으니 위치 교환 전에 타이어 크기를 확인하세요.");
  }

  // Exact owner book and oil-life section for each legacy GM nameplate.
  if((us||ca)&&!kind&&["Pontiac","Saturn","Hummer","Chevrolet"].includes(b)&&!/\b(?:HYBRID|GREEN LINE|Z06|ZR1|ZL1|POLICE)\b/.test(s)){
   const records={"pontiac g5":{"2007":282,"2008":250,"2009":256},
     "pontiac g6":{"2005":248,"2006":288,"2007":328,"2008":260,"2009":262,"2010":292},
     "pontiac g8":{"2009":214},
     "pontiac g3":{"2009":220},
     "pontiac solstice":{"2006":208,"2007":252,"2008":215,"2009":221},
     "pontiac torrent":{"2006":252,"2007":352,"2008":294},
     "pontiac grand_prix":{"2005":308,"2006":325,"2008":288},
     "pontiac montana_sv6":{"2005":316},
     "saturn ion":{"2005":240,"2006":256,"2007":288},
     "saturn vue":{"2005":261,"2006":283,"2007":323,"2008":272,"2009":264},
     "saturn aura":{"2007":315,"2008":271,"2009":274},
     "saturn outlook":{"2007":390,"2008":332,"2009":302,"2010":316},
     "saturn sky":{"2007":250,"2008":213},
     "saturn relay":{"2005":316,"2006":332},
     "saturn astra":{"2008":199},
     "hummer h2":{"2005":328,"2006":347,"2007":407,"2008":352,"2009":372},
     "hummer h3":{"2006":282,"2007":326,"2008":276},
     "chevrolet corvette":{"2010":329,"2013":281},
     "chevrolet aveo":{"2010":254},
     "chevrolet cobalt":{"2010":294},
     "chevrolet colorado":{"2005":284,"2006":292,"2007":336,"2008":284,"2009":268,"2010":284},
     "chevrolet impala":{"2012":240}};
   const label=b.toLowerCase()+" "+s.toLowerCase().replace(/ (?:4wd|awd|fwd|rwd|2wd|4x4|4x2|sedan|coupe|convertible|wagon|pickup|crew cab|extended cab|regular cab)\b/g,"").replace(/ +/g,"_").trim();
   const page=records[label]?.[y];
   if(page){
    const [make,car]=label.split(" ");
    const url="https://experience.gm.com/ownercenter/content/dam/gmownercenter/gmna/dynamic/manuals/"+y+"/"+make+"/"+car+"/"+y+"_"+make+"_"+car+"_owners.pdf#page="+page;
    return found({oil:[0,12]},url,"monitor","Follow the oil life system. Even if the reminder stays off, change the oil and filter at least once a year. The date below is the latest limit. Check the maintenance section for other services.|請按機油壽命提示更換機油和濾芯，即使沒有提示，亦最少每年更換一次。下方日期是最遲期限，其他項目請參閱手冊保養章節。|请按机油寿命提示更换机油和滤芯，即使没有提示，也至少每年更换一次。下方日期是最晚期限，其他项目请参阅手册保养章节。|오일 수명 알림에 따르세요. 알림이 뜨지 않아도 늦어도 1년에 한 번은 오일과 필터를 교환하세요. 아래 날짜는 최종 기한입니다. 나머지 작업은 사용 설명서의 정비 항목을 확인하세요.");
   }
  }


  // Ford / Lincoln normal gasoline schedules. Each owner manual was checked
  // separately. A missing Canadian link means this entry applies only in the US.
  if((us||ca)&&(b==="Ford"||b==="Lincoln")&&y>=2011&&y<=2026&&!kind&&
     !/(?:SHELBY|GT[- ]?(?:350|500)|DARK HORSE|MACH[- ]?(?:1|E)|FOCUS (?:RS|ST)|FIESTA ST|RAPTOR|LIGHTNING|POLICE|SPECIAL SERVICE|SUPER DUTY|CNG|ELECTRIC|ENERGI|HYBRID|HEV|DIESEL|POWER[- ]?BOOST|E[- ]?TRANSIT|F-?150 SVT)/i.test(s+" "+engine)){
   const name=s.replace(/[^A-Z0-9]/g,"");
   const family=(b==="Ford"?/^(?:F150|ESCAPE|EXPLORER|EXPEDITION|FUSION|EDGE|MUSTANG|BRONCOSPORT|BRONCO|MAVERICK|RANGER|TRANSITCONNECT|TRANSIT|FIESTA|FOCUS|FLEX|TAURUS)/:/^(?:MKX|MKT|MKZ|MKC|MKS|NAVIGATOR|NAUTILUS|AVIATOR|CORSAIR|CONTINENTAL)/).exec(name)?.[0];
   // Format is [US page, Canada page (true for shared book), US item flags, Canada flag override].
   // For web pages, the template index is followed by the exact Ford document identifiers.
   const pages={
    "F1502014":[[0,1627845,1627842,2999],[1,1627845,1627842,2999],"pxta"],
    "F1502018":["Ford_Content/vdirsnet/OwnerManual/Home/Content?ProcUid=G1622086&Uid=G1952015&buildtype=web&countryCode=USA&div=f&languageCode=en&moidRef=G1612530&userMarket=USA&vFilteringEnabled=False&variantid=4640","Ford_Content/vdirsnet/OwnerManual/Home/Content?ProcUid=G1622086&Uid=G1952015&buildtype=web&countryCode=USA&div=f&languageCode=en&moidRef=G1612530&userMarket=can&vFilteringEnabled=False&variantid=4640",""],
    "F1502023":[[2,2304758,2304757,9043],[3,2304758,2304757,9043],"pcabvt"],
    "F1502026":[[5,2426200,2426199,10802],[6,2426200,2426199,10802],"pcabvt"],
    "ESCAPE2014":[[7,1614707,1614704,2929],null,"pcaxt"],
    "ESCAPE2015":[[8,1614707,1614704,3362],[1,1614707,1614704,3362],"pcaxt"],
    "ESCAPE2016":[[0,1614707,1614704,3712],[1,1614707,1614704,3712],"pcaxt"],
    "ESCAPE2017":[[7,1936327,1936326,4036],null,"pcaxt"],
    "ESCAPE2018":[[8,1936327,1936326,4725],[1,1936327,1936326,4725],"pcaxt"],
    "ESCAPE2019":[[8,1936327,1936326,6414],null,"pcaxt"],
    "ESCAPE2025":[[8,2037562,1995755,10278],[1,2037562,1995755,10278],"pcabyt"],
    "ESCAPE2026":[[8,2037562,1995755,11123],[1,2037562,1995755,11123],"pcabyt"],
    "EXPLORER2016":[[0,1725769,1840646,3618],[1,1725769,1840646,3618],"pcaxt"],
    "EXPLORER2019":[[0,1847434,1847431,6426],[9,1847434,1847431,6426],"pcax"],
    "EXPLORER2020":[[0,2017767,2017766,6725],[10,2017767,2017766,6725],"pcabyt"],
    "EXPLORER2021":[[11,2017767,2017766,7505],[9,2017767,2017766,7505],"pcabyt"],
    "EXPLORER2024":[[11,2425604,2425603,10074],[9,2425604,2425603,10074],"pcabyt"],
    "EXPLORER2025":[[12,2425606,2425605,9454],null,"pcabyt"],
    "EXPEDITION2019":[[8,2007601,2008415,6550],[1,2007601,2008415,6550],"pcavt"],
    "EXPEDITION2020":[[8,2044534,2044533,6997],[1,2044534,2044533,6997],"pcabvt"],
    "EXPEDITION2021":[[8,2044534,2044533,7543],[1,2044534,2044533,7543],"pcabvt"],
    "EXPEDITION2023":[[13,2215957,2215956,9222],null,"pcabvt"],
    "EXPEDITION2024":[[5,2426691,2427468,9671],[6,2426691,2427468,9671],"pcabvt"],
    "FUSION2015":[[8,1734877,1734876,3251],[1,1734877,1734876,3251],"pcaxt"],
    "FUSION2016":[[0,1618144,1618140,3649],[1,1618144,1618140,3649],"pcaxt"],
    "FUSION2019":[[0,1618144,1618140,6210],[1,1618144,1618140,6210],"pcaxt"],
    "FUSION2020":[[8,2034335,2034334,6939],[1,2034335,2034334,6939],"pcabyt"],
    "EDGE2015":[[7,1688820,1676505,3427],[1,1688820,1676505,3427],"pcaxt"],
    "EDGE2017":[[8,1688820,1676505,4224],[1,1688820,1676505,4224],"pcaxt"],
    "EDGE2019":[[11,2140662,2140634,6275],[9,2140662,2140634,6275],"pcayt"],
    "EDGE2020":[[7,2063586,2063585,7056],[10,2063586,2063585,7056],"pcabvt"],
    "EDGE2022":[[0,2140662,2140634,8501],[1,2140662,2140634,8501],"pcayt"],
    "EDGE2023":[[7,2140662,2140634,8987],[1,2140662,2140634,8987],"pcayt"],
    "EDGE2024":[[12,2425592,2425591,9611],[14,2425592,2425591,9611],"pcabvt"],
    "MUSTANG2015":[[4,1649139,1634876,3259],[3,1649139,1634876,3259],"pcaxt"],
    "MUSTANG2018":[[8,1750458,1750456,4741],[1,1750458,1750456,4741],"pcax"],
    "MUSTANG2024":[[13,2176004,2271691,9122],null,"pcabvt"],
    "MUSTANG2026":[[12,2426962,2426961,10793],[6,2426962,2426961,10793],"pcabvt"],
    "BRONCO2023":[[0,2144555,2115095,9196],[1,2144555,2115095,9196],"pcabyt"],
    "BRONCO2026":[[12,2426436,2426435,10832],[6,2426436,2426435,10832],"pcabyt"],
    "BRONCOSPORT2021":[[0,2145076,2088262,7450],[1,2145076,2088262,7450],"pcabyt"],
    "BRONCOSPORT2024":[[5,2426440,2426682,9533],[6,2426440,2426682,9533],"pcabvt"],
    "BRONCOSPORT2025":[[13,2426440,2426682,10119],[9,2426440,2426682,10119],"pcabvt"],
    "MAVERICK2022":[[8,2213641,2213639,8431],[1,2213641,2213639,8431],"pcabyt"],
    "MAVERICK2024":[[13,2426440,2426958,9734],null,"pcabvt"],
    "MAVERICK2026":[[12,2426440,2426958,10811],[6,2426440,2426958,10811],"pcabvt"],
    "RANGER2025":[[13,2426964,2426963,10332],null,"pcabvt"],
    "TRANSIT2015":[[11,1635187,1635183,3230],[9,1635187,1635183,3230],"pxta"],
    "TRANSIT2016":[[8,1635187,1635183,3829],null,"pxta"],
    "TRANSIT2020":[[0,2102265,2102264,7553],[1,2102265,2102264,7553],"pcbvta"],
    "TRANSIT2022":[[4,2203750,2203749,8416],[9,2203750,2203749,8416],"pcbvta"],
    "TRANSIT2023":[[15,2203750,9103],null,"pcbvta"],
    "TRANSITCONNECT2014":[[8,1623681,1674901,3023],null,"pcabxt"],
    "TRANSITCONNECT2016":[[0,1623681,1674901,3817],null,"pcabxt"],
    "TRANSITCONNECT2021":[[7,2081614,2081613,7828],[1,2081614,2081613,7828],"pcabxt"],
    "TRANSITCONNECT2022":[[0,2081614,2081613,9178],[1,2081614,2081613,9178],"pcabxt"],
    "TRANSITCONNECT2023":[[8,2081614,2081613,9261],[1,2081614,2081613,9261],"pcabxt"],
    "FIESTA2015":[[8,1686026,1686022,3324],[1,1686026,1686022,3324],"pcax"],
    "FIESTA2016":[[4,1686026,1686022,3746],[9,1686026,1686022,3746],"pcax"],
    "FIESTA2018":[[0,1934993,1934990,6041],[1,1934993,1934990,6041],"pcax"],
    "FOCUS2015":[[13,1688557,1688555,3468],[1,1688557,1688555,3468],"pcaxt"],
    "FLEX2016":[[8,1725769,1774519,3979],[1,1725769,1774519,3979],"pcaxt"],
    "FLEX2018":[[8,1725769,1774519,4696],[10,1725769,1774519,4696],"pcaxt"],
    "TAURUS2017":[[0,1725769,1790641,4374],[1,1725769,1790641,4374],"pcaxt"],
    "TAURUS2018":[[11,1725769,1790641,4768],null,"pcaxt"],
    "TAURUS2019":[[8,1725769,1790641,6564],[1,1725769,1790641,6564],"pcaxt"],
    "MKX2016":[[16,1688820,1734813,3648],[17,1688820,1734813,3648],"pcaxt"],
    "MKX2017":[[18,1688820,1734813,4198],[17,1688820,1734813,4198],"pcaxt"],
    "MKT2016":[[16,1725769,1777444,3977],null,"pcaxt"],
    "MKT2017":[[16,1876273,1876272,4377],null,"pcaxt"],
    "MKT2018":[[19,1876273,1876272,4699],null,"pcaxt"],
    "MKT2019":[[20,1876273,1876272,6259],null,"pcaxt"],
    "MKZ2015":[[19,1618155,1618153,3313],[17,1618155,1618153,3313],"pcaxt"],
    "MKZ2016":[[16,1618155,1618153,3653],null,"pcaxt"],
    "MKZ2017":[[19,1834985,1834984,4019],null,"pcaxt"],
    "MKZ2019":[[19,1975213,1975212,6368],null,"pcaxt"],
    "MKZ2020":[[19,2034285,2034281,6987],null,"pcabyt"],
    "MKC2015":[[16,1623681,1619383,3161],[17,1623681,1619383,3161],"pcaxt","pcabxt"],
    "MKC2018":[[18,1891688,1891687,4772],[17,1891688,1891687,4772],"pcaxt"],
    "MKC2019":[[18,1891688,1891687,6192],[17,1891688,1891687,6192],"pcaxt"],
    "MKS2015":[[21,1618155,1635758,3263],null,"pcaxt"],
    "MKS2016":[[20,1618155,1635758,4011],null,"pcaxt"],
    "NAVIGATOR2016":[[19,1753955,1753952,3798],null,"pcaxt"],
    "NAVIGATOR2018":[[16,2007601,2007600,4733],[17,2007601,2007600,4733],"pcavt"],
    "NAVIGATOR2019":[[16,2007601,2007600,6526],[17,2007601,2007600,6526],"pcavt"],
    "NAVIGATOR2020":[[16,2044534,2045246,6999],[17,2044534,2045246,6999],"pcabvt"],
    "NAVIGATOR2021":[[22,2044534,2045246,7545],[17,2044534,2045246,7545],"pcabvt"],
    "NAVIGATOR2023":[[20,2215957,2216970,9224],[17,2215957,2216970,9224],"pcabvt"],
    "NAVIGATOR2025":[[23,2426691,2426690,9961],[24,2426691,2426690,9961],"pcabvt"],
    "CORSAIR2020":[[16,2037561,1990261,6786],[17,2037561,1990261,6786],"pcabvt"],
    "CORSAIR2021":[[16,2037561,1990261,7655],[17,2037561,1990261,7655],"pcabvt"],
    "CORSAIR2022":[[19,2037561,1990261,8551],[17,2037561,1990261,8551],"pcabvt"],
    "CORSAIR2023":[[20,2037561,1990261,9006],[25,2037561,1990261,9006],"pcabvt"],
    "CORSAIR2024":[[23,2426440,2426957,9725],[24,2426440,2426957,9725],"pcabvt"],
    "AVIATOR2021":[[19,2017767,2018977,7503],null,"pcabyt"],
    "AVIATOR2023":[[16,2371897,2371900,9002],null,"pcabyt"],
    "AVIATOR2024":[[16,2371897,2371900,10080],null,"pcabyt"],
    "AVIATOR2025":[[26,2425604,2425929,9458],[25,2425604,2425929,9458],"pcabyt"],
    "NAUTILUS2019":[[20,2140662,2144619,6214],[27,2140662,2144619,6214],"pcayt"],
    "NAUTILUS2020":[[22,2063588,2063587,7047],[17,2063588,2063587,7047],"pcabvt"],
    "NAUTILUS2021":[[22,2063588,2063587,7614],[17,2063588,2063587,7614],"pcabvt"],
    "NAUTILUS2026":[[20,2426440,2426439,10626],null,"pcabvt"],
    "CONTINENTAL2019":[[22,1832881,1816766,6415],[17,1832881,1816766,6415],"pcaxt"],
    "CONTINENTAL2020":[[18,2034264,2034262,7105],[17,2034264,2034262,7105],"pcabyt"],
    "F1502019":[[11,1622086,1952015,6500],[9,1622086,1952015,6500],""],
    "EXPLORER2023":[[11,2054011,1977737,9655],[9,2054011,1977737,9655],""],
    "EXPEDITION2026":[[11,2066315,2385884,10785],[28,2066315,2385884,10785],""],
    "BRONCO2025":[[29,2427133,2427132,10129],[30,2427133,2427132,10129],""],
    "BRONCOSPORT2023":[[29,2327710,2327709,9156],null,""],
    "RANGER2024":[[31,2066315,2328629,9478],null,""],
    "TRANSIT2017":[[29,1635186,1635182,4189],[30,1635186,1635182,4189],""],
    "MKC2016":[[32,1614692,1619382,3717],null,""],
    "NAVIGATOR2026":[[32,2066315,2391132,10795],[33,2066315,2391132,10795],""],
    "TRANSITCONNECT2011":["Ford_Content/catalog/owner_guides/11trcog2e.pdf#page=275",true,"ot"],
    "FIESTA2011":["Ford_Content/catalog/owner_guides/11fstog1e.pdf#page=338",true,"pcaxt"],
    "FLEX2015":["Ford_Content/Catalog/owner_information/2015-Flex-Owners-Manual-version-1_om_EN-US_10_2014.pdf#page=553",true,"pcaxt"],
    "TAURUS2015":["ford_content/catalog/owner_information/2015-taurus-owners-manual-version-1_om_en-us_05_2014.pdf#page=540",true,"pcaxt"],
    "MKX2014":["Ford_Content/Catalog/owner_information/2014-Lincoln-MKX-Owners-Manual-version-2_om_EN-US_04_2014.pdf#page=438",true,"pcaxt"],
    "NAVIGATOR2015":["Ford_Content/Catalog/owner_information/2015-Lincoln-Navigator-Owners-Manual-version-2_om_EN-US_1_2015.pdf#page=457",true,"paxt"]
   };
   const entry=family&&pages[family+y];
   const page=entry&&(ca&&entry[1]!==true?entry[1]:entry[0]);
   if(page&&!(family==="MUSTANG"&&/^5\.[24] L/.test(engine))&&
      !((family==="MAVERICK"||family==="ESCAPE"&&y>=2020||family==="CORSAIR")&&/^2\.5 L/.test(engine))&&
      !(family==="F150"&&y===2014&&!/^(?:3\.[57]|5\.0|6\.2) L/.test(engine))){
    const paths=[
     "ProcUid=G@&Uid=G@&buildtype=web&countryCode=USA&div=f&languageCode=en&moidRef=G1612532&userMarket=usa&vFilteringEnabled=False&variantid=@",
     "ProcUid=G@&Uid=G@&buildtype=web&countryCode=USA&div=f&languageCode=en&moidRef=G1612532&userMarket=CAN&vFilteringEnabled=False&variantid=@",
     "ProcUid=G@&Uid=G@&buildtype=web&countryCode=USA&div=f&languageCode=en&vFilteringEnabled=False&variantid=@",
     "ProcUid=G@&Uid=G@&buildtype=web&countryCode=USA&div=f&languageCode=en&userMarket=CAN&vFilteringEnabled=False&variantid=@",
     "ProcUid=G@&Uid=G@&buildtype=web&countryCode=USA&div=f&languageCode=en&userMarket=usa&vFilteringEnabled=False&variantid=@",
     "ProcUid=G@&Uid=G@&buildtype=web&countryCode=USA&div=f&languageCode=en&moidRef=G1450382&userMarket=usa&vFilteringEnabled=False&variantid=@",
     "ProcUid=G@&Uid=G@&buildtype=web&countryCode=USA&div=f&languageCode=en&moidRef=G1450382&userMarket=CAN&vFilteringEnabled=False&variantid=@",
     "ProcUid=G@&Uid=G@&buildtype=web&countryCode=USA&div=f&languageCode=en&moidRef=G1612532&userMarket=USA&vFilteringEnabled=True&variantid=@",
     "ProcUid=G@&Uid=G@&buildtype=web&countryCode=USA&div=f&languageCode=en&moidRef=G1612532&userMarket=USA&vFilteringEnabled=False&variantid=@",
     "ProcUid=G@&Uid=G@&buildType=web&countryCode=USA&div=f&languageCode=EN&userMarket=CAN&vCode=&vFilteringEnabled=False&variantid=@",
     "ProcUid=G@&Uid=G@&buildtype=web&countryCode=USA&div=f&languageCode=en&moidRef=G1612532&userMarket=can&vFilteringEnabled=False&variantid=@",
     "ProcUid=G@&Uid=G@&buildType=web&countryCode=USA&div=f&languageCode=EN&userMarket=USA&vCode=&vFilteringEnabled=False&variantid=@",
     "ProcUid=G@&Uid=G@&buildtype=web&countryCode=USA&div=f&languageCode=en&moidRef=G1450382&userMarket=USA&vFilteringEnabled=False&variantid=@",
     "ProcUid=G@&Uid=G@&buildtype=web&countryCode=USA&div=f&languageCode=en&userMarket=USA&vFilteringEnabled=False&variantid=@",
     "ProcUid=G@&Uid=G@&buildtype=web&countryCode=USA&div=f&languageCode=en&moidRef=G1450382&userMarket=can&vFilteringEnabled=False&variantid=@",
     "ProcUid=G@&buildtype=web&countryCode=USA&div=f&languageCode=en&userMarket=USA&vFilteringEnabled=False&variantid=@",
     "ProcUid=G@&Uid=G@&buildtype=web&countryCode=USA&div=l&languageCode=en&moidRef=G1612532&userMarket=USA&vFilteringEnabled=False&variantid=@",
     "ProcUid=G@&Uid=G@&buildtype=web&countryCode=USA&div=l&languageCode=en&moidRef=G1612532&userMarket=CAN&vFilteringEnabled=False&variantid=@",
     "ProcUid=G@&Uid=G@&buildtype=web&countryCode=USA&div=l&languageCode=en&userMarket=usa&vFilteringEnabled=False&variantid=@",
     "ProcUid=G@&Uid=G@&buildtype=web&countryCode=USA&div=l&languageCode=en&moidRef=G1612532&userMarket=usa&vFilteringEnabled=False&variantid=@",
     "ProcUid=G@&Uid=G@&buildtype=web&countryCode=USA&div=l&languageCode=en&userMarket=USA&vFilteringEnabled=False&variantid=@",
     "ProcUid=G@&Uid=G@&buildtype=web&countryCode=USA&div=f&languageCode=en&moidRef=G1612532&vFilteringEnabled=False&variantid=@",
     "ProcUid=G@&Uid=G@&buildtype=web&countryCode=USA&div=l&languageCode=en&moidRef=G1612532&userMarket=USA&vFilteringEnabled=True&variantid=@",
     "ProcUid=G@&Uid=G@&buildtype=web&countryCode=USA&div=l&languageCode=en&moidRef=G1450382&userMarket=USA&vFilteringEnabled=False&variantid=@",
     "ProcUid=G@&Uid=G@&buildtype=web&countryCode=USA&div=l&languageCode=en&moidRef=G1450382&userMarket=CAN&vFilteringEnabled=False&variantid=@",
     "ProcUid=G@&Uid=G@&buildtype=web&countryCode=USA&div=l&languageCode=en&userMarket=CAN&vFilteringEnabled=False&variantid=@",
     "ProcUid=G@&Uid=G@&buildType=web&countryCode=USA&div=l&languageCode=EN&userMarket=USA&vCode=&vFilteringEnabled=False&variantid=@",
     "ProcUid=G@&Uid=G@&buildType=web&countryCode=USA&div=l&languageCode=EN&userMarket=CAN&vCode=&vFilteringEnabled=False&variantid=@",
     "ProcUid=G@&Uid=G@&buildtype=web&countryCode=USA&div=f&languageCode=EN&userMarket=CAN&vCode=&vFilteringEnabled=False&variantid=@",
     "ProcUid=G@&Uid=G@&buildtype=web&countryCode=USA&div=f&languageCode=en&moidRef=G1612530&userMarket=USA&vFilteringEnabled=False&variantid=@",
     "ProcUid=G@&Uid=G@&buildtype=web&countryCode=USA&div=f&languageCode=en&moidRef=G1612530&userMarket=CAN&vFilteringEnabled=False&variantid=@",
     "ProcUid=G@&Uid=G@&buildType=web&countryCode=USA&div=f&languageCode=EN&userMarket=USA&vCode=&vFilteringEnabled=True&variantid=@",
     "ProcUid=G@&Uid=G@&buildtype=web&countryCode=USA&div=l&languageCode=en&moidRef=G1612530&userMarket=USA&vFilteringEnabled=False&variantid=@",
     "ProcUid=G@&Uid=G@&buildtype=web&countryCode=USA&div=l&languageCode=en&moidRef=G1612530&userMarket=CAN&vFilteringEnabled=False&variantid=@"
    ];
    let cursor=1;
    const link="https://www.fordservicecontent.com/"+(typeof page==="string"?page:"Ford_Content/vdirsnet/OwnerManual/Home/Content?"+paths[page[0]].replace(/@/g,()=>page[cursor++]));
    // p plugs, c cabin, a intake, b brake fluid, x/y/v coolant, t automatic transmission.
    const flags=ca?(entry[3]??entry[2]):entry[2],has=f=>flags.includes(f),mi=(a,z,m=0)=>[us?a:z,m];
    const fixed=has("o")||family==="F150"&&y===2014&&/^6\.2 L/.test(engine);
    const rules={oil:fixed?mi(7500,12000,6):mi(10000,16000,12)};
    if(fixed){
     rules.plug=has("o")?mi(105000,168000):mi(97500,156000);
     rules.air=mi(30000,48000);
     if(has("o"))rules.cabin=mi(15000,24000);
     rules.cool=[us?105000:168000,72,us?45000:72000,36];
    }else{
     if(has("p"))rules.plug=mi(100000,160000);
     if(has("c"))rules.cabin=mi(20000,32000);
     if(has("a"))rules.air=mi(30000,48000);
     if(has("b"))rules.brakeFluid=[0,36];
     if(has("x"))rules.cool=[us?100000:160000,72,us?50000:80000,36];
     if(has("y")||has("v"))rules.cool=[us?200000:has("v")?320000:322000,120,us?100000:160000,60];
    }
    if(has("t")&&/^(?:A(?:uto|[MSV]?\d)|CVT)/i.test(r.gear)&&!/5-spd/i.test(r.gear))rules.at=mi(150000,240000);
    const normal="Selected items for normal use. The oil interval is a maximum. Follow an earlier oil life reminder. Towing, heavy loads and long periods of idling may shorten intervals. Check your manual for equipment and special use. Cabin filters apply where fitted.|以下為一般行駛的部分保養項目。換油週期為上限，如儀錶提早提示，請提前換油。拖車、重載或長時間怠速可能需要縮短週期。請按車上裝備和用途查閱手冊。冷氣濾芯只適用於有此配備的車輛。|以下为常规驾驶的部分保养项目。换油周期为上限，如仪表提前提示，请提前换油。拖车、重载或长时间怠速可能需要缩短周期。请按车辆配置和用途查阅手册。空调滤芯仅适用于有此配置的车辆。|일반 주행 기준의 일부 항목입니다. 표시된 오일 교환 주기는 최대 허용 간격입니다. 오일 수명 알림이 먼저 뜨면 그에 따르세요. 견인, 무거운 짐 운반, 장시간 공회전 시 주기가 짧아질 수 있습니다. 장비별 규정과 특수 운행 조건은 사용 설명서에서 확인하세요. 에어컨 필터는 장착 차량에만 해당합니다.";
    return found(rules,link,fixed?"specific":"monitor",normal);
   }
  }



  // Corvette service sections, checked in the individual GM North America editions.
  if((ca||us)&&b==="Chevrolet"&&/^CORVETTE\b/.test(s)&&!kind&&!/E[- ]?RAY|HYBRID/.test(s)){
   const book={
 "2005": "https://www.chevrolet.com/ownercenter/content/dam/gmownercenter/gmna/dynamic/manuals/2005/chevrolet/corvette/2005_chevrolet_corvette_owners.pdf",
 "2006": "https://contentdelivery.ext.gm.com/content/dam/cope/en_us/public/pdf_assets/active/owners_manuals_browse/2006/2006ChevroletCorvetteOwnersManual.pdf",
 "2007": "https://www.chevrolet.com/ownercenter/content/dam/gmownercenter/gmna/dynamic/manuals/2007/chevrolet/corvette/2007_chevrolet_corvette_owners.pdf",
 "2008": "https://www.chevrolet.com/ownercenter/content/dam/gmownercenter/gmna/dynamic/manuals/2008/chevrolet/corvette/2008_chevrolet_corvette_owners.pdf",
 "2009": "https://www.chevrolet.com/ownercenter/content/dam/gmownercenter/gmna/dynamic/manuals/2009/chevrolet/corvette/2009_chevrolet_corvette_owners.pdf",
 "2010": "https://www.chevrolet.com/ownercenter/content/dam/gmownercenter/gmna/dynamic/manuals/2010/chevrolet/corvette/2010_chevrolet_corvette_owners.pdf",
 "2011": "https://www.chevrolet.com/ownercenter/content/dam/gmownercenter/gmna/dynamic/manuals/2011/chevrolet/corvette/2011_chevrolet_corvette_owners.pdf",
 "2012": "https://contentdelivery.ext.gm.com/content/dam/cope/en_us/public/pdf_assets/active/owners_manuals_browse/2012/2k12corvette-3595230320496747714.pdf",
 "2013": "https://experience.gm.com/ownercenter/content/dam/gmownercenter/gmna/dynamic/manuals/2013/chevrolet/corvette/2013_chevrolet_corvette_owners.pdf",
 "2014": "https://experience.gm.com/ownercenter/content/dam/gmownercenter/gmna/dynamic/manuals/2014/chevrolet/corvette_stingray/2014_chevrolet_corvette_owners.pdf",
 "2015": "https://www.chevrolet.com/ownercenter/content/dam/gmownercenter/gmna/dynamic/manuals/2015/chevrolet/corvette/2k15corvette1stPrint.pdf",
 "2016": "https://www.chevrolet.com/ownercenter/content/dam/gmownercenter/gmna/dynamic/manuals/2016/Chevrolet/Corvette/2k16corvette1stPrint.pdf",
 "2017": "https://www.chevrolet.com/ownercenter/content/dam/gmownercenter/gmna/dynamic/manuals/2017/Chevrolet/Corvette/Owner%27s%20Manual.pdf",
 "2018": "https://www.chevrolet.com/ownercenter/content/dam/gmownercenter/gmna/dynamic/manuals/2018/Chevrolet/Corvette/2018-chevrolet-corvette-owners-manual.pdf",
 "2019": "https://www.chevrolet.ca/en/ownercenter/content/dam/gmownercenter/gmna/GMCC/dynamic/2019/chevrolet/corvette/en/2019-chevrolet-corvette-owners-manual-english.pdf",
 "2020": "https://www.chevrolet.ca/en/ownercenter/content/dam/gmownercenter/gmna/GMCC/dynamic/2020/chevrolet/corvette/en/2020-chevrolet-corvette-owners-manual-english.pdf",
 "2021": "https://www.chevrolet.com/ownercenter/content/dam/gmownercenter/gmna/dynamic/manuals/2021/chevrolet/corvette/2021-chevrolet-corvette-owners-manual.pdf",
 "2022": "https://www.chevrolet.com/ownercenter/content/dam/gmownercenter/gmna/dynamic/manuals/2022/chevrolet/corvette/2022-chevrolet-corvette-owners-manual.pdf",
 "2023": "https://www.chevrolet.ca/en/ownercenter/content/dam/gmownercenter/gmna/GMCC/dynamic/2023/chevrolet/corvette/en/2023-chevrolet-corvette-owners-manual-english.pdf",
 "2025": "https://contentdelivery.ext.gm.com/content/dam/cope/en_ca/public/pdf_assets/active/owners_manuals_browse/25.5_CHEV_Corvette_OM_en_US_U_19087388A_2025MAR10.pdf"
}[y];
   if(book){
    const rules={oil:[0,12]};
    if(y>=2016&&y<=2018||[2021,2022,2025].includes(y))rules.brakeFluid=[0,60];
    if(y===2019)rules.brakeFluid=[0,36];
    if([2020,2022,2023,2025].includes(y))rules.at=[0,36];
    const note="Change the engine oil and filter when the oil life message appears, at least once a year. Track use may require earlier service.|請按機油壽命提示更換機油和濾芯，每年至少一次。賽道駕駛可能需要提早保養。|请按机油寿命提示更换机油和滤芯，每年至少一次。赛道驾驶可能需要提前保养。|오일 수명 알림이 뜨면 엔진 오일과 필터를 교환하고, 알림이 없어도 늦어도 1년에 한 번은 교환하세요. 서킷 주행 시 더 일찍 정비해야 할 수 있습니다.";
    const extra=y>=2016&&y<=2019?" On dry sump engines, GM also specifies a break-in oil and filter change at 500 mi (800 km).| 乾式油底殼引擎另需在磨合至 800 公里（500 英里）時更換機油和濾芯。| 干式油底壳发动机还要在磨合至 800 公里（500 英里）时更换机油和滤芯。| 드라이 섬프 방식 엔진은 GM 지침에 따라 길들이기 기간 중 500마일(800 km)에 오일과 필터를 한 번 더 교환합니다.":rules.at?" For the dual-clutch transmission, follow an earlier fluid life message and check the separate filter schedule.| 雙離合器波箱油如提早出現更換提示，請提前更換。濾芯另有保養週期。| 双离合变速箱油如提前出现更换提示，请提前更换。滤芯另有保养周期。| 듀얼 클러치 변속기는 변속기 오일 수명 알림이 먼저 뜨면 그에 따르고 필터의 별도 정비 주기도 확인하세요.":"";
    return found(rules,book,"monitor",note.split("|").map((p,i)=>p+(extra.split("|")[i]||"")).join("|"));
   }
  }


  // GM North America. Diesel supplements have their own tables and effective dates.
  if((us||ca)&&kind==="Diesel"&&["Chevrolet","GMC","Cadillac"].includes(b)){
   const truck=/^3\.0 L\b/.test(engine),pickup=/^2\.8 L\b/.test(engine),small=/^1\.6 L\b/.test(engine);
   const family=truck&&((b==="Chevrolet"&&/^(SILVERADO|SUBURBAN|TAHOE)\b/.test(s))||(b==="GMC"&&/^(SIERRA|YUKON)\b/.test(s)))?"full":
    truck&&b==="Cadillac"&&/^ESCALADE\b/.test(s)?"escalade":
    pickup&&((b==="Chevrolet"&&/^COLORADO\b/.test(s))||(b==="GMC"&&/^CANYON\b/.test(s)))?"mid":
    b==="Chevrolet"&&/^CRUZE\b/.test(s)&&(y<=2015?/^2\.0 L\b/.test(engine):small)?"cruze":
    small&&b==="GMC"&&/^TERRAIN\b/.test(s)?"terrain":
    small&&b==="Chevrolet"&&/^EQUINOX\b/.test(s)?"equinox":"";
   const dieselBooks={"full":{"2020":"https://contentdelivery.ext.gm.com/content/dam/cope/en_us/public/pdf_assets/active/owners_manuals_browse/2020/20_MUL_3.0L_Duramax_Diesel_Engine_SUP_en_US_U_84458629B_2019SEP09_2P.pdf#page=59",
     "2021":"https://contentdelivery.ext.gm.com/content/dam/cope/en_us/public/pdf_assets/active/owners_manuals_browse/2021/21_MUL_Duramax_Diesel_3.0L_SUP_en_US_U_84557033C_2021FEB09_3P.pdf#page=45",
     "2022":"https://manuals.plus/m/904c92c6f76c7e292b53639b139385061a671168e3d2d71f5654b27a4c7d6381.pdf#page=43",
     "2023":"https://contentdelivery.ext.gm.com/content/dam/cope/en_us/public/pdf_assets/active/owners_manuals_browse/2023/23_MUL_Duramax_Diesel_3.0L_SUP_en_US_U_84883866B_2022OCT10_2P.pdf#page=41",
     "2024":"https://manuals.plus/m/d6a81b66c541638182c8682e651fdb0e32601d90a2a7e647950ab6cde594a5e0.pdf#page=42",
     "2025":"https://contentdelivery.ext.gm.com/bypass/gma-content-api/resources/sites/GMA/content/staging/MANUALS/9000/MA9245/en_US/2.0/25_MUL_Duramax_Diesel_3.0L_SUP_en_US_U_87855314B_2024OCT31_2P.pdf#page=42",
     "2026":"https://manuals.plus/m/d520f555e130e8e8934e5ea24ceac6e3dbc34952be4c33f00ed79fa711b1362b.pdf#page=42"},
    "escalade":{"2021":"https://www.cadillac.com/content/dam/cadillac/na/us/english/index/ownership/technology/supercruise/pdfs/2021-cadillac-escalade-owners-manual.pdf#page=438",
     "2022":"https://manuals.plus/m/b58eb93b34e089ccbbaecc3834fb30a805fab7f3f088ab79dd1cfd98af024394.pdf#page=45",
     "2023":"https://manuals.plus/m/4f92a7c0c573c7921f2d180854cb9c9bac34badf8fb44e173aec7965c8d5cbdb_optim.pdf#page=38",
     "2024":"https://contentdelivery.ext.gm.com/bypass/gma-content-api/resources/sites/GMA/content/staging/MANUALS/9000/MA9127/en_US/2.0/24_CAD_Duramax_Diesel_3.0L_SUP_en_US_U_85137421B_2024FEB16_2P.pdf#page=39"},
    "mid":{
     "2016":"https://www.carmanual.org/OwnersManual/chevrolet/2016-gmc-duramax-diesel-manual.pdf#page=118",
     "2017":"https://www.gmc.com/ownercenter/content/dam/gmownercenter/gmna/dynamic/manuals/2017/2017-duramax-diesel-owners-manual-supplement.pdf#page=126",
     "2018":"https://www.chevrolet.ca/en/ownercenter/content/dam/gmownercenter/gmna/GMCC/dynamic/2018/chevrolet/multi-model/en/18_MUL_Duramax_Diesel_SUP_U_en_US_23380346C_2018MAR29_3P.pdf#page=123",
     "2019":"https://contentdelivery.ext.gm.com/bypass/gma-content-api/resources/sites/GMA/content/staging/MANUALS/4000/MA4307/en_US/4.0/19_MUL_Duramax_Diesel_SUP_en_US_U_23400312C_2019JAN31_3P.pdf#page=120",
     "2020":"https://www.chevrolet.com/ownercenter/content/dam/gmownercenter/gmna/dynamic/manuals/2020/chevrolet/colorado/2020-2.8l-duramax-diesel-supplement.pdf#page=92",
     "2021":"https://www.chevrolet.com/ownercenter/content/dam/gmownercenter/gmna/dynamic/manuals/2021/chevrolet/multimodel/2021-2.8l-duramax-diesel-supplement.pdf#page=76"},
    "cruze":{"2014":"https://www.chevrolet.com/ownercenter/content/dam/gmownercenter/gmna/dynamic/manuals/2014/chevrolet/cruze/2014_chevrolet_cruze_owners.pdf#page=365",
     "2015":"https://cdn.dealereprocess.org/cdn/servicemanuals/chevrolet/2015-cruze.pdf#page=362",
     "2017":"https://www.chevrolet.ca/en/ownercenter/content/dam/gmownercenter/gmna/GMCC/dynamic/2017/chevrolet/cruze/en/2017_chevrolet_cruze_manual_en_ca.pdf#page=356",
     "2018":"https://www.chevrolet.com/ownercenter/content/dam/gmownercenter/gmna/dynamic/manuals/2018/Chevrolet/Cruze/2018-chevrolet-cruze-owners-manual.pdf#page=354",
     "2019":"https://cdn.dealereprocess.org/cdn/servicemanuals/chevrolet/2019-cruze.pdf#page=328"},
    "terrain":{"2018":"https://cdn.dealereprocess.org/cdn/servicemanuals/gmc/2018-terrain.pdf#page=354",
     "2019":"https://www.gmc.com/ownercenter/content/dam/gmownercenter/gmna/dynamic/manuals/2019/GMC/terrain/2019-gmc-terrain-denali-owners-manual.pdf#page=381"},
    "equinox":{"2018":"https://www.chevrolet.com/ownercenter/content/dam/gmownercenter/gmna/dynamic/manuals/2018/Chevrolet/Equinox/2018-chevrolet-equinox-owners-manual.pdf#page=376",
     "2019":"https://www.chevrolet.com/ownercenter/content/dam/gmownercenter/gmna/dynamic/manuals/2019/Chevrolet/equinox/2019-chevrolet-equinox-owners-manual.pdf#page=372"}};
   const book=dieselBooks[family]?.[y];
   if(book){
    const distance=(mi,km,months=0)=>[us?mi:km,months];
    const rules={oil:[0,12]};
    const baseOnly=(family==="escalade"&&y===2021)||(family==="cruze"&&[2015,2019].includes(y))||(family==="terrain"&&y===2018);
    if(!truck&&!pickup||family==="escalade"&&y===2021)rules.rotate=distance(7500,12000);
    if(!baseOnly){
     rules.fuelFilter=pickup?distance(37500,60000,24):distance(30000,48000,24);
     rules.cool=distance(150000,240000,truck&&y>=2023?72:60);
     if(!truck||y<2023)rules.beltCheck=distance(150000,240000,120);
     if(!truck)rules.air=distance(45000,72000,48);
     if(!truck&&!pickup)rules.cabin=distance(22500,36000,24);
     if(family==="equinox"||family==="terrain")rules.brakeFluid=[0,60];
     if(pickup)rules.timingBelt=distance(150000,240000);
     if(family==="cruze"&&y===2014){
      rules.timingBelt=distance(97500,156000,120);
      rules.brakeFluid=distance(150000,240000,120);
     }
    }
    if(family==="mid"&&y<=2019){
     const visit=distance(7500,12000);
     Object.assign(rules,{visit,coolantCheck:visit,airCheck:visit,fuelLines:visit,exhaust:visit});
     // The archived 2019 text loses column alignment for both filter rows.
     if(y===2019){delete rules.air;delete rules.fuelFilter}
    }
    if(family==="terrain"&&y===2018)rules.brakeFluid=[0,60];
    return found(rules,book,"specific","Selected diesel services for normal use. Change oil and filter when prompted or at least annually. Follow earlier fuel filter warnings. Dust, towing and long idling can shorten intervals. Rotate only if the tire layout allows it. Check the manual and any diesel supplement for the full schedule.|以下是柴油車一般行駛的部分保養項目。機油及濾芯按提示更換，最少每年一次。燃油濾芯提示若提早出現，請按提示處理。多塵、拖車及長時間怠速可縮短週期。輪胎配置許可才可對調。完整內容請查閱手冊及適用的柴油引擎補充說明。|以下是柴油车常规驾驶的部分保养项目。按提示更换机油和滤芯，至少每年一次。燃油滤芯提示若提前出现，请按提示处理。多尘、拖车和长时间怠速可缩短周期。轮胎配置允许时才可换位。完整内容请查阅手册及适用的柴油发动机补充说明。|일반 주행 기준의 디젤 차량 정비 항목 일부입니다. 알림이 뜨면 오일과 필터를 교환하고, 알림이 없어도 늦어도 1년에 한 번은 교환하세요. 연료 필터 경고가 먼저 뜨면 그에 따르세요. 먼지, 견인, 장시간 공회전으로 주기가 짧아질 수 있습니다. 타이어 배치상 허용되는 경우에만 위치를 바꾸세요. 전체 정비표는 사용 설명서와 디젤 보충 안내서를 확인하세요.");
   }
  }

  // North American Ford-family owner's manuals. Each entry has its own chart.
  if((us||ca)&&["Ford","Lincoln","Mercury"].includes(b)&&!/(?:POLICE|SPECIAL SERVICE|TAXI|LIVERY|SUPER DUTY|CNG|GTD|DARK HORSE SC)/.test(s)){
   const name=s.replace(/[^A-Z0-9]/g,"");
   const key=name.match(/^(?:MUSTANGMACHE|MUSTANG|F150LIGHTNING|F150|TRANSITCONNECT|T150|ESCAPE|EXPEDITION|EXPLORER|RANGER|FUSIONENERGI|FUSIONHYBRID|FUSION|FOCUSELECTRIC|FOCUS|FIESTA|BRONCOSPORT|BRONCO|ECOSPORT|FLEX|TAURUS|EDGE|MAVERICK|CMAX|MKZHYBRID|MKZ|MKT|MKS|MKX|MKC|NAVIGATOR|NAUTILUS|AVIATOR|CORSAIR|MARINER|E[1-3]50|SHELBYGT350|CONTINENTAL|GT)/)?.[0]?.replace(/^E[1-3]50/,"E-SERIES").replace("FUSIONENERGI","FUSIONHYBRID").replace("T150","TRANSIT");
   const source={
    "AVIATOR2020":["Ford_Content/Catalog/owner_information/2020-Lincoln-Aviator-Owners-Manual-version-3_om_EN-US_04_2020.pdf","ptbyi"],
    "AVIATOR2021":["Ford_Content/Catalog/owner_information/2021-Lincoln-Aviator-Gas-PHEV-Owners-Manual-version-1_om_EN-US_08_2020.pdf","ptbyi"],
    "AVIATOR2023":["Ford_Content/vdirsnet/OwnerManual/Home/Content?ProcUid=G2371897&Uid=G2371900&buildtype=web&countryCode=USA&div=l&languageCode=en&moidRef=G1612532&userMarket=USA&vFilteringEnabled=False&variantid=9002","pactbyo"],
    "AVIATOR2024":["Ford_Content/vdirsnet/OwnerManual/Home/Content?ProcUid=G2371897&Uid=G2371900&buildtype=web&countryCode=USA&div=l&languageCode=en&moidRef=G1612532&userMarket=USA&vFilteringEnabled=False&variantid=10080","pactbyo"],
    "BRONCO2023":["Ford_Content/vdirsnet/OwnerManual/Home/Content?ProcUid=G2144555&Uid=G2115095&buildtype=web&countryCode=USA&div=f&languageCode=en&moidRef=G1612532&userMarket=usa&vFilteringEnabled=False&variantid=9196","pactbyo"],
    "BRONCO2024":["Ford_Content/vdirsnet/OwnerManual/Home/Content?ProcUid=G2426436&Uid=G2426435&buildtype=webhttps%3A%2F%2Fwww.fordservicecontent.com%2FFord_Content%2Fvdirsnet%2FOwnerManual%2FHome%2FContent%3Fvariantid%3D9666&countryCode=USA&div=f&languageCode=en&moidRef=G1450382&userMarket=USA&vFilteringEnabled=False&variantid=9666","pactbyo"],
    "BRONCOSPORT2023":["Ford_Content/vdirsnet/OwnerManual/Home/Content?ProcUid=G2327279&Uid=G2327278&buildtype=web%2F1000&countryCode=USA&div=f&languageCode=en&moidRef=G1612532&userMarket=USA&vFilteringEnabled=False&variantid=9156","pactby"],
    "BRONCOSPORT2027":["Ford_Content/vdirsnet/OwnerManual/Home/Content?ProcUid=G2426440&Uid=G2426682&buildtype=web&countryCode=USA&div=f&languageCode=en&moidRef=G1450382&userMarket=USA&vFilteringEnabled=False&variantid=11306","pactbvo"],
    "CMAX2014":["Ford_Content/Catalog/owner_information/2014-CMAX-Owner-Manual-version-1_OM_EN_11_2013.pdf","pactxoh"],
    "CMAX2015":["Ford_Content/Catalog/owner_information/2015-C-Max-Hybrid-Energi-Owners-Manual-version-1_om_EN-US_08_2014.pdf","pactxoh"],
    "CMAX2016":["Ford_Content/Catalog/owner_information/2016-C-Max-Hybrid-Energi-Owners-Manual-version-1_om_EN-US_08_2015.pdf","pactxh"],
    "CMAX2017":["Ford_Content/Catalog/owner_information/2017-Ford-C-Max-Hybrid-C-Max-Energi-Owners-Manual-version-2_om_EN-US_04_2017.pdf","pactxh"],
    "CMAX2018":["Ford_Content/Catalog/owner_information/2018-Ford-C-Max-Hybrid-Owners-Manual-version-2_om_EN-US-EN-CA_01_2018.pdf","pactxh"],
    "CORSAIR2021":["Ford_Content/Catalog/owner_information/2021-Lincoln-Corsair-Owners-Manual-version-1_om_EN-US_08_2020.pdf","pactbvo"],
    "CORSAIR2022":["Ford_Content/Catalog/owner_information/2022-Lincoln-Corsair-Owners-EnUSA_1.pdf","pactbvo"],
    "CORSAIR2023":["Ford_Content/vdirsnet/OwnerManual/Home/Content?ProcUid=G2037561&Uid=G1990261&buildtype=web&countryCode=USA&div=l&languageCode=en&userMarket=CAN&vFilteringEnabled=False&variantid=9006","pactbvo"],
    "CORSAIR2024":["Ford_Content/vdirsnet/OwnerManual/Home/Content?ProcUid=G2426440&Uid=G2426957&buildtype=web&countryCode=USA&div=l&languageCode=en&moidRef=G1450382&userMarket=USA&vFilteringEnabled=False&variantid=9725","pactbvo"],
    "CORSAIR2027":["Ford_Content/vdirsnet/OwnerManual/Home/Content?ProcUid=G2426440&Uid=G2426957&buildtype=web&countryCode=USA&div=l&languageCode=en&moidRef=G1450382&userMarket=USA&vFilteringEnabled=False&variantid=11273","pactbvo"],
    "E-SERIES2011":["Ford_Content/catalog/owner_guides/11ecoog1e.pdf","g"],
    "E-SERIES2012":["Ford_Content/catalog/owner_guides/12ecoog1e.pdf","g"],
    "E-SERIES2013":["Ford_Content/catalog/owner_guides/13ecoom3e.pdf","g"],
    "E-SERIES2014":["ford_content/catalog/owner_information/2014-eseries-owner-manual-version-2_en-us_10_2013.pdf","g"],
    "ESCAPE2014":["Ford_Content/Catalog/owner_information/2014-Escape-Owner-Manual-version-3_OM_EN-US_11_2013.pdf","pactxo"],
    "ESCAPE2017":["Ford_Content/Catalog/owner_information/2017-Ford-Escape-Owners-Manual-version-3_om_EN-US_EN-CA_12_2016.pdf","pactxo"],
    "ESCAPE2019":["Ford_Content/Catalog/owner_information/2019-Ford-Escape-Owners-Manual-version-2_OM_EN-US_03_2019.pdf","pactxo"],
    "ESCAPE2022":["Ford_Content/Catalog/owner_information/2022-Ford-Escape-Owners-Manual-version-1_om_EN-USA_09.2-2021.pdf","pactbyo"],
    "ESCAPE2025":["Ford_Content/vdirsnet/OwnerManual/Home/Content?ProcUid=G2037562&Uid=G1995755&buildtype=web&countryCode=USA&div=f&languageCode=en&moidRef=G1612532&userMarket=USA&vFilteringEnabled=False&variantid=10278","pactbyo"],
    "ESCAPE2026":["Ford_Content/vdirsnet/OwnerManual/Home/Content?ProcUid=G2037562&Uid=G1995755&buildtype=web&countryCode=USA&div=f&languageCode=en&moidRef=G1612532&userMarket=USA&vFilteringEnabled=False&variantid=11123","pactbyo"],
    "EXPEDITION2015":["Ford_Content/Catalog/owner_information/2015-Expedition-Owners-Manual-version-1_om_EN-US_07_2014.pdf","ptxo"],
    "EXPEDITION2016":["Ford_Content/Catalog/owner_information/2016-Expedition-Owners-Manual-version-1_om_EN-US_06_2015.pdf","patxo"],
    "EXPEDITION2023":["Ford_Content/vdirsnet/OwnerManual/Home/Content?ProcUid=G2215957&Uid=G2215956&buildtype=web&countryCode=USA&div=f&languageCode=en&moidRef=G1612532&userMarket=usa&vFilteringEnabled=False&variantid=9222","pactbvo"],
    "EXPLORER2020":["Ford_Content/Catalog/owner_information/2020-Ford-Explorer-Gas-Hev-Owners-Manual-version-3_om_EN-US_03_2020.pdf","ptbyi"],
    "EXPLORER2021":["Ford_Content/Catalog/owner_information/2021-Ford-Explorer-Gas-HEV-Owners-Manual-version-2_om_EN-US_01_2021.pdf","pactby"],
    "EXPLORER2025":["Ford_Content/vdirsnet/OwnerManual/Home/Content?ProcUid=G2425606&Uid=G2425605&buildtype=web&countryCode=USA&div=f&languageCode=en&moidRef=G1450382&userMarket=USA&vFilteringEnabled=False&variantid=9454","pactbyo"],
    "F1502011":["Ford_Content/catalog/owner_guides/11f12og3e.pdf","g"],
    "F1502012":["Ford_Content/catalog/owner_guides/12f12og2e.pdf","g"],
    "F1502013":["ford_content/catalog/owner_guides/13f12om3e.pdf","g"],
    "F1502014":["Ford_Content/catalog/owner_information/2014-Ford-Ford-F-150-Owners-Manual-version-3_om_EN-US_03_2014.pdf","g"],
    "F1502015":["Ford_Content/Catalog/owner_information/2015-F-150-Owners-Manual-version-1_om_EN-US_09_2014.pdf","pxota"],
    "F1502017":["Ford_Content/Catalog/owner_information/2017-Ford-F-150-Owners-Manual-version-2_om_EN-US-EN-CA_12_2016.pdf","pacxot"],
    "F1502018":["Ford_Content/Catalog/owner_information/2018-Ford-F-150-Owners-Manual_version-3_om_EN-US_EN-CA_01_2018_V3.pdf","pat"],
    "F1502019":["Ford_Content/Catalog/owner_information/2019-Ford-F-150-Owners-Manual-version-1_om-EN-US_09_2018.pdf","pat"],
    "F1502020":["Ford_Content/Catalog/owner_information/2020-Ford-F-150-Owners-Manual-version-1_om-EN-US_08_2019.pdf","pacyt"],
    "F1502021":["Ford_Content/vdirsnet/OwnerManual/Home/Content?ProcUid=G2066316&Uid=G2066306&buildtype=web&countryCode=USA&div=f&languageCode=en&userMarket=usa&vFilteringEnabled=False&variantid=8579","pactbyo"],
    "F1502022":["Ford_Content/vdirsnet/OwnerManual/Home/Content?ProcUid=G2304758&Uid=G2304757&buildtype=web%2F1000&countryCode=USA&div=f&languageCode=en&moidRef=G1612532&userMarket=USA&vFilteringEnabled=False&variantid=8665","pactbvo"],
    "F1502023":["Ford_Content/vdirsnet/OwnerManual/Home/Content?ProcUid=G2304758&Uid=G2304757&buildtype=web&countryCode=USA&div=f&languageCode=en&moidRef=G1612532&userMarket=USA&vFilteringEnabled=False&variantid=9043","pactbvo"],
    "F1502024":["Ford_Content/vdirsnet/OwnerManual/Home/Content?ProcUid=G2304758&Uid=G2304757&buildtype=web&countryCode=USA&div=f&languageCode=en&moidRef=G1612532&userMarket=CAN&vFilteringEnabled=False&variantid=9538","pactbvo"],
    "F1502025":["Ford_Content/vdirsnet/OwnerManual/Home/Content?ProcUid=G2426200&Uid=G2426199&buildtype=web&countryCode=USA&div=f&languageCode=en&moidRef=G1450382&userMarket=can&vFilteringEnabled=False&variantid=10163","pactbvo"],
    "F1502026":["Ford_Content/vdirsnet/OwnerManual/Home/Content?ProcUid=G2426200&Uid=G2426199&buildtype=web&countryCode=USA&div=f&languageCode=en&moidRef=G1450382&userMarket=usa&vFilteringEnabled=False&variantid=10802","pactbvo"],
    "F150LIGHTNING2024":["Ford_Content/vdirsnet/OwnerManual/Home/Content?ProcUid=G2080363&Uid=G2080358&buildtype=web&countryCode=USA&div=f&languageCode=en&userMarket=usa&vFilteringEnabled=False&variantid=9540","ebc"],
    "F150LIGHTNING2025":["Ford_Content/vdirsnet/OwnerManual/Home/Content?ProcUid=G2080363&Uid=G2080358&buildtype=web&countryCode=USA&div=f&languageCode=en&userMarket=usa&vFilteringEnabled=False&variantid=10166","ebc"],
    "FIESTA2014":["Ford_Content/catalog/owner_information/2014-Fiesta-Owners-Manual-Third-Print_om_en-us_10_2013.pdf","pacxo"],
    "FIESTA2015":["ford_content/catalog/owner_information/2015-fiesta-owners-manual-version-2_om_en-us_09_2014.pdf","pacxo"],
    "FIESTA2016":["Ford_Content/Catalog/owner_information/2016-Fiesta-Owners-Manual-version-1_om_EN-US_05_2015.pdf","pacxo"],
    "FIESTA2017":["Ford_Content/Catalog/owner_information/2017-Ford-Fiesta-Owners-Manual-version-1_om_EN-US-EN-CA_10_2016.pdf","pacxo"],
    "FIESTA2018":["Ford_Content/Catalog/owner_information/2018-Ford-Fiesta-Owners-Manual-version-2_om_EN-US_06_2018.pdf","pacxo"],
    "FIESTA2019":["Ford_Content/Catalog/owner_information/2019-Ford-Fiesta-Owner-Manual-version-2_om_EN-US_02_2019.pdf","pacxo"],
    "FLEX2017":["Ford_Content/Catalog/owner_information/2017-Ford-Flex-Owners-Manual-version-1_om_EN-US_EN-CA_09_2016.pdf","pactxo"],
    "FOCUS2016":["Ford_Content/Catalog/owner_information/2016-Focus-Owners-Manual-version-1_om_EN-US_08_2015.pdf","pactxo"],
    "FOCUS2017":["Ford_Content/Catalog/owner_information/2017-Ford-Focus-Owners-Manual-version-1_om_EN-US_EN-CA_10_2016.pdf","pactxo"],
    "FOCUS2018":["Ford_Content/Catalog/owner_information/2018-Ford-Focus-Owner-Manual-version-1_om_EN-US_09_2017.pdf","pactxo"],
    "FOCUSELECTRIC2012":["Ford_Content/catalog/owner_guides/12fevog1e.pdf","ec"],
    "FOCUSELECTRIC2014":["Ford_Content/catalog/owner_guides/14fevom1e.pdf","ec"],
    "FOCUSELECTRIC2015":["Ford_Content/Catalog/owner_information/2015-Focus-Electric-Owners-Manual-version-1_om_EN-US_11_2014.pdf","ec"],
    "FOCUSELECTRIC2016":["Ford_Content/Catalog/owner_information/2016-Focus-Electric-Owner-Manual-version-1_om_EN-US_08_2015.pdf","ec"],
    "FOCUSELECTRIC2017":["Ford_Content/Catalog/owner_information/2017-Ford-Focus-Electric-Owners-Manual-version-1_EN-US_10_2016.pdf","ec"],
    "FUSION2018":["Ford_Content/Catalog/owner_information/2018-Ford-Fusion-Owners-manual-version-2_om_EN-US-EN-CA_01_2018.pdf","pactxo"],
    "FUSIONHYBRID2013":["Ford_Content/catalog/owner_guides/13fhyom3e.pdf","pactxoh"],
    "FUSIONHYBRID2015":["Ford_Content/Catalog/owner_information/2015-Fusion-Hybrid-Energi-Owners-Manual-version-1_om_EN-US_05_2014.pdf","pactxoh"],
    "FUSIONHYBRID2016":["Ford_Content/Catalog/owner_information/2016-Fusion-Hybrid-Energi-Owners-Manual-version-2_om_EN-US_11_2015.pdf","pactxh"],
    "FUSIONHYBRID2017":["Ford_Content/Catalog/owner_information/2017-Fusion-Hybrid-Owner-Manual-version-3_OM_EN-US_02_2017.pdf","pactxh"],
    "FUSIONHYBRID2018":["Ford_Content/Catalog/owner_information/2018-Ford-Fusion-Hybrid-Owners-Manual-version-1_om_EN-US_06_2017.pdf","pactxoh"],
    "FUSIONHYBRID2019":["Ford_Content/Catalog/owner_information/2019-Ford-Fusion-Hybrid-Energi-Owners-Manual-version-1_om-EN-US_06_2018.pdf","pactxoh"],
    "GT2017":["Ford_Content/Catalog/owner_information/2017-Ford-GT-Owners-Manual-version-1_om_EN-US_10_2016.pdf","z"],
    "GT2019":["Ford_Content/Catalog/owner_information/2019-Ford-GT-Owners-Manual-version-1_om_EN-US_11_2018.pdf","z"],
    "GT2020":["Ford_Content/Catalog/owner_information/2020-Ford-GT-Owners-Manual-version-1_om_EN-US_08_2019.pdf","z"],
    "GT2021":["Ford_Content/Catalog/owner_information/2021-Ford-GT-Owners-Manual-version-1_om_EN-US_11_2020.pdf","z"],
    "GT2022":["Ford_Content/Catalog/owner_information/2022-Ford-GT-Owners-Manual-version-1_om_EN-US_12_2021.pdf","z"],
    "MARINER2011":["Ford_Content/catalog/owner_guides/11mhyog2e.pdf","pacxo"],
    "MAVERICK2022":["Ford_Content/Catalog/owner_information/2022-Ford-Maverick-P758-Owners-Manual-version-1_om_EN-US_07_2021.pdf","pactbyo"],
    "MAVERICK2023":["Ford_Content/vdirsnet/OwnerManual/Home/Content?ProcUid=G2327279&Uid=G2329664&buildtype=web&countryCode=USA&div=f&languageCode=en&moidRef=G1612532&userMarket=USA&vFilteringEnabled=True&variantid=9218","pactby"],
    "MAVERICK2024":["Ford_Content/vdirsnet/OwnerManual/Home/Content?ProcUid=G2426440&Uid=G2426958&buildtype=web&countryCode=USA&div=f&languageCode=en&moidRef=G1450382&userMarket=USA&vFilteringEnabled=False&variantid=9734","pactbvo"],
    "MAVERICK2026":["Ford_Content/vdirsnet/OwnerManual/Home/Content?ProcUid=G2426440&Uid=G2426958&buildtype=web&countryCode=USA&div=f&languageCode=en&moidRef=G1450382&userMarket=CAN&vFilteringEnabled=False&variantid=10811","pactbvo"],
    "MKC2016":["Ford_Content/Catalog/owner_information/2016-MKC-Owners-Manual-version-1_om_EN-US_05_2015.pdf","pactxo"],
    "MKS2015":["Ford_Content/catalog/owner_information/2015-MKS-Owners-Manual-version-1_om_EN-US_09_2014.pdf","pactxo"],
    "MKS2016":["Ford_Content/Catalog/owner_information/2016-Lincoln-MKS-Owner-Manual-version-1_om_EN-US_11_2015.pdf","pactxo"],
    "MKT2016":["Ford_Content/Catalog/owner_information/2016-Lincoln-MKT-Owners-Manual-version-1_om_EN-US_10_2015.pdf","pactxo"],
    "MKT2017":["Ford_Content/Catalog/owner_information/2017-Lincoln-MKT-Owners-Manual-version-1_om_EN-US_EN-CA_09_2016.pdf","pactxo"],
    "MKT2018":["Ford_Content/Catalog/owner_information/2018-Lincoln-MKT-Owner-Manual-version-1_om_EN-US_05_2017.pdf","pacto"],
    "MKT2019":["Ford_Content/Catalog/owner_information/2019-Lincoln-MKT-Owners-Manual-version-2_om_EN-US-EN-CA_07_2018.pdf","pactxo"],
    "MKX2015":["Ford_Content/Catalog/owner_information/2015-Lincoln-MKX-Owners-Manual-version-1_om_EN-US_06_2014.pdf","actxo"],
    "MKZ2016":["Ford_Content/Catalog/owner_information/2016-MKZ-Owners-Manual-version-2_om_EN-US_10_2015.pdf","pactxo"],
    "MKZ2017":["Ford_Content/Catalog/owner_information/2017-Lincoln-MKZ-Owners-Manual-version-3_om_EN-US_12_2016.pdf","pacto"],
    "MKZ2018":["Ford_Content/Catalog/owner_information/2018-Lincoln-MKZ-Owners-Manual-version-2_om_EN-US_03_2018.pdf","pactxo"],
    "MKZ2019":["Ford_Content/Catalog/owner_information/2019-Lincoln-MKZ-Owners-Manual-version-1_om_EN-US_06_2018.pdf","pactxo"],
    "MKZ2020":["Ford_Content/Catalog/owner_information/2020_Lincoln_MKZ_Owners_Manual_version_2_om_EN-US_11_2019.pdf","pacty"],
    "MKZHYBRID2013":["Ford_Content/vdirsnet/OwnerManual/Home/Content?ProcUid=G1548310&Uid=G1547078&buildtype=web&countryCode=USA&div=l&languageCode=en&moidRef=G1450382&userMarket=USA&vFilteringEnabled=False&variantid=2696","pactxo"],
    "MKZHYBRID2014":["Ford_Content/Catalog/owner_information/2014-MKZHybr-Owner-Manual-version-2_OM_EN_.pdf","pactxo"],
    "MKZHYBRID2015":["Ford_Content/Catalog/owner_information/2015-MKZ-Hybrid-Owners-Manual-version-1_om_EN-US_05_2014.pdf","pactxo"],
    "MKZHYBRID2016":["Ford_Content/Catalog/owner_information/2016-Lincoln-MKZ-Hybrid-Owners-Manual-version-2_om_EN-US_11_2015.pdf","pactxo"],
    "MKZHYBRID2017":["Ford_Content/Catalog/owner_information/2017-MKZ-Hybrid-Owners-Manual-version-1_om_EN-US_03_2016.pdf","pactxo"],
    "MKZHYBRID2018":["Ford_Content/Catalog/owner_information/2018-Lincoln-MKZ-Hybrid-Owner-Manual-version-1_om_EN_07_2017.pdf","pacto"],
    "MKZHYBRID2019":["Ford_Content/Catalog/owner_information/2019-Lincoln-MKZ-Hybrid-Owners-Manual-version-1_om-EN-US_06_2018.pdf","pacto"],
    "MKZHYBRID2020":["Ford_Content/Catalog/owner_information/2020-Lincoln-MKZ-Hybrid-Owners-Manual-version-2_om_EN-US_11_2019.pdf","pactbyo"],
    "MUSTANG2022":["Ford_Content/Catalog/owner_information/2022-Ford-Mustang-Mach-1-Supplement-version-1_su_EN-US_11_2021.pdf","pacbvo"],
    "MUSTANG2024":["Ford_Content/vdirsnet/OwnerManual/Home/Content?ProcUid=G2176004&Uid=G2271691&buildtype=web&countryCode=USA&div=f&languageCode=en&userMarket=USA&vFilteringEnabled=False&variantid=9122","pactbvo"],
    "MUSTANG2025":["Ford_Content/vdirsnet/OwnerManual/Home/Content?ProcUid=G2426962&Uid=G2426961&buildtype=web&countryCode=USA&div=f&languageCode=en&moidRef=G1450382&userMarket=usa&vFilteringEnabled=False&variantid=10112","pactbvo"],
    "MUSTANG2026":["Ford_Content/Catalog/owner_information/2026-Mustang-OM-enUSA-V2.pdf","pac"],
    "MUSTANGMACHE2024":["Ford_Content/vdirsnet/OwnerManual/Home/Content?ProcUid=G2080363&Uid=G2080358&buildtype=web&countryCode=USA&div=f&languageCode=en&userMarket=usa&vFilteringEnabled=False&variantid=9547","ebc"],
    "MUSTANGMACHE2025":["Ford_Content/vdirsnet/OwnerManual/Home/Content?ProcUid=G2427264&Uid=G2427263&buildtype=web&countryCode=USA&div=f&languageCode=en&moidRef=G1450382&userMarket=CAN&vFilteringEnabled=False&variantid=10234","ebc"],
    "MUSTANGMACHE2026":["Ford_Content/vdirsnet/OwnerManual/Home/Content?ProcUid=G2427264&Uid=G2427263&buildtype=web&countryCode=USA&div=f&languageCode=en&moidRef=G1450382&userMarket=USA&vFilteringEnabled=False&variantid=10824","ebc"],
    "NAUTILUS2025":["Ford_Content/vdirsnet/OwnerManual/Home/Content?ProcUid=G2426440&Uid=G2426439&buildtype=web&countryCode=USA&div=l&languageCode=en&moidRef=G1450382&userMarket=CAN&vFilteringEnabled=False&variantid=10313","pactbvo"],
    "NAUTILUS2027":["Ford_Content/vdirsnet/OwnerManual/Home/Content?ProcUid=G2426440&Uid=G2426439&buildtype=web&countryCode=USA&div=l&languageCode=en&moidRef=G1450382&userMarket=CAN&vFilteringEnabled=False&variantid=11272","pactbvo"],
    "NAVIGATOR2016":["Ford_Content/Catalog/owner_information/2016-Navigator-Owners-Manual-version-1_om_EN-US_06_2015.pdf","patxo"],
    "RANGER2011":["Ford_Content/catalog/owner_guides/11ranog2e.pdf","g"],
    "RANGER2019":["Ford_Content/Catalog/owner_information/2019-Ford-Ranger-Owners-Manual-version-1_om_EN-US_10_2018.pdf","pacxo"],
    "RANGER2021":["Ford_Content/Catalog/owner_information/2021-Ford-Ranger-Owners-Manual-version-1_om_EN-US_10_2020.pdf","pacvo"],
    "RANGER2025":["Ford_Content/vdirsnet/OwnerManual/Home/Content?ProcUid=G2426964&Uid=G2426963&buildtype=web&countryCode=USA&div=f&languageCode=en&moidRef=G1450382&userMarket=usa&vFilteringEnabled=False&variantid=10332","pactbvo"],
    "SHELBYGT3502017":["Ford_Content/Catalog/owner_information/2017-Ford-Mustang-GT350-Supplement-version-3_su_EN-US_03_2017.pdf","pacxo"],
    "TAURUS2018":["Ford_Content/vdirsnet/OwnerManual/Home/Content?ProcUid=G1847434&Uid=G1862783&buildtype=web&countryCode=USA&div=f&languageCode=en&moidRef=G1612532&userMarket=CAN&vFilteringEnabled=False&variantid=4769","paco"],
    "TRANSIT2015":["Ford_Content/Catalog/owner_information/2015-Transit-Owners-Manual-version-3_om_EN-US_10_2014.pdf","px"],
    "TRANSIT2016":["Ford_Content/Catalog/owner_information/2016-Transit-Owners-Manual-version-2_om_EN-US_12_2015.pdf","px"],
    "TRANSIT2018":["Ford_Content/Catalog/owner_information/2018-Ford-Transit-Owners-Manual-verison-3_om_EN-US-EN-CA_05_2018.pdf","pxo"],
    "TRANSIT2019":["Ford_Content/Catalog/owner_information/2019-Ford-Transit-Owners-Manual-version-2_om_EN-US_01_2019.pdf","pxo"],
    "TRANSIT2020":["Ford_Content/Catalog/owner_information/2020-Ford-Transit-Owners-Manual-version-1_om_EN-US_09_2019.pdf","pcbo"],
    "TRANSIT2021":["Ford_Content/Catalog/owner_information/2021-Ford-Transit-Owners-Manual-version-1_om_EN_12_2020.pdf","pacbo"],
    "TRANSITCONNECT2014":["Ford_Content/Catalog/owner_information/2014-Transit-Connect-Owners-Manual-version-2_om_EN-US_03_2014.pdf","pactxo"],
    "TRANSITCONNECT2015":["Ford_Content/Catalog/owner_information/2015-Transit-Connect-Owners-Manual-version-1_om_EN-US_08_2014.pdf","pactxo"],
    "TRANSITCONNECT2016":["Ford_Content/Catalog/owner_information/2016-Transit-Connect-Owners-Manual-version-1_om_EN-US_06_2015.pdf","pactxo"]
   }[key+y];
   if(source&&kind!=="FCEV"&&(!ev||source[1].includes("e"))&&(kind!=="Diesel"||key==="F150"&&y>=2018&&y<=2021)){
    const [file,flags]=source,has=x=>flags.includes(x),mi=(a,z,m=0)=>[us?a:z,m],q={};
    const phev=kind==="PHEV"||/ENERGI/.test(s),hybrid=phev||kind==="HEV"||/HYBRID|HEV/.test(s);
    const sport=/RAPTOR|DARK HORSE|FOCUS (?:ST|RS)|FIESTA ST/.test(s);
    if(has("g")&&(key!=="F150"||/^6\.2 L/.test(engine))){
     q.oil=mi(7500,12000,6);
     q.plug=y===2011?mi(105000,168000):mi(97500,156000);
     q.air=mi(30000,48000);
     if(key!=="E-SERIES"||y!==2011)q.cool=[us?105000:168000,72,us?45000:72000,36];
     if(key==="E-SERIES"&&/^A/.test(r.gear)){
      if(/4/.test(r.gear))q.at=mi(150000,240000);
      if(/5/.test(r.gear))q.at=mi(60000,96000);
     }
    }else if(has("z")){
     q.cabin=mi(10000,16000,24);
     q.air=y===2017?mi(15000,24000,36):mi(10000,16000,36);
     q.plug=mi(45000,72000);
     q.brakeFluid=y>=2020?[0,36]:mi(10000,16000,24);
    }else if(has("e")&&ev){
     q.cabin=mi(20000,32000);
     q.visit=q.rotate=mi(10000,16000,12);
     if(has("b"))q.brakeFluid=[0,36];
    }else if(!has("g")&&!has("e")){
     if(has("c"))q.cabin=mi(20000,32000);
     if(has("a"))q.air=mi(30000,48000);
     if(has("b"))q.brakeFluid=[0,36];
     if(has("i")){q.cabin=mi(20000,32186);q.air=mi(30000,48280)}
     if(!sport&&kind!=="Diesel"){
      if(has("o")&&!phev)q.oil=hybrid&&y>=2020?[0,12]:mi(10000,16000,12);
      if(has("h")&&phev)q.oil=mi(20000,32000,24);
      if(has("p"))q.plug=mi(100000,160000);
      if(has("x"))q.cool=[us?100000:160000,72,us?50000:80000,36];
      if(has("v")||has("y"))q.cool=[us?200000:has("v")?320000:322000,120,us?100000:160000,60];
     }
     if(has("t")&&!sport&&/^A(?:[SM]?\d|utomatic)/i.test(r.gear))q.at=mi(150000,240000);
    }
    if(Object.keys(q).length)return found(q,"https://www.fordservicecontent.com/"+file,q.oil&&!has("g")?"monitor":"specific","Selected normal-use items. Follow earlier dashboard reminders and the supplement for your engine or performance model. Equipment, towing, long idling, track use and dusty roads can change these limits.|以下只列一般使用的部分項目。請依照較早出現的儀錶提示和引擎或性能版補充手冊。裝備、拖車、長時間怠速、賽道或多塵路況可能影響週期。|以下只列一般使用的部分项目。请依照较早出现的仪表提示和发动机或性能版补充手册。装备、拖车、长时间怠速、赛道或多尘路况可能影响周期。|일반 주행 기준의 일부 항목입니다. 계기판에 먼저 뜨는 알림과 해당 엔진 또는 고성능 모델의 보충 안내서를 따르세요. 장비, 견인, 장시간 공회전, 서킷 주행, 먼지 많은 도로에 따라 정비 기한이 달라질 수 있습니다.");
   }
  }
  // Chrysler Group 2005–10. Key the owner's book to the body and powertrain.
  // Oil change limits are distinct from the more frequent schedule for severe duty.
  if((ca||us)&&y>=2005&&y<=2010&&["Chrysler","Dodge","Jeep"].includes(b)){
    const cc=parseFloat(engine),conv=s.includes("CONVERTIBLE");
    let key="";
    if(b==="Chrysler"){
      if(s.startsWith("300"))key=cc===6.1?"300_SRT":"300";
      else if(s.startsWith("PT "))key=conv?"PT_Cruiser_Convertible":"PT_Cruiser";
      else if(s.startsWith("SEBRING")&&!(us&&y===2005&&s==="SEBRING")&&cc!==3)key=conv?"Sebring_Convertible":"Sebring_Sedan";
      else if(s.startsWith("CROSSFIRE")&&!/SRT|SUPERCHARG/.test(s+" "+engine.toUpperCase()))key="Crossfire";
      else if(/^(TOWN|VOYAGER\/TOWN)/.test(s))key="Town_Country";
      else if(s.startsWith("ASPEN"))key=kind==="HEV"?"Aspen_Hybrid":"Aspen";
      else if(s.startsWith("PACIFICA"))key="Pacifica";
    }else if(b==="Dodge"){
      if(/^(GRAND )?CARAVAN/.test(s))key=y>=2008?"Grand_Caravan":"Caravan";
      else if(s.startsWith("RAM "))key=cc===8.3?"Ram_SRT10":s.startsWith("RAM 1500")?"1500":"";
      else if(s.startsWith("STRATUS")&&!(y===2005&&s==="STRATUS")&&cc!==3)key="Stratus_Sedan";
      else if(/^(NEON|SX 2\.0)/.test(s)&&cc===2)key="Neon";
      else if(/^(DAKOTA|DURANGO|MAGNUM|CHARGER|CHALLENGER|CALIBER|NITRO|AVENGER|JOURNEY|VIPER)\b/.test(s)){
        key=s[0]+s.split(" ")[0].slice(1).toLowerCase();
        if(cc===6.1||key==="Caliber"&&/SRT|TURBO/.test(s+" "+engine.toUpperCase()))key+="_SRT";
      }
    }else{
      if(/^GRAND CHEROKEE\b/.test(s))key=cc===6.1?"Grand_Cherokee_SRT":"Grand_Cherokee";
      else if(s.startsWith("LIBERTY"))key="Liberty";
      else if(/^(TJ|WRANGLER)\b/.test(s))key="Wrangler";
      else if(/^(COMPASS|PATRIOT|COMMANDER)\b/.test(s))key=s[0]+s.split(" ")[0].slice(1).toLowerCase();
      if(kind==="Diesel")key+="_Diesel";
    }
    if(kind&&!key.endsWith("_Diesel")&&key!=="Aspen_Hybrid")return;
    const book=({
 "300": {
  "2005": "https://vehicleinfo.mopar.com/assets/publications/en-us/Chrysler/2005/300/1753.pdf",
  "2006": "https://vehicleinfo.mopar.com/assets/publications/en-us/Chrysler/2006/300/848.pdf",
  "2007": "https://vehicleinfo.mopar.com/assets/publications/en-us/Chrysler/2007/300/817.pdf",
  "2008": "https://vehicleinfo.mopar.com/assets/publications/en-us/Chrysler/2008/300/776.pdf",
  "2009": "https://vehicleinfo.mopar.com/assets/publications/en-us/Chrysler/2009/300/747.pdf",
  "2010": "https://vehicleinfo.mopar.com/assets/publications/en-us/Chrysler/2010/300/896.pdf"
 },
 "1500": {
  "2005": "https://www.manualowl.com/am/Dodge/2005-Ram%201500%20Pickup/Manual/4892?page=409",
  "2006": "https://www.carmanualsonline.info/dodge-ram-1500-gas-2006-3-g-owners-manual/49/",
  "2007": "https://vehicleinfo.mopar.com/assets/publications/en-us/Ram/2007/1500/838.pdf",
  "2008": "https://manuals.plus/m/883a100f2825a59ec1dec3c60f5492e891dea90124edc12381a2e178da2bf0ff"
 },
 "PT_Cruiser_Convertible": {
  "2005": "https://vehicleinfo.mopar.com/assets/publications/en-us/Chrysler/2005/PT_Cruiser_Convertible/1604.pdf",
  "2006": "https://manualzz.com/doc/3080202/chrysler-pt-cruiser-convertible-vehicle-manuel-d-utilisation",
  "2007": "https://www.notice-facile.com/en/manual/921972/chrysler%2Bpt-cruiser-convertible-2007",
  "2008": "https://manuals.plus/m/7edf861dbd143e3aebb99cab400bfb4ba0d16fd476324ca88c9f174af8c14063"
 },
 "PT_Cruiser": {
  "2005": "https://www.carmanualsonline.info/chrysler-pt-cruiser-2005-1-g-owners-manual/26",
  "2006": "https://manualzz.com/doc/22927832/chrysler-pt-cruiser-2006-owner-s-manual",
  "2007": "https://www.notice-facile.com/en/manual/2753819/chrysler%2Bpt-cruiser-2007",
  "2008": "https://vehicleinfo.mopar.com/assets/publications/en-us/Chrysler/2008/PT_Cruiser/781.pdf",
  "2009": "https://vehicleinfo.mopar.com/assets/publications/en-us/Chrysler/2009/PT_Cruiser/750.pdf",
  "2010": "https://vehicleinfo.mopar.com/assets/publications/en-us/Chrysler/2010/PT_Cruiser/720.pdf"
 },
 "Pacifica": {
  "2005": "https://vehicleinfo.mopar.com/assets/publications/en-us/Chrysler/2005/Pacifica/1606.pdf",
  "2006": "https://vehicleinfo.mopar.com/assets/publications/en-us/Chrysler/2006/Pacifica/845.pdf",
  "2007": "https://vehicleinfo.mopar.com/assets/publications/en-us/Chrysler/2007/Pacifica/1577.pdf",
  "2008": "https://www.notice-facile.com/en/manual/843510/chrysler%2Bpacifica-2008"
 },
 "Sebring_Sedan": {
  "2005": "https://vehicleinfo.mopar.com/assets/publications/en-us/Chrysler/2005/Sebring_Sedan/1601.pdf",
  "2006": "https://vehicleinfo.mopar.com/assets/publications/en-us/Chrysler/2006/Sebring_Sedan/847.pdf",
  "2007": "https://vehicleinfo.mopar.com/assets/publications/en-us/Chrysler/2007/Sebring_Sedan/816.pdf",
  "2008": "https://www.notice-facile.com/en/manual/2754834/chrysler%2Bsebring-2008",
  "2009": "https://manuals.plus/m/228d8a42c40990982dd26c7b839035a9a7c6eabe4f2ea8a4e5587f9d4b3e36e9",
  "2010": "https://www.notice-facile.com/en/manual/2201489/chrysler%2Bsebring-sedan-2010"
 },
 "Sebring_Convertible": {
  "2005": "https://www.notice-facile.com/en/manual/1987666/chrysler%2Bsebring-convertible-2005",
  "2006": "https://www.notice-facile.com/en/manual/846329/chrysler%2Bsebring-convertible-2006",
  "2008": "https://vehicleinfo.mopar.com/assets/publications/en-us/Chrysler/2008/Sebring_Convertible/782.pdf",
  "2009": "https://www.carmanualsonline.info/chrysler-sebring-convertible-2009-3-g-owners-manual/38",
  "2010": "https://vehicleinfo.mopar.com/assets/publications/en-us/Chrysler/2010/Sebring_Convertible/899.pdf"
 },
 "Town_Country": {
  "2005": "https://manuals.plus/m/4e62e854e54bfad11dfdf25f79ee6aee8a1f8a6fb51ed3b2cdab632ab66e6e7d",
  "2006": "https://vehicleinfo.mopar.com/assets/publications/en-us/Chrysler/2006/Town_Country/852.pdf",
  "2007": "https://vehicleinfo.mopar.com/assets/publications/en-us/Chrysler/2007/Town_Country/1751.pdf",
  "2010": "https://vehicleinfo.mopar.com/assets/publications/en-us/Chrysler/2010/Town_Country/723.pdf"
 },
 "Aspen": {
  "2007": "https://vehicleinfo.mopar.com/assets/publications/en-us/Chrysler/2007/Aspen/815.pdf",
  "2008": "https://www.autoguidegalaxy.com/2008-chrysler-aspen-owners-manual/?srch=check+oil",
  "2009": "https://manuals.plus/m/d42a138518ee80a8e867adaa70b0290ef9cc65b21c5633c24f4bb15cdddf7472"
 },
 "Caravan": {
  "2005": "https://vehicleinfo.mopar.com/assets/publications/en-us/Dodge/2005/Caravan/1752.pdf",
  "2006": "https://www.manualslib.com/manual/40551/dodge-2006-caravan.html"
 },
 "Grand_Caravan": {
  "2008": "https://vehicleinfo.mopar.com/assets/publications/en-us/Dodge/2008/Grand_Caravan/1743.pdf",
  "2009": "https://www.carmanualsonline.info/dodge-grand-caravan-2009-5-g-owners-manual/45",
  "2010": "https://vehicleinfo.mopar.com/assets/publications/en-us/Dodge/2010/Grand_Caravan/731.pdf"
 },
 "Dakota": {
  "2005": "https://vehicleinfo.mopar.com/assets/publications/en-us/Ram/2005/Dakota/1588.pdf",
  "2006": "https://www.notice-facile.com/en/manual/2230251/dodge%2Bdakota-2006",
  "2007": "https://vehicleinfo.mopar.com/assets/publications/en-us/Dodge/2007/Dakota/827.pdf",
  "2008": "https://manualsfile.com/product/qry1dyujf.html",
  "2009": "https://media.manuals.plus/m/bac6f504907962d48f231fd6eee54dba751fe3d1487e1987eaf057ef4471f4b8",
  "2010": "https://vehicleinfo.mopar.com/assets/publications/en-us/Ram/2010/Dakota/908.pdf"
 },
 "Durango": {
  "2005": "https://vehicleinfo.mopar.com/assets/publications/en-us/Dodge/2005/Durango/1599.pdf",
  "2006": "https://www.notice-facile.com/en/manual/2230157/dodge%2Bdurango-2006",
  "2007": "https://vehicleinfo.mopar.com/assets/publications/en-us/Dodge/2007/Durango/822.pdf",
  "2008": "https://vehicleinfo.mopar.com/assets/publications/en-us/Dodge/2008/Durango/792.pdf"
 },
 "Magnum": {
  "2005": "https://manuals.plus/m/c1b7fe7c8c53e9c1e2544e84b3c223963f8077877b3090c1c039bb77a0af4c6e",
  "2006": "https://vehicleinfo.mopar.com/assets/publications/en-us/Dodge/2006/Magnum/856.pdf",
  "2007": "https://www.notice-facile.com/en/manual/2230201/dodge%2Bmagnum-2007",
  "2008": "https://www.notice-facile.com/en/manual/2230299/dodge%2Bmagnum-2008"
 },
 "Charger": {
  "2006": "https://www.notice-facile.com/en/manual/3161466/dodge%2B2006-dodge-charger",
  "2007": "https://vehicleinfo.mopar.com/assets/publications/en-us/Dodge/2007/Charger/824.pdf",
  "2008": "https://vehicleinfo.mopar.com/assets/publications/en-us/Dodge/2008/Charger/789.pdf",
  "2010": "https://vehicleinfo.mopar.com/assets/publications/en-us/Dodge/2010/Charger/906.pdf"
 },
 "Caliber": {
  "2007": "https://vehicleinfo.mopar.com/assets/publications/en-us/Dodge/2007/Caliber/1575.pdf",
  "2008": "https://manuals.plus/m/416ced0f5ba5410ad029c662d19145aacba2fa99e8ec60e3f2fe55d277f5951c",
  "2009": "https://www.notice-facile.com/en/manual/1324120/dodge%2Bcaliber-2009",
  "2010": "https://vehicleinfo.mopar.com/assets/publications/en-us/Dodge/2010/Caliber/725.pdf"
 },
 "Nitro": {
  "2007": "https://vehicleinfo.mopar.com/assets/publications/en-us/Dodge/2007/Nitro/823.pdf",
  "2008": "https://vehicleinfo.mopar.com/assets/publications/en-us/Dodge/2008/Nitro/796.pdf",
  "2009": "https://media.manuals.plus/m/598b14c32f9f70018f2f37106780324d7381c9de94e1a8704fd80b1b453e3314",
  "2010": "https://vehicleinfo.mopar.com/assets/publications/en-us/Dodge/2010/Nitro/733.pdf"
 },
 "Grand_Cherokee": {
  "2005": "https://www.notice-facile.com/en/manual/2759823/jeep%2Bgrand-cherokee-2005",
  "2006": "https://www.notice-facile.com/en/manual/2416483/jeep%2Bgrand-cherokee-2006",
  "2007": "https://vehicleinfo.mopar.com/assets/publications/en-us/Jeep/2007/Grand_Cherokee/1018.pdf",
  "2008": "https://vehicleinfo.mopar.com/assets/publications/en-us/Jeep/2008/Grand_Cherokee/800.pdf",
  "2009": "https://vehicleinfo.mopar.com/assets/publications/en-us/Jeep/2009/Grand_Cherokee/767.pdf",
  "2010": "https://vehicleinfo.mopar.com/assets/publications/en-us/Jeep/2010/Grand_Cherokee/738.pdf"
 },
 "Liberty": {
  "2005": "https://vehicleinfo.mopar.com/assets/publications/en-us/Jeep/2005/Liberty/1591.pdf",
  "2006": "https://vehicleinfo.mopar.com/assets/publications/en-us/Jeep/2006/Liberty/861.pdf",
  "2007": "https://vehicleinfo.mopar.com/assets/publications/en-us/Jeep/2007/Liberty/1019.pdf",
  "2008": "https://manualzilla.com/doc/6038047/2008-jeep-liberty-owners-manual---dealer-e?page=245",
  "2009": "https://manuals.plus/m/43609739fde59b97bdcaeaf40cf60960f35e61366a5c164d9497b72bb8250ed7",
  "2010": "https://vehicleinfo.mopar.com/assets/publications/en-us/Jeep/2010/Liberty/739.pdf"
 },
 "Wrangler": {
  "2005": "https://www.notice-facile.com/en/manual/874322/jeep%2Bwrangler-tj-2005",
  "2006": "https://vehicleinfo.mopar.com/assets/publications/en-us/Jeep/2006/Wrangler/862.pdf",
  "2007": "https://vehicleinfo.mopar.com/assets/publications/en-us/Jeep/2007/Wrangler/837.pdf",
  "2008": "https://vehicleinfo.mopar.com/assets/publications/en-us/Jeep/2008/Wrangler/628.pdf",
  "2009": "https://www.notice-facile.com/en/manual/1283114/jeep%2Bwrangler-2009",
  "2010": "https://www.notice-facile.com/en/manual/1254028/jeep%2Bwrangler-2010"
 },
 "Compass": {
  "2007": "https://vehicleinfo.mopar.com/assets/publications/en-us/Jeep/2007/Compass/832.pdf",
  "2008": "https://www.notice-facile.com/en/manual/2759055/jeep%2Bcompass-2008",
  "2009": "https://manuals.plus/m/45f5d19c27899868ee78ea7f03ba81477d675002bb8488d9195cd7ffc4461918",
  "2010": "https://vehicleinfo.mopar.com/assets/publications/en-us/Jeep/2010/Compass/736.pdf"
 },
 "Patriot": {
  "2007": "https://vehicleinfo.mopar.com/assets/publications/en-us/Jeep/2007/Patriot/836.pdf",
  "2008": "https://www.notice-facile.com/en/manual/2760361/jeep%2Bpatriot-2008",
  "2009": "https://www.notice-facile.com/en/manual/1639976/jeep%2Bpatriot-2009",
  "2010": "https://www.manualslib.com/manual/763486/Jeep-Patriot-2010.html"
 },
 "Commander": {
  "2006": "https://vehicleinfo.mopar.com/assets/publications/en-us/Jeep/2006/Commander/865.pdf",
  "2007": "https://vehicleinfo.mopar.com/assets/publications/en-us/Jeep/2007/Commander/835.pdf",
  "2008": "https://vehicleinfo.mopar.com/assets/publications/en-us/Jeep/2008/Commander/798.pdf",
  "2009": "https://www.notice-facile.com/en/manual/2759008/jeep%2Bcommander-2009",
  "2010": "https://vehicleinfo.mopar.com/assets/publications/en-us/Jeep/2010/Commander/735.pdf"
 },
 "Avenger": {
  "2008": "https://vehicleinfo.mopar.com/assets/publications/en-us/Dodge/2008/Avenger/785.pdf",
  "2010": "https://vehicleinfo.mopar.com/assets/publications/en-us/Dodge/2010/Avenger/724.pdf"
 },
 "Journey": {
  "2009": "https://www.notice-facile.com/en/manual/2757318/dodge%2Bjourney-2009"
 },
 "Stratus_Sedan": {
  "2005": "https://manualzz.com/doc/3120031/dodge-2005-stratus-stratus-sedan-user-manual",
  "2006": "https://vehicleinfo.mopar.com/assets/publications/en-us/Dodge/2006/Stratus_Sedan/1578.pdf"
 },
 "Challenger": {
  "2010": "https://vehicleinfo.mopar.com/assets/publications/en-us/Dodge/2010/Challenger/727.pdf"
 },
 "Neon": {
  "2005": "https://vehicleinfo.mopar.com/assets/publications/en-us/Dodge/2005/Neon/1596.pdf"
 },
 "Crossfire": {
  "2005": "https://manuals.plus/m/9ab916b0328d7500115d84e50367ba489ecd87ca312b2effe3c250fc739b4117",
  "2006": "https://manuals.plus/m/1d929e2733e0b103712007ea2756cf695a9b3f2db45e3605432bbbc522719068",
  "2007": "https://manuals.plus/m/6bb73ccc525a4f3d0c6bd5ff8a20572413a0f851c688c117d821bcdb9c28b02e",
  "2008": "https://manuals.plus/m/04667a07558343a0b67b81e3a64fd7154fa540dfed8fc7dcc280a790f6ce6f3c"
 },
 "300_SRT": {
  "2005": "https://www.carmanualsonline.info/chrysler-300-srt-2005-1-g-owners-manual/28",
  "2006": "https://www.manualowl.com/am/Chrysler/2006-300/Manual/4740?page=282",
  "2007": "https://www.carmanualsonline.info/chrysler-300-srt-2007-1-g-owners-manual/?srch=service+schedule",
  "2008": "https://manuals.plus/m/7d24cd95b3b2868103b6fb724d96b12dad6fb90ab15407a0354c0c60b07dddf3",
  "2009": "https://manuals.plus/m/f5e4c23d926685640104786f791ba441a7aee5148704b334e4fc2ade0064ef39",
  "2010": "https://manuals.plus/m/97a78dfd675060c0b25699ddb9a3b2fb0433be273e521432c1b3e251cbcd8034.pdf"
 },
 "Charger_SRT": {
  "2006": "https://manuals.plus/m/30dafb3d0f2325bb5d6bf4fa61be0c5e362b8c6cf817316ccfde93ddf1411dea",
  "2007": "https://vehicleinfo.mopar.com/assets/publications/en-us/Dodge/2007/Charger_SRT/825.pdf",
  "2008": "https://www.notice-facile.com/en/manual/777455/dodge%2Bcharger-srt8-2008"
 },
 "Magnum_SRT": {
  "2006": "https://www.manualowl.com/am/Dodge/2006-Magnum/Manual/4812?page=307",
  "2007": "https://vehicleinfo.mopar.com/assets/publications/en-us/Dodge/2007/Magnum_SRT/829.pdf",
  "2008": "https://media.manuals.plus/m/5e38497de4052e6f414f4137f2a8aa8e522b2e863671a08ff934791a5e4cc50e"
 },
 "Grand_Cherokee_SRT": {
  "2006": "https://vehicleinfo.mopar.com/assets/publications/en-us/Jeep/2006/Grand_Cherokee_SRT/864.pdf",
  "2007": "https://vehicleinfo.mopar.com/assets/publications/en-us/Jeep/2007/Grand_Cherokee_SRT/834.pdf",
  "2008": "https://manuals.plus/m/4d2a247b8474116ddffdb824dad913b8006151a9d57fd7e35068de0e20151cf3",
  "2010": "https://vehicleinfo.mopar.com/assets/publications/en-us/Jeep/2010/Grand_Cherokee_SRT/737.pdf"
 },
 "Caliber_SRT": {
  "2008": "https://www.carmanualsonline.info/dodge-caliber-srt-2008-1-g-owners-manual/34",
  "2009": "https://www.notice-facile.com/en/manual/1324119/dodge%2Bcaliber-srt4-2009"
 },
 "Aspen_Hybrid": {
  "2009": "https://www.manualowl.com/am/Chrysler/2009-Aspen/Manual/4770?page=116"
 },
 "Viper": {
  "2005": "https://vehicleinfo.mopar.com/assets/publications/en-us/Dodge/2005/Viper/1592.pdf",
  "2006": "https://vehicleinfo.mopar.com/assets/publications/en-us/Dodge/2006/Viper/860.pdf",
  "2008": "https://www.carmanualsonline.info/dodge-viper-2008-zb-ii-2-g-owners-manual/21",
  "2009": "https://www.carmanualsonline.info/amp/dodge-viper-2009-zb-ii-2-g-owners-manual/26",
  "2010": "https://vehicleinfo.mopar.com/assets/publications/en-us/Dodge/2010/Viper/734.pdf"
 },
 "Challenger_SRT": {
  "2010": "https://vehicleinfo.mopar.com/assets/publications/en-us/Dodge/2010/Challenger_SRT/904.pdf"
 },
 "Liberty_Diesel": {
  "2005": "https://vehicleinfo.mopar.com/assets/publications/en-us/Jeep/2005/Liberty/1591.pdf",
  "2006": "https://vehicleinfo.mopar.com/assets/publications/en-us/Jeep/2006/Liberty/861.pdf"
 },
 "Grand_Cherokee_Diesel": {
  "2007": "https://vehicleinfo.mopar.com/assets/publications/en-us/Jeep/2007/Grand_Cherokee/1018.pdf",
  "2008": "https://vehicleinfo.mopar.com/assets/publications/en-us/Jeep/2008/Grand_Cherokee/800.pdf"
 },
 "Ram_SRT10": {
  "2005": "https://www.fichier-pdf.fr/2016/10/17/2005-ram-srt-10-service-manual/",
  "2006": "https://manualzz.com/doc/60026556/dodge-2006-dr-ram-srt-10--2006-ram-srt-10-owner-s-manual"
 }
})[key]?.[y];
    if(book){
      if(key==="Crossfire")return found({oilLimit:[0,12],air:[us?60000:96000,48],fuelFilter:[us?60000:96000,48]},book,"monitor","The Flexible Service System adjusts the oil reminder as you drive. Change oil and filter when it calls for service or within a year, whichever comes first. Fuel and air filter dates are approximate.|車輛會依行車情況調整換油提示。請按提示更換機油與濾芯，最遲一年一次。燃油和空氣濾芯週期為約數。|车辆会按行驶情况调整换油提示。请按提示更换机油和滤芯，最迟一年一次。燃油和空气滤芯周期为近似值。|가변 정비 시스템(Flexible Service System)은 운행 상태에 따라 오일 교환 알림을 조절합니다. 알림이 뜨는 시점과 1년 중 먼저 도래하는 때에 오일과 필터를 교환하세요. 연료 필터와 에어 필터 날짜는 예상치입니다.");
      if(key.endsWith("_Diesel")){
        const months=y===2008?12:0;
        return found({oil:[us?12500:20000,months],oilSevere:[us?6250:10000,months]},book,"specific","These are the diesel tables. Use Schedule B for the driving conditions listed in your manual, including frequent short trips or towing. The gasoline table is different.|這是柴油車的週期。經常短途行車、拖曳或符合手冊其他條件，請按 B 表保養。汽油車另有週期。|这是柴油车的周期。经常短途行驶、拖曳或符合手册其他条件，请按 B 表保养。汽油车另有周期。|디젤 차량 정비표입니다. 잦은 단거리 주행이나 견인 등 사용 설명서에 명시된 조건에 해당하면 정비표 B를 따르세요. 가솔린 차량에는 별도 정비표가 적용됩니다.");
      }
      const oil=[us?6000:10000,6],fixed=y<2008||key.startsWith("PT_")||key==="Viper"||(y===2008&&key.endsWith("_SRT")&&key!=="Caliber_SRT");
      if(key==="Caravan")return found({oil},book,"specific","This is the upper oil change limit. Check Schedule B before using it. Short trips, cold weather or frequent stops may require earlier changes.|這是最長換油週期。請先查閱手冊 B 表。短途、寒冷天氣或頻繁停車都可能需要提早換油。|这是最长换油周期。请先查阅手册 B 表。短途、寒冷天气或频繁停车都可能需要提前换油。|표시된 시점은 오일 교환의 최종 기한입니다. 적용하기 전에 정비표 B를 확인하세요. 단거리 주행, 추운 날씨, 잦은 정차로 더 일찍 교환해야 할 수 있습니다.");
      if(fixed||key==="Dakota"&&y===2008)return found({oil,oilSevere:[us?3000:key==="Town_Country"?4800:5000,3]},book,"specific","Use the shorter oil schedule if any severe-use condition in your engine’s table applies. Examples include frequent short trips or stop-and-go driving. Follow an earlier oil reminder. Check the booklet for E85 and special use.|符合引擎保養表任何嚴苛條件，如常行短途或經常走走停停，請用較短換油週期。提示較早出現就按提示保養。使用 E85 或特殊用途請查閱手冊。|符合发动机保养表任何严苛条件，如常跑短途或经常走走停停，请用较短换油周期。提示提前出现就按提示保养。使用 E85 或特殊用途请查阅手册。|엔진별 정비표의 가혹 조건에 하나라도 해당하면 더 짧은 오일 교환 주기를 적용하세요. 잦은 단거리 주행이나 정차와 출발을 반복하는 운전이 해당할 수 있습니다. 오일 알림이 먼저 뜨면 그에 따르세요. E85 연료와 특수 운행 조건은 안내서에서 확인하세요.");
      return found({oilLimit:oil},book,"monitor","The oil change indicator can come on early. Change oil and filter when it appears or at the listed limit, whichever comes first. Check the manual for demanding use, including extended off-road driving.|換油提示可能提早亮起。請按提示或列出的上限更換機油與濾芯，以先到者為準。長時間越野等嚴苛用途請查閱手冊。|换油提示可能提前亮起。请按提示或列出的上限更换机油和滤芯，以先到者为准。长时间越野等严苛用途请查阅手册。|오일 교환 표시등이 일찍 켜질 수 있습니다. 표시등이 켜지는 시점과 명시된 기한 중 먼저 도래하는 때에 오일과 필터를 교환하세요. 장시간 비포장도로 주행 등 가혹 조건은 사용 설명서에서 확인하세요.");
    }
  }

  // Mopar maintenance charts and oil reminder limits. Covers only listed North American editions.
  if ((ca || us) && y >= 2011 && ["Dodge","Chrysler","Jeep","Ram"].includes(b)) {
   const family=(r=>{
 const {market:c,year:y,make:b,model,engine,kind}=r, s=model.toUpperCase(),L=parseFloat(engine),diesel=kind==="Diesel",electric=kind==="BEV",plugIn=kind==="PHEV";
 if(!["CA","US"].includes(c)||y<2011||y>2027||!["Dodge","Ram","Jeep","Chrysler"].includes(b))return;
 if(electric)return b==="Dodge"&&/^CHARGER\b/.test(s)?"ChargerEV":b==="Jeep"&&/^WAGONEER S\b/.test(s)?"WagoneerS":b==="Jeep"&&/^RECON\b/.test(s)?"Recon":undefined;
 if(b==="Jeep"){
  if(/^GRAND CHEROKEE\b/.test(s))return diesel&&y===2019&&c==="CA"?undefined:diesel?"GrandCherokeeD":plugIn?"GrandCherokeeH":L>=6?"GrandCherokeeS":"GrandCherokee";
  if(/^(GRAND )?WAGONEER\b/.test(s))return y>=2026&&L!==3?undefined:y===2023&&L===6.4?"Wagoneer64":y===2022&&L===3?"Wagoneer30":"Wagoneer";
  if(/^CHEROKEE\b/.test(s))return y>=2026&&L!==1.6?undefined:"Cherokee";
  if(/^GLADIATOR\b/.test(s))return diesel?"GladiatorD":"Gladiator";
  if(/^NEW WRANGLER\b/.test(s))return "WranglerJL";
  if(/^WRANGLER\b/.test(s))return diesel?"WranglerD":plugIn?"WranglerH":L===6.4?"WranglerS":L===3.6&&y===2027?"Wrangler36":"Wrangler";
  if(/^NEW COMPASS\b/.test(s))return "CompassNew";
  for(const key of ["Compass","Renegade","Liberty"])if(s.split(" ")[0]===key.toUpperCase())return key;
 }
 if(b==="Ram"||b==="Dodge"&&/^RAM 1500\b/.test(s)){
  if(/^(RAM )?1500\b/.test(s))return diesel?"RamD":/\bTRX\b/.test(s)||L===6.2?"RamTRX":/\bRHO\b/.test(s)?"RamRHO":y===2027&&L!==3?"RamV":"Ram1500";
  if(/^(C\/V|CARGO VAN)\b/.test(s))return "RamCV";
  if(/^PROMASTER CITY\b/.test(s))return "City";
 }
 if(b==="Dodge"){
  if(/^CHALLENGER\b/.test(s))return s.includes("DEMON 170")?"Demon":L>=6?"ChallengerS":"Challenger";
  if(/^CHARGER\b/.test(s))return L>=6?"ChargerS":"Charger";
  if(/^DURANGO\b/.test(s))return L>=6?"DurangoS":"Durango";
  if(/^GRAND CARAVAN\b/.test(s))return "DodgeGC";
  if(/^HORNET\b/.test(s))return plugIn?"HornetH":"Hornet";
  for(const key of ["Viper","Journey","Caliber","Dart"])if(s.split(" ")[0]===key.toUpperCase())return key;
 }
 if(b==="Chrysler"){
  if(/^300C?\b/.test(s))return L>=6?"C300S":"C300";
  if(/^200\b/.test(s))return s.includes("CONVERTIBLE")?"C200C":"C200";
  if(/^GRAND CARAVAN\b/.test(s)&&c==="CA")return "ChryslerGC";
  if(/^VOYAGER\b/.test(s)&&(c==="US"||y===2020))return "Voyager";
  if(/^PACIFICA\b/.test(s))return plugIn?"PacificaH":"Pacifica";
  if(/^TOWN (AND|&) COUNTRY\b/.test(s))return "Town";
 }
})(r);
   const entry=({"Liberty":{"2011":["E","https://manuals.plus/m/c0a36ebdabaa192a5a2676ed8c652c2fe2362c8ebc182b6fd630d6b0307f7ddf"]},
    "Caliber":{"2012":["E","https://manuals.plus/m/c804f9685d0dec2357a714be1424b133f0f229fdbfcac1f3672af008f2f3d51e"]},
    "Compass":{"2011":["E","https://manuals.plus/m/cefb07a6697bcb34f1d5e13442d0713848d05c7dd48100ba81d6f8c179dded9b"],"2024":["H","en-ca/Jeep/2024/Compass/5654629_24_MP_OM_EN_USC_DIGITAL_E1.pdf#page=212"],"2027":["H","en-us-ca/2027/Jeep/Compass/104659_27_MP_OM_EN_USC_DIGITAL_E1.pdf#page=190"]},
    "Journey":{"2011":["E","en-us/Dodge/2011/Journey/707.pdf#page=460"]},
    "C300":{"2011":["E","https://manuals.plus/m/d511736529c0836a459b7b7a18899007a55e9a2e37531d8abcdeb687aa9ed514"],"2012":["E","https://manuals.plus/m/55772589bf351e4c39c70546729b6c843e5d43103db9804de224b64d79482a86"]},
    "Challenger":{"2011":["E","en-us/Dodge/2011/Challenger/702.pdf#page=441"]},
    "ChallengerS":{"2011":["S","https://manuals.plus/m/f7c85864c4f9e022d62140b4b8153eee5b53c858b5255b0e88ad33253486947f"],"2012":["S","en-us/Dodge/2012/Challenger_SRT/324.pdf#page=374"],"2014":["S","en-us/Dodge/2014/Challenger/195.pdf#page=126"],"2022":["S","en-us/Dodge/2022/Challenger/P126631_22_LALD_S_SU_EN_USC_DIGITAL.pdf#page=66"],"2023":["S","en-us/Dodge/2023/Challenger/P136580_23_LALD_S_SU_EN_USC_DIGITAL.pdf#page=55"]},
    "Durango":{"2011":["E","https://manuals.plus/m/ed1402335be4929c00430c48529e0510c261394ef10904a0430dda8377bb0937"],"2018":["H","en-us/Dodge/2018/Durango/8598.pdf#page=420"]},
    "C200":{"2012":["E","https://manuals.plus/m/dd692cc442104540ee14bb35122038d45fdef06fe63bde6f893a7996cd41768f"]},
    "C200C":{"2012":["E","https://www.dezosmanuals.com/wp-content/uploads/2021/09/2012-Chrysler-200-Convertible-OM.pdf#page=426"]},
    "Town":{"2012":["T","en-us/Chrysler/2012/Town_Country/320.pdf#page=561"],"2014":["N","en-us/Chrysler/2014/Town_Country/220.pdf#page=133"]},
    "Charger":{"2012":["E","https://manuals.plus/m/f82fe245797c581dbc6efbb18c63b08e98be5000cc6b0816798755d9c500bfb3"],"2016":["H","en-us/Dodge/2016/Charger_SRT/1040.pdf#page=206"],"2021":["H","en-us/Dodge/2021/Charger/P135582_21_LD_OM_EN_USC_DIGITAL.pdf#page=259"],"2022":["H","https://manuals.plus/m/fef0e335f920cbb69775b851cf42bf5bce3c36a34d286d15f0f137eff4f40d3e_optim.pdf#page=236","en-us/Dodge/2022/Charger/P135459_22_LD_OM_EN_USC_DIGITIAL.pdf#page=72"],"2026":["H","en-us-ca/2026/Dodge/Charger_2D4D/105085_26_LB_OM_EN_USC_DIGITAL_E2_V2.pdf#page=234"]},
    "ChargerS":{"2012":["S","https://manuals.plus/m/11b7b7d39586b5dec8de3d2c7c0922be5f4541f69f7e5c2dcab73e11e27acfdd"],"2015":["S","en-us/Dodge/2015/Charger_SRT/165.pdf#page=209"],"2023":["S","en-us/Dodge/2023/Charger/P136580_23_LALD_S_SU_EN_USC_DIGITAL.pdf#page=55"]},
    "DodgeGC":{"2012":["E","en-us/Dodge/2012/Grand_Caravan/328.pdf#page=554"],"2018":["H","en-us/Dodge/2018/Grand_Caravan/9600.pdf#page=154"]},
    "GrandCherokeeS":{"2012":["S","en-us/Jeep/2012/Grand_Cherokee_SRT/336.pdf#page=523"]},
    "Wrangler":{"2012":["E","en-us/Jeep/2012/Wrangler/339.pdf#page=567"],"2017":["H","en-us/Jeep/2017/Wrangler/2049.pdf#page=375"],"2018":["H","en-us/Jeep/2018/Wrangler_JK/9517.pdf#page=374"],"2019":["H","en-us/Jeep/2019/Wrangler/10386.pdf#page=196"],"2020":["H","https://www.manualzz.com/doc/o/1xe1an/jeep-wrangler-2020-owner-s-manual-servicing-and-maintenance"],"2027":["H","en-us-ca/2027/Jeep/Wrangler/106444_27_JL_OH_EN_USC_DIGITAL_E2.pdf#page=57"]},
    "Ram1500":{"2012":["E","en-us/Ram/2012/1500/P130054_12_DSDJD2_UG_EN_USC_E5_V2.pdf#page=131"],"2014":["N","en-us/Ram/2014/1500/100285_14_DSDJD2_UG_EN_USC_E8_V3_DIGITAL.pdf#page=233"],"2016":["H","en-us/Ram/2016/1500/100291_16_DSDJD2_UG_EN_USC_E9_V3_DIGITAL.pdf#page=284"],"2018":["H","en-us/Ram/2018/1500/P127381_18_DSDJD2_OM_EN_USC_DIGITAL.pdf#page=541"],"2019":["H","en-us/Ram/2019/1500/9854.pdf#page=427"],"2025":["H","en-us/Ram/2025/1500_DT/101293_25_DT_OM_EN_USC_DIGITAL_E3.pdf#page=349"],"2026":["H","en-us-ca/2026/Ram/1500/103960_26_DT_OM_EN_USC_DIGITAL_E1_V1.pdf#page=307"],"2027":["H","en-us-ca/2027/Ram/1500/106021_27_DT_OH_EN_USC_DIGITAL_E3.pdf#page=71"]},
    "RamCV":{"2012":["E","https://www.carmanualsonline.info/ram-cargo-van-2012-owner-s-manual/2/?srch=maintenance+schedule"],"2013":["N","en-us/Ram/2013/Cargo_Van/367.pdf#page=121"],"2014":["N","en-us/Ram/2014/Cargo_Van/283.pdf#page=583"],"2015":["H","en-us/Ram/2015/Cargo_Van/182.pdf#page=106"]},
    "C300S":{"2013":["S","https://manuals.plus/m/49ac8d0f5f9f0c028b2968f7b100fb8d2ce9744ef7f2a0699e167574714700bb"],"2014":["S","en-us/Chrysler/2014/300/191.pdf#page=120"],"2023":["H","en-us/Chrysler/2023/300/P5580851_23_LXLXC_OM_EN_USC_DIGITAL_V2.pdf#page=196"]},
    "Dart":{"2015":["N","en-us/Dodge/2015/Dart/233.pdf#page=579"],"2016":["H","en-us/Dodge/2016/Dart/50.pdf#page=598"]},
    "Viper":{"2015":["S","en-us/Dodge/2015/Viper/507.pdf#page=314"],"2016":["S","en-us/Dodge/2016/Viper/72.pdf#page=343"],"2017":["S","en-us/Dodge/2017/Viper/1954.pdf#page=318"]},
    "Cherokee":{"2016":["H","en-us/Jeep/2016/Cherokee/48.pdf#page=681"],"2021":["H","https://www.manualzz.com/doc/66982423/jeep-2021-cherokee-owner-s-manual?lang=id"],"2026":["R","en-us-ca/2026/Jeep/Cherokee/104842_26_KM74_OM_EN_USC_DIGITAL_E2.pdf#page=195","https://manuals.plus/m/7303d2243c2d1591000deee748df7d53dc8cf0b6ce9d0157b8b1b95d166d15a5_optim.pdf#page=53"],"2027":["H","en-us-ca/2027/Jeep/KM74/106381_27_KM74_OH_EN_USC_DIGITAL_E2V1.pdf#page=60"]},
    "Renegade":{"2016":["H","en-us/Jeep/2016/Renegade/70.pdf#page=528"],"2017":["H","en-us/Jeep/2017/Renegade/4261.pdf#page=393"],"2018":["H","en-us/Jeep/2018/Renegade/9638.pdf#page=367"],"2021":["H","https://device.report/manuals/2021-jeep-renegade-owners-manual","en-us/Jeep/2021/Renegade/P135657_21_BV_OM_EN_USC_DIGITAL.pdf#page=75"],"2022":["H","en-us/Jeep/2022/Renegade/P137364_22_BV_OM_EN_USC_DIGITAL.pdf#page=309"]},
    "Pacifica":{"2017":["H","en-ca/Chrysler/2017/Pacifica/7061.pdf#page=266"],"2018":["H","en-us/Chrysler/2018/Pacifica/9213.pdf#page=216"],"2021":["H","en-us/Chrysler/2021/Pacifica_Hybrid/P137828_21_RUP_OM_EN_USC_DIGITAL.pdf#page=286"],"2023":["H","https://manuals.plus/m/b2770d79fb12d363f4dc01406d18d9d76d93ef2446ec959664b9dba97a39738c_optim.pdf#page=266"]},
    "PacificaH":{"2017":["H","en-us/Chrysler/2017/Pacifica_Hybrid/4275.pdf#page=450"],"2018":["H","en-us/Chrysler/2018/Pacifica_Hybrid/9112.pdf#page=440"],"2019":["H","en-us/Chrysler/2019/Pacifica_Hybrid/10465.pdf#page=193"],"2020":["P","en-us/Chrysler/2020/Pacifica_Hybrid/P101188_20_RU_H_SU_EN_USC_DIGITAL.pdf#page=87"],"2021":["P","en-us/Chrysler/2021/Pacifica_Hybrid/P112730_21_RU2_H_SU_EN_USC_DIGITAL.pdf#page=74"],"2022":["P","en-us/Chrysler/2022/Pacifica_Hybrid/P133785_22_RUP_H_SU_EN_USC_DIGITAL.pdf#page=62"],"2023":["P","en-us/Chrysler/2023/Pacifica_Hybrid/P132068_23_RUP_H_SU_EN_USC_DIGITAL.pdf#page=60"],"2024":["H","en-us/Chrysler/2024/Pacifica/5538911_24_RUP_OM_EN_USC_DIGITAL_E1.pdf#page=266"],"2025":["H","en-us/Chrysler/2025/Pacifica_Hybrid/101095_25_RUP_OH_EN_USC_DIGITAL_E1.pdf#page=72"],"2026":["H","en-us-ca/2026/Chrysler/Pacifica/103744_26_RUP_OH_EN_USC_DIGITAL_E2.pdf#page=76"]},
    "CompassNew":{"2017":["H","en-us/Jeep/2017/Compass/2017-Compass_Next_Gen-OM-2nd_R1.pdf#page=240"]},
    "RamD":{"2014":["N","en-us/Ram/2014/1500/100321_14_DS_D_SU_EN_USA_E8_V1.pdf#page=134"],"2015":["N","en-us/Ram/2015/1500/100324_15_DS_D_SU_EN_USA_E6_V1.pdf#page=134"],"2016":["N","en-us/Ram/2016/1500/100327_16_DS_D_SU_EN_USA_E6_V1.pdf#page=124"],"2017":["N","en-us/Ram/2017/1500/100330_17_DS_D_SU_EN_USA_E6_V1.pdf#page=84"],"2018":["N","en-us/Ram/2018/1500/100333_18_DS_D_SU_EN_USA_E5_V1.pdf#page=56"],"2019":["N","en-us/Ram/2019/1500/100336_19_DS_D_SU_EN_USA_E2_V1.pdf#page=50"],"2020":["N","en-us/Ram/2020/1500_DT/P136218_20_DT_OM_EN_USC_DIGITAL.pdf#page=272"],"2021":["N","en-us/Ram/2021/1500_DT/5633293_21_DT_OM_EN_USC_DIGITAL_E4.pdf#page=303"],"2022":["N","en-us/Ram/2022/1500_DT/P132845_22_DT_OM_EN_USC_DIGITAL.pdf#page=409"],"2023":["N","en-us/Ram/2023/1500_DT/5690659_23_DT_OM_EN_USC_DIGITAL_E6.pdf#page=320"]},
    "DurangoS":{"2018":["S","en-us/Dodge/2018/Durango_SRT/8525.pdf#page=400"],"2021":["S","en-us/Dodge/2021/Durango/P111948_21_WD_S_SU_EN_USC_t_DIGITAL.pdf#page=47"],"2023":["S","en-us/Dodge/2023/Durango/P133116_23_WD_S_SU_EN_USC_DIGITAL.pdf#page=43"]},
    "GrandCherokeeD":{"2014":["N","en-us/Jeep/2014/Grand_Cherokee/100303_14_WK_UG_EN_USC_E11_V1_DIGITAL.pdf#page=210"],"2015":["N","en-us/Jeep/2015/Grand_Cherokee/100306_15_WK_UG_EN_USC_E10_V2_DIGITAL.pdf#page=246"],"2016":["N","en-us/Jeep/2016/Grand_Cherokee/100309_16_WK_UG_EN_USC_E7_V3_DIGITAL.pdf#page=261"],"2018":["N","en-us/Jeep/2018/Grand_Cherokee/100315_18_WK_UG_EN_USC_E7_V1_DIGITAL.pdf#page=240"],"2019":["N","en-us/Jeep/2019/Grand_Cherokee/100354_19_WK_D_SU_EN_USA_E1_V1_DIGITAL.pdf#page=50"]},
    "WranglerJL":{"2018":["H","en-us/Jeep/2018/Wrangler_JL/9510.pdf#page=440"]},
    "RamV":{"2027":["L","en-us-ca/2027/Ram/1500/106021_27_DT_OH_EN_USC_DIGITAL_E3.pdf#page=71"]},
    "City":{"2018":["H","en-us/Ram/2018/ProMaster_City/9161.pdf#page=244"],"2020":["H","en-us/Ram/2020/ProMaster_City/P100891_20_VM_UG_EN_USC_DIGITAL.pdf#page=111"],"2021":["H","en-us/Ram/2021/ProMaster_City/P128884_21_VM_OM_EN_USC_DIGITAL.pdf#page=186"]},
    "Wrangler36":{"2027":["L","en-us-ca/2027/Jeep/Wrangler/106444_27_JL_OH_EN_USC_DIGITAL_E2.pdf#page=57"]},
    "Voyager":{"2020":["H","en-us/Chrysler/2020/Pacifica/P124008_20_RU_OM_EN_USC_DIGITAL.pdf#page=347","https://manuals.plus/m/ada532f0194aa9afc3eb1ca58c267798b680d1dc718de8d7dad397e2dbd196d7"],"2021":["H","en-us/Chrysler/2021/Voyager/P137802_21_RUV_OM_EN_US_DIGITAL.pdf#page=283"],"2022":["H","en-us/Chrysler/2022/Voyager/P139964_22_RUV_OM_EN_US_DIGITAL.pdf#page=212"],"2023":["H","en-us/Chrysler/2023/Voyager/5653303_23_RUV_OM_EN_US_DIGITAL_E4.pdf#page=185"]},
    "WranglerD":{"2020":["N","en-us/Jeep/2020/Wrangler/P111328_20_JL_D_SU_EN_USC_DIGITAL.pdf#page=35"],"2021":["N","en-us/Jeep/2021/Wrangler/5690670_21_JL_OM_EN_USC_DIGITAL_E5.pdf#page=301"],"2022":["N","en-us/Jeep/2022/Wrangler/5690672_22_JL_OM_EN_USC_DIGITAL_E3.pdf#page=296"],"2023":["N","en-us/Jeep/2023/Wrangler/5690673_23_JL_OM_EN_USC_DIGITAL_E3.pdf#page=300"]},
    "ChryslerGC":{"2024":["H","https://manuals.plus/m/80ba2d4e32a0e5ae0bbdd3cb38e5d1e20b597df514cd0baf923051678488672f.pdf#page=186"],"2026":["H","en-ca/Chrysler/2026/Grand_Caravan/103423_26_RUG_OM_EN_US_DIGITAL_E1.pdf#page=256"]},
    "GladiatorD":{"2021":["N","en-us/Jeep/2021/Gladiator/P138347_21_JT_OM_EN_USC_DIGITAL.pdf#page=335"],"2022":["N","en-us/Jeep/2022/Gladiator/5690666_22_JT_OM_EN_USC_DIGITAL_E4.pdf#page=305"],"2023":["N","en-us/Jeep/2023/Gladiator/5690668_23_JT_OM_EN_USC_DIGITAL_E2.pdf#page=308"]},
    "GrandCherokee":{"2021":["H","en-us/Jeep/2021/Grand_Cherokee/P135632_21_WK_OM_EN_USC_DIGITAL.pdf#page=318"],"2022":["H","en-us/Jeep/2022/Grand_Cherokee_L/5617643_22_WL_OM_EN_USC_DIGITAL_E5.pdf#page=268","en-us/Jeep/2022/Grand_Cherokee_WK/P135509_22_WK_OM_EN_USC_DIGITAL.pdf#page=252"],"2026":["H","en-us-ca/2026/Jeep/Grand_Cherokee_and_4xe/104917_26_WL_OM_EN_USC_DIGITAL_E2.pdf#page=287"],"2027":["H","en-us-ca/2027/Jeep/Grand_Cherokee/105700_27_WL_OH_EN_USC_DIGITAL_E2.pdf#page=65"]},
    "WranglerH":{"2021":["H","en-us/Jeep/2021/Wrangler_4xe/P125757_21_JL_H_SU_EN_USC_DIGITAL.pdf#page=57"],"2022":["H","en-us/Jeep/2022/Wrangler_4xe/P133041_22_JL_H_SU_EN_USC_DIGITAL.pdf#page=60"],"2023":["H","en-us/Jeep/2023/Wrangler_4xe/P139881_23_JL_H_SU_EN_USC_DIGITAL.pdf#page=53"],"2024":["H","en-us/Jeep/2024/Wrangler/5538906_24_JL_OM_EN_USC_DIGITAL_E2.pdf#page=284"]},
    "RamTRX":{"2021":["S","en-us/Ram/2021/1500_DT/P131219_21_DT_TRX_SU_EN_USC_DIGITAL.pdf#page=88"],"2022":["S","en-us/Ram/2022/1500_DT/P131284_22_DT_TRX_SU_EN_USC_Digital.pdf#page=76"],"2023":["S","en-us/Ram/2023/1500_DT/P132076_23_DT_TRX_SU_EN_USC_DIGITAL.pdf#page=81"]},
    "Gladiator":{"2022":["H","en-us/Jeep/2022/Gladiator/5690666_22_JT_OM_EN_USC_DIGITAL_E4.pdf#page=302"]},
    "GrandCherokeeH":{"2022":["H","en-us/Jeep/2022/Grand_Cherokee_4xe/P137968_22_WL_H_SU_EN_USC_DIGITAL.pdf#page=46"],"2023":["H","https://manuals.plus/m/2b2bf8cace0ee29b52ee6e8aa58d66e67580d9e4e486b921abaf8b158648c393.pdf#page=49"],"2026":["H","en-us-ca/2026/Jeep/Grand_Cherokee_and_4xe/104917_26_WL_OM_EN_USC_DIGITAL_E2.pdf#page=287"]},
    "Wagoneer":{"2022":["H","en-us/Wagoneer/2022/Wagoneer/5633299-22_WS_OM_EN_USC_DIGITAL_E6.pdf#page=280"],"2023":["H","https://www.carmanualsonline.info/jeep-wagoneer-2023-owners-manual/32","https://device.report/m/eb6addc76ae762b51d87095d86699c77d43e33aa29ad27e63a7c8273a8204e30"],"2026":["H","en-us-ca/2026/Jeep/Grand_Wagoneer/104467_26_WS_OH_EN_USC_DIGITAL_E2.pdf#page=58"],"2027":["H","en-us-ca/2027/Jeep/Grand_Wagoneer/106615_27_WS_OH_EN_USC_DIGITAL_E3.pdf#page=57"]},
    "Wagoneer64":{"2023":["S","https://www.carmanualsonline.info/jeep-wagoneer-2023-owners-manual/32"]},
    "WranglerS":{"2021":["S","https://www.manualslib.com/manual/2203658/Jeep-Wrangler-Rubicon-392-2021.html"],"2022":["S","en-us/Jeep/2022/Wrangler/P121624_22_JL_RUB_SU_EN_USC_DIGITAL.pdf#page=19"],"2023":["S","en-us/Jeep/2023/Wrangler/P132100_23_JL_RUB_SU_EN_USC_DIGITAL.pdf#page=20"],"2025":["S","en-us/Jeep/2025/Wrangler/102946_25_JL_OH_EN_USC_DIGITAL_E3.pdf#page=77"],"2027":["S","en-us-ca/2027/Jeep/Wrangler/106444_27_JL_OH_EN_USC_DIGITAL_E2.pdf#page=59"]},
    "Demon":{"2023":["D","en-us/Dodge/2023/Challenger/5692772_P68644911AA_DIGITAL_E2.pdf#page=28"]},
    "Hornet":{"2023":["H","en-us/Dodge/2023/Hornet/P140491_23_GG_OM_EN_USC_DIGITAL.pdf#page=225"]},
    "ChargerEV":{"2024":["B","en-us/Dodge/2024/Charger/101191_24_LB_B_OH_EN_USC_DIGITAL_E2.pdf#page=60"],"2025":["R","en-ca/Dodge/2025/Charger/102517_45_LB_OM_EN_USC_DIGITAL_E2.pdf#page=209"],"2026":["B","en-us-ca/2026/Dodge/Charger_2D4D/104023_26_LB_OH_EN_USC_DIGITAL_E2_V2.pdf#page=76"]},
    "HornetH":{"2024":["H","en-us/Dodge/2024/Hornet/5766307_24_GG_GH_OM_EN_USC_DIGITAL_E3.pdf#page=233","https://manuals.plus/m/377c73ee2610596fe1ac19a80fe95803fa15ca8f24a565c84fee262a68796486"]},
    "WagoneerS":{"2024":["B","en-us/Jeep/2024/Wagoneer_S/103378_24_KM49_B_OH_EN_USC_DIGITAL_E2_V3.pdf#page=62"],"2025":["B","en-us/Jeep/2025/Wagoneer_S/103384_25_KM49_OH_EN_USC_DIGITAL_E1_V2.pdf#page=60"],"2026":["B","en-us-ca/2026/Jeep/Wagoneer_S/103264_26_KM49_OH_EN_USC_DIGITAL_E1.pdf#page=65"]},
    "Recon":{"2026":["B","en-us-ca/2026/Jeep/Recon/104650_26_EJ_OH_EN_USC_DIGITAL_E3.pdf#page=67"]},
    "Wagoneer30":{"2022":["W","en-us/Wagoneer/2022/Wagoneer/5633299-22_WS_OM_EN_USC_DIGITAL_E6.pdf#page=280","https://www.manualslib.com/manual/2567932/Jeep-Grand-Wagoneer-2022.html"]}})[family]?.[y];
   if(entry){
    const [key,...books]=entry;
    const refs=books.map(p=>p.startsWith("https://")?p:"https://vehicleinfo.mopar.com/assets/publications/"+p);
    const ref=refs[0];
    const limit=(miles,km,months)=>[us?miles:km,months];
    const isEV=key==="B"||key==="R";
    const intervals={E:limit(8000,13000,6),T:limit(8000,13000,12),S:limit(6000,10000,6),D:limit(3000,5000,6),H:limit(10000,16000,12),L:limit(7500,12000,12),N:limit(10000,16000,12),P:[0,12],W:[0,12]};
    const q=isEV?{rotate:limit(10000,16000,0)}:{oil:intervals[key]};
    if(key==="B")q.brakeFluid=[0,24];
    const note=isEV?
      ["Rotate sooner if tread depths differ by 2/32 inch (1.5 mm). Follow the manual for your wheel sizes. Some front and rear tires cannot trade places.","如胎紋深度相差 1.5 毫米（2/32 吋），請提早換位。依手冊確認輪胎尺寸，部分車型的前後輪不能互換。","如胎纹深度相差 1.5 毫米（2/32 英寸），请提前换位。请按手册确认轮胎尺寸，部分车型的前后轮不能互换。","타이어 홈의 깊이 차이가 2/32인치(1.5 mm)에 이르면 위치를 더 일찍 바꾸세요. 휠 규격에 맞는 방법은 사용 설명서를 확인하세요. 앞뒤 타이어를 서로 바꿀 수 없는 차도 있습니다."]:
      ["The oil interval is a maximum. Follow an earlier oil change reminder. Check the manual for shorter limits in demanding conditions.","換油週期是上限。如換油提示較早亮起，請按提示換油。嚴苛用車環境下，請查閱手冊列明的較短週期。","换油周期是上限。如果换油提示提前亮起，请按提示换油。严苛用车环境下，请查阅手册列出的较短周期。","오일 교환 주기는 최대 허용 간격입니다. 오일 교환 알림이 먼저 뜨면 그에 따르세요. 가혹 조건에서는 사용 설명서에 나온 더 짧은 교환 주기를 확인하세요."];
    function append(a){a.forEach((t,i)=>note[i]+=" "+t);}
    if(key==="P")append(["Only distance with the engine running counts toward the 10,000 mi (16,000 km) limit. The planner shows the time limit.","16,000 公里（10,000 英里）只計引擎運轉時的行駛里程。此處顯示時間上限。","16,000 公里（10,000 英里）只计发动机运转时的行驶里程。此处显示时间上限。","엔진이 작동 중일 때 주행한 거리만 10,000마일(16,000 km) 기준에 포함됩니다. 여기에는 기간 기준만 표시합니다."]);
    if(key==="W")append(["The 3.0 L supplement and the main manual show different distance limits. Confirm the applicable mileage with your dealer. Only the shared time limit is shown.","3.0 公升補充手冊和主手冊列出的里程不同。請向經銷商確認適用里程，此處只列共同的時間上限。","3.0 升补充手册和主手册列出的里程不同。请向经销商确认适用里程，此处只列共同的时间上限。","3.0 L 보충 안내서와 사용 설명서의 주행거리 기준이 다릅니다. 해당 차량에 적용되는 주행거리는 딜러에 확인하세요. 여기에는 두 안내서에 공통된 기간 기준만 표시합니다."]);
    if("HLP".includes(key))append(["The 350 engine-hour limit includes idling.","引擎運轉上限為 350 小時，包括怠速時間。","发动机运行上限为 350 小时，包括怠速时间。","엔진 가동 시간 상한인 350시간에는 공회전 시간도 포함됩니다."]);
    if(family==="Ram1500"&&(y===2025||y===2026)&&/\bHO\b/.test(s))append(["This is the standard 1500 schedule. For an RHO, use the separate 6,000 mi (10,000 km) or six-month limit.","此為一般 1500 的週期。RHO 另有 10,000 公里（6,000 英里）或 6 個月的上限。","此为普通 1500 的周期。RHO 另有 10,000 公里（6,000 英里）或 6 个月的上限。","일반 1500 모델의 정비 기준입니다. RHO 모델은 별도의 6,000마일(10,000 km) 또는 6개월 기준을 따르세요."]);
    if(books.some(p=>p.startsWith("https://")))append(["Sources include an archived copy of the manufacturer’s manual.","資料來源包括原廠手冊的存檔副本。","资料来源包括原厂手册的存档副本。","제조사 사용 설명서의 보관본도 참고했습니다."]);
    let visits;
    if(y===2020&&(family==="Wrangler"||family==="WranglerD")){
     Object.assign(q,{washer:[0,1],tires:[0,1],lights:[0,1],coolantCheck:[0,1],fluidCheck:[0,1]});
     visits={rotate:1,batteryCheck:1,brakes:1,drumCheck:1,brakeLines:1,parking:1,cooling:1,exhaust:1};
     append(["Count oil changes as visits. Repeat monthly checks before long trips and check the oil level.","以換油次數計算保養次數。長途駕駛前也要做每月檢查並檢查機油量。","以换油次数计算保养次数。长途驾驶前也要做每月检查并检查机油量。","오일 교환 횟수를 정기 점검 횟수로 계산하세요. 장거리 운전 전에도 월간 점검을 하고 엔진 오일량을 확인하세요."]);
     if(family==="Wrangler"){
      Object.assign(q,{oilSevere:limit(4000,6500,12),powerLevel:[0,1],cool:limit(150000,240000,120)});
      append(["Use severe duty for dusty off-road use or mainly idle or very low engine speeds.","在多塵環境越野或以怠速或極低轉速運行為主時，請採用嚴苛條件週期。","在多尘环境越野或以怠速或极低转速运行为主时，请采用严苛工况周期。","먼지 많은 곳에서 오프로드 주행을 하거나 주로 공회전 또는 아주 낮은 회전수로 운행하면 가혹 조건을 선택하세요."]);
     }else{
      q.fuelFilter=limit(20000,32000,0);
      visits.fuelFilter=2;
      append(["Limits shown are for diesel up to B5. Refill DEF and drain water from the fuel filter at each oil change. For B6 to B20, track oil separately and change it by 8,000 mi (12,875 km) or 6 months. The dashboard cannot detect the blend.","此處上限適用於 B5 或以下柴油。每次換油時請加滿尿素液並排出燃油濾芯積水。使用 B6 至 B20 時請自行記錄，最遲每 12,875 公里（8,000 英里）或 6 個月換油，儀錶無法辨識混合比例。","此处上限适用于 B5 或以下柴油。每次换油时请加满尿素液并排出燃油滤芯积水。使用 B6 至 B20 时请自行记录，最迟每 12,875 公里（8,000 英里）或 6 个月换油，仪表无法识别混合比例。","표시된 기준은 B5 이하 경유용입니다. 오일 교환 시 요소수를 채우고 연료 필터의 물을 빼세요. B6에서 B20까지는 직접 기록하고 늦어도 8,000마일(12,875 km) 또는 6개월마다 오일을 교환하세요. 계기판은 혼합 비율을 감지하지 못합니다."]);
     }
    }
    if(y===2027&&(family==="Ram1500"||family==="RamV")&&[3,3.6,5.7].includes(parseFloat(engine))&&!/\bCLASSIC\b/.test(s)){
     Object.assign(q,{rotate:limit(10000,16000,0),cabin:limit(12000,19000,0),brakeFluid:[0,24],air:limit(30000,48000,0),
      plug:family==="Ram1500"?limit(60000,96000,0):limit(100000,160000,0),cool:limit(150000,240000,120),belt:limit(150000,240000,0),
      lights:[0,1],batteryCheck:[0,1],brakes:[0,1],fluidCheck:[0,1],steering:[0,1],suspension:[0,1],boots:[0,1],wiperCheck:[0,1],washer:[0,1],coolantCheck:[0,1]});
     if(r.drive==="4WD")q.transfer=limit(120000,192000,0);
     visits={drumCheck:1,brakeLines:1,cooling:1,exhaust:1};
     append(["Count oil changes as visits. Check oil level and tire pressure monthly and repeat all monthly checks before long trips. Rotate tires sooner if wear is uneven. See axle service for frequent towing or off-road use.","以換油次數計算保養次數。每月檢查機油量及胎壓，長途駕駛前重做每月檢查。輪胎磨損不均時應提早換位。經常拖車或越野時請查閱車軸保養要求。","以换油次数计算保养次数。每月检查机油量和胎压，长途驾驶前重做每月检查。轮胎磨损不均时应提前换位。经常拖车或越野时请查阅车轴保养要求。","오일 교환 횟수를 정기 점검 횟수로 계산하세요. 매달 오일량과 타이어 공기압을 확인하고 장거리 운전 전에도 월간 점검을 하세요. 편마모 시 타이어 위치를 일찍 바꾸세요. 견인이나 오프로드 주행이 잦으면 차축 정비 지침을 확인하세요."]);
    }
    return found(q,ref,"specific",note.join("|"),{sources:[...new Set([...refs,guide].filter(Boolean))],visits});
   }
  }

  // Legacy GM books. Keep the year, manufacturer and powertrain tied to each publication.
  if((us||ca)&&y>=2005&&y<=2017&&["Pontiac","Saturn","Hummer","GMC","Chevrolet"].includes(b)){
   if(b==="Pontiac"&&!kind){
    const vibe={"2005":"https://experience.gm.com/ownercenter/content/dam/gmownercenter/gmna/dynamic/manuals/2005/pontiac/vibe/2005_pontiac_vibe_owners.pdf#page=329","2006":"https://experience.gm.com/ownercenter/content/dam/gmownercenter/gmna/dynamic/manuals/2006/pontiac/vibe/2006_pontiac_vibe_owners.pdf#page=339","2007":"https://experience.gm.com/ownercenter/content/dam/gmownercenter/gmna/dynamic/manuals/2007/pontiac/vibe/2007_pontiac_vibe_owners.pdf#page=377","2008":"https://experience.gm.com/ownercenter/content/dam/gmownercenter/gmna/dynamic/manuals/2008/pontiac/vibe/2008_pontiac_vibe_owners.pdf#page=317","2009":"https://www.manualsdir.com/manuals/743987/pontiac-2009-vibe.html?page=277","2010":"https://experience.gm.com/ownercenter/content/dam/gmownercenter/gmna/dynamic/manuals/2010/pontiac/vibe/2010_pontiac_vibe_owners.pdf#page=271"}[y];
    if(vibe&&/^VIBE(?: AWD| GT)?$/.test(s))return found({oil:[us?5000:8000,3],rotate:[us?5000:8000,0]},vibe,"specific","Change oil and filter at the earlier time or distance. Tire rotation follows distance. See the maintenance schedule for the other checks.|機油和濾芯以時間或里程先到者為準。輪胎按里程對調。其他檢查請參閱手冊。|机油和滤芯以时间或里程先到者为准。轮胎按里程换位。其他检查请参阅手册。|기간과 주행거리 중 먼저 도달하는 기준에 맞춰 오일과 필터를 교환하세요. 타이어 위치 교환은 주행거리 기준입니다. 그 밖의 점검은 정비표를 확인하세요.");
    const wave={"2005":"https://www.manualslib.com/manual/3120013/Chevrolet-Pontiac-Wave-2005.html?page=277","2006":"https://www.manualslib.com/manual/3094162/Chevrolet-Pontiac-Wave-2006.html?page=316","2007":"https://www.manualslib.com/manual/3185549/Chevrolet-Pontiac-Wave-2007.html?page=375","2008":"https://www.manualslib.com/manual/738745/Pontiac-Pontiac-Wave-2008.html?page=335"}[y];
    const city=(ca&&wave&&/^WAVE(?: 5)?$/.test(s))?wave:y===2005&&s==="SUNFIRE"?"https://experience.gm.com/ownercenter/content/dam/gmownercenter/gmna/dynamic/manuals/2005/pontiac/sunfire/2005_pontiac_sunfire_owners.pdf#page=301":"";
    if(city)return found({oil:[us?3000:5000,3],...(/^WAVE/.test(s)&&[2006,2008].includes(y)?{timingBelt:[100000,0]}:{})},city,"specific",us?"These oil limits apply to short trips and city use. If none of the short-trip conditions apply, the highway limit is 7,500 miles or 12 months. Use the manual to choose your schedule.|下列機油週期適用於短途及市區行駛。若不符合任何短途條件，高速公路行駛的上限為 7,500 英里或 12 個月。請按手冊選擇週期。|下列机油周期适用于短途及市区驾驶。若不符合任何短途条件，高速公路行驶的上限为 7,500 英里或 12 个月。请按手册选择周期。|단거리와 시내 주행에 적용하는 오일 교환 기준입니다. 단거리 주행 조건에 하나도 해당하지 않으면 고속도로 주행 기준은 7,500마일 또는 12개월입니다. 사용 설명서에서 해당 정비표를 선택하세요.":"These oil limits apply to short trips and city use. For long highway trips, check the separate schedule in the manual.|下列機油週期適用於短途及市區行駛。長途高速行駛請參閱手冊中相應的保養表。|下列机油周期适用于短途及市区驾驶。长途高速行驶请参阅手册中相应的保养表。|단거리와 시내 주행에 적용하는 오일 교환 기준입니다. 장거리 고속도로 주행 시 사용 설명서의 별도 정비표를 확인하세요.");
   }
   const name=s.match(/^(?:MONTANA SV6|MONTANA|GRAND PRIX|GRAND AM|AZTEK|BONNEVILLE|G[3568]|GTO|PURSUIT|SOLSTICE|TORRENT|ASTRA|SKY|ION|RELAY|VUE HYBRID|AURA HYBRID|VUE|AURA|L300|H3T?|EXPRESS|SAVANA|SUBURBAN|YUKON)\b/)?.[0]||(us&&b==="Chevrolet"&&/^VAN 1500\/2500\b/.test(s)?"EXPRESS":"");
   const eligible=name&&(!kind&&!s.includes("HYBRID")||kind==="HEV"&&/^(VUE|AURA) HYBRID$/.test(name)&&/^2\.4 L\b/.test(engine))&&
    (!["YUKON","SUBURBAN"].includes(name)||/\b(?:2500|HD)\b/.test(s))&&
    !/\b(CNG|DIESEL|POLICE|SVX)\b/.test(s);
   if(eligible){
    const books={"Pontiac AZTEK":{"2005":"https://www.gmc.com/ownercenter/content/dam/gmownercenter/gmna/dynamic/manuals/2005/pontiac/aztek/2005_pontiac_aztek_owners.pdf#page=299"},
     "Pontiac BONNEVILLE":{"2005":"https://experience.gm.com/ownercenter/content/dam/gmownercenter/gmna/dynamic/manuals/2005/pontiac/bonneville/2005_pontiac_bonneville_owners.pdf#page=280"},
     "Pontiac GRAND AM":{"2005":"https://experience.gm.com/ownercenter/content/dam/gmownercenter/gmna/dynamic/manuals/2005/pontiac/grand_am/2005_pontiac_grand_am_owners.pdf#page=226"},
     "Pontiac GRAND PRIX":{"2005":"https://experience.gm.com/ownercenter/content/dam/gmownercenter/gmna/dynamic/manuals/2005/pontiac/grand_prix/2005_pontiac_grand_prix_owners.pdf#page=308",
      "2006":"https://experience.gm.com/ownercenter/content/dam/gmownercenter/gmna/dynamic/manuals/2006/pontiac/grand_prix/2006_pontiac_grand_prix_owners.pdf#page=325",
      "2007":"https://assets.gm.com/manuals/pontiac/2007_pontiac_grand_prix_owners.pdf#page=353"},
     "Pontiac MONTANA":{"2005":"https://experience.gm.com/ownercenter/content/dam/gmownercenter/gmna/dynamic/manuals/2005/pontiac/montana/2005_pontiac_montana_owners.pdf#page=342"},
     "Pontiac MONTANA SV6":{"2006":"https://www.gmc.com/ownercenter/content/dam/gmownercenter/gmna/dynamic/manuals/2006/pontiac/montana_sv6/2006_pontiac_montanasv6_owners.pdf#page=322",
      "2007":"https://manuals.plus/m/2fccb9a6d036b6d1b13e665b4d0576527a738a6aed89314a2ed75bb2098817a9"},
     "Pontiac PURSUIT":{"2005":"https://manuals.plus/m/48b63c48008ca4fb806e695a20334ccc89a404fe9fae2f7238701eb086454fa9.pdf#page=234",
      "2006":"https://dezosmanuals.com/wp-content/uploads/2021/09/2006-Pontiac-Persuit-OM.pdf#page=256"},
     "Pontiac GTO":{"2005":"https://assets.gm.com/manuals/pontiac/2005_pontiac_gto_owners.pdf#page=202",
      "2006":"https://experience.gm.com/ownercenter/content/dam/gmownercenter/gmna/dynamic/manuals/2006/pontiac/gto/2006_pontiac_gto_owners.pdf#page=206"},
     "Pontiac SOLSTICE":{"2007":"https://experience.gm.com/ownercenter/content/dam/gmownercenter/gmna/dynamic/manuals/2007/pontiac/solstice/2007_pontiac_solstice_owners.pdf#page=252",
      "2008":"https://experience.gm.com/ownercenter/content/dam/gmownercenter/gmna/dynamic/manuals/2008/pontiac/solstice/2008_pontiac_solstice_owners.pdf#page=215",
      "2009":"https://experience.gm.com/ownercenter/content/dam/gmownercenter/gmna/dynamic/manuals/2009/pontiac/solstice/2009_pontiac_solstice_owners.pdf#page=221",
      "2010":"https://contentdelivery.ext.gm.com/content/dam/cope/en_us/public/pdf_assets/active/owners_manuals_browse/2010/2k10solstice7886531082737177108.pdf#page=251"},
     "Pontiac G5":{"2007":"https://experience.gm.com/ownercenter/content/dam/gmownercenter/gmna/dynamic/manuals/2007/pontiac/g5/2007_pontiac_g5_owners.pdf#page=282",
      "2008":"https://experience.gm.com/ownercenter/content/dam/gmownercenter/gmna/dynamic/manuals/2008/pontiac/g5/2008_pontiac_g5_owners.pdf#page=250",
      "2009":"https://experience.gm.com/ownercenter/content/dam/gmownercenter/gmna/dynamic/manuals/2009/pontiac/g5/2009_pontiac_g5_owners.pdf#page=256",
      "2010":"https://dezosmanuals.com/wp-content/uploads/2021/09/2010-Pontiac-G5-OM.pdf#page=280"},
     "Pontiac G6":{"2006":"https://experience.gm.com/ownercenter/content/dam/gmownercenter/gmna/dynamic/manuals/2006/pontiac/g6/2006_pontiac_g6_owners.pdf#page=288",
      "2007":"https://experience.gm.com/ownercenter/content/dam/gmownercenter/gmna/dynamic/manuals/2007/pontiac/g6/2007_pontiac_g6_owners.pdf#page=328",
      "2009":"https://experience.gm.com/ownercenter/content/dam/gmownercenter/gmna/dynamic/manuals/2009/pontiac/g6/2009_pontiac_g6_owners.pdf#page=262"},
     "Pontiac G3":{"2010":"https://dezosmanuals.com/wp-content/uploads/2021/09/2010-Pontiac-G3-OM.pdf#page=242"},
     "Pontiac G8":{"2008":"https://www.buick.com/ownercenter/content/dam/gmownercenter/gmna/dynamic/manuals/2008/pontiac/g8/2008_pontiac_g8_owners.pdf#page=194"},
     "Pontiac TORRENT":{"2009":"https://assets.gm.com/manuals/pontiac/2009_pontiac_torrent_owners.pdf#page=302"},
     "Saturn ION":{"2005":"https://experience.gm.com/ownercenter/content/dam/gmownercenter/gmna/dynamic/manuals/2005/saturn/ion/2005_saturn_ion_owners.pdf#page=240",
      "2007":"https://experience.gm.com/ownercenter/content/dam/gmownercenter/gmna/dynamic/manuals/2007/saturn/ion/2007_saturn_ion_owners.pdf#page=288"},
     "Saturn RELAY":{"2007":"https://www.buick.com/ownercenter/content/dam/gmownercenter/gmna/dynamic/manuals/2007/saturn/relay/2007_saturn_relay_owners.pdf#page=426"},
     "Saturn VUE":{"2010":"https://www.chevrolet.com/ownercenter/content/dam/gmownercenter/gmna/dynamic/manuals/2010/saturn/vue/2010_saturn_vue_owners.pdf#page=276"},
     "Saturn AURA":{"2010":"https://www.dezosmanuals.com/wp-content/uploads/2021/09/2010-Saturn-Aura-OM.pdf#page=290"},
     "Saturn SKY":{"2007":"https://experience.gm.com/ownercenter/content/dam/gmownercenter/gmna/dynamic/manuals/2007/saturn/sky/2007_saturn_sky_owners.pdf#page=250",
      "2008":"https://experience.gm.com/ownercenter/content/dam/gmownercenter/gmna/dynamic/manuals/2008/saturn/sky/2008_saturn_sky_owners.pdf#page=213",
      "2009":"https://manuals.plus/m/9eb95c71ef7113393376a03226e842ab6ffad0ee6bf0fafd2e8ff346a6d57ff6",
      "2010":"https://dezosmanuals.com/wp-content/uploads/2021/09/2010-Saturn-Sky-OM.pdf#page=241"},
     "Saturn ASTRA":{"2008":"https://experience.gm.com/ownercenter/content/dam/gmownercenter/gmna/dynamic/manuals/2008/saturn/astra/2008_saturn_astra_owners.pdf#page=199",
      "2009":"https://www.carmanualsonline.info/saturn-astra-2009-owners-manual/?srch=mileage"},
     "Hummer H3":{"2009":"https://assets.gm.com/manuals/hummer/2009_hummer_h3_owners.pdf#page=252",
      "2010":"https://experience.gm.com/ownercenter/content/dam/gmownercenter/gmna/dynamic/manuals/2010/hummer/h3_suv/2010_hummer_h3_owners.pdf#page=277"},
     "Hummer H3T":{"2009":"https://assets.gm.com/manuals/hummer/2009_hummer_h3_owners.pdf#page=252",
      "2010":"https://experience.gm.com/ownercenter/content/dam/gmownercenter/gmna/dynamic/manuals/2010/hummer/h3t/2010_hummer_h3t_owners.pdf#page=277"},
     "Chevrolet EXPRESS":{"2005":"https://www.chevrolet.com/ownercenter/content/dam/gmownercenter/gmna/dynamic/manuals/2005/chevrolet/express_passenger/2005_chevrolet_express_owners.pdf#page=246",
      "2006":"https://www.chevrolet.com/ownercenter/content/dam/gmownercenter/gmna/dynamic/manuals/2006/chevrolet/express_passenger/2006_chevrolet_express_owners.pdf#page=270",
      "2007":"https://www.chevrolet.com/ownercenter/content/dam/gmownercenter/gmna/dynamic/manuals/2007/chevrolet/express_passenger/2007_chevrolet_express_owners.pdf#page=302",
      "2008":"https://www.chevrolet.com/ownercenter/content/dam/gmownercenter/gmna/dynamic/manuals/2008/chevrolet/express_passenger/2008_chevrolet_express_owners.pdf#page=264",
      "2011":"https://www.chevrolet.com/ownercenter/content/dam/gmownercenter/gmna/dynamic/manuals/2011/chevrolet/express_passenger/2011_chevrolet_express_owners.pdf#page=283",
      "2012":"https://www.chevrolet.ca/en/ownercenter/content/dam/gmownercenter/gmna/GMCC/dynamic/2012/chevrolet/express/en/2012_Chevrolet_Express_Manual_en_CA.pdf#page=274",
      "2013":"https://www.chevrolet.ca/en/ownercenter/content/dam/gmownercenter/gmna/GMCC/dynamic/2013/chevrolet/express/en/2013_Chevrolet_Express_Manual_en_CA.pdf#page=258",
      "2014":"https://www.chevrolet.ca/en/ownercenter/content/dam/gmownercenter/gmna/GMCC/dynamic/2014/chevrolet/express/en/2014_Chevrolet_Express_Manual_en_CA.pdf#page=260",
      "2015":"https://cdn.dealereprocess.org/cdn/servicemanuals/chevrolet/2015-express.pdf",
      "2016":"https://www.chevrolet.com/ownercenter/content/dam/gmownercenter/gmna/dynamic/manuals/2016/Chevrolet/Express/2k16express1stPrint.pdf#page=221",
      "2017":"https://www.chevrolet.com/ownercenter/content/dam/gmownercenter/gmna/dynamic/manuals/2017/Chevrolet/Express/Owner%27s%20Manual.pdf"},
     "Chevrolet SUBURBAN":{"2011":"https://www.chevrolet.com/ownercenter/content/dam/gmownercenter/gmna/dynamic/manuals/2011/chevrolet/suburban/2011_chevrolet_suburban_owners.pdf#page=385",
      "2012":"https://experience.gm.com/ownercenter/content/dam/gmownercenter/gmna/dynamic/manuals/2012/chevrolet/suburban/2012_chevrolet_suburban_owners.pdf#page=382",
      "2013":"https://www.chevrolet.com/ownercenter/content/dam/gmownercenter/gmna/dynamic/manuals/2013/chevrolet/suburban/2013_chevrolet_suburban_tahoe_owners.pdf#page=349"},
     "GMC SAVANA":{"2005":"https://experience.gm.com/ownercenter/content/dam/gmownercenter/gmna/dynamic/manuals/2005/gmc/savana_passenger/2005_gmc_savana_owners.pdf#page=254",
      "2006":"https://www.gmc.com/ownercenter/content/dam/gmownercenter/gmna/dynamic/manuals/2006/gmc/savana_passenger/2006_gmc_savana_owners.pdf#page=264",
      "2007":"https://www.carmanual.org/OwnersManual/gmc/2007_gmc_savana.pdf",
      "2008":"https://www.gmc.com/ownercenter/content/dam/gmownercenter/gmna/dynamic/manuals/2008/gmc/savana_passenger/2008_gmc_savana_owners.pdf#page=258",
      "2011":"https://www.gmc.com/ownercenter/content/dam/gmownercenter/gmna/dynamic/manuals/2011/gmc/savana_passenger/2011_gmc_savana_owner.pdf#page=283",
      "2012":"https://www.gmc.com/ownercenter/content/dam/gmownercenter/gmna/dynamic/manuals/2012/gmc/savana_passenger/2012_gmc_savana_owners.pdf#page=276",
      "2013":"https://www.gmc.com/ownercenter/content/dam/gmownercenter/gmna/dynamic/manuals/2013/gmc/savana_cargo_van/2013_gmc_savana_owners.pdf#page=257",
      "2014":"https://www.gmc.com/ownercenter/content/dam/gmownercenter/gmna/dynamic/manuals/2014/gmc/savana_passenger/2014_gmc_savana_owners.pdf#page=262",
      "2015":"https://experience.gm.com/ownercenter/content/dam/gmownercenter/gmna/dynamic/manuals/2015/gmc/savana_cargo_van/2k15savana1stPrint.pdf#page=242",
      "2016":"https://www.gmc.com/ownercenter/content/dam/gmownercenter/gmna/dynamic/manuals/2016/GMC/Savana%20Passenger/2k16savana2ndPrint.pdf#page=220",
      "2017":"https://www.gmc.com/ownercenter/content/dam/gmownercenter/gmna/dynamic/manuals/2017/GMC/Savana/2017-gmc-savana-owners-manual.pdf#page=224"},
     "GMC YUKON":{"2011":"https://www.gmc.com/ownercenter/content/dam/gmownercenter/gmna/dynamic/manuals/2011/gmc/yukon/2011_gmc_yukon_owners.pdf#page=389",
      "2012":"https://www.gmc.com/ownercenter/content/dam/gmownercenter/gmna/dynamic/manuals/2012/gmc/yukon/2012_gmc_yukon_owners.pdf#page=378",
      "2013":"https://www.gmc.com/ownercenter/content/dam/gmownercenter/gmna/dynamic/manuals/2013/gmc/yukon_xl/2013_gmc_yukon_owners.pdf#page=357"},
     "Saturn L300":{"2005":"https://www.carmanualsonline.info/saturn-l-series-2005-owners-manual/5/?srch=service"},
     "Saturn VUE HYBRID":{"2007":"https://www.carmanualsonline.info/saturn-vue-hybrid-2007-owners-manual/?srch=oil+change",
      "2008":"https://www.carmanualsonline.info/saturn-vue-hybrid-2008-owners-manual/34",
      "2009":"https://contentdelivery.ext.gm.com/content/dam/cope/en_us/public/pdf_assets/active/owners_manuals_browse/2009/2009SaturnVUEHybridOwnersManual.pdf#page=234"},
     "Saturn AURA HYBRID":{"2007":"https://www.carmanualsonline.info/saturn-aura-hybrid-2007-owners-manual/36",
      "2008":"https://www.carmanualsonline.info/saturn-aura-hybrid-2008-owners-manual/32",
      "2009":"https://contentdelivery.ext.gm.com/content/dam/cope/en_us/public/pdf_assets/active/owners_manuals_browse/2009/2k09auragreenhy.pdf#page=256"}};
    const book=books[b+" "+name]?.[y];
    if(book)return found({oil:[0,12]},book,"monitor","Follow the oil life reminder and change the oil and filter at least once a year. The date shown is the latest limit. See the manual for other service items.|請依照機油壽命提示更換機油和濾芯，最少每年一次。所示日期為最遲期限。其他保養項目請參閱手冊。|请按照机油寿命提示更换机油和滤芯，至少每年一次。所示日期为最晚期限。其他保养项目请参阅手册。|오일 수명 알림에 따르고, 늦어도 1년에 한 번은 오일과 필터를 교환하세요. 표시된 날짜는 최종 기한입니다. 나머지 정비 항목은 사용 설명서에서 확인하세요.");
   }
  }


  // Mopar maintenance charts and oil reminder limits. Covers only listed North American editions.
  if ((ca || us) && y >= 2011 && ["Dodge","Chrysler","Jeep","Ram"].includes(b)) {
   const family=b==="Dodge"&&/^CHALLENGER\b/.test(s)&&!ev&&parseFloat(engine)<6?"Challenger":
    b==="Chrysler"&&ca&&/^GRAND CARAVAN\b/.test(s)?"ChryslerGC":
    b==="Jeep"&&/^GLADIATOR\b/.test(s)&&/^3\.6\b/.test(engine)?"Gladiator":
    b==="Dodge"&&/^DURANGO\b/.test(s)?(parseFloat(engine)>=6?"DurangoS":"Durango"):
    b==="Dodge"&&/^CHARGER\b/.test(s)?(ev?"ChargerEV":"Charger"):"";
   const entry=({"Challenger":{"2021":["H","https://manuals.plus/m/345de546b47957205d9deba90e744859b812e7c8f4489eebd53eb64ee5535095"]},
    "ChryslerGC":{"2023":["H","https://manuals.plus/m/d45fcee44dc53ffd97e5ff6ad7c4114ccf872331c013e1905506a80b47b5fe14.pdf#page=1"]},
    "Gladiator":{"2027":["H","https://manuals.plus/m/681d215ed245e4768d725e6b1d4548a632b3442c3f9402960af50feaeb3ba83e","en-us-ca/2027/Jeep/Gladiator/106135_27_JT_OM_EN_USC_DIGITAL_E2.pdf#page=152"]},
    "Durango":{"2027":["L","https://manuals.plus/m/9ee9c4cf103781bc8cd4f6bba369ea67f80db06b1c41ecaba6b8b21406868190_optim.pdf#page=218"]},
    "DurangoS":{"2022":["S","https://manuals.plus/m/02f9be3fac8bf84345c0d21cbdb13a3f37e041a5aed28732330fc5c248661c45.pdf#page=39"],"2027":["S","https://manuals.plus/m/9ee9c4cf103781bc8cd4f6bba369ea67f80db06b1c41ecaba6b8b21406868190_optim.pdf#page=221"]},
    "Charger":{"2027":["H","https://manuals.plus/m/04fa53d467a7a23fe94728cf80373791dcb321b593de68f2aa2e8385f49a0f9f_optim.pdf#page=234"]},
    "ChargerEV":{"2027":["B","https://manuals.plus/m/04fa53d467a7a23fe94728cf80373791dcb321b593de68f2aa2e8385f49a0f9f_optim.pdf#page=233"]}})[family]?.[y];
   if(entry){
    const [key,...books]=entry;
    const refs=books.map(p=>p.startsWith("https://")?p:"https://vehicleinfo.mopar.com/assets/publications/"+p);
    const ref=refs[0];
    const limit=(miles,km,months)=>[us?miles:km,months];
    const isEV=key==="B"||key==="R";
    const intervals={S:limit(6000,10000,6),H:limit(10000,16000,12),L:limit(7500,12000,12)};
    const q=isEV?{rotate:limit(10000,16000,0)}:{oil:intervals[key]};
    if(key==="B"||family==="Charger")q.brakeFluid=[0,24];
    const note=isEV?
      ["Rotate sooner if tread depths differ by 2/32 inch (1.5 mm). Follow the manual for your wheel sizes. Some front and rear tires cannot trade places.","如胎紋深度相差 1.5 毫米（2/32 吋），請提早換位。依手冊確認輪胎尺寸，部分車型的前後輪不能互換。","如胎纹深度相差 1.5 毫米（2/32 英寸），请提前换位。请按手册确认轮胎尺寸，部分车型的前后轮不能互换。","타이어 홈의 깊이 차이가 2/32인치(1.5 mm)에 이르면 위치를 더 일찍 바꾸세요. 휠 규격에 맞는 방법은 사용 설명서를 확인하세요. 앞뒤 타이어를 서로 바꿀 수 없는 차도 있습니다."]:
      ["The oil interval is a maximum. Follow an earlier oil change reminder. Check the manual for shorter limits in demanding conditions.","換油週期是上限。如換油提示較早亮起，請按提示換油。嚴苛用車環境下，請查閱手冊列明的較短週期。","换油周期是上限。如果换油提示提前亮起，请按提示换油。严苛用车环境下，请查阅手册列出的较短周期。","오일 교환 주기는 최대 허용 간격입니다. 오일 교환 알림이 먼저 뜨면 그에 따르세요. 가혹 조건에서는 사용 설명서에 나온 더 짧은 교환 주기를 확인하세요."];
    function append(a){a.forEach((t,i)=>note[i]+=" "+t);}
    if("HL".includes(key))append(["The 350 engine-hour limit includes idling.","引擎運轉上限為 350 小時，包括怠速時間。","发动机运行上限为 350 小时，包括怠速时间。","엔진 가동 시간 상한인 350시간에는 공회전 시간도 포함됩니다."]);
    if(books.some(p=>p.startsWith("https://")))append(["Sources include an archived copy of the manufacturer’s manual.","資料來源包括原廠手冊的存檔副本。","资料来源包括原厂手册的存档副本。","제조사 사용 설명서의 보관본도 참고했습니다."]);
    return found(q,ref,"specific",note.join("|"),{sources:[...new Set([...refs,guide].filter(Boolean))]});
   }
  }
  // Additional regional, fleet and specialty Ford-family schedules.
  if(c==="MX"&&b==="Lincoln"&&y>=2025&&y<=2026&&/^(AVIATOR|CORSAIR|NAVIGATOR|NAUTILUS)\b/.test(s))
   return found({visit:[15000,12],air:[30000,24],cabin:[30000,24]},"https://www.lincoln.mx/propietarios/servicio-lincoln/","brand","Lincoln Mexico’s schedule from 2020 onward. Cabin filter where fitted.|適用於 2020 年起的墨西哥林肯車款。冷氣濾網僅限配備車型。|适用于 2020 年起的墨西哥林肯车型。空调滤芯仅限配备车型。|2020년부터 적용되는 링컨 멕시코의 정비 기준입니다. 에어컨 필터는 장착 차량에만 해당합니다.");
  if((us||ca)&&["Ford","Lincoln","Mercury"].includes(b)&&kind!=="FCEV"&&kind!=="Diesel"&&!/SUPER DUTY|CNG|DARK HORSE SC/.test(s)){
   const name=s.replace(/[^A-Z0-9]/g,""),base="https://www.fordservicecontent.com/Ford_Content/catalog/owner_guides/";
   const old=(q,file,hours=false)=>found(q,file.startsWith("https:")?file:base+file,"specific",hours?"Observe the manual’s 200 engine-hour limit where specified. Long idling can bring service forward.|依手冊指定的 200 引擎小時上限。長時間怠速可能需提早保養。|依手册指定的 200 发动机小时上限。长时间怠速可能需提早保养。|사용 설명서에 엔진 가동 시간 200시간 제한이 명시돼 있다면 그 기준을 지키세요. 장시간 공회전하면 정비 시기가 앞당겨질 수 있습니다.":"Selected normal-use intervals. Severe use may require earlier service.|一般使用的部分週期。嚴苛使用可能需要提早保養。|一般使用的部分周期。严苛使用可能需要提早保养。|일반 주행 기준의 일부 정비 주기입니다. 가혹 조건에서는 더 일찍 정비해야 할 수 있습니다.");
   if(ca&&/^E[123]50/.test(name)&&[2005,2006].includes(y))return old({oil:[10000,6]},y===2005?"05tciig3e.pdf":"06tciig2e.pdf");
   if(ca&&/^(FREESTAR|FREESTYLE|GRANDMARQUIS)/.test(name)&&y===2006)return old({oil:[10000,6]},"06cciig1e.pdf");
   if(us&&/^(FOCUS|E[123]50|AVIATOR|CROWNVIC)/.test(name)&&y>=2005&&y<=2007)return old(/POLICE/.test(name)?{oil:[3000,3]}:{oil:[5000,6],oilSevere:[3000,3]},["05frdmg4e.pdf","06frdmg3e.pdf","07frdmg1e.pdf"][y-2005],true);
   if(us&&y===2007&&/^(EDGE|MKX|MKZ)/.test(name))return old({oil:[7500,6],oilSevere:[5000,6]},"07nmgmg1e.pdf",true);
   if(us&&/^GT(?:2WD)?$/.test(name)&&[2005,2006].includes(y))return old({oil:[5000,12]},y===2005?"https://device.report/m/a8d4eb2b2894bfcfb14f6510325ffc1c92c3c1fc4674cf90968dbf230b60b187":"06gtoog1e.pdf");
   if(us&&/^MARINERHYBRID/.test(name)&&[2006,2007,2009,2010].includes(y))return old({oil:[10000,12]},String(y).slice(2)+"hmrog1e.pdf",true);
   if(us&&/^MILANHYBRID/.test(name)&&y===2010)return old({oil:[10000,12]},"10mhyog1e.pdf",true);
   const key=name.match(/^(?:MUSTANGGTD|MUSTANGMACHE|MUSTANG|F150LIGHTNING|FOCUSELECTRIC|TRANSITCONNECT|T150|FUSIONHYBRID|FUSIONSPECIAL|ESCAPE|EXPLORER|RANGER|BRONCOSPORT|BRONCO|ECOSPORT|FLEX|CONTINENTAL|MKT|MKZHYBRID|SHELBYGT350|SHELBYGT500|NAUTILUS|CORSAIR|AVIATOR|CROWNVIC|GRANDMARQUIS|MILAN|GT)/)?.[0]?.replace("T150","TRANSIT").replace("FUSIONSPECIAL","FUSIONHYBRID");
   const item={
    "MUSTANG2023":["https://www.fordservicecontent.com/Ford_Content/Catalog/owner_information/2023_Ford_Mustang_Owners_Manual_version_1_om_EN-US.pdf","pacbvo"],
    "BRONCO2022":["https://www.fordservicecontent.com/Ford_Content/Catalog/owner_information/2022-Ford-Bronco-Owners-Manual-version-1_om_EN_USA_10_2021.pdf","pacbyo"],
    "ESCAPE2024":["https://www.fordservicecontent.com/Ford_Content/Catalog/owner_information/2024_Ford_Escape_Owners_Manual_version_1_om_EN-US.pdf","ptbyo"],
    "EXPLORER2026":["https://device.report/m/540363699e36306a63bee8b7d803d459144bbdaff4cdc531c4c3af04b6137e81","pactbyo"],
    "RANGER2023":["https://www.fordservicecontent.com/Ford_Content/Catalog/owner_information/2023_Ford_Ranger_Owners_Manual_version_1_om_EN-US.pdf","pacv"],
    "EXPLORER2023":["https://www.fordservicecontent.com/Ford_Content/Catalog/owner_information/2023_Ford_Explorer_Owners_Manual_version_1_om_EN-US.pdf","pactbyo"],
    "ECOSPORT2019":["https://www.carmanualsonline.info/ford-ecosport-2019-owners-manual/40","paco"],
    "MUSTANG2021":["https://www.fordservicecontent.com/Ford_Content/Catalog/owner_information/2021-Ford-Mustang-Owners-Manual-version-2_om_EN-US_03_2021.pdf","pac"],
    "FOCUSELECTRIC2018":["https://www.fordservicecontent.com/Ford_Content/Catalog/owner_information/2018-Ford-Focus-Electric-Owner-Manual-version-1_om_EN-US_08_2017.pdf","ec"],
    "GT2018":["https://www.fordservicecontent.com/Ford_Content/Catalog/owner_information/2018-Ford-GT-Owners-Manual-version-1_om_EN-US_01_2018.pdf","z"],
    "TRANSIT2017":["https://www.fordservicecontent.com/Ford_Content/Catalog/owner_information/2017-Ford-Transit-Owners-Manual-version-2_om_EN-US_EN-CA_01_2017.pdf","ptxo"],
    "F150LIGHTNING2022":["https://www.fordservicecontent.com/Ford_Content/Catalog/owner_information/2022-Ford-F-150-Lightning-Owners-Manual-version-1_om_EN-US_03_2022.pdf","ebc"],
    "F150LIGHTNING2023":["https://www.fordservicecontent.com/Ford_Content/Catalog/owner_information/2023_Ford_F-150_Lightning_Owners_Manual_version_1_om_EN-US.pdf","ebc"],
    "CONTINENTAL2017":["https://www.carmanualsonline.info/lincoln-continental-2017-owners-manual/52","pactxo"],
    "CONTINENTAL2018":["https://www.carmanualsonline.info/lincoln-continental-2018-owners-manual/3/?srch=maintenance+schedule","pacto"],
    "NAUTILUS2026":["https://www.fordservicecontent.com/Ford_Content/vdirsnet/OwnerManual/Home/Content?ProcUid=G2426440&Uid=G2426439&buildtype=web&countryCode=USA&div=l&languageCode=en&userMarket=USA&vFilteringEnabled=False&variantid=10626","pactbvo"],
    "BRONCO2026":["https://www.fordservicecontent.com/Ford_Content/vdirsnet/OwnerManual/Home/Content?ProcUid=G2426436&Uid=G2426435&buildtype=web&countryCode=USA&div=f&languageCode=en&moidRef=G1450382&userMarket=CAN&vFilteringEnabled=False&variantid=10832","pactbyo"],
    "RANGER2026":["https://carmanuals2.com/ford/ranger-2026-owner-s-manual-140171/page-543/","o"],
    "CORSAIR2025":["https://device.report/m/5ae5c93138f32f5d16892e3c53cbc1e5786ac27ff0219b4cc10e47e512184819","ob"],
    "AVIATOR2026":["https://www.notice-facile.com/en/manual/1445272/lincoln%252Baviator-2026","tbyoca"],
    "AVIATOR2027":["https://www.notice-facile.com/en/manual/1709301/lincoln%2Baviator-2027","tbyoca"],
    "MKZHYBRID2011":["https://www.manualzz.com/doc/23523634/lincoln-2011-mkz-hybrid-owner-s-guide","cx"],
    "SHELBYGT3502019":["https://www.manualslib.com/manual/1615232/Ford-Mustang-Shelby-Gt350-2019.html?page=61","ox"],
    "SHELBYGT5002022":["https://manuals.plus/m/80cef4284b808adbe35c896fc01dfc200108fb7d7cad06c45f76beb284d5b307","ob"],
    "SHELBYGT5002020":["https://www.scribd.com/document/475861797/Shelby-GT500-2020-Supplement-Manual","pac"],
    "MKZHYBRID2012":["https://www.carmanualsonline.info/lincoln-mkz-hybrid-2012-owners-manual/?srch=Air+filter","x"],
    "MUSTANGGTD2025":["https://www.fordservicecontent.com/Ford_Content/vdirsnet/OwnerManual/Home/Content?ProcUid=G2441143&Uid=G2441146&buildtype=web&countryCode=USA&div=f&languageCode=en&moidRef=G1450382&userMarket=CAN&vFilteringEnabled=False&variantid=10263","pay"],
    "MUSTANGGTD2026":["https://www.fordservicecontent.com/Ford_Content/vdirsnet/OwnerManual/Home/Content?ProcUid=G2441143&Uid=G2441146&buildtype=web&countryCode=USA&div=f&languageCode=en&moidRef=G1450382&userMarket=USA&vFilteringEnabled=False&variantid=10863","pay"],
    "MILAN2011":["https://www.fordservicecontent.com/Ford_Content/catalog/owner_guides/11mhyog1e.pdf","pcxo"],
    "GRANDMARQUIS2011":["https://www.fordservicecontent.com/Ford_Content/catalog/owner_guides/11croog3e.pdf","n"],
    "CROWNVIC2011":["https://www.fordservicecontent.com/Ford_Content/catalog/owner_guides/11croog3e.pdf","n"],
    "MKT2016":["https://www.fordservicecontent.com/Ford_Content/Catalog/owner_information/2016-Lincoln-MKT-Owners-Manual-version-1_om_EN-US_10_2015.pdf","l"],
    "MKT2017":["https://www.fordservicecontent.com/Ford_Content/Catalog/owner_information/2017-Lincoln-MKT-Owners-Manual-version-1_om_EN-US_EN-CA_09_2016.pdf","l"],
    "MKT2018":["https://www.fordservicecontent.com/Ford_Content/Catalog/owner_information/2018-Lincoln-MKT-Owner-Manual-version-1_om_EN-US_05_2017.pdf","l"],
    "MKT2019":["https://www.fordservicecontent.com/Ford_Content/Catalog/owner_information/2019-Lincoln-MKT-Owners-Manual-version-2_om_EN-US-EN-CA_07_2018.pdf","l"],
    "FUSIONHYBRID2019":["https://www.fordservicecontent.com/Ford_Content/Catalog/owner_information/2019-Ford-Fusion-Hybrid-Energi-Owners-Manual-version-1_om-EN-US_06_2018.pdf","j"],
    "FUSIONHYBRID2020":["https://www.fordservicecontent.com/Ford_Content/Catalog/owner_information/2020-Ford-Fusion-Hybrid-Energi-Owners-Manual-version-2_om_EN-US_12_2019.pdf","j"],
    "TRANSITCONNECT2014":["https://www.fordservicecontent.com/Ford_Content/Catalog/owner_information/2014-Transit-Connect-Owners-Manual-version-2_om_EN-US_03_2014.pdf","l"],
    "TRANSITCONNECT2015":["https://www.fordservicecontent.com/Ford_Content/Catalog/owner_information/2015-Transit-Connect-Owners-Manual-version-1_om_EN-US_08_2014.pdf","l"],
    "FLEX2017":["https://www.fordservicecontent.com/Ford_Content/Catalog/owner_information/2017-Ford-Flex-Owners-Manual-version-1_om_EN-US_EN-CA_09_2016.pdf","pactxo"]
   }[key+y];
   if(item&&(!/POLICE/.test(s))&&(key!=="MILAN"||/HYBRID/.test(s))){
    const [url,flags]=item,has=x=>flags.includes(x),mi=(a,z,m=0)=>[us?a:z,m],q={};
    const phev=kind==="PHEV"||/ENERGI/.test(s),hybrid=phev||kind==="HEV"||/HYBRID|HEV/.test(s);
    const sport=/RAPTOR|MACH 1|DARK HORSE/.test(s);
    if(has("l")||has("j")){
     if(/LIVERY|TAXI|SPECIAL SERVICE/.test(s)){
      q.plug=mi(60000,96000);
      if(has("l"))q.at=mi(30000,48000);
      if(!phev)q.oil=mi(10000,16000,12);
      return found(q,url,"specific","For extensive idling and low-speed fleet duty. Follow earlier oil reminders.|僅適用於長時間怠速和低速行駛的車隊用車。請依照較早的換油提示。|仅适用于长时间怠速和低速行驶的车队用车。请依照较早的换油提示。|장시간 공회전이나 저속 운행이 많은 업무용 차량 기준입니다. 오일 교환 알림이 먼저 뜨면 그에 따르세요.");
     }
    }else if(has("z")){
     q.cabin=mi(10000,16000,24);
     q.air=mi(15000,24000,36);
     q.plug=mi(45000,72000);
     q.brakeFluid=mi(10000,16000,24);
    }else if(has("e")&&ev){
     q.cabin=mi(20000,32000);
     q.visit=mi(10000,16000,12);
     if(has("b"))q.brakeFluid=[0,36];
    }else if(!has("e")&&!ev&&!/SPECIAL SERVICE/.test(s)){
     if(has("c"))q.cabin=mi(20000,32000);
     if(has("a"))q.air=mi(30000,48000);
     if(has("b"))q.brakeFluid=[0,36];
     if(!sport){
      if(has("o")&&!phev)q.oil=hybrid&&y>=2020?[0,12]:mi(10000,16000,12);
      if(has("n"))q.plug=mi(105000,168000);
      if(has("p"))q.plug=mi(100000,160000);
      if(has("x"))q.cool=[us?100000:160000,72,us?50000:80000,36];
      if(has("v")||has("y"))q.cool=[us?200000:has("v")?320000:322000,120,us?100000:160000,60];
      if(has("t")&&/^A(?:[SM]?\d|utomatic)/i.test(r.gear))q.at=mi(150000,240000);
     }
    }
    if(Object.keys(q).length)return found(q,url,q.oil?"monitor":"specific","Selected normal-use items. Follow earlier dashboard reminders and the supplement for your engine or performance model. Equipment, towing, long idling, track use and dusty roads can change these limits.|以下只列一般使用的部分項目。請依照較早出現的儀錶提示和引擎或性能版補充手冊。裝備、拖車、長時間怠速、賽道或多塵路況可能影響週期。|以下只列一般使用的部分项目。请依照较早出现的仪表提示和发动机或性能版补充手册。装备、拖车、长时间怠速、赛道或多尘路况可能影响周期。|일반 주행 기준의 일부 항목입니다. 계기판에 먼저 뜨는 알림과 해당 엔진 또는 고성능 모델의 보충 안내서를 따르세요. 장비, 견인, 장시간 공회전, 서킷 주행, 먼지 많은 도로에 따라 정비 기한이 달라질 수 있습니다.");
   }
  }

  // Oil-life cap only. A low engine runtime can extend the interval on Volt and ELR.
  if((ca||us)&&/^(?:P?HEV)$/.test(kind)&&["Buick","GMC","Cadillac","Chevrolet"].includes(b)){
    const family=s.match(/^(?:(?:K|C)1500 )?(SILVERADO|SIERRA|TAHOE|YUKON|ESCALADE|VOLT|ELR|MALIBU|IMPALA|REGAL|LACROSSE)\b/)?.[1]?.toLowerCase();
    const ref=family&&{
      "tahoe": {
        2008: "https://experience.gm.com/ownercenter/content/dam/gmownercenter/gmna/dynamic/manuals/2008/chevrolet/tahoe/2008_chevrolet_tahoe_owners.pdf#page=494",
        2009: "https://www.carmanualsonline.info/chevrolet-tahoe-2009-3-g-owners-manual/53",
        2010: "https://www.carmanualsonline.info/chevrolet-tahoe-2010-3-g-owners-manual/56/",
        2011: "https://www.chevrolet.com/ownercenter/content/dam/gmownercenter/gmna/dynamic/manuals/2011/chevrolet/suburban/2011_chevrolet_suburban_owners.pdf#page=385",
        2012: "https://experience.gm.com/ownercenter/content/dam/gmownercenter/gmna/dynamic/manuals/2012/chevrolet/suburban/2012_chevrolet_suburban_owners.pdf#page=382",
        2013: "https://www.chevrolet.com/ownercenter/content/dam/gmownercenter/gmna/dynamic/manuals/2013/chevrolet/suburban/2013_chevrolet_suburban_tahoe_owners.pdf#page=349"
      },
      "yukon": {
        2008: "https://www.carmanualsonline.info/gmc-yukon-2008-owner-s-manual/39",
        2009: "https://experience.gm.com/ownercenter/content/dam/gmownercenter/gmna/dynamic/manuals/2009/gmc/yukon/2009_gmc_yukon_owners.pdf#page=522",
        2010: "https://www.notice-facile.com/en/manual/2100355/gmc%2Byukon-2010",
        2011: "https://www.gmc.com/ownercenter/content/dam/gmownercenter/gmna/dynamic/manuals/2011/gmc/yukon/2011_gmc_yukon_owners.pdf#page=389",
        2012: "https://www.gmc.com/ownercenter/content/dam/gmownercenter/gmna/dynamic/manuals/2012/gmc/yukon/2012_gmc_yukon_owners.pdf#page=378",
        2013: "https://www.gmc.com/ownercenter/content/dam/gmownercenter/gmna/dynamic/manuals/2013/gmc/yukon_xl/2013_gmc_yukon_owners.pdf#page=357"
      },
      "escalade": {
        2009: "https://www.notice-facile.com/en/manual/1622730/cadillac%2Bescalade-hybrid-2009",
        2010: "https://www.manualzz.com/doc/64095319/cadillac-escalade-2010-manual?lang=ta",
        2011: "https://manuals.plus/m/2d03c00bdcef4921188b038c2696658c259b7e36526d030769d890cfea481fcb",
        2012: "https://www.carmanualsonline.info/cadillac-escalade-2012-3-g-owners-manual/?srch=oil+change",
        2013: "https://experience.gm.com/ownercenter/content/dam/gmownercenter/gmna/dynamic/manuals/2013/cadillac/escalade/2013_cadillac_escalade_owners.pdf#page=377"
      },
      "silverado": {
        2005: "https://manualzz.com/doc/57466070/chevrolet-silverado-2005-owner-s-manual",
        2006: "https://manuals.plus/m/a6ff76229b828019373e111e531bbca268ce29310c142edf5fea9395e9b47234",
        2007: "https://www.notice-facile.com/en/manual/2096526/chevrolet%2Bsilverado-classic-2007",
        2009: "https://experience.gm.com/ownercenter/content/dam/gmownercenter/gmna/dynamic/manuals/2009/chevrolet/silverado_1500/2009_chevrolet_silverado_owners.pdf#page=428",
        2011: "https://www.chevrolet.com/ownercenter/content/dam/gmownercenter/gmna/dynamic/manuals/2011/chevrolet/silverado_2500hd/2011-chevrolet-silverado-owners-manual.pdf#page=418",
        2012: "https://www.carmanualsonline.info/chevrolet-silverado-2012-2-g-owners-manual/?srch=oil+level",
        2013: "https://www.carmanualsonline.info/chevrolet-silverado-1500-2013-owners-manual/10/?srch=service",
        2018: "https://www.carmanualsonline.info/chevrolet-silverado-1500-2018-owners-manual/35"
      },
      "sierra": {
        2005: "https://manualzz.com/doc/22951197/gmc-sierra-1500-2005-owner-s-manual",
        2006: "https://manualzz.com/doc/68057858/gmc-sierra-2006-manual",
        2007: "https://manualzz.com/doc/53329100/gmc-sierra-classic-2007-owner-s-manual",
        2009: "https://www.carmanualsonline.info/gmc-sierra-1500-2009-owners-manual/?srch=service+reset",
        2010: "https://www.notice-facile.com/en/manual/2099050/gmc%2Bsierra-2010",
        2011: "https://www.carmanualsonline.info/gmc-sierra-1500-2011-owners-manual/?srch=once+a+year",
        2012: "https://www.carmanualsonline.info/gmc-sierra-1500-2012-owners-manual/50",
        2013: "https://www.carmanualsonline.info/gmc-sierra-2013-owner-s-manual/48",
        2016: "https://contentdelivery.ext.gm.com/content/dam/cope/en_us/public/pdf_assets/active/owners_manuals_browse/2k16sierra2ndPrint.pdf",
        2017: "https://www.carmanualsonline.info/gmc-sierra-2017-owner-s-manual/?srch=Oil+change",
        2018: "https://www.carmanualsonline.info/gmc-sierra-2018-owner-s-manual/4/?srch=maintenance"
      },
      "lacrosse": {
        2012: "https://www.carmanualsonline.info/buick-lacrosse-2012-owner-s-manual/3/?srch=check+engine",
        2014: "https://www.carmanualsonline.info/buick-lacrosse-2014-owner-s-manual/35",
        2015: "https://manuals.plus/m/fc11884ca4bba96340f066b495df89fdf5561d6fb8fc0084f0c285f6d6e9cd21",
        2016: "https://www.carmanualsonline.info/buick-lacrosse-2016-owner-s-manual/?srch=service+interval",
        2018: "https://www.carmanualsonline.info/buick-lacrosse-2018-owner-s-manual/24",
        2019: "https://www.carmanualsonline.info/buick-lacrosse-2019-owner-s-manual/33"
      },
      "regal": {
        2013: "https://www.carmanualsonline.info/buick-regal-2013-owner-s-manual/?srch=transmission+fluid",
        2014: "https://manualzz.com/doc/o/1ep4y0/buick-2014-regal-owner-manual-service-and-maintenance",
        2015: "https://manualzz.com/doc/60196243/buick-regal-2015-owner-manual",
        2016: "https://www.carmanualsonline.info/buick-regal-2016-owner-s-manual/31"
      },
      "malibu": {
        2008: "https://www.notice-facile.com/en/manual/2095497/chevrolet%2Bmalibu-hybrid-2008",
        2009: "https://contentdelivery.ext.gm.com/content/dam/cope/en_us/public/pdf_assets/active/owners_manuals_browse/2009/2k09malibuhybrid.pdf#page=256",
        2010: "https://dezosmanuals.com/wp-content/uploads/2021/09/2010-Chevrolet-Malibu-Hybrid-OM.pdf#page=276",
        2013: "https://manualzz.com/doc/31149608/chevrolet-2013-malibu-owner-s-manual",
        2014: "https://www.carmanualsonline.info/chevrolet-malibu-2014-8-g-owners-manual/?srch=maintenance+schedule",
        2016: "https://www.carmanualsonline.info/chevrolet-malibu-2016-8-g-owners-manual/30",
        2017: "https://www.carmanualsonline.info/chevrolet-malibu-2017-9-g-owners-manual/?srch=oil+temperature",
        2018: "https://www.carmanualsonline.info/chevrolet-malibu-2018-owner-s-manual/4/?srch=oil",
        2019: "https://manualzz.com/doc/53430818/chevrolet-2019-malibu-owner-s-manual"
      },
      "impala": {
        2014: "https://manuals.plus/m/9b4d020193fa5df24acfdeb726d2624301e26759588eb2c86cdd5f083cf90ff4"
      },
      "volt": {
        2011: "https://techcrunch.com/wp-content/uploads/2010/12/2011_chevrolet_volt_owners.pdf",
        2012: "https://www.manualzz.com/doc/53856822/chevrolet-2012-volt-owner-manual",
        2013: "https://manuals.plus/m/7e25112a2936125864e201a49de4d818f78cc64d9701c3a301fbafc0f564c8eb",
        2014: "https://www.chevrolet.com/ownercenter/content/dam/gmownercenter/gmna/dynamic/manuals/2014/chevrolet/volt/2014_chevrolet_volt_owners.pdf",
        2015: "https://manuals.plus/m/83be9ad277c4448589adc10f95291d824586a11db3b02eee2eaa2f8479129fd2",
        2016: "https://manuals.plus/m/0e2c38e189dd781d6343676160db7f1d6046bd4de718d824042ca17491a54790",
        2017: "https://www.carmanualsonline.info/chevrolet-volt-2017-2-g-owners-manual/?srch=service+interval",
        2018: "https://www.carmanualsonline.info/chevrolet-volt-2018-owner-s-manual/?srch=service+interval",
        2019: "https://contentdelivery.ext.gm.com/content/dam/cope/en_us/public/pdf_assets/active/owners_manuals_browse/19_CHEV_Volt_OM_en_US_U_84044803B_2018NOV13_2P.pdf"
      },
      "elr": {
        2014: "https://www.carmanualsonline.info/cadillac-elr-2014-owner-s-manual/?srch=mileage",
        2015: "https://www.carmanualsonline.info/cadillac-elr-2015-owners-manual/?srch=oil+level",
        2016: "https://www.carmanualsonline.info/cadillac-elr-2016-owners-manual/25"
      }
    }[family]?.[y];
    if(ref)return found({oil:[0,/^(?:volt|elr)$/.test(family)?24:12]},ref,"monitor","Change the engine oil and filter when the oil life display calls for it, or at the calendar limit if that comes first. See the owner’s manual and any hybrid supplement for other service items.|按機油壽命提示或到達期限時更換機油和濾芯，以較早者為準。其他保養項目請參閱車主手冊和混能車補充手冊（如有）。|按机油寿命提示或到达期限时更换机油和滤芯，以较早者为准。其他保养项目请参阅车主手册和混合动力车补充手册（如有）。|오일 수명 표시가 교환을 알릴 때와 달력상 교환 기한 중 먼저 도래하는 때에 엔진 오일과 필터를 교환하세요. 다른 항목은 사용 설명서와 하이브리드 보충 안내서를 확인하세요.");
  }


  if(ca&&ev&&["Chevrolet","Cadillac","GMC"].includes(b)||(ca||us)&&((b==="Chevrolet"&&/^CORVETTE\b/.test(s))||(b==="Cadillac"&&/^CT[45]-V BLACKWING\b/.test(s)))){
    const family=s.split(/[- ]/)[0];
    const ref={
      "SPARK": {
        2014: "https://www.manualslib.com/manual/3795896/Chevrolet-Spark-Ev-2014.html",
        2015: "https://manuals.plus/m/9a18585bd2976959af5d2feb9c3568372ec78de214cdc8a475bec7e94fbcb97d",
        2016: "https://manuals.plus/m/7677ef960d3ebf18d9e8f5d3e8e536dcdd5d92489fc1eee070630e2b1c6df049"
      },
      "BOLT": {
        2017: "https://www.carmanualsonline.info/chevrolet-bolt-ev-2017-owner-s-manual/3/?srch=maintenance",
        2021: "https://www.carmanualsonline.info/chevrolet-bolt-ev-2021-owner-s-manual/?srch=maintenance+schedule",
        2027: "https://contentdelivery.ext.gm.com/content/dam/cope/en_us/public/pdf_assets/active/owners_manuals_browse/27_CHEV_Bolt_OM_en_US_U_19985716B_2026JAN05_2P.pdf#page=275"
      },
      "BLAZER": {
        2024: "https://manuals.plus/m/ab30edc951414a003a7aac44efae1e58aee315e26248544dde6ba2df269e96d2",
        2025: "https://contentdelivery.ext.gm.com/content/dam/cope/en_us/public/pdf_assets/active/owners_manuals_browse/25_CHEV_Blazer_EV_OM_en_US_U_18108609D_2025AUG04.pdf#page=329"
      },
      "EQUINOX": {
        2025: "https://contentdelivery.ext.gm.com/content/dam/cope/en_us/public/pdf_assets/active/owners_manuals_browse/25_CHEV_Equinox_EV_OM_en_US_U_18247401D_2025AUG04.pdf#page=325"
      },
      "SILVERADO": {
        2024: "https://www.carmanualsonline.info/chevrolet-silverado-ev-2024-owners-manual/39",
        2025: "https://manuals.plus/m/29f37f453a1e92e49b1bb0855cc1a8c2f568a781264d80662dda4a7a99d44771"
      },
      "SIERRA": {
        2025: "https://manuals.plus/m/8cb75ce5f86ea57827a9039e598e6fafb5c6e173038ec1cd0482be29774e2a6f"
      },
      "HUMMER": {
        2025: "https://manuals.plus/m/ce1c6a9f680dd6d8069beff16f692b879b750a22701807f2ad7dc624ed6f173a"
      },
      "LYRIQ": {
        2023: "https://manuals.plus/m/9e78199545e9e28ad18bc2d9820bb31032c1fd05144277992d4c4e300f3cd53f"
      },
      "OPTIQ": {
        2025: "https://manuals.plus/m/eb431708d0a7e91778195880c5b455f249ad0980cd28c8253b5ece3b2b6e9e44",
        2026: "https://manuals.plus/m/9821285a984a808c7c6fd3d49c95cf38c06b80c46c0fc94a1fc60131e8b844b6"
      },
      "CELESTIQ": {
        2025: "https://manuals.plus/m/2d5ff73329cec7d10acefcabcd6b041362b753d3333e5ce060909e9a6a5bde30",
        2026: "https://manuals.plus/m/15616a8984d3ff9dc12601f7592625097bc749ee93bbd80c906e1e5272e9d5af"
      },
      "CT4": {
        2022: "https://www.carmanualsonline.info/cadillac-ct4-2022-owners-manual/34",
        2023: "https://www.carmanualsonline.info/cadillac-ct4-2023-owners-manual/39"
      },
      "CT5": {
        2022: "https://www.carmanualsonline.info/cadillac-ct5-2022-owners-manual/42/",
        2023: "https://www.carmanualsonline.info/cadillac-ct5-2023-owners-manual/39/"
      },
      "CORVETTE": {
        2024: "https://www.carmanualsonline.info/chevrolet-corvette-2024-owners-manual/32",
        2025: "https://contentdelivery.ext.gm.com/content/dam/cope/en_ca/public/pdf_assets/active/owners_manuals_browse/25.5_CHEV_Corvette_OM_en_US_U_19087388A_2025MAR10.pdf#page=335",
        2026: "https://contentdelivery.ext.gm.com/content/dam/cope/en_us/public/pdf_assets/active/owners_manuals_browse/26_CHEV_Corvette_OM_en_US_U_18519895B_2025%20OCT31_2P.pdf#page=345"
      }
    }[family]?.[y];
    if(ref&&!ev)return found({oil:[0,12]},ref,"monitor","For road use follow the oil life monitor or the annual limit, whichever comes first. Track use has separate instructions. Check the high performance supplement before driving on a circuit.|一般道路駕駛時，按機油壽命提示或每年換油，以較早者為準。賽道駕駛另有要求，請先查看高性能車補充手冊。|一般道路驾驶时，按机油寿命提示或每年换油，以较早者为准。赛道驾驶另有要求，请先查看高性能车补充手册。|일반 도로에서는 오일 수명 알림과 1년 중 먼저 도래하는 기준에 따르세요. 서킷 주행에는 별도 지침이 있습니다. 서킷에 들어가기 전에 고성능 차량 보충 안내서를 확인하세요.");
    if(ref&&ev){
      const spec={rotate:[12000,0]};
      if(y>=2023){
        spec.cabin=family==="CELESTIQ"?[12000,12]:[36000,24];
        if(!(family==="SILVERADO"&&y===2024))spec.coolEV=[240000,60];
      }
      if(["CELESTIQ","LYRIQ","HUMMER"].includes(family)||family==="OPTIQ"&&y===2026||family==="BOLT"&&y!==2021)spec.brakeFluid=[0,60];
      return found(spec,ref,"specific","Selected items from the Canadian schedule. Rotate tires only in the pattern allowed for your wheel sizes and tread direction. Check the manual for additional inspections and severe use.|以下為加拿大保養表的部分項目。輪胎換位必須符合輪圈尺寸、胎紋方向及原廠規定。其他檢查及嚴苛使用要求請查閱手冊。|以下为加拿大保养表的部分项目。轮胎换位必须符合轮圈尺寸、胎纹方向及原厂规定。其他检查及严苛使用要求请查阅手册。|캐나다 정비표의 일부 항목입니다. 휠 크기와 타이어의 회전 방향에 맞는 허용된 순서로만 위치를 바꾸세요. 추가 점검과 가혹 조건은 사용 설명서에서 확인하세요.");
    }
  }

  // Ford-family onboard service monitors and selected owner tables.
  if((us||ca)&&!ev&&(b==="Ford"||b==="Lincoln")&&kind!=="Diesel"){
   const normal=[us?10000:16000,12], monitor="Use the dashboard reminder if it appears sooner. Severe service, equipment and performance supplements can change these limits.|如儀錶板提早提示，請提前保養。嚴苛使用、配備及性能版補充手冊可能影響週期。|如仪表板提早提示，请提前保养。严苛使用、配置及性能版补充手册可能影响周期。|계기판에 알림이 먼저 뜨면 그에 따르세요. 가혹 조건이나 장비 구성, 고성능 차량 보충 안내서에 따라 정비 기한이 달라질 수 있습니다.";
   if(b==="Ford"){
    const truck=y===2027&&/^F-?150\b/.test(s),sport=y===2026&&/^BRONCO SPORT\b/.test(s);
    if(truck||sport){
     const q={oil:normal,brakeFluid:[0,36],cabin:[us?20000:32000,0],air:[us?30000:48000,0]};
     if(!/RAPTOR/.test(s))Object.assign(q,{plug:[us?100000:160000,0],at:[us?150000:240000,0],cool:[us?200000:320000,120,us?100000:160000,60]});
     return found(q,truck?"https://www.fordservicecontent.com/Ford_Content/vdirsnet/OwnerManual/Home/Content?ProcUid=G2304758&Uid=G2304757&buildtype=web&countryCode=USA&div=f&languageCode=en&userMarket=USA&vFilteringEnabled=False&variantid=11294":"https://www.fordservicecontent.com/Ford_Content/Catalog/owner_information/2026_Bronco_Sport_OM_EN-US_v1.pdf","monitor",truck?"Follow earlier oil alerts and the performance supplement. For a pickup bed power outlet with severe use, spark plugs are due at 60,000 mi (96,600 km).|以較早的機油提示及性能版補充手冊為準。配備貨斗電源插座並作嚴苛用途時，火星塞每 96,600 公里（60,000 英里）更換。|以较早的机油提示及性能版补充手册为准。配备货斗电源插座并作严苛用途时，火花塞每 96,600 公里（60,000 英里）更换。|오일 알림이 먼저 뜨면 그에 따르고 고성능 차량 보충 안내서를 확인하세요. 픽업트럭 적재함 전원 콘센트를 가혹 조건에서 사용하는 경우 60,000마일(96,600 km)에 점화 플러그를 교환합니다.":monitor);
    }
    if(y===2027&&/^MAVERICK\b/.test(s)){
     const hybrid=kind==="HEV";
     return found({oil:hybrid?[0,12]:normal},"https://www.fordservicecontent.com/Ford_Content/vdirsnet/OwnerManual/Home/Content?ProcUid=G2327710&Uid=G2329663&buildtype=web&countryCode=USA&div=f&languageCode=en&moidRef=G1612530&userMarket=USA&vFilteringEnabled=False&variantid=11312","monitor",hybrid?"Follow the monitor within one year. A hybrid may go farther than the usual distance limit.|油電車里程可能較長，請按照儀錶提示，最遲一年內更換。|混动车里程可能较长，请按照仪表提示，最迟一年内更换。|오일 수명 알림에 따라 늦어도 1년 이내에 정비하세요. 하이브리드는 일반적인 주행거리 기준보다 더 멀리 운행할 수 있습니다.":monitor);
    }
    if(y===2017&&/^TRANSIT CONNECT\b/.test(s)&&engine.startsWith("2.5 L"))
     return found({air:[us?30000:48000,0]},"https://www.fordservicecontent.com/Ford_Content/vdirsnet/OwnerManual/Home/Content?ProcUid=G1623682&Uid=G1628577&buildtype=web&countryCode=USA&div=f&languageCode=en&moidRef=G1612531&userMarket=usa&vFilteringEnabled=False&variantid=4218","monitor","Follow the oil-life monitor. Ford’s example places the engine air filter at 30,000 mi (48,000 km). Check it sooner in dust. Only for frequent towing, roof cargo, heavy commercial idling or dusty roads, also change automatic transmission fluid every 30,000 mi (48,000 km).|依機油壽命提示保養。福特範例在 48,000 公里（30,000 英里）更換空氣濾芯，多塵路況請提前檢查。只有經常拖車、使用車頂行李架、商用長時間怠速或在多塵路面行駛，才需每 48,000 公里更換自排油。|依机油寿命提示保养。福特示例在 48,000 公里（30,000 英里）更换空气滤芯，多尘路况请提前检查。只有经常拖车、使用车顶行李架、商用长时间怠速或在多尘路面行驶，才需每 48,000 公里更换自动变速箱油。|오일 수명 알림을 따르세요. 포드의 예시에서 엔진 에어 필터 교환 시점은 30,000마일(48,000 km)입니다. 먼지가 많은 곳에서는 더 일찍 점검하세요. 잦은 견인, 지붕 위 짐 운반, 업무상 장시간 공회전 또는 먼지 많은 도로 주행에 해당하는 경우에만 자동변속기 오일도 30,000마일(48,000 km)마다 교환합니다.");
    if(y===2024&&/^RANGER\b/.test(s))return found({oil:normal},"https://www.fordservicecontent.com/Ford_Content/vdirsnet/OwnerManual/Home/Content?ProcUid=G2066315&Uid=G2328629&buildType=web&countryCode=USA&div=f&languageCode=EN&userMarket=USA&vCode=&vFilteringEnabled=True&variantid=9478","monitor",monitor);
    if(y===2025&&/^BRONCO RAPTOR\b/.test(s))return found({oil:normal},"https://www.fordservicecontent.com/Ford_Content/vdirsnet/OwnerManual/Home/Content?ProcUid=G2427133&Uid=G2427132&buildtype=web&countryCode=USA&div=f&languageCode=en&moidRef=G1612530&userMarket=CAN&vFilteringEnabled=False&variantid=10129","monitor",monitor);
    if(ca&&(y===2005||y===2007)){
     const oilGuide=({"2005FIVE HUNDRED":"https://www.fordservicecontent.com/Ford_Content/catalog/owner_guides/05500og2e.pdf#page=68","2005FREESTAR":"https://www.fordservicecontent.com/Ford_Content/catalog/owner_guides/05winog2e.pdf#page=85","2005FREESTYLE":"https://www.fordservicecontent.com/Ford_Content/catalog/owner_guides/05219og3e.pdf#page=16","2007GRAND MARQUIS":"https://www.fordservicecontent.com/Ford_Content/catalog/owner_guides/07grnog2e.pdf#page=81"})[y+s.replace(/ (?:AWD|FWD|4WD|FFV|VAN|WAGON).*$/,"")];
     if(oilGuide)return found({oil:[8000,6]},oilGuide,"monitor","The oil monitor uses approximately 8,000 km or 180 days. Follow any earlier alert.|機油監測系統以約 8,000 公里或 180 天為準。較早提示時應提前保養。|机油监测系统以约 8,000 公里或 180 天为准。较早提示时应提前保养。|오일 수명 알림의 기준은 약 8,000 km 또는 180일입니다. 알림이 먼저 뜨면 그에 따르세요.");
    }
   }
   if(b==="Lincoln"&&/^NAVIGATOR\b/.test(s)&&(y===2024||(us&&y===2027)))
    return found({oil:normal},y===2024?"https://manualzz.com/doc/74016824/lincoln-navigator-2024-owner-manual":"https://carmanuals2.com/lincoln/navigator-2027-owner-s-manual-143297","monitor",monitor);
  }

  // Mexico. National maintenance tables and local vehicle manuals take precedence.
  if(c==="MX"&&(y===2025||y===2026)){
   const visitMX=(km,mo,src,scope="specific",note=basic)=>found({visit:[km,mo]},src,scope,note);
   const indicatorMX=src=>found({oilLimit:[0,12]},src,"monitor","Change the oil when the dashboard reminder comes on or at 12 months, whichever comes first. Check the manual for any earlier distance or heavy-use limit.|儀表提示換油或滿 12 個月，以先到者為準。若手冊有更早的里程或嚴苛使用限制，請依手冊辦理。|仪表提示换油或满 12 个月，以先到者为准。若手册有更早的里程或严苛使用限制，请依手册办理。|계기판의 오일 교환 알림과 12개월 중 먼저 도래하는 때에 오일을 교환하세요. 사용 설명서에 더 짧은 주행거리 기준이나 가혹 조건 기준이 있는지도 확인하세요.");
   if(b==="Dodge"&&y===2025){
    const src="https://www.dodge.com/mx/posventa/servicio-y-mantenimiento.html";
    if(/^(ATTITUDE|JOURNEY)\b/.test(s))return visitMX(10000,12,src);
    if(/^DURANGO\b/.test(s))return indicatorMX(src);
   }
   if(b==="Ram"&&y===2025){
    const src="https://www.ram.com/mx/posventa/servicio-y-mantenimiento.html";
    if(/^700\b/.test(s))return visitMX(15000,12,src);
    if(/^1500\b/.test(s))return indicatorMX(src);
   }
   if(b==="FIAT"&&y===2025&&/^(ARGO|PULSE)\b/.test(s))return visitMX(15000,12,"https://www.fiat.com.mx/posventa/servicio-y-mantenimiento.html");
   if(b==="Renault"&&y===2025){
    const src="https://www.renault.com.mx/discover-renault-service.html?cat=1&opc=categoria";
    if(/^MASTER\b/.test(s)&&kind==="Diesel")return visitMX(20000,12,src,"brand");
    if(/^(ARKANA|DUSTER|KANGOO|KARDIAN|KOLEOS|KWID|LOGAN|OROCH|STEPWAY)\b/.test(s)&&!ev&&kind!=="Diesel")return visitMX(10000,12,src,"brand","Renault Mexico also calls for an interim check every 5,000 km or six months on gasoline and hybrid vehicles.|雷諾墨西哥另建議汽油車及油電車每 5,000 公里或 6 個月做一次中期檢查。|雷诺墨西哥另建议汽油车及油电车每 5,000 公里或 6 个月做一次中期检查。|르노 멕시코는 가솔린과 하이브리드 차량에 5,000 km 또는 6개월마다 중간 점검도 지정합니다.");
   }
   if(b==="Seat"){
    if(y===2026&&/^SEAT (ARONA|ATECA|LEON|IBIZA)\b/.test(s))return visitMX(10000,12,"https://www.seat.mx/servicio/mantenimiento/inicio");
    if(y===2026&&/^CUPRA (ATECA|FORMENTOR|LEON|TERRAMAR)\b/.test(s))return visitMX(10000,12,"https://www.cupraoficial.mx/propietarios/servicio-cupra");
    if(y===2025&&/^CUPRA FORMENTOR\b/.test(s))return visitMX(10000,12,"https://www.cupraoficial.mx/content/dam/countries/mx/cupra-website/descargas/Mantenimiento/Servicios_de_Mantenimiento%20CUPRA_modelos_2026_y_%20anteriores_oct_dic_2026-service-guide-pricelist-all-NA-10-2026.pdf");
   }
   if(b==="Volkswagen Comerciales"&&y===2026&&/^(CADDY|TRANSPORTER|CRAFTER)\b/.test(s))return visitMX(15000,12,"https://www.vwcomerciales.com.mx/es/postventa/reparacion-y-mantenimiento/mantenimiento.html");
   if(b==="Xpeng"&&y===2026&&/^XPENG G[69]\b/.test(s)&&kind==="BEV")return visitMX(20000,12,"https://www.xpeng.com/mx/explore/mantenimiento");
   if(b==="Geely"){
    if(/^(CITYRAY|EMGRAND|COOLRAY)\b/.test(s)&&!kind)return visitMX(10000,6,"https://www.geelymexico.com/servicios-de-mantenimiento");
    if(y===2026&&/^EX2\b/.test(s)&&kind==="BEV")return visitMX(20000,12,"https://galerias.geelymexico.com/autos-electricos/servicios-de-mantenimiento/geely-ex2");
    if(y===2026&&/^EX5 EM I\b/.test(s)&&kind==="PHEV")return visitMX(15000,12,"https://universidad.geelymexico.com/autos-nuevas-energias/servicios-de-mantenimiento/geely-ex5-em-i");
   }
   if(b==="Baic"&&/^U5 PLUS\b/.test(s))return found({oil:[5000,6,7500,6],oilSevere:[2500,0]},"https://www.motornation.com.mx/static/agency-go-virtual/Motornation/Manuales_de_Propietario/Manuales_de_Propietario_BAIC/Manual_Propietario_U5PLUS____.pdf#page=255","specific","The first visit is at 5,000 km or six months. Under severe conditions the manual shortens the oil and filter interval to 2,500 km.|首次保養為 5,000 公里或 6 個月。嚴苛使用時，手冊要求每 2,500 公里更換機油及濾芯。|首次保养为 5,000 公里或 6 个月。严苛使用时，手册要求每 2,500 公里更换机油及滤芯。|첫 정비는 5,000 km 또는 6개월입니다. 사용 설명서에 따르면 가혹 조건에서는 오일과 필터 교환 주기가 2,500 km로 짧아집니다.");
   if(b==="MG"&&y===2025&&/^MG 3\b/.test(s))return visitMX(10000,6,"https://www.mgmotor.com.mx/resources/Legaleslucky7.pdf#page=2");
   if(b==="Peugeot"&&y===2025&&/^(2008|3008|PARTNER|RIFTER)\b/.test(s))return visitMX(10000,0,"https://www.peugeot.com.mx/clientes-peugeot/servicios-y-mantenimiento/mantenimiento-periodico.html","brand","Peugeot Mexico also sets a time limit of six or 12 months, depending on the model. Follow the date in your booklet if it comes first.|標緻墨西哥另按車型訂出 6 或 12 個月的時限。若手冊列出的日期較早，請按該日期保養。|标致墨西哥另按车型订出 6 或 12 个月的时限。若手册列出的日期较早，请按该日期保养。|푸조 멕시코는 모델에 따라 6개월 또는 12개월의 기한도 정하고 있습니다. 안내서에 표시된 날짜가 먼저 오면 그날을 기준으로 정비하세요.");
   if(b==="Jetour"||b==="Soueast"){
    const chart="https://jetoursoueasttampico.com/wp-content/pdf/Tablas-de-mantenimiento-Jetour-Soueast-2026.pdf#page=1";
    if(b==="Soueast"&&/^SOUEAST S(?:06 DM 1\.5T|07 1\.[56]T|09 1\.6T)\b/.test(s))return visitMX(10000,12,chart.replace("#page=1","#page=2"));
    if(b==="Jetour"&&/^JETOUR (?:DASHING 1\.6T|T2 (?:I-DM 1\.5T|2\.0T))\b/.test(s))return visitMX(10000,12,chart);
    if(b==="Jetour"&&/^JETOUR (DASHING|T[12])\b/.test(s)&&!kind)return visitMX(10000,12,"https://jetourmexico.com/pdf/Jetour_Poliza_Garantia.pdf#page=10","brand");
   }
  }


  // GM México. Cite each local owner manual at its service table. Some web links on the
  // Mexico site are for other countries or engines, e.g. the Panama diesel Colorado.
  if(c==="MX"&&[2025,2026].includes(y)&&["Buick","Cadillac","Chevrolet","GMC"].includes(b)){
    const name=s.replace(/ [A-Z]$/,"").replace(/^ESCALADE ESV$/,"ESCALADE").replace(/^YUKON XL$/,"YUKON").replace(/^HUMMER EV PICKUP$/,"HUMMER EV");
    if(b==="Chevrolet"&&kind==="BEV"&&/^BRIGHTDROP (400|600)$/.test(name)&&y===2026){
      const visit=[12000,0];
      return found({visit,rotate:visit,cabin:[36000,24],coolEV:[240000,60],brakeFluid:[0,60]},
       "https://manuals.plus/m/b32f63aad55f2f2229f843bcd038495ec2bc74652da7c2bfe12e6f617fc9ae7e","specific",
       "Check rear door latch plates at each charge. Replace rear cargo door counterbalance springs at 72,000 km or three years. Severe use shortens this to 48,000 km or two years and adds electric drive fluid at 72,000 km. See the archived manual.|每次充電時檢查後門鎖扣板。後貨門平衡彈簧每 72,000 公里或 3 年更換。嚴苛使用時縮短為 48,000 公里或 2 年，並在 72,000 公里更換電驅動單元油液。請參閱手冊存檔。|每次充电时检查后门锁扣板。后货门平衡弹簧每 72,000 公里或 3 年更换。严苛使用时缩短至 48,000 公里或 2 年，并在 72,000 公里更换电驱动单元油液。请参阅手册存档。|충전할 때마다 뒷문 잠금판을 확인하세요. 화물칸 뒷문 균형 스프링은 72,000 km 또는 3년마다 교환하세요. 가혹 조건에서는 48,000 km 또는 2년마다 교환하고 72,000 km마다 전기 구동 장치 오일도 교환하세요. 보관된 설명서를 확인하세요.");
    }
    if(b==="Cadillac"&&kind==="BEV"&&name==="LYRIQ"&&y===2026){
      const visit=[12000,0];
      return found({visit,rotate:visit,cabin:[36000,24],coolEV:[240000,60],brakeFluid:[0,60]},
       "https://www.cadillac.com.mx/content/dam/cadillac/na/mx/es/index/crossover-suvs/2025-lyriq/mov/02-pdf/2026-lyriq-manual-de-propietario.pdf#page=350","specific",
       "Rotate tires only as permitted. For severe use, including frequent towing, change electric drive fluid at 72,000 km. Replace the A/C desiccant every seven years.|輪胎只可按手冊指示換位。經常拖車等嚴苛使用時，請每 72,000 公里更換電驅動單元油液。冷氣乾燥劑每 7 年更換。|轮胎只可按手册指示换位。经常拖车等严苛使用时，请每 72,000 公里更换电驱动单元油液。空调干燥剂每 7 年更换。|설명서에 따라 타이어 위치를 교환하세요. 잦은 견인 등 가혹 조건에서는 72,000 km마다 전기 구동 장치 오일을 교환하세요. 에어컨 건조제는 7년마다 교환하세요.");
    }
    if(b==="GMC"&&name==="CANYON"&&y===2025&&!kind&&r.gear==="Automática"){
      const q={visit:[12000,12],rotate:[12000,12],oil:[12000,12],cabin:[36000,24],at:[72000,0],plug:[96000,0],cool:[240000,72],brakeFluid:[0,60]};
      if(r.drive==="4WD")q.transfer=[161000,0];
      return found(q,"https://device.report/m/3c48a3e968830ee3c3b29a70b522da6ee3489cfab493df67e26bfd3a07154098","specific",
       "Follow earlier oil and air filter alerts. Change the automatic transmission filter with the fluid. See the archived Mexican manual for extra work under severe conditions.|機油及空氣濾芯如提早提示，請依提示保養。更換自動變速箱油時一併更換濾芯。嚴苛條件下的額外保養請參閱墨西哥手冊存檔。|机油及空气滤芯如提前提示，请按提示保养。更换自动变速箱油时一并更换滤芯。严苛工况下的额外保养请参阅墨西哥手册存档。|오일과 에어 필터 알림이 먼저 뜨면 따르세요. 자동변속기 오일과 필터를 함께 교환하세요. 가혹 조건 추가 정비는 보관된 멕시코용 설명서를 확인하세요.");
    }
    // The Colorado tables are labelled Panama and Paraguay. Only use the oil-life instructions.
    if(b==="Chevrolet"&&!kind&&name==="COLORADO"){
      return found({oil:[0,12]},y===2025?
       "https://www.chevrolet.com.mx/content/dam/chevrolet/na/mx/es/index/pickups-and-trucks/2025-colorado/mov/02-pdf/2025-colorado-manual-propietario.pdf#page=223":
       "https://www.chevrolet.com.mx/content/dam/chevrolet/na/mx/es/index/pickups-and-trucks/2026-colorado/mov/02-pdf/manual-de-propietario.pdf#page=223","monitor",
       "Follow the earlier oil reminder or local service schedule. Change oil and filter within 1,000 km of the alert. The distance tables in this manual are for Panama and Paraguay.|請依較早的換油提示或當地保養表，在提示後 1,000 公里內更換機油及濾芯。此手冊的里數表適用於巴拿馬及巴拉圭。|请按较早的换油提示或当地保养表，在提示后 1,000 公里内更换机油及滤芯。此手册的里程表适用于巴拿马和巴拉圭。|오일 알림과 현지 정비 일정 중 빠른 시점을 따르세요. 알림 후 1,000 km 이내에 오일과 필터를 교환하세요. 이 설명서의 주행거리 표는 파나마와 파라과이용입니다.");
    }
    const books={"ENCLAVE25":"https://www.buick.com.mx/content/dam/buick/na/mx/es/index/vehicles/2025-enclave/mov/02-pdf/2025-Enclave-Manual-de-Propietario.pdf#page=362",
     "OPTIQ25":"https://www.cadillac.com.mx/content/dam/cadillac/na/mx/es/index/crossover-suvs/2025-optiq/mov/02-pdf/2025-optiq-manual-de-propietarios.pdf#page=354",
     "ESCALADE25":"https://www.cadillac.com.mx/content/dam/cadillac/na/mx/es/index/crossover-suvs/2025-escalade/mov/02-pdf/manual-de-propietario.pdf#page=457",
     "ACADIA26":"https://www.gmc.com.mx/content/dam/gmc/na/mx/es/index/crossovers-suvs/2026-acadia/mov/02-pdf/2026-gmc-acadia-manual-de-propietario.pdf#page=367",
     "TERRAIN26":"https://www.gmc.com.mx/content/dam/gmc/na/mx/es/index/crossovers-suvs/2026-terrain/mov/02-pdf/2026-gmc-terrain.pdf#page=315",
     "ONIX25":"https://www.chevrolet.com.mx/content/dam/chevrolet/na/mx/es/index/cars/2025-onix/mov/02-pdf/Manual-de-Propietario-Onix-MY2025.pdf#page=167",
     "ONIX26":"https://www.chevrolet.com.mx/content/dam/chevrolet/na/mx/es/index/cars/2026-onix/mov/02-pdf/Manual-de-Propietario-2026.pdf#page=190",
     "TRAVERSE25":"https://www.chevrolet.com.mx/content/dam/chevrolet/na/mx/es/index/crossovers-suvs/2025-traverse/mov/02-pdf/Traverse-2025-manual-de-propietario.pdf#page=370",
     "AVEO26":"https://www.chevrolet.com.mx/content/dam/chevrolet/na/mx/es/index/cars/2026-aveo-sedan/mov/02-pdf/2026-aveo-nb-manual-de-propietario.pdf#page=149",
     "AVEO25":["https://www.chevrolet.com.mx/content/dam/chevrolet/na/mx/es/index/cars/2025-aveo-hb/mov/02-pdf/2025-Manual-de-Propietario-Aveo-HB.pdf#page=149","https://www.chevrolet.com.mx/content/dam/chevrolet/na/mx/es/index/cars/2025-aveo-sedan/mov/02-pdf/25-chev-aveo-om-manual-de-propietario.pdf#page=151"],
     "BLAZER25":"https://www.chevrolet.com.mx/content/dam/chevrolet/na/mx/es/index/crossovers-suvs/2025-blazer/mov/02-pdf/blazer-2025-manual-de-propietario.pdf#page=357",
     "BLAZER EV25":"https://www.chevrolet.com.mx/content/dam/chevrolet/na/mx/es/index/electric/2025-blazer-ev/mov/02-pdf/2025_blazer-ev-manual-propietario.pdf#page=371",
     "TRACKER25":"https://www.chevrolet.com.mx/content/dam/chevrolet/na/mx/es/index/crossovers-suvs/2025-tracker/mov/02-pdf/manual-de-propietario.pdf#page=207",
     "TRACKER26":"https://www.chevrolet.com.mx/content/dam/chevrolet/na/mx/es/index/crossovers-suvs/2026-tracker/mov/02-pdf/manual-de-propietario.pdf#page=205",
     "CAPTIVA25":"https://www.chevrolet.com.mx/content/dam/chevrolet/na/mx/es/index/crossovers-suvs/2025-captiva/mov/02-pdf/captiva-manual-de-propietario.pdf#page=185",
     "CAPTIVA26":"https://www.chevrolet.com.mx/content/dam/chevrolet/na/mx/es/index/crossovers-suvs/2026-captiva/mov/02-pdf/2026_Captiva_Manual_de_Propietario.pdf#page=184",
     "CAPTIVA PHEV26":"https://www.chevrolet.com.mx/content/dam/chevrolet/na/mx/es/index/electric/2026-captiva-phev/mov/02-pdf/2026-captiva-phev-manual-de-propietario.pdf#page=217",
     "CHEYENNE25":"https://www.chevrolet.com.mx/content/dam/chevrolet/na/mx/es/index/pickups-and-trucks/2025-cheyenne/mov/02-pdf/2025-cheyenne-manual-propietario.pdf#page=484",
     "CORVETTE25":"https://www.chevrolet.com.mx/content/dam/chevrolet/na/mx/es/index/performance/2025-corvette-z06/mov/02-pdf/2025-Corvette-Z06-Manual-de-Propiertario.pdf#page=375",
     "CORVETTE26":"https://www.chevrolet.com.mx/content/dam/chevrolet/na/mx/es/index/performance/2026-corvette-z06/mov/02-pdf/2026-corvette-manual-de-propietario.pdf#page=397",
     "EQUINOX EV25":"https://www.chevrolet.com.mx/content/dam/chevrolet/na/mx/es/index/electric/2025-equinox-ev/mov/02-pdf/2025-equinox-ev-manual-propietario.pdf#page=363",
     "EXPRESS MAX25":"https://www.chevrolet.com.mx/content/dam/chevrolet/na/mx/es/index/vans-and-trucks/2025-express-max/mov/02-pdf/2025-express-max-manual-propietario.pdf#page=157",
     "GROOVE25":"https://www.chevrolet.com.mx/content/dam/chevrolet/na/mx/es/index/crossovers-suvs/2025-groove/mov/02-pdf/25-CHEV-Groove-Manual-de-propietario-v1.pdf#page=173",
     "MONTANA25":"https://www.chevrolet.com.mx/content/dam/chevrolet/na/mx/es/index/pickups-and-trucks/2025-montana/mov/02-pdf/2025-montana-manual-propietario.pdf#page=193",
     "S10 MAX25":"https://www.chevrolet.com.mx/content/dam/chevrolet/na/mx/es/index/pickups-and-trucks/2025-s10-max/mov/02-pdf/2025-S10-Max-Manual-Propietario.pdf#page=162",
     "SUBURBAN25":"https://www.chevrolet.com.mx/content/dam/chevrolet/na/mx/es/index/crossovers-suvs/2025-suburban/mov/02-pdf/2025-suburban-manual-de-propietario.pdf#page=442",
     "TAHOE25":"https://www.chevrolet.com.mx/content/dam/chevrolet/na/mx/es/index/crossovers-suvs/2025-tahoe/mov/02-pdf/2025-tahoe-manual-de-propietario.pdf#page=442",
     "TORNADO VAN25":"https://www.chevrolet.com.mx/content/dam/chevrolet/na/mx/es/index/vans-and-trucks/2025-tornado-van/mov/02-pdf/2025-tornado-manual-propietario.pdf#page=137",
     "TORNADO VAN26":"https://www.chevrolet.com.mx/content/dam/chevrolet/na/mx/es/index/vans-and-trucks/2026-tornado-van/mov/02-pdf/manual-de-propietario.pdf#page=136",
     "TRAX25":"https://www.chevrolet.com.mx/content/dam/chevrolet/na/mx/es/index/crossovers-suvs/2025-trax-ng/mov/02-pdf/2025-Trax-NG-Manual-de-Propietario.pdf#page=325",
     "SIERRA25":"https://www.gmc.com.mx/content/dam/gmc/na/mx/es/index/trucks/2025-sierra/mov/02-pdf/manual-de-propietario.pdf#page=485",
     "HUMMER EV25":"https://www.gmc.com.mx/content/dam/gmc/na/mx/es/index/electric/hummer-ev/pickup/mov/02-pdf/2025-GMC-Hummer-EV-Pickup-Manual-de-Propietario.pdf#page=434",
     "HUMMER EV SUV25":"https://www.gmc.com.mx/content/dam/gmc/na/mx/es/index/electric/hummer-ev/suv/mov/02-pdf/25_GMC_Hummer_EV_OM_es_MX_U_MX_18270642A_2024OCT10.pdf#page=435",
     "EXPRESS MAX EV26":"https://www.chevrolet.com.mx/content/dam/chevrolet/na/mx/es/index/electric/2026-express-max-ev/mov/02-pdf/2026-express-max-ev-manual-de-propietario.pdf#page=165",
     "GROOVE26":"https://www.chevrolet.com.mx/content/dam/chevrolet/na/mx/es/index/crossovers-suvs/2026-groove/mov/02-pdf/2026-groove-manual-de-propietario-v2.pdf#page=191",
     "SPARK EUV26":"https://www.chevrolet.com.mx/content/dam/chevrolet/na/mx/es/index/electric/2026-spark-euv/mov/02-pdf/manual-de-propietario-spark-euv-2026-v2.pdf#page=186"};
    const book=books[name+(y-2000)],L=parseFloat(engine),mt=r.gear==="Manual",auto=r.gear==="Automática",cvt=r.gear==="Cvt";
    if(book){
      const sources=[].concat(book);
      if(!sources[0].includes("www."+b.toLowerCase()+".com.mx/"))return;
      const reminder="Selected normal-use intervals from the Mexican manual. Follow earlier reminders and the severe-use instructions for your driving. Check the manual for limits based on engine hours and any separate filter changes.|以下為墨西哥版手冊的一般使用保養項目。若提示較早出現或屬嚴苛使用，請依相應指示。請在手冊核對引擎運轉時數限制和個別濾芯週期。|以下为墨西哥版手册的一般使用保养项目。若提示较早出现或属严苛使用，请依相应指示。请在手册核对发动机运转时数限制和单独的滤芯周期。|멕시코 사용 설명서의 일반 주행 기준 중 일부입니다. 알림이 먼저 뜨면 그에 따르고 운행 환경에 맞는 가혹 조건 지침을 적용하세요. 엔진 가동 시간 기준과 별도 필터 교환 항목은 사용 설명서에서 확인하세요.";
      const plan=(q,note=reminder)=>found(q,sources[0],"specific",note,{sources});
      const annual=[12000,12],long=[240000,72],brake=[0,60],cabin=[36000,24];
      if(ev){
        if(["OPTIQ","BLAZER EV","EQUINOX EV","HUMMER EV","HUMMER EV SUV"].includes(name))
          return plan({rotate:annual,cabin,coolEV:[240000,60],brakeFluid:brake},"The Mexican manual also calls for electric drive unit fluid every 72,000 km. Only rotate tires between compatible positions. See the manual for additional work.|墨西哥版手冊亦規定每 72,000 公里更換電動驅動單元油液。輪胎只可在相容的位置之間換位。其他項目請查閱手冊。|墨西哥版手册还规定每 72,000 公里更换电动驱动单元油液。轮胎只能在兼容的位置之间换位。其他项目请查阅手册。|멕시코 사용 설명서는 전기 구동 장치 오일도 72,000 km마다 교환하도록 정하고 있습니다. 타이어는 서로 교환할 수 있는 위치끼리만 바꾸세요. 추가 작업은 사용 설명서를 확인하세요.");
        if(name==="EXPRESS MAX EV")return plan({brakeFluid:[60000,24],coolEV:[60000,24]},"The reduction gear lubricant is also due at 72,000 km or 24 months. See the manual for all inspections.|減速齒輪潤滑油也須每 72,000 公里或 24 個月更換。檢查項目請查閱手冊。|减速齿轮润滑油也需每 72,000 公里或 24 个月更换。检查项目请查阅手册。|감속기 윤활유도 72,000 km 또는 24개월에 교환합니다. 전체 점검 항목은 사용 설명서를 확인하세요.");
        if(name==="SPARK EUV")return plan({cabin:[24000,24]},"Cabin filter from the revised Mexican manual. Check its full table for the early drivetrain and coolant services.|車廂濾芯依墨西哥新版手冊。請查閱完整保養表，核對傳動系統及冷卻液的首次保養。|空调滤芯依墨西哥新版手册。请查阅完整保养表，核对传动系统及冷却液的首次保养。|개정된 멕시코 사용 설명서의 에어컨 필터 기준입니다. 초기에 필요한 구동계와 냉각수 정비는 전체 정비표를 확인하세요.");
        return;
      }
      if(kind==="PHEV"&&name==="CAPTIVA PHEV"&&L===1.5)return plan({oil:[6000,0,12000,0],air:annual,cabin:[36000,36],at:[48000,48],plug:[64000,0],brakeFluid:[24000,24,60000,0]});
      if(kind==="Diesel"&&name==="EXPRESS MAX"&&mt&&L===2)return plan({oil:[5000,0,20000,0],rotate:[5000,0,20000,0],mt:[5000,0,80000,0],air:[20000,0],fuelFilter:[40000,0]});
      if(kind)return;
      // Mexico encodes trim letters without the body style. The hatchback
      // offer confirms only the first oil service in common with the sedan.
      if(name==="AVEO"&&y===2026&&(!engine||L===1.5)){
        sources.push("https://www.chevrolet.com.mx/autos/2026-aveo-hb/maintenance");
        return plan({oil:[6000,6,0,0]},"First oil and filter change only. Check the manual for your body style before scheduling later visits.|只列首次更換機油及濾芯，往後保養請查閱對應車身款式的手冊。|只列首次更换机油及滤芯，后续保养请查阅对应车身款式的手册。|첫 엔진 오일과 필터 교환만 표시합니다. 이후 주기는 차체 형식에 맞는 설명서에서 확인하세요.");
      }
      if(["AVEO","GROOVE","CAPTIVA"].includes(name)&&(L===1.5||name==="AVEO"&&!engine)&&(mt||cvt)){
        const q={oil:[6000,6,12000,12],oilSevere:[6000,6],rotate:annual,air:[12000,0],plug:[12000,0,24000,0]};
        if(y===2025)q.cool=long;
        if(name==="AVEO")q.brakeFluid=[0,36];
        if(name==="CAPTIVA"){q.air=[24000,0];q.plug=[24000,0];q.fuelFilter=[24000,0]}
        if(cvt)q.at=[60000,0];
        else if(name!=="CAPTIVA")q.mt=[6000,0,24000,0];
        return plan(q);
      }
      // The tire chapter gives a stricter distance limit than the 12,000 km maintenance table.
      if(name==="ONIX"&&(!engine||[1,1.3].includes(L)))return plan({visit:[6000,6],oil:[6000,6],rotate:[10000,12],air:[24000,12],plug:[36000,0],brakeFluid:[36000,24],cool:long,...(auto?{at:[72000,0]}:{})},
        "Use the earlier oil message. The service includes a multi-point inspection and body lubrication. The tire chapter caps rotation at 10,000 km, earlier than the 12,000 km service table.|如機油提示提早出現，請依提示保養。保養包括多項檢查及車身部件潤滑。輪胎章節規定最遲每 10,000 公里換位，早於保養表的 12,000 公里。|如机油提示提前出现，请按提示保养。保养包括多项检查及车身部件润滑。轮胎章节规定最迟每 10,000 公里换位，早于保养表的 12,000 公里。|엔진 오일 알림이 먼저 나오면 그에 따르세요. 정비에는 종합 검사와 차체 부품 윤활이 포함됩니다. 타이어 항목의 위치 교환 한도는 10,000 km로 정비표의 12,000 km보다 이릅니다.");
      if((name==="TRACKER"||name==="MONTANA")&&L===1.2)
        return plan({...(name==="TRACKER"?{oil:annual,oilSevere:[6000,6]}:{oilLimit:[0,12]}),rotate:annual,air:[48000,0],plug:[96000,0],brakeFluid:[36000,24],cool:[120000,60],...(auto?{at:[72000,0]}:{})});
      if(name==="S10 MAX"&&[2,2.4].includes(L))return plan({oil:[6000,6],rotate:annual,air:[24000,0],plug:[24000,0],fuelFilter:[36000,0],cool:long,rearDiff:[6000,6,72000,36],...(mt?{mt:[6000,6,72000,0]}:{})});
      if(name==="TORNADO VAN"&&L===1.5&&mt)return plan({visit:[6000,6],rotate:annual,air:[12000,0],fuelFilter:[12000,0],plug:[42000,0],mt:[6000,6,42000,0],...(y===2026?{oil:[6000,6,12000,12]}:{})});
      if(name==="CORVETTE"&&(!engine||[5.5,6.2].includes(L)))return plan({
        oil:[0,12],visit:annual,rotate:annual,air:[24000,0],cabin,atCheck:[36000,0],at:[72000,36],plug:[156000,0],brakeFluid:brake,cool:long},
        "Follow earlier oil and transmission alerts. Change the external transmission filter at the 12,000 km break-in service, at each 36,000 km milestone and with fluid changes. See the manual for tire positions and track use.|機油及變速箱如提早提示，請依提示保養。變速箱外置濾芯須在 12,000 公里磨合保養、每個 36,000 公里里程點及更換變速箱油時更換。輪胎換位及賽道使用請參閱手冊。|机油及变速箱如提前提示，请按提示保养。变速箱外置滤芯须在 12,000 公里磨合保养、每个 36,000 公里里程点及更换变速箱油时更换。轮胎换位及赛道使用请参阅手册。|엔진 및 변속기 오일 알림이 먼저 뜨면 따르세요. 변속기 외부 필터는 12,000 km 길들이기 정비 시, 36,000 km의 배수마다, 변속기 오일 교환 때마다 교환하세요. 타이어 위치 교환과 트랙 주행은 설명서를 확인하세요.");
      const size={ENCLAVE:2.5,ACADIA:2.5,TERRAIN:1.5,TRAVERSE:2.5,BLAZER:3.6,TRAX:1.2,ESCALADE:6.2};
      const truck=["CHEYENNE","SIERRA"].includes(name),suv=["TAHOE","SUBURBAN"].includes(name);
      const supported=truck?[2.7,5.3,6.2]:suv?[5.3,6.2]:name==="BLAZER"?[2,3.6]:size[name]?[size[name]]:null;
      if(supported&&(!engine||supported.includes(L))&&(auto||cvt)){
        const q={visit:annual,rotate:annual,air:[24000,0],cabin,at:[72000,0],brakeFluid:brake,cool:long};
        if(name==="TERRAIN"){delete q.air;q.airCheck=[24000,0]}
        q.oil=annual;
        if(suv)q.plug=[156000,0];
        else if(truck||name==="BLAZER"){
          if(L)q.plug=[[2,2.7].includes(L)?96000:156000,0];
        }else if(name!=="ESCALADE")q.plug=[96000,0];
        if(truck||suv){
          if(r.drive==="4WD")q.transfer=[truck?161000:156000,0];
          return plan(q,"Follow earlier oil and filter alerts. For prolonged idling, count each hour as 53 km. Change the automatic transmission filter with the fluid. Check 4WD and severe-use requirements in the manual.|機油及濾芯如提早提示，請依提示保養。長時間怠速時，每小時按 53 公里計。更換自動變速箱油時一併更換濾芯。四輪驅動及嚴苛使用的要求請參閱手冊。|机油及滤芯如提前提示，请按提示保养。长时间怠速时，每小时按 53 公里计算。更换自动变速箱油时一并更换滤芯。四轮驱动及严苛工况的要求请参阅手册。|오일 및 필터 알림이 먼저 뜨면 따르세요. 장시간 공회전 시 한 시간을 53 km로 계산하세요. 자동변속기 오일과 필터를 함께 교환하세요. 4륜구동 및 가혹 조건 정비는 설명서를 확인하세요.");
        }
        return plan(q);
      }
    }
    if(b==="GMC"&&!kind&&/^(ACADIA|TERRAIN|YUKON)\b/.test(s))return general({visit:[12000,12]},"https://www.gmc.com.mx/suvs","GMC México’s basic SUV visit. Check your own model’s booklet for individual services and follow an earlier oil life message.|墨西哥 GMC 建議的休旅車基本保養週期。請核對車主手冊的各項保養並遵循較早的機油壽命提示。|墨西哥 GMC 建议的 SUV 基本保养周期。请核对车主手册的各项保养并遵循较早的机油寿命提示。|GMC 멕시코의 SUV 기본 정비 주기입니다. 개별 정비 항목은 해당 모델의 안내서를 확인하고 오일 수명 알림이 먼저 뜨면 그에 따르세요.");
  }


  if(c==="MX"&&(y===2025||y===2026)){
   if(b==="Jeep"&&y===2025&&/^(COMPASS|GRAND (?:CHEROKEE|WAGONEER)|JT|RENEGADE|WRANGLER)\b/.test(s))return found({oilLimit:[0,12]},"https://www.jeep.com.mx/posventa/servicio-y-mantenimiento.html","monitor","Book the oil service when the maintenance indicator comes on or at 12 months, whichever comes first. Follow any earlier distance or heavy-use limit in your manual.|保養提示亮起或滿 12 個月時安排換油，以先到者為準。若手冊另列較早的里程或嚴苛使用時限，請以手冊為準。|保养提示亮起或满 12 个月时安排换油，以先到者为准。若手册另列较早的里程或严苛使用时限，请以手册为准。|정비 표시등이 켜지는 시점과 12개월 중 먼저 도래하는 때에 오일 교환을 예약하세요. 사용 설명서에 더 이른 주행거리 또는 가혹 조건 기준이 있으면 그에 따르세요.");
   // Changan Auto México national charts, effective March 2026, mirrored by an authorized distributor.
   if(b==="Changan"||b==="Deepal"){
    const severeMX="For severe use, Changan Mexico shortens the service visit to 5,000 km or three months. See the manual for the work at each visit.|長安墨西哥把嚴苛使用時的保養週期縮短為每 5,000 公里或 3 個月。各次保養項目請參閱手冊。|长安墨西哥把严苛使用时的保养周期缩短为每 5,000 公里或 3 个月。各次保养项目请参阅手册。|창안 멕시코는 가혹 조건에서 정비 주기를 5,000 km 또는 3개월로 단축합니다. 방문할 때마다 필요한 작업은 사용 설명서를 확인하세요.";
    if(b==="Changan"&&/^(HONOR S|NEW STAR TRUCK)\b/.test(s)&&!kind&&/^M/i.test(r.gear))return found({visit:[5000,3,10000,6],mt:[5000,3,20000,6]},"https://www.changancelaya.mx/static/agency-go-virtual/Changan/2026/Precios_de_mantenimiento/Comercial.png","specific",severeMX);
    if((b==="Changan"&&/^(HUNTER E REEV|(?:EADO|CS55) PLUS IDD)\b/.test(s))||(b==="Deepal"&&/^(G318 REEV|S07 (?:BEV|REEV)|S05 REEV)\b/.test(s))){
     return found({cool:[60000,0]},"https://www.changancelaya.mx/static/agency-go-virtual/Changan/2026/Precios_de_mantenimiento/Electricos.jpeg","specific","Changan Mexico lists coolant checks every 10,000 km or six months and electric transmission oil at 60,000 km or three years. Check your booklet for service visit dates because the chart and its footnote differ.|長安墨西哥列明每 10,000 公里或 6 個月檢查冷卻液，每 60,000 公里或 3 年更換電動變速箱油。保養表與註腳的時間不同，請依隨車手冊確認保養日期。|长安墨西哥列明每 10,000 公里或 6 个月检查冷却液，每 60,000 公里或 3 年更换电动变速箱油。保养表与注脚的时间不同，请依随车手册确认保养日期。|창안 멕시코는 냉각수를 10,000 km 또는 6개월마다 점검하고 전기차 변속기 오일은 60,000 km 또는 3년에 교환하도록 정합니다. 정비표와 각주가 서로 다르므로 방문 시기는 차량 안내서에서 확인하세요.");
    }
    if(b==="Changan"&&/^(ALSVIN|CS35 (?:PLUS|MAX)|CS55 PLUS|CS75 PLUS|EADO PLUS|HUNTER (?:PLUS|WORK)|UNI-K)\b/.test(s)&&!kind&&!/\bIDD\b/.test(s)){
     const rules={visit:[10000,6],cool:[60000,36]};
     if(/^M/i.test(r.gear))rules.mt=[60000,36];
     if(/^(AUTO|DCT)/i.test(r.gear))rules.at=[60000,36];
     return found(rules,"https://www.changancelaya.mx/static/agency-go-virtual/Changan/2026/Precios_de_mantenimiento/Particular.png","specific",severeMX);
    }
   }
  }


  // Matching GM México editions: 87855333 A and 85811635 A.
  if(c==="MX"&&!kind&&r.gear==="Automática"){
    const L=parseFloat(engine);
    const pickup=y===2025&&b==="Chevrolet"&&/^SILVERADO\b/.test(s)&&!/\b(?:HD|2500|3500|EV)\b/.test(s)&&(!engine||[2.7,5.3].includes(L));
    const suv=y===2026&&b==="Cadillac"&&/^ESCALADE\b/.test(s)&&!/\bIQ[L]?\b/.test(s)&&(!engine||L===6.2);
    if(pickup||suv){
      const book=pickup?"https://www.chevrolet.com.mx/content/dam/chevrolet/na/mx/es/index/pickups-and-trucks/2025-silverado/mov/02-pdf/2025-Silverado-Manual-de-Propietario.pdf#page=483":"https://www.cadillac.com.mx/content/dam/cadillac/na/mx/es/index/crossover-suvs/2026-escalade-ice/mov/02-pdf/2026-escalade-manual-de-propietario.pdf#page=420";
      const archive=pickup?"https://manuals.plus/m/baa476334e6f0fea2897d7a1a69a8a52ee59b8daa7ded02c47c0676e35d839f2":"https://manuals.plus/m/f4dac790501f3539a9371fbbadc33350aff58543c98d6145518a8972bafc6925";
      const rules={oil:[12000,12],rotate:[12000,12],air:[24000,0],cabin:[36000,24],at:[72000,0],brakeFluid:[0,60],cool:[240000,72]};
      if(pickup&&L)rules.plug=[L===2.7?96000:156000,0];
      return found(rules,book,"specific","Selected normal-use services from the GM México owner’s manual, verified against an archived copy. Follow earlier oil and air filter messages. The transmission service includes the filter. Use the manual for engine-hour limits and severe use.|依墨西哥 GM 車主手冊及其存檔副本核對的一般保養項目。較早出現的機油及空氣濾芯提示優先。變速箱保養包括更換濾芯。引擎時數上限及嚴苛使用要求請查閱手冊。|依墨西哥 GM 车主手册及其存档副本核对的一般保养项目。较早出现的机油及空气滤芯提示优先。变速箱保养包括更换滤芯。发动机时数上限及严苛使用要求请查阅手册。|GM 멕시코 사용 설명서에서 일반 주행 정비 항목 일부를 발췌해 보관본과 대조했습니다. 오일이나 에어 필터 알림이 먼저 뜨면 그에 따르세요. 변속기 정비에는 필터도 포함됩니다. 엔진 가동 시간 기준과 가혹 조건은 사용 설명서를 확인하세요.",{sources:[book,archive]});
    }
  }

  if(us&&b==="Ford"&&!kind&&engine.startsWith("5.2 L")&&(s==="SHELBY GT350 MUSTANG"&&[2016,2018,2020].includes(y)||s==="SHELBY GT500 MUSTANG"&&y===2021)){
    const book={2016:"https://www.fordservicecontent.com/Ford_Content/Catalog/owner_information/2015-2016-Mustang-Shelby-GT350-Supplement-version-1_su_EN-US_07_2015.pdf",2018:"https://www.fordservicecontent.com/Ford_Content/Catalog/owner_information/2018-Ford-Mustang-Shelby-Supplement-version-2_su_EN-US_05_2018.pdf",2020:"https://www.mustang6g.com/forums/attachments/2020-ford-mustang-shelby-gt350-supplement-version-1_su_en-us_07_2019-pdf.403988/",2021:"https://www.fordservicecontent.com/Ford_Content/Catalog/owner_information/2021-Ford-Mustang-Shelby-GT500-Supplement-version-1_su_EN-US_01_2021.pdf"}[y];
    const rules={oilLimit:[y===2018?7500:10000,12],cabin:[20000,0],air:[30000,0],plug:[100000,0]};
    if(y===2021){ rules.at=[40000,0];rules.fuelFilter=[50000,0]; }
    return found(rules,book,"monitor",y===2021?"Use the oil life display. The dual-clutch gearbox needs its side filter serviced every 20,000 miles and fluid and filter every 40,000 miles. Track use has separate limits.|按機油壽命提示換油。雙離合器變速箱每 20,000 英里保養側濾芯，每 40,000 英里更換油液和濾芯。賽道使用另有規定。|按机油寿命提示换油。双离合变速箱每 20,000 英里保养侧滤芯，每 40,000 英里更换油液和滤芯。赛道使用另有规定。|오일 수명 표시를 따르세요. 듀얼 클러치 변속기는 20,000마일마다 측면 필터를 정비하고 40,000마일마다 오일과 필터를 교환해야 합니다. 서킷 주행에는 별도 기준이 적용됩니다.":"Follow the oil life display if it calls for service earlier. These limits are for normal road use. See the Shelby supplement for track use and special conditions.|如機油壽命提示較早出現，請提前保養。這些週期適用於一般道路行駛，賽道及特殊使用請查閱 Shelby 補充手冊。|如机油寿命提示较早出现，请提前保养。这些周期适用于一般道路行驶，赛道及特殊使用请查阅 Shelby 补充手册。|오일 수명 표시가 정비를 먼저 알리면 그에 따르세요. 이 기준은 일반 도로 주행용입니다. 서킷 주행과 특수 조건은 셸비 보충 안내서를 확인하세요.");
  }
  // ROUSH supplements take precedence over the standard Mustang and F-150 schedules.
  if(us&&b==="Roush Performance"&&!kind&&engine==="5.0 L · 8 cyl · Supercharged"){
    const mustang=s==="STAGE 3 MUSTANG"&&r.drive==="RWD"&&["Automatic (S6)","Manual 6-spd"].includes(r.gear);
    const truck=(s==="F150 PICKUP 2WD"&&r.drive==="RWD"||s==="F150 PICKUP 4WD"&&r.drive==="4WD")&&r.gear==="Automatic (S6)";
    const book=mustang&&y===2015?"https://manualzz.com/doc/9617523/roush-mustang-user-manual":
      mustang&&y===2017?"https://manuals.plus/m/759f2f9bee4e113ac2449c8b383b3c323fe91744a85a14aa48ac983cb6732c24.pdf#page=15":
      truck&&y===2017?"https://manuals.plus/m/39f1594af76256beb4bc6e8014d39e99735a94464d5c943e31c9ce5dbe3ae298":"";
    if(book)return found({oil:[3000,6]},book,"specific",
      "The ROUSH supplement sets the oil and filter interval for this supercharged V8. Sustained hard driving or high operating temperatures call for earlier changes. See the Ford manual for work that the supplement does not change.|此機械增壓 V8 引擎的機油及濾芯週期依據 ROUSH 補充手冊。持續高負荷駕駛或引擎工作溫度高時須提早更換。其他未變更的保養項目請查閱 Ford 手冊。|此机械增压 V8 发动机的机油及滤芯周期依据 ROUSH 补充手册。持续高负荷驾驶或发动机工作温度高时须提早更换。其他未变更的保养项目请查阅 Ford 手册。|이 슈퍼차저 장착 V8 엔진의 오일과 필터 교환 주기는 ROUSH 보충 안내서에 나와 있습니다. 고부하 주행이 계속되거나 작동 온도가 높으면 더 일찍 교환하세요. 보충 안내서에서 변경하지 않은 항목은 포드 사용 설명서를 따르세요.");
  }
  // Keep general GM guidance behind the owner books and diesel supplements.
  // It is useful for inspections, but it does not establish a model's fluid-change table.
  if((ca||us)&&["Buick","Cadillac","Chevrolet","GMC"].includes(b)){
    const host="https://www."+b.toLowerCase()+".com/support/vehicle/";
    const service="https://www.mycertifiedservice.ca/en/",visit=[us?7500:12000,0];
    const wheel="Rotate only if your manual permits it for the wheel sizes fitted. Follow your vehicle’s schedule if it differs.|輪胎尺寸配置符合手冊規定才可對調。若週期不同，請依照本車保養表。|轮胎尺寸配置符合手册规定才可换位。若周期不同，请按照本车保养表。|장착된 휠 규격에 대해 설명서가 허용하는 경우에만 타이어 위치를 교환하세요. 주기가 다를 경우 차량별 정비표를 따르세요.";
    const withWheel=note=>note.map((n,i)=>n+" "+wheel.split("|")[i]).join("|");
    if(kind==="BEV"&&b!=="Buick"){
      if(ca)return general({visit,rotate:visit,brakes:visit,batteryCheck:visit,coolEV:[240000,60]},service+"electric-vehicle-maintenance",withWheel([
        "GM Canada also lists A/C desiccant at seven years and hood or liftgate support struts at 120,000 km or ten years, where fitted. Check the manual for drive unit fluid.",
        "加拿大 GM 另列出冷氣乾燥劑每七年更換，引擎蓋或尾門支撐桿如有配備則每 120,000 公里或十年更換。電驅動單元油液請參閱手冊。",
        "加拿大 GM 还列出空调干燥剂每七年更换，前舱盖或尾门支撑杆如有配备则每 120,000 公里或十年更换。电驱动单元油液请查阅手册。",
        "GM 캐나다는 에어컨 건조제를 7년마다, 장착된 후드 또는 테일게이트 지지대를 120,000km 또는 10년마다 교환하도록 안내합니다. 구동 장치 오일은 설명서를 확인하세요."
      ]));
      return general({rotate:visit,brakeService:[0,12]},host+"maintenance/schedule/about-ev",withWheel([
        "GM suggests an annual caliper and rotor check and cleaning to reduce corrosion. Check service intervals for coolant, brake fluid and the cabin filter in your manual.",
        "GM 建議每年檢查並清潔煞車卡鉗和碟盤，以減少鏽蝕。冷卻液、煞車油及冷氣濾芯週期請查閱手冊。",
        "GM 建议每年检查和清洁制动卡钳及制动盘，减少锈蚀。冷却液、制动液和空调滤芯周期请查阅手册。",
        "GM은 부식 예방을 위해 매년 캘리퍼와 디스크를 점검하고 청소하도록 권장합니다. 냉각수, 브레이크액, 실내 필터 교환 주기는 설명서를 확인하세요."
      ]));
    }
    if(!kind&&!/CORVETTE|2500|3500|HD\b|VOLT|\bEV\b|BLACKWING|HYBRID|DIESEL/.test(s)){
      const oil=us?host+"under-the-hood/engine-oil":{"Buick":"https://www.buick.ca/en/support/vehicle/engines-power/engine-oil","GMC":"https://www.gmccanada.ca/en/support/vehicle/engines-power/engine-oil","Cadillac":"https://www.cadillaccanada.ca/en/support/vehicle/engines-power/engine-transmission/engine-oil","Chevrolet":"https://www.chevrolet.ca/en/support/vehicle/engines-power/engine-transmission/How-to-maintain-your-vehicle-engine-Oil"}[b];
      const schedule=us?host+"maintenance/schedule/about-ice":service+"vehicle-inspection";
      const rules={visit,oil:[us?7500:0,12]};
      if(!/CAMARO|ATS[- ]V|CTS[- ]V|CT[45][- ]V|XLR|ZL1/.test(s))rules.rotate=visit;
      if(ca)Object.assign(rules,{brakes:visit,brakeLines:visit,batteryCheck:visit,fluidCheck:visit,washer:visit,cabinCheck:[36000,0]});
      const note=withWheel([
        "With an oil life monitor, change the oil and filter when prompted or at least yearly. Service visits include an inspection. Check your manual for earlier limits, filters and fluids.",
        "如有機油壽命監測，請按提示更換機油及濾芯，最少每年一次。保養時亦需檢查車輛。請查閱手冊所列較短週期及濾芯和油液要求。",
        "如有机油寿命监测，请按提示更换机油和机滤，至少每年一次。保养时也要检查车辆。请查阅手册所列较短周期及滤芯和油液要求。",
        "오일 수명 모니터가 있다면 알림이 뜨거나 늦어도 1년이 되면 오일과 필터를 교환하세요. 정비 시 차량도 점검하세요. 더 짧은 주기와 필터 및 오일 교환 기준은 설명서를 확인하세요."
      ]);
      const more=ca?
       "GM Canada suggests a cabin filter change at 36,000 km if fitted. Some manuals call for inspection and replacement only if needed.|GM 加拿大建議配有車廂濾芯的車輛在 36,000 公里更換，部分手冊只要求檢查並按需更換。|GM 加拿大建议配有空调滤芯的车辆在 36,000 公里更换，部分手册仅要求检查并按需更换。|GM 캐나다는 실내 필터가 있으면 36,000 km에 교환하도록 권장합니다. 일부 설명서는 점검 후 필요한 경우에만 교환하도록 안내합니다.":
       "The oil life display takes priority over the mileage estimate. Inspect wipers each season and replace if worn.|機油壽命提示優先於預估里數。每季檢查雨刷，磨損時更換。|机油寿命提示优先于预计里程。每季检查雨刷，磨损时更换。|예상 거리보다 오일 수명 표시를 우선하세요. 계절마다 와이퍼를 확인하고 마모 시 교환하세요.";
      return found(rules,schedule,"brand",note.split("|").map((n,i)=>n+" "+more.split("|")[i]).join("|"),
       {sources:[schedule,oil,ca&&service+"filters",guide].filter(Boolean)});
    }
    if(ca&&kind==="Diesel"&&!/2500|3500|HD\b/.test(s)){
      return general({visit,rotate:visit,brakes:visit,brakeLines:visit,batteryCheck:visit,fluidCheck:visit,washer:visit},service+"vehicle-inspection",withWheel([
        "These are vehicle checks only. Use the diesel supplement and dashboard reminders for oil, fuel filters, belts and coolant.",
        "以下僅為車輛檢查。請按柴油引擎補充手冊及儀錶提示處理機油、燃油濾芯、皮帶和冷卻液。",
        "以下仅为车辆检查。请按柴油发动机补充手册和仪表提示处理机油、燃油滤芯、皮带和冷却液。",
        "차량 점검 항목만 표시됩니다. 엔진 오일, 연료 필터, 벨트 및 냉각수는 디젤 보충 설명서와 계기판 알림을 따르세요."
      ]));
    }
  }
  if(ca&&b==="Ford"&&!ev&&!/SUPER DUTY|POLICE|SPECIAL SERVICE/.test(s))return general(
    {tires:[0,1],washer:[0,1],lights:[0,1],coolantCheck:[0,6]},
    "https://www.ford.ca/cmslibs/content/dam/brand_ford/en_ca/brand/owners/brochures/ServiceBrochure_8.5x11_EN.pdf#page=4",
    "Ford Canada’s owner checks only. Check oil level monthly, battery connections and door drains twice a year. Look up your service schedule in the model manual and follow dashboard reminders.|僅列出加拿大 Ford 的車主自檢項目。每月檢查機油油位，每半年檢查電池接頭和車門排水孔。定期保養請依車型手冊及儀錶提示。|仅列出加拿大 Ford 的车主自检项目。每月检查机油油位，每半年检查电池接头和车门排水孔。定期保养请按车型手册和仪表提示。|포드 캐나다의 자가 점검 항목입니다. 엔진 오일량은 매월, 배터리 단자와 도어 배수구는 6개월마다 점검하세요. 정기 정비는 모델별 설명서와 계기판 알림을 따르세요."
  );
});
