"use client";

import { ArrowUp, Building2 } from "lucide-react";
import { useLanguage } from "@/lib/language-context";
import { SOCIAL_LINKS } from "@/lib/portfolio-data";
import { Magnetic } from "@/components/motion/MagneticButton";
import { GitHubIcon } from "@/components/ui/TechIcons";

export function Footer() {
  const { t } = useLanguage();

  return (
    <footer data-theme-zone="dark" className="relative z-20 bg-obsidian text-cream pt-16 pb-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 border-b border-line-dark pb-10">
          <div>
            <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-copper mb-2">
              {t.footer.statement}
            </div>
            <div className="display-editorial text-[clamp(2.4rem,7vw,5rem)] uppercase text-cream">
              RYUDAKAI<span className="text-copper">.</span>
            </div>
          </div>

          <Magnetic strength={0.2}>
            <a
              href="#top"
              className="inline-flex items-center gap-2 border border-line-dark-strong px-4 py-3 font-mono text-xs uppercase tracking-[0.14em] text-cream hover:border-copper hover:text-copper transition-colors self-start sm:self-auto"
            >
              <span>{t.footer.backToTop}</span>
              <ArrowUp className="h-3.5 w-3.5 text-copper" />
            </a>
          </Magnetic>
        </div>

        <div className="mt-6 flex flex-col md:flex-row md:items-center justify-between gap-4 font-mono text-[11px] uppercase tracking-[0.14em] text-cream-muted">
          <span>{t.footer.rights}</span>
          <span>{t.footer.builtWith}</span>

          <div className="flex flex-wrap items-center gap-4">
            <a
              href={SOCIAL_LINKS.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-cream-muted hover:text-copper transition-colors"
            >
              <GitHubIcon className="h-3.5 w-3.5" />
              <span>@RyuDakai</span>
            </a>
            <a
              href={SOCIAL_LINKS.cobretech}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-cream-muted hover:text-copper transition-colors"
            >
              <Building2 className="h-3.5 w-3.5" />
              <span>CobreTech</span>
            </a>
            <a
              href={SOCIAL_LINKS.novacore}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-cream-muted hover:text-copper transition-colors"
            >
              <Building2 className="h-3.5 w-3.5" />
              <span>NovaCore-TI</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
