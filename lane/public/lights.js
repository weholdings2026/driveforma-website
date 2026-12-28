"use strict";
// This public catalogue is loaded only when the dashboard guide is opened.
// Each row holds [name, action, explanation] in English, Hant and Hans.
// Preserve IDs. Customers may have saved a link to an individual symbol.
window.LaneLights = (() => {
 const entries = [
  {id:"cel",colors:["amber"],aliases:"check engine light service soon MIL malfunction indicator blinking flashing steady motor emissions misfire yellow solid 引擎燈 故障燈 发动机灯 故障灯 閃爍 闪烁 常亮 emission",copy:[
   ["Check engine (CEL)","Flashing or shaking? Ease off, stop safely away from dry grass, switch off and call for help. Steady? Park safely and call your shop.","A flashing light while driving often means a cylinder is misfiring. Unburned fuel can overheat the catalytic converter. A steady light can signal an engine or emissions fault. Check the dash message and get advice before driving on."],
   ["引擎故障燈（CEL）","行駛中閃爍或車身抖動？放鬆油門，遠離乾草安全停車，熄匙求助。若長亮，請安全停車並聯絡維修中心。","閃爍常表示汽缸失火，未燃燒的燃油可令催化轉換器過熱。長亮可能是引擎或廢氣控制系統故障。請查看儀錶提示並先確認能否繼續行駛。"],
   ["发动机故障灯（CEL）","行驶中闪烁或车身抖动？松开油门，远离干草安全停车，熄火求助。若常亮，请安全停车并联系维修店。","闪烁常表示气缸失火，未燃烧的燃油可能让三元催化器过热。常亮可能是发动机或排放控制系统故障。请查看仪表提示并先确认能否继续行驶。"]
  ]},
  {id:"tpms",colors:["amber"],aliases:"low tire tyre pressure tpm tpms flat horseshoe u shaped bowl exclamation point mark ! blinking flashing steady puncture 胎壓 胎压 馬蹄 马蹄 感嘆號 感叹号 驚嘆號 惊叹号 閃爍 闪烁 horse shoe shape sensor air",copy:[
   ["Tire pressure (TPMS)","Slow down gently. Park safely and check every tire with a gauge. If a tire is flat or damaged, get roadside help.","A steady light usually means low pressure. Use the cold pressures on the driver’s door label. Flashing for about a minute and then staying on often means a monitor fault. Check pressures manually and have the system serviced."],
   ["胎壓警示燈（TPMS）","慢慢減速，安全停車後用胎壓計檢查所有輪胎。如輪胎已扁或破損，請召道路救援。","長亮通常表示胎壓偏低。冷胎標準值見駕駛座車門框標籤。若閃約一分鐘後長亮，監測系統可能有故障，請自行量度胎壓並安排檢修。"],
   ["胎压警告灯（TPMS）","缓慢减速，安全停车后用胎压计检查所有轮胎。如轮胎已瘪或破损，请联系道路救援。","常亮通常表示胎压偏低。冷胎标准值见驾驶座车门框标签。若闪烁约一分钟后常亮，监测系统可能有故障，请手动测量胎压并安排检修。"]
  ]},
  {id:"brake",colors:["red"],aliases:"brake fluid BRAKE circle exclamation mark point ! round handbrake brakes ebd 迫力 煞車 剎車 刹车 制动 感嘆號 感叹号 圓圈 圆圈 煞車油 刹车油",copy:[
   ["Brake system","If the red light stays on after releasing the parking brake, stop safely. Do not drive on. Arrange a tow.","It can mean low brake fluid or a hydraulic fault. If the ABS light is on too, the car may also lose control of how it distributes braking force. The rear wheels could lock sooner than expected."],
   ["煞車系統","放開手掣後紅燈仍亮，請安全停車，切勿繼續行駛，安排拖車。","可能是煞車油不足或液壓系統故障。若 ABS 燈同時亮起，煞車力分配也可能失效，後輪有機會提早鎖死。"],
   ["制动系统","松开驻车制动后红灯仍亮，请安全停车，切勿继续行驶，安排拖车。","可能是刹车油不足或液压系统故障。如果 ABS 灯也亮起，制动力分配可能失效，后轮可能提前抱死。"]
  ]},
  {id:"abs",colors:["amber"],aliases:"anti lock antilock brakes circle round skidding 防鎖死 防抱死 煞車 刹车",copy:[
   ["Anti-lock brakes (ABS)","ABS and a red brake warning together? Stop safely and get a tow. With ABS alone, leave extra room and arrange prompt service.","If only ABS is on and the pedal feels normal, regular braking usually remains. The wheels may lock during hard braking. If the pedal feels soft or stopping feels different, pull over safely and get help."],
   ["防鎖死煞車（ABS）","若同時亮起紅色煞車燈，安全停車並召拖車。只有 ABS 燈亮，請增加車距並盡快檢修。","若只有 ABS 燈亮而腳掣感覺正常，一般仍有基本煞車功能，但急煞時車輪可能鎖死。若腳掣變軟或煞車反應異常，請安全停車求助。"],
   ["防抱死制动（ABS）","若红色制动灯也亮起，安全停车并叫拖车。只有 ABS 灯亮，请增大车距并尽快检修。","若只有 ABS 灯亮且踏板感觉正常，通常仍有基本制动功能，但急刹时车轮可能抱死。若踏板变软或刹车反应异常，请安全停车求助。"]
  ]},
  {id:"charge",colors:["red"],aliases:"battery plus minus generator alternator power 12v 12 volt car 充電 電池 电池 電瓶 电瓶 發電機 发电机",copy:[
   ["Charging system","Battery symbol on while driving? Stop safely, switch off and call for help. The car may lose power.","The 12 V system may have stopped charging. The cause could be the alternator, its drive belt or another electrical fault. The symbol alone doesn’t tell you to replace the battery."],
   ["充電系統","行駛時電池燈亮起，請安全停車，熄匙求助。車輛可能突然失去動力。","12 V 系統可能已停止充電。原因可能是發電機、傳動皮帶或其他電路故障。單憑這盞燈無法判斷是否需要換電池。"],
   ["充电系统","行驶时电瓶灯亮起，请安全停车，熄火求助。车辆可能突然失去动力。","12 V 系统可能已停止充电。原因可能是发电机、传动皮带或其他电路故障。仅凭这盏灯无法判断是否需要换电瓶。"]
  ]},
  {id:"oil",colors:["red"],aliases:"oil pressure can genie lamp drip low engine 機油 机油 油壓 油压",copy:[
   ["Engine oil pressure","Stop safely and shut the engine off immediately. Leave it off and call for assistance.","Low oil pressure can starve moving parts of lubrication and quickly damage the engine. Even a normal oil level cannot rule it out. This red oil can is different from a routine oil change reminder."],
   ["引擎機油壓力","立即在安全位置停車並關掉引擎。切勿重新啟動，請召道路救援。","油壓不足會令活動零件缺乏潤滑，短時間內便可能損壞引擎。即使油量正常也可能出現低油壓。紅色油壺燈有別於一般換油提示。"],
   ["发动机机油压力","立即在安全位置停车并关闭发动机。切勿重新启动，请联系道路救援。","油压不足会让活动部件缺少润滑，短时间内就可能损坏发动机。即使油量正常也可能出现低油压。红色油壶灯不同于常规换油提醒。"]
  ]},
  {id:"level",colors:["amber"],aliases:"engine oil level can drip low sensor min wavy line 機油 机油 油位 油量",copy:[
   ["Engine oil level","Stop safely, switch off and follow the manual’s oil-level check. If it’s a red oil can or says low pressure, leave the engine off and get help.","An amber oil can with MIN or a wavy line can mean low oil. On some cars flashing indicates a sensor problem. Use only the specified oil if a top-up is needed. Never overfill."],
   ["機油油位","安全停車並關掉引擎，按手冊檢查油位。若油壺燈是紅色或顯示油壓低，切勿重啟，請求助。","黃色油壺配 MIN 或波浪線可能表示機油不足。部分車款閃爍表示感應器故障。如需補充，請用指定機油，切勿過量。"],
   ["机油液位","安全停车并关闭发动机，按手册检查机油液位。若油壶灯为红色或显示油压低，切勿重启，请求助。","黄色油壶配 MIN 或波浪线可能表示机油不足。部分车型闪烁表示传感器故障。如需补充，请用指定机油，切勿过量。"]
  ]},
  {id:"hot",colors:["red"],aliases:"temperature thermometer water waves overheating hot coolant radiator heat 水溫 水温 高溫 高温 過熱 过热 冷卻液 冷却液 low level antifreeze",copy:[
   ["Coolant overheating","Pull over safely now. Follow the dash instructions and get help. Never open a hot cooling system cap.","A red thermometer can mean overheating or low coolant. Driving on can damage the engine. If you see steam, turn the engine off, stay clear and leave the hood closed until the steam stops."],
   ["冷卻液過熱","立即安全停車，按儀錶指示處理並求助。高溫時切勿打開水箱或冷卻液壺蓋。","紅色溫度計表示引擎可能過熱或冷卻液不足，繼續行駛可令引擎嚴重損壞。如有蒸氣，關掉引擎並保持距離，待蒸氣完全消散才可開啟引擎蓋。"],
   ["冷却液过热","立即安全停车，按仪表提示处理并求助。高温时切勿打开水箱或冷却液壶盖。","红色温度计表示发动机可能过热或冷却液不足，继续行驶会严重损坏发动机。如有蒸汽，关闭发动机并保持距离，等蒸汽完全消散后再打开发动机盖。"]
  ]},
  {id:"srs",colors:["red","amber"],aliases:"air bag airbag SRS restraint person seated ball passenger pretensioner 安全氣袋 安全氣囊 安全气囊 氣袋 气囊",copy:[
   ["Airbag system (SRS)","If the light stays on or flashes after startup, arrange an immediate inspection.","Airbags or seat belt pretensioners may fail to protect you in a crash. A separate passenger airbag OFF indicator can be normal with an empty seat. Never try to repair airbag wiring yourself."],
   ["安全氣袋系統（SRS）","啟動後若長亮或閃爍，請立即安排檢查。","發生碰撞時，安全氣袋或安全帶預緊器可能無法正常運作。前座乘客位無人時，獨立的乘客氣袋 OFF 指示燈亮起可能屬正常。切勿自行修理氣袋線路。"],
   ["安全气囊系统（SRS）","启动后若常亮或闪烁，请立即安排检查。","发生碰撞时，安全气囊或安全带预紧器可能无法正常工作。副驾驶位无人时，单独的乘客气囊 OFF 指示灯亮起可能属于正常情况。切勿自行修理气囊线路。"]
  ]},
  {id:"passenger",colors:["amber"],aliases:"passenger airbag air bag off person seat ball SRS deactivated 氣袋 氣囊 气囊 乘客 副駕駛 副驾驶 關閉 关闭",copy:[
   ["Passenger airbag OFF","If an adult is sitting there and OFF stays lit, stop safely. Have them use a suitable rear seat until you resolve the warning.","The front passenger airbag is disabled. An empty seat can trigger this on some models. Check the manual’s seating instructions. If the indicator behaves unexpectedly, arrange an inspection."],
   ["乘客安全氣袋 OFF","若有成人坐在前座而 OFF 仍亮，請安全停車。在問題解決前，請乘客改坐合適的後座。","前座乘客安全氣袋已停用。部分車款在座位無人時會亮起此燈。請查閱手冊的乘坐指引，若顯示異常請安排檢查。"],
   ["副驾驶安全气囊 OFF","若有成人坐在副驾驶位而 OFF 仍亮，请安全停车。在问题解决前，请乘客改坐合适的后座。","前排乘客安全气囊已停用。部分车型在座位无人时会亮起此灯。请查阅手册的乘坐说明，若显示异常请安排检查。"]
  ]},
  {id:"master",colors:["amber","red"],aliases:"master general warning triangle exclamation mark point hazard ! caution attention 三角形 三角 感嘆號 感叹号 驚嘆號 惊叹号",copy:[
   ["Master warning","Read the accompanying message as soon as it’s safe. If it says STOP, pull over safely and call for help.","Several systems share this triangle. The message identifies the issue and its urgency. If braking, steering or power changes unexpectedly, stop safely even if the triangle is yellow."],
   ["主警示燈","在安全情況下盡快查看儀錶訊息。若顯示 STOP，請安全停車求助。","多個系統共用這個三角形，訊息才會說明問題和緊急程度。即使是黃燈，若煞車、轉向或動力異常，也要安全停車。"],
   ["主警告灯","在安全的情况下尽快查看仪表信息。若显示 STOP，请安全停车求助。","多个系统共用这个三角形，提示信息会说明问题和紧急程度。即使是黄灯，若制动、转向或动力异常，也要安全停车。"]
  ]},
  {id:"eps",colors:["amber","red"],aliases:"power steering wheel EPS MDPS exclamation mark point ! heavy 方向盤 方向盘 軚盤 轉向 转向 感嘆號 感叹号",copy:[
   ["Power steering (EPS)","Keep both hands on the wheel and pull over safely. If steering feels heavy or the warning persists, get help before continuing.","Steering assistance may be reduced or lost. Turning can take much more effort, particularly at low speeds. Follow the message for your model."],
   ["動力轉向（EPS）","雙手握穩軚盤，安全靠邊停車。若轉向變重或警示未消失，先求助再決定能否繼續行駛。","轉向輔助可能減弱或失效，尤其低速轉彎時會費力得多。請按車輛的儀錶指示處理。"],
   ["转向助力（EPS）","双手握稳方向盘，安全靠边停车。若转向变重或警告未消失，先求助再决定能否继续行驶。","转向助力可能减弱或失效，尤其低速转弯时会费力得多。请按车辆的仪表提示处理。"]
  ]},
  {id:"traction",colors:["amber"],aliases:"stability control slippery car skid squiggly lines ESC ESP TCS DSC VSC traction slip OFF flashing 防滑 打滑 循跡 牵引力 穩定 稳定",copy:[
   ["Traction & stability","Flashing on a slippery road? Ease off and steer smoothly. If it stays on, check for OFF or a fault message.","Flashing often means the car is correcting wheelspin or a skid. Restore the system for normal driving if switched off. An unexplained steady light can mean assistance is unavailable. Drive cautiously and arrange service."],
   ["循跡及車身穩定系統","濕滑路面上閃爍？放鬆油門，平穩轉向。長亮時查看是否顯示 OFF 或故障訊息。","閃爍通常表示系統正控制車輪空轉或打滑。如已關閉，正常駕駛時應重新開啟。無故長亮表示輔助功能可能失效，請小心駕駛並安排檢修。"],
   ["牵引力与车身稳定系统","湿滑路面上闪烁？松开油门，平稳转向。常亮时查看是否显示 OFF 或故障信息。","闪烁通常表示系统正在控制车轮空转或打滑。如已关闭，正常驾驶时应重新开启。无故常亮表示辅助功能可能失效，请小心驾驶并安排检修。"]
  ]},
  {id:"esc-off",colors:["amber"],aliases:"skidding car squiggly traction stability tcs dsc esp esc off disabled slip slippery 防滑 打滑 關閉 关闭 穩定 稳定",copy:[
   ["Stability control OFF","Restore the system for normal driving when safe. Leave extra space if it won’t turn back on.","OFF means some traction or stability functions are disabled. This is different from the same car symbol flashing while the system helps control a skid. Have an unexpected OFF light checked."],
   ["車身穩定系統 OFF","情況安全時恢復系統作日常駕駛。如無法重新開啟，請增加車距。","OFF 代表部分循跡或車身穩定功能已關閉。有別於系統介入防滑時閃爍的車形燈號。若無故顯示 OFF，請安排檢查。"],
   ["车身稳定系统 OFF","在安全情况下恢复系统以便正常驾驶。如无法重新开启，请增大车距。","OFF 表示部分牵引力或车身稳定功能已关闭。有别于系统介入防滑时闪烁的车形灯号。若无故显示 OFF，请安排检查。"]
  ]},
  {id:"park",colors:["red","amber"],aliases:"parking p park hand brake handbrake epb circle electronic flashing 手掣 手剎 手刹 駐車 驻车",copy:[
   ["Parking brake","A red P is normal when parked with the brake on. Release it fully before moving. If it won’t release, do not drive.","A flashing P or amber EPB light can mean an electronic parking brake fault. Secure the vehicle against rolling and get help. A red brake warning that remains on after release also needs immediate attention."],
   ["泊車煞車（手掣）","拉起手掣時紅色 P 亮起屬正常。起步前要完全放開，如無法鬆開，切勿行駛。","P 閃爍或黃色 EPB 燈亮可能是電子手掣故障。確保車輛不會溜動並求助。放開後紅色煞車警示燈仍亮也要立即處理。"],
   ["驻车制动（手刹）","拉起手刹时红色 P 亮起属于正常。起步前要完全松开，如无法释放，切勿行驶。","P 闪烁或黄色 EPB 灯亮可能是电子手刹故障。确保车辆不会溜动并求助。松开后红色制动警告灯仍亮也要立即处理。"]
  ]},
  {id:"belt",colors:["red"],aliases:"seatbelt seat belt person buckle unbuckled safety 安全帶 安全带",copy:[
   ["Seat belt","Stop safely and make sure everyone is properly buckled in before moving.","A heavy bag can trigger a passenger seat sensor. Secure cargo away from the seat. If a correctly fastened belt still triggers the warning, have the buckle and sensor checked."],
   ["安全帶","請安全停車，確認所有人已正確扣好安全帶才起步。","重物可能觸發乘客座感應器，請將行李移離座椅並固定。若已扣好仍有警示，請檢查帶扣及感應器。"],
   ["安全带","请安全停车，确认所有人已正确系好安全带再起步。","重物可能触发乘客座传感器，请将行李移离座椅并固定。若已系好仍有警告，请检查带扣和传感器。"]
  ]},
  {id:"door",colors:["red","amber"],aliases:"open door trunk hood boot bonnet hatch tailgate liftgate ajar car 車門 车门 尾門 尾门 引擎蓋 后备箱",copy:[
   ["Door, hood or trunk open","Pull over safely and close the indicated panel securely before driving on.","A loose latch can let a panel fly open. If it won’t lock into place, get help. If it is latched but the light stays on, have the latch and switch inspected."],
   ["車門、引擎蓋或尾門未關好","安全靠邊停車，確認提示的車門或蓋板已鎖緊才繼續行駛。","鎖扣鬆脫可能令車門或蓋板突然打開。如無法扣緊，請求助。若確定已關好但燈仍亮，請檢查鎖扣和感應開關。"],
   ["车门、发动机盖或后备箱未关好","安全靠边停车，确认提示的车门或盖板已锁紧再继续行驶。","锁扣松脱可能让车门或盖板突然打开。如无法扣紧，请求助。若确定已关好但灯仍亮，请检查锁扣和感应开关。"]
  ]},
  {id:"trans",colors:["amber","red"],aliases:"gearbox gear cog transmission automatic AT temp powertrain exclamation point mark ! 波箱 變速箱 变速箱 齒輪 齿轮 感嘆號 感叹号",copy:[
   ["Transmission warning","Pull over safely, read the display and get assistance. Do not keep driving with slipping gears, jerking or a stop message.","A gear symbol or AT warning can mean overheating or a transmission fault. Cooling instructions vary. Follow your vehicle’s instructions about leaving the engine running or switching it off."],
   ["波箱警示燈","安全停車，查看儀錶並求助。如波箱打滑、換檔頓挫或有停車指示，切勿繼續行駛。","齒輪或 AT 燈可能表示波箱過熱或故障。各款車的冷卻方法不同，請按車輛指示決定讓引擎怠速或關掉引擎。"],
   ["变速箱警告灯","安全停车，查看仪表并求助。如变速箱打滑、换挡顿挫或有停车指示，切勿继续行驶。","齿轮或 AT 灯可能表示变速箱过热或故障。不同车型的冷却方法不同，请按车辆提示决定让发动机怠速或关闭发动机。"]
  ]},
  {id:"awd",colors:["amber"],aliases:"4wd 4x4 awd all wheel drive axles differential 四驅 四驱 四輪驅動 四轮驱动",copy:[
   ["All-wheel drive (AWD)","Avoid slippery routes and hard acceleration. Stop safely if instructed or if handling changes.","Overheating, mismatched tires or a fault can limit power to one axle. Follow the display and arrange an inspection if the warning persists. A selected 4WD mode can have a separate status light."],
   ["四輪驅動（AWD）","避免濕滑路段和急加速。若操控有異或儀錶指示停車，請安全停車。","過熱、輪胎規格不符或系統故障，可能限制其中一軸的動力。按提示處理，若警示持續請安排檢查。部分車另有四驅模式指示燈。"],
   ["四轮驱动（AWD）","避免湿滑路段和急加速。若操控异常或仪表提示停车，请安全停车。","过热、轮胎规格不符或系统故障可能限制其中一轴的动力。按提示处理，若警告持续请安排检查。部分车辆另有四驱模式指示灯。"]
  ]},
  {id:"fuel",colors:["amber"],aliases:"low fuel gas petrol pump empty diesel 加油 汽油 油站 油量",copy:[
   ["Low fuel","Refuel at the next safe opportunity. Avoid counting on a fixed distance after the light comes on.","The remaining range depends on traffic, speed and terrain. Running out can leave you stranded and on some vehicles can cause misfires."],
   ["燃油不足","盡快在安全的地方加油。亮燈後可行駛的距離並不固定。","餘下里程視乎路況、車速和地勢。燃油耗盡會令車輛拋錨，部分車款也可能出現汽缸失火。"],
   ["燃油不足","尽快在安全的地方加油。亮灯后可行驶的距离并不固定。","剩余里程取决于路况、车速和地形。燃油耗尽会让车辆抛锚，部分车型还可能出现气缸失火。"]
  ]},
  {id:"washer",colors:["amber"],aliases:"washer fluid windscreen windshield spray water low wiper 玻璃水 雨刷 噴水 喷水 水撥",copy:[
   ["Washer fluid","Refill the washer reservoir with suitable fluid while parked. If you can’t see clearly, stop somewhere safe.","The spray may run out just when you need to clear road salt or dirt. Choose fluid rated for the temperatures where you drive."],
   ["玻璃清洗液不足","停車後補充合適的玻璃清洗液。若視線受阻，請先在安全地方停車。","需要清走路鹽或污垢時，清洗液可能剛好用盡。請按當地氣溫選用合適的清洗液。"],
   ["玻璃水不足","停车后补充合适的玻璃水。若视线受阻，请先在安全的地方停车。","需要清除路盐或污垢时，玻璃水可能刚好用完。请按当地气温选用合适的玻璃水。"]
  ]},
  {id:"service",colors:["amber","white"],aliases:"wrench spanner maintenance oil change service due reminder tool 扳手 士巴拿 保養 保养 換油 换油",copy:[
   ["Wrench or service due","Read the message first. Book any due service. If it mentions a fault or power drops, stop safely and get help.","On some cars a wrench is a scheduled maintenance reminder. Other brands use it for a powertrain fault. A red oil pressure light needs an immediate stop, even if you just had an oil change."],
   ["扳手或保養提示","先看儀錶訊息。到期請預約保養。若提示故障或動力下降，請安全停車求助。","部分車款以扳手提示定期保養，另一些則用來表示動力系統故障。即使剛換過機油，紅色油壓燈亮起仍須立即安全停車。"],
   ["扳手或保养提醒","先看仪表信息。到期请预约保养。若提示故障或动力下降，请安全停车求助。","部分车型用扳手提醒定期保养，另一些则用来表示动力系统故障。即使刚换过机油，红色油压灯亮起仍须立即安全停车。"]
  ]},
  {id:"key",colors:["amber","red"],aliases:"key fob missing smart battery start remote immobilizer 鎖匙 钥匙 遙控 遥控",copy:[
   ["Key not detected","Once parked safely, find the key and check the display. The car may not restart after you turn it off.","The key may be out of range, its battery may be weak or the key system may have a fault. Use the manual’s backup start method if needed. Have a persistent warning checked."],
   ["偵測不到車匙","安全停車後確認車匙位置並查看提示。熄匙後可能無法再次啟動。","車匙可能超出感應範圍、電量低或系統故障。如有需要，按車主手冊的後備方法啟動。警示持續請安排檢查。"],
   ["未检测到车钥匙","安全停车后确认钥匙位置并查看提示。熄火后可能无法再次启动。","钥匙可能超出感应范围、电量低或系统故障。如有需要，按车主手册的备用方法启动。警告持续请安排检查。"]
  ]},
  {id:"bulb",colors:["amber"],aliases:"lamp bulb out lighting failure lights exclamation mark point ! brake light 燈泡 灯泡 車燈 车灯 感嘆號 感叹号",copy:[
   ["Exterior light fault","Park safely and check the headlights, signals, brake lights and tail lights. Restore essential lighting before driving.","A failed bulb or electrical fault can make the car harder to see or hide when you’re braking. The dash may identify the affected lamp."],
   ["車外燈光故障","安全停車後檢查頭燈、指揮燈、煞車燈及尾燈。確保必要燈光正常才行駛。","燈泡或電路故障可令其他人難以看見你的車或不知道你正在煞車。儀錶可能會指出哪盞燈有問題。"],
   ["车外灯光故障","安全停车后检查前灯、转向灯、刹车灯和尾灯。确保必要灯光正常再行驶。","灯泡或电路故障可能让别人难以看见您的车或不知道您正在刹车。仪表可能会指出故障灯的位置。"]
  ]},
  {id:"fcw",colors:["amber","red"],aliases:"forward collision alert crash cars star radar camera braking AEB FCW PCS SBS automatic emergency sensor 碰撞 防撞 自動煞車 自动刹车 雷達 雷达",copy:[
   ["Forward collision alert","A red warning or urgent chime can mean a collision risk. Watch the road and brake as needed immediately.","Steady amber can mean the feature is off, blocked or faulty. Leave extra distance and handle braking yourself. Once safely parked, check for snow or dirt on the camera or radar area. Seek service if it persists."],
   ["前方碰撞警示","紅色警示或急促響聲可能表示快要碰撞。立即留意前方，按需要煞車。","黃燈長亮可能是功能關閉、受阻或故障。增加車距，自行控制煞車。安全停車後檢查鏡頭或雷達位置是否有積雪或污垢。若持續亮起請檢修。"],
   ["前方碰撞预警","红色警告或急促提示音可能表示即将碰撞。立即关注前方，按需刹车。","黄灯常亮可能是功能关闭、受阻或故障。增大车距，自行控制制动。安全停车后检查摄像头或雷达位置有无积雪或污垢。若持续亮起请检修。"]
  ]},
  {id:"lane",colors:["amber","white","green"],aliases:"lane keep assist departure drifting lines LKA LDW steering camera 車道 車線 车道 偏離 偏离",copy:[
   ["Lane assistance","Watch the road and keep control of steering. If the car drifts, correct smoothly when safe.","White or green often shows standby or active assistance. A highlighted lane line may signal departure. Amber can mean the camera is blocked or the system is unavailable. Follow the display and get persistent faults checked."],
   ["行車線輔助","專心留意路面並掌控方向。若車輛偏離行車線，在安全情況下平穩修正。","白色或綠色常表示待命或運作中。車線亮起可提示偏離，黃燈可能表示鏡頭受阻或系統無法使用。按提示處理，持續故障請檢修。"],
   ["车道辅助","专心关注路面并掌控方向。若车辆偏离车道，在安全的情况下平稳修正。","白色或绿色常表示待命或运行中。车道线亮起可提示偏离，黄灯可能表示摄像头受阻或系统不可用。按提示处理，持续故障请检修。"]
  ]},
  {id:"blind",colors:["amber"],aliases:"blind spot BSM mirror side car radar passing lane change 盲點 盲区 盲點監察",copy:[
   ["Blind spot alert","A light in the mirror can mean a vehicle is alongside. Wait to change lanes and check mirrors and over your shoulder.","Flashing or a chime when you signal can warn of a conflict. A dashboard OFF or fault message means you cannot count on detection. Have a persistent fault checked."],
   ["盲點警示","倒後鏡燈亮起可能有車在旁。暫緩轉線，查看倒後鏡並回頭確認盲點。","打指揮燈時若閃爍或響起提示聲，可能有碰撞風險。儀錶顯示 OFF 或故障時，切勿依賴偵測功能。故障持續請檢修。"],
   ["盲区预警","后视镜灯亮起可能有车在侧方。暂缓变道，查看后视镜并转头确认盲区。","打转向灯时若闪烁或响起提示音，可能有碰撞风险。仪表显示 OFF 或故障时，切勿依赖检测功能。故障持续请检修。"]
  ]},
  {id:"sonar",colors:["amber","green"],aliases:"parking park sensor assist obstacle sonar proximity P waves radar beeping 泊車 停車 停车 倒車 倒车 雷達 雷达",copy:[
   ["Parking sensors","If the sound becomes continuous, stop and look around before moving. Check for people and obstacles yourself.","Some displays show a P with sound waves. An OFF or fault message can mean the sensors are blocked or disabled. Check for dirt or snow when parked and have persistent faults inspected."],
   ["泊車感應器","如提示音變成長鳴，請停車，親自查看四周是否有人或障礙物，確認安全才移動。","部分車款顯示 P 和聲波。OFF 或故障訊息可能表示感應器受阻或停用。泊好車後查看有沒有污垢或積雪，故障持續請檢修。"],
   ["泊车雷达","如提示音变成长鸣，请停车，亲自查看四周是否有人或障碍物，确认安全再移动。","部分车型显示 P 和声波。OFF 或故障信息可能表示传感器受阻或停用。停好车后查看是否有污垢或积雪，故障持续请检修。"]
  ]},
  {id:"cold",colors:["blue"],aliases:"cold coolant thermometer water waves temperature engine blue 水溫 水温 低溫 低温 冷車 冷车",copy:[
   ["Cold engine","Drive gently while the blue thermometer is on. Avoid hard acceleration until the engine warms up.","On some cars blue means the coolant is still cold. The light normally goes out as it warms. A red temperature warning is urgent and means you should stop safely."],
   ["引擎低溫","藍色溫度計亮起時請溫和駕駛，引擎暖起來前避免急加速。","部分車款以藍燈表示冷卻液溫度仍低，升溫後一般會熄滅。若出現紅色高溫警示，請立即安全停車。"],
   ["发动机低温","蓝色温度计亮起时请平稳驾驶，发动机升温前避免急加速。","部分车型用蓝灯表示冷却液温度仍低，升温后通常会熄灭。若出现红色高温警告，请立即安全停车。"]
  ]},
  {id:"ice",colors:["amber","white","blue"],aliases:"cold low temperature snowflake snow flake ice frost icy road slippery winter outside 雪花 結冰 结冰 低溫 低温",copy:[
   ["Possible icy roads","Slow down smoothly, leave more space and avoid abrupt braking or sharp steering.","The snowflake warns that the outside temperature is low enough for ice to form. It cannot tell whether the road ahead actually has ice. Slippery patches can exist even without the light."],
   ["路面可能結冰","平穩減速，增加車距，避免急煞或突然轉向。","雪花表示車外氣溫低，路面可能結冰。系統無法確定前方是否有冰，即使燈號沒亮也可能遇上濕滑路段。"],
   ["路面可能结冰","平稳减速，增大车距，避免急刹或突然转向。","雪花表示车外气温低，路面可能结冰。系统无法确定前方是否有冰，即使灯没亮也可能遇到湿滑路段。"]
  ]},
  {id:"wear",colors:["amber"],aliases:"brake pads wear circle dotted dashed broken 煞車皮 迫力皮 刹车片 磨損 磨损",copy:[
   ["Brake pad wear","Arrange a brake inspection promptly. If braking changes or a red brake light appears, stop safely and get help.","Some vehicles monitor pad wear on selected wheels. The broken lines around a circle can mean a pad has reached its wear sensor. An inspection shows how much material remains."],
   ["煞車皮磨損","盡快安排檢查煞車。若煞車反應有異或紅色煞車燈亮起，請安全停車求助。","部分車款只監測個別車輪。圓圈兩側的虛線可能表示煞車皮已磨至感應器位置，需經檢查確認剩餘厚度。"],
   ["刹车片磨损","尽快安排制动检查。若刹车反应异常或红色制动灯亮起，请安全停车求助。","部分车型只监测个别车轮。圆圈两侧的虚线可能表示刹车片已磨到传感器位置，需要检查确认剩余厚度。"]
  ]},
  {id:"security",colors:["red","amber"],aliases:"car lock padlock key security anti theft alarm immobiliser immobilizer flashing blinking 防盜 防盗 鎖頭 车锁",copy:[
   ["Security indicator","A slow blink with the car off is often normal. If it won’t start, check the key and the dash message.","The immobilizer may be armed or unable to recognize the key. Try the spare key or the backup procedure in the manual. Seek help if the car still won’t start."],
   ["防盜指示燈","熄匙後慢閃通常屬正常。若無法啟動，請檢查車匙及儀錶提示。","防盜系統可能已啟動或未能辨認車匙。試用後備車匙或手冊所列的後備啟動方法。仍無法啟動請求助。"],
   ["防盗指示灯","熄火后慢闪通常属于正常。若无法启动，请检查钥匙及仪表提示。","防盗系统可能已启动或未能识别钥匙。尝试备用钥匙或手册列出的备用启动方法。仍无法启动请寻求帮助。"]
  ]},
  {id:"hold",colors:["green","white"],aliases:"auto hold autohold brake stopped automatic 煞車保持 自動駐車 自动驻车",copy:[
   ["Auto Hold","Check whether the display says ready or holding. Keep the brake pressed if you’re unsure.","When actively holding, the system keeps the brakes applied at a stop. It may release as you accelerate. Select Park where fitted and set the parking brake before leaving the car."],
   ["自動駐車","查看儀錶顯示待命還是已制動。不確定時繼續踩住煞車。","系統正在制動時可讓車輛保持停定，踩油門時可能自動解除。離車前請先轉至 P 檔（如有）並拉好手掣。"],
   ["自动驻车","查看仪表显示待命还是正在制动。不确定时请继续踩住刹车。","系统正在制动时可让车辆保持静止，踩油门时可能自动解除。离车前请先挂入 P 挡（如有）并拉好手刹。"]
  ]},
  {id:"start",colors:["green","white","amber"],aliases:"auto start stop i istop idle engine a circle arrow restart 自動啟停 自动启停 怠速",copy:[
   ["Auto stop-start","When the engine pauses at a stop, keep the brake applied. It can restart automatically. Switch the car off fully before leaving.","A green A in a circular arrow often means the engine has paused. A crossed-out symbol can indicate the feature is unavailable. Check the display if the light flashes or turns amber."],
   ["引擎自動啟停","停車時若引擎暫停，請繼續踩穩煞車。引擎可自行重啟，離車前必須完全關閉電源。","綠色環形箭嘴內的 A 常表示引擎暫停。劃線圖案可能代表功能暫時無法使用。若閃爍或轉黃，請查看儀錶提示。"],
   ["发动机自动启停","停车时若发动机暂停，请继续踩稳刹车。发动机可能自动重启，离车前必须完全关闭电源。","绿色环形箭头内的 A 常表示发动机暂停。带斜线的图案可能代表功能暂时不可用。若闪烁或变黄，请查看仪表提示。"]
  ]},
  {id:"high",colors:["blue"],aliases:"high beam main brights headlight straight lines 遠光燈 高燈 远光灯",copy:[
   ["High beams","Switch to low beams when following or meeting other road users.","The blue headlamp with straight beams usually means your high beams are shining. A similar icon with an A often indicates automatic high-beam assistance. Check the beam yourself to avoid glare."],
   ["高燈（遠光燈）","跟車或有車迎面駛來時，請轉用低燈。","藍色頭燈配水平光線通常表示高燈正在照射。帶 A 的圖案常代表自動高燈輔助。請自行確認燈光，避免令別人眩目。"],
   ["远光灯","跟车或有车迎面驶来时，请切换到近光灯。","蓝色车灯配水平光线通常表示远光灯已开启。带 A 的图案常代表自动远光灯辅助。请自行确认灯光，避免影响他人视线。"]
  ]},
  {id:"low",colors:["green"],aliases:"low beam dipped headlight angled lines light 低燈 近光燈 近光灯",copy:[
   ["Low beams","The downward lines show your low beams are on. Check the switch when visibility drops.","Daytime running lights can leave the back of the car unlit. Make sure both your headlights and tail lights are on when conditions call for them."],
   ["低燈（近光燈）","向下的光線表示低燈已開啟。能見度下降時查看燈掣。","日間行車燈亮起時尾燈未必會亮。光線不足時，請確認頭燈和尾燈都已開啟。"],
   ["近光灯","向下的光线表示近光灯已开启。能见度下降时检查灯光开关。","开启日间行车灯时尾灯不一定会亮。光线不足时，请确认前灯和尾灯都已开启。"]
  ]},
  {id:"auto-beam",colors:["green","white"],aliases:"automatic auto high beam assist A headlight headlights 自動高燈 远光 自动 远光灯 遠光燈",copy:[
   ["Automatic high beams","Check the blue high-beam indicator to see whether the high beams are actually on. Dip them manually if needed.","A headlamp with an A often means automatic high beams are enabled. The camera may miss other road users, especially with poor visibility or a blocked windshield."],
   ["自動高燈","查看藍色高燈指示燈，確認高燈是否正在照射。有需要時自行轉用低燈。","頭燈內有 A 通常表示自動高燈已啟用。能見度低或擋風玻璃受阻時，鏡頭可能偵測不到其他道路使用者。"],
   ["自动远光灯","查看蓝色远光指示灯，确认远光灯是否正在照射。有需要时手动切换到近光灯。","车灯内有 A 通常表示自动远光功能已开启。能见度低或挡风玻璃受阻时，摄像头可能检测不到其他道路使用者。"]
  ]},
  {id:"fog",colors:["green"],aliases:"front fog lamp headlights wavy lines 前霧燈 前雾灯",copy:[
   ["Front fog lights","Use them in poor visibility as permitted locally. Switch them off when visibility improves.","The green lamp with a wavy line usually points left. The fog lights spread light low and wide to make the nearby road easier to see."],
   ["前霧燈","按當地規定在能見度低時使用，視野改善後關掉。","帶波浪線的綠色燈號通常向左。前霧燈以低而闊的光束照亮前方近處路面。"],
   ["前雾灯","按当地规定在能见度低时使用，视野改善后关闭。","带波浪线的绿色灯号通常朝左。前雾灯用低而宽的光束照亮前方近处路面。"]
  ]},
  {id:"rear-fog",colors:["amber"],aliases:"rear fog lamp wavy lines back 後霧燈 后雾灯",copy:[
   ["Rear fog light","Switch it off once visibility improves to avoid dazzling drivers behind you.","The amber lamp with a wavy line usually points right. This particularly bright rear light helps others spot your car in dense fog."],
   ["後霧燈","能見度改善後請關掉，以免令後方司機眩目。","帶波浪線的黃色燈號通常向右。後霧燈特別光亮，讓後車在濃霧中較容易看見你的車。"],
   ["后雾灯","能见度改善后请关闭，以免后方司机感到刺眼。","带波浪线的黄色灯号通常朝右。后雾灯特别明亮，让后车在浓雾中更容易看见您的车。"]
  ]},
  {id:"signals",colors:["green"],aliases:"turn indicators signals blinkers flashing hazards arrows four ways 指揮燈 死火燈 轉向燈 转向灯 双闪",copy:[
   ["Turn signals & hazards","One arrow shows a turn signal. Both usually indicate the hazard lights. Check unusually fast blinking.","A rapid flash may point to an exterior signal fault. Park safely and check that the lamps actually work so other drivers can see your intentions."],
   ["指揮燈及危險警告燈","單箭嘴表示轉向，兩邊同時閃通常表示危險警告燈已開。若閃得特別快，請檢查。","快速閃爍可能是車外指揮燈故障。安全停車後檢查燈光，確保其他司機看得見轉向訊號。"],
   ["转向灯和双闪灯","单箭头表示转向，两边同时闪通常表示双闪已开启。若闪得特别快，请检查。","快速闪烁可能是车外转向灯故障。安全停车后检查灯光，确保其他司机看得见转向信号。"]
  ]},
  {id:"cruise",colors:["green","white"],aliases:"cruise control adaptive ACC speedometer dial speed radar 定速 巡航",copy:[
   ["Cruise control","Check the set speed and stay ready to brake. Cancel cruise when conditions are unsuitable.","White often means ready and green often means a speed is set. Adaptive systems can adjust your speed but have limits. You remain responsible for distance and braking."],
   ["定速巡航","確認設定車速並隨時準備煞車。路況不適合時請取消巡航。","白色常代表待命，綠色常代表已設定車速。主動巡航調節車速的能力有限，仍須自行掌握車距和煞車。"],
   ["定速巡航","确认设定车速并随时准备刹车。路况不适合时请取消巡航。","白色常代表待命，绿色常代表已设定车速。自适应巡航调节车速的能力有限，仍须自行掌握车距和制动。"]
  ]},
  {id:"glow",colors:["amber"],aliases:"glow plugs coil loop spiral diesel preheat flashing 柴油 預熱 预热 线圈",copy:[
   ["Diesel glow plugs","Briefly on before starting? Wait for preheating to finish. If it stays on or flashes while running, seek prompt service.","The coil shows diesel preheating. On some cars the same light signals an engine management fault while driving. If power drops sharply, stop safely and get assistance."],
   ["柴油預熱燈","啟動前短暫亮起，請等待預熱完成。行車時長亮或閃爍請盡快檢修。","線圈圖案表示柴油引擎正在預熱。部分車款行車時亮起代表引擎管理系統故障。若動力驟降，請安全停車求助。"],
   ["柴油预热灯","启动前短暂亮起，请等待预热完成。行驶中常亮或闪烁请尽快检修。","线圈图案表示柴油发动机正在预热。部分车型行驶时亮起代表发动机管理系统故障。若动力骤降，请安全停车求助。"]
  ]},
  {id:"dpf",colors:["amber"],aliases:"particulate filter exhaust soot smoke DPF diesel dots 柴油 碳粒 顆粒 颗粒 捕集器",copy:[
   ["Diesel particulate filter","Follow your model’s filter message. If the light flashes or a malfunction appears, arrange immediate service.","Soot may have built up in the exhaust filter. Some models specify a driving cycle to clear it. Instructions vary. Never attempt a cleaning drive with an active fault or a stop warning."],
   ["柴油微粒過濾器（DPF）","按車款的過濾器提示處理。若閃爍或顯示故障，請立即安排檢修。","排氣過濾器可能積聚碳粒。部分車款需按指定方式行駛來清除積碳，各款車要求不同。若有故障或停車警示，切勿嘗試行車清潔。"],
   ["柴油颗粒捕集器（DPF）","按车型的过滤器提示处理。若闪烁或显示故障，请立即安排检修。","排气过滤器可能积聚颗粒。部分车型需按指定方式行驶来清除积碳，各车型要求不同。若有故障或停车警告，切勿尝试行车清洁。"]
  ]},
  {id:"def",colors:["amber","red"],aliases:"DEF diesel exhaust fluid adblue ad blue low refill urea countdown 尿素 柴油 排氣 排气",copy:[
   ["Diesel exhaust fluid (DEF)","Check the remaining range and arrange a refill of the specified fluid promptly. Follow any no-restart message.","Some diesels use DEF, also called AdBlue, to reduce emissions. If it runs out, the engine may refuse to restart. A system fault message needs service even if the tank is full."],
   ["柴油車尿素液（DEF）","查看剩餘里程，盡快安排補充指定尿素液。若提示將無法再次啟動，請按指示處理。","部分柴油車使用 DEF（又稱 AdBlue）減少排放。用盡後引擎可能無法再次啟動。如提示系統故障，即使尿素液已滿也要檢修。"],
   ["柴油车尿素液（DEF）","查看剩余里程，尽快安排补充指定尿素液。若提示将无法再次启动，请按提示处理。","部分柴油车使用 DEF（也称 AdBlue）减少排放。用完后发动机可能无法再次启动。如提示系统故障，即使尿素液已满也要检修。"]
  ]},
  {id:"ev",colors:["amber","red"],aliases:"EV electric hybrid car exclamation mark point ! system service high voltage 混能 混動 混动 電動 电动 高壓 高压 感嘆號 感叹号",copy:[
   ["EV or hybrid system","Read the display immediately. A stop warning or sudden loss of power means pull over safely and call for assistance.","A car with an exclamation mark can signal an electric drive system fault. Seek prompt inspection even if the car feels normal. Leave high-voltage components and orange cables to trained technicians."],
   ["電動或混能系統","立即查看儀錶。若提示停車或動力突然下降，請安全停車求助。","車形加感嘆號可能表示電力驅動系統故障。即使行駛感覺正常也請盡快檢查。高壓零件及橙色電線只可由受訓技師處理。"],
   ["电动或混动系统","立即查看仪表。若提示停车或动力突然下降，请安全停车求助。","车辆图案加感叹号可能表示电驱动系统故障。即使行驶感觉正常也请尽快检查。高压部件和橙色电缆仅可由经过培训的技师处理。"]
  ]},
  {id:"range",colors:["amber"],aliases:"EV electric low traction high voltage battery charge range plug charger 電量 电量 充電 充电 續航 续航",copy:[
   ["EV battery low","Find a reachable charger now. If the remaining range is too short, stop safely and request roadside help.","This refers to energy for driving. Acceleration may become limited as charge falls. A red 12 V battery icon refers to a different electrical system."],
   ["動力電池電量低","盡快找可到達的充電站。若續航里程不足，請安全停車並召道路救援。","這是驅動車輛的電池。電量下降時，加速能力可能受限。紅色 12 V 電池燈代表另一個電力系統。"],
   ["动力电池电量低","尽快寻找能到达的充电站。若续航里程不足，请安全停车并联系道路救援。","这是驱动车辆的电池。电量下降时，加速能力可能受限。红色 12 V 电瓶灯代表另一个电气系统。"]
  ]},
  {id:"turtle",colors:["amber"],aliases:"EV turtle tortoise limited power reduced acceleration limp mode 烏龜 乌龟 動力受限 动力受限",copy:[
   ["Reduced power","Avoid passing and hard acceleration. If you cannot keep up safely, pull over and call for help.","The turtle can appear when battery charge is very low or temperatures are outside the normal range. Check the message for charging, cooling or service instructions."],
   ["動力受限","避免超車或急加速。若無法安全跟上車流，請靠邊停車求助。","電池電量過低或溫度異常時可能亮起烏龜燈。查看儀錶有關充電、冷卻或檢修的指示。"],
   ["动力受限","避免超车或急加速。若无法安全跟上车流，请靠边停车求助。","电池电量过低或温度异常时可能亮起乌龟灯。查看仪表有关充电、冷却或检修的提示。"]
  ]},
  {id:"ready",colors:["green"],aliases:"EV hybrid electric ready start silent 電動 电动 混能 混动 就緒 就绪",copy:[
   ["EV or hybrid READY","Keep your foot on the brake until you intend to move. The vehicle can drive silently.","READY means the drive system is active even if the engine is silent. When parking, select Park, apply the parking brake and switch the vehicle off before getting out."],
   ["電動或混能車 READY","準備起步前請踩穩煞車。車輛即使沒有聲音也能行駛。","READY 代表驅動系統已啟動，即使聽不到引擎聲。泊車時請轉至 P 檔、拉好手掣並關閉車輛電源才離開。"],
   ["电动或混动车 READY","准备起步前请踩稳刹车。车辆即使没有声音也能行驶。","READY 表示驱动系统已启动，即使听不到发动机声。停车时请挂入 P 挡、拉好手刹并关闭车辆电源再离开。"]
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
  "wl-kicker":["Dashboard lights","儀錶警示燈及指示燈","仪表警告灯和指示灯"],
  "wl-question":["What’s that","亮起的是","亮起的是"],
  "wl-highlight":["light?","哪盞燈？","哪盏灯？"],
  "wl-intro":["Park safely before looking up a symbol. Match its shape and colour, then check whether it’s flashing or steady.","請先在安全地方停車，再按圖案和顏色查找，留意燈號是閃爍還是長亮。","请先在安全的地方停车，再按图案和颜色查找，留意灯光是闪烁还是常亮。"],
  "wl-note":["Many lights come on briefly at startup for a self-check. Symbols vary by model. Follow your vehicle’s messages and owner’s manual first.","啟動時多個燈號短暫亮起，通常是系統自檢。不同車款的圖案會有差異，請以車輛提示和車主手冊為準。","启动车辆时多盏灯短暂亮起，通常是系统自检。不同车型的图案会有差异，请以车辆提示和车主手册为准。"],
  "wl-empty":["No matches. Try a shape like “triangle” or remove a colour filter.","找不到相符燈號。試試「三角形」等形狀，或取消顏色篩選。","找不到匹配灯号。试试“三角形”等形状，或取消颜色筛选。"],
  "wl-all":["See all dashboard lights","查看所有燈號","查看全部灯号"]
 };
 const el=id=>document.getElementById("ln-wl-"+id);
 const node=(tag,cls,value)=>{
  const n=document.createElement(tag);n.className=cls;if(value)n.textContent=value;return n;
 };
 const hashFor=(key,l)=>"#lights"+(key?"-"+key:"")+["","-tc","-sc"][l];
 const tokens=s=>s.normalize("NFKC").toLowerCase().match(/[a-z0-9]+|[\u3400-\u9fff]|!/g)||[];
 const ignored=new Set("a an the on in with and of my is car dashboard dash light lights warning symbol icon like shaped looks 燈 灯 號 号 有 的 色 警 示 告".split(" "));
 const colourTerms=new Map(Object.entries(tones).flatMap(([id,t])=>tokens(t[3]).map(word=>[word,id])));
 const searchable=new Map(entries.map(r=>[r.id,tokens([r.id,r.aliases,...r.copy.map(c=>c[0]),...r.colors.map(c=>tones[c][3])].join(" "))]));
 let language=0,filter="",single="",compact=false;
 const expanded=new Set();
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
  const button=node("button","wl-copy",["Copy link to this light","複製此燈號連結","复制此灯号链接"][l]);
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
  details.append(summary,node("p","",why),button,feedback);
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
  q.setAttribute("aria-label",["Search dashboard lights","搜尋燈號","搜索灯号"][l]);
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
