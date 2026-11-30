"use strict";
(() => {
 const root=document.documentElement;
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');const hero=document.querySelector('.hero');const chain=document.querySelector('.risk-chain');const report=document.querySelector('#results .report');
 let frame=0;
 const clamp=x=>Math.max(0,Math.min(1,x));
 const visibleProgress=(el,start=.85,end=.25)=>{const r=el.getBoundingClientRect();const vh=window.innerHeight;return clamp((vh*start-r.top)/(vh*(start-end)+Math.min(r.height, vh)*.25));};
 function update(){frame=0;if(reduced.matches)return;
   if(hero){const r=hero.getBoundingClientRect();hero.style.setProperty('--hero-drift',`${clamp(-r.top/Math.max(1,r.height))*10}px`);}
   if(chain){const x=visibleProgress(chain,.94,.20);chain.style.setProperty('--chain-progress',x.toFixed(3));chain.querySelectorAll('.risk-node').forEach((n,i)=>n.classList.toggle('reached',x>=i*.29));}
   if(report){const x=visibleProgress(report,.96,.16);report.style.setProperty('--report-progress',x.toFixed(3));report.querySelectorAll('.roadmap-details li').forEach((n,i)=>n.classList.toggle('reached',x>=i*.27));}
 }
 function schedule(){if(!frame)frame=requestAnimationFrame(update);}
 function configure(){root.classList.toggle('motion-ready',!reduced.matches);if(reduced.matches){if(hero)hero.style.removeProperty('--hero-drift');}else schedule();}
 window.addEventListener('scroll',schedule,{passive:true});window.addEventListener('resize',schedule,{passive:true});reduced.addEventListener('change',configure);configure();
})();
