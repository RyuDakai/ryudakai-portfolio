"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  ChevronLeft,
  ChevronRight,
  Cpu,
  ExternalLink,
  Eye,
  Layers,
  Users,
} from "lucide-react";
import { useLanguage } from "@/lib/language-context";
import type { ProjectCaseStudy } from "@/lib/portfolio-data";
import { GitHubIcon } from "@/components/ui/TechIcons";
import { ProjectBlueprint } from "@/components/sections/ProjectBlueprint";

gsap.registerPlugin(ScrollTrigger);

type ProjectsShowcaseProps = {
  onSelectProject: (project: ProjectCaseStudy) => void;
};

export function ProjectsShowcase({ onSelectProject }: ProjectsShowcaseProps) {
  const { lang, t } = useLanguage();
  const [stageMode, setStageMode] = useState<"preview" | "blueprint">("preview");
  const [activeIdx, setActiveIdx] = useState(0);
  const [reelProgress, setReelProgress] = useState(0);

  const pinWrapperRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<ScrollTrigger | null>(null);

  const count = t.projects.items.length;
  const cursorLabel = lang === "es" ? "VER CASO" : "INSPECT";

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced || !pinWrapperRef.current || !trackRef.current) return;

    const mm = gsap.matchMedia();

    mm.add("(min-width: 1024px)", () => {
      const track = trackRef.current;
      const wrapper = pinWrapperRef.current;
      if (!track || !wrapper) return;

      const getDistance = () => Math.max(0, track.scrollWidth - wrapper.clientWidth);

      const tween = gsap.to(track, {
        x: () => -getDistance(),
        ease: "none",
        scrollTrigger: {
          trigger: wrapper,
          pin: true,
          scrub: 0.85,
          start: "top top",
          end: () => `+=${getDistance() + 320}`,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            setReelProgress(self.progress);
            const idx = Math.min(count - 1, Math.round(self.progress * (count - 1)));
            setActiveIdx(idx);
          },
        },
      });

      triggerRef.current = tween.scrollTrigger ?? null;

      return () => {
        triggerRef.current = null;
        tween.kill();
      };
    });

    return () => mm.revert();
  }, [count]);

  const jumpToPanel = (index: number) => {
    const clamped = Math.max(0, Math.min(count - 1, index));
    setActiveIdx(clamped);
    const st = triggerRef.current;
    if (st && count > 1) {
      const targetY = st.start + (st.end - st.start) * (clamped / (count - 1));
      window.scrollTo({ top: targetY, behavior: "smooth" });
    }
  };

  // Keyboard ArrowLeft / ArrowRight support when viewing the pinned horizontal reel
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (window.innerWidth < 1024) return;
      if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
      const target = e.target as HTMLElement | null;
      if (target?.closest("input, textarea, [role='dialog']")) return;
      if (document.querySelector("[role='dialog']")) return;

      const st = triggerRef.current;
      if (!st || !st.isActive) return;

      e.preventDefault();
      const next = e.key === "ArrowRight" ? activeIdx + 1 : activeIdx - 1;
      if (next >= 0 && next < count) {
        jumpToPanel(next);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeIdx, count]);

  return (
    <section
      id="projects"
      data-theme-zone="dark"
      className="relative z-20 bg-obsidian text-cream border-b border-line-dark cinema-grid-dark"
    >
      {/* DESKTOP HORIZONTAL PINNED CINEMA REEL (lg+) */}
      <div
        ref={pinWrapperRef}
        className="hidden lg:flex h-screen w-full flex-col justify-between overflow-hidden pt-20 pb-8"
      >
        {/* Top Cinema Bar */}
        <div className="mx-auto w-full max-w-7xl px-8 shrink-0">
          <div className="flex items-end justify-between gap-6 border-b border-line-dark pb-4">
            <div className="space-y-1.5">
              <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-copper">
                <Layers className="h-3.5 w-3.5" />
                <span>{t.projects.eyebrow}</span>
              </div>
              <h2 className="display-editorial text-4xl xl:text-5xl text-cream">
                {lang === "es" ? (
                  <>
                    Sistemas <span className="serif-accent text-copper font-normal">en producción.</span>
                  </>
                ) : (
                  <>
                    Shipped <span className="serif-accent text-copper font-normal">in production.</span>
                  </>
                )}
              </h2>
            </div>

            {/* Chapter Pills + Prev/Next Arrows + Preview/Blueprint Toggle */}
            <div className="flex items-center gap-2.5">
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => jumpToPanel(activeIdx - 1)}
                  disabled={activeIdx === 0}
                  aria-label={lang === "es" ? "Proyecto anterior" : "Previous project"}
                  className="flex h-8 w-8 items-center justify-center border border-line-dark bg-obsidian-surface text-cream hover:border-copper hover:text-copper disabled:opacity-35 disabled:cursor-not-allowed transition-colors cursor-pointer"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => jumpToPanel(activeIdx + 1)}
                  disabled={activeIdx === count - 1}
                  aria-label={lang === "es" ? "Siguiente proyecto" : "Next project"}
                  className="flex h-8 w-8 items-center justify-center border border-line-dark bg-obsidian-surface text-cream hover:border-copper hover:text-copper disabled:opacity-35 disabled:cursor-not-allowed transition-colors cursor-pointer"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>

              <div className="flex items-center gap-1.5">
                {t.projects.items.map((proj, idx) => {
                  const isActive = idx === activeIdx;
                  return (
                    <button
                      key={proj.id}
                      type="button"
                      onClick={() => jumpToPanel(idx)}
                      className={`inline-flex items-center gap-1.5 border px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.12em] transition-colors cursor-pointer ${
                        isActive
                          ? "border-copper bg-copper text-white font-semibold"
                          : "border-line-dark bg-obsidian-surface text-cream-muted hover:border-line-dark-strong hover:text-cream"
                      }`}
                    >
                      <span>{proj.index}</span>
                      <span>{proj.name.split(" · ")[0]}</span>
                    </button>
                  );
                })}
              </div>

              <div className="inline-flex border border-line-dark bg-obsidian-surface p-0.5">
                <button
                  type="button"
                  onClick={() => setStageMode("preview")}
                  className={`relative inline-flex items-center gap-1.5 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.12em] cursor-pointer ${
                    stageMode === "preview" ? "text-white font-semibold" : "text-cream-muted"
                  }`}
                >
                  {stageMode === "preview" && (
                    <motion.span
                      layoutId="reel-mode-pill"
                      className="absolute inset-0 bg-copper"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                  <Eye className="relative z-10 h-3 w-3" />
                  <span className="relative z-10">{t.projects.tabPreview}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setStageMode("blueprint")}
                  className={`relative inline-flex items-center gap-1.5 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.12em] cursor-pointer ${
                    stageMode === "blueprint" ? "text-white font-semibold" : "text-cream-muted"
                  }`}
                >
                  {stageMode === "blueprint" && (
                    <motion.span
                      layoutId="reel-mode-pill"
                      className="absolute inset-0 bg-copper"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                  <Cpu className="relative z-10 h-3 w-3" />
                  <span className="relative z-10">{t.projects.tabBlueprint}</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Horizontal Exhibition Track */}
        <div className="relative flex-1 flex items-center overflow-visible">
          <div
            ref={trackRef}
            className="flex items-center gap-10 px-[max(2rem,calc((100vw-80rem)/2+2rem))] will-change-transform"
          >
            {t.projects.items.map((project) => (
              <article
                key={project.id}
                className="relative grid w-[min(86vw,1120px)] shrink-0 grid-cols-12 gap-8 items-center border border-line-dark-strong bg-obsidian-surface/92 p-7 xl:p-9"
              >
                {/* Monumental Subtle Watermark Numeral */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none select-none absolute -top-4 right-6 display-editorial text-[9rem] leading-none text-white/[0.03]"
                >
                  {project.index}
                </span>

                {/* Left: 16:9 Unobstructed Screenshot or Live Blueprint */}
                <div className="col-span-7">
                  <div className="relative aspect-video w-full overflow-hidden border border-line-dark-strong bg-obsidian">
                    <span className="pointer-events-none absolute top-0 left-0 z-20 h-3 w-3 border-t-2 border-l-2 border-copper" />
                    <span className="pointer-events-none absolute top-0 right-0 z-20 h-3 w-3 border-t-2 border-r-2 border-copper" />
                    <span className="pointer-events-none absolute bottom-0 left-0 z-20 h-3 w-3 border-b-2 border-l-2 border-copper" />
                    <span className="pointer-events-none absolute bottom-0 right-0 z-20 h-3 w-3 border-b-2 border-r-2 border-copper" />

                    {stageMode === "preview" ? (
                      <button
                        type="button"
                        onClick={() => onSelectProject(project)}
                        data-cursor={cursorLabel}
                        aria-label={`Inspeccionar ${project.name}`}
                        className="group relative block h-full w-full text-left cursor-pointer"
                      >
                        <Image
                          src={project.image}
                          alt={`Interfaz de ${project.name}`}
                          fill
                          sizes="60vw"
                          className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                        />
                      </button>
                    ) : (
                      <ProjectBlueprint project={project} />
                    )}
                  </div>
                </div>

                {/* Right: Editorial Details */}
                <div className="col-span-5 relative z-10 flex flex-col justify-between space-y-5">
                  <div className="space-y-3.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-xs font-semibold text-copper">
                        {project.index} / 04
                      </span>
                      <span className="text-cream-muted">·</span>
                      <span className="font-mono text-xs uppercase tracking-[0.14em] text-cream-muted">
                        {project.org} · {project.year}
                      </span>
                      {project.flagshipBadge ? (
                        <span className="inline-flex items-center gap-1 bg-copper px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-white">
                          <Award className="h-3 w-3" />
                          <span>{project.flagshipBadge}</span>
                        </span>
                      ) : (
                        <span className="border border-copper/50 bg-copper/10 px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-copper">
                          {project.status}
                        </span>
                      )}
                    </div>

                    <h3 className="display-editorial text-2xl xl:text-3xl text-cream">
                      {project.name}
                    </h3>

                    <div className="inline-flex items-center gap-2 font-mono text-[11px] text-copper">
                      <Users className="h-3.5 w-3.5 shrink-0" />
                      <span>{project.teamRole}</span>
                    </div>

                    <p className="text-sm leading-relaxed text-cream-muted">
                      {project.tagline}
                    </p>

                    <ul className="space-y-2 pt-1">
                      {project.highlights.slice(0, 2).map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2 text-xs xl:text-sm text-cream/85 leading-relaxed"
                        >
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-copper" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {project.stack.slice(0, 5).map((tech) => (
                        <span
                          key={tech}
                          className="border border-line-dark bg-obsidian px-2.5 py-1 font-mono text-[11px] text-cream-muted"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5 pt-3 border-t border-line-dark">
                    <button
                      type="button"
                      onClick={() => onSelectProject(project)}
                      className="inline-flex items-center gap-2 bg-copper px-4 py-2.5 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-white hover:bg-cream hover:text-ink transition-colors cursor-pointer"
                    >
                      <span>{t.projects.inspectLabel}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </button>

                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 border border-line-dark-strong px-3.5 py-2.5 font-mono text-[11px] uppercase tracking-[0.12em] text-cream hover:border-copper hover:text-copper transition-colors"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                      <span>{project.liveLabel}</span>
                    </a>

                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${project.name} GitHub`}
                      className="flex h-9 w-9 items-center justify-center border border-line-dark text-cream-muted hover:border-copper hover:text-copper transition-colors"
                    >
                      <GitHubIcon className="h-4 w-4" />
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Bottom Cinema Progress Track */}
        <div className="mx-auto w-full max-w-7xl px-8 shrink-0">
          <div className="flex items-center justify-between gap-6">
            <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-cream-muted">
              <ArrowRight className="h-3.5 w-3.5 text-copper" />
              <span>
                {lang === "es"
                  ? "Desplaza verticalmente para recorrer la galería horizontal"
                  : "Scroll vertically to glide through the horizontal exhibition"}
              </span>
            </span>

            <div className="flex items-center gap-3 w-64">
              <div className="h-[2px] flex-1 bg-white/15 overflow-hidden">
                <div
                  className="h-full bg-copper transition-[width] duration-75"
                  style={{ width: `${Math.max(8, reelProgress * 100)}%` }}
                />
              </div>
              <span className="font-mono text-xs text-copper tabular-nums">
                0{activeIdx + 1}/04
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* MOBILE & TABLET CLEAN VERTICAL EXHIBITION (< lg) */}
      <div className="mx-auto max-w-7xl px-4 sm:px-8 py-20 lg:hidden">
        <div className="space-y-4 pb-8 border-b border-line-dark">
          <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-copper">
            <Layers className="h-3.5 w-3.5" />
            <span>{t.projects.eyebrow}</span>
          </div>
          <h2 className="display-editorial text-3xl sm:text-5xl text-cream">
            {lang === "es" ? (
              <>
                Sistemas <span className="serif-accent text-copper font-normal">en producción.</span>
              </>
            ) : (
              <>
                Shipped <span className="serif-accent text-copper font-normal">in production.</span>
              </>
            )}
          </h2>
          <p className="text-sm text-cream-muted leading-relaxed">{t.projects.subtitle}</p>

          <div className="inline-flex border border-line-dark bg-obsidian-surface p-0.5">
            <button
              type="button"
              onClick={() => setStageMode("preview")}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.12em] cursor-pointer ${
                stageMode === "preview" ? "bg-copper text-white font-semibold" : "text-cream-muted"
              }`}
            >
              <Eye className="h-3 w-3" />
              <span>{t.projects.tabPreview}</span>
            </button>
            <button
              type="button"
              onClick={() => setStageMode("blueprint")}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.12em] cursor-pointer ${
                stageMode === "blueprint" ? "bg-copper text-white font-semibold" : "text-cream-muted"
              }`}
            >
              <Cpu className="h-3 w-3" />
              <span>{t.projects.tabBlueprint}</span>
            </button>
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-8">
          {t.projects.items.map((project) => (
            <article
              key={`mob-${project.id}`}
              className="border border-line-dark-strong bg-obsidian-surface overflow-hidden"
            >
              <div className="relative aspect-video w-full border-b border-line-dark bg-obsidian">
                {stageMode === "preview" ? (
                  <button
                    type="button"
                    onClick={() => onSelectProject(project)}
                    className="relative block h-full w-full text-left cursor-pointer"
                    aria-label={`Inspeccionar ${project.name}`}
                  >
                    <Image
                      src={project.image}
                      alt={`Interfaz de ${project.name}`}
                      fill
                      sizes="100vw"
                      className="object-cover object-top"
                    />
                  </button>
                ) : (
                  <ProjectBlueprint project={project} />
                )}
              </div>

              <div className="p-5 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-baseline gap-2">
                    <span className="display-editorial text-2xl text-copper">{project.index}</span>
                    <span className="font-mono text-xs uppercase tracking-[0.14em] text-cream-muted">
                      {project.org} · {project.year}
                    </span>
                  </div>
                  {project.flagshipBadge ? (
                    <span className="inline-flex items-center gap-1 bg-copper px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-white">
                      <Award className="h-3 w-3" />
                      <span>{project.flagshipBadge}</span>
                    </span>
                  ) : (
                    <span className="border border-copper/50 bg-copper/10 px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-copper">
                      {project.status}
                    </span>
                  )}
                </div>

                <h3 className="font-display text-2xl font-bold text-cream">{project.name}</h3>
                <div className="inline-flex items-center gap-1.5 font-mono text-[11px] text-copper">
                  <Users className="h-3.5 w-3.5 shrink-0" />
                  <span>{project.teamRole}</span>
                </div>
                <p className="text-sm text-cream-muted leading-relaxed">{project.tagline}</p>

                <div className="flex flex-wrap gap-1.5">
                  {project.stack.slice(0, 4).map((tech) => (
                    <span
                      key={tech}
                      className="border border-line-dark bg-obsidian px-2.5 py-1 font-mono text-[11px] text-cream-muted"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-2.5 pt-2">
                  <button
                    type="button"
                    onClick={() => onSelectProject(project)}
                    className="inline-flex items-center gap-2 bg-copper px-4 py-2.5 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-white cursor-pointer"
                  >
                    <span>{t.projects.inspectLabel}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 border border-line-dark-strong px-3.5 py-2.5 font-mono text-xs uppercase tracking-[0.12em] text-cream"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    <span>{project.liveLabel}</span>
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
