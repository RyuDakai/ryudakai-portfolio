"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { Activity, Sparkles } from "lucide-react";

const ORB_VERTEX = /* glsl */ `
  uniform float uTime;
  uniform float uTurbulence;
  uniform float uPulse;
  uniform vec2 uPointer;
  varying vec3 vNormal;
  varying vec3 vWorldPos;
  varying float vDisplacement;

  vec3 mod289(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
  vec4 mod289(vec4 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
  vec4 permute(vec4 x) { return mod289(((x * 34.0) + 1.0) * x); }
  vec4 taylorInvSqrt(vec4 r) { return 1.79284291400159 - 0.85373472095314 * r; }

  float snoise(vec3 v) {
    const vec2 C = vec2(1.0 / 6.0, 1.0 / 3.0);
    const vec4 D = vec4(0.0, 0.5, 1.0, 2.0);
    vec3 i  = floor(v + dot(v, C.yyy));
    vec3 x0 = v - i + dot(i, C.xxx);
    vec3 g = step(x0.yzx, x0.xyz);
    vec3 l = 1.0 - g;
    vec3 i1 = min(g.xyz, l.zxy);
    vec3 i2 = max(g.xyz, l.zxy);
    vec3 x1 = x0 - i1 + C.xxx;
    vec3 x2 = x0 - i2 + C.yyy;
    vec3 x3 = x0 - D.yyy;
    i = mod289(i);
    vec4 p = permute(permute(permute(
              i.z + vec4(0.0, i1.z, i2.z, 1.0))
            + i.y + vec4(0.0, i1.y, i2.y, 1.0))
            + i.x + vec4(0.0, i1.x, i2.x, 1.0));
    float n_ = 0.142857142857;
    vec3 ns = n_ * D.wyz - D.xzx;
    vec4 j = p - 49.0 * floor(p * ns.z * ns.z);
    vec4 x_ = floor(j * ns.z);
    vec4 y_ = floor(j - 7.0 * x_);
    vec4 x = x_ * ns.x + ns.yyyy;
    vec4 y = y_ * ns.x + ns.yyyy;
    vec4 h = 1.0 - abs(x) - abs(y);
    vec4 b0 = vec4(x.xy, y.xy);
    vec4 b1 = vec4(x.zw, y.zw);
    vec4 s0 = floor(b0) * 2.0 + 1.0;
    vec4 s1 = floor(b1) * 2.0 + 1.0;
    vec4 sh = -step(h, vec4(0.0));
    vec4 a0 = b0.xzyw + s0.xzyw * sh.xxyy;
    vec4 a1 = b1.xzyw + s1.xzyw * sh.zzww;
    vec3 p0 = vec3(a0.xy, h.x);
    vec3 p1 = vec3(a0.zw, h.y);
    vec3 p2 = vec3(a1.xy, h.z);
    vec3 p3 = vec3(a1.zw, h.w);
    vec4 norm = taylorInvSqrt(vec4(dot(p0, p0), dot(p1, p1), dot(p2, p2), dot(p3, p3)));
    p0 *= norm.x; p1 *= norm.y; p2 *= norm.z; p3 *= norm.w;
    vec4 m = max(0.6 - vec4(dot(x0, x0), dot(x1, x1), dot(x2, x2), dot(x3, x3)), 0.0);
    m = m * m;
    return 42.0 * dot(m * m, vec4(dot(p0, x0), dot(p1, x1), dot(p2, x2), dot(p3, x3)));
  }

  float calcDisp(vec3 p) {
    float n1 = snoise(p * 1.15 + vec3(uTime * 0.28, uTime * 0.19, -uTime * 0.22));
    float n2 = snoise(p * 2.35 - vec3(uTime * 0.35, -uTime * 0.25, uTime * 0.3)) * 0.42;
    float ptr = dot(normalize(p.xy + 0.001), uPointer) * 0.14;
    return (n1 + n2) * (0.28 + uTurbulence * 0.24 + uPulse * 0.28) + ptr * 0.35;
  }

  void main() {
    float disp = calcDisp(position);
    vec3 displaced = position + normal * disp;

    float eps = 0.025;
    vec3 tangent = normalize(cross(normal, abs(normal.y) > 0.9 ? vec3(1.0, 0.0, 0.0) : vec3(0.0, 1.0, 0.0)));
    vec3 bitangent = normalize(cross(normal, tangent));
    vec3 pT = position + tangent * eps;
    vec3 pB = position + bitangent * eps;
    vec3 dT = (pT + normal * calcDisp(pT)) - displaced;
    vec3 dB = (pB + normal * calcDisp(pB)) - displaced;
    vec3 perturbedNormal = normalize(cross(dT, dB));

    vNormal = normalize(normalMatrix * perturbedNormal);
    vec4 worldPosition = modelMatrix * vec4(displaced, 1.0);
    vWorldPos = worldPosition.xyz;
    vDisplacement = disp;

    gl_Position = projectionMatrix * viewMatrix * worldPosition;
  }
`;

