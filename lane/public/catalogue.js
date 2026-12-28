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
 {"labels":["Brakes","煞車系統","刹车系统"],"keys":["bs","fm","rm","fr","rr","bf"]},
 {"labels":["Driveline","傳動系統","传动系统"],"keys":["fd","rd","at","mt"]},
 {"labels":["Electrical & visibility","電器與行車視野","电气与行车视野"],"keys":["kf","lb","wi"]},
 {"labels":["Engine","引擎","发动机"],"keys":["al","ba","bc","co","db","bt","oc","of","ma","me","sp","st","tb"]},
 {"labels":["Filters & climate","濾芯與冷氣","滤芯与空调"],"keys":["cf","ac","ef"]},
 {"labels":["Tires & wheels","輪胎與車輪","轮胎与车轮"],"keys":["ti","tr","ro","wb","wa"]}
];
const codes = {
 al:"zA",
 st:"zS",
 kf:"zK",
 bc:"zC",
 oc:"zO",
 wb:"zB",
 wa:"zW",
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
 "al", "st", "kf", "bc", "oc", "wb", "wa", "ro", "wi", "at", "mt"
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
   "The evaporator is the cold coil behind your dashboard. Air passes between its fins and cools down. Moisture collects there, much like water on a cold glass.",
   "儀錶板後面的蒸發器為空氣降溫。空氣經過冰冷的散熱片時，水分會凝結在表面，就像冰飲杯上的水珠。",
   "仪表台后面的蒸发器为空气降温。空气经过冰冷的翅片时，水分会凝结在表面，就像冰饮杯上的水珠。"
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
   "Engine oil flush",
   "引擎機油系統清洗",
   "发动机油路清洗"
  ],
  "short": "Oil flush",
  "cut": [
   "oil flush",
   "清洗",
   "清洗"
  ],
  "tags": [
   [
    "Oil filter",
    "機油濾芯",
    "机油滤芯"
   ],
   [
    "Oil flow",
    "機油流向",
    "机油流向"
   ]
  ],
  "what": [
   "Engine oil carries heat and debris away from moving parts. An oil change drains the old oil and replaces the filter. A flush adds a cleaning step to loosen material inside the engine before the oil is replaced.",
   "機油帶走活動零件的熱量和雜質。換油是排出舊油及更換濾芯。清洗服務還會在換油前嘗試清除引擎內的沉積物。",
   "机油带走运动部件的热量和杂质。换油是排出旧油并更换滤芯。清洗服务还会在换油前尝试清除发动机内的沉积物。"
  ],
  "why": [
   "Frequent short trips can leave fuel and moisture in the oil, so the time limit for oil changes still matters. Short trips alone don’t call for a flush. If a technician finds thick sludge, the first step is to check oil flow and find the cause.",
   "經常短途行駛，燃油和水分可能留在機油裏，即使行車里數少也要按時換油。單憑短途行駛無法判斷是否需要清洗。若發現厚厚的油泥，技師應先檢查機油循環，找出成因。",
   "经常跑短途，燃油和水分可能留在机油里，即使里程少也要按时换油。单凭短途行驶无法判断是否需要冲洗。如果发现厚厚的油泥，技师应先检查机油循环，找出原因。"
  ],
  "benefit": [
   "For routine care, use the specified oil and a new filter. If deposits are restricting flow, targeted cleaning may help oil reach moving parts again. A flush is appropriate only if the manufacturer allows it for that engine and condition.",
   "日常保養使用符合規格的機油並更換機油濾芯即可。若積垢阻礙機油流動，清理堵塞位置有助機油重新流到活動零件。只有車廠容許在這款引擎和這種情況下沖洗，才適合做這項服務。",
   "日常保养使用符合规格的机油并更换机油滤芯即可。如果积垢阻碍机油流动，清理堵塞位置有助于让机油重新流到运动部件。只有厂家允许在这款发动机和这种情况下冲洗，才适合做这项服务。"
  ],
  "wait": [
   "Heavy sludge can block the screen where the pump draws in oil. Without enough oil, the bearings can wear rapidly. If the oil pressure light comes on while driving, pull over safely, switch off the engine and arrange assistance.",
   "油泥積聚過多，可能堵塞機油泵吸油口的濾網。軸承缺乏潤滑就會迅速磨損。若行車時機油壓力警告燈亮起，請在安全位置停車，關掉引擎並求助。",
   "油泥积聚过多，可能堵塞机油泵吸油口的滤网。轴承缺少润滑就会迅速磨损。如果行驶中机油压力警告灯亮起，请安全靠边停车，关闭发动机并寻求帮助。"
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
{"key":"wb","names":["Wheel balancing","車輪平衡","车轮平衡"],"cut":["balancing","平衡","平衡"],"short":"Wheel balance","tags":[["Heavy spot","偏重位置","偏重位置"],["Balance weight","平衡鉛塊","平衡块"]],"what":["One part of a wheel and tire can weigh a little more than the rest. As the wheel spins faster, that heavy spot pulls harder with each turn.","輪圈與輪胎組合的一側可能稍重。車輪轉得越快，偏重位置每轉一圈產生的拉力便越大。","轮圈和轮胎组合的一侧可能稍重。车轮转得越快，偏重位置每转一圈产生的拉力就越大。"],"why":["A weight may have fallen off or the tire may have worn unevenly. The technician checks for damage first, then spins the wheel on a machine that measures the imbalance.","平衡塊可能脫落，輪胎也可能磨損不均。技師會先檢查有否損壞，再把車輪放上平衡機旋轉量度。","平衡块可能脱落，轮胎也可能磨损不均。技师会先检查是否损坏，再把车轮放在平衡机上旋转测量。"],"benefit":["Small weights placed at measured points can cancel the imbalance. A second spin confirms the correction. This can smooth out the ride and reduce uneven tread wear.","技師按量度結果在指定位置加上小平衡塊，再次旋轉確認平衡。這有助減少震動及胎面不均勻磨損。","技师按测量结果在指定位置加装小平衡块，再次旋转确认平衡。这有助于减少振动和胎面不均匀磨损。"],"wait":["Persistent vibration can contribute to patchy wear and shorten tire life. A bent rim or damaged tire needs separate attention. Adding weights cannot straighten a wheel or make a damaged tire safe. If shaking starts suddenly or feels severe, stop safely and get help before driving further.","持續震動可令輪胎局部磨損，縮短使用壽命。輪圈變形或輪胎損壞須另行處理，加平衡塊無法修復。若突然或劇烈震動，請安全停車求助，切勿勉強行駛。","持续振动可能造成轮胎局部磨损，缩短使用寿命。轮圈变形或轮胎损坏需要另行处理，加装平衡块无法修复。如突然或剧烈振动，请安全停车求助，切勿勉强行驶。"]},
{"key":"wa","names":["Wheel alignment","四輪定位","四轮定位"],"cut":["alignment","定位","定位"],"short":"Alignment","tags":[["Wheel angle","車輪角度","车轮角度"],["Target angle","標準角度","标准角度"]],"what":["The wheels need to point and tilt at carefully set angles. If one points too far inward or outward, part of the tire scrubs sideways as the car rolls forward.","車輪的方向和傾斜度都有指定角度。若太向內或向外，車輛向前行時，胎面便會同時向側面磨擦。","车轮的方向和倾斜度都有指定角度。若过于向内或向外，车辆向前行驶时，胎面会同时向侧面摩擦。"],"why":["A hard pothole hit can shift an angle. The technician checks tire pressure, steering and suspension parts first, then compares measured angles with the vehicle’s specifications.","撞到坑洞可能改變車輪角度。技師會先檢查胎壓、轉向及懸掛零件，再把實測角度與原廠規格比較。","撞到坑洞可能改变车轮角度。技师会先检查胎压、转向和悬架零件，再把实测角度与原厂规格比较。"],"benefit":["Adjusting the angles that are out of range helps the car track straight and protects the remaining tread. The before and after readings show exactly what changed.","調整超出規格的角度，有助車輛保持直行，保護剩餘胎紋。比較調整前後的數據便知道改變了甚麼。","调整超出规格的角度，有助于车辆保持直行，保护剩余胎纹。比较调整前后的数据就能知道有哪些变化。"],"wait":["A tire can wear through on its inner edge while the outside still looks fine. Alignment can protect a new set, but it can’t put back rubber you’ve already paid for. A sudden change in steering after an impact needs a safety check right away.","胎外側看來正常時，內側可能已磨光。定位可保護新輪胎，但不能補回已磨掉的橡膠，可能要提早換胎。若碰撞後轉向突然異常，請立即安排安全檢查。","轮胎外侧看似正常时，内侧可能已磨光。定位可以保护新轮胎，但不能补回已经磨掉的橡胶，可能需要提前换胎。若碰撞后转向突然异常，请立即安排安全检查。"]},
{"key":"ro","names":["Tire rotation","輪胎換位","轮胎换位"],"cut":["rotation","換位","换位"],"short":"Tire rotation","tags":[["Front position","前輪位置","前轮位置"],["Rear position","後輪位置","后轮位置"]],"what":["The front tires steer and often carry more braking load. Moving compatible tires between approved positions lets them share the wear more evenly over time.","前輪負責轉向，通常也承受較多煞車負荷。按指定方式調換合適的輪胎位置，可令各輪胎磨損較平均。","前轮负责转向，通常也承受更多制动负荷。按规定方式调换合适的轮胎位置，可让各轮胎磨损更均匀。"],"why":["The technician checks the manual, tread depths, tire sizes and direction markings. Some vehicles use different sizes front and rear, so a front-to-back swap may be unsuitable.","技師會核對手冊、胎紋、輪胎尺寸和轉向標記。有些車的前後輪尺寸不同，未必適合前後換位。","技师会核对手册、胎纹、轮胎尺寸和旋转方向标记。有些车的前后轮尺寸不同，可能不适合前后换位。"],"benefit":["Where permitted, rotating on schedule or as wear indicates can help you use more of the tread you paid for. The technician sets each tire to the pressure for its new position.","若車款容許，按保養表或磨損情況換位，有助充分使用胎紋。技師會按各輪胎的新位置調整胎壓。","若车型允许，按保养表或磨损情况换位，有助于充分利用胎纹。技师会按照各轮胎的新位置调整胎压。"],"wait":["One pair may need replacing while the other still has plenty of tread. Wear on just one edge calls for an inspection too. Moving that tire won’t correct an alignment problem.","其中一對可能已要更換，另一對卻仍有很多胎紋。若只有一邊磨損，還要檢查原因，換位不能修正定位問題。","其中一对可能已经需要更换，另一对却仍有很多胎纹。如果仅一侧磨损，还要检查原因，换位不能修正定位问题。"]},
{"key":"wi","names":["Wiper blade replacement","更換雨刷膠條","更换雨刮片"],"cut":["replacement","雨刷膠條","雨刮片"],"short":"Wipers","tags":[["Rubber edge","橡膠邊緣","橡胶边缘"],["Cleared glass","刮淨的玻璃","刮净的玻璃"]],"what":["A narrow rubber edge presses against the windshield and pushes water out of your view. It needs to flex and follow the curve of the glass as the arm moves.","雨刷靠一條橡膠邊緣貼着擋風玻璃，把雨水推開。膠條要有彈性才能隨雨刷臂移動，緊貼玻璃弧面。","雨刮片靠一条橡胶边缘贴着挡风玻璃，把雨水推开。胶条需要有弹性才能随雨刮臂移动，紧贴玻璃弧面。"],"why":["Tree sap or road film can smear even with a good blade. After cleaning the glass and rubber, the technician checks for splits, hardened edges and gaps where the blade no longer touches.","樹液或路面油膜可令完好的雨刷也刮不乾淨。清潔玻璃和膠條後，技師會檢查裂口、硬化及沒有貼緊的位置。","树液或路面油膜可能让完好的雨刮片也刮不干净。清洁玻璃和胶条后，技师会检查裂口、硬化和未贴紧的位置。"],"benefit":["A correctly fitted blade restores even contact. Testing it on wet glass shows whether it clears your line of sight or whether the arm itself needs attention.","換上合適雨刷可恢復均勻接觸。在濕玻璃上試刮，可確認視野是否清晰，以及雨刷臂是否需要維修。","换上合适的雨刮片可恢复均匀接触。在湿玻璃上试刮，可确认视野是否清晰，以及雨刮臂是否需要维修。"],"wait":["A torn blade can expose a hard edge that scratches the glass. Streaks can hide a pedestrian in heavy rain. If you can’t see clearly, stop somewhere safe until visibility is restored.","膠條破裂後露出的硬邊可能刮花玻璃。大雨時水痕會遮擋行人。若看不清前路，請安全停車，視野恢復才繼續。","胶条破裂后露出的硬边可能划伤玻璃。大雨时水痕会挡住行人。如果看不清前路，请安全停车，视野恢复后再继续。"]},
{"key":"at","names":["Automatic transmission fluid change","更換自動波箱油","更换自动变速箱油"],"cut":["fluid change","自動波箱油","自动变速箱油"],"short":"Automatic transmission fluid","tags":[["Clutch plates","離合器片","离合器片"],["Fluid pressure","油壓","油压"]],"what":["Inside a conventional automatic, fluid pressure squeezes a stack of clutch plates together to engage a gear. The same fluid carries away heat and helps the plates grip smoothly as you shift.","傳統自動波箱靠油壓把一組離合器片壓在一起，接合所需的檔位。波箱油同時帶走熱力，讓離合器片在換檔時平順接合。","传统自动变速箱靠油压把一组离合器片压紧，接合所需的挡位。变速箱油同时带走热量，让离合器片在换挡时平顺接合。"],"why":["Heat and repeated shifts gradually change how the fluid protects parts and controls friction. Check your vehicle’s schedule, including any shorter interval for towing. A low level calls for a leak check. Colour alone can’t tell you when to change it.","高溫及反覆換檔會逐漸改變油液的保護及摩擦特性。按車輛保養表決定換油時間，並留意拖車用途有否較短週期。油量偏低須查漏，單靠顏色不能判斷是否要換油。","高温和反复换挡会逐渐改变油液的保护和摩擦特性。按车辆保养表确定换油时间，并注意牵引时是否有更短的周期。液位偏低要查漏，单凭颜色不能判断是否需要换油。"],"benefit":["The technician uses the fluid specified for your exact transmission and sets the level using the factory procedure. That helps protect the clutches and keep shifts smooth. CVTs and dual-clutch units can need different fluids and procedures.","技師會選用這款波箱指定的油液，並按原廠程序校準油量，有助保護離合器和保持換檔順暢。無段變速及雙離合器波箱的用油和工序可能不同。","技师会选用这款变速箱指定的油液，并按厂家程序校准液位，有助于保护离合器，让换挡更平顺。无级和双离合变速箱的用油和操作流程可能不同。"],"wait":["If the clutches slip, extra heat can damage their friction surfaces. Replacing worn internal parts can mean taking the transmission apart. Fresh fluid can’t rebuild them. If the engine races but the car loses drive, stop safely and call for help.","離合器打滑會產生額外熱力，可能損壞摩擦面。更換內部零件可能要拆解波箱，換油無法修復磨損。若引擎轉速突然上升但車輛失去動力，請安全停車求助。","离合器打滑会产生额外热量，可能损伤摩擦面。更换内部零件可能要拆解变速箱，换油无法修复磨损。若发动机转速突然升高但车辆失去动力，请安全停车求助。"]},
{"key":"mt","names":["Manual transmission fluid change","更換手動波箱油","更换手动变速箱油"],"cut":["fluid change","手動波箱油","手动变速箱油"],"short":"Manual transmission fluid","tags":[["Gear teeth","齒輪齒面","齿轮齿面"],["Synchronizer ring","同步環","同步环"]],"what":["As you move the gear lever, a small ring uses friction to match the speed of two spinning parts before they lock together. The fluid must protect the gears and bearings while still letting that ring grip.","你推動波棍時，同步環會利用摩擦力，讓兩個零件的轉速一致才接合。波箱油既要保護齒輪和軸承，也要讓同步環有足夠摩擦力。","你推动挡杆时，同步环会利用摩擦力，让两个零件的转速一致再接合。变速箱油既要保护齿轮和轴承，也要让同步环有足够的摩擦力。"],"why":["Heat and wear can leave the oil less able to protect loaded gear teeth. Use the interval for your gearbox and driving conditions. If the level is low or shifting has changed, check for leaks and clutch problems first.","高溫和磨損會令油液逐漸失去保護受力齒面的能力。要按波箱型號及用車情況決定換油週期。若油量偏低或轉檔感覺有變，先檢查有否漏油及離合器問題。","高温和磨损会让油液逐渐失去保护受力齿面的能力。应按变速箱型号和用车情况确定换油周期。若液位偏低或换挡感觉有变，先检查有无漏油及离合器问题。"],"benefit":["Draining the old oil removes suspended wear particles. Refilling to the correct level with the specified fluid helps protect bearings and can make shifts easier if the old fluid was the cause.","放走舊油能帶走懸浮的磨損微粒。加注指定油液至正確油位有助保護軸承。若換檔不順是舊油引起，換油後有機會改善。","放掉旧油能带走悬浮的磨损颗粒。加注指定油液至正确液位有助于保护轴承。若换挡不顺是旧油引起，换油后有可能改善。"],"wait":["With too little lubrication, gear teeth and bearings can wear and start to whine. Forcing a grinding shift can damage more parts. Once the ring or teeth are worn, fixing the problem may require opening the gearbox.","潤滑不足會令齒輪和軸承磨損及發出嗡鳴。磨齒時強行入檔可能損壞更多零件。一旦同步環或齒面受損，可能要拆開波箱維修。","润滑不足会导致齿轮和轴承磨损并发出嗡鸣。打齿时强行挂挡可能损坏更多零件。一旦同步环或齿面受损，可能需要拆开变速箱维修。"]}
);
// Routine service covers four wheels. Keep the old axle-specific service
// entries for previously sent customer links only.
const serviceSymptoms={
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
 of:["Sludge can build up quietly. Dark oil by itself doesn’t tell you the engine needs flushing. An oil pressure warning calls for a safe stop and engine shutdown right away.","油泥可以慢慢積聚而沒有徵兆。單憑機油顏色深無法判斷是否要清洗。若機油壓力警示燈亮起，請立即安全停車並熄匙。","油泥可能悄悄积累。仅凭机油颜色深无法判断是否需要清洗。若机油压力警告灯亮起，请立即安全停车并熄火。"],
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
 of:["When is a regular oil change enough?","甚麼情況下只需正常換機油？","什么情况下只需正常换机油？"],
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
 },["Use up to "+limit+" digits. The entry was left unchanged.","請輸入最多 "+limit+" 位數字，原有數值未有更改。","请输入最多 "+limit+" 位数字，原有数值未更改。"][language]);
}

