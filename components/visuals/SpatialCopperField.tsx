"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

const TERRAIN_VERTEX = /* glsl */ `
  uniform float uTime;
  uniform vec2 uPointer;
  uniform float uScroll;
  uniform vec2 uShockOrigin;
  uniform float uShockAge;
  varying float vElevation;
  varying float vDist;
  varying float vShockWave;
  varying vec2 vUv;

  float ridgeNoise(vec2 p, float t) {
    float w1 = sin(p.x * 0.55 + t * 0.42) * cos(p.y * 0.48 - t * 0.31);
    float w2 = sin((p.x + p.y) * 0.36 - t * 0.27) * 0.65;
    float w3 = cos(p.x * 1.05 - p.y * 0.85 + t * 0.5) * 0.28;
    return (w1 + w2 + w3) * 0.68;
  }

  void main() {
    vUv = uv;
    vec3 pos = position;

    float baseWave = ridgeNoise(pos.xy * 0.65 + vec2(0.0, uScroll * 1.8), uTime);

    vec2 pointerWorld = uPointer * vec2(8.5, 5.0);
    float d = distance(pos.xy, pointerWorld);
    float ripple = exp(-d * 0.42) * (1.2 + 0.28 * sin(d * 2.4 - uTime * 3.2));

    float shockDist = distance(pos.xy, uShockOrigin * vec2(8.5, 5.0));
    float shockFront = uShockAge * 7.5;
    float shockEnvelope = exp(-abs(shockDist - shockFront) * 1.4) * exp(-uShockAge * 1.35);
    float shockLift = shockEnvelope * sin((shockDist - shockFront) * 3.8) * 1.35;

    pos.z += baseWave + ripple + shockLift;
    vElevation = pos.z;
    vDist = d;
    vShockWave = shockEnvelope;

    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
  }
`;

const TERRAIN_FRAGMENT = /* glsl */ `
  varying float vElevation;
  varying float vDist;
  varying float vShockWave;
  varying vec2 vUv;

  void main() {
    float contour = abs(fract(vElevation * 2.65) - 0.5);
    float line = 1.0 - smoothstep(0.02, 0.085, contour);

    vec2 gridUv = abs(fract(vUv * 26.0 - 0.5) - 0.5) / fwidth(vUv * 26.0);
    float gridLine = 1.0 - min(min(gridUv.x, gridUv.y), 1.0);

    vec3 obsidian = vec3(0.039, 0.039, 0.043);
    vec3 bronze = vec3(0.58, 0.21, 0.06);
    vec3 copper = vec3(0.996, 0.314, 0.0);
    vec3 cream = vec3(0.953, 0.937, 0.906);

    float heightMix = smoothstep(-0.75, 1.45, vElevation);
    float pointerGlow = exp(-vDist * 0.46);

    vec3 color = mix(obsidian, bronze, heightMix * 0.52);
    color = mix(color, copper, line * (0.46 + heightMix * 0.54) + pointerGlow * 0.44 + vShockWave * 0.85);
    color += cream * (gridLine * (0.04 + pointerGlow * 0.07) + vShockWave * 0.35);

    float edgeFade = smoothstep(0.0, 0.2, vUv.x) * smoothstep(1.0, 0.8, vUv.x)
                   * smoothstep(0.0, 0.22, vUv.y) * smoothstep(1.0, 0.78, vUv.y);

    float alpha = clamp((line * 0.65 + gridLine * 0.14 + heightMix * 0.22 + pointerGlow * 0.32 + vShockWave * 0.6) * edgeFade, 0.0, 0.9);
    gl_FragColor = vec4(color, alpha);
  }
`;

