"use strict";
// All enquiry processing is local. No fetch, persistence, analytics or automatic sending.
function initEnquiry(scope=document){
 for(const form of scope.querySelectorAll('[data-enquiry-form]')){
  if(form.dataset.ready)return;form.dataset.ready='true';
  const get=key=>form.querySelector('[data-field="'+key+'"]');
  const result=form.querySelector('[data-enquiry-result]'), message=form.querySelector('[data-enquiry-message]'), mail=form.querySelector('[data-enquiry-mail]'), status=form.querySelector('[data-enquiry-status]');
  const address='enquiries@securityhealthcheck.org',subject='Security Health Check enquiry';
  const clear=()=>{result.hidden=true;message.value='';mail.setAttribute('href','mailto:'+address);status.textContent='';};
  form.addEventListener('input',e=>{if(e.target===message)return;clear();});
  form.addEventListener('change',e=>{if(e.target!==message)clear();});
  form.addEventListener('reset',clear);
  form.addEventListener('submit',e=>{
   e.preventDefault();
   if(!form.reportValidity())return;
   for(const key of ['name','company']){const input=get(key);if(!input.value.trim()){status.textContent='Please enter your '+key+'.';input.focus();return;}}
   const val=key=>get(key).value.trim();
   const interests=[...form.querySelectorAll('input[type=checkbox]:checked')].map(el=>el.value);
   message.value=[subject,'','Name: '+val('name'),'Company: '+val('company'),'Email: '+val('email'),'Organization size: '+(val('size')||'Not specified'),'Interested in: '+(interests.join(', ')||'Not specified'),'','Additional information:',val('notes')||'Not provided'].join('\n');
   const body=message.value.replace(/\r?\n/g,'\r\n');
   // Fixed recipient and subject; encode the entire user-controlled body.
   const uri='mailto:'+address+'?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(body);
   mail.href=uri;result.hidden=false;status.textContent='Draft prepared. Nothing has been sent.';
   message.focus();
  });
  form.querySelector('[data-enquiry-copy]').addEventListener('click',async()=>{
   try{await navigator.clipboard.writeText(message.value);status.textContent='Enquiry copied. Paste it into your email application.';}
   catch{message.focus();message.select();status.textContent='Copy is unavailable here. The message is selected; use your device’s copy command.';}
  });
  form.hidden=false;const fallback=form.parentElement.querySelector('[data-enquiry-fallback]');if(fallback)fallback.hidden=true;
 }
}
initEnquiry();
