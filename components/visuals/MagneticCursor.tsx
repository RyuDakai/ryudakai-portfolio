"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export function MagneticCursor() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [label, setLabel] = useState<string | null>(null);
  const [interactive, setInteractive] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const ringX = useSpring(mouseX, { stiffness: 270, damping: 28, mass: 0.4 });
  const ringY = useSpring(mouseY, { stiffness: 270, damping: 28, mass: 0.4 });

  useEffect(() => {
    const isFinePointer = window.matchMedia("(pointer: fine)").matches;
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!isFinePointer || prefersReduced) return;

    setEnabled(true);

    const onMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      if (!visible) setVisible(true);

      const target = e.target as HTMLElement | null;
      const cursorHost = target?.closest("[data-cursor]") as HTMLElement | null;
      if (cursorHost) {
        setLabel(cursorHost.getAttribute("data-cursor"));
        setInteractive(true);
        return;
      }

      const clickable = target?.closest("a, button, input, textarea, [role='button']");
      setLabel(null);
      setInteractive(Boolean(clickable));
    };

    const onLeave = () => setVisible(false);

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);

    return () => {
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, [mouseX, mouseY, visible]);

  if (!enabled || !visible) return null;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[90] hidden lg:block">
      <motion.div
        className="fixed top-0 left-0 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-copper"
        style={{ x: mouseX, y: mouseY }}
      />

      <motion.div
        className="fixed top-0 left-0 -translate-x-1/2 -translate-y-1/2 flex items-center justify-center rounded-full border transition-[width,height,background-color,border-color] duration-200"
        style={{ x: ringX, y: ringY }}
        animate={{
          width: label ? 76 : interactive ? 44 : 28,
          height: label ? 30 : interactive ? 44 : 28,
          backgroundColor: label
            ? "rgba(254, 80, 0, 0.96)"
            : interactive
            ? "rgba(254, 80, 0, 0.14)"
            : "rgba(254, 80, 0, 0.0)",
          borderColor: "rgba(254, 80, 0, 0.85)",
        }}
        transition={{ type: "spring", stiffness: 360, damping: 28 }}
      >
        {label && (
          <span className="font-mono text-[10px] font-semibold tracking-[0.14em] uppercase text-white">
            {label}
          </span>
        )}
      </motion.div>
    </div>
  );
}
