"use strict";
// North American schedule planner. Inputs live only in the current tab's memory.
// Each pair is distance in the market’s units, age (months). Zero means no cap on that axis.
// A second pair supersedes the first after a documented service.
window.LanePlanner=(()=>{
 const terms={
 "oil": [
  "Change engine oil and filter",
  "更換引擎機油及濾芯",
  "更换机油和机滤", "엔진 오일 및 오일 필터 교환","oc"
 ],
 "plug": [
  "Replace spark plugs",
  "更換火花塞",
  "更换火花塞", "점화 플러그 교환",
  "sp"
 ],
 "cool": [
  "Replace engine coolant",
  "更換引擎冷卻液",
  "更换发动机冷却液", "엔진 냉각수 교환",
  "co"
 ],
 "coolEV": [
  "Replace electric drive coolant",
  "更換電動系統冷卻液",
  "更换电驱系统冷却液", "전기 구동계 냉각수 교환"
 ],
 "air": [
  "Replace engine air filter",
  "更換引擎空氣濾芯",
  "更换发动机空气滤芯", "엔진 에어 필터 교환",
  "ef"
 ],
 "cabin": [
  "Replace cabin air filter",
  "更換冷氣隔塵網",
  "更换空调滤芯", "에어컨 필터 교환",
  "cf"
 ],
 "brakeFluid": [
  "Replace brake fluid",
  "更換煞車油",
  "更换制动液", "브레이크액 교환",
  "bf"
 ],
 "mt": [
  "Change manual transmission oil",
  "更換手排變速箱油",
  "更换手动变速箱油", "수동변속기 오일 교환","mt"
 ],
 "at": [
  "Change automatic transmission fluid",
  "更換自動變速箱油",
  "更换自动变速箱油", "자동변속기 오일 교환","at"
 ],
 "rearDiff": [
  "Change rear differential oil",
  "更換後差速器油",
  "更换后差速器油", "뒤 디퍼렌셜 오일 교환",
  "rd"
 ],
 "frontDiff": [
  "Change front differential oil",
  "更換前差速器油",
  "更换前差速器油", "앞 디퍼렌셜 오일 교환",
  "fd"
 ],
 "transfer": [
  "Change transfer case oil",
  "更換分動箱油",
  "更换分动箱油", "트랜스퍼 케이스 오일 교환"
 ],
 "fuelFilter": [
  "Replace fuel filter",
  "更換燃油濾芯",
  "更换燃油滤芯", "연료 필터 교환"
 ],
 "timingBelt": [
  "Replace timing belt",
  "更換正時皮帶",
  "更换正时皮带", "타이밍 벨트 교환"
 ],
 "rotate": [
  "Rotate tires",
  "輪胎換位",
  "轮胎换位", "타이어 위치 교환","ro"
 ],
 "brakes": [
  "Inspect disc brakes",
  "檢查碟式煞車",
  "检查盘式制动器", "디스크 브레이크 점검",
  "bs"
 ],
 "drumCheck": [
  "Inspect drum brakes where fitted",
  "檢查鼓式煞車（如有）",
  "检查鼓式制动器（如有）", "드럼 브레이크 점검(장착 차량)"
 ],
 "brakeService": [
  "Clean and service disc brakes",
  "清潔保養煞車碟及煞車皮",
  "清洁保养制动盘及制动片", "디스크 브레이크 청소 및 정비",
  "bs"
 ],
 "fluidCheck": [
  "Check brake fluid level",
  "檢查煞車油液位",
  "检查制动液液位", "브레이크액 수위 점검",
  "bf"
 ],
 "beltCheck": [
  "Inspect drive belts",
  "檢查傳動皮帶",
  "检查传动皮带", "구동 벨트 점검",
  "db,bt"
 ],
 "belt": [
  "Replace drive belts",
  "更換傳動皮帶",
  "更换传动皮带", "구동 벨트 교환",
  "db"
 ],
 "batteryCheck": [
  "Inspect 12 V battery",
  "檢查 12 V 電池",
  "检查 12 V 蓄电池", "12V 배터리 점검",
  "ba"
 ],
 "steering": [
  "Inspect steering and linkage",
  "檢查轉向系統及連桿",
  "检查转向系统及连杆", "조향 장치 및 연결부 점검"
 ],
 "suspension": [
  "Inspect suspension and joints",
  "檢查懸掛及球接頭",
  "检查悬架及球头", "서스펜션 및 조인트 점검"
 ],
 "brakeLines": [
  "Inspect brake pipes and hoses",
  "檢查煞車喉管",
  "检查制动管路", "브레이크 배관 및 호스 점검"
 ],
 "boots": [
  "Inspect driveshaft boots",
  "檢查傳動軸防塵套",
  "检查传动轴防尘套", "구동축 부트 점검"
 ],
 "exhaust": [
  "Inspect exhaust and heat shields",
  "檢查排氣系統及隔熱板",
  "检查排气系统和隔热板", "배기 계통 및 방열판 점검"
 ],
 "emissions": [
  "Inspect emissions hoses",
  "檢查排放系統管路",
  "检查排放系统管路", "배출가스 제어 호스 점검"
 ],
 "fuelLines": [
  "Inspect fuel lines and hoses",
  "檢查燃油管路",
  "检查燃油管路", "연료 배관 및 호스 점검"
 ],
 "hinges": [
  "Lubricate hinges",
  "潤滑鉸鏈",
  "润滑铰链", "경첩 윤활"
 ],
 "body": [
  "Check body for corrosion",
  "檢查車身鏽蝕",
  "检查车身锈蚀", "차체 부식 점검"
 ],
 "locks": [
  "Lubricate locks",
  "潤滑門鎖",
  "润滑门锁", "잠금장치 윤활"
 ],
 "tires": [
  "Check tire pressure and wear",
  "檢查胎壓及磨損",
  "检查胎压和磨损", "타이어 공기압 및 마모 점검",
  "ti,tr"
 ],
 "airCheck": [
  "Inspect engine air filter",
  "檢查引擎空氣濾芯",
  "检查发动机空气滤芯", "엔진 에어 필터 점검",
  "ef"
 ],
 "airClean": [
  "Clean engine air filter",
  "清潔引擎空氣濾芯",
  "清洁发动机空气滤芯", "엔진 에어 필터 청소",
  "ef"
 ],
 "coolantCheck": [
  "Check coolant level",
  "檢查冷卻液液位",
  "检查冷却液液位", "냉각수 수위 점검",
  "co"
 ],
 "lights": [
  "Check lights",
  "檢查車燈",
  "检查车灯", "등화 장치 점검",
  "lb"
 ],
 "kit": [
  "Check tire kit expiry if fitted",
  "檢查補胎劑有效期（如有）",
  "检查补胎剂有效期（如有）", "타이어 수리 키트 유효기간 확인(비치 차량)"
 ],
 "bolts": [
  "Check chassis and body fasteners",
  "檢查底盤及車身螺栓",
  "检查底盘和车身螺栓", "섀시 및 차체 체결부 점검"
 ],
 "washer": [
  "Check washer fluid",
  "檢查洗窗水",
  "检查玻璃水", "워셔액 점검"
 ],
 "booster": [
  "Inspect brake booster",
  "檢查煞車助力器",
  "检查制动助力器", "브레이크 부스터 점검"
 ],
 "atCheck": [
  "Inspect automatic transmission fluid",
  "檢查自動變速箱油",
  "检查自动变速箱油", "자동변속기 오일 점검"
 ],
 "frontDiffCheck": [
  "Inspect front differential oil",
  "檢查前差速器油",
  "检查前差速器油", "앞 디퍼렌셜 오일 점검",
  "fd"
 ],
 "rearDiffCheck": [
  "Inspect rear differential oil",
  "檢查後差速器油",
  "检查后差速器油", "뒤 디퍼렌셜 오일 점검",
  "rd"
 ],
 "hvFilter": [
  "Clean traction battery air filter",
  "清潔動力電池濾網",
  "清洁动力电池滤网", "구동 배터리 냉각용 에어 필터 청소"
 ],
 "valveCheck": [
  "Check valve clearance for noise",
  "檢查氣門間隙異響",
  "检查气门间隙异响", "밸브 간극 이상 소음 점검"
 ],
 "powerLevel": [
  "Check power steering fluid level",
  "檢查動力轉向油油位",
  "检查动力转向液液位", "파워 스티어링 오일 수위 점검","psf"
 ],
 "cooling": [
  "Inspect cooling system and hoses",
  "檢查冷卻系統及喉管",
  "检查冷却系统和软管", "냉각 계통 및 호스 점검"
 ],
 "slides": [
  "Lubricate caliper slides",
  "潤滑煞車卡鉗滑軌",
  "润滑制动卡钳滑轨", "브레이크 캘리퍼 슬라이드 핀 윤활",
  "bs"
 ],
 "parking": [
  "Inspect parking brake",
  "檢查駐車煞車",
  "检查驻车制动", "주차 브레이크 점검"
 ],
 "lugs": [
  "Check wheel nut torque",
  "檢查輪圈螺帽扭力",
  "检查车轮螺母扭矩", "휠 너트 조임 토크 점검"
 ],
 "joints": [
  "Lubricate greasable U-joints",
  "潤滑可加油萬向節",
  "润滑可加油万向节", "그리스 주입식 유니버설 조인트 윤활"
 ],
 "bearing": [
  "Lubricate front wheel bearings",
  "潤滑前輪軸承",
  "润滑前轮轴承", "앞바퀴 베어링 윤활"
 ],
 "pcv": [
  "Replace PCV valve",
  "更換曲軸箱通風閥",
  "更换曲轴箱通风阀", "PCV 밸브 교환"
 ],
 "pcvCheck": [
  "Inspect PCV valve",
  "檢查曲軸箱通風閥",
  "检查曲轴箱通风阀", "PCV 밸브 점검"
 ],
 "shield": [
  "Inspect exhaust heat shields",
  "檢查排氣隔熱板",
  "检查排气隔热板", "배기 계통 방열판 점검"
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
  "Abrasive particles can damage loaded bearings. The right oil, correct level and intact seals work together. A leak, water entry or metal flakes call for inspection even at low mileage. Confirm the actual gear case. Some front differentials share transmission fluid.|磨粒會損傷承受負荷的軸承。油液規格、油量和密封都很重要。即使里數低，如有漏油、進水或金屬碎片也應檢查。部分前差速器與變速箱共用油液，須核對結構。|磨粒会损伤承受载荷的轴承。油液规格、油量和密封都很重要。即使里程低，如有漏油、进水或金属碎片也应检查。部分前差速器与变速箱共用油液，须核对结构。|오일 속 마모 입자는 하중을 받는 베어링을 손상시킬 수 있습니다. 규격에 맞는 오일을 적정량 유지하고 씰이 손상되지 않았는지 확인하세요. 누유나 물 유입 흔적, 금속 가루가 보이면 주행거리가 짧아도 점검을 받으세요. 앞 디퍼렌셜과 변속기가 오일을 함께 쓰는 차도 있으므로 실제 장착된 장치를 먼저 확인하세요.",
  [
   [
    "NASA · 2014-218071",
    "https://ntrs.nasa.gov/api/citations/20150002748/downloads/20150002748.pdf#page=6"
   ]
  ]
 ],
 "rd": [
  "Abrasive particles can damage loaded bearings. The right oil, correct level and intact seals work together. A leak, water entry or metal flakes call for inspection even at low mileage. Confirm the actual gear case. Some front differentials share transmission fluid.|磨粒會損傷承受負荷的軸承。油液規格、油量和密封都很重要。即使里數低，如有漏油、進水或金屬碎片也應檢查。部分前差速器與變速箱共用油液，須核對結構。|磨粒会损伤承受载荷的轴承。油液规格、油量和密封都很重要。即使里程低，如有漏油、进水或金属碎片也应检查。部分前差速器与变速箱共用油液，须核对结构。|오일 속 마모 입자는 하중을 받는 베어링을 손상시킬 수 있습니다. 규격에 맞는 오일을 적정량 유지하고 씰이 손상되지 않았는지 확인하세요. 누유나 물 유입 흔적, 금속 가루가 보이면 주행거리가 짧아도 점검을 받으세요. 앞 디퍼렌셜과 변속기가 오일을 함께 쓰는 차도 있으므로 실제 장착된 장치를 먼저 확인하세요.",
  [
   [
    "NASA · 2014-218071",
    "https://ntrs.nasa.gov/api/citations/20150002748/downloads/20150002748.pdf#page=6"
   ]
  ]
 ],
 "ma": [
  "A contaminated hot-film sensor can underreport airflow and change engine performance. The test is whether sensor data agrees with actual airflow. Only clean a sensor if the repair procedure permits it. A damaged element needs a different repair.|熱膜感應器受污染，可能低估進氣量，影響引擎表現。須比較實際進氣量與讀數，只在維修程序容許時清潔。元件損壞則要另行處理。|热膜传感器受污染可能低估进气量，影响发动机表现。应比较实际进气量与读数，仅在维修程序允许时清洁。元件损坏时需要另行处理。|열막식 공기유량 센서가 오염되면 실제보다 적은 공기량을 감지해 엔진 성능에 영향을 줄 수 있습니다. 센서 측정값을 실제 흡기량과 비교하세요. 정비 지침에서 허용하는 경우에만 센서를 청소하세요. 감지 소자가 손상됐다면 다른 수리가 필요합니다.",
  [
   [
    "Energy · Wang et al. (2026)",
    "https://www.sciencedirect.com/science/article/abs/pii/S0360544226015252"
   ]
  ],
  "Mass airflow sensor|空氣流量感應器|空气流量传感器|공기유량 센서(MAF)"
 ],
 "tb": [
  "At idle, air passes through a narrow gap around the throttle plate. Deposits can restrict that gap and make the idle uneven. If an inspection confirms buildup is the cause, cleaning can restore airflow and may save the cost of a new throttle body.|引擎怠速時，空氣會流經節氣門邊緣的狹縫。積垢令縫隙變窄，可能造成怠速不穩。若檢查確認是積垢所致，清潔有助恢復正常進氣，亦可能省下更換節氣門的費用。|发动机怠速时，空气会通过节气门边缘的窄缝。积垢让缝隙变窄，可能导致怠速不稳。如果检查确认是积垢所致，清洁有助于恢复正常进气，还可能省下更换节气门的费用。|공회전 중에는 스로틀 밸브 주변의 좁은 틈으로 공기가 흐릅니다. 이 틈에 이물질이 쌓이면 공회전이 불안정해질 수 있습니다. 점검 결과 이물질이 원인이라면 청소만으로 공기 흐름을 회복해 스로틀 보디 교체 비용을 아낄 수도 있습니다.",
  [
   [
    "International Journal of Engine Research",
    "https://journals.sagepub.com/doi/10.1177/1468087414561273"
   ]
  ],
  "Throttle body|節氣門|节气门|스로틀 보디"
 ],
 "me": [
  "In engines that use direct injection alone, fuel goes straight into the cylinders. It never washes the backs of the intake valves. Carbon can build up there and make a valve stick, causing the engine to run roughly. If an inspection confirms the cause, cleaning the valves can help the engine run smoothly again. Heavy deposits may require mechanical removal. Timing depends on what the inspection shows.|只採用缸內直噴的引擎會將汽油直接噴入汽缸，汽油不會沖洗進氣門背面。積碳可能令氣門卡住，導致引擎運轉不穩。若檢查確認是積碳所致，清潔氣門有助恢復順暢運轉。嚴重積碳可能需要用機械方式清除。清潔時機視乎檢查結果。|只采用缸内直喷的发动机会将汽油直接喷入气缸，汽油不会冲洗进气门背面。积碳可能使气门卡滞，导致发动机运转不稳。如果检查确认是积碳所致，清洁气门有助于恢复平稳运转。严重积碳可能需要用机械方式清除。清洁时机取决于检查结果。|직분사만 사용하는 엔진은 연료를 실린더 안으로 바로 분사하므로 흡기 밸브 뒷면이 연료로 씻기지 않습니다. 이곳에 탄소 찌꺼기가 쌓이면 밸브가 걸려 엔진이 불규칙하게 작동할 수 있습니다. 점검으로 원인을 확인한 뒤 밸브를 청소하면 도움이 됩니다. 찌꺼기가 두껍게 쌓였을 때는 물리적으로 제거해야 할 수도 있습니다. 청소 시기는 점검 결과에 따라 결정하세요.",
  [
   [
    "SAE · 2016-01-2252",
    "https://saemobilus.sae.org/articles/formation-intake-valve-deposits-gasoline-direct-injection-engines-2016-01-2252"
   ]
  ],
  "Intake valve deposits · GDI|直噴引擎進氣門積碳|直喷发动机进气门积碳|흡기 밸브의 탄소 퇴적물 · GDI"
 ],
 "ac": [
  "Researchers found bacterial and fungal films on automotive A/C components in cars selected mostly for odour complaints. Check for a damp evaporator, trapped debris or a drainage problem. Cleaning the affected surfaces can address the smell at its source.|研究在多輛主要因異味而送檢的汽車冷氣系統中發現細菌及真菌生物膜。檢查潮濕的蒸發器、污垢及排水狀況，針對源頭清潔有助減少異味。|研究在多辆主要因异味而送检的汽车空调系统中发现细菌及真菌生物膜。检查潮湿的蒸发器、污垢及排水情况，针对源头清洁有助于减少异味。|주로 냄새 문제로 조사한 차량의 에어컨 부품에서 세균과 곰팡이로 이루어진 막이 발견됐습니다. 증발기에 습기가 남아 있는지, 이물질이 쌓였거나 배수구가 막혔는지 확인하세요. 오염된 부위를 청소하면 냄새의 원인을 없애는 데 도움이 됩니다.",
  [
   [
    "PubMed · 10441727",
    "https://pubmed.ncbi.nlm.nih.gov/10441727/"
   ]
  ]
 ],
 "of": [
  "An oil change removes contaminants carried in the old oil. An engine oil flush may loosen soft deposits that cling to narrow oil passages. Routine engine flushes aren’t recommended. Follow the oil and filter schedule, even on short trips. Have heavy sludge or restricted flow diagnosed first.|換油能帶走舊機油中的雜質。引擎機油系統清洗可能有助鬆解黏在狹窄油道內的軟油泥。日常保養毋須定期清洗，即使只行短途也要按時更換機油及濾芯。若油泥嚴重或供油不暢，請先查明原因。|换油可带走旧机油中的杂质。发动机油路清洗可能有助于松动附着在狭窄油道内的软油泥。日常保养无需定期清洗，即使只跑短途也要按时更换机油和机滤。若油泥严重或供油不畅，请先查明原因。|오일을 교환하면 오일에 떠 있던 이물질이 빠져나갑니다. 엔진 오일 플러싱은 좁은 오일 통로에 붙은 부드러운 슬러지를 일부 떼어낼 수 있습니다. 정기적인 플러싱은 권장하지 않습니다. 단거리 위주로 주행해도 오일과 필터는 제때 교환하세요. 슬러지가 심하거나 오일 흐름이 원활하지 않다면 먼저 원인을 진단받으세요.",
  [
   ["King Bearings · Oil feed holes","https://www.kingbearings.com/wp-content/uploads/2014/10/Oil-hole-of-new-design-for-high-performance-bearings.pdf#page=2"],
   ["Wynn’s · Cleaner product data","https://www.wynns.eu/products/TDS/W51265_TDS_EN.pdf"],
   [
    "SAE · 912387",
    "https://saemobilus.sae.org/papers/observations-a-transparent-oil-pan-cold-start-short-trip-service-912387"
   ],
   [
    "Mazda · Oil pressure",
    "https://www.mazda.ca/en/digital-owners-manual/2025/cx-50/contents/68140800.html"
   ]
  ],
  "Engine Oil Flush and sludge|引擎機油系統清洗與油泥|发动机油路清洗与油泥|엔진 오일 플러싱과 슬러지"
 ]
};
 Object.assign(terms,{
  compatibleRotation:["Rotate tires if front and rear sizes match","前後輪尺寸相同才換位","前后轮尺寸相同才换位","앞뒤 타이어 규격이 같을 때만 위치 교환"],
  wiperCheck:["Inspect wipers and washers","檢查雨刷及噴水器","检查雨刷和喷水器","와이퍼와 워셔 작동 점검"],
  mtCheck:["Inspect manual transmission oil","檢查手排變速箱油","检查手动变速箱油", "수동변속기 오일 점검","mt"],
  cvNuts:["Tighten rear inboard CV joint nuts","緊固後傳動軸內側等速接頭螺帽","紧固后传动轴内侧等速万向节螺母", "뒤쪽 등속 조인트 안쪽 너트 조임"],
  pdkClutch:["Change PDK clutch fluid (ATF)","更換 PDK 離合器油 (ATF)","更换 PDK 离合器油 (ATF)","PDK 클러치 오일(ATF) 교환"],
  pdkOil:["Change PDK gearbox oil","更換 PDK 齒輪油","更换 PDK 齿轮油","PDK 기어 오일 교환"],
  radiatorCheck:["Check radiator and air intakes for blockage","檢查水箱及進氣口有否堵塞","检查散热器及进气口是否堵塞","라디에이터 및 공기 흡입구 막힘 점검"],
  keyBattery:["Replace key fob battery","更換遙控鑰匙電池","更换遥控钥匙电池","스마트키 배터리 교환"],
  propService:["Tighten or lubricate the propeller shaft as specified","按規定緊固或潤滑傳動軸","按规定紧固或润滑传动轴", "제조사 지침에 따라 프로펠러 샤프트 체결부 조임 또는 윤활"],
  brakeMaintenance:["Service brakes","保養煞車系統","保养制动系统", "브레이크 정비","bs"],
  clutchCheck:["Inspect clutch fluid and operation","檢查離合器油液及操作","检查离合器油液和操作", "클러치액 및 클러치 작동 상태 점검"],
  shiftCheck:["Inspect shift lever","檢查排檔桿","检查换挡杆", "변속 레버 점검"],
  shaftBolts:["Tighten propeller shaft bolts","緊固傳動軸螺栓","紧固传动轴螺栓", "프로펠러 샤프트 볼트 조임"],
  cabinIfFitted:["Replace cabin air filter if fitted","更換冷氣隔塵網（如有）","更换空调滤芯（如有）", "에어컨 필터 교환(장착 차량)","cf"],
  cabinCheck:["Inspect cabin air filter","檢查冷氣隔塵網","检查空调滤芯", "에어컨 필터 점검","cf"],
  brakeMeasure:["Measure brakes for wear","量度煞車部件磨損","测量制动部件磨损", "브레이크 마모량 측정","bs"],
  hvCheck:["Inspect hybrid battery intake filter if fitted","檢查混能電池進氣濾網（如有）","检查混动电池进气滤网（如有）", "하이브리드 배터리 냉각용 흡기 필터 점검(장착 차량)"],
  heaterCheck:["Inspect engine block heater if fitted","檢查引擎預熱器（如有）","检查发动机预热器（如有）", "엔진 블록 히터 점검(장착 차량)"],
  evCoolCheck:["Check heater and traction battery coolant for leaks","檢查暖氣及動力電池冷卻液有否滲漏","检查暖风及动力电池冷却液有无泄漏", "히터 및 구동 배터리 냉각수 누출 점검"],
  evGearCheck:["Check electric transaxle for leaks","檢查電動驅動橋有否漏油","检查电驱动桥有无漏油", "전기 구동 트랜스액슬 누유 점검"],
  visit:["Scheduled visit","定期保養","定期保养", "정기 점검"],
  oilLimit:["Engine oil change","更換機油","更换机油", "엔진 오일 교환","oc"],
  oilFilter:["Replace oil filter","更換機油濾芯","更换机油滤芯", "오일 필터 교환"],
  testBrake:["Test brake fluid condition","測試煞車油狀況","检测制动液状况", "브레이크액 상태 검사","bf"],
  wipers:["Replace wiper blades","更換雨刷","更换雨刷", "와이퍼 블레이드 교환","wi"],
  hepa:["Replace HEPA filter, if equipped","更換 HEPA 濾芯（如有）","更换 HEPA 滤芯（如有）", "HEPA 필터 교환(장착 차량)"],
  inverter:["Replace inverter coolant","更換逆變器冷卻液","更换逆变器冷却液", "인버터 냉각수 교환"]
 });
 const regions={CA:"Canada|加拿大|加拿大|캐나다",US:"United States|美國|美国|미국",MX:"Mexico|墨西哥|墨西哥|멕시코"};
 const state={market:"CA",make:"",manual:{},year:"",model:"",trim:"",engine:"",gear:"",drive:"",km:"",start:"",records:{},flags:{},focus:"",show:false};
 let data,root,lang=0,row,profile,rows,ready=false,comparisons={};
 const t=s=>{
  const parts=s.split("|"),english=parts[0];
  return parts[lang]||(lang===3&&window.LaneKorean?.[english])||english;
 };
 const compactScript=()=>lang===1||lang===2;
 const el=(tag,txt="",cls="")=>{const n=document.createElement(tag);n.className=cls;n.textContent=txt;return n};
 const note=s=>el("p",s,"mx-copy");
 function link(text,url,out=false){
  const a=el("a",text);a.href=url;
  if(out){a.target="_blank";a.rel="noopener noreferrer";a.referrerPolicy="no-referrer"}
  return a;
 }
 const suffix=l=>["","-tc","-sc","-ko"][l];
 const unit=()=>state.market==="US"?"mi":"km";
 const horizon=()=>state.market==="US"?5000:8000;
 const fmt=x=>x.toLocaleString("en-CA")+" "+unit();
 const electric=()=>row?.kind==="BEV"||row?.kind==="FCEV"||row?.model==="MX-30";
 const month=x=>{const [y,m]=String(x).split("-").map(Number);return /^\d{4}-(0[1-9]|1[012])$/.test(x)?12*y+m-1:null};
 const calendar=x=>String(Math.floor(x/12))+"-"+String(x%12+1).padStart(2,"0");
 // Drivers enter a month, without a day. Show both possible months for a partial interval.
 const date=x=>Number.isInteger(x)?calendar(x):calendar(Math.floor(x))+" – "+calendar(Math.ceil(x));
 const today=()=>{let d=new Date();return d.getFullYear()*12+d.getMonth()};
 const months=x=>x+t(" months| 個月| 个月|개월");
 const or=()=>t(" or | 或 | 或 | 또는 ");
 const pair=(k,m,u=unit())=>[k?k.toLocaleString("en-CA")+" "+u:"",m?months(m):""].filter(Boolean).join(or());
 const firstVisitOnly=rule=>rule[2]===0&&rule[3]===0;
 const interval=([k,m,x,y],u=unit())=>firstVisitOnly([k,m,x,y])?t("First milestone shown · |僅列首次里程碑 · |仅列首次里程碑 · |최초 정비 시점 · ")+pair(k,m,u):(x==null?t("Every |每 |每 |매 "):t("First |首次 |首次 |최초 "))+pair(k,m,u)+(x==null?"":t(", then every |，之後每 |，之后每 |, 이후 매 ")+pair(x,y,u));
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
 const koreanSources={
  "Monroe · Shock leaks":"Monroe · 쇼크 업소버 누유",
  "Monroe · Replacing a pair":"Monroe · 양쪽 동시 교환",
  "Michelin · Bead and rim inspection":"Michelin · 비드 및 림 점검",
  "Firestone · Slow tire leaks":"Firestone · 타이어 미세 누출",
  "USTMA · Tire valves":"USTMA · 타이어 밸브",
  "Schrader · TPMS service":"Schrader · 공기압 센서 정비",
  "Michelin · Wheel alignment":"Michelin · 휠 얼라인먼트",
  "Monroe · Alignment after suspension work":"Monroe · 서스펜션 작업 후 얼라인먼트",
  "SAE · Shift clutch friction": "SAE · 변속 클러치 마찰",
  "FTC · Transmission diagnosis": "FTC · 변속기 진단",
  "SAE · Manual transmission synchronizers": "SAE · 수동변속기 동기화 장치",
  "FTC · Starting and charging checks": "FTC · 시동 및 충전 점검",
  "CPSC · Coin cell safety": "CPSC · 동전형 전지 안전",
  "Canadian Centre for Occupational Health and Safety · Lead-acid batteries": "캐나다 산업안전보건센터 · 납축전지",
  "SAE · Short trips and engine oil": "SAE · 단거리 주행과 엔진 오일",
  "NHTSA · Tire care": "NHTSA · 타이어 관리",
  "NHTSA · Wiper blades": "NHTSA · 와이퍼 블레이드",
  "Journal of Aerosol Science · Cabin filter loading": "Journal of Aerosol Science · 에어컨 필터의 먼지 축적",
  "Cabin filters and mould · PubMed Central": "에어컨 필터와 곰팡이 · PubMed Central",
  "Oak Ridge National Laboratory · Engine airflow": "오크리지 국립연구소 · 엔진 흡기량",
  "Engine filters and abrasive wear · PubMed Central": "엔진 필터와 입자에 의한 마모 · PubMed Central",
  "Materials · Gear oil contamination and wear": "Materials · 기어 오일 오염과 마모",
  "SAE · Water in automotive lubricants": "SAE · 자동차 윤활유 속 수분",
  "SAE · Water in brake fluid": "SAE · 브레이크액 속 수분",
  "SAE · Spark plug wear and misfires": "SAE · 점화 플러그 마모와 실화",
  "California Air Resources Board · Flashing check engine light": "캘리포니아 대기자원위원회 · 엔진 경고등 점멸",
  "SAE · Engine coolant protection": "SAE · 엔진 냉각수의 보호 기능",
  "NHTSA · Belts, batteries and lights": "NHTSA · 벨트, 배터리 및 등화 장치",
  "Transport Canada · Riding on Air": "캐나다 교통부 · 타이어 관리 안내",
  "USTMA · Tire repair basics": "USTMA · 타이어 수리의 기본",
  "B.C. Vehicle Inspection Manual · Disc brakes": "BC주 차량 검사 지침 · 디스크 브레이크",
  "Vermont DMV · Surface rust and pitting": "버몬트주 차량관리국 · 표면 녹과 점 부식",
  "Automotive Brake Systems · Rotor thickness": "Automotive Brake Systems · 브레이크 디스크 두께",
  "King Bearings · Oil feed holes": "King Bearings · 오일 공급 구멍",
  "Wynn’s · Cleaner product data": "Wynn’s · 세정제 제품 자료",
  "Mazda · Oil pressure": "마쓰다 · 오일 압력"
};
 function cite(wrap,refs){
  if(!refs?.length)return;
  const p=el("div","","mx-cites");
  for(const [name,url] of refs)p.append(link(lang===3?koreanSources[name]||name:name,url,true));
  wrap.append(p);
 }
 function byModel(q){return q.replace(/ (PHEV|Hybrid|RF)$/i,"").replace(/[^a-z0-9]/gi,"").toLowerCase()}
 const same=(year,model)=>row&&(!year||+year===+row.year)&&(!model||byModel(row.model)===byModel(model)&&(!/PHEV|Hybrid/.test(model)||row.engine.includes(model.split(" ").pop())));
 const gearTitle=id=>id==="auto"?t("Automatic|自動波|自动挡|자동"):id==="manual"?t("Manual|手波|手动挡|수동"):id?t("Unspecified|未註明|未注明|미지정"):"";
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
  return Object.assign(item,{chooseGearbox:true,scope,rules,marks,visits:Object.keys(visits).length?visits:null,
    sources:unique(menus.flatMap(m=>m.sources)),advice:"Only items shared by the matching transmissions are shown. Check the vehicle manual for transmission-specific work.|只列出各相符變速箱共有的保養項目。請查閱車主手冊以核對個別要求。|只列出各匹配变速箱共有的保养项目。请查阅车主手册以核对个别要求。|해당 변속기 모델에 공통으로 적용되는 항목만 표시합니다. 변속기별 정비 항목은 차량 사용 설명서에서 확인하세요."});
 }
 function modelName(make,model){
  if(make!=="Ferrari")return model;
  return ({"F167 ABA":"12Cilindri (F167 ABA)","F167 ADA":"12Cilindri Spider (F167 ADA)","F175 AHA":"Purosangue (F175 AHA)"})[model]||model;
 }
 function gearboxLabel(code){
  if(code==="AV")return "CVT";
  const count=/^(?:AS?(\d+)|(\d+)At)$/i.exec(code);
  if(count)return (count[1]||count[2])+t("-speed| 速| 速|단")+" ("+code+")";
  return code;
 }
 const ttl=()=>[row.year,row.make||"Mazda",modelName(row.make,row.model),row.engine,gearName(row.gear),state.gearbox&&gearboxLabel(state.gearbox),row.drive].filter(Boolean).join(" · ");
 // A local preventive suggestion stays out of the factory schedule and due-date engine.
 function localDiffApplies(){
  return row&&!row.market&&!electric()&&profile&&row.drive!=="FWD"&&!profile.rearDiff&&!profile.rearDiffSevere&&!profile.rearDiffLoad;
 }
 function localDiff(){
  const box=el("div","","mx-local");
  box.append(el("strong",t("Advisor recommendation · Vancouver|保養顧問建議 · 溫哥華|服务顾问建议 · 温哥华|정비 상담사 권장 사항 · 밴쿠버")),
    note(t("For driving in humid or coastal areas such as Vancouver, our advisor suggests changing differential oil every 50,000–60,000 km when the unit has its own oil and the manufacturer gives no regular change interval. Follow your vehicle’s schedule first. If the unit was submerged, have it checked promptly without waiting for this mileage.|在溫哥華等潮濕或沿海地區行駛，如差速器使用獨立油液，而原廠沒有訂明定期換油週期，保養顧問建議每 50,000–60,000 公里更換差速器油。以車主手冊為先。若差速器曾浸水，應盡快檢查，毋須等到上述里數。|在温哥华等潮湿或沿海地区行驶，如果差速器使用独立油液，且厂家没有规定定期换油周期，服务顾问建议每 50,000–60,000 公里更换差速器油。以车主手册为准。如果差速器曾被水淹，应尽快检查，无需等到上述里程。|밴쿠버처럼 습도가 높거나 바닷가에 있는 지역에서 운전하신다면, 디퍼렌셜이 별도의 오일을 사용하고 제조사가 정기 교환 주기를 따로 정하지 않은 경우 50,000~60,000km마다 오일을 교환하도록 권장합니다. 차량 제조사의 정비 지침을 우선하세요. 디퍼렌셜이 물에 잠겼다면 주행거리와 관계없이 즉시 점검받으세요.")));
  return box;
 }
 function plugReview(x){
  return t("Mazda’s manual specifies |Mazda 車主手冊列明每 |马自达车主手册列明每 |마쓰다 사용 설명서의 교환 주기는 ")+fmt(x.rule[0])+
   t(". The Canadian service menu also lists plugs at the four-year visit. Review them then if you drive less.| 更換。加拿大保養表亦把火花塞列入第四年的保養項目，里數較少也請在四年時核對。| 更换。加拿大保养表也将火花塞列入第四年的保养项目，里程较少也请在四年时核对。|입니다. 캐나다 정비표에는 4년 차 점검에도 점화 플러그가 포함됩니다. 주행거리가 짧다면 그때도 확인하세요.");
 }
 function researchRefs(key){
  const sources=studies[key][1];
  return key==="of"&&(!row||row.market)?sources.filter(([name])=>name!=="Mazda · Oil pressure"):sources;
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
 serviceSources.ro=serviceSources.wb;
 serviceSources.wa=[["Michelin · Wheel alignment","https://www.michelin.ca/en/auto/learn/tire-maintenance/wheel-alignment-balancing"],["Monroe · Alignment after suspension work","https://www.monroe.com/technical-resources/tech-tips/importance-of-alignment-shock-strut-replacement.html"]];
 serviceSources.sh=[["Monroe · Shock leaks","https://aftermarket.monroe.com/technical-resources/servicegrams/weepage-vs-leakage-shocks-struts.html"],["Monroe · Replacing a pair","https://www.monroe.com/technical-resources/shocks-101/should-shocks-and-struts-be-replaced-in-pairs.html"]];
 serviceSources.vs=[["USTMA · Tire valves","https://www.ustires.org/system/files/files/2024-05/Care%20and%20Service%20Passenger%20and%20Light%20Truck%20Tires%20FINAL%2006%2028%2017.pdf#page=31"],["Schrader · TPMS service","https://www.schradertpms.com/sites/default/files/2017-08/TPMS%20Best%20Practices_CA10004-02.pdf#page=1"]];
 serviceSources.be=[["Michelin · Bead and rim inspection","https://www.michelin.ca/en/auto/learn/tire-maintenance/visual-inspection"],["Firestone · Slow tire leaks","https://www.firestonecompleteautocare.com/blog/tires/slow-tire-leak-causes/"]];
 serviceSources.rd=serviceSources.fd;
 serviceSources.fb=serviceSources.rb=serviceSources.bs;
 serviceSources.fr=serviceSources.rm=serviceSources.rr=serviceSources.fm;
 function topic(target,key,l,year,model,library){
  lang=l;target.replaceChildren();
  const matches=ready&&library&&same(year,model);
  if(matches){
   const list=rules().filter(x=>terms[x.id]?.[4]?.split(",").includes(key));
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
   box.append(el("summary",t("Drive belt inspection|傳動皮帶檢查|传动皮带检查|구동 벨트 점검")),note(beltNote()));
   cite(box,[["NHTSA · "+t("Belts and hoses|皮帶及喉管|皮带与软管|벨트와 호스"),"https://www.nhtsa.gov/sites/nhtsa.gov/files/documents/13631-summer_driving_tips_2018_050818_v2_tag.pdf#page=2"]]);
   target.append(box);
  }
  if(key==="ba"){
   const box=el("details","","mx-evidence");
   box.append(el("summary",t("How battery testing works|電池測試原理|蓄电池测试原理|배터리 검사 방법")),
    note(t("Compare the same test standard on the label and tester. CCA applies to a starting battery with a CCA rating. It does not measure the condition of a hybrid or EV traction battery.|標籤及測試儀須採用相同標準。CCA 適用於標有該額定值的起動電池，不能用來判斷混能車或電動車的動力電池狀況。|标签和测试仪须使用相同标准。CCA 适用于有该额定值的启动电池，不能用来判断混动或电动汽车的动力电池状况。|배터리 라벨과 측정기에 같은 시험 기준이 적용됐는지 확인하세요. 저온 시동 전류(CCA)는 CCA 등급이 표시된 시동용 배터리에만 적용됩니다. 이 수치로는 하이브리드차나 전기차의 구동 배터리 상태를 알 수 없습니다.")));
   cite(box,[["Virginia Tech · Kerley",studies.battery[1][0][1].replace("#page=14","#page=22")]]);target.append(box);
  }
  if(library&&(key==="sidewall"||key==="bulge")){
   const other=key==="bulge"?"sidewall":"bulge";
   const label=key==="bulge"?t("See sidewall cuts and scuffs|查看胎側割傷及擦痕|查看胎侧割伤及擦痕|옆면의 베임과 긁힘 보기"):
    t("See what a tire bulge looks like|查看輪胎鼓包的外觀|查看轮胎鼓包的外观|타이어 혹이 생긴 모습 보기");
   target.append(link(label,"#services-"+other+suffix(l)));
  }
  const references=serviceSources[key]||catalog.find(item=>item.key===key)?.sources;
  if(references&&!studies[key]){
   const box=el("details","","mx-evidence");
   box.append(el("summary",t("Sources|參考資料|参考资料|출처")));
   cite(box,references);target.append(box);
  }
  if(studies[key]){
   const box=el("details","","mx-evidence");
   box.append(el("summary",t("Research and technical notes|研究及技術資料|研究和技术资料|연구 및 기술 자료")),note(t(studies[key][0])));
   cite(box,researchRefs(key));target.append(box);
  }
  if(matches){
   const a=link(t("Return to my schedule|返回保養計劃|返回保养计划|내 정비 일정으로 돌아가기"),"#maintenance"+suffix(l));
   a.onclick=()=>{state.focus=key};
   target.append(a);
  }
 }
 function reset(){
  decoded=null;pickedByHand.clear();
  state.market="CA";
  for(const k of ["year","make","model","trim","engine","gear","drive","gearbox","grade","km","start","focus"])state[k]="";
  clearRecords();state.show=false;row=null;
 }
 function clearRecords(){state.manual={};state.records={};state.flags={};ready=false}
 const unique=a=>[...new Set(a)];
 function pick(label,key,options,blank){
  const n=el("label",t(label)),s=el("select");
  s.setAttribute("aria-label",t(label));s.name=key;
  if(blank||!options.length){const a=el("option",blank||"—");a.value="";s.append(a)}
  for(const value of options){const a=el("option",key==="market"?t(regions[value]):key==="gear"?gearTitle(value):key==="gearbox"?gearboxLabel(value):key==="model"?modelName(state.make,value):value);a.value=value;s.append(a)}
  s.value=state[key];s.disabled=options.length<1||(options.length===1&&!blank);
  s.onchange=()=>{
   const previous=state[key];state[key]=s.value;
   if(decoded){
    if(key==="year"||key==="market"||(key==="make"&&decoded.make&&normalized(decoded.make)!==normalized(s.value))||
       (key==="model"&&decoded.candidates?.length&&!decoded.candidates.includes(s.value))){
     decoded=null;pickedByHand.clear();
    }else pickedByHand.add(key);
   }
   const keys=["market","year","make","model","trim","engine","gear","drive","gearbox","grade"];
   for(const k of keys.slice(keys.indexOf(key)+1)){
    if(key==="year"&&k==="make"&&!previous)continue;
    if(!decoded||!pickedByHand.has(k))state[k]="";
   }
   if(key==="market"||key==="year"||(key==="make"||key==="model")&&previous){state.start="";state.km=""}
   clearRecords();state.show=false;
   build();root.querySelector?.('select[name="'+key+'"]')?.focus({preventScroll:true});
  };n.append(s);return n;
 }
 function field(label,key,val=""){
  const n=el("label",t(label)),input=el("input");
  input.type=key==="km"?"text":"month";input.value=val;input.autocomplete="off";
  if(key==="km"){input.placeholder=unit()==="mi"?t("Enter mi|輸入英里數|输入英里数|마일 입력"):t("Enter km|輸入公里數|输入公里数|km 입력")}
  else{input.max=date(today());input.placeholder="YYYY-MM"}
  n.append(input);return [n,input];
 }
 // Native month pickers can still display decades outside their min/max.
 // Limit only the in-service date. A service record may be many years later.
 function firstOnRoad(){
  const year=el("select"),mo=el("select");
  const yLabel=t("Year|年份|年份|연도"),mLabel=t("Month|月份|月份|월");
  const yBox=el("label",yLabel),mBox=el("label",mLabel);
  yBox.append(year);mBox.append(mo);
  year.name="roadYear";mo.name="roadMonth";
  year.setAttribute("aria-label",t("First on road · year (optional)|首次上路年份（選填）|首次上路年份（选填）|최초 운행 연도(선택)"));mo.setAttribute("aria-label",t("First on road · month|首次上路月份|首次上路月份|최초 운행 월"));
  const add=(n,value,text)=>{const opt=el("option",text);opt.value=value;n.append(opt)};
  const [y0,m0]=state.start.split("-"),y=+state.year,now=today();
  const years=y?[y-1,y,y+1].filter(v=>v*12<=now).map(String):[];
  const choose=t("Select|請選擇|请选择|선택");
  add(year,"",choose);for(const yr of years)add(year,yr,yr);
  year.disabled=!years.length;year.value=years.includes(y0)?y0:"";
  function fillMonths(preferred){
   mo.replaceChildren();add(mo,"",choose);mo.disabled=!year.value;
   const count=year.value?Math.min(12,now-12*Number(year.value)+1):0;
   const names=["January","February","March","April","May","June","July","August","September","October","November","December"];
   for(let i=1;i<=count;i++)add(mo,String(i).padStart(2,"0"),lang===3?i+"월":lang?i+"月":names[i-1]);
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
 const errors=()=>unit()==="mi"?t("Enter whole miles and a valid month within the vehicle’s history.|請輸入整數英里和有效年月。|请输入整数英里和有效年月。|주행거리를 마일 단위의 정수로 입력하고 차량 운행 기간에 해당하는 연월을 선택하세요."):t("Enter whole kilometres and a valid month, no later than today. Check that the record fits the vehicle’s age and current mileage.|請輸入整數公里數和不晚於本月的有效月份，並核對車齡和目前里數。|请输入整数公里数和不晚于本月的有效月份，并核对车龄和当前里程。|주행거리를 km 단위의 정수로 입력하고 이번 달 또는 그 이전의 연월을 선택하세요. 차량 연식과 현재 주행거리에 맞는 기록인지 확인하세요.");
 function btn(txt,fn,cls=""){const b=el("button",t(txt),cls);b.type="button";b.onclick=fn;return b}
 const subhead=title=>el("h2",t(title));
 function refs(r){
  if(r.market)return r.sources.map((url,i)=>{
   let label=t("Service schedule|保養表|保养表|정기 점검표");
   if(url===window.LaneMarket.manual(r.market,r.make))label=r.make==="Toyota"&&r.market==="CA"?
    t("Look up your exact schedule|查閱對應車型保養表|查阅对应车型保养表|내 차량의 정확한 정비 일정 확인"):t("Owner resources|車主資料|车主资料|차량 소유자 자료");
   else if(r.chartNames?.[i])label=r.chartNames[i];
   else if(r.dealerGuide&&i===0)label=t("Dealer guidance|經銷商指引|经销商指引|딜러 안내");
   else if(r.toyotaCycle==="general"&&i===1)label=t("Oil and brake fluid|機油和煞車油|机油和制动液|엔진 오일 및 브레이크액");
   else if(r.scope==="manual")label=t("Owner resources|車主資料|车主资料|차량 소유자 자료");
   else if(r.scope==="brand")label=t("Service guidance|保養指引|保养指引|정비 안내");
   return [r.make+" · "+label,url];
  });
  return r.sources.map((url,i)=>[i?t("Additional source|補充資料|补充资料|추가 출처")+" "+i+" · "+url.split("/")[2]:(r.verified?t("Mazda schedule|Mazda 保養表|马自达保养表|마쓰다 정비 일정"):t("Mazda announcement|Mazda 公告|马自达公告|마쓰다 공지"))+" · "+r.year+" "+r.model+(/#page=/.test(url)?" · PDF "+url.split("#page=")[1]:""),url])}
 function open(node,l,db){root=node;lang=l;data=db;rows=db.rows;build()}
 function coverageTitle(){
  if(row?.scope==="brand"&&row.ownerChecksOnly)return "Owner checks only. Service intervals unverified.|只列車主檢查項目，保養週期未核實。|只列车主检查项目，保养周期未核实。|자가 점검만 안내합니다. 정비 주기는 아직 확인되지 않았습니다.";
  if(row?.scope==="brand"&&row.make==="Toyota"&&profile?.visit&&Object.keys(profile).length===1)return "Visit timing only. Individual services are unverified.|僅有保養時間，尚未核實個別項目。|仅有保养时间，尚未核实个别项目。|점검 시기만 안내합니다. 개별 정비 항목은 아직 확인되지 않았습니다.";
  if(row?.scope!=="specific"||!profile)return "";
  const services=new Set([...Object.keys(profile),...Object.keys(row.visits||{})].map(k=>k.replace(/Severe$/,"")));
  if(services.size!==1)return "";
  if(services.has("rotate"))return "Tire rotation only|僅限輪胎換位|仅限轮胎换位|타이어 위치 교환만 확인됨";
  if(services.has("visit"))return firstVisitOnly(profile.visit)?"First service only|僅限首次保養|仅限首次保养|최초 정비만 확인됨":"Service visits only|僅列保養到期時間|仅列保养到期时间|정기 점검 시기만 확인됨";
  return "One verified service interval|已核實一項保養週期|已核实一项保养周期|정비 항목 한 가지의 주기만 확인됨";
 }
 function scopeTitle(){
  if(row.dealerGuide)return "General dealer guidance|經銷商一般指引|经销商一般指引|딜러의 일반 정비 안내";
  if(row.chooseGearbox&&!Object.keys(profile).length)return "Check your gearbox type|核對變速箱類型|核对变速箱类型|변속기 종류 확인";
  if(!profile||row.scope==="manual")return "Use your owner’s manual|按車主手冊規劃|按车主手册规划|차량 사용 설명서를 확인하세요";
  if(row.scope==="monitor")return "Follow your dashboard reminder|依照儀錶保養提示|按仪表保养提示|계기판의 정비 알림을 따르세요";
  if(row.scope==="brand")return coverageTitle()||"General service reminders|一般保養提示|常规保养提醒|일반 정비 안내";
  return coverageTitle()||"Time or distance, whichever comes first.|時間或里數，以先到者為準。|时间或里程，以先到者为准。|기간과 주행거리 중 먼저 도달하는 기준을 따르세요.";
 }
 function scopeNote(){
  if(row.chooseGearbox&&!Object.keys(profile).length)return t("Choose your gearbox type to see its service intervals. The automatic versions have different schedules.|請選擇變速箱類型以查看保養週期。不同自動變速箱的週期有別。|请选择变速箱类型查看保养周期。不同自动变速箱的周期有别。|변속기 종류를 선택하면 정비 주기가 표시됩니다. 자동 변속기 종류에 따라 일정이 다릅니다.");
  if(row.chooseGearbox)return t(row.advice);
  if(!profile)return t("We’re still checking this schedule. Refer to the manual for your vehicle.|保養表仍在核對中，請查看車主手冊。|保养表仍在核对中，请查看车主手册。|이 차량의 정비 일정을 확인 중입니다. 차량 사용 설명서를 참고하세요.");
  if(row.scope==="manual")return t("Lane lists this vehicle but hasn’t verified its factory intervals. Enter your odometer and choose See my schedule to calculate dates and mileage using the intervals in your manual.|已找到車輛，但尚未核實原廠週期。請輸入里數並選「查看保養計劃」，便可按車主手冊的週期計算日期及里數。|已找到车辆，但尚未核实原厂周期。请输入里程并选“查看保养计划”，即可按车主手册的周期计算日期和里程。|차량은 목록에 있지만 제조사의 정비 주기는 아직 확인되지 않았습니다. 누적 주행거리를 입력하고 ‘내 정비 일정 보기’를 누른 다음, 사용 설명서의 주기를 입력하면 정비 시기와 거리를 계산할 수 있습니다.");
  if(row.advice)return t(row.advice);
  if(electric())return t("Some items depend on time, even when you rarely drive. Check your manual for equipment and driving conditions that affect service.|即使很少開車，也有按時間保養的項目。請核對手冊中的配備和使用條件。|即使很少开车，也有按时间保养的项目。请核对手册中的配置和使用条件。|운전을 거의 하지 않아도 기간에 따라 정비해야 하는 항목이 있습니다. 차량 사양과 운행 조건에 따른 정비 기준은 사용 설명서를 확인하세요.");
  return t("Short trips can leave fuel and moisture in engine oil. Even if you rarely drive, the calendar can reach a service limit before the odometer does.|經常短途行車，燃油和水分容易留在機油中。即使很少開車，也可能先到保養期限。|经常短途行驶，燃油和水分容易留在机油中。即使很少开车，也可能先到保养期限。|짧은 거리를 주행하면 엔진 오일에 연료와 수분이 남을 수 있습니다. 운전을 자주 하지 않아도 주행거리 기준보다 정비 기한이 먼저 도래할 수 있습니다.");
 }
 function sourceInfo(wrap){
  const labels={manual:"Intervals from your manual|手冊週期|手册周期|사용 설명서에 따른 정비 주기",brand:"General guidance from the manufacturer|車廠一般指引|厂家一般指引|제조사의 일반 정비 안내",specific:"Selected items from the manufacturer’s schedule|原廠保養表部分項目|原厂保养表部分项目|제조사 정비표에서 확인한 일부 항목",monitor:!Object.keys(profile).length||!["Honda","Acura"].includes(row.make)?"Dashboard service reminders|儀錶保養提示|仪表保养提示|계기판 정비 알림":"Maintenance Minder · time limits|保養提示系統 · 時間上限|保养提示系统 · 时间上限|Maintenance Minder · 기간 기준"};
  wrap.append(el("strong",t(row.dealerGuide?"General dealer guidance|經銷商一般指引|经销商一般指引|딜러의 일반 정비 안내":coverageTitle()||labels[row.scope])));
  if(row.pumpCheck)wrap.append(note(t("Only with the 2ZR-FAE engine, replace the brake booster vacuum pump at 200,000 km or 150 months. Confirm the engine code first.|僅配備 2ZR-FAE 引擎的車輛需在 200,000 公里或 150 個月更換煞車助力真空泵。請先核對引擎編號。|仅配备 2ZR-FAE 发动机的车辆需在 200,000 公里或 150 个月更换制动助力真空泵。请先核对发动机型号。|2ZR-FAE 엔진에만 해당합니다. 200,000km 또는 150개월에 브레이크 부스터 진공 펌프를 교환하세요. 먼저 엔진 코드를 확인하세요.")));
  if(row.scope==="manual")wrap.append(note(t("Lane hasn’t verified factory intervals for this vehicle. Add a repeating interval from your manual below.|Lane 尚未核實此車的原廠週期，請在下方加入手冊列明的定期保養項目。|Lane 尚未核实此车的原厂周期，请在下方添加手册列明的定期保养项目。|Lane에서 이 차량의 제조사 정비 주기를 아직 확인하지 못했습니다. 아래에 사용 설명서의 정기 정비 주기를 추가하세요.")));
  if(row.advice)wrap.append(note(t(row.advice)));
  if(row.emissions)wrap.append(note(t("Spark plugs depend on the emissions label. Check the guide for PZEV eligibility before using 150,000 mi instead of the regular 120,000 mi or 144 months.|火花塞週期視乎排放標籤。一般為 120,000 英里或 144 個月，使用 150,000 英里前請查證手冊的 PZEV 資格。|火花塞周期取决于排放标签。一般为 120,000 英里或 144 个月，使用 150,000 英里前请核对手册的 PZEV 资格。|점화 플러그 교환 주기는 배출가스 인증 라벨에 따라 달라집니다. 일반 기준인 120,000마일 또는 144개월 대신 150,000마일을 적용하려면 먼저 설명서에서 PZEV 해당 여부를 확인하세요.")));
  if(row.code){
   const help=el("details","","mx-edit");
   help.append(el("summary",t("What do the service codes mean?|保養代碼代表甚麼？|保养代码是什么意思？|정비 코드의 의미")),
    note(row.code==="A0"?t("A means change the oil. 0 adds the oil filter. 7 is brake fluid and 9 calls for brake service and inspections.|A 是更換機油，0 是更換機油及濾芯。7 是煞車油，9 是煞車保養及檢查。|A 是更换机油，0 是更换机油及滤芯。7 是制动液，9 是刹车保养和检查。|A는 엔진 오일 교환, 0은 오일 필터 추가 교환입니다. 7은 브레이크액 교환, 9는 브레이크 정비 및 점검입니다."):t("A means change the oil. B includes the oil filter and checks such as the brakes.|A 是更換機油，B 另包括濾芯及煞車等檢查。|A 是更换机油，B 还包括滤芯和制动等检查。|A는 엔진 오일 교환입니다. B에는 오일 필터 교환과 브레이크 등 각종 점검이 포함됩니다.")),
    note(t("1 is tire rotation. 2 covers the engine and cabin filters and a belt check where fitted. 3 is transmission fluid. 4 covers spark plugs and related engine work. 5 is coolant and 6 is rear differential fluid where fitted. Check your exact codes in the manual.|1 是輪胎換位，2 為引擎及冷氣濾芯，以及皮帶檢查（如有）。3 為變速箱油，4 為火花塞等引擎保養，5 為冷卻液，6 為後差速器油（如有）。請按手冊核對。|1 是轮胎换位，2 为发动机及空调滤芯，以及皮带检查（如有）。3 为变速箱油，4 为火花塞等发动机保养，5 为冷却液，6 为后差速器油（如有）。请按手册核对。|1은 타이어 위치 교환, 2는 엔진 에어 필터와 에어컨 필터 교환 및 벨트 점검(장착 차량), 3은 변속기 오일 교환입니다. 4는 점화 플러그 교환과 관련 엔진 정비, 5는 냉각수 교환, 6은 뒤 디퍼렌셜 오일 교환(장착 차량)입니다. 정확한 코드는 차량 사용 설명서를 확인하세요.")));
   wrap.append(help);
  }
 }
 function custom(host){
  const box=el("details","","mx-edit mx-manual");
  const candidates=["visit","brakeService","brakeFluid","cabin","rotate","wipers","testBrake",...(electric()?["coolEV","hepa"]:["oil","air","cool","at","mt","transfer","rearDiff","frontDiff","timingBelt","fuelFilter",...(row.kind==="Diesel"?[]:["plug"])])];
  const ids=candidates.filter(id=>!profile[id]&&!state.manual[id]&&!(id==="oil"&&profile.oilLimit)).sort((a,b)=>terms[a][lang].localeCompare(terms[b][lang]));
  if(!ids.length)return;
  box.open=!Object.keys(profile).length&&!Object.keys(state.manual).length;
  const grid=el("div","","mx-fields"),pickService=el("label",t("Service|保養項目|保养项目|정비 항목"),"mx-wide"),sel=el("select");
  sel.name="extraService";pickService.append(sel);
  for(const id of ids){const opt=el("option",terms[id][lang]);opt.value=id;sel.append(opt)}
  sel.value=ids[0];
  const input=(title,name)=>{
   const label=el("label",title),v=el("input");
   v.name=name;label.append(v);wholeNumber(v,name==="extraMonths"?3:7,lang);grid.append(label);return v;
  };
  grid.append(pickService);
  const k=input(t("Distance|里數|里程|주행거리")+" · "+unit(),"extraDistance"),m=input(t("Months|月數|月数|개월 수"),"extraMonths");
  const alert=note("");alert.setAttribute("role","alert");
  grid.append(btn("Add interval|加入週期|添加周期|주기 추가",()=>{
   const raw=k.value,distance=Number(raw),age=Number(m.value);
   if(!ids.includes(sel.value)||!/^\d{0,7}$/.test(raw)||!/^\d{0,3}$/.test(m.value)||raw!==""&&!distance||m.value!==""&&!age||!(age||distance)){
    alert.textContent=t("Enter a positive distance or number of months.|請輸入有效里數或月數。|请输入有效里程或月数。|주행거리나 개월 수를 0보다 큰 값으로 입력하세요.");return;
   }
   const id=sel.value;state.manual[id]=[distance,age];paint(host);
   root.querySelector?.("#mx-"+id)?.focus();
  },"mx-run mx-wide"));
  box.append(el("summary",t("Add an interval from your manual|加入手冊的保養週期|添加手册中的保养周期|사용 설명서의 정비 주기 추가")),
   note(t("Use a repeating interval. Fill in distance, months or both. Leave any limit your manual doesn’t specify blank.|請輸入重複保養的里數、月數或兩者。手冊沒有列明的限期請留空。|请输入重复保养的里程、月数或两者。手册没有列明的期限请留空。|반복되는 정비 주기를 입력하세요. 주행거리와 개월 수 중 하나 또는 둘 다 입력할 수 있습니다. 설명서에 없는 기준은 비워 두세요.")),grid,alert);
  host.append(box);
 }
 // A VIN stays in the input until lookup. Only the vehicle pattern can
 // cross the network boundary. Never keep the serial, even in planner state.
 // Keep only decoded specifications in this tab. A manual choice wins
 // over the decoder, even after a language switch or another field change.
 let version=0,decoded=null;
 const pickedByHand=new Set();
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
 function patternYear(pattern){
  const index="ABCDEFGHJKLMNPRSTVWXY123456789".indexOf(pattern[9]);
  return index<0?"":String((/\d/.test(pattern[6])?1980:2010)+index);
 }
 async function decodePattern(pattern){
  if(!/^[A-HJ-NPR-Z0-9]{8}\*[A-HJ-NPR-Z0-9]{2}$/.test(pattern))return null;
  const yearCode=patternYear(pattern);
  if(!yearCode)return null;
  const response=await window.fetch("https://vpic.nhtsa.dot.gov/api/vehicles/decodevinvalues/"+pattern+"?format=json&modelyear="+yearCode,{
   credentials:"omit",referrerPolicy:"no-referrer",cache:"no-store",redirect:"error",
   signal:window.AbortSignal?.timeout?.(12000)
  });
  if(!response.ok)throw new Error("lookup");
  const v=(await response.json()).Results?.[0];
  const read=k=>{
   const text=String(v?.[k]??"").trim().slice(0,90);
   return /^(?:unknown|not applicable|not available|n\/a|null|-+)$/i.test(text)?"":text;
  };
  // Errors 6 and 14 indicate missing information. A conflicting year,
  // invalid position or proposed correction must not silently change a car.
  const year=read("ModelYear")||yearCode,make=read("Make"),model=read("Model");
  if(year!==yearCode||!v||!read("ErrorCode").split(/,\s*/).every(c=>["0","6","14"].includes(c)))return null;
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
  if(!normalized(v.model))return "";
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
  v.candidates=models;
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
  const box=el("div","","mx-vin mx-wide"),label=el("label",t("VIN (optional)|車身號碼 VIN（選填）|车架号 VIN（选填）|차대번호(VIN, 선택)"));
  const input=el("input"),status=note(""),help=note(t("Look up a vehicle or enter it below. Only a partial VIN goes to NHTSA. The last six characters stay on your device.|可查詢車輛或在下方手動選擇。查詢只向美國 NHTSA 傳送部分車身號碼，末六位留在裝置上。|可查询车辆或在下方手动选择。查询只向美国 NHTSA 发送部分车架号，末六位留在设备上。|차량을 조회하거나 아래에서 직접 선택하세요. 미국 도로교통안전국(NHTSA)에는 차대번호 일부만 전송되며 마지막 여섯 자리는 기기에만 남습니다."));
  input.name="vin";input.type="text";input.autocomplete="off";input.spellcheck=false;
  input.setAttribute("autocapitalize","characters");input.setAttribute("autocorrect","off");
  input.placeholder=t("17 characters|17 位英文字母及數字|17 位字母和数字|17자리");
  help.id="mx-vin-help";input.setAttribute("aria-describedby",help.id);
  label.append(input);status.setAttribute("role","status");status.tabIndex=-1;
  const lookup=btn("Look up VIN|查詢 VIN|查询 VIN|차대번호 조회",async()=>{
   if(lookup.disabled)return;
   const pattern=vehiclePattern(input.value);
   if(!pattern){
    status.textContent=t("Check all 17 characters. VINs don’t use I, O or Q. You can also choose your car below.|請核對全部 17 位，車身號碼不含 I、O 或 Q。也可在下方手動選擇。|请核对全部 17 位，车架号不含 I、O 或 Q。也可在下方手动选择。|차대번호 17자리를 모두 확인하세요. I, O, Q는 사용하지 않습니다. 아래에서 차량을 직접 선택할 수도 있습니다.");
    input.focus();return;
   }
   const request=++version;
   input.value="";lookup.disabled=true;
   status.textContent=t("Looking up your vehicle…|正在查詢車輛…|正在查询车辆…|차량 조회 중…");
   let result;
   try{result=await decodePattern(pattern)}
   catch{
    if(request!==version)return;
    const year=patternYear(pattern);
    if(!state.year&&years.includes(year))result={year,offline:true};
    else{status.textContent=t("VIN lookup is unavailable. Try again or choose your vehicle below.|查詢暫時未能使用，請重試或在下方手動選擇。|查询暂时不可用，请重试或在下方手动选择。|현재 차대번호 조회를 이용할 수 없습니다. 다시 시도하거나 아래에서 차량을 선택하세요.");return}
   }finally{if(request===version)lookup.disabled=false}
   if(request!==version)return;
   const year=result?.year,brands=Object.keys(regional[year]||{});
   if(state.market==="CA"&&rows.some(r=>String(r.year)===year))brands.push("Mazda");
   const make=only(unique(brands).filter(m=>normalized(m)===normalized(result?.make)));
   if(!result||!years.includes(year)){
    status.textContent=(result?vinSummary(result)+" · ":"")+t("No match for this market. Check the original market or choose your vehicle below.|此市場找不到相符車輛，請核對原銷售市場或手動選擇。|此市场找不到匹配车辆，请核对原销售市场或手动选择。|해당 판매 지역에서 일치하는 차량을 찾지 못했습니다. 최초 판매 지역을 확인하거나 아래에서 차량을 선택하세요.");
    return;
   }
   const market=state.market;
   const keepReading=!state.year||state.year===year&&state.make===make&&!state.model;
   const km=keepReading?state.km:"",start=keepReading?state.start:"";
   reset();decoded=result;Object.assign(state,{market,year,make,km,start});build(true);
  },"mx-lookup");
  input.onkeydown=e=>{if(e.key==="Enter"){e.preventDefault();lookup.onclick()}};
  input.oninput=()=>{version++;lookup.disabled=false;status.textContent=""};
  box.append(label,lookup,help,status);fields.append(box);
  return status;
 }
 function vinSummary(v){
  const make=normalized(v.make)==="MAZDA"&&/^Mazda\d/i.test(v.model)?"":v.make;
  return [v.year,make,v.model,v.trim].filter(Boolean).join(" ");
 }
 function build(lookupComplete=false){
  const v=decoded;
  const suggest=key=>v&&!pickedByHand.has(key)&&!state[key];
  const pending=[];
  const need=(field,label)=>{
   field.className=(field.className+" mx-needed").trim();
   pending.push(t(label));
  };
  version++;
  const head=el("div","","mx-top"),title=el("h1",t("My |我的|我的|내 차 "));
  title.append(el("span",t("maintenance schedule.|保養時間表|保养日程|정비 일정"),"accent"));
  head.append(el("p",t("North America  /  Vehicle maintenance|北美  /  車輛保養|北美  /  车辆保养|북미  /  차량 정비"),"lane-kicker"),title,note(t("See what’s due now and next. Add the month your car first went on the road to check time as well as distance.|查看現在及下次需要的保養項目。填寫首次上路的年月，即可同時按車齡和里數計算。|查看现在和下次需要的保养项目。填写首次上路的年月，即可同时按车龄和里程计算。|지금 필요한 정비와 다음 정비 항목을 확인하세요. 최초 운행 연월을 입력하면 주행거리와 함께 기간도 확인할 수 있습니다.")));
  const layout=el("div","","mx-layout"),side=el("div","","mx-side"),fields=el("div","","mx-fields"),results=el("div","","mx-results");
  results.tabIndex=-1;results.id="mx-results";
  root.replaceChildren(head,layout);layout.append(side,results);
  const tools=el("div","","mx-tools");
  tools.append(subhead("Your vehicle|車輛資料|车辆信息|내 차량"),btn("Reset|重設|重置|초기화",()=>{reset();build()},"mx-clear"));
  side.append(tools,fields);
  const directory=window.LaneVehicles||{};
  const markets=Object.keys(regions).filter(m=>m==="CA"||Object.keys(directory[m]||{}).length);
  const origin=pick("Original market|原銷售市場|原销售市场|최초 판매 지역","market",markets,"");
  origin.className="mx-wide";fields.append(origin);
  const regional=directory[state.market]||{};
  const years=unique([...Object.keys(regional),...(state.market==="CA"?rows.map(r=>String(r.year)):[])]).sort().reverse();
  const vinStatus=vinPanel(fields,regional,years,v);
  const choose=t("Select|請選擇|请选择|선택");
  if(!years.includes(state.year))state.year="";
  fields.append(pick("Model year|年份|年份|연식","year",years,choose));
  const curated=state.market==="CA"?rows.filter(r=>String(r.year)===state.year):[];
  const makes=regional[state.year]||{};
  const available=state.year?Object.keys(makes):Object.values(regional).flatMap(m=>Object.keys(m));
  const brands=unique([...available,...(curated.length||!state.year&&state.market==="CA"&&rows.length?["Mazda"]:[])]).sort((a,b)=>a.localeCompare(b,"en"));
  if(!brands.includes(state.make))state.make="";
  const makeChoice=pick("Make|品牌|品牌|제조사","make",brands,choose);
  if(v&&!state.make)need(makeChoice,"Make|品牌|品牌|제조사");
  fields.append(makeChoice);
  const covered=state.make==="Mazda"?curated:[];
  const matchesCurated=m=>covered.some(r=>byModel(m.replace(/ (?:4WD|AWD|2WD|FWD|RWD|GT|Turbo|4-Door|5-Door|4DR|5DR|Sport)\b.*$/i,"").replace(/^Mazda(?=\d)/i,""))===byModel(r.model.replace(/^Mazda(?=\d)/i,"")));
  const imported=(makes[state.make]||[]).filter(([name])=>!matchesCurated(name)).map(([model,engine,gear,drive,kind])=>({
    market:state.market,make:state.make,year:Number(state.year),model,engine,gear,drive,kind,trim:""
  }));
  let pool=[...covered,...imported];
  const models=unique(pool.map(r=>r.model)).sort();
  if(suggest("model")&&state.make)state.model=matchModel(pool,v);
  if(!models.includes(state.model)){
   const desired=state.model;
   state.model=models.find(m=>byModel(m)===byModel(desired))||"";
   if(state.make==="Mazda"&&/PHEV|Hybrid/.test(desired)){
    const target=pool.find(r=>r.model===state.model&&r.engine.includes(desired.split(" ").pop()));
    if(target)state.engine=target.engine;else state.model="";
   }
  }
  const modelChoice=pick("Model|型號|车型|모델","model",models,choose);fields.append(modelChoice);
  if(v&&state.make&&!state.model)need(modelChoice,"Model|型號|车型|모델");
  pool=pool.filter(r=>r.model===state.model);
  const grades=r=>r.trim?r.trim.split(/,\s*(?![^()]*\))/).map(x=>x.trim()).filter(Boolean):[];
  const trims=unique(pool.flatMap(grades)).sort();
  if(suggest("trim"))state.trim=matchTrim(trims,v);
  if(trims.length){
   const trimChoice=pick("Trim|版本|配置|트림","trim",trims,t("All trims|全部版本|全部配置|모든 트림"));
   if(v&&!state.trim&&!pickedByHand.has("trim"))need(trimChoice,"Trim|版本|配置|트림");
   fields.append(trimChoice);
  }else modelChoice.className+=" mx-wide";
  if(state.trim)pool=pool.filter(r=>grades(r).includes(state.trim));
  for(const [key,label] of [["engine","Engine / motor|引擎或電動機|发动机或电机|엔진 / 모터"],["gear","Transmission|變速箱|变速箱|변속기"],["drive","Drivetrain|驅動方式|驱动方式|구동 방식"]]){
   const option=r=>(key==="gear"?window.LaneMarket.transmission(r.gear):r[key])||"—";
   const opts=pool.some(r=>r[key])?unique(pool.map(option)).sort():[];
   if(suggest(key))state[key]=key==="engine"?only(opts.filter(x=>Math.abs(parseFloat(x)-v.litres)<0.11)):v[key]||"";
   if(!opts.includes(state[key]))state[key]=opts.length===1?opts[0]:"";
   // Retain the known transmission and drive while an earlier field
   // such as model or engine is still awaiting a choice.
   const hint=key==="engine"?(v?.litres?Number(v.litres.toFixed(1))+" L":""):key==="gear"?(["auto","manual"].includes(v?.gear)?v.gear:""):v?.drive;
   if(!opts.length&&v&&hint&&!pool.length&&!pickedByHand.has(key)){
    const preview=pick(label,key,[hint],"");
    preview.children[0].value=hint;
    if(key==="engine")preview.className="mx-wide";
    fields.append(preview);
    continue;
   }
   const n=pick(label,key,opts,opts.length>1?choose:"");
   if(key==="engine")n.className="mx-wide";
   if(v&&opts.length>1&&!state[key])need(n,label);
   if(opts.length||!state.model&&!v)fields.append(n);
   if(opts.length)pool=pool.filter(r=>option(r)===state[key]);
  }
  row=pool.length===1?pool[0]:sharedTransmission(pool);
  if(row?.chooseGearbox){
   const boxes=pool.map(car=>car.gear).sort();
   if(!boxes.includes(state.gearbox))state.gearbox="";
   const box=pick("Gearbox type|變速箱類型|变速箱类型|변속기 종류","gearbox",boxes,t("Unsure · shared items only|不確定 · 只列共通項目|不确定 · 仅显示通用项目|모름 · 공통 항목만 보기"));
   box.className="mx-wide";
   if(!state.gearbox&&!Object.keys(row.rules).length)need(box,"Gearbox type|變速箱類型|变速箱类型|변속기 종류");
   fields.append(box);
   if(state.gearbox)row=pool.find(car=>car.gear===state.gearbox);
  }else state.gearbox="";
  if(row&&!row.market&&!row.verified){
   // The Canadian release table may predate a newer verified manual.
   row={...row,market:"CA",make:"Mazda",note:"",kind:row.engine.includes("PHEV")?"PHEV":row.engine.includes("MHEV")?"HEV":""};
   Object.assign(row,window.LaneMarket.match(row));
  }
  if(row?.market&&!row.grouped&&row.scope!=="manual"){
   const options=window.LaneToyotaCA?.grades(row)||[];
   if(suggest("grade"))state.grade=matchTrim(options,v);
   if(!options.includes(state.grade))state.grade="";
   if(options.length){
    const field=pick("Confirm trim (optional)|確認版本（選填）|确认配置（选填）|트림 확인(선택)","grade",options,t("Other or unsure|其他或不確定|其他或不确定|기타 또는 잘 모름"));
    field.className="mx-wide";
    if(v&&!state.grade&&!pickedByHand.has("grade"))need(field,"Trim (optional)|版本（選填）|配置（选填）|트림(선택)");
    fields.append(field);row.grade=state.grade;
   }
   Object.assign(row,window.LaneMarket.match(row));
  }
  if(v){
   // A decoded trim can use another market’s name. Once the driver
   // chooses a local trim, the confirmation must reflect that choice.
   const hasTrimField=trims.length||row?.grade!==undefined;
   const summary=vinSummary({year:v.year,make:state.make||v.make,model:state.model||v.model,
    trim:hasTrimField?state.trim||state.grade:v.trim});
   const next=pending.length?t("Choose below|請在下方選擇|请在下方选择|아래에서 선택해 주세요")+" · "+pending.join(" / "):
    !v.trim&&!state.trim&&!state.grade?t("Trim unavailable. Check the details below.|未能識別版本，請核對以下資料。|未能识别配置，请核对以下信息。|트림을 확인하지 못했습니다. 아래 정보를 확인하세요."):
    t("Confirm the details below.|請核對以下資料。|请核对以下信息。|아래 정보를 확인하세요.");
   vinStatus.textContent=[v.offline?t("VIN lookup is unavailable. Model year only.|查詢暫時無法使用，僅識別年份。|查询暂时不可用，仅识别年份。|조회할 수 없어 연식만 표시합니다."):"",summary,next].filter(Boolean).join(" · ");
   if(lookupComplete)vinStatus.focus();
  }
  profile=row?.rules||(row?.verified?data.profiles[row.profile]:null);
  if(row?.predictive&&state.flags.predictive&&!state.manual.oil)profile={...profile,oil:row.predictive};
  comparisons=profile&&!row.grouped?window.LaneMarket.comparisons(row):{};
  const [odo,k]=field(unit()==="mi"?"Odometer · mi|里數 · mi|里程 · mi|누적 주행거리 · 마일":"Odometer · km|里數 · km|里程 · km|누적 주행거리 · km","km",state.km),[roadYear,roadMonth,d]=firstOnRoad();
  const road=el("div","","mx-road mx-wide");
  road.append(el("strong",t("First on road (optional)|首次上路日期（選填）|首次上路日期（选填）|최초 운행 연월(선택)")),note(t("Leave both blank to plan by distance. Time-based service may be due sooner.|留空則只按里數規劃。按時間計算的保養可能更早到期。|留空则仅按里程规划。按时间计算的保养可能更早到期。|주행거리만 기준으로 보려면 두 항목을 모두 비워 두세요. 기간 기준의 정비 시기가 더 빠를 수 있습니다.")));
  odo.className="mx-wide";fields.append(odo,road,roadYear,roadMonth);
  const alert=note("");alert.setAttribute("role","alert");
  const show=()=>{
   if(!profile)return;
   if(d.value&&d.value.length===4){alert.textContent=t("Choose the month the vehicle first went on the road, or clear the year.|請選擇首次上路的月份，或清除年份。|请选择首次上路的月份，或清除年份。|최초 운행 월을 선택하거나 연도 선택을 해제하세요.");return}
   const values=read(k,d);
   if(!values){alert.textContent=errors();return}
   state.km=String(values.km);state.start=d.value;state.show=ready=true;
   alert.textContent="";paint(results);results.focus({preventScroll:true});results.scrollIntoView?.({block:"start"});
  };
  const go=btn("See my schedule|查看保養計劃|查看保养计划|내 정비 일정 보기",show,"mx-run");go.disabled=!profile;
  const edited=()=>{alert.textContent="";state.km=k.value;state.start=d.value;state.show=ready=false;state.records={};intro()};
  k.oninput=d.oninput=edited;
  wholeNumber(k,7,lang);
  k.onkeydown=ev=>{if(ev.key==="Enter")show()};
  if(profile)options(side);
  side.append(alert,go,note(t("Check the engine, transmission and drivetrain. Reloading clears this plan.|請核對引擎、變速箱和驅動方式。重新載入即清除計劃。|请核对发动机、变速箱和驱动方式。重新加载即清除计划。|엔진, 변속기와 구동 방식을 확인하세요. 새로고침하면 이 일정이 초기화됩니다.")));
  function intro(){
   const hero=el("div","","mx-note");
   hero.append(el("div",row?ttl():t(regions[state.market])+" · "+years.at(-1)+" – "+years[0],"mx-tag"),
    subhead(row?scopeTitle():"Time or distance, whichever comes first.|時間或里數，以先到者為準。|时间或里程，以先到者为准。|기간과 주행거리 중 먼저 도달하는 기준을 따르세요."),
    note(row?scopeNote():t("Choose where your car was first sold, then its year and make. Even a car that’s rarely driven can reach a service date before it reaches the mileage limit.|請先選擇愛車最初銷售的市場，再選年份和品牌。即使很少開車，也可能先到保養期限。|请先选择爱车最初销售的市场，再选年份和品牌。即使很少开车，也可能先到保养期限。|차량이 처음 판매된 지역을 선택한 다음 연식과 제조사를 선택하세요. 주행거리가 짧아도 기간 기준의 정비 시기가 먼저 올 수 있습니다.")));
   if(!row&&pool.length>1&&state.drive&&state.gear&&state.engine)hero.append(note(t("Choose a trim to match the brake equipment.|請選擇版本以核對煞車配備。|请选择配置以核对制动设备。|차량의 브레이크 사양에 맞는 트림을 선택하세요.")));
   results.replaceChildren(hero);
   if(row&&profile)intervalPreview(results);
   if(row)cite(results,refs(row));
   results.append(note(t("Vehicle listings and service schedules come from different sources. Coverage varies by year and configuration. Check your manual for the full list of work.|車型資料與保養表來自不同來源，涵蓋範圍視年份及配置而定。完整保養項目請參閱車主手冊。|车型数据与保养表来自不同来源，覆盖范围取决于年份和配置。完整保养项目请查看车主手册。|차량 목록과 정비 일정은 출처가 서로 다릅니다. 연식과 사양에 따라 확인된 항목이 다를 수 있습니다. 전체 정비 항목은 사용 설명서를 확인하세요.")));
   if(directory[state.market]){
    const label=t("Vehicle data · |車型資料 · |车型数据 · |차량 정보 출처 · ");
    const source=window.LaneMarket.sources[state.market];
    const ferrari=state.make==="Ferrari";
    const links=ferrari&&state.market==="MX"?[["SEDEMA","https://verificacionvehicular.sedema.cdmx.gob.mx/Listado/"]]:
     ferrari&&state.market==="CA"&&+state.year>=2009&&+state.year<=2023?
      [["Transport Canada","https://recalls-rappels.canada.ca/en/alert-recall/transport-canada-recall-2022534-ferrari"],["The Car Guide","https://www.guideautoweb.com/en/makes/ferrari/"]]:
     ferrari&&state.market==="US"&&/^296 /.test(state.model)&&[2023,2024].includes(+state.year)?[["Ferrari","https://www.ferrari.com/en-EN/auto/296-gtb"]]:[source];
    cite(results,links.map(([name,url])=>[label+name,url]));
   }
   extras(results);
  }
  if(state.show&&profile){ready=true;paint(results)}else intro();
 }
 // Use the same equipment choices and finite tables as the due-date calculator.
 function intervalPreview(host){
  const items=rules().filter(x=>!x.manual);
  if(!items.length)return;
  const box=el("section","","mx-intervals"),more=el("details");
  box.append(subhead(row.ownerChecksOnly?"Owner checks|車主檢查|车主检查|자가 점검":"Service intervals|保養週期|保养周期|정비 주기"));
  if(items.length>4)more.append(el("summary",t("More intervals|更多週期|更多周期|다른 주기 보기")+" ("+(items.length-4)+")"));
  items.forEach((x,i)=>{
   const line=el("div","","mx-cadence");
   line.append(el("span",terms[x.id][lang]),el("strong",cadence(x)));
   (i<4?box:more).append(line);
  });
  if(items.length>4)box.append(more);
  box.append(note(t("Enter the odometer to see what’s due. Add the first on-road date to include time limits.|輸入里數查看到期項目。加入首次上路日期可計算時間期限。|输入里程查看到期项目。加入首次上路日期可计算时间期限。|주행거리를 입력하면 정비 시기를 확인할 수 있습니다. 기간 기준도 적용하려면 최초 운행 연월을 추가하세요.")));
  host.append(box);
 }
 function options(side){
  const flags=state.flags;
  function check(name,label){
   const lab=el("label","","mx-check"),c=el("input");c.type="checkbox";c.checked=!!flags[name];c.name=name;
   c.onchange=()=>{flags[name]=c.checked;build();root.querySelector?.('input[name="'+name+'"]')?.focus({preventScroll:true})};
   lab.append(c,el("span",t(label)));side.append(lab);
  }
  if(row.predictive&&!state.manual.oil)check("predictive","My car has Ferrari Predictive Maintenance|我的車已加入 Ferrari 預測性保養計劃|我的车已加入 Ferrari 预测性保养计划|페라리 예측 정비 프로그램 적용 차량");
  if(row.tesla==="cybertruck")check("hepaSevere","Driving off-road or on dirt roads|越野或泥路行駛|越野或土路行驶|오프로드 또는 비포장도로 주행");
  if(profile.oilSevere)check("oilSevere",row.schedule2?
   "Use Mazda Schedule 2 for severe driving|嚴苛駕駛時採用 Mazda 保養表 2|严苛驾驶时采用 Mazda 保养表 2|가혹 조건에 맞춰 마쓰다 정비표 2 적용":!row.market&&row.visits?
   ("Long idling, low speeds, mostly unpaved "+(profile.brakeFluidSevere?"or dusty ":"")+"roads, or mountain / uphill driving|長時間怠速、低速、主要行駛未鋪裝路面"+(profile.brakeFluidSevere?"或多塵路段":"")+"、山路或上坡|长时间怠速、低速、主要行驶未铺装路面"+(profile.brakeFluidSevere?"或多尘路段":"")+"、山路或上坡") : row.model==="B-Series"?
   "Special use such as frequent cold trips under 16 km below freezing, towing, off-road, heavy dust, hot stop-and-go traffic or long idling. Check Schedule 2 for other items.|特殊用途，例如冰點下經常行駛不足 16 公里、拖車、越野、多塵、炎熱塞車或長時間怠速。其他項目請參閱表二。|特殊用途，例如冰点下经常行驶不足 16 公里、拖车、越野、多尘、炎热拥堵或长时间怠速。其他项目请查表二。|영하의 날씨에 16km 미만의 단거리 주행을 자주 하거나, 견인, 오프로드 주행, 먼지가 심한 환경, 무더위 속 정체 구간 주행, 장시간 공회전 등이 잦은 경우입니다. 기타 항목은 정비표 2를 확인하세요.":
   "My driving meets the severe oil service conditions in the linked manual.|我的用車情況符合手冊所列的嚴苛換油條件。|我的用车情况符合手册所列的严苛换油条件。|내 운행 조건은 연결된 사용 설명서의 가혹 조건 엔진 오일 교환 기준에 해당합니다.");
  if(profile.brakeFluidSevere&&row.market&&row.make!=="Mazda"){
   check("brakeFluidSevere",row.brakeHumidity?
    "High humidity or mountain driving|高濕度或山區行駛|高湿度或山区行驶|습도가 높거나 산악 도로를 주행하는 경우":
    "My driving meets the shorter brake fluid interval in the linked manual.|行車情況符合手冊列出的較短煞車油週期。|行车情况符合手册列出的较短制动液周期。|내 운행 조건은 연결된 사용 설명서의 브레이크액 교환 주기 단축 기준에 해당합니다.");
  }else if(profile.brakeFluidSevere){
   check("brakeFluidSevere","Heavy brake use or extremely humid climate|頻繁重煞或氣候極潮濕|频繁重刹或气候极潮湿|브레이크 사용량이 많거나 습도가 매우 높은 환경");
   check("beltSevere","Belt inspection under severe driving, including short trips, extreme heat, prolonged cold or heavy rain|嚴苛行車皮帶檢查，包括短途、酷熱、長期寒冷或大雨|严苛驾驶皮带检查，包括短途、酷热、长期寒冷或大雨|단거리 주행, 폭염, 장기간의 추위, 폭우 등 가혹 조건에서의 벨트 점검");
   check("airSevere","Mainly dusty or unpaved roads|主要駛經多塵或未鋪裝路面|主要驶经多尘或未铺装路面|주로 먼지가 많은 도로나 비포장도로 주행");
   if(row.year===2027)check("short","Regular trips too short for engine warm-up|經常在引擎暖機前結束行程|行程经常短到发动机未充分预热|엔진이 충분히 예열되기 전에 도착하는 짧은 주행이 잦은 경우");
  }
  if(profile.atLoad)check("load","Heavy loads such as a trailer, camper or roof carrier|經常拖車、拖露營車或用車頂行李架載重|经常拖车、拖房车或用车顶行李架载重|트레일러 견인, 캠핑카 연결, 지붕 짐받이 사용 등 무거운 하중");
  if(profile.plugSevere)check("plugSevere",row.model==="MPV"?"Towing, frequent short trips, long idling, low speeds, prolonged cold or high humidity|拖車、經常短途、長時間怠速、低速、長期寒冷或極潮濕|拖车、经常短途、长时间怠速、低速、长期寒冷或极潮湿|견인, 잦은 단거리 주행, 장시간 공회전, 저속 주행, 장기간의 추위 또는 높은 습도":"Frequent short trips, extended idling or low speeds, prolonged cold or very humid driving|經常短途、長時間怠速或低速、長期寒冷或非常潮濕的環境|经常短途、长时间怠速或低速、长期寒冷或非常潮湿的环境|잦은 단거리 주행, 장시간 공회전이나 저속 주행, 장기간의 추위 또는 습도가 매우 높은 환경");
  if(profile.rearDiffSevere)check("rearDiffSevere",/speed6/i.test(row.model)?
   "Mainly dusty, sandy or wet roads, long idling or low speeds, or repeated trips under 16 km|主要在多塵、沙地或潮濕路面行駛，長時間怠速、低速或經常行駛不足 16 公里|主要在多尘、沙地或潮湿路面行驶，长时间怠速、低速或经常行驶不足 16 公里|주로 먼지나 모래가 많거나 젖은 도로 주행, 장시간 공회전이나 저속 주행 또는 16km 미만의 반복 주행":
   "Mainly towing or roof loads, dust, sand, wet roads, long idling or low speeds, or repeated trips under 16 km|經常拖車或車頂載物、多塵、沙地、濕路、長時間怠速或低速、重複短途不足 16 公里|经常拖车或车顶载物、多尘、沙地、湿路、长时间怠速或低速、重复短途不足 16 公里|주로 견인이나 지붕 적재, 먼지나 모래가 많거나 젖은 도로 주행, 장시간 공회전이나 저속 주행 또는 16km 미만의 반복 주행");
  if(profile.oilE85)check("oilE85","E85 at least half the time|最少一半時間用 E85|至少一半时间用 E85|운행의 절반 이상에서 E85 연료 사용");
  if(profile.brakeFluidElectric)check("brakeFluidElectric","Electric brake booster confirmed|已確認配備電動煞車助力器|已确认配备电动制动助力器|전동식 브레이크 부스터 장착 확인");
  if(profile.coolOther||profile.coolGreen){
   const lab=el("label",t("Coolant specification · check cap / manual|冷卻液規格 · 核對水箱蓋及手冊|冷却液规格 · 核对水箱盖及手册|냉각수 규격 · 캡 또는 설명서 확인"),"mx-cool"),sel=el("select");
   for(const [value,label] of [["",t("Check specification|待確認|待确认|규격 확인")],["cool",profile.coolGreen?t("Yellow|黃色|黄色|노란색"):"FL-22"],["other",profile.coolGreen?t("Green|綠色|绿色|녹색"):t("Other|其他|其他|기타")]]){let opt=el("option",label);opt.value=value;sel.append(opt)}
   sel.value=flags.cool||"";sel.onchange=()=>{flags.cool=sel.value;delete state.records.cool;build()};lab.append(sel);side.append(lab);
  }
 }
 function rules(){
  const f={...state.flags},all=[];
  if(f.short||f.airSevere)f.oilSevere=true;
  const p=f.oilSevere&&row?.schedule2?{...profile,...row.schedule2}:profile;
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
  return t("Rubber ages even when the car sits. Have the belt checked for cracks, fraying and worn ribs, even at low mileage. Replace it if inspection shows damage or excessive wear.|即使車輛停放不用，皮帶橡膠仍會老化。里數少也應檢查皮帶有否龜裂、起毛或凸紋磨損。如有損壞或過度磨損，便應更換。|即使车辆停放不用，皮带橡胶仍会老化。里程少也应检查皮带是否开裂、起毛或凸筋磨损。如有损坏或过度磨损，就应更换。|차를 세워 두어도 고무는 노화합니다. 주행거리가 짧아도 벨트에 균열이나 올 풀림이 있는지, 돌출부가 마모됐는지 점검받으세요. 손상이나 심한 마모가 확인되면 교환하세요.");
 }
 // Comparative values are informational only. Never feed them into calc or history.
 function comparison(x){
  if(x.manual||x.visits||profile[x.id]!==x.rule||state.flags[x.id+"Severe"]||
    x.id==="oil"&&(state.flags.short||state.flags.airSevere||state.flags.oilE85))return;
  return comparisons[x.id];
 }
 function regionLabel(country,flex){
  return t(regions[country])+(flex?t(" (Schedule 1)|（表一）|（表一）| (정비표 1)"):"");
 }
 function showComparison(parent,x){
  const other=comparison(x);if(!other)return;
  const wrap=el("div","","mx-regional");
  const title=regionLabel(other.market,other.flex);
  const u=other.market==="US"?"mi":"km";
  const alt=other.marks?tableLabel(other.marks,u):interval(other.rule,u);
  wrap.append(link(title,other.source,true),el("span",alt));
  if(x.id==="oil"&&(other.flex||row.flexible)){
   wrap.append(el("small",t("Mazda lists Canada under Schedule 2. In the US, frequent short trips or prolonged cold can also call for Schedule 2. Follow an earlier oil reminder.|Mazda 指定加拿大車輛使用表二。在美國，經常短途行駛或長期處於低溫亦可能需要按表二保養。如換油提示較早出現，請提早換油。|马自达指定加拿大车辆使用表二。在美国，经常短途行驶或长期处于低温也可能需要按表二保养。如果换油提示提前出现，请提前换油。|마쓰다는 캐나다에 정비표 2를 적용합니다. 미국에서도 잦은 단거리 주행이나 장기간의 추위에는 정비표 2가 적용될 수 있습니다. 오일 교환 알림이 먼저 뜨면 그에 따르세요.")));
  }
  parent.append(wrap);
 }
 function tableLabel(marks,u=unit()){
  return t("From new · |新車起計 · |从新车起算 · |신차 기준 · ")+marks.map(([km,mo])=>pair(km,mo,u)).join(" · ");
 }
 function cadence(x){
  if(x.marks)return (comparison(x)?regionLabel(state.market,row.flexible)+" · ":"")+tableLabel(x.marks);
  const count=x.visits;
  const info=count?(lang===3?(count===1?"정기 점검 때마다":"정기 점검 "+count+"회마다"):lang?t("Every |每 |每 |매 ")+count+t(" visits| 次定期保養| 次定期保养|회 방문 시"):count===1?"Each scheduled visit":"Every "+(count===2?"second":count===3?"third":"fourth")+" scheduled visit"):"";
  let schedule=interval(x.rule);
  if(x.id==="beltCheck"){
   const [km,mo]=x.rule;
   if(mo&&km&&x.rule.length===2)schedule=t("Every |每 |每 |매 ")+months(mo)+or()+fmt(km)+t(", whichever comes first.|，以先到者為準。|，以先到者为准。| 중 먼저 도달하는 시점");
   else if(km&&!row.market)schedule=t("Mazda inspection interval · |Mazda 檢查週期 · |马自达检查周期 · |마쓰다 점검 주기 · ")+schedule;
  }
  return (comparison(x)?regionLabel(state.market,row.flexible)+" · ":"")+[info,x.rule[0]||x.rule[1]?(info?t("Limit · |上限 · |上限 · |한도 · "):"")+schedule:""].filter(Boolean).join("  ·  ");
 }
 const formatted=(km,when)=>[km!=null?fmt(km):"",when!=null?date(when):""].filter(Boolean).join(or());
 function history(x,host){
  const box=el("details","","mx-edit"),id=x.id,rec=state.records[id];
  const action=id==="beltCheck"?(rec?t("Edit last inspection|更新上次檢查|更新上次检查|최근 점검 기록 수정"):t("Add last inspection|加入上次檢查|添加上次检查|최근 점검 기록 추가")):
   rec?t("Edit last service|更新上次保養|更新上次保养|최근 정비 기록 수정"):t("Add last service|加入上次保養|添加上次保养|최근 정비 기록 추가");
  box.append(el("summary",action));
  const grid=el("div","","mx-fields"),[a,k]=field(unit()==="mi"?"Miles|英里|英里|마일":"Kilometres|公里|公里|킬로미터","km",rec?String(rec.km):""),[b,d]=field("Month|年月|年月|연월","start",rec?date(rec.month):"");
  const alert=note("");alert.setAttribute("role","alert");
  wholeNumber(k,7,lang);
  d.min=state.start||(+row.year-1)+"-01";
  const change=v=>{if(!v)delete state.records[id];else state.records[id]=v;paint(host);root.querySelector?.("#mx-"+id)?.focus({preventScroll:true})};
  grid.append(a,b,btn("Apply|套用|应用|적용",()=>{const v=read(k,d,true);if(!v){alert.textContent=errors();return}change(v)},"mx-run"));
  if(rec)grid.append(btn("Remove|移除|移除|삭제",()=>change(null)));
  box.append(grid,alert);return box;
 }
 // Fold routine checks into the visit without giving them all the oil interval.
 const inspections=new Set(["brakes","drumCheck","fluidCheck","beltCheck","batteryCheck","steering","suspension",
  "brakeLines","boots","exhaust","emissions","fuelLines","hinges","body","locks","tires","airCheck","coolantCheck",
  "lights","kit","bolts","washer","booster","atCheck","frontDiffCheck","rearDiffCheck","valveCheck","powerLevel",
  "radiatorCheck","cabinCheck","hvCheck","heaterCheck","clutchCheck","wiperCheck","shiftCheck","evCoolCheck","evGearCheck","brakeMeasure","mtCheck","cooling","parking","lugs","pcvCheck","shield"]);
 function included(checks,host,rotation){
  const wrap=el("div","","mx-included"),details=el("details");
  const belt=checks.find(x=>x.id==="beltCheck");
  const title=t("What’s included|保養包括哪些項目|保养包含哪些项目|포함된 점검 항목");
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
  const focus=checks.some(x=>terms[x.id][4]?.split(",").includes(state.focus));
  details.open=Boolean(focus||state.records.beltCheck);
  details.append(el("summary",title));
  for(const [frequency,names] of groups){
   const block=el("div","","mx-checks");
   block.append(el("strong",frequency),note(names.join(compactScript()?"、":" · ")));details.append(block);
  }
  for(const x of different){
   const block=el("div","","mx-checks");
   block.append(el("strong",terms[x.id][lang]),note(cadence(x)));
   showComparison(block,x);details.append(block);
  }
  if(checks.some(x=>x.id==="powerLevel")){
   const item=el("div","","mx-checks");
   if(row.year===2005&&row.model==="MX-5"&&row.engine==="1.8L Turbo I4")item.append(note(t("Also check the fluid level at each earlier oil change.|如提早更換機油，每次換油時也要檢查轉向油油位。|如提前更换机油，每次换油时也要检查转向液液位。|엔진 오일을 더 일찍 교환하는 경우에도 매번 조향 오일 양을 확인하세요.")));
   item.append(link(t("Power steering fluid · Check or change?|動力轉向油要檢查還是更換？|动力转向液要检查还是更换？|파워 스티어링 오일 점검과 교환의 차이"),"#services-psf"+suffix(lang)));
   details.append(item);
  }
  if(!rotation&&!row.code&&!profile.compatibleRotation)details.append(note(t("Tire rotation depends on wear and whether the tire setup allows it.|視乎輪胎磨損及輪胎配置是否適合，決定是否換位。|根据轮胎磨损情况及轮胎配置是否合适，决定是否换位。|타이어 위치 교환 여부는 마모 상태와 앞뒤 타이어의 규격 및 장착 방식에 따라 달라집니다.")));
  if(belt){
   const b=el("div","","mx-checks");b.id="mx-beltCheck";b.tabIndex=-1;
   const mark=(when,km)=>[when!=null?date(when):"",km!=null?fmt(km):""].filter(Boolean).join(or());
   const when=belt.review?mark(belt.lastMonth,belt.lastKm):mark(belt.dueDate,belt.dueKm);
   const name=t("Drive belt|傳動皮帶|传动皮带|구동 벨트");
   const status=belt.review?t("Verify the last inspection|核對上次檢查|核对上次检查|최근 점검 기록 확인"):
    belt.due?t("Inspection due|到期檢查|到期检查|점검 필요"):t("Next inspection|下次檢查|下次检查|다음 점검");
   const timing=name+" · "+status+" · "+when;
   if(when&&(belt.review||belt.due||belt.soon))wrap.append(el("p",timing,belt.due?"mx-alert":"mx-reminder"));
   b.append(el("strong",name+" · "+cadence(belt)));
   showComparison(b,belt);b.append(note(beltNote()));
   if(when&&!belt.review&&!belt.due&&!belt.soon)b.append(note(timing));
   if(belt.rule[0]||belt.rule[1])b.append(history(belt,host));
   b.append(link(t("How the belt works|傳動皮帶原理|传动皮带原理|구동 벨트의 역할"),"#services-"+(state.focus==="bt"?"bt":"db")+suffix(lang)));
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
  block.append(subhead(mode==="general"?"Typical visits by mileage|一般里數保養項目|一般里程保养项目|주행거리별 일반 정비 항목":ageOnly?"Service by vehicle age|按車齡保養|按车龄保养|차량 사용 기간별 정비 항목":"Visits by mileage|按里數保養|按里程保养|주행거리별 정비 항목"));
  if(ageOnly&&start==null){
   block.append(note(t("Enter the first month on the road to locate your visit. Toyota lists these jobs by month.|請輸入首次上路年月以查看按月計算的保養項目。|请输入首次上路年月以查看按月计算的保养项目。|토요타가 이 항목들을 개월 수 기준으로 안내합니다. 점검 시기를 보려면 최초 운행 연월을 입력하세요.")));
   host.append(block);return;
  }
  const recorded=Object.keys(state.records).some(k=>profile[k]);
  block.append(note(t(recorded?
    "Original schedule for reference. Your recorded work changes the individual dates and distances below.|以下為新車起的參考保養表。你已記錄的項目按下方個別期限計算。|以下是从新车起算的参考保养表。已记录的项目按下方各自的期限计算。|신차 기준의 참고용 정비표입니다. 아래 항목별 정비 시기와 주행거리는 입력하신 정비 기록에 따라 달라집니다.":
    "Compare these milestones from new with your receipts. A service can come earlier by time or distance.|以下由新車起計，請核對單據。時間或里數先到便應保養。|以下从新车起算，请核对单据。时间或里程先到即应保养。|신차 기준 정비 시점을 영수증과 대조하세요. 기간과 주행거리 중 한쪽이 먼저 기준에 도달하면 정비 시기가 앞당겨질 수 있습니다.")));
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
   const status=exact?t("At this milestone|本次里程碑|当前节点|현재 정비 시점"):calendarMode?t("By age|按車齡|按车龄|차량 사용 기간 기준"):mark<value?t("Check records|核對紀錄|核对记录|기록 확인"):n===before+1?t("Next|下一次|下一次|다음"):t("Later|之後|之后|이후");
   const heading=el("div","","mx-visit-head");
   const when=idx?months(mark)+" · "+date(start+mark):fmt(mark);
   const type=classic||mode==="ce"||mode==="yaris"?(n>=4&&n%2===0?t("Maintenance service|全面保養|全面保养|종합 정비"):t("Oil service|換油保養|换油保养|오일 교환")):
    (ev?t("e-Maintenance #|電動車保養 #|电动车保养 #|전기차 정비 #"):mode==="gr86"||mode==="grCorolla"||mode==="yaris20"?t("Maintenance #|保養 #|保养 #|정기 정비 #"):t("Service #|保養 #|保养 #|서비스 #"))+(n%2?1:mode==="grCorolla"||n%4?2:3);
   heading.append(el("span",status,"mx-tag"),el("strong",when),el("span",type));
   const body=el("div"),jobs=[];
   for(const key of ["oil","rotate","cabin","air","brakeService","brakeMaintenance","brakeFluid","propService","shaftBolts","transfer","cvNuts","hvFilter","plug","fuelFilter","cool","inverter","at","mt","rearDiff","frontDiff","timingBelt"]){
    if(!includes(key))continue;
    jobs.push(key==="rotate"?t("Rotate compatible tires|為相容輪胎換位|为相容轮胎换位|규격이 맞는 타이어의 위치 교환"):key==="hvFilter"?t("Clean battery intake filter if fitted|清潔電池進氣濾網（如有）|清洁电池进气滤网（如有）|배터리 냉각용 흡기 필터 청소(장착 차량)"):terms[key][lang]);
   }
   if(jobs.length)body.append(el("strong",jobs.join(" · ")));
   const tasks=[];
   if(mode==="ce"||mode==="yaris"){
    if(includes("heaterCheck"))tasks.push(terms.heaterCheck[lang]+(compactScript()?"。":"."));
    if(n>=4&&n%2===0)tasks.push(t("Check Toyota’s list of inspections for this visit.|請核對 Toyota 本次保養的檢查項目。|请核对 Toyota 本次保养的检查项目。|토요타 정비표에서 이번 방문에 필요한 점검 항목을 확인하세요."));
   }else if(classic){
    tasks.push(t("Check fluids, lights, tires and the engine air filter. Rotate tires as needed.|檢查油液、車燈、輪胎及引擎空氣濾芯，按需換位。|检查油液、车灯、轮胎和发动机空气滤芯，按需换位。|각종 오일과 액류, 등화 장치, 타이어 및 엔진 에어 필터를 점검하고 필요하면 타이어 위치를 교환하세요."));
    if(includes("brakes"))tasks.push(t("Inspect brakes, steering, suspension, belts and exhaust.|檢查煞車、轉向、懸掛、皮帶和排氣系統。|检查制动、转向、悬架、皮带和排气系统。|브레이크, 조향 장치, 서스펜션, 벨트와 배기 계통을 점검하세요."));
   }else{
    tasks.push(t("Check brakes, tire wear and fluid levels.|檢查煞車、輪胎磨損及油液量。|检查制动、轮胎磨损和油液量。|브레이크, 타이어 마모 상태와 각종 오일 및 액류의 양을 점검하세요."));
    if(!ev)tasks.push(t("Inspect engine and cabin air filters.|檢查引擎及冷氣濾芯。|检查发动机和空调滤芯。|엔진 에어 필터와 에어컨 필터를 점검하세요."));
    else if(!includes("cabin"))tasks.push(t("Inspect the cabin filter.|檢查冷氣濾芯。|检查空调滤芯。|에어컨 필터를 점검하세요."));
    if(includes("hvCheck")&&!includes("hvFilter"))tasks.push(t("Check the battery intake filter if fitted. Clean as needed.|如有電池進氣濾網，檢查並按需清潔。|如有电池进气滤网，检查并按需清洁。|배터리 냉각용 흡기 필터가 장착된 경우 점검하고 필요하면 청소하세요."));
    if(includes("steering"))tasks.push(t("Inspect steering and suspension.|檢查轉向及懸掛。|检查转向和悬架。|조향 장치와 서스펜션을 점검하세요."));
    if(includes("brakeMeasure"))tasks.push(t("Measure brake wear and test the 12 V battery.|量度煞車部件磨損並測試 12 V 電池。|测量制动部件磨损并测试 12 V 电池。|브레이크 마모량을 측정하고 12V 배터리를 검사하세요."));
    for(const key of ["evCoolCheck","evGearCheck","clutchCheck","shiftCheck","heaterCheck"]){
     if(includes(key))tasks.push(terms[key][lang]+(compactScript()?"。":"."));
    }
   }
   if(!typical&&row.toyotaMenu===2155&&mark===200000)tasks.push(t("Inspect the vacuum pump.|檢查真空泵。|检查真空泵。|진공 펌프를 점검하세요."));
   if(tasks.length)body.append(note(tasks.join(compactScript()?"":" ")));
   wrap.append(heading,body);return wrap;
  };
  const limit=row.toyotaEnd?Math.floor(row.toyotaEnd/step):Infinity;
  if(first<=limit)block.append(rowAt(first));
  if(first+1<=limit)block.append(rowAt(first+1));
  if(first+3>limit)block.append(note(t("This menu ends at |此保養表截至 |此保养表截至 |이 정비표의 마지막 정비 시점은 ")+(ageOnly?months(row.toyotaEnd):fmt(row.toyotaEnd))+t(". Check Toyota’s current menu for later visits.|。後續保養請查閱 Toyota 最新保養表。|。后续保养请查阅 Toyota 最新保养表。|입니다. 그 이후의 정비 항목은 토요타의 최신 정비표를 확인하세요.")));
  if(row.rav&&first+1>limit){
   block.append(subhead("Typical visits beyond this chart|此表以後的一般保養|此表之后的常规保养|이 정비표 이후의 일반 정비 항목"),
    note(t("These are general Toyota Canada reminders. Confirm extra work for your trim, including fluid changes, in the official schedule.|以下為加拿大 Toyota 一般提示。請在原廠保養表核對版本相關的額外工作，包括油液更換。|以下为加拿大 Toyota 一般提示。请在原厂保养表核对配置相关的额外工作，包括油液更换。|토요타 캐나다의 일반 안내입니다. 오일과 액류 교환 등 해당 트림의 추가 정비 항목은 공식 정비표에서 확인하세요.")));
   if(first>limit)block.append(rowAt(first,false,true));
   block.append(rowAt(first+1,false,true),link(t("Toyota Canada · Service overview|加拿大 Toyota · 保養簡介|加拿大 Toyota · 保养简介|토요타 캐나다 · 정비 안내"),"https://www.toyota.ca/en/connect/2020/schedule-service-appointment/",true));
  }
  // Time and distance are independent. Do not pretend that the distance in
  // a generated PDF implies the same number of months for a low-mileage car.
  if(!ageOnly&&start!=null&&(classic||mode==="general")){
   const n=Math.floor((now-start)/6);
   if(n>0&&n!==first&&n!==first+1)block.append(rowAt(n,true));
  }
  const more=el("details");
  if(first+2<=limit){
   more.append(el("summary",t("Show the following visits|查看後續保養|查看后续保养|이후 정비 일정 보기")),rowAt(first+2));
   if(first+3<=limit)more.append(rowAt(first+3));
   block.append(more);
  }
  host.append(block);
 }
 // Keep the distance and age grids independent. A dated service record
 // supersedes that item's original repeating clock, not other components.
 function serviceMilestones(host,all,start,now,reading){
  if(row.toyotaCycle||row.scope==="manual")return;
  const items=all.filter(x=>!x.manual&&!x.done&&x.id!=="visit"&&!x.visits);
  if(items.length<2)return;
  const panel=el("section","","mx-visits");
  panel.id="mx-service-milestones";
  const general=row.scope==="brand",monitor=row.scope==="monitor";
  panel.append(subhead(general?"General maintenance reminders|一般保養提示|常规保养提醒|일반 정비 알림":monitor?
   "Service limits|保養上限|保养上限|정비 한도":"Recent and upcoming service|近期及即將到期的保養|近期和即将到期的保养|최근 및 다음 정비"));
  panel.append(note(t(monitor?
   "Follow the dashboard first. These limits may come later than the service reminder.|先依照儀錶提示，實際保養可能早於以下上限。|请优先遵照仪表提示，实际保养可能早于以下上限。|계기판 알림을 먼저 따르세요. 아래 한도보다 먼저 정비가 필요할 수 있습니다.":
   "See individual items for conditions and visit counts.|適用條件及保養次數見下方各項。|适用条件和保养次数见下方各项。|조건과 점검 횟수는 아래 항목을 확인하세요.")));
  let shown=0;
  for(const axis of [0,1]){
   if(axis&&start==null&&!items.some(x=>state.records[x.id]))continue;
   const groups=new Map(),value=axis?now:reading;
   function add(mark,x){
    if(mark==null||!Number.isFinite(mark))return;
    if(!groups.has(mark))groups.set(mark,new Set());
    groups.get(mark).add(terms[x.id][lang]);
   }
   for(const item of items){
    if(item.due)continue;
    const last=axis?item.lastMonth:item.lastKm,next=axis?item.dueDate:item.dueKm;
    if(item.review&&last<=value)add(last,item);
    if(next>value)add(next,item);
   }
   const marks=Array.from(groups.keys()).sort((a,b)=>a-b);
   const past=marks.filter(n=>n<=value).slice(-1),future=marks.filter(n=>n>value).slice(0,1);
   for(const mark of [...past,...future]){
    const status=mark===value?t("At this milestone|本次里程碑|当前节点|현재 정비 시점"):mark<value?
     t("Check records|核對紀錄|核对记录|기록 확인"):axis?t("By date|按日期|按日期|날짜 기준"):t("By distance|按里數|按里程|주행거리 기준");
    const block=el("div","","mx-visit"),label=el("div","","mx-visit-head");
    label.append(el("span",status,"mx-tag"),el("strong",axis?date(mark):fmt(mark)));
    block.append(label,el("div",Array.from(groups.get(mark)).join(compactScript()?"、":" · ")));
    panel.append(block);shown++;
   }
  }
  if(shown)host.append(panel);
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
  // Without a visit or oil card, inspections still need their own result.
  const entries=all.filter(x=>!core||x===core||!checks.includes(x));
  const top=el("div","","mx-report"),bar=el("div","","mx-tabs");
  top.append(el("p",fmt(km)+"  ·  "+date(now),"mx-tag"),el("h2",[row.year,row.make,modelName(row.make,row.model)].filter(Boolean).join(" ")),note([row.engine,gearName(row.gear),state.gearbox&&gearboxLabel(state.gearbox),row.drive,state.trim||row.trim,row.grade].filter(Boolean).join(" · ")));
  const notice=el("aside","","mx-disclaimer");
  notice.append(el("strong",t("For reference only|僅供參考|仅供参考|참고용 안내")),note(t("This plan is based on the information you provided. Confirm the intervals for your vehicle and driving conditions in the manufacturer’s maintenance guide or with an authorized dealer. If they differ, follow the manufacturer’s instructions.|本計劃按你提供的資料編製。請查閱原廠保養手冊或向授權經銷商核對適用於你的車輛及駕駛環境的保養週期。如有差異，以原廠指引為準。|本计划根据您提供的信息编制。请查阅厂家保养手册或向授权经销商核对适用于您的车辆及驾驶环境的保养周期。如有差异，以厂家指引为准。|입력하신 정보를 바탕으로 작성한 일정입니다. 제조사 정비 지침이나 공식 서비스센터를 통해 차량 사양과 운행 조건에 맞는 정비 주기를 확인하세요. 내용이 다르면 제조사 지침을 따르세요.")));
  if(start==null)notice.append(note(t("No first-on-road date was entered. This plan can’t calculate deadlines from the vehicle’s age. Time-based service may be due sooner.|未填首次上路日期，無法按車齡計算期限。按時間計算的保養可能更早到期。|未填首次上路日期，无法按车龄计算期限。按时间计算的保养可能更早到期。|최초 운행 연월을 입력하지 않아 차량 사용 기간에 따른 정비 기한을 계산할 수 없습니다. 기간 기준의 정비 시기가 더 빠를 수 있습니다.")));
  top.append(notice);
  if(row.market)sourceInfo(top);
  toyotaVisits(top,km,start,now);
  serviceMilestones(top,all,start,now,km);
  cite(top,refs(row));
  if(list.some(x=>x.marks))top.append(note(t("These milestones are measured from new. Check your records at each distance or date, whichever comes first. Follow an earlier service reminder.|以下里程碑從新車起計。里數或日期以先到者為準，請核對紀錄。如車輛提早提示保養，請依提示處理。|以下里程碑从新车起算。里程或日期以先到者为准，请核对记录。如车辆提前提示保养，请按提示处理。|신차 기준으로 계산한 정비 시점입니다. 주행거리와 날짜 중 먼저 도달한 기준에 맞춰 기록을 확인하세요. 정비 알림이 먼저 표시되면 그에 따르세요.")));
  else if(list.length)top.append(note(t("Use the earlier limit and follow an earlier service reminder. Compare past milestones with receipts. Add a completed service below to calculate from that visit.|以先到的期限為準，若車輛提早提示請遵照提示。請用單據核對過往里程碑，填入已完成的保養以重新計算。|以先到的期限为准，若车辆提前提示请遵照提示。请用单据核对以往的保养节点，填入已完成的保养重新计算。|주행거리와 기간 중 먼저 도달한 기준을 적용하고, 정비 알림이 더 일찍 뜨면 그에 따르세요. 지난 정비 시점을 영수증과 대조하세요. 아래에서 완료한 정비를 추가하면 그 시점부터 다시 계산합니다.")));
  if(row.note)top.append(note(localNote(row.note)));
  if(row.visits)top.append(note(t("Count scheduled visits on your service records. The distance and date limits are the latest points. The visit may come sooner.|請按保養紀錄核對次數。里數和時間是上限，指定保養次數可能更早到達。|请按保养记录核对次数。里程和时间是上限，指定保养次数可能更早到达。|정비 기록에서 정기 점검을 받은 횟수를 확인하세요. 표시된 주행거리와 날짜는 넘기지 말아야 할 기준이며 더 일찍 점검이 필요할 수도 있습니다.")));
  if(row.model==="B-Series")top.append(note(t("For special use, check the truck’s Schedule 2 grid for item-specific changes and the 200-hour idling rule. Only the oil mileage and time override is applied here.|特殊用途請核對表二的各項要求及長時間怠速的 200 小時限制。本頁只調整機油里數及時間。|特殊用途请核对表二的各项要求及长时间怠速的 200 小时限制。本页只调整机油里程和时间。|특수 운행 조건이라면 트럭의 정비표 2에서 항목별 변경 사항과 공회전 200시간 기준을 확인하세요. 여기서는 엔진 오일 교환의 주행거리와 기간 기준만 조정합니다.")));
  const special=el("div","","mx-special"),flag=s=>special.append(note(s)),p=profile;
  if((p.coolOther||p.coolGreen)&&!state.flags.cool)flag(t("Confirm coolant first. |請先確認冷卻液。|请先确认冷却液。|먼저 냉각수 규격을 확인하세요. ")+(p.coolGreen?t("Yellow · |黃色 · |黄色 · |노란색 · "):"FL-22 · ")+interval(p.cool)+" / "+(p.coolGreen?t("Green · |綠色 · |绿色 · |녹색 · "):t("Other · |其他 · |其他 · |기타 · "))+interval(p.coolOther||p.coolGreen));
  if(state.flags.airSevere)flag(t("Dust or unpaved roads · Clean the engine air filter and replace as needed.|多塵或未鋪裝路面 · 清潔引擎空氣濾芯，按需要更換。|多尘或未铺装路面 · 清洁发动机空气滤芯，按需更换。|먼지가 많은 도로나 비포장도로를 주행한다면 엔진 에어 필터를 청소하고 필요할 때 교환하세요."));
  if(p.brakeFluidElectric&&!state.flags.brakeFluidElectric)flag(t("Brake fluid replacement applies only with a confirmed electric brake booster. |僅電動煞車助力器適用的煞車油更換週期 · |仅电动制动助力器适用的制动液更换周期 · |전동식 브레이크 부스터 장착이 확인된 경우에만 다음 브레이크액 교환 주기가 적용됩니다. ")+interval(p.brakeFluidElectric));
  if(p.rearDiffSevere&&!state.flags.rearDiffSevere)flag(t("Rear differential oil under the listed driving conditions · |指定行車條件下的後差速器油 · |指定行驶条件下的后差速器油 · |표시된 운행 조건에서의 뒤 디퍼렌셜 오일 · ")+interval(p.rearDiffSevere));
  if(row.water)flag((row.water==="rear"?t("Rear differential|後差速器|后差速器|뒤 디퍼렌셜"):t("Rear differential or transfer case, if fitted|後差速器或分動箱（如有）|后差速器或分动箱（如有）|뒤 디퍼렌셜 또는 트랜스퍼 케이스(장착 차량)"))+t(" · Replace the affected unit’s oil after submersion. This trigger applies at any mileage.| · 部件浸水後須更換相應油液，不限里數。| · 部件浸水后须更换相应油液，不限里程。| · 장치가 물에 잠겼다면 주행거리와 관계없이 해당 장치의 오일을 교환하세요."));
  if(row.water||p.rearDiff||p.rearDiffCheck)special.append(link(t("How gear oil protects the differential|齒輪油如何保護差速器|齿轮油如何保护差速器|기어 오일이 디퍼렌셜을 보호하는 원리"),"#services-rd"+suffix(lang)));
  if(special.children.length)top.append(special);
  host.replaceChildren(top);
  if(row.market)custom(host);
  const priority=x=>state.focus&&terms[x.id][4]?.split(",").includes(state.focus);
  const groups=[["recorded","Service recorded|已記錄保養|已记录保养|정비 기록 완료",x=>x.done],
    ["scheduled","Scheduled maintenance|定期保養|定期保养|정기 정비",x=>x===core],
    ["focus","From your guide|剛才查看的項目|刚才查看的项目|정비 가이드에서 선택한 항목",priority],
    ["due","At the recorded service limit|已達保養期限|已达保养期限|기록 기준 정비 기한 도달",x=>x.due],
    ["near","Coming up|即將到期|即将到期|곧 필요한 정비",x=>x.soon],
    ["past","Check past records|核對保養紀錄|核对保养记录|과거 기록 확인",x=>x.review],
    ["later","Further ahead|日後保養|日后保养|이후 정비",()=>true]];
  const rank=x=>Math.min(x.kmLeft/horizon(),x.moLeft/6);
  entries.sort((a,b)=>rank(a)-rank(b)||terms[a.id][lang].localeCompare(terms[b.id][lang]));
  const selected=new Set();
  host.append(bar);
  for(const [key,title,pick] of groups){
   const cards=entries.filter(x=>!selected.has(x)&&pick(x));if(!cards.length)continue;
   const section=el("section","","mx-block"),h=subhead(title);section.append(h);
   bar.append(btn(t(title)+(key==="scheduled"?"":" · "+cards.length),()=>section.scrollIntoView?.({block:"start"})));
   if(key==="near")section.append(note(unit()==="mi"?t("Within 5,000 mi or six months. This is Lane’s planning window.|未來 5,000 英里或六個月內，這是 Lane 的預覽範圍。|未来 5,000 英里或六个月内，这是 Lane 的预览范围。|Lane에서는 앞으로 5,000마일 또는 6개월 안에 도래하는 항목을 여기에 표시합니다."):t("Within 8,000 km or six months. This is Lane’s planning window. It doesn’t change the factory limit.|未來 8,000 公里或六個月內。這是 Lane 的預覽範圍，原廠週期不變。|未来 8,000 公里或六个月内。这是 Lane 的预览范围，原厂周期不变。|Lane에서는 앞으로 8,000km 또는 6개월 안에 도래하는 항목을 여기에 표시합니다. 제조사의 정비 기준은 그대로 유지됩니다.")));
   if(key==="past"||key==="near")section.append(note(t("Without a service record, mileage and calendar marks are separate reference points from new. They cannot tell us which work was completed.|缺少紀錄時，里數與日期由新車起分開估算，不能代表實際保養情況。|缺少记录时，里程与日期从新车起分别估算，不能代表实际保养情况。|정비 기록이 없으면 신차 기준으로 계산한 주행거리와 날짜를 별도로 표시합니다. 이 정보만으로는 어떤 정비를 마쳤는지 알 수 없습니다.")));
   for(const x of cards){
    selected.add(x);const c=el("article","","mx-line"),id=x.id,rec=state.records[id],label=terms[id];
    c.id="mx-"+id;c.tabIndex=-1;
    const left=el("div"),right=el("div","","mx-right");
    const serviceName=row.market?label[lang]:id==="brakes"&&cleanBrakes?terms.brakeService[lang]:
     x===core&&id!=="oil"?t("Electric vehicle service|電動車保養|电动车保养|전기차 정비"):
     x===core&&x.rule[1]===12?t("Annual service · engine oil and filter|年度保養 · 更換引擎機油及濾芯|年度保养 · 更换机油和机滤|연간 정비 · 엔진 오일 및 오일 필터"):
     x===core?t("Engine oil, filter and routine checks|更換機油及濾芯、例行檢查|更换机油和机滤、例行检查|엔진 오일과 오일 필터 교환 및 기본 점검"):label[lang];
    left.append(el("h3",serviceName));
    if(x.manual){
     left.append(el("strong",t("Entered by you|由你輸入|由您输入|직접 입력"),"mx-flag"),btn("Remove interval|移除週期|移除周期|주기 삭제",()=>{delete state.manual[id];delete state.records[id];paint(host)},"mx-remove"));
    }
    if(id==="belt")left.append(note(t("Replace a damaged belt earlier, even if the car has covered very little distance.|如皮帶已損壞，即使里數少也應提早更換。|如皮带已损坏，即使里程很少也应提前更换。|주행거리가 짧아도 벨트가 손상되면 정해진 시기보다 일찍 교환하세요.")));
    left.append(note(cadence(x)));
    showComparison(left,x);
    if(id==="rotate"&&!row.market)left.append(note(t("Mazda specifies this interval. Tire wear and wheel fitment determine the rotation pattern.|以上為 Mazda 指定的週期，換位方式視乎輪胎磨損及輪圈配置。|以上为马自达指定的周期，换位方式取决于轮胎磨损和轮圈配置。|마쓰다가 정한 주기입니다. 타이어 위치를 바꾸는 방법은 마모 상태와 휠의 장착 사양에 따라 달라집니다.")));
    if(id==="plug"&&row.plugReview)left.append(note(plugReview(x)));
    if(id==="oil"&&p.oilSevere&&x.rule!==p.oilSevere)left.append(note(t("Severe use · |嚴苛使用 · |严苛使用 · |가혹 조건 · ")+interval(p.oilSevere)));
    if(id==="plug"&&p.plugSevere)left.append(note(t("Short trips or other listed conditions · |短途等指定情況 · |短途等指定情况 · |단거리 주행 등 표시된 조건 · ")+fmt(p.plugSevere[0])+t(" or sooner| 或更早| 或更早| 또는 그 이전")));
    if(rec)left.append(note(t("Last visit · |上次 · |上次 · |최근 정비 · ")+fmt(rec.km)+" · "+date(rec.month)));
    if(x.review)left.append(note(t("Previous marks · |已到里程碑 · |已到节点 · |지난 정비 기준 · ")+[x.lastKm?fmt(x.lastKm):"",x.lastMonth?date(x.lastMonth):""].filter(Boolean).join(" / ")));
    const next=formatted(x.dueKm,x.dueDate);
    if(x.due)right.append(el("strong",t("Limit reached|已達期限|已达期限|정비 기한 도달"),"mx-alert"));
    if(id==="plug"&&row.plugReview&&start!=null&&!rec&&!x.review)right.append(el("div",t("Review · |核對 · |核对 · |확인 시점 · ")+date(start+row.plugReview),"mx-flag"));
    const marker=rec?t("From last visit|由上次起計|从上次起算|최근 정비 기준"):t("Next markers|下個里程碑|下个节点|다음 정비 기준");
    if(next)right.append(el("div",marker,"mx-tag"),el("b",next));
    if(x.review)right.append(el("div",t("Check history|核對紀錄|核对记录|이력 확인"),"mx-flag"));
    if(x.done)right.append(note(t("Recorded · |已記錄 · |已记录 · |기록 완료 · ")+fmt(rec.km)+" · "+date(rec.month)));
    if(x.tableEnd)right.append(note(t("See your service booklet for later visits.|後續保養請查閱保養手冊。|后续保养请查阅保养手册。|이후 정비 일정은 정비 수첩을 확인하세요.")));
    else if(!next&&!x.due&&!firstVisitOnly(x.rule))right.append(note(t("Check visit count or enter service dates.|請核對保養次數或填寫日期。|请核对保养次数或填写日期。|정기 점검 횟수를 확인하거나 정비 날짜를 입력하세요.")));
    if(!x.marks&&(x.rule[0]||x.rule[1]))left.append(history(x,host));
    const code=label[4]?.split(",")[0];
    if(code)right.append(link(t("How it works|服務解說|服务说明|작동 원리"),"#services-"+code+suffix(lang)));
    c.append(left,right);
    if(x===core&&(checks.length||!row.market))c.append(included(checks,host,p.rotate));
    section.append(c);
   }host.append(section);
  }
  extras(host);
 }
 function extras(host){
  const panel=el("section","","mx-more");
  panel.append(subhead("Beyond the calendar|按車況保養|按车况保养|상태에 따라 필요한 점검"),note(t("These checks depend on symptoms, tests and equipment. A mileage reading alone can’t confirm a fault.|這些項目要按症狀、測試和配備判斷。單靠里數不能確診。|这些项目要按症状、检测和配置判断。仅靠里程不能确诊。|이 항목들은 증상, 검사 결과와 장착 사양에 따라 달라집니다. 주행거리만으로는 고장 여부를 판단할 수 없습니다.")));
  const battery=el("details");battery.append(el("summary",t("12 V battery|12 V 電池|12 V 蓄电池|12V 배터리")),note(t("Many conventional starting batteries last about three to five years. Repeated short trips can leave them undercharged. Have the battery and charging system tested before replacing parts. A charging light can point to a system fault.|一般起動電池壽命約三至五年。經常短途駕駛可能充電不足。換件前應測試電池及充電系統，充電燈亮起也可能是系統故障。|常规启动蓄电池寿命约三到五年。经常短途驾驶可能充电不足。换件前应测试蓄电池和充电系统，充电灯亮起也可能是系统故障。|일반 시동용 배터리의 수명은 대체로 3~5년입니다. 단거리 주행이 반복되면 충전이 부족할 수 있습니다. 부품을 교환하기 전에 배터리와 충전 계통을 검사받으세요. 충전 경고등은 충전 계통의 이상을 나타낼 수 있습니다.")));
  battery.append(link(t("Battery replacement and CCA|更換電池與冷啟動電流|更换蓄电池与冷启动电流|배터리 교환과 저온 시동 전류(CCA)"),"#services-ba"+suffix(lang)));
  cite(battery,studies.battery[1]);if(!electric())panel.append(battery);
  if((!row&&state.market==="CA"&&(!state.make||state.make==="Mazda"))||localDiffApplies()){
   const diff=el("details");
   diff.open=state.focus==="fd"||state.focus==="rd";
   diff.append(el("summary",t("Differential oil|差速器油|差速器油|디퍼렌셜 오일")),localDiff(),
    link(t("See the illustration|查看動畫|查看动画|그림으로 보기"),"#services-"+(state.focus==="fd"?"fd":"rd")+suffix(lang)));
   panel.append(diff);
  }
  // A leak or a measurement triggers these jobs. Never infer a due date from distance.
  for(const id of ["sh","vs","be","wa","rad","acr","bulge","sidewall"]){
   if(id==="rad"&&electric())continue;
   const item=catalog.find(entry=>entry.key===id),d=el("details");
   d.open=state.focus===id;
   const name=id==="wa"?t("Wheel alignment & toe adjustment|四輪定位及前束調整|四轮定位及前束调整|휠 얼라인먼트 및 토 조정"):item.names[lang];
   d.append(el("summary",name),note((item.safety||item.why)[lang]),link(t("See the illustration|查看動畫|查看动画|그림으로 보기"),"#services-"+id+suffix(lang)));
   panel.append(d);
  }
  // Keep inspection-only guides compact and outside all recurring service rules.
  for(const [heading,ids] of [
   ["Control arms, steering & suspension|控制臂、轉向與懸掛|控制臂、转向与悬架|컨트롤 암, 조향 및 서스펜션",["lc","uc","bj","sl","te"]],
   ["CV axles, boots & wheel bearings|半軸、防塵套與車輪軸承|半轴、防尘套与轮毂轴承|드라이브 샤프트, 부트 및 휠 베어링",["ax","bo","cj","wh"]]
  ]){
   const group=el("details");
   group.open=ids.includes(state.focus);
   group.append(el("summary",t(heading)));
   for(const id of ids){
    const item=catalog.find(entry=>entry.key===id),line=note("");
    line.append(link(item.names[lang],"#services-"+id+suffix(lang)));
    group.append(line);
   }
   panel.append(group);
  }
  const ev=electric();
  for(const id of ev?["ac"]:["ac","me","ma","tb","of"]){
   if(id==="me"&&/diesel|2\.2D/i.test(row?.engine||""))continue;
   const d=el("details");d.open=state.focus===id;const name=studies[id][2]?t(studies[id][2]):catalog.find(item=>item.key===id).names[lang];
   d.append(el("summary",name),note(t(studies[id][0])),link(t("See the illustration|查看動畫|查看动画|그림으로 보기"),"#services-"+id+suffix(lang)));
   cite(d,researchRefs(id));panel.append(d);
  }host.append(panel);
 }
 const translated={
 "Canadian configuration announced.": [
  "已公佈加拿大配置。",
  "已公布加拿大配置。",
  "캐나다 판매 사양이 발표됐습니다."
 ],
 "A Canadian maintenance schedule has not yet been verified.": [
  "尚未確認加拿大保養週期。",
  "尚未确认加拿大保养周期。",
  "캐나다용 정비 일정은 아직 확인되지 않았습니다."
 ],
 "Follow the monitor if earlier.": [
  "如車輛提早提示，請依提示保養。",
  "如车辆提前提示，请按提示保养。",
  "차량의 정비 알림이 먼저 표시되면 그에 따르세요."
 ],
 "Severe oil intervals apply to prolonged idling or low speeds, dusty or unpaved roads and mountain or uphill driving.": [
  "長時間怠速或低速、多塵或未鋪裝路面、山路或上坡適用嚴苛機油週期。",
  "长时间怠速或低速、多尘或未铺装路面、山路或上坡适用严苛机油周期。",
  "장시간 공회전 또는 저속 주행, 먼지가 많은 도로나 비포장도로 주행, 산길 또는 오르막길 주행 시 가혹 조건의 오일 교환 주기를 적용하세요."
 ],
 "Replace brake fluid annually with heavy brake use or extremely humid conditions.": [
  "頻繁重煞或氣候極潮濕時每年更換煞車油。",
  "频繁重刹或气候极潮湿时每年更换制动液。",
  "브레이크 사용량이 많거나 습도가 매우 높으면 매년 브레이크액을 교환하세요."
 ],
 "See the manual for belt and air filter exceptions.": [
  "傳動皮帶及空氣濾芯的特殊要求見手冊。",
  "传动皮带和空气滤芯的特殊要求见手册。",
  "벨트와 에어 필터에 적용되는 예외 사항은 사용 설명서를 확인하세요."
 ],
 "Severe oil intervals apply to prolonged idling or low speeds, mainly unpaved roads or mountain and uphill driving.": [
  "長時間怠速或低速、常行未鋪裝路面、山路或上坡適用嚴苛機油週期。",
  "长时间怠速或低速、常走未铺装路面、山路或上坡适用严苛机油周期。",
  "장시간 공회전이나 저속 주행을 하거나 주로 비포장도로, 산길 또는 오르막길을 주행한다면 가혹 조건의 오일 교환 주기를 적용하세요."
 ],
 "Count every second severe oil change as one scheduled visit.": [
  "嚴苛情況下每換兩次機油計作一次定期保養。",
  "严苛情况下每换两次机油计作一次定期保养。",
  "가혹 조건에서 오일을 두 번 교환할 때마다 정기 점검 한 번으로 계산하세요."
 ],
 "Check whether the separate EV coolant circuit in the manual applies to your vehicle.": [
  "請核對手冊中的獨立電動系統冷卻迴路是否適用。",
  "请核对手册中的独立电驱系统冷却回路是否适用。",
  "사용 설명서에 나오는 전기차용 별도 냉각수 회로가 내 차량에도 적용되는지 확인하세요."
 ],
 "Mazda Canada also lists cleaning the front and rear discs and pads at the brake inspection.": [
  "加拿大保養表亦列出檢查時清潔前後煞車碟及煞車皮。",
  "加拿大保养表还列出检查时清洁前后制动盘及制动片。",
  "마쓰다 캐나다는 브레이크 점검 시 앞뒤 디스크와 패드 청소도 안내합니다."
 ],
 "Inspect the parking brake every 24,000 km or 18 months.": [
  "每 24,000 公里或 18 個月檢查駐車煞車。",
  "每 24,000 公里或 18 个月检查驻车制动。",
  "24,000km 또는 18개월마다 주차 브레이크를 점검하세요."
 ],
 "Under heavy loads such as towing or carrying a roof box, the severe schedule lists transmission and both differential fluid inspections at 32,000 km or 24 months and replacement at 64,000 km or 48 months.": [
  "拖車或車頂載重等重載情況下，變速箱油及前後差速器油每 32,000 公里或 24 個月檢查，每 64,000 公里或 48 個月更換。",
  "拖车或车顶载重等重载情况下，变速箱油及前后差速器油每 32,000 公里或 24 个月检查，每 64,000 公里或 48 个月更换。",
  "견인이나 루프 박스 적재 등으로 하중이 큰 경우 가혹 조건 정비표에 따라 변속기 오일과 앞뒤 디퍼렌셜 오일을 32,000km 또는 24개월마다 점검하고 64,000km 또는 48개월마다 교환하세요."
 ],
 "Mazda Canada lists cleaning the front and rear discs and pads every 24,000 km or 18 months.": [
  "每 24,000 公里或 18 個月清潔前後煞車碟及煞車皮。",
  "每 24,000 公里或 18 个月清洁前后制动盘及制动片。",
  "마쓰다 캐나다는 24,000km 또는 18개월마다 앞뒤 브레이크 디스크와 패드를 청소하도록 안내합니다."
 ],
 "Follow the oil monitor sooner if indicated.": [
  "若提早出現換油提示，請依提示換油。",
  "若提前出现换油提示，请按提示换油。",
  "오일 교환 알림이 먼저 표시되면 그에 따르세요."
 ],
 "Severe oil intervals apply to prolonged idling or low speeds, dust, long cold drives, frequent short trips, extreme heat or continuous mountain driving.": [
  "嚴苛機油週期適用於長時間怠速或低速、多塵、長期寒冷、經常短途、酷熱或持續山路行駛。",
  "严苛机油周期适用于长时间怠速或低速、多尘、长期寒冷、经常短途、酷热或持续山路行驶。",
  "장시간 공회전이나 저속 주행, 먼지가 많은 환경, 추운 날씨에 장거리 주행, 잦은 단거리 주행, 폭염 또는 지속적인 산길 주행에는 가혹 조건의 오일 교환 주기가 적용됩니다."
 ],
 "Keep the 8,000 km or 6-month inspections.": [
  "仍須每 8,000 公里或六個月檢查。",
  "仍须每 8,000 公里或六个月检查。",
  "8,000km 또는 6개월마다 받는 점검은 그대로 유지하세요."
 ],
 "Change oil when the maintenance indicator appears, even before the listed maximum.": [
  "若提早出現換油提示，請依提示換油。",
  "若提前出现换油提示，请按提示换油。",
  "표시된 최대 주기에 도달하기 전이라도 정비 알림이 뜨면 오일을 교환하세요."
 ],
 "Includes MX-5 RF with the same powertrain.": [
  "包括相同動力配置的 MX-5 RF。",
  "包括相同动力配置的 MX-5 RF。",
  "동일한 구동계를 갖춘 MX-5 RF도 포함됩니다."
 ],
 "The rear differential interval applies mainly to towing or roof loads, dust, sand, wet conditions, prolonged idling or low speeds, or repeated trips under 16 km.": [
  "後差速器週期適用於經常拖車或車頂載物、多塵、沙地或濕路、長時間怠速或低速、重複短途不足 16 公里。",
  "后差速器周期适用于经常拖车或车顶载物、多尘、沙地或湿路、长时间怠速或低速、重复短途不足 16 公里。",
  "뒤 디퍼렌셜 오일 교환 주기는 견인이나 지붕 적재가 잦거나 주로 먼지, 모래, 습기가 많은 환경에서 운행할 때, 장시간 공회전 또는 저속 주행을 하거나 16km 미만의 주행을 반복할 때 적용됩니다."
 ],
 "Top up diesel exhaust fluid annually.": [
  "每年補充柴油排氣處理液。",
  "每年补充柴油尾气处理液。",
  "매년 디젤 차량용 요소수를 보충하세요."
 ],
 "At each three-year check, replace it if you drove less than 19,200 km in those three years.": [
  "每三年檢查，如三年內不足 19,200 公里則更換。",
  "每三年检查，如三年内不足 19,200 公里则更换。",
  "3년마다 점검할 때 지난 3년간의 주행거리가 19,200km 미만이면 요소수를 교환하세요."
 ],
 "Otherwise top up.": [
  "否則補充。",
  "否则补充。",
  "그 외에는 보충하세요."
 ],
 "A steady glow indicator calls for glow plug service.": [
  "預熱燈常亮應檢修預熱塞。",
  "预热灯常亮应检修预热塞。",
  "예열 표시등이 계속 켜져 있으면 예열 플러그를 정비하세요."
 ],
 "Check valve clearance by sound every 120,000 km.": [
  "每 120,000 公里聽診氣門間隙。",
  "每 120,000 公里听诊气门间隙。",
  "120,000km마다 밸브 간극에 이상 소음이 있는지 확인하세요."
 ],
 "Adjust if noisy.": [
  "有異響則調整。",
  "有异响则调整。",
  "소음이 있으면 조정하세요."
 ],
 "Short trips, prolonged idling or low speeds, or extended cold or very humid driving can bring plug replacement forward to 96,000 km or sooner.": [
  "短途、長時間怠速或低速、長期寒冷或極潮濕可能要在 96,000 公里或更早更換火花塞。",
  "短途、长时间怠速或低速、长期寒冷或极潮湿可能要在 96,000 公里或更早更换火花塞。",
  "단거리 주행, 장시간 공회전 또는 저속 주행, 추위나 매우 습한 환경에서의 장시간 운행 시 점화 플러그를 96,000km 또는 그 전에 교환해야 할 수 있습니다."
 ],
 "Mazda also lists engine air filter cleaning at 24,000, 48,000 and 80,000 km.": [
  "在 24,000、48,000 和 80,000 公里清潔引擎空氣濾芯。",
  "在 24,000、48,000 和 80,000 公里清洁发动机空气滤芯。",
  "마쓰다는 24,000km, 48,000km, 80,000km에 엔진 에어 필터를 청소하도록 안내합니다."
 ],
 "The Canadian chart also lists engine air filter cleaning at 32,000 km/16 months and 88,000 km/44 months.": [
  "引擎空氣濾芯清潔 · 32,000 公里或 16 個月、88,000 公里或 44 個月。",
  "发动机空气滤芯清洁 · 32,000 公里或 16 个月、88,000 公里或 44 个月。",
  "캐나다 정비표에는 32,000km 또는 16개월, 88,000km 또는 44개월에 엔진 에어 필터를 청소하는 항목도 있습니다."
 ],
 "The Canadian chart also lists engine air filter cleaning at 24,000 km/12 months, 48,000 km/24 months and 80,000 km/40 months.": [
  "引擎空氣濾芯清潔 · 24,000 公里或 12 個月、48,000 公里或 24 個月、80,000 公里或 40 個月。",
  "发动机空气滤芯清洁 · 24,000 公里或 12 个月、48,000 公里或 24 个月、80,000 公里或 40 个月。",
  "캐나다 정비표에는 24,000km 또는 12개월, 48,000km 또는 24개월, 80,000km 또는 40개월에 엔진 에어 필터를 청소하는 항목도 있습니다."
 ],
 "The cabin filter interval applies only if fitted.": [
  "只適用於配備冷氣隔塵網的車輛。",
  "仅适用于配备空调滤芯的车辆。",
  "에어컨 필터 교환 주기는 필터가 장착된 차량에만 적용됩니다."
 ],
 "Idle speed is also checked every 48,000 km or 24 months.": [
  "每 48,000 公里或 24 個月檢查怠速。",
  "每 48,000 公里或 24 个月检查怠速。",
  "48,000km 또는 24개월마다 공회전 속도도 점검합니다."
 ],
 "Canadian specifications vary.": [
  "加拿大規格有差異。",
  "加拿大规格有差异。",
  "캐나다 판매 사양은 다를 수 있습니다."
 ],
 "Verify the 4WD manual gearbox on the vehicle.": [
  "請確認車輛屬四驅手排。",
  "请确认车辆为四驱手动挡。",
  "실제 차량에 4WD용 수동변속기가 장착됐는지 확인하세요."
 ]
};
 function localNote(s){return lang?s.split(/(?<=\.) /).map(x=>translated[x]?.[lang-1]||(lang===3&&window.LaneKorean?.[x])||x).join(lang===3?" ":""):s}
 return Object.freeze({open,topic,calc});
})();
