"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

export default function MessThreeScene() {
  const mountRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 100);
    camera.position.set(0, 1.1, 7.6);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
    renderer.setClearColor(0x000000, 0);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    mount.appendChild(renderer.domElement);

    const resize = () => {
      const { width, height } = mount.getBoundingClientRect();
      renderer.setSize(width, height, false);
      camera.aspect = width / Math.max(height, 1);
      camera.updateProjectionMatrix();
    };

    const ambient = new THREE.AmbientLight(0xffffff, 1.2);
    const key = new THREE.DirectionalLight(0xfff2cc, 2.6);
    key.position.set(4, 5, 5);
    const rim = new THREE.PointLight(0x4fd1c5, 60, 12);
    rim.position.set(-3, -1, 3);
    scene.add(ambient, key, rim);

    const group = new THREE.Group();
    scene.add(group);

    const matPlate = new THREE.MeshStandardMaterial({
      color: 0xf5d76e,
      metalness: 0.18,
      roughness: 0.42,
      emissive: 0x3b2f0a,
      emissiveIntensity: 0.12,
    });
    const matGlass = new THREE.MeshStandardMaterial({
      color: 0x59d6c7,
      metalness: 0.35,
      roughness: 0.24,
      transparent: true,
      opacity: 0.8,
      emissive: 0x0f766e,
      emissiveIntensity: 0.18,
    });
    const matCoral = new THREE.MeshStandardMaterial({
      color: 0xff7a59,
      metalness: 0.22,
      roughness: 0.35,
      emissive: 0x5f1f11,
      emissiveIntensity: 0.18,
    });
    const matInk = new THREE.MeshStandardMaterial({
      color: 0x14213d,
      metalness: 0.42,
      roughness: 0.28,
    });

    const hub = new THREE.Mesh(new THREE.CylinderGeometry(1.15, 1.15, 0.1, 88), matPlate);
    hub.rotation.x = Math.PI / 2;
    group.add(hub);

    const ring = new THREE.Mesh(new THREE.TorusGeometry(1.55, 0.018, 10, 120), matGlass);
    group.add(ring);

    const outer = new THREE.Mesh(new THREE.TorusGeometry(2.45, 0.012, 8, 140), matCoral);
    group.add(outer);

    const nodes: THREE.Mesh[] = [];
    const nodeGeometry = new THREE.SphereGeometry(0.075, 24, 24);
    for (let i = 0; i < 18; i += 1) {
      const angle = (i / 18) * Math.PI * 2;
      const radius = i % 2 === 0 ? 2.45 : 1.55;
      const node = new THREE.Mesh(nodeGeometry, i % 3 === 0 ? matCoral : matGlass);
      node.position.set(Math.cos(angle) * radius, Math.sin(angle) * radius, 0.08);
      nodes.push(node);
      group.add(node);
    }

    const barGeometry = new THREE.BoxGeometry(0.16, 0.7, 0.12);
    for (let i = 0; i < 9; i += 1) {
      const angle = (i / 9) * Math.PI * 2;
      const bar = new THREE.Mesh(barGeometry, i % 2 === 0 ? matInk : matGlass);
      bar.position.set(Math.cos(angle) * 0.62, Math.sin(angle) * 0.62, 0.22);
      bar.rotation.z = angle;
      bar.scale.y = 0.5 + i * 0.08;
      group.add(bar);
    }

    const particleGeometry = new THREE.BufferGeometry();
    const particleCount = 170;
    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i += 1) {
      const radius = 2.9 + Math.random() * 2.1;
      const angle = Math.random() * Math.PI * 2;
      positions[i * 3] = Math.cos(angle) * radius;
      positions[i * 3 + 1] = Math.sin(angle) * radius;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 1.5;
    }
    particleGeometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    const particles = new THREE.Points(
      particleGeometry,
      new THREE.PointsMaterial({
        color: 0xe7f9f5,
        size: 0.018,
        transparent: true,
        opacity: 0.65,
      }),
    );
    scene.add(particles);

    const startedAt = performance.now();
    let frameId = 0;

    const animate = () => {
      const elapsed = (performance.now() - startedAt) / 1000;
      group.rotation.z = elapsed * 0.08;
      group.rotation.x = Math.sin(elapsed * 0.42) * 0.08;
      particles.rotation.z = -elapsed * 0.018;
      nodes.forEach((node, index) => {
        node.scale.setScalar(1 + Math.sin(elapsed * 1.6 + index) * 0.22);
      });
      renderer.render(scene, camera);
      frameId = window.requestAnimationFrame(animate);
    };

    resize();
    const observer = new ResizeObserver(resize);
    observer.observe(mount);
    animate();

    return () => {
      window.cancelAnimationFrame(frameId);
      observer.disconnect();
      renderer.dispose();
      particleGeometry.dispose();
      nodeGeometry.dispose();
      barGeometry.dispose();
      scene.traverse((object) => {
        if (object instanceof THREE.Mesh) {
          object.geometry.dispose();
        }
      });
      matPlate.dispose();
      matGlass.dispose();
      matCoral.dispose();
      matInk.dispose();
      mount.removeChild(renderer.domElement);
    };
  }, []);

  return (
    <div
      ref={mountRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
}
