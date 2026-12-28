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
 const short={fd:["Front diff","前差速器","前差速器"],rd:["Rear diff","後差速器","后差速器"],cf:["Cabin filter","冷氣隔塵網","空调滤芯"],ef:["Engine filter","引擎濾芯","发动机滤芯"],me:["Emissions","積碳清潔","积碳清洁"],ma:["MAF sensor","空氣流量感應器","空气流量传感器"]};
 let selected=null,active="",language=0;
 const words={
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
  "Here’s how three common services can protect your car, improve your drive or save you money.",
  "以下三個例子讓你了解保養如何保護愛車、提升駕駛舒適度，或幫你節省開支。",
  "下面三个例子让你了解保养如何保护爱车、提升驾驶舒适度，或帮你节省开支。"
 ],
 "q1": [
  "Differential fluid",
  "差速器油",
  "差速器油"
 ],
 "a1": [
  "Fresh oil helps protect gears and bearings from wear. Once the metal is badly damaged, the whole differential may need replacing.",
  "新油有助減少齒輪和軸承的磨損。金屬表面一旦嚴重受損，就可能需要更換整個差速器。",
  "新油有助于减少齿轮和轴承的磨损。一旦金属表面严重受损，就可能需要更换整个差速器。"
 ],
 "q2": [
  "Cabin air filter",
  "冷氣隔塵網",
  "空调滤芯"
 ],
 "a2": [
  "Replacing a clogged filter helps air flow freely through the vents again. That can clear a foggy windshield faster on a wet morning.",
  "換掉堵塞的隔塵網有助恢復出風量，下雨天早上擋風玻璃起霧時，除霧也可以更快。",
  "更换堵塞的滤芯有助于恢复出风量，下雨天早上挡风玻璃起雾时，除雾也能更快。"
 ],
 "q3": [
  "Drive belt",
  "引擎皮帶",
  "发动机传动皮带"
 ],
 "a3": [
  "If the tensioner and pulleys are in good shape, replacing just the worn belt restores grip and saves you the cost of extra parts.",
  "如果張緊器和皮帶輪狀況良好，只需更換磨損的皮帶就能恢復抓力，省下額外的零件費。",
  "如果张紧器和皮带轮状况良好，只需更换磨损的皮带就能恢复抓力，省下额外的零件费。"
 ],
 "about": [
  "Lane is an independent guide from DriveForma, unaffiliated with your repair shop or vehicle manufacturer. Your shop provides the diagnosis and estimate. Lane explains the services your advisor selects.",
  "Lane 是 DriveForma 提供的獨立指南，與維修中心或汽車製造商並無隸屬關係。維修中心負責診斷和報價，Lane 解說服務顧問所選的項目。",
  "Lane 是 DriveForma 提供的独立指南，与维修店或汽车制造商没有隶属关系。维修店负责诊断和报价，Lane 讲解服务顾问选择的项目。"
 ],
 "data": [
  "You can read a guide without giving us your name or contact details. Lane doesn’t store a customer profile or service history.",
  "你毋須提供姓名或聯絡資料就能閱讀指南。Lane 不會儲存客戶檔案或車輛保養紀錄。",
  "您无需提供姓名或联系方式即可阅读指南。Lane 不会保存客户档案或车辆保养记录。"
 ],
 "privacy-top": [
  "How Lane handles information",
  "Lane 如何處理資料（英文）",
  "Lane 如何处理信息（英文）"
 ]
};
 const samples=["fd","cf","sp"];
 const sampleTitles=[["Front differential","前差速器","前差速器"],["Cabin air filter","冷氣隔塵網","空调滤芯"],["Spark plugs","火花塞","火花塞"]];
 const privacy=["Privacy Policy","私隱政策（英文）","隐私政策（英文）"];
 const libraryLabel=["Service library","保養項目一覽","保养项目一览"];
 let feature=0,library=false;
 const topicKeys=["fd","cf","db"];
 function libraryLink(key,l){
  return "#services"+(key&&key!=="fd"?"-"+key:"")+(l?"-"+labels.langs[l]:"");
 }
 function mast(l){
  document.documentElement.lang=get("shell").lang=labels.locale[l];
  switchers.forEach((b,x)=>b.setAttribute("aria-pressed",String(l===x)));
  set("powered",labels.powered[l]);set("privacy",privacy[l]);
  get("langs").setAttribute("aria-label",["Language","語言","语言"][l]);
  get("home-link").hidden=!selected;
  get("note").hidden=!!selected;
  get("privacy-top").hidden=!!selected;
  get("browse").hidden=!!selected;
  get("browse").href=libraryLink("",l);
  set("browse",words.try[l]);
  set("tagline",["Car service, explained.","汽車保養，簡單易明。","汽车保养，简单易懂。"][l]);
  set("explore",["Explore","探索","探索"][l]);
  set("more",["Also by DriveForma","DriveForma 其他產品","DriveForma 其他产品"][l]);
  set("sales",["The automotive sales workspace.","汽車銷售工作平台。","汽车销售工作平台。"][l]);
  set("terms",["Terms of Service","服務條款（英文）","服务条款（英文）"][l]);
  set("copyright","© "+(get("copyright").dataset?.year||new Date().getFullYear())+" DriveForma. "+["All rights reserved.","版權所有。","版权所有。"][l]);
  set("home-link",["About Lane","關於 Lane","关于 Lane"][l]);
 }
 function showExample(){
  const item=source.get(samples[feature]),l=language;
  set("demo-title",sampleTitles[feature][l]);
  get("demo-art").innerHTML=draw(item,l);
  set("tag-a",item.tags[0][l]);set("tag-b",item.tags[1][l]);
  get("demo-prev").setAttribute("aria-label",["Previous example","上一個範例","上一个示例"][l]);
  get("demo-next").setAttribute("aria-label",["Next example","下一個範例","下一个示例"][l]);
  get("demo").href=libraryLink(samples[feature],l);
 }
 function landing(){
  mast(language);
  document.title=["Car service explained","汽車保養指南","汽车保养指南"][language]+" · lane. by DriveForma";
  for(const [id,t] of Object.entries(words))set(id,t[language]);
  topicKeys.forEach((k,i)=>{get("topic"+(i+1)).href=libraryLink(k,language)});
  showExample();
 }
 get("demo-prev").onclick=()=>{feature=(feature+samples.length-1)%samples.length;showExample()};
 get("demo-next").onclick=()=>{feature=(feature+1)%samples.length;showExample()};

 const switchers=labels.buttons.map((label,i)=>{
   const btn=make("button");btn.type="button";btn.textContent=label;btn.lang=labels.locale[i];
   btn.onclick=()=>{language=i;selected?render():landing()};get("langs").append(btn);return btn;
 });
 function move(id,up=false){
  if(!selected||!selected.items.has(id))return;
  active=id;render();
  if(up){window.scrollTo(0,0);get("next").focus({preventScroll:true})}
 }
 function step(delta,up=false){
  const ids=[...selected.items.keys()];
  move(ids[(ids.indexOf(active)+delta+ids.length)%ids.length],up);
 }
 function paint(){get("art").innerHTML=draw(source.get(active),language)}
 function render(){
  const ids=[...selected.items.keys()],i=ids.indexOf(active),item=source.get(active),l=language;
  mast(l);
  document.title=(library?libraryLabel[l]:labels.guide[l])+" · lane. by DriveForma";
  set("guide",library?libraryLabel[l]:labels.guide[l]);
  const title=vehicleHeading(selected,l);set("person",title);get("person").hidden=!title;
  set("count",`${i+1} / ${ids.length} ▾`);
  get("pager").hidden=ids.length===1;
  for(const name of ["prev","next","jump","services"])get(name).setAttribute("aria-label",labels[name==="services"?"jump":name][l]);
  get("jump").replaceChildren(...ids.map(k=>{
    const n=make("option");n.value=k;n.textContent=source.get(k).names[l];return n;
  }));get("jump").value=active;
  get("meter").replaceChildren(...ids.map(k=>make("i",active===k?"here":"")));
  get("services").hidden=ids.length<2||ids.length>4;
  get("services").replaceChildren(...ids.map(k=>{
    const s=source.get(k),button=make("button");button.type="button";button.textContent=short[k]?.[l]||(l?s.names[l]:s.short);
    button.setAttribute("aria-pressed",String(k===active));button.setAttribute("aria-label",s.names[l]);
    button.onclick=()=>{move(k);get("services").children[ids.indexOf(k)].focus({preventScroll:true})};return button;
  }));
  const heading=item.names[l],accent=item.cut[l],at=heading.indexOf(accent);
  const colored=make("span","accent");colored.textContent=accent+(l===0?".":"");
  get("heading").replaceChildren(heading.slice(0,at),colored,heading.slice(at+accent.length));
  paint();set("first",item.tags[0][l]);set("second",item.tags[1][l]);
  const axle=["fd","fb"].includes(active)?"front":["rd","rb"].includes(active)?"rear":"example";
  set("caption",labels[axle][l]);set("replay","↻ "+labels.replay[l]);
  set("what",item.what[l]);
  for(const key of ["why","benefit","wait"]){
   set(key+"-title",labels[key][l]);set(key,(key==="why"?labels.preambles[selected.items.get(active)][l]:"")+item[key][l]);
  }
  get("continue").hidden=ids.length===1;
  set("continue-name",i===ids.length-1?labels.first[l]:labels.next[l]+" · "+source.get(ids[i+1]).names[l]);
  get("foot").hidden=library;set("foot",labels.foot[l]);
  set("disclosure",library?["These guides explain common services. Your shop’s estimate lists the work recommended for your car.","這些指南介紹常見的保養項目。你的車輛獲建議的服務以維修中心的報價單為準。","这些指南介绍常见的保养项目。您车辆的具体保养建议以维修店的报价单为准。"][l]:["Your advisor selected these services. Lane provides independent explanations and has no affiliation with your repair shop or vehicle manufacturer.","保養項目由你的服務顧問選擇。Lane 提供獨立解說，與維修中心或汽車製造商並無隸屬關係。","保养项目由您的服务顾问选择。Lane 提供独立讲解，与维修店或汽车制造商没有隶属关系。"][l]);
 }
 function load(){
  const hash=window.location.hash;
  const demo=/^#services(?:-(fd|cf|sp|db))?(?:-(tc|sc))?$/.exec(hash) ||
              /^#sample(?:-(cf|sp))?(?:-(tc|sc))?$/.exec(hash);
  const home=!hash;
  library=!!demo;
  if(demo){
   const lang=labels.langs.indexOf(demo[2]||"en");
   const initial=demo[1]||samples[0];
   feature=Math.max(0,samples.indexOf(initial));
   const ordered=[initial,...order.filter(k=>k!==initial)];
   selected={lang,year:"",model:"",items:new Map(ordered.map(k=>[k,""]))};
  }else selected=decodeGuide(hash);
  get("robots").content=home?"index,follow":"noindex,nofollow,noarchive";
  get("shell").className=home?"lane-landing":library?"client lane-library":"client";
  get("shell").hidden=!home&&!selected;
  get("home").hidden=!home;get("client").hidden=!selected;get("incomplete").hidden=home||!!selected;
  get("art").replaceChildren();get("demo-art").replaceChildren();
  if(home)landing();
  else if(selected){language=selected.lang;active=selected.items.keys().next().value;render()}
  else{document.documentElement.lang="en-CA";document.title="Incomplete service link · lane. by DriveForma"}
  window.scrollTo(0,0);
 }
 get("jump").onchange=()=>move(get("jump").value);
 get("next").onclick=()=>step(1);get("prev").onclick=()=>step(-1);
 get("continue").onclick=()=>step(1,true);
 get("replay").onclick=paint;window.addEventListener("hashchange",load);load();
})();
