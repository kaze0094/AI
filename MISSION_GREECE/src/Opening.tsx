import {useEffect, useRef, useState} from 'react';
import './opening.css';
const briefing = [
 'Welcome, analysts.',
 'Your mission is to investigate the Greek debt crisis from 2009 to 2018.',
 'Choose the assigned mission: the roots, the rescue, the risks, or the way out.',
 'Everyone must predict, discuss and explain.',
 'Use historical evidence and economic models to defend your conclusion.',
 'This is a fictional briefing about a real historical crisis.',
 'Your mission starts now.'
];
export function Opening({onStart}:{onStart:()=>void}){
 const [stage,setStage]=useState<'video'|'uplink'|'briefing'>(()=>{try{const saved=sessionStorage.getItem('mission-greece-opening-stage');return saved==='briefing'?'briefing':'video';}catch{return 'video';}});
 const [source,setSource]=useState(`${import.meta.env.BASE_URL}media/opening.mp4`);
 const [missing,setMissing]=useState(false);
 const [error,setError]=useState('');
 const [line,setLine]=useState(briefing.length);
 const [muted,setMuted]=useState(true);
 const video=useRef<HTMLVideoElement>(null);
 const wrap=useRef<HTMLDivElement>(null);
 const blob=useRef<string|undefined>(undefined);
 useEffect(()=>()=>{if(blob.current)URL.revokeObjectURL(blob.current);},[]);
 useEffect(()=>{if(stage!=='video')video.current?.pause();try{if(stage==='briefing')sessionStorage.setItem('mission-greece-opening-stage','briefing');}catch{/* private browser storage may be disabled */}},[stage]);
 const fullscreen=async()=>{try{await wrap.current?.requestFullscreen();}catch{setError('Fullscreen is unavailable in this browser. Use the browser fullscreen command.');}};
 const choose=(file?:File)=>{if(!file)return;if(blob.current)URL.revokeObjectURL(blob.current);blob.current=URL.createObjectURL(file);setSource(blob.current);setMissing(false);setError('');};
 return <div className="opening" ref={wrap}>
  <div className="opening-top"><span>CASE FILE / GR–2009–2018</span><span>{stage==='video'?'THE PRESS SCRAMBLE':stage==='uplink'?'SYSTEM ACTIVATION':'MISSION BRIEFING'}</span></div>
  {stage==='video'?<>
   <h1>The Press Scramble</h1>
   <div className="opening-video-frame">
    <video key={source} ref={video} src={source} playsInline muted={muted} onError={()=>setMissing(true)} onEnded={()=>setStage('uplink')} aria-label="Opening video: The Press Scramble" style={{display:missing?'none':'block'}} />
    {missing&&<div className="video-placeholder"><span className="video-placeholder-mark">16:9</span><p>Opening video will be added here.</p><small>The reporters and Prime Minister sequence is still being edited.</small></div>}
   </div>
   <div className="opening-controls"><button onClick={()=>{if(missing){setError('Choose the local MP4 file first, or skip the video.');return;}void video.current?.play().catch(()=>setError('Playback unavailable. Choose another MP4 or skip.'));}}>Play</button><button onClick={()=>video.current?.pause()}>Pause</button><button onClick={()=>setStage('uplink')}>Skip video</button><button onClick={()=>void fullscreen()}>Fullscreen</button><button aria-pressed={muted} onClick={()=>setMuted(!muted)}>{muted?'Unmute':'Mute'}</button><label className="video-file">Insert / replace MP4<input type="file" accept="video/mp4,video/*" onChange={e=>choose(e.target.files?.[0])}/></label></div>
   <p className="opening-note">No video is required to continue. For a permanent replacement, put your MP4 at <code>media/opening.mp4</code> in the deployed files. No rebuild is needed.</p>
  </>:stage==='uplink'?<>
   <div className="uplink-fallback"><p>ECONOMIC INTELLIGENCE / SECURE CASE ACCESS</p><h1>SYSTEM READY</h1><div className="uplink-static-bar" role="img" aria-label="Case file ready"><i/></div><p>GREECE · 2009–2018</p><small>Accessible activation fallback · ThreeUI verification incomplete</small></div>
   <p className="opening-note">The two retrieved UplinkLoader source files match the required hashes. The required shared stylesheet could not be retrieved, so this is a labelled fallback, not the original ThreeUI animation.</p>
   <div className="opening-controls"><button onClick={()=>{setStage('briefing');setLine(briefing.length);}}>Start briefing</button><button onClick={()=>{setStage('briefing');setLine(briefing.length);}}>Skip intro</button></div>
  </>:<>
   <p className="opening-eyebrow">FOUR MISSIONS. ONE CRISIS. YOUR ECONOMIC DECISIONS.</p><h1>MISSION GREECE<span>The Road to Recovery</span></h1>
   <div className="system-briefing" aria-label="Approved SYSTEM briefing">{briefing.slice(0,line).map((p,i)=><p key={i}>{p}</p>)}</div>
   <p className="opening-note">Silent accessible briefing. No generated SYSTEM audio is bundled; text is presenter-controlled, not falsely synchronised to audio.</p>
   <div className="opening-controls"><button onClick={()=>setLine(Math.min(briefing.length,line+1))} disabled={line===briefing.length}>Reveal next line</button><button onClick={()=>setLine(1)}>Replay text</button><button onClick={()=>setLine(briefing.length)}>Show all / skip intro</button><button onClick={onStart}>Start mission</button></div>
  </>}
  {error&&<p role="status" className="opening-error">{error}</p>}
 </div>;
}
export default Opening;
