// Run against an isolated static copy, with the production public vehicle catalogue.
// No customer links, personal data, VIN submissions or live form actions.
const {chromium,webkit}=require("playwright");
const fs=require("node:fs"),assert=require("node:assert/strict");
const base="http://127.0.0.1:8040/lane/";
let stage="init";
async function test(browserType){
 const browser=await browserType.launch();
 const name=browserType.name(),errors=[];
 try{
  const page=await browser.newPage({viewport:{width:390,height:844},hasTouch:true});
  page.setDefaultTimeout(8500);
  page.on("pageerror",e=>errors.push(e.message));
  const select=(key,value)=>page.locator('select[name="'+key+'"]').selectOption(value);
  const panel=page.locator("#mx-results");
  const widths=[[390,844],[844,390],[360,800],[800,360],[820,1180],[1180,820],[1368,900],[1440,900]];
  for(const locale of ["","-tc","-sc","-ko"]){
   stage=name+" "+locale+" loading";
   await page.goto("about:blank");
   await page.goto(base+"#maintenance"+locale);
   stage=name+" "+locale+" Ferrari preview";
   await page.setViewportSize({width:360,height:800});
   await select("make","Ferrari");
   await select("year","2020");
   await select("model","F8 Tributo");
   const preview=panel.locator(".mx-intervals");
   await preview.waitFor();
   const summary=await preview.innerText();
   assert(summary.includes("20,000 km")&&summary.includes("12")&&summary.includes("24"),summary);
   assert(await preview.evaluate(n=>n.scrollWidth<=n.clientWidth+2&&document.documentElement.scrollWidth<=innerWidth+2));
   if(!locale)await preview.screenshot({path:"output/"+name+"-ferrari.png"});
   await select("year","2017");await select("make","Ferrari");await select("model","488 GTB");
   const toggle=page.locator("input[name=predictive]");
   assert.equal(await preview.locator(".mx-cadence").count(),1);
   await toggle.check();
   assert.equal(await preview.locator(".mx-cadence").count(),2);
   await page.locator('.mx-fields input[type=text]:not([name=vin])').fill("18000");
   await page.locator("button.mx-run").click();
   assert((await panel.locator("#mx-oil").innerText()).includes("20,000 km"));
   await page.locator(".mx-clear").click();
   assert.equal(await panel.locator(".mx-intervals").count(),0);
   stage=name+" "+locale+" Forester";
   await select("year","2026");
   await select("make","Subaru");
   await select("model","Forester AWD");
   await page.locator('.mx-fields input[type=text]:not([name=vin])').fill("49000");
   await page.locator("button.mx-run").click();
   const timeline=page.locator("#mx-service-milestones");
   await timeline.waitFor();
   stage=name+" "+locale+" Forester intervals";
   const text=await timeline.innerText();
   assert(text.includes("50,000 km")&&text.includes("40,000 km"),text);
   assert((await panel.locator("#mx-brakeFluid").innerText()).includes("50,000 km"));
   assert((await panel.locator("#mx-rotate").innerText()).includes("10,000 km"));
   if(!locale)assert(text.includes("Replace brake fluid")&&text.includes("Replace engine air filter"));
   for(const [width,height] of widths){
    stage=name+" "+locale+" width "+width;
    await page.setViewportSize({width,height});
    await page.evaluate(()=>document.fonts.ready);
    await timeline.scrollIntoViewIfNeeded();
    const clipped=await page.evaluate(()=>[document.documentElement,...document.querySelectorAll(".mx-visit,.mx-visit-head,.mx-visit>div,.mx-line,.mx-side,.mx-run,.mx-results,.mx-layout")].filter(n=>n.clientWidth&&n.scrollWidth>n.clientWidth+2).map(n=>n.className||n.tagName));
    assert.deepEqual(clipped,[]);
    if((width===390||width===1440)&&(!locale||locale==="-ko"))await timeline.screenshot({path:"output/"+name+locale+"-"+width+".png"});
   }
   stage=name+" "+locale+" enlarged text";
   await page.setViewportSize({width:390,height:844});
   await page.addStyleTag({content:".mx-visit, .mx-visit-head, .mx-visit-head * {font-size: 20px !important}"});
   assert(await timeline.evaluate(n=>n.scrollWidth<=n.clientWidth+2));
   stage=name+" "+locale+" source";
   assert(await panel.getByRole("link").evaluateAll(nodes=>nodes.some(x=>x.href.includes("2026-subaru-warranty"))));
  }
  stage=name+" Automatic gearbox detail";
  await page.goto("about:blank");await page.goto(base+"#maintenance");
  await select("year","2011");await select("make","Mitsubishi");await select("model","Lancer");
  assert.equal(await page.locator('select[name=engine]').inputValue(),"2.0 L · 4 cyl");await select("gear","auto");
  await select("gearbox","AV");
  assert((await panel.locator(".mx-intervals").innerText()).includes("8,000 km"));
  await select("gearbox","AS6");
  assert(!(await panel.locator(".mx-intervals").innerText()).includes("8,000 km"));
  stage=name+" 2025 Forester";
  await page.goto("about:blank");await page.goto(base+"#maintenance");
  await select("year","2025");await select("make","Subaru");await select("model","Forester AWD");
  await page.getByPlaceholder("Enter km").fill("49000");
  await page.locator("button.mx-run").click();
  await page.locator("#mx-service-milestones").waitFor();
  assert((await panel.locator("#mx-brakeFluid").innerText()).includes("60,000 km"));
  assert((await panel.locator("#mx-rotate").innerText()).includes("20,000 km"));
  assert(await panel.getByRole("link").evaluateAll(nodes=>nodes.some(x=>x.href.includes("2025-subaru-warranty"))));
  stage=name+" 2027 Mazda CX-70 plug-in";
  await page.goto("about:blank");await page.goto(base+"#maintenance");
  await select("year","2027");await select("make","Mazda");await select("model","CX-70");await select("trim","GS SC");
  await page.getByPlaceholder("Enter km").fill("47000");
  await page.locator("button.mx-run").click();
  await page.locator("#mx-service-milestones").waitFor();
  assert((await panel.locator("#mx-plug").innerText()).includes("120,000 km"));
  assert((await panel.locator("#mx-cabin").innerText()).includes("48,000 km"));
  assert(await panel.getByRole("link").evaluateAll(nodes=>nodes.some(x=>x.href.includes("91521756"))));
  stage=name+" navigation";
  await page.goto("about:blank");
  await page.goto(base+"#maintenance");
  await select("year","2026");await select("make","Subaru");await select("model","Forester AWD");
  await page.getByPlaceholder("Enter km").fill("49000");
  await page.locator("button.mx-run").click();
  await page.locator("#mx-service-milestones").waitFor();
  await page.getByRole("button",{name:"Reset",exact:true}).click();
  assert.equal(await page.locator("#mx-service-milestones").count(),0);
  await select("market","US");
  assert(await page.getByPlaceholder("Enter mi").isVisible());
  await select("year","2017");await select("make","Ferrari");await select("model","488 GTB");
  assert((await panel.locator(".mx-intervals").innerText()).includes("12,500 mi"));
  assert(!(await page.locator("input[name=predictive]").isChecked()));
  await select("market","MX");
  assert(await page.getByPlaceholder("Enter km").isVisible());
  await select("year","2026");await select("make","Ferrari");await select("model","Amalfi");
  assert((await panel.locator(".mx-intervals").innerText()).includes("20,000 km"));
  await page.locator("#ln-plan-link").waitFor({state:"attached"});
  assert.deepEqual(errors,[]);
  console.log(name,"32 layout checks and interval, source, reset and unit checks passed");
 }finally{await browser.close()}
}
(async()=>{for(const browserType of [chromium,webkit])await test(browserType)})().catch(error=>{
 console.error(stage,error);
 if(process.env.GITHUB_OUTPUT)fs.appendFileSync(process.env.GITHUB_OUTPUT,"stage="+stage+" "+String(error.message).replace(/[^A-Za-z0-9 .+-]/g," ").slice(0,96)+"\n");
 process.exitCode=1
});
