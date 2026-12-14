"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  RotateCcw,
  Shield,
  Trophy,
  X,
  Zap,
} from "lucide-react";
import { useLanguage } from "@/lib/language-context";

type ZoneId = 0 | 1 | 2 | 3 | 4;

type ZoneSpec = {
  id: ZoneId;
  keyHint: string;
  labelEs: string;
  labelEn: string;
  tx: number; // goal target X (on 520x320 canvas)
  ty: number; // goal target Y
};

const W = 520;
const H = 320;

const ZONES: ZoneSpec[] = [
  { id: 0, keyHint: "Q / 1", labelEs: "Izq. Alta", labelEn: "Top Left", tx: 132, ty: 88 },
  { id: 1, keyHint: "A / ←", labelEs: "Izq. Baja", labelEn: "Low Left", tx: 138, ty: 162 },
  { id: 2, keyHint: "W / ↑", labelEs: "Centro", labelEn: "Center", tx: 260, ty: 122 },
  { id: 3, keyHint: "D / →", labelEs: "Der. Baja", labelEn: "Low Right", tx: 382, ty: 162 },
  { id: 4, keyHint: "E / 5", labelEs: "Der. Alta", labelEn: "Top Right", tx: 388, ty: 88 },
];

type Particle = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  color: string;
};

type GamePhase = "ready" | "telegraph" | "flight" | "result" | "gameover";

type ZorroArqueroModalProps = {
  open: boolean;
  onClose: () => void;
};

