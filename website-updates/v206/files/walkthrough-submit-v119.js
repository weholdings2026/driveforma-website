(() => {
 'use strict';
 const verifyNativeReceipt=({response,html})=>{
  if(!response.ok)return false;
  const contentType=response.headers?.get('content-type');
  if(contentType&&!/^text\/html(?:\s*;|\s*$)/i.test(contentType))return false;
  try{
   const url=new URL(response.url);
   if(url.origin!==window.location.origin||url.pathname!=='/api/walkthrough'||url.search||url.hash)return false;
   const parsed=new DOMParser().parseFromString(html,'text/html');
   if(parsed.querySelector('form'))return false;
   const message=parsed.querySelector('#templateWrapperDiv.downHtmlTnkPage .thankYouMsgTxt');
   const tick=parsed.querySelector('#templateWrapperDiv.downHtmlTnkPage svg.thankyouTick');
   return Boolean(tick)&&message?.textContent.replace(/\s+/g,' ').trim()==='Thank you! Your response has been submitted.';
  }catch{
   return false;
  }
 };
 const delegatedSuffixes=new Set(document.getElementById('walkthrough-public-tlds')?.textContent.trim().split(/\s+/));
 const websiteAddress=value=>{
  const input=value.trim();
  if(!input||/[\s\\]/.test(input)||/^[/?#]/.test(input))return null;
  const explicit=/^https?:\/\/[^/?#]/i.test(input);
  if(!explicit&&/^[a-z][a-z\d+.-]*:/i.test(input))return null;
  const candidate=explicit?input:'https://'+input;
  if(/^https?:\/\/[^/?#]*@/i.test(candidate))return null;
  try{
   const url=new URL(candidate);
   const host=url.hostname.replace(/\.$/,'');
   const labels=host.split('.');
   const suffix=labels.at(-1);
   if(host.length>253||labels.length<2||!delegatedSuffixes.has(suffix))return null;
   if(!labels.every(label=>/^[a-z\d](?:[a-z\d-]{0,61}[a-z\d])?$/i.test(label)))return null;
   url.hostname=host;
   return url.href.length<=320?url.href:null;
  }catch{
   return null;
  }
 };
 const createController=(form,options={})=>{
  if(!form)return null;
  if(form.walkthroughSubmitV119)return form.walkthroughSubmitV119;
  const qualificationLabels={
   phone:'Work phone',
   dealerType:'Dealership type',
   website:'Dealership website',
   locations:'Number of locations',
   inventorySize:'Vehicles in stock',
   monthlySales:'Vehicles sold per month',
   monthlyLeads:'Incoming leads per month',
   facebookLeads:'Facebook leads',
   referralSource:'Referral source'
  };
  const requiresDetails={role:'other',dealerType:'other',referralSource:'other'};
  const selectNames=Object.keys(requiresDetails);
  const fieldNames=['name','email','dealership','role','priority','comments',...Object.keys(qualificationLabels),
   ...selectNames.map(name=>name+'Details')];
  const fields=Object.fromEntries(fieldNames.map(name=>[name,form.elements.namedItem(name)]));
  const button=form.querySelector('button[type="submit"]');
  const status=form.querySelector('#form-status');
  const websiteError=form.querySelector('#walkthrough-website-error');
  if(!button||!status||!websiteError||!delegatedSuffixes.size||Object.values(fields).some(field=>!field))return null;
  const conditionalDetails=selectNames.map(name=>({
   select:fields[name], detail:fields[name+'Details'], trigger:requiresDetails[name]
  }));

  const controls=[...form.querySelectorAll('input,select,textarea')];
  const initialDisabled=new Map(controls.map(control=>[control,control.disabled]));
  const fieldFeedback={email:'walkthrough-email-error',phone:'walkthrough-phone-error',comments:'walkthrough-comments-error'};
  const buttonLabel=button.querySelector('.booking-text')||button;
  const idleLabel=buttonLabel.textContent.trim()||'Request a walkthrough';
  const verifyReceipt=options.verifyReceipt||verifyNativeReceipt;
  const request=options.fetch||window.fetch.bind(window);
  const FormDataClass=options.FormData||window.FormData;
  const AbortControllerClass=options.AbortController||window.AbortController;
  let state='idle';
  let websiteFeedbackTimer;
  form.classList.add('walkthrough-submit-v119');
  form.dataset.submitState=state;
  button.setAttribute('autocomplete','off');
  status.setAttribute('role','status');
  status.setAttribute('aria-live','polite');
  status.setAttribute('aria-atomic','true');
  const say=(message,error=false)=>{
   status.textContent=message;
   status.classList.toggle('is-error',error);
   status.hidden=false;
  };
  const isLocked=()=>state==='pending'||state==='sent';
  const markInvalid=(field,invalid)=>{
   if(invalid)field.setAttribute('aria-invalid','true');
   else field.removeAttribute('aria-invalid');
  };
  const isBlank=value=>!value.replace(/[\s\p{Default_Ignorable_Code_Point}]/gu,'');
  const validateDetail=detail=>{
   const value=detail.value.trim();
   const tooLong=detail.maxLength>0&&value.length>detail.maxLength;
   const message=detail.disabled?'':isBlank(value)?'Please fill in this field.':tooLong?`Use ${detail.maxLength} characters or fewer.`:'';
   detail.setCustomValidity(message);
   markInvalid(detail,Boolean(message));
  };
  const syncDetails=()=>{
   for(const {select,detail,trigger} of conditionalDetails){
    const open=select.value===trigger;
    detail.closest('label').hidden=!open;
    detail.disabled=!open||isLocked();
    detail.required=open;
    if(!open)detail.value='';
    validateDetail(detail);
   }
  };
  const renderWebsiteError=message=>{
   markInvalid(fields.website,Boolean(message));
   if(websiteError.textContent!==message)websiteError.textContent=message;
  };
  const syncWebsite=({deferError=false,showEmpty=false}={})=>{
   clearTimeout(websiteFeedbackTimer);
   const typed=fields.website.value.trim();
   const invalidWebsite=typed&&!websiteAddress(typed);
   const message=invalidWebsite?'Enter a valid dealership website, such as www.yourdealership.ca.':'';
   fields.website.setCustomValidity(!typed?'Enter your dealership website.':message);
   if(!typed&&showEmpty){renderWebsiteError('Enter your dealership website.');return;}
   if(message&&deferError&&!websiteError.textContent){
    websiteFeedbackTimer=setTimeout(()=>renderWebsiteError(message),400);
   }else renderWebsiteError(message);
  };
  const paint=next=>{
   state=next;
   form.dataset.submitState=state;
   form.setAttribute('aria-busy',String(state==='pending'));
   const locked=isLocked();
   for(const [control,disabled] of initialDisabled)control.disabled=locked||disabled;
   refreshReadiness();
   buttonLabel.textContent=state==='pending'?'Sending…':state==='sent'?'Sent':idleLabel;
  };
  const selectedText=field=>field.options?.[field.selectedIndex]?.textContent.trim()||'';
  const selectedAnswer=name=>{
   const extra=fields[name+'Details'];
   const label=selectedText(fields[name]);
   return extra&&!extra.disabled?`${label} (${extra.value.trim()})`:label;
  };
  const hasContactNumber=value=>{
   const parts=value.match(/^(\+?[\d().\s-]+?)(?:\s*(?:ext\.?|x|#)\s*\d{1,8})?$/i);
   const digits=parts?.[1].replace(/\D/g,'').length||0;
   return digits>=7&&digits<=15;
  };
  const buildEnquiryDetails=()=>{
   const details=Object.entries(qualificationLabels).map(([name,label])=>{
    const field=fields[name];
    const answer=name==='website'?websiteAddress(field.value)||'':field.tagName==='SELECT'?selectedAnswer(name):field.value.trim();
    return `${label}: ${answer}`;
   });
   if(!fields.roleDetails.disabled)details.push(`Job title: ${fields.roleDetails.value.trim()}`);
   return details.concat('', 'What they would like help with:', fields.comments.value.trim()).join('\n');
  };
  const refreshReadiness=({deferWebsiteError=false,showEmptyWebsite=false}={})=>{
   if(isLocked()){
    button.disabled=true;
    return false;
   }
   syncDetails();
   for(const [name,field] of Object.entries(fields)){
    if(field.disabled||field.tagName==='SELECT'||name==='website'||name.endsWith('Details'))continue;
    const value=field.value.trim();
    const tooLong=field.maxLength>0&&value.length>field.maxLength;
    field.setCustomValidity(isBlank(value)?'Please complete this field.':tooLong?`Use ${field.maxLength} characters or fewer.`:'');
   }
   if(fields.email.validity.valid&&!fields.email.value.split('@').pop().includes('.')){
    fields.email.setCustomValidity('Enter a complete email address, such as you@dealership.com.');
   }
   if(fields.phone.validity.valid&&!hasContactNumber(fields.phone.value.trim())){
    fields.phone.setCustomValidity('Enter a phone number with 7 to 15 digits, plus an extension if needed.');
   }
   syncWebsite({deferError:deferWebsiteError,showEmpty:showEmptyWebsite});
   if(fields.comments.validity.valid&&buildEnquiryDetails().replace(/\r\n|\r|\n/g,'\r\n').length>2000){
    fields.comments.setCustomValidity('Please shorten your note so we can include your dealership details.');
   }
   for(const [name,id] of Object.entries(fieldFeedback)){
    const field=fields[name];
    const feedback=document.getElementById(id);
    const message=field.value.trim()&&!field.validity.valid?field.validationMessage:'';
    if(feedback&&feedback.textContent!==message)feedback.textContent=message;
    markInvalid(field,Boolean(message));
   }
   // Only the three inactive “Other” follow-ups may be absent.
   const ready=Object.values(fields).every(field=>{
    if(field.disabled)return conditionalDetails.some(({select,detail,trigger})=>
     detail===field&&select.value!==trigger);
    return !isBlank(field.value)&&field.validity.valid;
   });
   button.disabled=!ready;
   return ready;
  };
  form.addEventListener('input',()=>refreshReadiness({deferWebsiteError:true}));
  form.addEventListener('change',()=>refreshReadiness());
  form.addEventListener('focusin',()=>refreshReadiness({deferWebsiteError:true}));
  for(const {select,detail,trigger} of conditionalDetails){
   select.addEventListener('change',()=>{
    refreshReadiness();
    if(select.value===trigger&&!detail.disabled&&document.activeElement===select)detail.focus();
   });
  }
  fields.website.addEventListener('blur',()=>refreshReadiness());
  window.addEventListener('pageshow',()=>refreshReadiness());
  form.addEventListener('reset',()=>requestAnimationFrame(()=>refreshReadiness()));
  const submit=async event=>{
   event?.preventDefault();
   event?.stopImmediatePropagation();
   if(state==='pending'||state==='sent')return;
   if(!refreshReadiness({showEmptyWebsite:true}))return;
   for(const field of Object.values(fields)){
    if(!field.disabled&&field.tagName!=='SELECT')field.value=field.value.trim();
   }
   const payload=new FormDataClass();
   payload.append('SingleLine',fields.name.value);
   payload.append('Email',fields.email.value);
   payload.append('SingleLine1',fields.dealership.value);
   payload.append('SingleLine2',fields.roleDetails.disabled?selectedText(fields.role):fields.roleDetails.value);
   payload.append('SingleLine3',selectedText(fields.priority));
   // Keep the existing Zoho field mapping. The inbox receives all qualification answers in the notes.
   payload.append('MultiLine',buildEnquiryDetails());
   payload.append('zf_referrer_name','driveforma.ai');
   payload.append('zf_redirect_url','');
   payload.append('zc_gad','');
   const aborter=AbortControllerClass?new AbortControllerClass():null;
   const timeout=setTimeout(()=>aborter?.abort(),options.timeoutMs||30000);
   paint('pending');
   say('Sending your request…');
   try{
    const response=await request('/api/walkthrough',{method:'POST',body:payload,credentials:'omit',redirect:'follow',cache:'no-store',signal:aborter?.signal});
    const html=await response.text();
    if(!response.ok||await verifyReceipt({response,html})!==true)throw new Error('Receipt not confirmed');
    paint('sent');
    say('Thank you. Your walkthrough request has been received.');
   }catch{
    paint('error');
    say('We couldn’t confirm receipt. Please try again.',true);
   }finally{
    clearTimeout(timeout);
   }
  };
  // Capture prevents the former mail-app submit handler from also processing this event.
  form.addEventListener('submit',submit,{capture:true});
  paint('idle');
  const controller={submit,get state(){return state;}};
  form.walkthroughSubmitV119=controller;
  return controller;
 };
 window.DriveformaWalkthroughSubmitV119={attach:createController};
 createController(document.querySelector('#walkthrough-form'));
})();
