"use strict";
(() => {
 const root=document.documentElement, story=document.querySelector('#approach');if(!story)return;
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');const hero=document.querySelector('.hero');const stage=story.querySelector('.story-stage');const steps=[...story.querySelectorAll('[data-story-step]')];const resume=document.querySelector('#resume-story');const chain=document.querySelector('.risk-chain');const report=document.querySelector('#results .report');
 let manual=false, frame=0, current=-1;
 const clamp=x=>Math.max(0,Math.min(1,x));
 const visibleProgress=(el,start=.85,end=.25)=>{const r=el.getBoundingClientRect();const vh=window.innerHeight;return clamp((vh*start-r.top)/(vh*(start-end)+Math.min(r.height, vh)*.25));};
 function update(){frame=0;if(reduced.matches)return;
   const vh=window.innerHeight;
   if(hero){const r=hero.getBoundingClientRect();hero.style.setProperty('--hero-drift',`${clamp(-r.top/Math.max(1,r.height))*12}px`);}
   const sr=story.getBoundingClientRect();const p=innerWidth>900?clamp((vh*.08-sr.top)/Math.max(vh*.45,sr.height-vh*.25)):clamp((vh*.80-stage.getBoundingClientRect().top)/(vh*.70));
   if(!manual){let index=0;
     if(root.dataset.motionLayout==='pinned'&&innerWidth>900&&innerHeight>=780){let best=Infinity;steps.forEach((el,i)=>{const r=el.getBoundingClientRect();const distance=Math.abs(r.top+r.height*.35-vh*.52);if(distance<best){best=distance;index=i;}});}
     else {index=Math.min(2,Math.floor(p*3));}
     if(index!==current){current=index;selectLayer(index,false);}
   }
   const effective=manual?Number(story.querySelector('[data-layer][aria-pressed="true"]').dataset.layer):current;
   stage.style.setProperty('--unfold',String(Math.max(0,effective)/2));
   if(chain){const x=visibleProgress(chain,.9,.25);chain.style.setProperty('--chain-progress',x.toFixed(3));chain.querySelectorAll('.risk-node').forEach((n,i)=>n.classList.toggle('reached',x>=i*.29));}
   if(report){const x=visibleProgress(report,.94,.20);report.style.setProperty('--report-progress',x.toFixed(3));report.querySelectorAll('.roadmap-details li').forEach((n,i)=>n.classList.toggle('reached',x>=i*.27));}
 }
 function schedule(){if(!frame)frame=requestAnimationFrame(update);}
 function configure(){root.classList.toggle('motion-ready',!reduced.matches);manual=false;current=-1;resume.hidden=true;if(reduced.matches){selectLayer(0,false);stage.style.removeProperty('--unfold');if(hero)hero.style.removeProperty('--hero-drift');}else schedule();}
 document.addEventListener('shc:manual-layer',()=>{manual=true;resume.hidden=reduced.matches;const b=story.querySelector('[data-layer][aria-pressed="true"]');stage.style.setProperty('--unfold',String(Number(b.dataset.layer)/2));schedule();});
 resume.addEventListener('click',()=>{manual=false;current=-1;resume.hidden=true;schedule();});
 window.addEventListener('scroll',schedule,{passive:true});window.addEventListener('resize',schedule,{passive:true});reduced.addEventListener('change',configure);document.addEventListener('shc:layout-change',()=>{manual=false;current=-1;resume.hidden=true;schedule();});configure();
})();