function drawFoxGoalkeeper(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  tilt: number,
  diving: boolean
) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(tilt);

  // Subtle ground shadow
  ctx.fillStyle = "rgba(0, 0, 0, 0.35)";
  ctx.beginPath();
  ctx.ellipse(0, 34, 24, 6, 0, 0, Math.PI * 2);
  ctx.fill();

  // Tail (Cobreloa orange + white tip)
  ctx.save();
  ctx.fillStyle = "#FE5000";
  ctx.beginPath();
  ctx.moveTo(12, 16);
  ctx.quadraticCurveTo(36, 18, 32, 2);
  ctx.quadraticCurveTo(22, 6, 12, 10);
  ctx.fill();
  ctx.fillStyle = "#F3EFE7";
  ctx.beginPath();
  ctx.arc(31, 4, 5, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Legs / shorts (Obsidian)
  ctx.fillStyle = "#18181D";
  ctx.fillRect(-12, 18, 9, 14);
  ctx.fillRect(3, 18, 9, 14);

  // Boots (Copper)
  ctx.fillStyle = "#FE5000";
  ctx.fillRect(-14, 29, 11, 5);
  ctx.fillRect(3, 29, 11, 5);

  // Jersey (#FE5000 Cobreloa Orange with white V-stripe)
  ctx.fillStyle = "#FE5000";
  ctx.beginPath();
  ctx.moveTo(-16, -2);
  ctx.lineTo(16, -2);
  ctx.lineTo(13, 20);
  ctx.lineTo(-13, 20);
  ctx.closePath();
  ctx.fill();

  // White chest detail & #1
  ctx.strokeStyle = "#F3EFE7";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(-10, -2);
  ctx.lineTo(0, 6);
  ctx.lineTo(10, -2);
  ctx.stroke();

  ctx.fillStyle = "#0A0A0B";
  ctx.font = "700 10px monospace";
  ctx.textAlign = "center";
  ctx.fillText("1", 0, 16);

  // Arms & Goalkeeper Gloves (outstretched when diving!)
  const armSpread = diving ? 32 : 24;
  const armY = diving ? -10 : 2;
  ctx.strokeStyle = "#FE5000";
  ctx.lineWidth = 6;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(-13, 2);
  ctx.lineTo(-armSpread, armY);
  ctx.moveTo(13, 2);
  ctx.lineTo(armSpread, armY);
  ctx.stroke();

  // Gloves (Bright cream with copper cuff)
  ctx.fillStyle = "#F3EFE7";
  ctx.strokeStyle = "#0A0A0B";
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.arc(-armSpread, armY, 6.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(armSpread, armY, 6.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Stylized Geometric Fox Head
  // Ears
  ctx.fillStyle = "#FE5000";
  ctx.beginPath();
  ctx.moveTo(-15, -16);
  ctx.lineTo(-20, -34);
  ctx.lineTo(-4, -22);
  ctx.closePath();
  ctx.fill();

  ctx.beginPath();
  ctx.moveTo(15, -16);
  ctx.lineTo(20, -34);
  ctx.lineTo(4, -22);
  ctx.closePath();
  ctx.fill();

  // Inner Ears
  ctx.fillStyle = "#0A0A0B";
  ctx.beginPath();
  ctx.moveTo(-13, -18);
  ctx.lineTo(-16, -28);
  ctx.lineTo(-7, -21);
  ctx.closePath();
  ctx.fill();

  ctx.beginPath();
  ctx.moveTo(13, -18);
  ctx.lineTo(16, -28);
  ctx.lineTo(7, -21);
  ctx.closePath();
  ctx.fill();

  // Main Head Diamond
  ctx.fillStyle = "#FE5000";
  ctx.beginPath();
  ctx.moveTo(0, -24);
  ctx.lineTo(19, -12);
  ctx.lineTo(14, -2);
  ctx.lineTo(0, 3);
  ctx.lineTo(-14, -2);
  ctx.lineTo(-19, -12);
  ctx.closePath();
  ctx.fill();

  // White Fox Cheeks & Muzzle
  ctx.fillStyle = "#F3EFE7";
  ctx.beginPath();
  ctx.moveTo(-18, -10);
  ctx.lineTo(-5, -6);
  ctx.lineTo(0, 3);
  ctx.lineTo(-13, -1);
  ctx.closePath();
  ctx.fill();

  ctx.beginPath();
  ctx.moveTo(18, -10);
  ctx.lineTo(5, -6);
  ctx.lineTo(0, 3);
  ctx.lineTo(13, -1);
  ctx.closePath();
  ctx.fill();

  // Determined Eyes
  ctx.fillStyle = "#0A0A0B";
  ctx.fillRect(-9, -14, 5, 3);
  ctx.fillRect(4, -14, 5, 3);

  // Nose
  ctx.beginPath();
  ctx.arc(0, -2, 2.6, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}

function drawFoxStriker(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  runUp: number,
  kicking: boolean
) {
  ctx.save();
  // Approach offset during telegraph & kick follow-through
  const approachY = y + (1 - runUp) * 18;
  const approachX = x - (1 - runUp) * 14;
  ctx.translate(approachX, approachY);

  // Ground shadow
  ctx.fillStyle = "rgba(0, 0, 0, 0.45)";
  ctx.beginPath();
  ctx.ellipse(0, 20, 22, 6, 0, 0, Math.PI * 2);
  ctx.fill();

  // Bushy Fox Tail wagging behind (#FE5000 + cream tip)
  ctx.fillStyle = "#FE5000";
  ctx.beginPath();
  ctx.moveTo(-8, 6);
  ctx.quadraticCurveTo(-32, 16, -34, -2);
  ctx.quadraticCurveTo(-22, -2, -10, 2);
  ctx.fill();
  ctx.fillStyle = "#F3EFE7";
  ctx.beginPath();
  ctx.arc(-33, 0, 5.5, 0, Math.PI * 2);
  ctx.fill();

  // Supporting Left Leg
  ctx.fillStyle = "#18181D";
  ctx.fillRect(-11, 6, 8, 13);
  ctx.fillStyle = "#FE5000";
  ctx.fillRect(-13, 17, 10, 4);

  // Kicking Right Leg (swings forward toward the ball on strike!)
  ctx.save();
  ctx.translate(7, 8);
  ctx.rotate(kicking ? -0.68 : 0.22);
  ctx.fillStyle = "#18181D";
  ctx.fillRect(-4, 0, 8, 13);
  ctx.fillStyle = "#F3EFE7";
  ctx.fillRect(-4, 11, 10, 4.5);
  ctx.restore();

  // Back of Jersey (#FE5000 Cobreloa Orange, #9)
  ctx.fillStyle = "#FE5000";
  ctx.beginPath();
  ctx.moveTo(-16, -16);
  ctx.lineTo(16, -16);
  ctx.lineTo(13, 8);
  ctx.lineTo(-13, 8);
  ctx.closePath();
  ctx.fill();

  // Cream shoulder stripe + #9
  ctx.fillStyle = "#F3EFE7";
  ctx.fillRect(-15, -16, 30, 3);
  ctx.fillStyle = "#0A0A0B";
  ctx.font = "700 12px monospace";
  ctx.textAlign = "center";
  ctx.fillText("9", 0, 2);

  // Arms out for balance
  ctx.strokeStyle = "#FE5000";
  ctx.lineWidth = 5;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(-15, -12);
  ctx.lineTo(-26, -3);
  ctx.moveTo(15, -12);
  ctx.lineTo(25, kicking ? -16 : -2);
  ctx.stroke();

  // Back of Fox Head + Pointed Ears
  ctx.fillStyle = "#FE5000";
  ctx.beginPath();
  ctx.moveTo(-14, -26);
  ctx.lineTo(-20, -44);
  ctx.lineTo(-3, -32);
  ctx.closePath();
  ctx.fill();

  ctx.beginPath();
  ctx.moveTo(14, -26);
  ctx.lineTo(20, -44);
  ctx.lineTo(3, -32);
  ctx.closePath();
  ctx.fill();

  // Dark ear backs
  ctx.fillStyle = "#18181D";
  ctx.beginPath();
  ctx.moveTo(-13, -29);
  ctx.lineTo(-17, -40);
  ctx.lineTo(-7, -33);
  ctx.closePath();
  ctx.fill();

  ctx.beginPath();
  ctx.moveTo(13, -29);
  ctx.lineTo(17, -40);
  ctx.lineTo(7, -33);
  ctx.closePath();
  ctx.fill();

  // Rounded geometric back-of-head crown
  ctx.fillStyle = "#FE5000";
  ctx.beginPath();
  ctx.moveTo(0, -35);
  ctx.lineTo(17, -24);
  ctx.lineTo(13, -15);
  ctx.lineTo(-13, -15);
  ctx.lineTo(-17, -24);
  ctx.closePath();
  ctx.fill();

  // Cheek fluff peeking from the sides
  ctx.fillStyle = "#F3EFE7";
  ctx.fillRect(-17, -23, 4, 5);
  ctx.fillRect(13, -23, 4, 5);

  ctx.restore();
}

export function ZorroArqueroModal({ open, onClose }: ZorroArqueroModalProps) {
  const { lang } = useLanguage();
  const isEs = lang === "es";

  const [mounted, setMounted] = useState(false);
  const [saves, setSaves] = useState(0);
  const [best, setBest] = useState(0);
  const [lives, setLives] = useState(3);
  const [phase, setPhase] = useState<GamePhase>("ready");
  const [banner, setBanner] = useState<string>("");
  const [selectedZone, setSelectedZone] = useState<ZoneId>(2);

  const canvasRef = useRef<HTMLCanvasElement>(null);

  const stateRef = useRef({
    phase: "ready" as GamePhase,
    saves: 0,
    best: 0,
    lives: 3,
    keeperZone: 2 as ZoneId,
    keeperX: 260,
    keeperY: 162,
    keeperTilt: 0,
    shotZone: 2 as ZoneId,
    timer: 0,
    flightProgress: 0,
    lastResult: "" as "save" | "goal" | "",
    particles: [] as Particle[],
  });

  useEffect(() => {
    setMounted(true);
    try {
      const saved = Number(window.localStorage.getItem("ryudakai-zorro-best") || "0");
      if (!Number.isNaN(saved) && saved > 0) {
        stateRef.current.best = saved;
        setBest(saved);
      }
    } catch {
      // Ignore storage errors
    }
  }, []);

  const startNextShot = useCallback(() => {
    const s = stateRef.current;
    s.shotZone = Math.floor(Math.random() * 5) as ZoneId;
    s.keeperZone = 2;
    s.phase = "telegraph";
    s.timer = 0;
    s.flightProgress = 0;
    s.lastResult = "";
    setSelectedZone(2);
    setPhase("telegraph");
    setBanner("");
  }, []);

  const resetGame = useCallback(() => {
    const s = stateRef.current;
    s.saves = 0;
    s.lives = 3;
    s.keeperX = 260;
    s.keeperY = 162;
    s.keeperTilt = 0;
    s.particles = [];
    setSaves(0);
    setLives(3);
    startNextShot();
  }, [startNextShot]);

  const chooseZone = useCallback((zone: ZoneId) => {
    const s = stateRef.current;
    if (s.phase !== "telegraph" && s.phase !== "flight") return;
    s.keeperZone = zone;
    setSelectedZone(zone);
  }, []);

  useEffect(() => {
    if (!open) return;
    resetGame();
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open, resetGame]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      const k = e.key.toLowerCase();
      if (k === "escape") {
        e.preventDefault();
        onClose();
        return;
      }
      if (k === "r" && stateRef.current.phase === "gameover") {
        e.preventDefault();
        resetGame();
        return;
      }
      if (k === "q" || k === "1") {
        e.preventDefault();
        chooseZone(0);
      } else if (k === "a" || k === "arrowleft" || k === "2") {
        e.preventDefault();
        chooseZone(1);
      } else if (k === "w" || k === "arrowup" || k === "3" || k === " ") {
        e.preventDefault();
        chooseZone(2);
      } else if (k === "d" || k === "arrowright" || k === "4") {
        e.preventDefault();
        chooseZone(3);
      } else if (k === "e" || k === "5") {
        e.preventDefault();
        chooseZone(4);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose, resetGame, chooseZone]);

  // Main 60fps Canvas Loop
  useEffect(() => {
    if (!open) return;

    let rafId = 0;
    let lastTime = performance.now();

    const spawnSparks = (x: number, y: number, color: string, count: number) => {
      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + Math.random() * 0.4;
        const speed = 1.8 + Math.random() * 4.2;
        stateRef.current.particles.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          life: 1,
          color,
        });
      }
    };

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      const s = stateRef.current;
      const canvas = canvasRef.current;
      const ctx = canvas?.getContext("2d");

      // Speed scales gently with streak
      const telegraphDuration = Math.max(0.45, 0.78 - s.saves * 0.03);
      const flightDuration = Math.max(0.42, 0.68 - s.saves * 0.024);

      // Update game phase
      if (s.phase === "telegraph") {
        s.timer += dt;
        if (s.timer >= telegraphDuration) {
          s.phase = "flight";
          s.timer = 0;
          s.flightProgress = 0;
          setPhase("flight");
        }
      } else if (s.phase === "flight") {
        s.timer += dt;
        s.flightProgress = Math.min(1, s.timer / flightDuration);

        if (s.flightProgress >= 1) {
          const target = ZONES[s.shotZone];
          const saved = s.keeperZone === s.shotZone;
          s.phase = "result";
          s.timer = 0;

          if (saved) {
            s.saves += 1;
            s.lastResult = "save";
            setSaves(s.saves);
            setBanner(isEs ? "ATAJADA DEL ZORRO" : "FOX SAVE!");
            spawnSparks(target.tx, target.ty, "#FE5000", 22);
            spawnSparks(target.tx, target.ty, "#F3EFE7", 10);

            if (s.saves > s.best) {
              s.best = s.saves;
              setBest(s.saves);
              try {
                window.localStorage.setItem("ryudakai-zorro-best", String(s.saves));
              } catch {
                // Ignore storage errors
              }
            }
          } else {
            s.lives -= 1;
            s.lastResult = "goal";
            setLives(s.lives);
            setBanner(isEs ? "GOL EN CONTRA" : "GOAL CONCEDED");
            spawnSparks(target.tx, target.ty, "#F3EFE7", 14);
          }
          setPhase(s.lives <= 0 ? "gameover" : "result");
          if (s.lives <= 0) {
            s.phase = "gameover";
          }
        }
      } else if (s.phase === "result") {
        s.timer += dt;
        if (s.timer >= 0.92) {
          startNextShot();
        }
      }

      // Smooth Goalkeeper Dive Physics
      const destZone =
        s.phase === "flight" || s.phase === "result"
          ? ZONES[s.keeperZone]
          : { tx: 260, ty: 162, id: 2 as ZoneId };

      const targetX = s.phase === "telegraph" ? 260 + (ZONES[s.keeperZone].tx - 260) * 0.28 : destZone.tx;
      const targetY =
        s.phase === "telegraph"
          ? 162
          : destZone.id === 0 || destZone.id === 4
          ? 112
          : destZone.id === 2
          ? 144
          : 166;
      const targetTilt =
        s.phase === "telegraph"
          ? 0
          : destZone.tx < 240
          ? -0.48
          : destZone.tx > 280
          ? 0.48
          : 0;

      s.keeperX += (targetX - s.keeperX) * Math.min(1, dt * 14);
      s.keeperY += (targetY - s.keeperY) * Math.min(1, dt * 14);
      s.keeperTilt += (targetTilt - s.keeperTilt) * Math.min(1, dt * 14);

      // Update sparks
      s.particles = s.particles
        .map((p) => ({
          ...p,
          x: p.x + p.vx,
          y: p.y + p.vy,
          vy: p.vy + 0.12,
          life: p.life - dt * 1.9,
        }))
        .filter((p) => p.life > 0);

      // Render Canvas
      if (ctx) {
        // Night Atacama Sky
        ctx.fillStyle = "#0A0A0B";
        ctx.fillRect(0, 0, W, H);

        // Desert Horizon Silhouette (Calama / Cordilleras)
        ctx.fillStyle = "#131317";
        ctx.beginPath();
        ctx.moveTo(0, 195);
        ctx.lineTo(80, 168);
        ctx.lineTo(175, 184);
        ctx.lineTo(290, 160);
        ctx.lineTo(410, 182);
        ctx.lineTo(520, 165);
        ctx.lineTo(520, 210);
        ctx.lineTo(0, 210);
        ctx.closePath();
        ctx.fill();

        // Stadium Pitch + Perspective Lines
        ctx.fillStyle = "#111412";
        ctx.fillRect(0, 196, W, H - 196);

        ctx.strokeStyle = "rgba(243, 239, 231, 0.14)";
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(0, 196);
        ctx.lineTo(W, 196);
        ctx.moveTo(95, 196);
        ctx.lineTo(35, H);
        ctx.moveTo(425, 196);
        ctx.lineTo(485, H);
        ctx.stroke();

        // Penalty Spot
        ctx.fillStyle = "#F3EFE7";
        ctx.beginPath();
        ctx.ellipse(260, 286, 6, 2.5, 0, 0, Math.PI * 2);
        ctx.fill();

        // Goal Frame & Wireframe Net
        const gx = 88;
        const gy = 48;
        const gw = 344;
        const gh = 148;

        ctx.fillStyle = "rgba(254, 80, 0, 0.04)";
        ctx.fillRect(gx, gy, gw, gh);

        // Net Mesh
        ctx.strokeStyle = "rgba(243, 239, 231, 0.08)";
        ctx.lineWidth = 1;
        for (let x = gx + 18; x < gx + gw; x += 18) {
          ctx.beginPath();
          ctx.moveTo(x, gy);
          ctx.lineTo(x, gy + gh);
          ctx.stroke();
        }
        for (let y = gy + 18; y < gy + gh; y += 18) {
          ctx.beginPath();
          ctx.moveTo(gx, y);
          ctx.lineTo(gx + gw, y);
          ctx.stroke();
        }

        // Interactive Zone Markers inside Goal
        ZONES.forEach((z) => {
          const isSelected = z.id === s.keeperZone;
          ctx.save();
          ctx.strokeStyle = isSelected ? "rgba(254, 80, 0, 0.78)" : "rgba(243, 239, 231, 0.16)";
          ctx.lineWidth = isSelected ? 1.8 : 1;
          ctx.setLineDash([4, 4]);
          ctx.beginPath();
          ctx.arc(z.tx, z.ty, 22, 0, Math.PI * 2);
          ctx.stroke();
          ctx.setLineDash([]);

          ctx.fillStyle = isSelected ? "#FE5000" : "rgba(243, 239, 231, 0.35)";
          ctx.font = "600 9px monospace";
          ctx.textAlign = "center";
          ctx.fillText(z.keyHint.split(" / ")[0], z.tx, z.ty + 3);
          ctx.restore();
        });

        // Subtle Aim Telegraph Reticle during late telegraph & flight
        if (s.phase === "telegraph" && s.timer > telegraphDuration * 0.45) {
          const target = ZONES[s.shotZone];
          const pulse = 10 + Math.sin(now * 0.025) * 4;
          ctx.strokeStyle = "#FE5000";
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.arc(target.tx, target.ty, pulse, 0, Math.PI * 2);
          ctx.stroke();
        }

        // Crisp White Goalposts
        ctx.strokeStyle = "#F3EFE7";
        ctx.lineWidth = 5;
        ctx.beginPath();
        ctx.moveTo(gx, gy + gh);
        ctx.lineTo(gx, gy);
        ctx.lineTo(gx + gw, gy);
        ctx.lineTo(gx + gw, gy + gh);
        ctx.stroke();

        // Draw El Zorro Arquero
        drawFoxGoalkeeper(
          ctx,
          s.keeperX,
          s.keeperY,
          s.keeperTilt,
          s.phase === "flight" || s.phase === "result"
        );

        // Draw Penalty Ball
        const shot = ZONES[s.shotZone];
        const t = s.phase === "flight" ? s.flightProgress : s.phase === "result" ? 1 : 0;
        const bx = 260 + (shot.tx - 260) * t;
        const arcLift = Math.sin(t * Math.PI) * 44;
        const by = 274 + (shot.ty - 274) * t - arcLift;
        const radius = 12 - t * 4.8;

        // Ball trail during flight
        if (s.phase === "flight") {
          ctx.strokeStyle = "rgba(254, 80, 0, 0.55)";
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(260, 274);
          ctx.quadraticCurveTo((260 + shot.tx) / 2, shot.ty - 24, bx, by);
          ctx.stroke();
        }

        // Ball body
        ctx.fillStyle = "#F3EFE7";
        ctx.beginPath();
        ctx.arc(bx, by, radius, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = "#0A0A0B";
        ctx.lineWidth = 1.5;
        ctx.stroke();

        // Copper pentagon accent on ball
        ctx.fillStyle = "#FE5000";
        ctx.beginPath();
        ctx.arc(bx, by, radius * 0.42, 0, Math.PI * 2);
        ctx.fill();

        // Draw El Zorro Pateador (#9) in the foreground executing the run-up & kick!
        const strikerRunUp =
          s.phase === "telegraph"
            ? Math.min(1, s.timer / Math.max(0.1, telegraphDuration))
            : 1;
        const strikerKicking = s.phase === "flight" || s.phase === "result";
        drawFoxStriker(ctx, 232, 286, strikerRunUp, strikerKicking);

        // Render Sparks
        s.particles.forEach((p) => {
          ctx.globalAlpha = Math.max(0, p.life);
          ctx.fillStyle = p.color;
          ctx.fillRect(p.x - 2, p.y - 2, 4, 4);
        });
        ctx.globalAlpha = 1;
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [open, isEs, startNextShot]);

  const handleCanvasClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const cx = ((e.clientX - rect.left) / rect.width) * W;
    const cy = ((e.clientY - rect.top) / rect.height) * H;

    let closest: ZoneId = 2;
    let bestDist = Infinity;
    ZONES.forEach((z) => {
      const d = Math.hypot(cx - z.tx, cy - z.ty);
      if (d < bestDist) {
        bestDist = d;
        closest = z.id;
      }
    });
    chooseZone(closest);
  };

  if (!mounted) return null;

  return createPortal(
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-[115] flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Zorro Arquero — Cobreloa Easter Egg"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-obsidian/88 backdrop-blur-md"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 14 }}
            transition={{ duration: 0.24 }}
            className="relative z-10 w-full max-w-xl border border-copper bg-obsidian text-cream shadow-[0_0_60px_rgba(254,80,0,0.25)] overflow-hidden"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-line-dark bg-obsidian-surface px-5 py-3.5">
              <div className="flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.16em]">
                <Zap className="h-4 w-4 text-copper" />
                <span className="text-copper font-semibold">COBRELOA // CALAMA</span>
                <span className="text-cream-muted">·</span>
                <span>DUELO DE ZORROS</span>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Cerrar"
                className="inline-flex items-center gap-1 border border-line-dark px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-cream hover:border-copper hover:text-copper cursor-pointer"
              >
                <span>ESC</span>
                <X className="h-3.5 w-3.5" />
              </button>
            </div>

            {/* Scoreboard */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line-dark px-5 py-3 font-mono text-xs">
              <div className="flex items-center gap-5">
                <div>
                  <span className="text-cream-muted mr-1.5">{isEs ? "ATAJADAS" : "SAVES"}</span>
                  <span className="text-copper font-semibold tabular-nums">{saves}</span>
                </div>
                <div className="inline-flex items-center gap-1">
                  <Trophy className="h-3.5 w-3.5 text-copper" />
                  <span className="text-cream-muted">{isEs ? "RÉCORD" : "BEST"}</span>
                  <span className="text-cream font-semibold tabular-nums">{best}</span>
                </div>
              </div>

              <div className="flex items-center gap-1.5" aria-label="Vidas restantes">
                {[0, 1, 2].map((i) => (
                  <Shield
                    key={i}
                    className={`h-4 w-4 transition-colors ${
                      i < lives ? "text-copper fill-copper/25" : "text-white/15"
                    }`}
                  />
                ))}
              </div>
            </div>

            {/* Interactive Stadium Canvas */}
            <div className="relative bg-obsidian p-4">
              <canvas
                ref={canvasRef}
                width={W}
                height={H}
                onClick={handleCanvasClick}
                className="w-full border border-line-dark-strong bg-obsidian cursor-crosshair"
              />

              {/* Live Result Banner */}
              {banner && phase === "result" && (
                <div className="pointer-events-none absolute top-7 inset-x-0 flex justify-center">
                  <span
                    className={`px-3.5 py-1 font-mono text-xs font-semibold uppercase tracking-[0.18em] ${
                      stateRef.current.lastResult === "save"
                        ? "bg-copper text-ink"
                        : "border border-line-dark-strong bg-obsidian text-cream"
                    }`}
                  >
                    {banner}
                  </span>
                </div>
              )}

              {/* Game Over Overlay */}
              {phase === "gameover" && (
                <div className="absolute inset-4 flex flex-col items-center justify-center bg-obsidian/90 backdrop-blur-sm space-y-4 text-center px-4">
                  <div className="font-mono text-xs uppercase tracking-[0.2em] text-copper">
                    {isEs ? "ZORRO DEL DESIERTO · FIN DEL PARTIDO" : "DESERT FOX · FULL TIME"}
                  </div>
                  <div className="display-editorial text-4xl text-cream tabular-nums">
                    {saves} {isEs ? "ATAJADAS" : "SAVES"}
                  </div>
                  <button
                    type="button"
                    onClick={resetGame}
                    className="inline-flex items-center gap-2 bg-copper px-5 py-2.5 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-ink hover:bg-cream transition-colors cursor-pointer"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    <span>{isEs ? "Jugar de nuevo (R)" : "Play again (R)"}</span>
                  </button>
                </div>
              )}
            </div>

            {/* 5 Quick Zone Dive Buttons */}
            <div className="border-t border-line-dark bg-obsidian-surface px-4 py-3 space-y-2.5">
              <div className="grid grid-cols-5 gap-1.5">
                {ZONES.map((z) => {
                  const active = z.id === selectedZone;
                  return (
                    <button
                      key={z.id}
                      type="button"
                      onClick={() => chooseZone(z.id)}
                      className={`border px-1.5 py-2 font-mono text-[10px] uppercase tracking-[0.06em] transition-colors cursor-pointer ${
                        active
                          ? "border-copper bg-copper text-ink font-semibold"
                          : "border-line-dark bg-obsidian text-cream-muted hover:border-copper hover:text-cream"
                      }`}
                    >
                      <span className="block text-[9px] opacity-75">{z.keyHint.split(" / ")[0]}</span>
                      <span className="block truncate">{isEs ? z.labelEs : z.labelEn}</span>
                    </button>
                  );
                })}
              </div>

              <div className="text-center font-mono text-[10px] uppercase tracking-[0.14em] text-cream-muted">
                {isEs
                  ? "Haz clic en el arco o usa Q / A / W / D / E (y Flechas) para atajar el penal"
                  : "Click inside the goal or press Q / A / W / D / E (or Arrows) to dive"}
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>,
    document.body
  );
}
