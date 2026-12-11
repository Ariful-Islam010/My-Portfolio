import { useEffect, useRef } from 'react';
import * as THREE from 'three';

interface SpaceBackgroundProps {
  enabled: boolean;
  isDark: boolean;
}

export function SpaceBackground({ enabled, isDark }: SpaceBackgroundProps) {
  const threeContainerRef = useRef<HTMLDivElement>(null);
  const canvas2dRef = useRef<HTMLCanvasElement>(null);

  // Three.js 3D Wireframe Polyhedron + Orbital Rings
  useEffect(() => {
    const container = threeContainerRef.current;
    if (!container || !enabled) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      45,
      window.innerWidth / window.innerHeight,
      0.1,
      100
    );
    camera.position.z = 7.2;

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance',
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const group = new THREE.Group();
    group.position.set(0.4, 0.1, 0);
    scene.add(group);

    // Inner glowing faceted core
    const coreGeo = new THREE.IcosahedronGeometry(1.18, 0);
    const coreMat = new THREE.MeshBasicMaterial({
      color: 0xea580c,
      transparent: true,
      opacity: isDark ? 0.24 : 0.16,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    group.add(coreMesh);

    // Outer orange wireframe geodesic sphere
    const wireGeo = new THREE.IcosahedronGeometry(1.88, 1);
    const wireEdges = new THREE.EdgesGeometry(wireGeo);
    const wireMat = new THREE.LineBasicMaterial({
      color: 0xf97316,
      transparent: true,
      opacity: isDark ? 0.38 : 0.28,
    });
    const wireSegments = new THREE.LineSegments(wireEdges, wireMat);
    group.add(wireSegments);

    // Secondary teal wireframe shell
    const tealGeo = new THREE.DodecahedronGeometry(1.52, 0);
    const tealEdges = new THREE.EdgesGeometry(tealGeo);
    const tealMat = new THREE.LineBasicMaterial({
      color: 0x14b8a6,
      transparent: true,
      opacity: isDark ? 0.34 : 0.24,
    });
    const tealSegments = new THREE.LineSegments(tealEdges, tealMat);
    group.add(tealSegments);

    // Orbit Ring 1 (Orange)
    const ring1Geo = new THREE.TorusGeometry(2.55, 0.012, 8, 96);
    const ring1Mat = new THREE.MeshBasicMaterial({
      color: 0xf97316,
      transparent: true,
      opacity: isDark ? 0.42 : 0.3,
    });
    const ring1 = new THREE.Mesh(ring1Geo, ring1Mat);
    ring1.rotation.x = Math.PI / 2.6;
    ring1.rotation.y = 0.35;
    group.add(ring1);

    // Orbit Ring 2 (Teal)
    const ring2Geo = new THREE.TorusGeometry(2.95, 0.01, 8, 96);
    const ring2Mat = new THREE.MeshBasicMaterial({
      color: 0x14b8a6,
      transparent: true,
      opacity: isDark ? 0.34 : 0.24,
    });
    const ring2 = new THREE.Mesh(ring2Geo, ring2Mat);
    ring2.rotation.x = -Math.PI / 3.1;
    ring2.rotation.y = -0.55;
    group.add(ring2);

    // Satellite markers on the rings
    const sat1 = new THREE.Mesh(
      new THREE.BoxGeometry(0.16, 0.16, 0.16),
      new THREE.MeshBasicMaterial({ color: 0xf97316 })
    );
    const sat2 = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.13),
      new THREE.MeshBasicMaterial({ color: 0x14b8a6 })
    );
    ring1.add(sat1);
    sat1.position.set(2.55, 0, 0);
    ring2.add(sat2);
    sat2.position.set(-2.95, 0, 0);

    let mouseX = 0;
    let mouseY = 0;
    let scrollProgress = 0;

    const handleMouseMove = (e: MouseEvent) => {
      mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
      mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
    };

    const handleScroll = () => {
      const maxScroll = Math.max(1, document.body.scrollHeight - window.innerHeight);
      scrollProgress = window.scrollY / maxScroll;
    };

    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleResize);

    let animId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      animId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      wireSegments.rotation.y = t * 0.12 + mouseX * 0.35 + scrollProgress * 2.2;
      wireSegments.rotation.x = t * 0.07 + mouseY * 0.25;

      tealSegments.rotation.y = -t * 0.15;
      tealSegments.rotation.z = t * 0.09;

      coreMesh.rotation.y = t * 0.18;
      coreMesh.rotation.x = -t * 0.1;

      ring1.rotation.z = t * 0.28;
      ring2.rotation.z = -t * 0.22;

      group.position.x += (0.4 + mouseX * 0.45 - group.position.x) * 0.04;
      group.position.y += (0.1 - mouseY * 0.35 - group.position.y) * 0.04;

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);
      coreGeo.dispose();
      coreMat.dispose();
      wireGeo.dispose();
      wireEdges.dispose();
      wireMat.dispose();
      tealGeo.dispose();
      tealEdges.dispose();
      tealMat.dispose();
      ring1Geo.dispose();
      ring1Mat.dispose();
      ring2Geo.dispose();
      ring2Mat.dispose();
      renderer.dispose();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [enabled, isDark]);

  // 2D Constellation Particle Network Canvas
  useEffect(() => {
    const canvas = canvas2dRef.current;
    if (!canvas || !enabled) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const particleCount = Math.min(68, Math.floor((width * height) / 22000));
    const particles = Array.from({ length: particleCount }, (_, i) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.38,
      vy: (Math.random() - 0.5) * 0.38,
      radius: Math.random() * 1.8 + 0.8,
      isOrange: i % 3 !== 0,
    }));

    const mouse = { x: -9999, y: -9999 };
    const onMove = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };
    const onResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    window.addEventListener('resize', onResize);

    let animId = 0;
    const draw = () => {
      animId = requestAnimationFrame(draw);
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = p.isOrange
          ? isDark
            ? 'rgba(249, 115, 22, 0.55)'
            : 'rgba(249, 115, 22, 0.45)'
          : isDark
            ? 'rgba(20, 184, 166, 0.5)'
            : 'rgba(20, 184, 166, 0.4)';
        ctx.fill();

        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const dx = p.x - q.x;
          const dy = p.y - q.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 145) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            const alpha = (1 - dist / 145) * (isDark ? 0.16 : 0.12);
            ctx.strokeStyle = p.isOrange
              ? `rgba(249, 115, 22, ${alpha})`
              : `rgba(20, 184, 166, ${alpha})`;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }

        // Connect subtly to mouse
        const mdx = p.x - mouse.x;
        const mdy = p.y - mouse.y;
        const mdist = Math.hypot(mdx, mdy);
        if (mdist < 160) {
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.strokeStyle = `rgba(249, 115, 22, ${(1 - mdist / 160) * 0.28})`;
          ctx.lineWidth = 0.9;
          ctx.stroke();
        }
      }
    };
    draw();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('resize', onResize);
    };
  }, [enabled, isDark]);

  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      {/* Base grid */}
      <div className="bg-grid-pattern absolute inset-0" />

      {/* Ambient radial glows */}
      <div
        className="absolute -left-40 -top-40 h-[560px] w-[560px] rounded-full blur-[140px]"
        style={{
          background: isDark
            ? 'radial-gradient(circle, rgba(249,115,22,0.16) 0%, transparent 70%)'
            : 'radial-gradient(circle, rgba(249,115,22,0.12) 0%, transparent 70%)',
        }}
      />
      <div
        className="absolute -right-40 top-1/4 h-[520px] w-[520px] rounded-full blur-[140px]"
        style={{
          background: isDark
            ? 'radial-gradient(circle, rgba(20,184,166,0.14) 0%, transparent 70%)'
            : 'radial-gradient(circle, rgba(20,184,166,0.10) 0%, transparent 70%)',
        }}
      />

      {enabled && (
        <>
          <canvas ref={canvas2dRef} className="absolute inset-0 h-full w-full" />
          <div ref={threeContainerRef} className="absolute inset-0 h-full w-full opacity-90" />
        </>
      )}
    </div>
  );
}
