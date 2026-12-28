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
 "bs"
];
const serviceAlternatives=[["db","bt"],["fb","fm","fr"],["rb","rm","rr"],["bs","fb"],["bs","rb"]];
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
   "Dust and leaves build up between the folds. If the debris stays damp, it can support bacteria and mould. A musty smell when the fan starts is a reason to check the filter and the A/C system.",
   "灰塵和碎葉會積聚在濾網的摺縫裏。這些雜物若長期潮濕，細菌和霉菌就有機會滋生。開風扇時若聞到霉味，值得檢查濾網和冷氣系統。",
   "灰尘和碎叶会积在滤芯的褶皱里。如果这些杂物长期潮湿，就可能滋生细菌和霉菌。打开风扇时如果闻到霉味，建议检查滤芯和空调系统。"
  ],
  "benefit": [
   "Replacing a blocked filter helps restore airflow. A fresh, properly fitted filter helps limit how much pollen enters the cabin, especially useful if you or a child who rides with you has seasonal allergies.",
   "更換堵塞的濾網有助恢復出風量。新濾網安裝妥當可減少花粉進入車廂，對有季節性過敏的你或同行的小朋友尤其有用。",
   "更换堵塞的滤芯有助于恢复出风量。正确安装的新滤芯可以减少进入车内的花粉，对有季节性过敏的您或同行的孩子尤其有用。"
  ],
  "wait": [
   "A clogged filter can leave you with weak airflow and a windshield that takes longer to clear on damp mornings. If the smell returns after replacement, the A/C evaporator or a water leak may need attention.",
   "濾網越塞，出風越弱。潮濕的早上，擋風玻璃也可能要更長時間才除到霧。如果換了濾網仍有霉味，便要檢查冷氣蒸發器或是否有滲水。",
   "滤芯越堵，出风越弱。潮湿的早晨，挡风玻璃也可能需要更长时间才能除雾。如果换了滤芯后霉味又出现，还需要检查空调蒸发器或是否有渗水。"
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
   "Heat and age can change the oil’s viscosity, or how easily it flows. Normal wear sheds tiny metal particles. A magnetic drain plug, if fitted, catches some steel particles. Fine grey paste can be normal. Larger flakes or chips deserve a closer look.",
   "高溫和老化會改變油的黏度，影響流動性。齒輪正常磨損會產生微細金屬屑。部分車型的磁性放油螺絲會吸住一些鐵屑。薄薄的灰色油泥可以是正常現象，但較大的金屬碎片就需要進一步檢查。",
   "高温和老化会改变油的黏度，影响流动性。齿轮正常磨损会产生细小的金属屑。部分车型的磁性放油螺塞会吸住一些铁屑。少量灰色油泥可能是正常现象，但较大的金属碎片需要进一步检查。"
  ],
  "benefit": [
   "Draining the oil removes suspended debris. Refilling with the specified oil restores the protective film. If the level is low, the shop also needs to find out why.",
   "放走舊油可以帶走懸浮的雜質。加回指定規格的油有助重新形成保護油膜。若油量不足，還要查明原因。",
   "排出旧油可以带走悬浮的杂质。加注规定规格的油有助于重新形成保护油膜。如果油量不足，还需要查明原因。"
  ],
  "wait": [
   "Low oil or abrasive debris can permanently score the gears and bearings. Once the surfaces are damaged, fresh oil can’t repair them. Severe wear can mean an expensive rebuild or replacement of the front differential.",
   "油量不足或油中有硬質雜質，可能會令齒輪和軸承留下永久刮痕。換油無法修復已受損的表面。嚴重磨損時，可能要花大筆費用翻修或更換整個前差速器。",
   "油量不足或油中有硬质杂质，可能会给齿轮和轴承留下永久划痕。换油无法修复受损的表面。严重磨损时，可能需要花一大笔钱大修或更换整个前差速器。"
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
   "Heat ages the oil, and normal gear wear releases tiny metal particles. A magnetic plug, if fitted, catches some steel dust. It can’t catch every particle or remove water that gets in after submersion.",
   "高溫和長期使用會令油液老化，齒輪磨損亦會產生微細金屬屑。部分車型的磁性放油螺絲能吸住一些鐵屑，卻無法清除所有雜質，或差速器浸水後滲入的水分。",
   "高温和长期使用会使油液老化，齿轮磨损也会产生细小的金属屑。部分车型的磁性放油螺塞能吸住一些铁屑，却无法清除所有杂质，或差速器被淹后渗入的水分。"
  ],
  "benefit": [
   "Changing the rear oil removes much of the contamination and restores lubrication. A separate rear differential holds its own oil, so servicing the front leaves the rear oil unchanged.",
   "更換後差速器油可帶走大部分污染物，恢復潤滑。獨立後差速器有自己的油室，只換前差速器油不會更換後面的油。",
   "更换后差速器油可以带走大部分污染物，恢复润滑。独立后差速器有自己的油腔，只换前差速器油不会更换后面的油。"
  ],
  "wait": [
   "Poor lubrication can leave pits in gears and bearings. A new whine or rumble may be a warning. Once the metal is damaged, fixing it may require a costly overhaul or a complete rear differential. A leak needs repair too.",
   "潤滑不足可能令齒面和軸承出現凹坑。車尾新出現的嗡鳴或隆隆聲值得留意。金屬一旦受損，可能要大修或更換整個後差速器，費用遠高於換油。漏油也要另外處理。",
   "润滑不足可能导致齿面和轴承出现凹坑。车尾新出现的嗡鸣或隆隆声值得注意。金属一旦受损，可能需要大修或更换整个后差速器，费用远高于换油。漏油也需要另外处理。"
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
   "On engines with direct injection alone, the injector sprays fuel inside the cylinder. Fuel never washes the backs of the intake valves, so oily vapours can leave deposits there.",
   "只採用缸內直噴的引擎，會把汽油直接噴入汽缸。汽油沒有流過進氣門背面，油氣便可能在那裏逐漸形成積碳。",
   "只采用缸内直喷的发动机会把汽油直接喷入气缸。汽油不会流过进气门背面，油气就可能在那里逐渐形成积碳。"
  ],
  "why": [
   "Deposits can restrict airflow. Severe buildup can interfere with valve sealing, causing a rough cold start, misfires and a check engine light. These symptoms have several possible causes. Diagnosis determines whether cleaning will help.",
   "積碳會阻礙進氣，嚴重時氣門可能關不緊，令冷車起動時抖動、失火或亮起引擎警示燈。先查明原因，才能判斷清潔是否有幫助。",
   "积碳会阻碍进气，严重时气门可能关不严，导致冷启动时抖动、失火或发动机故障灯亮起。先查明原因，才能判断清洁是否有帮助。"
  ],
  "benefit": [
   "When deposits are the cause, cleaning the affected surfaces can restore smoother running. Intake valve cleaning must reach the valves directly. A fuel tank additive alone won’t reach them on this design.",
   "若問題源於積碳，清潔受影響的表面有助恢復引擎運轉的順暢度。這類引擎要直接清潔進氣門背面，單靠油缸添加劑無法清洗該位置。",
   "如果问题源于积碳，清洁受影响的部位有助于恢复发动机平稳运转。这类发动机需要直接清洁进气门背面，单靠油箱添加剂无法清洗这个位置。"
  ],
  "wait": [
   "Light deposits may respond to a suitable intake treatment. Once carbon hardens, the shop may need to remove the intake manifold and clean the valves mechanically. On some engines that means walnut-shell blasting. The extra labour can make the repair much more expensive.",
   "較輕的積碳有機會用合適的進氣清潔劑清除。積碳變硬後，技師可能要拆下進氣歧管，直接清潔氣門。部分引擎可用核桃砂噴洗，額外工時會令費用大幅增加。",
   "较轻的积碳可能用合适的进气清洗剂就能清除。积碳变硬后，技师可能要拆下进气歧管，直接清洁气门。部分发动机可用核桃砂喷洗，额外工时会让费用大幅增加。"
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
   "A spark jumps a tiny gap at the tip of each plug to ignite the air and fuel in the cylinder. This happens thousands of times a minute as you drive.",
   "火花塞尖端的火花跳過微小間隙，點燃汽缸裏的混合氣。行車時，引擎每分鐘會點火數千次。",
   "火花塞尖端的火花跳过微小间隙，点燃气缸内的混合气。行驶中，发动机每分钟会点火数千次。"
  ],
  "why": [
   "Each spark wears the electrodes a little. As the gap widens, it takes more voltage to fire the plug. A worn plug may idle smoothly yet misfire when you accelerate uphill.",
   "每次點火都會令電極輕微磨損。間隙越大，所需電壓越高。磨損的火花塞在怠速時可能表現正常，上斜加速時卻會失火。",
   "每次点火都会让电极轻微磨损。间隙越大，所需电压越高。磨损的火花塞在怠速时可能表现正常，上坡加速时却会失火。"
  ],
  "benefit": [
   "Replacing worn or due plugs with the correct type helps the engine fire consistently under load. Replacement intervals vary by engine, even within the same model.",
   "按引擎的保養週期或磨損情況換上合適的火花塞，有助引擎在高負荷下穩定點火。即使同一車款，不同引擎的更換週期也可能不同。",
   "按照发动机的保养周期或磨损情况换上合适的火花塞，有助于发动机在高负荷下稳定点火。即使同一车型，不同发动机的更换周期也可能不同。"
  ],
  "wait": [
   "A persistent misfire can send unburned fuel into the exhaust and overheat the catalytic converter. What started as a worn plug can turn into a costly exhaust repair. A flashing engine light needs prompt attention.",
   "持續失火會令未燃燒的汽油進入排氣系統，令催化轉換器過熱。原本只需換火花塞的問題，可能變成昂貴的排氣系統維修。引擎故障燈若閃爍，應立即處理。",
   "持续失火可能让未燃烧的汽油进入排气系统，导致三元催化器过热。原本只需换火花塞的问题，可能演变成高额的排气系统维修。发动机故障灯闪烁时应立即处理。"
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
   "Most passenger car brake fluids gradually absorb moisture. That lowers the boiling point, even if the pedal feels normal on your daily commute. Time in service and a suitable fluid test help guide timing.",
   "大部分私家車的煞車油會逐漸吸收水分，令沸點下降。平日開車時，腳踏感覺仍可能很正常。可按使用時間和合適的油液檢測結果決定更換時機。",
   "大多数乘用车的制动液会逐渐吸收水分，导致沸点降低。日常通勤时，刹车脚感可能仍然正常。可结合使用年限和适当的油液检测结果判断何时更换。"
  ],
  "benefit": [
   "Fresh fluid of the specified type resists boiling during repeated braking, such as on a long mountain descent. Its additives also help protect hydraulic parts from corrosion.",
   "換上指定規格的新油，可降低長斜路下坡時反覆煞車令油液沸騰的風險。新油的添加劑也有助防止液壓零件腐蝕。",
   "更换符合规格的新制动液，有助于降低长下坡反复刹车时油液沸腾的风险。新液中的添加剂也能帮助防止液压部件腐蚀。"
  ],
  "wait": [
   "If the fluid boils, vapour bubbles compress when you press the pedal. The pedal can sink farther and braking can weaken. A soft pedal or low fluid needs immediate inspection for a fault or leak, even if an exchange is due.",
   "若油液沸騰，產生的氣泡受壓時會縮小。腳踏可能越踩越深，制動力也會下降。若腳踏變軟或油位過低，應立即檢查有否故障或滲漏，不能單靠換油處理。",
   "如果制动液沸腾，产生的气泡受压会缩小。踏板可能踩得更深，制动力也会下降。踏板变软或液位偏低时，应立即检查是否存在故障或泄漏，不能只靠换液处理。"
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
   "Belt rubber ages even when your car sits. A weak tensioner spring, rough pulley bearing or worn damper can also make the belt bounce or run off-centre. A technician checks the belt for wear and tests the tensioner separately before recommending both parts.",
   "即使車輛長期停放，皮帶橡膠仍會老化。張緊器彈簧疲弱、皮帶輪軸承轉動不順或阻尼器失效，也可能令皮帶跳動或走偏。技師會檢查皮帶磨損情況，並另行測試張緊器，才判斷是否需要一併更換。",
   "即使车辆长期停放，皮带橡胶仍会老化。张紧器弹簧疲软、带轮轴承转动不顺或阻尼器失效，也可能使皮带跳动或跑偏。技师会检查皮带磨损情况，并单独测试张紧器，再判断是否需要一起更换。"
  ],
  "benefit": [
   "When both parts are worn, replacing them together helps the belt track straight. It protects the new belt from the same slipping and edge wear that damaged the old one.",
   "若兩者都已磨損，一併更換有助皮帶保持正確運行軌跡，也能避免新皮帶因同樣的打滑或邊緣磨損而提早損壞。",
   "如果两者都已磨损，一起更换有助于皮带保持正确的运行轨迹，也能避免新皮带因同样的打滑或边缘磨损而提前损坏。"
  ],
  "wait": [
   "A slipping belt builds heat and can shred or come off. If it drives the alternator, charging stops and the engine can stall. A failed tensioner can cost you another belt and a tow.",
   "皮帶打滑會生熱，可能撕裂或脫落。若這條皮帶帶動發電機，充電便會中斷，引擎也可能熄火。張緊器失效，可能要再付一次換皮帶和拖車的費用。",
   "皮带打滑会发热，可能撕裂或脱落。如果这条皮带带动发电机，充电就会中断，发动机也可能熄火。张紧器失效可能让您再花一次换皮带和拖车的钱。"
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
   "Belt rubber ages even when your car sits. Heat speeds up that process. Some belts crack, while others lose grip as the ribs wear down without obvious cracks. A technician checks the ribs and edges for wear, missing pieces and fraying, even on a low-mileage car.",
   "即使車輛長期停放，皮帶橡膠仍會老化，高溫更會加速老化。有些皮帶會龜裂，有些則會因凸紋磨平而打滑，即使看不到裂紋。即使行車里數不多，技師也會檢查凸紋和邊緣有否磨損、缺角或起毛。",
   "即使车辆长期停放，皮带橡胶仍会老化，高温还会加速老化。有些皮带会开裂，有些则会因凸筋磨平而打滑，即使没有明显裂纹。即使行驶里程很少，技师也会检查凸筋和边缘是否磨损、缺损或起毛。"
  ],
  "benefit": [
   "A new belt restores grip. When the tensioner and pulleys are in good condition, replacing just the belt keeps the cost focused on the worn part.",
   "新皮帶能恢復抓力。若張緊器和皮帶輪運作正常，只更換磨損的皮帶便可省下不必要的零件費。",
   "新皮带能恢复抓力。张紧器和带轮状态良好时，只更换磨损的皮带就能省下不必要的零件费用。"
  ],
  "wait": [
   "A snapped belt can leave you stranded. If it drives the alternator, the car runs on the remaining battery charge until it stops. If it drives a water pump, the engine can overheat.",
   "皮帶斷裂可能令車輛拋錨。若它帶動發電機，車輛只可靠電池餘電行駛，電量耗盡便會熄火。若它帶動水泵，引擎可能過熱。",
   "皮带断裂可能让车抛锚。如果它带动发电机，车辆只能靠电瓶余电维持运转，电量耗尽就会熄火。如果它带动水泵，发动机可能过热。"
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
   "The centre of a tire can look fine while the inner edge is worn smooth. The lowest tread reading, cuts, bulges or exposed cords can tell a different story.",
   "胎面中央看似正常，內側邊緣卻可能已磨平。要比較每條胎不同位置的最淺讀數，並查看有否割痕、鼓包或露出簾線。",
   "胎面中间看着正常，内侧边缘却可能已经磨平。需要检查每条轮胎各处最浅的花纹深度，以及割伤、鼓包或帘线外露等情况。"
  ],
  "benefit": [
   "Suitable replacements restore tread depth and wet grip. Finding the cause of uneven wear, such as misalignment, helps protect the money you spend on the new set.",
   "合適的新胎有助恢復坑紋深度和濕地抓地力。找出偏磨原因，例如車輪定位不準，能避免新胎再次過早磨損。",
   "合适的新胎有助于恢复花纹深度和湿地抓地力。查清偏磨原因，例如车轮定位不准，有助于避免新胎再次过早磨损。"
  ],
  "wait": [
   "Shallow tread increases the risk of sliding on standing water and can lengthen wet stops. A bulge or exposed cords can signal structural damage. Don’t drive on that tire. Arrange help.",
   "坑紋過淺，駛過積水時較易出現水漂，濕地煞車距離也可能變長。鼓包或露出簾線可能表示輪胎結構已受損。請勿繼續使用該輪胎行駛，應安排救援。",
   "花纹过浅会增加车辆在积水路面上滑水的风险，也可能延长湿地刹车距离。鼓包或帘线外露可能表示轮胎结构已受损。请勿继续使用该轮胎行驶，应安排救援。"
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
   "A technician must remove the tire to check for hidden damage. Only a small puncture in the repairable tread area may qualify. A shoulder or sidewall puncture rules out this repair.",
   "技師要拆下輪胎，檢查內部有否暗傷。只有胎面可修補範圍內的小孔才有機會修補。胎肩或胎側穿孔則不能用這種方法。",
   "技师需要拆下轮胎检查内部暗伤。只有胎面可修补区域的小孔才可能适合修补。胎肩或胎侧穿孔不能用这种方法修复。"
  ],
  "benefit": [
   "For an eligible puncture, the stem fills the channel and an inner patch seals the liner. That keeps air in and helps keep water away from the steel belts, potentially saving the tire.",
   "若適合修補，膠梗會填滿穿孔通道，內貼片則密封氣密層。兩者既能防止漏氣，也有助避免水分接觸鋼絲層，讓輪胎繼續使用。",
   "如果适合修补，胶梗会填满穿孔通道，内补片则密封气密层。这样既能防止漏气，也有助于避免水分接触钢丝层，让轮胎继续使用。"
  ],
  "wait": [
   "Driving low on air can destroy the inner structure before the outside looks damaged. A repairable leak can turn into the cost of a new tire or a sudden failure. Don’t keep driving on a flat.",
   "胎壓不足時繼續行駛，外表還未見損壞，內部結構可能已報廢。原本可以補胎，最後可能要買新胎，甚至在行車時突然失效。輪胎沒氣便要停駛。",
   "缺气时继续行驶，外表还看不出损伤，内部结构可能已经损坏。原本能补的轮胎最后可能需要更换，甚至在行驶中突然失效。轮胎没气就不要继续行驶。"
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
   "The mass airflow sensor measures how much air enters the engine. The engine computer uses that reading to decide how much fuel to inject.",
   "空氣流量感應器量度進入引擎的空氣量，讓引擎電腦計算合適的噴油量。",
   "空气流量传感器测量进入发动机的空气量，发动机电脑据此计算合适的喷油量。"
  ],
  "why": [
   "Dust or oily residue can coat the sensing element and distort the reading. Live readings and an inspection help distinguish contamination from an air leak or an electrical fault.",
   "灰塵或油垢附在感應元件上，可能令讀數失準。技師可透過即時數據和檢查，分辨原因是污垢、進氣系統漏氣，還是電路故障。",
   "灰尘或油污附着在感应元件上，可能导致读数失准。技师可以通过实时数据和检查，分辨原因是污垢、进气系统漏气还是电路故障。"
  ],
  "benefit": [
   "If the sensor design allows cleaning, removing residue may restore accurate readings and save the cost of a replacement. A properly sealed air filter helps keep dust from returning.",
   "如果感應器適合清潔，清除污垢後讀數可能恢復正常，省下更換零件的費用。裝妥空氣濾芯也有助防止灰塵再次進入。",
   "如果传感器允许清洁，去除污垢后读数可能恢复正常，省下更换零件的费用。正确安装空气滤芯也有助于防止灰尘再次进入。"
  ],
  "wait": [
   "An incorrect air reading can leave the engine running rough or hesitating as you accelerate. If the reading stays out of range after cleaning, the underlying fault still needs diagnosis.",
   "讀數失準可能令引擎運轉不穩，加速時反應遲緩。清潔後若讀數仍然異常，便要進一步找出故障原因。",
   "读数失准可能导致发动机运转不稳，加速时反应迟缓。如果清洁后读数仍然异常，就需要进一步查明原因。"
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
   "Even a thin ring of deposits around the edge can obstruct that gap. Uneven idling or stalling as you come to a stop can be reasons to inspect it.",
   "閥片邊緣即使只有薄薄一圈積垢，也可能阻礙氣流。怠速不穩或停車時引擎熄火，都可能與此有關。",
   "即使阀片边缘只有薄薄一圈积垢，也可能阻碍气流。怠速不稳或停车时发动机熄火，都可能与此有关。"
  ],
  "benefit": [
   "Cleaning the plate and its housing clears the air passage. If deposits caused the problem, this can smooth out the idle and avoid replacing the throttle body.",
   "清潔閥片和內壁可讓氣流更順暢。如果問題源於積垢，清潔便有機會令怠速回復平穩，省下更換整個節氣門的費用。",
   "清洁阀片和内壁可以让气流更顺畅。如果问题源于积垢，清洁就可能让怠速恢复平稳，省下更换整个节气门的费用。"
  ],
  "wait": [
   "With a restricted passage, the engine can keep stumbling or become harder to start. Stalling needs prompt diagnosis. A damaged throttle motor or sensor requires a different repair.",
   "氣道持續受阻，引擎可能運轉不順，甚至難以啟動。如果引擎熄火，應盡快檢查。節氣門摩打或感應器故障則需要另行維修。",
   "气道持续受阻，发动机可能运转不畅，甚至难以启动。如果发动机熄火，应尽快检查。节气门电机或传感器故障则需要另行维修。"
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
   "Those additives wear out over time. The vehicle’s service schedule helps determine when a change is due. Contamination may call for a flush. A falling level needs a separate leak check.",
   "添加劑的保護作用會隨時間減弱。更換時間視乎車廠的保養週期，冷卻液受污染時可能需要沖洗系統。液位持續下降則要另行檢查有否滲漏。",
   "添加剂的保护作用会随时间减弱。更换时间取决于车辆保养周期，冷却液受污染时可能需要冲洗系统。液位持续下降则需另行检查是否泄漏。"
  ],
  "benefit": [
   "A technician drains the old coolant. Refilling with the correct coolant mixture restores corrosion and freeze protection, helping protect the pump and radiator.",
   "技師排走舊冷卻液。加入規格和濃度合適的冷卻液，有助恢復防鏽和防凍能力，保護水泵及水箱。",
   "技师排出旧冷却液。加入规格和浓度合适的冷却液，有助于恢复防腐和防冻能力，保护水泵和散热器。"
  ],
  "wait": [
   "Corrosion debris can damage a water pump seal or block narrow passages. Loss of cooling can lead to expensive engine damage. If the engine overheats, stop safely and get help. Never open a hot cooling system.",
   "鏽屑可能損壞水泵密封圈或堵塞狹窄的管道。散熱不足可令引擎過熱，帶來高昂的維修費。引擎過熱時請安全停車求助，切勿在高溫下打開冷卻系統的蓋子。",
   "锈屑可能损坏水泵密封圈或堵塞狭窄的管道。散热不足可能导致发动机过热，带来高昂的维修费用。发动机过热时请安全停车求助，切勿在高温下打开冷却系统的盖子。"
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
   "A failed rear light can be hard to spot from the driver’s seat. A light check identifies which lamp is out and whether a replaceable bulb, socket or integrated LED unit needs attention.",
   "坐在駕駛席不容易察覺車尾的燈已熄滅。檢查可找出失靈的車燈，分辨問題出在可更換的燈泡、燈座還是一體式 LED 燈組。",
   "坐在驾驶位不容易察觉车尾的灯已经不亮了。检查可以找出失灵的车灯，分辨问题出在可更换的灯泡、灯座还是一体式 LED 灯组。"
  ],
  "benefit": [
   "When a replaceable bulb has burned out, a new bulb restores the light without the cost of a whole lamp. Some sealed LED lights require replacement as a unit.",
   "如果只是可更換的燈泡燒掉，換上新燈泡便能恢復照明，省下更換整套車燈的費用。部分密封式 LED 車燈則需要整組更換。",
   "如果只是可更换的灯泡烧坏了，换上新灯泡就能恢复照明，省下更换整套车灯的费用。部分密封式 LED 车灯则需要整组更换。"
  ],
  "wait": [
   "An unlit headlight reduces what you can see at night. A failed brake light or turn signal can give the driver behind you less time to react, especially in heavy rain or traffic.",
   "頭燈失靈會影響夜間視野。煞車燈或方向燈失靈，可能令後車司機少了反應時間，尤其在大雨或交通繁忙時。",
   "前照灯失灵会影响夜间视野。刹车灯或转向灯失灵，可能让后车司机来不及反应，尤其是在大雨或交通繁忙时。"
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
   "Dust gradually fills the folds and restricts airflow. Driving on dusty roads can load a filter sooner. A torn filter or a loose seal can let dirt bypass it altogether.",
   "灰塵會逐漸填滿濾芯的摺位，阻礙進氣。經常駛經多塵路段，濾芯可能更快堵塞。濾芯破損或邊緣密封不良，沙塵就可能繞過濾芯進入引擎。",
   "灰尘会逐渐填满滤芯的褶皱，阻碍进气。经常行驶在多尘路段，滤芯可能更快堵塞。滤芯破损或边缘密封不严，沙尘就可能绕过滤芯进入发动机。"
  ],
  "benefit": [
   "Replacing a restricted filter can restore acceleration when the engine needs more air, such as on a highway ramp. Seating the filter correctly also protects the airflow sensor from dirt.",
   "換掉堵塞的濾芯，在駛上高速公路等需要大量進氣的時候，有助恢復加速表現。妥善安裝濾芯也有助保護空氣流量感應器。",
   "更换堵塞的滤芯，有助于在驶上高速公路等需要大量进气的时候恢复加速表现。正确安装滤芯也有助于保护空气流量传感器。"
  ],
  "wait": [
   "A blocked filter can leave the car feeling sluggish under load. Grit getting past a damaged or poorly sealed filter can contaminate the sensor and accelerate wear inside the engine.",
   "濾芯堵塞會令車輛在上斜等負荷較高的情況下顯得乏力。沙塵若從破損或密封不良的濾芯旁進入，可能弄髒感應器，並加快引擎內部磨損。",
   "滤芯堵塞可能导致车辆在爬坡等负荷较高的情况下动力不足。沙尘如果从破损或密封不严的滤芯旁进入，可能弄脏传感器，并加快发动机内部磨损。"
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
   "A musty smell when you switch on the fan can come from damp dust and pollen trapped on the coil. Moisture gives mould and bacteria a place to grow. A fresh cabin filter alone won’t clean the coil.",
   "開風扇時有霉味，可能是蒸發器上積聚了潮濕的灰塵和花粉，讓霉菌和細菌滋生。單換冷氣隔塵網清不到蒸發器。",
   "打开风扇时有霉味，可能是蒸发器上积聚了潮湿的灰尘和花粉，让霉菌和细菌滋生。只换空调滤芯清洁不到蒸发器。"
  ],
  "benefit": [
   "A technician checks the drain and treats the evaporator with a compatible cleaner. Removing debris at the source can reduce odour and restore airflow. Some packages include a separate disinfectant for the surfaces listed on its label.",
   "技師檢查排水口，再用合適的清潔劑清洗蒸發器。清走污垢有助減少異味、恢復風量。部分服務另用消毒劑處理標籤指定的表面。",
   "技师检查排水口，再用合适的清洁剂清洗蒸发器。清除污垢有助于减少异味、恢复风量。部分服务另用消毒剂处理标签指定的表面。"
  ],
  "wait": [
   "More debris can restrict airflow and leave the smell coming back every time you start the car. If the air stays warm or the carpet gets wet, the system needs a separate check for a cooling or drainage fault.",
   "污垢越積越多，風量可能減弱，每次開車都可能再聞到異味。若冷氣一直吹暖風或地氈濕了，還要檢查製冷或排水系統。",
   "污垢越积越多，风量可能减弱，每次开车都可能再次闻到异味。如果空调一直吹暖风或地毯潮湿，还要检查制冷或排水系统。"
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
  "Short trips from cold can leave fuel and moisture in the oil because it rarely stays hot long enough for them to evaporate. That’s why the time limit on oil changes still matters when you drive very little.",
  "經常冷車短途行駛，機油未必有足夠時間升溫，燃油和水分容易留在油中。即使里數低，也要留意換油的時間上限。",
  "经常冷车短途行驶，机油可能没有足够时间升温，燃油和水分容易留在油中。即使里程低，也要注意换油的时间上限。"
 ],
 "benefit": [
  "Fresh oil of the specified grade and a new filter help protect bearings and other moving parts. If sludge is visible, a technician can check oil flow and find the cause before deciding how to remove it.",
  "按規格換上新機油和濾芯，有助保護軸承和其他活動零件。若發現油泥，技師可先檢查油路及成因，再決定如何處理。",
  "按规格换上新机油和滤芯，有助于保护轴承和其他运动部件。若发现油泥，技师可先检查油路及成因，再决定如何处理。"
 ],
 "wait": [
  "Heavy sludge can block the oil pickup and starve bearings of lubrication. Routine engine flushes aren’t recommended. Contaminated flushing equipment can damage an engine. If the oil pressure light comes on while driving, pull over safely and switch off the engine.",
  "大量油泥可能堵塞吸油口，令軸承缺油。不建議定期沖洗引擎油路。受污染的清洗設備可能損壞引擎。油壓警示燈亮起時請安全停車並關掉引擎。",
  "大量油泥可能堵塞吸油口，导致轴承缺油。不建议定期冲洗发动机油路。受污染的清洗设备可能损坏发动机。油压警示灯亮起时请安全停车并关闭发动机。"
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
  "A slow start can point to a weak battery, a poor connection or a charging problem. Short trips can leave a healthy battery undercharged. If the tester calls for a recharge, charge and retest before deciding on replacement.",
  "起動緩慢可能與電池老化、接點鬆脫或充電系統有關。經常短途行駛，即使電池狀態良好，亦可能充電不足。如測試儀提示先充電，應充電後再測試，才決定是否更換。",
  "启动缓慢可能与电池老化、接触不良或充电系统故障有关。经常短途行驶，即使电池状况良好，也可能充电不足。如果测试仪提示先充电，应充电后重新测试，再决定是否更换。"
 ],
 "benefit": [
  "When a test confirms the battery can no longer supply enough starting current, a correctly specified replacement helps restore reliable starts, especially on cold mornings.",
  "若測試確認電池已無法提供足夠的起動電流，更換規格合適的電池有助車輛順利起動，尤其在寒冷的早上。",
  "如果测试确认电池已无法提供足够的启动电流，更换规格合适的电池有助于车辆顺利启动，尤其是在寒冷的早晨。"
 ],
 "wait": [
  "A weak battery can leave you needing a boost or roadside assistance. A battery warning light while driving can indicate a charging system fault. Replacing the battery alone won’t fix that fault.",
  "電池太弱可能令車輛無法起動，需要借電或召喚道路救援。行駛時亮起電池警示燈可能代表充電系統故障，單靠更換電池無法解決。",
  "电池过弱可能导致车辆无法启动，需要搭电或道路救援。行驶中电池警告灯亮起可能表示充电系统故障，单靠更换电池无法解决。"
 ]
}
];
// Routine service covers four wheels. Keep the old axle-specific service
// entries for previously sent customer links only.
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
  "Road salt, moisture and dirt can make brake parts stick. On a disc brake, a small pin helps the caliper slide. If that pin sticks, one pad can keep rubbing the disc even when you’re off the brakes.",
  "路鹽、濕氣及污垢會令煞車部件卡住。碟式煞車靠導銷讓卡鉗滑動，若導銷卡住，鬆開煞車後，一側煞車皮可能仍然磨擦煞車碟。",
  "道路盐分、湿气和污垢会让刹车部件卡住。盘式刹车靠导向销让卡钳滑动。如果导向销卡住，松开刹车后，一侧刹车片可能仍在摩擦刹车盘。"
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
   "Shallow grooves or uneven thickness can leave new pads pressing unevenly. Resurfacing is suitable only if the manufacturer allows it, the rotors are sound and measurements show they’ll still meet thickness limits after machining.",
   "淺坑紋或厚薄不均會令新煞車皮受力不均。只有車廠允許、碟身完好，而且量度後確定車削後的厚度仍符合規格，才適合車削。",
   "浅沟槽或厚薄不均会使新刹车片受力不均。只有厂家允许、盘体完好，且测量后确认车削后的厚度仍符合规定，才适合车削。"
  ],
  benefit:[
   "A smooth, even surface helps the new pads make consistent contact. Reusing sound rotors can save the cost of buying new ones.",
   "平整的碟面有助新煞車皮均勻貼合。繼續使用狀況良好的煞車碟，還可省下購買新碟的費用。",
   "平整的盘面有助于新刹车片均匀贴合。继续使用状况良好的刹车盘，还可省下购买新盘的费用。"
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
   "New pads alone can’t fix a rotor with a deep crack or too little metal. Deep grooves may also require replacement if smoothing them would leave too little metal to meet the manufacturer’s thickness limit.",
   "若煞車碟有深裂紋或過薄，單換煞車皮無法解決問題。若碟面坑紋太深，車平後的厚度會低於車廠規定，也需要換碟。",
   "若刹车盘有深裂纹或过薄，单换刹车片无法解决问题。若盘面沟槽太深，车平后的厚度会低于厂家规定，也需要换盘。"
  ],
  benefit:[
   "New rotors give the pads even surfaces to grip and restore the metal thickness that helps absorb heat during braking.",
   "新煞車碟讓煞車皮均勻貼合，並恢復原有的碟身厚度，有助吸收煞車時產生的熱力。",
   "新刹车盘让刹车片均匀贴合，并恢复原有的盘体厚度，有助于吸收刹车时产生的热量。"
  ],
  wait:[
   "A rotor worn too thin can overheat more easily, and braking may weaken. If a rotor has a deep crack or has reached its discard limit, or you hear grinding or feel reduced braking, stop safely and arrange a tow.",
   "過薄的煞車碟較易過熱，制動力可能減弱。若煞車碟有深裂紋或薄至報廢限度，或聽到金屬磨擦聲、感到制動力減弱，請安全停車並安排拖車。",
   "过薄的刹车盘更容易过热，制动力可能减弱。若刹车盘有深裂纹或薄至报废限度，或听到金属摩擦声、感到制动力减弱，请安全停车并安排拖车。"
  ]
 });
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
 if(!/^#2[ETS](?:XX|\d{2})[A-Z0-9]{2}(?:[A-Z][kti]?){1,20}(?:[1-9]|1[0-9]|20)$/.test(hash))return null;
 const lang="ETS".indexOf(hash[2]),year=hash.slice(3,5),model=hash.slice(5,7),items=new Map();
 const tokens=hash.slice(7).match(/[A-Z][kti]?/g);
 for(const token of tokens){
   const id=order.find(k=>codes[k]===token[0]);
   if(!id||items.has(id))return null;
   items.set(id,token.slice(1));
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
