import './art.css';
import { lazy, Suspense, useRef, useState, useEffect } from 'react';
import type { SpatialMission } from './SpatialField';

const SpatialField = lazy(() => import('./SpatialField'));
const spatialScenes: Record<string, SpatialMission> = { H03:'H', H02:'A', A02:'ARCHIVE', A01: 'A', B01: 'B', C03: 'C', D01: 'D' };

type Subject='marble'|'euro'|'fracture'|'coast'|'civic'|'document'|'temple';
type ArtScene={subject:Subject;secondary?:Subject;composition:string;quiet?:boolean};
/** Scene-specific original layered 2D editorial art; never documentary photography. */
export const sceneArt:Record<string,ArtScene>={
 H01:{subject:'marble',secondary:'document',composition:'sculptural-opening'},
 H02:{subject:'civic',secondary:'document',composition:'documentary-warning'},
 H03:{subject:'marble',composition:'atlas-interlude'},
 A01:{subject:'document',secondary:'marble',composition:'archive-desk'},
 A02:{subject:'marble',secondary:'document',composition:'evidence-collage'},
 A03:{subject:'civic',composition:'precision-lab',quiet:true},
 A04:{subject:'document',composition:'editorial-comparison',quiet:true},
 A05:{subject:'euro',composition:'capital-ribbon',quiet:true},
 A06:{subject:'temple',secondary:'document',composition:'sudden-stop'},
 B01:{subject:'euro',secondary:'civic',composition:'financial-intervention'},
 B02:{subject:'civic',secondary:'document',composition:'institutional-timeline'},
 B03:{subject:'euro',composition:'financial-magnitude',quiet:true},
 B04:{subject:'euro',secondary:'coast',composition:'split-futures'},
 B05:{subject:'document',composition:'adjustment-lab',quiet:true},
 B06:{subject:'civic',secondary:'fracture',composition:'rescue-balance'},
 C01:{subject:'fracture',composition:'debt-scale',quiet:true},
 C02:{subject:'document',composition:'debt-equation',quiet:true},
 C03:{subject:'fracture',secondary:'euro',composition:'four-risks'},
 C04:{subject:'document',secondary:'euro',composition:'household-today',quiet:true},
 C05:{subject:'euro',secondary:'document',composition:'household-tomorrow',quiet:true},
 C06:{subject:'fracture',secondary:'civic',composition:'institutional-loop',quiet:true},
 C07:{subject:'fracture',composition:'risk-verdict'},
 D01:{subject:'coast',secondary:'fracture',composition:'recovery-threshold'},
 D02:{subject:'civic',secondary:'coast',composition:'policy-pathways'},
 D03:{subject:'coast',composition:'growth-lab',quiet:true},
 D04:{subject:'coast',composition:'recovery-allocation',quiet:true},
 D05:{subject:'coast',secondary:'civic',composition:'mediterranean-verdict'},
 END:{subject:'marble',secondary:'coast',composition:'golden-reflection'},
 'WORLD-A':{subject:'marble',secondary:'document',composition:'world-roots'},
 'WORLD-B':{subject:'euro',secondary:'civic',composition:'world-rescue'},
 'WORLD-C':{subject:'fracture',composition:'world-risks'},
 'WORLD-D':{subject:'coast',composition:'world-recovery'}
};
const paths:Record<Subject,string>={marble:'v6/marble-reflection.webp',euro:'v6/euro-ribbon.svg',fracture:'v6/fractured-institution.webp',coast:'v6/mediterranean-recovery.svg',civic:'v6/civic-institution.svg',document:'case-document.svg',temple:'acropolis-study.svg'};
function ObjectLayer({subject,role,depth}:{subject:Subject;role:'primary'|'secondary';depth:string}){
 return <div className={`art-element art-object art-${role} art-subject-${subject}`} data-depth={depth} data-art-role={role}><img src={`${import.meta.env.BASE_URL}art/${paths[subject]}`} alt="" decoding="async" draggable={false}/></div>;
}
export function Art({mission='',id='H01'}:{mission?:string;id?:string}){
 const host = useRef<HTMLDivElement>(null);
 const [selected,setSelected] = useState<SpatialMission>('H');
 useEffect(()=>{
  if(id!=='H03') return;
  const hub=host.current?.closest('.scene');
  if(!hub) return;
  let timer:number;
  const select=(target:EventTarget|null)=>{
   const region=target instanceof Element ? target.closest<HTMLElement>('[data-mission-route]') : null;
   const mission=region?.dataset.missionRoute as SpatialMission|undefined;
   clearTimeout(timer);
   timer=window.setTimeout(()=>setSelected(mission??'H'),120);
  };
  const enter=(event:Event)=>select(event.target);
  const leave=(event:Event)=>select((event as FocusEvent).relatedTarget);
  hub.addEventListener('pointerover',enter);
  hub.addEventListener('pointerout',leave);
  hub.addEventListener('focusin',enter);
  hub.addEventListener('focusout',leave);
  return ()=>{clearTimeout(timer);hub.removeEventListener('pointerover',enter);hub.removeEventListener('pointerout',leave);hub.removeEventListener('focusin',enter);hub.removeEventListener('focusout',leave)};
 },[id]);
 const config=sceneArt[id]??sceneArt[`WORLD-${mission}`]??sceneArt.H01;
 const world=id.startsWith('WORLD-');
 return <div ref={host} className={`cinematic-art art-v6 art-mission-${mission||'H'} art-scene-${id} composition-${config.composition} ${config.quiet?'art-quiet':''} ${world?'art-world':''}`} data-composition={config.composition} aria-hidden="true">
  <div className="art-element art-environment" data-depth="0.08" data-art-role="environment"/>
  <div className="art-element art-orbit" data-depth="0.14" data-art-role="geometry"><span/><i/></div>
  {config.secondary&&<ObjectLayer subject={config.secondary} role="secondary" depth="0.38"/>}
  <ObjectLayer subject={config.subject} role="primary" depth="0.7"/>
  {mission==='C'&&<svg className="art-element art-pressure-path" data-depth="0.5" data-art-role="fracture" viewBox="0 0 1000 1000" preserveAspectRatio="none"><path d="M850 0L710 260 772 298 610 540 674 577 470 1000" fill="none" stroke="currentColor" strokeWidth="1"/><path d="M710 260L590 230M610 540L500 510" fill="none" stroke="currentColor"/></svg>}
  {spatialScenes[id] && <Suspense fallback={null}><SpatialField mission={id==='H03'?selected:spatialScenes[id]}/></Suspense>}
  <div className="art-legibility-veil"/>
  
 </div>;
}
export default Art;
