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
 "X5": "MX-5 RF",
 "AS": "Mazda3 Sport",
 "S3": "Mazdaspeed3",
 "S6": "Mazdaspeed6",
 "PV": "MPV",
 "BS": "B-Series"
};
// One directory for the advisor and customer screens. Link order stays independent.
const serviceSections=[
 {"labels":["A/C & cabin air","冷氣與車廂空氣","空调与车内空气","에어컨 및 실내 공기"],"keys":["ac","acr","cf"]},
 {"labels":["Battery & electrical","電池與電器","蓄电池与电气系统","배터리 및 전기 장치"],"keys":["al","ba","bc","kf","st"]},
 {"labels":["Brakes","煞車系統","刹车系统","브레이크"],"keys":["bs","fm","rm","fr","rr","bf"]},
 {"labels":["Cooling system","冷卻系統","冷却系统","냉각 계통"],"keys":["co","rad"]},
 {"labels":["Driveline","傳動系統","传动系统","동력 전달 장치"],"keys":["fd","rd","at","mt","ax","bo","cj"]},
 {"labels":["Engine","引擎","发动机","엔진"],"keys":["db","bt","oc","of","sp"]},
 {"labels":["Intake & emissions","進氣與排放","进气与排放","흡기 및 배출가스"],"keys":["ef","ma","me","tb"]},
 {"labels":["Lights & wipers","車燈與雨刷","车灯与雨刮","등화 장치 및 와이퍼"],"keys":["lb","wi"]},
 {"labels":["Suspension & steering","懸掛與轉向","悬架与转向","서스펜션 및 조향"],"keys":["sh","lc","uc","bj","sl","te","psf"]},
 {"labels":["Tires & wheels","輪胎與車輪","轮胎与车轮","타이어 및 휠"],"keys":["ti","tr","ro","wb","wa","vs","be","wh","bulge","sidewall"]}
];
const codes = {
 al:"zA",
 st:"zS",
 kf:"zK",
 bc:"zC",
 oc:"zO",
 wb:"zB",
 wa:"zW",
 sh:"zH",
 vs:"zI",
 be:"zE",
 ro:"zR",
 wi:"zV",
 at:"zT",
 mt:"zM",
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
 "me": "X",
 "ac": "Q",
 "of": "O",
 "ba": "V",
 "fm": "G",
 "rm": "J",
 "fr": "N",
 "rr": "Y",
 "bs": "U"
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
 "me",
 "ac",
 "of",
 "ba",
 "fm",
 "rm",
 "fr",
 "rr",
 "bs",
 "al", "st", "kf", "bc", "oc", "wb", "wa", "ro", "wi", "at", "mt", "sh", "vs", "be"
];
const serviceAlternatives=[["at","mt"],["db","bt"],["fb","fm","fr"],["rb","rm","rr"],["bs","fb"],["bs","rb"]];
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
  "When it’s worth doing",
  "何時值得做",
  "什么时候值得做"
 ],
 "benefit": [
  "How the service helps",
  "這項保養的好處",
  "这项保养的好处"
 ],
 "wait": [
  "What can happen if you wait",
  "延後處理可能有甚麼影響",
  "推迟处理可能有什么影响"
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
   "維修中心建議里數",
   "维修店建议里程"
  ],
  "t": [
   "Shop time interval",
   "維修中心建議週期",
   "维修店建议周期"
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
   "Your advisor based this recommendation on the shop’s mileage interval. ",
   "顧問是根據維修中心建議的行車里數提出這項保養建議。",
   "顾问根据维修店建议的行驶里程提出这项保养建议。"
  ],
  "t": [
   "Your advisor based this recommendation on the time since the last service. ",
   "顧問是根據距離上次保養的時間提出這項建議。",
   "顾问根据距离上次保养的时间提出了这项建议。"
  ],
  "i": [
   "Your advisor flagged this item based on an inspection. ",
   "顧問根據檢查結果提出這項建議。",
   "顾问根据检查结果提出了这项建议。"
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
   "The cabin filter sits in the path of the air you and your passengers breathe. Its folds trap road dust, pollen and other particles before air reaches the vents.",
   "你和乘客呼吸的車內空氣會經過冷氣隔塵網。摺疊的濾材能在空氣吹到出風口前，隔走路面灰塵、花粉和其他微粒。",
   "空调滤芯位于车内送风通道中。空气从出风口吹向您和乘客前，折叠的滤材会拦截道路灰尘、花粉和其他颗粒。"
  ],
  "why": [
   "Dust and pollen collect deep in the folds long before you feel a drop in airflow. The replacement schedule and a look between the folds help tell when it’s time. A damp, torn or heavily clogged filter can need attention sooner.",
   "在你察覺風量減弱前，灰塵和花粉已能積在濾芯摺縫深處。保養週期和摺縫內的實際情況有助判斷何時該換。若濾芯受潮、破損或嚴重堵塞，便可能需要提早處理。",
   "在你察觉风量减弱之前，灰尘和花粉就可能积在滤芯褶皱深处。保养周期和褶皱里的实际状况有助于判断何时该换。若滤芯受潮、破损或严重堵塞，可能需要提前处理。"
  ],
  "benefit": [
   "A fresh filter that fits snugly helps keep dust and pollen out of the cabin. If the old one was clogged, more air can reach the windshield to clear fog on a rainy morning.",
   "新濾網裝得貼合，能減少進入車廂的灰塵和花粉。如果舊濾網已經堵塞，更換後吹向擋風玻璃的風量會增加，雨天早上除霧也會快一點。",
   "新滤芯安装严密，有助于减少进入车内的灰尘和花粉。如果旧滤芯已经堵塞，更换后吹向挡风玻璃的风量会增加，下雨天早上除雾也会更快。"
  ],
  "wait": [
   "The more debris the filter collects, the harder it can be to clear the glass. Damp debris can also support mould. If a new filter gets wet again, the technician needs to find where the water is coming from.",
   "濾網積聚的雜物越多，玻璃上的霧氣就越難吹散。潮濕的雜物還可能滋生霉菌。若換了新濾網又再受潮，就要請技師查明水從哪裏滲入。",
   "滤芯积攒的杂物越多，玻璃上的雾气就越难吹散。潮湿的杂物还可能滋生霉菌。如果新滤芯又受潮了，就需要请技师查明水从哪里进入。"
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
   "In a turn, your outside front wheel travels farther than the inside wheel. The differential lets them turn at different speeds. A thin film of oil protects the gear teeth and bearings under load.",
   "轉彎時，外側前輪走的路較長。前差速器讓左右車輪以不同速度轉動，靠一層薄薄的油膜保護受力的齒輪和軸承。",
   "转弯时，外侧前轮走的路更长。前差速器让左右车轮以不同速度转动，靠一层薄薄的油膜保护受力的齿轮和轴承。"
  ],
  "why": [
   "Check whether the front differential has its own oil and when your manual calls for a change. Water in the oil is a reason to act sooner. Heat can change how the oil flows, and normal wear leaves tiny metal particles behind.",
   "先確認前差速器是否獨立用油，再查看車主手冊列明的換油時機。若發現油中有水，就要提早處理。高溫會影響油的流動性，齒輪正常磨損亦會留下細小金屬屑。",
   "先确认前差速器是否单独用油，再查看车主手册规定的换油时机。如果发现油中有水，就要提前处理。高温会影响油的流动性，齿轮正常磨损也会留下细小的金属屑。"
  ],
  "benefit": [
   "A magnetic drain plug, if fitted, catches some steel dust. A little grey paste can be normal, but larger chips need investigation. Draining the oil carries away particles the magnet misses. Refilling with the specified oil restores the protective film on gears and bearings.",
   "部分車款的磁性放油螺絲能吸住一些鐵屑。少量灰色油泥可以是正常現象，較大的金屬碎片則要查明來源。放走舊油可帶走磁石吸不到的雜質。加回指定規格的油，有助在齒輪和軸承表面重新形成保護油膜。",
   "部分车型的磁性放油螺塞能吸住一些铁屑。少量灰色油泥可能是正常现象，较大的金属碎片则要查明来源。排出旧油可以带走磁铁吸不到的杂质。加注规定规格的油，有助于在齿轮和轴承表面重新形成保护油膜。"
  ],
  "wait": [
   "Low oil or gritty debris can permanently scratch the gears and bearings. A top-up won’t fix a leak, and fresh oil can’t smooth out damaged metal. Severe wear can mean an expensive rebuild or replacement of the front differential.",
   "油量不足或油中有硬粒，都可能在齒輪和軸承留下永久刮痕。漏油要找出漏點並修好，單靠補油無法解決。金屬表面一旦受損，換油亦無法修復。磨損嚴重時，可能要花大筆費用翻修或更換整個前差速器。",
   "油量不足或油中有硬颗粒，都可能在齿轮和轴承上留下永久划痕。漏油需要找到漏点并修好，单靠补油解决不了问题。金属表面一旦受损，换油也无法修复。严重磨损时，可能要花一大笔钱大修或更换整个前差速器。"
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
   "The rear differential sends power to both rear wheels while letting them turn at different speeds. The large ring gear picks up oil as it turns and carries it to moving parts.",
   "後差速器把動力傳到兩個後輪，讓它們以不同速度轉動。大齒圈轉動時帶起油液，潤滑內部零件。",
   "后差速器把动力传到两个后轮，让它们以不同速度转动。大齿圈转动时带起油液，润滑内部零件。"
  ],
  "why": [
   "Follow the rear differential schedule for your driving conditions. If the unit went underwater, check the manual’s instructions right away. Water can get past the seals or vent and contaminate the oil, even if the vehicle still drives normally.",
   "按你的用車情況，查看車主手冊列明的後差速器換油時機。如果後差速器曾經浸水，應立即查閱手冊的處理指引。即使行車感覺正常，水亦可能已經從油封或通氣孔滲入，污染齒輪油。",
   "根据用车情况，查看车主手册规定的后差速器换油时机。如果后差速器曾被水淹没，应立即查看手册的处理要求。即使车辆开起来正常，水也可能已经从油封或通气孔渗入，污染齿轮油。"
  ],
  "benefit": [
   "The rear differential has its own oil. Changing the front oil leaves the rear untouched. A magnetic plug, if fitted, can collect some steel dust from normal wear, but it can’t remove water. Draining and refilling with the correct oil removes contaminants and restores lubrication.",
   "後差速器獨立用油，換前差速器油時不會一併換掉。磁性放油螺絲能吸住正常磨損產生的部分鐵屑，卻無法除去水分。放走舊油再加回指定規格的油，有助帶走雜質和恢復潤滑。",
   "后差速器单独用油，换前差速器油时不会一起更换。磁性放油螺塞能吸住正常磨损产生的部分铁屑，却无法去除水分。排出旧油再加注规定规格的油，有助于带走杂质并恢复润滑。"
  ],
  "wait": [
   "Water can corrode gears and bearings, leaving tiny pits in the metal. Have a new whine or rumble from the rear checked promptly. Topping up won’t stop a leak or repair pitted gears. Severe damage may require a costly rebuild or a new rear differential.",
   "水分可令齒輪和軸承腐蝕，表面出現細小凹坑。車尾若開始傳出嗡嗡聲或隆隆聲，應盡快檢查。補油無法解決漏油問題，亦不能修復凹坑。嚴重時可能要花大筆費用翻修或更換整個後差速器。",
   "水分可使齿轮和轴承腐蚀，表面出现细小凹坑。如果车尾开始传来嗡嗡声或隆隆声，应尽快检查。补油无法解决漏油问题，也不能修复凹坑。严重时可能需要花一大笔钱大修或更换整个后差速器。"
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
   "Follow the gold spray. With port injection, fuel passes over the intake valve on its way into the cylinder. Direct injection puts the fuel right inside the cylinder. That precision can improve fuel economy, but the spray misses the back of the valve. Some engines use both systems.",
   "看看金色的油霧。進氣道噴射的汽油先流過進氣門，再進入汽缸。缸內直噴把汽油直接噴入汽缸，精準控制噴油有助節省燃油，但沖洗不到進氣門背面。有些引擎會同時採用兩種噴射系統。",
   "看看金色的油雾。进气道喷射的汽油先流过进气门，再进入气缸。缸内直喷把汽油直接喷入气缸，精确控制喷油有助于节省燃油，但冲洗不到进气门背面。有些发动机会同时采用两种喷射系统。"
  ],
  "why": [
   "Each intake valve is a small door that lets air into the engine. Oily vapours can bake onto its back. Thick deposits can narrow the opening or keep the valve from closing tightly. A technician can use a small camera to look for buildup and compare what they see with the engine tests.",
   "進氣門像一道小門，讓空氣進入引擎。油氣在氣門背面受熱，久而久之會形成積碳。積碳太厚會收窄進氣通道，甚至令氣門關不緊。技師可用內窺鏡查看積碳，再配合引擎測試結果判斷。",
   "进气门就像一扇小门，让空气进入发动机。油气在气门背面受热，久而久之会形成积碳。积碳过厚会使进气通道变窄，甚至让气门关不严。技师可以用内窥镜查看积碳，再结合发动机测试结果判断。"
  ],
  "benefit": [
   "If deposits are restricting airflow, cleaning the valve backs can restore airflow and smooth out a rough idle. The method matters. On a direct-injection-only engine, a fuel-tank additive goes through the injector below the valve. Cleaning the valve backs requires reaching them from the intake side.",
   "若積碳阻礙進氣，清潔氣門背面可改善進氣，令怠速更平穩。關鍵在於清潔位置。純直噴引擎的油缸添加劑會經氣門下方的噴油嘴進入汽缸。要清除氣門背面的積碳，清潔程序必須從進氣側接觸到該處。",
   "如果积碳阻碍进气，清洗气门背面可改善进气，让怠速更平稳。关键在于清洗位置。纯直喷发动机的油箱添加剂会经过气门下方的喷油嘴进入气缸。要清除气门背面的积碳，需要从进气侧接触到该部位。"
  ],
  "wait": [
   "Heavy buildup can make a valve stick and the engine misfire repeatedly. Stubborn deposits may require removing the intake manifold to clean the valves by hand or with special tools. That extra labour can raise the repair cost.",
   "積碳太厚可能令氣門卡住，引擎反覆失火。遇上頑固積碳，技師或要拆下進氣歧管，再用人手或專用工具清潔氣門。工序增加，維修費也可能更高。",
   "积碳过厚可能卡住气门，导致发动机反复缺火。遇到顽固积碳，技师可能需要拆下进气歧管，再用手工或专用工具清理气门。多出的工时可能让维修费用增加。"
  ],
  "short": "Major emissions",
  "tags": [
   [
    "Intake valve",
    "進氣門",
    "进气门"
   ],
   [
    "Fuel injector",
    "噴油嘴",
    "喷油嘴"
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
   "A spark jumps a tiny gap at the tip of each plug to ignite the air and fuel in the cylinder. This happens thousands of times a minute as you drive.",
   "火花塞尖端的火花跳過微小間隙，點燃汽缸裏的混合氣。行車時，引擎每分鐘會點火數千次。",
   "火花塞尖端的火花跳过微小间隙，点燃气缸内的混合气。行驶中，发动机每分钟会点火数千次。"
  ],
  "why": [
   "Follow your engine’s replacement schedule, or replace plugs sooner if inspection confirms wear. As the metal tips wear down, the spark has a wider gap to cross and needs more voltage. You might feel a misfire accelerating uphill even if the engine idles smoothly.",
   "按你的引擎型號查閱更換週期。若檢查確認火花塞已磨損，便要提早更換。電極磨損後，間隙變闊，點火需要更高電壓。引擎在怠速時可能運作正常，上斜加速時卻會失火，令車身頓挫。",
   "请按发动机型号查看更换周期。如果检查确认火花塞已磨损，就应提前更换。电极磨损后，间隙变宽，点火需要更高的电压。发动机怠速时可能运转平稳，上坡加速时却会缺火，导致车辆顿挫。"
  ],
  "benefit": [
   "Cleaning can remove deposits, but it can’t replace metal worn off the tips. New plugs of the correct type and gap help the engine fire reliably under load. If the engine is already misfiring, testing helps identify whether the plugs or another part are responsible.",
   "清潔可以除去積碳，卻無法補回電極磨走的金屬。換上型號和間隙合適的火花塞，有助引擎在上斜等高負荷情況下穩定點火。若引擎已出現失火，應先檢測，找出問題在火花塞還是其他零件。",
   "清洁可以去除积碳，却无法补回电极磨掉的金属。换上型号和间隙合适的火花塞，有助于发动机在上坡等高负荷情况下稳定点火。如果发动机已经出现缺火，应先检测，确认问题出在火花塞还是其他部件。"
  ],
  "wait": [
   "If the check engine light flashes, ease off the accelerator, pull over safely and get help. A persistent misfire can send unburned fuel into the exhaust. The extra heat can damage the catalytic converter, which is expensive to replace.",
   "如果引擎故障燈閃爍，請鬆開油門，在安全位置停車求助。引擎持續失火，未燃燒的汽油可能進入排氣系統，令催化轉換器過熱受損，更換費用可以很高。",
   "如果发动机故障灯闪烁，请松开油门，在安全地点停车求助。发动机持续缺火，未燃烧的汽油可能进入排气系统，导致三元催化器过热损坏，更换费用较高。"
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
   "Brake fluid carries pressure from the pedal to the brakes at each wheel. You rely on that pressure every time you stop.",
   "煞車油將腳踏的壓力傳送到各車輪的煞車系統。每次停車都要靠這股壓力。",
   "制动液把踩下刹车踏板时的压力传到每个车轮的制动器。每次停车都需要这股压力。"
  ],
  "why": [
   "Most brake fluids absorb moisture over time. That lowers the temperature at which they boil, even if your brakes feel normal around town. A change makes sense when the manufacturer’s interval arrives or a suitable test shows the boiling point is too low.",
   "大部分煞車油會逐漸吸收水分，令沸點下降。平日在市區駕駛，煞車時未必感覺到分別。到了車廠指定的更換期，或檢測顯示煞車油沸點過低，就應換油。",
   "大多数制动液会逐渐吸收水分，导致沸点下降。平时在市区开车，刹车时可能感觉不到变化。到了厂家规定的更换周期，或检测显示制动液沸点过低，就应更换。"
  ],
  "benefit": [
   "Topping up the reservoir leaves old fluid in the brake lines. Replacing it throughout the system with the specified fluid helps prevent boiling when you brake repeatedly on a long downhill drive. Fresh additives also help protect metal parts from corrosion.",
   "只在油壺補油，煞車油管內仍然是舊油。全套系統換上指定規格的新油，有助減低落長斜時反覆煞車令油液沸騰的機會。新油的添加劑亦有助防止金屬零件腐蝕。",
   "只往储液壶里补充制动液，刹车管路里仍然是旧液。把整个系统的制动液换成符合规格的新液，可以降低长下坡时反复刹车导致制动液沸腾的风险。新液中的添加剂也有助于防止金属部件腐蚀。"
  ],
  "wait": [
   "If the pedal feels soft, braking weakens or the fluid is below minimum, stop safely and arrange a tow. Boiling fluid forms vapour bubbles that compress under pressure, so less force reaches the brakes. A leak or other fault needs immediate inspection.",
   "若煞車腳踏變軟、制動力下降，或油位低於下限，請在安全位置停車並安排拖車。煞車油沸騰時會產生氣泡，踩下腳踏時氣泡受壓縮小，傳到煞車系統的力度就會減弱。亦要立即檢查有否漏油或其他故障。",
   "如果刹车踏板发软、制动力减弱或液位低于下限，请在安全地点停车并安排拖车。制动液沸腾会产生气泡，踩下踏板时气泡受压缩小，传到车轮制动器的力量就会减弱。还要立即检查是否有泄漏或其他故障。"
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
   "The drive belt turns engine accessories. The tensioner keeps the belt pressed against the pulleys as engine speed and electrical loads change.",
   "傳動皮帶帶動引擎的附屬設備。引擎轉速和用電負荷改變時，張緊器會保持適當張力，讓皮帶緊貼皮帶輪。",
   "传动皮带带动发动机的附件。发动机转速和用电负荷变化时，张紧器保持适当的张力，让皮带紧贴带轮。"
  ],
  "why": [
   "Belt rubber ages even when your car sits. A worn belt alone doesn’t mean the tensioner needs replacing. If the belt bounces or runs off-centre, the technician checks for a weak spring, a sticking tensioner arm or a rough pulley bearing. Replace both when both show wear.",
   "即使車輛停放不用，皮帶橡膠仍會老化。皮帶磨損，未必代表張緊器也要換。若皮帶跳動或走偏，技師會檢查張緊器的彈簧是否乏力、張緊臂有否卡住，以及皮帶輪軸承轉動是否順暢。兩者都有磨損才一併更換。",
   "即使车辆停放不用，皮带橡胶仍会老化。皮带磨损不代表张紧器也要换。如果皮带跳动或跑偏，技师会检查张紧器弹簧是否无力、张紧臂是否卡滞，以及带轮轴承转动是否顺畅。两者都有磨损时才一起更换。"
  ],
  "benefit": [
   "Even a new belt can slip if a weak tensioner lets it go slack as the engine speeds up. Replacing both worn parts helps the belt stay centred and grip the pulleys as the load changes. That protects the new belt from early edge wear.",
   "引擎加速時，若張緊器乏力令皮帶鬆弛，即使新皮帶也會打滑。一併更換兩個磨損的零件，有助皮帶在負荷改變時仍能保持在正確位置並抓緊皮帶輪，減少新皮帶邊緣過早磨損。",
   "发动机加速时，如果张紧器无力导致皮带松弛，即使新皮带也会打滑。一起更换两个磨损的零件，有助于皮带在负荷变化时仍能保持在正确位置并抓紧带轮，减少新皮带边缘过早磨损。"
  ],
  "wait": [
   "A slipping belt heats up and can shred or come off. If it drives the alternator, charging stops and the engine may stall. If it drives the water pump, the engine can overheat. If the charging or temperature warning comes on, pull over safely and get help.",
   "皮帶打滑會生熱，可能撕裂或脫落。若這條皮帶帶動發電機，充電便會中斷，引擎也可能熄火。若它帶動水泵，引擎可能過熱。若充電或水溫警示燈亮起，請在安全地點靠邊停車並求助。",
   "皮带打滑会发热，可能撕裂或脱落。如果这条皮带带动发电机，充电就会中断，发动机也可能熄火。如果它带动水泵，发动机可能过热。如果充电或水温警告灯亮起，请安全靠边停车并求助。"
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
   "The grooves on the accessory belt grip the pulleys to drive equipment such as the alternator or air conditioning compressor. The exact equipment depends on the engine.",
   "附件皮帶的坑紋咬合皮帶輪，帶動發電機或冷氣壓縮機等設備。實際帶動哪些設備視乎引擎設計。",
   "附件皮带的沟槽与带轮咬合，带动发电机或空调压缩机等设备。实际带动哪些设备取决于发动机设计。"
  ],
  "why": [
   "Belt rubber ages even when your car sits, and heat speeds up the process. Frayed edges, deep cracks or missing chunks can justify replacement at low mileage. The raised strips that grip the pulleys can also wear smooth without cracking. The technician checks the tensioner and pulleys too.",
   "即使車輛停放不用，皮帶橡膠仍會老化，高溫更會加快這個過程。即使行車里數少，若皮帶邊緣起毛、有深裂紋或缺角，也可能需要更換。緊貼皮帶輪的凸紋即使沒有龜裂，也可能已磨平。技師亦會檢查張緊器和皮帶輪。",
   "即使车辆停放不用，皮带橡胶仍会老化，高温还会加快这个过程。即使行驶里程少，皮带边缘起毛、出现深裂纹或缺损，也可能需要更换。紧贴带轮的凸筋即使没有开裂，也可能已经磨平。技师还会检查张紧器和带轮。"
  ],
  "benefit": [
   "Tightening a worn belt can’t replace the rubber it has lost. A new belt grips the pulleys so the accessories keep turning under load. If the tensioner holds steady and the pulleys run smoothly and straight, you can keep those parts and replace just the belt.",
   "把舊皮帶拉緊，也補不回磨掉的橡膠。新皮帶能抓緊皮帶輪，負荷增加時仍可帶動附屬設備。若張緊器能保持適當張力，皮帶輪轉動順暢又沒有走偏，便可保留這些零件，只需更換皮帶。",
   "把旧皮带拉紧也补不回磨掉的橡胶。新皮带能抓紧带轮，负荷增加时仍能带动附件。如果张紧器能保持适当的张力，带轮转动顺畅又没有跑偏，就可以保留这些零件，只更换皮带。"
  ],
  "wait": [
   "If the belt breaks, anything it drives stops turning. Without the alternator, the car may stall once the battery runs down. Without the water pump, the engine can overheat. If a charging or overheating warning appears, pull over safely and get help.",
   "皮帶一旦斷裂，由它帶動的設備便會停止運作。若發電機停轉，電池耗盡後車輛可能熄火。若水泵停轉，引擎可能過熱。若出現充電或過熱警示，請在安全地點靠邊停車並求助。",
   "皮带一旦断裂，由它带动的设备就会停止运转。如果发电机停转，电池耗尽后车辆可能熄火。如果水泵停转，发动机可能过热。若出现充电或过热警告，请安全靠边停车并求助。"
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
   "The grooves in your tires give rainwater a way out so the rubber can stay in contact with the road. That matters every time you steer or brake in the wet.",
   "輪胎的坑紋能排走雨水，讓橡膠保持接觸路面。雨天轉向和煞車都要靠這份抓地力。",
   "轮胎花纹沟能排走雨水，让橡胶保持与路面接触。雨天转向和刹车都需要这种抓地力。"
  ],
  "why": [
   "Check across the whole tread. The inner edge can wear smooth while the centre still looks good. A tire needs replacing if the tread is level with a wear bar or there’s a deep cut, bulge or exposed cord. A patch can’t rebuild damaged layers.",
   "胎面中央看似正常，內側卻可能已磨平，所以要沿胎面由內至外量度坑紋深度。若胎面已磨至與磨耗指示條齊平，或有深切口、鼓包或簾線外露，便要換胎。補胎無法修復受損的內部結構。",
   "胎面中间看着正常，内侧却可能已经磨平，所以要从内到外测量整个胎面的花纹深度。如果胎面已磨到与磨损标记齐平，或有深切口、鼓包或帘线外露，就需要换胎。补胎无法修复受损的内部结构。"
  ],
  "benefit": [
   "The grooves on a suitable new tire move water out from under the tread, helping you steer and stop in the rain. If one edge wore out first, correcting the cause, such as poor wheel alignment, helps the new tire wear evenly.",
   "合適的新胎能透過坑紋排走積水，有助雨天轉向和煞車。如果其中一側磨損得特別快，找出並處理車輪定位不準等原因，有助新胎均勻磨耗。",
   "合适的新胎能通过花纹沟排走积水，有助于雨天转向和刹车。如果一侧磨损特别快，找出并解决车轮定位不准等问题，有助于新胎均匀磨损。"
  ],
  "wait": [
   "Don’t drive on a tire with a bulge, exposed cords or a deep cut. Arrange roadside help. A damaged tire can fail suddenly. Even without visible damage, shallow tread makes it easier to slide on standing water and can increase stopping distance in the rain. If you feel a sudden thump or strong vibration, stop safely and have the tire checked before continuing.",
   "輪胎如有鼓包、簾線外露或深切口，切勿繼續行駛，請安排道路救援。受損輪胎可能突然失效。即使表面沒有明顯損傷，坑紋太淺也會令車輛在積水路面較易打滑，雨天煞車距離亦可能變長。若突然感到撞擊或強烈震動，請安全停車，檢查輪胎後才繼續行駛。",
   "轮胎如有鼓包、帘线外露或深切口，请勿继续行驶，应联系道路救援。受损轮胎可能突然失效。即使表面没有明显损伤，花纹过浅也会让车辆在积水路面更容易打滑，还可能延长雨天刹车距离。若突然感到撞击或强烈振动，请安全停车，检查轮胎后再继续行驶。"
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
   "A small nail can leave a slow leak. Every turn of an underinflated tire flexes its sidewall more than intended, building heat inside.",
   "一枚小鐵釘就可能令輪胎慢慢漏氣。胎壓不足時，每轉一圈胎側都會過度彎曲，令內部積熱。",
   "一枚小钉子就可能让轮胎慢慢漏气。胎压不足时，每转一圈胎侧都会过度弯曲，让内部积热。"
  ],
  "why": [
   "A technician must remove the tire from the wheel to inspect it inside. The puncture must be no wider than 6 mm and entirely within the repairable tread. Shoulder or sidewall damage, internal damage or overlap with an earlier repair rules it out. Tire makers may set stricter limits.",
   "技師要先把輪胎從輪圈拆下，檢查內部。穿孔直徑不能超過 6 毫米，整條孔道都要在胎面可修補範圍內。若傷及胎肩或胎側、內部有暗傷，或與舊補片重疊，便不能修補。輪胎廠方的限制可能更嚴格。",
   "技师需要先把轮胎从轮辋上拆下，检查内部。穿孔直径不能超过 6 毫米，整个孔道都要在胎面可修补范围内。如果伤及胎肩或胎侧、内部有损伤，或与原来的补片重叠，就不能修补。轮胎厂家的限制可能更严格。"
  ],
  "benefit": [
   "For a repairable puncture, a rubber stem fills the hole to help keep water out, and a patch inside seals the tire so it holds air. A plug pushed in from outside leaves the inner liner unsealed. A proper repair can save the tire.",
   "如果適合修補，技師會用膠柱填滿穿孔，減少水分滲入，再用胎內補片封好氣密層，防止漏氣。單從外面塞入膠條無法封好氣密層。妥善修補有機會省下換胎費用。",
   "如果可以修补，技师会用胶柱填满穿孔，减少水分渗入，再用内补片密封气密层，防止漏气。只从外面塞入胶条无法密封气密层。正确修补有机会省下换胎费用。"
  ],
  "wait": [
   "If the tire goes flat, pull over safely and arrange help. Driving on low pressure can damage the tire from the inside before you see anything wrong. A small leak that could have been repaired can turn into a sudden failure and a tire replacement.",
   "如輪胎已完全漏氣，請在安全地點靠邊停車並召喚救援。胎壓不足時繼續行駛，輪胎外表未見異樣，內部可能已經受損。原本可以修補的小孔，最後可能令輪胎突然失效，整條胎都要更換。",
   "如果轮胎已经没气，请安全靠边停车并联系救援。胎压不足时继续行驶，轮胎外表还看不出异常，内部可能已经受损。原本可以修补的小孔，最后可能导致轮胎突然失效，整条轮胎都要更换。"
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
   "The mass airflow sensor (MAF) measures incoming air. On a gasoline engine, a low reading can make the computer inject too little fuel at first. An oxygen sensor in the exhaust can then tell it to add fuel back. A high reading can do the opposite.",
   "空氣流量感應器（MAF）量度進入引擎的空氣量。汽油引擎的讀數若偏低，電腦起初可能噴油不足。排氣管內的氧氣感應器偵測到後，電腦便可增加噴油量來調整。若讀數偏高，情況則可能相反。",
   "空气流量传感器（MAF）测量进入发动机的空气量。汽油发动机的读数若偏低，电脑起初可能喷油不足。排气管内的氧传感器检测到后，电脑便可增加喷油量来调整。如果读数偏高，情况则可能相反。"
  ],
  "why": [
   "Dust or oil on the sensor can throw off its readings. A technician can compare the readings at idle and under acceleration with what your engine should show. An air leak or a wiring fault can look similar, so a fault code alone isn’t enough.",
   "感應器沾上灰塵或油污，讀數可能會失準。技師會比較引擎在怠速和加速時的讀數是否符合規格。進氣系統漏氣或線路故障也可能有類似情況，單靠故障碼未能確定原因。",
   "传感器沾上灰尘或油污，读数可能会失准。技师会对照标准值，检查发动机怠速和加速时的读数。进气系统漏气或线路故障也可能出现类似情况，单靠故障码无法确定原因。"
  ],
  "benefit": [
   "If dirt is causing the error and the manufacturer allows cleaning, removing it can bring fuel use back toward normal. Comparing readings before and after the service shows whether cleaning worked and may save you the cost of a new sensor.",
   "若污垢令讀數失準，而車廠容許清潔，清除污垢有助油耗回復正常。比較清潔前後的讀數，可確認清潔有否奏效，也可能省下更換感應器的費用。",
   "如果污垢导致读数失准，且厂家允许清洗，清除污垢有助于油耗恢复正常。比较清洗前后的读数，可以确认清洗是否有效，也可能省下更换传感器的费用。"
  ],
  "wait": [
   "If the computer can’t fully correct the mixture and the engine burns too much fuel, you pay for that extra fuel at every fill-up. Too little fuel can make the car hesitate when you accelerate. Cleaning a sensor that already reads correctly is unlikely to save fuel.",
   "若電腦未能完全修正混合比例，引擎持續噴油過多，每次入油便要多花錢。若噴油不足，加速時可能遲疑。讀數本來就準確的感應器，清潔後通常不會更慳油。",
   "如果电脑无法完全修正混合比例，发动机持续喷油过多，每次加油就要多花钱。喷油不足时，加速可能迟缓。传感器读数本来就准确的话，清洗后通常不会更省油。"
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
   "A small plate inside the throttle body pivots to control airflow into the engine. At idle it sits almost closed, leaving only a narrow gap for air.",
   "節氣門內的閥片會轉動，控制進入引擎的空氣量。引擎怠速時閥片幾乎關上，只留一道窄縫讓空氣通過。",
   "节气门内的阀片通过转动控制发动机的进气量。发动机怠速时阀片几乎关闭，只留一道窄缝让空气通过。"
  ],
  "why": [
   "A ring of oily dirt can build up where the plate meets the wall. At a red light, even a thin layer can block much of the tiny air gap. When you accelerate, the gap opens wide and the engine may feel fine. The technician checks for buildup and rules out other causes such as an air leak or a faulty sensor.",
   "油污可以積聚在閥片邊緣及內壁。等紅燈時，薄薄一層積垢也能堵住大半道進氣縫。加速時閥片開得較大，引擎又可能回復正常。技師會檢查積垢，並排除進氣漏氣或感應器故障等其他原因。",
   "油污会积聚在阀片边缘和内壁上。等红灯时，薄薄一层积垢也能堵住大半条进气缝。加速时阀片开得较大，发动机又可能恢复正常。技师会检查积垢，并排除进气漏气或传感器故障等其他原因。"
  ],
  "benefit": [
   "If deposits are restricting airflow, cleaning the rim and inside wall can steady the idle and smooth out the first touch of the accelerator. The technician follows the factory procedure, resets the learned idle setting if required and checks how the engine runs afterwards. That can spare you the cost of replacing a working throttle body.",
   "若積垢妨礙進氣，清潔閥片邊緣和內壁可令怠速較平穩，輕踩油門時反應更順暢。技師會按原廠程序操作，需要時讓電腦重新學習怠速設定，再確認引擎運作。這樣有機會省下更換正常節氣門的費用。",
   "若积垢妨碍进气，清洁阀片边缘和内壁能让怠速更平稳，轻踩油门时反应更顺畅。技师会按厂家程序操作，必要时让电脑重新学习怠速设定，再确认发动机运转情况。这样有机会省下更换正常节气门的费用。"
  ],
  "wait": [
   "A restricted opening can leave the engine struggling to stay running as you slow down, especially with the air conditioning on. A stall in traffic can leave you needing a tow. If it stalls or the accelerator stops responding normally, pull over safely and call for help. Cleaning won’t repair a failed motor or sensor.",
   "進氣不足時，引擎在減速停車時可能難以維持運轉，開冷氣時尤其明顯。在車流中熄火可能需要拖車。若引擎自行熄火或油門反應異常，請安全靠邊停車求助。清潔無法修復故障的馬達或感應器。",
   "进气不足时，发动机在减速停车时可能难以维持运转，开空调时尤其明显。在车流中熄火可能需要拖车。若发动机自行熄火或油门反应异常，请安全靠边停车求助。清洁无法修复损坏的电机或传感器。"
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
   "Coolant service",
   "更換冷卻液",
   "更换冷却液"
  ],
  "what": [
   "Coolant carries heat from the engine to the radiator. It also contains additives that protect metal passages, the radiator and the water pump from corrosion.",
   "冷卻液把引擎的熱力帶到水箱散走，當中的添加劑亦有助防止金屬管道、水箱和水泵腐蝕。",
   "冷却液把发动机的热量带到散热器，里面的添加剂还有助于防止金属管道、散热器和水泵腐蚀。"
  ],
  "why": [
   "Coolant can lose its corrosion protection with age even when the reservoir looks full. Follow your vehicle’s replacement schedule. If the level keeps dropping or the coolant looks oily, have the cause checked first. Contamination may call for a flush after repairs.",
   "即使副水箱的液位正常，冷卻液的防鏽能力亦會隨時間減弱。應按車廠保養表更換。若液位持續下降或冷卻液表面有油漬，要先查明原因。若系統受到污染，修妥後可能還要沖洗。",
   "即使储液壶里的液位正常，冷却液的防腐能力也会随时间减弱。应按车辆保养手册更换。如果液位持续下降或冷却液表面有油迹，应先查明原因。系统受污染时，修好后可能还需要冲洗。"
  ],
  "benefit": [
   "A top-up raises the level but leaves most of the old coolant in circulation. Draining and refilling with the right type and concentration renews freeze and corrosion protection. This helps the radiator shed heat and protects the water pump.",
   "補充冷卻液可以提高液位，但大部分舊液仍在系統內循環。排走舊液，再加入規格及濃度合適的冷卻液，可恢復防凍和防鏽能力，有助水箱散熱及保護水泵。",
   "补充冷却液可以提高液位，但大部分旧液仍在系统内循环。排出旧液，再加入规格和浓度合适的冷却液，可以恢复防冻和防腐能力，有助于散热器散热并保护水泵。"
  ],
  "wait": [
   "If your engine overheats, pull over safely and get help. Never open a hot cooling system. Rust and debris can clog narrow passages or damage the water pump seal. If coolant leaks out or stops circulating, overheating can cause serious engine damage.",
   "若引擎過熱，請在安全位置停車求助。冷卻系統仍然高溫時，切勿打開水箱蓋或副水箱蓋。鏽屑可能堵塞狹窄的水道，亦可能損壞水泵的密封圈。冷卻液流失或停止循環，可令引擎過熱，造成嚴重損壞。",
   "如果发动机过热，请在安全地点停车求助。冷却系统仍然很热时，切勿打开散热器盖或储液壶盖。锈屑可能堵塞狭窄的水道或损坏水泵密封圈。冷却液流失或停止循环，可能导致发动机过热，造成严重损坏。"
  ],
  "short": "Coolant service",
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
   "service",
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
   "Headlights light the road ahead. Brake lights and turn signals give other drivers advance notice that you’re slowing down or changing direction.",
   "頭燈照亮前路。煞車燈和方向燈讓其他司機及早知道你正減速或準備轉向。",
   "前照灯照亮前方道路。刹车灯和转向灯让其他司机提前知道你正在减速或准备转向。"
  ],
  "why": [
   "You can’t easily see a failed brake light from the driver’s seat. When a lamp stays dark, a technician can check the bulb, socket and power supply. A new bulb helps if the old one burned out. A corroded socket or wiring fault needs a different repair.",
   "坐在駕駛席，很難察覺煞車燈失靈。車燈不亮時，技師可檢查燈泡、燈座和供電。若燈泡燒掉，換上新燈泡便可。若燈座受腐蝕或線路有問題，單換燈泡就無法解決。",
   "坐在驾驶位，很难发现刹车灯失灵。车灯不亮时，技师可以检查灯泡、灯座和供电。如果灯泡烧坏，换上新灯泡就能解决。如果灯座受到腐蚀或线路有故障，单换灯泡就没用。"
  ],
  "benefit": [
   "Replacing a burnt-out bulb with the specified type restores the light and can save you the cost of a whole lamp. Some sealed LED lamps have no separate bulb and need a complete unit. A final check confirms the light works when it should.",
   "換上符合規格的燈泡，便可恢復照明，省下更換整組車燈的費用。部分密封式 LED 車燈沒有獨立燈泡，需要整組更換。完工後再測試，便能確認車燈在需要時正常亮起。",
   "换上符合规格的灯泡就能恢复照明，省下更换整个灯组的费用。部分密封式 LED 车灯没有独立灯泡，需要更换整个灯组。完工后再测试，就能确认车灯在需要时正常亮起。"
  ],
  "wait": [
   "A failed headlight can make a pedestrian at the edge of the road harder to see at night. A brake light or turn signal that stays dark gives other drivers less warning, especially in heavy rain. Have the fault fixed before driving in poor visibility.",
   "頭燈失靈，夜間就較難看見路旁的行人。煞車燈或方向燈不亮，其他司機也少了反應時間，大雨時尤其明顯。請先修好車燈，才在能見度低的環境下駕駛。",
   "前照灯失灵，夜间就更难看清路边的行人。刹车灯或转向灯不亮，其他司机也少了反应时间，大雨天尤其明显。请先修好车灯，再在能见度低的环境下驾驶。"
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
   "The engine draws in air every time it burns fuel. This filter traps grit before it reaches the engine. A separate cabin filter cleans the air coming through the vents.",
   "引擎燃燒燃油時需要吸入空氣。這個濾芯負責隔走沙塵，保護引擎。車廂出風口的空氣則由另一個冷氣隔塵網過濾。",
   "发动机燃烧燃油时需要吸入空气。这个滤芯负责拦截沙尘，保护发动机。车内出风口的空气则由另一个空调滤芯过滤。"
  ],
  "why": [
   "Follow your vehicle’s replacement schedule, with earlier checks if you drive on dusty roads. A filter packed with grit can restrict airflow. A tear or a damaged seal creates a different problem by letting dirt slip around the filter.",
   "請按車廠的保養時間表更換引擎空氣濾芯。經常走多塵的路段，就要提早檢查。積滿沙塵的濾芯會阻礙進氣。濾材撕裂或密封邊破損，沙塵則可直接進入引擎。",
   "请按车辆保养手册更换发动机空气滤芯。经常走灰尘多的路段，就要提前检查。积满沙尘的滤芯会阻碍进气。如果滤材破裂或密封边损坏，沙尘就能绕过滤芯进入发动机。"
  ],
  "benefit": [
   "Replacing a clogged filter can help the engine pull more strongly as you merge onto a highway. A snug seal around the new filter helps keep abrasive grit out of the engine.",
   "換走堵塞的濾芯，有助恢復加速時的動力，駛入高速公路時尤其容易感受到。新濾芯的邊緣裝得貼合，還能阻隔會磨損引擎的沙粒。",
   "换掉堵塞的滤芯，有助于恢复加速时的动力，驶入高速公路时尤其容易感受到。新滤芯边缘密封严实，还能挡住会磨损发动机的沙粒。"
  ],
  "wait": [
   "You may notice the loss of power most on hills, when the engine needs more air. If grit gets past a damaged filter, it can wear the surfaces inside the cylinders each time the pistons move.",
   "上斜時引擎需要更多空氣，進氣受阻會令車輛更吃力。若沙粒穿過破損的濾芯進入汽缸，活塞來回移動時便可能磨損汽缸內壁。",
   "上坡时发动机需要更多空气，进气受阻会让车辆更吃力。如果沙粒穿过破损的滤芯进入气缸，活塞来回运动时就可能磨损气缸内壁。"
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
   "When you brake, weight shifts toward the front wheels. The front pads squeeze spinning discs and turn much of the car’s motion into heat.",
   "煞車時車身重心向前移，前輪負荷增加。前煞車皮夾緊轉動中的煞車碟，把車輛的動能轉化為熱力。",
   "刹车时前轮负荷增加。前刹车片夹紧旋转的刹车盘，把车辆的大部分动能转化为热量。"
  ],
  "why": [
   "An inner pad can wear faster than the outer pad you see through the wheel. The thinnest pad, disc thickness and caliper movement help determine what’s needed.",
   "從輪圈外看到的煞車皮可能仍然很厚，內側那塊卻已磨薄。要檢查最薄一塊的厚度、碟厚及卡鉗活動情況，才能判斷需要做哪些工序。",
   "从轮毂外面看到的刹车片可能还很厚，内侧却已经磨薄。需要检查最薄一片的厚度、刹车盘厚度和卡钳活动情况，才能判断需要哪些项目。"
  ],
  "benefit": [
   "Servicing sticking hardware helps the pads release evenly. Replacing worn pads in time can protect a usable disc.",
   "保養卡滯的配件有助煞車皮均勻鬆開。及時更換磨薄的煞車皮，也有助保住仍可使用的煞車碟。",
   "保养卡滞的部件有助于刹车片均匀松开。及时更换磨薄的刹车片，也有助于保护仍可使用的刹车盘。"
  ],
  "wait": [
   "Once the friction material wears through, the metal backing can grind into the disc. Braking can weaken and the bill may grow to include discs or calipers. If you hear grinding or braking feels weak, stop safely and arrange assistance.",
   "摩擦材料磨光後，金屬底板會直接磨刮煞車碟，制動力可能下降，還可能要額外更換煞車碟或卡鉗。若聽到金屬磨擦聲或制動力減弱，請安全停車並求助。",
   "摩擦材料磨光后，金属背板会直接刮磨刹车盘，制动力可能下降，还可能需要额外更换刹车盘或卡钳。如果听到金属磨擦声或制动力减弱，请安全停车并寻求帮助。"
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
   "The rear brakes share the work of slowing your car. After you release the pedal, the pads need to ease away so the discs can turn freely.",
   "後煞車分擔減速的工作。鬆開腳踏後，煞車皮要能鬆開，煞車碟才可自由轉動。",
   "后刹车分担减速的工作。松开踏板后，刹车片需要松开，刹车盘才能自由转动。"
  ],
  "why": [
   "Corrosion or a sticking caliper slide can leave one rear pad rubbing while you drive. An inner pad may be nearly worn out while the outer pad still looks good.",
   "鏽蝕或卡鉗滑銷卡滯，可能令其中一塊後煞車皮在行車時一直磨着煞車碟。外側看似完好，內側卻可能快磨光。",
   "锈蚀或卡钳导向销卡滞，可能让一块后刹车片在行驶时一直摩擦刹车盘。外侧看着完好，内侧却可能快磨光了。"
  ],
  "benefit": [
   "Cleaning and lubricating serviceable slide hardware can restore free movement. If a caliper has seized or a pad is worn out, those parts need separate attention.",
   "清潔並潤滑仍可使用的滑銷等配件，有助恢復正常活動。若卡鉗已卡死或煞車皮已磨光，則要另行維修或更換。",
   "清洁并润滑仍可使用的导向销等部件，有助于恢复正常活动。如果卡钳已卡死或刹车片已磨光，则需另行维修或更换。"
  ],
  "wait": [
   "A dragging brake generates heat even with your foot off the pedal. It can ruin a pad and disc early, turning a maintenance visit into a bigger repair. Grinding, smoke or reduced braking calls for a safe stop and assistance.",
   "拖煞會令你即使沒有踩煞車，煞車系統也持續發熱。煞車皮和煞車碟可能提早損壞，增加維修費。若有金屬磨擦聲、冒煙或制動力下降，請安全停車並求助。",
   "刹车拖滞会让制动器在松开踏板后仍持续发热。刹车片和刹车盘可能提前损坏，增加维修费。若有金属摩擦声、冒烟或制动力下降，请安全停车并求助。"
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
 },
 {
  "key": "ac",
  "names": [
   "Climate control service",
   "冷氣系統清潔保養",
   "空调系统清洁保养"
  ],
  "short": "Climate control",
  "aliases": ["A/C evaporator cleaning","AC evaporator cleaning","Evaporator cleaning","A/C cleaning","AC cleaning","冷氣蒸發器清潔","空调蒸发器清洁","冷氣系統清潔","空调系统清洁","에어컨 증발기 세척","에어컨 세척","증발기 세척"],
  "keywords": "hvac aircon air conditioning mould musty odour smell coil evaporator clean",
  "cut": [
   "control service",
   "清潔保養",
   "清洁保养"
  ],
  "tags": [
   [
    "Evaporator fins",
    "蒸發器散熱片",
    "蒸发器翅片"
   ],
   [
    "Air to the vents",
    "送往風口的空氣",
    "送往出风口的空气"
   ]
  ],
  "what": [
   "This service includes A/C evaporator cleaning. The evaporator is the cold coil behind your dashboard. As air passes through its fins, it cools down and moisture collects on the coil, much like water on a cold glass.",
   "這項保養包括清潔冷氣蒸發器。儀錶板後面的蒸發器為空氣降溫。空氣經過冰冷的散熱片時，水分會凝結在表面，就像冰飲杯上的水珠。",
   "这项保养包括清洁空调蒸发器。仪表台后面的蒸发器为空气降温。空气经过冰冷的翅片时，水分会凝结在表面，就像冰饮杯上的水珠。"
  ],
  "why": [
   "Damp dust on the coil can support bacteria and mould even while the air still feels cold. A technician checks the filter, drain and coil to find where moisture or debris is collecting. A new filter can’t remove buildup already on the coil.",
   "即使冷氣仍然夠凍，蒸發器上的潮濕灰塵也可能滋生細菌和霉菌。技師會檢查濾芯、排水管和蒸發器，找出積水或藏污的位置。換濾芯無法清走蒸發器上已有的積垢。",
   "即使空调制冷正常，蒸发器上的潮湿灰尘也可能滋生细菌和霉菌。技师会检查滤芯、排水管和蒸发器，找出积水或藏污的位置。换滤芯无法清除蒸发器上已有的积垢。"
  ],
  "benefit": [
   "If the smell comes from the coil, cleaning its fins with a product made for that surface can reduce the odour at its source. Clearing a blocked drain lets the water escape instead of collecting behind the dashboard.",
   "如果氣味來自蒸發器，技師可用合適的清潔劑清洗散熱片，從源頭減少異味。若排水管堵塞，疏通後冷凝水就能排走，避免積在儀錶板後面。",
   "如果气味来自蒸发器，技师可用合适的清洁剂清洗翅片，从源头减少异味。如果排水管堵塞，疏通后冷凝水就能排出去，避免积在仪表台后面。"
  ],
  "wait": [
   "As long as moisture and dirt remain, the smell can keep coming back. A wet carpet can point to a drainage problem or a leak. If the air blows warm, the A/C system needs a separate check.",
   "只要濕氣和污垢還在，霉味就可能反覆出現。若車廂地氈濕了，要檢查排水管或滲水位置。若冷氣吹暖風，則要另外檢查冷氣系統的製冷功能。",
   "只要湿气和污垢还在，霉味就可能反复出现。如果车内地毯湿了，需要排查排水不畅或漏水的问题。如果空调吹暖风，还要另外检查空调的制冷功能。"
  ]
 },
 {
  "key": "of",
  "names": [
   "Engine Oil Flush",
   "引擎機油系統清洗",
   "发动机油路清洗"
  ],
  "aliases": ["HOF","Hot Oil Flush","Hot engine oil flush","Hot oil service","熱機油清洗","热机油清洗","열간 오일 플러싱"],
  "short": "Oil flush",
  "cut": [
   "Oil Flush",
   "清洗",
   "清洗"
  ],
  "tags": [
   [
    "Oil feed holes",
    "供油孔",
    "供油孔"
   ],
   [
    "Sludge buildup",
    "積聚的油泥",
    "堆积的油泥"
   ]
  ],
  "what": [
   "Oil flows through channels called oil galleries. Small feed holes carry it to bearings, where a thin film of oil keeps moving metal surfaces apart.",
   "機油沿着引擎內的油道流動，再經細小的供油孔送到軸承。薄薄一層油膜把活動的金屬表面分隔開，減少磨損。",
   "机油沿着发动机内的油道流动，再经细小的供油孔送到轴承。一层薄薄的油膜将运动中的金属表面隔开，减少磨损。"
  ],
  "why": [
   "Draining the oil carries away dirt suspended in it. Replacing the filter removes the particles it caught. Sticky deposits can still cling to the passage walls and narrow the openings.",
   "放走舊機油時，懸浮在油中的雜質會一併排出。更換濾芯也會帶走它截留的微粒，但黏在油道內壁的油泥仍可能留下來，令供油孔變窄。",
   "排放旧机油时，悬浮在油中的杂质会随之排出。更换机滤也会带走滤芯截留的颗粒，但附着在油道内壁的油泥仍可能留下，使供油孔变窄。"
  ],
  "benefit": [
   "In the example shown, a cleaner circulates with warm oil before the oil and filter change. It may loosen soft deposits so they drain with the old oil. For routine care, follow the service schedule. Only consider a flush if the manufacturer allows it for your engine.",
   "圖中示範的做法是在更換機油和濾芯前，讓清潔劑隨溫熱的機油循環。部分較軟的油泥可能會鬆脫，隨舊油排出。日常保養請依照原廠保養表，只有車廠容許這款引擎使用這種清洗方法時才考慮清洗。",
   "图中示例是在更换机油和机滤前，让清洗剂随温热的机油循环。部分较软的油泥可能会松动，随旧油排出。日常保养请遵循原厂保养表，只有厂家允许这款发动机使用这种清洗方法时才考虑清洗。"
  ],
  "wait": [
   "Heavy sludge or a blocked passage needs diagnosis. A flush may not clear it. Restricted oil flow can damage bearings. If the oil pressure light comes on while driving, pull over safely, switch off the engine and arrange help.",
   "如有大量油泥或油道已堵塞，應先找出原因，清洗未必能疏通。供油不足可損壞軸承。若行車時機油壓力警告燈亮起，請在安全位置停車，關掉引擎並求助。",
   "大量油泥或油道堵塞需要先查明原因，清洗未必能疏通。供油不足可能损坏轴承。如果行驶中机油压力警告灯亮起，请安全靠边停车，关闭发动机并寻求帮助。"
  ]
 },
 {
  "key": "ba",
  "names": [
   "12 V battery replacement",
   "更換 12 V 電池",
   "更换 12 V 蓄电池"
  ],
  "short": "Battery replacement",
  "tags": [
   [
    "12 V battery",
    "12 V 電池",
    "12 V 蓄电池"
   ],
   [
    "Battery tester",
    "電池測試儀",
    "蓄电池测试仪"
   ]
  ],
  "cut": [
   "replacement",
   "12 V 電池",
   "12 V 蓄电池"
  ],
  "what": [
   "The 12 V battery powers the car’s electronics and, in many vehicles, the starter motor. Cold cranking amps (CCA) describe how much current a starting battery can supply in the cold. The number on the battery label is its rating. A shop tester estimates what it can deliver today.",
   "12 V 電池為車內電子系統供電，亦為許多車型的起動摩打提供電力。冷啟動電流（CCA）代表起動電池在低溫下的供電能力。電池標籤列出額定值，測試儀則估算電池現時可提供的電流。",
   "12 V 蓄电池为车内电子系统供电，也为许多车型的起动机提供电力。冷启动电流（CCA）表示启动电池在低温下的供电能力。电池标签列出额定值，测试仪则估算电池目前能提供的电流。"
  ],
  "why": [
   "Compare the tested CCA with the rating on the battery label. A low reading alone can’t tell you whether the battery is worn out. Short trips can leave it undercharged. Check the connections and charging system, then recharge and retest if the tester calls for it.",
   "把實測的冷啟動電流（CCA）跟電池標籤上的額定值比較。單憑讀數偏低，未能判斷電池是否已經老化。經常短途行駛也可能令電池充電不足。先檢查接線和充電系統，如測試儀提示要充電，便應充電後再測試。",
   "把实测的冷启动电流（CCA）与电池标签上的额定值比较。单凭读数偏低，还不能判断电池是否已经老化。经常短途行驶也可能让电池充电不足。先检查接线和充电系统，如果测试仪提示需要充电，应充电后再测试。"
  ],
  "benefit": [
   "If a fully charged battery still fails a starting power test, another boost may get you home but leave you stuck again tomorrow. A replacement that meets your vehicle’s specifications restores the power needed to start, especially on a cold morning.",
   "電池充滿電後，若測試仍顯示起動電力不足，今次借電或許能讓你回家，明天卻可能再次無法起動。換上符合車廠規格的電池，有助恢復起動所需的電力，寒冷的早上尤其重要。",
   "如果电池充满电后测试仍显示启动能力不足，这次搭电也许能让你开回家，明天却可能再次无法启动。换上符合车辆规格的电池，有助于恢复启动所需的电力，寒冷的早晨尤其重要。"
  ],
  "wait": [
   "A weak battery can leave you needing roadside help after your next stop. If the battery warning light comes on while driving, pull over safely and get help. The charging system may have failed. A new battery alone won’t fix that problem.",
   "電池太弱，下次停車後可能無法再起動，要召喚道路救援。若行駛期間電池警示燈亮起，請在安全地點靠邊停車並求助。這可能是充電系統故障，單換電池無法解決。",
   "电池过弱，下次停车后可能无法再次启动，需要道路救援。如果行驶中电池警告灯亮起，请安全靠边停车并求助。这可能是充电系统故障，单换电池无法解决。"
  ]
 }
];
catalog.push(
{"key":"al","names":["Alternator replacement","更換發電機","更换发电机"],"cut":["replacement","發電機","发电机"],"short":"Alternator","tags":[["Drive pulley","皮帶輪","带轮"],["Charging current","充電電流","充电电流"]],"what":["On cars with an alternator, the engine turns a pulley to generate electricity. This powers equipment like headlights and puts energy back into the battery while you drive.","配備發電機的汽車靠引擎帶動皮帶輪發電，供車燈等設備使用，並在行車時為電池充電。","配备发电机的汽车靠发动机带动带轮发电，供车灯等设备使用，并在行驶时为蓄电池充电。"],"why":["A charging test shows whether the alternator can keep up with the lights, fan and other equipment running. A technician also checks the battery, belt and cables because a slipping belt or poor connection can reduce charging too.","技師會在車燈、風扇等設備運作時測試發電機的輸出是否足夠，並檢查電池、皮帶和電纜。皮帶打滑或接觸不良也可能令充電不足。","技师会在车灯、风扇等设备运转时测试发电机的输出是否足够，并检查蓄电池、皮带和电缆。皮带打滑或接触不良也可能导致充电不足。"],"benefit":["Replacing a failed alternator restores charging. A second test under load confirms the car can run its equipment without steadily draining the battery.","更換故障發電機可恢復充電。再做負荷測試，可確認用電設備運作時電池不會持續放電。","更换故障发电机可恢复充电。再做负载测试，可以确认用电设备运转时蓄电池不会持续放电。"],"wait":["Even a new battery will run down if the car can’t recharge it. The engine can stall, leaving you with a tow bill. Repeated deep discharges can also shorten battery life. If the charging warning stays on while driving, pull over safely, switch off and call for help.","車輛無法充電，即使新電池也會耗盡。引擎可能熄火，要付拖車費。反覆深度放電也會縮短電池壽命。若行車時充電警示燈持續亮起，請安全停車、熄匙並求助。","车辆无法充电时，即使新蓄电池也会耗尽。发动机可能熄火，需要支付拖车费。反复深度放电也会缩短蓄电池寿命。若行驶时充电警告灯持续亮起，请安全停车、关闭发动机并求助。"]},
{"key":"st","names":["Starter motor replacement","更換起動馬達","更换起动机"],"cut":["replacement","起動馬達","起动机"],"short":"Starter motor","tags":[["Starter gear","起動齒輪","起动齿轮"],["Engine ring gear","引擎齒圈","发动机齿圈"]],"what":["A small gear slides out of the starter and meshes with a larger ring of teeth. The motor turns the engine until it can run on its own, then the small gear pulls back.","起動時，小齒輪伸出，與大齒圈咬合，馬達便會帶動引擎。引擎自行運轉後，小齒輪退回。","启动时，小齿轮伸出，与大齿圈啮合，电机就会带动发动机。发动机自行运转后，小齿轮退回。"],"why":["A weak battery or corroded cable can keep a good starter from turning the engine. Checking battery power, the start signal and voltage at the motor helps the technician tell which part needs repair.","電池電力不足或電纜腐蝕，都可能令正常的起動馬達無法帶動引擎。技師會檢查電池電力、起動訊號和馬達端電壓，判斷哪個部件需要維修。","蓄电池电量不足或电缆腐蚀，都可能让正常的起动机无法带动发动机。技师会检查蓄电池电量、启动信号和电机端电压，判断哪个部件需要维修。"],"benefit":["If the starter gets power but can’t turn a free-moving engine, replacing it can restore reliable starts. Checking the larger gear for damage helps protect the new starter.","若供電正常、引擎也沒卡死，馬達卻帶不動引擎，更換故障馬達可恢復正常起動。檢查齒圈也有助保護新馬達。","若供电正常、发动机也没卡死，起动机却带不动发动机，更换故障起动机可恢复正常启动。检查齿圈也有助于保护新起动机。"],"wait":["An intermittent fault can leave you stuck after your next stop. If you hear grinding, stop trying to start the car. Repeated attempts can damage the ring gear and turn one repair into two.","馬達時好時壞，下次停車後可能無法起動。若聽到磨齒聲，請停止嘗試。反覆起動可能損壞齒圈，增加維修費。","起动机时好时坏，下次停车后可能无法启动。若听到齿轮摩擦声，请停止尝试。反复启动可能损坏齿圈，增加维修费。"]},
{"key":"kf","names":["Key fob battery replacement","更換遙控車匙電池","更换遥控钥匙电池"],"cut":["battery replacement","車匙電池","钥匙电池"],"short":"Key battery","tags":[["Remote key","遙控車匙","遥控钥匙"],["Coin cell","鈕扣電池","纽扣电池"]],"what":["A small coin battery powers the radio signal from your key to your car. It is separate from the large 12 V battery that powers the car’s electronics.","車匙內的鈕扣電池負責發射無線訊號，與供電給車內電子設備的 12 V 大電池分開。","钥匙内的纽扣电池负责发射无线信号，与为车内电子设备供电的 12 V 蓄电池分开。"],"why":["If the spare works in the same spot, the technician can check the first remote’s battery and contacts. If both keys struggle, interference or the car’s receiver could be involved.","若後備車匙在同一位置運作正常，可先檢查原車匙的電池及接點。兩把都有問題，可能涉及訊號干擾或車上接收器。","如果备用钥匙在同一位置使用正常，可先检查原钥匙的电池和触点。两把都有问题，可能涉及信号干扰或车上接收器。"],"benefit":["A fresh cell of the right type can restore range without replacing the whole remote. The technician tests lock, unlock and key detection and checks the cover closes securely.","合適的新電池可恢復遙控距離，省下更換整把車匙的費用。技師會測試上鎖、解鎖和感應，並確認電池蓋扣好。","合适的新电池可恢复遥控距离，省下更换整把钥匙的费用。技师会测试上锁、解锁和感应，并确认电池盖扣紧。"],"wait":["A dead remote can leave you relying on the backup entry and starting steps in your manual. Keep new and used coin cells away from children. Get emergency medical help immediately if swallowing is suspected.","遙控失效時，可能要按手冊的後備方法開門和起動。新舊鈕扣電池都要遠離兒童。如懷疑吞下電池，請立即求醫。","遥控失效时，可能要按手册的备用方法开门和启动。新旧纽扣电池都要远离儿童。如怀疑误吞，请立即就医。"]},
{"key":"bc","names":["Battery terminal service","電池接線柱保養","蓄电池接线柱保养"],"cut":["terminal service","接線柱保養","接线柱保养"],"short":"Battery terminals","tags":[["Battery post","電池接線柱","电池接线柱"],["Cable clamp","電纜夾","电缆夹"]],"what":["Two clamps connect the battery to the car. Starting the engine takes a lot of current, so even a small patch of corrosion between the metal surfaces can get in the way.","電纜夾把電池接駁到車上。起動引擎需要很大電流，金屬接觸面之間即使只有少量腐蝕，也可能影響供電。","电缆夹把蓄电池连接到车上。启动发动机需要很大的电流，金属接触面之间即使只有少量腐蚀，也可能影响供电。"],"why":["Acid vapour and moisture can react with the metal. The technician checks for wetness, cracks and cable damage, then tests for voltage lost at the connection. Dry crust alone doesn’t prove the case is leaking.","酸霧和水氣可與金屬產生反應。技師會檢查滲液、裂痕及電纜損壞，再測試接點電壓降。乾燥結晶本身不能證明外殼漏液。","酸雾和水汽可与金属发生反应。技师会检查渗液、裂纹和电缆损坏，再测试接点电压降。干燥结晶本身无法证明外壳漏液。"],"benefit":["On an intact battery, cleaning and securing sound clamps can restore a reliable connection. A repeat test can show whether that fixed the starting problem and saved the cost of a battery or cable.","若電池完好，清潔並鎖緊狀況良好的電纜夾可恢復供電。複測可確認問題有否解決，或可省下更換電池或電纜的費用。","如果蓄电池完好，清洁并紧固状态良好的电缆夹可恢复供电。复测能确认问题是否解决，可能省下更换蓄电池或电缆的费用。"],"wait":["Corrosion can spread into the cable and prevent starting. If the case is cracked, swollen or leaking, keep away and call for help. Don’t touch the liquid, charge the battery or jump-start it. Cleaning can’t seal a leak.","腐蝕可蔓延至電纜，令車輛無法起動。若外殼破裂、膨脹或漏液，請遠離並求助。切勿接觸液體、充電或借電起動。清潔無法修補滲漏。","腐蚀可蔓延到电缆，导致车辆无法启动。如果外壳破裂、鼓包或漏液，请远离并求助。不要接触液体、充电或搭电启动。清洁无法修补泄漏。"]},
{"key":"oc","names":["Engine oil and filter change","更換機油及濾芯","更换机油和机滤"],"cut":["filter change","機油及濾芯","机油和机滤"],"short":"Oil & filter","tags":[["Oil filter","機油濾芯","机油滤芯"],["Oil flow","機油流向","机油流向"]],"what":["A thin layer of oil separates moving metal parts. The pump circulates oil through the engine and the filter traps small particles that would otherwise circulate with it.","一層薄薄的機油把活動金屬零件隔開。油泵推動機油在引擎內循環，濾芯則隔走細小雜質。","一层薄薄的机油把活动的金属零件隔开。油泵推动机油在发动机内循环，滤芯则过滤细小杂质。"],"why":["Short trips can leave moisture and fuel in the oil because the engine may not stay warm long enough to drive them off. Follow the oil monitor and the time or distance limits in your manual.","短途行車時，引擎可能未能維持足夠溫度讓水分和燃油蒸發，令它們留在機油內。請按機油提示及手冊的時間或里數上限保養。","短途行驶时，发动机可能无法保持足够的温度让水分和燃油蒸发，导致它们留在机油里。请按机油提示和手册的时间或里程上限保养。"],"benefit":["Fresh oil of the specified grade restores protection. A new filter traps debris without carrying over the dirt in the old one. The technician also verifies the level and checks for leaks.","換上合規機油可恢復保護，新濾芯能繼續過濾雜質。技師也會確認油量是否合適，並檢查有否漏油。","换上符合规格的机油可以恢复保护，新滤芯能继续过滤杂质。技师也会确认油量是否合适，并检查有无漏油。"],"wait":["Oil that no longer protects properly can accelerate bearing and timing component wear. Once metal surfaces are damaged, changing the oil can’t restore them and internal repairs can be costly. A low oil pressure warning is urgent. Pull over safely, shut off the engine immediately and call for help.","機油保護力下降會加快軸承及正時部件磨損。金屬表面一旦受損，換油也無法復原，維修引擎內部的費用可能很高。若機油壓力過低警示亮起，請安全停車、立即熄匙並求助。","机油保护能力下降会加快轴承和正时部件磨损。金属表面一旦受损，换油也无法复原，发动机内部维修费用可能很高。若机油压力过低警告灯亮起，请安全停车、立即关闭发动机并求助。"]},
{"key":"sh","names":["Shock absorber replacement","更換避震器","更换减振器"],"cut":["replacement","避震器","减振器"],"short":"Shocks","tags":[["Piston rod","活塞桿","活塞杆"],["Oil leak","漏油","漏油"]],"what":["Shock absorbers control how quickly the suspension moves. They help the car settle after a bump and keep the tires in contact with the road.","避震器控制懸掛系統伸縮的速度，讓車身駛過凹凸路面後迅速回穩，幫助輪胎保持貼地。","减振器控制悬架伸缩的速度，让车身驶过颠簸路面后迅速恢复平稳，帮助轮胎保持与路面接触。"],"why":["The left and right shocks on the same axle often wear at a similar rate. Replacing the pair helps both sides respond evenly. Your estimate shows which shocks the shop recommends replacing.","同一車軸左右兩支避震器的磨損程度通常相近。成對更換有助兩側反應一致。報價單會列明維修中心建議更換哪些避震器。","同一车轴左右两支减振器的磨损程度通常相近。成对更换有助于两侧反应一致。报价单会列明维修店建议更换哪些减振器。"],"benefit":["Replacing worn shocks reduces repeated bouncing. It also helps the tires follow uneven pavement when you brake or turn.","更換磨損的避震器可減少車身反覆彈跳，煞車或轉彎時也有助輪胎在凹凸路面上保持貼地。","更换磨损的减振器可以减少车身反复弹跳，制动或转弯时也有助于轮胎在颠簸路面上保持与路面接触。"],"wait":["A leaking shock can lose its ability to control bounce. If the car feels unstable or hard to steer, pull over safely and arrange help.","漏油可能令避震器逐漸失去緩衝作用。若車身不穩或難以操控，請在安全地點停車並求助。","漏油可能使减振器逐渐失去控制弹跳的能力。若车身不稳或难以操控，请在安全地点停车并求助。"]},
{"key":"vs","names":["Tire valve stem replacement","更換輪胎氣嘴","更换轮胎气门嘴"],"cut":["replacement","輪胎氣嘴","轮胎气门嘴"],"short":"Valve stems","tags":[["Valve stem","氣嘴","气门嘴"],["Wheel rim","輪圈","轮辋"]],"what":["The valve stem is the small tube you use to add air. A valve core closes the passage, and a seal around the base keeps air from escaping through the wheel.","氣嘴是為輪胎充氣的小管。內部的氣門芯會關閉氣道，底部的密封處則防止空氣從輪圈的孔隙逸出。","气门嘴是给轮胎充气的小管。内部的气门芯会关闭气道，底部的密封处则防止空气从轮辋孔隙逸出。"],"why":["A tire can lose air through a cracked stem, a worn seal or the valve core. Ask which part leaked on each wheel and whether the tire pressure sensor still works.","氣嘴裂開、密封圈老化或氣門芯漏氣，都會令胎壓下降。可請技師指出每個車輪的漏氣位置，並確認胎壓感應器是否仍正常運作。","气门嘴开裂、密封圈老化或气门芯漏气，都会使胎压下降。可以请技师指出每个车轮的漏气位置，并确认胎压传感器是否仍然正常工作。"],"benefit":["The technician fits the correct stem or seal and checks it for leaks. On many wheels the tire pressure sensor can stay in place if it works and the valve can be serviced separately.","技師會裝上合適的氣嘴或密封圈，再檢查是否漏氣。若氣嘴可單獨維修，而且胎壓感應器正常，通常可保留原有感應器。","技师会装上合适的气门嘴或密封圈，再检查是否漏气。如果气门嘴可以单独维修且胎压传感器正常，通常可以保留原来的传感器。"],"wait":["Air can keep escaping even when the tread looks fine. If a tire goes flat or rapidly loses pressure, pull over safely and arrange help.","即使胎紋完好，空氣仍可從氣嘴漏走。如輪胎已扁或胎壓迅速下降，請在安全地點停車並求助。","即使胎纹完好，空气仍可能从气门嘴漏出。如果轮胎已瘪或胎压迅速下降，请在安全地点停车并求助。"]},
{"key":"be","names":["Tire bead resealing","輪胎胎唇重新密封","轮胎胎圈重新密封"],"cut":["resealing","重新密封","重新密封"],"short":"Bead seal","tags":[["Tire bead","胎唇","胎圈"],["Rim seat","輪圈密封面","轮辋胎圈座"]],"what":["The bead is the reinforced edge of the tire. It presses against the wheel rim to hold air in. Corrosion or debris where they meet can leave a tiny gap.","胎唇是輪胎加固的邊緣，緊貼輪圈形成密封。接合面一旦積聚污垢或出現鏽蝕，就可能留下細小縫隙。","胎圈是轮胎加固的边缘，紧贴轮辋形成密封。接合面一旦积聚污垢或出现腐蚀，就可能留下细小缝隙。"],"why":["A leak test can show bubbles along the rim even when the tread has no puncture. The technician removes the tire to inspect the bead and the wheel surface underneath it.","即使胎面沒有穿孔，測漏時仍可能看到輪圈邊緣冒泡。技師會拆下輪胎，檢查胎唇和下方的輪圈密封面。","即使胎面没有穿孔，测漏时仍可能看到轮辋边缘冒泡。技师会拆下轮胎，检查胎圈和下方的轮辋密封面。"],"benefit":["If both surfaces are suitable, the shop cleans the seat, applies bead sealer where approved, remounts the tire and checks that it holds air. A damaged bead or cracked wheel needs a different repair decision.","若兩個接合面均適合重新密封，技師會清潔輪圈密封面，在規格容許下塗上胎唇密封劑，裝回輪胎後再次測漏。胎唇受損或輪圈有裂紋則須另作評估。","如果两个接合面均适合重新密封，技师会清洁胎圈座，在规范允许时涂上胎圈密封剂，装回轮胎后再次测漏。胎圈受损或轮辋开裂则需另行评估。"],"wait":["Adding air temporarily restores pressure but leaves the leak in place. If the tire goes flat or pressure drops quickly, pull over safely and arrange help.","補氣只可暫時恢復胎壓，漏氣問題依然存在。如輪胎已扁或胎壓迅速下降，請在安全地點停車並求助。","补气只能暂时恢复胎压，漏气问题依然存在。如果轮胎已瘪或胎压迅速下降，请在安全地点停车并求助。"]},
{"key":"wb","names":["Wheel balancing","車輪平衡","车轮平衡"],"cut":["balancing","平衡","平衡"],"short":"Wheel balance","tags":[["Heavy spot","偏重位置","偏重位置"],["Balance weight","平衡鉛塊","平衡块"]],"what":["One part of a wheel and tire can weigh a little more than the rest. As the wheel spins faster, that heavy spot pulls harder with each turn.","輪圈與輪胎組合的一側可能稍重。車輪轉得越快，偏重位置每轉一圈產生的拉力便越大。","轮圈和轮胎组合的一侧可能稍重。车轮转得越快，偏重位置每转一圈产生的拉力就越大。"],"why":["A weight may have fallen off or the tire may have worn unevenly. The technician checks for damage first, then spins the wheel on a machine that measures the imbalance.","平衡塊可能脫落，輪胎也可能磨損不均。技師會先檢查有否損壞，再把車輪放上平衡機旋轉量度。","平衡块可能脱落，轮胎也可能磨损不均。技师会先检查是否损坏，再把车轮放在平衡机上旋转测量。"],"benefit":["Small weights placed at measured points can cancel the imbalance. A second spin confirms the correction. This can smooth out the ride and reduce uneven tread wear.","技師按量度結果在指定位置加上小平衡塊，再次旋轉確認平衡。這有助減少震動及胎面不均勻磨損。","技师按测量结果在指定位置加装小平衡块，再次旋转确认平衡。这有助于减少振动和胎面不均匀磨损。"],"wait":["Persistent vibration can contribute to patchy wear and shorten tire life. A bent rim or damaged tire needs separate attention. Adding weights cannot straighten a wheel or make a damaged tire safe. If shaking starts suddenly or feels severe, stop safely and get help before driving further.","持續震動可令輪胎局部磨損，縮短使用壽命。輪圈變形或輪胎損壞須另行處理，加平衡塊無法修復。若突然或劇烈震動，請安全停車求助，切勿勉強行駛。","持续振动可能造成轮胎局部磨损，缩短使用寿命。轮圈变形或轮胎损坏需要另行处理，加装平衡块无法修复。如突然或剧烈振动，请安全停车求助，切勿勉强行驶。"]},
{"key":"wa","names":["Wheel alignment","四輪定位","四轮定位"],"cut":["alignment","定位","定位"],"short":"Alignment","tags":[["Wheel angle","車輪角度","车轮角度"],["Target angle","標準角度","标准角度"]],"what":["Toe is the angle the wheels point inward or outward when viewed from above. Too much toe makes a tire scrub sideways as the car rolls forward.","從上方看，車輪向內或向外的角度稱為前束角。若角度偏差太大，車輛前進時輪胎會橫向磨擦。","从上方看，车轮向内或向外的角度称为前束角。如果角度偏差太大，车辆前进时轮胎会横向摩擦。"],"why":["After shock replacement, the need for alignment depends on the suspension design and the parts disturbed. Ask to see the measured toe and the manufacturer’s limits before approving an adjustment.","更換避震器後，是否需要定位取決於懸掛設計及拆裝過的零件。調整前可請技師展示前束角實測值及原廠容許範圍。","更换减振器后，是否需要定位取决于悬架设计及拆装过的零件。调整前可以请技师展示前束角实测值及原厂允许范围。"],"benefit":["Adjusting the angles that are out of range helps the car track straight and protects the remaining tread. The before and after readings show exactly what changed.","調整超出規格的角度，有助車輛保持直行，保護剩餘胎紋。比較調整前後的數據便知道改變了甚麼。","调整超出规格的角度，有助于车辆保持直行，保护剩余胎纹。比较调整前后的数据就能知道有哪些变化。"],"wait":["A tire can wear through on its inner edge while the outside still looks fine. Alignment can protect a new set, but it can’t put back rubber you’ve already paid for. A sudden change in steering after an impact needs a safety check right away.","胎外側看來正常時，內側可能已磨光。定位可保護新輪胎，但不能補回已磨掉的橡膠，可能要提早換胎。若碰撞後轉向突然異常，請立即安排安全檢查。","轮胎外侧看似正常时，内侧可能已磨光。定位可以保护新轮胎，但不能补回已经磨掉的橡胶，可能需要提前换胎。若碰撞后转向突然异常，请立即安排安全检查。"]},
{"key":"ro","names":["Tire rotation","輪胎換位","轮胎换位"],"cut":["rotation","換位","换位"],"short":"Tire rotation","tags":[["Front position","前輪位置","前轮位置"],["Rear position","後輪位置","后轮位置"]],"what":["The front tires steer and often carry more braking load. Moving compatible tires between approved positions lets them share the wear more evenly over time.","前輪負責轉向，通常也承受較多煞車負荷。按指定方式調換合適的輪胎位置，可令各輪胎磨損較平均。","前轮负责转向，通常也承受更多制动负荷。按规定方式调换合适的轮胎位置，可让各轮胎磨损更均匀。"],"why":["The technician checks the manual, tread depths, tire sizes and direction markings. Some vehicles use different sizes front and rear, so a front-to-back swap may be unsuitable.","技師會核對手冊、胎紋、輪胎尺寸和轉向標記。有些車的前後輪尺寸不同，未必適合前後換位。","技师会核对手册、胎纹、轮胎尺寸和旋转方向标记。有些车的前后轮尺寸不同，可能不适合前后换位。"],"benefit":["Where permitted, rotating on schedule or as wear indicates can help you use more of the tread you paid for. The technician sets each tire to the pressure for its new position.","若車款容許，按保養表或磨損情況換位，有助充分使用胎紋。技師會按各輪胎的新位置調整胎壓。","若车型允许，按保养表或磨损情况换位，有助于充分利用胎纹。技师会按照各轮胎的新位置调整胎压。"],"wait":["One pair may need replacing while the other still has plenty of tread. Wear on just one edge calls for an inspection too. Moving that tire won’t correct an alignment problem.","其中一對可能已要更換，另一對卻仍有很多胎紋。若只有一邊磨損，還要檢查原因，換位不能修正定位問題。","其中一对可能已经需要更换，另一对却仍有很多胎纹。如果仅一侧磨损，还要检查原因，换位不能修正定位问题。"]},
{"key":"wi","names":["Wiper blade replacement","更換雨刷膠條","更换雨刮片"],"cut":["replacement","雨刷膠條","雨刮片"],"short":"Wipers","tags":[["Rubber edge","橡膠邊緣","橡胶边缘"],["Cleared glass","刮淨的玻璃","刮净的玻璃"]],"what":["A narrow rubber edge presses against the windshield and pushes water out of your view. It needs to flex and follow the curve of the glass as the arm moves.","雨刷靠一條橡膠邊緣貼着擋風玻璃，把雨水推開。膠條要有彈性才能隨雨刷臂移動，緊貼玻璃弧面。","雨刮片靠一条橡胶边缘贴着挡风玻璃，把雨水推开。胶条需要有弹性才能随雨刮臂移动，紧贴玻璃弧面。"],"why":["Tree sap or road film can smear even with a good blade. After cleaning the glass and rubber, the technician checks for splits, hardened edges and gaps where the blade no longer touches.","樹液或路面油膜可令完好的雨刷也刮不乾淨。清潔玻璃和膠條後，技師會檢查裂口、硬化及沒有貼緊的位置。","树液或路面油膜可能让完好的雨刮片也刮不干净。清洁玻璃和胶条后，技师会检查裂口、硬化和未贴紧的位置。"],"benefit":["A correctly fitted blade restores even contact. Testing it on wet glass shows whether it clears your line of sight or whether the arm itself needs attention.","換上合適雨刷可恢復均勻接觸。在濕玻璃上試刮，可確認視野是否清晰，以及雨刷臂是否需要維修。","换上合适的雨刮片可恢复均匀接触。在湿玻璃上试刮，可确认视野是否清晰，以及雨刮臂是否需要维修。"],"wait":["A torn blade can expose a hard edge that scratches the glass. Streaks can hide a pedestrian in heavy rain. If you can’t see clearly, stop somewhere safe until visibility is restored.","膠條破裂後露出的硬邊可能刮花玻璃。大雨時水痕會遮擋行人。若看不清前路，請安全停車，視野恢復才繼續。","胶条破裂后露出的硬边可能划伤玻璃。大雨时水痕会挡住行人。如果看不清前路，请安全停车，视野恢复后再继续。"]},
{"key":"at","names":["Automatic transmission fluid change","更換自動波箱油","更换自动变速箱油"],"cut":["fluid change","自動波箱油","自动变速箱油"],"short":"Automatic transmission fluid","tags":[["Clutch plates","離合器片","离合器片"],["Fluid pressure","油壓","油压"]],"what":["Inside a conventional automatic, fluid pressure squeezes a stack of clutch plates together to engage a gear. The same fluid carries away heat and helps the plates grip smoothly as you shift.","傳統自動波箱靠油壓把一組離合器片壓在一起，接合所需的檔位。波箱油同時帶走熱力，讓離合器片在換檔時平順接合。","传统自动变速箱靠油压把一组离合器片压紧，接合所需的挡位。变速箱油同时带走热量，让离合器片在换挡时平顺接合。"],"why":["Heat and repeated shifts gradually change how the fluid protects parts and controls friction. Check your vehicle’s schedule, including any shorter interval for towing. A low level calls for a leak check. Colour alone can’t tell you when to change it.","高溫及反覆換檔會逐漸改變油液的保護及摩擦特性。按車輛保養表決定換油時間，並留意拖車用途有否較短週期。油量偏低須查漏，單靠顏色不能判斷是否要換油。","高温和反复换挡会逐渐改变油液的保护和摩擦特性。按车辆保养表确定换油时间，并注意牵引时是否有更短的周期。液位偏低要查漏，单凭颜色不能判断是否需要换油。"],"benefit":["The technician uses the fluid specified for your exact transmission and sets the level using the factory procedure. That helps protect the clutches and keep shifts smooth. CVTs and dual-clutch units can need different fluids and procedures.","技師會選用這款波箱指定的油液，並按原廠程序校準油量，有助保護離合器和保持換檔順暢。無段變速及雙離合器波箱的用油和工序可能不同。","技师会选用这款变速箱指定的油液，并按厂家程序校准液位，有助于保护离合器，让换挡更平顺。无级和双离合变速箱的用油和操作流程可能不同。"],"wait":["If the clutches slip, extra heat can damage their friction surfaces. Replacing worn internal parts can mean taking the transmission apart. Fresh fluid can’t rebuild them. If the engine races but the car loses drive, stop safely and call for help.","離合器打滑會產生額外熱力，可能損壞摩擦面。更換內部零件可能要拆解波箱，換油無法修復磨損。若引擎轉速突然上升但車輛失去動力，請安全停車求助。","离合器打滑会产生额外热量，可能损伤摩擦面。更换内部零件可能要拆解变速箱，换油无法修复磨损。若发动机转速突然升高但车辆失去动力，请安全停车求助。"]},
{"key":"mt","names":["Manual transmission fluid change","更換手動波箱油","更换手动变速箱油"],"cut":["fluid change","手動波箱油","手动变速箱油"],"short":"Manual transmission fluid","tags":[["Gear teeth","齒輪齒面","齿轮齿面"],["Synchronizer ring","同步環","同步环"]],"what":["As you move the gear lever, a small ring uses friction to match the speed of two spinning parts before they lock together. The fluid must protect the gears and bearings while still letting that ring grip.","你推動波棍時，同步環會利用摩擦力，讓兩個零件的轉速一致才接合。波箱油既要保護齒輪和軸承，也要讓同步環有足夠摩擦力。","你推动挡杆时，同步环会利用摩擦力，让两个零件的转速一致再接合。变速箱油既要保护齿轮和轴承，也要让同步环有足够的摩擦力。"],"why":["Heat and wear can leave the oil less able to protect loaded gear teeth. Use the interval for your gearbox and driving conditions. If the level is low or shifting has changed, check for leaks and clutch problems first.","高溫和磨損會令油液逐漸失去保護受力齒面的能力。要按波箱型號及用車情況決定換油週期。若油量偏低或轉檔感覺有變，先檢查有否漏油及離合器問題。","高温和磨损会让油液逐渐失去保护受力齿面的能力。应按变速箱型号和用车情况确定换油周期。若液位偏低或换挡感觉有变，先检查有无漏油及离合器问题。"],"benefit":["Draining the old oil removes suspended wear particles. Refilling to the correct level with the specified fluid helps protect bearings and can make shifts easier if the old fluid was the cause.","放走舊油能帶走懸浮的磨損微粒。加注指定油液至正確油位有助保護軸承。若換檔不順是舊油引起，換油後有機會改善。","放掉旧油能带走悬浮的磨损颗粒。加注指定油液至正确液位有助于保护轴承。若换挡不顺是旧油引起，换油后有可能改善。"],"wait":["With too little lubrication, gear teeth and bearings can wear and start to whine. Forcing a grinding shift can damage more parts. Once the ring or teeth are worn, fixing the problem may require opening the gearbox.","潤滑不足會令齒輪和軸承磨損及發出嗡鳴。磨齒時強行入檔可能損壞更多零件。一旦同步環或齒面受損，可能要拆開波箱維修。","润滑不足会导致齿轮和轴承磨损并发出嗡鸣。打齿时强行挂挡可能损坏更多零件。一旦同步环或齿面受损，可能需要拆开变速箱维修。"]}
);
// Routine service covers four wheels. Keep the old axle-specific service
// entries for previously sent customer links only.
const serviceSymptoms={
 be:["The tire may lose pressure over a few days even though there is no visible nail or cut in the tread.","胎面上看不到鐵釘或割痕，輪胎仍可能在幾天內慢慢漏氣，需要再次補氣。","胎面上看不到钉子或割痕，轮胎仍可能在几天内慢慢漏气，需要再次补气。"],
 vs:["You may need to add air to the same tire repeatedly, or a low-pressure warning may return soon after inflation.","同一條輪胎可能要經常補氣，或者充氣後不久，胎壓過低的警示又再亮起。","同一条轮胎可能需要经常补气，或者充气后不久，胎压过低的警示又会亮起。"],
 sh:["The car may keep bouncing after a speed bump. A thin film of oil on a shock can be normal. Drips or oil covering most of the shock are signs of a leak.","駛過減速壆後，車身可能仍會上下彈跳。避震器表面有薄薄一層油膜可以是正常現象。如有滴油或大部分表面沾滿油，則可能正在漏油。","驶过减速带后，车身可能仍会上下弹跳。减振器表面有薄薄一层油膜可能是正常现象。如果有滴油或大部分表面沾满油，则可能正在漏油。"],
 al:["The battery light may come on, lights may dim or several warnings may appear at once. If the charging warning stays on while driving, pull over safely, switch off and call for help.","電池燈亮起、車燈變暗，或同時出現多個警示。若行車時充電警示持續亮起，請安全靠邊停車、熄匙求助。","电池灯亮起、车灯变暗，或同时出现多个警告。如果行驶时充电警告持续亮起，请安全靠边停车、熄火求助。"],
 st:["You may hear a click, grinding or nothing at all. If the engine turns at its usual speed but doesn’t start, the starter is already doing its main job.","可能只聽到咔嗒聲、磨齒聲或完全沒反應。若引擎以正常速度轉動卻不能着車，起動馬達已完成主要工作。","可能只听到咔嗒声、齿轮摩擦声或完全没反应。若发动机以正常速度转动却无法启动，起动机已完成主要工作。"],
 kf:["You may need to stand closer or press twice to unlock the doors. A low key battery message can appear, or the car may fail to detect a key in your pocket.","你可能要走近或按兩次才開到車門。儀錶也可能提示車匙電量低，或偵測不到口袋裏的車匙。","你可能要走近或按两次才能解锁。仪表也可能提示钥匙电量低，或检测不到口袋里的钥匙。"],
 bc:["White or blue-green crust may appear around a clamp. The car may click or start slowly. Lights can still work because they draw much less current than the starter.","電纜夾可能有白色或藍綠色結晶，起動慢或只有咔嗒聲。車燈所需電流較小，所以仍可能亮起。","电缆夹可能有白色或蓝绿色结晶，启动缓慢或只有咔嗒声。车灯需要的电流较小，所以仍可能亮起。"],
 oc:["Many cars still sound normal when an oil change is due. A service reminder is different from an oil pressure warning. For low oil pressure, pull over safely, shut off immediately and call for help.","換油到期時引擎可以聽來如常。保養提示和油壓警示不同。若機油壓力不足，請安全停車、立即熄匙並求助。","换油到期时发动机可能听起来正常。保养提示和油压警告不同。若机油压力不足，请安全停车、立即熄火并求助。"],
 wb:["You may feel a buzz in the seat or steering wheel at highway speed even when you aren’t braking. For sudden or severe shaking, stop safely and get help before continuing.","高速行駛時即使沒有煞車，座椅或方向盤也可能震動。若突然出現震動或震動劇烈，請安全停車求助。","高速行驶时即使没有刹车，座椅或方向盘也可能振动。若突然出现振动或振动剧烈，请安全停车求助。"],
 wa:["The steering wheel may sit crooked when you drive straight, the car may drift on level roads or one tire edge may wear quickly. A sudden change after an impact deserves a prompt safety check.","直行時方向盤可能歪斜，車輛在平路偏行，或胎邊特別快磨損。撞擊後若突然出現變化，請盡快安排安全檢查。","直行时方向盘可能歪斜，车辆在平路跑偏，或轮胎一侧磨损特别快。撞击后如果突然出现变化，请尽快安排安全检查。"],
 ro:["Often you feel nothing. Tread measurements at all four wheels can show that one pair is wearing faster long before it looks bald.","通常駕駛時沒有甚麼感覺。量度四條輪胎的胎紋深度，可在磨光之前發現其中一對磨損較快。","通常开车时没有什么感觉。测量四条轮胎的胎纹深度，可以在磨光之前发现其中一对磨损较快。"],
 wi:["A streak keeps coming back in the same place. The blade may skip, chatter or leave a hazy patch that catches headlight glare at night.","同一位置反覆出現水痕，雨刷可能跳動、有異響或留下水霧，令夜間迎面車燈更刺眼。","同一位置反复出现水痕，雨刮片可能跳动、有异响或留下水雾，让夜间迎面车灯更刺眼。"],
 at:["You might feel a jolt as the car changes gears, a shudder at steady speed or a pause after selecting Drive. Those symptoms need diagnosis. A scheduled fluid change can come due before you feel anything.","換檔時可能有衝擊感，定速行車時車身發抖，或掛入 D 檔後要等一會才起步。這些情況需要檢查。即使沒有異常，也可能已到換油期。","换挡时可能有顿挫感，匀速时车身发抖，或挂入 D 挡后要等一会儿才起步。这些现象需要检查。即使没有异常，也可能已到换油时间。"],
 mt:["The lever may feel stiff when cold or catch as you shift into a particular gear. Grinding can also mean the clutch isn’t releasing fully or a part is worn. Avoid forcing the lever.","冷車時可能較難入檔，或每次轉到某一檔都會卡住。出現磨齒聲也可能是離合器未完全分離或零件磨損，切勿強行入檔。","冷车时换挡可能发涩，或每次挂入某一挡都有卡顿。打齿声也可能是离合器没有完全分离或零件磨损，请勿强行挂挡。"],
 ba:["The starter may turn slowly or click, especially after a cold night. The lights can still come on even if the battery lacks the power to start the car.","停了一晚後，尤其天冷時，起動摩打可能轉得很慢，或只聽到咔嗒聲。即使車燈能亮，電池也未必夠力起動引擎。","停了一晚后，尤其天冷时，起动机可能转得很慢，或只能听见咔嗒声。即使车灯能亮，蓄电池也未必有足够的电力启动发动机。"],
 bf:["Old fluid can feel normal until the brakes get hot. If the pedal goes soft or sinks, pull over safely and call for help. Vibration during a stop can come from the discs or other parts and needs a separate check.","舊煞車油在煞車升溫前可能感覺正常。若腳踏變軟或持續下沉，請立即安全停車求助。煞車時的震動可能來自煞車碟或其他部件，需要另行檢查。","旧刹车油在刹车升温前可能感觉正常。如果踏板变软或不断下沉，请立即安全停车求助。刹车时的振动可能来自刹车盘或其他部件，需另行检查。"],
 bs:["The car may pull to one side, vibrate as you slow down or smell hot after a short drive. A sticking brake can also wear out the hidden inner pad without making any noise.","減速時車輛可能偏向一邊或震動，開了不遠便有焦味。煞車卡滯也可能無聲無息地磨薄看不見的內側煞車皮。","减速时车辆可能跑偏或振动，开了不远就有焦味。刹车卡滞也可能在没有异响的情况下磨薄看不见的内侧刹车片。"],
 fm:["You may feel a rhythmic pulse in the pedal or a vibration through the steering wheel during ordinary braking. A quick pulse during an emergency stop can be normal ABS operation. Measurements help tell whether the front discs need work.","平常煞車時，腳踏可能有規律地頂腳，方向盤也可能震動。緊急煞車時快速彈腳則可能是防鎖死系統正常運作。量度後才能判斷前煞車碟是否需要處理。","平时刹车时，踏板可能有规律地顶脚，方向盘也可能振动。紧急刹车时快速弹脚可能是防抱死系统正常工作。测量后才能判断前刹车盘是否需要处理。"],
 rm:["You may notice vibration through the seat or a pulsing pedal as you brake. A quick pulse during an emergency stop can be normal ABS operation. Where you feel a shake alone can’t identify the axle. The technician measures the discs.","煞車時可能感到座椅震動或腳踏有規律地頂腳。緊急煞車時快速彈腳可能是防鎖死系統正常運作。單憑震動位置無法判斷是哪對車輪出問題，技師需要量度煞車碟。","刹车时可能感到座椅振动或踏板有规律地顶脚。紧急刹车时快速弹脚可能是防抱死系统正常工作。仅凭振动位置无法判断是哪对车轮有问题，技师需要测量刹车盘。"],
 cf:["The fan sounds busy but little air comes out. The windows may take longer to clear on damp days, even with the fan turned up.","風扇聲很大，出風卻很弱。潮濕天氣即使開大風量，車窗也可能要更久才能除霧。","风扇声音很大，出风却很弱。潮湿天气即使把风量开大，车窗也可能要更久才能除雾。"],
 ac:["A damp, musty smell may come through the vents for the first few seconds after you switch on the air conditioning. The air can still feel cold.","開冷氣後的頭幾秒，出風口可能帶有潮濕的霉味，即使冷氣仍然夠凍。","打开空调后的头几秒，出风口可能有一股潮湿的霉味，即使制冷仍然正常。"],
 co:["Coolant can age without any warning. A sweet smell, a coloured puddle or a rising temperature gauge may point to a leak or another cooling problem. Stop safely if it overheats.","冷卻液老化未必有徵兆。甜味、車底有色水漬或水溫上升，可能代表漏液或冷卻系統有問題。若引擎過熱，請安全停車。","冷却液老化可能没有征兆。甜味、车底有色水迹或水温升高，可能提示漏液或冷却系统故障。若发动机过热，请安全停车。"],
 fd:["You may hear a whine from the front that changes as you press or lift off the accelerator. Tires and wheel bearings can sound similar. The oil can need attention before any noise starts.","踩下或鬆開油門時，車頭的嗡嗡聲可能隨之改變。輪胎和車輪軸承也可能發出類似聲音。即使未有異響，齒輪油也可能需要保養。","踩下或松开油门时，车头的嗡嗡声可能随之变化。轮胎和车轮轴承也可能发出类似的声音。即使没有异响，齿轮油也可能需要保养。"],
 rd:["A hum or whine from the rear may change when you accelerate or coast. Oil near the rear axle can be a sign of a leak. Water contamination can be silent.","加速或滑行時，車尾的嗡嗡聲可能有變化。後軸附近有油漬可能代表漏油。即使齒輪油入了水，也可能沒有異響。","加速或滑行时，车尾的嗡嗡声可能发生变化。后轴附近的油迹可能表示漏油。齿轮油进水时也可能没有异响。"],
 db:["A brief squeal when you start the car or turn on the A/C can be a slipping belt. A worn belt may also stay quiet, so the rib and edge inspection matters.","起動引擎或開冷氣時短暫的尖叫聲，可能來自皮帶打滑。皮帶磨損也可以沒有聲音，所以要檢查凸紋和邊緣。","启动发动机或打开空调时短暂的尖叫声，可能来自皮带打滑。皮带磨损也可能没有声音，因此要检查皮带的凸棱和边缘。"],
 bt:["You may hear a rattle at idle or a squeal as the engine speeds up. A small leak can show up during an inspection before you hear anything.","怠速時可能聽到咯咯聲，加速時可能有尖叫聲。輕微滲漏可能在出現異響前已被技師發現。","怠速时可能听到咯咯声，加速时可能有尖叫声。轻微渗漏可能在出现异响前就被技师发现。"],
 ef:["A clogged filter can make the engine feel sluggish when you merge or climb a hill. A small tear may let dust through without changing how the car feels.","濾芯堵塞時，上斜或駛入快線加速可能感到無力。細小裂口卻可讓灰塵進入，駕駛時未必察覺。","滤芯堵塞时，上坡或并入快车道加速可能感到无力。小裂口可能让灰尘进入，开车时却未必能察觉。"],
 of:["Sludge can build up without obvious symptoms. Dark oil alone doesn’t mean you need a flush. For routine care, follow the oil and filter schedule in your owner’s manual.","油泥可能靜悄悄地積聚。機油顏色深並不代表需要清洗。日常保養請按車主手冊的週期更換機油及濾芯。","油泥可能在没有明显症状的情况下积聚。机油颜色深并不代表需要清洗。日常保养请按车主手册的周期更换机油和机滤。"],
 lb:["One side may look dim against a wall. A turn signal might blink faster than usual, or the dash may show a lamp warning. A failed rear bulb can go unnoticed from inside.","照向牆壁時，一邊車燈可能較暗。方向燈可能閃得特別快，或儀錶出現車燈警示。在車內很難察覺車尾燈泡燒掉。","照向墙壁时，一侧车灯可能较暗。转向灯可能闪得特别快，仪表也可能出现车灯警告。在车内很难察觉车尾灯泡烧坏。"],
 me:["The engine may shake for a few seconds after a cold start, hesitate or stumble. Worn spark plugs can feel similar, so the symptoms alone can’t confirm carbon buildup.","冷車起動後，引擎可能抖動幾秒，或加速時不順暢。火花塞磨損也會有類似情況，單憑這些徵兆不能確定有積碳。","冷车启动后，发动机可能抖动几秒，或加速时不顺畅。火花塞磨损也会有类似情况，仅凭这些症状不能确定有积碳。"],
 ma:["The car may hesitate when you accelerate, idle unevenly or use more fuel. A check engine light can appear even when you feel little change.","加速時可能反應遲緩、怠速不穩或耗油量增加。有時即使行車感覺如常，引擎故障燈也會亮起。","加速时可能反应迟缓、怠速不稳或油耗增加。有时即使驾驶感觉正常，发动机故障灯也会亮起。"],
 sp:["The engine might take longer to start or feel like it skips a beat under acceleration. The plugs can reach their replacement interval before you notice a change.","起動引擎可能要多轉幾下，加速時也可能突然頓一頓。即使駕駛感覺如常，火花塞也可能已到更換週期。","发动机可能要多转几下才能启动，加速时也可能突然顿挫。即使驾驶感觉正常，火花塞也可能已经到了更换周期。"],
 tb:["As you come to a stop, the engine speed may dip, rise and dip again. You might feel the car shudder even though it runs smoothly at higher speeds.","停車時，引擎轉速可能忽高忽低，車身也會抖動，高速行駛時卻很順暢。","停车时，发动机转速可能忽高忽低，车身也会抖动，高速行驶时却很顺畅。"],
 tr:["One tire may keep losing air after you inflate it, even if it looks round. A pressure warning can be the first clue. A leaking valve or wheel rim can cause the same problem.","輪胎充氣後看起來仍飽滿，胎壓卻一再下降。胎壓警示可能是第一個徵兆。氣嘴或輪圈漏氣也會有相同情況。","轮胎充气后看起来仍饱满，胎压却反复下降。胎压警告可能是第一个征兆。气门嘴或轮辋漏气也会有同样的情况。"],
 ti:["You may feel less grip in rain or a vibration that increases with speed. A sudden thump or strong new vibration calls for a safe stop and a tire inspection before going farther.","雨天抓地力可能變差，或車速愈快震動愈明顯。若突然出現拍打聲或劇烈震動，請安全停車，檢查輪胎後才繼續行駛。","雨天抓地力可能变差，或车速越快振动越明显。如果突然出现拍打声或剧烈振动，请安全停车，检查轮胎后再继续行驶。"]
};
serviceSymptoms.fr=serviceSymptoms.fm;
serviceSymptoms.rr=serviceSymptoms.rm;
serviceSymptoms.fb=serviceSymptoms.rb=serviceSymptoms.bs;
const damperTitle=["Why would a belt tensioner leak?","皮帶張緊器為甚麼會漏油？","皮带张紧器为什么会漏油？"];
const damperText=[
 "Some tensioners have a small oil-filled damper. A spring keeps the belt tight, while the damper acts like a shock absorber to control bounce. Heat and heavy loads can let oil past the seal around the moving rod. As oil escapes, the belt can start to flutter, slip and wear faster. A technician checks for fresh oil at the seal, rules out a leak from above and checks how the arm moves. A stain alone can’t confirm a fault.",
 "有些張緊器內有一個小型油壓減震器。彈簧負責拉緊皮帶，減震器則控制皮帶彈跳。高溫和重負荷下，油液可能從活動桿的油封滲出。油液流失後，皮帶可能抖動、打滑，加快磨損。技師會檢查油封有否新油滲出，排除上方零件滴油，再檢查張緊臂的活動情況。單憑油漬無法確定故障。",
 "有些张紧器内有一个小型液压减振器。弹簧负责拉紧皮带，减振器则控制皮带弹跳。高温和重负荷下，油液可能从活动杆的油封渗出。油液流失后，皮带可能抖动、打滑，加快磨损。技师会检查油封是否有新油渗出，排除上方零件滴油，再检查张紧臂的活动情况。仅凭油迹无法确认故障。"
];
const shiftAdvice={
 "at": [
  "If shifts feel rough or Drive takes a moment to engage, have the cause checked first. Fresh fluid may improve shifting if the old fluid has degraded. If a clogged filter is restricting flow, replacing it can help on transmissions with a serviceable filter. A fluid change or flush can’t restore worn clutch plates. Use only the procedure your manufacturer specifies.",
  "若換檔有衝擊感，或掛入 D 檔後要等一會才起步，應先查明原因。若是波箱油變質，換油可能改善換檔表現。若濾芯堵塞令油流受阻，而該波箱設有可更換的濾芯，換濾芯也可能有幫助。換油或沖洗都無法修復已磨損的離合器片。保養方式須按原廠指引。",
  "若换挡顿挫，或挂入 D 挡后要等一会儿才起步，应先查明原因。如果是变速箱油变质，换油可能改善换挡表现。如果滤芯堵塞影响油液流动，且该变速箱的滤芯可以更换，换滤芯也可能有帮助。换油或冲洗都无法修复已经磨损的离合器片。保养方式应按厂家指引选择。"
 ],
 "mt": [
  "If a gear is hard to select, the right oil can help when the old oil has degraded or the wrong type was used. If a gear keeps grinding, a worn synchronizer ring or a clutch that won’t release fully may be the cause. Neither a fluid change nor a flush can fix those faults. Have the gearbox and clutch checked before forcing another shift.",
  "若入檔困難是因波箱油變質或用錯油，換回指定油液可能有幫助。若某一檔經常出現磨齒聲，原因可能是同步環磨損或離合器未完全分離。換油或沖洗都無法修復這些故障。請先檢查波箱及離合器，切勿強行入檔。",
  "如果挂挡困难是因为变速箱油变质或用错油，换回指定油液可能有帮助。若某一挡经常打齿，原因可能是同步环磨损或离合器未完全分离。换油或冲洗都无法修复这些故障。请先检查变速箱和离合器，不要强行挂挡。"
 ]
};
const serviceQuestions={
 be:["Why does the tire leak if there’s no puncture?","輪胎沒有穿孔，為甚麼會漏氣？","轮胎没有穿孔，为什么会漏气？"],
 vs:["Does a leaking valve mean I need a new sensor?","氣嘴漏氣就要換胎壓感應器嗎？","气门嘴漏气就要换胎压传感器吗？"],
 sh:["Why replace shocks in pairs?","為甚麼建議成對更換避震器？","为什么建议成对更换减振器？"],
 al:["Is it the alternator or the battery?","是發電機還是電池有問題？","是发电机还是蓄电池出了问题？"],
 st:["How do you know it’s the starter?","怎樣確定是起動馬達故障？","怎么确认是起动机故障？"],
 kf:["Which battery is weak?","哪一枚電池電力不足？","哪块电池电量不足？"],
 bc:["Is the battery leaking or are the terminals corroded?","是電池漏液，還是接線柱腐蝕？","是蓄电池漏液，还是接线柱腐蚀？"],
 oc:["Why change the oil if I hardly drive?","里數不多，為甚麼也要換油？","开得很少，为什么也要换油？"],
 wb:["How does the shop check wheel balance?","技師怎樣檢查車輪平衡？","技师怎么检查车轮平衡？"],
 wa:["Do the wheels need adjusting?","車輪角度需要調整嗎？","车轮角度需要调整吗？"],
 ro:["Why move tires that still have tread?","還有胎紋，為何需要換位？","还有胎纹，为什么需要换位？"],
 wi:["Do the blades need replacing or just cleaning?","雨刷需要更換還是清潔就可以？","雨刮片需要更换还是清洁就可以？"],
 at:["Why change the fluid if it still shifts smoothly?","換檔仍然順暢，為何要換波箱油？","换挡还很平顺，为什么要换变速箱油？"],
 mt:["Why does a manual gearbox need the right fluid?","手波車為何要用指定波箱油？","手动挡车为什么要用指定的变速箱油？"],
 cf:["When is it time for a fresh filter?","何時該更換冷氣濾芯？","何时该更换空调滤芯？"],
 fd:["Why change the oil if the gears sound fine?","齒輪沒有異響，為何仍要換油？","齿轮没有异响，为什么还要换油？"],
 rd:["Why does the rear differential need its own oil change?","後差速器為何要另外換油？","后差速器为什么要单独换油？"],
 me:["How does the technician check for carbon buildup?","技師怎樣檢查積碳？","技师怎么检查积碳？"],
 sp:["Why replace spark plugs if the engine still starts?","引擎仍能起動，為何要換火花塞？","发动机还能启动，为什么要换火花塞？"],
 bf:["Why change the fluid if the brakes feel fine?","煞車感覺正常，為何要換煞車油？","刹车感觉正常，为什么要换刹车油？"],
 bt:["Why replace the tensioner too?","為何連皮帶張緊器也要換？","为什么还要更换皮带张紧器？"],
 db:["Can a belt wear out at low mileage?","行車里數少，皮帶也會損壞嗎？","里程低，皮带也会损坏吗？"],
 ti:["Why replace a tire that still holds air?","輪胎沒有漏氣，為何要換？","轮胎不漏气，为什么要换？"],
 tr:["Can this puncture be repaired safely?","這個破洞可以安全修補嗎？","这个破洞能安全修补吗？"],
 ma:["How can you tell if the sensor needs cleaning?","怎樣判斷感應器是否需要清潔？","怎么判断传感器是否需要清洁？"],
 tb:["What makes the throttle body worth cleaning?","甚麼情況下值得清潔節氣門？","什么情况下值得清洁节气门？"],
 co:["Why change coolant if the tank is full?","水箱副水壺液位正常，為何仍要換冷卻液？","储液罐液位正常，为什么还要换冷却液？"],
 lb:["Is it the bulb or the whole lamp?","只需換燈泡，還是要換整組車燈？","只需换灯泡，还是要换整个车灯总成？"],
 ef:["When does the engine need a new air filter?","引擎空氣濾芯何時要換？","什么时候该换发动机空气滤芯？"],
 ac:["Why clean the coil behind the dashboard?","為何要清潔儀錶板後的蒸發器？","为什么要清洁仪表台后的蒸发器？"],
 of:["What can an oil change leave behind?","換機油後還可能留下甚麼？","换机油后还可能留下什么？"],
 ba:["Would recharging the battery be enough?","把電池充滿就可以了嗎？","给蓄电池充满电就够了吗？"],
 bs:["Why service the brakes if the pads look fine?","煞車皮看來還很厚，為何要保養煞車？","刹车片看着还很厚，为什么要保养刹车？"],
 fm:["Why machine the rotors when replacing the pads?","更換煞車皮時，為何要車削煞車碟？","换刹车片时，为什么要车削刹车盘？"],
 fr:["Why can’t we just machine the rotors?","為何不能把煞車碟車平再用？","为什么不能把刹车盘车平再用？"]
};
serviceQuestions.rr=serviceQuestions.fr;
serviceQuestions.rm=serviceQuestions.fm;
serviceQuestions.fb=serviceQuestions.rb=serviceQuestions.bs;
const brakeChoices={
 fm:"Brake pads + rotor machining (front)",
 rm:"Brake pads + rotor machining (rear)",
 fr:"Brake pads + rotor replacement (front)",
 rr:"Brake pads + rotor replacement (rear)",
 bs:"Brake service (all four wheels)"
};
catalog.push({
 key:"bs",short:"Brake service",names:["Four-wheel brake service","四輪煞車保養","四轮刹车保养"],
 cut:["brake service","煞車保養","刹车保养"],tags:catalog.find(c=>c.key==="fb").tags,
 what:[
  "When you press the pedal, the brakes slow all four wheels. When you lift your foot, the brakes should release. The technician checks all four brakes for wear, cleans the moving parts and lubricates the points specified for your vehicle.",
  "踩下煞車時，四個車輪都會減速。鬆開腳踏後，煞車應該放開。技師會檢查四輪煞車的磨損，清潔活動部件，並按車廠規定潤滑指定位置。",
  "踩下刹车时，四个车轮都会减速。松开踏板后，刹车应该放开。技师会检查四轮刹车的磨损，清洁活动部件，并按厂家要求润滑指定位置。"
 ],
 why:[
   "The pad you can see through the wheel may look thick while the one behind the disc wears down. Road salt and moisture can make a caliper’s sliding pins stick. That can keep the inner pad rubbing long after you release the pedal.",
   "從輪圈望進去，外側的煞車皮可能仍很厚，碟後的內側煞車皮卻已磨薄。路鹽和濕氣可能令卡鉗導銷卡住，即使已鬆開腳踏，內側煞車皮仍然磨着煞車碟。",
   "从轮毂外面看，外侧刹车片可能还很厚，盘后面的内侧刹车片却已磨薄。道路盐分和湿气可能让卡钳导向销卡住，即使已经松开踏板，内侧刹车片仍然摩擦刹车盘。"
  ],
 benefit:[
  "Keeping the hardware moving freely helps the brakes release evenly and can extend pad and rotor life. Machining rotors or replacing worn parts is a separate repair.",
  "讓配件活動順暢，有助煞車均勻放開，減少煞車皮和煞車碟提早磨損。車削煞車碟或更換零件屬另外的維修項目。",
  "让配件活动顺畅，有助于刹车均匀松开，减少刹车片和刹车盘过早磨损。车削刹车盘或更换零件属于另外的维修项目。"
 ],
 wait:[
  "A dragging brake builds up heat. It can wear out one pad early and damage the rotor. A seized caliper may need replacement. If you hear grinding or braking feels weak, stop safely and arrange assistance.",
  "煞車拖滯會產生高熱，可能令單邊煞車皮提早磨光，甚至損壞煞車碟。卡鉗若已卡死，可能需要更換。若聽到金屬磨擦聲或制動力減弱，請安全停車並求助。",
  "刹车拖滞会产生高温，可能让单侧刹车片提前磨光，甚至损坏刹车盘。卡钳如果已经卡死，可能需要更换。若听到金属摩擦声或制动力减弱，请安全停车并求助。"
 ]
});
// Keep the existing service keys for old links and share the matching axle illustration.
for(const [base,side,tc,sc,machine,replace] of [
 ["fb","Front","前輪","前轮","fm","fr"],
 ["rb","Rear","後輪","后轮","rm","rr"]
]){
 const service=catalog.find(item=>item.key===base);
 const hardware=[
  "A brake service checks pad and rotor wear and cleans and lubricates the moving hardware where specified. New pads or rotor work are separate repairs.",
  "煞車保養會檢查煞車皮和煞車碟的磨損情況，並按規定清潔及潤滑活動部件。更換煞車皮、車削或更換煞車碟屬另外的維修項目。",
  "刹车保养会检查刹车片和刹车盘的磨损情况，并按规定清洁和润滑活动部件。更换刹车片、车削或更换刹车盘是另外的维修项目。"
 ];
 service.what=service.what.map((text,i)=>text+(i===0?" ":"")+hardware[i]);
 const common={brakeService:base,tags:service.tags};
 catalog.push({
  ...common,key:machine,short:side+" pads + machine rotors",
  names:[side+" brake pads and rotor resurfacing",tc+"更換煞車皮及車削煞車碟",sc+"更换刹车片及车削刹车盘"],
  cut:["rotor resurfacing","車削煞車碟","车削刹车盘"],
  what:[
   "The pads squeeze a metal disc called a rotor to slow the wheel. The technician fits new pads on both "+side.toLowerCase()+" wheels and uses a lathe to shave a thin layer off both faces of each existing rotor.",
   "煞車皮夾緊煞車碟，令車輪減速。技師會更換左右"+tc+"的煞車皮，並用車床從原有煞車碟的兩面削去一層薄薄的金屬。",
   "刹车片夹紧刹车盘，使车轮减速。技师会更换左右"+sc+"的刹车片，并用车床从原有刹车盘的两面各削去一薄层金属。"
  ],
  why:[
    "Once the pads reach their wear limit, they need replacing. A shallow groove or an uneven rotor can keep new pads from sitting flat. A smooth rotor that already meets the vehicle’s specifications may need no cutting at all.",
    "煞車皮磨至使用極限就要更換。若煞車碟有淺坑紋或厚薄不均，新煞車皮便可能無法平貼。若碟面平整而且各項量度都符合車廠規格，便未必需要車削。",
    "刹车片磨到使用极限就要更换。如果刹车盘有浅沟槽或厚薄不均，新刹车片可能无法贴合。若盘面平整且各项测量都符合厂家规定，就可能无需车削。"
   ],
  benefit:[
    "Machining can give new pads an even surface to grip and save the cost of new rotors. The technician checks both faces and measures each disc. The manufacturer must allow machining, and the rotor must still meet the minimum thickness after the cut.",
    "車削可令新煞車皮均勻貼合碟面，省下更換煞車碟的費用。技師會檢查每隻碟的兩面並量度厚度。只有車廠容許車削，而且車平後仍符合最低厚度要求，才適合這樣做。",
    "车削能让新刹车片均匀贴合盘面，省下更换刹车盘的费用。技师会检查每个盘的两面并测量厚度。只有厂家允许车削，而且车平后仍满足最低厚度要求，才适合这样做。"
   ],
  wait:[
   "If the pads wear through, the metal backing can cut grooves too deep to machine out. You may then need new rotors. If you hear grinding or braking feels weak, stop safely and arrange assistance.",
   "煞車皮一旦磨光，金屬底板可能在碟面刮出深坑，屆時車削也無法修復，可能要更換煞車碟。若聽到金屬磨擦聲或制動力減弱，請安全停車並求助。",
   "刹车片一旦磨光，金属背板可能在盘面刮出深槽，届时车削也无法修复，可能需要更换刹车盘。若听到金属摩擦声或制动力减弱，请安全停车并求助。"
  ]
 },{
  ...common,key:replace,short:side+" pads + new rotors",
  names:[side+" brake pads and new rotors",tc+"更換煞車皮及煞車碟",sc+"更换刹车片及刹车盘"],
  cut:["new rotors","煞車碟","刹车盘"],
  what:[
   "The pads grip a metal disc called a rotor. Friction slows the wheel and creates heat. The technician replaces both the pads and the rotors on the two "+side.toLowerCase()+" wheels.",
   "煞車皮夾緊煞車碟，靠摩擦令車輪減速，同時產生熱力。技師會將左右"+tc+"的煞車皮及煞車碟一併換新。",
   "刹车片夹紧刹车盘，靠摩擦使车轮减速，同时产生热量。技师会将左右"+sc+"的刹车片和刹车盘一并换新。"
  ],
  why:[
    "Light surface rust often clears with normal braking. Deep rust pits or grooves can leave too little smooth metal for the pad to grip. Machining removes metal from both sides. If cutting deep enough to restore the surface would leave the rotor below the manufacturer’s minimum thickness after machining, it needs replacing.",
    "表面薄薄的浮鏽通常會在正常煞車時磨走。若鏽蝕已形成深坑或碟面有深槽，煞車皮便可能無法充分貼合。車削要從碟的兩面削走金屬。若要車平這些坑紋，剩下的厚度便會低於車廠規定的車削後最低厚度，就必須換碟。",
    "表面薄薄的浮锈通常会在正常刹车时磨掉。如果锈蚀已形成深坑或盘面有深槽，刹车片就可能无法充分贴合。车削需要从盘的两面削去金属。若磨平这些坑槽后，剩余厚度会低于厂家规定的车削后最低厚度，就必须换盘。"
   ],
  benefit:[
    "The technician checks both faces and measures the thinnest area. A disc can still be above its discard limit yet have too little metal left for another cut. New rotors give the pads a flat surface to grip and enough metal to absorb heat. Pads at their wear limit need replacing too.",
    "技師會檢查碟的兩面並量度最薄的位置。即使還未薄至報廢極限，也未必有足夠厚度再車一次。新碟讓煞車皮平貼，亦有足夠厚度吸收煞車時產生的熱力。已磨至使用極限的煞車皮也要更換。",
    "技师会检查盘的两面并测量最薄的位置。即使尚未达到报废极限，也可能没有足够的厚度再车削一次。新盘让刹车片平稳贴合，也有足够的厚度吸收刹车时产生的热量。磨到使用极限的刹车片也要更换。"
   ],
  wait:[
    "An uneven surface can wear new pads unevenly. A thin rotor heats up faster and braking can weaken. A deep crack or a disc at its discard limit calls for replacement. If either is found, or you hear grinding or feel braking weaken, stop safely and arrange a tow.",
    "碟面不平會令新煞車皮磨損不均。過薄的碟升溫較快，制動力可能減弱。煞車碟若有深裂紋或已薄至報廢極限，就要更換。若發現上述情況，或聽到金屬磨擦聲、感到制動力減弱，請安全停車並安排拖車。",
    "盘面不平会让新刹车片磨损不均。过薄的盘升温更快，制动力可能减弱。刹车盘若有深裂纹或已达到报废极限，就要更换。若发现上述情况，或听到金属摩擦声、感到制动力减弱，请安全停车并安排拖车。"
   ]
 });
}