export function SpatialCopperField() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isMobile = window.innerWidth < 768;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isMobile,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      return;
    }

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, isMobile ? 1.5 : 2));
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(46, width / height, 0.1, 100);
    camera.position.set(0, -6.0, 6.6);
    camera.lookAt(0, 0.6, 0);

    const segments = isMobile ? 54 : 112;
    const terrainGeo = new THREE.PlaneGeometry(25, 16, segments, segments);
    const terrainUniforms = {
      uTime: { value: 0 },
      uPointer: { value: new THREE.Vector2(0, 0) },
      uScroll: { value: 0 },
      uShockOrigin: { value: new THREE.Vector2(0, 0) },
      uShockAge: { value: 10.0 },
    };
    const terrainMat = new THREE.ShaderMaterial({
      vertexShader: TERRAIN_VERTEX,
      fragmentShader: TERRAIN_FRAGMENT,
      uniforms: terrainUniforms,
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
    });
    const terrainMesh = new THREE.Mesh(terrainGeo, terrainMat);
    terrainMesh.rotation.x = -0.32;
    terrainMesh.position.y = -0.6;
    scene.add(terrainMesh);

    const particleCount = isMobile ? 80 : 240;
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);
    const cCopper = new THREE.Color("#fe5000");
    const cCream = new THREE.Color("#f3efe7");

    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 22;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 14;
      positions[i * 3 + 2] = Math.random() * 4.8 + 0.2;

      const mixColor = Math.random() > 0.32 ? cCopper : cCream;
      colors[i * 3] = mixColor.r;
      colors[i * 3 + 1] = mixColor.g;
      colors[i * 3 + 2] = mixColor.b;
    }

    const particlesGeo = new THREE.BufferGeometry();
    particlesGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    particlesGeo.setAttribute("color", new THREE.BufferAttribute(colors, 3));

    const particlesMat = new THREE.PointsMaterial({
      size: isMobile ? 0.065 : 0.055,
      vertexColors: true,
      transparent: true,
      opacity: 0.72,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });

    const particles = new THREE.Points(particlesGeo, particlesMat);
    scene.add(particles);

    const targetPointer = new THREE.Vector2(0, 0);
    const smoothPointer = new THREE.Vector2(0, 0);
    let scrollProgress = 0;

    const onPointerMove = (e: PointerEvent) => {
      targetPointer.x = (e.clientX / window.innerWidth) * 2 - 1;
      targetPointer.y = -((e.clientY / window.innerHeight) * 2 - 1);
    };

    const onPointerDown = (e: PointerEvent) => {
      if (prefersReduced) return;
      const target = e.target as HTMLElement | null;
      if (target?.closest("button, a, input, textarea, [role='dialog']")) return;
      terrainUniforms.uShockOrigin.value.set(
        (e.clientX / window.innerWidth) * 2 - 1,
        -((e.clientY / window.innerHeight) * 2 - 1)
      );
      terrainUniforms.uShockAge.value = 0.0;
    };

    const onScroll = () => {
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      scrollProgress = window.scrollY / maxScroll;
    };

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    const onOverdrive = () => {
      if (prefersReduced) return;
      terrainUniforms.uShockOrigin.value.set(0, 0);
      terrainUniforms.uShockAge.value = 0.0;
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerdown", onPointerDown, { passive: true });
    window.addEventListener("ryudakai:overdrive", onOverdrive);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);

    let rafId = 0;
    const clock = new THREE.Clock();

    const renderFrame = () => {
      const delta = Math.min(clock.getDelta(), 0.05);
      const elapsed = clock.elapsedTime;

      smoothPointer.lerp(targetPointer, 0.065);
      terrainUniforms.uPointer.value.copy(smoothPointer);
      terrainUniforms.uScroll.value += (scrollProgress - terrainUniforms.uScroll.value) * 0.075;

      if (!prefersReduced) {
        terrainUniforms.uTime.value = elapsed;
        terrainUniforms.uShockAge.value = Math.min(10.0, terrainUniforms.uShockAge.value + delta);
        particles.rotation.z = elapsed * 0.025 + smoothPointer.x * 0.08;
        particles.position.y = Math.sin(elapsed * 0.35) * 0.18;
      }

      camera.position.x = smoothPointer.x * 0.85;
      camera.position.y = -6.0 + smoothPointer.y * 0.45 + terrainUniforms.uScroll.value * 1.25;
      camera.position.z = 6.6 - terrainUniforms.uScroll.value * 0.75;
      camera.lookAt(0, 0.55, 0);

      renderer.render(scene, camera);

      if (!prefersReduced) {
        rafId = window.requestAnimationFrame(renderFrame);
      }
    };

    renderFrame();

    const onVisibility = () => {
      if (prefersReduced) return;
      if (document.hidden) {
        window.cancelAnimationFrame(rafId);
      } else {
        clock.getDelta();
        rafId = window.requestAnimationFrame(renderFrame);
      }
    };

    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("ryudakai:overdrive", onOverdrive);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      document.removeEventListener("visibilitychange", onVisibility);
      terrainGeo.dispose();
      terrainMat.dispose();
      particlesGeo.dispose();
      particlesMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 opacity-85"
    />
  );
}
