import {useCallback,useLayoutEffect,useRef,type RefObject} from 'react';
import {gsap} from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';
import './v6-motion.css';
import {chapterPass} from './chapterMotion';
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
 const finishMotion=useCallback(()=>{rootRef.current?.querySelectorAll('.scene').forEach(scene=>scene.dispatchEvent(new Event('mission-motion-finish')));entry.current?.progress(1);entry.current?.pause();const commit=pending.current;pending.current=null;exit.current?.kill();exit.current=null;settleCurtain();if(commit){skipEntry.current=true;commit()}},[rootRef]);
 const transitionTo=useCallback((callback:()=>void,destination?:{id:string;mission:string;title:string})=>{
  if(disposed.current)return;
  if(latest.current.mode==='explore'||reduced()||!curtain.current){finishMotion();callback();return}
  entry.current?.progress(1).pause();
  exit.current?.kill();
  pending.current=callback;
  const el=curtain.current;
  const chapter=destination && (destination.mission!==latest.current.mission || destination.id==='END');
  gsap.set(el,{clearProps:'all'});
  el.className='transition-curtain is-moving';
  el.toggleAttribute('data-chapter',Boolean(chapter));
  const commit=()=>{const action=pending.current;pending.current=null;if(!disposed.current)action?.()};
  const end=()=>{exit.current=null;settleCurtain()};
  if(chapter && destination) {
    exit.current=chapterPass(el,destination,commit,end);
    return;
  }
  // An internal page cuts under a short exposure dip; the graph and type keep their axes.
  el.dataset.destination='';
  gsap.set(el,{scale:1,opacity:0,visibility:'visible',backgroundColor:'#101b21'});
  exit.current=gsap.timeline({onComplete:end})
    .to(el,{opacity:1,duration:.14,ease:'sine.in'})
    .call(commit)
    .to(el,{opacity:0,duration:.22,ease:'sine.out'});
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
    const hero=major.has(id);
    const direction=id==='B01'||id==='D01'?-1:1;
    // A single camera direction ties subject, architecture and type to the same cut.
    // Analytical scenes settle immediately so the baseline and moving curves remain legible.
    for(const [i,layer] of layers.entries()){
     if(calm) continue;
     const d=Math.max(.08,Math.abs(depth(layer,i)));
     const distance=hero?48:14;
     tl.from(layer,{x:direction*distance*d,y:(f==='horizon'?22:7)*d,
       duration:hero?.92:.46,ease:'power3.out'},0);
    }
    if(words.length)tl.from(words,{yPercent:hero?89:38,duration:hero?.68:.37,
      stagger:hero?.034:.014,ease:'power3.out'},hero?.12:.03);
    if(content.length)tl.from(content,{y:calm?0:hero?10:4,autoAlpha:0,duration:calm?.15:.37,
      stagger:calm?0:.024,ease:'sine.out'},hero?.15:.015);
    const details= id==='END'?scene.querySelectorAll('.final-lessons li'):
      id==='H03'?scene.querySelectorAll('.atlas-region'):null;
    if(details?.length)tl.from(details,{y:id==='END'?15:9,
      clipPath:'inset(0 0 18% 0)',opacity:.1,duration:.57,stagger:.072,ease:'power3.out'},.20);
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
