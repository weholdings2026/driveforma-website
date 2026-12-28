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
  "What does your car",
  "你的車到底需要",
  "你的车到底需要"
 ],
 "title-end": [
  "actually need?",
  "做哪些保養？",
  "做哪些保养？"
 ],
 "intro": [
  "Lane explains the work on your estimate with short animations. See what each service does, why it came up and what could happen if you wait.",
  "Lane 用簡短動畫解釋報價單上的保養項目，讓你了解每項服務的作用、顧問提出建議的原因，以及延後處理可能有甚麼影響。",
  "Lane 用简短动画讲解报价单上的保养项目，帮你了解每项服务的作用、顾问提出建议的原因，以及推迟处理可能有什么影响。"
 ],
 "try": [
  "Explore a sample guide",
  "查看指南範例",
  "查看指南示例"
 ],
 "money": [
  "Spend your time and money where it matters.",
  "把時間和金錢用在真正需要的保養上。",
  "把时间和钱花在真正需要的保养上。"
 ],
 "prompt": [
  "Before you approve the work, ask your advisor three questions.",
  "確認維修前，先問服務顧問這三個問題。",
  "确认维修前，先问服务顾问这三个问题。"
 ],
 "q1": [
  "What did you find?",
  "檢查時發現了甚麼？",
  "检查时发现了什么？"
 ],
 "a1": [
  "Ask to see the measurement, photo or maintenance schedule behind the recommendation.",
  "請顧問提供相關的量度結果、照片或保養時間表，了解建議的依據。",
  "请顾问提供相关的测量结果、照片或保养周期表，了解建议的依据。"
 ],
 "q2": [
  "What needs attention today?",
  "哪些項目今天就要處理？",
  "哪些项目今天就要处理？"
 ],
 "a2": [
  "Ask which items affect safety and when to revisit anything that can wait.",
  "了解哪些項目會影響行車安全，其他項目又應該何時再檢查。",
  "了解哪些项目会影响行车安全，其他项目应该什么时候再检查。"
 ],
 "q3": [
  "What does the price cover?",
  "報價包括甚麼？",
  "报价包含什么？"
 ],
 "a3": [
  "Confirm the total for parts, labour and taxes, and check for overlap with work you already booked.",
  "確認零件、工時及稅項的總額，再核對有沒有與已預約的服務重複收費。",
  "确认零件、工时和税费的总额，再核对有没有与已预约的服务重复收费。"
 ],
 "about": [
  "Lane is an independent guide from DriveForma, unaffiliated with your repair shop or vehicle manufacturer. Your advisor chooses the services you see. Confirm the diagnosis and price with your shop before authorizing work.",
  "Lane 是 DriveForma 提供的獨立指南，與你的維修中心或汽車製造商並無隸屬關係。服務顧問選擇項目，Lane 負責解說。診斷、報價及維修授權由你與維修中心確認。",
  "Lane 是 DriveForma 提供的独立指南，与您的维修店或汽车制造商没有隶属关系。服务顾问选择项目，Lane 负责讲解。诊断、报价和维修授权由您与维修店确认。"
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
 const privacy=["Privacy policy","私隱政策（英文）","隐私政策（英文）"];
 const sampleLabel=["Sample guide","指南範例","示例指南"];
 let feature=0,example=false;
 function mast(l){
  document.documentElement.lang=get("shell").lang=labels.locale[l];
  switchers.forEach((b,x)=>b.setAttribute("aria-pressed",String(l===x)));
  set("powered",labels.powered[l]);set("privacy",privacy[l]);
  get("langs").setAttribute("aria-label",["Language","語言","语言"][l]);
  get("home-link").hidden=!selected;
  set("home-link",["About Lane","關於 Lane","关于 Lane"][l]);
 }
 function showExample(){
  const item=source.get(samples[feature]),l=language;
  set("demo-title",sampleTitles[feature][l]);
  get("demo-art").innerHTML=draw(item,l);
  set("tag-a",item.tags[0][l]);set("tag-b",item.tags[1][l]);
  get("demo-prev").setAttribute("aria-label",["Previous example","上一個範例","上一个示例"][l]);
  get("demo-next").setAttribute("aria-label",["Next example","下一個範例","下一个示例"][l]);
  get("demo").href="#sample"+(feature?"-"+samples[feature]:"")+(l?"-"+labels.langs[l]:"");
 }
 function landing(){
  mast(language);
  document.title=["Car service explained","汽車保養指南","汽车保养指南"][language]+" · lane. by DriveForma";
  for(const [id,t] of Object.entries(words))set(id,t[language]);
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
  document.title=(example?sampleLabel[l]:labels.guide[l])+" · lane. by DriveForma";
  set("guide",example?sampleLabel[l]:labels.guide[l]);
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
  get("foot").hidden=example;set("foot",labels.foot[l]);
  set("disclosure",example?["This sample illustrates three common services. It doesn’t assess your vehicle.","範例項目只供參考，並非為你的車輛而設。","示例项目仅供参考，并非针对您的车辆。"][l]:["Your advisor selected these services. Lane provides independent explanations and has no affiliation with your repair shop or vehicle manufacturer.","保養項目由你的服務顧問選擇。Lane 提供獨立解說，與維修中心或汽車製造商並無隸屬關係。","保养项目由您的服务顾问选择。Lane 提供独立讲解，与维修店或汽车制造商没有隶属关系。"][l]);
 }
 function load(){
  const hash=window.location.hash;
  const demo=/^#sample(?:-(cf|sp))?(?:-(tc|sc))?$/.exec(hash);
  const home=!hash;
  example=!!demo;
  if(demo){
   const lang=labels.langs.indexOf(demo[2]||"en");
   feature=samples.indexOf(demo[1]||samples[0]);
   const ordered=samples.slice(feature).concat(samples.slice(0,feature));
   selected={lang,year:"",model:"",items:new Map(ordered.map(k=>[k,""]))};
  }else selected=decodeGuide(hash);
  get("robots").content=home?"index,follow":"noindex,nofollow,noarchive";
  get("shell").className=home?"lane-landing":"client";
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
