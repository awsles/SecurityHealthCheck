"use strict";
(() => {
 const control=document.getElementById('history-load'), status=document.getElementById('history-privacy-status');
 const images=[...document.querySelectorAll('.history-image')];let enabled=false;
 for(const image of images){
  const credit=image.closest('figure').querySelector('.history-image-credit');
  image.dataset.originalCredit=credit?.textContent||'';
  image.addEventListener('error',()=>{
   if(!enabled||!image.hasAttribute('src')||image.hidden)return;
   const alternatives=(image.dataset.remaining||'').split('|').filter(Boolean),next=alternatives.shift();
   if(next){image.dataset.remaining=alternatives.join('|');if(credit)credit.textContent=next.includes('cdn.sanity.io')?'National Galleries of Scotland discovery image, via The Art Newspaper.':'National Galleries of Scotland discovery photograph.';image.src=next;return;}
   image.hidden=true;image.nextElementSibling.hidden=false;image.nextElementSibling.textContent='Image unavailable — open source ↗';
  });
 }
 function update(){
  for(const image of images){
   const credit=image.closest('figure').querySelector('.history-image-credit');if(credit)credit.textContent=image.dataset.originalCredit;
   const fallback=image.nextElementSibling;
   if(enabled){image.dataset.remaining=image.dataset.alternatives||'';image.hidden=false;fallback.hidden=true;image.src=image.dataset.src;}
   else{image.hidden=true;image.removeAttribute('src');fallback.hidden=false;fallback.textContent='Open original source ↗';}
  }
  control.setAttribute('aria-pressed',String(enabled));control.textContent=enabled?'Hide external images':'Load external images';status.textContent=enabled?'External images enabled for this page.':'External images are not loaded.';
 }
 if(control){control.hidden=false;control.addEventListener('click',()=>{enabled=!enabled;update();});}
 document.addEventListener('keydown',event=>{if(event.key==='Escape'&&window.parent!==window)window.parent.postMessage('shc-history-close','*');});
})();
