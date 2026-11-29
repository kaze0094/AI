import {useCallback,useLayoutEffect,useRef,type RefObject} from 'react';
import {gsap} from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';
import './v6-motion.css';
gsap.registerPlugin(ScrollTrigger);
type Options={mode:'explore'|'live';sceneId:string;mission:string;sequenceKey:string};
type Family='marble'|'editorial'|'flow'|'fracture'|'horizon'|'laboratory';
const games=new Set(['A02','A03','B05','C01','C04','C05','C06','D04']);
const major=new Set(['H03','A01','B01','C01','D01','END']);
const kinetic=new Set(['H02','H03','A01','A06','B01','B03','B06','C02','C07','D01','D05','END']);
const pinned=new Set(['H03','A01','B02','D01']);
function sceneId(el:Element){return [...el.classList].find(x=>x.startsWith('scene-')&&x!=='scene-body'&&x!=='scene-heading')?.slice(6)||el.closest<HTMLElement>('[data-scene]')?.dataset.scene||''}
function family(id:string):Family{if(games.has(id))return 'laboratory';if(['H01','H03'].includes(id))return 'marble';if(['A06','C02','C03','C07'].includes(id))return 'fracture';if(['B02','B03','A05'].includes(id))return 'flow';if(['D01','D05','END'].includes(id))return 'horizon';return 'editorial'}
function depth(el:HTMLElement,index:number){const n=Number(el.dataset.depth);return Number.isFinite(n)&&el.dataset.depth!==undefined?n:[.12,.3,.7,.42,.9][index%5]}
/** Entry/exit choreography for the same scene components in both modes. No motion changes academic/game state. */
export function useCinematicMotion(rootRef:RefObject<HTMLDivElement|null>,options:Options){
 const latest=useRef(options);latest.current=options;
 const entry=useRef<gsap.core.Timeline|null>(null),exit=useRef<gsap.core.Timeline|null>(null),curtain=useRef<HTMLDivElement|null>(null);
 const pending=useRef<null|(()=>void)>(null),skipEntry=useRef(false),disposed=useRef(false);
 const reduced=()=>typeof matchMedia==='function'&&matchMedia('(prefers-reduced-motion: reduce)').matches;
 const settleCurtain=()=>{if(curtain.current)gsap.set(curtain.current,{clearProps:'all'});curtain.current?.classList.remove('is-moving')};
 const finishMotion=useCallback(()=>{entry.current?.progress(1);entry.current?.pause();const commit=pending.current;pending.current=null;exit.current?.kill();exit.current=null;settleCurtain();if(commit){skipEntry.current=true;commit()}},[]);
 const transitionTo=useCallback((callback:()=>void,destination?:{id:string;mission:string;title:string})=>{
  if(disposed.current)return;
  if(latest.current.mode==='explore'||reduced()||!curtain.current){finishMotion();callback();return}
  // While the curtain is entering, retain only the latest request. Its callback runs once at the masked midpoint.
  if(pending.current&&exit.current?.isActive()){pending.current=callback;return}
  entry.current?.progress(1).pause();exit.current?.kill();pending.current=callback;
  const el=curtain.current,f=family(latest.current.sceneId);el.className=`transition-curtain transition-${f} is-moving`;el.dataset.mission=latest.current.mission;
  const chapter = destination && destination.mission !== latest.current.mission;
  el.toggleAttribute('data-chapter', Boolean(chapter));
  el.dataset.destination = destination?.mission || '';
  const card = el.querySelector<HTMLElement>('.chapter-intertitle');
  if (card && destination) {
   card.replaceChildren();
   const label = document.createElement('small');
   label.textContent = /^[A-D]$/.test(destination.mission) ? 'Mission ' + destination.mission : '';
   const title = document.createElement('strong');
   title.textContent = destination.title;
   card.append(label, title);
  }
  const vertical=f==='editorial'||f==='horizon';
  if (chapter) {
   gsap.set(el,{opacity:0,visibility:'visible',scale:1});
   const tl = gsap.timeline({onComplete:()=>{exit.current=null;settleCurtain()}});
   exit.current = tl;
   tl.to(el,{opacity:1,duration:.17})
     .call(()=>{const action=pending.current;pending.current=null;if(action&&!disposed.current)action()})
     .to(el,{opacity:0,duration:.23},'+=.36');
   return;
  }
  gsap.set(el,{opacity:1,visibility:'visible',scaleX:vertical?1:0,scaleY:vertical?0:1,transformOrigin:vertical?'50% 100%':'0% 50%'});
  const tl=gsap.timeline({onComplete:()=>{exit.current=null;settleCurtain()}});exit.current=tl;
  tl.to(el,{scaleX:1,scaleY:1,duration:.3,ease:'power3.inOut'})
   .call(()=>{const action=pending.current;pending.current=null;if(action&&!disposed.current)action()})
   .set(el,{transformOrigin:vertical?'50% 0%':'100% 50%'})
   .to(el,{scaleX:vertical?1:0,scaleY:vertical?0:1,duration:.38,ease:'power3.inOut'},'+=.025');
 },[finishMotion]);
 useLayoutEffect(()=>{
  disposed.current=false;const el=document.createElement('div');el.className='transition-curtain';el.setAttribute('aria-hidden','true');const card=document.createElement('div');card.className='chapter-intertitle';el.append(card);document.body.appendChild(el);curtain.current=el;
  return()=>{disposed.current=true;pending.current=null;exit.current?.kill();entry.current?.kill();el.remove();curtain.current=null};
 },[]);
 useLayoutEffect(()=>{
  const root=rootRef.current;if(!root)return;
  const restorers:(()=>void)[]=[];const listeners:(()=>void)[]=[];
  const selected=options.mode==='live'?[...root.querySelectorAll<HTMLElement>('.live-stage .scene')]:[...root.querySelectorAll<HTMLElement>('.chapter .scene')];
  const ctx=gsap.context(()=>{
   if(reduced()||skipEntry.current){skipEntry.current=false;return}
   selected.forEach((scene)=>{
    const id=sceneId(scene),f=family(id),calm=games.has(id),layers=[...scene.querySelectorAll<HTMLElement>('.art-element[data-depth],.art-layer')];
    scene.dataset.motionFamily=f;
    const h=scene.querySelector<HTMLElement>('.scene-heading h1');
    let words:HTMLElement[]=kinetic.has(id)?[...scene.querySelectorAll<HTMLElement>('.scene-heading h1 .kinetic-word')]:[];
    if(h&&kinetic.has(id)&&!h.querySelector('span')){
     const text=h.textContent||'',oldLabel=h.getAttribute('aria-label');h.setAttribute('aria-label',text);h.textContent='';
     text.split(/\s+/).forEach((word,i)=>{if(i)h.appendChild(document.createTextNode(' '));const wrap=document.createElement('span');wrap.className='motion-word-mask';wrap.setAttribute('aria-hidden','true');const inner=document.createElement('span');inner.className='motion-word';inner.textContent=word;wrap.appendChild(inner);h.appendChild(wrap);words.push(inner)});
     restorers.push(()=>{h.textContent=text;if(oldLabel===null)h.removeAttribute('aria-label');else h.setAttribute('aria-label',oldLabel)});
    }
    const content=[...scene.querySelectorAll<HTMLElement>('.scene-content,.game,.game-shell,.atlas,.mission-conclusion,.scene-source,.scene-question')].filter((el,_,all)=>!all.some(other=>other!==el&&other.contains(el))); 
    const tl=gsap.timeline({paused:options.mode==='explore',defaults:{ease:'power3.out'}});
    const duration=major.has(id)?1.15:calm?.55:.86;
    // Each actual art layer gets a separate transform, direction, mask and timing. No container parallax shortcut.
    layers.forEach((layer,i)=>{
     const d=Math.max(.05,Math.abs(depth(layer,i))),foreground=d>=.55;
     const offset=(i%2?-1:1)*(calm?8:30+42*d);
     if(f==='fracture')tl.from(layer,{x:offset*1.25,y:foreground?-20*d:9,rotation:(i%2?1:-1)*2*d,autoAlpha:0,duration:duration*.85},Math.min(i,6)*.035);
     else if(f==='flow')tl.from(layer,{x:-offset*1.3,clipPath:foreground?'inset(0 100% 0 0)':'inset(0 0 0 0)',autoAlpha:0,duration},Math.min(i,6)*.035);
     else if(f==='horizon')tl.from(layer,{y:24*d,scale:foreground?1.055:1.025,autoAlpha:0,duration},Math.min(i,6)*.04);
     else if(f==='marble')tl.from(layer,{y:foreground?60*d:-15*d,x:foreground?offset*.3:0,scale:foreground?1.08:1.035,autoAlpha:0,duration},Math.min(i,6)*.04);
     else tl.from(layer,{x:offset*.6,y:foreground?18:0,clipPath:foreground?'inset(0 0 100% 0)':'inset(0 0 0 0)',autoAlpha:0,duration},Math.min(i,6)*.035);
    });
    if(words.length)tl.from(words,{yPercent:f==='fracture'?-105:110,rotation:f==='marble'?3:0,duration:.65,stagger:.045,ease:'power4.out'},calm?.03:.12);
    else if(h)tl.from(h,{x:f==='flow'?-25:0,y:f==='editorial'?0:12,autoAlpha:0,duration:.5},.08);
    if(content.length)tl.from(content,{y:calm?7:15,autoAlpha:0,duration:calm?.32:.48,stagger:.035},calm?.08:.25);
    // A finite entry timeline always ends at a stable state and never advances a scene.
    if(options.mode==='live'){entry.current=tl;tl.play()}
    else {
     const chapter=scene.closest<HTMLElement>('.chapter');if(!chapter)return;
     ScrollTrigger.create({trigger:chapter,start:'top 85%',onEnter:()=>tl.play(),onEnterBack:()=>tl.progress(1),once:false});
     layers.forEach((layer,i)=>{const d=depth(layer,i);gsap.to(layer,{yPercent:calm?0:(i%2?1:-1)*d*9,xPercent:calm?0:(i%3-1)*d*2,ease:'none',scrollTrigger:{trigger:chapter,start:'top bottom',end:'bottom top',scrub:.6}})});
     // Only four story beats pin, and only for 0.30 viewport; no evidence/game interaction is pinned.
     if(pinned.has(id)&&innerWidth>900&&getComputedStyle(scene).position!=='sticky')ScrollTrigger.create({trigger:chapter,start:'top top',end:()=>`+=${Math.round(innerHeight*.3)}`,pin:scene,pinSpacing:true,anticipatePin:1,invalidateOnRefresh:true});
    }
    if(!calm&&layers.length){
     let raf=0;const move=(e:PointerEvent)=>{if(options.mode==='live'&&entry.current?.isActive())return;cancelAnimationFrame(raf);raf=requestAnimationFrame(()=>{const box=scene.getBoundingClientRect();if(box.width<1||box.height<1)return;const x=Math.max(-.5,Math.min(.5,(e.clientX-box.left)/box.width-.5)),y=Math.max(-.5,Math.min(.5,(e.clientY-box.top)/box.height-.5));layers.forEach((layer,i)=>{const d=depth(layer,i);layer.style.setProperty('--motion-depth-x',`${x*d*20}px`);layer.style.setProperty('--motion-depth-y',`${y*d*12}px`)});});};
     const leave=()=>layers.forEach(layer=>{layer.style.setProperty('--motion-depth-x','0px');layer.style.setProperty('--motion-depth-y','0px')});
     scene.addEventListener('pointermove',move,{passive:true});scene.addEventListener('pointerleave',leave);
     listeners.push(()=>{cancelAnimationFrame(raf);scene.removeEventListener('pointermove',move);scene.removeEventListener('pointerleave',leave);layers.forEach(layer=>{layer.style.removeProperty('--motion-depth-x');layer.style.removeProperty('--motion-depth-y')})});
    }
   });
  },root);
  return()=>{listeners.forEach(fn=>fn());ctx.revert();restorers.forEach(fn=>fn());entry.current=null};
 // In exploration, IntersectionObserver updates sceneId while the same chapter set remains mounted. Keep its scroll timelines intact.
 },[rootRef,options.mode,options.mode==='live'?options.sceneId:'exploration',options.sequenceKey]);
 return {finishMotion,transitionTo};
}
