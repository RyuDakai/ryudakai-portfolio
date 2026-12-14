"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Compass,
  Globe,
  Layers,
  Search,
  Terminal,
  X,
} from "lucide-react";
import { useLanguage } from "@/lib/language-context";
import { SOCIAL_LINKS, type ProjectCaseStudy } from "@/lib/portfolio-data";
import { GitHubIcon } from "@/components/ui/TechIcons";

type CommandItem = {
  id: string;
  group: "sections" | "projects" | "actions";
  label: string;
  meta: string;
  run: () => void;
};

type CommandPaletteProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSelectProject: (project: ProjectCaseStudy) => void;
  onTriggerEasterEgg: () => void;
};

export function CommandPalette({
  open,
  onOpenChange,
  onSelectProject,
  onTriggerEasterEgg,
}: CommandPaletteProps) {
  const { t, toggleLang } = useLanguage();
  const [mounted, setMounted] = useState(false);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    const onGlobalKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        onOpenChange(!open);
      } else if (e.key === "Escape" && open) {
        e.preventDefault();
        onOpenChange(false);
      }
    };
    window.addEventListener("keydown", onGlobalKey);
    return () => window.removeEventListener("keydown", onGlobalKey);
  }, [open, onOpenChange]);

  useEffect(() => {
    if (open) {
      setQuery("");
      setActiveIndex(0);
      window.setTimeout(() => inputRef.current?.focus(), 40);
    }
  }, [open]);

  const jumpTo = (id: string) => {
    onOpenChange(false);
    const el = document.querySelector(id);
    if (el instanceof HTMLElement) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const items: CommandItem[] = useMemo(() => {
    const sectionItems: CommandItem[] = [
      { id: "sec-projects", group: "sections", label: t.nav.work, meta: "01 // #projects", run: () => jumpTo("#projects") },
      { id: "sec-arch", group: "sections", label: t.nav.architecture, meta: "02 // #architecture", run: () => jumpTo("#architecture") },
      { id: "sec-traj", group: "sections", label: t.nav.trajectory, meta: "03 // #trajectory", run: () => jumpTo("#trajectory") },
      { id: "sec-contact", group: "sections", label: t.nav.contact, meta: "04 // #contact", run: () => jumpTo("#contact") },
    ];

    const projectItems: CommandItem[] = t.projects.items.map((project) => ({
      id: `proj-${project.id}`,
      group: "projects",
      label: project.name,
      meta: `${project.index} · ${project.org} · ${project.year}`,
      run: () => {
        onOpenChange(false);
        onSelectProject(project);
      },
    }));

    const actionItems: CommandItem[] = [
      {
        id: "act-lang",
        group: "actions",
        label: t.commandPalette.toggleLang,
        meta: "ES / EN",
        run: () => {
          toggleLang();
          onOpenChange(false);
        },
      },
      {
        id: "act-github",
        group: "actions",
        label: t.commandPalette.openGithub,
        meta: "github.com/RyuDakai",
        run: () => {
          window.open(SOCIAL_LINKS.github, "_blank", "noopener,noreferrer");
          onOpenChange(false);
        },
      },
      {
        id: "act-cobretech",
        group: "actions",
        label: t.commandPalette.openCobretech,
        meta: "github.com/CobreTech",
        run: () => {
          window.open(SOCIAL_LINKS.cobretech, "_blank", "noopener,noreferrer");
          onOpenChange(false);
        },
      },
    ];

    return [...projectItems, ...sectionItems, ...actionItems];
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [t]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;

    const secretMatch = ["cobreloa", "zorro", "arquero", "calama", "overdrive", "secret", "konami"].some((kw) =>
      kw.includes(q) || q.includes(kw)
    );

    const matches = items.filter(
      (item) =>
        item.label.toLowerCase().includes(q) || item.meta.toLowerCase().includes(q)
    );

    if (secretMatch) {
      matches.unshift({
        id: "secret-overdrive",
        group: "actions",
        label: "Zorro Arquero // Cobreloa",
        meta: "EASTER EGG",
        run: () => {
          onOpenChange(false);
          onTriggerEasterEgg();
        },
      });
    }

    return matches;
  }, [items, query, onOpenChange, onTriggerEasterEgg]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  if (!mounted) return null;

  return createPortal(
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-[105] flex items-start justify-center px-4 pt-[12vh]"
          role="dialog"
          aria-modal="true"
          aria-label="Command Palette"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => onOpenChange(false)}
            className="absolute inset-0 bg-obsidian/80 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, y: -14, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            className="relative z-10 w-full max-w-xl border border-copper bg-obsidian text-cream shadow-[0_24px_80px_rgba(0,0,0,0.85)] overflow-hidden"
          >
            {/* Input Row */}
            <div className="flex items-center gap-3 border-b border-line-dark px-4 py-3.5">
              <Search className="h-4 w-4 text-copper shrink-0" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "ArrowDown") {
                    e.preventDefault();
                    setActiveIndex((prev) => (filtered.length ? (prev + 1) % filtered.length : 0));
                  } else if (e.key === "ArrowUp") {
                    e.preventDefault();
                    setActiveIndex((prev) =>
                      filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0
                    );
                  } else if (e.key === "Enter" && filtered[activeIndex]) {
                    e.preventDefault();
                    filtered[activeIndex].run();
                  }
                }}
                placeholder={t.commandPalette.placeholder}
                className="w-full bg-transparent text-sm text-cream placeholder:text-cream-muted/60 focus:outline-none"
              />
              <button
                type="button"
                onClick={() => onOpenChange(false)}
                aria-label="Cerrar"
                className="flex h-7 w-7 items-center justify-center border border-line-dark text-cream-muted hover:border-copper hover:text-copper cursor-pointer"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>

            {/* Results List */}
            <div className="max-h-[52vh] overflow-y-auto divide-y divide-line-dark/60">
              {filtered.length === 0 ? (
                <div className="px-5 py-10 text-center font-mono text-xs text-cream-muted">
                  {t.commandPalette.empty}
                </div>
              ) : (
                filtered.map((item, idx) => {
                  const isActive = idx === activeIndex;
                  const Icon =
                    item.group === "projects"
                      ? Layers
                      : item.group === "sections"
                      ? Compass
                      : item.id === "act-lang"
                      ? Globe
                      : item.id.startsWith("act-")
                      ? GitHubIcon
                      : Terminal;

                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={item.run}
                      onMouseEnter={() => setActiveIndex(idx)}
                      className={`flex w-full items-center justify-between gap-4 px-4 py-3 text-left transition-colors cursor-pointer ${
                        isActive ? "bg-copper text-white" : "bg-obsidian text-cream hover:bg-obsidian-surface"
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <Icon
                          className={`h-4 w-4 shrink-0 ${
                            isActive ? "text-white" : "text-copper"
                          }`}
                        />
                        <span className="truncate text-sm font-medium">{item.label}</span>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <span
                          className={`hidden sm:inline font-mono text-[10px] uppercase tracking-[0.14em] ${
                            isActive ? "text-white/85" : "text-cream-muted"
                          }`}
                        >
                          {item.meta}
                        </span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </div>
                    </button>
                  );
                })
              )}
            </div>

            {/* Footer Hint */}
            <div className="flex items-center justify-between border-t border-line-dark bg-obsidian-surface px-4 py-2 font-mono text-[10px] uppercase tracking-[0.14em] text-cream-muted">
              <span>CTRL+K // COMMAND PALETTE</span>
              <span>{t.commandPalette.hint}</span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>,
    document.body
  );
}