// CCA is a comparison against the installed battery's label. A review flag
// is not a diagnosis. Use integer comparisons before rounding for display.
function batteryTest(d){
 const rated=String(d.cca?.[0]??""),tested=String(d.cca?.[1]??"");
 if(!rated&&!tested)return null;
 if(!d.items.has("ba")||!/^\d{1,4}$/.test(rated)||!+rated||!/^\d{1,4}$/.test(tested))
  return {error:"Enter both CCA readings in whole amps, or leave both blank. Rated CCA must be above zero."};
 const gap=rated-tested,percent=+(100*tested/rated).toFixed(2);
 return {rated:+rated,tested:+tested,gap,percent,review:10*tested<7*rated||gap>=100,
  suffix:"c"+rated.padStart(4,"0")+tested.padStart(4,"0")};
}
function encodeGuide(d){
 const lng="ETS"[d.lang],model=d.model||"XX",year=d.year||"";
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
 const original=hash,readings=hash.match(/c(\d{4})(\d{4})$/);
 if(readings)hash=hash.slice(0,-9);
 if(!/^#2[ETS](?:XX|\d{2})[A-Z0-9]{2}(?:z?[A-Z][kti]?){1,36}(?:[1-9]|[12][0-9]|3[0-6])$/.test(hash))return null;
 const lang="ETS".indexOf(hash[2]),year=hash.slice(3,5),model=hash.slice(5,7),items=new Map();
 const tokens=hash.slice(7).match(/z?[A-Z][kti]?/g);
 for(const token of tokens){
   const key=token.replace(/[kti]$/,""),id=order.find(k=>codes[k]===key);
   if(!id||items.has(id))return null;
   items.set(id,token.slice(key.length));
 }
 const d={lang,year:year==="XX"?"":"20"+year,model:model==="XX"?"":model,items};
 if(readings)d.cca=[+readings[1],+readings[2]];
 return encodeGuide(d)===original?d:null;
}

function vehicle(d){return [d.year,models[d.model]].filter(Boolean).join(" ")}

function vehicleHeading(d,lang){
 const value=vehicle(d);
 return value?["Your ","您的 ","您的 "][lang]+value:"";
}
