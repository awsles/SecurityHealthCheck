"use strict";
// Keep original source URLs; a page URL or blocked resource may not decode as an image.
for (const image of document.querySelectorAll('.history-image')) {
 const fallback = () => { image.hidden = true; image.nextElementSibling.hidden = false; };
 image.addEventListener('error', fallback);
 if (image.complete && !image.naturalWidth) fallback();
}
document.addEventListener('keydown', event => {
 if (event.key === 'Escape' && window.parent !== window) window.parent.postMessage('shc-history-close', '*');
});
