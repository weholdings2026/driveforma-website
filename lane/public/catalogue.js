"use strict";
const models = {
 "M9": "CX-90",
 "M5": "CX-5",
 "M3": "CX-3",
 "M7": "CX-7",
 "M8": "CX-8",
 "G9": "CX-9",
 "M0": "CX-30",
 "F5": "CX-50",
 "F7": "CX-70",
 "F6": "CX-60",
 "A3": "Mazda3",
 "A2": "Mazda2",
 "A5": "Mazda5",
 "A6": "Mazda6",
 "T5": "MX-5",
 "T3": "MX-30",
 "P9": "CX-90 PHEV",
 "P7": "CX-70 PHEV",
 "H5": "CX-50 Hybrid",
 "R8": "RX-8",
 "R7": "RX-7",
 "TT": "Tribute",
 "X5": "MX-5 RF"
};
const codes = {
 "fd": "F",
 "rd": "R",
 "cf": "K",
 "sp": "S",
 "bf": "B",
 "db": "D",
 "bt": "T",
 "fb": "A",
 "rb": "Z",
 "ti": "W",
 "tr": "P",
 "ma": "M",
 "tb": "H",
 "co": "C",
 "ef": "E",
 "lb": "L",
 "me": "X"
};
const order = [
 "fd",
 "rd",
 "cf",
 "ef",
 "sp",
 "bf",
 "db",
 "bt",
 "fb",
 "rb",
 "ti",
 "tr",
 "ma",
 "tb",
 "co",
 "lb",
 "me"
];
const labels = {
 "langs": [
  "en",
  "tc",
  "sc"
 ],
 "locale": [
  "en-CA",
  "zh-Hant",
  "zh-Hans"
 ],
 "buttons": [
  "English",
  "繁體中文",
  "简体中文"
 ],
 "heading": [
  "Your recommended services",
  "建議保養項目",
  "建议保养项目"
 ],
 "why": [
  "Why consider it now?",
  "為何現在建議做這項保養？",
  "为什么现在建议做这项保养？"
 ],
 "benefit": [
  "How it helps",
  "這項保養有甚麼好處？",
  "这项保养有什么好处？"
 ],
 "wait": [
  "What if I wait?",
  "遲些再做會怎樣？",
  "晚些再做会怎样？"
 ],
 "foot": [
  "See your estimate for pricing and approvals.",
  "請在報價單上查看價格及確認服務項目。",
  "请查看报价单了解价格并确认服务项目。"
 ],
 "sms": [
  "Here’s a closer look at the additional services we recommend, why they matter and what each one does.",
  "按此了解今次建議的額外保養項目、原因及好處。",
  "点击了解本次建议的额外保养项目、原因和好处。"
 ],
 "reasons": {
  "": [
   "General guidance",
   "一般保養資訊",
   "一般保养信息"
  ],
  "k": [
   "Shop mileage interval",
   "本店建議里數",
   "本店建议里程"
  ],
  "t": [
   "Shop time interval",
   "本店建議週期",
   "本店建议周期"
  ],
  "i": [
   "Inspection",
   "本次檢查",
   "本次检查"
  ]
 },
 "preambles": {
  "": [
   "",
   "",
   ""
  ],
  "k": [
   "Your vehicle has reached our shop’s suggested mileage for this service. ",
   "您的車輛已達到本店建議進行這項保養的行車里數。",
   "您的车辆已达到本店建议进行这项保养的行驶里程。"
  ],
  "t": [
   "Our shop recommends this service based on the time since it was last performed. ",
   "按上次進行這項保養至今的時間，本店建議現在安排這項服務。",
   "根据距离上次保养的时间，本店建议现在进行这项服务。"
  ],
  "i": [
   "Our technician recommended this during today’s inspection. ",
   "技師在今天檢查車輛時建議進行這項保養。",
   "技师在今天检查车辆时建议进行这项保养。"
  ]
 },
 "powered": [
  "Powered by",
  "技術支援",
  "技术支持"
 ],
 "guide": [
  "Service guide",
  "保養指南",
  "保养指南"
 ],
 "next": [
  "Next service",
  "下一項",
  "下一项"
 ],
 "prev": [
  "Previous service",
  "上一項",
  "上一项"
 ],
 "first": [
  "Back to first service",
  "返回第一項",
  "返回第一项"
 ],
 "jump": [
  "Choose a service",
  "選擇保養項目",
  "选择保养项目"
 ],
 "replay": [
  "Replay",
  "重播",
  "重播"
 ],
 "example": [
  "How it works",
  "運作原理",
  "工作原理"
 ],
 "front": [
  "Front axle",
  "前軸",
  "前轴"
 ],
 "rear": [
  "Rear axle",
  "後軸",
  "后轴"
 ]
};
const catalog = [
 {
  "key": "cf",
  "names": [
   "Cabin air filter replacement",
   "更換冷氣隔塵網",
   "更换空调滤芯"
  ],
  "what": [
   "The cabin filter traps dust and pollen before air reaches the vents.",
   "冷氣隔塵網能隔走灰塵和花粉，減少它們從出風口進入車廂。",
   "空调滤芯能过滤灰尘和花粉，减少它们通过出风口进入车内。"
  ],
  "why": [
   "Dust collects in the folds each time the fan runs. Dusty roads and heavy traffic can make the filter fill up sooner.",
   "每次開風扇，灰塵都會逐漸積聚在濾網的摺層中。經常在多塵或繁忙的路段行駛，濾網可能更快堵塞。",
   "每次打开风扇，灰尘都会逐渐积聚在滤芯的褶皱里。如果经常在灰尘较多或拥堵的道路上行驶，滤芯可能更快堵塞。"
  ],
  "benefit": [
   "Replacing a clogged filter lets air flow more freely when you use the heater or air conditioner.",
   "更換堵塞的濾網後，暖氣和冷氣的送風會更順暢。",
   "更换堵塞的滤芯后，暖风和空调送风会更顺畅。"
  ],
  "wait": [
   "If the filter keeps filling up, less air may come through the vents, even with the fan turned up.",
   "如果灰塵繼續積聚，即使調高風速，出風量也可能越來越小。",
   "如果灰尘继续积聚，即使调高风速，出风量也可能越来越小。"
  ],
  "short": "Cabin air filter",
  "tags": [
   [
    "Dust & pollen",
    "灰塵和花粉",
    "灰尘和花粉"
   ],
   [
    "To the vents",
    "送往出風口",
    "送往出风口"
   ]
  ],
  "cut": [
   "replacement",
   "冷氣隔塵網",
   "空调滤芯"
  ]
 },
 {
  "key": "fd",
  "names": [
   "Front differential fluid change",
   "更換前差速器油",
   "更换前差速器油"
  ],
  "what": [
   "The outside front wheel travels farther in a turn. The gears inside the front differential let it spin faster than the inside wheel. Gear oil coats the moving teeth.",
   "轉彎時，外側前輪比內側前輪走得更遠。前差速器內的齒輪讓外輪轉得更快，齒輪油則潤滑轉動中的齒面。",
   "转弯时，外侧前轮比内侧前轮走得更远。前差速器内的齿轮让外轮转得更快，齿轮油则润滑转动中的齿面。"
  ],
  "why": [
   "The gears carry power to the front wheels. Their oil can lose its protective properties with use or contamination.",
   "齒輪負責把動力傳到前輪。齒輪油用久了或混入雜質後，保護作用可能減弱。",
   "齿轮负责把动力传递给前轮。齿轮油长期使用或受到污染后，保护作用可能减弱。"
  ],
  "benefit": [
   "Fresh oil of the correct grade helps protect the front gears and bearings as they carry a load.",
   "換上符合規格的新油，有助保護受力時的前差速器齒輪和軸承。",
   "换上符合规格的新油，有助于保护承受负荷的前差速器齿轮和轴承。"
  ],
  "wait": [
   "If the oil has deteriorated, the gears and bearings can wear faster and may become noisy.",
   "如果油質已變差，齒輪和軸承可能加快磨損，並出現異響。",
   "如果油质已变差，齿轮和轴承可能加快磨损，并产生异响。"
  ],
  "short": "Front differential",
  "tags": [
   [
    "Ring gear",
    "大齒圈",
    "大齿圈"
   ],
   [
    "Gear oil",
    "齒輪油",
    "齿轮油"
   ]
  ],
  "cut": [
   "fluid change",
   "前差速器油",
   "前差速器油"
  ]
 },
 {
  "key": "rd",
  "names": [
   "Rear differential fluid change",
   "更換後差速器油",
   "更换后差速器油"
  ],
  "what": [
   "As the rear wheels turn at different speeds around a corner, the differential keeps sending power to both. The spinning ring gear lifts oil onto the moving parts.",
   "轉彎時，後差速器讓兩個後輪以不同轉速行駛，同時把動力傳到兩邊。轉動的大齒圈會帶起齒輪油，潤滑活動零件。",
   "转弯时，后差速器让两个后轮以不同转速行驶，同时将动力传到两侧。转动的大齿圈带起齿轮油，润滑活动部件。"
  ],
  "why": [
   "Oil in a separate rear differential can become contaminated or lose its protective properties. A front fluid change leaves the rear oil in place.",
   "後差速器的齒輪油可能混入雜質或失去保護作用。更換前差速器油時，獨立後差速器內的油仍會留在原處。",
   "后差速器的齿轮油可能混入杂质或失去保护作用。更换前差速器油时，独立后差速器内的油仍然是原来的。"
  ],
  "benefit": [
   "Replacing the rear oil renews the lubricant that protects the gears and bearings from friction.",
   "更換後差速器油，能讓齒輪和軸承得到良好潤滑，減少摩擦。",
   "更换后差速器油，能让齿轮和轴承得到良好润滑，减少摩擦。"
  ],
  "wait": [
   "If the oil is degraded or contaminated, continued use can accelerate wear inside the rear differential.",
   "如果油質已變差或混入雜質，繼續使用可能加快後差速器內部零件磨損。",
   "如果油质已变差或混入杂质，继续使用可能加快后差速器内部零件的磨损。"
  ],
  "short": "Rear differential",
  "tags": [
   [
    "Ring gear",
    "大齒圈",
    "大齿圈"
   ],
   [
    "Gear oil",
    "齒輪油",
    "齿轮油"
   ]
  ],
  "cut": [
   "fluid change",
   "後差速器油",
   "后差速器油"
  ]
 },
 {
  "key": "me",
  "names": [
   "Major emissions service",
   "引擎積碳清潔保養",
   "发动机积碳清洁保养"
  ],
  "what": [
   "This is a shop-recommended cleaning service. The estimate identifies which parts of the engine the service covers.",
   "這是本店建議的引擎清潔保養，具體清潔部位以報價單為準。",
   "这是本店建议的发动机清洁保养，具体清洁部位以报价单为准。"
  ],
  "why": [
   "On engines that use direct injection alone, fuel goes straight into the cylinder. It skips the backs of the intake valves, where deposits can build up over time.",
   "只採用缸內直噴的引擎會將汽油直接噴入汽缸。汽油不會流經進氣閥背面，因此該處可能逐漸積碳。",
   "只采用缸内直喷的发动机会把汽油直接喷入气缸。汽油不会流经进气门背面，因此那里可能逐渐形成积碳。"
  ],
  "benefit": [
   "If deposits are affecting airflow, cleaning the affected surfaces can help the engine run more smoothly. Intake valve deposits require a method that reaches the valves.",
   "如果積碳影響進氣，清潔相關部位有助引擎運轉更順暢。要清除進氣閥積碳，清潔工序必須能接觸到該部位。",
   "如果积碳影响进气，清洁相应部位有助于发动机运转更平稳。要清除进气门积碳，清洁工序必须能接触到该部位。"
  ],
  "wait": [
   "Heavy deposits can contribute to rough idling. The service recommendation alone cannot tell us how much buildup is present.",
   "積碳嚴重時，可能會令引擎怠速不穩。單憑這項保養建議，無法判斷積碳的程度。",
   "积碳严重时，可能会导致发动机怠速不稳。仅凭这项保养建议，无法判断积碳程度。"
  ],
  "short": "Major emissions",
  "tags": [
   [
    "Intake valve",
    "進氣閥",
    "进气门"
   ],
   [
    "Carbon deposits",
    "積碳",
    "积碳"
   ]
  ],
  "cut": [
   "service",
   "清潔保養",
   "清洁保养"
  ]
 },
 {
  "key": "sp",
  "names": [
   "Spark plug replacement",
   "更換火花塞",
   "更换火花塞"
  ],
  "what": [
   "A spark jumps across the tiny gap at the tip of each plug. It ignites the air and fuel in the cylinder.",
   "火花塞尖端的兩個電極之間會產生火花，點燃汽缸內的空氣與汽油混合物。",
   "火花塞尖端的两个电极之间会产生火花，点燃气缸内的空气和汽油混合物。"
  ],
  "why": [
   "As the electrodes wear, the gap widens. Check the replacement interval for your engine, or replace plugs found to be worn.",
   "電極磨損後，間隙會變闊。可按引擎的保養週期，或在檢查發現磨損時更換。",
   "电极磨损后，间隙会变大。可根据发动机的保养周期，或在检查发现磨损时更换。"
  ],
  "benefit": [
   "New plugs with the correct gap help each cylinder fire consistently, especially under acceleration.",
   "換上間隙合適的新火花塞，有助汽缸在加速時穩定點火。",
   "换上间隙合适的新火花塞，有助于气缸在加速时稳定点火。"
  ],
  "wait": [
   "Worn plugs can cause rough running, hesitation or misfires.",
   "火花塞磨損可能令引擎運轉不穩、加速遲緩或失火。",
   "火花塞磨损可能导致发动机运转不稳、加速迟缓或失火。"
  ],
  "short": "Spark plugs",
  "tags": [
   [
    "Centre electrode",
    "中央電極",
    "中央电极"
   ],
   [
    "Spark gap",
    "點火間隙",
    "点火间隙"
   ]
  ],
  "cut": [
   "replacement",
   "火花塞",
   "火花塞"
  ]
 },
 {
  "key": "bf",
  "names": [
   "Brake fluid change",
   "更換制動液（迫力油）",
   "更换制动液（刹车油）"
  ],
  "what": [
   "When you press the brake pedal, fluid in the brake lines carries pressure to the brakes at the wheels.",
   "踩下煞車踏板時，制動液會透過油管把壓力傳到車輪的煞車裝置。",
   "踩下刹车踏板时，制动液通过管路把压力传到车轮的制动装置。"
  ],
  "why": [
   "Most brake fluids absorb moisture over time. This lowers the temperature at which the fluid boils. The service schedule or a fluid test can guide timing.",
   "大部分制動液會逐漸吸收水分，令沸點下降。可參考保養週期或測試結果決定更換時間。",
   "大多数制动液会逐渐吸收水分，导致沸点降低。可参考保养周期或检测结果决定更换时间。"
  ],
  "benefit": [
   "Replacing the old fluid with the specified type helps the brakes maintain pressure when they get hot.",
   "換上符合規格的新制動液，有助在煞車系統受熱時維持穩定壓力。",
   "换上符合规格的新制动液，有助于在制动系统受热时保持稳定压力。"
  ],
  "wait": [
   "Under repeated heavy braking, overheated fluid can form vapour bubbles. The pedal may feel soft and braking can weaken.",
   "連續大力煞車時，過熱的制動液可能產生氣泡，令踏板變軟，煞車效能下降。",
   "连续大力刹车时，过热的制动液可能产生气泡，使踏板变软，制动效果减弱。"
  ],
  "short": "Brake fluid",
  "tags": [
   [
    "Fluid reservoir",
    "制動液壺",
    "制动液壶"
   ],
   [
    "Hydraulic pressure",
    "液壓傳遞",
    "液压传递"
   ]
  ],
  "cut": [
   "fluid change",
   "制動液",
   "制动液"
  ]
 },
 {
  "key": "bt",
  "names": [
   "Drive belt and tensioner",
   "更換傳動皮帶及張緊器",
   "更换传动皮带及张紧器"
  ],
  "what": [
   "The belt drives accessories such as the alternator. A spring-loaded tensioner keeps the belt snug as engine speed changes.",
   "皮帶帶動發電機等配件。引擎轉速變化時，彈簧式張緊器會保持皮帶鬆緊適中。",
   "皮带带动发电机等附件。发动机转速变化时，弹簧式张紧器会保持皮带张力。"
  ],
  "why": [
   "This option covers both parts when the belt is worn and the tensioner is noisy, moves unevenly or can no longer hold tension.",
   "如果皮帶已磨損，而張緊器亦有異響、運作不順或未能保持張力，可一併更換。",
   "如果皮带已磨损，张紧器也有异响、运动不畅或无法保持张力，可一起更换。"
  ],
  "benefit": [
   "Replacing both helps the new belt stay aligned and grip the pulleys as the load changes.",
   "一併更換有助新皮帶在負荷改變時保持對正，緊貼皮帶輪。",
   "一起更换有助于新皮带在负荷变化时保持对正，紧贴皮带轮。"
  ],
  "wait": [
   "A weak tensioner can let the belt slip or come off, interrupting the accessories it drives.",
   "張緊器失效可令皮帶打滑或脫落，使相關配件停止運作。",
   "张紧器失效可能导致皮带打滑或脱落，使相关附件停止工作。"
  ],
  "short": "Drive belt + tensioner",
  "tags": [
   [
    "New belt",
    "新皮帶",
    "新皮带"
   ],
   [
    "New tensioner",
    "新張緊器",
    "新张紧器"
   ]
  ],
  "cut": [
   "and tensioner",
   "及張緊器",
   "及张紧器"
  ]
 },
 {
  "key": "db",
  "names": [
   "Drive belt replacement",
   "更換傳動皮帶（保留張緊器）",
   "更换传动皮带（保留张紧器）"
  ],
  "what": [
   "The ribbed belt transfers power from the engine to accessories such as the alternator. This service keeps the existing tensioner.",
   "有坑紋的皮帶將引擎動力傳到發電機等配件。這項服務會保留原有張緊器。",
   "带有沟槽的皮带将发动机动力传到发电机等附件。这项服务保留原有张紧器。"
  ],
  "why": [
   "Belt-only replacement is appropriate when the ribs are worn or damaged and the tensioner still operates correctly.",
   "如果皮帶坑紋已磨損或破損，而張緊器仍運作正常，便可只換皮帶。",
   "如果皮带沟槽已经磨损或损坏，而张紧器仍工作正常，可以只换皮带。"
  ],
  "benefit": [
   "A fresh belt grips the pulleys and keeps the accessories turning reliably.",
   "新皮帶能緊貼皮帶輪，穩定帶動相關配件。",
   "新皮带能紧贴皮带轮，稳定带动相关附件。"
  ],
  "wait": [
   "A worn belt can slip, squeal or break. If it drives the alternator, the battery can stop charging.",
   "磨損的皮帶可能打滑、發出尖聲或斷裂。若它負責帶動發電機，電池便可能無法充電。",
   "磨损的皮带可能打滑、发出尖叫声或断裂。如果它带动发电机，蓄电池可能无法充电。"
  ],
  "short": "Drive belt only",
  "tags": [
   [
    "New belt",
    "新皮帶",
    "新皮带"
   ],
   [
    "Tensioner stays",
    "保留張緊器",
    "保留张紧器"
   ]
  ],
  "cut": [
   "replacement",
   "傳動皮帶",
   "传动皮带"
  ]
 },
 {
  "key": "ti",
  "names": [
   "Tire replacement",
   "更換輪胎",
   "更换轮胎"
  ],
  "what": [
   "The tread grips the road. Its grooves channel water away from the area where the tire touches the pavement.",
   "胎面負責抓緊路面，坑紋則有助排走輪胎與路面之間的積水。",
   "胎面负责抓紧路面，花纹沟槽帮助排出轮胎与路面之间的积水。"
  ],
  "why": [
   "Tread depth, uneven wear and damage all matter. The inspection tells you which tires need attention.",
   "胎紋深度、磨損是否均勻及輪胎有否受損都很重要。請查看檢查結果，確認哪些輪胎需要更換。",
   "胎纹深度、磨损是否均匀以及轮胎有无损伤都很重要。请查看检查结果，确认哪些轮胎需要更换。"
  ],
  "benefit": [
   "Correctly matched replacements restore tread depth and help the vehicle grip and brake on wet roads.",
   "換上規格相配的新輪胎能恢復胎紋深度，有助在濕地抓地及煞車。",
   "换上规格匹配的新轮胎能恢复胎纹深度，有助于在湿地抓地和制动。"
  ],
  "wait": [
   "Shallow tread moves less water and can increase stopping distance in rain. A damaged tire may also lose air.",
   "胎紋太淺會降低排水能力，雨天煞車距離可能變長。受損的輪胎亦可能漏氣。",
   "胎纹太浅会降低排水能力，雨天制动距离可能变长。受损的轮胎也可能漏气。"
  ],
  "short": "Tires",
  "tags": [
   [
    "Tread blocks",
    "胎面花紋塊",
    "胎面花纹块"
   ],
   [
    "Water channels",
    "排水坑紋",
    "排水沟槽"
   ]
  ],
  "cut": [
   "replacement",
   "輪胎",
   "轮胎"
  ]
 },
 {
  "key": "tr",
  "names": [
   "Tire puncture repair",
   "修補輪胎",
   "修补轮胎"
  ],
  "what": [
   "For a repairable tread puncture, a stem fills the hole and a patch seals the inner liner from inside the tire.",
   "如胎面穿孔適合修補，修補膠柱會填滿孔洞，內側的補片則會封好氣密層。",
   "如果胎面穿孔适合修补，修补胶柱会填满孔洞，内侧的补片会封好气密层。"
  ],
  "why": [
   "The technician removes the tire from the wheel to check inside. Damage to the shoulder or sidewall rules out this type of repair.",
   "技師會先把輪胎拆下檢查內部。胎肩或胎側受損，便不適合用這種方法修補。",
   "技师会先拆下轮胎检查内部。胎肩或胎侧受损，就不适合用这种方法修补。"
  ],
  "benefit": [
   "A proper repair seals the air leak and helps keep moisture out of the puncture channel.",
   "合適的修補能封住漏氣位置，並減少水分從孔洞滲入。",
   "合适的修补能封住漏气点，并减少水分从孔洞渗入。"
  ],
  "wait": [
   "Driving on a tire that is losing air can damage it internally and make a small puncture impossible to repair.",
   "輪胎漏氣時繼續行駛，可能損壞內部結構，令原本的小孔也無法修補。",
   "轮胎漏气时继续行驶，可能损坏内部结构，使原本的小孔也无法修补。"
  ],
  "short": "Tire repair",
  "tags": [
   [
    "Repair stem",
    "修補膠柱",
    "修补胶柱"
   ],
   [
    "Inside patch",
    "胎內補片",
    "胎内补片"
   ]
  ],
  "cut": [
   "repair",
   "輪胎",
   "轮胎"
  ]
 },
 {
  "key": "ma",
  "names": [
   "Mass airflow sensor service",
   "清潔空氣流量感應器",
   "清洁空气流量传感器"
  ],
  "what": [
   "The mass airflow sensor (MAF) measures air entering the engine. The computer uses that reading to calculate how much fuel to add.",
   "空氣流量感應器（MAF）量度進入引擎的空氣量，讓電腦計算噴油量。",
   "空气流量传感器（MAF）测量进入发动机的空气量，帮助电脑计算喷油量。"
  ],
  "why": [
   "A coating on the sensing element can distort readings. Cleaning is an option if contamination is confirmed and the sensor allows it.",
   "感應元件附有污垢時，讀數可能失準。確認有污垢且該型號適合清潔時，才考慮這項服務。",
   "感应元件沾上污垢时，读数可能失准。确认存在污垢且该型号适合清洁时，才考虑这项服务。"
  ],
  "benefit": [
   "Removing residue can restore an accurate reading when dirt is the cause. An electrical fault needs separate diagnosis.",
   "若污垢導致讀數失準，清潔有助恢復準確度。電路故障則需另行檢查。",
   "如果污垢导致读数失准，清洁有助于恢复准确度。电路故障则需另行检查。"
  ],
  "wait": [
   "Incorrect readings can affect fuel use and cause hesitation when you accelerate.",
   "讀數失準可能影響油耗，令加速反應遲緩。",
   "读数失准可能影响油耗，使加速反应迟缓。"
  ],
  "short": "MAF sensor",
  "tags": [
   [
    "Incoming air",
    "進氣氣流",
    "进气气流"
   ],
   [
    "Sensing element",
    "感應元件",
    "感应元件"
   ]
  ],
  "cut": [
   "sensor service",
   "空氣流量感應器",
   "空气流量传感器"
  ]
 },
 {
  "key": "tb",
  "names": [
   "Throttle body service",
   "清潔節氣門",
   "清洁节气门"
  ],
  "what": [
   "A round plate pivots inside the throttle body. As it opens, more air can flow into the engine.",
   "節氣門內的圓形閥片會轉動，開啟角度越大，進入引擎的空氣就越多。",
   "节气门内的圆形阀片会转动，开启角度越大，进入发动机的空气就越多。"
  ],
  "why": [
   "At idle the plate is nearly closed. Even a thin deposit around its edge can affect the small amount of air passing through.",
   "怠速時閥片接近關閉，邊緣少量積垢也可能影響通過的空氣量。",
   "怠速时阀片接近关闭，边缘少量积垢也可能影响通过的空气量。"
  ],
  "benefit": [
   "Cleaning the bore and plate can smooth out idle when buildup is restricting airflow.",
   "如果積垢阻礙進氣，清潔閥片及內壁有助穩定怠速。",
   "如果积垢阻碍进气，清洁阀片和内壁有助于稳定怠速。"
  ],
  "wait": [
   "If deposits continue to build, an uneven idle or sluggish response may persist.",
   "積垢增加時，怠速不穩或油門反應遲緩的情況可能持續。",
   "积垢增加时，怠速不稳或油门反应迟缓的情况可能持续。"
  ],
  "short": "Throttle body",
  "tags": [
   [
    "Throttle plate",
    "節氣門閥片",
    "节气门阀片"
   ],
   [
    "Air opening",
    "進氣通道",
    "进气通道"
   ]
  ],
  "cut": [
   "service",
   "節氣門",
   "节气门"
  ]
 },
 {
  "key": "co",
  "names": [
   "Coolant flush",
   "沖洗冷卻系統及更換冷卻液",
   "冲洗冷却系统并更换冷却液"
  ],
  "what": [
   "Coolant absorbs heat from the engine and carries it to the radiator. Air passing through the radiator takes that heat away.",
   "冷卻液吸收引擎熱量，再帶到散熱器，讓流過散熱器的空氣帶走熱量。",
   "冷却液吸收发动机热量，再带到散热器，让流过散热器的空气带走热量。"
  ],
  "why": [
   "Coolant’s corrosion protection fades with use. The service interval or signs of contamination can indicate when to renew it.",
   "冷卻液的防鏽能力會逐漸下降，可按保養週期或有否受污染決定更換時間。",
   "冷却液的防锈能力会逐渐下降，可按保养周期或有无污染决定更换时间。"
  ],
  "benefit": [
   "Flushing out old fluid and refilling with the correct coolant restores corrosion and freeze protection.",
   "沖走舊液並加入符合規格的冷卻液，有助恢復防鏽及防凍能力。",
   "冲洗旧液并加入符合规格的冷却液，有助于恢复防锈和防冻能力。"
  ],
  "wait": [
   "Depleted coolant can allow corrosion. Severe buildup can restrict circulation and contribute to overheating.",
   "冷卻液失效可能引致鏽蝕。嚴重積垢會阻礙循環，增加引擎過熱的風險。",
   "冷却液失效可能引起锈蚀。严重积垢会阻碍循环，增加发动机过热的风险。"
  ],
  "short": "Coolant flush",
  "tags": [
   [
    "Heat from engine",
    "引擎熱量",
    "发动机热量"
   ],
   [
    "Cooled fluid",
    "冷卻後的液體",
    "冷却后的液体"
   ]
  ],
  "cut": [
   "flush",
   "更換冷卻液",
   "更换冷却液"
  ]
 },
 {
  "key": "lb",
  "names": [
   "Light bulb replacement",
   "更換車燈燈泡",
   "更换车灯灯泡"
  ],
  "what": [
   "A bulb creates light inside a lamp. The reflector and lens direct it onto the road or make a signal visible to others.",
   "燈泡在燈具內發光，反射面和燈罩會引導光線照亮路面或讓別人看見行車訊號。",
   "灯泡在灯具内发光，反射面和灯罩引导光线照亮路面或让别人看见行车信号。"
  ],
  "why": [
   "A dim, flickering or failed light needs a check. Some LED lights use a sealed assembly. The estimate specifies the part involved.",
   "車燈變暗、閃爍或不亮時需要檢查。部分 LED 車燈採用密封式總成，實際更換零件以報價單為準。",
   "车灯变暗、闪烁或不亮时需要检查。部分 LED 车灯使用密封式总成，实际更换零件以报价单为准。"
  ],
  "benefit": [
   "Replacing the failed part restores the intended light or signal.",
   "換上正常的零件，能恢復該車燈的照明或訊號功能。",
   "更换失效的零件，能恢复该车灯的照明或信号功能。"
  ],
  "wait": [
   "A failed exterior light can make it harder to see the road or for others to notice your vehicle’s movements.",
   "車外燈光失效可能影響視野，也可能令其他人較難察覺車輛動向。",
   "车外灯光失效可能影响视野，也可能让其他人较难察觉车辆动向。"
  ],
  "short": "Light bulbs",
  "tags": [
   [
    "Bulb",
    "燈泡",
    "灯泡"
   ],
   [
    "Reflector",
    "反射面",
    "反射面"
   ]
  ],
  "cut": [
   "replacement",
   "車燈燈泡",
   "车灯灯泡"
  ]
 },
 {
  "key": "ef",
  "names": [
   "Engine air filter replacement",
   "更換引擎空氣濾芯",
   "更换发动机空气滤芯"
  ],
  "what": [
   "Air passes through folded filter material before entering the engine. The folds create more space to trap dirt.",
   "空氣先通過摺疊式濾芯才進入引擎。摺層增加過濾面積，有助隔走塵土。",
   "空气先通过折叠式滤芯才进入发动机。折层增加过滤面积，有助于拦截灰尘。"
  ],
  "why": [
   "The filter fills up faster on dusty roads. Its condition and the service schedule help determine when to replace it.",
   "經常行駛多塵路段，濾芯較快積滿灰塵。可按濾芯狀況及保養週期決定更換時間。",
   "经常在多尘路段行驶，滤芯会更快积满灰尘。可根据滤芯状况和保养周期决定更换时间。"
  ],
  "benefit": [
   "A new filter keeps dust out while letting air reach the engine more freely.",
   "新濾芯能阻隔塵土，讓空氣更順暢地進入引擎。",
   "新滤芯能阻挡灰尘，让空气更顺畅地进入发动机。"
  ],
  "wait": [
   "A heavily clogged filter can limit airflow and reduce power when you accelerate.",
   "濾芯嚴重堵塞會限制進氣量，加速時動力可能下降。",
   "滤芯严重堵塞会限制进气量，加速时动力可能下降。"
  ],
  "short": "Engine air filter",
  "tags": [
   [
    "Pleated filter",
    "摺疊式濾芯",
    "折叠式滤芯"
   ],
   [
    "To the engine",
    "送往引擎",
    "送往发动机"
   ]
  ],
  "cut": [
   "replacement",
   "引擎空氣濾芯",
   "发动机空气滤芯"
  ]
 },
 {
  "key": "fb",
  "names": [
   "Front brake service",
   "前輪煞車保養",
   "前轮制动保养"
  ],
  "what": [
   "At the front wheels, the caliper squeezes two brake pads against a spinning disc. Friction slows the wheel.",
   "前輪煞車卡鉗把兩塊煞車皮夾向轉動中的煞車碟，靠摩擦力令車輪減速。",
   "前轮制动卡钳把两块刹车片压向转动的刹车盘，靠摩擦力使车轮减速。"
  ],
  "why": [
   "The front and rear brakes wear at different rates. The front pad thickness, disc condition and caliper movement guide the work on this axle.",
   "前後輪的磨損速度不同。技師會根據前輪煞車皮厚度、煞車碟狀況和卡鉗活動情況建議所需工序。",
   "前后轮的磨损速度不同。技师会根据前轮刹车片厚度、刹车盘状况和卡钳活动情况建议所需项目。"
  ],
  "benefit": [
   "Servicing the front brakes helps the pads apply and release evenly. See your estimate for any pads or discs included.",
   "保養前輪煞車有助煞車皮均勻夾緊和鬆開。是否包括更換煞車皮或煞車碟，請參閱報價單。",
   "保养前轮制动器有助于刹车片均匀夹紧和松开。是否包括更换刹车片或刹车盘，请查看报价单。"
  ],
  "wait": [
   "If the pads wear through, the metal backing can score the disc and reduce braking performance.",
   "如果煞車皮磨盡，金屬底板會刮花煞車碟，煞車效能可能下降。",
   "如果刹车片磨尽，金属背板会划伤刹车盘，制动效果可能下降。"
  ],
  "short": "Front brakes",
  "tags": [
   [
    "Brake disc",
    "煞車碟",
    "刹车盘"
   ],
   [
    "Pads clamp",
    "煞車皮夾緊",
    "刹车片夹紧"
   ]
  ],
  "cut": [
   "brake service",
   "煞車保養",
   "制动保养"
  ]
 },
 {
  "key": "rb",
  "names": [
   "Rear brake service",
   "後輪煞車保養",
   "后轮制动保养"
  ],
  "what": [
   "At the rear wheels, the caliper squeezes two brake pads against a spinning disc. Friction slows the wheel.",
   "後輪煞車卡鉗把兩塊煞車皮夾向轉動中的煞車碟，靠摩擦力令車輪減速。",
   "后轮制动卡钳把两块刹车片压向转动的刹车盘，靠摩擦力使车轮减速。"
  ],
  "why": [
   "The front and rear brakes wear at different rates. The rear pad thickness, disc condition and caliper movement guide the work on this axle.",
   "前後輪的磨損速度不同。技師會根據後輪煞車皮厚度、煞車碟狀況和卡鉗活動情況建議所需工序。",
   "前后轮的磨损速度不同。技师会根据后轮刹车片厚度、刹车盘状况和卡钳活动情况建议所需项目。"
  ],
  "benefit": [
   "Servicing the rear brakes helps the pads apply and release evenly. See your estimate for any pads or discs included.",
   "保養後輪煞車有助煞車皮均勻夾緊和鬆開。是否包括更換煞車皮或煞車碟，請參閱報價單。",
   "保养后轮制动器有助于刹车片均匀夹紧和松开。是否包括更换刹车片或刹车盘，请查看报价单。"
  ],
  "wait": [
   "If the pads wear through, the metal backing can score the disc and reduce braking performance.",
   "如果煞車皮磨盡，金屬底板會刮花煞車碟，煞車效能可能下降。",
   "如果刹车片磨尽，金属背板会划伤刹车盘，制动效果可能下降。"
  ],
  "short": "Rear brakes",
  "tags": [
   [
    "Brake disc",
    "煞車碟",
    "刹车盘"
   ],
   [
    "Pads clamp",
    "煞車皮夾緊",
    "刹车片夹紧"
   ]
  ],
  "cut": [
   "brake service",
   "煞車保養",
   "制动保养"
  ]
 }
];
function encodeGuide(d){
 const lng="ETS"[d.lang],model=d.model||"XX",year=d.year||"";
 if(!lng||!d.items.size||d.items.has("bt")&&d.items.has("db")||model!=="XX"&&!Object.hasOwn(models,model))return "";
 if(year&&(!/^20[0-9]{2}$/.test(year)||model==="XX"))return "";
 const prefix="2"+lng+(year?year.slice(2):"XX")+model;
 const list=order.filter(k=>d.items.has(k));
 if(list.length!==d.items.size||list.some(k=>!Object.hasOwn(labels.reasons,d.items.get(k))))return "";
 return "#"+prefix+list.map(k=>codes[k]+d.items.get(k)).join("")+list.length;
}

function decodeGuide(hash){
 if(!/^#2[ETS](?:XX|\d{2})[A-Z0-9]{2}(?:[A-Z][kti]?){1,17}(?:[1-9]|1[0-7])$/.test(hash))return null;
 const lang="ETS".indexOf(hash[2]),year=hash.slice(3,5),model=hash.slice(5,7),items=new Map();
 const tokens=hash.slice(7).match(/[A-Z][kti]?/g);
 for(const token of tokens){
   const id=order.find(k=>codes[k]===token[0]);
   if(!id||items.has(id))return null;
   items.set(id,token.slice(1));
 }
 const d={lang,year:year==="XX"?"":"20"+year,model:model==="XX"?"":model,items};
 return encodeGuide(d)===hash?d:null;
}

function vehicle(d){return [d.year,models[d.model]].filter(Boolean).join(" ")}

function vehicleHeading(d,lang){
 const value=vehicle(d);
 return value?["Your ","您的 ","您的 "][lang]+value:"";
}
