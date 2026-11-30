"use strict";
(() => {
 const control=document.getElementById('history-load'), status=document.getElementById('history-privacy-status');
 const images=[...document.querySelectorAll('.history-image')];let enabled=false;
 for(const image of images){
  const credit=image.closest('figure').querySelector('.history-image-credit');
  image.addEventListener('error',()=>{
   if(!enabled||!image.hasAttribute('src')||image.hidden)return;
   const alternatives=(image.dataset.remaining||'').split('|').filter(Boolean),next=alternatives.shift();
   if(next){image.dataset.remaining=alternatives.join('|');if(credit)credit.textContent=next.includes('cdn.sanity.io')?'National Galleries of Scotland discovery image, via The Art Newspaper.':'National Galleries of Scotland discovery photograph.';image.src=next;return;}
   image.hidden=true;image.nextElementSibling.hidden=false;image.nextElementSibling.textContent='Image unavailable — open source ↗';
  });
 }
 function showImages(){
  if(enabled)return;
  enabled=true;
  for(const image of images){
   image.dataset.remaining=image.dataset.alternatives||'';
   image.hidden=false;image.nextElementSibling.hidden=true;image.src=image.dataset.src;
  }
  control.hidden=true;
  if(status)status.hidden=true;
  // Move keyboard focus away from the now-hidden button.
  const heading=document.querySelector('.history-body h2');
  if(heading){heading.setAttribute('tabindex','-1');heading.focus({preventScroll:true});}
 }
 if(control){control.hidden=false;control.addEventListener('click',showImages,{once:true});}
 document.addEventListener('keydown',event=>{if(event.key==='Escape'&&window.parent!==window)window.parent.postMessage('shc-history-close','*');});
})();
