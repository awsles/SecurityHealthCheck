"use strict";
const descriptions=['Email domains, websites and internet services form the public-facing boundary of your business.','Employee accounts, permissions and cloud services determine who can access your systems and information.','Devices, confidential information, backups and business processes underpin day-to-day operations.'];
const layerButtons=[...document.querySelectorAll('[data-layer]')];
function selectLayer(index, announce=false){
 if(!Number.isInteger(index)||index<0||index>=descriptions.length)return;
 layerButtons.forEach(el=>el.setAttribute('aria-pressed',String(Number(el.dataset.layer)===index)));
 document.querySelectorAll('[data-diagram]').forEach(el=>el.classList.toggle('active',Number(el.dataset.diagram)===index));
 document.querySelectorAll('[data-story-step]').forEach(el=>el.classList.toggle('active',Number(el.dataset.storyStep)===index));
 const desc=document.querySelector('#layer-description');if(desc){desc.setAttribute('aria-live',announce?'polite':'off');if(desc.textContent!==descriptions[index])desc.textContent=descriptions[index];}
}
layerButtons.forEach(b=>b.addEventListener('click',()=>{selectLayer(Number(b.dataset.layer),true);document.dispatchEvent(new Event('shc:manual-layer'));}));
const consultation=document.querySelector('#consultation');if(consultation){consultation.addEventListener('click',()=>{document.querySelector('#contact-message').hidden=false;consultation.setAttribute('aria-expanded','true');});consultation.setAttribute('aria-controls','contact-message');consultation.setAttribute('aria-expanded','false');}
const quiz=document.querySelector('#fraud-quiz');if(quiz){const feedback=document.querySelector('#fraud-feedback');quiz.hidden=false;document.querySelector('#fraud-fallback').hidden=true;quiz.addEventListener('submit',e=>{e.preventDefault();const answer=new FormData(quiz).get('response');if(!answer)return;feedback.hidden=false;feedback.className=answer==='verify'?'correct':'caution';feedback.textContent=(answer==='verify'?'Correct. Independent verification is the safer response. ':answer==='reply'?'Replying to the same email is not independent verification. ':'Changing payment details without verification could expose the business to fraud. ')+'Use an established, trusted contact method to confirm unexpected changes before paying.';});quiz.addEventListener('reset',()=>{feedback.hidden=true;feedback.textContent='';feedback.className='';});}
