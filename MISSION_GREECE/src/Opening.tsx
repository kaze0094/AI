import {useEffect, useRef, useState} from 'react';
import './opening.css';
import { UplinkLoader } from '@designcodeio/threeui';
import '@designcodeio/threeui/style.css';
const briefing = [
 'WELCOME, AGENT.',
 'Your mission is to investigate the Greek debt crisis from 2009 to 2018.',
 'Choose the assigned mission: the roots, the rescue, the risks, or the way out.',
 'Everyone must predict, discuss and explain.',
 'Use historical evidence and economic models to defend your conclusion.',
 'This is a fictional briefing about a real historical crisis.',
 'Your mission starts now.'
];
export function Opening({onStart}:{onStart:()=>void}){
 const [stage,setStage]=useState<'video'|'uplink'|'briefing'>('uplink');
 const [source,setSource]=useState(`${import.meta.env.BASE_URL}media/opening.mp4`);
 const [missing,setMissing]=useState(false);
 const [error,setError]=useState('');
 const [progress,setProgress]=useState(0);
 const [typed,setTyped]=useState(0);
 const message=briefing.join('\n\n');
 useEffect(()=>{if(stage!=='uplink')return;const start=performance.now();let raf=0;const tick=(now:number)=>{const p=Math.min(100,Math.floor((now-start)/32));setProgress(p);if(p===100)setStage('briefing');else raf=requestAnimationFrame(tick)};raf=requestAnimationFrame(tick);return()=>cancelAnimationFrame(raf)},[stage]);
 useEffect(()=>{if(stage!=='briefing')return;if(matchMedia('(prefers-reduced-motion: reduce)').matches){setTyped(message.length);return}if(typed>=message.length)return;const timer=window.setTimeout(()=>setTyped(v=>Math.min(message.length,v+1)),message[typed-1]==='\n'?280:message[typed-1]==='.'?420:24);return()=>clearTimeout(timer)},[stage,message,typed]);
 const [muted,setMuted]=useState(true);
 const video=useRef<HTMLVideoElement>(null);
 const wrap=useRef<HTMLDivElement>(null);
 const blob=useRef<string|undefined>(undefined);
 useEffect(()=>()=>{if(blob.current)URL.revokeObjectURL(blob.current);},[]);
 useEffect(()=>{if(stage!=='video')video.current?.pause();try{if(stage==='briefing')sessionStorage.setItem('mission-greece-opening-stage','briefing');}catch{/* private browser storage may be disabled */}},[stage]);
 const fullscreen=async()=>{try{await wrap.current?.requestFullscreen();}catch{setError('Fullscreen is unavailable in this browser. Use the browser fullscreen command.');}};
 const choose=(file?:File)=>{if(!file)return;if(blob.current)URL.revokeObjectURL(blob.current);blob.current=URL.createObjectURL(file);setSource(blob.current);setMissing(false);setError('');};
 return <div className={`opening opening-${stage}`} ref={wrap}>
  <div className="opening-top"><span>CASE FILE / GR–2009–2018</span><span>{stage==='video'?'THE PRESS SCRAMBLE':stage==='uplink'?'SYSTEM ACTIVATION':'MISSION BRIEFING'}</span></div>
  {stage==='video'?<>
   <h1>The Press Scramble</h1>
   <div className="opening-video-frame">
    <video key={source} ref={video} src={source} playsInline autoPlay muted={muted} onError={()=>setMissing(true)} onEnded={onStart} aria-label="Opening video: The Press Scramble" style={{display:missing?'none':'block'}} />
    {missing&&<div className="video-placeholder"><p>MISSION GREECE</p><small>THE ROAD TO RECOVERY</small></div>}
   </div>
   <div className="opening-controls"><button onClick={()=>{if(missing){setError('Choose the local MP4 file first, or skip the video.');return;}void video.current?.play().catch(()=>setError('Playback unavailable. Choose another MP4 or skip.'));}}>Play</button><button onClick={()=>video.current?.pause()}>Pause</button><button onClick={()=>{if(video.current){video.current.currentTime=0;void video.current.play().catch(()=>setError("Choose a valid local MP4 or skip."));}}}>Replay</button><button onClick={onStart}>Skip video</button><button onClick={()=>void fullscreen()}>Fullscreen</button><button aria-pressed={muted} onClick={()=>setMuted(!muted)}>{muted?'Unmute':'Mute'}</button><label className="video-file">Insert / replace MP4<input type="file" accept="video/mp4,video/*" onChange={e=>choose(e.target.files?.[0])}/></label></div>
  </>:stage==='uplink'?<>
   <div className="shader-frame"><UplinkLoader /></div>
   <div style={{maxWidth:680,margin:'16px auto',width:'85%'}}><div style={{display:'flex',justifyContent:'space-between',color:'#9beaff',fontFamily:'monospace'}}><span>ESTABLISHING UPLINK</span><span>{progress}%</span></div><progress aria-label="Mission initialization" value={progress} max={100} style={{width:'100%',accentColor:'#70e7ff'}}/></div><div className="opening-controls"><button onClick={()=>setStage('briefing')}>Skip intro</button></div>
  </>:<>
   <h1>MISSION GREECE<span>The Road to Recovery</span></h1>
   <div className="system-briefing" aria-label={message} style={{whiteSpace:'pre-wrap',fontFamily:'monospace',minHeight:'220px'}}>{message.slice(0,typed)}<span aria-hidden="true" className="v7-cursor">▌</span></div>
   <div className="opening-controls"><button onClick={()=>setTyped(message.length)}>Skip typing</button><button onClick={()=>setTyped(0)}>Replay text</button><button onClick={()=>setStage('video')}>ACCEPT MISSION</button></div>
  </>}
  {error&&<p role="status" className="opening-error">{error}</p>}
 </div>;
}
export default Opening;
