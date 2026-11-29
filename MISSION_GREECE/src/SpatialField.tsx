import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

const exhibits = {
  A: 'philosopher-bust', B: 'euro-coin', C: 'fractured-column',
  D: 'restored-columns', H: 'parthenon', ARCHIVE: 'archive-folio',
} as const;
export type SpatialMission = keyof typeof exhibits;

function release(model: THREE.Object3D) {
  const materials = new Set<THREE.Material>();
  const textures = new Set<THREE.Texture>();
  model.traverse(child => {
    if (!(child instanceof THREE.Mesh)) return;
    child.geometry.dispose();
    for (const m of [child.material].flat()) { materials.add(m); for(const value of Object.values(m)) if(value instanceof THREE.Texture) textures.add(value); }
  });
  textures.forEach(texture => texture.dispose());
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
    scene.add(pivot, new THREE.HemisphereLight(0xfff4de,0x35313a,.55));
    const key = new THREE.DirectionalLight(0xffe5bd,2.45);
    key.position.set(-4.5,3,2.1);
    const rim = new THREE.DirectionalLight(0xb7deff,1.5);
    rim.position.set(3,1,-2);
    scene.add(key,rim);
    let renderer: THREE.WebGLRenderer | undefined;
    let model: THREE.Group | undefined;
    let environment: THREE.WebGLRenderTarget | undefined;
    let contact: THREE.Mesh<THREE.PlaneGeometry,THREE.MeshBasicMaterial> | undefined;
    let contactTexture: THREE.CanvasTexture | undefined;
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(7,7),new THREE.ShadowMaterial({color:0x01060b,opacity:.35}));
    floor.rotation.x=-Math.PI/2;floor.receiveShadow=true;scene.add(floor);
    key.castShadow=true;key.shadow.mapSize.set(512,512);key.shadow.camera.left=-3;key.shadow.camera.right=3;key.shadow.camera.top=3;key.shadow.camera.bottom=-3;key.shadow.normalBias=.025;key.shadow.bias=-.0004;
    let baseDistance=4.3,arrival=0;
    let visible = false, disposed = false, started = false, frame = 0;
    let target = 0, yaw = 0, last = 0;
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
      arrival = reduced.matches || onDemand ? 1 : Math.min(1,arrival+dt/.95);
      yaw = onDemand ? target : yaw + (target-yaw) * (1-Math.exp(-5*dt));
      const still = reduced.matches || mission==='ARCHIVE';
      const ease=1-Math.pow(1-arrival,3);
      pivot.rotation.set(.07, (mission==='B'?-.25:mission==='H'?-.42:.26) + (still?0:yaw*.22) - (1-ease)*.12, 0);
      camera.position.set((1-ease)*.10,.2+(1-ease)*.06,baseDistance+(1-ease)*.5);camera.lookAt(0,0,0);
      renderer.render(scene,camera);
      host!.dataset.ready = 'true';
      if (!reduced.matches && !onDemand && (arrival<1 || (!still&&Math.abs(target-yaw)>.0003))) frame = requestAnimationFrame(draw);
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
      baseDistance=4.3/Math.min(1,camera.aspect);
      camera.position.set(0,.2,baseDistance);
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
        renderer.toneMappingExposure=.85;renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;
        const info = context.getExtension('WEBGL_debug_renderer_info');
        const device = info ? String(context.getParameter(info.UNMASKED_RENDERER_WEBGL)) : '';
        const software = /swiftshader|llvmpipe|software rasterizer/i.test(device);
        if (software) {
          // On a software renderer use a photographic contact-shadow falloff and direct studio lights.
          // This avoids synchronously rendering an entire reflection probe during a mission cut.
          renderer.setPixelRatio(.8);
          renderer.shadowMap.enabled=false;
          floor.visible=false;
          const sheet=document.createElement('canvas');sheet.width=sheet.height=64;
          const ctx=sheet.getContext('2d')!;
          const shade=ctx.createRadialGradient(32,32,1,32,32,31);
          shade.addColorStop(0,'rgba(0,0,0,.7)');shade.addColorStop(.42,'rgba(0,0,0,.4)');shade.addColorStop(1,'rgba(0,0,0,0)');
          ctx.fillStyle=shade;ctx.fillRect(0,0,64,64);
          contactTexture=new THREE.CanvasTexture(sheet);
          contact=new THREE.Mesh(new THREE.PlaneGeometry(3.1,2.6),new THREE.MeshBasicMaterial({map:contactTexture,transparent:true,depthWrite:false}));
          contact.rotation.x=-Math.PI/2;
          scene.add(contact);
          const bounce=new THREE.DirectionalLight(0xbac7d6,.68);
          bounce.position.set(2,.5,4);scene.add(bounce);
        } else {
          const pmrem=new THREE.PMREMGenerator(renderer),room=new RoomEnvironment();
          environment=pmrem.fromScene(room,0,.1,100,{size:32});
          scene.environment=environment.texture;room.dispose();pmrem.dispose();
        }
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
          model.traverse(child=>{if(child instanceof THREE.Mesh){child.castShadow=true;child.receiveShadow=true;for(const material of [child.material].flat())if(material instanceof THREE.MeshStandardMaterial)material.envMapIntensity=mission==='B'?.70:.30;}});
          floor.position.y=-size.y*scale/2-.015;
          if(contact) {
            contact.position.y=floor.position.y;
            model.traverse(child=>{
              if(child instanceof THREE.Mesh) for(const m of [child.material].flat())
                if(m instanceof THREE.MeshStandardMaterial && m.metalness>.55) m.metalness=.48;
            });
          }
          pivot.add(model);
          arrival=reduced.matches?1:0;
          sync();
        },undefined,()=>canvas.remove());
      } catch {canvas.remove()}
    }
    function redrawOnDemand() {
      if (!frame && visible && !reduced.matches && !document.hidden)
        frame = requestAnimationFrame(draw);
    }
    const pointer = (event:PointerEvent)=>{target = event.clientX/innerWidth*2-1;redrawOnDemand()};
    const focus = (event:FocusEvent)=>{
      const route=(event.target as HTMLElement).closest('.atlas-region');
      if (route) { target = route.matches('.region-A,.region-C') ? -1 : 1;redrawOnDemand() }
    };
    const finishArrival = () => {arrival=1;yaw=target;sync();};
    const ownerScene=host.closest('.scene');
    ownerScene?.addEventListener('mission-motion-finish',finishArrival);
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
      ownerScene?.removeEventListener('mission-motion-finish',finishArrival);
      if (model) release(model);
      floor.geometry.dispose();floor.material.dispose();environment?.dispose();contact?.geometry.dispose();contact?.material.dispose();contactTexture?.dispose();
      renderer?.dispose();renderer?.forceContextLoss();
      canvas.remove(); delete host.dataset.ready;
    };
  },[mission]);
  return <div className="spatial-field" ref={container} data-spatial-mission={mission} data-exhibit={exhibits[mission]} aria-hidden="true"/>;
}
