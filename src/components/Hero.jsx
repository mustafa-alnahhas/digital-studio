import React, { useRef, useEffect } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls";
import { gsap } from "gsap";
import "../styles/hero.scss";   

export default function Hero() {
  const canvasRef = useRef(null);
  const rootRef = useRef(null);
  const sceneRef = useRef(null);

  useEffect(() => {
    let rafId;
    let timeoutId;
    let disposeScene;

    const init = () => {
      if (!canvasRef.current) return;

      // Wait for DOM to be ready and get proper dimensions
      const width = canvasRef.current.clientWidth;
      const height = 420;

      if (width === 0) {
        // Try again on next frame if width is 0
        requestAnimationFrame(init);
        return;
      }

      // Clean up any existing Three.js scene
      if (sceneRef.current) {
        sceneRef.current.dispose?.();
      }

      let scene = new THREE.Scene();
      sceneRef.current = scene;

      const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
      camera.position.set(0, 0, 3.4);

      const renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
      renderer.setSize(width, height);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

      // Clear any existing canvas content
      canvasRef.current.innerHTML = "";
      canvasRef.current.appendChild(renderer.domElement);

      // Lights
      const hemi = new THREE.HemisphereLight(0xffffff, 0x444444, 0.6);
      scene.add(hemi);
      const dir = new THREE.DirectionalLight(0xffffff, 0.8);
      dir.position.set(5, 5, 5);
      scene.add(dir);

      // Sphere geometry
      const geometry = new THREE.IcosahedronGeometry(1, 5);
      const material = new THREE.MeshStandardMaterial({
        color: 0x6dd3ff,
        metalness: 0.2,
        roughness: 0.35,
        emissive: 0x002233,
        emissiveIntensity: 0.1,
        flatShading: false,
      });

      const sphere = new THREE.Mesh(geometry, material);
      sphere.scale.set(0.95, 0.95, 0.95);
      scene.add(sphere);

      // Subtle ambient particle points
      const ptsGeo = new THREE.BufferGeometry();
      const count = 150;
      const positions = new Float32Array(count * 3);
      for (let i = 0; i < count; i++) {
        positions[i * 3 + 0] = (Math.random() - 0.5) * 6;
        positions[i * 3 + 1] = (Math.random() - 0.5) * 4;
        positions[i * 3 + 2] = (Math.random() - 0.5) * 4;
      }
      ptsGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
      const ptsMat = new THREE.PointsMaterial({
        size: 0.03,
        opacity: 0.8,
        transparent: true,
        color: 0x6dd3ff,
      });
      const points = new THREE.Points(ptsGeo, ptsMat);
      scene.add(points);

      // Controls
      const controls = new OrbitControls(camera, renderer.domElement);
      controls.enableZoom = false;
      controls.enablePan = false;
      controls.autoRotate = false;

      // Interaction
      const mouse = { x: 0, y: 0 };
      const onMove = (e) => {
        if (!renderer.domElement) return;
        const rect = renderer.domElement.getBoundingClientRect();
        mouse.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        mouse.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      };
      window.addEventListener("pointermove", onMove);

      // Resize handling with debounce
      let resizeTimeout;
      const onResize = () => {
        clearTimeout(resizeTimeout);
        resizeTimeout = setTimeout(() => {
          if (!canvasRef.current || !renderer || !camera) return;
          const w = canvasRef.current.clientWidth;
          const h = height;
          renderer.setSize(w, h);
          camera.aspect = w / h;
          camera.updateProjectionMatrix();
        }, 100);
      };
      window.addEventListener("resize", onResize);

      // Animation loop
      const clock = new THREE.Clock();
      const animate = () => {
        rafId = requestAnimationFrame(animate);
        const t = clock.getElapsedTime();

        // Slow rotation + mouse influence
        sphere.rotation.y = t * 0.45 + mouse.x * 0.6;
        sphere.rotation.x = mouse.y * 0.3;
        sphere.position.x += (mouse.x * 0.6 - sphere.position.x) * 0.06;
        sphere.position.y += (mouse.y * 0.4 - sphere.position.y) * 0.06;

        points.rotation.y = t * 0.02;

        renderer.render(scene, camera);
      };
      animate();

      // Entrance animation
      gsap.fromTo(
        rootRef.current,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.9, ease: "power3.out", delay: 0.1 }
      );

      // Provide cleanup for this init
      disposeScene = () => {
        if (rafId) cancelAnimationFrame(rafId);
        window.removeEventListener("pointermove", onMove);
        window.removeEventListener("resize", onResize);
        if (controls) controls.dispose();
        if (renderer) {
          renderer.dispose();
          if (canvasRef.current) {
            canvasRef.current.innerHTML = "";
          }
        }
        if (scene) {
          scene.clear();
          scene = null;
        }
      };
    };

    // Initialize with a slight delay to ensure DOM is ready
    timeoutId = setTimeout(init, 100);

    return () => {
      if (timeoutId) clearTimeout(timeoutId);
      if (disposeScene) disposeScene();
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <section id="hero" className="hero" ref={rootRef} aria-label="Hero">
      <div className="container hero-inner">
        <div className="hero-copy">
          <h1 className="headline">We Build Digital Experiences</h1>
          <p className="sub">
            Digital Studio crafts performant websites, immersive product experiences, and
            delightful micro-interactions.
          </p>

          <div className="hero-actions">
            <a href="#contact" className="btn primary">Start your project</a>
            <a href="#cases" className="btn ghost">See our work</a>
          </div>
        </div>

        <div className="hero-canvas" ref={canvasRef} role="img" aria-label="Interactive hero visualization" />
      </div>
    </section>
  );
}