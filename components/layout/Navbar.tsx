"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Command, Globe, Menu, X } from "lucide-react";
import { useLanguage } from "@/lib/language-context";
import { Magnetic } from "@/components/motion/MagneticButton";

type NavbarProps = {
  onOpenCommand: () => void;
  onTriggerEasterEgg: () => void;
};

export function Navbar({ onOpenCommand, onTriggerEasterEgg }: NavbarProps) {
  const { lang, toggleLang, t } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [secretClicks, setSecretClicks] = useState(0);

  const handleBrandClick = () => {
    const next = secretClicks + 1;
    if (next >= 5) {
      setSecretClicks(0);
      onTriggerEasterEgg();
    } else {
      setSecretClicks(next);
    }
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const navItems = [
    { href: "#craft-lab", label: "Lab", index: "01" },
    { href: "#projects", label: t.nav.work, index: "02" },
    { href: "#architecture", label: t.nav.architecture, index: "03" },
    { href: "#trajectory", label: t.nav.trajectory, index: "04" },
    { href: "#contact", label: t.nav.contact, index: "05" },
  ];

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-obsidian/90 backdrop-blur-md border-b border-line-dark"
            : "bg-transparent border-b border-transparent"
        }`}
      >
        <div className="mx-auto flex h-16 sm:h-18 max-w-7xl items-center justify-between px-4 sm:px-8">
          <a
            href="#top"
            onClick={handleBrandClick}
            className="group inline-flex items-center gap-3 focus-visible:outline-copper"
            aria-label="Benjamín Morales — Inicio"
          >
            <span
              className={`flex h-8 w-8 items-center justify-center border border-copper font-display text-xs font-extrabold tracking-tight transition-all ${
                secretClicks >= 3
                  ? "bg-copper text-ink scale-105 shadow-[0_0_16px_rgba(254,80,0,0.75)]"
                  : "bg-copper/15 text-cream group-hover:bg-copper group-hover:text-ink"
              }`}
            >
              BM
            </span>
            <span className="font-mono text-xs font-semibold tracking-[0.18em] text-cream uppercase">
              RYUDAKAI
            </span>
          </a>

          <nav aria-label="Navegación principal" className="hidden lg:flex items-center gap-6">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="group inline-flex items-baseline gap-1.5 font-mono text-xs uppercase tracking-[0.14em] text-cream-muted hover:text-cream transition-colors"
              >
                <span className="text-[10px] text-copper">{item.index}</span>
                <span>{item.label}</span>
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2 sm:gap-2.5">
            <button
              type="button"
              onClick={onOpenCommand}
              className="hidden sm:inline-flex items-center gap-2 border border-line-dark bg-obsidian-surface/85 px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-cream-muted hover:border-copper hover:text-cream transition-colors cursor-pointer"
              aria-label="Abrir paleta de comandos"
            >
              <Command className="h-3.5 w-3.5 text-copper" />
              <span>{t.nav.cmdHint}</span>
              <kbd className="border border-line-dark bg-obsidian px-1.5 py-0.5 text-[9px] text-copper">
                Ctrl+K
              </kbd>
            </button>

            <button
              type="button"
              onClick={toggleLang}
              className="inline-flex items-center gap-1.5 border border-line-dark bg-obsidian-surface/85 px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-cream hover:border-copper hover:text-copper transition-colors cursor-pointer"
              aria-label={lang === "es" ? "Switch to English" : "Cambiar a Español"}
            >
              <Globe className="h-3.5 w-3.5 text-copper" />
              <span>{lang.toUpperCase()}</span>
            </button>

            <div className="hidden sm:block">
              <Magnetic strength={0.18}>
                <a
                  href="#contact"
                  data-cursor={lang === "es" ? "HABLAR" : "TALK"}
                  className="inline-flex items-center gap-1.5 bg-copper px-4 py-2 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-ink hover:bg-cream transition-colors"
                >
                  <span>{t.nav.cta}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </Magnetic>
            </div>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="inline-flex lg:hidden h-9 w-9 items-center justify-center border border-line-dark bg-obsidian-surface text-cream hover:border-copper transition-colors cursor-pointer"
              aria-label={mobileOpen ? "Cerrar menú" : "Abrir menú"}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-40 flex flex-col justify-between bg-obsidian text-cream px-6 pt-24 pb-10 lg:hidden"
          >
            <nav className="flex flex-col border-t border-line-dark">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex items-baseline justify-between border-b border-line-dark py-5 text-cream active:text-copper"
                >
                  <span className="display-editorial text-2xl sm:text-3xl">{item.label}</span>
                  <span className="font-mono text-xs text-copper">{item.index}</span>
                </a>
              ))}
            </nav>

            <a
              href="#contact"
              onClick={() => setMobileOpen(false)}
              className="flex items-center justify-center gap-2 bg-copper py-4 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-ink"
            >
              <span>{t.nav.cta}</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
