"use strict";
// A direct image resource is distinct from the source article hyperlink.
for (const image of document.querySelectorAll('.history-image')) {
 const fallback = () => {
   if (image.hidden) return;
   const alternatives = (image.dataset.alternatives || '').split('|').filter(Boolean);
   const next = alternatives.shift();
   if (next) {
     image.dataset.alternatives = alternatives.join('|');
     const credit = image.closest('figure').querySelector('.history-image-credit');
     if (credit) credit.textContent = next.includes('cdn.sanity.io') ? 'National Galleries of Scotland discovery image, via The Art Newspaper.' : 'National Galleries of Scotland discovery photograph.';
     image.src = next;
     return;
   }
   image.hidden = true; image.nextElementSibling.hidden = false;
 };
 image.addEventListener('error', fallback);
 if (image.complete && !image.naturalWidth) fallback();
}
document.addEventListener('keydown', event => {
 if (event.key === 'Escape' && window.parent !== window) window.parent.postMessage('shc-history-close', '*');
});
