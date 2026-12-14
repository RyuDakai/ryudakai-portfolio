"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useLanguage } from "@/lib/language-context";

export function IntroCurtain() {
  const { t } = useLanguage();
  const [visible, setVisible] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    try {
      if (window.sessionStorage.getItem("bm-atelier-intro") === "1") {
        return;
      }
      window.sessionStorage.setItem("bm-atelier-intro", "1");
    } catch {
      return;
    }

    setVisible(true);
    let current = 0;
    const interval = window.setInterval(() => {
      current += Math.floor(Math.random() * 16) + 14;
      if (current >= 100) {
        setProgress(100);
        window.clearInterval(interval);
        window.setTimeout(() => setVisible(false), 240);
      } else {
        setProgress(current);
      }
    }, 48);

    return () => window.clearInterval(interval);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="atelier-intro"
          initial={{ clipPath: "inset(0% 0% 0% 0%)" }}
          exit={{
            clipPath: "inset(0% 0% 100% 0%)",
            transition: { duration: 0.65, ease: [0.76, 0, 0.24, 1] },
          }}
          className="fixed inset-0 z-[100] flex flex-col justify-between bg-obsidian text-cream px-6 py-8 sm:px-12 sm:py-10 border-b-2 border-copper"
        >
          <div className="flex items-center justify-between font-mono text-xs tracking-[0.2em] text-cream-muted">
            <span>{t.intro.label}</span>
            <button
              type="button"
              onClick={() => setVisible(false)}
              className="uppercase text-cream hover:text-copper transition-colors cursor-pointer"
            >
              {t.intro.skip}
            </button>
          </div>

          <div className="my-auto space-y-6">
            <div className="flex items-baseline justify-between border-b border-line-dark pb-4">
              <span className="display-editorial text-6xl sm:text-8xl md:text-9xl text-cream tabular-nums">
                {String(progress).padStart(2, "0")}
              </span>
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-copper">
                ATELIER // 2026
              </span>
            </div>

            <div className="h-[2px] w-full bg-white/10 overflow-hidden">
              <motion.div
                className="h-full bg-copper"
                initial={{ width: "0%" }}
                animate={{ width: `${progress}%` }}
                transition={{ ease: "easeOut", duration: 0.1 }}
              />
            </div>
          </div>

          <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.18em] text-cream-muted">
            <span>CALAMA · CHILE</span>
            <span>FULL-STACK ENGINEERING</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
