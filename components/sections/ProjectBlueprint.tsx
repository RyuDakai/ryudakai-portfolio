"use client";

import { motion } from "framer-motion";
import { Cpu, Database, Globe, Smartphone } from "lucide-react";
import type { ProjectCaseStudy } from "@/lib/portfolio-data";

export function ProjectBlueprint({ project }: { project: ProjectCaseStudy }) {
  const [n1, n2, n3, n4] = project.blueprint.nodes;

  return (
    <div className="relative flex h-full w-full flex-col justify-between bg-obsidian p-5 sm:p-6 cinema-grid-dark overflow-hidden">
      <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.18em] text-cream-muted">
        <span className="inline-flex items-center gap-2 text-copper">
          <span className="h-1.5 w-1.5 bg-copper animate-pulse" />
          <span>SYSTEM ARCHITECTURE // {project.index}</span>
        </span>
        <span>{project.org}</span>
      </div>

      <div className="relative my-auto py-3">
        <svg
          aria-hidden="true"
          viewBox="0 0 600 180"
          className="pointer-events-none hidden sm:block absolute inset-0 h-full w-full"
          preserveAspectRatio="none"
        >
          <path
            d="M 150 48 C 240 48, 250 132, 340 132"
            fill="none"
            stroke="rgba(244,241,234,0.16)"
            strokeWidth="1.5"
          />
          <motion.path
            d="M 150 48 C 240 48, 250 132, 340 132"
            fill="none"
            stroke="#FE5000"
            strokeWidth="2"
            strokeDasharray="8 12"
            animate={{ strokeDashoffset: [40, 0] }}
            transition={{ repeat: Infinity, duration: 2.2, ease: "linear" }}
          />
          <path
            d="M 150 132 C 240 132, 250 48, 340 48"
            fill="none"
            stroke="rgba(244,241,234,0.16)"
            strokeWidth="1.5"
          />
          <motion.path
            d="M 150 132 C 240 132, 250 48, 340 48"
            fill="none"
            stroke="#FE5000"
            strokeWidth="2"
            strokeDasharray="6 14"
            animate={{ strokeDashoffset: [0, 40] }}
            transition={{ repeat: Infinity, duration: 2.6, ease: "linear" }}
          />
        </svg>

        <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
          {[
            { node: n1, icon: Globe, tag: "01 // CLIENT" },
            { node: n2, icon: Smartphone, tag: "02 // MODULE" },
            { node: n3, icon: Cpu, tag: "03 // CORE" },
            { node: n4, icon: Database, tag: "04 // DATA" },
          ].map(({ node, icon: Icon, tag }, idx) => (
            <motion.div
              key={node.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.06, duration: 0.3 }}
              className="border border-line-dark-strong bg-obsidian-surface/95 p-3 sm:p-3.5"
            >
              <div className="flex items-center justify-between font-mono text-[9px] uppercase tracking-[0.16em] text-copper">
                <span>{tag}</span>
                <Icon className="h-3.5 w-3.5" />
              </div>
              <div className="mt-1.5 font-display text-sm font-bold text-cream">
                {node.label}
              </div>
              <div className="mt-0.5 font-mono text-[10px] text-cream-muted">
                {node.sublabel}
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <div className="border-t border-line-dark pt-2.5 font-mono text-[10px] sm:text-[11px] leading-relaxed text-cream-muted">
        <span className="text-copper mr-1.5">&gt;</span>
        {project.blueprint.flowNote}
      </div>
    </div>
  );
}
