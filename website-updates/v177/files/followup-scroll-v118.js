(() => {
 'use strict';
 const host=document.querySelector('.followup-journey-v71');
 if(!host)return;
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 const printing=matchMedia('print');
 const header=document.querySelector('.site-navigation-v31');
 const stories=[];
 const clamp=value=>Math.max(0,Math.min(1,value));
 const enabled=()=>!reduced.matches&&!printing.matches&&!document.body.classList.contains('motion-off');
 const editing=element=>Boolean(element?.matches('input,select,textarea,[contenteditable="true"]'));
 let pending=false,needsLayout=true,lastViewportWidth=innerWidth;

 function schedule(){if(!pending){pending=true;requestAnimationFrame(updateStories);}}
 function layout(){needsLayout=true;schedule();}
 function createStory({track,pin,frame,minimum,maximum,controls,getIndex,setIndex,interactionRoot,hint,footerHost}){
  track.classList.add('followup-scroll-track-v118');
  track.classList.remove('is-static-v94');
  const footer=document.createElement('div');footer.className='followup-scroll-footer-v119';
  const caption=hint||document.createElement('p');caption.classList.add('followup-scroll-caption-v119');
  const counter=document.createElement('span');counter.className='followup-scroll-position-v119';counter.setAttribute('aria-hidden','true');
  caption.textContent='Scroll to explore, or choose a moment.';counter.textContent=`${getIndex()+1} / 3`;
  const progress=track.querySelector('.followup-plan-progress-v94')||document.createElement('div');
  progress.classList.add('followup-scroll-progress-v119');progress.setAttribute('aria-hidden','true');
  if(!progress.firstElementChild)progress.append(document.createElement('span'));
  footer.append(caption,counter,progress);(footerHost||pin).append(footer);
  const story={track,pin,frame,minimum,maximum,controls,getIndex,setIndex,interactionRoot,hint:caption,counter,pinned:false,pinTop:88,travel:0,manual:null,hold:false};
  story.configure=()=>{
   story.pinTop=Math.ceil((header?.getBoundingClientRect().height||72)+8);
   track.style.setProperty('--followup-pin-top-v118',`${story.pinTop}px`);
   story.pinned=false;
   if(enabled()&&innerWidth>=1000&&Boolean(window.CSS&&CSS.supports('position','sticky'))){
    const available=Math.max(0,innerHeight-story.pinTop-12);
    track.classList.remove('followup-scroll-pinned-v118');
    track.classList.add('followup-scroll-fit-v118');
    track.style.setProperty('--followup-frame-height-v118','500px');
    const outside=Math.max(0,pin.offsetHeight-frame.offsetHeight);
    const height=Math.floor(Math.min(maximum,available-outside));
    track.style.setProperty('--followup-frame-height-v118',`${Math.max(minimum,height)}px`);
    const pinHeight=pin.offsetHeight;
    story.pinned=height>=minimum&&pinHeight<=available+1;
    story.travel=Math.round(Math.max(1200,Math.min(2200,innerHeight*2)));
    track.style.setProperty('--followup-pin-height-v118',`${pinHeight}px`);
    track.style.setProperty('--followup-travel-v118',`${story.travel}px`);
    track.classList.remove('followup-scroll-fit-v118');
    track.classList.toggle('followup-scroll-pinned-v118',story.pinned);
   }else track.classList.remove('followup-scroll-pinned-v118','followup-scroll-fit-v118');
   track.dataset.followupScrollMode=story.pinned?'scroll':'flow';
   track.dataset.followupStep=String(getIndex()+1);
   if(!story.pinned)track.style.setProperty('--plan-progress-v94',String((getIndex()+1)/3));
   caption.textContent=story.pinned?'Scroll to explore, or choose a moment.':'Choose a moment above to explore.';
   counter.textContent=`${getIndex()+1} / 3`;
   story.manual=null;
  };
  story.select=index=>{
   if(index!==getIndex())setIndex(index);
   track.dataset.followupStep=String(index+1);
   counter.textContent=`${index+1} / 3`;
  };
  story.goTo=index=>{
   story.select(index);
   track.style.setProperty('--plan-progress-v94',String((index+1)/3));
   story.hold=false;
   if(needsLayout){stories.forEach(item=>item.configure());needsLayout=false;}
   if(story.pinned){
    const phases=[.03,.40,.77];
    const target=scrollY+track.getBoundingClientRect().top-story.pinTop+story.travel*phases[index];
    story.manual={target,index};
    window.scrollTo({top:target,behavior:enabled()?'smooth':'instant'});
   }
   schedule();
  };
  controls.forEach((button,index)=>{
   button.addEventListener('click',()=>story.goTo(index));
   button.addEventListener('keydown',event=>{
    if(!['ArrowRight','ArrowLeft','ArrowDown','ArrowUp','Home','End'].includes(event.key))return;
    event.preventDefault();
    const forward=event.key==='ArrowRight'||event.key==='ArrowDown';
    const next=event.key==='Home'?0:event.key==='End'?2:(index+(forward?1:-1)+3)%3;
    story.goTo(next);controls[next].focus({preventScroll:true});
   });
  });
  interactionRoot.addEventListener('focusin',()=>{story.hold=true;});
  interactionRoot.addEventListener('focusout',event=>{
   if(!interactionRoot.contains(event.relatedTarget)){story.hold=false;schedule();}
  });
  stories.push(story);
  layout();
  return story;
 }
 function updateStories(){
  pending=false;
  if(needsLayout){stories.forEach(story=>story.configure());needsLayout=false;}
  stories.forEach(story=>{
   if(!story.pinned)return;
   if(story.manual){
    if(Math.abs(scrollY-story.manual.target)<=6)story.manual=null;
    else return;
   }
   const focused=document.activeElement;
   if(story.hold||story.interactionRoot.contains(focused)&&editing(focused))return;
   const progress=clamp((story.pinTop-story.track.getBoundingClientRect().top)/Math.max(1,story.travel));
   story.track.style.setProperty('--plan-progress-v94',String(progress));
   story.select(Math.min(2,Math.floor(progress*3)));
  });
 }
 const releaseHolds=()=>stories.forEach(story=>{story.manual=null;story.hold=false;});
 addEventListener('scroll',schedule,{passive:true});
 addEventListener('resize',()=>{
  const width=innerWidth,changed=width!==lastViewportWidth;
  lastViewportWidth=width;
  if(changed||width>=1000)layout();else schedule();
 });
 addEventListener('pageshow',layout);addEventListener('load',layout,{once:true});
 addEventListener('wheel',releaseHolds,{passive:true});addEventListener('touchstart',releaseHolds,{passive:true});
 addEventListener('pointerdown',event=>stories.forEach(story=>{if(!story.interactionRoot.contains(event.target)){story.manual=null;story.hold=false;}}),{passive:true});
 addEventListener('keydown',event=>{
  if(['PageDown','PageUp','Home','End','ArrowDown','ArrowUp',' '].includes(event.key)&&!editing(event.target)&&!event.target.closest('[data-followup-stage-v71],[data-plan-step]'))releaseHolds();
 });
 reduced.addEventListener('change',layout);printing.addEventListener('change',layout);
 addEventListener('beforeprint',()=>{needsLayout=true;updateStories();});addEventListener('afterprint',layout);
 let lastEnabled=enabled();
 new MutationObserver(()=>{const active=enabled();if(active!==lastEnabled){lastEnabled=active;layout();}}).observe(document.body,{attributes:true,attributeFilter:['class']});
 if('ResizeObserver' in window){
  const widths=new WeakMap();let lastHeader=0;
  const observer=new ResizeObserver(()=>{
   let changed=false;
   stories.forEach(story=>{const width=story.track.getBoundingClientRect().width;if(Math.abs(width-(widths.get(story.track)||0))>.5){widths.set(story.track,width);changed=true;}});
   const nav=header?.getBoundingClientRect().height||0;if(Math.abs(nav-lastHeader)>.5){lastHeader=nav;changed=true;}
   if(changed)layout();
  });
  if(header)observer.observe(header);
  addEventListener('load',()=>stories.forEach(story=>observer.observe(story.track)),{once:true});
 }
 document.fonts?.ready.then(layout);
 const stages={
  enquiry:{
   context:'“Hi, I’m interested in the silver Lexus RX 350h. Is there a good time to come and see it?”',
   next:'Arrange a closer look.',timing:'Today · Follow up on the enquiry',heading:'Make a good introduction.',
   friendly:'Hi Alex, this is John from DriveForma Motors. Thanks for your interest in the silver Lexus RX 350h. I’d be happy to show you around it and answer your questions. Is there a time that works well for you to visit?',
   concise:'Hi Alex, John here from DriveForma Motors. Thank you for your interest in the silver Lexus RX 350h. I’m happy to answer your questions or arrange a viewing at a convenient time.'
  },
  visit:{
   context:'You explored the RX 350h together. Alex would like to compare the payment options before deciding.',
   next:'Pick up the questions.',timing:'Tomorrow · Check in after the visit',heading:'Continue where you left off.',
   friendly:'Hi Alex, it was lovely meeting you and showing you the RX 350h. I hope the visit helped you get a feel for it. If any questions came up about the options we discussed, I’m here to help.',
   concise:'Hi Alex, thank you for visiting. I’m following up on the RX 350h and the payment options we discussed. I’m happy to help with any questions.'
  },
  delivery:{
   context:'Alex has collected the RX 350h. A short check-in can help with the features they are getting to know.',
   next:'Check in after delivery.',timing:'This week · A personal check-in',heading:'Be there after the handover.',
   friendly:'Hi Alex, I hope you’re enjoying your RX 350h and settling in nicely. If you’d like a hand with any of the features, just let me know. It was a pleasure helping you find your next car.',
   concise:'Hi Alex, I hope you’re enjoying your RX 350h. If you have any questions about its features or need a hand getting set up, I’m happy to help.'
  }
 };
 const messages={
  'zh-Hant':{
   enquiry:{friendly:'Alex 您好，我是 DriveForma Motors 的 John。謝謝您對銀色 Lexus RX 350h 的關注。我很樂意帶您看車，並回答您的問題。您甚麼時候方便到店看看呢？',concise:'Alex 您好，我是 DriveForma Motors 的 John。謝謝您對銀色 Lexus RX 350h 的關注。如有問題或想安排看車，我很樂意協助。'},
   visit:{friendly:'Alex 您好，很高興今天和您一起了解這輛 RX 350h，希望這次看車讓您更有感覺。如果對我們聊過的付款方案或其他細節還有疑問，隨時找我就好。',concise:'Alex 您好，謝謝您到店看車。關於 RX 350h 及我們聊過的付款方案，如有任何問題，我很樂意協助。'},
   delivery:{friendly:'Alex 您好，希望您正享受 RX 350h 帶來的駕駛樂趣，也逐漸熟悉新車。如果有任何功能想再了解，隨時告訴我。很高興能幫您找到下一輛車。',concise:'Alex 您好，希望您喜歡您的 RX 350h。如對車輛功能或設定有任何問題，我很樂意協助。'}
  },
  'zh-Hans':{
   enquiry:{friendly:'Alex 您好，我是 DriveForma Motors 的 John。谢谢您对银色 Lexus RX 350h 的关注。我很乐意带您看车，并回答您的问题。您什么时候方便到店看看呢？',concise:'Alex 您好，我是 DriveForma Motors 的 John。谢谢您对银色 Lexus RX 350h 的关注。如有问题或想安排看车，我很乐意协助。'},
   visit:{friendly:'Alex 您好，很高兴今天和您一起了解这辆 RX 350h，希望这次看车让您更有感觉。如果对我们聊过的付款方案或其他细节还有疑问，随时找我就好。',concise:'Alex 您好，谢谢您到店看车。关于 RX 350h 及我们聊过的付款方案，如有任何问题，我很乐意协助。'},
   delivery:{friendly:'Alex 您好，希望您正享受 RX 350h 带来的驾驶乐趣，也逐渐熟悉新车。如果有任何功能想再了解，随时告诉我。很高兴能帮您找到下一辆车。',concise:'Alex 您好，希望您喜欢您的 RX 350h。如对车辆功能或设置有任何问题，我很乐意协助。'}
  },
  ko:{
   enquiry:{friendly:'Alex님, 안녕하세요. DriveForma Motors의 John입니다. 실버 Lexus RX 350h에 관심을 가져 주셔서 감사합니다. 편하게 차량을 둘러보실 수 있도록 안내하고 궁금한 점도 도와드리겠습니다. 방문하시기 편한 시간이 있으실까요?',concise:'Alex님, 안녕하세요. DriveForma Motors의 John입니다. 실버 Lexus RX 350h에 관심을 가져 주셔서 감사합니다. 문의 사항이나 방문 일정이 있으시면 편하게 말씀해 주세요.'},
   visit:{friendly:'Alex님, 만나 뵙고 RX 350h를 소개해 드릴 수 있어 반가웠습니다. 방문이 차량을 알아보시는 데 도움이 되었기를 바랍니다. 함께 이야기한 결제 조건이나 다른 궁금한 점이 생기시면 언제든 말씀해 주세요.',concise:'Alex님, 방문해 주셔서 감사합니다. RX 350h와 상담하신 결제 조건에 대해 궁금한 점이 있으시면 도와드리겠습니다.'},
   delivery:{friendly:'Alex님, 새 RX 350h와 즐거운 시간 보내고 계신가요? 차량에 익숙해지시면서 궁금한 기능이 있으면 언제든 말씀해 주세요. 다음 차량을 찾으시는 데 도움을 드릴 수 있어 기뻤습니다.',concise:'Alex님, RX 350h와 즐거운 시간 보내시기 바랍니다. 차량 기능이나 설정에 궁금한 점이 있으시면 도와드리겠습니다.'}
  }
 };
 const $=selector=>host.querySelector(selector);
 const language=$('#followup-language-v71'),tone=$('#followup-tone-v71'),message=$('#followup-message-v71');
 const feedback=$('#followup-feedback-v71'),send=$('#followup-send-v94'),saveOpen=$('#followup-save-open-v94');
 const saveForm=$('#followup-save-v94'),nameInput=$('#followup-template-name-v94');
 const receipt=$('#followup-sent-v94'),receiptText=$('#followup-sent-text-v94');
 const languages=['en','zh-Hant','zh-Hans','ko'];
 const languageNames={en:'English','zh-Hant':'繁體中文','zh-Hans':'简体中文',ko:'한국어'};
 const storageKey='drive.followup.templates.v94';
 const drafts = new Map();
 const seededTemplateIds = new Set(['example-first-enquiry', 'example-after-visit', 'example-delivery-check-in']);
 let custom = [];
 try {
  const saved = JSON.parse(localStorage.getItem(storageKey) || '[]');
  if (Array.isArray(saved)) {
   custom = saved.filter(template => template && typeof template.id === 'string' &&
     typeof template.name === 'string' && typeof template.body === 'string' &&
     languages.includes(template.lang) && !seededTemplateIds.has(template.id) &&
     !(template.name === 'jdfds' && template.body === 'kjndsfjk')).slice(0, 20);
  }
 } catch {}
 let stage = 'enquiry', mode = 'library', customId = null;
 const key = () => {
  if (mode === 'library') return `library:${stage}:${language.value}:${tone.value}`;
  if (mode === 'mine') return `mine:${customId || 'blank'}:${language.value}`;
  return `diy:${language.value}`;
 };
 let activeKey=key();
 const saveEdit=()=>drafts.set(activeKey,message.value);
 const clearReceipt=()=>{receipt.hidden=true;send.textContent='Send sample message'};
 const updateActions=()=>{const empty=!message.value.trim();send.disabled=empty;saveOpen.disabled=empty};
 const getDefault=()=>{
  if(mode==='diy')return '';
  if(mode==='mine'){const t=custom.find(t=>t.id===customId);return t?.lang===language.value?t.body:''}
  const sample = language.value === 'en' ? stages[stage] : messages[language.value][stage];
  return sample[tone.value];
 };
 const makeSavedCard = template => {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'followup-template-card-v94';
  button.dataset.templateId = template.id;
  button.setAttribute('aria-pressed', String(template.id === customId));
  const title = document.createElement('strong');
  title.textContent = template.name;
  const hint = document.createElement('span');
  hint.textContent = languageNames[template.lang];
  button.append(title, hint);
  button.addEventListener('click', () => {
   saveEdit();
   customId = template.id;
   language.value = template.lang;
   clearReceipt();
   renderEditor();
   const updatedButton = [...$('#followup-saved-list-v94').children].find(card => card.dataset.templateId === template.id);
   updatedButton?.focus({preventScroll: true});
   feedback.textContent = 'Your saved wording, ready to personalize.';
  });
  return button;
 };
 const renderSavedCards = () => {
  $('#followup-saved-list-v94').replaceChildren(...custom.map(makeSavedCard));
  $('#followup-empty-v94').hidden=custom.length>0;
  $('#followup-template-count-v94').textContent=String(custom.length);
 };
 const renderEditor=()=>{
  host.dataset.followupStage=stage;
  host.querySelectorAll('[data-followup-stage-v71]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.followupStageV71===stage)));
  host.querySelectorAll('[data-message-mode]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.messageMode===mode)));
  $('[data-followup-context-v71]').textContent=stages[stage].context;
  $('[data-followup-next-v71]').textContent=stages[stage].next;
  $('[data-followup-timing-v71]').textContent=stages[stage].timing;
  $('[data-followup-editor-title-v71]').textContent=mode==='diy'?'Make it entirely yours.':mode==='mine'?'Your words. Ready again.':stages[stage].heading;
  $('#followup-mine-v94').hidden=mode!=='mine';$('#followup-diy-v94').hidden=mode!=='diy';
  $('#followup-tone-field-v94').hidden=mode!=='library';
  renderSavedCards();message.value=drafts.get(key())??getDefault();message.lang=language.value;activeKey=key();
  saveForm.hidden=true;updateActions();
 };
 const stageNames=['enquiry','visit','delivery'];
 const changeConversationStage=next=>{
  if(next===stage)return;
  saveEdit();stage=next;clearReceipt();renderEditor();feedback.textContent='Edit the wording to make it your own.';
 };
 host.querySelectorAll('[data-message-mode]').forEach(b=>b.addEventListener('click',()=>{saveEdit();mode=b.dataset.messageMode;if(mode==='mine'&&!customId&&custom.length){customId=custom[0].id;language.value=custom[0].lang}clearReceipt();renderEditor();feedback.textContent=mode==='diy'?'Write a message in your own words.':mode==='mine'?'Your personal template library.':'Edit the wording to make it your own.'}));
 language.addEventListener('change',()=>{saveEdit();clearReceipt();renderEditor();feedback.textContent=mode==='library'?'Message language updated. Your workspace stays in English.':'Write your own version in the selected language.'});
 tone.addEventListener('change',()=>{saveEdit();clearReceipt();renderEditor();feedback.textContent='Tone updated. Make any final changes.'});
 message.addEventListener('input',()=>{saveEdit();clearReceipt();updateActions();feedback.textContent='Your wording. Ready when you are.'});
 $('#followup-reset-v71').addEventListener('click',()=>{drafts.delete(key());clearReceipt();renderEditor();feedback.textContent=mode==='diy'?'A fresh start.':'Original wording restored.'});
 saveOpen.addEventListener('click',()=>{if(!message.value.trim())return;saveForm.hidden=false;nameInput.value='';nameInput.focus()});
 $('#followup-save-cancel-v94').addEventListener('click',()=>{saveForm.hidden=true;saveOpen.focus()});
 saveForm.addEventListener('submit',event=>{
  event.preventDefault();const name=nameInput.value.trim(),body=message.value.trim();if(!name||!body)return;
  const saved={id:`custom-${Date.now()}-${Math.random().toString(36).slice(2,7)}`,name,body,lang:language.value};
  custom.unshift(saved);custom=custom.slice(0,20);
  let persisted=true;try{localStorage.setItem(storageKey,JSON.stringify(custom))}catch{persisted=false}
  saveEdit();customId=saved.id;mode='mine';renderEditor();feedback.textContent=persisted?'Template saved on this device. Find it in My templates.':'Template saved for this visit. This browser could not store it for next time.';
 });
 send.addEventListener('click',()=>{if(!message.value.trim())return;saveEdit();receiptText.textContent=message.value.trim();receiptText.lang=language.value;receipt.hidden=false;send.textContent='Sample sent';feedback.textContent='Sample message shown in Alex’s timeline.'});
 renderEditor();
 const workbench=host.querySelector('.workbench');
 const composeTrack=document.createElement('div');composeTrack.className='followup-compose-track-v118';
 const composePin=document.createElement('div');composePin.className='followup-compose-pin-v118';
 workbench.before(composeTrack);composeTrack.append(composePin);composePin.append(workbench);
 const composerScroll=createStory({
  track:composeTrack,pin:composePin,frame:host.querySelector('.followup-workspace-v71'),minimum:340,maximum:480,footerHost:workbench,
  controls:[...host.querySelectorAll('[data-followup-stage-v71]')],getIndex:()=>stageNames.indexOf(stage),setIndex:index=>changeConversationStage(stageNames[index]),
  interactionRoot:host.querySelector('.followup-workspace-v71')
 });

 const planner=document.querySelector('#followup-planner');if(!planner)return;
 const q=selector=>planner.querySelector(selector);
 const date=q('#followup-date-v94'),channel=q('#followup-channel-v94'),note=q('#followup-note-v94');
 const tomorrow=new Date();tomorrow.setDate(tomorrow.getDate()+1);
 date.value=[tomorrow.getFullYear(),String(tomorrow.getMonth()+1).padStart(2,'0'),String(tomorrow.getDate()).padStart(2,'0')].join('-');
 let taskState='Planned',step=0;
 const track=q('.followup-plan-track-v94'),sticky=q('.followup-plan-sticky-v94');
 const rail=[...planner.querySelectorAll('[data-plan-step]')];
 const copy=[
  ['Timeline','Showroom visit','Lexus RX 350h. Payment options discussed.','Follow-up'],
  ['Timeline','Recent conversation','Thanks for showing me the RX 350h. I will take a look at the options tonight.','Follow-up'],
  ['Timeline','Follow-up activity','Keep the outcome with Alex’s customer record.','Timeline']
 ];
 const dateLabel=()=>{if(!date.value)return 'Choose a date';const d=new Date(`${date.value}T12:00:00`);return Number.isNaN(d.getTime())?'Choose a date':new Intl.DateTimeFormat('en-CA',{weekday:'short',month:'short',day:'numeric'}).format(d)};
 const syncPlan=()=>{
  planner.dataset.plannerTaskStateV163=taskState.toLowerCase();
  planner.querySelectorAll('[data-plan-date]').forEach(el=>el.textContent=dateLabel());
  planner.querySelectorAll('[data-plan-channel]').forEach(el=>el.textContent=channel.value);
  planner.querySelectorAll('[data-plan-note]').forEach(el=>el.textContent=note.value.trim()||'No note added.');
  q('[data-plan-task-state]').textContent=taskState;
  q('#followup-activity-result-v94').hidden=taskState==='Planned';
  q('#followup-plan-done-v94').textContent=taskState==='Planned'?'Done':'Reopen follow-up';
  q('#followup-plan-skip-v94').hidden=taskState!=='Planned';
  q('#followup-activity-result-title-v94').textContent=taskState==='Completed'?'Follow-up done':'Follow-up skipped';
  q('#followup-activity-result-note-v94').textContent=taskState==='Completed'?'Recorded with Alex’s history.':'Skipped, with the customer context kept.';
 };
 const setStep=(next,fromScroll=false)=>{
  step=next;
  planner.dataset.followupStage=String(step+1);
  rail.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===step)));
  planner.querySelectorAll('[data-plan-screen]').forEach(el=>el.hidden=Number(el.dataset.planScreen)!==step);
  ['#followup-plan-eyebrow-v94','#followup-plan-heading-v94','#followup-plan-description-v94','#followup-plan-screen-label-v94'].forEach((id,i)=>q(id).textContent=copy[step][i]);
  if(!fromScroll)track.style.setProperty('--plan-progress-v94',String((step+1)/3));
 };
 const plannerScroll=createStory({
  track,pin:sticky,frame:q('.followup-plan-layout-v94'),minimum:340,maximum:500,
  controls:rail,getIndex:()=>step,setIndex:index=>setStep(index,true),
  interactionRoot:q('.followup-plan-layout-v94'),hint:q('.followup-plan-scroll-v94')
 });
 const updateRoom=layout;
 [date,channel,note].forEach(el=>el.addEventListener('input',()=>{syncPlan();q('#followup-plan-feedback-v94').textContent='Your plan, ready to save.'}));
 q('#followup-plan-save-v94').addEventListener('click',()=>{if(!date.value){date.focus();q('#followup-plan-feedback-v94').textContent='Choose a follow-up date.';return}taskState='Planned';syncPlan();q('#followup-plan-feedback-v94').textContent=`Saved for ${dateLabel()} · ${channel.value}.`;q('#followup-plan-complete-status-v94').textContent='An action taken. A record kept.'});
 q('#followup-plan-done-v94').addEventListener('click',()=>{taskState=taskState==='Planned'?'Completed':'Planned';syncPlan();q('#followup-plan-complete-status-v94').textContent=taskState==='Completed'?'Follow-up complete. Alex’s activity is up to date.':'Follow-up reopened.';updateRoom()});
 q('#followup-plan-skip-v94').addEventListener('click',()=>{taskState='Skipped';syncPlan();q('#followup-plan-complete-status-v94').textContent='Follow-up skipped. The customer history stays together.';updateRoom()});
 syncPlan();setStep(0);layout();
})();
