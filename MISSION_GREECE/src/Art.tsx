import './art.css';
import React,{useEffect,useRef} from 'react';
function SpatialField({globe=false}:{globe?:boolean}){
 const ref=useRef<HTMLCanvasElement>(null);
 useEffect(()=>{const canvas=ref.current;if(!canvas)return;const ctx=canvas.getContext('2d');if(!ctx)return;let frame=0,active=true;const reduced=matchMedia('(prefers-reduced-motion: reduce)');const points=Array.from({length:180},(_,i)=>{const y=1-2*(i+.5)/180,r=Math.sqrt(1-y*y),a=i*2.399963;return [r*Math.cos(a),y,r*Math.sin(a)]});const draw=(time:number)=>{if(!active)return;const w=canvas.width,h=canvas.height;ctx.clearRect(0,0,w,h);const t=reduced.matches?0:time*.00015;const radius=Math.min(w,h)*.32;const projected=points.map(([x,y,z])=>{const a=x*Math.cos(t)+z*Math.sin(t),b=z*Math.cos(t)-x*Math.sin(t),p=3/(3-b);return [w*.5+a*radius*p,h*.5+y*radius*p,b,p]});ctx.strokeStyle='rgba(211,185,132,.15)';ctx.lineWidth=1;for(let i=0;i<projected.length;i++){const [x,y,z,p]=projected[i];if(globe&&i%9===0){const q=projected[(i+21)%projected.length];ctx.beginPath();ctx.moveTo(x,y);ctx.quadraticCurveTo(w*.5,h*.1,q[0],q[1]);ctx.stroke()}ctx.fillStyle='rgba(225,202,154,'+(.15+(z+1)*.27)+')';ctx.beginPath();ctx.arc(x,y,Math.max(.6,p*1.5),0,Math.PI*2);ctx.fill()}if(!reduced.matches)frame=requestAnimationFrame(draw)};const resize=()=>{canvas.width=Math.max(1,Math.min(1000,canvas.clientWidth*1.5));canvas.height=Math.max(1,Math.min(800,canvas.clientHeight*1.5));if(reduced.matches)draw(0)};const observer=new ResizeObserver(resize);observer.observe(canvas);resize();if(!reduced.matches)frame=requestAnimationFrame(draw);return()=>{active=false;cancelAnimationFrame(frame);observer.disconnect()}},[globe]);
 return <canvas ref={ref} aria-hidden="true" style={{position:'absolute',right:'0',top:'5%',width:'48%',height:'90%',opacity:globe?.65:.35,pointerEvents:'none'}}/>;
}