const ORB_FRAGMENT = /* glsl */ `
  uniform float uPulse;
  varying vec3 vNormal;
  varying vec3 vWorldPos;
  varying float vDisplacement;

  void main() {
    vec3 N = normalize(vNormal);
    vec3 V = normalize(cameraPosition - vWorldPos);

    vec3 keyLight = normalize(vec3(2.8, 3.4, 3.2));
    vec3 fillLight = normalize(vec3(-3.0, -1.6, 2.2));
    vec3 rimLight = normalize(vec3(0.4, 2.5, -2.8));

    float diffKey = max(dot(N, keyLight), 0.0);
    float diffFill = max(dot(N, fillLight), 0.0);

    vec3 H1 = normalize(keyLight + V);
    float spec1 = pow(max(dot(N, H1), 0.0), 44.0);

    vec3 H2 = normalize(rimLight + V);
    float spec2 = pow(max(dot(N, H2), 0.0), 20.0);

    float fresnel = pow(1.0 - max(dot(N, V), 0.0), 2.5);

    vec3 deepObsidian = vec3(0.035, 0.035, 0.042);
    vec3 darkBronze   = vec3(0.42, 0.14, 0.04);
    vec3 moltenCopper = vec3(0.996, 0.314, 0.0);
    vec3 warmGold     = vec3(1.0, 0.72, 0.44);
    vec3 cream        = vec3(0.953, 0.937, 0.906);

    float ridgeMask = smoothstep(-0.18, 0.34, vDisplacement);

    vec3 color = mix(deepObsidian, darkBronze, diffKey * 0.72 + ridgeMask * 0.45);
    color = mix(color, moltenCopper, clamp(fresnel * 1.25 + ridgeMask * 0.55 + uPulse * 0.4, 0.0, 1.0));
    color += warmGold * spec1 * 0.95;
    color += cream * spec2 * 0.42;
    color += moltenCopper * diffFill * 0.3;

    float band = smoothstep(0.92, 0.98, abs(sin(vDisplacement * 24.0)));
    color = mix(color, cream, band * 0.25);

    gl_FragColor = vec4(color, 1.0);
  }
`;

