"use strict";
const layerOptions=[...document.querySelectorAll('[data-layer-option]')];
function highlightLayer(index){
 layerOptions.forEach(el=>el.classList.toggle('selected',Number(el.dataset.layerOption)===index));
 document.querySelectorAll('[data-diagram]').forEach(el=>el.classList.toggle('active',Number(el.dataset.diagram)===index));
}
// Native disclosure handles mouse, keyboard and no-script interaction.
// Only an opening selection changes the highlight; closing it leaves the last layer highlighted.
layerOptions.forEach(option=>option.addEventListener('toggle',()=>{
 if(!option.open)return;
 layerOptions.forEach(other=>{if(other!==option)other.open=false;});
 highlightLayer(Number(option.dataset.layerOption));
}));
const consultation=document.querySelector('#consultation');if(consultation){consultation.addEventListener('click',()=>{document.querySelector('#contact-message').hidden=false;consultation.setAttribute('aria-expanded','true');});consultation.setAttribute('aria-controls','contact-message');consultation.setAttribute('aria-expanded','false');}
const quiz=document.querySelector('#fraud-quiz');if(quiz){const feedback=document.querySelector('#fraud-feedback');quiz.hidden=false;document.querySelector('#fraud-fallback').hidden=true;quiz.addEventListener('submit',e=>{e.preventDefault();const answer=new FormData(quiz).get('response');if(!answer)return;feedback.hidden=false;feedback.className=answer==='verify'?'correct':'caution';feedback.textContent=(answer==='verify'?'Correct. Independent verification is the safer response. ':answer==='reply'?'Replying to the same email is not independent verification. ':'Changing payment details without verification could expose the business to fraud. ')+'Use an established, trusted contact method to confirm unexpected changes before paying.';});quiz.addEventListener('reset',()=>{feedback.hidden=true;feedback.textContent='';feedback.className='';});}
