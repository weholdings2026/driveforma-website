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
  new Function('window','document','navigator',js)(window,doc,nav);
  return {get,window,nav,click:id=>{ok(!get(id).disabled,id+" disabled");return get(id).onclick()},sel:(id,v)=>{get(id).value=v;get(id).onchange()}};
 }
 ok(files["index.html"].includes('href="/lane/footer.css"')&&files["footer.css"].includes(".ln-fgrid"),"shared product footer");
 const footer=files["index.html"].split('<footer class="ln-footer" id="site-footer">')[1].split("</footer>")[0];
 const slots=["ln-fbrand","ln-explore","ln-sibling","ln-bottom"].map(n=>footer.indexOf('class="'+n+'"'));
 ok(slots.every((idx,i)=>idx>=0&&(!i||idx>slots[i-1])),"product, navigation, companion, legal");
 const home=run("index.html"),h=id=>home.get("ln-"+id);
 const active=()=>h("list").children.find(b=>b.attrs["aria-current"]==="true")?.value;
 const filter=q=>{h("search").value=q;h("search").oninput();return h("list").children.map(b=>b.value).join(",")};
 const apiNames=new Function(files["catalogue.js"]+";return new Map(catalog.map(s=>[s.key,s.names]))")();
 ok(!files["index.html"].includes("<select"),"readers use search instead of a dropdown");
 ok(!h("home").hidden&&h("client").hidden&&h("incomplete").hidden,"bare link opens landing");
 ok(h("tagline").textContent==="Car service, explained.","Lane footer tagline");
 const links=[...files["index.html"].matchAll(/<a [^>]*>([\s\S]*?)<\/a>/g)].map(m=>m[1]);
 ok(links.every(body=>!/[→↗]/.test(body)&&!/(?:Browse services<\/span>|driveforma\.ai)<svg/.test(body)),"no decorative link arrows");
 ok(h("demo").href==="#services"&&h("demo-art").innerHTML.includes("Front differential"),"opening example");
 for(let l=0;l<3;l++){
  h("langs").children[l].onclick();
  const cn=["Know what you’re","保養費，","保养费，"][l];
  ok(h("title-start").textContent.includes(cn),"localised headline");
  ok(h("try").textContent===["Browse services","查看保養項目","查看保养项目"][l]&&h("browse").textContent===h("try").textContent,"CTA");
  ok(!h("note").hidden&&!h("browse").hidden&&h("home-link").hidden,"footer on landing");
  for(const [i,code] of ["fd","cf","db"].entries()){
   home.window.location.hash=h("topic"+(i+1)).href;home.window.hashchange();
   ok(active()===code&&h("shell").className==="client lane-library","linked service");
   home.window.location.hash="";home.window.hashchange();
  }
  for(const name of [["Front differential","前差速器","前差速器"],["Cabin air filter","冷氣隔塵網","空调滤芯"],["Spark plug","火花塞","火花塞"]]){
   const sampleHash=h("demo").href;home.window.location.hash=sampleHash;home.window.hashchange();
   ok(!h("client").hidden&&h("home").hidden&&h("person").hidden&&h("foot").hidden,"example without customer");
   ok(h("art").innerHTML.includes(name[l])&&h("list").children.length===17&&!h("pager").hidden,"library opens at selected item");
   ok(h("guide").textContent===["Service library","保養項目一覽","保养项目一览"][l],"library labelled");
   home.window.location.hash="";home.window.hashchange();
   ok(!h("home").hidden&&h("client").hidden&&h("title-start").textContent.includes(cn),"return from sample");
   home.click("ln-demo-next");
  }
 }
 home.click("ln-demo-prev");ok(h("demo-title").textContent==="火花塞","carousel wraps");
 for(const hash of ["#sample","#sample-sp-tc","#sample-cf-sc","#services","#services-sc","#services-tc"]){
  home.window.location.hash=hash;home.window.hashchange();
  ok(h("shell").className==="client lane-library"&&h("person").hidden&&h("list").children.length===17,"compatible "+hash);
  const names=new Set();
  for(const option of h("list").children){
   option.onclick();
   ok(active()===option.value&&apiNames.get(option.value).some(n=>h("art").innerHTML.includes(n)),"selected library entry");
   for(const id of ["what","why","benefit","wait"])ok(h(id).textContent.length>=15,"service explanation "+id+" "+option.value);
   names.add(option.textContent);
  }
  ok(names.size===17,"unique library items");
 }
 home.window.location.hash="#services";home.window.hashchange();
 ok(filter("")==="bf,fb,rb,cf,co,fd,rd,db,bt,ef,lb,me,ma,sp,tb,tr,ti","component order");
 for(const [q,keys] of [["br","bf,fb,rb"],["BR f","bf,fb"],["br fr","fb"],["brake fl","bf"],["sp","sp"],["spark pl","sp"],["diff","fd,rd"],["rear   diff","rd"],["Diff re","rd"],["diff fluid","fd,rd"],["MAF","ma"],["ti re","tr,ti"],["tyre repai","tr"],["迫力","bf,fb,rb"],["煞車","bf,fb,rb"],["刹车","bf,fb,rb"],["火花塞","sp"],["差速器","fd,rd"],["unlikely",""]]){
  ok(filter(q)===keys,"search "+q+" returned "+filter(q));
 }
 ok(!h("empty").hidden,"no results");
 home.click("ln-clear");ok(h("list").children.length===17&&h("empty").hidden,"restore directory");
 filter("sp");h("search").onkeydown({key:"Enter",isComposing:true,preventDefault(){}});
 ok(h("art").innerHTML.includes("Front differential"),"ignore IME composition");
 h("search").onkeydown({key:"Enter",preventDefault(){}});
 ok(active()==="sp"&&h("art").innerHTML.includes("Spark plug"),"enter selects first result");
 h("langs").children[1].onclick();ok(active()==="sp"&&h("list").children[0].textContent==="火花塞","language keeps search and choice");
 h("search").onkeydown({key:"Escape",preventDefault(){}});
 ok(h("list").children.length===17,"escape clears search");
 for(const code of apiNames.keys()){
  home.window.location.hash="#services-"+code+"-sc";home.window.hashchange();
  ok(active()===code&&h("art").innerHTML.includes(apiNames.get(code)[2]),"public service deep link "+code);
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
 click("example");await click("copy");
 const live=nav.text.split('\n').pop();ok(live===guideURL+"#2E25M9FRK3","example "+live);
 const sample=nav.text;
 ok(!files["index.html"].includes("__WORKSPACE__")&&!files["index.html"].includes("advisor.js"),"public guide isolation");
 ok(files["advisor.html"].split("__WORKSPACE__").length===3,"private assets");
 ok(run("index.html","#2E25M9FRK3","/service").window.redirect===live,"legacy link");
 const c=run("index.html",live.slice(guideURL.length)),el=id=>c.get('ln-'+id);
 ok(!el("client").hidden&&el("person").textContent==="Your 2025 CX-90","vehicle");
 ok(el("art").innerHTML.includes("Front differential")&&el("services").children.length===3,"art");
 c.click("ln-next");ok(el("art").innerHTML.includes("Rear differential"),"next");
 el("langs").children[1].onclick();ok(el("art").innerHTML.includes("後差速器"),"TC");
 el("langs").children[2].onclick();ok(el("art").innerHTML.includes("后差速器"),"SC");
 c.click("ln-continue");ok(el("art").innerHTML.includes("空调滤芯"),"next3");
 c.window.location.hash="#2E25M9FRK";c.window.hashchange();ok(el("client").hidden&&!el("incomplete").hidden,"truncated");
 click("new");ok(g("name").value===""&&g("year").value===""&&!g("text").value&&g("copy").disabled,"reset");
 const boxes={};for(const group of g("choices").children)for(const label of group.children[1].children)boxes[label.children[0].value]=label.children[0];
 const check=id=>{boxes[id].checked=true;boxes[id].onchange()};
 check("db");check("bt");ok(!boxes.db.checked,"conflicting belts");
 g("name").value="Alan";g("name").oninput();sel("model","M5");sel("year","2023");check("cf");g("langs").children[1].onclick();await click("link");ok(nav.text===guideURL+"#2T23M5KT2",nav.text);await click("copy");ok(nav.text.startsWith("Alan")&&nav.text.endsWith("M5KT2"),"greeting");
 click("paste-open");click("two");click("import");ok(!g("review").hidden&&g("copy").disabled&&g("preview").href===live,"review first");
 sel("status","ready");await click("link");ok(nav.text===live,"first");
 g("rows").children.at(-1).onclick();ok(g("copy").disabled&&g("name").value==="Alex","batch");
 sel("status","waiting");ok(g("copy").disabled,"waiting");
 click("excerpt");click("import");ok(g("total").textContent==="3","excerpt");
 g("paste").value="front diff\nrear diff, cabin filter\nunmatched text";click("import");ok(g("total").textContent==="3"&&!g("matching").hidden,"list");
 sel("status","ready");nav.clipboard=null;await click("copy");ok(!g("fallback").hidden&&g("fallback").value.endsWith('XXFRK3'),"fallback");
 win.pagehide();ok(g("fallback").hidden&&!g("fallback").value&&!g("text").value,"tab clear");
 const api=new Function(files["catalogue.js"]+";return {decodeGuide,encodeGuide,models,catalog}")();
 let n=0;for(const lang of [0,1,2])for(const model of ["",...Object.keys(api.models)])for(const c of api.catalog)for(const reason of ["","i","t","k"]){
   const input={year:model?"2025":"",model,lang,items:new Map([[c.key,reason]])};
   const hash=api.encodeGuide(input);
   const output=api.decodeGuide(hash);
   ok(output&&output.lang===lang&&output.model===model&&output.year===input.year&&output.items.get(c.key)===reason,"roundtrip "+hash);
   ok(!api.decodeGuide(hash.slice(0,-1)),"reject truncated");n++;
   if(!model&&!reason){const test=run("index.html",hash);ok(test.get("ln-art").innerHTML.includes(c.names[lang]),"single art")}
 }
 for(const i of ["","#2E25M9ZZ1","#2E25M9FF2","#2E25M9FRK4","#2E25M9DT2","#1-en-fd","#2E25M9F~Alan","#2E25M9F1?name=X"])ok(!api.decodeGuide(i),"bad "+i);
 for(const page of ["index.html","advisor.html"]){
  const social=["https://www.instagram.com/drive.bydriveforma/","https://www.facebook.com/1527896543720871/"];
  const anchors=[...files[page].split('class="df-links">').pop().split('</nav>')[0].matchAll(/<a href="([^"]+)"([^>]+)>/g)];
  ok(anchors.length===2 && anchors.every(([tag,url,attrs],i)=>url===social[i] && attrs.includes('rel="noopener noreferrer"') && attrs.includes('target="_blank"')),"DriveForma social links and order");
  ok(!files[page].includes('>driveforma.ai<')&&/<a [^>]*href="https:\/\/driveforma\.ai\/"[^>]*><img src="\/brand-assets\/driveforma-wordmark-dark\.svg"/.test(files[page]),"DriveForma wordmark is the home link");
  ok(files[page].includes('href="/privacy.html#lane"'),"Lane privacy link");
  for(const m of files[page].matchAll(/(?:src|href)="([^"]+)"/g))ok(["https://driveforma.ai/","/lane","/privacy.html#lane","https://driveforma.ai/lane","#services","#services-fd","#services-cf","#services-db","/terms.html","/brand-assets/drive-product-dark.svg","/brand-assets/driveforma-wordmark-dark.svg"].includes(m[1])||social.includes(m[1])||m[1].startsWith("/lane/")&&!!files[m[1].slice(6).replace(/^__WORKSPACE__\//,"")],m[1]);
 }
 for(const f of Object.values(files))ok(!/fetch\(|localStorage|sessionStorage|\.cookie|indexedDB|XMLHttpRequest|WebSocket|setWidgetState|openai\.|SMZWS|Signature Mazda|Walter Lam|\.com\/service#|onrender\.com/.test(f),"unexpected content");
 return {checks,roundtrips:n,sample};
}
tests(files).then(({checks,roundtrips}) => console.log(checks+' checks passed, including '+roundtrips+' link round trips')).catch(error=>{console.error(error);process.exitCode=1});
