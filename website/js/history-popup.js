"use strict";
(() => {
 const opener=document.querySelector('[data-history-popup]');
 if(!opener||typeof HTMLDialogElement==='undefined'||typeof HTMLDialogElement.prototype.showModal!=='function')return;
 const dialog=document.createElement('dialog');dialog.className='history-dialog';dialog.setAttribute('aria-label','The Art of Looking Closer');
 const bar=document.createElement('div');bar.className='history-dialog-bar';
 const direct=document.createElement('a');direct.href=opener.href;direct.target='_blank';direct.rel='noopener noreferrer';direct.textContent='Open history page separately ↗';
 const close=document.createElement('button');close.className='button primary';close.type='button';close.textContent='Close page preview ×';close.autofocus=true;
 bar.append(direct,close);dialog.append(bar);document.body.append(dialog);
 let frame=null;
 opener.addEventListener('click',event=>{
  if(event.defaultPrevented||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey||event.button!==0)return;
  event.preventDefault();
  if(dialog.open)return;
  frame=document.createElement('iframe');frame.className='history-dialog-frame';frame.title='The Art of Looking Closer';frame.referrerPolicy='no-referrer';frame.src=opener.getAttribute('href');dialog.append(frame);dialog.showModal();close.focus();
 });
 close.addEventListener('click',()=>dialog.close());
 dialog.addEventListener('close',()=>{if(frame)frame.remove();frame=null;opener.focus({preventScroll:true});});
 window.addEventListener('message',event=>{if(frame&&event.source===frame.contentWindow&&event.data==='shc-history-close'&&dialog.open)dialog.close();});
})();
