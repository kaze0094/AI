import {useEffect,useRef} from 'react';
import './art.css';
/** Original architectural/editorial illustration. Never documentary footage. */
export function Art({mission='',id='H01'}:{mission?:string;id?:string}){
 const host=useRef<HTMLDivElement>(null);
 const analytical=['A03','A04','A05','B03','B05','C01','C02','C04','C05','C06','D03','D04'].includes(id);
 const ending=id==='END'||id==='D05';
 const tone=ending?'ending':mission==='D'?'recovery':mission==='C'?'pressure':mission==='B'?'rescue':mission==='A'?'investigation':'opening';
 useEffect(()=>{
  if(window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  let frame=0;
  const move=(e:PointerEvent)=>{cancelAnimationFrame(frame);frame=requestAnimationFrame(()=>{host.current?.style.setProperty('--art-x',`${(e.clientX/innerWidth-.5)*18}px`);host.current?.style.setProperty('--art-y',`${(e.clientY/innerHeight-.5)*12}px`);});};
  window.addEventListener('pointermove',move,{passive:true});
  return()=>{window.removeEventListener('pointermove',move);cancelAnimationFrame(frame);};
 },[]);
 const base=import.meta.env.BASE_URL;
 return <div ref={host} className={`cinematic-art art-${tone} ${analytical?'art-analytical':''} art-scene-${id}`} aria-hidden="true">
  <div className="art-atmosphere art-layer"/>
  <svg className="art-cartography art-layer" viewBox="0 0 1000 900" fill="none"><g stroke="currentColor" strokeWidth=".7"><path d="M310 60l70 90-42 68 73 54-8 64 90 69-18 80 67 43-58 71 15 53 65 68-47 30-82-66-39-47-43-21 38-49-39-48 10-49-56-52-36-13-34-66 21-73-18-58 39-49-17-54Z"/><path d="M339 400l-44 39 44 47-15 59 56 52-8 59-45 14-51-68-42-23-39-87 39-48 15-58 53-28M514 732l78 18 62-6 83 38-9 16-110-9-75 3-39-21Z"/><path d="M586 491l17 8-9 20-19-11ZM622 568l10 10-6 20-15-9ZM665 621l15 5-7 16-10-7ZM544 570l17 10-8 16-17-8ZM591 628l16 5-2 14-19-2Z"/></g><g stroke="currentColor" opacity=".25"><path d="M0 200H1000M0 400H1000M0 600H1000M0 800H1000M200 0V900M400 0V900M600 0V900M800 0V900"/></g><circle cx="423" cy="457" r="8" stroke="currentColor"/><circle cx="423" cy="457" r="2" fill="currentColor"/><path d="M431 450L610 312H750" stroke="currentColor"/><text x="620" y="300" fill="currentColor" fontFamily="monospace" fontSize="12" letterSpacing="4">ATHENS</text></svg>
  <div className="art-year art-layer">{ending?'RECOVERY':mission==='C'?'RISK':mission==='B'?'€':mission==='D'?'REBUILD':'2009'}</div>
  {!analytical&&<img className="art-document art-layer" src={`${base}art/case-document.svg`} alt=""/>}
  <img className="art-acropolis art-layer" src={`${base}art/acropolis-study.svg`} alt=""/>
  {(mission==='D'||ending)&&<img className="art-olive art-layer" src={`${base}art/olive-study.svg`} alt=""/>}
  {mission==='C'&&<svg className="art-fracture art-layer" viewBox="0 0 1000 1000"><path d="M760 0L710 185 753 216 620 387 663 422 530 620 571 655 430 1000" stroke="currentColor" strokeWidth="2" fill="none"/><path d="M753 216L829 254M620 387L550 330M530 620L453 600" stroke="currentColor" fill="none"/></svg>}
  <div className="art-bottom-veil"/>
  <span className="art-caption">ATHENS / ORIGINAL ARCHITECTURAL ILLUSTRATION</span>
 </div>;
}
export default Art;
