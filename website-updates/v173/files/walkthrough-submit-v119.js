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
  const fieldNames=['name','email','dealership','role','priority','comments',...Object.keys(qualificationLabels)];
  const fields=Object.fromEntries(fieldNames.map(name=>[name,form.elements.namedItem(name)]));
  const button=form.querySelector('button[type="submit"]');
  const status=form.querySelector('#form-status');
  if(!button||!status||Object.values(fields).some(field=>!field))return null;
  button.disabled=false;
  const controls=[...form.querySelectorAll('input,select,textarea,button')];
  const initialDisabled=new Map(controls.map(control=>[control,control.disabled]));
  const buttonLabel=button.querySelector('.booking-text')||button;
  const idleLabel=buttonLabel.textContent.trim()||'Request a walkthrough';
  const verifyReceipt=options.verifyReceipt||verifyNativeReceipt;
  const request=options.fetch||window.fetch.bind(window);
  const FormDataClass=options.FormData||window.FormData;
  const AbortControllerClass=options.AbortController||window.AbortController;
  let state='idle';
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
  const paint=next=>{
   state=next;
   form.dataset.submitState=state;
   form.setAttribute('aria-busy',String(state==='pending'));
   const locked=state==='pending'||state==='sent';
   controls.forEach(control=>{control.disabled=locked||initialDisabled.get(control);});
   buttonLabel.textContent=state==='pending'?'Sending…':state==='sent'?'Sent':idleLabel;
  };
  const selectedText=field=>field.options?.[field.selectedIndex]?.textContent.trim()||'';
  const isWebsite=value=>{
   if(value.toLowerCase()==='no public website')return true;
   if(/\s/.test(value))return false;
   try{
    const url=new URL(/^https?:\/\//i.test(value)?value:'https://'+value);
    return url.hostname.includes('.')&&!url.username&&!url.password;
   }catch{
    return false;
   }
  };
  const hasContactNumber=value=>{
   const parts=value.match(/^(\+?[\d().\s-]+?)(?:\s*(?:ext\.?|x|#)\s*\d{1,8})?$/i);
   const digits=parts?.[1].replace(/\D/g,'').length||0;
   return digits>=7&&digits<=15;
  };
  const buildEnquiryDetails=()=>{
   const details=Object.entries(qualificationLabels).map(([name,label])=>{
    const field=fields[name];
    const answer=field.tagName==='SELECT'?selectedText(field):field.value;
    return `${label}: ${answer}`;
   });
   return details.concat('', 'What they would like help with:', fields.comments.value).join('\n');
  };
  const validate=()=>{
   for(const field of Object.values(fields)){
    if(field.tagName==='SELECT')continue;
    field.value=field.value.trim();
    const tooLong=field.maxLength>0&&field.value.length>field.maxLength;
    field.setCustomValidity(!field.value?'Please complete this field.':tooLong?`Use ${field.maxLength} characters or fewer.`:'');
   }
   if(fields.phone.validity.valid&&!hasContactNumber(fields.phone.value)){
    fields.phone.setCustomValidity('Enter a phone number with 7 to 15 digits, plus an extension if needed.');
   }
   if(fields.website.validity.valid&&!isWebsite(fields.website.value)){
    fields.website.setCustomValidity('Enter a website such as www.yourdealership.com, or enter No public website.');
   }
   if(fields.comments.validity.valid&&buildEnquiryDetails().replace(/\r\n|\r|\n/g,'\r\n').length>2000){
    fields.comments.setCustomValidity('Please shorten your note so we can include your dealership details.');
   }
   return form.reportValidity();
  };
  Object.values(fields).forEach(field=>{
   field.addEventListener('input',()=>field.setCustomValidity(''));
   field.addEventListener('change',()=>field.setCustomValidity(''));
  });
  const submit=async event=>{
   event?.preventDefault();
   event?.stopImmediatePropagation();
   if(state==='pending'||state==='sent')return;
   if(!validate())return;
   const payload=new FormDataClass();
   payload.append('SingleLine',fields.name.value);
   payload.append('Email',fields.email.value);
   payload.append('SingleLine1',fields.dealership.value);
   payload.append('SingleLine2',selectedText(fields.role));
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