// Korean is language 3. Keep existing language, service and link codes stable.
const brakeChoicesKo={
 "fm": "앞바퀴 패드 교환 및 디스크 연마",
 "rm": "뒷바퀴 패드 교환 및 디스크 연마",
 "fr": "앞바퀴 패드 및 디스크 교환",
 "rr": "뒷바퀴 패드 및 디스크 교환",
 "bs": "네 바퀴 브레이크 정비"
};
{
 const koreanLabels={
  "langs": "ko",
  "locale": "ko-KR",
  "buttons": "한국어",
  "heading": "고객님께 권장하는 정비 항목",
  "why": "언제 필요한가요?",
  "benefit": "정비하면 어떤 점이 좋아지나요?",
  "wait": "미루면 어떤 문제가 생길 수 있나요?",
  "foot": "비용과 정비 승인 항목은 견적서에서 확인해 주세요.",
  "sms": "추가로 권장하는 정비 항목과 각 작업이 필요한 이유, 정비 효과를 확인해 보세요.",
  "reasons": {
    "": "일반 정비 안내",
    "k": "정비소 권장 주행거리",
    "t": "정비소 권장 주기",
    "i": "점검 결과"
  },
  "preambles": {
    "": "",
    "k": "정비소에서 권장하는 주행거리에 따라 담당자가 안내한 항목입니다. ",
    "t": "지난 정비 후 경과한 기간을 기준으로 담당자가 안내한 항목입니다. ",
    "i": "점검 결과를 바탕으로 담당자가 권장한 항목입니다. "
  },
  "powered": "서비스 제공",
  "guide": "정비 안내",
  "next": "다음 항목",
  "prev": "이전 항목",
  "first": "첫 항목으로 돌아가기",
  "jump": "정비 항목 선택",
  "replay": "다시 보기",
  "example": "작동 원리",
  "front": "앞바퀴",
  "rear": "뒷바퀴"
};
 for(const [key,value] of Object.entries(koreanLabels)){
  if(typeof value==="string")labels[key][3]=value;
  else for(const [reason,line] of Object.entries(value))labels[key][reason][3]=line;
 }
 damperTitle[3]="벨트 텐셔너에서 왜 오일이 새나요?";
 damperText[3]="일부 텐셔너에는 오일이 든 작은 댐퍼가 있습니다. 스프링이 벨트를 팽팽하게 유지하고 댐퍼는 충격을 흡수해 떨림을 줄여 줍니다. 열과 하중이 커지면 움직이는 막대 주변의 밀봉 부위에서 오일이 샐 수 있습니다. 오일이 줄어들면 벨트가 떨리거나 미끄러져 더 빨리 닳을 수 있습니다. 정비사는 밀봉 부위에 새로 샌 오일이 있는지, 위쪽에서 흘러내린 오일인지, 텐셔너 암이 정상적으로 움직이는지 확인합니다. 얼룩만으로 고장 여부를 판단하기는 어렵습니다.";
 shiftAdvice.at[3]="변속할 때 충격이 있거나 D에 넣어도 한참 뒤에 차가 움직인다면 먼저 원인을 점검하세요. 오일이 변질된 경우에는 교환하면 변속이 부드러워질 수 있습니다. 필터가 막혀 오일 흐름을 방해하고 필터를 교환할 수 있는 구조라면 필터 교환도 도움이 됩니다. 이미 닳은 클러치 플레이트는 오일 교환이나 내부 세척으로 복원할 수 없습니다. 제조사에서 지정한 방법으로만 정비하세요.";
 shiftAdvice.mt[3]="기어가 잘 들어가지 않는 원인이 오래되거나 규격에 맞지 않는 오일이라면 알맞은 오일로 교환해 개선할 수 있습니다. 특정 단수에서 계속 기어가 갈리는 소리가 나면 동기화 링이 닳았거나 클러치가 완전히 분리되지 않는 것일 수 있습니다. 이 경우에는 오일 교환이나 내부 세척으로 해결할 수 없습니다. 무리하게 변속하지 말고 변속기와 클러치를 먼저 점검받으세요.";

 // Service title, highlighted ending, short title, two diagram labels,
 // description, reason, benefit, risk of delay, symptoms and customer question.
 const koreanServices={
 be:["타이어 비드 재밀봉","재밀봉","비드 밀봉","타이어 비드","비드 시트","비드는 타이어의 가장자리를 보강한 부분입니다. 휠 림에 밀착해 공기가 새는 것을 막습니다. 접촉면이 부식되거나 이물질이 끼면 작은 틈이 생길 수 있습니다.","트레드에 구멍이 없어도 누출 검사에서 림 가장자리에 거품이 생길 수 있습니다. 정비사는 타이어를 분리해 비드와 맞닿은 휠 표면을 확인합니다.","두 접촉면이 사용 가능한 상태라면 시트를 청소하고 허용되는 경우 비드 밀봉제를 바릅니다. 타이어를 다시 장착한 뒤 누출을 확인합니다. 비드가 손상됐거나 휠에 금이 갔다면 별도 조치가 필요합니다.","공기를 보충해도 누출 부위는 그대로 남습니다. 타이어가 주저앉거나 공기압이 급격히 떨어지면 안전한 곳에 정차하고 도움을 요청하세요.","트레드에 못이나 상처가 보이지 않는데도 며칠 사이에 공기압이 서서히 떨어질 수 있습니다.","타이어에 구멍이 없는데 왜 공기가 새나요?"],
 vs:["타이어 밸브 스템 교환","교환","밸브 스템","밸브 스템","휠 림","밸브 스템은 타이어에 공기를 넣는 작은 관입니다. 안쪽 밸브 코어가 공기 통로를 닫고 밑부분의 씰이 휠 구멍으로 공기가 새는 것을 막습니다.","스템이 갈라지거나 씰이 닳거나 밸브 코어에서 공기가 샐 수 있습니다. 각 바퀴의 누출 지점과 공기압 센서의 작동 여부를 확인해 달라고 하세요.","정비사는 알맞은 스템이나 씰을 장착하고 누출을 다시 확인합니다. 밸브를 따로 정비할 수 있고 공기압 센서가 정상이라면 기존 센서를 계속 사용할 수 있습니다.","트레드가 멀쩡해 보여도 밸브에서 공기가 계속 샐 수 있습니다. 타이어가 주저앉거나 공기압이 급격히 떨어지면 안전한 곳에 정차하고 도움을 요청하세요.","같은 타이어에 자주 공기를 보충해야 하거나 공기를 넣은 뒤 얼마 지나지 않아 저압 경고등이 다시 켜질 수 있습니다.","밸브에서 공기가 새면 센서도 바꿔야 하나요?"],
 sh:["쇼크 업소버 교환","교환","쇼크 업소버","피스톤 로드","오일 누출","쇼크 업소버는 서스펜션이 움직이는 속도를 조절합니다. 요철을 지난 뒤 차체가 빠르게 안정되고 타이어가 노면에 밀착하도록 돕습니다.","같은 차축의 좌우 쇼크 업소버는 보통 비슷한 속도로 마모됩니다. 한 쌍으로 교환하면 양쪽이 고르게 반응합니다. 정비소에서 어느 쪽의 교환을 권하는지 견적서에서 확인하세요.","마모된 쇼크 업소버를 교환하면 차체가 반복해서 출렁이는 현상이 줄어듭니다. 울퉁불퉁한 길에서 제동하거나 회전할 때도 타이어가 노면에 밀착하도록 돕습니다.","오일이 새면 흔들림을 줄이는 힘이 약해질 수 있습니다. 차가 불안정하거나 조향이 어렵다면 안전한 곳에 정차하고 도움을 요청하세요.","과속 방지턱을 지난 뒤에도 차체가 계속 출렁일 수 있습니다. 얇은 유막은 정상일 수 있지만 오일이 떨어지거나 표면 대부분이 젖어 있다면 누유를 의심할 수 있습니다.","쇼크 업소버를 왜 한 쌍으로 교환하나요?"],
  "cf": [
    "에어컨 필터 교환",
    "필터 교환",
    "에어컨 필터",
    "먼지와 꽃가루",
    "송풍구 방향",
    "실내로 들어오는 공기는 에어컨 필터를 거칩니다. 주름진 필터가 도로 먼지와 꽃가루 등 작은 입자를 걸러 낸 뒤 송풍구로 공기가 나옵니다.",
    "바람이 약해지기 전부터 필터 주름 안쪽에는 먼지와 꽃가루가 쌓입니다. 권장 교환 주기와 주름 사이의 상태를 함께 확인하세요. 필터가 젖거나 찢어졌거나 심하게 막혔다면 일찍 교환해야 할 수 있습니다.",
    "새 필터를 빈틈없이 끼우면 실내로 들어오는 먼지와 꽃가루가 줄어듭니다. 기존 필터가 막혀 있었다면 앞유리로 가는 바람이 강해져 비 오는 날 김을 걷어 내기 수월해집니다.",
    "이물질이 쌓일수록 유리의 김을 제거하기 어려워지고 젖은 이물질에는 곰팡이가 생길 수 있습니다. 새 필터도 다시 젖는다면 물이 어디서 들어오는지 점검받으세요.",
    "송풍기 소리는 큰데 바람이 약합니다. 습한 날에는 풍량을 높여도 유리의 김이 잘 걷히지 않을 수 있습니다.",
    "필터는 언제 교환해야 하나요?"
  ],
  "fd": [
    "앞쪽 차동기어 오일 교환",
    "오일 교환",
    "앞쪽 차동기어 오일",
    "링 기어",
    "기어 오일",
    "커브를 돌 때 바깥쪽 앞바퀴는 안쪽보다 더 긴 거리를 갑니다. 차동기어는 두 바퀴가 서로 다른 속도로 돌 수 있게 합니다. 기어와 베어링에 큰 힘이 걸릴 때는 얇은 오일막이 표면을 보호합니다.",
    "앞쪽 차동기어가 별도 오일을 쓰는 구조인지, 사용 설명서에 교환 시기가 어떻게 나와 있는지 확인하세요. 물이 섞였다면 그보다 일찍 조치해야 합니다. 열을 받으면 오일의 흐름이 달라질 수 있고, 정상적으로 사용해도 미세한 금속 가루가 생깁니다.",
    "배출 플러그에 자석이 있으면 쇳가루 일부가 붙습니다. 회색 반죽 같은 물질이 조금 묻어 있는 건 정상일 수 있지만 큰 금속 조각이 보이면 원인을 점검해야 합니다. 오일을 빼면 자석이 걸러 내지 못한 입자도 빠져나갑니다. 규격에 맞는 오일을 채우면 기어와 베어링에 보호막이 다시 생깁니다.",
    "오일이 부족하거나 거친 이물질이 섞이면 기어와 베어링에 영구적인 흠집이 생길 수 있습니다. 오일을 보충해도 누유는 계속되고 새 오일도 손상된 금속을 복원할 수 없습니다. 심하게 닳으면 분해 수리나 교환에 큰 비용이 들 수 있습니다.",
    "가속 페달을 밟거나 뗄 때 앞쪽에서 나는 윙 소리가 달라질 수 있습니다. 타이어나 휠 베어링에서도 비슷한 소리가 납니다. 소음이 생기기 전에 오일을 정비해야 할 수도 있습니다.",
    "기어 소리가 정상인데도 오일을 교환해야 하나요?"
  ],
  "rd": [
    "뒤쪽 차동기어 오일 교환",
    "오일 교환",
    "뒤쪽 차동기어 오일",
    "링 기어",
    "기어 오일",
    "뒤쪽 차동기어는 양쪽 뒷바퀴에 동력을 전달하면서 두 바퀴가 서로 다른 속도로 돌 수 있게 합니다. 커다란 링 기어가 회전하면서 오일을 끌어 올려 움직이는 부품에 공급합니다.",
    "운전 환경에 맞는 뒤쪽 차동기어 정비 주기를 따르세요. 차동기어가 물에 잠겼다면 즉시 사용 설명서의 지침을 확인하세요. 차가 정상적으로 달려도 밀봉 부위나 통기구로 물이 들어가 오일이 오염될 수 있습니다.",
    "앞쪽 차동기어 오일을 교환해도 뒤쪽 오일은 그대로 남습니다. 자석이 달린 플러그는 마모로 생긴 쇳가루 일부를 걸러 내지만 물은 제거할 수 없습니다. 기존 오일을 빼고 규격에 맞는 새 오일을 채우면 오염물이 빠지고 윤활 성능이 회복됩니다.",
    "물이 들어가면 기어와 베어링이 부식돼 표면에 작은 구멍이 생길 수 있습니다. 뒤쪽에서 전에 없던 윙 소리나 덜컹거리는 소리가 나면 바로 점검받으세요. 오일을 보충해도 누유나 부식은 해결되지 않습니다. 손상이 심하면 분해 수리나 교환에 큰 비용이 들 수 있습니다.",
    "가속할 때와 가속 페달에서 발을 뗐을 때 뒤쪽에서 나는 웅웅거리는 소리가 달라질 수 있습니다. 뒷차축 주변에 오일이 묻어 있다면 누유를 의심할 수 있습니다. 물이 섞여도 소리가 나지 않을 수 있습니다.",
    "뒤쪽 차동기어 오일을 왜 따로 교환하나요?"
  ],
  "me": [
    "흡기 밸브 카본 세척",
    "카본 세척",
    "흡기 밸브 세척",
    "흡기 밸브",
    "연료 분사기",
    "그림에서 금색으로 분사되는 연료를 따라가 보세요. 포트 분사 방식은 연료가 흡기 밸브를 거쳐 실린더로 들어갑니다. 직분사 방식은 실린더 안에 바로 연료를 뿌립니다. 정밀하게 분사해 연비를 높일 수 있지만 밸브 뒷면에는 연료가 닿지 않습니다. 두 방식을 함께 쓰는 엔진도 있습니다.",
    "흡기 밸브는 엔진에 공기가 들어오도록 여닫히는 작은 문입니다. 오일을 머금은 증기가 밸브 뒷면에 눌어붙어 두껍게 쌓이면 공기 통로가 좁아지거나 밸브가 완전히 닫히지 않을 수 있습니다. 정비사는 소형 카메라로 침전물을 확인하고 엔진 검사 결과와 대조합니다.",
    "침전물이 공기 흐름을 막고 있다면 밸브 뒷면을 세척해 공기 흐름을 회복하고 공회전 때의 떨림을 줄일 수 있습니다. 직분사 전용 엔진에서는 연료 첨가제가 밸브 아래쪽 분사기를 통과합니다. 밸브 뒷면을 닦으려면 흡기 통로 쪽에서 접근해야 합니다.",
    "침전물이 많이 쌓이면 밸브가 걸려 연료가 제대로 타지 않는 실화가 반복될 수 있습니다. 단단히 굳은 침전물은 흡기 매니폴드를 분리하고 손이나 전용 공구로 제거해야 할 수 있어 공임이 늘어납니다.",
    "차가운 엔진에 시동을 걸면 몇 초간 떨리거나 가속할 때 잠시 울컥할 수 있습니다. 점화 플러그가 닳아도 비슷한 증상이 나타나므로 증상만으로 카본이 쌓였다고 단정할 수 없습니다.",
    "카본이 쌓였는지 어떻게 확인하나요?"
  ],
  "sp": [
    "점화 플러그 교환",
    "플러그 교환",
    "점화 플러그",
    "중심 전극",
    "불꽃 간극",
    "점화 플러그 끝의 좁은 틈에서 불꽃이 튀어 실린더 안의 공기와 연료 혼합물에 불을 붙입니다. 주행 중에는 이 과정이 1분에 수천 번 반복됩니다.",
    "엔진별 교환 주기를 따르고 점검에서 마모가 확인되면 더 일찍 교환하세요. 금속 전극이 닳으면 불꽃이 건너야 하는 틈이 넓어져 더 높은 전압이 필요합니다. 공회전이 매끄러워도 오르막길에서 가속하면 점화가 끊기는 느낌이 날 수 있습니다.",
    "세척으로 침전물은 제거할 수 있지만 닳은 전극은 복원할 수 없습니다. 종류와 간극이 알맞은 새 플러그는 엔진에 큰 힘이 필요할 때도 안정적으로 점화해 줍니다. 이미 실화가 발생한다면 플러그와 다른 부품 중 어디에 원인이 있는지 검사해야 합니다.",
    "엔진 경고등이 깜빡이면 가속 페달에서 힘을 빼고 안전한 곳에 차를 세운 뒤 도움을 요청하세요. 실화가 계속되면 타지 않은 연료가 배기 계통으로 흘러들어가 과열로 촉매 변환기가 손상될 수 있습니다. 이 부품은 교환 비용이 많이 듭니다.",
    "시동이 걸리기까지 시간이 더 걸리거나 가속할 때 엔진이 잠깐씩 울컥할 수 있습니다. 이런 변화가 느껴지기 전에 교환 시기가 올 수도 있습니다.",
    "시동이 잘 걸리는데 왜 점화 플러그를 교환하나요?"
  ],
  "bf": [
    "브레이크액 교환",
    "교환",
    "브레이크액",
    "브레이크액 탱크",
    "유압",
    "브레이크액은 페달을 밟아 생긴 압력을 각 바퀴의 브레이크에 전달합니다. 차를 세울 때마다 이 압력이 필요합니다.",
    "대부분의 브레이크액은 시간이 지나면서 수분을 흡수합니다. 평소 시내에서 제동이 잘되더라도 끓는점은 낮아질 수 있습니다. 제조사의 교환 주기가 됐거나 적절한 검사에서 끓는점이 너무 낮게 나왔다면 교환하세요.",
    "탱크에 보충만 하면 배관 안에는 오래된 액이 남습니다. 계통 전체를 규격에 맞는 새 브레이크액으로 교환하면 긴 내리막길에서 반복해서 제동할 때 액이 끓는 것을 예방하는 데 도움이 됩니다. 새 액에 든 첨가제는 금속 부품의 부식도 줄여 줍니다.",
    "페달이 물렁해지거나 제동력이 약해지거나 액면이 최저선 아래라면 안전한 곳에 차를 세우고 견인을 요청하세요. 브레이크액이 끓으면 압력을 받을 때 찌그러지는 기포가 생겨 브레이크에 전달되는 힘이 줄어듭니다. 누유 등 이상이 있는지 즉시 점검해야 합니다.",
    "오래된 액도 브레이크가 뜨거워지기 전에는 이상이 느껴지지 않을 수 있습니다. 페달이 물렁해지거나 계속 내려가면 안전한 곳에 정차하고 도움을 요청하세요. 제동할 때 진동이 생긴다면 디스크 등 다른 부품을 따로 점검해야 합니다.",
    "브레이크가 잘 듣는데도 왜 브레이크액을 교환하나요?"
  ],
  "bt": [
    "구동 벨트 및 텐셔너 교환",
    "텐셔너 교환",
    "벨트 및 텐셔너",
    "새 벨트",
    "새 텐셔너",
    "구동 벨트는 엔진의 보조 장치를 돌립니다. 텐셔너는 엔진 회전수나 전기 사용량이 달라져도 벨트가 풀리에 밀착되도록 장력을 유지합니다.",
    "차를 세워 둬도 벨트 고무는 노화합니다. 벨트가 닳았다고 텐셔너까지 꼭 바꿔야 하는 건 아닙니다. 벨트가 튀거나 한쪽으로 쏠리면 정비사는 스프링이 약해졌는지, 텐셔너 암이 걸리는지, 풀리 베어링이 매끄럽게 도는지 확인합니다. 두 부품 모두 닳았다면 함께 교환합니다.",
    "텐셔너가 약해지면 엔진 회전수가 올라갈 때 새 벨트도 느슨해져 미끄러질 수 있습니다. 마모된 두 부품을 함께 교환하면 부하가 달라져도 벨트가 풀리 중앙에서 잘 맞물려 가장자리가 일찍 닳는 것을 막을 수 있습니다.",
    "벨트가 미끄러지면 열이 나면서 찢어지거나 벗겨질 수 있습니다. 이 벨트가 발전기를 돌린다면 충전이 멈춰 시동이 꺼질 수 있고, 냉각수 펌프를 돌린다면 엔진이 과열될 수 있습니다. 충전 경고등이나 냉각수 온도 경고등이 켜지면 안전한 곳에 정차하고 도움을 요청하세요.",
    "공회전 중에 달그락거리거나 회전수가 오를 때 끼익 소리가 날 수 있습니다. 소음이 생기기 전에 점검에서 소량의 누유가 발견되기도 합니다.",
    "텐셔너까지 함께 교환하는 이유가 뭔가요?"
  ],
  "db": [
    "구동 벨트 교환",
    "벨트 교환",
    "구동 벨트",
    "새 벨트",
    "기존 텐셔너",
    "벨트의 홈이 풀리와 맞물려 발전기나 에어컨 압축기 같은 보조 장치를 돌립니다. 어떤 장치를 구동하는지는 엔진에 따라 다릅니다.",
    "차를 세워 둬도 벨트 고무는 노화하고 열을 받으면 더 빨리 낡습니다. 주행거리가 짧아도 가장자리가 해지거나 깊은 균열이 있거나 일부가 떨어져 나갔다면 교환이 필요할 수 있습니다. 균열 없이 돌출된 줄무늬가 매끈하게 닳기도 합니다. 정비사는 텐셔너와 풀리도 함께 점검합니다.",
    "장력을 높여도 이미 닳아 없어진 고무는 돌아오지 않습니다. 새 벨트는 부하가 걸려도 풀리에 잘 밀착돼 보조 장치가 계속 돌아가게 합니다. 텐셔너가 장력을 잘 유지하고 풀리가 흔들림 없이 부드럽게 돌면 벨트만 교환해도 됩니다.",
    "벨트가 끊어지면 이 벨트로 구동하는 장치가 모두 멈춥니다. 발전기가 멈추면 배터리가 방전돼 시동이 꺼질 수 있고 냉각수 펌프가 멈추면 엔진이 과열될 수 있습니다. 충전 또는 과열 경고가 뜨면 안전한 곳에 정차하고 도움을 요청하세요.",
    "시동을 걸거나 에어컨을 켤 때 잠깐 끼익 소리가 나면 벨트가 미끄러지는 것일 수 있습니다. 소리 없이 닳기도 하므로 벨트의 돌기와 가장자리를 살펴야 합니다.",
    "주행거리가 짧아도 벨트가 닳을 수 있나요?"
  ],
  "ti": [
    "타이어 교환",
    "교환",
    "타이어",
    "접지면 블록",
    "배수 홈",
    "타이어의 홈은 빗물이 빠져나갈 길을 만들어 고무가 노면과 계속 맞닿도록 합니다. 젖은 길에서 방향을 바꾸거나 브레이크를 밟을 때 특히 중요합니다.",
    "타이어 접지면 전체를 살펴보세요. 가운데가 멀쩡해도 안쪽 가장자리는 매끈하게 닳았을 수 있습니다. 접지면이 마모 한계 표시와 같은 높이까지 닳았거나 깊은 상처, 불룩한 곳, 드러난 보강재가 있다면 교환해야 합니다. 내부 구조가 손상된 타이어는 패치로 복원할 수 없습니다.",
    "차에 맞는 새 타이어는 홈을 통해 접지면 아래의 물을 빼내 빗길에서 조향과 제동을 돕습니다. 한쪽만 먼저 닳았다면 휠 정렬 불량 등 원인을 바로잡아야 새 타이어가 고르게 닳습니다.",
    "타이어가 불룩하게 부풀었거나 보강재가 드러났거나 깊이 베였다면 운전하지 말고 긴급 출동을 요청하세요. 손상된 타이어는 갑자기 파손될 수 있습니다. 겉으로 멀쩡해도 홈이 얕으면 고인 물 위에서 미끄러지기 쉽고 빗길 제동거리가 길어질 수 있습니다. 갑자기 쿵 소리가 나거나 심하게 떨리면 안전한 곳에 멈추고 운전을 계속하기 전에 점검받으세요.",
    "빗길에서 접지력이 떨어지거나 속도가 높아질수록 진동이 커질 수 있습니다. 갑자기 충격이 느껴지거나 심한 진동이 새로 생기면 안전한 곳에 멈추고 타이어를 점검받은 뒤 출발하세요.",
    "바람이 빠지지 않는데도 타이어를 교환해야 하나요?"
  ],
  "tr": [
    "타이어 펑크 수리",
    "펑크 수리",
    "펑크 수리",
    "구멍을 메우는 고무 심",
    "안쪽 패치",
    "작은 못 하나에도 바람이 조금씩 샐 수 있습니다. 공기압이 낮으면 타이어가 한 바퀴 돌 때마다 옆면이 과도하게 휘어 내부에 열이 쌓입니다.",
    "정비사가 타이어를 휠에서 분리해 안쪽을 확인해야 합니다. 구멍 지름이 6 mm 이하이고 손상 부위가 모두 수리 가능한 접지면 안에 있어야 합니다. 가장자리나 옆면, 내부가 손상됐거나 이전 수리 부위와 겹치면 수리할 수 없습니다. 제조사에 따라 기준이 더 엄격할 수 있습니다.",
    "수리가 가능하면 구멍에 고무 심을 넣어 물이 들어오는 것을 막고 안쪽에는 패치를 붙여 공기가 새지 않도록 합니다. 바깥에서 마개만 밀어 넣으면 안쪽 기밀층을 제대로 밀봉할 수 없습니다. 올바르게 수리하면 타이어를 계속 쓸 수 있습니다.",
    "공기가 다 빠지면 안전한 곳에 차를 세우고 도움을 요청하세요. 공기압이 낮은 상태로 달리면 겉으로 티가 나기 전에 안쪽부터 손상될 수 있습니다. 수리할 수 있던 작은 구멍 때문에 타이어가 갑자기 파손돼 교환해야 할 수도 있습니다.",
    "한쪽 타이어에 바람을 넣어도 계속 빠지거나 겉보기에 멀쩡한데 공기압 경고등이 켜질 수 있습니다. 밸브나 휠 테두리에서도 공기가 샐 수 있습니다.",
    "이 펑크는 안전하게 수리할 수 있나요?"
  ],
  "ma": [
    "공기량 센서 점검 및 세척",
    "점검 및 세척",
    "공기량 센서",
    "들어오는 공기",
    "감지 소자",
    "공기량 센서(MAF)는 엔진에 들어오는 공기의 양을 측정합니다. 가솔린 엔진에서 측정값이 낮게 나오면 제어 장치가 처음에 연료를 적게 분사할 수 있습니다. 이후 배기 계통의 산소 센서 신호를 받아 연료를 늘립니다. 측정값이 높으면 반대 현상이 생길 수 있습니다.",
    "센서에 먼지나 오일이 묻으면 측정값이 달라집니다. 정비사는 공회전과 가속 중 측정값을 해당 엔진의 정상 범위와 비교합니다. 흡기 계통의 공기 누설이나 배선 이상도 비슷한 증상을 일으켜 고장 코드만으로는 원인을 알기 어렵습니다.",
    "오염이 원인이고 제조사가 세척을 허용한다면 오염물을 제거해 연료 소비량을 정상 수준으로 되돌릴 수 있습니다. 세척 전후의 측정값을 비교하면 효과를 확인할 수 있어 불필요한 센서 교환 비용을 아낄 수 있습니다.",
    "제어 장치가 공기와 연료의 비율을 충분히 보정하지 못해 연료가 과다하게 들어가면 주유할 때마다 비용이 더 듭니다. 반대로 연료가 부족하면 가속이 더딜 수 있습니다. 이미 측정값이 정상인 센서를 세척해도 연비 개선은 기대하기 어렵습니다.",
    "가속할 때 머뭇거리거나 공회전이 불안정해지고 연료 소모가 늘 수 있습니다. 별다른 변화를 느끼지 못해도 엔진 경고등이 켜질 수 있습니다.",
    "센서를 세척해야 하는지 어떻게 확인하나요?"
  ],
  "tb": [
    "스로틀 바디 세척",
    "세척",
    "스로틀 바디",
    "스로틀 밸브",
    "공기 통로",
    "스로틀 바디 안의 작은 원판이 기울어지면서 엔진으로 들어가는 공기량을 조절합니다. 공회전할 때는 거의 닫혀 공기가 지날 좁은 틈만 남습니다.",
    "원판 가장자리와 안쪽 벽이 만나는 곳에 기름때가 띠처럼 쌓일 수 있습니다. 신호 대기 중에는 얇은 때만으로도 좁은 틈이 대부분 막힐 수 있습니다. 가속할 때는 틈이 넓어져 정상처럼 느껴지기도 합니다. 정비사는 오염 상태를 살피고 공기 누설이나 센서 이상도 확인합니다.",
    "오염물이 공기 흐름을 막았다면 가장자리와 안쪽 벽을 세척해 공회전과 가속 초기의 움직임을 부드럽게 할 수 있습니다. 정비사는 제조사 절차에 따라 작업하고 필요하면 공회전 학습값을 초기화한 뒤 엔진 상태를 확인합니다. 정상 부품을 교환하는 비용도 아낄 수 있습니다.",
    "공기 통로가 좁아지면 감속할 때 시동이 꺼질 듯 불안정해질 수 있습니다. 특히 에어컨을 켰을 때 그렇습니다. 도로에서 시동이 꺼지면 견인이 필요할 수 있습니다. 시동이 꺼지거나 가속 페달이 정상적으로 반응하지 않으면 안전한 곳에 정차하고 도움을 요청하세요. 모터나 센서 고장은 세척으로 해결할 수 없습니다.",
    "정차 직전에 엔진 회전수가 떨어졌다가 올라가기를 반복할 수 있습니다. 속도를 내면 매끄럽게 달리던 차가 멈출 때 떨리기도 합니다.",
    "어떤 경우에 스로틀 바디 세척이 도움이 되나요?"
  ],
  "co": [
    "냉각수 교환",
    "교환",
    "냉각수",
    "엔진 열",
    "식은 냉각수",
    "냉각수는 엔진에서 발생한 열을 라디에이터로 옮깁니다. 냉각수에 든 첨가제는 금속 통로와 라디에이터, 냉각수 펌프의 부식을 막아 줍니다.",
    "보조 탱크에 냉각수가 가득해도 시간이 지나면 부식 방지 성능이 떨어질 수 있습니다. 차량별 교환 주기를 따르세요. 수위가 계속 내려가거나 기름이 섞여 보이면 원인부터 점검받으세요. 오염된 경우 수리 후 냉각 계통 세척이 필요할 수 있습니다.",
    "보충하면 수위는 올라가지만 오래된 냉각수 대부분은 그대로 순환합니다. 기존 냉각수를 빼고 종류와 농도가 알맞은 새 냉각수를 채우면 동결과 부식을 막는 성능이 회복됩니다. 라디에이터의 열 방출을 돕고 냉각수 펌프도 보호합니다.",
    "엔진이 과열되면 안전한 곳에 정차하고 도움을 요청하세요. 뜨거운 상태에서는 절대로 냉각 계통의 캡을 열지 마세요. 녹과 이물질이 좁은 통로를 막거나 펌프의 밀봉 부위를 손상시킬 수 있습니다. 냉각수가 새거나 순환이 멈추면 과열로 엔진이 심하게 손상될 수 있습니다.",
    "별다른 징후 없이 냉각수 성능이 떨어지기도 합니다. 단 냄새가 나거나 차 밑에 색이 있는 액체가 고이고 수온계가 올라가면 냉각수가 새거나 냉각 계통에 문제가 있을 수 있습니다. 과열되면 안전한 곳에 정차하세요.",
    "탱크에 냉각수가 충분한데도 왜 교환하나요?"
  ],
  "lb": [
    "차량 전구 교환",
    "전구 교환",
    "차량 전구",
    "전구",
    "반사판",
    "전조등은 앞길을 비춥니다. 브레이크등과 방향지시등은 속도를 줄이거나 방향을 바꾼다는 사실을 주변 운전자에게 미리 알려 줍니다.",
    "운전석에서는 브레이크등이 나갔는지 알아차리기 어렵습니다. 불이 들어오지 않으면 정비사는 전구, 소켓, 전원 공급을 확인합니다. 전구가 끊어졌다면 교환하면 되지만 소켓이 부식됐거나 배선에 문제가 있으면 별도 수리가 필요합니다.",
    "나간 전구만 규격에 맞게 교환하면 등 전체를 바꾸는 비용을 아낄 수 있습니다. 일부 밀폐형 LED 조명은 전구를 따로 바꿀 수 없어 조립품 전체를 교환해야 합니다. 마지막으로 필요한 순간에 불이 제대로 들어오는지 확인합니다.",
    "전조등이 나가면 밤에 길가의 보행자를 발견하기 어렵습니다. 브레이크등이나 방향지시등이 꺼져 있으면 특히 비가 많이 올 때 주변 운전자가 늦게 알아차립니다. 시야가 나쁜 환경에서 운전하기 전에 수리하세요.",
    "벽을 비추면 한쪽이 어둡거나 방향지시등이 평소보다 빠르게 깜빡일 수 있습니다. 계기판에 조명 경고가 뜨기도 합니다. 뒤쪽 전구가 나가면 차 안에서는 모르고 지나치기 쉽습니다.",
    "전구만 바꾸면 되나요, 등 전체를 바꿔야 하나요?"
  ],
  "ef": [
    "엔진 에어 필터 교환",
    "필터 교환",
    "엔진 에어 필터",
    "주름형 필터",
    "엔진 방향",
    "엔진은 연료를 태울 때마다 공기를 빨아들입니다. 엔진 에어 필터는 모래와 먼지가 엔진에 들어가기 전에 걸러 냅니다. 실내 송풍구로 들어오는 공기는 별도의 에어컨 필터가 정화합니다.",
    "차량별 교환 주기를 따르되 먼지 많은 길을 자주 다닌다면 더 일찍 점검하세요. 이물질이 쌓이면 공기가 잘 통하지 않습니다. 필터가 찢어지거나 가장자리 밀봉 부위가 손상되면 틈으로 먼지가 들어갈 수 있습니다.",
    "막힌 필터를 교환하면 고속도로에 합류할 때 가속력이 나아질 수 있습니다. 새 필터 가장자리를 빈틈없이 밀착시키면 엔진 부품을 마모시키는 모래와 먼지를 막을 수 있습니다.",
    "엔진에 공기가 더 필요한 오르막길에서 출력 저하가 두드러질 수 있습니다. 손상된 필터를 통과한 미세한 모래가 피스톤이 움직일 때마다 실린더 안쪽을 마모시킬 수 있습니다.",
    "필터가 막히면 합류하거나 언덕을 오를 때 힘이 부족하게 느껴질 수 있습니다. 작은 틈으로 먼지가 들어가도 주행감은 그대로일 수 있습니다.",
    "엔진 에어 필터는 언제 교환하나요?"
  ],
  "fb": [
    "앞바퀴 브레이크 정비",
    "브레이크 정비",
    "앞 브레이크",
    "브레이크 디스크",
    "패드가 디스크를 압착",
    "브레이크를 밟으면 앞바퀴에 무게가 쏠립니다. 앞쪽 패드가 회전하는 디스크를 눌러 운동 에너지의 상당 부분을 열로 바꿉니다. 정비할 때는 패드와 디스크의 마모를 확인하고 움직이는 부품을 세척한 뒤 지정된 부위에 윤활제를 바릅니다. 패드 교환과 디스크 작업은 별도입니다.",
    "휠 사이로 보이는 바깥쪽 패드보다 안쪽 패드가 더 빨리 닳을 수 있습니다. 가장 얇은 패드의 두께, 디스크 두께, 캘리퍼의 움직임을 보고 필요한 작업을 판단합니다.",
    "잘 움직이지 않는 부품을 정비하면 브레이크를 놓았을 때 패드가 고르게 떨어집니다. 닳은 패드를 제때 교환하면 아직 쓸 수 있는 디스크를 보호할 수 있습니다.",
    "마찰재가 다 닳으면 패드 뒷면의 금속판이 디스크를 긁습니다. 제동력이 약해지고 디스크나 캘리퍼까지 수리해야 할 수 있습니다. 금속이 갈리는 소리가 나거나 제동력이 약해지면 안전한 곳에 정차하고 도움을 요청하세요.",
    "차가 한쪽으로 쏠리거나 감속 중에 떨리고, 잠깐 운전했는데도 타는 냄새가 날 수 있습니다. 브레이크가 제대로 풀리지 않으면 소리 없이 안쪽 패드만 닳기도 합니다.",
    "패드가 멀쩡해 보이는데도 브레이크 정비가 필요한가요?"
  ],
  "rb": [
    "뒷바퀴 브레이크 정비",
    "브레이크 정비",
    "뒤 브레이크",
    "브레이크 디스크",
    "패드가 디스크를 압착",
    "뒷바퀴 브레이크도 차의 속도를 줄이는 역할을 합니다. 페달에서 발을 떼면 패드가 살짝 물러나 디스크가 자유롭게 돌아야 합니다. 정비할 때는 패드와 디스크의 마모를 확인하고 움직이는 부품을 세척한 뒤 지정된 부위에 윤활제를 바릅니다. 패드 교환과 디스크 작업은 별도입니다.",
    "부식이 생기거나 캘리퍼 슬라이드 핀이 걸리면 뒷바퀴 패드 한쪽이 주행 중에도 디스크에 계속 닿을 수 있습니다. 바깥쪽 패드가 멀쩡해도 안쪽 패드는 거의 다 닳았을 수 있습니다.",
    "슬라이드 부품이 아직 쓸 수 있는 상태라면 세척하고 윤활제를 발라 부드럽게 움직이도록 할 수 있습니다. 캘리퍼가 고착됐거나 패드가 다 닳았다면 별도 수리가 필요합니다.",
    "브레이크가 끌리면 페달에서 발을 떼도 열이 납니다. 패드와 디스크가 일찍 손상돼 수리 범위가 커질 수 있습니다. 금속이 갈리는 소리나 연기가 나거나 제동력이 떨어지면 안전한 곳에 정차하고 도움을 요청하세요.",
    "차가 한쪽으로 쏠리거나 감속 중에 떨리고, 잠깐 운전했는데도 타는 냄새가 날 수 있습니다. 브레이크가 제대로 풀리지 않으면 소리 없이 안쪽 패드만 닳기도 합니다.",
    "패드가 멀쩡해 보이는데도 브레이크 정비가 필요한가요?"
  ],
  "ac": [
    "냉난방 장치 정비",
    "장치 정비",
    "냉난방 정비",
    "증발기 냉각핀",
    "송풍구로 가는 공기",
    "이 정비에는 에어컨 증발기 세척이 포함됩니다. 증발기는 대시보드 안쪽에서 공기를 차갑게 식히는 코일입니다. 공기가 냉각핀 사이를 지나며 식으면 찬 유리잔 표면에 물방울이 맺히듯 코일에 습기가 맺힙니다.",
    "찬바람이 잘 나와도 코일에 붙은 젖은 먼지에서 세균과 곰팡이가 자랄 수 있습니다. 정비사는 필터와 배수구, 코일을 살펴 습기와 이물질이 쌓인 곳을 찾습니다. 필터를 새로 바꿔도 코일에 이미 쌓인 때는 남습니다.",
    "코일이 냄새의 원인이라면 전용 세정제로 냉각핀을 청소해 냄새를 줄일 수 있습니다. 막힌 배수구를 뚫으면 대시보드 안에 물이 고이지 않고 밖으로 빠져나갑니다.",
    "습기와 오염물이 남으면 냄새가 계속 돌아올 수 있습니다. 바닥 카펫이 젖었다면 배수 불량이나 누수를 점검하세요. 따뜻한 바람이 나오면 냉방 계통을 별도로 확인해야 합니다.",
    "에어컨을 켠 직후 몇 초 동안 송풍구에서 눅눅하고 퀴퀴한 냄새가 날 수 있습니다. 찬바람은 여전히 잘 나올 수 있습니다.",
    "대시보드 안쪽의 코일은 왜 청소하나요?"
  ],
  "of": [
    "엔진 오일 플러싱",
    "오일 플러싱",
    "오일 플러싱",
    "오일 공급 구멍",
    "쌓인 슬러지",
    "엔진 오일은 오일 갤러리라는 통로를 따라 흐릅니다. 작은 공급 구멍을 통해 베어링에 도달한 오일은 얇은 막을 만들어 금속 표면이 직접 맞닿지 않게 합니다.",
    "기존 오일을 빼면 오일에 떠 있던 이물질도 함께 빠져나갑니다. 필터를 교환하면 필터에 잡힌 입자도 제거됩니다. 하지만 통로 벽에 달라붙은 슬러지는 남아서 공급 구멍을 좁힐 수 있습니다.",
    "그림에서는 오일과 필터를 교환하기 전에 따뜻한 오일과 함께 세정제를 순환시킵니다. 부드러운 슬러지가 일부 떨어져 폐유와 함께 빠져나갈 수 있습니다. 평소에는 정비 주기를 따르고 제조사가 해당 엔진에 허용한 경우에만 플러싱을 고려하세요.",
    "슬러지가 많이 쌓였거나 오일 통로가 막혔다면 원인을 먼저 진단해야 합니다. 플러싱만으로는 뚫리지 않을 수 있습니다. 오일 공급이 부족하면 베어링이 손상될 수 있습니다. 주행 중 오일 압력 경고등이 켜지면 안전한 곳에 정차해 시동을 끄고 도움을 요청하세요.",
    "슬러지가 쌓여도 별다른 증상이 없을 수 있습니다. 오일 색이 짙다는 이유만으로 플러싱이 필요하다고 판단할 수 없습니다. 평소에는 사용 설명서의 오일 및 필터 교환 주기를 따르세요.",
    "오일을 교환해도 무엇이 남을 수 있나요?"
  ],
  "ba": [
    "12V 배터리 교환",
    "배터리 교환",
    "12V 배터리",
    "12V 배터리",
    "배터리 검사기",
    "12V 배터리는 전자 장치에 전력을 공급하고 많은 차량에서 시동 모터도 돌립니다. 저온 시동 전류(CCA)는 추운 환경에서 배터리가 공급할 수 있는 전류를 뜻합니다. 배터리 라벨에는 정격값이 표시돼 있고, 정비소 검사기는 현재 낼 수 있는 전류를 추정합니다.",
    "측정한 CCA를 배터리 라벨의 정격값과 비교하세요. 측정값이 낮다는 이유만으로 배터리 수명이 다했다고 단정하기 어렵습니다. 짧은 거리만 다니면 충전이 부족할 수 있습니다. 단자 연결과 충전 계통을 확인하고 검사기 안내에 따라 충전 후 다시 검사하세요.",
    "완전히 충전한 뒤에도 시동 성능 검사에서 불합격하면 점프 시동으로 귀가해도 다음 날 다시 시동이 걸리지 않을 수 있습니다. 차에 맞는 배터리로 교환하면 특히 추운 아침에 필요한 시동 전력을 확보할 수 있습니다.",
    "배터리가 약해지면 다음에 차를 세운 뒤 시동이 걸리지 않아 긴급 출동을 불러야 할 수 있습니다. 주행 중 배터리 경고등이 켜지면 안전한 곳에 정차하고 도움을 요청하세요. 충전 계통에 고장이 생겼다면 배터리만 교환해서는 해결되지 않습니다.",
    "특히 추운 밤을 보낸 뒤 시동 모터가 느리게 돌거나 딸깍 소리만 날 수 있습니다. 시동을 걸 전력이 부족해도 조명은 켜질 수 있습니다.",
    "배터리를 충전만 해도 괜찮을까요?"
  ],
  "al": [
    "발전기 교환",
    "교환",
    "발전기",
    "구동 풀리",
    "충전 전류",
    "발전기가 달린 차에서는 엔진이 풀리를 돌려 전기를 만듭니다. 이 전기로 전조등 같은 장치를 작동시키고 주행 중 배터리를 충전합니다.",
    "충전 성능 검사로 조명과 송풍기 등 여러 장치를 동시에 켜도 발전기가 충분한 전기를 공급하는지 확인합니다. 벨트가 미끄러지거나 연결이 불량해도 충전 성능이 떨어지므로 배터리와 벨트, 케이블까지 점검합니다.",
    "고장 난 발전기를 교환하면 배터리가 다시 충전됩니다. 전기 장치를 켜고 한 번 더 검사해 배터리가 계속 방전되지 않고 각 장치가 작동하는지 확인합니다.",
    "충전이 안 되면 새 배터리도 방전됩니다. 주행 중 시동이 꺼져 견인 비용이 들 수 있고, 심한 방전이 반복되면 배터리 수명도 짧아집니다. 주행 중 충전 경고등이 계속 켜져 있으면 안전한 곳에 정차해 시동을 끄고 도움을 요청하세요.",
    "배터리 경고등이 켜지거나 조명이 어두워지고 여러 경고가 동시에 뜰 수 있습니다. 주행 중 충전 경고등이 계속 켜져 있으면 안전한 곳에 정차해 시동을 끄고 도움을 요청하세요.",
    "발전기 문제인가요, 배터리 문제인가요?"
  ],
  "st": [
    "시동 모터 교환",
    "교환",
    "시동 모터",
    "시동 기어",
    "엔진 링 기어",
    "시동 모터에서 작은 기어가 나와 큰 링 기어의 톱니와 맞물립니다. 엔진이 스스로 돌아갈 때까지 모터가 엔진을 돌리고, 시동이 걸리면 작은 기어가 물러납니다.",
    "배터리가 약하거나 케이블이 부식되면 정상인 시동 모터도 엔진을 돌리지 못합니다. 정비사는 배터리 출력과 시동 신호, 모터에 걸리는 전압을 확인해 어떤 부품을 수리해야 할지 판단합니다.",
    "엔진이 기계적으로 걸린 곳 없이 잘 돌아가고 모터에 전기도 공급되는데 모터가 엔진을 돌리지 못한다면 교환으로 시동 문제를 해결할 수 있습니다. 링 기어의 손상 여부도 확인해야 새 모터를 보호할 수 있습니다.",
    "가끔 발생하는 문제라도 다음에 차를 세운 뒤 시동이 걸리지 않을 수 있습니다. 기어가 갈리는 소리가 나면 시동 걸기를 멈추세요. 반복해서 시도하면 링 기어까지 손상돼 두 부품을 모두 수리해야 할 수 있습니다.",
    "딸깍 소리나 기어가 갈리는 소리가 나거나 아무 소리도 안 날 수 있습니다. 엔진이 평소 속도로 돌아가는데도 시동이 걸리지 않는다면 시동 모터는 이미 제 역할을 하고 있는 것입니다.",
    "시동 모터가 문제인지 어떻게 확인하나요?"
  ],
  "kf": [
    "스마트키 배터리 교환",
    "배터리 교환",
    "스마트키 배터리",
    "리모컨 키",
    "동전형 전지",
    "키 안의 작은 동전형 전지는 차에 무선 신호를 보내는 데 쓰입니다. 차량 전자 장치에 전력을 공급하는 큰 12V 배터리와는 별개입니다.",
    "같은 자리에서 예비 키가 잘 작동한다면 기존 키의 배터리와 접점을 점검합니다. 두 키 모두 잘 작동하지 않으면 전파 간섭이나 차량 수신기 문제일 수 있습니다.",
    "규격에 맞는 새 전지로 교환하면 키 전체를 바꾸지 않고도 작동 거리를 회복할 수 있습니다. 정비사는 문 잠금과 해제, 차량의 키 인식 여부를 시험하고 덮개가 단단히 닫히는지 확인합니다.",
    "전지가 다 닳으면 사용 설명서에 나온 비상 개문과 시동 방법을 써야 할 수 있습니다. 새 전지와 사용한 전지 모두 어린이 손이 닿지 않는 곳에 두세요. 전지를 삼켰을 가능성이 있다면 즉시 응급 의료 지원을 받으세요.",
    "문을 열려면 더 가까이 가거나 버튼을 두 번 눌러야 할 수 있습니다. 키 배터리 부족 경고가 뜨거나 주머니 속 키를 차가 인식하지 못하기도 합니다.",
    "어느 쪽 배터리가 약해진 건가요?"
  ],
  "bc": [
    "배터리 단자 정비",
    "단자 정비",
    "배터리 단자",
    "배터리 단자",
    "케이블 고정쇠",
    "두 개의 고정쇠가 배터리와 차량의 케이블을 연결합니다. 시동을 걸 때 큰 전류가 필요해 금속 접촉면이 조금만 부식돼도 전류가 흐르는 데 방해가 됩니다.",
    "산성 증기와 습기가 금속과 반응할 수 있습니다. 정비사는 젖은 흔적이나 균열, 케이블 손상을 확인하고 연결 부위의 전압 강하를 측정합니다. 마른 가루가 굳어 있다는 사실만으로 배터리액이 샌다고 볼 수는 없습니다.",
    "배터리 본체와 고정쇠가 손상되지 않았다면 접촉면을 청소하고 단단히 조여 연결을 회복할 수 있습니다. 다시 검사해 시동 문제가 해결됐는지 확인하면 불필요한 배터리나 케이블 교환 비용을 아낄 수 있습니다.",
    "부식이 케이블 안으로 번지면 시동이 걸리지 않을 수 있습니다. 배터리 케이스가 갈라지거나 부풀었거나 액이 새면 가까이 가지 말고 도움을 요청하세요. 액체에 손대거나 배터리를 충전하거나 점프 시동을 걸면 안 됩니다. 청소로는 누액을 막을 수 없습니다.",
    "고정쇠 주변에 흰색이나 청록색 가루가 굳어 있을 수 있습니다. 시동을 걸면 딸깍 소리만 나거나 모터가 느리게 돌기도 합니다. 조명은 시동 모터보다 전류를 훨씬 적게 써서 정상적으로 켜질 수 있습니다.",
    "배터리액이 새는 건가요, 단자가 부식된 건가요?"
  ],
  "oc": [
    "엔진 오일 및 필터 교환",
    "필터 교환",
    "엔진 오일 및 필터",
    "오일 필터",
    "오일 흐름",
    "얇은 오일막이 움직이는 금속 부품끼리 직접 닿지 않게 합니다. 펌프가 엔진 곳곳으로 오일을 순환시키고 필터는 오일과 함께 떠도는 작은 입자를 걸러 냅니다.",
    "짧은 거리를 자주 다니면 엔진이 충분히 오랫동안 뜨거워지지 않아 오일에 수분과 연료가 남을 수 있습니다. 차량의 오일 수명 알림과 사용 설명서의 교환 기간 및 주행거리 기준을 따르세요.",
    "지정 규격의 새 오일은 부품 보호 성능을 회복합니다. 필터도 새것으로 교환해야 헌 필터에 쌓였던 오염물이 남지 않고 새 이물질을 걸러 낼 수 있습니다. 정비사는 오일량과 누유 여부도 확인합니다.",
    "보호 성능이 떨어지면 베어링과 엔진 타이밍 부품이 빨리 닳습니다. 손상된 금속 표면은 오일을 교환해도 복구되지 않아 내부 수리 비용이 커질 수 있습니다. 오일 압력 저하 경고가 뜨면 즉시 안전한 곳에 정차해 시동을 끄고 도움을 요청하세요.",
    "교환 시기가 돼도 엔진 소리가 평소와 같은 경우가 많습니다. 정기 점검 알림과 오일 압력 경고는 다릅니다. 오일 압력이 낮다는 경고가 뜨면 즉시 안전한 곳에 정차해 시동을 끄고 도움을 요청하세요.",
    "차를 거의 안 타도 오일을 교환해야 하나요?"
  ],
  "wb": [
    "휠 밸런스 조정",
    "밸런스 조정",
    "휠 밸런스",
    "무거운 부분",
    "균형추",
    "휠과 타이어를 조립하면 한쪽이 다른 쪽보다 조금 더 무거울 수 있습니다. 회전 속도가 높아질수록 무거운 부분이 바깥으로 당기는 힘도 커집니다.",
    "균형추가 떨어졌거나 타이어가 고르지 않게 닳았을 수 있습니다. 정비사는 먼저 손상이 없는지 확인한 후 휠을 전용 장비에서 돌려 무게 불균형을 측정합니다.",
    "측정 결과에 맞춰 필요한 위치에 작은 균형추를 달고 다시 돌려 균형이 맞는지 확인합니다. 주행 중 떨림과 타이어가 불규칙하게 닳는 현상을 줄일 수 있습니다.",
    "진동이 계속되면 타이어가 군데군데 닳아 수명이 짧아질 수 있습니다. 휠이 휘었거나 타이어가 손상됐다면 별도 조치가 필요합니다. 균형추를 달아도 휠이 펴지거나 손상된 타이어가 안전해지지는 않습니다. 갑자기 떨리거나 진동이 심하면 안전한 곳에 멈추고 도움을 받은 뒤 운전하세요.",
    "고속 주행 중 브레이크를 밟지 않아도 좌석이나 운전대에 잔떨림이 느껴질 수 있습니다. 진동이 갑자기 생기거나 심하면 안전한 곳에 멈추고 도움을 받으세요.",
    "휠의 균형은 어떻게 확인하나요?"
  ],
  "wa": [
    "휠 얼라인먼트 조정",
    "얼라인먼트 조정",
    "휠 얼라인먼트",
    "현재 바퀴 각도",
    "목표 각도",
    "위에서 볼 때 바퀴 앞쪽이 안이나 밖으로 향하는 각도를 토라고 합니다. 이 각도가 지나치면 직진할 때도 타이어가 옆으로 끌립니다.",
    "쇼크 업소버 교환 후 얼라인먼트가 필요한지는 서스펜션 구조와 작업 중 분리한 부품에 따라 다릅니다. 조정 전 토 측정값과 제조사 허용 범위를 보여 달라고 하세요.",
    "허용 범위를 벗어난 각도를 조정하면 차가 똑바로 달리기 쉬워지고 타이어의 남은 접지면을 보호할 수 있습니다. 조정 전후의 측정값을 비교하면 무엇이 얼마나 달라졌는지 알 수 있습니다.",
    "바깥쪽이 멀쩡해도 안쪽 가장자리는 다 닳아 있을 수 있습니다. 각도 조정으로 새 타이어는 보호할 수 있지만 이미 닳은 고무는 복원할 수 없습니다. 충격을 받은 뒤 조향 상태가 갑자기 달라졌다면 즉시 안전 점검을 받으세요.",
    "직진할 때 운전대가 비뚤어지거나 평지에서 차가 한쪽으로 흐르고 타이어 한쪽만 빨리 닳을 수 있습니다. 충격 직후 이런 변화가 생기면 바로 점검받으세요.",
    "바퀴 각도를 조정해야 할까요?"
  ],
  "ro": [
    "타이어 위치 교환",
    "위치 교환",
    "타이어 위치 교환",
    "앞바퀴 위치",
    "뒷바퀴 위치",
    "앞바퀴는 방향을 바꾸고 제동할 때도 더 큰 힘을 받는 경우가 많습니다. 서로 바꿔 끼울 수 있는 타이어를 제조사가 허용한 위치로 옮기면 네 바퀴가 더 고르게 닳습니다.",
    "정비사는 사용 설명서와 타이어 홈 깊이, 규격, 회전 방향 표시를 확인합니다. 앞뒤 타이어 크기가 다른 차는 앞뒤 위치를 바꾸면 안 될 수 있습니다.",
    "위치 교환이 가능한 차라면 권장 주기나 마모 상태에 따라 교환해 타이어를 더 오래 쓸 수 있습니다. 각 타이어의 공기압도 새 위치에 맞춰 조정합니다.",
    "한 쌍은 홈이 충분히 남았는데 다른 한 쌍은 벌써 교환해야 할 수 있습니다. 한쪽 가장자리만 닳았다면 별도 점검도 필요합니다. 타이어를 옮겨도 바퀴 각도 문제는 해결되지 않습니다.",
    "운전 중에는 별 차이를 못 느끼는 경우가 많습니다. 네 바퀴의 홈 깊이를 재면 겉으로 티가 나기 전에 어느 쪽이 더 빨리 닳고 있는지 알 수 있습니다.",
    "타이어에 홈이 충분히 남았는데 왜 위치를 바꾸나요?"
  ],
  "wi": [
    "와이퍼 블레이드 교환",
    "블레이드 교환",
    "와이퍼 블레이드",
    "고무 날",
    "닦인 유리",
    "얇은 고무 날이 앞유리에 밀착돼 시야를 가리는 물을 밀어냅니다. 와이퍼 암이 움직일 때 고무 날은 유리 곡면을 따라 유연하게 휘어야 합니다.",
    "고무 날이 멀쩡해도 나무 진액이나 유막 때문에 자국이 남을 수 있습니다. 유리와 고무 날을 닦은 뒤 날이 갈라지거나 굳은 곳, 유리에서 뜨는 곳이 있는지 점검합니다.",
    "차에 맞는 블레이드를 제대로 장착하면 유리에 고르게 밀착됩니다. 물을 뿌려 시야가 깨끗해지는지, 와이퍼 암도 손봐야 하는지 확인합니다.",
    "고무 날이 찢어지면 단단한 부분이 드러나 유리에 흠집을 낼 수 있습니다. 비가 많이 올 때는 닦이지 않은 자국에 보행자가 가려질 수 있습니다. 앞이 잘 보이지 않으면 안전한 곳에 정차하고 시야가 확보될 때까지 기다리세요.",
    "같은 자리에 줄이 계속 남거나 와이퍼가 튀면서 떨리는 소리가 날 수 있습니다. 뿌옇게 남은 자국 때문에 밤에 전조등 빛이 번지기도 합니다.",
    "와이퍼를 교환해야 하나요, 닦기만 해도 될까요?"
  ],
  "at": [
    "자동변속기 오일 교환",
    "오일 교환",
    "자동변속기 오일",
    "클러치 플레이트",
    "오일 압력",
    "일반 자동변속기는 유압으로 여러 장의 클러치 플레이트를 눌러 기어를 연결합니다. 오일은 열을 식히고 변속할 때 플레이트가 부드럽게 맞물리도록 돕습니다.",
    "열과 반복되는 변속으로 오일의 부품 보호 성능과 마찰 특성이 조금씩 달라집니다. 견인 시 교환 주기가 짧아지는지 등 차량별 정비 기준을 확인하세요. 오일이 부족하면 누유부터 점검합니다. 색깔만으로 교환 시기를 판단할 수는 없습니다.",
    "정비사는 해당 변속기에 지정된 오일을 사용하고 제조사 절차에 따라 오일량을 맞춥니다. 클러치를 보호하고 부드러운 변속을 유지하는 데 도움이 됩니다. 무단변속기(CVT)와 듀얼 클러치 변속기(DCT)는 오일 규격과 작업 방법이 다를 수 있습니다.",
    "클러치가 미끄러지면 열이 더 발생해 마찰면이 손상될 수 있습니다. 닳은 부품은 새 오일로 복원할 수 없고 교환하려면 변속기를 분해해야 할 수 있습니다. 엔진 회전수만 올라가고 차가 힘을 잃으면 안전한 곳에 멈추고 도움을 요청하세요.",
    "변속할 때 충격이 있거나 일정한 속도에서 차가 떨리고 D에 넣은 뒤 반응이 늦다면 원인을 점검해야 합니다. 아무 증상이 없어도 오일 교환 시기가 올 수 있습니다.",
    "변속이 부드러운데도 오일을 교환해야 하나요?"
  ],
  "mt": [
    "수동변속기 오일 교환",
    "오일 교환",
    "수동변속기 오일",
    "기어 톱니",
    "동기화 링",
    "기어 레버를 움직이면 작은 동기화 링이 마찰을 이용해 두 부품의 회전 속도를 맞춘 뒤 기어가 맞물립니다. 오일은 기어와 베어링을 보호하면서도 링이 필요한 만큼 마찰력을 내게 해야 합니다.",
    "열과 마모로 오일이 큰 힘을 받는 기어 톱니를 보호하는 능력이 떨어질 수 있습니다. 변속기와 운전 환경에 맞는 교환 주기를 따르세요. 오일이 부족하거나 변속감이 달라졌다면 누유나 클러치 문제부터 확인하세요.",
    "오래된 오일을 빼면 그 안에 떠 있던 마모 입자도 빠져나갑니다. 규격에 맞는 오일을 정량 채우면 베어링이 보호되고, 옛 오일이 원인이었다면 변속도 수월해질 수 있습니다.",
    "윤활이 부족하면 기어와 베어링이 닳아 윙 소리가 날 수 있습니다. 기어가 갈리는 상태에서 억지로 변속하면 다른 부품도 손상될 수 있습니다. 링이나 톱니가 닳으면 변속기를 분해해야 할 수 있습니다.",
    "추울 때 레버가 뻑뻑하거나 특정 단수에 넣을 때 걸릴 수 있습니다. 기어가 갈리는 소리는 클러치가 완전히 분리되지 않거나 부품이 닳아도 생깁니다. 레버를 억지로 밀지 마세요.",
    "수동변속기에 지정된 오일을 써야 하는 이유는 뭔가요?"
  ],
  "bs": [
    "네 바퀴 브레이크 정비",
    "브레이크 정비",
    "브레이크 정비",
    "브레이크 디스크",
    "패드가 디스크를 압착",
    "페달을 밟으면 네 바퀴 모두에 제동이 걸리고 발을 떼면 풀려야 합니다. 정비사는 네 바퀴의 브레이크가 얼마나 닳았는지 확인하고 움직이는 부품을 청소한 뒤 제조사가 지정한 부위에 윤활제를 바릅니다.",
    "휠 사이로 보이는 패드가 두꺼워도 디스크 뒤쪽 패드는 많이 닳았을 수 있습니다. 도로의 제설용 소금과 습기 때문에 캘리퍼 슬라이드 핀이 걸리면 페달에서 발을 뗀 뒤에도 안쪽 패드가 디스크에 계속 닿을 수 있습니다.",
    "각 부품이 자유롭게 움직이면 브레이크가 고르게 풀려 패드와 디스크를 더 오래 쓸 수 있습니다. 디스크 연마나 마모 부품 교환은 별도 작업입니다.",
    "브레이크가 끌리면 열이 나면서 한쪽 패드가 먼저 닳고 디스크가 손상될 수 있습니다. 캘리퍼가 고착되면 교환이 필요할 수 있습니다. 금속이 갈리는 소리가 나거나 제동력이 약해지면 안전한 곳에 정차하고 도움을 요청하세요.",
    "차가 한쪽으로 쏠리거나 감속 중에 떨리고, 잠깐 운전했는데도 타는 냄새가 날 수 있습니다. 브레이크가 제대로 풀리지 않으면 소리 없이 안쪽 패드만 닳기도 합니다.",
    "패드가 멀쩡해 보이는데도 브레이크 정비가 필요한가요?"
  ],
  "fm": [
    "앞바퀴 브레이크 패드 교환 및 디스크 연마",
    "디스크 연마",
    "앞 패드 교환 및 디스크 연마",
    "브레이크 디스크",
    "패드가 디스크를 압착",
    "패드가 금속 디스크를 눌러 바퀴 속도를 줄입니다. 정비사는 양쪽 앞바퀴에 새 패드를 끼우고 선반으로 기존 디스크의 양쪽 면을 얇게 깎아 고르게 만듭니다.",
    "마모 한계에 다다른 패드는 교환해야 합니다. 디스크에 얕은 홈이나 요철이 있으면 새 패드가 고르게 닿지 않습니다. 표면이 매끈하고 제조사 기준에 맞는 디스크라면 연마할 필요가 없을 수 있습니다.",
    "디스크를 연마하면 새 패드가 고르게 닿고 디스크 교환 비용을 아낄 수 있습니다. 정비사는 각 디스크의 양면과 두께를 확인합니다. 제조사가 연마를 허용하고 연마한 뒤에도 최소 두께 기준을 충족해야 작업할 수 있습니다.",
    "패드가 다 닳으면 뒷면의 금속판이 디스크에 깊은 홈을 낼 수 있습니다. 연마로 제거할 수 없을 만큼 깊으면 디스크까지 교환해야 합니다. 금속이 갈리는 소리가 나거나 제동력이 약해지면 안전한 곳에 정차하고 도움을 요청하세요.",
    "평소처럼 제동할 때 페달이 규칙적으로 울리거나 운전대가 떨릴 수 있습니다. 급제동할 때 페달이 빠르게 떨리는 것은 ABS의 정상 작동일 수 있습니다. 앞 디스크를 측정해 정비가 필요한지 확인합니다.",
    "패드를 교환할 때 왜 디스크도 연마하나요?"
  ],
  "fr": [
    "앞바퀴 브레이크 패드 및 디스크 교환",
    "디스크 교환",
    "앞 패드 및 디스크 교환",
    "브레이크 디스크",
    "패드가 디스크를 압착",
    "패드가 금속 디스크를 누르면 마찰로 바퀴 속도가 줄고 열이 발생합니다. 정비사는 양쪽 앞바퀴의 패드와 디스크를 모두 새것으로 교환합니다.",
    "표면에 살짝 생긴 녹은 평소처럼 브레이크를 밟으면 사라지는 경우가 많습니다. 하지만 부식으로 깊게 파인 곳이나 홈이 있으면 패드가 충분히 밀착하기 어렵습니다. 디스크 양면을 깎아 고르게 만들었을 때 제조사가 정한 연마 후 최소 두께보다 얇아진다면 교환해야 합니다.",
    "정비사는 양면을 확인하고 가장 얇은 부분의 두께를 잽니다. 아직 사용 한계 두께보다 두꺼워도 한 번 더 깎을 여유는 없을 수 있습니다. 새 디스크는 패드가 닿을 면이 평평하고 열을 흡수할 만큼 두껍습니다. 마모 한계에 도달한 패드도 함께 교환해야 합니다.",
    "울퉁불퉁한 디스크는 새 패드를 고르지 않게 마모시킵니다. 디스크가 얇으면 더 빨리 뜨거워져 제동력이 약해질 수 있습니다. 깊은 균열이 있거나 사용 한계 두께까지 닳았다면 교환해야 합니다. 이런 손상이 확인되거나 금속이 갈리는 소리가 나거나 제동력이 약해지면 안전한 곳에 멈추고 견인을 요청하세요.",
    "평소처럼 제동할 때 페달이 규칙적으로 울리거나 운전대가 떨릴 수 있습니다. 급제동할 때 페달이 빠르게 떨리는 것은 ABS의 정상 작동일 수 있습니다. 앞 디스크를 측정해 정비가 필요한지 확인합니다.",
    "디스크를 연마해서 계속 쓸 수는 없나요?"
  ],
  "rm": [
    "뒷바퀴 브레이크 패드 교환 및 디스크 연마",
    "디스크 연마",
    "뒤 패드 교환 및 디스크 연마",
    "브레이크 디스크",
    "패드가 디스크를 압착",
    "패드가 금속 디스크를 눌러 바퀴 속도를 줄입니다. 정비사는 양쪽 뒷바퀴에 새 패드를 끼우고 선반으로 기존 디스크의 양쪽 면을 얇게 깎아 고르게 만듭니다.",
    "마모 한계에 다다른 패드는 교환해야 합니다. 디스크에 얕은 홈이나 요철이 있으면 새 패드가 고르게 닿지 않습니다. 표면이 매끈하고 제조사 기준에 맞는 디스크라면 연마할 필요가 없을 수 있습니다.",
    "디스크를 연마하면 새 패드가 고르게 닿고 디스크 교환 비용을 아낄 수 있습니다. 정비사는 각 디스크의 양면과 두께를 확인합니다. 제조사가 연마를 허용하고 연마한 뒤에도 최소 두께 기준을 충족해야 작업할 수 있습니다.",
    "패드가 다 닳으면 뒷면의 금속판이 디스크에 깊은 홈을 낼 수 있습니다. 연마로 제거할 수 없을 만큼 깊으면 디스크까지 교환해야 합니다. 금속이 갈리는 소리가 나거나 제동력이 약해지면 안전한 곳에 정차하고 도움을 요청하세요.",
    "브레이크를 밟을 때 좌석이 떨리거나 페달이 울릴 수 있습니다. 급제동할 때 페달이 빠르게 떨리는 것은 ABS의 정상 작동일 수 있습니다. 진동이 느껴지는 위치만으로 앞뒤 어느 쪽에 문제가 있는지 알 수 없어 정비사가 디스크를 측정합니다.",
    "패드를 교환할 때 왜 디스크도 연마하나요?"
  ],
  "rr": [
    "뒷바퀴 브레이크 패드 및 디스크 교환",
    "디스크 교환",
    "뒤 패드 및 디스크 교환",
    "브레이크 디스크",
    "패드가 디스크를 압착",
    "패드가 금속 디스크를 누르면 마찰로 바퀴 속도가 줄고 열이 발생합니다. 정비사는 양쪽 뒷바퀴의 패드와 디스크를 모두 새것으로 교환합니다.",
    "표면에 살짝 생긴 녹은 평소처럼 브레이크를 밟으면 사라지는 경우가 많습니다. 하지만 부식으로 깊게 파인 곳이나 홈이 있으면 패드가 충분히 밀착하기 어렵습니다. 디스크 양면을 깎아 고르게 만들었을 때 제조사가 정한 연마 후 최소 두께보다 얇아진다면 교환해야 합니다.",
    "정비사는 양면을 확인하고 가장 얇은 부분의 두께를 잽니다. 아직 사용 한계 두께보다 두꺼워도 한 번 더 깎을 여유는 없을 수 있습니다. 새 디스크는 패드가 닿을 면이 평평하고 열을 흡수할 만큼 두껍습니다. 마모 한계에 도달한 패드도 함께 교환해야 합니다.",
    "울퉁불퉁한 디스크는 새 패드를 고르지 않게 마모시킵니다. 디스크가 얇으면 더 빨리 뜨거워져 제동력이 약해질 수 있습니다. 깊은 균열이 있거나 사용 한계 두께까지 닳았다면 교환해야 합니다. 이런 손상이 확인되거나 금속이 갈리는 소리가 나거나 제동력이 약해지면 안전한 곳에 멈추고 견인을 요청하세요.",
    "브레이크를 밟을 때 좌석이 떨리거나 페달이 울릴 수 있습니다. 급제동할 때 페달이 빠르게 떨리는 것은 ABS의 정상 작동일 수 있습니다. 진동이 느껴지는 위치만으로 앞뒤 어느 쪽에 문제가 있는지 알 수 없어 정비사가 디스크를 측정합니다.",
    "디스크를 연마해서 계속 쓸 수는 없나요?"
  ]
};
 for(const item of catalog){
  const [name,cut,short,left,right,what,why,benefit,wait,symptoms,question]=koreanServices[item.key];
  item.names[3]=name;
  item.cut[3]=cut;
  item.shortKo=short;
  item.tags[0][3]=left;
  item.tags[1][3]=right;
  item.what[3]=what;
  item.why[3]=why;
  item.benefit[3]=benefit;
  item.wait[3]=wait;
  serviceSymptoms[item.key][3]=symptoms;
  serviceQuestions[item.key][3]=question;
 }
}
// One guide per repair scope. Corner, axle and quantity belong on the estimate.
// Keep this list append-only for shared links. Aliases identify a specific repair.
// Broader keywords are searchable but must never choose a pasted recommendation.
const componentRepairs=[
 {
  key:"lc",
  code:"zL",
  aliases:["lower arm","lower control arm","lower control arms","lower control arm assembly","lower control arm assemblies","lower arms","LCA","LCAs","lower wishbone","lower wishbones","lower A arm","lower A arms","下擺臂","下摆臂","로어암","로워암"],
  keywords:"lower suspension arm 下摇臂 下搖臂 下控制臂襯套 下控制臂衬套 로어암부싱 bushing bushings bush bushes rubber torn tear tears ripped cracked separated worn 襯套 膠套 啤把膠 撕裂 衬套 胶套 开裂 부싱 찢어짐",
  names:["Lower control arm replacement","更換下控制臂","更换下控制臂","로어 암 교환"],
  cut:["replacement","下控制臂","下控制臂","로어 암"],
  tags:[["Lower arm","下控制臂","下控制臂","로어 암"],["Torn bushing","撕裂的襯套","撕裂的衬套","찢어진 부싱"]],
  what:["The lower control arm holds the bottom of the wheel assembly in position. A rubber cushion called a bushing connects the arm to the car and flexes as the wheel goes over bumps.","下控制臂固定車輪組件的下端。另一端的橡膠襯套連接車身，每次車輪駛過凹凸路面，襯套都會隨着控制臂輕微屈曲。","下控制臂固定车轮总成的下端。另一端的橡胶衬套连接车身，每次车轮经过颠簸路面，衬套都会随控制臂轻微变形。","로어 암은 바퀴 아래쪽을 제자리에 잡아 줍니다. 반대쪽에서 암과 차체를 연결하는 고무 부싱은 바퀴가 요철을 지날 때마다 조금씩 휘어집니다."],
  why:["Over time, repeated flexing can tear the rubber or pull it away from its metal sleeve. Small surface cracks alone may be harmless. The technician checks whether the tear lets the arm shift too far when you brake.","襯套長期反覆屈曲，橡膠可能撕裂，或與金屬套管分離。表面有幼細裂紋未必影響功能。技師會檢查襯套受損後，下控制臂在煞車時會否過度移位。","衬套长期反复受力，橡胶可能撕裂，或与金属套管分离。表面的细小裂纹未必影响功能。技师会检查衬套受损后，下控制臂在制动时是否会过度移位。","반복해서 휘어지는 고무는 시간이 지나면 찢어지거나 금속 슬리브에서 떨어질 수 있습니다. 표면의 잔금만으로는 문제가 없을 수도 있습니다. 정비사는 제동할 때 로어 암이 과도하게 밀리는지 확인합니다."],
  benefit:["Fitting a complete lower arm with new bushings helps steady the wheel under braking. It also saves the labour of pressing the old bushings out and new ones in. Some designs require the whole assembly.","下控制臂總成已裝好新襯套，可省去壓出舊襯套和壓入新襯套的工序，亦有助車輪在煞車時保持穩定。部分車款按設計需更換整支控制臂。","下控制臂总成已装好新衬套，可以省去压出旧衬套、压入新衬套的工序，也有助于车轮在制动时保持稳定。部分车型按设计需要更换整个总成。","로어 암 어셈블리에는 새 부싱이 장착돼 있어 기존 부싱을 빼고 새 부싱을 압입하는 작업을 줄일 수 있습니다. 교환 후에는 제동할 때 바퀴가 제자리를 유지하는 데 도움이 됩니다. 일부 차종은 구조상 암 전체를 교환해야 합니다."],
  wait:["A shifting wheel can wear a tire unevenly and make the car pull. If the wheel has shifted visibly or the car is hard to steer, stop safely and arrange a tow.","車輪移位可令輪胎偏磨及車輛跑偏。若車輪明顯移位或難以控制方向，請在安全處停車並安排拖車。","车轮移位可能导致轮胎偏磨、车辆跑偏。如果车轮明显移位或难以控制方向，请在安全处停车并安排拖车。","바퀴 위치가 달라지면 타이어가 한쪽만 닳거나 차가 쏠릴 수 있습니다. 바퀴가 눈에 띄게 밀렸거나 조향이 어렵다면 안전한 곳에 정차하고 견인을 요청하세요."],
  symptoms:["A dull knock when you brake or a pull to one side can point to a loose bushing. Ask the technician to show you where the arm moves. An impact can also bend the arm itself.","煞車時有悶響或車輛跑偏，可能與襯套鬆動有關。可請技師示範控制臂在哪裏移位。撞擊也可能令控制臂本身彎曲。","制动时有闷响或车辆跑偏，可能与衬套松动有关。可以请技师展示控制臂在哪里移位。撞击也可能使控制臂本身弯曲。","제동할 때 둔탁한 소리가 나거나 차가 한쪽으로 쏠리면 부싱이 헐거워졌을 수 있습니다. 정비사에게 암이 어디서 움직이는지 보여 달라고 하세요. 충격으로 암 자체가 휠 수도 있습니다."],
  question:["Why replace the whole lower arm if the rubber tears?","襯套撕裂，為甚麼要更換整支下控制臂？","衬套撕裂，为什么要更换整根下控制臂？","고무 부싱이 찢어졌는데 왜 로어 암 전체를 교환하나요?"],
  sources:[["Delphi · Suspension bushing wear and replacement","https://www.delphiautoparts.com/resource-center/article/understanding-suspension-bushes"],["Mevotech · Control arm assemblies","https://www.mevotech.com/article/unitized-aluminum-control-arms/"],["MOOG · Control arm damage","https://www.moogparts.com/parts-matter/Signs-of-a-Failing-Control-Arm.html"]],
  brief:["Lower arm","下控制臂","下控制臂","로어 암"]
 },
 {
  key:"uc",
  code:"zU",
  aliases:["upper arm","upper control arm","upper control arms","upper control arm assembly","upper control arm assemblies","upper arms","UCA","UCAs","upper wishbone","upper wishbones","upper A arm","upper A arms","上擺臂","上摆臂","어퍼암"],
  keywords:"upper suspension arm 上摇臂 上搖臂 上控制臂襯套 上控制臂衬套 어퍼암부싱 bushing bushings bush bushes rubber torn tear tears ripped cracked separated worn 襯套 膠套 啤把膠 撕裂 衬套 胶套 开裂 부싱 찢어짐",
  names:["Upper control arm replacement","更換上控制臂","更换上控制臂","어퍼 암 교환"],
  cut:["replacement","上控制臂","上控制臂","어퍼 암"],
  tags:[["Upper arm","上控制臂","上控制臂","어퍼 암"],["Torn bushing","撕裂的襯套","撕裂的衬套","찢어진 부싱"]],
  what:["The upper control arm guides the top of the wheel assembly. Its rubber bushings flex so the arm can pivot as the wheel rises and falls, keeping the wheel at the intended angle.","上控制臂引導車輪組件上端的位置。車輪上下移動時，橡膠襯套會屈曲，讓控制臂擺動，保持車輪應有的角度。","上控制臂引导车轮总成上端的位置。车轮上下移动时，橡胶衬套会变形，让控制臂摆动，保持车轮应有的角度。","어퍼 암은 바퀴 위쪽을 잡아 줍니다. 바퀴가 오르내릴 때 고무 부싱이 유연하게 휘어져 암이 움직이면서 바퀴의 기울기를 알맞게 유지합니다."],
  why:["As the rubber ages and flexes, it can tear away from the metal sleeve. A fine surface crack alone may be harmless. The technician checks for separation or excess movement that lets the top of the wheel tilt too far.","橡膠老化又反覆屈曲，可能撕裂並與金屬套管分離。單是表面幼紋未必影響功能。技師會檢查橡膠有否分離，或控制臂是否鬆動，令車輪上端過度傾斜。","橡胶老化又反复受力，可能撕裂并与金属套管分离。单是表面细纹未必影响功能。技师会检查橡胶是否分离，或控制臂是否松动，导致车轮上端过度倾斜。","고무가 오래되고 반복해서 휘어지면 찢어져 금속 슬리브에서 떨어질 수 있습니다. 표면의 잔금만으로는 문제가 없을 수도 있습니다. 정비사는 고무가 분리됐거나 유격이 커져 바퀴 위쪽이 과도하게 기울어지는지 확인합니다."],
  benefit:["An upper arm with new bushings already fitted helps restore the wheel angle and saves the labour of pressing in separate bushings. On some designs, the new arm also includes the ball joint at the wheel end.","上控制臂總成已裝好新襯套，有助恢復車輪應有的角度，亦可省去逐個壓裝襯套的工序。部分設計的總成還包括車輪一端的球頭。","上控制臂总成已装好新衬套，有助于恢复车轮应有的角度，也能省去逐个压装衬套的工序。部分设计的总成还包括车轮一端的球头。","새 부싱이 장착된 어퍼 암으로 교환하면 바퀴 각도를 바로잡는 데 도움이 되고 부싱을 따로 압입하는 작업을 줄일 수 있습니다. 구조에 따라 바퀴 쪽 볼 조인트도 새 암에 포함됩니다."],
  wait:["If the wheel keeps tilting out of position, one edge of the tire can wear faster. If the wheel suddenly leans or the car becomes hard to steer, stop safely and arrange a tow.","車輪經常偏離正常角度，可能令輪胎單邊加快磨損。若車輪突然傾斜或方向難以控制，請在安全處停車並安排拖車。","车轮经常偏离正常角度，可能使轮胎单侧加快磨损。如果车轮突然倾斜或方向难以控制，请在安全处停车并安排拖车。","바퀴가 계속 기울어지면 타이어 한쪽 가장자리가 더 빨리 닳을 수 있습니다. 바퀴가 갑자기 기울거나 조향이 어렵다면 안전한 곳에 정차하고 견인을 요청하세요."],
  symptoms:["You may hear a knock over bumps or see wear on one tire edge. The technician checks the bushings and ball joint to find where the movement starts.","駛過凹凸路面時可能聽到敲擊聲，或發現輪胎單邊磨損。技師會檢查襯套和球頭，找出鬆動的位置。","经过颠簸路面时可能听到敲击声，或发现轮胎单侧磨损。技师会检查衬套和球头，找出松动的位置。","요철에서 덜컹 소리가 나거나 타이어 한쪽이 닳을 수 있습니다. 정비사는 부싱과 볼 조인트를 점검해 어느 부위에 유격이 있는지 확인합니다."],
  question:["Why replace the whole upper arm for a torn bushing?","襯套撕裂，為甚麼要更換整支上控制臂？","衬套撕裂，为什么要更换整根上控制臂？","부싱이 찢어졌는데 왜 어퍼 암 전체를 교환하나요?"],
  sources:[["Delphi · Suspension bushing wear and replacement","https://www.delphiautoparts.com/resource-center/article/understanding-suspension-bushes"],["Mevotech · Control arm assemblies","https://www.mevotech.com/article/unitized-aluminum-control-arms/"],["MOOG · Control arm designs","https://www.moogparts.com/en-ca/parts-matter/guide-to-control-arms.html"]],
  brief:["Upper arm","上控制臂","上控制臂","어퍼 암"]
 },
 {
  key:"bu",
  legacyOnly:true,
  code:"zD",
  aliases:[],
  keywords:"bushing bushes 膠套 胶套",
  names:["Suspension bushings","懸掛襯套","悬架衬套","서스펜션 부싱"],
  cut:["bushings","襯套","衬套","부싱"],
  tags:[["Rubber insert","橡膠層","橡胶层","고무층"],["Inner sleeve","內套管","内套管","내부 슬리브"]],
  what:["A bushing cushions the connection between suspension parts. In this example, rubber around a metal sleeve flexes to absorb vibration as the arm pivots.","襯套在懸掛部件之間起緩衝作用。圖中的金屬套管外包着橡膠，控制臂擺動時，橡膠會稍微變形以吸收震動。","衬套在悬架部件之间起缓冲作用。图中的金属套管外包着橡胶，控制臂摆动时，橡胶会轻微变形以吸收振动。","부싱은 서스펜션 부품 사이에서 충격을 흡수합니다. 그림처럼 암이 움직일 때 금속 슬리브를 감싼 고무가 휘면서 진동을 줄입니다."],
  why:["The rubber is designed to move a little. Ask to see whether it has torn, pulled away from the metal or allowed the arm to move too far under load.","橡膠本身有一定彈性。可請技師展示橡膠有否撕裂、與金屬分離，或令控制臂在受力時出現過度移動。","橡胶本身有一定弹性。可以请技师展示橡胶是否撕裂、与金属分离，或导致控制臂在受力时移动过多。","고무가 조금 움직이는 것은 정상입니다. 고무가 찢어졌는지, 금속에서 떨어졌는지, 힘이 가해질 때 암이 너무 많이 움직이는지 보여 달라고 하세요."],
  benefit:["Check the estimate for the part the shop plans to fit. For a torn control arm bushing, a complete arm with bushings already installed can save the labour of pressing them in separately.","請查看報價單上列明的更換部件。若控制臂襯套撕裂，更換已裝好襯套的控制臂總成，可省去單獨壓裝襯套的工序。","请查看报价单上列出的更换部件。如果控制臂衬套撕裂，更换已装好衬套的控制臂总成可以省去单独压装衬套的工序。","견적서에서 어떤 부품을 교환하는지 확인하세요. 컨트롤 암 부싱이 찢어졌을 때 새 부싱이 장착된 암으로 교환하면 부싱을 따로 압입하는 작업을 줄일 수 있습니다."],
  wait:["A badly torn bushing can let metal parts touch, making bumps louder and putting extra strain on nearby joints. Have new handling changes checked promptly.","襯套嚴重撕裂時，金屬部件可能互相碰撞，令行車噪音增加，鄰近接頭亦會承受更大負荷。操控如有變化，應盡快檢查。","衬套严重撕裂时，金属部件可能互相碰撞，导致异响并增加附近接头的负担。操控如有变化，应尽快检查。","부싱이 심하게 찢어지면 금속끼리 닿아 요철에서 소음이 커지고 주변 조인트에 부담이 갈 수 있습니다. 주행 감각이 달라졌다면 바로 점검받으세요."],
  symptoms:["You may feel more vibration through the floor or hear a dull knock as the car starts or stops. The location helps narrow down which bushing to check.","起步或停車時可能有悶響，或腳下感到較強震動。指出聲音或震動的位置，有助技師找出要檢查的襯套。","起步或停车时可能有闷响，或脚下感到更强的振动。指出声音或振动的位置有助于技师确定要检查的衬套。","출발하거나 멈출 때 둔탁한 소리가 나거나 바닥에서 진동이 더 크게 느껴질 수 있습니다. 어느 쪽인지 알려 주면 점검할 부싱을 찾는 데 도움이 됩니다."],
  question:["How much movement is normal?","襯套有多少活動幅度才算正常？","衬套有多大活动幅度才算正常？","부싱은 얼마나 움직여야 정상인가요?"],
  sources:[["Delphi · Suspension bushings","https://www.delphiautoparts.com/resource-center/article/understanding-suspension-bushes"],["Delphi · Steering and suspension wear","https://www.delphiautoparts.com/resource-center/article/driving-a-car-with-worn-steering-and-suspension-parts"]],
  brief:["Bushings","襯套","衬套","부싱"]
 },
 {
  key:"bj",
  code:"zJ",
  aliases:["ball joint","ball joints","balljoint","balljoints","suspension ball joint","suspension ball joints","LBJ","UBJ","懸掛球頭","悬架球头","볼조인트"],
  keywords:"upper lower 波子 下球头 上球头 上球頭 下球頭",
  names:["Ball joint replacement","更換懸掛球頭","更换悬架球头","볼 조인트 교환"],
  cut:["replacement","懸掛球頭","悬架球头","볼 조인트"],
  tags:[["Ball stud","球頭銷","球头销","볼 스터드"],["Socket","球座","球座","소켓"]],
  what:["The rounded end of a stud pivots in a socket. At a front wheel this lets the steering knuckle turn while the suspension moves up and down.","球頭銷圓形的一端可以在球座內轉動。在前輪，這個接頭讓轉向節在懸掛上下活動時仍可轉動。","球头销圆形的一端可以在球座内转动。在前轮，这个接头让转向节在悬架上下运动时仍能转动。","볼 스터드의 둥근 끝이 소켓 안에서 움직입니다. 앞바퀴에서는 서스펜션이 오르내리는 중에도 이 관절 덕분에 바퀴의 방향을 바꿀 수 있습니다."],
  why:["A ball joint needs to pivot smoothly. The technician checks how far the stud shifts in its socket using the test and limits specified for your suspension.","球頭需要轉動順暢。技師會按照原廠為這款懸掛指定的檢查方法和限值，判斷球頭銷在球座內的間隙是否過大。","球头需要转动顺畅。技师会按照厂家为这款悬架指定的检查方法和限值，判断球头销在球座内的间隙是否过大。","볼 조인트는 부드럽게 회전해야 합니다. 정비사는 해당 차량의 점검 절차에 따라 소켓 안에서 스터드가 움직이는 양을 측정하고 허용 기준과 비교합니다."],
  benefit:["Replacing a worn joint removes excess play at that pivot. Some joints fit separately, while others are part of the control arm assembly.","更換已磨損的球頭能消除接合處過大的間隙。部分球頭可以單獨更換，有些則需連同控制臂一起更換。","更换磨损的球头能消除连接处过大的间隙。部分球头可以单独更换，有些则需要连同控制臂一起更换。","마모된 조인트를 교환하면 연결부의 과도한 유격이 사라집니다. 차종에 따라 조인트만 교환할 수도 있고 컨트롤 암과 함께 교환해야 할 수도 있습니다."],
  wait:["A badly worn joint can separate and cause loss of control. If the shop confirms a risk of separation, have the car towed before driving again.","嚴重磨損的球頭可能脫開，令車輛失控。若技師確認有脫開風險，請勿繼續駕駛，應安排拖車。","严重磨损的球头可能脱开，导致车辆失控。如果技师确认有脱开风险，请勿继续驾驶，应安排拖车。","마모가 심하면 조인트가 빠져 차량을 제어할 수 없게 될 수 있습니다. 정비사가 이탈 위험을 확인했다면 운전하지 말고 견인을 요청하세요."],
  symptoms:["You may hear a clunk on bumps or notice the steering wander. Have the suspension inspected promptly if either develops.","經過顛簸路面時可能聽到撞擊聲，或行車時方向不穩。若出現這些徵兆，應盡快檢查懸掛。","经过颠簸路面时可能听到撞击声，或行驶时方向不稳。出现这些症状时应尽快检查悬架。","요철을 지날 때 덜컹 소리가 나거나 차가 똑바로 가지 않을 수 있습니다. 이런 증상이 나타나면 바로 서스펜션을 점검받으세요."],
  question:["How does the shop check a ball joint?","技師如何檢查球頭？","技师如何检查球头？","볼 조인트는 어떻게 점검하나요?"],
  sources:[["MOOG · Checking ball joint play","https://www.moogparts.com/en-eu/support/the-problem-solver/technical-support/educational-articles/check-worn-ball-joints.html"],["Mevotech · Integrated and separate joints","https://www.mevotech.com/article/unitized-aluminum-control-arms/"],["Delphi · Steering and suspension wear","https://www.delphiautoparts.com/resource-center/article/driving-a-car-with-worn-steering-and-suspension-parts"]],
  brief:["Ball joint","球頭","球头","볼 조인트"]
 },
 {
  key:"sl",
  code:"zN",
  aliases:["stabilizer link","stabilizer links","stabilizer bar link","stabilizer bar links","stabiliser link","stabiliser links","stabiliser bar link","stabiliser bar links","sway bar link","sway bar links","sway bar end link","sway bar end links","sway link","sway links","swaybar link","swaybar links","end link","end links","endlink","endlinks","anti roll bar link","anti roll bar links","drop link","drop links","防倾杆连杆","平衡桿連桿","활대링크"],
  keywords:"antiroll swaybar stabilizer endlinks 李仔串 平衡杆小拉杆 스테빌라이저",
  names:["Stabilizer link replacement","更換防傾桿連桿","更换稳定杆连杆","스태빌라이저 링크 교환"],
  cut:["replacement","防傾桿連桿","稳定杆连杆","링크"],
  tags:[["Stabilizer bar","防傾桿","稳定杆","스태빌라이저 바"],["End link","連桿","连杆","링크"]],
  what:["A short link connects the suspension to the end of the stabilizer bar, also called a sway bar. The bar helps limit how far the body leans in a turn.","短連桿把懸掛部件與防傾桿末端連接起來。車輛轉彎時，防傾桿有助減少車身側傾。","短连杆把悬架部件与稳定杆末端连接起来。车辆转弯时，稳定杆有助于减少车身侧倾。","짧은 링크가 서스펜션과 스태빌라이저 바의 끝을 연결합니다. 활대라고도 부르는 이 바는 코너를 돌 때 차체가 기우는 정도를 줄여 줍니다."],
  why:["A loose joint at either end of the link can rattle on uneven pavement. The bar also sits in separate bushings, so the shop checks where the movement starts.","連桿任何一端的接頭鬆動，駛過不平路面時都可能發出響聲。防傾桿另有固定襯套，技師會檢查鬆動源自哪個部位。","连杆两端的接头松动，在不平路面上都可能发出异响。稳定杆还有独立的固定衬套，技师会检查松动来自哪个部位。","링크 양쪽 끝의 조인트가 헐거우면 고르지 않은 길에서 달그락거릴 수 있습니다. 바를 고정하는 부싱도 따로 있어 정비사는 어느 부분이 흔들리는지 확인합니다."],
  benefit:["A new link reconnects the bar firmly to the suspension. If the bar and its mounting bushings are sound, those parts can stay in place.","新連桿能令防傾桿與懸掛重新穩固連接。若防傾桿及其固定襯套狀態良好，便可繼續使用。","新连杆能让稳定杆与悬架重新稳固连接。如果稳定杆及其固定衬套状态良好，就可以继续使用。","링크를 교환하면 바와 서스펜션이 다시 단단하게 연결됩니다. 바와 고정 부싱에 이상이 없다면 그대로 사용할 수 있습니다."],
  wait:["A broken link can let the body lean more during turns or lane changes. If the car feels unstable, pull over safely and arrange assistance.","連桿斷裂可令車輛在轉彎或轉線時更為側傾。如感到車身不穩，請在安全處停車並求助。","连杆断裂可能让车辆在转弯或变道时侧倾加大。如感觉车身不稳，请在安全处停车并求助。","링크가 부러지면 회전하거나 차선을 바꿀 때 차체가 더 기울 수 있습니다. 차가 불안정하다면 안전한 곳에 정차하고 도움을 요청하세요."],
  symptoms:["Listen for a light rattle as one wheel crosses a small bump. Other loose suspension parts can make a similar noise.","單邊車輪駛過小凸起時，可能聽到輕微而連續的敲擊聲。其他懸掛部件鬆動時也會發出類似聲音。","一侧车轮驶过小凸起时，可能听到轻微而连续的敲击声。其他悬架部件松动时也会发出类似声音。","한쪽 바퀴만 작은 턱을 넘을 때 가볍게 달그락거릴 수 있습니다. 다른 서스펜션 부품이 헐거워져도 비슷한 소리가 납니다."],
  question:["Is the noise from the link or the bushing?","響聲來自連桿還是襯套？","异响来自连杆还是衬套？","링크와 부싱 중 어디에서 소리가 나나요?"],
  sources:[["MOOG · Stabilizer links","https://www.moogparts.com/parts-matter/Symptoms-of-Bad-Sway-Bar-Links.html"],["Delphi · Links and bar bushings","https://www.delphiautoparts.com/en-gb/mom/need-to-know/article/symptoms-of-a-bad-anti-roll-bar-link"],["Delphi · Steering and suspension wear","https://www.delphiautoparts.com/resource-center/article/driving-a-car-with-worn-steering-and-suspension-parts"]],
  brief:["Stabilizer link","防傾桿連桿","稳定杆连杆","활대 링크"]
 },
 {
  key:"te",
  code:"zY",
  aliases:["tie rod","tie rods","tie rod end","tie rod ends","tie rod assembly","tie rod assemblies","tierod","tierods","steering tie rod","steering tie rods","轉向拉桿","转向拉杆","拉杆球头","타이로드 엔드"],
  keywords:"inner outer rack end 方向機拉桿 转向拉杆球头 타이 로드 엔드",
  names:["Tie rod replacement","更換轉向拉桿","更换转向横拉杆","타이로드 교환"],
  cut:["replacement","轉向拉桿","转向横拉杆","타이로드"],
  tags:[["Inner tie rod","內拉桿","内拉杆","안쪽 타이로드"],["Outer end","外拉桿球頭","外拉杆球头","타이로드 엔드"]],
  what:["When you turn the steering wheel, the steering rack pushes one tie rod and pulls the other. Each outer end connects to the part that turns a front wheel.","轉動方向盤時，轉向齒條推動一邊的拉桿，同時拉動另一邊的拉桿。外拉桿球頭連接轉向節，帶動前輪轉向。","转动方向盘时，转向齿条推动一侧的拉杆，同时拉动另一侧的拉杆。外拉杆球头连接转向节，带动前轮转向。","운전대를 돌리면 스티어링 랙이 한쪽 타이로드를 밀고 반대쪽을 당깁니다. 바깥쪽 끝은 앞바퀴 방향을 바꾸는 너클에 연결됩니다."],
  why:["Wear can develop at the inner joint near the steering rack or the outer end beside the wheel. Ask the technician to show which joint moves before the wheel responds.","靠近轉向齒條的內接頭或車輪旁的外球頭都可能磨損。可請技師示範車輪尚未轉動時，哪個接頭已出現多餘間隙。","靠近转向齿条的内接头或车轮旁的外球头都可能磨损。可以请技师展示车轮尚未转动时，哪个接头已有多余间隙。","스티어링 랙 쪽 안쪽 조인트와 바퀴 쪽 바깥 조인트 모두 마모될 수 있습니다. 바퀴가 반응하기 전에 어느 조인트에 유격이 생기는지 보여 달라고 하세요."],
  benefit:["Replacing the worn section restores a firm steering connection. Tie rod length affects toe, the direction the wheels point, so the shop checks alignment after the repair.","更換已磨損的部分有助恢復準確轉向。拉桿長度影響車輪向內或向外的角度，即前束角，所以維修後需檢查車輪定位。","更换磨损的部分有助于恢复准确转向。拉杆长度会影响车轮向内或向外的角度，即前束角，因此维修后需要检查车轮定位。","마모된 부분을 교환하면 조향 장치의 연결이 다시 단단해집니다. 타이로드 길이가 바퀴 앞쪽이 안팎으로 벌어지는 각도인 토에 영향을 주므로 수리 후 휠 얼라인먼트를 확인합니다."],
  wait:["A separated tie rod can leave one wheel unable to follow your steering. If steering suddenly feels loose or unresponsive, stop safely and have the car towed.","拉桿一旦脫開，車輪可能無法跟隨方向盤轉動。若方向盤突然鬆動或轉向失去反應，請在安全處停車並安排拖車。","拉杆一旦脱开，车轮可能无法跟随方向盘转动。如果方向盘突然松动或转向失去响应，请在安全处停车并安排拖车。","타이로드가 빠지면 한쪽 바퀴가 운전대를 따라 움직이지 않을 수 있습니다. 갑자기 운전대가 헐거워지거나 반응하지 않으면 안전한 곳에 정차하고 견인을 요청하세요."],
  symptoms:["A knock when turning, loose steering or wear on one edge of a tire can point to a problem. Have the steering checked right away.","轉向時有敲擊聲、方向盤鬆動，或輪胎單邊磨損，都可能是警號。應立即檢查轉向系統。","转向时有敲击声、方向盘松动，或轮胎单侧磨损，都可能是警示信号。应立即检查转向系统。","회전할 때 나는 소리, 헐거운 운전대 또는 타이어 한쪽 마모는 이상 신호일 수 있습니다. 즉시 조향 장치를 점검받으세요."],
  question:["Is it the inner tie rod or the outer end?","是內拉桿還是外拉桿球頭磨損？","是内拉杆还是外拉杆球头磨损？","안쪽 타이로드와 바깥쪽 엔드 중 어디가 닳았나요?"],
  sources:[["MOOG · Tie rods","https://www.moogparts.com/parts-matter/all-about-tie-rods.html"],["MOOG · Tie rods and alignment","https://www.moogparts.com/content/dam/marketing/emea/moog/pdf/competitor-tests/Competitor-Test-Axial-Rod.pdf#page=1"],["Delphi · Steering and suspension wear","https://www.delphiautoparts.com/resource-center/article/driving-a-car-with-worn-steering-and-suspension-parts"]],
  brief:["Tie rod","轉向拉桿","转向拉杆","타이로드"]
 },
 {
  key:"ax",
  code:"zX",
  aliases:["CV axle","CV axles","CV axle assembly","CV axle assemblies","CV shaft","CV shafts","CV axle shaft","CV axle shafts","half shaft","half shafts","halfshaft","halfshafts","drive axle half shaft","CV half shaft","constant velocity axle","傳動半軸","半轴总成","등속조인트 샤프트"],
  keywords:"axles driveshaft drive shaft assembly 半軸 半轴 구동축",
  names:["CV axle replacement","更換傳動半軸總成","更换驱动半轴总成","드라이브 샤프트 교환"],
  cut:["replacement","傳動半軸總成","驱动半轴总成","교환"],
  tags:[["Axle shaft","半軸本體","半轴杆","구동축"],["Outer CV joint","外側等速萬向節","外球笼","바깥쪽 등속 조인트"]],
  what:["A CV axle, also called a half shaft, carries power to one wheel. A constant velocity (CV) joint at each end lets the shaft change angle as the wheel moves up and down.","傳動半軸將動力傳到其中一個驅動輪。兩端各有一個等速萬向節，讓半軸隨車輪上下移動而改變角度。","驱动半轴将动力传给一个驱动轮。两端各有一个等速万向节，俗称球笼，让半轴随车轮上下移动而改变角度。","드라이브 샤프트는 구동 바퀴 하나에 동력을 전달합니다. 양 끝에 있는 등속 조인트 덕분에 바퀴가 위아래로 움직일 때 축의 각도가 달라질 수 있습니다."],
  why:["A bent shaft or wear in both joints can make a complete axle the better repair. If only one joint is worn, ask whether it’s available separately and compare the installed prices.","若軸身彎曲或兩端的萬向節都已磨損，更換整條半軸可能較合適。若只有一端磨損，可詢問能否單獨更換萬向節，並比較兩種做法連工包料的費用。","如果轴身弯曲或两端的球笼都已磨损，更换整根半轴可能更合适。如果只有一端磨损，可以询问能否单独更换球笼，再比较两种方案的工时费和配件费总额。","축이 휘었거나 양쪽 조인트가 모두 마모됐다면 샤프트 전체를 교환하는 편이 나을 수 있습니다. 한쪽만 닳았다면 조인트를 따로 구할 수 있는지 묻고 공임을 포함한 총비용을 비교해 보세요."],
  benefit:["A complete assembly replaces the shaft, both joints and their protective boots on the affected side. This can stop a shudder caused by wear in that axle.","更換總成會一併換掉受影響一側的軸身、兩端的萬向節及防塵套，有助消除該半軸磨損引起的抖動。","更换总成会一并换掉故障一侧的轴身、内外球笼和防尘套，有助于消除这根半轴磨损引起的抖动。","문제가 있는 쪽의 샤프트를 통째로 교환하면 축과 양 끝의 조인트, 보호 부트가 함께 바뀝니다. 이 부품의 마모로 생긴 떨림을 줄일 수 있습니다."],
  wait:["A broken axle can leave the car unable to move. If the car suddenly loses drive or shakes violently, pull over safely and arrange a tow.","半軸斷裂可能令車輛無法行駛。若行車時突然失去驅動力或車身劇烈震動，請在安全地點停車並安排拖車。","半轴断裂可能导致车辆无法行驶。如果行驶中突然失去驱动力或车身剧烈抖动，请在安全地点停车并安排拖车。","축이 부러지면 차가 움직이지 않을 수 있습니다. 주행 중 갑자기 구동력이 사라지거나 차가 심하게 떨리면 안전한 곳에 정차한 뒤 견인을 요청하세요."],
  symptoms:["You may feel a shudder as you accelerate or hear a clunk when you lift off the accelerator. Worn engine mounts can also cause shaking.","加速時車身可能抖動，鬆開油門時可能聽到一下撞擊聲。引擎腳老化亦可引起抖動。","加速时车身可能抖动，松开加速踏板时可能听到咯噔一声。发动机支架老化也可能引起抖动。","가속할 때 차가 떨리거나 가속 페달에서 발을 뗄 때 덜컹 소리가 날 수 있습니다. 엔진 마운트가 닳아도 차가 떨릴 수 있습니다."],
  question:["Why replace the whole axle?","為甚麼要更換整條半軸？","为什么要更换整根半轴？","왜 샤프트 전체를 교환하나요?"],
  sources:[["GKN · CV joint and boot inspection","https://www.gknautomotive.com/media/jtgleypo/workshop_tips_spidan_cv_gb.pdf"],["GSP · CV axle noise and vibration","https://gspnorthamerica.com/blogs/news/vehicle-vibrates-when-accelerating-causes-repair-options"],["GSP · How a CV axle works","https://gspnorthamerica.com/blogs/news/cv-axle-vs-driveshaft-what-s-the-difference-and-which-one-is-failing"]],
  brief:["CV axle","傳動半軸","驱动半轴","드라이브 샤프트"]
 },
 {
  key:"bo",
  code:"zF",
  aliases:["CV boot","CV boots","CV axle boot","CV axle boots","CV joint boot","CV joint boots","CV shaft boot","CV shaft boots","CV boot set","axle boot kit","axle boot","axle boots","half shaft boot","half shaft boots","CV boot kit","CV gaiter","CV gaiters","driveshaft boot","drive shaft boot","傳動軸防塵套","球笼防尘套","球笼套","등속조인트 부트"],
  keywords:"inner outer torn leaking grease gaiter 防塵套 防尘套 等速接頭防塵套 구동축 고무 부츠",
  names:["CV axle boot replacement","更換半軸防塵套","更换半轴防尘套","등속 조인트 부트 교환"],
  cut:["replacement","半軸防塵套","半轴防尘套","교환"],
  tags:[["CV boot","防塵套","防尘套","보호 부트"],["Split in boot","防塵套裂口","防尘套裂口","찢어진 부분"]],
  what:["The flexible, ribbed cover at each end of the axle is called a boot. It seals grease inside the constant velocity (CV) joint and keeps water and grit out.","半軸兩端各有一個可伸縮的波紋防塵套，將潤滑脂留在等速萬向節內，並阻隔水分和沙粒。","半轴两端各有一个能伸缩的波纹防尘套，既能把润滑脂留在等速万向节（球笼）内，又能挡住水和沙粒。","구동축 양 끝에 있는 주름진 덮개를 부트라고 합니다. 등속 조인트가 움직일 때도 그리스가 새지 않도록 하고 물과 모래가 들어오는 것을 막아 줍니다."],
  why:["If the split is caught early and the joint is still in good condition, a boot alone may be enough. Ask whether the technician found grit, damaged surfaces or excess movement inside the joint.","若及早發現裂口，而萬向節仍然完好，可能只需更換防塵套。可向技師了解節內有沒有沙粒、表面損傷或間隙過大的情況。","如果及早发现裂口，球笼仍然完好，可能只需更换防尘套。可以问技师球笼内是否混入了沙粒，内部表面有没有损伤、间隙是否过大。","찢어진 부위를 일찍 발견했고 조인트가 양호하다면 부트만 바꿔도 됩니다. 조인트 안에 이물질이 들어갔는지, 표면에 손상이 있거나 유격이 지나치게 크지는 않은지 확인해 달라고 하세요."],
  benefit:["The technician cleans and inspects the joint, adds the specified grease and secures a new boot with clamps. This protects the joint while keeping the original axle.","技師會清潔並檢查萬向節，加入指定的潤滑脂，再用束環固定新防塵套。這樣既能保護萬向節，又可保留原有半軸。","技师会清洁并检查球笼，加注规定的润滑脂，再用卡箍固定新防尘套。这样既能保护球笼，又可以保留原来的半轴。","정비사가 조인트를 세척·점검한 뒤 규격에 맞는 그리스를 채우고 새 부트를 밴드로 고정합니다. 기존 구동축을 그대로 쓰면서 조인트를 보호할 수 있습니다."],
  wait:["Grease can escape through a split while dirt gets in. Once the joint’s metal surfaces wear away, a new boot can’t repair them. The joint or axle may then need replacement.","潤滑脂會從裂口漏出，沙塵亦可從裂口進入。萬向節的金屬表面一旦磨損，換新防塵套也無法修復，屆時可能要更換萬向節或整條半軸。","润滑脂会从裂口漏出，泥沙也会从裂口进入。球笼内部的金属表面一旦磨损，换新防尘套也无法修复，届时可能要更换球笼或整根半轴。","찢어진 틈으로 그리스가 새고 이물질이 들어갑니다. 조인트의 금속 표면이 이미 닳았다면 새 부트를 씌워도 복구되지 않아 조인트나 구동축을 교환해야 할 수 있습니다."],
  symptoms:["You might see thick grease on the inside of the wheel or on nearby suspension parts. A boot can split before you hear any noise.","輪圈內側或附近的懸掛零件可能沾有濃稠的潤滑脂。即使未聽到異響，防塵套也可能已經裂開。","轮辋内侧或附近的悬架部件可能沾有黏稠的润滑脂。即使还没有异响，防尘套也可能已经裂开。","휠 안쪽이나 주변 서스펜션 부품에 끈적한 그리스가 묻어 있을 수 있습니다. 소음이 없어도 부트가 찢어져 있을 수 있습니다."],
  question:["Can I replace just the boot?","可以只換防塵套嗎？","可以只换防尘套吗？","부트만 교환해도 되나요?"],
  sources:[["Mevotech · CV boot inspection","https://www.mevotech.com/wp-content/uploads/2026/10/mevotech-tips-importance-of-frequent-cv-boot-inspection.pdf#page=1"],["GKN · CV joint and boot inspection","https://www.gknautomotive.com/media/jtgleypo/workshop_tips_spidan_cv_gb.pdf"]],
  brief:["CV boot","半軸防塵套","半轴防尘套","조인트 부트"]
 },
 {
  key:"cj",
  code:"zQ",
  aliases:["CV joint","CV joints","CVJ","constant velocity joint","constant velocity joints","CV axle joint","CV axle joints","等速接頭","等速万向节","球笼","등속조인트","등속 조인트"],
  keywords:"inner outer clicking 萬向節 等速節 조인트",
  names:["CV joint replacement","更換等速萬向節","更换等速万向节（球笼）","등속 조인트 교환"],
  cut:["replacement","等速萬向節","等速万向节（球笼）","교환"],
  tags:[["Steel balls","鋼珠","钢球","쇠구슬"],["Joint housing","萬向節外殼","球笼外壳","조인트 하우징"]],
  what:["A constant velocity (CV) joint lets the axle deliver power at an angle. In the outer joint shown here, steel balls move along grooves inside the housing as the wheel turns to steer.","等速萬向節讓半軸在角度改變時仍可傳遞動力。圖中是外側萬向節，車輪轉向時，鋼珠會沿着外殼內的凹槽移動。","等速万向节俗称球笼，让半轴在角度变化时仍能传递动力。图中是外球笼，车轮转向时，钢球沿着外壳内的沟槽移动。","등속 조인트는 구동축이 비스듬한 상태에서도 동력을 전달합니다. 그림과 같은 바깥쪽 조인트에서는 바퀴의 방향이 바뀔 때 쇠구슬이 하우징 안의 홈을 따라 움직입니다."],
  why:["As the balls pass over pits in worn grooves, they can make a rhythmic click. Ask which joint showed wear and how the technician traced the sound to it.","當鋼珠經過凹槽內磨蝕的小坑時，可能發出有節奏的咔咔聲。可請技師說明哪個萬向節有磨損，以及如何確認聲音來自該處。","钢球经过沟槽内磨出的小坑时，可能发出有节奏的咔咔声。可以请技师说明哪个球笼出现了磨损，以及如何确认声音来自这里。","쇠구슬이 마모로 패인 곳을 지날 때마다 딱딱 소리가 날 수 있습니다. 어느 쪽 조인트가 닳았는지, 소리가 그곳에서 나는지 어떻게 확인했는지 물어보세요."],
  benefit:["If the joint is available separately and the rest of the axle is sound, the technician can fit a new joint, grease and boot while keeping the shaft and the other joint.","若萬向節可單獨更換，半軸其餘部分亦完好，技師便可換上新的萬向節和防塵套，加入潤滑脂，保留原有軸身及另一端的萬向節。","如果球笼可以单独更换，半轴其余部分状况良好，技师就能装上新球笼和防尘套，加注润滑脂，保留原来的轴身和另一端的球笼。","조인트를 따로 구할 수 있고 나머지 부품이 양호하다면 해당 조인트와 부트만 교환하고 새 그리스를 채웁니다. 축과 반대쪽 끝의 조인트는 그대로 쓸 수 있습니다."],
  wait:["Wear can worsen until the joint can no longer turn the wheel. If the car loses drive or starts shaking severely, pull over safely and arrange a tow.","磨損加劇後，萬向節可能無法再帶動車輪。若車輛失去驅動力或車身劇烈震動，請在安全地點停車並安排拖車。","磨损加剧后，球笼可能无法再带动车轮。如果车辆失去驱动力或车身剧烈抖动，请在安全地点停车并安排拖车。","마모가 심해지면 조인트가 바퀴에 동력을 전달하지 못할 수 있습니다. 구동력이 사라지거나 차가 심하게 떨리면 안전한 곳에 정차한 뒤 견인을 요청하세요."],
  symptoms:["An outer joint may click repeatedly through a tight turn. A worn inner joint can cause a shudder under acceleration. Other faults can feel similar.","急彎時外側萬向節可能連續發出咔咔聲。內側萬向節磨損則可能令車身在加速時抖動，其他故障也可有類似徵兆。","转急弯时外球笼可能连续发出咔咔声。内球笼磨损可能导致加速时车身抖动，其他故障也可能有类似表现。","바퀴를 많이 꺾고 돌 때 바깥쪽 조인트에서 딱딱 소리가 이어질 수 있습니다. 안쪽 조인트가 닳으면 가속할 때 차가 떨릴 수 있지만 다른 원인도 있습니다."],
  question:["Why does it click when I turn?","為甚麼轉彎時會有咔咔聲？","为什么转弯时会有咔咔声？","왜 방향을 틀 때 딱딱 소리가 나나요?"],
  sources:[["GKN · CV joint and boot inspection","https://www.gknautomotive.com/media/jtgleypo/workshop_tips_spidan_cv_gb.pdf"],["GSP · CV axle noise and vibration","https://gspnorthamerica.com/blogs/news/vehicle-vibrates-when-accelerating-causes-repair-options"]],
  brief:["CV joint","等速萬向節","球笼","등속 조인트"]
 },
 {
  key:"wh",
  code:"zG",
  aliases:["wheel bearing","wheel bearings","wheel hub bearing","wheel hub bearings","wheel hub assembly","wheel hub assemblies","hub bearing","hub bearings","hub and bearing assembly","wheel bearing and hub assembly","wheel bearing hub assembly","wheel hub and bearing","wheel bearing assembly","wbrg","車輪啤令","车轮轴承","허브 베어링"],
  keywords:"wheelbearing hub assemblies bearing humming 啤令 軸承 轮毂 轴承 허브 휠베어링",
  names:["Wheel bearing replacement","更換車輪軸承","更换轮毂轴承","휠 베어링 교환"],
  cut:["replacement","車輪軸承","轮毂轴承","교환"],
  tags:[["Wheel hub","輪轂","轮毂","휠 허브"],["Bearing","軸承","轴承","베어링"]],
  what:["The wheel bolts to a hub. Inside the bearing, small balls or rollers carry the vehicle’s weight while letting the hub spin smoothly.","車輪固定在輪轂上。軸承內的小鋼珠或滾子承托車輛重量，讓輪轂順暢轉動。","车轮固定在轮毂上。轴承内的钢球或滚子承受车身重量，让轮毂平稳转动。","바퀴는 휠 허브에 고정됩니다. 베어링 안에 있는 작은 볼이나 롤러가 차량의 무게를 받치면서 허브가 부드럽게 돌도록 해 줍니다."],
  why:["Uneven tire wear can sound like a worn bearing. The technician checks the tires, then checks each hub for noise, roughness as it turns and excessive movement.","輪胎磨損不均也會發出類似軸承磨損的聲音。技師會先檢查輪胎，再逐一檢查輪轂轉動時有沒有異響、卡澀或過度鬆動。","轮胎磨损不均也会发出类似轴承磨损的声音。技师会先检查轮胎，再逐一检查轮毂转动时是否有异响、卡涩或过度松动。","타이어가 고르지 않게 닳아도 베어링 소음과 비슷한 소리가 납니다. 정비사는 타이어를 살핀 뒤 각 허브를 돌려 보며 소음이나 걸리는 느낌이 있는지, 유격이 지나치게 큰지 확인합니다."],
  benefit:["Replacing the worn bearing lets the wheel turn smoothly again. On some vehicles the bearing and hub come as one unit, so the estimate may list a hub assembly.","更換磨損的軸承可讓車輪恢復順暢轉動。有些車款的軸承與輪轂是一體式設計，所以報價單上可能會列出輪轂總成。","更换磨损的轴承能让车轮恢复平稳转动。有些车型的轴承和轮毂做成一体，所以报价单上可能会列出轮毂总成。","마모된 베어링을 교환하면 바퀴가 다시 부드럽게 돕니다. 차종에 따라 베어링과 허브가 일체형이라 견적서에 허브 어셈블리로 표시될 수 있습니다."],
  wait:["A badly worn bearing can let the wheel wobble and affect steering. If a wheel wobbles or the car is hard to control, pull over safely and arrange a tow.","軸承嚴重磨損可令車輪搖晃，影響轉向。若車輪搖晃或車輛難以操控，請在安全地點停車並安排拖車。","轴承严重磨损可能使车轮晃动，影响转向。如果车轮晃动或车辆难以操控，请在安全地点停车并安排拖车。","베어링이 심하게 닳으면 바퀴가 흔들려 조향에 영향을 줄 수 있습니다. 바퀴가 흔들리거나 차를 제어하기 어렵다면 안전한 곳에 정차한 뒤 견인을 요청하세요."],
  symptoms:["A low hum or rumble may grow louder as road speed rises. The sound can change as the car follows a gentle bend.","車速愈高，低沉的嗡嗡聲或隆隆聲可能愈明顯。駛過緩彎時，聲音亦可能有所變化。","车速越高，低沉的嗡嗡声或隆隆声可能越明显。驶过缓弯时，声音也可能发生变化。","속도가 올라갈수록 낮게 웅웅거리는 소리가 커질 수 있습니다. 완만한 굽은 길을 지날 때 소리가 달라지기도 합니다."],
  question:["Is that hum coming from a bearing or a tire?","嗡嗡聲來自軸承還是輪胎？","嗡嗡声来自轴承还是轮胎？","웅웅거리는 소리는 베어링과 타이어 중 어디서 나나요?"],
  sources:[["Timken · Checking a hub bearing","https://www.timken.com/wp-content/uploads/2017/08/LV3-Checking-Hub-Assembly.pdf#page=1"],["Timken · Wheel bearing symptoms","https://www.timken.com/wp-content/uploads/2017/08/LV5-Symptoms-of-a-Worn-Wheel-Hub-Bearing.pdf#page=1"],["MOOG · Wheel hub assemblies","https://www.moogparts.com/en-ca/parts-matter/all-about-hub-assemblies.html"]],
  brief:["Wheel bearing","車輪軸承","轮毂轴承","휠 베어링"]
 },
 {
  key:"rad",
  code:"zP",
  aliases:["radiator","rad","engine radiator","radiator assembly","engine cooling radiator","散熱器","散热器","水箱","引擎水箱","发动机水箱","라디에이터","라디에이터 교체"],
  keywords:"replace leaking leaks coolant antifreeze overheating cracked tank seam cooling fins 滲漏 漏水 過熱 过热 누수 과열",
  names:["Radiator replacement","更換水箱（散熱器）","更换散热器（水箱）","라디에이터 교환"],
  cut:["replacement","水箱","散热器","교환"],
  tags:[["Cooling fins","散熱鰭片","散热片","냉각 핀"],["Leaking seam","接縫滲漏","接缝渗漏","이음부 누수"]],
  what:["Hot coolant from the engine flows through thin tubes in the radiator. As air passes between the metal fins, it carries heat away. The cooled fluid then returns to the engine.","引擎的高溫冷卻液流經水箱內的細管。空氣穿過金屬散熱鰭片時帶走熱力，降溫後的冷卻液再流回引擎。","发动机的高温冷却液流经散热器内的细管。空气穿过金属散热片时带走热量，降温后的冷却液再流回发动机。","엔진에서 뜨거워진 냉각수가 라디에이터의 가느다란 관을 통과합니다. 금속 핀 사이로 공기가 지나가며 열을 빼앗고, 식은 냉각수는 엔진으로 돌아갑니다."],
  question:["Does the radiator need replacing, or is it a hose?","漏水的是水箱還是水喉？","是散热器漏了，还是水管漏了？","라디에이터에서 새나요, 호스에서 새나요?"],
  why:["A leaking hose can leave coolant on a perfectly good radiator. A pressure test helps trace the leak. Replacement may be needed if a tank is cracked, a seam leaks or a blockage inside the radiator keeps it from cooling the engine.","水喉滲漏也會令完好的水箱沾上冷卻液。技師可透過加壓測試找出漏點。若水箱的側槽破裂、接縫滲漏，或內部堵塞影響散熱，便可能需要更換水箱。","水管渗漏也会让完好的散热器沾上冷却液。技师可通过加压测试找到漏点。如果散热器侧水室开裂、接缝渗漏，或内部堵塞影响散热，就可能需要更换散热器。","호스에서 샌 냉각수가 멀쩡한 라디에이터에 묻기도 합니다. 압력 검사로 누수 지점을 찾을 수 있습니다. 탱크에 금이 갔거나 이음부가 새거나 내부가 막혀 열을 충분히 식히지 못하면 라디에이터 교환이 필요할 수 있습니다."],
  benefit:["Fresh coolant alone can’t seal a cracked tank. Replacing the damaged radiator restores cooling. The technician refills the system with the specified coolant, removes trapped air and checks for leaks.","單換冷卻液無法修補水箱裂縫。換上新水箱可恢復散熱能力。技師會注入指定的冷卻液、排出系統內的空氣，再檢查有沒有滲漏。","单换冷却液无法修补水室裂缝。更换受损的散热器能恢复散热能力。技师会加注规定的冷却液、排出系统内的空气，再检查有无泄漏。","냉각수만 바꿔서는 탱크의 균열을 막을 수 없습니다. 손상된 라디에이터를 교환하면 냉각 성능이 회복됩니다. 정비사는 규격에 맞는 냉각수를 채우고 공기를 뺀 뒤 누수 여부를 확인합니다."],
  symptoms:["You might notice dried coolant along a seam, a puddle under the front of the car or a rising temperature gauge. A small leak may only appear when the system is under pressure.","水箱接縫可能有乾涸的冷卻液痕跡，車頭下方可能有積液，水溫錶讀數亦可能升高。輕微滲漏有時只在系統加壓後才出現。","散热器接缝处可能有干涸的冷却液痕迹，车头下方可能有积液，水温表读数也可能升高。轻微渗漏有时只在系统加压后才出现。","이음부에 냉각수가 말라붙은 자국이 남거나 차 앞쪽 바닥에 액체가 고이고 수온계가 평소보다 높게 올라갈 수 있습니다. 작은 누수는 압력이 걸릴 때만 나타나기도 합니다."],
  wait:["Overheating can seriously damage the engine. If the engine overheats or you see steam, pull over safely, shut off the engine and arrange a tow. Stay clear of steam. Never open a hot cooling system cap.","引擎過熱可造成嚴重損壞。如果引擎過熱或冒出蒸氣，請在安全地點停車、熄匙並安排拖車。遠離蒸氣，切勿在高溫時打開水箱蓋或冷卻液儲液罐蓋。","发动机过热可能造成严重损坏。如果发动机过热或冒出蒸汽，请在安全地点停车、熄火并安排拖车。远离蒸汽，切勿在高温时打开散热器盖或冷却液储液罐盖。","과열되면 엔진이 심하게 손상될 수 있습니다. 엔진이 과열되거나 수증기가 보이면 안전한 곳에 정차하고 시동을 끈 뒤 견인을 요청하세요. 수증기에 가까이 가지 말고, 뜨거울 때는 라디에이터나 냉각수 보조 탱크의 캡을 절대 열지 마세요."],
  sources:[["HELLA · Radiators","https://www.hella.com/forvia-us/assets/documents/BI_Thermal_Management_Radiator_2026.pdf#page=2"],["HELLA · Cooling system checks","https://www.hella.com/techworld/us/technical/car-cooling-system/cooling-system-check/"],["Mazda · Overheating","https://www.mazdausa.com/siteassets/global-resources/vehicle-resources/owner-manuals/2025/m3s/2025-mazda3-hatchback-sedan-owners-manual.pdf#page=459"]],
  brief:["Radiator","水箱","散热器","라디에이터"]
 },
 {
  key:"acr",
  code:"I",
  aliases:["AC recharge","A/C refrigerant recharge","recharge A/C","recharge AC","recharge air conditioning","air conditioning recharge","air conditioner recharge","refrigerant recharge","A/C regas","AC regas","aircon regas","A/C evac and recharge","evacuate and recharge A/C","冷氣加雪種","加雪種","補充冷媒","空调加氟","加冷媒","空調冷媒充填","에어컨 가스 충전"],
  keywords:"A/C AC HVAC aircon air conditioning service recharge recharging refill regas re-gas refrigerant freon r134a r1234yf evac evacuate recovery leak warm vents blowing hot not cold 冷氣 空调 空調 雪種 雪种 冷媒 製冷劑 制冷剂 加氟 不冷 에어컨 가스 냉매 충전 미지근",
  names:["A/C recharge","冷氣冷媒加注","空调制冷剂加注","에어컨 냉매 충전"],
  cut:["recharge","冷媒加注","制冷剂加注","냉매 충전"],
  tags:[["A/C service machine","冷媒回收加注機","制冷剂回收加注机","냉매 회수·충전기"],["Cool air at the vent","出風口的冷風","出风口的冷风","송풍구의 찬바람"]],
  what:["Refrigerant carries heat from inside the car to the outside. A technician recovers the remaining refrigerant, removes air and moisture under vacuum, then fills the system with the type and weight specified for your car.","冷媒把車廂內的熱力帶到車外。技師先回收剩餘的冷媒，抽真空排走空氣和水分，再按車廠指定的種類和重量加注冷媒。","制冷剂把车内的热量带到车外。技师先回收剩余的制冷剂，抽真空排出空气和水分，再按厂家指定的种类和重量加注制冷剂。","냉매는 차 안의 열을 밖으로 옮깁니다. 정비사는 남아 있는 냉매를 회수하고 진공 상태로 만들어 공기와 수분을 제거한 뒤, 차량에 맞는 종류의 냉매를 규정된 무게만큼 채웁니다."],
  question:["Does warm air mean I need a recharge?","冷氣吹暖風就要加雪種嗎？","空调吹暖风就得加制冷剂吗？","찬바람이 안 나오면 냉매를 충전해야 하나요?"],
  why:["Warm air can have several causes. The technician checks the vent temperature, system pressures and possible leaks. A recharge makes sense when the charge is low or a repair required opening the system.","冷氣不夠冷可能有多個原因。技師會量度出風口溫度和系統壓力，並檢查有沒有洩漏。若確認冷媒不足，或維修時曾打開冷媒管路，才需要重新加注。","空调不够冷可能有多种原因。技师会测量出风口温度和系统压力，并检查是否泄漏。确认制冷剂不足，或维修时曾打开制冷管路，才需要重新加注。","찬바람이 나오지 않는 원인은 여러 가지입니다. 정비사는 송풍구 온도와 시스템 압력을 측정하고 누출 여부를 확인합니다. 냉매가 부족하거나 수리 중 냉매 배관을 열었다면 다시 충전합니다."],
  benefit:["Too little or too much refrigerant can reduce cooling. A measured charge takes the guesswork out of filling the system. The technician checks the air temperature at the vents again to confirm the result.","冷媒過多或過少都會影響製冷。按重量準確加注後，技師會再次量度出風口溫度，確認製冷效果。","制冷剂过多或过少都会影响制冷。按重量准确加注后，技师会再次测量出风口温度，确认制冷效果。","냉매는 너무 적어도 많아도 냉방 성능이 떨어집니다. 규정량을 정확히 채운 다음 송풍구 온도를 다시 측정해 냉방이 제대로 되는지 확인합니다."],
  symptoms:["The fan may blow strongly while the air feels barely cool. If the air is cold but smells musty, the evaporator or its drain may need attention instead.","即使風量很大，吹出來的風也可能不夠冷。若冷氣夠凍但有霉味，則要檢查蒸發器或排水管。","即使风量很大，吹出来的风也可能不够冷。如果冷气充足却有霉味，应检查蒸发器或排水管。","바람은 세게 나오는데 시원하지 않을 수 있습니다. 찬바람이 잘 나오면서 곰팡이 냄새가 난다면 증발기나 배수관을 점검할 필요가 있습니다."],
  wait:["A recharge can restore cooling, but it can’t seal a leak. If cooling fades again, have the leak located and repaired. A weak A/C system can also take longer to clear fog from the windshield.","加注冷媒可以恢復製冷，但無法堵住漏點。若冷氣很快又不夠凍，應找出漏點並修復。冷氣效能下降也可能令擋風玻璃除霧需時更長。","加注制冷剂可以恢复制冷，但无法堵住漏点。如果空调很快又不够冷，应查找并修复漏点。制冷效果差还可能使前挡风玻璃除雾变慢。","냉매를 채우면 다시 시원해질 수 있지만 누출 부위가 막히지는 않습니다. 냉방이 다시 약해지면 새는 곳을 찾아 수리하세요. 에어컨 성능이 떨어지면 앞유리의 김이 더 늦게 사라질 수도 있습니다."],
  sources:[["EPA · A/C recharge and leaks","https://www.epa.gov/mvac/options-recharging-your-air-conditioner"],["HELLA · A/C testing and service","https://www.hella.com/techworld/en/technical/car-air-conditioning/car-air-conditioning/"],["Mazda · Windshield defogging","https://www.mazda.ca/en/digital-owners-manual/2021/mazda3/contents/06010403.html"]],
  brief:["A/C recharge","加注冷媒","加制冷剂","냉매 충전"]
 },
 {
  key:"psf",
  code:"yP",
  names:["Power steering fluid service","動力轉向油保養","动力转向液保养","파워 스티어링 오일 정비"],
  cut:["fluid service","轉向油保養","转向液保养","오일 정비"],
  brief:["Power steering fluid","轉向油","转向液","파워 스티어링 오일"],
  aliases:["Power steering fluid","Power steering fluid change","Power steering fluid exchange","Power steering fluid flush","Power steering flush","Power steering oil","PSF","PSF service","PSF flush","PS fluid","P S fluid","PS flush","P S flush","動力轉向油","軚油","更換軚油","更換動力轉向油","方向機油","动力转向液","更换动力转向液","转向助力油","更换转向助力油","方向机油","파워 스티어링 오일","파워 스티어링 오일 교환","파워오일","파워 핸들 오일"],
  keywords:"power steering powersteering fluid oil psf p s hydraulic electrohydraulic electro hydraulic assisted pump reservoir level change flush exchange replacement rack hoses leak heavy steering 轉向 輔助油 軚盤油 轉向機油 液壓 液压 助力 转向油 方向盘油 파워스티어링 핸들 유압 조향 펌프",
  tags:[["Fluid reservoir","轉向油壺","转向液储液罐","오일 탱크"],["Steering rack","轉向齒條","转向齿条","스티어링 랙"]],
  what:["A pump sends pressurized fluid to the steering rack to help you turn the wheels. Hydraulic and electrohydraulic steering both use fluid. Fully electric power steering (EPS) has no steering fluid to change.","油泵把加壓的轉向油送往轉向齒條，讓你轉動軚盤時更省力。液壓及電動液壓轉向系統都需要轉向油，純電動輔助轉向系統（EPS）則沒有轉向油需要更換。","油泵将加压的转向液送到转向齿条，让你转动方向盘时更省力。液压和电子液压助力转向系统都使用转向液。纯电动助力转向系统（EPS）没有需要更换的转向液。","펌프가 스티어링 랙에 압력을 가한 오일을 보내 바퀴를 쉽게 돌릴 수 있게 합니다. 유압식과 전동 유압식은 모두 오일을 사용합니다. 순수 전동식 파워 스티어링(EPS)에는 교환할 조향 오일이 없습니다."],
  question:["Does a fluid check mean I need a change?","檢查轉向油就要換油嗎？","检查转向液就得换油吗？","오일 점검 시기가 되면 꼭 교환해야 하나요?"],
  why:["A scheduled check means the technician checks the level and looks for leaks. A low level can point to a leak. An exchange may be needed if the wrong fluid was added or the vehicle’s maintenance schedule calls for it.","定期檢查時，技師會查看油位及有沒有滲漏。油位偏低可能是漏油的跡象。若曾加入規格不符的油，或車廠保養表列明要更換，才可能需要換油。","定期检查时，技师会查看液位并检查是否渗漏。液位偏低可能是漏油的迹象。如果曾加错油液，或厂家保养表要求更换，就可能需要换液。","정기 점검 시 정비사는 오일 양과 누유 여부를 확인합니다. 오일이 부족하면 누유가 원인일 수 있습니다. 규격에 맞지 않는 오일을 넣었거나 제조사 정비 주기에 해당하면 교환이 필요할 수 있습니다."],
  benefit:["When a change is needed, the technician removes the old fluid, refills the system with the specified fluid and checks steering assist. The correct fluid and level help protect the pump. A leak needs a separate repair.","需要換油時，技師會排出舊油，加入符合車廠規格的新油，再測試轉向輔助功能。使用合適的油並維持正常油位有助保護油泵。若有滲漏，須另外維修。","需要换液时，技师会排出旧液，加入符合厂家规定的新液，再测试转向助力。使用正确的油液并保持正常液位有助于保护油泵。渗漏需要单独维修。","교환이 필요하면 정비사가 기존 오일을 빼고 제조사 규격에 맞는 오일을 채운 뒤 조향 보조 기능을 확인합니다. 적절한 오일과 오일 양은 펌프를 보호하는 데 도움이 됩니다. 누유는 별도로 수리해야 합니다."],
  symptoms:["You may hear a whine when turning, notice fluid under the car or need more effort to steer while parking. These symptoms need a steering inspection to find the cause.","轉動軚盤時可能聽到嗡嗡聲，車底可能有油漬，或泊車時要更用力轉軚。需要檢查轉向系統才能確定原因。","转动方向盘时可能听到嗡嗡声，车底可能有油迹，或停车时需要更用力转向。需要检查转向系统才能确定原因。","핸들을 돌릴 때 윙윙거리는 소리가 나거나 차 밑에 오일 자국이 보일 수 있습니다. 주차할 때 핸들이 무거워질 수도 있습니다. 원인을 찾으려면 조향 장치를 점검해야 합니다."],
  wait:["Driving with too little fluid can damage the pump and reduce steering assist. If steering suddenly feels heavy or unpredictable, pull over safely and call roadside assistance before driving again.","轉向油不足時繼續行駛，可能損壞油泵並削弱轉向輔助。若軚盤突然變重或轉向反應不穩，請安全靠邊停車，切勿繼續行駛，並聯絡道路救援。","转向液不足时继续行驶，可能损坏油泵并减弱转向助力。如果方向盘突然变重或转向反应异常，请安全靠边停车，不要继续行驶，并联系道路救援。","오일이 부족한 채로 운전하면 펌프가 손상되거나 조향 보조력이 약해질 수 있습니다. 핸들이 갑자기 무거워지거나 조향 반응이 불안정하면 안전한 곳에 차를 세우고 운전을 멈춘 뒤 긴급 출동을 요청하세요."],
  sources:[["Nissan · Hydraulic and electric steering","https://parts.nissanusa.com/blog/how-does-steering-system-work"],["Mazda3 · Fluid level and pump protection","https://www.mazdausa.com/siteassets/global-resources/vehicle-resources/owner-manuals/2011/mazda3/2011-mazda3-owners-manual.pdf#page=403"],["Honda Accord · Fluid specification and leaks","https://techinfo.honda.com/rjanisis/pubs/OM/A50808/A50808OM.pdf#page=331"],["Ford · Electric steering","https://www.fordservicecontent.com/Ford_Content/catalog/owner_guides/14focom1e.pdf#page=240"]]
 },
 {
  key:"bulge",code:"yB",
  names:["Tire bulge","輪胎鼓包","轮胎鼓包","타이어 혹"],
  brief:["Tire bulge","輪胎鼓包","轮胎鼓包","타이어 혹"],
  cut:["bulge","鼓包","鼓包","혹"],
  aliases:["Tire bubble","Sidewall bulge","Sidewall bubble","Tyre bulge","Tyre bubble","Tire sidewall bulge","Tire sidewall bubble","Bulging sidewall","Bulging tire","Bubble in tire","Bump on tire","胎側鼓包","輪胎起泡","胎側起泡","爆胎肚","車胎生瘤","胎壁鼓包","胎侧鼓包","轮胎起包","轮胎起泡","타이어 옆면 혹","타이어 부풀음","타이어 옆면 부풀음","타이어 코드절상","타이어 코드 절상"],
  keywords:"blister lump swelling bump balloon bubble bulging side wall impact pothole curb cords tire bubbles tyre bubbles driver passenger 胎側凸起 車胎起泡 胎邊鼓起 胎壁凸起 轮胎凸起 胎侧凸包 타이어 부풀어 오름 사이드월 혹",
  tags:[["Sidewall bulge","胎側鼓包","胎侧鼓包","옆면의 혹"],["Damaged cords","受損簾線","受损帘线","손상된 코드"]],
  safety:[
   "A tire with a bulge needs replacement. Do not drive on it. Pull over safely. Have a suitable spare fitted or call roadside assistance for a tow.",
   "輪胎鼓包必須換胎，切勿繼續行駛。請安全靠邊停車，換上合適的後備輪胎或聯絡道路救援安排拖車。",
   "轮胎鼓包必须换胎，切勿继续行驶。请安全靠边停车，换上合适的备胎或联系道路救援安排拖车。",
   "혹이 생긴 타이어는 교체해야 합니다. 그대로 주행하지 마세요. 안전한 곳에 정차한 뒤 차량에 맞는 예비 타이어로 교체하거나 긴급 출동 서비스에 견인을 요청하세요."
  ],
  caption:["Inside a tire bulge","輪胎鼓包的內部","轮胎鼓包的内部","타이어 혹의 내부"],
  what:[
   "A tire bulge is a bubble that sticks out from the side of the tire. A hard hit against a pothole or curb can break the cords that hold the tire in shape. Air pressure then pushes the rubber outward at the weak spot.",
   "輪胎鼓包是指胎側向外凸起。車輪猛烈撞到坑洞或路壆時，支撐輪胎的簾線可能斷裂。胎內氣壓會把薄弱位置的橡膠向外推，形成鼓包。",
   "轮胎鼓包是指胎侧向外凸起。车轮猛烈撞上坑沿或路缘石时，支撑轮胎的帘线可能断裂。胎内气压会把薄弱处的橡胶向外推，形成鼓包。",
   "타이어 옆면이 혹처럼 바깥으로 튀어나온 상태입니다. 깊은 웅덩이나 연석에 세게 부딪히면 타이어 모양을 유지하는 보강 섬유인 코드가 끊어질 수 있습니다. 이때 내부 공기압이 약해진 고무를 밀어내면서 혹이 생깁니다."
  ],
  question:["Why can’t a shop patch the bulge?","為何鼓包不能補胎？","为什么鼓包不能修补？","왜 패치로 고칠 수 없나요?"],
  why:[
   "A patch or plug can seal certain small holes in the tread. Neither can reconnect broken cords in the sidewall. The tire can still hold air even when those cords have failed.",
   "部分胎面小孔可以用補胎膠釘配合補片密封，但這種方法無法接回胎側斷裂的簾線。即使輪胎沒有漏氣，內部結構也可能已經受損。",
   "胎面上的部分小孔可以用补胎胶钉配合补片密封，但这种方法无法接回胎侧断裂的帘线。即使轮胎没有漏气，内部结构也可能已经受损。",
   "접지면에 생긴 작은 구멍은 경우에 따라 패치와 플러그로 막을 수 있습니다. 하지만 끊어진 옆면 코드는 다시 연결할 수 없습니다. 코드가 끊어져도 공기압이 유지될 수 있습니다."
  ],
  remedy:["Replace the damaged tire","更換受損輪胎","更换受损轮胎","손상된 타이어 교체"],
  benefit:[
   "The technician removes the damaged tire, checks the wheel for impact damage and mounts a suitable replacement. Balancing helps the new tire and wheel spin smoothly. Balancing alone cannot fix a bulge.",
   "技師會拆下受損輪胎，檢查輪圈有沒有撞傷，再裝上合適的新胎並做車輪平衡。平衡工序能令車輪轉動更順暢，但單靠平衡無法修復鼓包。",
   "技师会拆下受损轮胎，检查轮辋是否受到撞击损伤，再装上合适的新胎并做动平衡。动平衡能让车轮转动更平稳，但仅靠动平衡无法消除鼓包。",
   "정비사가 손상된 타이어를 분리하고 휠의 충격 손상을 확인한 뒤 규격에 맞는 새 타이어를 장착합니다. 휠 밸런스를 맞추면 바퀴가 부드럽게 회전하지만, 밸런스 조정만으로 혹을 고칠 수는 없습니다."
  ],
  wait:[
   "The weakened sidewall can burst without warning and make the vehicle hard to control. Even a short drive to the shop puts weight on that weak spot. If you’re moving, pull over safely.",
   "薄弱的胎側可能突然爆裂，令車輛難以控制。即使只駛一小段路到車房，受損處仍會承受車重。如正在行駛，請安全靠邊停車。",
   "薄弱的胎侧可能突然爆裂，导致车辆难以控制。即使只开一小段路去修理厂，受损处也会承受车重。如正在行驶，请安全靠边停车。",
   "약해진 옆면이 갑자기 터지면 차량을 제어하기 어려울 수 있습니다. 정비소까지 짧은 거리를 이동할 때도 손상 부위에 하중이 실립니다. 주행 중이라면 안전한 곳에 정차하세요."
  ],
  symptoms:[
   "Look for a raised lump on the inner or outer sidewall. A shallow inward indentation can be normal on a radial tire. If you’re unsure which you see, have the tire inspected before driving.",
   "鼓包會從輪胎內側或外側向外凸起。子午線輪胎表面輕微向內凹陷則可能是正常現象。如未能分辨，請先安排檢查才行車。",
   "鼓包会从轮胎内侧或外侧向外凸起。子午线轮胎表面轻微向内凹陷则可能是正常现象。如果无法分辨，请先安排检查再行驶。",
   "타이어 안쪽이나 바깥쪽 옆면이 볼록하게 솟을 수 있습니다. 반대로 래디얼 타이어의 옆면이 살짝 안으로 들어간 자국은 정상일 수도 있습니다. 구분이 어려우면 운전하기 전에 점검받으세요."
  ],
  sources:[["Michelin Canada · Bulges and bubbles","https://www.michelin.ca/en/auto/learn/tire-damage/sidewall-problems/symptom-bulge-or-bubble"],["Michelin Canada · Indentations and bulges","https://www.michelin.ca/en/auto/learn/tire-damage/sidewall-problems/symptom-indentation"],["Michelin Canada · Wheel balancing","https://www.michelin.ca/en/auto/learn/tire-maintenance/wheel-alignment-balancing"]]
 },
 {
  key:"sidewall",code:"yS",
  names:["Tire sidewall damage","輪胎胎側損傷","轮胎胎侧损伤","타이어 옆면 손상"],
  brief:["Sidewall damage","胎側損傷","胎侧损伤","옆면 손상"],
  cut:["damage","損傷","损伤","손상"],
  aliases:["Sidewall damage","Tyre sidewall damage","Sidewall cut","Cut sidewall","Sidewall crack","Cracked sidewall","Sidewall tear","Sidewall puncture","Sidewall scuff","Sidewall scrape","Sidewall gouge","Torn sidewall","Exposed sidewall cords","胎側損傷","胎壁破損","胎邊割傷","胎側割傷","胎壁裂紋","胎侧损伤","胎壁破损","胎侧割伤","胎侧裂纹","轮胎侧面破损","타이어 측면 손상","타이어 사이드월 손상","옆면 손상","타이어 옆면 찢어짐"],
  keywords:"tyre side wall sidewalls cut slice slash scrape curb rash scuffed abrasion gouge cracking weathering cracks dry rot puncture torn exposed cords showing impact rubber 輪胎側面 胎邊 爆胎 胎側裂紋 胎壁刮花 露線 轮胎侧面 胎壁开裂 划伤 露线 타이어 균열 갈라짐 긁힘 옆구리 코드 노출",
  tags:[["Surface scuff","表面擦痕","表面擦痕","표면 긁힘"],["Exposed cords","簾線外露","帘线外露","코드 노출"]],
  safety:[
   "If the sidewall is cut, punctured, bulging or showing cords, or the tire is losing air, pull over safely and call roadside assistance. If in doubt, get it checked before driving.",
   "如胎側被割傷、刺穿、簾線外露、鼓包或漏氣，請安全靠邊停車並聯絡道路救援。若不肯定損傷有多深，請先安排檢查才行車。",
   "如胎侧被割伤、刺穿、帘线外露、鼓包或漏气，请安全靠边停车并联系道路救援。如果无法判断损伤深度，请先安排检查再行驶。",
   "옆면이 베이거나 뚫렸거나 코드가 보이거나 옆면이 부풀었거나 공기가 새면 안전한 곳에 정차하고 긴급 출동을 요청하세요. 손상 깊이를 판단하기 어렵다면 운전 전에 점검받으세요."
  ],
  caption:["Surface or structural damage?","擦痕還是結構損傷？","擦痕还是结构损伤？","표면 손상일까요, 구조 손상일까요?"],
  what:[
   "The sidewall is the flexible part between the tread and the wheel rim. A curb can leave a surface scuff or cut through the rubber to the strong fibres underneath. Those fibres, called cords, help the tire carry the vehicle’s weight.",
   "胎側是胎面與輪圈之間可屈曲的部分。擦到路壆可能只留下表面擦痕，也可能割穿橡膠，傷及裏面的高強度纖維。這些纖維稱為簾線，協助輪胎承托車重。",
   "胎侧是胎面与轮辋之间可以弯曲的部分。蹭到路缘石可能只留下表面擦痕，也可能割穿橡胶，伤及里面的高强度纤维。这些纤维称为帘线，帮助轮胎承受车重。",
   "타이어 옆면은 노면에 닿는 부분과 휠 테두리 사이에서 유연하게 휘어지는 부분입니다. 연석에 긁히면 표면에만 자국이 남기도 하고, 고무 안쪽의 튼튼한 섬유까지 손상되기도 합니다. 코드라고 부르는 이 섬유는 차의 무게를 지탱하는 데 도움을 줍니다."
  ],
  question:["Does every scrape mean I need a new tire?","有擦痕就一定要換胎嗎？","有擦痕就一定要换胎吗？","긁힌 자국이 있으면 무조건 교체해야 하나요?"],
  why:[
   "A light rub may leave a cosmetic mark. A technician checks how deep the damage goes and looks for a tear, exposed cords or a bulge. A tire can hold air even when the cords are damaged.",
   "輕微摩擦可能只影響外觀。技師會檢查損傷深度，查看有沒有撕裂、簾線外露或鼓包。即使輪胎仍能保壓，簾線也可能已經受損。",
   "轻微摩擦可能只影响外观。技师会检查损伤深度，查看是否有撕裂、帘线外露或鼓包。即使轮胎仍能保持胎压，帘线也可能已经受损。",
   "가볍게 스치면 겉에 자국만 남을 수 있습니다. 정비사는 손상 깊이와 함께 찢어진 부분, 드러난 코드, 볼록하게 솟은 부분이 있는지 확인합니다. 공기압이 유지돼도 코드가 손상됐을 수 있습니다."
  ],
  remedy:["When replacement is necessary","甚麼情況需要換胎？","什么情况需要换胎？","교체가 필요한 경우"],
  benefit:[
   "Have a tire professional inspect the damage. A sidewall puncture, tear or damaged cord requires tire replacement. The sidewall flexes with every turn of the wheel, so a plug or patch cannot safely restore it.",
   "請安排輪胎技師檢查。如胎側被刺穿、撕裂或簾線受損，便要更換輪胎。車輪每轉一圈，胎側都會屈曲，補胎膠條或補片無法安全修復。",
   "请安排轮胎技师检查。如果胎侧被刺穿、撕裂或帘线受损，就要更换轮胎。车轮每转一圈，胎侧都会弯曲，补胎胶条或补片无法安全修复。",
   "타이어 전문가에게 점검을 받으세요. 옆면이 뚫리거나 찢어졌거나 코드가 손상됐다면 타이어를 교체해야 합니다. 옆면은 바퀴가 한 바퀴 돌 때마다 휘어지므로 플러그나 패치로 안전하게 수리할 수 없습니다."
  ],
  wait:[
   "A weakened sidewall can give way suddenly, even if the tread looks new. If the tire starts losing air or the car begins to shake, pull over safely and arrange roadside help.",
   "即使胎紋看起來很新，受損的胎側仍可能突然破裂。如輪胎開始漏氣或車身震動，請安全靠邊停車並聯絡道路救援。",
   "即使胎纹看起来很新，受损的胎侧仍可能突然破裂。如果轮胎开始漏气或车身抖动，请安全靠边停车并联系道路救援。",
   "타이어 무늬가 새것처럼 보여도 약해진 옆면은 갑자기 터질 수 있습니다. 공기가 새거나 차가 떨리면 안전한 곳에 정차하고 긴급 출동을 요청하세요."
  ],
  symptoms:[
   "A scrape can look like a dull streak. A deeper cut can leave a flap of rubber or reveal strands of fabric. Cracks can also develop as rubber ages. Damage on the inner sidewall can be hard to see.",
   "表面擦痕可能是一道暗啞的痕跡。較深的切口可能令橡膠翹起或露出纖維。橡膠老化也會形成裂紋。輪胎內側的損傷較難看見。",
   "表面擦痕可能是一道暗淡的痕迹。较深的切口可能使橡胶翘起或露出纤维。橡胶老化也会形成裂纹。轮胎内侧的损伤较难看见。",
   "가벼운 긁힘은 흐린 줄처럼 보일 수 있습니다. 깊게 베이면 고무가 들뜨거나 섬유 가닥이 드러납니다. 고무가 오래되면 균열이 생기기도 합니다. 차체 쪽 옆면의 손상은 눈에 잘 띄지 않을 수 있습니다."
  ],
  sources:[["Continental · Sidewall repair limits","https://www.continental-tires.com/tire-knowledge/tire-repair/"],["Michelin Canada · Sidewall cracks and impact damage","https://www.michelin.ca/en/auto/learn/tire-damage/sidewall-problems/symptom-indentation"]]
 }
];
for(const item of componentRepairs){
 const {key,code,brief,symptoms,question}=item;
 if(!["rad","acr","psf"].includes(key))item.keywords+=" front rear left right lf rf lr rr fl fr rl both replace";
 codes[key]=code;
 order.push(key);
 serviceQuestions[key]=question;
 serviceSymptoms[key]=symptoms;
 catalog.push({...item,short:brief[0],shortKo:brief[3]});
}
const componentKeys=new Set(componentRepairs.map(item=>item.key));
// Ignore position and quantity only while looking up a complete part name.
// "Lower arm bushing" and "outer CV boot" must never select the whole assembly.
const componentRepair=(()=>{
 const names=new Map();
 for(const item of componentRepairs){
  if(item.legacyOnly)continue;
  for(const name of [...item.names,...item.aliases]){
   names.set(name.toLowerCase().replace(/[-()（）]/g," ").replace(/\s+/g," ").trim(),item.key);
  }
 }
 const corner=/\b(?:front|rear|left|right|lh|rh|lf|rf|lr|rr|fl|fr|rl|l h|r h)\b/g;
 // An estimate may use "mount and balance" for the work and put the
 // actual finding after it. Require a complete tire-specific finding.
 function tireFinding(q){
  const alias=names.get(q);
  if(alias==="bulge"||alias==="sidewall")return alias;
  if(!/\b(?:t[iy]res?|side ?walls?)\b/.test(q))return "";
  let finding=q.replace(/\btyre(s?)\b/g,"tire$1").replace(/\bside wall\b/g,"sidewall")
   .replace(/^(?:mount (?:and |& )?balance (?:1 |one )?tires? ){1,2}/,"")
   .replace(/^(?:replace|replacement of|r&r) (?:the |one |1 )?/,"")
   .replace(/\b(?:driver|passenger)(?:['’]s| s)?(?: side)?\b/g," ")
   .replace(corner," ").replace(/\s+/g," ").trim();
  // Discard a trailing tire spec only after a complete finding. Reject
  // status, inspection and uncertainty words even when a size follows.
  if(/\b(?:declined?|completed?|approved?|cancelled|canceled|rejected|refused|no|not|none|without|possible|suspected|inspect|check|monitor|maybe|verify|old|previous|repaired|resolved|fixed|only|negative|plus|and|or|unlikely|ruled out|suspect|recommended against)\b|[?？]/.test(finding))return "";
  const sized=finding.match(/^(.+\b(?:tire|sidewall|bubble|bulge|cut|damage|tear|scuff|puncture))(?: [a-z0-9]+){0,6} (?:p|lt)?\d{3} \d{2}z?r\d{2}(?: \d{2,3}[a-z])?$/);
  if(sized)finding=sized[1];
  finding=finding.replace(/^tire (?:has |with |due to |for )?(?:a )?sidewall /,"sidewall ")
   .replace(/^(tire|sidewall) (?:has|with|due to|for|is) (?:a )?/,"$1 ")
   .replace(/^(?:a )?(.+?) (?:in|on) (?:the )?(?:tire )?(tire|sidewall)$/,"$2 $1");
  if(/^(?:tire|sidewall) (?:bulge|bubble|bump|blister|bulging|lump|swelling)$/.test(finding)||
     /^(?:bulging|bulged) (?:tire|sidewall)$/.test(finding))return "bulge";
  if(/^sidewall (?:damage|damaged|cut|tear|split|crack|cracks|cracking|cracked|torn|gouge|puncture|punctured|scuff|scrape|abrasion|slash|exposed cords)$/.test(finding)||
     /^(?:cut|damaged|torn|punctured|cracked|split) (?:tire )?sidewall$/.test(finding))return "sidewall";
  return "";
 }
 return q=>{
  const damage=tireFinding(q);
  if(damage)return damage;
  if(/^(?:replace|r&r|remove and replace) (?:the )?(?:leaking |cracked )?(?:engine )?(?:rad|radiator)(?: assembly)?(?: (?:due to )?(?:leak|leaking))?$/.test(q))return "rad";
  // A recommendation must explicitly name the refrigerant work. Symptoms,
  // leak checks and general A/C service notes do not identify a recharge.
  const job=q.replace(/\ba\s+c\b/g,"ac").replace(/^perform (?:an? )?/,"").replace(/\s*&\s*/g," and ").replace(/\bre gas\b/g,"regas");
  if(/^(?:(?:ac|air conditioning|air conditioner|aircon|hvac)(?: system)?(?: refrigerant)? (?:recharge|regas|refill|(?:evac(?:uate)?|recover) and recharge)|(?:recharge|regas|(?:evac(?:uate)?|recover) and recharge) (?:the )?(?:ac|air conditioning|air conditioner|aircon|hvac)(?: system)?|refrigerant recharge|evac(?:uate)? and recharge)$/.test(job))return "acr";
  if(names.get(q)==="acr"||names.get(job)==="acr")return "acr";
  // Only a complete fluid job matches. A level check, a warning or a
  // pump, hose or rack repair does not imply a fluid exchange.
  const fluid=job.replace(/^(?:change|replace|renew|exchange|flush|service) (?:the )?/,"")
    .replace(/^p s /,"ps ").replace(/^(?:power steering|ps) (?:fluid|oil)(?= |$)/,"psf");
  if(/^psf(?: (?:service|flush|change|exchange|replacement))?$/.test(fluid)||names.get(job)==="psf")return "psf";
  let part=q.replace(/^(?:replace|replacement of|change|renew|r\s*&\s*r|remove and replace) (?:the )?/,"")
   .replace(/^(?:both|2|two|4|all four|all 4|pair of) /,"")
   .replace(corner," ").replace(/\s+/g," ").trim()
   .replace(/^(?:and|&) /,"").replace(/ (?:replacement|pair|both)$/,"");
  // Accept a finding after an explicit arm repair, never the finding on its own.
  const arm=part.match(/^(.+) (?:due to|because of|for) (?:a |the )?(?:torn|split|separated|worn) bushings?$/);
  if(arm&&/^(?:replace|change|renew|r\s*&\s*r|remove and replace|replacement of) /.test(q)){
   const key=names.get(arm[1]);
   if(key==="lc"||key==="uc")return key;
  }
  part=part.replace(/^(?:upper|lower) (?=ball ?joints?$)/,"")
   .replace(/^(?:inner|outer) (?=cv |axle |tie ?rod)/,"")
   .replace(/^cv (?:inner|outer) /,"cv ")
   .replace(/^cv (?:axle|joint) (?:inner|outer) boots?$/,"cv boot");
  const key=names.get(part.replace(/^wheel brg$/,"wheel bearing"));
  return ["acr","psf","bulge","sidewall"].includes(key)?"":key||"";
 };
})();
// Keep invalid edits out of the field. Don't salvage digits from a mixed
// paste (e.g. 12.5, 1e5). Reject the edit together, including on mobile.
function guardEntry(input,normalize,warning){
 const message=document.createElement("span");
 message.className="lane-input-hint";
 message.setAttribute("role","status");
 message.hidden=true;
 let last="",start=0,end=0;
 const save=()=>{
  last=input.value;start=input.selectionStart??last.length;end=input.selectionEnd??start;
  message.textContent="";message.hidden=true;
 };
 function reject(e){
  e?.preventDefault();
  message.hidden=false;message.textContent=warning;
 }
 const sync=()=>{
  const value=normalize(input.value);
  if(value===null){
   input.value=last;input.setSelectionRange?.(start,end);
   reject();return false;
  }
  if(value!==input.value)input.value=value;
  save();return true;
 };
 // The body of the label is present after creation for static fields.
 input.after?.(message);
 input.onbeforeinput=e=>{
  if(e.isComposing)return;
  if(normalize(input.value)!==null)save();
  if(e.data==null||!e.inputType?.startsWith("insert"))return;
  const next=last.slice(0,start)+e.data+last.slice(end);
  if(normalize(next)===null&&e.cancelable!==false)reject(e);
 };
 input.onpaste=e=>{
  const raw=e.clipboardData?.getData("text/plain");
  if(raw==null)return;
  save();
  const next=last.slice(0,start)+raw+last.slice(end),value=normalize(next);
  if(value===null)return reject(e);
  if(next!==value){
   e.preventDefault();input.value=value;
   const pos=Math.max(0,value.length-last.length+end);
   input.setSelectionRange?.(pos,pos);input.dispatchEvent(new Event("input",{bubbles:true}));
  }
 };
 input.ondrop=e=>{
  const data=e.dataTransfer?.getData("text/plain");
  if(data!=null&&normalize(data)===null)reject(e);
 };
 const change=input.oninput;
 input.oninput=e=>{
  if(e?.isComposing)return;
  if(sync())change?.(e);
 };
 input.oncompositionend=()=>{if(input.value!==last)input.oninput()};
 input.onchange=()=>{if(input.value!==last)input.oninput()};
 save();
 return save;
}
function wholeNumber(input,limit,language=0){
 input.inputMode="numeric";input.spellcheck=false;input.autocomplete="off";
 input.pattern="[0-9]{1,"+limit+"}";
 // Browser maxlength truncation happens before an input handler can validate a paste.
 return guardEntry(input,raw=>{
  const s=raw.replace(/[０-９]/g,c=>String(c.charCodeAt(0)-65296));
  if(s.length<=limit&&/^[0-9]*$/.test(s))return s;
  if(limit===7&&/^\d{1,3}(?:,\d{3}){1,2}$/.test(s)&&s.length<=9)return s.replaceAll(",","");
  return null;
 },["Use up to "+limit+" digits. The entry was left unchanged.","請輸入最多 "+limit+" 位數字，原有數值未有更改。","请输入最多 "+limit+" 位数字，原有数值未更改。","숫자는 최대 "+limit+"자리까지 입력해 주세요. 기존 값은 그대로 유지됩니다."][language]);
}

// CCA is a comparison against the installed battery's label. A review flag
// is not a diagnosis. Use integer comparisons before rounding for display.
function batteryTest(d,language=d.lang){
 const rated=String(d.cca?.[0]??""),tested=String(d.cca?.[1]??"");
 if(!rated&&!tested)return null;
 if(!d.items.has("ba")||!/^\d{1,4}$/.test(rated)||!+rated||!/^\d{1,4}$/.test(tested))
  return {error:language===3?"정격 CCA와 측정 CCA를 모두 정수(A)로 입력하거나 두 칸을 모두 비워 두세요. 정격 CCA는 0보다 커야 합니다.":"Enter both CCA readings in whole amps, or leave both blank. Rated CCA must be above zero."};
 const gap=rated-tested,percent=+(100*tested/rated).toFixed(2);
 return {rated:+rated,tested:+tested,gap,percent,review:10*tested<7*rated||gap>=100,
  suffix:"c"+rated.padStart(4,"0")+tested.padStart(4,"0")};
}
// Version 3 uses a public directory key. Link text can never supply a vehicle name.
function guideVehicle(ref,year){
 if(!/^[0-9A-F]{12}$/.test(ref))return null;
 const row=window.LaneAdvisorVehicles?.[ref];
 if(!row||year&&!row[2].match(/../g).includes(year.slice(2)))return null;
 return row;
}
function encodeGuide(d){
 if(d.ref){
   if(!/^[0-9A-F]{12}$/.test(d.ref)||d.model||d.year&&!/^20\d{2}$/.test(d.year))return "";
   const body=encodeGuide({...d,year:"",ref:""});
   return body?"#3"+body[2]+(d.year?d.year.slice(2):"XX")+d.ref+body.slice(7):"";
 }
 const lng="ETSK"[d.lang],model=d.model||"XX",year=d.year||"";
 if(!lng||!d.items.size||serviceAlternatives.some(group=>group.filter(k=>d.items.has(k)).length>1)||model!=="XX"&&!Object.hasOwn(models,model))return "";
 if(year&&(!/^20[0-9]{2}$/.test(year)||model==="XX"))return "";
 const prefix="2"+lng+(year?year.slice(2):"XX")+model;
 const list=order.filter(k=>d.items.has(k));
 if(list.length!==d.items.size||list.some(k=>!Object.hasOwn(labels.reasons,d.items.get(k))))return "";
 const test=batteryTest(d);
 if(test?.error)return "";
 return "#"+prefix+list.map(k=>codes[k]+d.items.get(k)).join("")+list.length+(test?.suffix||"");
}

function decodeGuide(hash){
 const indexed=/^#3([ETSK])(XX|\d{2})([0-9A-F]{12})([a-zA-Z0-9]+)$/.exec(hash);
 if(indexed){
   const d=decodeGuide("#2"+indexed[1]+"XXXX"+indexed[4]);
   if(!d)return null;
   d.year=indexed[2]==="XX"?"":"20"+indexed[2];
   d.ref=indexed[3];
   return encodeGuide(d)===hash?d:null;
 }
 const original=hash,readings=hash.match(/c(\d{4})(\d{4})$/);
 if(readings)hash=hash.slice(0,-9);
 if(!/^#2[ETSK](?:XX|\d{2})[A-Z0-9]{2}(?:[yz]?[A-Z][kti]?){1,99}[1-9][0-9]?$/.test(hash))return null;
 const lang="ETSK".indexOf(hash[2]),year=hash.slice(3,5),model=hash.slice(5,7),items=new Map();
 const tokens=hash.slice(7).match(/[yz]?[A-Z][kti]?/g);
 for(const token of tokens){
   const key=token.replace(/[kti]$/,""),id=order.find(k=>codes[k]===key);
   if(!id||items.has(id))return null;
   items.set(id,token.slice(key.length));
 }
 const d={lang,year:year==="XX"?"":"20"+year,model:model==="XX"?"":model,items};
 if(readings)d.cca=[+readings[1],+readings[2]];
 return encodeGuide(d)===original?d:null;
}

function vehicle(d){
 if(!d.ref)return [d.year,models[d.model]].filter(Boolean).join(" ");
 const row=guideVehicle(d.ref,d.year);
 return row?[d.year,row[0],row[1]].filter(Boolean).join(" "):"";
}

function vehicleHeading(d,lang){
 const value=vehicle(d);
 return value?["Your ","您的 ","您的 ","고객님의 "][lang]+value:"";
}
