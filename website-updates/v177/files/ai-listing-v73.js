(() => {
  'use strict';
  const trigger=document.querySelector('#ai-focus-idea-v71');
  if(!trigger)return;
  const output=document.querySelector('#ai-listing-output-v73');
  const language=document.querySelector('#ai-listing-language-v73');
  const editor=document.querySelector('#ai-listing-description-v73');
  const status=document.querySelector('#ai-listing-status-v73');
  const copy=document.querySelector('#ai-listing-copy-v73');
  const post=document.querySelector('#ai-listing-post-v79');
  const postedStatus=document.querySelector('#ai-listing-post-status-v79');
  const postingCopy = {
    en: ['Mark sample as posted', 'Marked as posted', 'Marked as posted in this example only.'],
    'zh-Hant': ['將範例標記為已發布', '已標記為發布', '只在此範例中標記為已發布。'],
    'zh-Hans': ['将示例标记为已发布', '已标记为发布', '只在此示例中标记为已发布。'],
    ko: ['예시를 게시 완료로 표시', '게시 완료로 표시됨', '이 예시에서만 게시 완료로 표시했습니다.']
  };
  const drafts=new Map();
  let templates;
  async function load() {
    const response = await fetch('revision-assets-v73/ad-copy.json?v=177');
    if (!response.ok) throw new Error('Listing copy unavailable');
    return response.json();
  }
  function resetPost(){
    if(!post)return;
    post.disabled=!editor.value.trim();
    post.textContent=postingCopy[language.value][0];
    post.lang=language.value;
    output.dataset.postedV79='false';
    if(postedStatus){postedStatus.textContent='';postedStatus.hidden=true;}
  }
  function render(){
    const lang=language.value;
    editor.value=drafts.get(lang)??templates[lang].template;
    editor.lang=lang;
    status.textContent=drafts.has(lang)?'Your draft, updated':'Ready to edit';
    copy.textContent='Copy listing';
    resetPost();
  }
  trigger.addEventListener('click',async()=>{
    const alreadyOpen=!output.hidden;
    if(!alreadyOpen){
      trigger.disabled=true;trigger.textContent='Preparing your listing';
      try{
        templates=await load();render();output.hidden=false;
        trigger.setAttribute('aria-expanded','true');trigger.textContent='View generated listing';
      }catch{
        trigger.textContent='Try generating again';return;
      }finally{trigger.disabled=false;}
    }
    output.scrollIntoView({block:'start',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
  });
  language.addEventListener('change',render);
  editor.addEventListener('input',()=>{drafts.set(language.value,editor.value);status.textContent='Your draft, updated';copy.textContent='Copy listing';resetPost();});
  post?.addEventListener('click',()=>{
    if(!editor.value.trim())return;
    // This button changes the local demonstration state only.
    output.dataset.postedV79='true';
    const [,label,confirmation]=postingCopy[language.value];
    post.textContent=label;
    post.disabled=true;
    if(postedStatus){
      postedStatus.lang=language.value;
      postedStatus.textContent=confirmation;
      postedStatus.hidden=false;
    }
  });
  copy.addEventListener('click',async()=>{
    try{await navigator.clipboard.writeText(editor.value);status.textContent='Listing copied';copy.textContent='Copied';}
    catch{editor.focus();editor.select();status.textContent='Select and copy your listing';}
  });
})();
