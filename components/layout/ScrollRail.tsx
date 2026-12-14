"use client";

import { useEffect, useState } from "react";

const ACTS = [
  { id: "top", code: "01" },
  { id: "manifesto", code: "02" },
  { id: "craft-lab", code: "03" },
  { id: "projects", code: "04" },
  { id: "architecture", code: "05" },
  { id: "trajectory", code: "06" },
  { id: "contact", code: "07" },
];

export function ScrollRail() {
  const [activeId, setActiveId] = useState("top");
  const [percent, setPercent] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const pct = Math.round(Math.min(100, Math.max(0, (window.scrollY / maxScroll) * 100)));
      setPercent(pct);

      const probeY = window.scrollY + window.innerHeight * 0.35;
      let current = "top";
      for (const act of ACTS) {
        const el = document.getElementById(act.id);
        if (el && el.offsetTop <= probeY) {
          current = act.id;
        }
      }
      setActiveId(current);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <aside
      aria-label="Progreso de lectura"
      className="fixed right-3.5 top-1/2 z-40 hidden -translate-y-1/2 xl:flex flex-col items-center gap-2.5 select-none border border-line-dark bg-obsidian/80 backdrop-blur-md px-1.5 py-3 text-cream"
    >
      <span className="font-mono text-[10px] font-semibold tracking-[0.12em] text-copper">
        {String(percent).padStart(2, "0")}%
      </span>

      <div className="relative flex flex-col items-center gap-2 py-1">
        {ACTS.map((act) => {
          const isActive = act.id === activeId;
          return (
            <a
              key={act.id}
              href={`#${act.id}`}
              aria-label={`Acto ${act.code}`}
              className="group relative z-10 flex items-center justify-center p-0.5"
            >
              <span
                className={`block transition-all duration-300 ${
                  isActive
                    ? "h-5 w-1.5 bg-copper shadow-[0_0_10px_rgba(254,80,0,0.85)]"
                    : "h-1.5 w-1 bg-cream-muted/45 group-hover:bg-cream"
                }`}
              />
            </a>
          );
        })}
      </div>

      <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-cream-muted [writing-mode:vertical-rl]">
        ACT {ACTS.find((a) => a.id === activeId)?.code ?? "01"}
      </span>
    </aside>
  );
}
