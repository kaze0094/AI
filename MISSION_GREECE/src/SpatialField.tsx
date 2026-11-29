import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import * as THREE from 'three';

const colors = { A: 0xf9c581, B: 0x72cbff, C: 0xfd927f, D: 0x88edca };
export type SpatialMission = keyof typeof colors;

function buildWorld(mission: SpatialMission, material: THREE.LineBasicMaterial) {
  const world = new THREE.Group();
  const add = (geometry: THREE.BufferGeometry, x: number, y: number, z: number) => {
    const edges = new THREE.EdgesGeometry(geometry, 18);
    geometry.dispose();
    const object = new THREE.LineSegments(edges, material);
    object.position.set(x, y, z);
    world.add(object);
    return object;
  };
  if (mission === 'A') {
    for (let i = 0; i < 6; i++) {
      const slab = add(new THREE.BoxGeometry(2.65, 1.55, 0.06), 0, -i * 0.13, i * 0.29);
      slab.rotation.set(-0.35, 0.22, i * 0.045);
    }
  } else if (mission === 'B') {
    for (let i = 0; i < 5; i++) {
      const ring = add(new THREE.TorusGeometry(1.28 - i * 0.16, 0.025, 6, 52), 0, 0, 0);
      ring.rotation.set(0.32 + i * 0.52, i * 0.34, 0);
    }
  } else if (mission === 'C') {
    for (let i = 0; i < 11; i++) {
      const shard = add(new THREE.TetrahedronGeometry(0.4 + (i % 4) * 0.15),
        (i % 4 - 1.5) * 0.72, Math.sin(i * 1.75) * 0.74, Math.cos(i * 2) * 0.65);
      shard.rotation.set(i * 0.7, i * 0.4, i * 0.32);
    }
  } else {
    for (let row = 0; row < 5; row++) {
      for (let column = 0; column < 6; column++) {
        const height = 0.14 + column * 0.19 + Math.sin(row + column) * 0.12;
        add(new THREE.BoxGeometry(0.31, height, 0.29),
          (column - 2.5) * 0.4, height / 2 - 0.55, (row - 2) * 0.38);
      }
    }
  }
  return world;
}

export default function SpatialField({ mission }: { mission: SpatialMission }) {
  const container = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const host = container.current;
    if (!host) return;
    const canvas = document.createElement('canvas');
    const context = canvas.getContext('webgl2', { alpha: true, antialias: true });
    if (!context) return;
    const renderer = new THREE.WebGLRenderer({ canvas, context, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 30);
    camera.position.set(0, 0.25, 5.9);
    camera.lookAt(0, 0, 0);
    const scene = new THREE.Scene();
    const material = new THREE.LineBasicMaterial({ color: colors[mission], transparent: true, opacity: 0.55 });
    const world = buildWorld(mission, material);
    scene.add(world);
    host.append(canvas);
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    let visible = false;
    const pointer = { x: 0, y: 0 };
    const moveX = gsap.quickTo(pointer, 'x', { duration: 0.8, ease: 'power3.out' });
    const moveY = gsap.quickTo(pointer, 'y', { duration: 0.8, ease: 'power3.out' });
    const move = (event: PointerEvent) => {
      if (!visible || reduced.matches) return;
      moveX(event.clientX / innerWidth - 0.5);
      moveY(event.clientY / innerHeight - 0.5);
    };
    function draw(time = 0) {
      const t = reduced.matches ? 0 : time;
      world.rotation.set(-0.19 + pointer.y * 0.2, 0.42 + Math.sin(t * 0.38) * 0.33 + pointer.x * 0.55, -0.08);
      renderer.render(scene, camera);
    }
    const resize = new ResizeObserver(() => {
      camera.aspect = Math.max(1, host.clientWidth) / Math.max(1, host.clientHeight);
      camera.updateProjectionMatrix();
      renderer.setSize(host.clientWidth, host.clientHeight, false);
      draw();
    });
    const sync = () => {
      gsap.ticker.remove(draw);
      if (visible && !reduced.matches && !document.hidden) gsap.ticker.add(draw);
      else if (visible) {
        moveX.tween.pause();
        moveY.tween.pause();
        pointer.x = pointer.y = 0;
        draw();
      }
    };
    const intersection = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    resize.observe(host);
    intersection.observe(host);
    reduced.addEventListener('change', sync);
    document.addEventListener('visibilitychange', sync);
    window.addEventListener('pointermove', move, { passive: true });
    return () => {
      window.removeEventListener('pointermove', move);
      document.removeEventListener('visibilitychange', sync);
      reduced.removeEventListener('change', sync);
      intersection.disconnect();
      resize.disconnect();
      gsap.ticker.remove(draw);
      moveX.tween.kill();
      moveY.tween.kill();
      world.children.forEach(object => (object as THREE.LineSegments).geometry.dispose());
      material.dispose();
      renderer.dispose();
      renderer.forceContextLoss();
      canvas.remove();
    };
  }, [mission]);
  return <div className="spatial-field" ref={container} data-spatial-mission={mission} aria-hidden="true"/>;
}
