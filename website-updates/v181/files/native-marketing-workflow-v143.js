/* Native Marketing interactions, isolated website sample. No app or platform requests. */
(() => {
 'use strict';
 const root=document.querySelector('[data-native-workflow-v143]'); if(!root)return;
 const app=root.querySelector('[data-mwf-app]'),track=root.querySelector('[data-mwf-track]'),stage=root.querySelector('[data-mwf-stage]');
 const panels=[...root.querySelectorAll('[data-mwf-panel]')],tabs=[...root.querySelectorAll('[data-mwf-step]')];
 const dialog=document.getElementById('nwm143-guest-dialog');
 const guestListing=dialog.querySelector('[data-ng143]');
 const languagePicker=root.querySelector('[data-nwm-language]');
 const guestCaption=dialog.querySelector('[data-ng143-caption]');
 const guestLanguage=dialog.querySelector('[data-ng143-language]');
 const photos=[...dialog.querySelectorAll('[data-ng143-thumb]')].map(b=>({id:b.dataset.ng143Thumb,src:b.dataset.ng143Src,alt:b.dataset.ng143Alt}));
 const captions={
 en:'2026 Mercedes-Benz GLE 450 4MATIC\n\nSilver metallic. 8,420 km.\nMild hybrid with 4MATIC all-wheel drive and seating for five.\n\n$99,900 CAD\n+ $990 doc fee + $10 VSA fee + tax\n\nDriveForma Motors',
 'zh-Hant':'2026 Mercedes-Benz GLE 450 4MATIC\n\n銀色金屬漆。8,420 km。\n輕度混合動力、4MATIC 四輪驅動，五座配置。\n\n$99,900 CAD\n另加 $990 文件費、$10 VSA 費及稅項\n\nDriveForma Motors',
 'zh-Hans':'2026 Mercedes-Benz GLE 450 4MATIC\n\n银色金属漆。8,420 km。\n轻度混合动力、4MATIC 四轮驱动，五座配置。\n\n$99,900 CAD\n另加 $990 文件费、$10 VSA 费及税费\n\nDriveForma Motors',
 ko:'2026 Mercedes-Benz GLE 450 4MATIC\n\n실버 메탈릭. 8,420 km.\n마일드 하이브리드, 4MATIC 사륜구동, 5인승.\n\n$99,900 CAD\n서류 수수료 $990, VSA 수수료 $10 및 세금 별도\n\nDriveForma Motors'};
 const names={en:'English','zh-Hant':'繁體中文','zh-Hans':'简体中文',ko:'한국어'};
 let active=0,pinned=false,pinTop=0,travel=1800,manual=null,editing=false,configuring=false,lastViewportWidth=innerWidth;
 const languageCodes={en:'EN','zh-Hant':'繁體','zh-Hans':'简体',ko:'한국어'};
 let selected=new Set(photos.map(p=>p.id)),draft=new Set(selected),hero=photos[0].id,draftHero=hero,photoIndex=0,language='en',guestSession=null;
 let channel='Facebook Marketplace';const records=new Map(['Facebook Marketplace','Instagram','Threads'].map(n=>[n,{posted:false,url:n==='Facebook Marketplace'?'https://driveforma.ai/demo-listing':''}]));
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 const clamp=v=>Math.max(0,Math.min(1,v));const ease=v=>1-Math.pow(1-clamp(v),3);
 const feedback=(text,panel=active)=>{panels[panel]?.querySelectorAll('[data-nwm-feedback]').forEach(el=>el.textContent=text);};
 function caption(){
  for(const output of [root.querySelector('[data-nwm-caption]'),guestCaption]){
   output.textContent=captions[language];
   output.lang=language;
  }
  root.querySelectorAll('[data-nwm-language-name]').forEach(el=>el.textContent=names[language]);
  guestLanguage.querySelector('span').textContent=languageCodes[language];
  guestLanguage.setAttribute('aria-label','Caption language: '+names[language]);
 }
 function prepareCaption(){
  language=languagePicker.value;
  caption();
  feedback(names[language]+' sample caption prepared.');
 }
 function visiblePhotos(){const items=photos.filter(p=>selected.has(p.id));return [...items.filter(p=>p.id===hero),...items.filter(p=>p.id!==hero)];}
 function showPhoto(id){const p=photos.find(p=>p.id===id)||photos[0],img=root.querySelector('[data-nwm-main]');img.src=p.src;img.alt=p.alt;root.querySelectorAll('[data-nwm-photo]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.nwmPhoto===p.id)));}
 function syncPhotos(){root.querySelector('[data-nwm-selection-count]').textContent=draft.size+' selected';root.querySelectorAll('[data-nwm-hero]').forEach(b=>{const on=b.dataset.nwmHero===draftHero;b.setAttribute('aria-pressed',String(on));b.textContent=on?'Hero photo':'Make hero';});root.querySelector('[data-nwm-save-photos]').disabled=!draft.size;root.querySelector('[data-mwf-photo-count]').textContent=selected.size+' photos selected';root.querySelector('[data-nwm-assets-count]').textContent=selected.size;root.querySelector('.nwm143-strip').style.setProperty('--nwm-count',selected.size);root.querySelectorAll('[data-nwm-photo]').forEach(b=>b.hidden=!selected.has(b.dataset.nwmPhoto));}
 function guestPhoto(index){const list=visiblePhotos();photoIndex=(index+list.length)%list.length;const p=list[photoIndex],img=dialog.querySelector('[data-ng143-image]');img.src=p.src;img.alt=p.alt;dialog.querySelector('[data-ng143-current]').textContent=photoIndex+1;dialog.querySelector('[data-ng143-total]').textContent=list.length;dialog.querySelectorAll('[data-ng143-thumb]').forEach(b=>{b.hidden=!selected.has(b.dataset.ng143Thumb);b.style.order=list.findIndex(p=>p.id===b.dataset.ng143Thumb);b.classList.toggle('is-active',b.dataset.ng143Thumb===p.id);b.setAttribute('aria-pressed',String(b.dataset.ng143Thumb===p.id));});}
 function setStep(index){const next=Math.max(0,Math.min(3,index));active=next;tabs.forEach((b,i)=>{b.setAttribute('aria-selected',String(i===next));b.tabIndex=i===next?0:-1;});panels.forEach((p,i)=>{p.hidden=i!==next;p.inert=i!==next;});app.dataset.step=next;root.dataset.workflowStepV57=next;}
 function configure(){
  if(configuring||guestSession)return;
  configuring=true;
  const nav=document.querySelector('.site-navigation-v31');
  pinTop=(nav?nav.getBoundingClientRect().height:76)+8;
  root.style.setProperty('--mwf-nav',pinTop+'px');
  if(reduced.matches||document.body.classList.contains('motion-off')||innerWidth<=900){
   pinned=false;
   root.classList.remove('is-pinned','is-measuring');
   root.classList.add('is-flow');
   root.dataset.workflowMotionV57='flow';
   root.querySelector('[data-mwf-scroll-hint]').textContent='Choose a step above to explore the workflow.';
   manual=null;
   configuring=false;
   return;
  }
  root.classList.remove('is-pinned');
  root.classList.add('is-measuring');
  const available=innerHeight-pinTop-12;
  root.style.setProperty('--mwf-frame','640px');
  const chrome=stage.offsetHeight-app.offsetHeight;
  const frame=Math.min(640,Math.floor(available-chrome-2));
  root.style.setProperty('--mwf-frame',Math.max(520,frame)+'px');
  const stageHeight=stage.offsetHeight;
  pinned=!reduced.matches&&!document.body.classList.contains('motion-off')&&innerWidth>900&&frame>=520&&stageHeight<=available;
  root.classList.remove('is-measuring');
  root.classList.toggle('is-pinned',pinned);
  root.classList.toggle('is-flow',!pinned);
  travel=Math.max(1600,Math.min(2800,innerHeight*2.8));
  root.style.setProperty('--mwf-stage',stageHeight+'px');
  root.style.setProperty('--mwf-travel',travel+'px');
  root.dataset.workflowMotionV57=pinned?'scroll':'flow';
  root.querySelector('[data-mwf-scroll-hint]').textContent=pinned?'Scroll through the steps, or choose one above.':'Choose a step above to explore the workflow.';
  configuring=false;
 }
 function update(){if(guestSession)return;const top=track.getBoundingClientRect().top;const progress=pinned?clamp((pinTop-top)/travel):active/3;if(manual&&Math.abs(scrollY-manual.target)<7)manual=null;if(pinned){const next=manual?manual.index:editing?active:Math.min(3,Math.floor(progress*4));if(next!==active)setStep(next);}root.style.setProperty('--mwf-progress',progress);const entry=reduced.matches||app.contains(document.activeElement)?1:ease((innerHeight*.96-top)/Math.min(240,innerHeight*.3));root.style.setProperty('--mwf-entry-opacity',entry);root.style.setProperty('--mwf-entry-lift',(1-entry)*28+'px');}
 function goTo(index){setStep(index);tabs[index].focus({preventScroll:true});configure();if(pinned){const phases=[.025,.325,.575,.875];const target=scrollY+track.getBoundingClientRect().top-pinTop+travel*phases[index];manual={index,target};scrollTo({top:target,behavior:reduced.matches?'instant':'smooth'});}else{stage.scrollIntoView({block:'start',behavior:'instant'});}update();}
 tabs.forEach((b,i)=>{b.addEventListener('click',()=>goTo(i));b.addEventListener('keydown',e=>{let n=i;if(e.key==='ArrowRight')n=(i+1)%4;else if(e.key==='ArrowLeft')n=(i+3)%4;else if(e.key==='Home')n=0;else if(e.key==='End')n=3;else return;e.preventDefault();goTo(n);});});
 root.querySelectorAll('[data-mwf-next]').forEach(b=>b.addEventListener('click',()=>goTo(+b.dataset.mwfNext)));
 root.querySelectorAll('[data-nwm-photo]').forEach(b=>b.addEventListener('click',()=>showPhoto(b.dataset.nwmPhoto)));
 root.querySelectorAll('[data-nwm-select]').forEach(input=>input.addEventListener('change',()=>{const id=input.dataset.nwmSelect;input.checked?draft.add(id):draft.delete(id);if(!draft.has(draftHero))draftHero=photos.find(p=>draft.has(p.id))?.id||hero;syncPhotos();root.querySelector('[data-nwm-photo-status]').textContent=draft.size?'Selection changed. Save when ready.':'Choose at least one photo.';}));
 root.querySelectorAll('[data-nwm-hero]').forEach(b=>b.addEventListener('click',()=>{draftHero=b.dataset.nwmHero;draft.add(draftHero);root.querySelector('[data-nwm-select="'+draftHero+'"]').checked=true;syncPhotos();root.querySelector('[data-nwm-photo-status]').textContent='Hero photo changed. Save when ready.';}));
 root.querySelector('[data-nwm-save-photos]').addEventListener('click',()=>{if(!draft.size)return;selected=new Set(draft);hero=draftHero;syncPhotos();showPhoto(hero);root.querySelector('[data-nwm-photo-status]').textContent=selected.size+' photos saved in this example.';});
 languagePicker.addEventListener('change',prepareCaption);
 root.querySelector('[data-nwm-regenerate]').addEventListener('click',prepareCaption);
 root.querySelectorAll('[data-nwm-copy]').forEach(b=>b.addEventListener('click',async()=>{const text=b.dataset.nwmCopy==='title'?'2026 Mercedes-Benz GLE 450 4MATIC':captions[language];try{await navigator.clipboard.writeText(text);feedback('Copied '+(b.dataset.nwmCopy==='title'?'title':'caption')+'.',1);}catch{feedback('Select the prepared text and copy it with your device controls.',1);}}));
 function openGuest(opener){
  if(guestSession)return;
  guestSession={opener,x:scrollX,y:scrollY,width:innerWidth,height:innerHeight};
  scrollTo({left:guestSession.x,top:guestSession.y,behavior:'instant'});
  document.documentElement.classList.add('nwm143-guest-open');
  guestPhoto(0);
  dialog.showModal();
  guestListing.scrollTop=0;
  scrollTo({left:guestSession.x,top:guestSession.y,behavior:'instant'});
 }
 function restoreWorkflow(){
  const session=guestSession;
  if(!session)return;
  guestSession=null;
  document.documentElement.classList.remove('nwm143-guest-open');
  if(innerWidth!==session.width||innerHeight!==session.height)configure();
  scrollTo({left:session.x,top:session.y,behavior:'instant'});
  session.opener.focus({preventScroll:true});
  update();
 }
 function blockBackdropScroll(event){
  if(!guestListing.contains(event.target))event.preventDefault();
 }
 root.querySelectorAll('[data-nwm-open-guest]').forEach(button=>{
  button.addEventListener('click',()=>openGuest(button));
 });
 dialog.querySelector('[data-nwm-close-guest]').addEventListener('click',()=>dialog.close());
 dialog.addEventListener('close',restoreWorkflow);
 dialog.addEventListener('click',event=>{
  if(event.target!==dialog)return;
  const bounds=dialog.getBoundingClientRect();
  if(event.clientX<bounds.left||event.clientX>bounds.right||event.clientY<bounds.top||event.clientY>bounds.bottom)dialog.close();
 });
 dialog.addEventListener('wheel',blockBackdropScroll,{passive:false});
 dialog.addEventListener('touchmove',blockBackdropScroll,{passive:false});
 dialog.querySelectorAll('[data-ng143-thumb]').forEach(b=>b.addEventListener('click',()=>guestPhoto(visiblePhotos().findIndex(p=>p.id===b.dataset.ng143Thumb))));dialog.querySelector('[data-ng143-prev]').addEventListener('click',()=>guestPhoto(photoIndex-1));dialog.querySelector('[data-ng143-next]').addEventListener('click',()=>guestPhoto(photoIndex+1));
 function syncChannel(){const record=records.get(channel);root.querySelector('[data-nwm-channel-name]').textContent=channel;root.querySelector('[data-nwm-post-status]').textContent=record.posted?'Posted':'Not posted';root.querySelector('[data-nwm-mark-posted]').textContent='Mark posted';root.querySelector('[data-nwm-post-url]').value=record.url;root.querySelectorAll('[data-nwm-channel]').forEach(b=>{const on=b.dataset.nwmChannel===channel;b.setAttribute('aria-selected',String(on));b.tabIndex=on?0:-1;});}
 const channelTabs=[...root.querySelectorAll('[data-nwm-channel]')];channelTabs.forEach((b,i)=>{b.addEventListener('click',()=>{channel=b.dataset.nwmChannel;syncChannel();});b.addEventListener('keydown',e=>{let next=i;if(e.key==='ArrowRight')next=(i+1)%channelTabs.length;else if(e.key==='ArrowLeft')next=(i+channelTabs.length-1)%channelTabs.length;else return;e.preventDefault();channelTabs[next].click();channelTabs[next].focus();});});
 root.querySelector('[data-nwm-mark-posted]').addEventListener('click',()=>{const r=records.get(channel);r.posted=true;syncChannel();feedback('Sample '+channel+' record updated. No post was published.');});
 root.querySelector('[data-nwm-save-url]').addEventListener('click',()=>{const input=root.querySelector('[data-nwm-post-url]');if(!input.checkValidity()||(input.value&&!/^https?:\/\//i.test(input.value))){feedback('Use a complete http or https post URL.');return;}records.get(channel).url=input.value;feedback('Sample post URL saved in this preview.');});
 root.querySelector('[data-nwm-channel-open]').addEventListener('click',()=>feedback('In the app, Open goes to the '+channel+' destination. This sample keeps you here.'));
 root.querySelector('[data-nwm-fill]').addEventListener('click',()=>feedback('This demo shows optional Facebook Marketplace form fill using DRIVE Auto Sync in desktop Chrome. In the app, you review the form and publish on Facebook.'));
 root.addEventListener('focusin',e=>{editing=!!e.target.closest('input,select,textarea');});root.addEventListener('focusout',()=>{editing=false;});
 let scheduled=false;
 addEventListener('scroll',()=>{
  if(guestSession){
   const {x,y}=guestSession;
   if(scrollX!==x||scrollY!==y)scrollTo({left:x,top:y,behavior:'instant'});
   return;
  }
  if(scheduled)return;
  scheduled=true;
  requestAnimationFrame(()=>{scheduled=false;update();});
 },{passive:true});
 addEventListener('resize',()=>{const width=innerWidth,changed=width!==lastViewportWidth;lastViewportWidth=width;if(changed||width>900)configure();update();},{passive:true});
 addEventListener('wheel',()=>{if(!guestSession)manual=null;},{passive:true});
 addEventListener('touchstart',()=>{if(!guestSession)manual=null;},{passive:true});
 reduced.addEventListener('change',()=>{configure();update();});
 document.fonts?.ready.then(()=>{configure();update();});setStep(0);syncPhotos();caption();configure();update();root.dataset.nativeWorkflowReady='true';
})();
