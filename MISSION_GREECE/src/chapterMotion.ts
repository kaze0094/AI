import { gsap } from 'gsap';
import './chapter-motion.css';

type Destination = { id:string; mission:string; title:string };
const artRoot = import.meta.env.BASE_URL + 'art/';
const chapters = {
  A: { art:'v6/marble-reflection.webp', direction:1, mask:'inset(0 100% 0 0)', release:'inset(0 0 0 100%)' },
  B: { art:'v6/euro-ribbon.svg', direction:-1, mask:'inset(0 0 0 100%)', release:'inset(0 100% 0 0)' },
  C: { art:'v6/fractured-institution.webp', direction:1, mask:'polygon(0 0,0 0,-18% 100%,0 100%)', release:'polygon(118% 0,118% 0,100% 100%,100% 100%)' },
  D: { art:'v6/mediterranean-recovery.svg', direction:-1, mask:'inset(100% 0 0 0)', release:'inset(0 0 100% 0)' },
  H: { art:'acropolis-study.svg', direction:1, mask:'inset(0 50% 0 50%)', release:'inset(50% 0 50% 0)' },
  END: { art:'v6/mediterranean-recovery.svg', direction:1, mask:'inset(94% 0 0 0)', release:'inset(0 0 100% 0)' },
};

export function chapterPass(shell:HTMLElement, destination:Destination, commit:()=>void, end:()=>void) {
  const key=destination.id==='END'?'END':destination.mission;
  const look=chapters[key as keyof typeof chapters] ?? chapters.H;
  shell.dataset.destination=key;
  const card=shell.querySelector<HTMLElement>('.chapter-intertitle')!;
  const image=document.createElement('img');
  image.src=artRoot+look.art;image.alt='';image.className='chapter-subject';
  const light=document.createElement('i');light.className='chapter-exposure';
  const copy=document.createElement('div');copy.className='chapter-copy';
  const label=document.createElement('small');
  label.textContent=/^[A-D]$/.test(key)?'Mission '+key:'';
  const title=document.createElement('strong');title.textContent=destination.title;
  copy.append(label,title);card.replaceChildren(image,light,copy);
  const open=key==='C'?'polygon(0 0,118% 0,100% 100%,0 100%)':'inset(0% 0% 0% 0%)';
  gsap.set(shell,{scale:1,opacity:1,visibility:'visible',clipPath:look.mask});
  const tl=gsap.timeline({onComplete:end});
  tl.to(shell,{clipPath:open,duration:.28,ease:'power2.inOut'},0)
    .call(commit,[],.29)
    .fromTo(image,{xPercent:look.direction*7,yPercent:key==='D'?8:2,scale:1.16},
      {xPercent:look.direction*-1,yPercent:0,scale:1,duration:1.08,ease:'power3.out'},.04)
    .fromTo(light,{xPercent:-look.direction*13,opacity:.24},{xPercent:look.direction*8,opacity:.78,duration:.7,ease:'sine.inOut'},.03)
    .fromTo(copy,{y:13,clipPath:'inset(0 0 100% 0)'},{y:0,clipPath:'inset(0 0 -5% 0)',duration:.36,ease:'power3.out'},.15)
    .to(shell,{clipPath:look.release,duration:.36,ease:'power3.inOut'},.74);
  return tl;
}
