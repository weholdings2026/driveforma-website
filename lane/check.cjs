// Build-time smoke tests for the static site. No dependencies or customer data.
const fs = require('node:fs');
const files = Object.fromEntries(fs.readdirSync('public').map(name=>[name,fs.readFileSync('public/'+name,'utf8')]));
async function tests(files,origin="https://preview.example"){
 const guideURL="https://driveforma.ai/lane";
 let checks=0;const ok=(v,msg)=>{if(!v)throw Error(msg);checks++};
 class El{
  constructor(n){this.name=n;this.children=[];this.attrs={};this.textContent="";this.value="";this.hidden=false;this.disabled=false}
  append(...n){this.children.push(...n)} replaceChildren(...n){this.children=n}
  focus(){}select(){} setAttribute(n,v){this.attrs[n]=v}removeAttribute(n){delete this[n]}
 }
 function run(page,hash="",pathname="/lane"){
  const dom={},src=files[page];
  for(const m of src.matchAll(/ id="([^"]+)"/g)){ok(!dom[m[1]],"Duplicate ID "+m[1]);dom[m[1]]=new El(m[1])}
  const get=id=>{ok(!!dom[id],id);return dom[id]};
  const doc={documentElement:{},createElement:t=>new El(t),getElementById:get};
  const window={location:{hash,origin,pathname,replace:url=>{window.redirect=url}},addEventListener:(n,f)=>window[n]=f,scrollTo(){}};
  const nav={clipboard:{writeText:async t=>{nav.text=t}}};
  const js=[...src.matchAll(/<script defer src="\/lane\/([^"]+)"/g)].map(m=>files[m[1].replace(/^__WORKSPACE__\//,"")]).join("\n");
  doc.head={append:script=>{
   if(script.src==="/lane/vehicles.js"){window.LaneVehicles={"CA":{"2023":{"Tesla":[["Model 3","BEV","A1","","BEV"]]},"2025":{"Honda":[["Civic","2.0 L · 4 cyl","AV","",""]],"Tesla":[["Model Y AWD","BEV · 280 kW","A1","AWD","BEV"]],"Toyota":[["Corolla","2.0 L · 4 cyl","AV","",""]],"Volkswagen":[["Golf GTI","2.0 L · 4 cyl","AM7","",""]]}},"US":{"2024":{"Toyota":[["Camry","2.5 L · 4 cyl","Automatic 8-spd","FWD",""],["Camry","3.5 L · 6 cyl","Automatic 8-spd","FWD",""]],"Honda":[["CR-V AWD","1.5 L · 4 cyl · Turbo","CVT","AWD",""]]}},"MX":{"2025":{"Ford":[["Ranger","2.3 L · 4 cyl","Automática","",""]]}}};script.onload();return}
   if(script.src==="/lane/mazda.js"){new Function("window",files["mazda.js"])(window);script.onload();return}
   ok(script.src==="/lane/lights.js","fixed catalogue URL");
   new Function("window","document","navigator",files["lights.js"])(window,doc,nav);script.onload();
  }};
  new Function('window','document','navigator',js)(window,doc,nav);
  return {get,window,nav,click:id=>{ok(!get(id).disabled,id+" disabled");return get(id).onclick()},sel:(id,v)=>{get(id).value=v;get(id).onchange()}};
 }
 ok(files["index.html"].includes('href="/lane/footer.css"')&&files["footer.css"].includes(".ln-fgrid"),"shared product footer");
 const footer=files["index.html"].split('<footer class="ln-footer" id="site-footer">')[1].split("</footer>")[0];
 const slots=["ln-fbrand","ln-sibling","ln-explore","ln-bottom"].map(n=>footer.indexOf('class="'+n+'"'));
 ok(slots.every((idx,i)=>idx>=0&&(!i||idx>slots[i-1])),"brand, companion in same column, navigation, legal");
 const home=run("index.html"),h=id=>home.get("ln-"+id);
 const active=()=>h("list").children.find(b=>b.attrs["aria-current"]==="true")?.value;
 const filter=q=>{h("search").value=q;h("search").oninput();return h("list").children.map(b=>b.value).join(",")};
 const apiNames=new Function(files["catalogue.js"]+";return new Map(catalog.map(s=>[s.key,s.names]))")();
 ok(!files["index.html"].includes("<select"),"readers use search instead of a dropdown");
 ok(!h("home").hidden&&h("client").hidden&&h("incomplete").hidden,"bare link opens landing");
 ok(h("tagline").textContent==="Car service, explained.","Lane footer tagline");
 const links=[...files["index.html"].matchAll(/<a [^>]*>([\s\S]*?)<\/a>/g)].map(m=>m[1]);
 ok(links.every(body=>!/[→↗]/.test(body)&&!/(?:Browse services<\/span>|driveforma\.ai)<svg/.test(body)),"no decorative link arrows");
 ok(h("demo").href==="#services"&&h("demo-art").innerHTML.includes("lc-lift"),"preventive maintenance first");
 ok(!home.window.LaneLights,"landing avoids loading the warning catalogue");
 ok(!footer.includes("ln-privacy-top")&&footer.split('href="/privacy.html#lane"').length===2,"one legal link");
 ok(h("e2").textContent.includes("caliper slide pin")&&h("a2").textContent.includes("expensive"),"benefit precedes brake servicing example");
 const motionFiles=["guide.css","care.css"].map(f=>files[f]);
 for(const css of motionFiles){
  const declarations=[...css.matchAll(/\banimation:\s*([^;}]+)/g)];
  ok(css.includes("@media(prefers-reduced-motion:no-preference)")&&declarations.length,"motion preference");
  for(const [,value] of declarations){
   ok(/\binfinite\b/.test(value)&&css.includes("@keyframes "+value.split(" ")[0]+"{"),"continuous motion "+value);
  }
 }
 ok(files["guide.css"].includes("animation-play-state:paused")&&files["guide.css"].includes("prefers-reduced-motion:reduce"),"motion controls");
 home.click("ln-demo-motion");
 ok(h("shell").attrs["data-paused"]==="true"&&h("demo-motion").attrs["aria-label"]==="Resume animation","pause story");
 home.click("ln-demo-motion");
 const stories=[["Catch wear early","及早發現磨損","及早发现磨损"],["Keep grit out","隔走油中雜質","滤掉油中杂质"],["Go the distance","讓愛車走得更遠","让爱车跑得更远"]];
 for(let l=0;l<3;l++){
  h("langs").children[l].onclick();
  const cn=["Know what you’re","保養費，","保养费，"][l];
  ok(h("title-start").textContent.includes(cn),"localised headline");
  ok(h("try").textContent===["Browse services","查看保養項目","查看保养项目"][l]&&h("browse").textContent===h("try").textContent,"CTA");
  ok(!h("note").hidden&&!h("browse").hidden&&h("home-link").hidden,"footer on landing");
  ok(h("copyright").textContent.includes("2027")||new Date().getFullYear()>2027,"2027 brand year");
  ok(h("q1").textContent===["Help parts last longer","延長零件壽命","延长零件寿命"][l]&&!files["index.html"].includes("ln-topic1"),"benefit headings without unrelated links");
  const suffix=["","-tc","-sc"][l];
  for(const [id,route] of [["browse","#services"],["lights","#lights"],["plan","#maintenance"]])ok(h("quick-"+id).href===route+suffix,"quick menu "+id);
  for(const i of [1,2,3])ok(h("a"+i).textContent.length>10&&h("e"+i).textContent.length>25,"benefit and example "+i);
  ok(h("lights-cta").href==="#lights"+suffix&&h("lights-link").href===h("lights-cta").href,"lights CTA and footer");
  for(const [i,name] of stories.entries()){
   ok(h("demo-title").textContent===name[l]&&h("story-text").textContent.length>12,"story translation");
   const art=h("demo-art").innerHTML;
   ok(art.includes('role="img"')&&art.includes(["lc-lift","lc-piston","lc-road"][i])&&!art.includes("undefined"),"story illustration");
   ok(h("demo").href==="#services"+suffix,"browse link independent of story");
   const sampleHash=h("demo").href;home.window.location.hash=sampleHash;home.window.hashchange();
   ok(!h("client").hidden&&h("home").hidden&&h("person").hidden&&h("foot").hidden,"example without customer");
   ok(active()===h("list").children[0].value&&h("count").textContent==="1 / 34"&&h("art").innerHTML.includes(apiNames.get(active())[l])&&!h("pager").hidden,"library opens at first menu item");
   ok(h("guide").textContent===["Service library","保養項目一覽","保养项目一览"][l],"library labelled");
   home.window.location.hash="";home.window.hashchange();
   ok(!h("home").hidden&&h("client").hidden&&h("title-start").textContent.includes(cn),"return from sample");
   home.click("ln-demo-next");
  }
 }
 home.click("ln-demo-prev");ok(h("demo-title").textContent===stories[2][2],"carousel wraps");
 const go=hash=>{home.window.location.hash=hash;home.window.hashchange()};
 home.click("ln-wl-motion");ok(h("shell").attrs["data-paused"]==="true","pause gauge");
 home.click("ln-wl-motion");
 const cards=()=>h("wl-grid").children;
 const lightSearch=q=>{h("wl-query").value=q;h("wl-query").oninput();return cards().map(c=>c.attrs["data-light"])};
 for(const [l,suffix] of ["","-tc","-sc"].entries()){
  go("#lights"+suffix);
  ok(!h("lights").hidden&&!h("wl-body").hidden&&h("home").hidden&&h("client").hidden&&h("incomplete").hidden,"dashboard route");
  ok(h("langs").children[l].attrs["aria-pressed"]==="true"&&h("browse").href==="#services"+suffix,"dashboard locale");
  const symbolHeading=["Dashboard symbols","儀錶板符號","仪表盘符号"][l];
  for(const key of ["quick-lights","lights-link","lights-cta","wl-kicker"])ok(h(key).textContent===symbolHeading,"symbol navigation "+key);
  ok(h("wl-query").attrs["aria-label"].includes(l?symbolHeading:"dashboard symbols"),"symbol search in each language");
  const all=[...cards()];
  ok(all.length===48&&new Set(all.map(c=>c.attrs["data-light"])).size===48,"distinct dashboard symbols");
  const artwork=new Set();
  for(const card of all){
   const id=card.attrs["data-light"],[face,action,detail]=card.children;
   const svg=face.children[0].innerHTML;
   ok(svg.includes("<svg")&&!/undefined|NaN|<script|<animate/i.test(svg),"steady symbol "+id);
   artwork.add(svg);
   const title=face.children[1].children[0].textContent;
   ok(title.length>1&&action.textContent.length>=10&&detail.children[1].textContent.length>=12,"action and meaning "+id);
   ok(l===0||[title,action.textContent,detail.children[1].textContent].every(t=>/[\u3400-\u9fff]/.test(t)),"locale "+id);
   await detail.children[2].onclick();
   const route="#lights-"+id+suffix;
   ok(home.nav.text===guideURL+route,"copy clean URL "+route);
   go(route);
   ok(cards().length===1&&cards()[0].attrs["data-light"]===id&&cards()[0].children[2].open,"individual light "+route);
   ok(cards()[0].children[0].children[1].children[0].textContent===title&&h("wl-all").href==="#lights"+suffix,"shared locale "+id);
  }
  for(const card of all)ok(card.children[2].children[1].textContent.length>=(l?25:95),"plain-language detail "+card.attrs["data-light"]);
  ok(artwork.size===all.length,"distinct artwork");
 }
 go("#lights");
 for(const [q,id] of [["yellow light with the exclamation mark","tpms"],["黃燈感嘆號","master"],["胎压","tpms"],["紅色圓圈","brake"],["!","master"],["tpm","tpms"],["CEL","cel"],["misfire","cel"],["check engine flashing","cel"],["ABS","abs"],["SRS","srs"],["battery","charge"],["blue thermometer","cold"],["squiggly","traction"],["turtle","turtle"],["ABS light","abs"],["blinking horseshoe","tpms"]]){
  ok(lightSearch(q).includes(id),"light lookup "+q);
 }
 ok(!lightSearch("qqzz").length&&!h("wl-empty").hidden,"dashboard empty state");
 home.click("ln-wl-clear");ok(cards().length===48,"restore lamps");
 h("wl-filters").children[1].onclick();ok(cards().length<48&&cards().every(c=>c.children[0].children[0].innerHTML.includes("wl-red")),"colour filter");
 lightSearch("triangle");h("langs").children[1].onclick();
 ok(cards().length===1&&cards()[0].attrs["data-light"]==="master"&&h("wl-query").value==="triangle","retain search and colour on translation");
 go("#lights");
 home.click("ln-wl-mode");
 ok(cards().length===48&&cards()[0].href==="#lights-cel","shape gallery");
 lightSearch("tpm");ok(cards().length===1&&cards()[0].href==="#lights-tpms","filter symbols by shape");
 h("langs").children[1].onclick();
 ok(cards()[0].href==="#lights-tpms-tc","localized shape link");
 go(cards()[0].href);ok(cards()[0].attrs["data-light"]==="tpms"&&cards()[0].children[2].open,"shape opens detail");
 go(h("wl-all").href);ok(cards().length===48&&cards()[0].href==="#lights-cel-tc","back to all symbols");
 home.click("ln-wl-mode");ok(cards()[0].attrs["data-light"]==="cel","back to actions");
 go("#lights-cel");
 ok(cards()[0].children[1].textContent.includes("Flashing")&&cards()[0].children[2].children[1].textContent.includes("catalytic converter"),"flashing CEL is actionable");
 go("#lights-tpms");
 ok(cards()[0].children[2].children[1].textContent.includes("monitor fault"),"TPMS states");
 go("#lights-srs");ok(/pretensioner/i.test(cards()[0].children[2].children[1].textContent)&&/airbag OFF/i.test(cards()[0].children[2].children[1].textContent),"SRS system, startup and OFF explained");
 go("#lights-unknown");ok(h("shell").hidden&&!h("incomplete").hidden,"unknown light");
 go("");ok(!h("home").hidden&&h("lights").hidden,"leave dashboard");
 const direct=run("index.html","#2E25M9FRK3");
 ok(!direct.window.LaneLights&&!direct.get("ln-client").hidden,"customer links skip dashboard JavaScript");
 for(const hash of ["#sample","#sample-sp-tc","#sample-cf-sc","#services","#services-sc","#services-tc"]){
  home.window.location.hash=hash;home.window.hashchange();
  ok(h("shell").className==="client lane-library"&&h("person").hidden&&h("list").children.length===34,"compatible "+hash);
  const names=new Set();
  for(const option of h("list").children){
   option.onclick();
   ok(active()===option.value&&apiNames.get(option.value).some(n=>h("art").innerHTML.includes(n)),"selected library entry");
   for(const id of ["what","why","benefit","wait"])ok(h(id).textContent.length>=15,"service explanation "+id+" "+option.value);
   names.add(option.textContent);
  }
  ok(names.size===34,"unique library items");
 }
 home.window.location.hash="#services";home.window.hashchange();
 ok(active()===h("list").children[0].value,"plain service URL starts at first menu item");
 home.window.history={replaceState:(state,title,hash)=>{home.window.location.hash=hash}};
 h("list").children.find(b=>b.value==="fd").onclick();
 ok(home.window.location.hash==="#services-fd","front differential has an explicit URL");
 home.window.hashchange();ok(active()==="fd","front differential survives reload");
 go("#services");
 ok(filter("")==="al,ba,bc,bf,fm,rm,fr,rr,bs,cf,ac,co,fd,rd,db,bt,ef,oc,of,kf,lb,me,ma,sp,st,tb,tr,ti,ro,at,mt,wa,wb,wi","component order");
 for(const [q,keys] of [["cca","ba"],["br","bf,fm,rm,fr,rr,bs"],["BR f","bf,fm,fr,bs"],["br fr","fm,fr"],["br rear mach","rm"],["front pad replace","fr"],["車削","fm,rm"],["brake fl","bf"],["sp","sp"],["spark pl","sp"],["diff","fd,rd"],["rear   diff","rd"],["Diff re","rd"],["diff fluid","fd,rd"],["MAF","ma"],["ti re","tr,ti"],["tyre repai","tr"],["迫力","bf,fm,rm,fr,rr,bs"],["煞車","bf,fm,rm,fr,rr,bs"],["刹车","bf,fm,rm,fr,rr,bs"],["火花塞","sp"],["差速器","fd,rd"],["unlikely",""]]){
  ok(filter(q)===keys,"search "+q+" returned "+filter(q));
 }
 ok(!h("empty").hidden,"no results");
 home.click("ln-clear");ok(h("list").children.length===34&&h("empty").hidden,"restore directory");
 filter("sp");h("search").onkeydown({key:"Enter",isComposing:true,preventDefault(){}});
 ok(h("art").innerHTML.includes("Alternator replacement"),"ignore IME composition");
 h("search").onkeydown({key:"Enter",preventDefault(){}});
 ok(active()==="sp"&&h("art").innerHTML.includes("Spark plug"),"enter selects first result");
 h("langs").children[1].onclick();ok(active()==="sp"&&h("list").children[0].textContent==="火花塞","language keeps search and choice");
 h("search").onkeydown({key:"Escape",preventDefault(){}});
 ok(h("list").children.length===34,"escape clears search");
 for(const code of apiNames.keys()){
  home.window.location.hash="#services-"+code+"-sc";home.window.hashchange();
  const target=["fb","rb"].includes(code)?"bs":code;
  ok(active()===target&&h("art").innerHTML.includes(apiNames.get(target)[2]),"public service deep link "+code);
 }
 home.window.location.hash="#services-zz";home.window.hashchange();ok(h("shell").hidden,"invalid library code");
 home.window.location.hash="#sample-alan";home.window.hashchange();ok(h("shell").hidden&&!h("incomplete").hidden,"invalid sample");
 home.window.location.hash="#2E25M9FRK3";home.window.hashchange();ok(!h("client").hidden&&!h("foot").hidden&&h("home").hidden&&h("person").textContent==="Your 2025 CX-90","customer link takes priority");
 ok(h("shell").className==="client"&&h("list").children.length===3&&h("browse").hidden&&h("note").hidden,"only selected services");
 ok(filter("br")===""&&filter("rear")==="rd"&&filter("英雄")==="","search stays within customer selection");
 home.window.matchMedia=()=>({matches:true});
 filter("cab");h("list").children[0].onclick();
 ok(active()==="cf"&&h("directory").attrs["data-open"]==="false"&&h("list").children.length===3&&!h("search").value,"compact reader closes after selection");
 ok(!/explore a sample|ask your advisor|先問服務顧問|先问服务顾问/i.test(files["index.html"]+files["guide.js"]+files["catalogue.js"]),"no sample CTA or advisor checklist");
 ok(files["index.html"].includes('href="https://driveforma.ai/"')&&files["index.html"].includes('class="ln-product"')&&files["index.html"].includes('href="/terms.html"'),"Drive and legal links");
 const {get:g,nav,click,sel,window:win}=run("advisor.html");
 ok(g("copy").disabled,"empty");
 ok(!files["advisor.html"].includes('id="example"')&&!g("year").disabled,"year available before model");
 const options=()=>g("model").children.map(o=>o.value);
 const full=options();
 ok(full.includes("R7")&&full.includes("M9")&&full[0]==="","all models on Any");
 for(const year of g("year").children.slice(1)){
   sel("year",year.value);
   const values=options();
   ok(values.length>1&&values.length<full.length&&new Set(values).size===values.length,"year shortlist "+year.value);
 }
 sel("year","2006");
 ok(options().includes("S6")&&!options().includes("S3")&&!options().includes("M9"),"2006 model filter");
 sel("year","2017");
 ok(options().includes("X5")&&options().includes("AS"),"older grouped body styles");
 sel("year","2024");
 ok(options().includes("P9")&&!options().includes("P7")&&!options().includes("H5"),"2024 powertrains");
 sel("year","2025");
 ok(options().includes("P7")&&options().includes("H5")&&!options().includes("G9"),"2025 model variants");
 const check=key=>{
   const pick=g("choices").children.flatMap(group=>group.children[1].children).map(l=>l.children[0]).find(b=>b.value===key);
   pick.checked=true;pick.onchange();
 };
 for(const k of ["fd","rd","cf"])check(k);
 ok(g("copy").disabled&&g("preview").hidden&&g("subject").textContent==="Service guide","no year-only links");
 sel("model","M9");
 sel("year","2024");
 ok(g("model").value==="M9"&&g("preview").href.endsWith("24M9FRK3"),"compatible model retained");
 sel("year","2023");
 ok(!g("model").value&&!options().includes("M9")&&g("link").disabled&&g("preview").hidden&&g("total").textContent==="3","clear invalid model only");
 sel("year","");
 ok(options().join()===full.join()&&g("preview").href.endsWith("XXXXFRK3"),"Any restores generic guide");
 sel("year","2025");sel("model","M9");await click("copy");
 const live=nav.text.split('\n').pop();ok(live===guideURL+"#2E25M9FRK3","example "+live);
 const sample=nav.text;
 ok(!files["index.html"].includes("__WORKSPACE__")&&!files["index.html"].includes("advisor.js"),"public guide isolation");
 ok(files["advisor.html"].split("__WORKSPACE__").length===3,"private assets");
 ok(run("index.html","#2E25M9FRK3","/service").window.redirect===live,"legacy link");
 const c=run("index.html",live.slice(guideURL.length)),el=id=>c.get('ln-'+id);
 ok(!el("client").hidden&&el("person").textContent==="Your 2025 CX-90","vehicle");
 ok(el("art").innerHTML.includes("Front differential")&&el("services").children.length===3,"art");
 const frontArt=el("art").innerHTML;
 c.click("ln-replay");
 ok(el("shell").attrs["data-paused"]==="true"&&el("replay").textContent==="Resume"&&el("art").innerHTML===frontArt,"pause without repaint");
 c.click("ln-next");ok(el("art").innerHTML.includes("Rear differential"),"next");
 ok(el("shell").attrs["data-paused"]==="true","respect pause on next topic");
 c.click("ln-replay");ok(el("shell").attrs["data-paused"]==="false"&&el("replay").textContent==="Pause","resume");
 el("langs").children[1].onclick();ok(el("art").innerHTML.includes("後差速器"),"TC");
 el("langs").children[2].onclick();ok(el("art").innerHTML.includes("后差速器"),"SC");
 c.click("ln-continue");ok(el("art").innerHTML.includes("空调滤芯"),"next3");
 c.window.location.hash="#2E25M9FRK";c.window.hashchange();ok(el("client").hidden&&!el("incomplete").hidden,"truncated");
 click("new");ok(g("name").value===""&&g("year").value===""&&!g("text").value&&g("copy").disabled,"reset");
 check("db");check("bt");ok(g("total").textContent==="1"&&g("preview").href.endsWith("XXT1"),"conflicting belts");
 g("name").value="陳小明";g("name").oninput();
 ok(g("name").value==="陳小明","CJK names");g("name").value="陳小明789";g("name").oninput();ok(g("name").value==="陳小明","invalid name edit");
 g("name").value="Alan";g("name").oninput();sel("model","M5");sel("year","2023");check("cf");g("langs").children[1].onclick();await click("link");ok(nav.text===guideURL+"#2T23M5KT2",nav.text);await click("copy");ok(nav.text.startsWith("Alan")&&nav.text.endsWith("M5KT2"),"greeting");
 click("paste-open");click("two");click("import");ok(!g("review").hidden&&g("copy").disabled&&g("preview").href===live,"review first");
 sel("status","ready");await click("link");ok(nav.text===live,"first");
 g("rows").children.at(-1).onclick();ok(g("copy").disabled&&g("name").value==="Alex","batch");
 ok(!options().includes("M9")&&g("model").value==="M5"&&g("year").value==="2023","batch uses draft year");
 g("rows").children.at(-2).onclick();
 ok(options().includes("M9")&&g("model").value==="M9"&&g("year").value==="2025","restore draft filter");
 g("rows").children.at(-1).onclick();
 sel("status","waiting");ok(g("copy").disabled,"waiting");
 click("excerpt");click("import");ok(g("total").textContent==="3","excerpt");
 g("paste").value="front diff\nrear diff, cabin filter\nunmatched text";click("import");ok(g("total").textContent==="3"&&!g("matching").hidden,"list");
 sel("status","ready");nav.clipboard=null;await click("copy");ok(!g("fallback").hidden&&g("fallback").value.endsWith('XXFRK3'),"fallback");
 g("paste").value="Lee | 2014 | CX-90 | cabin filter";click("import");
 ok(!g("model").value&&!g("matching").hidden&&g("preview").hidden&&g("link").disabled,"invalid year/model never carried into link");
 click("reset");ok(!g("year").value&&options().join()===full.join()&&g("total").textContent==="1","reset restores options and keeps services");
 win.pagehide();ok(g("fallback").hidden&&!g("fallback").value&&!g("text").value,"tab clear");
 const api=new Function(files["catalogue.js"]+";return {decodeGuide,encodeGuide,models,catalog,batteryTest}")();
 const measure=(rated,tested)=>api.batteryTest({items:new Map([["ba",""]]),cca:[rated,tested]});
 for(const [rated,tested,trigger] of [[600,500,true],[600,501,false],[300,210,false],[300,209,true],[600,600,false],[600,635,false],[600,0,true]]){
  ok(measure(rated,tested).review===trigger,"CCA boundary "+rated+" "+tested);
 }
 for(const invalid of [[0,10],[600,""],["",300],[500,-1],[500,1.5],[500,10000]])ok(measure(...invalid).error,"invalid CCA "+invalid);
 function rejectInvalid(input,limit){
  const last=input.value;
  ok(input.inputMode==="numeric"&&input.pattern==="[0-9]{1,"+limit+"}","whole number field");
  for(const value of ["78789gjh","-5","+9","123.4","1e3","12,34"," ".repeat(2),"9".repeat(limit+1)]){
   let blocked=false;
   input.onpaste({clipboardData:{getData:()=>value},preventDefault(){blocked=true}});
   ok(blocked&&input.value===last,"reject paste "+value);
   input.value=value;input.oninput();ok(input.value===last,"restore invalid edit "+value);
   blocked=false;input.ondrop({dataTransfer:{getData:()=>value},preventDefault(){blocked=true}});
   ok(blocked&&input.value===last,"reject dropped "+value);
  }
  let blocked=false;
  input.onbeforeinput({inputType:"insertText",data:"g",preventDefault(){blocked=true}});
  ok(blocked,"reject letter before insert");
 }
 const fillCCA=(key,value)=>{const input=g("cca-"+key);input.value=value;input.oninput()};
 check("ba");ok(!g("battery-test").hidden&&!g("copy").disabled&&g("preview").href.endsWith("#2EXXXXV1"),"generic battery");
 rejectInvalid(g("cca-rated"),4);rejectInvalid(g("cca-tested"),4);
  fillCCA("rated","600");ok(g("copy").disabled&&g("preview").hidden&&!g("text").value,"partial battery test");
 fillCCA("tested","400");ok(!g("copy").disabled&&g("preview").href===guideURL+"#2EXXXXV1c06000400"&&g("cca-summary").textContent.includes("66.67%"),"advisor CCA preview");
 const batteryHash="#2E25M5V1c06000400",reader=run("index.html",batteryHash),result=reader.get("ln-battery");
 ok(!result.hidden&&reader.get("ln-person").textContent==="Your 2025 CX-5"&&result.children[2].textContent.includes("replacement review"),"test results with vehicle");
 for(const l of [0,1,2]){
  reader.get("ln-langs").children[l].onclick();
  ok(result.children[0].children.map(c=>c.children[1].textContent).join()==="600,400,66.67%"&&result.children[1].textContent.includes("200 CCA"),"translated readings "+l);
  const hash=batteryHash.replace("#2E","#2"+"ETS"[l]);
  ok(api.encodeGuide(api.decodeGuide(hash))===hash,"CCA link translation "+l);
 }
 for(const bad of [batteryHash.slice(0,-1),batteryHash+"1","#2E25M5V1c00000400","#2E25M5K1c06000400"])ok(!api.decodeGuide(bad),"bad readings "+bad);
 reader.window.location.hash="#services-ba";reader.window.hashchange();
 ok(result.hidden&&!result.children.length,"no readings in public library");
 click("new");ok(!g("cca-rated").value&&!g("cca-tested").value&&g("battery-test").hidden,"new guide resets readings");
 g("rows").children[0].onclick();ok(g("cca-tested").value==="400","restore draft CCA");
 click("clear");check("ba");ok(!g("cca-tested").value&&!g("cca-rated").value,"clear services resets both readings");
 g("paste").value="12V battery replacement";click("import");
 ok(!g("battery-test").hidden&&g("copy").disabled,"pasted battery needs review");
 sel("status","ready");fillCCA("rated","650");fillCCA("tested","600");
 ok(g("copy").disabled&&g("status").value==="check","readings invalidate earlier review");
 for(const group of g("choices").children){
   const titles=group.children[1].children.map(label=>label.children[1]);
   ok(titles.every((t,i)=>!i||titles[i-1].localeCompare(t,"en")<=0),"alphabetical services in "+group.children[0].textContent);
 }
 const brakeGroup=g("choices").children.find(group=>group.children[0].textContent==="Brakes");
 ok(brakeGroup.children[1].children.map(x=>x.children[0].value).join()==="bf,fm,rm,fr,rr,bs","fluid, combined service and four repairs");
 const byGroup=Object.fromEntries(g("choices").children.map(block=>[block.children[0].textContent,block.children[1].children.map(n=>n.children[0].value).sort().join()]));
 for(const [name,ids] of [["Brakes",["bs","fm","rm","fr","rr","bf"]],["Driveline",["fd","rd","at","mt"]],["Electrical & visibility",["kf","lb","wi"]],["Engine",["al","ba","bc","co","db","bt","oc","of","ma","me","sp","st","tb"]],["Filters & climate",["cf","ac","ef"]],["Tires & wheels",["ti","tr","ro","wb","wa"]]])ok(byGroup[name]===ids.sort().join(),"service group "+name);
 click("new");check("at");check("mt");ok(g("preview").href.endsWith("#2EXXXXzM1"),"one transmission type per guide");
 g("paste").value="ATF, MTF, cabin air filter";click("import");
 ok(g("total").textContent==="1"&&!g("matching").hidden&&g("preview").href.endsWith("#2EXXXXK1"),"conflicting transmissions require review");
 ok(!api.decodeGuide("#2EXXXXzTzM2")&&!api.decodeGuide("#2EXXXXzZ1"),"reject conflicts and undefined codes");
 click("new");check("bs");
 ok(g("preview").href.endsWith("#2EXXXXU1")&&api.decodeGuide("#2EXXXXU1").items.has("bs"),"combined service");
 const both=run("index.html","#2EXXXXU1");
 ok(both.get("ln-what").textContent.includes("all four")&&both.get("ln-caption").textContent==="All four wheels","four wheel service content");
 const oldGuide=run("index.html","#2EXXXXAZ2");
 ok(api.decodeGuide("#2EXXXXAZ2").items.size===2&&oldGuide.get("ln-list").children.map(c=>c.value).join()==="fb,rb","legacy axle codes");
 for(const [key,side] of [["A","Front"],["Z","Rear"]])ok(run("index.html","#2EXXXX"+key+"1").get("ln-art").innerHTML.includes(side+" brake service"),"legacy scope "+side);
 click("new");
 check("fr");check("rm");
 ok(g("preview").href.endsWith("#2EXXXXJN2"),"independent front replacement and rear resurfacing");
 check("fm");check("rr");
 ok(g("total").textContent==="2"&&g("preview").href.endsWith("#2EXXXXGY2"),"one repair per axle");
 for(const suffix of ["GN","JY","AG","ZY"])ok(!api.decodeGuide("#2EXXXX"+suffix+"2"),"reject conflicting axle codes "+suffix);
 g("paste").value="Replace front brake pads and machine rotors\nRear pads + new rotors";click("import");
 ok(g("copy").disabled&&g("preview").href.endsWith("#2EXXXXGY2"),"pasted mixed brake repairs need review");
 g("paste").value="Lee | 2023 | CX-5 | Front brake pads & rotors, resurface rear discs and replace pads";click("import");
 ok(g("preview").href.endsWith("#2E23M5JN2"),"batch matches axle and repair");
 g("paste").value="Vehicle: 2023 CX-5\nAdditional Service Recommendations\nFront pads + machine rotors\nFront brake pads and new rotors\nBrake service";click("import");
 ok(g("total").textContent==="1"&&!g("matching").hidden&&g("preview").href.endsWith("#2E23M5U1"),"pasted conflicting repairs skipped for review");
 for(const [label,key] of [["f brake pads replacement with machine rotors","G"],["r brake pads replacement with machine rotors","J"],["f brake pads and rotors replacement","N"],["r brake pads and rotors replacement","Y"],["4 wheel brake service","U"],["Brake service","U"],["front brake service, rear brake service","U"],["brake fluid","B"],["starter","zS"],["alternator","zA"],["key fob battery","zK"],["battery terminal service","zC"],["engine oil change","zO"],["ATF","zT"],["automatic transmission fluid","zT"],["M/T fluid","zM"],["MTF","zM"],["wipers","zV"],["wheel balance","zB"],["alignment","zW"],["rotate tires","zR"]]){
  g("paste").value=label;click("import");ok(g("preview").href.endsWith("#2EXXXX"+key+"1"),"paste variant "+label);
 }
 g("paste").value="Brake service, rear pads and rotors replacement, replace front pads and machine rotors";click("import");
 ok(g("preview").href.endsWith("#2EXXXXGYU3"),"four wheel service can accompany a repair on each axle");
 g("paste").value="Rear brake service, Cabin air filter";click("import");
 ok(g("total").textContent==="1"&&!g("matching").hidden&&g("preview").href.endsWith("#2EXXXXK1"),"single-axle text is not silently expanded");
 const allJobs={lang:0,year:"",model:"",items:new Map(api.catalog.filter(c=>!["bt","fb","rb","fm","rm","mt"].includes(c.key)).map(c=>[c.key,"i"]))};
 ok(api.decodeGuide(api.encodeGuide(allJobs))?.items.size===30,"full guide including extra brake service");
 let n=0;for(const lang of [0,1,2])for(const model of ["",...Object.keys(api.models)])for(const c of api.catalog)for(const reason of ["","i","t","k"]){
   const input={year:model?"2025":"",model,lang,items:new Map([[c.key,reason]])};
   const hash=api.encodeGuide(input);
   const output=api.decodeGuide(hash);
   ok(output&&output.lang===lang&&output.model===model&&output.year===input.year&&output.items.get(c.key)===reason,"roundtrip "+hash);
   ok(!api.decodeGuide(hash.slice(0,-1)),"reject truncated");n++;
   if(!model&&!reason){
     const test=run("index.html",hash),art=test.get("ln-art").innerHTML;
     const text=id=>test.get("ln-"+id).textContent;
     ok(text("symptoms").length>=(lang?20:60)&&!text("symptoms").includes("undefined"),"symptoms "+c.key+" "+lang);
     ok(test.get("ln-damper").hidden===(c.key!=="bt"),"hydraulic damper only for tensioner");
     if(c.key==="bt")ok(text("damper-text").includes(["seal","油封","油封"][lang]),"explain tensioner oil seal");
     if(["fm","fr","rm","rr","bs"].includes(c.key))ok(/vibrat|震動|振动/.test(text("symptoms")),"brake vibration "+c.key);
     ok(text("why-title").endsWith(lang?"？":"?")&&text("why-title").length>5,"customer question "+c.key);
     for(const id of ["why","benefit","wait"])ok(text(id).length>=(lang?24:105)&&!text(id).includes("undefined"),"detail "+c.key+" "+lang+" "+id);
     if(["fr","rr"].includes(c.key)){
      ok(text("why").includes(["surface rust","浮鏽","浮锈"][lang])&&text("why").includes(["minimum thickness after machining","車削後最低厚度","车削后最低厚度"][lang]),"machining and rust limits "+c.key);
      ok(text("benefit").includes(["discard limit","報廢極限","报废极限"][lang]),"discard limit "+c.key);
     }
     ok(art.includes(c.names[lang]),"single art");
     if(c.key==="me"){
      ok(art.includes("PFI")&&art.includes("GDI")&&(art.match(/<svg /g)||[]).length===2,"compare both injectors");
      ok(art.includes("ln-mist")&&art.includes(["Carbon","積碳","积碳"][lang])&&!/undefined|NaN/.test(art),"show fuel path and deposits");
     }
     if(c.key==="ma"&&!lang)ok(text("what").includes("too little fuel")&&text("wait").includes("fill-up"),"MAF correction and cost");
     const actors=[...art.matchAll(/class="(ln-[a-z]+)"/g)].map(m=>m[1]).filter(k=>k!=="ln-mechanism"&&k!=="ln-bob");
     ok(actors.length&&actors.every(k=>files["guide.css"].includes("."+k+"{")||files["guide.css"].includes("."+k+",")),"animated parts for "+c.key);
   }
 }
 for(const i of ["","#2E25M9ZZ1","#2E25M9FF2","#2E25M9FRK4","#2E25M9DT2","#1-en-fd","#2E25M9F~Alan","#2E25M9F1?name=X"])ok(!api.decodeGuide(i),"bad "+i);
 for(const page of ["index.html","advisor.html"]){
  const social=["https://www.instagram.com/drive.bydriveforma/","https://www.facebook.com/1527896543720871/"];
  const anchors=[...files[page].split('class="df-links">').pop().split('</nav>')[0].matchAll(/<a href="([^"]+)"([^>]+)>/g)];
  ok(anchors.length===2 && anchors.every(([tag,url,attrs],i)=>url===social[i] && attrs.includes('rel="noopener noreferrer"') && attrs.includes('target="_blank"')),"DriveForma social links and order");
  ok(!files[page].includes('>driveforma.ai<')&&/<a [^>]*href="https:\/\/driveforma\.ai\/"[^>]*><img src="\/brand-assets\/driveforma-wordmark-dark\.svg"/.test(files[page]),"DriveForma wordmark is the home link");
  ok(files[page].includes('href="/privacy.html#lane"'),"Lane privacy link");
  for(const m of files[page].matchAll(/(?:src|href)="([^"]+)"/g))ok(["https://driveforma.ai/","/lane","/privacy.html#lane","https://driveforma.ai/lane","#services","#lights","#maintenance","/lane#maintenance","/terms.html","/brand-assets/drive-product-dark.svg","/brand-assets/driveforma-wordmark-dark.svg"].includes(m[1])||social.includes(m[1])||m[1].startsWith("/lane/")&&!!files[m[1].slice(6).replace(/^__WORKSPACE__\//,"")],m[1]);
 }
 for(const f of Object.values(files))ok(!/fetch\(|localStorage|sessionStorage|\.cookie|indexedDB|XMLHttpRequest|WebSocket|setWidgetState|openai\.|SMZWS|Signature Mazda|Walter Lam|\.com\/service#|onrender\.com/.test(f),"unexpected content");
 // Canadian maintenance catalogue, calculations and language routing.
 const guidance=files["planner.js"]+files["catalogue.js"];
 ok(!/\/tsbs\/|\bbulletin\b|service alert|技術通告|技术通告|01-020\/15/i.test(guidance),"customer guidance excludes bulletin links and case notes");
 ok(guidance.includes("2016-01-2252")&&guidance.includes("1468087414561273")&&guidance.includes("Routine engine flushes aren’t recommended."),"independent studies and flush caution");
 const planner=run("index.html","#maintenance");
 const mw=planner.window,mp=mw.LanePlanner,db=mw.LaneMazda;
 const month0=2020*12;
 ok(mp&&db&&db.rows.length>500&&db.profiles.length>80,"planner data");
 const findRow=(yr,name,predicate=()=>true)=>db.rows.find(v=>v.year===yr&&v.model===name&&v.verified&&predicate(v));
 const spec=(...args)=>db.profiles[findRow(...args).profile];
 const late=mp.calc([192000,120,96000,60],116000,month0,month0+120);
 ok(late.review&&!late.due&&late.lastMonth===month0+120&&late.dueKm===192000,"time before mileage");
 const recent=mp.calc([192000,120,96000,60],116000,month0,month0+130,{km:115000,month:month0+129});
 ok(!recent.review&&!recent.soon&&recent.dueKm===211000&&recent.dueDate===month0+189,"documented coolant reset");
 ok(mp.calc([8000,6],7500,null,month0+6,{km:500,month:month0}).due,"time equality");
 ok(mp.calc([8000,6],8500,null,month0+1,{km:500,month:month0}).due,"distance equality");
 ok(mp.calc([120000,0],116000,null,month0).soon,"plugs approaching");
 ok(mp.calc([96000,48,0,24],116000,null,month0,{km:88000,month:month0-24}).dueKm===null,"coolant time only");
 ok(!findRow(2006,"Mazdaspeed3")&&!!findRow(2007,"Mazdaspeed3"),"no spurious turbo");
 ok(spec(2025,"CX-5",v=>v.engine.includes("Turbo")).plug[0]===64000&&spec(2025,"CX-5",v=>!v.engine.includes("Turbo")).plug[0]===120000,"turbo split");
 ok(spec(2026,"CX-5").plug[0]===112000&&spec(2026,"CX-5").brakeFluidSevere[1]===12,"2026 changes");
 ok(spec(2025,"CX-50",v=>v.gear==="eCVT").rearDiffLoad[0]===64000,"hybrid towing");
 ok(spec(2025,"CX-70",v=>v.engine.includes("PHEV")).coolEV[1]===180,"PHEV circuit");
 ok(!spec(2024,"MX-30").oil&&!spec(2024,"MX-30").plug&&spec(2024,"MX-30").brakeFluid[0]===32000,"EV only");
 ok(spec(2021,"CX-30").brakeFluidElectric[1]===24,"booster variant");
 ok(!/bgprod|frigi[- ]|bgproducts|dealereprocess|autotrader|centuryu/i.test(files["mazda.js"]+files["planner.js"]),"source policy");
 const commonTurbo=spec(2025,"CX-5",r=>r.engine.includes("Turbo")).plug;
 ok(commonTurbo[0]===64000&&spec(2025,"CX-90",r=>r.engine.includes("Turbo")).plug===commonTurbo,"shared 2.5 and 3.3 turbo interval");
 ok(spec(2013,"Mazdaspeed3").plug[0]===120000&&spec(2013,"Mazdaspeed3").plugSevere[0]===96000,"DISI schedule preserved");
 ok(spec(2025,"CX-90",r=>r.engine.includes("Turbo")).rotate[0]===12000&&spec(2023,"CX-9").rotate[0]===8000,"vehicle-specific tire rotation");
 const seen=new Set();
 for(const v of db.rows){
  const id=[v.year,v.model,v.engine,v.gear,v.drive,v.trim].join(":");
  ok(!seen.has(id),"duplicate vehicle "+id);seen.add(id);
  ok(v.sources.length&&v.sources.every(a=>a.startsWith("https://")),"source "+id);
  if(!v.verified){ok(v.profile<0,"no fallback "+id);continue}
  const profile=db.profiles[v.profile];
  ok(profile&&profile.brakes,"profile "+id);
  if(/^(?:2\.5|3\.3)L .*Turbo/.test(v.engine))ok(profile.plug===commonTurbo,"shared plug rule "+id);
  if(v.plugReview)ok(profile.plug===commonTurbo&&v.plugReview===48&&v.sources.some(s=>/maintenance.*pdf/.test(s)),"service menu "+id);
  if(profile.beltCheck){
   const b=profile.beltCheck;
   if(b[1])ok(mp.calc(b,100,month0,month0+b[1]).review,"inspect by age "+id);
   if(b[0])ok(mp.calc(b,b[0],month0,month0+1).review,"inspect by distance "+id);
  }
  for(const [key,value] of Object.entries(profile)){
   ok([2,4].includes(value.length)&&value.every(n=>Number.isInteger(n)&&n>=0)&&value.some(Boolean),"interval "+key+" "+id);
  }
 }
 const walk=n=>n&&typeof n==="object"?[n,...n.children.flatMap(walk)]:[];
 const tree=()=>walk(planner.get("ln-planner")),query=f=>tree().find(f);
 ok(!files["planner.js"].includes("116,000")&&query(n=>n.placeholder==="Enter km"),"neutral odometer hint");
 const control=name=>query(n=>n.name===name);
 const choose=(key,val)=>{const n=control(key);ok(n&&!n.disabled&&n.children.some(o=>o.value===val),"select "+key+" "+val);n.value=val;n.onchange()};
 const roadOptions=()=>control("roadYear").children.slice(1).map(x=>x.value);
 ok(control("roadYear").disabled&&control("roadMonth").disabled,"select model year first");
 choose("year","2023");ok(roadOptions().join()==="2022,2023,2024","three years around 2023");
 choose("make","Mazda");choose("model","CX-9");choose("trim","GT");choose("roadYear","2023");choose("roadMonth","06");
 const odo=query(n=>n.placeholder==="Enter km");
 rejectInvalid(odo,7);odo.value="78789";odo.oninput();rejectInvalid(odo,7);
 odo.value="１２３";odo.oninput();ok(odo.value==="123","full-width keyboard");
 odo.value="1,200";odo.oninput();ok(odo.value==="1200","digits only after grouped input");
 const schedule=()=>query(n=>n.textContent==="See my schedule").onclick();
 schedule();
 const bundle=query(n=>n.className==="mx-included");
 ok(bundle&&walk(bundle).some(n=>n.textContent==="What’s included")&&walk(bundle).some(n=>n.textContent.includes("Lubricate hinges")),"grouped inspections");
 ok(!query(n=>["mx-hinges","mx-locks","mx-washer","mx-lights","mx-fluidCheck"].includes(n.id)),"no routine inspection cards");
 ok(query(n=>n.id==="mx-rotate")&&query(n=>n.textContent.includes("four-year visit")),"menu review and scheduled rotation");
 const beltLine=()=>walk(query(n=>n.id==="mx-beltCheck")).map(x=>x.textContent).join(" ");
 ok(beltLine().includes("ages even when")&&beltLine().includes("36 months or 48,000 km"),"age before distance on belt inspection");
 ok(mp.calc(spec(2023,"CX-9").beltCheck,1200,month0,month0+36).review,"low mileage inspection by time");
 ok(mp.calc(spec(2023,"CX-9").beltCheck,48000,month0,month0+12).review,"early OEM mileage inspection");
 ok(tree().some(x=>x.textContent.includes("50,000–60,000 km"))&&!spec(2023,"CX-9").rearDiff,"advisor guidance separate from schedule");
 ok(walk(direct.get("ln-timing")).some(n=>n.textContent.includes("Vancouver")),"customer diff guidance");
 for(const key of ["db","bt"]){
  const guide=run("index.html","#services-"+key);
  ok(guide.get("ln-why").textContent.includes("even when your car sits"),"all drive belt topics mention aging");
 }
 const savedBelt=walk(query(n=>n.id==="mx-beltCheck"));
 const beltInputs=savedBelt.filter(n=>n.name==="input");
 beltInputs[0].value="1000";beltInputs[1].value="2025-04";
 savedBelt.find(n=>n.textContent==="Apply").onclick();
 ok(query(n=>n.textContent==="Edit last inspection")&&beltLine().includes("2028-04"),"belt history may follow model year window");
 const current=new Date(),currentYear=current.getFullYear();
 if(control("year").children.some(o=>+o.value===currentYear)){
  choose("year",String(currentYear));ok(!control("roadYear").value&&control("roadMonth").disabled,"discard stale month");
  ok(roadOptions().every(v=>+v<=currentYear),"no future year");
  choose("roadYear",String(currentYear));ok(control("roadMonth").children.length===current.getMonth()+2,"no future months");
 }
 query(n=>n.textContent==="Reset").onclick();
 choose("year","2025");choose("make","Mazda");choose("model","CX-5");choose("engine","2.5L I4 Turbo");
 const setOdo=(v,u="km")=>{const n=query(n=>n.placeholder==="Enter "+u);n.value=v;n.oninput()};
 setOdo("61500");choose("roadYear","2025");choose("roadMonth","03");schedule();
 ok(tree().some(n=>n.textContent==="2025 CX-5"),"CX-5 renders");
 const record=query(n=>n.id==="mx-plug");
 ok(record&&walk(record).some(n=>n.textContent.includes("64,000")),"real service timeline");
 const recInput=walk(record).filter(n=>n.name==="input");
 rejectInvalid(recInput[0],7);
 recInput[0].value="61501";recInput[1].value="2025-04";
 walk(record).find(n=>n.textContent==="Apply").onclick();
 ok(walk(record).some(n=>n.attrs.role==="alert"&&n.textContent),"reject prior mileage over current mileage");
 recInput[0].value="60,000";recInput[0].oninput();recInput[1].value="2025-04";
 walk(record).find(n=>n.textContent==="Apply").onclick();
 ok(tree().some(n=>n.textContent.includes("124,000")),"record adjusts timeline");
 planner.get("ln-langs").children[1].onclick();
 ok(tree().some(n=>n.textContent==="更換火花塞")&&query(n=>n.textContent==="保養包括哪些項目"),"TC plan");
 mw.location.hash="#services-sp-sc";mw.hashchange();
 ok(planner.get("ln-timing").children.some(n=>n.textContent.includes("64,000")),"linked plug interval");
 mw.location.hash="#maintenance-sc";mw.hashchange();
 ok(tree().some(n=>n.textContent==="更换火花塞")&&query(n=>n.textContent==="保养包含哪些项目"),"SC plan");
 ok(tree().every(n=>!String(n.textContent).includes("undefined")),"defined labels");
 planner.get("ln-langs").children[0].onclick();
 const hasText=s=>walk(query(n=>n.id==="mx-results")).some(n=>n.textContent.includes(s));
 for(const c of api.catalog)for(const langSuffix of ["","-tc","-sc"]){
  const detail=run("index.html","#services-"+c.key+langSuffix);
  ok(!walk(detail.get("ln-timing")).some(n=>n.href?.startsWith("#maintenance")),"no standalone interval link "+c.key+langSuffix);
 }
 const startPlan=(market,year,brand,model)=>{
  query(n=>n.textContent==="Reset").onclick();
  if(market!=="CA")choose("market",market);
  choose("year",year);choose("make",brand);choose("model",model);
 };
 startPlan("CA","2025","Toyota","Corolla");setOdo("7900");schedule();
 ok(hasText("General guidance")&&hasText("8,000 km")&&!query(n=>n.id==="mx-oil"),"Canadian visit is not automatically oil");
 startPlan("CA","2025","Honda","Civic");setOdo("24000");choose("roadYear","2025");choose("roadMonth","04");schedule();
 ok(hasText("Maintenance Minder")&&hasText("36 months")&&hasText("12 months")&&hasText("2028-04")&&!hasText("Mazda"),"time limits and no Mazda overlay");
 startPlan("CA","2025","Tesla","Model Y AWD");setOdo("9990");schedule();
 ok(hasText("Test brake fluid")&&hasText("10,000 km")&&!hasText("engine oil")&&!hasText("Intake valve"),"EV results");
 startPlan("US","2024","Toyota","Camry");choose("engine","3.5 L · 6 cyl");setOdo("58000","mi");schedule();
 ok(hasText("60,000 mi")&&hasText("5,000 mi")&&!hasText("60,000 km"),"USA V6 and miles");
 choose("engine","2.5 L · 4 cyl");schedule();
 ok(walk(query(n=>n.id==="mx-plug")).some(n=>n.textContent.includes("120,000 mi")),"I4 plug rule");
 startPlan("MX","2025","Ford","Ranger");setOdo("50900");schedule();
 ok(hasText("Intervals from your manual")&&!query(n=>n.id==="mx-oil"),"Mexico no assumed schedule");
 rejectInvalid(control("extraDistance"),7);rejectInvalid(control("extraMonths"),3);
 control("extraService").value="oil";control("extraDistance").value="8,000";control("extraDistance").oninput();control("extraMonths").value="6";
 query(n=>n.textContent==="Add interval").onclick();
 ok(hasText("Entered by you")&&hasText("48,000 km")&&hasText("56,000 km"),"manual recurring rule");
 query(n=>n.textContent==="Remove interval").onclick();
 ok(!hasText("56,000 km")&&!hasText("Entered by you"),"manual recurring rule removed");
 startPlan("CA","2025","Volkswagen","Golf GTI");setOdo("18000");schedule();
 ok(query(n=>String(n.href).startsWith("https://maintenance.vw.ca/"))&&!hasText("Mazda"),"brand owner portal");
 choose("market","US");ok(!control("year").value&&!control("make").value&&!control("model").value,"market resets dependent fields");
 return {checks,roundtrips:n,sample};
}
tests(files).then(({checks,roundtrips}) => console.log(checks+' checks passed, including '+roundtrips+' link round trips')).catch(error=>{console.error(error);process.exitCode=1});
