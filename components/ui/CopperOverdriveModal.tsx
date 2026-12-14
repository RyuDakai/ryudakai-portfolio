"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Gamepad2,
  RotateCcw,
  Trophy,
  X,
  Zap,
} from "lucide-react";
import { useLanguage } from "@/lib/language-context";

type Point = { x: number; y: number };
type Direction = "UP" | "DOWN" | "LEFT" | "RIGHT";

const COLS = 20;
const ROWS = 14;
const CELL = 22;

const INITIAL_SNAKE: Point[] = [
  { x: 10, y: 7 },
  { x: 9, y: 7 },
  { x: 8, y: 7 },
];

function randomFood(occupied: Point[]): Point {
  const free: Point[] = [];
  for (let x = 0; x < COLS; x++) {
    for (let y = 0; y < ROWS; y++) {
      if (!occupied.some((p) => p.x === x && p.y === y)) {
        free.push({ x, y });
      }
    }
  }
  if (free.length === 0) return { x: 0, y: 0 };
  return free[Math.floor(Math.random() * free.length)];
}

type CopperOverdriveModalProps = {
  open: boolean;
  onClose: () => void;
};

export function CopperOverdriveModal({ open, onClose }: CopperOverdriveModalProps) {
  const { lang } = useLanguage();
  const isEs = lang === "es";

  const [mounted, setMounted] = useState(false);
  const [score, setScore] = useState(0);
  const [best, setBest] = useState(0);
  const [gameOver, setGameOver] = useState(false);
  const [overdrive, setOverdrive] = useState(false);

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const snakeRef = useRef<Point[]>(INITIAL_SNAKE);
  const dirRef = useRef<Direction>("RIGHT");
  const nextDirRef = useRef<Direction>("RIGHT");
  const foodRef = useRef<Point>({ x: 15, y: 7 });
  const scoreRef = useRef(0);
  const bestRef = useRef(0);

  useEffect(() => {
    setMounted(true);
    try {
      const saved = Number(window.localStorage.getItem("ryudakai-snake-best") || "0");
      if (!Number.isNaN(saved) && saved > 0) {
        bestRef.current = saved;
        setBest(saved);
      }
    } catch {
      // Ignore storage errors
    }
  }, []);

  const resetGame = useCallback(() => {
    snakeRef.current = [...INITIAL_SNAKE];
    dirRef.current = "RIGHT";
    nextDirRef.current = "RIGHT";
    foodRef.current = randomFood(INITIAL_SNAKE);
    scoreRef.current = 0;
    setScore(0);
    setGameOver(false);
  }, []);

  useEffect(() => {
    if (!open) return;
    resetGame();
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open, resetGame]);

  const queueDirection = useCallback((next: Direction) => {
    const current = dirRef.current;
    if (
      (current === "UP" && next === "DOWN") ||
      (current === "DOWN" && next === "UP") ||
      (current === "LEFT" && next === "RIGHT") ||
      (current === "RIGHT" && next === "LEFT")
    ) {
      return;
    }
    nextDirRef.current = next;
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      const k = e.key.toLowerCase();
      if (k === "escape") {
        e.preventDefault();
        onClose();
        return;
      }
      if (k === "arrowup" || k === "w") {
        e.preventDefault();
        queueDirection("UP");
      } else if (k === "arrowdown" || k === "s") {
        e.preventDefault();
        queueDirection("DOWN");
      } else if (k === "arrowleft" || k === "a") {
        e.preventDefault();
        queueDirection("LEFT");
      } else if (k === "arrowright" || k === "d") {
        e.preventDefault();
        queueDirection("RIGHT");
      } else if (k === "r" && gameOver) {
        e.preventDefault();
        resetGame();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, gameOver, onClose, queueDirection, resetGame]);

  useEffect(() => {
    if (!open || gameOver) return;

    const draw = () => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      ctx.fillStyle = "#0A0A0B";
      ctx.fillRect(0, 0, COLS * CELL, ROWS * CELL);

      // Subtle architectural grid
      ctx.strokeStyle = "rgba(243, 239, 231, 0.06)";
      ctx.lineWidth = 1;
      for (let x = 0; x <= COLS; x++) {
        ctx.beginPath();
        ctx.moveTo(x * CELL, 0);
        ctx.lineTo(x * CELL, ROWS * CELL);
        ctx.stroke();
      }
      for (let y = 0; y <= ROWS; y++) {
        ctx.beginPath();
        ctx.moveTo(0, y * CELL);
        ctx.lineTo(COLS * CELL, y * CELL);
        ctx.stroke();
      }

      // Draw Copper Data Packet (Food)
      const food = foodRef.current;
      ctx.fillStyle = "#F3EFE7";
      ctx.fillRect(food.x * CELL + 4, food.y * CELL + 4, CELL - 8, CELL - 8);
      ctx.strokeStyle = "#FE5000";
      ctx.lineWidth = 2;
      ctx.strokeRect(food.x * CELL + 2, food.y * CELL + 2, CELL - 4, CELL - 4);

      // Draw Snake Segments
      snakeRef.current.forEach((seg, idx) => {
        const isHead = idx === 0;
        const alpha = Math.max(0.28, 1 - idx * 0.045);
        ctx.fillStyle = isHead ? "#FE5000" : `rgba(254, 80, 0, ${alpha.toFixed(2)})`;
        ctx.fillRect(seg.x * CELL + 2, seg.y * CELL + 2, CELL - 4, CELL - 4);
      });
    };

    draw();

    const tickMs = overdrive ? 76 : 112;
    const interval = window.setInterval(() => {
      dirRef.current = nextDirRef.current;
      const head = snakeRef.current[0];
      const next: Point = {
        x:
          dirRef.current === "LEFT"
            ? head.x - 1
            : dirRef.current === "RIGHT"
            ? head.x + 1
            : head.x,
        y:
          dirRef.current === "UP"
            ? head.y - 1
            : dirRef.current === "DOWN"
            ? head.y + 1
            : head.y,
      };

      const hitWall = next.x < 0 || next.x >= COLS || next.y < 0 || next.y >= ROWS;
      const hitSelf = snakeRef.current.some((seg) => seg.x === next.x && seg.y === next.y);

      if (hitWall || hitSelf) {
        setGameOver(true);
        return;
      }

      const ate = next.x === foodRef.current.x && next.y === foodRef.current.y;
      const nextSnake = [next, ...snakeRef.current];
      if (!ate) {
        nextSnake.pop();
      } else {
        scoreRef.current += overdrive ? 20 : 10;
        setScore(scoreRef.current);
        if (scoreRef.current > bestRef.current) {
          bestRef.current = scoreRef.current;
          setBest(scoreRef.current);
          try {
            window.localStorage.setItem("ryudakai-snake-best", String(scoreRef.current));
          } catch {
            // Ignore storage errors
          }
        }
        foodRef.current = randomFood(nextSnake);
      }

      snakeRef.current = nextSnake;
      draw();
    }, tickMs);

    return () => window.clearInterval(interval);
  }, [open, gameOver, overdrive]);

  if (!mounted) return null;

  return createPortal(
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-[115] flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Copper Overdrive Snake"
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
            className="relative z-10 w-full max-w-lg border border-copper bg-obsidian text-cream shadow-[0_0_60px_rgba(254,80,0,0.22)] overflow-hidden"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-line-dark bg-obsidian-surface px-5 py-3.5">
              <div className="flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.16em]">
                <Gamepad2 className="h-4 w-4 text-copper" />
                <span className="text-copper font-semibold">EASTER EGG</span>
                <span className="text-cream-muted">//</span>
                <span>COPPER SNAKE</span>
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

            {/* Score & Speed Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line-dark px-5 py-3 font-mono text-xs">
              <div className="flex items-center gap-5">
                <div>
                  <span className="text-cream-muted mr-1.5">SCORE</span>
                  <span className="text-copper font-semibold tabular-nums">{score}</span>
                </div>
                <div className="inline-flex items-center gap-1">
                  <Trophy className="h-3.5 w-3.5 text-copper" />
                  <span className="text-cream-muted">BEST</span>
                  <span className="text-cream font-semibold tabular-nums">{best}</span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setOverdrive((prev) => !prev)}
                className={`inline-flex items-center gap-1.5 border px-2.5 py-1 text-[10px] uppercase tracking-[0.14em] transition-colors cursor-pointer ${
                  overdrive
                    ? "border-copper bg-copper text-ink font-semibold"
                    : "border-line-dark bg-obsidian-surface text-cream-muted hover:text-cream"
                }`}
              >
                <Zap className="h-3 w-3" />
                <span>{overdrive ? "OVERDRIVE 2X" : "NORMAL"}</span>
              </button>
            </div>

            {/* Game Canvas */}
            <div className="relative flex items-center justify-center bg-obsidian p-4">
              <canvas
                ref={canvasRef}
                width={COLS * CELL}
                height={ROWS * CELL}
                className="w-full max-w-[440px] border border-line-dark-strong bg-obsidian"
                style={{ imageRendering: "pixelated" }}
              />

              {gameOver && (
                <div className="absolute inset-4 flex flex-col items-center justify-center bg-obsidian/90 backdrop-blur-sm space-y-4">
                  <div className="font-mono text-xs uppercase tracking-[0.2em] text-copper">
                    {isEs ? "SESIÓN FINALIZADA" : "RUN COMPLETE"}
                  </div>
                  <div className="display-editorial text-4xl text-cream tabular-nums">
                    {score} PTS
                  </div>
                  <button
                    type="button"
                    onClick={resetGame}
                    className="inline-flex items-center gap-2 bg-copper px-5 py-2.5 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-ink hover:bg-cream transition-colors cursor-pointer"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    <span>{isEs ? "Reiniciar (R)" : "Restart (R)"}</span>
                  </button>
                </div>
              )}
            </div>

            {/* Controls Footer + Mobile D-Pad */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-line-dark bg-obsidian-surface px-5 py-3.5">
              <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-cream-muted text-center sm:text-left">
                {isEs
                  ? "Controles: Flechas / WASD · Desbloqueado por curiosidad técnica"
                  : "Controls: Arrow Keys / WASD · Unlocked via technical curiosity"}
              </div>

              <div className="grid grid-cols-3 gap-1 sm:hidden">
                <span />
                <button
                  type="button"
                  onClick={() => queueDirection("UP")}
                  aria-label="Arriba"
                  className="flex h-9 w-9 items-center justify-center border border-line-dark bg-obsidian text-cream active:bg-copper active:text-ink"
                >
                  <ChevronUp className="h-4 w-4" />
                </button>
                <span />
                <button
                  type="button"
                  onClick={() => queueDirection("LEFT")}
                  aria-label="Izquierda"
                  className="flex h-9 w-9 items-center justify-center border border-line-dark bg-obsidian text-cream active:bg-copper active:text-ink"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => queueDirection("DOWN")}
                  aria-label="Abajo"
                  className="flex h-9 w-9 items-center justify-center border border-line-dark bg-obsidian text-cream active:bg-copper active:text-ink"
                >
                  <ChevronDown className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => queueDirection("RIGHT")}
                  aria-label="Derecha"
                  className="flex h-9 w-9 items-center justify-center border border-line-dark bg-obsidian text-cream active:bg-copper active:text-ink"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>,
    document.body
  );
}