export function LiquidCopperOrb({
  hintLabel,
  pulseLabel,
}: {
  hintLabel: string;
  pulseLabel: string;
}) {
  const mountRef = useRef<HTMLDivElement>(null);
  const pulseTriggerRef = useRef<() => void>(() => {});
  const [energyMode, setEnergyMode] = useState<"calm" | "kinetic">("calm");
  const energyRef = useRef(0.18);

  useEffect(() => {
    energyRef.current = energyMode === "kinetic" ? 1.0 : 0.18;
  }, [energyMode]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isMobile = window.innerWidth < 768;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      return;
    }

    const w = container.clientWidth || 420;
    const h = container.clientHeight || 420;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(w, h);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, w / h, 0.1, 50);
    camera.position.set(0, 0, 5.4);

    const detail = isMobile ? 36 : 58;
    const orbGeo = new THREE.IcosahedronGeometry(1.52, detail);
    const orbUniforms = {
      uTime: { value: 0 },
      uTurbulence: { value: 0.18 },
      uPulse: { value: 0 },
      uPointer: { value: new THREE.Vector2(0, 0) },
    };
    const orbMat = new THREE.ShaderMaterial({
      vertexShader: ORB_VERTEX,
      fragmentShader: ORB_FRAGMENT,
      uniforms: orbUniforms,
    });
    const orbMesh = new THREE.Mesh(orbGeo, orbMat);
    scene.add(orbMesh);

    const ringGeo1 = new THREE.TorusGeometry(2.12, 0.008, 12, 110);
    const ringMat1 = new THREE.MeshBasicMaterial({
      color: 0xf3efe7,
      transparent: true,
      opacity: 0.22,
    });
    const ring1 = new THREE.Mesh(ringGeo1, ringMat1);
    ring1.rotation.x = Math.PI * 0.36;
    ring1.rotation.y = Math.PI * 0.14;
    scene.add(ring1);

    const ringGeo2 = new THREE.TorusGeometry(2.42, 0.01, 12, 110);
    const ringMat2 = new THREE.MeshBasicMaterial({
      color: 0xfe5000,
      transparent: true,
      opacity: 0.65,
    });
    const ring2 = new THREE.Mesh(ringGeo2, ringMat2);
    ring2.rotation.x = -Math.PI * 0.32;
    ring2.rotation.y = -Math.PI * 0.22;
    scene.add(ring2);

    const targetPointer = new THREE.Vector2(0, 0);
    const smoothPointer = new THREE.Vector2(0, 0);
    let pulseVal = 0;

    pulseTriggerRef.current = () => {
      pulseVal = 1.0;
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / Math.max(1, rect.width)) * 2 - 1;
      const ny = -(((e.clientY - rect.top) / Math.max(1, rect.height)) * 2 - 1);
      targetPointer.set(
        Math.max(-1.2, Math.min(1.2, nx)),
        Math.max(-1.2, Math.min(1.2, ny))
      );
    };

    const onResize = () => {
      if (!container) return;
      const cw = container.clientWidth || 400;
      const ch = container.clientHeight || 400;
      camera.aspect = cw / ch;
      camera.updateProjectionMatrix();
      renderer.setSize(cw, ch);
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("resize", onResize);

    const clock = new THREE.Clock();
    let rafId = 0;
    let isVisible = true;

    const animate = () => {
      if (!isVisible || document.hidden) {
        rafId = 0;
        return;
      }

      const elapsed = clock.getElapsedTime();
      smoothPointer.lerp(targetPointer, 0.07);
      orbUniforms.uPointer.value.copy(smoothPointer);
      orbUniforms.uTurbulence.value += (energyRef.current - orbUniforms.uTurbulence.value) * 0.06;

      pulseVal *= 0.93;
      orbUniforms.uPulse.value = pulseVal;

      if (!prefersReduced) {
        orbUniforms.uTime.value = elapsed;
        orbMesh.rotation.y = elapsed * 0.22 + smoothPointer.x * 0.55;
        orbMesh.rotation.x = elapsed * 0.12 - smoothPointer.y * 0.45;
        ring1.rotation.z = elapsed * 0.22;
        ring2.rotation.z = -elapsed * 0.16;
      }

      renderer.render(scene, camera);

      if (!prefersReduced) {
        rafId = window.requestAnimationFrame(animate);
      }
    };

    const resumeIfNeeded = () => {
      if (prefersReduced || rafId !== 0 || !isVisible || document.hidden) return;
      clock.getDelta();
      rafId = window.requestAnimationFrame(animate);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        isVisible = Boolean(entry?.isIntersecting);
        if (isVisible) {
          resumeIfNeeded();
        } else if (rafId) {
          window.cancelAnimationFrame(rafId);
          rafId = 0;
        }
      },
      { threshold: 0.02 }
    );
    observer.observe(container);

    const onVisibility = () => {
      if (document.hidden && rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      } else {
        resumeIfNeeded();
      }
    };

    const onOverdrive = () => {
      pulseVal = 1.45;
      energyRef.current = 1.0;
      setEnergyMode("kinetic");
      resumeIfNeeded();
    };

    document.addEventListener("visibilitychange", onVisibility);
    window.addEventListener("ryudakai:overdrive", onOverdrive);

    animate();

    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener("ryudakai:overdrive", onOverdrive);
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("resize", onResize);
      orbGeo.dispose();
      orbMat.dispose();
      ringGeo1.dispose();
      ringMat1.dispose();
      ringGeo2.dispose();
      ringMat2.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div className="relative flex flex-col">
      {/* Floating Transparent 3D Sculpture Stage (no solid card box!) */}
      <div className="relative">
        {/* Subtle copper ambient aura behind floating orb */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-6 rounded-full opacity-25 blur-3xl"
          style={{ background: "radial-gradient(circle, #FE5000 0%, transparent 70%)" }}
        />

        <div
          ref={mountRef}
          onClick={() => pulseTriggerRef.current()}
          data-cursor="PULSE"
          className="relative h-[300px] sm:h-[360px] lg:h-[420px] w-full cursor-pointer"
        />
      </div>

      {/* Minimal Floating Dark Telemetry Strip */}
      <div className="flex flex-wrap items-center justify-between gap-2 border border-line-dark bg-obsidian/75 backdrop-blur-md px-3.5 py-2 font-mono text-[10px] uppercase tracking-[0.16em] text-cream-muted">
        <span className="inline-flex items-center gap-2 text-cream">
          <span className="h-1.5 w-1.5 bg-copper animate-pulse" />
          <span>{hintLabel}</span>
        </span>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setEnergyMode((m) => (m === "calm" ? "kinetic" : "calm"))}
            className="inline-flex items-center gap-1 border border-line-dark bg-obsidian-surface px-2 py-0.5 text-[10px] text-cream hover:border-copper hover:text-copper transition-colors cursor-pointer"
          >
            <Activity className="h-3 w-3 text-copper" />
            <span>{energyMode === "calm" ? "CALM" : "KINETIC"}</span>
          </button>
          <button
            type="button"
            onClick={() => pulseTriggerRef.current()}
            className="inline-flex items-center gap-1 bg-copper px-2 py-0.5 text-[10px] font-semibold text-ink hover:bg-cream transition-colors cursor-pointer"
          >
            <Sparkles className="h-3 w-3" />
            <span>{pulseLabel}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
