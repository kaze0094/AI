import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

const exhibits = {
  A: 'philosopher-bust', B: 'euro-coin', C: 'fractured-column',
  D: 'restored-columns', H: 'parthenon', ARCHIVE: 'archive-folio',
} as const;
export type SpatialMission = keyof typeof exhibits;

function release(model: THREE.Object3D) {
  const materials = new Set<THREE.Material>();
  model.traverse(child => {
    if (!(child instanceof THREE.Mesh)) return;
    child.geometry.dispose();
    for (const m of [child.material].flat()) materials.add(m);
  });
  materials.forEach(material => material.dispose());
}

export default function SpatialField({mission}: {mission: SpatialMission}) {
  const container = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const host = container.current;
    if (!host) return;
    const canvas = document.createElement('canvas');
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34, 1, .1, 25);
    const pivot = new THREE.Group();
    scene.add(pivot, new THREE.HemisphereLight(0xfff8de,0x586073,2.0));
    const key = new THREE.DirectionalLight(0xffe5bd,3.2);
    key.position.set(-3,4,5);
    const rim = new THREE.DirectionalLight(0xb7deff,2.4);
    rim.position.set(3,1,-2);
    scene.add(key,rim);
    let renderer: THREE.WebGLRenderer | undefined;
    let model: THREE.Group | undefined;
    let visible = false, disposed = false, started = false, frame = 0;
    let target = 0, yaw = 0, last = 0, elapsed = 0;
    let slowFrames = 0, lowResolution = false, onDemand = false;

    function draw(time: number) {
      frame = 0;
      if (!renderer || !model || !visible || document.hidden) return;
      const interval = last ? time-last : 0;
      const dt = Math.min(interval / 1000, .05);
      if (!reduced.matches && !onDemand && interval > 0) {
        slowFrames = interval > 70 ? slowFrames + 1 : 0;
        if (slowFrames >= 8) {
          slowFrames = 0;
          if (lowResolution) onDemand = true;
          else {
            lowResolution = true;
            renderer.setPixelRatio(Math.min(.8,renderer.getPixelRatio()));
          }
        }
      }
      last = time;
      elapsed += dt;
      yaw = onDemand ? target : yaw + (target-yaw) * (1-Math.exp(-5*dt));
      const still = reduced.matches || mission==='ARCHIVE';
      pivot.rotation.set(.07, (mission==='B'?-.25:.26) + (still?0:yaw*.34 + Math.sin(elapsed*.4)*.08), 0);
      renderer.render(scene,camera);
      host!.dataset.ready = 'true';
      if (!still && !onDemand) frame = requestAnimationFrame(draw);
    }
    function sync() {
      cancelAnimationFrame(frame);
      last = 0;
      if (visible && !document.hidden) draw(performance.now());
    }
    function fit() {
      if (!host || !renderer) return;
      const w=Math.max(1,host.clientWidth),h=Math.max(1,host.clientHeight);
      renderer.setSize(w,h,false);
      camera.aspect=w/h;
      camera.position.set(0,.2,4.3/Math.min(1,camera.aspect));
      camera.lookAt(0,0,0);
      camera.updateProjectionMatrix();
      sync();
    }
    function start() {
      started = true;
      try {
        const context = canvas.getContext('webgl2',{alpha:true,antialias:true});
        if (!context) return;
        renderer = new THREE.WebGLRenderer({canvas,context,alpha:true,antialias:true});
        renderer.setPixelRatio(Math.min(devicePixelRatio,innerWidth<850?1:1.4));
        renderer.toneMapping = THREE.ACESFilmicToneMapping;
        host!.append(canvas);
        fit();
        new GLTFLoader().load(import.meta.env.BASE_URL+'assets/models/'+exhibits[mission]+'.glb', gltf=>{
          if (disposed) {release(gltf.scene);return}
          model = gltf.scene;
          const bounds = new THREE.Box3().setFromObject(model);
          const center = bounds.getCenter(new THREE.Vector3());
          const size = bounds.getSize(new THREE.Vector3());
          const scale = 2.35/Math.max(size.x,size.y,size.z);
          model.scale.multiplyScalar(scale);
          model.position.copy(center).multiplyScalar(-scale);
          pivot.add(model);
          sync();
        },undefined,()=>canvas.remove());
      } catch {canvas.remove()}
    }
    function redrawOnDemand() {
      if (onDemand && !frame && visible && !reduced.matches && !document.hidden)
        frame = requestAnimationFrame(draw);
    }
    const pointer = (event:PointerEvent)=>{target = event.clientX/innerWidth*2-1;redrawOnDemand()};
    const focus = (event:FocusEvent)=>{
      const route=(event.target as HTMLElement).closest('.atlas-region');
      if (route) { target = route.matches('.region-A,.region-C') ? -1 : 1;redrawOnDemand() }
    };
    const lost = ()=>{delete host.dataset.ready; cancelAnimationFrame(frame);};
    const observer = new IntersectionObserver(([entry])=>{
      visible = entry.isIntersecting;
      if (visible && !started) start();
      sync();
    });
    const resize = new ResizeObserver(fit);
    observer.observe(host); resize.observe(host);
    canvas.addEventListener('webglcontextlost',lost);
    reduced.addEventListener('change',sync);
    document.addEventListener('visibilitychange',sync);
    window.addEventListener('pointermove',pointer,{passive:true});
    window.addEventListener('focusin',focus);
    return ()=>{
      disposed=true;
      cancelAnimationFrame(frame);
      observer.disconnect();resize.disconnect();
      reduced.removeEventListener('change',sync);
      document.removeEventListener('visibilitychange',sync);
      window.removeEventListener('pointermove',pointer);
      window.removeEventListener('focusin',focus);
      canvas.removeEventListener('webglcontextlost',lost);
      if (model) release(model);
      renderer?.dispose();renderer?.forceContextLoss();
      canvas.remove(); delete host.dataset.ready;
    };
  },[mission]);
  return <div className="spatial-field" ref={container} data-spatial-mission={mission} data-exhibit={exhibits[mission]} aria-hidden="true"/>;
}
