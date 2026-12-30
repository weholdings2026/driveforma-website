"use strict";
// This public catalogue is loaded only when the dashboard guide is opened.
// Each row holds [name, action, explanation] in English, Hant, Hans and Korean.
// Preserve IDs. Customers may have saved a link to an individual symbol.
window.LaneLights = (() => {
 const brakeSupportTerms="Mazda i-ACTIVSENSE SBS SCBS smart city brake support automatic emergency braking AEB forward collision crashing two 2 cars star starburst impact arrow left sensor radar camera 馬自達 马自达 萬事得 智能 智慧 城市 碰撞 防撞 兩架車 两辆车 自動煞車 自动刹车 制動 制动 輔助 辅助 箭頭 箭头 星 마쓰다 마쯔다 스마트 시티 브레이크 지원 서포트 전방충돌 충돌방지 긴급제동 자동제동 추돌 화살표 별";
 const entries = [
  {id:"cel",colors:["amber"],aliases:"CHECK engine light text lightning service soon MIL malfunction indicator blinking flashing steady motor emissions misfire yellow solid 引擎燈 故障燈 发动机灯 故障灯 閃爍 闪烁 常亮 emission 체크엔진 엔진체크 엔진경고등 엔진모양 배출가스 배기가스 실화 떨림 깜빡임 점멸 점등 출력저하",copy:[
   ["Check engine (CEL)","Flashing while driving, shaking or losing power? Ease off, pull over safely away from dry grass, switch off and get help. A steady light with normal driving calls for a prompt check.","The car has detected an engine or emissions problem. A flashing light often means a misfire, when a cylinder fails to burn its fuel properly. Unburned fuel can overheat the catalytic converter, the part that cleans up exhaust gases. A technician can read the stored fault codes and test for the cause."],
   ["引擎故障燈（CEL）","行車時燈號閃爍、車身抖動或動力下降？請放鬆油門，在遠離乾草的安全位置停車，熄匙求助。若燈號長亮而行車如常，請盡快檢修。","車輛偵測到引擎或廢氣控制系統異常。燈號閃爍常表示汽缸失火，也就是汽缸內的燃油未能正常燃燒。未燃燒的燃油進入排氣管，可令淨化廢氣的催化轉換器過熱受損。技師可讀取故障碼，再做測試找出原因。"],
   ["发动机故障灯（CEL）","行驶中灯光闪烁、车身抖动或动力下降？请松开油门，在远离干草的安全位置停车，熄火求助。若灯光常亮且行驶正常，请尽快检修。","车辆检测到发动机或排放控制系统异常。灯光闪烁常表示气缸失火，也就是气缸内的燃油未能正常燃烧。未燃烧的燃油进入排气管，可能使净化尾气的三元催化器过热受损。技师可以读取故障码，再做测试找出原因。"],
   ["엔진 경고등(CEL)","주행 중 경고등이 깜빡이거나 차가 떨리거나 힘이 떨어지나요? 가속 페달에서 발을 떼고 마른 풀밭에서 멀리 떨어진 안전한 곳에 정차한 뒤 시동을 끄고 도움을 요청하세요. 경고등이 계속 켜져 있고 주행은 정상이라면 빠른 시일 내에 점검받으세요.","차량이 엔진이나 배출가스 제어 계통의 이상을 감지했습니다. 경고등이 깜빡일 때는 실린더 안의 연료가 제대로 타지 않는 ‘실화’가 원인인 경우가 많습니다. 타지 않은 연료가 배기가스를 정화하는 촉매 변환기를 과열시킬 수 있습니다. 정비사가 저장된 고장 코드를 읽고 검사를 통해 원인을 찾을 수 있습니다."]
  ]},
  {id:"tpms",colors:["amber"],aliases:"tires tyres flat tire tyre low pressure monitoring system monitor tpm tpms horseshoe u shaped bowl exclamation point mark ! blinking flashing steady puncture 胎壓 胎压 馬蹄 马蹄 感嘆號 感叹号 驚嘆號 惊叹号 閃爍 闪烁 horse shoe shape sensor air 타이어공기압 저압 저공기압 펑크 바람 공기압부족 말발굽 편자 느낌표 깜빡임 점멸 점등 공기압센서",copy:[
   ["Tire pressure (TPMS)","A tire may be low. Slow down gently, stop somewhere safe and check all tires with a gauge. If a tire is flat, damaged or losing air quickly, call for roadside help.","A steady light usually means at least one tire is well below its recommended pressure. Even a tire that looks fine can overheat if driven with too little air. Use the cold pressure on the driver’s door label. Flashing for 60–90 seconds and then staying on often means a monitor fault, so check pressures manually and arrange service."],
   ["胎壓警示燈（TPMS）","可能有輪胎氣壓不足。請平穩減速，安全停車後用胎壓計逐一檢查輪胎。若輪胎已扁、破損或快速漏氣，請召道路救援。","燈號長亮通常表示至少一個輪胎的氣壓明顯偏低。即使外觀看來正常，胎壓不足的輪胎在行駛時也可能過熱。冷胎標準氣壓見駕駛座車門框標籤。若閃爍 60 至 90 秒後長亮，監測系統可能有故障，請自行量度胎壓並安排檢修。"],
   ["胎压警告灯（TPMS）","可能有轮胎气压不足。请平稳减速，安全停车后用胎压计逐一检查轮胎。若轮胎已瘪、破损或快速漏气，请联系道路救援。","灯光常亮通常表示至少一个轮胎的气压明显偏低。即使外观看起来正常，胎压不足的轮胎在行驶时也可能过热。冷胎标准气压见驾驶座车门框标签。若闪烁 60 至 90 秒后常亮，监测系统可能有故障，请手动测量胎压并安排检修。"],
   ["타이어 공기압 경고등(TPMS)","타이어 공기압이 낮을 수 있습니다. 서서히 감속하고 안전한 곳에 정차해 공기압계로 모든 타이어를 확인하세요. 타이어가 주저앉았거나 손상됐거나 공기가 빠르게 새면 긴급출동을 요청하세요.","계속 켜져 있으면 보통 타이어 한 개 이상의 공기압이 권장치보다 크게 낮다는 뜻입니다. 겉보기에 멀쩡해도 공기압이 낮은 채로 달리면 타이어가 과열될 수 있습니다. 타이어가 식었을 때 운전석 문틀의 라벨에 표시된 권장 공기압을 기준으로 확인하세요. 60~90초간 깜빡이다 계속 켜지면 감지 장치 이상일 수 있으므로 공기압을 직접 측정하고 정비를 예약하세요."]
  ]},
  {id:"flat",colors:["red","amber"],aliases:"flat tire tyre rapid pressure loss blowout puncture run runflat TPMS low air red 爆胎 破胎 漏氣 漏气 胎壓不足 胎压不足 펑크 타이어 공기압 급감 바람빠짐",copy:[
   ["Flat tire","Hold the wheel firmly. Ease off the accelerator gradually, avoid hard braking and pull over safely as the car settles. Call for roadside help.","A FLAT TIRE message can mean a tire has lost enough air to affect steering. Driving farther can damage the wheel. Even run-flat tires have limits. Follow your vehicle and tire instructions."],
   ["輪胎漏氣或爆胎","握穩方向盤，逐漸放鬆油門，避免急煞。車身穩定後安全靠邊停車，召道路救援。","FLAT TIRE 表示輪胎可能已嚴重漏氣，影響轉向。繼續行駛可能損壞輪圈。即使是防爆胎也有使用限制，請依照車主手冊及輪胎指引。"],
   ["轮胎漏气或爆胎","握稳方向盘，逐渐松开油门，避免急刹。车身稳定后安全靠边停车，联系道路救援。","FLAT TIRE 表示轮胎可能已经严重漏气，影响转向。继续行驶可能损坏轮毂。即使是缺气保用轮胎也有使用限制，请遵循车辆和轮胎说明。"],
   ["타이어 펑크","핸들을 단단히 잡고 가속 페달에서 서서히 발을 떼세요. 급제동을 피하고 차가 안정되면 안전한 곳에 세운 뒤 긴급 출동을 요청하세요.","FLAT TIRE는 조향에 영향을 줄 만큼 공기압이 떨어졌다는 뜻일 수 있습니다. 계속 주행하면 휠이 손상될 수 있습니다. 런플랫 타이어도 한계가 있으니 차량과 타이어 설명서를 따르세요."]
  ]},
  {id:"brake",colors:["red"],aliases:"brake system trouble red check fluid circle exclamation mark point ! round handbrake brakes ebd 迫力 煞車 剎車 刹车 制动 感嘆號 感叹号 圓圈 圆圈 煞車油 刹车油 브레이크오일 브레이크액 제동 유압 사이드브레이크 핸드브레이크 동그라미 원형 느낌표",copy:[
   ["Brake system","If the red light stays on with the parking brake released, stop safely and call for a tow. Your brakes could lose stopping power. Do not drive on.","Many cars use the same red light for the parking brake and the brakes you use to slow down. Low brake fluid or a fault in the system that carries pressure from the pedal to the wheels can trigger it. If ABS is lit too, the car may struggle to balance braking force between the wheels. The rear wheels could lock up unexpectedly."],
   ["煞車系統","放開手掣後紅燈仍亮，請立即安全停車並召拖車。煞車力可能減弱，切勿繼續行駛。","不少車款的手掣和腳掣共用同一盞紅燈。煞車油不足，或把踏板壓力傳到車輪的液壓系統故障，都可能令燈號亮起。如果 ABS 燈也亮起，車輛可能無法正常分配前後輪的煞車力。後輪有機會突然鎖死。"],
   ["制动系统","松开驻车制动后红灯仍亮，请立即安全停车并叫拖车。制动力可能减弱，切勿继续行驶。","很多车型的驻车制动和行车制动共用同一盏红灯。刹车油不足，或将踏板压力传到车轮的液压系统故障，都可能触发警告。如果 ABS 灯也亮起，车辆可能无法正常分配前后轮的制动力。后轮可能突然抱死。"],
   ["브레이크 경고등","주차 브레이크를 풀었는데도 빨간 경고등이 계속 켜져 있다면 안전하게 정차하고 견인을 요청하세요. 제동력이 떨어질 수 있으므로 주행을 계속하지 마세요.","많은 차에서 주차 브레이크와 주행 중 사용하는 브레이크가 같은 빨간 경고등을 씁니다. 브레이크액이 부족하거나 페달의 압력을 바퀴로 전달하는 유압 계통에 문제가 생기면 켜질 수 있습니다. ABS 경고등도 함께 켜지면 바퀴별 제동력 조절이 어려워져 뒷바퀴가 갑자기 잠길 수 있습니다."]
  ]},
  {id:"brake-assist",colors:["amber"],aliases:"check brake system assist fault circle exclamation point ! electronic regenerative yellow brakes amber 黃色煞車系統 黃色剎車 黄色制动 刹车辅助 回生 煞車輔助 브레이크 제동장치 경고등 회생제동",copy:[
   ["Yellow brake warning","If braking changes or the red brake light is on too, stop safely and call for a tow. Otherwise, leave extra room and arrange an immediate inspection.","A yellow brake symbol can indicate trouble with electronic brake controls, brake assistance or energy recovery on a hybrid. Check the message when parked to see which function is affected."],
   ["黃色煞車警示","若煞車感覺有異或紅色煞車燈同時亮起，請安全停車並召拖車。否則請增加車距，立即安排檢查。","黃燈可能表示電子煞車控制、煞車輔助或混能車的動能回收系統有異常。泊車後請查看儀錶提示，確認受影響的功能。"],
   ["黄色制动警告","若刹车感觉异常或红色制动灯也亮起，请安全停车并联系拖车。否则请加大车距，立即安排检查。","黄灯可能表示电子制动控制、制动辅助或混动车的能量回收系统异常。停车后请查看仪表提示，确认受影响的功能。"],
   ["노란색 브레이크 경고등","제동감이 다르거나 빨간 브레이크 경고등도 켜지면 안전하게 정차하고 견인을 요청하세요. 그 외에도 거리를 충분히 두고 즉시 점검을 받으세요.","전자식 제동 장치나 제동 보조 기능, 하이브리드 차량의 회생 제동에 이상이 있을 수 있습니다. 주차한 뒤 계기판에서 어떤 기능에 문제가 있는지 확인하세요."]
  ]},
  {id:"abs",colors:["amber"],aliases:"anti-lock brake system trouble 4x4 malfunction anti lock antilock brakes circle round skidding 防鎖死 防抱死 煞車 刹车 브레이크 잠김방지 휠속도 휠센서 제동 에이비에스",copy:[
   ["Anti-lock brakes (ABS)","Red brake light on too, or braking feels different? Stop safely and get a tow. With ABS alone, the wheels could lock. Leave extra space and arrange prompt service.","When you brake hard, ABS rapidly adjusts pressure at each wheel to help you steer. A fault such as a bad wheel speed signal can switch that help off. If only the ABS light is on and the pedal feels normal, regular braking usually still works. A sudden stop on a wet road could still send the car into a skid."],
   ["防鎖死煞車（ABS）","紅色煞車燈也亮起，或煞車感覺異常？請安全停車並召拖車。若只有 ABS 燈亮，車輪仍可能鎖死，請增加車距並盡快檢修。","急煞時，ABS 迅速調節各車輪的煞車壓力，讓你仍可控制方向。若車輪轉速訊號異常，系統可能停止提供輔助。若只有 ABS 燈亮而腳掣感覺正常，一般仍可正常減速。但在濕滑路面急煞時，車輛可能打滑。"],
   ["防抱死制动（ABS）","红色刹车灯也亮起，或刹车感觉异常？请安全停车并叫拖车。若只有 ABS 灯亮，车轮仍可能抱死，请增大车距并尽快检修。","急刹时，ABS 快速调节各车轮的制动压力，帮助你控制方向。若车轮转速信号异常，系统可能停止提供辅助。若只有 ABS 灯亮且踏板感觉正常，通常仍能正常减速。但在湿滑路面急刹时，车辆可能打滑。"],
   ["바퀴 잠김 방지 장치(ABS)","빨간 브레이크 경고등도 켜졌거나 제동 느낌이 달라졌나요? 안전하게 정차하고 견인을 요청하세요. ABS 경고등만 켜져 있어도 제동 시 바퀴가 잠길 수 있으니 평소보다 차간거리를 늘리고 신속히 점검받으세요.","급제동할 때 ABS는 각 바퀴의 제동 압력을 빠르게 조절해 운전자가 방향을 바꿀 수 있도록 돕습니다. 바퀴 속도 신호 등에 이상이 생기면 이 기능이 꺼질 수 있습니다. ABS 경고등만 켜지고 페달 느낌이 정상이라면 일반 제동 기능은 대개 작동합니다. 그래도 젖은 도로에서 급정거하면 차가 미끄러질 수 있습니다."]
  ]},
  {id:"abs-active",colors:["amber","white"],aliases:"ABS ACTIVE antilock brakes pulsating pedal vibration 防鎖死 煞車 啟動 運作 防抱死 制动 工作 작동 제동 진동",copy:[
   ["ABS active","In an emergency stop with ABS, keep firm, steady pressure on the brake pedal. It may pulse under your foot. Avoid pumping it.","Some vehicles briefly display ABS ACTIVE when the system adjusts braking to keep the wheels turning. A plain ABS light that stays on after startup can indicate a fault."],
   ["防鎖死煞車運作中","使用 ABS 緊急煞車時，請持續用力踏穩煞車腳踏。腳踏可能震動，切勿反覆放開再踏。","部分車款在調節煞車力、防止車輪鎖死時會短暫顯示 ABS ACTIVE。啟動後若只有 ABS 字樣長亮，可能表示系統故障。"],
   ["防抱死制动工作中","使用 ABS 紧急制动时，请持续用力踩稳制动踏板。踏板可能震动，切勿反复点刹。","部分车型在调节制动力、防止车轮抱死时会短暂显示 ABS ACTIVE。启动后若只有 ABS 字样常亮，可能表示系统故障。"],
   ["ABS 작동 중","ABS 장착 차량에서 급제동할 때는 브레이크 페달을 강하게 계속 밟으세요. 페달이 떨릴 수 있습니다. 밟았다 떼기를 반복하지 마세요.","일부 차량은 바퀴가 잠기지 않도록 제동력을 조절하는 동안 ABS ACTIVE를 잠시 표시합니다. 시동 후 ABS 표시만 계속 켜져 있으면 고장일 수 있습니다."]
  ]},
  {id:"charge",colors:["red"],aliases:"battery fault main charging system trouble + - alternator plus minus generator power 12v 12 volt car 充電 電池 电池 電瓶 电瓶 發電機 发电机 배터리 밧데리 배터리경고등 충전경고등 발전기 알터네이터 제너레이터 방전 플러스 마이너스",copy:[
   ["Charging system","If the battery symbol stays on while driving, the 12 V system may have stopped charging. Pull over safely, switch off and get help before the car loses power.","The 12 V battery supplies electricity to lights and control systems. On a gasoline engine, a broken drive belt or a faulty alternator can interrupt charging. A loose electrical connection can also cause the warning. The symbol alone cannot tell you whether the battery needs replacing."],
   ["充電系統","行駛中電池燈持續亮起，12 V 系統可能已停止充電。車輛可能突然失去動力，請盡快安全停車，熄匙求助。","12 V 電池為車燈及控制系統供電。汽油車的傳動皮帶斷裂或發電機故障，都可能令充電中斷。電線接頭鬆脫也可令燈號亮起。單憑這盞燈無法判斷是否需要更換電池。"],
   ["充电系统","行驶中电瓶灯持续亮起，12 V 系统可能已停止充电。车辆可能突然失去动力，请尽快安全停车，熄火求助。","12 V 电瓶为车灯及控制系统供电。汽油车的传动皮带断裂或发电机故障，都可能导致充电中断。电线接头松动也可能触发警告。仅凭这盏灯无法判断是否需要更换电瓶。"],
   ["충전 시스템 경고등","주행 중 배터리 표시가 계속 켜져 있으면 12 V 배터리가 충전되지 않을 수 있습니다. 차량 전원이 나가기 전에 안전한 곳에 정차하고 시동을 끈 뒤 도움을 요청하세요.","12 V 배터리는 조명과 제어 장치에 전기를 공급합니다. 가솔린 차량에서는 구동 벨트가 끊어지거나 발전기가 고장 나면 충전이 중단될 수 있습니다. 전기 연결부가 느슨해져도 경고등이 켜질 수 있습니다. 이 표시만으로 배터리 교체가 필요한지는 알 수 없습니다."]
  ]},
  {id:"oil",colors:["red","amber"],aliases:"oil pressure lamp indicator trouble low can wavy line warning genie drip engine 機油 机油 油壓 油压 엔진오일 오일압력 오일압 유압 오일경고등 주전자 오일통 오일램프 기름통",copy:[
   ["Engine oil pressure","Pull over safely and switch off the engine immediately. Oil pressure may be dangerously low. Leave the engine off and call for help.","Oil needs pressure to reach moving parts inside the engine. If the flow stops, metal surfaces can rub together and cause serious damage in a very short time. Even a full dipstick cannot tell you whether oil is circulating. A routine oil change reminder is a separate message."],
   ["引擎機油壓力","請立即安全停車並關掉引擎。機油壓力可能已低至危險水平，切勿重新啟動，請召道路救援。","機油靠壓力流到引擎內的活動零件。若機油停止流動，金屬表面可能互相摩擦，在短時間內嚴重損壞。即使油尺顯示油量充足，也無法證明機油正常循環。定期換油是另一項提示。"],
   ["发动机机油压力","请立即安全停车并关闭发动机。机油压力可能已低至危险水平，切勿重新启动，请联系道路救援。","机油靠压力流到发动机内的活动部件。若机油停止流动，金属表面可能互相摩擦，在短时间内严重受损。即使油尺显示油量充足，也无法证明机油正在正常循环。定期换油是另一项提醒。"],
   ["엔진 오일 압력 경고등","안전한 곳에 차를 세우고 즉시 시동을 끄세요. 엔진 오일 압력이 위험할 정도로 낮을 수 있습니다. 다시 시동을 걸지 말고 도움을 요청하세요.","엔진 내부의 움직이는 부품에 오일이 닿으려면 압력이 필요합니다. 오일 흐름이 끊기면 금속끼리 마찰해 매우 짧은 시간 안에 심각한 손상이 생길 수 있습니다. 게이지에 오일이 충분하다고 표시돼도 오일이 순환하는지는 알 수 없습니다. 정기 오일 교환 알림은 별도로 표시됩니다."]
  ]},
  {id:"level",colors:["amber"],aliases:"low oil level dipstick min engine can drip sensor wavy line 機油 机油 油位 油量 엔진오일 오일부족 오일레벨 오일량 주전자 오일통 물결 물결선 점멸 깜빡임",copy:[
   ["Engine oil level","Low oil pressure or a red oil can? Stop safely, switch off and call for help. For an amber low-level alert, park safely, switch off and follow the manual’s oil check.","The amber oil can with MIN or a wavy line often means the engine is running low on oil. Too little oil can leave moving parts without enough lubrication. If the manual calls for a top-up, use the specified oil and stay below the maximum mark. A flashing light can indicate a faulty sensor on some cars, so get help if the reading is unclear."],
   ["機油油位","提示油壓低或亮起紅色油壺燈？立即安全停車，熄匙求助。若是黃色油位過低提示，請安全停車並關掉引擎，按手冊檢查油位。","黃色油壺配 MIN 或波浪線通常表示機油量偏低。機油太少可令活動零件缺乏潤滑。若按手冊指示需要補充，請使用指定機油，切勿超過上限。部分車款的燈號閃爍可能代表感應器故障，讀數不明時請求助。"],
   ["机油液位","提示油压低或亮起红色油壶灯？立即安全停车，熄火求助。若是黄色油位过低提示，请安全停车并关闭发动机，按手册检查油位。","黄色油壶配 MIN 或波浪线通常表示机油量偏低。机油太少可能使活动部件缺乏润滑。若按手册指示需要补充，请使用指定机油，切勿超过上限。部分车型的灯光闪烁可能代表传感器故障，读数不明时请立即求助。"],
   ["엔진 오일량 경고등","오일 압력이 낮다는 경고나 빨간 오일통 표시가 보이면 안전하게 정차하고 시동을 끈 뒤 도움을 요청하세요. 노란 오일 부족 경고라면 안전한 곳에 주차하고 시동을 끈 뒤 사용설명서에 따라 오일량을 확인하세요.","MIN이나 물결선이 있는 노란 오일통은 대개 엔진 오일이 부족하다는 뜻입니다. 오일이 너무 적으면 움직이는 부품이 충분히 윤활되지 않습니다. 사용설명서에서 보충을 지시하면 지정된 오일을 사용하고 최대 눈금을 넘지 않도록 하세요. 일부 차량에서는 깜빡임이 센서 고장을 뜻하므로 측정값이 분명하지 않으면 도움을 받으세요."]
  ]},
  {id:"hot",colors:["red","amber"],aliases:"coolant hot engine temperature warning temp overheat thermometer water waves overheating radiator heat 水溫 水温 高溫 高温 過熱 过热 冷卻液 冷却液 low level antifreeze 엔진과열 수온 온도계 온도 냉각수부족 부동액 라디에이터 물결 수증기",copy:[
   ["Coolant overheating","Pull over safely now. The engine may be overheating. Follow the dash instructions and get help. If you see steam, switch off, stay clear and leave the hood closed.","Coolant carries heat away from the engine. A leak or a failed cooling fan can let the temperature climb until the engine suffers serious damage. The red thermometer may also signal low coolant on some cars. Never open a hot radiator or coolant cap because pressurized liquid and steam can cause severe burns."],
   ["冷卻液過熱","立即安全停車，引擎可能過熱。請按儀錶指示處理並求助。若看見蒸氣，請熄匙、保持距離，切勿打開引擎蓋。","冷卻液負責帶走引擎的熱力。若冷卻液滲漏或散熱風扇故障，溫度可能不斷升高，令引擎嚴重受損。部分車款的紅色溫度計也可能表示冷卻液不足。高溫時切勿打開水箱或冷卻液壺蓋，受壓的熱液和蒸氣可造成嚴重燙傷。"],
   ["冷却液过热","立即安全停车，发动机可能过热。请按仪表指示处理并求助。若看到蒸汽，请熄火、保持距离，切勿打开引擎盖。","冷却液负责带走发动机的热量。若冷却液泄漏或散热风扇故障，温度可能不断升高，导致发动机严重受损。部分车型的红色温度计也可能表示冷却液不足。高温时切勿打开水箱或冷却液壶盖，带压的热液和蒸汽可能造成严重烫伤。"],
   ["냉각수 과열 경고등","즉시 안전한 곳에 정차하세요. 엔진이 과열됐을 수 있습니다. 계기판 지시를 따르고 도움을 요청하세요. 수증기가 보이면 시동을 끄고 차에서 멀리 떨어지세요. 보닛은 열지 마세요.","냉각수는 엔진의 열을 식혀 줍니다. 냉각수가 새거나 냉각팬이 고장 나면 온도가 올라가 엔진이 심하게 손상될 수 있습니다. 일부 차량에서는 빨간 온도계가 냉각수 부족을 뜻하기도 합니다. 뜨거울 때 라디에이터나 냉각수 탱크의 캡을 절대 열지 마세요. 압력을 받은 액체와 수증기가 뿜어져 나와 심한 화상을 입을 수 있습니다."]
  ]},
  {id:"srs",colors:["red","amber"],aliases:"supplemental restraint air bag inflator airbag SRS person seated ball passenger pretensioner 安全氣袋 安全氣囊 安全气囊 氣袋 气囊 에어백경고등 에어백 안전벨트 프리텐셔너 사람 동그라미 점멸 깜빡임 점등",copy:[
   ["Airbag system (SRS)","If the SRS light stays on, flashes or comes on while driving, the airbags or seat belt tighteners may fail in a crash. Stop safely and arrange immediate professional inspection. Never touch the wiring.","SRS stands for Supplemental Restraint System. In a crash, an airbag can cushion your head and chest while a device called a pretensioner pulls your belt snug. It’s normal for the light to come on briefly at startup while the car checks these parts, then go out. A separate passenger airbag OFF light tells you about the front passenger seat."],
   ["安全氣袋系統（SRS）","若 SRS 燈長亮、閃爍或在行車時亮起，碰撞時安全氣袋或安全帶預緊器可能失效。請安全停車並立即安排專業檢查，切勿觸碰線路。","SRS 是輔助保護系統。發生碰撞時，安全氣袋可為頭部和胸口提供緩衝，安全帶預緊器則會迅速收緊安全帶，讓身體貼穩座椅。啟動時車輛會檢查這些裝置，燈號短暫亮起再熄滅屬正常。另一盞乘客氣袋 OFF 燈只顯示前座乘客位的氣袋狀態。"],
   ["安全气囊系统（SRS）","若 SRS 灯常亮、闪烁或在行驶中亮起，碰撞时安全气囊或安全带预紧器可能失效。请安全停车并立即安排专业检查，切勿触碰线路。","SRS 是辅助约束系统。发生碰撞时，安全气囊可以为头部和胸部提供缓冲，安全带预紧器则会迅速收紧安全带，帮助身体贴稳座椅。启动车辆时系统会检查这些装置，灯光短暂亮起再熄灭属于正常现象。另一盏乘客气囊 OFF 灯只显示副驾驶座的气囊状态。"],
   ["에어백 경고등(SRS)","SRS 경고등이 계속 켜져 있거나 깜빡이거나 주행 중 켜지면 충돌 시 에어백이나 안전벨트 조임 장치가 작동하지 않을 수 있습니다. 안전하게 정차한 뒤 즉시 전문가에게 점검을 의뢰하세요. 배선은 절대 만지지 마세요.","SRS는 보조 탑승자 보호 장치입니다. 충돌 시 에어백이 머리와 가슴에 가해지는 충격을 줄이고 프리텐셔너가 안전벨트를 몸에 밀착시킵니다. 시동을 걸 때 이 부품들을 점검하느라 잠시 켜졌다 꺼지는 것은 정상입니다. 조수석 에어백 OFF 표시는 앞좌석 동승자의 에어백 상태를 따로 알려 줍니다."]
  ]},
  {id:"passenger",colors:["amber"],aliases:"passenger airbag air bag off person seat ball SRS deactivated 氣袋 氣囊 气囊 乘客 副駕駛 副驾驶 關閉 关闭 동승석 동승자 조수석에어백 에어백꺼짐 에어백오프 꺼짐 비활성",copy:[
   ["Passenger airbag OFF","OFF means the front passenger airbag is disabled. If an adult is sitting there and OFF stays lit, stop safely. Have them buckle into a suitable rear seat and arrange an inspection.","The car uses sensors to tell whether someone is in the front passenger seat. On some cars, OFF is normal with an empty seat. The way someone sits can affect the reading and leave them without protection from that airbag. Check the seating instructions in your manual and keep children under 13 properly restrained in the back."],
   ["乘客安全氣袋 OFF","OFF 表示前座乘客安全氣袋已停用。若有成人坐在該處而 OFF 仍亮，請安全停車，讓乘客改坐合適的後座並扣好安全帶，再安排檢修。","車輛透過感應器判斷前座乘客位是否有人。部分車款在座位無人時顯示 OFF 屬正常。乘客的坐姿可能影響感應結果，令氣袋無法在碰撞時提供保護。請查看手冊的乘坐指引，未滿 13 歲的兒童應坐在後座並使用合適的安全裝置。"],
   ["副驾驶安全气囊 OFF","OFF 表示副驾驶正面安全气囊已停用。若有成人坐在该处而 OFF 仍亮，请安全停车，让乘客改坐合适的后座并系好安全带，再安排检修。","车辆通过传感器判断副驾驶座是否有人。部分车型在座位无人时显示 OFF 属于正常现象。乘客的坐姿可能影响检测结果，导致气囊无法在碰撞时提供保护。请查看手册的乘坐说明，未满 13 岁的儿童应坐在后座并使用合适的安全装置。"],
   ["조수석 에어백 꺼짐(OFF)","OFF는 조수석 에어백이 꺼져 있다는 뜻입니다. 성인이 앉아 있는데도 OFF가 계속 켜져 있으면 안전하게 정차하세요. 해당 승객을 적절한 뒷좌석으로 옮겨 안전벨트를 매도록 하고 차량 점검을 예약하세요.","차량은 센서로 조수석에 사람이 있는지 감지합니다. 일부 차량은 빈 좌석에 OFF가 표시되는 것이 정상입니다. 앉는 자세에 따라 감지 결과가 달라져 에어백의 보호를 받지 못할 수 있습니다. 사용설명서에서 올바른 착석 방법을 확인하세요. 만 13세 미만 어린이는 뒷좌석에 앉히고 몸에 맞는 보호 장치를 올바르게 사용하세요."]
  ]},
  {id:"master",colors:["amber","red"],aliases:"red yellow attention general warning indicator master triangle exclamation mark point hazard ! caution 三角形 三角 感嘆號 感叹号 驚嘆號 惊叹号 삼각형 세모 느낌표 마스터 종합 경고메시지 통합경고등",copy:[
   ["Master warning","If you see STOP or notice a change in braking, steering or power, pull over safely and call for help. The triangle flags a message on the dash. Read it when safely parked.","Several systems share this warning light. For example, a message about the brakes needs a different response from a reminder about low washer fluid. Read the full message and look for a second warning symbol to identify which system needs attention. Follow the display and manual, and get help before driving on if the instructions are unclear."],
   ["主警示燈","若顯示 STOP，或煞車、轉向、動力有異常，請安全停車求助。三角形提示你有儀錶訊息，請安全停車後再查看。","多個系統共用這盞警示燈。例如，煞車系統故障與玻璃水不足，處理方法便不同。請閱讀完整訊息，並留意有沒有其他燈號，以確認是哪個系統發出警示。請按儀錶及手冊指示處理，若不清楚，請先求助再決定能否繼續行駛。"],
   ["主警告灯","若显示 STOP，或刹车、转向、动力出现异常，请安全停车求助。三角形提醒你有仪表信息，请安全停车后再查看。","多个系统共用这盏警告灯。例如，刹车系统故障与玻璃水不足，处理方式就不同。请阅读完整信息，并留意是否还有其他灯亮起，以确认是哪个系统发出警告。请按仪表和手册指示处理，若不清楚，请先求助再决定能否继续行驶。"],
   ["통합 경고등","STOP 표시가 보이거나 제동력, 조향 또는 출력에 변화가 느껴지면 안전한 곳에 정차하고 도움을 요청하세요. 삼각형은 계기판에 안내 메시지가 있다는 뜻입니다. 안전하게 주차한 뒤 읽으세요.","여러 장치가 이 경고등을 함께 사용합니다. 예를 들어 브레이크 경고와 워셔액 부족 알림은 대처 방법이 다릅니다. 메시지를 끝까지 읽고 다른 경고등도 켜졌는지 확인하면 어떤 장치에 문제가 있는지 알 수 있습니다. 계기판과 사용설명서의 지시를 따르세요. 지시가 불분명하면 다시 운전하기 전에 도움을 받으세요."]
  ]},
  {id:"eps",colors:["amber","red"],aliases:"PS power steering trouble wheel EPS MDPS exclamation mark point ! heavy 方向盤 方向盘 軚盤 轉向 转向 感嘆號 感叹号 파워핸들 핸들 운전대 스티어링휠 전동식 조향장치 느낌표",copy:[
   ["Power steering (EPS)","Keep both hands on the wheel and pull over safely. Steering assistance may be failing. If turning feels difficult or the warning stays on, get help before moving again.","Electric power steering uses a motor to help you turn the wheel. Without that help, even a familiar low-speed turn into a parking space can take much more force. On some cars, repeated tight turns can temporarily reduce assistance to protect the motor. Follow the dash message and have persistent or recurring warnings checked."],
   ["動力轉向（EPS）","請雙手握穩軚盤，安全靠邊停車。轉向輔助可能失效，若轉動軚盤費力或警示未消失，請先求助再決定能否起步。","電動轉向系統利用馬達協助你轉動軚盤。失去輔助後，即使只是低速轉入泊車位，也可能要用很大力氣。部分車款在連續大幅轉向後，會暫時減少輔助以保護馬達。請按儀錶提示處理，若警示持續或反覆出現，請安排檢修。"],
   ["转向助力（EPS）","请双手握稳方向盘，安全靠边停车。转向助力可能失效，若转动方向盘费力或警告未消失，请先求助再决定能否起步。","电动助力转向系统利用电机帮助你转动方向盘。失去助力后，即使只是低速转入停车位，也可能要用很大力气。部分车型在连续大幅转向后，会暂时减少助力以保护电机。请按仪表提示处理，若警告持续或反复出现，请安排检修。"],
   ["파워 스티어링 경고등(EPS)","양손으로 운전대를 잡고 안전한 곳에 정차하세요. 조향 보조 장치가 제대로 작동하지 않을 수 있습니다. 운전대를 돌리기 어렵거나 경고등이 계속 켜져 있으면 다시 출발하기 전에 도움을 받으세요.","전동식 파워 스티어링은 모터로 운전대를 돌리는 힘을 보탭니다. 보조 기능이 멈추면 평소처럼 저속으로 주차할 때도 운전대를 돌리는 데 훨씬 큰 힘이 들 수 있습니다. 일부 차에서는 운전대를 크게 여러 번 돌리면 모터를 보호하려고 일시적으로 보조력이 줄어듭니다. 계기판 지시를 따르고 경고가 지속되거나 반복되면 점검받으세요."]
  ]},
  {id:"traction",colors:["amber"],aliases:"traction stability control system fault active TC low trac TRC skidding slip TCS slippery car skid squiggly lines ESC ESP DSC VSC flashing 防滑 打滑 循跡 牵引力 穩定 稳定 미끄럼 미끄러짐 미끄럼방지 차체자세제어 트랙션 차체안정 빙판길 꼬불꼬불 점멸 깜빡임 점등",copy:[
   ["Traction & stability","Flashing? The tires may be slipping. Ease off the accelerator and steer smoothly. If the light stays on, slow down and check for an OFF or fault message once safely parked.","The car can reduce power or brake individual wheels to help you stay on course. A brief flash as you pull away on snow usually means the system is helping. A steady light can mean that help is unavailable, making it easier to skid. Restore the system for normal driving if switched off and arrange service if the warning persists."],
   ["循跡及車身穩定系統","燈號閃爍時，輪胎可能正在打滑。請放鬆油門，平穩轉向。若燈號長亮，請減速，安全停車後查看有沒有 OFF 或故障提示。","車輛可減少動力或對個別車輪施加煞車力，協助你保持行車方向。在雪地起步時燈號短暫閃爍，通常表示系統正在協助防滑。長亮可能表示輔助功能失效，車輛較易打滑。若已關閉，請在正常行車前重新開啟。若警示持續，請安排檢修。"],
   ["牵引力与车身稳定系统","灯光闪烁时，轮胎可能正在打滑。请松开油门，平稳转向。若灯光常亮，请减速，安全停车后查看是否有 OFF 或故障提示。","车辆可以减少动力或对个别车轮施加制动力，帮助你保持行驶方向。在雪地起步时灯光短暂闪烁，通常表示系统正在帮助防滑。常亮可能表示辅助功能失效，车辆更容易打滑。若已关闭，请在正常行驶前重新开启。若警告持续，请安排检修。"],
   ["구동력·차체 자세 제어","경고등이 깜빡이면 타이어가 미끄러지고 있을 수 있습니다. 가속 페달에서 발을 떼고 운전대를 부드럽게 조작하세요. 계속 켜져 있으면 속도를 줄이고 안전한 곳에 주차한 뒤 OFF 표시나 고장 메시지를 확인하세요.","차량이 출력을 줄이거나 개별 바퀴에 제동을 걸어 진행 방향을 유지하도록 돕습니다. 눈길에서 출발할 때 잠깐 깜빡이면 대개 정상적으로 작동 중입니다. 계속 켜져 있으면 이 기능을 쓸 수 없어 차가 더 쉽게 미끄러질 수 있습니다. 평상시 주행에는 꺼 둔 기능을 다시 켜고 경고가 지속되면 점검받으세요."]
  ]},
  {id:"esc-off",colors:["amber"],aliases:"tc off disabled TRAC TRC traction control VSC skidding car squiggly stability tcs dsc esp esc slip slippery 防滑 打滑 關閉 关闭 穩定 稳定 미끄럼 미끄러짐 미끄럼방지 차체자세제어 트랙션 꺼짐 해제 오프 차체안정",copy:[
   ["Stability control OFF","OFF means some help with wheelspin or skidding is disabled. When safely parked, follow the manual to turn it back on for normal driving. Get it checked if OFF stays lit.","Stability control helps keep the car moving in the direction you steer. A button or a special driving mode can limit that help. For example, it can be harder to steer around a slippery bend with the system off. A flashing car symbol without OFF usually means the system is actively helping."],
   ["車身穩定系統 OFF","OFF 表示部分防滑功能已關閉。請在安全停車後按手冊指示重新開啟，以便正常駕駛。若 OFF 仍亮，請安排檢查。","車身穩定系統協助車輛沿你轉向的方向行駛。按下某個按鈕或選擇特定駕駛模式，可能會限制這項輔助。例如，關閉系統後，在濕滑的彎道上可能較難控制車輛。如果只有車形圖案閃爍而沒有 OFF，通常表示系統正在協助防滑。"],
   ["车身稳定系统 OFF","OFF 表示部分防滑功能已关闭。请在安全停车后按手册指示重新开启，以便正常驾驶。若 OFF 仍亮，请安排检查。","车身稳定系统帮助车辆沿你转向的方向行驶。按下某个按钮或选择特定驾驶模式，可能会限制这项辅助。例如，关闭系统后，在湿滑的弯道上可能更难控制车辆。如果只有车形图案闪烁而没有 OFF，通常表示系统正在帮助防滑。"],
   ["차체 자세 제어 꺼짐(OFF)","OFF는 바퀴 헛돌림이나 미끄러짐을 줄여 주는 기능의 일부가 꺼졌다는 뜻입니다. 안전하게 주차한 뒤 일상 주행을 위해 사용설명서에 따라 다시 켜세요. OFF 표시가 사라지지 않으면 점검받으세요.","차체 자세 제어 장치는 차가 운전대를 돌린 방향으로 가도록 돕습니다. 버튼이나 특수 주행 모드로 기능이 제한될 수 있습니다. 예를 들어 기능이 꺼져 있으면 미끄러운 커브를 돌기가 더 어렵습니다. OFF 없이 차 모양 표시가 깜빡일 때는 대개 장치가 작동하고 있는 것입니다."]
  ]},
  {id:"dtc",colors:["amber","white"],aliases:"BMW dynamic traction control DTC mode DSC 動態 循跡 牽引力 动态 牵引力 트랙션 다이내믹 구동력",copy:[
   ["Dynamic traction mode (DTC)","Accelerate gently and take corners slowly. Return to normal stability control when you are clear of the loose surface.","On some BMWs, DTC allows more wheelspin to help the car move on loose snow or gravel. Stability assistance is reduced. A scan tool also uses DTC to mean a diagnostic trouble code."],
   ["動態牽引力模式（DTC）","請輕踏油門並減速轉彎。離開鬆軟路面後，請恢復一般車身穩定控制。","部分 BMW 車款的 DTC 模式容許車輪多一點空轉，方便在鬆雪或碎石路起步，車身穩定輔助亦會減少。診斷儀上的 DTC 則指故障碼。"],
   ["动态牵引力模式（DTC）","请轻踩油门，减速过弯。离开松软路面后，请恢复常规车身稳定控制。","部分宝马车型的 DTC 模式允许车轮多一些空转，帮助车辆在松雪或碎石路上起步，车身稳定辅助也会减少。诊断仪上的 DTC 则指故障码。"],
   ["다이내믹 트랙션 모드(DTC)","부드럽게 가속하고 커브에서는 속도를 줄이세요. 눈길이나 자갈길을 벗어나면 일반 차체 안정 제어로 돌아가세요.","일부 BMW의 DTC 모드는 눈이나 자갈 위에서 출발하기 쉽도록 바퀴가 더 헛돌게 허용합니다. 차체 안정 제어가 줄어듭니다. 진단기에 표시되는 DTC는 고장 코드를 뜻합니다."]
  ]},
  {id:"park",colors:["red"],aliases:"electric applied engaged parking brake P PARK hand handbrake epb circle electronic flashing 手掣 手剎 手刹 駐車 驻车 주차브레이크 전자식 파킹브레이크 사이드브레이크 핸드브레이크 점멸 깜빡임",copy:[
   ["Parking brake","A red P usually means the parking brake is on. If it won’t release or the red brake warning stays on after release, do not drive. Stop safely, keep the vehicle secure and call for help.","The parking brake holds the car still when parked. A steady P is usually normal until you release the brake. A flashing P or an amber EPB light can mean the electronic parking brake is having trouble applying or releasing. If the car might roll, keep your foot on the brake and get assistance."],
   ["泊車煞車（手掣）","紅色 P 通常表示已拉起手掣。若無法鬆開，或鬆開後紅色煞車警示燈仍亮，切勿繼續行駛。請安全停車，確保車輛不會溜動並求助。","手掣可在泊車後保持車輛靜止。放開手掣前，P 長亮通常屬正常。若 P 閃爍或黃色 EPB 燈亮起，電子手掣可能無法正常拉起或鬆開。如車輛可能溜動，請持續踩住腳掣並求助。"],
   ["驻车制动（手刹）","红色 P 通常表示已启用驻车制动。若无法松开，或松开后红色制动警告灯仍亮，切勿继续行驶。请安全停车，确保车辆不会溜动并求助。","驻车制动能在停车后保持车辆静止。松开手刹前，P 常亮通常属于正常现象。若 P 闪烁或黄色 EPB 灯亮起，电子手刹可能无法正常拉起或松开。如车辆可能溜动，请持续踩住刹车踏板并求助。"],
   ["주차 브레이크","빨간 P는 보통 주차 브레이크가 걸려 있다는 뜻입니다. 주차 브레이크가 풀리지 않거나 풀어도 빨간 브레이크 경고등이 계속 켜져 있으면 운전하지 마세요. 안전하게 정차하고 차가 움직이지 않도록 한 뒤 도움을 요청하세요.","주차 브레이크는 주차 중 차가 움직이지 않게 합니다. 풀기 전까지 P가 계속 켜져 있는 것은 대개 정상입니다. P가 깜빡이거나 노란 EPB 표시가 켜지면 전자식 주차 브레이크를 걸거나 푸는 데 문제가 있을 수 있습니다. 차가 굴러갈 우려가 있으면 브레이크 페달을 계속 밟고 도움을 요청하세요."]
  ]},
  {id:"epb-fault",colors:["amber","red"],aliases:"exclamation point mark EPB electric electronic parking park brake fault malfunction flashing blinking P circle ! wrench handbrake lightning bolt 電子手掣 电子手刹 駐車制動器 驻车制动器 閃爍 闪烁 扳手 전동식 전자식 주차브레이크 주차 브레이크 파킹 사이드브레이크 고장 점멸 and yellow red",copy:[
   ["Parking brake fault","Stop safely and keep your foot on the brake. If the car could roll, the parking brake won’t release or a red brake warning stays on after release, stay put and call for help.","A flashing P or yellow EPB warning can mean the electric parking brake can’t apply or release properly. Driving with it engaged can overheat the brakes. Have the fault checked promptly."],
   ["電子手掣故障","請安全停車並踩緊腳掣。若車輛可能溜動、手掣無法放開，或放開後紅色煞車警示仍亮起，請留在原地求助。","P 字閃爍或黃色 EPB 燈亮起，可能表示電子手掣無法正常拉緊或放開。手掣未放開便行駛，可令煞車過熱。請盡快安排檢查。"],
   ["电子驻车制动故障","请安全停车并踩住刹车。如果车辆可能溜动、电子手刹无法解除，或解除后红色制动警告灯仍亮着，请留在原地求助。","P 闪烁或黄色 EPB 灯亮起，可能表示电子手刹无法正常拉紧或解除。手刹未解除就行驶，可能导致制动器过热。请尽快安排检查。"],
   ["전자식 주차 브레이크 이상","안전하게 정차하고 브레이크 페달을 계속 밟으세요. 차가 구를 수 있거나 주차 브레이크가 풀리지 않거나 해제 후에도 빨간 브레이크 경고등이 켜져 있으면 그대로 멈춰서 도움을 요청하세요.","P가 깜빡이거나 노란 EPB 경고등이 켜지면 전자식 주차 브레이크가 제대로 걸리거나 풀리지 않을 수 있습니다. 걸린 채로 달리면 브레이크가 과열될 수 있으니 신속히 점검받으세요."]
  ]},
  {id:"brake-override",colors:["amber","white"],aliases:"brake override system BOS inappropriate pedal operation gas accelerator both two pedals foot shoe simultaneous 煞車優先 刹车优先 制动优先 腳掣 油門 油门 踏板 同時 同时 브레이크 오버라이드 페달 동시 가속페달 양발",copy:[
   ["Brake override","Take your foot off the accelerator and press the brake. If the car responds unusually or the warning persists, stop safely and get help.","Pressing both pedals together can make the car reduce engine power to help you slow down. The same symbol can also signal a fault. Follow the display and have a fault checked immediately."],
   ["煞車優先系統","請鬆開油門並踩下腳掣。若車輛反應異常或警示持續，請安全停車求助。","同時踩下油門和腳掣時，車輛可能降低引擎動力，協助減速。同一圖示也可能表示系統故障。請按儀錶提示處理，如有故障請立即安排檢查。"],
   ["制动优先系统","请松开油门并踩下刹车。若车辆反应异常或警告持续，请安全停车求助。","同时踩下油门和刹车时，车辆可能降低发动机动力，帮助减速。同一图标也可能表示系统故障。请按仪表提示处理，如有故障请立即安排检查。"],
   ["브레이크 우선 제어","가속 페달에서 발을 떼고 브레이크를 밟으세요. 차의 반응이 이상하거나 경고가 계속되면 안전하게 정차하고 도움을 요청하세요.","두 페달을 함께 밟으면 차가 감속을 돕기 위해 출력을 줄일 수 있습니다. 같은 표시가 고장을 뜻하기도 합니다. 계기판 안내를 따르고 고장 메시지가 뜨면 즉시 점검받으세요."]
  ]},
  {id:"shift-lock",colors:["green","amber","white"],aliases:"pedal press depress hold brake foot shoe shift lock interlock automatic engine start operation park release lever shifter 踩 腳掣 煞車 刹车 制动 踏板 啟動 启动 換檔 换挡 排檔 브레이크 페달 밟기 발 시동 변속 잠금 해제 on",copy:[
   ["Press the brake pedal","With the car stopped, hold the brake firmly and follow the start or shift prompt. If the selector stays locked, avoid forcing it and get help.","Many automatic cars need the brake pressed to start or shift out of Park. If this flashes with an Auto Hold alert, keep the brake pressed, stop using Auto Hold and have it checked."],
   ["請踩下腳掣","停定後踩緊腳掣，按提示啟動或轉波。若排檔桿仍鎖住，切勿強推，請求助。","不少自動波車款須踩下腳掣才能啟動或移出 P 檔。若圖示閃爍並伴有 Auto Hold 警示，請繼續踩緊腳掣，暫停使用 Auto Hold 並安排檢查。"],
   ["请踩下刹车","车辆停稳后踩住刹车，按提示启动或换挡。若挡杆仍锁住，切勿强推，请求助。","许多自动挡车型需要踩下刹车才能启动或移出 P 挡。若图标闪烁并伴有自动驻车警告，请继续踩住刹车，暂停使用自动驻车并安排检查。"],
   ["브레이크 페달 밟기","차가 멈춘 상태에서 브레이크를 단단히 밟고 시동 또는 변속 안내를 따르세요. 변속 잠금이 풀리지 않으면 억지로 움직이지 말고 도움을 요청하세요.","자동변속기 차량은 보통 브레이크를 밟아야 시동을 걸거나 P에서 변속할 수 있습니다. 오토 홀드 경고와 함께 깜빡이면 브레이크를 계속 밟고 오토 홀드 사용을 중단한 뒤 점검받으세요."]
  ]},
  {id:"belt",colors:["red"],aliases:"seat belt reminder pass front passenger Mazda seatbelt person buckle unbuckled safety 安全帶 安全带 안전띠 안전밸트 시트벨트 벨트 버클 미착용",copy:[
   ["Seat belt","Someone may be unbuckled. Stop safely and check every occupied seat before moving. If a belt won’t latch, leave that seat empty. Do not drive with a faulty driver’s belt.","A properly worn belt keeps you in place during a sudden stop or crash. The lap strap should sit low across your hips and the shoulder strap should cross the middle of your chest. A heavy bag on a passenger seat can trigger a reminder, so secure it elsewhere. If the alert continues with everyone buckled, have the buckle and seat sensor checked."],
   ["安全帶","可能有人未扣好安全帶。請安全停車，確認每位乘客和司機已扣好才起步。若帶扣無法扣緊，請勿使用該座位。司機的安全帶有故障時切勿駕駛。","正確佩戴安全帶有助在急停或碰撞時固定身體。腰帶應低繞髖部，肩帶應斜跨胸口中央。放在乘客座上的重袋也可能觸發提示，請移到其他位置並固定。若全部人扣好後仍有提示，請安排檢查帶扣和座椅感應器。"],
   ["安全带","可能有人未系好安全带。请安全停车，确认每位乘客和驾驶员已系好才起步。若带扣无法扣紧，请勿使用该座位。驾驶员的安全带有故障时切勿驾驶。","正确佩戴安全带有助于在急停或碰撞时固定身体。腰带应低绕髋部，肩带应斜跨胸部中央。放在乘客座上的重包也可能触发提醒，请移到其他位置并固定。若所有人系好后仍有提醒，请安排检查带扣和座椅传感器。"],
   ["안전벨트 경고등","안전벨트를 매지 않은 사람이 있을 수 있습니다. 안전하게 정차한 뒤 모든 탑승자의 벨트를 확인하고 출발하세요. 벨트가 잠기지 않는 좌석은 비워 두세요. 운전석 벨트에 이상이 있으면 운전하지 마세요.","안전벨트를 올바르게 매면 급정거나 충돌 시 몸이 제자리에 고정됩니다. 아래쪽 띠는 골반에 낮게 걸치고 어깨 쪽 띠는 가슴 중앙을 지나도록 하세요. 빈 좌석의 무거운 가방 때문에 알림이 울리면 다른 곳에 단단히 고정하세요. 모두 벨트를 맸는데도 알림이 계속되면 버클과 좌석 센서를 점검받으세요."]
  ]},
  {id:"rear-belt",colors:["red","amber","green"],aliases:"seatbelt safety second row rear belt 3 seatbelts seat back passenger reminder 2 arrows buckle unbuckled 後座 后座 後排 后排 第二排 安全帶 安全带 뒷좌석 뒷자리 2열 후석 안전띠 안전벨트 벨트 미착용 or pass",copy:[
   ["Rear seat belts","If a belt comes undone, stop safely. Check that each rear passenger is buckled in before moving again.","The display shows buckle status by seat. Green often means fastened. Some cars show an empty seat as unbuckled. If a buckle won’t latch, leave that seat empty and have it repaired."],
   ["後座安全帶","若安全帶鬆開，請安全停車，確認後座每位乘客都已扣好安全帶才再開車。","圖示按座位顯示安全帶狀態。綠色通常表示已扣好。部分車款會把空座位也顯示為未扣好。若扣環扣不上，請暫停使用該座位並安排維修。"],
   ["后排安全带","如果安全带松开，请安全停车，确认后排每位乘客都已系好安全带后再出发。","图标按座位显示安全带状态。绿色通常表示已系好。部分车型会把空座位也显示为未系好。如果锁扣无法扣紧，请暂停使用该座位并安排维修。"],
   ["뒷좌석 안전벨트","벨트가 풀리면 안전하게 정차하세요. 뒷좌석 승객이 모두 벨트를 맸는지 확인한 뒤 출발하세요.","좌석별로 벨트 상태를 표시합니다. 녹색은 보통 벨트가 채워졌다는 뜻입니다. 빈자리도 미착용으로 표시될 수 있습니다. 버클이 잠기지 않으면 수리할 때까지 그 자리를 비워 두세요."]
  ]},
  {id:"door",colors:["red","amber"],aliases:"exclamation point mark door ajar hood open trunk car doors ! boot bonnet hatch tailgate liftgate 車門 车门 尾門 尾门 引擎蓋 后备箱 도어 문열림 본네트 보닛 후드 트렁크열림 뒷문 테일게이트",copy:[
   ["Door, hood or trunk open","Pull over safely. A door, the hood or the trunk may be unlatched. Secure it before driving again.","The diagram often highlights the panel to check. A bag strap caught in a door can stop the latch from catching, even if the door looks shut. A loose hood can lift and block your view. If a panel won’t latch or you can’t confirm it’s secure, call for help."],
   ["車門、引擎蓋或尾門未關好","請先安全靠邊停車。車門、引擎蓋或尾門可能未扣緊，確認關妥後才可繼續行駛。","儀錶上的車身圖通常會標出需要檢查的位置。例如背包帶夾在門縫，車門看似關好，鎖扣卻可能未扣實。引擎蓋若在行駛中掀起，會擋住視線。若無法扣緊或不確定是否關妥，請求助。"],
   ["车门、发动机盖或后备箱未关好","请先安全靠边停车。车门、发动机盖或后备箱盖可能没扣紧，确认关好后再行驶。","仪表上的车身图通常会标出需要检查的位置。例如背包带夹在门缝里，车门看似关好，锁扣却可能没扣紧。发动机盖如果在行驶中掀起，会挡住视线。如果无法扣紧或不确定是否关好，请寻求帮助。"],
   ["문·보닛·트렁크 열림","안전한 곳에 정차하세요. 문이나 보닛, 트렁크가 제대로 닫히지 않았을 수 있습니다. 확실히 닫은 뒤 다시 출발하세요.","계기판 그림에 확인할 곳이 표시되는 경우가 많습니다. 가방 끈이 끼면 문이 닫힌 것처럼 보여도 잠금장치가 걸리지 않을 수 있습니다. 덜 닫힌 보닛은 주행 중 들려 시야를 가릴 수 있습니다. 제대로 닫히지 않거나 안전하게 잠겼는지 확인할 수 없으면 도움을 요청하세요."]
  ]},
  {id:"sunroof",colors:["amber","white"],aliases:"sunroof moonroof sun moon roof open tilt sliding panoramic glass panel 天窗 未關 未关 全景 玻璃 선루프 썬루프 파노라마 열림",copy:[
   ["Sunroof open","Before leaving the car, check the sunroof. Keep hands clear and close it fully.","A tilted or partly open glass panel can trigger a reminder when you switch off. Rain can get in through a small gap. If the panel jams, avoid forcing it and arrange service."],
   ["天窗未關","離開車輛前請檢查天窗。確認沒有人把手放在開口處，再完全關好天窗。","若天窗翹起或只關了一部分，熄匙時可能出現提示。即使只留一條小縫，雨水也會滲入。若天窗卡住，切勿強行關閉，請安排檢修。"],
   ["天窗未关","离开车辆前请检查天窗。确认没有人把手放在开口处，再完全关好天窗。","若天窗翘起或只关了一部分，熄火时可能出现提示。即使只留一条小缝，雨水也会进入车内。若天窗卡住，切勿强行关闭，请安排检修。"],
   ["선루프 열림","차에서 내리기 전에 선루프를 확인하세요. 손이 끼지 않도록 주변을 살핀 뒤 완전히 닫으세요.","선루프가 기울어져 있거나 조금이라도 열려 있으면 시동을 끌 때 알림이 뜰 수 있습니다. 작은 틈으로도 빗물이 들어옵니다. 걸렸다면 억지로 닫지 말고 점검받으세요."]
  ]},
  {id:"roof",colors:["amber","red"],aliases:"power top convertible retractable folding roof hardtop soft cabriolet cabrio open close latch 敞篷 開篷 开篷 硬頂 硬顶 軟篷 软篷 車頂 车顶 컨버터블 전동 지붕 루프 하드톱 소프트톱 오픈카",copy:[
   ["Convertible roof","Stop safely and keep people clear of the roof. Drive only when the top is fully open or fully closed and secured. If it won’t lock in place, call for help.","The symbol may appear while the roof moves. If it stays on or a chime continues, the roof may have stopped partway or a latch may be open. Follow the roof instructions in your manual."],
   ["電動開篷車頂","請安全停車，讓所有人遠離活動車頂。車頂完全打開或關閉並固定後才可行駛。若無法鎖好，請求助。","開關車頂期間可能亮起此符號。若燈號長亮或提示音持續，車頂可能停在半途或鎖扣尚未扣好。請按車主手冊的車頂操作指示處理。"],
   ["电动敞篷车顶","请安全停车，让所有人远离活动车顶。车顶完全打开或关闭并固定后才可行驶。若无法锁好，请求助。","开关车顶期间可能显示此图标。若灯光常亮或提示音持续，车顶可能停在半途或锁扣尚未扣好。请按车主手册的车顶操作说明处理。"],
   ["컨버터블 루프","안전하게 정차하고 모두 움직이는 지붕에서 떨어지세요. 지붕이 완전히 열리거나 닫혀 고정된 뒤에만 출발하세요. 고정되지 않으면 도움을 요청하세요.","지붕이 움직이는 동안 표시가 켜질 수 있습니다. 표시가 계속 켜져 있거나 경고음이 이어지면 지붕이 중간에 멈췄거나 잠금쇠가 풀려 있을 수 있습니다. 사용설명서의 지붕 작동 안내를 따르세요."]
  ]},
  {id:"trans",colors:["amber","red"],aliases:"transmission indicator fault AT check A/T automatic malfunction gearbox gear cog exclamation point mark ! 波箱 變速箱 变速箱 齒輪 齿轮 感嘆號 感叹号 미션 미션오일 기어 변속기과열 톱니바퀴 느낌표 변속충격",copy:[
   ["Transmission warning","Pull over safely and follow the display. The transmission may be overheating or failing. If it slips, jerks or says to stop, stay parked and call for help.","The transmission sends power to the wheels and selects the gear you need. If the engine revs rise but the car barely speeds up, a gear may be slipping. Driving on can cause more damage or leave you without power to the wheels. Follow your car’s cooling instructions, since some models require the engine to idle and others may require shutdown."],
   ["波箱警示燈","請安全靠邊停車，按照儀錶指示處理。波箱可能過熱或故障。如有打滑、換檔頓挫或停車警示，請勿繼續行駛，並聯絡救援。","波箱透過不同檔位將動力傳到車輪。例如引擎轉速上升，車速卻幾乎不變，可能是波箱打滑。繼續行駛可能加重損壞，甚至令車輪失去驅動力。冷卻方法因車款而異，有些要讓引擎怠速運轉，有些則要熄匙，請按車輛指示處理。"],
   ["变速箱警告灯","请安全靠边停车，按仪表提示处理。变速箱可能过热或出现故障。如有打滑、换挡顿挫或停车警告，请勿继续行驶，并联系救援。","变速箱通过不同挡位将动力传到车轮。例如发动机转速升高，车速却几乎不变，可能是变速箱打滑。继续行驶可能加重损坏，甚至让车轮失去驱动力。冷却方法因车型而异，有些需要让发动机怠速运转，有些则要熄火，请按车辆提示处理。"],
   ["변속기 경고등","안전한 곳에 정차하고 계기판 지시를 따르세요. 변속기가 과열됐거나 고장 났을 수 있습니다. 변속 시 미끄러짐이나 충격이 느껴지거나 정차 지시가 나오면 다시 출발하지 말고 도움을 요청하세요.","변속기는 적절한 기어를 선택해 바퀴에 동력을 전달합니다. 엔진 회전수만 올라가고 차가 거의 가속하지 않으면 변속기에서 미끄러짐이 생겼을 수 있습니다. 계속 운전하면 손상이 커지거나 바퀴로 동력이 전달되지 않을 수 있습니다. 냉각을 위해 공회전해야 하는 차도 있고 시동을 꺼야 하는 차도 있으니 해당 차량의 지침을 따르세요."]
  ]},
  {id:"trans-hot",colors:["amber","red"],aliases:"AT OIL TEMP A/T ATF transmission fluid hot overheating automatic gearbox thermometer gear cog CVT steady flashing 波箱油 溫度 變速箱油 過熱 齒輪 变速箱油 温度 过热 齿轮 미션오일 변속기 오일 온도 과열 기어 온도계 깜빡임 temperature indicator heat power",copy:[
   ["Transmission oil temperature","Pull over safely and follow your vehicle’s cooling instructions. If the light stays on or flashes, stay parked and call for help.","A steady AT OIL TEMP light can mean the transmission fluid is too hot. Driving on can damage the transmission. On some cars, flashing after startup points to a transmission control fault."],
   ["波箱油溫警示","請安全靠邊停車，按車輛指示讓波箱冷卻。若燈號持續亮起或閃爍，請留在安全地點並聯絡救援。","AT OIL TEMP 長亮可能表示波箱油溫過高，繼續行駛可能損壞波箱。部分車款若在啟動後閃燈，則可能是波箱控制系統故障。"],
   ["变速箱油温警告","请安全靠边停车，按车辆提示让变速箱冷却。若灯光持续亮起或闪烁，请保持停车并联系救援。","AT OIL TEMP 常亮可能表示变速箱油温过高，继续行驶可能损坏变速箱。部分车型若在启动后闪灯，则可能是变速箱控制系统故障。"],
   ["변속기 오일 온도 경고등","안전한 곳에 정차한 뒤 차량의 냉각 지침을 따르세요. 경고등이 계속 켜져 있거나 깜빡이면 다시 출발하지 말고 도움을 요청하세요.","AT OIL TEMP가 계속 켜지면 변속기 오일이 너무 뜨거울 수 있습니다. 계속 운전하면 변속기가 손상될 수 있습니다. 일부 차종은 시동 직후 이 표시가 깜빡이면 변속기 제어 장치에 문제가 있을 수 있습니다."]
  ]},
  {id:"at-park",colors:["red","amber"],aliases:"A/T P AT ATP automatic transmission park warning unengaged roll 4WD transfer case neutral parking lock P檔 P挡 泊車 駐車 停车 驻车 分動箱 分动箱 溜車 溜车 주차 기어 미체결 중립 사륜구동 트랜스퍼 케이스 구름",copy:[
   ["Park may not hold (A/T P)","The vehicle can roll in Park. Once stopped, keep the brake pedal down and set the parking brake firmly. Stay at the controls and call for help if the warning remains.","On some 4WD vehicles, the transfer case can sit in neutral between drive settings. That disconnects the wheels from the transmission, so selecting P alone won’t secure the vehicle."],
   ["P 檔可能無法鎖定車輪（A/T P）","即使已入 P 檔，車輛仍可能滑動。停定後請繼續踩住煞車，拉緊手掣或啟用電子手掣。若警示持續，請留在駕駛座並聯絡救援。","部分四驅車轉換驅動模式時，分動箱可能停在空檔，令車輪與波箱分離。這時單靠 P 檔無法固定車輛。"],
   ["P 挡可能无法锁止（A/T P）","即使已挂入 P 挡，车辆仍可能溜车。停稳后请继续踩住刹车并拉紧手刹或启用电子驻车制动。若警告持续，请留在驾驶座并联系救援。","部分四驱车切换驱动模式时，分动箱可能停在空挡，导致车轮与变速箱断开连接。这时仅挂入 P 挡无法固定车辆。"],
   ["주차 기어 미체결 경고등(A/T P)","P에 놓아도 차가 굴러갈 수 있습니다. 정차한 뒤 브레이크 페달을 계속 밟고 주차 브레이크를 확실히 채우세요. 경고가 계속되면 운전석에서 도움을 요청하세요.","일부 사륜구동 차량은 구동 모드를 바꿀 때 앞뒤 바퀴로 동력을 보내는 장치가 중립에 머물 수 있습니다. 그러면 변속기와 바퀴의 연결이 끊겨 P만으로는 차를 고정할 수 없습니다."]
  ]},
  {id:"powertrain",colors:["amber","red","white"],aliases:"power train powertrain drivetrain drive shift gearbox engine wrench spanner gear cog fault exclamation mark ! reduced Ford 動力系統 傳動系統 扳手 齒輪 动力系统 传动系统 齿轮 파워트레인 동력전달 구동계 구동장치 스패너 렌치 톱니바퀴 기어 출력저하",copy:[
   ["Powertrain fault","Ease off the accelerator. If power drops, the light flashes, a red warning appears or the engine light comes on too, pull over safely and get help. Otherwise arrange prompt service.","A fault can affect how the vehicle makes power or sends it to the wheels. The vehicle may limit acceleration. Some brands use a wrench for this warning, so check the message beside it."],
   ["動力系統故障","請放鬆油門。若動力下降、燈號閃爍、出現紅色警示或引擎燈同時亮起，請安全靠邊停車求助。其餘情況亦請盡快檢修。","故障可能影響車輛產生動力或將動力傳到車輪的過程。車輛可能限制加速。部分品牌用扳手圖案顯示這項警示，請一併查看旁邊的提示。"],
   ["动力系统故障","请松开油门。若动力下降、灯光闪烁、出现红色警告或发动机故障灯同时亮起，请安全靠边停车求助。其他情况也请尽快检修。","故障可能影响车辆产生动力或将动力传到车轮的过程。车辆可能限制加速。部分品牌用扳手图标显示这项警告，请一并查看旁边的提示。"],
   ["동력 전달 계통 이상","가속 페달에서 힘을 빼세요. 출력이 떨어지거나 경고등이 깜빡이거나 빨간 경고 또는 엔진 경고등이 함께 뜨면 안전하게 정차하고 도움을 요청하세요. 그 외에도 신속히 점검받으세요.","동력을 만들거나 바퀴에 전달하는 장치에 이상이 생기면 차가 가속을 제한할 수 있습니다. 일부 제조사는 이 경고에 렌치 그림을 쓰므로 함께 뜨는 안내를 확인하세요."]
  ]},
  {id:"awd",colors:["amber"],aliases:"all wheel drive trouble warning indicators service SERV AWD AWD! 4x4 ! 4wd axles differential 四驅 四驱 四輪驅動 四轮驱动 사륜 사륜구동 네바퀴 굴림 4륜구동 헛돌음",copy:[
   ["All-wheel drive (AWD)","If the car handles differently or the display says to stop, pull over safely. All-wheel drive may be limited. Avoid hard acceleration and slippery routes.","All-wheel drive shares power between the front and rear wheels. Prolonged wheelspin in snow can overheat the system, and mismatched tires can also trigger a warning. You may have less traction than you expect when pulling away. Follow cooling instructions and have a warning that stays on checked."],
   ["四輪驅動（AWD）","若操控有異或儀錶指示停車，請安全靠邊停車。四驅功能可能受限，避免急加速及行走濕滑路段。","四驅系統會將動力分配到前後車輪。例如在雪地長時間空轉，可令系統過熱，輪胎規格不一致也可觸發警示。起步時的抓地力可能低於預期。請按提示讓系統冷卻，警示持續則安排檢查。"],
   ["四轮驱动（AWD）","若操控异常或仪表提示停车，请安全靠边停车。四驱功能可能受限，避免急加速和湿滑路段。","四驱系统会将动力分配到前后车轮。例如在雪地上长时间空转会让系统过热，轮胎规格不一致也会触发警告。起步时的抓地力可能低于预期。请按提示让系统冷却，警告持续时请安排检查。"],
   ["사륜구동(AWD)","차의 움직임이 평소와 다르거나 정차 지시가 표시되면 안전한 곳에 정차하세요. 사륜구동 기능이 제한됐을 수 있습니다. 급가속과 미끄러운 길은 피하세요.","사륜구동은 앞뒤 바퀴에 동력을 나눠 전달합니다. 눈길에서 바퀴가 오래 헛돌면 장치가 과열될 수 있고, 타이어 규격이 서로 맞지 않아도 경고가 뜰 수 있습니다. 출발할 때 예상보다 쉽게 미끄러질 수 있습니다. 차량의 냉각 지침을 따르고 경고가 사라지지 않으면 점검받으세요."]
  ]},
  {id:"low-range",colors:["amber","green","white"],aliases:"4 wd low 4x4 4X4LOW 4WD 4WDLOW LO 4LO 4L 4LOW range four wheel drive offroad transfer 低速四驅 四輪驅動 低速四驱 四轮驱动 越野 加力檔 低速挡 사륜구동 저속 4륜구동 로우 오프로드",copy:[
   ["4WD low range (4LO)","Keep your speed low. Follow the manual to return to the correct road setting before driving on dry pavement.","Low range gives the wheels more turning force at low speeds for steep or rough terrain. A flashing 4LO can mean the shift is still in progress. Wait for confirmation before driving."],
   ["低速四驅（4LO）","請保持低速。駛上乾燥鋪裝路面前，按車主手冊指示切換至合適的公路模式。","低速四驅可在慢駛時增加車輪扭力，方便應付陡坡或崎嶇路面。4LO 閃爍可能表示模式仍在切換，請待儀錶確認後才行駛。"],
   ["低速四驱（4LO）","请保持低速。驶上干燥铺装路面前，按车主手册指示切换至合适的公路模式。","低速四驱可在低速时增加车轮扭矩，便于通过陡坡或崎岖路面。4LO 闪烁可能表示切换尚未完成，请等仪表确认后再行驶。"],
   ["저속 사륜구동(4LO)","천천히 운전하세요. 마른 포장도로에 들어가기 전에 설명서에 따라 도로에 맞는 구동 모드로 바꾸세요.","저속 사륜구동은 낮은 속도에서 바퀴를 돌리는 힘을 키워 가파르거나 거친 길을 지날 때 도움이 됩니다. 4LO가 깜빡이면 전환 중일 수 있으니 전환이 끝난 것을 확인한 뒤 출발하세요."]
  ]},
  {id:"diff-lock",colors:["amber","green","white"],aliases:"DIFF LOCK locking differential axle rear front axles 4WD 4x4 ELD e locker cross X 差速鎖 差速器鎖定 車軸 前軸 後軸 差速锁 差速器锁止 车轴 前桥 后桥 差速器 차동 기어 잠금 차동잠금 디퍼렌셜 후륜 액슬 잠금장치",copy:[
   ["Axle differential lock","Drive slowly on loose ground. Disengage the lock as your manual directs before returning to dry pavement.","The lock makes both wheels on one axle turn at the same speed. That can help on loose ground. On a tight turn, the outside wheel needs to travel farther, so a locked axle can make steering harder."],
   ["車軸差速鎖","在鬆軟路面請慢駛。返回乾燥鋪裝路面前，請按車主手冊指示解除差速鎖。","差速鎖令同一車軸的左右車輪以相同速度轉動，有助車輛駛過鬆軟路面。急彎時外側車輪要走較長的路程，鎖上差速器會令轉向更吃力。"],
   ["车桥差速锁","在松软路面请低速行驶。返回干燥铺装路面前，请按车主手册指示解除差速锁。","差速锁让同一车桥上的左右车轮以相同速度转动，有助于通过松软路面。转急弯时外侧车轮要多走一段距离，锁止差速器会让转向更费力。"],
   ["차동 기어 잠금","흙길에서는 천천히 운전하세요. 마른 포장도로로 돌아가기 전에 설명서에 따라 잠금을 해제하세요.","잠금 장치는 같은 차축의 좌우 바퀴를 같은 속도로 돌려 흙길을 지나는 데 도움을 줍니다. 급커브에서는 바깥쪽 바퀴가 더 멀리 가야 하므로 잠금 상태에서는 방향을 틀기 어려울 수 있습니다."]
  ]},
  {id:"four-lock",colors:["amber","green","white"],aliases:"4 WD LOCK four wheel drive 4WD 4WDLOCK AWD AWDLOCK 4x4 locked padlock all center centre differential 前後 四輪驅動 四驅鎖定 中央差速鎖 四轮驱动 四驱锁定 中央差速锁 사륜구동 잠금 4륜구동 락 록 구동력 배분",copy:[
   ["4WD or AWD LOCK","Use LOCK only in the conditions your manual allows. Return to the normal setting before driving on dry pavement.","This mode changes how the vehicle shares power between the front and rear wheels to help on loose or slippery ground. On dry pavement it can cause vibration and damage driveline parts."],
   ["四驅鎖定（4WD／AWD LOCK）","只在車主手冊允許的路況下使用 LOCK。駛上乾燥鋪裝路面前，請切換至一般模式。","這個模式會改變前後輪的動力分配，方便車輛駛過鬆軟或濕滑路面。在乾燥鋪裝路面使用，車輛可能震動，甚至損壞傳動部件。"],
   ["四驱锁定（4WD／AWD LOCK）","仅在车主手册允许的路况下使用 LOCK。驶上干燥铺装路面前，请切换至普通模式。","这个模式会改变前后轮的动力分配，帮助车辆通过松软或湿滑路面。在干燥铺装路面使用，车辆可能振动，甚至损坏传动部件。"],
   ["사륜구동 잠금(4WD/AWD LOCK)","설명서에서 허용하는 조건에서만 LOCK을 사용하세요. 마른 포장도로에 들어가기 전에는 일반 모드로 바꾸세요.","앞뒤 바퀴에 힘을 나누는 방식을 바꿔 흙길이나 미끄러운 곳을 지날 때 도움을 줍니다. 마른 포장도로에서 사용하면 진동이 생기거나 동력 전달 부품이 손상될 수 있습니다."]
  ]},
  {id:"fuel",colors:["amber"],aliases:"low fuel gas petrol pump empty diesel 加油 汽油 油站 油量 주유기 주유소 기름부족 기름 연료부족 주유 연료등",copy:[
   ["Low fuel","Fuel is running low. Refuel at the next safe opportunity. If you’re unlikely to reach a station, pull over safely and call for fuel assistance.","The pump symbol comes on when the fuel level drops below a threshold set for your car. The range display estimates how far the remaining fuel might take you. A long climb or heavy traffic can use it up sooner than expected. Running out in traffic can leave you unable to move out of the way."],
   ["燃油不足","油量偏低，請盡快在安全地點加油。若估計無法駛至油站，請安全靠邊停車並聯絡道路救援。","當油量低於車輛設定的水平，油泵圖示便會亮起。儀錶顯示的剩餘里程只是估算。例如長時間上斜或塞車，燃油可能比預期更快耗盡。若在車流中耗盡燃油，車輛可能無法駛離行車線。"],
   ["燃油不足","油量偏低，请尽快在安全地点加油。若估计无法开到加油站，请安全靠边停车并联系道路救援。","当油量低于车辆设定的水平时，加油机图标就会亮起。仪表显示的剩余续航里程只是估算。例如长时间上坡或堵车，燃油可能比预期更快耗尽。若在车流中耗尽燃油，车辆可能无法驶离车道。"],
   ["연료 부족 경고등","연료가 얼마 남지 않았습니다. 안전하게 주유할 수 있는 곳이 나오면 바로 주유하세요. 주유소까지 가기 어려울 것 같으면 안전하게 정차하고 비상 급유를 요청하세요.","남은 연료가 차종별 기준보다 적어지면 주유기 표시가 켜집니다. 계기판의 주행 가능 거리는 남은 연료로 갈 수 있는 예상 거리입니다. 긴 오르막길이나 교통 정체로 연료가 예상보다 빨리 떨어질 수 있습니다. 주행 중 연료가 바닥나면 차를 안전한 곳으로 옮기기 어려울 수 있습니다."]
  ]},
  {id:"fuel-door",colors:["white"],aliases:"Mazda gas petrol fuel gauge pump tank arrow triangle left right side filler lid flap range 加油 油箱 油槍 油枪 加油機 加油机 三角 左 右 箭頭 箭头 油蓋 油盖 주유기 주유구 주유소 연료계 화살표 삼각형 왼쪽 오른쪽",copy:[
   ["Fuel door arrow","The little triangle beside the pump points to the side of the car with the fuel door. A left arrow means you fill up on the left.","The arrow can stay visible even with a full tank. The bars between E and F show how much fuel remains. A separate yellow pump light warns you when fuel is low."],
   ["加油口方向箭頭","油錶上加油機旁的小三角形指向油箱蓋所在的一側。箭頭向左，就在車身左邊加油。","即使油箱已滿，箭頭仍可一直顯示。E 與 F 之間的格數表示剩餘油量。油量偏低時，另一個黃色加油機符號才會亮起。"],
   ["加油口方向箭头","油表上加油机旁的小三角形指向油箱盖所在的一侧。箭头向左，就在车身左侧加油。","即使油箱已满，箭头仍可一直显示。E 和 F 之间的格数表示剩余油量。油量偏低时，另一个黄色加油机图标会亮起。"],
   ["주유구 방향 화살표","연료계의 주유기 그림 옆에 있는 작은 삼각형이 주유구 방향을 가리킵니다. 왼쪽을 가리키면 차 왼쪽에 주유구가 있습니다.","연료가 가득 차 있어도 화살표는 계속 보일 수 있습니다. E와 F 사이의 눈금은 남은 연료량을 보여 줍니다. 연료가 부족하면 별도의 노란색 주유기 경고등이 켜집니다."]
  ]},
  {id:"gas-cap",colors:["amber"],aliases:"check close tighten loose missing gas cap gascap petrol fuel tank filler lid EVAP emissions 油箱蓋 油箱盖 加油口 燃油 油蓋 油盖 주유구 연료캡 주유캡 연료 탱크 뚜껑 마개 gasoline nozzle open",copy:[
   ["Check fuel cap","Park safely and turn off the engine. If your car has a cap, check that it’s securely fitted. If you suspect a fuel leak, move away and call for help.","A loose cap can let fuel vapour escape and trigger the check engine light. For a capless filler, follow the manual’s instructions. Have a damaged seal or a persistent warning checked."],
   ["檢查油箱蓋","請安全泊車並熄匙。若有旋蓋，確認已蓋緊。若懷疑漏油，請遠離車輛並求助。","油箱蓋鬆脫會讓燃油蒸氣逸出，可能令引擎故障燈亮起。無蓋式加油口請按手冊指示處理。若密封圈損壞或警示持續，請安排檢查。"],
   ["检查油箱盖","请安全停车并熄火。若配有旋盖，确认已经拧紧。若怀疑燃油泄漏，请远离车辆并求助。","油箱盖松动会让燃油蒸气逸出，可能点亮发动机故障灯。无盖式加油口请按手册说明处理。若密封圈损坏或警告持续，请安排检查。"],
   ["연료 캡 확인","안전하게 주차하고 시동을 끄세요. 연료 캡이 있는 차는 캡이 제대로 잠겼는지 확인하세요. 연료 누출이 의심되면 차에서 멀리 떨어져 도움을 요청하세요.","캡이 느슨하면 연료 증기가 새어 엔진 경고등이 켜질 수 있습니다. 캡이 없는 차량은 사용설명서를 따르세요. 밀봉 부품이 손상됐거나 경고가 계속되면 점검받으세요."]
  ]},
  {id:"fuel-sensor",colors:["amber"],aliases:"exclamation point mark fuel level sensor failure gas pump ! petrol gauge fault sender cutoff tank 燃油 油量 油錶 油表 感應器 传感器 感嘆號 感叹号 연료계 연료센서 주유기 연료량 센서 느낌표 고장",copy:[
   ["Fuel system warning","Stop safely and read the message. If you smell fuel or see a leak, switch off, move away and call for help. Leave the engine off.","A pump with an exclamation mark can indicate a fuel level sensor or fuel cut-off fault, depending on the car. If the sensor fails, the gauge and range may be unreliable. Arrange prompt service."],
   ["燃油系統警示","請安全停車並查看提示。若聞到燃油味或發現洩漏，請熄匙、遠離車輛並求助，切勿重新啟動。","加油機旁的感嘆號可能表示油量感應器或燃油切斷系統故障，視乎車款而定。感應器失靈時，油錶和續航里數可能不準確。請盡快檢修。"],
   ["燃油系统警告","请安全停车并查看提示。若闻到燃油味或发现泄漏，请熄火、远离车辆并求助，切勿重新启动。","加油机旁的感叹号可能表示油量传感器或燃油切断系统故障，具体因车型而异。传感器失灵时，油表和续航里程可能不准确。请尽快检修。"],
   ["연료 계통 경고","안전하게 정차하고 안내를 확인하세요. 연료 냄새가 나거나 연료가 새면 시동을 끄고 차에서 멀리 떨어져 도움을 요청하세요. 다시 시동을 걸지 마세요.","주유기 옆 느낌표는 차종에 따라 연료량 센서나 연료 차단 장치 이상을 뜻할 수 있습니다. 센서가 고장 나면 연료계와 주행 가능 거리가 부정확할 수 있으니 신속히 점검받으세요."]
  ]},
  {id:"hydrogen",colors:["amber"],aliases:"low fuel hydrogen gas tank H2 cell pump FCEV empty filling station refuel Mirai Nexo Clarity 氫氣 氫燃料 加氫 氢气 氢燃料 加氢 燃料電池 燃料电池 수소차 연료전지 수소충전소 연료부족 수소 부족 H₂",copy:[
   ["Low hydrogen fuel","If the display confirms low fuel, refuel at a hydrogen station soon. If you can’t reach one, stop safely and call roadside assistance.","A pump symbol beside a nearly empty gauge can warn that hydrogen is running low. The car may fail to restart if it runs out. A hydrogen leak warning requires an immediate safe stop."],
   ["氫燃料不足","若儀錶確認燃料不足，請盡快前往加氫站。若無法到達，請安全停車並聯絡道路救援。","油量錶接近空位時，油泵符號可表示氫燃料不足。氫氣耗盡後，車輛可能無法再次啟動。若顯示氫氣洩漏警示，請立即安全停車。"],
   ["氢燃料不足","若仪表确认燃料不足，请尽快前往加氢站。若无法到达，请安全停车并联系道路救援。","燃料表接近空位时，加油机图标可能表示氢燃料不足。氢气耗尽后，车辆可能无法再次启动。若显示氢气泄漏警告，请立即安全停车。"],
   ["수소 연료 부족","연료 부족 안내가 뜨면 가까운 수소충전소에서 충전하세요. 도착하기 어려우면 안전하게 정차하고 긴급 출동을 요청하세요.","연료계가 E에 가까워지고 주유기 표시가 켜지면 수소가 부족할 수 있습니다. 수소가 떨어지면 다시 시동이 걸리지 않을 수 있습니다. 수소 누출 경고가 뜨면 즉시 안전하게 정차하세요."]
  ]},
  {id:"hydrogen-leak",colors:["red","amber"],aliases:"H2 hydrogen gas leak leaking detection sensor fault box FCEV fuel cell Nexo Clarity 氫氣 洩漏 偵測器 氢气 泄漏 传感器 故障 수소 누출 감지 센서 고장 경보",copy:[
   ["Hydrogen leak warning","Stop safely in the open air immediately and switch the vehicle off. Move everyone away, avoid flames and sparks, and call emergency services if a leak is suspected.","On some fuel cell vehicles, a red H₂ symbol signals a leak and yellow signals a leak sensor fault. Follow the display and get specialist help before driving again."],
   ["氫氣洩漏警示","立即在安全通風的戶外停車並關閉電源。所有人離開車輛並保持距離，遠離火焰及火花。若懷疑洩漏，請致電緊急服務。","部分燃料電池車以紅色 H₂ 符號表示氫氣洩漏，黃色則表示洩漏感應器故障。請按儀錶指示處理，經專業人員檢查後才再駕駛。"],
   ["氢气泄漏警告","立即在安全通风的室外停车并关闭车辆电源。所有人离开车辆并保持距离，远离明火和火花。若怀疑泄漏，请拨打紧急救援电话。","部分燃料电池车型用红色 H₂ 图标表示氢气泄漏，黄色则表示泄漏传感器故障。请按照仪表提示处理，经专业人员检查后再驾驶。"],
   ["수소 누출 경고","즉시 통풍이 잘되는 안전한 야외에 정차하고 전원을 끄세요. 모두 차에서 멀리 떨어지고 불꽃과 스파크를 피하세요. 누출이 의심되면 긴급 구조를 요청하세요.","일부 연료전지 차량에서 빨간색 H₂ 표시는 수소 누출을, 노란색은 누출 감지 센서 이상을 알립니다. 계기판 안내를 따르고 다시 운전하기 전에 전문가의 점검을 받으세요."]
  ]},
  {id:"washer",colors:["amber"],aliases:"windshield low fluid washer windscreen spray water wiper 玻璃水 雨刷 噴水 喷水 水撥 워셔액 워셔액부족 워셔 오셔액 와이퍼 앞유리 분수 물줄기",copy:[
   ["Washer fluid","If you can’t see clearly, pull over safely. Washer fluid is low. Refill the washer reservoir while parked before you need the spray again.","Washer fluid loosens dirt so the wipers can clear the glass. For example, road salt can smear across a dry windshield and make it hard to see in the glare of headlights. Use fluid rated for your coldest driving conditions. If the reservoir is full but nothing sprays, have the system checked."],
   ["玻璃清洗液不足","視線受阻時請先安全靠邊停車。玻璃清洗液不足，請停車後補充，以免需要噴水時用盡。","玻璃清洗液有助鬆開污垢，讓水撥抹淨玻璃。例如擋風玻璃乾燥時，水撥可能把路鹽抹開，遇上迎面車燈更難看清路面。請選用能抵禦當地最低氣溫的清洗液。若加滿後仍無法噴出，請安排檢查。"],
   ["玻璃水不足","视线受阻时请先安全靠边停车。玻璃水不足，请停车后补充，以免需要喷水时用完。","玻璃水有助于软化污垢，让雨刷刮净玻璃。例如挡风玻璃干燥时，雨刷可能把路盐抹开，遇到对向车灯更难看清路面。请选择适合当地最低气温的玻璃水。若加满后仍无法喷出，请安排检查。"],
   ["워셔액 부족 경고등","시야가 흐리면 안전한 곳에 정차하세요. 워셔액이 부족합니다. 다시 분사할 일이 생기기 전에 차를 세운 상태에서 워셔액을 보충하세요.","워셔액은 유리에 붙은 오염물을 불려 와이퍼가 닦아 내도록 돕습니다. 예를 들어 마른 앞유리에 제설제가 번지면 마주 오는 차의 전조등 빛에 눈이 부셔 앞이 잘 안 보일 수 있습니다. 주행 지역의 최저 기온에 맞는 워셔액을 사용하세요. 탱크가 가득 찼는데도 분사되지 않으면 점검받으세요."]
  ]},
  {id:"service",colors:["amber","white"],aliases:"maintenance or service required MAINT REQD reminder lift Mazda wrench spanner oil change due tool 扳手 士巴拿 保養 保养 換油 换油 렌치 스패너 공구 정기점검 점검시기 서비스 정비시기 오일교환",copy:[
   ["Wrench or service due","If you lose power or see a fault message, pull over safely and get help. If the wrench is a maintenance reminder, check which service is due and book it.","A wrench has different meanings across brands. On one car it might mean an oil change is due, while on another it can indicate a fault affecting how power reaches the wheels. Check the accompanying message before resetting anything. A red oil pressure warning calls for an immediate safe stop and engine shutdown, even after a recent oil change."],
   ["扳手或保養提示","若動力突然下降或儀錶顯示故障，請安全靠邊停車求助。若扳手圖示是保養提示，請查看到期項目並預約。","扳手圖示的意思因品牌而異。例如某些車款用來提示更換機油，另一些則表示傳動系統可能有故障，影響動力傳送。重設任何提示前，請先看清相關訊息。即使剛換機油，紅色油壓警示亮起時仍須立即安全停車並熄匙。"],
   ["扳手或保养提醒","若动力突然下降或仪表显示故障，请安全靠边停车并求助。若扳手图标是保养提醒，请查看到期项目并预约。","扳手图标的含义因品牌而异。例如有些车型用它提醒更换机油，另一些则表示动力传动系统可能发生故障，影响动力传递。重置任何提醒前，请先看清相关信息。即使刚换过机油，红色油压警告灯亮起时仍须立即安全停车并熄火。"],
   ["스패너 표시·정비 알림","출력이 떨어지거나 고장 메시지가 뜨면 안전하게 정차하고 도움을 요청하세요. 스패너가 정기 점검 알림이라면 어떤 정비가 필요한지 확인하고 예약하세요.","스패너의 의미는 제조사마다 다릅니다. 어떤 차에서는 오일 교환 시기를, 다른 차에서는 바퀴에 동력을 전달하는 장치의 이상을 뜻합니다. 알림을 초기화하기 전에 함께 뜬 메시지를 확인하세요. 최근에 오일을 교환했더라도 빨간 오일 압력 경고등이 켜지면 즉시 안전하게 정차하고 시동을 끄세요."]
  ]},
  {id:"key",colors:["amber","red"],aliases:"keyless ignition detection red key not detected car waves radio signal fob missing smart battery start remote immobilizer 鎖匙 钥匙 遙控 遥控 열쇠 스마트키 키감지 키없음 리모컨 키배터리",copy:[
   ["Key not detected","The car can’t detect the key. Once safely parked, locate the fob and read the message. You may be unable to restart after switching off.","The car looks for a recognized key inside the cabin before allowing a start. A passenger may have taken the key when getting out, or the fob battery may be weak. If the key is present, check your manual for the backup start procedure. If the warning keeps returning, have the key and receiver checked."],
   ["偵測不到車匙","車輛偵測不到車匙。安全停車後請找出車匙並查看提示，熄匙後可能無法重新啟動。","啟動前，車輛會確認車廂內有已配對的車匙。例如乘客下車時可能帶走了車匙，遙控器電量也可能偏低。若車匙仍在車內，請按車主手冊的後備方法啟動。警示若反覆出現，請檢查車匙及接收器。"],
   ["未检测到车钥匙","车辆未检测到车钥匙。安全停车后请找到钥匙并查看提示，熄火后可能无法重新启动。","启动前，车辆会确认车内有已配对的钥匙。例如乘客下车时可能带走了钥匙，遥控器电量也可能偏低。若钥匙仍在车内，请按车主手册中的备用方法启动。警告若反复出现，请检查钥匙及接收器。"],
   ["스마트키 감지 안 됨","차량이 키를 감지하지 못합니다. 안전하게 주차한 뒤 스마트키가 어디 있는지 찾고 계기판 메시지를 읽으세요. 시동을 끄면 다시 걸리지 않을 수 있습니다.","차량은 시동을 걸기 전에 실내에 등록된 키가 있는지 확인합니다. 내린 승객이 키를 가져갔거나 스마트키 배터리가 약해졌을 수 있습니다. 키가 차 안에 있다면 사용설명서의 비상 시동 방법을 확인하세요. 경고가 자꾸 뜨면 키와 수신기를 점검받으세요."]
  ]},
  {id:"key-fault",colors:["amber","red"],aliases:"exclamation point mark smart keyless ignition intelligent key system fault ! fob start remote malfunction error detection security entry 智能 鎖匙 钥匙 防盜 故障 免匙 스마트키 이상 고장 열쇠 waves signal car",copy:[
   ["Key system fault","Park safely and check the display. If the key system reports a fault, contact service before counting on another start.","A key with an exclamation mark or a steady KEY warning can mean the car has trouble verifying the key or releasing the steering lock. If the message says the key is missing, check for the fob first."],
   ["智能鎖匙系統故障","請安全泊車並查看提示。如顯示鎖匙系統故障，車輛可能無法再次啟動，請聯絡維修人員。","鎖匙旁有感嘆號或 KEY 燈長亮，可能表示車輛無法驗證鎖匙或解除方向盤鎖。如提示找不到鎖匙，請先確認遙控器在車內。"],
   ["智能钥匙系统故障","请安全停车并查看提示。如显示钥匙系统故障，车辆可能无法再次启动，请联系维修人员。","钥匙旁有感叹号或 KEY 灯常亮，可能表示车辆无法验证钥匙或解除方向盘锁。如提示找不到钥匙，请先确认遥控器在车内。"],
   ["스마트키 시스템 이상","안전하게 주차하고 계기판을 확인하세요. 키 시스템 오류가 표시되면 다시 시동이 걸리지 않을 수 있으니 정비소에 문의하세요.","느낌표가 있는 열쇠 그림이나 계속 켜진 KEY 경고등은 키 인증이나 핸들 잠금 해제에 문제가 있다는 뜻일 수 있습니다. 키가 없다는 메시지라면 먼저 차 안에 키가 있는지 확인하세요."]
  ]},
  {id:"key-battery",colors:["amber","white"],aliases:"keyless remote key battery low fob weak replace discharge intelligent smart ignition detection 鎖匙 電池 钥匙 电量 遙控 遥控 스마트키 배터리 방전 건전지",copy:[
   ["Key fob battery low","Replace the fob battery soon with the type listed in the manual. Keep a spare key handy until then.","A weak fob battery can shorten the remote’s range or prevent a normal push-button start. The manual shows where to hold the fob for a backup start. The vehicle’s charging warning uses a different symbol."],
   ["遙控鎖匙電量低","請盡快按車主手冊指定的型號更換遙控器電池。更換前可帶備後備鎖匙。","遙控器電量不足會縮短操作距離，亦可能影響按鈕啟動。請查看車主手冊，了解應急啟動時鎖匙應放的位置。車輛充電系統另有警示燈。"],
   ["遥控钥匙电量低","请尽快按车主手册指定的型号更换遥控器电池。更换前可随身携带备用钥匙。","遥控器电量不足会缩短操作距离，也可能影响一键启动。请查看车主手册，了解应急启动时钥匙的放置位置。车辆充电系统另有警告灯。"],
   ["스마트키 배터리 부족","설명서에 지정된 규격의 건전지로 곧 교체하세요. 교체 전까지 예비 키를 준비해 두세요.","배터리가 약해지면 리모컨 작동 거리가 짧아지거나 시동 버튼이 반응하지 않을 수 있습니다. 비상 시동을 걸 때 키를 댈 위치는 설명서를 확인하세요. 차량 충전 경고등은 따로 있습니다."]
  ]},
  {id:"key-ready",colors:["green"],aliases:"security immobilizer system keyless ignition detection smart key detected recognized recognised valid fob transponder battery flashing green start 鎖匙 鑰匙 钥匙 智能 智慧 感應 感应 啟動 启动 電池 电池 스마트키 열쇠 인식 시동 키배터리 건전지",copy:[
   ["Key recognized","A steady green key before starting usually means the car recognizes your key. If it flashes, check the message and your manual.","On some cars a green key flashing after shutdown means the fob battery is weak. If the car won’t start, try the spare key or follow your manual’s backup start procedure."],
   ["已識別車匙","啟動前綠色車匙燈長亮，通常表示車輛已識別車匙。若閃爍，請查看提示和車主手冊。","部分車款熄匙後綠色車匙燈閃爍，表示遙控車匙電量偏低。若無法啟動，請試用後備車匙或按手冊的後備程序啟動。"],
   ["已识别钥匙","启动前绿色钥匙灯常亮，通常表示车辆已识别钥匙。若闪烁，请查看提示和车主手册。","部分车型熄火后绿色钥匙灯闪烁，表示遥控钥匙电量偏低。如果无法启动，请尝试备用钥匙或按手册的应急程序启动。"],
   ["스마트키 인식","시동 전에 녹색 열쇠 표시가 계속 켜지면 보통 키가 인식된 것입니다. 깜빡이면 차량 안내와 사용설명서를 확인하세요.","일부 차량은 시동을 끈 뒤 녹색 열쇠 표시가 깜빡이면 스마트키 배터리가 부족하다는 뜻입니다. 시동이 걸리지 않으면 예비 키를 쓰거나 사용설명서의 비상 시동 절차를 따르세요."]
  ]},
  {id:"bulb",colors:["amber"],aliases:"lamp out system indicator light crossed bulb lighting failure lights exclamation mark point ! brake 燈泡 灯泡 車燈 车灯 感嘆號 感叹号 전구 전구고장 램프 미등 제동등 브레이크등 후미등 전조등 방향지시등",copy:[
   ["Exterior light fault","An exterior light may be out. Park safely and check the headlights, turn signals, brake lights and tail lights. Restore essential lighting before driving.","This warning can point to a failed bulb or an electrical fault. A dark brake light, for example, can give the driver behind you less warning when you slow down. The display may identify the lamp to check. With the car securely parked, have someone watch the brake lights as you press the pedal."],
   ["車外燈光故障","車外燈光可能失靈。請安全停車，檢查頭燈、指揮燈、煞車燈及尾燈，確保必要燈光正常才行駛。","這個警示可能表示燈泡燒壞或電路故障。例如煞車燈不亮，後車司機可能較遲察覺你正在減速。儀錶可能會指出需要檢查哪盞燈。車輛停穩並拉好手掣後，可請人幫忙查看你踩下煞車時燈光是否正常。"],
   ["车外灯光故障","车外灯光可能失灵。请安全停车，检查前灯、转向灯、刹车灯和尾灯，确保必要灯光正常再行驶。","这个警告可能表示灯泡烧坏或电路故障。例如刹车灯不亮，后车司机可能较晚发现您正在减速。仪表可能会指出需要检查哪盏灯。车辆停稳并启用驻车制动后，可请人帮忙查看您踩下刹车时灯光是否正常。"],
   ["외부 조명 이상","차량 외부의 등이 꺼졌을 수 있습니다. 안전하게 주차한 뒤 전조등, 방향지시등, 브레이크등과 미등을 확인하세요. 주행에 필요한 조명이 정상적으로 작동해야 다시 운전할 수 있습니다.","전구가 나가거나 전기 계통에 이상이 생기면 켜질 수 있습니다. 예를 들어 브레이크등이 꺼지면 뒤차 운전자가 감속을 늦게 알아챌 수 있습니다. 확인할 등이 계기판에 표시되기도 합니다. 차가 움직이지 않도록 안전하게 주차한 뒤 브레이크 페달을 밟을 때 뒤에서 다른 사람이 브레이크등을 확인하도록 하세요."]
  ]},
  {id:"fcw",colors:["amber","red"],aliases:"collision warning malfunction system indicator pre crash pre-collision automatic emergency braking AEB disabled two cars crashing starburst sensor forward alert star radar camera FCW PCS 碰撞 防撞 自動煞車 自动刹车 雷達 雷达 전방충돌 충돌방지 긴급제동 자동제동 추돌 경고음 자동차",copy:[
   ["Forward collision alert","Look ahead and brake immediately if needed. A red alert or urgent chime can mean you’re closing in too fast. Never wait for automatic braking.","The system estimates how quickly the gap ahead is shrinking, for example when the car in front brakes hard. A collision warning alone won’t slow your car. A steady amber light can mean the feature is off, blocked or faulty, so leave extra room. Once parked safely, check for snow or dirt near the camera or radar and have persistent faults checked."],
   ["前方碰撞警示","立即留意前方，需要時馬上煞車。紅色警示或急促響聲可能表示與前車的距離正迅速縮短，切勿等待自動煞車。","例如前車急煞時，系統會估算車距縮短的速度。單靠碰撞警示功能無法令車輛減速。黃燈長亮可能表示功能已關閉、感應器受阻或系統故障，請增加車距。安全停車後查看鏡頭或雷達附近有否積雪或污垢，故障持續請檢修。"],
   ["前方碰撞预警","立即观察前方，需要时马上刹车。红色警告或急促提示音可能表示与前车的距离正迅速缩短，切勿等待自动刹车。","例如前车急刹时，系统会估算车距缩短的速度。单靠碰撞预警功能无法让车辆减速。黄灯常亮可能表示功能已关闭、传感器受阻或系统故障，请增大车距。安全停车后查看摄像头或雷达附近是否有积雪或污垢，故障持续请检修。"],
   ["전방 충돌 경고","앞을 보고 필요하면 즉시 브레이크를 밟으세요. 빨간 경고나 다급한 경고음은 앞차와의 거리가 너무 빨리 줄고 있다는 뜻일 수 있습니다. 자동 제동이 작동할 때까지 기다리지 마세요.","앞차가 급제동할 때처럼 전방의 거리가 얼마나 빨리 줄어드는지 계산합니다. 충돌 경고만으로는 차가 감속하지 않습니다. 노란 경고등이 계속 켜지면 기능이 꺼졌거나 센서가 가려졌거나 고장이 났을 수 있으니 차간거리를 더 확보하세요. 안전하게 주차한 뒤 카메라나 레이더 주변에 눈이나 오염물이 있는지 확인하고 이상이 지속되면 점검받으세요."]
  ]},
  {id:"fcw-off",colors:["amber"],aliases:"collision malfunction PCS OFF pre precrash system forward safety disabled automatic emergency braking brake AEB FCW FCA CMBS two cars crashing star impact avoidance assist 防撞 預碰撞 预碰撞 自動煞車 自动刹车 制动 關閉 关闭 碰撞預警 전방안전 충돌방지 자동제동 긴급제동 꺼짐 비활성화 crash",copy:[
   ["Forward collision system OFF","Leave extra space and brake yourself. When parked, check the forward safety settings and any messages.","You may lose forward collision alerts or automatic braking. Some cars show PCS OFF or AEB OFF when the driver turns the feature off. If you can’t switch it back on, have it checked."],
   ["前方防撞系統關閉（OFF）","請增加車距並自行煞車。泊車後查看前方安全輔助設定及儀錶提示。","前方碰撞警示或自動煞車功能可能已停用。部分車款在駕駛者關閉功能後會顯示 PCS OFF 或 AEB OFF。若無法重新開啟，請安排檢查。"],
   ["前方防碰撞系统关闭（OFF）","请加大车距并自行刹车。停车后查看前方安全辅助设置和仪表提示。","前方碰撞预警或自动制动功能可能已停用。部分车型在驾驶员关闭功能后会显示 PCS OFF 或 AEB OFF。若无法重新开启，请安排检查。"],
   ["전방 충돌 방지 기능 OFF","차간거리를 넉넉히 두고 직접 제동하세요. 주차 후 전방 안전 설정과 계기판 안내를 확인하세요.","전방 충돌 경고나 자동 제동이 작동하지 않을 수 있습니다. 일부 차종은 운전자가 기능을 끄면 PCS OFF 또는 AEB OFF가 표시됩니다. 다시 켤 수 없으면 점검받으세요."]
  ]},
  {id:"sbs",colors:["amber","red"],aliases:brakeSupportTerms+" steady flashing malfunction blocked windshield fault disabled 故障 受阻 閃爍 闪烁 고장 점멸 가림",copy:[
   ["Smart Brake Support warning","Flashing red? Watch the road and brake immediately if needed. Steady yellow? Automatic braking may be unavailable. Leave extra space and brake yourself.","On some Mazdas, this symbol flashes red when Smart Brake Support (SBS) or Smart City Brake Support (SCBS) intervenes. A steady yellow light can mean a blocked sensor or a fault. Once safely parked, read the message and clear or defog the windshield if needed. Have a persistent warning checked."],
   ["智能煞車輔助警示","紅燈閃爍時，請留意前方，必要時立即煞車。黃燈長亮時，自動煞車可能暫停，請增加車距並自行煞車。","部分 Mazda 車款的智能煞車輔助（SBS）或智能城市煞車輔助（SCBS）介入時，紅燈會閃爍。黃燈長亮可能表示感應器受阻或系統故障。安全泊車後查看提示，按需要清潔前擋風玻璃或除霧。若警示持續，請安排檢查。"],
   ["智能制动辅助警告","红灯闪烁时，请注意前方，必要时立即刹车。黄灯常亮时，自动制动可能暂停，请加大车距并自行刹车。","部分马自达车型的智能制动辅助（SBS）或智能城市制动辅助（SCBS）介入时，红灯会闪烁。黄灯常亮可能表示传感器受阻或系统故障。安全停车后查看提示，按需清洁前挡风玻璃或除雾。若警告持续，请安排检查。"],
   ["스마트 브레이크 지원 경고등","빨간불이 깜빡이면 앞을 주시하고 필요할 때 즉시 브레이크를 밟으세요. 노란불이 계속 켜지면 자동 제동이 안 될 수 있습니다. 차간거리를 넉넉히 두고 직접 제동하세요.","일부 마쓰다 차량에서는 스마트 브레이크 지원(SBS)이나 스마트 시티 브레이크 지원(SCBS)이 개입할 때 빨간불이 깜빡입니다. 노란불이 계속 켜지면 센서가 가려졌거나 고장이 생겼을 수 있습니다. 안전하게 주차한 뒤 안내를 확인하고 필요하면 앞유리의 이물질이나 김을 제거하세요. 경고가 계속되면 점검받으세요."]
  ]},
  {id:"sbs-off",colors:["amber"],aliases:brakeSupportTerms+" off disabled deactivated turned 關閉 关闭 停用 解除 꺼짐 해제 비활성",copy:[
   ["Smart Brake Support OFF","Automatic braking is off. Leave extra space and brake yourself. When safely parked, check the brake support setting and any messages.","OFF under the cars means the braking aid is switched off. Some Mazdas switch off both Smart Brake Support (SBS) and Smart City Brake Support (SCBS) together. If you can’t turn the feature back on or the yellow symbol without OFF stays lit too, have the system checked."],
   ["智能煞車輔助關閉（OFF）","自動煞車已關閉。請增加車距並自行煞車。安全泊車後查看煞車輔助設定和儀錶提示。","車輛圖案下方的 OFF 表示煞車輔助已關閉。部分 Mazda 車款會同時關閉智能煞車輔助（SBS）及智能城市煞車輔助（SCBS）。若無法重新開啟，或旁邊沒有 OFF 字樣的黃燈也持續亮起，請安排檢查。"],
   ["智能制动辅助关闭（OFF）","自动制动已关闭。请加大车距并自行刹车。安全停车后查看制动辅助设置和仪表提示。","车辆图标下方的 OFF 表示制动辅助已关闭。部分马自达车型会同时关闭智能制动辅助（SBS）和智能城市制动辅助（SCBS）。若无法重新开启，或旁边没有 OFF 字样的黄灯也持续亮起，请安排检查。"],
   ["스마트 브레이크 지원 OFF","자동 제동이 꺼져 있습니다. 차간거리를 넉넉히 두고 직접 제동하세요. 안전하게 주차한 뒤 제동 지원 설정과 계기판 안내를 확인하세요.","자동차 그림 아래의 OFF는 제동 지원 기능이 꺼졌다는 뜻입니다. 일부 마쓰다 차량은 스마트 브레이크 지원(SBS)과 스마트 시티 브레이크 지원(SCBS)이 함께 꺼집니다. 다시 켤 수 없거나 OFF가 없는 노란 경고등도 계속 켜져 있으면 점검받으세요."]
  ]},
  {id:"lane",colors:["amber","white","green","red"],aliases:"LDA red flashing lane lines departure LDWS LAS keeping assist LKAS keep drifting LKA LDW steering camera 車道 車線 车道 偏離 偏离 차선 차선이탈 차로이탈 차선유지 차로유지 주행보조 진동",copy:[
   ["Lane assistance","Keep control of the steering. A highlighted line or vibration may warn that you’re drifting out of your lane. Check the road and steer back smoothly when safe.","A camera follows the lane markings. Faded paint or snow can hide the lines, so you may get no warning as you drift. White or green often indicates standby or active assistance, while amber may mean assistance is unavailable. Check the display when safe and have a persistent fault inspected."],
   ["行車線輔助","請握穩方向盤。車線亮起或方向盤震動可能表示車輛正偏離行車線。留意路面情況，確認安全後平穩駛回線內。","鏡頭會辨認路面標線。例如油漆褪色或積雪遮蓋標線，車輛偏離時可能沒有警示。白燈或綠燈通常表示待命或運作中，黃燈則可能表示輔助功能暫時無法使用。安全時查看儀錶提示，故障持續請檢修。"],
   ["车道辅助","请握稳方向盘。车道线亮起或方向盘振动可能表示车辆正偏离车道。观察路况，确认安全后平稳驶回车道内。","摄像头会识别路面标线。例如油漆褪色或积雪遮盖标线，车辆偏离时可能没有警告。白灯或绿灯通常表示待命或运行中，黄灯则可能表示辅助功能暂时不可用。安全时查看仪表提示，故障持续请检修。"],
   ["차로 유지·이탈 경고","운전대를 직접 제어하세요. 차선이 강조되거나 진동이 느껴지면 차로를 벗어나고 있다는 신호일 수 있습니다. 도로 상황을 확인하고 안전할 때 부드럽게 원래 차로로 돌아오세요.","카메라가 차선을 인식합니다. 도색이 흐리거나 눈이 덮이면 차로를 벗어나도 경고가 없을 수 있습니다. 보통 흰색은 대기 중, 녹색은 보조 기능 작동 중을 뜻하며 노란색은 보조 기능을 쓸 수 없다는 뜻일 수 있습니다. 안전할 때 계기판을 확인하고 고장 표시가 계속되면 점검받으세요."]
  ]},
  {id:"lane-off",colors:["amber","white"],aliases:"lane keep departure warning system assist lines off disabled LKA LDW LDWS LAS LKAS 車道 偏離 關閉 车道 偏离 关闭 차로 차선 유지 이탈 꺼짐 해제",copy:[
   ["Lane assistance OFF","Steer yourself and watch the lane markings. You may get no alert if the car drifts across a line.","OFF between lane lines can mean lane departure alerts or steering assistance have been switched off or suspended. Check the settings and messages when parked. Have the system checked if it won’t switch back on."],
   ["車道輔助關閉（OFF）","請自行掌握方向，留意車道線。駛離車道時系統可能不會提醒。","車道線之間的 OFF 表示車道偏離警示或轉向輔助可能已關閉或暫停。泊車後查看設定和提示，如無法重新開啟，請安排檢查。"],
   ["车道辅助关闭（OFF）","请自行控制方向并留意车道线。驶离车道时系统可能不会提醒。","车道线之间的 OFF 表示车道偏离预警或转向辅助可能已关闭或暂停。停车后查看设置和提示，如无法重新开启，请安排检查。"],
   ["차로 보조 OFF","직접 핸들을 조작하며 차선을 살피세요. 차선을 넘어도 경고가 없을 수 있습니다.","차선 사이의 OFF는 차로 이탈 경고나 조향 보조가 꺼지거나 일시 중단됐다는 뜻일 수 있습니다. 주차 후 설정과 안내를 확인하고 다시 켜지지 않으면 점검받으세요."]
  ]},
  {id:"blind",colors:["amber"],aliases:"bsm system blindspot monitoring monitor side mirror detection blind spot car radar passing lane change 盲點 盲区 盲點監察 후측방 측후방 사각지대 사이드미러 옆차 깜빡임",copy:[
   ["Blind spot alert","Wait to change lanes. A light in the side mirror can mean a vehicle is beside you or approaching from behind. Check your mirrors and look over your shoulder.","Sensors watch areas beside and behind the car that can be hard to see in a mirror. Signalling toward a vehicle in that area may trigger a flash or chime. A dark indicator alone can’t tell you the lane is clear. If the display shows OFF or a fault, check the settings when parked and have any lasting fault inspected."],
   ["盲點警示","請暫緩轉線。側鏡指示燈亮起可能表示有車在旁或正從後方駛近。請查看倒後鏡並回頭確認盲點。","感應器會監察車身兩側及後方較難從鏡中看見的範圍。例如盲點內有車時，若你打開該側的指揮燈，系統可能會閃燈或發出提示聲。即使燈未亮，也要親自確認鄰線安全。若儀錶顯示 OFF 或故障，請泊車後查看設定，故障持續請檢修。"],
   ["盲区预警","请暂缓变道。外后视镜上的指示灯亮起，可能表示有车在旁边或正从后方驶近。请查看后视镜并转头确认盲区。","传感器会监测车辆两侧及后方在镜中不易看到的区域。例如盲区内有车，您打开该侧转向灯时，系统可能会闪灯或发出提示音。即使灯没亮，也要亲自确认相邻车道安全。若仪表显示 OFF 或故障，请停车后查看设置，故障持续请检修。"],
   ["사각지대 경고","차로 변경을 잠시 미루세요. 사이드미러에 불이 들어오면 옆에 다른 차가 있거나 뒤에서 접근 중일 수 있습니다. 거울을 확인하고 어깨 너머로 직접 살펴보세요.","센서가 거울로 보기 어려운 차량 옆과 뒤를 감시합니다. 그곳에 다른 차가 있을 때 해당 방향으로 방향지시등을 켜면 표시가 깜빡이거나 경고음이 울릴 수 있습니다. 표시가 꺼져 있어도 옆 차로가 비었다고 단정하지 마세요. OFF나 고장 메시지가 뜨면 주차한 뒤 설정을 확인하고 문제가 계속되면 점검받으세요."]
  ]},
  {id:"bsm-off",colors:["amber"],aliases:"system off disabled monitor blindspot BSM BSMOFF blind-spot Mazda i-ACTIVSENSE blind spot monitoring RCTA rear cross traffic alert two cars side radar mirror lane change deactivated 馬自達 马自达 萬事得 盲點 盲区 盲點監察 盲区监测 關閉 关闭 停用 倒車 倒车 마쓰다 마쯔다 사각지대 후측방 측후방 후방교차 꺼짐 해제",copy:[
   ["Blind spot monitor (BSM) OFF","Check your mirrors and look over your shoulder before changing lanes. Look both ways when backing out. You may get no warning of approaching traffic.","On some vehicles, switching off blind spot monitoring (BSM) also turns off rear cross traffic alert (RCTA). The system can also pause on its own. When parked, check the settings and messages. If OFF stays on with monitoring enabled, have it checked."],
   ["盲點監察關閉（BSM OFF）","轉線前請查看倒後鏡和側鏡，再回頭確認盲點。倒車時留意左右兩邊，系統可能不會提示有車駛近。","部分車款關閉盲點監察（BSM）時，也會關閉倒車橫向車流警示（RCTA）。系統亦可能自行暫停。泊車後查看設定和提示。若已開啟盲點監察，但 OFF 仍然長亮，請安排檢查。"],
   ["盲区监测关闭（BSM OFF）","变道前请查看后视镜并转头确认盲区。倒车时注意左右两侧，系统可能不会提示有车驶近。","部分车型关闭盲区监测（BSM）时，也会关闭倒车横向来车预警（RCTA）。系统也可能自行暂停。停车后查看设置和提示。若已开启盲区监测，但 OFF 仍然常亮，请安排检查。"],
   ["사각지대 감지 꺼짐(BSM OFF)","차로를 바꾸기 전에 거울을 보고 어깨 너머 사각지대를 확인하세요. 후진할 때도 좌우를 살피세요. 차가 다가와도 경고가 없을 수 있습니다.","일부 차량은 사각지대 감지(BSM)를 끄면 후방 교차 차량 경고(RCTA)도 꺼집니다. 시스템이 일시적으로 멈출 때도 있습니다. 주차 후 설정과 안내를 확인하세요. 감지 기능을 켰는데도 OFF가 계속 보이면 점검받으세요."]
  ]},
  {id:"blind-fault",colors:["amber"],aliases:"bsm unavailable warning malfunction system blindspot blind spot monitoring BSI BSD BCA side assist radar blocked sensor check fault disabled two cars mirror lane change 盲點監察 盲點偵測 盲区监测 盲區 盲区 故障 受阻 雷達 雷达 사각지대 후측방 측후방 감지 센서 가림 고장 점검 monitor",copy:[
   ["Blind spot monitoring unavailable","Check your mirrors and look over your shoulder before changing lanes. You may get no alert for a vehicle beside you.","A dashboard message about a blocked radar or a system fault is different from a light in the mirror. When parked, clear snow from the rear bumper corners. Have any persistent warning checked."],
   ["盲點監察暫停","轉線前請查看倒後鏡和側鏡，再回頭確認盲點。旁邊有車時，系統可能不會提示。","側鏡燈亮起可表示旁邊有車，儀錶則會提示雷達受阻或系統故障。泊車後清除後保險桿兩側的積雪。若警示持續，請安排檢查。"],
   ["盲区监测不可用","变道前请查看后视镜并转头确认盲区。旁边有车时，系统可能不会提示。","外后视镜上的灯亮起可能表示旁边有车，仪表则会提示雷达受阻或系统故障。停车后清除后保险杠两侧的积雪。若警告持续，请安排检查。"],
   ["사각지대 감지 불가","차로를 바꾸기 전에 거울을 보고 어깨 너머 사각지대를 확인하세요. 옆에 차가 있어도 경고가 없을 수 있습니다.","사이드미러의 불빛은 옆 차를 알릴 수 있지만 계기판에 뜬 레이더 가림이나 고장 안내는 시스템 상태를 알려 줍니다. 주차 후 뒤 범퍼 양쪽 모서리의 눈을 치우세요. 경고가 계속되면 점검받으세요."]
  ]},
  {id:"assist-fault",colors:["amber"],aliases:"activesense driver assistance safety systems warning malfunction fault disabled unavailable ADAS i-ACTIVSENSE iactivsense activsense car surrounded sensors radar camera risk avoidance support 駕駛輔助 驾驶辅助 安全系統 安全系统 雷達 雷达 故障 운전자 보조 안전 시스템 고장 센서 주행보조 i rings",copy:[
   ["Driver assistance warning","Check traffic around you and take control of steering and braking. Read the full message when safely parked.","One symbol can cover lane warnings, blind spot monitoring and other aids. It may flag a hazard or a system problem. Check which feature the display names and have persistent faults inspected."],
   ["駕駛輔助系統警示","留意四周車流，自行控制方向和煞車。安全泊車後查看完整提示。","行車線警示、盲點監察等功能可共用一個符號。燈號可能提示附近有危險，或系統出現問題。請查看儀錶指明哪項功能，故障持續則安排檢查。"],
   ["驾驶辅助系统警告","留意周围车流，自行控制方向和制动。安全停车后查看完整提示。","车道偏离预警、盲区监测等功能可能共用一个图标。该灯可能提示附近有危险，或系统出现问题。请查看仪表指出了哪项功能，故障持续请安排检查。"],
   ["운전자 보조 시스템 경고","주변 교통 상황을 살피고 직접 조향하고 제동하세요. 안전하게 주차한 뒤 안내 문구를 확인하세요.","하나의 표시로 차로 이탈이나 사각지대 등 여러 기능의 경고를 알릴 수 있습니다. 주변 위험이나 시스템 이상을 뜻할 수 있으니 어떤 기능의 경고인지 확인하고 고장이 계속되면 점검받으세요."]
  ]},
  {id:"sonar",colors:["amber","green"],aliases:"parking park sensor assist obstacle sonar proximity P waves radar beeping 泊車 停車 停车 倒車 倒车 雷達 雷达 주차센서 후방센서 전방센서 주차보조 장애물 초음파 물결 삐소리",copy:[
   ["Parking sensors","Stop if the beeps become continuous. Something may be very close. Check for people and obstacles all around the car before moving again.","Parking sensors estimate the distance to nearby objects, usually beeping faster as you get closer. They can miss narrow posts or low obstacles. A P with waves can simply mean the system is on, while OFF or a fault message can mean you’ll get no alerts. Once parked, check for dirt or snow on the sensors and arrange an inspection if the fault remains."],
   ["泊車感應器","提示音變成長鳴時請停車，車輛可能已非常接近障礙物。親自查看車輛四周有否行人或障礙物，確認安全後才移動。","泊車感應器會估算距離，越接近物件，提示音通常越密。幼柱或低矮障礙物可能無法被偵測。P 加聲波圖示可表示系統已啟用，若顯示 OFF 或故障，則可能沒有警示。泊好車後查看感應器有否污垢或積雪，故障持續請檢修。"],
   ["泊车雷达","提示音变成长鸣时请停车，车辆可能已非常接近障碍物。亲自检查车辆四周是否有行人或障碍物，确认安全后再移动。","泊车雷达会估算距离，越接近物体，提示音通常越密集。细柱或低矮障碍物可能无法被检测到。P 加声波图标可能表示系统已启用，若显示 OFF 或故障，则可能没有警告。停好车后查看传感器是否有污垢或积雪，故障持续请检修。"],
   ["주차 센서","경고음이 끊이지 않고 이어지면 멈추세요. 무언가가 아주 가까이 있을 수 있습니다. 다시 움직이기 전에 차 주변 사방에 사람이나 장애물이 없는지 확인하세요.","주차 센서는 주변 물체까지의 거리를 추정하며, 가까워질수록 보통 경고음 간격이 짧아집니다. 가느다란 기둥이나 낮은 장애물은 놓칠 수 있습니다. 물결 표시가 붙은 P는 단순히 기능이 켜져 있다는 뜻일 수 있습니다. OFF나 고장 메시지가 뜨면 경고가 울리지 않을 수 있습니다. 주차 후 센서에 눈이나 먼지가 묻었는지 확인하고 이상이 계속되면 점검을 예약하세요."]
  ]},
  {id:"cold",colors:["blue"],aliases:"cold coolant thermometer water waves temperature engine blue 水溫 水温 低溫 低温 冷車 冷车 냉각수 수온 온도계 물결 파란불 엔진저온 예열",copy:[
   ["Cold engine","A blue thermometer usually means the engine coolant is still cold. Drive gently and avoid hard acceleration as the engine warms up.","Coolant carries heat away from the engine. After an overnight stop the blue light may stay on for the first part of your drive, then go out as the coolant warms. If it stays blue after the engine has warmed up, have the temperature sensor and cooling system checked. A red temperature warning is urgent, so pull over safely and follow the display."],
   ["引擎低溫","藍色溫度計通常表示引擎冷卻液溫度仍低。請溫和駕駛，在引擎暖起來前避免急加速。","冷卻液負責帶走引擎產生的熱力。例如泊車過夜後，剛開車時藍燈可能仍亮着，待冷卻液升溫便會熄滅。若引擎已暖而藍燈仍亮，請檢查溫度感應器和冷卻系統。紅色高溫警示則須立即安全靠邊停車，按照儀錶指示處理。"],
   ["发动机低温","蓝色温度计通常表示发动机冷却液温度仍低。请平稳驾驶，在发动机升温前避免急加速。","冷却液负责带走发动机产生的热量。例如停车过夜后，刚开车时蓝灯可能还亮着，等冷却液升温后就会熄灭。若发动机已暖而蓝灯仍亮，请检查温度传感器和冷却系统。红色高温警告则需要立即安全靠边停车，按仪表提示处理。"],
   ["엔진 저온 표시등","파란 온도계는 보통 엔진 냉각수가 아직 차갑다는 뜻입니다. 엔진이 따뜻해질 때까지 부드럽게 운전하고 급가속을 피하세요.","냉각수는 엔진의 열을 식혀 줍니다. 밤새 주차한 뒤에는 주행 초기에 파란불이 켜져 있다가 냉각수가 따뜻해지면 꺼질 수 있습니다. 엔진이 충분히 따뜻해졌는데도 파란불이 남아 있으면 온도 센서와 냉각 계통을 점검받으세요. 빨간 온도 경고는 긴급한 상황이므로 안전하게 정차하고 계기판 지시를 따르세요."]
  ]},
  {id:"ice",colors:["amber","white","blue"],aliases:"frost cold warning snow road temperature triangle snowflake low flake ice icy slippery winter outside 雪花 結冰 结冰 低溫 低温 눈꽃 눈송이 눈 결정 얼음 빙판 결빙 도로결빙 미끄럼 저온",copy:[
   ["Possible icy roads","A snowflake can warn that roads may be icy. Slow down smoothly, increase your following distance and avoid sudden braking or sharp turns.","The alert uses outside air temperature, which can differ from the road surface temperature. A bridge can be icy while the road leading to it looks clear. Tires can lose grip and take longer to stop on ice. Watch for slippery patches even when the symbol is off."],
   ["路面可能結冰","雪花圖示可能提示路面結冰。請平穩減速，增加車距，避免急煞或突然轉向。","系統根據車外氣溫發出提示，路面溫度可能有所不同。例如通往橋面的道路看似正常，橋上卻可能已結冰。輪胎在冰面容易失去抓地力，煞停距離也會增加。即使圖示沒有亮起，也要留意濕滑路段。"],
   ["路面可能结冰","雪花图标可能提示路面结冰。请平稳减速，增大车距，避免急刹或突然转向。","系统根据车外气温发出提示，路面温度可能有所不同。例如通往桥面的道路看似正常，桥上却可能已经结冰。轮胎在冰面容易失去抓地力，刹停距离也会增加。即使图标没有亮起，也要留意湿滑路段。"],
   ["도로 결빙 주의","눈송이 표시는 도로가 얼어 있을 수 있다는 경고입니다. 부드럽게 감속하고 차간거리를 늘리세요. 급제동이나 급격한 방향 전환을 피하세요.","이 경고는 외부 기온을 기준으로 하며 실제 노면 온도와 다를 수 있습니다. 다리로 진입하는 길이 깨끗해 보여도 다리 위는 얼어 있을 수 있습니다. 빙판에서는 타이어가 쉽게 미끄러지고 제동 거리가 길어질 수 있습니다. 표시가 꺼져 있어도 미끄러운 구간을 주의하세요."]
  ]},
  {id:"wear",colors:["amber"],aliases:"brake pads wear VW Volkswagen BMW MINI Audi circle dotted dashed broken 煞車皮 迫力皮 刹车片 磨損 磨损 패드마모 브레이크패드 라이닝 마모센서 디스크",copy:[
   ["Brake pad wear","If braking changes or a red brake warning appears while driving, stop safely and get help. An amber pad warning means the pads may be thin. Arrange a prompt inspection.","Brake pads press against the rotors to slow the car. The warning can appear when one pad wears down to its sensor, and some systems monitor only selected wheels. An inspection checks how much material remains on each pad. Waiting until the lining wears through can damage the rotors and reduce braking performance."],
   ["煞車皮磨損","行駛中若煞車反應有異或紅色煞車警示亮起，請安全停車求助。黃色煞車皮警示表示煞車皮可能已變薄，請盡快安排檢查。","煞車皮壓向煞車碟，令車輛減速。只要一塊煞車皮磨至感應器位置，警示便可能亮起，而且有些系統只監察個別車輪。檢查可確認每塊煞車皮的剩餘厚度。若拖到摩擦材料耗盡，可能損傷煞車碟並影響煞車效能。"],
   ["刹车片磨损","行驶中若制动反应异常或红色制动警告灯亮起，请安全停车求助。黄色刹车片警告灯表示刹车片可能已变薄，请尽快安排检查。","刹车片压向刹车盘，让车辆减速。只要一块刹车片磨到传感器位置，就可能触发警告，而且有些系统只监测个别车轮。检查可确认每块刹车片的剩余厚度。若拖到摩擦材料耗尽，可能损伤刹车盘并影响制动性能。"],
   ["브레이크 패드 마모","주행 중 제동 느낌이 달라지거나 빨간 브레이크 경고등이 켜지면 안전하게 정차하고 도움을 요청하세요. 노란 패드 경고등은 패드가 얇아졌다는 뜻일 수 있습니다. 신속히 점검받으세요.","브레이크 패드가 디스크를 눌러 차를 감속시킵니다. 패드 하나만 센서 위치까지 닳아도 경고가 뜰 수 있고 일부 장치는 특정 바퀴만 감지합니다. 점검할 때는 각 패드에 마찰재가 얼마나 남았는지 확인합니다. 마찰재가 완전히 닳을 때까지 기다리면 디스크가 손상되고 제동력이 떨어질 수 있습니다."]
  ]},
  {id:"security",colors:["red","amber"],aliases:"security system anti theft immobilizer key transmitter wireless signal car lock padlock alarm immobiliser flashing blinking 防盜 防盗 鎖頭 车锁 도난방지 이모빌라이저 자물쇠 열쇠 보안 점멸 깜빡임",copy:[
   ["Security indicator","A slow blink while parked with the car off is often normal. If the car won’t start, it may not recognize the key. Check the dash message and try the spare key.","The immobilizer prevents the car from starting without a recognized key. A phone or another electronic device near the key can sometimes interfere with the signal. Move the key away from electronics and follow the manual’s backup start procedure. If the car still won’t start or the light appears while driving, get assistance because the next start may fail."],
   ["防盜指示燈","泊車熄匙後慢閃通常屬正常。若車輛無法啟動，可能是系統未能辨認車匙。請查看儀錶提示並試用後備車匙。","防盜系統會阻止未獲認可的車匙啟動車輛。例如車匙旁的手機或其他電子裝置，有時會干擾訊號。請將車匙移離電子裝置，並按車主手冊的後備方法啟動。若仍無法啟動，或行駛中亮起此燈，請聯絡維修中心，車輛下次可能無法啟動。"],
   ["防盗指示灯","停车熄火后慢闪通常属于正常现象。若车辆无法启动，可能是系统未能识别钥匙。请查看仪表提示并尝试使用备用钥匙。","防盗系统会阻止未经认可的钥匙启动车辆。例如钥匙旁的手机或其他电子设备有时会干扰信号。请将钥匙移离电子设备，并按车主手册中的备用方法启动。若仍无法启动，或行驶中亮起此灯，请联系维修人员，车辆下次可能无法启动。"],
   ["도난 방지 표시등","시동을 끄고 주차한 상태에서 천천히 깜빡이는 것은 대개 정상입니다. 시동이 걸리지 않으면 차량이 키를 인식하지 못했을 수 있습니다. 계기판 메시지를 확인하고 예비 키로 시도하세요.","이모빌라이저는 등록된 키가 없을 때 시동이 걸리지 않도록 합니다. 휴대전화나 다른 전자기기가 키 가까이에 있으면 신호를 방해할 수 있습니다. 키를 전자기기에서 떼어 놓고 사용설명서의 비상 시동 방법을 따르세요. 그래도 시동이 걸리지 않거나 주행 중 표시등이 켜지면 다음에 시동이 걸리지 않을 수 있으니 도움을 받으세요."]
  ]},
  {id:"hold",colors:["green","white"],aliases:"brake hold status auto h automatic autohold stopped 煞車保持 自動駐車 自动驻车 오토홀드 정차유지 브레이크홀드 자동정차",copy:[
   ["Auto Hold","Auto Hold is on. Keep your foot on the brake until the display confirms the car is being held.","Standby means the system is available. At a red light, the active HOLD indicator confirms the brakes are keeping the car still. Pressing the accelerator can release them. Before getting out, select Park if fitted, set the parking brake and switch the car off."],
   ["自動駐車","自動駐車功能已開啟。請繼續踩穩煞車，直至儀錶確認車輛已停定並由系統制動。","待命燈亮起只代表功能可用。等紅燈時，HOLD 制動指示燈亮起才表示系統正替你保持煞車。輕踩油門也可能解除制動。離車前請轉至 P 檔（如有）、拉好手掣並關閉車輛電源。"],
   ["自动驻车","自动驻车功能已开启。请踩稳刹车，直到仪表确认系统已保持制动。","待命灯亮起只代表功能可用。等红灯时，HOLD 制动指示灯亮起才表示系统正在保持刹车。轻踩油门也可能解除制动。离车前请挂入 P 挡（如有）、拉好手刹并关闭车辆电源。"],
   ["자동 정차 유지(오토 홀드)","오토 홀드 기능이 켜져 있습니다. 계기판에 정차 유지 중이라는 표시가 뜰 때까지 브레이크 페달을 계속 밟으세요.","대기 상태는 기능을 사용할 수 있다는 뜻입니다. 신호 대기 중 HOLD 작동 표시가 켜지면 브레이크가 차를 멈춘 상태로 유지하고 있는 것입니다. 가속 페달을 밟으면 브레이크가 풀릴 수 있습니다. 내리기 전에 주차 기어가 있으면 P에 놓고 주차 브레이크를 건 뒤 차량 전원을 끄세요."]
  ]},
  {id:"hold-fault",colors:["amber"],aliases:"auto hold brake automatic h autohold unavailable malfunction disabled fault A circle 自動駐車 自動煞車 保持 自动驻车 制动保持 故障 오토홀드 오토 홀드 자동정차 정차유지 고장",copy:[
   ["Auto Hold warning","Keep your foot firmly on the brake at stops. If the warning stays on, have the system checked.","Yellow AUTO HOLD can mean the car may roll when you lift your foot. On many cars, white means the feature is ready and green confirms the brakes are holding the car still."],
   ["自動駐車警示","停車等候時請持續踩穩煞車。如警示持續，請安排檢查。","黃色 AUTO HOLD 可表示自動駐車失效，放開煞車時車輛可能溜動。不少車款用白燈表示待命，綠燈表示系統正替你保持煞車。"],
   ["自动驻车警告","停车等候时请持续踩稳制动踏板。若警告持续，请安排检查。","黄色 AUTO HOLD 可能表示自动驻车失效，松开制动踏板时车辆可能溜动。许多车型用白灯表示待命，绿灯表示系统正在保持制动。"],
   ["오토 홀드 경고","정차 중에는 브레이크 페달을 계속 단단히 밟으세요. 경고가 계속되면 점검받으세요.","노란색 AUTO HOLD 표시가 켜지면 브레이크에서 발을 뗄 때 차가 움직일 수 있습니다. 많은 차종에서 흰색은 대기 상태, 녹색은 브레이크가 차를 멈춘 상태로 유지하고 있음을 뜻합니다."]
  ]},
  {id:"start",colors:["green","white","amber"],aliases:"auto start stop i istop crossed out diagonal slash idle engine a circle arrow restart 自動啟停 自动启停 怠速 오토스탑 오토스톱 스탑앤고 스톱앤고 공회전제한 재시동 원형 화살표 시동꺼짐 점멸 깜빡임",copy:[
   ["Auto stop-start","The engine may have paused to save fuel. Keep the brake pressed at a stop. The engine can restart on its own.","A green A in a circular arrow often means the engine has paused, for example at a red light. A crossed-out A can mean conditions prevent an automatic stop. If the indicator flashes or turns amber, follow the dash message. Set the parking brake and switch the vehicle off before leaving."],
   ["引擎自動啟停","引擎可能已暫停運轉以節省燃油。停車時請踩穩煞車，引擎可自行重啟。","等紅燈時，環形箭嘴內的綠色 A 通常表示引擎已暫停。A 上有斜線，可能表示目前未符合自動熄火的條件。若指示燈閃爍或轉為黃色，請按儀錶提示處理。離車前請拉好手掣並完全關閉車輛電源。"],
   ["发动机自动启停","发动机可能已暂停运转以节省燃油。停车时请踩稳刹车，发动机可以自行重启。","等红灯时，环形箭头内的绿色 A 通常表示发动机已暂停。A 上有斜线，可能表示目前不满足自动熄火的条件。若指示灯闪烁或变黄，请按仪表提示处理。离车前请拉好手刹并完全关闭车辆电源。"],
   ["자동 시동 꺼짐·재시동","연료를 아끼기 위해 엔진이 잠시 멈췄을 수 있습니다. 정차 중에는 브레이크 페달을 계속 밟으세요. 엔진이 저절로 다시 시동될 수 있습니다.","원형 화살표 안의 녹색 A는 신호 대기 등으로 엔진이 잠시 멈췄다는 뜻인 경우가 많습니다. A에 사선이 있으면 자동 정지 조건이 충족되지 않았을 수 있습니다. 표시등이 깜빡이거나 노란색으로 바뀌면 계기판 지시를 따르세요. 내리기 전에 주차 브레이크를 걸고 차량 전원을 끄세요."]
  ]},
  {id:"lamps",colors:["green"],aliases:"park lamp tail general lights on position parking lamps sidelights side markers marker exterior taillights clearance running two beams 小燈 示寬燈 尾燈 泊車燈 位置燈 小灯 示宽灯 示廓灯 尾灯 驻车灯 位置灯 미등 차폭등 주차등 후미등 외부조명",copy:[
   ["Parking or position lights","In poor visibility or after dark, check that your low beams and tail lights are on.","These small lights help other people see the car. They provide little light on the road ahead. The symbol can stay on when you switch on the headlights."],
   ["小燈或位置燈","光線不足或入夜後，請確認低燈及尾燈已開啟。","小燈有助其他人看見你的車，但照亮前路的能力有限。部分車款開啟頭燈後，這個符號仍會亮起。"],
   ["示宽灯或位置灯","能见度低或天黑后，请确认近光灯和尾灯已开启。","位置灯方便其他人看见你的车，但照亮前方道路的能力有限。部分车型开启前照灯后，这个图标仍会亮起。"],
   ["미등·차폭등","시야가 나쁘거나 날이 어두워지면 하향등과 후미등이 켜져 있는지 확인하세요.","미등은 다른 사람이 내 차를 볼 수 있게 해 줍니다. 앞길을 비추는 힘은 약합니다. 전조등을 켜도 이 표시가 계속 켜지는 차종이 있습니다."]
  ]},
  {id:"high",colors:["blue"],aliases:"high beam main brights headlight straight lines 遠光燈 高燈 远光灯 쌍라이트 하이빔 상향 전조등 헤드라이트 직선 파란불",copy:[
   ["High beams","High beams are on. Switch to low beams when approaching oncoming traffic or following another vehicle.","The blue lamp with straight lines shows the headlights are aimed farther down the road. This helps on a dark, empty stretch. The same light can dazzle an oncoming driver or shine into the mirrors of the car ahead."],
   ["高燈（遠光燈）","高燈已開啟。跟車或有車迎面駛來時，請轉用低燈。","藍色頭燈圖案旁的水平線表示光束照得較遠。在漆黑無人的路段，高燈讓你更早看清前方路面。遇到其他車輛時，高燈可能令對面司機眩目，或經前車的後視鏡反射到司機眼中。"],
   ["远光灯","远光灯已开启。跟车或有车迎面驶来时，请切换到近光灯。","蓝色车灯图标旁的水平线表示光束照得较远。在没有其他车辆的黑暗路段，远光灯让你更早看清前方路面。遇到其他车辆时，远光灯可能让对向司机感到刺眼，也可能通过前车的后视镜影响司机视线。"],
   ["상향등","상향등이 켜져 있습니다. 맞은편에서 차가 다가오거나 다른 차의 뒤를 따라갈 때는 하향등으로 바꾸세요.","곧은 빛줄기가 그려진 파란 표시는 전조등이 도로 먼 곳까지 비춘다는 뜻입니다. 어둡고 한적한 길에서 유용합니다. 다만 맞은편 운전자의 눈을 부시게 하거나 앞차의 거울에 빛이 반사될 수 있습니다."]
  ]},
  {id:"low",colors:["green"],aliases:"low beam headlights dipped headlight angled lines light 低燈 近光燈 近光灯 로우빔 전조등 헤드라이트 하향 사선",copy:[
   ["Low beams","The downward beams usually mean low beams are on. In dim light or rain, check that the tail lights are on too.","Low beams light the road ahead while limiting glare for other drivers. In daylight rain, an automatic switch may still leave the car on daytime running lights. On some cars that leaves the rear unlit, even with a bright dashboard."],
   ["低燈（近光燈）","向下的光線通常代表低燈已開啟。光線不足或下雨時，請確認尾燈也已亮起。","低燈照亮前方路面，同時減少對其他司機的眩光。日間下雨時，自動燈掣仍可能只開啟日間行車燈。部分車輛這時尾燈不會亮，即使儀錶板很光，後車也未必看得清你。"],
   ["近光灯","向下的光线通常表示近光灯已开启。光线不足或下雨时，请确认尾灯也已亮起。","近光灯照亮前方路面，同时减少对其他司机的眩光。白天下雨时，自动灯光系统仍可能只开启日间行车灯。部分车辆这时尾灯不会亮，即使仪表盘很亮，后车也未必看得清你。"],
   ["하향등","아래로 기울어진 빛줄기는 보통 하향등이 켜졌다는 뜻입니다. 어두울 때나 비가 올 때는 뒤쪽 미등도 켜졌는지 확인하세요.","하향등은 다른 운전자의 눈부심을 줄이면서 앞길을 비춥니다. 비가 오는 낮에는 조명 스위치가 자동으로 설정돼 있어도 주간주행등만 켜질 수 있습니다. 이런 경우 일부 차량에서는 계기판이 밝아도 뒤쪽 미등이 꺼져 있을 수 있습니다."]
  ]},
  {id:"auto-beam",colors:["green","white","blue"],aliases:"high beam automatic headlamp dimmer beams lights HBA AHB HBC AUTO assist A headlight headlights 自動高燈 远光 自动 远光灯 遠光燈 오토하이빔 자동상향등 하이빔보조 전조등 헤드라이트",copy:[
   ["Automatic high beams","Automatic high beams are enabled. Check the blue high-beam light and switch to low beams yourself if needed.","The A means the system can choose between high and low beams. A camera watches for headlights and tail lights, but a bend or hill can hide an approaching car. Switch early if you see glare so the other driver can see the road."],
   ["自動高燈","自動高燈功能已開啟。請查看藍色高燈指示燈，有需要時自行轉用低燈。","頭燈圖案內的 A 表示系統可自動切換高低燈。鏡頭會偵測其他車輛的頭燈及尾燈，但彎位或坡頂可能遮擋迎面而來的車輛。若發現燈光可能令對方眩目，請及早轉用低燈。"],
   ["自动远光灯","自动远光功能已开启。请查看蓝色远光指示灯，必要时手动切换到近光灯。","车灯图标内的 A 表示系统可自动切换远近光灯。摄像头会检测其他车辆的前灯和尾灯，但弯道或坡顶可能挡住迎面驶来的车辆。若发现灯光可能影响对方视线，请及早切换到近光灯。"],
   ["자동 상향등","자동 상향등 기능이 켜져 있습니다. 파란 상향등 표시를 확인하고 필요하면 직접 하향등으로 바꾸세요.","A는 차량이 상향등과 하향등을 자동으로 전환할 수 있다는 뜻입니다. 카메라가 전조등과 미등을 감지하지만 커브나 언덕에 가려 다가오는 차를 놓칠 수 있습니다. 빛이 눈부시게 느껴지면 상대 운전자도 앞길을 볼 수 있도록 미리 하향등으로 바꾸세요."]
  ]},
  {id:"afs",colors:["amber"],aliases:"adaptive front lighting system active cornering light malfunction AFS AFLS AFL OFF swiveling headlamps headlights beam leveling levelling bending turn disabled fault flashing 主動轉向頭燈 自適應 頭燈 隨動 轉彎 自适应 前照灯 随动 转向 弯道 故障 關閉 关闭 어댑티브 헤드램프 전조등 조향 연동 코너링 램프 고장 꺼짐",copy:[
   ["Adaptive headlights","Check that your low beams light the road properly. Pull over safely if you can’t see well enough or the beams dazzle other drivers.","Some headlights turn with the steering wheel. A steady AFS OFF can mean this feature is switched off. Check the setting when parked. Have a flashing light or fault message checked."],
   ["主動轉向頭燈","確認低燈能正常照亮前路。若看不清路面或燈光令其他駕駛者眩目，請安全靠邊停車。","部分頭燈會隨軚盤轉動方向調節光束。AFS OFF 長亮可表示此功能已關閉。泊車後請查看設定。若燈號閃爍或顯示故障訊息，請安排檢查。"],
   ["自适应前照灯","确认近光灯能正常照亮前路。若看不清道路或灯光令其他驾驶员眩目，请安全靠边停车。","部分前照灯会随方向盘转动调整光束方向。AFS OFF 常亮可能表示此功能已关闭。停车后请查看设置。若灯光闪烁或显示故障信息，请安排检查。"],
   ["어댑티브 전조등","하향등이 앞길을 제대로 비추는지 확인하세요. 시야가 부족하거나 다른 운전자가 눈부실 정도로 빛이 비치면 안전하게 정차하세요.","일부 전조등은 핸들을 돌리는 방향에 맞춰 빛의 방향도 바뀝니다. AFS OFF가 계속 켜지면 기능이 꺼져 있을 수 있습니다. 주차 후 설정을 확인하고 표시가 깜빡이거나 고장 안내가 뜨면 점검받으세요."]
  ]},
  {id:"auto-fault",colors:["amber"],aliases:"automatic auto high beams headlights headlamp dimmer assist HBA AHB HBC sensor camera blocked fault malfunction unavailable disabled A 自動高燈 自動遠光燈 自動調光 自动远光灯 自动调光 故障 自動大燈 자동상향등 하이빔 보조 고장 카메라 가림 headlight",copy:[
   ["Automatic high beam warning","Switch between high and low beams manually. Use low beams when approaching or following another vehicle.","A yellow headlamp with an A can mean the camera’s view is blocked or the system has a fault. When parked, check the windshield near the camera. Have a persistent warning inspected."],
   ["自動高燈警示","請自行切換高低燈。遇上迎面來車或跟隨其他車輛時，請使用低燈。","帶 A 字的黃色頭燈符號可表示鏡頭視線受阻或系統出現故障。泊車後查看鏡頭附近的前擋風玻璃。若警示持續，請安排檢查。"],
   ["自动远光灯警告","请手动切换远近光灯。遇到对向来车或跟随其他车辆时，请使用近光灯。","带 A 字母的黄色前照灯图标可能表示摄像头视线受阻或系统出现故障。停车后检查摄像头附近的前挡风玻璃。若警告持续，请安排检查。"],
   ["자동 상향등 경고","상향등과 하향등을 직접 전환하세요. 맞은편에서 차가 오거나 앞차를 따라갈 때는 하향등을 사용하세요.","A가 있는 노란색 전조등 표시는 카메라 시야가 가려졌거나 시스템에 이상이 생겼다는 뜻일 수 있습니다. 주차 후 카메라 주변 앞유리를 확인하고 경고가 계속되면 점검받으세요."]
  ]},
  {id:"fog",colors:["green"],aliases:"front fog lamp headlights wavy lines 前霧燈 前雾灯 전방안개등 앞안개등 안개등 전방 물결 왼쪽",copy:[
   ["Front fog lights","Front fog lights are on. In thick fog, slow down and use low beams. Switch off the fog lights when visibility improves.","The green symbol usually points left through a wavy line. Front fog lights spread light across the road close to the car, helping you see the edge of your lane. High beams can reflect off the fog and make the road harder to see."],
   ["前霧燈","前霧燈已開啟。濃霧中請減速並使用低燈，視野改善後關掉霧燈。","綠色圖案中的光線通常向左，穿過一道波浪線。前霧燈把光線散射到車前近處的路面，方便你看清行車線邊緣。高燈的光線反而可能被濃霧反射，令前方更難看清。"],
   ["前雾灯","前雾灯已开启。浓雾中请减速并使用近光灯，能见度改善后关闭雾灯。","绿色图标中的光线通常朝左，穿过一道波浪线。前雾灯照亮车前近处较宽的路面，方便你看清车道边缘。远光灯的光线反而可能被浓雾反射，让前方更难看清。"],
   ["앞 안개등","앞 안개등이 켜져 있습니다. 안개가 짙을 때는 감속하고 하향등을 사용하세요. 시야가 좋아지면 안개등을 끄세요.","녹색 표시의 빛줄기가 보통 물결선을 가로질러 왼쪽을 향합니다. 앞 안개등은 차에 가까운 노면을 넓게 비춰 차로 가장자리를 볼 수 있게 해 줍니다. 상향등은 안개에 반사돼 오히려 앞길이 잘 안 보일 수 있습니다."]
  ]},
  {id:"rear-fog",colors:["amber"],aliases:"rear fog lamp wavy lines back 後霧燈 后雾灯 후방안개등 뒤안개등 안개등 후방 물결 오른쪽",copy:[
   ["Rear fog light","The rear fog light is on. Use it only in very poor visibility and switch it off as soon as conditions improve.","The amber symbol usually points right through a wavy line. This bright red rear lamp helps a driver approaching from behind spot your car in dense fog. In clearer conditions it can dazzle that driver and make your brake lights harder to pick out."],
   ["後霧燈","後霧燈已開啟。只在能見度極低時使用，視野改善後請立即關掉。","黃色圖案中的光線通常向右，穿過一道波浪線。後霧燈發出強烈紅光，讓後方駛近的司機在濃霧中更早看見你的車。天氣好轉後，這道強光可能令後車司機眩目，也較難分辨你何時亮起煞車燈。"],
   ["后雾灯","后雾灯已开启。仅在能见度极低时使用，视野改善后请立即关闭。","黄色图标中的光线通常朝右，穿过一道波浪线。后雾灯发出强烈红光，让后方驶近的司机在浓雾中更早看见你的车。天气好转后，这道强光可能让后车司机感到刺眼，也更难分辨你的刹车灯何时亮起。"],
   ["뒤 안개등","뒤 안개등이 켜져 있습니다. 시야가 매우 나쁠 때만 사용하고 상황이 나아지면 즉시 끄세요.","노란 표시의 빛줄기가 보통 물결선을 가로질러 오른쪽을 향합니다. 짙은 안개 속에서 뒤따라오는 운전자가 내 차를 볼 수 있게 해 주는 밝은 빨간색 등입니다. 시야가 좋을 때는 뒤차 운전자의 눈을 부시게 하고 브레이크등을 구분하기 어렵게 할 수 있습니다."]
  ]},
  {id:"signals",colors:["green"],aliases:"arrows turn signal indicator hazards indicators signals blinkers flashing four ways 指揮燈 死火燈 轉向燈 转向灯 双闪 깜빡이 깜박이 비상깜빡이 비상등 화살표 방향지시등 점멸 깜빡임",copy:[
   ["Turn signals & hazards","One arrow means a turn signal is on. Both usually mean hazards. If one side flashes unusually fast, park safely and check the lamps.","The arrows show which signal you’ve selected. A rapid blink can mean a front or rear signal bulb has failed. Even when you see the arrow inside, the driver behind may have no warning that you’re about to turn. Have a faulty signal repaired promptly."],
   ["指揮燈及危險警告燈","單邊箭嘴閃爍表示指揮燈已開，兩邊同時閃通常表示危險警告燈已開。若單邊閃得特別快，請安全停車檢查車燈。","箭嘴顯示你選了哪一邊的轉向訊號。快速閃爍可能代表前方或後方的指揮燈燈泡已燒壞。即使車內箭嘴仍在閃，後車司機也可能看不到你準備轉彎的訊號。若車燈故障，請盡快維修。"],
   ["转向灯和双闪灯","单侧箭头闪烁表示转向灯已开启，两侧同时闪通常表示双闪已开启。若单侧闪得特别快，请安全停车检查车灯。","箭头显示你选择了哪一侧的转向信号。快速闪烁可能说明前方或后方的转向灯灯泡已损坏。即使车内箭头仍在闪，后车司机也可能看不到你准备转弯的信号。若车灯故障，请尽快维修。"],
   ["방향지시등·비상등","화살표가 하나만 켜지면 방향지시등이, 양쪽이 함께 켜지면 보통 비상등이 작동 중입니다. 한쪽이 유난히 빠르게 깜빡이면 안전하게 주차하고 등을 확인하세요.","화살표는 운전자가 켠 방향지시등의 방향을 나타냅니다. 빠르게 깜빡이면 앞이나 뒤의 방향지시등 전구가 나갔을 수 있습니다. 계기판에 화살표가 보여도 뒤차 운전자는 내가 방향을 바꾸려는 것을 모를 수 있습니다. 이상이 있는 방향지시등은 신속히 수리하세요."]
  ]},
  {id:"cruise",colors:["green","white"],aliases:"cruise set main speed control Mazda standby dashes km/h conventional regular standard resume cancel speedometer dial needle 定速 恆速 恒速 巡航 車速 车速 정속주행 크루즈컨트롤 속도계 정속주행장치",copy:[
   ["Cruise control","A white dial usually means cruise is ready. Green usually means a speed is set. Check the speed shown and stay ready to brake.","Regular cruise holds the speed you choose. If the car ahead slows, you need to slow down yourself. Pressing the brake usually puts cruise on standby. Before using RES, check the saved speed because the car may speed up to reach it."],
   ["定速巡航","白色錶盤通常表示待命，綠色通常表示已設定車速。請留意顯示的車速，隨時準備煞車。","一般定速巡航會維持你設定的車速。前車減速時，你要自行減速。踩煞車通常會令巡航返回待命狀態。按 RES 恢復巡航前，先看清楚之前設定的車速，因為車輛可能會加速至該速度。"],
   ["定速巡航","白色表盘通常表示待命，绿色通常表示已设定车速。请留意显示的车速，随时准备刹车。","普通定速巡航会维持你设定的车速。前车减速时，你要自行减速。踩刹车通常会让巡航回到待命状态。按 RES 恢复巡航前，先看清之前设定的车速，因为车辆可能会加速到那个速度。"],
   ["크루즈 컨트롤","흰색 속도계는 보통 대기 상태를, 녹색은 속도가 설정됐음을 뜻합니다. 표시된 속도를 확인하고 언제든 브레이크를 밟을 수 있도록 준비하세요.","일반 크루즈 컨트롤은 설정한 속도를 유지합니다. 앞차가 감속하면 운전자가 직접 속도를 줄여야 합니다. 브레이크를 밟으면 보통 대기 상태로 바뀝니다. RES를 누르면 저장된 속도까지 가속할 수 있으니 먼저 설정 속도를 확인하세요."]
  ]},
  {id:"adaptive",colors:["green","white"],aliases:"advanced active cruise control adaptive radar intelligent smart dynamic speedometer car ACC MRCC ICC DRCC SCC ProPILOT CTS following vehicle headway set speed distance 跟車 跟车 主動 主动 雷達 雷达 智慧 智能 自適應 自适应 巡航 스마트크루즈 어댑티브크루즈 레이더크루즈 차간거리 속도계 앞차 추종",copy:[
   ["Adaptive cruise control","White often means standby. Green usually means the cruise speed is set. Look for a separate car symbol to see if the system detects a vehicle ahead.","Adaptive cruise can slow down behind a vehicle it detects. When the lane clears, your car may speed back up to the speed you set. A car cutting in or rounding a bend can be hard to detect. Watch traffic and brake whenever needed. Steering assist has its own symbol."],
   ["主動式巡航控制","白色通常表示待命，綠色通常表示已設定巡航車速。另看前車圖示，確認系統有否偵測到前方車輛。","系統偵測到前車時可跟隨減速。前方暢通後，你的車可能會加速至原先設定的車速。遇到車輛突然切入或轉彎時，系統可能無法及時偵測。請留意路況，必要時自行煞車。轉向輔助另有圖示。"],
   ["自适应巡航控制","白色通常表示待命，绿色通常表示已设定巡航车速。另看前车图标，确认系统是否检测到前方车辆。","系统检测到前车时可以跟随减速。前方畅通后，你的车可能会加速到原先设定的车速。遇到车辆突然切入或转弯时，系统可能无法及时检测。请留意路况，必要时自行刹车。转向辅助另有图标。"],
   ["어댑티브 크루즈 컨트롤","흰색은 대개 대기 상태를, 녹색은 주행 속도가 설정됐음을 뜻합니다. 앞차를 감지했는지는 별도의 자동차 모양 표시를 확인하세요.","어댑티브 크루즈 컨트롤은 앞차를 감지하면 속도를 줄일 수 있습니다. 앞차가 사라지면 설정 속도까지 다시 가속할 수 있습니다. 끼어드는 차나 커브를 도는 차는 감지가 어려울 수 있습니다. 교통 상황을 살피고 필요할 때마다 직접 브레이크를 밟으세요. 조향 보조는 별도 표시로 안내됩니다."]
  ]},
  {id:"acc-off",colors:["white","amber"],aliases:"active advanced adaptive cruise control off ACC radar intelligent cancelled canceled inactive MRCC DRCC smart 跟車 跟车 巡航 關閉 关闭 定速 스마트 크루즈 해제 꺼짐",copy:[
   ["Adaptive cruise OFF","Control your speed and distance yourself. Watch the vehicle ahead and brake as needed.","ACC OFF means the car has stopped controlling the gap ahead. You or the vehicle may have cancelled it. Check the display before resuming, since the car may return to a previously set speed."],
   ["主動巡航關閉（OFF）","請自行控制車速及車距。留意前車，按需要煞車。","ACC OFF 表示車輛已停止自動保持車距，可能是駕駛者或系統取消了巡航。恢復前先查看儀錶，車輛可能回到之前設定的速度。"],
   ["自适应巡航关闭（OFF）","请自行控制车速和车距。留意前车，按需刹车。","ACC OFF 表示车辆已停止自动保持车距，可能是驾驶员或系统取消了巡航。恢复前请先查看仪表，车辆可能回到之前设定的速度。"],
   ["어댑티브 크루즈 OFF","속도와 차간거리를 직접 조절하세요. 앞차를 살피고 필요하면 브레이크를 밟으세요.","ACC OFF는 차가 앞차와의 거리를 더 이상 조절하지 않는다는 뜻입니다. 운전자나 시스템이 기능을 해제했을 수 있습니다. 재개하면 이전 속도로 돌아갈 수 있으니 표시를 확인하세요."]
  ]},
  {id:"acc-fault",colors:["amber"],aliases:"adaptive radar active intelligent dynamic smart cruise control ACC MRCC DRCC SCC ICC speedometer car distance warning disabled unavailable malfunction fault blocked sensor camera 主動式巡航 自適應巡航 自适应巡航 跟車 跟车 雷達 雷达 故障 어댑티브크루즈 스마트크루즈 속도계 레이더 차간거리 고장 가림 or advanced",copy:[
   ["Adaptive cruise unavailable","Control your speed and following distance yourself. Be ready to brake if the vehicle ahead slows.","Rain, snow or a blocked sensor can interrupt adaptive cruise. Once parked, check the display for a blocked camera or radar. Follow the manual’s cleaning instructions and have a lasting fault checked."],
   ["主動式巡航暫停","自行控制車速及車距。若前車減速，請準備隨時煞車。","雨雪或感應器受阻可令主動式巡航暫停。泊車後查看儀錶有否提示鏡頭或雷達受阻。按車主手冊指示清潔，故障持續則安排檢查。"],
   ["自适应巡航不可用","自行控制车速和车距。若前车减速，请准备随时刹车。","雨雪或传感器受阻可能使自适应巡航暂停。停车后查看仪表是否提示摄像头或雷达受阻。按照车主手册的指示清洁，故障持续请安排检查。"],
   ["어댑티브 크루즈 사용 불가","속도와 차간거리를 직접 조절하세요. 앞차가 감속하면 바로 제동할 수 있도록 준비하세요.","비나 눈이 오거나 센서가 가려지면 어댑티브 크루즈가 중단될 수 있습니다. 주차 후 카메라나 레이더 가림 안내를 확인하세요. 설명서에 따라 청소하고 고장이 계속되면 점검받으세요."]
  ]},
  {id:"limiter",colors:["white","green","amber"],aliases:"automatic active speed limiter A LIM limit speedometer ASL ISL adjustable intelligent limitation fault 速度限制 限速 車速 车速 속도제한 제한속도 리미터 malfunction",copy:[
   ["Speed limiter (LIM)","Check the selected limit and control your speed. Be ready to brake downhill. If the limiter reports a fault, control speed yourself and arrange service.","LIM sets an upper speed target. You still use the accelerator. White often means standby and green means active. A slope can push the vehicle past the set speed."],
   ["車速限制器（LIM）","確認設定的限速並自行控制車速，下坡時準備煞車。如顯示故障，請自行控制車速並安排檢查。","LIM 用來設定車速上限，仍需自行踏油門。白色通常表示待命，綠色表示正在運作。下坡時車速仍可能超過設定值。"],
   ["限速器（LIM）","确认设定的限速并自行控制车速，下坡时准备刹车。如提示故障，请自行控制车速并安排检查。","LIM 用来设置车速上限，仍需自行踩油门。白色通常表示待命，绿色表示正在运行。下坡时车速仍可能超过设定值。"],
   ["속도 제한 장치(LIM)","설정한 제한 속도를 확인하고 직접 속도를 조절하세요. 내리막에서는 제동할 준비를 하세요. 고장 안내가 뜨면 직접 속도를 조절하고 점검받으세요.","LIM은 속도의 상한을 설정합니다. 가속 페달은 직접 조작합니다. 보통 흰색은 대기, 녹색은 작동을 뜻합니다. 내리막에서는 설정 속도를 넘을 수 있습니다."]
  ]},
  {id:"distance",colors:["green","white"],aliases:"following distance setting gap spacing interval headway time control adaptive cruise intelligent radar ACC ICC MRCC DRCC car ahead horizontal lines bars stripes dots tailgating 車距 车距 跟車 跟车 距離 距离 設定 设置 橫線 横线 格數 格数 巡航 차간거리 안전거리 거리조절 앞차 막대 간격 크루즈",copy:[
   ["Following distance","The bars under the car show the gap you selected. More bars usually mean more space. Always leave enough room to stop.","The bars show a target. They don’t measure the space in front of you. The same setting can leave more metres at higher speeds. On some displays, white means adaptive cruise is waiting and green means it’s active. The bars can stay visible even when no car is detected ahead."],
   ["跟車距離設定","車形下方的橫線代表你選擇的跟車距離。格數越多，通常預留的空間越大。請隨時預留足夠的煞車距離。","橫線顯示設定值，實際車距要靠你留意。相同設定下，車速越高，預留的距離通常越長。部分車款以白色表示巡航待命，綠色表示正在運作。即使系統沒有偵測到前車，橫線仍可能顯示。"],
   ["跟车距离设置","车形下方的横线代表你选择的跟车距离。格数越多，通常预留的空间越大。请随时留出足够的刹车距离。","横线显示设定值，实际车距要靠你留意。相同设置下，车速越高，预留的距离通常越长。部分车型以白色表示巡航待命，绿色表示正在运行。即使系统没有检测到前车，横线仍可能显示。"],
   ["차간거리 설정","자동차 아래의 막대는 설정한 차간거리를 나타냅니다. 보통 막대 수가 많을수록 간격이 멀어집니다. 항상 안전하게 멈출 수 있는 거리를 확보하세요.","막대는 목표 간격을 나타내며 실제 앞차와의 거리를 측정한 값은 아닙니다. 같은 설정에서도 속도가 빠를수록 실제 거리는 더 길어질 수 있습니다. 일부 계기판에서는 흰색이 어댑티브 크루즈 대기 중, 녹색이 작동 중을 뜻합니다. 앞차가 감지되지 않아도 막대는 계속 보일 수 있습니다."]
  ]},
  {id:"steering",colors:["green","white"],aliases:"wheel steering assist lane centering centring keeping intelligent cruise control adaptive hands driving pilot highway HDA LKAS LKA ACC MRCC LTA ICC CTS ProPILOT traffic jam 方向盤 方向盘 轉向 转向 輔助 辅助 車道 车道 居中 置中 巡航 智能 핸들 운전대 스티어링휠 조향보조 차로중앙 차로유지 차선유지",copy:[
   ["Steering assist","A white or grey steering wheel often means the system is waiting. Green usually means it’s helping you steer. Keep both hands on the wheel and watch the road.","This feature can help keep you near the middle of your lane. Faded lines or tight bends can interrupt it while cruise control still holds your speed. If the wheel turns white or disappears, steer on your own. A wheel with an exclamation mark is a separate power steering warning."],
   ["轉向輔助","白色或灰色方向盤通常表示待命，綠色表示系統正在輔助轉向。請雙手握緊方向盤，專心看路。","系統可協助車輛靠近行車線中央。路面標線模糊或遇上急彎時，轉向輔助可能暫停，巡航卻仍在控制車速。方向盤圖示轉白或消失時，請自行控制方向。方向盤旁有驚嘆號則是另一個動力轉向警告。"],
   ["转向辅助","白色或灰色方向盘通常表示待命，绿色表示系统正在辅助转向。请双手握好方向盘，专心看路。","系统可以帮助车辆保持在车道中央附近。路面标线模糊或遇到急弯时，转向辅助可能暂停，巡航却仍在控制车速。方向盘图标变白或消失时，请自行控制方向。方向盘旁有感叹号则是另一个动力转向警告。"],
   ["조향 보조","흰색이나 회색 운전대는 보통 대기 상태를, 녹색은 조향을 돕는 중임을 뜻합니다. 양손으로 운전대를 잡고 도로를 주시하세요.","차로 중앙 부근을 유지하도록 돕는 기능입니다. 차선이 흐리거나 커브가 급하면 크루즈 컨트롤이 속도를 유지하는 중에도 조향 보조가 중단될 수 있습니다. 운전대 표시가 흰색으로 바뀌거나 사라지면 직접 조향하세요. 느낌표가 붙은 운전대는 별도의 파워 스티어링 경고입니다."]
  ]},
  {id:"tow",colors:["green","amber","white"],aliases:"TOW HAUL TOWHAUL towing trailer hitch mode load truck downhill engine braking 拖車 牽引 載重 拖车 牵引 载重 견인 트레일러 토우홀 적재 견인모드",copy:[
   ["Tow/Haul mode","If you selected this mode for a trailer or heavy load, expect the engine to rev higher. Check your manual before using it on slippery roads.","Tow/Haul can hold a lower gear longer to reduce repeated shifting. Going downhill, it may shift down to help control speed. Keep using the brakes as needed."],
   ["拖車及載重模式","若因拖車或載重而選用此模式，引擎轉速較高屬正常現象。在濕滑路面使用前請先查閱車主手冊。","拖車及載重模式會讓波箱較長時間維持低檔，減少反覆轉檔。落斜時波箱可能自動降檔，協助控制車速。請按需要踩煞車。"],
   ["拖车及载重模式","若因拖车或载重而选择此模式，发动机转速较高属于正常现象。在湿滑路面使用前请先查阅车主手册。","拖车及载重模式会让变速箱较长时间保持低挡，减少反复换挡。下坡时变速箱可能自动降挡，帮助控制车速。请按需踩刹车。"],
   ["견인 및 적재 모드","트레일러를 끌거나 무거운 짐을 실어 이 모드를 선택하면 엔진 회전수가 평소보다 높아질 수 있습니다. 미끄러운 길에서는 사용 전에 설명서를 확인하세요.","낮은 기어를 오래 유지해 잦은 변속을 줄여 줍니다. 내리막에서는 속도 조절을 돕기 위해 저단으로 바뀔 수 있습니다. 필요할 때는 브레이크를 밟으세요."]
  ]},
  {id:"snow",colors:["green","white","amber"],aliases:"SNOW winter drive mode snowflake flake slippery ice traction 雪地模式 雪花 冬季模式 冰雪 스노우모드 스노 모드 눈길 눈송이 겨울",copy:[
   ["Snow mode","Drive slowly, leave extra space and steer, accelerate and brake gently. Snow mode can still allow the wheels to slip.","SNOW shows a selected driving mode. It can soften power delivery and adjust shifting to help the tires grip. A snowflake by the outside temperature can be a separate ice warning."],
   ["雪地模式","請慢駛，增加車距，轉向、加速和煞車時動作要輕柔。即使已選用雪地模式，車輪仍可能打滑。","SNOW 表示已選用雪地模式。系統可令動力輸出較柔和，並調整轉檔時機，幫助輪胎抓地。室外溫度旁的雪花符號則可能是路面結冰警示。"],
   ["雪地模式","请减速慢行，增大车距，转向、加速和刹车时动作要轻柔。即使已选择雪地模式，车轮仍可能打滑。","SNOW 表示已选择雪地模式。系统可让动力输出更平缓，并调整换挡时机，帮助轮胎抓地。车外温度旁的雪花图标则可能是路面结冰警告。"],
   ["눈길 모드","천천히 운전하고 차간거리를 늘리세요. 눈길 모드에서도 미끄러질 수 있으니 조향과 가속, 제동을 부드럽게 하세요.","SNOW는 눈길 주행 모드가 선택됐다는 뜻입니다. 구동력을 부드럽게 전달하고 변속 시점을 조절해 접지력을 유지하도록 돕습니다. 외기 온도 옆 눈송이는 별도의 결빙 주의 표시일 수 있습니다."]
  ]},
  {id:"sport",colors:["green","amber","white"],aliases:"power and sport mode indicator S PWR flag SPORT+ sports drive selection racing checkered chequered gear 運動模式 動力模式 運動檔 旗 运动模式 动力模式 运动挡 스포츠모드 파워모드 주행모드 깃발",copy:[
   ["Sport or Power mode","The car may respond more quickly to the accelerator. Use a light touch and select Normal if you prefer a gentler response.","Sport or Power mode can change how the accelerator responds. Some transmissions also hold lower gears longer, so engine speed and fuel use may rise."],
   ["運動或動力模式","油門反應可能比平常快，請輕踩油門。若想反應柔和一點，可選用一般模式。","運動或動力模式會改變油門反應。部分波箱亦會較長時間維持低檔，令引擎轉速及耗油量上升。"],
   ["运动或动力模式","油门反应可能比平时快，请轻踩油门。若希望反应更平缓，可选择普通模式。","运动或动力模式会改变油门反应。部分变速箱还会较长时间保持低挡，发动机转速和油耗可能上升。"],
   ["스포츠 또는 파워 모드","가속 페달을 살짝 밟아도 차가 빠르게 반응할 수 있습니다. 부드러운 반응을 원하면 일반 모드를 선택하세요.","스포츠나 파워 모드는 가속 페달 반응을 바꿉니다. 일부 차량은 낮은 기어를 더 오래 유지하므로 엔진 회전수와 연료 소비량이 늘 수 있습니다."]
  ]},
  {id:"eco",colors:["green","white"],aliases:"ECO MODE ECO+ ECON economy economic efficiency efficient green leaf pump petrol gas fuel saving drive 節能模式 省油 經濟 節油 葉子 节能模式 经济 节油 叶子 에코모드 경제운전 연비 절약 나뭇잎 연료",copy:[
   ["Eco mode","A softer accelerator response can be normal in Eco mode. Select Normal if you want the usual pedal response.","Eco mode can adjust acceleration and cabin heating or cooling to save energy. On some vehicles, a separate ECO light comes on when you’re driving efficiently."],
   ["節能模式","節能模式下，油門反應較柔和屬正常現象。若想回復平常的油門反應，可選用一般模式。","節能模式可調整加速反應及車廂冷暖氣，減少能源消耗。部分車款另設 ECO 燈，在駕駛方式較省油時亮起。"],
   ["节能模式","节能模式下，油门反应较平缓属于正常现象。若想恢复平时的油门反应，可选择普通模式。","节能模式可调节加速反应和车内冷暖空调，减少能源消耗。部分车型另设 ECO 灯，在驾驶方式较省油时亮起。"],
   ["에코 모드","에코 모드에서는 가속 페달 반응이 부드러워질 수 있습니다. 평소와 같은 반응을 원하면 일반 모드를 선택하세요.","에코 모드는 가속 반응과 실내 냉난방을 조절해 에너지를 아낍니다. 일부 차량은 연료를 효율적으로 쓰며 운전할 때 별도의 ECO 표시가 켜집니다."]
  ]},
  {id:"custom",colors:["green","white"],aliases:"CUSTOM individual personalized personalised user driver profile MY DRIVE MODE configurable 自訂模式 個人化 駕駛模式 自定义模式 个性化 驾驶模式 커스텀 모드 사용자 설정 맞춤 주행모드 개별",copy:[
   ["Custom drive mode","The car is using saved driving preferences. Review those settings when parked if the steering or accelerator feels unfamiliar.","Custom mode can combine different settings for the steering, engine and transmission. For example, the steering may feel firmer while gear changes stay smooth."],
   ["自訂駕駛模式","車輛正使用已儲存的駕駛設定。若轉向或油門反應和平常不同，請泊車後查看設定。","自訂模式可組合不同的轉向、引擎和波箱設定。例如，方向盤轉動時可能較重，但轉檔仍然平順。"],
   ["自定义驾驶模式","车辆正在使用已保存的驾驶设置。若转向或油门反应和平时不同，请停车后查看设置。","自定义模式可组合不同的转向、发动机和变速箱设置。例如，方向盘转动时可能较重，但换挡仍然平顺。"],
   ["맞춤 주행 모드","저장해 둔 주행 설정이 적용됩니다. 조향이나 가속 반응이 낯설면 주차한 뒤 설정을 확인하세요.","맞춤 모드에서는 조향과 엔진, 변속기 설정을 따로 선택해 조합할 수 있습니다. 예를 들어 운전대는 묵직하게, 변속은 부드럽게 설정할 수 있습니다."]
  ]},
  {id:"ev-mode",colors:["green","white"],aliases:"EV MODE electric vehicle only drive hybrid plug in PHEV HEV battery motor 混能 油電 純電模式 電動模式 混动 油电 纯电模式 电动模式 전기모드 전기차 전기 주행 하이브리드 모터",copy:[
   ["EV mode on a hybrid","Watch for pedestrians and cyclists. The vehicle can move quietly, and the engine can start automatically.","EV mode uses the electric motor when conditions allow. Low battery charge or strong acceleration can bring the engine back on. READY tells you the vehicle can move even when the engine is silent."],
   ["混能車純電模式","請留意行人和單車。車輛可靜靜起步，引擎亦可自行啟動。","條件許可時，EV 模式會以電動馬達驅動車輛。電量偏低或大力加速時，引擎可能重新啟動。即使聽不到引擎聲，只要 READY 亮起，車輛便可起步。"],
   ["混动车纯电模式","请留意行人和骑车人。车辆可安静起步，发动机也可能自动启动。","条件允许时，EV 模式会用电机驱动车辆。电量偏低或急加速时，发动机可能重新启动。即使听不到发动机声，只要 READY 亮起，车辆就能起步。"],
   ["하이브리드 EV 모드","차가 조용히 움직일 수 있으니 보행자와 자전거를 살피세요. 엔진은 자동으로 켜질 수 있습니다.","EV 모드는 조건이 맞을 때 전기 모터로 주행합니다. 배터리 잔량이 적거나 급가속하면 엔진이 다시 켜질 수 있습니다. READY가 켜져 있으면 엔진 소리가 없어도 출발할 수 있습니다."]
  ]},
  {id:"glow",colors:["amber"],aliases:"glow plugs coil loop spiral diesel preheat flashing 柴油 預熱 预热 线圈 예열플러그 돼지꼬리 코일 스프링 경유 점멸 깜빡임",copy:[
   ["Diesel glow plugs","Before starting, wait for the diesel preheat light to go out. If it stays on or flashes while driving, get prompt service.","The coil symbol shows that glow plugs are heating the engine’s combustion chambers to help fuel ignite in cold weather. A brief light before starting is normal. On some diesels it also warns of an engine control fault while running. If power drops sharply, pull over safely and call for help."],
   ["柴油預熱燈","起動前請等柴油預熱燈熄滅。若行車時長亮或閃爍，請盡快安排檢修。","線圈圖案表示預熱塞正在加熱燃燒室，讓柴油在寒冷天氣中較容易點燃。起動前短暫亮起屬正常現象。部分柴油車在行駛時也會用此燈提示引擎控制系統故障。若動力突然大幅下降，請安全停車求助。"],
   ["柴油预热灯","启动前请等柴油预热灯熄灭。若行驶时常亮或闪烁，请尽快安排检修。","线圈图标表示预热塞正在加热燃烧室，让柴油在寒冷天气里更容易点燃。启动前短暂亮起属于正常现象。部分柴油车在行驶时也会用此灯提示发动机控制系统故障。若动力突然大幅下降，请安全停车求助。"],
   ["디젤 예열 표시등","디젤 예열 표시가 꺼질 때까지 기다렸다가 시동을 거세요. 표시등이 계속 켜져 있거나 주행 중에 깜빡이면 신속히 점검받으세요.","코일 표시는 추운 날씨에도 연료에 불이 잘 붙도록 예열 플러그가 엔진 연소실을 데우고 있다는 뜻입니다. 시동 전 잠깐 켜지는 것은 정상입니다. 일부 디젤 차량에서는 주행 중 엔진 제어 이상을 알리는 경고로도 쓰입니다. 출력이 급격히 떨어지면 안전하게 정차하고 도움을 요청하세요."]
  ]},
  {id:"dpf",colors:["amber"],aliases:"exhaust particulate filter warnings soot dots smoke DPF diesel petrol gasoline GPF OPF VW Volkswagen SEAT 汽油 柴油 碳粒 顆粒 颗粒 捕集器 가솔린 휘발유 디젤 매연저감장치 매연필터 입자필터 재생 그을음 디피에프 경유 배기 점멸 깜빡임",copy:[
   ["Exhaust particulate filter (DPF / GPF)","The exhaust filter may be filling with soot. Follow the dash instructions. If the light flashes or a fault appears, seek immediate service.","Diesel engines use a DPF. Some gasoline engines use a GPF, also called an OPF. These filters trap soot and burn it off with heat. Frequent short trips can interrupt this cleaning cycle, and a blocked filter can lead to reduced power. Only attempt a cleaning drive if your manual specifies one for this warning. Never try it with an active fault or a stop warning."],
   ["排氣微粒過濾器（DPF / GPF）","排氣過濾器可能已積聚過多碳粒。請按儀錶提示處理，若燈號閃爍或顯示故障，請立即安排檢修。","柴油車的 DPF 和部分汽油車的 GPF（又稱 OPF）會收集碳粒，再利用高溫燃燒碳粒。經常短途行駛可能中斷這個清潔過程，堵塞後車輛動力可能下降。只有在車主手冊針對此警示列明行車清潔方法時，才可依照指示進行。若有故障或停車警示，切勿嘗試。"],
   ["排气颗粒捕集器（DPF / GPF）","排气颗粒捕集器可能已积聚过多碳烟。请按仪表提示处理，若灯光闪烁或显示故障，请立即安排检修。","柴油车的 DPF 和部分汽油车的 GPF（也叫 OPF）会收集碳烟，再利用高温将其烧掉。经常短途行驶可能中断这个清洁过程，堵塞后车辆动力可能下降。只有车主手册针对此警告明确要求行驶清洁时，才可按指示进行。若有故障或停车警告，切勿尝试。"],
   ["배기가스 미립자 필터(DPF / GPF)","배기가스 필터에 그을음이 쌓이고 있을 수 있습니다. 계기판 지시를 따르세요. 경고등이 깜빡이거나 고장 메시지가 뜨면 즉시 점검받으세요.","디젤 차량의 DPF와 일부 가솔린 차량의 GPF(OPF)는 그을음을 모았다가 높은 열로 태웁니다. 짧은 거리만 자주 운전하면 이 재생 과정이 중단될 수 있고, 필터가 막히면 출력이 떨어질 수 있습니다. 사용설명서에서 해당 경고에 대해 재생 주행을 지시할 때만 시도하세요. 고장이나 정차 경고가 떠 있으면 절대 시도하지 마세요."]
  ]},
  {id:"def",colors:["amber","red"],aliases:"DEF SCR AdBlue system fault malfunction diesel exhaust fluid adblue ad blue low refill urea countdown 尿素 柴油 排氣 排气 애드블루 아드블루 요소수부족 경유 배출가스",copy:[
   ["Diesel exhaust fluid (DEF)","Check the message. Low DEF needs a prompt refill in the DEF tank. A system fault needs service, even if the tank is full.","This fluid, also called AdBlue, helps the exhaust system reduce harmful emissions. A countdown can tell you how far you have before the vehicle limits speed or prevents a restart. Never pour DEF into the diesel fuel tank. If you do, leave the engine off and call for assistance."],
   ["柴油車尿素液（DEF）","請查看儀錶提示。尿素液不足時，請盡快補充到專用的 DEF 液箱。若顯示系統故障，即使液箱已滿也要檢修。","這種尿素液又稱 AdBlue，可協助排氣系統減少有害排放。倒數里程可提示你還能行駛多遠，之後車輛可能限制車速或無法重新起動。切勿把尿素液加入柴油箱。若誤加，請勿啟動引擎，並立即求助。"],
   ["柴油车尿素液（DEF）","请查看仪表提示。尿素液不足时，请尽快补充到专用的 DEF 液箱。若显示系统故障，即使液箱已满也要检修。","这种尿素液也叫 AdBlue，可帮助排气系统减少有害排放。倒计里程可以提示你还能行驶多远，之后车辆可能限制车速或无法重新启动。切勿把尿素液加入柴油箱。若误加，请勿启动发动机，并立即求助。"],
   ["디젤 요소수(DEF)","계기판 메시지를 확인하세요. 요소수가 부족하면 신속히 요소수 전용 탱크에 보충하세요. 시스템 고장이라면 탱크가 가득 차 있어도 정비가 필요합니다.","애드블루(AdBlue)라고도 하는 요소수는 배기가스의 유해 물질을 줄여 줍니다. 속도가 제한되거나 재시동이 불가능해질 때까지 남은 주행 거리가 표시될 수 있습니다. 요소수를 경유 연료 탱크에 절대 넣지 마세요. 잘못 넣었다면 시동을 걸지 말고 도움을 요청하세요."]
  ]},
  {id:"ev",colors:["amber","red"],aliases:"EV electric hybrid car exclamation mark point ! system service high voltage 混能 混動 混动 電動 电动 高壓 高压 感嘆號 感叹号 전기차 전기자동차 하이브리드 전동기 고전압 모터 자동차 느낌표",copy:[
   ["EV or hybrid system","If this light stays on, the electric drive system may have a fault. Pull over safely, read the warning and call for assistance before continuing.","The car and exclamation mark can signal a problem in the electric motor, battery or controls. You could lose power even if the car initially feels normal. If the display says to stop, do not drive on. Keep clear of orange cables and high-voltage parts because they can cause a serious electric shock."],
   ["電動或混能系統","燈號持續亮起可能表示電力驅動系統故障。請安全靠邊停車，查看儀錶警示並先致電求助，確認能否繼續行駛。","車形加感嘆號可能表示電動馬達、電池或控制系統出現問題。即使起初行車感覺正常，車輛也可能失去動力。若儀錶指示停車，切勿繼續駕駛。請勿觸碰橙色電線和高壓零件，以免嚴重觸電。"],
   ["电动或混动系统","指示灯持续亮起可能表示电驱动系统故障。请安全靠边停车，查看仪表警告并先致电求助，确认能否继续行驶。","车辆图标加感叹号可能表示电机、电池或控制系统出现问题。即使起初驾驶感觉正常，车辆也可能失去动力。若仪表提示停车，切勿继续驾驶。请勿触碰橙色电缆和高压部件，以免严重触电。"],
   ["전기차·하이브리드 시스템 경고등","표시등이 계속 켜져 있으면 전기 구동 계통에 이상이 있을 수 있습니다. 안전한 곳에 정차하고 경고 내용을 읽은 뒤 다시 운전하기 전에 도움을 요청하세요.","자동차와 느낌표가 함께 표시되면 전기 모터, 배터리 또는 제어 장치에 문제가 있을 수 있습니다. 처음에는 정상처럼 느껴져도 이후 동력이 끊길 수 있습니다. 정차 지시가 뜨면 주행을 계속하지 마세요. 심각한 감전 사고가 발생할 수 있으니 주황색 케이블과 고전압 부품에는 가까이 가지 마세요."]
  ]},
  {id:"range",colors:["amber"],aliases:"EV electric low traction high voltage battery charge range plug charger 電量 电量 充電 充电 續航 续航 전기차배터리 배터리부족 방전 충전 주행가능거리 고전압 구동배터리",copy:[
   ["EV battery low","The drive battery is low. Head to a reachable charger now. If you may run out on the way, stop safely and call roadside assistance.","The displayed range is an estimate of how far you can drive on the remaining charge. Cold weather, hills or highway speeds can shorten it. As the charge falls, the car may limit acceleration and eventually stop moving. A red 12 V battery symbol refers to a separate electrical system."],
   ["動力電池電量低","動力電池電量偏低。請立即前往可到達的充電站。若途中可能耗盡電量，請安全停車並召道路救援。","儀錶顯示的續航里程是按剩餘電量估算的可行駛距離。天氣寒冷、上斜或高速行駛都可能縮短續航里程。電量繼續下降時，車輛可能限制加速，最後無法行駛。紅色 12 V 電池圖案則代表另一套電力系統。"],
   ["动力电池电量低","动力电池电量偏低。请立即前往能到达的充电站。若途中可能耗尽电量，请安全停车并联系道路救援。","仪表显示的续航里程是根据剩余电量估算的可行驶距离。天气寒冷、上坡或高速行驶都可能缩短续航里程。电量继续下降时，车辆可能限制加速，最终无法行驶。红色 12 V 电瓶图标则代表另一套电气系统。"],
   ["전기차 배터리 잔량 부족","구동용 배터리 잔량이 부족합니다. 지금 남은 전력으로 갈 수 있는 충전소로 바로 이동하세요. 가는 도중 방전될 우려가 있으면 안전하게 정차하고 긴급출동을 요청하세요.","계기판의 주행 가능 거리는 남은 전력으로 달릴 수 있는 예상 거리입니다. 추운 날씨나 오르막길, 고속도로 주행 속도에 따라 거리가 짧아질 수 있습니다. 배터리 잔량이 줄면 가속이 제한되고 결국 차가 멈출 수 있습니다. 빨간색 12 V 배터리 표시는 별도의 전기 계통에 관한 경고입니다."]
  ]},
  {id:"turtle",colors:["amber"],aliases:"limited power EV turtle tortoise reduced acceleration limp mode 烏龜 乌龟 動力受限 动力受限 거북이 거북 전기차 출력저하 출력제한 가속제한",copy:[
   ["Reduced power","The vehicle is limiting power. Avoid passing or merging into fast traffic. If you cannot maintain a safe speed, pull over safely and call for help.","The turtle symbol can appear when the battery is nearly empty, very hot or very cold. Pressing the accelerator may give you much less power than usual, especially on a hill. Follow the display’s charging or cooling instructions. If a service warning appears too, arrange an inspection."],
   ["動力受限","車輛正在限制動力。請避免超車或匯入高速車流。若無法維持安全車速，請安全靠邊停車求助。","動力電池電量極低、過熱或過冷時都可能亮起烏龜燈。踩油門時，加速反應可能比平日弱得多，上斜時尤其明顯。請按儀錶提示充電或讓系統降溫。若同時亮起檢修警示燈，請安排檢查。"],
   ["动力受限","车辆正在限制动力。请避免超车或汇入高速车流。若无法维持安全车速，请安全靠边停车求助。","动力电池电量极低、过热或过冷时都可能亮起乌龟灯。踩油门时，加速反应可能比平时弱得多，上坡时尤其明显。请按仪表提示充电或让系统降温。若同时亮起检修警告灯，请安排检查。"],
   ["출력 제한","차량이 출력을 제한하고 있습니다. 추월하거나 차들이 빠르게 달리는 도로로 합류하지 마세요. 안전한 속도를 유지할 수 없으면 안전한 곳에 정차하고 도움을 요청하세요.","배터리가 거의 방전됐거나 온도가 매우 높거나 낮을 때 거북이 표시가 나타날 수 있습니다. 특히 오르막에서는 가속 페달을 밟아도 평소보다 힘이 훨씬 덜 날 수 있습니다. 계기판의 충전 또는 냉각 지시를 따르세요. 정비 경고도 함께 뜨면 점검을 예약하세요."]
  ]},
  {id:"ready",colors:["green"],aliases:"EV hybrid electric ready start silent 電動 电动 混能 混动 就緒 就绪 레디 하이브리드 전기차 주행준비 시동",copy:[
   ["EV or hybrid READY","READY means the car can move, even in silence. Keep your foot on the brake until you’re ready to drive.","An electric motor can move the car quietly, even when a hybrid’s gas engine is off. Check the selected gear before releasing the brake, especially when reversing out of a parking space. Before getting out, select Park, set the parking brake, switch off and check that READY goes out."],
   ["電動或混能車 READY","READY 亮起代表車輛即使沒有聲音也能行駛。準備起步前，請一直踩穩煞車。","電動馬達可在汽油引擎未運轉或幾乎無聲的情況下驅動車輛。鬆開煞車前請先確認檔位，尤其是倒車離開泊車位時。離車前請轉至 P 檔、拉好手掣、關閉電源，並確認 READY 燈已熄滅。"],
   ["电动或混动车 READY","READY 亮起表示车辆即使没有声音也能行驶。准备起步前，请一直踩稳刹车。","电机可在汽油发动机未运转或几乎无声的情况下驱动车辆。松开刹车前请先确认挡位，尤其是倒车离开停车位时。离车前请挂入 P 挡、拉好手刹、关闭电源，并确认 READY 灯已熄灭。"],
   ["전기차·하이브리드 주행 준비(READY)","READY가 켜지면 소리가 나지 않아도 차가 움직일 수 있습니다. 출발할 준비가 될 때까지 브레이크 페달을 밟고 계세요.","하이브리드 차량의 가솔린 엔진이 꺼져 있어도 전기 모터로 차가 조용히 움직일 수 있습니다. 특히 주차 공간에서 후진해 나올 때는 브레이크에서 발을 떼기 전에 기어 위치를 확인하세요. 내리기 전에는 기어를 P에 놓고 주차 브레이크를 건 뒤 전원을 끄고 READY가 꺼졌는지 확인하세요."]
  ]},
  {id:"stop",colors:["red"],aliases:"Renault Peugeot Citroen Citroën Dacia stop immediately danger critical urgent serious fault engine failure STOP message letters 停車 停车 紅字 红字 嚴重故障 严重故障 熄火 정차 정지 긴급 멈춤 고장 빨간 글씨",copy:[
   ["Red STOP warning","Pull over as soon as it’s safe. Switch off the engine, leave it off and call roadside assistance.","The red word STOP signals a serious problem. Another light or a message usually identifies the affected system. Tell the roadside team what else you see. This is different from the circular arrow for automatic stop-start."],
   ["紅色 STOP 警告","請在安全情況下立即靠邊停車，關掉引擎，切勿重新啟動，並致電道路救援。","紅色 STOP 字樣代表嚴重問題，通常另有燈號或訊息指出哪個系統出現問題。請把一同出現的提示告訴救援人員。此警告與引擎自動啟停的環形箭嘴不同。"],
   ["红色 STOP 警告","请在确保安全的情况下立即靠边停车，关闭发动机，切勿重新启动，并联系道路救援。","红色 STOP 字样表示有严重问题，通常还会有其他灯光或信息指出哪个系统出现问题。请将同时出现的提示告诉救援人员。此警告与发动机自动启停的环形箭头不同。"],
   ["빨간색 STOP 경고","안전한 곳에 즉시 정차하고 시동을 끄세요. 다시 시동을 걸지 말고 긴급 출동을 요청하세요.","빨간색 STOP 문구는 심각한 문제를 뜻합니다. 함께 켜진 경고등이나 메시지가 어느 장치의 문제인지 알려 주는 경우가 많습니다. 출동 직원에게 함께 표시된 내용을 알려 주세요. 자동 정차 및 재시동을 나타내는 원형 화살표와는 다릅니다."]
  ]},
  {id:"air-suspension",colors:["amber","red"],aliases:"Volvo air suspension ride height chassis level leveling levelling control horizontal up down arrows car too high low air springs pneumatic Airmatic air ride 空氣懸掛 氣壓避震 空气悬架 空气悬挂 車身高度 车身高度 箭嘴 箭头 에어 서스펜션 차고 높이 조절 화살표",copy:[
   ["Air suspension and ride height","Red warning, a stop message or an unstable ride? Pull over safely and arrange a tow. If the car says it’s too high, slow down and contact a workshop.","Air springs raise or lower the car. A brief adjustment message can be normal. An amber service warning can mean the system cannot keep the car at the right height. Arrange service promptly."],
   ["空氣懸掛與車身高度","若亮紅燈、提示停車或車身不穩，請安全靠邊停車並安排拖車。若提示車身過高，請減速並聯絡維修中心。","氣壓彈簧可升降車身，短暫顯示調節高度的訊息可以是正常現象。黃色檢修警告可能表示系統無法維持適當的車身高度，請盡快安排檢查。"],
   ["空气悬架与车身高度","如果亮红灯、提示停车或车身不稳，请安全靠边停车并安排拖车。如果提示车身过高，请减速并联系维修中心。","空气弹簧可以升降车身，短暂显示高度调节信息可能属于正常现象。黄色检修警告可能表示系统无法维持合适的车身高度，请尽快安排检查。"],
   ["에어 서스펜션 및 차고","빨간 경고등이나 정차 안내가 뜨거나 차체가 불안정하면 안전한 곳에 정차하고 견인을 요청하세요. 차체가 너무 높다는 안내가 뜨면 속도를 줄이고 정비소에 연락하세요.","공기 스프링이 차체 높이를 조절합니다. 높이 조절 안내가 잠깐 뜨는 것은 정상일 수 있습니다. 노란색 점검 경고는 적절한 차체 높이를 유지하지 못한다는 뜻일 수 있으니 신속히 점검받으세요."]
  ]},
  {id:"epc",colors:["amber"],aliases:"EPC electronic power control Volkswagen VW Audi SEAT Skoda Škoda petrol gasoline engine management 電子動力控制 汽油引擎 电子动力控制 汽油发动机 전자식 엔진 출력 제어 폭스바겐 아우디",copy:[
   ["Electronic power control (EPC)","If EPC stays on after starting or appears while driving, stop somewhere safe and call for assistance.","On many Volkswagen Group petrol engines, EPC lights up briefly when you switch on the ignition. If it stays on, the computer has detected a problem controlling the engine. The letters alone cannot identify which part needs attention."],
   ["電子動力控制（EPC）","若起動後 EPC 仍亮著，或行車途中亮起，請在安全地方停車求助。","福士集團旗下多款汽油車在接通電源時，EPC 燈會短暫亮起。若持續亮起，代表電腦偵測到引擎控制系統異常。單憑這三個字母無法判斷是哪個零件出問題。"],
   ["电子动力控制（EPC）","如果启动后 EPC 仍亮着，或在行驶途中亮起，请在安全地点停车求助。","大众集团旗下多款汽油车在接通电源时，EPC 灯会短暂亮起。如果持续亮起，说明电脑检测到发动机控制系统异常。仅凭这三个字母无法判断哪个部件出了问题。"],
   ["전자식 엔진 출력 제어(EPC)","시동 후에도 EPC가 계속 켜져 있거나 주행 중에 켜지면 안전한 곳에 정차하고 도움을 요청하세요.","폭스바겐 그룹의 여러 가솔린 차량에서는 시동 전 전원을 켜면 EPC가 잠시 켜집니다. 계속 켜져 있으면 엔진 제어 계통에서 이상이 감지되었다는 뜻입니다. 이 표시만으로는 어느 부품에 문제가 있는지 알 수 없습니다."]
  ]},
  {id:"diesel-water",colors:["amber"],aliases:"VW Volkswagen SEAT Fiat diesel fuel pump water separator filter droplets three drops 柴油濾芯 水滴 油水分離器 柴油滤芯 油水分离器 디젤 연료필터 수분 경고등 물방울 경유",copy:[
   ["Water in diesel","Contact a workshop promptly. If this appears just after refuelling or the engine runs roughly, pull over safely, switch off the engine and get advice before restarting.","The drops beside the pump mean the car has detected water in the diesel. Some models collect water in a separator at the fuel filter. A technician may need to drain it and check the fuel."],
   ["柴油含水","請盡快聯絡維修中心。若剛入油後亮燈或引擎運轉不穩，請安全停車並關掉引擎，重新啟動前先向技師查詢。","入油機旁的水滴表示車輛偵測到柴油含水。部分車款會把水收集在柴油濾芯的油水分離器內，技師可能需要排水並檢查燃油。"],
   ["柴油含水","请尽快联系维修中心。如果刚加油后亮灯或发动机运转不稳，请安全停车并关闭发动机，重启前请先咨询技师。","加油机旁的水滴表示车辆检测到柴油含水。部分车型会把水收集在柴油滤清器的油水分离器内，技师可能需要排水并检查燃油。"],
   ["디젤 연료 수분 경고","신속히 정비소에 연락하세요. 주유 직후에 켜지거나 엔진이 불안정하게 작동하면 안전하게 정차하고 시동을 끈 뒤 다시 시동을 걸기 전에 정비소에 문의하세요.","주유기 옆 물방울은 경유에서 수분이 감지됐다는 뜻입니다. 일부 차량은 연료 필터의 수분 분리기에 물이 모입니다. 정비소에서 물을 빼고 연료를 점검해야 할 수 있습니다."]
  ]},
  {id:"steering-lock",colors:["red","amber"],aliases:"Volkswagen VW steering wheel flashing blinking column locked electronic steering lock ESCL ELV padlock ! 方向柱鎖 軚盤鎖 閃爍 转向柱锁 方向盘锁 闪烁 핸들 잠김 스티어링 휠 잠금 깜빡임",copy:[
   ["Steering column lock","Stop safely. If the light is red, keeps flashing or the wheel will not turn normally, stay parked and call roadside assistance.","On some Volkswagens a flashing steering wheel warns that the electronic steering lock may fail to release. A steady light can mean a steering assistance fault. Tell the recovery operator about the lock so the car is not towed on all four wheels."],
   ["轉向柱鎖故障","請安全停車。若亮紅燈、燈號持續閃爍或軚盤轉動異常，請勿再駕駛，並聯絡道路救援。","部分福士車款的軚盤符號閃爍表示電子轉向柱鎖可能無法解鎖。長亮則可能是轉向輔助故障。請告知救援人員轉向柱鎖有問題，避免四輪著地拖車。"],
   ["转向柱锁故障","请安全停车。如果亮红灯、灯光持续闪烁或方向盘转动异常，请勿继续驾驶，并联系道路救援。","部分大众车型的方向盘符号闪烁表示电子转向柱锁可能无法解锁。常亮则可能是转向助力故障。请告知救援人员转向柱锁有问题，避免四轮着地拖车。"],
   ["스티어링 칼럼 잠금장치 이상","안전하게 정차하세요. 빨간불이 켜지거나 계속 깜빡이거나 핸들이 정상적으로 돌아가지 않으면 운전을 중단하고 긴급 출동을 요청하세요.","일부 폭스바겐 차량에서는 핸들 표시가 깜빡이면 전자식 잠금장치가 풀리지 않을 수 있습니다. 계속 켜져 있으면 조향 보조 장치에 문제가 있을 수 있습니다. 네 바퀴가 모두 지면에 닿은 상태로 견인하지 않도록 견인 기사에게 잠금장치 이상을 알려 주세요."]
  ]},
  {id:"dampers",colors:["amber"],aliases:"Volkswagen VW DCC adaptive chassis control electronic suspension damper shock absorber adjustable shocks 避震器 電子懸掛 減震器 减震器 自适应悬架 전자제어 서스펜션 쇼크업소버 댐퍼",copy:[
   ["Adaptive suspension dampers","Arrange a suspension check promptly. If the car feels unstable, pull over safely and call for help.","Adaptive dampers change how firmly the suspension controls movement over bumps and through turns. A fault can change how the car rides or handles. The light alone cannot tell you whether a shock absorber needs replacing."],
   ["主動式避震器","請盡快安排檢查懸掛系統。若車身不穩，請安全靠邊停車求助。","主動式避震器會調節阻尼，控制車輛在顛簸路面及轉彎時的晃動。系統故障可能影響乘坐感受或操控，單憑燈號無法判斷是否需要更換避震器。"],
   ["自适应减震器","请尽快安排检查悬架系统。如果车身不稳，请安全靠边停车求助。","自适应减震器会调节阻尼，控制车辆在颠簸路面和转弯时的晃动。系统故障可能影响乘坐感受或操控，仅凭灯光无法判断是否需要更换减震器。"],
   ["전자제어 서스펜션 댐퍼","서스펜션을 신속히 점검받으세요. 차가 불안정하게 느껴지면 안전한 곳에 정차하고 도움을 요청하세요.","전자제어 댐퍼는 요철을 지나거나 코너를 돌 때 차체의 움직임을 조절합니다. 이상이 생기면 승차감이나 조종성이 달라질 수 있습니다. 이 표시만으로는 댐퍼 교체가 필요한지 알 수 없습니다."]
  ]},
  {id:"rpm-limit",colors:["amber"],aliases:"Volkswagen VW tachometer exclamation gauge revs rev limit rpm limited ! 轉速表 轉數限制 转速表 转速限制 엔진 회전수 제한 회전계 느낌표",copy:[
   ["Engine speed limited (RPM)","Ease off the accelerator and check the message. For low oil pressure or overheating, stop safely, switch off the engine and call for help.","The engine may limit its revolutions per minute to prevent overheating. Some Volkswagen models also use this symbol for low oil pressure. If the message is unclear, stop safely and switch off the engine while you get advice."],
   ["引擎轉速受限","請放鬆油門並查看儀錶提示。若機油壓力過低或引擎過熱，請安全停車、熄匙並求助。","為防止過熱，引擎可能會限制每分鐘轉數。部分福士車款也用此符號提示機油壓力過低。若訊息不清楚，請安全停車並關掉引擎，再向技師查詢。"],
   ["发动机转速受限","请松开油门并查看仪表提示。如果机油压力过低或发动机过热，请安全停车、关闭发动机并求助。","为了防止过热，发动机可能会限制每分钟转数。部分大众车型也用此符号提示机油压力过低。如果信息不明确，请安全停车并关闭发动机，再咨询技师。"],
   ["엔진 회전수 제한(RPM)","가속 페달에서 발을 떼고 계기판 메시지를 확인하세요. 오일 압력이 낮거나 엔진이 과열되면 안전하게 정차하고 시동을 끈 뒤 도움을 요청하세요.","과열을 막기 위해 엔진 회전수가 제한될 수 있습니다. 일부 폭스바겐 차량은 엔진 오일 압력이 낮을 때도 이 표시가 켜집니다. 메시지가 불분명하면 안전하게 정차하고 시동을 끈 상태에서 도움을 요청하세요."]
  ]},
  {id:"wiper-fault",colors:["amber"],aliases:"VW Volkswagen windscreen windshield wiper malfunction blade not working 雨撥故障 水撥 擋風玻璃 雨刮器故障 雨刷 挡风玻璃 와이퍼 고장 앞유리",copy:[
   ["Windshield wiper fault","If you cannot see clearly, pull over safely. Have the wipers checked before driving in rain or snow.","The single blade on a windshield warns that the wiper system may fail to clear the glass. The similar symbol with a spray of drops usually refers to the washer fluid level."],
   ["雨撥故障","若視線受阻，請安全靠邊停車。在雨雪天駕駛前，請先檢查雨撥。","擋風玻璃上只有一支雨撥的符號表示系統可能無法刮清玻璃。相似但上方有噴水圖案的符號通常提示玻璃水液位過低。"],
   ["雨刮器故障","如果视线受阻，请安全靠边停车。在雨雪天驾驶前，请先检查雨刮器。","挡风玻璃上只有一支雨刮器的符号表示系统可能无法刮清玻璃。相似但上方有喷水图案的符号通常提示玻璃水液位过低。"],
   ["앞유리 와이퍼 고장","시야가 확보되지 않으면 안전한 곳에 정차하세요. 비나 눈이 오는 날 주행하기 전에 와이퍼를 점검받으세요.","앞유리에 와이퍼 하나가 그려진 표시는 와이퍼가 유리를 제대로 닦지 못할 수 있다는 뜻입니다. 비슷한 모양에 물이 뿜어져 나오는 표시는 보통 워셔액 부족을 알립니다."]
  ]},
  {id:"rain-sensor",colors:["amber"],aliases:"VW Volkswagen automatic rain sensing wipers rain light sensor auto wipe 雨量感應器 自動雨撥 雨量传感器 自动雨刷 레인 센서 오토 와이퍼 빗물 감지",copy:[
   ["Rain sensor fault","Use the manual wiper settings as needed. Stop safely if visibility is poor and have the sensor checked.","The sensor normally adjusts the wipers as rainfall changes. When this warning appears, automatic wiping may start too late or fail to start. Some cars use the same sensor for automatic headlights, so check the lights too."],
   ["雨量感應器故障","請按需要手動操作雨撥。若視線不清，請安全停車，並安排檢查感應器。","感應器通常會按雨量調節雨撥。出現警示時，自動雨撥可能延遲起動或沒有反應。部分車款的自動頭燈也使用同一感應器，請一併檢查車燈。"],
   ["雨量传感器故障","请按需要手动操作雨刮器。如果视线不清，请安全停车，并安排检查传感器。","传感器通常会根据雨量调节雨刮器。出现警示时，自动雨刮器可能延迟启动或没有反应。部分车型的自动大灯也使用同一个传感器，请同时检查车灯。"],
   ["레인 센서 이상","필요에 따라 와이퍼를 수동으로 조작하세요. 시야가 좋지 않으면 안전하게 정차하고 센서를 점검받으세요.","평소에는 센서가 빗물의 양에 따라 와이퍼 작동을 조절합니다. 이 경고가 켜지면 자동 와이퍼 작동이 늦거나 작동하지 않을 수 있습니다. 일부 차량은 자동 전조등도 같은 센서를 사용하므로 조명도 확인하세요."]
  ]},
  {id:"ev-sound",colors:["amber"],aliases:"VW Volkswagen e-Sound AVAS acoustic vehicle alerting system pedestrian warning sound off EV speaker electric engine noise 行人警示音 低速提示音 電動車 扬声器 电动车 보행자 경고음 가상 엔진 사운드 스피커 전기차",copy:[
   ["Pedestrian warning sound off","Take extra care near people walking or cycling, especially when reversing or parking. Arrange a prompt system check.","Some electric vehicles play a sound outside the car at low speeds so people can hear it approaching. On Volkswagen models with this warning, the external sound may be missing even if the cabin speakers work normally."],
   ["行人警示音停用","請特別留意行人及單車騎士，尤其是倒車或泊車時。請盡快安排檢查系統。","部分電動車低速行駛時會向車外發出提示音，讓人聽到車輛接近。配備此警示的福士車款即使車內揚聲器運作正常，車外提示音仍可能失效。"],
   ["行人警示音停用","请特别留意行人和骑车人，尤其是倒车或停车时。请尽快安排检查系统。","部分电动车低速行驶时会向车外发出提示音，让人听到车辆接近。配备此警示的大众车型即使车内扬声器工作正常，车外提示音仍可能失效。"],
   ["보행자 경고음 꺼짐","특히 후진하거나 주차할 때 보행자와 자전거 이용자에게 주의하세요. 시스템을 신속히 점검받으세요.","일부 전기차는 저속에서 차가 다가오는 것을 알리기 위해 외부로 소리를 냅니다. 이 경고가 켜지는 폭스바겐 차량에서는 실내 스피커가 정상이어도 차량 외부의 경고음은 들리지 않을 수 있습니다."]
  ]},
  {id:"fatigue",colors:["amber","red","white"],aliases:"Mercedes Benz Mercedes-Benz Volvo ATTENTION ASSIST Driver Alert Control DAC take a break time for a break coffee cup mug steam steaming tea saucer sleepy sleep drowsiness tired tiredness fatigue rest concentration eyes inoperative 咖啡 咖啡杯 茶杯 休息 疲勞 疲劳 睡意 駕駛者警示 驾驶员注意力 注意力輔助 注意力辅助 커피 커피잔 찻잔 휴식 졸음운전 주의력 경고 피곤",copy:[
   ["Driver fatigue alert","A coffee cup and a break reminder? Find a safe place to park and rest or switch drivers. If you feel sleepy, stop for a break even without a warning.","A break reminder means the car has detected signs of fatigue or distraction. A fault or blocked-camera message can mean the alert is unavailable. If that message persists, have the system checked."],
   ["疲勞駕駛提示","看到咖啡杯和休息提示時，請找安全地方停車休息或換人駕駛。即使沒有提示，感到睏倦也要停車休息。","車輛察覺你可能疲倦或分心。若咖啡杯同時附有故障或鏡頭受阻的訊息，表示提醒功能暫時無法使用。若故障訊息持續，請安排檢查。"],
   ["疲劳驾驶提醒","看到咖啡杯和休息提示时，请找安全地点停车休息或换人驾驶。即使没有提示，感到困倦也要停车休息。","车辆检测到你可能疲倦或分心。如果咖啡杯同时伴有故障或摄像头被遮挡的信息，表示提醒功能暂时无法使用。如果故障信息持续出现，请安排检查。"],
   ["운전자 피로 경고","커피잔과 함께 휴식 안내가 뜨면 안전한 곳에 주차하고 쉬거나 운전자를 바꾸세요. 경고가 없어도 졸리면 차를 세우고 쉬세요.","차량이 피로나 주의력 저하의 징후를 감지했습니다. 일부 차종에서는 커피잔과 함께 고장이나 카메라 가림 메시지가 뜨면 경고 기능을 사용할 수 없다는 뜻입니다. 고장 메시지가 계속되면 점검받으세요."]
  ]},
  {id:"sos",colors:["red"],aliases:"Volvo Mercedes Benz Mercedes-Benz SOS NOT READY eCall e Call emergency call system malfunction service required unavailable assistance phone telephone waves crash accident telematics 緊急呼叫 紧急呼叫 緊急求助 紧急求助 緊急通話 紧急通话 自動報警 自动报警 긴급 전화 긴급통화 비상 호출 이콜 고장",copy:[
   ["Emergency call fault (SOS)","If the warning stays on after startup, arrange prompt service. In an emergency, use a phone to call for help when safe. The car may be unable to make the call.","The car can normally call for help after certain crashes. Some models show SOS NOT READY while the car is off. A warning that persists with the car on can mean the system has a fault."],
   ["緊急呼叫系統故障（SOS）","啟動後警告仍在，請盡快安排檢修。遇上緊急情況，請在安全時用電話求助，車輛可能無法代為呼叫。","發生某些碰撞時，車輛通常會自動求助。部分車款在電源關閉時會顯示 SOS NOT READY。啟動後若警告持續，系統可能有故障。"],
   ["紧急呼叫系统故障（SOS）","启动车辆后如果警告仍在，请尽快安排检修。遇到紧急情况，请在安全时用手机求助，车辆可能无法代为呼叫。","发生某些碰撞时，车辆通常会自动呼救。部分车型在电源关闭时会显示 SOS NOT READY。启动后如果警告持续，系统可能发生了故障。"],
   ["긴급 호출 시스템 이상 (SOS)","차량을 켠 뒤에도 경고가 계속되면 신속히 점검받으세요. 위급할 때 차량이 구조 요청을 하지 못할 수 있으니 안전을 확보한 뒤 전화로 직접 도움을 요청하세요.","일정한 충돌 조건에서 차량이 자동으로 구조를 요청하는 기능입니다. 일부 차종은 전원이 꺼져 있으면 SOS NOT READY가 표시됩니다. 차량을 켠 뒤에도 경고가 남으면 시스템에 이상이 있을 수 있습니다."]
  ]},
  {id:"slippery",colors:["amber"],aliases:"Volvo connected safety slippery road ahead skid skidding car sliding wavy squiggly lines triangle low grip traction surface road condition alert wet icy 前方路滑 滑溜 濕滑 湿滑 打滑 三角形 路面 狀況 状况 미끄러운 도로 노면 삼각형 자동차 미끄럼 빙판 커넥티드 세이프티",copy:[
   ["Slippery road ahead","Slow down smoothly and leave a bigger gap. Avoid abrupt braking, acceleration or steering as you approach the slippery stretch.","On cars with connected road alerts, a skidding car inside a triangle warns of poor grip reported ahead. A flashing skid symbol on its own can mean your car is already helping control a skid."],
   ["前方路面濕滑","平穩減速並加大跟車距離。接近濕滑路段時，避免急煞、急加速或猛打方向盤。","配備聯網路況提示的車輛，以三角形內的打滑車輛圖案提醒你，前方有路面抓地力不足的通報。若只有打滑圖案閃爍，則可能是你的車正介入防滑。"],
   ["前方路面湿滑","平稳减速并加大跟车距离。接近湿滑路段时，避免急刹车、急加速或猛打方向盘。","配备联网路况提醒的车辆会用三角形内的打滑车辆图案，提示前方有路面抓地力不足的报告。如果只有打滑图案闪烁，则可能是你的车正在介入防滑。"],
   ["전방 미끄러운 도로","부드럽게 속도를 줄이고 차간거리를 늘리세요. 미끄러운 구간에서는 급제동이나 급가속, 급격한 방향 전환을 피하세요.","도로 정보를 공유하는 차량에서 삼각형 안의 미끄러지는 차 그림은 전방 노면이 미끄럽다는 알림입니다. 삼각형 없이 미끄러지는 차 그림만 깜빡이면 내 차의 자세 제어 장치가 작동 중일 수 있습니다."]
  ]},
  {id:"hazard-ahead",colors:["amber"],aliases:"Volvo Connected Safety hazard warning lights ahead alert another car triangle road incident stopped vehicle flashers four ways traffic danger accident 前方危險 前方危险 前車警示燈 前车警示灯 雙閃 双闪 死火燈 三角形 路況 路况 前方事故 전방 위험 비상등 비상 경고등 삼각형 사고 도로 정차 차량 커넥티드 세이프티",copy:[
   ["Hazard lights ahead","Look well ahead, ease off the accelerator and leave more room. Be ready for slow or stopped traffic.","On cars with connected road alerts, this triangle can mean another vehicle ahead has switched on its hazard lights. The alert cannot tell you why the lights are on or whether the road is clear."],
   ["前方車輛開啟危險警告燈","留意前方，放鬆油門並拉開跟車距離。前方車輛可能慢駛或停下，請準備煞車。","配備聯網路況提示的車輛顯示這個三角形時，可能是前方有車開啟了危險警告燈（死火燈）。提示無法說明對方開燈的原因，也無法確認道路是否暢通。"],
   ["前方车辆开启双闪","注意前方，松开油门并拉开跟车距离。前方车辆可能正在减速或已经停车，请准备刹车。","配备联网路况提醒的车辆显示这个三角形时，可能是前方有车开启了危险报警闪光灯（双闪）。提示无法说明对方开灯的原因，也无法确认道路是否畅通。"],
   ["전방 차량 비상등 알림","멀리 앞을 살피고 가속 페달에서 발을 떼며 차간거리를 늘리세요. 서행하거나 멈춘 차량에 대비하세요.","도로 정보를 공유하는 차량에서 이 삼각형은 전방의 다른 차량이 비상등을 켰다는 알림일 수 있습니다. 비상등을 켠 이유나 도로가 다시 안전해졌는지까지는 알 수 없습니다."]
  ]},
  {id:"speed-sign",colors:["white","red"],aliases:"BMW MINI Volvo traffic road sign information recognition speed limit info assistance warning exceeded flashing circle red ring round number 30 50 60 kmh mph overspeed speeding ISA RSI 速限 限速標誌 限速标志 道路標誌 道路标志 交通標誌 交通标志 超速 圓圈 圆圈 數字 数字 속도 제한 표지판 인식 도로 교통 과속 경고 숫자 원형",copy:[
   ["Speed limit sign","Check the posted limit and your actual speed. A flashing number or chime can warn that you’re over the detected limit. Slow down safely if needed.","A camera or map supplies the speed limit on the display. The car may miss a temporary sign or show an outdated limit. This sign alone does not mean the car will slow down for you."],
   ["限速標誌提示","核對路旁的限速標誌及實際車速。數字閃爍或響起提示音，可能表示車速超過系統偵測到的限制。需要時請安全減速。","車輛透過鏡頭或地圖取得限速資料，可能漏讀臨時標誌或顯示過時的限制。單憑這個標誌，無法確定車輛會否自動減速。"],
   ["限速标志提醒","核对路旁的限速标志和实际车速。数字闪烁或响起提示音，可能表示车速超过系统检测到的限速。必要时请安全减速。","车辆通过摄像头或地图获取限速信息，可能漏读临时标志或显示过时的限速。仅凭这个标志，无法确定车辆是否会自动减速。"],
   ["제한 속도 표지","도로 표지판과 실제 속도를 확인하세요. 숫자가 깜빡이거나 알림음이 울리면 차량이 인식한 제한 속도를 넘었을 수 있습니다. 필요하면 안전하게 감속하세요.","카메라나 지도에서 가져온 제한 속도입니다. 임시 표지판을 놓치거나 이전 속도 제한이 표시될 수 있습니다. 이 표시만으로 차량이 알아서 감속한다고 판단하지 마세요."]
  ]},
  {id:"descent",colors:["green","white","amber"],aliases:"BMW MINI Volvo Land Rover Range Rover HDC hill descent control downhill assist DAC car on slope mountain steep grade decline incline brake off road gradient 陡坡緩降 陡坡缓降 斜坡落斜 下坡輔助 下坡辅助 下斜 下坡控制 내리막 경사로 저속 주행 제어 장치 언덕 내리막길 급경사",copy:[
   ["Hill descent control (HDC)","Steer and watch your speed. If the light turns amber or a fault appears, be ready to brake yourself. Avoid steep descents if you cannot control the speed safely.","This feature can apply the brakes to hold a low speed downhill. Green usually means it’s working. White or grey can mean standby. An amber warning can mean that help is unavailable."],
   ["陡坡緩降控制（HDC）","控制方向並留意車速。若亮起黃燈或出現故障訊息，請準備自行煞車。若無法安全控制車速，請避免駛下陡坡。","下坡時，系統可自動煞車以維持低速。綠燈通常表示正在運作，白色或灰色可能表示待命，黃色警告則可能表示輔助功能已無法使用。"],
   ["陡坡缓降控制（HDC）","控制方向并留意车速。如果亮起黄灯或出现故障信息，请准备自行刹车。若无法安全控制车速，请避免驶下陡坡。","下坡时，系统可自动制动以保持低速。绿灯通常表示正在工作，白色或灰色可能表示待命，黄色警告则可能表示辅助功能无法使用。"],
   ["경사로 저속 주행 제어 (HDC)","직접 조향하며 속도를 확인하세요. 황색 경고등이 켜지거나 고장 안내가 뜨면 직접 제동할 준비를 하세요. 안전하게 속도를 조절하기 어렵다면 가파른 내리막을 피하세요.","내리막에서 자동으로 브레이크를 작동해 낮은 속도를 유지하는 기능입니다. 보통 녹색은 작동 중이고 흰색이나 회색은 대기 상태입니다. 황색 경고는 기능을 사용할 수 없다는 뜻일 수 있습니다."]
  ]},
  {id:"info",colors:["amber"],aliases:"Volvo information message symbol letter i lower case lowercase square box circle dashboard see display notification driver read text information center orange yellow 資訊 信息 訊息 提示 字母 方框 圓圈 圆圈 儀表 仪表 提醒 메시지 표시 정보 안내 알림 아이 글자 사각형",copy:[
   ["Information message","Read the message and check for a second warning when safe. If the display tells you to stop, pull over safely and follow its instructions.","The small letter i draws your attention to a message. The wording and any other symbol tell you which system needs attention and how urgently you need to act."],
   ["儀錶訊息提示","請在安全時閱讀訊息，並查看有沒有其他警告燈。若儀錶指示你停車，請安全靠邊停車並依照指示處理。","小寫字母 i 提醒你查看訊息。訊息內容及同時亮起的其他符號，會告訴你哪個系統需要注意，以及是否要立即處理。"],
   ["仪表信息提示","请在安全时阅读信息，并查看是否有其他警告灯。如果仪表指示停车，请安全靠边停车并按照指示处理。","小写字母 i 提醒你查看信息。信息内容和同时亮起的其他符号会告诉你哪个系统需要注意，以及是否要立即处理。"],
   ["계기판 안내 메시지","안전할 때 메시지를 읽고 다른 경고등도 살펴보세요. 정차하라는 안내가 나오면 안전한 곳에 차를 세우고 지시를 따르세요.","소문자 i는 확인해야 할 메시지가 있다는 표시입니다. 메시지와 함께 켜진 다른 표시를 보면 어느 장치에 주의해야 하는지, 얼마나 급한 상황인지 알 수 있습니다."]
  ]}
 ];
 // Representative instrument markings, kept steady even on entries about flashing lights.
 const path=(d,extra="")=>'<path d="'+d+'" '+extra+'/>';
 const solid=d=>path(d,'fill="currentColor" stroke="none"');
 const dot=(x,y,r)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="currentColor" stroke="none"/>';
 const ring=(x,y,r)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'"/>';
 const label=(s,x,y,size)=>'<text x="'+x+'" y="'+y+'" font-family="Arial,sans-serif" font-weight="800" text-anchor="middle" fill="currentColor" stroke="none" font-size="'+size+'">'+s+'</text>';
 const bang=(x=40,y=32)=>'<g transform="translate('+x+' '+y+')">'+solid('M-3 -13H3L2 4H-2Z')+dot(0,10,3.1)+'</g>';
 const brakes=ring(40,32,22)+path('M18 10Q0 32 18 54M62 10Q80 32 62 54');
 const temp=path('M33 30V11a5 5 0 0 1 10 0v19a11 11 0 1 1-10 0M44 12h10m-10 7h7m-7 7h10M12 55q7-6 14 0t14 0t14 0t14 0')+dot(38,40,5);
 const headlight=path('M44 14Q36 32 44 50C82 50 82 14 44 14Z');
 const fog=headlight+path('M8 21l25-6M8 35l25-6M8 49l25-6M22 8C6 19 35 39 18 56');
 const body=path('M11 48V33L18 26L25 13H55L62 26L69 33V48H11ZM18 26H62M20 37h7m26 0h7M19 49v6h6v-6m30 0v6h6v-6');
 const wheelGear=path(Array.from({length:40},(_,i)=>{
   const a=(i-1)*Math.PI/20,r=i%4<2?29:24;
   return (i?"L":"M")+(40+r*Math.cos(a)).toFixed(1)+" "+(32+r*Math.sin(a)).toFixed(1);
 }).join("")+"Z",'stroke-width="3"');
 const symbols={
  cel:path('M11 22H21L27 15H48L54 22H61V31H65L70 24H75V50H70L65 43H61V52H31L22 44H11ZM37 14V7M27 7H47M11 33H5M5 25V41'),
  tpms:path('M20 9C19 20 9 23 10 39Q11 50 19 51H61Q69 50 70 39C71 23 61 20 60 9M20 52v4m10-4v4m10-4v4m10-4v4m10-4v4')+bang(40,29),
  brake:brakes+bang(),abs:brakes+label("ABS",40,38,17),park:brakes+label("P",40,43,31),
  charge:path('M9 17H71V52H9ZM17 17V11H28V17M52 17V11H63V17M17 33H30M49 33H62M55.5 26.5V39.5'),
  oil:path('M18 25h25l20-9 7 6-8 1-18 24H19L5 33V22h9l8 6M33 24v-8M23 16h20')+solid('M69 32Q56 50 69 52Q82 50 69 32'),
  hot:temp,cold:temp,
  srs:dot(23,11,7)+dot(55,23,14)+path('M11 21L19 49H53M26 24L32 39H50L63 55','stroke-width="7"'),
  master:path('M36 10Q40 3 44 10L72 51Q75 56 68 56H12Q5 56 8 51Z')+bang(40,36),
  eps:ring(31,32,23)+ring(31,32,6)+path('M9 28L25 31M37 31L53 28M31 38V54')+bang(68,32),
  traction:'<g transform="translate(17 0) rotate(12 23 20) scale(.6)">'+body+'</g>'+path('M31 37C10 42 45 45 19 56M53 40C32 45 67 48 41 59'),
  belt:dot(40,10,7)+solid("M26 36V28Q26 20 33 20H48ZM54 28V43Q43 40 34 42ZM27 52Q40 47 53 52V60H27Z")+
    path("M19 46L61 16M18 50Q40 42 62 50","stroke-width='4'"),
  door:path('M25 20V13Q25 7 32 7H48Q55 7 55 13V20L73 31M55 25V54Q55 58 49 58H31Q25 58 25 53V25M25 20L7 31M30 18H50L47 25H33ZM32 43H48L50 50H30Z'),
  trans:wheelGear+ring(40,32,18)+bang(),
  awd:path('M15 16H65M15 48H65M40 16V48M13 8V24M67 8V24M13 40V56M67 40V56','stroke-width="6"')+'<rect x="22" y="24" width="36" height="16" fill="#142538" stroke="none"/>'+label('AWD',40,37,14),
  fuel:path('M12 55H49M17 55V10H44V55M24 18H37V29H24ZM45 30C62 30 45 51 60 51Q66 51 66 44V22L55 11M60 17V25L65 28'),
  washer:path('M6 27Q40 10 74 27L63 51Q40 41 17 51ZM40 44V7M38 40Q34 16 14 9M42 40Q46 16 66 9','stroke-dasharray="none"'),
  service:solid('M66 7L54 19L57 27L65 29L76 18Q78 40 56 38L24 58Q13 65 8 56Q4 48 12 44L43 25Q41 4 66 7Z')+'<circle cx="17" cy="51" r="4" fill="#142538" stroke="none"/>',
  key:ring(23,33,14)+dot(19,33,4)+path('M38 33H71V42M60 34V42'),
  bulb:path('M31 45V41Q31 38 26 33A19 19 0 1 1 54 33Q49 38 49 41V45ZM32 51H48M36 57H44M10 8L15 13M7 25H14M70 8L65 13M73 25H66')+bang(40,24),
  fcw:path('M5 23H17L24 31L32 34V43H5M75 23H63L56 31L48 34V43H75')+dot(17,44,6)+dot(63,44,6)+solid('M40 2L43 13L54 9L47 18L55 24L44 22L40 32L36 22L25 24L33 18L26 9L37 13Z'),
  lane:path('M5 55L21 8M75 55L59 8')+'<g transform="translate(17 12) scale(.575)">'+body+'</g>',
  blind:path('M7 26V12H25V42H7ZM55 23H73V54H55ZM32 30Q40 35 32 40M40 24Q54 35 40 46'),
  wear:ring(40,32,22)+path('M18 10Q0 32 18 54M62 10Q80 32 62 54','stroke-dasharray="11 9"'),
  security:'<g transform="translate(0 10) scale(.78)">'+body+'</g>'+path('M51 22H72V40H51ZM55 21V15a6.5 6.5 0 0 1 13 0V21'),
  hold:brakes+label('A',40,42,28),
  high:headlight+path('M8 14H31M8 26H31M8 38H31M8 50H31'),
  low:headlight+path('M8 24L31 14M8 36L31 26M8 48L31 38M8 60L31 50'),
  fog,'rear-fog':'<g transform="translate(80 0) scale(-1 1)">'+headlight+path('M8 17H33M8 32H33M8 47H33M22 8C6 19 35 39 18 56')+'</g>',
  signals:solid('M4 32L23 15V25H35V39H23V49ZM76 32L57 15V25H45V39H57V49Z'),
  cruise:path('M12 49A31 31 0 1 1 68 49M40 13V19M21 21L25 25M14 38H20M60 38H66M40 40L58 16')+dot(40,40,6),
  glow:path('M5 43H22C39 43 35 20 26 20C9 20 24 43 40 43C56 43 71 20 54 20C45 20 41 43 58 43H75'),
  dpf:path('M5 28H15L21 16H52V49H21L15 37H5M58 23Q62 20 66 23T74 23M58 33Q62 30 66 33T74 33M58 43Q62 40 66 43T74 43')+Array.from({length:9},(_,i)=>dot(28+8*(i%3),24+8*Math.floor(i/3),2.3)).join(''),
  ev:body+'<g transform="translate(40 37) scale(.58)">'+bang(0,0)+'</g>',
  range:path('M14 13H54V53H14ZM54 25H60V41H54ZM66 21V13M73 21V13M63 21H76V28Q69 40 63 28ZM69 34V49H58','stroke-width="3"')+solid('M36 18L22 36H32L29 48L46 29H36Z'),
  turtle:solid('M7 38L13 32C20 7 48 7 56 32L60 28C66 17 79 30 73 36Q68 40 63 38L54 45H19ZM19 44L16 53H26L30 45M42 45L47 53H56L53 43')+path('M14 37H54','stroke="#142538" stroke-width="2"'),
  ready:label('READY',40,39,21)
 };
 // Variants share their base shape but keep the distinct markings a driver sees.
 // Keep the assistance wheel visually distinct from the EPS warning with a bang.
 symbols.steering=ring(40,32,25)+ring(40,32,7)+path("M15 29Q24 27 33 30M65 29Q56 27 47 30M36 38L34 55M44 38L46 55");
 const leadCar='<g transform="translate(13 -3) scale(.675)">'+body+'</g>';
 symbols.shortGap=leadCar+path("M30 40H50");
 symbols.distance=leadCar+path("M30 40H50M24 49H56M17 58H63");
 symbols.adaptive='<g transform="translate(19 -2) scale(.52)">'+body+'</g>'+path("M12 56A28 23 0 0 1 68 56M40 33V38M21 40L25 44M59 40L55 44M40 55L50 41")+dot(40,55,4);
 const small=(id,x,y,scale)=>'<g transform="translate('+x+' '+y+') scale('+scale+')">'+symbols[id]+'</g>';
 // Mazda's brake support lamps share the same rear-end impact and left arrow.
 // Keep OFF alongside the arrow so the two lamps can be matched side by side.
 const impact=path("M4 20H12L20 27L25 29V37H5M36 37V29L45 27L53 19H65L71 27L76 29V37H36","stroke-width='3.6'")+
   dot(15,37,5)+dot(46,37,5)+dot(67,37,5)+solid("M29 1L33 11L44 7L38 17L46 21L35 22L30 32L26 22L16 18L24 14L20 6L28 11Z");
 const brakeArrow=solid("M57 44L42 53L57 62V57H75V49H57Z");
 symbols.sbs=impact+'<g transform="translate(-10 0)">'+brakeArrow+'</g>';
 symbols["sbs-off"]=impact+label("OFF",21,60,18)+brakeArrow;
 const overheadCar=path("M3 5Q3 1 8 1H16Q21 1 21 5V29Q21 33 16 33H8Q3 33 3 29ZM4 10H20M4 25H20","stroke-width='3.6'");
 symbols["bsm-off"]='<g transform="translate(8 4)">'+overheadCar+'</g><g transform="translate(51 24)">'+overheadCar+'</g>'+
   path("M33 34Q39 30 39 23M39 40Q48 33 48 22","stroke-width='3.8'")+label("OFF",24,58,21);
 symbols["fuel-door"]=solid("M2 32L19 21V43Z")+small("fuel",17,5,.86);
 symbols.level=small("oil",3,-1,.9)+path('M11 54q7-6 14 0t14 0t14 0t14 0');
 symbols.passenger=small("srs",11,0,.7)+label("OFF",40,59,18);
 symbols["esc-off"]=small("traction",9,-2,.77)+label("OFF",40,59,18);
 symbols.ice=Array.from({length:6},(_,i)=>path('M40 32V6M33 12L40 19L47 12','transform="rotate('+i*60+' 40 32)"')).join("");
 symbols.def=label("DEF",28,30,21)+solid("M63 7Q43 33 63 34Q83 33 63 7Z")+path('M11 41q7-6 14 0t14 0t14 0t14 0M11 53q7-6 14 0t14 0t14 0t14 0');
 symbols.start=path('M61 20A24 24 0 1 0 63 39M62 8L62 22L49 21')+label("A",40,42,29);
 symbols.sonar=label("P",18,46,38)+path("M36 24Q43 32 36 40M44 16Q58 32 44 48M54 9Q74 32 54 55M73 11V53");
 symbols["auto-beam"]=symbols.high+label("A",53,40,21);
 // Common cluster designs. Keep status indicators, disabled features and faults distinct.
 const lines=(top,bottom,size=19)=>label(top,40,27,size)+label(bottom,40,51,size);
 const wide=(s,size=20)=>label(s,40,32+size*.36,size);
 const offMark=id=>small(id,10,-2,.75)+label("OFF",40,61,20);
 const withBang=id=>small(id,-1,8,.75)+bang(69,32);
 const slimCar=path("M4 42V32L19 28L31 16H53L65 28L75 31V42H68M51 42H30M12 42H4M20 28H65")+
   ring(21,43,8)+ring(59,43,8);
 symbols.flat=lines("FLAT","TIRE",21);
 symbols["brake-assist"]=symbols.brake;
 symbols["abs-active"]=lines("ABS","ACTIVE",17);
 symbols["epb-fault"]=withBang("park");
 symbols["hold-fault"]=lines("AUTO","HOLD",21);
 symbols["rear-belt"]=[1,27,53].map(x=>small("belt",x-2,9,.37)).join("")+
   solid("M6 38H21L13.5 48ZM32 38H47L39.5 48ZM58 38H73L65.5 48Z");
 const shoe=solid("M13 13L28 9L38 25L59 32Q68 35 65 42L63 45H32L28 42V45H17L20 31Z")+
   path("M13 52H67M52 13H62M57 8V24M51 18L57 24L63 18","stroke-width='4'");
 symbols["shift-lock"]='<g transform="translate(9 7) scale(.78)">'+shoe+'</g>'+ring(40,32,28);
 symbols["brake-override"]=path("M18 5V13M61 5V13M5 13H31V29H5ZM53 13H69V45H53ZM12 20H24M61 20V37","stroke-width='3.7'")+
   path("M23 55L33 21Q35 13 43 14Q51 15 49 24L39 59ZM28 42L43 46","fill='#17283e' stroke-width='3.5'");
 symbols["key-ready"]=symbols.key;
 symbols["key-fault"]=withBang("key");
 symbols["key-battery"]=small("key",10,-3,.75)+path("M23 38H54V55H23ZM55 43H59V50H55")+solid("M28 43H34V50H28Z");
 symbols["gas-cap"]=path("M11 30L29 12L45 28L27 46ZM6 25L24 7M33 42Q51 69 64 54Q72 45 61 38M50 14H69V27H50Z")+
   path("M28 35L35 28M22 30L29 23","stroke-width='3'");
 symbols["fuel-sensor"]=withBang("fuel");
 symbols.hydrogen=small("fuel",11,-4,.71)+label("H₂",40,61,22);
 symbols["hydrogen-leak"]=path("M8 11H72V53H8Z")+wide("H₂",31);
 symbols.sunroof=slimCar+path("M36 10L55 5","stroke-width='5'");
 symbols.roof=path("M4 44V35L22 30L32 18M27 31H58L72 24M58 31L75 35V44H67M51 44H29M12 44H4M46 17Q59 1 73 15M72 7L73 16L63 16")+
   ring(20,45,8)+ring(59,45,8);
 symbols["trans-hot"]=wheelGear+path("M36 34V17a4 4 0 0 1 8 0V34a8 8 0 1 1-8 0ZM45 20H50M45 27H49","stroke-width='3.3'")+dot(40,41,4);
 symbols["at-park"]=label("A/T",28,40,24)+label("P",64,43,32);
 symbols["low-range"]=wide("4LO",30);
 symbols["diff-lock"]=path("M14 14H66M14 41H29M51 41H66M40 14V30M12 8V20M68 8V20M12 35V47M68 35V47","stroke-width='6'")+
   ring(40,41,12)+path("M35 36L45 46M35 46L45 36","stroke-width='3'");
 symbols["four-lock"]=label("4WD",40,24,23)+path("M8 31H72V55H8Z","stroke-width='3'")+label("LOCK",40,50,18);
 symbols.powertrain=wheelGear+small("service",18,14,.55);
 symbols.tow=lines("TOW","HAUL",22);
 symbols.sport=wide("SPORT",19);
 symbols.snow=label("SNOW",40,56,19)+small("ice",20,0,.50);
 symbols.eco=wide("ECO",28);
 symbols["ev-mode"]=lines("EV","MODE",21);
 symbols.custom=wide("CUSTOM",16);
 symbols.dtc=wide("DTC",29);
 symbols["fcw-off"]=offMark("fcw");
 symbols["blind-fault"]=wide("BSM",27);
 symbols["assist-fault"]='<g transform="translate(26 12) scale(1.18)">'+overheadCar+'</g>'+
   path("M13 18Q17 6 29 5M51 5Q63 6 67 18M13 46Q17 58 29 59M51 59Q63 58 67 46M7 22Q9 7 19 3M61 3Q71 7 73 22M7 42Q9 57 19 61M61 61Q71 57 73 42","stroke-width='3'");
 symbols["acc-fault"]=withBang("adaptive");
 symbols["acc-off"]=offMark("adaptive");
 symbols["lane-off"]=offMark("lane");
 symbols.limiter=small("cruise",8,-2,.8)+label("LIM",40,60,21);
 symbols.lamps=path("M26 14Q11 31 26 50H33V14ZM54 14Q69 31 54 50H47V14ZM6 15L13 20M4 32H11M6 49L13 44M74 15L67 20M76 32H69M74 49L67 44");
 symbols.afs=wide("AFS",28);
 symbols["auto-fault"]=withBang("auto-beam");
 // Secondary designs share the same advice and URL. Keep one primary tile per guide.
 symbols.hood=slimCar+path("M18 28L4 13");
 symbols.hatch=slimCar+path("M53 16L74 7");
 symbols.laneLines=path("M8 56L26 7M72 56L54 7","stroke-dasharray='11 10'");
 symbols.mirrorCars='<g transform="translate(8 7)">'+overheadCar+'</g><g transform="translate(50 24)">'+overheadCar+'</g>'+
    path("M34 35Q40 30 40 23M39 41Q48 33 48 21","stroke-width='3.8'");
 symbols.keyCar=slimCar+small("key",24,20,.38);
 symbols.keySignal=small("key",8,18,.8)+path("M29 28Q40 19 51 28M21 21Q40 6 59 21M13 14Q40 -3 67 14","stroke-width='3.5'");
 symbols.serviceLift='<g transform="translate(8 -6) scale(.8)">'+slimCar+'</g>'+path("M10 38H70M40 38V56M15 56H65");
 symbols.roadIce=small("ice",23,19,.425)+path("M7 55L23 9M73 55L57 9");
 symbols.stabilityText=ring(40,32,25)+wide("TC",21)+path("M19 53L61 11");
 symbols.handbrakeBolt=brakes+solid("M40 15L29 35H39L36 49L52 28H42L49 15Z");
 // European cluster designs. Shared meanings keep a single guide and URL.
 symbols.stop=wide("STOP",25);
 symbols["air-suspension"]='<g transform="translate(0 1) scale(.76)">'+slimCar+'</g>'+
   path("M5 49H54M67 11V52M60 18L67 11L74 18M60 45L67 52L74 45","stroke-width='3.6'");
 symbols.epc=wide("EPC",32);
 const droplet=(x,y)=>solid("M"+x+" "+y+"q-10 14 0 14t0-14Z");
 symbols["diesel-water"]=small("fuel",-4,0,.93)+droplet(69,9)+droplet(69,27)+droplet(69,45);
 symbols["steering-lock"]=small("steering",-3,6,.81)+path("M48 35H74V57H48ZM53 35V27a8 8 0 0 1 16 0v8")+dot(61,44,3)+path("M61 44V50","stroke-width='3'");
 symbols["dampers"]='<g transform="rotate(30 40 32)">'+ring(40,7,4)+ring(40,57,4)+
   path("M40 11V28M34 28H46V49H34ZM40 49V53M28 16H52L28 23L52 30L28 37L52 44","stroke-width='3.2'")+'</g>';
 symbols["rpm-limit"]=bang(10,34)+path("M24 49A26 26 0 1 1 72 49M48 13V19M30 21L34 25M24 37H30M66 37H72M48 39L65 17")+dot(48,39,5);
 symbols["wiper-fault"]=path("M6 19Q40 1 74 19L62 53Q40 43 18 53ZM42 46L24 21M25 33L34 26")+dot(42,47,3.8);
 symbols["rain-sensor"]=headlight+path("M32 19H23M31 31H18M32 43H23M17 11Q-3 32 17 53M22 18Q9 32 22 46","stroke-width='3.5'");
 symbols["ev-sound"]='<g transform="translate(15 6) scale(.68)">'+slimCar+'</g>'+
   solid("M5 10H11L20 3V25L11 18H5Z")+path("M25 9Q30 14 25 19M31 4Q41 14 31 24","stroke-width='3'")+label("OFF",40,60,20);
 symbols.fatigue=path("M13 23H57V33Q57 48 42 48H28Q13 48 13 33ZM57 26H63C76 26 71 41 56 41M10 55H64M26 15C32 10 22 8 27 4M37 15C43 10 33 8 38 4M48 15C54 10 44 8 49 4");
 symbols.sos=label("SOS",40,54,28)+dot(40,21,3)+path("M29 21Q40 10 51 21M22 14Q40 -3 58 14","stroke-width='3.6'");
 symbols.slippery=path("M40 5L75 58H5Z")+small("traction",19,21,.525);
 symbols["hazard-ahead"]=path("M39 12L69 58H9ZM39 28L54 50H24Z")+ring(62,16,12)+'<g transform="translate(51 7) scale(.28)">'+body+'</g>';
 symbols["speed-sign"]='<circle cx="40" cy="32" r="27" fill="#fff" stroke="#ec3e45" stroke-width="5"/><g color="#142031">'+wide("50",29)+'</g>';
 symbols.descent='<g transform="translate(41 24) rotate(24) scale(.82) translate(-40 -32)">'+slimCar+'</g>'+path("M5 28L75 59");
 symbols.info=path("M23 7H57Q65 7 65 15V49Q65 57 57 57H23Q15 57 15 49V15Q15 7 23 7Z")+dot(40,19,3.5)+path("M35 29H40V46M34 46H46","stroke-width='5'");
 symbols.startOff=symbols.start+path("M15 55L65 9");
 const alternates={
  start:["startOff"],"steering-lock":["eps"],
  door:["hood","hatch"],lane:["laneLines"],blind:["mirrorCars"],security:["keyCar"],key:["keySignal"],
  service:["serviceLift"],ice:["roadIce"],"esc-off":["stabilityText"],"epb-fault":["handbrakeBolt"]
 };
 function icon(id,color){
  return '<svg class="wl-lamp wl-'+color+'" viewBox="0 0 80 64" fill="none" stroke="currentColor" stroke-width="4.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+symbols[id]+'</svg>';
 }

 const tones={
  red:["Red","紅色","红色","빨간색","red 紅 红 빨강 빨간 빨간색 적색 빨간불 붉은 붉은색"],
  amber:["Yellow","黃色","黄色","노란색","amber yellow orange gold 黃 黄 橙 노랑 노란 노란색 노란불 황색 주황 주황색 오렌지색 호박색"],
  blue:["Blue","藍色","蓝色","파란색","blue 藍 蓝 파랑 파란 파란색 청색 파란불 푸른색"],
  green:["Green","綠色","绿色","녹색","green 綠 绿 녹색 초록 초록색 초록불 녹색등"],
  white:["White","白色","白色","흰색","white grey gray 白 灰 흰색 흰 흰불 하얀 하얀색 백색 회색"]
 };
 const copy={
  "wl-kicker":["Dashboard symbols","儀錶板符號","仪表盘符号","계기판 경고등"],
  "wl-question":["What does this","這個符號","这个符号","이 표시는"],
  "wl-highlight":["symbol mean?","代表甚麼？","代表什么？","무슨 뜻인가요?"],
  "wl-intro":["Park safely before looking up a symbol. Match its shape and colour, then check whether it’s flashing or steady.","請先在安全地方停車，再按圖案和顏色查找，留意燈號是閃爍還是長亮。","请先在安全的地方停车，再按图案和颜色查找，留意灯光是闪烁还是常亮。","안전한 곳에 주차한 뒤 표시를 찾아보세요. 모양과 색상을 맞춰 보고 깜빡이는지 계속 켜져 있는지 확인하세요."],
  "wl-note":["Many lights come on briefly at startup for a self-check. Symbols vary by model. Follow your vehicle’s messages and owner’s manual first.","啟動時多個燈號短暫亮起，通常是系統自檢。不同車款的圖案會有差異，請以車輛提示和車主手冊為準。","启动车辆时多盏灯短暂亮起，通常是系统自检。不同车型的图案会有差异，请以车辆提示和车主手册为准。","시동을 걸 때는 자체 점검을 위해 여러 표시등이 잠시 켜질 수 있습니다. 표시 모양은 차종에 따라 다릅니다. 차량 메시지와 사용설명서의 지시를 우선 따르세요."],
  "wl-empty":["No matches. Try a shape like “triangle” or remove a colour filter.","找不到相符燈號。試試「三角形」等形狀，或取消顏色篩選。","找不到匹配灯号。试试“三角形”等形状，或取消颜色筛选。","일치하는 표시가 없습니다. ‘삼각형’처럼 모양으로 검색하거나 색상 필터를 해제해 보세요."],
  "wl-all":["See all dashboard symbols","查看所有儀錶板符號","查看全部仪表盘符号","계기판 경고등 전체 보기"]
 };
 const el=id=>document.getElementById("ln-wl-"+id);
 const node=(tag,cls,value)=>{
  const n=document.createElement(tag);n.className=cls;if(value)n.textContent=value;return n;
 };
 const hashFor=(key,l)=>"#lights"+(key?"-"+key:"")+["","-tc","-sc","-ko"][l];
 const tokens=s=>s.normalize("NFKC").toLowerCase().replace(/\ba\s*\/\s*t\b/g,"at").match(/[a-z0-9]+|[가-힣]+|[\u3400-\u9fff]|!/g)||[];
 const ignored=new Set("a an the on in with and or of indicator indicators my is car dashboard dash light lights warning warnings symbol symbols icon like shaped looks 燈 灯 號 号 有 的 色 警 示 告 계기판 경고 경고등 표시등 표시 램프 아이콘 모양".split(" "));
 const colourTerms=new Map(Object.entries(tones).flatMap(([id,t])=>tokens(t[4]).map(word=>[word,id])));
 // Instrument labels are literal markings, including short versions used in the US and Canada.
 const markings={
  epc:["EPC"],stop:["STOP"],fatigue:["ATTENTION ASSIST","TAKE A BREAK"],sos:["SOS NOT READY","eCall"],
  dampers:["DCC"],"ev-sound":["AVAS"],descent:["HDC"],"air-suspension":["VEHICLE TOO HIGH"],def:["AdBlue","UREA"],
  cel:["CHECK","CHECK ENGINE"],tpms:["LOW TIRE PRESSURE"],brake:["BRAKE"],abs:["ABS","ANTILOCK","ABS 4x4"],
  charge:["MAIN"],oil:["LOW OIL PRESSURE"],level:["OIL LEVEL","MIN"],hot:["HOT COOLANT TEMP"],srs:["SRS","AIR BAG"],
  "rear-belt":["REAR SEAT BELTS"],eps:["PS","EPS"],traction:["LOW TRAC","TCS","ESC","ESP","DSC"],"esc-off":["ESC OFF","ESP OFF","TRAC OFF","TCS OFF"],
  park:["PARK"],"epb-fault":["EPB"],belt:["PASS"],door:["DOOR AJAR","HOOD OPEN","TRUNK OPEN"],
  trans:["AT","A/T CHECK"],"trans-hot":["AT OIL TEMP","A/T TEMP"],awd:["AWD!","SERV AWD","4WD!"],
  "low-range":["4 LOW","4WD LOW","4x4 LOW"],"four-lock":["4WD LOCK","AWD LOCK"],"diff-lock":["DIFF LOCK"],
  "gas-cap":["CHECK GAS CAP","CLOSE GAS CAP"],washer:["LOW WASHER FLUID"],service:["MAINT REQD","SERVICE"],
  key:["NO KEY","KEY NOT DETECTED"],"key-battery":["KEY BATTERY LOW"],"key-fault":["KEY SYSTEM FAULT"],
  fcw:["FCW","PCS","AEB"],"fcw-off":["PCS OFF","AEB OFF"],lane:["LDW","LDWS","LDA","LKA"],"lane-off":["LDW OFF","LKA OFF"],
  "bsm-off":["BSM OFF","BLIND SPOT MONITOR OFF"],"blind-fault":["CHECK BSM","BLIND SPOT UNAVAILABLE"],
  "assist-fault":["i-ACTIVSENSE"],hold:["AUTO H","AUTO HOLD","BRAKE HOLD","HOLD"],afs:["AFS OFF","AFLS"],
  "auto-beam":["AUTO","AHB","HBA"],cruise:["CRUISE","CRUISE MAIN","CRUISE CONTROL","SET"],
  adaptive:["ACC","DRCC","MRCC"],"acc-off":["ACC OFF"],"acc-fault":["ACC UNAVAILABLE"],
  sport:["PWR MODE","SPORT MODE"],eco:["ECO MODE","ECON","ECO+"],tow:["TOW"],dpf:["DPF","GPF","OPF"]
 };
 const searchWords=s=>tokens(s.replace(/\blights? on\b/gi,"position lights").replace(/\bcheck oil\b/gi,"oil")).filter(t=>!ignored.has(t));
 const searchable=new Map(entries.map(r=>{
  const labels=[...r.copy.map(c=>c[0]),...(markings[r.id]||[])];
  const words=[...new Set(tokens([r.id,r.aliases,...labels].join(" ")))];
  return [r.id,{words,labels:labels.map(s=>searchWords(s).join(" "))}];
 }));
 // Prefer literal markings, then complete words, then partial words as the driver types.
 // Colour filters are separate, so an alias can never give a lamp an unsupported shade.
 function matches(terms){
  const text=terms.filter(t=>!colourTerms.has(t)),phrase=text.join(" ");
  const colours=terms.filter(t=>colourTerms.has(t)).map(t=>colourTerms.get(t));
  if(filter)colours.push(filter);
  const exact=[],whole=[],partial=[];
  for(const entry of entries){
   if(!colours.every(c=>entry.colors.includes(c)))continue;
   const {words,labels}=searchable.get(entry.id);
   if(phrase&&labels.includes(phrase))exact.push(entry);
   else if(text.every(t=>words.includes(t)))whole.push(entry);
   else if(text.every(t=>words.some(w=>w.startsWith(t))))partial.push(entry);
  }
  return exact.length||whole.length?[...exact,...whole]:partial;
 }
 let language=0,filter="",single="",compact=false;
 const expanded=new Set();
 const standby=["Standby","待命","待命","대기 중"],holding=["Speed set","車速已設定","车速已设置","속도 설정됨"];
 const comparisons={
  sbs:[["Steady · Check message","長亮 · 查看提示","常亮 · 查看提示","계속 켜짐 · 안내 확인"],["Flashing · System active","閃爍 · 系統介入","闪烁 · 系统介入","깜빡임 · 작동 중"]],
  cruise:[standby,holding],adaptive:[standby,holding],
  steering:[["Waiting","等待輔助","等待辅助","대기 중"],["Helping steer","轉向輔助中","转向辅助中","조향 보조 중"]],
  distance:[["Shorter gap","較短車距","较短车距","짧은 간격"],["Longer gap","較長車距","较长车距","긴 간격"]]
 };
 function statusExamples(id,tone,l){
  const pair=node("div","wl-states"),gap=id==="distance";
  for(const [i,labels] of comparisons[id].entries()){
   const item=node("div","wl-state"),lamp=node("span","wl-illustration");
   const shade=gap?tone:id==="sbs"?["amber","red"][i]:["white","green"][i];
   lamp.innerHTML=icon(gap&&!i?"shortGap":id,shade);
   item.append(lamp,node("span","wl-state-key",gap?[["1 bar","1 格","1 格","1칸"],["3 bars","3 格","3 格","3칸"]][i][l]:tones[shade][l]),node("strong","",labels[l]));
   pair.append(item);
  }
  return pair;
 }
 function card(r,tone){
  const l=language,[title,action,why]=r.copy[l];
  if(compact&&!single){
   const link=node("a","wl-tile"),symbol=node("span","wl-screen");
   link.href=hashFor(r.id,l);
   link.setAttribute("aria-label",title+" · "+tones[tone][l]);
   symbol.innerHTML=icon(r.id,tone);
   link.append(symbol,node("span","wl-tile-name",title));
   return link;
  }
  const article=node("article","wl-card");
  article.setAttribute("data-light",r.id);
  const face=node("div","wl-face"),name=node("div","wl-name"),screen=node("div","wl-screen");
  screen.innerHTML=icon(r.id,tone);
  const shades=r.colors.map(c=>tones[c][l]).join(" / ");
  name.append(node("h2","",title),node("span","wl-colour",shades));
  face.append(screen,name);
  const details=node("details","wl-detail"),summary=node("summary","",["What it means","燈號解說","灯号说明","표시의 의미"][l]);
  details.open=!!single||expanded.has(r.id);
  details.ontoggle=()=>{
   if(single||details.isConnected===false)return;
   if(details.open)expanded.add(r.id);else expanded.delete(r.id);
  };
  const button=node("button","wl-copy",["Copy link to this symbol","複製此符號連結","复制此符号链接","이 표시의 링크 복사"][l]);
  button.type="button";
  const feedback=node("span","wl-feedback");feedback.setAttribute("role","status");
  button.onclick=async()=>{
   const url="https://driveforma.ai/lane"+hashFor(r.id,l);
   try{
    await navigator.clipboard.writeText(url);
    feedback.textContent=["Link copied","已複製連結","链接已复制","링크가 복사되었습니다"][l];
   }catch{feedback.textContent=url}
  };
  button.setAttribute("aria-label",button.textContent+" · "+title);
  summary.setAttribute("aria-label",summary.textContent+" · "+title);
  details.append(summary,node("p","",why));
  if(comparisons[r.id])details.append(statusExamples(r.id,tone,l));
  if(markings[r.id]||alternates[r.id]){
   const block=node("div","wl-markings"),strip=node("div","wl-words wl-"+tone);
   block.append(node("span","",["You may also see","其他常見顯示方式","其他常见显示方式","다른 표시 예시"][l]));
   for(const variant of alternates[r.id]||[]){
    const lamp=node("span","wl-variant");
    lamp.innerHTML=icon(variant,tone);
    strip.append(lamp);
   }
   for(const mark of markings[r.id]||[])strip.append(node("span","",mark));
   block.append(strip);
   details.append(block);
  }
  details.append(button,feedback);
  article.append(face,node("p","wl-action",action),details);
  return article;
 }
 function results(){
  const l=language,query=el("query");
  const terms=searchWords(query.value.replace(/(경고등|표시등)(?=\s|$)/g," ").replace(/[感驚惊][嘆叹][號号]|느낌표/g,"!"));
  const found=single?entries.filter(r=>r.id===single):matches(terms);
  for(const b of el("filters").children)b.setAttribute("aria-pressed",String(b.value===filter));
  el("clear").hidden=!query.value;
  const n=found.length;
  el("total").textContent=[n+(n===1?" symbol":" symbols"),n+" 個燈號",n+" 个灯号","표시 "+n+"개"][l];
  el("empty").hidden=!!n;
  const mode=el("mode");
  mode.textContent=(compact?["Show advice","查看處理方法","查看处理方法","대처 방법 보기"]:["Match by shape","按圖案查找","按图案查找","모양으로 찾기"])[l];
  mode.hidden=!!single;
  el("grid").className="wl-grid"+(single?" wl-single":compact?" wl-tiles":"");
  el("grid").replaceChildren(...found.map(r=>{
   const tone=single?r.colors[0]:filter||terms.map(t=>colourTerms.get(t)).find(Boolean)||r.colors[0];
   return card(r,tone);
  }));
 }
 function open(l,key="",reset=true){
  const backToShapes=compact&&single&&!key;
  language=l;single=key;
  const item=single&&entries.find(r=>r.id===single);
  if(single&&!item)return false;
  const q=el("query");
  if(reset&&!single){q.value="";filter="";compact=!!backToShapes;expanded.clear()}
  for(const [id,strings] of Object.entries(copy))document.getElementById("ln-"+id).textContent=strings[l];
  const title=item?item.copy[l][0]:copy["wl-kicker"][l];
  document.title=title+" · lane. by DriveForma";
  el("all").href=hashFor("",l);el("all").hidden=!single;

  if(single){
   el("question").textContent=["What to","處理","处理","지금"][l];
   el("highlight").textContent=["do now","方法","方法","할 일"][l];
   el("intro").textContent=["Read when safely parked. Follow your car’s display and manual first.","請在安全停車後閱讀，並以儀錶提示及車主手冊為準。","请在安全停车后阅读，并以仪表提示及车主手册为准。","안전한 곳에 주차한 뒤 읽으세요. 계기판 안내와 사용설명서의 지시를 우선 따르세요."][l];
  }
  el("note").hidden=el("info").hidden=!!single;
  el("tools").hidden=el("total").hidden=!!single;
  el("mode").onclick=()=>{compact=!compact;results()};
  q.placeholder=["Search “yellow !”, ABS, flashing…","搜尋「黃色感嘆號」、ABS、閃爍…","搜索“黄色感叹号”、ABS、闪烁…","‘노란색 느낌표’, ABS, 깜빡임 등 검색"][l];
  q.setAttribute("aria-label",["Search dashboard symbols","搜尋儀錶板符號","搜索仪表盘符号","계기판 경고등 검색"][l]);
  q.oninput=results;
  const clear=()=>{q.value="";q.focus();results()};
  q.onkeydown=e=>{if(!e.isComposing&&e.key==="Escape"){e.preventDefault();clear()}};
  el("clear").onclick=clear;
  el("clear").setAttribute("aria-label",["Clear search","清除搜尋","清除搜索","검색어 지우기"][l]);
  el("filters").setAttribute("aria-label",["Filter by colour","按顏色篩選","按颜色筛选","색상별로 보기"][l]);
  el("filters").replaceChildren(...["",...Object.keys(tones)].map(c=>{
   const b=node("button",c?"wl-"+c:"",c?tones[c][l]:["All","全部","全部","전체"][l]);
   b.type="button";b.value=c;b.onclick=()=>{filter=filter===c?"":c;results()};return b;
  }));
  results();
  return true;
 }
 return {open,hashFor};
})();
