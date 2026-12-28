"use strict";
(function guide(){
 if(/^\/service\/?$/.test(window.location.pathname)){
  window.location.replace("https://driveforma.ai/lane"+window.location.hash);
  return;
 }
 const get=id=>document.getElementById("ln-"+id);
 const make=(tag,cls="")=>{const n=document.createElement(tag);n.className=cls;return n};
 const set=(id,value)=>{get(id).textContent=value};
 const source=new Map(catalog.map(c=>[c.key,c]));
 const short={ba:["12 V battery","12 V 電池","12 V 蓄电池"],fd:["Front diff","前差速器","前差速器"],rd:["Rear diff","後差速器","后差速器"],cf:["Cabin filter","冷氣隔塵網","空调滤芯"],ef:["Engine filter","引擎濾芯","发动机滤芯"],me:["Emissions","積碳清潔","积碳清洁"],ma:["MAF sensor","空氣流量感應器","空气流量传感器"]};
 let selected=null,active="",language=0;
 let planning=false,plannerLoading=false;
 const words={
 "mx-title":["When’s your next service?","愛車下次何時保養？","爱车下次何时保养？"],
 "mx-copy":["Check Mazda Canada’s schedule by model, mileage and time on the road.","按車型、里數及車齡查看 Mazda 加拿大的保養週期。","按车型、里程和车龄查看马自达加拿大的保养周期。"],
 "plan-cta":["Check my Mazda","查看我的 Mazda","查看我的马自达"],
 "kicker": [
  "Independent service guide",
  "獨立汽車保養指南",
  "独立汽车保养指南"
 ],
 "title-start": [
  "Know what you’re",
  "保養費，",
  "保养费，"
 ],
 "title-end": [
  "paying for.",
  "花得明明白白。",
  "花得明明白白。"
 ],
 "intro": [
  "Lane shows you what each recommended service involves, how it helps and when it’s worth doing. Spend your time and money on the work your car needs.",
  "Lane 用簡短動畫解說報價單上的每項建議，讓你了解保養的內容、好處和合適時機，把時間和金錢花在愛車真正需要的地方。",
  "Lane 用简短动画讲解报价单上的每项建议，让你了解保养的内容、好处和合适时机，把时间和钱花在爱车真正需要的地方。"
 ],
 "try": [
  "Browse services",
  "查看保養項目",
  "查看保养项目"
 ],
 "money": [
  "The benefits of timely service",
  "適時保養的好處",
  "适时保养的好处"
 ],
 "prompt": [
  "An oil change is only part of the job. Your mileage, driving habits and service history help determine what else needs attention and when.",
  "換機油只是保養的一部分。行車里數、駕駛習慣和保養紀錄，都有助判斷愛車還有哪些地方需要保養，以及何時處理最合適。",
  "换机油只是保养的一部分。行驶里程、驾驶习惯和保养记录，都有助于判断爱车还有哪些地方需要保养，以及什么时候处理最合适。"
 ],
 "q1": [
  "Help parts last longer",
  "延長零件壽命",
  "延长零件寿命"
 ],
 "a1": [
  "Fluids throughout your car protect moving parts and help prevent corrosion. As those fluids age, parts can wear out faster, even when the car still feels fine.",
  "車內多種油液都能保護活動零件，減少磨損或腐蝕。油液老化後，即使駕駛時感覺一切正常，零件也可能加快磨損。",
  "车内多种油液都能保护活动部件，减少磨损或腐蚀。油液老化后，即使开起来感觉一切正常，零件也可能加速磨损。"
 ],
 "q2": [
  "Keep repair costs down",
  "減少日後的維修費",
  "减少日后的维修费用"
 ],
 "a2": [
  "A stuck caliper slide pin can leave a brake pad rubbing after you lift your foot. Cleaning and lubricating the pins helps prevent uneven wear and may save you the cost of replacing a caliper early.",
  "清潔及潤滑煞車卡鉗的導銷，有助鬆開煞車時讓煞車皮順利回位。導銷卡住會令煞車皮持續摩擦、過熱和提早磨損。及早保養有機會省下更換卡鉗的費用。",
  "清洁并润滑刹车卡钳的导向销，有助于松开刹车时让刹车片顺利回位。导向销卡滞可能导致刹车片持续摩擦、过热和过早磨损。及时保养有机会省下更换卡钳的费用。"
 ],
 "q3": [
  "Stay on the road",
  "減少中途拋錨的機會",
  "减少半路抛锚的风险"
 ],
 "a3": [
  "Spotting a worn belt or a slow tire leak early gives you time to plan a repair. Left unchecked, either could leave you waiting for a tow.",
  "及早發現皮帶磨損或輪胎慢漏氣，就能預先安排維修。一直拖延，可能會令你在路邊等拖車，打亂整天的行程。",
  "及早发现皮带磨损或轮胎缓慢漏气，就能提前安排维修。一直拖延，可能会让你在路边等拖车，打乱一整天的行程。"
 ],
 "about": [
  "Lane is an independent guide from DriveForma, unaffiliated with your repair shop or vehicle manufacturer. Your shop provides the diagnosis and estimate. Lane explains the services your advisor selects.",
  "Lane 是 DriveForma 提供的獨立指南，與維修中心或汽車製造商並無隸屬關係。維修中心負責診斷和報價，Lane 解說服務顧問所選的項目。",
  "Lane 是 DriveForma 提供的独立指南，与维修店或汽车制造商没有隶属关系。维修店负责诊断和报价，Lane 讲解服务顾问选择的项目。"
 ]
};
 const lightsTitle=["Dashboard lights","儀錶燈號","仪表灯号"];
 let lightMode=false,lightKey="",lightsLoading=false;
 const privacy=["Privacy Policy","私隱政策（英文）","隐私政策（英文）"];
 const libraryLabel=["Service library","保養項目一覽","保养项目一览"];
 let feature=0,library=false;
 function libraryLink(key,l){
  return "#services"+(key?"-"+key:"")+(l?"-"+labels.langs[l]:"");
 }
 // Pause the current frame in place, including when changing topics or language.
 let paused=false;
 const motionButtons=["demo-motion","replay","wl-motion"].map(get).filter(Boolean);
 function motionLabels(l){
  const label=(paused?["Resume animation","繼續播放動畫","继续播放动画"]:["Pause animation","暫停動畫","暂停动画"])[l];
  get("shell").setAttribute("data-paused",String(paused));
  for(const btn of motionButtons){
   btn.setAttribute("aria-label",label);
   btn.title=label;
  }
  set("replay",(paused?["Resume","繼續播放","继续播放"]:["Pause","暫停","暂停"])[l]);
 }
 for(const btn of motionButtons)btn.onclick=()=>{paused=!paused;motionLabels(language)};
 function mast(l){
  motionLabels(l);
  document.documentElement.lang=get("shell").lang=labels.locale[l];
  switchers.forEach((b,x)=>b.setAttribute("aria-pressed",String(l===x)));
  set("powered",labels.powered[l]);set("privacy",privacy[l]);
  get("langs").setAttribute("aria-label",["Language","語言","语言"][l]);
  get("home-link").hidden=!selected&&!lightMode&&!planning;
  const planURL="#maintenance"+(l?"-"+labels.langs[l]:"");
  get("plan-link").hidden=planning;
  get("plan-link").href=get("plan-cta").href=planURL;
  set("plan-link",["Maintenance planner","保養計劃","保养计划"][l]);
  get("note").hidden=!!selected||lightMode||planning;
  for(const id of ["lights-link","lights-cta"]){
   set(id,lightsTitle[l]);get(id).href="#lights"+(l?"-"+labels.langs[l]:"");
  }
  get("lights-link").hidden=lightMode&&!lightKey;
  get("browse").hidden=!!selected;
  get("browse").href=libraryLink("",l);
  set("browse",words.try[l]);
  set("tagline",["Car service, explained.","汽車保養，簡單易明。","汽车保养，简单易懂。"][l]);
  set("explore",["Explore","探索","探索"][l]);
  set("more",["Also by DriveForma","DriveForma 其他產品","DriveForma 其他产品"][l]);
  set("sales",["The automotive sales workspace.","汽車銷售工作平台。","汽车销售工作平台。"][l]);
  set("terms",["Terms of Service","服務條款（英文）","服务条款（英文）"][l]);
  set("copyright","© "+(get("copyright").dataset?.year||Math.max(2027,new Date().getFullYear()))+" DriveForma. "+["All rights reserved.","版權所有。","版权所有。"][l]);
  set("home-link",["About Lane","關於 Lane","关于 Lane"][l]);
 }
 function showExample(){
  const l=language,story=laneCare.stories[feature];
  set("demo-title",story.title[l]);
  get("demo-art").innerHTML=laneCare.drawStory(feature,l);
  set("story-text",story.text[l]);
  get("dots").replaceChildren(...laneCare.stories.map((_,i)=>make("i",i===feature?"here":"")));
  get("demo-prev").setAttribute("aria-label",["Previous story","上一段動畫","上一个动画"][l]);
  get("demo-next").setAttribute("aria-label",["Next story","下一段動畫","下一个动画"][l]);
  get("demo").href=libraryLink("",l);
 }
 function plan(){
  const root=get("planner"),l=language;
  mast(l);document.title=get("plan-link").textContent+" · lane. by DriveForma";
  window.history?.replaceState?.(null,"","#maintenance"+(l?"-"+labels.langs[l]:""));
  if(window.LaneMazda){window.LanePlanner.open(root,l,window.LaneMazda);return}
  root.textContent=["Loading Mazda schedules…","正在載入 Mazda 保養表…","正在加载马自达保养表…"][l];
  if(plannerLoading)return;
  plannerLoading=true;
  const script=make("script");script.src="/lane/mazda.js";
  script.onerror=()=>{
   plannerLoading=false;
   root.textContent=["Schedules unavailable. Refresh to retry.","未能載入，請重新整理。","无法加载，请刷新重试。"][language];
  };
  script.onload=()=>{plannerLoading=false;if(!window.LaneMazda)script.onerror();else if(planning)plan()};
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
  status.textContent=["Loading dashboard lights…","正在載入燈號…","正在加载灯号…"][l];
  if(lightsLoading)return;
  lightsLoading=true;
  const script=make("script");script.src="/lane/lights.js";
  script.onerror=()=>{
   lightsLoading=false;
   status.textContent=["Unable to load the guide. Refresh to retry.","未能載入指南，請重新整理。","无法加载指南，请刷新重试。"][language];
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
  document.title=["Car service explained","汽車保養指南","汽车保养指南"][language]+" · lane. by DriveForma";
  for(const [id,t] of Object.entries(words))set(id,t[language]);
  showExample();
 }
 get("demo-prev").onclick=()=>{feature=(feature+laneCare.stories.length-1)%laneCare.stories.length;showExample()};
 get("demo-next").onclick=()=>{feature=(feature+1)%laneCare.stories.length;showExample()};

 const switchers=labels.buttons.map((label,i)=>{
   const btn=make("button");btn.type="button";btn.textContent=label;btn.lang=labels.locale[i];
   btn.onclick=()=>{language=i;if(planning)plan();else if(lightMode)lights(false);else if(selected)move(active);else landing()};get("langs").append(btn);return btn;
 });
 // Display names and search aliases are independent of the link encoding order.
 const directory={
 "ba":["Battery replacement (12 V)","更換電池（12 V）","更换蓄电池（12 V）","battery replacement 12v starting cca cold cranking amps 12 v 電瓶 電池 电瓶 电池"],
 "of":["Engine oil flush","機油系統清洗","机油系统清洗","hot oil flush hof sludge oil change lubrication 油泥 潤滑 润滑"],
 "ac":["Climate control service","冷氣系統清潔","空调系统清洁","hvac ac a/c air conditioning evaporator odour smell mildew frigi clean aircon 冷氣 空调 蒸發器 蒸发器"],
 "bf": ["Brake fluid","煞車油（迫力油）","刹车油（制动液）","brakes flush bleed brakefluid hydraulic 迫力油 制動液 制动液 煞車 刹车"],
 "fb": ["Brake service (front)","煞車保養（前輪）","刹车保养（前轮）","brakes pads rotors discs frontbrakes 迫力 前迫力 前煞車 前刹车 前制动"],
 "rb": ["Brake service (rear)","煞車保養（後輪）","刹车保养（后轮）","brakes pads rotors discs rearbrakes 迫力 後迫力 後煞車 后刹车 后制动"],
 "cf": ["Cabin air filter","冷氣隔塵網","空调滤芯","pollen hvac ac a/c cabinfilter cabinairfilter airfilter 冷氣濾網 空調濾芯 空调滤清器"],
 "co": ["Coolant service","更換冷卻液","更换冷却液","flush antifreeze radiator cooling 水箱水 防凍液 防冻液"],
 "fd": ["Differential fluid (front)","差速器油（前）","差速器油（前）","frontdiff gear oil f diff axle 前差 前橋 前桥 齒輪油 齿轮油"],
 "rd": ["Differential fluid (rear)","差速器油（後）","差速器油（后）","reardiff gear oil r diff axle 後差 后差 後橋 后桥 齒輪油 齿轮油"],
 "db": ["Drive belt","傳動皮帶","传动皮带","belts serpentine drivebelt accessory only 皮带 皮帶"],
 "bt": ["Drive belt & tensioner","傳動皮帶及張緊器","传动皮带及张紧器","belts serpentine drivebelt accessory pulley with 皮带 皮帶"],
 "ef": ["Engine air filter","引擎空氣濾芯","发动机空气滤芯","intake enginefilter engineairfilter airfilter 風隔 空气滤清器"],
 "lb": ["Light bulbs","車燈燈泡","车灯灯泡","lights lighting headlight taillight lamp signal 頭燈 头灯"],
 "me": ["Major emissions service","引擎積碳清潔","发动机积碳清洁","mes carbon intake deposits direct injection gdi 清積碳 清积碳"],
 "ma": ["Mass airflow sensor (MAF)","空氣流量感應器（MAF）","空气流量传感器（MAF）","air flow cleaning clean"],
 "sp": ["Spark plugs","火花塞","火花塞","plug sparkplug ignition 火咀 火嘴"],
 "tb": ["Throttle body","節氣門","节气门","throttlebody cleaning clean"],
 "tr": ["Tire repair","輪胎修補","轮胎修补","tires tyre tyres puncture flat patch fix 補胎 补胎"],
 "ti": ["Tire replacement","輪胎更換","轮胎更换","tires tyre tyres replace new tread 換胎 换胎"]
};
 const alphabetical=Object.keys(directory).sort((a,b)=>directory[a][0].localeCompare(directory[b][0],"en"));
 const topicRoute=new RegExp("^#services(?:-("+alphabetical.join("|")+"))?(?:-(tc|sc))?$");
 const wordsOf=s=>s.normalize("NFKC").toLowerCase().match(/[a-z0-9]+|[\u3400-\u9fff]+/g)||[];
 const index=new Map(alphabetical.map(k=>[k,wordsOf([...directory[k],...source.get(k).names].join(" "))]));
 const input=get("search"),list=get("list"),sidebar=get("directory");
 const compact=()=>window.matchMedia?.("(max-width: 819px)").matches||false;
 let matching=[],expanded=false;
 function idsForGuide(){
  const ids=[...selected.items.keys()];
  return library?alphabetical:ids;
 }
 function showList(open){
  expanded=open;
  sidebar.setAttribute("data-open",String(open));
  get("show-list").setAttribute("aria-expanded",String(open));
  set("show-list",open?["Close","收起","收起"][language]:
   [library?"All services":"Services","全部項目","全部项目"][language]);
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
  const items=alphabetical.filter(k=>selected.items.has(k));
  matching=items.filter(k=>terms.every(t=>index.get(k).some(w=>/[\u3400-\u9fff]/.test(t)?w.includes(t):w.startsWith(t))));
  const total=matching.length;
  get("clear").hidden=!input.value;
  set("total",terms.length?total+" / "+items.length:String(items.length));
  set("result-summary",[total+(total===1?" service":" services"),total+" 項服務",total+" 项服务"][l]);
  get("empty").hidden=total>0;
  set("empty",["No matches. Try a different service name.","找不到相符項目，請試試其他名稱。","找不到匹配项目，请试试其他名称。"][l]);
  list.replaceChildren(...matching.map((k,i)=>{
   const button=make("button");button.type="button";button.value=k;button.textContent=directory[k][l];
   if(active===k)button.setAttribute("aria-current","true");
   button.onclick=()=>choose(k);
   button.onkeydown=e=>{
    if(e.key==="Escape"){e.preventDefault();clearSearch();return}
    if(!["ArrowDown","ArrowUp","Home","End"].includes(e.key))return;
    e.preventDefault();
    const next=e.key==="Home"?0:e.key==="End"?total-1:i+(e.key==="ArrowDown"?1:-1);
    if(next<0)input.focus();else list.children[Math.min(next,total-1)].focus();
   };
   return button;
  }));
 }
 function clearSearch(){input.value="";input.focus();showList(true);search()}
 function directoryView(l){
  sidebar.hidden=selected.items.size<2;
  if(sidebar.hidden){list.replaceChildren();return}
  set("directory-title",library?["All services","全部保養項目","全部保养项目"][l]:["Your services","你的保養項目","您的保养项目"][l]);
  input.placeholder=["Search services","搜尋保養項目","搜索保养项目"][l];
  input.setAttribute("aria-label",input.placeholder);
  get("clear").setAttribute("aria-label",["Clear search","清除搜尋","清除搜索"][l]);
  showList(expanded);search();
  if(!compact()){
   const row=list.children[matching.indexOf(active)],panel=get("results");
   if(row&&panel.clientHeight){
    const y=row.getBoundingClientRect().top-panel.getBoundingClientRect().top;
    if(y<0||y+row.offsetHeight>panel.clientHeight)panel.scrollTop+=y-(panel.clientHeight-row.offsetHeight)/2;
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
   list.children[e.key==="ArrowDown"?0:matching.length-1].focus();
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
 function paint(){get("art").innerHTML=draw(source.get(active),language)}
 function showBattery(l){
  const box=get("battery");
  const test=active==="ba"&&batteryTest(selected);
  box.hidden=!test;box.replaceChildren();
  if(!test)return;
  const values=make("div","cca-values");
  for(const [label,value] of [
   [["Rated CCA","額定 CCA","额定 CCA"],test.rated],
   [["Tested CCA","實測 CCA","实测 CCA"],test.tested],
   [["% of rating","額定值比例","额定值比例"],test.percent+"%"]
  ]){
   const cell=make("div"),name=make("span"),number=make("strong");
   name.textContent=label[l];number.textContent=value;cell.append(name,number);values.append(cell);
  }
  const info=make("p"),gap=Math.abs(test.gap);
  info.textContent=(!gap?["The reading matches the rating.","實測值與額定值相同。","实测值与额定值相同。"]:
    test.gap>0?[gap+" CCA below the rating.","實測值比額定值低 "+gap+" CCA。","实测值比额定值低 "+gap+" CCA。"]:
    [gap+" CCA above the rating.","實測值比額定值高 "+gap+" CCA。","实测值比额定值高 "+gap+" CCA。"])[l]+
    [" This percentage compares starting current with the label rating. It doesn’t measure charge or remaining battery life.","這個百分比只比較起動電流與額定值，並不代表剩餘電量或壽命。","该百分比仅比较启动电流与额定值，不代表剩余电量或寿命。"][l];
  const result=make("p");
  result.textContent=(test.review?[
   "This reading meets the advisor’s threshold for a replacement review (below 70% of rated CCA or at least 100 CCA below the rating). A confirmed weak battery is a reason to replace it.",
   "實測值符合顧問評估是否需要更換電池的條件（低於額定值的 70%，或比額定值低至少 100 CCA）。若測試確認電池性能衰退，便建議更換。",
   "实测值符合顾问评估是否需要更换蓄电池的条件（低于额定值的 70%，或比额定值低至少 100 CCA）。如果测试确认电池性能衰退，建议更换。"
  ]:["This reading alone doesn’t trigger the advisor’s replacement review. The full test result and any starting problems still matter.","單憑這個讀數未達顧問的更換評估門檻，仍要參考完整測試結果及起動情況。","仅凭此读数未达到顾问的更换评估门槛，仍要参考完整测试结果及启动情况。"])[l];
  box.append(values,info,result);
 }
 function render(){
  const ids=idsForGuide(),i=ids.indexOf(active),item=source.get(active),l=language;
  directoryView(l);
  mast(l);
  document.title=(library?libraryLabel[l]:labels.guide[l])+" · lane. by DriveForma";
  set("guide",library?libraryLabel[l]:labels.guide[l]);
  const title=vehicleHeading(selected,l);set("person",title);get("person").hidden=!title;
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
  paint();set("first",item.tags[0][l]);set("second",item.tags[1][l]);
  const axle=["fd","fb"].includes(active)?"front":["rd","rb"].includes(active)?"rear":"example";
  set("caption",labels[axle][l]);
  set("what",item.what[l]);showBattery(l);
  for(const key of ["why","benefit","wait"]){
   set(key+"-title",labels[key][l]);set(key,(key==="why"?labels.preambles[selected.items.get(active)][l]:"")+item[key][l]);
  }
  window.LanePlanner.topic(get("timing"),active,l,selected.year,models[selected.model]||"",library);
  get("continue").hidden=ids.length===1;
  set("continue-name",i===ids.length-1?labels.first[l]:labels.next[l]+" · "+source.get(ids[i+1]).names[l]);
  get("foot").hidden=library;set("foot",labels.foot[l]);
  set("disclosure",library?["These guides explain common services. Your shop’s estimate lists the work recommended for your car.","這些指南介紹常見的保養項目。你的車輛獲建議的服務以維修中心的報價單為準。","这些指南介绍常见的保养项目。您车辆的具体保养建议以维修店的报价单为准。"][l]:["Your advisor selected these services. Lane provides independent explanations and has no affiliation with your repair shop or vehicle manufacturer.","保養項目由你的服務顧問選擇。Lane 提供獨立解說，與維修中心或汽車製造商並無隸屬關係。","保养项目由您的服务顾问选择。Lane 提供独立讲解，与维修店或汽车制造商没有隶属关系。"][l]);
 }
 function load(){
  const hash=window.location.hash;
  const demo=topicRoute.exec(hash) ||
              /^#sample(?:-(cf|sp))?(?:-(tc|sc))?$/.exec(hash);
  const home=!hash;
  const planMatch=/^#maintenance(?:-(tc|sc))?$/.exec(hash);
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
   const initial=demo[1]||(hash.startsWith("#sample")?"fd":alphabetical[0]);
   const ordered=[initial,...alphabetical.filter(k=>k!==initial)];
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
  else if(selected){language=selected.lang;active=selected.items.keys().next().value;render()}
  else{document.documentElement.lang="en-CA";document.title="Incomplete service link · lane. by DriveForma"}
  window.scrollTo(0,0);
 }
 get("next").onclick=()=>step(1);get("prev").onclick=()=>step(-1);
 get("continue").onclick=()=>step(1,true);
 window.addEventListener("hashchange",load);load();
})();
