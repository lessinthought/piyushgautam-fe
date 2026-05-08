"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

export function ThreeBg() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ref.current) return;
    const node = ref.current;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(60, node.clientWidth / node.clientHeight, 0.1, 100);
    camera.position.z = 18;

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(node.clientWidth, node.clientHeight);
    node.appendChild(renderer.domElement);

    const count = 700;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 40;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 22;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 18;
    }

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));

    const material = new THREE.PointsMaterial({
      color: new THREE.Color("#0a0a0a"),
      size: 0.08,
      sizeAttenuation: true,
      transparent: true,
      opacity: 0.55,
    });

    const points = new THREE.Points(geometry, material);
    scene.add(points);

    const wireMat = new THREE.LineBasicMaterial({ color: new THREE.Color("#0a0a0a"), opacity: 0.18, transparent: true });
    const torusGeo = new THREE.TorusKnotGeometry(5.5, 0.18, 80, 8, 2, 3);
    const wire = new THREE.LineSegments(new THREE.WireframeGeometry(torusGeo), wireMat);
    scene.add(wire);

    let mouseX = 0;
    let mouseY = 0;
    const onMouse = (e: MouseEvent) => {
      mouseX = (e.clientX / window.innerWidth - 0.5) * 0.6;
      mouseY = (e.clientY / window.innerHeight - 0.5) * 0.6;
    };
    if (!reduceMotion) window.addEventListener("mousemove", onMouse);

    const onResize = () => {
      if (!node) return;
      camera.aspect = node.clientWidth / node.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(node.clientWidth, node.clientHeight);
    };
    window.addEventListener("resize", onResize);

    let frame = 0;
    let raf: number;
    const tick = () => {
      frame += reduceMotion ? 0 : 1;
      points.rotation.y = frame * 0.0008 + mouseX * 0.5;
      points.rotation.x = mouseY * 0.4;
      wire.rotation.x = frame * 0.0015;
      wire.rotation.y = frame * 0.0022 + mouseX * 0.3;
      renderer.render(scene, camera);
      raf = requestAnimationFrame(tick);
    };
    tick();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("mousemove", onMouse);
      renderer.dispose();
      geometry.dispose();
      material.dispose();
      torusGeo.dispose();
      if (renderer.domElement.parentElement === node) node.removeChild(renderer.domElement);
    };
  }, []);

  return <div ref={ref} className="absolute inset-0 -z-0" aria-hidden />;
}
