"use strict";
// This public catalogue is loaded only when the dashboard guide is opened.
// Each row holds [name, action, explanation] in English, Hant and Hans.
// Preserve IDs. Customers may have saved a link to an individual symbol.
window.LaneLights = (() => {
 const entries = [
  {id:"cel",colors:["amber"],aliases:"check engine light service soon MIL malfunction indicator blinking flashing steady motor emissions misfire yellow solid 引擎燈 故障燈 发动机灯 故障灯 閃爍 闪烁 常亮 emission",copy:[
   ["Check engine (CEL)","Flashing while driving, shaking or losing power? Ease off, pull over safely away from dry grass, switch off and get help. A steady light with normal driving calls for a prompt check.","The car has detected an engine or emissions problem. A flashing light often means a misfire, when a cylinder fails to burn its fuel properly. Unburned fuel can overheat the catalytic converter, the part that cleans up exhaust gases. A technician can read the stored fault codes and test for the cause."],
   ["引擎故障燈（CEL）","行車時燈號閃爍、車身抖動或動力下降？請放鬆油門，在遠離乾草的安全位置停車，熄匙求助。若燈號長亮而行車如常，請盡快檢修。","車輛偵測到引擎或廢氣控制系統異常。燈號閃爍常表示汽缸失火，也就是汽缸內的燃油未能正常燃燒。未燃燒的燃油進入排氣管，可令淨化廢氣的催化轉換器過熱受損。技師可讀取故障碼，再做測試找出原因。"],
   ["发动机故障灯（CEL）","行驶中灯光闪烁、车身抖动或动力下降？请松开油门，在远离干草的安全位置停车，熄火求助。若灯光常亮且行驶正常，请尽快检修。","车辆检测到发动机或排放控制系统异常。灯光闪烁常表示气缸失火，也就是气缸内的燃油未能正常燃烧。未燃烧的燃油进入排气管，可能使净化尾气的三元催化器过热受损。技师可以读取故障码，再做测试找出原因。"]
  ]},
  {id:"tpms",colors:["amber"],aliases:"low tire tyre pressure tpm tpms flat horseshoe u shaped bowl exclamation point mark ! blinking flashing steady puncture 胎壓 胎压 馬蹄 马蹄 感嘆號 感叹号 驚嘆號 惊叹号 閃爍 闪烁 horse shoe shape sensor air",copy:[
   ["Tire pressure (TPMS)","A tire may be low. Slow down gently, stop somewhere safe and check all tires with a gauge. If a tire is flat, damaged or losing air quickly, call for roadside help.","A steady light usually means at least one tire is well below its recommended pressure. Even a tire that looks fine can overheat if driven with too little air. Use the cold pressure on the driver’s door label. Flashing for 60–90 seconds and then staying on often means a monitor fault, so check pressures manually and arrange service."],
   ["胎壓警示燈（TPMS）","可能有輪胎氣壓不足。請平穩減速，安全停車後用胎壓計逐一檢查輪胎。若輪胎已扁、破損或快速漏氣，請召道路救援。","燈號長亮通常表示至少一個輪胎的氣壓明顯偏低。即使外觀看來正常，胎壓不足的輪胎在行駛時也可能過熱。冷胎標準氣壓見駕駛座車門框標籤。若閃爍 60 至 90 秒後長亮，監測系統可能有故障，請自行量度胎壓並安排檢修。"],
   ["胎压警告灯（TPMS）","可能有轮胎气压不足。请平稳减速，安全停车后用胎压计逐一检查轮胎。若轮胎已瘪、破损或快速漏气，请联系道路救援。","灯光常亮通常表示至少一个轮胎的气压明显偏低。即使外观看起来正常，胎压不足的轮胎在行驶时也可能过热。冷胎标准气压见驾驶座车门框标签。若闪烁 60 至 90 秒后常亮，监测系统可能有故障，请手动测量胎压并安排检修。"]
  ]},
  {id:"brake",colors:["red"],aliases:"brake fluid BRAKE circle exclamation mark point ! round handbrake brakes ebd 迫力 煞車 剎車 刹车 制动 感嘆號 感叹号 圓圈 圆圈 煞車油 刹车油",copy:[
   ["Brake system","If the red light stays on with the parking brake released, stop safely and call for a tow. Your brakes could lose stopping power. Do not drive on.","Many cars use the same red light for the parking brake and the brakes you use to slow down. Low brake fluid or a fault in the system that carries pressure from the pedal to the wheels can trigger it. If ABS is lit too, the car may struggle to balance braking force between the wheels. The rear wheels could lock up unexpectedly."],
   ["煞車系統","放開手掣後紅燈仍亮，請立即安全停車並召拖車。煞車力可能減弱，切勿繼續行駛。","不少車款的手掣和腳掣共用同一盞紅燈。煞車油不足，或把踏板壓力傳到車輪的液壓系統故障，都可能令燈號亮起。如果 ABS 燈也亮起，車輛可能無法正常分配前後輪的煞車力。後輪有機會突然鎖死。"],
   ["制动系统","松开驻车制动后红灯仍亮，请立即安全停车并叫拖车。制动力可能减弱，切勿继续行驶。","很多车型的驻车制动和行车制动共用同一盏红灯。刹车油不足，或将踏板压力传到车轮的液压系统故障，都可能触发警告。如果 ABS 灯也亮起，车辆可能无法正常分配前后轮的制动力。后轮可能突然抱死。"]
  ]},
  {id:"abs",colors:["amber"],aliases:"anti lock antilock brakes circle round skidding 防鎖死 防抱死 煞車 刹车",copy:[
   ["Anti-lock brakes (ABS)","Red brake light on too, or braking feels different? Stop safely and get a tow. With ABS alone, the wheels could lock. Leave extra space and arrange prompt service.","When you brake hard, ABS rapidly adjusts pressure at each wheel to help you steer. A fault such as a bad wheel speed signal can switch that help off. If only the ABS light is on and the pedal feels normal, regular braking usually still works. A sudden stop on a wet road could still send the car into a skid."],
   ["防鎖死煞車（ABS）","紅色煞車燈也亮起，或煞車感覺異常？請安全停車並召拖車。若只有 ABS 燈亮，車輪仍可能鎖死，請增加車距並盡快檢修。","急煞時，ABS 迅速調節各車輪的煞車壓力，讓你仍可控制方向。若車輪轉速訊號異常，系統可能停止提供輔助。若只有 ABS 燈亮而腳掣感覺正常，一般仍可正常減速。但在濕滑路面急煞時，車輛可能打滑。"],
   ["防抱死制动（ABS）","红色刹车灯也亮起，或刹车感觉异常？请安全停车并叫拖车。若只有 ABS 灯亮，车轮仍可能抱死，请增大车距并尽快检修。","急刹时，ABS 快速调节各车轮的制动压力，帮助你控制方向。若车轮转速信号异常，系统可能停止提供辅助。若只有 ABS 灯亮且踏板感觉正常，通常仍能正常减速。但在湿滑路面急刹时，车辆可能打滑。"]
  ]},
  {id:"charge",colors:["red"],aliases:"battery plus minus generator alternator power 12v 12 volt car 充電 電池 电池 電瓶 电瓶 發電機 发电机",copy:[
   ["Charging system","If the battery symbol stays on while driving, the 12 V system may have stopped charging. Pull over safely, switch off and get help before the car loses power.","The 12 V battery supplies electricity to lights and control systems. On a gasoline engine, a broken drive belt or a faulty alternator can interrupt charging. A loose electrical connection can also cause the warning. The symbol alone cannot tell you whether the battery needs replacing."],
   ["充電系統","行駛中電池燈持續亮起，12 V 系統可能已停止充電。車輛可能突然失去動力，請盡快安全停車，熄匙求助。","12 V 電池為車燈及控制系統供電。汽油車的傳動皮帶斷裂或發電機故障，都可能令充電中斷。電線接頭鬆脫也可令燈號亮起。單憑這盞燈無法判斷是否需要更換電池。"],
   ["充电系统","行驶中电瓶灯持续亮起，12 V 系统可能已停止充电。车辆可能突然失去动力，请尽快安全停车，熄火求助。","12 V 电瓶为车灯及控制系统供电。汽油车的传动皮带断裂或发电机故障，都可能导致充电中断。电线接头松动也可能触发警告。仅凭这盏灯无法判断是否需要更换电瓶。"]
  ]},
  {id:"oil",colors:["red"],aliases:"oil pressure can genie lamp drip low engine 機油 机油 油壓 油压",copy:[
   ["Engine oil pressure","Pull over safely and switch off the engine immediately. Oil pressure may be dangerously low. Leave the engine off and call for help.","Oil needs pressure to reach moving parts inside the engine. If the flow stops, metal surfaces can rub together and cause serious damage in a very short time. Even a full dipstick cannot tell you whether oil is circulating. A routine oil change reminder is a separate message."],
   ["引擎機油壓力","請立即安全停車並關掉引擎。機油壓力可能已低至危險水平，切勿重新啟動，請召道路救援。","機油靠壓力流到引擎內的活動零件。若機油停止流動，金屬表面可能互相摩擦，在短時間內嚴重損壞。即使油尺顯示油量充足，也無法證明機油正常循環。定期換油是另一項提示。"],
   ["发动机机油压力","请立即安全停车并关闭发动机。机油压力可能已低至危险水平，切勿重新启动，请联系道路救援。","机油靠压力流到发动机内的活动部件。若机油停止流动，金属表面可能互相摩擦，在短时间内严重受损。即使油尺显示油量充足，也无法证明机油正在正常循环。定期换油是另一项提醒。"]
  ]},
  {id:"level",colors:["amber"],aliases:"engine oil level can drip low sensor min wavy line 機油 机油 油位 油量",copy:[
   ["Engine oil level","Low oil pressure or a red oil can? Stop safely, switch off and call for help. For an amber low-level alert, park safely, switch off and follow the manual’s oil check.","The amber oil can with MIN or a wavy line often means the engine is running low on oil. Too little oil can leave moving parts without enough lubrication. If the manual calls for a top-up, use the specified oil and stay below the maximum mark. A flashing light can indicate a faulty sensor on some cars, so get help if the reading is unclear."],
   ["機油油位","提示油壓低或亮起紅色油壺燈？立即安全停車，熄匙求助。若是黃色油位過低提示，請安全停車並關掉引擎，按手冊檢查油位。","黃色油壺配 MIN 或波浪線通常表示機油量偏低。機油太少可令活動零件缺乏潤滑。若按手冊指示需要補充，請使用指定機油，切勿超過上限。部分車款的燈號閃爍可能代表感應器故障，讀數不明時請求助。"],
   ["机油液位","提示油压低或亮起红色油壶灯？立即安全停车，熄火求助。若是黄色油位过低提示，请安全停车并关闭发动机，按手册检查油位。","黄色油壶配 MIN 或波浪线通常表示机油量偏低。机油太少可能使活动部件缺乏润滑。若按手册指示需要补充，请使用指定机油，切勿超过上限。部分车型的灯光闪烁可能代表传感器故障，读数不明时请立即求助。"]
  ]},
  {id:"hot",colors:["red"],aliases:"temperature thermometer water waves overheating hot coolant radiator heat 水溫 水温 高溫 高温 過熱 过热 冷卻液 冷却液 low level antifreeze",copy:[
   ["Coolant overheating","Pull over safely now. The engine may be overheating. Follow the dash instructions and get help. If you see steam, switch off, stay clear and leave the hood closed.","Coolant carries heat away from the engine. A leak or a failed cooling fan can let the temperature climb until the engine suffers serious damage. The red thermometer may also signal low coolant on some cars. Never open a hot radiator or coolant cap because pressurized liquid and steam can cause severe burns."],
   ["冷卻液過熱","立即安全停車，引擎可能過熱。請按儀錶指示處理並求助。若看見蒸氣，請熄匙、保持距離，切勿打開引擎蓋。","冷卻液負責帶走引擎的熱力。若冷卻液滲漏或散熱風扇故障，溫度可能不斷升高，令引擎嚴重受損。部分車款的紅色溫度計也可能表示冷卻液不足。高溫時切勿打開水箱或冷卻液壺蓋，受壓的熱液和蒸氣可造成嚴重燙傷。"],
   ["冷却液过热","立即安全停车，发动机可能过热。请按仪表指示处理并求助。若看到蒸汽，请熄火、保持距离，切勿打开引擎盖。","冷却液负责带走发动机的热量。若冷却液泄漏或散热风扇故障，温度可能不断升高，导致发动机严重受损。部分车型的红色温度计也可能表示冷却液不足。高温时切勿打开水箱或冷却液壶盖，带压的热液和蒸汽可能造成严重烫伤。"]
  ]},
  {id:"srs",colors:["red","amber"],aliases:"air bag airbag SRS restraint person seated ball passenger pretensioner 安全氣袋 安全氣囊 安全气囊 氣袋 气囊",copy:[
   ["Airbag system (SRS)","If the SRS light stays on, flashes or comes on while driving, the airbags or seat belt tighteners may fail in a crash. Stop safely and arrange immediate professional inspection. Never touch the wiring.","SRS stands for Supplemental Restraint System. In a crash, an airbag can cushion your head and chest while a device called a pretensioner pulls your belt snug. It’s normal for the light to come on briefly at startup while the car checks these parts, then go out. A separate passenger airbag OFF light tells you about the front passenger seat."],
   ["安全氣袋系統（SRS）","若 SRS 燈長亮、閃爍或在行車時亮起，碰撞時安全氣袋或安全帶預緊器可能失效。請安全停車並立即安排專業檢查，切勿觸碰線路。","SRS 是輔助保護系統。發生碰撞時，安全氣袋可為頭部和胸口提供緩衝，安全帶預緊器則會迅速收緊安全帶，讓身體貼穩座椅。啟動時車輛會檢查這些裝置，燈號短暫亮起再熄滅屬正常。另一盞乘客氣袋 OFF 燈只顯示前座乘客位的氣袋狀態。"],
   ["安全气囊系统（SRS）","若 SRS 灯常亮、闪烁或在行驶中亮起，碰撞时安全气囊或安全带预紧器可能失效。请安全停车并立即安排专业检查，切勿触碰线路。","SRS 是辅助约束系统。发生碰撞时，安全气囊可以为头部和胸部提供缓冲，安全带预紧器则会迅速收紧安全带，帮助身体贴稳座椅。启动车辆时系统会检查这些装置，灯光短暂亮起再熄灭属于正常现象。另一盏乘客气囊 OFF 灯只显示副驾驶座的气囊状态。"]
  ]},
  {id:"passenger",colors:["amber"],aliases:"passenger airbag air bag off person seat ball SRS deactivated 氣袋 氣囊 气囊 乘客 副駕駛 副驾驶 關閉 关闭",copy:[
   ["Passenger airbag OFF","OFF means the front passenger airbag is disabled. If an adult is sitting there and OFF stays lit, stop safely. Have them buckle into a suitable rear seat and arrange an inspection.","The car uses sensors to tell whether someone is in the front passenger seat. On some cars, OFF is normal with an empty seat. The way someone sits can affect the reading and leave them without protection from that airbag. Check the seating instructions in your manual and keep children under 13 properly restrained in the back."],
   ["乘客安全氣袋 OFF","OFF 表示前座乘客安全氣袋已停用。若有成人坐在該處而 OFF 仍亮，請安全停車，讓乘客改坐合適的後座並扣好安全帶，再安排檢修。","車輛透過感應器判斷前座乘客位是否有人。部分車款在座位無人時顯示 OFF 屬正常。乘客的坐姿可能影響感應結果，令氣袋無法在碰撞時提供保護。請查看手冊的乘坐指引，未滿 13 歲的兒童應坐在後座並使用合適的安全裝置。"],
   ["副驾驶安全气囊 OFF","OFF 表示副驾驶正面安全气囊已停用。若有成人坐在该处而 OFF 仍亮，请安全停车，让乘客改坐合适的后座并系好安全带，再安排检修。","车辆通过传感器判断副驾驶座是否有人。部分车型在座位无人时显示 OFF 属于正常现象。乘客的坐姿可能影响检测结果，导致气囊无法在碰撞时提供保护。请查看手册的乘坐说明，未满 13 岁的儿童应坐在后座并使用合适的安全装置。"]
  ]},
  {id:"master",colors:["amber","red"],aliases:"master general warning triangle exclamation mark point hazard ! caution attention 三角形 三角 感嘆號 感叹号 驚嘆號 惊叹号",copy:[
   ["Master warning","If you see STOP or notice a change in braking, steering or power, pull over safely and call for help. The triangle flags a message on the dash. Read it when safely parked.","Several systems share this warning light. For example, a message about the brakes needs a different response from a reminder about low washer fluid. Read the full message and look for a second warning symbol to identify which system needs attention. Follow the display and manual, and get help before driving on if the instructions are unclear."],
   ["主警示燈","若顯示 STOP，或煞車、轉向、動力有異常，請安全停車求助。三角形提示你有儀錶訊息，請安全停車後再查看。","多個系統共用這盞警示燈。例如，煞車系統故障與玻璃水不足，處理方法便不同。請閱讀完整訊息，並留意有沒有其他燈號，以確認是哪個系統發出警示。請按儀錶及手冊指示處理，若不清楚，請先求助再決定能否繼續行駛。"],
   ["主警告灯","若显示 STOP，或刹车、转向、动力出现异常，请安全停车求助。三角形提醒你有仪表信息，请安全停车后再查看。","多个系统共用这盏警告灯。例如，刹车系统故障与玻璃水不足，处理方式就不同。请阅读完整信息，并留意是否还有其他灯亮起，以确认是哪个系统发出警告。请按仪表和手册指示处理，若不清楚，请先求助再决定能否继续行驶。"]
  ]},
  {id:"eps",colors:["amber","red"],aliases:"power steering wheel EPS MDPS exclamation mark point ! heavy 方向盤 方向盘 軚盤 轉向 转向 感嘆號 感叹号",copy:[
   ["Power steering (EPS)","Keep both hands on the wheel and pull over safely. Steering assistance may be failing. If turning feels difficult or the warning stays on, get help before moving again.","Electric power steering uses a motor to help you turn the wheel. Without that help, even a familiar low-speed turn into a parking space can take much more force. On some cars, repeated tight turns can temporarily reduce assistance to protect the motor. Follow the dash message and have persistent or recurring warnings checked."],
   ["動力轉向（EPS）","請雙手握穩軚盤，安全靠邊停車。轉向輔助可能失效，若轉動軚盤費力或警示未消失，請先求助再決定能否起步。","電動轉向系統利用馬達協助你轉動軚盤。失去輔助後，即使只是低速轉入泊車位，也可能要用很大力氣。部分車款在連續大幅轉向後，會暫時減少輔助以保護馬達。請按儀錶提示處理，若警示持續或反覆出現，請安排檢修。"],
   ["转向助力（EPS）","请双手握稳方向盘，安全靠边停车。转向助力可能失效，若转动方向盘费力或警告未消失，请先求助再决定能否起步。","电动助力转向系统利用电机帮助你转动方向盘。失去助力后，即使只是低速转入停车位，也可能要用很大力气。部分车型在连续大幅转向后，会暂时减少助力以保护电机。请按仪表提示处理，若警告持续或反复出现，请安排检修。"]
  ]},
  {id:"traction",colors:["amber"],aliases:"stability control slippery car skid squiggly lines ESC ESP TCS DSC VSC traction slip OFF flashing 防滑 打滑 循跡 牵引力 穩定 稳定",copy:[
   ["Traction & stability","Flashing? The tires may be slipping. Ease off the accelerator and steer smoothly. If the light stays on, slow down and check for an OFF or fault message once safely parked.","The car can reduce power or brake individual wheels to help you stay on course. A brief flash as you pull away on snow usually means the system is helping. A steady light can mean that help is unavailable, making it easier to skid. Restore the system for normal driving if switched off and arrange service if the warning persists."],
   ["循跡及車身穩定系統","燈號閃爍時，輪胎可能正在打滑。請放鬆油門，平穩轉向。若燈號長亮，請減速，安全停車後查看有沒有 OFF 或故障提示。","車輛可減少動力或對個別車輪施加煞車力，協助你保持行車方向。在雪地起步時燈號短暫閃爍，通常表示系統正在協助防滑。長亮可能表示輔助功能失效，車輛較易打滑。若已關閉，請在正常行車前重新開啟。若警示持續，請安排檢修。"],
   ["牵引力与车身稳定系统","灯光闪烁时，轮胎可能正在打滑。请松开油门，平稳转向。若灯光常亮，请减速，安全停车后查看是否有 OFF 或故障提示。","车辆可以减少动力或对个别车轮施加制动力，帮助你保持行驶方向。在雪地起步时灯光短暂闪烁，通常表示系统正在帮助防滑。常亮可能表示辅助功能失效，车辆更容易打滑。若已关闭，请在正常行驶前重新开启。若警告持续，请安排检修。"]
  ]},
  {id:"esc-off",colors:["amber"],aliases:"skidding car squiggly traction stability tcs dsc esp esc off disabled slip slippery 防滑 打滑 關閉 关闭 穩定 稳定",copy:[
   ["Stability control OFF","OFF means some help with wheelspin or skidding is disabled. When safely parked, follow the manual to turn it back on for normal driving. Get it checked if OFF stays lit.","Stability control helps keep the car moving in the direction you steer. A button or a special driving mode can limit that help. For example, it can be harder to steer around a slippery bend with the system off. A flashing car symbol without OFF usually means the system is actively helping."],
   ["車身穩定系統 OFF","OFF 表示部分防滑功能已關閉。請在安全停車後按手冊指示重新開啟，以便正常駕駛。若 OFF 仍亮，請安排檢查。","車身穩定系統協助車輛沿你轉向的方向行駛。按下某個按鈕或選擇特定駕駛模式，可能會限制這項輔助。例如，關閉系統後，在濕滑的彎道上可能較難控制車輛。如果只有車形圖案閃爍而沒有 OFF，通常表示系統正在協助防滑。"],
   ["车身稳定系统 OFF","OFF 表示部分防滑功能已关闭。请在安全停车后按手册指示重新开启，以便正常驾驶。若 OFF 仍亮，请安排检查。","车身稳定系统帮助车辆沿你转向的方向行驶。按下某个按钮或选择特定驾驶模式，可能会限制这项辅助。例如，关闭系统后，在湿滑的弯道上可能更难控制车辆。如果只有车形图案闪烁而没有 OFF，通常表示系统正在帮助防滑。"]
  ]},
  {id:"park",colors:["red","amber"],aliases:"parking p park hand brake handbrake epb circle electronic flashing 手掣 手剎 手刹 駐車 驻车",copy:[
   ["Parking brake","A red P usually means the parking brake is on. If it won’t release or the red brake warning stays on after release, do not drive. Stop safely, keep the vehicle secure and call for help.","The parking brake holds the car still when parked. A steady P is usually normal until you release the brake. A flashing P or an amber EPB light can mean the electronic parking brake is having trouble applying or releasing. If the car might roll, keep your foot on the brake and get assistance."],
   ["泊車煞車（手掣）","紅色 P 通常表示已拉起手掣。若無法鬆開，或鬆開後紅色煞車警示燈仍亮，切勿繼續行駛。請安全停車，確保車輛不會溜動並求助。","手掣可在泊車後保持車輛靜止。放開手掣前，P 長亮通常屬正常。若 P 閃爍或黃色 EPB 燈亮起，電子手掣可能無法正常拉起或鬆開。如車輛可能溜動，請持續踩住腳掣並求助。"],
   ["驻车制动（手刹）","红色 P 通常表示已启用驻车制动。若无法松开，或松开后红色制动警告灯仍亮，切勿继续行驶。请安全停车，确保车辆不会溜动并求助。","驻车制动能在停车后保持车辆静止。松开手刹前，P 常亮通常属于正常现象。若 P 闪烁或黄色 EPB 灯亮起，电子手刹可能无法正常拉起或松开。如车辆可能溜动，请持续踩住刹车踏板并求助。"]
  ]},
  {id:"belt",colors:["red"],aliases:"seatbelt seat belt person buckle unbuckled safety 安全帶 安全带",copy:[
   ["Seat belt","Someone may be unbuckled. Stop safely and check every occupied seat before moving. If a belt won’t latch, leave that seat empty. Do not drive with a faulty driver’s belt.","A properly worn belt keeps you in place during a sudden stop or crash. The lap strap should sit low across your hips and the shoulder strap should cross the middle of your chest. A heavy bag on a passenger seat can trigger a reminder, so secure it elsewhere. If the alert continues with everyone buckled, have the buckle and seat sensor checked."],
   ["安全帶","可能有人未扣好安全帶。請安全停車，確認每位乘客和司機已扣好才起步。若帶扣無法扣緊，請勿使用該座位。司機的安全帶有故障時切勿駕駛。","正確佩戴安全帶有助在急停或碰撞時固定身體。腰帶應低繞髖部，肩帶應斜跨胸口中央。放在乘客座上的重袋也可能觸發提示，請移到其他位置並固定。若全部人扣好後仍有提示，請安排檢查帶扣和座椅感應器。"],
   ["安全带","可能有人未系好安全带。请安全停车，确认每位乘客和驾驶员已系好才起步。若带扣无法扣紧，请勿使用该座位。驾驶员的安全带有故障时切勿驾驶。","正确佩戴安全带有助于在急停或碰撞时固定身体。腰带应低绕髋部，肩带应斜跨胸部中央。放在乘客座上的重包也可能触发提醒，请移到其他位置并固定。若所有人系好后仍有提醒，请安排检查带扣和座椅传感器。"]
  ]},
  {id:"door",colors:["red","amber"],aliases:"open door trunk hood boot bonnet hatch tailgate liftgate ajar car 車門 车门 尾門 尾门 引擎蓋 后备箱",copy:[
   ["Door, hood or trunk open","Pull over safely. A door, the hood or the trunk may be unlatched. Secure it before driving again.","The diagram often highlights the panel to check. A bag strap caught in a door can stop the latch from catching, even if the door looks shut. A loose hood can lift and block your view. If a panel won’t latch or you can’t confirm it’s secure, call for help."],
   ["車門、引擎蓋或尾門未關好","請先安全靠邊停車。車門、引擎蓋或尾門可能未扣緊，確認關妥後才可繼續行駛。","儀錶上的車身圖通常會標出需要檢查的位置。例如背包帶夾在門縫，車門看似關好，鎖扣卻可能未扣實。引擎蓋若在行駛中掀起，會擋住視線。若無法扣緊或不確定是否關妥，請求助。"],
   ["车门、发动机盖或后备箱未关好","请先安全靠边停车。车门、发动机盖或后备箱盖可能没扣紧，确认关好后再行驶。","仪表上的车身图通常会标出需要检查的位置。例如背包带夹在门缝里，车门看似关好，锁扣却可能没扣紧。发动机盖如果在行驶中掀起，会挡住视线。如果无法扣紧或不确定是否关好，请寻求帮助。"]
  ]},
  {id:"trans",colors:["amber","red"],aliases:"gearbox gear cog transmission automatic AT temp powertrain exclamation point mark ! 波箱 變速箱 变速箱 齒輪 齿轮 感嘆號 感叹号",copy:[
   ["Transmission warning","Pull over safely and follow the display. The transmission may be overheating or failing. If it slips, jerks or says to stop, stay parked and call for help.","The transmission sends power to the wheels and selects the gear you need. If the engine revs rise but the car barely speeds up, a gear may be slipping. Driving on can cause more damage or leave you without power to the wheels. Follow your car’s cooling instructions, since some models require the engine to idle and others may require shutdown."],
   ["波箱警示燈","請安全靠邊停車，按照儀錶指示處理。波箱可能過熱或故障。如有打滑、換檔頓挫或停車警示，請勿繼續行駛，並聯絡救援。","波箱透過不同檔位將動力傳到車輪。例如引擎轉速上升，車速卻幾乎不變，可能是波箱打滑。繼續行駛可能加重損壞，甚至令車輪失去驅動力。冷卻方法因車款而異，有些要讓引擎怠速運轉，有些則要熄匙，請按車輛指示處理。"],
   ["变速箱警告灯","请安全靠边停车，按仪表提示处理。变速箱可能过热或出现故障。如有打滑、换挡顿挫或停车警告，请勿继续行驶，并联系救援。","变速箱通过不同挡位将动力传到车轮。例如发动机转速升高，车速却几乎不变，可能是变速箱打滑。继续行驶可能加重损坏，甚至让车轮失去驱动力。冷却方法因车型而异，有些需要让发动机怠速运转，有些则要熄火，请按车辆提示处理。"]
  ]},
  {id:"awd",colors:["amber"],aliases:"4wd 4x4 awd all wheel drive axles differential 四驅 四驱 四輪驅動 四轮驱动",copy:[
   ["All-wheel drive (AWD)","If the car handles differently or the display says to stop, pull over safely. All-wheel drive may be limited. Avoid hard acceleration and slippery routes.","All-wheel drive shares power between the front and rear wheels. Prolonged wheelspin in snow can overheat the system, and mismatched tires can also trigger a warning. You may have less traction than you expect when pulling away. Follow cooling instructions and have a warning that stays on checked."],
   ["四輪驅動（AWD）","若操控有異或儀錶指示停車，請安全靠邊停車。四驅功能可能受限，避免急加速及行走濕滑路段。","四驅系統會將動力分配到前後車輪。例如在雪地長時間空轉，可令系統過熱，輪胎規格不一致也可觸發警示。起步時的抓地力可能低於預期。請按提示讓系統冷卻，警示持續則安排檢查。"],
   ["四轮驱动（AWD）","若操控异常或仪表提示停车，请安全靠边停车。四驱功能可能受限，避免急加速和湿滑路段。","四驱系统会将动力分配到前后车轮。例如在雪地上长时间空转会让系统过热，轮胎规格不一致也会触发警告。起步时的抓地力可能低于预期。请按提示让系统冷却，警告持续时请安排检查。"]
  ]},
  {id:"fuel",colors:["amber"],aliases:"low fuel gas petrol pump empty diesel 加油 汽油 油站 油量",copy:[
   ["Low fuel","Fuel is running low. Refuel at the next safe opportunity. If you’re unlikely to reach a station, pull over safely and call for fuel assistance.","The pump symbol comes on when the fuel level drops below a threshold set for your car. The range display estimates how far the remaining fuel might take you. A long climb or heavy traffic can use it up sooner than expected. Running out in traffic can leave you unable to move out of the way."],
   ["燃油不足","油量偏低，請盡快在安全地點加油。若估計無法駛至油站，請安全靠邊停車並聯絡道路救援。","當油量低於車輛設定的水平，油泵圖示便會亮起。儀錶顯示的剩餘里程只是估算。例如長時間上斜或塞車，燃油可能比預期更快耗盡。若在車流中耗盡燃油，車輛可能無法駛離行車線。"],
   ["燃油不足","油量偏低，请尽快在安全地点加油。若估计无法开到加油站，请安全靠边停车并联系道路救援。","当油量低于车辆设定的水平时，加油机图标就会亮起。仪表显示的剩余续航里程只是估算。例如长时间上坡或堵车，燃油可能比预期更快耗尽。若在车流中耗尽燃油，车辆可能无法驶离车道。"]
  ]},
  {id:"washer",colors:["amber"],aliases:"washer fluid windscreen windshield spray water low wiper 玻璃水 雨刷 噴水 喷水 水撥",copy:[
   ["Washer fluid","If you can’t see clearly, pull over safely. Washer fluid is low. Refill the washer reservoir while parked before you need the spray again.","Washer fluid loosens dirt so the wipers can clear the glass. For example, road salt can smear across a dry windshield and make it hard to see in the glare of headlights. Use fluid rated for your coldest driving conditions. If the reservoir is full but nothing sprays, have the system checked."],
   ["玻璃清洗液不足","視線受阻時請先安全靠邊停車。玻璃清洗液不足，請停車後補充，以免需要噴水時用盡。","玻璃清洗液有助鬆開污垢，讓水撥抹淨玻璃。例如擋風玻璃乾燥時，水撥可能把路鹽抹開，遇上迎面車燈更難看清路面。請選用能抵禦當地最低氣溫的清洗液。若加滿後仍無法噴出，請安排檢查。"],
   ["玻璃水不足","视线受阻时请先安全靠边停车。玻璃水不足，请停车后补充，以免需要喷水时用完。","玻璃水有助于软化污垢，让雨刷刮净玻璃。例如挡风玻璃干燥时，雨刷可能把路盐抹开，遇到对向车灯更难看清路面。请选择适合当地最低气温的玻璃水。若加满后仍无法喷出，请安排检查。"]
  ]},
  {id:"service",colors:["amber","white"],aliases:"wrench spanner maintenance oil change service due reminder tool 扳手 士巴拿 保養 保养 換油 换油",copy:[
   ["Wrench or service due","If you lose power or see a fault message, pull over safely and get help. If the wrench is a maintenance reminder, check which service is due and book it.","A wrench has different meanings across brands. On one car it might mean an oil change is due, while on another it can indicate a fault affecting how power reaches the wheels. Check the accompanying message before resetting anything. A red oil pressure warning calls for an immediate safe stop and engine shutdown, even after a recent oil change."],
   ["扳手或保養提示","若動力突然下降或儀錶顯示故障，請安全靠邊停車求助。若扳手圖示是保養提示，請查看到期項目並預約。","扳手圖示的意思因品牌而異。例如某些車款用來提示更換機油，另一些則表示傳動系統可能有故障，影響動力傳送。重設任何提示前，請先看清相關訊息。即使剛換機油，紅色油壓警示亮起時仍須立即安全停車並熄匙。"],
   ["扳手或保养提醒","若动力突然下降或仪表显示故障，请安全靠边停车并求助。若扳手图标是保养提醒，请查看到期项目并预约。","扳手图标的含义因品牌而异。例如有些车型用它提醒更换机油，另一些则表示动力传动系统可能发生故障，影响动力传递。重置任何提醒前，请先看清相关信息。即使刚换过机油，红色油压警告灯亮起时仍须立即安全停车并熄火。"]
  ]},
  {id:"key",colors:["amber","red"],aliases:"key fob missing smart battery start remote immobilizer 鎖匙 钥匙 遙控 遥控",copy:[
   ["Key not detected","The car can’t detect the key. Once safely parked, locate the fob and read the message. You may be unable to restart after switching off.","The car looks for a recognized key inside the cabin before allowing a start. A passenger may have taken the key when getting out, or the fob battery may be weak. If the key is present, check your manual for the backup start procedure. If the warning keeps returning, have the key and receiver checked."],
   ["偵測不到車匙","車輛偵測不到車匙。安全停車後請找出車匙並查看提示，熄匙後可能無法重新啟動。","啟動前，車輛會確認車廂內有已配對的車匙。例如乘客下車時可能帶走了車匙，遙控器電量也可能偏低。若車匙仍在車內，請按車主手冊的後備方法啟動。警示若反覆出現，請檢查車匙及接收器。"],
   ["未检测到车钥匙","车辆未检测到车钥匙。安全停车后请找到钥匙并查看提示，熄火后可能无法重新启动。","启动前，车辆会确认车内有已配对的钥匙。例如乘客下车时可能带走了钥匙，遥控器电量也可能偏低。若钥匙仍在车内，请按车主手册中的备用方法启动。警告若反复出现，请检查钥匙及接收器。"]
  ]},
  {id:"bulb",colors:["amber"],aliases:"lamp bulb out lighting failure lights exclamation mark point ! brake light 燈泡 灯泡 車燈 车灯 感嘆號 感叹号",copy:[
   ["Exterior light fault","An exterior light may be out. Park safely and check the headlights, turn signals, brake lights and tail lights. Restore essential lighting before driving.","This warning can point to a failed bulb or an electrical fault. A dark brake light, for example, can give the driver behind you less warning when you slow down. The display may identify the lamp to check. With the car securely parked, have someone watch the brake lights as you press the pedal."],
   ["車外燈光故障","車外燈光可能失靈。請安全停車，檢查頭燈、指揮燈、煞車燈及尾燈，確保必要燈光正常才行駛。","這個警示可能表示燈泡燒壞或電路故障。例如煞車燈不亮，後車司機可能較遲察覺你正在減速。儀錶可能會指出需要檢查哪盞燈。車輛停穩並拉好手掣後，可請人幫忙查看你踩下煞車時燈光是否正常。"],
   ["车外灯光故障","车外灯光可能失灵。请安全停车，检查前灯、转向灯、刹车灯和尾灯，确保必要灯光正常再行驶。","这个警告可能表示灯泡烧坏或电路故障。例如刹车灯不亮，后车司机可能较晚发现您正在减速。仪表可能会指出需要检查哪盏灯。车辆停稳并启用驻车制动后，可请人帮忙查看您踩下刹车时灯光是否正常。"]
  ]},
  {id:"fcw",colors:["amber","red"],aliases:"forward collision alert crash cars star radar camera braking AEB FCW PCS SBS automatic emergency sensor 碰撞 防撞 自動煞車 自动刹车 雷達 雷达",copy:[
   ["Forward collision alert","Look ahead and brake immediately if needed. A red alert or urgent chime can mean you’re closing in too fast. Never wait for automatic braking.","The system estimates how quickly the gap ahead is shrinking, for example when the car in front brakes hard. A collision warning alone won’t slow your car. A steady amber light can mean the feature is off, blocked or faulty, so leave extra room. Once parked safely, check for snow or dirt near the camera or radar and have persistent faults checked."],
   ["前方碰撞警示","立即留意前方，需要時馬上煞車。紅色警示或急促響聲可能表示與前車的距離正迅速縮短，切勿等待自動煞車。","例如前車急煞時，系統會估算車距縮短的速度。單靠碰撞警示功能無法令車輛減速。黃燈長亮可能表示功能已關閉、感應器受阻或系統故障，請增加車距。安全停車後查看鏡頭或雷達附近有否積雪或污垢，故障持續請檢修。"],
   ["前方碰撞预警","立即观察前方，需要时马上刹车。红色警告或急促提示音可能表示与前车的距离正迅速缩短，切勿等待自动刹车。","例如前车急刹时，系统会估算车距缩短的速度。单靠碰撞预警功能无法让车辆减速。黄灯常亮可能表示功能已关闭、传感器受阻或系统故障，请增大车距。安全停车后查看摄像头或雷达附近是否有积雪或污垢，故障持续请检修。"]
  ]},
  {id:"lane",colors:["amber","white","green"],aliases:"lane keep assist departure drifting lines LKA LDW steering camera 車道 車線 车道 偏離 偏离",copy:[
   ["Lane assistance","Keep control of the steering. A highlighted line or vibration may warn that you’re drifting out of your lane. Check the road and steer back smoothly when safe.","A camera follows the lane markings. Faded paint or snow can hide the lines, so you may get no warning as you drift. White or green often indicates standby or active assistance, while amber may mean assistance is unavailable. Check the display when safe and have a persistent fault inspected."],
   ["行車線輔助","請握穩方向盤。車線亮起或方向盤震動可能表示車輛正偏離行車線。留意路面情況，確認安全後平穩駛回線內。","鏡頭會辨認路面標線。例如油漆褪色或積雪遮蓋標線，車輛偏離時可能沒有警示。白燈或綠燈通常表示待命或運作中，黃燈則可能表示輔助功能暫時無法使用。安全時查看儀錶提示，故障持續請檢修。"],
   ["车道辅助","请握稳方向盘。车道线亮起或方向盘振动可能表示车辆正偏离车道。观察路况，确认安全后平稳驶回车道内。","摄像头会识别路面标线。例如油漆褪色或积雪遮盖标线，车辆偏离时可能没有警告。白灯或绿灯通常表示待命或运行中，黄灯则可能表示辅助功能暂时不可用。安全时查看仪表提示，故障持续请检修。"]
  ]},
  {id:"blind",colors:["amber"],aliases:"blind spot BSM mirror side car radar passing lane change 盲點 盲区 盲點監察",copy:[
   ["Blind spot alert","Wait to change lanes. A light in the side mirror can mean a vehicle is beside you or approaching from behind. Check your mirrors and look over your shoulder.","Sensors watch areas beside and behind the car that can be hard to see in a mirror. Signalling toward a vehicle in that area may trigger a flash or chime. A dark indicator alone can’t tell you the lane is clear. If the display shows OFF or a fault, check the settings when parked and have any lasting fault inspected."],
   ["盲點警示","請暫緩轉線。側鏡指示燈亮起可能表示有車在旁或正從後方駛近。請查看倒後鏡並回頭確認盲點。","感應器會監察車身兩側及後方較難從鏡中看見的範圍。例如盲點內有車時，若你打開該側的指揮燈，系統可能會閃燈或發出提示聲。即使燈未亮，也要親自確認鄰線安全。若儀錶顯示 OFF 或故障，請泊車後查看設定，故障持續請檢修。"],
   ["盲区预警","请暂缓变道。外后视镜上的指示灯亮起，可能表示有车在旁边或正从后方驶近。请查看后视镜并转头确认盲区。","传感器会监测车辆两侧及后方在镜中不易看到的区域。例如盲区内有车，您打开该侧转向灯时，系统可能会闪灯或发出提示音。即使灯没亮，也要亲自确认相邻车道安全。若仪表显示 OFF 或故障，请停车后查看设置，故障持续请检修。"]
  ]},
  {id:"sonar",colors:["amber","green"],aliases:"parking park sensor assist obstacle sonar proximity P waves radar beeping 泊車 停車 停车 倒車 倒车 雷達 雷达",copy:[
   ["Parking sensors","Stop if the beeps become continuous. Something may be very close. Check for people and obstacles all around the car before moving again.","Parking sensors estimate the distance to nearby objects, usually beeping faster as you get closer. They can miss narrow posts or low obstacles. A P with waves can simply mean the system is on, while OFF or a fault message can mean you’ll get no alerts. Once parked, check for dirt or snow on the sensors and arrange an inspection if the fault remains."],
   ["泊車感應器","提示音變成長鳴時請停車，車輛可能已非常接近障礙物。親自查看車輛四周有否行人或障礙物，確認安全後才移動。","泊車感應器會估算距離，越接近物件，提示音通常越密。幼柱或低矮障礙物可能無法被偵測。P 加聲波圖示可表示系統已啟用，若顯示 OFF 或故障，則可能沒有警示。泊好車後查看感應器有否污垢或積雪，故障持續請檢修。"],
   ["泊车雷达","提示音变成长鸣时请停车，车辆可能已非常接近障碍物。亲自检查车辆四周是否有行人或障碍物，确认安全后再移动。","泊车雷达会估算距离，越接近物体，提示音通常越密集。细柱或低矮障碍物可能无法被检测到。P 加声波图标可能表示系统已启用，若显示 OFF 或故障，则可能没有警告。停好车后查看传感器是否有污垢或积雪，故障持续请检修。"]
  ]},
  {id:"cold",colors:["blue"],aliases:"cold coolant thermometer water waves temperature engine blue 水溫 水温 低溫 低温 冷車 冷车",copy:[
   ["Cold engine","A blue thermometer usually means the engine coolant is still cold. Drive gently and avoid hard acceleration as the engine warms up.","Coolant carries heat away from the engine. After an overnight stop the blue light may stay on for the first part of your drive, then go out as the coolant warms. If it stays blue after the engine has warmed up, have the temperature sensor and cooling system checked. A red temperature warning is urgent, so pull over safely and follow the display."],
   ["引擎低溫","藍色溫度計通常表示引擎冷卻液溫度仍低。請溫和駕駛，在引擎暖起來前避免急加速。","冷卻液負責帶走引擎產生的熱力。例如泊車過夜後，剛開車時藍燈可能仍亮着，待冷卻液升溫便會熄滅。若引擎已暖而藍燈仍亮，請檢查溫度感應器和冷卻系統。紅色高溫警示則須立即安全靠邊停車，按照儀錶指示處理。"],
   ["发动机低温","蓝色温度计通常表示发动机冷却液温度仍低。请平稳驾驶，在发动机升温前避免急加速。","冷却液负责带走发动机产生的热量。例如停车过夜后，刚开车时蓝灯可能还亮着，等冷却液升温后就会熄灭。若发动机已暖而蓝灯仍亮，请检查温度传感器和冷却系统。红色高温警告则需要立即安全靠边停车，按仪表提示处理。"]
  ]},
  {id:"ice",colors:["amber","white","blue"],aliases:"cold low temperature snowflake snow flake ice frost icy road slippery winter outside 雪花 結冰 结冰 低溫 低温",copy:[
   ["Possible icy roads","A snowflake can warn that roads may be icy. Slow down smoothly, increase your following distance and avoid sudden braking or sharp turns.","The alert uses outside air temperature, which can differ from the road surface temperature. A bridge can be icy while the road leading to it looks clear. Tires can lose grip and take longer to stop on ice. Watch for slippery patches even when the symbol is off."],
   ["路面可能結冰","雪花圖示可能提示路面結冰。請平穩減速，增加車距，避免急煞或突然轉向。","系統根據車外氣溫發出提示，路面溫度可能有所不同。例如通往橋面的道路看似正常，橋上卻可能已結冰。輪胎在冰面容易失去抓地力，煞停距離也會增加。即使圖示沒有亮起，也要留意濕滑路段。"],
   ["路面可能结冰","雪花图标可能提示路面结冰。请平稳减速，增大车距，避免急刹或突然转向。","系统根据车外气温发出提示，路面温度可能有所不同。例如通往桥面的道路看似正常，桥上却可能已经结冰。轮胎在冰面容易失去抓地力，刹停距离也会增加。即使图标没有亮起，也要留意湿滑路段。"]
  ]},
  {id:"wear",colors:["amber"],aliases:"brake pads wear circle dotted dashed broken 煞車皮 迫力皮 刹车片 磨損 磨损",copy:[
   ["Brake pad wear","If braking changes or a red brake warning appears while driving, stop safely and get help. An amber pad warning means the pads may be thin. Arrange a prompt inspection.","Brake pads press against the rotors to slow the car. The warning can appear when one pad wears down to its sensor, and some systems monitor only selected wheels. An inspection checks how much material remains on each pad. Waiting until the lining wears through can damage the rotors and reduce braking performance."],
   ["煞車皮磨損","行駛中若煞車反應有異或紅色煞車警示亮起，請安全停車求助。黃色煞車皮警示表示煞車皮可能已變薄，請盡快安排檢查。","煞車皮壓向煞車碟，令車輛減速。只要一塊煞車皮磨至感應器位置，警示便可能亮起，而且有些系統只監察個別車輪。檢查可確認每塊煞車皮的剩餘厚度。若拖到摩擦材料耗盡，可能損傷煞車碟並影響煞車效能。"],
   ["刹车片磨损","行驶中若制动反应异常或红色制动警告灯亮起，请安全停车求助。黄色刹车片警告灯表示刹车片可能已变薄，请尽快安排检查。","刹车片压向刹车盘，让车辆减速。只要一块刹车片磨到传感器位置，就可能触发警告，而且有些系统只监测个别车轮。检查可确认每块刹车片的剩余厚度。若拖到摩擦材料耗尽，可能损伤刹车盘并影响制动性能。"]
  ]},
  {id:"security",colors:["red","amber"],aliases:"car lock padlock key security anti theft alarm immobiliser immobilizer flashing blinking 防盜 防盗 鎖頭 车锁",copy:[
   ["Security indicator","A slow blink while parked with the car off is often normal. If the car won’t start, it may not recognize the key. Check the dash message and try the spare key.","The immobilizer prevents the car from starting without a recognized key. A phone or another electronic device near the key can sometimes interfere with the signal. Move the key away from electronics and follow the manual’s backup start procedure. If the car still won’t start or the light appears while driving, get assistance because the next start may fail."],
   ["防盜指示燈","泊車熄匙後慢閃通常屬正常。若車輛無法啟動，可能是系統未能辨認車匙。請查看儀錶提示並試用後備車匙。","防盜系統會阻止未獲認可的車匙啟動車輛。例如車匙旁的手機或其他電子裝置，有時會干擾訊號。請將車匙移離電子裝置，並按車主手冊的後備方法啟動。若仍無法啟動，或行駛中亮起此燈，請聯絡維修中心，車輛下次可能無法啟動。"],
   ["防盗指示灯","停车熄火后慢闪通常属于正常现象。若车辆无法启动，可能是系统未能识别钥匙。请查看仪表提示并尝试使用备用钥匙。","防盗系统会阻止未经认可的钥匙启动车辆。例如钥匙旁的手机或其他电子设备有时会干扰信号。请将钥匙移离电子设备，并按车主手册中的备用方法启动。若仍无法启动，或行驶中亮起此灯，请联系维修人员，车辆下次可能无法启动。"]
  ]},
  {id:"hold",colors:["green","white"],aliases:"auto hold autohold brake stopped automatic 煞車保持 自動駐車 自动驻车",copy:[
   ["Auto Hold","Auto Hold is on. Keep your foot on the brake until the display confirms the car is being held.","Standby means the system is available. At a red light, the active HOLD indicator confirms the brakes are keeping the car still. Pressing the accelerator can release them. Before getting out, select Park if fitted, set the parking brake and switch the car off."],
   ["自動駐車","自動駐車功能已開啟。請繼續踩穩煞車，直至儀錶確認車輛已停定並由系統制動。","待命燈亮起只代表功能可用。等紅燈時，HOLD 制動指示燈亮起才表示系統正替你保持煞車。輕踩油門也可能解除制動。離車前請轉至 P 檔（如有）、拉好手掣並關閉車輛電源。"],
   ["自动驻车","自动驻车功能已开启。请踩稳刹车，直到仪表确认系统已保持制动。","待命灯亮起只代表功能可用。等红灯时，HOLD 制动指示灯亮起才表示系统正在保持刹车。轻踩油门也可能解除制动。离车前请挂入 P 挡（如有）、拉好手刹并关闭车辆电源。"]
  ]},
  {id:"start",colors:["green","white","amber"],aliases:"auto start stop i istop idle engine a circle arrow restart 自動啟停 自动启停 怠速",copy:[
   ["Auto stop-start","The engine may have paused to save fuel. Keep the brake pressed at a stop. The engine can restart on its own.","A green A in a circular arrow often means the engine has paused, for example at a red light. A crossed-out A can mean conditions prevent an automatic stop. If the indicator flashes or turns amber, follow the dash message. Set the parking brake and switch the vehicle off before leaving."],
   ["引擎自動啟停","引擎可能已暫停運轉以節省燃油。停車時請踩穩煞車，引擎可自行重啟。","等紅燈時，環形箭嘴內的綠色 A 通常表示引擎已暫停。A 上有斜線，可能表示目前未符合自動熄火的條件。若指示燈閃爍或轉為黃色，請按儀錶提示處理。離車前請拉好手掣並完全關閉車輛電源。"],
   ["发动机自动启停","发动机可能已暂停运转以节省燃油。停车时请踩稳刹车，发动机可以自行重启。","等红灯时，环形箭头内的绿色 A 通常表示发动机已暂停。A 上有斜线，可能表示目前不满足自动熄火的条件。若指示灯闪烁或变黄，请按仪表提示处理。离车前请拉好手刹并完全关闭车辆电源。"]
  ]},
  {id:"high",colors:["blue"],aliases:"high beam main brights headlight straight lines 遠光燈 高燈 远光灯",copy:[
   ["High beams","High beams are on. Switch to low beams when approaching oncoming traffic or following another vehicle.","The blue lamp with straight lines shows the headlights are aimed farther down the road. This helps on a dark, empty stretch. The same light can dazzle an oncoming driver or shine into the mirrors of the car ahead."],
   ["高燈（遠光燈）","高燈已開啟。跟車或有車迎面駛來時，請轉用低燈。","藍色頭燈圖案旁的水平線表示光束照得較遠。在漆黑無人的路段，高燈讓你更早看清前方路面。遇到其他車輛時，高燈可能令對面司機眩目，或經前車的後視鏡反射到司機眼中。"],
   ["远光灯","远光灯已开启。跟车或有车迎面驶来时，请切换到近光灯。","蓝色车灯图标旁的水平线表示光束照得较远。在没有其他车辆的黑暗路段，远光灯让你更早看清前方路面。遇到其他车辆时，远光灯可能让对向司机感到刺眼，也可能通过前车的后视镜影响司机视线。"]
  ]},
  {id:"low",colors:["green"],aliases:"low beam dipped headlight angled lines light 低燈 近光燈 近光灯",copy:[
   ["Low beams","The downward beams usually mean low beams are on. In dim light or rain, check that the tail lights are on too.","Low beams light the road ahead while limiting glare for other drivers. In daylight rain, an automatic switch may still leave the car on daytime running lights. On some cars that leaves the rear unlit, even with a bright dashboard."],
   ["低燈（近光燈）","向下的光線通常代表低燈已開啟。光線不足或下雨時，請確認尾燈也已亮起。","低燈照亮前方路面，同時減少對其他司機的眩光。日間下雨時，自動燈掣仍可能只開啟日間行車燈。部分車輛這時尾燈不會亮，即使儀錶板很光，後車也未必看得清你。"],
   ["近光灯","向下的光线通常表示近光灯已开启。光线不足或下雨时，请确认尾灯也已亮起。","近光灯照亮前方路面，同时减少对其他司机的眩光。白天下雨时，自动灯光系统仍可能只开启日间行车灯。部分车辆这时尾灯不会亮，即使仪表盘很亮，后车也未必看得清你。"]
  ]},
  {id:"auto-beam",colors:["green","white"],aliases:"automatic auto high beam assist A headlight headlights 自動高燈 远光 自动 远光灯 遠光燈",copy:[
   ["Automatic high beams","Automatic high beams are enabled. Check the blue high-beam light and switch to low beams yourself if needed.","The A means the system can choose between high and low beams. A camera watches for headlights and tail lights, but a bend or hill can hide an approaching car. Switch early if you see glare so the other driver can see the road."],
   ["自動高燈","自動高燈功能已開啟。請查看藍色高燈指示燈，有需要時自行轉用低燈。","頭燈圖案內的 A 表示系統可自動切換高低燈。鏡頭會偵測其他車輛的頭燈及尾燈，但彎位或坡頂可能遮擋迎面而來的車輛。若發現燈光可能令對方眩目，請及早轉用低燈。"],
   ["自动远光灯","自动远光功能已开启。请查看蓝色远光指示灯，必要时手动切换到近光灯。","车灯图标内的 A 表示系统可自动切换远近光灯。摄像头会检测其他车辆的前灯和尾灯，但弯道或坡顶可能挡住迎面驶来的车辆。若发现灯光可能影响对方视线，请及早切换到近光灯。"]
  ]},
  {id:"fog",colors:["green"],aliases:"front fog lamp headlights wavy lines 前霧燈 前雾灯",copy:[
   ["Front fog lights","Front fog lights are on. In thick fog, slow down and use low beams. Switch off the fog lights when visibility improves.","The green symbol usually points left through a wavy line. Front fog lights spread light across the road close to the car, helping you see the edge of your lane. High beams can reflect off the fog and make the road harder to see."],
   ["前霧燈","前霧燈已開啟。濃霧中請減速並使用低燈，視野改善後關掉霧燈。","綠色圖案中的光線通常向左，穿過一道波浪線。前霧燈把光線散射到車前近處的路面，方便你看清行車線邊緣。高燈的光線反而可能被濃霧反射，令前方更難看清。"],
   ["前雾灯","前雾灯已开启。浓雾中请减速并使用近光灯，能见度改善后关闭雾灯。","绿色图标中的光线通常朝左，穿过一道波浪线。前雾灯照亮车前近处较宽的路面，方便你看清车道边缘。远光灯的光线反而可能被浓雾反射，让前方更难看清。"]
  ]},
  {id:"rear-fog",colors:["amber"],aliases:"rear fog lamp wavy lines back 後霧燈 后雾灯",copy:[
   ["Rear fog light","The rear fog light is on. Use it only in very poor visibility and switch it off as soon as conditions improve.","The amber symbol usually points right through a wavy line. This bright red rear lamp helps a driver approaching from behind spot your car in dense fog. In clearer conditions it can dazzle that driver and make your brake lights harder to pick out."],
   ["後霧燈","後霧燈已開啟。只在能見度極低時使用，視野改善後請立即關掉。","黃色圖案中的光線通常向右，穿過一道波浪線。後霧燈發出強烈紅光，讓後方駛近的司機在濃霧中更早看見你的車。天氣好轉後，這道強光可能令後車司機眩目，也較難分辨你何時亮起煞車燈。"],
   ["后雾灯","后雾灯已开启。仅在能见度极低时使用，视野改善后请立即关闭。","黄色图标中的光线通常朝右，穿过一道波浪线。后雾灯发出强烈红光，让后方驶近的司机在浓雾中更早看见你的车。天气好转后，这道强光可能让后车司机感到刺眼，也更难分辨你的刹车灯何时亮起。"]
  ]},
  {id:"signals",colors:["green"],aliases:"turn indicators signals blinkers flashing hazards arrows four ways 指揮燈 死火燈 轉向燈 转向灯 双闪",copy:[
   ["Turn signals & hazards","One arrow means a turn signal is on. Both usually mean hazards. If one side flashes unusually fast, park safely and check the lamps.","The arrows show which signal you’ve selected. A rapid blink can mean a front or rear signal bulb has failed. Even when you see the arrow inside, the driver behind may have no warning that you’re about to turn. Have a faulty signal repaired promptly."],
   ["指揮燈及危險警告燈","單邊箭嘴閃爍表示指揮燈已開，兩邊同時閃通常表示危險警告燈已開。若單邊閃得特別快，請安全停車檢查車燈。","箭嘴顯示你選了哪一邊的轉向訊號。快速閃爍可能代表前方或後方的指揮燈燈泡已燒壞。即使車內箭嘴仍在閃，後車司機也可能看不到你準備轉彎的訊號。若車燈故障，請盡快維修。"],
   ["转向灯和双闪灯","单侧箭头闪烁表示转向灯已开启，两侧同时闪通常表示双闪已开启。若单侧闪得特别快，请安全停车检查车灯。","箭头显示你选择了哪一侧的转向信号。快速闪烁可能说明前方或后方的转向灯灯泡已损坏。即使车内箭头仍在闪，后车司机也可能看不到你准备转弯的信号。若车灯故障，请尽快维修。"]
  ]},
  {id:"cruise",colors:["green","white"],aliases:"conventional regular standard cruise control set resume cancel speedometer dial speed needle limiter 定速 恆速 恒速 巡航 車速 车速",copy:[
   ["Cruise control","A white dial usually means cruise is ready. Green usually means a speed is set. Check the speed shown and stay ready to brake.","Regular cruise holds the speed you choose. If the car ahead slows, you need to slow down yourself. Pressing the brake usually puts cruise on standby. Before using RES, check the saved speed because the car may speed up to reach it."],
   ["定速巡航","白色錶盤通常表示待命，綠色通常表示已設定車速。請留意顯示的車速，隨時準備煞車。","一般定速巡航會維持你設定的車速。前車減速時，你要自行減速。踩煞車通常會令巡航返回待命狀態。按 RES 恢復巡航前，先看清楚之前設定的車速，因為車輛可能會加速至該速度。"],
   ["定速巡航","白色表盘通常表示待命，绿色通常表示已设定车速。请留意显示的车速，随时准备刹车。","普通定速巡航会维持你设定的车速。前车减速时，你要自行减速。踩刹车通常会让巡航回到待命状态。按 RES 恢复巡航前，先看清之前设定的车速，因为车辆可能会加速到那个速度。"]
  ]},
  {id:"adaptive",colors:["green","white"],aliases:"adaptive radar intelligent smart dynamic cruise control speedometer car ACC MRCC ICC DRCC SCC ProPILOT CTS following vehicle headway set speed distance 跟車 跟车 主動 主动 雷達 雷达 智慧 智能 自適應 自适应 巡航",copy:[
   ["Adaptive cruise control","White often means standby. Green usually means the cruise speed is set. Look for a separate car symbol to see if the system detects a vehicle ahead.","Adaptive cruise can slow down behind a vehicle it detects. When the lane clears, your car may speed back up to the speed you set. A car cutting in or rounding a bend can be hard to detect. Watch traffic and brake whenever needed. Steering assist has its own symbol."],
   ["主動式巡航控制","白色通常表示待命，綠色通常表示已設定巡航車速。另看前車圖示，確認系統有否偵測到前方車輛。","系統偵測到前車時可跟隨減速。前方暢通後，你的車可能會加速至原先設定的車速。遇到車輛突然切入或轉彎時，系統可能無法及時偵測。請留意路況，必要時自行煞車。轉向輔助另有圖示。"],
   ["自适应巡航控制","白色通常表示待命，绿色通常表示已设定巡航车速。另看前车图标，确认系统是否检测到前方车辆。","系统检测到前车时可以跟随减速。前方畅通后，你的车可能会加速到原先设定的车速。遇到车辆突然切入或转弯时，系统可能无法及时检测。请留意路况，必要时自行刹车。转向辅助另有图标。"]
  ]},
  {id:"distance",colors:["green","white"],aliases:"following distance setting gap spacing interval headway time control adaptive cruise intelligent radar ACC ICC MRCC DRCC car ahead horizontal lines bars stripes dots tailgating 車距 车距 跟車 跟车 距離 距离 設定 设置 橫線 横线 格數 格数 巡航",copy:[
   ["Following distance","The bars under the car show the gap you selected. More bars usually mean more space. Always leave enough room to stop.","The bars show a target. They don’t measure the space in front of you. The same setting can leave more metres at higher speeds. On some displays, white means adaptive cruise is waiting and green means it’s active. The bars can stay visible even when no car is detected ahead."],
   ["跟車距離設定","車形下方的橫線代表你選擇的跟車距離。格數越多，通常預留的空間越大。請隨時預留足夠的煞車距離。","橫線顯示設定值，實際車距要靠你留意。相同設定下，車速越高，預留的距離通常越長。部分車款以白色表示巡航待命，綠色表示正在運作。即使系統沒有偵測到前車，橫線仍可能顯示。"],
   ["跟车距离设置","车形下方的横线代表你选择的跟车距离。格数越多，通常预留的空间越大。请随时留出足够的刹车距离。","横线显示设定值，实际车距要靠你留意。相同设置下，车速越高，预留的距离通常越长。部分车型以白色表示巡航待命，绿色表示正在运行。即使系统没有检测到前车，横线仍可能显示。"]
  ]},
  {id:"steering",colors:["green","white"],aliases:"wheel steering assist lane centering centring lane keeping intelligent cruise control adaptive hands driving pilot assist highway HDA LKAS LKA ACC MRCC LTA ICC CTS ProPILOT traffic jam 方向盤 方向盘 轉向 转向 輔助 辅助 車道 车道 居中 置中 巡航 智能",copy:[
   ["Steering assist","A white or grey steering wheel often means the system is waiting. Green usually means it’s helping you steer. Keep both hands on the wheel and watch the road.","This feature can help keep you near the middle of your lane. Faded lines or tight bends can interrupt it while cruise control still holds your speed. If the wheel turns white or disappears, steer on your own. A wheel with an exclamation mark is a separate power steering warning."],
   ["轉向輔助","白色或灰色方向盤通常表示待命，綠色表示系統正在輔助轉向。請雙手握緊方向盤，專心看路。","系統可協助車輛靠近行車線中央。路面標線模糊或遇上急彎時，轉向輔助可能暫停，巡航卻仍在控制車速。方向盤圖示轉白或消失時，請自行控制方向。方向盤旁有驚嘆號則是另一個動力轉向警告。"],
   ["转向辅助","白色或灰色方向盘通常表示待命，绿色表示系统正在辅助转向。请双手握好方向盘，专心看路。","系统可以帮助车辆保持在车道中央附近。路面标线模糊或遇到急弯时，转向辅助可能暂停，巡航却仍在控制车速。方向盘图标变白或消失时，请自行控制方向。方向盘旁有感叹号则是另一个动力转向警告。"]
  ]},
  {id:"glow",colors:["amber"],aliases:"glow plugs coil loop spiral diesel preheat flashing 柴油 預熱 预热 线圈",copy:[
   ["Diesel glow plugs","Before starting, wait for the diesel preheat light to go out. If it stays on or flashes while driving, get prompt service.","The coil symbol shows that glow plugs are heating the engine’s combustion chambers to help fuel ignite in cold weather. A brief light before starting is normal. On some diesels it also warns of an engine control fault while running. If power drops sharply, pull over safely and call for help."],
   ["柴油預熱燈","起動前請等柴油預熱燈熄滅。若行車時長亮或閃爍，請盡快安排檢修。","線圈圖案表示預熱塞正在加熱燃燒室，讓柴油在寒冷天氣中較容易點燃。起動前短暫亮起屬正常現象。部分柴油車在行駛時也會用此燈提示引擎控制系統故障。若動力突然大幅下降，請安全停車求助。"],
   ["柴油预热灯","启动前请等柴油预热灯熄灭。若行驶时常亮或闪烁，请尽快安排检修。","线圈图标表示预热塞正在加热燃烧室，让柴油在寒冷天气里更容易点燃。启动前短暂亮起属于正常现象。部分柴油车在行驶时也会用此灯提示发动机控制系统故障。若动力突然大幅下降，请安全停车求助。"]
  ]},
  {id:"dpf",colors:["amber"],aliases:"particulate filter exhaust soot smoke DPF diesel dots 柴油 碳粒 顆粒 颗粒 捕集器",copy:[
   ["Diesel particulate filter","The exhaust filter may be filling with soot. Follow the dash instructions. If the light flashes or a fault appears, seek immediate service.","The filter traps soot and periodically heats up to burn it off. Frequent short trips can interrupt this cleaning cycle, and a blocked filter can lead to reduced power. Only attempt a cleaning drive if your manual specifies one for this warning. Never try it with an active fault or a stop warning."],
   ["柴油微粒過濾器（DPF）","排氣過濾器可能已積聚過多碳粒。請按儀錶提示處理，若燈號閃爍或顯示故障，請立即安排檢修。","過濾器會收集碳粒，並定期升溫把碳粒燒掉。經常短途行駛可能中斷這個清潔過程，堵塞後車輛動力可能下降。只有在車主手冊針對此警示列明行車清潔方法時，才可依照指示進行。若有故障或停車警示，切勿嘗試。"],
   ["柴油颗粒捕集器（DPF）","排气颗粒捕集器可能已积聚过多碳烟。请按仪表提示处理，若灯光闪烁或显示故障，请立即安排检修。","捕集器会收集碳烟，并定期升温将其烧掉。经常短途行驶可能中断这个清洁过程，堵塞后车辆动力可能下降。只有车主手册针对此警告明确要求行驶清洁时，才可按指示进行。若有故障或停车警告，切勿尝试。"]
  ]},
  {id:"def",colors:["amber","red"],aliases:"DEF diesel exhaust fluid adblue ad blue low refill urea countdown 尿素 柴油 排氣 排气",copy:[
   ["Diesel exhaust fluid (DEF)","Check the message. Low DEF needs a prompt refill in the DEF tank. A system fault needs service, even if the tank is full.","This fluid, also called AdBlue, helps the exhaust system reduce harmful emissions. A countdown can tell you how far you have before the vehicle limits speed or prevents a restart. Never pour DEF into the diesel fuel tank. If you do, leave the engine off and call for assistance."],
   ["柴油車尿素液（DEF）","請查看儀錶提示。尿素液不足時，請盡快補充到專用的 DEF 液箱。若顯示系統故障，即使液箱已滿也要檢修。","這種尿素液又稱 AdBlue，可協助排氣系統減少有害排放。倒數里程可提示你還能行駛多遠，之後車輛可能限制車速或無法重新起動。切勿把尿素液加入柴油箱。若誤加，請勿啟動引擎，並立即求助。"],
   ["柴油车尿素液（DEF）","请查看仪表提示。尿素液不足时，请尽快补充到专用的 DEF 液箱。若显示系统故障，即使液箱已满也要检修。","这种尿素液也叫 AdBlue，可帮助排气系统减少有害排放。倒计里程可以提示你还能行驶多远，之后车辆可能限制车速或无法重新启动。切勿把尿素液加入柴油箱。若误加，请勿启动发动机，并立即求助。"]
  ]},
  {id:"ev",colors:["amber","red"],aliases:"EV electric hybrid car exclamation mark point ! system service high voltage 混能 混動 混动 電動 电动 高壓 高压 感嘆號 感叹号",copy:[
   ["EV or hybrid system","If this light stays on, the electric drive system may have a fault. Pull over safely, read the warning and call for assistance before continuing.","The car and exclamation mark can signal a problem in the electric motor, battery or controls. You could lose power even if the car initially feels normal. If the display says to stop, do not drive on. Keep clear of orange cables and high-voltage parts because they can cause a serious electric shock."],
   ["電動或混能系統","燈號持續亮起可能表示電力驅動系統故障。請安全靠邊停車，查看儀錶警示並先致電求助，確認能否繼續行駛。","車形加感嘆號可能表示電動馬達、電池或控制系統出現問題。即使起初行車感覺正常，車輛也可能失去動力。若儀錶指示停車，切勿繼續駕駛。請勿觸碰橙色電線和高壓零件，以免嚴重觸電。"],
   ["电动或混动系统","指示灯持续亮起可能表示电驱动系统故障。请安全靠边停车，查看仪表警告并先致电求助，确认能否继续行驶。","车辆图标加感叹号可能表示电机、电池或控制系统出现问题。即使起初驾驶感觉正常，车辆也可能失去动力。若仪表提示停车，切勿继续驾驶。请勿触碰橙色电缆和高压部件，以免严重触电。"]
  ]},
  {id:"range",colors:["amber"],aliases:"EV electric low traction high voltage battery charge range plug charger 電量 电量 充電 充电 續航 续航",copy:[
   ["EV battery low","The drive battery is low. Head to a reachable charger now. If you may run out on the way, stop safely and call roadside assistance.","The displayed range is an estimate of how far you can drive on the remaining charge. Cold weather, hills or highway speeds can shorten it. As the charge falls, the car may limit acceleration and eventually stop moving. A red 12 V battery symbol refers to a separate electrical system."],
   ["動力電池電量低","動力電池電量偏低。請立即前往可到達的充電站。若途中可能耗盡電量，請安全停車並召道路救援。","儀錶顯示的續航里程是按剩餘電量估算的可行駛距離。天氣寒冷、上斜或高速行駛都可能縮短續航里程。電量繼續下降時，車輛可能限制加速，最後無法行駛。紅色 12 V 電池圖案則代表另一套電力系統。"],
   ["动力电池电量低","动力电池电量偏低。请立即前往能到达的充电站。若途中可能耗尽电量，请安全停车并联系道路救援。","仪表显示的续航里程是根据剩余电量估算的可行驶距离。天气寒冷、上坡或高速行驶都可能缩短续航里程。电量继续下降时，车辆可能限制加速，最终无法行驶。红色 12 V 电瓶图标则代表另一套电气系统。"]
  ]},
  {id:"turtle",colors:["amber"],aliases:"EV turtle tortoise limited power reduced acceleration limp mode 烏龜 乌龟 動力受限 动力受限",copy:[
   ["Reduced power","The vehicle is limiting power. Avoid passing or merging into fast traffic. If you cannot maintain a safe speed, pull over safely and call for help.","The turtle symbol can appear when the battery is nearly empty, very hot or very cold. Pressing the accelerator may give you much less power than usual, especially on a hill. Follow the display’s charging or cooling instructions. If a service warning appears too, arrange an inspection."],
   ["動力受限","車輛正在限制動力。請避免超車或匯入高速車流。若無法維持安全車速，請安全靠邊停車求助。","動力電池電量極低、過熱或過冷時都可能亮起烏龜燈。踩油門時，加速反應可能比平日弱得多，上斜時尤其明顯。請按儀錶提示充電或讓系統降溫。若同時亮起檢修警示燈，請安排檢查。"],
   ["动力受限","车辆正在限制动力。请避免超车或汇入高速车流。若无法维持安全车速，请安全靠边停车求助。","动力电池电量极低、过热或过冷时都可能亮起乌龟灯。踩油门时，加速反应可能比平时弱得多，上坡时尤其明显。请按仪表提示充电或让系统降温。若同时亮起检修警告灯，请安排检查。"]
  ]},
  {id:"ready",colors:["green"],aliases:"EV hybrid electric ready start silent 電動 电动 混能 混动 就緒 就绪",copy:[
   ["EV or hybrid READY","READY means the car can move, even in silence. Keep your foot on the brake until you’re ready to drive.","An electric motor can move the car quietly, even when a hybrid’s gas engine is off. Check the selected gear before releasing the brake, especially when reversing out of a parking space. Before getting out, select Park, set the parking brake, switch off and check that READY goes out."],
   ["電動或混能車 READY","READY 亮起代表車輛即使沒有聲音也能行駛。準備起步前，請一直踩穩煞車。","電動馬達可在汽油引擎未運轉或幾乎無聲的情況下驅動車輛。鬆開煞車前請先確認檔位，尤其是倒車離開泊車位時。離車前請轉至 P 檔、拉好手掣、關閉電源，並確認 READY 燈已熄滅。"],
   ["电动或混动车 READY","READY 亮起表示车辆即使没有声音也能行驶。准备起步前，请一直踩稳刹车。","电机可在汽油发动机未运转或几乎无声的情况下驱动车辆。松开刹车前请先确认挡位，尤其是倒车离开停车位时。离车前请挂入 P 挡、拉好手刹、关闭电源，并确认 READY 灯已熄灭。"]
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
  belt:dot(40,10,7)+solid('M26 29Q26 20 33 20H47Q54 20 54 29V36L26 53ZM53 44V58H27V57Z')+path('M18 46L61 16M18 50Q39 42 62 50'),
  door:path('M25 20V13Q25 7 32 7H48Q55 7 55 13V20L73 31M55 25V54Q55 58 49 58H31Q25 58 25 53V25M25 20L7 31M30 18H50L47 25H33ZM32 43H48L50 50H30Z'),
  trans:path(Array.from({length:40},(_,i)=>{const a=(i-1)*Math.PI/20,r=i%4<2?29:24;return (i?'L':'M')+(40+r*Math.cos(a)).toFixed(1)+' '+(32+r*Math.sin(a)).toFixed(1)}).join('')+'Z','stroke-width="3"')+ring(40,32,18)+bang(),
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
 symbols.level=small("oil",3,-1,.9)+path('M11 54q7-6 14 0t14 0t14 0t14 0');
 symbols.passenger=small("srs",11,0,.7)+label("OFF",40,59,18);
 symbols["esc-off"]=small("traction",9,-2,.77)+label("OFF",40,59,18);
 symbols.ice=Array.from({length:6},(_,i)=>path('M40 32V6M33 12L40 19L47 12','transform="rotate('+i*60+' 40 32)"')).join("");
 symbols.def=label("DEF",28,30,21)+solid("M63 7Q43 33 63 34Q83 33 63 7Z")+path('M11 41q7-6 14 0t14 0t14 0t14 0M11 53q7-6 14 0t14 0t14 0t14 0');
 symbols.start=path('M61 20A24 24 0 1 0 63 39M62 8L62 22L49 21')+label("A",40,42,29);
 symbols.sonar=label("P",18,46,38)+path("M36 24Q43 32 36 40M44 16Q58 32 44 48M54 9Q74 32 54 55M73 11V53");
 symbols["auto-beam"]=symbols.high+label("A",53,40,21);
 function icon(id,color){
  return '<svg class="wl-lamp wl-'+color+'" viewBox="0 0 80 64" fill="none" stroke="currentColor" stroke-width="4.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+symbols[id]+'</svg>';
 }

 const tones={
  red:["Red","紅色","红色","red 紅 红"],
  amber:["Yellow","黃色","黄色","amber yellow orange gold 黃 黄 橙"],
  blue:["Blue","藍色","蓝色","blue 藍 蓝"],
  green:["Green","綠色","绿色","green 綠 绿"],
  white:["White","白色","白色","white grey gray 白 灰"]
 };
 const copy={
  "wl-kicker":["Dashboard symbols","儀錶板符號","仪表盘符号"],
  "wl-question":["What does this","這個符號","这个符号"],
  "wl-highlight":["symbol mean?","代表甚麼？","代表什么？"],
  "wl-intro":["Park safely before looking up a symbol. Match its shape and colour, then check whether it’s flashing or steady.","請先在安全地方停車，再按圖案和顏色查找，留意燈號是閃爍還是長亮。","请先在安全的地方停车，再按图案和颜色查找，留意灯光是闪烁还是常亮。"],
  "wl-note":["Many lights come on briefly at startup for a self-check. Symbols vary by model. Follow your vehicle’s messages and owner’s manual first.","啟動時多個燈號短暫亮起，通常是系統自檢。不同車款的圖案會有差異，請以車輛提示和車主手冊為準。","启动车辆时多盏灯短暂亮起，通常是系统自检。不同车型的图案会有差异，请以车辆提示和车主手册为准。"],
  "wl-empty":["No matches. Try a shape like “triangle” or remove a colour filter.","找不到相符燈號。試試「三角形」等形狀，或取消顏色篩選。","找不到匹配灯号。试试“三角形”等形状，或取消颜色筛选。"],
  "wl-all":["See all dashboard symbols","查看所有儀錶板符號","查看全部仪表盘符号"]
 };
 const el=id=>document.getElementById("ln-wl-"+id);
 const node=(tag,cls,value)=>{
  const n=document.createElement(tag);n.className=cls;if(value)n.textContent=value;return n;
 };
 const hashFor=(key,l)=>"#lights"+(key?"-"+key:"")+["","-tc","-sc"][l];
 const tokens=s=>s.normalize("NFKC").toLowerCase().match(/[a-z0-9]+|[\u3400-\u9fff]|!/g)||[];
 const ignored=new Set("a an the on in with and of my is car dashboard dash light lights warning warnings symbol symbols icon like shaped looks 燈 灯 號 号 有 的 色 警 示 告".split(" "));
 const colourTerms=new Map(Object.entries(tones).flatMap(([id,t])=>tokens(t[3]).map(word=>[word,id])));
 const searchable=new Map(entries.map(r=>[r.id,tokens([r.id,r.aliases,...r.copy.map(c=>c[0]),...r.colors.map(c=>tones[c][3])].join(" "))]));
 let language=0,filter="",single="",compact=false;
 const expanded=new Set();
 const standby=["Standby","待命","待命"],holding=["Speed set","車速已設定","车速已设置"];
 const comparisons={
  cruise:[standby,holding],adaptive:[standby,holding],
  steering:[["Waiting","等待輔助","等待辅助"],["Helping steer","轉向輔助中","转向辅助中"]],
  distance:[["Shorter gap","較短車距","较短车距"],["Longer gap","較長車距","较长车距"]]
 };
 function statusExamples(id,tone,l){
  const pair=node("div","wl-states"),gap=id==="distance";
  for(const [i,labels] of comparisons[id].entries()){
   const item=node("div","wl-state"),lamp=node("span","wl-illustration");
   const shade=gap?tone:i?"green":"white";
   lamp.innerHTML=icon(gap&&!i?"shortGap":id,shade);
   item.append(lamp,node("span","wl-state-key",gap?[["1 bar","1 格","1 格"],["3 bars","3 格","3 格"]][i][l]:tones[shade][l]),node("strong","",labels[l]));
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
  const details=node("details","wl-detail"),summary=node("summary","",["What it means","燈號解說","灯号说明"][l]);
  details.open=!!single||expanded.has(r.id);
  details.ontoggle=()=>{
   if(single||details.isConnected===false)return;
   if(details.open)expanded.add(r.id);else expanded.delete(r.id);
  };
  const button=node("button","wl-copy",["Copy link to this symbol","複製此符號連結","复制此符号链接"][l]);
  button.type="button";
  const feedback=node("span","wl-feedback");feedback.setAttribute("role","status");
  button.onclick=async()=>{
   const url="https://driveforma.ai/lane"+hashFor(r.id,l);
   try{
    await navigator.clipboard.writeText(url);
    feedback.textContent=["Link copied","已複製連結","链接已复制"][l];
   }catch{feedback.textContent=url}
  };
  button.setAttribute("aria-label",button.textContent+" · "+title);
  summary.setAttribute("aria-label",summary.textContent+" · "+title);
  details.append(summary,node("p","",why));
  if(comparisons[r.id])details.append(statusExamples(r.id,tone,l));
  details.append(button,feedback);
  article.append(face,node("p","wl-action",action),details);
  return article;
 }
 function results(){
  const l=language,query=el("query");
  const terms=tokens(query.value.replace(/[感驚惊][嘆叹][號号]/g,"!")).filter(t=>!ignored.has(t));
  const found=entries.filter(r=>single?r.id===single:
    (!filter||r.colors.includes(filter))&&terms.every(t=>colourTerms.has(t)?r.colors.includes(colourTerms.get(t)):searchable.get(r.id).some(w=>w.startsWith(t))));
  for(const b of el("filters").children)b.setAttribute("aria-pressed",String(b.value===filter));
  el("clear").hidden=!query.value;
  const n=found.length;
  el("total").textContent=[n+(n===1?" symbol":" symbols"),n+" 個燈號",n+" 个灯号"][l];
  el("empty").hidden=!!n;
  const mode=el("mode");
  mode.textContent=(compact?["Show advice","查看處理方法","查看处理方法"]:["Match by shape","按圖案查找","按图案查找"])[l];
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
   el("question").textContent=["What to","處理","处理"][l];
   el("highlight").textContent=["do now","方法","方法"][l];
   el("intro").textContent=["Read when safely parked. Follow your car’s display and manual first.","請在安全停車後閱讀，並以儀錶提示及車主手冊為準。","请在安全停车后阅读，并以仪表提示及车主手册为准。"][l];
  }
  el("note").hidden=el("info").hidden=!!single;
  el("tools").hidden=el("total").hidden=!!single;
  el("mode").onclick=()=>{compact=!compact;results()};
  q.placeholder=["Search “yellow !”, ABS, flashing…","搜尋「黃色感嘆號」、ABS、閃爍…","搜索“黄色感叹号”、ABS、闪烁…"][l];
  q.setAttribute("aria-label",["Search dashboard symbols","搜尋儀錶板符號","搜索仪表盘符号"][l]);
  q.oninput=results;
  const clear=()=>{q.value="";q.focus();results()};
  q.onkeydown=e=>{if(!e.isComposing&&e.key==="Escape"){e.preventDefault();clear()}};
  el("clear").onclick=clear;
  el("clear").setAttribute("aria-label",["Clear search","清除搜尋","清除搜索"][l]);
  el("filters").setAttribute("aria-label",["Filter by colour","按顏色篩選","按颜色筛选"][l]);
  el("filters").replaceChildren(...["",...Object.keys(tones)].map(c=>{
   const b=node("button",c?"wl-"+c:"",c?tones[c][l]:["All","全部","全部"][l]);
   b.type="button";b.value=c;b.onclick=()=>{filter=filter===c?"":c;results()};return b;
  }));
  results();
  return true;
 }
 return {open,hashFor};
})();
