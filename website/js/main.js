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
const quiz=document.querySelector('#fraud-quiz');
if(quiz){
 const feedback=document.querySelector('#fraud-feedback');
 const advice='Use an established, trusted contact method to confirm unexpected changes before paying.';
 const responses={pay:'Changing payment details without independent verification could expose the business to fraud.',reply:'Replying to the same email is not independent verification.',domain:'Checking the sender’s email domain is a useful first step, but it is not sufficient. Sender addresses can be spoofed, lookalike domains can be used, and even a genuine mailbox can be compromised.',verify:'Independent verification is the safer response.'};
 quiz.hidden=false;document.querySelector('#fraud-fallback').hidden=true;
 const clear=()=>{feedback.replaceChildren();feedback.className='';};
 quiz.addEventListener('submit',e=>{
  e.preventDefault();const answer=new FormData(quiz).get('response');if(!Object.hasOwn(responses,answer))return;
  feedback.className=answer==='verify'?'correct':'caution';feedback.replaceChildren();
  if(answer==='verify'){const strong=document.createElement('strong');strong.textContent='Correct.';feedback.append(strong, ' ');}
  feedback.append(responses[answer]+' '+advice);
 });
 quiz.addEventListener('change',clear);quiz.addEventListener('reset',clear);
}
