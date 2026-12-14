"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Database, LayoutGrid, Smartphone, Terminal } from "lucide-react";
import { useLanguage } from "@/lib/language-context";
import type { ProjectCaseStudy, StackDomain } from "@/lib/portfolio-data";

const DOMAIN_ICONS: Record<StackDomain["id"], typeof LayoutGrid> = {
  web: LayoutGrid,
  data: Database,
  multiplatform: Smartphone,
  qa: Terminal,
};

type ArchitectureSectionProps = {
  onSelectProject: (project: ProjectCaseStudy) => void;
};

export function ArchitectureSection({ onSelectProject }: ArchitectureSectionProps) {
  const { lang, t } = useLanguage();
  const [activeDomain, setActiveDomain] = useState<StackDomain["id"]>("web");

  const domains = t.architecture.domains;
  const projects = t.projects.items;
  const selected = domains.find((d) => d.id === activeDomain) ?? domains[0];

  const rowY = [36, 94, 152, 210];

  return (
    <section
      id="architecture"
      className="relative z-20 bg-obsidian-surface/92 backdrop-blur-[2px] text-cream py-24 sm:py-32 border-b border-line-dark cinema-grid-dark"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        {/* Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pb-12 border-b border-line-dark items-end">
          <div className="lg:col-span-8 space-y-3">
            <div className="flex items-center gap-3">
              <span className="block h-[2px] w-9 bg-copper shrink-0" />
              <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-copper">
                <Terminal className="h-3.5 w-3.5" />
                <span>{t.architecture.eyebrow}</span>
              </span>
            </div>
            <h2 className="display-editorial text-[clamp(2rem,4.4vw,3.6rem)] text-cream">
              {lang === "es" ? (
                <>
                  Stack aplicado en{" "}
                  <span className="serif-accent text-copper font-normal">proyectos reales.</span>
                </>
              ) : (
                <>
                  Tools proven in{" "}
                  <span className="serif-accent text-copper font-normal">real systems.</span>
                </>
              )}
            </h2>
          </div>

          <div className="lg:col-span-4">
            <p className="text-sm sm:text-base leading-relaxed text-cream-muted max-w-[46ch]">
              {t.architecture.subtitle}
            </p>
          </div>
        </div>

        {/* Obsidian Animated SVG Traceability Graph */}
        <div className="mt-8 border border-line-dark-strong bg-obsidian/92 p-5 sm:p-7">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-5 border-b border-line-dark font-mono text-[11px] uppercase tracking-[0.16em]">
            <span className="text-copper">{t.architecture.graphTitle}</span>
            <span className="text-cream-muted">
              {t.architecture.appliedInLabel}{" "}
              <span className="text-cream font-semibold">{selected.title}</span>
            </span>
          </div>

          <div className="mt-5 grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
            <div className="md:col-span-4 space-y-2.5">
              <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-cream-muted mb-2">
                {t.architecture.layersLabel}
              </div>
              {domains.map((domain) => {
                const isActive = domain.id === activeDomain;
                const Icon = DOMAIN_ICONS[domain.id];
                return (
                  <button
                    key={domain.id}
                    type="button"
                    onMouseEnter={() => setActiveDomain(domain.id)}
                    onClick={() => setActiveDomain(domain.id)}
                    className={`flex w-full items-center justify-between border px-3.5 py-2.5 text-left font-mono text-xs transition-colors cursor-pointer ${
                      isActive
                        ? "border-copper bg-copper text-ink font-semibold"
                        : "border-line-dark bg-obsidian-surface text-cream-muted hover:border-line-dark-strong hover:text-cream"
                    }`}
                  >
                    <span className="inline-flex items-center gap-2 truncate">
                      <Icon className="h-3.5 w-3.5 shrink-0" />
                      <span className="truncate">{domain.title}</span>
                    </span>
                    <span className="text-[10px] ml-2">{domain.index}</span>
                  </button>
                );
              })}
            </div>

            <div className="hidden md:block md:col-span-4 h-[230px]">
              <svg
                viewBox="0 0 320 246"
                className="h-full w-full overflow-visible"
                aria-hidden="true"
              >
                {domains.map((domain, dIdx) =>
                  projects.map((project, pIdx) => {
                    const isLinked = domain.relatedProjects.includes(project.id);
                    if (!isLinked) return null;
                    const isHighlighted = domain.id === activeDomain;
                    const y1 = rowY[dIdx];
                    const y2 = rowY[pIdx];
                    const d = `M 4 ${y1} C 115 ${y1}, 205 ${y2}, 316 ${y2}`;

                    return (
                      <g key={`${domain.id}-${project.id}`}>
                        <path
                          d={d}
                          fill="none"
                          stroke={isHighlighted ? "rgba(254,80,0,0.38)" : "rgba(243,239,231,0.08)"}
                          strokeWidth={isHighlighted ? 1.8 : 1}
                        />
                        {isHighlighted && (
                          <motion.path
                            d={d}
                            fill="none"
                            stroke="#FE5000"
                            strokeWidth={2.2}
                            strokeDasharray="10 14"
                            animate={{ strokeDashoffset: [48, 0] }}
                            transition={{ repeat: Infinity, duration: 1.75, ease: "linear" }}
                          />
                        )}
                      </g>
                    );
                  })
                )}

                {rowY.map((y, idx) => (
                  <g key={`dots-${idx}`}>
                    <circle
                      cx="4"
                      cy={y}
                      r={domains[idx]?.id === activeDomain ? 4.5 : 3}
                      fill={domains[idx]?.id === activeDomain ? "#FE5000" : "#52525b"}
                    />
                    <circle
                      cx="316"
                      cy={y}
                      r={selected.relatedProjects.includes(projects[idx]?.id) ? 4.5 : 3}
                      fill={
                        selected.relatedProjects.includes(projects[idx]?.id)
                          ? "#FE5000"
                          : "#52525b"
                      }
                    />
                  </g>
                ))}
              </svg>
            </div>

            <div className="md:col-span-4 space-y-2.5">
              <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-cream-muted mb-2">
                {t.architecture.systemsLabel}
              </div>
              {projects.map((project) => {
                const isConnected = selected.relatedProjects.includes(project.id);
                return (
                  <button
                    key={project.id}
                    type="button"
                    onClick={() => onSelectProject(project)}
                    className={`flex w-full items-center justify-between border px-3.5 py-2.5 text-left font-mono text-xs transition-all cursor-pointer ${
                      isConnected
                        ? "border-copper bg-copper/15 text-cream font-medium"
                        : "border-line-dark bg-obsidian-surface/40 text-cream-muted/45 hover:text-cream"
                    }`}
                  >
                    <span className="truncate">
                      <span className="text-copper mr-2">{project.index}</span>
                      {project.name.split(" · ")[0]}
                    </span>
                    <ArrowUpRight
                      className={`h-3.5 w-3.5 shrink-0 ${
                        isConnected ? "text-copper" : "opacity-40"
                      }`}
                    />
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* 4 Equal-Height Obsidian Domain Cards */}
        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
          {domains.map((domain) => {
            const Icon = DOMAIN_ICONS[domain.id];
            const isActive = domain.id === activeDomain;

            return (
              <motion.button
                key={domain.id}
                type="button"
                onClick={() => setActiveDomain(domain.id)}
                onMouseEnter={() => setActiveDomain(domain.id)}
                whileHover={{ y: -3 }}
                transition={{ duration: 0.2 }}
                className={`group relative flex flex-col justify-between text-left border p-6 sm:p-8 transition-colors cursor-pointer ${
                  isActive
                    ? "border-copper bg-obsidian"
                    : "border-line-dark bg-obsidian/70 hover:border-line-dark-strong"
                }`}
              >
                <span
                  className={`absolute top-0 left-0 right-0 h-[2px] transition-opacity ${
                    isActive ? "bg-copper opacity-100" : "bg-transparent opacity-0"
                  }`}
                />

                <div>
                  <div className="flex items-center justify-between mb-5">
                    <div className="flex items-baseline gap-3">
                      <span
                        className={`display-editorial text-2xl sm:text-3xl transition-colors ${
                          isActive ? "text-copper" : "text-cream-muted"
                        }`}
                      >
                        {domain.index}
                      </span>
                      <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-cream-muted">
                        / {domain.relatedProjects.length} DE 4 SISTEMAS
                      </span>
                    </div>

                    <span
                      className={`flex h-10 w-10 items-center justify-center border transition-colors ${
                        isActive
                          ? "border-copper bg-copper text-ink"
                          : "border-line-dark bg-obsidian-surface text-cream-muted"
                      }`}
                    >
                      <Icon className="h-4 w-4" />
                    </span>
                  </div>

                  <h3 className="font-display text-2xl font-bold tracking-tight text-cream">
                    {domain.title}
                  </h3>
                  <p className="mt-1 font-mono text-xs uppercase tracking-[0.12em] text-copper">
                    {domain.subtitle}
                  </p>
                  <p className="mt-3 text-sm sm:text-base leading-relaxed text-cream-muted">
                    {domain.summary}
                  </p>
                </div>

                <div className="mt-6 pt-5 border-t border-line-dark flex flex-wrap gap-2">
                  {domain.technologies.map((tech) => (
                    <span
                      key={tech}
                      className={`border px-2.5 py-1 font-mono text-[11px] transition-colors ${
                        isActive
                          ? "border-copper/45 bg-copper/10 text-cream"
                          : "border-line-dark bg-obsidian-surface text-cream-muted"
                      }`}
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
