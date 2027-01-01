"use strict";
(function guide(){
 if(/^\/service\/?$/.test(window.location.pathname)){
  window.location.replace("https://driveforma.ai/lane"+window.location.hash);
  return;
 }
 // Render serves the same guide at every capitalisation. Fold only the
 // public path, keeping the query and case-sensitive customer code intact.
 const {pathname:entryPath,search:entrySearch,hash:entryHash}=window.location;
 if(/^\/lane\/?$/i.test(entryPath)&&entryPath!=="/lane"){
  window.history?.replaceState(null,"","/lane"+(entrySearch||"")+entryHash);
 }
 const get=id=>document.getElementById("ln-"+id);
 const make=(tag,cls="")=>{const n=document.createElement(tag);n.className=cls;return n};
 const set=(id,value)=>{get(id).textContent=value};
 const source=new Map(catalog.map(c=>[c.key,c]));
 const short={ac:source.get("ac").names,sh:["Shocks","避震器","减振器","쇼크 업소버"],vs:["Valve stems","氣嘴","气门嘴","밸브 스템"],be:["Bead seal","胎唇密封","胎圈密封","비드 밀봉"],wa:["Alignment","四輪定位","四轮定位","얼라인먼트"],ba:["12 V battery","12 V 電池","12 V 蓄电池","12V 배터리"],fd:["Front diff","前差速器","前差速器","앞 디퍼렌셜"],rd:["Rear diff","後差速器","后差速器","뒤 디퍼렌셜"],cf:["Cabin filter","冷氣隔塵網","空调滤芯","에어컨 필터"],ef:["Engine filter","引擎濾芯","发动机滤芯","엔진 에어 필터"],me:["Emissions","積碳清潔","积碳清洁","배출가스 관리"],ma:["MAF sensor","空氣流量感應器","空气流量传感器","공기 유량 센서"]};
 let selected=null,active="",language=0;
 let planning=false,plannerLoading=false;
 const words={
 "mx-title":["When’s your next service?","愛車下次何時保養？","爱车下次何时保养？","다음 정비는 언제일까요?"],
 "mx-copy": ["Choose your vehicle to see what’s coming up and which past services to check.","選擇愛車，查看下次保養項目及需要核對的過往紀錄。","选择爱车，查看下次保养项目和需要核对的过往记录。","내 차를 선택하면 다음 정비 항목과 이전 정비 기록에서 확인할 내용을 볼 수 있어요."],
 "plan-cta": ["See my maintenance schedule","查看我的保養時間表","查看我的保养时间表","내 차 정비 일정 보기"],
 "kicker": [
  "Independent service guide",
  "獨立汽車保養指南",
  "独立汽车保养指南","독립적인 차량 정비 가이드"],
 "title-start": [
  "Know what you’re",
  "保養費，",
  "保养费，","정비 비용,"],
 "title-end": [
  "paying for.",
  "花得明明白白。",
  "花得明明白白。","어디에 쓰일까요?"],
 "intro": [
  "Lane shows you what each recommended service involves, how it helps and when it’s worth doing. Spend your time and money on the work your car needs.",
  "Lane 用簡短動畫解說報價單上的每項建議，讓你了解保養的內容、好處和合適時機，把時間和金錢花在愛車真正需要的地方。",
  "Lane 用简短动画讲解报价单上的每项建议，让你了解保养的内容、好处和合适时机，把时间和钱花在爱车真正需要的地方。","Lane에서 정비소가 권한 작업의 내용과 효과, 언제 하면 좋은지 확인해 보세요. 내 차에 필요한 정비에 시간과 비용을 쓸 수 있어요."],
 "try": [
  "Browse services",
  "查看保養項目",
  "查看保养项目","정비 항목 보기"],
 "money": [
  "The benefits of timely service",
  "適時保養的好處",
  "适时保养的好处","제때 정비하면 좋은 점"],
 "prompt": ["How you drive, how far you go and how long you’ve had your car all affect what needs attention. Here’s how the right work at the right time can pay off.","駕駛習慣、行車里數和車齡都會影響保養需要。適時保養，對你有甚麼好處？","驾驶习惯、行驶里程和车龄都会影响保养需求。适时保养，对您有哪些好处？","운전 습관, 주행거리, 차령에 따라 필요한 정비가 달라져요. 제때 정비하면 어떤 점이 좋을까요?"],
 "q1": [
  "Help parts last longer",
  "延長零件壽命",
  "延长零件寿命","부품을 더 오래 쓸 수 있어요"],
 "a1": ["Regular care reduces wear on parts that rub against each other every time you drive.","日常保養能減少行駛時零件之間的摩擦和磨損。","日常保养能减少行驶时零件之间的摩擦和磨损。","주행 중 서로 마찰하는 부품은 정기적으로 관리하면 마모를 줄일 수 있어요."],
 "e1": ["For example, fresh differential oil keeps a thin film between the gears. As the oil loses its ability to protect them, the teeth can wear down even while the car still feels fine.","例如，差速器油在齒輪之間形成油膜。油液的保護力下降時，即使開車感覺如常，輪齒也可能逐漸磨損。","例如，差速器油在齿轮之间形成油膜。油液的保护能力下降时，即使开车感觉正常，轮齿也可能逐渐磨损。","예를 들어 새 디퍼렌셜 오일은 기어 사이에 얇은 보호막을 만들어요. 오일의 보호 성능이 떨어지면 주행 중 별다른 이상이 느껴지지 않아도 기어 이가 조금씩 닳을 수 있어요."],
 "q2": [
  "Keep repair costs down",
  "減少日後的維修費",
  "减少日后的维修费用","수리비 부담이 줄어들어요"],
 "a2": ["A small problem can get expensive when it starts damaging the parts around it.","小問題一旦連累其他零件，維修費就可能大增。","小问题一旦损伤周围的零件，维修费用就可能大幅增加。","작은 문제라도 주변 부품까지 손상시키면 수리비가 크게 늘어날 수 있어요."],
 "e2": ["For example, a stuck caliper slide pin can keep a brake pad rubbing against the disc. Cleaning and lubricating the pins can prevent uneven wear and help avoid an early caliper replacement.","例如，煞車卡鉗的導銷卡住，會令煞車皮持續摩擦煞車碟。清潔和潤滑導銷有助減少偏磨，也可能省下提早更換卡鉗的費用。","例如，刹车卡钳的导向销卡住，会让刹车片持续摩擦刹车盘。清洁和润滑导向销有助于减少偏磨，也可能省下提前更换卡钳的费用。","예를 들어 브레이크 캘리퍼의 슬라이드 핀이 고착되면 패드가 디스크에 계속 닿을 수 있어요. 핀을 청소하고 윤활하면 편마모를 줄이고 캘리퍼를 일찍 교체하는 일을 피하는 데 도움이 돼요."],
 "q3": [
  "Stay on the road",
  "減少中途拋錨的機會",
  "减少半路抛锚的风险","갑작스러운 고장을 줄여요"],
 "a3": ["Catching wear early gives you time to book a repair before a breakdown disrupts your day.","及早發現磨損，讓你有時間安排維修，減少中途拋錨打亂行程的機會。","及早发现磨损，让您有时间安排维修，减少半路抛锚打乱行程的风险。","마모를 일찍 발견하면 고장으로 일정에 차질이 생기기 전에 수리를 예약할 수 있어요."],
 "e3": ["For example, a drive belt can crack with age, even on a car you rarely use. If it snaps and the alternator stops charging, the car can run out of power and leave you waiting for a tow.","例如，即使很少開車，傳動皮帶也可能老化龜裂。若皮帶斷裂令發電機停止充電，車輛可能因電力耗盡而拋錨，需要拖車。","例如，即使很少开车，传动皮带也可能老化开裂。若皮带断裂导致发电机停止充电，车辆可能因电量耗尽而抛锚，需要拖车。","예를 들어 차를 거의 타지 않아도 구동 벨트는 오래되면 갈라질 수 있어요. 벨트가 끊어져 발전기가 배터리를 충전하지 못하면 전력이 소진돼 견인이 필요할 수 있어요."],
 "about": [
  "Lane is an independent guide from DriveForma, unaffiliated with your repair shop or vehicle manufacturer. Your shop provides the diagnosis and estimate. Lane explains the services your advisor selects.",
  "Lane 是 DriveForma 提供的獨立指南，與維修中心或汽車製造商並無隸屬關係。維修中心負責診斷和報價，Lane 解說服務顧問所選的項目。",
  "Lane 是 DriveForma 提供的独立指南，与维修店或汽车制造商没有隶属关系。维修店负责诊断和报价，Lane 讲解服务顾问选择的项目。","Lane은 DriveForma에서 제공하는 독립적인 안내 서비스로, 정비소나 자동차 제조사와 제휴 관계가 없습니다. 진단과 견적은 정비소가 제공하며, Lane은 서비스 어드바이저가 선택한 정비 항목을 설명합니다."]
};
 const lightsTitle=["Dashboard symbols","儀錶板符號","仪表盘符号","계기판 경고등"];
 let lightMode=false,lightKey="",lightsLoading=false;
 const privacy=["Privacy Policy","私隱政策（英文）","隐私政策（英文）","개인정보 처리방침(영문)"];
 const libraryLabel=["Service library","保養項目一覽","保养项目一览","정비 항목 안내"];
 let feature=0,library=false;
 function libraryLink(key,l){
  return "#services"+(key?"-"+key:"")+(l?"-"+labels.langs[l]:"");
 }
 // Pause the current frame in place, including when changing topics or language.
 let paused=false;
 const motionButtons=["demo-motion","replay","wl-motion"].map(get).filter(Boolean);
 function motionLabels(l){
  const label=(paused?["Resume animation","繼續播放動畫","继续播放动画","애니메이션 다시 재생"]:["Pause animation","暫停動畫","暂停动画","애니메이션 일시 정지"])[l];
  get("shell").setAttribute("data-paused",String(paused));
  for(const btn of motionButtons){
   btn.setAttribute("aria-label",label);
   btn.title=label;
  }
  set("replay",(paused?["Resume","繼續播放","继续播放","계속 재생"]:["Pause","暫停","暂停","일시 정지"])[l]);
 }
 for(const btn of motionButtons)btn.onclick=()=>{paused=!paused;motionLabels(language)};
 function mast(l){
  motionLabels(l);
  document.documentElement.lang=get("shell").lang=labels.locale[l];
  locale.value=labels.langs[l];
  get("language-code").textContent=["EN","繁中","简中","KO"][l];
  get("nameplate").href=get("home-link").href=l?"/lane#"+labels.langs[l]:"/lane";
  set("powered",labels.powered[l]);set("privacy",privacy[l]);
  get("langs").setAttribute("aria-label",["Language","語言","语言","언어"][l]);
  get("home-link").hidden=!selected&&!lightMode&&!planning;
  const planURL="#maintenance"+(l?"-"+labels.langs[l]:"");
  get("plan-link").hidden=planning;
  get("plan-link").href=get("plan-cta").href=planURL;
  set("plan-link",["My Maintenance Schedule","我的保養時間表","我的保养时间表","내 차 정비 일정"][l]);
  get("note").hidden=!!selected||lightMode||planning;
  for(const id of ["lights-link","lights-cta"]){
   set(id,lightsTitle[l]);get(id).href="#lights"+(l?"-"+labels.langs[l]:"");
  }
  get("lights-link").hidden=lightMode&&!lightKey;
  get("quick").setAttribute("aria-label",["Lane navigation","Lane 導覽","Lane 导航","Lane 메뉴"][l]);
   for(const [id,title,href,current] of [
    ["browse",["Services","保養項目","保养项目","정비 항목"][l],libraryLink("",l),library],
    ["lights",["Dashboard lights","儀錶板燈號","仪表盘灯号","계기판 경고등"][l],get("lights-cta").href,lightMode],
    ["plan",["Maintenance schedule","保養時間表","保养时间表","내 차 정비 일정"][l],planURL,planning]
   ]){
    const item=get("quick-"+id);
    item.textContent=title;item.href=href;
    if(current)item.setAttribute("aria-current","page");else item.removeAttribute("aria-current");
   }
   get("browse").hidden=!!selected;
  get("browse").href=libraryLink("",l);
  set("browse",words.try[l]);
  set("tagline",["Car service, explained.","汽車保養，簡單易明。","汽车保养，简单易懂。","쉽게 이해하는 차량 정비"][l]);
  set("explore",["Explore","探索","探索","둘러보기"][l]);
  set("more",["Also by DriveForma","DriveForma 其他產品","DriveForma 其他产品","DriveForma의 다른 서비스"][l]);
  set("sales",["The automotive sales workspace.","汽車銷售工作平台。","汽车销售工作平台。","자동차 영업 관리 도구"][l]);
  set("terms",["Terms of Service","服務條款（英文）","服务条款（英文）","이용약관(영문)"][l]);
  set("copyright","© "+(get("copyright").dataset?.year||Math.max(2027,new Date().getFullYear()))+" DriveForma. "+["All rights reserved.","版權所有。","版权所有。","모든 권리 보유."][l]);
  set("home-link",["About Lane","關於 Lane","关于 Lane","Lane 소개"][l]);
 }
 function showExample(){
  const l=language,story=laneCare.stories[feature];
  set("demo-title",story.title[l]);
  get("demo-art").innerHTML=laneCare.drawStory(feature,l);
  set("story-text",story.text[l]);
  get("dots").replaceChildren(...laneCare.stories.map((_,i)=>make("i",i===feature?"here":"")));
  get("demo-prev").setAttribute("aria-label",["Previous story","上一段動畫","上一个动画","이전 이야기"][l]);
  get("demo-next").setAttribute("aria-label",["Next story","下一段動畫","下一个动画","다음 이야기"][l]);
  get("demo").href=libraryLink("",l);
 }
 function plan(){
  const root=get("planner"),l=language;
  mast(l);document.title=get("plan-link").textContent+" · lane. by DriveForma";
  window.history?.replaceState?.(null,"","#maintenance"+(l?"-"+labels.langs[l]:""));
  if(window.LaneMazda&&window.LaneSchedules?.length===4&&window.LaneVehicles){window.LanePlanner.open(root,l,window.LaneMazda);return}
  root.textContent=["Loading vehicles and schedules…","正在載入車型和保養表…","正在加载车型和保养表…","차량과 정비 일정을 불러오는 중…"][l];
  if(plannerLoading)return;
  plannerLoading=true;
  const script=make("script"),fleet=!!window.LaneMazda,books=fleet&&window.LaneSchedules?.length!==4;
  if(books)window.LaneSchedules=[];
  script.src=books?"/lane/schedules.js":fleet?"/lane/vehicles.js":"/lane/mazda.js";
  script.onerror=()=>{
   plannerLoading=false;
   if(fleet&&!books){window.LaneVehicles={};if(planning)plan();return}
   root.textContent=["Schedules unavailable. Refresh to retry.","未能載入，請重新整理。","无法加载，请刷新重试。","정비 일정을 불러올 수 없습니다. 새로고침해 주세요."][language];
  };
  script.onload=()=>{plannerLoading=false;if(!window.LaneMazda||(books?window.LaneSchedules?.length!==4:fleet&&!window.LaneVehicles))script.onerror();else if(planning)plan()};
  document.head.append(script);
 }
 function lights(reset=true){
  const l=language,body=get("wl-body"),status=get("wl-loading");
  mast(l);
  document.title=lightsTitle[l]+" · lane. by DriveForma";
  if(window.LaneLights){
   if(!window.LaneLights.open(l,lightKey,reset)){
    get("shell").hidden=true;get("incomplete").hidden=false;body.hidden=true;
    document.title="Incomplete service link · lane. by DriveForma";return;
   }
   body.hidden=false;status.hidden=true;
   window.history?.replaceState?.(null,"",window.LaneLights.hashFor(lightKey,l));
   return;
  }
  body.hidden=true;status.hidden=false;
  status.textContent=["Loading dashboard symbols…","正在載入儀錶板符號…","正在加载仪表盘符号…","계기판 경고등을 불러오는 중…"][l];
  if(lightsLoading)return;
  lightsLoading=true;
  const script=make("script");script.src="/lane/lights.js";
  script.onerror=()=>{
   lightsLoading=false;
   status.textContent=["Unable to load the guide. Refresh to retry.","未能載入指南，請重新整理。","无法加载指南，请刷新重试。","안내를 불러올 수 없습니다. 새로고침해 주세요."][language];
  };
  script.onload=()=>{
   lightsLoading=false;
   if(!window.LaneLights){script.onerror();return}
   if(lightMode)lights();
  };
  document.head.append(script);
 }
 function landing(){
  mast(language);
  document.title=["Car service explained","汽車保養指南","汽车保养指南","차량 정비 안내"][language]+" · lane. by DriveForma";
  for(const [id,t] of Object.entries(words))set(id,t[language]);
  showExample();
 }
 get("demo-prev").onclick=()=>{feature=(feature+laneCare.stories.length-1)%laneCare.stories.length;showExample()};
 get("demo-next").onclick=()=>{feature=(feature+1)%laneCare.stories.length;showExample()};

 const locale=get("langs");
 labels.buttons.forEach((label,i)=>{
   const opt=make("option");opt.lang=labels.locale[i];opt.value=labels.langs[i];opt.textContent=label;locale.append(opt);
 });
 locale.onchange=()=>{
   const i=labels.langs.indexOf(locale.value);if(i<0)return;
   language=i;
   if(planning)plan();
   else if(lightMode)lights(false);
   else if(selected){
    selected.lang=i;move(active);
    if(!library)window.history?.replaceState?.(null,"",encodeGuide(selected));
   }else{
    window.history?.replaceState?.(null,"",i?"#"+labels.langs[i]:"/lane");landing();
   }
 };
 // Display names and search aliases are independent of the link encoding order.
 const directory={
 al:["Alternator replacement","更換發電機","更换发电机","발전기 교체","charging generator voltage battery warning"],
 st:["Starter motor replacement","更換起動馬達","更换起动机","시동 모터 교체","starting crank solenoid clicking no start"],
 kf:["Key fob battery","更換遙控車匙電池","更换遥控钥匙电池","스마트키 배터리","remote keyless coin cell transmitter 遙控 遥控"],
 bc:["Battery terminal service","電池接線柱保養","蓄电池接线柱保养","배터리 단자 정비","corrosion corroded clean clamps cables acid 腐蝕 腐蚀"],
 oc:["Engine oil & filter","更換機油及濾芯","更换机油和机滤","엔진 오일 및 필터","oil change lube lof oil filter 機油 机油"],
 wb:["Wheel balancing","車輪平衡","车轮平衡","휠 밸런스","vibration wheel weights imbalance shake 輪胎平衡 轮胎平衡"],
 sh:[...source.get("sh").names,"replace both front rear shocks shock absorbers dampers leaking oil leak bounce lf rf lr rr suspension 更換前避震器 更換後避震器 前減震器 後減震器 漏油 更换前减振器 更换后减振器 前避震器 后避震器 前减震器 后减震器 앞 뒤 프론트 리어 쇼바 누유"],
 vs:["Tire valve stem replacement","更換輪胎氣嘴","更换轮胎气门嘴","타이어 밸브 스템 교환","replace 2 two front wheels stems tyre valves tpms leak air pressure 風嘴 氣門嘴 气嘴 气门嘴 공기압"],
 be:["Tire bead resealing","輪胎胎唇重新密封","轮胎胎圈重新密封","타이어 비드 재밀봉","tyre apply bead seal sealer reseal sealing leak leaking air rim seat both front tires repair 胎邊漏氣 胎唇漏氣 胎圈漏气 轮毂漏气 공기 누출"],
 wa:["Wheel alignment & toe adjustment","四輪定位及前束調整","四轮定位及前束调整","휠 얼라인먼트 및 토 조정","adjust toe camber steering pull tracking 四輪定位 四轮定位"],
 ro:["Tire rotation","輪胎換位","轮胎换位","타이어 위치 교환","tyre tire swap rotate 換位 换位"],
 wi:["Wiper blades","更換雨刷膠條","更换雨刮片","와이퍼 블레이드","windshield windscreen streaks 雨刷 水撥"],
 at:["Transmission fluid (automatic)","更換自動波箱油","更换自动变速箱油","자동 변속기 오일","at atf a/t automatic transmission fluid oil gearbox 自動波 波箱油 自動變速箱 自动挡 变速箱油"],
 mt:["Transmission fluid (manual)","更換手動波箱油","更换手动变速箱油","수동 변속기 오일","mt mtf m/t manual gearbox gear oil stick shift standard transmission fluid 手波 波箱油 手排 手動 手動變速箱 手动挡 变速箱油"],
 "ba":["Battery replacement (12 V)","更換電池（12 V）","更换蓄电池（12 V）","12V 배터리 교체","battery replacement 12v starting cca cold cranking amps 12 v 電瓶 電池 电瓶 电池"],
 "of":[...source.get("of").names,"sludge deposits buildup oil gallery galleries feed holes passages lubrication 機油系統清洗 机油系统清洗 发动机油路清洗 油泥 機油油道 机油油道 供油孔 潤滑 润滑 엔진 오일 플러싱 슬러지 오일 통로 공급 구멍"],
 "ac":[...source.get("ac").names,"hvac ac a/c air conditioning evaporator odour smell mildew frigi clean aircon 冷氣 空调 蒸發器 蒸发器"],
 "bf": ["Brake fluid","煞車油（迫力油）","刹车油（制动液）","브레이크액","brakes flush bleed brakefluid hydraulic 迫力油 制動液 制动液 煞車 刹车"],
 "fm": [brakeChoices.fm,"前輪煞車皮＋車削煞車碟","前轮刹车片＋车削刹车盘","앞 브레이크 패드 교체 및 디스크 연마","brakes discs machining resurface resurfacing turn frontbrakes 迫力 前迫力 前煞車 前刹车 前制动 車碟 车盘"],
 "fr": [brakeChoices.fr,"前輪煞車皮＋新煞車碟","前轮刹车片＋新刹车盘","앞 브레이크 패드 및 디스크 교체","brakes discs replace replacement frontbrakes 迫力 前迫力 前煞車 前刹车 前制动 換碟 换盘"],
 "rm": [brakeChoices.rm,"後輪煞車皮＋車削煞車碟","后轮刹车片＋车削刹车盘","뒤 브레이크 패드 교체 및 디스크 연마","brakes discs machining resurface resurfacing turn rearbrakes 迫力 後迫力 後煞車 后刹车 后制动 車碟 车盘"],
 "rr": [brakeChoices.rr,"後輪煞車皮＋新煞車碟","后轮刹车片＋新刹车盘","뒤 브레이크 패드 및 디스크 교체","brakes discs replace replacement rearbrakes 迫力 後迫力 後煞車 后刹车 后制动 換碟 换盘"],
 "bs": [brakeChoices.bs,"煞車保養（四輪）","刹车保养（四轮）","네 바퀴 브레이크 정비","brakes caliper pins slides lubricant lubrication service 4 wheels 迫力 卡鉗 卡钳 养护 保養"],
 "fb": ["Brake service (front)","煞車保養（前輪）","刹车保养（前轮）","앞 브레이크 정비","brakes pads rotors discs frontbrakes 迫力 前迫力 前煞車 前刹车 前制动"],
 "rb": ["Brake service (rear)","煞車保養（後輪）","刹车保养（后轮）","뒤 브레이크 정비","brakes pads rotors discs rearbrakes 迫力 後迫力 後煞車 后刹车 后制动"],
 "cf": ["Cabin air filter","冷氣隔塵網","空调滤芯","에어컨 필터","pollen hvac ac a/c cabinfilter cabinairfilter airfilter 冷氣濾網 空調濾芯 空调滤清器"],
 "co": ["Coolant service","更換冷卻液","更换冷却液","냉각수 교환","flush antifreeze radiator cooling 水箱水 防凍液 防冻液"],
 "fd": ["Differential fluid (front)","差速器油（前）","差速器油（前）","앞 디퍼렌셜 오일","frontdiff gear oil f diff axle 前差 前橋 前桥 齒輪油 齿轮油"],
 "rd": ["Differential fluid (rear)","差速器油（後）","差速器油（后）","뒤 디퍼렌셜 오일","reardiff gear oil r diff axle 後差 后差 後橋 后桥 齒輪油 齿轮油"],
 "db": ["Drive belt","傳動皮帶","传动皮带","구동 벨트","belts serpentine drivebelt accessory only 皮带 皮帶"],
 "bt": ["Drive belt & tensioner","傳動皮帶及張緊器","传动皮带及张紧器","구동 벨트와 텐셔너","belts serpentine drivebelt accessory pulley with 皮带 皮帶"],
 "ef": ["Engine air filter","引擎空氣濾芯","发动机空气滤芯","엔진 에어 필터","intake enginefilter engineairfilter airfilter 風隔 空气滤清器"],
 "lb": ["Light bulbs","車燈燈泡","车灯灯泡","전구","lights lighting headlight taillight lamp signal 頭燈 头灯"],
 "me": ["Major emissions service","引擎積碳清潔","发动机积碳清洁","배출가스 계통 정비","mes carbon intake deposits direct injection gdi 清積碳 清积碳"],
 "ma": ["Mass airflow sensor (MAF)","空氣流量感應器（MAF）","空气流量传感器（MAF）","공기 유량 센서(MAF)","air flow cleaning clean"],
 "sp": ["Spark plugs","火花塞","火花塞","점화 플러그","plug sparkplug ignition 火咀 火嘴"],
 "tb": ["Throttle body","節氣門","节气门","스로틀 바디","throttlebody cleaning clean"],
 "tr": ["Tire repair","輪胎修補","轮胎修补","타이어 수리","tires tyre tyres puncture flat patch fix 補胎 补胎"],
 "ti": ["Tire replacement","輪胎更換","轮胎更换","타이어 교체","tires tyre tyres replace new tread 換胎 换胎"]
};
 for(const item of componentRepairs){
  directory[item.key]=[...item.names,item.keywords,...item.brief];
  short[item.key]=item.brief;
 }
 const sections=serviceSections.map(({labels,keys})=>({
  labels,keys:[...keys,...(keys.includes("bs")?["fb","rb"]:[]),...(keys.includes("lc")?["bu"]:[])].sort((a,b)=>directory[a][0].localeCompare(directory[b][0],"en"))
 }));
 const sortedKeys=sections.flatMap(s=>s.keys);
 const alphabetical=sortedKeys.filter(k=>k!=="fb"&&k!=="rb"&&!source.get(k).legacyOnly);
 const topicRoute=new RegExp("^#services(?:-("+sortedKeys.join("|")+"))?(?:-(tc|sc|ko))?$");
 const wordsOf=s=>s.normalize("NFKC").toLowerCase().replace(/\ba\s*\/\s*c\b/g,"ac").match(/[a-z0-9]+|[\u3400-\u9fff\uac00-\ud7a3]+/g)||[];
 const index=new Map(sortedKeys.map(k=>[k,wordsOf([...directory[k],...source.get(k).names,...(source.get(k).aliases||[])].join(" "))]));
 const input=get("search"),list=get("list"),sidebar=get("directory");
 const compact=()=>window.matchMedia?.("(max-width: 819px)").matches||false;
 let matching=[],buttons=[],expanded=false;
 function idsForGuide(){
  const ids=sortedKeys.filter(k=>selected.items.has(k));
  // Lead shared recommendations with the stop-driving warning. Keep the
  // full service directory alphabetical and leave link encoding alone.
  if(!library&&selected.items.has("bulge"))return ["bulge",...ids.filter(k=>k!=="bulge")];
  return ids;
 }
 function showList(open){
  expanded=open;
  sidebar.setAttribute("data-open",String(open));
  get("show-list").setAttribute("aria-expanded",String(open));
  set("show-list",open?["Close","收起","收起","닫기"][language]:
   [library?"All services":"Services","全部項目","全部项目",library?"전체 정비 항목":"정비 항목"][language]);
 }
 function choose(k){
  if(compact()){input.value="";showList(false)}
  move(k);
  get("heading").focus({preventScroll:true});
  window.scrollTo(0,0);
 }
 function search(){
  if(!selected||sidebar.hidden)return;
  const l=language,terms=wordsOf(input.value);
  const items=idsForGuide();
  const matches=(t,w)=>t==="ac"?w===t:/[\u3400-\u9fff\uac00-\ud7a3]/.test(t)?w.includes(t):w.startsWith(t);
  const exact=componentRepair(terms.join(" "));
  matching=items.filter(k=>{
   if(exact)return k===exact;
   const category=sections.find(s=>s.keys.includes(k));
   const groupTerms=wordsOf(category.labels.join(" "));
   return terms.every(t=>index.get(k).some(w=>matches(t,w))||groupTerms.some(w=>matches(t,w)));
  });
  const total=matching.length;
  get("clear").hidden=!input.value;
  set("total",terms.length?total+" / "+items.length:String(items.length));
  set("result-summary",[total+(total===1?" service":" services"),total+" 項服務",total+" 项服务","정비 항목 "+total+"개"][l]);
  get("empty").hidden=total>0;
  set("empty",["No matches. Try a different service name.","找不到相符項目，請試試其他名稱。","找不到匹配项目，请试试其他名称。","검색 결과가 없습니다. 다른 정비 항목을 입력해 보세요."][l]);
  buttons=matching.map((k,i)=>{
   const button=make("button");button.type="button";button.value=k;button.textContent=directory[k][l];
   if(active===k)button.setAttribute("aria-current","true");
   button.onclick=()=>choose(k);
   button.onkeydown=e=>{
    if(e.key==="Escape"){e.preventDefault();clearSearch();return}
    if(!["ArrowDown","ArrowUp","Home","End"].includes(e.key))return;
    e.preventDefault();
    const next=e.key==="Home"?0:e.key==="End"?total-1:i+(e.key==="ArrowDown"?1:-1);
    if(next<0)input.focus();else buttons[Math.min(next,total-1)].focus();
   };
   return button;
  });
  const blocks=[];
  for(const [idx,section] of sections.entries()){
   const visible=buttons.filter(b=>section.keys.includes(b.value));
   if(!visible.length)continue;
   const block=make("section","ln-directory-group"),title=make("h3");
   title.id="ln-category-"+idx;
   title.textContent=section.labels[l];
   block.setAttribute("aria-labelledby",title.id);
   block.append(title,...visible);
   blocks.push(block);
  }
  list.replaceChildren(...blocks);
 }
 function clearSearch(){input.value="";input.focus();showList(true);search()}
 function directoryView(l){
  sidebar.hidden=selected.items.size<2;
  if(sidebar.hidden){list.replaceChildren();return}
  set("directory-title",library?["All services","全部保養項目","全部保养项目","전체 정비 항목"][l]:["Your services","你的保養項目","您的保养项目","내 정비 항목"][l]);
  input.placeholder=["Search services","搜尋保養項目","搜索保养项目","정비 항목 검색"][l];
  input.setAttribute("aria-label",input.placeholder);
  get("clear").setAttribute("aria-label",["Clear search","清除搜尋","清除搜索","검색어 지우기"][l]);
  showList(expanded);search();
  if(!compact()){
   const row=buttons[matching.indexOf(active)],panel=get("results");
   if(row&&panel.clientHeight){
    const y=row.getBoundingClientRect().top-panel.getBoundingClientRect().top;
    if(y<34||y+row.offsetHeight>panel.clientHeight)panel.scrollTop+=y-(panel.clientHeight-row.offsetHeight)/2;
   }
  }
 }
 input.oninput=()=>{showList(true);search()};
 input.onfocus=()=>showList(true);
 input.onclick=()=>showList(true);
 input.onkeydown=e=>{
  if(e.isComposing)return;
  if(e.key==="Escape"){
   e.preventDefault();
   if(input.value)clearSearch();else{showList(false);input.blur?.()}
  }else if(matching.length&&e.key==="Enter"){e.preventDefault();choose(matching[0])}
  else if(matching.length&&["ArrowDown","ArrowUp"].includes(e.key)){
   e.preventDefault();showList(true);
   buttons[e.key==="ArrowDown"?0:matching.length-1].focus();
  }
 };
 get("show-list").onclick=()=>showList(!expanded);
 get("clear").onclick=clearSearch;
 function move(id,up=false){
  if(!selected||!selected.items.has(id))return;
  active=id;
  render();
  if(library&&window.history?.replaceState)window.history.replaceState(null,"",libraryLink(id,language));
  if(up){window.scrollTo(0,0);get("heading").focus({preventScroll:true})}
 }
 function step(delta,up=false){
  const ids=idsForGuide();
  input.value="";showList(false);
  move(ids[(ids.indexOf(active)+delta+ids.length)%ids.length],up);
 }
 let oilMode="flush";
 const oilViews={
  change:[["Oil change","一般換油","常规换油","오일 교환"],
    ["Loose particles leave with the old oil. Some sludge can stay on the walls.","舊機油會帶走懸浮的雜質，部分油泥仍可能黏在油道壁上。","旧机油会带走悬浮的杂质，部分油泥仍可能附着在油道壁上。","오일에 떠 있는 이물질은 폐유와 함께 빠져나가지만 벽에 붙은 슬러지는 남을 수 있습니다."]],
  flush:[source.get("of").names,
    ["A cleaner circulating in warm oil may loosen some of the sludge before the oil drains.","清潔劑隨溫熱的機油循環，可在放油前幫助鬆解部分油泥。","清洗剂随温热的机油循环，可能在放油前松动部分油泥。","따뜻한 오일과 함께 순환하는 세정제가 오일을 빼기 전에 슬러지를 일부 떼어낼 수 있습니다."]]
 };
 function paint(){
  const isOil=active==="of",compare=get("oil-compare");
  compare.hidden=get("oil-note").hidden=!isOil;
  if(isOil){
   compare.setAttribute("aria-label",["Compare oil services","比較機油服務","比较机油服务","오일 정비 비교"][language]);
   for(const [mode,[name]] of Object.entries(oilViews)){
    const button=get("oil-"+mode);
    button.textContent=name[language];
    button.setAttribute("aria-pressed",String(oilMode===mode));
    button.onclick=()=>{if(mode!==oilMode){oilMode=mode;paint()}};
   }
   set("oil-note",oilViews[oilMode][1][language]);
  }else oilMode="flush";
  get("art").innerHTML=draw(source.get(active),language,oilMode);
 }
 function showBattery(l){
  const box=get("battery");
  const test=active==="ba"&&batteryTest(selected);
  box.hidden=!test;box.replaceChildren();
  if(!test)return;
  const values=make("div","cca-values");
  for(const [label,value] of [
   [["Rated CCA","額定 CCA","额定 CCA","정격 CCA"],test.rated],
   [["Tested CCA","實測 CCA","实测 CCA","측정 CCA"],test.tested],
   [["% of rating","額定值比例","额定值比例","정격 대비"],test.percent+"%"]
  ]){
   const cell=make("div"),name=make("span"),number=make("strong");
   name.textContent=label[l];number.textContent=value;cell.append(name,number);values.append(cell);
  }
  const info=make("p"),gap=Math.abs(test.gap);
  info.textContent=(!gap?["The reading matches the rating.","實測值與額定值相同。","实测值与额定值相同。","측정값과 정격값이 같습니다."]:
    test.gap>0?[gap+" CCA below the rating.","實測值比額定值低 "+gap+" CCA。","实测值比额定值低 "+gap+" CCA。","정격보다 "+gap+" CCA 낮습니다."]:
    [gap+" CCA above the rating.","實測值比額定值高 "+gap+" CCA。","实测值比额定值高 "+gap+" CCA。","정격보다 "+gap+" CCA 높습니다."])[l]+
    [" This percentage compares starting current with the label rating. It doesn’t measure charge or remaining battery life.","這個百分比只比較起動電流與額定值，並不代表剩餘電量或壽命。","该百分比仅比较启动电流与额定值，不代表剩余电量或寿命。"," 이 비율은 시동 전류를 배터리 라벨의 정격값과 비교한 수치입니다. 남은 충전량이나 배터리 수명은 나타내지 않습니다."][l];
  const result=make("p");
  result.textContent=(test.review?[
   "This reading meets the advisor’s threshold for a replacement review (below 70% of rated CCA or at least 100 CCA below the rating). A confirmed weak battery is a reason to replace it.",
   "實測值符合顧問評估是否需要更換電池的條件（低於額定值的 70%，或比額定值低至少 100 CCA）。若測試確認電池性能衰退，便建議更換。",
   "实测值符合顾问评估是否需要更换蓄电池的条件（低于额定值的 70%，或比额定值低至少 100 CCA）。如果测试确认电池性能衰退，建议更换。","측정값이 정격 CCA의 70% 미만이거나 정격보다 100 CCA 이상 낮아 담당자가 교체를 검토하는 기준에 해당합니다. 검사로 배터리 성능 저하가 확인되면 교체를 권장합니다."]:["This reading alone doesn’t trigger the advisor’s replacement review. The full test result and any starting problems still matter.","單憑這個讀數未達顧問的更換評估門檻，仍要參考完整測試結果及起動情況。","仅凭此读数未达到顾问的更换评估门槛，仍要参考完整测试结果及启动情况。","이 수치만으로는 교체 검토 기준에 해당하지 않습니다. 전체 검사 결과와 시동 문제도 함께 확인해야 합니다."])[l];
  box.append(values,info,result);
 }
 // Keep the services readable even if the vehicle directory is unavailable.
 let requestedVehicles=false;
 function vehicleTitle(){
  if(!selected)return;
  const title=vehicleHeading(selected,language);
  set("person",title);get("person").hidden=!title;
  if(!selected.ref||window.LaneAdvisorVehicles||requestedVehicles)return;
  requestedVehicles=true;
  const script=make("script");
  script.src="/lane/advisor-vehicles.js";
  script.onload=vehicleTitle;
  script.onerror=()=>{requestedVehicles=false};
  document.head.append(script);
 }
 function render(){
  const ids=idsForGuide(),i=ids.indexOf(active),item=source.get(active),l=language;
  directoryView(l);
  mast(l);
  document.title=(library?libraryLabel[l]:labels.guide[l])+" · lane. by DriveForma";
  set("guide",library?libraryLabel[l]:labels.guide[l]);
  vehicleTitle();
  set("count",`${i+1} / ${ids.length}`);
  get("pager").hidden=ids.length===1;
  for(const name of ["prev","next","services"])get(name).setAttribute("aria-label",labels[name==="services"?"jump":name][l]);
  get("meter").replaceChildren(...ids.map(k=>make("i",active===k?"here":"")));
  get("services").hidden=ids.length<2||ids.length>4;
  get("services").replaceChildren(...(get("services").hidden?[]:ids).map(k=>{
    const s=source.get(k),button=make("button");button.type="button";button.textContent=short[k]?.[l]||(l?s.names[l]:s.short);
    button.setAttribute("aria-pressed",String(k===active));button.setAttribute("aria-label",s.names[l]);
    button.onclick=()=>{move(k);get("services").children[ids.indexOf(k)].focus({preventScroll:true})};return button;
  }));
  const heading=item.names[l],accent=item.cut[l],at=heading.indexOf(accent);
  const colored=make("span","accent");colored.textContent=accent+(l===0?".":"");
  get("heading").replaceChildren(heading.slice(0,at),colored,heading.slice(at+accent.length));
  const safety=get("safety");
  safety.hidden=!item.safety;
  safety.textContent=item.safety?.[l]||"";
  paint();set("first",item.tags[0][l]);set("second",item.tags[1][l]);
  const component=item.brakeService||active;
  const axle=["fd","fb"].includes(component)?"front":["rd","rb"].includes(component)?"rear":"example";
  const caption=item.caption||(active==="bs"?["All four wheels","四輪","四轮","네 바퀴 모두"]:
   active==="sh"?["Front or rear","前輪或後輪","前轮或后轮","앞쪽 또는 뒤쪽"]:
   active==="psf"?["Hydraulic steering assist","液壓轉向輔助","液压转向助力","유압식 조향 보조"]:
   active==="acr"?["Refrigerant service and cooling check","加注冷媒及測試製冷效果","加注制冷剂并检查制冷效果","냉매 충전 및 냉방 성능 확인"]:
   active==="rad"?["Radiator seam leak","水箱接縫滲漏","散热器接缝渗漏","라디에이터 이음부 누수"]:
   active==="of"?["Inside an oil passage","機油通道內部","机油通道内部","오일 통로 내부"]:labels[axle]);
  set("caption",caption[l]);
  set("what",item.what[l]);showBattery(l);
  const signs=get("signs");
  if(signs.datasetKey!==active)signs.open=false;
  signs.datasetKey=active;
  set("symptoms-title",["Signs to watch for","值得留意的徵兆","值得留意的迹象","살펴볼 증상"][l]);
  set("symptoms",serviceSymptoms[active][l]);
  const shifting=shiftAdvice[active];
  get("shift").hidden=!shifting;
  set("shift-title",shifting?["Will this fix a shifting problem?","換油能解決換檔問題嗎？","换油能解决换挡问题吗？","오일을 바꾸면 변속 문제가 해결되나요?"][l]:"");
  set("shift-text",shifting?.[l]||"");
  get("damper").hidden=active!=="bt";
  set("damper-title",active==="bt"?damperTitle[l]:"");
  set("damper-text",active==="bt"?damperText[l]:"");
  for(const key of ["why","benefit","wait"]){
   set(key+"-title",key==="why"?serviceQuestions[active][l]:key==="benefit"&&item.remedy?item.remedy[l]:labels[key][l]);
   set(key,(key==="why"&&(!item.safety||selected.items.get(active)==="i")?labels.preambles[selected.items.get(active)][l]:"")+item[key][l]);
  }
  window.LanePlanner.topic(get("timing"),active,l,selected.year,models[selected.model]||"",library);
  get("continue").hidden=ids.length===1;
  set("continue-name",i===ids.length-1?labels.first[l]:labels.next[l]+" · "+source.get(ids[i+1]).names[l]);
  get("foot").hidden=library;set("foot",labels.foot[l]);
  set("disclosure",library?["These guides explain common services. Your shop’s estimate lists the work recommended for your car.","這些指南介紹常見的保養項目。你的車輛獲建議的服務以維修中心的報價單為準。","这些指南介绍常见的保养项目。您车辆的具体保养建议以维修店的报价单为准。","이 안내는 일반적인 정비 항목을 설명합니다. 내 차에 권장되는 작업은 정비소 견적서에서 확인하세요."][l]:["Your advisor selected these services. Lane provides independent explanations and has no affiliation with your repair shop or vehicle manufacturer.","保養項目由你的服務顧問選擇。Lane 提供獨立解說，與維修中心或汽車製造商並無隸屬關係。","保养项目由您的服务顾问选择。Lane 提供独立讲解，与维修店或汽车制造商没有隶属关系。","서비스 어드바이저가 선택한 정비 항목입니다. Lane은 독립적인 정보를 제공하며 정비소나 자동차 제조사와 제휴 관계가 없습니다."][l]);
 }
 function load(){
  const hash=window.location.hash;
  const demo=topicRoute.exec(hash) ||
              /^#sample(?:-(cf|sp))?(?:-(tc|sc|ko))?$/.exec(hash);
  const homeLang=labels.langs.indexOf(hash.slice(1));
  const home=!hash||homeLang>0;
  if(homeLang>0)language=homeLang;
  const planMatch=/^#maintenance(?:-(tc|sc|ko))?$/.exec(hash);
  planning=!!planMatch;get("planner").hidden=!planning;
  input.value="";expanded=false;matching=[];
  library=!!demo;
  const lightRoute=hash.match(/^#lights(?:-[a-z]+)*$/);
  const parts=lightRoute?hash.split("-").slice(1):[];
  const localeIndex=labels.langs.indexOf(parts[parts.length-1]);
  if(localeIndex>0)parts.pop();
  lightMode=!!lightRoute;
  lightKey=parts.join("-");
  get("lights").hidden=!lightMode;
  if(!lightMode)get("wl-grid").replaceChildren();
  if(demo){
   const lang=labels.langs.indexOf(demo[2]||"en");
   const initial=["fb","rb"].includes(demo[1])?"bs":demo[1]||(hash.startsWith("#sample")?"fd":alphabetical[0]);
   // A previous bushing link stays informational. Never guess which arm it concerns.
   const ordered=source.get(initial).legacyOnly?[initial]:[initial,...alphabetical.filter(k=>k!==initial)];
   selected={lang,year:"",model:"",items:new Map(ordered.map(k=>[k,""]))};
  }else selected=lightMode||planning?null:decodeGuide(hash);
  get("robots").content=home?"index,follow":"noindex,nofollow,noarchive";
  get("shell").className=home||lightMode||planning?"lane-landing":library?"client lane-library":"client";
  get("shell").hidden=!home&&!selected&&!lightMode&&!planning;
  get("home").hidden=!home;get("client").hidden=!selected;get("incomplete").hidden=home||!!selected||lightMode||planning;
  get("art").replaceChildren();get("demo-art").replaceChildren();
  if(home)landing();
  else if(planning){language=labels.langs.indexOf(planMatch[1]||"en");plan()}
  else if(lightMode){language=Math.max(0,localeIndex);lights()}
  else if(selected){language=selected.lang;active=library?selected.items.keys().next().value:idsForGuide()[0];render()}
  else{document.documentElement.lang="en-CA";document.title="Incomplete service link · lane. by DriveForma"}
  window.scrollTo(0,0);
 }
 get("next").onclick=()=>step(1);get("prev").onclick=()=>step(-1);
 get("continue").onclick=()=>step(1,true);
 window.addEventListener("hashchange",load);load();
})();
