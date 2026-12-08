(() => {
  'use strict';
  const host=document.querySelector('.ai-page-v71');
  if(!host)return;
  const stages=['find','understand','create','reply'];
  const story=host.querySelector('.ai-workspace-v71');
  const topicNavigation=host.querySelector('.ai-topic-navigation-v93');
  const pin=story.querySelector('.ai-workspace-pin-v71');
  const panelContainer=story.querySelector('.ai-panels-v71');
  const tabs=[...host.querySelectorAll('[data-ai-stage]')];
  const panels=[...host.querySelectorAll('[data-ai-panel]')];
  const reduce=matchMedia('(prefers-reduced-motion: reduce)');
  const printing=matchMedia('print');
  const photo=host.querySelector('.ai-opening-photo-v71');
  const header=document.querySelector('.site-navigation-v31');
  const previous=host.querySelector('[data-ai-previous]');
  const nextButton=host.querySelector('[data-ai-next]');
  const labels=['Find','Understand','Create','Reply'];
  const clamp=value=>Math.max(0,Math.min(1,value));
  const motionEnabled=()=>!reduce.matches&&!printing.matches&&!host.classList.contains('motion-off');
  const cars=[
    {
      id:'q755tfsi', name:'Audi Q7 55 TFSI quattro', price:89900, km:2900, make:'Audi', model:'Q7 55 TFSI quattro',
      year:2026, body:'suv', drive:'awd', fuel:'mild-hybrid', seats:7, doors:4, doorCounts:[4,5], colour:'silver',
      image:'luxury-examples-v177/audi-q7.webp', alt:'Illustration of a silver Audi Q7 SUV',
      facts:['Seven seats','quattro all-wheel drive','Turbocharged V6','2,900 km'],
      points:['Three rows and quattro all-wheel drive are useful starting points for an SUV buyer.',
        'The sample history lists one owner and no reported accidents. Review the record with your customer.']
    },
    {
      id:'taycan4', name:'Porsche Taycan 4S', price:99900, km:12400, make:'Porsche', model:'Taycan 4S',
      year:2025, body:'sedan', drive:'awd', fuel:'electric', seats:4, doors:4, colour:'silver',
      image:'luxury-examples-v177/porsche-taycan.webp', alt:'Illustration of a silver Porsche Taycan 4S electric sedan',
      facts:['Fully electric','All-wheel drive','Four seats','12,400 km'],
      points:['Start with the electric drivetrain and ask how the customer plans to charge.',
        'Review the sample history with the customer and offer a closer look at the cabin and charging controls.']
    },
    {
      id:'911carrera', name:'Porsche 911 Carrera', price:149900, km:6800, make:'Porsche', model:'911 Carrera',
      year:2025, body:'coupe', drive:'rwd', fuel:'gasoline', seats:2, doors:2, colour:'silver',
      image:'luxury-examples-v177/porsche-911.webp', alt:'Illustration of a silver Porsche 911 Carrera coupe',
      facts:['Two-door coupe','Rear-wheel drive','PDK automatic','6,800 km'],
      points:['Lead with the two-seat layout and rear-wheel drive so the customer can see if this Carrera suits them.',
        'The sample history lists one owner and no reported accidents. Offer to review the record at the viewing.']
    },
    {
      id:'gle', name:'Mercedes-Benz GLE 450 4MATIC', price:99900, km:8420, make:'Mercedes-Benz', model:'GLE 450 4MATIC',
      year:2026, body:'suv', drive:'awd', fuel:'mild-hybrid', seats:5, doors:4, doorCounts:[4,5], colour:'silver',
      image:'revision-assets-v71/gle450-studio.webp', alt:'Silver Mercedes-Benz GLE SUV in a studio',
      facts:['Local B.C. vehicle','Low kilometres','Clean title','Service records'],
      points:['A local B.C. history and one reported owner give you a useful place to start.',
        '8,420 km, available service records and no accident or damage reported in this sample history.']
    }
  ].map(vehicle=>({...vehicle,history:window.DriveVehicleHistoryV77.get(vehicle)}));
  const money=value=>new Intl.NumberFormat('en-CA',{style:'currency',currency:'CAD',maximumFractionDigits:0}).format(value);
  let car=cars[0],stage='find';
  let queued=false;
  let pinned=false,needsLayout=true,pinTop=0,travel=0,manualScroll=null,interactionHold=false,lastViewportWidth=innerWidth;
  const state={create:{lang:'en',tone:'friendly',edits:new Map()},reply:{lang:'en',tone:'friendly',edits:new Map()}};
  const lex={
    en:{friendly:'Friendly',concise:'Concise',caption:'Make the caption yours',reply:'Review your reply',ready:'Ready to edit',edited:'Your wording, ready to review',reset:'Reset wording',incoming:n=>`“Hi, I’m interested in the ${n}. Could I come and see it this weekend?”`,captionFriendly:n=>`A closer look at the ${n}. Explore the cabin, get to know the details and picture your next drive. I’m happy to answer your questions or arrange a time to see it.`,captionConcise:n=>`${n}. Take a closer look at the photos and details. Message me for more information or to arrange a viewing.`,replyFriendly:n=>`Hi Alex, this is John from DriveForma Motors. Thanks for your interest in the ${n}. I’d be happy to show you around it and answer your questions. What time this weekend would work well for you?`,replyConcise:n=>`Hi Alex, John here from DriveForma Motors. Thanks for asking about the ${n}. What time this weekend would suit you for a closer look?`},
    'zh-Hant':{friendly:'親切',concise:'精簡',caption:'寫出你的風格',reply:'檢視並編輯回覆',ready:'可以開始編輯',edited:'你的文案已可檢視',reset:'重設文案',incoming:n=>`「你好，我對 ${n} 有興趣。這個週末可以來看車嗎？」`,captionFriendly:n=>`一起細看 ${n}。探索座艙、了解配備，想像下一段旅程。有任何問題，或想安排賞車時間，歡迎隨時聯絡我。`,captionConcise:n=>`${n}。細看照片與車輛資料。歡迎聯絡我了解詳情或預約賞車。`,replyFriendly:n=>`Alex 你好，我是 DriveForma Motors 的 John。謝謝你對 ${n} 的興趣！很樂意為你介紹車輛並解答問題。這個週末什麼時間對你比較方便？`,replyConcise:n=>`Alex 你好，我是 DriveForma Motors 的 John。謝謝你詢問 ${n}。這個週末哪個時間方便過來賞車？`},
    'zh-Hans':{friendly:'亲切',concise:'精简',caption:'写出你的风格',reply:'查看并编辑回复',ready:'可以开始编辑',edited:'你的文案已可查看',reset:'重置文案',incoming:n=>`“你好，我对 ${n} 有兴趣。这个周末可以来看车吗？”`,captionFriendly:n=>`一起细看 ${n}。探索座舱、了解配置，想象下一段旅程。有任何问题，或想安排看车时间，欢迎随时联系我。`,captionConcise:n=>`${n}。细看照片与车辆信息。欢迎联系我了解详情或预约看车。`,replyFriendly:n=>`Alex 你好，我是 DriveForma Motors 的 John。谢谢你对 ${n} 的兴趣！很乐意为你介绍车辆并解答问题。这个周末什么时间对你比较方便？`,replyConcise:n=>`Alex 你好，我是 DriveForma Motors 的 John。谢谢你询问 ${n}。这个周末哪个时间方便过来看车？`},
    ko:{friendly:'친근하게',concise:'간결하게',caption:'나만의 문구로 편집',reply:'답장 검토 및 편집',ready:'편집할 준비가 되었습니다',edited:'수정한 문구를 검토해 보세요',reset:'문구 초기화',incoming:n=>`“안녕하세요. ${n}에 관심이 있습니다. 이번 주말에 보러 가도 될까요?”`,captionFriendly:n=>`${n}을 자세히 만나보세요. 실내와 차량 정보를 살펴보고 다음 여정을 상상해 보세요. 궁금한 점이나 방문 일정이 있으시면 편하게 문의해 주세요.`,captionConcise:n=>`${n}. 사진과 차량 정보를 확인해 보세요. 자세한 정보나 방문 예약은 문의해 주세요.`,replyFriendly:n=>`Alex님, 안녕하세요. DriveForma Motors의 John입니다. ${n}에 관심을 가져주셔서 감사합니다. 차량을 안내해 드리고 궁금한 점에 답해 드리겠습니다. 이번 주말 언제 방문하시면 편하실까요?`,replyConcise:n=>`Alex님, 안녕하세요. DriveForma Motors의 John입니다. ${n} 문의 감사합니다. 이번 주말 언제 차량을 보러 오시면 편하실까요?`}
  };
  const searchExamples={
    en:{queries:['An Audi Q7 under $100,000 with fewer than 20,000 km and no reported accidents','An electric car below $100,000','A Porsche 911 under $150,000'],labels:['Q7 under $100k','Electric under $100k','911 under $150k']},
    'zh-Hant':{queries:['10萬加元以下、里程少於2萬公里、無事故紀錄的 Audi Q7','10萬加元以下的電動車','15萬加元以下的 Porsche 911'],labels:['Q7 · 無事故 · 10萬以下','電動車 · 10萬以下','911 · 15萬以下']},
    'zh-Hans':{queries:['10万加元以下、里程少于2万公里、无事故记录的 Audi Q7','10万加元以下的电动车','15万加元以下的 Porsche 911'],labels:['Q7 · 无事故 · 10万以下','电动车 · 10万以下','911 · 15万以下']},
    ko:{queries:['10만 캐나다 달러 이하, 주행거리 2만 km 이하인 무사고 Audi Q7','10만 캐나다 달러 이하인 전기차','15만 캐나다 달러 이하인 Porsche 911'],labels:['Q7 · 무사고 · 10만 달러 이하','전기차 · 10만 달러 이하','911 · 15만 달러 이하']}
  };
  const editorNode=kind=>host.querySelector(kind==='create'?'#ai-caption-v71':'#ai-reply-v71');
  const editKey=kind=>`${car.id}:${state[kind].lang}:${state[kind].tone}`;
  function updateReplySend(sent=false){
    const button=host.querySelector('[data-ai-send-reply]');
    button.textContent=sent?'Sample sent':'Send sample reply';
    button.disabled=sent||!editorNode('reply').value.trim();
    host.querySelector('#ai-panel-reply').dataset.replySent=String(sent);
    if(sent)host.querySelector('[data-ai-editor-status="reply"]').textContent='Reply sent to Alex in this example.';
  }
  function renderEditor(kind){
    const s=state[kind],l=lex[s.lang],ui=lex.en,node=editorNode(kind);
    const name=kind==='create'?'caption':'reply';
    node.value=s.edits.get(editKey(kind))??l[name+(s.tone==='friendly'?'Friendly':'Concise')](car.name);
    node.lang=s.lang;
    host.querySelectorAll(`[data-ai-editor="${kind}"]`).forEach(b=>{b.textContent=ui[b.dataset.aiTone];b.setAttribute('aria-pressed',String(s.tone===b.dataset.aiTone));});
    host.querySelector(`[data-ai-reset="${kind}"]`).textContent=ui.reset;
    host.querySelector(`[data-ai-editor-status="${kind}"]`).textContent=s.edits.has(editKey(kind))?ui.edited:ui.ready;
    host.querySelector(kind==='create'?'[data-ai-caption-label]':'[data-ai-reply-label]').textContent=ui[name];
    if(kind==='reply'){
      host.querySelector('[data-ai-incoming]').textContent=ui.incoming(car.name);
      updateReplySend();
    }
  }
  function renderVehicle(){
    const photo=host.querySelector('[data-ai-vehicle-photo]');photo.src=car.image;photo.alt=car.alt;
    host.querySelector('[data-ai-vehicle-name]').textContent=car.name+'.';
    host.querySelector('[data-ai-vehicle-detail]').textContent=`${car.km.toLocaleString('en-CA')} km · ${money(car.price)} CAD`;
    host.querySelector('[data-ai-vehicle-history-v77]').innerHTML=window.DriveVehicleHistoryV77.render(car,{native:!!host.closest('[data-native-history-v159]')});
    const facts=host.querySelector('[data-ai-facts]');facts.replaceChildren(...car.facts.map(text=>{const span=document.createElement('span');span.textContent=text;return span;}));
    host.querySelector('#ai-talking-points').hidden=true;
    host.querySelector('#ai-highlights-v71').textContent='Prepare talking points';
    renderEditor('create');renderEditor('reply');
  }
  function setStage(next){
    if(!stages.includes(next))return;
    stage=next;const index=stages.indexOf(next);
    host.querySelector('.ai-stage-tabs-v71').style.setProperty('--ai-topic-index',String(index));
    tabs.forEach(b=>{const active=b.dataset.aiStage===stage;b.setAttribute('aria-selected',String(active));b.tabIndex=active?0:-1;});
    panels.forEach(p=>p.hidden=p.dataset.aiPanel!==stage);
    host.querySelector('[data-ai-step-count]').textContent=`0${index+1} / 04`;
    host.querySelector('[data-ai-progress]').style.width=`${(index+1)*25}%`;
    story.dataset.aiStage=stage;
    previous.disabled=index===0;
    nextButton.disabled=index===stages.length-1;
    nextButton.textContent=index===stages.length-1?'Last step':`Next: ${labels[index+1]}`;
    host.querySelector('[data-ai-step-label]').textContent=`${labels[index]} · 0${index+1} / 04`;
    host.querySelector('[data-ai-vehicle-tag]').textContent=['YOUR STARTING POINT','GET TO KNOW THE CAR','YOUR NEXT POST','THE NEXT CONVERSATION'][index];
    host.querySelector('[data-ai-stage-intro]').textContent=[
      'Start with what your customer has in mind. Search by model, budget, kilometres or accident history.',
      'Bring the useful details into focus. Get a starting point from vehicle facts and available history.',
      'Prepare a caption in four languages. Change the tone, edit the wording and keep it yours.',
      'Move from an enquiry to a thoughtful reply, with the vehicle and the next step in mind.'
    ][index];
  }
  function goToStage(index,fromFooter=false){
    setStage(stages[index]);
    if(pinned){
      const padding=parseFloat(getComputedStyle(story).paddingTop)||0;
      const start=scrollY+story.getBoundingClientRect().top+padding-pinTop;
      const target=Math.max(0,start+(index+.18)*travel/4);
      manualScroll={target};
      scrollTo({top:target,behavior:motionEnabled()?'smooth':'instant'});
    }else if(fromFooter){
      tabs[index].focus({preventScroll:true});
      topicNavigation.scrollIntoView({block:'start',behavior:motionEnabled()?'smooth':'instant'});
    }
  }
  tabs.forEach((b,index)=>{
    b.addEventListener('click',()=>goToStage(index));
    b.addEventListener('keydown',e=>{if(!['ArrowRight','ArrowLeft','ArrowDown','ArrowUp','Home','End'].includes(e.key))return;e.preventDefault();const forward=e.key==='ArrowRight'||e.key==='ArrowDown';const next=e.key==='Home'?0:e.key==='End'?3:(index+(forward?1:-1)+4)%4;goToStage(next);tabs[next].focus({preventScroll:true});});
  });
  previous.addEventListener('click',()=>goToStage(Math.max(0,stages.indexOf(stage)-1),true));
  nextButton.addEventListener('click',()=>goToStage(Math.min(3,stages.indexOf(stage)+1),true));
  function revealOnPage(node){
    requestAnimationFrame(()=>{
      const target=node.getBoundingClientRect();
      const top=header?.getBoundingClientRect().bottom??0;
      if(target.bottom>innerHeight-12||target.top<top){
        node.scrollIntoView({block:'nearest',behavior:motionEnabled()?'smooth':'instant'});
      }
    });
  }
  function search(selectFirst=true,reveal=false){
    const matches=window.driveAiFindV73(host.querySelector('#ai-query-v71').value,cars);
    const box=host.querySelector('#ai-search-results');box.replaceChildren();
    const note=document.createElement('p');note.textContent=matches.length?`${matches.length} matching vehicle${matches.length===1?'':'s'} in the sample inventory.`:'No sample vehicles match. Search by make, model, body type, fuel, budget, kilometres or reported history, or choose an example.';box.append(note);
    matches.forEach(c=>{
      const b=document.createElement('button');b.type='button';b.className='ai-result-row-v71';
      b.setAttribute('aria-label',`Select ${c.name}`);
      b.dataset.aiCar=c.id;
      const img=document.createElement('img');img.src=c.image;img.alt='';
      const label=document.createElement('span');label.textContent=c.name;
      const small=document.createElement('small');small.textContent=`${money(c.price)} · ${c.km.toLocaleString('en-CA')} km`;
      label.append(small);b.append(img,label);
      b.addEventListener('click',()=>{car=c;renderVehicle();updateSelection();});box.append(b);
    });
    if(matches.length&&selectFirst){car=matches[0];renderVehicle();}
    function updateSelection(){
      box.querySelectorAll('[data-ai-car]').forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.aiCar===String(car.id))));
    }
    updateSelection();
    if(reveal){
      box.classList.remove('ai-results-arrive-v92');
      requestAnimationFrame(()=>box.classList.add('ai-results-arrive-v92'));
      revealOnPage(box.querySelector('.ai-result-row-v71')||note);
    }
  }
  host.querySelector('#ai-search-form').addEventListener('submit',e=>{e.preventDefault();search(true,true);});
  host.querySelectorAll('[data-ai-query]').forEach(b=>b.addEventListener('click',()=>{host.querySelector('#ai-query-v71').value=b.dataset.aiQuery;search(true,true);}));
  host.querySelector('#ai-query-v71').addEventListener('input',()=>search());
  host.querySelector('[data-ai-language="find"]').addEventListener('change',e=>{
    const input=host.querySelector('#ai-query-v71');
    const exampleIndex=Object.values(searchExamples).flatMap(x=>x.queries.map((query,index)=>({query,index}))).find(x=>x.query===input.value.trim())?.index;
    const examples=searchExamples[e.target.value];
    if(exampleIndex!==undefined)input.value=examples.queries[exampleIndex];
    input.lang=e.target.value;input.placeholder=examples.queries[0];
    host.querySelectorAll('[data-ai-query]').forEach((button,index)=>{button.dataset.aiQuery=examples.queries[index];button.textContent=examples.labels[index];button.lang=e.target.value;});
    search(false);
  });
  host.querySelector('#ai-highlights-v71').addEventListener('click',()=>{
    const output=host.querySelector('#ai-talking-points');
    output.replaceChildren(...car.points.map(text=>{const p=document.createElement('p');p.textContent=text;return p;}));
    output.hidden=false;host.querySelector('#ai-highlights-v71').textContent='Talking points prepared';
    revealOnPage(output);
  });
  ['create','reply'].forEach(kind=>{
    const node=editorNode(kind);
    host.querySelector(`[data-ai-language="${kind}"]`).addEventListener('change',e=>{state[kind].edits.set(editKey(kind),node.value);state[kind].lang=e.target.value;renderEditor(kind);});
    host.querySelectorAll(`[data-ai-editor="${kind}"]`).forEach(b=>b.addEventListener('click',()=>{state[kind].edits.set(editKey(kind),node.value);state[kind].tone=b.dataset.aiTone;renderEditor(kind);}));
    node.addEventListener('input',()=>{state[kind].edits.set(editKey(kind),node.value);host.querySelector(`[data-ai-editor-status="${kind}"]`).textContent=lex.en.edited;if(kind==='reply')updateReplySend();});
    host.querySelector(`[data-ai-reset="${kind}"]`).addEventListener('click',()=>{state[kind].edits.delete(editKey(kind));renderEditor(kind);});
  });
  host.querySelector('[data-ai-send-reply]').addEventListener('click',()=>{
    if(editorNode('reply').value.trim())updateReplySend(true);
  });
  const observed=[...host.querySelectorAll('[data-ai-reveal]')];
  if('IntersectionObserver' in window&&!reduce.matches){host.classList.add('ai-motion-v71');const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('ai-visible-v71');observer.unobserve(e.target);}}),{threshold:.14});observed.forEach(el=>observer.observe(el));}
  function configure(){
    const headerHeight=Math.ceil(header?.getBoundingClientRect().height||72);
    if(!motionEnabled()||innerWidth<1000||!Boolean(window.CSS&&CSS.supports('position','sticky'))){
      pinned=false;
      story.classList.remove('ai-scroll-pinned-v147','ai-scroll-measuring-v147');
      story.dataset.aiScrollMode='flow';
      host.querySelector('#ai-topic-hint-v93').textContent='Select a topic, or use Next below to explore.';
      manualScroll=null;
      needsLayout=false;
      return;
    }
    story.classList.remove('ai-scroll-pinned-v147');
    story.classList.add('ai-scroll-measuring-v147');
    const headingSpace=topicNavigation.getBoundingClientRect().top-pin.getBoundingClientRect().top;
    const pinHeight=pin.getBoundingClientRect().height;
    const visibleHeight=pinHeight-headingSpace;
    pinTop=headerHeight+8-headingSpace;
    const available=innerHeight-headerHeight-20;
    pinned=motionEnabled()&&innerWidth>=1000&&Boolean(window.CSS&&CSS.supports('position','sticky'))&&visibleHeight<=available;
    travel=Math.round(Math.max(1600,Math.min(2600,innerHeight*2.5)));
    const style=getComputedStyle(story);
    const padding=(parseFloat(style.paddingTop)||0)+(parseFloat(style.paddingBottom)||0);
    story.style.setProperty('--ai-pin-top-v147',`${pinTop}px`);
    story.style.setProperty('--ai-scroll-height-v147',`${Math.ceil(pinHeight+travel+padding)}px`);
    story.classList.remove('ai-scroll-measuring-v147');
    story.classList.toggle('ai-scroll-pinned-v147',pinned);
    story.dataset.aiScrollMode=pinned?'scroll':'flow';
    host.querySelector('#ai-topic-hint-v93').textContent=pinned?'Scroll to explore, or select a topic.':'Select a topic, or use Next below to explore.';
    manualScroll=null;
    needsLayout=false;
  }
  function updateScroll(){
    queued=false;
    if(needsLayout)configure();
    if(motionEnabled()){
      const bounds=photo.getBoundingClientRect();
      const progress=clamp(-bounds.top/Math.max(1,bounds.height));
      photo.style.setProperty('--ai-hero-scale',String(1.04-progress*.04));
      photo.style.setProperty('--ai-hero-inset',`${progress*3}%`);
      photo.style.setProperty('--ai-hero-radius',`${progress*16}px`);
    }
    if(!pinned)return;
    if(manualScroll!==null){
      if(Math.abs(scrollY-manualScroll.target)<=6)manualScroll=null;
      else return;
    }
    const focused=document.activeElement;
    if(interactionHold||panelContainer.contains(focused)&&focused.matches('input,select,textarea,[contenteditable="true"]'))return;
    const padding=parseFloat(getComputedStyle(story).paddingTop)||0;
    const progress=clamp((pinTop-story.getBoundingClientRect().top-padding)/Math.max(1,travel));
    const next=stages[Math.min(3,Math.floor(progress*4))];
    if(next!==stage)setStage(next);
  }
  const queue=()=>{if(!queued){queued=true;requestAnimationFrame(updateScroll);}};
  const layout=()=>{needsLayout=true;queue();};
  const releaseManual=()=>{manualScroll=null;interactionHold=false;};
  panelContainer.addEventListener('focusin',()=>{interactionHold=true;});
  panelContainer.addEventListener('focusout',event=>{if(!panelContainer.contains(event.relatedTarget)){interactionHold=false;queue();}});
  addEventListener('pointerdown',event=>{if(!panelContainer.contains(event.target))releaseManual();},{passive:true});
  addEventListener('wheel',releaseManual,{passive:true});
  addEventListener('touchstart',releaseManual,{passive:true});
  addEventListener('keydown',event=>{
    if(['PageDown','PageUp','Home','End','ArrowDown','ArrowUp',' '].includes(event.key)&&!event.target.matches('input,select,textarea,[role="tab"],[contenteditable="true"]'))releaseManual();
  });
  addEventListener('scroll',queue,{passive:true});
  addEventListener('resize',()=>{
    const width=innerWidth,changed=width!==lastViewportWidth;
    lastViewportWidth=width;
    if(changed||width>=1000)layout();else queue();
  });
  addEventListener('pageshow',layout);
  addEventListener('load',layout,{once:true});
  reduce.addEventListener('change',layout);
  printing.addEventListener('change',layout);
  addEventListener('beforeprint',()=>{needsLayout=true;updateScroll();});
  addEventListener('afterprint',layout);
  let lastEnabled=motionEnabled();
  new MutationObserver(()=>{const enabled=motionEnabled();if(enabled!==lastEnabled){lastEnabled=enabled;layout();}}).observe(host,{attributes:true,attributeFilter:['class']});
  if('ResizeObserver'in window){
    let lastWidth=0,lastHeight=0,lastHeader=0;
    const sizes=new ResizeObserver(()=>{
      const width=pin.getBoundingClientRect().width,height=pin.getBoundingClientRect().height,navHeight=header?.getBoundingClientRect().height||0;
      if(Math.abs(width-lastWidth)>.5||Math.abs(height-lastHeight)>.5||Math.abs(navHeight-lastHeader)>.5){lastWidth=width;lastHeight=height;lastHeader=navHeight;layout();}
    });
    sizes.observe(pin);if(header)sizes.observe(header);
  }
  document.fonts?.ready.then(layout);
  search();setStage('find');queue();
})();