type Subject='marble'|'euro'|'fracture'|'coast'|'civic'|'document'|'temple';
type ArtScene={subject:Subject;secondary?:Subject;composition:string;word:string;quiet?:boolean};
/** Scene-specific original layered 2D editorial art; never documentary photography. */
export const sceneArt:Record<string,ArtScene>={
 H01:{subject:'marble',secondary:'document',composition:'sculptural-opening',word:'GREECE'},
 H02:{subject:'civic',secondary:'document',composition:'documentary-warning',word:'2009'},
 H03:{subject:'marble',composition:'atlas-interlude',word:'QUEST'},
 A01:{subject:'document',secondary:'marble',composition:'archive-desk',word:'ROOTS'},
 A02:{subject:'marble',secondary:'document',composition:'evidence-collage',word:'EVIDENCE'},
 A03:{subject:'civic',composition:'precision-lab',word:'S / I',quiet:true},
 A04:{subject:'document',composition:'editorial-comparison',word:'INVEST',quiet:true},
 A05:{subject:'euro',composition:'capital-ribbon',word:'CAPITAL',quiet:true},
 A06:{subject:'temple',secondary:'document',composition:'sudden-stop',word:'STOP'},
 B01:{subject:'euro',secondary:'civic',composition:'financial-intervention',word:'RESCUE'},
 B02:{subject:'civic',secondary:'document',composition:'institutional-timeline',word:'2010'},
 B03:{subject:'euro',composition:'financial-magnitude',word:'€288.7',quiet:true},
 B04:{subject:'euro',secondary:'coast',composition:'split-futures',word:'OR'},
 B05:{subject:'document',composition:'adjustment-lab',word:'AD / AS',quiet:true},
 B06:{subject:'civic',secondary:'fracture',composition:'rescue-balance',word:'≠'},
 C01:{subject:'fracture',composition:'debt-scale',word:'DEBT',quiet:true},
 C02:{subject:'document',composition:'debt-equation',word:'Δd',quiet:true},
 C03:{subject:'fracture',secondary:'euro',composition:'four-risks',word:'RISK'},
 C04:{subject:'document',secondary:'euro',composition:'household-today',word:'TODAY',quiet:true},
 C05:{subject:'euro',secondary:'document',composition:'household-tomorrow',word:'TOMORROW',quiet:true},
 C06:{subject:'fracture',secondary:'civic',composition:'institutional-loop',word:'LOOP',quiet:true},
 C07:{subject:'fracture',composition:'risk-verdict',word:'FRAGILE'},
 D01:{subject:'coast',secondary:'fracture',composition:'recovery-threshold',word:'REBUILD'},
 D02:{subject:'civic',secondary:'coast',composition:'policy-pathways',word:'CHOICE'},
 D03:{subject:'coast',composition:'growth-lab',word:'GROWTH',quiet:true},
 D04:{subject:'coast',composition:'recovery-allocation',word:'100',quiet:true},
 D05:{subject:'coast',secondary:'civic',composition:'mediterranean-verdict',word:'2018'},
 END:{subject:'marble',secondary:'coast',composition:'golden-reflection',word:'RECOVERY'},
 'WORLD-A':{subject:'marble',secondary:'document',composition:'world-roots',word:'A'},
 'WORLD-B':{subject:'euro',secondary:'civic',composition:'world-rescue',word:'B'},
 'WORLD-C':{subject:'fracture',composition:'world-risks',word:'C'},
 'WORLD-D':{subject:'coast',composition:'world-recovery',word:'D'}
};
const paths:Record<Subject,string>={marble:'v6/marble-reflection.webp',euro:'v6/euro-ribbon.svg',fracture:'v6/fractured-institution.webp',coast:'v6/mediterranean-recovery.svg',civic:'v6/civic-institution.svg',document:'case-document.svg',temple:'acropolis-study.svg'};
function ObjectLayer({subject,role,depth}:{subject:Subject;role:'primary'|'secondary';depth:string}){
 return <div className={`art-element art-object art-${role} art-subject-${subject}`} data-depth={depth} data-art-role={role}><img src={`${import.meta.env.BASE_URL}art/${paths[subject]}`} alt="" decoding="async" draggable={false}/></div>;
}
export function Art({mission='',id='H01'}:{mission?:string;id?:string}){
 const config=sceneArt[id]??sceneArt[`WORLD-${mission}`]??sceneArt.H01;
 const world=id.startsWith('WORLD-');
 return <div className={`cinematic-art art-v6 art-mission-${mission||'H'} art-scene-${id} composition-${config.composition} ${config.quiet?'art-quiet':''} ${world?'art-world':''}`} data-composition={config.composition} aria-hidden="true">
  <div className="art-element art-environment" data-depth="0.08" data-art-role="environment"/>
  <div className="art-element art-orbit" data-depth="0.14" data-art-role="geometry"><span/><i/></div>
  <div className="art-element art-display-type" data-depth="0.25" data-art-role="type">{config.word}</div>
  {config.secondary&&<ObjectLayer subject={config.secondary} role="secondary" depth="0.38"/>}
  <ObjectLayer subject={config.subject} role="primary" depth="0.7"/>
  {['A01','A02','B02','C04','C05'].includes(id)&&<div className="art-element art-file-strip" data-depth="0.85" data-art-role="fragment"><span>GREECE / 2009—2018</span><b>INVESTIGATE.<br/>DECIDE.<br/>EXPLAIN.</b></div>}
  {mission==='C'&&<svg className="art-element art-pressure-path" data-depth="0.5" data-art-role="fracture" viewBox="0 0 1000 1000" preserveAspectRatio="none"><path d="M850 0L710 260 772 298 610 540 674 577 470 1000" fill="none" stroke="currentColor" strokeWidth="1"/><path d="M710 260L590 230M610 540L500 510" fill="none" stroke="currentColor"/></svg>}
  {["H02","H03","A05","B01","D01"].includes(id)&&<SpatialField globe={id==="A05"}/>}
  <div className="art-legibility-veil"/>
  
 </div>;
}
export default Art;
