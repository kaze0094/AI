import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import './opening.css';
import { UplinkLoader } from '@designcodeio/threeui';

const greeting = 'WELCOME, AGENT.';
const instructions = 'Investigate the Greek debt crisis from 2009 to 2018.\n\nPredict, discuss and defend your conclusion using historical evidence and economic models.';
const message = `${greeting}\n\n${instructions}`;

export function Opening({ onStart }: { onStart: () => void }) {
  const [stage, setStage] = useState<'uplink' | 'briefing' | 'video'>('video');
  const [source, setSource] = useState(`${import.meta.env.BASE_URL}media/opening.mp4`);
  const [missing, setMissing] = useState(false);
  const [typed, setTyped] = useState(0);
  const [muted, setMuted] = useState(true);
  const [error, setError] = useState('');
  const [full, setFull] = useState(Boolean(document.fullscreenElement));
  const video = useRef<HTMLVideoElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const blob = useRef<string | undefined>(undefined);
  const skipTyping = () => setTyped(message.length);

  useEffect(() => {
    if (stage !== 'uplink') return;
    // Canonical Uplink source RUN=8600ms; leave its 100% hold visible before departure.
    const timer = window.setTimeout(onStart, 9250);
    return () => window.clearTimeout(timer);
  }, [stage, onStart]);

  useEffect(() => {
    if (stage !== 'briefing' || typed >= message.length) return;
    const delay = message[typed - 1] === '\n' ? 150 : message[typed - 1] === '.' ? 250 : 27;
    const timer = window.setTimeout(() => setTyped(value => value + 1), delay);
    return () => window.clearTimeout(timer);
  }, [stage, typed]);

  useEffect(() => {
    if (stage === 'uplink' || !panel.current) return;
    panel.current.focus();
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const context = gsap.context(() => {
      const timeline = gsap.timeline({ defaults: { ease: 'power3.out' } });
      timeline.from(panel.current, { opacity: 0, scale: stage === 'briefing' ? 1.025 : 1.01, duration: .7, clearProps: 'transform,opacity' })
        .from(panel.current?.querySelector('h1') ?? [], { clipPath: 'inset(0 0 100% 0)', y: 16, duration: .65, clearProps: 'clipPath,transform' }, .12)
        .from(panel.current?.querySelector('.opening-controls') ?? [], { opacity: 0, y: 8, duration: .35, clearProps: 'transform,opacity' }, .3);
    }, panel);
    return () => context.revert();
  }, [stage]);

  useEffect(() => {
    const sync = () => setFull(Boolean(document.fullscreenElement));
    document.addEventListener('fullscreenchange', sync);
    return () => {
      document.removeEventListener('fullscreenchange', sync);
      if (blob.current) URL.revokeObjectURL(blob.current);
    };
  }, []);

  const fullscreen = async () => {
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else await document.documentElement.requestFullscreen();
    } catch {
      setError('Fullscreen is unavailable in this browser.');
    }
  };

  const choose = (file?: File) => {
    if (!file) return;
    if (blob.current) URL.revokeObjectURL(blob.current);
    blob.current = URL.createObjectURL(file);
    setSource(blob.current);
    setMissing(false);
    setError('');
  };

  const play = async (restart = false) => {
    if (!video.current) return;
    setError('');
    try {
      if (restart) video.current.currentTime = 0;
      await video.current.play();
    } catch {
      setError('Playback unavailable. Choose another MP4 or continue to the mission.');
    }
  };

  const cursor = <span aria-hidden="true" className="v7-cursor">▌</span>;
  return <main className={`opening opening-${stage} v7-opening`}>
    {stage === 'uplink' ? <>
      <div className="shader-frame"><UplinkLoader /></div>
      <div className="opening-controls"><button onClick={onStart}>Skip activation</button></div>
    </> : stage === 'briefing' ? <div className="opening-panel" ref={panel} tabIndex={-1}>
      <p className="opening-eyebrow">MISSION GREECE / 2009–2018</p>
      <h1 aria-label={greeting}><span aria-hidden="true">{greeting.slice(0, typed)}{typed <= greeting.length && cursor}</span></h1>
      <div className="system-briefing">
        <p className="opening-screen-reader">{instructions}</p>
        <p aria-hidden="true">{message.slice(greeting.length + 2, typed)}{typed > greeting.length && cursor}</p>
      </div>
      <div className="opening-controls">
        <button onClick={skipTyping} disabled={typed >= message.length}>Skip typing</button>
        <button onClick={() => setTyped(0)}>Replay text</button>
        <button className="opening-primary" onClick={() => setStage('uplink')} disabled={typed < message.length}>Accept Mission</button>
      </div>
    </div> : <div className="opening-panel" ref={panel} tabIndex={-1}>
      <p className="opening-eyebrow opening-film-label">MISSION GREECE / PROLOGUE</p>
      <h1>The Press Scramble</h1>
      <div className="opening-video-frame">
        <video key={source} ref={video} src={source} playsInline autoPlay muted={muted}
          onError={() => setMissing(true)} onEnded={() => setStage('briefing')} aria-label="Opening video: The Press Scramble" hidden={missing}/>
        {missing && <div className="video-placeholder" role="status">
          <strong>{source.startsWith('blob:') ? 'This MP4 could not be played' : 'The Press Scramble — video coming soon'}</strong>
          <p>The original film is being edited. Insert your local MP4 or skip to the briefing.</p>
        </div>}
      </div>
      <div className="opening-controls">
        <button disabled={missing} onClick={() => void play()}>Play</button>
        <button disabled={missing} onClick={() => video.current?.pause()}>Pause</button>
        <button disabled={missing} onClick={() => void play(true)}>Replay</button>
        <button disabled={missing} aria-pressed={!muted} onClick={() => setMuted(!muted)}>{muted ? 'Unmute' : 'Mute'}</button>
        <button onClick={() => void fullscreen()}>{full ? 'Exit fullscreen' : 'Fullscreen'}</button>
        <label className="video-file">Insert / replace MP4<input aria-label="Insert or replace MP4" type="file" accept="video/mp4,.mp4"
          onChange={event => choose(event.target.files?.[0])}/></label>
        <button className="opening-primary" onClick={() => setStage('briefing')}>Skip video</button>
      </div>
      {error && <p className="opening-error" role="status">{error}</p>}
    </div>}
  </main>;
}
