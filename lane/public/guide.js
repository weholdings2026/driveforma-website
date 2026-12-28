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
 const switchers=labels.buttons.map((label,i)=>{
   const btn=make("button");btn.type="button";btn.textContent=label;btn.lang=labels.locale[i];
   btn.onclick=()=>{language=i;render()};get("langs").append(btn);return btn;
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
  document.documentElement.lang=get("client").lang=labels.locale[l];
  document.title=labels.guide[l]+" · lane. by DriveForma";
  switchers.forEach((b,x)=>b.setAttribute("aria-pressed",String(l===x)));
  set("powered",labels.powered[l]);set("guide",labels.guide[l]);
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
  set("foot",labels.foot[l]);
 }
 function load(){
  selected=decodeGuide(window.location.hash);
  get("incomplete").hidden=!!selected;get("client").hidden=!selected;
  if(!selected){get("art").replaceChildren();return}
  language=selected.lang;active=selected.items.keys().next().value;render();window.scrollTo(0,0);
 }
 get("jump").onchange=()=>move(get("jump").value);
 get("next").onclick=()=>step(1);get("prev").onclick=()=>step(-1);
 get("continue").onclick=()=>step(1,true);
 get("replay").onclick=paint;window.addEventListener("hashchange",load);load();
})();
