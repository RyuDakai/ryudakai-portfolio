"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Award, CheckCircle2, Maximize2, X } from "lucide-react";
import type { ProjectCaseStudy } from "@/lib/portfolio-data";
import { useLanguage } from "@/lib/language-context";
import { GitHubIcon } from "@/components/ui/TechIcons";
import { ProjectBlueprint } from "@/components/sections/ProjectBlueprint";

type ProjectDrawerProps = {
  project: ProjectCaseStudy | null;
  onClose: () => void;
};

export function ProjectDrawer({ project, onClose }: ProjectDrawerProps) {
  const { t } = useLanguage();
  const [mounted, setMounted] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!project) {
      setLightboxOpen(false);
      return;
    }

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (lightboxOpen) {
          setLightboxOpen(false);
        } else {
          onClose();
        }
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [project, lightboxOpen, onClose]);

  if (!mounted) return null;

  return createPortal(
    <>
      <AnimatePresence>
        {project && (
          <div className="fixed inset-0 z-[95] flex justify-end" role="dialog" aria-modal="true" aria-label={project.name}>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={onClose}
              className="absolute inset-0 bg-obsidian/80 backdrop-blur-sm"
            />

            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-10 flex h-full w-full max-w-2xl flex-col border-l border-line-dark-strong bg-obsidian text-cream overflow-y-auto"
            >
              <div className="sticky top-0 z-20 flex items-center justify-between border-b border-line-dark bg-obsidian/95 backdrop-blur-md px-6 py-4">
                <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.16em]">
                  <span className="text-copper font-semibold">{project.index}</span>
                  <span className="text-cream-muted">/</span>
                  <span className="text-cream">{project.org}</span>
                  <span className="hidden sm:inline text-cream-muted">· {project.year}</span>
                </div>

                <button
                  type="button"
                  onClick={onClose}
                  aria-label={t.projects.closeLabel}
                  className="inline-flex items-center gap-1.5 border border-line-dark px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-cream hover:border-copper hover:text-copper transition-colors cursor-pointer"
                >
                  <span>ESC</span>
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>

              <div className="p-6 sm:p-8 space-y-8">
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em]">
                    {project.flagshipBadge && (
                      <span className="inline-flex items-center gap-1 bg-copper px-2.5 py-1 font-semibold text-white">
                        <Award className="h-3.5 w-3.5" />
                        <span>{project.flagshipBadge}</span>
                      </span>
                    )}
                    <span className="border border-copper/50 bg-copper/10 px-2.5 py-1 font-semibold text-copper">
                      {project.status}
                    </span>
                    <span className="border border-line-dark px-2.5 py-1 text-cream-muted">
                      {project.category}
                    </span>
                  </div>

                  <h3 className="display-editorial text-2xl sm:text-4xl text-cream">
                    {project.name}
                  </h3>
                  <p className="text-base text-cream-muted leading-relaxed">
                    {project.tagline}
                  </p>

                  <div className="border-l-2 border-copper bg-obsidian-surface px-4 py-2.5 font-mono text-xs text-cream">
                    <span className="text-copper uppercase tracking-[0.14em] mr-2">
                      {t.projects.teamRoleLabel}:
                    </span>
                    <span>{project.teamRole}</span>
                  </div>
                </div>

                <div className="group relative aspect-video w-full overflow-hidden border border-line-dark bg-obsidian-surface">
                  <Image
                    src={project.image}
                    alt={`Captura de ${project.name}`}
                    fill
                    sizes="(max-width: 768px) 100vw, 640px"
                    className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                  <button
                    type="button"
                    onClick={() => setLightboxOpen(true)}
                    aria-label={t.projects.expandImageLabel}
                    className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 border border-line-dark-strong bg-obsidian/90 px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-cream hover:border-copper hover:text-copper transition-colors cursor-pointer"
                  >
                    <Maximize2 className="h-3.5 w-3.5" />
                    <span>{t.projects.expandImageLabel}</span>
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 bg-copper px-5 py-3.5 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-white hover:bg-cream hover:text-ink transition-colors"
                  >
                    <span>{t.projects.visitLabel}</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 border border-line-dark-strong bg-obsidian-surface px-5 py-3.5 font-mono text-xs font-medium uppercase tracking-[0.14em] text-cream hover:border-copper hover:text-copper transition-colors"
                  >
                    <GitHubIcon className="h-4 w-4" />
                    <span>{t.projects.repoLabel}</span>
                  </a>
                </div>

                <div className="border border-line-dark overflow-hidden">
                  <ProjectBlueprint project={project} />
                </div>

                <div className="grid grid-cols-1 gap-6 border-t border-line-dark pt-6">
                  <div className="space-y-2">
                    <h4 className="font-mono text-[11px] uppercase tracking-[0.18em] text-copper">
                      01 // {t.projects.problemLabel}
                    </h4>
                    <p className="text-sm sm:text-base leading-relaxed text-cream/90">
                      {project.problem}
                    </p>
                  </div>

                  <div className="space-y-2">
                    <h4 className="font-mono text-[11px] uppercase tracking-[0.18em] text-copper">
                      02 // {t.projects.solutionLabel}
                    </h4>
                    <p className="text-sm sm:text-base leading-relaxed text-cream/90">
                      {project.solution}
                    </p>
                  </div>
                </div>

                <div className="border-t border-line-dark pt-6 space-y-3">
                  <h4 className="font-mono text-[11px] uppercase tracking-[0.18em] text-copper">
                    03 // {t.projects.deliverablesLabel}
                  </h4>
                  <ul className="space-y-3">
                    {project.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-3 text-sm sm:text-base text-cream/90 leading-relaxed">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-copper" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="border-t border-line-dark pt-6 space-y-3">
                  <h4 className="font-mono text-[11px] uppercase tracking-[0.18em] text-cream-muted">
                    {t.projects.stackLabel}
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="border border-line-dark bg-obsidian-surface px-3 py-1.5 font-mono text-xs text-cream"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {project && lightboxOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxOpen(false)}
            className="fixed inset-0 z-[110] flex items-center justify-center bg-obsidian/95 p-4 sm:p-10 backdrop-blur-md"
          >
            <button
              type="button"
              onClick={() => setLightboxOpen(false)}
              aria-label={t.projects.closeLabel}
              className="absolute top-6 right-6 inline-flex items-center gap-1.5 border border-line-dark-strong bg-obsidian px-3.5 py-2 font-mono text-xs uppercase tracking-[0.14em] text-cream hover:border-copper hover:text-copper cursor-pointer"
            >
              <X className="h-4 w-4" />
              <span>ESC</span>
            </button>
            <div
              className="relative aspect-video w-full max-w-6xl border border-line-dark-strong bg-obsidian-surface overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={project.image}
                alt={`Vista ampliada de ${project.name}`}
                fill
                sizes="100vw"
                className="object-contain bg-obsidian"
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>,
    document.body
  );
}
